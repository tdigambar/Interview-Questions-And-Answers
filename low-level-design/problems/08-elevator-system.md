# 8. Elevator System

A multi-elevator controller using the SCAN (elevator) algorithm for each car and a pluggable dispatch strategy for hall calls. It is a favorite because the state is easy to get wrong and the design has an obvious extension path.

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

- A building with N floors and M elevators.
- Hall call: a person on a floor presses UP or DOWN. The system assigns one elevator.
- Cabin call: a person inside presses a destination floor.
- Each elevator serves stops in its current direction first, then reverses (SCAN).
- Doors open at each stop.

Non-functional:

- Deterministic simulation: time advances by `tick()`, no real timers.
- Dispatch rule is replaceable.
- Invalid floors are rejected.

## Clarifying Questions

- How many elevators and floors? Are they all identical (express, freight, service)?
- Do we model door timing, weight limits, and emergency stop?
- Is the goal to minimize wait time, travel time, or energy?
- Is destination dispatch (choose the floor before boarding) in scope?

## Entities and Class Diagram

```mermaid
classDiagram
    class ElevatorSystem {
        +hallCall(floor, direction) string
        +tick() string[]
    }
    class Elevator {
        +id string
        +floor number
        +direction Direction
        +addStop(floor)
        +step() string
    }
    class DispatchStrategy {
        <<interface>>
        +choose(elevators, floor, direction) Elevator
    }
    ElevatorSystem "1" o-- "*" Elevator
    ElevatorSystem --> DispatchStrategy
    DispatchStrategy <|.. NearestCostStrategy
```

## Key Design Decisions

- Each elevator is a small state machine over `direction` (`IDLE`, `UP`, `DOWN`) with a set of pending stops. The set deduplicates repeated presses.
- SCAN: keep going while there are stops ahead, reverse only when there are none. This avoids starvation and thrashing.
- Dispatch is a Strategy. The default cost is distance plus a load penalty (pending stops) plus a large penalty if the car is moving away. Swapping in zone-based or destination dispatch changes one class.
- `tick()` advances all elevators one floor. A test can step exactly and assert events.
- Simplification to state out loud: hall calls add the floor as a stop and ignore the requested direction after assignment. A production version tracks (floor, direction) pairs so an UP car does not stop for a DOWN call on the way.
- Java mapping: one thread per elevator with a `PriorityBlockingQueue` for stops is the usual (and overbuilt) answer; a single scheduler thread driving ticks is easier to reason about.

## Implementation

Run with `node 08-elevator-system.ts`.

```ts
import assert from 'node:assert/strict';

type Direction = 'UP' | 'DOWN' | 'IDLE';

class Elevator {
  readonly id: string;
  floor: number;
  direction: Direction = 'IDLE';
  private stops = new Set<number>();
  constructor(id: string, floor = 0) { this.id = id; this.floor = floor; }

  get pending(): number { return this.stops.size; }
  addStop(floor: number): void { this.stops.add(floor); }

  private hasStopAhead(): boolean {
    for (const s of this.stops) if (this.direction === 'UP' ? s > this.floor : s < this.floor) return true;
    return false;
  }
  private nearestDirection(): Direction {
    let best = Infinity, dir: Direction = 'IDLE';
    for (const s of this.stops) {
      const d = Math.abs(s - this.floor);
      if (d < best && s !== this.floor) { best = d; dir = s > this.floor ? 'UP' : 'DOWN'; }
    }
    return dir;
  }

  /** One time unit: open doors if a stop is here, otherwise move one floor. */
  step(): string | null {
    if (this.stops.size === 0) { this.direction = 'IDLE'; return null; }
    if (this.stops.delete(this.floor)) return `${this.id} opens at ${this.floor}`;
    if (this.direction === 'IDLE' || !this.hasStopAhead()) this.direction = this.nearestDirection();
    this.floor += this.direction === 'UP' ? 1 : -1;
    if (this.stops.delete(this.floor)) return `${this.id} opens at ${this.floor}`;
    return `${this.id} passes ${this.floor}`;
  }
}

interface DispatchStrategy { choose(elevators: Elevator[], floor: number, dir: 'UP' | 'DOWN'): Elevator }
class NearestCostStrategy implements DispatchStrategy {
  choose(elevators: Elevator[], floor: number, dir: 'UP' | 'DOWN'): Elevator {
    const cost = (e: Elevator) => {
      const away = e.direction !== 'IDLE' && (e.direction === 'UP' ? floor < e.floor : floor > e.floor);
      const wrongWay = e.direction !== 'IDLE' && e.direction !== dir;
      return Math.abs(e.floor - floor) + e.pending * 2 + (away ? 100 : 0) + (wrongWay ? 20 : 0);
    };
    return elevators.reduce((best, e) => (cost(e) < cost(best) ? e : best)); // ties: lowest index
  }
}

class ElevatorSystem {
  private elevators: Elevator[];
  private floors: number;
  private strategy: DispatchStrategy;
  constructor(floors: number, elevators: Elevator[], strategy: DispatchStrategy) {
    this.floors = floors; this.elevators = elevators; this.strategy = strategy;
  }
  private check(floor: number) {
    if (!Number.isInteger(floor) || floor < 0 || floor >= this.floors) throw new RangeError(`invalid floor ${floor}`);
  }
  hallCall(floor: number, dir: 'UP' | 'DOWN'): string {
    this.check(floor);
    const e = this.strategy.choose(this.elevators, floor, dir);
    e.addStop(floor);
    return e.id;
  }
  selectFloor(elevatorId: string, floor: number): void {
    this.check(floor);
    this.elevators.find((e) => e.id === elevatorId)!.addStop(floor);
  }
  tick(): string[] {
    return this.elevators.map((e) => e.step()).filter((x): x is string => x !== null);
  }
  busy(): boolean { return this.elevators.some((e) => e.pending > 0); }
}

// Demo: 10 floors, A at floor 0, B at floor 8.
const sys = new ElevatorSystem(10, [new Elevator('A', 0), new Elevator('B', 8)], new NearestCostStrategy());
console.log('hall call 3 UP assigned to', sys.hallCall(3, 'UP'));
console.log('hall call 7 DOWN assigned to', sys.hallCall(7, 'DOWN'));
let t = 0;
const log: string[] = [];
while (sys.busy() && t < 50) {
  t++;
  const events = sys.tick();
  if (t === 3) sys.selectFloor('A', 6); // passenger boards A at floor 3 and presses 6
  log.push(...events.filter((e) => e.includes('opens')).map((e) => `t=${t} ${e}`));
}
console.log(log.join('\n'));
assert.throws(() => sys.hallCall(10, 'UP'), RangeError);
console.log('ok');
```

Expected output:

```text
hall call 3 UP assigned to A
hall call 7 DOWN assigned to B
t=1 B opens at 7
t=3 A opens at 3
t=6 A opens at 6
ok
```

## Extensions

- Direction-aware stops: store `up` and `down` stop sets per elevator, as real controllers do.
- Door and capacity modeling: add `DOOR_OPEN` and `MAINTENANCE` states; skip full cars for hall calls.
- Peak-hour modes: a strategy that parks idle cars at the lobby in the morning.
- Destination dispatch: passengers enter the floor at a kiosk; group people with the same destination into the same car.
- Emergency: a `FIRE` mode that cancels stops and sends all cars to the ground floor.
- Concurrency: with real time, one scheduler loop calls `tick()`; button presses enqueue commands consumed by the loop, so state is only mutated in one place.

## Complexity

- `step`: O(S) for S pending stops (scan for stops ahead). A sorted structure gives O(log S).
- Dispatch: O(M) elevators per call.
- Space: O(M + S).
