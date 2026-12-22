# 6. Notification Service (Channels, Templates, Retries)

A service that sends one logical notification over several channels (email, SMS, push), renders templates, respects user preferences, retries transient failures, and never double-sends.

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

- Channels: email, SMS, push. New channels can be added without touching the service.
- Templates with `{{placeholders}}`. Missing variables are an error, not an empty string.
- Per-user preferences decide which channels are used for a notification type.
- Each channel send is retried with exponential backoff on failure.
- A `dedupeKey` makes a repeated request a no-op.

Non-functional:

- One failing channel must not block the others.
- The result reports status and attempt count per channel.
- Sleep and sending are injected so tests run instantly.

## Clarifying Questions

- Is sending synchronous in the request, or queued and processed by workers?
- Are some notifications critical (OTP) and must fall back to another channel?
- Rate limits per user or per provider? Quiet hours?
- Do we need delivery receipts and templates per locale?

## Entities and Class Diagram

```mermaid
classDiagram
    class NotificationService {
        +notify(request) Result[]
    }
    class Channel {
        <<interface>>
        +name string
        +send(userId, text) Promise
    }
    class TemplateEngine {
        +render(template, data) string
    }
    class PreferenceRepo {
        <<interface>>
        +channelsFor(userId, type) string[]
    }
    NotificationService --> Channel
    NotificationService --> TemplateEngine
    NotificationService --> PreferenceRepo
    Channel <|.. EmailChannel
    Channel <|.. SmsChannel
    Channel <|.. PushChannel
```

## Key Design Decisions

- Strategy for channels: each implements `send`. The service holds a `Map<name, Channel>` and looks them up from preferences. Adding WhatsApp is one new class and one registration.
- Retry lives in the service as a small function, not inside each channel, so the policy is uniform. Only retry errors marked retryable; a bad phone number should fail fast. (A reusable version is in [Retry and Circuit Breaker](./16-retry-circuit-breaker.md).)
- Channels run in parallel with `Promise.all` over per-channel promises that never reject (they return a result object). That gives failure isolation.
- Template rendering throws on unknown placeholders. Silent blanks produce messages such as "Hi , your OTP is".
- `dedupeKey` is checked and set before sending, so a retried API call does not notify twice. In production this key lives in Redis or a table with a unique index, with a TTL.
- Dependencies are constructor-injected (`sleep`, channels, repo), which is what makes it testable.

## Implementation

Run with `node 06-notification-service.ts`.

```ts
import assert from 'node:assert/strict';

class RetryableError extends Error {}

interface Channel { readonly name: string; send(userId: string, text: string): Promise<void> }
interface PreferenceRepo { channelsFor(userId: string, type: string): string[] }
type Sleep = (ms: number) => Promise<void>;

class TemplateEngine {
  render(template: string, data: Record<string, string>): string {
    return template.replace(/\{\{\s*(\w+)\s*\}\}/g, (_m, key: string) => {
      if (!(key in data)) throw new Error(`missing template variable: ${key}`);
      return data[key];
    });
  }
}

// Fake channel: fails with a retryable error `failures` times, then succeeds.
class FakeChannel implements Channel {
  readonly name: string;
  readonly sent: string[] = [];
  private failures: number;
  private permanent: boolean;
  constructor(name: string, failures = 0, permanent = false) {
    this.name = name; this.failures = failures; this.permanent = permanent;
  }
  async send(userId: string, text: string): Promise<void> {
    if (this.permanent) throw new Error(`${this.name}: invalid address`);
    if (this.failures > 0) { this.failures--; throw new RetryableError(`${this.name}: timeout`); }
    this.sent.push(`${userId}: ${text}`);
  }
}

interface Request { userId: string; type: string; template: string; data: Record<string, string>; dedupeKey?: string }
interface Result { channel: string; status: 'SENT' | 'FAILED'; attempts: number; error?: string }

class NotificationService {
  private channels = new Map<string, Channel>();
  private seen = new Set<string>();
  private templates = new TemplateEngine();
  private prefs: PreferenceRepo;
  private sleep: Sleep;
  private maxAttempts: number;
  constructor(channels: Channel[], prefs: PreferenceRepo, sleep: Sleep, maxAttempts = 3) {
    for (const c of channels) this.channels.set(c.name, c);
    this.prefs = prefs; this.sleep = sleep; this.maxAttempts = maxAttempts;
  }

  async notify(req: Request): Promise<Result[]> {
    if (req.dedupeKey) {
      if (this.seen.has(req.dedupeKey)) return [];
      this.seen.add(req.dedupeKey);
    }
    const text = this.templates.render(req.template, req.data); // fail before sending anything
    const names = this.prefs.channelsFor(req.userId, req.type);
    return Promise.all(names.map((n) => this.sendWithRetry(n, req.userId, text)));
  }

  private async sendWithRetry(name: string, userId: string, text: string): Promise<Result> {
    const channel = this.channels.get(name);
    if (!channel) return { channel: name, status: 'FAILED', attempts: 0, error: 'unknown channel' };
    for (let attempt = 1; ; attempt++) {
      try {
        await channel.send(userId, text);
        return { channel: name, status: 'SENT', attempts: attempt };
      } catch (e) {
        const retryable = e instanceof RetryableError && attempt < this.maxAttempts;
        if (!retryable) return { channel: name, status: 'FAILED', attempts: attempt, error: (e as Error).message };
        await this.sleep(100 * 2 ** (attempt - 1)); // 100ms, 200ms, ...
      }
    }
  }
}

// Demo
const delays: number[] = [];
const email = new FakeChannel('email', 2);        // two timeouts, then ok
const sms = new FakeChannel('sms', 0, true);      // always invalid
const push = new FakeChannel('push');
const prefs: PreferenceRepo = { channelsFor: (_u, type) => (type === 'otp' ? ['sms', 'email'] : ['email', 'push']) };
const svc = new NotificationService([email, sms, push], prefs, async (ms) => { delays.push(ms); });

const r1 = await svc.notify({ userId: 'u1', type: 'otp', template: 'Hi {{name}}, your code is {{code}}', data: { name: 'Asha', code: '4821' }, dedupeKey: 'otp-1' });
console.log(r1.map((r) => `${r.channel}:${r.status}(${r.attempts})${r.error ? ' ' + r.error : ''}`).join(' | '));
console.log('backoff delays:', delays.join(','));
const r2 = await svc.notify({ userId: 'u1', type: 'otp', template: 'x', data: {}, dedupeKey: 'otp-1' });
console.log('duplicate request results:', r2.length);
const r3 = await svc.notify({ userId: 'u2', type: 'promo', template: 'Sale {{pct}}% off', data: { pct: '20' } });
console.log(r3.map((r) => `${r.channel}:${r.status}(${r.attempts})`).join(' | '));
await assert.rejects(svc.notify({ userId: 'u3', type: 'promo', template: 'Hi {{name}}', data: {} }), /missing template variable: name/);
console.log('email sent:', email.sent);
console.log('ok');
```

Expected output:

```text
sms:FAILED(1) sms: invalid address | email:SENT(3)
backoff delays: 100,200
duplicate request results: 0
email:SENT(1) | push:SENT(1)
email sent: [ 'u1: Hi Asha, your code is 4821', 'u2: Sale 20% off' ]
ok
```

## Extensions

- Queue between API and senders (SQS, BullMQ): `notify` enqueues, workers send. Retries then use the queue's visibility timeout or delayed jobs, and a dead-letter queue catches exhausted messages.
- Fallback chain for critical messages: try push, then SMS, then email until one succeeds.
- Circuit breaker per provider so a dead SMS vendor stops consuming retries (see [Retry and Circuit Breaker](./16-retry-circuit-breaker.md)).
- Rate limiting per user and per provider (see [Rate Limiter](./03-rate-limiter.md)).
- Batching and digests: collect notifications for a user for N minutes, then send one.
- Localization: template key plus locale, with fallback to the default locale.
- Delivery status webhooks: store `Result` rows and update them from provider callbacks.

## Complexity

- `notify`: O(C) channel sends in parallel, each at most `maxAttempts` tries. Worst-case latency is the sum of backoffs (300 ms here) plus send time.
- Dedupe set grows without bound in this sample; use a TTL store.
