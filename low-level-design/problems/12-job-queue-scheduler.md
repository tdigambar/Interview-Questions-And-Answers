# 12. Task Scheduler and Job Queue (Priorities, Retries, Delays)

An in-process job queue like a mini BullMQ or Sidekiq: priorities, delayed jobs, a worker pool with limited concurrency, retries with exponential backoff, and a dead-letter list. Interviewers use it to test async control flow, which is where Node candidates often slip.

Related: [Design Patterns](../../design-patterns/README.md), [SOLID](../../solid/README.md), [OOP](../../oop/README.md), [System Design](../../system-design/README.md), [Machine Coding](../../machine-coding/README.md), [Study Guide](../../study-guide/README.md)

Back to [Low-Level Design and Backend Machine Coding](../README.md).

## Table of Contents

- [Requirements](#requirements)
- [Clarifying Questions](#clarifying-questions)
- [Entities and Class Diagram](#entities-and-class-diagram)
- [Key Design Decisions](#key-design-decisions)
- [Implementation](#implementation)
- [Extensions](#extensions)
- [Complexity](#complexity)

## Requirements

Functional:

- `enqueue(name, payload, options)` with priority (lower number runs first), optional delay, and max attempts.
- Handlers are registered by job name.
- N workers process jobs concurrently.
- A failed job is retried with exponential backoff until `maxAttempts`, then moved to a dead-letter list.
- `run()` drains the queue and resolves when nothing is left.

Non-functional:

- Order is deterministic: priority, then enqueue order.
- Clock and sleep are injected; the demo uses virtual time.
- A crashing handler never kills a worker.

## Clarifying Questions

- Is the queue durable (Redis, SQS, Postgres) or in memory?
- Delivery guarantee: at-least-once with idempotent handlers is the realistic answer.
- Cron-style recurring jobs, or one-off only?
- Job timeouts, cancellation, rate limits per job type?

## Entities and Class Diagram

```mermaid
classDiagram
    class JobQueue {
        +register(name, handler)
        +enqueue(name, payload, options) string
        +run(concurrency) Promise
        +done string[]
        +dead Job[]
    }
    class Job {
        +id string
        +name string
        +priority number
        +attempts number
        +maxAttempts number
        +runAt number
    }
    class Handler {
        <<function>>
        +call(payload) Promise
    }
    JobQueue "1" o-- "*" Job
    JobQueue --> Handler
```

## Key Design Decisions

- A job is data: name, payload, priority, attempts, `runAt`. The handler is looked up by name, so jobs can be serialized and moved to Redis later without code changes. This is the Command pattern in its distributed form.
- Selection rule: among jobs with `runAt <= now`, pick the lowest `(priority, seq)`. A scan keeps the example short; use a binary heap for ready jobs plus a second heap ordered by `runAt` for delayed ones in production.
- Worker pool without a thread pool: N async loops (`Promise.all` of N workers). Concurrency is bounded by N, and each worker takes one job at a time. In Java this is `ThreadPoolExecutor` with a `PriorityBlockingQueue` and `DelayQueue`.
- Retry state belongs to the job (`attempts`) and the backoff is computed at failure time: `base * 2^(attempt-1)`. Add jitter in production so retries from many jobs do not synchronize.
- Idle workers sleep until the next `runAt` instead of polling in a tight loop.
- Handler errors are caught around the call, so one bad job cannot stop a worker.
- At-least-once: if the process dies mid-handler, the job runs again. Handlers must be idempotent (see [Payment Wallet](./15-payment-wallet.md)).

## Implementation

Run with `node 12-job-queue-scheduler.ts`.

```ts
import assert from 'node:assert/strict';

type Handler = (payload: any) => Promise<void>;
interface Job { id: string; name: string; payload: unknown; priority: number; attempts: number; maxAttempts: number; runAt: number; seq: number }
interface Clock { now(): number }
interface Options { priority?: number; delayMs?: number; maxAttempts?: number }

class JobQueue {
  private handlers = new Map<string, Handler>();
  private pending: Job[] = [];
  private seq = 0;
  readonly done: string[] = [];
  readonly dead: Job[] = [];
  readonly log: string[] = [];
  private clock: Clock;
  private sleep: (ms: number) => Promise<void>;
  private backoffBaseMs: number;
  constructor(clock: Clock, sleep: (ms: number) => Promise<void>, backoffBaseMs = 1000) {
    this.clock = clock; this.sleep = sleep; this.backoffBaseMs = backoffBaseMs;
  }

  register(name: string, handler: Handler) { this.handlers.set(name, handler); }

  enqueue(name: string, payload: unknown, opts: Options = {}): string {
    if (!this.handlers.has(name)) throw new Error(`no handler for ${name}`);
    const seq = ++this.seq;
    this.pending.push({
      id: `J${seq}`, name, payload, seq, attempts: 0,
      priority: opts.priority ?? 5,
      maxAttempts: opts.maxAttempts ?? 3,
      runAt: this.clock.now() + (opts.delayMs ?? 0),
    });
    return `J${seq}`;
  }

  private takeReady(): Job | undefined {
    const now = this.clock.now();
    let best = -1;
    this.pending.forEach((j, i) => {
      if (j.runAt > now) return;
      const b = this.pending[best];
      if (best === -1 || j.priority < b.priority || (j.priority === b.priority && j.seq < b.seq)) best = i;
    });
    return best === -1 ? undefined : this.pending.splice(best, 1)[0];
  }

  private async execute(job: Job) {
    job.attempts++;
    try {
      await this.handlers.get(job.name)!(job.payload);
      this.done.push(job.id);
      this.log.push(`t=${this.clock.now()} ${job.id} ${job.name} ok (attempt ${job.attempts})`);
    } catch (e) {
      const reason = (e as Error).message;
      if (job.attempts >= job.maxAttempts) {
        this.dead.push(job);
        this.log.push(`t=${this.clock.now()} ${job.id} ${job.name} DEAD after ${job.attempts} (${reason})`);
      } else {
        const wait = this.backoffBaseMs * 2 ** (job.attempts - 1);
        job.runAt = this.clock.now() + wait;
        this.pending.push(job);
        this.log.push(`t=${this.clock.now()} ${job.id} ${job.name} failed (${reason}), retry in ${wait}`);
      }
    }
  }

  private async worker() {
    for (;;) {
      const job = this.takeReady();
      if (job) { await this.execute(job); continue; }
      if (this.pending.length === 0) return; // drained
      const next = Math.min(...this.pending.map((j) => j.runAt));
      await this.sleep(next - this.clock.now());
    }
  }

  async run(concurrency = 1): Promise<void> {
    await Promise.all(Array.from({ length: concurrency }, () => this.worker()));
  }
}

// Demo with virtual time: sleeping just advances the clock.
const clock = { t: 0, now() { return this.t; } };
const q = new JobQueue(clock, async (ms) => { clock.t += ms; });
const failures = new Map<string, number>();
q.register('email', async () => {});
q.register('flaky', async (p: { key: string; failTimes: number }) => {
  const n = (failures.get(p.key) ?? 0) + 1;
  failures.set(p.key, n);
  if (n <= p.failTimes) throw new Error(`boom ${n}`);
});

q.enqueue('email', { to: 'a' }, { priority: 5 });
q.enqueue('email', { to: 'b' }, { priority: 1 });                       // runs first
q.enqueue('flaky', { key: 'report', failTimes: 2 }, { priority: 3 });    // recovers on attempt 3
q.enqueue('flaky', { key: 'bad', failTimes: 99 }, { priority: 4, maxAttempts: 2 }); // goes dead
q.enqueue('email', { to: 'later' }, { priority: 0, delayMs: 5000 });     // delayed, highest priority

await q.run(1);
console.log(q.log.join('\n'));
console.log('done:', q.done.join(','), '| dead:', q.dead.map((j) => j.id).join(','));
assert.equal(q.dead.length, 1);
assert.throws(() => q.enqueue('nope', {}), /no handler/);
console.log('ok');
```

Expected output:

```text
t=0 J2 email ok (attempt 1)
t=0 J3 flaky failed (boom 1), retry in 1000
t=0 J4 flaky failed (boom 1), retry in 1000
t=0 J1 email ok (attempt 1)
t=1000 J3 flaky failed (boom 2), retry in 2000
t=1000 J4 flaky DEAD after 2 (boom 2)
t=3000 J3 flaky ok (attempt 3)
t=5000 J5 email ok (attempt 1)
done: J2,J1,J3,J5 | dead: J4
ok
```

## Extensions

- Recurring jobs: after a successful run, enqueue the next occurrence from a cron expression. Store the schedule separately from the job.
- Durability: persist jobs in Redis (sorted set scored by `runAt`) or a Postgres table claimed with `SELECT ... FOR UPDATE SKIP LOCKED`.
- Visibility timeout: a claimed job gets a lease; if the worker dies, the lease expires and another worker claims it.
- Unique jobs and idempotency: a `dedupeKey` option that ignores duplicate enqueues.
- Per-type concurrency limits and rate limits (reuse the [rate limiter](./03-rate-limiter.md)).
- Job timeouts: race the handler against a timer, and pass an `AbortSignal` so the handler can stop.
- Jitter on backoff, and a circuit breaker for dependencies ([Retry and Circuit Breaker](./16-retry-circuit-breaker.md)).
- Observability: emit events to the [event bus](./05-pubsub-event-bus.md) for metrics and alerts.

## Complexity

- `enqueue`: O(1). `takeReady`: O(P) scan over P pending jobs; O(log P) with heaps.
- Throughput is bounded by `concurrency` times handler latency.
- Space: O(P) plus the dead-letter list.
