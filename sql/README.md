# SQL Interview Questions and Answers

Questions on relational databases and SQL, from basics to concurrency, indexing and scaling. Examples use standard SQL. Where MySQL, PostgreSQL or SQL Server differ, the answer says so. The window, CTE and puzzle queries were run on SQLite against the sample data below to check the output comments. Dialect-specific statements (`MERGE`, `ON DUPLICATE KEY`, locking hints, plans) were not run.

Related: [SQL Server and T-SQL](sql-server.md), [PostgreSQL](../postgresql/README.md) and [MongoDB](../mongodb/README.md) keep the product-specific behavior of transactions, locking and indexing. This guide holds the general concepts. Injection and other security topics are in the [Application Security guide](../security/README.md).

## Table of Contents

- [Sample Schema](#sample-schema)
- [Basic Level](#basic-level)
  - [1. What are the SQL sublanguages?](#1-what-are-the-sql-sublanguages)
  - [2. What constraints does SQL provide, and how does PRIMARY KEY differ from UNIQUE?](#2-what-constraints-does-sql-provide-and-how-does-primary-key-differ-from-unique)
  - [3. How do you choose column data types?](#3-how-do-you-choose-column-data-types)
  - [4. In what order does the database logically evaluate a SELECT?](#4-in-what-order-does-the-database-logically-evaluate-a-select)
  - [5. What is the difference between WHERE and HAVING?](#5-what-is-the-difference-between-where-and-having)
  - [6. How does NULL behave in SQL?](#6-how-does-null-behave-in-sql)
  - [7. What join types exist?](#7-what-join-types-exist)
  - [8. When does a condition belong in ON and when in WHERE?](#8-when-does-a-condition-belong-in-on-and-when-in-where)
  - [9. What are the rules for GROUP BY and aggregate functions?](#9-what-are-the-rules-for-group-by-and-aggregate-functions)
  - [10. What is the difference between DISTINCT and GROUP BY?](#10-what-is-the-difference-between-distinct-and-group-by)
  - [11. What is the difference between UNION, UNION ALL and JOIN?](#11-what-is-the-difference-between-union-union-all-and-join)
  - [12. What is the difference between DELETE, TRUNCATE and DROP?](#12-what-is-the-difference-between-delete-truncate-and-drop)
  - [13. What are views and materialized views?](#13-what-are-views-and-materialized-views)
- [Intermediate Level](#intermediate-level)
  - [14. What types of subquery exist, and how do IN, EXISTS and JOIN compare?](#14-what-types-of-subquery-exist-and-how-do-in-exists-and-join-compare)
  - [15. What window functions exist, and how do ROW_NUMBER, RANK and DENSE_RANK differ?](#15-what-window-functions-exist-and-how-do-row_number-rank-and-dense_rank-differ)
  - [16. What is a window frame? How do you calculate a running total or moving average?](#16-what-is-a-window-frame-how-do-you-calculate-a-running-total-or-moving-average)
  - [17. What is a CTE, and how do recursive CTEs work?](#17-what-is-a-cte-and-how-do-recursive-ctes-work)
  - [18. How do you find the Nth highest salary?](#18-how-do-you-find-the-nth-highest-salary)
  - [19. How do you find and delete duplicate rows?](#19-how-do-you-find-and-delete-duplicate-rows)
  - [20. How do you get the top N rows per group?](#20-how-do-you-get-the-top-n-rows-per-group)
  - [21. What is the gaps and islands problem?](#21-what-is-the-gaps-and-islands-problem)
  - [22. How do you pivot rows into columns?](#22-how-do-you-pivot-rows-into-columns)
  - [23. How do you find employees who earn more than their manager?](#23-how-do-you-find-employees-who-earn-more-than-their-manager)
  - [24. Compare OFFSET pagination with keyset pagination.](#24-compare-offset-pagination-with-keyset-pagination)
  - [25. How do you insert a row or update it if it already exists (upsert)?](#25-how-do-you-insert-a-row-or-update-it-if-it-already-exists-upsert)
  - [26. How do indexes work, and how do you design a composite index?](#26-how-do-indexes-work-and-how-do-you-design-a-composite-index)
  - [27. Which queries cannot use an index (non-sargable predicates)?](#27-which-queries-cannot-use-an-index-non-sargable-predicates)
  - [28. How do you read an execution plan?](#28-how-do-you-read-an-execution-plan)
  - [29. What is normalization? When do you denormalize?](#29-what-is-normalization-when-do-you-denormalize)
  - [30. What are transactions and ACID?](#30-what-are-transactions-and-acid)
- [Advanced Level](#advanced-level)
  - [31. What are the isolation levels and which anomalies does each allow?](#31-what-are-the-isolation-levels-and-which-anomalies-does-each-allow)
  - [32. What are pessimistic and optimistic locking?](#32-what-are-pessimistic-and-optimistic-locking)
  - [33. What is a deadlock, and how do you prevent it?](#33-what-is-a-deadlock-and-how-do-you-prevent-it)
  - [34. What join algorithms does the optimizer choose from?](#34-what-join-algorithms-does-the-optimizer-choose-from)
  - [35. What is the difference between clustered and non-clustered indexes?](#35-what-is-the-difference-between-clustered-and-non-clustered-indexes)
  - [36. How do you prevent SQL injection?](#36-how-do-you-prevent-sql-injection)
  - [37. How do MySQL, PostgreSQL and SQL Server differ in common syntax and behavior?](#37-how-do-mysql-postgresql-and-sql-server-differ-in-common-syntax-and-behavior)
  - [38. How do you scale a relational database for reads and writes?](#38-how-do-you-scale-a-relational-database-for-reads-and-writes)

---

## Sample Schema

Examples use these tables unless a question says otherwise.

```sql
CREATE TABLE departments (
    id   INT PRIMARY KEY,
    name VARCHAR(50) NOT NULL
);

CREATE TABLE employees (
    id            INT PRIMARY KEY,
    name          VARCHAR(100) NOT NULL,
    salary        INT NOT NULL,
    department_id INT REFERENCES departments(id),
    manager_id    INT REFERENCES employees(id)
);

CREATE TABLE customers (
    id    INT PRIMARY KEY,
    name  VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE
);

CREATE TABLE orders (
    id          INT PRIMARY KEY,
    customer_id INT NOT NULL REFERENCES customers(id),
    order_date  DATE NOT NULL,
    amount      INT NOT NULL
);

INSERT INTO departments VALUES (1, 'Engineering'), (2, 'Sales'), (3, 'HR');
INSERT INTO employees VALUES
  (1, 'Alice', 70000, 1, NULL), (2, 'Bob',   60000, 1, 1),
  (3, 'Carol', 60000, 1, 1),    (4, 'Dave',  55000, 2, 1),
  (5, 'Eve',   65000, 2, 4),    (6, 'Frank', 50000, 2, 4),
  (7, 'Grace', 80000, NULL, 1);
INSERT INTO customers VALUES
  (1, 'Ann', 'ann@x.com'), (2, 'Ben', 'ben@x.com'), (3, 'Cat', NULL), (4, 'Dan', NULL);
INSERT INTO orders VALUES
  (1, 1, '2026-01-01', 100), (2, 1, '2026-01-02', 50),  (3, 2, '2026-01-02', 200),
  (4, 2, '2026-01-03', 25),  (5, 1, '2026-01-05', 75);
```

---

## Basic Level

### 1. What are the SQL sublanguages?

| Group | Purpose | Statements |
|-------|---------|------------|
| DDL (Data Definition) | Define structure | `CREATE`, `ALTER`, `DROP`, `TRUNCATE` |
| DML (Data Manipulation) | Change data | `INSERT`, `UPDATE`, `DELETE`, `MERGE` |
| DQL (Data Query) | Read data | `SELECT` |
| DCL (Data Control) | Permissions | `GRANT`, `REVOKE` |
| TCL (Transaction Control) | Transactions | `COMMIT`, `ROLLBACK`, `SAVEPOINT` |

Some sources fold `SELECT` into DML. `TRUNCATE` is usually classed as DDL.

### 2. What constraints does SQL provide, and how does PRIMARY KEY differ from UNIQUE?

```sql
CREATE TABLE products (
    id       INT PRIMARY KEY,                       -- unique, NOT NULL, one per table
    sku      VARCHAR(30) NOT NULL UNIQUE,           -- unique, several allowed per table
    price    DECIMAL(10, 2) NOT NULL CHECK (price > 0),
    status   VARCHAR(20) NOT NULL DEFAULT 'active'
);
```

- **PRIMARY KEY**: identifies a row. It is unique and not null, and a table has one.
- **UNIQUE**: a table can have many. Whether several `NULL`s are allowed depends on the database. PostgreSQL and MySQL allow them. SQL Server allows only one `NULL` in a unique constraint.
- **FOREIGN KEY**: enforces that a value exists in the parent table. Options such as `ON DELETE CASCADE` control what happens to child rows. PostgreSQL does not index foreign key columns automatically. MySQL InnoDB does.
- **CHECK**: MySQL enforces it from 8.0.16. Earlier versions parsed and ignored it.

### 3. How do you choose column data types?

- Store money in `DECIMAL(p, s)` / `NUMERIC`, not `FLOAT` or `DOUBLE`. Binary floating point cannot represent 0.1 exactly.
- Use `BIGINT` for keys that may exceed about 2.1 billion rows. `INT` overflows at 2,147,483,647.
- `VARCHAR(n)` is the normal choice for text. `CHAR(n)` pads to `n` characters and suits only fixed-length codes.
- Use a timezone-aware type for instants: `timestamptz` in PostgreSQL, `datetimeoffset` in SQL Server. Store UTC in MySQL. MySQL `TIMESTAMP` ends at 2038-01-19, while `DATETIME` goes to year 9999.
- Use native `BOOLEAN` where it exists. MySQL treats it as an alias of `TINYINT(1)`, and SQL Server uses `BIT`.
- Use `JSON`/`JSONB` for semi-structured attributes, not as a replacement for columns you filter and join on.

### 4. In what order does the database logically evaluate a SELECT?

```text
FROM / JOIN  ->  WHERE  ->  GROUP BY  ->  HAVING  ->  window functions
             ->  SELECT (aliases defined here)  ->  DISTINCT  ->  ORDER BY  ->  LIMIT / OFFSET
```

This is the logical order, not the physical one. The optimizer can reorder work as long as the result is the same.

Consequences:

- `WHERE` cannot reference a `SELECT` alias or an aggregate.
- `ORDER BY` can use aliases, because it runs after `SELECT`.
- Window functions cannot appear in `WHERE`. Wrap the query in a subquery or CTE and filter outside.
- MySQL and PostgreSQL allow aliases in `GROUP BY`. SQL Server does not.

### 5. What is the difference between WHERE and HAVING?

`WHERE` filters rows before grouping and cannot use aggregates. `HAVING` filters groups after aggregation.

```sql
SELECT customer_id, SUM(amount) AS total_spent
FROM orders
WHERE order_date >= '2026-01-01'   -- row filter, can use an index
GROUP BY customer_id
HAVING SUM(amount) > 200;          -- group filter
-- customer_id | total_spent
-- 1           | 225
-- 2           | 225
```

Put conditions that do not need an aggregate in `WHERE`, so fewer rows reach the grouping step.

### 6. How does NULL behave in SQL?

`NULL` means unknown. SQL uses three-valued logic: a comparison with `NULL` yields `UNKNOWN`, and `WHERE` keeps only rows where the condition is `TRUE`.

```sql
SELECT NULL = NULL;          -- NULL (not true)
SELECT NULL IS NULL;         -- true
SELECT 1 NOT IN (2, NULL);   -- NULL, so the row is filtered out
SELECT COALESCE(NULL, 'x');  -- 'x'
SELECT NULLIF(5, 5);         -- NULL (useful to avoid division by zero: x / NULLIF(y, 0))
```

Rules to remember:

- Test with `IS NULL` / `IS NOT NULL`. `= NULL` never matches.
- `COUNT(*)` counts rows. `COUNT(col)` counts non-null values. `SUM`, `AVG`, `MIN` and `MAX` ignore nulls. `SUM` of no non-null values is `NULL`.
- `NOT IN (subquery)` returns no rows if the subquery produces any `NULL`. Use `NOT EXISTS` instead (see question 14).
- `GROUP BY` and `DISTINCT` treat all nulls as one group.
- `NULL` sorts differently by database. PostgreSQL treats it as larger than any value, so it comes last in `ASC`. MySQL and SQL Server treat it as smallest, so it comes first. PostgreSQL supports `NULLS FIRST` / `NULLS LAST`. For portability, use `ORDER BY CASE WHEN col IS NULL THEN 1 ELSE 0 END, col`.

```sql
SELECT COUNT(*) AS total, COUNT(email) AS with_email FROM customers;
-- total | with_email
-- 4     | 2
```

### 7. What join types exist?

```sql
-- INNER JOIN: rows that match in both tables
SELECT c.name, o.id FROM customers c JOIN orders o ON o.customer_id = c.id;

-- LEFT JOIN: all customers, NULLs for those without orders
SELECT c.name, o.id FROM customers c LEFT JOIN orders o ON o.customer_id = c.id;

-- RIGHT JOIN: mirror of LEFT JOIN (rewrite as LEFT JOIN by swapping tables)
-- FULL OUTER JOIN: all rows from both sides
-- CROSS JOIN: Cartesian product, every row paired with every row
SELECT d.name, c.name FROM departments d CROSS JOIN customers c;

-- SELF JOIN: a table joined to itself (employee and manager)
SELECT e.name AS employee, m.name AS manager
FROM employees e LEFT JOIN employees m ON m.id = e.manager_id;
```

MySQL has no `FULL OUTER JOIN`. Emulate it with a `LEFT JOIN` and a second `LEFT JOIN` with the tables swapped, combined with `UNION`:

```sql
SELECT d.name AS dept, e.name AS emp
FROM departments d LEFT JOIN employees e ON e.department_id = d.id
UNION
SELECT d.name, e.name
FROM employees e LEFT JOIN departments d ON e.department_id = d.id;
```

An anti-join finds rows with no match:

```sql
SELECT c.name
FROM customers c LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;
-- Cat, Dan
```

### 8. When does a condition belong in ON and when in WHERE?

For `INNER JOIN` the result is the same. For outer joins it is not. A condition on the optional side placed in `WHERE` removes the null-extended rows, which turns the `LEFT JOIN` into an inner join.

```sql
-- Keeps every customer; only matching orders are over 100
SELECT c.name, o.id
FROM customers c LEFT JOIN orders o ON o.customer_id = c.id AND o.amount > 100;
-- Ann NULL | Ben 3 | Cat NULL | Dan NULL

-- Only customers who have an order over 100
SELECT c.name, o.id
FROM customers c LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.amount > 100;
-- Ben 3
```

### 9. What are the rules for GROUP BY and aggregate functions?

Every column in `SELECT` must be either in `GROUP BY` or inside an aggregate. The standard also allows columns that are functionally dependent on the grouped key, such as other columns of the table when you group by its primary key. PostgreSQL implements that rule. MySQL does too, and enables `ONLY_FULL_GROUP_BY` by default since 5.7.5. SQLite and old MySQL modes pick an arbitrary row's value silently, which is a bug source.

```sql
SELECT department_id, COUNT(*) AS headcount, AVG(salary) AS avg_salary
FROM employees
GROUP BY department_id
HAVING COUNT(*) > 2;
-- department_id | headcount | avg_salary
-- 1             | 3         | 63333.33
-- 2             | 3         | 56666.67
```

Common aggregates: `COUNT`, `SUM`, `AVG`, `MIN`, `MAX`. String aggregation is `STRING_AGG(col, ', ')` in PostgreSQL and SQL Server (2017+), and `GROUP_CONCAT(col SEPARATOR ', ')` in MySQL. `GROUP BY ROLLUP(...)`, `CUBE(...)` and `GROUPING SETS` add subtotals. MySQL supports only `WITH ROLLUP`.

### 10. What is the difference between DISTINCT and GROUP BY?

Both remove duplicates and give the same result for plain de-duplication. Optimizers usually plan them the same way.

```sql
SELECT DISTINCT department_id FROM employees;
SELECT department_id FROM employees GROUP BY department_id;
```

Use `GROUP BY` when you need aggregates. Use `DISTINCT` to express "unique rows". `DISTINCT` applies to the whole select list, not to the first column: `SELECT DISTINCT a, b` de-duplicates the pair. `COUNT(DISTINCT col)` counts unique non-null values. PostgreSQL also has `DISTINCT ON (col)` to keep the first row per key.

### 11. What is the difference between UNION, UNION ALL and JOIN?

A `JOIN` adds columns by matching rows. `UNION` stacks rows from queries that have the same number of compatible columns.

- `UNION` removes duplicate rows, which requires a sort or hash.
- `UNION ALL` keeps duplicates and is faster. Use it when duplicates are impossible or acceptable.
- `INTERSECT` returns rows in both results. `EXCEPT` (`MINUS` in Oracle) returns rows in the first but not the second. MySQL supports both from 8.0.31.

```sql
SELECT email FROM customers WHERE email IS NOT NULL
UNION ALL
SELECT 'support@x.com';
```

### 12. What is the difference between DELETE, TRUNCATE and DROP?

| | DELETE | TRUNCATE | DROP |
|---|--------|----------|------|
| Class | DML | DDL | DDL |
| `WHERE` clause | Yes | No | No |
| Removes | Selected rows | All rows | Table and data |
| Row-level triggers | Fire | Do not fire | N/A |
| Identity/auto-increment | Kept | Reset in MySQL and SQL Server. PostgreSQL needs `RESTART IDENTITY` | Removed |
| Rollback | Yes | PostgreSQL and SQL Server: yes. MySQL and Oracle: no, it commits implicitly | PostgreSQL and SQL Server: yes. MySQL and Oracle: no |
| Cost | Logs each row | Deallocates pages, far cheaper | Cheap |

`TRUNCATE` is blocked on tables referenced by a foreign key in SQL Server and MySQL. PostgreSQL requires `TRUNCATE ... CASCADE` or listing all related tables.

### 13. What are views and materialized views?

A view is a stored query. It stores no data and is re-run each time it is read. Use views to hide complexity or columns, or to give a stable interface over changing tables.

```sql
CREATE VIEW engineering_staff AS
SELECT id, name, salary FROM employees WHERE department_id = 1;
```

A materialized view stores the result and must be refreshed. PostgreSQL and Oracle support it natively (`REFRESH MATERIALIZED VIEW [CONCURRENTLY]`). SQL Server uses indexed views, which the engine maintains automatically. MySQL has no native materialized views, so use a summary table maintained by a job or triggers.

Simple views can be updated through `INSERT`/`UPDATE`. Views with joins, aggregates or `DISTINCT` generally cannot.

---

## Intermediate Level

### 14. What types of subquery exist, and how do IN, EXISTS and JOIN compare?

A scalar subquery returns one value, a column subquery returns a list, and a table subquery sits in `FROM`. A correlated subquery references the outer row and is evaluated per outer row, at least logically.

```sql
-- Employees earning more than their department average (correlated)
SELECT name, salary, department_id
FROM employees e
WHERE salary > (SELECT AVG(salary) FROM employees WHERE department_id = e.department_id);
-- Alice (1), Eve (2)
```

Ways to ask "which customers have orders?":

```sql
SELECT c.name FROM customers c WHERE c.id IN (SELECT customer_id FROM orders);
SELECT c.name FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);
SELECT DISTINCT c.name FROM customers c JOIN orders o ON o.customer_id = c.id;
```

Modern optimizers often turn `IN` and `EXISTS` into the same semi-join plan, so measure with `EXPLAIN` rather than assume. The `JOIN` form multiplies rows when there are several matches, so it needs `DISTINCT`.

The real difference is for negation. `NOT IN` returns nothing if the subquery yields a `NULL`:

```sql
SELECT name FROM customers
WHERE id NOT IN (SELECT customer_id FROM orders UNION ALL SELECT NULL);
-- no rows

SELECT name FROM customers c
WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id);
-- Cat, Dan
```

Prefer `NOT EXISTS` or a `LEFT JOIN ... IS NULL` anti-join.

### 15. What window functions exist, and how do ROW_NUMBER, RANK and DENSE_RANK differ?

A window function computes over a set of related rows without collapsing them. `PARTITION BY` splits the rows, `ORDER BY` orders them within each partition. MySQL supports window functions from 8.0.

```sql
SELECT name, salary,
       ROW_NUMBER() OVER (ORDER BY salary DESC, id) AS rn,
       RANK()       OVER (ORDER BY salary DESC)     AS rk,
       DENSE_RANK() OVER (ORDER BY salary DESC)     AS dr
FROM employees;
-- name  | salary | rn | rk | dr
-- Grace | 80000  | 1  | 1  | 1
-- Alice | 70000  | 2  | 2  | 2
-- Eve   | 65000  | 3  | 3  | 3
-- Bob   | 60000  | 4  | 4  | 4
-- Carol | 60000  | 5  | 4  | 4
-- Dave  | 55000  | 6  | 6  | 5
-- Frank | 50000  | 7  | 7  | 6
```

- `ROW_NUMBER`: unique sequence. Ties are broken arbitrarily unless the `ORDER BY` is unique.
- `RANK`: ties share a rank and the next rank skips numbers.
- `DENSE_RANK`: ties share a rank and no numbers are skipped.
- `LAG(col, n)` / `LEAD(col, n)`: value from a previous or next row.
- `NTILE(n)`: splits rows into `n` buckets.
- `FIRST_VALUE`, `LAST_VALUE`, `SUM`, `AVG` and `COUNT` can also be used as window functions.

```sql
SELECT id, amount, amount - LAG(amount) OVER (ORDER BY order_date, id) AS diff
FROM orders;
-- id | amount | diff
-- 1  | 100    | NULL
-- 2  | 50     | -50
-- 3  | 200    | 150
-- 4  | 25     | -175
-- 5  | 75     | 50
```

### 16. What is a window frame? How do you calculate a running total or moving average?

The frame defines which rows around the current row the function sees. When the window has an `ORDER BY` and no explicit frame, the default is `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. `RANGE` includes all peer rows, meaning rows with the same `ORDER BY` value, so ties produce the same running total. Use `ROWS` for a true row-by-row total, and add a unique tiebreaker.

```sql
SELECT id, order_date, amount,
       SUM(amount) OVER (ORDER BY order_date, id
                         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total,
       SUM(amount) OVER (ORDER BY order_date) AS range_total
FROM orders;
-- id | order_date | amount | running_total | range_total
-- 1  | 2026-01-01 | 100    | 100           | 100
-- 2  | 2026-01-02 | 50     | 150           | 350   <- peers share a value
-- 3  | 2026-01-02 | 200    | 350           | 350
-- 4  | 2026-01-03 | 25     | 375           | 375
-- 5  | 2026-01-05 | 75     | 450           | 450
```

Per customer, add `PARTITION BY customer_id`. A 3-row moving average:

```sql
SELECT id, amount,
       AVG(amount) OVER (ORDER BY order_date, id ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS moving_avg
FROM orders;
```

`LAST_VALUE` with the default frame returns the current row, not the last row of the partition. Use `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING`.

SQL Server supports `ROWS`/`RANGE` frames from 2012, but `RANGE` only with `UNBOUNDED` and `CURRENT ROW` bounds.

### 17. What is a CTE, and how do recursive CTEs work?

A common table expression (`WITH`) names a subquery for readability and reuse within one statement.

```sql
WITH dept_avg AS (
    SELECT department_id, AVG(salary) AS avg_salary
    FROM employees GROUP BY department_id
)
SELECT e.name, e.salary, d.avg_salary
FROM employees e JOIN dept_avg d ON d.department_id = e.department_id
WHERE e.salary > d.avg_salary;
```

A recursive CTE has an anchor query and a recursive member joined by `UNION ALL`. It repeats until the recursive member returns no rows. Typical uses are hierarchies, graph traversal and number series.

```sql
WITH RECURSIVE org AS (
    SELECT id, name, manager_id, 0 AS depth
    FROM employees WHERE id = 1                     -- anchor
    UNION ALL
    SELECT e.id, e.name, e.manager_id, o.depth + 1  -- recursive member
    FROM employees e JOIN org o ON e.manager_id = o.id
)
SELECT id, name, depth FROM org ORDER BY depth, id;
-- 1 Alice 0 | 2 Bob 1 | 3 Carol 1 | 4 Dave 1 | 7 Grace 1 | 5 Eve 2 | 6 Frank 2
```

Notes:

- PostgreSQL, MySQL 8 and SQLite need the `RECURSIVE` keyword. SQL Server and Oracle do not use it.
- Data with cycles loops forever. Cap the depth, track visited ids, or use PostgreSQL 14's `CYCLE` clause. Defaults: MySQL `cte_max_recursion_depth` is 1000, SQL Server `MAXRECURSION` is 100.
- PostgreSQL before 12 always materialized a CTE, which blocked optimization. From 12, a non-recursive CTE used once is inlined, and `MATERIALIZED` / `NOT MATERIALIZED` override that.
- A CTE is not a temp table. If the optimizer re-evaluates it several times, it may run several times.

### 18. How do you find the Nth highest salary?

With the sample data the distinct salaries are 80000, 70000, 65000, 60000, 55000, 50000, so the 3rd highest is 65000. Bob and Carol tie at 60000.

```sql
-- 1. DENSE_RANK: handles ties, works for any N, easy to extend per department
SELECT DISTINCT salary
FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS dr FROM employees) t
WHERE dr = 3;
-- 65000

-- 2. DISTINCT + OFFSET (PostgreSQL, MySQL, SQLite)
SELECT DISTINCT salary FROM employees ORDER BY salary DESC LIMIT 1 OFFSET 2;
-- SQL Server: ... ORDER BY salary DESC OFFSET 2 ROWS FETCH NEXT 1 ROWS ONLY;

-- 3. Correlated count, no window functions: exactly N-1 distinct salaries are higher
SELECT DISTINCT salary FROM employees e1
WHERE 2 = (SELECT COUNT(DISTINCT salary) FROM employees e2 WHERE e2.salary > e1.salary);
```

Notes:

- Avoid `ROW_NUMBER` here. It numbers tied salaries separately, so it returns the Nth row, not the Nth distinct salary.
- If fewer than N distinct salaries exist, methods 2 and 3 return no row. To return `NULL` instead, wrap method 2 as `SELECT (SELECT DISTINCT salary ... LIMIT 1 OFFSET 2) AS third_highest`.
- Second highest without window functions: `SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);` returns 70000.
- Per department, add `PARTITION BY department_id` to the window. The 2nd highest in each department gives Bob and Carol (60000, Engineering) and Dave (55000, Sales).

### 19. How do you find and delete duplicate rows?

Find duplicate values:

```sql
SELECT email, COUNT(*) AS copies
FROM customers
WHERE email IS NOT NULL
GROUP BY email
HAVING COUNT(*) > 1;
```

Delete duplicates and keep the lowest id. This version works in PostgreSQL, MySQL 8 and SQLite. The derived table avoids MySQL's "cannot update the table you select from" error:

```sql
DELETE FROM customers
WHERE id IN (
    SELECT id FROM (
        SELECT id,
               ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS rn
        FROM customers
        WHERE email IS NOT NULL
    ) t
    WHERE rn > 1
);
```

SQL Server can delete through a CTE: `WITH d AS (SELECT ROW_NUMBER() OVER (PARTITION BY email ORDER BY id) AS rn FROM customers) DELETE FROM d WHERE rn > 1;`.

Filtering `email IS NOT NULL` leaves rows with null emails untouched, because null is not a duplicate of null here. After cleanup, add a `UNIQUE` constraint so duplicates cannot return. Run the delete in a transaction and check the row count first.

### 20. How do you get the top N rows per group?

Use `ROW_NUMBER` (exactly N rows per group) or `RANK`/`DENSE_RANK` (include ties) in a subquery, then filter.

```sql
-- Top 2 earners per department
SELECT department_id, name, salary
FROM (
    SELECT department_id, name, salary,
           ROW_NUMBER() OVER (PARTITION BY department_id ORDER BY salary DESC, id) AS rn
    FROM employees
) t
WHERE rn <= 2
ORDER BY department_id, rn;
-- NULL | Grace | 80000        (employees with no department form their own group; its position depends on the database)
-- 1    | Alice | 70000
-- 1    | Bob   | 60000
-- 2    | Eve   | 65000
-- 2    | Dave  | 55000
```

The latest order per customer is the same pattern with `PARTITION BY customer_id ORDER BY order_date DESC, id DESC` and `rn = 1`. PostgreSQL also offers `DISTINCT ON (customer_id)` and `LATERAL` joins, and SQL Server has `CROSS APPLY` with `TOP`. These can be faster when an index supports the ordering.

### 21. What is the gaps and islands problem?

Islands are runs of consecutive values. Gaps are the missing values between them. Take a table `invoices(invoice_no INT PRIMARY KEY)` holding 1, 2, 3, 7, 8, 10.

Islands: the difference between the value and its row number is constant inside a run.

```sql
SELECT MIN(invoice_no) AS island_start, MAX(invoice_no) AS island_end
FROM (
    SELECT invoice_no,
           invoice_no - ROW_NUMBER() OVER (ORDER BY invoice_no) AS grp
    FROM invoices
) t
GROUP BY grp
ORDER BY island_start;
-- 1-3, 7-8, 10-10
```

Gaps: compare each value to the next one.

```sql
SELECT invoice_no + 1 AS gap_start, next_no - 1 AS gap_end
FROM (
    SELECT invoice_no, LEAD(invoice_no) OVER (ORDER BY invoice_no) AS next_no
    FROM invoices
) t
WHERE next_no - invoice_no > 1;
-- 4-6, 9-9
```

For dates, replace `invoice_no - ROW_NUMBER()` with the date minus `ROW_NUMBER()` days. The syntax is dialect-specific: `login_date - ROW_NUMBER() OVER (...) * INTERVAL '1 day'` in PostgreSQL, `DATE_SUB(login_date, INTERVAL rn DAY)` in MySQL, and `DATEADD(day, -rn, login_date)` in SQL Server, where `rn` is the row number. Use `SELECT DISTINCT` on the dates first if one day can have several rows.

### 22. How do you pivot rows into columns?

Use conditional aggregation. It works on every database. `PIVOT` exists only in SQL Server and Oracle.

```sql
SELECT customer_id,
       SUM(CASE WHEN order_date <  '2026-01-03' THEN amount ELSE 0 END) AS early,
       SUM(CASE WHEN order_date >= '2026-01-03' THEN amount ELSE 0 END) AS late
FROM orders
GROUP BY customer_id;
-- customer_id | early | late
-- 1           | 150   | 75
-- 2           | 200   | 25
```

PostgreSQL also supports `SUM(amount) FILTER (WHERE ...)`. The column list is fixed at write time. For dynamic columns, build the SQL string in application code and use parameters for values.

### 23. How do you find employees who earn more than their manager?

Join the table to itself.

```sql
SELECT e.name, e.salary, m.name AS manager, m.salary AS manager_salary
FROM employees e
JOIN employees m ON e.manager_id = m.id
WHERE e.salary > m.salary;
-- Eve   | 65000 | Dave  | 55000
-- Grace | 80000 | Alice | 70000
```

The inner join drops employees with no manager (Alice), which is correct here because there is nothing to compare. To list employees without a manager, use `WHERE manager_id IS NULL`.

### 24. Compare OFFSET pagination with keyset pagination.

`OFFSET` makes the database produce and discard all skipped rows, so page 10,000 is slow. Rows inserted or deleted between requests also cause duplicates or skipped rows.

```sql
-- Offset: cost grows with the offset
SELECT id, order_date, amount FROM orders
ORDER BY order_date DESC, id DESC
LIMIT 2 OFFSET 2;
```

Keyset (seek) pagination remembers the last row of the previous page and starts after it. With an index on `(order_date, id)` the cost is the same for every page.

```sql
-- Page 1
SELECT id, order_date, amount FROM orders
ORDER BY order_date DESC, id DESC
LIMIT 2;
-- ids 5 (2026-01-05) and 4 (2026-01-03)

-- Page 2: pass the last row's values
SELECT id, order_date, amount FROM orders
WHERE order_date < '2026-01-03'
   OR (order_date = '2026-01-03' AND id < 4)
ORDER BY order_date DESC, id DESC
LIMIT 2;
-- ids 3 and 2 (both 2026-01-02)
```

PostgreSQL and MySQL also accept the row-value form `WHERE (order_date, id) < ('2026-01-03', 4)`. SQL Server does not. The sort must include a unique column so the order is deterministic. Keyset pagination cannot jump to an arbitrary page number. Row-limit syntax: `LIMIT`/`OFFSET` in PostgreSQL, MySQL and SQLite. `OFFSET ... FETCH NEXT` is standard SQL, supported by SQL Server (needs `ORDER BY`) and PostgreSQL. `TOP n` is SQL Server only.

### 25. How do you insert a row or update it if it already exists (upsert)?

Do not run `SELECT` then `INSERT` or `UPDATE` in application code. Two sessions can both see "not found" and both insert. Use one atomic statement backed by a unique constraint.

```sql
-- PostgreSQL and SQLite
INSERT INTO customers (id, name, email) VALUES (9, 'Ann B', 'ann@x.com')
ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name;

-- MySQL (the VALUES() function is deprecated since 8.0.20; use a row alias)
INSERT INTO customers (id, name, email) VALUES (9, 'Ann B', 'ann@x.com') AS new
ON DUPLICATE KEY UPDATE name = new.name;

-- SQL Server (and Oracle, PostgreSQL 15+): MERGE
MERGE customers WITH (HOLDLOCK) AS t
USING (VALUES (9, 'Ann B', 'ann@x.com')) AS s (id, name, email) ON t.email = s.email
WHEN MATCHED THEN UPDATE SET name = s.name
WHEN NOT MATCHED THEN INSERT (id, name, email) VALUES (s.id, s.name, s.email);  -- semicolon required
```

In SQL Server, `MERGE` without `HOLDLOCK` can race, and it has a history of bugs, so some teams avoid it. `INSERT ... ON CONFLICT DO NOTHING` skips existing rows.

### 26. How do indexes work, and how do you design a composite index?

Most indexes are B-trees: sorted structures that find a key, a range or a sorted order in logarithmic time. They speed up reads and slow down writes, because every `INSERT`, `UPDATE` and `DELETE` must maintain each index. They also use disk and memory.

Composite index rules:

- Column order matters. An index on `(customer_id, order_date)` supports `WHERE customer_id = ?`, `WHERE customer_id = ? AND order_date > ?`, and `WHERE customer_id = ? ORDER BY order_date`. It does not efficiently support `WHERE order_date = ?` alone, because the index is sorted by `customer_id` first (the leftmost-prefix rule).
- Put equality columns first, then the range or sort column. Columns after a range condition cannot narrow the search.
- Selectivity matters. An index on a column like `is_active` with two values rarely helps. A partial index (`WHERE is_active`) can, in PostgreSQL. SQL Server has filtered indexes. MySQL has neither.
- Index foreign key columns used in joins and in cascading deletes. MySQL InnoDB does this automatically. PostgreSQL and SQL Server do not.

A covering index contains every column a query needs, so the table is never read:

```sql
-- PostgreSQL 11+ and SQL Server: INCLUDE adds non-key columns to the leaf level
CREATE INDEX idx_orders_cust_date ON orders (customer_id, order_date) INCLUDE (amount);

-- MySQL has no INCLUDE; add the column to the key
CREATE INDEX idx_orders_cust_date ON orders (customer_id, order_date, amount);
```

In PostgreSQL an index-only scan also needs the visibility map to be current, which `VACUUM` maintains.

Other index types: hash (equality only), GIN and GiST in PostgreSQL (arrays, JSONB, full text, geometry), full-text, and spatial. Unique indexes enforce constraints.

### 27. Which queries cannot use an index (non-sargable predicates)?

A predicate is sargable when the engine can seek in an index with it. Wrapping the indexed column in an expression usually prevents that.

```sql
-- Not sargable
WHERE YEAR(order_date) = 2026
WHERE amount + 10 > 100
WHERE name LIKE '%son'                 -- leading wildcard
WHERE varchar_col = 12345              -- implicit conversion of the column in some engines
WHERE LOWER(email) = 'ann@x.com'       -- unless an expression index exists

-- Sargable rewrites
WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01'
WHERE amount > 90
WHERE name LIKE 'Joh%'
WHERE email = 'ann@x.com'              -- use a case-insensitive collation or citext
```

You can also create an expression index: `CREATE INDEX ON customers (LOWER(email))` in PostgreSQL, or a functional index in MySQL 8.0.13+. Other causes of unused indexes: low selectivity, tiny tables where a scan is cheaper, stale statistics, and `OR` across different columns. Do not use `SELECT *` when a covering index could answer the query.

### 28. How do you read an execution plan?

A plan shows how the database will run the query: scan methods, join algorithms, join order, row estimates and costs.

```sql
-- PostgreSQL: ANALYZE runs the query; BUFFERS shows I/O
EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM orders WHERE customer_id = 1;

-- MySQL 8.0.18+
EXPLAIN ANALYZE SELECT * FROM orders WHERE customer_id = 1;

-- SQL Server: use "Include Actual Execution Plan" in SSMS, or
SET STATISTICS IO, TIME ON;
```

`EXPLAIN ANALYZE` actually executes the statement. For `UPDATE` or `DELETE`, wrap it in a transaction and roll back.

What to check:

- Estimated rows against actual rows. A large mismatch points to stale statistics (`ANALYZE`, `UPDATE STATISTICS`) or correlated columns.
- Full table scan on a large table where you expected an index seek.
- Lookups back to the table for each index hit (SQL Server "key lookup"), which a covering index would remove.
- A sort or hash that spills to disk because of low memory settings.
- Nested loops with a large outer side, which may call for an index on the inner table's join column.
- Parameter sniffing in SQL Server and generic versus custom plans for prepared statements in PostgreSQL. The same query can need different plans for different parameter values.

### 29. What is normalization? When do you denormalize?

Normalization organizes data to avoid redundancy and update anomalies.

- **1NF**: values are atomic, no repeating groups, and rows are identifiable by a key.
- **2NF**: in 1NF, and every non-key column depends on the whole key (no partial dependency on part of a composite key).
- **3NF**: in 2NF, and non-key columns depend only on the key (no transitive dependency such as `zip -> city`).
- **BCNF**: every determinant is a candidate key. It is a stricter 3NF.

```sql
-- Unnormalized: customer data repeated, product columns repeat
-- orders(order_id, customer_name, customer_email, product1, product2, product3)

-- Normalized (a standalone design, separate from the sample schema)
CREATE TABLE customers   (id INT PRIMARY KEY, name VARCHAR(100), email VARCHAR(255));
CREATE TABLE products    (id INT PRIMARY KEY, name VARCHAR(100), price DECIMAL(10, 2));
CREATE TABLE orders      (id INT PRIMARY KEY, customer_id INT REFERENCES customers(id), order_date DATE);
CREATE TABLE order_items (
    order_id   INT REFERENCES orders(id),
    product_id INT REFERENCES products(id),
    quantity   INT NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,   -- price at purchase time, intentionally copied
    PRIMARY KEY (order_id, product_id)
);
```

Denormalize deliberately for read-heavy paths: precomputed totals, summary tables, or copying a value that must stay historical (`unit_price` above). You then take on the job of keeping copies consistent, using triggers, jobs or application logic. Analytical schemas (star schema) are denormalized by design.

### 30. What are transactions and ACID?

A transaction groups statements into one unit of work.

- **Atomicity**: all statements apply, or none do. A failure rolls everything back.
- **Consistency**: a transaction moves the database from one valid state to another. The database enforces constraints. The application must enforce business invariants that constraints cannot express.
- **Isolation**: concurrent transactions do not see each other's partial work, to a degree set by the isolation level.
- **Durability**: once committed, data survives a crash. Databases implement it with a write-ahead log flushed to disk at commit.

```sql
BEGIN;                                   -- START TRANSACTION in MySQL, BEGIN TRANSACTION in SQL Server
UPDATE accounts SET balance = balance - 100 WHERE id = 1 AND balance >= 100;
-- check the affected row count here; roll back if it is 0
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;                                  -- or ROLLBACK;
```

Most databases run in autocommit mode by default, so each statement commits on its own until you open a transaction. A `SAVEPOINT` lets you roll back part of a transaction. Keep transactions short, because they hold locks and, in MVCC systems, block cleanup of old row versions.

---

## Advanced Level

### 31. What are the isolation levels and which anomalies does each allow?

| Level | Dirty read | Non-repeatable read | Phantom read |
|-------|:---:|:---:|:---:|
| READ UNCOMMITTED | Possible | Possible | Possible |
| READ COMMITTED | No | Possible | Possible |
| REPEATABLE READ | No | No | Possible (by the standard) |
| SERIALIZABLE | No | No | No |

- **Dirty read**: reading another transaction's uncommitted change.
- **Non-repeatable read**: reading the same row twice and getting different values because someone committed in between.
- **Phantom read**: running the same range query twice and getting different row sets.
- **Lost update**: two transactions read a value, both compute from it, and the second write overwrites the first.
- **Write skew**: two transactions read overlapping data, then update different rows, and together break an invariant. Example: two doctors both check that another doctor is on call, and both go off call.

The standard table is only a minimum. Real engines differ:

| Engine | Default | Notes |
|--------|---------|-------|
| PostgreSQL | READ COMMITTED | `READ UNCOMMITTED` behaves as `READ COMMITTED`. `REPEATABLE READ` is snapshot isolation, so no phantoms, but write skew is possible. `SERIALIZABLE` uses serializable snapshot isolation and aborts a conflicting transaction with SQLSTATE `40001`, so the application must retry. |
| MySQL (InnoDB) | REPEATABLE READ | Plain `SELECT` reads a snapshot. Locking reads and writes (`FOR UPDATE`, `UPDATE`) see the latest data and use next-key (gap) locks to limit phantoms. With autocommit off, `SERIALIZABLE` turns plain reads into shared-lock reads. |
| SQL Server | READ COMMITTED (lock-based) | `READ_COMMITTED_SNAPSHOT` makes it row-versioned. It is the default on Azure SQL Database. A separate `SNAPSHOT` level exists. |

Choose the lowest level that protects your invariants. Use `SERIALIZABLE` or explicit locks for write-skew cases, and be ready to retry. PostgreSQL specifics (per-statement versus per-transaction snapshots, SSI, `40001` retries) are in [PostgreSQL question 14](../postgresql/README.md#14-what-are-the-transaction-isolation-levels-and-what-is-ssi), and MongoDB transactions are in [MongoDB question 23](../mongodb/README.md#23-how-do-multi-document-transactions-work-and-what-are-their-limits). To avoid lost updates, use an atomic statement (`SET balance = balance - 10`), a locking read, or a version check (see question 32).

### 32. What are pessimistic and optimistic locking?

Pessimistic locking takes a lock when reading, so others wait.

```sql
BEGIN;
SELECT balance FROM accounts WHERE id = 1 FOR UPDATE;   -- blocks other writers on this row
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
COMMIT;
```

SQL Server has no `FOR UPDATE`. Use table hints such as `WITH (UPDLOCK, ROWLOCK)`, and `READPAST` in place of `SKIP LOCKED`. PostgreSQL and MySQL 8 support `FOR UPDATE NOWAIT` (fail immediately) and `FOR UPDATE SKIP LOCKED` (skip locked rows). `SKIP LOCKED` suits job queues:

```sql
BEGIN;
SELECT id FROM jobs WHERE status = 'queued' ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED;
UPDATE jobs SET status = 'running' WHERE id = :id;   -- :id from the previous result
COMMIT;
```

Optimistic locking takes no lock. It detects conflicts at write time with a version column and retries on failure. It fits low-contention workloads and long user think time. The same idea in DynamoDB uses a conditional write: see [DynamoDB question 16](../aws/dynamodb.md#16-what-is-optimistic-locking).

```sql
UPDATE products
SET price = 120, version = version + 1
WHERE id = 7 AND version = 3;
-- 0 rows affected means someone else changed it: reload and retry
```

### 33. What is a deadlock, and how do you prevent it?

A deadlock happens when transactions hold locks and each waits for a lock the other holds.

```sql
-- Session A                                   -- Session B
BEGIN;                                         BEGIN;
UPDATE accounts SET balance = balance - 10
  WHERE id = 1;                                UPDATE accounts SET balance = balance - 10
                                                 WHERE id = 2;
UPDATE accounts SET balance = balance + 10
  WHERE id = 2;   -- waits for B               UPDATE accounts SET balance = balance + 10
                                                 WHERE id = 1;   -- waits for A: deadlock
```

The database detects the cycle and aborts one transaction, the victim. PostgreSQL checks after `deadlock_timeout` (1 second by default). InnoDB detects immediately by default. SQL Server picks the cheapest transaction to roll back, and `SET DEADLOCK_PRIORITY` can influence it. Error codes: PostgreSQL `40P01`, MySQL 1213, SQL Server 1205.

Prevention:

- Access rows in a consistent order across code paths, for example sort ids before updating.
- Keep transactions short, and do not wait for user input or call external services inside one.
- Index the columns used in `WHERE` clauses, so the engine locks fewer rows (a scan can lock many rows in InnoDB).
- Use a lower isolation level where correct.
- Catch the deadlock error and retry the whole transaction.

To diagnose, use `SHOW ENGINE INNODB STATUS` (MySQL), the server log (PostgreSQL writes deadlock details there), or the deadlock graph in extended events (SQL Server). PostgreSQL lock modes and blocking diagnosis are in [PostgreSQL question 15](../postgresql/README.md#15-which-lock-modes-exist-and-how-do-you-diagnose-blocking).

### 34. What join algorithms does the optimizer choose from?

| Algorithm | How it works | Best when |
|-----------|--------------|-----------|
| Nested loop | For each outer row, look up matches in the inner table | The outer side is small and the inner join column is indexed |
| Hash join | Build a hash table from the smaller input, probe with the other | Large unsorted inputs, equality joins |
| Merge join | Walk two inputs sorted on the join key | Both inputs are already sorted, for example by an index |

MySQL used only nested-loop variants until 8.0.18 added hash join for equi-joins without usable indexes. A hash join needs memory and can spill to disk. Join order matters too, which is why up-to-date statistics are important. If a join is slow, check that the join columns have matching types and indexes.

### 35. What is the difference between clustered and non-clustered indexes?

A clustered index stores the table's rows in the index order, so the table is the index. There is at most one per table.

- **InnoDB (MySQL)**: the primary key is always the clustered index. Secondary indexes store the primary key value as the row pointer, so a wide primary key (for example a long string or random UUID) enlarges every secondary index and causes page splits.
- **SQL Server**: the clustered index is a choice, and the primary key is clustered by default. A table without one is a heap.
- **PostgreSQL**: tables are heaps, and all indexes are secondary and point to a tuple location. `CLUSTER` reorders the table once but does not maintain the order.

A secondary index lookup usually needs a second step to fetch the full row, unless the index covers the query. Sequential keys (identity, time-ordered UUIDs such as UUIDv7) insert at the end of the B-tree. Random UUIDv4 keys insert everywhere and fragment it.

### 36. How do you prevent SQL injection?

SQL injection happens when user input is concatenated into SQL, so the input changes the query structure. The full treatment, including NoSQL and OS command injection, is in [Security question 21](../security/README.md#21-what-is-sql-injection-and-how-do-you-prevent-it).

```javascript
// Vulnerable: email = "' OR '1'='1" returns every user
client.query("SELECT * FROM users WHERE email = '" + email + "'");

// Safe: the value is sent separately from the SQL text
client.query('SELECT * FROM users WHERE email = $1', [email]);
```

SQL-focused defenses, in order of importance:

1. **Parameterized queries** (prepared statements) for every value. Placeholders differ by driver: `$1`, `?`, `@name`.
2. **Allowlist identifiers and keywords.** Table names, column names and `ASC`/`DESC` cannot be parameters, because a parameter is bound as a value after the statement is parsed. Map user choices to a fixed set in code.
3. **Least privilege.** The application account should not own the schema or run as admin, so a successful injection does less damage.
4. **Avoid dynamic SQL inside stored procedures**, or use `sp_executesql` with parameters, `QUOTENAME` (SQL Server), or `format('%I')` / `quote_ident` (PostgreSQL).
5. **Check ORM raw-query APIs.** An ORM is safe only while it parameterizes.

Escaping functions are error-prone and depend on the connection's character set. Input validation is defense in depth, never the main control.

### 37. How do MySQL, PostgreSQL and SQL Server differ in common syntax and behavior?

| Topic | MySQL (InnoDB) | PostgreSQL | SQL Server |
|-------|----------------|------------|------------|
| Row limit | `LIMIT n OFFSET m` | `LIMIT n OFFSET m` or `FETCH FIRST n ROWS ONLY` | `TOP n`, or `OFFSET m ROWS FETCH NEXT n ROWS ONLY` |
| Auto IDs | `AUTO_INCREMENT` | `GENERATED ... AS IDENTITY` (`SERIAL` is legacy) | `IDENTITY(1,1)` |
| Upsert | `ON DUPLICATE KEY UPDATE` | `ON CONFLICT` (and `MERGE` from 15) | `MERGE` |
| Return changed rows | Not supported | `RETURNING` | `OUTPUT` |
| String concat | `CONCAT()` (`\|\|` is OR by default) | `\|\|`, `CONCAT()` | `+`, `CONCAT()` |
| Identifier quoting | Backticks | Double quotes | Brackets or double quotes |
| `FULL OUTER JOIN` | Not supported | Yes | Yes |
| Transactional DDL | No, DDL commits implicitly | Yes | Yes |
| Default isolation | REPEATABLE READ | READ COMMITTED | READ COMMITTED |
| Text comparison | Case-insensitive by default collation | Case-sensitive | Case-insensitive by default collation |
| Partial index | No | Yes | Filtered index |
| Boolean | Alias for `TINYINT(1)` | Real `BOOLEAN` | `BIT` |
| Null ordering in `ASC` | First | Last | First |

Check your version before relying on a feature. Examples: window functions and CTEs arrived in MySQL 8.0, and `CHECK` constraints are enforced from MySQL 8.0.16.

### 38. How do you scale a relational database for reads and writes?

Work through the cheaper options first.

1. **Tune queries and indexes.** Most capacity problems are missing indexes, N+1 queries and unbounded result sets. Use the execution plan (question 28).
2. **Scale up.** More CPU, RAM and faster storage. It is simple and has a ceiling.
3. **Cache** hot reads outside the database, and batch writes. Accept staleness and plan invalidation.
4. **Read replicas** for read-heavy load, reporting and failover. Replication is usually asynchronous, so a replica can lag. A user may not see their own write. Route a user's reads to the primary for a short time after they write, or wait for the replica to catch up. Check lag with `SHOW REPLICA STATUS` (`Seconds_Behind_Source`) in MySQL, or `now() - pg_last_xact_replay_timestamp()` on a PostgreSQL standby. Replicas add no write capacity.
5. **Partitioning** splits one table into parts on the same server by range, list or hash. It helps maintenance (drop an old partition instead of a huge `DELETE`) and lets queries skip partitions when the filter includes the partition key. It does not add servers.
6. **Sharding** splits data across servers by a shard key, such as a tenant or user id. It scales writes, but cross-shard joins and transactions become hard, rebalancing is hard, and a poor key creates hot shards. Tools such as Vitess (MySQL) and Citus (PostgreSQL) exist to help, or use a distributed SQL database.

Move to sharding last. Signs you need more write capacity: sustained high CPU or I/O on the primary, rising lock waits, and replication lag that grows under write load.
