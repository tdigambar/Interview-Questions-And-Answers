# Frontend Machine Coding Interview Guide

Machine-coding rounds ask you to build a small, working UI component in 45 to 90 minutes in React or vanilla JavaScript. Interviewers grade the way you structure the work as much as the final result. This guide covers the approach, then 20 problems with complete solutions (each with requirements, a design outline, accessibility notes and follow-up questions), five shorter outlines and four vanilla JavaScript variants for companies that disallow frameworks.

**Related:** [React](../react/README.md) · [JavaScript](../javascript/README.md) · [Web Performance](../web-performance/README.md) · [System Design](../system-design/README.md) · [Low-Level Design](../low-level-design/README.md) · [Study Guide](../study-guide/README.md) · [Frontend System Design](../frontend-system-design/README.md)

All React solutions use React 19, function components and hooks, plain JSX and no external libraries. They are JavaScript for brevity; add prop types or TypeScript interfaces if the round asks for TypeScript. Smoke-test status is listed at the end of the guide.

## Table of Contents

- [Approach](#approach)
  - [1. How these rounds are graded](#1-how-these-rounds-are-graded)
  - [2. A 60 to 90 minute plan](#2-a-60-to-90-minute-plan)
  - [3. Clarifying requirements](#3-clarifying-requirements)
  - [4. Component API design](#4-component-api-design)
  - [5. State modeling](#5-state-modeling)
  - [6. Accessibility checklist](#6-accessibility-checklist)
  - [7. Edge cases checklist](#7-edge-cases-checklist)
  - [8. Performance in a machine-coding round](#8-performance-in-a-machine-coding-round)
  - [9. Styling choices](#9-styling-choices)
  - [10. What to demo and how to talk through trade-offs](#10-what-to-demo-and-how-to-talk-through-trade-offs)
  - [11. Common mistakes](#11-common-mistakes)
- [Reusable Hooks](#reusable-hooks)
  - [12. useLocalStorage, useDebounce and useFetch](#12-uselocalstorage-usedebounce-and-usefetch)
- [Core Problems](#core-problems)
  - [13. Todo list with filters and persistence](#13-todo-list-with-filters-and-persistence)
  - [14. Autocomplete with debounce, cancellation and keyboard navigation](#14-autocomplete-with-debounce-cancellation-and-keyboard-navigation)
  - [15. Infinite scroll and pagination](#15-infinite-scroll-and-pagination)
  - [16. Star rating](#16-star-rating)
  - [17. Accordion](#17-accordion)
  - [18. Tabs](#18-tabs)
  - [19. Modal dialog with focus trap and portal](#19-modal-dialog-with-focus-trap-and-portal)
  - [20. Toast notification system](#20-toast-notification-system)
  - [21. Tooltip and popover positioning](#21-tooltip-and-popover-positioning)
  - [22. Nested comments with recursion](#22-nested-comments-with-recursion)
  - [23. File and folder tree explorer](#23-file-and-folder-tree-explorer)
  - [24. Data table with sorting, filtering and pagination](#24-data-table-with-sorting-filtering-and-pagination)
  - [25. Image carousel](#25-image-carousel)
  - [26. Tic-tac-toe](#26-tic-tac-toe)
  - [27. Multi-step form with validation](#27-multi-step-form-with-validation)
  - [28. OTP input](#28-otp-input)
  - [29. Drag-and-drop list reorder](#29-drag-and-drop-list-reorder)
  - [30. Virtualized list](#30-virtualized-list)
  - [31. Undo and redo hook](#31-undo-and-redo-hook)
  - [32. Simple state store with useSyncExternalStore](#32-simple-state-store-with-usesyncexternalstore)
- [More Practice Problems](#more-practice-problems)
  - [33. Stopwatch and countdown timer](#33-stopwatch-and-countdown-timer)
  - [34. Traffic light](#34-traffic-light)
  - [35. Progress bar queue](#35-progress-bar-queue)
  - [36. Dropdown and multi-select](#36-dropdown-and-multi-select)
  - [37. Kanban board](#37-kanban-board)
- [Vanilla JavaScript Variants](#vanilla-javascript-variants)
  - [38. Autocomplete in vanilla JavaScript](#38-autocomplete-in-vanilla-javascript)
  - [39. Modal in vanilla JavaScript](#39-modal-in-vanilla-javascript)
  - [40. Carousel in vanilla JavaScript](#40-carousel-in-vanilla-javascript)
  - [41. Event delegation todo list](#41-event-delegation-todo-list)
- [Smoke-Test Status](#smoke-test-status)

## Approach

### 1. How these rounds are graded

Most rubrics score the same five areas. Knowing them tells you where to spend minutes.

| Area | What the interviewer looks for |
| --- | --- |
| Working result | Core flow works end to end without console errors. A working small feature beats a broken large one. |
| Code structure | Small components, clear names, state in the right place, no duplicated logic, derived values computed instead of stored. |
| Edge cases | Empty, loading, error, rapid input, boundaries (first and last item), unmount during async work. |
| Accessibility and UX | Keyboard use, focus management, ARIA roles, visible focus, sensible defaults. |
| Communication | You state assumptions, explain trade-offs, and say what you would do with more time. |

At senior and lead level, expect the interviewer to push on API design, performance reasoning and how the component would live in a design system, not only on whether it runs.

### 2. A 60 to 90 minute plan

| Minutes (of 75) | Activity |
| --- | --- |
| 0 to 5 | Read the prompt, ask clarifying questions, list in-scope and out-of-scope items aloud. |
| 5 to 10 | Sketch component tree, state shape, props API and events. Write them as comments or a short list. |
| 10 to 40 | Build the smallest vertical slice that works (render, add, one interaction). Commit to the happy path first. |
| 40 to 55 | Add the second tier: keyboard support, empty, loading and error states, persistence. |
| 55 to 65 | Edge cases, accessibility pass, quick manual test of rapid clicks and bad input. |
| 65 to 75 | Clean up, then demo and explain trade-offs. Keep 5 minutes spare. |

```mermaid
flowchart LR
  A[Clarify] --> B[Design API and state]
  B --> C[Happy path]
  C --> D[Edge cases and a11y]
  D --> E[Polish and demo]
```

If time runs short, cut features in this order: animations, styling polish, persistence, extra filters. Never cut keyboard access for the core interaction.

### 3. Clarifying requirements

Ask 5 to 8 short questions, then restate the scope. Useful questions:

- Is it a standalone page or a reusable component? Who consumes the API?
- Is data local, mocked, or fetched? What does the response shape look like, and can it fail or be slow?
- Mobile and touch, or desktop only? Do we need keyboard and screen reader support?
- Expected scale: 10 items or 100,000? That decides whether virtualization matters.
- Persistence: refresh, tabs, server sync?
- Is a library such as a date picker or drag-and-drop allowed? Can I use TypeScript?

Write the answers in a comment at the top of the file. It shows discipline and protects you in the debrief.

### 4. Component API design

- Prefer a small, boring props surface: data in, callbacks out (`items`, `onChange`, `onSelect`).
- Decide controlled versus uncontrolled. Controlled (`value` plus `onChange`) is easier to test and compose. Offer `defaultValue` only if asked.
- Pass data and render functions, not booleans for every variation (`renderItem` over `showIcon`, `showBadge`).
- Use composition when structure varies (`<Tabs><Tab/></Tabs>`), and a config prop when it is a flat list (`tabs=[...]`).
- Keep side effects (fetching, storage) injectable: `fetchOptions` or `fetchPage` as a prop makes the component testable and avoids hard-coded URLs.
- Name callbacks by what happened (`onSelect`), not what the parent should do.

### 5. State modeling

- Store the minimum. Derive the rest during render: a filtered list, the count of remaining todos, the next player in tic-tac-toe.
- Use one source of truth per fact. If you keep both `items` and `filteredItems` in state, they will drift.
- Prefer ids over indexes as keys and references. Indexes break on reorder and delete.
- Model mutually exclusive states as a status field (`idle | loading | error`) rather than separate booleans.
- Use `useReducer` when several fields change together or transitions have rules (undo/redo, forms). Use `useState` otherwise.
- Normalize nested data (comments by `parentId`) when updates target deep nodes.
- Use functional updates (`setX(prev => ...)`) whenever the next value depends on the previous one.

### 6. Accessibility checklist

- Use native elements first: `button`, `input`, `label`, `ul`, `table`. They give keyboard and role behavior for free.
- Every interactive element is reachable and operable by keyboard. Tab order follows visual order.
- Widgets follow the WAI-ARIA Authoring Practices patterns: combobox, tabs, accordion, dialog, tree, carousel.
- Use roving `tabIndex` (one tab stop, arrow keys inside) for composite widgets such as tabs, radio groups and trees.
- Manage focus on open and close: move focus into dialogs, return it to the trigger afterwards.
- Announce dynamic changes with `aria-live` (`polite` for status, `role="alert"` for errors).
- Labels: every input has a visible or `aria-label` name. Icon buttons have `aria-label`.
- Do not rely on color alone. Keep a visible focus ring.

### 7. Edge cases checklist

- Empty state, single item, very long text, duplicate values, whitespace-only input.
- Rapid repeated clicks and typing (debounce, disable while pending, guard against double submit).
- Out-of-order responses: abort or ignore stale requests.
- Network failure with a retry path.
- Boundaries: first and last item for arrow navigation, page 1 and last page, wraparound.
- Unmount during async work (cleanup effects, abort controllers).
- Refresh and storage failures (`localStorage` blocked or holding corrupt JSON).
- Resize, scroll and window-edge positioning for popovers.

### 8. Performance in a machine-coding round

- Do not wrap everything in `memo`, `useMemo` and `useCallback` by default. Add them where you can name the cost: an expensive derivation (`useMemo` for sort and filter on large arrays), a memoized child that receives a callback (`useCallback`), or a context value.
- Use stable keys so React can reuse DOM nodes.
- Debounce input-driven work (300 ms is typical), cancel stale requests, cache by query.
- For large lists, virtualize or paginate. State the threshold you would pick and why.
- Use `IntersectionObserver` for infinite scroll rather than scroll handlers.
- Do layout reads (`getBoundingClientRect`) in `useLayoutEffect` and avoid reading and writing alternately.
- Select the smallest slice from external stores so unrelated components do not re-render.

For measurement tools, see [Web Performance](../web-performance/README.md) and [React Performance](../react/performance.md).

### 9. Styling choices

- Check what is expected. If the prompt says "focus on functionality", use minimal CSS and say so.
- Plain CSS or a CSS module with a handful of classes is faster than any framework in a timed round. Inline style objects are acceptable for one-off positions (`transform`, `top`, `left`).
- Use CSS for visual states where possible (`:hover`, `:focus-visible`, `[aria-expanded="true"]`) instead of JavaScript state.
- Animate `transform` and `opacity` only. Respect `prefers-reduced-motion`.
- Use flexbox or grid and avoid fixed pixel layouts that break on mobile.

### 10. What to demo and how to talk through trade-offs

- Demo the happy path in under a minute, then show two or three edge cases (empty input, rapid typing, keyboard only).
- Narrate decisions as trade-offs: "I derive the filtered list instead of storing it, so there is no sync bug. The cost is recomputing on each render, which is fine for hundreds of items; I would memoize past a few thousand."
- Name what you skipped and how you would add it: persistence, tests, virtualization, error boundary, analytics.
- Mention testing: which behaviors you would cover with React Testing Library (user-visible behavior, not implementation).
- Be ready for follow-ups: scale to 100,000 items, make it a reusable library component, add i18n and RTL, support touch.

### 11. Common mistakes

- Starting to code before agreeing on scope, then discovering a missing requirement at minute 50.
- Styling first. Visual polish earns little before the logic works.
- Storing derived data in state, then fixing sync bugs.
- Using array index as key in a list that reorders or deletes.
- Mutating state (`items.push`, `obj.done = true`) and wondering why the UI does not update.
- Missing effect cleanup: timers, listeners, observers, in-flight requests.
- Fetch race conditions: an older response overwriting a newer one.
- Putting `onClick` on a `div` instead of a `button`.
- Ignoring keyboard users and focus management in dialogs and menus.
- Over-engineering: context, reducers and custom hooks for a 40-line component.
- Going silent. Thinking aloud is part of the grade.

## Reusable Hooks

### 12. useLocalStorage, useDebounce and useFetch

Three hooks appear in many rounds. Write them from memory.

**Requirements**

- `useLocalStorage(key, initial)`: state that persists and survives corrupt JSON or blocked storage.
- `useDebounce(value, delay)`: returns the value after it has stopped changing for `delay` ms.
- `useFetch(url)`: returns `{ data, error, loading }`, aborts on URL change and unmount, treats HTTP errors as errors.

**Design**

- State: `useLocalStorage` reads once through a lazy initializer and writes in an effect. `useFetch` keeps one object so the three fields change together.
- Events: effect cleanup clears the timer or aborts the request, which also fixes stale-response races.

```js
import { useEffect, useState } from 'react';

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? initial : JSON.parse(raw);
    } catch {
      return initial; // corrupted JSON or storage blocked
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* quota exceeded or private mode: keep working in memory */
    }
  }, [key, value]);
  return [value, setValue];
}

export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id); // each new value cancels the previous timer
  }, [value, delay]);
  return debounced;
}

export function useFetch(url) {
  const [state, setState] = useState({ data: null, error: null, loading: Boolean(url) });
  useEffect(() => {
    if (!url) return;
    const ctrl = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));
    fetch(url, { signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => setState({ data, error: null, loading: false }))
      .catch((error) => {
        if (error.name !== 'AbortError') setState({ data: null, error, loading: false });
      });
    return () => ctrl.abort(); // url changed or unmounted: drop the stale response
  }, [url]);
  return state;
}
```

**Accessibility notes**

- Not UI by themselves. When using `useFetch`, expose status to users with `role="status"` and `role="alert"`.

**Follow-up questions**

- How do you sync `useLocalStorage` across tabs? (Listen to the `storage` event, or use `useSyncExternalStore`.)
- What does `useFetch` lack compared with React Query or SWR? (Caching, deduplication, retries, revalidation, mutations.)
- Why is `Object.is` equality used in `useDebounce` effect dependencies, and what happens with object values?
- How would you add a leading-edge debounce or a throttle variant?

## Core Problems

### 13. Todo list with filters and persistence

**Requirements**

- Add, toggle and delete todos. Reject empty input.
- Filter by all, active and completed. Show the remaining count and a "clear completed" action.
- Persist across refresh.

**Design**

- State: `todos: {id, title, done}[]` (persisted), `filter`, `text`. Derived: visible list and remaining count.
- Tree: `Todo` with a form, a filter group and a list of rows.
- Events: submit (add), checkbox change (toggle), delete click, filter click.

```jsx
import { useMemo, useState } from 'react';
import { useLocalStorage } from './hooks.js';

const FILTERS = ['all', 'active', 'completed'];
const matches = (filter, t) => filter === 'all' || (filter === 'active' ? !t.done : t.done);

export default function Todo() {
  const [todos, setTodos] = useLocalStorage('todos', []);
  const [filter, setFilter] = useState('all');
  const [text, setText] = useState('');

  const visible = useMemo(() => todos.filter((t) => matches(filter, t)), [todos, filter]);
  const left = todos.filter((t) => !t.done).length;

  const add = (e) => {
    e.preventDefault();
    const title = text.trim();
    if (!title) return;
    setTodos((list) => [...list, { id: crypto.randomUUID(), title, done: false }]);
    setText('');
  };
  const toggle = (id) =>
    setTodos((list) => list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = (id) => setTodos((list) => list.filter((t) => t.id !== id));

  return (
    <section aria-labelledby="todo-h">
      <h2 id="todo-h">Todos</h2>
      <form onSubmit={add}>
        <label htmlFor="new-todo">New todo</label>
        <input id="new-todo" value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit">Add</button>
      </form>

      <div role="group" aria-label="Filter">
        {FILTERS.map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <ul>
        {visible.map((t) => (
          <li key={t.id}>
            <label>
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
              <span style={{ textDecoration: t.done ? 'line-through' : 'none' }}>{t.title}</span>
            </label>
            <button aria-label={`Delete ${t.title}`} onClick={() => remove(t.id)}>
              x
            </button>
          </li>
        ))}
      </ul>
      {visible.length === 0 && <p>Nothing here.</p>}
      <p aria-live="polite">{left} items left</p>
      <button onClick={() => setTodos((l) => l.filter((t) => !t.done))}>Clear completed</button>
    </section>
  );
}
```

**Accessibility notes**

- A real `form` and `label` give Enter-to-submit and a named input. Filters use `aria-pressed`. The remaining count sits in an `aria-live` region. Delete buttons carry the item name.

**Follow-up questions**

- Add inline edit with Enter to save and Escape to cancel.
- Sync filter with the URL hash so the view survives refresh and can be shared.
- Move storage to an API with optimistic updates and rollback.
- How would you handle 10,000 todos? (Virtualize the list and memoize rows.)

### 14. Autocomplete with debounce, cancellation and keyboard navigation

**Requirements**

- Fetch suggestions as the user types, debounced. Cancel stale requests and cache results by query.
- Arrow keys move the highlight, Enter selects, Escape closes. Show loading, error and empty states.

**Design**

- State: `query`, `items`, `status`, `open`, `active` index. Debounced query comes from `useDebounce`.
- Tree: `Autocomplete` with an input and a listbox. Fetching is injected through `fetchOptions(query, signal)`.
- Events: input change, key down, option click (using `mousedown` with `preventDefault` so the input keeps focus and blur does not close the list first).

```jsx
import { useEffect, useId, useRef, useState } from 'react';
import { useDebounce } from './hooks.js';

// fetchOptions(query, signal) => Promise<string[]>
export default function Autocomplete({ fetchOptions, delay = 300, onSelect }) {
  const [query, setQuery] = useState('');
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | error
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const cache = useRef(new Map());
  const listId = useId();
  const debounced = useDebounce(query.trim(), delay);

  useEffect(() => {
    if (!debounced) {
      setItems([]);
      setStatus('idle');
      return;
    }
    if (cache.current.has(debounced)) {
      setItems(cache.current.get(debounced));
      setStatus('idle');
      return;
    }
    const ctrl = new AbortController();
    setStatus('loading');
    fetchOptions(debounced, ctrl.signal)
      .then((res) => {
        cache.current.set(debounced, res);
        setItems(res);
        setStatus('idle');
        setActive(-1);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setStatus('error');
      });
    return () => ctrl.abort(); // a newer query makes this response irrelevant
  }, [debounced, fetchOptions]);

  const choose = (value) => {
    setQuery(value);
    setOpen(false);
    onSelect?.(value);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setOpen(true);
      setActive((i) => (i + 1) % Math.max(items.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (i <= 0 ? items.length - 1 : i - 1));
    } else if (e.key === 'Enter' && open && active >= 0) {
      e.preventDefault();
      choose(items[active]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const showList = open && debounced && status !== 'loading' && items.length > 0;
  return (
    <div>
      <label htmlFor={`${listId}-input`}>Search</label>
      <input
        id={`${listId}-input`}
        role="combobox"
        aria-expanded={Boolean(showList)}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={showList && active >= 0 ? `${listId}-${active}` : undefined}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
      />
      {status === 'loading' && <span role="status">Loading...</span>}
      {status === 'error' && <span role="alert">Could not load suggestions</span>}
      <ul id={listId} role="listbox" hidden={!showList}>
        {showList &&
          items.map((item, i) => (
            <li
              key={item}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => e.preventDefault() /* keep input focus */}
              onClick={() => choose(item)}
            >
              {item}
            </li>
          ))}
      </ul>
      {open && debounced && status === 'idle' && items.length === 0 && <p>No results</p>}
    </div>
  );
}
```

**Accessibility notes**

- Follows the ARIA combobox pattern: `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant` and `role="listbox"` with `role="option"` items. Focus stays on the input.

**Follow-up questions**

- Highlight the matching substring safely (split the string, do not use `dangerouslySetInnerHTML`).
- Bound the cache size (LRU) and expire entries.
- Handle IME composition (`compositionstart` and `compositionend`) so that typing in Japanese does not trigger searches mid-composition.
- Scroll the active option into view in a long list.
- See the vanilla variant in problem 38.

### 15. Infinite scroll and pagination

**Requirements**

- Load pages as the user nears the end of the list. Prevent duplicate loads, show loading and end states, offer retry on failure.
- Also build classic pagination controls.

**Design**

- State: `items`, `page`, `hasMore`, `loading`, `error`. An `inFlight` ref blocks duplicate calls from the observer.
- Tree: list, sentinel `div` at the bottom, status messages.
- Events: sentinel intersects (load next), retry click. `rootMargin` starts loading before the sentinel is visible.

```jsx
import { useCallback, useEffect, useRef, useState } from 'react';

// fetchPage(page) => Promise<{ items: {id,title}[], hasMore: boolean }>
export default function InfiniteList({ fetchPage }) {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const inFlight = useRef(false); // guards against double fire from the observer

  const load = useCallback(async () => {
    if (inFlight.current) return;
    inFlight.current = true;
    setLoading(true);
    setError(null);
    try {
      const res = await fetchPage(page);
      setItems((prev) => [...prev, ...res.items]);
      setHasMore(res.hasMore);
      setPage((p) => p + 1);
    } catch (e) {
      setError(e); // user can retry; page is unchanged
    } finally {
      inFlight.current = false;
      setLoading(false);
    }
  }, [fetchPage, page]);

  const sentinel = useRef(null);
  useEffect(() => {
    const node = sentinel.current;
    if (!node || !hasMore || error) return;
    const io = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && load(),
      { rootMargin: '200px' } // start loading before the user reaches the end
    );
    io.observe(node);
    return () => io.disconnect();
  }, [load, hasMore, error]);

  return (
    <div>
      <ul>
        {items.map((it) => (
          <li key={it.id}>{it.title}</li>
        ))}
      </ul>
      {error && (
        <p role="alert">
          Failed to load. <button onClick={load}>Retry</button>
        </p>
      )}
      {loading && <p role="status">Loading...</p>}
      {!hasMore && <p>End of list</p>}
      <div ref={sentinel} aria-hidden="true" style={{ height: 1 }} />
    </div>
  );
}

// Classic pagination variant: page number is the source of truth.
export function Pager({ total, pageSize, page, onChange }) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  return (
    <nav aria-label="Pagination">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)}>Prev</button>
      <span aria-live="polite">Page {page} of {pages}</span>
      <button disabled={page >= pages} onClick={() => onChange(page + 1)}>Next</button>
    </nav>
  );
}
```

**Accessibility notes**

- Infinite scroll hides the footer and traps keyboard users in an endless list. Offer a "Load more" button as an alternative, or use pagination. Announce loading with `role="status"`.

**Follow-up questions**

- Cursor-based versus offset pagination: what breaks with offset when items are inserted? (Duplicates and skipped rows.)
- Keep scroll position when navigating away and back.
- Window the DOM once thousands of items are loaded (see problem 30).
- Prepend items (chat history) without scroll jumping.

### 16. Star rating

**Requirements**

- Configurable number of stars, hover preview, click to select, click again to clear, keyboard support.

**Design**

- State: `value` is controlled by the parent. `hover` is local. The displayed value is `hover || value`.
- Tree: a `radiogroup` containing one button per star.
- Events: mouse enter and leave, click, arrow keys.

```jsx
import { useState } from 'react';

export function StarRating({ value, onChange, max = 5, label = 'Rating' }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;

  const onKeyDown = (e) => {
    let next = value;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') next = Math.min(max, value + 1);
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') next = Math.max(1, value - 1);
    else return;
    e.preventDefault();
    onChange(next);
    // move focus to the newly selected star (roving tabindex)
    e.currentTarget.querySelector(`[data-star="${next}"]`)?.focus();
  };

  return (
    <div role="radiogroup" aria-label={label} onKeyDown={onKeyDown} onMouseLeave={() => setHover(0)}>
      {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          data-star={n}
          aria-checked={value === n}
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
          tabIndex={value === n || (value === 0 && n === 1) ? 0 : -1}
          onMouseEnter={() => setHover(n)}
          onClick={() => onChange(value === n ? 0 : n)} // click again to clear
          style={{ color: n <= shown ? 'gold' : '#999', background: 'none', border: 0, fontSize: 24 }}
        >
          {n <= shown ? '\u2605' : '\u2606'}
        </button>
      ))}
    </div>
  );
}

export default function Demo() {
  const [value, setValue] = useState(0);
  return (
    <div>
      <StarRating value={value} onChange={setValue} />
      <p>Selected: {value}</p>
    </div>
  );
}
```

**Accessibility notes**

- `radiogroup` and `radio` roles with `aria-checked`, a roving `tabIndex` and arrow-key movement. Each star has a text label ("3 stars").

**Follow-up questions**

- Support half stars (compare pointer x with the star width).
- Add a read-only mode that shows an average such as 3.7 using a clipped overlay.
- Make `max` and icons configurable through a render prop.

### 17. Accordion

**Requirements**

- Sections expand and collapse. Single-open or multi-open mode. Keyboard navigation between headers.

**Design**

- State: `open: Set<id>`. Single mode creates a new set containing only the toggled id.
- Tree: `Accordion` renders header button and region per item.
- Events: click toggle, Up, Down, Home and End moves focus.

```jsx
import { useId, useRef, useState } from 'react';

// items: [{ id, title, content }]
export default function Accordion({ items, multiple = false }) {
  const [open, setOpen] = useState(() => new Set());
  const base = useId();
  const buttons = useRef([]);

  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(multiple ? prev : []);
      if (prev.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const onKeyDown = (e, i) => {
    const last = items.length - 1;
    const target = { ArrowDown: i === last ? 0 : i + 1, ArrowUp: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    buttons.current[target]?.focus();
  };

  return (
    <div>
      {items.map((item, i) => {
        const isOpen = open.has(item.id);
        return (
          <div key={item.id}>
            <h3>
              <button
                ref={(el) => { buttons.current[i] = el; }}
                id={`${base}-h-${item.id}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-p-${item.id}`}
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                {item.title}
              </button>
            </h3>
            <div
              id={`${base}-p-${item.id}`}
              role="region"
              aria-labelledby={`${base}-h-${item.id}`}
              hidden={!isOpen}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
```

**Accessibility notes**

- Header is a `button` inside a heading, with `aria-expanded` and `aria-controls`. The panel is a `region` labelled by its header. Use `hidden` so collapsed content leaves the accessibility tree.

**Follow-up questions**

- Animate height without layout thrash (grid rows `0fr` to `1fr`, or measure once).
- Controlled mode with `openIds` and `onChange`.
- Deep-link: open the section matching `location.hash`.

### 18. Tabs

**Requirements**

- Tab list with panels, arrow-key navigation with wrap, Home and End, only the active panel mounted.

**Design**

- State: `selected` id. Refs map for focus management.
- Tree: `Tabs` renders a `tablist` of buttons and one `tabpanel` each.
- Events: click select, key down on the list.

```jsx
import { useId, useRef, useState } from 'react';

// tabs: [{ id, label, content }]
export default function Tabs({ tabs, initial = tabs[0]?.id }) {
  const [selected, setSelected] = useState(initial);
  const base = useId();
  const refs = useRef({});

  const onKeyDown = (e) => {
    const i = tabs.findIndex((t) => t.id === selected);
    const last = tabs.length - 1;
    const nextIndex = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[e.key];
    if (nextIndex === undefined) return;
    e.preventDefault();
    const next = tabs[nextIndex].id;
    setSelected(next); // automatic activation: focus moves selection
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Sections" onKeyDown={onKeyDown}>
        {tabs.map((t) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[t.id] = el; }}
            role="tab"
            id={`${base}-tab-${t.id}`}
            aria-selected={selected === t.id}
            aria-controls={`${base}-panel-${t.id}`}
            tabIndex={selected === t.id ? 0 : -1} // roving tabindex
            onClick={() => setSelected(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${base}-panel-${t.id}`}
          aria-labelledby={`${base}-tab-${t.id}`}
          hidden={selected !== t.id}
          tabIndex={0}
        >
          {selected === t.id && t.content /* mount only the active panel */}
        </div>
      ))}
    </div>
  );
}
```

**Accessibility notes**

- Roles `tablist`, `tab`, `tabpanel`, `aria-selected`, `aria-controls`, `aria-labelledby`, roving `tabIndex`. Arrow keys move focus and selection (automatic activation).

**Follow-up questions**

- Manual activation (focus moves, Enter or Space selects) for slow panels.
- Keep inactive panels mounted to preserve their state, and compare memory cost.
- Sync selected tab with the URL query string.
- Lazy-load panel code with `React.lazy`.

### 19. Modal dialog with focus trap and portal

**Requirements**

- Open and close, close on Escape and overlay click, trap focus inside, restore focus on close, lock page scroll, render above everything.

**Design**

- State: `open` lives in the parent. The modal owns the effect that wires listeners.
- Tree: portal into `document.body` renders overlay, then dialog panel.
- Events: Escape, Tab and Shift+Tab at the edges, overlay `mousedown`.

```jsx
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';

export function Modal({ open, onClose, title, children }) {
  const panel = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // lock background scroll
    panel.current?.querySelector(FOCUSABLE)?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') return onClose();
      if (e.key !== 'Tab') return;
      const nodes = panel.current.querySelectorAll(FOCUSABLE);
      if (nodes.length === 0) return e.preventDefault();
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.(); // restore focus to the trigger
    };
  }, [open, onClose]);

  if (!open) return null;
  return createPortal(
    <div
      className="overlay"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.5)', display: 'grid', placeItems: 'center' }}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        style={{ background: '#fff', padding: 16, minWidth: 280 }}
      >
        <h2 id={titleId}>{title}</h2>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body
  );
}

export default function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Open dialog</button>
      <Modal open={open} onClose={() => setOpen(false)} title="Confirm">
        <p>Are you sure?</p>
        <input aria-label="Reason" />
      </Modal>
    </>
  );
}
```

**Accessibility notes**

- `role="dialog"`, `aria-modal`, `aria-labelledby`. Initial focus goes to the first focusable element (or the least destructive action in confirmations). Focus returns to the trigger on close.

**Follow-up questions**

- Use the native `<dialog>` element with `showModal()` and compare (built-in focus trap and top layer, less styling control on older browsers).
- Mark the rest of the page `inert` instead of trapping focus manually.
- Stack nested modals. Handle scroll lock reference counting.
- Prevent layout shift when the scrollbar disappears (`scrollbar-gutter`).
- Vanilla variant in problem 39.

### 20. Toast notification system

**Requirements**

- `useToast().show(message, type)` from anywhere. Auto-dismiss, manual dismiss, pause on hover, cap the visible stack.

**Design**

- State: `toasts[]` in a provider. The context value is memoized (`show` and `dismiss` only), so consumers do not re-render when toasts change.
- Tree: `ToastProvider` renders children and a fixed live region of `ToastItem`s.
- Events: timer per item with remaining-time tracking, hover pause, dismiss click.

```jsx
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

const ToastContext = createContext(null);
export const useToast = () => useContext(ToastContext);

let nextId = 1;

export function ToastProvider({ children, duration = 3000, max = 4 }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => setToasts((l) => l.filter((t) => t.id !== id)), []);
  const show = useCallback(
    (message, type = 'info') => {
      const id = nextId++;
      setToasts((l) => [...l, { id, message, type }].slice(-max)); // cap the stack
      return id;
    },
    [max]
  );
  // stable value so consumers calling useToast() do not re-render on every toast
  const api = useMemo(() => ({ show, dismiss }), [show, dismiss]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div aria-live="polite" role="region" aria-label="Notifications" style={{ position: 'fixed', right: 16, bottom: 16 }}>
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} duration={duration} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

function ToastItem({ toast, duration, onDismiss }) {
  const [paused, setPaused] = useState(false);
  const remaining = useRef(duration);
  const startedAt = useRef(0);

  useEffect(() => {
    if (paused) return;
    startedAt.current = Date.now();
    const id = setTimeout(() => onDismiss(toast.id), remaining.current);
    return () => {
      clearTimeout(id);
      remaining.current -= Date.now() - startedAt.current; // keep the unused time while hovered
    };
  }, [paused, toast.id, onDismiss]);

  return (
    <div
      role={toast.type === 'error' ? 'alert' : 'status'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {toast.message}
      <button aria-label="Dismiss" onClick={() => onDismiss(toast.id)}>x</button>
    </div>
  );
}

export function Demo() {
  const { show } = useToast();
  return <button onClick={() => show('Saved', 'success')}>Save</button>;
}
```

**Accessibility notes**

- A polite live region announces new toasts. Errors use `role="alert"`. Do not auto-dismiss errors quickly; give users time to read. Keep a dismiss button reachable by keyboard.

**Follow-up questions**

- Provide an imperative API outside React (a store plus `useSyncExternalStore`, see problem 32).
- Animate enter and exit without leaving removed items in the DOM.
- Deduplicate identical messages and add an action button (Undo).
- Pause timers when the tab is hidden (`visibilitychange`).

### 21. Tooltip and popover positioning

**Requirements**

- Show on hover and focus, hide on blur and Escape, place above the anchor and flip below when there is no room, stay within the viewport.

**Design**

- State: `open`, `pos`. Position logic is a pure function `computePosition(anchorRect, tipRect, viewport)`.
- Tree: anchor wrapper with the child trigger, and a portal containing the tooltip.
- Events: mouse and focus events, Escape. Measure in `useLayoutEffect` so the first paint is already positioned.

```jsx
import { cloneElement, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const GAP = 8;

// Pure function: easy to unit test and to explain.
export function computePosition(anchor, tip, viewport, preferred = 'top') {
  const fitsTop = anchor.top - tip.height - GAP >= 0;
  const fitsBottom = anchor.bottom + tip.height + GAP <= viewport.height;
  const placement =
    preferred === 'top' ? (fitsTop || !fitsBottom ? 'top' : 'bottom') : fitsBottom || !fitsTop ? 'bottom' : 'top';
  const top = placement === 'top' ? anchor.top - tip.height - GAP : anchor.bottom + GAP;
  const centered = anchor.left + anchor.width / 2 - tip.width / 2;
  const left = Math.min(Math.max(centered, 4), viewport.width - tip.width - 4); // clamp to viewport
  return { top, left, placement };
}

export default function Tooltip({ text, children }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const anchorRef = useRef(null);
  const tipRef = useRef(null);
  const id = useId();

  useLayoutEffect(() => {
    if (!open) return;
    const a = anchorRef.current.getBoundingClientRect();
    const t = tipRef.current.getBoundingClientRect();
    setPos(computePosition(a, t, { width: window.innerWidth, height: window.innerHeight }));
  }, [open, text]);

  useLayoutEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const show = () => setOpen(true);
  const hide = () => setOpen(false);

  return (
    <>
      <span ref={anchorRef} onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
        {cloneElement(children, { 'aria-describedby': open ? id : undefined })}
      </span>
      {open &&
        createPortal(
          <div
            ref={tipRef}
            id={id}
            role="tooltip"
            style={{ position: 'fixed', top: pos.top, left: pos.left, background: '#222', color: '#fff', padding: '4px 8px' }}
          >
            {text}
          </div>,
          document.body
        )}
    </>
  );
}
```

**Accessibility notes**

- `role="tooltip"` linked through `aria-describedby`. It must show on keyboard focus, not only hover, and Escape should dismiss it. Tooltips must not contain interactive content; use a popover or dialog for that.

**Follow-up questions**

- Recompute on scroll and resize (listeners or `ResizeObserver`), throttled with `requestAnimationFrame`.
- Add left and right placements and an arrow.
- Use CSS anchor positioning and the Popover API where supported, and explain the fallback.
- Add show and hide delays to avoid flicker.

### 22. Nested comments with recursion

**Requirements**

- Show a tree of replies to any depth. Reply at any level, collapse a thread, add top-level comments.

**Design**

- State: flat normalized array `{id, parentId, author, text}`. A `Map<parentId, children[]>` is derived with `useMemo`.
- Tree: `Comments`, `CommentList`, `CommentNode` (recursive), `ReplyForm`.
- Events: reply toggle, submit, collapse toggle. Local UI state (collapsed, replying) lives in the node.

```jsx
import { useMemo, useState } from 'react';

// Flat, normalized storage: [{ id, parentId|null, author, text }]
const seed = [
  { id: 1, parentId: null, author: 'Asha', text: 'First!' },
  { id: 2, parentId: 1, author: 'Ravi', text: 'Welcome' },
  { id: 3, parentId: 2, author: 'Asha', text: 'Thanks' },
  { id: 4, parentId: null, author: 'Meera', text: 'Nice post' },
];

export default function Comments({ initial = seed }) {
  const [comments, setComments] = useState(initial);
  const [nextId, setNextId] = useState(() => Math.max(0, ...initial.map((c) => c.id)) + 1);

  const childrenOf = useMemo(() => {
    const map = new Map();
    for (const c of comments) {
      const list = map.get(c.parentId) ?? [];
      list.push(c);
      map.set(c.parentId, list);
    }
    return map;
  }, [comments]);

  const add = (parentId, text) => {
    setComments((l) => [...l, { id: nextId, parentId, author: 'You', text }]);
    setNextId((n) => n + 1);
  };

  return (
    <section aria-label="Comments">
      <ReplyForm label="Add comment" onSubmit={(t) => add(null, t)} />
      <CommentList items={childrenOf.get(null) ?? []} childrenOf={childrenOf} onReply={add} />
    </section>
  );
}

function CommentList({ items, childrenOf, onReply }) {
  return (
    <ul>
      {items.map((c) => (
        <CommentNode key={c.id} comment={c} childrenOf={childrenOf} onReply={onReply} />
      ))}
    </ul>
  );
}

function CommentNode({ comment, childrenOf, onReply }) {
  const [collapsed, setCollapsed] = useState(false);
  const [replying, setReplying] = useState(false);
  const kids = childrenOf.get(comment.id) ?? [];

  return (
    <li>
      <strong>{comment.author}</strong>: {comment.text}
      <button aria-expanded={!collapsed} onClick={() => setCollapsed((c) => !c)}>
        {collapsed ? `Show replies (${kids.length})` : 'Hide replies'}
      </button>
      <button onClick={() => setReplying((r) => !r)}>Reply</button>
      {replying && (
        <ReplyForm
          label={`Reply to ${comment.author}`}
          onSubmit={(t) => {
            onReply(comment.id, t);
            setReplying(false);
          }}
        />
      )}
      {!collapsed && kids.length > 0 && (
        <CommentList items={kids} childrenOf={childrenOf} onReply={onReply} />
      )}
    </li>
  );
}

function ReplyForm({ label, onSubmit }) {
  const [text, setText] = useState('');
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim()) return;
        onSubmit(text.trim());
        setText('');
      }}
    >
      <input aria-label={label} value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit">Post</button>
    </form>
  );
}
```

**Accessibility notes**

- Nested `ul` and `li` expose the hierarchy. The collapse button uses `aria-expanded`. Reply inputs have labels naming the parent author.

**Follow-up questions**

- Cap indentation at a maximum depth and add a "continue thread" link.
- Load replies lazily per thread.
- Optimistic add with rollback on API failure.
- Compare nested storage with normalized storage for edits and deletes.

### 23. File and folder tree explorer

**Requirements**

- Render nested folders and files. Expand and collapse folders, select a node, folders sorted first.

**Design**

- State: each folder node owns its `open` flag (local). The selected path is lifted to the root.
- Tree: `FileTree`, recursive `Node`.
- Events: click (toggle and select), Right arrow expands, Left arrow collapses.

```jsx
import { useState } from 'react';

const data = {
  name: 'root',
  children: [
    { name: 'src', children: [{ name: 'index.js' }, { name: 'components', children: [{ name: 'App.jsx' }] }] },
    { name: 'package.json' },
  ],
};

export default function FileTree({ root = data, onSelect }) {
  const [selected, setSelected] = useState(null);
  return (
    <ul role="tree" aria-label="Files">
      <Node node={root} path="root" depth={0} selected={selected} onPick={(p, n) => { setSelected(p); onSelect?.(n); }} />
    </ul>
  );
}

function Node({ node, path, depth, selected, onPick }) {
  const isFolder = Array.isArray(node.children);
  const [open, setOpen] = useState(depth === 0);

  const onKeyDown = (e) => {
    if (!isFolder) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); setOpen(true); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); setOpen(false); }
  };

  return (
    <li role="treeitem" aria-expanded={isFolder ? open : undefined} aria-selected={selected === path}>
      <button
        onClick={() => {
          if (isFolder) setOpen((o) => !o);
          onPick(path, node);
        }}
        onKeyDown={onKeyDown}
      >
        {isFolder ? (open ? '[-] ' : '[+] ') : ''}
        {node.name}
      </button>
      {isFolder && open && (
        <ul role="group">
          {[...node.children]
            .sort((a, b) => Number(Array.isArray(b.children)) - Number(Array.isArray(a.children)) || a.name.localeCompare(b.name))
            .map((child) => (
              <Node key={child.name} node={child} path={`${path}/${child.name}`} depth={depth + 1} selected={selected} onPick={onPick} />
            ))}
        </ul>
      )}
    </li>
  );
}
```

**Accessibility notes**

- Roles `tree`, `treeitem`, `group` with `aria-expanded` and `aria-selected`. A production tree uses a roving tabindex and Up and Down arrows across visible nodes; mention this even if you do not build it.

**Follow-up questions**

- Add, rename and delete nodes (immutable deep update by path).
- Keep expanded state when data reloads (store expanded paths in the root).
- Virtualize a tree with 50,000 nodes by flattening visible nodes into a list.
- Search with auto-expansion of matching ancestors.

### 24. Data table with sorting, filtering and pagination

**Requirements**

- Column sorting (asc, desc), global text filter, pagination, empty state. Columns configured by props.

**Design**

- State: `filter`, `sort {key, dir}`, `page`. Processed rows are derived with `useMemo` in the order filter, sort, paginate.
- Tree: `DataTable` with header cells, body rows, pager.
- Events: header click, filter input (reset to page 1), pager clicks.

```jsx
import { useMemo, useState } from 'react';

// columns: [{ key, label, sortable?, type?: 'string'|'number' }]
export default function DataTable({ columns, rows, pageSize = 5 }) {
  const [filter, setFilter] = useState('');
  const [sort, setSort] = useState({ key: null, dir: 'asc' });
  const [page, setPage] = useState(1);

  const processed = useMemo(() => {
    const q = filter.trim().toLowerCase();
    let out = q
      ? rows.filter((r) => columns.some((c) => String(r[c.key]).toLowerCase().includes(q)))
      : rows;
    if (sort.key) {
      const col = columns.find((c) => c.key === sort.key);
      const sign = sort.dir === 'asc' ? 1 : -1;
      out = [...out].sort((a, b) =>
        col.type === 'number'
          ? (a[sort.key] - b[sort.key]) * sign
          : String(a[sort.key]).localeCompare(String(b[sort.key])) * sign
      );
    }
    return out;
  }, [rows, columns, filter, sort]);

  const pages = Math.max(1, Math.ceil(processed.length / pageSize));
  const safePage = Math.min(page, pages);
  const slice = processed.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (key) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' }));

  return (
    <div>
      <label>
        Filter
        <input value={filter} onChange={(e) => { setFilter(e.target.value); setPage(1); }} />
      </label>
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th
                key={c.key}
                scope="col"
                aria-sort={sort.key === c.key ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}
              >
                {c.sortable ? <button onClick={() => toggleSort(c.key)}>{c.label}</button> : c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {slice.map((r) => (
            <tr key={r.id}>
              {columns.map((c) => (
                <td key={c.key}>{r[c.key]}</td>
              ))}
            </tr>
          ))}
          {slice.length === 0 && (
            <tr><td colSpan={columns.length}>No matching rows</td></tr>
          )}
        </tbody>
      </table>
      <button disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>Prev</button>
      <span aria-live="polite">Page {safePage} of {pages}</span>
      <button disabled={safePage >= pages} onClick={() => setPage(safePage + 1)}>Next</button>
    </div>
  );
}
```

**Accessibility notes**

- Real `table`, `th scope="col"` and `aria-sort`. Sort controls are buttons. The page indicator is a polite live region.

**Follow-up questions**

- Server-side sorting, filtering and pagination: what changes? (Debounce, query params, loading state, total count.)
- Column resizing, sticky headers, row selection with shift-click ranges.
- Sort stability and locale-aware, numeric-aware string comparison (`Intl.Collator`).
- Virtualize 100,000 rows.

### 25. Image carousel

**Requirements**

- Previous and next buttons, dot indicators, wraparound, optional autoplay that pauses on hover and focus, keyboard arrows.

**Design**

- State: `index`, `paused`. Autoplay is an effect keyed on `paused` and the interval.
- Tree: viewport with a flex track translated by `-index * 100%`, controls, dots.
- Events: button clicks, arrow keys, hover and focus pause.

```jsx
import { useEffect, useState } from 'react';

// slides: [{ src, alt }]
export default function Carousel({ slides, autoPlayMs = 0 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const go = (i) => setIndex(((i % count) + count) % count); // wraps both directions

  useEffect(() => {
    if (!autoPlayMs || paused || count < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), autoPlayMs);
    return () => clearInterval(id);
  }, [autoPlayMs, paused, count]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(index + 1);
    if (e.key === 'ArrowLeft') go(index - 1);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Gallery"
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div style={{ overflow: 'hidden' }}>
        <div
          style={{ display: 'flex', transform: `translateX(-${index * 100}%)`, transition: 'transform .3s' }}
          aria-live={autoPlayMs && !paused ? 'off' : 'polite'}
        >
          {slides.map((s, i) => (
            <figure
              key={s.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={i !== index}
              style={{ flex: '0 0 100%', margin: 0 }}
            >
              <img src={s.src} alt={s.alt} loading={i === 0 ? 'eager' : 'lazy'} width="100%" />
            </figure>
          ))}
        </div>
      </div>
      <button aria-label="Previous slide" onClick={() => go(index - 1)}>&lt;</button>
      <button aria-label="Next slide" onClick={() => go(index + 1)}>&gt;</button>
      <div role="group" aria-label="Choose slide">
        {slides.map((s, i) => (
          <button key={s.src} aria-label={`Go to slide ${i + 1}`} aria-current={i === index} onClick={() => go(i)} />
        ))}
      </div>
    </section>
  );
}
```

**Accessibility notes**

- `aria-roledescription="carousel"` and slide groups labelled "n of m". Autoplay must be pausable and should stop on focus. Off-screen slides use `aria-hidden`. Respect `prefers-reduced-motion` by disabling autoplay.

**Follow-up questions**

- Touch swipe with pointer events and a drag threshold.
- Infinite loop without a visible jump (clone first and last slides).
- Lazy-load images and preload the next one.
- Vanilla variant in problem 40.

### 26. Tic-tac-toe

**Requirements**

- Two players alternate, detect win and draw, highlight the winning line, reset, and jump back to any previous move.

**Design**

- State: `history` (array of boards) and `step`. The next player, winner and draw are derived. Playing after time travel truncates the future.
- Tree: `TicTacToe` with a board of nine buttons and a move list.
- Events: cell click, history click, reset.

```jsx
import { useState } from 'react';

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export function calculateWinner(cells) {
  for (const [a, b, c] of LINES) {
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) return { player: cells[a], line: [a, b, c] };
  }
  return null;
}

export default function TicTacToe() {
  // history[i] is the board after i moves; "step" allows time travel
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [step, setStep] = useState(0);

  const cells = history[step];
  const winner = calculateWinner(cells);
  const isDraw = !winner && cells.every(Boolean);
  const next = step % 2 === 0 ? 'X' : 'O'; // derived, not stored

  const play = (i) => {
    if (cells[i] || winner) return;
    const board = cells.slice();
    board[i] = next;
    setHistory([...history.slice(0, step + 1), board]); // playing after time travel drops the future
    setStep(step + 1);
  };

  const status = winner ? `Winner: ${winner.player}` : isDraw ? 'Draw' : `Next: ${next}`;

  return (
    <div>
      <p role="status">{status}</p>
      <div role="grid" aria-label="Board" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 60px)' }}>
        {cells.map((value, i) => (
          <button
            key={i}
            role="gridcell"
            aria-label={`Cell ${i + 1}${value ? `, ${value}` : ', empty'}`}
            onClick={() => play(i)}
            style={{ height: 60, fontWeight: winner?.line.includes(i) ? 'bold' : 'normal' }}
          >
            {value}
          </button>
        ))}
      </div>
      <ol>
        {history.map((_, i) => (
          <li key={i}>
            <button onClick={() => setStep(i)} aria-current={i === step}>
              {i === 0 ? 'Go to start' : `Go to move ${i}`}
            </button>
          </li>
        ))}
      </ol>
      <button onClick={() => { setHistory([Array(9).fill(null)]); setStep(0); }}>Reset</button>
    </div>
  );
}
```

**Accessibility notes**

- Each cell has a label with its index and content. The status line is a live region. Disable moves after the game ends by ignoring clicks, and keep buttons focusable so state is readable.

**Follow-up questions**

- Generalize to an N by N board with K in a row (compute lines from N and K).
- Add an AI opponent (minimax with alpha-beta pruning).
- Make it multiplayer with a WebSocket and server-authoritative moves.

### 27. Multi-step form with validation

**Requirements**

- Several steps with per-step validation, back and next without losing data, review step, submit and success state.

**Design**

- State: `step`, `values`, `errors`, `done`. Steps are data: fields plus a pure `validate(values)` that returns an error map.
- Tree: `MultiStepForm` renders the current step's fields, or the review screen.
- Events: field change, next (validate, then advance), back, submit.

```jsx
import { useState } from 'react';

// Each step declares its fields and a pure validator returning { field: message }.
const steps = [
  {
    title: 'Account',
    fields: [{ name: 'email', label: 'Email', type: 'email' }, { name: 'password', label: 'Password', type: 'password' }],
    validate: (v) => ({
      ...(/^\S+@\S+\.\S+$/.test(v.email) ? {} : { email: 'Enter a valid email' }),
      ...(v.password.length >= 8 ? {} : { password: 'At least 8 characters' }),
    }),
  },
  {
    title: 'Profile',
    fields: [{ name: 'name', label: 'Full name', type: 'text' }, { name: 'age', label: 'Age', type: 'number' }],
    validate: (v) => ({
      ...(v.name.trim() ? {} : { name: 'Name is required' }),
      ...(Number(v.age) >= 18 ? {} : { age: 'Must be 18 or older' }),
    }),
  },
];

export default function MultiStepForm({ onSubmit = () => {} }) {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState({ email: '', password: '', name: '', age: '' });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const review = step === steps.length;
  const current = steps[step];

  const next = (e) => {
    e.preventDefault();
    const errs = current.validate(values);
    setErrors(errs);
    if (Object.keys(errs).length === 0) setStep((s) => s + 1);
  };

  if (done) return <p role="status">Thanks, {values.name}!</p>;

  if (review) {
    return (
      <div>
        <h2>Review</h2>
        <dl>
          <dt>Email</dt><dd>{values.email}</dd>
          <dt>Name</dt><dd>{values.name}</dd>
          <dt>Age</dt><dd>{values.age}</dd>
        </dl>
        <button onClick={() => setStep(step - 1)}>Back</button>
        <button onClick={() => { onSubmit(values); setDone(true); }}>Submit</button>
      </div>
    );
  }

  return (
    <form onSubmit={next} noValidate>
      <p>Step {step + 1} of {steps.length}</p>
      <h2>{current.title}</h2>
      {current.fields.map((f) => (
        <div key={f.name}>
          <label htmlFor={f.name}>{f.label}</label>
          <input
            id={f.name}
            type={f.type}
            value={values[f.name]}
            aria-invalid={Boolean(errors[f.name])}
            aria-describedby={errors[f.name] ? `${f.name}-err` : undefined}
            onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
          />
          {errors[f.name] && <span id={`${f.name}-err`} role="alert">{errors[f.name]}</span>}
        </div>
      ))}
      {step > 0 && <button type="button" onClick={() => { setErrors({}); setStep(step - 1); }}>Back</button>}
      <button type="submit">Next</button>
    </form>
  );
}
```

**Accessibility notes**

- Inputs have labels, `aria-invalid` and `aria-describedby` pointing at the error. Errors use `role="alert"`. Move focus to the first invalid field on failure and to the step heading on step change (mention or add).

**Follow-up questions**

- Validate on blur and on change after the first error, not on every keystroke from the start.
- Persist draft data so a refresh does not lose it.
- Share the validation schema with the server. Compare with form libraries and schema validators such as Zod.
- Conditional steps based on earlier answers.
- Prevent double submit and handle server-side field errors.

### 28. OTP input

**Requirements**

- N single-digit boxes, auto-advance, backspace goes back, paste fills all boxes, digits only, callback when complete.

**Design**

- State: `digits: string[]`. Refs array for focus movement.
- Tree: group with N inputs.
- Events: change, key down (Backspace, arrows), paste on the group, focus selects the content.

```jsx
import { useRef, useState } from 'react';

export default function OtpInput({ length = 6, onComplete }) {
  const [digits, setDigits] = useState(Array(length).fill(''));
  const refs = useRef([]);

  const commit = (next) => {
    setDigits(next);
    if (next.every(Boolean)) onComplete?.(next.join(''));
  };

  const onChange = (i, e) => {
    const v = e.target.value.replace(/\D/g, '').slice(-1); // keep the last typed digit
    const next = digits.slice();
    next[i] = v;
    commit(next);
    if (v && i < length - 1) refs.current[i + 1].focus();
  };

  const onKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) refs.current[i - 1].focus();
    if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1].focus();
    if (e.key === 'ArrowRight' && i < length - 1) refs.current[i + 1].focus();
  };

  const onPaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, length);
    if (!pasted) return;
    const next = Array.from({ length }, (_, i) => pasted[i] ?? '');
    commit(next);
    refs.current[Math.min(pasted.length, length - 1)].focus();
  };

  return (
    <div role="group" aria-label="One-time code" onPaste={onPaste}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          value={d}
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          aria-label={`Digit ${i + 1} of ${length}`}
          maxLength={2}
          onChange={(e) => onChange(i, e)}
          onKeyDown={(e) => onKeyDown(i, e)}
          onFocus={(e) => e.target.select()}
          style={{ width: 32, textAlign: 'center' }}
        />
      ))}
    </div>
  );
}
```

**Accessibility notes**

- Each box has a label ("Digit 2 of 6"). `inputMode="numeric"` raises the numeric keypad and `autoComplete="one-time-code"` enables SMS autofill on mobile. Do not use `type="number"`; it strips leading zeros and adds spinners.

**Follow-up questions**

- Support the Web OTP API (`navigator.credentials.get({ otp })`) for SMS auto-read.
- Single hidden input pattern, with boxes as a visual layer. What does it simplify?
- Resend countdown with throttling and attempt limits.

### 29. Drag-and-drop list reorder

**Requirements**

- Reorder items by dragging, with a visual drop indicator. Provide a keyboard alternative.

**Design**

- State: `items`, `dragIndex`, `overIndex`. A pure `move(list, from, to)` does the reorder.
- Tree: list of draggable rows with move buttons.
- Events: `dragstart`, `dragover` (must call `preventDefault`), `drop`, `dragend`.

```jsx
import { useState } from 'react';

export const move = (list, from, to) => {
  if (from === to || to < 0 || to >= list.length) return list;
  const next = list.slice();
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next;
};

export default function DragList({ initial = ['Design', 'Build', 'Test', 'Ship'] }) {
  const [items, setItems] = useState(initial);
  const [dragIndex, setDragIndex] = useState(null);
  const [overIndex, setOverIndex] = useState(null);
  const [announce, setAnnounce] = useState('');

  const reorder = (from, to) => {
    setItems((l) => move(l, from, to));
    setAnnounce(`${items[from]} moved to position ${to + 1} of ${items.length}`);
  };

  return (
    <div>
      <ul>
        {items.map((item, i) => (
          <li
            key={item}
            draggable
            onDragStart={(e) => {
              setDragIndex(i);
              if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
            }}
            onDragOver={(e) => {
              e.preventDefault(); // required to allow dropping
              setOverIndex(i);
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (dragIndex !== null) reorder(dragIndex, i);
              setDragIndex(null);
              setOverIndex(null);
            }}
            onDragEnd={() => {
              setDragIndex(null);
              setOverIndex(null);
            }}
            style={{ opacity: dragIndex === i ? 0.4 : 1, borderTop: overIndex === i && dragIndex !== i ? '2px solid blue' : '2px solid transparent' }}
          >
            {item}
            {/* Keyboard and screen-reader alternative: drag is not accessible by itself */}
            <button aria-label={`Move ${item} up`} disabled={i === 0} onClick={() => reorder(i, i - 1)}>up</button>
            <button aria-label={`Move ${item} down`} disabled={i === items.length - 1} onClick={() => reorder(i, i + 1)}>down</button>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="sr-only">{announce}</p>
    </div>
  );
}
```

**Accessibility notes**

- Native drag and drop is not keyboard accessible. The up and down buttons are the keyboard path, and a live region announces the result.

**Follow-up questions**

- Touch support: HTML5 drag events do not fire on most touch devices; use pointer events.
- Drag between lists (Kanban). Store the source list and index, drop into the target list.
- Persist order with fractional indexing so one move updates one record.
- Compare with libraries such as dnd-kit.

### 30. Virtualized list

**Requirements**

- Render 100,000 rows smoothly. Only visible rows plus an overscan buffer exist in the DOM.

**Design**

- State: `scrollTop`. Derived: `start` and `end` indexes from `scrollTop`, `height` and `itemHeight`.
- Tree: scroll container, a spacer with total height, absolutely positioned rows.
- Events: scroll.

```jsx
import { useState } from 'react';

// Fixed row height keeps the math O(1): no measuring, no layout reads.
export default function VirtualList({ count, itemHeight = 32, height = 320, overscan = 5, renderItem }) {
  const [scrollTop, setScrollTop] = useState(0);

  const start = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const end = Math.min(count, Math.ceil((scrollTop + height) / itemHeight) + overscan);

  const rows = [];
  for (let i = start; i < end; i++) {
    rows.push(
      <div
        key={i}
        role="listitem"
        aria-setsize={count}
        aria-posinset={i + 1}
        style={{ position: 'absolute', top: i * itemHeight, height: itemHeight, left: 0, right: 0 }}
      >
        {renderItem(i)}
      </div>
    );
  }

  return (
    <div
      role="list"
      tabIndex={0}
      aria-label="Virtual list"
      style={{ height, overflowY: 'auto', position: 'relative' }}
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
    >
      {/* spacer gives the scrollbar the full height */}
      <div style={{ height: count * itemHeight, position: 'relative' }}>{rows}</div>
    </div>
  );
}

export function Demo() {
  return <VirtualList count={100000} renderItem={(i) => `Row ${i}`} />;
}
```

**Accessibility notes**

- The container is focusable so arrow keys can scroll. Rows set `aria-setsize` and `aria-posinset` so screen readers know the full list size. Find-in-page cannot see unrendered rows; call that out.

**Follow-up questions**

- Variable row heights: measure with `ResizeObserver` and keep a prefix-sum array, using binary search to find the start index.
- Window scroll (list in the page, not in a box) using `window.scrollY` and a container offset.
- Scroll to index, sticky headers, and keeping focus on a row that scrolls out.
- Replace the scroll listener with `requestAnimationFrame` batching to cut renders.

### 31. Undo and redo hook

**Requirements**

- `useHistory(initial)` returns the value, `set`, `undo`, `redo`, `canUndo` and `canRedo`. A new edit clears the redo stack. Ctrl or Cmd+Z and Shift+Z shortcuts.

**Design**

- State: reducer with `{ past[], present, future[] }`. Actions: `set`, `undo`, `redo`, `reset`. History is capped at 100 entries.
- Tree: `Editor` uses the hook with a textarea and two buttons.
- Events: change, button clicks, global keydown.

```jsx
import { useCallback, useEffect, useReducer } from 'react';

const initState = (present) => ({ past: [], present, future: [] });

function reducer(state, action) {
  switch (action.type) {
    case 'set': {
      if (Object.is(action.value, state.present)) return state;
      return { past: [...state.past, state.present].slice(-100), present: action.value, future: [] }; // new edit clears redo
    }
    case 'undo': {
      if (state.past.length === 0) return state;
      const past = state.past.slice(0, -1);
      return { past, present: state.past[state.past.length - 1], future: [state.present, ...state.future] };
    }
    case 'redo': {
      if (state.future.length === 0) return state;
      const [present, ...future] = state.future;
      return { past: [...state.past, state.present], present, future };
    }
    case 'reset':
      return initState(action.value);
    default:
      return state;
  }
}

export function useHistory(initial) {
  const [state, dispatch] = useReducer(reducer, initial, initState);
  const set = useCallback((value) => dispatch({ type: 'set', value }), []);
  const undo = useCallback(() => dispatch({ type: 'undo' }), []);
  const redo = useCallback(() => dispatch({ type: 'redo' }), []);
  return { value: state.present, set, undo, redo, canUndo: state.past.length > 0, canRedo: state.future.length > 0 };
}

export default function Editor() {
  const { value, set, undo, redo, canUndo, canRedo } = useHistory('');

  useEffect(() => {
    const onKey = (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'z') return;
      e.preventDefault();
      e.shiftKey ? redo() : undo();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [undo, redo]);

  return (
    <div>
      <textarea aria-label="Notes" value={value} onChange={(e) => set(e.target.value)} />
      <button disabled={!canUndo} onClick={undo}>Undo</button>
      <button disabled={!canRedo} onClick={redo}>Redo</button>
    </div>
  );
}
```

**Accessibility notes**

- Disabled buttons communicate availability. Browsers have native text undo in textareas; custom shortcuts must not break it unless you replace it deliberately (here the handler prevents the default to keep one history).

**Follow-up questions**

- Debounce text edits so each keystroke is not a history entry (group by time).
- Store patches instead of full snapshots to save memory.
- Persist history, or sync with collaborators (see CRDT and OT in the frontend system design guide).

### 32. Simple state store with useSyncExternalStore

**Requirements**

- A tiny `createStore` with `getState`, `setState` and `subscribe`, plus a `useStore(store, selector)` hook. Components re-render only when their selected slice changes.

**Design**

- State: lives outside React in a closure with a listener set. React subscribes with `useSyncExternalStore`, which avoids tearing under concurrent rendering.
- Tree: any components import the store and the hook.
- Events: `setState` notifies listeners only if the reference changed.

```jsx
import { useSyncExternalStore } from 'react';

export function createStore(initialState) {
  let state = initialState;
  const listeners = new Set();
  return {
    getState: () => state,
    setState(partial) {
      const next = typeof partial === 'function' ? partial(state) : partial;
      if (Object.is(next, state)) return;
      state = { ...state, ...next }; // new reference only when something changed
      listeners.forEach((l) => l());
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

// The selector must return a stable value (primitive or existing reference),
// otherwise useSyncExternalStore sees a "new" snapshot on every call and loops.
export function useStore(store, selector = (s) => s) {
  return useSyncExternalStore(store.subscribe, () => selector(store.getState()), () => selector(store.getState()));
}

export const counterStore = createStore({ count: 0, label: 'clicks' });

export function Counter() {
  const count = useStore(counterStore, (s) => s.count);
  return <button onClick={() => counterStore.setState((s) => ({ count: s.count + 1 }))}>Count: {count}</button>;
}

export function Label() {
  const label = useStore(counterStore, (s) => s.label); // does not re-render when count changes
  return <span>{label}</span>;
}
```

**Accessibility notes**

- None specific to the store. Mention that state shared this way still needs live regions for async updates.

**Follow-up questions**

- Why must a selector return a stable value? (A new object each call makes React see a changed snapshot and loop or re-render.) How does `useSyncExternalStoreWithSelector` or `shallow` equality help?
- Add middleware (logging, persistence) and devtools.
- Compare with Zustand, Redux and Context. When is Context enough? (Rarely changing values.)
- Server rendering: why is the third argument (`getServerSnapshot`) needed?

## More Practice Problems

These are outlines only. They reuse the patterns above and are not smoke-tested.

### 33. Stopwatch and countdown timer

Build `start`, `pause`, `reset` and lap controls. Keep `startTime` and accumulated elapsed time in refs and compute the display from `Date.now()` on each tick, so drift and background tab throttling do not accumulate error. Full examples are in [react/examples/timer-simple.jsx](../react/examples/timer-simple.jsx) and [react/examples/timer.md](../react/examples/timer.md), so they are not repeated here. Follow-ups: format with `Intl`, use `requestAnimationFrame` for smooth display, persist across refresh.

### 34. Traffic light

State: `current` index into a config array `[{color, duration}, ...]`. One effect sets a `setTimeout` for the current duration and advances `(i + 1) % n`, with cleanup on unmount. Render lights with `aria-label` for the active color and a live region for the status. Follow-ups: pedestrian button that requests a green phase, configurable sequences, a finite state machine with explicit transitions.

### 35. Progress bar queue

Click "Add bar" to add bars that fill over 2 seconds, with at most 3 running at once and the rest waiting. State: list of `{id, status}`. Derive running count. When a bar finishes, start the next waiting one. Animate with a CSS transition on `transform: scaleX()` triggered by a class, and use `onTransitionEnd` to finish. Use `role="progressbar"` with `aria-valuenow`. Follow-ups: pause, cancel, concurrency as a prop.

### 36. Dropdown and multi-select

State: `open`, `selected: Set`, `query`, `active`. Reuse the combobox pattern from problem 14 with `aria-multiselectable` on the listbox. Show selected values as removable chips with a Backspace shortcut to remove the last chip. Close on outside click through a `pointerdown` listener on `document`. Follow-ups: grouping, select all, async options, virtualized options.

### 37. Kanban board

State: `columns: { [id]: { title, cardIds } }` and `cards: { [id]: card }`. A drop moves a card id between `cardIds` arrays, using the reorder logic from problem 29 and a source column plus index in the drag payload. Add keyboard moves ("Move to next column"), live announcements and optimistic persistence. Follow-ups: WIP limits, swimlanes, virtualized columns, conflict handling when two users move the same card.

## Vanilla JavaScript Variants

Some companies disallow frameworks. These versions use plain DOM APIs and ES modules. The rules change: you own rendering, so avoid `innerHTML` with user or server data (use `textContent`), use event delegation for lists, and clean up listeners and timers in a `destroy`.

### 38. Autocomplete in vanilla JavaScript

**Requirements**

- Same behavior as problem 14: debounce, abort stale requests, keyboard navigation, ARIA combobox.

**Design**

- State: module-level variables `items`, `active`, `timer`, `controller`, plus a single `render()` that rebuilds the list.
- Events: `input` (debounce), `keydown` (arrows, Enter, Escape), one delegated `mousedown` on the list.

```js
// Usage: createAutocomplete(document.querySelector('#root'), { fetchOptions, delay: 300, onSelect })
export function createAutocomplete(root, { fetchOptions, delay = 300, onSelect = () => {} }) {
  root.innerHTML = `
    <input role="combobox" aria-expanded="false" aria-controls="ac-list" aria-autocomplete="list" aria-label="Search" />
    <ul id="ac-list" role="listbox" hidden></ul>`;
  const input = root.querySelector('input');
  const list = root.querySelector('ul');
  let items = [];
  let active = -1;
  let timer = null;
  let controller = null;

  const render = () => {
    list.innerHTML = '';
    items.forEach((text, i) => {
      const li = document.createElement('li');
      li.id = `ac-opt-${i}`;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', String(i === active));
      li.textContent = text; // textContent, never innerHTML, for server data
      list.appendChild(li);
    });
    const open = items.length > 0;
    list.hidden = !open;
    input.setAttribute('aria-expanded', String(open));
    if (active >= 0) input.setAttribute('aria-activedescendant', `ac-opt-${active}`);
    else input.removeAttribute('aria-activedescendant');
  };

  const choose = (i) => {
    input.value = items[i];
    onSelect(items[i]);
    items = [];
    active = -1;
    render();
  };

  const search = async (q) => {
    controller?.abort(); // cancel the in-flight request for the previous query
    controller = new AbortController();
    try {
      items = await fetchOptions(q, controller.signal);
      active = -1;
      render();
    } catch (e) {
      if (e.name !== 'AbortError') console.error(e);
    }
  };

  input.addEventListener('input', () => {
    clearTimeout(timer);
    const q = input.value.trim();
    if (!q) {
      controller?.abort();
      items = [];
      return render();
    }
    timer = setTimeout(() => search(q), delay);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') active = (active + 1) % Math.max(items.length, 1);
    else if (e.key === 'ArrowUp') active = active <= 0 ? items.length - 1 : active - 1;
    else if (e.key === 'Enter' && active >= 0) return choose(active);
    else if (e.key === 'Escape') items = [];
    else return;
    e.preventDefault();
    render();
  });

  // one delegated listener instead of one per option
  list.addEventListener('mousedown', (e) => {
    const li = e.target.closest('li');
    if (li) choose([...list.children].indexOf(li));
  });

  return { destroy: () => { clearTimeout(timer); controller?.abort(); root.innerHTML = ''; } };
}
```

**Accessibility notes**

- Same combobox attributes as the React version, updated in `render()`.

**Follow-up questions**

- How would you avoid rebuilding every `li` on each render? (Reuse nodes or diff by key.)
- How do you test it without a framework? (jsdom or Playwright, drive with real events.)

### 39. Modal in vanilla JavaScript

**Requirements**

- `openModal({ title, content })` returns `{ close }`. Focus trap, Escape, overlay click, restore focus, background hidden from assistive technology, scroll lock.

**Design**

- State: closure over the previously focused element and the list of sibling nodes marked `aria-hidden`.
- Events: document-level `keydown` added on open and removed on close, overlay `mousedown`.

```js
const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';

export function openModal({ title, content }) {
  const previouslyFocused = document.activeElement;

  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  overlay.innerHTML = `
    <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <h2 id="modal-title"></h2>
      <div class="body"></div>
      <button type="button" data-close>Close</button>
    </div>`;
  const dialog = overlay.querySelector('.dialog');
  overlay.querySelector('h2').textContent = title;
  overlay.querySelector('.body').append(content);

  // Hide the rest of the page from assistive tech while open.
  const siblings = [...document.body.children].filter((el) => el.getAttribute('aria-hidden') !== 'true');
  siblings.forEach((el) => el.setAttribute('aria-hidden', 'true'));
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  const focusables = () => dialog.querySelectorAll(FOCUSABLE);
  focusables()[0]?.focus();

  function close() {
    document.removeEventListener('keydown', onKey);
    overlay.remove();
    siblings.forEach((el) => el.removeAttribute('aria-hidden'));
    document.body.style.overflow = '';
    previouslyFocused?.focus?.();
  }

  function onKey(e) {
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    const nodes = focusables();
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  overlay.addEventListener('mousedown', (e) => {
    if (e.target === overlay || e.target.hasAttribute('data-close')) close();
  });
  document.addEventListener('keydown', onKey);
  return { close };
}
```

**Accessibility notes**

- `role="dialog"`, `aria-modal`, `aria-labelledby`. Setting `aria-hidden` on siblings is the fallback for browsers that lack `inert`; prefer `inert` when supported.

**Follow-up questions**

- Replace the manual trap with `<dialog>` and `showModal()`.
- Support multiple stacked dialogs and return focus correctly for each.

### 40. Carousel in vanilla JavaScript

**Requirements**

- Same behavior as problem 25: wraparound, dots, autoplay with pause on hover and focus, keyboard arrows.

**Design**

- State: `index` and the interval handle. `go(i)` updates the transform, `aria-hidden` and `aria-current`.
- Events: one delegated `click` listener on the root handles arrows and dots through `data-` attributes.

```js
// slides: [{ src, alt }]
export function createCarousel(root, slides, { autoPlayMs = 0 } = {}) {
  root.setAttribute('aria-roledescription', 'carousel');
  root.setAttribute('aria-label', 'Gallery');
  root.innerHTML = `
    <div class="viewport" style="overflow:hidden"><div class="track" style="display:flex;transition:transform .3s"></div></div>
    <button type="button" data-dir="-1" aria-label="Previous slide">&lt;</button>
    <button type="button" data-dir="1" aria-label="Next slide">&gt;</button>
    <div class="dots" role="group" aria-label="Choose slide"></div>`;
  const track = root.querySelector('.track');
  const dots = root.querySelector('.dots');
  let index = 0;
  let timer = null;

  slides.forEach((s, i) => {
    const fig = document.createElement('figure');
    fig.style.cssText = 'flex:0 0 100%;margin:0';
    fig.setAttribute('role', 'group');
    fig.setAttribute('aria-roledescription', 'slide');
    fig.setAttribute('aria-label', `${i + 1} of ${slides.length}`);
    const img = new Image();
    img.src = s.src;
    img.alt = s.alt;
    if (i > 0) img.loading = 'lazy';
    fig.append(img);
    track.append(fig);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.dataset.index = i;
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dots.append(dot);
  });

  function go(i) {
    index = ((i % slides.length) + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    [...track.children].forEach((f, n) => f.setAttribute('aria-hidden', String(n !== index)));
    [...dots.children].forEach((d, n) => d.setAttribute('aria-current', String(n === index)));
  }

  const start = () => {
    stop();
    if (autoPlayMs) timer = setInterval(() => go(index + 1), autoPlayMs);
  };
  const stop = () => clearInterval(timer);

  // event delegation: one listener handles arrows and dots
  root.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.dir) go(index + Number(btn.dataset.dir));
    else if (btn.dataset.index) go(Number(btn.dataset.index));
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(index + 1);
    if (e.key === 'ArrowLeft') go(index - 1);
  });
  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', start);

  go(0);
  start();
  return { go, destroy: stop };
}
```

**Accessibility notes**

- Same carousel semantics as the React version. Pause autoplay on `focusin`.

**Follow-up questions**

- Add touch swipe with pointer events.
- Use CSS scroll-snap and `IntersectionObserver` to track the current slide with less code.

### 41. Event delegation todo list

**Requirements**

- Same feature set as problem 13 without a framework: add, toggle, delete, filter, persist. Use delegation so the number of listeners does not grow with the list.

**Design**

- State: `todos` array and `filter`, persisted to `localStorage`. `render()` replaces the list children in one call.
- Events: one `submit` listener on the form, one `click` on the list (read `data-action` and `data-id`), one `click` on the filters.

```js
// Event delegation: three listeners on the container, regardless of list size.
export function createTodo(root, storageKey = 'vanilla-todos') {
  let todos = JSON.parse(localStorage.getItem(storageKey) || '[]');
  let filter = 'all';

  root.innerHTML = `
    <form><input name="title" aria-label="New todo" /><button type="submit">Add</button></form>
    <div class="filters" role="group" aria-label="Filter">
      <button data-filter="all">all</button>
      <button data-filter="active">active</button>
      <button data-filter="completed">completed</button>
    </div>
    <ul></ul>
    <p class="count" aria-live="polite"></p>`;
  const ul = root.querySelector('ul');

  const save = () => localStorage.setItem(storageKey, JSON.stringify(todos));

  function render() {
    const visible = todos.filter((t) => filter === 'all' || (filter === 'active' ? !t.done : t.done));
    ul.replaceChildren(
      ...visible.map((t) => {
        const li = document.createElement('li');
        li.dataset.id = t.id;
        li.innerHTML = '<label><input type="checkbox" data-action="toggle"><span></span></label><button data-action="delete">x</button>';
        li.querySelector('input').checked = t.done;
        li.querySelector('span').textContent = t.title; // safe against injected HTML
        li.querySelector('[data-action="delete"]').setAttribute('aria-label', `Delete ${t.title}`);
        return li;
      })
    );
    root.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
    root.querySelector('.count').textContent = `${todos.filter((t) => !t.done).length} items left`;
  }

  root.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = e.target.elements.title.value.trim();
    if (!title) return;
    todos.push({ id: crypto.randomUUID(), title, done: false });
    e.target.reset();
    save();
    render();
  });

  ul.addEventListener('click', (e) => {
    const action = e.target.dataset.action;
    const id = e.target.closest('li')?.dataset.id;
    if (!action || !id) return;
    if (action === 'delete') todos = todos.filter((t) => t.id !== id);
    if (action === 'toggle') todos = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    save();
    render();
  });

  root.querySelector('.filters').addEventListener('click', (e) => {
    if (e.target.dataset.filter) {
      filter = e.target.dataset.filter;
      render();
    }
  });

  render();
}
```

**Accessibility notes**

- Build text with `textContent`, so a title like `<b>x</b>` renders as text. Keep the live region for the count.
- Gotcha found while testing this solution: `form.title` returns the form's own `title` attribute, not the input named `title`. Read inputs through `form.elements.title`.

**Follow-up questions**

- Why does delegation work? (Events bubble. `event.target.closest()` finds the logical target.) Which events do not bubble? (`focus`, `blur`, `mouseenter`; use `focusin`, `focusout`, `mouseover`.)
- How would you update one row instead of re-rendering the whole list?
- Move to a small `html` template helper with escaping.

## Smoke-Test Status

The solutions were run in a temporary jsdom harness (Vitest, React 19, Testing Library, `user-event`), outside this repository. The harness and its results were deleted after the run.

| Problems | Status |
| --- | --- |
| 12 to 32 (all hooks and React solutions) | Smoke-tested: render, main interaction, keyboard path, one edge case each |
| 38 to 41 (vanilla variants) | Smoke-tested with jsdom and real DOM events |
| 33 to 37 (outlines) | Not built, not tested |

What the smoke tests do not cover: real browser layout (tooltip placement uses `getBoundingClientRect`, which is all zeros in jsdom, so only the pure `computePosition` function was checked), real `IntersectionObserver` and scrolling behavior (the observer was mocked and scroll events were dispatched manually), real drag-and-drop (synthetic events only), CSS and animations, and screen reader output. Run the code in a browser before relying on visual behavior.
