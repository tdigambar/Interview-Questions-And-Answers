# React Performance Interview Questions and Answers

How React renders and how to make it faster: reconciliation, keys, Fiber, batching, concurrent rendering, memoization, re-render optimization, list virtualization, StrictMode and profiling.

**Related:** [React core](README.md) · [Hooks](hooks.md) · [React 19](react-19.md) · [React Query](../react-query/README.md) · [Redux](../redux/README.md) · [Next.js](../next/README.md) · [Web Performance](../web-performance/README.md)

## Table of Contents

- [How React Renders](#how-react-renders)
  - [1. What is reconciliation in React?](#1-what-is-reconciliation-in-react)
  - [2. What are keys in React and why are they important?](#2-what-are-keys-in-react-and-why-are-they-important)
  - [3. What is React Fiber?](#3-what-is-react-fiber)
  - [4. What is batching in React?](#4-what-is-batching-in-react)
  - [5. What is React concurrency (concurrent rendering)?](#5-what-is-react-concurrency-concurrent-rendering)
- [Preventing Unnecessary Renders](#preventing-unnecessary-renders)
  - [6. What is React.memo?](#6-what-is-reactmemo)
  - [7. How do you prevent unnecessary re-renders and optimize React performance?](#7-how-do-you-prevent-unnecessary-re-renders-and-optimize-react-performance)
  - [8. How does list virtualization work?](#8-how-does-list-virtualization-work)
  - [9. What are code splitting and lazy loading in React?](#9-what-are-code-splitting-and-lazy-loading-in-react)
- [Development Tools](#development-tools)
  - [10. What is StrictMode in React?](#10-what-is-strictmode-in-react)
  - [11. How do you find and measure performance problems in a React app?](#11-how-do-you-find-and-measure-performance-problems-in-a-react-app)

## How React Renders

### 1. What is reconciliation in React?

Reconciliation is the process React uses to compare the element tree from the previous render with the new one and work out the minimal set of changes to apply to the DOM. It relies on two heuristics:

1. Elements of different types produce different trees. When the type changes (`<div>` to `<span>`, or `A` to `B`), React unmounts the old subtree, discarding its state, and mounts a new one.
2. Keys identify which children in a list stay the same between renders.

The same element type at the same position keeps its state and only updates changed props. Defining a component inside another component creates a new type on each render, so the inner component remounts every time. Always define components at module level.

### 2. What are keys in React and why are they important?

Keys help React identify which items have changed, been added, or removed in lists. They should be unique among siblings.

```jsx
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}
```

**Why important:**

- Lets React match old and new list items during reconciliation, so it moves or updates existing elements instead of re-creating them
- Preserves the state (input text, focus, local state) of each item when the list is reordered, filtered or inserted into
- Keys are not passed as a prop and are not read by your component

**Rules:**

- Use a stable, unique ID from your data (`todo.id`).
- Do not use the array index when items can be reordered, inserted or removed. State will attach to the wrong item.
- Do not generate keys during render (`Math.random()`), because every render would re-create the elements.
- Changing the `key` of a component resets its state. This is a useful way to reset a form when the selected item changes: `<Profile key={userId} />`.

### 3. What is React Fiber?

React Fiber is the reimplementation of React's reconciliation algorithm (introduced in React 16). It breaks rendering work into small units called "fibers" so work can be paused, aborted, or resumed. Key points:

- Fiber is a linked tree of units of work representing components and their state
- Enables incremental (time-sliced) rendering and cooperative scheduling
- Supports prioritization of updates (higher-priority updates interrupt lower-priority work)
- Makes features like Suspense, concurrent rendering and interruptible rendering possible

In short, Fiber lets React keep the UI responsive by splitting rendering into chunks and scheduling them according to priority.

### 4. What is batching in React?

Batching groups multiple state updates into a single render to avoid unnecessary renders and improve performance. Notes:

- Historically, React batched updates inside React event handlers; updates from other async sources were not batched.
- Since React 18, automatic batching applies across more contexts (promises, timeouts, native event handlers), so multiple state updates are usually combined into one render.
- Use `flushSync` (or `ReactDOM.flushSync`) to force a synchronous render when needed.

Example:

```jsx
// multiple setState calls will be batched into one render
setCount(c => c + 1);
setName('Alice');
```

### 5. What is React concurrency (concurrent rendering)?

React concurrency (concurrent rendering) is the set of capabilities built on [Fiber](#3-what-is-react-fiber) that let React prepare and update the UI in an interruptible, prioritized way.

- It is not parallel threads. It is cooperative scheduling on the main thread, where React can pause, resume or abandon rendering work.
- It yields to user input, so interactions stay responsive during heavy renders.
- Core features: time-slicing, Suspense, `useTransition` / `startTransition`, `useDeferredValue`, and server components.
- Urgent updates (typing, clicking) interrupt non-urgent updates (transitions), and React may throw away a transition render that is no longer needed. This is why render functions must be [pure](README.md#10-what-does-it-mean-for-a-component-to-be-pure-and-why-does-it-matter) and why [StrictMode](#10-what-is-strictmode-in-react) double-renders in development.
- Transitions are not debouncing: there is no fixed delay. They keep rendering responsive, while debouncing or throttling reduces the number of requests or updates.

Code examples are in [useTransition and useDeferredValue](hooks.md#11-what-are-usetransition-and-usedeferredvalue).

## Preventing Unnecessary Renders

### 6. What is React.memo?

`React.memo` is a higher-order component that memoizes a component to prevent unnecessary re-renders.

```jsx
const MyComponent = React.memo(function MyComponent({ name }) {
  console.log('Rendering MyComponent');
  return <div>Hello, {name}</div>;
});

// Custom comparison
const MyComponent = React.memo(
  function MyComponent({ user }) {
    return <div>{user.name}</div>;
  },
  (prevProps, nextProps) => {
    return prevProps.user.id === nextProps.user.id;
  }
);
```

`React.memo` compares props shallowly (with `Object.is` for each prop), so it only skips a render when every prop keeps the same reference. A new object, array or function created in the parent on each render defeats it (see [stable props with `useCallback` and `useMemo`](hooks.md#10-what-is-the-difference-between-usecallback-and-usememo)). A custom comparison function is rarely needed, and writing a wrong one causes stale UI. A memoized component still re-renders when its own state changes or a context it consumes changes. With the React Compiler enabled, most manual `React.memo` is unnecessary (see [the React Compiler](react-19.md#9-what-is-the-react-compiler-and-why-is-it-important)).

### 7. How do you prevent unnecessary re-renders and optimize React performance?

A component re-renders when its **state changes**, its **parent re-renders**, or a **context it consumes changes**. A re-render is not a problem by itself, and React is fast by default. [Measure with the Profiler first](#11-how-do-you-find-and-measure-performance-problems-in-a-react-app), and fix only renders that are slow or visible. Work from the cheapest and most structural fix to the most specific one.

**1. Move state down and lift content up (colocation).** State that only one subtree needs should live in that subtree. Elements passed as `children` are created by the parent, so they keep the same reference when the wrapper's own state changes, and React skips re-rendering them. Splitting a component so frequently changing state lives in a small wrapper uses the same idea.

```jsx
function MouseArea({ children }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>{children}</div>;
}

// <ExpensiveTree /> is created in App, so it does not re-render when `pos` changes
<MouseArea><ExpensiveTree /></MouseArea>
```

**2. Derive values during render.** Do not duplicate props or state in more state and sync it with effects. Calculate it during render (and `useMemo` it only if it is measurably expensive).

**3. `React.memo` for components.** It skips re-rendering when props are unchanged (see [React.memo](#6-what-is-reactmemo)).

```jsx
const Child = React.memo(({ name }) => <div>{name}</div>);
```

**4. `useCallback` and `useMemo` for stable props.** `React.memo` only helps if props are referentially stable, so wrap function, object and array props passed to memoized children.

```jsx
const handleClick = useCallback(() => console.log('clicked'), []);
const user = useMemo(() => ({ name: 'John', age: 30 }), []);

return <Child onClick={handleClick} user={user} />;
```

**5. Stable keys.** Use `key={item.id}`, not the index, so React keeps and moves the right items (see [keys](#2-what-are-keys-in-react-and-why-are-they-important)).

**6. Long lists.** Render only the visible rows with [virtualization](#8-how-does-list-virtualization-work), or paginate.

**7. Keep urgent work responsive.** Use `useTransition` / `useDeferredValue` for expensive updates caused by typing or filtering (see [concurrent rendering](#5-what-is-react-concurrency-concurrent-rendering)), and debounce or throttle expensive handlers and cancel stale requests.

**8. Ship less code.** [Lazy load and code split](#9-what-are-code-splitting-and-lazy-loading-in-react), use a production build, and optimize images and assets (modern formats, `loading="lazy"`, explicit width and height). See [Web Performance](../web-performance/README.md).

**9. Let the compiler do it.** With the [React Compiler](react-19.md#9-what-is-the-react-compiler-and-why-is-it-important) enabled, most manual memoization is applied automatically, and you can remove memoization that becomes redundant.

Avoid memoizing everything, because each memo has a comparison cost and adds noise. Inline functions in render are rarely a real bottleneck. They only matter when they defeat `React.memo` on an expensive child.

**Worked example: an optimized To-Do list.** `TodoItem` is memoized, the handlers are stable because they use functional updates, and filtering and statistics are memoized. Only the changed item re-renders when a todo is toggled. (`TodoForm` is a form component that calls `onAdd(text)`.) A runnable version is in [examples/todo-list-optimized.jsx](examples/todo-list-optimized.jsx).

```jsx
import React, { useState, useCallback, useMemo, memo } from 'react';

const TodoItem = memo(({ todo, onToggle, onDelete }) => {
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
});

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  // Stable callbacks: the functional update means no dependency on `todos`
  const handleAdd = useCallback((text) => {
    setTodos(prev => [...prev, { id: Date.now(), text, completed: false }]);
  }, []);

  const handleToggle = useCallback((id) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }, []);

  const handleDelete = useCallback((id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);

  // Recalculated only when `todos` or `filter` change
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active': return todos.filter(t => !t.completed);
      case 'completed': return todos.filter(t => t.completed);
      default: return todos;
    }
  }, [todos, filter]);

  const stats = useMemo(() => ({
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  }), [todos]);

  return (
    <div>
      <TodoForm onAdd={handleAdd} />
      <p>Total: {stats.total}, Active: {stats.active}, Completed: {stats.completed}</p>
      <div>
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('active')}>Active</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
      </div>
      <ul>
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </ul>
    </div>
  );
}
```

- **`React.memo`** stops `TodoItem` from re-rendering when other todos change.
- **`useCallback` with functional updates** gives stable function references and always works with the latest state.
- **`useMemo`** runs filtering and statistics only when their inputs change.
- **Stable keys** (`todo.id`) let React track each item.
- Without these, every item re-renders when any todo changes. With them, only the changed item re-renders, which matters with large lists (100+ items).

### 8. How does list virtualization work?

Virtualization (windowing) renders only the rows that are visible in the viewport, plus a few extra rows (overscan), instead of every item. A list of 10,000 rows then creates around 20 DOM nodes, so mounting, updating and memory use stay low. The container keeps its full scroll height with a spacer, and each visible row is positioned absolutely at its computed offset.

Libraries: TanStack Virtual (`@tanstack/react-virtual`), `react-window`, `react-virtuoso`.

```jsx
import { useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';

function VirtualList({ items }) {
  const parentRef = useRef(null);
  const virtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 35, // estimated row height in px
    overscan: 5,
  });

  return (
    <div ref={parentRef} style={{ height: 400, overflow: 'auto' }}>
      <div style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
        {virtualizer.getVirtualItems().map((row) => (
          <div
            key={row.key}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: row.size,
              transform: `translateY(${row.start}px)`,
            }}
          >
            {items[row.index]}
          </div>
        ))}
      </div>
    </div>
  );
}
```

Trade-offs: rows that are not mounted cannot be found with the browser's find-in-page, variable row heights need measuring, and accessibility needs care (keyboard focus, `aria-rowcount`). Pagination, infinite scroll, or CSS `content-visibility: auto` are simpler alternatives when the list is not huge.

### 9. What are code splitting and lazy loading in React?

Code splitting divides the bundle into chunks that load on demand, and `React.lazy()` with `<Suspense>` does it for components. Split by route first, then by heavy components, and wrap lazy components in an Error Boundary in case a chunk fails to load.

```jsx
const Dashboard = lazy(() => import('./Dashboard'));

<Suspense fallback={<Spinner />}>
  <Dashboard />
</Suspense>
```

The full guide (route-based splitting, named exports, preloading, retry, bundler magic comments) is in [Web Performance and Frontend Tooling](../web-performance/README.md#17-what-are-code-splitting-and-lazy-loading-and-how-do-you-do-them-in-react).

## Development Tools

### 10. What is StrictMode in React?

StrictMode helps identify potential problems during development.

```jsx
import { StrictMode } from 'react';

function App() {
  return (
    <StrictMode>
      <MyComponent />
    </StrictMode>
  );
}
```

**Features:**

- Identifies unsafe lifecycles and legacy APIs
- Renders components twice in development to expose impure rendering (mutating props, external variables, or `Math.random()` during render)
- Runs every Effect setup, cleanup, setup cycle once on mount (React 18+) to expose missing cleanup, such as an unclosed connection or an interval that is never cleared
- Re-runs ref callbacks (React 19)

StrictMode only affects development builds, has no visible UI, and does not change production behavior. If your effect fires twice in development, fix the cleanup instead of removing StrictMode.

### 11. How do you find and measure performance problems in a React app?

- **React DevTools Profiler:** record an interaction, then read the flame graph and ranked chart to see which components rendered and how long each took. Turn on "Record why each component rendered" to see whether props, state, hooks or context caused it. Also enable "Highlight updates when components render" in the DevTools settings to see re-renders on screen.
- **`<Profiler>` component:** measures a subtree in code. `onRender` receives the `id`, the `phase` (`"mount"`, `"update"` or `"nested-update"`), `actualDuration` (time spent rendering the committed update) and `baseDuration` (estimated cost to render the whole subtree without memoization).
- **Browser Performance panel:** shows long tasks, scripting versus rendering time, and layout work outside React. Use it to find slow interactions that affect [INP](../web-performance/README.md#5-how-do-you-improve-interaction-to-next-paint-inp).
- **Production-like measurements:** development builds are much slower because of extra checks and StrictMode double-rendering. Profile a production build, and use real-user monitoring for field data (see [measuring performance](../web-performance/README.md#7-how-do-you-measure-web-performance-lighthouse-webpagetest-rum)).

```jsx
import { Profiler } from 'react';

function onRender(id, phase, actualDuration, baseDuration, startTime, commitTime) {
  console.log(id, phase, actualDuration);
}

<Profiler id="ProductList" onRender={onRender}>
  <ProductList />
</Profiler>
```

Profile first, change one thing, and measure again. If `actualDuration` stays close to `baseDuration`, memoization is not saving work. `<Profiler>` adds overhead and is disabled in standard production builds unless you use a profiling build.
