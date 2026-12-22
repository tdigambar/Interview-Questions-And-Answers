# HTML Interview Questions and Answers

HTML fundamentals, accessibility, forms, performance and modern platform features for frontend interviews.

**Related:** [Web Performance and Frontend Tooling](../web-performance/README.md) · [CSS](../css/README.md)

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What is the basic structure of an HTML document, and why is the doctype needed?](#1-what-is-the-basic-structure-of-an-html-document-and-why-is-the-doctype-needed)
  - [2. What is the difference between HTML and XHTML?](#2-what-is-the-difference-between-html-and-xhtml)
  - [3. What is the difference between block-level and inline elements, and between `<div>` and `<span>`?](#3-what-is-the-difference-between-block-level-and-inline-elements-and-between-div-and-span)
  - [4. What are semantic elements and why do they matter?](#4-what-are-semantic-elements-and-why-do-they-matter)
  - [5. What is the difference between `<strong>`/`<em>` and `<b>`/`<i>`?](#5-what-is-the-difference-between-strongem-and-bi)
  - [6. How do links work, and how do you open them safely in a new tab?](#6-how-do-links-work-and-how-do-you-open-them-safely-in-a-new-tab)
  - [7. What list and table elements exist, and how do you make tables accessible?](#7-what-list-and-table-elements-exist-and-how-do-you-make-tables-accessible)
  - [8. How do you use images correctly (alt text, responsive images, lazy loading)?](#8-how-do-you-use-images-correctly-alt-text-responsive-images-lazy-loading)
- [Intermediate Level](#intermediate-level)
  - [9. How do HTML forms work, and which input types and attributes matter?](#9-how-do-html-forms-work-and-which-input-types-and-attributes-matter)
  - [10. How does built-in form validation work?](#10-how-does-built-in-form-validation-work)
  - [11. How do you make forms and pages accessible?](#11-how-do-you-make-forms-and-pages-accessible)
  - [12. What is ARIA, and what is the first rule of ARIA?](#12-what-is-aria-and-what-is-the-first-rule-of-aria)
  - [13. How do `<script>` async and defer differ?](#13-how-do-script-async-and-defer-differ)
  - [14. How do you control resource loading (preload, preconnect, loading, fetchpriority)?](#14-how-do-you-control-resource-loading-preload-preconnect-loading-fetchpriority)
  - [15. What meta tags and head elements matter for SEO and sharing?](#15-what-meta-tags-and-head-elements-matter-for-seo-and-sharing)
  - [16. How do you add structured data?](#16-how-do-you-add-structured-data)
  - [17. What are data attributes and when do you use them?](#17-what-are-data-attributes-and-when-do-you-use-them)
  - [18. How do `<audio>` and `<video>` work?](#18-how-do-audio-and-video-work)
- [Advanced Level](#advanced-level)
  - [19. How do `<dialog>` and the popover attribute work?](#19-how-do-dialog-and-the-popover-attribute-work)
  - [20. What are Web Components?](#20-what-are-web-components)
  - [21. What is the difference between `<canvas>` and `<svg>`?](#21-what-is-the-difference-between-canvas-and-svg)
  - [22. Which attributes and practices keep HTML secure?](#22-which-attributes-and-practices-keep-html-secure)
  - [23. What is the difference between `<iframe>`, `<embed>` and `<object>`?](#23-what-is-the-difference-between-iframe-embed-and-object)
  - [24. How does the browser turn HTML into a rendered page?](#24-how-does-the-browser-turn-html-into-a-rendered-page)
  - [25. What happened to HTML5 offline features like AppCache, and what replaces them?](#25-what-happened-to-html5-offline-features-like-appcache-and-what-replaces-them)

## Basic Level

### 1. What is the basic structure of an HTML document, and why is the doctype needed?
`<!DOCTYPE html>` puts the browser in standards mode. Without it, browsers use quirks mode, which emulates old rendering behaviour. Always set `lang` on `<html>` (used by screen readers, translation and hyphenation), declare UTF-8, and include the viewport meta tag.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page title</title>
</head>
<body>
  <h1>Hello</h1>
</body>
</html>
```

### 2. What is the difference between HTML and XHTML?
HTML is parsed leniently: missing end tags, unquoted attributes and case differences are tolerated. XHTML is XML-based and must be well-formed (closed tags, quoted attributes, lowercase names), and served as `application/xhtml+xml` so a single error stops rendering. HTML5 is the living standard, and the HTML syntax is what almost all sites use.

### 3. What is the difference between block-level and inline elements, and between `<div>` and `<span>`?
`<div>` is a generic block container and `<span>` is a generic inline container. Neither has meaning. Use them only when no semantic element fits. "Block" and "inline" are default CSS display values, not content categories. Real content models (for example, what an `<a>` or `<p>` may contain) are defined by the HTML spec's content categories, and can be changed with CSS `display`.

### 4. What are semantic elements and why do they matter?
Semantic elements describe meaning, not appearance. They give assistive technology landmarks and structure, help search engines understand the page, and make code easier to read. Examples: `<header>`, `<nav>`, `<main>` (one visible per page), `<article>`, `<section>`, `<aside>`, `<footer>`, `<figure>`/`<figcaption>`, `<time>`, `<address>`.

```html
<body>
  <header><nav aria-label="Primary">...</nav></header>
  <main>
    <article>
      <h1>Title</h1>
      <p>Published <time datetime="2026-12-01">1 Dec 2026</time></p>
    </article>
    <aside>Related links</aside>
  </main>
  <footer>...</footer>
</body>
```

Use one `<h1>` per page by convention, and do not skip heading levels. A `<section>` should have a heading, otherwise use `<div>`.

### 5. What is the difference between `<strong>`/`<em>` and `<b>`/`<i>`?
`<strong>` marks strong importance and `<em>` marks stress emphasis, and screen readers may convey them. `<b>` and `<i>` have no importance meaning: they mark text drawn to attention (such as keywords) or an alternate voice (a technical term, a ship name). Use CSS for purely visual bold or italic.

### 6. How do links work, and how do you open them safely in a new tab?
```html
<a href="/about">Internal</a>
<a href="https://example.com" target="_blank" rel="noopener noreferrer">External</a>
<a href="#section-2">Fragment</a>
<a href="mailto:hi@example.com">Email</a>
<a href="/report.pdf" download>Download</a>
```

Modern browsers treat `target="_blank"` as `noopener` by default, but writing it is still harmless. `noreferrer` also hides the Referer header. Use `rel="nofollow"`, `rel="sponsored"` or `rel="ugc"` for links you do not want to endorse for SEO. Links must go somewhere (`href`); use `<button>` for actions.

### 7. What list and table elements exist, and how do you make tables accessible?
Lists: `<ul>` (unordered), `<ol>` (ordered, supports `start`, `reversed`), `<dl>` with `<dt>`/`<dd>` (name-value groups). Tables are for tabular data, never for layout.

```html
<table>
  <caption>Quarterly sales</caption>
  <thead>
    <tr><th scope="col">Quarter</th><th scope="col">Revenue</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Q1</th><td>$10k</td></tr>
  </tbody>
</table>
```

`<caption>`, `<th>` with `scope`, and `<thead>/<tbody>` give screen readers the header relationships.

### 8. How do you use images correctly (alt text, responsive images, lazy loading)?
`alt` describes the image's purpose. Use `alt=""` for decorative images so screen readers skip them. Always set `width` and `height` (or CSS `aspect-ratio`) to prevent layout shift.

```html
<img src="photo-800.jpg"
     srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1600.jpg 1600w"
     sizes="(min-width: 60rem) 50vw, 100vw"
     width="800" height="600" alt="A hiker on a ridge at sunrise"
     loading="lazy" decoding="async">

<picture>
  <source type="image/avif" srcset="photo.avif">
  <source type="image/webp" srcset="photo.webp">
  <img src="photo.jpg" width="800" height="600" alt="A hiker on a ridge at sunrise">
</picture>
```

`srcset` with `sizes` lets the browser pick by resolution and layout width. `<picture>` is for format switching and art direction (different crops via `media`). Do not lazy-load the LCP image (the main above-the-fold image). Use `fetchpriority="high"` on it instead.

## Intermediate Level

### 9. How do HTML forms work, and which input types and attributes matter?
A form submits named controls using `action` and `method`. Every control needs a label. Use the right `type` to get proper mobile keyboards and built-in validation.

```html
<form action="/signup" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required>

  <label>Password
    <input name="password" type="password" minlength="12" autocomplete="new-password" required>
  </label>

  <label for="age">Age</label>
  <input id="age" name="age" type="number" min="18" max="120" inputmode="numeric">

  <fieldset>
    <legend>Plan</legend>
    <label><input type="radio" name="plan" value="free" checked> Free</label>
    <label><input type="radio" name="plan" value="pro"> Pro</label>
  </fieldset>

  <button type="submit">Sign up</button>
</form>
```

Other types: `tel`, `url`, `date`, `time`, `datetime-local`, `range`, `color`, `search`, `file`, `hidden`. A `<button>` inside a form defaults to `type="submit"`, so set `type="button"` for non-submit buttons.

### 10. How does built-in form validation work?
The browser validates against constraint attributes (`required`, `min`, `max`, `minlength`, `maxlength`, `pattern`, `type`) before submit, and exposes the Constraint Validation API. Style states with `:user-invalid` / `:user-valid` (they apply after user interaction, unlike `:invalid`). Client validation is only a convenience. Always validate on the server.

```html
<input id="zip" name="zip" pattern="[0-9]{5}" title="Five digits" required>
```

```js
const input = document.querySelector('#zip');
input.addEventListener('input', () => {
  input.setCustomValidity(input.value === '00000' ? 'Not a valid ZIP' : '');
});
form.addEventListener('submit', (e) => {
  if (!form.checkValidity()) { e.preventDefault(); form.reportValidity(); }
});
```

`novalidate` on the form disables built-in checks, which is typical when using custom validation UI.

### 11. How do you make forms and pages accessible?
- Associate labels with controls (`<label for>` or wrapping). Placeholder is not a label.
- Use native elements first (`<button>`, `<a>`, `<input>`), since they come with keyboard and role behaviour.
- Keep a visible focus indicator and a logical tab order. Avoid positive `tabindex`.
- Link help and errors with `aria-describedby`, mark state with `aria-invalid`, and announce dynamic messages with `role="alert"` or `aria-live`.
- Do not rely on color alone, and keep contrast at least 4.5:1 for normal text (WCAG AA).
- Provide a skip link to `<main>`.

```html
<label for="user">Username</label>
<input id="user" aria-describedby="user-err" aria-invalid="true">
<p id="user-err" role="alert">Username is already taken.</p>

<a class="skip-link" href="#main">Skip to content</a>
```

### 12. What is ARIA, and what is the first rule of ARIA?
ARIA adds roles, states and properties to the accessibility tree when HTML alone cannot express them (for example custom widgets). The first rule: do not use ARIA if a native element or attribute does the job. ARIA changes only what assistive technology is told, not behaviour, so you must still implement keyboard handling and focus. Wrong ARIA is worse than none.

```html
<!-- Prefer -->
<button>Menu</button>
<!-- Avoid -->
<div role="button" tabindex="0">Menu</div>

<button aria-expanded="false" aria-controls="menu">Menu</button>
<ul id="menu" hidden>...</ul>
```

Common attributes: `aria-label`, `aria-labelledby`, `aria-describedby`, `aria-expanded`, `aria-hidden`, `aria-live`, `aria-current`.

### 13. How do `<script>` async and defer differ?
A plain `<script>` blocks HTML parsing while it downloads and runs. `defer` downloads in parallel and runs after parsing, in document order, before `DOMContentLoaded`. `async` downloads in parallel and runs as soon as it arrives, in any order, which suits independent scripts such as analytics. `type="module"` scripts are deferred by default. `defer` has no effect on inline scripts.

```html
<script src="app.js" defer></script>
<script src="analytics.js" async></script>
<script type="module" src="main.js"></script>
```

### 14. How do you control resource loading (preload, preconnect, loading, fetchpriority)?
```html
<link rel="preconnect" href="https://cdn.example.com" crossorigin>
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" as="image" href="/hero.avif" fetchpriority="high">
<link rel="modulepreload" href="/main.js">
<link rel="prefetch" href="/next-page.js">

<img src="below-fold.jpg" loading="lazy" width="400" height="300" alt="">
<iframe src="https://example.com/embed" loading="lazy" title="Embed"></iframe>
```

`preload` fetches a resource needed for the current page with high priority. `prefetch` fetches something likely needed later with low priority. `preconnect` opens the connection early. Overuse of preload hurts, so apply it only to critical resources.

### 15. What meta tags and head elements matter for SEO and sharing?
```html
<title>Descriptive page title | Site</title>
<meta name="description" content="One or two sentences shown in search results.">
<link rel="canonical" href="https://example.com/page">
<meta name="robots" content="index, follow">
<meta property="og:title" content="Page title">
<meta property="og:image" content="https://example.com/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0b5fff">
```

Search engines ignore `meta keywords`. Use semantic headings, descriptive link text, fast loading, and structured data (JSON-LD, see below). Use `hreflang` links for localized versions.

### 16. How do you add structured data?
Google recommends JSON-LD, a `<script type="application/ld+json">` block, over microdata. It is separate from the visible markup, so it is easier to maintain. Validate with the Rich Results Test.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Understanding HTML",
  "datePublished": "2026-12-01",
  "author": { "@type": "Person", "name": "Jane Doe" }
}
</script>
```

### 17. What are data attributes and when do you use them?
`data-*` attributes store custom data on elements, available in JavaScript through `dataset` (names are camelCased) and in CSS through attribute selectors. They are not for content that users or search engines must see.

```html
<button data-user-id="42" data-action="delete">Delete</button>
```

```js
const btn = document.querySelector('button');
btn.dataset.userId;   // "42"
btn.dataset.action;   // "delete"
```

```css
button[data-action="delete"] { color: crimson; }
```

### 18. How do `<audio>` and `<video>` work?
```html
<video controls width="640" poster="poster.jpg" preload="metadata" playsinline>
  <source src="clip.webm" type="video/webm">
  <source src="clip.mp4" type="video/mp4">
  <track kind="captions" src="captions.vtt" srclang="en" label="English" default>
  Your browser does not support video.
</video>
```

Provide captions (`<track>`) for accessibility. Autoplay is restricted by browsers: autoplaying video generally must be `muted`. Use `preload="none"` or `metadata` to save bandwidth.

## Advanced Level

### 19. How do `<dialog>` and the popover attribute work?
`<dialog>` is a native modal or non-modal dialog. `showModal()` opens it as a modal in the top layer, with a backdrop, focus trapping, inert background and Escape to close. The `popover` attribute gives light-dismiss popups (menus, tooltips) without JavaScript, controlled by `popovertarget`. Both are supported in current major browsers (dialog since 2022, popover since 2024).

```html
<dialog id="confirm">
  <form method="dialog">
    <p>Delete this item?</p>
    <button value="cancel">Cancel</button>
    <button value="ok">Delete</button>
  </form>
</dialog>
<button onclick="document.getElementById('confirm').showModal()">Delete</button>

<button popovertarget="tip">Info</button>
<div id="tip" popover>Extra details</div>
```

Style the backdrop with `dialog::backdrop`. For declarative dialog opening, `command`/`commandfor` on buttons is newer, so verify support before using it.

### 20. What are Web Components?
Web Components are a set of browser standards: Custom Elements (define a tag with a class), Shadow DOM (encapsulated DOM and styles), and `<template>`/`<slot>` (reusable markup and content projection). Custom element names must contain a hyphen.

```html
<user-card name="Ada"></user-card>
<script>
class UserCard extends HTMLElement {
  static observedAttributes = ['name'];
  constructor() {
    super();
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>p { font-weight: bold; }</style><p></p><slot></slot>`;
    this.label = root.querySelector('p');
  }
  attributeChangedCallback(name, _old, value) {
    this.label.textContent = value ?? ''; // textContent avoids XSS
  }
}
customElements.define('user-card', UserCard);
</script>
```

CSS custom properties and `::part()` cross the shadow boundary, which is how components are themed.

### 21. What is the difference between `<canvas>` and `<svg>`?
`<canvas>` is a pixel bitmap drawn with JavaScript (2D or WebGL/WebGPU). It is fast for many objects, games and image processing, but not resolution-independent and its content is not accessible by default. `<svg>` is vector markup, so each shape is a DOM node that can be styled with CSS, scripted, scaled without loss and made accessible. Use SVG for icons, charts and moderate-size graphics. Use canvas for thousands of moving objects.

### 22. Which attributes and practices keep HTML secure?
- Escape user content. Never insert untrusted strings with `innerHTML`.
- Sandbox third-party frames: `<iframe sandbox="allow-scripts" src="...">` and add only needed permissions. Restrict features with `allow`.
- Use `rel="noopener"` on external `target="_blank"` links.
- Add Subresource Integrity to third-party scripts: `integrity="sha384-..." crossorigin="anonymous"`.
- Send a Content-Security-Policy header (or `<meta http-equiv="Content-Security-Policy">`).
- Use `autocomplete` values and `type="password"` correctly so password managers work.

```html
<script src="https://cdn.example.com/lib.js"
        integrity="sha384-BASE64HASH" crossorigin="anonymous"></script>
```

### 23. What is the difference between `<iframe>`, `<embed>` and `<object>`?
`<iframe>` embeds another HTML browsing context and is the standard way to embed pages and widgets (give it a `title` for accessibility). `<embed>` and `<object>` were used for plugins such as Flash, which is dead. Today `<object>` and `<embed>` are rarely needed (for example PDFs or SVG with scripting). Prefer `<img>`, `<video>`, `<audio>` or `<iframe>`.

### 24. How does the browser turn HTML into a rendered page?
The parser builds the DOM, the CSS parser builds the CSSOM, and both combine into a render tree. Layout computes geometry, then paint and compositing produce pixels. CSS blocks rendering and scripts block parsing unless `async` or `defer`. Knowing this explains why CSS belongs in the head, scripts should be deferred, and images need dimensions to avoid layout shift.

### 25. What happened to HTML5 offline features like AppCache, and what replaces them?
Application Cache (`manifest` attribute) was removed from browsers. Use a Service Worker with the Cache API for offline support, and `localStorage`, `sessionStorage` or IndexedDB for data. `localStorage` is synchronous, string-only and about 5 MB, so use IndexedDB for larger or structured data.

```js
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js');
}
```
