# Hibernate and JPA Interview Questions and Answers

Questions on Hibernate ORM and Jakarta Persistence (JPA), ordered from basic to advanced. Examples use the `jakarta.persistence` namespace, which applies to Hibernate 6 and later. Hibernate 7 implements Jakarta Persistence 3.2 and requires Java 17. Hibernate 6 implements Jakarta Persistence 3.0/3.1 and requires Java 11. Spring Boot 3 uses Hibernate 6.

Related: [Core Java questions](README.md).

## Table of Contents

- [Basic](#basic)
  - [1. What are ORM, JPA, and Hibernate, and how do they relate?](#1-what-are-orm-jpa-and-hibernate-and-how-do-they-relate)
  - [2. What are the core interfaces?](#2-what-are-the-core-interfaces)
  - [3. How do Hibernate and JDBC differ?](#3-how-do-hibernate-and-jdbc-differ)
  - [4. How do you map an entity?](#4-how-do-you-map-an-entity)
  - [5. Which ID generation strategies exist, and which should you use?](#5-which-id-generation-strategies-exist-and-which-should-you-use)
  - [6. How do you configure Hibernate and what does the dialect do?](#6-how-do-you-configure-hibernate-and-what-does-the-dialect-do)
  - [7. What does `hibernate.hbm2ddl.auto` (`ddl-auto`) do, and what should you use?](#7-what-does-hibernatehbm2ddlauto-ddl-auto-do-and-what-should-you-use)
  - [8. What are the entity lifecycle states?](#8-what-are-the-entity-lifecycle-states)
- [Intermediate](#intermediate)
  - [9. What is the persistence context, and what is dirty checking?](#9-what-is-the-persistence-context-and-what-is-dirty-checking)
  - [10. What is the difference between `flush()` and `commit()`?](#10-what-is-the-difference-between-flush-and-commit)
  - [11. What is the difference between `persist()` and `merge()`?](#11-what-is-the-difference-between-persist-and-merge)
  - [12. How do relationships and `mappedBy` work?](#12-how-do-relationships-and-mappedby-work)
  - [13. What are cascade types and `orphanRemoval`?](#13-what-are-cascade-types-and-orphanremoval)
  - [14. What are `FetchType.LAZY` and `EAGER`, and what are the defaults?](#14-what-are-fetchtypelazy-and-eager-and-what-are-the-defaults)
  - [15. What is `LazyInitializationException`, and how do you fix it?](#15-what-is-lazyinitializationexception-and-how-do-you-fix-it)
  - [16. What is the N+1 problem, and how do you fix it?](#16-what-is-the-n1-problem-and-how-do-you-fix-it)
  - [17. How do you write queries: JPQL/HQL, Criteria API, and native SQL?](#17-how-do-you-write-queries-jpqlhql-criteria-api-and-native-sql)
  - [18. How do DTO projections work?](#18-how-do-dto-projections-work)
  - [19. How does `@Transactional` work, and what are its pitfalls?](#19-how-does-transactional-work-and-what-are-its-pitfalls)
  - [20. How do you handle concurrent updates with optimistic and pessimistic locking?](#20-how-do-you-handle-concurrent-updates-with-optimistic-and-pessimistic-locking)
  - [21. How does Hibernate caching work?](#21-how-does-hibernate-caching-work)
- [Advanced](#advanced)
  - [22. How do you do efficient batch processing?](#22-how-do-you-do-efficient-batch-processing)
  - [23. How should you implement `equals()` and `hashCode()` on entities?](#23-how-should-you-implement-equals-and-hashcode-on-entities)
  - [24. How does inheritance mapping work?](#24-how-does-inheritance-mapping-work)
  - [25. How do you audit and intercept changes?](#25-how-do-you-audit-and-intercept-changes)
  - [26. How do you monitor and tune Hibernate?](#26-how-do-you-monitor-and-tune-hibernate)
  - [27. What changed in Hibernate 6 and 7 that matters for migration?](#27-what-changed-in-hibernate-6-and-7-that-matters-for-migration)

---

## Basic

### 1. What are ORM, JPA, and Hibernate, and how do they relate?

ORM (object-relational mapping) maps Java objects to relational tables and generates the SQL. **Jakarta Persistence** (formerly Java Persistence API, JPA) is the specification: annotations, `EntityManager`, JPQL, and the Criteria API. **Hibernate ORM** is the most widely used implementation and adds extras (HQL extensions, `StatelessSession`, `@BatchSize`, `@NaturalId`, Envers). Code written against `jakarta.persistence` stays portable. Code that uses `org.hibernate.*` is Hibernate-specific.

The namespace changed from `javax.persistence` to `jakarta.persistence` with Jakarta EE 9 (Hibernate 6 and Spring Boot 3). Old `javax.persistence` examples do not compile against Hibernate 6 or later.

### 2. What are the core interfaces?

| JPA | Hibernate | Role |
|---|---|---|
| `EntityManagerFactory` | `SessionFactory` | Thread-safe, expensive, one per database. Holds metadata and the second-level cache |
| `EntityManager` | `Session` | Single-threaded unit of work holding the persistence context. Cheap to create. Not thread-safe |
| `EntityTransaction` | `Transaction` | Transaction boundary |
| `TypedQuery` | `Query`/`SelectionQuery`/`MutationQuery` | Query execution |

`Session` extends `EntityManager`, and you can get it with `entityManager.unwrap(Session.class)`. Prefer the JPA API unless you need a Hibernate feature.

```java
import jakarta.persistence.*;

public class Bootstrap {
    public static void main(String[] args) {
        // "demo" is a persistence unit defined in META-INF/persistence.xml
        try (EntityManagerFactory emf = Persistence.createEntityManagerFactory("demo");
             EntityManager em = emf.createEntityManager()) {
            em.getTransaction().begin();
            // work with entities
            em.getTransaction().commit();
        }
    }
}
```

### 3. How do Hibernate and JDBC differ?

JDBC is low-level: you write SQL, manage connections and statements, and map each `ResultSet` row by hand. Hibernate generates SQL from the mapping, maps results to objects, tracks changes (dirty checking), handles relationships and caching, and abstracts database dialects. The cost is a learning curve, hidden SQL (for example N+1 queries), and less control. For bulk or reporting queries that map poorly to entities, use native SQL, a DTO query, or plain JDBC/jOOQ alongside Hibernate.

### 4. How do you map an entity?

An entity is a class annotated with `@Entity` that has an `@Id`. Requirements: a no-argument constructor (at least `protected`), a non-final class (Hibernate creates proxy subclasses), and no `final` persistent fields or methods that need proxying. Persistent state is accessed through fields or getters depending on where `@Id` is placed. Records cannot be entities, but Hibernate 6.2 and later can use records as `@Embeddable` types and for DTO projections.

`@Table` customizes the table name, schema, and constraints. `@Column` sets column name, length, nullability, and so on (`@Basic` is rarely needed). Use `java.time` types directly with no `@Temporal`, and `@Enumerated(EnumType.STRING)` for enums, because `ORDINAL` breaks when the enum order changes.

```java
import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "products", uniqueConstraints = @UniqueConstraint(columnNames = "sku"))
public class Product {
    public enum Status { DRAFT, ACTIVE }

    @Id
    @GeneratedValue(strategy = GenerationType.SEQUENCE, generator = "product_seq")
    @SequenceGenerator(name = "product_seq", sequenceName = "product_seq", allocationSize = 50)
    private Long id;

    @Column(nullable = false, length = 40)
    private String sku;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Status status = Status.DRAFT;

    @Column(nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    @Version
    private long version;

    protected Product() {}               // required by JPA
    public Product(String sku) { this.sku = sku; }

    public Long getId() { return id; }
    public String getSku() { return sku; }
    public void setSku(String sku) { this.sku = sku; }
    public Status getStatus() { return status; }
}
```

### 5. Which ID generation strategies exist, and which should you use?

| Strategy | Behavior | Notes |
|---|---|---|
| `SEQUENCE` | Database sequence, with a pooled optimizer (`allocationSize`, default 50) | Best default on PostgreSQL, Oracle, and others. Supports JDBC batch inserts |
| `IDENTITY` | Auto-increment column | The insert runs immediately on `persist` to learn the ID, which disables JDBC insert batching |
| `AUTO` | Provider picks based on the dialect and ID type | In Hibernate 6, usually a sequence; for `UUID` it generates a UUID |
| `TABLE` | Table-based generator | Slow. Avoid |
| `UUID` | `@UuidGenerator` (Hibernate) or `GenerationType.UUID` (JPA 3.1) | Random UUIDs fragment B-tree indexes. Consider time-ordered UUIDs |
| Assigned | You set the ID | Use `@NaturalId` or assigned IDs for stable business keys |

Keep `allocationSize` in line with the database sequence's `INCREMENT BY`, otherwise IDs overlap or Hibernate validation fails.

### 6. How do you configure Hibernate and what does the dialect do?

Use `persistence.xml` (standalone), or in Spring Boot, `application.properties`. Typical properties:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/app
spring.datasource.username=app
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.open-in-view=false
spring.jpa.properties.hibernate.jdbc.batch_size=50
spring.jpa.properties.hibernate.order_inserts=true
spring.jpa.properties.hibernate.default_batch_fetch_size=32
spring.jpa.properties.hibernate.format_sql=true
logging.level.org.hibernate.SQL=debug
```

The **dialect** tells Hibernate how to generate SQL for a database (types, pagination, sequences). Since Hibernate 6, it is detected from the JDBC connection metadata, so do not set `hibernate.dialect` unless you must. Version-specific dialects such as `PostgreSQL95Dialect` are deprecated and unnecessary. Use `show_sql` only for quick checks, and prefer the `org.hibernate.SQL` logger. Never commit passwords.

### 7. What does `hibernate.hbm2ddl.auto` (`ddl-auto`) do, and what should you use?

It makes Hibernate generate or change the schema at startup. In JPA terms, it corresponds to `jakarta.persistence.schema-generation.database.action`.

| Value | Effect |
|---|---|
| `none` | Do nothing |
| `validate` | Check the schema matches the mapping, fail on mismatch |
| `update` | Try to add missing tables and columns. Never drops or renames. Unreliable |
| `create` | Drop and create at startup |
| `create-drop` | Create at startup, drop at shutdown |

Use `create` or `create-drop` only for tests with an in-memory database. In production use `validate` or `none`, and manage the schema with migration tools such as Flyway or Liquibase. `update` can silently produce a schema that differs from what you expect, and it is not versioned or reviewable.

### 8. What are the entity lifecycle states?

- **Transient (new):** not associated with a persistence context and has no row.
- **Managed (persistent):** attached to a persistence context. Changes are detected and written at flush time.
- **Detached:** was managed, but the context was closed or cleared. Changes are not tracked.
- **Removed:** scheduled for deletion at flush.

| Operation | Effect |
|---|---|
| `persist(e)` | Transient to managed. Schedules an insert |
| `find(Class, id)` | Loads a managed entity, or returns `null` |
| `getReference(Class, id)` | Returns a proxy with no query until you touch it. Throws `EntityNotFoundException` on access if the row is missing |
| `merge(e)` | Copies state onto a managed instance and returns that instance |
| `remove(e)` | Managed to removed |
| `detach(e)`, `clear()` | Stop tracking |
| `refresh(e)` | Reload state from the database |

The Hibernate-specific `Session.save`, `update`, and `saveOrUpdate` were deprecated in Hibernate 6 and removed in 7. `get`, `load`, and `delete` are also deprecated in favor of `find`, `getReference`, and `remove`. Use the JPA methods in new code. Hibernate 7 also no longer allows reattaching a detached entity, so the old `update` pattern must become `merge`.

---

## Intermediate

### 9. What is the persistence context, and what is dirty checking?

The persistence context is the first-level cache: a map of entities by type and ID, scoped to one `EntityManager`/`Session` (usually one transaction). Within it, loading the same ID twice returns the same instance (identity guarantee), so `find` for an already-loaded ID does not hit the database.

On flush, Hibernate compares each managed entity to a snapshot taken at load time (dirty checking) and issues `UPDATE`s for changes, so you do not call `save` after modifying a managed entity. Flush happens on commit, before a query that might be affected (`FlushModeType.AUTO`), and on `flush()`. Large contexts slow flush because every entity is compared, so call `clear()` periodically in batch jobs, or use `StatelessSession`.

```java
import jakarta.persistence.*;

public class DirtyChecking {
    static void rename(EntityManager em, long id, String newSku) {
        em.getTransaction().begin();
        Product p = em.find(Product.class, id);   // managed
        p.setSku(newSku);                          // no explicit save needed
        em.getTransaction().commit();              // UPDATE issued at flush
    }
}
```

### 10. What is the difference between `flush()` and `commit()`?

`flush()` synchronizes pending changes with the database by sending SQL, but the transaction stays open and can still roll back. `commit()` flushes and then makes the changes permanent. Flush is useful to force constraint violations early or before a native query. It does not clear the persistence context, so call `clear()` for that.

### 11. What is the difference between `persist()` and `merge()`?

- `persist(e)` makes a **new** entity managed. The same instance becomes managed, and an ID may be assigned right away. Calling it with a detached entity throws.
- `merge(e)` takes any entity. If the ID exists, it loads the managed copy (with a `SELECT` if not in the context), copies the state of `e` onto it, and **returns the managed copy**. The argument `e` itself does not become managed. If the ID does not exist, it inserts a copy.

The common mistake is continuing to use the argument after `merge`. Also, `merge` overwrites all fields with the detached values, including `null`s from partial DTOs and stale data. With a `@Version` field, a stale detached copy fails with an optimistic lock exception instead of silently overwriting.

```java
Product detached = loadFromSomewhere();
Product managed = em.merge(detached);   // use 'managed' from here
managed.setSku("NEW");                   // tracked
// detached.setSku("X")                  // NOT tracked
```

### 12. How do relationships and `mappedBy` work?

The side with the foreign key is the **owning side** and controls the SQL. The other side uses `mappedBy` and is read-only for the database. The owner is usually the `@ManyToOne` side.

Mappings: `@OneToOne`, `@ManyToOne`, `@OneToMany`, `@ManyToMany`. Use a `Set` or a `List` for collections, and map a `@ManyToMany` link with extra columns as an entity. In bidirectional mappings, update both sides with helper methods so the in-memory graph stays consistent. Unidirectional `@OneToMany` without `mappedBy` creates a join table or extra `UPDATE`s, so use `@ManyToOne` as the owner, or add `@JoinColumn`.

```java
import jakarta.persistence.*;
import java.util.*;

@Entity
public class Post {
    @Id @GeneratedValue private Long id;
    private String title;

    @OneToMany(mappedBy = "post", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Comment> comments = new ArrayList<>();

    public void addComment(Comment c) { comments.add(c); c.setPost(this); }
    public void removeComment(Comment c) { comments.remove(c); c.setPost(null); }
}

@Entity
class Comment {
    @Id @GeneratedValue private Long id;
    private String text;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "post_id")
    private Post post;                       // owning side

    void setPost(Post post) { this.post = post; }
}
```

### 13. What are cascade types and `orphanRemoval`?

Cascading propagates an operation from a parent to its associated entities: `PERSIST`, `MERGE`, `REMOVE`, `REFRESH`, `DETACH`, and `ALL`. Use it only for true parent-child ownership (an order and its lines). Do not cascade `REMOVE` or `ALL` on `@ManyToOne` or `@ManyToMany`, because deleting one entity could delete shared data. `orphanRemoval = true` deletes a child when it is removed from the parent's collection. `ON DELETE CASCADE` in the schema (`@OnDelete`) is a database-level alternative and is faster for large children.

### 14. What are `FetchType.LAZY` and `EAGER`, and what are the defaults?

| Association | Default |
|---|---|
| `@ManyToOne`, `@OneToOne` | `EAGER` |
| `@OneToMany`, `@ManyToMany` | `LAZY` |
| `@Basic` | `EAGER` (lazy basic attributes need bytecode enhancement) |

`EAGER` is a mapping-time decision that applies to every query, so it causes surprise joins and extra selects. Mark all associations `LAZY`, and fetch what a use case needs with a query (`join fetch`) or an entity graph. A lazy `@ManyToOne` is a proxy. A `@OneToOne` on the non-owning side often cannot be lazy without bytecode enhancement.

### 15. What is `LazyInitializationException`, and how do you fix it?

It is thrown when you touch a lazy association or proxy after its `Session` is closed (for example in a controller, after the service method returned). Fixes, best first:

1. Load what you need inside the transaction: `join fetch`, an entity graph, or `@BatchSize`.
2. Return a **DTO** from the service so the web layer never touches entities.
3. Keep the work inside the transaction (service method with `@Transactional`).
4. Last resort: `Hibernate.initialize(x)` inside the transaction.

Avoid "fixes" such as `FetchType.EAGER` everywhere, or `hibernate.enable_lazy_load_no_trans=true` (it opens a new session per lazy load and hides N+1 queries). Spring Boot's Open-Session-In-View (`spring.jpa.open-in-view`, enabled by default) keeps the session open during the web request, which hides the exception but holds a database connection through view rendering. Set it to `false` and design the fetching explicitly.

### 16. What is the N+1 problem, and how do you fix it?

One query loads N parents, then accessing a lazy association on each parent runs one more query per parent, for N+1 queries in total. It is also caused by `EAGER` associations loaded via `find` or JPQL.

Fixes:

```java
// 1. join fetch (good for one collection or for to-one associations)
List<Post> posts = em.createQuery(
    "select distinct p from Post p join fetch p.comments where p.id in :ids", Post.class)
    .setParameter("ids", ids).getResultList();

// 2. entity graph (reusable, keeps the query text clean)
EntityGraph<Post> graph = em.createEntityGraph(Post.class);
graph.addAttributeNodes("comments");
List<Post> withGraph = em.createQuery("select p from Post p", Post.class)
    .setHint("jakarta.persistence.fetchgraph", graph)
    .getResultList();

// 3. batch fetching: loads lazy collections for up to N parents in one IN query
//    @BatchSize(size = 32) on the association, or globally:
//    hibernate.default_batch_fetch_size=32

// 4. DTO projection (select only what the screen needs)
```

Pitfalls:

- Fetching two `List` (bag) collections in one query throws `MultipleBagFetchException` and creates a Cartesian product. Fetch one collection per query, or use a `Set`, or batch fetching.
- `join fetch` of a collection combined with `setMaxResults` makes Hibernate paginate **in memory** (warning HHH90003004). Page the parent IDs first, then fetch by ID, or use batch fetching.
- Detect N+1 in tests by asserting statement counts (Hibernate Statistics, Hypersistence Utils, or datasource-proxy).

### 17. How do you write queries: JPQL/HQL, Criteria API, and native SQL?

- **JPQL** is the standard query language over entities, and **HQL** is Hibernate's superset. Hibernate 6 improved HQL with `UNION`, CTEs, window functions, and `JSON` functions.
- **Criteria API** builds queries in code and suits dynamic filters. It is verbose, so use the JPA metamodel (`Product_`) for type-safety. Hibernate 6 removed the legacy `org.hibernate.Criteria`.
- **Native SQL** is for database-specific features. Map results to entities, DTOs (`@SqlResultSetMapping`), or `Tuple`.

Always bind parameters. Concatenating input into the query string causes SQL/JPQL injection.

```java
// JPQL with named parameters
List<Product> active = em.createQuery(
    "select p from Product p where p.status = :s and p.sku like :prefix order by p.sku",
    Product.class)
    .setParameter("s", Product.Status.ACTIVE)
    .setParameter("prefix", "AB%")
    .setMaxResults(20)
    .getResultList();

// Criteria API
CriteriaBuilder cb = em.getCriteriaBuilder();
CriteriaQuery<Product> cq = cb.createQuery(Product.class);
Root<Product> root = cq.from(Product.class);
cq.select(root).where(cb.equal(root.get("status"), Product.Status.ACTIVE));
List<Product> result = em.createQuery(cq).getResultList();
```

### 18. How do DTO projections work?

Selecting entities loads full managed objects and snapshots. For read-only screens and APIs, select only the columns you need into a DTO. A constructor expression works in JPQL, and Hibernate 6 can also map to a record. In Spring Data JPA you can use interface-based or record-based projections.

```java
public record ProductView(String sku, Product.Status status) {}

List<ProductView> views = em.createQuery(
    "select new com.example.ProductView(p.sku, p.status) from Product p", ProductView.class)
    .getResultList();
```

DTO queries skip dirty checking and the first-level cache, avoid lazy-loading problems, and usually produce simpler SQL.

### 19. How does `@Transactional` work, and what are its pitfalls?

In Spring, `@Transactional` is implemented by a proxy (AOP) that opens a transaction before the method and commits or rolls back after it. Pitfalls:

- **Self-invocation:** calling a `@Transactional` method from another method in the same class bypasses the proxy, so no transaction starts.
- **Visibility:** only public methods on Spring-managed beans are reliably advised. The class must not be `final` for class-based proxies.
- **Rollback rules:** by default, only unchecked exceptions (`RuntimeException`, `Error`) roll back. A checked exception commits unless you set `rollbackFor`.
- **Swallowed exceptions:** catching the exception inside the method prevents rollback. When an inner `@Transactional` method (joining the same transaction) throws, the transaction is marked rollback-only, and the outer commit fails with `UnexpectedRollbackException`.
- **Propagation:** the default `REQUIRED` joins the existing transaction. `REQUIRES_NEW` suspends it and uses a second connection, so it can deadlock with a pool of size one.
- **Scope:** do not call remote services or wait on user input inside a transaction. It holds a connection and locks.
- **Threads:** the transaction is bound to the current thread, and a new thread, `@Async`, or a `CompletableFuture` task does not share it.
- **`readOnly = true`:** a hint that lets Spring and Hibernate skip dirty checking (flush mode `MANUAL`) and lets the driver route to replicas. It is not a security guard.
- **Isolation:** the default is the database default (READ COMMITTED on PostgreSQL and Oracle, REPEATABLE READ on MySQL InnoDB).

```java
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class OrderService {
    private final PaymentClient payments;
    private final OrderRepository orders;

    OrderService(PaymentClient payments, OrderRepository orders) {
        this.payments = payments;
        this.orders = orders;
    }

    // Charge first (remote call, no open transaction), then write.
    public void checkout(long orderId) {
        PaymentReceipt receipt = payments.charge(orderId);
        save(orderId, receipt);
    }

    @Transactional(rollbackFor = Exception.class)
    public void save(long orderId, PaymentReceipt receipt) {
        orders.markPaid(orderId, receipt.id());
    }
}
// Pitfall: checkout() calls save() on 'this', so the proxy is bypassed and
// @Transactional is ignored here. Put save() in another bean, or use TransactionTemplate.
interface PaymentClient { PaymentReceipt charge(long orderId); }
interface OrderRepository { void markPaid(long orderId, String receiptId); }
record PaymentReceipt(String id) {}
```

### 20. How do you handle concurrent updates with optimistic and pessimistic locking?

**Optimistic locking** assumes conflicts are rare. Add a `@Version` field (`long`, `int`, or `Instant`). Hibernate adds `where version = ?` to each `UPDATE` and increments the version. If zero rows match, it throws `OptimisticLockException` (`ObjectOptimisticLockingFailureException` in Spring), and the caller retries or reports a conflict. It needs no database locks and works across requests when the version is sent back to the client. Bulk JPQL updates bypass it unless you write `update versioned`.

**Pessimistic locking** locks rows in the database (`SELECT ... FOR UPDATE`) and suits high-contention hot rows. `PESSIMISTIC_WRITE` blocks other writers and locking readers, and `PESSIMISTIC_READ` is a shared lock. Always set a lock timeout (hint `jakarta.persistence.lock.timeout`). `SKIP LOCKED` (Hibernate hint or `LockOptions`) suits work queues. Keep the transaction short, and lock rows in a consistent order to avoid deadlocks.

```java
// Optimistic: @Version field on the entity (see Product above)
try {
    em.getTransaction().begin();
    Product p = em.find(Product.class, id);
    p.setSku("X");
    em.getTransaction().commit();           // may throw OptimisticLockException
} catch (OptimisticLockException e) {
    // reload and retry, or return 409 Conflict
}

// Pessimistic
Product locked = em.find(Product.class, id, LockModeType.PESSIMISTIC_WRITE,
    java.util.Map.of("jakarta.persistence.lock.timeout", 3000));
```

### 21. How does Hibernate caching work?

- **First-level cache:** the persistence context. Always on, per session, not shareable.
- **Second-level cache:** shared across sessions in the `SessionFactory`. Disabled by default. Enable it with `hibernate.cache.use_second_level_cache=true`, a JCache provider (Ehcache, Infinispan, Caffeine through JCache), `jakarta.persistence.sharedCache.mode=ENABLE_SELECTIVE`, and `@Cacheable` (JPA) or `@Cache` (Hibernate) on entities and collections. Choose a concurrency strategy: `READ_ONLY`, `NONSTRICT_READ_WRITE`, `READ_WRITE`, or `TRANSACTIONAL`. It caches entity state by ID and does not cache query results by default.
- **Query cache:** caches the list of IDs for a query and its parameters (`hibernate.cache.use_query_cache=true` and `setCacheable(true)`). It is invalidated whenever any table in the query changes, so it only helps for read-mostly tables.

Use the second-level cache only for read-heavy reference data. In a cluster, it needs a distributed or invalidating provider. Bulk updates and external writers can leave it stale.

---

## Advanced

### 22. How do you do efficient batch processing?

- Enable JDBC batching: `hibernate.jdbc.batch_size=50`, `hibernate.order_inserts=true`, `hibernate.order_updates=true`. `IDENTITY` IDs disable insert batching, so use `SEQUENCE`.
- Flush and clear the persistence context every batch so it does not grow without bound.
- For bulk updates and deletes, use a single JPQL/SQL statement. These bypass the persistence context, so entities already loaded become stale, and `@Version` is not incremented. Call `clear()` afterwards.
- `StatelessSession` has no persistence context, no dirty checking, no first or second-level caching, and no cascading. It suits large inserts and reads. You must call `insert`, `update`, and `delete` explicitly.
- Stream large reads with `getResultStream()` or `ScrollableResults`, and set a fetch size.

```java
import jakarta.persistence.*;
import java.util.List;

public class BatchInsert {
    static void insertAll(EntityManager em, List<Product> products) {
        int batch = 50;
        em.getTransaction().begin();
        for (int i = 0; i < products.size(); i++) {
            em.persist(products.get(i));
            if ((i + 1) % batch == 0) {
                em.flush();
                em.clear();
            }
        }
        em.getTransaction().commit();
    }
}

// StatelessSession (Hibernate-specific)
// try (StatelessSession ss = sessionFactory.openStatelessSession()) {
//     Transaction tx = ss.beginTransaction();
//     for (Product p : products) ss.insert(p);
//     tx.commit();
// }
```

### 23. How should you implement `equals()` and `hashCode()` on entities?

Entities live in `Set`s, in the persistence context, and in collections, so identity matters. (The general contract is in [equals and hashCode](README.md#10-what-is-the-contract-between-equals-and-hashcode).) Options:

- Use a **business key** (`@NaturalId`, such as an email or SKU) that is immutable and unique.
- Use the **ID**, but handle the transient case: before `persist`, the ID may be `null`, and the hash code must not change after assignment. A common pattern is a constant `hashCode()` (`getClass().hashCode()`) with an `equals` that compares non-null IDs. The cost is that all entities in a `HashSet` collide.
- Compare via `Hibernate.getClass(this)` or `instanceof` (not `getClass()`) because proxies are subclasses.
- Do not include lazy associations in `equals`, `hashCode`, or `toString`. Lombok `@Data` and `@EqualsAndHashCode` on entities trigger lazy loading and infinite recursion on bidirectional associations, so avoid them on entities.

### 24. How does inheritance mapping work?

| Strategy | Layout | Trade-off |
|---|---|---|
| `SINGLE_TABLE` (default) | One table plus a discriminator column | Fastest queries, but subclass columns must be nullable |
| `JOINED` | One table per class, joined | Normalized, but needs joins |
| `TABLE_PER_CLASS` | One table per concrete class | Polymorphic queries use `UNION`. Rarely recommended |
| `@MappedSuperclass` | Not an entity. Shares fields only (IDs, audit columns) | No polymorphic queries |

Prefer composition or `@MappedSuperclass` for shared fields, and use entity inheritance sparingly. Use `@Embeddable` for value objects (an address, a money amount).

### 25. How do you audit and intercept changes?

- JPA lifecycle callbacks (`@PrePersist`, `@PreUpdate`, `@PostLoad`) on entities or listeners (`@EntityListeners`) for timestamps. Spring Data offers `@CreatedDate` and `@LastModifiedDate` with `@EnableJpaAuditing`.
- Hibernate `Interceptor` or event listeners (`PreInsertEvent`, `PostUpdateEvent`) for cross-cutting behavior.
- **Hibernate Envers** (`@Audited`) stores a revision history of entity changes in `_AUD` tables and lets you query past versions.
- For soft deletes, Hibernate 6.4 and later provides `@SoftDelete`. Older versions use `@SQLDelete` plus `@SQLRestriction` (previously `@Where`).

### 26. How do you monitor and tune Hibernate?

- Log SQL with the `org.hibernate.SQL` logger and bind values with `org.hibernate.orm.jdbc.bind` (a trace logger in Hibernate 6) rather than `show_sql`.
- Enable statistics (`hibernate.generate_statistics=true`) to read counters for queries, entity loads, cache hits, and slow queries (`hibernate.session.events.log.LOG_QUERIES_SLOWER_THAN_MS`). Statistics have a small overhead, so use them selectively in production.
- In tests, assert query counts to catch N+1 regressions.
- Check that indexes exist for foreign keys and filter columns. Hibernate does not create indexes for foreign keys automatically.
- Use `EXPLAIN` on the generated SQL, and use database-level pagination (`setFirstResult`/`setMaxResults`) rather than loading everything.

```java
import org.hibernate.SessionFactory;
import org.hibernate.stat.Statistics;

public class Stats {
    static void report(jakarta.persistence.EntityManagerFactory emf) {
        Statistics stats = emf.unwrap(SessionFactory.class).getStatistics();
        System.out.println("queries=" + stats.getQueryExecutionCount()
            + " entityLoads=" + stats.getEntityLoadCount()
            + " l2hits=" + stats.getSecondLevelCacheHitCount());
    }
}
```

### 27. What changed in Hibernate 6 and 7 that matters for migration?

- **Hibernate 6:** `javax.*` becomes `jakarta.*`. The query engine (SQM) was rewritten, which makes some HQL stricter (for example in implicit joins and type checks). Dialects are detected automatically. The legacy `org.hibernate.Criteria` is removed. ID generation defaults changed (sequences with `allocationSize` 50 as the default for `AUTO`, and a per-entity sequence naming convention). Some types map differently (for example `Instant` and `Duration` map to different column types). Review schema validation output carefully.
- **Hibernate 7:** implements Jakarta Persistence 3.2, requires Java 17, removes `Session.save/update/saveOrUpdate`, no longer allows reattaching detached entities, and adds Jakarta Data support. It is licensed under Apache 2.0.

Migrate in two steps (5 to 6, then 6 to 7), run the full test suite and compare the generated SQL and schema at each step. This summary comes from the project's migration guides, so check the version-specific guide for the exact list before you upgrade.
