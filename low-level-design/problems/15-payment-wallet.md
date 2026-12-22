# 15. Payment Wallet with Idempotency and a Ledger

A wallet service that moves money between accounts. The two ideas to demonstrate are a double-entry ledger (balances are derived from immutable entries) and idempotent requests (a retried call never moves money twice). For the payments domain background (cards, processors, settlement, webhooks) see the [Payments guide](../../payments/README.md).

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

- `deposit`, `transfer` between wallets, and `refund` of an earlier transfer.
- Each request carries an idempotency key. Repeating a key with the same payload returns the original result. Repeating it with a different payload is an error.
- Insufficient funds is rejected.
- Balance query per account.

Non-functional:

- Money is integer minor units (cents).
- The ledger is append-only. Corrections are new entries, never edits.
- Invariant: the sum of all ledger entries is always zero.
- Concurrent duplicate requests execute once.

## Clarifying Questions

- Multiple currencies? (One currency per account; conversion is a separate two-leg transaction with a rate.)
- Are holds and authorizations needed (reserve now, capture later)?
- Is the external system (bank, card network) synchronous? How are its failures handled?
- Retention for idempotency keys? (Commonly 24 hours.)

## Entities and Class Diagram

```mermaid
classDiagram
    class WalletService {
        +deposit(key, account, amount) Promise
        +transfer(key, from, to, amount) Promise
        +refund(key, txId) Promise
        +balance(account) number
    }
    class Ledger {
        +post(txId, legs)
        +balance(account) number
        +entries Entry[]
    }
    class Entry {
        +txId string
        +account string
        +amount number
    }
    class IdempotencyRecord {
        +hash string
        +result Promise
    }
    WalletService --> Ledger
    WalletService "1" o-- "*" IdempotencyRecord
    Ledger "1" o-- "*" Entry
```

## Key Design Decisions

- Double-entry ledger: every transaction is a set of legs whose amounts sum to zero (debit negative, credit positive). A deposit debits the `bank` account and credits the wallet. Money cannot appear or vanish, and `post` rejects any unbalanced transaction.
- Balances are a cache of the ledger, updated in the same step as the append. They can always be rebuilt by replaying entries.
- Idempotency record stores a hash of the request and the promise of its result. A duplicate while the first is in flight gets the same promise, so concurrent duplicates execute once. A duplicate with a different hash is a client bug and fails loudly (`IdempotencyConflictError`).
- Business failures (insufficient funds) are stored too, so a retry returns the same answer instead of succeeding later after a different deposit.
- Async interleaving trap: after any `await`, other requests may have run. The balance check and the ledger post are therefore in one synchronous block after the await. Checking before the await and posting after it permits overdrafts.
- Refund is a new transaction with inverted legs, linked to the original, and allowed once. History is never rewritten.
- With a database: `INSERT` the idempotency key with a unique constraint first, process in one transaction, and store the response on the key row. Use `SELECT ... FOR UPDATE` on the wallet row or a version column (optimistic locking) for the balance check. In Java this is `@Transactional` plus a unique index.

## Implementation

Run with `node 15-payment-wallet.ts`.

```ts
import assert from 'node:assert/strict';

class InsufficientFundsError extends Error {}
class IdempotencyConflictError extends Error {}
class UnbalancedTransactionError extends Error {}
class AlreadyRefundedError extends Error {}

interface Leg { account: string; amount: number }           // debit < 0, credit > 0
interface Entry extends Leg { txId: string }
interface TxResult { txId: string; legs: Leg[] }

class Ledger {
  readonly entries: Entry[] = [];
  private balances = new Map<string, number>();
  balance(account: string): number { return this.balances.get(account) ?? 0; }
  post(txId: string, legs: Leg[]): void {
    if (legs.reduce((s, l) => s + l.amount, 0) !== 0) throw new UnbalancedTransactionError(txId);
    for (const l of legs) {
      this.entries.push({ txId, ...l });
      this.balances.set(l.account, this.balance(l.account) + l.amount);
    }
  }
}

class WalletService {
  private ledger = new Ledger();
  private records = new Map<string, { hash: string; result: Promise<TxResult> }>();
  private txs = new Map<string, TxResult>();
  private refunded = new Set<string>();
  private seq = 0;

  balance(account: string) { return this.ledger.balance(account); }
  entryCount() { return this.ledger.entries.length; }
  total() { return this.ledger.entries.reduce((s, e) => s + e.amount, 0); }

  /** Runs `work` at most once per key; duplicates share the first result (success or failure). */
  private idempotent(key: string, request: unknown, work: () => Promise<TxResult>): Promise<TxResult> {
    const hash = JSON.stringify(request);
    const existing = this.records.get(key);
    if (existing) {
      if (existing.hash !== hash) return Promise.reject(new IdempotencyConflictError(key));
      return existing.result;
    }
    const result = work();
    this.records.set(key, { hash, result });
    return result;
  }

  deposit(key: string, account: string, amount: number) {
    return this.idempotent(key, { op: 'deposit', account, amount }, async () => {
      await this.callBank(); // external call: other requests may run now
      return this.commit([{ account: 'bank', amount: -amount }, { account, amount }]);
    });
  }

  transfer(key: string, from: string, to: string, amount: number) {
    return this.idempotent(key, { op: 'transfer', from, to, amount }, async () => {
      if (!Number.isInteger(amount) || amount <= 0) throw new RangeError('amount must be positive integer cents');
      await this.callBank();
      // From here to commit: synchronous. Check and post cannot be interleaved.
      if (this.ledger.balance(from) < amount) throw new InsufficientFundsError(`${from} has ${this.ledger.balance(from)}`);
      return this.commit([{ account: from, amount: -amount }, { account: to, amount }]);
    });
  }

  refund(key: string, txId: string) {
    return this.idempotent(key, { op: 'refund', txId }, async () => {
      const original = this.txs.get(txId);
      if (!original) throw new Error(`unknown tx ${txId}`);
      if (this.refunded.has(txId)) throw new AlreadyRefundedError(txId);
      this.refunded.add(txId);
      return this.commit(original.legs.map((l) => ({ account: l.account, amount: -l.amount })));
    });
  }

  private commit(legs: Leg[]): TxResult {
    const txId = `tx${++this.seq}`;
    this.ledger.post(txId, legs);
    const result = { txId, legs };
    this.txs.set(txId, result);
    return result;
  }
  private callBank() { return new Promise<void>((r) => setImmediate(r)); }
}

// Demo
const w = new WalletService();
await w.deposit('d1', 'alice', 10_000);
const same = await Promise.all([1, 2, 3].map(() => w.transfer('t1', 'alice', 'bob', 2_500)));
console.log('duplicate calls, same tx:', new Set(same.map((r) => r.txId)).size === 1, '| alice:', w.balance('alice'), 'bob:', w.balance('bob'));

await assert.rejects(w.transfer('t1', 'alice', 'bob', 9_999), IdempotencyConflictError);
await assert.rejects(w.transfer('t2', 'alice', 'bob', 99_999), InsufficientFundsError);
await assert.rejects(w.transfer('t2', 'alice', 'bob', 99_999), InsufficientFundsError); // retry gets the same answer

// alice has 7500. Two different transfers of 5000 race; only one may win.
const race = await Promise.allSettled([w.transfer('r1', 'alice', 'carol', 5_000), w.transfer('r2', 'alice', 'dave', 5_000)]);
console.log('race:', race.map((r) => (r.status === 'fulfilled' ? 'ok' : (r.reason as Error).constructor.name)).join(', '));

const t1 = await w.transfer('t1', 'alice', 'bob', 2_500);
await w.refund('f1', t1.txId);
await assert.rejects(w.refund('f2', t1.txId), AlreadyRefundedError);
console.log('balances:', ['alice', 'bob', 'carol', 'dave', 'bank'].map((a) => `${a}=${w.balance(a)}`).join(' '));
console.log('entries:', w.entryCount(), 'ledger sum:', w.total());
assert.equal(w.total(), 0);
console.log('ok');
```

Expected output:

```text
duplicate calls, same tx: true | alice: 7500 bob: 2500
race: ok, InsufficientFundsError
balances: alice=5000 bob=0 carol=5000 dave=0 bank=-10000
entries: 8 ledger sum: 0
ok
```

## Extensions

- Refund after the recipient spent the money: decide the policy (allow a negative balance, block, or pull from another source) and record it in the ledger as a separate adjustment.
- Authorization and capture: reserve funds in a `hold` account on authorization, move them on capture, release on expiry.
- Outbox pattern: write the ledger entries and an outbox row in one transaction, and publish events from the outbox, so the ledger and the message stream cannot disagree.
- Saga for multi-service payments: each step has a compensating action (refund is the compensation of a charge).
- Reconciliation: a nightly job compares ledger totals with the bank statement and flags differences.
- Multi-currency: accounts carry a currency; an FX transfer has four legs through an FX account.
- Rate limiting and fraud checks before `transfer` (see [Rate Limiter](./03-rate-limiter.md)).
- Idempotency key expiry and storage in Redis with `SET NX`; keep the stored response so replays return the same body and status.
- Retries from the caller use the retry utility with the same key every time ([Retry and Circuit Breaker](./16-retry-circuit-breaker.md)).

## Complexity

- `transfer`, `refund`, `balance`: O(1) (balance is a cached sum). Rebuilding a balance from entries is O(entries).
- Space: O(entries + idempotency records). Records need a TTL.
