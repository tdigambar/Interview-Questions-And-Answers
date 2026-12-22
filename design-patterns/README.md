# Design Patterns - Interview Guide

> Related: [SOLID Principles](../solid/README.md) · [OOP](../oop/README.md) · [System Design](../system-design/README.md) · [Microservices](../microservices/README.md)

A design pattern is a named, reusable solution to a recurring design problem, described by its intent, structure, and trade-offs. This guide covers the 23 Gang of Four (GoF) patterns, modern application and distributed-systems patterns (dependency injection, repository, CQRS, circuit breaker, saga, outbox, and others), and common anti-patterns. Each pattern lists its intent, when to use it, when not to, an example, trade-offs, and a real-world use. Examples are modern JavaScript or TypeScript (ES modules, `#private` fields, closures) and were run on Node 24.

## Table of Contents

- [Foundations](#foundations)
  - [1. What are design patterns, and how should you use them?](#1-what-are-design-patterns-and-how-should-you-use-them)
  - [2. How do patterns map to JavaScript and TypeScript features?](#2-how-do-patterns-map-to-javascript-and-typescript-features)
- [Creational Patterns](#creational-patterns)
  - [3. Singleton Pattern](#3-singleton-pattern)
  - [4. Factory Method Pattern](#4-factory-method-pattern)
  - [5. Abstract Factory Pattern](#5-abstract-factory-pattern)
  - [6. Builder Pattern](#6-builder-pattern)
  - [7. Prototype Pattern](#7-prototype-pattern)
- [Structural Patterns](#structural-patterns)
  - [8. Adapter Pattern](#8-adapter-pattern)
  - [9. Bridge Pattern](#9-bridge-pattern)
  - [10. Composite Pattern](#10-composite-pattern)
  - [11. Decorator Pattern](#11-decorator-pattern)
  - [12. Facade Pattern](#12-facade-pattern)
  - [13. Flyweight Pattern](#13-flyweight-pattern)
  - [14. Proxy Pattern](#14-proxy-pattern)
- [Behavioral Patterns](#behavioral-patterns)
  - [15. Chain of Responsibility Pattern (and Middleware)](#15-chain-of-responsibility-pattern-and-middleware)
  - [16. Command Pattern](#16-command-pattern)
  - [17. Interpreter Pattern](#17-interpreter-pattern)
  - [18. Iterator Pattern](#18-iterator-pattern)
  - [19. Mediator Pattern](#19-mediator-pattern)
  - [20. Memento Pattern](#20-memento-pattern)
  - [21. Observer Pattern](#21-observer-pattern)
  - [22. State Pattern](#22-state-pattern)
  - [23. Strategy Pattern](#23-strategy-pattern)
  - [24. Template Method Pattern](#24-template-method-pattern)
  - [25. Visitor Pattern](#25-visitor-pattern)
- [Modern Application Patterns](#modern-application-patterns)
  - [26. Dependency Injection](#26-dependency-injection)
  - [27. Repository Pattern](#27-repository-pattern)
  - [28. Unit of Work Pattern](#28-unit-of-work-pattern)
  - [29. CQRS (Command Query Responsibility Segregation)](#29-cqrs-command-query-responsibility-segregation)
  - [30. Pub/Sub Pattern](#30-pubsub-pattern)
  - [31. Anti-Corruption Layer](#31-anti-corruption-layer)
  - [32. Circuit Breaker Pattern](#32-circuit-breaker-pattern)
  - [33. Saga Pattern](#33-saga-pattern)
  - [34. Outbox Pattern](#34-outbox-pattern)
  - [35. Strangler Fig Pattern](#35-strangler-fig-pattern)
- [Anti-Patterns](#anti-patterns)
  - [36. What common anti-patterns should you recognize?](#36-what-common-anti-patterns-should-you-recognize)
- [Comparison and Interview Questions](#comparison-and-interview-questions)
  - [37. How do the structural patterns that wrap objects differ?](#37-how-do-the-structural-patterns-that-wrap-objects-differ)
  - [38. What is the difference between Factory Method and Abstract Factory?](#38-what-is-the-difference-between-factory-method-and-abstract-factory)
  - [39. What is the difference between Strategy and State?](#39-what-is-the-difference-between-strategy-and-state)
  - [40. What is the difference between Observer and Pub/Sub?](#40-what-is-the-difference-between-observer-and-pubsub)
  - [41. Which GoF patterns are unnecessary in modern JavaScript?](#41-which-gof-patterns-are-unnecessary-in-modern-javascript)
  - [42. Why is the Singleton considered harmful, and what do you use instead?](#42-why-is-the-singleton-considered-harmful-and-what-do-you-use-instead)
  - [43. When is an abstraction not worth it?](#43-when-is-an-abstraction-not-worth-it)
  - [44. How would you handle a payment that spans an order service, inventory, and a payment provider?](#44-how-would-you-handle-a-payment-that-spans-an-order-service-inventory-and-a-payment-provider)
  - [45. Can you combine multiple patterns?](#45-can-you-combine-multiple-patterns)
  - [46. How do design patterns relate to SOLID?](#46-how-do-design-patterns-relate-to-solid)

---

## Foundations

### 1. What are design patterns, and how should you use them?

The GoF book (Gamma, Helm, Johnson, Vlissides, 1994) cataloged 23 patterns in three groups:

| Group | Concern | Patterns |
|-------|---------|----------|
| Creational | How objects are created | Singleton, Factory Method, Abstract Factory, Builder, Prototype |
| Structural | How objects and classes are composed | Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy |
| Behavioral | How objects communicate and share responsibility | Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor |

Guidelines:
- Start from the problem (a growing `switch`, a hard-wired dependency, a tangled dependency graph), not from the pattern.
- A pattern is a trade-off. It adds indirection in exchange for flexibility in one specific dimension.
- Names are a shared vocabulary. Saying "this is a decorator" in review is faster than describing the structure.
- Patterns are language-dependent. Peter Norvig observed that many GoF patterns become trivial or invisible in languages with first-class functions and dynamic typing.

### 2. How do patterns map to JavaScript and TypeScript features?

| Pattern | Built-in or idiomatic equivalent |
|---------|----------------------------------|
| Singleton | An ES module (evaluated once, cached) exporting an instance |
| Strategy, Command, Template Method (hooks) | First-class functions and closures |
| Iterator | `Symbol.iterator`, generators, `for...of`, async generators |
| Observer | `EventEmitter`, `EventTarget`, RxJS `Observable`/`Subject` |
| Decorator | Higher-order functions; TypeScript/ECMAScript decorators for classes |
| Proxy | ES `Proxy` object |
| Prototype | `Object.create`, spread, `structuredClone` |
| Factory | Plain functions returning objects, maps of constructors |
| Builder | Options objects with defaults; builders only for staged validation |
| Chain of Responsibility | Express/Koa middleware, `compose` |
| State | Objects or maps of handlers; state machines such as XState |
| Visitor | Discriminated unions with exhaustive `switch` |
| Dependency Injection | Constructor or function parameters, one composition root |

Rule of thumb: if a pattern's only job is to pass behavior around, a function usually replaces the class hierarchy. Keep classes when the object has identity, state, or several collaborating methods.

---

## Creational Patterns

### 3. Singleton Pattern

**Intent.** Ensure a class has one instance and provide a global access point to it.

**Use when.** Exactly one instance is required by the domain or the resource (process-wide config, connection pool, logger), and sharing it is safe.

**Do not use when.** The "one instance" is only a convenience. Hidden global state makes tests order-dependent, couples every caller to the concrete class, and blocks parallel instances (multi-tenant, per-request).

**JS mapping.** An ES module is evaluated once per module graph, so exporting an instance is a singleton without ceremony.

```ts
// logger.ts: the module is the singleton
class Logger {
  #lines: string[] = [];
  log(message: string): void { this.#lines.push(message); }
  get lines(): readonly string[] { return this.#lines; }
}
export const logger = new Logger();

// Explicit class version (needed only if you must control lazy creation)
class Config {
  static #instance?: Config;
  readonly env: string;
  private constructor() { this.env = process.env.NODE_ENV ?? 'development'; }
  static get instance(): Config { return (Config.#instance ??= new Config()); }
}

console.log(Config.instance === Config.instance); // true
logger.log('started');
console.log(logger.lines);
```

**Trade-offs.**
- Hidden dependency: prefer passing the instance in (see [Dependency Injection](#26-dependency-injection)) and let the composition root create one.
- In Java, use an enum or the holder idiom for a thread-safe singleton ([Java: thread-safe Singleton](../java/README.md#38-how-do-you-implement-a-thread-safe-singleton)).
- One per module graph, not per machine: duplicate package versions, bundler duplicates, worker threads, and cluster processes each get their own copy.
- Tests need a reset hook or a fresh module registry.

**Real-world.** A shared database pool created once in `db.js`; Node's `console` and `process` globals.

### 4. Factory Method Pattern

**Intent.** Define an interface for creating an object, and let the creator (or a function) decide which concrete class to instantiate.

**Use when.** Callers should not know concrete types, the type depends on runtime input (config, file extension, feature flag), or construction logic should be centralized.

**Do not use when.** There is one concrete type and no variation. `new Foo()` is clearer.

**Variants.** GoF *Factory Method* lets subclasses override a creating method. A *simple factory* (a function with a `switch` or a lookup map) is the more common form in JS and is not a GoF pattern.

```ts
interface Notifier { send(to: string, text: string): string }

class EmailNotifier implements Notifier {
  send(to: string, text: string): string { return `email to ${to}: ${text}`; }
}
class SmsNotifier implements Notifier {
  send(to: string, text: string): string { return `sms to ${to}: ${text}`; }
}

// Simple factory: a registry keeps it open for extension
const notifiers: Record<string, () => Notifier> = {
  email: () => new EmailNotifier(),
  sms: () => new SmsNotifier(),
};

function createNotifier(channel: string): Notifier {
  const make = notifiers[channel];
  if (!make) throw new Error(`Unknown channel: ${channel}`);
  return make();
}

// GoF Factory Method: the subclass chooses the product
abstract class Alert {
  protected abstract createNotifier(): Notifier;
  raise(to: string): string { return this.createNotifier().send(to, 'ALERT'); }
}
class UrgentAlert extends Alert {
  protected createNotifier(): Notifier { return new SmsNotifier(); }
}

console.log(createNotifier('email').send('a@b.c', 'hi'));
console.log(new UrgentAlert().raise('+91-000'));
```

**Trade-offs.** Centralizes creation and decouples callers from classes. Adds an indirection, and string keys lose compile-time safety unless typed as a union (`'email' | 'sms'`).

**Real-world.** `document.createElement(tag)`, `Buffer.from(...)`, `React.createElement`, and `Intl` constructors that pick behavior from a locale.

### 5. Abstract Factory Pattern

**Intent.** Create *families* of related objects that must be used together, without naming their concrete classes.

**Use when.** Several products vary together along one axis (cloud vs local infrastructure, light vs dark theme, one database vendor), and mixing products from different families would be a bug.

**Do not use when.** There is a single product type (use [Factory Method Pattern](#4-factory-method-pattern)), or the families rarely change.

```ts
interface Storage { put(key: string, value: string): string }
interface Queue { push(message: string): string }

interface Infra {
  storage(): Storage;
  queue(): Queue;
}

const localInfra: Infra = {
  storage: () => ({ put: (k, v) => `memory:${k}=${v}` }),
  queue: () => ({ push: (m) => `in-process queue got ${m}` }),
};

const cloudInfra: Infra = {
  storage: () => ({ put: (k, v) => `s3://bucket/${k}=${v}` }),
  queue: () => ({ push: (m) => `sqs got ${m}` }),
};

function runApp(infra: Infra): void {
  console.log(infra.storage().put('a', '1'));
  console.log(infra.queue().push('job'));
}

runApp(process.env.NODE_ENV === 'production' ? cloudInfra : localInfra);
```

**Trade-offs.** Guarantees product compatibility and makes whole-family swaps trivial. Adding a new product type (a `cache()` method) changes every factory.

**Real-world.** UI toolkits that produce themed widget sets; a test composition root swapping every I/O adapter for fakes.

### 6. Builder Pattern

**Intent.** Construct a complex object step by step, separating construction from representation.

**Use when.** Construction has many optional parts, ordering or validation rules, or should produce an immutable result.

**Do not use when.** The object has a few fields. In JS, an options object with defaults covers most cases.

```ts
// Idiomatic JS first: an options object with defaults
interface RequestOptions { method?: string; headers?: Record<string, string>; timeoutMs?: number }
function request(url: string, { method = 'GET', headers = {}, timeoutMs = 5000 }: RequestOptions = {}) {
  return { url, method, headers, timeoutMs };
}
console.log(request('/users', { method: 'POST' }));

// Builder: worthwhile when you need staged validation and an immutable product
class QueryBuilder {
  #table: string;
  #where: string[] = [];
  #limit?: number;

  constructor(table: string) { this.#table = table; }
  where(condition: string): this { this.#where.push(condition); return this; }
  limit(n: number): this { this.#limit = n; return this; }

  build(): string {
    if (this.#limit !== undefined && this.#limit <= 0) throw new Error('limit must be positive');
    const clause = this.#where.length ? ` WHERE ${this.#where.join(' AND ')}` : '';
    const limit = this.#limit !== undefined ? ` LIMIT ${this.#limit}` : '';
    return `SELECT * FROM ${this.#table}${clause}${limit}`;
  }
}

console.log(new QueryBuilder('users').where('age > 18').where("country = 'IN'").limit(10).build());
```

Never build SQL by concatenating user input. A real query builder passes values as bound parameters.

**Trade-offs.** Readable construction and a single place for validation. Costs an extra class, and a mutable builder is not safe to share between calls.

**Real-world.** Knex and Kysely query builders, `URLSearchParams`, `new Intl.DateTimeFormat(locale, options)` (options object form), Java's `StringBuilder`.

### 7. Prototype Pattern

**Intent.** Create new objects by copying an existing instance instead of constructing from scratch.

**Use when.** Construction is expensive or complicated and a configured instance can be cloned, or when you need copies for undo, snapshots, or test fixtures.

**Do not use when.** Objects hold resources that cannot be copied (sockets, file handles) or deep graphs with cycles you cannot clone safely.

**JS mapping.** JavaScript is prototype-based: `Object.create(proto)` links to a prototype, spread makes shallow copies, and `structuredClone` makes deep copies of plain data. `structuredClone` does not preserve class prototypes or copy functions.

```js
const defaults = { theme: 'dark', features: { beta: false } };

const shallow = { ...defaults };
shallow.features.beta = true;
console.log(defaults.features.beta); // true: nested object is shared

const deep = structuredClone(defaults);
deep.features.beta = false;
console.log(defaults.features.beta); // still true: deep copy is independent

class Point {
  constructor(x, y) { this.x = x; this.y = y; }
  clone() { return new Point(this.x, this.y); }
  norm() { return Math.hypot(this.x, this.y); }
}

const p = new Point(3, 4);
console.log(structuredClone(p) instanceof Point); // false: methods are lost
console.log(p.clone().norm());                   // 5
```

**Trade-offs.** Avoids repeated setup cost. Deep-versus-shallow copy bugs are the common failure, and each class needs a correct `clone`.

**Real-world.** Copying a base configuration per tenant, immutable updates with spread in Redux reducers, `Object.create(null)` dictionaries.

---

## Structural Patterns

### 8. Adapter Pattern

**Intent.** Convert the interface of an existing class into the one clients expect.

**Use when.** You must integrate a library, legacy module, or service whose interface you cannot or should not change.

**Do not use when.** You own both sides and can change the interface directly. Also avoid adapters that hide meaningful semantic differences (see [Anti-Corruption Layer](#31-anti-corruption-layer) for model translation).

```ts
// What our code expects
interface PaymentGateway { charge(amountInRupees: number, token: string): Promise<{ ok: boolean }> }

// A vendor SDK we cannot change: amounts in paise, different method and result shape
class VendorClient {
  async makePayment(req: { amountPaise: number; source: string }): Promise<{ status: 'SUCCESS' | 'FAILED' }> {
    return { status: req.amountPaise > 0 ? 'SUCCESS' : 'FAILED' };
  }
}

class VendorGatewayAdapter implements PaymentGateway {
  #client: VendorClient;
  constructor(client: VendorClient) { this.#client = client; }

  async charge(amountInRupees: number, token: string): Promise<{ ok: boolean }> {
    const res = await this.#client.makePayment({ amountPaise: Math.round(amountInRupees * 100), source: token });
    return { ok: res.status === 'SUCCESS' };
  }
}

const gateway: PaymentGateway = new VendorGatewayAdapter(new VendorClient());
console.log(await gateway.charge(499.5, 'tok_123')); // { ok: true }
```

**Trade-offs.** Isolates vendor details so a vendor swap touches one file. Adds a layer and must be kept in sync with the vendor interface.

**Real-world.** `util.promisify` (callback to promise adapter), database driver wrappers, a logger interface over Winston or Pino.

### 9. Bridge Pattern

**Intent.** Split an abstraction from its implementation so the two can vary independently.

**Use when.** Two dimensions of variation would otherwise produce a class per combination (message type x delivery channel).

**Do not use when.** Only one dimension varies, or the dimensions are not truly independent. Bridge is planned up front, whereas [Adapter Pattern](#8-adapter-pattern) is a retrofit for interfaces that already exist.

```ts
interface Sender { deliver(text: string): string }

class EmailSender implements Sender { deliver(text: string): string { return `EMAIL: ${text}`; } }
class SlackSender implements Sender { deliver(text: string): string { return `SLACK: ${text}`; } }

// Abstraction hierarchy holds a reference to the implementation hierarchy
abstract class Message {
  protected sender: Sender;
  constructor(sender: Sender) { this.sender = sender; }
  abstract send(): string;
}
class OutageMessage extends Message {
  send(): string { return this.sender.deliver('Service outage'); }
}
class ReceiptMessage extends Message {
  send(): string { return this.sender.deliver('Payment received'); }
}

// 2 abstractions x 2 senders, with 4 classes instead of 4 combinations
console.log(new OutageMessage(new SlackSender()).send());
console.log(new ReceiptMessage(new EmailSender()).send());
```

**Trade-offs.** Avoids a combinatorial class explosion and allows runtime swapping. It is more upfront design, and the structure looks like Strategy (the difference is intent: Bridge structures a whole hierarchy, Strategy swaps one algorithm).

**Real-world.** Database driver interfaces separating query API from vendor drivers, cross-platform graphics libraries separating shapes from renderers (commonly cited examples).

### 10. Composite Pattern

**Intent.** Compose objects into tree structures and let clients treat single objects and groups uniformly.

**Use when.** Data is naturally a tree (files and folders, menus, org charts, UI components) and operations should work on a leaf or a subtree the same way.

**Do not use when.** The structure is flat, or leaves and containers have very different operations (a shared interface becomes forced).

```ts
interface FsNode { name: string; size(): number }

class File implements FsNode {
  name: string;
  #bytes: number;
  constructor(name: string, bytes: number) { this.name = name; this.#bytes = bytes; }
  size(): number { return this.#bytes; }
}

class Folder implements FsNode {
  name: string;
  #children: FsNode[] = [];
  constructor(name: string) { this.name = name; }
  add(...nodes: FsNode[]): this { this.#children.push(...nodes); return this; }
  size(): number { return this.#children.reduce((sum, c) => sum + c.size(), 0); }
}

const root = new Folder('root').add(new File('a.txt', 100), new Folder('src').add(new File('b.ts', 250)));
console.log(root.size()); // 350
```

**Trade-offs.** Simple client code and easy recursion. A uniform interface can let leaves expose meaningless methods (`add`), and deep trees need care for cycles and performance.

**Real-world.** The DOM, React component trees, ASTs, nested permission groups.

### 11. Decorator Pattern

**Intent.** Attach extra behavior to an object dynamically by wrapping it in another object that has the same interface.

**Use when.** You need to combine optional behaviors (caching, logging, retry, metrics) without a subclass for each combination, or add behavior around a function.

**Do not use when.** The behavior needs to know the wrapped object's internals, or order sensitivity makes stacking error-prone.

**JS mapping.** For functions, a decorator is a higher-order function. For objects, wrap with a class that implements the same interface. TypeScript supports ECMAScript-style class and method decorators (a syntax feature), which are related but not identical to the GoF pattern.

```ts
// Function decorators: higher-order functions
const withRetry = <A extends unknown[], R>(fn: (...a: A) => Promise<R>, times: number) =>
  async (...args: A): Promise<R> => {
    let lastError: unknown;
    for (let i = 0; i < times; i++) {
      try { return await fn(...args); } catch (e) { lastError = e; }
    }
    throw lastError;
  };

const withTiming = <A extends unknown[], R>(fn: (...a: A) => Promise<R>, label: string) =>
  async (...args: A): Promise<R> => {
    const start = performance.now();
    try { return await fn(...args); }
    finally { console.log(`${label} took ${(performance.now() - start).toFixed(1)}ms`); }
  };

let calls = 0;
const flaky = async (id: number) => { if (++calls < 3) throw new Error('boom'); return `user-${id}`; };
const robust = withTiming(withRetry(flaky, 3), 'getUser');
console.log(await robust(7)); // user-7 after 3 attempts

// Object decorator: same interface, added caching
interface UserRepo { find(id: number): Promise<string> }
class CachedUserRepo implements UserRepo {
  #inner: UserRepo;
  #cache = new Map<number, string>();
  constructor(inner: UserRepo) { this.#inner = inner; }
  async find(id: number): Promise<string> {
    if (!this.#cache.has(id)) this.#cache.set(id, await this.#inner.find(id));
    return this.#cache.get(id)!;
  }
}
const repo = new CachedUserRepo({ find: async (id) => { console.log('db hit'); return `user-${id}`; } });
await repo.find(1);
await repo.find(1); // served from cache; "db hit" printed once
```

**Trade-offs.** Flexible composition without subclass explosion. Many small wrappers hurt debuggability (deep stack traces), and the order of wrapping changes behavior (retry around timing differs from timing around retry).

**Real-world.** Express/Koa middleware wrapping handlers, Java I/O streams (`BufferedInputStream`), `React.memo` and higher-order components.

### 12. Facade Pattern

**Intent.** Provide a simple, unified interface to a complex subsystem.

**Use when.** Clients repeatedly orchestrate the same several subsystem calls, or you want to layer a subsystem and limit what callers can reach.

**Do not use when.** It would only forward calls one-to-one, or it grows into a god object that owns business rules for the whole system.

```ts
class Inventory { reserve(sku: string): void { console.log(`reserved ${sku}`); } }
class Payments { charge(amount: number): string { return `charged ${amount}`; } }
class Shipping { schedule(sku: string): string { return `shipping ${sku}`; } }

// Clients call one method instead of coordinating three subsystems
class CheckoutFacade {
  #inventory = new Inventory();
  #payments = new Payments();
  #shipping = new Shipping();

  placeOrder(sku: string, amount: number): string[] {
    this.#inventory.reserve(sku);
    return [this.#payments.charge(amount), this.#shipping.schedule(sku)];
  }
}

console.log(new CheckoutFacade().placeOrder('SKU-1', 999));
```

**Trade-offs.** Lower coupling and an easier mental model. Subsystems stay accessible, so a facade does not enforce encapsulation unless you also restrict imports. It differs from Adapter: a facade simplifies a whole subsystem and defines a new interface, an adapter makes one existing interface fit another.

**Real-world.** `fetch` over low-level HTTP, Node's `fs.promises.readFile` over open/read/close, an SDK's high-level client.

### 13. Flyweight Pattern

**Intent.** Share common, immutable state among many objects to cut memory use.

**Use when.** An application creates huge numbers of similar objects (glyphs, map tiles, particles) and most of their state can be shared.

**Do not use when.** Object counts are modest or the state is mostly unique. Profile first.

```ts
// Intrinsic (shared, immutable) state is cached. Extrinsic state is passed in.
interface TreeType { readonly name: string; readonly color: string; draw(x: number, y: number): string }

const treeTypes = new Map<string, TreeType>();
function getTreeType(name: string, color: string): TreeType {
  const key = `${name}:${color}`;
  let type = treeTypes.get(key);
  if (!type) {
    type = { name, color, draw: (x, y) => `${name}(${color}) at ${x},${y}` };
    treeTypes.set(key, type);
  }
  return type;
}

const forest = Array.from({ length: 100_000 }, (_, i) => ({ x: i, y: i * 2, type: getTreeType('oak', 'green') }));
console.log(forest.length, treeTypes.size); // 100000 1
console.log(forest[5].type.draw(forest[5].x, forest[5].y));
```

**Trade-offs.** Large memory savings. Code is more complex, shared objects must be immutable, and you trade memory for lookups.

**Real-world.** Text editors sharing glyph data, game engines sharing sprite or mesh data, string interning in language runtimes.

### 14. Proxy Pattern

**Intent.** Provide a stand-in for another object to control access to it.

**Use when.** You need lazy initialization (virtual proxy), access control (protection proxy), caching, logging, remote calls (remote proxy), or validation around an object without changing it.

**Do not use when.** A plain function wrapper is enough, or the interception overhead matters on a hot path.

**Decorator vs Proxy.** Both wrap an object with the same interface. A decorator adds behavior the client asked for. A proxy controls access and usually creates or locates the real subject itself.

**JS mapping.** ES `Proxy` intercepts property access, assignment, calls, and more.

```ts
interface Account { balance: number }

// Protection and validation proxy using ES Proxy
function guarded(account: Account, role: 'admin' | 'viewer'): Account {
  return new Proxy(account, {
    set(target, prop, value) {
      if (role !== 'admin') throw new Error('read-only');
      if (prop === 'balance' && typeof value !== 'number') throw new TypeError('balance must be a number');
      return Reflect.set(target, prop, value);
    },
  });
}

const acct = guarded({ balance: 100 }, 'viewer');
console.log(acct.balance);
try { acct.balance = 0; } catch (e) { console.log((e as Error).message); } // read-only

// Virtual proxy: create the expensive object on first use
class LazyReport {
  #real?: { render(): string };
  render(): string {
    this.#real ??= (console.log('loading report...'), { render: () => 'REPORT' });
    return this.#real.render();
  }
}
const lazy = new LazyReport();
console.log(lazy.render());
console.log(lazy.render()); // "loading report..." printed once
```

**Trade-offs.** Transparent control over access. Adds indirection and latency, and ES `Proxy` has subtle behavior with private fields (`#x` access through a proxy of a class instance throws).

**Real-world.** Vue 3 reactivity (built on `Proxy`), MobX, API gateways and caching reverse proxies, ORMs returning lazy-loaded relations.

---

## Behavioral Patterns

### 15. Chain of Responsibility Pattern (and Middleware)

**Intent.** Pass a request along a chain of handlers. Each handler decides to process it, pass it on, or stop the chain.

**Use when.** Several objects may handle a request and the handler is not known in advance, or you need an ordered pipeline of cross-cutting steps (authentication, logging, validation, error handling).

**Do not use when.** Exactly one handler is always right (a direct call or lookup is simpler), or the order is hard to reason about and untested.

**Middleware.** Express, Koa, and similar frameworks implement a chain where each step receives `next`. A step can run code before and after the rest of the chain, which makes it closer to a combination of Chain of Responsibility and [Decorator Pattern](#11-decorator-pattern).

```ts
type Ctx = { path: string; user?: string; log: string[] };
type Next = () => Promise<void>;
type Middleware = (ctx: Ctx, next: Next) => Promise<void>;

function compose(middlewares: Middleware[]) {
  return (ctx: Ctx): Promise<void> => {
    let index = -1;
    const dispatch = async (i: number): Promise<void> => {
      if (i <= index) throw new Error('next() called multiple times');
      index = i;
      const fn = middlewares[i];
      if (fn) await fn(ctx, () => dispatch(i + 1));
    };
    return dispatch(0);
  };
}

const timing: Middleware = async (ctx, next) => {
  ctx.log.push('timing: start');
  await next();
  ctx.log.push('timing: end');
};
const auth: Middleware = async (ctx, next) => {
  if (ctx.path.startsWith('/admin') && ctx.user !== 'root') {
    ctx.log.push('auth: denied'); // short-circuit: next() is not called
    return;
  }
  await next();
};
const handler: Middleware = async (ctx) => { ctx.log.push(`handled ${ctx.path}`); };

const run = compose([timing, auth, handler]);

const ok: Ctx = { path: '/home', log: [] };
await run(ok);
console.log(ok.log); // [ 'timing: start', 'handled /home', 'timing: end' ]

const denied: Ctx = { path: '/admin', log: [] };
await run(denied);
console.log(denied.log); // [ 'timing: start', 'auth: denied', 'timing: end' ]
```

**Trade-offs.** Decouples sender from receivers and makes pipelines composable. A request may fall off the end unhandled, order bugs are subtle, and debugging requires following the chain.

**Real-world.** Express/Koa/Fastify hooks, Redux middleware, servlet filters, DOM event bubbling, support escalation tiers.

### 16. Command Pattern

**Intent.** Encapsulate a request as an object so you can parameterize, queue, log, and undo operations.

**Use when.** You need undo/redo, job queues, macros, audit logs, or deferred and retried execution.

**Do not use when.** You only need to call a function now. A direct call is simpler than a command class.

**JS mapping.** A closure is already a command. Use an object with `execute` and `undo` when you need history.

```ts
interface Command { execute(): void; undo(): void }

class Editor {
  text = '';
  #history: Command[] = [];

  run(cmd: Command): void { cmd.execute(); this.#history.push(cmd); }
  undo(): void { this.#history.pop()?.undo(); }
}

const append = (editor: Editor, s: string): Command => ({
  execute: () => { editor.text += s; },
  undo: () => { editor.text = editor.text.slice(0, -s.length); },
});

const ed = new Editor();
ed.run(append(ed, 'Hello'));
ed.run(append(ed, ' World'));
console.log(ed.text); // Hello World
ed.undo();
console.log(ed.text); // Hello
```

**Trade-offs.** Decouples invoker from receiver and enables history, queues, and retries. Each action becomes an object, and undo must correctly reverse side effects (non-trivial for I/O).

**Real-world.** Editor undo stacks, job queues such as BullMQ (a job is a serialized command), database migrations (`up`/`down`), Redux actions as serializable commands.

### 17. Interpreter Pattern

**Intent.** Define a representation for a simple grammar and an interpreter that evaluates sentences in it.

**Use when.** You have a small, stable domain language (business rules, filters, search expressions) that users or configuration express.

**Do not use when.** The grammar is large or changing. Use a parser generator or an existing engine instead (a rule engine, JSONLogic, a SQL parser).

```ts
type Ctx = Record<string, number>;
interface Expr { evaluate(ctx: Ctx): boolean }

const gt = (key: string, n: number): Expr => ({ evaluate: (c) => c[key] > n });
const lt = (key: string, n: number): Expr => ({ evaluate: (c) => c[key] < n });
const and = (...exprs: Expr[]): Expr => ({ evaluate: (c) => exprs.every((e) => e.evaluate(c)) });
const or = (...exprs: Expr[]): Expr => ({ evaluate: (c) => exprs.some((e) => e.evaluate(c)) });

// Rule: (age > 18 AND age < 65) OR vip > 0
const eligible = or(and(gt('age', 18), lt('age', 65)), gt('vip', 0));
console.log(eligible.evaluate({ age: 30, vip: 0 })); // true
console.log(eligible.evaluate({ age: 70, vip: 0 })); // false
console.log(eligible.evaluate({ age: 70, vip: 1 })); // true
```

**Trade-offs.** Easy to extend with new expression types in a small grammar. Class counts and performance degrade as the grammar grows, and parsing text into the tree is a separate problem not solved by the pattern.

**Real-world.** Regular expression engines, template engines, SQL/GraphQL query evaluation, feature-flag targeting rules.

### 18. Iterator Pattern

**Intent.** Provide a way to traverse a collection without exposing its internal structure.

**Use when.** You want a uniform traversal over custom structures, lazy or infinite sequences, or paginated sources.

**Do not use when.** A plain array and `for...of` suffice.

**JS mapping.** The iterator protocol (`[Symbol.iterator]`) is built into the language. Generators (`function*`) implement it with `yield`, and async generators (`async function*`) with `for await...of` handle streams and pagination.

```js
// Custom collection made iterable with a generator
class Range {
  constructor(from, to) { this.from = from; this.to = to; }
  *[Symbol.iterator]() {
    for (let i = this.from; i <= this.to; i++) yield i;
  }
}
console.log([...new Range(1, 5)]); // [1, 2, 3, 4, 5]

// Lazy infinite sequence
function* naturals() { let n = 1; while (true) yield n++; }
function* take(n, it) { let i = 0; for (const v of it) { if (i++ >= n) return; yield v; } }
console.log([...take(3, naturals())]); // [1, 2, 3]

// Async generator hides pagination from the consumer
async function* pages(fetchPage) {
  for (let page = 1; ; page++) {
    const items = await fetchPage(page);
    if (items.length === 0) return;
    yield* items;
  }
}
const fakeApi = async (p) => (p <= 2 ? [`item-${p}a`, `item-${p}b`] : []);
for await (const item of pages(fakeApi)) console.log(item);
```

**Trade-offs.** Decouples traversal from storage and enables laziness. Iterators are single-use and stateful, and breaking out of a loop early should release resources (generators run `finally` on `return`).

**Real-world.** `Map`, `Set`, `String`, and `Array` iteration, Node streams as async iterables, database cursors.

### 19. Mediator Pattern

**Intent.** Centralize communication between objects so they refer to the mediator instead of to one another.

**Use when.** Many components interact in tangled many-to-many ways (form fields that enable or disable each other, chat participants, UI widgets, modules in a workflow).

**Do not use when.** The mediator would become a god object. Prefer [Observer Pattern](#21-observer-pattern) when one source simply broadcasts to unknown listeners.

```ts
class ChatRoom {
  #members = new Map<string, (from: string, text: string) => void>();

  join(name: string, onMessage: (from: string, text: string) => void): void {
    this.#members.set(name, onMessage);
  }
  send(from: string, text: string, to?: string): void {
    for (const [name, receive] of this.#members) {
      if (name !== from && (!to || to === name)) receive(from, text);
    }
  }
}

const room = new ChatRoom();
room.join('ana', (from, text) => console.log(`ana got ${text} from ${from}`));
room.join('raj', (from, text) => console.log(`raj got ${text} from ${from}`));
room.send('ana', 'hello');         // only raj receives
room.send('raj', 'psst', 'ana');   // only ana receives
```

**Trade-offs.** Reduces N-to-N dependencies to N-to-1 and makes interactions explicit. The mediator can absorb too much logic and become the new bottleneck.

**Real-world.** Air traffic control, message-bus libraries such as MediatR in .NET, UI form controllers, Redux's store mediating between components.

### 20. Memento Pattern

**Intent.** Capture an object's internal state in a snapshot so it can be restored later, without exposing the internals.

**Use when.** You need undo, rollback, checkpoints, or time-travel debugging.

**Do not use when.** State is large and snapshots are frequent (memory cost). Prefer storing commands or diffs, or use immutable structures with structural sharing.

```ts
class Document {
  #text = '';
  type(s: string): void { this.#text += s; }
  get text(): string { return this.#text; }
  // The memento is opaque to the caller
  save(): { readonly text: string } { return Object.freeze({ text: this.#text }); }
  restore(snapshot: { readonly text: string }): void { this.#text = snapshot.text; }
}

const doc = new Document();
doc.type('draft 1');
const checkpoint = doc.save();
doc.type(' + oops');
doc.restore(checkpoint);
console.log(doc.text); // draft 1
```

**Trade-offs.** Preserves encapsulation. Snapshots cost memory and must be deep copies when state contains nested mutable data.

**Real-world.** Redux DevTools time travel, editor checkpoints, database savepoints, game save files.

### 21. Observer Pattern

**Intent.** Define a one-to-many dependency so that when one object (the subject) changes, its dependents (observers) are notified automatically.

**Use when.** A change in one place must trigger reactions in several others, and the subject should not know who they are.

**Do not use when.** There is one known dependent (call it directly), or you need delivery guarantees across processes (see [Pub/Sub Pattern](#30-pubsub-pattern)).

**JS mapping.** Use Node's `EventEmitter` or the DOM `EventTarget` for events, and RxJS `Observable`/`Subject` when you need to compose streams (debounce, merge, switchMap). A small observable store is a few lines.

```js
import { EventEmitter } from 'node:events';

// 1. Node EventEmitter
const orders = new EventEmitter();
orders.on('placed', (id) => console.log(`email for ${id}`));
orders.once('placed', (id) => console.log(`first order bonus for ${id}`));
orders.emit('placed', 'A1');
orders.emit('placed', 'A2'); // the bonus handler already ran once

// 2. Minimal observable store: subscribe returns an unsubscribe function
function createStore(initial) {
  let state = initial;
  const listeners = new Set();
  return {
    get: () => state,
    set(next) { state = next; listeners.forEach((l) => l(state)); },
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
  };
}

const store = createStore(0);
const unsubscribe = store.subscribe((v) => console.log('value is', v));
store.set(1);
unsubscribe();
store.set(2); // no output: unsubscribed
```

**Trade-offs.**
- Loose coupling, dynamic subscriptions.
- Memory leaks when listeners are never removed (Node warns above 10 listeners per event by default).
- Notification order, synchronous execution, and errors thrown by one listener are easy to get wrong. `EventEmitter` calls listeners synchronously in registration order, and an exception stops later listeners.
- Hard to trace the flow of control.

**Real-world.** DOM events, Node streams, RxJS, Vue and MobX reactivity, Redux `subscribe`.

### 22. State Pattern

**Intent.** Let an object change its behavior when its internal state changes, as if it changed class.

**Use when.** Behavior depends on state, and the same state checks (`if (status === ...)`) are repeated across many methods, or the transition rules are complex.

**Do not use when.** There are two or three states with simple rules. An enum or union type plus a `switch` is clearer.

**JS mapping.** A map from state name to handler object is enough, with no class hierarchy needed. For large machines, use a state-machine library (for example XState).

```ts
type Status = 'pending' | 'paid' | 'shipped' | 'cancelled';
interface Handlers { pay?: Status; ship?: Status; cancel?: Status }

// The transition table is the state pattern in data form
const transitions: Record<Status, Handlers> = {
  pending:   { pay: 'paid', cancel: 'cancelled' },
  paid:      { ship: 'shipped', cancel: 'cancelled' },
  shipped:   {},
  cancelled: {},
};

class Order {
  status: Status = 'pending';
  apply(action: keyof Handlers): this {
    const next = transitions[this.status][action];
    if (!next) throw new Error(`Cannot ${action} when ${this.status}`);
    this.status = next;
    return this;
  }
}

const order = new Order().apply('pay').apply('ship');
console.log(order.status); // shipped
try { order.apply('cancel'); } catch (e) { console.log((e as Error).message); } // Cannot cancel when shipped
```

**Trade-offs.** Illegal transitions are impossible to miss and rules live in one place. The class-per-state version multiplies classes. A table is compact but pushes per-state behavior into separate code.

**Real-world.** Order and payment lifecycles, TCP connection states, UI wizards, Promise states (pending, fulfilled, rejected).

### 23. Strategy Pattern

**Intent.** Define a family of interchangeable algorithms and let the client choose one at runtime.

**Use when.** Several ways of doing the same job exist (pricing, sorting, routing, compression) and the choice varies by context or configuration. It replaces type-based `switch` blocks.

**Do not use when.** There is one algorithm or the variants never change.

**JS mapping.** A strategy is a function. Pass a function (or a map of functions) instead of a class hierarchy. Use classes when a strategy has its own state or several methods.

```ts
type DiscountStrategy = (subtotal: number) => number;

const noDiscount: DiscountStrategy = (s) => s;
const percent = (p: number): DiscountStrategy => (s) => s * (1 - p / 100);
const flat = (amount: number): DiscountStrategy => (s) => Math.max(0, s - amount);

function checkout(subtotal: number, discount: DiscountStrategy = noDiscount): number {
  return discount(subtotal);
}

console.log(checkout(1000));              // 1000
console.log(checkout(1000, percent(10))); // 900
console.log(checkout(1000, flat(150)));   // 850

// Built-in example: Array.prototype.sort takes a comparison strategy
console.log(['pear', 'fig', 'apple'].sort((a, b) => a.length - b.length));
```

**Trade-offs.** Removes conditionals and isolates algorithms for testing. Clients must know which strategy to choose, and trivial cases do not need the abstraction.

**State vs Strategy.** See [the comparison](#39-what-is-the-difference-between-strategy-and-state).

**Strategy and OCP.** Strategy is one way to meet the Open/Closed Principle: new behavior is a new strategy, not an edit to the caller. See [OCP vs Strategy](../solid/README.md#17-what-is-the-difference-between-ocp-and-the-strategy-pattern) and the [OCP violation and fix](../solid/README.md#2-openclosed-principle-ocp).

**Real-world.** Passport.js authentication strategies, `Array.sort` comparators, retry back-off policies, compression algorithm selection.

### 24. Template Method Pattern

**Intent.** Define the skeleton of an algorithm in a base class and let subclasses override specific steps.

**Use when.** Several variants share the same overall steps and differ only in a few of them.

**Do not use when.** Variation is better expressed by passing functions (see [Strategy Pattern](#23-strategy-pattern)), or the hierarchy would be deep. Inheritance couples subclasses to the base class (fragile base class problem), and subclasses must honor the base contract ([LSP](../solid/README.md)).

```ts
abstract class Importer {
  // The template method: fixed order of steps
  async run(raw: string): Promise<string[]> {
    const rows = this.parse(raw);
    const valid = rows.filter((r) => this.validate(r));
    return valid.map((r) => this.format(r));
  }
  protected abstract parse(raw: string): string[];
  protected validate(row: string): boolean { return row.trim().length > 0; } // optional hook
  protected format(row: string): string { return row.trim(); }               // optional hook
}

class CsvImporter extends Importer {
  protected parse(raw: string): string[] { return raw.split(','); }
}
class LineImporter extends Importer {
  protected parse(raw: string): string[] { return raw.split('\n'); }
  protected format(row: string): string { return row.toUpperCase(); }
}

console.log(await new CsvImporter().run('a, b,, c'));       // [ 'a', 'b', 'c' ]
console.log(await new LineImporter().run('x\n\ny'));         // [ 'X', 'Y' ]

// Function-based equivalent: pass the varying steps in
const runImport = (raw: string, parse: (s: string) => string[], format = (s: string) => s.trim()) =>
  parse(raw).filter((r) => r.trim()).map(format);
console.log(runImport('a, b', (s) => s.split(',')));
```

**Trade-offs.** Removes duplication of the algorithm skeleton. Inheritance-based reuse is rigid, and overriding order or required calls (`super`) is easy to get wrong.

**Real-world.** Node stream subclasses implementing `_read`, `_write`, or `_transform`, test frameworks' setup/teardown hooks, React class component lifecycle methods.

### 25. Visitor Pattern

**Intent.** Add new operations to a set of classes without modifying them, by moving each operation into a separate visitor object that is dispatched by node type (double dispatch).

**Use when.** The set of node types is stable (an AST, document model, tax rules per item type) but you keep adding operations (print, evaluate, validate, export).

**Do not use when.** The node types change often (every new node forces a change in every visitor), or the structure is small.

**JS/TS mapping.** With TypeScript, a discriminated union and an exhaustive `switch` give the same extensibility for operations with far less ceremony. Use the classic `accept(visitor)` form for class hierarchies you do not control or when libraries expect visitors (Babel, ESLint).

```ts
type Expr =
  | { kind: 'num'; value: number }
  | { kind: 'add'; left: Expr; right: Expr }
  | { kind: 'mul'; left: Expr; right: Expr };

// Each operation is one function over the union. `never` makes it exhaustive.
function evaluate(e: Expr): number {
  switch (e.kind) {
    case 'num': return e.value;
    case 'add': return evaluate(e.left) + evaluate(e.right);
    case 'mul': return evaluate(e.left) * evaluate(e.right);
    default: { const unreachable: never = e; throw new Error(`Unhandled ${unreachable}`); }
  }
}
function print(e: Expr): string {
  switch (e.kind) {
    case 'num': return String(e.value);
    case 'add': return `(${print(e.left)} + ${print(e.right)})`;
    case 'mul': return `${print(e.left)} * ${print(e.right)}`;
    default: { const unreachable: never = e; throw new Error(`Unhandled ${unreachable}`); }
  }
}

const tree: Expr = { kind: 'mul', left: { kind: 'add', left: { kind: 'num', value: 2 }, right: { kind: 'num', value: 3 } }, right: { kind: 'num', value: 4 } };
console.log(print(tree), '=', evaluate(tree)); // (2 + 3) * 4 = 20

// Classic double dispatch for class hierarchies
interface Visitor<R> { num(n: Num): R; add(a: Add): R }
interface Node { accept<R>(v: Visitor<R>): R }
class Num implements Node {
  value: number;
  constructor(value: number) { this.value = value; }
  accept<R>(v: Visitor<R>): R { return v.num(this); }
}
class Add implements Node {
  left: Node; right: Node;
  constructor(left: Node, right: Node) { this.left = left; this.right = right; }
  accept<R>(v: Visitor<R>): R { return v.add(this); }
}
const evalVisitor: Visitor<number> = {
  num: (n) => n.value,
  add: (a) => a.left.accept(evalVisitor) + a.right.accept(evalVisitor),
};
console.log(new Add(new Num(1), new Num(2)).accept(evalVisitor)); // 3
```

**Trade-offs.** Operations are open for extension and node classes stay clean. The reverse problem appears: adding a node type touches every visitor. It also needs access to node internals, which may break encapsulation.

**Real-world.** Babel plugin visitors, ESLint rule listeners, the TypeScript compiler's tree walkers, compilers and linters generally.

---

## Modern Application Patterns

These are not in the GoF catalogue. They come from enterprise application architecture, domain-driven design (DDD), and distributed systems practice.

### 26. Dependency Injection

**Intent.** An object receives its collaborators from the outside instead of creating or looking them up itself.

**Use when.** A class talks to I/O, time, randomness, or third-party services, and you want to test it in isolation or swap implementations. DI is the technique. The principle behind it is the [Dependency Inversion Principle](../solid/README.md#5-dependency-inversion-principle-dip), and [DIP vs DI vs IoC](../solid/README.md#6-how-do-dip-dependency-injection-and-ioc-differ) explains how they differ.

**Do not use when.** The dependency is a pure function or stable value with no reason to vary. Do not inject `Math.max`.

**JS mapping.** Constructor or function parameters are enough. Build the object graph in one *composition root* (usually `main.ts`). DI containers (NestJS, Angular, InversifyJS, tsyringe) automate wiring and add decorators and metadata.

```ts
interface Clock { now(): Date }
interface Mailer { send(to: string, body: string): void }

class ReminderService {
  #clock: Clock;
  #mailer: Mailer;
  constructor(clock: Clock, mailer: Mailer) { this.#clock = clock; this.#mailer = mailer; }

  remind(to: string): void {
    const hour = this.#clock.now().getUTCHours();
    this.#mailer.send(to, hour < 12 ? 'Good morning' : 'Good afternoon');
  }
}

// Composition root (production)
const prod = new ReminderService({ now: () => new Date() }, { send: (to, b) => console.log(`SMTP -> ${to}: ${b}`) });
prod.remind('a@b.c');

// Test: fixed clock, recording mailer
const sent: string[] = [];
const test = new ReminderService({ now: () => new Date('2026-01-01T09:00:00Z') }, { send: (_to, b) => sent.push(b) });
test.remind('x@y.z');
console.log(sent); // [ 'Good morning' ]
```

**Forms.** Constructor injection (default, makes dependencies explicit and required), setter or property injection (optional dependencies), and parameter injection (per-call). The *service locator* (`container.get(X)` inside business code) hides dependencies and is generally considered an anti-pattern.

**Trade-offs.** Testability and flexibility. More wiring code, indirection when reading, and container misconfiguration can fail at runtime (a missing provider) instead of compile time.

**Real-world.** NestJS and Angular providers, Spring, ASP.NET Core's built-in container, and the composition root of any well-tested Express service.

### 27. Repository Pattern

**Intent.** Mediate between the domain and data mapping layers with a collection-like interface for aggregates.

**Use when.** Domain logic should not know about SQL, an ORM, or HTTP, and you want fast in-memory fakes for tests.

**Do not use when.** The app is simple CRUD where the ORM is already the abstraction you want. Wrapping Prisma or TypeORM one-to-one in a generic `Repository<T>` mostly adds code. Do not use generic repositories to hide query needs: expose intention-revealing methods (`findOverdue()`).

```ts
interface Order { id: string; total: number; paid: boolean }

// Owned by the domain, implemented by infrastructure (DIP)
interface OrderRepository {
  get(id: string): Promise<Order | undefined>;
  save(order: Order): Promise<void>;
  findUnpaid(): Promise<Order[]>;
}

class InMemoryOrderRepository implements OrderRepository {
  #rows = new Map<string, Order>();
  async get(id: string) { return this.#rows.get(id); }
  async save(order: Order) { this.#rows.set(order.id, { ...order }); }
  async findUnpaid() { return [...this.#rows.values()].filter((o) => !o.paid); }
}

async function markPaid(repo: OrderRepository, id: string): Promise<void> {
  const order = await repo.get(id);
  if (!order) throw new Error('not found');
  await repo.save({ ...order, paid: true });
}

const repo = new InMemoryOrderRepository();
await repo.save({ id: 'o1', total: 50, paid: false });
await markPaid(repo, 'o1');
console.log(await repo.findUnpaid()); // []
```

**Trade-offs.** Decouples domain from persistence and speeds tests. Adds a layer, can leak (lazy-loading, query shape) and tempts you to build a lowest-common-denominator interface.

**Real-world.** DDD applications, Spring Data repositories, Entity Framework wrappers, domain layers in NestJS.

### 28. Unit of Work Pattern

**Intent.** Track changes made during a business operation and write them to the store as one atomic transaction.

**Use when.** One use case changes several aggregates or tables that must succeed or fail together, and you want to batch writes.

**Do not use when.** A single statement or a single aggregate write is all you do, or your ORM session already provides this and you do not need a custom layer.

```ts
type Row = { id: string; [k: string]: unknown };

// Fake database with a transaction: all writes apply or none do
class FakeDb {
  tables = new Map<string, Map<string, Row>>();
  async transaction(work: (apply: (table: string, row: Row) => void) => void): Promise<void> {
    const staged: Array<[string, Row]> = [];
    work((table, row) => {
      if (!row?.id) throw new Error('invalid row'); // throws while staging -> nothing applied
      staged.push([table, row]);
    });
    for (const [table, row] of staged) {
      if (!this.tables.has(table)) this.tables.set(table, new Map());
      this.tables.get(table)!.set(row.id, row);
    }
  }
}

class UnitOfWork {
  #pending: Array<[string, Row]> = [];
  #db: FakeDb;
  constructor(db: FakeDb) { this.#db = db; }
  register(table: string, row: Row): void { this.#pending.push([table, row]); }
  async commit(): Promise<void> {
    await this.#db.transaction((apply) => this.#pending.forEach(([t, r]) => apply(t, r)));
    this.#pending = [];
  }
}

const db = new FakeDb();
const uow = new UnitOfWork(db);
uow.register('orders', { id: 'o1', total: 50 });
uow.register('stock', { id: 'sku1', qty: 9 });
await uow.commit();
console.log(db.tables.get('orders')?.size, db.tables.get('stock')?.size); // 1 1

const bad = new UnitOfWork(db);
bad.register('orders', { id: 'o2', total: 10 });
bad.register('boom', undefined as unknown as Row); // fails while applying
await bad.commit().catch(() => console.log('rolled back'));
console.log(db.tables.get('orders')?.has('o2')); // false
```

**Trade-offs.** Consistency and fewer round trips. Longer-lived units hold locks or memory and hide when I/O happens. Often provided by the ORM (Hibernate `Session`, Entity Framework `DbContext`), so a custom one needs a reason.

**Real-world.** Hibernate and Entity Framework change tracking, TypeORM and Sequelize transaction managers, MikroORM's unit of work.

### 29. CQRS (Command Query Responsibility Segregation)

**Intent.** Use separate models for changing state (commands) and reading state (queries).

**Use when.** Read and write needs differ sharply (complex write rules, many denormalized read views), reads vastly outnumber writes, or you scale and secure the two sides independently.

**Do not use when.** The domain is plain CRUD. The split brings two models, projections, and often eventual consistency. A single database with read replicas or views often suffices. CQRS is not the same as event sourcing, and you can adopt either one alone.

```mermaid
flowchart LR
    C[Client] -->|command| W[Write model] --> WDB[(Write DB)]
    WDB -->|events / CDC| P[Projector]
    P --> RDB[(Read DB: denormalized)]
    C -->|query| RDB
```

```ts
// Write side: validates and records the fact
type OrderPlaced = { type: 'OrderPlaced'; id: string; customer: string; total: number };

const orders = new Map<string, { id: string; customer: string; total: number }>();
const subscribers: Array<(e: OrderPlaced) => void> = [];

function placeOrder(cmd: { id: string; customer: string; total: number }): void {
  if (cmd.total <= 0) throw new Error('total must be positive');
  orders.set(cmd.id, cmd);
  subscribers.forEach((s) => s({ type: 'OrderPlaced', ...cmd })); // in production: via a broker
}

// Read side: a denormalized view optimized for one query
const revenueByCustomer = new Map<string, number>();
subscribers.push((e) => revenueByCustomer.set(e.customer, (revenueByCustomer.get(e.customer) ?? 0) + e.total));

function getRevenue(customer: string): number { return revenueByCustomer.get(customer) ?? 0; }

placeOrder({ id: 'o1', customer: 'acme', total: 100 });
placeOrder({ id: 'o2', customer: 'acme', total: 50 });
console.log(getRevenue('acme')); // 150
```

When projections are updated asynchronously, a query right after a command can return stale data. Design the UI and API for that (return the new id, poll, or read from the write model for the user's own changes).

**Trade-offs.** Independent scaling and read models shaped for each screen, at the cost of more code, eventual consistency (read-your-writes needs special handling), duplicated data, and operational complexity (projection rebuilds, versioned events). Across services, a read model fed by events also avoids joins over data that other services own (see [CQRS in microservices](../microservices/README.md#22-what-is-cqrs)).

**Real-world.** Reporting dashboards fed by event projections, search indexes (Elasticsearch) as read models, MediatR command/query handlers in .NET.

### 30. Pub/Sub Pattern

**Intent.** Publishers send messages to topics, and subscribers receive messages from topics they care about. A broker sits between them, so they never reference each other.

**Use when.** Producers and consumers must be decoupled in time, deployment, or scaling (events between services, fan-out notifications, cache invalidation).

**Do not use when.** The caller needs an immediate response (use request/response), or strict ordering and exactly-once processing are required but the broker cannot provide them.

**Observer vs Pub/Sub.** See [the comparison](#40-what-is-the-difference-between-observer-and-pubsub).

```ts
type Handler<T> = (message: T) => void | Promise<void>;

class Broker {
  #topics = new Map<string, Set<Handler<any>>>();

  subscribe<T>(topic: string, handler: Handler<T>): () => void {
    if (!this.#topics.has(topic)) this.#topics.set(topic, new Set());
    this.#topics.get(topic)!.add(handler);
    return () => this.#topics.get(topic)?.delete(handler);
  }

  async publish<T>(topic: string, message: T): Promise<void> {
    const handlers = [...(this.#topics.get(topic) ?? [])];
    // One failing subscriber must not break the others
    await Promise.allSettled(handlers.map(async (h) => h(message)));
  }
}

const broker = new Broker();
broker.subscribe<{ id: string }>('order.placed', (m) => console.log('email for', m.id));
broker.subscribe<{ id: string }>('order.placed', () => { throw new Error('inventory down'); });
broker.subscribe<{ id: string }>('order.placed', (m) => console.log('analytics for', m.id));
await broker.publish('order.placed', { id: 'o1' }); // email and analytics still run
```

**Delivery semantics.** Most brokers deliver *at least once*, so consumers must be idempotent (deduplicate by message id). Ordering is usually guaranteed only within a partition or queue.

**Trade-offs.** Loose coupling and easy fan-out. Harder debugging, schema evolution across consumers, and no built-in request/response.

**Real-world.** Kafka, RabbitMQ, AWS SNS/SQS, Google Cloud Pub/Sub, Redis Pub/Sub (fire-and-forget, no persistence).

### 31. Anti-Corruption Layer

**Intent.** Isolate your domain model from an external or legacy model by translating between the two at the boundary. The term comes from domain-driven design (Eric Evans).

**Use when.** You integrate with a legacy system, a third-party API, or another team's model whose concepts and quirks would otherwise leak into your code (during migrations such as [Strangler Fig Pattern](#35-strangler-fig-pattern), for example).

**Do not use when.** The external model is clean, stable, and matches your domain, or the integration is trivial.

**Difference from Adapter.** An [Adapter Pattern](#8-adapter-pattern) makes one interface fit another. An anti-corruption layer is an architectural boundary that translates *concepts and rules* (statuses, units, identifiers, error semantics), often built from several adapters, facades, and translators.

```ts
// Legacy shape we do not want in our domain
type LegacyCustomer = { CUST_NM: string; CUST_STAT: 'A' | 'I' | 'S'; BAL_CENTS: string };

// Our domain model
interface Customer { name: string; status: 'active' | 'inactive' | 'suspended'; balance: number }

const statusMap = { A: 'active', I: 'inactive', S: 'suspended' } as const;

function toDomain(row: LegacyCustomer): Customer {
  const status = statusMap[row.CUST_STAT];
  if (!status) throw new Error(`Unknown legacy status: ${row.CUST_STAT}`);
  return { name: row.CUST_NM.trim(), status, balance: Number(row.BAL_CENTS) / 100 };
}

// The port our domain uses; the ACL implements it
interface CustomerDirectory { find(id: string): Promise<Customer> }

class LegacyCustomerDirectory implements CustomerDirectory {
  async find(_id: string): Promise<Customer> {
    const raw: LegacyCustomer = { CUST_NM: ' Asha Rao ', CUST_STAT: 'A', BAL_CENTS: '12550' }; // would be a call to the legacy system
    return toDomain(raw);
  }
}

console.log(await new LegacyCustomerDirectory().find('42'));
```

**Forms.** Adapters and facades that map DTOs to domain objects, or an event translator that converts an external system's messages into your own domain events. In DDD terms, it is one way to realize a boundary in a context map (see [bounded contexts](../microservices/README.md#30-what-are-bounded-contexts-and-how-does-ddd-help-find-service-boundaries)).

**Trade-offs.** Protects the domain and localizes change when the legacy system is replaced. It is extra code to build and maintain, and translation can lose information if the models do not map cleanly.

**Real-world.** Wrapping a mainframe or ERP during a migration, translating a payment provider's webhooks into domain events.

### 32. Circuit Breaker Pattern

**Intent.** Stop calling a failing dependency for a while, so failures fail fast and the dependency can recover.

**Use when.** A remote call can fail or hang, and repeated attempts would waste threads or connections and amplify an outage (cascading failure).

**Do not use when.** Calls are local and cheap, or failures are caused by bad input (a 4xx) rather than dependency health. Combine with timeouts, bounded retries with jitter, and fallbacks. A breaker alone does not time out slow calls.

**States.** *Closed*: calls pass and failures are counted. *Open*: calls fail immediately (or return a fallback) until a reset timeout elapses. *Half-open*: a few trial calls are allowed. Success closes the circuit and failure reopens it.

```mermaid
stateDiagram-v2
    [*] --> Closed
    Closed --> Open: failure rate over threshold
    Open --> HalfOpen: wait duration elapsed
    HalfOpen --> Closed: trial calls succeed
    HalfOpen --> Open: trial calls fail
```

```ts
type State = 'closed' | 'open' | 'half-open';

class CircuitBreaker<A extends unknown[], R> {
  #state: State = 'closed';
  #failures = 0;
  #openedAt = 0;
  #fn: (...args: A) => Promise<R>;
  #threshold: number;
  #resetMs: number;
  #now: () => number;

  constructor(fn: (...args: A) => Promise<R>, opts: { threshold: number; resetMs: number; now?: () => number }) {
    this.#fn = fn;
    this.#threshold = opts.threshold;
    this.#resetMs = opts.resetMs;
    this.#now = opts.now ?? Date.now;
  }

  get state(): State { return this.#state; }

  async call(...args: A): Promise<R> {
    if (this.#state === 'open') {
      if (this.#now() - this.#openedAt < this.#resetMs) throw new Error('Circuit open');
      this.#state = 'half-open';
    }
    try {
      const result = await this.#fn(...args);
      this.#failures = 0;
      this.#state = 'closed';
      return result;
    } catch (error) {
      this.#failures++;
      if (this.#state === 'half-open' || this.#failures >= this.#threshold) {
        this.#state = 'open';
        this.#openedAt = this.#now();
      }
      throw error;
    }
  }
}

let time = 0;
let healthy = false;
const breaker = new CircuitBreaker(async () => { if (!healthy) throw new Error('down'); return 'ok'; },
  { threshold: 2, resetMs: 1000, now: () => time });

for (let i = 0; i < 3; i++) await breaker.call().catch((e: Error) => console.log(e.message, breaker.state));
// down closed, down open, Circuit open open
time = 1500; healthy = true;
console.log(await breaker.call(), breaker.state); // ok closed
```

**Library example (Java, Resilience4j with Spring Boot 3).**

```java
@CircuitBreaker(name = "inventory", fallbackMethod = "fallback")
@TimeLimiter(name = "inventory")
public CompletableFuture<Stock> getStock(String sku) {
    return CompletableFuture.supplyAsync(() -> inventoryClient.get(sku));
}

private CompletableFuture<Stock> fallback(String sku, Throwable t) {
    return CompletableFuture.completedFuture(Stock.unknown(sku));
}
```

```yaml
resilience4j:
  circuitbreaker:
    instances:
      inventory:
        slidingWindowSize: 20
        failureRateThreshold: 50
        waitDurationInOpenState: 10s
        permittedNumberOfCallsInHalfOpenState: 3
```

**Trade-offs.** Prevents cascading failures and gives the dependency room to recover. Thresholds need tuning, a fallback or error response must be designed, and per-instance state means each process trips independently. For where it sits with timeouts, retries, and bulkheads in a service-to-service call, see [Circuit breaker in microservices](../microservices/README.md#9-what-is-the-circuit-breaker-pattern).

**Real-world.** Resilience4j (Java), Polly (.NET), `opossum` (Node), Envoy and Istio outlier detection. Netflix Hystrix popularized the pattern and is now in maintenance mode.

### 33. Saga Pattern

**Intent.** Maintain data consistency across services without a distributed ACID transaction. A saga is a sequence of local transactions, each with a compensating action that undoes its effect if a later step fails.

**Use when.** A business process spans services that each own their data (order, inventory, payment), and eventual consistency is acceptable.

**Do not use when.** All data is in one database (use a transaction), or the business cannot tolerate intermediate states being visible (a saga gives atomicity through compensation but no isolation).

**Two coordination styles**

| Aspect | Choreography | Orchestration |
|--------|--------------|---------------|
| Control | Services react to each other's events | A coordinator tells each service what to do |
| Coupling | Loose, but the flow is implicit | Coordinator knows all participants |
| Visibility | Hard to see the whole flow | One place describes the flow |
| Good for | Few steps, few participants | Many steps, branching, timeouts |
| Risk | Cyclic event dependencies, hard debugging | Coordinator can grow into a god service |

```mermaid
sequenceDiagram
    participant O as Order Saga
    participant P as Payment
    participant I as Inventory
    O->>P: ChargePayment
    P-->>O: Charged
    O->>I: ReserveStock
    I-->>O: OutOfStock
    O->>P: RefundPayment (compensation)
    O->>O: Mark order rejected
```

```ts
interface Step<C> {
  name: string;
  run(ctx: C): Promise<void>;
  compensate?(ctx: C): Promise<void>; // must be idempotent
}

async function runSaga<C>(steps: Step<C>[], ctx: C): Promise<'completed' | 'compensated'> {
  const done: Step<C>[] = [];
  try {
    for (const step of steps) {
      await step.run(ctx);
      done.push(step);
    }
    return 'completed';
  } catch (error) {
    console.log(`failed: ${(error as Error).message}`);
    for (const step of done.reverse()) {
      await step.compensate?.(ctx); // in production: retry until it succeeds, then alert
      console.log(`compensated ${step.name}`);
    }
    return 'compensated';
  }
}

const ctx = { orderId: 'o1', cardOk: false };
const result = await runSaga([
  { name: 'create order',      run: async () => console.log('order created'),     compensate: async () => console.log('order cancelled') },
  { name: 'reserve inventory', run: async () => console.log('stock reserved'),    compensate: async () => console.log('stock released') },
  { name: 'charge payment',    run: async (c) => { if (!c.cardOk) throw new Error('card declined'); } },
], ctx);
console.log(result); // compensated
```

**Design rules.**
- Make every step and compensation idempotent and retryable, because messages are retried and duplicated.
- Persist saga state so a crashed coordinator can resume (workflow engines do this for you).
- Compensations must always be possible. A compensation is a business undo (`RefundPayment` for `ChargePayment`), not a database rollback.
- Put the step that is hard to undo (charging a card, sending an email) late, or make it the pivot after which the saga can only move forward.
- Handle missing isolation with semantic locks (a `PENDING` status), commutative updates, or re-reads.
- Combine with the [Outbox Pattern](#34-outbox-pattern) so state changes and events are published reliably.

**Trade-offs.** Works across services and databases. Compensation logic is hard to write correctly, and users can observe intermediate states.

**Real-world.** Travel booking (flight, hotel, car), order fulfillment, workflow engines and frameworks such as Temporal, AWS Step Functions, Camunda, Axon, MassTransit, and Spring State Machine. For the microservices view (service boundaries, 2PC as the alternative), see [Saga in microservices](../microservices/README.md#12-what-is-the-saga-pattern).

### 34. Outbox Pattern

**Intent.** Publish events reliably by writing them to an `outbox` table in the same local transaction as the business data. A separate relay then publishes them to the broker.

**Problem solved.** The *dual write*: updating the database and publishing a message are two systems, so a crash between them loses the event or publishes an event for data that was rolled back.

**Use when.** A service must change its data and announce it (sagas, [CQRS (Command Query Responsibility Segregation)](#29-cqrs-command-query-responsibility-segregation) projections, integration events) without losing or inventing events.

**Do not use when.** Losing an event is acceptable, or the datastore is also the broker (for example it supports transactional publish natively).

```mermaid
flowchart LR
    S[Service] -->|one transaction| DB[(Business tables + outbox)]
    DB --> R[Relay: CDC or poller]
    R --> B[[Broker]]
```

```ts
type Event = { id: string; type: string; payload: unknown; sent: boolean };

const db = { orders: [] as string[], outbox: [] as Event[] };

// One local transaction: both writes happen or neither does
function placeOrder(id: string): void {
  const orders = [...db.orders, id];
  const outbox = [...db.outbox, { id: `evt-${id}`, type: 'OrderPlaced', payload: { id }, sent: false }];
  db.orders = orders;
  db.outbox = outbox;
}

// Relay: publish first, then mark as sent. A crash in between causes a duplicate, never a loss.
async function relay(publish: (e: Event) => Promise<void>, crashAfterPublish = false): Promise<void> {
  for (const e of db.outbox.filter((x) => !x.sent)) {
    await publish(e);
    if (crashAfterPublish) throw new Error('relay crashed');
    e.sent = true;
  }
}

// Consumers must deduplicate by event id (at-least-once delivery)
const seen = new Set<string>();
const consumer = async (e: Event) => {
  if (seen.has(e.id)) return console.log(`duplicate ${e.id} ignored`);
  seen.add(e.id);
  console.log(`processed ${e.id}`);
};

placeOrder('o1');
await relay(consumer, true).catch((e: Error) => console.log(e.message));
await relay(consumer); // retries the unsent event
```

The same idea in SQL, with `gen_random_uuid()` (PostgreSQL) generating the event id:

```sql
BEGIN;
UPDATE orders SET status = 'CONFIRMED' WHERE id = 42;
INSERT INTO outbox (id, aggregate_id, type, payload, created_at)
VALUES (gen_random_uuid(), '42', 'OrderConfirmed', '{"orderId":42}', now());
COMMIT;
```

Alternatives to a polling relay: change data capture on the outbox table (for example Debezium reading the database log) or a transaction-log tailing process. Delivery is at-least-once, so the event `id` is the deduplication key. The mirror image is an *inbox* table: the consumer records processed message IDs (unique constraint) in the same transaction as its business change and skips duplicates. See [idempotency](../system-design/README.md#15-what-is-idempotency-and-how-do-you-implement-it).

**Trade-offs.** Reliable publishing without distributed transactions. Needs a relay process, duplicate handling in consumers, outbox table cleanup, and adds latency. See [Outbox in microservices](../microservices/README.md#13-what-is-the-transactional-outbox-pattern) for how it combines with sagas and brokers.

**Real-world.** Debezium outbox connector, Kafka-based microservices, MassTransit and NServiceBus outbox features.

### 35. Strangler Fig Pattern

**Intent.** Replace a legacy system gradually. New functionality is built beside the old system, a routing layer sends more and more traffic to the new parts, and the legacy system is retired when nothing uses it. Martin Fowler named the pattern after strangler figs that grow around a host tree.

**Use when.** A big-bang rewrite is too risky or expensive, the legacy system must keep running, and its functions can be carved out along a seam (URL, module, bounded context).

**Do not use when.** The system is small enough to rewrite quickly, cannot be intercepted (no usable seam or proxy point), or the migration would be so slow that two systems cost more than the legacy one.

```text
Client -> Routing facade (proxy / gateway)
            |-- /users, /orders  -> New services
            '-- everything else  -> Legacy monolith (shrinks over time)
```

```ts
type Target = 'legacy' | 'new';

// Deterministic percentage rollout: the same user always lands on the same side
function bucket(userId: string): number {
  let h = 0;
  for (const ch of userId) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h % 100;
}

const migrated: Record<string, number> = { '/users': 100, '/orders': 25 }; // percent routed to new

function route(path: string, userId: string): Target {
  const prefix = Object.keys(migrated).find((p) => path.startsWith(p));
  if (!prefix) return 'legacy';
  return bucket(userId) < migrated[prefix] ? 'new' : 'legacy';
}

console.log(route('/users/1', 'u1'));    // new (100%)
console.log(route('/billing/9', 'u1'));  // legacy (not migrated)
console.log(route('/orders/7', 'u1'));   // new or legacy, but always the same for u1
```

**Steps.** Put a facade in front, pick a slice with clear boundaries, build it as a new service, route traffic to it (a canary or shadow traffic helps compare), migrate its data, then remove the old code. For the microservices view, see [Strangler fig in microservices](../microservices/README.md#28-what-is-the-strangler-fig-pattern).

**Data is the hard part.**
- Avoid dual writes from the application. Use [Outbox Pattern](#34-outbox-pattern) events or change data capture to keep both sides in sync (or dual-run until cutover).
- Use an [Anti-Corruption Layer](#31-anti-corruption-layer) so the new model is not shaped by the legacy schema.
- Compare responses in shadow mode (send to both, return the legacy response, log differences) before switching.
- Use *branch by abstraction* for seams inside a codebase, where there is no network boundary to route on.

**Trade-offs.** Low risk, reversible, continuous delivery. Long migrations, two systems to run, and data synchronization complexity.

**Real-world.** Incremental monolith-to-services migrations behind an API gateway or reverse proxy, such as moving routes one by one from a legacy web app to a new stack.

---

## Anti-Patterns

### 36. What common anti-patterns should you recognize?

An anti-pattern is a common response to a recurring problem that is usually ineffective and counterproductive.

| Anti-pattern | Symptom | Better approach |
|--------------|---------|-----------------|
| God object | One class knows and does everything; every change touches it | Split by responsibility ([SRP](../solid/README.md)) |
| Singleton abuse / global state | Hidden shared state, order-dependent tests | Inject dependencies, create instances in the composition root |
| Service locator | Classes pull dependencies from a global registry | Constructor injection |
| Golden hammer | One familiar pattern or tool applied to every problem | Choose from the problem's forces |
| Speculative generality | Interfaces and factories for variations that never came | YAGNI. Abstract at the third occurrence |
| Pattern overuse (cargo cult) | Factories for one class, visitors for two node types | Prefer functions and plain objects |
| Anemic domain model | Entities are data bags and all logic is in services (contested: fine for simple domains) | Move invariants into the entities |
| Shotgun surgery | One change requires small edits in many files | Group things that change together |
| Callback hell | Deeply nested callbacks | `async`/`await`, promises |
| Distributed monolith | Microservices that must be deployed together and share a database | Align services to bounded contexts, communicate via contracts and events |
| Dual write | Updating a database and a broker in separate steps | [Outbox Pattern](#34-outbox-pattern) or CDC |
| Big ball of mud | No discernible structure | Introduce seams and migrate gradually ([Strangler Fig Pattern](#35-strangler-fig-pattern)) |
| Premature optimization | Tuning before measuring | Profile first |

---

## Comparison and Interview Questions

### 37. How do the structural patterns that wrap objects differ?

| Pattern | Interface relative to the wrapped object | Main purpose |
|---------|------------------------------------------|--------------|
| Adapter | Different (converts it) | Make an incompatible interface fit |
| Decorator | Same | Add behavior, stackable |
| Proxy | Same | Control access (lazy, security, remote, cache) |
| Facade | New and simpler | Hide a subsystem behind one entry point |
| Bridge | Separate hierarchies | Vary abstraction and implementation independently |

### 38. What is the difference between Factory Method and Abstract Factory?

Factory Method creates *one* product, and the subclass or function decides which concrete type. Abstract Factory creates a *family* of related products and guarantees they match (all local, or all cloud). Abstract Factory is often implemented with several factory methods.

### 39. What is the difference between Strategy and State?

Both delegate behavior to a swappable object. In Strategy the client picks the algorithm and strategies are independent of each other. In State the object transitions between states itself, and each state knows which state comes next.

### 40. What is the difference between Observer and Pub/Sub?

In the [Observer Pattern](#21-observer-pattern) the subject holds references to its observers directly, usually in one process, and calls them synchronously. In [Pub/Sub](#30-pubsub-pattern) a broker holds the subscriptions, delivery is often asynchronous, and publishers and subscribers need not know each other, share a process or machine, or run at the same time. Pub/Sub brings delivery semantics (at-least-once, ordering) that Observer does not.

### 41. Which GoF patterns are unnecessary in modern JavaScript?

Many collapse into language features. Strategy and Command become functions. Iterator is `Symbol.iterator` and generators. Singleton is a module. Prototype is `Object.create` or `structuredClone`. Observer is `EventEmitter` or RxJS. Proxy is the `Proxy` object. Decorator is often a higher-order function. The ideas remain useful as vocabulary.

### 42. Why is the Singleton considered harmful, and what do you use instead?

It hides a global dependency, makes tests share state, and prevents multiple instances (tenants, parallel tests). Create the single instance in the composition root and inject it. If a singleton is truly required, export an instance from a module.

### 43. When is an abstraction not worth it?

When there is one implementation and no test or boundary reason to isolate it, when the variation is hypothetical, or when the indirection costs more reading time than the duplication it removes. Add the pattern when a second variation or a failing test demands it.

### 44. How would you handle a payment that spans an order service, inventory, and a payment provider?

Model it as an orchestrated [Saga Pattern](#33-saga-pattern): reserve stock, charge, confirm, with compensations (release stock, refund). Keep each step idempotent using an idempotency key, publish step results through the [Outbox Pattern](#34-outbox-pattern), and protect the provider call with timeouts, retries with jitter, and a [Circuit Breaker Pattern](#32-circuit-breaker-pattern).

### 45. Can you combine multiple patterns?

Yes, and real systems do. An HTTP pipeline is Chain of Responsibility plus Decorator. A plugin system is Strategy plus Factory plus Observer. A migration uses Strangler Fig with an Anti-Corruption Layer and an Outbox. State the problem each pattern solves so the combination does not become decoration.

### 46. How do design patterns relate to SOLID?

Patterns are concrete structures, and SOLID principles are the reasons they work. Strategy, Decorator, and Observer support open/closed. Adapter, dependency injection, and repository support dependency inversion. See [SOLID Principles](../solid/README.md).

---

Patterns are tools for specific problems. Use one when it removes a real pain, name it in code reviews, and leave it out when a function or a plain object does the job.
