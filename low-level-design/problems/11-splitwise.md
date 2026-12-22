# 11. Splitwise (Expense Sharing with Debt Simplification)

Expense sharing among friends: who paid, how it is split, who owes whom, and the minimum set of payments that settles everyone. It tests money handling (integer cents and remainders) and a small graph/greedy algorithm.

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

- Add an expense: payer, total, participants, and a split type (equal, exact amounts, percentages).
- Show each user's net balance and the pairwise balance between two users.
- Simplify debts: produce a short list of transfers that settles everyone.
- Splits must add up to the total exactly.

Non-functional:

- Money is integer cents. No floating point.
- New split types plug in without editing the service.
- Invalid input (splits not summing to total, unknown percentages) is rejected before any state changes.

## Clarifying Questions

- Groups and expenses per group, or one global ledger?
- Multiple currencies? (Out of scope; store currency on the expense and convert at the edge.)
- Can an expense be edited or deleted? (Then store expenses and derive balances.)
- Do we need settle-up records and notifications?

## Entities and Class Diagram

```mermaid
classDiagram
    class ExpenseService {
        +addExpense(expense)
        +netBalances() Map
        +owes(a, b) number
        +simplify() Transfer[]
    }
    class SplitStrategy {
        <<interface>>
        +split(total, users, params) Share[]
    }
    class Expense {
        +payer string
        +total number
        +shares Share[]
    }
    class Transfer {
        +from string
        +to string
        +amount number
    }
    ExpenseService "1" o-- "*" Expense
    ExpenseService --> SplitStrategy
    SplitStrategy <|.. EqualSplit
    SplitStrategy <|.. ExactSplit
    SplitStrategy <|.. PercentSplit
    ExpenseService ..> Transfer
```

## Key Design Decisions

- Strategy for split types. Each strategy returns shares whose sum equals the total, and the service asserts that invariant. A bug in a strategy fails loudly instead of corrupting balances.
- Remainders: 1000 cents split three ways is 334, 333, 333. The leftover cents go to the first participants one at a time, so the sum is exact and the rule is deterministic.
- State is a list of net amounts per user, `net[u] = paid - owed`. Positive means the user is owed money. Pairwise balances are tracked separately for display.
- Simplification: repeatedly match the largest creditor with the largest debtor and transfer the smaller of the two amounts. This gives at most n-1 transfers and zeroes at least one person each step. Finding the true minimum number of transfers is NP-hard (it reduces to subset-sum partitioning), so greedy is the accepted answer. Say that.
- Expenses are validated completely before mutating anything.
- Java mapping: `BigDecimal` or `long` cents, strategies as enum constants or classes, `PriorityQueue` for the greedy settle-up.

## Implementation

Run with `node 11-splitwise.ts`.

```ts
import assert from 'node:assert/strict';

interface Share { userId: string; amount: number }
interface SplitStrategy { split(total: number, users: string[], params?: number[]): Share[] }

class EqualSplit implements SplitStrategy {
  split(total: number, users: string[]): Share[] {
    const base = Math.floor(total / users.length);
    const extra = total - base * users.length; // leftover cents
    return users.map((userId, i) => ({ userId, amount: base + (i < extra ? 1 : 0) }));
  }
}
class ExactSplit implements SplitStrategy {
  split(total: number, users: string[], params: number[] = []): Share[] {
    if (params.length !== users.length) throw new Error('one amount per user required');
    return users.map((userId, i) => ({ userId, amount: params[i] }));
  }
}
class PercentSplit implements SplitStrategy {
  split(total: number, users: string[], params: number[] = []): Share[] {
    if (params.length !== users.length || params.reduce((a, b) => a + b, 0) !== 100) throw new Error('percentages must sum to 100');
    const shares = users.map((userId, i) => ({ userId, amount: Math.floor((total * params[i]) / 100) }));
    let rest = total - shares.reduce((a, s) => a + s.amount, 0);
    for (let i = 0; rest > 0; i = (i + 1) % shares.length, rest--) shares[i].amount++;
    return shares;
  }
}

interface Expense { id: number; description: string; payer: string; total: number; shares: Share[] }
interface Transfer { from: string; to: string; amount: number }

class ExpenseService {
  private expenses: Expense[] = [];
  private net = new Map<string, number>();
  private pair = new Map<string, number>(); // "debtor>creditor" -> cents
  private strategies: Record<string, SplitStrategy>;
  constructor(strategies: Record<string, SplitStrategy>) { this.strategies = strategies; }

  addExpense(input: { description: string; payer: string; total: number; users: string[]; type: string; params?: number[] }): Expense {
    const { payer, total, users, type, params } = input;
    if (!Number.isInteger(total) || total <= 0) throw new Error('total must be positive integer cents');
    if (new Set(users).size !== users.length || users.length === 0) throw new Error('participants must be unique and non-empty');
    const strategy = this.strategies[type];
    if (!strategy) throw new Error(`unknown split type ${type}`);
    const shares = strategy.split(total, users, params);
    if (shares.reduce((a, s) => a + s.amount, 0) !== total) throw new Error('shares do not add up to total');
    // validated; now mutate
    const expense = { id: this.expenses.length + 1, description: input.description, payer, total, shares };
    this.expenses.push(expense);
    this.bump(this.net, payer, total);
    for (const s of shares) {
      this.bump(this.net, s.userId, -s.amount);
      if (s.userId !== payer) this.bump(this.pair, `${s.userId}>${payer}`, s.amount);
    }
    return expense;
  }
  private bump(m: Map<string, number>, k: string, d: number) { m.set(k, (m.get(k) ?? 0) + d); }

  netBalances(): Record<string, number> { return Object.fromEntries([...this.net].sort()); }
  /** Positive: a owes b. Negative: b owes a. */
  owes(a: string, b: string): number { return (this.pair.get(`${a}>${b}`) ?? 0) - (this.pair.get(`${b}>${a}`) ?? 0); }

  simplify(): Transfer[] {
    const bal = [...this.net].map(([id, v]) => ({ id, v })).filter((x) => x.v !== 0);
    const out: Transfer[] = [];
    for (;;) {
      bal.sort((x, y) => y.v - x.v || x.id.localeCompare(y.id));
      const creditor = bal[0], debtor = bal[bal.length - 1];
      if (!creditor || creditor.v <= 0) break;
      const amount = Math.min(creditor.v, -debtor.v);
      out.push({ from: debtor.id, to: creditor.id, amount });
      creditor.v -= amount;
      debtor.v += amount;
    }
    return out;
  }
}

// Demo (amounts in cents)
const svc = new ExpenseService({ equal: new EqualSplit(), exact: new ExactSplit(), percent: new PercentSplit() });
svc.addExpense({ description: 'dinner', payer: 'asha', total: 10000, users: ['asha', 'bala', 'chitra', 'dev'], type: 'equal' });
svc.addExpense({ description: 'cab', payer: 'bala', total: 6000, users: ['asha', 'bala'], type: 'exact', params: [2000, 4000] });
svc.addExpense({ description: 'snacks', payer: 'chitra', total: 1000, users: ['asha', 'bala', 'chitra'], type: 'equal' });
svc.addExpense({ description: 'rent', payer: 'dev', total: 9999, users: ['asha', 'dev'], type: 'percent', params: [33, 67] });

console.log('net:', JSON.stringify(svc.netBalances()));
console.log('bala owes asha:', svc.owes('bala', 'asha'), '| asha owes dev:', svc.owes('asha', 'dev'));
const transfers = svc.simplify();
transfers.forEach((t) => console.log(`${t.from} pays ${t.to} ${t.amount}`));
const sum = Object.values(svc.netBalances()).reduce((a, b) => a + b, 0);
assert.equal(sum, 0); // money is conserved
assert.throws(() => svc.addExpense({ description: 'bad', payer: 'asha', total: 100, users: ['asha', 'bala'], type: 'exact', params: [10, 10] }), /do not add up/);
assert.equal(new EqualSplit().split(1000, ['a', 'b', 'c']).map((s) => s.amount).join(), '334,333,333');
console.log('ok');
```

Expected output:

```text
net: {"asha":1866,"bala":-833,"chitra":-1833,"dev":800}
bala owes asha: 500 | asha owes dev: 800
chitra pays asha 1833
bala pays dev 800
bala pays asha 33
ok
```

## Extensions

- Groups: key balances by `(groupId, userId)`.
- Edit and delete expenses: keep the expense list as the source of truth and recompute balances (or apply a reversing entry).
- Settle-up records: a `payment` expense with a single share, which moves balances like any other entry.
- Multiple currencies: store `currency` per expense, balances per currency, convert only for display.
- Share by item (each person pays for what they ate): another `SplitStrategy` that takes item lists, plus proportional tax and tip allocation using the same remainder rule.
- Event-sourced ledger and audit trail: see [Payment Wallet](./15-payment-wallet.md).
- Concurrency: with a database, add the expense and update balances in one transaction.

## Complexity

- `addExpense`: O(p) for p participants.
- `simplify`: O(n^2 log n) as written (a sort per round). Two heaps make it O(n log n). At most n-1 transfers.
- Space: O(expenses + users + pairs).
