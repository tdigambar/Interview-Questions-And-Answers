# System Design Interview Guide

> Related: [Design Patterns](../design-patterns/README.md) | [SOLID](../solid/README.md) | [Microservices](../microservices/README.md)

A guide to system design interviews: a framework for structuring your answer, the fundamentals you are expected to know (scaling, caching, storage, consistency, queues, reliability), back-of-envelope numbers, and twelve classic designs with requirements, API, data model, architecture and trade-offs. Figures marked "approximate" are rounded, commonly quoted values. Real numbers depend on hardware, cloud provider and workload, so state your assumptions out loud.

## Table of Contents

- [Answering Framework](#answering-framework)
  - [1. How do you structure a system design answer?](#1-how-do-you-structure-a-system-design-answer)
  - [2. How do you do back-of-envelope estimation?](#2-how-do-you-do-back-of-envelope-estimation)
- [Fundamentals](#fundamentals)
  - [3. How do you scale a system: vertical vs horizontal?](#3-how-do-you-scale-a-system-vertical-vs-horizontal)
  - [4. How does load balancing work?](#4-how-does-load-balancing-work)
  - [5. What are the caching strategies and how do you invalidate a cache?](#5-what-are-the-caching-strategies-and-how-do-you-invalidate-a-cache)
  - [6. What does a CDN do?](#6-what-does-a-cdn-do)
  - [7. SQL vs NoSQL: how do you choose?](#7-sql-vs-nosql-how-do-you-choose)
  - [8. What are replication and sharding?](#8-what-are-replication-and-sharding)
  - [9. What is consistent hashing?](#9-what-is-consistent-hashing)
  - [10. What consistency models exist?](#10-what-consistency-models-exist)
  - [11. What are CAP and PACELC?](#11-what-are-cap-and-pacelc)
  - [12. How do database indexes work and what do they cost?](#12-how-do-database-indexes-work-and-what-do-they-cost)
  - [13. When do you use message queues and streams?](#13-when-do-you-use-message-queues-and-streams)
  - [14. What are the rate limiting algorithms?](#14-what-are-the-rate-limiting-algorithms)
  - [15. What is idempotency and how do you implement it?](#15-what-is-idempotency-and-how-do-you-implement-it)
  - [16. What do you need to know about consensus?](#16-what-do-you-need-to-know-about-consensus)
  - [17. What does observability involve?](#17-what-does-observability-involve)
  - [18. Which reliability patterns should you know?](#18-which-reliability-patterns-should-you-know)
- [Classic Designs](#classic-designs)
  - [19. Design a URL shortener](#19-design-a-url-shortener)
  - [20. Design a rate limiter](#20-design-a-rate-limiter)
  - [21. Design a chat system](#21-design-a-chat-system)
  - [22. Design a news feed](#22-design-a-news-feed)
  - [23. Design a notification service](#23-design-a-notification-service)
  - [24. Design file storage (Dropbox)](#24-design-file-storage-dropbox)
  - [25. Design video streaming](#25-design-video-streaming)
  - [26. Design search autocomplete](#26-design-search-autocomplete)
  - [27. Design ride-sharing and location services](#27-design-ride-sharing-and-location-services)
  - [28. Design a payment system](#28-design-a-payment-system)
  - [29. Design a distributed cache](#29-design-a-distributed-cache)
  - [30. Design a web crawler](#30-design-a-web-crawler)
- [Quick Reference](#quick-reference)

---

## Answering Framework

### 1. How do you structure a system design answer?

Spend about 45 minutes like this. The order matters more than the exact timing.

| Step | Time | What to do |
|------|------|------------|
| 1. Requirements | 5 min | Clarify functional requirements (what the system does) and non-functional requirements (scale, latency, availability, consistency, durability). Agree on what is out of scope. |
| 2. Estimation | 5 min | Estimate QPS, read/write ratio, storage and bandwidth. Use the numbers to justify decisions, such as whether one database is enough. |
| 3. API | 5 min | Define the main endpoints or RPCs, with parameters, pagination and auth. |
| 4. Data model | 5 min | Entities, relationships, access patterns, choice of database, partition key. |
| 5. High-level design | 10 min | Boxes and arrows: clients, load balancer, services, caches, databases, queues. Walk through the main flows end to end. |
| 6. Deep dives | 10 min | Pick the 1-2 hardest parts (hot keys, fan-out, consistency) and go deep, ideally the ones the interviewer shows interest in. |
| 7. Bottlenecks and wrap-up | 5 min | Single points of failure, scaling limits, failure modes, monitoring, and what you would do next. |

Habits that help:

- Ask questions first and write down the assumptions. Do not start drawing at once.
- Start with the simplest design that works (one server and one database), then evolve it where the numbers say it breaks.
- Name trade-offs explicitly ("I choose eventual consistency here because ..., and the cost is ...").
- Drive the discussion and check in with the interviewer, but do not wait to be led.
- Cover failure: what happens when a node, a zone, or a dependency fails?

Non-functional checklist: availability target, latency target (for example p99), consistency needs, durability, read/write ratio, data retention, security and privacy, cost.

### 2. How do you do back-of-envelope estimation?

Round aggressively and use powers of ten. The goal is the order of magnitude.

**Useful constants (approximate):**

| Quantity | Value |
|----------|-------|
| Seconds per day | 86,400 (about 10^5) |
| Seconds per month / year | about 2.6 x 10^6 / 3.15 x 10^7 |
| 1 million requests per day | about 12 requests per second |
| 100 million requests per day | about 1,200 requests per second |
| Peak traffic | commonly assumed at 2-5x average |
| 1 KB / 1 MB / 1 GB / 1 TB / 1 PB | 10^3 / 10^6 / 10^9 / 10^12 / 10^15 bytes |
| 1 char | 1 byte in ASCII, 1-4 bytes in UTF-8 |
| UUID | 16 bytes binary, 36 characters as text |

**Availability downtime per year:** 99% is about 3.65 days, 99.9% about 8.8 hours, 99.99% about 53 minutes, 99.999% about 5 minutes.

**Latency numbers (approximate, original figures by Jeff Dean, modern hardware is faster for some rows):**

| Operation | Latency |
|-----------|---------|
| L1 cache reference | 0.5 ns |
| Branch mispredict | 5 ns |
| L2 cache reference | 7 ns |
| Mutex lock/unlock | 25 ns |
| Main memory reference | 100 ns |
| Compress 1 KB | 2-3 microseconds |
| Send 1 KB over 1 Gbps network | 10 microseconds |
| Read 4 KB randomly from SSD | 150 microseconds |
| Read 1 MB sequentially from memory | 250 microseconds |
| Round trip within the same datacenter | 500 microseconds |
| Read 1 MB sequentially from SSD | 1 ms |
| Disk seek (spinning disk) | 10 ms |
| Read 1 MB sequentially from disk | 20-30 ms |
| Send packet CA to Netherlands and back | 150 ms |

Takeaways: memory is about 1000x faster than SSD for random access, cross-region round trips cost 100+ ms, and sequential access beats random access. Avoid cross-region calls on the critical path.

**Typical single-node capacities (very rough, depends on workload):** a well-tuned web server handles thousands of requests per second; a single relational database handles on the order of thousands to tens of thousands of simple queries per second; a single Redis instance handles on the order of 100,000 operations per second. Use them as sanity checks, not as facts.

**Worked example: a photo-sharing service**

- Assumptions: 100 million daily active users, each uploads 0.1 photos and views 50 photos per day, average photo 2 MB.
- Upload QPS: 100M x 0.1 / 86,400 = 10M / 86,400 = about 115 per second (peak about 3x, around 350).
- Read QPS: 100M x 50 / 86,400 = about 58,000 per second (served mostly from CDN and cache).
- Storage per day: 10M photos x 2 MB = 20 TB per day, about 7.3 PB per year before replication or thumbnails.
- Egress bandwidth: 58,000 per second x 2 MB = 116 GB/s if every view fetched the original, which is why you serve resized images and put a CDN in front.

Conclusion: reads dominate, the photo bytes belong in object storage with a CDN, and only metadata goes in a database.

---

## Fundamentals

### 3. How do you scale a system: vertical vs horizontal?

- **Vertical scaling (scale up):** bigger machine. Simple, no code changes, but it has a hard ceiling, costs more per unit at the top end, and remains a single point of failure.
- **Horizontal scaling (scale out):** more machines behind a load balancer. It scales further and gives fault tolerance, but requires stateless services, data partitioning and handling of partial failure.

Making the app tier horizontally scalable:

1. Keep services **stateless**: move sessions to a shared store (Redis) or use signed tokens (JWT).
2. Put a load balancer in front and add instances with auto-scaling.
3. Scale reads with caches and read replicas.
4. Scale writes with sharding (partitioning).
5. Move slow work off the request path with queues and asynchronous workers.
6. Split into services only when team size or independent scaling justifies it (see [Microservices](../microservices/README.md)).

A typical path is single server, then separate database, then load-balanced app tier, then cache and read replicas, then CDN, then queue-based async processing, then sharding, then multi-region.

### 4. How does load balancing work?

A load balancer (LB) distributes traffic across servers, runs health checks, and removes failed instances.

| Layer | Operates on | Notes |
|-------|-------------|-------|
| L4 (transport) | IP and TCP/UDP port | Fast, protocol-agnostic, no content routing |
| L7 (application) | HTTP headers, path, cookies | Path-based routing, TLS termination, header rewriting, higher cost |

Algorithms:

| Algorithm | Use when |
|-----------|----------|
| Round robin / weighted round robin | Similar requests and servers |
| Least connections / least response time | Requests vary in duration |
| IP hash / consistent hashing | You need affinity (cache locality, sticky sessions) with minimal reshuffling when servers change |
| Power of two choices | Large fleets: pick two random servers and send to the less loaded one; avoids herd behavior |

Other points:

- The LB itself must not be a single point of failure: use an active-passive or active-active pair, or DNS and anycast across several LBs.
- Global traffic management uses DNS-based routing (latency, geo, weighted) across regions.
- Prefer stateless backends so any server can handle any request. Sticky sessions hurt balance and failover.
- Examples: NGINX, HAProxy, Envoy, AWS ALB (L7) and NLB (L4).

### 5. What are the caching strategies and how do you invalidate a cache?

Caching trades freshness and complexity for latency and load reduction. Caches exist at every layer: browser, CDN, API gateway, application (in-process or Redis/Memcached), and database buffer pool.

| Strategy | How it works | Pros | Cons |
|----------|--------------|------|------|
| Cache-aside (lazy loading) | App checks the cache; on miss, reads the DB and populates the cache | Simple; only requested data is cached; cache failure is survivable | Miss penalty; stale data possible; race conditions |
| Read-through | Cache library loads from the DB on miss | Simpler app code | Cache must know the data source |
| Write-through | Writes go to the cache and DB synchronously | Cache always fresh | Higher write latency; caches data that may never be read |
| Write-back (write-behind) | Write to the cache, flush to the DB asynchronously | Very fast writes, batching | Data loss if the cache dies before flushing |
| Write-around | Write to the DB only; the cache fills on read | Avoids polluting the cache | First read after a write misses |

**Eviction:** LRU is the common default; LFU keeps frequently used items; TTL bounds staleness.

**Invalidation** ("one of the two hard things"):

- **TTL:** simplest. Choose a TTL that matches how stale the data may be. Add random jitter so keys do not expire together.
- **Explicit invalidation:** delete (preferred over update) the key when the source changes. Delete after the DB commit to narrow the race window.
- **Event-driven:** publish change events (CDC from the database log) and have consumers invalidate.
- **Versioned keys:** put a version in the key (`user:42:v7`) so old entries simply become unreachable.

**Failure modes:**

- **Cache stampede (thundering herd):** a hot key expires and thousands of requests hit the DB. Fix with request coalescing (single flight), locks, early/probabilistic refresh, or serve-stale-while-revalidate.
- **Cache penetration:** requests for keys that do not exist bypass the cache. Fix with negative caching (cache the "not found") or a Bloom filter.
- **Hot key:** one key overloads one cache node. Fix with local in-process caching, key replication (`key#1..N`), or splitting.
- **Cache avalanche:** many keys expire or the cache fails at once. Use TTL jitter, replicas, and rate limiting to the DB.

### 6. What does a CDN do?

A content delivery network is a geographically distributed set of edge servers that cache content close to users. It reduces latency, offloads the origin and absorbs traffic spikes and some DDoS attacks.

- **Pull CDN:** the edge fetches from the origin on the first request, then caches by `Cache-Control` / `TTL`. Simple; the first request is slow.
- **Push CDN:** you upload content to the CDN ahead of time. Good for large, rarely changing files such as video, with more operational effort.
- **Invalidation:** purge by URL or tag, or use **versioned/fingerprinted file names** (`app.3f9a1c.js`) with long TTLs so purges are rarely needed.
- **Suitable content:** static assets, images, video segments, software downloads; also cacheable API responses and edge compute.
- **Concerns:** cache key design (query strings, headers such as `Vary`), private content (signed URLs or cookies), origin shielding to limit origin load, and cost per GB.

### 7. SQL vs NoSQL: how do you choose?

| | Relational (SQL) | NoSQL |
|---|------------------|-------|
| Model | Tables, rows, joins, schema | Key-value, document, wide-column, graph |
| Transactions | ACID, multi-row | Varies; often single-key or single-partition (some support multi-document) |
| Scaling | Vertical plus read replicas; sharding is manual (some distributed SQL exists) | Designed for horizontal partitioning |
| Query flexibility | Ad hoc queries, joins, aggregates | Access patterns defined up front; limited joins |
| Examples | PostgreSQL, MySQL | DynamoDB, Cassandra, MongoDB, Redis, Neo4j |

Choose SQL when data is relational, you need strong consistency and transactions (payments, inventory), and the scale fits one primary plus replicas. Choose NoSQL when you need very high write throughput or huge volume with predictable key-based access, flexible schema, or low-latency lookups. Many systems use both (polyglot persistence): for example SQL for orders, Redis for sessions, Elasticsearch for search, object storage for blobs.

Rule of thumb: start with a relational database unless the requirements clearly rule it out. "NoSQL scales, SQL does not" is an oversimplification, because well-designed relational systems serve very large workloads.

### 8. What are replication and sharding?

**Replication** copies data to several nodes for availability and read scaling.

- **Single-leader (primary-replica):** writes go to the leader and replicate to followers. Reads can go to followers, which may lag (replication lag causes read-your-writes anomalies). Failover promotes a follower. Synchronous replication gives durability but adds latency; asynchronous is faster but can lose recent writes on failover.
- **Multi-leader:** several nodes accept writes (multi-region). It needs conflict resolution (last-write-wins, CRDTs, application merge).
- **Leaderless (Dynamo-style):** clients write to W of N replicas and read from R. If R + W > N, reads overlap the latest write (quorum). Uses read repair and hinted handoff.

**Sharding (partitioning)** splits data across nodes so each holds a subset, scaling writes and storage.

| Strategy | Description | Trade-off |
|----------|-------------|-----------|
| Range | Key ranges per shard | Efficient range scans; hot spots on sequential keys (timestamps) |
| Hash | `hash(key) mod N` or consistent hashing | Even distribution; range queries need scatter-gather |
| Directory | Lookup table maps key to shard | Flexible; the lookup service is a dependency |

Challenges: choosing a partition key with high cardinality that matches the main access pattern and avoids hot spots, cross-shard joins and transactions (avoid or use [sagas](../design-patterns/README.md#33-saga-pattern) or 2PC), re-sharding (use many small logical shards or consistent hashing), and secondary indexes (local vs global). A celebrity or hot key needs special handling (key splitting, caching).

Avoid sharding until a single node with replicas, indexing, and table partitioning is no longer enough. Managed or distributed SQL options (Vitess, Citus, CockroachDB, Spanner) handle much of the routing and re-sharding work.

### 9. What is consistent hashing?

Consistent hashing maps both keys and nodes onto a ring (for example hash space 0 to 2^32 - 1). A key belongs to the first node clockwise from its position. When a node joins or leaves, only the keys between it and its neighbor move, roughly 1/N of the keys. With `hash(key) % N`, changing N remaps almost all keys, which would invalidate nearly an entire cache.

**Virtual nodes:** each physical node is placed on the ring many times (for example 100-200 points). This evens out load and lets a failed node's keys spread over many nodes instead of one neighbor. Heterogeneous nodes get more virtual nodes in proportion to capacity.

Uses: distributed caches (memcached clients), partitioned databases (Dynamo, Cassandra), load balancing with affinity, CDN request routing. Lookup is O(log M) with binary search over M ring points. For replication, store a key on the next R distinct physical nodes clockwise.

```javascript
const crypto = require("node:crypto");

class ConsistentHash {
  constructor(vnodes = 100) {
    this.vnodes = vnodes;
    this.points = []; // sorted [position, node]
  }

  static hash(s) {
    return crypto.createHash("md5").update(s).digest().readUInt32BE(0);
  }

  addNode(node) {
    for (let i = 0; i < this.vnodes; i++) {
      this.points.push([ConsistentHash.hash(`${node}#${i}`), node]);
    }
    this.points.sort((a, b) => a[0] - b[0]);
  }

  removeNode(node) {
    this.points = this.points.filter(([, n]) => n !== node);
  }

  getNode(key) {
    if (this.points.length === 0) return null;
    const h = ConsistentHash.hash(key);
    let lo = 0, hi = this.points.length; // first point with position >= h
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.points[mid][0] < h) lo = mid + 1; else hi = mid;
    }
    return this.points[lo % this.points.length][1]; // wrap around
  }
}

const ring = new ConsistentHash();
["A", "B", "C"].forEach((n) => ring.addNode(n));
const keys = Array.from({ length: 10000 }, (_, i) => `user:${i}`);
const before = keys.map((k) => ring.getNode(k));
ring.addNode("D");
const moved = keys.filter((k, i) => ring.getNode(k) !== before[i]).length;
console.log(`moved ${(moved / keys.length * 100).toFixed(0)}%`); // roughly 25%, versus about 75% with modulo hashing
```

### 10. What consistency models exist?

From strongest to weakest:

| Model | Guarantee |
|-------|-----------|
| Linearizable (strong) | Every operation appears to take effect atomically at one point between its start and end; all clients see the latest write. Costs latency and availability. |
| Sequential | All clients see operations in the same order, which need not match real time |
| Causal | Operations that are causally related are seen in order by everyone; concurrent ones may differ |
| Read-your-writes / monotonic reads | Session guarantees: you see your own writes and never go back in time |
| Eventual | If writes stop, replicas converge. No guarantee about what a read sees meanwhile |

Do not confuse **ACID consistency** (database invariants hold after a transaction) with **distributed consistency** (replicas agree). Techniques for eventual consistency: read repair, anti-entropy (Merkle trees), vector clocks, CRDTs, last-write-wins (can lose data when clocks are skewed). Choose per use case: balances and inventory need strong consistency, while like counts and feeds tolerate eventual consistency.

Designing for eventual consistency:

- Make handlers idempotent and version the data.
- Show pending states to users instead of pretending an update is complete.
- Give read-your-writes where it matters, by reading from the primary or passing a version token.
- Resolve conflicts with last-write-wins, CRDTs, or a domain-specific merge.

### 11. What are CAP and PACELC?

**CAP theorem:** when a network **P**artition occurs, a distributed data store must choose between **C**onsistency (linearizability: every read gets the latest write or an error) and **A**vailability (every request to a non-failing node gets a response). Partitions cannot be ruled out in real networks, so the real choice is between CP and AP **during a partition**. When there is no partition, you can have both. "Pick 2 of 3" is a misleading summary.

- **CP examples:** systems that refuse requests on the minority side (etcd, ZooKeeper, HBase, Spanner-style systems).
- **AP examples:** systems that keep serving and reconcile later (Cassandra and DynamoDB with weak settings, DNS).

**PACELC** extends it: if there is a **P**artition, choose **A** or **C**; **E**lse (normal operation), choose between **L**atency and **C**onsistency. Synchronous replication across regions gives consistency at the price of latency. For example, DynamoDB default reads and Cassandra are typically described as PA/EL, while Spanner, etcd, ZooKeeper, and MongoDB with default settings are described as PC/EC. Classification of a product depends on its configuration (for example tunable quorums).

### 12. How do database indexes work and what do they cost?

An index is an auxiliary data structure that speeds up lookups at the cost of extra storage and slower writes.

- **B-tree / B+tree:** the default in most relational databases. Keeps keys sorted, supports equality, range and ordered scans in O(log n). Good for read-heavy workloads.
- **LSM tree** (Cassandra, RocksDB, LevelDB): writes go to an in-memory table and are flushed to sorted immutable files that are compacted in the background. Very high write throughput; reads may check several files (Bloom filters help); compaction causes write amplification.
- **Hash index:** O(1) equality lookups, no range queries.
- **Inverted index:** maps terms to documents; the basis of full-text search (Elasticsearch, Lucene).
- **Geospatial:** geohash, quadtree, R-tree, S2.

Design points: a **composite index** `(a, b)` serves queries on `a` and on `a, b` (leftmost prefix) but not on `b` alone; a **covering index** contains all queried columns so the table is not touched; low-cardinality columns index poorly; every index slows inserts and updates and uses space. Check query plans (`EXPLAIN`). In a sharded system, a **local** secondary index is cheap to write but queries must scatter to all shards, while a **global** index is efficient to read but costly and often asynchronous to maintain.

### 13. When do you use message queues and streams?

Queues decouple producers from consumers, absorb bursts, enable retries, and move slow work off the request path.

| | Message queue (RabbitMQ, SQS) | Log / stream (Kafka, Kinesis) |
|---|-------------------------------|-------------------------------|
| Model | Broker holds messages until a consumer acknowledges them, then deletes | Append-only partitioned log; consumers track offsets; messages are retained for a period |
| Replay | Not normally | Yes, by resetting the offset |
| Ordering | Per queue (FIFO variants) | Per partition |
| Consumers | Competing consumers share work | Consumer groups; each partition goes to one consumer in the group |
| Fit | Task distribution, job processing | Event sourcing, CDC, analytics, multiple independent subscribers |

Key concepts:

- **Delivery semantics:** at-most-once (may lose), at-least-once (may duplicate; the common default), and exactly-once (achievable only within a system through transactions, or in practice by at-least-once delivery plus idempotent consumers). Kafka and RabbitMQ specifics are in [delivery guarantees](../microservices/README.md#15-what-delivery-guarantees-do-kafka-and-rabbitmq-give).
- **Ordering and partitioning:** choose a partition key (for example `user_id`) to keep related events in order. More partitions allow more parallelism.
- **Backpressure and retries:** bounded queues, exponential backoff, and a **dead-letter queue** (DLQ) for poison messages (see [DLQs and poison messages](../microservices/README.md#16-what-are-dead-letter-queues-and-poison-messages) and [backpressure](../microservices/README.md#17-what-is-backpressure)).
- **Outbox pattern:** write the event to an `outbox` table in the same transaction as the data change, then publish it asynchronously. This avoids the dual-write problem. See [Outbox Pattern](../design-patterns/README.md#34-outbox-pattern).
- **Pub/sub** fans one event out to many independent subscribers.

### 14. What are the rate limiting algorithms?

| Algorithm | Idea | Pros / cons |
|-----------|------|-------------|
| Token bucket | A bucket refills at rate r up to capacity b; each request takes a token | Allows bursts up to b; small state (tokens, last refill time). Widely used |
| Leaky bucket | Requests enter a queue processed at a fixed rate | Smooth output; no bursts; queue adds latency |
| Fixed window counter | Count per time window | Simple; up to 2x burst at window edges |
| Sliding window log | Store timestamps of requests | Accurate; memory heavy |
| Sliding window counter | Weighted sum of current and previous window counts | Good accuracy, low memory; approximate |

The limiter key is user, API key, IP or endpoint. Distributed implementation, response headers, fail-open vs fail-closed, and edge vs per-service limits are covered in [Design a rate limiter](#20-design-a-rate-limiter). For where to enforce limits in a microservices system, see [rate limiting in microservices](../microservices/README.md#20-what-is-rate-limiting).

### 15. What is idempotency and how do you implement it?

An operation is idempotent if repeating it has the same effect as doing it once. It matters because networks fail, clients retry, and queues deliver at least once, so the same request may arrive twice.

- `GET`, `PUT`, `DELETE` are idempotent by HTTP semantics; `POST` is not.
- **Idempotency key:** the client generates a unique key (UUID) per logical operation and sends it in a header. The server stores `key -> result` (with a TTL) and returns the stored result for duplicates. The key check and the business write must be atomic (unique constraint on the key in the same transaction).
- Concurrent duplicates: use a unique constraint or a lock so the second request waits or gets a "processing" response.
- Natural idempotency: use `SET balance = X` or "upsert by id" rather than `balance = balance + 5`. Conditional writes (version numbers, compare-and-set) also work.
- **Optimistic versioning:** apply an event only if its version is the next expected one.
- **Consumers (inbox/dedup table):** insert the message ID with a unique constraint in the same transaction as the business change. A duplicate insert aborts and the message is skipped. This is the mirror image of the [outbox](../design-patterns/README.md#34-outbox-pattern). The event ID produced by the outbox is the deduplication key.

```sql
-- Consumer, one transaction
INSERT INTO processed_messages (message_id) VALUES ($1);  -- unique, fails on duplicate
UPDATE accounts SET balance = balance - $2 WHERE id = $3;
```

Stripe-style payment APIs are the standard example (see [Design a payment system](#28-design-a-payment-system) and the [payments guide](../payments/README.md#13-how-do-you-make-a-payment-api-safe-to-retry-idempotency-keys)). Delivery guarantees that make idempotent consumers necessary are covered in [Kafka and RabbitMQ delivery guarantees](../microservices/README.md#15-what-delivery-guarantees-do-kafka-and-rabbitmq-give).

### 16. What do you need to know about consensus?

Consensus lets a group of nodes agree on a value (for example who is the leader, or the order of log entries) even when some nodes fail.

- **Paxos** is the classic protocol; **Raft** is designed to be easier to understand and is used by etcd, Consul and CockroachDB (per range). ZooKeeper uses ZAB.
- **Raft in brief:** nodes are leader, follower or candidate. A leader is elected by majority vote in a term; it appends client commands to its log and replicates them to followers; an entry is **committed** once a majority stores it. A leader that loses contact is replaced after an election timeout.
- **Quorum:** a majority of N nodes (N/2 + 1). A cluster of 2f + 1 nodes tolerates f failures, so 3 nodes tolerate 1 and 5 nodes tolerate 2. Even sizes add no fault tolerance.
- **Cost:** every write needs a majority round trip, so consensus clusters are small (3-7 nodes), used for metadata, configuration, locks and leader election, not for bulk data.
- **Distributed transactions:** two-phase commit (2PC) is atomic across participants but blocks if the coordinator fails (see [why microservices avoid 2PC](../microservices/README.md#32-what-is-two-phase-commit-2pc-and-why-is-it-avoided-in-microservices)). [Sagas](../design-patterns/README.md#33-saga-pattern) (a chain of local transactions with compensating actions) are common in microservices, with eventual consistency.
- **Distributed locks:** need fencing tokens, since a paused client may still believe it holds a lease. Do not use a lock with a plain TTL as a correctness guarantee.
- Clock caveat: wall clocks drift. Use logical clocks (Lamport, vector) or consensus-ordered logs for ordering.

### 17. What does observability involve?

Observability is the ability to understand a system's internal state from its outputs: **metrics** (rate, errors, latency percentiles, saturation), **logs** (structured events with correlation IDs), and **traces** (a request's path across services). In an interview, also mention SLIs, SLOs, and error budgets, alerting on user-facing symptoms, and p95/p99 latency rather than averages. The full answer, with distributed tracing, OpenTelemetry, and SLO practices, is in [Observability and distributed tracing](../microservices/README.md#24-what-is-observability-and-how-does-distributed-tracing-work).

### 18. Which reliability patterns should you know?

| Pattern | Purpose |
|---------|---------|
| Timeouts | Never wait forever; set them on every network call and propagate deadlines |
| Retries with exponential backoff and jitter ([details](../microservices/README.md#18-how-should-timeouts-retries-and-exponential-backoff-be-used)) | Recover from transient failures without synchronized retry storms; retry only idempotent operations and cap the attempts |
| Circuit breaker ([details](../design-patterns/README.md#32-circuit-breaker-pattern)) | After repeated failures, stop calling the dependency for a while (closed, open, half-open) to fail fast and let it recover |
| Bulkhead ([details](../microservices/README.md#19-what-is-the-bulkhead-pattern)) | Isolate resources (thread pools, connection pools) per dependency so one failure does not sink everything |
| Load shedding and backpressure | Reject or queue excess work to protect the system under overload |
| Graceful degradation | Serve a reduced experience (cached or default data) when a dependency is down |
| Redundancy and failover | Multiple instances, zones and regions; health checks; avoid single points of failure |
| Replication and backups | Durability; test restores and define RPO (data-loss tolerance) and RTO (recovery time) |
| Deploy safety ([details](../microservices/README.md#36-what-deployment-strategies-are-used-rolling-blue-green-canary)) | Canary and blue-green releases, feature flags, fast rollback |
| Chaos testing | Inject failures to verify recovery before production does it for you |

Availability math: components in series multiply (two 99.9% components give about 99.8%); redundant parallel components improve availability (two independent 99.9% replicas give about 99.9999%, assuming independent failures, which rarely holds fully).

---

## Classic Designs

Each design lists assumptions, so the numbers can be checked. All figures are illustrative estimates.

### 19. Design a URL shortener

**Requirements.** Create a short URL for a long URL, redirect short to long, optional custom alias and expiry, basic click analytics. Non-functional: redirects are low latency and highly available; links are never reused or lost.

**Estimation (assumed).** 100M new URLs per month is about 40 writes per second. At a 100:1 read-to-write ratio, that is about 4,000 redirects per second (peak a few times higher). Over 5 years, 6 billion URLs at about 500 bytes each is about 3 TB, which fits comfortably in a sharded store.

**API.**

```http
POST /v1/urls        { "longUrl": "...", "alias": "optional", "expiresAt": "optional" }  ->  201 { "shortUrl": "https://sho.rt/aZ3k9Q1" }
GET  /{code}         ->  301 or 302 Location: <longUrl>
```

Use 302 if you need every click to reach your servers for analytics or expiry; 301 lets browsers cache the redirect and reduces load.

**Data model.** `urls(code PK, long_url, user_id, created_at, expires_at)`. The only hot access pattern is a key lookup by `code`, so a key-value or wide-column store (DynamoDB, Cassandra) fits, and a sharded SQL table works too.

**Generating the code.** Base62 (`a-zA-Z0-9`) with 7 characters gives 62^7, about 3.5 trillion codes.

| Approach | Notes |
|----------|-------|
| Hash the URL (MD5/SHA) and take 7 characters | Collisions need a check and retry; the same URL always gives the same code |
| Counter encoded in base62 | No collisions, but predictable, and needs a distributed counter |
| Pre-generated key service | A service hands out unused ranges of IDs (for example each app server takes a block of 1,000), no coordination on the hot path |
| Random 7 characters plus unique-constraint retry | Simple and unguessable; collision rate is tiny at this scale |

**Architecture.**

```mermaid
flowchart LR
  C["Client"] --> LB["Load balancer"]
  LB --> APP["App servers"]
  APP --> CACHE["Redis cache"]
  APP --> DB[("Key-value store")]
  APP --> KG["ID range service"]
  APP --> Q["Click events queue"]
  Q --> AN["Analytics workers"]
```

Redirect path: check the cache, fall back to the DB, then populate the cache (cache-aside, LRU). The traffic is read-heavy and skewed, so a small cache serves most requests. Write clicks to a queue so analytics never slows a redirect.

**Scaling and trade-offs.** Shard by `code`; replicate for availability; expire old links with a TTL or a background job. Custom aliases need a uniqueness check. Prevent abuse with rate limits and malicious URL scanning. 301 vs 302 trades analytics accuracy for load. Random codes avoid enumeration, while counters are easier to operate.

### 20. Design a rate limiter

**Requirements.** Limit each client (user, API key, IP) to N requests per time window across a fleet of servers; reject extra requests with HTTP 429; add very little latency (a few ms); work when some limiter nodes fail; rules are configurable per endpoint.

**Where it lives.** In the API gateway or middleware, before the application, for protection. Also limit per service for fairness. Client-side limits are not trustworthy.

**API.** The limiter is a library call or sidecar: `allow(key, rule) -> { allowed, remaining, resetAt }`. Responses carry `429 Too Many Requests`, `Retry-After`, and `X-RateLimit-Limit/Remaining` headers (the exact header names vary by provider).

**Data model.** One small record per key and rule, in Redis: for a token bucket `{ tokens, lastRefillTs }`; for a sliding window counter two counters per window. Rules are stored in a config store and cached in the gateway.

**Algorithm.** Token bucket is the common choice because it permits short bursts and uses constant memory (see [rate limiting algorithms](#14-what-are-the-rate-limiting-algorithms)). The check must be atomic, so run it as a Redis Lua script (for a simple fixed window, `INCR` with `EXPIRE` is also atomic enough):

```text
refill = (now - lastRefill) * ratePerSec
tokens = min(capacity, tokens + refill)
if tokens >= 1 then tokens = tokens - 1; allow else reject
save tokens, now; set key TTL to the time needed to refill fully
```

**Architecture.**

```mermaid
flowchart LR
  C["Client"] --> GW["API gateway with limiter"]
  GW -->|"allow?"| R[("Redis cluster")]
  GW --> RULES["Rules config"]
  GW -->|"allowed"| S["Backend services"]
  GW -->|"rejected"| E["429 response"]
```

**Scaling and trade-offs.**

- Shard Redis by key (consistent hashing). The load is two Redis operations at most per request.
- **Race conditions** between read and write are fixed with atomic scripts, not with locks.
- **Latency:** reduce Redis round trips with local counters that sync periodically. That makes the limit approximate (a client can slightly exceed it across nodes).
- **Failure:** fail open (availability) for most APIs, or fail closed for sensitive ones (login, payments).
- **Clock skew:** use the Redis server time, not app servers' clocks.
- Different tiers (free vs paid), cost-based limits (expensive endpoints weigh more), and a global limit versus per-region limits are common follow-ups.

### 21. Design a chat system

**Requirements.** 1:1 and group chat, delivery to online users in real time, offline delivery on reconnect, message history, sent/delivered/read receipts, presence (online status). Assume 50M DAU, 40 messages per user per day, so 2 billion messages per day, about 23,000 per second on average.

**API.** Persistent WebSocket connection per client for send and receive; REST for history and account actions.

```text
WS  send:     { "type": "send", "convId": "c1", "clientMsgId": "uuid", "body": "hi" }
WS  deliver:  { "type": "message", "msgId": "...", "convId": "c1", "from": "u2", "body": "hi", "ts": 1767225600000 }
GET /v1/conversations/{id}/messages?before={msgId}&limit=50
```

**Data model.** Messages are append-only and read by conversation in time order, so use a wide-column store (Cassandra, HBase) keyed by `(conversation_id, message_id)` with message IDs that are time-sortable (for example Snowflake-style IDs). Metadata (users, conversations, memberships) sits in a relational database. `clientMsgId` makes sends idempotent.

**Architecture.**

```mermaid
flowchart LR
  A["Sender"] -->|"WebSocket"| CS1["Chat server 1"]
  CS1 --> MQ["Message queue / log"]
  MQ --> CS2["Chat server 2"]
  CS2 -->|"WebSocket"| B["Recipient"]
  CS1 --> DB[("Message store")]
  CS1 --> SESS[("Session registry: user to server")]
  MQ --> PUSH["Push notification service"]
```

Flow: the sender's chat server stores the message, looks up in the session registry which server holds the recipient's connection, and forwards it (directly or via a per-server queue). If the recipient is offline, the message stays in the store and a push notification is sent; on reconnect the client fetches everything after its last seen `msgId`.

**Details.**

- **Ordering:** per conversation, using a sequence from the conversation's partition (not wall clocks).
- **Groups:** small groups fan out on write to each member's connection. Very large groups or channels use fan-out on read.
- **Presence:** clients send heartbeats every few seconds, and the user is shown offline after missed heartbeats. Publish changes only to friends currently online, to avoid fan-out storms.
- **Receipts:** small ack events from the recipient, stored as per-message state.
- **Media:** upload to object storage, send a reference in the message.
- **End-to-end encryption** (Signal-style) prevents server-side search and complicates multi-device support.

**Scaling and trade-offs.** One server holds a limited number of connections (tens or hundreds of thousands with tuned servers), so you need many stateful chat servers behind an L4 load balancer plus a session registry. Reconnection storms after a server failure need backoff and jitter. Delivery is at-least-once with client-side dedupe by `msgId`.

### 22. Design a news feed

**Requirements.** Users post; each user sees a reverse-chronological or ranked feed of posts from accounts they follow. Feed load is fast (under about 200 ms). Assume 300M DAU, 5 feed loads per day per user, about 17,000 feed reads per second, compared with an assumed 1,000 new posts per second.

**API.**

```http
POST /v1/posts          { "text": "...", "mediaIds": [] }
GET  /v1/feed?cursor=<opaque>&limit=20   ->  { "items": [...], "nextCursor": "..." }
POST /v1/users/{id}/follow
```

Use cursor-based pagination, because offset pagination breaks as new posts arrive.

**Data model.** `posts(post_id, author_id, text, media, created_at)`; `follows(follower_id, followee_id)` (both directions indexed or stored twice); `feed(user_id, post_id, score)` as a precomputed list per user (Redis sorted set or a wide-column row), holding only the latest few hundred IDs.

**Fan-out strategies.**

| Approach | How | Pros | Cons |
|----------|-----|------|------|
| Fan-out on write (push) | On post, insert the post ID into every follower's feed list | Fast reads | Slow, expensive writes for users with millions of followers; wasted work for inactive users |
| Fan-out on read (pull) | On read, fetch recent posts of everyone followed and merge | Cheap writes | Slow reads; heavy load at read time |
| Hybrid | Push for normal users; pull celebrities' posts at read time and merge | Balances both | More complex; needs a follower-count threshold |

**Architecture.**

```mermaid
flowchart LR
  U["User"] --> API["Post service"]
  API --> PDB[("Posts DB")]
  API --> FQ["Fan-out queue"]
  FQ --> FW["Fan-out workers"]
  FW --> GS["Social graph service"]
  FW --> FC[("Feed cache per user")]
  R["Reader"] --> FS["Feed service"]
  FS --> FC
  FS --> PDB
  FS --> RK["Ranking service"]
```

The feed service reads post IDs from the feed cache, hydrates post content and counts from a post cache, merges in celebrity posts, optionally ranks, and returns a page.

**Scaling and trade-offs.** Cache aggressively (feed lists, hot posts, user profiles); shard the posts store by `post_id` or author; process fan-out asynchronously (users may see a post a few seconds late); skip fan-out to inactive users and rebuild their feed on return. Ranking (ML, recency, engagement) adds a retrieval and scoring stage. Deleting or blocking requires filtering at read time because lists are precomputed.

### 23. Design a notification service

**Requirements.** Send push, SMS, email and in-app notifications triggered by other services (transactional) or campaigns (bulk). Respect user preferences and quiet hours; no duplicates; retries on failure; template and localization support; high throughput; track delivery status. Assume 10M notifications per day on average, with campaign bursts of millions per minute.

**API.**

```http
POST /v1/notifications   { "userId": "u1", "type": "order_shipped", "channels": ["push","email"], "data": { "orderId": "o9" }, "idempotencyKey": "uuid" }
PUT  /v1/users/{id}/preferences   { "email": true, "sms": false, "quietHours": "22:00-07:00" }
```

**Data model.** `user_devices(user_id, device_token, platform)`, `preferences(user_id, channel, type, enabled)`, `templates(id, locale, channel, body)`, `notifications(id, user_id, channel, status, attempts, created_at)` with the idempotency key as a unique constraint.

**Architecture.**

```mermaid
flowchart LR
  P["Producer services"] --> API["Notification API"]
  API --> V["Validate, dedupe, preferences"]
  V --> TQ["Topic per channel"]
  TQ --> PW["Push workers"]
  TQ --> EW["Email workers"]
  TQ --> SW["SMS workers"]
  PW --> APNS["APNs / FCM"]
  EW --> ESP["Email provider"]
  SW --> SMSP["SMS provider"]
  PW --> ST[("Status store")]
  EW --> ST
  SW --> ST
  APNS --> WH["Provider callbacks"]
  WH --> ST
```

**Details.**

- **Separate queues per channel and priority**, so a marketing blast cannot delay a password-reset code.
- **Reliability:** at-least-once delivery from the queue plus idempotent sends (dedupe by idempotency key); exponential backoff, then a dead-letter queue.
- **Rate limits:** respect provider limits and per-user caps (for example limit marketing messages per day).
- **Scheduling:** a delayed queue or scheduler for quiet hours and time-zone-aware sends.
- **Bulk campaigns:** a segment job expands to per-user messages in batches.
- **Observability:** delivered, bounced, opened and unsubscribed events fed back from provider webhooks; clean up invalid device tokens.

**Trade-offs.** External providers are the weak link, so use more than one provider per channel with failover. Exactly-once delivery to a third party is not possible, so choose between occasional duplicates and occasional misses (at-least-once is preferred for most use cases). Critical messages like OTPs get their own high-priority path.

### 24. Design file storage (Dropbox)

**Requirements.** Upload, download and sync files across devices; sharing; version history; large files; resume interrupted uploads; sync changes quickly. Assume 50M users, 10 GB average stored, so about 500 PB total (before replication and deduplication).

**API.**

```http
POST /v1/files/init-upload    { "path": "/a.pdf", "size": 52428800, "blockHashes": ["h1","h2"] }  ->  { "uploadId", "missingBlocks": ["h2"] }
PUT  /v1/blocks/{hash}        (binary chunk)
POST /v1/files/commit         { "uploadId": "..." }
GET  /v1/changes?cursor=...   (list changes since cursor)
```

**Key idea: split files into blocks.** The client cuts each file into fixed-size chunks (commonly a few MB, for example 4 MB) and hashes each chunk (SHA-256).

- **Resumable uploads:** only missing chunks are re-sent.
- **Delta sync:** an edit to a large file uploads only the changed chunks.
- **Deduplication:** a block is stored once by content hash, across files and users (subject to security considerations, since cross-user deduplication can leak whether a file already exists).
- **Compression and encryption** per block.

**Data model.** Metadata DB (relational, sharded by user/namespace): `files(file_id, namespace_id, path, version, ...)`, `file_versions(file_id, version, block_list[])`, `blocks(hash, size, storage_ref)`, `shares(...)`. Block bytes live in object storage (S3-like), addressed by hash.

**Architecture.**

```mermaid
flowchart LR
  CL["Desktop or mobile client"] -->|"blocks"| BS["Block service"]
  BS --> OBJ[("Object storage")]
  CL -->|"metadata"| MS["Metadata service"]
  MS --> MDB[("Metadata DB")]
  MS --> NQ["Change log and notification queue"]
  NQ --> NS["Notification service"]
  NS -->|"long poll or WebSocket"| CL2["Other devices"]
```

**Sync flow.** The client uploads blocks first, then commits metadata, which creates a new file version and appends to a per-namespace change log. Other devices are notified over a long-lived connection and pull changes since their cursor, then download only the blocks they lack.

**Scaling and trade-offs.** Metadata is the hot, consistency-sensitive part (strong consistency within a namespace); block storage is cheap and eventually replicated across zones. Move cold data to cheaper storage classes. Conflicts (two devices edit offline) are handled by keeping both versions ("conflicted copy"). Fixed-size chunking is simple but a single insert shifts all later chunk boundaries, while content-defined chunking avoids that at higher cost. Sharing and permissions need an ACL check on every metadata read.

### 25. Design video streaming

**Requirements.** Users upload videos and others watch them with minimal buffering on any device or network; search and recommendations are mostly out of scope. Assume 500K uploads per day averaging 100 MB (about 50 TB per day of source video), and 100M views per day.

**API.**

```http
POST /v1/videos                 { "title": "...", "size": 104857600 }  ->  { "videoId", "uploadUrl": "<signed url>" }
GET  /v1/videos/{id}/manifest   ->  HLS (.m3u8) or DASH (.mpd) manifest URL
```

**Data model.** `videos(video_id, owner_id, title, status, created_at)` and `renditions(video_id, resolution, bitrate, manifest_path)` in a database; original and transcoded segments in object storage; view counts in a counter or stream pipeline.

**Upload and processing.**

```mermaid
flowchart LR
  U["Uploader"] -->|"signed URL"| RAW[("Raw object storage")]
  RAW --> Q["Processing queue"]
  Q --> SPLIT["Splitter into chunks"]
  SPLIT --> TW["Transcode workers"]
  TW --> OUT[("Segments and manifests")]
  OUT --> CDN["CDN"]
  CDN --> P["Player"]
  TW --> META[("Metadata DB")]
```

1. Client uploads directly to object storage with a pre-signed URL, so video bytes never pass through app servers (use multipart upload for large files).
2. A queue triggers a workflow (a DAG) that splits the video into chunks and transcodes them in parallel into several resolutions and bitrates and codecs (H.264, VP9, AV1), generates thumbnails, and runs content checks.
3. Output is cut into short segments (a few seconds each) plus a manifest.

**Playback.** Use **adaptive bitrate streaming** (HLS or MPEG-DASH): the player downloads the manifest, then picks each next segment's quality based on measured bandwidth and buffer. Because segments are plain HTTP files, a **CDN** serves them from the edge, which makes the egress cost the dominant expense.

**Scaling and trade-offs.** Transcoding is CPU-heavy and parallelizes by chunk; use autoscaled workers and priority queues. Put popular videos on edge caches and keep the long tail at the origin (or in a regional tier). Transcoding every video into every format wastes money, so produce extra renditions on demand or when a video becomes popular. Protect content with signed URLs and DRM if required. Live streaming adds an ingest tier (RTMP/WebRTC) and low-latency HLS/DASH, with a stricter latency budget.

### 26. Design search autocomplete

**Requirements.** As the user types a prefix, return the top 5-10 suggested queries within about 100 ms, ranked by popularity (and optionally personalization and freshness). Assume 10M DAU, 10 searches per user per day, with each search generating several keystroke requests, so roughly 100M searches/day (about 1,200 per second average) and several times more suggestion requests (a few thousand to tens of thousands per second at peak).

**API.**

```http
GET /v1/suggest?q=how%20to&limit=5   ->  { "suggestions": ["how to tie a tie", "how to screenshot", ...] }
```

**Data structure.** A **trie** where each node stores the top-K completions for its prefix (precomputed), so a lookup is O(length of prefix) with no subtree traversal. Alternatively a key-value map `prefix -> top-K list` in Redis, which is simple and works well for short prefixes. Limit prefix length (for example 50 characters) and cap indexed queries to those seen often enough.

**Pipeline.**

```mermaid
flowchart LR
  S["Search logs"] --> K["Stream or batch aggregation"]
  K --> CNT[("Query frequency counts")]
  CNT --> B["Build job: top-K per prefix"]
  B --> SNAP[("Trie / prefix table snapshot")]
  SNAP --> SV["Suggestion servers"]
  C["Client"] --> CDN["Edge and browser cache"]
  CDN --> SV
```

- **Offline path:** aggregate query logs (hourly or daily, plus a faster path for trending queries), compute counts with time decay, build new trie snapshots, and roll them out to servers.
- **Online path:** the suggestion server answers from memory; the trie is replicated to all servers or partitioned by first one or two characters.
- **Filtering:** remove offensive, private or illegal queries before indexing.

**Optimizations.** Debounce keystrokes on the client (for example 100-200 ms) and cache responses in the browser and at the CDN (short TTL), since popular prefixes repeat. Prefetch results for the next likely character. Personalization is a re-ranking step merged with the global list.

**Trade-offs.** Freshness vs cost (rebuilding the trie often is expensive; update incrementally or merge a small "trending" list). Memory use (prune rare queries). Sharding by prefix creates hot shards for common letters, so split by traffic and not alphabetically. Typo tolerance (fuzzy matching) needs another index.

### 27. Design ride-sharing and location services

**Requirements.** Riders request a ride; the system finds nearby available drivers, matches one, shows live driver location, tracks the trip, and computes ETA and price. Assume 1M drivers online at peak, each sending a location update every 4 seconds, so about 250,000 location writes per second.

**API.**

```http
POST /v1/rides              { "pickup": {"lat": 1.0, "lng": 2.0}, "dropoff": {...} }  ->  { "rideId", "status": "searching" }
POST /v1/drivers/location   { "lat": 1.0, "lng": 2.0, "ts": 1767225600000 }
WS   /v1/rides/{id}/events  (driver location, state changes)
```

**Data model.** Durable data (users, drivers, trips, payments) in a relational or sharded database. **Driver location is ephemeral and write-heavy**, so keep only the latest position in an in-memory store (Redis with geo commands, or a custom grid service) with a short TTL, and write a sampled history to a stream or data lake for analytics.

**Geospatial indexing.** Divide the map into cells so "drivers near me" is a lookup of a few cells instead of scanning every driver.

| Technique | Notes |
|-----------|-------|
| Geohash | String prefix per cell; easy to store and shard; neighbors need handling at cell edges |
| Quadtree | Adaptive: dense cities subdivide more; in-memory, rebuilt on updates |
| S2 / H3 | Hierarchical cell systems (Google S2, Uber H3); uniform cells and neighbor lookups |

**Architecture.**

```mermaid
flowchart LR
  D["Driver app"] -->|"location every 4 s"| LS["Location service"]
  LS --> GEO[("Geo index in memory, sharded by cell")]
  R["Rider app"] --> RS["Ride service"]
  RS --> M["Matching service"]
  M --> GEO
  M --> DS["Dispatch: offer to driver"]
  DS --> D
  RS --> TDB[("Trips DB")]
  RS --> PR["Pricing and ETA"]
  RS --> PAY["Payment service"]
  RS --> WS["WebSocket gateway to rider"]
```

**Matching flow.** Rider requests, the matching service queries cells around the pickup (expanding the radius if needed), filters by availability and vehicle type, ranks candidates by ETA (road network routing, not straight-line distance), and offers the ride to one driver at a time (or a few) with a timeout. A trip is a state machine (requested, matched, arrived, in progress, completed, canceled), and state changes must be idempotent and atomic. The driver's acceptance must be a compare-and-set so two riders cannot get one driver.

**Scaling and trade-offs.** Shard the location index by geographic cell (cities have different loads, so allocate shards by load). Location updates are lossy, so the latest value wins and a lost update is fine. Surge pricing needs supply/demand counts per cell, computed with a stream processor. Batch matching (assign many riders and drivers together every couple of seconds) gives better global efficiency than greedy first-come matching, at a small latency cost. Cross-cell boundary queries and mobile network gaps need careful handling.

### 28. Design a payment system

**Requirements.** Accept payments for orders, integrate with external payment service providers (PSPs) and card networks, handle refunds, never charge twice, never lose a record, and make every balance auditable. Correctness matters more than latency or even availability. Assume 1M orders per day, about 12 per second on average.

**API.**

```http
POST /v1/payments   Idempotency-Key: <uuid>   { "orderId": "o1", "amount": 1999, "currency": "USD", "paymentMethodToken": "tok_..." }
GET  /v1/payments/{id}
POST /v1/payments/{id}/refunds
```

Amounts are integers in the minor unit (cents) with a currency code, never floating point. Raw card numbers are never stored by the merchant, because PSPs return tokens (this keeps the system out of most PCI DSS scope).

**Data model.**

- `payments(payment_id, order_id, amount, currency, status, psp_ref, idempotency_key UNIQUE, created_at)`.
- **Double-entry ledger:** `ledger_entries(entry_id, account_id, debit/credit amount, payment_id, ts)`, append-only, where every transaction's debits equal its credits. Balances are derived, and corrections are new entries, never updates.
- A state machine: `created -> pending -> succeeded | failed`, and later `refunded`.

All in a relational database with ACID transactions.

**Architecture.**

```mermaid
flowchart LR
  C["Client or checkout"] --> PS["Payment service"]
  PS --> DB[("Payments DB and ledger")]
  PS --> OB["Outbox"]
  OB --> BUS["Event bus"]
  PS -->|"charge with idempotency key"| PSP["External PSP"]
  PSP -->|"webhook"| WH["Webhook handler"]
  WH --> PS
  BUS --> ORD["Order service"]
  BUS --> NOTE["Notifications"]
  REC["Reconciliation job"] --> DB
  REC --> PSPF["PSP settlement files"]
```

**Flow.**

1. Insert the payment row with the idempotency key (unique constraint) in status `pending`. A duplicate request returns the existing result.
2. Call the PSP, passing your own idempotency key so a retry cannot double-charge.
3. The PSP result arrives synchronously, and/or by **webhook** (verify the signature; handlers are idempotent). Update the status and write ledger entries in one transaction.
4. Publish events through the **outbox** pattern so the order service learns the result reliably.

**Failure handling.** A timeout from the PSP leaves the state unknown, so do not assume failure. Query the PSP by reference or wait for the webhook, then retry with the same idempotency key. Multi-service flows (inventory, payment, shipping) use sagas with compensations (refund, release stock) in place of distributed transactions.

**Reconciliation.** A periodic job compares your ledger with the PSP's settlement reports and flags mismatches for review. This catches what real-time checks miss.

**Trade-offs.** Strong consistency and ACID storage over availability (it is acceptable to show "try again"). Synchronous confirmation gives a better user experience but depends on the PSP's availability. Multiple PSPs add resilience and routing flexibility, with added complexity. Security: TLS, tokenization, encryption at rest, least-privilege access, audit logs, fraud detection (rules plus ML), and strong authentication (3-D Secure) as regulations require.

### 29. Design a distributed cache

**Requirements.** An in-memory key-value cache shared by many services: `get`, `set` with TTL, `delete`; sub-millisecond to low-millisecond latency; horizontal scalability to hundreds of thousands of operations per second; high availability; configurable eviction. Assume 1 TB of cache data and 500,000 operations per second.

**API.**

```text
GET key -> value | miss
SET key value [TTL]
DEL key
```

**Data model.** Hash table in memory per node: `key -> (value, expiry, lruPointers)`. Values are opaque bytes with a size limit.

**Partitioning.** Spread keys across nodes with **consistent hashing** (virtual nodes) so adding or removing a node moves only about 1/N of the keys (see [consistent hashing](#9-what-is-consistent-hashing)). Redis Cluster uses a fixed 16,384 hash slots mapped to nodes, which makes resharding a matter of moving slots.

**Architecture.**

```mermaid
flowchart LR
  A["App with cache client"] -->|"hash key to node"| N1["Node 1 primary"]
  A --> N2["Node 2 primary"]
  A --> N3["Node 3 primary"]
  N1 --> R1["Replica 1"]
  N2 --> R2["Replica 2"]
  N3 --> R3["Replica 3"]
  CFG["Config / membership service"] --> A
  CFG -. "health checks, failover" .-> N1
```

**Details.**

- **Routing:** a smart client holds the ring or slot map (fewest hops), or a proxy (Twemproxy, Envoy) hides it.
- **Eviction:** LRU implemented with a hash map and a doubly linked list gives O(1) get and put. Redis uses approximate LRU/LFU by sampling to save memory. TTL expiry is lazy (on access) plus periodic sampling.
- **Replication and failover:** each primary has one or more replicas (asynchronous, so a failover can lose the latest writes, which is acceptable for a cache). A failure detector promotes a replica and updates the membership.
- **Hot keys:** replicate the key onto several nodes (`key#1..k`), or add a small in-process cache in front.
- **Consistency:** cache-aside means the cache can be stale; set TTLs and delete on write ([caching strategies](#5-what-are-the-caching-strategies-and-how-do-you-invalidate-a-cache)).
- **Memory:** slab allocation or jemalloc to limit fragmentation; limit value sizes.
- **Persistence (optional):** snapshots or an append-only log for warm restarts. A pure cache can be rebuilt from the source.

**Trade-offs.** A cache that fails entirely sends full load to the database, so protect the DB (stampede control, rate limiting) and keep replicas. Client-side hashing is fast but needs client upgrades when the topology changes, while a proxy adds a hop. Strong consistency would need consensus and costs latency, which defeats the purpose of a cache.

### 30. Design a web crawler

**Requirements.** Starting from seed URLs, fetch pages, extract links, and store content for indexing. Be polite (obey `robots.txt`, rate-limit per host), avoid duplicates and traps, scale to billions of pages, and be robust to bad HTML and slow servers. Assume 1 billion pages per month: about 400 pages per second, with an average page of 100 KB, which is about 100 TB per month of raw content (approximate).

**API.** Mostly internal: `submit seeds`, `crawl status`, and an output stream or storage bucket consumed by the indexer.

**Data model.** URL frontier (queues), `seen_urls` set (hash of the normalized URL), `content_store` (raw HTML in object storage keyed by URL hash plus metadata: fetched_at, status, content hash), a `robots` cache per host, and a link graph (optional).

**Architecture.**

```mermaid
flowchart LR
  SEED["Seed URLs"] --> F["URL frontier: priority and politeness queues"]
  F --> FETCH["Fetcher workers"]
  FETCH --> DNS["DNS cache"]
  FETCH --> ROB["robots.txt cache"]
  FETCH --> INTERNET(("Web"))
  FETCH --> PARSE["Parser and link extractor"]
  PARSE --> DEDUP["Content dedupe: hash or simhash"]
  DEDUP --> STORE[("Content store")]
  PARSE --> NORM["URL normalizer and filter"]
  NORM --> SEEN[("Seen URLs: Bloom filter plus DB")]
  SEEN --> F
```

**The URL frontier** is the core component. It has two layers:

1. **Priority:** order URLs by importance (PageRank-like score, update frequency, domain quality).
2. **Politeness:** one queue per host (or a host-to-worker mapping), so a worker fetches from a given host sequentially with a delay (honoring `Crawl-delay` or an adaptive delay).

**Details.**

- **Normalize URLs** (lowercase host, remove fragments and default ports, resolve relative paths, sort query parameters) before the seen check.
- **Seen check:** a Bloom filter gives a fast, memory-efficient "probably seen" test (false positives mean a few pages are never crawled; there are no false negatives), backed by a persistent store.
- **Duplicate content:** hash page text (exact duplicates) or simhash (near duplicates).
- **Traps:** limit depth and URL length, cap pages per host, detect calendar and session-ID loops.
- **Freshness:** recrawl by change frequency, using `If-Modified-Since` / `ETag` to avoid re-downloading.
- **Robustness:** timeouts, retries with backoff, handle redirects, charset detection, large file limits, JavaScript-rendered pages (headless browser, expensive, used selectively).
- **DNS** is often a bottleneck, so use a local resolver cache.

**Scaling and trade-offs.** Partition hosts across crawler nodes with consistent hashing, which keeps politeness local to one node. Breadth-first crawling finds important pages early. A distributed frontier needs persistence (queues on disk or a log) so a crash does not lose it. Crawl rate vs politeness vs freshness is the central trade-off, and cost is dominated by bandwidth and storage.

---

## Quick Reference

| Need | Typical tool or pattern |
|------|-------------------------|
| Read-heavy lookups | Cache-aside plus read replicas, CDN for static content |
| Write scaling | Sharding by a well-distributed key, LSM-based stores, async writes through a queue |
| Decouple and absorb bursts | Message queue or log, with idempotent consumers and a DLQ |
| Real-time push | WebSocket, Server-Sent Events, long polling |
| Search and text | Inverted index (Elasticsearch/OpenSearch) |
| Unique IDs | UUID, Snowflake-style time-sortable IDs, ID range allocation |
| Geo queries | Geohash, quadtree, S2/H3 |
| Large files | Object storage plus CDN; chunked, resumable uploads |
| Strong coordination | Consensus store (etcd, ZooKeeper), small and for metadata only |
| Duplicates and retries | Idempotency keys, unique constraints, outbox pattern |
| Overload protection | Rate limiting, load shedding, circuit breakers, timeouts |
