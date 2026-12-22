# 9. Vending Machine (State Pattern)

The textbook State pattern problem. The value is in showing why a state object per state beats a pile of `if (state === ...)` checks, and in handling change-making and sold-out edge cases.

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

- Accepts coins (5, 10, 25, 100 cents) and accumulates a balance.
- The user selects a product by code. If it is in stock and paid for, it is dispensed with change.
- The user can cancel and get the balance back as coins.
- If exact change cannot be made, the sale is refused and nothing is lost.
- When everything is sold out the machine is out of service until refilled.

Non-functional:

- Illegal actions in a state (select before paying) fail with a clear error.
- Money is integer cents.
- New states (maintenance, card payment) can be added without editing existing states.

## Clarifying Questions

- Coins only, or bills and cards too?
- Does the machine hold its own change float? What if it runs out?
- Can the user buy multiple items in one session?
- Do we need an admin mode for restocking and collecting cash?

## Entities and Class Diagram

```mermaid
classDiagram
    class VendingMachine {
        +insert(coin)
        +select(code) Dispense
        +cancel() number[]
        +refill(code, qty)
        -setState(state)
    }
    class State {
        <<interface>>
        +insert(machine, coin)
        +select(machine, code) Dispense
        +cancel(machine) number[]
    }
    class Product {
        +name string
        +price number
        +qty number
    }
    VendingMachine --> State
    VendingMachine "1" o-- "*" Product
    State <|.. IdleState
    State <|.. HasMoneyState
    State <|.. OutOfServiceState
```

## Key Design Decisions

- State pattern: each state implements the same interface, so `VendingMachine` delegates every action to `this.state` and contains no conditionals on state. A transition is `machine.setState(new X())`, or a shared instance because the states are stateless.
- States hold no data. Balance, stock, and the coin bank live on the machine, so states can be singletons.
- Change is computed before anything is mutated, and committed only if the whole sale can complete. This is the atomic-operation habit interviewers look for.
- Greedy change-making is correct for canonical coin systems like this one. State the assumption; a general solution is a bounded coin-change DP.
- Errors are typed (`SoldOutError`, `InsufficientFundsError`, `NoChangeError`) so the UI can react.
- Java mapping: an interface plus enum with abstract methods, or one class per state. Same structure.

## Implementation

Run with `node 09-vending-machine.ts`.

```ts
import assert from 'node:assert/strict';

const COINS = [100, 25, 10, 5];
class InvalidActionError extends Error {}
class SoldOutError extends Error {}
class InsufficientFundsError extends Error {}
class NoChangeError extends Error {}

interface Product { name: string; price: number; qty: number }
interface Dispense { product: string; change: number[] }

interface State {
  insert(m: VendingMachine, coin: number): void;
  select(m: VendingMachine, code: string): Dispense;
  cancel(m: VendingMachine): number[];
}

class IdleState implements State {
  insert(m: VendingMachine, coin: number) { m.addCoin(coin); m.setState(new HasMoneyState()); }
  select(): Dispense { throw new InvalidActionError('insert money first'); }
  cancel(): number[] { return []; }
}

class HasMoneyState implements State {
  insert(m: VendingMachine, coin: number) { m.addCoin(coin); }
  select(m: VendingMachine, code: string): Dispense {
    const p = m.product(code);
    if (!p || p.qty === 0) throw new SoldOutError(code);
    if (m.balance < p.price) throw new InsufficientFundsError(`need ${p.price - m.balance} more`);
    const change = m.planChange(m.balance - p.price);
    if (!change) throw new NoChangeError('exact change only');
    p.qty--;
    m.payOut(change);
    m.balance = 0;
    m.setState(m.totalStock() === 0 ? new OutOfServiceState() : new IdleState());
    return { product: p.name, change };
  }
  cancel(m: VendingMachine): number[] {
    const refund = m.planChange(m.balance)!; // coins just inserted are in the bank, so this always exists
    m.payOut(refund);
    m.balance = 0;
    m.setState(new IdleState());
    return refund;
  }
}

class OutOfServiceState implements State {
  insert(): void { throw new InvalidActionError('out of service'); }
  select(): Dispense { throw new InvalidActionError('out of service'); }
  cancel(): number[] { return []; }
}

class VendingMachine {
  balance = 0;
  private state: State = new IdleState();
  private products = new Map<string, Product>();
  private bank = new Map<number, number>(COINS.map((c) => [c, 0]));

  constructor(float: Record<number, number>) {
    for (const [c, n] of Object.entries(float)) this.bank.set(Number(c), n);
  }
  setState(s: State) { this.state = s; }
  stateName(): string { return this.state.constructor.name; }
  product(code: string) { return this.products.get(code); }
  totalStock(): number { return [...this.products.values()].reduce((n, p) => n + p.qty, 0); }
  refill(code: string, name: string, price: number, qty: number) {
    this.products.set(code, { name, price, qty: (this.products.get(code)?.qty ?? 0) + qty });
    if (this.state instanceof OutOfServiceState) this.state = new IdleState();
  }
  addCoin(coin: number) {
    if (!COINS.includes(coin)) throw new InvalidActionError(`unsupported coin ${coin}`);
    this.bank.set(coin, this.bank.get(coin)! + 1);
    this.balance += coin;
  }
  /** Plans change without mutating the bank. Returns null if impossible. */
  planChange(amount: number): number[] | null {
    const out: number[] = [];
    for (const c of COINS) {
      let avail = this.bank.get(c)!;
      while (amount >= c && avail > 0) { out.push(c); amount -= c; avail--; }
    }
    return amount === 0 ? out : null;
  }
  payOut(coins: number[]) { for (const c of coins) this.bank.set(c, this.bank.get(c)! - 1); }

  insert(coin: number) { this.state.insert(this, coin); }
  select(code: string) { return this.state.select(this, code); }
  cancel() { return this.state.cancel(this); }
}

// Demo
const vm = new VendingMachine({ 25: 4, 10: 2, 5: 1 });
vm.refill('A1', 'Chips', 125, 1);
vm.refill('B2', 'Soda', 150, 1);
assert.throws(() => vm.select('A1'), InvalidActionError);
vm.insert(100);
assert.throws(() => vm.select('A1'), InsufficientFundsError);
vm.insert(100);
console.log('state:', vm.stateName(), 'balance:', vm.balance);
console.log('buy A1:', JSON.stringify(vm.select('A1'))); // 200 - 125 = 75 -> three quarters
console.log('state:', vm.stateName());
vm.insert(100);
console.log('cancel refund:', vm.cancel());
assert.throws(() => vm.select('A1'), InvalidActionError); // idle again
vm.insert(100); vm.insert(100);
assert.throws(() => vm.select('A1'), SoldOutError);
console.log('buy B2:', JSON.stringify(vm.select('B2')), 'state:', vm.stateName());
assert.throws(() => vm.insert(100), InvalidActionError);
vm.refill('A1', 'Chips', 125, 5);
console.log('after refill:', vm.stateName());
console.log('ok');
```

Expected output:

```text
state: HasMoneyState balance: 200
buy A1: {"product":"Chips","change":[25,25,25]}
state: IdleState
cancel refund: [ 100 ]
buy B2: {"product":"Soda","change":[25,10,10,5]} state: OutOfServiceState
after refill: IdleState
ok
```

## Extensions

- Cannot make change: instead of refusing, let the user choose to buy anyway (donation) or cancel. This adds a `ConfirmingState`.
- Card payments: introduce a `PaymentMethod` interface. The machine asks it to authorize rather than adding coins.
- Admin mode: a separate `MaintenanceState` with restock and cash-collect commands behind a PIN.
- Multiple units per slot, expiring items, and temperature alarms.
- Inventory in a database with concurrent machines: decrement with `UPDATE ... SET qty = qty - 1 WHERE qty > 0` and check affected rows.
- Observer: notify operations when stock is low (see [Pub/Sub](./05-pubsub-event-bus.md)).

## Complexity

- Every action is O(1) except `planChange` and `totalStock`, which are O(number of coin types) and O(products).
- Space: O(products + coin types).
