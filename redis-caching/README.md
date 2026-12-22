# Redis and Caching Interview Questions and Answers

Questions on caching strategy and Redis for senior and lead backend roles, from fundamentals to failure modes and design scenarios. Examples use Node.js (`ioredis`, `node-redis`, BullMQ). Facts about versions, licensing and threading were checked against web sources in December 2026 and are marked as a snapshot, so recheck them before an interview. Which snippets were executed is stated in [Verification](#verification-notes).

Related: [System Design](../system-design/README.md), [HTTP and Networking](../http-networking/README.md), [Web Performance](../web-performance/README.md), [Messaging](../messaging/README.md), [Study Guide](../study-guide/README.md). Some of these may not exist yet. DynamoDB caching with DAX also touches [DynamoDB](../aws/dynamodb.md). Node.js internals are in [Node.js](../node/README.md).

## Table of Contents

- [Caching Fundamentals](#caching-fundamentals)
  - [1. Why do we cache, and what makes something a good candidate for caching?](#1-why-do-we-cache-and-what-makes-something-a-good-candidate-for-caching)
  - [2. What is the cache hit ratio, and how do you improve it?](#2-what-is-the-cache-hit-ratio-and-how-do-you-improve-it)
  - [3. Compare cache-aside, read-through, write-through, write-behind and refresh-ahead.](#3-compare-cache-aside-read-through-write-through-write-behind-and-refresh-ahead)
  - [4. What TTL and invalidation strategies exist?](#4-what-ttl-and-invalidation-strategies-exist)
  - [5. What eviction policies does Redis support, and how does `maxmemory-policy` work?](#5-what-eviction-policies-does-redis-support-and-how-does-maxmemory-policy-work)
  - [6. How do you design cache keys?](#6-how-do-you-design-cache-keys)
  - [7. How should you serialize cached values?](#7-how-should-you-serialize-cached-values)
  - [8. What is multi-level caching?](#8-what-is-multi-level-caching)
  - [9. How does HTTP caching differ from application caching?](#9-how-does-http-caching-differ-from-application-caching)
  - [10. What is a cache stampede (thundering herd), and how do you prevent it?](#10-what-is-a-cache-stampede-thundering-herd-and-how-do-you-prevent-it)
  - [11. What are cache penetration and cache breakdown, and how are they different from a stampede?](#11-what-are-cache-penetration-and-cache-breakdown-and-how-are-they-different-from-a-stampede)
  - [12. What is a hot key and how do you handle it?](#12-what-is-a-hot-key-and-how-do-you-handle-it)
  - [13. How do cache and database become inconsistent, and how do you reduce it?](#13-how-do-cache-and-database-become-inconsistent-and-how-do-you-reduce-it)
  - [14. What are the caching options on AWS (ElastiCache, MemoryDB, DAX)?](#14-what-are-the-caching-options-on-aws-elasticache-memorydb-dax)
  - [15. When would you NOT cache?](#15-when-would-you-not-cache)
- [Redis Fundamentals](#redis-fundamentals)
  - [16. What is Redis and why is it fast?](#16-what-is-redis-and-why-is-it-fast)
  - [17. What are the Redis data types and typical use cases?](#17-what-are-the-redis-data-types-and-typical-use-cases)
  - [18. Is Redis single-threaded? What are I/O threads?](#18-is-redis-single-threaded-what-are-io-threads)
  - [19. How does key expiration work?](#19-how-does-key-expiration-work)
  - [20. What is the difference between `SCAN` and `KEYS`?](#20-what-is-the-difference-between-scan-and-keys)
  - [21. Compare RDB, AOF and hybrid persistence.](#21-compare-rdb-aof-and-hybrid-persistence)
  - [22. How does Redis compare with Memcached?](#22-how-does-redis-compare-with-memcached)
  - [23. When should you use Pub/Sub versus Streams?](#23-when-should-you-use-pubsub-versus-streams)
  - [24. What is pipelining and how does it differ from transactions and Lua scripts?](#24-what-is-pipelining-and-how-does-it-differ-from-transactions-and-lua-scripts)
  - [25. How do `MULTI`, `EXEC` and `WATCH` work?](#25-how-do-multi-exec-and-watch-work)
  - [26. What are Lua scripts and Redis Functions?](#26-what-are-lua-scripts-and-redis-functions)
  - [27. How does replication work in Redis?](#27-how-does-replication-work-in-redis)
  - [28. Compare Redis Sentinel and Redis Cluster.](#28-compare-redis-sentinel-and-redis-cluster)
  - [29. What pitfalls come with partitioning and sharding in Redis?](#29-what-pitfalls-come-with-partitioning-and-sharding-in-redis)
  - [30. What are big keys and how do you reduce Redis memory use?](#30-what-are-big-keys-and-how-do-you-reduce-redis-memory-use)
  - [31. How do you monitor Redis?](#31-how-do-you-monitor-redis)
  - [32. How do you secure Redis?](#32-how-do-you-secure-redis)
  - [33. What is idempotency-key handling with Redis?](#33-what-is-idempotency-key-handling-with-redis)
  - [34. How do you store sessions and use specialized structures such as geospatial, bitmaps and HyperLogLog?](#34-how-do-you-store-sessions-and-use-specialized-structures-such-as-geospatial-bitmaps-and-hyperloglog)
  - [35. How do you build a queue on Redis, and where does BullMQ fit?](#35-how-do-you-build-a-queue-on-redis-and-where-does-bullmq-fit)
- [Locks, Rate Limiting and Platform Questions](#locks-rate-limiting-and-platform-questions)
  - [36. How do you implement a distributed lock with Redis?](#36-how-do-you-implement-a-distributed-lock-with-redis)
  - [37. What is Redlock, why is it controversial, and what are fencing tokens?](#37-what-is-redlock-why-is-it-controversial-and-what-are-fencing-tokens)
  - [38. What rate-limiting algorithms exist, and how do you implement them with Redis?](#38-what-rate-limiting-algorithms-exist-and-how-do-you-implement-them-with-redis)
  - [39. What happened to Redis licensing, and what is Valkey?](#39-what-happened-to-redis-licensing-and-what-is-valkey)
  - [40. How do you run Redis on AWS, and what are the differences between ElastiCache, MemoryDB and serverless?](#40-how-do-you-run-redis-on-aws-and-what-are-the-differences-between-elasticache-memorydb-and-serverless)
- [Node.js with Redis](#nodejs-with-redis)
  - [41. How do `ioredis` and `node-redis` compare?](#41-how-do-ioredis-and-node-redis-compare)
  - [42. Implement a cache-aside helper with stampede protection.](#42-implement-a-cache-aside-helper-with-stampede-protection)
  - [43. How do you implement a distributed lock in Node.js?](#43-how-do-you-implement-a-distributed-lock-in-nodejs)
  - [44. How do you manage connections and handle errors with Redis in Node.js?](#44-how-do-you-manage-connections-and-handle-errors-with-redis-in-nodejs)
  - [45. How do you use Pub/Sub in Node.js?](#45-how-do-you-use-pubsub-in-nodejs)
  - [46. How do you run a BullMQ queue and worker?](#46-how-do-you-run-a-bullmq-queue-and-worker)
- [Scenarios and Design Questions](#scenarios-and-design-questions)
  - [47. Scenario: users see stale data. The cache and the database are inconsistent. How do you investigate and fix it?](#47-scenario-users-see-stale-data-the-cache-and-the-database-are-inconsistent-how-do-you-investigate-and-fix-it)
  - [48. Scenario: Redis memory is full. What do you do?](#48-scenario-redis-memory-is-full-what-do-you-do)
  - [49. Scenario: the database overloads right after every deploy. What is happening and how do you fix it?](#49-scenario-the-database-overloads-right-after-every-deploy-what-is-happening-and-how-do-you-fix-it)
  - [50. Design a rate limiter for an API.](#50-design-a-rate-limiter-for-an-api)
  - [51. Design a leaderboard and a session store with Redis.](#51-design-a-leaderboard-and-a-session-store-with-redis)
- [Verification Notes](#verification-notes)

## Caching Fundamentals

### 1. Why do we cache, and what makes something a good candidate for caching?

A cache stores the result of expensive work (a query, a computation, a remote call) closer to the consumer so later requests skip that work. The goals are lower latency, lower load on the source of truth, and lower cost.

Good candidates:

- Read-heavy data that changes rarely relative to how often it is read (product catalog, configuration, permissions).
- Results that are expensive to compute (aggregations, rendered fragments, third-party API calls).
- Data where slightly stale values are acceptable.

Poor candidates: data that is unique per request, data that must be strongly consistent (account balance during a transfer), and anything cheap to fetch. A cache adds a second copy of the data, so it adds consistency, operational and failure-handling work. See [when not to cache](#15-when-would-you-not-cache).

### 2. What is the cache hit ratio, and how do you improve it?

Hit ratio is `hits / (hits + misses)`. In Redis, `INFO stats` reports `keyspace_hits` and `keyspace_misses`. A ratio of 90% means one request in ten still reaches the database, so the database sees 10% of the read load, not 90% less in every case. A move from 95% to 99% cuts database reads by 5 times, which is why the last few points matter.

Ways to improve it:

- Cache the right granularity (the entity, not every query variation).
- Choose a TTL that matches how fast the data changes.
- Normalize cache keys so equivalent requests share a key.
- Size memory so hot data is not evicted, and pick an eviction policy that fits the access pattern (LFU for skewed popularity).
- Warm the cache for known hot data after deploys.
- Avoid caching low-reuse data that evicts valuable entries.

Also track latency of misses and the eviction rate. A high hit ratio with a high `evicted_keys` rate means the working set barely fits.

### 3. Compare cache-aside, read-through, write-through, write-behind and refresh-ahead.

| Pattern | Who talks to the database | Read path | Write path | Trade-off |
| --- | --- | --- | --- | --- |
| Cache-aside (lazy loading) | The application | App checks cache, on miss loads from DB and fills cache | App writes DB, then deletes or updates cache | Simple and resilient. Stale data is possible. First request after a miss is slow |
| Read-through | The cache layer | Cache loads from DB on miss | Usually combined with another write strategy | Cleaner app code. Needs a cache that supports loaders |
| Write-through | The cache layer | Reads hit a fresh cache | Write goes to cache, which writes to DB synchronously | Cache stays consistent. Writes are slower. Caches data that may never be read |
| Write-behind (write-back) | The cache layer | Reads hit cache | Write goes to cache, DB is updated asynchronously in batches | Fast writes. Data loss if the cache fails before flush. Harder ordering and failure handling |
| Refresh-ahead | The cache layer | Hot entries are reloaded before they expire | Independent | Avoids miss latency for hot keys. Wastes work on keys that are no longer used |

Cache-aside is the default in most Node.js services because Redis has no built-in loader. Write-behind is rare outside special cases (counters, analytics) because it weakens durability. For writes in cache-aside, deleting the key is safer than updating it, because two concurrent writers can leave an older value in cache.

### 4. What TTL and invalidation strategies exist?

"There are only two hard things in computer science: cache invalidation and naming things." The usual options:

- **TTL only.** Every entry expires after a fixed time. Simple, bounds staleness, but cannot reflect a change sooner.
- **Explicit invalidation.** On write, delete or update the affected keys. Fresh, but you must know every key that depends on the changed data.
- **Event-driven invalidation.** Publish change events (outbox pattern, CDC from the database, a message broker) and have consumers delete keys. Works across services.
- **Versioned keys.** Include a version or namespace in the key (`product:v7:42`, or `user:42:ver` stored separately) and bump it to invalidate a whole group without scanning.
- **Tag-based invalidation.** Keep a set of keys per tag and delete the set. Costs extra writes and memory.

Practical rule: combine explicit invalidation with a TTL as a safety net, and add jitter (random 5 to 15% of the TTL) so keys written together do not expire together.

### 5. What eviction policies does Redis support, and how does `maxmemory-policy` work?

When memory reaches `maxmemory`, Redis applies `maxmemory-policy`:

| Policy | Behavior |
| --- | --- |
| `noeviction` (default) | Writes that need memory fail with an error. Reads still work |
| `allkeys-lru` | Evict the least recently used key from all keys |
| `allkeys-lfu` | Evict the least frequently used key from all keys |
| `allkeys-random` | Evict random keys |
| `volatile-lru`, `volatile-lfu`, `volatile-random` | Same, but only among keys that have a TTL |
| `volatile-ttl` | Evict keys with the shortest remaining TTL first |

LRU and LFU are approximations. Redis samples `maxmemory-samples` keys (default 5) and evicts the best candidate among them, which avoids tracking exact order. For a pure cache, use `allkeys-lru` or `allkeys-lfu` (LFU handles a few very popular keys plus a long tail of one-off keys better). If the same instance holds data you cannot lose (queues, locks), use a `volatile-*` policy and give only cache keys a TTL, or better, separate instances. `noeviction` suits a primary store or a queue where silent loss is worse than an error.

### 6. How do you design cache keys?

Good keys are deterministic, readable, collision-free and easy to invalidate.

- Use a consistent scheme: `service:entity:id[:variant]`, for example `catalog:product:42:en`.
- Include everything that changes the result: tenant, locale, API version, and for queries a hash of the normalized parameters (sorted, defaults applied, no irrelevant parameters).
- Add a schema or version segment so a deploy that changes the cached shape does not read old data (`v3`).
- Keep keys short but not cryptic. Very long keys cost memory and hashing time.
- In Redis Cluster, use hash tags (`{user:42}:profile`, `{user:42}:cart`) only when you need multi-key operations on the same slot. Overuse creates hot slots.
- Never build keys from unvalidated user input without bounding length and characters. Attackers can fill memory with unique keys.

### 7. How should you serialize cached values?

JSON is the default: readable, language neutral, but larger and slower than binary formats, and it loses `Date`, `Map`, `BigInt` and `undefined`. Alternatives are MessagePack or CBOR (compact, schema-less), Protocol Buffers (smaller, schema-governed, good between services), and compression (gzip, zstd, or snappy) for large values. Rules of thumb:

- Store a version in the value or key so readers can reject incompatible shapes.
- Use Redis hashes for objects when you need to read or update single fields without rewriting the whole value.
- Compress only large values (for example above 1 KB). Compression costs CPU and hides size in monitoring.
- Do not cache objects that contain secrets or personal data unless the Redis deployment is held to the same controls as the database.

### 8. What is multi-level caching?

A request can be served from several layers, each closer to the user and with a different consistency cost:

1. **Browser cache** (HTTP `Cache-Control`, ETag). No network at all.
2. **CDN or edge cache.** Absorbs traffic geographically. Purge by URL or surrogate key.
3. **API gateway or reverse proxy cache** (NGINX, CloudFront, API Gateway).
4. **In-process application cache** (an LRU map, `lru-cache`). Nanoseconds, but per instance, so copies diverge and memory is duplicated.
5. **Distributed cache** (Redis, Memcached). Shared across instances, a network hop away.
6. **Database buffer pool and query cache.** Often forgotten, but this is already a cache.

An L1 in-process cache with a short TTL (1 to 5 seconds) in front of Redis is common for very hot keys. Invalidation across instances needs Pub/Sub (Redis client-side caching with `CLIENT TRACKING` can do this) or acceptance of short staleness. Every extra layer multiplies the worst-case staleness, so state the maximum acceptable staleness per layer.

### 9. How does HTTP caching differ from application caching?

HTTP caching is defined by headers (`Cache-Control`, `ETag`, `Last-Modified`, `Vary`) and runs in browsers, proxies and CDNs. It caches whole responses, keyed by URL and `Vary` headers, and the origin has little control after the response is sent except through short TTLs, validation (`304 Not Modified`) or purging. Application caching (Redis, in-process) caches data or computed fragments chosen by your code, so you control keys, TTL and invalidation precisely, but each request still reaches your server.

Use both: HTTP caching for public, cacheable responses and static assets, application caching for the work behind personalized or dynamic responses. Details of headers, `stale-while-revalidate` and CDN behavior are in the [HTTP and Networking guide](../http-networking/README.md) and the [Web Performance guide](../web-performance/README.md).

### 10. What is a cache stampede (thundering herd), and how do you prevent it?

A stampede happens when a popular key expires (or the cache is cold) and many concurrent requests miss at once, all running the expensive query. The database spikes, slows, and requests pile up, which can cause an outage.

Fixes, often combined:

- **Request coalescing (single flight).** Within one process, share one in-flight promise per key. Code in the [Node.js section](#42-implement-a-cache-aside-helper-with-stampede-protection).
- **Distributed lock or mutex per key.** One process rebuilds (`SET lock:key token NX PX 5000`), others wait briefly or serve stale data.
- **Stale-while-revalidate.** Store the value with a soft TTL inside the payload and a longer hard TTL in Redis. After the soft TTL, return the stale value and refresh in the background.
- **Probabilistic early expiration** (XFetch). Each reader may refresh early with probability that rises as expiry approaches, scaled by recompute cost, so refreshes spread out without coordination.
- **TTL jitter** so related keys do not expire together.
- **Refresh-ahead or scheduled warming** for known hot keys.
- **Load shedding** on the database side (concurrency limits, circuit breaker) as the last defense.

### 11. What are cache penetration and cache breakdown, and how are they different from a stampede?

- **Penetration:** requests for keys that do not exist anywhere (random ids, attacks) always miss and always hit the database. Fixes: validate input, cache "not found" with a short TTL (negative caching), use a Bloom filter of valid ids in front, and rate limit.
- **Breakdown:** one very hot key expires and many requests hit the database for that single key. This is the stampede on a single key, fixed with locking, coalescing or stale-while-revalidate.
- **Avalanche:** many keys expire at the same time, or the cache layer goes down, and the database takes the full load. Fixes: TTL jitter, replicas and multi-AZ for the cache, and a fallback that limits database concurrency.

Negative caching needs care: a short TTL (seconds to a minute) and invalidation on create, otherwise a new record stays "not found" for the TTL.

### 12. What is a hot key and how do you handle it?

A hot key receives a disproportionate share of traffic (a viral product, a global counter, a feature flag). In Redis Cluster all requests for one key go to one shard and one thread, so adding nodes does not help. Options:

- Add an in-process L1 cache with a short TTL so most reads never reach Redis.
- Replicate the key under several names (`key#0` to `key#N`) and read a random copy, then write or invalidate all copies.
- Read from replicas (accepting replication lag).
- For counters, shard them (`counter:{n}`) and sum on read, or aggregate in memory and flush periodically.
- Use client-side caching (`CLIENT TRACKING`) where the client library supports it.

Detect hot keys with `redis-cli --hotkeys` (requires an LFU policy) or from application metrics.

### 13. How do cache and database become inconsistent, and how do you reduce it?

Typical races with cache-aside:

1. Reader A misses and reads old value `v1` from the database.
2. Writer updates the database to `v2` and deletes the cache key.
3. Reader A writes `v1` into the cache. The cache now holds stale data until the TTL ends.

Other causes: the delete fails after the database commit (crash, network error), replica lag when the loader reads from a replica, and dual-writing from two services.

Mitigations:

- Delete the key after the commit (not update), and retry failed deletes from a queue or outbox.
- Use a TTL as a backstop so errors are self-healing.
- Delayed double delete (delete, wait a short time, delete again) narrows the race window but does not eliminate it.
- Read through a version: store a version number or `updated_at` with the value and refuse to overwrite a newer one (compare in a Lua script).
- Drive invalidation from the database log (CDC such as Debezium) or an outbox table, so cache invalidation follows commit order.
- Read from the primary after a write for the same user ("read your writes").

Be explicit: a cache plus a database cannot be strongly consistent without a transaction protocol. Choose the staleness window deliberately.

### 14. What are the caching options on AWS (ElastiCache, MemoryDB, DAX)?

- **Amazon ElastiCache** is managed in-memory caching. Engines are Valkey, Redis OSS and Memcached. Choose node-based clusters (you pick instance types, shards and replicas) or ElastiCache Serverless (capacity scales automatically). Multi-AZ replicas give automatic failover. It is designed as a cache, so durability is limited to what replication and snapshots give you.
- **Amazon MemoryDB** is a Redis-compatible (Valkey also supported) database that writes to a multi-AZ transaction log, so acknowledged writes survive node failure. Use it when Redis is the primary store, not a cache. It costs more than ElastiCache.
- **DynamoDB Accelerator (DAX)** is a write-through, API-compatible cache for DynamoDB. It has an item cache (`GetItem`, `BatchGetItem`) and a query cache (`Query`, `Scan`). Reads return in microseconds. Strongly consistent reads and transactions bypass the cache. It fits read-heavy, repeated-key workloads and avoids application code changes, but it runs inside a VPC, so Lambda needs VPC access. See [DynamoDB](../aws/dynamodb.md).
- **CloudFront** and **API Gateway caching** cover the HTTP layer.

All ElastiCache clusters live in a VPC with no public endpoint by default. Lambda functions that use them need VPC configuration and should reuse connections across invocations (create the client outside the handler).

Verify current engine versions and pricing on the AWS pages before quoting numbers.

### 15. When would you NOT cache?

- The data is cheap to read and the database already handles the load. A cache adds a failure mode for no gain.
- Strong consistency is required (balances, inventory at checkout, authorization decisions that must reflect revocation immediately).
- Hit ratio will be low because keys are unique per request or the working set is far larger than memory.
- The invalidation rules are unknown or span many services, so stale data would cause incorrect behavior.
- The real problem is a slow query or a missing index. Fix that first, and cache afterwards if still needed.
- Regulatory limits apply to storing the data in another system.

Before adding a cache, measure the load, the query cost and the acceptable staleness, and plan what happens when the cache is down (the database must survive, or the feature must degrade).

## Redis Fundamentals

### 16. What is Redis and why is it fast?

Redis is an in-memory data structure server. Clients send commands over TCP (RESP protocol) and get back results from structures held in RAM, with optional persistence to disk. Reasons for speed:

- Data lives in memory, with compact encodings for small structures.
- Commands run in a single thread on an event loop (epoll), so there are no locks or context switches in the data path.
- Simple, efficient data structures (hash tables, skip lists, listpacks) with well-known complexity.
- A lean protocol that supports pipelining.

A single node typically handles tens to hundreds of thousands of operations per second. Latency is dominated by the network, not Redis.

### 17. What are the Redis data types and typical use cases?

| Type | Typical use | Key commands |
| --- | --- | --- |
| String | Cached values, counters, flags, locks | `GET`, `SET`, `INCR`, `SET ... NX PX` |
| Hash | Objects with fields, sessions | `HSET`, `HGET`, `HGETALL`, `HINCRBY` |
| List | Simple queues, recent items | `LPUSH`, `RPOP`, `BRPOP`, `LTRIM` |
| Set | Unique members, tags, set math | `SADD`, `SISMEMBER`, `SINTER` |
| Sorted set | Leaderboards, priority queues, sliding window logs, delayed jobs | `ZADD`, `ZRANGE`, `ZRANK`, `ZREMRANGEBYSCORE` |
| Stream | Durable event log with consumer groups | `XADD`, `XREADGROUP`, `XACK` |
| Bitmap | Compact flags, daily active users | `SETBIT`, `BITCOUNT`, `BITOP` |
| HyperLogLog | Approximate unique counts in about 12 KB with roughly 0.81% standard error | `PFADD`, `PFCOUNT`, `PFMERGE` |
| Geospatial | Nearby search | `GEOADD`, `GEOSEARCH` |
| JSON | Nested documents with path access | `JSON.SET`, `JSON.GET` |

JSON is part of the Redis 8 distribution (earlier it was a Redis Stack module). Redis 8 also bundles the query engine (search, vector search), time series and probabilistic structures such as Bloom filters. Valkey provides JSON and Bloom filters as separate modules. Check which are available in your managed service before relying on them.

### 18. Is Redis single-threaded? What are I/O threads?

Command execution is single-threaded: one thread runs commands in sequence, which is why each command (and each Lua script or `MULTI` block) is atomic without locks. That is also why a slow command (`KEYS *`, a huge `SMEMBERS`, `DEL` of a big key, a long Lua script) blocks every client.

Redis is not purely single-threaded:

- Since Redis 6, `io-threads` (off by default) can parse requests and write responses on extra threads, which helps when network I/O is the bottleneck. Redis 8 replaced the original implementation with a new one and reports higher throughput. Command execution still happens on the main thread.
- Background threads handle lazy freeing (`UNLINK`, `lazyfree-*` settings), `fsync` for AOF, and closing files. Persistence snapshots use a forked child process.

Valkey has its own asynchronous I/O threading, also with single-threaded command execution. To use more cores for data, scale out with shards (Cluster) or run several instances per host. Facts checked against release notes and articles in December 2026.

### 19. How does key expiration work?

`EXPIRE`, `PEXPIRE`, `SET ... EX/PX` and `EXPIREAT` set a TTL. Redis removes expired keys in two ways: lazily when a key is accessed, and actively with a background cycle that samples keys with TTLs several times per second and deletes expired ones (repeating while many are expired). So expired keys can occupy memory briefly, and a sudden mass expiry causes CPU spikes. `TTL` returns -1 for no expiry and -2 for a missing key. Writing a key with `SET` (without `KEEPTTL`) clears its TTL. On replicas, expiry is driven by the primary, which sends `DEL` commands.

### 20. What is the difference between `SCAN` and `KEYS`?

`KEYS pattern` walks the whole keyspace in one blocking call. On a large database it freezes Redis for seconds. Never use it in production code. `SCAN cursor [MATCH pattern] [COUNT n]` iterates incrementally and returns a cursor, so each call is short and other clients are served in between.

`SCAN` guarantees that keys present for the entire iteration are returned at least once, but it can return duplicates, may or may not return keys added or removed during the scan, and `COUNT` is a hint. Deduplicate on the client. Related commands for collections: `SSCAN`, `HSCAN`, `ZSCAN`. In Cluster, scan each shard. For bulk deletion use `SCAN` with `UNLINK` in batches. Better still, design keys with a version or namespace so you never need to scan to invalidate.

### 21. Compare RDB, AOF and hybrid persistence.

| Aspect | RDB snapshot | AOF (append-only file) | Hybrid |
| --- | --- | --- | --- |
| What it stores | Point-in-time binary dump | Log of write commands | RDB preamble plus AOF tail |
| Written by | Forked child (`BGSAVE`) on a schedule | Main process appends, fsync policy sets durability | AOF rewrite writes an RDB-format base, then appends commands |
| Data loss on crash | Everything since the last snapshot (minutes) | `appendfsync always`: almost none. `everysec` (default): about 1 second. `no`: OS decides | Same as AOF |
| Restart speed | Fast | Slower (replay) | Fast base plus short replay |
| File size | Compact | Larger, rewritten periodically | Compact base |

Hybrid is enabled by `aof-use-rdb-preamble yes` (default in current versions). Forking uses copy-on-write, so heavy writes during a snapshot can increase memory use up to a multiple of the dataset size, so leave headroom. For a pure cache, persistence can be turned off. For data you care about, use AOF `everysec` (or hybrid) plus replication and off-host backups of RDB files. Redis is not a substitute for a durable database unless you accept the loss window, or use a service built for it such as MemoryDB.

### 22. How does Redis compare with Memcached?

| Aspect | Redis | Memcached |
| --- | --- | --- |
| Data model | Rich structures (hash, set, sorted set, stream and more) | Strings (opaque blobs) |
| Threading | Single-threaded command execution, optional I/O threads | Multi-threaded, scales across cores on one node |
| Persistence | RDB and AOF | None |
| Replication and HA | Replicas, Sentinel, Cluster | None built in (client-side sharding) |
| Atomic operations, Lua, transactions | Yes | Limited (`incr`, `cas`) |
| Eviction | Several policies | LRU |
| Memory efficiency for simple values | Good | Often slightly better, simple slab allocator |

Choose Memcached for a simple, multi-threaded, large string cache where you need nothing else. Choose Redis when you need data structures, persistence, replication, Pub/Sub, locks or rate limiting. In practice Redis (or Valkey) is the default choice.

### 23. When should you use Pub/Sub versus Streams?

Pub/Sub is fire-and-forget. Messages go to currently connected subscribers and are not stored. A subscriber that is disconnected misses messages. Delivery is at most once. It fits cache invalidation broadcasts, presence and live notifications where loss is acceptable. A subscribed connection cannot run other commands (except in RESP3), so use a dedicated connection.

Streams are an append-only log with IDs. Consumer groups give each message to one consumer in the group, track pending messages (`XPENDING`), support acknowledgment (`XACK`) and recovery of stuck messages (`XAUTOCLAIM`), and keep history for replay. Delivery is at least once, so consumers must be idempotent. Trim with `XADD ... MAXLEN ~ N` or `XTRIM`. Use Streams for work distribution and event processing at moderate scale. For large-scale durable streaming, ordering across partitions, or long retention, Kafka or SQS/SNS are better fits (see the [Messaging guide](../messaging/README.md)).

### 24. What is pipelining and how does it differ from transactions and Lua scripts?

Without pipelining each command costs one network round trip. A pipeline sends many commands without waiting and reads the replies together, so throughput rises sharply on high-latency links. It is not atomic: other clients' commands can interleave, and one failure does not stop the others.

| Feature | Pipeline | `MULTI/EXEC` | Lua script or function |
| --- | --- | --- | --- |
| Reduces round trips | Yes | Yes (one batch) | Yes |
| Atomic and isolated | No | Yes, executed as a unit | Yes |
| Can branch on intermediate results | No | No | Yes |
| Rollback on error | No | No | No |

Use pipelining for bulk reads and writes (batch sizes of hundreds to a few thousand). In Cluster, a pipeline must be split by slot, which `ioredis` Cluster does for you.

### 25. How do `MULTI`, `EXEC` and `WATCH` work?

`MULTI` starts queuing commands, `EXEC` runs the queue atomically, with no other client's command in between. There is no rollback: if one command fails at runtime (for example `INCR` on a non-number), the others still execute. Syntax errors found while queuing abort the whole transaction. `DISCARD` cancels.

`WATCH key` adds optimistic locking: if a watched key changes before `EXEC`, `EXEC` returns null and nothing runs, and the client retries.

```text
WATCH balance:42
GET balance:42          -> "100"
MULTI
SET balance:42 70
EXEC                    -> (nil) if another client modified balance:42 after WATCH
```

For read-modify-write, a Lua script is usually simpler than `WATCH` retries. In Cluster, all keys in a transaction must share a slot.

### 26. What are Lua scripts and Redis Functions?

`EVAL script numkeys key... arg...` runs a Lua script on the server atomically. Use it when logic needs conditional steps (check then act), as in lock release and rate limiters. Rules:

- Pass all keys through `KEYS` and other values through `ARGV`. Cluster routing and replication depend on it.
- Keep scripts short. A long script blocks the server. There is a time limit (`busy-reply-threshold`, default 5 seconds), after which other clients get `BUSY` errors.
- Scripts must be deterministic with respect to replication in the way Redis defines (modern versions replicate effects, so time and random calls are allowed).
- Use `EVALSHA` with the script hash to avoid resending the body. Client libraries (`ioredis` `defineCommand`) do this for you.

Redis 7 added Functions (`FUNCTION LOAD`, `FCALL`): named libraries that are stored in the server, persisted and replicated, so they survive restarts and do not depend on each client loading scripts. Prefer Functions for logic shared by many services, `EVAL` for self-contained application scripts.

### 27. How does replication work in Redis?

A replica connects to a primary, performs a full sync (the primary produces an RDB snapshot and buffers writes during it, or streams it directly to the replica with diskless replication), then receives a stream of write commands. After a short disconnect it resumes with a partial resync using the replication backlog (`repl-backlog-size`). Replication is asynchronous, so a primary crash can lose writes the replicas have not received, and replicas can serve stale reads.

Controls: `min-replicas-to-write` and `min-replicas-max-lag` stop the primary accepting writes when too few replicas are in sync. `WAIT numreplicas timeout` blocks the client until replicas acknowledge, which narrows but does not remove the loss window (a failover can still elect a replica that lacks the write in rare cases). Replicas are useful for read scaling, for backups without loading the primary, and for failover.

### 28. Compare Redis Sentinel and Redis Cluster.

| Aspect | Sentinel | Cluster |
| --- | --- | --- |
| Purpose | High availability for one primary and its replicas | High availability and horizontal sharding |
| Data distribution | All data on every node | 16384 hash slots spread across primaries |
| Failover | Sentinels vote (quorum) and promote a replica | Cluster nodes vote and promote a replica of the failed primary |
| Client behavior | Client asks Sentinels for the current primary | Client follows `MOVED` and `ASK` redirects and caches the slot map |
| Multi-key operations | All allowed | Only for keys in the same slot |
| Databases | Many logical DBs (`SELECT`) | Only database 0 |
| Max dataset | One node's memory | Sum of primaries |

Use Sentinel (or managed Multi-AZ replication) when the data fits on one node and you need failover. Use Cluster when you need more memory or throughput than one node gives. A slot is `CRC16(key) mod 16384`. Hash tags (`{user:42}:a` and `{user:42}:b`) force keys into one slot.

### 29. What pitfalls come with partitioning and sharding in Redis?

- **Multi-key commands and transactions fail across slots** (`CROSSSLOT` error): `MGET`, `SUNION`, Lua scripts that touch keys in different slots. Design keys with hash tags where atomicity across keys matters.
- **Hot slots.** Hash tags that group too much data, or one hot key, overload one shard.
- **Resharding costs.** Moving slots migrates keys live, adds latency, and clients see `ASK` redirects. Plan capacity ahead.
- **Big keys** cannot be split across shards.
- **Client-side sharding** (consistent hashing in the app) makes resizing and failover your problem. Prefer Cluster or a managed service.
- **Cross-shard operations** such as global `SCAN` or counting need to visit every shard.
- **Pub/Sub** is broadcast to all nodes in classic Cluster mode. Sharded Pub/Sub (`SPUBLISH`, Redis 7) keeps messages within a shard.
- Failover can lose recently acknowledged writes (asynchronous replication).

### 30. What are big keys and how do you reduce Redis memory use?

A big key is one value that is very large (a list with millions of entries, a hash with millions of fields, a multi-megabyte string). Problems: slow commands that block the server, slow `DEL` (use `UNLINK`), uneven shards, long replication and failover, and network spikes. Find them with `redis-cli --bigkeys`, `MEMORY USAGE key` and sampling.

Memory reduction:

- Set TTLs on everything that is a cache and choose an eviction policy.
- Use compact encodings: small hashes, sets, lists and sorted sets use listpacks until they pass limits (`hash-max-listpack-entries` and similar). Many small hashes can be cheaper than many separate strings.
- Shorten keys and field names, and use compact values (integers, binary).
- Compress large values. Use bitmaps or HyperLogLog when exact data is not required.
- Split big collections into buckets (`user:42:events:2026-12`).
- Watch `mem_fragmentation_ratio` and enable active defragmentation if needed. Keep memory headroom for fork copy-on-write and replica buffers.

### 31. How do you monitor Redis?

Key tools and signals:

- `INFO` sections: `memory` (`used_memory`, `maxmemory`, `mem_fragmentation_ratio`), `stats` (`keyspace_hits`, `keyspace_misses`, `evicted_keys`, `expired_keys`, `total_commands_processed`, `rejected_connections`), `clients` (`connected_clients`, `blocked_clients`), `replication` (offset lag), `persistence` (`rdb_last_bgsave_status`, `aof_last_write_status`).
- `SLOWLOG GET 10` lists commands slower than `slowlog-log-slower-than` (default 10 ms). The time excludes network and queueing.
- `LATENCY DOCTOR` and `redis-cli --latency` for latency spikes. Fork time shows in `latest_fork_usec`.
- `CLIENT LIST` for connection leaks. Avoid `MONITOR` in production because it adds heavy overhead.
- Alert on: memory above 80% of `maxmemory`, rising evictions, hit ratio drops, replication lag, connected clients near `maxclients`, failed persistence, CPU on the main thread near 100%.

Managed services expose these as CloudWatch metrics (ElastiCache: `EngineCPUUtilization`, `DatabaseMemoryUsagePercentage`, `Evictions`, `CacheHitRate`, `ReplicationLag`).

### 32. How do you secure Redis?

- Never expose it to the internet. Put it in a private network and restrict by security group or firewall. Older Redis had no authentication by default, and open instances are routinely hijacked for cryptomining and data theft.
- Use ACLs (Redis 6+): per-user passwords and command and key permissions, for example `ACL SETUSER app on >password ~cache:* +get +set +del`. Disable or restrict the `default` user, and block dangerous commands (`FLUSHALL`, `CONFIG`, `DEBUG`, `KEYS`) for application users.
- Enable TLS for client and replication traffic (`tls-port`), especially across hosts or VPC peering.
- Keep `protected-mode yes` and bind to specific interfaces.
- Store credentials in a secret manager, rotate them, and use IAM authentication where the service supports it (ElastiCache and MemoryDB).
- Encrypt data at rest on managed services and encrypt backups.
- Do not store secrets or personal data in cache without a retention plan.
- Patch regularly. Lua scripting and module vulnerabilities have been published.

### 33. What is idempotency-key handling with Redis?

An idempotency key lets a client safely retry a request (a payment, an order) without running it twice. Flow:

1. The client sends a unique key in a header (`Idempotency-Key`).
2. The server runs `SET idem:{key} "in_progress" NX EX 86400`. If it succeeds, this is the first attempt, so process the request.
3. On completion, store the response (`SET idem:{key} <response> XX EX 86400`).
4. If `SET NX` fails, read the key. If it holds a finished response, return it. If it is `in_progress`, return `409` or ask the client to retry later.

Hash the request body and store it with the key so a reused key with a different payload is rejected. Redis is a good fast guard, but for money-moving operations also enforce uniqueness in the database (a unique constraint on the key), because Redis can lose data on failover and TTLs expire.

### 34. How do you store sessions and use specialized structures such as geospatial, bitmaps and HyperLogLog?

**Sessions.** Store a session as a string (serialized) or hash under `sess:{id}` with a TTL equal to the idle timeout, refreshed with `EXPIRE` on activity (sliding expiration). The session id must be unguessable (at least 128 bits from a CSPRNG). Benefits over cookie or in-process sessions: any server instance can serve the user and logout or revocation is immediate. Keep a per-user set of session ids if you need "log out everywhere". Treat the session store as important state: use replicas with failover, and decide whether a Redis loss means users sign in again.

**Geospatial.** `GEOADD drivers 77.59 12.97 d1` stores points in a sorted set. `GEOSEARCH drivers FROMLONLAT 77.6 12.9 BYRADIUS 5 km ASC COUNT 10 WITHDIST` finds nearby entries. It suits "nearby" lookups at moderate scale. Use PostGIS or a dedicated engine for polygons and complex queries.

**Bitmaps.** `SETBIT dau:2026-12-05 <userId> 1` and `BITCOUNT` give daily active users in about 1 bit per user id. `BITOP AND` across days gives users active on all days. Needs dense integer ids.

**HyperLogLog.** `PFADD uv:2026-12-05 user42` and `PFCOUNT` give unique counts with about 0.81% error in at most 12 KB. It cannot list members or remove them.

### 35. How do you build a queue on Redis, and where does BullMQ fit?

Options, from simple to robust:

- **List as queue** (`LPUSH` and `BRPOP`). A job popped by a worker that crashes is lost. `BLMOVE` to a processing list gives a reliable-queue pattern but you build retry logic yourself.
- **Streams with consumer groups.** At-least-once delivery, acknowledgments, pending recovery. More work than a library.
- **BullMQ** (Node.js library on Redis Streams and sorted sets plus Lua scripts). It provides retries with backoff, delayed jobs, repeatable jobs, priorities, rate limiting, concurrency, flows (parent/child jobs), job events and a dashboard ecosystem. Delivery is at least once, so processors must be idempotent. Stalled jobs are re-queued when a worker stops renewing its lock.

BullMQ needs `maxmemory-policy noeviction` on its Redis instance, because evicting queue keys corrupts queues. That is why queues should not share an instance with an LRU cache. Use a dedicated Redis for queues. For cross-service messaging with durable guarantees at scale, see SQS, SNS or Kafka in the [Messaging guide](../messaging/README.md). Code is in the [Node.js section](#46-how-do-you-run-a-bullmq-queue-and-worker).

## Locks, Rate Limiting and Platform Questions

### 36. How do you implement a distributed lock with Redis?

Acquire with one atomic command and release only if you still own the lock:

```text
SET lock:invoice:42 <random-token> NX PX 30000
```

- `NX` makes it succeed only if the key is absent. `PX` sets a TTL so a crashed holder does not block forever.
- The value is a unique token so a client never releases a lock that expired and was acquired by someone else. Release with a Lua script that compares the token and deletes (plain `DEL` is wrong).
- Pick a TTL longer than the work, or extend it (`PEXPIRE` via a token-checked script) while the work runs.
- Retry with jittered backoff and a deadline.

Limits: this is correct for a single Redis instance that does not fail. After a failover the new primary may not have the lock key (asynchronous replication), so two clients can hold the lock. A paused process (GC, VM stall) can continue after its TTL expired. Use such locks for efficiency (avoid duplicate work), not for correctness. Where double execution is harmful, protect the resource itself with a fencing token or a database constraint. Code is in the [Node.js section](#43-how-do-you-implement-a-distributed-lock-in-nodejs).

### 37. What is Redlock, why is it controversial, and what are fencing tokens?

Redlock is an algorithm proposed by the Redis author. A client tries to acquire the same lock on N independent Redis primaries (typically 5), succeeds if it gets a majority within a time smaller than the lock validity, and treats the lock as held for the remaining validity time.

Martin Kleppmann's critique (2016) argued that it makes timing assumptions that real systems break: process pauses (GC, page faults), network delays and clock jumps can leave a client acting after its lock expired. The Redis author replied that bounded clock drift and checking validity time after the work address most of this. The practical conclusion most engineers draw: Redlock is not a safe basis for correctness-critical mutual exclusion, and a single-instance lock is fine for efficiency.

A **fencing token** fixes the pause problem: the lock service returns a monotonically increasing number with each grant, the client sends it with every write, and the protected resource rejects writes with a token lower than the highest seen. Redis can produce increasing numbers (`INCR`), but the storage layer must check them. Where that is not possible, use a consensus-based service (ZooKeeper, etcd, Consul) or a database row lock or conditional write (for example a DynamoDB conditional update with a version attribute).

### 38. What rate-limiting algorithms exist, and how do you implement them with Redis?

| Algorithm | How it works | Pros | Cons |
| --- | --- | --- | --- |
| Fixed window | Counter per time bucket (`INCR`) | Simplest, cheapest | Bursts at window edges can allow up to 2x the limit |
| Sliding window log | Sorted set of request timestamps | Exact | Memory grows with the limit |
| Sliding window counter | Weighted sum of the current and previous window counters | Cheap, smooth | Approximate |
| Token bucket | Tokens refill at a steady rate, each request spends one | Allows bursts, smooth average rate | Needs a script for atomic update |
| Leaky bucket | Requests drain at a fixed rate | Smooth output | Queues or drops bursts |

Always make the check-and-update atomic (Lua), or concurrent requests will race. The implementation below covers fixed window, sliding window log and token bucket. Return `429 Too Many Requests` with `Retry-After`, and fail open or closed on Redis errors by deliberate choice (public API protection usually fails open, security throttles such as login attempts fail closed).

```js
// rate limiters with ioredis and Lua (each script runs atomically)
const FIXED_WINDOW = `
local c = redis.call('INCR', KEYS[1])
if c == 1 then redis.call('PEXPIRE', KEYS[1], ARGV[1]) end
return c`;

// sliding window log: one sorted-set member per request
const SLIDING_WINDOW = `
local now, window, limit = tonumber(ARGV[1]), tonumber(ARGV[2]), tonumber(ARGV[3])
redis.call('ZREMRANGEBYSCORE', KEYS[1], 0, now - window)
if redis.call('ZCARD', KEYS[1]) >= limit then return 0 end
redis.call('ZADD', KEYS[1], now, ARGV[4])
redis.call('PEXPIRE', KEYS[1], window)
return 1`;

// token bucket: refill by elapsed time, then take one token
const TOKEN_BUCKET = `
local capacity, rate, now = tonumber(ARGV[1]), tonumber(ARGV[2]), tonumber(ARGV[3])
local b = redis.call('HMGET', KEYS[1], 'tokens', 'ts')
local tokens, ts = tonumber(b[1]), tonumber(b[2])
if tokens == nil then tokens = capacity; ts = now end
tokens = math.min(capacity, tokens + (now - ts) / 1000 * rate)
local allowed = 0
if tokens >= 1 then tokens = tokens - 1; allowed = 1 end
redis.call('HSET', KEYS[1], 'tokens', tokens, 'ts', now)
redis.call('PEXPIRE', KEYS[1], math.ceil(capacity / rate * 1000) * 2)
return allowed`;

async function fixedWindow(redis, id, limit, windowMs) {
  const bucket = Math.floor(Date.now() / windowMs);
  const count = await redis.eval(FIXED_WINDOW, 1, `rl:fw:${id}:${bucket}`, windowMs);
  return count <= limit;
}

async function slidingWindow(redis, id, limit, windowMs) {
  const now = Date.now();
  const member = `${now}-${Math.random().toString(36).slice(2)}`;
  return (await redis.eval(SLIDING_WINDOW, 1, `rl:sw:${id}`, now, windowMs, limit, member)) === 1;
}

async function tokenBucket(redis, id, capacity, refillPerSec) {
  return (await redis.eval(TOKEN_BUCKET, 1, `rl:tb:${id}`, capacity, refillPerSec, Date.now())) === 1;
}

module.exports = { fixedWindow, slidingWindow, tokenBucket };
```

### 39. What happened to Redis licensing, and what is Valkey?

Timeline, checked against web sources in December 2026:

- Redis 7.2 and earlier: BSD 3-clause.
- March 2024: Redis changed to a dual source-available license (RSALv2 or SSPLv1) starting with 7.4. These are not OSI-approved open source licenses and restrict offering Redis as a managed service.
- March 2024: the Linux Foundation, with AWS, Google Cloud, Oracle and others, forked Redis 7.2.4 as **Valkey** under BSD 3-clause.
- May 2025: Redis 8 added AGPLv3 as a third option, which is OSI-approved. Redis is available under RSALv2, SSPLv1 or AGPLv3.

Current status, as a snapshot: Valkey is on the 9.x line (9.1 stable per sources dated late 2026) and Redis on 8.x. Both speak the same protocol and cover the core commands, so most clients work unchanged. They differ in newer features and modules, and Redis 7.4 and later data files cannot be loaded by Valkey. ElastiCache and MemoryDB support Valkey, and AWS prices Valkey lower than Redis OSS. For a new project on AWS, Valkey is the usual choice. If you self-host and need Redis 8 features, check the AGPL obligations with legal counsel. Recheck before quoting versions.

### 40. How do you run Redis on AWS, and what are the differences between ElastiCache, MemoryDB and serverless?

| Option | Durability | Typical use | Notes |
| --- | --- | --- | --- |
| ElastiCache for Valkey or Redis OSS (node-based) | Replicas and snapshots, asynchronous | Cache, sessions, rate limiting | You choose node types, shards and replicas. Cluster mode enabled for sharding |
| ElastiCache Serverless | Same engine behavior, managed capacity | Spiky or unpredictable load | Scales automatically, billed by data stored and request units, less tuning control |
| MemoryDB | Multi-AZ transaction log, durable on acknowledgment | Primary database for Redis-shaped data | Higher write latency than a cache, higher cost |
| ElastiCache for Memcached | None | Simple string cache | Multi-threaded |

Design points: place the cache in private subnets, allow access only from the application's security group, enable in-transit and at-rest encryption, enable Multi-AZ with automatic failover, use cluster mode for large datasets, and reuse connections in Lambda by creating the client outside the handler (and mind the VPC cold-start and connection limits with many concurrent invocations). Reserved nodes lower cost for steady usage. Confirm limits, engine versions and prices on the AWS documentation before quoting them.

## Node.js with Redis

### 41. How do `ioredis` and `node-redis` compare?

| Aspect | `ioredis` | `node-redis` (v4 and later) |
| --- | --- | --- |
| Maintainer | Community (also the client used by BullMQ) | Redis project (official) |
| API style | Methods named after commands, positional arguments (`redis.set(k, v, 'EX', 60)`) | Camel-case commands with an options object (`client.set(k, v, { EX: 60 })`) |
| Cluster and Sentinel | Built in, mature | Built in (`createCluster`, `createSentinel`) |
| Promises | Yes | Yes |
| Auto-pipelining | `enableAutoPipelining` option | Automatic pipelining of commands issued in the same tick |
| Lua | `defineCommand` | `defineScript` |
| Reconnect | Automatic, configurable `retryStrategy` | Automatic, configurable `reconnectStrategy` |
| Modules (JSON, search) | Via raw commands or plugins | Typed commands included |

Both are production ready. Use `ioredis` if you use BullMQ or want its Cluster and Sentinel behavior, and `node-redis` if you prefer the official client or need typed module commands. Check the current README of each for status, since maintenance focus changes over time. Equivalent `node-redis` code:

```js
const { createClient } = require('redis');

const client = createClient({
  url: process.env.REDIS_URL, // rediss://user:pass@host:6379 for TLS
  socket: { reconnectStrategy: (retries) => Math.min(retries * 100, 3000) },
});
client.on('error', (err) => console.error('redis error', err.message)); // required, or errors crash the process
await client.connect();

await client.set('user:1', JSON.stringify({ id: 1 }), { EX: 60 });
const value = await client.get('user:1');
const acquired = await client.set('lock:job', 'token', { NX: true, PX: 30000 }); // 'OK' or null
```

### 42. Implement a cache-aside helper with stampede protection.

The helper combines four protections: an in-process map of in-flight loads (request coalescing), a Redis `SET NX PX` lock so only one process rebuilds across the fleet, TTL jitter, and negative caching for "not found". Waiters poll the cache for up to one second and then load themselves, so a dead lock holder does not block them.

```js
// cache-aside with stampede protection (ioredis)
const crypto = require('node:crypto');

const inflight = new Map(); // per-process request coalescing

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const RELEASE = `
if redis.call('get', KEYS[1]) == ARGV[1] then
  return redis.call('del', KEYS[1])
end
return 0`;

async function getOrLoad(redis, key, loader, { ttl = 300, jitter = 0.1, lockMs = 5000, nullTtl = 30 } = {}) {
  const hit = await redis.get(key);
  if (hit !== null) return JSON.parse(hit);

  if (inflight.has(key)) return inflight.get(key); // same process: share one promise

  const p = (async () => {
    const token = crypto.randomUUID();
    const lockKey = `lock:${key}`;
    // cross-process: only one caller rebuilds the value
    const got = await redis.set(lockKey, token, 'PX', lockMs, 'NX');
    if (got !== 'OK') {
      for (let i = 0; i < 20; i++) {
        await sleep(50);
        const v = await redis.get(key);
        if (v !== null) return JSON.parse(v);
      }
      // lock holder is slow or dead: fall through and load ourselves
    }
    try {
      const value = await loader();
      const seconds = value == null
        ? nullTtl // negative caching: short TTL for "not found"
        : Math.round(ttl * (1 + (Math.random() * 2 - 1) * jitter)); // TTL jitter
      await redis.set(key, JSON.stringify(value ?? null), 'EX', seconds);
      return value ?? null;
    } finally {
      if (got === 'OK') await redis.eval(RELEASE, 1, lockKey, token);
    }
  })();

  inflight.set(key, p);
  try {
    return await p;
  } finally {
    inflight.delete(key);
  }
}

module.exports = { getOrLoad };
```

Usage:

```js
const user = await getOrLoad(redis, `user:v1:${id}`, () => db.findUser(id), { ttl: 600 });
```

Limits: the in-process map only coalesces within one instance. The lock timeout (`lockMs`) must exceed the typical load time. On a Redis outage, wrap the call so it falls back to the loader (and consider a circuit breaker so you do not hammer the database).

### 43. How do you implement a distributed lock in Node.js?

The code below follows the rules from the [lock question](#36-how-do-you-implement-a-distributed-lock-with-redis): a random token, `SET NX PX`, release and extend only when the token matches.

```js
// single-instance distributed lock with ioredis
const crypto = require('node:crypto');

const UNLOCK = `
if redis.call('get', KEYS[1]) == ARGV[1] then return redis.call('del', KEYS[1]) end
return 0`;
const EXTEND = `
if redis.call('get', KEYS[1]) == ARGV[1] then return redis.call('pexpire', KEYS[1], ARGV[2]) end
return 0`;

async function acquire(redis, name, ttlMs) {
  const token = crypto.randomUUID();
  const ok = await redis.set(`lock:${name}`, token, 'PX', ttlMs, 'NX');
  if (ok !== 'OK') return null;
  return {
    token,
    extend: async (ms) => (await redis.eval(EXTEND, 1, `lock:${name}`, token, ms)) === 1,
    release: async () => (await redis.eval(UNLOCK, 1, `lock:${name}`, token)) === 1,
  };
}

async function withLock(redis, name, ttlMs, fn) {
  const lock = await acquire(redis, name, ttlMs);
  if (!lock) throw new Error(`lock ${name} is held`);
  try {
    return await fn(lock);
  } finally {
    await lock.release();
  }
}

module.exports = { acquire, withLock };
```

```js
await withLock(redis, 'invoice:42', 30000, async (lock) => {
  await generateInvoice(42);
  // for long work: await lock.extend(30000) periodically
});
```

If the lock is held, `withLock` throws. Wrap it with a retry and backoff if waiting is acceptable. For a multi-node Redlock implementation, a library such as `redlock` exists, but read the controversy question first.

### 44. How do you manage connections and handle errors with Redis in Node.js?

- **Create one client per process** (or one for commands, one for subscribers, one per blocking use), not per request. Each connection costs a socket and a server slot. In Lambda, create the client outside the handler so warm invocations reuse it, and keep a low connection count per instance.
- **Always attach an `error` listener.** An unhandled `error` event on an `EventEmitter` crashes the process.
- **Configure reconnect and timeouts.** `ioredis`: `retryStrategy`, `connectTimeout`, `maxRetriesPerRequest` (default 20, `null` is required for BullMQ workers), `enableOfflineQueue`. Decide whether commands queue while disconnected (can hide an outage and grow memory) or fail fast. For cache calls, fail fast with a short `commandTimeout` and fall back to the source.
- **Treat Redis as optional for caches.** Catch errors, log, and read from the database. Add a circuit breaker to avoid retry storms.
- **Handle `READONLY` and `MOVED`/`CLUSTERDOWN` during failovers**, which Cluster and Sentinel clients handle if configured with the cluster or sentinel options, not a single host.
- **Shut down cleanly:** `await redis.quit()` on `SIGTERM` after in-flight work finishes.
- **Use TLS** (`tls: {}` in `ioredis`, `rediss://` URLs) and credentials from a secret store.

```js
const Redis = require('ioredis');

const redis = new Redis(process.env.REDIS_URL, {
  connectTimeout: 5000,
  commandTimeout: 1000, // fail fast for cache calls
  maxRetriesPerRequest: 2,
  retryStrategy: (times) => Math.min(times * 100, 2000),
});
redis.on('error', (err) => console.error('redis error', err.message));

process.on('SIGTERM', async () => {
  await redis.quit();
});
```

### 45. How do you use Pub/Sub in Node.js?

A connection in subscriber mode cannot issue normal commands, so use a separate connection for subscribing.

```js
const Redis = require('ioredis');

const sub = new Redis(process.env.REDIS_URL);
const pub = new Redis(process.env.REDIS_URL);

await sub.subscribe('cache:invalidate');
sub.on('message', (channel, message) => {
  const { key } = JSON.parse(message);
  localCache.delete(key); // drop the in-process L1 entry
});

await pub.publish('cache:invalidate', JSON.stringify({ key: 'user:v1:42' }));
```

On reconnect, `ioredis` resubscribes automatically, but messages sent during the outage are lost. Treat Pub/Sub as a hint and keep a short L1 TTL as the backstop. Use Streams or a queue when you cannot lose messages.

### 46. How do you run a BullMQ queue and worker?

```js
const { Queue, Worker } = require('bullmq');
const IORedis = require('ioredis');

// BullMQ requires maxRetriesPerRequest: null for its blocking connections
const connection = new IORedis(process.env.REDIS_URL, { maxRetriesPerRequest: null });

const emails = new Queue('emails', { connection });

// producer: jobId makes the add idempotent (a duplicate id is ignored)
await emails.add(
  'welcome',
  { userId: 42 },
  {
    jobId: 'welcome-42',
    attempts: 5,
    backoff: { type: 'exponential', delay: 1000 },
    removeOnComplete: { age: 3600, count: 1000 },
    removeOnFail: { age: 24 * 3600 },
  },
);

// consumer
const worker = new Worker(
  'emails',
  async (job) => {
    await sendWelcomeEmail(job.data.userId); // must be idempotent: delivery is at least once
  },
  { connection, concurrency: 10 },
);

worker.on('failed', (job, err) => console.error(`job ${job?.id} failed: ${err.message}`));

process.on('SIGTERM', async () => {
  await worker.close(); // waits for active jobs
});
```

Operational notes: set `maxmemory-policy noeviction` on the queue Redis, clean finished jobs (`removeOnComplete`) so memory does not grow, run workers as separate processes from the web tier, and monitor queue depth and failed jobs. This snippet was not executed, since it needs a real Redis server.

## Scenarios and Design Questions

### 47. Scenario: users see stale data. The cache and the database are inconsistent. How do you investigate and fix it?

1. **Reproduce and measure.** Compare the cache value with the database for a sample of keys (`GET` against the source row). Check `TTL` on the key: no TTL means a bug in expiry.
2. **Find the write paths.** List every code path that changes the data (API, batch jobs, admin tools, migrations, other services, direct SQL). Any path that does not invalidate the cache is a suspect. Direct SQL fixes are the classic cause.
3. **Check ordering races.** The read-miss-then-write race in [the consistency question](#13-how-do-cache-and-database-become-inconsistent-and-how-do-you-reduce-it). Look at logs for a delete between a loader's read and its cache write. Check replica lag if the loader reads from a replica.
4. **Check failed invalidations.** Errors from `DEL` after commit that were swallowed.
5. **Stop the bleeding.** Delete affected keys (by pattern with `SCAN` and `UNLINK`, or bump a namespace version) and shorten the TTL temporarily.
6. **Fix the cause.** Invalidate after commit through an outbox or CDC feed with retries, compare versions on write, route reads after a write to the primary, and keep a TTL as a safety net.
7. **Prevent recurrence.** Add a metric for cache-versus-source mismatches (sampled shadow reads) and an alert.

### 48. Scenario: Redis memory is full. What do you do?

Immediate:

1. Check `INFO memory` (`used_memory`, `maxmemory`, fragmentation) and `INFO stats` (`evicted_keys`). Check the policy: `noeviction` returns `OOM command not allowed` errors on writes.
2. If it is a cache, temporarily raise `maxmemory` (if the host has room) or switch to `allkeys-lru` with `CONFIG SET maxmemory-policy allkeys-lru`. Do not do this on a queue or lock instance.
3. Find what grew: `redis-cli --bigkeys`, `MEMORY USAGE`, `MEMORY STATS`, and compare key counts per prefix with `SCAN`. Common causes: keys without a TTL, a cache key containing unbounded input, big lists or streams without trimming, a BullMQ queue that keeps completed jobs, or replica and client output buffers.
4. Remove the unneeded data with `UNLINK` in batches.

Longer term: set TTLs by default (a wrapper that rejects `SET` without expiry), trim streams (`MAXLEN ~`), bound key cardinality, compress or restructure values, add memory alerts at 70 to 80%, separate cache from queue instances, scale up or shard, and review the fork headroom if persistence is on (RDB snapshots can need extra memory during heavy writes).

### 49. Scenario: the database overloads right after every deploy. What is happening and how do you fix it?

Likely a stampede on a cold or invalidated cache. Causes: the deploy flushes or restarts Redis, changes the cache key version (all keys become misses at once), restarts all instances so in-process caches are empty, or sets a TTL that makes many keys expire together.

Fixes:

- Do not flush the cache on deploy. Use versioned keys only when the shape changed, and roll the version out gradually (read old version as fallback).
- Warm the hottest keys before shifting traffic (a script that preloads the top N keys, or a canary instance that fills the cache).
- Roll out in batches or with canaries so the miss load ramps up.
- Add request coalescing and per-key locks (see the [stampede question](#10-what-is-a-cache-stampede-thundering-herd-and-how-do-you-prevent-it)), stale-while-revalidate and TTL jitter.
- Protect the database with a concurrency limit, a connection pool cap and a circuit breaker, so a miss storm slows requests rather than crashing the database.
- Make Redis persistent (or use a replica promotion) if restarts must keep the data.

### 50. Design a rate limiter for an API.

Requirements to clarify: limit per what (API key, user, IP, route), the limit and window, burst tolerance, fail-open or fail-closed on Redis failure, and whether limits are global or per region.

Design:

- Pick **token bucket** for APIs that should allow short bursts at a steady average, and **sliding window** for strict limits. Use a Lua script so check and update are atomic (see [rate limiting](#38-what-rate-limiting-algorithms-exist-and-how-do-you-implement-them-with-redis)).
- Key: `rl:{route}:{apiKey}`. Set a TTL so idle keys disappear.
- Apply it in middleware or at the gateway. Return `429` with `Retry-After`, `X-RateLimit-Limit` and `X-RateLimit-Remaining`.
- Scale: one Redis handles very high rates since each check is one script call. For more, shard by key with Cluster. Hot tenants map to one shard, so apply a local in-process pre-limiter.
- Failure handling: set a short command timeout, fail open for general traffic (protect availability) and fail closed for abuse-sensitive paths such as login.
- Multi-region: per-region limits with a share of the global limit, or accept approximate global enforcement via asynchronous sync.
- Observability: count allowed and rejected per key class, alert on a sudden rise in rejections.

### 51. Design a leaderboard and a session store with Redis.

**Leaderboard.** Use a sorted set per board (`lb:game:2026-12`). The score is the points, the member is the user id.

```js
await redis.zincrby('lb:game:2026-12', 50, 'user:42'); // add points
const top10 = await redis.zrevrange('lb:game:2026-12', 0, 9, 'WITHSCORES');
const rank = await redis.zrevrank('lb:game:2026-12', 'user:42'); // 0-based, null if absent
const around = rank === null ? [] : await redis.zrevrange('lb:game:2026-12', Math.max(rank - 2, 0), rank + 2, 'WITHSCORES');
```

Operations cost O(log N), so millions of members are fine. Ties order by member name lexicographically, so encode a timestamp in the score if you need first-achiever ordering (for example `points * 1e6 + (1e6 - secondsSinceStart)`, within double precision limits of 2^53). Use one board per period and `EXPIRE` old boards, keep the source of truth in the database, and rebuild the sorted set from it if lost. Very large boards or per-user boards can use `ZRANGE ... REV` on shards by user group, with a periodic merge for global top N.

**Session store.** Hash or string `sess:{id}` with TTL as the idle timeout, refreshed on activity, a secure random id in an `HttpOnly`, `Secure`, `SameSite` cookie, and a per-user set of session ids for "sign out everywhere". Use replicas with automatic failover. Decide the loss behavior (users re-authenticate) and avoid storing large objects or secrets in it. Use a dedicated instance or database for sessions so cache eviction cannot evict sessions: with `allkeys-lru` a full cache logs users out.

## Verification Notes

Executed during preparation (Node.js v24 on Windows), against `ioredis-mock` (an in-memory fake with Lua emulation), not a real Redis server: the cache-aside helper (20 concurrent requests produced 1 load, negative caching TTL of 30 seconds), the three rate limiters (limit 3 allowed 3 of 5 calls), the lock (second acquire refused, extend and release worked, re-acquire after release worked), and a Pub/Sub round trip. Not executed: the `node-redis` example, the BullMQ producer and worker, the leaderboard commands, and the multi-process waiting branch of the cache helper. A fake does not reproduce real timing, `maxmemory`, replication or Cluster behavior. Version and licensing statements come from web sources dated 2026 and are snapshots.
