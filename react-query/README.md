# TanStack Query (React Query) Interview Questions and Answers

Interview questions on TanStack Query v5 (`@tanstack/react-query`) for server-state management in React. v5 requires React 18 or later. Differences from v3 and v4 are called out where they matter for interviews.

Related: [Redux](../redux/README.md) covers RTK Query, the Redux Toolkit equivalent (tags, cache lifetime, optimistic updates). [Next.js](../next/README.md) covers server-side caching and rendering. Generic caching theory is in [System Design question 5](../system-design/README.md#5-what-are-the-caching-strategies-and-how-do-you-invalidate-a-cache).

## Table of Contents

- [Basic](#basic)
  - [1. What is TanStack Query and what problem does it solve?](#1-what-is-tanstack-query-and-what-problem-does-it-solve)
  - [2. How do you install and set it up?](#2-how-do-you-install-and-set-it-up)
  - [3. How does useQuery work?](#3-how-does-usequery-work)
  - [4. What is the difference between isPending, isLoading and isFetching?](#4-what-is-the-difference-between-ispending-isloading-and-isfetching)
  - [5. What are query keys?](#5-what-are-query-keys)
  - [6. What is the difference between staleTime and gcTime?](#6-what-is-the-difference-between-staletime-and-gctime)
  - [7. How does useMutation work?](#7-how-does-usemutation-work)
  - [8. How does invalidateQueries work?](#8-how-does-invalidatequeries-work)
  - [9. How do retries work?](#9-how-do-retries-work)
  - [10. TanStack Query vs Redux: what is the difference?](#10-tanstack-query-vs-redux-what-is-the-difference)
- [Intermediate](#intermediate)
  - [11. What changed in v5 compared with v4?](#11-what-changed-in-v5-compared-with-v4)
  - [12. What is queryOptions and why use it?](#12-what-is-queryoptions-and-why-use-it)
  - [13. What does the select option do?](#13-what-does-the-select-option-do)
  - [14. How do you run dependent queries?](#14-how-do-you-run-dependent-queries)
  - [15. How do you run many queries in parallel (useQueries)?](#15-how-do-you-run-many-queries-in-parallel-usequeries)
  - [16. How do you implement paginated queries?](#16-how-do-you-implement-paginated-queries)
  - [17. How does useInfiniteQuery work?](#17-how-does-useinfinitequery-work)
  - [18. What is the difference between placeholderData and initialData?](#18-what-is-the-difference-between-placeholderdata-and-initialdata)
  - [19. How do you handle errors, including error boundaries?](#19-how-do-you-handle-errors-including-error-boundaries)
  - [20. How do you cancel requests?](#20-how-do-you-cancel-requests)
  - [21. How do you test components that use TanStack Query?](#21-how-do-you-test-components-that-use-tanstack-query)
- [Advanced](#advanced)
  - [22. How do you do optimistic updates?](#22-how-do-you-do-optimistic-updates)
  - [23. How do you use Suspense with useSuspenseQuery?](#23-how-do-you-use-suspense-with-usesuspensequery)
  - [24. How do you prefetch data?](#24-how-do-you-prefetch-data)
  - [25. How do you do SSR and hydration (Next.js)?](#25-how-do-you-do-ssr-and-hydration-nextjs)
  - [26. How does offline support and cache persistence work?](#26-how-does-offline-support-and-cache-persistence-work)
  - [27. How do you use the Devtools?](#27-how-do-you-use-the-devtools)
  - [28. How do you add real-time updates?](#28-how-do-you-add-real-time-updates)
  - [29. What are best practices?](#29-what-are-best-practices)

## Basic

### 1. What is TanStack Query and what problem does it solve?

TanStack Query (formerly React Query) is an async state manager for **server state**: data that lives on a server, is fetched asynchronously, can become out of date, and may be shared by many components. It handles fetching, caching, request deduplication, background refetching, retries, pagination, mutations and garbage collection, so you do not hand-write `useEffect` + `useState` fetching.

### 2. How do you install and set it up?

```bash
npm install @tanstack/react-query
npm install -D @tanstack/react-query-devtools @tanstack/eslint-plugin-query
```

Create one `QueryClient` and provide it at the root:

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000 },
  },
});

export default function Root() {
  return (
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  );
}
```

Create the client outside components, or keep it in `useState(() => new QueryClient())`. A client created in the render body is thrown away on each render.

### 3. How does useQuery work?

`useQuery` takes a single options object with at least `queryKey` and `queryFn`. v5 removed the older positional signatures such as `useQuery(key, fn, options)`.

```tsx
import { useQuery } from '@tanstack/react-query';

function Todos() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['todos'],
    queryFn: async () => {
      const res = await fetch('/api/todos');
      if (!res.ok) throw new Error('Failed to fetch todos'); // fetch does not reject on 4xx/5xx
      return res.json() as Promise<Todo[]>;
    },
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;
  return <ul>{data.map((t) => <li key={t.id}>{t.title}</li>)}</ul>;
}
```

The `queryFn` must return a promise that rejects on failure. With `fetch` or other clients that do not throw on HTTP errors, check the status and throw.

### 4. What is the difference between isPending, isLoading and isFetching?

- `status`: `'pending'` (no data yet), `'error'`, or `'success'`. In v5 `'loading'` was renamed to `'pending'`.
- `isPending`: there is no data yet. True for a disabled query too.
- `isFetching`: a request is in flight, including background refetches.
- `isLoading`: `isFetching && isPending`, meaning the first fetch is in flight. Use it to avoid a spinner for disabled queries.
- `isRefetching`: `isFetching && !isPending`.
- `fetchStatus`: `'fetching'`, `'paused'` (offline) or `'idle'`.

`isInitialLoading` is deprecated in v5 in favor of `isLoading`.

### 5. What are query keys?

A query key is an array that uniquely identifies cached data. It must be serializable. TanStack Query hashes it deterministically, so object key order does not matter, but array order does.

```ts
['todos']                       // list
['todos', { status: 'done' }]   // list with filters
['todos', todoId]               // detail
```

Include every variable the `queryFn` uses in the key, so a change refetches automatically. Invalidating `['todos']` matches all keys that start with it.

Factory functions keep keys consistent:

```ts
const todoKeys = {
  all: ['todos'] as const,
  list: (filters: Filters) => [...todoKeys.all, 'list', filters] as const,
  detail: (id: number) => [...todoKeys.all, 'detail', id] as const,
};
```

### 6. What is the difference between staleTime and gcTime?

- `staleTime` (default `0`): how long fetched data counts as fresh. Fresh data is served from cache with no refetch. Stale data is still shown instantly, and a background refetch happens on triggers such as a new mount, window refocus or reconnect.
- `gcTime` (default 5 minutes): how long **unused** (no observers) data stays in the cache before garbage collection.

`gcTime` was named `cacheTime` before v5. Note that `gcTime` should be at least as long as `staleTime` for data to be useful after being unused.

### 7. How does useMutation work?

`useMutation` is for creating, updating or deleting data. It does not run automatically; you call `mutate` or `mutateAsync`.

```tsx
const queryClient = useQueryClient();

const addTodo = useMutation({
  mutationFn: (newTodo: NewTodo) =>
    fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTodo),
    }).then((r) => {
      if (!r.ok) throw new Error('Failed');
      return r.json();
    }),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
});

<button onClick={() => addTodo.mutate({ title: 'Learn Query' })} disabled={addTodo.isPending}>
  Add
</button>;
```

In v5 the mutation loading flag is `isPending` (it was `isLoading`). Callbacks passed to `mutate(vars, { onSuccess })` do not run if the component unmounts before it finishes, while the callbacks on `useMutation` always run.

### 8. How does invalidateQueries work?

It marks matching queries as stale and refetches the ones that are currently being rendered (active). Inactive ones refetch on next use.

```ts
queryClient.invalidateQueries({ queryKey: ['todos'] });                 // all todos queries
queryClient.invalidateQueries({ queryKey: ['todos', 1], exact: true }); // one query
queryClient.invalidateQueries({ predicate: (q) => q.queryKey[0] === 'todos' });
```

Return the promise from `onSuccess` (as in question 7) to keep the mutation `isPending` until the refetch finishes. Use `setQueryData` instead when the mutation response already contains the new data.

### 9. How do retries work?

Failed queries retry 3 times by default with exponential backoff (`retryDelay`). On the server (SSR) the default is no retries. Mutations do not retry by default.

```ts
useQuery({
  queryKey: ['user', id],
  queryFn: fetchUser,
  retry: (failureCount, error) => error.status !== 404 && failureCount < 3,
  retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30_000),
});
```

Set `retry: false` in tests so failures show up immediately.

### 10. TanStack Query vs Redux: what is the difference?

TanStack Query manages **server state** (async, shared, can be stale). Redux manages **client state** (synchronous, app-owned, such as UI state and workflows). Most apps that move API data into TanStack Query find they need little or no global client state. They are not exclusive: RTK Query is Redux Toolkit's own alternative (see the [Redux guide](../redux/README.md#21-what-is-rtk-query)).

## Intermediate

### 11. What changed in v5 compared with v4?

| v4 | v5 |
|----|----|
| `cacheTime` | `gcTime` |
| `status: 'loading'`, `isLoading` | `status: 'pending'`, `isPending` (`isLoading` now means pending and fetching) |
| `useQuery(key, fn, opts)` overloads | One object argument only |
| `keepPreviousData: true` | `placeholderData: keepPreviousData` |
| `onSuccess`, `onError`, `onSettled` on `useQuery` | Removed. Use effects, `select`, global `QueryCache` callbacks, or mutation callbacks |
| `useErrorBoundary` | `throwOnError` |
| `Hydrate` | `HydrationBoundary` |
| `useInfiniteQuery` default first page param `undefined` | `initialPageParam` is required |
| `isInitialLoading` | Deprecated, use `isLoading` |
| `suspense: true` option | `useSuspenseQuery`, `useSuspenseInfiniteQuery`, `useSuspenseQueries` |
| `remove`/`refetchPage` helpers | Removed |

v5 also requires React 18+, has a smaller bundle, and adds `queryOptions`, `useMutationState` improvements and simplified optimistic updates through `variables`. Use the [official migration guide](https://tanstack.com/query/latest/docs/framework/react/guides/migrating-to-v5) when upgrading, and the `@tanstack/query-codemods` package for the mechanical changes.

### 12. What is queryOptions and why use it?

`queryOptions` creates a typed, reusable bundle of `queryKey`, `queryFn` and options. The same definition then works in `useQuery`, `useSuspenseQuery`, `prefetchQuery`, `ensureQueryData` and `getQueryData`, with the key and data type linked.

```ts
import { queryOptions, useQuery, useQueryClient } from '@tanstack/react-query';

export const todoQuery = (id: number) =>
  queryOptions({
    queryKey: ['todos', id],
    queryFn: () => fetchTodo(id),
    staleTime: 30_000,
  });

const { data } = useQuery(todoQuery(1));
const cached = useQueryClient().getQueryData(todoQuery(1).queryKey); // typed as Todo | undefined
```

### 13. What does the select option do?

`select` transforms or picks part of the cached data. The component re-renders only when the selected result changes, and the cache keeps the full original data.

```ts
const { data: count } = useQuery({
  queryKey: ['todos'],
  queryFn: fetchTodos,
  select: (todos) => todos.filter((t) => !t.done).length,
});
```

Define the `select` function outside the component or wrap it in `useCallback` if it is expensive. Otherwise it re-runs on every render.

### 14. How do you run dependent queries?

Use `enabled`. In v5 TypeScript you can also pass `skipToken` as `queryFn` so the type system knows the data is missing.

```tsx
const { data: user } = useQuery({ queryKey: ['user', email], queryFn: () => getUser(email) });
const userId = user?.id;

const { data: projects } = useQuery({
  queryKey: ['projects', userId],
  queryFn: () => getProjects(userId!),
  enabled: !!userId,
});
```

Dependent queries run as a waterfall. If you can, fetch both from one endpoint or start requests in parallel.

### 15. How do you run many queries in parallel (useQueries)?

Several `useQuery` calls already run in parallel. Use `useQueries` when the number of queries is dynamic.

```tsx
const results = useQueries({
  queries: ids.map((id) => ({
    queryKey: ['todos', id],
    queryFn: () => fetchTodo(id),
  })),
  combine: (results) => ({
    data: results.map((r) => r.data),
    isPending: results.some((r) => r.isPending),
  }),
});
```

`combine` lets you merge the results, and the component re-renders only when the combined value changes.

### 16. How do you implement paginated queries?

Put the page in the query key and keep the previous page visible while the next one loads.

```tsx
import { keepPreviousData, useQuery } from '@tanstack/react-query';

const { data, isPlaceholderData } = useQuery({
  queryKey: ['projects', page],
  queryFn: () => fetchProjects(page),
  placeholderData: keepPreviousData,
});

<button
  disabled={isPlaceholderData || !data?.hasMore}
  onClick={() => setPage((p) => p + 1)}
>
  Next
</button>;
```

`keepPreviousData` as an option no longer exists in v5. Use `placeholderData: keepPreviousData`.

### 17. How does useInfiniteQuery work?

It stores a list of pages. v5 requires `initialPageParam`, and `getNextPageParam` returns the next param, or `undefined`/`null` when there are no more pages.

```tsx
const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
  queryKey: ['projects'],
  queryFn: ({ pageParam }) => fetchProjects(pageParam),
  initialPageParam: 0,
  getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
  // maxPages: 3, // optional: keep only the latest pages in memory
});

const items = data?.pages.flatMap((page) => page.items) ?? [];
```

Add `getPreviousPageParam` for bi-directional lists. `infiniteQueryOptions` gives the same reuse as `queryOptions`.

### 18. What is the difference between placeholderData and initialData?

| | `placeholderData` | `initialData` |
|---|---|---|
| Stored in cache | No | Yes |
| Query status | Stays `pending` until real data arrives (`isPlaceholderData` is true) | `success` |
| Refetch | Always fetched on mount | Treated as data, so `staleTime` decides if it refetches |
| Use for | Skeletons, previous page, seeding from a list | Data you already trust (for example from the list cache or SSR) |

### 19. How do you handle errors, including error boundaries?

Handle them per query with `isError` and `error`, or globally:

```ts
import { QueryCache, QueryClient } from '@tanstack/react-query';

const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => toast.error(`Failed: ${query.queryKey[0]}`),
  }),
});
```

To send errors to an Error Boundary, set `throwOnError` (the v4 name was `useErrorBoundary`). Use `QueryErrorResetBoundary` so "Try again" resets failed queries.

```tsx
import { QueryErrorResetBoundary } from '@tanstack/react-query';
import { ErrorBoundary } from 'react-error-boundary';

<QueryErrorResetBoundary>
  {({ reset }) => (
    <ErrorBoundary onReset={reset} fallbackRender={({ resetErrorBoundary }) => (
      <button onClick={resetErrorBoundary}>Try again</button>
    )}>
      <Todos />
    </ErrorBoundary>
  )}
</QueryErrorResetBoundary>;
```

`onSuccess`/`onError` callbacks on `useQuery` were removed in v5 because they ran once per observer and led to bugs.

### 20. How do you cancel requests?

`queryFn` receives an `AbortSignal`. Pass it to `fetch`, and TanStack Query aborts the request when the query is no longer needed (if the signal was consumed).

```ts
useQuery({
  queryKey: ['todos', search],
  queryFn: ({ signal }) => fetch(`/api/todos?q=${encodeURIComponent(search)}`, { signal }).then((r) => r.json()),
});
```

This also solves race conditions when the key changes quickly. Because the cache is keyed, an old response can never overwrite the data of a newer key. For search inputs, debounce the value that goes into the key.

### 21. How do you test components that use TanStack Query?

Create a fresh `QueryClient` per test with `retry: false`, wrap the component in a provider, and mock the network (for example with MSW).

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';

function renderWithClient(ui: React.ReactElement) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

test('shows todos', async () => {
  renderWithClient(<Todos />);
  expect(await screen.findByText('Learn Query')).toBeInTheDocument();
});
```

## Advanced

### 22. How do you do optimistic updates?

v5 has two approaches.

**Via the UI (simple):** render the pending mutation's `variables` and no cache is touched, so there is nothing to roll back.

```tsx
const { mutate, isPending, variables } = useMutation({
  mutationFn: addTodo,
  onSettled: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
});

<ul>
  {todos.map((t) => <li key={t.id}>{t.title}</li>)}
  {isPending && <li style={{ opacity: 0.5 }}>{variables.title}</li>}
</ul>;
```

**Via the cache (when several components must see it):**

```ts
useMutation({
  mutationFn: updateTodo,
  onMutate: async (newTodo) => {
    await queryClient.cancelQueries({ queryKey: ['todos'] }); // stop in-flight refetches overwriting us
    const previous = queryClient.getQueryData<Todo[]>(['todos']);
    queryClient.setQueryData<Todo[]>(['todos'], (old = []) =>
      old.map((t) => (t.id === newTodo.id ? { ...t, ...newTodo } : t)),
    );
    return { previous };
  },
  onError: (_err, _vars, context) => {
    queryClient.setQueryData(['todos'], context?.previous);
  },
  onSettled: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
});
```

Always update the cache immutably.

### 23. How do you use Suspense with useSuspenseQuery?

`useSuspenseQuery` suspends while loading and throws to the nearest Error Boundary on failure, so `data` is always defined. It has no `enabled` option and no `isPending` state to check.

```tsx
import { Suspense } from 'react';
import { useSuspenseQuery } from '@tanstack/react-query';

function Todos() {
  const { data } = useSuspenseQuery(todosQuery());
  return <ul>{data.map((t) => <li key={t.id}>{t.title}</li>)}</ul>;
}

<ErrorBoundary fallback={<p>Error</p>}>
  <Suspense fallback={<p>Loading...</p>}>
    <Todos />
  </Suspense>
</ErrorBoundary>;
```

Two suspense queries in one component run as a waterfall. Use `useSuspenseQueries` or prefetch to fetch them in parallel. Combine with React's `useTransition` or `startTransition` to avoid replacing visible UI with a fallback.

### 24. How do you prefetch data?

On the client, prefetch on hover or route intent:

```tsx
const queryClient = useQueryClient();

<Link
  to={`/todos/${id}`}
  onMouseEnter={() => queryClient.prefetchQuery(todoQuery(id))}
>
  Open
</Link>;
```

In route loaders, use `ensureQueryData` to reuse cached data and fetch only if it is missing:

```ts
export const loader = (queryClient: QueryClient) => async ({ params }) =>
  queryClient.ensureQueryData(todoQuery(Number(params.id)));
```

`prefetchQuery` never throws and returns no data. `fetchQuery` returns the data and throws on error.

### 25. How do you do SSR and hydration (Next.js)?

This is the TanStack Query setup. For how hydration works and what causes hydration errors in Next.js, see [Next.js question 37](../next/README.md#37-how-does-hydration-work-and-what-causes-hydration-errors). Prefetch on the server into a per-request `QueryClient`, `dehydrate` it, and wrap the client tree in `HydrationBoundary`. The client gets the data with no loading state.

```tsx
// app/todos/page.tsx (Server Component)
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';

export default async function Page() {
  const queryClient = new QueryClient(); // new client per request
  await queryClient.prefetchQuery(todosQuery());

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Todos /> {/* a Client Component using useQuery(todosQuery()) */}
    </HydrationBoundary>
  );
}
```

Rules:

- Create the `QueryClient` per request on the server so users never share a cache. In the browser, keep a single client (for example in `useState`).
- Set a non-zero `staleTime` (such as 60 seconds), otherwise the client refetches immediately after hydration.
- `Hydrate` from v4 is named `HydrationBoundary` in v5.
- Streaming of pending queries is supported in recent v5 versions. Check the [advanced SSR guide](https://tanstack.com/query/latest/docs/framework/react/guides/advanced-ssr) for the current setup.

### 26. How does offline support and cache persistence work?

`networkMode` (default `'online'`) pauses queries and mutations while offline (`fetchStatus: 'paused'`) and resumes them on reconnect. Use `'always'` for work that does not need the network, or `'offlineFirst'` to try the cache or service worker first.

To persist the cache across reloads, use the persist plugins:

```tsx
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';

const persister = createSyncStoragePersister({ storage: window.localStorage });

<PersistQueryClientProvider client={queryClient} persistOptions={{ persister }}>
  <App />
</PersistQueryClientProvider>;
```

Set `gcTime` to at least the persistence `maxAge` (24 hours by default), or restored data gets garbage collected. Paused mutations can be persisted and resumed too; register default `mutationFn`s with `setMutationDefaults` so they can resume after a reload.

### 27. How do you use the Devtools?

```tsx
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

<QueryClientProvider client={queryClient}>
  <App />
  <ReactQueryDevtools initialIsOpen={false} />
</QueryClientProvider>;
```

It shows each query's status, data, observers and last update, and lets you refetch, invalidate, reset or simulate loading and error states. It is excluded from production builds by default. Pair it with `@tanstack/eslint-plugin-query`, which catches missing query-key dependencies and other mistakes.

### 28. How do you add real-time updates?

Keep the transport (WebSocket or SSE) outside the query logic and push events into the cache, or invalidate. See the [SSE demo](../react/examples/sse-demo.jsx) for the transport side.

```tsx
useEffect(() => {
  const ws = new WebSocket('wss://example.com/todos');
  ws.onmessage = (e) => {
    const todo: Todo = JSON.parse(e.data);
    queryClient.setQueryData<Todo[]>(['todos'], (old = []) =>
      old.some((t) => t.id === todo.id) ? old.map((t) => (t.id === todo.id ? todo : t)) : [...old, todo],
    );
  };
  return () => ws.close();
}, [queryClient]);
```

For simple needs, polling with `refetchInterval` is often enough. Combine it with `refetchIntervalInBackground: false` (default) to pause polling in hidden tabs.

### 29. What are best practices?

- Treat server data as cache owned by TanStack Query. Do not copy it into `useState` or Redux.
- Set a sensible global `staleTime` (the default `0` refetches often).
- Use key factories and `queryOptions`, and put every `queryFn` variable in the key.
- Throw on HTTP errors in the `queryFn`.
- Use `select` to derive data instead of storing derived state.
- Invalidate (or `setQueryData`) after mutations, and roll back optimistic updates.
- Do not wrap everything in custom hooks that hide `queryKey`s. Share `queryOptions` instead.
- Create the `QueryClient` per request on the server.
- Use the ESLint plugin and the Devtools.
