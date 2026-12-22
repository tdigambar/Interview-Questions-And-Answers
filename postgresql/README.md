# PostgreSQL Interview Questions and Answers

Interview questions on PostgreSQL, ordered from basic to advanced. Answers include short SQL examples and note the PostgreSQL version that introduced a feature. As of December 2026 the current major release is PostgreSQL 19 (released 19 November 2026); PostgreSQL 18 (September 2025) is the previous one. Output comments in examples are illustrative.

Related: general SQL concepts (transactions, isolation anomalies, locking, deadlocks, window functions, CTEs, upserts, indexing) are in the [SQL guide](../sql/README.md). This guide covers PostgreSQL behavior and syntax. Security concepts are in the [Application Security guide](../security/README.md).

## Table of Contents

- [Basic](#basic)
  - [1. What is PostgreSQL and what are its key features?](#1-what-is-postgresql-and-what-are-its-key-features)
  - [2. How does PostgreSQL differ from MySQL?](#2-how-does-postgresql-differ-from-mysql)
  - [3. Which data types should you prefer, and which should you avoid?](#3-which-data-types-should-you-prefer-and-which-should-you-avoid)
  - [4. What is the difference between JSON and JSONB?](#4-what-is-the-difference-between-json-and-jsonb)
  - [5. What is the difference between serial and identity columns, and how do sequences behave?](#5-what-is-the-difference-between-serial-and-identity-columns-and-how-do-sequences-behave)
  - [6. How do arrays work in PostgreSQL?](#6-how-do-arrays-work-in-postgresql)
  - [7. What are range types and exclusion constraints?](#7-what-are-range-types-and-exclusion-constraints)
  - [8. How do unique constraints treat NULL, and what is UNIQUE NULLS NOT DISTINCT?](#8-how-do-unique-constraints-treat-null-and-what-is-unique-nulls-not-distinct)
  - [9. What are generated columns?](#9-what-are-generated-columns)
  - [10. How do you write an upsert, and what does MERGE add?](#10-how-do-you-write-an-upsert-and-what-does-merge-add)
  - [11. Which index types does PostgreSQL support and when do you use each?](#11-which-index-types-does-postgresql-support-and-when-do-you-use-each)
  - [12. What are composite, partial, expression and covering indexes?](#12-what-are-composite-partial-expression-and-covering-indexes)
- [Intermediate](#intermediate)
  - [13. What is MVCC and how does PostgreSQL store row versions?](#13-what-is-mvcc-and-how-does-postgresql-store-row-versions)
  - [14. What are the transaction isolation levels and what is SSI?](#14-what-are-the-transaction-isolation-levels-and-what-is-ssi)
  - [15. Which lock modes exist and how do you diagnose blocking?](#15-which-lock-modes-exist-and-how-do-you-diagnose-blocking)
  - [16. What causes deadlocks and how do you prevent them?](#16-what-causes-deadlocks-and-how-do-you-prevent-them)
  - [17. What are VACUUM and autovacuum, and how do you tune them?](#17-what-are-vacuum-and-autovacuum-and-how-do-you-tune-them)
  - [18. What is table bloat and how do you fix it?](#18-what-is-table-bloat-and-how-do-you-fix-it)
  - [19. What is transaction ID wraparound?](#19-what-is-transaction-id-wraparound)
  - [20. How do you read EXPLAIN (ANALYZE, BUFFERS)?](#20-how-do-you-read-explain-analyze-buffers)
  - [21. What are the common performance pitfalls?](#21-what-are-the-common-performance-pitfalls)
  - [22. How do you create indexes and change schemas without blocking writes?](#22-how-do-you-create-indexes-and-change-schemas-without-blocking-writes)
  - [23. What are CTEs and recursive queries?](#23-what-are-ctes-and-recursive-queries)
  - [24. What are window functions?](#24-what-are-window-functions)
  - [25. How does full-text search work?](#25-how-does-full-text-search-work)
  - [26. How does table partitioning work?](#26-how-does-table-partitioning-work)
  - [27. What are extensions and which ones matter most?](#27-what-are-extensions-and-which-ones-matter-most)
  - [28. How do you monitor a PostgreSQL server?](#28-how-do-you-monitor-a-postgresql-server)
  - [29. Which configuration parameters matter most?](#29-which-configuration-parameters-matter-most)
  - [30. How do roles and privileges work?](#30-how-do-roles-and-privileges-work)
  - [31. How do you secure authentication and connections?](#31-how-do-you-secure-authentication-and-connections)
  - [32. What is row-level security?](#32-what-is-row-level-security)
  - [33. Why use connection pooling and how does PgBouncer work?](#33-why-use-connection-pooling-and-how-does-pgbouncer-work)
  - [34. How do you back up PostgreSQL?](#34-how-do-you-back-up-postgresql)
- [Advanced](#advanced)
  - [35. What is WAL and what do checkpoints do?](#35-what-is-wal-and-what-do-checkpoints-do)
  - [36. How does point-in-time recovery work?](#36-how-does-point-in-time-recovery-work)
  - [37. How does streaming replication work?](#37-how-does-streaming-replication-work)
  - [38. What is logical replication and how does it differ from streaming replication?](#38-what-is-logical-replication-and-how-does-it-differ-from-streaming-replication)
  - [39. How do you achieve high availability and failover?](#39-how-do-you-achieve-high-availability-and-failover)
  - [40. How does parallel query work?](#40-how-does-parallel-query-work)
  - [41. How do planner statistics and extended statistics work?](#41-how-do-planner-statistics-and-extended-statistics-work)
  - [42. How do you index JSONB effectively?](#42-how-do-you-index-jsonb-effectively)
  - [43. How do you perform a major version upgrade?](#43-how-do-you-perform-a-major-version-upgrade)
  - [44. Which features arrived in recent PostgreSQL versions?](#44-which-features-arrived-in-recent-postgresql-versions)

---

## Basic

### 1. What is PostgreSQL and what are its key features?

**Answer:**
PostgreSQL is an open-source object-relational database system released under the permissive PostgreSQL License. It has more than 35 years of development behind it and a yearly major release cycle.

Key features:

- ACID transactions, including transactional DDL (`CREATE TABLE`, `ALTER TABLE` and `DROP` can be rolled back).
- MVCC: readers do not block writers and writers do not block readers.
- Rich types: `jsonb`, arrays, ranges and multiranges, `uuid`, `inet`, `tsvector`, enums, composite types and user-defined types.
- Index types: B-tree, Hash, GIN, GiST, SP-GiST, BRIN, plus partial, expression and covering indexes.
- SQL features: CTEs, window functions, `MERGE`, `LATERAL`, `FILTER`, SQL/JSON.
- Declarative partitioning, parallel query, JIT compilation (off by default in PostgreSQL 19).
- Physical (streaming) and logical replication, point-in-time recovery.
- Extensibility: extensions, foreign data wrappers, custom operators, procedural languages (PL/pgSQL, PL/Python and others).

```sql
CREATE TABLE products (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),  -- built in since PG 13
    name       text NOT NULL,
    tags       text[],
    metadata   jsonb,
    created_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO products (name, tags, metadata)
VALUES ('Laptop', ARRAY['electronics', 'computers'],
        '{"brand": "Dell", "specs": {"ram": "16GB"}}');
```

### 2. How does PostgreSQL differ from MySQL?

**Answer:**
Both are mature relational databases. MySQL 8.0 and later also support CTEs, window functions and JSON, so the differences are mostly in architecture and extensibility.

| Area | PostgreSQL | MySQL (InnoDB) |
|------|------------|----------------|
| Process model | One process per connection (use a pooler) | One thread per connection |
| MVCC | Old row versions stay in the table; VACUUM removes them | Old versions live in undo logs; purge removes them |
| Transactional DDL | Yes | No, DDL commits implicitly |
| Index types | B-tree, Hash, GIN, GiST, SP-GiST, BRIN | B-tree, Hash (memory engine), full-text, spatial |
| Partial and expression indexes | Yes | Functional indexes only (8.0.13+) |
| Extensibility | Extensions, custom types, operators, index access methods | Plugins, more limited |
| Upsert | `INSERT ... ON CONFLICT`, `MERGE` (15+) | `INSERT ... ON DUPLICATE KEY UPDATE` |
| Replication | Physical streaming and logical (built in) | Binary log based, Group Replication |
| License | PostgreSQL License | GPL or commercial |

### 3. Which data types should you prefer, and which should you avoid?

**Answer:**

| Need | Prefer | Avoid | Reason |
|------|--------|-------|--------|
| Text | `text` (or `varchar(n)` when a limit is a business rule) | `char(n)` | No performance difference between `text` and `varchar(n)`; `char(n)` pads with spaces |
| Timestamps | `timestamptz` | `timestamp` for real events | `timestamptz` stores UTC and converts to the session time zone |
| Money | `numeric(p, s)` or integer cents | `money`, `real`, `double precision` | `money` depends on `lc_monetary`; floats are inexact |
| Keys | `bigint` identity, `uuid` (UUIDv7 via `uuidv7()` in 18+) | `integer` on growing tables | `integer` overflows at 2,147,483,647 |
| Flags | `boolean` | `smallint` or `char(1)` | Clearer and compact |
| Enumerations | `text` with a `CHECK`, a lookup table, or `ENUM` for stable sets | Magic numbers | Enum values can be added but not easily removed |
| Documents | `jsonb` | `json` for queryable data | See question 4 |
| Addresses | `inet`, `cidr` | `text` | Validation and operators |

```sql
CREATE TABLE payments (
    id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    amount     numeric(12, 2) NOT NULL CHECK (amount >= 0),
    paid_at    timestamptz NOT NULL DEFAULT now(),
    client_ip  inet
);
```

### 4. What is the difference between JSON and JSONB?

**Answer:**

| | `json` | `jsonb` |
|---|--------|---------|
| Storage | Exact copy of the input text | Decomposed binary format |
| Whitespace and key order | Preserved | Not preserved |
| Duplicate keys | Kept | Last value wins |
| Read speed | Re-parsed on each access | Fast, no re-parse |
| Write speed | Slightly faster | Slightly slower (conversion) |
| Indexing | Expression B-tree only | GIN, expression B-tree |
| Operators | Few | Many (`@>`, `?`, `@?`, `@@`, and more) |

```sql
SELECT '{"a": 1, "a": 2}'::json  AS j,   -- {"a": 1, "a": 2}
       '{"a": 1, "a": 2}'::jsonb AS jb;  -- {"a": 2}

SELECT data->>'name'      FROM docs;         -- text
SELECT data->'specs'->'ram' FROM docs;       -- jsonb
SELECT data['specs']['ram'] FROM docs;       -- subscripting, PG 14+

SELECT * FROM docs WHERE data @> '{"brand": "Dell"}';  -- containment, GIN-indexable
```

Use `jsonb` unless you must keep the exact input text. Updating one key rewrites the whole JSONB value (and its TOAST data), so frequently updated, structured attributes belong in real columns. PostgreSQL 16 added `IS JSON` predicates and PostgreSQL 17 added `JSON_TABLE` and more SQL/JSON functions. Indexing is covered in question 42.

### 5. What is the difference between serial and identity columns, and how do sequences behave?

**Answer:**
`serial` is legacy shorthand that creates a sequence, a column default `nextval(...)` and an ownership link. Identity columns (PostgreSQL 10+) follow the SQL standard and are preferred for new tables.

```sql
-- Preferred
CREATE TABLE users (
    id   bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name text NOT NULL
);

-- Legacy: equivalent to a sequence plus DEFAULT nextval()
CREATE TABLE users_old (id serial PRIMARY KEY, name text NOT NULL);

INSERT INTO users (id, name) VALUES (5, 'x');
-- ERROR: cannot insert a non-DEFAULT value into column "id"

INSERT INTO users (id, name) OVERRIDING SYSTEM VALUE VALUES (5, 'x');  -- explicit override
-- GENERATED BY DEFAULT AS IDENTITY allows explicit values without OVERRIDING
```

Differences:

- `GENERATED ALWAYS` blocks accidental manual values; `serial` does not.
- Identity sequences are tied to the column, and privileges on the table cover them. A `serial` sequence needs a separate `GRANT USAGE`.
- `serial` is not standard SQL.

Sequence behavior interviewers ask about:

- `nextval()` is not transactional. A rolled-back insert, a failed `INSERT ... ON CONFLICT`, or a crash leaves gaps. Never rely on gap-free numbers (use a counter table with row locking if the law requires it).
- `CACHE n` makes each session preallocate `n` values. Values can be out of order across sessions.
- `currval()` returns the last value obtained by the current session.
- Reset after a bulk load:

```sql
SELECT setval(pg_get_serial_sequence('users', 'id'), COALESCE(max(id), 1)) FROM users;
ALTER TABLE users ALTER COLUMN id RESTART WITH 1000;  -- identity column
```

### 6. How do arrays work in PostgreSQL?

**Answer:**
Any type can be used as an array type. Subscripts start at 1. A declared size such as `integer[3]` is documentation only and is not enforced.

```sql
CREATE TABLE posts (id bigint PRIMARY KEY, tags text[]);
INSERT INTO posts VALUES (1, ARRAY['sql', 'postgres']), (2, '{"sql","index"}');

SELECT tags[1], tags[1:2], array_length(tags, 1) FROM posts;
SELECT * FROM posts WHERE 'sql' = ANY (tags);                -- membership, no GIN support
SELECT * FROM posts WHERE tags @> ARRAY['sql', 'postgres'];  -- contains all, GIN support
SELECT * FROM posts WHERE tags && ARRAY['index', 'mvcc'];    -- overlaps (shares any element)
SELECT id, unnest(tags) AS tag FROM posts;                   -- one row per element

UPDATE posts SET tags = array_append(tags, 'new') WHERE id = 1;
UPDATE posts SET tags = array_remove(tags, 'sql') WHERE id = 1;

CREATE INDEX posts_tags_gin ON posts USING gin (tags);       -- speeds @>, &&, <@, =
```

Arrays suit small, fixed-purpose lists that are read and written together. If you need foreign keys, per-element updates or heavy joins, use a child table.

### 7. What are range types and exclusion constraints?

**Answer:**
Range types store an interval in one value: `int4range`, `int8range`, `numrange`, `daterange`, `tsrange`, `tstzrange`. PostgreSQL 14 added multirange types (`datemultirange` and so on). Bounds are written `[` (inclusive) and `)` (exclusive). Discrete ranges such as `daterange` are normalized to `[)`.

```sql
SELECT '[2026-01-01, 2026-01-05]'::daterange;           -- [2026-01-01,2026-01-06)
SELECT daterange('2026-01-01', '2026-01-05') @> DATE '2026-01-02';  -- true
SELECT '[1,5)'::int4range && '[4,9)'::int4range;        -- true (overlap)
SELECT '[1,5)'::int4range -|- '[5,9)'::int4range;       -- true (adjacent)
SELECT lower('[1,5)'::int4range), upper('[1,5)'::int4range);  -- 1, 5
```

An exclusion constraint prevents overlapping rows, which a plain unique constraint cannot express. It needs a GiST index, and `btree_gist` for the `=` on scalar columns.

```sql
CREATE EXTENSION IF NOT EXISTS btree_gist;

CREATE TABLE reservations (
    room_id int NOT NULL,
    during  tstzrange NOT NULL,
    EXCLUDE USING gist (room_id WITH =, during WITH &&)
);
-- A second booking for the same room with an overlapping period fails.
```

PostgreSQL 18 adds temporal constraints (`PRIMARY KEY ... WITHOUT OVERLAPS` and `FOREIGN KEY ... PERIOD`) for the same use case.

### 8. How do unique constraints treat NULL, and what is UNIQUE NULLS NOT DISTINCT?

**Answer:**
By default, `NULL` values are considered distinct, so a unique constraint allows any number of rows with `NULL`. PostgreSQL 15 added `NULLS NOT DISTINCT` to treat `NULL`s as equal.

```sql
CREATE TABLE members (email text UNIQUE);
INSERT INTO members VALUES (NULL), (NULL);   -- both succeed

CREATE TABLE members2 (email text UNIQUE NULLS NOT DISTINCT);
INSERT INTO members2 VALUES (NULL), (NULL);  -- second insert fails
```

A primary key implies `NOT NULL`. A unique constraint is backed by a unique index. The constraint form can be deferrable and referenced by foreign keys. Partial or expression uniqueness needs `CREATE UNIQUE INDEX`:

```sql
CREATE UNIQUE INDEX users_email_active_uq ON users (lower(email)) WHERE deleted_at IS NULL;
```

Before PostgreSQL 15 the usual workaround was a partial unique index on `(col) WHERE col IS NULL` plus the normal one.

### 9. What are generated columns?

**Answer:**
A generated column is computed from other columns of the same row.

- `STORED` (PostgreSQL 12+): computed on write and stored on disk. It can be indexed.
- `VIRTUAL` (PostgreSQL 18): computed on read and uses no storage. In PostgreSQL 18 `VIRTUAL` is the default when no keyword is given, and virtual columns cannot be indexed.

```sql
CREATE TABLE items (
    price     numeric(10, 2) NOT NULL,
    qty       int NOT NULL,
    total     numeric(12, 2) GENERATED ALWAYS AS (price * qty) STORED,
    total_v   numeric(12, 2) GENERATED ALWAYS AS (price * qty) VIRTUAL  -- PG 18+
);
```

The expression must be immutable. You cannot write to a generated column. Generated `tsvector` columns are a common use (question 25). Do not confuse them with identity columns (question 5).

### 10. How do you write an upsert, and what does MERGE add?

**Answer:**
The general upsert pattern and its MySQL and SQL Server equivalents are in [SQL question 25](../sql/README.md#25-how-do-you-insert-a-row-or-update-it-if-it-already-exists-upsert). In PostgreSQL, `INSERT ... ON CONFLICT` (9.5+) is atomic and safe under concurrency.

```sql
INSERT INTO counters (key, hits) VALUES ('home', 1)
ON CONFLICT (key) DO UPDATE SET hits = counters.hits + EXCLUDED.hits
RETURNING *;

INSERT INTO users (email) VALUES ('a@example.com') ON CONFLICT DO NOTHING;
```

`MERGE` (PostgreSQL 15) is the SQL-standard statement for conditional insert, update and delete from a source.

```sql
MERGE INTO inventory AS i
USING incoming AS s ON i.sku = s.sku
WHEN MATCHED AND s.qty = 0 THEN DELETE
WHEN MATCHED THEN UPDATE SET qty = i.qty + s.qty
WHEN NOT MATCHED THEN INSERT (sku, qty) VALUES (s.sku, s.qty);
```

Version notes: PostgreSQL 17 added `RETURNING` with `merge_action()`, `WHEN NOT MATCHED BY SOURCE`, and `MERGE` on updatable views. PostgreSQL 18 added `OLD` and `NEW` in `RETURNING` for `INSERT`, `UPDATE`, `DELETE` and `MERGE`.

Caution: under concurrency `MERGE` can fail with a unique violation when another session inserts the same key between its match check and its insert. For high-contention single-row upserts, `ON CONFLICT` is the safer tool.

### 11. Which index types does PostgreSQL support and when do you use each?

**Answer:**

| Type | Best for | Operators / notes |
|------|----------|-------------------|
| B-tree (default) | Equality, ranges, sorting, `LIKE 'abc%'` (with right opclass) | `< <= = >= >`, `BETWEEN`, `IN`, `IS NULL`, `ORDER BY` |
| Hash | Equality only | WAL-logged since PG 10. Rarely better than B-tree |
| GIN | Many values per row: arrays, `jsonb`, `tsvector`, trigrams | `@> <@ && ? @@`. Slower writes, uses a pending list (`fastupdate`) |
| GiST | Geometry, ranges, nearest-neighbor, exclusion constraints, full-text | Lossy, supports `<->` ordering |
| SP-GiST | Non-balanced structures: quadtrees, tries, IP prefixes | |
| BRIN | Huge tables whose values correlate with physical order (append-only timestamps) | Tiny index, coarse filtering |

```sql
CREATE INDEX ON users (email);                                   -- B-tree
CREATE INDEX ON posts USING gin (tags);                          -- arrays
CREATE INDEX ON events USING brin (created_at) WITH (pages_per_range = 64);
CREATE INDEX ON places USING gist (location);
CREATE INDEX ON users USING gin (name gin_trgm_ops);             -- LIKE '%abc%' (pg_trgm)
CREATE INDEX ON users (name text_pattern_ops);                   -- LIKE 'abc%' in non-C collation
```

Rules of thumb:

- A B-tree cannot serve `@>` or `LIKE '%x%'`; use GIN with the matching operator class.
- BRIN only helps when the column correlates with physical row order (`pg_stats.correlation` close to 1 or -1).
- Every index slows writes and takes space. Drop unused ones (`pg_stat_user_indexes.idx_scan = 0` over a representative period).
- PostgreSQL 13 added B-tree deduplication, which shrinks indexes with many duplicate keys. PostgreSQL 18 added B-tree skip scan, which lets a multicolumn index help when the leading column has few distinct values and is not in the `WHERE` clause.

### 12. What are composite, partial, expression and covering indexes?

**Answer:**

**Composite.** Column order matters. The index is most useful for conditions on a leftmost prefix, with equality columns first and the range or sort column last.

```sql
CREATE INDEX orders_cust_date_idx ON orders (customer_id, created_at DESC);
-- Good: WHERE customer_id = 7 ORDER BY created_at DESC LIMIT 10
-- Poor (before PG 18 skip scan): WHERE created_at > ... alone
```

**Partial.** Indexes only rows matching a predicate. Smaller and cheaper to maintain. The query's `WHERE` must imply the predicate.

```sql
CREATE INDEX orders_open_idx ON orders (created_at) WHERE status = 'open';
CREATE UNIQUE INDEX one_primary_email ON user_emails (user_id) WHERE is_primary;
```

**Expression.** Indexes a computed value. The query must use the same expression.

```sql
CREATE INDEX users_lower_email_idx ON users (lower(email));
SELECT * FROM users WHERE lower(email) = 'john@example.com';
```

**Covering (`INCLUDE`, PostgreSQL 11+).** Adds non-key columns to the index so the query can use an index-only scan.

```sql
CREATE INDEX orders_cust_inc_idx ON orders (customer_id) INCLUDE (total);
SELECT customer_id, total FROM orders WHERE customer_id = 7;  -- Index Only Scan
```

An index-only scan still checks the visibility map. If the table has many pages not marked all-visible (stale vacuum), `EXPLAIN` shows high `Heap Fetches`. Included columns are not searchable keys.

---

## Intermediate

### 13. What is MVCC and how does PostgreSQL store row versions?

**Answer:**
Multi-Version Concurrency Control lets each transaction work on a snapshot of the data. An `UPDATE` does not change a row in place. It writes a new row version (tuple) in the same heap and marks the old one as expired. A `DELETE` only marks the tuple as expired.

- Every tuple header has `xmin` (the transaction that created it) and `xmax` (the transaction that deleted or locked it, or 0).
- A snapshot decides visibility by comparing these IDs with the set of transactions that were committed when the snapshot was taken.
- Expired tuples that no snapshot can see anymore are dead. `VACUUM` reclaims them (questions 17 and 18).
- Because of this design, `UPDATE`-heavy tables bloat, and long-running transactions hold back cleanup.
- Heap-only tuple (HOT) updates avoid touching indexes when no indexed column changes and the new version fits on the same page. Lower `fillfactor` (for example 80-90) leaves room for HOT updates.

```sql
SELECT xmin, xmax, ctid, * FROM users WHERE id = 1;

-- Session A                          -- Session B
BEGIN ISOLATION LEVEL REPEATABLE READ;
SELECT balance FROM accounts WHERE id = 1;   -- 1000
                                       UPDATE accounts SET balance = 2000 WHERE id = 1;  -- autocommit
SELECT balance FROM accounts WHERE id = 1;   -- still 1000 (same snapshot)
COMMIT;
SELECT balance FROM accounts WHERE id = 1;   -- 2000
```

Readers never take row locks and never block writers. Writers block only other writers of the same row.

### 14. What are the transaction isolation levels and what is SSI?

**Answer:**
For the anomalies themselves (dirty read, non-repeatable read, phantom, lost update, write skew), see [SQL question 31](../sql/README.md#31-what-are-the-isolation-levels-and-which-anomalies-does-each-allow). PostgreSQL implements three distinct levels. `READ UNCOMMITTED` is accepted but behaves as `READ COMMITTED`.

| Level | Snapshot | Dirty read | Non-repeatable read | Phantom read | Write skew |
|-------|----------|------------|---------------------|--------------|-----------|
| READ COMMITTED (default) | Per statement | No | Possible | Possible | Possible |
| REPEATABLE READ | Per transaction | No | No | No (stronger than the SQL standard) | Possible |
| SERIALIZABLE | Per transaction plus SSI checks | No | No | No | No |

- **READ COMMITTED:** each statement sees data committed before it began. If a concurrent transaction updated a row you are updating, PostgreSQL waits, then re-evaluates the `WHERE` clause on the new row version.
- **REPEATABLE READ:** one snapshot for the whole transaction. Updating a row changed by a concurrent committed transaction fails with `ERROR: could not serialize access due to concurrent update` (SQLSTATE `40001`). The application must retry.
- **SERIALIZABLE:** uses Serializable Snapshot Isolation (SSI). It tracks read-write dependencies with predicate locks (`SIReadLock` in `pg_locks`, no blocking) and aborts a transaction that would create a dependency cycle. Any transaction can fail with `40001` or `40P01`, so every transaction must be retryable.

Write skew example (two on-call doctors each go off call):

```sql
-- Both sessions: BEGIN ISOLATION LEVEL REPEATABLE READ;
SELECT count(*) FROM doctors WHERE on_call;          -- both see 2
UPDATE doctors SET on_call = false WHERE name = :me; -- different rows, no conflict
COMMIT;                                              -- both commit: zero on call
-- Under SERIALIZABLE one of the two commits fails with 40001.
```

Alternatives to SERIALIZABLE: `SELECT ... FOR UPDATE` on the rows you depend on, or an explicit constraint. Set the level with `BEGIN ISOLATION LEVEL SERIALIZABLE;` or `default_transaction_isolation`. Use short transactions and read-only `DEFERRABLE` transactions for reports.

### 15. Which lock modes exist and how do you diagnose blocking?

**Answer:**
**Table-level modes** (weakest to strongest) and typical commands:

| Mode | Taken by |
|------|----------|
| ACCESS SHARE | `SELECT` |
| ROW SHARE | `SELECT ... FOR UPDATE/SHARE` |
| ROW EXCLUSIVE | `INSERT`, `UPDATE`, `DELETE`, `MERGE` |
| SHARE UPDATE EXCLUSIVE | `VACUUM` (not FULL), `ANALYZE`, `CREATE INDEX CONCURRENTLY`, some `ALTER TABLE` |
| SHARE | `CREATE INDEX` (not concurrent) |
| SHARE ROW EXCLUSIVE | `CREATE TRIGGER`, some `ALTER TABLE` |
| EXCLUSIVE | `REFRESH MATERIALIZED VIEW CONCURRENTLY` |
| ACCESS EXCLUSIVE | `DROP TABLE`, `TRUNCATE`, `VACUUM FULL`, `REINDEX`, most `ALTER TABLE` |

`ACCESS EXCLUSIVE` conflicts with everything, including plain `SELECT`. Locks queue in order, so a waiting `ACCESS EXCLUSIVE` request also blocks every later `SELECT` on that table. This is why a "quick" `ALTER TABLE` behind a long transaction can stall an entire application (see question 22).

**Row-level modes:** `FOR UPDATE`, `FOR NO KEY UPDATE`, `FOR SHARE`, `FOR KEY SHARE`. Foreign key checks use `FOR KEY SHARE`, which is why `FOR NO KEY UPDATE` (taken by ordinary updates that do not touch keys) does not block them.

For the `FOR UPDATE SKIP LOCKED` job-queue pattern, see [SQL question 32](../sql/README.md#32-what-are-pessimistic-and-optimistic-locking).

Diagnose blocking with `pg_blocking_pids()`:

```sql
SELECT a.pid, a.state, a.wait_event_type, a.wait_event,
       pg_blocking_pids(a.pid) AS blocked_by,
       now() - a.xact_start AS xact_age,
       left(a.query, 80) AS query
FROM pg_stat_activity a
WHERE cardinality(pg_blocking_pids(a.pid)) > 0;

SELECT locktype, relation::regclass, mode, granted, pid
FROM pg_locks WHERE NOT granted;
```

Useful settings: `lock_timeout`, `statement_timeout`, `idle_in_transaction_session_timeout`, `log_lock_waits = on`. Application-level locks use advisory locks (`pg_advisory_xact_lock(key)`).

### 16. What causes deadlocks and how do you prevent them?

**Answer:**
The cause, a worked example and the general prevention rules (consistent lock order, short transactions, retry) are in [SQL question 33](../sql/README.md#33-what-is-a-deadlock-and-how-do-you-prevent-it). PostgreSQL specifics:

- It detects the cycle after `deadlock_timeout` (default 1 second) and aborts one transaction with `ERROR: deadlock detected` (SQLSTATE `40P01`).
- Retry on `40P01` and on `40001` (serialization failure) in the application.
- Enable `log_lock_waits` to see the participants.
- Index foreign key columns. Missing indexes make cascades scan and lock more rows.
- Lock rows in a consistent order, for example `SELECT ... FOR UPDATE` with `ORDER BY id` first, and take the strongest lock you need up front.

### 17. What are VACUUM and autovacuum, and how do you tune them?

**Answer:**
`VACUUM` removes dead tuples so the space can be reused, updates the free space map and visibility map (needed for index-only scans), freezes old transaction IDs, and can update statistics (`VACUUM ANALYZE`).

- Plain `VACUUM` runs concurrently with reads and writes (it takes `SHARE UPDATE EXCLUSIVE`). It makes space reusable inside the table. It returns space to the OS only when the empty pages are at the end of the file.
- `VACUUM FULL` rewrites the table into a new file, takes `ACCESS EXCLUSIVE` and needs extra disk space. Avoid it on busy tables.
- Autovacuum runs these in the background. A table is vacuumed when dead tuples exceed `autovacuum_vacuum_threshold + autovacuum_vacuum_scale_factor * reltuples` (defaults: 50 + 20%). Since PostgreSQL 13 there is also an insert-based trigger (`autovacuum_vacuum_insert_threshold`) so append-only tables get frozen and marked all-visible.

The 20% default is too lazy for big tables. Tune per table:

```sql
ALTER TABLE events SET (
    autovacuum_vacuum_scale_factor = 0.02,
    autovacuum_vacuum_insert_scale_factor = 0.02,
    autovacuum_analyze_scale_factor = 0.02
);
```

Cluster-level knobs: `autovacuum_max_workers`, `autovacuum_vacuum_cost_limit` (raise it if vacuum falls behind), `maintenance_work_mem` or `autovacuum_work_mem`. PostgreSQL 17 reduced vacuum memory use with a new dead-tuple store, and PostgreSQL 18 added more vacuum timing columns in `pg_stat_all_tables`.

Monitor (note the column names: `relname`, not `tablename`):

```sql
SELECT relname, n_live_tup, n_dead_tup,
       round(100.0 * n_dead_tup / NULLIF(n_live_tup + n_dead_tup, 0), 1) AS dead_pct,
       last_autovacuum, last_autoanalyze
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC LIMIT 10;

SELECT * FROM pg_stat_progress_vacuum;
```

Vacuum cannot remove tuples still visible to some snapshot. Typical blockers: long-running or `idle in transaction` sessions, abandoned replication slots, lagging standbys with `hot_standby_feedback`, and prepared transactions. Find them in `pg_stat_activity` (`backend_xmin`), `pg_replication_slots` and `pg_prepared_xacts`.

### 18. What is table bloat and how do you fix it?

**Answer:**
Bloat is space occupied by dead tuples or free space that is not reused, in tables or indexes. It increases I/O, cache pressure and backup size.

Causes: heavy `UPDATE` and `DELETE` workloads, autovacuum that cannot keep up, and long transactions that hold back cleanup.

Measure it. `n_dead_tup` is only an estimate. For accurate numbers use the `pgstattuple` extension:

```sql
CREATE EXTENSION IF NOT EXISTS pgstattuple;
SELECT table_len, dead_tuple_percent, free_percent FROM pgstattuple('orders');
SELECT avg_leaf_density, leaf_fragmentation FROM pgstatindex('orders_pkey');
```

Fixes, from least to most disruptive:

1. Make autovacuum more aggressive and remove blockers (long transactions, stale slots).
2. Rebuild indexes online: `REINDEX INDEX CONCURRENTLY orders_pkey;` (PostgreSQL 12+).
3. Rewrite the table online with the `pg_repack` extension. PostgreSQL 19 adds a built-in `REPACK` command with a `CONCURRENTLY` option.
4. `VACUUM FULL` or `CLUSTER`, which take `ACCESS EXCLUSIVE` and block all access.
5. Prevent it: lower `fillfactor` for update-heavy tables, avoid updating unchanged values, avoid indexes on frequently updated columns (this preserves HOT updates), and partition time-based data so old partitions can be dropped instead of deleted.

### 19. What is transaction ID wraparound?

**Answer:**
Transaction IDs are 32-bit and compared modulo 2^32, so only about 2 billion IDs are "in the past". If very old rows are not frozen, they would appear to be in the future and vanish. `VACUUM` prevents this by freezing old tuples.

- When a table's age reaches `autovacuum_freeze_max_age` (default 200 million), autovacuum runs an anti-wraparound vacuum even if autovacuum is disabled.
- If the age gets close to the limit, PostgreSQL warns, then stops accepting new write transactions until a vacuum finishes.
- Multixact IDs have a similar limit.

Monitor it:

```sql
SELECT datname, age(datfrozenxid) AS xid_age FROM pg_database ORDER BY xid_age DESC;

SELECT c.oid::regclass AS tbl, age(c.relfrozenxid) AS xid_age
FROM pg_class c WHERE c.relkind IN ('r', 'm', 't')
ORDER BY xid_age DESC LIMIT 10;
```

Alert well before 1 billion. Causes of trouble are the same as for bloat: long transactions, stuck replication slots, prepared transactions, and autovacuum workers that are throttled or blocked. Never disable autovacuum globally.

### 20. How do you read EXPLAIN (ANALYZE, BUFFERS)?

**Answer:**
For reading plans in general, see [SQL question 28](../sql/README.md#28-how-do-you-read-an-execution-plan). `EXPLAIN` shows the plan and estimated costs without running the query. `EXPLAIN ANALYZE` executes it and adds actual times and row counts, so wrap data-changing statements in a transaction you roll back. `BUFFERS` shows page hits and reads. PostgreSQL 18 includes buffer statistics automatically with `ANALYZE`.

```sql
BEGIN;
EXPLAIN (ANALYZE, BUFFERS, SETTINGS)
SELECT o.id, c.name
FROM orders o JOIN customers c ON c.id = o.customer_id
WHERE o.created_at >= now() - interval '7 days';
ROLLBACK;
```

Illustrative output:

```text
Hash Join  (cost=12.50..250.10 rows=900 width=40) (actual time=0.35..4.20 rows=870 loops=1)
  Hash Cond: (o.customer_id = c.id)
  Buffers: shared hit=310 read=12
  ->  Index Scan using orders_created_at_idx on orders o  (cost=0.43..220.00 rows=900 width=16)
                                                          (actual time=0.03..2.90 rows=870 loops=1)
        Index Cond: (created_at >= (now() - '7 days'::interval))
  ->  Hash  (cost=8.00..8.00 rows=300 width=28) (actual time=0.20..0.20 rows=300 loops=1)
        ->  Seq Scan on customers c  (cost=0.00..8.00 rows=300 width=28) (actual time=0.01..0.09 rows=300 loops=1)
Planning Time: 0.30 ms
Execution Time: 4.50 ms
```

What to look at:

- **Estimated vs actual rows.** A large mismatch (10x or more) is the root cause of most bad plans. Fix with `ANALYZE`, better statistics or extended statistics (question 41).
- **Actual time and `loops`.** Per-node time is per loop, so multiply by `loops`.
- **Scan types:** Seq Scan, Index Scan, Index Only Scan (`Heap Fetches` should be low), Bitmap Heap Scan (many matching rows).
- **Join types:** Nested Loop (few outer rows, indexed inner), Hash Join (large unsorted inputs), Merge Join (sorted inputs).
- **Sorts and hashes spilling to disk:** `Sort Method: external merge Disk: ...` or `Batches > 1` mean `work_mem` is too small for that node.
- **`Rows Removed by Filter`** large relative to rows returned suggests a missing or unsuitable index.
- **Buffers:** `shared read` is disk or OS cache, `shared hit` is shared buffers.

Tips: use `auto_explain` to capture plans of slow production queries, `pg_stat_statements` to find them, and `SET enable_seqscan = off` only to test a hypothesis, never as a fix. Since PostgreSQL 13 incremental sort uses an existing partial ordering (`Incremental Sort` node), which helps `ORDER BY a, b` when an index covers `a`.

### 21. What are the common performance pitfalls?

**Answer:**

- **Missing indexes on foreign keys.** PostgreSQL does not create them. Joins and cascading deletes on the child table scan the full table.
- **Functions on indexed columns.** `WHERE date_trunc('day', created_at) = ...` cannot use a plain index. Use a range predicate or an expression index.

```sql
-- Bad
SELECT * FROM users WHERE extract(year FROM created_at) = 2026;
-- Good
SELECT * FROM users WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01';
```

- **Implicit casts and type mismatches** (comparing `text` column with a `numeric` parameter, or `varchar` with `bigint`) disable index use.
- **`NOT IN` with a nullable subquery.** If the subquery returns a `NULL`, the result is empty. Use `NOT EXISTS`.
- **`OFFSET` pagination.** `OFFSET 100000` reads and discards rows. Use keyset pagination:

```sql
SELECT * FROM posts WHERE (created_at, id) < ($1, $2)
ORDER BY created_at DESC, id DESC LIMIT 20;
```

- **`SELECT *`** prevents index-only scans and moves unneeded data (especially TOASTed columns).
- **N+1 queries** from ORMs. Batch with `WHERE id = ANY($1)` or joins.
- **`count(*)` on big tables** is a full scan under MVCC. Use estimates (`pg_class.reltuples`) or a maintained counter when exactness is not needed.
- **Too many connections** and long idle-in-transaction sessions. Use a pooler (question 33).
- **Stale statistics** after bulk loads. Run `ANALYZE`.
- **`work_mem` set too high globally.** It is allocated per sort or hash node per query, so many concurrent queries multiply it.
- **Unnecessary indexes** and wide updates that defeat HOT updates.
- **Prepared statement generic plans** that are bad for skewed data. Check `plan_cache_mode`.
- Rewriting `IN (SELECT ...)` as a `JOIN` is not a general optimization. The planner already converts `IN` and `EXISTS` subqueries into semi-joins, and `DISTINCT` after a join can be slower.

### 22. How do you create indexes and change schemas without blocking writes?

**Answer:**
A plain `CREATE INDEX` takes a `SHARE` lock and blocks writes. Use the concurrent variants on live tables.

```sql
CREATE INDEX CONCURRENTLY orders_customer_idx ON orders (customer_id);
-- Cannot run inside a transaction block. Takes two table scans and waits for old transactions.
-- If it fails, an INVALID index remains. Drop it and retry:
SELECT indexrelid::regclass FROM pg_index WHERE NOT indisvalid;
DROP INDEX CONCURRENTLY orders_customer_idx;

REINDEX INDEX CONCURRENTLY orders_customer_idx;   -- PG 12+
```

Safe schema changes:

```sql
-- Always bound lock waits so a queue of blocked queries does not build up
SET lock_timeout = '3s';

-- Adding a column with a constant or non-volatile default is a metadata change (PG 11+)
ALTER TABLE orders ADD COLUMN source text DEFAULT 'web';

-- Add constraints without a long full-table lock
ALTER TABLE orders ADD CONSTRAINT orders_cust_fk
    FOREIGN KEY (customer_id) REFERENCES customers (id) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT orders_cust_fk;   -- SHARE UPDATE EXCLUSIVE only

ALTER TABLE orders ADD CONSTRAINT orders_total_ck CHECK (total >= 0) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT orders_total_ck;

-- SET NOT NULL without a long scan: validated CHECK first (PG 12+ then skips the scan)
ALTER TABLE orders ADD CONSTRAINT orders_src_nn CHECK (source IS NOT NULL) NOT VALID;
ALTER TABLE orders VALIDATE CONSTRAINT orders_src_nn;
ALTER TABLE orders ALTER COLUMN source SET NOT NULL;
ALTER TABLE orders DROP CONSTRAINT orders_src_nn;
```

Changing a column type usually rewrites the table. Use an add-column, backfill in batches, swap pattern. Backfill in small batches to avoid long locks, replication lag and bloat. PostgreSQL 18 also allows `NOT NULL` constraints to be added as `NOT VALID`.

### 23. What are CTEs and recursive queries?

**Answer:**
The basics of CTEs and recursion are in [SQL question 17](../sql/README.md#17-what-is-a-cte-and-how-do-recursive-ctes-work). A `WITH` query defines a named subquery for one statement.

```sql
WITH recent AS (
    SELECT * FROM orders WHERE order_date >= CURRENT_DATE - 30
)
SELECT customer_id, sum(amount) FROM recent GROUP BY customer_id;
```

Materialization: before PostgreSQL 12 every CTE was an optimization fence. Since PostgreSQL 12, a non-recursive, side-effect-free CTE referenced once is inlined. Control it explicitly:

```sql
WITH r AS MATERIALIZED (SELECT ...)      -- force a fence, evaluated once
WITH r AS NOT MATERIALIZED (SELECT ...)  -- force inlining
```

Recursive CTEs walk hierarchies and graphs:

```sql
WITH RECURSIVE tree AS (
    SELECT id, name, parent_id, 1 AS depth, ARRAY[id] AS path
    FROM categories WHERE parent_id IS NULL
    UNION ALL
    SELECT c.id, c.name, c.parent_id, t.depth + 1, t.path || c.id
    FROM categories c JOIN tree t ON c.parent_id = t.id
)
SELECT * FROM tree ORDER BY path;
```

For graphs with cycles, PostgreSQL 14 added `SEARCH DEPTH FIRST BY id SET ordercol` and `CYCLE id SET is_cycle USING path`. Data-modifying CTEs run `INSERT`, `UPDATE` or `DELETE ... RETURNING` and feed the result to the main query:

```sql
WITH moved AS (
    DELETE FROM orders WHERE created_at < now() - interval '1 year' RETURNING *
)
INSERT INTO orders_archive SELECT * FROM moved;
```

### 24. What are window functions?

**Answer:**
The concepts (ranking functions, frames, running totals, top N per group) are in [SQL question 15](../sql/README.md#15-what-window-functions-exist-and-how-do-row_number-rank-and-dense_rank-differ) and [question 16](../sql/README.md#16-what-is-a-window-frame-how-do-you-calculate-a-running-total-or-moving-average). PostgreSQL syntax worth knowing is a named `WINDOW` clause shared by several functions:

```sql
SELECT name, department_id, salary,
       row_number() OVER w AS row_num,     -- unique 1,2,3
       rank()       OVER w AS rnk,         -- ties share rank, gaps follow: 1,1,3
       dense_rank() OVER w AS dense_rnk,   -- ties share rank, no gaps: 1,1,2
       avg(salary) OVER (PARTITION BY department_id) AS dept_avg
FROM employees
WINDOW w AS (PARTITION BY department_id ORDER BY salary DESC);
```

Gotchas:

- With `ORDER BY` and no explicit frame, the default frame is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. Peers (equal values) are included, and `last_value()` returns the current row's peer, not the partition's last value. Specify `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` for `last_value()` and `nth_value()`.
- Window functions cannot appear in `WHERE`. Wrap them in a subquery or CTE.
- `SELECT DISTINCT ON (department_id) ... ORDER BY department_id, salary DESC` is a PostgreSQL shortcut for the top row per group.

### 25. How does full-text search work?

**Answer:**
A `tsvector` holds normalized lexemes with positions. A `tsquery` is the search expression. The `@@` operator matches them, and a GIN index makes it fast.

```sql
CREATE TABLE articles (
    id      bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title   text NOT NULL,
    body    text NOT NULL,
    search  tsvector GENERATED ALWAYS AS (
        setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
        setweight(to_tsvector('english', coalesce(body,  '')), 'B')
    ) STORED
);
CREATE INDEX articles_search_idx ON articles USING gin (search);

SELECT id, title, ts_rank(search, q) AS rank
FROM articles, websearch_to_tsquery('english', 'postgres "write ahead" -mysql') AS q
WHERE search @@ q
ORDER BY rank DESC LIMIT 10;
```

Query builders:

- `to_tsquery('english', 'database & postgres')` uses operators `& | ! <->` and raises errors on bad syntax.
- `plainto_tsquery` ANDs all words.
- `phraseto_tsquery` matches an exact phrase.
- `websearch_to_tsquery` (PostgreSQL 11+) accepts search-engine style input (quotes, `or`, `-`) and does not raise syntax errors, so it is best for user input.

Always pass the text search configuration explicitly (`'english'`) so the expression is immutable and the index matches. For typo-tolerant or substring search use `pg_trgm`. For ranking quality, relevance or faceting at large scale, dedicated search engines may fit better.

### 26. How does table partitioning work?

**Answer:**
Declarative partitioning (PostgreSQL 10+) splits one logical table into physical partitions by `RANGE`, `LIST` or `HASH`. The planner prunes partitions that cannot match the query, at plan time or at execution time.

```sql
CREATE TABLE events (
    id         bigint GENERATED ALWAYS AS IDENTITY,
    created_at timestamptz NOT NULL,
    payload    jsonb,
    PRIMARY KEY (id, created_at)         -- must include the partition key
) PARTITION BY RANGE (created_at);

CREATE TABLE events_2026_12 PARTITION OF events
    FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');
CREATE TABLE events_default PARTITION OF events DEFAULT;

CREATE INDEX ON events (created_at);     -- creates matching indexes on all partitions
```

```sql
-- LIST and HASH
CREATE TABLE sales (region text NOT NULL, amount numeric) PARTITION BY LIST (region);
CREATE TABLE sales_eu PARTITION OF sales FOR VALUES IN ('DE', 'FR');

CREATE TABLE users (id bigint NOT NULL, name text) PARTITION BY HASH (id);
CREATE TABLE users_p0 PARTITION OF users FOR VALUES WITH (MODULUS 4, REMAINDER 0);
```

Maintenance and rules:

- Primary keys and unique constraints must include all partition key columns. There are no global unique indexes.
- Drop old data instantly: `ALTER TABLE events DETACH PARTITION events_2025_01 CONCURRENTLY;` (PostgreSQL 14+) then `DROP TABLE`.
- To attach an existing table without a long lock, add a matching `CHECK` constraint first, so `ATTACH PARTITION` skips the validation scan.
- Rows that match no partition fail unless a `DEFAULT` partition exists. A default partition makes attaching new partitions slower because it must be scanned.
- Create future partitions ahead of time (cron, `pg_partman`, `pg_cron`).
- List partitions with `SELECT inhrelid::regclass FROM pg_inherits WHERE inhparent = 'events'::regclass;`.
- Partitioning helps with pruning, bulk deletion, and per-partition vacuum. It does not make every query faster, and thousands of partitions increase planning time. Queries must filter on the partition key to benefit.

### 27. What are extensions and which ones matter most?

**Answer:**
Extensions package SQL objects (types, functions, operators, index methods) and sometimes shared libraries. Install with `CREATE EXTENSION`, check with `\dx`, `pg_available_extensions` and `pg_extension`, and update with `ALTER EXTENSION ... UPDATE`.

| Extension | Purpose |
|-----------|---------|
| `pg_stat_statements` | Per-query statistics. Needs `shared_preload_libraries` and a restart |
| `auto_explain` | Logs plans of slow queries |
| `pg_trgm` | Trigram similarity, fast `LIKE '%x%'` and `ILIKE` with GIN or GiST |
| `btree_gist`, `btree_gin` | Scalar types in GiST or GIN, needed for exclusion constraints |
| `pgcrypto` | Hashing, encryption, random bytes |
| `postgres_fdw` | Query other PostgreSQL servers |
| `pgstattuple`, `pg_buffercache`, `amcheck` | Bloat, cache and index corruption inspection |
| `pg_repack` | Online table and index rewrite |
| `pgaudit` | Detailed audit logging |
| `pg_cron`, `pg_partman` | Scheduling and partition management |
| `PostGIS`, `pgvector` | Geospatial data, vector similarity search |
| `hstore` | Key-value type. Usually replaced by `jsonb` in new designs |

```sql
-- postgresql.conf: shared_preload_libraries = 'pg_stat_statements'  (restart required)
CREATE EXTENSION IF NOT EXISTS pg_stat_statements;

SELECT query, calls, total_exec_time, mean_exec_time, rows
FROM pg_stat_statements
ORDER BY total_exec_time DESC LIMIT 10;
```

`uuid-ossp` is no longer needed for random UUIDs. Use the built-in `gen_random_uuid()` (PostgreSQL 13+) or `uuidv7()` (PostgreSQL 18+), which is time-ordered and friendlier to B-tree indexes. Only install extensions from trusted sources: some run with superuser privileges or load native code. Managed services allow only an approved list.

### 28. How do you monitor a PostgreSQL server?

**Answer:**

```sql
-- Active and stuck sessions
SELECT pid, usename, state, wait_event_type, wait_event,
       now() - xact_start AS xact_age, left(query, 80) AS query
FROM pg_stat_activity
WHERE state <> 'idle' ORDER BY xact_start;

-- Idle in transaction sessions hold back vacuum and keep locks
SELECT pid, now() - state_change AS idle_for FROM pg_stat_activity
WHERE state = 'idle in transaction';

-- Slowest queries by total time
SELECT query, calls, mean_exec_time FROM pg_stat_statements
ORDER BY total_exec_time DESC LIMIT 10;

-- Index usage (columns are relname and indexrelname)
SELECT relname, indexrelname, idx_scan, pg_size_pretty(pg_relation_size(indexrelid)) AS size
FROM pg_stat_user_indexes ORDER BY idx_scan LIMIT 20;

-- Sizes
SELECT pg_size_pretty(pg_database_size(current_database()));
SELECT relname, pg_size_pretty(pg_total_relation_size(oid)) AS total
FROM pg_class WHERE relkind = 'r' AND relnamespace = 'public'::regnamespace
ORDER BY pg_total_relation_size(oid) DESC LIMIT 10;

-- Cache hit ratio (should be high for OLTP)
SELECT sum(blks_hit) * 100.0 / NULLIF(sum(blks_hit + blks_read), 0) AS hit_pct FROM pg_stat_database;
```

Other sources: `pg_stat_io` (PostgreSQL 16+), `pg_stat_checkpointer` (PostgreSQL 17+; earlier versions use `pg_stat_bgwriter`), `pg_stat_replication`, `pg_stat_wal`, `pg_stat_progress_*` views, and `pg_locks`.

Logging settings: `log_min_duration_statement = 500` (ms), `log_lock_waits = on`, `log_checkpoints = on`, `log_autovacuum_min_duration = 0`, `log_temp_files = 0`, and a useful `log_line_prefix`. Collect metrics with a tool such as `postgres_exporter` with Prometheus and Grafana. Alert on replication lag, XID age, connection count, disk space, long transactions and failed backups.

### 29. Which configuration parameters matter most?

**Answer:**
Settings live in `postgresql.conf`, `postgresql.auto.conf` (written by `ALTER SYSTEM`), and can be overridden per database, role or session. Each parameter has a context (`postmaster` needs a restart, `sighup` needs a reload) shown in `pg_settings`.

| Parameter | Guidance |
|-----------|----------|
| `shared_buffers` | Start at about 25% of RAM. Restart required |
| `effective_cache_size` | Planner hint for OS plus PostgreSQL cache, about 50-75% of RAM. Allocates nothing |
| `work_mem` | Per sort or hash operation, per query node. Start at 4-64MB and raise per role or per query for reports |
| `maintenance_work_mem` | Index builds, vacuum. 256MB to 2GB |
| `max_connections` | Keep modest (100-300) and use a pooler |
| `random_page_cost` | Lower to about 1.1 on SSD (default 4.0) |
| `effective_io_concurrency` | Higher for SSD and cloud storage |
| `max_wal_size`, `checkpoint_timeout` | Raise so checkpoints are timed, not forced by WAL volume |
| `wal_compression` | Reduces WAL volume, useful with `full_page_writes` |
| `synchronous_commit` | `off` risks losing the last transactions on a crash but never corrupts data |
| `idle_in_transaction_session_timeout`, `statement_timeout`, `lock_timeout` | Guard rails |
| `password_encryption` | `scram-sha-256` (default since PostgreSQL 14) |

```sql
SHOW shared_buffers;
SELECT name, setting, unit, context, source FROM pg_settings WHERE name = 'work_mem';

ALTER SYSTEM SET max_wal_size = '8GB';
SELECT pg_reload_conf();                      -- applies sighup-context settings

ALTER ROLE reporting SET work_mem = '256MB';  -- per-role override
ALTER DATABASE mydb SET random_page_cost = 1.1;
```

PostgreSQL 18 adds the `io_method` setting (`worker` default, `io_uring`, `sync`) for asynchronous I/O. PostgreSQL 19 turns `jit` off by default. Use `pg_settings.pending_restart` to find changes waiting for a restart. Tools such as PGTune give starting values only; measure your own workload.

### 30. How do roles and privileges work?

**Answer:**
PostgreSQL has only roles. A role with `LOGIN` acts as a user, and one without it as a group. Privileges are granted on objects, and roles inherit privileges from roles they are members of (`INHERIT` is the default).

```sql
CREATE ROLE readonly NOLOGIN;
CREATE ROLE app_user LOGIN PASSWORD 'change-me';     -- stored as a SCRAM verifier
GRANT readonly TO app_user;

GRANT CONNECT ON DATABASE mydb TO readonly;
GRANT USAGE ON SCHEMA public TO readonly;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO readonly;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT ON TABLES TO readonly;  -- future tables

REVOKE ALL ON SCHEMA public FROM PUBLIC;             -- already the default since PG 15
```

Key points:

- `GRANT ... ON ALL TABLES` affects only existing tables. Use `ALTER DEFAULT PRIVILEGES` for future ones (it applies to objects created by the role that ran it, or the role named with `FOR ROLE`).
- PostgreSQL 15 removed `CREATE` on the `public` schema from `PUBLIC`. Older databases still have it unless revoked.
- Predefined roles: `pg_read_all_data` and `pg_write_all_data` (PostgreSQL 14+), `pg_monitor`, `pg_read_all_stats`, `pg_signal_backend`. PostgreSQL 17 added the `MAINTAIN` privilege (and `pg_maintain` role) for `VACUUM`, `ANALYZE`, `REINDEX` and similar.
- Since PostgreSQL 16, `CREATEROLE` no longer allows changing arbitrary roles. It manages roles the creator was granted `ADMIN OPTION` on, and `GRANT ... WITH INHERIT/SET` options control membership behavior.
- Avoid using a superuser for applications. Give each service its own least-privilege role. Do not make application roles owners of objects.
- Use `SECURITY DEFINER` functions carefully and set `search_path` inside them.

```sql
\du                       -- psql: list roles
SELECT grantee, table_name, privilege_type
FROM information_schema.role_table_grants WHERE grantee = 'readonly';
```

### 31. How do you secure authentication and connections?

**Answer:**
Client authentication is configured in `pg_hba.conf` (first matching rule wins). Use `scram-sha-256` instead of `md5`. SCRAM has been the default for `password_encryption` since PostgreSQL 14, and `md5` password authentication is deprecated in PostgreSQL 18. After switching, existing `md5` password hashes must be reset.

```text
# TYPE    DATABASE  USER      ADDRESS         METHOD
local     all       postgres                  peer
host      all       all       127.0.0.1/32    scram-sha-256
hostssl   mydb      app_user  10.0.0.0/24     scram-sha-256
hostssl   all       all       0.0.0.0/0       cert         clientcert=verify-full
hostnossl all       all       0.0.0.0/0       reject
```

```sql
-- postgresql.conf
-- listen_addresses = 'localhost'   (expose only what you must)
-- ssl = on
-- ssl_cert_file = 'server.crt'
-- ssl_key_file  = 'server.key'
-- password_encryption = 'scram-sha-256'
SELECT pg_reload_conf();
```

Other measures:

- Clients should connect with `sslmode=verify-full`.
- PostgreSQL 18 supports OAuth 2.0 authentication for single sign-on setups.
- Put the database in a private network and restrict access with firewalls and security groups.
- Use `pgaudit` for audit trails, `log_connections` and `log_disconnections`, and keep `log_statement` aware that logging parameters can expose secrets.
- Hash application passwords in the application. `pgcrypto`'s `crypt()` works, but plaintext passwords then pass through SQL text that can appear in logs and `pg_stat_activity`. See [Security question 22](../security/README.md#22-how-do-you-store-passwords-securely).
- For SQL injection, see [SQL question 36](../sql/README.md#36-how-do-you-prevent-sql-injection).
- Encrypt at rest at the disk or cloud level. PostgreSQL has no built-in transparent data encryption.
- Keep minor versions current. Minor releases contain security and bug fixes and require no dump and restore.

### 32. What is row-level security?

**Answer:**
Row-level security (RLS) restricts which rows a role can see or modify, using policies evaluated for each row.

```sql
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices FORCE ROW LEVEL SECURITY;   -- apply to the table owner too

CREATE POLICY tenant_isolation ON invoices
    FOR ALL
    TO app_user
    USING      (tenant_id = current_setting('app.tenant_id', true)::bigint)
    WITH CHECK (tenant_id = current_setting('app.tenant_id', true)::bigint);

-- Per request. SET LOCAL lasts until the end of the transaction, which is pooler friendly.
BEGIN;
SELECT set_config('app.tenant_id', '42', true);
SELECT * FROM invoices;     -- only tenant 42
COMMIT;
```

Points to know:

- `USING` filters existing rows (reads, and the target rows of updates and deletes). `WITH CHECK` validates new or changed rows.
- Superusers and roles with `BYPASSRLS` skip RLS. Table owners skip it unless `FORCE ROW LEVEL SECURITY` is set.
- With no applicable policy, access is denied (default deny).
- Policies add predicates to every query, so index the policy columns and keep the expressions simple.
- With PgBouncer in transaction mode, use `SET LOCAL` or `set_config(..., true)` inside a transaction. A session-level `SET` leaks to the next client.
- Views run with the view owner's rights unless created with `security_invoker = true` (PostgreSQL 15+), which makes RLS apply for the caller.

### 33. Why use connection pooling and how does PgBouncer work?

**Answer:**
PostgreSQL starts one backend process per connection. Hundreds or thousands of connections waste memory, increase contention and slow down snapshots. Throughput usually peaks at a small multiple of the CPU core count, so pool application connections onto fewer server connections.

PgBouncer is a lightweight pooler with three modes:

| Mode | Server connection returned | Notes |
|------|----------------------------|-------|
| `session` | When the client disconnects | Safe, least reuse |
| `transaction` | At transaction end | Most common. Session state does not persist |
| `statement` | After each statement | No multi-statement transactions |

```ini
; pgbouncer.ini
[databases]
mydb = host=127.0.0.1 port=5432 dbname=mydb

[pgbouncer]
listen_addr = 0.0.0.0
listen_port = 6432
auth_type = scram-sha-256
auth_file = /etc/pgbouncer/userlist.txt
pool_mode = transaction
default_pool_size = 20
max_client_conn = 2000
max_prepared_statements = 100
server_reset_query_always = 0
```

Transaction mode caveats: session-level `SET`, `LISTEN/NOTIFY`, session advisory locks, `WITH HOLD` cursors and temporary tables do not work reliably across transactions. Protocol-level prepared statements are supported in transaction mode from PgBouncer 1.21 when `max_prepared_statements` is non-zero; older versions need the driver's prepared statements disabled. Alternatives are Pgpool-II, Odyssey, PgCat and the poolers built into cloud proxies. Application-side pools (HikariCP, `pg-pool`) are useful but do not replace a server-side pooler when many app instances connect. Pool size per server: `default_pool_size` multiplied by databases and users must stay below `max_connections`.

### 34. How do you back up PostgreSQL?

**Answer:**
There are two families of backups.

**Logical (`pg_dump`):** exports SQL or an archive of one database using a consistent snapshot. It is portable across versions and platforms and allows selective restore, but it is slow to restore on large databases and gives no point-in-time recovery.

```bash
pg_dump -Fc -d mydb -f mydb.dump               # custom format, compressed
pg_dump -Fd -j 4 -d mydb -f mydb_dir           # directory format, parallel dump
pg_dump -d mydb -t public.users --schema-only  # selected table, structure only
pg_dumpall --globals-only > globals.sql        # roles and tablespaces (pg_dump skips them)

pg_restore -d mydb_new --clean --if-exists -j 4 mydb.dump
```

**Physical (base backup plus WAL):** copies the data directory and archives WAL. It is fast to restore at any size and enables point-in-time recovery (question 36).

```bash
pg_basebackup -h primary -U replicator -D /backup/base -Ft -z -X stream -P
```

PostgreSQL 17 added incremental base backups: `pg_basebackup --incremental=<previous backup_manifest>` and `pg_combinebackup` to reconstruct a full backup (requires `summarize_wal = on`).

Practices:

- Use a backup tool in production: pgBackRest, Barman or WAL-G (full, differential, incremental, parallel, compression, retention, encryption).
- Follow 3-2-1: three copies, two media, one off-site. Encrypt backups.
- Test restores regularly and measure recovery time. A backup that has never been restored is unverified.
- Replication is not a backup. A bad `DELETE` replicates immediately.
- Monitor `archive_command` failures (`pg_stat_archiver`) because a failing archive fills `pg_wal`.
- Do not copy the data directory with a file copy while the server runs unless you use the low-level backup API correctly.

---

## Advanced

### 35. What is WAL and what do checkpoints do?

**Answer:**
Write-Ahead Logging means every change is recorded in the WAL (under `pg_wal/`) and flushed to durable storage before the transaction is reported committed. Data file pages are written later in the background.

1. A change modifies a page in shared buffers and writes a WAL record.
2. At `COMMIT`, the WAL is flushed (`fsync`) up to the commit record. This is what makes the commit durable.
3. The background writer and the checkpointer write dirty pages to data files later.
4. After a crash, PostgreSQL replays WAL from the last checkpoint's redo point.

**Checkpoints** flush all dirty buffers and record a point from which recovery can start. They happen every `checkpoint_timeout` (default 5 minutes) or when WAL reaches `max_wal_size` (default 1GB), and spread their writes over `checkpoint_completion_target` (default 0.9) of the interval. Very frequent checkpoints cause I/O spikes and more full-page writes; very infrequent ones lengthen crash recovery.

`full_page_writes` (default on) writes a whole page to WAL the first time it changes after a checkpoint, which protects against torn pages. `wal_compression` reduces its size.

**`wal_level`:** `minimal` (crash recovery only), `replica` (default, archiving and physical replication), `logical` (adds information for logical decoding).

**`synchronous_commit`:** `on` waits for local WAL flush; `off` returns before flushing, so a crash can lose recent commits but not corrupt the database; `remote_write`, `remote_apply` involve synchronous standbys.

```sql
SHOW wal_level;
SELECT pg_current_wal_lsn();
SELECT pg_size_pretty(pg_wal_lsn_diff(pg_current_wal_lsn(), '0/3000000'));  -- bytes since an LSN

SELECT * FROM pg_stat_wal;
SELECT num_timed, num_requested FROM pg_stat_checkpointer;  -- PG 17+. Use pg_stat_bgwriter before
```

If `num_requested` grows faster than `num_timed`, increase `max_wal_size`. Unexpected `pg_wal` growth is usually caused by a failing `archive_command`, an inactive replication slot, or a very large `wal_keep_size`. Limit slot retention with `max_slot_wal_keep_size`. Data checksums detect page corruption. They are enabled by default for new clusters in PostgreSQL 18 (`initdb --no-data-checksums` opts out).

### 36. How does point-in-time recovery work?

**Answer:**
PITR restores a base backup, then replays archived WAL up to a chosen target (a time, LSN, transaction ID, or named restore point). It recovers from logical mistakes such as `DROP TABLE` or a bad `UPDATE`.

Requirements: a base backup plus a continuous WAL archive.

```conf
# On the live server (postgresql.conf)
wal_level = replica
archive_mode = on
archive_command = 'test ! -f /archive/%f && cp %p /archive/%f'   # or pgbackrest/wal-g
```

Recovery steps:

```bash
# 1. Stop the server and restore the base backup into an empty data directory
# 2. Configure recovery in postgresql.conf (or postgresql.auto.conf)
#      restore_command = 'cp /archive/%f %p'
#      recovery_target_time = '2026-12-01 12:00:00+00'
#      recovery_target_action = 'promote'     # or pause to inspect first
# 3. Create the signal file (recovery.conf was removed in PostgreSQL 12)
touch /var/lib/postgresql/data/recovery.signal
# 4. Start PostgreSQL, wait until recovery ends, then verify the data
```

Notes:

- Create a restore point before risky changes: `SELECT pg_create_restore_point('before_migration');`.
- After recovery ends and the server is promoted, it starts a new timeline.
- `pg_stat_archiver` shows archive failures. Test recovery regularly.
- `archive_command` must return non-zero on failure and must not overwrite existing files. Tools such as pgBackRest and WAL-G handle this correctly. `archive_library` (PostgreSQL 15+) allows archiving through a loadable module.

### 37. How does streaming replication work?

**Answer:**
A standby connects to the primary using the replication protocol, receives WAL as it is generated and replays it. The standby is a byte-for-byte physical copy of the whole cluster. With `hot_standby = on` (default) it serves read-only queries.

```conf
# wal_level = replica and max_wal_senders = 10 are already the defaults on the primary.
# Standby (written for you by pg_basebackup -R plus -S):
# primary_conninfo = 'host=primary user=replicator ...'
# primary_slot_name = 'standby1_slot'
```

```sql
-- On the primary
CREATE ROLE replicator WITH REPLICATION LOGIN PASSWORD 'change-me';
SELECT pg_create_physical_replication_slot('standby1_slot');
-- pg_hba.conf: hostssl replication replicator 10.0.0.0/24 scram-sha-256
```

```bash
# On the standby: -R writes standby.signal and primary_conninfo for you
pg_basebackup -h primary -U replicator -D /var/lib/postgresql/data -X stream -R -S standby1_slot -P

pg_ctl promote -D /var/lib/postgresql/data       # or SELECT pg_promote();
```

Concepts:

- **Asynchronous (default):** commit does not wait for the standby, so a failover can lose recent transactions.
- **Synchronous:** `synchronous_standby_names = 'FIRST 1 (s1, s2)'` or `ANY 1 (...)`. `synchronous_commit = remote_apply` makes reads on the standby see committed data ("read your writes"). A single synchronous standby that goes down blocks commits, so use quorum (`ANY`).
- **Replication slots** keep WAL the standby still needs. An abandoned slot makes the primary run out of disk, so set `max_slot_wal_keep_size` and monitor.
- **Standby query conflicts:** vacuum on the primary can remove rows a standby query needs, which cancels the query (`max_standby_streaming_delay`). `hot_standby_feedback = on` avoids it but can cause bloat on the primary.
- **Cascading replication** is supported. Use `pg_rewind` to re-attach an old primary as a standby after failover.

Monitor on the primary (a standby cannot call `pg_current_wal_lsn()`):

```sql
SELECT application_name, state, sync_state,
       pg_wal_lsn_diff(sent_lsn, replay_lsn) AS replay_lag_bytes,
       write_lag, flush_lag, replay_lag
FROM pg_stat_replication;

-- On a standby
SELECT pg_is_in_recovery(), pg_last_wal_replay_lsn(), now() - pg_last_xact_replay_timestamp() AS replay_delay;
```

### 38. What is logical replication and how does it differ from streaming replication?

**Answer:**
Logical replication (PostgreSQL 10+) decodes WAL into row changes and replays `INSERT`, `UPDATE`, `DELETE` and `TRUNCATE` on subscribers using a publish/subscribe model. Subscribers are normal read-write databases.

| | Streaming (physical) | Logical |
|--|----------------------|---------|
| Unit | Whole cluster, byte for byte | Selected tables |
| Versions | Same major version | Can differ (useful for upgrades) |
| Standby writable | No | Yes (other tables or the same tables) |
| Schema changes | Automatic | Not replicated, apply manually first |
| `wal_level` | `replica` | `logical` |

```sql
-- Publisher (wal_level = logical, restart required)
CREATE PUBLICATION pub_orders FOR TABLE orders, customers;
CREATE PUBLICATION pub_eu FOR TABLE orders WHERE (region = 'EU');   -- row filter, PG 15+
CREATE PUBLICATION pub_cols FOR TABLE customers (id, name);         -- column list, PG 15+
CREATE PUBLICATION pub_schema FOR TABLES IN SCHEMA sales;           -- PG 15+

-- Subscriber (tables must already exist with compatible definitions)
CREATE SUBSCRIPTION sub_orders
    CONNECTION 'host=primary dbname=mydb user=replicator password=change-me sslmode=require'
    PUBLICATION pub_orders;

SELECT * FROM pg_stat_subscription;
SELECT * FROM pg_replication_slots;     -- on the publisher
```

Limitations and rules:

- DDL is not replicated. Apply schema changes on the subscriber first for additive changes.
- Sequence values and large objects are not replicated. Reset sequences on the subscriber at cutover. Check the release notes of your version for sequence synchronization support.
- `UPDATE` and `DELETE` need a replica identity: the primary key by default, otherwise `ALTER TABLE t REPLICA IDENTITY USING INDEX ...` or `FULL`.
- Conflicts (for example a unique violation on the subscriber) stop the apply worker until fixed. Monitor the subscription.
- The publisher slot retains WAL while the subscriber is down.
- Bidirectional replication is possible only with care (`origin = none`, PostgreSQL 16+) and without automatic conflict resolution.

Version improvements: PostgreSQL 16 allows logical decoding on a standby, parallel apply of large transactions, and subscriptions created by non-superusers with `pg_create_subscription`. PostgreSQL 17 added failover of logical slots to standbys, `pg_createsubscriber` (convert a physical standby to a logical subscriber) and preservation of logical slots and subscriptions across `pg_upgrade`.

### 39. How do you achieve high availability and failover?

**Answer:**
PostgreSQL provides the replication primitives, not automatic failover. High availability needs an orchestrator that detects failure, promotes one standby and redirects clients, while preventing split-brain (two primaries).

- **Patroni** (with etcd, Consul or ZooKeeper as the consensus store) is the most widely used. It manages promotion, fencing and configuration, and exposes a REST health check.
- **repmgr** and **pg_auto_failover** are alternatives. Managed services (RDS, Cloud SQL, Azure) provide failover as a feature.
- **Client routing:** HAProxy or a VIP using the Patroni REST API, PgBouncer reconfiguration, or `libpq` multi-host connection strings.

```text
postgresql://db1,db2,db3/mydb?target_session_attrs=read-write&sslmode=verify-full
```

Design points:

- Use quorum-based synchronous replication (`ANY 1 (...)`) if no data loss is acceptable (RPO 0). Otherwise accept the loss window of asynchronous replication.
- Always fence the old primary, then use `pg_rewind` to bring it back as a standby.
- Keep WAL archiving and backups independent of the HA cluster.
- Practice failovers. Measure RTO and RPO.
- Use read replicas for read scaling, accounting for replication lag (read-your-writes needs routing to the primary or `remote_apply`). PostgreSQL 19 adds `WAIT FOR LSN` to support read-your-writes on standbys.
- PostgreSQL has no built-in multi-writer clustering. Sharding needs Citus, application-level sharding or a different database.

### 40. How does parallel query work?

**Answer:**
A leader process starts background workers that each scan part of the data (parallel sequential scan, parallel index and bitmap scans, parallel hash join, parallel aggregate, parallel `Append` over partitions). A `Gather` or `Gather Merge` node collects the results.

```sql
SET max_parallel_workers_per_gather = 4;
EXPLAIN (ANALYZE)
SELECT region, sum(amount) FROM sales GROUP BY region;
-- Finalize GroupAggregate
--   -> Gather Merge  (Workers Planned: 4, Workers Launched: 4)
--        -> Partial GroupAggregate
--             -> Parallel Seq Scan on sales
```

Settings: `max_parallel_workers_per_gather` (default 2), `max_parallel_workers`, `max_worker_processes`, `min_parallel_table_scan_size`, `parallel_setup_cost` and `parallel_tuple_cost`. Parallel `CREATE INDEX` (B-tree, from PostgreSQL 11) and parallel `VACUUM` of indexes (PostgreSQL 13) use `max_parallel_maintenance_workers`.

Queries are not parallelized when they write data (`INSERT ... SELECT` may use a parallel `SELECT` part in some cases), use functions marked `PARALLEL UNSAFE`, run inside a cursor, or when the server has no free workers. `Workers Launched` can be lower than `Workers Planned`. Parallel query suits analytics and large scans. For OLTP with many concurrent sessions, extra workers compete for CPU and the planner's gain is small.

### 41. How do planner statistics and extended statistics work?

**Answer:**
The planner chooses plans from cost estimates based on statistics that `ANALYZE` stores in `pg_statistic` (readable through `pg_stats`): null fraction, number of distinct values, most common values, histogram bounds and physical correlation. Autovacuum runs `ANALYZE` automatically, but run it manually after a bulk load or a large data change.

```sql
ANALYZE orders;
SELECT attname, n_distinct, null_frac, correlation, most_common_vals
FROM pg_stats WHERE tablename = 'orders' AND attname = 'status';

-- More detail for a skewed column (default_statistics_target = 100)
ALTER TABLE orders ALTER COLUMN status SET STATISTICS 1000;
ANALYZE orders;
```

Columns are assumed independent. For correlated columns (`city` and `zip_code`), estimates can be off by orders of magnitude. Extended statistics (PostgreSQL 10+) fix that:

```sql
CREATE STATISTICS addr_stats (dependencies, ndistinct, mcv) ON city, zip_code FROM addresses;
ANALYZE addresses;
```

Also useful: statistics on expressions (`CREATE STATISTICS ... ON (lower(email)) FROM users`, PostgreSQL 14+), and `SELECT * FROM pg_stats_ext`. PostgreSQL 18 keeps planner statistics across `pg_upgrade`, so there is no long post-upgrade `ANALYZE` period for the same major data. Planner behavior can be examined, but there are no built-in query hints. PostgreSQL 19 adds the `pg_plan_advice` extension for stabilizing plans. The `pg_hint_plan` extension is a third-party option for older versions.

### 42. How do you index JSONB effectively?

**Answer:**
Choose the index by query shape.

```sql
-- 1. Containment and key existence over arbitrary keys: GIN
CREATE INDEX docs_gin ON docs USING gin (data);                  -- jsonb_ops (default)
SELECT * FROM docs WHERE data @> '{"status": "active"}';         -- uses the index
SELECT * FROM docs WHERE data ? 'email';                         -- uses jsonb_ops only
SELECT * FROM docs WHERE data @? '$.items[*] ? (@.qty > 5)';     -- jsonpath

-- 2. Smaller and faster for containment and jsonpath only: jsonb_path_ops
CREATE INDEX docs_gin_path ON docs USING gin (data jsonb_path_ops);

-- 3. One known key with equality or range: expression B-tree (smallest, supports ORDER BY)
CREATE INDEX docs_email_idx ON docs ((data->>'email'));
SELECT * FROM docs WHERE data->>'email' = 'a@example.com';

-- 4. Only part of the data: partial or targeted GIN
CREATE INDEX docs_tags_gin ON docs USING gin ((data->'tags'));
```

Notes:

- `data->>'age' > '30'` compares text. Cast it (`(data->>'age')::int`) and index the same expression.
- `jsonb_ops` supports `@>`, `?`, `?|`, `?&`, `@?`, `@@`. `jsonb_path_ops` supports `@>`, `@?` and `@@` but not the `?` operators.
- GIN indexes cost more on writes (pending list, `fastupdate`) and can be large. Check size with `pg_relation_size`.
- Stable, frequently filtered attributes should be real columns, perhaps populated from the JSON with a generated column, because they get proper statistics, constraints and types.
- `jsonb` values larger than about 2KB are compressed and stored in TOAST, so wide documents make partial reads and updates costly.

### 43. How do you perform a major version upgrade?

**Answer:**
Major versions (for example 17 to 19) change the on-disk format, so the data directory cannot be reused as is. Minor releases (for example 18.6 to 18.7) are binary compatible: stop, replace binaries, start.

Options:

| Method | Downtime | Notes |
|--------|----------|-------|
| `pg_dump` / `pg_restore` | Long (size dependent) | Simplest, rebuilds everything, also defragments |
| `pg_upgrade` | Minutes with `--link` | Needs old and new binaries, in-place. `--link` hard-links files, which makes rollback harder. `--jobs` parallelizes. `--swap` (PostgreSQL 18+) is another fast mode |
| Logical replication | Seconds at switchover | Build a new-version subscriber, sync, switch writes. Replicate sequences manually |

```bash
# Check first
pg_upgrade -b /usr/lib/postgresql/17/bin -B /usr/lib/postgresql/19/bin \
           -d /var/lib/postgresql/17/main -D /var/lib/postgresql/19/main --check
# Then run without --check (add --link for speed)
```

After `pg_upgrade`:

- Run `ANALYZE` (when upgrading with the PostgreSQL 18 or later `pg_upgrade`, planner statistics are carried over, so the post-upgrade analyze step is mostly unnecessary).
- Update extensions (`ALTER EXTENSION ... UPDATE`), rebuild indexes if the release notes require it (for example collation changes).
- Test the application on a copy, read the release notes of every version in between, and keep the old cluster until the new one is verified.

Collation version changes (glibc upgrades) can silently corrupt index order. Check `pg_collation_actual_version` and rebuild affected indexes with `REINDEX`.

### 44. Which features arrived in recent PostgreSQL versions?

**Answer:**
Support policy: each major version is supported for five years. Check the official versioning policy page for the exact end-of-life dates of the version you run.

| Version | Notable features |
|---------|------------------|
| 10 | Declarative partitioning, logical replication, identity columns, extended statistics, SCRAM-SHA-256 |
| 11 | Covering indexes (`INCLUDE`), hash partitioning, fast `ADD COLUMN ... DEFAULT`, parallel index builds, stored procedures with transaction control |
| 12 | Generated (stored) columns, CTE inlining, `REINDEX CONCURRENTLY`, JSONPath, `recovery.conf` removed |
| 13 | B-tree deduplication, incremental sort, parallel vacuum, `gen_random_uuid()` in core, insert-driven autovacuum |
| 14 | SCRAM default, multirange types, recursive CTE `SEARCH`/`CYCLE`, `DETACH PARTITION CONCURRENTLY`, JSONB subscripting, `pg_read_all_data` |
| 15 | `MERGE`, `UNIQUE NULLS NOT DISTINCT`, publication row filters and column lists, `public` schema `CREATE` revoked, `security_invoker` views, `archive_library` |
| 16 | Logical decoding on standbys, `pg_stat_io`, `IS JSON`, parallel apply, `CREATEROLE` redesign, non-superuser subscriptions |
| 17 | Incremental backups, `MERGE ... RETURNING` and `WHEN NOT MATCHED BY SOURCE`, `JSON_TABLE`, logical slot failover, `pg_createsubscriber`, less vacuum memory, `MAINTAIN` privilege |
| 18 | Asynchronous I/O (`io_method`), `uuidv7()`, virtual generated columns, B-tree skip scan, `OLD`/`NEW` in `RETURNING`, OAuth 2.0 authentication, data checksums default, temporal constraints, `md5` auth deprecated |
| 19 | `REPACK` (including `CONCURRENTLY`), `pg_plan_advice`, `WAIT FOR LSN`, `jit` off by default |

Version-specific details above come from the official release notes and press kits for 18 and 19 where available. Always verify against the release notes of the exact version you run.

---

For deeper study, read the official documentation at postgresql.org/docs, the release notes of the versions you run, and practice reading `EXPLAIN (ANALYZE, BUFFERS)` output on real data.
