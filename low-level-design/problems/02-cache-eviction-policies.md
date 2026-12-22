# 2. Cache with Pluggable Eviction Policies (LRU, LFU, FIFO)

This problem is about the design angle: a cache that does not know which eviction rule it uses. The data-structure internals of LRU and LFU are already covered in [DSA: How do you design an LRU cache?](../../dsa/README.md#35-how-do-you-design-an-lru-cache) and [DSA: How do you design an LFU cache?](../../dsa/README.md#36-how-do-you-design-an-lfu-cache). Read those first; this page shows how to split storage from policy.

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

- Fixed capacity. `get(key)` and `put(key, value)` in O(1).
- When full, `put` of a new key evicts one entry chosen by the policy.
- Policy is chosen at construction: LRU, LFU, or FIFO.
- Report hits, misses, and evicted keys.

Non-functional:

- Adding a new policy (for example random or TTL-first) must not change `Cache`.
- Generic over key and value types.

## Clarifying Questions

- What is the tie-break for LFU when frequencies are equal (usually least recently used)?
- Is `put` of an existing key counted as an access?
- Is the cache shared across async callers? (In Node a synchronous cache is safe. A loading cache needs request coalescing, see Extensions.)
- Do we need a size limit by entry count or by bytes?

## Entities and Class Diagram

```mermaid
classDiagram
    class Cache~K,V~ {
        +get(key) V
        +put(key, value)
        +delete(key)
        +stats() Stats
    }
    class EvictionPolicy~K~ {
        <<interface>>
        +recordInsert(key)
        +recordAccess(key)
        +recordRemove(key)
        +evict() K
    }
    Cache --> EvictionPolicy
    EvictionPolicy <|.. LruPolicy
    EvictionPolicy <|.. LfuPolicy
    EvictionPolicy <|.. FifoPolicy
```

## Key Design Decisions

- Strategy pattern. `Cache` owns the key-to-value map; the policy owns only ordering metadata. Neither can corrupt the other.
- The policy sees events (`insert`, `access`, `remove`) and answers one question: who is the victim?
- LRU uses a `Set` as an ordered list. JavaScript `Set` and `Map` iterate in insertion order, so delete-then-add moves a key to the newest end in O(1). In Java use `LinkedHashMap` with `accessOrder=true` and override `removeEldestEntry`.
- LFU keeps `key -> frequency` and `frequency -> Set<key>` buckets plus a `min` pointer. Within a bucket the `Set` order gives the LRU tie-break.
- Not thread-safe by design. In Java wrap it in a lock; `LinkedHashMap` is not concurrent, and even a read mutates the order.

## Implementation

Run with `node 02-cache-eviction-policies.ts`.

```ts
import assert from 'node:assert/strict';

interface EvictionPolicy<K> {
  recordInsert(key: K): void;
  recordAccess(key: K): void;
  recordRemove(key: K): void;
  evict(): K | undefined;
}

class LruPolicy<K> implements EvictionPolicy<K> {
  private order = new Set<K>();
  recordInsert(k: K) { this.order.add(k); }
  recordAccess(k: K) { this.order.delete(k); this.order.add(k); }
  recordRemove(k: K) { this.order.delete(k); }
  evict() { return this.order.values().next().value; } // oldest first
}

class FifoPolicy<K> implements EvictionPolicy<K> {
  private order = new Set<K>();
  recordInsert(k: K) { this.order.add(k); }
  recordAccess(_k: K) {}
  recordRemove(k: K) { this.order.delete(k); }
  evict() { return this.order.values().next().value; }
}

class LfuPolicy<K> implements EvictionPolicy<K> {
  private freq = new Map<K, number>();
  private buckets = new Map<number, Set<K>>();
  private min = 0;
  private bucket(f: number): Set<K> {
    let b = this.buckets.get(f);
    if (!b) { b = new Set(); this.buckets.set(f, b); }
    return b;
  }
  private detach(k: K, f: number) {
    const b = this.buckets.get(f)!;
    b.delete(k);
    if (b.size === 0) this.buckets.delete(f);
  }
  recordInsert(k: K) { this.freq.set(k, 1); this.bucket(1).add(k); this.min = 1; }
  recordAccess(k: K) {
    const f = this.freq.get(k)!;
    this.detach(k, f);
    this.freq.set(k, f + 1);
    this.bucket(f + 1).add(k);
    if (this.min === f && !this.buckets.has(f)) this.min = f + 1;
  }
  recordRemove(k: K) {
    const f = this.freq.get(k);
    if (f === undefined) return;
    this.detach(k, f);
    this.freq.delete(k);
  }
  evict() {
    if (!this.buckets.has(this.min)) this.min = Math.min(...this.buckets.keys()); // after explicit delete
    return this.buckets.get(this.min)?.values().next().value;
  }
}

class Cache<K, V> {
  private data = new Map<K, V>();
  private hits = 0;
  private misses = 0;
  readonly evicted: K[] = [];
  private capacity: number;
  private policy: EvictionPolicy<K>;
  constructor(capacity: number, policy: EvictionPolicy<K>) {
    if (capacity < 1) throw new RangeError('capacity must be >= 1');
    this.capacity = capacity;
    this.policy = policy;
  }
  get(key: K): V | undefined {
    if (!this.data.has(key)) { this.misses++; return undefined; }
    this.hits++;
    this.policy.recordAccess(key);
    return this.data.get(key);
  }
  put(key: K, value: V): void {
    if (this.data.has(key)) {
      this.data.set(key, value);
      this.policy.recordAccess(key);
      return;
    }
    if (this.data.size >= this.capacity) {
      const victim = this.policy.evict() as K;
      this.delete(victim);
      this.evicted.push(victim);
    }
    this.data.set(key, value);
    this.policy.recordInsert(key);
  }
  delete(key: K): boolean {
    this.policy.recordRemove(key);
    return this.data.delete(key);
  }
  stats() { return { hits: this.hits, misses: this.misses, size: this.data.size }; }
}

// Demo: same operations, three policies.
function scenario(name: string, policy: EvictionPolicy<string>) {
  const c = new Cache<string, number>(2, policy);
  c.put('a', 1);
  c.get('a');
  c.get('a');
  c.put('b', 2);
  c.put('c', 3); // forces one eviction
  c.get('zzz');  // miss
  console.log(name.padEnd(5), 'evicted:', c.evicted.join(','), 'stats:', JSON.stringify(c.stats()));
  return c;
}
const lru = scenario('LRU', new LruPolicy());
const lfu = scenario('LFU', new LfuPolicy());
const fifo = scenario('FIFO', new FifoPolicy());
assert.deepEqual(lru.evicted, ['a']);  // a is older than b, access counts do not matter
assert.deepEqual(lfu.evicted, ['b']);  // a was used 3 times, b once
assert.deepEqual(fifo.evicted, ['a']); // first in, first out
console.log('ok');
```

Expected output:

```text
LRU   evicted: a stats: {"hits":2,"misses":1,"size":2}
LFU   evicted: b stats: {"hits":2,"misses":1,"size":2}
FIFO  evicted: a stats: {"hits":2,"misses":1,"size":2}
ok
```

## Extensions

- TTL: add `recordExpire` or let `Cache` check an expiry map on `get` (see [Key-Value Store with TTL](./04-key-value-store-ttl.md)).
- Loading cache (cache-aside inside the class): store the in-flight `Promise` in the map so concurrent `get` calls for the same missing key trigger one load. This is the async interleaving problem in Node.
- Size-based eviction: give each entry a weight and loop `evict()` until the total fits.
- Write-through or write-behind: introduce a `Store` interface the cache delegates to.
- Distributed cache: consistent hashing across nodes; local cache in front with a short TTL.
- Metrics: wrap `Cache` with a decorator instead of adding counters to it.

## Complexity

- LRU and FIFO: `get`, `put`, `delete` are O(1).
- LFU: O(1) with the frequency buckets. The `Math.min` fallback is O(distinct frequencies) and runs only after an explicit `delete` emptied the minimum bucket.
- Space: O(capacity) for the data plus O(capacity) policy metadata.
