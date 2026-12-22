# 1. Parking Lot

The most common opening LLD question. It tests entity modeling, a clean allocation rule, pricing that can change, and error handling.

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

- The lot has several spots of different sizes (small, medium, large).
- Vehicles are motorcycles, cars, or trucks. A vehicle can use a spot of its own size or larger.
- `park` returns a ticket or fails if nothing fits. `unpark` takes a ticket and returns the fee.
- Fee is hourly, rounded up, with a different rate per vehicle type.
- The same vehicle cannot be parked twice.

Non-functional:

- Pricing and spot selection must be replaceable without editing `ParkingLot`.
- Time is injected so tests are deterministic.
- Money is stored as integer cents.

## Clarifying Questions

- Single entrance or many? (Many entrances means concurrent `park` calls; see the concurrency note below.)
- Can a car use a large spot? Can a motorcycle use a car spot?
- Is the fee per hour, per day, or tiered? Is there a grace period?
- Do we need to display availability per level?
- Is persistence needed, or is in-memory fine for the round?

## Entities and Class Diagram

```mermaid
classDiagram
    class ParkingLot {
        +park(vehicle) Ticket
        +unpark(ticketId) number
        +available() number
    }
    class Spot {
        +id string
        +size number
        +plate string
        +fits(vehicle) boolean
    }
    class Ticket {
        +id string
        +entryMs number
    }
    class PricingStrategy {
        <<interface>>
        +fee(type, durationMs) number
    }
    class SpotSelector {
        <<interface>>
        +select(spots, vehicle) Spot
    }
    ParkingLot "1" o-- "*" Spot
    ParkingLot "1" o-- "*" Ticket
    ParkingLot --> PricingStrategy
    ParkingLot --> SpotSelector
    Ticket --> Spot
    PricingStrategy <|.. HourlyPricing
    SpotSelector <|.. BestFitSelector
```

## Key Design Decisions

- Strategy for pricing and for spot selection. These are the two rules that product teams change (surge pricing, nearest-to-exit allocation). Everything else stays closed.
- Spots are a flat list ordered by distance from the entrance, with the level encoded in the id. A `Level` class adds nothing until you need per-level reporting.
- A ticket holds a reference to its spot, so `unpark` does not search.
- `byPlate` index gives O(1) duplicate detection.
- Custom error classes (`LotFullError`) let callers react without parsing messages.
- No `Vehicle` subclass hierarchy. A vehicle is data (`type`, `plate`); behavior differences live in lookup tables.

Concurrency: in Node, `park` is synchronous, so two calls cannot interleave and the code is already atomic. In Java, make `park` and `unpark` `synchronized`, or use a lock per spot and `compareAndSet` on the spot's occupant. With a database, use a unique constraint on `(spot_id)` where `released_at is null`.

## Implementation

Run with `node 01-parking-lot.ts` (Node 22.18 or newer strips types natively; `npx tsx` also works).

```ts
import assert from 'node:assert/strict';

type VehicleType = 'MOTORCYCLE' | 'CAR' | 'TRUCK';
const SIZE: Record<VehicleType, number> = { MOTORCYCLE: 1, CAR: 2, TRUCK: 3 };
interface Vehicle { plate: string; type: VehicleType }
interface Clock { now(): number }

class LotFullError extends Error {}
class AlreadyParkedError extends Error {}
class UnknownTicketError extends Error {}

class Spot {
  readonly id: string;
  readonly size: number;
  plate: string | null = null;
  constructor(id: string, size: number) { this.id = id; this.size = size; }
  fits(v: Vehicle): boolean { return this.plate === null && this.size >= SIZE[v.type]; }
}

interface Ticket { id: string; vehicle: Vehicle; spot: Spot; entryMs: number }

interface PricingStrategy { fee(type: VehicleType, durationMs: number): number }
class HourlyPricing implements PricingStrategy {
  private rates: Record<VehicleType, number>;
  constructor(rates: Record<VehicleType, number>) { this.rates = rates; }
  fee(type: VehicleType, durationMs: number): number {
    const hours = Math.max(1, Math.ceil(durationMs / 3_600_000));
    return hours * this.rates[type]; // cents
  }
}

interface SpotSelector { select(spots: Spot[], v: Vehicle): Spot | undefined }
// Smallest spot that fits; ties go to the first one (closest to the entrance).
class BestFitSelector implements SpotSelector {
  select(spots: Spot[], v: Vehicle): Spot | undefined {
    let best: Spot | undefined;
    for (const s of spots) if (s.fits(v) && (!best || s.size < best.size)) best = s;
    return best;
  }
}

class ParkingLot {
  private tickets = new Map<string, Ticket>();
  private byPlate = new Set<string>();
  private seq = 0;
  private spots: Spot[];
  private pricing: PricingStrategy;
  private selector: SpotSelector;
  private clock: Clock;
  constructor(spots: Spot[], pricing: PricingStrategy, selector: SpotSelector, clock: Clock) {
    this.spots = spots; this.pricing = pricing; this.selector = selector; this.clock = clock;
  }
  park(vehicle: Vehicle): Ticket {
    if (this.byPlate.has(vehicle.plate)) throw new AlreadyParkedError(vehicle.plate);
    const spot = this.selector.select(this.spots, vehicle);
    if (!spot) throw new LotFullError(`no spot for ${vehicle.type}`);
    spot.plate = vehicle.plate;
    this.byPlate.add(vehicle.plate);
    const ticket = { id: `T${++this.seq}`, vehicle, spot, entryMs: this.clock.now() };
    this.tickets.set(ticket.id, ticket);
    return ticket;
  }
  unpark(ticketId: string): number {
    const t = this.tickets.get(ticketId);
    if (!t) throw new UnknownTicketError(ticketId);
    this.tickets.delete(ticketId);
    this.byPlate.delete(t.vehicle.plate);
    t.spot.plate = null;
    return this.pricing.fee(t.vehicle.type, this.clock.now() - t.entryMs);
  }
  available(): number { return this.spots.filter((s) => s.plate === null).length; }
}

// Demo
const clock = { t: 0, now() { return this.t; } };
const lot = new ParkingLot(
  [new Spot('L0-S1', 1), new Spot('L0-M1', 2), new Spot('L0-M2', 2), new Spot('L0-L1', 3)],
  new HourlyPricing({ MOTORCYCLE: 50, CAR: 200, TRUCK: 500 }),
  new BestFitSelector(),
  clock,
);
const bike = lot.park({ plate: 'B-1', type: 'MOTORCYCLE' });
const car1 = lot.park({ plate: 'C-1', type: 'CAR' });
const car2 = lot.park({ plate: 'C-2', type: 'CAR' });
const car3 = lot.park({ plate: 'C-3', type: 'CAR' }); // medium spots are full, falls back to large
console.log('spots:', bike.spot.id, car1.spot.id, car2.spot.id, car3.spot.id);
assert.throws(() => lot.park({ plate: 'T-1', type: 'TRUCK' }), LotFullError);
assert.throws(() => lot.park({ plate: 'C-1', type: 'CAR' }), AlreadyParkedError);
clock.t = 90 * 60_000; // 90 minutes later
console.log('car fee (cents):', lot.unpark(car1.id)); // 2 hours * 200
console.log('bike fee (cents):', lot.unpark(bike.id)); // 2 hours * 50
console.log('available:', lot.available());
assert.throws(() => lot.unpark('nope'), UnknownTicketError);
console.log('ok');
```

Expected output:

```text
spots: L0-S1 L0-M1 L0-M2 L0-L1
car fee (cents): 400
bike fee (cents): 100
available: 2
ok
```

## Extensions

- Multiple entrances and exits: add a lock around `park` (Java) or a DB unique constraint. Mention it, then show the single-threaded version.
- Reserved and handicapped spots: add a `tags` set on `Spot` and let the selector filter on it.
- Tiered or flat-day pricing: new `PricingStrategy` implementation; nothing else changes.
- Electric charging spots: a decorator on `PricingStrategy` that adds a charging fee.
- Lost ticket: look up by plate through a `Map<plate, Ticket>`.
- Display board: emit `spotOccupied` and `spotFreed` events and let a board subscribe (see [Pub/Sub](./05-pubsub-event-bus.md)).

## Complexity

- `park`: O(n) over spots with the simple selector. Use one free-list per size (a min-heap by distance) to get O(log n).
- `unpark`: O(1).
- Space: O(spots + active tickets).
