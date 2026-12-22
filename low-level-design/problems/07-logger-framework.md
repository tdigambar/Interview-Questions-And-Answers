# 7. Logger Framework (Levels, Appenders, Chain of Responsibility)

A small logging library in the style of Log4j or pino. It exercises Chain of Responsibility (filters), Strategy (formatters), Observer-like fan-out (appenders), and a lightweight Factory.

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

- Levels: DEBUG, INFO, WARN, ERROR. A logger drops records below its configured level.
- Multiple appenders (console, in-memory, file later), each with its own formatter (text or JSON).
- A processing chain before appenders: level filter, secret redaction, and anything else added later.
- Named loggers from a factory. Child loggers carry bound context (for example `requestId`).

Non-functional:

- Logging must never throw into application code.
- Disabled levels cost almost nothing (no formatting work).
- Time comes from an injected clock.

## Clarifying Questions

- Sync or async writes? (Async buffering helps throughput but can lose logs on crash.)
- Do we need rotation, log shipping, or sampling?
- Structured JSON logs or free text? (Prefer structured.)
- Is the configuration changeable at runtime?

## Entities and Class Diagram

```mermaid
classDiagram
    class Logger {
        +debug(msg, fields)
        +info(msg, fields)
        +warn(msg, fields)
        +error(msg, fields)
        +child(fields) Logger
    }
    class LogRecord {
        +level Level
        +message string
        +fields object
        +time number
        +logger string
    }
    class Handler {
        <<interface>>
        +handle(record, next)
    }
    class Appender {
        <<interface>>
        +append(record)
    }
    class Formatter {
        <<interface>>
        +format(record) string
    }
    Logger --> Handler : chain
    Logger --> Appender
    Handler <|.. LevelFilter
    Handler <|.. RedactionHandler
    Appender <|.. ConsoleAppender
    Appender <|.. MemoryAppender
    Appender --> Formatter
    Formatter <|.. TextFormatter
    Formatter <|.. JsonFormatter
```

## Key Design Decisions

- Chain of Responsibility, middleware style: each handler receives `(record, next)` and may modify it, stop it, or pass it on. It composes like Express middleware and avoids the classic one-class-per-level chain, which is awkward when handlers are not level-specific.
- The cheap level check happens in `Logger` before any record is built.
- Appenders and formatters are separate so "JSON to console, text to file" is configuration, not code.
- An appender failure is caught and reported to `process.stderr`, never rethrown.
- `child()` creates a new logger sharing the chain and appenders with merged fields. Cheap and avoids passing a request id through every call.
- `LoggerFactory` is a registry instead of a hidden global singleton, so tests create their own.

## Implementation

Run with `node 07-logger-framework.ts`.

```ts
import assert from 'node:assert/strict';

const LEVELS = { DEBUG: 10, INFO: 20, WARN: 30, ERROR: 40 } as const;
type Level = keyof typeof LEVELS;
type Fields = Record<string, unknown>;
interface LogRecord { level: Level; message: string; fields: Fields; time: number; logger: string }

interface Formatter { format(r: LogRecord): string }
class TextFormatter implements Formatter {
  format(r: LogRecord) {
    const f = Object.entries(r.fields).map(([k, v]) => `${k}=${JSON.stringify(v)}`).join(' ');
    return `${new Date(r.time).toISOString()} ${r.level.padEnd(5)} [${r.logger}] ${r.message}${f ? ' ' + f : ''}`;
  }
}
class JsonFormatter implements Formatter {
  format(r: LogRecord) {
    return JSON.stringify({ time: r.time, level: r.level, logger: r.logger, msg: r.message, ...r.fields });
  }
}

interface Appender { append(r: LogRecord): void }
class ConsoleAppender implements Appender {
  private formatter: Formatter;
  private sink: (line: string) => void;
  constructor(formatter: Formatter, sink: (line: string) => void = console.log) {
    this.formatter = formatter; this.sink = sink;
  }
  append(r: LogRecord) { this.sink(this.formatter.format(r)); }
}
class MemoryAppender implements Appender {
  readonly lines: string[] = [];
  private formatter: Formatter;
  constructor(formatter: Formatter) { this.formatter = formatter; }
  append(r: LogRecord) { this.lines.push(this.formatter.format(r)); }
}

// Chain of responsibility: each handler can change, stop, or forward the record.
interface Handler { handle(r: LogRecord, next: (r: LogRecord) => void): void }
class LevelFilter implements Handler {
  private min: number;
  constructor(min: Level) { this.min = LEVELS[min]; }
  handle(r: LogRecord, next: (r: LogRecord) => void) { if (LEVELS[r.level] >= this.min) next(r); }
}
class RedactionHandler implements Handler {
  private keys: Set<string>;
  constructor(keys: string[]) { this.keys = new Set(keys); }
  handle(r: LogRecord, next: (r: LogRecord) => void) {
    const fields = Object.fromEntries(Object.entries(r.fields).map(([k, v]) => [k, this.keys.has(k) ? '***' : v]));
    next({ ...r, fields });
  }
}

class Logger {
  private name: string;
  private level: Level;
  private chain: Handler[];
  private appenders: Appender[];
  private clock: () => number;
  private bound: Fields;
  constructor(name: string, level: Level, chain: Handler[], appenders: Appender[], clock: () => number, bound: Fields = {}) {
    this.name = name; this.level = level; this.chain = chain;
    this.appenders = appenders; this.clock = clock; this.bound = bound;
  }
  debug(m: string, f?: Fields) { this.log('DEBUG', m, f); }
  info(m: string, f?: Fields) { this.log('INFO', m, f); }
  warn(m: string, f?: Fields) { this.log('WARN', m, f); }
  error(m: string, f?: Fields) { this.log('ERROR', m, f); }
  child(fields: Fields): Logger {
    return new Logger(this.name, this.level, this.chain, this.appenders, this.clock, { ...this.bound, ...fields });
  }
  private log(level: Level, message: string, fields: Fields = {}) {
    if (LEVELS[level] < LEVELS[this.level]) return; // cheap early exit
    const record: LogRecord = { level, message, fields: { ...this.bound, ...fields }, time: this.clock(), logger: this.name };
    const deliver = (r: LogRecord) => {
      for (const a of this.appenders) {
        try { a.append(r); } catch (e) { process.stderr.write(`appender failed: ${(e as Error).message}\n`); }
      }
    };
    const run = (i: number, r: LogRecord): void =>
      i === this.chain.length ? deliver(r) : this.chain[i].handle(r, (next) => run(i + 1, next));
    run(0, record);
  }
}

class LoggerFactory {
  private loggers = new Map<string, Logger>();
  private level: Level;
  private chain: Handler[];
  private appenders: Appender[];
  private clock: () => number;
  constructor(level: Level, chain: Handler[], appenders: Appender[], clock: () => number = Date.now) {
    this.level = level; this.chain = chain; this.appenders = appenders; this.clock = clock;
  }
  get(name: string): Logger {
    let l = this.loggers.get(name);
    if (!l) { l = new Logger(name, this.level, this.chain, this.appenders, this.clock); this.loggers.set(name, l); }
    return l;
  }
}

// Demo
const mem = new MemoryAppender(new JsonFormatter());
const factory = new LoggerFactory(
  'INFO',
  [new LevelFilter('INFO'), new RedactionHandler(['password', 'token'])],
  [new ConsoleAppender(new TextFormatter()), mem],
  () => Date.UTC(2026, 11, 1, 10, 0, 0),
);
const log = factory.get('auth');
log.debug('not shown');
log.info('login', { user: 'asha', password: 'hunter2' });
log.child({ requestId: 'r-42' }).error('upstream timeout', { ms: 3000 });
assert.equal(factory.get('auth'), log);
assert.equal(mem.lines.length, 2);
console.log(mem.lines[0]);
console.log('ok');
```

Expected output:

```text
2026-12-01T10:00:00.000Z INFO  [auth] login user="asha" password="***"
2026-12-01T10:00:00.000Z ERROR [auth] upstream timeout requestId="r-42" ms=3000
{"time":1796119200000,"level":"INFO","logger":"auth","msg":"login","user":"asha","password":"***"}
ok
```

## Extensions

- File appender with rotation: size or daily; write through a buffered stream and flush on `beforeExit`.
- Async appender: ring buffer plus a background flush; decide what happens when full (drop DEBUG first).
- Per-package levels (`com.shop.db=WARN`): factory resolves the level by longest name prefix.
- Correlation ids across async calls: store the child logger in `AsyncLocalStorage` so any code can call `getLogger()` and get the request-scoped one.
- Sampling and rate-limited logging for noisy errors (reuse the [rate limiter](./03-rate-limiter.md) as a handler).
- Java mapping: SLF4J is the facade, Logback or Log4j2 are the implementations; MDC plays the role of bound fields.

## Complexity

- Disabled level: O(1), no allocation.
- Enabled: O(H + A) for H handlers and A appenders, plus formatting.
- Memory: the factory holds one logger per name.
