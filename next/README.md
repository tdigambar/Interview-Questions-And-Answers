# Next.js Interview Questions and Answers

A collection of Next.js interview questions covering basic to advanced concepts for full-stack React interviews.

> **Version note:** Answers target **Next.js 16** (React 19.2, Turbopack by default). Where Next.js 15 or the legacy Pages Router behaves differently, the answer says so.

Related: security concepts (authentication, authorization, CSRF, headers, secrets) are in the [Application Security guide](../security/README.md). This guide covers how to apply them in Next.js. React fundamentals, including Server Actions in React, are in the [React guide](../react/README.md). Client-side server-state caching is in [TanStack Query](../react-query/README.md).

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What is Next.js?](#1-what-is-nextjs)
  - [2. What are the main features of Next.js?](#2-what-are-the-main-features-of-nextjs)
  - [3. What is the difference between Next.js and React?](#3-what-is-the-difference-between-nextjs-and-react)
  - [4. How do you create a new Next.js application?](#4-how-do-you-create-a-new-nextjs-application)
  - [5. What is the folder structure in Next.js?](#5-what-is-the-folder-structure-in-nextjs)
  - [6. What are the special file conventions in the App Router?](#6-what-are-the-special-file-conventions-in-the-app-router)
  - [7. What is file-based routing in Next.js?](#7-what-is-file-based-routing-in-nextjs)
  - [8. What is the difference between Pages Router and App Router?](#8-what-is-the-difference-between-pages-router-and-app-router)
  - [9. How do you navigate between pages in Next.js?](#9-how-do-you-navigate-between-pages-in-nextjs)
  - [10. What are dynamic routes in Next.js?](#10-what-are-dynamic-routes-in-nextjs)
  - [11. What is the public folder used for?](#11-what-is-the-public-folder-used-for)
  - [12. What are route groups and private folders?](#12-what-are-route-groups-and-private-folders)
- [Intermediate Level](#intermediate-level)
  - [13. What are Server Components and Client Components?](#13-what-are-server-components-and-client-components)
  - [14. How do Server and Client Components compose?](#14-how-do-server-and-client-components-compose)
  - [15. What are layouts and templates in the App Router?](#15-what-are-layouts-and-templates-in-the-app-router)
  - [16. How do loading, error and not-found states work?](#16-how-do-loading-error-and-not-found-states-work)
  - [17. How do you fetch data in the App Router?](#17-how-do-you-fetch-data-in-the-app-router)
  - [18. What are Server Actions?](#18-what-are-server-actions)
  - [19. What are `useActionState`, `useFormStatus` and `useOptimistic`?](#19-what-are-useactionstate-useformstatus-and-useoptimistic)
  - [20. How do you create Route Handlers (API endpoints)?](#20-how-do-you-create-route-handlers-api-endpoints)
  - [21. What is the Image component?](#21-what-is-the-image-component)
  - [22. How do you add metadata and SEO in the App Router?](#22-how-do-you-add-metadata-and-seo-in-the-app-router)
  - [23. How do you optimize fonts and third-party scripts?](#23-how-do-you-optimize-fonts-and-third-party-scripts)
  - [24. What are the environment variable rules?](#24-what-are-the-environment-variable-rules)
  - [25. What is `next.config` and what can you configure?](#25-what-is-nextconfig-and-what-can-you-configure)
- [Advanced Level](#advanced-level)
  - [26. What are the rendering strategies in Next.js?](#26-what-are-the-rendering-strategies-in-nextjs)
  - [27. How does caching work in Next.js?](#27-how-does-caching-work-in-nextjs)
  - [28. What are Cache Components and the `"use cache"` directive?](#28-what-are-cache-components-and-the-use-cache-directive)
  - [29. What is streaming and how does Suspense work in Next.js?](#29-what-is-streaming-and-how-does-suspense-work-in-nextjs)
  - [30. What is `generateStaticParams`?](#30-what-is-generatestaticparams)
  - [31. What are the Pages Router data-fetching methods?](#31-what-are-the-pages-router-data-fetching-methods)
  - [32. What is Incremental Static Regeneration (ISR)?](#32-what-is-incremental-static-regeneration-isr)
  - [33. What is Proxy (formerly Middleware)?](#33-what-is-proxy-formerly-middleware)
  - [34. How do you implement authentication and authorization?](#34-how-do-you-implement-authentication-and-authorization)
  - [35. What are Parallel Routes?](#35-what-are-parallel-routes)
  - [36. What are Intercepting Routes?](#36-what-are-intercepting-routes)
  - [37. How does hydration work and what causes hydration errors?](#37-how-does-hydration-work-and-what-causes-hydration-errors)
  - [38. How do you reduce JavaScript and improve performance?](#38-how-do-you-reduce-javascript-and-improve-performance)
  - [39. What are the Edge and Node.js runtimes?](#39-what-are-the-edge-and-nodejs-runtimes)
  - [40. How do you test a Next.js application?](#40-how-do-you-test-a-nextjs-application)
- [Production and Operations](#production-and-operations)
  - [41. How do you deploy a Next.js app?](#41-how-do-you-deploy-a-nextjs-app)
  - [42. How do you secure a Next.js application?](#42-how-do-you-secure-a-nextjs-application)
  - [43. How do you implement internationalization (i18n)?](#43-how-do-you-implement-internationalization-i18n)
  - [44. How do you add observability?](#44-how-do-you-add-observability)
  - [45. How do you migrate from the Pages Router to the App Router?](#45-how-do-you-migrate-from-the-pages-router-to-the-app-router)
  - [46. What changed in Next.js 15 and 16?](#46-what-changed-in-nextjs-15-and-16)
- [Scenario-Based Questions](#scenario-based-questions)
  - [47. A page you expected to be static is rendering dynamically. How do you debug it?](#47-a-page-you-expected-to-be-static-is-rendering-dynamically-how-do-you-debug-it)
  - [48. Build a protected dashboard with login](#48-build-a-protected-dashboard-with-login)
  - [49. The LCP on a product page is slow. What do you do?](#49-the-lcp-on-a-product-page-is-slow-what-do-you-do)
  - [50. Design caching and revalidation for an e-commerce catalog](#50-design-caching-and-revalidation-for-an-e-commerce-catalog)
  - [51. Implement search with debounce and URL state](#51-implement-search-with-debounce-and-url-state)
  - [52. How would you implement infinite scroll?](#52-how-would-you-implement-infinite-scroll)
- [Best Practices](#best-practices)

---

## Basic Level

### 1. What is Next.js?

Next.js is a React framework from Vercel for building full-stack web applications. It adds routing, multiple rendering strategies (static, server, streaming), data fetching, caching, image/font optimization, API endpoints and a build toolchain (Turbopack) on top of React.

### 2. What are the main features of Next.js?

- **File-based routing** (App Router and Pages Router)
- **React Server Components** and streaming
- **Server Actions** for mutations
- **Rendering strategies**: static (SSG), dynamic (SSR), ISR, Partial Prerendering / Cache Components
- **Route Handlers** (API endpoints)
- **Built-in optimization**: `next/image`, `next/font`, `next/script`, automatic code splitting
- **Turbopack** bundler (default in Next.js 16 for dev and build)
- **Metadata API** for SEO
- **Proxy** (formerly Middleware) for request interception
- **TypeScript** support out of the box

### 3. What is the difference between Next.js and React?

| Next.js | React |
|---------|-------|
| Framework | UI library |
| Routing, bundling, rendering, caching included | You choose a router, bundler and data layer |
| Implements React Server Components and Server Actions | Defines the RSC and Actions primitives, but needs a framework to run them |
| Server and client rendering, static export | Client rendering by default (Vite/CRA) |
| Built-in image, font and script optimization | Requires extra libraries |

### 4. How do you create a new Next.js application?

```bash
npx create-next-app@latest my-app
cd my-app
npm run dev
```

The CLI prompts for TypeScript, ESLint, Tailwind CSS, the `src/` directory, the App Router, the import alias, and whether to use the React Compiler. Recent versions default to TypeScript, App Router and Turbopack.

### 5. What is the folder structure in Next.js?

```
my-app/
├── app/                 # App Router
│   ├── layout.tsx       # Root layout (required)
│   ├── page.tsx         # Home page
│   ├── globals.css
│   └── about/
│       └── page.tsx     # /about
├── pages/               # Pages Router (legacy, can coexist with app/)
├── public/              # Static assets served from /
├── components/          # Shared components (convention, not required)
├── proxy.ts             # Request interception (middleware.ts before v16)
├── next.config.ts       # Configuration (.js/.mjs also supported)
└── package.json
```

With the `src/` option, `app/`, `pages/` and `proxy.ts` live inside `src/`.

### 6. What are the special file conventions in the App Router?

| File | Purpose |
|------|---------|
| `layout.tsx` | Shared UI that persists across navigation |
| `page.tsx` | Makes a route publicly accessible |
| `template.tsx` | Like a layout but re-mounts on every navigation |
| `loading.tsx` | Suspense fallback for the segment |
| `error.tsx` | Error boundary for the segment (must be a Client Component) |
| `global-error.tsx` | Error boundary for the root layout |
| `not-found.tsx` | UI for `notFound()` and unmatched URLs |
| `route.ts` | Route Handler (API endpoint) |
| `default.tsx` | Fallback for a parallel route slot |

### 7. What is file-based routing in Next.js?

Routes are created from the folder structure.

**App Router:**
```
app/
├── page.tsx              → /
├── about/page.tsx        → /about
└── blog/
    ├── page.tsx          → /blog
    └── [slug]/page.tsx   → /blog/:slug
```

**Pages Router (legacy):**
```
pages/
├── index.js        → /
├── about.js        → /about
└── blog/[slug].js  → /blog/:slug
```

### 8. What is the difference between Pages Router and App Router?

| Pages Router | App Router |
|--------------|-----------|
| `pages/` directory | `app/` directory |
| Components are SSR/SSG and fully hydrated on the client | Server Components by default, only Client Components are hydrated |
| `getStaticProps`, `getServerSideProps`, `getStaticPaths` | `async` components, `fetch`, `generateStaticParams` |
| `_app.js` / `_document.js` | Nested `layout.tsx` |
| `pages/api/*` | `route.ts` Route Handlers |
| `next/head` | Metadata API |
| No streaming of UI parts | Streaming with Suspense, `loading.tsx` |
| Both routers can coexist in one project | Recommended for new projects |

### 9. How do you navigate between pages in Next.js?

```tsx
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation'; // App Router
// import { useRouter } from 'next/router';  // Pages Router

export default function Navigation() {
  const router = useRouter();

  return (
    <>
      <Link href="/about">About</Link>
      <button onClick={() => router.push('/contact')}>Contact</button>
    </>
  );
}
```

On the server use `redirect('/login')` or `permanentRedirect()` from `next/navigation`. `Link` prefetches routes that enter the viewport (in production).

### 10. What are dynamic routes in Next.js?

Brackets in a folder name create a parameter.

| Pattern | Example match |
|---------|---------------|
| `[slug]` | `/blog/a` |
| `[...slug]` (catch-all) | `/shop/a/b/c` |
| `[[...slug]]` (optional catch-all) | `/shop` and `/shop/a/b` |

```tsx
// app/blog/[slug]/page.tsx
// In Next.js 15+, params is a Promise
export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <h1>Post: {slug}</h1>;
}
```

In Client Components, read the value with `useParams()` or React's `use(params)`.

### 11. What is the public folder used for?

Files in `public/` are served from the site root without processing.

```tsx
<img src="/logo.png" alt="Logo" />
```

### 12. What are route groups and private folders?

- **Route groups** `(marketing)`: organize routes or apply different layouts without changing the URL. `app/(shop)/cart/page.tsx` is `/cart`.
- **Private folders** `_components`: opt a folder out of routing so it can hold colocated code.

```
app/
├── (marketing)/
│   ├── layout.tsx
│   └── about/page.tsx    → /about
├── (app)/
│   ├── layout.tsx
│   └── dashboard/page.tsx → /dashboard
└── _lib/                 (not routable)
```

---

## Intermediate Level

### 13. What are Server Components and Client Components?

| Server Components (default) | Client Components (`'use client'`) |
|-----------------------------|------------------------------------|
| Render on the server (build or request time) | Pre-rendered on the server, then hydrated in the browser |
| Can be `async`, access DB/secrets directly | Cannot access server-only resources |
| No hooks like `useState`, no event handlers, no browser APIs | Can use state, effects, events, browser APIs |
| Their code is not sent to the browser | Their code is included in the JS bundle |

```tsx
// app/products/page.tsx (Server Component)
export default async function ProductsPage() {
  const products = await db.product.findMany();
  return <ProductList products={products} />;
}
```

```tsx
// components/Counter.tsx
'use client';
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}
```

### 14. How do Server and Client Components compose?

- Server Components can import and render Client Components.
- Client Components cannot import Server Components, but can receive them as `children` or other props, because the server renders them first.
- Props passed from server to client must be serializable (no functions, class instances). Server Actions are the exception.
- `'use client'` marks a boundary: everything imported by that file also becomes part of the client bundle.
- Push `'use client'` as far down the tree as possible.

```tsx
// ClientShell.tsx
'use client';
export default function ClientShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return <div>{open && children}</div>;
}

// page.tsx (Server Component)
<ClientShell>
  <ServerRenderedStats />  {/* stays a Server Component */}
</ClientShell>
```

Use the `server-only` package to make the build fail if server code (for example DB access) is imported into a Client Component.

### 15. What are layouts and templates in the App Router?

Layouts wrap pages and child layouts. They do not re-render or lose state on navigation between children. A `template.tsx` is similar but creates a new instance on every navigation (useful for enter animations, resetting state, or per-page effects).

```tsx
// app/layout.tsx (root layout, must contain <html> and <body>)
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

### 16. How do loading, error and not-found states work?

```tsx
// app/dashboard/loading.tsx - wraps page in <Suspense>
export default function Loading() {
  return <p>Loading dashboard...</p>;
}
```

```tsx
// app/dashboard/error.tsx - must be a Client Component
'use client';
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <h2>Something went wrong</h2>
      <button onClick={reset}>Try again</button>
    </div>
  );
}
```

```tsx
// app/posts/[id]/page.tsx
import { notFound } from 'next/navigation';

export default async function Post({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound(); // renders the nearest not-found.tsx
  return <h1>{post.title}</h1>;
}
```

`error.tsx` does not catch errors in the layout of the same segment. Use the parent segment's `error.tsx` or `global-error.tsx` for those.

### 17. How do you fetch data in the App Router?

Fetch in async Server Components. Use `Promise.all` for independent requests to avoid waterfalls.

```tsx
export default async function Page() {
  const [user, posts] = await Promise.all([getUser(), getPosts()]);
  return <Profile user={user} posts={posts} />;
}
```

Identical `fetch` GET requests in one render pass are memoized. For non-`fetch` data sources (ORM, SDK), wrap the function in `React.cache` to get the same de-duplication.

```tsx
import { cache } from 'react';
export const getUser = cache(async (id: string) => db.user.findUnique({ where: { id } }));
```

In Client Components, fetch with a library such as SWR or TanStack Query, or pass the data down from a Server Component.

### 18. What are Server Actions?

Server Actions are async functions that run on the server and can be called from forms or Client Components. They are the recommended way to do mutations in the App Router.

```tsx
// app/actions.ts
'use server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const schema = z.object({ title: z.string().min(1) });

export async function createPost(prevState: unknown, formData: FormData) {
  const session = await getSession();
  if (!session) throw new Error('Unauthorized');

  const parsed = schema.safeParse({ title: formData.get('title') });
  if (!parsed.success) return { error: 'Title is required' };

  await db.post.create({ data: { title: parsed.data.title, authorId: session.userId } });
  revalidatePath('/posts');
  return { error: null };
}
```

```tsx
// app/new-post/form.tsx
'use client';
import { useActionState } from 'react';
import { createPost } from '../actions';

export function NewPostForm() {
  const [state, action, pending] = useActionState(createPost, { error: null });
  return (
    <form action={action}>
      <input name="title" />
      <button disabled={pending}>{pending ? 'Saving...' : 'Save'}</button>
      {state.error && <p>{state.error}</p>}
    </form>
  );
}
```

Progressive enhancement: a `<form action={serverAction}>` works without JavaScript because it posts to the action. Validate on the server (Zod), return field errors through `useActionState`, and call `revalidatePath` or `updateTag` after success. Client validation is only a UX improvement.

**Security:** Every Server Action is a public HTTP POST endpoint. Always authenticate, authorize and validate input inside the action. Do not rely on the UI hiding the form (see [question 34](#34-how-do-you-implement-authentication-and-authorization)).

### 19. What are `useActionState`, `useFormStatus` and `useOptimistic`?

- `useActionState(action, initialState)`: tracks the result and pending state of a form action.
- `useFormStatus()`: gives a child component of a `<form>` the pending status of that form.
- `useOptimistic(state, updateFn)`: shows an expected result immediately while the action runs, then reconciles with the real state.

```tsx
'use client';
const [optimisticTodos, addOptimistic] = useOptimistic(
  todos,
  (state, newTodo: string) => [...state, { id: 'tmp', title: newTodo, pending: true }],
);
```

### 20. How do you create Route Handlers (API endpoints)?

```ts
// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get('q');
  return NextResponse.json(await findUsers(q));
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  return NextResponse.json(await createUser(body), { status: 201 });
}
```

```ts
// app/api/users/[id]/route.ts
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  return Response.json(await getUser(id));
}
```

A `route.ts` cannot live in the same folder as a `page.tsx`. For mutations triggered by your own UI, prefer Server Actions. Use Route Handlers for webhooks, third-party consumers, mobile clients, and file or streaming responses.

**Pages Router equivalent:** `pages/api/hello.js` exports `handler(req, res)`.

### 21. What is the Image component?

`next/image` serves resized, modern-format (WebP/AVIF) images, lazy loads by default and reserves space to avoid layout shift.

```tsx
import Image from 'next/image';

<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  sizes="(max-width: 768px) 100vw, 50vw"
  placeholder="blur"
  priority   // for the LCP image (Next.js 16 introduces `preload` and deprecates `priority`)
/>
```

Remote images must be allowed in `next.config.ts` with `images.remotePatterns` (the older `images.domains` is deprecated):

```ts
const config: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.example.com', pathname: '/images/**' }],
  },
};
```

Use `fill` with a positioned parent when dimensions are unknown.

### 22. How do you add metadata and SEO in the App Router?

```tsx
// Static
export const metadata: Metadata = {
  title: 'My Site',
  description: 'Description',
  openGraph: { title: 'My Site', images: ['/og.png'] },
};
```

```tsx
// Dynamic
export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  return { title: post.title, description: post.excerpt };
}
```

Also available: `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `manifest.ts`, and `title.template` for consistent titles. The Pages Router uses `next/head`.

### 23. How do you optimize fonts and third-party scripts?

```tsx
// next/font downloads fonts at build time and self-hosts them (no layout shift, no external request)
import { Inter } from 'next/font/google';
const inter = Inter({ subsets: ['latin'], display: 'swap' });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
```

```tsx
import Script from 'next/script';
<Script src="https://example.com/analytics.js" strategy="afterInteractive" />
```

Script strategies: `beforeInteractive`, `afterInteractive` (default), `lazyOnload`, `worker` (experimental).

### 24. What are the environment variable rules?

- `.env`, `.env.local`, `.env.development`, `.env.production` are loaded automatically. `.env*.local` should be git-ignored.
- Variables are available only on the server unless prefixed with `NEXT_PUBLIC_`.
- `NEXT_PUBLIC_*` values are inlined into the JS bundle at **build time**, so changing them requires a rebuild.
- Never put secrets in `NEXT_PUBLIC_` variables.

### 25. What is `next.config` and what can you configure?

```ts
// next.config.ts
import type { NextConfig } from 'next';

const config: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.example.com' }],
  },
  async redirects() {
    return [{ source: '/old', destination: '/new', permanent: true }];
  },
  async rewrites() {
    return [{ source: '/api/:path*', destination: 'https://api.example.com/:path*' }];
  },
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'X-Frame-Options', value: 'DENY' }] }];
  },
  output: 'standalone',   // minimal server bundle for Docker
  cacheComponents: true,  // Next.js 16: opt in to Cache Components
};

export default config;
```

---

## Advanced Level

### 26. What are the rendering strategies in Next.js?

| Strategy | When HTML is produced | Typical use |
|----------|----------------------|-------------|
| **SSG** (static) | Build time | Marketing pages, docs |
| **ISR** | Build time, regenerated in background after a revalidate period or on demand | Blogs, catalogs |
| **SSR** (dynamic) | Every request | Personalized or real-time pages |
| **CSR** | In the browser | Highly interactive widgets, dashboards behind auth |
| **Streaming** | Progressively, as Suspense boundaries resolve | Slow data on part of the page |
| **PPR / Cache Components** | Static shell prerendered, dynamic parts streamed in | Mixed static and personalized pages |

In the App Router, a route is static unless it uses a **dynamic API** (`cookies()`, `headers()`, `searchParams`, `connection()`) or uncached data under a dynamic configuration. In Next.js 15+, these APIs are asynchronous.

```tsx
import { cookies } from 'next/headers';

export default async function Page() {
  const theme = (await cookies()).get('theme')?.value; // makes the route dynamic
  return <p>Theme: {theme}</p>;
}
```

Route segment options: `export const dynamic = 'force-dynamic' | 'force-static'`, `export const revalidate = 60`. With Cache Components enabled, these legacy options are replaced by `"use cache"` and Suspense.

### 27. How does caching work in Next.js?

Next.js has multiple layers:

| Layer | Where | What it caches | Duration |
|-------|-------|----------------|----------|
| Request memoization | Server | Identical `fetch`/`React.cache` calls in one render | One request |
| Data Cache | Server | Results of `fetch` (when opted in) | Persistent until revalidated |
| Full Route Cache | Server | HTML and RSC payload of static routes | Until revalidated or redeployed |
| Router Cache | Client | RSC payloads of visited/prefetched routes | Session, with time limits |

**Defaults changed in Next.js 15:** `fetch` requests and GET Route Handlers are **not** cached by default. In Next.js 14 they were. Opt in per request:

```tsx
await fetch(url, { cache: 'force-cache' });
await fetch(url, { next: { revalidate: 3600, tags: ['products'] } });
await fetch(url, { cache: 'no-store' });
```

**On-demand revalidation:**

```ts
'use server';
import { revalidatePath, revalidateTag } from 'next/cache';

revalidatePath('/products');
revalidateTag('products', 'max'); // Next.js 16 takes a cache-life profile as second argument
```

For non-`fetch` data, Next.js 14/15 used `unstable_cache`. Next.js 16 replaces it with `"use cache"` (see next question).

### 28. What are Cache Components and the `"use cache"` directive?

Cache Components (Next.js 16, enabled with `cacheComponents: true`) make caching **explicit and opt-in**. Code is dynamic by default, and you mark what to cache with `"use cache"` on a file, component or function. This builds on Partial Prerendering: a static shell is sent immediately, and dynamic parts stream in behind Suspense.

```tsx
import { cacheLife, cacheTag } from 'next/cache';

async function getProducts() {
  'use cache';
  cacheLife('hours');
  cacheTag('products');
  return db.product.findMany();
}

export default async function Page() {
  return (
    <>
      <h1>Products</h1>                      {/* static shell */}
      <ProductList data={await getProducts()} />   {/* cached */}
      <Suspense fallback={<p>Loading cart...</p>}>
        <Cart />                             {/* dynamic, streamed */}
      </Suspense>
    </>
  );
}
```

Related APIs: `cacheLife()` (duration profiles), `cacheTag()` (tag for invalidation), `revalidateTag()`, and `updateTag()` (in Server Actions, for read-your-own-writes behavior), `refresh()`. Variants include `'use cache: remote'` and `'use cache: private'`. Cached functions cannot read `cookies()` or `headers()` directly. Read them outside and pass values as arguments.

### 29. What is streaming and how does Suspense work in Next.js?

Streaming sends HTML in chunks so users see the page shell before slow data is ready. `loading.tsx` wraps a segment in Suspense automatically. For finer control, wrap individual components.

```tsx
export default function Page() {
  return (
    <>
      <Header />
      <Suspense fallback={<Skeleton />}>
        <SlowRecommendations />   {/* async Server Component */}
      </Suspense>
    </>
  );
}
```

Benefits: faster Time to First Byte and First Contentful Paint, independent loading states, and better Core Web Vitals. Search engines still receive complete HTML.

### 30. What is `generateStaticParams`?

It replaces `getStaticPaths` in the App Router. It returns the dynamic segment values to pre-render at build time.

```tsx
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = true; // false = 404 for unlisted params
```

### 31. What are the Pages Router data-fetching methods?

These are legacy but still asked about.

```jsx
// getStaticProps: build time (+ ISR with revalidate)
export async function getStaticProps() {
  const posts = await fetchPosts();
  return { props: { posts }, revalidate: 60 };
}

// getServerSideProps: every request
export async function getServerSideProps({ req, query }) {
  const user = await getUser(req);
  return { props: { user } };
}

// getStaticPaths: which dynamic paths to pre-render
export async function getStaticPaths() {
  return { paths: [{ params: { id: '1' } }], fallback: 'blocking' };
}
```

**`fallback` options:**
- `false`: unknown paths return 404
- `true`: serve a fallback shell, generate in the background
- `'blocking'`: server-render on the first request, then cache

### 32. What is Incremental Static Regeneration (ISR)?

ISR updates static pages after build without a full rebuild. It uses stale-while-revalidate: the stale page is served while a fresh one is generated in the background.

- **Time-based:** `revalidate: 60` (Pages Router) or `fetch(..., { next: { revalidate: 60 } })`, `export const revalidate = 60` (App Router).
- **On-demand:** `revalidatePath()`, `revalidateTag()`, or `res.revalidate()` in the Pages Router.

### 33. What is Proxy (formerly Middleware)?

In Next.js 16, `middleware.ts` was renamed to **`proxy.ts`** and exports a `proxy` function. It runs before a request completes, on the Node.js runtime. Use it for redirects, rewrites, header changes, geolocation or locale routing, and A/B tests. The old `middleware.ts` still works in Next.js 15 (and the Edge runtime remains available through `middleware`).

```ts
// proxy.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  if (!request.cookies.has('session') && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*'],
};
```

It is meant for lightweight, optimistic checks. It should not be your only authorization layer (see [question 34](#34-how-do-you-implement-authentication-and-authorization)).

### 34. How do you implement authentication and authorization?

This answer covers the Next.js implementation. For authentication versus authorization, sessions, JWT pitfalls and token storage, see the [Application Security guide](../security/README.md#6-what-is-the-difference-between-authentication-and-authorization).

Recommended layers:

1. **Authenticate** with a proven library (Auth.js, Clerk, Better Auth, or a framework-agnostic session library). Store the session in a signed or encrypted cookie with the flags from [Security question 13](../security/README.md#13-which-cookie-flags-should-session-cookies-use).
2. **Optimistic check in `proxy.ts`:** redirect users without a session cookie. This is fast but only checks for presence.
3. **Real check close to the data:** build a Data Access Layer that verifies the session and permissions every time data is read or mutated. Call it from Server Components, Route Handlers and Server Actions.
4. **Never rely on layouts for protection.** Layouts do not re-render on navigation, so a check there can be skipped.

```ts
// lib/dal.ts
import 'server-only';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export const verifySession = cache(async () => {
  const token = (await cookies()).get('session')?.value;
  const session = token ? await decrypt(token) : null;
  if (!session) redirect('/login');
  return session;
});

export async function getOrders() {
  const { userId } = await verifySession();
  return db.order.findMany({ where: { userId } });
}
```

Middleware-only auth is risky. The 2025 vulnerability CVE-2025-29927 allowed bypassing middleware with a crafted header on unpatched versions, which shows why authorization has to exist near the data.

### 35. What are Parallel Routes?

Parallel Routes render several pages in the same layout using named **slots** (`@slot` folders). Each slot has its own loading and error states.

```
app/
├── layout.tsx
├── page.tsx
├── @analytics/
│   ├── page.tsx
│   └── default.tsx
└── @team/
    ├── page.tsx
    └── default.tsx
```

```tsx
export default function Layout({
  children,
  team,
  analytics,
}: {
  children: React.ReactNode;
  team: React.ReactNode;
  analytics: React.ReactNode;
}) {
  return (
    <>
      {children}
      {team}
      {analytics}
    </>
  );
}
```

Slots do not affect the URL. On a hard navigation (page refresh) Next.js cannot recover the active state of a slot that does not match the URL, so each slot needs a **`default.tsx`** fallback (required in Next.js 16, otherwise the build fails).

### 36. What are Intercepting Routes?

Intercepting Routes load another route inside the current layout, for example showing a photo in a modal while keeping the underlying page, and render the full page on refresh or direct link. The conventions match **route segments**, not folders:

| Convention | Matches |
|-----------|---------|
| `(.)` | Same level |
| `(..)` | One level up |
| `(..)(..)` | Two levels up |
| `(...)` | From the app root |

A common modal pattern combines interception with a parallel route:

```
app/
├── layout.tsx             (renders {children} and {modal})
├── @modal/
│   ├── default.tsx        (returns null)
│   └── (.)photo/[id]/page.tsx   (modal version)
├── feed/page.tsx
└── photo/[id]/page.tsx    (full-page version)
```

### 37. How does hydration work and what causes hydration errors?

The server sends HTML for fast display. React then attaches event handlers in the browser ("hydrates") using the same component tree. A hydration error appears when the server HTML and the first client render differ.

Common causes:
- `Date.now()`, `Math.random()`, or locale-dependent formatting during render
- Reading `window`, `localStorage` in render
- Invalid HTML nesting (`<p>` inside `<p>`, `<div>` inside `<p>`)
- Browser extensions modifying the DOM

Fixes: compute browser-only values in `useEffect`, use `suppressHydrationWarning` for known harmless differences (timestamps), or load a component only on the client with `next/dynamic` and `ssr: false` (from a Client Component).

### 38. How do you reduce JavaScript and improve performance?

- Keep components as Server Components. Move `'use client'` to small leaf components.
- Use `next/dynamic` or `React.lazy` for heavy, rarely used components.
- Use `next/image`, `next/font`, and `next/script` with the right strategy.
- Stream slow data with Suspense. Fetch in parallel.
- Cache with `"use cache"` or `revalidate` where content permits.
- Analyze bundles with `@next/bundle-analyzer`, or Turbopack's analyzer.
- Avoid large client-side libraries. Prefer server-side processing.
- Measure Core Web Vitals (LCP, INP, CLS) with Lighthouse, `useReportWebVitals`, or real-user monitoring.
- Consider the React Compiler to cut manual memoization.

### 39. What are the Edge and Node.js runtimes?

| Node.js runtime | Edge runtime |
|-----------------|--------------|
| Full Node APIs, most npm packages | Subset of Web APIs, small bundle |
| Default for pages and Route Handlers | Opt in with `export const runtime = 'edge'` |
| Higher cold start | Lower latency, runs close to the user |

Next.js 16's `proxy.ts` runs on the Node.js runtime. Choose Edge only when you need the lowest latency and do not need Node-specific libraries (many database drivers need Node).

### 40. How do you test a Next.js application?

- **Unit/component:** Jest or Vitest with React Testing Library. `async` Server Components are not yet supported by these tools, so test their logic separately or cover them with end-to-end tests.
- **End-to-end:** Playwright or Cypress against `next build && next start`.
- **Mocking:** MSW for network calls. Mock `next/navigation` and `next/headers` in unit tests.
- **Type safety and linting:** `tsc --noEmit`, ESLint (`next lint` was removed in Next.js 16, run ESLint directly).

---

## Production and Operations

### 41. How do you deploy a Next.js app?

- **Vercel:** zero-config, supports all features (ISR, PPR, image optimization, edge).
- **Node server:** `next build` then `next start`.
- **Docker / self-hosting:** set `output: 'standalone'` for a minimal server bundle.
- **Static export:** `output: 'export'` produces plain HTML/CSS/JS but disables server features (Server Actions, dynamic Route Handlers, ISR, default image optimization).
- **Adapters / other platforms:** AWS (Amplify, OpenNext), Cloudflare, Netlify.

```dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

When self-hosting multiple instances, configure a shared cache handler so ISR and `"use cache"` data stay consistent.

### 42. How do you secure a Next.js application?

Next.js-specific measures (general concepts are in the [Application Security guide](../security/README.md)):

- Validate and authorize inside every Server Action and Route Handler, because they are public endpoints (questions 18 and 34).
- Keep secrets in server-only env variables and import the `server-only` package in modules that use them (question 24).
- Do not pass full DB records to Client Components. Pass only the fields needed, because props are visible in the RSC payload.
- Set security headers (CSP, `X-Frame-Options`, `Strict-Transport-Security`) via `headers()` in config or `proxy.ts`. Use nonces for strict CSP. See [Security question 8](../security/README.md#8-what-is-content-security-policy-csp-and-what-are-trusted-types) and [question 15](../security/README.md#15-which-security-headers-should-a-web-application-send).
- Server Actions compare the `Origin` and `Host` headers as CSRF protection. Configure `serverActions.allowedOrigins` if behind a proxy.
- Keep Next.js and React updated. Security patches are released regularly.

### 43. How do you implement internationalization (i18n)?

The App Router has no built-in i18n routing (the Pages Router did). Common approach: a `[locale]` dynamic segment, locale detection and redirect in `proxy.ts` (from the `Accept-Language` header or a cookie), and a library such as `next-intl` or `react-intl` for messages, formatting and plurals. Use `generateStaticParams` to pre-render each locale, and `hreflang` alternates in metadata.

### 44. How do you add observability?

- `instrumentation.ts` with a `register()` function runs once on server start. Use it to initialize OpenTelemetry, Sentry or Datadog.
- Next.js emits OpenTelemetry spans for rendering and fetches.
- `onRequestError` in `instrumentation.ts` reports server errors.
- `useReportWebVitals` collects Core Web Vitals from the client.

### 45. How do you migrate from the Pages Router to the App Router?

Both routers work together, so migrate incrementally:

1. Upgrade Next.js and React. Create `app/layout.tsx` (replaces `_app` and `_document`).
2. Move pages one at a time. A route cannot exist in both routers.
3. Replace `getStaticProps`/`getServerSideProps` with async Server Components and cache settings.
4. Replace `next/head` with the Metadata API, and `next/router` with `next/navigation`.
5. Convert `pages/api` to Route Handlers or Server Actions.
6. Add `'use client'` to components that use hooks or browser APIs. Move context providers into a Client Component wrapper.
7. Run the official codemods: `npx @next/codemod@latest`.

### 46. What changed in Next.js 15 and 16?

**Next.js 15**
- `params`, `searchParams`, `cookies()`, `headers()` became asynchronous.
- `fetch` and GET Route Handlers are no longer cached by default.
- React 19 support, `after()` API, `next.config.ts`, Turbopack dev stable.
- Improved Server Actions security (unguessable IDs, unused actions removed).

**Next.js 16**
- Turbopack is the default bundler for dev and build.
- Cache Components and `"use cache"`. New `updateTag()` and `refresh()`. `revalidateTag()` takes a cache-life profile.
- `middleware.ts` renamed to `proxy.ts`.
- Synchronous access to request APIs removed (fully async).
- Parallel route slots require `default.tsx`.
- React 19.2 features (View Transitions, `useEffectEvent`), React Compiler support.
- Removed: AMP support, `next lint` and Node.js 18 support. `images.domains` stays deprecated in favor of `remotePatterns`.

---

## Scenario-Based Questions

### 47. A page you expected to be static is rendering dynamically. How do you debug it?

1. Run `next build` and read the route table. `○` means static, `ƒ` means dynamic (and `◐` partial prerender).
2. Search the route and its layouts for dynamic APIs: `cookies()`, `headers()`, `searchParams`, `connection()`, `draftMode()`.
3. Check for `cache: 'no-store'`, `revalidate = 0`, or `dynamic = 'force-dynamic'`.
4. If a deep component needs request data, wrap it in `<Suspense>` so the rest of the page stays static (PPR / Cache Components).
5. Check third-party libraries that read headers or cookies internally.

### 48. Build a protected dashboard with login

- `app/login/page.tsx` with a form bound to a Server Action that validates credentials, creates a session and sets an `httpOnly` cookie.
- `proxy.ts` redirects requests without a session cookie from `/dashboard/*` to `/login`.
- A `verifySession()` helper in a Data Access Layer (see [question 34](#34-how-do-you-implement-authentication-and-authorization)) is called by every dashboard Server Component and Server Action.
- Role checks happen in the data layer, not only the UI.
- `app/dashboard/loading.tsx` and `error.tsx` provide loading and error UI.
- Log out through a Server Action that deletes the cookie and redirects.

### 49. The LCP on a product page is slow. What do you do?

1. Identify the LCP element (usually the hero image) with Lighthouse or Chrome DevTools.
2. Use `next/image` with correct `sizes`, and `preload`/`priority` for that image only.
3. Serve it in AVIF/WebP from a CDN. Avoid large unoptimized originals.
4. Remove render-blocking client JS. Convert components to Server Components where possible.
5. Stream non-critical sections (reviews, recommendations) behind Suspense.
6. Cache the product data (`"use cache"` with `cacheTag`, or ISR) so the HTML comes from the CDN.
7. Self-host fonts with `next/font` and load third-party scripts with `afterInteractive` or `lazyOnload`.
8. Verify with real-user data, not only lab tests.

### 50. Design caching and revalidation for an e-commerce catalog

- Product listing and detail pages: cache with `"use cache"`, `cacheLife('hours')` and `cacheTag('products')`, `cacheTag(`product-${id}`)`.
- Pre-render popular products with `generateStaticParams`. Others render on first request.
- When an admin edits a product, the Server Action calls `updateTag(`product-${id}`)` (immediate, read-your-writes) and `revalidateTag('products', 'max')` for listing pages.
- Price and stock that must be fresh stay dynamic inside `<Suspense>` so the static shell still loads fast.
- Cart and user data are dynamic, read from cookies outside cached functions.
- A webhook Route Handler from the inventory system triggers revalidation.

### 51. Implement search with debounce and URL state

```tsx
// app/products/search.tsx
'use client';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';

export function Search() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const onChange = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);
    term ? params.set('q', term) : params.delete('q');
    router.replace(`${pathname}?${params.toString()}`);
  }, 300);

  return <input defaultValue={searchParams.get('q') ?? ''} onChange={(e) => onChange(e.target.value)} />;
}
```

```tsx
// app/products/page.tsx (Server Component)
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const products = await searchProducts(q ?? '');
  return <ProductList products={products} />;
}
```

The URL is the source of truth, so results are shareable, bookmarkable and server-rendered. Wrap the component using `useSearchParams` in `<Suspense>` for static routes.

### 52. How would you implement infinite scroll?

Render the first page on the server. A Client Component holds the loaded items, uses an `IntersectionObserver` sentinel, and calls a Server Action (or Route Handler) that returns the next page by cursor. Prefer cursor pagination over offset for stable results. Alternatively use TanStack Query's `useInfiniteQuery`, seeding it with server-fetched initial data.

---

## Best Practices

- Default to Server Components. Add `'use client'` only on interactive leaves.
- Fetch data on the server, close to where it is used. Parallelize independent requests.
- Make caching explicit (`"use cache"` in Next.js 16, or `revalidate`/tags in 15) and revalidate on demand after mutations.
- Authorize in the data layer and in every Server Action. Treat proxy checks as optimistic.
- Validate all input on the server (Zod or similar).
- Use `loading.tsx`, `error.tsx`, `not-found.tsx` and Suspense boundaries for good UX.
- Optimize LCP images with `next/image`, fonts with `next/font`, and scripts with `next/script`.
- Use the Metadata API for SEO, `sitemap.ts` and `robots.ts`.
- Keep secrets out of `NEXT_PUBLIC_` variables and use `server-only`.
- Use TypeScript and typed routes where possible.
- Monitor Core Web Vitals and errors in production.
- Keep Next.js and React updated, and run codemods when upgrading.

---

## Conclusion

These questions cover Next.js from routing basics to Server Actions, Cache Components, authentication, deployment and scenario-based design. Practice explaining the trade-offs (static vs dynamic, server vs client, caching vs freshness) and be ready to write small examples from memory.
