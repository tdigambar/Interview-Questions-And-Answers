# MongoDB Interview Questions and Answers

Questions on MongoDB from basics to indexing, aggregation, replication, sharding and operations. Examples use `mongosh` and target MongoDB 8.0 or later. Where a feature arrived or was removed in a specific version, the answer gives the version. Examples use `users`, `orders` and `employees` collections.

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What is MongoDB, and how does it differ from a relational database?](#1-what-is-mongodb-and-how-does-it-differ-from-a-relational-database)
  - [2. How are data modeled in documents? What is BSON, and what are the size limits?](#2-how-are-data-modeled-in-documents-what-is-bson-and-what-are-the-size-limits)
  - [3. What is an ObjectId?](#3-what-is-an-objectid)
  - [4. How does MongoDB store data on disk?](#4-how-does-mongodb-store-data-on-disk)
  - [5. What are the basic CRUD operations?](#5-what-are-the-basic-crud-operations)
  - [6. What are the common query and update operators?](#6-what-are-the-common-query-and-update-operators)
  - [7. Is MongoDB schemaless? How do you enforce a schema?](#7-is-mongodb-schemaless-how-do-you-enforce-a-schema)
  - [8. What is an index, and what index types does MongoDB have?](#8-what-is-an-index-and-what-index-types-does-mongodb-have)
- [Intermediate Level](#intermediate-level)
  - [9. What is the aggregation pipeline?](#9-what-is-the-aggregation-pipeline)
  - [10. How do you solve classic query puzzles with the aggregation pipeline?](#10-how-do-you-solve-classic-query-puzzles-with-the-aggregation-pipeline)
  - [11. How do you optimize an aggregation pipeline?](#11-how-do-you-optimize-an-aggregation-pipeline)
  - [12. How expensive is `$lookup`, and when should you avoid it?](#12-how-expensive-is-lookup-and-when-should-you-avoid-it)
  - [13. What is a compound index, and what is the ESR rule?](#13-what-is-a-compound-index-and-what-is-the-esr-rule)
  - [14. What are TTL, partial and sparse indexes?](#14-what-are-ttl-partial-and-sparse-indexes)
  - [15. How do you read an `explain` plan?](#15-how-do-you-read-an-explain-plan)
  - [16. When do you embed and when do you reference?](#16-when-do-you-embed-and-when-do-you-reference)
  - [17. How do you paginate results efficiently?](#17-how-do-you-paginate-results-efficiently)
  - [18. How do you make updates atomic and avoid race conditions?](#18-how-do-you-make-updates-atomic-and-avoid-race-conditions)
  - [19. What are views and on-demand materialized views?](#19-what-are-views-and-on-demand-materialized-views)
  - [20. What are time series collections?](#20-what-are-time-series-collections)
- [Advanced Level](#advanced-level)
  - [21. How do replica sets and elections work?](#21-how-do-replica-sets-and-elections-work)
  - [22. What are read concern, write concern and read preference?](#22-what-are-read-concern-write-concern-and-read-preference)
  - [23. How do multi-document transactions work, and what are their limits?](#23-how-do-multi-document-transactions-work-and-what-are-their-limits)
  - [24. What are change streams?](#24-what-are-change-streams)
  - [25. How does sharding work?](#25-how-does-sharding-work)
  - [26. How do you choose a shard key?](#26-how-do-you-choose-a-shard-key)
  - [27. What are Atlas Search and Atlas Vector Search, and how do they differ from text indexes?](#27-what-are-atlas-search-and-atlas-vector-search-and-how-do-they-differ-from-text-indexes)
  - [28. What are the MongoDB security best practices?](#28-what-are-the-mongodb-security-best-practices)
  - [29. How do you monitor and profile MongoDB?](#29-how-do-you-monitor-and-profile-mongodb)
  - [30. What features have been removed or deprecated?](#30-what-features-have-been-removed-or-deprecated)
  - [31. What is the difference between self-managed MongoDB and MongoDB Atlas?](#31-what-is-the-difference-between-self-managed-mongodb-and-mongodb-atlas)

---

## Basic Level

### 1. What is MongoDB, and how does it differ from a relational database?

MongoDB is a document database. It stores records as BSON documents (JSON-like, with extra types) grouped in collections.

| Aspect | Relational (SQL) | MongoDB |
|--------|------------------|---------|
| Data model | Rows in tables, normalized | Documents with nested objects and arrays, often denormalized |
| Schema | Enforced by the table definition | Flexible by default. Optional validation per collection |
| Joins | Core feature | `$lookup`, or avoid by embedding |
| Transactions | Multi-row ACID | Single-document operations are atomic. Multi-document ACID transactions exist (4.0+ on replica sets, 4.2+ on sharded clusters) |
| Scaling | Usually scale up, plus replicas. Sharding is add-on | Replica sets for availability, built-in sharding for horizontal scale |
| Query language | SQL | Query API and aggregation pipeline |

The common claim that SQL means ACID and NoSQL means eventual consistency is too simple. MongoDB supports ACID transactions, and its consistency depends on the read and write concerns you choose (see question 22).

Terminology: database, collection (table), document (row), field (column), `_id` (primary key).

### 2. How are data modeled in documents? What is BSON, and what are the size limits?

BSON is the binary format MongoDB uses to store and transfer documents. It adds types that JSON lacks: `ObjectId`, `Date`, `Decimal128`, `Int32`, `Int64`, `Binary`, `Timestamp` and others.

```javascript
{
  _id: ObjectId("507f1f77bcf86cd799439011"),
  name: "John Doe",
  email: "john@example.com",
  address: { city: "New York", country: "USA" },   // embedded document
  hobbies: ["reading", "swimming"],                 // array
  balance: Decimal128("19.99"),                     // use for money, not double
  createdAt: new Date()
}
```

Limits:

- Maximum document size is 16 MiB. A document that grows without bound (for example an ever-growing array) will hit it.
- Maximum nesting depth is 100 levels.
- Files larger than 16 MiB go in GridFS, which splits a file into chunks (255 KiB by default) stored in `fs.chunks` with metadata in `fs.files`. For most applications, object storage such as S3 with a reference in the document is simpler.

### 3. What is an ObjectId?

The default `_id` type: 12 bytes made of

- 4 bytes: timestamp, in seconds since the Unix epoch
- 5 bytes: random value generated once per process
- 3 bytes: incrementing counter, started at a random value

```javascript
const id = new ObjectId();
id.getTimestamp();   // creation time, to the second
```

ObjectIds are roughly increasing, which makes them cheap to index. Values from different clients are not strictly ordered within the same second. A monotonically increasing `_id` is a poor shard key (see question 26). The driver generates the value, so no database round trip is needed. `_id` is always unique and indexed, and you can supply your own value.

### 4. How does MongoDB store data on disk?

The default and only general-purpose storage engine is **WiredTiger**. The older MMAPv1 engine was removed in 4.2. Enterprise also has an in-memory engine.

- **Concurrency**: document-level concurrency control with MVCC, so writers to different documents do not block each other.
- **Cache**: an internal cache holds uncompressed working data. The default size is the larger of 50% of (RAM - 1 GB) or 256 MB. The operating system file cache holds the rest. Set `storage.wiredTiger.engineConfig.cacheSizeGB` in containers.
- **Durability**: writes go to a journal (write-ahead log, flushed about every 100 ms by default, or at once with `j: true`). Checkpoints write a consistent snapshot to the data files about every 60 seconds. After a crash, MongoDB recovers from the last checkpoint plus the journal.
- **Compression**: snappy by default for collections, with zstd and zlib options. Indexes use prefix compression.
- **Files**: one file per collection and one per index in the `dbPath` directory.

### 5. What are the basic CRUD operations?

```javascript
// Create
db.users.insertOne({ name: "John", email: "john@example.com", age: 30 });
db.users.insertMany([{ name: "Jane", age: 25 }, { name: "Bob", age: 35 }]);

// Read
db.users.find({ age: { $gt: 25 } }, { name: 1, email: 1 });   // projection (returns _id too)
db.users.findOne({ email: "john@example.com" });
db.users.find().sort({ age: -1 }).skip(10).limit(5);

// Update
db.users.updateOne({ name: "John" }, { $set: { age: 31 } });
db.users.updateMany({ age: { $lt: 30 } }, { $set: { status: "young" } });
db.users.replaceOne({ name: "John" }, { name: "John Smith", age: 31 });   // replaces the whole document
db.users.updateOne({ email: "new@example.com" }, { $setOnInsert: { name: "New" } }, { upsert: true });

// Delete
db.users.deleteOne({ name: "John" });
db.users.deleteMany({ age: { $lt: 18 } });
```

Counting: use `countDocuments(filter)` for an exact count. Use `estimatedDocumentCount()` for a fast whole-collection estimate from metadata. The drivers deprecate `count()`, because it can be wrong on sharded clusters and after unclean shutdowns.

`insert`, `update`, `remove` and `save` are legacy shell methods. Use the `...One` / `...Many` forms. `bulkWrite` batches mixed operations into one round trip.

### 6. What are the common query and update operators?

```javascript
// Comparison and logical
db.users.find({ age: { $gte: 18, $lt: 65 }, status: { $in: ["active", "pending"] } });
db.users.find({ $or: [{ age: { $lt: 25 } }, { age: { $gt: 65 } }] });
db.users.find({ phone: { $exists: true } });

// Arrays
db.users.find({ hobbies: "coding" });                                 // array contains value
db.orders.find({ items: { $elemMatch: { sku: "A1", qty: { $gt: 2 } } } });  // one element matches both
db.users.find({ hobbies: { $size: 3 } });

// Update operators
db.users.updateOne({ _id: 1 }, {
  $set:   { status: "active" },
  $inc:   { loginCount: 1 },
  $push:  { hobbies: "gaming" },          // append, allows duplicates
  $addToSet: { tags: "vip" },             // append if absent
  $unset: { legacyField: "" }
});
db.users.updateOne({ _id: 1 }, { $pull: { hobbies: "swimming" } });
```

`$elemMatch` matters: `{ "items.sku": "A1", "items.qty": { $gt: 2 } }` can match when one element has the sku and a different element has the quantity.

### 7. Is MongoDB schemaless? How do you enforce a schema?

Collections do not require a fixed structure, but applications still have an implicit schema. Enforce it with schema validation, which runs on inserts and updates.

```javascript
db.createCollection("users", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["email", "createdAt"],
      properties: {
        email:     { bsonType: "string", pattern: "^.+@.+$" },
        age:       { bsonType: "int", minimum: 0 },
        createdAt: { bsonType: "date" }
      }
    }
  },
  validationLevel: "strict",     // "moderate" skips existing invalid documents on update
  validationAction: "error"      // "warn" only logs
});

// Add or change validation later
db.runCommand({ collMod: "users", validator: { /* ... */ } });
```

Also use unique indexes for uniqueness, since validation cannot check other documents.

### 8. What is an index, and what index types does MongoDB have?

An index is a B-tree-like structure that lets MongoDB find documents without scanning the collection. Every collection has a unique index on `_id`. Indexes speed up reads and slow down writes, and they use memory.

```javascript
db.users.createIndex({ email: 1 }, { unique: true });          // single field, unique
db.orders.createIndex({ customerId: 1, createdAt: -1 });       // compound
db.users.createIndex({ hobbies: 1 });                          // multikey: one entry per array element
db.places.createIndex({ location: "2dsphere" });               // geospatial
db.users.createIndex({ userId: "hashed" });                    // hashed (equality only, used for sharding)
db.articles.createIndex({ title: "text", body: "text" });      // text (one per collection)
db.products.createIndex({ "attributes.$**": 1 });              // wildcard
db.users.getIndexes();
db.users.dropIndex("email_1");
db.users.hideIndex("email_1");                                 // test the effect of dropping without dropping
```

A compound index can include at most one array (multikey) field. See questions 13 and 14 for compound, TTL, partial and sparse indexes.

---

## Intermediate Level

### 9. What is the aggregation pipeline?

The pipeline passes documents through ordered stages. Each stage transforms the stream.

```javascript
// Top 10 customers by completed order value
db.orders.aggregate([
  { $match: { status: "completed" } },
  { $group: { _id: "$customerId", total: { $sum: "$amount" }, orders: { $sum: 1 } } },
  { $sort: { total: -1 } },
  { $limit: 10 }
]);
```

| Stage | Purpose | SQL analogue |
|-------|---------|--------------|
| `$match` | Filter | `WHERE` / `HAVING` |
| `$group` | Group and aggregate | `GROUP BY` |
| `$project` / `$addFields` / `$set` | Reshape or add fields | `SELECT` |
| `$sort`, `$limit`, `$skip` | Order and page | `ORDER BY`, `LIMIT`, `OFFSET` |
| `$unwind` | One output document per array element | Lateral join / unnest |
| `$lookup` | Join another collection | `LEFT JOIN` |
| `$facet` | Several sub-pipelines on the same input | Multiple queries |
| `$bucket`, `$bucketAuto` | Histogram buckets | `CASE` + `GROUP BY` |
| `$setWindowFields` | Window functions (5.0+) | `OVER (...)` |
| `$merge`, `$out` | Write results to a collection | `INSERT ... SELECT` |

Use `find()` for simple filters and projections. Use `aggregate()` when you need grouping, joins, reshaping or windows. Map-reduce is deprecated since 5.0. Use the pipeline instead.

### 10. How do you solve classic query puzzles with the aggregation pipeline?

**Find duplicate emails:**

```javascript
db.users.aggregate([
  { $group: { _id: "$email", ids: { $push: "$_id" }, n: { $sum: 1 } } },
  { $match: { n: { $gt: 1 } } }
]);
```

To prevent them, create a unique index. Creating it fails while duplicates exist, so remove them first.

**Nth highest salary (3rd):**

```javascript
db.employees.aggregate([
  { $group: { _id: "$salary" } },     // distinct salaries
  { $sort: { _id: -1 } },
  { $skip: 2 },
  { $limit: 1 }
]);
```

**Top 3 latest orders per customer** (`$topN` needs 6.0 on self-managed servers, 5.2 on Atlas):

```javascript
db.orders.aggregate([
  { $group: {
      _id: "$customerId",
      latest: { $topN: { n: 3, sortBy: { createdAt: -1 }, output: ["$_id", "$createdAt", "$amount"] } }
  } }
]);
```

Older approach: `$sort`, then `$group` with `$push`, then `$slice`. It builds the full array per group first, so it can hit memory limits.

**Running total per customer** (`$setWindowFields`, 5.0+):

```javascript
db.orders.aggregate([
  { $setWindowFields: {
      partitionBy: "$customerId",
      sortBy: { createdAt: 1 },
      output: { runningTotal: { $sum: "$amount", window: { documents: ["unbounded", "current"] } } }
  } }
]);
```

### 11. How do you optimize an aggregation pipeline?

- Put `$match` and `$sort` first. Only a leading `$match`/`$sort` (and later ones the optimizer can move up) can use an index. After `$group` or `$project`, indexes no longer apply.
- Reduce documents early: `$match`, then `$limit`. Reduce size: drop unneeded fields before `$group`/`$lookup`.
- `$sort` followed by `$limit` is coalesced into a top-k sort that keeps only `k` documents in memory.
- The optimizer reorders and merges some stages (for example a `$match` before `$project`), but do not depend on it. Check with `explain`.
- Blocking stages (`$group`, `$sort` without an index, `$bucket`) have per-stage memory limits. The limit is 100 MB of RAM per stage. From 6.0, stages spill to temporary files by default. You can turn that off with the `allowDiskUseByDefault` server parameter, or control it per operation with `allowDiskUse`.
- Keep `$lookup` cheap (see question 12), and avoid `$unwind` on large arrays when `$filter` or `$map` would do.
- For repeated heavy reports, precompute with `$merge` into a summary collection.

```javascript
db.orders.aggregate([...]).explain("executionStats");
```

### 12. How expensive is `$lookup`, and when should you avoid it?

`$lookup` performs a left outer join. For every incoming document it queries the foreign collection. It is a nested-loop join, not a hash or merge join.

```javascript
db.orders.aggregate([
  { $match: { status: "paid" } },                    // filter first
  { $lookup: { from: "customers", localField: "customerId", foreignField: "_id", as: "customer" } },
  { $unwind: "$customer" }
]);
```

- Without an index on `foreignField`, each lookup scans the foreign collection, so cost is roughly (input documents x foreign collection size). `_id` is already indexed.
- Reduce the input with `$match` and `$limit` before `$lookup`.
- A `$lookup` immediately followed by `$unwind` on the `as` field is optimized into a single operation.
- The joined array lives inside the output document, so the result is still bound by the 16 MiB document limit.
- The pipeline form (`let` + `pipeline`) allows extra conditions and sub-pipelines. Index use inside it is more limited.
- On sharded clusters, `$lookup` can target a sharded `from` collection since 5.1, but it is still costly.

If you run the same join on every read, the schema is probably wrong for the access pattern. Embed the data, or copy the few fields you need (extended reference pattern).

### 13. What is a compound index, and what is the ESR rule?

A compound index sorts by the first field, then the second within it, and so on. Order matters.

**Prefix rule**: `{ a: 1, b: 1, c: 1 }` supports queries on `a`, on `a, b`, and on `a, b, c`. It does not efficiently support `b` alone.

**Sort direction**: an index can serve a sort in the same or the fully reversed direction. `{ a: 1, b: -1 }` serves `sort({a: 1, b: -1})` and `sort({a: -1, b: 1})`, but not `sort({a: 1, b: 1})`.

**ESR (Equality, Sort, Range)** is a guideline for field order:

1. Equality fields first.
2. Sort fields next, so the index returns documents already in order and no in-memory sort is needed.
3. Range fields last. A range condition makes the index scan wider, and fields after it cannot be used to sort.

```javascript
// Query: orders for a customer, status in progress, over 100, newest first
db.orders.find({ customerId: 7, status: "open", amount: { $gt: 100 } }).sort({ createdAt: -1 });

// ESR: equality (customerId, status), sort (createdAt), range (amount)
db.orders.createIndex({ customerId: 1, status: 1, createdAt: -1, amount: 1 });
```

ESR is a starting point. If the range is very selective and the sort is not, putting the range before the sort can examine fewer keys. Check `totalKeysExamined` in `explain`. A covered query, with all filter and projected fields in the index and `_id` excluded, reads no documents.

### 14. What are TTL, partial and sparse indexes?

**TTL index** deletes documents after a time. It must be on a date field (or an array holding dates), single-field.

```javascript
db.sessions.createIndex({ createdAt: 1 }, { expireAfterSeconds: 3600 });
```

A background task runs about every 60 seconds, so deletion is not exact. Deletes happen on the primary and replicate. Capped collections do not support TTL. Time series collections have their own `expireAfterSeconds`.

**Partial index** indexes only documents matching a filter. It is smaller and cheaper to maintain. A query must include the filter condition (or a stricter one) for the planner to use it.

```javascript
db.users.createIndex({ email: 1 }, { unique: true, partialFilterExpression: { isDeleted: false } });
// Unique email among non-deleted users only; queries must include isDeleted: false to use it
```

**Sparse index** skips documents without the field. Partial indexes are more general and are the recommended replacement. A sparse unique index allows several documents that lack the field. A non-sparse unique index allows only one missing value.

### 15. How do you read an `explain` plan?

```javascript
db.orders.find({ customerId: 7, status: "open" }).sort({ createdAt: -1 }).explain("executionStats");
```

Check these fields:

- `winningPlan.stage`: `COLLSCAN` means a full collection scan. `IXSCAN` under `FETCH` means an index lookup, then a document read. A `SORT` stage means an in-memory sort that the index did not satisfy. `PROJECTION_COVERED` / no `FETCH` means a covered query.
- `executionStats.nReturned`, `totalKeysExamined`, `totalDocsExamined`: the ratio of examined to returned shows how selective the index is. Ideal is close to 1:1.
- `executionTimeMillis`.
- `rejectedPlans`: alternatives the planner tried. The plan cache keeps the winner for the query shape.

Modes: `queryPlanner` (plan only, no execution), `executionStats` (executes the winning plan), `allPlansExecution` (also reports rejected plans). Use `hint({ index })` to force an index when testing. In aggregation, call `.explain("executionStats")` on the cursor.

### 16. When do you embed and when do you reference?

**Embed** when data is read together, is bounded in size, and has a one-to-one or one-to-few relationship. A single read and a single atomic write cover everything.

```javascript
{ _id: 1, title: "Order 1", shipTo: { city: "Pune" }, items: [{ sku: "A1", qty: 2 }] }
```

**Reference** (store the other document's `_id`) when the related data is large, shared by many parents, queried on its own, or grows without bound (one-to-many at scale, many-to-many).

Rules of thumb:

- Design for the queries you run most, not for normalization.
- Never use an unbounded array. Comments on a post or events on a device will exceed 16 MiB and make every update expensive.
- Do not duplicate data you update often. Duplicate data that is read often and rarely changes.

Common patterns:

- **Extended reference**: copy a few stable fields (for example the customer name) into the referencing document to avoid a `$lookup`.
- **Subset**: keep the most recent 10 reviews in the product document, and the rest in another collection.
- **Bucket**: group many small time-ordered records (for example one document per sensor per hour). Time series collections now do this for you.
- **Computed**: store pre-aggregated values (counts, totals) and update them on write.

### 17. How do you paginate results efficiently?

`skip(n)` makes the server walk past `n` documents, so deep pages are slow, and concurrent inserts shift results. Use range-based pagination on an indexed, unique sort key.

```javascript
// Page 1
db.orders.find().sort({ createdAt: -1, _id: -1 }).limit(20);

// Next page: pass the last document's values
db.orders.find({
  $or: [
    { createdAt: { $lt: lastCreatedAt } },
    { createdAt: lastCreatedAt, _id: { $lt: lastId } }
  ]
}).sort({ createdAt: -1, _id: -1 }).limit(20);
// Index: { createdAt: -1, _id: -1 }
```

Include `_id` as a tiebreaker. Without it, documents with equal `createdAt` can be skipped or repeated. This approach cannot jump to page N.

### 18. How do you make updates atomic and avoid race conditions?

Operations on a single document are atomic, including changes to embedded documents and arrays. Prefer one atomic update over read-modify-write in application code.

```javascript
// Atomic decrement with a guard: fails (matchedCount 0) if stock is too low
db.products.updateOne({ _id: 7, stock: { $gte: 1 } }, { $inc: { stock: -1 } });

// Atomic read-and-update
db.jobs.findOneAndUpdate(
  { status: "queued" },
  { $set: { status: "running", startedAt: new Date() } },
  { sort: { createdAt: 1 }, returnDocument: "after" }
);
```

- **Optimistic concurrency** (compare [SQL question 32](../sql/README.md#32-what-are-pessimistic-and-optimistic-locking) and [DynamoDB question 16](../aws/dynamodb.md#16-what-is-optimistic-locking)): keep a `version` field. Update with `{ _id, version: 3 }` and `$inc: { version: 1 }`. If `matchedCount` is 0, reload and retry.
- **Upserts** can create duplicates under concurrency unless a unique index covers the query fields. With one, the loser gets a duplicate key error, which you can retry.
- Use a transaction (question 23) only when several documents must change together.

### 19. What are views and on-demand materialized views?

A view is a read-only, named aggregation pipeline over a collection. It stores no data and runs each time it is queried, using the source collection's indexes.

```javascript
db.createView("activeUsers", "users", [
  { $match: { status: "active" } },
  { $project: { name: 1, email: 1 } }
]);
db.activeUsers.find();
```

For heavy pipelines, write results to a real collection with `$merge` and refresh it on a schedule. This is an on-demand materialized view. Create indexes on the output collection.

```javascript
db.orders.aggregate([
  { $group: { _id: "$customerId", total: { $sum: "$amount" } } },
  { $merge: { into: "customer_totals", whenMatched: "replace", whenNotMatched: "insert" } }
]);
```

### 20. What are time series collections?

Added in 5.0, they store measurements over time compactly and make time-range queries fast. MongoDB buckets documents internally.

```javascript
db.createCollection("readings", {
  timeseries: { timeField: "ts", metaField: "sensorId", granularity: "minutes" },
  expireAfterSeconds: 60 * 60 * 24 * 30     // optional automatic expiry
});
db.readings.insertOne({ ts: new Date(), sensorId: "s-1", temp: 21.4 });
```

`timeField` is required and must be a date. `metaField` holds labels that rarely change (device id). Use them for metrics, IoT and logs. For ordinary data that gets many in-place updates, use a regular collection.

---

## Advanced Level

### 21. How do replica sets and elections work?

A replica set is a group of `mongod` processes with the same data. One member is the **primary** and takes all writes. **Secondaries** copy the primary's **oplog** (a capped collection of idempotent operations, `local.oplog.rs`) and apply it.

```javascript
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "mongo1:27017" },
    { _id: 1, host: "mongo2:27017" },
    { _id: 2, host: "mongo3:27017" }
  ]
});
rs.status();
rs.add("mongo4:27017");
rs.stepDown();     // ask the primary to step down
```

**Elections.** If secondaries do not hear from the primary for `electionTimeoutMillis` (10 seconds by default), an eligible secondary calls an election using a Raft-based protocol. A candidate needs votes from a majority of voting members, and members only vote for a candidate whose oplog is at least as current as theirs. A failover usually completes in a few seconds after the timeout. Higher `priority` wins ties, and `priority: 0` members never become primary.

- **Majority** is more than half of voting members: 2 of 3, 3 of 5. A 3-member set tolerates 1 failure, a 5-member set tolerates 2. An even count adds cost without more fault tolerance. A set that cannot reach a majority has no primary and is read-only (secondaries only).
- Replica sets allow up to 50 members, of which at most 7 vote.
- **Arbiter**: votes but holds no data. Avoid it. It complicates `w: "majority"` writes and majority reads when a data-bearing member is down.
- **Hidden** and **delayed** members (`secondaryDelaySecs`, named `slaveDelay` before 5.0) are priority 0. Use them for backups, reporting and protection against human error.
- **Rollback**: if a primary fails with writes not yet on a majority, they are rolled back when it rejoins. A write with `w: "majority"` is not rolled back.
- Drivers handle failover automatically, and retryable writes (default in current drivers) retry once.

### 22. What are read concern, write concern and read preference?

**Write concern** (`w`, `j`, `wtimeout`) says when a write counts as acknowledged:

- `w: 1`: the primary acknowledged it.
- `w: "majority"`: a majority of voting members have it, so it survives failover. The implicit default is `w: "majority"` from 5.0, except in some setups with arbiters, where it falls back to 1.
- `j: true`: written to the on-disk journal before acknowledgment.

**Read concern** says what data a read may return:

- `local` (default for primaries): the node's latest data. It may later be rolled back.
- `available`: like `local`, but on sharded clusters can return orphaned documents. It is for low-latency reads.
- `majority`: only data acknowledged by a majority. It will not be rolled back.
- `snapshot`: a consistent snapshot, used in multi-document transactions.
- `linearizable`: reflects all majority-acknowledged writes before the read started. It reads from the primary only and is slow.

**Read preference** chooses the member: `primary` (default), `primaryPreferred`, `secondary`, `secondaryPreferred`, `nearest`. Reading from secondaries can return stale data, since replication is asynchronous. It does not add write capacity.

```javascript
db.orders.insertOne({ item: "A1" }, { writeConcern: { w: "majority", j: true } });
db.orders.find().readPref("secondaryPreferred").readConcern("majority");
```

**Causal consistency**: sessions can guarantee "read your own writes" across members when you combine `majority` read and write concerns.

### 23. How do multi-document transactions work, and what are their limits?

Transactions give ACID guarantees across documents, collections and (since 4.2) shards. For ACID and isolation levels in general, see [SQL question 30](../sql/README.md#30-what-are-transactions-and-acid) and [question 31](../sql/README.md#31-what-are-the-isolation-levels-and-which-anomalies-does-each-allow). Use them when several documents must change together. Single-document atomicity is cheaper and usually enough if the schema embeds related data.

```javascript
// mongosh
const session = db.getMongo().startSession();
const accounts = session.getDatabase("bank").accounts;
session.startTransaction({ readConcern: { level: "snapshot" }, writeConcern: { w: "majority" } });
try {
  accounts.updateOne({ _id: 1 }, { $inc: { balance: -100 } });
  accounts.updateOne({ _id: 2 }, { $inc: { balance: 100 } });
  session.commitTransaction();
} catch (e) {
  session.abortTransaction();
  throw e;
} finally {
  session.endSession();
}
```

In application code, use the driver's callback API, which retries on transient errors:

```javascript
// Node.js driver
await session.withTransaction(async () => {
  await accounts.updateOne({ _id: 1 }, { $inc: { balance: -100 } }, { session });
  await accounts.updateOne({ _id: 2 }, { $inc: { balance: 100 } }, { session });
});
```

Every operation must pass the `session`. Operations that omit it run outside the transaction.

Limits and behavior:

- A transaction needs a replica set or sharded cluster. A standalone `mongod` does not support them.
- The default lifetime limit is 60 seconds (`transactionLifetimeLimitSeconds`). Keep transactions short.
- Writes use snapshot isolation. If two transactions write the same document, one gets a write conflict and aborts with `TransientTransactionError`, so retry the whole transaction.
- Locks and retained snapshots cost memory and cache. Contention and cross-shard commits are slower than single-document writes.

### 24. What are change streams?

Change streams let an application subscribe to data changes without polling. They are built on the oplog, so they need a replica set or sharded cluster. They work on a collection, a database or a whole deployment.

```javascript
// Node.js driver
const stream = db.collection("orders").watch(
  [{ $match: { operationType: { $in: ["insert", "update"] } } }],
  { fullDocument: "updateLookup" }       // include the current full document on updates
);
for await (const change of stream) {
  console.log(change.operationType, change.documentKey, change.fullDocument);
  // persist change._id (the resume token) after processing
}
```

```javascript
// mongosh
const cs = db.orders.watch();
while (!cs.isClosed()) {
  const change = cs.tryNext();
  if (change) printjson(change);
}
```

- Every event has a **resume token** (`_id`). Save it, and restart with `resumeAfter` or `startAfter`. Resuming works only if the oplog still holds that point, so size the oplog for the longest outage you must survive.
- Updates by default carry only the changed fields (`updateDescription`). `fullDocument: "updateLookup"` fetches the current document, which may be newer than the change.
- From 6.0, enable `changeStreamPreAndPostImages` on a collection to get the document before and after a change.
- Typical uses: cache invalidation, event-driven microservices, search index sync, audit feeds. Delivery is at least once after a resume, so make consumers idempotent.

### 25. How does sharding work?

Sharding splits a collection across multiple shards to scale storage and throughput.

- **Shards**: replica sets that hold subsets of the data.
- **Config servers**: a replica set that stores cluster metadata and chunk ranges.
- **`mongos`**: routers that applications connect to. They send each operation to the right shard(s).
- **Chunks**: ranges of shard-key values. The **balancer** moves chunks between shards to even out data.

```javascript
sh.shardCollection("shop.orders", { customerId: "hashed" });                    // hashed
sh.shardCollection("shop.events", { tenantId: 1, createdAt: 1 });               // ranged, compound
```

A query that includes the shard key (or its prefix) is **targeted** to one or a few shards. Otherwise `mongos` does a **scatter-gather** to all shards, which does not scale. A shard-key choice cannot be easily undone, but it can be changed: `refineCollectionShardKey` (4.4+) adds suffix fields, and `reshardCollection` (5.0+) rewrites the collection online with a new key. Version 8.0 made resharding much faster, added resharding to the same key (to redistribute data), and added `moveCollection` and unsharding for placing unsharded collections.

Shard only when one replica set cannot handle the data size or write throughput. Sharding adds operational complexity, and many deployments never need it.

### 26. How do you choose a shard key?

A good key has:

- **High cardinality**: many distinct values. A key with few values, such as `country`, caps the number of chunks.
- **Even frequency**: no value dominates. A hot value creates a jumbo chunk that cannot be split.
- **Non-monotonic values**: an always-increasing key, such as `_id` as ObjectId or a timestamp, sends every insert to the last chunk, which is one shard. This is a write hotspot.
- **Query alignment**: most queries should include the key, so they target one shard.

Options:

- **Hashed key**: spreads monotonic values evenly. Equality queries are targeted. Range queries on the key become scatter-gather.
- **Ranged key**: keeps related values together and supports range queries, but risks hotspots.
- **Compound key**, for example `{ tenantId: 1, _id: 1 }`: groups a tenant's data and adds cardinality through `_id`. This is common in multi-tenant systems.
- **Zones**: pin ranges of the key to specific shards, for example by region.

The earlier example `sh.shardCollection("myapp.orders", { orderDate: 1 })` is a poor choice, because dates increase monotonically.

### 27. What are Atlas Search and Atlas Vector Search, and how do they differ from text indexes?

A **text index** (`$text`) is built into the database. It is basic: stemming and stop words for a set of languages, relevance scoring, one text index per collection, no fuzzy matching, no autocomplete, and limited relevance control.

**Atlas Search** (`$search`) runs a Lucene-based search engine next to the database and keeps its indexes in sync. It adds analyzers, fuzzy matching, autocomplete, facets, highlighting, scoring and compound queries.

```javascript
db.movies.aggregate([
  { $search: { index: "default", text: { query: "star wars", path: "title", fuzzy: {} } } },
  { $limit: 10 },
  { $project: { title: 1, score: { $meta: "searchScore" } } }
]);
```

**Atlas Vector Search** (`$vectorSearch`) finds the nearest neighbors of an embedding vector, for semantic search and retrieval-augmented generation. You create a vector search index on the embedding field, then query:

```javascript
db.docs.aggregate([
  { $vectorSearch: {
      index: "vector_index",
      path: "embedding",
      queryVector: [0.12, -0.03, 0.88 /* ... */],
      numCandidates: 150,       // candidates examined by approximate search
      limit: 10,
      filter: { lang: "en" }    // pre-filter on indexed fields
  } },
  { $project: { title: 1, score: { $meta: "vectorSearchScore" } } }
]);
```

Atlas offers both. MongoDB has also announced Search and Vector Search for self-managed Community and Enterprise through a separate `mongot` process. Check the current MongoDB docs for its release status. Search indexes are eventually consistent with the collection.

### 28. What are the MongoDB security best practices?

These are the MongoDB-specific items. General principles (least privilege, TLS, secrets, injection) are in the [Application Security guide](../security/README.md). NoSQL operator injection is covered in [Security question 21](../security/README.md#21-what-is-sql-injection-and-how-do-you-prevent-it).

- **Enable authentication and authorization.** A self-managed `mongod` started without `security.authorization: enabled` accepts any connection. The default mechanism is SCRAM-SHA-256. Use built-in or custom roles rather than `root`.
- **Restrict the network.** Bind `net.bindIp` to specific interfaces, and never expose port 27017 to the internet.
- **Encrypt in transit** with TLS (`net.tls.mode`).
- **Encrypt at rest.** Native encryption at rest is an Enterprise and Atlas feature. Community can use disk or volume encryption.
- **Field-level encryption.** Client-side field level encryption and Queryable Encryption keep chosen fields encrypted from the server's point of view.
- **Audit** (Enterprise and Atlas), and keep drivers and servers patched.

```javascript
db.getSiblingDB("myapp").createUser({
  user: "appuser",
  pwd: passwordPrompt(),                      // prompts instead of putting the password in history
  roles: [{ role: "readWrite", db: "myapp" }]
});
```

```yaml
# mongod.conf
security:
  authorization: enabled
net:
  bindIp: 127.0.0.1,10.0.0.5
  tls:
    mode: requireTLS
    certificateKeyFile: /etc/ssl/mongodb.pem
```

The `net.ssl` options were replaced by `net.tls` in 4.2. LDAP authentication is deprecated from 8.0.

### 29. How do you monitor and profile MongoDB?

```javascript
// Profile operations slower than 100 ms (level 0 = off, 1 = slow only, 2 = all)
db.setProfilingLevel(1, { slowms: 100 });
db.system.profile.find().sort({ ts: -1 }).limit(5);

// Running operations
db.currentOp({ secs_running: { $gt: 5 } });
db.killOp(opId);

// Index usage and server health
db.orders.aggregate([{ $indexStats: {} }]);     // find unused indexes
db.serverStatus();
rs.printSecondaryReplicationInfo();             // replication lag
```

Profiling level 2 adds noticeable overhead, so use it briefly. Slow queries also appear in the `mongod` log. Workflow: find slow operations in the profiler, run `explain("executionStats")`, then add or change an index. Watch cache usage and eviction, replication lag, oplog window, connection count and queue length. Atlas shows these in its dashboards and Performance Advisor.

### 30. What features have been removed or deprecated?

| Feature | Status |
|---------|--------|
| MMAPv1 storage engine | Removed in 4.2. WiredTiger is the only on-disk engine |
| Master-slave replication | Removed in 4.0. Use replica sets |
| `mapReduce` | Deprecated since 5.0. Use the aggregation pipeline (`$group`, `$merge`, `$setWindowFields`) |
| Server-side JavaScript: `$where`, `$function`, `$accumulator` | Deprecated in 8.0. Use native operators |
| `count()` in drivers | Deprecated. Use `countDocuments()` and `estimatedDocumentCount()` |
| LDAP authentication and authorization | Deprecated in 8.0, to be removed in a future major release |
| Legacy `mongo` shell | Replaced by `mongosh` |
| `net.ssl.*` options | Renamed to `net.tls.*` in 4.2 |
| `slaveDelay` | Renamed `secondaryDelaySecs` in 5.0 |
| Shell `insert`, `update`, `remove`, `save` | Legacy. Use `insertOne`/`insertMany`, `updateOne`/`updateMany`, `deleteOne`/`deleteMany` |

Read the release notes and compatibility changes before every major upgrade. You can only upgrade one major release at a time (for example 7.0 to 8.0, then 8.0 to 9.0).

### 31. What is the difference between self-managed MongoDB and MongoDB Atlas?

Atlas is MongoDB's managed cloud service on AWS, Azure and Google Cloud. It runs the same database, plus extras.

| Self-managed | Atlas |
|--------------|-------|
| You provision, patch, back up, monitor, secure | Managed upgrades, backups with point-in-time recovery, monitoring |
| You build replica sets and shards | Cluster tiers, auto-scaling, multi-region clusters |
| Any environment, including on premises | Cloud only (plus Atlas CLI and local dev tooling) |
| Full control of configuration | Some settings are not exposed |
| Atlas Search and Vector Search are Atlas features, with self-managed support announced (see question 27) | Included |

Connect with a `mongodb+srv://` connection string, which looks up hosts and options through DNS. Current drivers retry writes by default (`retryWrites=true`), and the default write concern is `majority` (question 22). Do not put credentials in code. Read them from the environment or a secrets manager.
