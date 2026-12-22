# SQL Server and T-SQL Interview Questions and Answers

Questions on Microsoft SQL Server and Transact-SQL (T-SQL) for senior and lead backend roles: engine internals, indexing, execution plans, concurrency, T-SQL features, high availability, security, cloud variants, and use from Node.js and Java. General SQL concepts are in the [SQL guide](./README.md) and are not repeated here. The T-SQL examples and puzzle results were run on SQL Server 2025 (17.0, RTM-CU3) LocalDB. Statements for backup and restore, Always On, Always Encrypted and the Node.js and Java snippets are standard syntax that was not run. Feature status for SQL Server 2025 was checked against Microsoft documentation and articles in December 2026, so recheck preview items before relying on them.

Related: [SQL](./README.md), [PostgreSQL](../postgresql/README.md), [MongoDB](../mongodb/README.md), [Study Guide](../study-guide/README.md). The study guide may not exist yet.

## Table of Contents

- [Architecture and Storage](#architecture-and-storage)
  - [1. How does SQL Server store data in pages and extents?](#1-how-does-sql-server-store-data-in-pages-and-extents)
  - [2. What are the buffer pool, checkpoint and lazy writer?](#2-what-are-the-buffer-pool-checkpoint-and-lazy-writer)
  - [3. What is the transaction log and write-ahead logging (WAL)?](#3-what-is-the-transaction-log-and-write-ahead-logging-wal)
  - [4. What are the recovery models?](#4-what-are-the-recovery-models)
  - [5. What causes tempdb contention and how do you reduce it?](#5-what-causes-tempdb-contention-and-how-do-you-reduce-it)
- [Indexing and Statistics](#indexing-and-statistics)
  - [6. Compare clustered and nonclustered indexes.](#6-compare-clustered-and-nonclustered-indexes)
  - [7. What are included columns, covering indexes and key lookups?](#7-what-are-included-columns-covering-indexes-and-key-lookups)
  - [8. What is a filtered index and when do you use it?](#8-what-is-a-filtered-index-and-when-do-you-use-it)
  - [9. What is a columnstore index and when should you use it?](#9-what-is-a-columnstore-index-and-when-should-you-use-it)
  - [10. How do statistics and the cardinality estimator work?](#10-how-do-statistics-and-the-cardinality-estimator-work)
- [Execution Plans and Tuning](#execution-plans-and-tuning)
  - [11. How do you read an execution plan, and what do scans, seeks and lookups mean?](#11-how-do-you-read-an-execution-plan-and-what-do-scans-seeks-and-lookups-mean)
  - [12. What is parameter sniffing, and how do you fix it?](#12-what-is-parameter-sniffing-and-how-do-you-fix-it)
  - [13. What is Query Store and how do you use it?](#13-what-is-query-store-and-how-do-you-use-it)
  - [14. What is your workflow for tuning a slow system, and which DMVs do you use?](#14-what-is-your-workflow-for-tuning-a-slow-system-and-which-dmvs-do-you-use)
- [Concurrency, Locking and Transactions](#concurrency-locking-and-transactions)
  - [15. What are the isolation levels in SQL Server, and how do READ_COMMITTED_SNAPSHOT and SNAPSHOT differ?](#15-what-are-the-isolation-levels-in-sql-server-and-how-do-read_committed_snapshot-and-snapshot-differ)
  - [16. What is the difference between blocking and a deadlock, and how do you handle each?](#16-what-is-the-difference-between-blocking-and-a-deadlock-and-how-do-you-handle-each)
  - [17. What are the risks of `NOLOCK`?](#17-what-are-the-risks-of-nolock)
  - [18. How does locking work in SQL Server, and what is lock escalation?](#18-how-does-locking-work-in-sql-server-and-what-is-lock-escalation)
  - [19. How do transactions, `XACT_ABORT` and `@@TRANCOUNT` work?](#19-how-do-transactions-xact_abort-and-trancount-work)
  - [20. How do `TRY...CATCH` and `THROW` work?](#20-how-do-trycatch-and-throw-work)
- [T-SQL Features and Objects](#t-sql-features-and-objects)
  - [21. What are the caveats of `MERGE`?](#21-what-are-the-caveats-of-merge)
  - [22. What are CTEs, and are they materialized?](#22-what-are-ctes-and-are-they-materialized)
  - [23. Which window functions does T-SQL support, and what is the default frame?](#23-which-window-functions-does-t-sql-support-and-what-is-the-default-frame)
  - [24. What do `CROSS APPLY` and `OUTER APPLY` do?](#24-what-do-cross-apply-and-outer-apply-do)
  - [25. What is the difference between temp tables, table variables and CTEs?](#25-what-is-the-difference-between-temp-tables-table-variables-and-ctes)
  - [26. How do you paginate with `OFFSET FETCH`, and what are its limits?](#26-how-do-you-paginate-with-offset-fetch-and-what-are-its-limits)
  - [27. What is the difference between `IDENTITY` and `SEQUENCE`, and what about GUID keys and `NEWSEQUENTIALID`?](#27-what-is-the-difference-between-identity-and-sequence-and-what-about-guid-keys-and-newsequentialid)
  - [28. How does SQL Server support JSON and XML?](#28-how-does-sql-server-support-json-and-xml)
  - [29. How do you write dynamic SQL safely, and what is `sp_executesql`?](#29-how-do-you-write-dynamic-sql-safely-and-what-is-sp_executesql)
  - [30. Compare stored procedures, functions and views, and why use `SET NOCOUNT ON`?](#30-compare-stored-procedures-functions-and-views-and-why-use-set-nocount-on)
  - [31. What are triggers and what are their risks?](#31-what-are-triggers-and-what-are-their-risks)
  - [32. What are indexed views?](#32-what-are-indexed-views)
  - [33. What are temporal tables?](#33-what-are-temporal-tables)
  - [34. How does table partitioning work, and when does it help?](#34-how-does-table-partitioning-work-and-when-does-it-help)
  - [35. What is the difference between `DATETIME`, `DATETIME2` and `DATETIMEOFFSET`?](#35-what-is-the-difference-between-datetime-datetime2-and-datetimeoffset)
  - [36. When do you use `NVARCHAR` versus `VARCHAR`, and what is collation?](#36-when-do-you-use-nvarchar-versus-varchar-and-what-is-collation)
- [High Availability, Backup and Security](#high-availability-backup-and-security)
  - [37. What are Always On availability groups, and how do they differ from failover cluster instances?](#37-what-are-always-on-availability-groups-and-how-do-they-differ-from-failover-cluster-instances)
  - [38. What backup types exist, and how do you do a point-in-time restore?](#38-what-backup-types-exist-and-how-do-you-do-a-point-in-time-restore)
  - [39. How do Row-Level Security, Dynamic Data Masking and Always Encrypted differ?](#39-how-do-row-level-security-dynamic-data-masking-and-always-encrypted-differ)
  - [40. What is new in SQL Server 2025?](#40-what-is-new-in-sql-server-2025)
  - [41. How do Azure SQL and Amazon RDS for SQL Server differ from SQL Server on a VM?](#41-how-do-azure-sql-and-amazon-rds-for-sql-server-differ-from-sql-server-on-a-vm)
- [SQL Server from Node.js and Java](#sql-server-from-nodejs-and-java)
  - [42. How do you use SQL Server from Node.js with `mssql` and `tedious`?](#42-how-do-you-use-sql-server-from-nodejs-with-mssql-and-tedious)
  - [43. How do you use SQL Server from Java with JDBC?](#43-how-do-you-use-sql-server-from-java-with-jdbc)
  - [44. How does T-SQL differ from PostgreSQL and MySQL?](#44-how-does-t-sql-differ-from-postgresql-and-mysql)
- [Classic T-SQL Puzzles](#classic-t-sql-puzzles)
  - [45. How do you find the Nth highest salary in T-SQL?](#45-how-do-you-find-the-nth-highest-salary-in-t-sql)
  - [46. How do you find and delete duplicate rows in T-SQL?](#46-how-do-you-find-and-delete-duplicate-rows-in-t-sql)
  - [47. How do you calculate a running total in T-SQL?](#47-how-do-you-calculate-a-running-total-in-t-sql)
  - [48. How do you solve gaps and islands in T-SQL?](#48-how-do-you-solve-gaps-and-islands-in-t-sql)
  - [49. How do you get the top N rows per group in T-SQL?](#49-how-do-you-get-the-top-n-rows-per-group-in-t-sql)

## Architecture and Storage

### 1. How does SQL Server store data in pages and extents?

The unit of storage and I/O is the 8 KB page. A page has a 96-byte header, and a row must fit in about 8,060 bytes on one page, with larger values moved to row-overflow or LOB pages. Eight contiguous pages form a 64 KB extent. Current versions allocate uniform extents (owned by one object) by default for user databases and `tempdb`, which removed the need for the old trace flag 1118. Allocation maps (GAM, SGAM, PFS) track free space.

A table is either a heap (no clustered index, rows in no order) or a clustered index (a B-tree whose leaf level is the table). Pages in an index are linked, and page splits happen when a row must be inserted into a full page, which causes fragmentation. Knowing this explains fill factor, why random clustered keys (random GUIDs) fragment, why wide rows reduce rows per page, and why scans read pages and not rows.

### 2. What are the buffer pool, checkpoint and lazy writer?

The buffer pool is the in-memory cache of data pages. A query reads a page from memory if present (logical read) or from disk (physical read). Modified pages are "dirty" and are not written immediately. Two processes write them:

- **Checkpoint** writes dirty pages to disk periodically (driven by the target recovery time, 60 seconds by default for new databases) to bound crash recovery time.
- **Lazy writer** frees buffer pool space under memory pressure by writing out and evicting cold pages.

Because pages are written lazily, durability depends on the transaction log, not on data page writes. Metrics to watch: page life expectancy (use with caution as a single number), buffer cache hit ratio, `PAGEIOLATCH_*` waits (reading from disk), and memory grants waiting (`RESOURCE_SEMAPHORE`). Set `max server memory` so the OS keeps enough memory.

### 3. What is the transaction log and write-ahead logging (WAL)?

Every change is written as a log record to the transaction log before the data page can be written (write-ahead logging). A transaction is committed when its commit record is flushed to the log on disk, which shows as `WRITELOG` waits when log storage is slow. Data pages can reach disk later.

Crash recovery has three phases: **analysis** (find the state at crash time from the last checkpoint), **redo** (reapply committed changes not yet on data pages), and **undo** (roll back uncommitted transactions). The log is split into virtual log files, reused after truncation. Log space can only be reused up to the oldest thing still needing it, shown by `log_reuse_wait_desc` in `sys.databases` (`LOG_BACKUP`, `ACTIVE_TRANSACTION`, `REPLICATION`, `AVAILABILITY_REPLICA`).

```sql
SELECT name, recovery_model_desc, log_reuse_wait_desc FROM sys.databases;
```

Related options: delayed durability (commit returns before the flush, so a crash can lose the last transactions, useful only for loss-tolerant workloads) and Accelerated Database Recovery (ADR), which uses a persistent version store to make rollback and recovery fast regardless of transaction length.

### 4. What are the recovery models?

| Model | Log behavior | Backups needed | Point-in-time restore |
| --- | --- | --- | --- |
| `SIMPLE` | Log is truncated automatically at checkpoint | Full and differential only | No, only to a backup |
| `FULL` | Log kept until a log backup | Full, differential and log | Yes |
| `BULK_LOGGED` | Like FULL but bulk operations are minimally logged | Full, differential and log | Limited, not within a log backup that has bulk changes |

Production databases that cannot lose data need `FULL` and scheduled log backups (every 5 to 15 minutes is common). A database in `FULL` without log backups grows its log until the disk fills. Switching to `SIMPLE` to shrink a log breaks the log chain. Always On availability groups require `FULL`.

### 5. What causes tempdb contention and how do you reduce it?

`tempdb` is shared by temp tables, table variables, sort and hash spills, row versions (when ADR is off), and internal work tables. Contention shows as `PAGELATCH_UP` or `PAGELATCH_EX` waits on allocation pages (PFS, GAM, SGAM) and on system tables.

Fixes:

- Use several equally sized `tempdb` data files (start with the number of cores up to 8, then add in steps of 4 only if contention remains). The setup program does this by default.
- Keep files equally sized with the same autogrowth so allocation stays proportional.
- In SQL Server 2016 and later, uniform extents and auto-growth of all files are default behaviors.
- SQL Server 2019 introduced memory-optimized `tempdb` metadata for metadata contention (requires restart).
- Reduce the workload: avoid needless temp tables, fix spills with better statistics and memory grants, and keep transactions short.

Place `tempdb` on fast storage and monitor with `sys.dm_exec_requests` and `sys.dm_os_waiting_tasks` filtered on `PAGELATCH`.

## Indexing and Statistics

### 6. Compare clustered and nonclustered indexes.

A **clustered index** defines the physical order of the table: the table is the B-tree, and leaf pages hold the full rows. There is one per table. A **nonclustered index** is a separate B-tree whose leaf rows hold the index key columns, included columns and a row locator: the clustering key if the table has a clustered index (or a row ID for a heap).

Consequences:

- Every nonclustered index carries the clustering key, so a wide clustering key bloats all indexes. Prefer a key that is narrow, unique, static and ever-increasing (an `int` or `bigint` identity, a sequential GUID).
- A primary key creates a clustered index by default, but this is a choice. A random GUID primary key as the clustered index causes page splits and fragmentation.
- A nonclustered seek that needs columns not in the index performs a key lookup per row (see [covering indexes](#7-what-are-included-columns-covering-indexes-and-key-lookups)).
- A heap can suit staging tables and bulk loads, but forwarded records and no ordering make it a poor default.

### 7. What are included columns, covering indexes and key lookups?

An index **covers** a query when it contains every column the query needs, so no trip to the base table is required. `INCLUDE` columns are stored only at the leaf level, are not part of the key order (so do not help seeks or sorts), and keep the key small.

```sql
-- Seek on CustomerId, return Total without a lookup
CREATE NONCLUSTERED INDEX IX_Orders_Customer
ON dbo.Orders (CustomerId, CreatedAt DESC)
INCLUDE (Total);
```

A **key lookup** (or RID lookup for heaps) is the plan operator that fetches missing columns from the clustered index for each row from a nonclustered seek. A few lookups are fine. Thousands are costly (random I/O), and past a tipping point (a fraction of the table's page count, often cited around 25 to 33% of pages) the optimizer prefers a scan. Fix by adding the needed columns to `INCLUDE`, narrowing the `SELECT` list (avoid `SELECT *`), or accepting the lookup when the row count is low. Each extra index slows writes and uses space, so check usage in `sys.dm_db_index_usage_stats`.

### 8. What is a filtered index and when do you use it?

A filtered index has a `WHERE` clause and indexes only matching rows, so it is smaller and cheaper to maintain. Use it for skewed data (a small "pending" subset of a large table), for uniqueness over a subset (a unique index where a column is not `NULL`), and for hot status values.

```sql
CREATE NONCLUSTERED INDEX IX_Orders_Pending
ON dbo.Orders (CreatedAt)
INCLUDE (CustomerId)
WHERE Status = 0;
```

Caveats: the query's predicate must clearly imply the index filter. With a parameterized query (`WHERE Status = @s`) the optimizer cannot use the index unless the plan is compiled for a known value (for example with `OPTION (RECOMPILE)`) or the filter is written as a literal. Creating or modifying filtered indexes (and indexed views) requires `SET QUOTED_IDENTIFIER ON` and the other `ANSI` options in the session. A client such as `sqlcmd` without `-I` has it off and fails with error 1934. Filtered statistics offer the same idea for statistics only.

### 9. What is a columnstore index and when should you use it?

A columnstore index stores data by column in compressed segments (rowgroups of up to about one million rows). It gives large compression (often 5 to 10 times) and fast scans and aggregations using batch-mode processing. Rows first land in a delta store (a B-tree) and are compressed into rowgroups in the background.

- **Clustered columnstore (CCI):** the table itself is columnar. Use it for data warehouse fact tables and large append-heavy history tables.
- **Nonclustered columnstore (NCCI):** an analytic copy of selected columns on a rowstore table, for real-time operational analytics, at the cost of write overhead.

```sql
CREATE TABLE dbo.Fact (Id int, V int, INDEX CCI CLUSTERED COLUMNSTORE);
```

Poor fit: highly selective point lookups and frequent single-row updates (updates are a delete plus an insert). Combine a columnstore with ordinary nonclustered B-tree indexes for lookups if needed. Maintain by loading in batches of 102,400 rows or more so rows go straight to compressed rowgroups.

### 10. How do statistics and the cardinality estimator work?

Statistics describe the distribution of values in a column or index: a histogram of up to 200 steps for the leading column, density information for the other columns, and a row count. The optimizer uses them to estimate how many rows each operator returns (cardinality), which drives the choice of join type, join order, index choice and memory grant.

- Auto-create and auto-update statistics are on by default. The update threshold for large tables is dynamic (a smaller percentage as the table grows, compatibility level 130 and later), but big tables can still have stale statistics. Use `UPDATE STATISTICS ... WITH FULLSCAN` or scheduled maintenance for important ones, and check `sys.dm_db_stats_properties` for `last_updated` and `modification_counter`.
- A bad estimate shows as a large gap between estimated and actual rows in an actual execution plan. Causes: stale or sampled statistics, skewed data, multi-column correlation, table variables (before deferred compilation), scalar functions, local variables, and the ascending key problem (new values beyond the histogram).
- The **cardinality estimator (CE)** is the model that combines statistics into estimates. The legacy CE (compatibility level 70) and the newer CE (120 and later) make different assumptions, for example about correlation between predicates. The database compatibility level selects the CE, and Query Store can compare plans after a change.

```sql
DBCC SHOW_STATISTICS ('dbo.Orders', 'IX_Orders_Customer');
UPDATE STATISTICS dbo.Orders WITH FULLSCAN;
```

## Execution Plans and Tuning

### 11. How do you read an execution plan, and what do scans, seeks and lookups mean?

Get an estimated plan (`Ctrl+L` in SSMS) or an actual plan (`Ctrl+M`, includes actual rows, memory grants and warnings). Read right to left, top to bottom, following the data flow. Look at:

- **Operators with the highest cost, and actual versus estimated rows.** Large gaps point to statistics or parameter issues.
- **Index Seek:** navigates the B-tree to a range. **Index Scan:** reads the whole index or a large range. A scan is not wrong when most rows are needed, and a seek is not good if it returns most of the table or is followed by many lookups.
- **Key Lookup:** extra trips to fetch columns.
- **Joins:** Nested Loops (small outer input, indexed inner), Hash Match (large unsorted inputs, needs memory), Merge Join (sorted inputs).
- **Warnings:** spills to `tempdb` (sort or hash), implicit conversion (`CONVERT_IMPLICIT`), missing statistics, residual predicates.
- **Parallelism, sorts, Table Spool and eager spools.**

Non-sargable predicates (`WHERE YEAR(CreatedAt) = 2026`, `WHERE col + 1 = 5`, a function on the column, a leading wildcard `LIKE '%x'`) prevent seeks. Rewrite as range conditions (`CreatedAt >= '2026-01-01' AND CreatedAt < '2027-01-01'`). Use `SET STATISTICS IO, TIME ON` to see logical reads and CPU.

### 12. What is parameter sniffing, and how do you fix it?

When a stored procedure or parameterized query is first compiled, the optimizer looks at the parameter values ("sniffs" them) and builds a plan for those values, which is then cached and reused. If the data is skewed, a plan that is right for one value (a seek and lookups for a rare customer) can be terrible for another (a customer with millions of rows), or the reverse. The symptom: a query that is fast in SSMS but slow from the app, or fast until a plan is evicted, then slow.

Diagnose by comparing the plan's compiled parameter value with the runtime value, and by looking at multiple plans for one query in Query Store.

Fixes, from least to most intrusive:

1. **`OPTION (RECOMPILE)`** on the statement. A fresh plan each time, costs compile CPU, good for infrequent or highly variable queries.
2. **`OPTION (OPTIMIZE FOR UNKNOWN)`** or copying parameters to local variables. Uses average density statistics, giving an average plan, which can be mediocre for everyone.
3. **`OPTION (OPTIMIZE FOR (@p = value))`** for a known typical value.
4. **Parameter Sensitive Plan (PSP) optimization** in SQL Server 2022 and later (compatibility level 160): the engine keeps up to three plans per query based on parameter ranges.
5. **Query Store hints or plan forcing** to apply a hint or a known good plan without changing code.
6. **Split the logic:** separate procedures or branches by data size, or dynamic SQL for the skewed case.
7. Fix the underlying problem: better indexes, statistics, or query shape.

Do not clear the whole plan cache in production as a "fix". Remove a single plan with `DBCC FREEPROCCACHE (plan_handle)` for diagnosis only.

```sql
CREATE OR ALTER PROCEDURE dbo.GetOrders @CustomerId int
AS
BEGIN
    SET NOCOUNT ON;
    SELECT OrderId, Total
    FROM dbo.Orders
    WHERE CustomerId = @CustomerId
    OPTION (RECOMPILE);
END;
```

### 13. What is Query Store and how do you use it?

Query Store records queries, their plans and runtime statistics (duration, CPU, reads, executions) per time interval, inside the database, and survives restarts. It is on by default for new databases in SQL Server 2022 and later, and always on in Azure SQL Database. It is the first tool for plan regressions.

Typical workflow:

1. Open "Regressed Queries" or "Top Resource Consuming Queries" in SSMS, or query `sys.query_store_*` views.
2. Find a query with more than one plan and a slower recent plan.
3. **Force** the better plan (`sp_query_store_force_plan`) as a short-term fix, then find the cause (parameter sniffing, stale statistics, compatibility level change).
4. Use Query Store hints (`sp_query_store_set_hints`) to add `RECOMPILE`, `MAXDOP` and similar options without code changes.
5. After upgrades, change the compatibility level with Query Store on, to compare and revert regressions.

```sql
ALTER DATABASE CURRENT SET QUERY_STORE = ON (OPERATION_MODE = READ_WRITE);
SELECT actual_state_desc FROM sys.database_query_store_options;
```

Set a size limit and capture mode (`AUTO` skips trivial queries) so it does not grow without bound. Forced plans can fail (an index was dropped), so monitor `force_failure_count`.

### 14. What is your workflow for tuning a slow system, and which DMVs do you use?

1. **Define the problem.** Is it one query, one time window, or the whole server? Get numbers: duration, CPU, reads, frequency.
2. **Check waits** to see what the server spends time on (`sys.dm_os_wait_stats`, cumulative since restart, so compare snapshots). Common ones: `PAGEIOLATCH_*` (disk reads), `LCK_M_*` (blocking), `WRITELOG` (log flush), `CXPACKET`/`CXCONSUMER` (parallelism, often benign), `SOS_SCHEDULER_YIELD` (CPU pressure), `RESOURCE_SEMAPHORE` (memory grants), `ASYNC_NETWORK_IO` (client slow to consume results), `PAGELATCH_*` (`tempdb`). Ignore benign background waits.
3. **Find the top queries** by CPU, reads or duration.
4. **Inspect the plan**, statistics and indexes of the top few.
5. **Change one thing, measure, repeat** (use Query Store to compare).

```sql
-- Top queries by total CPU since the plan was cached
SELECT TOP (10)
       qs.execution_count,
       qs.total_worker_time / qs.execution_count AS avg_cpu_us,
       qs.total_logical_reads / qs.execution_count AS avg_reads,
       SUBSTRING(st.text, (qs.statement_start_offset / 2) + 1,
           ((CASE qs.statement_end_offset WHEN -1 THEN DATALENGTH(st.text)
             ELSE qs.statement_end_offset END - qs.statement_start_offset) / 2) + 1) AS statement_text
FROM sys.dm_exec_query_stats AS qs
CROSS APPLY sys.dm_exec_sql_text(qs.sql_handle) AS st
ORDER BY qs.total_worker_time DESC;

-- Missing index suggestions (treat as hints, not orders)
SELECT TOP (10) mid.statement, mid.equality_columns, mid.inequality_columns, mid.included_columns,
       migs.user_seeks, migs.avg_user_impact
FROM sys.dm_db_missing_index_details AS mid
JOIN sys.dm_db_missing_index_groups AS mig ON mig.index_handle = mid.index_handle
JOIN sys.dm_db_missing_index_group_stats AS migs ON migs.group_handle = mig.index_group_handle
ORDER BY migs.user_seeks * migs.avg_user_impact DESC;

-- Top waits
SELECT TOP (10) wait_type, wait_time_ms, waiting_tasks_count
FROM sys.dm_os_wait_stats
WHERE wait_type NOT LIKE 'SLEEP%' AND wait_type NOT IN ('SOS_WORK_DISPATCHER', 'XE_TIMER_EVENT', 'LAZYWRITER_SLEEP')
ORDER BY wait_time_ms DESC;
```

The missing-index DMV ignores existing similar indexes, suggests wide indexes, and resets on restart. Merge suggestions with existing indexes by hand. Use `sys.dm_db_index_usage_stats` to find unused indexes, and `sys.dm_exec_requests` with `sys.dm_os_waiting_tasks` for live activity.

## Concurrency, Locking and Transactions

### 15. What are the isolation levels in SQL Server, and how do READ_COMMITTED_SNAPSHOT and SNAPSHOT differ?

| Level | Dirty reads | Non-repeatable reads | Phantoms | Mechanism |
| --- | --- | --- | --- | --- |
| `READ UNCOMMITTED` | Yes | Yes | Yes | No shared locks (same as `NOLOCK`) |
| `READ COMMITTED` (default) | No | Yes | Yes | Shared locks released after each read, readers block on writers |
| `READ COMMITTED` with RCSI | No | Yes | Yes | Row versions, readers do not block |
| `REPEATABLE READ` | No | No | Yes | Shared locks held to end of transaction |
| `SNAPSHOT` | No | No | No | Row versions, transaction sees data as of its start |
| `SERIALIZABLE` | No | No | No | Range locks held to end of transaction |

- **RCSI** (`ALTER DATABASE ... SET READ_COMMITTED_SNAPSHOT ON`) changes the meaning of the default level: each statement reads the last committed version as of its start. No application change needed, readers stop blocking writers and vice versa. Writers still block writers.
- **SNAPSHOT** (`ALLOW_SNAPSHOT_ISOLATION ON`, then `SET TRANSACTION ISOLATION LEVEL SNAPSHOT`) gives a consistent view for the whole transaction. A write to a row changed by another transaction since the snapshot began fails with error 3960 (update conflict), so the code must retry.

Versions live in the version store (in `tempdb`, or in the user database with ADR), which adds space use and some write overhead. Long-running transactions keep old versions alive. RCSI is the usual recommendation for OLTP systems suffering reader-writer blocking (Azure SQL Database enables it by default). Beware that RCSI can break code that relies on readers waiting for writers (for example reading a row in a transaction and assuming no change before updating it). Use `UPDLOCK` hints or `SERIALIZABLE` where you need that.

```sql
ALTER DATABASE CURRENT SET READ_COMMITTED_SNAPSHOT ON WITH ROLLBACK IMMEDIATE;
SELECT is_read_committed_snapshot_on FROM sys.databases WHERE name = DB_NAME();
```

### 16. What is the difference between blocking and a deadlock, and how do you handle each?

**Blocking:** one session holds a lock that another needs, and the second waits. It resolves when the first releases the lock (commit or rollback), but a long transaction or an open transaction in an idle connection blocks others for a long time. Find it with `sys.dm_exec_requests` (`blocking_session_id`), `sys.dm_tran_locks`, and `sp_who2`. Fixes: shorter transactions, supporting indexes (so fewer rows are locked), RCSI, and no user interaction inside a transaction.

**Deadlock:** two or more sessions each hold a lock the other needs, a cycle that can never resolve. The deadlock monitor picks a victim (the cheapest to roll back, or by `SET DEADLOCK_PRIORITY`) and rolls it back with error 1205. Capture graphs from the `system_health` Extended Events session. Fixes: access tables in a consistent order, keep transactions short, add indexes so scans do not take extra locks, use RCSI or snapshot, use `UPDLOCK` on read-then-update patterns (to avoid lock conversion deadlocks), and **retry** on error 1205 in the application, since it is a normal outcome under load.

```sql
SELECT r.session_id, r.blocking_session_id, r.wait_type, r.wait_time, t.text
FROM sys.dm_exec_requests AS r
CROSS APPLY sys.dm_exec_sql_text(r.sql_handle) AS t
WHERE r.blocking_session_id <> 0;
```

### 17. What are the risks of `NOLOCK`?

`WITH (NOLOCK)` (or `READ UNCOMMITTED`) takes no shared locks, so a read does not wait for writers. It is often added to "fix" blocking, but it changes correctness:

- **Dirty reads:** you can read data from a transaction that later rolls back.
- **Missing or duplicate rows:** during an allocation-order scan, a page split can move rows so a row is read twice or not at all.
- **Errors** such as 601 ("could not continue scan with NOLOCK due to data movement") when pages move or are deallocated.
- It does not avoid schema stability locks, so it can still be blocked by DDL.
- Inconsistent aggregates and reports.

Acceptable uses: rough counts on a monitoring dashboard, or a query against data that never changes. For OLTP reads, enable RCSI so readers see the last committed version without blocking.

### 18. How does locking work in SQL Server, and what is lock escalation?

SQL Server locks at row, page or table level, using modes: shared (S), exclusive (X), update (U, taken when reading rows to update, avoids conversion deadlocks), and intent locks (IS, IX, SIX) set at higher levels so the engine can check compatibility quickly. Lock compatibility determines who waits. Key-range locks appear under `SERIALIZABLE`.

**Lock escalation:** when a single statement holds roughly 5,000 locks on one object (or memory pressure is high), SQL Server tries to replace the row or page locks with a table lock (or a partition lock if configured). This saves memory but can block everyone else on that table. Symptoms: `LCK_M_*` waits after a large update or delete. Mitigations:

- Batch large changes (`DELETE TOP (4000) ...` in a loop, committing between batches).
- Improve indexes so fewer rows are scanned and locked.
- Use `ALTER TABLE ... SET (LOCK_ESCALATION = AUTO)` on partitioned tables to escalate to the partition, or `DISABLE` for a table in rare cases, knowing the memory cost.
- Use RCSI so readers are not blocked.

SQL Server 2025 supports optimized locking (transaction ID locking and lock after qualification, built on ADR), which holds fewer locks and reduces escalation. It is enabled per database (check the current documentation for requirements).

### 19. How do transactions, `XACT_ABORT` and `@@TRANCOUNT` work?

By default SQL Server runs in autocommit mode: each statement is its own transaction. `BEGIN TRANSACTION` starts an explicit one, `COMMIT` and `ROLLBACK` end it. Nested `BEGIN TRAN` only increments `@@TRANCOUNT`. An inner `COMMIT` decrements it, and only the outermost commit makes changes permanent. A `ROLLBACK` always rolls back everything and sets the count to zero. Use savepoints (`SAVE TRANSACTION name`) for partial rollback.

`SET XACT_ABORT ON` makes most run-time errors roll back the whole transaction and abort the batch. Without it, a statement-level error (a constraint violation) can leave the transaction open and the rest of the batch running, a common source of orphaned transactions that hold locks. With `XACT_ABORT ON`, an error thrown inside the transaction dooms it: a caller that wraps the call in `TRY...CATCH` still sees `@@TRANCOUNT = 1` and `XACT_STATE() = -1` in its `CATCH` block (observed when testing the procedure below), so the caller must issue `ROLLBACK`. Use `SET XACT_ABORT ON` in every stored procedure that opens a transaction, and `SET NOCOUNT ON` to suppress "rows affected" messages that add network traffic and confuse some client libraries.

```sql
CREATE OR ALTER PROCEDURE dbo.TransferFunds @From int, @To int, @Amount decimal(10, 2)
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;
    BEGIN TRANSACTION;
        UPDATE dbo.Accounts SET Balance -= @Amount WHERE Id = @From AND Balance >= @Amount;
        IF @@ROWCOUNT = 0 THROW 50001, 'Insufficient funds', 1;
        UPDATE dbo.Accounts SET Balance += @Amount WHERE Id = @To;
    COMMIT TRANSACTION;
END;
```

### 20. How do `TRY...CATCH` and `THROW` work?

`BEGIN TRY ... END TRY BEGIN CATCH ... END CATCH` catches run-time errors with severity above 10 that do not terminate the connection. Inside `CATCH`, the functions `ERROR_NUMBER()`, `ERROR_MESSAGE()`, `ERROR_SEVERITY()`, `ERROR_STATE()`, `ERROR_LINE()` and `ERROR_PROCEDURE()` describe the error. It does not catch compile errors in the same batch, or errors from a name-resolution failure at the same level (it catches them in a nested procedure). `XACT_STATE()` returns -1 for an uncommittable transaction, which must be rolled back.

`THROW` (SQL Server 2012 and later) with no arguments re-raises the original error with its number, message and line, and should be preferred over `RAISERROR`. `THROW 50001, 'message', 1` raises a custom error (number 50000 or higher), and the statement before it needs a semicolon.

```sql
BEGIN TRY
    BEGIN TRANSACTION;
    INSERT dbo.Employees (Name, Dept, Salary) VALUES (N'X', N'Y', 1);
    THROW 50001, 'boom', 1;
    COMMIT TRANSACTION;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
    THROW;  -- re-raise to the caller, preserving the original error
END CATCH;
```

A variant of this block that printed the error details was run in the test database. It caught error 50001 `boom` and left no new row. Always roll back in `CATCH` before re-raising.

## T-SQL Features and Objects

### 21. What are the caveats of `MERGE`?

`MERGE` combines insert, update and delete in one statement based on a join between a target and a source. It looks ideal for upserts, but:

- **It is not safe against concurrency by default.** Two sessions can both find no match and both insert, causing a duplicate key error. Use `MERGE dbo.T WITH (HOLDLOCK) AS t` (serializable range lock) to make the match and insert atomic.
- If a target row matches several source rows, it fails with "attempted to update or delete the same row more than once". Deduplicate the source.
- It has a long history of bugs (wrong results with filtered indexes, indexed views, triggers and in some versions), and many teams ban it. Check the current documentation and your build.
- Triggers fire once per action type, and `OUTPUT $action` is the way to see what happened.
- The statement must end with a semicolon.

A safer upsert for a single row is an update, then an insert in one transaction with locking hints.

```sql
MERGE dbo.Kv WITH (HOLDLOCK) AS t
USING (VALUES (1, 10)) AS s (K, V) ON t.K = s.K
WHEN MATCHED THEN UPDATE SET V = s.V
WHEN NOT MATCHED THEN INSERT (K, V) VALUES (s.K, s.V);

-- alternative without MERGE
BEGIN TRANSACTION;
UPDATE dbo.Kv WITH (UPDLOCK, SERIALIZABLE) SET V = 10 WHERE K = 1;
IF @@ROWCOUNT = 0 INSERT dbo.Kv (K, V) VALUES (1, 10);
COMMIT TRANSACTION;
```

### 22. What are CTEs, and are they materialized?

A common table expression (`WITH cte AS (...) SELECT ...`) names a subquery for readability and supports recursion (`UNION ALL` with a reference to itself, limited by `OPTION (MAXRECURSION n)`, default 100). Unlike some other databases, SQL Server does not materialize a CTE. It is inlined like a view, so referencing it twice executes the query twice, and it has no statistics of its own. When a result is used many times or is expensive, put it in a temp table. A CTE may also be the target of `UPDATE` or `DELETE`, which is the standard way to delete duplicates.

```sql
WITH d AS (
    SELECT *, ROW_NUMBER() OVER (PARTITION BY Dept, Salary ORDER BY Id) AS rn
    FROM dbo.Employees
)
DELETE FROM d WHERE rn > 1;
```

### 23. Which window functions does T-SQL support, and what is the default frame?

Ranking: `ROW_NUMBER`, `RANK`, `DENSE_RANK`, `NTILE`. Offset: `LAG`, `LEAD`, `FIRST_VALUE`, `LAST_VALUE`. Aggregates with `OVER`: `SUM`, `AVG`, `COUNT`, `MIN`, `MAX`. Distribution: `PERCENT_RANK`, `CUME_DIST`, `PERCENTILE_CONT`.

Frame rules: with `ORDER BY` and no explicit frame, the default is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, which treats ties as peers and uses a slow on-disk spool. Write `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` for running totals (faster and no tie surprises). `LAST_VALUE` with the default frame returns the current row, so give a frame to the end of the partition. Window functions cannot appear in `WHERE`, so wrap them in a CTE or derived table. Window function basics are in the [SQL guide](./README.md).

### 24. What do `CROSS APPLY` and `OUTER APPLY` do?

`APPLY` evaluates a table expression (subquery, table-valued function) once per row of the left input, and the right side can reference the left row's columns. `CROSS APPLY` behaves like an inner join (rows with no right-side result are dropped), `OUTER APPLY` like a left join. Uses: top N per parent, calling an inline table-valued function per row, unpivoting with `VALUES`, reusing a computed expression, and `STRING_SPLIT` per row.

```sql
-- Highest paid employee per department
SELECT e.Dept, x.Name, x.Salary
FROM (SELECT DISTINCT Dept FROM dbo.Employees) AS e
CROSS APPLY (
    SELECT TOP (1) Name, Salary
    FROM dbo.Employees
    WHERE Dept = e.Dept
    ORDER BY Salary DESC, Id
) AS x;
```

With a supporting index on `(Dept, Salary DESC)` this is a few seeks per department, which beats a window function when there are few parents and many children.

### 25. What is the difference between temp tables, table variables and CTEs?

| Aspect | Temp table (`#t`) | Table variable (`@t`) | CTE |
| --- | --- | --- | --- |
| Storage | `tempdb` | `tempdb` (not purely in memory) | None, an inlined query |
| Statistics | Yes, with auto-update | No column statistics (row count known at compile time since 2019 with deferred compilation) | From underlying tables |
| Indexes | Any, created after load too | Inline `PRIMARY KEY`, `UNIQUE` and `INDEX` only | Not applicable |
| Transactions | Fully transactional | Not affected by `ROLLBACK` (keeps rows) | Not applicable |
| Scope | Session (`##` is global) and child procedures | Batch or procedure | One statement |
| Recompiles | Can cause recompiles | Few | Not applicable |

Use a temp table for larger sets, when you need statistics or indexes, and when the data is reused. Use a table variable for tiny sets (a few rows to hundreds), passing sets between procedures as table-valued parameters, and when you want to avoid recompiles or retain data across a rollback. Use a CTE for readability of a one-time use. Optimizer behavior with table variables improved in SQL Server 2019, but the missing column statistics still cause poor join estimates for large sets.

### 26. How do you paginate with `OFFSET FETCH`, and what are its limits?

```sql
SELECT OrderId, CreatedAt
FROM dbo.Orders
ORDER BY CreatedAt DESC, OrderId DESC
OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY;
```

`ORDER BY` is required, and the order must be deterministic (add a unique tiebreaker) or pages can repeat or skip rows. The cost grows with the offset, because the engine reads and discards all earlier rows, and rows inserted between page requests shift results. For deep paging and feeds, use keyset (seek) pagination:

```sql
SELECT TOP (10) OrderId, CreatedAt
FROM dbo.Orders
WHERE (CreatedAt < @lastCreatedAt) OR (CreatedAt = @lastCreatedAt AND OrderId < @lastOrderId)
ORDER BY CreatedAt DESC, OrderId DESC;
```

An index on `(CreatedAt DESC, OrderId DESC)` makes each page a seek. Keyset gives stable results and constant cost, but no random page jump. Return a total count only if needed, since `COUNT(*)` on every page is a second scan.

### 27. What is the difference between `IDENTITY` and `SEQUENCE`, and what about GUID keys and `NEWSEQUENTIALID`?

`IDENTITY(seed, increment)` is a column property, assigned at insert, one per table. Read the value with `SCOPE_IDENTITY()` or `OUTPUT INSERTED.Id` (not `@@IDENTITY`, which can return a trigger's identity). Gaps happen after rollbacks, failed inserts and server restarts, so identity is never gap-free. `SET IDENTITY_INSERT` allows explicit values.

`SEQUENCE` (SQL Server 2012) is a schema-level object, independent of any table. It can be shared across tables, fetched before the insert (`NEXT VALUE FOR dbo.OrderSeq`, useful when you need the id before inserting), used as a column default, cached, cycled and allocated in ranges with `sp_sequence_get_range`. It also has gaps.

`uniqueidentifier` (16 bytes) suits distributed id generation, merging data from sources, and ids that must not be guessable. As a clustered key, random `NEWID()` values insert at random places, causing page splits, fragmentation and lower cache efficiency. `NEWSEQUENTIALID()` (only as a column `DEFAULT`) generates increasing values, so inserts append, but values are predictable and the sequence restarts at a lower point after a Windows restart. Another approach is a `bigint` clustered key with a separate nonclustered unique GUID column when an external identifier is required, or ids generated in the application in time-ordered form.

```sql
CREATE SEQUENCE dbo.OrderSeq AS bigint START WITH 1000 INCREMENT BY 1 CACHE 50;
SELECT NEXT VALUE FOR dbo.OrderSeq AS v;  -- 1000

CREATE TABLE dbo.G (Id uniqueidentifier NOT NULL DEFAULT NEWSEQUENTIALID() PRIMARY KEY, N int);
```

### 28. How does SQL Server support JSON and XML?

**JSON** is stored as `nvarchar(max)` (and SQL Server 2025 adds a native `json` data type; check the release notes for the status of JSON indexing). Functions: `ISJSON`, `JSON_VALUE` (scalar), `JSON_QUERY` (object or array), `JSON_MODIFY`, `OPENJSON` (shred to rows), and `FOR JSON PATH` (rows to JSON). Index a property by creating a computed column over `JSON_VALUE` and indexing it.

```sql
DECLARE @j nvarchar(max) = N'{"a":{"b":5},"items":[{"id":1},{"id":2}]}';
SELECT JSON_VALUE(@j, '$.a.b') AS b;                                  -- 5
SELECT id FROM OPENJSON(@j, '$.items') WITH (id int '$.id');          -- 1, 2
```

**XML** has a native `xml` type with schema collections, XQuery methods (`.value()`, `.query()`, `.exist()`, `.nodes()`), `FOR XML PATH` to produce XML, and XML indexes. Use JSON or XML columns for semi-structured, rarely filtered data, and relational columns for what you filter, join and constrain. Heavy querying inside JSON blobs is slower than a normalized schema and loses constraints. For document-heavy workloads, see [MongoDB](../mongodb/README.md).

### 29. How do you write dynamic SQL safely, and what is `sp_executesql`?

String concatenation of user input into a query is SQL injection. `sp_executesql` runs a parameterized dynamic statement, so values are passed as typed parameters and never parsed as code. It also lets the plan be cached and reused by statement text, unlike `EXEC (@sql)` with literals.

```sql
DECLARE @name nvarchar(50) = N'Ann'' OR 1=1 --';
EXEC sp_executesql
    N'SELECT COUNT(*) AS c FROM dbo.Employees WHERE Name = @name',
    N'@name nvarchar(50)',
    @name = @name;   -- returns 0: the quote characters are data, not code
```

Parameters cannot supply identifiers (table, column names, `ORDER BY` direction). For those, use an allow-list and `QUOTENAME()`:

```sql
DECLARE @col sysname = N'Salary';
IF @col NOT IN (N'Salary', N'Name') THROW 50002, 'Invalid sort column', 1;
DECLARE @sql nvarchar(max) = N'SELECT Name FROM dbo.Employees ORDER BY ' + QUOTENAME(@col) + N' DESC';
EXEC sp_executesql @sql;
```

Also: the account running the app should have least privilege, and ORMs and drivers should use parameters. Full guidance is in the [Application Security guide](../security/README.md).

### 30. Compare stored procedures, functions and views, and why use `SET NOCOUNT ON`?

| Object | Returns | Can modify data | Use in a query | Notes |
| --- | --- | --- | --- | --- |
| View | A named query result | Through simple updatable views | Yes, as a table | No parameters. Can be indexed. Hides complexity, permissions layer |
| Inline table-valued function | A table | No | Yes, with `APPLY` or `FROM` | Expanded into the calling query like a parameterized view, optimizes well |
| Multi-statement table-valued function | A table | No | Yes | Optimizer sees a black box (fixed estimates, improved by interleaved execution in newer versions). Avoid for large sets |
| Scalar function | One value | No | Yes | Historically row-by-row and blocked parallelism. SQL Server 2019 can inline many (scalar UDF inlining) |
| Stored procedure | Result sets, output parameters, return code | Yes | `EXEC` only (or `INSERT ... EXEC`) | Plan caching, permission boundary, can contain transactions and dynamic SQL |

Stored procedures give one place for logic, `EXECUTE` permission without table access, and plan reuse, but put logic in the database tier, which complicates testing and deployment. Put `SET NOCOUNT ON` at the top of procedures and triggers so SQL Server does not send a "n rows affected" message for each statement, which saves round trips and prevents confusion in clients that treat the first count as a result.

### 31. What are triggers and what are their risks?

A trigger is code that runs automatically on `INSERT`, `UPDATE`, `DELETE` (DML), on DDL events, or logon. DML triggers are `AFTER` (run after the change, inside its transaction) or `INSTEAD OF` (replace it, common for views). They fire once per statement, not per row, and read the `inserted` and `deleted` pseudo-tables, so the code must handle multiple rows (never assume a single row with `SELECT @x = col FROM inserted`).

```sql
CREATE TRIGGER dbo.trg_Orders_Audit ON dbo.Orders AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    INSERT dbo.Audit (Msg)
    SELECT CONCAT('status changed ', i.OrderId)
    FROM inserted AS i
    JOIN deleted AS d ON d.OrderId = i.OrderId
    WHERE i.Status <> d.Status;
END;
```

Risks: hidden side effects that surprise developers, added latency and lock time inside every write, recursion and cascades, errors that roll back the user's statement, and trouble with bulk loads. Prefer constraints, procedures, `OUTPUT` clauses, temporal tables or change data capture for auditing. Triggers still fit auditing in legacy schemas and enforcing rules that constraints cannot.

### 32. What are indexed views?

An indexed view is a view with a unique clustered index, so its result is materialized and maintained automatically on every change to the base tables. The optimizer can use it to answer matching queries (automatically in Enterprise edition, or with the `NOEXPAND` hint in others). Requirements: `WITH SCHEMABINDING`, two-part names, deterministic expressions, `COUNT_BIG(*)` when using `GROUP BY`, no outer joins, no `DISTINCT`, and session `SET` options such as `QUOTED_IDENTIFIER ON`.

```sql
CREATE VIEW dbo.vOrderTotals WITH SCHEMABINDING AS
SELECT CustomerId, COUNT_BIG(*) AS Cnt, SUM(Total) AS SumTotal
FROM dbo.Orders
GROUP BY CustomerId;
GO
CREATE UNIQUE CLUSTERED INDEX IX_vOrderTotals ON dbo.vOrderTotals (CustomerId);
```

They speed up read-heavy aggregates, at the cost of write overhead and lock contention on the aggregate rows during concurrent inserts. They suit reporting aggregates on moderately written tables. For heavy analytics consider a columnstore.

### 33. What are temporal tables?

A system-versioned temporal table keeps the full history of changes. The engine adds two `datetime2` period columns and a history table. On `UPDATE` or `DELETE`, the old row version is written to the history table with its validity period.

```sql
CREATE TABLE dbo.Price (
    Id int PRIMARY KEY,
    Amt money,
    ValidFrom datetime2 GENERATED ALWAYS AS ROW START HIDDEN,
    ValidTo   datetime2 GENERATED ALWAYS AS ROW END HIDDEN,
    PERIOD FOR SYSTEM_TIME (ValidFrom, ValidTo)
) WITH (SYSTEM_VERSIONING = ON (HISTORY_TABLE = dbo.PriceHistory));

SELECT Amt FROM dbo.Price FOR SYSTEM_TIME AS OF '2026-06-01T00:00:00';
SELECT Amt FROM dbo.Price FOR SYSTEM_TIME ALL ORDER BY Amt;   -- 5.0000, 6.0000 after one update
```

Uses: auditing, "what did this row look like on date X", undoing accidental changes, and slowly changing dimensions. Period times are in UTC and use the transaction's start time. History tables grow, so set a retention policy (`HISTORY_RETENTION_PERIOD`) and consider a columnstore on the history table. It does not record who made the change (add a column for that).

### 34. How does table partitioning work, and when does it help?

A partition function maps a column's values to partitions, and a partition scheme maps partitions to filegroups. Queries that filter on the partition key can skip partitions (partition elimination). The main benefits are manageability: switching a partition in or out is a metadata-only operation (`ALTER TABLE ... SWITCH`), so a sliding-window load or purge of old data takes seconds, and maintenance and compression can run per partition. Partitioning is available in all editions since SQL Server 2016 SP1.

```sql
CREATE PARTITION FUNCTION pf_month (date) AS RANGE RIGHT FOR VALUES ('2026-01-01', '2026-02-01');
CREATE PARTITION SCHEME ps_month AS PARTITION pf_month ALL TO ([PRIMARY]);
CREATE TABLE dbo.Events (
    Id int IDENTITY, At date NOT NULL,
    CONSTRAINT PK_Events PRIMARY KEY (At, Id)
) ON ps_month (At);
SELECT $PARTITION.pf_month(At) AS p, COUNT(*) AS c FROM dbo.Events GROUP BY $PARTITION.pf_month(At);
```

Gotchas: the partition column must be part of the clustering key and of every unique index, so a unique id alone cannot be enforced across partitions. Queries without the key still scan all partitions and can be slower than on an unpartitioned table. `RANGE RIGHT` puts the boundary value in the right partition, which suits dates. Partitioning is not a general performance feature. Fix indexes first.

### 35. What is the difference between `DATETIME`, `DATETIME2` and `DATETIMEOFFSET`?

| Type | Range | Precision | Size | Time zone |
| --- | --- | --- | --- | --- |
| `datetime` | 1753-01-01 to 9999-12-31 | About 3.33 ms (rounded to .000, .003, .007) | 8 bytes | No |
| `datetime2(n)` | 0001-01-01 to 9999-12-31 | 0 to 7 fractional digits (100 ns) | 6 to 8 bytes | No |
| `datetimeoffset(n)` | Same as `datetime2` | 0 to 7 digits | 8 to 10 bytes | Yes, stores a UTC offset (not the zone name) |
| `date`, `time` | | | 3 bytes (`date`) | No |

Use `datetime2` for new work: wider range, better precision, standard behavior, and a smaller size at lower precision. Store UTC (`SYSUTCDATETIME()`) and convert at the edge, or use `datetimeoffset` when the original offset matters. `AT TIME ZONE` converts between zones using the Windows zone names. Avoid `datetime` pitfalls: `'2026-01-01 23:59:59.999'` rounds to the next day, and the string format `yyyy-mm-dd` can be read as year-day-month depending on language settings (use `yyyymmdd` or ISO `yyyy-mm-ddThh:mm:ss`). Do not compare dates by wrapping the column in a function. Use half-open ranges.

### 36. When do you use `NVARCHAR` versus `VARCHAR`, and what is collation?

`nvarchar` stores UTF-16 (2 bytes per character, 4 for supplementary characters) and holds any language. `varchar` stores one byte per character in the collation's code page, or UTF-8 when the collation ends in `_UTF8` (SQL Server 2019 and later), which can save space for mostly ASCII text.

Mixing them costs performance: if an `nvarchar` parameter is compared to a `varchar` column, data type precedence converts the column side to `nvarchar` (`CONVERT_IMPLICIT`). With a SQL collation (`SQL_Latin1_General_CP1_CI_AS`) this prevents an index seek and forces a scan. With a Windows collation the engine can often still seek, but it is risky to rely on. Drivers add to the problem: Node.js `mssql` sends JavaScript strings as `nvarchar` by default, so declare `sql.VarChar` for `varchar` columns.

**Collation** defines sort order and comparison rules: case sensitivity (`CI`/`CS`), accent sensitivity (`AI`/`AS`), and code page. The default collation of the server is often case-insensitive, so `'a' = 'A'` is true. A database whose collation differs from `tempdb` causes "cannot resolve the collation conflict" errors when comparing a temp table column with a user table column. Fix with `COLLATE DATABASE_DEFAULT` on the temp table columns. Choose the collation at install and database creation, since changing it later is hard.

```sql
SELECT SERVERPROPERTY('Collation') AS server_collation;
SELECT DATALENGTH(N'abc') AS nvarchar_bytes, DATALENGTH('abc') AS varchar_bytes;  -- 6, 3
```

## High Availability, Backup and Security

### 37. What are Always On availability groups, and how do they differ from failover cluster instances?

An **availability group (AG)** replicates a set of user databases from a primary replica to up to several secondary replicas, using log shipping at the transaction level.

- **Synchronous commit:** the primary waits for the secondary to harden the log before committing. No data loss, added latency, required for automatic failover.
- **Asynchronous commit:** the primary does not wait. Lower latency, possible data loss on failover. Used for distant disaster-recovery replicas.
- **Listener:** a virtual network name that clients connect to, redirecting to the current primary. Clients use `MultiSubnetFailover=True`, and `ApplicationIntent=ReadOnly` to be routed to a readable secondary.
- Secondaries can serve read-only queries (reporting, backups) with some staleness. They need a Windows Server failover cluster, or Pacemaker on Linux, or a clusterless mode for read scale.

A **failover cluster instance (FCI)** protects the whole SQL Server instance with shared storage, so only one node runs it at a time. It covers instance-level objects (logins, jobs) and does not give readable copies. AGs protect databases, not instance objects, so logins and jobs must be synchronized (or use contained AGs in SQL Server 2022 and later). The edition matters: Standard edition offers basic availability groups with limits (check the current edition comparison), and Enterprise provides the full feature set. Other options: log shipping (simple, manual failover), transactional replication, and in the cloud, Azure SQL and RDS Multi-AZ.

### 38. What backup types exist, and how do you do a point-in-time restore?

- **Full:** the whole database, the base for every restore.
- **Differential:** changes since the last full backup. Smaller and faster to restore than replaying many logs.
- **Transaction log:** the log since the last log backup. Required for point-in-time restore, only in `FULL` or `BULK_LOGGED` recovery.
- **Copy-only:** a full or log backup that does not disturb the backup chain (for ad hoc copies).
- **File and filegroup**, **partial** backups for very large databases, and **tail-log** backups (`BACKUP LOG ... WITH NORECOVERY`) to capture the final log before a restore.

Typical schedule: weekly full, daily differential, log backup every 5 to 15 minutes, with backups copied off the server and restores tested regularly (`RESTORE VERIFYONLY` is not enough). Use `WITH CHECKSUM` and compression.

```sql
-- Point-in-time restore to 10:15
RESTORE DATABASE Shop FROM DISK = N'D:\bak\Shop_full.bak' WITH NORECOVERY, REPLACE;
RESTORE DATABASE Shop FROM DISK = N'D:\bak\Shop_diff.bak' WITH NORECOVERY;
RESTORE LOG Shop FROM DISK = N'D:\bak\Shop_log1.trn' WITH NORECOVERY;
RESTORE LOG Shop FROM DISK = N'D:\bak\Shop_log2.trn' WITH STOPAT = '2026-12-05T10:15:00', RECOVERY;
```

Back up the tail of the log first if the damaged database is still accessible. State the targets in terms of RPO (data loss tolerated, driven by log backup frequency or AG sync) and RTO (restore time).

### 39. How do Row-Level Security, Dynamic Data Masking and Always Encrypted differ?

| Feature | Protects | How | Limits |
| --- | --- | --- | --- |
| Row-Level Security (RLS) | Which rows a user sees or changes | A security policy with an inline table-valued predicate function, filter and block predicates | Applies on the server regardless of app. Use `SESSION_CONTEXT` for app users sharing one login. Side channels are possible through error messages and timing |
| Dynamic Data Masking (DDM) | How values appear to non-privileged users | Masking rules on columns (`email()`, `partial()`, `default()`) | Not encryption or a security boundary. Users with `UNMASK`, or who can infer values via filters, bypass it |
| Always Encrypted | Data from the DBA and server | Client driver encrypts and decrypts, keys never reach the server | Server cannot compute on the data except equality (deterministic encryption) or limited rich queries with secure enclaves. Needs driver support |
| TDE | Data files and backups at rest | Transparent encryption of files | Does not protect against queries by authorized users |

```sql
CREATE FUNCTION dbo.fnTenant(@TenantId int) RETURNS TABLE WITH SCHEMABINDING AS
RETURN SELECT 1 AS ok WHERE @TenantId = CAST(SESSION_CONTEXT(N'TenantId') AS int);
GO
CREATE SECURITY POLICY dbo.TenantPolicy
ADD FILTER PREDICATE dbo.fnTenant(TenantId) ON dbo.Tenants WITH (STATE = ON);
-- per connection, after login:
EXEC sp_set_session_context @key = N'TenantId', @value = 10;

CREATE TABLE dbo.Cust (Id int, Email nvarchar(100) MASKED WITH (FUNCTION = 'email()'));
-- a user without UNMASK sees: jXXX@XXXX.com
```

Both RLS (only tenant 10 rows returned) and DDM (`jXXX@XXXX.com`) behaved as described in the test database. Combine these with least-privilege roles, auditing, and TLS for connections.

### 40. What is new in SQL Server 2025?

SQL Server 2025 (version 17.x) reached general availability in November 2025. Highlights from Microsoft documentation and announcements:

- **Vector support:** a native `vector` data type and vector distance functions for similarity search, with embeddings and AI model calls from T-SQL. Vector indexes (`VECTOR_SEARCH`) were still marked as preview and require the `PREVIEW_FEATURES` database scoped configuration, so do not plan production work on them without checking current status.
- **JSON:** a native `json` data type and more JSON functions.
- **Regular expressions** functions in T-SQL.
- **Optimized locking** for less blocking and fewer locks held, built on ADR.
- **Security and identity:** Microsoft Entra ID managed identity support and stronger default encryption settings.
- **Integration:** `sp_invoke_external_rest_endpoint` to call REST endpoints from T-SQL, and near real-time replication to Microsoft Fabric through mirroring.
- Higher resource limits for Standard edition (reported as 32 cores and 256 GB, verify on the Microsoft edition page).
- Intelligent Query Processing and Query Store improvements continue from 2022 (parameter sensitive plans, Query Store hints).

For an interview, say which features you have used in production, and treat preview features as experimental. SQL Server 2022 introduced Query Store on by default and parameter sensitive plan optimization, and 2019 introduced scalar UDF inlining, ADR and `UTF-8` collations.

### 41. How do Azure SQL and Amazon RDS for SQL Server differ from SQL Server on a VM?

| Option | Managed by the vendor | Differences to know |
| --- | --- | --- |
| SQL Server on a VM (EC2, Azure VM) | OS and infrastructure only | Full control and compatibility. You patch, back up, configure HA |
| Azure SQL Managed Instance | Engine, patching, backups, HA | Near-complete compatibility (SQL Agent, cross-database queries, CLR). Instance-scoped |
| Azure SQL Database | Everything below the database | Database-scoped. No SQL Agent (use elastic jobs), limited cross-database queries, no `USE` of other databases, no file system or `BACKUP` to disk (automated backups, point-in-time restore), Query Store and RCSI on by default, serverless and Hyperscale tiers |
| Amazon RDS for SQL Server | Engine installation, patching, backups, Multi-AZ | No `sysadmin` (a master user with limited rights). No file system access. Native backups through S3 with `rdsadmin` procedures. Some features restricted or unsupported, so check the feature support list and the supported versions |

Practical effects: connection strings and firewall or security group setup differ, scripts that assume `sysadmin` fail, `tempdb` and file placement are mostly fixed, and maintenance windows and failovers happen on the provider's schedule. Applications must handle transient errors with retries and exponential backoff (Azure SQL documents the transient error numbers). Check current features and limits on the vendor pages, because they change often.

## SQL Server from Node.js and Java

### 42. How do you use SQL Server from Node.js with `mssql` and `tedious`?

The `mssql` package wraps the `tedious` driver (pure JavaScript TDS protocol) and provides a connection pool, parameters and transactions. Create one pool per process at startup and reuse it.

```js
const sql = require('mssql');

const pool = new sql.ConnectionPool({
  server: process.env.DB_HOST,
  database: 'Shop',
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  options: { encrypt: true, trustServerCertificate: false },
  pool: { max: 20, min: 2, idleTimeoutMillis: 30000 },
  requestTimeout: 15000,
});
pool.on('error', (err) => console.error('pool error', err.message));
const poolReady = pool.connect(); // await poolReady before use

async function getOrders(customerId) {
  await poolReady;
  const result = await pool
    .request()
    .input('customerId', sql.Int, customerId) // typed parameter, no concatenation
    .query('SELECT OrderId, Total FROM dbo.Orders WHERE CustomerId = @customerId');
  return result.recordset;
}

async function transfer(from, to, amount) {
  await poolReady;
  const tx = new sql.Transaction(pool);
  await tx.begin(sql.ISOLATION_LEVEL.READ_COMMITTED);
  try {
    const req = () => new sql.Request(tx); // each statement needs its own Request on the transaction
    await req().input('id', sql.Int, from).input('a', sql.Decimal(10, 2), amount)
      .query('UPDATE dbo.Accounts SET Balance -= @a WHERE Id = @id');
    await req().input('id', sql.Int, to).input('a', sql.Decimal(10, 2), amount)
      .query('UPDATE dbo.Accounts SET Balance += @a WHERE Id = @id');
    await tx.commit();
  } catch (err) {
    await tx.rollback();
    throw err;
  }
}
```

Points to state: always use `.input()` with explicit types (a JavaScript string defaults to `nvarchar`, see the [collation question](#36-when-do-you-use-nvarchar-versus-varchar-and-what-is-collation)), keep transactions on one connection (the `Transaction` object pins a connection), retry on transient errors and deadlock victims (1205), set timeouts, use `encrypt: true` in production, close the pool on shutdown (`pool.close()`), and use table-valued parameters or `OPENJSON` for bulk inserts. Do not create a pool per request: it exhausts connections.

### 43. How do you use SQL Server from Java with JDBC?

Use the Microsoft JDBC driver (`mssql-jdbc`) with a pool such as HikariCP, `PreparedStatement` for parameters, and try-with-resources.

```java
HikariConfig cfg = new HikariConfig();
cfg.setJdbcUrl("jdbc:sqlserver://dbhost:1433;databaseName=Shop;encrypt=true;trustServerCertificate=false");
cfg.setUsername(System.getenv("DB_USER"));
cfg.setPassword(System.getenv("DB_PASSWORD"));
cfg.setMaximumPoolSize(20);
HikariDataSource ds = new HikariDataSource(cfg);

try (Connection con = ds.getConnection()) {
    con.setAutoCommit(false);
    try (PreparedStatement ps = con.prepareStatement(
            "UPDATE dbo.Accounts SET Balance = Balance - ? WHERE Id = ? AND Balance >= ?")) {
        ps.setBigDecimal(1, amount);
        ps.setInt(2, fromId);
        ps.setBigDecimal(3, amount);
        if (ps.executeUpdate() == 0) throw new IllegalStateException("Insufficient funds");
    }
    // ... second update ...
    con.commit();
} catch (SQLException | RuntimeException e) {
    // roll back on the connection if still open, then rethrow or retry on SQL error 1205
    throw e;
}
```

Notes: `sendStringParametersAsUnicode=false` in the URL sends strings as `varchar` (avoids the implicit conversion problem when columns are `varchar`, but breaks Unicode in `nvarchar` columns), `selectMethod=cursor` is rarely needed (it affects memory for big result sets, prefer paging), set `loginTimeout` and `queryTimeout`, and with Spring use `@Transactional` and a retry on deadlock (`DeadlockLoserDataAccessException`). Hibernate with SQL Server uses `SQLServerDialect` (pagination through `OFFSET FETCH`, `IDENTITY` generation). Read generated keys with `Statement.RETURN_GENERATED_KEYS`.

### 44. How does T-SQL differ from PostgreSQL and MySQL?

| Topic | T-SQL (SQL Server) | PostgreSQL | MySQL |
| --- | --- | --- | --- |
| Limit rows | `TOP (n)`, `OFFSET ... FETCH` | `LIMIT n OFFSET m` | `LIMIT n OFFSET m` |
| String concatenation | `+` (NULL propagates), `CONCAT()` | `\|\|`, `CONCAT()` | `CONCAT()` (`\|\|` is OR by default) |
| Auto id | `IDENTITY`, `SEQUENCE` | `GENERATED ... AS IDENTITY`, `SERIAL`, sequences | `AUTO_INCREMENT` |
| Upsert | `MERGE` (with caveats) | `INSERT ... ON CONFLICT` | `INSERT ... ON DUPLICATE KEY UPDATE` |
| Return changed rows | `OUTPUT inserted.*` | `RETURNING` | Not available (MariaDB has `RETURNING`) |
| Boolean | `bit` (no `TRUE`/`FALSE` literals in conditions) | `boolean` | `TINYINT(1)` / `BOOLEAN` alias |
| Quoting identifiers | `[name]` or `"name"` | `"name"` | `` `name` `` |
| Null-replacement | `ISNULL(a, b)`, `COALESCE` | `COALESCE` | `IFNULL`, `COALESCE` |
| String aggregation | `STRING_AGG(col, ',') WITHIN GROUP (ORDER BY ...)` | `string_agg(col, ',' ORDER BY ...)` | `GROUP_CONCAT(... ORDER BY ... SEPARATOR ',')` |
| Date math | `DATEADD(day, 1, d)`, `DATEDIFF(day, a, b)` | `d + interval '1 day'`, `b - a` | `DATE_ADD`, `DATEDIFF(a, b)` (argument order differs) |
| Current time | `SYSDATETIME()`, `SYSUTCDATETIME()`, `GETDATE()` | `now()`, `current_timestamp` | `NOW()`, `UTC_TIMESTAMP()` |
| Temp tables | `#t` (session), `##t` (global) | `CREATE TEMP TABLE` | `CREATE TEMPORARY TABLE` |
| Procedural language | T-SQL (`DECLARE @x`, `BEGIN...END`) | PL/pgSQL and others | Stored routine syntax |
| Default isolation and mechanism | `READ COMMITTED` with locking (or row versions with RCSI) | `READ COMMITTED` with MVCC | `REPEATABLE READ` with MVCC (InnoDB) |
| DDL in transactions | Mostly transactional | Transactional | Causes an implicit commit |
| Case sensitivity of strings | Collation dependent (default usually insensitive) | Case sensitive by default | Collation dependent (default usually insensitive) |
| Trailing semicolon | Optional, but required before `THROW`, `MERGE` and a preceding `WITH` | Required | Required |
| Pivot | `PIVOT` operator | `crosstab` extension or `FILTER` | Conditional aggregation |

Two traps worth mentioning in an interview: the `NULL` behavior of `+` concatenation (`'a' + NULL` is `NULL`, use `CONCAT`), and that integer division truncates in T-SQL (`1/2` is `0`, as in PostgreSQL, but not MySQL where `/` returns a decimal). For product-specific behavior see [PostgreSQL](../postgresql/README.md).

## Classic T-SQL Puzzles

All puzzles use this data, and the result comments come from running the queries on SQL Server 2025.

```sql
CREATE TABLE dbo.Employees (Id int IDENTITY PRIMARY KEY, Name nvarchar(50), Dept nvarchar(20), Salary int);
INSERT dbo.Employees (Name, Dept, Salary) VALUES
  (N'Ann', N'Eng', 100), (N'Bob', N'Eng', 90), (N'Cid', N'Eng', 90),
  (N'Dee', N'Ops', 80),  (N'Eve', N'Ops', 70), (N'Fay', N'Ops', 70), (N'Gus', N'HR', 60);

CREATE TABLE dbo.Logins (UserId int, D date);
INSERT dbo.Logins VALUES
  (1, '2026-01-01'), (1, '2026-01-02'), (1, '2026-01-03'),
  (1, '2026-01-07'), (1, '2026-01-08'), (1, '2026-01-10');
```

### 45. How do you find the Nth highest salary in T-SQL?

Treat "Nth highest" as the Nth distinct salary. Two reliable forms:

```sql
-- 2nd highest distinct salary using OFFSET FETCH
SELECT DISTINCT Salary
FROM dbo.Employees
ORDER BY Salary DESC
OFFSET 1 ROWS FETCH NEXT 1 ROWS ONLY;          -- 90

-- With DENSE_RANK, returns no row if N is larger than the distinct count
SELECT MAX(Salary) AS Nth
FROM (SELECT Salary, DENSE_RANK() OVER (ORDER BY Salary DESC) AS r FROM dbo.Employees) AS t
WHERE r = 2;                                  -- 90
```

`OFFSET` accepts a variable (`OFFSET @n - 1 ROWS`). The `DISTINCT` is needed because `OFFSET` counts rows, and without it the second row is a duplicate 90. Wrapping the `DENSE_RANK` version in `MAX` makes it return `NULL` instead of no rows when N is too large.

### 46. How do you find and delete duplicate rows in T-SQL?

Define the duplicate key (here `Dept` and `Salary`), number the rows in each group, and delete through the CTE.

```sql
WITH d AS (
    SELECT *, ROW_NUMBER() OVER (PARTITION BY Dept, Salary ORDER BY Id) AS rn
    FROM dbo.Employees
)
SELECT Id, Name FROM d WHERE rn > 1;      -- 3 Cid, 6 Fay

WITH d AS (
    SELECT *, ROW_NUMBER() OVER (PARTITION BY Dept, Salary ORDER BY Id) AS rn
    FROM dbo.Employees
)
DELETE FROM d WHERE rn > 1;               -- 5 rows remain
```

T-SQL can delete from a CTE directly, which most other databases cannot. Preview with `SELECT` first, run inside a transaction, and add a unique constraint afterwards so duplicates cannot return. For very large tables, delete in batches.

### 47. How do you calculate a running total in T-SQL?

```sql
SELECT Id, Salary,
       SUM(Salary) OVER (ORDER BY Id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total
FROM dbo.Employees;
-- running totals: 100, 190, 280, 360, 430, 500, 560
```

The explicit `ROWS` frame is faster than the default `RANGE` frame and is not affected by ties. Add `PARTITION BY Dept` for a running total per group. Before SQL Server 2012 this needed a self join or a cursor.

### 48. How do you solve gaps and islands in T-SQL?

An island is a run of consecutive values. Subtract a row number from the date, so consecutive dates share the same result.

```sql
-- Islands: consecutive login days
SELECT UserId, MIN(D) AS StartD, MAX(D) AS EndD, COUNT(*) AS Days
FROM (
    SELECT UserId, D,
           DATEADD(day, -ROW_NUMBER() OVER (PARTITION BY UserId ORDER BY D), D) AS grp
    FROM dbo.Logins
) AS t
GROUP BY UserId, grp
ORDER BY StartD;
-- 2026-01-01..2026-01-03 (3 days), 2026-01-07..2026-01-08 (2), 2026-01-10..2026-01-10 (1)

-- Gaps: the last day before each gap
SELECT D AS GapStart
FROM (SELECT D, LEAD(D) OVER (ORDER BY D) AS nx FROM dbo.Logins) AS t
WHERE DATEDIFF(day, D, nx) > 1;               -- 2026-01-03, 2026-01-08
```

For a single user the gap query needs `PARTITION BY UserId`. Use `DENSE_RANK` instead of `ROW_NUMBER` if the dates can repeat. The same technique finds consecutive id ranges and uninterrupted sessions.

### 49. How do you get the top N rows per group in T-SQL?

Two standard forms, depending on how ties should behave:

```sql
-- Top 2 salary levels per department, ties included (DENSE_RANK)
SELECT Dept, Name, Salary
FROM (SELECT *, DENSE_RANK() OVER (PARTITION BY Dept ORDER BY Salary DESC) AS r FROM dbo.Employees) AS t
WHERE r <= 2
ORDER BY Dept, Salary DESC, Name;
-- Eng: Ann 100, Bob 90, Cid 90 | HR: Gus 60 | Ops: Dee 80, Eve 70, Fay 70

-- Exactly one highest paid per department with CROSS APPLY
SELECT e.Dept, x.Name, x.Salary
FROM (SELECT DISTINCT Dept FROM dbo.Employees) AS e
CROSS APPLY (SELECT TOP (1) Name, Salary FROM dbo.Employees WHERE Dept = e.Dept ORDER BY Salary DESC, Id) AS x;
-- Eng: Ann 100 | HR: Gus 60 | Ops: Dee 80
```

Use `ROW_NUMBER` for exactly N rows per group (arbitrary tiebreak unless the `ORDER BY` is unique), `RANK` or `DENSE_RANK` to include ties, and `TOP (N) WITH TIES` for a global top N with ties. The `APPLY` form wins with a supporting index and few groups. A window function wins when most rows are needed anyway.
