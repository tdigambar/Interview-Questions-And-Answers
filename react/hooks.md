# React Hooks Interview Questions and Answers

React hooks in depth: the rules of hooks, state and effect gotchas, stale closures, refs, memoization, reducers, custom hooks, external stores, IDs and transitions.

**Related:** [React core](README.md) · [Performance](performance.md) · [React 19](react-19.md) · [React Query](../react-query/README.md) · [Redux](../redux/README.md) · [Next.js](../next/README.md) · [Web Performance](../web-performance/README.md)

## Table of Contents

- [Fundamentals](#fundamentals)
  - [1. What are the Rules of Hooks?](#1-what-are-the-rules-of-hooks)
  - [2. What is useState Hook?](#2-what-is-usestate-hook)
  - [3. What is useRef Hook?](#3-what-is-useref-hook)
  - [4. What is useReducer Hook?](#4-what-is-usereducer-hook)
- [Effects](#effects)
  - [5. What is useEffect Hook?](#5-what-is-useeffect-hook)
  - [6. When should you not use `useEffect`?](#6-when-should-you-not-use-useeffect)
  - [7. Why does my `useEffect` run in an infinite loop?](#7-why-does-my-useeffect-run-in-an-infinite-loop)
  - [8. What is a stale closure in React, and how do you fix it?](#8-what-is-a-stale-closure-in-react-and-how-do-you-fix-it)
  - [9. What is the difference between `useEffect` and `useLayoutEffect`?](#9-what-is-the-difference-between-useeffect-and-uselayouteffect)
- [Memoization and Concurrent Hooks](#memoization-and-concurrent-hooks)
  - [10. What is the difference between useCallback and useMemo?](#10-what-is-the-difference-between-usecallback-and-usememo)
  - [11. What are `useTransition` and `useDeferredValue`?](#11-what-are-usetransition-and-usedeferredvalue)
- [Custom and Advanced Hooks](#custom-and-advanced-hooks)
  - [12. What are Custom Hooks?](#12-what-are-custom-hooks)
  - [13. What is `useSyncExternalStore`?](#13-what-is-usesyncexternalstore)
  - [14. What is `useId` and when do you use it?](#14-what-is-useid-and-when-do-you-use-it)

## Fundamentals

### 1. What are the Rules of Hooks?

1. **Call hooks only at the top level** of a component or custom hook. Do not call them inside loops, conditions, nested functions or after an early `return`.
2. **Call hooks only from React function components or custom hooks** (functions whose names start with `use`), not from regular functions or class components.

React identifies each hook by its call order on every render, so that order must stay the same. A hook inside a condition would shift every later hook and attach state to the wrong one.

```jsx
function Profile({ show }) {
  // Wrong: conditional hook call
  if (show) {
    const [name, setName] = useState('');
  }

  // Right: always call the hook, put the condition inside
  const [name, setName] = useState('');
  return show ? <input value={name} onChange={(e) => setName(e.target.value)} /> : null;
}
```

`eslint-plugin-react-hooks` enforces this (`rules-of-hooks`) and also checks effect dependencies (`exhaustive-deps`). The `use` API in React 19 is an exception: it can be called conditionally (see [the `use` API](react-19.md#4-what-is-the-use-api-in-react-19)).

### 2. What is useState Hook?

`useState` allows you to add state to functional components.

```jsx
import { useState } from 'react';

function Example() {
  const [count, setCount] = useState(0); // Initial value is 0
  const [name, setName] = useState('John');
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <input value={name} onChange={(e) => setName(e.target.value)} />
    </div>
  );
}
```

**Things interviewers ask next:**

```jsx
// 1. State updates are snapshots. This only adds 1, because `count` is the same value in all three calls:
setCount(count + 1);
setCount(count + 1);
setCount(count + 1);

// Use the functional form when the next value depends on the previous one. This adds 3:
setCount((c) => c + 1);
setCount((c) => c + 1);
setCount((c) => c + 1);

// 2. Lazy initial state: the function runs only on the first render
const [data, setData] = useState(() => JSON.parse(localStorage.getItem('data') ?? '[]'));

// 3. Never mutate state. Create a new object or array so React sees a changed reference
setUser((u) => ({ ...u, name: 'Alice' }));       // correct
setItems((items) => [...items, newItem]);        // correct
// user.name = 'Alice'; setUser(user);           // wrong: same reference, no re-render
```

If `setState` is called with the same value (compared with `Object.is`), React skips re-rendering the children.

### 3. What is useRef Hook?

`useRef` creates a mutable reference that persists across renders.

```jsx
function TextInput() {
  const inputRef = useRef(null);
  
  const focusInput = () => {
    inputRef.current.focus();
  };
  
  return (
    <>
      <input ref={inputRef} />
      <button onClick={focusInput}>Focus Input</button>
    </>
  );
}

// Storing mutable values
function Timer() {
  const countRef = useRef(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      countRef.current += 1; // Doesn't trigger re-render
      console.log(countRef.current);
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  return <div>Check console</div>;
}
```

**Notes:**

- Changing `ref.current` does not trigger a re-render. Use state when the UI must update.
- Do not read or write `ref.current` during rendering (except to initialize it). Do it in event handlers or effects.
- Typical uses: DOM nodes, timer IDs, previous values, and mutable values that should not cause renders.
- In React 19, `useRef` requires an initial argument (`useRef(null)`), and a ref callback can return a cleanup function.

### 4. What is useReducer Hook?

`useReducer` is an alternative to `useState` for complex state logic.

```jsx
import { useReducer } from 'react';

const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return initialState;
    default:
      throw new Error('Unknown action');
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);
  
  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'increment' })}>+</button>
      <button onClick={() => dispatch({ type: 'decrement' })}>-</button>
      <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
    </div>
  );
}
```

## Effects

### 5. What is useEffect Hook?

`useEffect` performs side effects in functional components (data fetching, subscriptions, DOM manipulation).

```jsx
import { useState, useEffect } from 'react';

function Example() {
  const [count, setCount] = useState(0);
  
  // Runs after every render
  useEffect(() => {
    document.title = `Count: ${count}`;
  });
  
  // Runs only once (on mount)
  useEffect(() => {
    console.log('Component mounted');
  }, []);
  
  // Runs when count changes
  useEffect(() => {
    console.log('Count changed:', count);
  }, [count]);
  
  // Cleanup function
  useEffect(() => {
    const timer = setInterval(() => {
      console.log('Tick');
    }, 1000);
    
    return () => clearInterval(timer); // Cleanup
  }, []);
  
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}
```

**Important points:**

- The dependency array lists every reactive value (props, state, values derived from them) the effect reads. Omitting one causes stale closures. Do not silence the lint rule, fix the code instead.
- In development, `<StrictMode>` mounts, unmounts and re-mounts every component once to verify that cleanup is correct. An effect that behaves badly when run twice has a missing cleanup.
- Effects are for synchronizing with external systems (network, subscriptions, timers, non-React widgets). Do not use an effect to compute derived data, to reset state when a prop changes (use a `key` instead), or to handle a user event (put that code in the event handler).
- `useLayoutEffect` runs synchronously after DOM updates but before the browser paints. See [the difference from `useEffect`](#9-what-is-the-difference-between-useeffect-and-uselayouteffect).

**Fetching in an effect without race conditions:**

```jsx
useEffect(() => {
  const controller = new AbortController();

  fetch(`/api/users/${id}`, { signal: controller.signal })
    .then((res) => res.json())
    .then(setUser)
    .catch((err) => {
      if (err.name !== 'AbortError') setError(err);
    });

  return () => controller.abort(); // ignore the response of a stale request
}, [id]);
```

In real applications prefer a data library (TanStack Query, SWR) or a framework data API over hand-written fetch effects.

### 6. When should you not use `useEffect`?

The React docs call this "You might not need an effect". Avoid an effect when:

- **Deriving data from props or state.** Calculate it during render (and `useMemo` if it is expensive) instead of syncing it into state.
- **Responding to a user event.** Put the logic in the event handler, because you then know what the user did.
- **Resetting state when a prop changes.** Give the component a `key` for that prop.
- **Notifying a parent of a change.** Call the parent's callback in the same event handler that updates the state.
- **Subscribing to an external store.** Use `useSyncExternalStore`.

### 7. Why does my `useEffect` run in an infinite loop?

Usually the effect updates state that is also a dependency, or a dependency is a new object or function on every render.

```jsx
// Loop: `options` is a new object on every render, so the effect re-runs forever
const options = { page: 1 };
useEffect(() => { fetchData(options).then(setData); }, [options]);
```

Fixes: depend on primitives (`page`) instead of the object, move static objects outside the component, memoize with `useMemo`/`useCallback`, or compute the value during render so no effect is required.

### 8. What is a stale closure in React, and how do you fix it?

Each render creates its own copy of props, state and the functions that close over them. A callback created during an earlier render keeps seeing that render's values.

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      console.log(count);       // always logs 0, because the effect captured the first render's `count`
      setCount(count + 1);      // sets 1 repeatedly
    }, 1000);
    return () => clearInterval(id);
  }, []);                       // `count` is missing from the dependencies
}
```

Fixes:

- Use a functional update: `setCount((c) => c + 1)`, which removes the dependency on `count`.
- Add the value to the dependency array, and let the cleanup re-create the interval.
- Store the latest value in a ref, or use `useEffectEvent` (React 19.2) for event-like logic that should always read the latest values.

### 9. What is the difference between `useEffect` and `useLayoutEffect`?

| `useEffect` | `useLayoutEffect` |
|-------------|-------------------|
| Runs after the browser paints | Runs after DOM updates but before the browser paints |
| Does not block painting | Blocks painting until it finishes |
| Default choice | Use when you must measure the DOM and re-render before the user sees the frame (tooltips positioning, preventing flicker) |
| Safe for server rendering | Warns on the server, because layout effects do not run there |

## Memoization and Concurrent Hooks

### 10. What is the difference between useCallback and useMemo?

**useMemo:** Memoizes a computed value

```jsx
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b);
}, [a, b]);
```

**useCallback:** Memoizes a function

```jsx
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
```

`useCallback(fn, deps)` is equivalent to `useMemo(() => fn, deps)`.

**When they help:**

- Passing a function or object to a child wrapped in `React.memo`, so its props stay referentially equal.
- Using a function or object as a dependency of `useEffect`, `useMemo` or another hook.
- Skipping a calculation that is measurably expensive.

**When they do not help:** memoizing everything by default adds comparison cost and noise. They are a performance hint, not a semantic guarantee, since React may discard cached values. With the React Compiler enabled, most manual memoization becomes unnecessary.

### 11. What are `useTransition` and `useDeferredValue`?

Both hooks mark an update as non-urgent so that urgent updates (typing, clicking) can interrupt it. They rely on [concurrent rendering](performance.md#5-what-is-react-concurrency-concurrent-rendering).

`useTransition` wraps the state update you control in `startTransition`, and gives you an `isPending` flag:

```jsx
import { useState, useTransition } from 'react';

function Search() {
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();

  function onChange(e) {
    const value = e.target.value;
    // mark this update as non-urgent
    startTransition(() => {
      setQuery(value);
    });
  }

  return (
    <>
      <input onChange={onChange} />
      {isPending ? <div>Loading...</div> : <Results query={query} />}
    </>
  );
}
```

`useDeferredValue` gives the same benefit when you do not control the code that sets the state (for example a value received as a prop). React first renders with the old value, then re-renders in the background with the new one, and abandons that background render if the value changes again:

```jsx
function SearchResults({ query }) {
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;
  return (
    <div style={{ opacity: isStale ? 0.5 : 1 }}>
      <SlowList query={deferredQuery} />
    </div>
  );
}
```

Transitions are not debouncing. There is no fixed delay: React starts rendering immediately and lets urgent updates interrupt it. Use debouncing or throttling to reduce network requests, and transitions to keep rendering responsive. In React 19, `startTransition` can also take an async function (an [Action](react-19.md#1-what-are-actions-in-react-19-and-how-do-form-actions-and-useformstatus-work)).

## Custom and Advanced Hooks

### 12. What are Custom Hooks?

Custom hooks are reusable functions that use React hooks.

```jsx
// Custom hook for fetching data
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(url, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setData)
      .catch(err => {
        if (err.name !== 'AbortError') setError(err);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort(); // avoids race conditions when `url` changes
  }, [url]);
  
  return { data, loading, error };
}

// Usage
function UserList() {
  const { data, loading, error } = useFetch('/api/users');
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  
  return (
    <ul>
      {data.map(user => <li key={user.id}>{user.name}</li>)}
    </ul>
  );
}
```

**Another example, a hook that syncs state with `localStorage`:**

```jsx
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}

// Usage
function App() {
  const [name, setName] = useLocalStorage('name', '');
  return <input value={name} onChange={(e) => setName(e.target.value)} />;
}
```

Custom hooks must start with `use`, can call other hooks, and share logic, not state: every component that calls the hook gets its own copy of the state. Benefits: logic reuse, cleaner components and separation of concerns.

### 13. What is `useSyncExternalStore`?

A hook for subscribing to data that lives outside React (browser APIs, Redux, Zustand) without tearing, meaning different components seeing different values during one concurrent render.

```jsx
function useOnlineStatus() {
  return useSyncExternalStore(
    (callback) => {
      window.addEventListener('online', callback);
      window.addEventListener('offline', callback);
      return () => {
        window.removeEventListener('online', callback);
        window.removeEventListener('offline', callback);
      };
    },
    () => navigator.onLine,   // client snapshot
    () => true,               // server snapshot (for SSR)
  );
}
```

State libraries use it internally, and you rarely write it yourself.

### 14. What is `useId` and when do you use it?

`useId` generates a stable ID that matches between server and client rendering. Use it to link labels, inputs and ARIA attributes. Do not use it for list keys.

```jsx
function Field({ label }) {
  const id = useId();
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input id={id} />
    </>
  );
}
```

Using `Math.random()` or a global counter for IDs causes hydration mismatches in server-rendered apps.
