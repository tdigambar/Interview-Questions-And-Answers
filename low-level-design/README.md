# Low-Level Design and Backend Machine Coding

A guide for senior and lead engineers preparing for low-level design (LLD) and backend machine-coding rounds. Part 1 is the approach, Part 2 has 16 worked problems with complete TypeScript that runs on Node, and Part 3 has 32 short interview questions with answers. Every code sample in this folder was executed, and the output shown is the real output.

Related: [Design Patterns](../design-patterns/README.md), [SOLID](../solid/README.md), [OOP](../oop/README.md), [System Design](../system-design/README.md), [Machine Coding](../machine-coding/README.md), [Study Guide](../study-guide/README.md)

## Table of Contents

- [How to Use This Guide](#how-to-use-this-guide)
- [Part 1: Approach](#part-1-approach)
  - [What the Round Looks Like](#what-the-round-looks-like)
  - [Step-by-Step Framework](#step-by-step-framework)
  - [90-Minute Time Box](#90-minute-time-box)
  - [What to Say Out Loud](#what-to-say-out-loud)
  - [How Interviewers Grade](#how-interviewers-grade)
  - [Common Mistakes](#common-mistakes)
  - [Code-Quality Checklist](#code-quality-checklist)
  - [SOLID and Patterns, Pragmatically](#solid-and-patterns-pragmatically)
  - [Modeling Toolkit](#modeling-toolkit)
  - [Concurrency in Node and in Java](#concurrency-in-node-and-in-java)
  - [Suggested Project Layout for a Machine-Coding Round](#suggested-project-layout-for-a-machine-coding-round)
- [Part 2: Problems](#part-2-problems)
  - [1. Parking Lot](#1-parking-lot)
  - [2. Cache with Pluggable Eviction Policies (LRU, LFU, FIFO)](#2-cache-with-pluggable-eviction-policies-lru-lfu-fifo)
  - [3. Rate Limiter and Express Middleware](#3-rate-limiter-and-express-middleware)
  - [4. In-Memory Key-Value Store with TTL](#4-in-memory-key-value-store-with-ttl)
  - [5. Pub/Sub Event Bus](#5-pubsub-event-bus)
  - [6. Notification Service](#6-notification-service)
  - [7. Logger Framework](#7-logger-framework)
  - [8. Elevator System](#8-elevator-system)
  - [9. Vending Machine](#9-vending-machine)
  - [10. Movie Ticket Booking with Seat Locking](#10-movie-ticket-booking-with-seat-locking)
  - [11. Splitwise](#11-splitwise)
  - [12. Task Scheduler and Job Queue](#12-task-scheduler-and-job-queue)
  - [13. Text Editor with Undo and Redo](#13-text-editor-with-undo-and-redo)
  - [14. In-Memory File System](#14-in-memory-file-system)
  - [15. Payment Wallet with Idempotency and Ledger](#15-payment-wallet-with-idempotency-and-ledger)
  - [16. Promise-Based Retry and Circuit Breaker](#16-promise-based-retry-and-circuit-breaker)
- [Pattern Map](#pattern-map)
- [Part 3: Short Interview Questions](#part-3-short-interview-questions)
  - [1. What is low-level design, and how does it differ from system design?](#1-what-is-low-level-design-and-how-does-it-differ-from-system-design)
  - [2. How do you start an LLD problem?](#2-how-do-you-start-an-lld-problem)
  - [3. How do you design for extensibility?](#3-how-do-you-design-for-extensibility)
  - [4. When should you not use a design pattern?](#4-when-should-you-not-use-a-design-pattern)
  - [5. Which patterns appear most often in LLD rounds?](#5-which-patterns-appear-most-often-in-lld-rounds)
  - [6. Composition or inheritance?](#6-composition-or-inheritance)
  - [7. Anemic or rich domain model?](#7-anemic-or-rich-domain-model)
  - [8. How do you model a state machine?](#8-how-do-you-model-a-state-machine)
  - [9. State pattern or transition table?](#9-state-pattern-or-transition-table)
  - [10. How do you handle concurrency in a booking system?](#10-how-do-you-handle-concurrency-in-a-booking-system)
  - [11. Optimistic or pessimistic locking?](#11-optimistic-or-pessimistic-locking)
  - [12. When do you need a distributed lock, and what are the risks?](#12-when-do-you-need-a-distributed-lock-and-what-are-the-risks)
  - [13. Is Node code thread-safe? What is an async race condition?](#13-is-node-code-thread-safe-what-is-an-async-race-condition)
  - [14. How do you make an operation idempotent?](#14-how-do-you-make-an-operation-idempotent)
  - [15. How do you design for retries?](#15-how-do-you-design-for-retries)
  - [16. How do you test LLD code?](#16-how-do-you-test-lld-code)
  - [17. How do you do dependency injection without a framework?](#17-how-do-you-do-dependency-injection-without-a-framework)
  - [18. How do you model money?](#18-how-do-you-model-money)
  - [19. How do you handle time in a design?](#19-how-do-you-handle-time-in-a-design)
  - [20. How do you generate IDs?](#20-how-do-you-generate-ids)
  - [21. How do you design error handling?](#21-how-do-you-design-error-handling)
  - [22. How do you structure a Node service (controller, service, repository)?](#22-how-do-you-structure-a-node-service-controller-service-repository)
  - [23. What are hexagonal and clean architecture?](#23-what-are-hexagonal-and-clean-architecture)
  - [24. What is a DDD aggregate, and how do you choose boundaries?](#24-what-is-a-ddd-aggregate-and-how-do-you-choose-boundaries)
  - [25. Entity or value object?](#25-entity-or-value-object)
  - [26. How do you apply SOLID without over-engineering in 90 minutes?](#26-how-do-you-apply-solid-without-over-engineering-in-90-minutes)
  - [27. How do you replace a growing switch or if-else chain?](#27-how-do-you-replace-a-growing-switch-or-if-else-chain)
  - [28. Where does validation belong?](#28-where-does-validation-belong)
  - [29. How do you design an in-memory repository so it can move to a database later?](#29-how-do-you-design-an-in-memory-repository-so-it-can-move-to-a-database-later)
  - [30. Observer, pub/sub, and Node's EventEmitter: how do they differ?](#30-observer-pubsub-and-nodes-eventemitter-how-do-they-differ)
  - [31. The interviewer says "now make it distributed". What do you do?](#31-the-interviewer-says-now-make-it-distributed-what-do-you-do)
  - [32. What do you do when you are running out of time?](#32-what-do-you-do-when-you-are-running-out-of-time)
- [Further Reading](#further-reading)

## How to Use This Guide

- Read Part 1 once, then practice Part 2 problems under a 60 to 90 minute timer. Do not read the solution first: sketch your own classes, then compare.
- Code is TypeScript using only erasable syntax (no enums, no constructor parameter properties), so it runs directly on Node 22.18 or newer with `node file.ts`. On older Node use `npx tsx file.ts`.
- Each sample is a single file with a demo at the bottom. Copy it to a folder and run it.
- Java notes appear where the design maps differently (locks, executors, `BigDecimal`). The class structure is the same in both languages, so the same answer works in a Java round.
- For the pattern definitions see [Design Patterns](../design-patterns/README.md), for the principles see [SOLID](../solid/README.md), and for object-oriented basics see [OOP](../oop/README.md).

## Part 1: Approach

### What the Round Looks Like

- Length: 60 to 120 minutes, on your own laptop or a shared editor.
- Input: a short problem statement ("design a parking lot", "build a rate limiter"). Requirements are intentionally incomplete.
- Output: working code that compiles and runs, a demo or tests that prove it, and a design you can explain. Some companies want a UML-style class diagram first; others only run the code.
- Two variants: an LLD round is discussion plus class skeletons and key methods. A machine-coding round expects a runnable program with no frameworks, often in memory, with extensibility questions at the end.
- The interviewer reads your code. Naming, structure, and small clean methods count as much as the algorithm.

### Step-by-Step Framework

1. Clarify requirements (5 to 10 minutes). Ask what is in and out of scope. Write down 4 to 6 functional requirements and 2 or 3 non-functional ones (concurrency, persistence, extensibility). Confirm them.
2. List entities and relationships. Underline the nouns in the requirements. Decide which are entities (identity, lifecycle), which are value objects (money, time range), and which are services (behavior without state).
3. Define the public API first. Write the method signatures a caller would use (`park(vehicle)`, `unpark(ticket)`). This is the contract you will not change while coding.
4. Sketch the class diagram. Boxes, key fields, and arrows are enough. Agree on it before coding.
5. Pick patterns only where a requirement demands variation. "Pricing will change" suggests Strategy. "Behavior depends on state" suggests State. If nothing varies, use a plain class.
6. Implement the core path first. Get one end-to-end scenario working, then add edge cases. Use in-memory maps for storage.
7. Handle concurrency and failure deliberately. State what can interleave (async awaits in Node, threads in Java) and where the atomic section is.
8. Prove it works. Finish with a runnable demo that prints results, plus a few assertions for edge cases.
9. Discuss extensions. Interviewers ask "what if" questions; point to where the change would go.

### 90-Minute Time Box

| Minutes | Activity | Output |
| --- | --- | --- |
| 0 to 10 | Clarify requirements, state assumptions | Written list of requirements |
| 10 to 20 | Entities, API, class diagram | Diagram and method signatures |
| 20 to 25 | Confirm design with the interviewer | Go-ahead, agreed scope |
| 25 to 65 | Implement core flow, then edge cases | Working code |
| 65 to 80 | Demo, assertions, fix bugs | Printed output, passing checks |
| 80 to 90 | Extensions, trade-offs, complexity | Verbal answers, small edits |

If time runs short, cut features and keep the demo. A smaller program that runs beats a larger one that does not. For 60-minute rounds halve each block and skip the diagram polish.

### What to Say Out Loud

- State assumptions: "I will treat money as integer cents and keep storage in memory."
- Narrate decisions with the reason: "Pricing is a strategy because rates change often. Spot selection stays a simple method until you ask for another rule."
- Name the trade-off: "A scan is O(n) here. With a heap it is O(log n). I will start with the scan and note it."
- Call out what you are deferring: "I will skip persistence and authentication and mention where they plug in."
- When stuck, say what you are considering instead of going silent.

### How Interviewers Grade

| Area | What they look for |
| --- | --- |
| Working code | It runs, the demo shows correct results, no hand-waving |
| Modeling | Clear entities, sensible responsibilities, no god class |
| Extensibility | New variant (vehicle type, payment method) needs a new class, not edits all over |
| Edge cases | Invalid input, duplicates, empty and full states, failures, concurrency |
| Code quality | Naming, small methods, no duplication, consistent error handling |
| Tests | At least a demo with assertions, deterministic (injected clock and ids) |
| Communication | Clarifying questions, trade-offs, reaction to hints |
| Pragmatism | Patterns used for a reason, not for decoration |

### Common Mistakes

- Over-engineering: abstract factories and five interfaces for a problem that needs two classes. Each pattern must answer "what changes here?"
- No running demo. Unrunnable code is the most common reason for rejection in machine-coding rounds.
- Starting to code before agreeing on requirements, then discovering a missed case at minute 60.
- Using floating point for money, or `Date.now()` and `Math.random()` directly in logic so nothing is testable.
- God class: one `Manager` with all state and methods. Split by responsibility.
- Public mutable state and getters that expose internal collections.
- Silent failures: returning `null` or `false` for different error causes.
- Ignoring concurrency until asked, then saying "I would add a lock" with no idea where.
- Gold-plating: adding auth, persistence, and a REST layer nobody asked for, while core edge cases are untested.
- Copy-pasted switch statements on a type field in several places.

### Code-Quality Checklist

- Names say what a thing is or does. No `Manager`, `Helper`, or `Util` unless unavoidable.
- Each class has one reason to change. Each method does one thing and fits on a screen.
- Dependencies are passed in through the constructor (clock, id generator, repository, strategies).
- No static mutable state and no hidden singletons.
- Inputs are validated at the boundary, and errors are typed (`SeatUnavailableError`), not strings.
- Collections are not exposed. Return copies or read-only views.
- State changes happen in one place, and invariants are checked there (for example, shares sum to total).
- Operations that can fail validate everything first, then mutate (all-or-nothing).
- There is a demo that prints output and assertions for edge cases.
- Complexity is stated for the main operations.

### SOLID and Patterns, Pragmatically

- Single responsibility: split when two parts change for different reasons (pricing versus spot allocation), not for line count.
- Open/closed: make the likely axis of change pluggable (strategy, handler list, registry). Leave everything else concrete.
- Liskov: if a subclass throws "not supported" for an inherited method, the hierarchy is wrong; prefer composition.
- Interface segregation: small interfaces with one to three methods, defined by the consumer (`Clock`, `Channel`).
- Dependency inversion: depend on interfaces for things you will fake in tests or swap (storage, time, network).
- Rule of three: duplicate once, abstract on the third occurrence.
- Patterns that appear most: Strategy (pricing, eviction, limiting), State (vending, orders), Observer (events), Command (undo, jobs), Composite (file system), Factory (creating variants), Chain of Responsibility (logging, middleware), Decorator (adding behavior), Builder (complex construction). See [Design Patterns](../design-patterns/README.md) for each.
- Say "I would not add a pattern here yet, because nothing varies" when true. Interviewers value that judgment.

### Modeling Toolkit

Reusable conventions for money, ids, time, errors, immutability, dependency injection, and in-memory repositories. The block below runs as shown.

- Money: integer minor units (cents). Never floats. Split with an explicit remainder rule. Java: `long` cents or `BigDecimal`.
- Time: inject a `Clock`. Store timestamps as epoch milliseconds or `Date`; format at the edge.
- IDs: inject an `IdGenerator`. Tests use sequential ids; production uses UUIDs (`crypto.randomUUID()`). Use string ids with a prefix and brand types if you want type safety.
- Errors: a small hierarchy of typed domain errors with a stable `code`. Throw for exceptional cases, return a result for expected outcomes you want the caller to branch on.
- Immutability: `readonly` fields, `Object.freeze` for value objects, return new objects instead of mutating.
- Dependency injection: constructor parameters, no container needed in a 90-minute round.
- In-memory repository: a `Map` behind an interface (`save`, `findById`). Copy on read and write so callers cannot mutate stored data by accident.

```ts
import assert from 'node:assert/strict';

class DomainError extends Error {
  readonly code: string;
  constructor(code: string, message: string) { super(message); this.code = code; }
}

// Value object: immutable, integer cents, same-currency arithmetic.
class Money {
  readonly cents: number;
  readonly currency: string;
  private constructor(cents: number, currency: string) {
    this.cents = cents; this.currency = currency; Object.freeze(this);
  }
  static of(cents: number, currency = 'USD'): Money {
    if (!Number.isSafeInteger(cents)) throw new DomainError('INVALID_MONEY', `not an integer: ${cents}`);
    return new Money(cents, currency);
  }
  plus(o: Money): Money {
    if (o.currency !== this.currency) throw new DomainError('CURRENCY_MISMATCH', `${this.currency} vs ${o.currency}`);
    return Money.of(this.cents + o.cents, this.currency);
  }
  times(n: number): Money { return Money.of(this.cents * n, this.currency); }
  split(n: number): Money[] { // first (cents % n) parts get one extra cent
    const base = Math.floor(this.cents / n);
    const extra = this.cents - base * n;
    return Array.from({ length: n }, (_, i) => Money.of(base + (i < extra ? 1 : 0), this.currency));
  }
  toString(): string { return `${(this.cents / 100).toFixed(2)} ${this.currency}`; }
}

interface Clock { now(): Date }
interface IdGenerator { next(): string }
class SequentialIds implements IdGenerator {
  private n = 0;
  private prefix: string;
  constructor(prefix: string) { this.prefix = prefix; }
  next() { return `${this.prefix}${++this.n}`; }
}

// Entities are stored as plain data; Money lives in the domain layer.
interface Order { readonly id: string; readonly customerId: string; readonly totalCents: number; readonly currency: string; readonly createdAt: string }

class InMemoryRepository<T extends { id: string }> {
  private rows = new Map<string, T>();
  async save(e: T): Promise<void> { this.rows.set(e.id, structuredClone(e)); }
  async findById(id: string): Promise<T | undefined> {
    const r = this.rows.get(id);
    return r ? structuredClone(r) : undefined;
  }
}

class OrderService {
  private repo: InMemoryRepository<Order>;
  private clock: Clock;
  private ids: IdGenerator;
  constructor(repo: InMemoryRepository<Order>, clock: Clock, ids: IdGenerator) {
    this.repo = repo; this.clock = clock; this.ids = ids;
  }
  async place(customerId: string, lines: { price: Money; qty: number }[]): Promise<Order> {
    if (lines.length === 0) throw new DomainError('EMPTY_ORDER', 'an order needs at least one line');
    const total = lines.reduce((sum, l) => sum.plus(l.price.times(l.qty)), Money.of(0));
    const order: Order = { id: this.ids.next(), customerId, totalCents: total.cents, currency: total.currency, createdAt: this.clock.now().toISOString() };
    await this.repo.save(order);
    return order;
  }
}

const clock: Clock = { now: () => new Date('2026-12-01T10:00:00Z') };
const svc = new OrderService(new InMemoryRepository<Order>(), clock, new SequentialIds('ord-'));
const order = await svc.place('c1', [{ price: Money.of(1999), qty: 2 }, { price: Money.of(501), qty: 1 }]);
console.log(order.id, Money.of(order.totalCents).toString(), order.createdAt);
console.log('split 10.00 three ways:', Money.of(1000).split(3).map(String).join(' | '));
try { await svc.place('c1', []); } catch (e) { console.log('error code:', (e as DomainError).code); }
assert.equal(Money.of(1000).split(3).reduce((s, m) => s + m.cents, 0), 1000);
assert.throws(() => Money.of(0.1 + 0.2), DomainError);
```

Output:

```text
ord-1 44.99 USD 2026-12-01T10:00:00.000Z
split 10.00 three ways: 3.34 USD | 3.33 USD | 3.33 USD
error code: EMPTY_ORDER
```

### Concurrency in Node and in Java

- Node runs your JavaScript on one thread. A synchronous block, with no `await` inside, cannot be interrupted. That makes check-then-act safe inside one synchronous function.
- The danger is async interleaving. After any `await`, other requests may have run and changed state. A balance checked before an `await` can be stale after it. Fix: do the `await` first, then check and update in one synchronous block, or use a version check.
- Shared state in Node is also shared across requests of the same process, but not across processes or instances. Two instances need a database constraint, a row lock, or a distributed lock.
- Worker threads and `SharedArrayBuffer` need `Atomics`. This is rare in interview problems.
- Java runs many threads. Check-then-act needs `synchronized`, `ReentrantLock`, `ConcurrentHashMap.compute`, atomics (`AtomicLong`, `compareAndSet`), or a single-thread executor that owns the state.
- Both languages: prefer designs that avoid locks. Make state owned by one component, make operations idempotent, and put the final guard in the database (a unique constraint or a conditional `UPDATE`).
- Java types map as: `Map` to `ConcurrentHashMap`, `Set` to `ConcurrentHashMap.newKeySet()`, `Promise` to `CompletableFuture`, async function to a task on an `ExecutorService`, `setTimeout` to `ScheduledExecutorService`.

### Suggested Project Layout for a Machine-Coding Round

```text
src/
  domain/        entities, value objects, domain errors (no I/O)
  services/      use cases that coordinate entities
  repositories/  interfaces plus in-memory implementations
  strategies/    pluggable rules (pricing, selection, eviction)
  index.ts       demo and assertions
```

For a 60-minute round a single file with clear sections is fine. Split into files only if time allows; do not spend minutes on folders.

## Part 2: Problems

Each problem has requirements, clarifying questions, a mermaid class diagram, design decisions, a complete runnable implementation with real output, extensions, and complexity. Start with parking lot, cache, rate limiter, and booking, which cover most of what interviewers ask.

### 1. Parking Lot

Full write-up: [Parking Lot](problems/01-parking-lot.md). Strategy for pricing and spot selection, injected clock, typed errors, integer cents. Follow-ups: multiple entrances, reserved spots, tiered pricing.

### 2. Cache with Pluggable Eviction Policies (LRU, LFU, FIFO)

Full write-up: [Cache with Eviction Policies](problems/02-cache-eviction-policies.md). Strategy pattern separating storage from policy. The data structures for LRU and LFU are in [DSA](../dsa/README.md#35-how-do-you-design-an-lru-cache); this page covers the design angle.

### 3. Rate Limiter and Express Middleware

Full write-up: [Rate Limiter](problems/03-rate-limiter.md). Token bucket and sliding window behind one interface, `Retry-After` handling, middleware, and the Redis Lua version for many instances.

### 4. In-Memory Key-Value Store with TTL

Full write-up: [Key-Value Store with TTL](problems/04-key-value-store-ttl.md). Lazy plus active expiry with a min-heap, stale heap entries, one sweeper timer.

### 5. Pub/Sub Event Bus

Full write-up: [Pub/Sub Event Bus](problems/05-pubsub-event-bus.md). Observer with wildcard topics, async handlers, failure isolation, dead letters.

### 6. Notification Service

Full write-up: [Notification Service](problems/06-notification-service.md). Channels as strategies, templates, preferences, retry with backoff, dedupe key.

### 7. Logger Framework

Full write-up: [Logger Framework](problems/07-logger-framework.md). Chain of responsibility for filtering and redaction, appenders and formatters, child loggers.

### 8. Elevator System

Full write-up: [Elevator System](problems/08-elevator-system.md). SCAN algorithm per car, dispatch strategy, tick-based simulation.

### 9. Vending Machine

Full write-up: [Vending Machine](problems/09-vending-machine.md). State pattern, change-making, all-or-nothing sales.

### 10. Movie Ticket Booking with Seat Locking

Full write-up: [Movie Ticket Booking](problems/10-movie-ticket-booking.md). Holds with expiry, idempotent confirm, async race demonstration, and the SQL and Redis versions of the lock. The same design fits hotel rooms and flights.

### 11. Splitwise

Full write-up: [Splitwise](problems/11-splitwise.md). Split strategies with exact remainder handling, net balances, greedy debt simplification.

### 12. Task Scheduler and Job Queue

Full write-up: [Job Queue](problems/12-job-queue-scheduler.md). Priorities, delayed jobs, worker pool, exponential backoff, dead-letter list, virtual time.

### 13. Text Editor with Undo and Redo

Full write-up: [Text Editor](problems/13-text-editor-undo-redo.md). Command for reversible edits, Memento for checkpoints, macro commands.

### 14. In-Memory File System

Full write-up: [File System](problems/14-file-system.md). Composite pattern, path resolution, lazy traversal with generators.

### 15. Payment Wallet with Idempotency and Ledger

Full write-up: [Payment Wallet](problems/15-payment-wallet.md). Double-entry ledger, idempotency keys with in-flight dedupe, refund as reversal. Domain background in [Payments](../payments/README.md).

### 16. Promise-Based Retry and Circuit Breaker

Full write-up: [Retry and Circuit Breaker](problems/16-retry-circuit-breaker.md). Backoff with full jitter, a three-state breaker, and how to compose them.

## Pattern Map

| Pattern | Where it is used in this guide |
| --- | --- |
| Strategy | Parking lot (pricing, selection), cache eviction, rate limiter, notification channels, splitwise splits, elevator dispatch |
| State | Vending machine, order state machine (Part 3) |
| Observer / Pub-Sub | Event bus, notification triggers, expiry events |
| Command | Text editor, job queue |
| Memento | Text editor checkpoints |
| Composite | File system, macro command |
| Chain of Responsibility | Logger handlers, Express middleware |
| Decorator | Metrics, charging fee on pricing (extensions) |
| Factory / Registry | Logger factory, split strategy registry |
| Idempotency, ledger | Payment wallet, booking confirm |

## Part 3: Short Interview Questions

### 1. What is low-level design, and how does it differ from system design?

Low-level design decides the classes, interfaces, relationships, and method contracts inside one service. System design decides the services, databases, queues, and scaling strategy across many machines. LLD answers "how is this component structured and how does it extend"; system design answers "how does this scale and survive failure". See [System Design](../system-design/README.md) for the other side.

### 2. How do you start an LLD problem?

Clarify before drawing anything. Ask about scope, actors, scale, concurrency, and persistence, and write down the answers. Then list entities from the nouns, define the public API, and only then draw classes. Spending the first ten minutes on this prevents the common failure of building the wrong thing well.

### 3. How do you design for extensibility?

Find the axis that is most likely to change (a new vehicle type, payment method, channel, pricing rule) and put an interface at exactly that point. New behavior then arrives as a new class plus one registration, with no edits to existing logic. Do not add extension points for changes nobody predicts. Show it concretely: "to add WhatsApp I write one class implementing `Channel` and register it".

### 4. When should you not use a design pattern?

When nothing varies. A pattern adds indirection, and indirection costs readability. If there is one pricing rule and no sign of another, a plain function is better. Apply the rule of three: abstract when the third variant appears or when the requirements say variation is coming. Interviewers penalize decorative patterns more than missing ones.

### 5. Which patterns appear most often in LLD rounds?

Strategy (swappable rules), State (state-dependent behavior), Observer (events and notifications), Factory (creating variants by key), Command (undo, queued work), Composite (trees), Chain of Responsibility (filters, middleware), Decorator (adding behavior), and Singleton (usually better replaced by dependency injection). Learn where each fits, using [Design Patterns](../design-patterns/README.md) and the Pattern Map above.

### 6. Composition or inheritance?

Prefer composition. Inheritance couples a subclass to the parent's internals and makes combinations explode (`ElectricTruckSpot`, `HandicappedElectricSpot`). Composition lets you combine behaviors at runtime, such as a `Spot` that has tags and a pricing strategy. Use inheritance only for a true "is-a" relationship with the same contract (Liskov), such as `FileNode` and `DirNode` under `FsNode`. See [OOP](../oop/README.md).

### 7. Anemic or rich domain model?

An anemic model has data-only entities and all logic in services. A rich model puts behavior and invariants inside the entities (`order.pay()`, `seat.hold()`), so illegal states cannot be created. In interviews prefer rich entities for invariants and state transitions, and use services to coordinate several entities or external systems. Anemic models are fine for simple CRUD.

### 8. How do you model a state machine?

List states and legal transitions as data, then enforce them in one method. A transition table keeps it readable:

```ts
type Status = 'CREATED' | 'PAID' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
const TRANSITIONS: Record<Status, Status[]> = {
  CREATED: ['PAID', 'CANCELLED'],
  PAID: ['SHIPPED', 'CANCELLED'],
  SHIPPED: ['DELIVERED'],
  DELIVERED: [],
  CANCELLED: [],
};

class Order {
  status: Status = 'CREATED';
  readonly history: Status[] = ['CREATED'];
  moveTo(next: Status): void {
    if (!TRANSITIONS[this.status].includes(next)) throw new Error(`illegal transition ${this.status} -> ${next}`);
    this.status = next;
    this.history.push(next);
  }
}

const o = new Order();
o.moveTo('PAID');
o.moveTo('SHIPPED');
console.log(o.history.join(' > '));
try { o.moveTo('CANCELLED'); } catch (e) { console.log((e as Error).message); }
```

```text
CREATED > PAID > SHIPPED
illegal transition SHIPPED -> CANCELLED
```

Terminal states have no outgoing transitions. Attach side effects (emit an event, charge a card) to transitions, not to scattered `if` checks. Persist the status and check the current value in the `UPDATE` (`WHERE status = 'PAID'`) so two concurrent requests cannot both transition.

### 9. State pattern or transition table?

Use a transition table (or enum plus a `switch` in one place) when states differ only in which transitions are allowed. Use the State pattern when each state has substantially different behavior for the same operations, as in the [vending machine](problems/09-vending-machine.md) where `select` means something different in each state. Start with the table; move to State objects when per-state logic grows.

### 10. How do you handle concurrency in a booking system?

Treat seat allocation as a check-and-set that must be atomic. Options: a temporary hold with an expiry (seat state `HELD` with a deadline), a conditional `UPDATE ... WHERE status='AVAILABLE'` whose affected-row count tells you if you won, or a lock. Confirm after payment only if the hold is still yours, and make confirm idempotent. Always add a unique constraint on `(show, seat)` in the bookings table as the final guard. Worked example: [Movie Ticket Booking](problems/10-movie-ticket-booking.md).

### 11. Optimistic or pessimistic locking?

Optimistic locking reads a version, does the work, and writes only if the version is unchanged; on conflict it retries. It suits low contention and long operations because nothing is held. Pessimistic locking (`SELECT ... FOR UPDATE`) blocks others until you finish; it suits high contention on hot rows and short transactions, at the cost of waiting and deadlock risk. The block below shows optimistic locking with a retry loop.

```ts
class ConflictError extends Error {}
interface Account { id: string; balance: number; version: number }

class AccountRepo {
  private rows = new Map<string, Account>();
  insert(a: Account) { this.rows.set(a.id, structuredClone(a)); }
  async get(id: string): Promise<Account> { await Promise.resolve(); return structuredClone(this.rows.get(id)!); }
  async update(a: Account): Promise<void> { // compare-and-set on version
    await Promise.resolve();
    const current = this.rows.get(a.id)!;
    if (current.version !== a.version) throw new ConflictError(`stale version ${a.version}, current ${current.version}`);
    this.rows.set(a.id, { ...a, version: a.version + 1 });
  }
}

async function deposit(repo: AccountRepo, id: string, amount: number, retries: number): Promise<number> {
  for (let attempt = 1; ; attempt++) {
    const acc = await repo.get(id);
    try {
      await repo.update({ ...acc, balance: acc.balance + amount });
      return attempt;
    } catch (e) {
      if (!(e instanceof ConflictError) || attempt > retries) throw e;
    }
  }
}

const repo = new AccountRepo();
repo.insert({ id: 'a', balance: 1000, version: 0 });
const noRetry = await Promise.allSettled([deposit(repo, 'a', 100, 0), deposit(repo, 'a', 100, 0)]);
console.log('without retry:', noRetry.map((r) => r.status).join(', '), 'balance:', (await repo.get('a')).balance);
const withRetry = await Promise.all([deposit(repo, 'a', 100, 3), deposit(repo, 'a', 100, 3)]);
console.log('with retry attempts:', withRetry.join(', '), 'balance:', (await repo.get('a')).balance);
```

```text
without retry: fulfilled, rejected balance: 1100
with retry attempts: 1, 2 balance: 1300
```

### 12. When do you need a distributed lock, and what are the risks?

When several instances must not run the same critical section and the database cannot enforce it (for example, a cron job that must run on one node, or a resource outside your database). Redis `SET key token NX PX ttl` with a random token and a compare-and-delete release is the usual implementation. Risks: the lock expires while the holder is paused (a long GC pause or slow call), so two holders overlap. Mitigate with fencing tokens that the protected resource checks, short critical sections, and idempotent work. If a database constraint or conditional update can do the job, prefer it over a lock.

### 13. Is Node code thread-safe? What is an async race condition?

JavaScript code on one event loop cannot be preempted mid-function, so there are no data races inside synchronous blocks. Race conditions still happen across `await` points: two requests read the same value, both await, both write. Keep check-and-update in one synchronous block, or use a version check or a queue per entity. Across multiple Node processes or instances, memory is not shared at all, so correctness needs the database. See "Concurrency in Node and in Java" in Part 1.

### 14. How do you make an operation idempotent?

Give each logical request a client-generated idempotency key and record the key with a hash of the request and its result. A repeat with the same key and payload returns the stored result without redoing work; a repeat with a different payload is rejected. Insert the key first with a unique constraint so concurrent duplicates cannot both proceed. Natural idempotence also helps: "set status to PAID" is safe to repeat, "add 100" is not. Worked example: [Payment Wallet](problems/15-payment-wallet.md), plus [Payments](../payments/README.md).

### 15. How do you design for retries?

Retry only transient failures (timeouts, 503, 429), never validation errors. Use exponential backoff with jitter and a cap, a maximum attempt count, and a total deadline. Make the operation idempotent first, otherwise retries duplicate effects. Retry at one layer, because nested retries multiply load. Add a circuit breaker so a dead dependency is not hammered, and a dead-letter queue for work that exhausts retries. See [Retry and Circuit Breaker](problems/16-retry-circuit-breaker.md).

### 16. How do you test LLD code?

Inject everything non-deterministic (clock, ids, random, network) so tests are fast and exact. Test behavior through the public API with small scenarios: the happy path, each error case, boundary values, and invariants (ledger sums to zero, no seat double booked). Use in-memory fakes instead of mocks where possible, since fakes behave like the real thing. For concurrency, write tests that start several operations with `Promise.all` and assert the final state. Node's built-in `node:test` and `node:assert` are enough for a round.

### 17. How do you do dependency injection without a framework?

Pass dependencies through constructors and wire them in one place (the composition root, usually `index.ts`). Depend on small interfaces (`Clock`, `Repository`) rather than concrete classes. A DI container (NestJS, InversifyJS, Spring) automates the wiring and manages lifetimes, but it is not needed to get the benefits: replaceable parts and easy tests. If asked to build a container, a `Map<token, factory>` with singleton caching and cycle detection is enough.

### 18. How do you model money?

Store integer minor units (cents) in a value object with a currency. Never use floating point, because `0.1 + 0.2 !== 0.3`. Define how remainders are allocated when splitting (first parts get the extra cent) so sums are exact. Round only at defined points with a stated rule (half-even for finance). In Java use `long` cents or `BigDecimal` with an explicit `RoundingMode`. In JSON and databases use integers or decimal strings, not JSON numbers for large values.

### 19. How do you handle time in a design?

Inject a `Clock` and use it everywhere, never `Date.now()` in logic. Store instants in UTC as epoch milliseconds or ISO strings, and apply time zones only when displaying or when computing calendar rules (billing day, quiet hours). Test expiry and scheduling with a fake clock you can advance. Use a monotonic clock (`performance.now()`) for measuring durations, because wall clocks can jump.

### 20. How do you generate IDs?

Behind an `IdGenerator` interface. Production options: UUID v4 (random, no coordination), UUID v7 or ULID (time-ordered, index-friendly), database sequences (simple, central), or Snowflake-style 64-bit ids (time plus node plus counter, sortable). Tests use a sequential generator for readable output. Do not encode business meaning into ids. For public URLs avoid guessable sequential ids.

### 21. How do you design error handling?

Define a small hierarchy of typed domain errors with stable codes, throw them from the domain, and translate them to HTTP statuses or messages at the edge. Separate expected business outcomes (insufficient funds) from programmer errors and infrastructure failures, which should surface as 5xx and be logged. Fail fast on invalid input, validate before mutating, and never swallow exceptions. A `Result<T, E>` return type is a reasonable alternative when callers must branch on outcomes, but be consistent within a codebase.

### 22. How do you structure a Node service (controller, service, repository)?

Three layers with one-way dependencies. The controller (route handler) parses and validates the request, calls one service method, and maps the result or error to HTTP. The service holds business rules and orchestrates repositories and other services, with no knowledge of HTTP. The repository hides storage (SQL, MongoDB, in-memory) behind an interface. Wire them in a composition root. Keep DTOs at the edge and domain objects inside.

```text
routes/orders.ts      controller: validate, call service, map errors
services/orders.ts    business rules, transactions, events
repositories/orders.ts  interface + Postgres and in-memory implementations
domain/order.ts       entities, value objects, domain errors
```

### 23. What are hexagonal and clean architecture?

Both put the domain at the center and make infrastructure depend on it, not the other way around. In hexagonal architecture the domain exposes ports (interfaces) and adapters implement them: an HTTP adapter drives the application, a Postgres adapter or Stripe adapter is driven by it. Clean architecture adds explicit layers (entities, use cases, interface adapters, frameworks) with the dependency rule that source code dependencies point inward. The practical benefit is that business logic runs and is tested without a database or web framework. In a machine-coding round the in-memory repository is exactly an adapter.

### 24. What is a DDD aggregate, and how do you choose boundaries?

An aggregate is a cluster of entities and value objects treated as one consistency unit, with a single root that is the only entry point (`Order` with its `OrderLine` items). All invariants inside the aggregate hold after every operation, and one transaction changes one aggregate. Aggregates reference each other by id, not by object. Choose boundaries by invariants that must be strongly consistent, and keep aggregates small. Cross-aggregate consistency is eventual, using domain events.

### 25. Entity or value object?

An entity has identity and a lifecycle: two users with the same name are different users. A value object has no identity and is defined by its attributes: two `Money(500, USD)` are interchangeable. Make value objects immutable, compare them by value, and put validation in their constructor. Use them to replace primitives (`Money`, `Email`, `DateRange`) so invalid values cannot exist.

### 26. How do you apply SOLID without over-engineering in 90 minutes?

Use it as a review lens, not a recipe. Start with concrete classes and clear responsibilities. Extract an interface only for things that vary or need faking in tests: pricing rule, channel, storage, clock. Split a class when you notice two reasons to change. Skip abstract factories, builders, and visitor unless the requirements need them. Explain what you left concrete and why. See [SOLID](../solid/README.md).

### 27. How do you replace a growing switch or if-else chain?

If the branches select behavior by type, use polymorphism or a registry: a `Map<key, Strategy>` built at startup, looked up by key. Adding a case becomes adding an entry, and the dispatching code is closed for modification. If branches are about state, use a transition table or State objects. If the switch is in exactly one place and short, leave it; a registry for three stable cases is noise.

### 28. Where does validation belong?

At trust boundaries, plus invariants in the domain. Validate shape and types at the edge (HTTP body, message payload) with a schema library such as Zod or JSON Schema. Validate business rules in the domain (an amount must be positive, a seat must be free) so they hold no matter who calls. Do not rely on the client. Validate everything before mutating state so a failed request leaves nothing half done.

### 29. How do you design an in-memory repository so it can move to a database later?

Define a repository interface in the domain's vocabulary (`findById`, `save`, `findByUser`), with async methods even for the in-memory version. Return copies, not live references, so callers cannot change stored data without calling `save`. Add a version field to support optimistic locking. Keep query methods specific instead of generic filters. Then the Postgres or Mongo implementation is a new class behind the same interface, and tests still use the in-memory one.

### 30. Observer, pub/sub, and Node's EventEmitter: how do they differ?

Observer is the pattern: a subject notifies registered listeners directly, in the same process, usually synchronously. Pub/sub adds a broker between publishers and subscribers, using topics, so they do not know each other and may run in different processes (Kafka, SNS, Redis). Node's `EventEmitter` is an in-process observer implementation with string event names. Differences that matter: delivery guarantees (in-process is lost on crash, a broker can persist), ordering, error isolation, and replay. See [Pub/Sub Event Bus](problems/05-pubsub-event-bus.md).

### 31. The interviewer says "now make it distributed". What do you do?

Identify what state must be shared and what can stay local. Move shared state to a store with the needed guarantees (Postgres for transactions, Redis for atomic counters and locks, Kafka for ordered events). Make operations idempotent because networks duplicate and retry. Replace in-process locks with database constraints, conditional updates, or distributed locks with fencing. Partition by a key (user id, show id) so most operations touch one shard. Mention consistency trade-offs and failure handling, then link back to [System Design](../system-design/README.md).

### 32. What do you do when you are running out of time?

Stop adding features. Make sure the core flow runs end to end and prints something. State what remains ("I would add persistence, and here is where it plugs in"), list the known gaps honestly, and walk through the extension points in the code. A working smaller solution with a clear explanation of the rest scores better than a larger one that does not run. For practice routines and revision plans see the [Machine Coding](../machine-coding/README.md) and [Study Guide](../study-guide/README.md) pages.

## Further Reading

- [Design Patterns](../design-patterns/README.md) for the patterns used here.
- [SOLID](../solid/README.md) and [OOP](../oop/README.md) for the principles behind the design choices.
- [System Design](../system-design/README.md) for scaling the same components across machines.
- [Payments](../payments/README.md) for the domain background behind the wallet problem.
- [DSA](../dsa/README.md) for the data structures used inside several problems.
