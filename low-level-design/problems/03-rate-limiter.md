# 3. Rate Limiter and Express Middleware

A rate limiter with swappable algorithms (token bucket, sliding window log), plus the Express middleware that wraps it. Interviewers use it to check strategy design, time handling, and whether you know the trade-offs between algorithms.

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

- `tryAcquire(key)` returns allowed or denied, remaining quota, and a retry-after hint.
- Limits are per key (user id, API key, or IP).
- Algorithms are pluggable: token bucket and sliding window log.
- An Express-style middleware returns HTTP 429 with a `Retry-After` header when denied.

Non-functional:

- O(1) or near O(1) per request.
- Clock is injected.
- Memory for idle keys must be bounded (mention cleanup).

## Clarifying Questions

- Per user, per IP, per endpoint, or all three?
- Hard limit or burst allowed? (Burst favors token bucket.)
- Single process or many instances? (Many instances need Redis; see Extensions.)
- Should the limiter fail open or fail closed when its store is down?

## Entities and Class Diagram

```mermaid
classDiagram
    class RateLimiter {
        <<interface>>
        +tryAcquire(key) Decision
    }
    class TokenBucketLimiter
    class SlidingWindowLimiter
    class Decision {
        +allowed boolean
        +remaining number
        +retryAfterMs number
    }
    class Clock {
        <<interface>>
        +now() number
    }
    RateLimiter <|.. TokenBucketLimiter
    RateLimiter <|.. SlidingWindowLimiter
    RateLimiter ..> Decision
    TokenBucketLimiter --> Clock
    SlidingWindowLimiter --> Clock
    class rateLimit {
        <<function>>
        +rateLimit(limiter, keyFn) middleware
    }
    rateLimit --> RateLimiter
```

## Key Design Decisions

- Strategy pattern behind a one-method interface. The middleware depends only on `RateLimiter`.
- Token bucket: stores two numbers per key (tokens, last refill time). Refill is computed lazily on each request, so there is no timer. It allows bursts up to capacity and a steady rate afterward.
- Sliding window log: stores one timestamp per request in the window. It is exact but costs O(limit) memory per key. A sliding window counter (two fixed windows weighted) is the common compromise; mention it.
- The decision object carries `retryAfterMs`, so the HTTP layer needs no knowledge of the algorithm.
- Keys come from a function (`keyFn`), so the same middleware serves per-user and per-IP limits.
- Concurrency: in Node the read-modify-write on one key is synchronous and safe. With Redis, the check and update must be one atomic Lua script, otherwise two instances both read the same count.

## Implementation

Run with `node 03-rate-limiter.ts`.

```ts
import assert from 'node:assert/strict';

interface Clock { now(): number }
interface Decision { allowed: boolean; remaining: number; retryAfterMs: number }
interface RateLimiter { tryAcquire(key: string): Decision }

class TokenBucketLimiter implements RateLimiter {
  private buckets = new Map<string, { tokens: number; last: number }>();
  private capacity: number;
  private refillPerSec: number;
  private clock: Clock;
  constructor(capacity: number, refillPerSec: number, clock: Clock) {
    this.capacity = capacity; this.refillPerSec = refillPerSec; this.clock = clock;
  }
  tryAcquire(key: string): Decision {
    const now = this.clock.now();
    const b = this.buckets.get(key) ?? { tokens: this.capacity, last: now };
    b.tokens = Math.min(this.capacity, b.tokens + ((now - b.last) / 1000) * this.refillPerSec);
    b.last = now;
    this.buckets.set(key, b);
    if (b.tokens >= 1) {
      b.tokens -= 1;
      return { allowed: true, remaining: Math.floor(b.tokens), retryAfterMs: 0 };
    }
    const retryAfterMs = Math.ceil(((1 - b.tokens) / this.refillPerSec) * 1000);
    return { allowed: false, remaining: 0, retryAfterMs };
  }
}

class SlidingWindowLimiter implements RateLimiter {
  private log = new Map<string, number[]>();
  private limit: number;
  private windowMs: number;
  private clock: Clock;
  constructor(limit: number, windowMs: number, clock: Clock) {
    this.limit = limit; this.windowMs = windowMs; this.clock = clock;
  }
  tryAcquire(key: string): Decision {
    const now = this.clock.now();
    const stamps = (this.log.get(key) ?? []).filter((t) => t > now - this.windowMs);
    this.log.set(key, stamps);
    if (stamps.length < this.limit) {
      stamps.push(now);
      return { allowed: true, remaining: this.limit - stamps.length, retryAfterMs: 0 };
    }
    return { allowed: false, remaining: 0, retryAfterMs: stamps[0] + this.windowMs - now };
  }
}

// Express-style middleware. Types are minimal so the demo needs no dependency.
type Req = { ip: string; headers: Record<string, string> };
type Res = { status(c: number): Res; set(h: string, v: string): Res; json(b: unknown): void };
function rateLimit(limiter: RateLimiter, keyFn: (req: Req) => string) {
  return (req: Req, res: Res, next: () => void) => {
    const d = limiter.tryAcquire(keyFn(req));
    res.set('X-RateLimit-Remaining', String(d.remaining));
    if (d.allowed) return next();
    res.set('Retry-After', String(Math.ceil(d.retryAfterMs / 1000)));
    res.status(429).json({ error: 'rate_limited' });
  };
}

// Demo
const clock = { t: 0, now() { return this.t; } };
const bucket = new TokenBucketLimiter(3, 1, clock); // burst 3, then 1 per second
const row = () => bucket.tryAcquire('u1');
console.log('bucket burst:', [row(), row(), row(), row()].map((d) => (d.allowed ? 'Y' : 'N')).join(''));
const denied = row();
console.log('retryAfterMs:', denied.retryAfterMs);
clock.t = 1000;
console.log('after 1s:', row().allowed);
assert.equal(bucket.tryAcquire('other').allowed, true); // keys are independent

const win = new SlidingWindowLimiter(2, 1000, { now: () => clock.t });
clock.t = 5000;
const w = [win.tryAcquire('k'), (clock.t = 5400, win.tryAcquire('k')), (clock.t = 5800, win.tryAcquire('k'))];
console.log('window:', w.map((d) => (d.allowed ? 'Y' : 'N')).join(''), 'retryAfterMs:', w[2].retryAfterMs);
clock.t = 6001;
console.log('window reopened:', win.tryAcquire('k').allowed);

const mw = rateLimit(new SlidingWindowLimiter(1, 60_000, clock), (r) => r.ip);
const mkRes = () => {
  const out: { code: number; headers: Record<string, string>; body?: unknown } = { code: 200, headers: {} };
  const res: Res = {
    status(c) { out.code = c; return res; },
    set(h, v) { out.headers[h] = v; return res; },
    json(b) { out.body = b; },
  };
  return { res, out };
};
const req = { ip: '1.2.3.4', headers: {} };
let reached = 0;
for (let i = 0; i < 2; i++) {
  const { res, out } = mkRes();
  mw(req, res, () => reached++);
  console.log('http', out.code, JSON.stringify(out.headers));
}
assert.equal(reached, 1);
console.log('ok');
```

Expected output:

```text
bucket burst: YYYN
retryAfterMs: 1000
after 1s: true
window: YYN retryAfterMs: 200
window reopened: true
http 200 {"X-RateLimit-Remaining":"0"}
http 429 {"X-RateLimit-Remaining":"0","Retry-After":"60"}
ok
```

## Extensions

- Distributed limiting: keep state in Redis. Token bucket as a Lua script (`GET`, compute, `SET` with `PEXPIRE`) so the update is atomic. Sliding window with a sorted set (`ZREMRANGEBYSCORE`, `ZCARD`, `ZADD`).
- Multiple limits per request (per second and per day): compose limiters and require all to allow; return the largest `retryAfterMs`.
- Different limits per plan: a `LimitResolver(key) -> config` and a limiter map built lazily.
- Idle key cleanup: a periodic sweep, or store the keys in the [TTL store](./04-key-value-store-ttl.md).
- Fail open or closed when Redis is down: usually fail open for public APIs and closed for expensive or abuse-prone endpoints.
- Algorithm comparison: fixed window is cheapest but allows a 2x burst at the window edge; sliding log is exact but memory heavy; sliding counter is approximate and cheap; token bucket allows controlled bursts; leaky bucket smooths output.

## Complexity

- Token bucket: O(1) time and O(1) space per key.
- Sliding window log: O(limit) time per request for the filter (a deque with head pops gives amortized O(1)) and O(limit) space per key.
