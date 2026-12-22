# Web Performance and Frontend Tooling Interview Questions and Answers

Framework-neutral web performance for frontend interviews: the rendering pipeline, Core Web Vitals, loading and caching, networking, JavaScript and main-thread work, build tooling, offline support and rendering strategies. React-specific code is used where it is the example.

**Related:** [React core](../react/README.md) · [React Performance](../react/performance.md) · [React Hooks](../react/hooks.md) · [React 19](../react/react-19.md) · [React Query](../react-query/README.md) · [Redux](../redux/README.md) · [Next.js](../next/README.md) · [HTML](../html/README.md) · [CSS](../css/README.md)

## Table of Contents

- [Fundamentals and Measurement](#fundamentals-and-measurement)
  - [1. What is the critical rendering path?](#1-what-is-the-critical-rendering-path)
  - [2. What is the difference between reflow (layout) and repaint?](#2-what-is-the-difference-between-reflow-layout-and-repaint)
  - [3. What are Core Web Vitals, and what are their thresholds?](#3-what-are-core-web-vitals-and-what-are-their-thresholds)
  - [4. How do you improve Largest Contentful Paint (LCP)?](#4-how-do-you-improve-largest-contentful-paint-lcp)
  - [5. How do you improve Interaction to Next Paint (INP)?](#5-how-do-you-improve-interaction-to-next-paint-inp)
  - [6. How do you fix Cumulative Layout Shift (CLS)?](#6-how-do-you-fix-cumulative-layout-shift-cls)
  - [7. How do you measure web performance (Lighthouse, WebPageTest, RUM)?](#7-how-do-you-measure-web-performance-lighthouse-webpagetest-rum)
  - [8. What is a performance budget?](#8-what-is-a-performance-budget)
- [Loading and Networking](#loading-and-networking)
  - [9. What are resource hints, and how do you control loading priority?](#9-what-are-resource-hints-and-how-do-you-control-loading-priority)
  - [10. How do you optimize images?](#10-how-do-you-optimize-images)
  - [11. How do you load web fonts without hurting performance?](#11-how-do-you-load-web-fonts-without-hurting-performance)
  - [12. How does HTTP caching work (Cache-Control, ETag, immutable, stale-while-revalidate)?](#12-how-does-http-caching-work-cache-control-etag-immutable-stale-while-revalidate)
  - [13. What is a CDN and how does it improve performance?](#13-what-is-a-cdn-and-how-does-it-improve-performance)
  - [14. How does compression (gzip, Brotli) work?](#14-how-does-compression-gzip-brotli-work)
  - [15. What are the differences between HTTP/1.1, HTTP/2 and HTTP/3?](#15-what-are-the-differences-between-http11-http2-and-http3)
- [JavaScript and the Main Thread](#javascript-and-the-main-thread)
  - [16. How do you analyze a bundle, and what is tree shaking?](#16-how-do-you-analyze-a-bundle-and-what-is-tree-shaking)
  - [17. What are code splitting and lazy loading, and how do you do them in React?](#17-what-are-code-splitting-and-lazy-loading-and-how-do-you-do-them-in-react)
  - [18. What are long tasks, and how do you reduce main-thread work?](#18-what-are-long-tasks-and-how-do-you-reduce-main-thread-work)
  - [19. When should you use Web Workers?](#19-when-should-you-use-web-workers)
- [Architecture and Tooling](#architecture-and-tooling)
  - [20. What is Vite? What is Webpack? What is the difference?](#20-what-is-vite-what-is-webpack-what-is-the-difference)
  - [21. How do you make a web app work offline (service workers, caching strategies and PWA)?](#21-how-do-you-make-a-web-app-work-offline-service-workers-caching-strategies-and-pwa)
  - [22. What are the trade-offs between SPA (CSR), SSR and SSG?](#22-what-are-the-trade-offs-between-spa-csr-ssr-and-ssg)

## Fundamentals and Measurement

### 1. What is the critical rendering path?

The critical rendering path is the sequence of steps the browser runs to turn bytes from the network into pixels.

1. **Parse HTML into the DOM.** Parsing is incremental. A preload scanner looks ahead in the markup and starts downloading images, scripts and stylesheets early.
2. **Parse CSS into the CSSOM.** CSS is render-blocking: the browser does not paint until the stylesheets it has discovered in the `<head>` are loaded and parsed.
3. **Run JavaScript.** A classic `<script>` without `async` or `defer` blocks the HTML parser, and it waits for pending CSS before it runs. `defer` and `type="module"` scripts run after parsing. `async` scripts run as soon as they download.
4. **Style.** The DOM and CSSOM combine into computed styles for every visible element (the render tree).
5. **Layout.** The browser computes the size and position of every box.
6. **Paint.** Boxes become drawing instructions (text, colors, borders, images, shadows), grouped into layers.
7. **Composite.** The compositor (usually on the GPU) stacks the layers in order. Changes to `transform` and `opacity` can be handled here without repeating layout or paint.

To shorten the path: send less render-blocking CSS and JavaScript, inline the critical CSS, defer scripts, preload late-discovered key resources (see [resource hints](#9-what-are-resource-hints-and-how-do-you-control-loading-priority)), and avoid long tasks on the main thread. The same steps repeat whenever the DOM or styles change, which is why [reflow and repaint](#2-what-is-the-difference-between-reflow-layout-and-repaint) matter.

### 2. What is the difference between reflow (layout) and repaint?

- **Reflow (layout)** recalculates the geometry of elements. It is triggered by changes that affect size or position: `width`, `height`, `margin`, `padding`, `top`, `font-size`, adding or removing DOM nodes, resizing the window, and reading some layout properties (see below). A reflow of one element can affect its children, ancestors and siblings.
- **Repaint** redraws pixels without changing geometry: `color`, `background-color`, `box-shadow`, `visibility`, `outline`.
- **Composite-only** changes (`transform`, `opacity`, and `filter` on a promoted layer) skip layout and paint, so they are the cheapest to animate.

Cost order: reflow (style, layout, paint, composite) > repaint (style, paint, composite) > composite only.

**Layout thrashing** happens when JavaScript alternates reading layout values (`offsetWidth`, `getBoundingClientRect()`, `scrollTop`) and writing styles. Each read forces the browser to run layout synchronously to give an up-to-date value.

```js
// Slow: a forced synchronous layout on every iteration
for (const el of items) {
  el.style.width = box.offsetWidth + 'px';
}

// Better: batch all reads first, then all writes
const width = box.offsetWidth;
for (const el of items) {
  el.style.width = width + 'px';
}
```

Other ways to reduce the cost: change classes instead of many inline styles, build DOM changes off-document (or use a `DocumentFragment`), animate `transform` and `opacity`, and use `will-change` sparingly because every promoted layer uses memory. See also [CSS containment and `content-visibility`](../css/README.md).

### 3. What are Core Web Vitals, and what are their thresholds?

Core Web Vitals are the subset of Web Vitals that Google treats as the main user-experience signals. Each one is judged at the **75th percentile of real-user page loads**, so at least 75% of visits must fall in the "good" range.

| Metric | What it measures | Good | Needs improvement | Poor |
|--------|------------------|------|-------------------|------|
| **LCP** (Largest Contentful Paint) | Loading: when the largest image or text block in the viewport is rendered | ≤ 2.5 s | 2.5 s to 4 s | > 4 s |
| **INP** (Interaction to Next Paint) | Responsiveness: how long the page takes to show a visual response to clicks, taps and key presses | ≤ 200 ms | 200 ms to 500 ms | > 500 ms |
| **CLS** (Cumulative Layout Shift) | Visual stability: how much visible content moves unexpectedly | ≤ 0.1 | 0.1 to 0.25 | > 0.25 |

- INP replaced First Input Delay (FID) as a Core Web Vital in March 2024.
- Supporting metrics: **TTFB** (time to first byte, about 0.8 s or less is good) and **FCP** (first contentful paint, 1.8 s or less is good). A slow TTFB makes a good LCP hard to reach.
- Why it matters: the metrics track real user experience, and Google uses them as a Search ranking signal. Faster pages also tend to convert better.
- How to measure: field data from the Chrome UX Report (CrUX) and your own [RUM](#7-how-do-you-measure-web-performance-lighthouse-webpagetest-rum), lab data from Lighthouse and DevTools.
- Fixes: see [LCP](#4-how-do-you-improve-largest-contentful-paint-lcp), [INP](#5-how-do-you-improve-interaction-to-next-paint-inp) and [CLS](#6-how-do-you-fix-cumulative-layout-shift-cls).

Interview tip: define the three metrics, state the thresholds and the 75th percentile rule, and give one concrete fix for each.

### 4. How do you improve Largest Contentful Paint (LCP)?

LCP is the render time of the largest image, video poster, background image or text block visible in the viewport. Break it into four parts and fix the biggest one: **TTFB**, **resource load delay** (time before the browser starts fetching the LCP resource), **resource load duration**, and **element render delay**.

- **Reduce TTFB:** cache HTML at a [CDN](#13-what-is-a-cdn-and-how-does-it-improve-performance), speed up the server and database, avoid redirect chains, use [HTTP/2 or HTTP/3](#15-what-are-the-differences-between-http11-http2-and-http3).
- **Make the LCP resource discoverable early:** put the hero image in the HTML (an `<img>`), not in CSS or JavaScript-injected markup. If it must be found late, add `<link rel="preload">`.
- **Raise its priority and never lazy-load it:** use `fetchpriority="high"` and do not add `loading="lazy"` to above-the-fold images.
- **Make it smaller:** modern formats and responsive sizes (see [image optimization](#10-how-do-you-optimize-images)), plus [compression](#14-how-does-compression-gzip-brotli-work) for text-based LCP resources.
- **Remove render delay:** inline critical CSS, defer non-critical CSS and scripts, and do not hide the content behind client-side rendering. An SPA that waits for JavaScript and an API call before showing the hero has a late LCP (see [SPA vs SSR vs SSG](#22-what-are-the-trade-offs-between-spa-csr-ssr-and-ssg)).

```html
<link rel="preload" as="image" href="/img/hero-1600.avif" imagesrcset="/img/hero-800.avif 800w, /img/hero-1600.avif 1600w" imagesizes="100vw" fetchpriority="high">
<img src="/img/hero-1600.avif" srcset="/img/hero-800.avif 800w, /img/hero-1600.avif 1600w" sizes="100vw"
     width="1600" height="800" alt="Product hero" fetchpriority="high">
```

### 5. How do you improve Interaction to Next Paint (INP)?

INP observes the latency of all clicks, taps and key presses during a visit and reports a value near the slowest one. Each interaction has three parts: **input delay** (the main thread is busy when the user interacts), **processing time** (event handlers run) and **presentation delay** (the browser renders the next frame).

- **Break up long tasks** so the browser can respond to input between chunks (see [long tasks and main-thread work](#18-what-are-long-tasks-and-how-do-you-reduce-main-thread-work)).
- **Keep event handlers small.** Update the UI first and defer analytics, logging and non-urgent work (`requestIdleCallback`, `setTimeout`, or `scheduler.postTask` where available).
- **Move heavy computation to a [Web Worker](#19-when-should-you-use-web-workers).**
- **Reduce rendering cost:** keep the DOM small, avoid [layout thrashing](#2-what-is-the-difference-between-reflow-layout-and-repaint), use `content-visibility: auto` for off-screen sections, and virtualize long lists.
- **Limit third-party scripts** (tag managers, chat widgets, ads), which compete for the main thread.
- **In React:** mark non-urgent updates as transitions so typing and clicking stay responsive. See [useTransition and useDeferredValue](../react/hooks.md#11-what-are-usetransition-and-usedeferredvalue) and the [React performance guide](../react/performance.md#7-how-do-you-prevent-unnecessary-re-renders-and-optimize-react-performance).

Lab tools cannot measure real INP, because it needs real interactions. Use field data (CrUX, the `web-vitals` library) to find slow interactions, then reproduce them in the DevTools Performance panel. Total Blocking Time (TBT) in Lighthouse is a lab proxy.

### 6. How do you fix Cumulative Layout Shift (CLS)?

A layout shift happens when a visible element moves between frames without user input. The score is the impact fraction (how much of the viewport moved) multiplied by the distance fraction (how far it moved). CLS reports the worst burst of shifts (a session window) during the page's life. Shifts within about 500 ms after a user interaction are not counted.

Common causes and fixes:

- **Images, videos and iframes without dimensions.** Set `width` and `height` attributes, or use CSS `aspect-ratio`, so the browser reserves space before the file loads.
- **Ads, embeds and late-injected banners.** Reserve a slot with a fixed or minimum height. Insert dynamic content below the viewport or in response to a user action, not above existing content.
- **Web fonts swapping in.** Preload key fonts, use `font-display`, and match the fallback font metrics (see [font loading](#11-how-do-you-load-web-fonts-without-hurting-performance)).
- **Animations that change layout.** Animate `transform` instead of `top`, `left`, `width` or `height`.
- **Client-side rendered content that replaces a smaller placeholder.** Use skeletons with the same dimensions as the final content.

```css
img, video { max-width: 100%; height: auto; }
.ad-slot { min-height: 250px; }       /* reserve space for the ad */
.card-image { aspect-ratio: 16 / 9; } /* reserve space before the image loads */
```

### 7. How do you measure web performance (Lighthouse, WebPageTest, RUM)?

Use both lab and field data.

- **Lab data** is collected in a controlled environment, so it is reproducible and good for debugging and CI. Tools: **Lighthouse** (in Chrome DevTools, the CLI, or Lighthouse CI), the DevTools **Performance** and **Network** panels, and **WebPageTest** (real browsers on chosen devices, locations and throttled networks, with waterfalls and filmstrips).
- **Field data** comes from real users, so it shows the real distribution of devices and networks. Sources: the Chrome UX Report (CrUX, 28 days of Chrome data, shown in PageSpeed Insights and Search Console) and your own **real user monitoring (RUM)**.

Lighthouse cannot measure INP, because it does not interact with the page. Its Total Blocking Time is the closest lab proxy.

Collecting RUM with the `web-vitals` library:

```js
import { onLCP, onINP, onCLS } from 'web-vitals';

function sendToAnalytics(metric) {
  // sendBeacon survives page unloads
  navigator.sendBeacon('/analytics', JSON.stringify({
    name: metric.name,
    value: metric.value,
    id: metric.id,
    rating: metric.rating, // 'good' | 'needs-improvement' | 'poor'
  }));
}

onLCP(sendToAnalytics);
onINP(sendToAnalytics);
onCLS(sendToAnalytics);
```

Report the 75th percentile, segment by device and country, and use the `web-vitals/attribution` build to see which element or script caused a bad value.

### 8. What is a performance budget?

A performance budget is a set of limits that a page or build must stay within, so performance does not regress unnoticed. Budgets can be based on:

- **Quantities:** total JavaScript (compressed), image weight, number of requests, number of third-party scripts.
- **Timings:** LCP, INP, CLS, TTFB, Total Blocking Time.
- **Scores:** a minimum Lighthouse performance score.

Enforce budgets in CI so a pull request fails when it goes over:

```json
{
  "size-limit": [
    { "path": "dist/assets/index-*.js", "limit": "170 kB" }
  ]
}
```

(`170 kB` is an example. Choose limits from your own baseline and target devices.) Other options: Lighthouse CI assertions, webpack's `performance.maxAssetSize`, and Vite's `build.chunkSizeWarningLimit`. Review the budget when the product changes, and track real-user metrics to confirm the lab budget matches what users experience.

## Loading and Networking

### 9. What are resource hints, and how do you control loading priority?

| Hint | What it does | Use for |
|------|--------------|---------|
| `<link rel="preload">` | Fetches a resource needed by the **current** page early, at high priority. Needs `as`. | LCP image, key font (add `crossorigin`), critical CSS or script found late |
| `<link rel="preconnect">` | Opens the connection (DNS, TCP, TLS) to another origin early. | A few third-party origins used soon (CDN, API, fonts) |
| `<link rel="dns-prefetch">` | Resolves DNS only. Cheaper, weaker. | Many third-party origins, or a fallback for `preconnect` |
| `<link rel="prefetch">` | Fetches a resource at low priority for a **future** navigation. | Next-page route chunks or data |
| `<link rel="modulepreload">` | Fetches and parses an ES module and its dependencies early. | Module entry points |
| `fetchpriority="high"` or `"low"` | Raises or lowers the priority of an `<img>`, `<link>`, `<script>` or `fetch()`. | Boost the LCP image, lower carousel images and non-critical scripts |
| `loading="lazy"` | Delays offscreen `<img>` and `<iframe>` until the user scrolls near them. | Below-the-fold images and embeds |
| `async` / `defer` | Stops scripts from blocking the HTML parser. | Almost every script |

Rules of thumb:

- Overusing `preload` and `preconnect` makes everything compete and can slow the important resources. Preload only what is critical, and confirm in the Network panel that the preloaded file is actually used (otherwise the browser warns).
- Never put `loading="lazy"` on the LCP image.
- The Speculation Rules API (Chromium) can prefetch or prerender likely next pages for near-instant navigations.

The syntax and examples are in the HTML guide: [How do you control resource loading](../html/README.md#14-how-do-you-control-resource-loading-preload-preconnect-loading-fetchpriority).

### 10. How do you optimize images?

Images are usually the largest part of a page and often the LCP element.

- **Choose the format:** AVIF and WebP are much smaller than JPEG and PNG at similar quality, with AVIF usually smallest. Use JPEG or PNG as the fallback, and SVG for logos and icons.
- **Serve the right size:** use `srcset` and `sizes` so a phone does not download a desktop image.
- **Reserve space:** set `width` and `height` (or `aspect-ratio`) to prevent layout shift.
- **Load smartly:** `loading="lazy"` below the fold, `fetchpriority="high"` on the LCP image, and `decoding="async"`.
- **Compress and resize at build time or at the CDN** (image CDN or framework image component), and strip metadata.
- **Use the right tool:** video instead of animated GIF, CSS or SVG instead of bitmap decorations.

`srcset` with `w` descriptors lists the available file widths. `sizes` tells the browser how wide the image will be displayed (before layout runs), and the browser picks the best file for that width and the device pixel ratio.

The markup (`<img srcset sizes>` and `<picture>` for AVIF and WebP) is shown in the HTML guide: [How do you use images correctly](../html/README.md#8-how-do-you-use-images-correctly-alt-text-responsive-images-lazy-loading). Frameworks such as Next.js ship an image component that automates resizing, formats and lazy loading.

### 11. How do you load web fonts without hurting performance?

Fonts cause two problems: invisible text while the font loads (FOIT) and layout shift when the fallback is swapped for the web font (FOUT).

- **Use `font-display`:** `swap` shows fallback text immediately and swaps later. `optional` swaps only if the font is already available, which avoids layout shift. `fallback` is a compromise.
- **Preload the critical font file** (`rel="preload"`, `as="font"`, `type="font/woff2"`, and `crossorigin` even for same-origin fonts).
- **Use WOFF2**, **subset** the font to the characters you need (`unicode-range`), and limit weights and styles. A variable font can replace several static files.
- **Self-host** to avoid an extra connection to a third-party origin.
- **Match fallback metrics** with `size-adjust`, `ascent-override`, `descent-override` and `line-gap-override` on a fallback `@font-face`, so the swap moves little or nothing.

```css
@font-face {
  font-family: "Inter";
  src: url("/fonts/inter-var.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@font-face {
  font-family: "Inter Fallback";
  src: local("Arial");
  size-adjust: 107%; /* example value: tune it for the font pair */
}

body { font-family: "Inter", "Inter Fallback", sans-serif; }
```

### 12. How does HTTP caching work (Cache-Control, ETag, immutable, stale-while-revalidate)?

HTTP caching lets the browser (and shared caches such as a CDN) reuse a response instead of downloading it again. The server controls it with response headers.

| Directive | Meaning |
|-----------|---------|
| `max-age=N` | The response is fresh for N seconds in any cache. |
| `s-maxage=N` | Like `max-age`, but only for shared caches (CDNs, proxies). |
| `no-cache` | A cache may store the response but must revalidate it with the server before reusing it. |
| `no-store` | Do not store the response at all (sensitive data). |
| `public` / `private` | `private` means only the user's browser may store it, not a shared cache. |
| `immutable` | The response will never change while fresh, so the browser skips revalidation even on reload. |
| `stale-while-revalidate=N` | After it becomes stale, a cache may serve the old response for N more seconds while it fetches a fresh one in the background. |
| `stale-if-error=N` | A cache may serve a stale response for N seconds if the origin fails. |

**Validation:** when a response becomes stale, the browser sends a conditional request with `If-None-Match` (the `ETag` value) or `If-Modified-Since` (the `Last-Modified` value). If nothing changed, the server replies `304 Not Modified` with no body.

A practical strategy:

```http
# Fingerprinted assets (app.3f9a1c.js): cache for a year, never revalidate
Cache-Control: public, max-age=31536000, immutable

# HTML documents: always revalidate, so a deploy is visible immediately
Cache-Control: no-cache

# Cacheable API or page data: short freshness plus background refresh
Cache-Control: public, max-age=60, stale-while-revalidate=300
```

Use content hashes in file names (`app.3f9a1c.js`) so a new deploy changes the URL, which makes long cache lifetimes safe. Use the `Vary` header when a response depends on a request header (for example `Vary: Accept-Encoding`).

### 13. What is a CDN and how does it improve performance?

A content delivery network is a group of servers (edge locations) around the world that cache and serve your content close to users.

- **Lower latency:** shorter network distance, so lower TTFB. The edge also terminates TLS and speaks HTTP/2 or HTTP/3 to the browser.
- **Less origin load and better scalability:** cache hits never reach your server, and the CDN absorbs traffic spikes and some attacks.
- **Extra features:** compression, image resizing and format conversion, edge functions, and DDoS protection.

How it works: the browser requests a URL, the nearest edge returns a cached copy (a hit), or fetches it from the origin and stores it (a miss), according to `Cache-Control` and the cache key (URL, plus any headers or cookies you include).

Practical points:

- Use `s-maxage` for CDN-specific lifetimes, and fingerprinted file names for static assets so you never need to purge them.
- Do not cache personalized responses in a shared cache. Mark them `private` or `no-store`, and keep cookies out of the cache key for public pages.
- Purge or use `stale-while-revalidate` for content that changes (HTML, product data).
- Check the `Age` header and the CDN's cache-status header to confirm hits.

### 14. How does compression (gzip, Brotli) work?

The browser sends `Accept-Encoding: gzip, deflate, br`, and the server replies with a compressed body and `Content-Encoding: br` (or `gzip`). Compress **text** formats (HTML, CSS, JavaScript, JSON, SVG, fonts that are not already compressed). Do not compress JPEG, PNG, WebP, AVIF, video or WOFF2, which are already compressed.

- **gzip** is supported everywhere and is fast.
- **Brotli (`br`)** usually produces smaller files than gzip, especially at high levels. Browsers accept it over HTTPS only.
- **Pre-compress static assets** at build time with the highest Brotli level, and serve them from the CDN or web server. For dynamic responses, use a lower level (for example Brotli 4 to 5) to limit CPU time.
- Send `Vary: Accept-Encoding` so caches store each encoding separately.
- Minification (removing whitespace, shortening names) is separate from compression, and you want both.

```nginx
# nginx example
gzip on;
gzip_types text/css application/javascript application/json image/svg+xml;
# Brotli needs the ngx_brotli module
brotli on;
brotli_comp_level 5;
brotli_types text/css application/javascript application/json image/svg+xml;
```

### 15. What are the differences between HTTP/1.1, HTTP/2 and HTTP/3?

- **HTTP/1.1:** one request at a time per connection. Browsers open up to about six connections per origin, and a slow response blocks the ones behind it on the same connection (head-of-line blocking). Workarounds were domain sharding, sprites and concatenating files.
- **HTTP/2:** a binary protocol that **multiplexes** many requests over one TCP connection, compresses headers (HPACK), and lets the server prioritize streams. Many small files are no longer costly. Server push was dropped by browsers (Chrome removed it), so use `preload` and `103 Early Hints` instead. One lost TCP packet still stalls every stream on the connection (TCP head-of-line blocking).
- **HTTP/3:** runs over **QUIC on UDP**. Streams are independent, so packet loss only delays the affected stream. It has a faster connection setup (TLS 1.3 is built in, with 1-RTT and optional 0-RTT resumption) and **connection migration**, so a phone moving from Wi-Fi to mobile data keeps its connection. Browsers learn about it from an `Alt-Svc` response header (or DNS records) and fall back to HTTP/2 if UDP is blocked.

Practical effects: with HTTP/2 and HTTP/3, domain sharding is counterproductive, file concatenation matters less (but fewer, well-split bundles still help compression and caching), and a CDN that supports HTTP/3 improves performance on lossy mobile networks. All browsers require HTTPS for HTTP/2 and HTTP/3. You can check the protocol in the DevTools Network panel ("Protocol" column: `h2`, `h3`).

## JavaScript and the Main Thread

### 16. How do you analyze a bundle, and what is tree shaking?

**Analyze first.** Visualize what is in the bundle and find the largest dependencies and duplicates:

- Treemap tools: `rollup-plugin-visualizer` or `vite-bundle-visualizer` (Vite), `webpack-bundle-analyzer` (webpack), `source-map-explorer` (any build with source maps).
- DevTools **Coverage** tab: shows how much downloaded JavaScript and CSS ran during a session.
- Check the cost of a package before installing it (for example on Bundlephobia).

**Tree shaking** removes exports that are never imported. It depends on the static structure of ES modules (`import` and `export`), so the bundler can prove that code is unused. It does not work reliably with CommonJS (`require`).

- Prefer ES module builds of libraries (`lodash-es`, not `lodash`).
- Import only what you need.
- Libraries mark side-effect-free code with `"sideEffects": false` in `package.json`, which lets bundlers drop unused whole modules.
- Barrel files (`index.js` re-exporting everything) can defeat tree shaking if modules have side effects.
- Run the production build, which also minifies and removes dead code.

```js
// Pulls in the whole CommonJS library
import _ from 'lodash';

// Bundles only what is used
import debounce from 'lodash/debounce';
// or with the ESM build: import { debounce } from 'lodash-es';
```

Common fixes after analysis: replace heavy libraries with smaller ones (for example a lighter date library), remove duplicate versions of the same package, load rarely used code with [dynamic `import()`](#17-what-are-code-splitting-and-lazy-loading-and-how-do-you-do-them-in-react), and set a [performance budget](#8-what-is-a-performance-budget).

### 17. What are code splitting and lazy loading, and how do you do them in React?

Code splitting is a bundler feature and is not tied to a framework. A dynamic `import()` tells the bundler (Vite, webpack, Rollup, esbuild, Parcel) to emit a separate chunk, and the browser downloads it only when the import runs.

```js
button.addEventListener('click', async () => {
  const { openEditor } = await import('./editor.js'); // separate chunk, loaded on demand
  openEditor();
});
```

The examples below use React (`React.lazy()` and `Suspense`) to apply the same idea to components.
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

### 18. What are long tasks, and how do you reduce main-thread work?

The browser runs JavaScript, style, layout and paint on one main thread. A **long task** is any task that blocks it for more than 50 ms. While it runs, the page cannot respond to input, which hurts INP and Total Blocking Time (TBT).

Typical causes: large JavaScript bundles to parse and execute, hydration of big pages, heavy loops, large DOM updates, forced layouts, and third-party scripts.

Fixes:

- **Ship less JavaScript** ([code splitting](#17-what-are-code-splitting-and-lazy-loading-and-how-do-you-do-them-in-react), [tree shaking](#16-how-do-you-analyze-a-bundle-and-what-is-tree-shaking)).
- **Break work into chunks and yield** to the browser between them.
- **Defer non-urgent work** with `requestIdleCallback` or `scheduler.postTask` where available.
- **Move heavy computation to a [Web Worker](#19-when-should-you-use-web-workers).**
- **Delay third-party scripts** until after load or interaction.
- **Reduce DOM size and rendering work** (virtualized lists, `content-visibility: auto`).

```js
// scheduler.yield() is not available in every browser, so fall back to setTimeout
function yieldToMain() {
  if (globalThis.scheduler?.yield) return scheduler.yield();
  return new Promise((resolve) => setTimeout(resolve, 0));
}

async function processItems(items) {
  let deadline = performance.now() + 50;
  for (const item of items) {
    handle(item);
    if (performance.now() > deadline) {
      await yieldToMain();                   // let input and paint run
      deadline = performance.now() + 50;
    }
  }
}
```

Detect long tasks in the field (Chromium browsers support this API):

```js
new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log('Long task:', Math.round(entry.duration), 'ms');
  }
}).observe({ type: 'longtask', buffered: true });
```

### 19. When should you use Web Workers?

A Web Worker runs JavaScript on a separate thread, so heavy work does not block the main thread. Workers have no access to the DOM. They communicate with the page through `postMessage`, and data is copied with the structured clone algorithm. Large `ArrayBuffer`s can be **transferred** instead of copied.

Good uses: parsing or transforming large JSON or CSV, image or audio processing, search indexing, compression, cryptography, diffing, and running WebAssembly. Avoid them for small tasks, because creating a worker and passing messages has a cost.

```js
// main.js
const worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
worker.postMessage({ rows: bigArray });
worker.onmessage = (e) => render(e.data);

// worker.js
self.onmessage = (e) => {
  const result = heavyComputation(e.data.rows);
  self.postMessage(result);
};
```

Notes:

- Vite and webpack 5 understand the `new Worker(new URL(...))` form and bundle the worker file.
- Libraries such as Comlink wrap `postMessage` in a promise-based API.
- A **Service Worker** is a different kind of worker (a network proxy, see [service workers](#21-how-do-you-make-a-web-app-work-offline-service-workers-caching-strategies-and-pwa)). A **Shared Worker** is shared between tabs.
- `SharedArrayBuffer` requires a cross-origin isolated page.

## Architecture and Tooling

### 20. What is Vite? What is Webpack? What is the difference?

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

### 21. How do you make a web app work offline (service workers, caching strategies and PWA)?

Offline browsing in a web app (React or any other framework) is achieved through **Progressive Web Apps (PWA)** using **Service Workers** and caching strategies. This allows your app to work without an internet connection by storing resources locally and serving them when the network is unavailable.

**How It Works:**

1. **Service Worker**: A JavaScript file that runs in the background, separate from your web page. It acts as a proxy between your app and the network, intercepting requests and serving cached responses when offline.

2. **Caching**: Resources (HTML, CSS, JS, images, API responses) are stored in the browser's Cache API. The service worker decides when to use cached data vs. fetching from the network.

3. **Manifest File**: Defines your app as installable and provides metadata for "Add to Home Screen" functionality.

**Key Concepts:**

- **Service Workers** run on a separate thread and can work even when the page is closed
- **Cache API** provides persistent storage that survives page refreshes
- **Event-driven**: Service workers respond to install, activate, and fetch events
- **Lifecycle**: Install → Activate → Fetch (intercepting network requests)
- **HTTPS required**: service workers work only on secure origins (`localhost` is allowed during development)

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

**In your app's entry file:**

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
<link rel="manifest" href="/manifest.json" />
<meta name="theme-color" content="#000000" />
```

**Explanation:** The manifest makes your app installable. It defines how the app appears when added to the home screen, what icon to use, and the start URL. The theme-color meta tag sets the browser UI color.

#### 4. Offline Detection

```js
function updateStatus() {
  document.body.classList.toggle('offline', !navigator.onLine);
}
window.addEventListener('online', updateStatus);
window.addEventListener('offline', updateStatus);
updateStatus();
```

**Explanation:** `navigator.onLine` gives the initial status, but it is not always reliable: `true` only means the device has a network connection, not that your server is reachable. The `online` and `offline` events fire when the browser detects network changes. In React, wrap this in [`useSyncExternalStore`](../react/hooks.md#13-what-is-usesyncexternalstore).

#### 5. Caching Strategies

**Cache First (for static assets):**
- Check cache first, use if found
- Only fetch from network if not in cache
- Best for: Images, fonts, CSS, JS files that rarely change

**Network First (for API calls):**
- Try network first, fall back to cache if offline
- Updates cache with fresh data when online
- Best for: API responses, dynamic content that changes frequently

**Stale While Revalidate (for content that can be slightly old):**
- Serve the cached copy immediately, and fetch a fresh copy in the background to update the cache
- Best for: avatars, non-critical API data, assets without fingerprinted file names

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

For Vite projects, `vite-plugin-pwa` generates the service worker and manifest using Workbox.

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

### 22. What are the trade-offs between SPA (CSR), SSR and SSG?

| | **SPA (client-side rendering)** | **SSR** | **SSG** |
|---|---|---|---|
| HTML sent | Nearly empty shell, JavaScript builds the page | Full HTML rendered on each request | Full HTML built ahead of time at build |
| TTFB | Fast (static shell) | Slower (server renders first) | Fastest (served from CDN) |
| FCP and LCP | Late: waits for JavaScript and data | Early | Early |
| Interactivity | After JavaScript runs | After hydration | After hydration |
| SEO and link previews | Weaker, relies on crawlers running JavaScript | Good | Good |
| Fresh or personalized data | Yes, fetched on the client | Yes | Stale until rebuild, unless revalidated |
| Server cost | Low (static hosting) | Higher (renders per request) | Low |
| Good for | Dashboards behind login, highly interactive apps | Personalized or frequently changing public pages | Docs, blogs, marketing, catalogs |

Related approaches:

- **ISR (incremental static regeneration):** static pages that are regenerated in the background after a set time or on demand.
- **Streaming SSR:** send the HTML in chunks as data becomes ready, so the user sees the shell early.
- **Partial or selective hydration and islands:** hydrate only the interactive parts, so less JavaScript runs.
- **React Server Components:** server-only components ship no JavaScript to the browser (see [Server Components](../react/react-19.md#8-what-are-server-components-and-server-actions)).

SSR and SSG improve FCP and LCP, but hydration still costs main-thread time, so measure INP and TBT too. Most real applications mix strategies per route. For the framework implementation (Next.js rendering strategies, caching and streaming) see [the Next.js guide](../next/README.md).
