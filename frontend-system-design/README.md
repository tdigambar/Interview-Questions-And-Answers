# Frontend System Design Interview Guide

Frontend system design rounds ask you to design the client side of a product (a news feed, a chat app, a collaborative editor) in 45 to 60 minutes on a whiteboard or shared doc. The interviewer looks for structure, sound trade-offs and depth in the areas that matter for the product: rendering, data flow, performance, accessibility and failure handling. This guide gives a reusable framework, then 15 worked designs in the RADIO structure: Requirements, Architecture, Data model, Interface (API), Optimizations.

**Related:** [React](../react/README.md) · [JavaScript](../javascript/README.md) · [Web Performance](../web-performance/README.md) · [System Design](../system-design/README.md) · [Low-Level Design](../low-level-design/README.md) · [Study Guide](../study-guide/README.md) · [Machine Coding](../machine-coding/README.md)

For a senior or lead candidate, a strong answer also covers team and delivery concerns: ownership boundaries, rollout and rollback, observability and cost. Mention them briefly in each design.

## Table of Contents

- [Framework](#framework)
  - [1. The RADIO framework and a 45 minute plan](#1-the-radio-framework-and-a-45-minute-plan)
  - [2. Gathering requirements](#2-gathering-requirements)
  - [3. Rendering strategy](#3-rendering-strategy)
  - [4. Data fetching and caching layer](#4-data-fetching-and-caching-layer)
  - [5. State management choices](#5-state-management-choices)
  - [6. Component architecture and design system](#6-component-architecture-and-design-system)
  - [7. API design and contracts](#7-api-design-and-contracts)
  - [8. Performance budget and Core Web Vitals](#8-performance-budget-and-core-web-vitals)
  - [9. Accessibility and internationalization](#9-accessibility-and-internationalization)
  - [10. Security](#10-security)
  - [11. Error handling and observability](#11-error-handling-and-observability)
  - [12. Build, deploy and micro-frontends](#12-build-deploy-and-micro-frontends)
  - [13. Offline and sync](#13-offline-and-sync)
  - [14. Testing strategy](#14-testing-strategy)
- [Worked Designs](#worked-designs)
  - [15. News feed with infinite scroll and optimistic updates](#15-news-feed-with-infinite-scroll-and-optimistic-updates)
  - [16. Autocomplete and search](#16-autocomplete-and-search)
  - [17. Chat application](#17-chat-application)
  - [18. Image gallery with Pinterest layout](#18-image-gallery-with-pinterest-layout)
  - [19. Video player and streaming UI](#19-video-player-and-streaming-ui)
  - [20. Collaborative editor with CRDT or OT](#20-collaborative-editor-with-crdt-or-ot)
  - [21. E-commerce product listing and checkout](#21-e-commerce-product-listing-and-checkout)
  - [22. Dashboard with real-time charts](#22-dashboard-with-real-time-charts)
  - [23. Notification center](#23-notification-center)
  - [24. Design system and component library](#24-design-system-and-component-library)
  - [25. Micro-frontend shell](#25-micro-frontend-shell)
  - [26. Google-Docs-like offline-first app](#26-google-docs-like-offline-first-app)
  - [27. File uploader with resumable chunked upload](#27-file-uploader-with-resumable-chunked-upload)
  - [28. Social media story and reel viewer](#28-social-media-story-and-reel-viewer)
  - [29. Analytics SDK](#29-analytics-sdk)
- [Wrap-Up](#wrap-up)
  - [30. Common mistakes and a closing checklist](#30-common-mistakes-and-a-closing-checklist)

## Framework

### 1. The RADIO framework and a 45 minute plan

| Step | Minutes | What you produce |
| --- | --- | --- |
| Requirements | 5 to 8 | Functional scope, non-functional goals (latency, scale, devices, offline), out-of-scope list |
| Architecture | 10 | Component and data-flow diagram: client, edge, API, real-time channel, major modules |
| Data model | 5 | Entities, client store shape, normalization, what is cached and for how long |
| Interface | 8 | Component API, network API (REST, GraphQL or WebSocket), pagination and error contracts |
| Optimizations | 10 to 12 | Performance, accessibility, security, resilience, observability, with measured targets |

Drive the conversation: state your plan, then check in ("I will go deep on the data layer and real-time updates, is that the right focus?"). Pick two or three areas for depth rather than listing everything at the same level.

### 2. Gathering requirements

- Functional: which user flows, which platforms (web, mobile web, PWA), logged-in or anonymous, content types.
- Non-functional: first load target, interaction latency, expected users and data volume, offline needs, supported browsers and low-end devices, SEO need, accessibility level (WCAG 2.2 AA is a safe default), languages and RTL.
- Constraints: existing backend or API shape, team size, existing design system, deadlines.
- Write back a one-paragraph summary and the explicit out-of-scope list.

Useful numbers to ask for: daily active users, peak concurrent connections, items per list, average payload size, read to write ratio.

### 3. Rendering strategy

| Strategy | How it works | Best for | Watch out for |
| --- | --- | --- | --- |
| CSR | Empty shell, JavaScript builds the page | Authenticated apps, dashboards, editors | Slow first paint, no SEO without extra work |
| SSR | Server renders HTML per request, client hydrates | Personalized or fresh pages that need SEO | Server cost, TTFB, hydration cost |
| SSG | HTML built at deploy time, served from CDN | Docs, marketing, blogs | Rebuild time for large sites, stale content |
| ISR | SSG with background regeneration per page or on demand | Catalogs, news with moderate freshness | Cache invalidation, per-user data still client-side |
| Streaming SSR | Server flushes HTML in chunks with Suspense boundaries | Pages with a fast shell and slow data | Needs framework support, error boundaries for late failures |
| Islands and partial hydration | Static HTML with small interactive components hydrated on demand | Content sites with some interactivity | Cross-island state is harder |
| React Server Components | Components run on the server and send serialized output, no client JavaScript for them | Data-heavy read paths, smaller bundles | Client and server boundary rules, caching model |

A common answer for a product page: static or ISR shell from the CDN, server-streamed personalized sections, client-side interactivity for cart and filters. See [Next.js](../next/README.md) and [Web Performance](../web-performance/README.md) for details.

### 4. Data fetching and caching layer

- Server state (data owned by the backend) belongs in a query cache such as TanStack Query, SWR or Apollo, not in Redux. It gives deduplication, caching, background refetch and request cancellation. See [React Query](../react-query/README.md).
- Cache keys include every input of the request (`['feed', {filter, cursor}]`). Choose `staleTime` per data type: seconds for prices and inventory, minutes for profiles, hours for static config.
- Use stale-while-revalidate: show cached data immediately, refetch in the background, patch the UI when fresh data arrives.
- Mutations: optimistic update with rollback, then invalidate affected keys.
- Cache layers from the user outward: in-memory query cache, Service Worker or HTTP cache, CDN, API gateway cache, server cache. Name which layer owns which data.
- Prefetch on intent (hover, viewport proximity, route likelihood) and avoid request waterfalls by parallelizing independent calls or fetching in one query.
- Normalize entities when many views show the same record (a post appears in the feed and a profile), so one update changes every view.

### 5. State management choices

| State type | Examples | Tool |
| --- | --- | --- |
| Server cache | Feed, user, products | TanStack Query, SWR, Apollo cache |
| URL state | Filters, sort, page, selected tab | Router search params (shareable, back button works) |
| Local UI state | Open menu, input text | `useState`, `useReducer` |
| Shared client state | Theme, cart draft, wizard progress | Context for rarely changing values, Zustand or Redux Toolkit for frequent updates |
| Form state | Field values, validation | React Hook Form or controlled inputs plus schema |
| Persistent state | Drafts, offline queue | IndexedDB, localStorage |

Rules: keep state as close as possible to where it is used, derive instead of duplicating, and never copy server data into a global store without a reason. For React specifics see [React](../react/README.md) and [Redux](../redux/README.md).

### 6. Component architecture and design system

- Layers: design tokens (color, spacing, type), primitives (Button, Input), composites (DataTable, Modal), feature components, pages.
- Feature-sliced layout: `features/<name>/{ui,api,model}` with a public entry file, and lint rules to forbid reaching into another feature's internals.
- Container and presentational split, or hooks for logic and components for rendering. Props down, events up.
- Compound components and headless hooks for flexible primitives (a `useCombobox` hook plus styled wrappers).
- Document in Storybook, add visual regression tests and accessibility checks in CI, and version the package with semantic versioning.

### 7. API design and contracts

- REST: simple, cacheable at HTTP level, good with CDNs. Risk: over-fetching and many round trips on complex screens.
- GraphQL: client chooses fields, one round trip, strong types. Risks: caching is harder (use persisted queries and normalized caches), N+1 on the server, query cost limits needed.
- BFF (backend for frontend): a thin server per client type that aggregates services and shapes data for the UI. Useful when mobile and web need different payloads.
- Pagination: cursor-based for feeds and anything that changes (stable under inserts), offset for static, jump-to-page tables. Response shape: `{ items, nextCursor, hasMore }`.
- Contracts: an OpenAPI or GraphQL schema as the source of truth, generated TypeScript types, runtime validation at the boundary (Zod), and consumer-driven contract tests.
- Standard error shape `{ code, message, details }`, idempotency keys for mutations that can be retried, and `ETag` or version fields for conflict detection.
- Real-time: WebSocket for bidirectional, low-latency traffic (chat). Server-Sent Events for one-way streams, simpler and works through proxies. Long polling as a fallback.

### 8. Performance budget and Core Web Vitals

- Targets at the 75th percentile: LCP under 2.5 s, INP under 200 ms, CLS under 0.1. Add a JavaScript budget (for example 170 KB compressed for the initial route on mobile) and enforce it in CI.
- Loading: code splitting by route and by heavy component, preload the LCP image with `fetchpriority="high"`, preconnect to critical origins, compress with Brotli, serve through a CDN with immutable hashed assets.
- Rendering: avoid layout shift with explicit image dimensions and reserved space, virtualize long lists, move heavy work to Web Workers, split long tasks with `scheduler.yield()` or `setTimeout`.
- Interaction: debounce input, use `useTransition` for non-urgent updates, keep handlers short.
- Measure both ways: lab (Lighthouse CI on each pull request) and field (RUM through the `web-vitals` library, segmented by device and network). Details: [Web Performance](../web-performance/README.md) and [React Performance](../react/performance.md).

### 9. Accessibility and internationalization

- Accessibility: semantic HTML first, keyboard operability, visible focus, ARIA only where native elements fall short, color contrast 4.5:1, live regions for async updates, reduced-motion support, focus management on route change. Test with axe in CI and with a screen reader manually.
- i18n: externalize strings (ICU message format for plurals and gender), load locale bundles on demand, format dates, numbers and currency with `Intl`, support RTL with CSS logical properties (`margin-inline-start`), avoid string concatenation, and allow 30 to 40 percent text expansion in layouts.
- Locale routing (`/en/`, `/de/`), `hreflang` tags for SEO, and a fallback chain (`pt-BR` to `pt` to `en`).

### 10. Security

- XSS: React escapes by default. Never use `dangerouslySetInnerHTML` with untrusted content without a sanitizer (DOMPurify). Avoid `eval` and inline handlers. Enable Trusted Types where feasible.
- Content Security Policy: no `unsafe-inline`, use nonces or hashes for scripts, `frame-ancestors` to prevent clickjacking, report-uri for violations.
- Token storage: prefer `HttpOnly`, `Secure`, `SameSite=Lax` or `Strict` cookies for session or refresh tokens, so scripts cannot read them. If an access token must live in JavaScript, keep it in memory and short-lived, and refresh through a cookie. `localStorage` is readable by any injected script.
- CSRF: `SameSite` cookies plus anti-CSRF tokens for state-changing requests when using cookie auth.
- Other: subresource integrity for third-party scripts, dependency auditing, validate and encode untrusted URLs (`javascript:` links), CORS configured narrowly, and no secrets in the bundle (anything shipped to the browser is public). See [Security](../security/README.md).

### 11. Error handling and observability

- Error boundaries per feature area so one widget failure does not blank the page. Provide retry actions and fallback UI.
- Network: retry idempotent calls with exponential backoff and jitter, timeouts, offline detection, and clear user messages.
- Logging and monitoring: capture errors with source maps (Sentry style), breadcrumbs, release tags and user or session id, with PII scrubbed. Sample high-volume events.
- RUM: Core Web Vitals, route-change timings, API latency and error rates from the client's point of view.
- Feature flags: decouple deploy from release, enable gradual rollout by percentage or cohort, add a kill switch. Evaluate flags on the server or at the edge when possible to avoid flicker.
- A/B tests: stable bucketing by user id, exposure logging when the user actually sees the variant, guard metrics (errors, latency) alongside the target metric, no flicker (assign before render).
- Alerts on error-rate spikes and Web Vitals regressions after each release.

### 12. Build, deploy and micro-frontends

- Monorepo (pnpm workspaces with Turborepo or Nx): shared packages for UI, utilities and types, affected-only builds and a remote cache.
- CI pipeline: lint, type check, unit and component tests, build, bundle-size check, accessibility tests, Lighthouse CI, deploy preview per pull request, then end-to-end tests.
- Delivery: static assets on a CDN with content-hashed filenames and `Cache-Control: immutable`, HTML with short or no caching, atomic deploys, instant rollback, canary or percentage rollouts.
- Micro-frontends: split by business domain when many teams need independent deploys. Options: Module Federation, import maps with ES modules, or server-side composition. Costs: duplicated dependencies, inconsistent UX, shared-state complexity, harder performance control. Do not adopt for a single team. Design 25 shows the shell.

### 13. Offline and sync

- Service Worker caching strategies: cache-first for hashed static assets, stale-while-revalidate for API reads, network-first for HTML, and a custom offline fallback page.
- Local storage: IndexedDB (through Dexie or idb) for structured data and blobs. `localStorage` is synchronous and small. Request persistent storage and handle quota errors.
- Writes while offline: queue mutations in IndexedDB with client-generated ids and idempotency keys, replay in order when online (Background Sync where supported, otherwise on the `online` event and on app start).
- Conflicts: last-write-wins with timestamps for simple fields, field-level merge, version vectors, or CRDTs for collaborative text. Always show sync status in the UI.
- See designs 20 and 26.

### 14. Testing strategy

| Layer | Tool examples | What it covers |
| --- | --- | --- |
| Unit | Vitest or Jest | Pure logic, reducers, utilities, hooks |
| Component | Testing Library | User-visible behavior, accessibility queries |
| Contract | Pact, schema checks | Frontend and API agreement |
| Visual regression | Storybook with Chromatic or Playwright snapshots | Design system and key screens |
| End to end | Playwright | A few critical flows (login, checkout) against a preview environment |
| Accessibility | axe in unit and E2E tests | Automatic checks (about a third of issues) plus manual audits |
| Performance | Lighthouse CI, bundle budgets | Regressions per pull request |

Follow the testing trophy: many component tests, fewer E2E tests. Mock the network at the boundary (MSW) rather than mocking modules. Keep E2E tests stable by avoiding fixed waits.

## Worked Designs

### 15. News feed with infinite scroll and optimistic updates

**Requirements**

- Scroll an endless feed of posts with text and images, like and comment inline, create a post, and see new posts arrive. Mobile-first, LCP under 2.5 s, smooth scrolling on mid-range phones.
- Out of scope: ranking algorithm, ads, moderation.

**Architecture**

```mermaid
flowchart LR
  U[Browser] --> CDN[CDN and edge]
  CDN --> SSR[SSR shell with first page]
  U --> API[Feed API cursor]
  U --> WS[SSE or WebSocket new-post pings]
  API --> Cache[(Query cache)]
```

- Server renders the shell and the first 10 posts for fast LCP. The client takes over with a query cache, using `useInfiniteQuery` for subsequent pages.
- An `IntersectionObserver` sentinel prefetches the next page when the user is 2 to 3 screens away.
- A virtualized window (for example `@tanstack/react-virtual`) keeps only 20 to 30 posts in the DOM, since variable heights need measurement.

**Data model**

- Normalized entities: `posts[id]`, `users[id]`, `feedIds: string[]` plus `nextCursor`. A like toggles `posts[id].likedByMe` and `likeCount` in one place, so every view stays consistent.
- Post shape: `{ id, authorId, text, media: [{url, width, height, blurhash}], likeCount, likedByMe, commentCount, createdAt }`.

**Interface**

```text
GET  /feed?cursor=abc&limit=10 -> { items: Post[], nextCursor, hasMore }
PUT    /posts/:id/like         -> idempotent like
DELETE /posts/:id/like         -> idempotent unlike

Component: <Feed/> -> <PostCard post onLike onComment/> -> <PostMedia/> <ActionBar/>
```

- Cursor pagination keeps pages stable when new posts are inserted at the top.

**Optimizations**

- Optimistic like: update the cache immediately, send the request, roll back on failure with a toast, and invalidate to reconcile counts. Use the idempotent `PUT` and `DELETE` pair so retries are safe.
- New posts: show a "N new posts" pill instead of shifting content. Clicking it merges new items and scrolls to top.
- Images: `width` and `height` from the API to prevent layout shift, `srcset` with AVIF or WebP, blurhash placeholder, `loading="lazy"` except the first image.
- Preserve scroll position and cached pages on back navigation (keep the query cache and restore `scrollTop` using the virtualizer offset).
- Accessibility: use `role="feed"` with `role="article"` posts and `aria-posinset` and `aria-setsize`, a visible "Load more" fallback, and keyboard shortcuts with a documented toggle.
- Failure modes: page request fails, so show an inline retry at the bottom and keep earlier pages. Offline shows cached pages and disables posting.
- Observability: log time to first post, scroll jank (long animation frames), like failure rate.

### 16. Autocomplete and search

**Requirements**

- Typeahead suggestions in a search box, recent searches, keyboard navigation, results page. Target: suggestions appear within 100 ms of the keystroke being processed, handles 10,000 requests per second at the backend.

**Architecture**

- Component: input with a combobox and listbox, `useDebouncedValue`, a request manager that cancels stale calls and a client cache.
- Backend (for context): prefix index such as a trie or a search engine, plus edge caching of popular prefixes.

**Data model**

- Cache: `Map<prefix, {items, fetchedAt}>`, bounded with LRU eviction (for example 100 entries) and a TTL of a few minutes.
- Recent searches in `localStorage` (max 10, deduplicated, most recent first), kept apart from server suggestions.
- UI state: `{ query, status, items, activeIndex, open }`.

**Interface**

```text
GET /suggest?q=ap&limit=8 -> { query: "ap", items: [{ text, type, highlight }] }
<SearchBox onSubmit onSelect fetchSuggestions /> (controlled input, combobox ARIA)
```

- Echo `query` in the response so the client discards any response that does not match the current input.

**Optimizations**

- Debounce 150 to 300 ms, and also skip queries under 2 characters if the corpus is large. Abort the previous request with `AbortController`.
- Reuse results: if `ap` returned fewer than the limit, filter locally for `app` without a request.
- Warm the cache for the empty query (trending and recent) on focus. Prefetch the results page for the top suggestion on hover.
- HTTP caching: make suggestion URLs cacheable (`Cache-Control: public, max-age=60`) so the CDN absorbs popular prefixes.
- Highlight matches by splitting strings (never inject HTML). Handle IME composition and fast typing.
- Accessibility: ARIA combobox pattern (`aria-activedescendant`, live region announcing result count), Escape closes, Enter submits raw text when nothing is active.
- Failure modes: on error, keep the previous list and show a small message. Degrade to plain search submit.
- Metrics: keystroke to render latency, suggestion click-through rate, zero-result rate. Machine-coding version: [Machine Coding](../machine-coding/README.md).

### 17. Chat application

**Requirements**

- One-to-one and group chat, message history with scroll-back, delivery state (sending, sent, delivered, read), typing indicators, unread counts, multi-tab and multi-device. Messages arrive in real time and in order.

**Architecture**

```mermaid
sequenceDiagram
  participant C as Client
  participant G as WebSocket gateway
  participant S as Message service
  C->>G: send {clientId, convId, text}
  G->>S: persist
  S-->>G: ack {serverId, seq}
  G-->>C: ack, replaces pending message
  S-->>G: fan-out to other members
```

- A single WebSocket per client, multiplexed by conversation. Heartbeats every 25 s and reconnect with exponential backoff and jitter, then a catch-up request (`since seq`).
- HTTP for history pages and uploads. WebSocket for events. Fall back to SSE plus POST or long polling when sockets are blocked.

**Data model**

- `conversations[id] = { id, lastSeq, readSeq, unreadCount, members }`, `messages[convId] = Message[]`.
- Message: `{ clientId, serverId?, convId, seq?, senderId, text, status: 'pending' | 'sent' | 'delivered' | 'read' | 'failed', createdAt }`.
- Ordering: the server assigns a monotonically increasing `seq` per conversation. The client sorts by `seq`, with pending messages (no `seq`) shown at the bottom in creation order. Clock time is not trusted.

**Interface**

```text
WS  send:    { type: 'message.send', clientId, convId, text }
WS  receive: { type: 'message.new' | 'message.ack' | 'receipt' | 'typing', ... }
GET /conversations/:id/messages?before=seq&limit=30
POST /conversations/:id/read { upToSeq }
```

**Optimizations**

- Optimistic send: render immediately with `status: 'pending'`, replace by `clientId` on ack, mark failed with a retry button after a timeout. Retries reuse `clientId` so the server deduplicates.
- Gaps: if an incoming `seq` is greater than `lastSeq + 1`, fetch the missing range before rendering.
- Unread count: derive `lastSeq - readSeq`. Mark read when the last message is visible (IntersectionObserver) and the tab is focused, with a debounced `read` call. Sync the count across tabs through `BroadcastChannel`, or let the server push the count.
- Reverse infinite scroll: load older pages on scroll up while preserving scroll anchor (`overflow-anchor` or adjusting `scrollTop` by the added height). Virtualize long histories.
- Typing indicators: throttle to one event per 3 s, expire after 5 s. Presence is separate from messages and sampled.
- Accessibility: message list is a live region (`role="log"`), announce new messages politely, and keep the composer focused after send.
- Offline: queue sends in IndexedDB and flush on reconnect. Notifications through a Service Worker push.

### 18. Image gallery with Pinterest layout

**Requirements**

- Masonry grid of thousands of images with variable aspect ratios, infinite scroll, a lightbox with keyboard navigation, responsive columns. Avoid layout shift and load only what is visible.

**Architecture**

- Layout options: CSS columns (simple, but order runs down columns), CSS grid with `grid-template-rows: masonry` (not widely available), or JavaScript layout that places each item in the shortest column using the known aspect ratio. The JavaScript approach with absolute positioning gives stable order and works with virtualization.
- Pipeline: API returns `width` and `height`, so layout needs no image load. An image CDN provides resized variants.

**Data model**

```text
Photo { id, width, height, color, blurhash, urls: { s, m, l }, author }
Layout { columnCount, columnWidth, items: [{ id, x, y, w, h }], totalHeight }
```

- Compute `h = columnWidth * height / width`. Maintain an array of column heights. Each new photo goes in the shortest column, which is O(columns) per item.

**Interface**

```text
GET /photos?cursor=...&limit=40 -> { items: Photo[], nextCursor }
<Masonry items renderItem columnWidth gap overscan />
<Lightbox items index onClose onChange />
```

**Optimizations**

- Virtualize: render only items whose `y` range intersects the viewport plus overscan, found with binary search on a sorted list per column.
- On resize, recompute the layout with a debounced `ResizeObserver`, and append-only layout for infinite scroll (do not reflow existing items).
- Images: `srcset` and `sizes` matched to the column width, AVIF and WebP, dominant color or blurhash placeholder, `decoding="async"`, `loading="lazy"` below the fold, and `fetchpriority="high"` for the first row.
- Lightbox: preload the next and previous images, support arrow keys, Escape and swipe, trap focus and return it to the thumbnail, update the URL for deep links.
- Accessibility: grid items are links or buttons with `alt` text from the API, a visible focus ring, and a skip link past the gallery.
- Failure modes: broken image shows a neutral tile that keeps its reserved size, and the retry happens on scroll back.
- Metrics: CLS (should be near 0), image bytes per session, scroll frame rate.

### 19. Video player and streaming UI

**Requirements**

- Play adaptive streams, controls (play, seek, volume, speed, captions, quality, fullscreen), keyboard shortcuts, thumbnails on hover seek, resume position, analytics for quality of experience.

**Architecture**

```mermaid
flowchart LR
  P[Player UI React] --> E[Playback engine]
  E --> M[Media Source Extensions]
  E --> ABR[ABR controller]
  ABR --> CDN[CDN segments HLS or DASH]
  P --> API[Playback API: manifest URL, DRM license, resume]
```

- UI layer (React) is separate from the playback engine (hls.js, dash.js or Shaka Player, or native `<video>` HLS on Safari). The UI talks to the engine through a small interface (`play`, `pause`, `seek`, `setQuality`, events), so the engine can change.
- Adaptive bitrate (ABR): the engine picks the next segment rendition from measured throughput and buffer level. Content is split into 2 to 6 second segments at several bitrates.

**Data model**

- Player state machine: `idle`, `loading`, `playing`, `paused`, `buffering`, `ended`, `error`. Plus `currentTime`, `duration`, `buffered ranges`, `volume`, `muted`, `rate`, `quality`, `captionTrack`.
- Keep `currentTime` out of React state for rendering the progress bar at 60 fps. Update a CSS variable or use `requestAnimationFrame` and refs, and sync React state at a lower rate (about 4 times per second) for text.

**Interface**

```text
GET /playback/:videoId -> { manifestUrl, drm, captions: [...], thumbnails: { sprite, interval }, resumeAt }
Component: <VideoPlayer src poster captions onProgress onQuality />
Events to analytics: play, pause, seek, buffer_start, buffer_end, quality_change, error, heartbeat(10s)
```

**Optimizations**

- Fast start: `preload="metadata"`, poster image with the LCP priority, start at a lower rendition then step up, and prefetch the first segments on hover or when the player is near the viewport.
- Seek preview: a thumbnail sprite sheet (one image, many frames) indexed by time, avoiding one request per hover.
- Controls: auto-hide after 3 s of inactivity but show on focus, large touch targets, picture-in-picture, remember volume and speed.
- Keyboard: Space or K play and pause, arrows seek 5 s, F fullscreen, M mute, C captions. Do not fire shortcuts while typing in inputs.
- Accessibility: captions (WebVTT) with styling options, audio description track, controls as real buttons with labels, `aria-valuetext` on the seek slider ("1 minute 5 seconds of 10 minutes").
- Autoplay: muted autoplay only, honor `prefers-reduced-motion` and data saver.
- Resilience: on stall, lower the bitrate and show a spinner after 300 ms. On fatal error, offer retry and fall back to a lower rendition or the progressive MP4.
- QoE metrics: time to first frame, rebuffer ratio, average bitrate, playback failures. Sample them with the heartbeat.

### 20. Collaborative editor with CRDT or OT

**Requirements**

- Several users edit the same document at once, see each other's cursors, work offline briefly, converge to the same text, with undo scoped to the local user's changes.

**Architecture**

```mermaid
flowchart LR
  A[Client A editor + local doc] <--> WS[WebSocket sync server]
  B[Client B editor + local doc] <--> WS
  WS --> DB[(Operation log and snapshots)]
```

- Editor core (ProseMirror, Tiptap, Slate or CodeMirror) renders and captures edits. A sync layer (Yjs, Automerge or a custom OT engine) turns edits into operations.
- Server relays operations, persists the log and periodic snapshots, and handles auth and presence.

**Data model**

- OT (Operational Transformation): operations such as `insert(pos, text)` and `delete(pos, len)`. When concurrent operations meet, the server transforms one against the other so both replicas converge. Needs a central server to order operations. Google Docs uses this approach. Correct transform functions are hard to get right as operation types grow.
- CRDT (Conflict-free Replicated Data Type): every character has a unique id and a position relative to neighbors (for example, a sequence CRDT such as RGA or the YATA algorithm in Yjs). Operations commute, so any order of delivery converges, with no central ordering. Works peer-to-peer and offline. Cost: metadata per character (mitigated by run-length encoding and garbage collection of tombstones).
- Trade-off summary: choose a CRDT library (Yjs) when offline and peer-to-peer matter or the team is small. OT fits a server-centric design with existing infrastructure.
- Presence (cursors, selections, names) is ephemeral state, broadcast on a separate "awareness" channel and not persisted.

**Interface**

```text
WS: { type: 'sync.update', docId, update: Uint8Array }  // CRDT update, binary
WS: { type: 'awareness', docId, state: { user, cursor, selection } }
GET /docs/:id/snapshot -> { state, version }
```

- Editor binding: `editor <-> Y.Text` through an adapter, so remote changes apply as transactions without resetting the cursor.

**Optimizations**

- Batch and debounce outgoing updates (for example every 50 ms), compress binary updates, and send snapshots to new joiners instead of replaying the whole log.
- Undo stack tracks only local origins (Yjs `UndoManager` with tracked origins), so Ctrl+Z does not undo a collaborator's change.
- Render remote cursors with decorations rather than DOM nodes inside the text. Throttle awareness updates.
- Offline: keep the document in IndexedDB (`y-indexeddb`), sync the diff on reconnect.
- Large documents: virtualize pages or blocks, and lazy-load heavy nodes such as images and embeds.
- Permissions: view, comment, edit enforced on the server for every update. The client UI is only a hint.
- Accessibility: expose the document as a text region with proper roles, announce collaborator joins politely, and keep keyboard shortcuts configurable.

### 21. E-commerce product listing and checkout

**Requirements**

- Browse and filter a catalog, product detail, cart, multi-step checkout, payment. SEO matters for listing and detail pages. Fast on mobile. Strong correctness for price and stock.

**Architecture**

- Listing and product pages: ISR or SSR with CDN caching and on-demand revalidation when price or stock changes. Structured data (`schema.org/Product`) for rich results.
- Cart and checkout: client-rendered interactive islands backed by a cart API, with server-side validation as the source of truth for prices, tax, shipping and stock.
- Payment: hosted fields or an iframe from the provider (Stripe Elements, Adyen), so card data never touches your code (reduces PCI scope). See [Payments](../payments/README.md).

**Data model**

- Filters live in the URL: `/shoes?brand=nike&size=10&sort=price_asc&page=2`, giving shareable and crawlable states. Facets come from the API with counts.
- Cart: `{ id, items: [{ sku, qty, unitPrice, currency }], totals, version }` stored server-side for logged-in users and in a cookie or localStorage for guests, then merged on login.
- Checkout state machine: `cart -> address -> shipping -> payment -> review -> confirmed`, persisted so refresh resumes.

**Interface**

```text
GET  /products?category=shoes&brand=nike&sort=price_asc&cursor=...  -> { items, facets, nextCursor }
PUT  /cart/items/:sku { qty }          -> returns full cart with recalculated totals
POST /checkout/orders  Idempotency-Key: <uuid>  -> { orderId, status }
```

**Optimizations**

- Listing: skeletons that match card size, `Image` with explicit dimensions, filter changes update the URL and fetch with `keepPreviousData` to avoid a blank flash. Prefetch product detail on hover or when the card is in view.
- Product page: LCP image preloaded, variants (size and color) switch without a full reload, stock status fetched client-side so the cached page is not stale.
- Cart: optimistic quantity change, debounce rapid taps, reconcile with the server's totals. Show price changes explicitly.
- Checkout: minimal fields, address autocomplete, inline validation on blur, autofill attributes (`autocomplete="shipping postal-code"`), a guest option, and saved payment methods. Idempotency key prevents a double charge on retry or double click.
- Resilience: payment timeout shows "checking status" and polls the order, never a blind retry. Handle 3-D Secure redirects and return.
- Accessibility: faceted filters as real checkboxes with counts announced, an error summary at the top of the form, focus to the first error.
- Experimentation: A/B test layouts with server-side assignment. Track funnel steps (view, add to cart, begin checkout, purchase) and drop-off.
- Security: never trust client prices, rate-limit coupon attempts, and keep the CSP strict on checkout pages because third-party scripts there are a known skimming risk.

### 22. Dashboard with real-time charts

**Requirements**

- Widgets (line charts, counters, tables) updating live from streaming data, time range picker, drill-down, many widgets per page, shareable dashboards. Smooth at 1 to 5 updates per second per chart.

**Architecture**

```mermaid
flowchart LR
  S[Metrics stream] --> GW[Gateway WebSocket or SSE]
  GW --> W[Web Worker: parse, aggregate, downsample]
  W --> ST[Store: ring buffers]
  ST --> CH[Chart widgets canvas or SVG]
  H[REST history API] --> ST
```

- Initial load fetches history by REST for the selected range. A live stream appends new points. A Web Worker decodes and aggregates messages so the main thread only draws.
- Layout: grid with drag and resize (react-grid-layout style), saved per user.

**Data model**

- Per series: a ring buffer of `[timestamp, value]` with a fixed capacity (for example 5,000 points) using typed arrays (`Float64Array`).
- Dashboard config: `{ id, widgets: [{ id, type, query, layout: {x,y,w,h} }], timeRange, refresh }`, stored on the server and mirrored in the URL for sharing.

**Interface**

```text
GET /series?metric=cpu&from=...&to=...&step=15s -> { points: [[t, v], ...] }
WS  subscribe: { metrics: ['cpu', 'mem'], step: '1s' } -> { metric, t, v } batches
<Chart series type height onBrush />, <Widget config />
```

**Optimizations**

- Draw with Canvas or WebGL for more than a few thousand points (uPlot, ECharts canvas mode). SVG is fine for small charts and gives easy accessibility hooks.
- Downsample to roughly the pixel width of the chart (LTTB algorithm) so a 1M-point series still draws 800 points.
- Throttle rendering with `requestAnimationFrame` and batch updates (apply messages every 250 to 1000 ms, not per message). Pause rendering when the tab is hidden or the widget is off-screen (`IntersectionObserver`) and resume with a catch-up fetch.
- Share one connection for all widgets with a subscription manager that deduplicates metric subscriptions.
- Avoid React re-rendering the whole dashboard: each widget subscribes to its own slice, and chart libraries draw imperatively through refs.
- Backpressure: if the client falls behind, drop intermediate points (the server aggregates) instead of queueing without bound.
- Accessibility: provide a data table alternative per chart, text summaries (current value, trend), color-blind safe palettes with patterns or labels, and no flashing.
- Failure modes: stale-data badge when no message arrives for N seconds, auto-reconnect with backfill by timestamp.

### 23. Notification center

**Requirements**

- In-app bell with unread badge and a dropdown list, real-time arrival, mark read and mark all read, grouping, deep links, preferences, plus web push when the tab is closed.

**Architecture**

- Channels: in-app (SSE or WebSocket), web push (Service Worker and Push API), email as a server concern. The in-app channel updates the store, and push wakes the user when no tab is open.
- The server is the source of truth for read state, so all devices agree. Client keeps a cache and reconciles.

**Data model**

- `notifications: { byId, ids }`, `unreadCount` returned by the server (a count query, not derived from the loaded page, because older unread items may not be loaded), `lastSeenId`.
- Notification: `{ id, type, actors, objectRef, text, url, createdAt, readAt|null, groupKey }`.
- Grouping on the client or server: "Asha and 4 others liked your post", keyed by `groupKey`.

**Interface**

```text
GET  /notifications?cursor=&limit=20 -> { items, nextCursor, unreadCount }
POST /notifications/read { ids } | { all: true }
SSE  /notifications/stream -> event: notification, data: {...}
Push payload: { id, title, body, url } handled in the Service Worker 'push' event
```

**Optimizations**

- Lazy: fetch the full list only when the dropdown opens, but keep the badge count live through a lightweight stream or a count endpoint polled with a long interval as the fallback.
- Optimistic mark-read with rollback. Batch read events (mark items read after being visible 1 s, send in one request).
- Multi-tab: one SSE connection per browser through a `SharedWorker` or a leader tab elected with the Web Locks API, sharing events by `BroadcastChannel`, which saves server connections.
- Web Push: ask permission in context (after a meaningful action) rather than on page load. Handle `notificationclick` to focus the existing tab or open the deep link. Respect quiet hours and per-category preferences.
- Accessibility: the bell is a button with `aria-label="Notifications, 3 unread"`, the panel is a dialog or disclosure with focus management, new items announced politely with rate limiting, and the page title updates ("(3) App").
- Rate control: collapse bursts into a single toast, cap the badge at "99+".
- Metrics: delivery latency, open rate, opt-out rate, push permission acceptance.

### 24. Design system and component library

**Requirements**

- Shared UI primitives for many product teams, accessible by default, themeable (light, dark, brand), versioned, documented, tree-shakable, and usable in React apps with SSR.

**Architecture**

```mermaid
flowchart TB
  T[Design tokens JSON] --> CSS[CSS variables and platform outputs]
  CSS --> P[Primitives: Button, Input, Popover]
  P --> C[Composites: Select, DataTable, DatePicker]
  C --> D[Docs: Storybook + a11y + visual tests]
  P --> PKG[npm package with ESM exports]
```

- Tokens (Style Dictionary or similar) are the contract between design and code: color, spacing, radius, typography, motion, with semantic aliases (`color.text.danger`) mapped to raw values per theme.
- Styling: CSS variables with CSS modules or a zero-runtime CSS-in-JS tool. Runtime CSS-in-JS adds cost and has SSR and streaming issues in React 19, so avoid it for new libraries.
- Headless layer (Radix, React Aria or your own hooks) handles behavior and accessibility. The styled layer adds the look.

**Data model**

- Component API conventions: `variant`, `size`, `disabled`, `asChild` or `as` for polymorphism, `className` and `style` passthrough, `ref` forwarding (a plain prop in React 19), data attributes for state (`data-state="open"`) that CSS can target.
- Theme: `[data-theme="dark"]` on the root switches the CSS variable set. Respect `prefers-color-scheme` as the default.

**Interface**

```tsx
<Button variant="primary" size="md" loading onClick={save}>Save</Button>
<Select value={v} onValueChange={setV}><Select.Item value="a">A</Select.Item></Select>
```

- Compound components for structure, controlled and uncontrolled support (`value` with `defaultValue`), and event names that follow `onXxxChange`.

**Optimizations**

- Bundle: ESM with `sideEffects: false`, one entry per component for tree shaking, no barrel file that pulls everything, peer dependency on React.
- Accessibility baseline: every component ships with keyboard behavior, ARIA, focus management and a documented pattern. CI runs axe on every story.
- Quality gates: unit tests, visual regression (Chromatic or Playwright), type tests, bundle-size limit per component.
- Versioning: semantic versioning with Changesets, deprecation warnings one major before removal, codemods for breaking changes, and a changelog.
- Adoption: Storybook docs with usage and do and don't, a Figma kit in sync with tokens, a contribution model, and usage analytics (which components, which versions) to guide deprecations.
- Governance: a small core team with an RFC process, and an escape hatch (`className`, slots) so teams do not fork components.
- Internationalization: no hard-coded strings, RTL through logical properties, and locale-aware formatting.

### 25. Micro-frontend shell

**Requirements**

- Several teams own separate areas (catalog, checkout, account) and deploy independently, but users see one app with consistent navigation, auth and design.

**Architecture**

```mermaid
flowchart TB
  B[Browser] --> SH[Shell: routing, auth, layout]
  SH --> M1[Catalog remote]
  SH --> M2[Checkout remote]
  SH --> M3[Account remote]
  SH --> SH2[Shared: design system, event bus, auth token]
  M1 --> CDN1[(Team A CDN path)]
  M2 --> CDN2[(Team B CDN path)]
```

- Integration options: (1) Module Federation, where the shell loads `remoteEntry.js` at runtime and shares singletons such as React. (2) Native ES modules with import maps. (3) Server-side composition with edge includes or a composing server. (4) Iframes for strong isolation (legacy or third-party content). (5) Web Components as a framework-neutral contract.
- Shell responsibilities: top-level routing (`/catalog/*` belongs to the catalog remote), authentication, global layout, error boundaries around each remote, and loading remotes on demand.

**Data model**

- A remote registry (JSON, served at runtime) maps names to URLs and versions: `{ catalog: { url, version, integrity } }`. Changing it deploys a remote without rebuilding the shell. Allow per-environment and canary overrides.
- Shared state is kept small: user and session, locale, theme, feature flags. Everything else stays inside a remote.

**Interface**

```ts
// contract each remote exposes
export interface Remote { mount(el: HTMLElement, ctx: ShellContext): () => void }
// ShellContext: { user, navigate(path), emit(event), on(event, fn), theme, locale }
```

- Communication through the explicit context and a typed event bus (`CustomEvent` on `window` or a tiny pub-sub). Avoid shared mutable globals and direct imports between remotes.

**Optimizations**

- Share React, the router and the design system as singletons with compatible version ranges, or you ship React several times. Check bundle size per route.
- Preload remotes on likely navigation and use skeletons that match the layout. Set budgets per remote.
- Fault isolation: wrap each remote in an error boundary with a fallback and a retry. If a remote fails to load, show a degraded page, not a blank shell.
- Consistent UX: shared design system and tokens, a shared header and footer from the shell, common accessibility rules, and a performance budget enforced in each remote's CI.
- Testing: contract tests between shell and remote, integration tests in a staging shell with the latest versions, and visual checks.
- Deployment: each remote deploys independently with immutable hashed assets, the registry flips versions atomically, and rollback is a registry change.
- Costs to name: duplicated dependencies, version skew, harder global performance, and cross-team coordination. A monolith with clear module boundaries (a modular monolith) is often the better choice for fewer than about five teams.

### 26. Google-Docs-like offline-first app

**Requirements**

- Create and edit documents with no network, sync when back online, keep working after refresh, resolve conflicts across devices, show sync state. Installable PWA.

**Architecture**

```mermaid
flowchart LR
  UI[Editor UI] --> L[Local database IndexedDB]
  L --> Q[Outbox queue]
  Q --> SW[Sync engine: online event, Background Sync]
  SW <--> API[Sync API]
  API --> S[(Server store)]
  APP[Service Worker: app shell cache] --> UI
```

- Local-first: the UI reads and writes only the local database. A sync engine moves changes in the background. The network is an optimization, not a dependency.
- Service Worker precaches the app shell (HTML, JS, CSS) with a versioned manifest and updates on the next load (prompt the user for "New version available").

**Data model**

- Tables: `docs`, `ops` (outbox: `{ opId, docId, baseVersion, payload, createdAt, status }`), `meta` (last sync cursor).
- Each document has `version` (server revision) and `localRevision`. Writes get client-generated ids (UUIDv7, which sorts by time) so offline creation needs no server round trip.
- Conflict policy: for rich text use CRDT or OT (design 20). For simple records use field-level last-write-wins with hybrid logical clocks, or surface a conflict for the user when edits overlap.

**Interface**

```text
POST /sync/push { clientId, ops: [{opId, docId, baseVersion, payload}] } -> { applied: [...], conflicts: [...] }
GET  /sync/pull?since=<cursor> -> { changes: [...], cursor }
UI: <SyncStatus state="offline | syncing | synced | error" pending={n} />
```

- Operations carry `opId` for idempotent replay, so a retry after a dropped response does not double-apply.

**Optimizations**

- Save locally on every edit (debounced about 500 ms), push in batches, pull on focus, `online` event and a timer. Use Background Sync where available for the closed-tab case, and do not rely on it on Safari.
- Storage: request `navigator.storage.persist()`, watch quota with `navigator.storage.estimate()`, and evict old caches by least recent use. Warn the user before data would be lost.
- Encryption at rest if documents are sensitive (Web Crypto, key from the user's credentials), and clear data on logout.
- Multi-tab: use a single sync leader (Web Locks API) and broadcast changes to other tabs with `BroadcastChannel`.
- Schema migrations: version the IndexedDB schema and write upgrade functions. Test an upgrade from every shipped version.
- UX: show "Saved offline" versus "Synced", disable features that need the server (sharing, search across all docs) with a clear reason, and keep a per-document change history.
- Failure modes: a push rejected for permissions or deleted documents moves to a "needs attention" list, never silently dropped.

### 27. File uploader with resumable chunked upload

**Requirements**

- Upload large files (up to several GB) reliably: drag and drop, multiple files, progress, pause, resume, retry, cancel, survive refresh and flaky networks, validate type and size.

**Architecture**

```mermaid
sequenceDiagram
  participant C as Client
  participant A as API
  participant O as Object storage
  C->>A: init upload {name, size, hash}
  A-->>C: uploadId, chunkSize, presigned part URLs
  loop for each chunk with N in parallel
    C->>O: PUT chunk n
    O-->>C: ETag
  end
  C->>A: complete {uploadId, parts[ETag]}
  A-->>C: file record
```

- Direct-to-storage uploads through presigned URLs (S3 multipart, GCS resumable sessions or the tus protocol) keep large traffic off the application servers.
- A Web Worker slices files with `Blob.slice` and computes hashes (SHA-256 with Web Crypto) off the main thread.

**Data model**

- `UploadJob { id, file, size, chunkSize, chunks: [{ index, status: 'pending'|'uploading'|'done'|'failed', etag, attempts }], state: 'queued'|'uploading'|'paused'|'done'|'error', uploadId }`.
- Persist `{ uploadId, fileFingerprint (name + size + lastModified), completed parts }` in IndexedDB so a refresh can resume. The user must re-select the file, since browsers do not keep file handles (File System Access API handles can be persisted in Chromium).

**Interface**

```text
POST /uploads                -> { uploadId, chunkSize, parts: [{ n, url }] }
GET  /uploads/:id            -> { completedParts: [1,2,5] }   // resume
POST /uploads/:id/complete   { parts: [{ n, etag }] }
useUploader({ concurrency: 3, chunkSize: 8MB }) -> { add, pause, resume, cancel, jobs }
```

**Optimizations**

- Chunk size 5 to 16 MB, 3 to 4 parallel requests, adapt to measured throughput. Retry each chunk with exponential backoff and jitter, up to 5 attempts, and fail the job only after that.
- Progress: aggregate bytes from `XMLHttpRequest.upload.onprogress` (`fetch` upload streams give no progress events in most browsers), throttle UI updates to about 10 per second, and compute speed and ETA with a moving average.
- Resume: on start, ask the server which parts exist, skip those. Detect expired presigned URLs and request new ones.
- Validation: check size and type by magic bytes, not only by extension. The server still validates (never trust the client), scans for malware, and enforces quotas.
- Dedupe: hash the file and skip the upload if the server already has it (content-addressed storage).
- Images: client-side resize or compress before upload when appropriate, and generate previews with `URL.createObjectURL` (revoke afterward).
- Accessibility: the drop zone is also a real file `input` and a button, progress uses `role="progressbar"` with values, and completion or errors are announced.
- Pause on offline, resume on `online`, warn on page close during upload (`beforeunload`), and keep the queue in a global store so navigation does not kill it.

### 28. Social media story and reel viewer

**Requirements**

- Full-screen vertical stories or reels: tap to advance, swipe between users or videos, auto-advance with a progress bar, pause on hold, instant playback, mute state remembered, mobile web first.

**Architecture**

- A pager of "tray" items (users or reels), each with a list of segments (images up to 5 s, videos by duration). A small state machine drives playback: `loading`, `playing`, `paused`, `ended`.
- Windowed rendering: mount only the current item and render the previous and next as light placeholders, with the next item's first segment preloaded off-screen.

**Data model**

```text
Tray { userId, avatar, seen, segments: [{ id, type: 'image'|'video', url, durationMs, poster }] }
ViewerState { trayIndex, segmentIndex, status, muted, progress }
```

- Seen state is stored locally for instant feedback and synced to the server in batches. Trays are ordered by the server (unseen first).

**Interface**

```text
GET  /stories/tray?cursor=... -> { trays: Tray[], nextCursor }
POST /stories/seen { segmentIds }          // batched, fire and forget with keepalive
<StoryViewer trays startAt onClose onSeen />
Gestures: tap left or right third = previous or next, hold = pause, swipe down = close, swipe sideways = next user
```

**Optimizations**

- Preload: the next segment (and the first segment of the next tray) through `<link rel="preload">`, `fetch` priming or a hidden video element with `preload="auto"`. Limit to one or two ahead to save mobile data, and respect Data Saver.
- Vertical reels: CSS scroll snap (`scroll-snap-type: y mandatory`) with `IntersectionObserver` to play the visible video and pause others. Keep only 3 video elements alive and reuse them (a pool), since mobile browsers limit concurrent decoders.
- Progress bar driven by a CSS animation or transform keyed to the segment duration, with `animation-play-state` for pause, instead of per-frame React state. For video, derive progress from `timeupdate`.
- Autoplay policy: start muted, unmute after a user gesture, and remember the preference. Use `playsinline` on iOS.
- Gestures: Pointer Events with a movement threshold to separate tap, hold and swipe. Set `touch-action` so the browser does not scroll the page behind. Avoid 300 ms tap delay through the viewport meta tag.
- Accessibility: buttons for next, previous, pause and close (not only gestures), captions on videos, reduced motion pauses auto-advance, and `Escape` closes. Announce the author and position ("Story 2 of 5 from Asha").
- Failure modes: a segment that fails to load is skipped after a short timeout, with the failure logged. Slow networks show the poster and a spinner, and the timer does not advance until the media is ready.
- Metrics: time to first frame, completion rate per segment, skip rate, stalls per view.

### 29. Analytics SDK

**Requirements**

- A small JavaScript SDK that product teams embed to track page views, custom events and performance data, with minimal impact on the host page, no data loss on page close, privacy compliance and a stable API across versions.

**Architecture**

```mermaid
flowchart LR
  A[Host app calls track] --> B[Event queue in memory]
  B --> C[Batcher: size, time, visibility]
  C --> D{Transport}
  D -->|sendBeacon| E[Collector endpoint]
  D -->|fetch keepalive| E
  B <--> F[(IndexedDB or localStorage persistence)]
```

- Core: a tiny dependency-free module, loaded asynchronously (`<script async>` or a snippet that queues calls until the bundle loads). Plugins (auto page view, clicks, web vitals, errors) are separate modules that register with the core.
- Transport chooses `navigator.sendBeacon` or `fetch` with `keepalive: true` on page hide, and plain `fetch` otherwise, with a fallback to an image pixel.

**Data model**

- Event: `{ id (UUID), name, ts, props, sessionId, anonymousId, userId?, page: { url, referrer }, sdkVersion, schemaVersion }`.
- Session: a new session after 30 minutes of inactivity. Anonymous id in a first-party cookie or `localStorage`. Consent state decides what may be stored or sent.

**Interface**

```ts
analytics.init({ writeKey, endpoint, flushAt: 20, flushIntervalMs: 5000, consent: 'pending' });
analytics.track('Checkout Started', { value: 49.99, currency: 'USD' });
analytics.identify(userId, traits);
analytics.page();
analytics.setConsent({ analytics: true, marketing: false });
```

- Public API is small and frozen. Add options rather than changing semantics. Version the event schema. Queue calls made before `init` and replay them.

**Optimizations**

- Batching: flush when the queue hits 20 events or 5 s pass, and on `visibilitychange` to hidden (more reliable than `unload` or `beforeunload`, which break the back/forward cache). Cap the batch payload below 64 KB because beacon bodies have size limits.
- Reliability: persist the queue so a crash or offline period does not lose events. Retry with backoff and jitter, drop the oldest events above a cap, and use the event `id` so the server deduplicates retries.
- Performance impact: budget for under about 10 KB compressed core, no layout reads, send work through `requestIdleCallback` and keep the main-thread cost per event near zero. Sampling for noisy events (scroll depth, mouse move).
- Privacy and compliance: wait for consent before storing identifiers (GDPR, CCPA), honor Do Not Track or Global Privacy Control, avoid collecting PII by default (mask input values, allow-list properties), and support data deletion requests through an API.
- Ad blockers: serve the SDK and endpoint from a first-party subdomain (a reverse proxy) to improve delivery, and be open about it in the privacy policy.
- Safety of the host page: the SDK never throws into host code (wrap every public method in try and catch), does not patch globals unless a plugin asks, and uses a namespaced storage key.
- Tooling: debug mode that logs events in the console, an automated test suite using a fake collector, bundle-size check in CI, and semantic versioning with a tested upgrade path. Ship through npm and a versioned CDN URL with Subresource Integrity.
- Observability of the SDK itself: count dropped events, send failures and queue depth as internal metrics.

## Wrap-Up

### 30. Common mistakes and a closing checklist

- Jumping into components without clarifying scope, scale and platform.
- Treating server data as client state and building a custom cache with Redux, instead of a query cache.
- Ignoring failure paths: offline, retries, partial results, rollback of optimistic updates.
- Naming technologies without trade-offs. Always say why and what it costs.
- Forgetting accessibility, internationalization, security and observability until asked.
- Giving performance advice without numbers or a measurement plan.
- Designing a micro-frontend or real-time system when a simple page would do.

Closing checklist for the last five minutes:

1. Does the design meet the stated requirements and non-functional targets?
2. What are the top two failure modes, and what does the user see?
3. How do we measure success (RUM metrics, product metrics) and roll back?
4. What did we leave out on purpose, and what would we build next?
