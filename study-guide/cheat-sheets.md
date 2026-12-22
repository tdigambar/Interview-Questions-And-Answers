# Cheat Sheets

One-page revision sheets for the night before an interview. Each sheet is a reminder, not a lesson. Every sheet ends with a link to the full guide. Numbers marked "approximate" vary by hardware, region and version, so say so in an interview and reason from orders of magnitude.

## Table of Contents

- [1. JavaScript gotchas](#1-javascript-gotchas)
- [2. Async and event loop ordering](#2-async-and-event-loop-ordering)
- [3. React rendering and hooks rules](#3-react-rendering-and-hooks-rules)
- [4. Node.js internals](#4-nodejs-internals)
- [5. HTTP status codes and methods](#5-http-status-codes-and-methods)
- [6. REST design checklist](#6-rest-design-checklist)
- [7. SQL joins and isolation levels](#7-sql-joins-and-isolation-levels)
- [8. Indexing rules of thumb](#8-indexing-rules-of-thumb)
- [9. DynamoDB modeling rules](#9-dynamodb-modeling-rules)
- [10. SQS, SNS and Lambda quick facts](#10-sqs-sns-and-lambda-quick-facts)
- [11. System design checklist and numbers](#11-system-design-checklist-and-numbers)
- [12. Caching strategies](#12-caching-strategies)
- [13. Security checklist](#13-security-checklist)
- [14. Design patterns one-liners](#14-design-patterns-one-liners)
- [15. SOLID one-liners](#15-solid-one-liners)
- [16. Big-O table](#16-big-o-table)
- [17. Git commands](#17-git-commands)
- [18. Docker and Kubernetes commands](#18-docker-and-kubernetes-commands)
- [19. Linux troubleshooting commands](#19-linux-troubleshooting-commands)

## 1. JavaScript gotchas

| Topic | Fact |
|-------|------|
| `typeof null` | `"object"` (historic bug). Use `x === null`. |
| `NaN` | `NaN !== NaN`. Use `Number.isNaN(x)` or `Object.is(x, NaN)`. |
| `==` coercion | `null == undefined` is true; `null == 0` is false; `[] == false` is true; prefer `===`. |
| Falsy values | `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Everything else is truthy, including `[]` and `{}`. |
| `var` | Function-scoped, hoisted and initialized as `undefined`. |
| `let` / `const` | Block-scoped, hoisted but in the temporal dead zone until declared. `const` freezes the binding, not the value. |
| Closures in loops | `var` shares one binding across iterations; `let` creates one per iteration. |
| `this` | Set by call site: method call, `call/apply/bind`, `new`, else global or `undefined` in strict mode. Arrow functions take `this` from the enclosing scope and cannot be rebound. |
| Floating point | `0.1 + 0.2 !== 0.3`. Use integers (cents) or `BigInt` for money. |
| Array methods | `sort()` sorts as strings by default and mutates; `map/filter/slice` do not mutate; `splice` does. |
| Copying | Spread and `Object.assign` are shallow. `structuredClone` is deep but drops functions and prototypes. `JSON.stringify` drops `undefined`, functions and turns `Date` into strings. |
| `for...in` vs `for...of` | `in` iterates enumerable keys (including inherited); `of` iterates values of iterables. |
| Optional chaining | `a?.b` short-circuits on `null` or `undefined` only; `??` falls back on `null` or `undefined` only, unlike the OR operator. |
| `parseInt` | Pass the radix: `parseInt("08", 10)`. `["1","2","3"].map(parseInt)` returns `[1, NaN, NaN]`. |
| Prototype chain | Property lookup walks `__proto__` links; `class` is syntax over prototypes. |
| Object keys order | Integer-like keys ascending first, then string keys in insertion order. |

Full guide: [JavaScript](../javascript/README.md) and [JavaScript programs](../javascript/programs.md).

## 2. Async and event loop ordering

Order inside one turn of the loop in a browser or Node.js:

1. Run the current synchronous code to completion.
2. Drain the microtask queue: promise reactions (`then`, `await` continuations) and `queueMicrotask`. In Node, `process.nextTick` callbacks run before promise microtasks.
3. Run one macrotask (timer, I/O callback, UI event), then drain microtasks again.
4. In a browser, render when needed, then repeat.

| Primitive | Queue | Runs |
|-----------|-------|------|
| `process.nextTick` (Node) | nextTick queue | After the current operation, before promise microtasks |
| `Promise.then`, `await`, `queueMicrotask` | Microtask | After the current script or callback, before the next macrotask |
| `setTimeout(fn, 0)` | Timers | Next loop iteration at the earliest (browsers clamp nested timers to 4 ms) |
| `setImmediate` (Node) | Check phase | After the poll phase of the current iteration |
| `requestAnimationFrame` (browser) | Render step | Before the next paint |

Rules to remember:

- An `async` function runs synchronously until its first `await`. The code after `await` is a microtask.
- `await x` always yields at least one microtask turn, even for non-promises.
- A long microtask chain starves timers and rendering.
- `Promise.all` rejects on the first rejection; `allSettled` never rejects; `race` settles with the first settled promise; `any` resolves with the first fulfillment.
- An unhandled rejection crashes modern Node (since v15) unless handled.

Worked example (Node, CommonJS):

```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
process.nextTick(() => console.log('4'));
console.log('5');
// Output: 1 5 4 3 2
```

Full guide: [Event loop and microtasks](../javascript/async.md#event-loop-and-microtasks), [Node ordering](../node/README.md#21-what-is-the-order-of-processnexttick-promises-settimeout0-and-setimmediate) and [event loop order puzzles](../javascript/programs.md#83-event-loop-order).

## 3. React rendering and hooks rules

| Topic | Fact |
|-------|------|
| What triggers a render | State change, parent re-render, context value change. Props changing alone does not trigger it; the parent re-rendering does. |
| Render phase | Must be pure: no side effects, no mutation of props or state. |
| Batching | State updates inside the same event are batched (automatic batching since React 18). |
| State updates | Setting state schedules a render; the value inside the current render does not change. Use the updater form `setX(v => v + 1)` when the new value depends on the old one. |
| Keys | Stable, unique among siblings. Index keys break state when lists reorder. A changed key remounts the component. |
| `React.memo` | Skips a re-render when props are shallow-equal. Useless if you pass new object, array or function props each render. |
| `useMemo` | Caches a computed value. `useCallback` caches a function. Both are performance hints, not semantic guarantees. |
| `useEffect` | Runs after paint. Cleanup runs before the next effect and on unmount. Dependency array lists every reactive value used. |
| `useLayoutEffect` | Runs after DOM mutation, before paint. Use for measurement. |
| `useRef` | Mutable box that does not trigger renders. Holds DOM nodes and instance values. |
| Strict Mode (dev) | Double-invokes render and effects to surface impure code. |
| React 19 additions | `use`, Actions, `useActionState`, `useOptimistic`, ref as a prop, Server Components. |

Rules of hooks:

1. Call hooks only at the top level of a component or custom hook: no loops, conditions or nested functions.
2. Call hooks only from React function components or custom hooks (names start with `use`).
3. Do not derive state in an effect when you can compute it during render.
4. Do not fetch in an effect by hand when a data library fits.

Common bugs: stale closure (missing dependency), infinite effect loop (new object in deps), mutating state, missing cleanup, `key={index}`.

Full guide: [React](../react/README.md), [Hooks](../react/hooks.md), [React performance](../react/performance.md) and [React 19](../react/react-19.md).

## 4. Node.js internals

| Topic | Fact |
|-------|------|
| Architecture | V8 runs JavaScript. libuv provides the event loop, thread pool and async I/O. |
| Event loop phases | timers, pending callbacks, idle/prepare, poll, check, close callbacks. |
| `nextTick` vs promises | `process.nextTick` queue drains first, then promise microtasks, between each callback. |
| `setTimeout(0)` vs `setImmediate` | From the main module the order is not guaranteed. Inside an I/O callback, `setImmediate` always runs first. |
| libuv thread pool | Default size 4 (`UV_THREADPOOL_SIZE`). Used by `fs`, `dns.lookup`, `crypto` (pbkdf2, scrypt, randomBytes) and `zlib`. Network I/O uses the OS (epoll, kqueue, IOCP), not the pool. |
| Blocking the loop | CPU-heavy loops, sync `fs` calls, huge `JSON.parse`, catastrophic regex. Offload to `worker_threads`. |
| `worker_threads` | Threads inside one process with their own V8 isolate. Share memory with `SharedArrayBuffer`. For CPU-bound work. |
| `cluster` | Multiple processes sharing one server port. For using all cores on one host. |
| `child_process` | Spawns separate OS programs. For running external commands. |
| Streams | `Readable`, `Writable`, `Duplex`, `Transform`. Use `stream.pipeline` for error propagation and backpressure. |
| Backpressure | `write()` returning `false` means pause until `drain`. |
| Buffer | Fixed-size raw memory outside the V8 heap. |
| Modules | CommonJS (`require`, sync, `module.exports`) vs ESM (`import`, async, static). ESM has no `__dirname`; use `import.meta.dirname` in current versions. |
| Error handling | Always handle `error` events on emitters; log and exit on `uncaughtException`; handle `unhandledRejection`. |
| Graceful shutdown | On `SIGTERM`, stop accepting connections, finish in-flight requests, close pools, then exit. |
| Memory | Default old-space limit depends on version and system memory. Tune with `--max-old-space-size`. Find leaks with heap snapshots. |

Full guide: [Node.js](../node/README.md), [Node programs](../node/programs.md) and [OS and concurrency](../os-concurrency/README.md).

## 5. HTTP status codes and methods

| Code | Name | Use |
|------|------|-----|
| 200 | OK | Success with a body |
| 201 | Created | Resource created; send `Location` |
| 202 | Accepted | Queued for async processing |
| 204 | No Content | Success without a body (DELETE, PUT) |
| 301 / 308 | Moved Permanently / Permanent Redirect | 308 keeps the method |
| 302 / 307 | Found / Temporary Redirect | 307 keeps the method |
| 303 | See Other | Redirect to a GET after a POST |
| 304 | Not Modified | Conditional request matched (`ETag`) |
| 400 | Bad Request | Malformed request |
| 401 | Unauthorized | Not authenticated |
| 403 | Forbidden | Authenticated but not allowed |
| 404 | Not Found | Resource missing (or hidden) |
| 405 | Method Not Allowed | Send `Allow` header |
| 409 | Conflict | State conflict, duplicate, version mismatch |
| 410 | Gone | Permanently removed |
| 412 | Precondition Failed | `If-Match` failed (optimistic concurrency) |
| 415 | Unsupported Media Type | Wrong `Content-Type` |
| 422 | Unprocessable Content | Valid syntax, failed validation |
| 429 | Too Many Requests | Rate limited; send `Retry-After` |
| 500 | Internal Server Error | Unexpected server fault |
| 502 | Bad Gateway | Upstream returned an invalid response |
| 503 | Service Unavailable | Overloaded or in maintenance |
| 504 | Gateway Timeout | Upstream timed out |

| Method | Safe | Idempotent | Typical use |
|--------|------|------------|-------------|
| GET | Yes | Yes | Read |
| HEAD | Yes | Yes | Headers only |
| OPTIONS | Yes | Yes | Capabilities, CORS preflight |
| PUT | No | Yes | Replace a resource |
| DELETE | No | Yes | Remove |
| POST | No | No | Create, actions |
| PATCH | No | Not guaranteed | Partial update |

Full guide: [Status code classes](../http-networking/README.md#3-which-http-status-code-classes-exist-and-which-codes-matter-most), [Which code to return](../http-networking/README.md#4-when-do-you-use-400-401-403-404-409-422-429-and-the-5xx-codes) and [HTTP methods](../http-networking/README.md#2-what-are-the-main-http-methods-and-which-are-safe-and-idempotent).

## 6. REST design checklist

- Nouns in plural paths: `/orders/{id}/items`. Verbs only for true actions (`POST /orders/{id}/cancel`).
- Correct methods and status codes; `201` with `Location` for creation.
- Idempotency: `PUT` and `DELETE` are idempotent; accept an `Idempotency-Key` header on `POST` for payments and orders.
- Pagination: cursor (keyset) pagination for large or changing data; return `nextCursor`. Offset only for small, static sets.
- Filtering and sorting through query parameters with an allow-list of fields.
- Versioning strategy chosen once (path `/v1` or header) with a deprecation policy.
- Consistent error body (RFC 9457 problem details): `type`, `title`, `status`, `detail`, `instance`, plus a machine-readable code.
- Validation at the boundary; reject unknown fields where it matters (mass assignment).
- Authentication (who) and authorization (what) on every route; check object ownership to prevent IDOR.
- Rate limiting with `429` and `Retry-After`.
- Caching headers: `ETag`, `Cache-Control`, conditional requests.
- Async work: return `202` with a status URL.
- Observability: request ID, structured logs, metrics, tracing headers.
- Document with OpenAPI; keep contract tests.

Full guide: [Modeling resources](../http-networking/README.md#21-how-do-you-model-resources-and-name-urls-in-a-rest-api), [API versioning](../http-networking/README.md#25-what-are-the-api-versioning-strategies-and-which-do-you-recommend) and [Error response format](../http-networking/README.md#26-what-error-response-format-should-an-api-use-what-is-rfc-9457).

## 7. SQL joins and isolation levels

| Join | Returns |
|------|---------|
| `INNER JOIN` | Rows matching in both tables |
| `LEFT JOIN` | All left rows, matched right rows or NULLs |
| `RIGHT JOIN` | All right rows, matched left rows or NULLs |
| `FULL OUTER JOIN` | All rows from both, NULLs where unmatched |
| `CROSS JOIN` | Cartesian product |
| Self join | A table joined to itself (employee and manager) |
| Anti join | `LEFT JOIN ... WHERE right.id IS NULL` or `NOT EXISTS` |

Logical evaluation order: `FROM/JOIN`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `DISTINCT`, `ORDER BY`, `LIMIT/TOP`. A filter on the right table of a `LEFT JOIN` belongs in `ON`, not `WHERE`, or the join becomes inner. `NULL = NULL` is unknown; use `IS NULL`. Prefer `NOT EXISTS` over `NOT IN` when NULLs are possible.

| Isolation level (SQL standard) | Dirty read | Non-repeatable read | Phantom read |
|--------------------------------|------------|---------------------|--------------|
| Read Uncommitted | Possible | Possible | Possible |
| Read Committed | Prevented | Possible | Possible |
| Repeatable Read | Prevented | Prevented | Possible (standard) |
| Serializable | Prevented | Prevented | Prevented |

Engine notes:

- PostgreSQL default is Read Committed; its Repeatable Read is snapshot isolation (no phantoms, but write skew is possible). Read Uncommitted behaves as Read Committed.
- SQL Server default is Read Committed with locking. `READ_COMMITTED_SNAPSHOT` makes it row-versioned. `SNAPSHOT` is a separate opt-in level. `NOLOCK` allows dirty reads.
- MySQL InnoDB default is Repeatable Read.
- Write skew needs Serializable or explicit locking (`SELECT ... FOR UPDATE`).

Full guide: [Join types](../sql/README.md#7-what-join-types-exist), [Isolation levels](../sql/README.md#31-what-are-the-isolation-levels-and-which-anomalies-does-each-allow), [SQL Server isolation](../sql/sql-server.md#15-what-are-the-isolation-levels-in-sql-server-and-how-do-read_committed_snapshot-and-snapshot-differ) and [PostgreSQL isolation](../postgresql/README.md#14-what-are-the-transaction-isolation-levels-and-what-is-ssi).

## 8. Indexing rules of thumb

- Index columns used in `WHERE`, `JOIN`, `ORDER BY` and `GROUP BY` on large tables, in that order of value.
- Composite index: equality columns first, then range column, then sort columns. The leftmost-prefix rule applies. In MongoDB this is the ESR rule (Equality, Sort, Range).
- Selectivity matters: low-cardinality columns (boolean, status) alone rarely help. Combine them or use partial or filtered indexes.
- A covering index (include the selected columns) avoids the table lookup.
- Non-sargable predicates defeat indexes: functions on the column (`WHERE YEAR(created) = 2026`), leading wildcard `LIKE '%x'`, implicit type conversion.
- Every index slows writes and uses storage. Drop unused and duplicate indexes.
- Keep clustered or primary keys narrow and ever-increasing; random GUIDs fragment (SQL Server: `NEWSEQUENTIALID`, or use sequential IDs).
- Read the execution plan: scan vs seek, key lookups, estimated vs actual rows, spills.
- Keyset pagination uses an index; deep `OFFSET` scans and discards rows.
- Update statistics; stale statistics cause bad plans (parameter sniffing in SQL Server).
- Build indexes online in production (`CREATE INDEX CONCURRENTLY` in PostgreSQL, `ONLINE = ON` in SQL Server Enterprise or Azure SQL).

Full guide: [Index design](../sql/README.md#26-how-do-indexes-work-and-how-do-you-design-a-composite-index), [SQL Server indexing](../sql/sql-server.md#indexing-and-statistics), [PostgreSQL index kinds](../postgresql/README.md#12-what-are-composite-partial-expression-and-covering-indexes) and [MongoDB compound indexes](../mongodb/README.md#13-what-is-a-compound-index-and-what-is-the-esr-rule).

## 9. DynamoDB modeling rules

| Rule | Detail |
|------|--------|
| Model from access patterns | List every query first; design keys second. |
| Key choice | High-cardinality partition key; sort key for ranges and hierarchy. |
| Query over Scan | `Query` reads one partition key; `Scan` reads the table. |
| Filter expressions | Applied after reading; you still pay for read items. |
| Item size | 400 KB maximum. Store large blobs in S3 and keep a pointer. |
| Read capacity | 1 RCU = one strongly consistent read up to 4 KB per second; eventually consistent costs half; transactional reads cost double. |
| Write capacity | 1 WCU = one write up to 1 KB per second; transactional writes cost double. |
| Partition limits | About 3,000 RCU and 1,000 WCU per partition. Spread hot keys with write sharding (suffix). |
| Page size | `Query` and `Scan` return up to 1 MB; use `LastEvaluatedKey`. |
| Batch limits | `BatchGetItem` 100 items; `BatchWriteItem` 25 requests. Not atomic. |
| Transactions | Up to 100 items and 4 MB per transaction. |
| Indexes | GSI: any keys, eventually consistent, own capacity, 20 per table by default. LSI: same partition key, must be created with the table, 5 per table, strongly consistent reads allowed. |
| Conditional writes | `ConditionExpression` for uniqueness, optimistic locking (version attribute) and idempotency. |
| Single-table design | Several entity types in one table with overloaded keys. Good for known access patterns; poor for evolving analytics. |
| TTL | Free deletes, not instant (expect delay). Filter expired items in queries. |
| Streams | 24-hour ordered change log per key; drives Lambda for projections and events. |
| Capacity mode | On-demand for spiky or unknown load; provisioned plus auto scaling for steady load. |

Full guide: [DynamoDB](../aws/dynamodb.md), especially [partition keys](../aws/dynamodb.md#27-how-do-you-design-good-partition-keys-and-avoid-hot-partitions) and [single-table design](../aws/dynamodb.md#29-what-is-single-table-design-and-when-should-you-avoid-it).

## 10. SQS, SNS and Lambda quick facts

| Topic | Fact |
|-------|------|
| SQS standard | At-least-once delivery, best-effort ordering, nearly unlimited throughput. Duplicates happen. |
| SQS FIFO | Ordering per `MessageGroupId`; deduplication by `MessageDeduplicationId` or content hash within a 5-minute window. Lower throughput than standard unless high-throughput mode is on. |
| Message size | Up to 1 MiB for SQS (raised from 256 KiB in 2025); SNS defaults to 256 KiB. Check current quotas. |
| Retention | 1 minute to 14 days, default 4 days. |
| Visibility timeout | Default 30 seconds, maximum 12 hours. Set at least 6 times the Lambda function timeout when Lambda polls the queue. |
| Long polling | `WaitTimeSeconds` up to 20; cheaper and fewer empty receives. |
| Batch | Up to 10 messages per receive, send or delete call. |
| DLQ | Messages move after `maxReceiveCount` receives. FIFO queue needs a FIFO DLQ. Set DLQ retention longer than the source. Redrive after fixing the bug. |
| Delay | Up to 15 minutes per message or queue. |
| SNS | Pub/sub topics; fan-out to SQS, Lambda, HTTP, email, SMS. Filter policies per subscription. Use raw message delivery for SQS subscribers when you do not want the SNS envelope. |
| SNS + SQS fan-out | One event, many independent queues; each consumer scales and fails alone. |
| Lambda timeout | Maximum 15 minutes. |
| Lambda memory | 128 MB to 10,240 MB; CPU scales with memory. |
| Lambda payload | 6 MB synchronous request and response. |
| Lambda concurrency | 1,000 per Region by default (adjustable). Reserved concurrency caps and guarantees; provisioned concurrency removes cold starts. |
| Lambda async retries | Two retries (three attempts total) by default; use a DLQ or on-failure destination. |
| Lambda with SQS | Event source mapping polls for you. Return `batchItemFailures` (partial batch response) so only failed messages return to the queue. Failures count toward `maxReceiveCount`. |
| Idempotency | Assume duplicates everywhere: use an idempotency key plus a conditional write. |
| Cold start | Reduce with smaller bundles, lazy imports, no VPC if not needed, SnapStart (Java), provisioned concurrency. |

Full guide: [AWS messaging](../messaging/README.md#intermediate-level-aws-messaging), [Lambda cold starts](../aws/README.md#21-what-is-a-lambda-cold-start-and-how-do-you-control-concurrency) and [SNS vs SQS](../aws/README.md#34-what-is-the-difference-between-sns-and-sqs-and-what-is-fan-out).

## 11. System design checklist and numbers

Checklist (about 45 minutes):

1. Clarify functional requirements and scope; confirm the top 3 use cases.
2. Non-functional requirements: scale, latency, availability, consistency, durability, cost.
3. Estimate: users, requests per second, storage, bandwidth.
4. API design: main endpoints and data model.
5. High-level diagram: clients, edge/CDN, load balancer, services, data stores, queues, caches.
6. Deep dive on the two or three hardest parts (hot keys, ordering, consistency, fan-out).
7. Scaling: stateless services, caching, partitioning, replication, read replicas.
8. Reliability: retries with backoff, idempotency, timeouts, circuit breakers, DLQs, multi-AZ, backups.
9. Security and observability: authn/authz, rate limits, metrics, logs, traces, alerts.
10. Trade-offs and what you would change at 10x scale.

Approximate numbers (order of magnitude, hardware dependent):

| Operation | Approximate latency |
|-----------|---------------------|
| L1 cache reference | 1 ns |
| Main memory reference | 100 ns |
| SSD random read | 100 microseconds |
| Read 1 MB sequentially from memory | tens of microseconds |
| Round trip inside a data center | 0.5 ms |
| Read 1 MB from SSD | about 1 ms |
| Redis or Memcached GET (same region) | 0.2 to 1 ms |
| Disk (HDD) seek | 5 to 10 ms |
| Round trip across a continent | 70 to 150 ms |
| Typical indexed DB query | 1 to 10 ms |

| Rule of thumb | Value |
|---------------|-------|
| Seconds per day | about 86,400 (use 100,000) |
| 1 million requests per day | about 12 requests per second average |
| Peak to average traffic | 2 to 10 times |
| Availability | 99.9% is about 8.8 hours per year of downtime; 99.99% is about 53 minutes |
| One modern app server | Thousands of requests per second for simple I/O-bound handlers |
| One relational DB node | Thousands to tens of thousands of simple queries per second |
| Single Redis node | Often 100,000 operations per second or more for simple commands |
| Storage sizes | 1 KB x 1 billion rows is about 1 TB |

Full guide: [System design](../system-design/README.md), [latency numbers](../os-concurrency/README.md#57-what-latency-numbers-should-every-programmer-know) and [Frontend system design](../frontend-system-design/README.md).

## 12. Caching strategies

| Strategy | How it works | Good for | Risk |
|----------|--------------|----------|------|
| Cache-aside (lazy loading) | App reads cache, on miss reads DB and fills cache | Read-heavy, default choice | Stale data, stampede on miss |
| Read-through | Cache layer loads from DB on miss | Simpler app code | Cache must know the DB |
| Write-through | Write to cache and DB together | Read-after-write consistency | Slower writes, cache filled with unread data |
| Write-behind (write-back) | Write cache, flush to DB later | Write-heavy bursts | Data loss if cache dies |
| Refresh-ahead | Refresh hot keys before expiry | Predictable hot data | Wasted refreshes |

Key points:

- Invalidation options: TTL, explicit delete on write, versioned keys, event-driven invalidation. Delete on write is safer than update on write.
- Stampede protection: request coalescing or a lock per key, jittered TTLs, stale-while-revalidate.
- Penetration: cache negative results briefly or use a Bloom filter.
- Eviction: LRU, LFU, TTL; Redis `maxmemory-policy` (for example `allkeys-lru`).
- Layers: browser, CDN, API gateway, application, database buffer pool. HTTP caching (`Cache-Control`, `ETag`) is the cheapest layer.
- Keep cache keys namespaced and versioned; never cache user-specific data under a shared key.

Full guide: [Redis and caching](../redis-caching/README.md), [Caching in system design](../system-design/README.md#5-what-are-the-caching-strategies-and-how-do-you-invalidate-a-cache) and [HTTP caching](../http-networking/README.md#12-how-do-http-caching-and-conditional-requests-work).

## 13. Security checklist

Checks aligned with the OWASP Top 10 and API Security Top 10:

| Area | Checks |
|------|--------|
| Access control | Server-side authorization on every request; ownership checks (BOLA/IDOR); deny by default; least privilege |
| Authentication | Strong password hashing (Argon2id, bcrypt, scrypt); MFA; rate limiting and lockout; short-lived tokens; rotate refresh tokens |
| Sessions and tokens | `HttpOnly`, `Secure`, `SameSite` cookies; validate JWT signature, `iss`, `aud`, `exp`; avoid long-lived tokens in `localStorage` |
| Injection | Parameterized queries; ORM binding; no string-built SQL, shell commands or NoSQL operators from user input |
| XSS | Output encoding; avoid `dangerouslySetInnerHTML` without sanitizing; Content Security Policy |
| CSRF | `SameSite` cookies plus CSRF tokens for cookie-based sessions |
| CORS | Explicit origin allow-list; never `*` with credentials |
| Transport | HTTPS everywhere; HSTS; modern TLS |
| Input and output | Validate schema at the edge; limit body size; reject unknown fields; avoid excessive data exposure |
| SSRF | Allow-list outbound hosts; block metadata IP ranges; no user-controlled URLs without checks |
| Secrets | Secrets Manager or Parameter Store; never in code, logs or images; rotate |
| Dependencies | Lockfile, `npm audit`, SCA scanning, pin and review new packages |
| Infrastructure | Least-privilege IAM, private subnets, encryption at rest (KMS), security groups |
| Logging | Log auth events and failures; never log secrets or full card data; alert on anomalies |
| Headers | `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, frame protection |
| Payments | Tokenize card data; stay out of PCI scope where possible; verify webhook signatures; idempotency keys |

Full guide: [Security](../security/README.md), [OWASP Top 10](../security/README.md#2-what-is-the-current-owasp-top-10-and-how-is-it-numbered) and [PCI DSS scope](../payments/README.md#19-what-is-pci-dss-and-what-is-in-scope).

## 14. Design patterns one-liners

| Pattern | One line |
|---------|----------|
| Singleton | One instance with global access; prefer dependency injection to avoid hidden globals. |
| Factory Method | Subclass or function decides which concrete object to create. |
| Abstract Factory | Create families of related objects without naming concrete classes. |
| Builder | Construct complex objects step by step. |
| Prototype | Create objects by cloning an existing one. |
| Adapter | Make one interface look like another. |
| Decorator | Add behavior by wrapping an object with the same interface. |
| Facade | One simple interface over a complex subsystem. |
| Proxy | Stand-in that controls access (lazy load, cache, auth). |
| Composite | Treat single objects and trees of objects uniformly. |
| Strategy | Swap an algorithm at runtime behind one interface. |
| State | Object changes behavior when its internal state changes. |
| Observer | Subject notifies subscribers directly when it changes. |
| Pub/Sub | Publishers and subscribers are decoupled through a broker. |
| Command | Encapsulate a request as an object (undo, queue, retry). |
| Chain of Responsibility | Pass a request along handlers (Express middleware). |
| Template Method | Fixed algorithm skeleton, subclasses fill steps. |
| Iterator | Traverse a collection without exposing its structure. |
| Repository | Collection-like interface over persistence. |
| Unit of Work | Track changes and commit them as one transaction. |
| CQRS | Separate read models from write models. |
| Saga | Distributed transaction as local steps with compensations. |
| Outbox | Write the event with the data in one transaction, publish later. |
| Circuit Breaker | Stop calling a failing dependency until it recovers. |
| Strangler Fig | Replace a legacy system piece by piece behind a facade. |

Full guide: [Design patterns](../design-patterns/README.md) and [LLD pattern map](../low-level-design/README.md#pattern-map).

## 15. SOLID one-liners

| Principle | One line | Smell it fixes |
|-----------|----------|----------------|
| Single Responsibility | A module has one reason to change (one actor). | God classes, 2,000-line services |
| Open/Closed | Extend behavior by adding code, not editing tested code. | Growing `switch` or `if/else` chains |
| Liskov Substitution | Subtypes must work wherever the base type is expected. | Overrides that throw or break contracts |
| Interface Segregation | Many small, client-specific interfaces over one fat one. | Empty or throwing method stubs |
| Dependency Inversion | Depend on abstractions; inject implementations. | Hard-coded `new` of concrete services, untestable code |

Related: DRY (do not repeat knowledge), KISS, YAGNI, composition over inheritance, Law of Demeter. SOLID is a guide for judgment, not a rule to apply to every file.

Full guide: [SOLID](../solid/README.md) and [OOP](../oop/README.md).

## 16. Big-O table

| Structure | Access | Search | Insert | Delete | Notes |
|-----------|--------|--------|--------|--------|-------|
| Array | O(1) | O(n) | O(n) (O(1) amortized at end) | O(n) | Contiguous memory |
| Linked list | O(n) | O(n) | O(1) at known node | O(1) at known node | Pointer overhead |
| Hash map / Set | n/a | O(1) average, O(n) worst | O(1) average | O(1) average | Unordered in theory |
| Stack / Queue | O(n) | O(n) | O(1) | O(1) | JS `shift()` can be O(n); use an index or deque |
| Binary search tree | O(log n) balanced | O(log n) balanced | O(log n) balanced | O(log n) balanced | O(n) if skewed |
| Binary heap | O(1) peek | O(n) | O(log n) | O(log n) | Priority queue |
| Trie | O(L) | O(L) | O(L) | O(L) | L is key length |

| Algorithm | Time | Space |
|-----------|------|-------|
| Binary search | O(log n) | O(1) |
| Merge sort | O(n log n) | O(n) |
| Quick sort | O(n log n) average, O(n^2) worst | O(log n) |
| Heap sort | O(n log n) | O(1) |
| Counting sort | O(n + k) | O(k) |
| BFS / DFS | O(V + E) | O(V) |
| Dijkstra (binary heap) | O((V + E) log V) | O(V) |
| Topological sort | O(V + E) | O(V) |
| Union-Find (with path compression and rank) | near O(1) amortized | O(n) |
| Subsets / permutations | O(2^n) / O(n!) | grows with depth |

Typical limits: n up to about 10^5 needs O(n log n) or better; n up to about 20 allows O(2^n); n up to about 500 allows O(n^3). JavaScript: `Array.prototype.sort` is O(n log n), `includes` and `indexOf` are O(n), `Map` and `Set` lookups are O(1) average.

Full guide: [Big-O of JavaScript operations](../dsa/README.md#2-what-is-the-big-o-of-common-javascript-operations) and [Complexity](../dsa/README.md#1-what-are-time-complexity-and-space-complexity).

## 17. Git commands

| Task | Command |
|------|---------|
| Status and short log | `git status -sb`, `git log --oneline --graph --decorate -20` |
| Stage and commit | `git add -p`, `git commit -m "msg"`, `git commit --amend` |
| Create and switch branch | `git switch -c feature/x`, `git switch main` |
| Update from remote | `git fetch --prune`, `git pull --rebase` |
| Merge vs rebase | `git merge feature`, `git rebase main` (never rebase shared history) |
| Squash local commits | `git rebase -i HEAD~N` |
| Undo working change | `git restore file`, `git restore --staged file` |
| Undo a commit safely (shared) | `git revert <sha>` |
| Move branch pointer (local) | `git reset --soft/--mixed/--hard <sha>` |
| Stash | `git stash push -m "msg"`, `git stash pop` |
| Cherry-pick | `git cherry-pick <sha>` |
| Find a bug-introducing commit | `git bisect start`, `git bisect bad`, `git bisect good <sha>` |
| Recover lost commits | `git reflog`, then `git switch -c rescue <sha>` |
| Who changed a line | `git blame file`, `git log -S "text"` |
| Tags | `git tag -a v1.2.0 -m "msg"`, `git push origin v1.2.0` |
| Safer force push | `git push --force-with-lease` |
| Resolve conflict | edit files, `git add`, `git rebase --continue` or `git merge --continue` |
| Remove a committed secret | rotate the secret first, then rewrite history (`git filter-repo`) |

Full guide: [Git command cheat sheet](../git-cicd-devops/README.md#11-what-belongs-in-a-common-git-command-cheat-sheet) and [Merge vs rebase](../git-cicd-devops/README.md#3-what-is-the-difference-between-merge-rebase-and-squash-merge).

## 18. Docker and Kubernetes commands

| Task | Command |
|------|---------|
| Build an image | `docker build -t app:1.0 .` |
| Run a container | `docker run -d --name app -p 8080:3000 --env-file .env app:1.0` |
| List containers and images | `docker ps -a`, `docker images` |
| Logs and shell | `docker logs -f app`, `docker exec -it app sh` |
| Stop and remove | `docker stop app`, `docker rm app`, `docker system prune` |
| Compose | `docker compose up -d --build`, `docker compose down -v` |
| Inspect | `docker inspect app`, `docker stats` |
| Cluster context | `kubectl config get-contexts`, `kubectl config use-context <name>` |
| List resources | `kubectl get pods,svc,deploy -n <ns> -o wide` |
| Describe (events) | `kubectl describe pod <pod> -n <ns>` |
| Logs | `kubectl logs <pod> -c <container> --previous -f` |
| Shell in a pod | `kubectl exec -it <pod> -- sh` |
| Apply and delete | `kubectl apply -f file.yaml`, `kubectl delete -f file.yaml` |
| Rollout | `kubectl rollout status deploy/app`, `kubectl rollout undo deploy/app` |
| Scale | `kubectl scale deploy/app --replicas=5` |
| Port forward | `kubectl port-forward svc/app 8080:80` |
| Resource use | `kubectl top pods`, `kubectl top nodes` |
| Debug | `kubectl get events --sort-by=.lastTimestamp`, `kubectl debug` |

Failing pod triage: `Pending` means scheduling or resources; `ImagePullBackOff` means image name, tag or credentials; `CrashLoopBackOff` means check `logs --previous`, probes and config; `OOMKilled` means raise the memory limit or fix the leak.

Full guide: [Docker and Kubernetes](../docker-kubernetes/README.md) and [troubleshooting a failing pod](../docker-kubernetes/README.md#30-how-do-you-troubleshoot-a-failing-pod).

## 19. Linux troubleshooting commands

| Symptom | Commands |
|---------|----------|
| Load and uptime | `uptime`, `top` or `htop` (press `1` for per-CPU), `vmstat 1` |
| High CPU | `top -H -p <pid>`, `pidstat 1`, `perf top` |
| Memory | `free -h`, `ps aux --sort=-%mem \| head`, `dmesg -T \| grep -i oom` |
| Disk space | `df -h`, `du -sh * \| sort -h`, `df -i` (inodes) |
| Disk I/O | `iostat -xz 1`, `iotop` |
| Open files | `lsof -p <pid>`, `ulimit -n`, `ls /proc/<pid>/fd \| wc -l` |
| Port in use | `ss -ltnp`, `lsof -i :3000` |
| Network connectivity | `curl -v https://host`, `ping`, `traceroute`, `dig host`, `nslookup host` |
| Connections by state | `ss -s`, `ss -tan state established \| wc -l` |
| Packet capture | `tcpdump -i any port 443 -nn` |
| Logs | `journalctl -u service -f --since "10 min ago"`, `tail -f /var/log/...` |
| Processes | `ps -ef`, `pgrep -fa node`, `kill -SIGTERM <pid>` (use `-9` last) |
| Search text | `grep -rn "text" .`, `awk`, `sed`, `jq` for JSON |
| Permissions | `ls -l`, `chmod`, `chown`, `id` |
| System calls | `strace -p <pid> -f -tt` |

Method: check load, then CPU, memory, disk, network in that order; look for what changed; confirm with a second tool before acting.

Full guide: [Linux troubleshooting cheat sheet](../os-concurrency/README.md#28-which-linux-commands-do-you-use-for-troubleshooting-cheat-sheet) and [diagnosing high CPU, leaks and open files](../os-concurrency/README.md#29-how-do-you-diagnose-high-cpu-a-memory-leak-too-many-open-files-and-port-already-in-use).
