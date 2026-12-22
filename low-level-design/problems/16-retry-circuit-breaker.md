# 16. Promise-Based Retry and Circuit Breaker Utility

Two small resilience utilities every Node backend needs: retry with exponential backoff and jitter, and a circuit breaker that stops calling a dependency that is failing. Interviewers like this one because it is short, async, and full of edge cases.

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

- `retry(fn, options)`: up to N attempts, exponential backoff capped at a maximum, full jitter, and a predicate that says which errors are retryable.
- `CircuitBreaker.exec(fn)` with three states:
  - CLOSED: calls pass through, consecutive failures are counted.
  - OPEN: calls fail immediately with `CircuitOpenError` until a reset time passes.
  - HALF_OPEN: one probe call is allowed. Success closes the circuit, failure reopens it.
- The two compose: retry around the breaker, never retrying `CircuitOpenError`.

Non-functional:

- Clock, sleep, and random are injected for deterministic tests.
- The last error is surfaced unchanged when attempts are exhausted.
- No unbounded waiting: delay is capped.

## Clarifying Questions

- Which errors are transient (timeouts, 503, 429) and which are permanent (400, 404)?
- Is the operation idempotent? If not, retrying can duplicate side effects; add an idempotency key.
- Count failures as consecutive, or as a rate over a rolling window?
- Should the breaker be per dependency, per endpoint, or per host?

## Entities and Class Diagram

```mermaid
classDiagram
    class retry {
        <<function>>
        +retry(fn, options) Promise
    }
    class RetryOptions {
        +attempts number
        +baseMs number
        +capMs number
        +retryIf(error) boolean
        +sleep(ms) Promise
        +random() number
    }
    class CircuitBreaker {
        +state State
        +exec(fn) Promise
    }
    class CircuitOpenError
    retry --> RetryOptions
    retry ..> CircuitBreaker : wraps calls
    CircuitBreaker ..> CircuitOpenError
```

## Key Design Decisions

- A function for retry (stateless) and a class for the breaker (stateful). Do not wrap everything in classes.
- Backoff formula: `delay = random() * min(cap, base * 2^(attempt-1))`. This is "full jitter". Without jitter, many clients that failed together retry together and overload a recovering service (thundering herd).
- `retryIf` defaults to retrying everything, but real usage passes a predicate: retry network errors, 5xx, and 429; never retry 4xx.
- The breaker is a small state machine. Only one probe runs in HALF_OPEN; other callers still get `CircuitOpenError`, which prevents a flood the moment the timer elapses.
- Retry outside, breaker inside: each attempt asks the breaker for permission. `CircuitOpenError` is excluded from retry so the caller fails fast and the dependency gets room to recover.
- Retries multiply load (3 attempts at 3 layers is 27 calls). Mention retry budgets and retrying at one layer only.
- Timeouts matter as much as retries: wrap each attempt with `AbortSignal.timeout(ms)`.
- Java mapping: Resilience4j `Retry` and `CircuitBreaker` decorators, or Spring Retry; Polly in .NET; `opossum` and `cockatiel` in Node.

## Implementation

Run with `node 16-retry-circuit-breaker.ts`.

```ts
import assert from 'node:assert/strict';

class CircuitOpenError extends Error {}

interface RetryOptions {
  attempts: number;
  baseMs: number;
  capMs?: number;
  retryIf?: (e: unknown) => boolean;
  sleep: (ms: number) => Promise<void>;
  random?: () => number;
  onRetry?: (attempt: number, delayMs: number, e: unknown) => void;
}

async function retry<T>(fn: (attempt: number) => Promise<T>, o: RetryOptions): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn(attempt);
    } catch (e) {
      const retryable = o.retryIf ? o.retryIf(e) : true;
      if (attempt >= o.attempts || !retryable) throw e;
      const ceiling = Math.min(o.capMs ?? 30_000, o.baseMs * 2 ** (attempt - 1));
      const delay = Math.floor((o.random ?? Math.random)() * ceiling);
      o.onRetry?.(attempt, delay, e);
      await o.sleep(delay);
    }
  }
}

type State = 'CLOSED' | 'OPEN' | 'HALF_OPEN';
class CircuitBreaker {
  state: State = 'CLOSED';
  private failures = 0;
  private openedAt = 0;
  private probing = false;
  private threshold: number;
  private resetMs: number;
  private now: () => number;
  constructor(opts: { failureThreshold: number; resetMs: number; now: () => number }) {
    this.threshold = opts.failureThreshold; this.resetMs = opts.resetMs; this.now = opts.now;
  }

  async exec<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === 'OPEN') {
      if (this.now() - this.openedAt < this.resetMs) throw new CircuitOpenError('circuit open');
      this.state = 'HALF_OPEN';
    }
    if (this.state === 'HALF_OPEN') {
      if (this.probing) throw new CircuitOpenError('probe in flight');
      this.probing = true;
    }
    try {
      const result = await fn();
      this.failures = 0;
      this.state = 'CLOSED';
      return result;
    } catch (e) {
      this.failures++;
      if (this.state === 'HALF_OPEN' || this.failures >= this.threshold) {
        this.state = 'OPEN';
        this.openedAt = this.now();
      }
      throw e;
    } finally {
      this.probing = false;
    }
  }
}

// Demo
const clock = { t: 0 };
const delays: number[] = [];
const sleep = async (ms: number) => { delays.push(ms); clock.t += ms; };
const opts = { attempts: 4, baseMs: 100, sleep, random: () => 0.5 };

// 1. Succeeds on the third attempt. Delays: 0.5*100, 0.5*200.
let calls = 0;
const v = await retry(async (n) => { calls++; if (n < 3) throw new Error('503'); return 'ok'; }, opts);
console.log('retry result:', v, 'calls:', calls, 'delays:', delays.join(','));

// 2. Permanent errors are not retried.
let c2 = 0;
await assert.rejects(retry(async () => { c2++; throw Object.assign(new Error('bad request'), { status: 400 }); },
  { ...opts, retryIf: (e) => (e as { status?: number }).status !== 400 }), /bad request/);
console.log('permanent error calls:', c2);

// 3. Exhausted attempts surface the last error.
let c3 = 0;
await assert.rejects(retry(async () => { c3++; throw new Error(`fail ${c3}`); }, opts), /fail 4/);
console.log('exhausted calls:', c3);

// 4. Circuit breaker.
const breaker = new CircuitBreaker({ failureThreshold: 3, resetMs: 10_000, now: () => clock.t });
let healthy = false;
let downstream = 0;
const service = async () => { downstream++; if (!healthy) throw new Error('down'); return 'pong'; };
const attempt = () => breaker.exec(service).then(() => 'ok', (e: Error) => e.message);
console.log([await attempt(), await attempt(), await attempt()].join(','), '->', breaker.state);
console.log('while open:', await attempt(), '| downstream calls:', downstream);
clock.t += 10_000;
console.log('probe fails:', await attempt(), '->', breaker.state);
clock.t += 10_000;
healthy = true;
console.log('probe succeeds:', await attempt(), '->', breaker.state);

// 5. Composition: retry outside, breaker inside, never retry an open circuit.
const composed = retry(() => breaker.exec(service), { ...opts, retryIf: (e) => !(e instanceof CircuitOpenError) });
console.log('composed:', await composed);
console.log('ok');
```

Expected output:

```text
retry result: ok calls: 3 delays: 50,100
permanent error calls: 1
exhausted calls: 4
down,down,down -> OPEN
while open: circuit open | downstream calls: 3
probe fails: down -> OPEN
probe succeeds: ok -> CLOSED
composed: pong
ok
```

## Extensions

- Failure rate window: open when failures exceed 50 percent of at least 20 calls in the last 60 seconds (sliding window, as in Resilience4j).
- Slow-call detection: count calls above a latency threshold as failures.
- Honor `Retry-After` headers: let `retryIf` return a delay.
- Retry budget: allow retries only up to 10 percent of total traffic.
- Timeouts and cancellation: pass an `AbortSignal` into `fn`, and stop sleeping when it aborts.
- Bulkhead: limit concurrent calls per dependency with a semaphore.
- Fallbacks: serve cached or default data when the circuit is open.
- Observability: emit state transitions to the [event bus](./05-pubsub-event-bus.md) and alert on OPEN.
- Used by: [Notification Service](./06-notification-service.md), [Job Queue](./12-job-queue-scheduler.md), and [Payment Wallet](./15-payment-wallet.md) clients.

## Complexity

- Both utilities are O(1) time and space per call, apart from the waiting itself.
- Worst-case latency of `retry` is the sum of capped delays plus N call durations.
