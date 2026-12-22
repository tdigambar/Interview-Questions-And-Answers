# React Timer Component

Walkthrough of [`timer-simple.jsx`](./timer-simple.jsx), a timer with Start, Stop and Reset buttons, and the interview questions it usually leads to.

## Table of Contents

- [Basic](#basic)
  - [1. How does the timer work?](#1-how-does-the-timer-work)
  - [2. Why is the interval created in useEffect?](#2-why-is-the-interval-created-in-useeffect)
  - [3. Why use a functional update in setSeconds?](#3-why-use-a-functional-update-in-setseconds)
  - [4. How do you use the component?](#4-how-do-you-use-the-component)
- [Intermediate](#intermediate)
  - [5. What happens if the cleanup function is missing?](#5-what-happens-if-the-cleanup-function-is-missing)
  - [6. What happens if the dependency array is wrong?](#6-what-happens-if-the-dependency-array-is-wrong)
  - [7. Can the interval ID live in useRef?](#7-can-the-interval-id-live-in-useref)
  - [8. Why does the timer run twice as fast in development?](#8-why-does-the-timer-run-twice-as-fast-in-development)
- [Advanced](#advanced)
  - [9. Is setInterval accurate enough for a stopwatch?](#9-is-setinterval-accurate-enough-for-a-stopwatch)
  - [10. How do you format the time as HH:MM:SS?](#10-how-do-you-format-the-time-as-hhmmss)

## Basic

### 1. How does the timer work?

Two state values drive it: `seconds` (elapsed time) and `isRunning`. An effect starts an interval while `isRunning` is `true`.

```jsx
const [seconds, setSeconds] = useState(0);
const [isRunning, setIsRunning] = useState(false);

useEffect(() => {
  if (!isRunning) return;

  const interval = setInterval(() => {
    setSeconds((s) => s + 1);
  }, 1000);

  return () => clearInterval(interval);
}, [isRunning]);
```

Start sets `isRunning` to `true`, Stop sets it to `false`, and Reset does both `setIsRunning(false)` and `setSeconds(0)`. Start and Stop are disabled when they do not apply.

### 2. Why is the interval created in useEffect?

An interval is a side effect that lives outside rendering. The effect starts it after the component renders and the cleanup function stops it when `isRunning` changes or the component unmounts.

### 3. Why use a functional update in setSeconds?

The interval callback is created once per effect run, so `seconds` inside it would stay at the value from that render.

```jsx
setSeconds((s) => s + 1); // always uses the latest state
setSeconds(seconds + 1);  // stale: stuck at the value captured by the closure
```

### 4. How do you use the component?

The file is in the same folder, so import it with a relative path:

```jsx
import SimpleTimer from './timer-simple.jsx';

export default function App() {
  return (
    <main>
      <h1>My Timer App</h1>
      <SimpleTimer />
    </main>
  );
}
```

## Intermediate

### 5. What happens if the cleanup function is missing?

Stopping would not clear the interval, so the timer keeps counting. After unmount it would keep calling `setSeconds` on a component that no longer exists, and every restart would add another interval.

### 6. What happens if the dependency array is wrong?

- No array: the effect cleans up and re-runs after every render, which restarts the interval each second and makes the timing drift.
- `[]`: the effect runs once on mount, `isRunning` is read only once, and Start and Stop stop working.
- `[isRunning]`: correct, because the effect only depends on `isRunning`. `setSeconds` is stable and does not need to be listed.

### 7. Can the interval ID live in useRef?

Yes, when other code needs to clear it (for example an event handler). A ref does not trigger re-renders.

```jsx
const intervalRef = useRef(null);

const start = () => {
  if (intervalRef.current !== null) return;
  intervalRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
};

const stop = () => {
  clearInterval(intervalRef.current);
  intervalRef.current = null;
};
```

Remember to call `stop` in an effect cleanup so unmount also clears it. For this component, the effect version is simpler.

### 8. Why does the timer run twice as fast in development?

It should not. In development, `<StrictMode>` mounts, unmounts and re-mounts every component once to expose missing cleanup. With a correct cleanup the interval from the first mount is cleared, and only one interval is active. If the timer runs fast, a cleanup is missing.

## Advanced

### 9. Is setInterval accurate enough for a stopwatch?

No. Intervals can be delayed (busy main thread) and browsers throttle timers in background tabs, so counting ticks drifts. Store a start timestamp and derive the elapsed time on each tick.

```jsx
useEffect(() => {
  if (!isRunning) return;

  const startedAt = Date.now() - elapsedMs; // resume from the current value
  const id = setInterval(() => setElapsedMs(Date.now() - startedAt), 250);
  return () => clearInterval(id);
}, [isRunning]); // eslint-disable-line react-hooks/exhaustive-deps
```

The disabled lint rule is intentional here: `elapsedMs` is read only when the effect starts. A cleaner alternative is to store `startedAt` in a ref when Start is clicked.

### 10. How do you format the time as HH:MM:SS?

Derive the string during render. Do not keep it in state.

```jsx
const pad = (n) => String(n).padStart(2, '0');

const formatTime = (totalSeconds) => {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${pad(h)}:${pad(m)}:${pad(s)}`;
};

return <h2>Timer: {formatTime(seconds)}</h2>;
```
