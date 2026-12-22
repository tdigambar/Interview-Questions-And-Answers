# 10. Movie Ticket Booking with Seat Locking

Booking is the standard concurrency question: two users want the same seat, payment takes time, and abandoned carts must release seats. The same design fits hotel rooms, flights, and event tickets.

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

- A show has a set of seats.
- A user holds one or more seats for a limited time (5 minutes). A hold is all-or-nothing.
- The user confirms the hold after payment, which turns the seats into a booking. Confirming twice must not create two bookings.
- Expired holds release their seats automatically.
- A user can release a hold early.

Non-functional:

- No double booking, ever, even with concurrent requests.
- Clock and id generation are injected.
- Failure of payment must leave seats available again.

## Clarifying Questions

- Hold duration, and can it be extended?
- Max seats per booking? Are some seats adjacent-only (groups)?
- Is payment inside our system or an external gateway with webhooks?
- Single node, or many app instances sharing a database?

## Entities and Class Diagram

```mermaid
classDiagram
    class BookingService {
        +hold(showId, seats, userId) Hold
        +confirm(holdId) Booking
        +release(holdId)
        +available(showId) string[]
    }
    class Show {
        +id string
        +seats Map
    }
    class SeatState {
        <<union>>
        AVAILABLE
        HELD
        BOOKED
    }
    class Hold {
        +id string
        +userId string
        +seats string[]
        +expiresAt number
    }
    class Booking {
        +id string
        +holdId string
        +seats string[]
    }
    BookingService "1" o-- "*" Show
    BookingService "1" o-- "*" Hold
    BookingService "1" o-- "*" Booking
    Show --> SeatState
```

## Key Design Decisions

- Temporary lock with expiry (a hold), not a long-lived lock. The seat has an explicit state: available, held (with `holdId` and deadline), or booked.
- All-or-nothing: validate every requested seat first, then mutate. No partial holds to roll back.
- Expiry is lazy. A held seat whose deadline passed counts as available when checked, so no timer is needed for correctness. A sweep job can clean up for reporting.
- `confirm` is idempotent: a map from `holdId` to `Booking` returns the existing booking on a retry (client retry, webhook redelivery).
- Node concurrency: `hold` is synchronous, so the check-and-set cannot interleave. The danger is the `await payment` between `hold` and `confirm`; that is why the state lives in the hold, not in a local variable.
- With a database, the same logic is one atomic statement per seat: `UPDATE seats SET status='HELD', hold_id=?, expires_at=? WHERE show_id=? AND seat=? AND (status='AVAILABLE' OR (status='HELD' AND expires_at < now()))`, then check the affected row count equals the number of seats, else roll back. That is optimistic locking. `SELECT ... FOR UPDATE` is the pessimistic version. For several app instances without a shared DB, use Redis `SET key value NX PX 300000` per seat.
- Java mapping: `ConcurrentHashMap.compute` per seat, or `synchronized` on the show; the state machine is unchanged.

## Implementation

Run with `node 10-movie-ticket-booking.ts`.

```ts
import assert from 'node:assert/strict';

class SeatUnavailableError extends Error {}
class HoldExpiredError extends Error {}
class UnknownHoldError extends Error {}

type SeatState = { kind: 'AVAILABLE' } | { kind: 'HELD'; holdId: string; expiresAt: number } | { kind: 'BOOKED'; bookingId: string };
interface Hold { id: string; showId: string; userId: string; seats: string[]; expiresAt: number }
interface Booking { id: string; holdId: string; showId: string; userId: string; seats: string[] }
interface Clock { now(): number }

class BookingService {
  private shows = new Map<string, Map<string, SeatState>>();
  private holds = new Map<string, Hold>();
  private bookings = new Map<string, Booking>(); // keyed by holdId: makes confirm idempotent
  private seq = 0;
  private clock: Clock;
  private holdMs: number;
  constructor(clock: Clock, holdMs = 5 * 60_000) { this.clock = clock; this.holdMs = holdMs; }

  addShow(showId: string, seatIds: string[]) {
    this.shows.set(showId, new Map(seatIds.map((s) => [s, { kind: 'AVAILABLE' } as SeatState])));
  }
  private isFree(s: SeatState): boolean {
    return s.kind === 'AVAILABLE' || (s.kind === 'HELD' && s.expiresAt <= this.clock.now());
  }
  available(showId: string): string[] {
    return [...this.shows.get(showId)!].filter(([, s]) => this.isFree(s)).map(([id]) => id);
  }

  hold(showId: string, seatIds: string[], userId: string): Hold {
    const seats = this.shows.get(showId);
    if (!seats) throw new Error(`unknown show ${showId}`);
    const wanted = [...new Set(seatIds)];
    for (const id of wanted) { // validate everything first: all or nothing
      const s = seats.get(id);
      if (!s || !this.isFree(s)) throw new SeatUnavailableError(id);
    }
    const hold: Hold = { id: `H${++this.seq}`, showId, userId, seats: wanted, expiresAt: this.clock.now() + this.holdMs };
    for (const id of wanted) seats.set(id, { kind: 'HELD', holdId: hold.id, expiresAt: hold.expiresAt });
    this.holds.set(hold.id, hold);
    return hold;
  }

  confirm(holdId: string): Booking {
    const done = this.bookings.get(holdId);
    if (done) return done; // idempotent retry
    const hold = this.holds.get(holdId);
    if (!hold) throw new UnknownHoldError(holdId);
    const seats = this.shows.get(hold.showId)!;
    const stillMine = hold.seats.every((id) => {
      const s = seats.get(id)!;
      return s.kind === 'HELD' && s.holdId === holdId && s.expiresAt > this.clock.now();
    });
    if (!stillMine) throw new HoldExpiredError(holdId);
    const booking: Booking = { id: `B${++this.seq}`, holdId, showId: hold.showId, userId: hold.userId, seats: hold.seats };
    for (const id of hold.seats) seats.set(id, { kind: 'BOOKED', bookingId: booking.id });
    this.bookings.set(holdId, booking);
    return booking;
  }

  release(holdId: string) {
    const hold = this.holds.get(holdId);
    if (!hold) return;
    const seats = this.shows.get(hold.showId)!;
    for (const id of hold.seats) {
      const s = seats.get(id)!;
      if (s.kind === 'HELD' && s.holdId === holdId) seats.set(id, { kind: 'AVAILABLE' });
    }
    this.holds.delete(holdId);
  }
}

// Demo
const clock = { t: 0, now() { return this.t; } };
const svc = new BookingService(clock);
svc.addShow('show1', ['S1', 'S2', 'S3', 'S4']);

const a = svc.hold('show1', ['S1', 'S2'], 'alice');
assert.throws(() => svc.hold('show1', ['S2', 'S3'], 'bob'), SeatUnavailableError);
console.log('after failed bob hold, available:', svc.available('show1').join(','));
const b = svc.hold('show1', ['S3', 'S4'], 'bob');

clock.t = 2 * 60_000;
const booking = svc.confirm(b.id);
console.log('bob booked:', booking.seats.join(','), 'retry returns same booking:', svc.confirm(b.id) === booking);

clock.t = 6 * 60_000; // alice never paid
assert.throws(() => svc.confirm(a.id), HoldExpiredError);
console.log('after expiry, available:', svc.available('show1').join(','));
svc.hold('show1', ['S1'], 'carol');
svc.release(a.id); // alice's late release must not free carol's seat
console.log('after carol hold and alice release:', svc.available('show1').join(','));

// Two users race for S2. Each does hold -> (await payment) -> confirm.
async function checkout(user: string, seat: string): Promise<string> {
  try {
    const h = svc.hold('show1', [seat], user);
    await Promise.resolve(); // payment gateway call: other tasks run here
    svc.confirm(h.id);
    return `${user}: booked`;
  } catch (e) {
    return `${user}: ${(e as Error).constructor.name}`;
  }
}
console.log(await Promise.all([checkout('u1', 'S2'), checkout('u2', 'S2')]));
console.log('ok');
```

Expected output:

```text
after failed bob hold, available: S3,S4
bob booked: S3,S4 retry returns same booking: true
after expiry, available: S1,S2
after carol hold and alice release: S2
[ 'u1: booked', 'u2: SeatUnavailableError' ]
ok
```

## Extensions

- Payment fails or times out: call `release(hold.id)` in a `finally`/catch block; the expiry is the safety net if the process dies.
- Hold extension: allow one extension if the user is on the payment page.
- Seat maps and group booking: "best N adjacent seats" is a separate strategy that returns candidate seat ids for `hold`.
- Many instances: store seat state in Postgres or Redis as described above; keep `hold` as one transaction. Use a unique constraint `(show_id, seat_id)` on the bookings table as the last line of defense against double booking.
- Waitlist: when a hold expires or releases, publish an event (see [Pub/Sub](./05-pubsub-event-bus.md)) that notifies the next user.
- Pricing tiers and coupons: a `PricingStrategy` per seat category, as in [Parking Lot](./01-parking-lot.md).
- Payment orchestration with idempotent charges: see [Payment Wallet](./15-payment-wallet.md) and the [payments guide](../../payments/README.md).

## Complexity

- `hold`, `confirm`, `release`: O(k) for k seats.
- `available`: O(seats in show). Maintain a free set if this is hot.
- Space: O(seats + holds + bookings). Delete expired holds in a sweep.