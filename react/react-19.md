# React 19 and 19.2 Interview Questions and Answers

What changed in React 19 and 19.2: Actions, useActionState, useOptimistic, the use API, ref as a prop, Activity, useEffectEvent, Server Components and the React Compiler.

**Related:** [React core](README.md) · [Hooks](hooks.md) · [Performance](performance.md) · [React Query](../react-query/README.md) · [Redux](../redux/README.md) · [Next.js](../next/README.md) · [Web Performance](../web-performance/README.md)

## Table of Contents

- [Actions and Forms](#actions-and-forms)
  - [1. What are Actions in React 19, and how do form actions and `useFormStatus` work?](#1-what-are-actions-in-react-19-and-how-do-form-actions-and-useformstatus-work)
  - [2. What is `useActionState` and what does it return?](#2-what-is-useactionstate-and-what-does-it-return)
  - [3. What is `useOptimistic`?](#3-what-is-useoptimistic)
- [New APIs and Behavior](#new-apis-and-behavior)
  - [4. What is the `use` API in React 19?](#4-what-is-the-use-api-in-react-19)
  - [5. What React 19 changes affect refs, context, metadata, and resources?](#5-what-react-19-changes-affect-refs-context-metadata-and-resources)
  - [6. What is `<Activity>` in React 19.2?](#6-what-is-activity-in-react-192)
  - [7. What is `useEffectEvent` in React 19.2?](#7-what-is-useeffectevent-in-react-192)
- [Server and Compiler](#server-and-compiler)
  - [8. What are Server Components and Server Actions?](#8-what-are-server-components-and-server-actions)
  - [9. What is the React Compiler and why is it important?](#9-what-is-the-react-compiler-and-why-is-it-important)

## Actions and Forms

### 1. What are Actions in React 19, and how do form actions and `useFormStatus` work?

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

**Form actions.** A function passed to a form's `action` prop receives `FormData` and runs inside a Transition. `useFormStatus` lets a child component of the form read the pending state of its parent form:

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

Successful submissions reset uncontrolled fields automatically. Preserve submitted values with state, `defaultValue`, or [`useActionState`](#2-what-is-useactionstate-and-what-does-it-return), and handle thrown errors with an Error Boundary. Use [`useOptimistic`](#3-what-is-useoptimistic) to show the expected result while the Action is pending.

An Action is a React convention for async work called inside a Transition. It does not replace server validation or authorization.

### 2. What is `useActionState` and what does it return?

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

### 3. What is `useOptimistic`?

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

## New APIs and Behavior

### 4. What is the `use` API in React 19?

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

### 5. What React 19 changes affect refs, context, metadata, and resources?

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

### 6. What is `<Activity>` in React 19.2?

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

### 7. What is `useEffectEvent` in React 19.2?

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

## Server and Compiler

### 8. What are Server Components and Server Actions?

Server Components are a React feature, and frameworks provide the routing and bundler integration that makes them usable.

- **Server Components** render only on the server, at build time or per request. They can be `async` and read data directly (database, file system, secrets). Their code is not sent to the browser, so they add no client-side JavaScript. They cannot use state, effects, event handlers or browser APIs.
- **Client Components** (files that start with `'use client'`) are pre-rendered on the server and then hydrated, and they provide interactivity. A Server Component can import and render Client Components and pass them serializable props. A Client Component cannot import a Server Component, but it can receive one as `children`.
- **Server Functions** are async functions marked `'use server'` that Client Components can call. React sends the call to the server as a request. When used in a form `action` or a Transition they are called **Server Actions**.
- Every Server Function is a public HTTP endpoint, so authenticate, authorize and validate input inside it.
- `'use server'` defines Server Functions. It does not mark components as server components, because Server Components are the default in a framework that supports them.

```jsx
// actions.js
'use server';

export async function saveName(formData) {
  // Runs on the server through the framework integration.
  await saveToDatabase(formData.get('name'));
}
```

For framework usage (data fetching in the App Router, Server Actions with revalidation, caching and streaming), see [the Next.js guide](../next/README.md).

### 9. What is the React Compiler and why is it important?

The React Compiler automatically analyzes components and memoizes appropriate values and JSX, reducing the need for manual `useMemo` and `useCallback` in many cases. The compiler is an optimization tool, not a reason to write impure components or ignore React rules.

- Existing code should remain valid in gradual adoption.
- Use state, props, and derived values explicitly and keep rendering logic pure.
- Measure profile results rather than assuming the compiler removes every optimization concern.
- React Hooks linting and compiler-enabled lint rules help identify invalid patterns.

React Compiler adoption requires compatible tooling and a supported React setup; verify versions used by the project before describing it as default in an interview answer.
