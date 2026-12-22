# 5. Pub/Sub Event Bus

An in-process event bus with topics, wildcards, async handlers, and failure isolation. It is the Observer pattern with the production concerns added: one bad subscriber must not break the others.

Related: [Design Patterns](../../design-patterns/README.md), [SOLID](../../solid/README.md), [OOP](../../oop/README.md), [System Design](../../system-design/README.md), [Machine Coding](../../machine-coding/README.md), [Study Guide](../../study-guide/README.md)

Back to [Low-Level Design and Backend Machine Coding](../README.md).

## Table of Contents

- [Requirements](#requirements)
- [Clarifying Questions](#clarifying-questions)
- [Entities and Class Diagram](#entities-and-class-diagram)
- [Key Design Decisions](#key-design-decisions)
- [Implementation](#implementation)
- [Extensions](#extensions)
- [Complexity](#complexity)

## Requirements

Functional:

- `subscribe(pattern, handler)` returns an unsubscribe function.
- `publish(topic, payload)` delivers to every subscriber whose pattern matches.
- Patterns support `*` for exactly one segment (`order.*` matches `order.created`, not `order.item.added`).
- Handlers may be async. A throwing handler does not stop delivery to others.
- Failed deliveries are reported to an error hook and kept in a dead-letter list.

Non-functional:

- Publisher is decoupled from subscribers. It does not know who listens.
- Delivery order per subscriber follows publish order.

## Clarifying Questions

- In-process only, or across services (then a broker such as Kafka, RabbitMQ, SNS/SQS)?
- At-most-once, at-least-once, or exactly-once delivery?
- Must `publish` wait for handlers (request/response style) or fire and forget?
- Do late subscribers need replay of past events?

## Entities and Class Diagram

```mermaid
classDiagram
    class EventBus {
        +subscribe(pattern, handler) Unsubscribe
        +publish(topic, payload) Promise
        +deadLetters DeadLetter[]
    }
    class Subscription {
        +pattern string
        +matches(topic) boolean
        +handler Handler
    }
    class DeadLetter {
        +topic string
        +payload unknown
        +error unknown
    }
    EventBus "1" o-- "*" Subscription
    EventBus "1" o-- "*" DeadLetter
```

## Key Design Decisions

- Observer pattern with a topic string as the routing key. The bus owns the subscription list; publishers and subscribers only know the bus.
- `publish` returns a promise that resolves when all handlers settle. It uses `Promise.allSettled`, so one rejection cannot reject the others. Callers who do not care can ignore the promise.
- A handler error becomes a dead letter plus a call to `onError`. Never swallow silently.
- The subscriber list is copied before iterating, so a handler that unsubscribes itself during delivery does not corrupt the loop.
- Patterns are compiled to a regex once at subscribe time.
- Ordering: handlers for one publish run concurrently. If a subscriber needs strict ordering across events, give it an internal queue (see Extensions).
- Java mapping: `CopyOnWriteArrayList` of listeners and an `ExecutorService` for async delivery; Guava `EventBus` or Spring `ApplicationEventPublisher` are the library versions.

## Implementation

Run with `node 05-pubsub-event-bus.ts`.

```ts
import assert from 'node:assert/strict';

type Handler<T = unknown> = (payload: T, topic: string) => void | Promise<void>;
type Unsubscribe = () => void;
interface DeadLetter { topic: string; payload: unknown; error: unknown }

class Subscription {
  readonly pattern: string;
  readonly handler: Handler;
  private re: RegExp;
  constructor(pattern: string, handler: Handler) {
    this.pattern = pattern;
    this.handler = handler;
    const escaped = pattern.split('.').map((seg) => (seg === '*' ? '[^.]+' : seg.replace(/[.+?^${}()|[\]\\]/g, '\\$&')));
    this.re = new RegExp(`^${escaped.join('\\.')}$`);
  }
  matches(topic: string): boolean { return this.re.test(topic); }
}

class EventBus {
  private subs = new Set<Subscription>();
  readonly deadLetters: DeadLetter[] = [];
  private onError: (d: DeadLetter) => void;
  constructor(onError: (d: DeadLetter) => void = () => {}) { this.onError = onError; }

  subscribe<T = unknown>(pattern: string, handler: Handler<T>): Unsubscribe {
    const sub = new Subscription(pattern, handler as Handler);
    this.subs.add(sub);
    return () => { this.subs.delete(sub); };
  }

  once<T = unknown>(pattern: string, handler: Handler<T>): Unsubscribe {
    const off = this.subscribe<T>(pattern, (p, t) => { off(); return handler(p, t); });
    return off;
  }

  async publish(topic: string, payload: unknown): Promise<void> {
    const targets = [...this.subs].filter((s) => s.matches(topic)); // copy: safe against unsubscribe during delivery
    const results = await Promise.allSettled(
      targets.map(async (s) => s.handler(payload, topic)), // async wrapper also catches sync throws
    );
    results.forEach((r) => {
      if (r.status === 'rejected') {
        const dl = { topic, payload, error: r.reason };
        this.deadLetters.push(dl);
        this.onError(dl);
      }
    });
  }
}

// Demo
const bus = new EventBus((d) => console.log('error hook:', d.topic, (d.error as Error).message));
const seen: string[] = [];

bus.subscribe('order.created', (p) => { seen.push(`billing:${(p as any).id}`); });
bus.subscribe('order.*', (_p, t) => { seen.push(`audit:${t}`); });
bus.subscribe('order.created', async () => { throw new Error('email service down'); });
bus.once('order.created', () => { seen.push('once'); });
const offLate = bus.subscribe('*.*.*', () => { seen.push('three-segments'); });

await bus.publish('order.created', { id: 7 });
await bus.publish('order.shipped', { id: 7 });
await bus.publish('order.item.added', { id: 7 });
offLate();
await bus.publish('order.item.added', { id: 8 });

console.log(seen.join(' | '));
console.log('dead letters:', bus.deadLetters.length);
assert.equal(seen.filter((s) => s === 'once').length, 1);
console.log('ok');
```

Expected output:

```text
error hook: order.created email service down
billing:7 | audit:order.created | once | audit:order.shipped | three-segments
dead letters: 1
ok
```

## Extensions

- Per-subscriber ordered queue: each subscription holds a promise chain (`tail = tail.then(() => handler(e))`) so events for it never overlap.
- Retries and dead-letter queue: wrap the handler in the [retry utility](./16-retry-circuit-breaker.md) before dead-lettering.
- Replay and durability: append events to a log with offsets and let subscribers read from an offset (this is the Kafka model).
- Typed topics: `EventBus<Events>` where `Events` maps topic names to payload types.
- Backpressure: bounded queue per subscriber; drop oldest, drop newest, or block the publisher.
- Distributed: the in-process bus becomes an adapter in front of SNS/SQS, Kafka, or Redis Streams; handlers must then be idempotent because delivery is at-least-once.

## Complexity

- `subscribe` and unsubscribe: O(1).
- `publish`: O(S) to filter S subscriptions plus handler time. A trie on pattern segments reduces matching for large S.
- Space: O(S + dead letters). Cap the dead-letter list in production.
