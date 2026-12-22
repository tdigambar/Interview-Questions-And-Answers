# 4. In-Memory Key-Value Store with TTL

A Redis-lite store with per-key expiry. It checks whether you can combine lazy expiry (correctness on read) with active expiry (memory reclamation) without a timer per key.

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

- `set(key, value, ttlMs?)`, `get(key)`, `delete(key)`, `ttl(key)`, `size()`.
- A key past its TTL behaves as absent.
- Overwriting a key replaces its TTL. A `set` without TTL makes the key persistent.

Non-functional:

- O(1) reads and O(log n) expiry bookkeeping.
- Expired entries must eventually free memory even if nobody reads them.
- Clock is injected.

## Clarifying Questions

- Is the TTL relative (ms from now) or absolute?
- Should `size()` count entries that expired but are not yet swept? (Here it does not.)
- Do we need a max size or eviction on top of TTL? (See [Cache with Eviction Policies](./02-cache-eviction-policies.md).)
- Single process only, or persistence and replication too?

## Entities and Class Diagram

```mermaid
classDiagram
    class KvStore~V~ {
        +set(key, value, ttlMs)
        +get(key) V
        +delete(key) boolean
        +ttl(key) number
        +size() number
        +sweep() number
        +startSweeper(intervalMs)
    }
    class Entry~V~ {
        +value V
        +expiresAt number
    }
    class MinHeap {
        +push(item)
        +peek() item
        +pop() item
    }
    KvStore "1" o-- "*" Entry
    KvStore --> MinHeap
```

## Key Design Decisions

- Two mechanisms, as in Redis. Lazy expiry: `get` checks the deadline and deletes the entry. Active expiry: `sweep()` pops the min-heap while the earliest deadline has passed.
- One timer for the whole store, not `setTimeout` per key. A million timers cost far more than a heap.
- The heap can hold stale items (a key was overwritten or deleted). When popped, compare the heap deadline with the live entry's `expiresAt` and ignore a mismatch. This avoids an O(n) removal from the heap.
- `startSweeper` uses `setInterval(...).unref()` so the timer does not keep the process alive.
- Java mapping: `ConcurrentHashMap` plus a `DelayQueue` or a `ScheduledExecutorService`. Caffeine does this with a timer wheel.

## Implementation

Run with `node 04-key-value-store-ttl.ts`.

```ts
import assert from 'node:assert/strict';

interface Clock { now(): number }
interface Entry<V> { value: V; expiresAt: number } // Infinity means no expiry
interface HeapItem { at: number; key: string }

class MinHeap {
  private a: HeapItem[] = [];
  get length() { return this.a.length; }
  peek(): HeapItem | undefined { return this.a[0]; }
  push(item: HeapItem) {
    const a = this.a;
    a.push(item);
    let i = a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (a[p].at <= a[i].at) break;
      [a[p], a[i]] = [a[i], a[p]];
      i = p;
    }
  }
  pop(): HeapItem | undefined {
    const a = this.a;
    if (a.length === 0) return undefined;
    const top = a[0];
    const last = a.pop()!;
    if (a.length > 0) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1;
        let m = i;
        if (l < a.length && a[l].at < a[m].at) m = l;
        if (r < a.length && a[r].at < a[m].at) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }
}

class KvStore<V> {
  private data = new Map<string, Entry<V>>();
  private heap = new MinHeap();
  private clock: Clock;
  constructor(clock: Clock) { this.clock = clock; }

  set(key: string, value: V, ttlMs?: number): void {
    const expiresAt = ttlMs === undefined ? Infinity : this.clock.now() + ttlMs;
    this.data.set(key, { value, expiresAt });
    if (expiresAt !== Infinity) this.heap.push({ at: expiresAt, key });
  }
  get(key: string): V | undefined {
    const e = this.live(key);
    return e?.value;
  }
  delete(key: string): boolean {
    const had = this.live(key) !== undefined;
    this.data.delete(key);
    return had;
  }
  /** Remaining ms, Infinity if persistent, -1 if the key is absent. */
  ttl(key: string): number {
    const e = this.live(key);
    return e ? e.expiresAt - this.clock.now() : -1;
  }
  size(): number {
    this.sweep();
    return this.data.size;
  }
  /** Active expiry. Returns the number of entries removed. */
  sweep(): number {
    let removed = 0;
    const now = this.clock.now();
    while (this.heap.length > 0 && this.heap.peek()!.at <= now) {
      const { at, key } = this.heap.pop()!;
      const e = this.data.get(key);
      if (e && e.expiresAt === at) { this.data.delete(key); removed++; } // else stale heap item
    }
    return removed;
  }
  startSweeper(intervalMs: number): () => void {
    const t = setInterval(() => this.sweep(), intervalMs);
    t.unref();
    return () => clearInterval(t);
  }
  private live(key: string): Entry<V> | undefined {
    const e = this.data.get(key);
    if (e && e.expiresAt <= this.clock.now()) { this.data.delete(key); return undefined; }
    return e;
  }
}

// Demo
const clock = { t: 0, now() { return this.t; } };
const kv = new KvStore<string>(clock);
kv.set('session', 'abc', 1000);
kv.set('config', 'v1');           // persistent
kv.set('temp', 'x', 500);
console.log('t=0    get session:', kv.get('session'), 'ttl:', kv.ttl('session'));
clock.t = 400;
kv.set('temp', 'y', 500);         // refresh: now expires at 900, old heap item is stale
clock.t = 600;
console.log('t=600  get temp:', kv.get('temp'), 'size:', kv.size());
clock.t = 1000;
console.log('t=1000 get session:', kv.get('session'), 'ttl(config):', kv.ttl('config'));
console.log('t=1000 sweep removed:', kv.sweep(), 'size:', kv.size());
assert.equal(kv.delete('config'), true);
assert.equal(kv.delete('config'), false);
assert.equal(kv.ttl('missing'), -1);
console.log('ok');
```

Expected output:

```text
t=0    get session: abc ttl: 1000
t=600  get temp: y size: 3
t=1000 get session: undefined ttl(config): Infinity
t=1000 sweep removed: 1 size: 1
ok
```

## Extensions

- `EXPIRE`, `PERSIST` and `INCR` commands: small methods on the same entry model.
- Max memory and eviction: combine with an [eviction policy](./02-cache-eviction-policies.md); Redis evicts volatile keys first (`volatile-lru`).
- Sampling expiry (Redis style): each cycle test 20 random keys with a TTL and repeat if more than 25 percent were expired. Cheaper than a heap at huge scale.
- Timer wheel: O(1) insert and expiry for large TTL volumes; used by Netty and Kafka.
- Persistence: append-only log of writes plus periodic snapshot; replay while skipping entries whose deadline has passed.
- Notify on expiry: publish to the [event bus](./05-pubsub-event-bus.md).

## Complexity

- `get`, `delete`, `ttl`: O(1) amortized.
- `set` with TTL: O(log n) for the heap push.
- `sweep`: O(k log n) for k expired items.
- Space: O(n) plus up to one stale heap item per overwrite until swept.
