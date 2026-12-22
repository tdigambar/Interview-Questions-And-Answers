# SOLID Principles - Interview Guide

> Related: [Design Patterns](../design-patterns/README.md) · [OOP](../oop/README.md) · [System Design](../system-design/README.md)

SOLID is a set of five object-oriented design principles. Robert C. Martin collected them in the early 2000s, and the acronym is credited to Michael Feathers. They are heuristics for keeping code easy to change, not laws. This guide gives each principle a violating example, a fixed example, ways to spot violations, common misreadings, the cost of over-applying it, and short interview questions. It also covers how SOLID relates to dependency injection, composition over inheritance, DRY/KISS/YAGNI, and the Law of Demeter.

All examples are TypeScript (ES modules, `#private` fields) and were run on Node 24.

## Table of Contents

- [The Five Principles](#the-five-principles)
  - [1. Single Responsibility Principle (SRP)](#1-single-responsibility-principle-srp)
  - [2. Open/Closed Principle (OCP)](#2-openclosed-principle-ocp)
  - [3. Liskov Substitution Principle (LSP)](#3-liskov-substitution-principle-lsp)
  - [4. Interface Segregation Principle (ISP)](#4-interface-segregation-principle-isp)
  - [5. Dependency Inversion Principle (DIP)](#5-dependency-inversion-principle-dip)
- [Related Principles](#related-principles)
  - [6. How do DIP, dependency injection, and IoC differ?](#6-how-do-dip-dependency-injection-and-ioc-differ)
  - [7. Why prefer composition over inheritance?](#7-why-prefer-composition-over-inheritance)
  - [8. How do SOLID, DRY, KISS, and YAGNI interact?](#8-how-do-solid-dry-kiss-and-yagni-interact)
  - [9. What is the Law of Demeter, and how does it relate to SOLID?](#9-what-is-the-law-of-demeter-and-how-does-it-relate-to-solid)
  - [10. Which SOLID principle does each design pattern support?](#10-which-solid-principle-does-each-design-pattern-support)
- [Interview Questions](#interview-questions)
  - [11. What is the most common misreading of SRP?](#11-what-is-the-most-common-misreading-of-srp)
  - [12. Can you violate SOLID on purpose?](#12-can-you-violate-solid-on-purpose)
  - [13. Does SOLID apply to functional programming or JavaScript modules?](#13-does-solid-apply-to-functional-programming-or-javascript-modules)
  - [14. How does SOLID apply to microservices and React?](#14-how-does-solid-apply-to-microservices-and-react)
  - [15. How would you refactor a 2,000-line `OrderService` that does everything?](#15-how-would-you-refactor-a-2000-line-orderservice-that-does-everything)
  - [16. How do you spot an LSP violation in code review?](#16-how-do-you-spot-an-lsp-violation-in-code-review)
  - [17. What is the difference between OCP and the Strategy pattern?](#17-what-is-the-difference-between-ocp-and-the-strategy-pattern)
- [Summary](#summary)

---

## The Five Principles

### 1. Single Responsibility Principle (SRP)

**Statement.** A module should have one reason to change. Martin's later wording: a module should be responsible to one, and only one, *actor* (a group of people who request changes).

**Violation.** Three different actors depend on one class. Finance owns `calculatePay`, operations owns `reportHours`, and the database team owns `save`. Both pay and report share the helper `regularHours()`, so a change requested by one actor silently changes the other's output.

```ts
class Employee {
  name: string;
  hourlyRate: number;
  hours: number;

  constructor(name: string, hourlyRate: number, hours: number) {
    this.name = name;
    this.hourlyRate = hourlyRate;
    this.hours = hours;
  }

  // Shared helper: both finance and operations depend on it.
  private regularHours(): number {
    return Math.min(this.hours, 40);
  }

  calculatePay(): number {            // finance
    const overtime = this.hours - this.regularHours();
    return this.regularHours() * this.hourlyRate + overtime * this.hourlyRate * 1.5;
  }

  reportHours(): string {             // operations
    return `${this.name}: ${this.regularHours()} regular hours`;
  }

  save(): void {                      // database team
    console.log(`INSERT INTO employees ... ${this.name}`);
  }
}

console.log(new Employee('Ana', 20, 45).calculatePay()); // 950
```

If operations asks for "regular hours" to mean 38 in the report and someone edits `regularHours()`, payroll changes too.

**Fix.** Split by actor. Each rule lives with the people who own it, and shared data is a plain type.

```ts
interface Timesheet {
  name: string;
  hourlyRate: number;
  hours: number;
}

// Finance owns this rule.
function calculatePay({ hourlyRate, hours }: Timesheet): number {
  const overtime = Math.max(0, hours - 40);
  return (hours - overtime) * hourlyRate + overtime * hourlyRate * 1.5;
}

// Operations owns this rule.
function reportHours({ name, hours }: Timesheet): string {
  return `${name}: ${Math.min(hours, 38)} regular hours`;
}

// The database team owns this.
class TimesheetRepository {
  save(t: Timesheet): void {
    console.log(`INSERT INTO timesheets ... ${t.name}`);
  }
}

const sheet: Timesheet = { name: 'Ana', hourlyRate: 20, hours: 45 };
console.log(calculatePay(sheet), reportHours(sheet)); // 950 'Ana: 38 regular hours'
new TimesheetRepository().save(sheet);
```

**How to spot violations**
- A class description needs the word "and" ("validates and saves and emails").
- Unrelated tickets from different teams touch the same file (check `git log --follow`).
- Merge conflicts concentrate in one "manager" or "util" file.
- Tests for one behavior need mocks for unrelated collaborators (database, mailer, clock).

**Common misreadings**
- "One class, one method." SRP is about reasons to change, not method count. A class with ten methods that all serve one actor is fine.
- "Split everything by technical layer." Splitting by verbs (`Validator`, `Saver`, `Sender`) for one use case scatters one reason to change across many files.
- "Applies only to classes." It applies to functions, modules, and services too.

**Trade-offs of over-applying.** Many tiny classes, long call chains, and logic that is hard to follow because one business rule is spread over five files. Split when two actors pull the code in different directions, not before.

**Interview questions**
- *How do you decide what "one responsibility" is?* Ask who requests changes. Two different requesters mean two responsibilities.
- *Is an Express controller that validates, calls a service, and formats a response violating SRP?* No, as long as all three change for the same actor (the API contract). Business rules in the controller would be a violation.

---

### 2. Open/Closed Principle (OCP)

**Statement.** Software entities should be open for extension and closed for modification. Meyer's original (1988) meant extension by inheritance. Martin's version means extension through polymorphism behind a stable abstraction.

**Violation.** Adding a payment method means editing a function that every existing method passes through.

```ts
function pay(type: string, amount: number): string {
  switch (type) {
    case 'card':
      return `Charged ${amount} to card`;
    case 'paypal':
      return `Charged ${amount} to PayPal`;
    default:
      throw new Error(`Unknown payment type: ${type}`);
  }
}

console.log(pay('card', 100));
```

**Fix.** The checkout depends on an abstraction. New methods are new code that is registered, not edits to existing code.

```ts
interface PaymentMethod {
  readonly name: string;
  pay(amount: number): string;
}

class CardPayment implements PaymentMethod {
  readonly name = 'card';
  pay(amount: number): string {
    return `Charged ${amount} to card`;
  }
}

class Checkout {
  #methods = new Map<string, PaymentMethod>();

  register(method: PaymentMethod): this {
    this.#methods.set(method.name, method);
    return this;
  }

  pay(name: string, amount: number): string {
    const method = this.#methods.get(name);
    if (!method) throw new Error(`Unknown payment type: ${name}`);
    return method.pay(amount);
  }
}

// Added later in a new file, without editing Checkout:
class UpiPayment implements PaymentMethod {
  readonly name = 'upi';
  pay(amount: number): string {
    return `Charged ${amount} via UPI`;
  }
}

const checkout = new Checkout().register(new CardPayment()).register(new UpiPayment());
console.log(checkout.pay('upi', 250));
```

In JavaScript the same idea is often a `Map<string, (amount: number) => string>`. A class is not required.

**How to spot violations**
- `switch` or `if/else` chains on a type tag that grow with every feature.
- The same `type === 'x'` check repeated in several places (shotgun surgery).
- Every new feature edits a core file and risks regressions in old cases.

**Common misreadings**
- "Never edit existing code." Bug fixes and changed requirements still edit code. OCP is about not editing code for *anticipated kinds of variation*.
- "Use inheritance." Composition and function parameters are usually better extension points.
- "Abstract everything up front." You cannot know the right axis of change before you see two or three variants.

**Trade-offs of over-applying.** Speculative interfaces and plugin systems for variation that never arrives. A `switch` over a closed set (days of the week, HTTP methods) is fine, and TypeScript's exhaustive `never` check keeps it safe. Follow the rule of three: tolerate the first two cases, abstract on the third.

**Interview questions**
- *Which patterns support OCP?* Strategy, Decorator, Template Method, Observer, and plugin or middleware pipelines.
- *Is a `switch` always an OCP violation?* No. It is a problem when the set of cases keeps growing and the switch is duplicated.

---

### 3. Liskov Substitution Principle (LSP)

**Statement.** If `S` is a subtype of `T`, code written against `T` must keep working when given an `S`. Subtypes must honor the behavioral contract of the base type, not only its method signatures.

**Violation.** A mutable `Square` inherits from `Rectangle`. Code that is correct for any `Rectangle` breaks.

```ts
class Rectangle {
  protected w: number;
  protected h: number;

  constructor(w: number, h: number) {
    this.w = w;
    this.h = h;
  }
  setWidth(w: number): void { this.w = w; }
  setHeight(h: number): void { this.h = h; }
  area(): number { return this.w * this.h; }
}

class Square extends Rectangle {
  constructor(side: number) { super(side, side); }
  setWidth(w: number): void { this.w = w; this.h = w; }   // changes height too
  setHeight(h: number): void { this.w = h; this.h = h; }  // changes width too
}

function stretch(r: Rectangle): number {
  r.setWidth(5);
  r.setHeight(4);
  return r.area(); // a Rectangle client expects 20
}

console.log(stretch(new Rectangle(1, 1))); // 20
console.log(stretch(new Square(1)));       // 16
```

TypeScript accepts this code. Its structural type system checks signatures, not behavior.

**Fix.** Do not model "is-a" from geometry. Model what clients need. Immutable values with a shared `Shape` interface remove the broken setter contract.

```ts
interface Shape {
  area(): number;
}

class Rectangle implements Shape {
  readonly width: number;
  readonly height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }
  area(): number { return this.width * this.height; }
}

class Square implements Shape {
  readonly side: number;

  constructor(side: number) { this.side = side; }
  area(): number { return this.side * this.side; }
}

const total = [new Rectangle(5, 4), new Square(3)].reduce((sum, s) => sum + s.area(), 0);
console.log(total); // 29
```

**Contract rules for a subtype**
- Preconditions may be weakened, never strengthened (accept at least what the base accepts).
- Postconditions may be strengthened, never weakened (return at least what the base promises).
- Base-class invariants must hold.
- No new exception types that clients of the base cannot expect.
- Method parameter types are contravariant and return types are covariant. (TypeScript checks method parameters bivariantly, so it will not enforce the first part for you.)

**How to spot violations**
- `instanceof` or type checks in client code that handles the base type.
- Overrides that throw `NotImplemented`, return `null`, or do nothing.
- Subclass tests that need to be skipped or special-cased in the base-class test suite.
- Documentation that says "do not call X on subclass Y".

**Common misreadings**
- "Only about inheritance." It applies to any interface and implementation pair, including duck-typed objects and test doubles.
- "A subclass must behave identically." It may do more, as long as clients of the base cannot tell the difference.
- "Real-world is-a means subtype." A penguin is a bird, yet `Bird.fly()` is a bad base contract. The contract decides, not the taxonomy.

**Trade-offs of over-applying.** Pushing to avoid all inheritance leads to duplicated code. Often the better answer is to shrink the base type so it only promises what every subtype can do, which is the Interface Segregation Principle again.

**Interview questions**
- *Give an LSP violation and its fix.* Rectangle/Square above. Fix by removing the shared mutable contract.
- *How do you test for LSP?* Run the base type's test suite against every subtype (contract tests).

---

### 4. Interface Segregation Principle (ISP)

**Statement.** No client should be forced to depend on methods it does not use. Prefer several small, client-focused interfaces over one general-purpose interface.

**Violation.** A fat `Worker` interface forces a robot to implement `eat` and `sleep`.

```ts
interface Worker {
  work(): void;
  eat(): void;
  sleep(): void;
}

class RobotWorker implements Worker {
  work(): void { console.log('Robot working'); }
  eat(): void { throw new Error('Robots do not eat'); }     // also an LSP violation
  sleep(): void { throw new Error('Robots do not sleep'); }
}

new RobotWorker().work();
```

**Fix.** Split by role. Consumers declare only the role they need.

```ts
interface Workable { work(): void }
interface Feedable { eat(): void }

class Human implements Workable, Feedable {
  work(): void { console.log('Human working'); }
  eat(): void { console.log('Human eating'); }
}

class Robot implements Workable {
  work(): void { console.log('Robot working'); }
}

function runShift(workers: Workable[]): void {
  workers.forEach((w) => w.work());
}
function lunchBreak(people: Feedable[]): void {
  people.forEach((p) => p.eat());
}

runShift([new Human(), new Robot()]);
lunchBreak([new Human()]);
```

**TypeScript tip.** Types are structural, so the *consumer* can define the narrow interface it needs, and any matching object fits. `Pick` also narrows an existing type.

```ts
interface Logger {
  info(msg: string): void;
  warn(msg: string): void;
  error(msg: string): void;
}

function retry(fn: () => void, log: Pick<Logger, 'warn'>): void {
  try { fn(); } catch { log.warn('retrying'); fn(); }
}

let attempts = 0;
retry(() => { if (attempts++ === 0) throw new Error('boom'); }, { warn: console.log });
```

**How to spot violations**
- Implementations with empty methods or methods that throw "not supported".
- Test doubles that must stub ten methods to satisfy a function that calls one.
- A change to an unrelated method forces recompilation or redeployment of clients that never call it.
- Importing a large SDK or "god" service type to use one call.

**Common misreadings**
- "One method per interface." Group methods that clients use together.
- "Only about the `interface` keyword." It applies to class public APIs, module exports, and REST/GraphQL endpoints (return only what the client needs).

**Trade-offs of over-applying.** An explosion of one-method interfaces that nobody can navigate, and naming overhead. Start with the role the consumer plays, and split only when a second consumer needs a different subset.

**Interview questions**
- *How is ISP related to LSP?* Fat interfaces push implementers to stub methods, which breaks substitutability.
- *Does ISP apply to functional code?* Yes. Accepting `{ id: string }` instead of a whole `User` is the same idea.

---

### 5. Dependency Inversion Principle (DIP)

**Statement.** High-level policy should not depend on low-level details. Both should depend on abstractions, and the abstraction is owned by the high-level side. Source-code dependencies point toward policy, even when runtime calls go toward infrastructure.

**Violation.** `SignupService` constructs its own database client and mailer. It cannot be tested without them, and it cannot move to another database without edits.

```ts
class PgUserRepository {
  async findByEmail(email: string): Promise<{ id: string; email: string } | undefined> {
    console.log('SELECT * FROM users WHERE email = $1 (needs a real Postgres)');
    return undefined;
  }
}

class SignupService {
  #users = new PgUserRepository(); // hard-wired detail

  async signUp(email: string): Promise<void> {
    if (await this.#users.findByEmail(email)) throw new Error('Email taken');
    // ... insert, send email, etc.
  }
}

await new SignupService().signUp('a@b.c');
```

**Fix.** The service declares what it needs as interfaces and receives implementations through its constructor (dependency injection). Tests pass fakes.

```ts
interface User { id: string; email: string }

interface UserRepository {
  findByEmail(email: string): Promise<User | undefined>;
  add(email: string): Promise<User>;
}

interface Mailer {
  send(to: string, body: string): Promise<void>;
}

class SignupService {
  #users: UserRepository;
  #mailer: Mailer;

  constructor(users: UserRepository, mailer: Mailer) {
    this.#users = users;
    this.#mailer = mailer;
  }

  async signUp(email: string): Promise<User> {
    if (await this.#users.findByEmail(email)) throw new Error('Email taken');
    const user = await this.#users.add(email);
    await this.#mailer.send(email, 'Welcome!');
    return user;
  }
}

// Low-level detail implements the abstraction (a test fake here, Postgres in production).
class InMemoryUserRepository implements UserRepository {
  #rows = new Map<string, User>();

  async findByEmail(email: string): Promise<User | undefined> {
    return this.#rows.get(email);
  }
  async add(email: string): Promise<User> {
    const user = { id: String(this.#rows.size + 1), email };
    this.#rows.set(email, user);
    return user;
  }
}

const sent: string[] = [];
const service = new SignupService(new InMemoryUserRepository(), {
  send: async (to) => { sent.push(to); },
});

await service.signUp('a@b.c');
await service.signUp('a@b.c').catch((e: Error) => console.log(e.message)); // Email taken
console.log(sent); // ['a@b.c']
```

**How to spot violations**
- `new ConcreteClient()` inside business logic.
- Business modules importing `pg`, `aws-sdk`, `axios`, or `fs` directly.
- Tests that need module mocking (`jest.mock`) just to run a unit.
- Domain types that carry ORM decorators or framework imports.

**Common misreadings**
- "DIP equals dependency injection." DIP is the design rule (who owns the abstraction). DI is one technique for supplying the implementation. See [DIP vs DI vs IoC](#6-how-do-dip-dependency-injection-and-ioc-differ).
- "Every class needs an interface." Interfaces belong at boundaries that vary or need isolation in tests (I/O, time, randomness, third-party services), not between two domain classes that always change together.
- "Needs a DI container." Constructor parameters wired in one composition root (`main.ts`) are enough for most Node services.

**Trade-offs of over-applying.** Interfaces with a single implementation, indirection that hides the real flow, and container configuration that fails at runtime instead of compile time.

**Interview questions**
- *Who owns the interface in DIP?* The high-level module. A `UserRepository` interface lives with the domain, and the Postgres adapter implements it.
- *How would you test code that calls `Date.now()`?* Inject a `Clock` (a function or interface) and pass a fixed one in tests.

---

## Related Principles

### 6. How do DIP, dependency injection, and IoC differ?

| Term | What it is | Example |
|------|------------|---------|
| DIP | Design principle: depend on abstractions owned by the policy layer | `SignupService` defines `UserRepository` |
| Dependency injection (DI) | Technique: an object receives its collaborators instead of creating them | Constructor parameters |
| Inversion of control (IoC) | Broader idea: a framework or caller controls the flow and wiring | Express calling your handler; a DI container constructing objects |
| DI container | Tool that automates wiring (NestJS, InversifyJS, tsyringe) | `@Injectable()` classes |

Without DIP, DI only injects concrete classes, so you gain little. The service locator (`container.get(X)` called inside business code) hides dependencies and is usually an anti-pattern. See [Dependency Injection](../design-patterns/README.md#26-dependency-injection).

### 7. Why prefer composition over inheritance?

Inheritance couples a subclass to the base class's internals (the fragile base class problem), fixes the relationship at compile time, and invites LSP violations. Composition assembles behavior from collaborators that can be swapped.

```ts
interface Logger { log(msg: string): void }

// Inheritance: ties the service to one logging implementation.
class ConsoleLogger implements Logger {
  log(msg: string): void { console.log(msg); }
}
class ReportServiceInherited extends ConsoleLogger {
  run(): void { this.log('running'); }
}

// Composition: the logger is a replaceable part.
class ReportService {
  #logger: Logger;
  constructor(logger: Logger) { this.#logger = logger; }
  run(): void { this.#logger.log('running'); }
}

new ReportServiceInherited().run();
new ReportService({ log: (m) => console.log(`[custom] ${m}`) }).run();
```

Inheritance is still appropriate for a true is-a relationship with a stable base (framework classes such as `Error`, or abstract bases designed for extension). Composition costs a little forwarding code.

### 8. How do SOLID, DRY, KISS, and YAGNI interact?

| Principle | Meaning | Tension with SOLID |
|-----------|---------|--------------------|
| DRY | Each piece of knowledge has one authoritative place | Merging code that only looks similar couples unrelated reasons to change (SRP). "Duplication is far cheaper than the wrong abstraction" (Sandi Metz). |
| KISS | Prefer the simplest design that works | OCP and DIP add indirection. Use them where change or testing demands it. |
| YAGNI | Do not build what you do not need yet | Speculative interfaces and extension points violate YAGNI. |

DRY is about duplicated *knowledge* (a tax rule), not duplicated *text*. Apply SOLID as a response to pain you have seen: the second variation, the second actor, the first test you cannot write.

### 9. What is the Law of Demeter, and how does it relate to SOLID?

The Law of Demeter ("principle of least knowledge", from Northeastern University, 1987) says a method should only call methods on itself, its parameters, objects it creates, and its direct components. Informally: talk to friends, not to strangers.

```ts
class Address {
  readonly city: string;
  constructor(city: string) { this.city = city; }
}
class Customer {
  readonly address: Address;
  constructor(address: Address) { this.address = address; }
}

class Order {
  #customer: Customer;
  constructor(customer: Customer) { this.#customer = customer; }
  shippingCity(): string { return this.#customer.address.city; }
}

const order = new Order(new Customer(new Address('Pune')));

// Violation: caller reaches through order -> customer -> address.
// const city = order.customer.address.city;

// Compliant: the order exposes what callers need.
console.log(order.shippingCity());
```

The caller no longer breaks when the address structure changes, which supports OCP and DIP. The rule is about coupling to structure, not counting dots: fluent builders, `array.map().filter()` chains, and `Promise` chains operate on the same type and are fine. Over-applying it creates wrapper methods that only delegate (a "middle man").

### 10. Which SOLID principle does each design pattern support?

| Pattern | Primary principle served |
|---------|--------------------------|
| Strategy, Decorator, Observer | OCP |
| Adapter, Dependency Injection, Repository | DIP |
| Facade | Reduces client coupling; supports ISP when it exposes a small API |
| Template Method | OCP (fixed skeleton), but needs LSP-correct subclasses |
| Factory Method, Abstract Factory | DIP (clients depend on product interfaces) |

See [Design Patterns](../design-patterns/README.md) for each pattern.

---

## Interview Questions

### 11. What is the most common misreading of SRP?

"A class should do one thing" or "one method per class". The principle is about reasons to change, tied to who requests the change. A cohesive class with many methods can satisfy SRP, and a tiny class can violate it if two teams edit it.

### 12. Can you violate SOLID on purpose?

Yes. Prototypes, short-lived scripts, and code whose requirements are stable do not need the indirection. Violate deliberately, say why, and revisit when a second variation or a second team appears.

### 13. Does SOLID apply to functional programming or JavaScript modules?

The ideas carry over. SRP applies to modules and functions. OCP is achieved with higher-order functions and function maps. ISP appears as narrow parameter types. DIP appears as passing functions or objects in instead of importing them. LSP applies to any value passed where an interface or callback contract is expected.

### 14. How does SOLID apply to microservices and React?

At service level, SRP maps to bounded contexts, ISP to narrow APIs per consumer, and DIP to depending on contracts (OpenAPI, events) instead of another service's internals. In React, SRP means separating data fetching (hooks) from presentation, OCP means extending components via props, children, and render props, and DIP means receiving dependencies through props or context.

### 15. How would you refactor a 2,000-line `OrderService` that does everything?

1. Add characterization tests around current behavior.
2. Group methods by actor and reason to change (pricing, inventory, notifications, persistence).
3. Extract the I/O (database, email, payment gateway) behind interfaces owned by the order domain (DIP).
4. Replace type-based `switch` blocks that keep growing with a strategy map (OCP).
5. Compose the pieces in one composition root and keep the old class as a thin facade until callers migrate.

### 16. How do you spot an LSP violation in code review?

Look for overrides that throw, return `null` where the base never does, narrow accepted input, or rely on `instanceof` in callers. Then ask whether the base type's tests pass for the subtype.

### 17. What is the difference between OCP and the Strategy pattern?

OCP is a goal: add behavior without editing working code. Strategy is one mechanism: encapsulate an algorithm behind an interface (or function type) and pass it in.

---

## Summary

| Principle | One-line check | Typical fix |
|-----------|----------------|-------------|
| SRP | Does one actor's request force edits to code another actor depends on? | Split by actor |
| OCP | Does a new variant require editing a core file? | Polymorphism, function maps, plugins |
| LSP | Can every subtype be used where the base is expected without surprises? | Smaller base contract, composition |
| ISP | Do clients depend on methods they never call? | Role interfaces, `Pick` |
| DIP | Does business logic construct or import its infrastructure? | Inject abstractions owned by the domain |

Treat SOLID as guidance. Apply it where change has already hurt or is clearly coming.
