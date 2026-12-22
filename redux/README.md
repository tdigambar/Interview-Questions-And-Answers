# Redux Interview Questions and Answers

Interview questions on Redux, written for Redux Toolkit (RTK 2.x) with React-Redux 9 and TypeScript. RTK is the official way to write Redux today.

Related: [TanStack Query](../react-query/README.md) is the main alternative to RTK Query, and [Next.js](../next/README.md) covers server rendering and caching in the framework. Generic caching theory is in [System Design question 5](../system-design/README.md#5-what-are-the-caching-strategies-and-how-do-you-invalidate-a-cache). Hand-written action types and `createStore` appear only as legacy background.

## Table of Contents

- [Basic](#basic)
  - [1. What is Redux and what are its principles?](#1-what-is-redux-and-what-are-its-principles)
  - [2. What are the core concepts: store, actions, reducers, dispatch?](#2-what-are-the-core-concepts-store-actions-reducers-dispatch)
  - [3. What is Redux Toolkit and why use it?](#3-what-is-redux-toolkit-and-why-use-it)
  - [4. How do you set up a store with configureStore?](#4-how-do-you-set-up-a-store-with-configurestore)
  - [5. What does createSlice do?](#5-what-does-createslice-do)
  - [6. How can reducers "mutate" state? (Immer)](#6-how-can-reducers-mutate-state-immer)
  - [7. How do you use Redux in React components?](#7-how-do-you-use-redux-in-react-components)
  - [8. What is the legacy `createStore` and `connect` API?](#8-what-is-the-legacy-createstore-and-connect-api)
  - [9. What are the rules for reducers?](#9-what-are-the-rules-for-reducers)
  - [10. What is Redux DevTools?](#10-what-is-redux-devtools)
- [Intermediate](#intermediate)
  - [11. How do you type the store and hooks in TypeScript?](#11-how-do-you-type-the-store-and-hooks-in-typescript)
  - [12. What is middleware?](#12-what-is-middleware)
  - [13. How does createAsyncThunk work?](#13-how-does-createasyncthunk-work)
  - [14. What are selectors and how does reselect help?](#14-what-are-selectors-and-how-does-reselect-help)
  - [15. How do you normalize state with createEntityAdapter?](#15-how-do-you-normalize-state-with-createentityadapter)
  - [16. How do you split reducers (combineReducers, combineSlices)?](#16-how-do-you-split-reducers-combinereducers-combineslices)
  - [17. How do you structure a Redux app?](#17-how-do-you-structure-a-redux-app)
  - [18. What should go in Redux and what should stay local?](#18-what-should-go-in-redux-and-what-should-stay-local)
  - [19. How do you test Redux code?](#19-how-do-you-test-redux-code)
  - [20. What is Redux Persist?](#20-what-is-redux-persist)
- [Advanced](#advanced)
  - [21. What is RTK Query?](#21-what-is-rtk-query)
  - [22. How do tags and cache invalidation work in RTK Query?](#22-how-do-tags-and-cache-invalidation-work-in-rtk-query)
  - [23. How do you do an optimistic update with RTK Query?](#23-how-do-you-do-an-optimistic-update-with-rtk-query)
  - [24. What is createListenerMiddleware?](#24-what-is-createlistenermiddleware)
  - [25. What changed in RTK 2.0 and Redux 5?](#25-what-changed-in-rtk-20-and-redux-5)
  - [26. How do you use Redux with SSR and Next.js?](#26-how-do-you-use-redux-with-ssr-and-nextjs)
  - [27. Why does a component re-render too often, and how do you fix it?](#27-why-does-a-component-re-render-too-often-and-how-do-you-fix-it)
  - [28. Redux vs Context vs Zustand: when should you use which?](#28-redux-vs-context-vs-zustand-when-should-you-use-which)
  - [29. What are Redux Saga and Redux Observable, and are they still needed?](#29-what-are-redux-saga-and-redux-observable-and-are-they-still-needed)

## Basic

### 1. What is Redux and what are its principles?

Redux is a library for predictable, centralized state management. It works with any UI layer and is most often used with React.

- **Single source of truth**: the app state lives in one store.
- **State is read-only**: the only way to change it is to dispatch an action.
- **Changes are made with pure reducers**: a reducer takes the previous state and an action and returns the next state.

### 2. What are the core concepts: store, actions, reducers, dispatch?

- **Store**: holds the state tree. Methods: `getState()`, `dispatch(action)`, `subscribe(listener)`.
- **Action**: a plain object describing what happened, such as `{ type: 'counter/incremented', payload: 1 }`.
- **Reducer**: a pure function `(state, action) => newState`.
- **Dispatch**: sends an action to the store, which runs the reducer and notifies subscribers.

Data flows one way: the UI dispatches an action, the reducer computes new state, the UI re-renders from the new state.

### 3. What is Redux Toolkit and why use it?

Redux Toolkit (RTK) is the official, recommended toolset for Redux. It removes boilerplate and builds in good defaults:

- `configureStore`: store setup with DevTools, thunk middleware and dev-time checks for mutation and non-serializable values.
- `createSlice`: reducers and action creators together, with Immer.
- `createAsyncThunk`, `createListenerMiddleware`, `createEntityAdapter`, `createSelector`.
- RTK Query for data fetching and caching.

```bash
npm install @reduxjs/toolkit react-redux
```

### 4. How do you set up a store with configureStore?

```ts
// app/store.ts
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

Provide it once at the app root:

```tsx
import { Provider } from 'react-redux';

<Provider store={store}>
  <App />
</Provider>;
```

### 5. What does createSlice do?

It generates the reducer, the action creators and the action type strings from one definition. Action types are named `sliceName/reducerName`.

```ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface CounterState {
  value: number;
}

const initialState: CounterState = { value: 0 };

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    incremented(state) {
      state.value += 1;
    },
    amountAdded(state, action: PayloadAction<number>) {
      state.value += action.payload;
    },
  },
});

export const { incremented, amountAdded } = counterSlice.actions;
export default counterSlice.reducer;
```

### 6. How can reducers "mutate" state? (Immer)

RTK wraps reducers written with `createSlice` (and `createReducer`) in Immer. Inside them you write "mutating" code against a draft, and Immer produces a new immutable state from the changes.

```ts
reducers: {
  todoAdded(state, action: PayloadAction<Todo>) {
    state.items.push(action.payload); // fine inside createSlice
  },
}
```

Rules:

- Either mutate the draft or return a new value, never both.
- This works only inside Immer-wrapped reducers. In a plain reducer, mutation is a bug.
- Immer does not make outside objects immutable. Do not put class instances, Maps or Sets in state unless you enable the Immer plugin.

### 7. How do you use Redux in React components?

Use the `useSelector` and `useDispatch` hooks from React-Redux.

```tsx
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from './store';
import { incremented } from './counterSlice';

function Counter() {
  const value = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return <button onClick={() => dispatch(incremented())}>{value}</button>;
}
```

In TypeScript, use the pre-typed hooks from question 11.

### 8. What is the legacy `createStore` and `connect` API?

Legacy background only. Before RTK, apps wrote action type constants, switch-statement reducers, `createStore` and `connect(mapStateToProps, mapDispatchToProps)`.

```js
// Legacy: do not use in new code
import { legacy_createStore as createStore } from 'redux';

const reducer = (state = { count: 0 }, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, count: state.count + 1 };
    default:
      return state;
  }
};
const store = createStore(reducer);
```

`createStore` is marked deprecated in Redux 4.2 and later (the alias `legacy_createStore` avoids the warning). `connect` still works but hooks are the recommended API. You will meet this style in older codebases, and RTK can be adopted incrementally because `configureStore` accepts old reducers.

### 9. What are the rules for reducers?

- Compute the next state only from `state` and `action`.
- No side effects: no API calls, no `Math.random()` or `Date.now()` in the reducer body, no dispatching.
- Do not mutate state outside Immer. In `createSlice`, draft mutation is allowed.
- Keep state and actions serializable (plain objects, arrays, strings, numbers). Do not store promises, functions or class instances. RTK warns in development.

Generate random IDs and timestamps in the action creator, using a `prepare` callback:

```ts
todoAdded: {
  reducer(state, action: PayloadAction<Todo>) {
    state.push(action.payload);
  },
  prepare(text: string) {
    return { payload: { id: crypto.randomUUID(), text, done: false } };
  },
},
```

### 10. What is Redux DevTools?

A browser extension that shows every dispatched action, the state diff, and lets you replay or time-travel. `configureStore` enables it automatically in development. Disable it in production with `devTools: false` if you do not want to expose state.

## Intermediate

### 11. How do you type the store and hooks in TypeScript?

Infer `RootState` and `AppDispatch` from the store, then create pre-typed hooks once. React-Redux 9 provides `.withTypes`.

```ts
// app/hooks.ts
import { useDispatch, useSelector, useStore } from 'react-redux';
import type { AppDispatch, AppStore, RootState } from './store';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
export const useAppStore = useStore.withTypes<AppStore>();
```

Use `useAppSelector` and `useAppDispatch` everywhere instead of the plain hooks. For a store created in a function (see question 26), define `AppStore = ReturnType<typeof makeStore>`.

### 12. What is middleware?

Middleware sits between `dispatch` and the reducer. It can inspect, delay, replace or add actions, which makes it the place for logging, async logic and other side effects.

`configureStore` includes thunk, the immutability check and the serializability check in development. To add your own, use the callback form so the defaults stay:

```ts
const store = configureStore({
  reducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(logger, api.middleware),
});
```

A custom middleware has the shape `store => next => action => next(action)`.

### 13. How does createAsyncThunk work?

It takes an action type prefix and an async payload creator. It dispatches `pending`, `fulfilled` and `rejected` actions for you, and handles them in `extraReducers`.

```ts
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const fetchUser = createAsyncThunk(
  'users/fetchById',
  async (userId: string, { rejectWithValue, signal }) => {
    const res = await fetch(`/api/users/${userId}`, { signal });
    if (!res.ok) return rejectWithValue(await res.json());
    return (await res.json()) as User;
  },
);

const usersSlice = createSlice({
  name: 'users',
  initialState: { entity: null as User | null, status: 'idle' as 'idle' | 'loading' | 'failed' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.status = 'idle';
        state.entity = action.payload;
      })
      .addCase(fetchUser.rejected, (state) => {
        state.status = 'failed';
      });
  },
});
```

In a component, `dispatch(fetchUser(id))` returns a promise. Call `.unwrap()` on it to get the payload or catch the error. For plain server data, prefer RTK Query (question 21) over hand-written thunks.

### 14. What are selectors and how does reselect help?

A selector is a function that reads and derives data from state. Writing them next to the slice keeps components independent of the state shape. `createSelector` (from reselect, re-exported by RTK) memoizes derived results, so they are recomputed only when their inputs change.

```ts
import { createSelector } from '@reduxjs/toolkit';

const selectTodos = (state: RootState) => state.todos.items;
const selectFilter = (state: RootState) => state.todos.filter;

export const selectVisibleTodos = createSelector(
  [selectTodos, selectFilter],
  (todos, filter) => todos.filter((t) => (filter === 'done' ? t.done : true)),
);
```

Slices can also define selectors: `createSlice({ ..., selectors: { selectValue: (state) => state.value } })`, available as `slice.selectors.selectValue(rootState)` once the slice is mounted.

Do not return a new array or object from a plain `useSelector` callback (for example `.filter()` inline) without memoizing. It re-renders on every dispatch.

### 15. How do you normalize state with createEntityAdapter?

Normalized state stores items by ID (`ids` array plus an `entities` lookup), which avoids duplicates and makes updates O(1). `createEntityAdapter` generates the reducers and selectors.

```ts
import { createEntityAdapter, createSlice } from '@reduxjs/toolkit';

interface Book {
  id: string;
  title: string;
}

const booksAdapter = createEntityAdapter<Book>({
  sortComparer: (a, b) => a.title.localeCompare(b.title),
});

const booksSlice = createSlice({
  name: 'books',
  initialState: booksAdapter.getInitialState(),
  reducers: {
    bookAdded: booksAdapter.addOne,
    booksReceived: booksAdapter.setAll,
    bookUpdated: booksAdapter.updateOne,
    bookRemoved: booksAdapter.removeOne,
  },
});

export const { selectAll: selectAllBooks, selectById: selectBookById } =
  booksAdapter.getSelectors((state: RootState) => state.books);
```

By default the adapter uses the `id` field. Pass `selectId` for another key.

### 16. How do you split reducers (combineReducers, combineSlices)?

Passing an object to `configureStore({ reducer: { a, b } })` calls `combineReducers` for you. RTK 2.0 adds `combineSlices`, which also supports lazy-loaded slices through `.inject()` and builds `RootState` types from the slices.

```ts
import { combineSlices, configureStore } from '@reduxjs/toolkit';

const rootReducer = combineSlices(counterSlice, todosSlice, api);
export const store = configureStore({ reducer: rootReducer });
```

### 17. How do you structure a Redux app?

Use feature folders ("ducks"-like): one folder per feature, holding its slice, API definitions, selectors and components.

```text
src/
  app/
    store.ts
    hooks.ts
  features/
    todos/
      todosSlice.ts
      TodosList.tsx
      todosApi.ts
```

Keep one store per app, state minimal and serializable, and derive everything else with selectors. Model actions as events ("what happened", such as `orderPlaced`) instead of setters ("set X").

### 18. What should go in Redux and what should stay local?

Put state in Redux when many distant components need it, it changes in complex ways, or you want the action history for debugging. Keep it local (`useState`) when it belongs to one component, such as form input or open and closed flags. Server data belongs in a server-state cache such as RTK Query or TanStack Query, not in hand-written slices (see [TanStack Query vs Redux](../react-query/README.md#10-tanstack-query-vs-redux-what-is-the-difference) and [question 28](#28-redux-vs-context-vs-zustand-when-should-you-use-which)).

### 19. How do you test Redux code?

Test reducers as pure functions, and test components with a real store.

```ts
import reducer, { incremented } from './counterSlice';

test('increments', () => {
  expect(reducer({ value: 0 }, incremented())).toEqual({ value: 1 });
});
```

```tsx
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';

function renderWithStore(ui: React.ReactElement, preloadedState?: Partial<RootState>) {
  const store = configureStore({ reducer: rootReducer, preloadedState });
  return render(<Provider store={store}>{ui}</Provider>);
}
```

Mock the network (for example with MSW) instead of mocking thunks or RTK Query.

### 20. What is Redux Persist?

`redux-persist` saves part of the store to storage (such as `localStorage`) and rehydrates it on load. With RTK you must ignore its non-serializable actions in the serializability check:

```ts
import { FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';

middleware: (getDefault) =>
  getDefault({
    serializableCheck: {
      ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
    },
  }),
```

Persist only what you need (a whitelist). Do not persist server cache or secrets. Check that the library is maintained for your version before adopting it.

## Advanced

### 21. What is RTK Query?

RTK Query is the data-fetching and caching layer included in `@reduxjs/toolkit`. It generates hooks per endpoint, deduplicates requests, caches results, tracks loading and error state, and refetches on demand.

```ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['Post'],
  endpoints: (build) => ({
    getPosts: build.query<Post[], void>({
      query: () => '/posts',
    }),
    addPost: build.mutation<Post, Partial<Post>>({
      query: (body) => ({ url: '/posts', method: 'POST', body }),
    }),
  }),
});

export const { useGetPostsQuery, useAddPostMutation } = api;
```

Add `api.reducer` under `api.reducerPath` and `api.middleware` to the store. In a component:

```tsx
const { data, isLoading, isError } = useGetPostsQuery();
```

### 22. How do tags and cache invalidation work in RTK Query?

Queries declare `providesTags`, mutations declare `invalidatesTags`. When a mutation succeeds, every query that provides a matching tag is refetched.

```ts
getPosts: build.query<Post[], void>({
  query: () => '/posts',
  providesTags: (result) =>
    result
      ? [...result.map(({ id }) => ({ type: 'Post' as const, id })), { type: 'Post', id: 'LIST' }]
      : [{ type: 'Post', id: 'LIST' }],
}),
addPost: build.mutation<Post, Partial<Post>>({
  query: (body) => ({ url: '/posts', method: 'POST', body }),
  invalidatesTags: [{ type: 'Post', id: 'LIST' }],
}),
```

Unused cache entries are removed after `keepUnusedDataFor` (60 seconds by default). This is the RTK Query counterpart of TanStack Query's `gcTime`. Options like `refetchOnFocus`, `refetchOnReconnect` and `pollingInterval` control refetching.

### 23. How do you do an optimistic update with RTK Query?

Patch the cache in `onQueryStarted` and undo it if the request fails.

```ts
updatePost: build.mutation<Post, Pick<Post, 'id'> & Partial<Post>>({
  query: ({ id, ...patch }) => ({ url: `/posts/${id}`, method: 'PATCH', body: patch }),
  async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
    const patchResult = dispatch(
      api.util.updateQueryData('getPost', id, (draft) => {
        Object.assign(draft, patch);
      }),
    );
    try {
      await queryFulfilled;
    } catch {
      patchResult.undo();
    }
  },
}),
```

### 24. What is createListenerMiddleware?

It runs side-effect logic in response to actions or state changes, with a lighter API than sagas. It is the RTK-recommended choice for most non-data-fetching side effects.

```ts
import { createListenerMiddleware } from '@reduxjs/toolkit';

export const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  actionCreator: todoAdded,
  effect: async (action, listenerApi) => {
    listenerApi.cancelActiveListeners(); // debounce-like behavior
    await listenerApi.delay(500);
    localStorage.setItem('lastTodo', action.payload.text);
  },
});

const store = configureStore({
  reducer,
  middleware: (getDefault) => getDefault().prepend(listenerMiddleware.middleware),
});
```

The effect receives `listenerApi` with `getState`, `dispatch`, `condition`, `take`, `fork`, `delay` and cancellation helpers.

### 25. What changed in RTK 2.0 and Redux 5?

- Redux 5 and RTK 2 ship ESM and CJS builds. The `type` field of an action must be a string.
- `createStore` is deprecated in favor of `configureStore`. RTK 2 marks it with a strikethrough in editors, but it still works.
- `createSlice.extraReducers` and `createReducer` only accept the builder callback. The object form was removed.
- `configureStore({ middleware })` callback uses a `Tuple` type when you pass an array, so use `getDefaultMiddleware().concat(...)` to keep type inference.
- `createSlice` reducers can be defined with a callback (`reducers: (create) => ({ ... })`) to support `create.asyncThunk`.
- `combineSlices`, lazy-loaded slices, slice `selectors`, `createDynamicMiddleware`, and a `weakMapMemoize` default in reselect 5 for `createSelector`.
- React-Redux 9 needs React 18 or later and adds `.withTypes` on the hooks.

Check the official [RTK 2.0 migration notes](https://redux-toolkit.js.org/usage/migrating-rtk-2) for details before upgrading.

### 26. How do you use Redux with SSR and Next.js?

Do not create the store as a module-level singleton on the server. Shared state would leak between requests. Create it per request in a factory and provide it from a Client Component.

```tsx
// lib/store.ts
export const makeStore = () => configureStore({ reducer: rootReducer });
export type AppStore = ReturnType<typeof makeStore>;
```

```tsx
'use client';
import { useRef } from 'react';
import { Provider } from 'react-redux';

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const storeRef = useRef<AppStore | null>(null);
  if (!storeRef.current) storeRef.current = makeStore();
  return <Provider store={storeRef.current}>{children}</Provider>;
}
```

Server Components cannot read the store. Fetch data there and pass it as initial state or props. TanStack Query follows the same per-request rule for its `QueryClient` ([question 25](../react-query/README.md#25-how-do-you-do-ssr-and-hydration-nextjs)).

### 27. Why does a component re-render too often, and how do you fix it?

`useSelector` re-renders when the selected value changes by reference (`===`). Common causes and fixes:

- Selecting a large object when you need one field. Select the smallest value.
- Returning a new array or object each call. Memoize with `createSelector`, or select primitives.
- Selecting the whole slice or `state` itself.
- Passing `shallowEqual` as the second argument is available but memoized selectors are usually better.

Use the React DevTools Profiler to confirm before optimizing.

### 28. Redux vs Context vs Zustand: when should you use which?

| Tool | Best for | Trade-offs |
|------|----------|------------|
| Context | Low-frequency values such as theme, locale, current user | Every consumer re-renders when the value changes. No middleware or DevTools. |
| Zustand | Small to medium client state with minimal boilerplate | Less structure and conventions. Fewer built-in tools than RTK. |
| Redux Toolkit | Large apps, many developers, complex state transitions, strong DevTools and middleware needs | More concepts and files. Overkill for small apps. |
| RTK Query or TanStack Query | Server state (fetching, caching, invalidation) | Not for purely client-side UI state. |

A common choice: a server-state library for API data, `useState` and Context for local and rarely-changing values, and Redux or Zustand only for shared client state that is complex enough to need it.

### 29. What are Redux Saga and Redux Observable, and are they still needed?

Both are middleware for complex async workflows. Saga uses generator functions with effects (`takeLatest`, `call`, `put`). Redux Observable uses RxJS streams.

They are not needed in new projects. `createAsyncThunk`, RTK Query and `createListenerMiddleware` cover most cases. Saga and Observable still appear in existing codebases and fit highly orchestrated flows, such as long-running background processes with cancellation and racing.
