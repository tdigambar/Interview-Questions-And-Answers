# React.js Interview Questions and Answers

Core React interview questions with answers: components, JSX, props and state, rendering, the component lifecycle, Context, patterns, refs, Error Boundaries, forms, routing, testing and accessibility. Hooks, performance and React 19 have their own guides, listed below.

**Related:** [Hooks](hooks.md) · [Performance](performance.md) · [React 19](react-19.md) · [Microfrontends](microfrontends.md) · [React Query](../react-query/README.md) · [Redux](../redux/README.md) · [Next.js](../next/README.md) · [Web Performance](../web-performance/README.md)

## Guides

| Guide | What it covers | Questions |
|-------|----------------|-----------|
| [Core React](README.md) (this page) | Components, JSX, props and state, lifecycle, Context, patterns, refs, Error Boundaries, routing, testing, accessibility | 36 |
| [Hooks](hooks.md) | Rules of hooks, useState, useEffect, stale closures, useRef, memoization, useReducer, custom hooks, useSyncExternalStore, useId, transitions | 14 |
| [Performance](performance.md) | Reconciliation, keys, Fiber, batching, concurrent rendering, memo, re-render optimization, virtualization, StrictMode, profiling | 11 |
| [React 19](react-19.md) | Actions, useActionState, useOptimistic, use, ref as a prop, Activity, useEffectEvent, Server Components, React Compiler | 9 |
| [Microfrontends](microfrontends.md) | Turborepo and Module Federation setup with host and remote | 8 |
| [Web Performance and Frontend Tooling](../web-performance/README.md) | Core Web Vitals, loading, caching, code splitting, Vite vs Webpack, offline support | 22 |
| [Examples](examples/) | Runnable components: optimized to-do list, timer ([walkthrough](examples/timer.md)), Server-Sent Events demo | 3 |

## Table of Contents

- [Basics](#basics)
  - [1. What is React?](#1-what-is-react)
  - [2. What are the main features of React?](#2-what-are-the-main-features-of-react)
  - [3. What is JSX?](#3-what-is-jsx)
  - [4. What is the Virtual DOM and how does it improve performance?](#4-what-is-the-virtual-dom-and-how-does-it-improve-performance)
  - [5. What is the difference between functional and class components?](#5-what-is-the-difference-between-functional-and-class-components)
  - [6. What are Props in React?](#6-what-are-props-in-react)
  - [7. What is State in React?](#7-what-is-state-in-react)
  - [8. What is the difference between State and Props?](#8-what-is-the-difference-between-state-and-props)
  - [9. What are React Hooks?](#9-what-are-react-hooks)
  - [10. What does it mean for a component to be pure, and why does it matter?](#10-what-does-it-mean-for-a-component-to-be-pure-and-why-does-it-matter)
  - [11. What is conditional rendering in React?](#11-what-is-conditional-rendering-in-react)
  - [12. What are React Fragments?](#12-what-are-react-fragments)
  - [13. What is the component lifecycle in React, and how do componentWillMount and componentDidMount differ?](#13-what-is-the-component-lifecycle-in-react-and-how-do-componentwillmount-and-componentdidmount-differ)
  - [14. What are Synthetic Events in React?](#14-what-are-synthetic-events-in-react)
- [State, Data Flow and Forms](#state-data-flow-and-forms)
  - [15. What is the difference between controlled and uncontrolled components?](#15-what-is-the-difference-between-controlled-and-uncontrolled-components)
  - [16. What is prop drilling and how can you avoid it?](#16-what-is-prop-drilling-and-how-can-you-avoid-it)
  - [17. What is the Context API?](#17-what-is-the-context-api)
  - [18. How many ways can we share data across different components in React?](#18-how-many-ways-can-we-share-data-across-different-components-in-react)
- [Component Patterns and Refs](#component-patterns-and-refs)
  - [19. What are Higher-Order Components (HOC)?](#19-what-are-higher-order-components-hoc)
  - [20. What are the design patterns used in React?](#20-what-are-the-design-patterns-used-in-react)
  - [21. What is the difference between createElement and cloneElement?](#21-what-is-the-difference-between-createelement-and-cloneelement)
  - [22. What is forwardRef in React and how does it work?](#22-what-is-forwardref-in-react-and-how-does-it-work)
  - [23. What are Portals in React?](#23-what-are-portals-in-react)
  - [24. What is Error Boundary?](#24-what-is-error-boundary)
- [Routing](#routing)
  - [25. What is the difference between React Router's Link and anchor tag?](#25-what-is-the-difference-between-react-routers-link-and-anchor-tag)
  - [26. How to pass data when navigating with `useNavigate`?](#26-how-to-pass-data-when-navigating-with-usenavigate)
- [Quality and Best Practices](#quality-and-best-practices)
  - [27. What are some best practices in React?](#27-what-are-some-best-practices-in-react)
  - [28. How do you test React components?](#28-how-do-you-test-react-components)
  - [29. How do you make a React application accessible?](#29-how-do-you-make-a-react-application-accessible)
  - [30. What is hydration, and what causes a hydration mismatch?](#30-what-is-hydration-and-what-causes-a-hydration-mismatch)
- [Coding Exercises](#coding-exercises)
  - [31. Build a Clock with Increment/Decrement Buttons for Hours and Minutes](#31-build-a-clock-with-incrementdecrement-buttons-for-hours-and-minutes)
  - [32. Build a Dice Component](#32-build-a-dice-component)
  - [33. How do you consume Server-Sent Events (SSE) in React?](#33-how-do-you-consume-server-sent-events-sse-in-react)
- [Architecture and Tooling](#architecture-and-tooling)
  - [34. What are microfrontends, and when do you use them with React?](#34-what-are-microfrontends-and-when-do-you-use-them-with-react)
  - [35. What is Vite, and how does it differ from Webpack?](#35-what-is-vite-and-how-does-it-differ-from-webpack)
  - [36. How do you implement offline browsing in React?](#36-how-do-you-implement-offline-browsing-in-react)

## Basics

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
- Class components are still supported and not going away. The one thing that still requires a class is writing your own Error Boundary (see [Error Boundary](#24-what-is-error-boundary)), though libraries such as `react-error-boundary` wrap that for you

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

Hooks are functions that let function components use state and other React features. They were introduced in React 16.8, and they can be called only from components and custom hooks. The [hooks guide](hooks.md#1-what-are-the-rules-of-hooks) covers each one in depth.

**Common hooks:**

- `useState`, `useReducer` - state ([useState](hooks.md#2-what-is-usestate-hook), [useReducer](hooks.md#4-what-is-usereducer-hook))
- `useEffect` - side effects ([useEffect](hooks.md#5-what-is-useeffect-hook))
- `useContext` - read Context ([Context API](#17-what-is-the-context-api))
- `useRef` - DOM references and mutable values ([useRef](hooks.md#3-what-is-useref-hook))
- `useMemo`, `useCallback` - memoization ([comparison](hooks.md#10-what-is-the-difference-between-usecallback-and-usememo))
- `useLayoutEffect` - an effect that runs before the browser paints ([difference from useEffect](hooks.md#9-what-is-the-difference-between-useeffect-and-uselayouteffect))
- `useId` - stable unique IDs for accessibility, safe for SSR ([useId](hooks.md#14-what-is-useid-and-when-do-you-use-it))
- `useTransition`, `useDeferredValue` - keep the UI responsive during expensive updates ([details](hooks.md#11-what-are-usetransition-and-usedeferredvalue))
- `useSyncExternalStore` - subscribe to external stores ([details](hooks.md#13-what-is-usesyncexternalstore))
- `useImperativeHandle` - customize what a ref exposes ([forwardRef](#22-what-is-forwardref-in-react-and-how-does-it-work))

**Rules of Hooks:** call hooks only at the top level of a component or custom hook (not in loops, conditions or nested functions), and only from React function components or custom hooks. React identifies each hook by its call order, so that order must be the same on every render. See [Rules of Hooks](hooks.md#1-what-are-the-rules-of-hooks).

### 10. What does it mean for a component to be pure, and why does it matter?

A pure component returns the same JSX for the same props, state and context, and it does not change anything that existed before it rendered (no mutating props, module variables or the DOM during render). Side effects belong in event handlers or `useEffect`.

React relies on purity to render components more than once (StrictMode, concurrent rendering, discarding a render and restarting it), to skip work with memoization, and to let the React Compiler optimize safely.

```jsx
let count = 0;
function Bad() {
  count++;                  // mutates an external variable during render
  return <p>{count}</p>;
}
```

### 11. What is conditional rendering in React?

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

### 12. What are React Fragments?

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

### 13. What is the component lifecycle in React, and how do componentWillMount and componentDidMount differ?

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

**componentWillMount vs componentDidMount**

- **`componentWillMount`** (legacy, renamed `UNSAFE_componentWillMount`): called before mounting. It is unsafe with concurrent rendering because it can be called more than once or without a commit, and it also runs on the server. Use the constructor or `componentDidMount` instead.
- **`componentDidMount`**: called once after the component is mounted to the DOM, ideal for API calls, subscriptions and DOM measurement. In function components the equivalent is `useEffect(() => {...}, [])`.

### 14. What are Synthetic Events in React?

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

## State, Data Flow and Forms

### 15. What is the difference between controlled and uncontrolled components?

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

Controlled components give you more control and make validation easy. Uncontrolled components are simpler for basic cases, and `defaultValue` sets the initial value:

```jsx
<input ref={inputRef} defaultValue="initial" />
```

### 16. What is prop drilling and how can you avoid it?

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

### 17. What is the Context API?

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

Wrap `useContext(ThemeContext)` in a small custom hook such as `useTheme()` so consumers do not depend on the context object, and so you can throw a helpful error when the provider is missing.

```jsx
function useTheme() {
  const value = useContext(ThemeContext);
  if (value === undefined) throw new Error('useTheme must be used inside <ThemeProvider>');
  return value;
}
```

Create the context with `createContext(undefined)` when you use this check.

### 18. How many ways can we share data across different components in React?

There are many ways to share data across components depending on scope and complexity. Common approaches include:

- **Props (Parent → Child):** Pass data and callbacks down the component tree.
- **Lifting State Up:** When two components need the same changing data, move the state to their closest common parent and pass the value and a setter down as props. The parent becomes the single source of truth, so the children stay in sync. If this causes too much prop drilling, use composition (pass elements as `children`) or Context.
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

## Component Patterns and Refs

### 19. What are Higher-Order Components (HOC)?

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

**Another example, a loading wrapper:**

```jsx
function withLoading(Component) {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) return <div>Loading...</div>;
    return <Component {...props} />;
  };
}

const UserListWithLoading = withLoading(UserList);
```

HOCs reuse cross-cutting logic (auth, logging, data fetching) without changing the wrapped component. Custom hooks and composition have replaced most HOCs in new code, because hooks do not add wrapper components or hide prop names.

### 20. What are the design patterns used in React?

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

**2. Render Props Pattern:**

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

Hooks have replaced most render props in new code, because a custom hook shares the same logic without nesting.

**3. Compound Components:**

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

**4. Component Composition:**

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

**Patterns that have their own questions:**

- **Higher-Order Components (HOC):** a function that takes a component and returns an enhanced one. See [What are Higher-Order Components](#19-what-are-higher-order-components-hoc).
- **Provider pattern (Context API):** a provider supplies data to descendants without prop drilling, usually with a small consumer hook such as `useTheme()`. See [What is the Context API](#17-what-is-the-context-api).
- **Custom hooks:** reusable stateful logic. See [What are Custom Hooks](hooks.md#12-what-are-custom-hooks).
- **Controlled vs uncontrolled components:** two ways to handle form inputs. See [controlled and uncontrolled components](#15-what-is-the-difference-between-controlled-and-uncontrolled-components).

**Key Takeaways:**
- **Container/Presentational**: Separates logic from UI
- **HOC**: Enhances components with additional functionality
- **Render Props**: Shares code via prop function
- **Compound Components**: Components that work together
- **Provider**: Shares data via Context API
- **Custom Hooks**: Reusable stateful logic
- **Composition**: Build complex UIs from simple components

### 21. What is the difference between createElement and cloneElement?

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

### 22. What is forwardRef in React and how does it work?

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

### 23. What are Portals in React?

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

### 24. What is Error Boundary?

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

## Routing

### 25. What is the difference between React Router's Link and anchor tag?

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

### 26. How to pass data when navigating with `useNavigate`?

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

## Quality and Best Practices

### 27. What are some best practices in React?

- Use function components and hooks, and keep components small, focused and well named.
- Keep components [pure](#10-what-does-it-mean-for-a-component-to-be-pure-and-why-does-it-matter), and calculate derived values during render instead of storing them in state.
- Keep business logic out of the UI, for example in [custom hooks](hooks.md#12-what-are-custom-hooks).
- Avoid [prop drilling](#16-what-is-prop-drilling-and-how-can-you-avoid-it): use composition, Context or a state library.
- Use stable, unique [keys](performance.md#2-what-are-keys-in-react-and-why-are-they-important) in lists.
- Handle errors with [Error Boundaries](#24-what-is-error-boundary).
- Optimize only after measuring. See [re-render optimization](performance.md#7-how-do-you-prevent-unnecessary-re-renders-and-optimize-react-performance).
- Use TypeScript for type safety.
- Write [tests](#28-how-do-you-test-react-components) and make the UI [accessible](#29-how-do-you-make-a-react-application-accessible).
- Use ESLint (`eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`) and Prettier.
- Follow a consistent folder structure and document complex components.

### 28. How do you test React components?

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

### 29. How do you make a React application accessible?

- Use semantic HTML (`button`, `nav`, `main`, `label`) before reaching for ARIA.
- Make all interactive elements keyboard accessible and manage focus (for example, move focus into a modal and restore it when it closes).
- Provide labels for form controls (`htmlFor`/`id`, `useId`) and alt text for images.
- Announce dynamic changes with `aria-live` regions.
- Keep color contrast sufficient, and never rely on color alone.
- Lint with `eslint-plugin-jsx-a11y`, test with axe and Lighthouse, and test with a screen reader.

### 30. What is hydration, and what causes a hydration mismatch?

Hydration is the step where React attaches event handlers to server-rendered HTML in the browser instead of rebuilding the DOM. A mismatch happens when the first client render produces different output than the server HTML, for example from `Date.now()`, `Math.random()`, locale-specific formatting, or reading `window` during render. Compute browser-only values in an effect, use [`useId`](hooks.md#14-what-is-useid-and-when-do-you-use-it) for IDs, and see the hydration question in the [Next.js guide](../next/README.md) for the full list of causes and fixes.

## Coding Exercises

### 31. Build a Clock with Increment/Decrement Buttons for Hours and Minutes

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

### 32. Build a Dice Component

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

### 33. How do you consume Server-Sent Events (SSE) in React?

Server-Sent Events are a one-way stream from the server to the browser over plain HTTP. The browser's `EventSource` API opens the connection, parses events and reconnects automatically. In React, open the connection in an effect and close it in the cleanup function:

```jsx
import { useEffect, useState } from 'react';

function useEventStream(url) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const es = new EventSource(url);
    es.onmessage = (e) => {
      const entry = { id: e.lastEventId, data: JSON.parse(e.data) };
      setEvents((prev) => [entry, ...prev].slice(0, 50)); // cap the list
    };
    return () => es.close(); // close on unmount or when `url` changes
  }, [url]);

  return events;
}
```

- **Server:** [node/sse-server/server.js](../node/sse-server/server.js) is a minimal Express endpoint, `GET /events`, that streams a JSON payload every second.
- **Component:** [examples/sse-demo.jsx](examples/sse-demo.jsx) is a complete `SSEDemo` component with connection status, a stable key from `lastEventId`, and error handling.
- `EventSource` reconnects by itself, so do not close it in `onerror` unless you want to stop. It supports only GET and cannot set custom headers. Use `fetch` streaming or WebSockets for those cases, or for two-way messages.
- When the page and API are on different origins, `EventSource` needs an absolute URL and the server needs CORS headers.
- To run the demo, install `express` and `cors`, start `server.js`, and pass the right `url` prop to `SSEDemo` (for example `http://localhost:3000/events`).

## Architecture and Tooling

### 34. What are microfrontends, and when do you use them with React?

Microfrontends split a large UI into smaller apps that separate teams build and deploy independently, and a host (shell) composes them at build time or at runtime (Module Federation, import maps, `single-spa`). Use them when several teams own different parts of a large product or when you migrate a legacy app step by step. For a small app or team, the extra infrastructure outweighs the benefits. The full answer, with the Turborepo and Module Federation setup, is in [microfrontends.md](./microfrontends.md).

### 35. What is Vite, and how does it differ from Webpack?

Vite serves source files as native ES modules during development, so the dev server starts fast, and it creates optimized bundles for production. Webpack bundles the whole dependency graph up front and is more configurable. New React projects usually start from a framework or Vite, and Create React App is deprecated. The full comparison is in [Web Performance and Frontend Tooling](../web-performance/README.md#20-what-is-vite-what-is-webpack-what-is-the-difference).

### 36. How do you implement offline browsing in React?

Offline support comes from a service worker that caches assets and responses with the Cache API, plus a web app manifest if the app should be installable. The React code itself changes very little. Caching strategies, registration, the manifest and Workbox are covered in [Web Performance and Frontend Tooling](../web-performance/README.md#21-how-do-you-make-a-web-app-work-offline-service-workers-caching-strategies-and-pwa).
