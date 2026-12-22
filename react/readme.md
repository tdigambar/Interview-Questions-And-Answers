# React.js Interview Questions and Answers

A comprehensive collection of React.js interview questions covering basic to advanced concepts for frontend development interviews.

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What is React?](#1-what-is-react)
  - [2. What are the main features of React?](#2-what-are-the-main-features-of-react)
  - [3. What is JSX?](#3-what-is-jsx)
  - [4. What is the Virtual DOM and how does it improve performance?](#4-what-is-the-virtual-dom-and-how-does-it-improve-performance)
  - [5. What is the difference between functional and class components?](#5-what-is-the-difference-between-functional-and-class-components)
  - [6. What are Props in React?](#6-what-are-props-in-react)
  - [7. What is State in React?](#7-what-is-state-in-react)
  - [8. What is the difference between State and Props?](#8-what-is-the-difference-between-state-and-props)
  - [9. What are React Hooks?](#9-what-are-react-hooks)
  - [10. What is useState Hook?](#10-what-is-usestate-hook)
- [Intermediate Level](#intermediate-level)
  - [11. What is useEffect Hook?](#11-what-is-useeffect-hook)
  - [12. What is the component lifecycle in React?](#12-what-is-the-component-lifecycle-in-react)
  - [13. What are keys in React and why are they important?](#13-what-are-keys-in-react-and-why-are-they-important)
  - [14. What is the difference between controlled and uncontrolled components?](#14-what-is-the-difference-between-controlled-and-uncontrolled-components)
  - [15. What is prop drilling and how can you avoid it?](#15-what-is-prop-drilling-and-how-can-you-avoid-it)
  - [16. What is the Context API?](#16-what-is-the-context-api)
  - [17. How many ways can we share data across different components in React?](#17-how-many-ways-can-we-share-data-across-different-components-in-react)
  - [18. Microfrontends with React (short Q&A)](#18-microfrontends-with-react-short-qa)
  - [19. What are React Fragments?](#19-what-are-react-fragments)
  - [20. What is the difference between useCallback and useMemo?](#20-what-is-the-difference-between-usecallback-and-usememo)
  - [21. What is useRef Hook?](#21-what-is-useref-hook)
  - [22. How to pass data when navigating with `useNavigate`?](#22-how-to-pass-data-when-navigating-with-usenavigate)
  - [23. What is conditional rendering in React?](#23-what-is-conditional-rendering-in-react)
- [Advanced Level](#advanced-level)
  - [24. What is useReducer Hook?](#24-what-is-usereducer-hook)
  - [25. What are Higher-Order Components (HOC)?](#25-what-are-higher-order-components-hoc)
  - [26. What are Custom Hooks?](#26-what-are-custom-hooks)
  - [27. What is React.memo?](#27-what-is-reactmemo)
  - [28. How do we prevent unnecessary re-renders of child components? What strategies does React provide for optimizing this?](#28-how-do-we-prevent-unnecessary-re-renders-of-child-components-what-strategies-does-react-provide-for-optimizing-this)
  - [29. What is forwardRef in React and how does it work?](#29-what-is-forwardref-in-react-and-how-does-it-work)
  - [30. What is React Fiber?](#30-what-is-react-fiber)
  - [31. What is batching in React?](#31-what-is-batching-in-react)
  - [32. What is React concurrency (concurrent rendering)?](#32-what-is-react-concurrency-concurrent-rendering)
  - [33. What are Code Splitting and Lazy Loading in React?](#33-what-are-code-splitting-and-lazy-loading-in-react)
  - [34. What is Error Boundary?](#34-what-is-error-boundary)
  - [35. What is the difference between React Router's Link and anchor tag?](#35-what-is-the-difference-between-react-routers-link-and-anchor-tag)
  - [36. What are Portals in React?](#36-what-are-portals-in-react)
  - [37. What is the difference between createElement and cloneElement?](#37-what-is-the-difference-between-createelement-and-cloneelement)
  - [38. What are some React performance optimization techniques?](#38-what-are-some-react-performance-optimization-techniques)
  - [39. What is the difference between componentWillMount and componentDidMount?](#39-what-is-the-difference-between-componentwillmount-and-componentdidmount)
  - [40. What is reconciliation in React?](#40-what-is-reconciliation-in-react)
  - [41. What are Synthetic Events in React?](#41-what-are-synthetic-events-in-react)
  - [42. What is StrictMode in React?](#42-what-is-strictmode-in-react)
  - [43. What are the design patterns used in React?](#43-what-are-the-design-patterns-used-in-react)
  - [44. How do you display 5 divs in a row without using flex, margin, or padding?](#44-how-do-you-display-5-divs-in-a-row-without-using-flex-margin-or-padding)
  - [45. How do you build a To-Do List application and optimize re-renders?](#45-how-do-you-build-a-to-do-list-application-and-optimize-re-renders)
  - [46. How do you implement offline browsing in React?](#46-how-do-you-implement-offline-browsing-in-react)
  - [47. What are some best practices in React?](#47-what-are-some-best-practices-in-react)
  - [48. What is Vite? What is Webpack? What is the difference?](#48-what-is-vite-what-is-webpack-what-is-the-difference)
  - [49. Build a Clock with Increment/Decrement Buttons for Hours and Minutes](#49-build-a-clock-with-incrementdecrement-buttons-for-hours-and-minutes)
  - [50. Build a Dice Component](#50-build-a-dice-component)
- [Additional Core Concepts](#additional-core-concepts)
  - [51. What does it mean for a component to be pure, and why does it matter?](#51-what-does-it-mean-for-a-component-to-be-pure-and-why-does-it-matter)
  - [52. What is a stale closure in React, and how do you fix it?](#52-what-is-a-stale-closure-in-react-and-how-do-you-fix-it)
  - [53. Why does my `useEffect` run in an infinite loop?](#53-why-does-my-useeffect-run-in-an-infinite-loop)
  - [54. When should you not use `useEffect`?](#54-when-should-you-not-use-useeffect)
  - [55. What is `useSyncExternalStore`?](#55-what-is-usesyncexternalstore)
  - [56. What is `useId` and when do you use it?](#56-what-is-useid-and-when-do-you-use-it)
  - [57. What is the difference between `useEffect` and `useLayoutEffect`?](#57-what-is-the-difference-between-useeffect-and-uselayouteffect)
  - [58. What is lifting state up?](#58-what-is-lifting-state-up)
  - [59. How do you test React components?](#59-how-do-you-test-react-components)
  - [60. How do you make a React application accessible?](#60-how-do-you-make-a-react-application-accessible)
  - [61. What is hydration, and what causes a hydration mismatch?](#61-what-is-hydration-and-what-causes-a-hydration-mismatch)
- [Modern React 19 and 19.2](#modern-react-19-and-192)
  - [62. What are Actions in React 19?](#62-what-are-actions-in-react-19)
  - [63. What is `useActionState` and what does it return?](#63-what-is-useactionstate-and-what-does-it-return)
  - [64. What is `useOptimistic`?](#64-what-is-useoptimistic)
  - [65. How do React 19 form Actions and `useFormStatus` work?](#65-how-do-react-19-form-actions-and-useformstatus-work)
  - [66. What is the `use` API in React 19?](#66-what-is-the-use-api-in-react-19)
  - [67. What React 19 changes affect refs, context, metadata, and resources?](#67-what-react-19-changes-affect-refs-context-metadata-and-resources)
  - [68. What are Server Components and Server Actions?](#68-what-are-server-components-and-server-actions)
  - [69. What is `<Activity>` in React 19.2?](#69-what-is-activity-in-react-192)
  - [70. What is `useEffectEvent` in React 19.2?](#70-what-is-useeffectevent-in-react-192)
  - [71. What is the React Compiler and why is it important?](#71-what-is-the-react-compiler-and-why-is-it-important)
- [Core Web Vitals (Short Answer)](#core-web-vitals-short-answer)
- [SSE Example](#sse-example)

---

## Basic Level

### 1. What is React?

React is an open-source JavaScript library, created at Facebook (Meta), for building user interfaces. You describe the UI as a tree of reusable components, and React updates the DOM efficiently when data changes. It is a UI library, not a full framework: routing, data fetching and bundling come from other tools (React Router, TanStack Query, Vite) or from a framework such as Next.js.

### 2. What are the main features of React?

- **Virtual DOM**: Improves performance by minimizing direct DOM manipulation
- **Component-Based**: Build encapsulated components that manage their own state
- **JSX**: JavaScript syntax extension for writing HTML-like code
- **Unidirectional Data Flow**: Data flows from parent to child components
- **Declarative**: Describes what the UI should look like
- **React Hooks**: Use state and lifecycle features without classes
- **Reusability**: Components can be reused throughout the application
- **Concurrent rendering**: Interruptible rendering with Transitions and Suspense (React 18+)
- **Server Components and Actions**: Server-rendered components and form Actions (React 19, used through a framework)

### 3. What is JSX?

JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like code in JavaScript files. It makes React code more readable and is transformed into regular JavaScript by transpilers like Babel.

```jsx
const element = <h1>Hello, World!</h1>;

// Equivalent JavaScript
const element = React.createElement('h1', null, 'Hello, World!');
```

### 4. What is the Virtual DOM and how does it improve performance?

The Virtual DOM is a lightweight JavaScript representation of the actual DOM. It's essentially a tree of JavaScript objects that mirrors the structure of the real DOM elements.

#### How It Improves Performance

**1. Batch Updates & Reconciliation**
- Instead of directly manipulating the DOM for every change, React first updates the Virtual DOM
- React then compares the new Virtual DOM with the previous version (diffing)
- Only the actual differences are applied to the real DOM in a single batch

**2. Minimizes DOM Manipulation**
- Direct DOM manipulation is expensive (reflows, repaints)
- React calculates the minimal set of changes needed
- Example: If 10 components update, React might only need to modify 2 actual DOM nodes

**3. Efficient Diffing Algorithm**
- O(n) complexity instead of O(n³) for traditional tree diffing
- Uses heuristics:
  - Different component types produce different trees
  - Keys help identify which elements changed in lists
  - Same-level comparison only

**4. Declarative Updates**
```jsx
// You write declarative code
setState({ count: count + 1 })

// React handles:
// 1. Create new Virtual DOM
// 2. Diff with old Virtual DOM  
// 3. Update only changed real DOM nodes
```

**5. Performance Optimizations**
- **Reconciliation**: Smart algorithm to determine what changed
- **Batching**: Multiple setState calls batched together
- **Fiber Architecture**: Can pause, abort, or resume work for better responsiveness

#### Key Performance Wins

1. **Fewer DOM Operations**: 100 state changes → 1 DOM update
2. **Smart Updates**: Only changed nodes are touched
3. **Cross-browser Consistency**: Abstracts browser differences
4. **Predictable Performance**: Declarative code is easier to optimize

#### When It Matters Most

- Frequent UI updates (real-time data, animations)
- Large lists or complex component trees
- Multiple simultaneous state changes
- Interactive applications with heavy user input

**Note:** The Virtual DOM isn't always faster than direct DOM manipulation. Its main value is that you write declarative code and React works out the DOM updates, with acceptable performance by default. Frameworks such as Svelte and Solid skip the Virtual DOM and update the DOM directly with compile-time or fine-grained reactivity, so "the Virtual DOM is what makes React fast" is an oversimplification.

### 5. What is the difference between functional and class components?

**Functional Component (Modern approach):**

```jsx
function Welcome(props) {
  return <h1>Hello, {props.name}</h1>;
}

// Or with arrow function
const Welcome = (props) => {
  return <h1>Hello, {props.name}</h1>;
};
```

**Class Component:**

```jsx
class Welcome extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}</h1>;
  }
}
```

**Differences:**

- Functional components are simpler and more concise
- Class components have lifecycle methods (before hooks)
- Functional components use hooks for state and effects
- Functional components are the recommended approach in modern React
- Class components are still supported and not going away. The one thing that still requires a class is writing your own Error Boundary (see the Error Boundary question), though libraries such as `react-error-boundary` wrap that for you

### 6. What are Props in React?

Props (properties) are read-only data passed from parent to child components. They allow components to be dynamic and reusable.

```jsx
// Parent component
function App() {
  return <Welcome name="John" age={30} />;
}

// Child component
function Welcome(props) {
  return <h1>Hello, {props.name}. You are {props.age} years old.</h1>;
}
```

### 7. What is State in React?

State is a built-in object that stores data that changes over time within a component. When state changes, the component re-renders.

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

### 8. What is the difference between State and Props?

| State | Props |
|-------|-------|
| Mutable (can be changed) | Immutable (read-only) |
| Managed within the component | Passed from parent to child |
| Can be changed using setState/useState | Cannot be modified by child |
| Local to component | External data |
| Updates are scheduled and batched, so the new value is visible on the next render, not immediately after `setState` | Always a plain value for the current render |
| Owned by the component that declares it | Owned by the parent that passes it |

Both are snapshots: during one render, `state` and `props` do not change. Derived data should be calculated during render instead of being copied into state.

### 9. What are React Hooks?

Hooks are functions that let you use state and other React features in functional components. Introduced in React 16.8.

**Common hooks:**

- `useState` - State management
- `useEffect` - Side effects
- `useContext` - Context API
- `useRef` - DOM references
- `useMemo` - Memoization
- `useCallback` - Memoized callbacks
- `useReducer` - Complex state logic
- `useLayoutEffect` - Effect that runs before the browser paints
- `useId` - Stable unique IDs (accessibility, SSR-safe)
- `useTransition` / `useDeferredValue` - Keep the UI responsive during expensive updates
- `useSyncExternalStore` - Subscribe to external stores
- `useImperativeHandle` - Customize what a ref exposes

**Rules of Hooks:**

1. Call hooks only at the top level of a component or custom hook, not inside loops, conditions or nested functions.
2. Call hooks only from React function components or custom hooks (names starting with `use`).

React identifies each hook by its call order on every render, so that order must stay the same. The `eslint-plugin-react-hooks` rules enforce this.

### 10. What is useState Hook?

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

---

## Intermediate Level

### 11. What is useEffect Hook?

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
- `useLayoutEffect` runs synchronously after DOM updates but before the browser paints. Use it only to measure or adjust layout and avoid visual flicker.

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

### 12. What is the component lifecycle in React?

**Class Component Lifecycle:**

- **Mounting**: constructor → render → componentDidMount
- **Updating**: render → componentDidUpdate
- **Unmounting**: componentWillUnmount

**Functional Component (with hooks):**

```jsx
useEffect(() => {
  // componentDidMount
  console.log('Mounted');
  
  return () => {
    // componentWillUnmount
    console.log('Unmounted');
  };
}, []);

useEffect(() => {
  // componentDidUpdate (when dependencies change)
  console.log('Updated');
}, [dependency]);
```

### 13. What are keys in React and why are they important?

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

### 14. What is the difference between controlled and uncontrolled components?

**Controlled Component:** Form data handled by React state

```jsx
function ControlledForm() {
  const [value, setValue] = useState('');
  
  return (
    <input 
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}
```

**Uncontrolled Component:** Form data handled by DOM

```jsx
function UncontrolledForm() {
  const inputRef = useRef();
  
  const handleSubmit = () => {
    console.log(inputRef.current.value);
  };
  
  return <input ref={inputRef} />;
}
```

### 15. What is prop drilling and how can you avoid it?

Prop drilling is passing props through multiple nested components to reach a deeply nested child.

**Problem:**

```jsx
function App() {
  const user = { name: 'John' };
  return <Parent user={user} />;
}

function Parent({ user }) {
  return <Child user={user} />;
}

function Child({ user }) {
  return <GrandChild user={user} />;
}

function GrandChild({ user }) {
  return <p>{user.name}</p>;
}
```

**Solutions:**

- Context API
- State management libraries (Redux, Zustand)
- Component composition

### 16. What is the Context API?

Context provides a way to share data across the component tree without prop drilling.

```jsx
import { createContext, useContext, useState } from 'react';

// Create context
const ThemeContext = createContext();

// Provider component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Consumer component
function ThemedButton() {
  const { theme, setTheme } = useContext(ThemeContext);
  
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Current theme: {theme}
    </button>
  );
}

// App
function App() {
  return (
    <ThemeProvider>
      <ThemedButton />
    </ThemeProvider>
  );
}
```

**Performance caveat:** every component that calls `useContext(ThemeContext)` re-renders whenever the provider's `value` changes (compared with `Object.is`). The `value={{ theme, setTheme }}` above creates a new object on each provider render, so memoize it with `useMemo`, or split rapidly changing data from stable data into separate contexts. Context is not a replacement for a state library when many fast-changing values are shared.

In React 19 you can render `<ThemeContext value={...}>` directly instead of `<ThemeContext.Provider value={...}>`, and read context with `use(ThemeContext)`, which can also be called conditionally.

### 17. How many ways can we share data across different components in React?

There are many ways to share data across components depending on scope and complexity. Common approaches include:

- **Props (Parent → Child):** Pass data and callbacks down the component tree.
- **Lifting State Up:** Move shared state to the nearest common ancestor and pass it via props.
- **Context API:** Provide values to many descendants without prop drilling.
- **State Management Libraries:** Global stores like Redux, MobX, Recoil, or Zustand for app-wide state.
- **useReducer + Context:** Combine `useReducer` with Context for predictable state and actions across components.
- **Custom Hooks:** Encapsulate shared logic/state in hooks and reuse them across components.
- **Render Props / Function-as-Child:** Share behavior or data by passing a function as a child (older pattern).
- **Higher-Order Components (HOCs):** Wrap components to inject props or behavior (older pattern).
- **URL / Route Params:** Share state via query parameters or route params for navigation-related data.
- **Local Storage / Session Storage:** Persist and share state via browser storage for cross-tab or reload persistence.
- **Server / Backend Sync:** Keep shared data on the server and fetch where needed.
- **Event Emitters / Pub-Sub:** Use an event bus (or libraries) for decoupled communication between distant components.

Notes:
- Choose lightweight options (`props`, `Context`, `custom hooks`) for component-level needs.
- Use global stores (Redux, Recoil, Zustand) when you need predictable, testable, app-wide state.
- Prefer `Context` with `useReducer` over heavy libraries for medium complexity.
- Treat **server state** (data that lives on a server: users, products) separately from **client state** (UI state such as open modals). Use TanStack Query or SWR for server state (caching, retries, invalidation) and keep client state in `useState`, Context, Zustand, Jotai or Redux Toolkit.
- Redux (via Redux Toolkit) suits large apps that need predictable updates and devtools. Zustand and Jotai are lightweight alternatives with less boilerplate. `Recoil` is no longer maintained, so prefer Jotai for atom-style state.

### 18. Microfrontends with React (short Q&A)

**What is a microfrontend?**

Microfrontends apply microservice principles to the frontend: a large UI is split into smaller, independently developed and deployed “microapps.” Each microapp owns its UI, data-fetching, tests, and deployment, and is integrated into a host (shell) at runtime or build-time.

**Why use microfrontends?**

- **Team autonomy:** Teams can work independently, choose tools, and deploy without coordinating a monolithic release.
- **Independent deploys & scaling:** Roll out features or fixes for one microapp without deploying the entire frontend.
- **Incremental migration:** Migrate or replace parts of a large app gradually (e.g., rewrite one screen at a time).
- **Tech heterogeneity:** Allow different microapps to use different frameworks or library versions where appropriate.
- **Clear ownership:** Each microapp has its own repository/pipeline, improving ownership and accountability.

**When not to use microfrontends**

- For small apps or teams — added infra and operational complexity outweighs benefits.
- When network overhead or performance constraints make many independent bundles impractical.

**Composition patterns**

- **Build-time composition:** Package microapps together at build (simple but couples builds).
- **Runtime composition:** Load remotes at runtime using Module Federation, import maps/SystemJS, or `single-spa` (enables independent deploys).

**Turborepo approach**

Use a Turborepo-managed monorepo with `apps/` (host + micro-apps) and `packages/` (shared libs). Turborepo orchestrates builds and caching; combine it with Module Federation (webpack) or Vite federation to load remotes at runtime.

**Key considerations**

- **Shared deps:** Prefer singletons for React and critical libs to avoid duplicate React instances (Module Federation `shared` config).
- **Routing ownership:** Host owns top-level routes; micro-apps own internal routing. Use a lifecycle manager like `single-spa` for mount/unmount.
- **Communication:** Use explicit contracts — route params, host-owned global state, events/pub-sub, or `window.postMessage` for iframes.
- **Styling isolation:** Avoid CSS collisions via CSS Modules, CSS-in-JS, or Shadow DOM.
- **Tradeoffs:** Adds infra, debugging complexity, and potential bundle/network overhead; enforce semver and singletons to reduce runtime issues.

### 19. What are React Fragments?

Fragments let you group children without adding extra DOM nodes.

```jsx
// Long syntax
function List() {
  return (
    <React.Fragment>
      <li>Item 1</li>
      <li>Item 2</li>
    </React.Fragment>
  );
}

// Short syntax
function List() {
  return (
    <>
      <li>Item 1</li>
      <li>Item 2</li>
    </>
  );
}
```

### 20. What is the difference between useCallback and useMemo?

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

### 21. What is useRef Hook?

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

### 22. How to pass data when navigating with `useNavigate`?

You can pass transient data via the `state` option of `useNavigate`, and read it in the destination with `useLocation`.

> **Note:** In React Router v7, import from `react-router` instead of `react-router-dom`. The `react-router-dom` package still re-exports the same APIs, so both work.

Example (sender):

```jsx
import { useNavigate } from 'react-router-dom';

function From() {
  const navigate = useNavigate();
  const user = { id: 1, name: 'Alice' };

  const go = () => navigate('/to', { state: { user, from: '/from' } });

  return <button onClick={go}>Go to details</button>;
}
```

Example (receiver):

```jsx
import { useLocation } from 'react-router-dom';

function To() {
  const { state } = useLocation();
  const user = state?.user;

  return <div>{user ? `Hello ${user.name}` : 'No data received'}</div>;
}
```

Notes:
- Data passed via `navigate(..., { state })` is stored in history state and is not part of the URL. It will be lost on a full page refresh or when someone opens the URL directly.
- For persistence across refresh/bookmark/share use query params, route params (`useParams()`), or persist to storage (`sessionStorage`/`localStorage`) and rehydrate on mount.
- Use `replace: true` to navigate without adding a new history entry: `navigate('/to', { state, replace: true })`.
- For cross-tab or long-lived sharing prefer server-side state (IDs in URL) or storage plus a URL token.


### 23. What is conditional rendering in React?

```jsx
function Greeting({ isLoggedIn }) {
  // Using if-else
  if (isLoggedIn) {
    return <h1>Welcome back!</h1>;
  }
  return <h1>Please sign in.</h1>;
}

// Using ternary operator
function Greeting({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? <h1>Welcome back!</h1> : <h1>Please sign in.</h1>}
    </div>
  );
}

// Using && operator
function Notification({ hasNotifications, count }) {
  return (
    <div>
      {hasNotifications && <span>You have {count} notifications</span>}
    </div>
  );
}
```

**Pitfall with `&&`:** `{count && <Badge />}` renders the number `0` when `count` is `0`, because `0` is a valid React child. Use a boolean condition instead: `{count > 0 && <Badge />}`. `null`, `undefined`, `true` and `false` render nothing.

---

## Advanced Level

### 24. What is useReducer Hook?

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

### 25. What are Higher-Order Components (HOC)?

A HOC is a function that takes a component and returns a new component with additional props or functionality.

```jsx
// HOC that adds authentication
function withAuth(Component) {
  return function AuthComponent(props) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    
    useEffect(() => {
      // Check authentication
      setIsAuthenticated(checkAuth());
    }, []);
    
    if (!isAuthenticated) {
      return <div>Please log in</div>;
    }
    
    return <Component {...props} />;
  };
}

// Usage
const ProtectedPage = withAuth(Dashboard);
```

### 26. What are Custom Hooks?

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

### 27. What is React.memo?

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

### 28. How do we prevent unnecessary re-renders of child components? What strategies does React provide for optimizing this?

**Answer:**
React provides several strategies to prevent unnecessary re-renders:

**1. React.memo:**
Prevents re-renders when props haven't changed.

```jsx
const Child = React.memo(({ name }) => {
  return <div>{name}</div>;
});
```

**2. useCallback:**
Memoizes functions to prevent new function references.

```jsx
const handleClick = useCallback(() => {
  console.log('clicked');
}, []);

return <Child onClick={handleClick} />;
```

**3. useMemo:**
Memoizes values to prevent new object/array references.

```jsx
const user = useMemo(() => ({ name: 'John', age: 30 }), []);
return <Child user={user} />;
```

**4. Split Components:**
Isolate frequently changing state.

```jsx
// Separate state into wrapper components
function CounterWrapper() {
  const [count, setCount] = useState(0);
  return <Counter count={count} />;
}
```

**5. Move state down (colocation) and lift content up (children):**
Often the cheapest fix is structural. State that only one subtree needs should live in that subtree. Elements passed as `children` are created by the parent, so they keep the same reference when the wrapper's own state changes and React skips re-rendering them.

```jsx
function MouseArea({ children }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return <div onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })}>{children}</div>;
}

// <ExpensiveTree /> is created in App, so it does not re-render when `pos` changes
<MouseArea><ExpensiveTree /></MouseArea>
```

**Best Practices:**
- Measure first with the React DevTools Profiler. A re-render alone is not a problem. Only fix renders that are slow or visible.
- `React.memo` only helps if props are referentially stable. Pair it with `useCallback`/`useMemo` for function, object and array props.
- Avoid memoizing everything. Each memo has a comparison cost.
- A component re-renders when its state changes, its parent re-renders, or a context it consumes changes.
- With the React Compiler enabled, most of this memoization is applied automatically.

### 29. What is forwardRef in React and how does it work?

> **React 19:** function components receive `ref` as a normal prop, so `forwardRef` is no longer needed for new code (`function CustomInput({ ref, ...props }) { return <input ref={ref} {...props} />; }`). `forwardRef` still works and is required for React 18 and earlier. It will be deprecated in a future release.

`forwardRef` allows a component to expose a DOM node or component instance to its parent via a ref. In React 18 and earlier, refs only work on DOM elements, not custom components.

**Problem:**
```jsx
// ❌ ref won't be passed through
function CustomInput(props) {
  return <input type="text" />;
}

function App() {
  const inputRef = useRef(null);
  // ❌ inputRef.current stays null because the ref is not forwarded (React 18 warns about it)
  return (
    <>
      <CustomInput ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </>
  );
}
```

**Solution:**
```jsx
import { forwardRef, useRef } from 'react';

const CustomInput = forwardRef((props, ref) => {
  return <input ref={ref} {...props} />;
});

CustomInput.displayName = 'CustomInput'; // For debugging

function App() {
  const inputRef = useRef(null);
  // ✅ inputRef.current is the <input> DOM node after mount. Use it in handlers or effects, not during render
  return (
    <>
      <CustomInput ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </>
  );
}
```

**Exposing Methods with useImperativeHandle:**
```jsx
import { forwardRef, useImperativeHandle, useRef } from 'react';

const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef(null);
  
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    clear: () => inputRef.current.value = '',
    getValue: () => inputRef.current.value
  }), []);
  
  return <input ref={inputRef} {...props} />;
});

function App() {
  const inputRef = useRef(null);
  return (
    <>
      <CustomInput ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
      <button onClick={() => inputRef.current.clear()}>Clear</button>
    </>
  );
}
```

**TypeScript Example:**
```tsx
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, onClick, ...props }, ref) => {
    return <button ref={ref} onClick={onClick} {...props}>{children}</button>;
  }
);

Button.displayName = 'Button';
```

**Key Points:**
- Ref is the second parameter: `forwardRef((props, ref) => ...)`
- Always set `displayName` for better debugging
- Use sparingly - prefer props and state when possible
- Combine with `useImperativeHandle` to limit exposed API

### 30. What is React Fiber?

React Fiber is the reimplementation of React's reconciliation algorithm (introduced in React 16). It breaks rendering work into small units called "fibers" so work can be paused, aborted, or resumed. Key points:

- Fiber is a linked tree of units of work representing components and their state
- Enables incremental (time-sliced) rendering and cooperative scheduling
- Supports prioritization of updates (higher-priority updates interrupt lower-priority work)
- Makes features like Suspense, concurrent rendering and interruptible rendering possible

In short, Fiber lets React keep the UI responsive by splitting rendering into chunks and scheduling them according to priority.

### 31. What is batching in React?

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

### 32. What is React concurrency (concurrent rendering)?

React concurrency (often called concurrent rendering) is the set of capabilities built on Fiber that allow React to prepare and update UI in an interruptible, prioritized way. Important ideas:

- Not parallel threads — it's cooperative scheduling on the main thread that can pause and resume rendering work
- Enables smoother UIs by yielding to user input, keeping interactions responsive
- Core features: time-slicing, Suspense, `useTransition`/`startTransition`, and server components
- `useTransition` lets you mark updates as low priority (transitions) so urgent updates remain responsive

Example using `useTransition`:

```jsx
import { useTransition } from 'react';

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

Transitions are not debouncing. There is no fixed delay: React starts rendering immediately and just lets urgent updates (typing, clicking) interrupt it. Use debouncing or throttling to reduce network requests, and transitions to keep rendering responsive.

These features let developers prioritize what matters for responsiveness while deferring expensive renders.

---

### 33. What are Code Splitting and Lazy Loading in React?

**Code Splitting** is the process of splitting your application's bundle into smaller chunks that can be loaded on demand, reducing the initial load time.

**Lazy Loading** is the technique of loading components or modules only when they are needed, rather than loading everything upfront.

#### Why Use Code Splitting & Lazy Loading?

**Problems without code splitting:**
- Large bundle size (all code loaded at once)
- Slow initial page load
- Poor user experience on slow networks
- Wasted bandwidth for unused features

**Benefits:**
- ✅ Faster initial page load
- ✅ Reduced bundle size
- ✅ Better performance
- ✅ Load resources on demand
- ✅ Improved user experience

---

#### 1. React.lazy() and Suspense

The most common way to implement code splitting in React:

```jsx
import React, { lazy, Suspense } from 'react';

// ❌ Regular import - loads immediately
// import HeavyComponent from './HeavyComponent';

// ✅ Lazy import - loads when needed
const HeavyComponent = lazy(() => import('./HeavyComponent'));

function App() {
  return (
    <div>
      <h1>My App</h1>
      
      {/* Suspense provides fallback UI while component loads */}
      <Suspense fallback={<div>Loading component...</div>}>
        <HeavyComponent />
      </Suspense>
    </div>
  );
}
```

**How it works:**
1. Component is not in initial bundle
2. When component is rendered, React requests it
3. Fallback UI displays while loading
4. Component renders once loaded

---

#### 2. Route-Based Code Splitting

Split code by routes - most effective strategy:

```jsx
import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Static imports for critical components
import Header from './components/Header';
import Footer from './components/Footer';

// Lazy load route components
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Profile = lazy(() => import('./pages/Profile'));

// Loading component
const LoadingSpinner = () => (
  <div className="loading">
    <div className="spinner"></div>
    <p>Loading...</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Header />
      
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Suspense>
      
      <Footer />
    </BrowserRouter>
  );
}

export default App;
```

---

#### 3. Component-Based Code Splitting

Split large components that aren't always needed:

```jsx
import React, { lazy, Suspense, useState } from 'react';

// Lazy load heavy components
const VideoPlayer = lazy(() => import('./VideoPlayer'));
const Chart = lazy(() => import('./Chart'));
const Map = lazy(() => import('./Map'));

function Dashboard() {
  const [showVideo, setShowVideo] = useState(false);
  const [showChart, setShowChart] = useState(false);

  return (
    <div>
      <h1>Dashboard</h1>
      
      {/* Load video player only when user clicks */}
      <button onClick={() => setShowVideo(true)}>
        Show Video
      </button>
      
      {showVideo && (
        <Suspense fallback={<div>Loading video player...</div>}>
          <VideoPlayer url="/video.mp4" />
        </Suspense>
      )}
      
      {/* Load chart on demand */}
      <button onClick={() => setShowChart(true)}>
        Show Chart
      </button>
      
      {showChart && (
        <Suspense fallback={<div>Loading chart...</div>}>
          <Chart data={[1, 2, 3, 4, 5]} />
        </Suspense>
      )}
    </div>
  );
}
```

---

#### 4. Multiple Suspense Boundaries

Use multiple Suspense components for better UX:

```jsx
import React, { lazy, Suspense } from 'react';

const Sidebar = lazy(() => import('./Sidebar'));
const MainContent = lazy(() => import('./MainContent'));
const Comments = lazy(() => import('./Comments'));

function Page() {
  return (
    <div className="page">
      {/* Each section has its own loading state */}
      <Suspense fallback={<div>Loading sidebar...</div>}>
        <Sidebar />
      </Suspense>
      
      <Suspense fallback={<div>Loading content...</div>}>
        <MainContent />
      </Suspense>
      
      <Suspense fallback={<div>Loading comments...</div>}>
        <Comments />
      </Suspense>
    </div>
  );
}
```

---

#### 5. Named Exports with Lazy Loading

Handle named exports (not default):

```jsx
// Component.js
export const Button = () => <button>Click me</button>;
export const Input = () => <input />;

// App.js
import React, { lazy, Suspense } from 'react';

// ❌ This won't work
// const Button = lazy(() => import('./Component').Button);

// ✅ Correct way - re-export as default
const Button = lazy(() => 
  import('./Component').then(module => ({ default: module.Button }))
);

const Input = lazy(() =>
  import('./Component').then(module => ({ default: module.Input }))
);

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Button />
      <Input />
    </Suspense>
  );
}
```

---

#### 6. Preloading Components

Preload components before they're needed:

```jsx
import React, { lazy, Suspense, useState, useEffect } from 'react';

const HeavyComponent = lazy(() => import('./HeavyComponent'));

// Preload function
const preloadComponent = () => {
  const component = import('./HeavyComponent');
  return component;
};

function App() {
  const [show, setShow] = useState(false);

  // Preload on mouse hover
  const handleMouseEnter = () => {
    preloadComponent();
  };

  // Or preload after initial render
  useEffect(() => {
    // Preload after 2 seconds
    const timer = setTimeout(() => {
      preloadComponent();
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <button 
        onClick={() => setShow(true)}
        onMouseEnter={handleMouseEnter}
      >
        Show Component
      </button>
      
      {show && (
        <Suspense fallback={<div>Loading...</div>}>
          <HeavyComponent />
        </Suspense>
      )}
    </div>
  );
}
```

---

#### 7. Error Handling with Lazy Loading

Combine with Error Boundaries:

```jsx
import React, { lazy, Suspense, Component } from 'react';

// Error Boundary
class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Lazy loading error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Failed to load component</h2>
          <button onClick={() => window.location.reload()}>
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const LazyComponent = lazy(() => import('./LazyComponent'));

function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<div>Loading...</div>}>
        <LazyComponent />
      </Suspense>
    </ErrorBoundary>
  );
}
```

---

#### 8. Choosing a Lazy Component at Runtime

Declare every `lazy()` component once, at module level, and pick one at render time. Calling `lazy()` inside a component or event handler creates a new component type on every call, which resets state and reloads the chunk. A fully dynamic path such as `import(\`./components/${name}\`)` also makes the bundler include every matching file, so prefer an explicit map:

```jsx
import React, { lazy, Suspense, useState } from 'react';

const screens = {
  Dashboard: lazy(() => import('./components/Dashboard')),
  Profile: lazy(() => import('./components/Profile')),
  Settings: lazy(() => import('./components/Settings')),
};

function DynamicComponentLoader() {
  const [name, setName] = useState('');
  const Screen = screens[name];

  return (
    <div>
      <select value={name} onChange={(e) => setName(e.target.value)}>
        <option value="">Select Component</option>
        {Object.keys(screens).map((key) => (
          <option key={key} value={key}>{key}</option>
        ))}
      </select>

      {Screen && (
        <Suspense fallback={<div>Loading...</div>}>
          <Screen />
        </Suspense>
      )}
    </div>
  );
}
```

---

#### 9. Library Code Splitting

Split large libraries:

```jsx
import React, { lazy, Suspense, useState } from 'react';

// Don't import heavy, rarely used libraries at the top
// import { jsPDF } from 'jspdf'; // ❌ Large library loaded upfront

function DateFormatter() {
  const [formattedDate, setFormattedDate] = useState('');

  const formatDate = async () => {
    // ✅ Load the library only when the user needs it
    const { format } = await import('date-fns');
    setFormattedDate(format(new Date(), 'MMMM do yyyy'));
  };

  return (
    <div>
      <button onClick={formatDate}>Format Date</button>
      {formattedDate && <p>{formattedDate}</p>}
    </div>
  );
}

// Or with lazy loading
const DatePicker = lazy(() => 
  import('react-datepicker').then(module => ({
    default: module.default
  }))
);
```

---

#### 10. Webpack Magic Comments

Control how chunks are loaded (these comments are a webpack feature. Vite and Rollup ignore them, and Vite handles preloading with `<link rel="modulepreload">` automatically):

```jsx
import React, { lazy, Suspense } from 'react';

// Name the chunk
const Dashboard = lazy(() => 
  import(/* webpackChunkName: "dashboard" */ './Dashboard')
);

// Prefetch - load during idle time
const Profile = lazy(() => 
  import(/* webpackPrefetch: true */ './Profile')
);

// Preload - load in parallel with parent
const Settings = lazy(() => 
  import(/* webpackPreload: true */ './Settings')
);

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Dashboard />
    </Suspense>
  );
}
```

---

#### Best Practices

1. **Route-Based Splitting First**
   - Split by routes before components
   - Biggest impact on initial load time

2. **Use Multiple Suspense Boundaries**
   - Better loading experience
   - Isolated loading states

3. **Meaningful Fallbacks**
   - Show skeleton screens
   - Match the component's layout

4. **Error Boundaries**
   - Always wrap lazy components
   - Handle loading failures gracefully

5. **Preload Critical Components**
   - Preload on hover/interaction
   - Improve perceived performance

6. **Avoid Over-Splitting**
   - Too many small chunks = many HTTP requests
   - Balance chunk size and quantity

7. **Monitor Bundle Size**
   - Use webpack-bundle-analyzer
   - Track chunk sizes over time

---

#### Common Patterns

**Loading Skeleton:**

```jsx
const Skeleton = () => (
  <div className="skeleton">
    <div className="skeleton-header" />
    <div className="skeleton-content" />
    <div className="skeleton-footer" />
  </div>
);

function App() {
  return (
    <Suspense fallback={<Skeleton />}>
      <LazyComponent />
    </Suspense>
  );
}
```

**Retry Mechanism:**

```jsx
function lazyWithRetry(componentImport) {
  return new Promise((resolve, reject) => {
    const hasRefreshed = JSON.parse(
      window.sessionStorage.getItem('retry-lazy-refreshed') || 'false'
    );

    componentImport()
      .then(component => {
        window.sessionStorage.setItem('retry-lazy-refreshed', 'false');
        resolve(component);
      })
      .catch(error => {
        if (!hasRefreshed) {
          window.sessionStorage.setItem('retry-lazy-refreshed', 'true');
          return window.location.reload();
        }
        reject(error);
      });
  });
}

const LazyComponent = lazy(() => lazyWithRetry(() => import('./Component')));
```

---

#### Measuring Impact

Measure with a bundle analyzer (`vite-bundle-visualizer`, `webpack-bundle-analyzer`) and Lighthouse, and compare the initial JavaScript size and LCP before and after. The numbers below are only illustrative:

```
Before code splitting: initial bundle 2.5 MB
After code splitting:  initial bundle 300 KB, plus ~200 KB route chunks loaded on demand
```

Note: with a framework such as Next.js or React Router (framework mode), route-level code splitting is automatic.

**Key Takeaways:**

- ✅ Use `React.lazy()` for component code splitting
- ✅ Always wrap lazy components with `Suspense`
- ✅ Split by routes first, then by components
- ✅ Use multiple Suspense boundaries for better UX
- ✅ Combine with Error Boundaries for error handling
- ✅ Preload components when user intent is clear
- ✅ Monitor and analyze your bundle sizes

### 34. What is Error Boundary?

Error boundaries catch JavaScript errors in child components and display fallback UI.

```jsx
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    console.log('Error:', error, errorInfo);
  }
  
  render() {
    if (this.state.hasError) {
      return <h1>Something went wrong.</h1>;
    }
    
    return this.props.children;
  }
}

// Usage
function App() {
  return (
    <ErrorBoundary>
      <MyComponent />
    </ErrorBoundary>
  );
}
```

**What error boundaries catch:** errors thrown while rendering, in lifecycle methods and in constructors of the tree below them.

**What they do not catch:** errors in event handlers (use `try/catch`), asynchronous code such as `setTimeout` or promises, server-side rendering errors, and errors thrown by the boundary itself.

Error boundaries must be class components (using `getDerivedStateFromError` and `componentDidCatch`). To avoid writing the class, use the `react-error-boundary` package, which provides `<ErrorBoundary fallbackRender={...}>` and a reset mechanism. React 19 adds `onCaughtError` and `onUncaughtError` options to `createRoot` for central error reporting.

### 35. What is the difference between React Router's Link and anchor tag?

- **`<Link>`**: Prevents full page reload, uses client-side routing
- **`<a>`**: Causes full page reload, server request

Use `<a>` for external links. `<NavLink>` is a `<Link>` that knows whether it is the active route. In React Router v7 import from `react-router` (the `react-router-dom` package re-exports the same API).

```jsx
import { Link } from 'react-router-dom';

// React Router Link (preferred)
<Link to="/about">About</Link>

// Anchor tag (causes reload)
<a href="/about">About</a>
```

### 36. What are Portals in React?

Portals render children into a DOM node outside the parent component hierarchy.

```jsx
import { createPortal } from 'react-dom';

function Modal({ children }) {
  return createPortal(
    <div className="modal">
      {children}
    </div>,
    document.getElementById('modal-root')
  );
}
```

### 37. What is the difference between createElement and cloneElement?

**createElement:** Creates a new React element

```jsx
React.createElement('div', { className: 'container' }, 'Hello');
```

**cloneElement:** Clones an existing element and adds/overrides props

```jsx
const element = <button>Click</button>;
const cloned = React.cloneElement(element, { onClick: handleClick });
```

`cloneElement` is a legacy API (it is listed as "uncommon" in the React docs). It makes data flow hard to trace and breaks when the child is not a direct element. Prefer passing props explicitly, render props, or Context.

### 38. What are some React performance optimization techniques?

- Use `React.memo` for component memoization
- Use `useMemo` for expensive calculations
- Use `useCallback` for function memoization
- Lazy load components with `React.lazy`
- Use virtualization for long lists (react-window, react-virtualized)
- Use proper key props in lists
- Code splitting (route-based first)
- Colocate state, and pass expensive subtrees as `children`, so state changes do not re-render them
- Derive values during render instead of duplicating them in state and effects
- Use `useTransition` / `useDeferredValue` for expensive updates caused by typing or filtering
- Debounce or throttle expensive handlers, and cancel stale requests
- Use a production build
- Optimize images and assets (modern formats, `loading="lazy"`, explicit width and height)
- Enable the React Compiler where supported, and remove memoization that it makes redundant
- Profile with React DevTools Profiler before optimizing. Inline functions in render are rarely a real bottleneck, and they only matter when they defeat `React.memo` on an expensive child

### 39. What is the difference between componentWillMount and componentDidMount?

- **componentWillMount** (legacy, renamed `UNSAFE_componentWillMount`): Called before mounting. It is unsafe with concurrent rendering because it can be called more than once or without a commit, and it also runs on the server. Use the constructor or `componentDidMount` instead.
- **componentDidMount**: Called once after the component is mounted to the DOM, ideal for API calls, subscriptions and DOM measurement. In function components the equivalent is `useEffect(() => {...}, [])`.

### 40. What is reconciliation in React?

Reconciliation is the process React uses to compare the element tree from the previous render with the new one and work out the minimal set of changes to apply to the DOM. It relies on two heuristics:

1. Elements of different types produce different trees. When the type changes (`<div>` to `<span>`, or `A` to `B`), React unmounts the old subtree, discarding its state, and mounts a new one.
2. Keys identify which children in a list stay the same between renders.

The same element type at the same position keeps its state and only updates changed props. Defining a component inside another component creates a new type on each render, so the inner component remounts every time. Always define components at module level.

### 41. What are Synthetic Events in React?

Synthetic Events are React's cross-browser wrapper around native browser events, providing consistent API across browsers.

```jsx
function handleClick(e) {
  e.preventDefault(); // Synthetic event
  console.log(e.type); // Works consistently across browsers
  console.log(e.nativeEvent); // The underlying browser event
}
```

**Notes:**

- React uses event delegation and, since React 17, attaches listeners to the root container instead of `document`.
- Event pooling was removed in React 17, so you can read `e` asynchronously without `e.persist()`.
- `onFocus` and `onBlur` use the bubbling `focusin` and `focusout` events. `onScroll` does not bubble.
- `e.stopPropagation()` stops propagation within React's tree, and calling it does not stop other native listeners attached on `document`.

### 42. What is StrictMode in React?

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

### 43. What are the design patterns used in React?

React uses several design patterns to build maintainable and reusable applications.

**1. Container/Presentational Components:**

**Definition:** Separates components into two categories:
- **Presentational Components**: Pure UI components that receive data via props and render it. They don't know where data comes from or how to change it.
- **Container Components**: Components that handle data fetching, state management, and business logic, then pass data to presentational components.

**Benefits:** Better separation of concerns, easier testing, and improved reusability.
```jsx
// Presentational Component (UI only)
function UserList({ users, onUserClick }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id} onClick={() => onUserClick(user.id)}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}

// Container Component (Logic + Data)
function UserListContainer() {
  const [users, setUsers] = useState([]);
  
  useEffect(() => {
    fetch('/api/users').then(res => res.json()).then(setUsers);
  }, []);
  
  const handleUserClick = (id) => {
    console.log('User clicked:', id);
  };
  
  return <UserList users={users} onUserClick={handleUserClick} />;
}
```

**2. Higher-Order Components (HOC):**

**Definition:** A function that takes a component and returns a new enhanced component with additional props or functionality. HOCs allow you to reuse component logic across different components without modifying the original component.

**Benefits:** Code reuse, cross-cutting concerns (auth, logging, data fetching), and separation of logic from UI.
```jsx
// HOC adds functionality
function withLoading(Component) {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) return <div>Loading...</div>;
    return <Component {...props} />;
  };
}

const UserListWithLoading = withLoading(UserList);
```

**3. Render Props Pattern:**

**Definition:** A pattern where a component receives a function as a prop (typically called "render" or "children") that returns React elements. This function receives state/data from the component and uses it to render the UI. The component shares its internal state and logic through this function prop.

**Benefits:** Flexible component composition, shared state/logic, and avoids prop drilling.
```jsx
// Component that shares logic via render prop
function MouseTracker({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  return render(position);
}

// Usage
<MouseTracker render={({ x, y }) => (
  <p>Mouse position: {x}, {y}</p>
)} />
```

**4. Compound Components:**

**Definition:** A pattern where multiple components work together as a cohesive unit. These components share implicit state and communicate with each other, but the user can compose them flexibly. They're typically used for complex UI components like tabs, modals, or dropdowns.

**Benefits:** Flexible API, better encapsulation, and intuitive component structure.
```jsx
// The parent shares its state with the sub-components through Context
const TabsContext = createContext(null);

function Tabs({ defaultTab = 0, children }) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const value = useMemo(() => ({ activeTab, setActiveTab }), [activeTab]);
  return <TabsContext.Provider value={value}>{children}</TabsContext.Provider>;
}

function Tab({ id, children }) {
  const { activeTab, setActiveTab } = useContext(TabsContext);
  return (
    <button
      role="tab"
      aria-selected={activeTab === id}
      onClick={() => setActiveTab(id)}
    >
      {children}
    </button>
  );
}

function TabPanel({ id, children }) {
  const { activeTab } = useContext(TabsContext);
  return activeTab === id ? <div role="tabpanel">{children}</div> : null;
}

// Optional: attach as static members for a clean API (Tabs.Tab, Tabs.Panel)
Tabs.Tab = Tab;
Tabs.Panel = TabPanel;

// Usage: the consumer controls the layout and no props are threaded manually
<Tabs>
  <div role="tablist">
    <Tabs.Tab id={0}>Profile</Tabs.Tab>
    <Tabs.Tab id={1}>Settings</Tabs.Tab>
  </div>
  <Tabs.Panel id={0}>Profile content</Tabs.Panel>
  <Tabs.Panel id={1}>Settings content</Tabs.Panel>
</Tabs>
```

**5. Provider Pattern (Context API):**

**Definition:** A pattern that uses React's Context API to share data across multiple components in the component tree without prop drilling. A Provider component wraps the tree and supplies data to all descendant components through Context.

**Benefits:** Avoids prop drilling, global state management, and cleaner component APIs.
```jsx
// Create context
const ThemeContext = createContext();

// Provider component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Consumer hook
function useTheme() {
  return useContext(ThemeContext);
}
```

**6. Custom Hooks Pattern:**

**Definition:** Custom hooks are JavaScript functions that start with "use" and can call other hooks. They encapsulate reusable stateful logic and can be shared across multiple components. Custom hooks allow you to extract component logic into reusable functions.

**Benefits:** Logic reuse, cleaner components, and separation of concerns.
```jsx
// Reusable logic as custom hook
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

**7. Component Composition:**

**Definition:** A pattern where you build complex UIs by combining smaller, simpler components together. Instead of creating monolithic components, you compose them by passing components as props or children, allowing flexible and reusable component structures.

**Benefits:** Reusability, flexibility, easier maintenance, and better code organization.
```jsx
// Compose components together
function Page({ header, sidebar, content, footer }) {
  return (
    <div>
      {header}
      <div className="layout">
        {sidebar}
        {content}
      </div>
      {footer}
    </div>
  );
}

// Usage
<Page
  header={<Header />}
  sidebar={<Sidebar />}
  content={<MainContent />}
  footer={<Footer />}
/>
```

**8. Controlled vs Uncontrolled Components:**

**Definition:** Two approaches for handling form inputs in React:
- **Controlled Components**: React controls the form data via state. The component's value is controlled by React state, and changes are handled through event handlers.
- **Uncontrolled Components**: The DOM itself manages the form data. React uses refs to access form values directly from the DOM.

**Benefits:** Controlled components provide more control and validation, while uncontrolled components are simpler for basic use cases.
```jsx
// Controlled - React manages state
function ControlledInput() {
  const [value, setValue] = useState('');
  return <input value={value} onChange={(e) => setValue(e.target.value)} />;
}

// Uncontrolled - DOM manages state
function UncontrolledInput() {
  const inputRef = useRef();
  return <input ref={inputRef} defaultValue="initial" />;
}
```

**Key Takeaways:**
- **Container/Presentational**: Separates logic from UI
- **HOC**: Enhances components with additional functionality
- **Render Props**: Shares code via prop function
- **Compound Components**: Components that work together
- **Provider**: Shares data via Context API
- **Custom Hooks**: Reusable stateful logic
- **Composition**: Build complex UIs from simple components

### 44. How do you display 5 divs in a row without using flex, margin, or padding?

There are several ways to display multiple divs in a row without using flexbox, margin, or padding.

**Solution 1: Using `display: inline-block` with `font-size: 0`**

```jsx
function InlineBlockExample() {
  const containerStyle = {
    fontSize: 0,  // Removes whitespace between inline-block elements
    width: '100%'
  };
  
  const divStyle = {
    display: 'inline-block',
    width: '20%',
    backgroundColor: '#e3f2fd',
    border: '1px solid #2196f3',
    height: '100px',
    fontSize: '16px',  // Restore font size for content
    verticalAlign: 'top',
    textAlign: 'center',
    lineHeight: '100px',
    boxSizing: 'border-box'
  };
  
  return (
    <div style={containerStyle}>
      <div style={divStyle}>Div 1</div>
      <div style={divStyle}>Div 2</div>
      <div style={divStyle}>Div 3</div>
      <div style={divStyle}>Div 4</div>
      <div style={divStyle}>Div 5</div>
    </div>
  );
}
```

**Key Points:**
- `fontSize: 0` on parent removes whitespace between inline-block elements
- Each div gets `width: 20%` (5 divs = 100%)
- `verticalAlign: 'top'` aligns divs at the top
- Restore `fontSize` on child divs if they contain text

**Solution 2: Using CSS Grid**

```jsx
function GridExample() {
  const containerStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',  // 5 equal columns
    width: '100%'
  };
  
  const divStyle = {
    backgroundColor: '#f3e5f5',
    border: '1px solid #9c27b0',
    height: '100px',
    textAlign: 'center',
    lineHeight: '100px',
    boxSizing: 'border-box'
  };
  
  return (
    <div style={containerStyle}>
      <div style={divStyle}>Div 1</div>
      <div style={divStyle}>Div 2</div>
      <div style={divStyle}>Div 3</div>
      <div style={divStyle}>Div 4</div>
      <div style={divStyle}>Div 5</div>
    </div>
  );
}
```

**Key Points:**
- `gridTemplateColumns: 'repeat(5, 1fr)'` creates 5 equal columns
- No whitespace issues
- Modern and clean approach
- No need for `font-size: 0` trick

**Alternative: Using Float (Less Common)**

```jsx
function FloatExample() {
  const containerStyle = {
    overflow: 'hidden'  // Clear float
  };
  
  const divStyle = {
    float: 'left',
    width: '20%',
    backgroundColor: '#fff3e0',
    border: '1px solid #ff9800',
    height: '100px',
    textAlign: 'center',
    lineHeight: '100px',
    boxSizing: 'border-box'
  };
  
  return (
    <div style={containerStyle}>
      <div style={divStyle}>Div 1</div>
      <div style={divStyle}>Div 2</div>
      <div style={divStyle}>Div 3</div>
      <div style={divStyle}>Div 4</div>
      <div style={divStyle}>Div 5</div>
    </div>
  );
}
```

**Why these approaches work:**
- **Inline-block**: Elements flow horizontally, `font-size: 0` removes whitespace
- **Grid**: Modern layout system that creates columns automatically
- **Float**: Older technique, requires clearing with `overflow: hidden`

**Recommendation:** Use CSS Grid (Solution 2) for modern browsers, or inline-block (Solution 1) for broader compatibility.

### 45. How do you build a To-Do List application and optimize re-renders?

Building an optimized To-Do List requires understanding React's rendering behavior and applying optimization techniques to prevent unnecessary re-renders.

**Key Optimization Techniques:**

**1. React.memo for Component Memoization:**
```jsx
// Memoized TodoItem - only re-renders when props change
const TodoItem = memo(({ todo, onToggle, onDelete }) => {
  return (
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span>{todo.text}</span>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  );
});
```

**2. useCallback for Function Memoization:**
```jsx
function TodoList() {
  const [todos, setTodos] = useState([]);
  
  // Memoized callbacks - same reference across renders
  const handleToggle = useCallback((id) => {
    setTodos(prevTodos =>
      prevTodos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []); // Empty deps - function never changes
  
  const handleDelete = useCallback((id) => {
    setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
  }, []);
  
  return (
    <ul>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={handleToggle}
          onDelete={handleDelete}
        />
      ))}
    </ul>
  );
}
```

**3. useMemo for Expensive Calculations:**
```jsx
function TodoList() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  
  // Memoized filtered todos - only recalculates when dependencies change
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active':
        return todos.filter(todo => !todo.completed);
      case 'completed':
        return todos.filter(todo => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);
  
  // Memoized statistics
  const stats = useMemo(() => ({
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  }), [todos]);
  
  return (
    <div>
      <p>Total: {stats.total}, Active: {stats.active}, Completed: {stats.completed}</p>
      {filteredTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
```

**Complete Optimized Example:**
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
  
  const handleAdd = useCallback((text) => {
    setTodos(prev => [...prev, {
      id: Date.now(),
      text,
      completed: false
    }]);
  }, []);
  
  const handleToggle = useCallback((id) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }, []);
  
  const handleDelete = useCallback((id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);
  
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case 'active': return todos.filter(t => !t.completed);
      case 'completed': return todos.filter(t => t.completed);
      default: return todos;
    }
  }, [todos, filter]);
  
  return (
    <div>
      <TodoForm onAdd={handleAdd} />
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

**Optimization Benefits:**
- **React.memo**: Prevents TodoItem from re-rendering when other todos change
- **useCallback**: Stable function references prevent unnecessary re-renders
- **useMemo**: Expensive calculations (filtering, stats) only run when needed
- **Stable keys**: Using `todo.id` helps React efficiently track changes
- **Functional updates**: `prev => ...` ensures working with latest state

**Performance Impact:**
- Without optimization: All items re-render when any todo changes
- With optimization: Only changed items re-render
- Significant improvement with large lists (100+ todos)

### 46. How do you implement offline browsing in React?

**Answer:** Offline browsing in React is achieved through **Progressive Web Apps (PWA)** using **Service Workers** and caching strategies. This allows your app to work without an internet connection by storing resources locally and serving them when the network is unavailable.

**How It Works:**

1. **Service Worker**: A JavaScript file that runs in the background, separate from your web page. It acts as a proxy between your app and the network, intercepting requests and serving cached responses when offline.

2. **Caching**: Resources (HTML, CSS, JS, images, API responses) are stored in the browser's Cache API. The service worker decides when to use cached data vs. fetching from the network.

3. **Manifest File**: Defines your app as installable and provides metadata for "Add to Home Screen" functionality.

**Key Concepts:**

- **Service Workers** run on a separate thread and can work even when the page is closed
- **Cache API** provides persistent storage that survives page refreshes
- **Event-driven**: Service workers respond to install, activate, and fetch events
- **Lifecycle**: Install → Activate → Fetch (intercepting network requests)

#### 1. Service Worker Setup

**Create `public/sw.js`:**

```javascript
const CACHE_NAME = 'my-app-v1';
const urlsToCache = ['/', '/static/css/main.css', '/static/js/main.js'];

// Install: Cache resources when service worker is first installed
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
});

// Fetch: Intercept network requests, serve from cache if offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => 
      response || fetch(event.request)
    )
  );
});

// Activate: Clean up old caches when new service worker activates
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.map((name) => 
        name !== CACHE_NAME && caches.delete(name)
      ))
    )
  );
});
```

**Explanation:**
- **Install event**: Runs once when the service worker is first registered. Caches critical resources immediately.
- **Fetch event**: Intercepts every network request. Checks cache first, falls back to network if not found.
- **Activate event**: Runs when a new service worker takes control. Deletes old caches to free up space.

#### 2. Register Service Worker

**In `src/index.js`:**

```jsx
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((reg) => console.log('SW registered'))
      .catch((err) => console.log('SW registration failed', err));
  });
}
```

**Explanation:** Service workers must be registered from the main thread. We wait for the page to load to avoid blocking initial rendering. The registration is asynchronous and returns a promise.

#### 3. Web App Manifest

**Create `public/manifest.json`:**

```json
{
  "short_name": "My App",
  "name": "My React App",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#000000",
  "background_color": "#ffffff",
  "icons": [
    { "src": "logo192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "logo512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

**Add to `public/index.html`:**

```html
<link rel="manifest" href="%PUBLIC_URL%/manifest.json" />
<meta name="theme-color" content="#000000" />
```

**Explanation:** The manifest makes your app installable. It defines how the app appears when added to the home screen, what icon to use, and the start URL. The theme-color meta tag sets the browser UI color.

#### 4. Offline Detection Hook

```jsx
function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}
```

**Explanation:** `navigator.onLine` gives the initial status, but it's not always reliable. The `online` and `offline` events fire when the browser detects network changes. This hook provides a reactive way to track connectivity in your components.

#### 5. Caching Strategies

**Cache First (for static assets):**
- Check cache first, use if found
- Only fetch from network if not in cache
- Best for: Images, fonts, CSS, JS files that rarely change

**Network First (for API calls):**
- Try network first, fall back to cache if offline
- Updates cache with fresh data when online
- Best for: API responses, dynamic content that changes frequently

**Example:**

```javascript
// Cache First for images
self.addEventListener('fetch', (event) => {
  if (event.request.destination === 'image') {
    event.respondWith(
      caches.match(event.request).then((cached) =>
        cached || fetch(event.request).then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return response;
        })
      )
    );
  }
});
```

**Explanation:** For images, we prioritize cache (faster) but still fetch and cache new images for future use. This provides instant loading for previously viewed images while keeping the cache updated.

#### 6. Using Workbox (Recommended)

**Workbox** is a library that simplifies service worker implementation with pre-built strategies.

**Install:**
```bash
npm install workbox-webpack-plugin --save-dev
```

**Configure:**
```javascript
// webpack.config.js
const WorkboxPlugin = require('workbox-webpack-plugin');

module.exports = {
  plugins: [
    new WorkboxPlugin.GenerateSW({
      clientsClaim: true,
      skipWaiting: true,
      runtimeCaching: [{
        urlPattern: /^https:\/\/api\./,
        handler: 'NetworkFirst',
        options: { cacheName: 'api-cache', expiration: { maxEntries: 50 } }
      }]
    })
  ]
};
```

**Explanation:** Workbox generates a service worker automatically with best practices. `clientsClaim` makes the new service worker take control immediately. `skipWaiting` activates it without waiting for all tabs to close. Runtime caching defines how different URL patterns should be cached.

**Key Points:**

- ✅ **Service Workers** run in the background and intercept network requests
- ✅ **Cache API** stores resources locally for offline access
- ✅ **Cache First** for static assets (images, CSS, JS) - prioritize speed
- ✅ **Network First** for dynamic content (APIs) - prioritize freshness
- ✅ **Manifest.json** enables "Add to Home Screen" functionality
- ✅ **Workbox** simplifies implementation with pre-built strategies
- ✅ Test in Chrome DevTools → Application → Service Workers → Offline checkbox

**Best Practices:**

1. **Cache critical resources** on install for instant offline access
2. **Use appropriate strategies** - Cache First for assets, Network First for APIs
3. **Version your caches** - Update CACHE_NAME when app updates to clear old caches
4. **Show offline indicator** - Inform users when they're offline
5. **Sync when online** - Queue actions while offline, sync when connection returns
6. **Limit cache size** - Set maxEntries and maxAgeSeconds to prevent unlimited growth
7. **Handle errors gracefully** - Provide fallback UI when cache and network both fail

### 47. What are some best practices in React?

- Use functional components and hooks
- Keep components small and focused
- Use meaningful component names
- Avoid prop drilling (use Context or state management)
- Handle errors with Error Boundaries
- Use TypeScript for type safety
- Write reusable custom hooks
- Optimize performance with memoization
- Use proper key props
- Keep business logic separate from UI
- Write tests for components
- Use ESLint and Prettier
- Follow consistent folder structure
- Document complex components

### 48. What is Vite? What is Webpack? What is the difference?

**Answer:**

#### Vite

Vite is a modern, fast build tool created by Evan You (Vue.js creator). It's designed for speed and better developer experience.

**How it works:**
- Uses **native ES modules** in the browser during development
- No bundling needed in dev mode — serves files directly
- Only transforms files on-demand when browser requests them
- Uses **esbuild** (extremely fast, written in Go) for pre-bundling dependencies
- Uses **Rollup** for production builds

**Key benefits:**
- ⚡ Instant server start (< 1 second)
- ⚡ Near-instant Hot Module Replacement (HMR)
- Minimal configuration required
- Built-in TypeScript, JSX, CSS support

#### Webpack

Webpack is a powerful, mature module bundler that has been the industry standard for years. It bundles JavaScript, CSS, images, and assets into optimized output files.

**How it works:**
- Analyzes entire dependency graph at startup
- Bundles everything before serving
- Uses **loaders** to transform files (Babel, CSS, images)
- Uses **plugins** for additional functionality (minification, optimization)

**Key benefits:**
- Highly configurable and extensible
- Massive plugin ecosystem
- Code splitting and lazy loading
- Works with virtually any asset type
- Better legacy browser support

#### Key Differences

| Feature | Vite | Webpack |
|---------|------|---------|
| **Dev Server Startup** | Instant (no bundling) | Slow (bundles first) |
| **HMR Speed** | Usually stays fast as the app grows | Grows with the size of the module graph |
| **Configuration** | Minimal | Complex |
| **Dev Mode** | Native ES modules | Full bundling |
| **Production Build** | Rollup | Webpack |
| **Learning Curve** | Easy | Steep |
| **Maturity** | Newer (2020) | Established (2012) |
| **Ecosystem** | Growing | Massive |

#### Why Vite is Faster in Development

1. **No bundling on startup** — Serves source files directly via native ES modules
2. **On-demand compilation** — Only transforms files when browser requests them
3. **Pre-bundling with esbuild** — Pre-bundles `node_modules` using esbuild (10-100x faster than JavaScript-based tools)

Exact timings depend on the project, but Vite's dev server start typically stays in the range of a second or so for a large app because it does not bundle first, while a webpack dev build grows with the size of the app.

Other tools worth knowing: **Turbopack** (Rust, the default in Next.js 16), **Rspack** (webpack-compatible, Rust) and **Rolldown** (Rust bundler designed as the future Rollup replacement for Vite).

#### When to Use Each

**Choose Vite when:**
- Starting a new React/Vue/Svelte project
- Developer experience and speed are priorities
- You want minimal configuration
- Building modern SPAs

**Choose Webpack when:**
- Working on legacy projects already using Webpack
- Need maximum configurability
- Require specific loaders/plugins not in Vite
- Need broader legacy browser support

#### Quick Setup Comparison

**Vite:**
```bash
npm create vite@latest my-app -- --template react
cd my-app && npm install && npm run dev  # Starts instantly
```

**Webpack:**
Webpack needs its own configuration (loaders, plugins, dev server), or a framework that ships it preconfigured. Create React App, which used Webpack, was deprecated by the React team in 2025 and is no longer recommended for new projects. React's docs now recommend a framework (Next.js, React Router, Expo) or a build tool such as Vite.

**Summary:**
- **Vite** = Fast, modern, simple — ideal for new projects
- **Webpack** = Powerful, mature, flexible — better for complex/legacy projects

Most new React projects today start with Vite for its speed and simplicity.

### 49. Build a Clock with Increment/Decrement Buttons for Hours and Minutes

**Scenario:** You are given a page with a clock. Implement the logic for buttons to increment and decrement the hours and minutes.

**Requirements:**
- Display hours and minutes (HH:MM format)
- Buttons to increment/decrement hours (+1/-1)
- Buttons to increment/decrement minutes (+1/-1)
- Hours should wrap: 23 → 0 (increment) and 0 → 23 (decrement)
- Minutes should wrap: 59 → 0 (increment) and 0 → 59 (decrement)

**Solution:**

```jsx
import { useState } from 'react';

function Clock() {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);

  const incrementHours = () => setHours((prev) => (prev + 1) % 24);
  const decrementHours = () => setHours((prev) => (prev - 1 + 24) % 24);
  
  const incrementMinutes = () => setMinutes((prev) => (prev + 1) % 60);
  const decrementMinutes = () => setMinutes((prev) => (prev - 1 + 60) % 60);

  // Format to always show 2 digits (e.g., 09:05)
  const formatTime = (value) => value.toString().padStart(2, '0');

  return (
    <div style={{ textAlign: 'center', fontFamily: 'monospace' }}>
      <h1 style={{ fontSize: '4rem' }}>
        {formatTime(hours)}:{formatTime(minutes)}
      </h1>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
        {/* Hours Controls */}
        <div>
          <p>Hours</p>
          <button onClick={incrementHours}>+</button>
          <button onClick={decrementHours}>-</button>
        </div>
        
        {/* Minutes Controls */}
        <div>
          <p>Minutes</p>
          <button onClick={incrementMinutes}>+</button>
          <button onClick={decrementMinutes}>-</button>
        </div>
      </div>
    </div>
  );
}

export default Clock;
```

**Key Concepts:**

1. **State Management:** Two separate `useState` hooks for hours and minutes
2. **Wrapping Logic:** 
   - `(prev + 1) % 24` — wraps 23 → 0 for hours
   - `(prev - 1 + 24) % 24` — wraps 0 → 23 (add 24 to handle negative modulo)
3. **Formatting:** `padStart(2, '0')` ensures two-digit display (e.g., "09" instead of "9")

**Alternative: With Minutes Affecting Hours**

If incrementing minutes past 59 should also increment hours:

```jsx
const incrementMinutes = () => {
  setMinutes((prev) => {
    if (prev === 59) {
      incrementHours();
      return 0;
    }
    return prev + 1;
  });
};

const decrementMinutes = () => {
  setMinutes((prev) => {
    if (prev === 0) {
      decrementHours();
      return 59;
    }
    return prev - 1;
  });
};
```

**Alternative: Initialize with Current Time**

```jsx
const now = new Date();
const [hours, setHours] = useState(now.getHours());
const [minutes, setMinutes] = useState(now.getMinutes());
```

### 50. Build a Dice Component

**Scenario:** Create a dice button that generates a random number from 1 to 6 when clicked.

**Solution:**

```jsx
import { useState } from 'react';

function Dice() {
  const [value, setValue] = useState(1);

  const rollDice = () => {
    const randomNumber = Math.floor(Math.random() * 6) + 1;
    setValue(randomNumber);
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <h1 style={{ fontSize: '5rem' }}>🎲 {value}</h1>
      <button onClick={rollDice} style={{ padding: '10px 20px', fontSize: '1.2rem' }}>
        Roll Dice
      </button>
    </div>
  );
}

export default Dice;
```

**Key Concept:**
- `Math.random()` returns a number from 0 (inclusive) to 1 (exclusive)
- `Math.random() * 6` gives 0 to 5.999...
- `Math.floor()` rounds down to 0, 1, 2, 3, 4, or 5
- Adding 1 gives final range: 1 to 6

**Formula:** `Math.floor(Math.random() * (max - min + 1)) + min`

---

## Additional Core Concepts

### 51. What does it mean for a component to be pure, and why does it matter?

A pure component returns the same JSX for the same props, state and context, and it does not change anything that existed before it rendered (no mutating props, module variables or the DOM during render). Side effects belong in event handlers or `useEffect`.

React relies on purity to render components more than once (StrictMode, concurrent rendering, discarding a render and restarting it), to skip work with memoization, and to let the React Compiler optimize safely.

```jsx
let count = 0;
function Bad() {
  count++;                  // mutates an external variable during render
  return <p>{count}</p>;
}
```

### 52. What is a stale closure in React, and how do you fix it?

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

### 53. Why does my `useEffect` run in an infinite loop?

Usually the effect updates state that is also a dependency, or a dependency is a new object or function on every render.

```jsx
// Loop: `options` is a new object on every render, so the effect re-runs forever
const options = { page: 1 };
useEffect(() => { fetchData(options).then(setData); }, [options]);
```

Fixes: depend on primitives (`page`) instead of the object, move static objects outside the component, memoize with `useMemo`/`useCallback`, or compute the value during render so no effect is required.

### 54. When should you not use `useEffect`?

The React docs call this "You might not need an effect". Avoid an effect when:

- **Deriving data from props or state.** Calculate it during render (and `useMemo` if it is expensive) instead of syncing it into state.
- **Responding to a user event.** Put the logic in the event handler, because you then know what the user did.
- **Resetting state when a prop changes.** Give the component a `key` for that prop.
- **Notifying a parent of a change.** Call the parent's callback in the same event handler that updates the state.
- **Subscribing to an external store.** Use `useSyncExternalStore`.

### 55. What is `useSyncExternalStore`?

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

### 56. What is `useId` and when do you use it?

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

### 57. What is the difference between `useEffect` and `useLayoutEffect`?

| `useEffect` | `useLayoutEffect` |
|-------------|-------------------|
| Runs after the browser paints | Runs after DOM updates but before the browser paints |
| Does not block painting | Blocks painting until it finishes |
| Default choice | Use when you must measure the DOM and re-render before the user sees the frame (tooltips positioning, preventing flicker) |
| Safe for server rendering | Warns on the server, because layout effects do not run there |

### 58. What is lifting state up?

When two components need the same changing data, move the state to their closest common parent and pass the value and a setter down as props. The parent becomes the single source of truth, so the children stay in sync. If this causes too much prop drilling, use composition (pass elements as `children`) or Context.

### 59. How do you test React components?

- Use **React Testing Library** with **Vitest** or **Jest**. It encourages testing what users see and do (query by role, label or text), not implementation details like state or component internals.
- Use **`user-event`** to simulate realistic interactions.
- Mock the network with **MSW** instead of mocking `fetch` in each test.
- Use **Playwright** or **Cypress** for end-to-end tests of full flows.
- Test custom hooks with `renderHook`.

```jsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

test('increments the counter', async () => {
  render(<Counter />);
  await userEvent.click(screen.getByRole('button', { name: /increment/i }));
  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});
```

### 60. How do you make a React application accessible?

- Use semantic HTML (`button`, `nav`, `main`, `label`) before reaching for ARIA.
- Make all interactive elements keyboard accessible and manage focus (for example, move focus into a modal and restore it when it closes).
- Provide labels for form controls (`htmlFor`/`id`, `useId`) and alt text for images.
- Announce dynamic changes with `aria-live` regions.
- Keep color contrast sufficient, and never rely on color alone.
- Lint with `eslint-plugin-jsx-a11y`, test with axe and Lighthouse, and test with a screen reader.

### 61. What is hydration, and what causes a hydration mismatch?

With server-side rendering, the server sends HTML and React then **hydrates** it in the browser, attaching event handlers to the existing DOM instead of re-creating it. A mismatch happens when the first client render produces different output than the server HTML.

Common causes: `Date.now()`, `Math.random()` or locale-specific formatting during render, reading `window` or `localStorage` in render, invalid HTML nesting, and browser extensions that modify the DOM.

Fixes: compute browser-only values in `useEffect` (or render them only after mount), use `useId` for IDs, and use `suppressHydrationWarning` only for known harmless differences such as timestamps.

---

## Modern React 19 and 19.2

### 62. What are Actions in React 19?

Actions are functions used for data mutations and submissions. In React 19, async functions passed to transitions or form submission APIs receive automatic pending-state, error, and form-reset handling.

```jsx
function UpdateName({ updateName }) {
  const [name, setName] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleUpdate = () => {
    startTransition(async () => {
      await updateName(name);
    });
  };

  return (
    <>
      <input value={name} onChange={(event) => setName(event.target.value)} />
      <button onClick={handleUpdate} disabled={isPending}>Update</button>
    </>
  );
}
```

An Action is a React convention for async work called inside a Transition. It does not replace server validation or authorization.

### 63. What is `useActionState` and what does it return?

`useActionState` combines action state, the action dispatcher, and pending state:

```jsx
import { useActionState } from 'react';

async function saveName(previousState, formData) {
  const name = formData.get('name');
  if (!name || name.length < 3) {
    return { error: 'Name must contain at least three characters' };
  }
  await saveToServer(name);
  return { error: null };
}

function NameForm() {
  const [state, submitAction, isPending] = useActionState(saveName, { error: null });

  return (
    <form action={submitAction}>
      <input name="name" />
      <button disabled={isPending}>{isPending ? 'Saving...' : 'Save'}</button>
      {state.error && <p>{state.error}</p>}
    </form>
  );
}
```

The action receives previous state first, followed by the dispatched payload or `FormData`.

### 64. What is `useOptimistic`?

`useOptimistic` temporarily renders the UI as if an update succeeded while the actual Action is pending:

```jsx
import { useOptimistic, startTransition } from 'react';

function LikeButton({ liked, toggleLike }) {
  const [optimisticLiked, setOptimisticLiked] = useOptimistic(liked);

  const handleClick = () => {
    startTransition(async () => {
      setOptimisticLiked(!optimisticLiked);
      await toggleLike(!optimisticLiked);
    });
  };

  return <button onClick={handleClick}>{optimisticLiked ? 'Unlike' : 'Like'}</button>;
}
```

React restores the optimistic state to the real value after the Action completes or fails. Call the setter inside a Transition or Action.

### 65. How do React 19 form Actions and `useFormStatus` work?

A function passed to a form's `action` prop receives `FormData` and runs inside a Transition:

```jsx
import { useFormStatus } from 'react-dom';

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending}>{pending ? 'Submitting...' : 'Submit'}</button>;
}

function SearchForm({ search }) {
  return (
    <form action={search}>
      <input name="query" />
      <SubmitButton />
    </form>
  );
}
```

Successful submissions reset uncontrolled fields automatically. Preserve submitted values with state, `defaultValue`, or `useActionState`; handle thrown errors with an Error Boundary.

### 66. What is the `use` API in React 19?

`use` reads a promise or Context value during render:

```jsx
import { Suspense, use } from 'react';

function Comments({ commentsPromise }) {
  const comments = use(commentsPromise);
  return comments.map((comment) => <p key={comment.id}>{comment.text}</p>);
}

function Page({ commentsPromise }) {
  return (
    <Suspense fallback={<p>Loading comments...</p>}>
      <Comments commentsPromise={commentsPromise} />
    </Suspense>
  );
}
```

Unlike hooks, `use` can appear conditionally. Promises passed to `use` must come from a Suspense-compatible cache or framework rather than being created inside the component render.

### 67. What React 19 changes affect refs, context, metadata, and resources?

- Function components can receive `ref` as a normal prop, so `forwardRef` is generally unnecessary for new code.
- A ref callback can return a cleanup function. Returning an arbitrary value from the callback must be avoided.
- `<Context value={...}>` can replace `<Context.Provider value={...}>`.
- React can hoist `<title>`, `<meta>`, and `<link>` tags rendered in components to the document head.
- React can manage stylesheet loading, async scripts, and resource preloading with APIs such as `preload`, `preconnect`, `preinit`, and `prefetchDNS`.
- React 19 improves hydration diffs and custom-element support.

```jsx
function MyInput({ ref, placeholder }) {
  return <input ref={ref} placeholder={placeholder} />;
}

<ThemeContext value="dark">
  <MyInput ref={inputRef} />
</ThemeContext>
```

### 68. What are Server Components and Server Actions?

Server Components render ahead of time in a server environment and do not ship their implementation JavaScript to the browser. Client Components add interactivity and may call Server Functions marked with `'use server'`.

```jsx
// actions.js
'use server';

export async function saveName(formData) {
  // Runs on the server through the framework integration.
  await saveToDatabase(formData.get('name'));
}
```

`'use server'` defines a Server Action; it is not a directive that marks all components as server components. Framework support matters: React provides the architecture and APIs, while Next.js and other supported frameworks handle routing and bundler integration.

### 69. What is `<Activity>` in React 19.2?

`<Activity>` hides and restores part of a UI while preserving state and DOM. Hidden children use `display: none`, their Effects are cleaned up, and updates are deferred. Visible children restore Effects and update normally.

```jsx
import { Activity, useState } from 'react';

function Tabs() {
  const [active, setActive] = useState('home');

  return (
    <>
      <button onClick={() => setActive('home')}>Home</button>
      <button onClick={() => setActive('posts')}>Posts</button>

      <Activity mode={active === 'home' ? 'visible' : 'hidden'}>
        <Home />
      </Activity>
      <Activity mode={active === 'posts' ? 'visible' : 'hidden'}>
        <Posts />
      </Activity>
    </>
  );
}
```

Use Activity for tab state and likely-next navigation targets, not as an unmount simulation for every DOM side effect. Components with media or iframe side effects may still need explicit Effect cleanup.

### 70. What is `useEffectEvent` in React 19.2?

`useEffectEvent` separates event-like logic that should read the latest props or state from Effect re-synchronization logic:

```jsx
import { useEffect, useEffectEvent } from 'react';

function ChatRoom({ roomId, muted }) {
  const onConnected = useEffectEvent(() => {
    if (!muted) showNotification(`Connected to ${roomId}`);
  });

  useEffect(() => {
    const connection = createConnection(roomId);
    connection.on('connected', onConnected);
    connection.connect();
    return () => connection.disconnect();
  }, [roomId]);
}
```

Effect Events always see the latest values but are not Effect dependencies. Use them for genuinely event-like callback logic; do not use them to hide missing dependencies.

### 71. What is the React Compiler and why is it important?

The React Compiler automatically analyzes components and memoizes appropriate values and JSX, reducing the need for manual `useMemo` and `useCallback` in many cases. The compiler is an optimization tool, not a reason to write impure components or ignore React rules.

- Existing code should remain valid in gradual adoption.
- Use state, props, and derived values explicitly and keep rendering logic pure.
- Measure profile results rather than assuming the compiler removes every optimization concern.
- React Hooks linting and compiler-enabled lint rules help identify invalid patterns.

React Compiler adoption requires compatible tooling and a supported React setup; verify versions used by the project before describing it as default in an interview answer.

---

## Conclusion

These questions cover React fundamentals through advanced concepts and should thoroughly prepare you for a React.js interview. The topics range from basic component structure and hooks to modern React 19 features, React 19.2 APIs, HOCs, design patterns, Server Components, and performance optimization techniques essential for building modern React applications.

## Core Web Vitals (Short Answer)

- **What:** User-centric metrics from Google measuring loading, interactivity, and visual stability.
- **Key metrics:**
  - **LCP (Largest Contentful Paint):** loading — good ≤ 2.5s, needs improvement 2.5–4s, poor > 4s.
  - **INP (Interaction to Next Paint):** responsiveness (replacement for FID) — lower is better; aim ≲200ms.
  - **CLS (Cumulative Layout Shift):** visual stability — good ≤ 0.1, needs improvement 0.1–0.25, poor > 0.25.
- **Why it matters:** Directly correlates with user experience and affects SEO and conversions.
- **How measured:** RUM (Chrome UX Report, web-vitals JS) and lab tools (Lighthouse, PageSpeed Insights, DevTools).
- **Common fixes:**
  - *LCP:* optimize server/critical resources, compress & preload large assets, lazy-load below-the-fold.
  - *INP:* break up long tasks, defer heavy JS, optimize event handlers, use web workers.
  - *CLS:* reserve image/iframe sizes, avoid inserting content above existing content, reserve ad slots.
- **Interview tip:** Define the three metrics, state thresholds, mention tools (`Lighthouse`, `web-vitals`), and give one concrete fix per metric.

## SSE Example

Simple Server-Sent Events example (Node + React):

- **Server**: See [node/sse-server/server.js](../node/sse-server/server.js) — minimal Express endpoint `GET /events` that streams a JSON payload every second.
- **React component**: See [react/examples/sse-demo.jsx](examples/sse-demo.jsx) — `SSEDemo` component that connects to an SSE endpoint using `EventSource` and renders incoming events.

Notes: This is an example only. To run the server, install `express` and `cors` and start `server.js`. In a real app, set the correct `url` prop for `SSEDemo` (for example `http://localhost:3000/events`).
