# AWS DynamoDB Interview Questions and Answers

A deep dive into Amazon DynamoDB: data model, capacity, indexes, consistency, data modeling and operations. For general AWS topics, see [README.md](./README.md). Related: [SQL](../sql/README.md) (locking and transactions), [MongoDB](../mongodb/README.md) (another document database), [Application Security](../security/README.md).

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What is DynamoDB?](#1-what-is-dynamodb)
  - [2. What are the data types in DynamoDB?](#2-what-are-the-data-types-in-dynamodb)
  - [3. What is a primary key, and how do partition key and sort key differ?](#3-what-is-a-primary-key-and-how-do-partition-key-and-sort-key-differ)
  - [4. What are the DynamoDB capacity modes?](#4-what-are-the-dynamodb-capacity-modes)
  - [5. What are RCUs and WCUs, and how are they calculated?](#5-what-are-rcus-and-wcus-and-how-are-they-calculated)
  - [6. What is the difference between Query and Scan?](#6-what-is-the-difference-between-query-and-scan)
  - [7. What is the difference between eventually consistent and strongly consistent reads?](#7-what-is-the-difference-between-eventually-consistent-and-strongly-consistent-reads)
  - [8. What are the main DynamoDB size limits?](#8-what-are-the-main-dynamodb-size-limits)
  - [9. What is a Local Secondary Index (LSI)?](#9-what-is-a-local-secondary-index-lsi)
  - [10. What is a Global Secondary Index (GSI)?](#10-what-is-a-global-secondary-index-gsi)
  - [11. What is the difference between an LSI and a GSI?](#11-what-is-the-difference-between-an-lsi-and-a-gsi)
- [Intermediate Level](#intermediate-level)
  - [12. What are DynamoDB Streams?](#12-what-are-dynamodb-streams)
  - [13. What are DynamoDB transactions?](#13-what-are-dynamodb-transactions)
  - [14. What is Time to Live (TTL)?](#14-what-is-time-to-live-ttl)
  - [15. What are conditional writes?](#15-what-are-conditional-writes)
  - [16. What is optimistic locking?](#16-what-is-optimistic-locking)
  - [17. What are atomic counters, and what are their limits?](#17-what-are-atomic-counters-and-what-are-their-limits)
  - [18. How do BatchGetItem and BatchWriteItem work?](#18-how-do-batchgetitem-and-batchwriteitem-work)
  - [19. How does pagination work?](#19-how-does-pagination-work)
  - [20. What is the difference between a key condition and a filter expression?](#20-what-is-the-difference-between-a-key-condition-and-a-filter-expression)
  - [21. How do update expressions and expression attribute names work?](#21-how-do-update-expressions-and-expression-attribute-names-work)
  - [22. What is PartiQL for DynamoDB?](#22-what-is-partiql-for-dynamodb)
  - [23. What backup and restore options exist?](#23-what-backup-and-restore-options-exist)
  - [24. What is DynamoDB Accelerator (DAX)?](#24-what-is-dynamodb-accelerator-dax)
  - [25. How does DynamoDB Auto Scaling work?](#25-how-does-dynamodb-auto-scaling-work)
  - [26. How do you reduce DynamoDB cost?](#26-how-do-you-reduce-dynamodb-cost)
- [Advanced Level](#advanced-level)
  - [27. How do you design good partition keys and avoid hot partitions?](#27-how-do-you-design-good-partition-keys-and-avoid-hot-partitions)
  - [28. What are adaptive capacity and throttling causes?](#28-what-are-adaptive-capacity-and-throttling-causes)
  - [29. What is single-table design, and when should you avoid it?](#29-what-is-single-table-design-and-when-should-you-avoid-it)
  - [30. How do you model one-to-many and many-to-many relationships?](#30-how-do-you-model-one-to-many-and-many-to-many-relationships)
  - [31. What are global tables?](#31-what-are-global-tables)
  - [32. How do you store items larger than 400 KB?](#32-how-do-you-store-items-larger-than-400-kb)
  - [33. How do you secure DynamoDB?](#33-how-do-you-secure-dynamodb)
  - [34. How do you monitor DynamoDB?](#34-how-do-you-monitor-dynamodb)
  - [35. How do you load or move large amounts of data?](#35-how-do-you-load-or-move-large-amounts-of-data)
  - [36. When should you not use DynamoDB?](#36-when-should-you-not-use-dynamodb)

## Basic Level

### 1. What is DynamoDB?

Amazon DynamoDB is a fully managed, serverless NoSQL key-value and document database. It is designed for single-digit millisecond latency at any scale, with no servers to manage, automatic partitioning and multi-AZ replication in a Region.

Key features: on-demand and provisioned capacity, secondary indexes, transactions, Streams, TTL, point-in-time recovery, global tables, encryption at rest by default.

It suits workloads with known access patterns and high scale: sessions, carts, user profiles, IoT, gaming, ledgers. It is a poor fit for ad hoc queries, heavy joins and analytics (export to S3 and use Athena instead).

### 2. What are the data types in DynamoDB?

- **Scalar**: String, Number, Binary, Boolean, Null
- **Document**: List (ordered), Map (key-value)
- **Set**: String Set, Number Set, Binary Set (unique values, no empty sets)

Only the key attributes need to be declared. Key attributes must be String, Number or Binary. Other attributes are schemaless.

### 3. What is a primary key, and how do partition key and sort key differ?

The primary key uniquely identifies an item. There are two forms:

- **Simple**: partition key only. The key value must be unique.
- **Composite**: partition key plus sort key. The combination must be unique.

| Feature | Partition key | Sort key |
|---------|---------------|----------|
| Purpose | Hashed to choose the physical partition | Orders items within the same partition key |
| Required | Always | Only for composite keys |
| In `Query` | Equality condition required | Optional. Supports `=`, `<`, `>`, `BETWEEN`, `begins_with` |

All items with the same partition key form an *item collection*, stored together and sorted by sort key.

### 4. What are the DynamoDB capacity modes?

| Feature | On-demand | Provisioned |
|---------|-----------|-------------|
| Billing | Per request (read and write request units) | Per provisioned RCU/WCU per hour |
| Planning | None | You set capacity, optionally with Auto Scaling |
| Best for | Unpredictable or spiky traffic, new workloads | Steady, predictable traffic |
| Throttling | Possible if traffic exceeds table or partition limits, or grows very fast | When consumption exceeds provisioned capacity |
| Discounts | None | Reserved capacity |

You can switch a table between modes (with a limit on how often). Compare costs with real traffic before choosing.

### 5. What are RCUs and WCUs, and how are they calculated?

- **1 RCU** = one strongly consistent read per second of up to 4 KB, or two eventually consistent reads, or half a transactional read.
- **1 WCU** = one write per second of up to 1 KB. A transactional write costs 2 WCUs.

Sizes are rounded up **per item**. On-demand mode uses the same sizes with read and write request units.

```
10 strongly consistent reads of 8 KB items: 10 x ceil(8/4) = 20 RCU
10 eventually consistent reads of 8 KB items: 20 / 2 = 10 RCU
5 writes of 2 KB items per second: 5 x ceil(2/1) = 10 WCU
5 writes of 1.5 KB items per second: 5 x ceil(1.5/1) = 10 WCU
```

A `Query` sums the size of all items read (before filtering) and rounds up once for the whole result, not per item.

### 6. What is the difference between Query and Scan?

| Feature | Query | Scan |
|---------|-------|------|
| Access | Reads one partition key value, with optional sort key condition | Reads every item in the table or index |
| Cost | Proportional to data read in that item collection | Proportional to the whole table |
| Speed | Fast at any table size | Slow on large tables |
| Use | Normal access path | Rare: backfills, exports, small tables |

Both return at most 1 MB per call, and both can use a secondary index. A `Scan` can be parallelized with `Segment` and `TotalSegments`, but it still consumes capacity for everything it reads. Avoid `Scan` on hot paths.

### 7. What is the difference between eventually consistent and strongly consistent reads?

- **Eventually consistent** (default): may return stale data for a short time after a write. Half the read cost.
- **Strongly consistent**: returns the result of all prior successful writes. Request it with `ConsistentRead=True`. Costs 2x the eventually consistent read, and has higher latency.

Strongly consistent reads are not supported on GSIs or on streams. In global tables, they apply only to the Region where you read, unless the table uses multi-Region strong consistency (see question 31).

### 8. What are the main DynamoDB size limits?

- **Item size**: 400 KB, including attribute names and values.
- **Partition key value**: up to 2,048 bytes. **Sort key value**: up to 1,024 bytes.
- **Number**: up to 38 digits of precision.
- **Nesting**: up to 32 levels in documents.
- **Read/write response**: `Query` and `Scan` return up to 1 MB per call.
- **Batch**: `BatchGetItem` 100 items (16 MB), `BatchWriteItem` 25 requests (16 MB).
- **Transactions**: 100 items and 4 MB per transaction.
- **Indexes**: 5 LSIs and 20 GSIs per table by default (GSI limit is adjustable).

Some quotas, such as per-table throughput and tables per Region, are adjustable. Check the DynamoDB quotas page for current values.

### 9. What is a Local Secondary Index (LSI)?

An LSI has the **same partition key** as the base table and a **different sort key**.

- Must be defined at table creation. It cannot be added or removed later.
- Shares the table's read and write capacity.
- Supports strongly consistent reads.
- Imposes a 10 GB limit on each item collection (partition key value) for the table and its LSIs.
- Up to 5 per table.

```
Base table: PK = userId, SK = createdAt
LSI:        PK = userId, SK = status
```

### 10. What is a Global Secondary Index (GSI)?

A GSI has a **different partition key** (and optional sort key) from the base table. It lets you query by another access pattern.

- Can be created or deleted at any time (the index is backfilled).
- Has its own provisioned or on-demand capacity.
- Eventually consistent reads only.
- Key values do not need to be unique.
- Writes to the base table are replicated asynchronously to the GSI.
- Items missing the index key attributes are not in the index (a **sparse index**).
- If a GSI lacks write capacity, writes to the base table are throttled. Size GSI capacity for the write rate of the base table.

```
Base table: PK = userId, SK = createdAt
GSI:        PK = email
```

Project only the attributes you need (`KEYS_ONLY`, `INCLUDE` or `ALL`) to reduce storage and write cost.

### 11. What is the difference between an LSI and a GSI?

| Feature | LSI | GSI |
|---------|-----|-----|
| Creation | Table creation only | Any time |
| Partition key | Same as base table | Any attribute |
| Sort key | Different, required | Optional |
| Consistency | Strong or eventual | Eventual only |
| Capacity | Shared with table | Separate |
| Item collection limit | 10 GB | None |
| Default limit | 5 | 20 |

## Intermediate Level

### 12. What are DynamoDB Streams?

DynamoDB Streams records a time-ordered log of item changes per table. Records are kept for **24 hours**. Ordering is guaranteed per item (per key).

Stream view types: `KEYS_ONLY`, `NEW_IMAGE`, `OLD_IMAGE`, `NEW_AND_OLD_IMAGES`.

Typical uses: Lambda triggers, materialized views, search index updates, cross-system replication, audit logs.

For longer retention, multiple consumers or Kinesis-based processing, DynamoDB can stream changes to **Kinesis Data Streams** instead. Streams delivers records at least once, so consumers should be idempotent.

### 13. What are DynamoDB transactions?

`TransactWriteItems` and `TransactGetItems` provide ACID operations across multiple items, including across tables, in one Region and account.

- Up to 100 items and 4 MB per transaction.
- `TransactWriteItems` supports `Put`, `Update`, `Delete` and `ConditionCheck`. All succeed or none do.
- Cost: 2 WCUs per KB written, 2 RCUs per 4 KB read.
- Pass a `ClientRequestToken` for idempotent retries.
- Two operations on the same item in one transaction are not allowed.
- Conflicting concurrent operations fail with `TransactionCanceledException`.

```python
import boto3

client = boto3.client("dynamodb")
client.transact_write_items(
    TransactItems=[
        {
            "Update": {
                "TableName": "Accounts",
                "Key": {"id": {"S": "A"}},
                "UpdateExpression": "SET balance = balance - :amt",
                "ConditionExpression": "balance >= :amt",
                "ExpressionAttributeValues": {":amt": {"N": "100"}},
            }
        },
        {
            "Update": {
                "TableName": "Accounts",
                "Key": {"id": {"S": "B"}},
                "UpdateExpression": "SET balance = balance + :amt",
                "ExpressionAttributeValues": {":amt": {"N": "100"}},
            }
        },
    ]
)
```

### 14. What is Time to Live (TTL)?

TTL deletes items automatically after a timestamp you store in a designated **Number** attribute (Unix epoch in **seconds**).

- Deletions use background capacity and consume no write throughput on the table.
- Deletion is not immediate. AWS documentation says expired items are typically deleted within a few days, so expired items can still appear in reads. Filter on the timestamp in queries if that matters.
- Deletes appear in DynamoDB Streams, marked as performed by the DynamoDB service. Use this to archive expired data.
- TTL must be re-enabled on restored tables.

```python
table.put_item(Item={
    "sessionId": "abc",
    "userId": "123",
    "expiresAt": int(time.time()) + 3600,  # epoch seconds
})
```

### 15. What are conditional writes?

A `ConditionExpression` makes a write succeed only if the condition is true. Otherwise DynamoDB raises `ConditionalCheckFailedException`, and the write is not applied. Failed conditional writes still consume write capacity.

Functions: `attribute_exists`, `attribute_not_exists`, `attribute_type`, `begins_with`, `contains`, `size`.

```python
from botocore.exceptions import ClientError

try:
    table.put_item(
        Item={"pk": "USER#123", "email": "a@example.com"},
        ConditionExpression="attribute_not_exists(pk)",  # insert only, never overwrite
    )
except ClientError as e:
    if e.response["Error"]["Code"] != "ConditionalCheckFailedException":
        raise
```

### 16. What is optimistic locking?

This is the DynamoDB form of optimistic locking. For the SQL form (version column, row locks) see [SQL question 32](../sql/README.md#32-what-are-pessimistic-and-optimistic-locking). Store a `version` attribute. Read the item, then update with a condition that the version is unchanged, and increment it. If another writer got there first, the condition fails and you re-read and retry.

```python
item = table.get_item(Key={"id": "123"})["Item"]
try:
    table.update_item(
        Key={"id": "123"},
        UpdateExpression="SET #d = :val, version = :new",
        ConditionExpression="version = :cur",
        ExpressionAttributeNames={"#d": "data"},
        ExpressionAttributeValues={":val": "new", ":new": item["version"] + 1, ":cur": item["version"]},
    )
except table.meta.client.exceptions.ConditionalCheckFailedException:
    ...  # re-read and retry
```

### 17. What are atomic counters, and what are their limits?

An `UpdateItem` can increment a numeric attribute on the server without reading it first.

```python
table.update_item(
    Key={"productId": "123"},
    UpdateExpression="SET viewCount = if_not_exists(viewCount, :zero) + :inc",
    ExpressionAttributeValues={":zero": 0, ":inc": 1},
)
```

`ADD viewCount :inc` also works. Updates to one item are serialized, so the result is exact for each call. However, counters are **not idempotent**: if a request times out and you retry, you may count twice. Use them where small errors are acceptable (views, likes). For exact counts, use a conditional write or a transaction keyed by a request ID. A single hot counter item is also a hot key, so shard it for high rates.

### 18. How do BatchGetItem and BatchWriteItem work?

- `BatchGetItem`: up to 100 items or 16 MB from one or more tables. Not atomic.
- `BatchWriteItem`: up to 25 `PutRequest` or `DeleteRequest` operations, 16 MB. It cannot update items or use conditions.

Either call can return `UnprocessedKeys` or `UnprocessedItems` (due to throttling or size limits). Retry those with exponential backoff and jitter. Batches reduce round trips but do not save capacity, since each item is billed as if it were a separate operation.

### 19. How does pagination work?

`Query` and `Scan` stop after 1 MB of data read or after `Limit` items evaluated. If more data exists, the response contains `LastEvaluatedKey`. Pass it as `ExclusiveStartKey` in the next call. If `LastEvaluatedKey` is absent, there are no more results. An empty page with a `LastEvaluatedKey` is possible when a filter removes everything.

```python
kwargs = {"KeyConditionExpression": Key("pk").eq("USER#123")}
items = []
while True:
    resp = table.query(**kwargs)
    items.extend(resp["Items"])
    if "LastEvaluatedKey" not in resp:
        break
    kwargs["ExclusiveStartKey"] = resp["LastEvaluatedKey"]
```

Return `LastEvaluatedKey` (encoded) to API clients as the page token. Do not use offsets.

### 20. What is the difference between a key condition and a filter expression?

- **KeyConditionExpression** selects items by key. It limits what DynamoDB reads, and so limits cost.
- **FilterExpression** is applied after items are read, just before results are returned. It reduces the response size, but you still pay for all items read, and the 1 MB limit applies before filtering.

Filtering on non-key attributes in large collections is a sign that you need a different key design or a GSI.

### 21. How do update expressions and expression attribute names work?

An `UpdateExpression` has clauses: `SET`, `REMOVE`, `ADD` (numbers and sets) and `DELETE` (remove from a set).

Use `ExpressionAttributeNames` (`#n`) for attribute names that are reserved words (such as `name`, `status`, `data`) or contain special characters. Use `ExpressionAttributeValues` (`:v`) for values.

```python
table.update_item(
    Key={"id": "123"},
    UpdateExpression="SET #s = :s, tags = list_append(if_not_exists(tags, :empty), :t) REMOVE tempFlag",
    ExpressionAttributeNames={"#s": "status"},
    ExpressionAttributeValues={":s": "SHIPPED", ":t": ["priority"], ":empty": []},
)
```

### 22. What is PartiQL for DynamoDB?

PartiQL lets you read and write DynamoDB with SQL-compatible statements (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) through the console, CLI and SDKs (`ExecuteStatement`, `BatchExecuteStatement`, `ExecuteTransaction`). It maps to the same operations underneath. A `SELECT` without a key condition becomes a scan, so the same cost rules apply.

```sql
SELECT * FROM "Music" WHERE Artist = 'The Beatles' AND SongTitle BEGINS_WITH 'Hey'
```

### 23. What backup and restore options exist?

- **Point-in-time recovery (PITR)**: continuous backups with per-second granularity. The recovery window is configurable from 1 to 35 days (default 35). Billed by table size.
- **On-demand backups**: full snapshots kept until you delete them. No impact on table performance.
- **AWS Backup**: central scheduling, retention and cross-account or cross-Region copies.
- **Export to S3**: full or incremental export (needs PITR) in DynamoDB JSON or Ion, with no read capacity used.

Restores always create a **new table**. TTL settings, Auto Scaling and some other settings must be reconfigured on the restored table.

### 24. What is DynamoDB Accelerator (DAX)?

DAX is a managed in-memory cache that sits in front of DynamoDB and offers microsecond reads for cached items. You use the DAX client, with the same API.

- Item cache (`GetItem`, `BatchGetItem`) and query cache (`Query`, `Scan`).
- Write-through for writes sent through DAX.
- Strongly consistent reads and transactional reads bypass the cache.
- Best for read-heavy workloads on repeated keys. Not useful for write-heavy or strongly consistent workloads.
- Cluster nodes run in your VPC across AZs. Items in the cache can be stale until the TTL expires or they are written through DAX.

### 25. How does DynamoDB Auto Scaling work?

For provisioned tables and GSIs, Application Auto Scaling adjusts capacity to keep utilization near a target (for example 70%), between minimum and maximum limits, using CloudWatch alarms.

- Reacts after minutes of sustained load, so it does not absorb sudden spikes. Short bursts are covered by burst capacity only briefly.
- Reads and writes scale separately, and each GSI needs its own policy.
- The number of capacity decreases per table per day is limited (see quotas).
- For unpredictable traffic, use on-demand mode.

### 26. How do you reduce DynamoDB cost?

- Choose the capacity mode that matches traffic. Use reserved capacity for steady provisioned usage (AWS advertises up to 54% for one year and 77% for three years, three-year terms in select Regions).
- Use the **Standard-IA** table class when storage dominates cost (up to 60% lower storage price, higher read and write price). AWS guidance is that it pays off when storage exceeds about 50% of throughput cost.
- Use TTL to delete old data.
- Project only needed attributes into GSIs. Remove unused indexes.
- Keep items small: short attribute names matter at large scale, and move large blobs to S3.
- Prefer eventually consistent reads and `Query` over `Scan`.
- Use DAX or another cache for hot reads.

## Advanced Level

### 27. How do you design good partition keys and avoid hot partitions?

DynamoDB spreads data and traffic by partition key hash. A partition can serve up to 3,000 RCU and 1,000 WCU, and stores data in about 10 GB units, so a single key value cannot go beyond those throughput limits.

- Pick high-cardinality keys with evenly spread access (`userId`, `orderId`), not `status`, `date` or a few tenants.
- A time-based key such as today's date sends all writes to one partition. Combine it with a high-cardinality part.
- **Write sharding**: append a suffix, for example `PK = "2026-12-01#" + (hash(id) % 10)`. Reads then query all shards (scatter-gather) and merge.
- Cache hot read items, and shard counters.
- Use Contributor Insights to find hot keys.

### 28. What are adaptive capacity and throttling causes?

**Adaptive capacity** rebalances throughput to busier partitions automatically and can isolate frequently accessed items onto their own partitions. It works for both modes and needs no configuration. It cannot exceed per-partition limits, so one very hot key still throttles.

Common throttling causes:

- Consumption above provisioned capacity, or traffic that grows faster than on-demand can accommodate.
- A hot key or hot partition.
- A GSI without enough write capacity (this throttles base table writes).
- Large items, or `Scan` and filtered queries that consume a lot of capacity.
- Account or table quotas.

Use SDK retries with exponential backoff and jitter, and watch `ThrottledRequests`, `ReadThrottleEvents` and `WriteThrottleEvents`.

### 29. What is single-table design, and when should you avoid it?

Single-table design stores several entity types in one table, using generic key names (`PK`, `SK`) and prefixes so that one `Query` can fetch related items.

```
PK         | SK                 | attributes
USER#123   | PROFILE            | name, email
USER#123   | ORDER#2026-12-01#1 | total, status
USER#123   | ORDER#2026-12-05#2 | total, status
```

```python
from boto3.dynamodb.conditions import Key

resp = table.query(
    KeyConditionExpression=Key("PK").eq("USER#123") & Key("SK").begins_with("ORDER#")
)
```

Benefits: one round trip for related data, fewer tables to manage and monitor, transactions across entities.

Trade-offs: harder to read and evolve, requires access patterns to be known up front, less convenient for analytics, and a single set of capacity and backup settings. Separate tables are a reasonable choice for small or fast-changing apps, different retention or throughput needs, or teams new to DynamoDB. Start from the list of access patterns, not the entities.

### 30. How do you model one-to-many and many-to-many relationships?

- **One-to-many with a composite key**: parent and children share the partition key, with sort key prefixes (`AUTHOR#1` / `BOOK#9`). One `Query` fetches the parent and all children.
- **Embedding**: store a small, bounded list in the parent item. This is fine until the 400 KB limit or update frequency becomes a problem.
- **Denormalization**: copy attributes needed for display to avoid joins, and update copies via Streams or transactions.
- **GSI**: query the child by the parent when the child is keyed by its own ID (`GSI: authorId`).
- **Many-to-many**: use an adjacency list. Store each edge as an item (`PK = USER#1, SK = GROUP#7`), with a GSI that swaps the keys to query in the other direction.

### 31. What are global tables?

Global tables replicate a table across Regions, and every replica accepts reads and writes (multi-active).

- **Multi-Region eventual consistency (MREC)**: the default. Asynchronous replication, typically about a second. Concurrent writes to the same item are resolved with **last writer wins** by timestamp.
- **Multi-Region strong consistency (MRSC)**: generally available since June 2025, available in a limited set of Regions (check the docs). Provides strongly consistent reads across Regions and zero RPO for acknowledged writes, with higher write latency. A table's mode cannot be changed after creation.
- Requires Streams (managed for you), the same table name and key schema in each Region. Replicated writes consume replicated write capacity in each destination.
- Availability SLA is 99.999% for multi-Region tables, compared with 99.99% for a single Region.

To avoid conflicts under MREC, route each item's writes to a home Region where possible, and do not use read-modify-write counters across Regions.

### 32. How do you store items larger than 400 KB?

- Store the payload in **S3** and keep the S3 key, size and checksum in DynamoDB. Handle failures between the two writes, for example write S3 first, then DynamoDB, and clean up orphans.
- Compress (gzip) large attributes before storing. They become Binary.
- Split into chunks as separate items (`PK = DOC#1`, `SK = CHUNK#001`). Use only when chunks are naturally read together.
- Keep rarely used large attributes out of GSI projections.

### 33. How do you secure DynamoDB?

- **Encryption at rest** is always on. Choose an AWS owned key (default, no extra charge), an AWS managed key, or a customer managed KMS key (KMS charges apply for the last two). Encryption in transit uses TLS.
- **IAM**: grant least privilege per table and index. Use `dynamodb:LeadingKeys` and `dynamodb:Attributes` conditions for fine-grained access, for example per-tenant row access.
- **Network**: use a **gateway VPC endpoint** (free) so traffic stays on the AWS network, and restrict it with an endpoint policy.
- **Audit**: CloudTrail for control plane and optionally data events.
- **Deletion protection** on the table, and PITR for recovery.

```json
{
  "Effect": "Allow",
  "Action": ["dynamodb:GetItem", "dynamodb:Query"],
  "Resource": "arn:aws:dynamodb:us-east-1:123456789012:table/Orders",
  "Condition": {
    "ForAllValues:StringEquals": {
      "dynamodb:LeadingKeys": ["${aws:PrincipalTag/tenantId}"]
    }
  }
}
```

### 34. How do you monitor DynamoDB?

CloudWatch metrics:

- `ConsumedReadCapacityUnits` and `ConsumedWriteCapacityUnits` against provisioned values.
- `ThrottledRequests`, `ReadThrottleEvents`, `WriteThrottleEvents`.
- `SuccessfulRequestLatency`.
- `UserErrors` (4xx, such as failed conditions), `SystemErrors` (5xx).
- `ReplicationLatency` for global tables, and `IteratorAge` for stream consumers.

Also use **CloudWatch Contributor Insights** for most accessed and most throttled keys, and CloudTrail and X-Ray for troubleshooting. Alarm on throttling and on consumption above about 80% of provisioned capacity.

### 35. How do you load or move large amounts of data?

- **Import from S3**: creates a new table from CSV, DynamoDB JSON or Ion files without consuming write capacity.
- **Export to S3**: full or incremental export from a PITR-enabled table, with no impact on reads, for analytics with Athena.
- **AWS DMS** for migration from other databases, or parallel `BatchWriteItem` with backoff for custom loads.
- For schema changes (new key), create a new table or GSI and backfill it. Keys cannot be changed in place.

### 36. When should you not use DynamoDB?

- Access patterns are unknown or change constantly, or you need ad hoc queries, joins and aggregations. Use a relational database, or export to S3 and query with Athena.
- You need complex multi-row transactions over large sets. DynamoDB transactions allow 100 items.
- Items are large blobs. Use S3 with metadata in DynamoDB.
- You need full-text search. Pair it with OpenSearch, or choose a search engine.
- You need portability across clouds, since the API is AWS-specific.
