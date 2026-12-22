# Object-Oriented Programming (OOP) Interview Questions

> Related: [Design Patterns](../design-patterns/README.md) | [SOLID](../solid/README.md) | [Microservices](../microservices/README.md)

Object-oriented programming organizes software around objects that combine state and behavior. This guide covers the core concepts, the design trade-offs interviewers probe (composition vs inheritance, coupling, Liskov, immutability, equality), and JavaScript/TypeScript specifics. Examples are TypeScript unless noted. Java, C#, Python, C++ and Go notes mark where languages differ.

## Table of Contents

- [Core Concepts](#core-concepts)
  - [1. What are classes and objects?](#1-what-are-classes-and-objects)
  - [2. What is encapsulation?](#2-what-is-encapsulation)
  - [3. What is the difference between encapsulation and abstraction?](#3-what-is-the-difference-between-encapsulation-and-abstraction)
  - [4. What is inheritance and what are its drawbacks?](#4-what-is-inheritance-and-what-are-its-drawbacks)
  - [5. Why prefer composition over inheritance?](#5-why-prefer-composition-over-inheritance)
  - [6. What is polymorphism and what kinds exist?](#6-what-is-polymorphism-and-what-kinds-exist)
  - [7. What is the difference between method overriding and overloading?](#7-what-is-the-difference-between-method-overriding-and-overloading)
  - [8. What is the difference between an abstract class and an interface?](#8-what-is-the-difference-between-an-abstract-class-and-an-interface)
  - [9. What is the diamond problem, and how do mixins and traits help?](#9-what-is-the-diamond-problem-and-how-do-mixins-and-traits-help)
- [Design Principles](#design-principles)
  - [10. What are coupling and cohesion?](#10-what-are-coupling-and-cohesion)
  - [11. What is the Liskov Substitution Principle?](#11-what-is-the-liskov-substitution-principle)
  - [12. What is the Dependency Inversion Principle, and how does it differ from dependency injection?](#12-what-is-the-dependency-inversion-principle-and-how-does-it-differ-from-dependency-injection)
  - [13. What is design by contract?](#13-what-is-design-by-contract)
- [Data and Semantics](#data-and-semantics)
  - [14. What is immutability and why does it matter?](#14-what-is-immutability-and-why-does-it-matter)
  - [15. What is the difference between value and reference semantics?](#15-what-is-the-difference-between-value-and-reference-semantics)
  - [16. How should object equality be defined?](#16-how-should-object-equality-be-defined)
  - [17. What are static members and static factory methods?](#17-what-are-static-members-and-static-factory-methods)
- [JavaScript and TypeScript Specifics](#javascript-and-typescript-specifics)
  - [18. How do prototypes relate to ES6 classes?](#18-how-do-prototypes-relate-to-es6-classes)
  - [19. What is the difference between TypeScript `private` and `#private`?](#19-what-is-the-difference-between-typescript-private-and-private)
  - [20. Why does `this` get lost, and how do you fix it?](#20-why-does-this-get-lost-and-how-do-you-fix-it)
  - [21. What is structural typing, and how does it affect OOP in TypeScript?](#21-what-is-structural-typing-and-how-does-it-affect-oop-in-typescript)
- [Modeling and Trade-offs](#modeling-and-trade-offs)
  - [22. What is the difference between an anemic and a rich domain model?](#22-what-is-the-difference-between-an-anemic-and-a-rich-domain-model)
  - [23. How does OOP compare with functional programming?](#23-how-does-oop-compare-with-functional-programming)
  - [24. Worked example: payments with polymorphism and composition](#24-worked-example-payments-with-polymorphism-and-composition)
  - [25. What are the advantages and limits of OOP?](#25-what-are-the-advantages-and-limits-of-oop)

---

## Core Concepts

### 1. What are classes and objects?

A **class** is a blueprint that defines state (fields) and behavior (methods). An **object** is an instance of a class with its own state and a shared set of methods. The four pillars usually cited are encapsulation, abstraction, inheritance and polymorphism.

```typescript
class Car {
  private running = false;

  constructor(readonly brand: string, readonly model: string) {}

  start(): void {
    this.running = true;
  }

  describe(): string {
    return `${this.brand} ${this.model} (${this.running ? "running" : "stopped"})`;
  }
}

const car = new Car("Toyota", "Camry");
car.start();
console.log(car.describe()); // Toyota Camry (running)
```

Not every language is class-based. JavaScript objects inherit from other objects through prototypes (see [question 18](#18-how-do-prototypes-relate-to-es6-classes)), and Go has structs with methods but no classes or inheritance.

### 2. What is encapsulation?

Encapsulation bundles state with the operations that act on it and **restricts access to that state so an object can protect its own invariants**. Callers use a small public interface and cannot put the object into an invalid state.

```typescript
class BankAccount {
  #balance = 0; // runtime-private (ES2022)

  deposit(amount: number): void {
    if (amount <= 0) throw new RangeError("Deposit must be positive");
    this.#balance += amount;
  }

  withdraw(amount: number): void {
    if (amount > this.#balance) throw new Error("Insufficient funds");
    this.#balance -= amount;
  }

  get balance(): number {
    return this.#balance;
  }
}

const account = new BankAccount();
account.deposit(100);
account.withdraw(30);
console.log(account.balance); // 70
```

A class with a private field and a public getter and setter for every field is not encapsulated in any meaningful way. Expose behavior (`withdraw`), not raw state (`setBalance`).

| Modifier | Java / C# | TypeScript | Python |
|----------|-----------|------------|--------|
| public | Anywhere | Anywhere (default) | Default |
| protected | Class, subclasses (and package in Java) | Class, subclasses | Naming convention `_x` only |
| private | Declaring class only | Compile-time only; `#x` is enforced at runtime | Name mangling `__x`; not true privacy |

### 3. What is the difference between encapsulation and abstraction?

They solve different problems and are often confused.

| | Encapsulation | Abstraction |
|---|---------------|-------------|
| Question answered | How do I protect state and invariants? | What does the caller need to know? |
| Mechanism | Access control, private state, validation | Interfaces, abstract classes, well-named operations |
| Level | Implementation (inside the class) | Design (the public contract) |
| Result | Internals can change without breaking callers | Callers depend on a concept, not a concrete type |

Example: `Logger.log(message)` is an abstraction, because callers do not care whether it writes to a file or the console. Keeping the file handle `private` inside `FileLogger` is encapsulation. Abstraction is the contract; encapsulation enforces that callers can only use the contract.

### 4. What is inheritance and what are its drawbacks?

Inheritance lets a subclass reuse and specialize a superclass. It models an **is-a** relationship and enables subtype polymorphism.

```typescript
class Animal {
  constructor(protected name: string) {}
  speak(): string {
    return `${this.name} makes a sound`;
  }
}

class Dog extends Animal {
  override speak(): string {
    return `${this.name} barks`;
  }
}

const animals: Animal[] = [new Animal("Generic"), new Dog("Rex")];
animals.forEach((a) => console.log(a.speak()));
// Generic makes a sound
// Rex barks
```

Drawbacks:

- **Tight coupling.** A subclass depends on the parent's implementation details (the fragile base class problem). A change in the parent can silently break subclasses.
- **Breaks encapsulation.** `protected` members become part of the parent's public contract for subclass authors.
- **Rigid hierarchies.** Behavior that varies along several axes (for example `ElectricCar`, `ElectricTruck`, `DieselCar`) causes a class explosion.
- **Misused for code reuse.** If the relationship is not truly is-a, use composition (next question).

### 5. Why prefer composition over inheritance?

Composition builds behavior by holding references to other objects (**has-a**) and delegating to them. This guideline comes from the Gang of Four book. It is a default, not a ban on inheritance.

Composition gives you:

- Behavior that can change at runtime (swap a collaborator).
- Looser coupling: you depend on a small interface, not a parent's internals.
- Several independent axes of variation without a class explosion.
- Easier testing, because collaborators can be replaced with fakes.

```typescript
interface Engine {
  power(): string;
}
class PetrolEngine implements Engine {
  power(): string { return "petrol"; }
}
class ElectricEngine implements Engine {
  power(): string { return "electric"; }
}

class Vehicle {
  constructor(private engine: Engine) {}
  drive(): string {
    return `driving on ${this.engine.power()}`;
  }
}

console.log(new Vehicle(new PetrolEngine()).drive());   // driving on petrol
console.log(new Vehicle(new ElectricEngine()).drive()); // driving on electric
```

Use inheritance when the subtype truly satisfies the parent's contract everywhere (see [Liskov](#11-what-is-the-liskov-substitution-principle)), the hierarchy is shallow and stable, and the base class is designed for extension. The Strategy, Decorator and State patterns are composition-based alternatives to subclassing.

### 6. What is polymorphism and what kinds exist?

Polymorphism lets one interface be used with different underlying implementations. The common classification is:

| Kind | Meaning | Example |
|------|---------|---------|
| Subtype (inclusion) | A subtype is used where its supertype is expected; the method that runs is chosen at runtime (dynamic dispatch) | `Shape[]` holding `Circle` and `Square` |
| Parametric | One generic definition works for any type | `Array<T>`, `function identity<T>(x: T): T` |
| Ad hoc | Different implementations per argument type: overloading and operator overloading | Java `print(int)` / `print(String)`; `+` on numbers and strings |
| Coercion | Implicit conversion to a compatible type | `1 + 2.5` (int to float) |

Interviewers often reduce this to "compile-time (overloading) vs runtime (overriding)". That is a useful simplification, but it leaves out parametric polymorphism and does not hold in languages without overloading (JavaScript, Python).

```typescript
interface Shape {
  area(): number;
}
class Circle implements Shape {
  constructor(private r: number) {}
  area(): number { return Math.PI * this.r ** 2; }
}
class Rectangle implements Shape {
  constructor(private w: number, private h: number) {}
  area(): number { return this.w * this.h; }
}

const shapes: Shape[] = [new Circle(5), new Rectangle(10, 5)];
for (const s of shapes) console.log(s.area().toFixed(2));
// 78.54
// 50.00

function first<T>(items: T[]): T | undefined { // parametric polymorphism
  return items[0];
}
console.log(first([1, 2, 3]), first(["a", "b"])); // 1 a
```

### 7. What is the difference between method overriding and overloading?

| | Overriding | Overloading |
|---|-----------|-------------|
| Where | Subclass redefines an inherited method | Same class (or hierarchy) has several methods with the same name |
| Signature | Same name and compatible parameters; return type must be covariant | Same name, different parameter lists |
| Resolved | At runtime, from the object's actual type (dynamic dispatch) | At compile time, from the static argument types (in Java, C#, C++) |
| Purpose | Specialize behavior | Convenience: one name for related operations |

Language notes:

- **Java/C#/C++:** both are real. In Java, overloading is chosen from the *declared* type of the arguments, so `print(Object o)` is called for an `Object`-typed variable holding a `String`.
- **JavaScript/Python:** no overloading. A later definition replaces the earlier one. Use default parameters, `*args`, or runtime type checks.
- **TypeScript:** overload *signatures* only describe the types accepted. There is still a single implementation that branches at runtime.
- **C++/C#:** a method is overridden only if declared `virtual` (and `override`). Otherwise a same-named subclass method *hides* the parent's method, and the call is resolved from the static type. Java instance methods are virtual by default (`final` prevents overriding, `static` methods are hidden, not overridden).

```typescript
class Calculator {
  add(a: number, b: number): number;
  add(a: string, b: string): string;
  add(a: number | string, b: number | string): number | string {
    if (typeof a === "number" && typeof b === "number") return a + b;
    return String(a) + String(b);
  }
}

const calc = new Calculator();
console.log(calc.add(1, 2));     // 3
console.log(calc.add("a", "b")); // ab
```

### 8. What is the difference between an abstract class and an interface?

Both define a contract. An **abstract class** is a partially implemented base class for related types. An **interface** describes capabilities that unrelated types can share.

| Feature | Abstract class | Interface |
|---------|----------------|-----------|
| Instantiable | No | No |
| Instance state (fields) | Yes | No (Java: only `public static final` constants) |
| Constructors | Yes | No |
| Method bodies | Yes | Java 8+ `default`/`static`, Java 9+ `private`; C# 8+ default members; TypeScript: none (signatures only) |
| Multiple inheritance | A class extends one abstract class (Java, C#, TS) | A class implements many interfaces |
| Access modifiers | Any | Members public (Java/C#) |
| Typical relationship | is-a, shared implementation | can-do, shared capability |

Per language:

- **Java/C#:** single class inheritance, multiple interfaces. Since default methods, the gap is smaller, but interfaces still cannot hold instance state.
- **C++:** no `interface` keyword. An abstract class with only pure virtual functions plays that role, and multiple inheritance is allowed.
- **Python:** `abc.ABC` and `@abstractmethod` provide abstract classes, and `typing.Protocol` gives structural interfaces. Multiple inheritance is allowed.
- **TypeScript:** interfaces and type aliases exist only at compile time and leave no runtime code. `abstract class` produces a real JavaScript class. Classes can `implements` several interfaces.
- **Go/Rust:** no class inheritance. Go interfaces are satisfied implicitly; Rust uses traits.

```typescript
abstract class Report {
  // Template method: shared algorithm, subclasses fill in the steps
  render(): string {
    return `${this.header()}\n${this.body()}`;
  }
  protected header(): string { return "== Report =="; }
  protected abstract body(): string;
}

class SalesReport extends Report {
  protected body(): string { return "Sales: 42"; }
}

interface Serializable {
  serialize(): string;
}
class User implements Serializable {
  constructor(private name: string) {}
  serialize(): string { return JSON.stringify({ name: this.name }); }
}

console.log(new SalesReport().render());
console.log(new User("ana").serialize()); // {"name":"ana"}
```

Rule of thumb: start with an interface. Add an abstract class only when subclasses share real implementation or state.

### 9. What is the diamond problem, and how do mixins and traits help?

The **diamond problem** occurs when class `D` inherits from `B` and `C`, which both inherit from `A`. If `B` and `C` override the same method of `A`, which version does `D` get? With state, `D` may also contain two copies of `A`.

```mermaid
classDiagram
  A <|-- B
  A <|-- C
  B <|-- D
  C <|-- D
```

How languages respond:

| Language | Approach |
|----------|----------|
| Java, C#, TypeScript, JavaScript | No multiple class inheritance. Interfaces only; Java requires you to resolve conflicting `default` methods explicitly |
| C++ | Allows it. `virtual` inheritance shares one `A` subobject; otherwise `D` has two copies and calls are ambiguous |
| Python | Allows it. The C3 linearization defines a deterministic method resolution order (`D.__mro__`) |
| Scala, Rust, PHP | Traits compose behavior without a class hierarchy; conflicts must be resolved explicitly |

**Mixins** add reusable behavior to a class without making it the parent. In JavaScript and TypeScript a mixin is a function that takes a class and returns a subclass:

```typescript
type Constructor<T = {}> = new (...args: any[]) => T;

function Timestamped<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    createdAt = "2026-01-01";
  };
}

function Loggable<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    log(msg: string): void {
      console.log(`[${this.constructor.name}] ${msg}`);
    }
  };
}

class Entity {
  constructor(public id: number) {}
}

class Order extends Loggable(Timestamped(Entity)) {}

const order = new Order(7);
order.log(`id=${order.id} createdAt=${order.createdAt}`);
// [Order] id=7 createdAt=2026-01-01
```

Mixins are still linear (each application adds one more parent in the chain), so name collisions are resolved by order, not detected. **Traits** (Scala, Rust, PHP) are similar but usually flatten conflicts into explicit compile-time errors you must resolve. In practice, prefer composition and delegation to deep mixin stacks.

---

## Design Principles

### 10. What are coupling and cohesion?

- **Coupling** is how much one module depends on the internals of another. Aim for low coupling.
- **Cohesion** is how closely the responsibilities inside one module belong together. Aim for high cohesion.

Low coupling means a change in one place rarely forces changes elsewhere. High cohesion means a class has one clear purpose and a reason to change.

| Type of coupling (worst to best) | Example |
|----------------------------------|---------|
| Content | One class modifies another's private state (reflection, friend access) |
| Global | Shared mutable global or singleton |
| Stamp / data | Passing a large object when only one field is needed |
| Interface | Depending on a small interface or event contract |

```typescript
// Low cohesion and high coupling: one class does persistence, formatting and email
class OrderManager {
  save(order: object): void { /* writes SQL */ }
  toPdf(order: object): Uint8Array { return new Uint8Array(); }
  sendEmail(to: string): void { /* talks to SMTP */ }
}

// Higher cohesion: each class has one reason to change; depend on interfaces
interface OrderRepository { save(order: object): void; }
interface Notifier { notify(to: string, text: string): void; }

class PlaceOrder {
  constructor(private repo: OrderRepository, private notifier: Notifier) {}
  execute(order: object, customerEmail: string): void {
    this.repo.save(order);
    this.notifier.notify(customerEmail, "Order placed");
  }
}
```

### 11. What is the Liskov Substitution Principle?

LSP: code written against a base type must keep working when given any subtype, with no surprises. A subtype is more than "has the same method names". It must honor the base type's **behavioral contract**:

- Preconditions cannot be strengthened (the subtype may not demand more from callers).
- Postconditions cannot be weakened (the subtype must deliver at least as much).
- Invariants of the base type must be preserved.
- The subtype should not throw new kinds of exceptions or ignore methods (`throw new Error("not supported")`).

The classic violation is `Square extends Rectangle`:

```typescript
class Rectangle {
  constructor(protected w: number, protected h: number) {}
  setWidth(w: number): void { this.w = w; }
  setHeight(h: number): void { this.h = h; }
  area(): number { return this.w * this.h; }
}

class Square extends Rectangle {
  override setWidth(w: number): void { this.w = w; this.h = w; }
  override setHeight(h: number): void { this.w = h; this.h = h; }
}

function stretch(r: Rectangle): number {
  r.setWidth(5);
  r.setHeight(4);
  return r.area(); // callers expect 20
}

console.log(stretch(new Rectangle(1, 1))); // 20
console.log(stretch(new Square(1, 1)));    // 16, the Rectangle contract is broken
```

A square is a rectangle mathematically, but a *mutable* square does not behave like a mutable rectangle. Fixes: make shapes immutable, or drop the inheritance and let both implement a `Shape` interface with `area()`. Another smell: a subclass that overrides a method only to throw `NotSupported` (`Penguin extends Bird` with `fly()`).

### 12. What is the Dependency Inversion Principle, and how does it differ from dependency injection?

**Dependency Inversion Principle (DIP)**, the "D" in SOLID, has two parts:

1. High-level modules should not depend on low-level modules. Both should depend on abstractions.
2. Abstractions should not depend on details. Details depend on abstractions.

"Inversion" means the source-code dependency points toward the abstraction, owned by the high-level policy, instead of toward the concrete low-level detail.

**Dependency injection (DI)** is a technique: an object receives its collaborators from outside instead of creating them. **Inversion of Control (IoC)** is the general idea of a framework or caller controlling the wiring. DI is one way to apply DIP, but DIP is the design principle and DI is only the mechanism. Injecting a concrete class still violates DIP.

```typescript
// Without DIP: high-level code builds and depends on a concrete detail
class SmtpMailer { send(to: string, body: string): void { console.log(`SMTP ${to}: ${body}`); } }
class SignupBad {
  private mailer = new SmtpMailer(); // hard-wired
  run(email: string): void { this.mailer.send(email, "Welcome"); }
}

// With DIP + constructor injection
interface Mailer { send(to: string, body: string): void; }

class Signup {
  constructor(private mailer: Mailer) {}
  run(email: string): void { this.mailer.send(email, "Welcome"); }
}

class SmtpAdapter implements Mailer {
  send(to: string, body: string): void { console.log(`SMTP ${to}: ${body}`); }
}
class FakeMailer implements Mailer {
  sent: string[] = [];
  send(to: string): void { this.sent.push(to); }
}

new Signup(new SmtpAdapter()).run("a@example.com"); // SMTP a@example.com: Welcome
const fake = new FakeMailer();
new Signup(fake).run("b@example.com");
console.log(fake.sent); // [ 'b@example.com' ]
```

### 13. What is design by contract?

Design by contract (Bertrand Meyer, Eiffel) specifies what each method promises using three kinds of assertions:

- **Precondition:** what the caller must guarantee before the call.
- **Postcondition:** what the method guarantees after it returns.
- **Invariant:** what is always true for the object between public calls.

The contract is the formal basis for Liskov: subtypes may weaken preconditions and strengthen postconditions, never the reverse. Eiffel and some libraries (Kotlin `require`/`check`, Java `Objects.requireNonNull` and `assert`, Python `assert`) support checks directly. Most mainstream languages have no built-in contract syntax, so teams use guard clauses, types and tests.

```typescript
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    const before = this.items.length;
    this.items.push(item);
    console.assert(this.items.length === before + 1, "postcondition: size grows by 1");
  }

  pop(): T {
    if (this.items.length === 0) throw new Error("precondition: stack must not be empty");
    return this.items.pop() as T;
  }

  get size(): number { return this.items.length; }
}

const s = new Stack<number>();
s.push(1);
console.log(s.pop()); // 1
try { s.pop(); } catch (e) { console.log((e as Error).message); }
// precondition: stack must not be empty
```

---

## Data and Semantics

### 14. What is immutability and why does it matter?

An **immutable** object cannot change after construction. Updates create a new object. Benefits:

- Safe to share across threads and callers without locks or defensive copies.
- No temporal coupling or surprise mutation; easier reasoning and caching.
- Safe as hash keys and in sets.
- Simple undo/history and change detection (reference comparison in React/Redux).

Costs: allocation overhead for large structures (mitigated by structural sharing in persistent data structures), and more verbose updates.

JavaScript/TypeScript details:

- `const` prevents rebinding, not mutation.
- `Object.freeze` is **shallow** and only enforced at runtime (writes are silently ignored in sloppy mode and throw `TypeError` in strict mode).
- `readonly` and `Readonly<T>` / `as const` are compile-time only.
- Strings and numbers are immutable primitives.

```typescript
class Money {
  constructor(readonly amount: number, readonly currency: string) {
    Object.freeze(this);
  }
  add(other: Money): Money {
    if (other.currency !== this.currency) throw new Error("Currency mismatch");
    return new Money(this.amount + other.amount, this.currency);
  }
}

const a = new Money(10, "USD");
const b = a.add(new Money(5, "USD"));
console.log(a.amount, b.amount); // 10 15

const cfg = Object.freeze({ db: { host: "x" } });
cfg.db.host = "y";               // allowed: freeze is shallow
console.log(cfg.db.host);        // y
```

Java records, Kotlin `data class` with `val`, and Python `@dataclass(frozen=True)` give immutable value types with less boilerplate.

### 15. What is the difference between value and reference semantics?

- **Value semantics:** assignment and argument passing copy the data. Two variables are independent.
- **Reference semantics:** assignment copies a reference. Both variables point to the same object, so mutation through one is visible through the other.

| Language | Behavior |
|----------|----------|
| JavaScript | Primitives (`number`, `string`, `boolean`, `bigint`, `symbol`, `null`, `undefined`) are values. Objects, arrays and functions are references. |
| Java | Primitives are values; objects are references. Java is always pass-by-value, but the value passed for an object is the reference. |
| C# | `struct` is a value type, `class` is a reference type. |
| C++ | Objects have value semantics by default; use pointers or references explicitly. |
| Python | Everything is an object and names are references. Immutable types (`int`, `str`, `tuple`) behave like values. |

```typescript
const p1 = { x: 1, nested: { y: 2 } };
const p2 = p1;                      // same reference
p2.x = 99;
console.log(p1.x);                  // 99

const shallow = { ...p1 };          // shallow copy
shallow.nested.y = 7;
console.log(p1.nested.y);           // 7, nested object is still shared

const deep = structuredClone(p1);   // deep copy (Node 17+, modern browsers)
deep.nested.y = 0;
console.log(p1.nested.y);           // 7

function reassign(o: { v: number }) {
  o.v = 2;           // mutates the caller's object
  o = { v: 3 };      // rebinds only the local parameter
}
const arg = { v: 1 };
reassign(arg);
console.log(arg.v);  // 2
```

`structuredClone` cannot copy functions or class prototypes (methods are lost). `JSON.parse(JSON.stringify(x))` drops `undefined`, functions and converts `Date` to a string.

### 16. How should object equality be defined?

Two notions exist:

- **Identity:** the same object in memory (`===` on objects in JS, `==` on references in Java, `is` in Python).
- **Value equality:** equal content (`equals` in Java, `__eq__` in Python, `Equals` in C#).

Rules for a correct value equality (Java's `equals` contract): reflexive, symmetric, transitive, consistent, and `x.equals(null)` is false. **If you override `equals`, override `hashCode` too:** equal objects must have equal hash codes, otherwise `HashMap`/`HashSet` lookups fail. Python has the same rule: defining `__eq__` without `__hash__` makes the class unhashable. Use immutable fields for equality, because mutating a key inside a hash set loses it.

Pitfalls: inheritance breaks symmetry (`Point` vs `ColorPoint`), and `instanceof` checks vs `getClass()` checks trade off Liskov against symmetry. Records and data classes generate correct implementations.

JavaScript has no `equals` protocol. `===` is identity for objects, `Map`/`Set` use SameValueZero (identity for objects, and `NaN` equals `NaN`), and `Object.is` distinguishes `+0` and `-0`. Provide an `equals` method or a canonical key.

```typescript
class Point {
  constructor(readonly x: number, readonly y: number) {}
  equals(o: unknown): boolean {
    return o instanceof Point && o.x === this.x && o.y === this.y;
  }
  key(): string { return `${this.x},${this.y}`; }
}

const p = new Point(1, 2);
const q = new Point(1, 2);
console.log(p === q);                     // false (identity)
console.log(p.equals(new Point(1, 2)));   // true (value)

const seen = new Set([new Point(1, 2)]);
console.log(seen.has(new Point(1, 2)));   // false: Set uses identity
const keys = new Set([p.key()]);
console.log(keys.has(new Point(1, 2).key())); // true
console.log(NaN === NaN, Object.is(NaN, NaN), [NaN].includes(NaN)); // false true true
```

### 17. What are static members and static factory methods?

**Static members** belong to the class, not to instances. Use them for constants, utility functions and counters. Static mutable state is global state in disguise, which hurts testability and concurrency.

A **static factory method** is a named alternative to constructors. It can have a descriptive name, return a cached instance or a subtype, and validate before constructing. JavaScript and TypeScript do not support multiple constructors, so static factories replace constructor overloading.

```typescript
class Temperature {
  private constructor(readonly kelvin: number) {}

  static fromCelsius(c: number): Temperature {
    if (c < -273.15) throw new RangeError("Below absolute zero");
    return new Temperature(c + 273.15);
  }
  static fromFahrenheit(f: number): Temperature {
    return Temperature.fromCelsius((f - 32) * 5 / 9);
  }
  get celsius(): number { return this.kelvin - 273.15; }
}

console.log(Temperature.fromFahrenheit(212).celsius.toFixed(1)); // 100.0
```

---

## JavaScript and TypeScript Specifics

### 18. How do prototypes relate to ES6 classes?

Every JavaScript object has an internal `[[Prototype]]` link. Property lookup walks the chain until it finds the property or reaches `null`. Calling a function with `new` creates an object whose prototype is the constructor's `F.prototype` property. `class` syntax (ES2015) is mostly syntactic sugar over this model, with differences: class bodies run in strict mode, a class constructor cannot be called without `new`, class declarations are not usable before definition (temporal dead zone), methods are non-enumerable, and it adds `#private` fields and `static` blocks.

```javascript
class Animal {
  constructor(name) { this.name = name; }
  speak() { return `${this.name} makes a sound`; }
}
class Dog extends Animal {
  speak() { return `${super.speak()} (woof)`; }
}

const d = new Dog("Rex");
console.log(Object.getPrototypeOf(d) === Dog.prototype);              // true
console.log(Object.getPrototypeOf(Dog.prototype) === Animal.prototype); // true
console.log(d.hasOwnProperty("speak"));                               // false, shared on the prototype
console.log(d.speak());                                               // Rex makes a sound (woof)

// The same thing without class syntax
function Cat(name) { this.name = name; }
Cat.prototype.speak = function () { return `${this.name} meows`; };
console.log(new Cat("Tom").speak());                                  // Tom meows

const proto = { greet() { return `hi ${this.name}`; } };
const o = Object.create(proto);   // prototypal inheritance without classes
o.name = "Ana";
console.log(o.greet());           // hi Ana
```

Key points: methods are shared on the prototype (one copy), instance fields are per object, `__proto__` is the legacy accessor (prefer `Object.getPrototypeOf`), and `instanceof` checks whether `C.prototype` is in the object's chain.

### 19. What is the difference between TypeScript `private` and `#private`?

| | TypeScript `private` | ECMAScript `#private` |
|---|----------------------|------------------------|
| Enforced | Compile time only | At runtime by the engine |
| Visible at runtime | Yes: `obj.secret`, `Object.keys`, `JSON.stringify` | No |
| Bypass | `obj["secret"]` or a cast | Not possible outside the class body |
| Subclass access | No (error), but a same-named subclass field conflicts | No; names are scoped to the declaring class |
| Works in plain JS | No (type annotation only) | Yes (ES2022) |

```typescript
class Secret {
  private tsPrivate = 1;
  #hardPrivate = 2;
  reveal(): number { return this.#hardPrivate; }
}

const s = new Secret();
console.log((s as any).tsPrivate); // 1, readable at runtime
console.log((s as any).hardPrivate, Object.keys(s)); // undefined [ 'tsPrivate' ]
console.log(s.reveal()); // 2
```

Use `#` when the field must be truly hidden (for example secrets, or library internals). Use `private` for ordinary design intent. Do not rely on TypeScript `private` for security. A closure also gives privacy without classes.

### 20. Why does `this` get lost, and how do you fix it?

In JavaScript, `this` is set by **how a function is called**, not where it is defined. Detaching a method (callback, event handler) loses the receiver. Arrow functions capture `this` lexically from the enclosing scope.

```typescript
class Counter {
  count = 0;
  inc(): void { this.count++; }
  incArrow = (): void => { this.count++; }; // bound per instance
}

const c = new Counter();
const detached = c.inc;
try { detached(); } catch (e) { console.log((e as Error).constructor.name); } // TypeError (this is undefined in a class)

const bound = c.inc.bind(c);
bound();
c.incArrow.call(null);       // arrow ignores call()
const arrow = c.incArrow;
arrow();
console.log(c.count);        // 3
```

Trade-off: an arrow-function field creates one function per instance (more memory, not on the prototype, harder to override or spy on). Prefer `bind` at the call site or in the constructor when only a few methods are passed around.

### 21. What is structural typing, and how does it affect OOP in TypeScript?

Java and C# are **nominal**: a type must explicitly declare `implements Foo`. TypeScript is **structural**: any object with the required shape is assignable, whether or not it declares the interface (the same idea as Go interfaces and Python protocols). This supports flexible, decoupled design, but unrelated types with identical shape are interchangeable, and `instanceof` does not work on interfaces because they are erased at runtime.

```typescript
interface Printable { print(): string; }

class Invoice { print(): string { return "invoice"; } }
const literal = { print: () => "literal" };

function show(p: Printable): void { console.log(p.print()); }
show(new Invoice()); // invoice
show(literal);       // literal, no `implements` needed

// Branding simulates nominal types
type UserId = string & { readonly __brand: "UserId" };
type OrderId = string & { readonly __brand: "OrderId" };
const uid = "u1" as UserId;
// const oid: OrderId = uid; // compile error
```

---

## Modeling and Trade-offs

### 22. What is the difference between an anemic and a rich domain model?

An **anemic** model has classes that only hold data (getters and setters), while services contain all the logic. Martin Fowler calls this an anti-pattern because it gives up the point of objects: bundling data with behavior and invariants. A **rich** model puts business rules in the entities and value objects that own the data, and objects cannot be put in an invalid state.

```typescript
// Anemic: any code can break the rule
class AnemicOrder { status = "draft"; items: string[] = []; }
class OrderService {
  submit(o: AnemicOrder): void {
    if (o.items.length === 0) throw new Error("empty order");
    o.status = "submitted";
  } // nothing stops someone writing o.status = "shipped" directly
}

// Rich: rules live with the data
class Order {
  #status: "draft" | "submitted" = "draft";
  #items: string[] = [];

  add(item: string): void {
    if (this.#status !== "draft") throw new Error("order is locked");
    this.#items.push(item);
  }
  submit(): void {
    if (this.#items.length === 0) throw new Error("empty order");
    this.#status = "submitted";
  }
  get status(): string { return this.#status; }
}

const order = new Order();
try { order.submit(); } catch (e) { console.log((e as Error).message); } // empty order
order.add("book");
order.submit();
console.log(order.status); // submitted
```

Anemic models are acceptable for simple CRUD, DTOs and data crossing a boundary (API payloads, database rows). A rich model pays off where business rules are complex (Domain-Driven Design: entities, value objects, aggregates). Keep orchestration, transactions and calls to external systems in application services.

### 23. How does OOP compare with functional programming?

They are not exclusive. Most modern languages (TypeScript, Kotlin, Scala, Java, C#, Python) mix both.

| Aspect | OOP | Functional |
|--------|-----|------------|
| Core unit | Object: state + behavior | Function, ideally pure |
| State | Encapsulated, usually mutable | Immutable data, passed explicitly |
| Reuse | Inheritance, composition | Higher-order functions, composition |
| Polymorphism | Subtype dispatch | Parametric types, pattern matching on variants |
| Extension | Easy to add new *types* (new subclass) | Easy to add new *operations* (new function) |
| Concurrency | Needs synchronization on shared mutable state | Immutability avoids most data races |
| Strength | Modeling entities with identity and lifecycle, plugin architectures, UI widgets | Data transformation pipelines, concurrency, predictable testing |

This is the **expression problem**: OOP makes adding a new variant easy and adding a new operation hard (touch every class), while functional style with algebraic data types is the opposite.

```typescript
// OOP: add a new Shape class without editing existing code
interface Shape { area(): number; }

// Functional: add a new operation without editing existing types
type Sh = { kind: "circle"; r: number } | { kind: "rect"; w: number; h: number };
const area = (s: Sh): number =>
  s.kind === "circle" ? Math.PI * s.r ** 2 : s.w * s.h;
const perimeter = (s: Sh): number =>
  s.kind === "circle" ? 2 * Math.PI * s.r : 2 * (s.w + s.h); // new operation, no existing code touched

console.log(area({ kind: "rect", w: 2, h: 3 }), perimeter({ kind: "rect", w: 2, h: 3 })); // 6 10
```

A practical stance: use objects for stateful components with identity and clear boundaries, and pure functions and immutable data for logic inside them.

### 24. Worked example: payments with polymorphism and composition

This combines an interface (polymorphism), constructor injection (DIP), and the Strategy pattern (composition over inheritance) instead of a `Payment` class hierarchy.

```typescript
interface PaymentMethod {
  charge(amountCents: number): string;
}

class CardPayment implements PaymentMethod {
  constructor(private last4: string) {}
  charge(amountCents: number): string {
    return `Charged ${amountCents / 100} to card ****${this.last4}`;
  }
}

class WalletPayment implements PaymentMethod {
  constructor(private email: string) {}
  charge(amountCents: number): string {
    return `Charged ${amountCents / 100} to wallet ${this.email}`;
  }
}

interface Discount {
  apply(amountCents: number): number;
}
class PercentOff implements Discount {
  constructor(private pct: number) {}
  apply(amountCents: number): number {
    return Math.round(amountCents * (1 - this.pct / 100));
  }
}
class NoDiscount implements Discount {
  apply(amountCents: number): number { return amountCents; }
}

class Checkout {
  constructor(private method: PaymentMethod, private discount: Discount = new NoDiscount()) {}
  pay(amountCents: number): string {
    return this.method.charge(this.discount.apply(amountCents));
  }
}

console.log(new Checkout(new CardPayment("4242")).pay(10000));
// Charged 100 to card ****4242
console.log(new Checkout(new WalletPayment("a@x.com"), new PercentOff(10)).pay(10000));
// Charged 90 to wallet a@x.com
```

A new payment method or discount is a new class. `Checkout` does not change (open/closed), and tests can pass in fakes. Money is stored as integer cents to avoid floating-point error.

### 25. What are the advantages and limits of OOP?

Advantages:

- **Modularity:** related data and behavior live together behind a stable interface.
- **Substitutability:** polymorphism allows new implementations without changing callers.
- **Maintainability:** encapsulation localizes change.
- **Modeling:** a natural fit for entities with identity and lifecycle, GUIs and plugin systems.

Limits:

- Deep inheritance hierarchies are rigid and fragile.
- Shared mutable state creates concurrency bugs and hidden coupling.
- Over-abstraction: needless interfaces, factories and managers add indirection without value.
- Poor fit for pure data transformation, where functions and immutable data are simpler.
- Object-relational mismatch: object graphs map awkwardly to relational tables.

OOP is a set of tools. The principles that matter most in practice are small interfaces, composition over inheritance, encapsulated invariants, and depending on abstractions at module boundaries. See [SOLID](../solid/README.md) and [Design Patterns](../design-patterns/README.md) for the follow-ups.
