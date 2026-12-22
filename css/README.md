# CSS Interview Questions and Answers

Core CSS concepts and modern features (layers, container queries, :has(), nesting) for frontend interviews.

**Related:** [Web Performance and Frontend Tooling](../web-performance/README.md) · [HTML](../html/README.md) · [Tailwind CSS](../tailwind/README.md)

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What is the CSS box model, and what does box-sizing change?](#1-what-is-the-css-box-model-and-what-does-box-sizing-change)
  - [2. What are the ways to include CSS in an HTML page?](#2-what-are-the-ways-to-include-css-in-an-html-page)
  - [3. What is the difference between margin and padding?](#3-what-is-the-difference-between-margin-and-padding)
  - [4. What are the main types of selectors?](#4-what-are-the-main-types-of-selectors)
  - [5. What is the difference between a pseudo-class and a pseudo-element?](#5-what-is-the-difference-between-a-pseudo-class-and-a-pseudo-element)
  - [6. How is specificity calculated?](#6-how-is-specificity-calculated)
  - [7. Which CSS units should you know, and when do you use each?](#7-which-css-units-should-you-know-and-when-do-you-use-each)
  - [8. What is the difference between display block, inline, and inline-block?](#8-what-is-the-difference-between-display-block-inline-and-inline-block)
  - [9. How do you center an element horizontally and vertically?](#9-how-do-you-center-an-element-horizontally-and-vertically)
  - [10. What are the position values and how do they differ?](#10-what-are-the-position-values-and-how-do-they-differ)
- [Intermediate Level](#intermediate-level)
  - [11. How does the cascade decide which declaration wins?](#11-how-does-the-cascade-decide-which-declaration-wins)
  - [12. What are cascade layers (@layer)?](#12-what-are-cascade-layers-layer)
  - [13. How do Flexbox and Grid differ, and when do you choose each?](#13-how-do-flexbox-and-grid-differ-and-when-do-you-choose-each)
  - [14. How does the flex shorthand work?](#14-how-does-the-flex-shorthand-work)
  - [15. How do you build responsive grids with CSS Grid?](#15-how-do-you-build-responsive-grids-with-css-grid)
  - [16. How do you display five boxes in a row without flexbox, margin or padding?](#16-how-do-you-display-five-boxes-in-a-row-without-flexbox-margin-or-padding)
  - [17. What is subgrid?](#17-what-is-subgrid)
  - [18. How do you make a layout responsive?](#18-how-do-you-make-a-layout-responsive)
  - [19. What are CSS custom properties and how do they differ from preprocessor variables?](#19-what-are-css-custom-properties-and-how-do-they-differ-from-preprocessor-variables)
  - [20. What are transitions and animations, and which properties are cheap to animate?](#20-what-are-transitions-and-animations-and-which-properties-are-cheap-to-animate)
  - [21. How do you animate to and from display none or auto height?](#21-how-do-you-animate-to-and-from-display-none-or-auto-height)
  - [22. What does :has() do and what are other useful modern selectors?](#22-what-does-has-do-and-what-are-other-useful-modern-selectors)
  - [23. What is native CSS nesting?](#23-what-is-native-css-nesting)
  - [24. What are CSS logical properties?](#24-what-are-css-logical-properties)
  - [25. What is a CSS reset versus normalize?](#25-what-is-a-css-reset-versus-normalize)
- [Advanced Level](#advanced-level)
  - [26. What is a stacking context and how does z-index work?](#26-what-is-a-stacking-context-and-how-does-z-index-work)
  - [27. What is a block formatting context (BFC) and what does it solve?](#27-what-is-a-block-formatting-context-bfc-and-what-does-it-solve)
  - [28. What is margin collapsing?](#28-what-is-margin-collapsing)
  - [29. What are container queries?](#29-what-are-container-queries)
  - [30. How do modern color features work (color-mix, relative colors, oklch, light-dark)?](#30-how-do-modern-color-features-work-color-mix-relative-colors-oklch-light-dark)
  - [31. What is CSS containment and content-visibility?](#31-what-is-css-containment-and-content-visibility)
  - [32. How do you write maintainable CSS at scale?](#32-how-do-you-write-maintainable-css-at-scale)
  - [33. What do CSS preprocessors still offer now that CSS has variables and nesting?](#33-what-do-css-preprocessors-still-offer-now-that-css-has-variables-and-nesting)
  - [34. What are scroll-driven animations?](#34-what-are-scroll-driven-animations)
  - [35. What is CSS anchor positioning?](#35-what-is-css-anchor-positioning)
  - [36. How do you optimize CSS performance?](#36-how-do-you-optimize-css-performance)

## Basic Level

### 1. What is the CSS box model, and what does box-sizing change?
Every element is a rectangular box made of content, padding, border and margin. With the default `box-sizing: content-box`, `width` and `height` set only the content box, so padding and border add to the total size. With `border-box`, they include padding and border.

```css
*, *::before, *::after {
  box-sizing: border-box; /* width: 200px stays 200px including padding and border */
}

.card {
  width: 200px;
  padding: 20px;
  border: 2px solid black; /* total width is 200px with border-box, 244px with content-box */
}
```

### 2. What are the ways to include CSS in an HTML page?
- External stylesheet: `<link rel="stylesheet" href="styles.css">` (cacheable, preferred).
- Internal: a `<style>` element in the document.
- Inline: the `style` attribute (highest priority among normal declarations, hard to override and reuse).
- `@import` inside CSS also works, but it delays loading because the imported file is discovered late. Prefer `<link>` or a bundler.

```html
<link rel="stylesheet" href="styles.css">
<style>p { color: blue; }</style>
<p style="color: red;">Inline</p>
```

### 3. What is the difference between margin and padding?
Padding is space inside the border, between the content and the border. It takes the element's background. Margin is space outside the border, separating the element from its neighbours, and is always transparent. Vertical margins of adjacent block elements can collapse (see the margin collapsing question).

### 4. What are the main types of selectors?
```css
p { }                 /* type */
.card { }             /* class */
#header { }           /* id */
[type="email"] { }    /* attribute */
div p { }             /* descendant */
div > p { }           /* child */
h2 + p { }            /* adjacent sibling */
h2 ~ p { }            /* general sibling */
a:hover { }           /* pseudo-class */
p::first-line { }     /* pseudo-element */
* { }                 /* universal */
```

### 5. What is the difference between a pseudo-class and a pseudo-element?
A pseudo-class (single colon) selects an existing element in a particular state or position, such as `:hover`, `:focus-visible`, `:nth-child(2)`, `:disabled`. A pseudo-element (double colon) selects a part of an element or generates one, such as `::before`, `::after`, `::first-line`, `::placeholder`, `::marker`. `::before` and `::after` need a `content` property to render.

```css
.required::after { content: " *"; color: crimson; }
input:focus-visible { outline: 2px solid royalblue; }
```

### 6. How is specificity calculated?
Specificity is a three-part tuple (IDs, classes/attributes/pseudo-classes, types/pseudo-elements), compared left to right. It is not a base-10 score, so 11 classes never beat one ID. Inline styles beat all selectors. The universal selector and combinators add nothing. `:where()` adds 0, while `:is()`, `:not()` and `:has()` take the specificity of their most specific argument.

```css
p            { color: red; }    /* 0,0,1 */
.note        { color: blue; }   /* 0,1,0 */
#intro .note { color: green; }  /* 1,1,0 wins */
:where(#intro) .note { }        /* 0,1,0 */
```

### 7. Which CSS units should you know, and when do you use each?
- `px`: absolute CSS pixel.
- `em`: relative to the element's own `font-size` (or the parent's, when used in `font-size`). Compounds when nested.
- `rem`: relative to the root `font-size`. Good for scalable spacing and type that respects user settings.
- `%`: relative to a property-specific reference, usually the parent.
- `vw`, `vh`: 1% of the viewport width or height.
- `svh`, `lvh`, `dvh`: small, large and dynamic viewport height. Use `dvh` or `svh` instead of `vh` on mobile, where browser toolbars resize the viewport.
- `ch`: width of the `0` glyph. Useful for line length (`max-width: 65ch`).
- `fr`: share of free space in a grid.
- `cqw`, `cqi`: percentages of a query container's size.

```css
.hero { min-height: 100dvh; }
article { max-width: 65ch; }
```

### 8. What is the difference between display block, inline, and inline-block?
- `block`: starts on a new line, fills the available width, accepts width, height, margin and padding on all sides.
- `inline`: flows with text. `width` and `height` are ignored, and vertical margins have no effect.
- `inline-block`: flows inline but behaves like a block inside, so width, height and vertical margins apply.

`display: none` removes the element from layout and the accessibility tree. `visibility: hidden` hides it but keeps its space.

### 9. How do you center an element horizontally and vertically?
```css
/* Grid: shortest */
.parent { display: grid; place-items: center; }

/* Flexbox */
.parent { display: flex; justify-content: center; align-items: center; }

/* Block element, horizontal only */
.child { width: 300px; margin-inline: auto; }

/* Absolutely positioned */
.child { position: absolute; inset: 0; margin: auto; width: 200px; height: 100px; }
```

### 10. What are the position values and how do they differ?
- `static`: default, normal flow. Offsets and `z-index` have no effect.
- `relative`: stays in flow, offset from its normal position. It becomes the containing block for absolute children.
- `absolute`: removed from flow and placed relative to the nearest positioned ancestor (or the initial containing block).
- `fixed`: placed relative to the viewport. An ancestor with `transform`, `filter` or `contain` turns that ancestor into the containing block instead.
- `sticky`: behaves as relative until a scroll threshold is reached, then sticks within its scroll container. It needs an offset such as `top: 0`, and it fails if an ancestor has `overflow` set to something other than `visible` and is not the intended scroller.

```css
.header { position: sticky; top: 0; }
```

## Intermediate Level

### 11. How does the cascade decide which declaration wins?
For each property, the browser compares competing declarations in this order:

1. Origin and importance (user-agent, user, author; `!important` reverses the order).
2. Context (shadow DOM scoping).
3. Element-attached styles (inline).
4. Cascade layers (`@layer`).
5. Specificity.
6. Order of appearance (the later one wins).

```css
.a { color: red; }
.a { color: blue; } /* same specificity, later wins */
```

Inheritance applies only if the cascade yields no value. Keywords `inherit`, `initial`, `unset` and `revert` control that behaviour.

### 12. What are cascade layers (@layer)?
Layers let you set precedence between groups of styles regardless of specificity. A later layer beats an earlier one, and unlayered styles beat all layers. For `!important` declarations the order is reversed. Layers are supported in all modern browsers (since 2022).

```css
@layer reset, base, components, utilities;

@layer components {
  .btn { background: royalblue; }
}
@layer utilities {
  .bg-red { background: crimson; } /* wins over .btn even with lower specificity */
}
```

Typical use: place third-party CSS in a low layer so your own styles override it without specificity hacks. Tailwind v4 is built on layers.

### 13. How do Flexbox and Grid differ, and when do you choose each?
Flexbox lays out items in one dimension (a row or a column) and sizes along the content. Grid lays out in two dimensions and defines the structure first, so items are placed into tracks. Use flex for toolbars, nav bars and components where content drives size. Use grid for page layouts and card galleries. They combine well: a grid of cards where each card is a flex column.

```css
.row  { display: flex; gap: 1rem; }
.page { display: grid; grid-template-columns: 240px 1fr; gap: 1rem; }
```

### 14. How does the flex shorthand work?
`flex: <grow> <shrink> <basis>`. Common values: `flex: 1` is `1 1 0%` (share space equally), `flex: auto` is `1 1 auto`, `flex: none` is `0 0 auto`. `min-width: 0` on a flex item is often needed to let long content shrink or truncate, because the default `min-width: auto` prevents shrinking below content size.

```css
.sidebar { flex: 0 0 240px; }
.main    { flex: 1; min-width: 0; }
```

### 15. How do you build responsive grids with CSS Grid?
`repeat(auto-fit, minmax(...))` creates as many columns as fit without media queries. `auto-fit` collapses empty tracks, `auto-fill` keeps them.

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(250px, 100%), 1fr));
  gap: 1rem;
}
```

Named areas make page layouts readable:

```css
.page {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main";
  grid-template-columns: 240px 1fr;
}
.page > header { grid-area: header; }
```

### 16. How do you display five boxes in a row without flexbox, margin or padding?
Use `inline-block`, Grid, floats or table display. The same markup works for all of them:

```html
<div class="row">
  <div class="box">1</div>
  <div class="box">2</div>
  <div class="box">3</div>
  <div class="box">4</div>
  <div class="box">5</div>
</div>
```

**Grid (modern, cleanest):**

```css
.row {
  display: grid;
  grid-template-columns: repeat(5, 1fr); /* five equal columns */
}
.box {
  box-sizing: border-box;
  height: 100px;
  border: 1px solid #9c27b0;
  background: #f3e5f5;
  text-align: center;
  line-height: 100px;
}
```

**`inline-block` with `font-size: 0` on the parent:** inline-blocks are separated by the whitespace between the tags in the HTML. Setting `font-size: 0` on the container removes that gap, so five boxes of `20%` fit on one line. Restore the font size on the boxes.

```css
.row { font-size: 0; width: 100%; }
.box {
  display: inline-block;
  width: 20%;
  box-sizing: border-box;
  vertical-align: top;
  font-size: 16px;
  height: 100px;
  border: 1px solid #2196f3;
  background: #e3f2fd;
  text-align: center;
  line-height: 100px;
}
```

**Float (older):** floated boxes sit side by side, and the container needs a clearing method such as `overflow: hidden`.

```css
.row { overflow: hidden; } /* clears the floats */
.box {
  float: left;
  width: 20%;
  box-sizing: border-box;
  height: 100px;
  border: 1px solid #ff9800;
  background: #fff3e0;
  text-align: center;
  line-height: 100px;
}
```

**Table layout:** `display: table` on the container and `display: table-cell` on the boxes gives equal-width columns without whitespace gaps.

```css
.row { display: table; table-layout: fixed; width: 100%; }
.box { display: table-cell; }
```

Prefer Grid in modern browsers. `inline-block` works everywhere but needs the whitespace fix, and floats need clearing.

### 17. What is subgrid?
`subgrid` lets a nested grid use its parent's tracks, so items in different cards align across cards. It is supported in all major browsers (since late 2023).

```css
.cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
.card {
  display: grid;
  grid-row: span 3;
  grid-template-rows: subgrid; /* title, body and footer align across cards */
}
```

### 18. How do you make a layout responsive?
Start mobile-first, use fluid sizes, and add media queries only where the design breaks. Always include `<meta name="viewport" content="width=device-width, initial-scale=1">` in the HTML.

```css
.container { width: min(100% - 2rem, 70rem); margin-inline: auto; }
h1 { font-size: clamp(1.75rem, 1rem + 3vw, 3rem); }

@media (min-width: 48rem) {
  .layout { display: grid; grid-template-columns: 1fr 2fr; }
}
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

Media queries can also test user preferences such as `prefers-color-scheme`, `prefers-reduced-motion`, `hover` and `pointer`.

### 19. What are CSS custom properties and how do they differ from preprocessor variables?
Custom properties (`--name`) are resolved at runtime, cascade and inherit, can be changed in JavaScript or per element or media query, and work in any property value. Sass variables are compile-time only.

```css
:root { --brand: #0b5fff; --space: 0.5rem; }
.btn { background: var(--brand); padding: calc(var(--space) * 2); }
.btn.danger { --brand: #d12; }   /* override locally */
.x { color: var(--missing, black); } /* fallback */
```

```js
document.documentElement.style.setProperty('--brand', 'tomato');
```

Register typed properties with `@property` to make them animatable and type-checked:

```css
@property --angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
```

### 20. What are transitions and animations, and which properties are cheap to animate?
A transition animates between two states when a property changes. A keyframe animation runs on its own and can have many steps. Animating `transform` and `opacity` is cheapest because browsers can do it on the compositor without layout or paint. Animating `width`, `height`, `top` or `margin` triggers layout.

```css
.btn { transition: transform 0.2s ease, background-color 0.2s; }
.btn:hover { transform: translateY(-2px); }

@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
.toast { animation: fade-in 300ms ease-out both; }
```

Respect `prefers-reduced-motion`. `will-change` is a last-resort hint and should not be applied broadly.

### 21. How do you animate to and from display none or auto height?
Modern CSS has `@starting-style` and `transition-behavior: allow-discrete` for entry/exit of elements with `display` changes, and `interpolate-size: allow-keywords` for animating to `height: auto`. Both are recent and not in every browser, so check current support before relying on them.

```css
.dialog {
  transition: opacity 0.2s, display 0.2s allow-discrete;
  opacity: 1;
}
.dialog:not([open]) { opacity: 0; }
@starting-style { .dialog[open] { opacity: 0; } }
```

The older approach uses `grid-template-rows: 0fr` to `1fr` for height animation.

### 22. What does :has() do and what are other useful modern selectors?
`:has()` is a relational ("parent") selector that matches an element if the selector inside matches relative to it. It is supported in all major browsers (since late 2023). `:is()` and `:where()` group selectors, and `:not()` negates. `:focus-visible` shows focus only for keyboard-like interaction.

```css
.card:has(img) { display: grid; }
label:has(input:invalid) { color: crimson; }
form:has(:focus-visible) { outline: 2px solid; }
:is(h1, h2, h3):hover { text-decoration: underline; }
```

### 23. What is native CSS nesting?
Nesting lets you write child rules inside a parent rule without a preprocessor. It is supported in all modern browsers (since 2023). Use `&` to refer to the parent selector. Nested type selectors are allowed in current implementations.

```css
.card {
  padding: 1rem;
  & h2 { margin: 0; }
  &:hover { box-shadow: 0 2px 8px rgb(0 0 0 / 0.2); }
  @media (min-width: 48rem) { padding: 2rem; }
}
```

### 24. What are CSS logical properties?
They replace physical directions (left, right, top, bottom) with flow-relative ones (inline/block, start/end), so layouts adapt to writing modes and RTL languages.

```css
.box {
  margin-inline: auto;          /* left + right in LTR */
  padding-block: 1rem;          /* top + bottom */
  border-inline-start: 4px solid;
  inline-size: 20rem;           /* width in horizontal writing modes */
}
```

### 25. What is a CSS reset versus normalize?
A reset removes or standardises most user-agent styles (for example margins, list styles). Normalize.css keeps useful defaults and only fixes cross-browser inconsistencies. Modern projects usually use a small custom reset (box-sizing, image max-width, form font inheritance) or the reset included in their framework (Tailwind's Preflight).

```css
*, *::before, *::after { box-sizing: border-box; }
img, video { max-width: 100%; display: block; }
input, button, textarea, select { font: inherit; }
```

## Advanced Level

### 26. What is a stacking context and how does z-index work?
`z-index` only compares elements within the same stacking context. A new stacking context is created by the root element, positioned elements with a `z-index` other than `auto`, and elements with `opacity < 1`, `transform`, `filter`, `isolation: isolate`, `contain: paint`, `will-change` for those properties, and flex/grid children with `z-index`. A child can never rise above a sibling context of its parent, however high its z-index. Fix "z-index doesn't work" bugs by finding the ancestor that creates the context, or use `isolation: isolate` deliberately on a component.

```css
.modal-wrapper { isolation: isolate; } /* contains inner z-index values */
```

### 27. What is a block formatting context (BFC) and what does it solve?
A BFC is an independent layout region. Its contents do not affect outside layout, floats are contained, and margins of children do not collapse through its boundary. It is created by the root, floats, absolutely positioned elements, `display: flow-root`, `display: flex`/`grid` containers (for their children), `inline-block`, and `overflow` other than `visible`. `display: flow-root` is the clean way to contain floats or stop margin collapsing.

```css
.clearfix { display: flow-root; }
```

### 28. What is margin collapsing?
Adjacent vertical margins of block boxes combine into one margin equal to the largest (or the sum of a positive and a negative one). This happens between siblings, between a parent and its first or last child when nothing separates them (no padding, border or BFC), and for empty blocks. It does not occur in flex or grid containers, or with floats and absolutely positioned elements.

```css
.a { margin-bottom: 30px; }
.b { margin-top: 20px; } /* gap between them is 30px, not 50px */
```

### 29. What are container queries?
They apply styles based on the size of a parent container instead of the viewport, so components adapt to where they are placed. A container must declare `container-type`. Size container queries are supported in all major browsers (since 2023).

```css
.card-wrap { container: card / inline-size; }

.card { display: grid; }
@container card (min-width: 30rem) {
  .card { grid-template-columns: 8rem 1fr; }
}
```

Container units (`cqi`, `cqw`) size things relative to the container.

### 30. How do modern color features work (color-mix, relative colors, oklch, light-dark)?
```css
:root { color-scheme: light dark; }

.btn {
  background: oklch(60% 0.2 260);                       /* perceptually uniform */
  border-color: color-mix(in oklch, var(--brand) 70%, black);
  color: light-dark(#111, #eee);                        /* needs color-scheme */
}
.lighter { background: oklch(from var(--brand) calc(l + 0.1) c h); } /* relative color */
```

`color-mix()`, `light-dark()` and relative color syntax are available in current evergreen browsers. Check support if you need older ones. `oklch` and `display-p3` allow wider-gamut colors than sRGB hex.

### 31. What is CSS containment and content-visibility?
`contain` tells the browser a subtree is independent, which limits the scope of layout, style and paint recalculation. `content-visibility: auto` skips rendering of off-screen content until it nears the viewport, improving initial render of long pages. Pair it with `contain-intrinsic-size` to avoid scrollbar jumps.

```css
.widget { contain: layout paint; }
.section { content-visibility: auto; contain-intrinsic-size: auto 600px; }
```

`contain: strict` is `size layout paint style`, and `size` containment needs explicit dimensions.

### 32. How do you write maintainable CSS at scale?
Common approaches: BEM naming, utility-first CSS (Tailwind), CSS Modules (build-time scoped class names), cascade layers for ordering, and custom properties for design tokens. Keep specificity low and flat, avoid `!important` and ID selectors, and avoid deep nesting. Runtime CSS-in-JS libraries (styled-components, Emotion) add JavaScript cost and are poorly suited to React Server Components, so many teams moved to CSS Modules, Tailwind or zero-runtime solutions (vanilla-extract, Panda CSS).

```css
.card { }
.card__title { }
.card--featured { }
```

### 33. What do CSS preprocessors still offer now that CSS has variables and nesting?
Sass and similar tools still provide mixins, functions, loops, partials with `@use`, and math at compile time. Native custom properties, nesting, `calc()` and `color-mix()` cover most of what teams used preprocessors for, so a preprocessor is now optional rather than default.

```scss
@use "sass:math";
@mixin respond($bp) { @media (min-width: $bp) { @content; } }
.hero { @include respond(48rem) { padding: math.div(32px, 2); } }
```

### 34. What are scroll-driven animations?
They link an animation's progress to scroll position (`scroll()`) or an element's visibility in its scroll container (`view()`), without JavaScript. They are supported in Chromium and Safari, and Firefox support is partial or behind a flag at the time of writing, so verify before shipping and provide a fallback.

```css
@keyframes reveal { from { opacity: 0; translate: 0 2rem; } to { opacity: 1; translate: 0 0; } }

.reveal {
  animation: reveal linear both;
  animation-timeline: view();
  animation-range: entry 0% cover 30%;
}
@supports not (animation-timeline: view()) {
  .reveal { animation: none; }
}
```

### 35. What is CSS anchor positioning?
It positions an element (such as a tooltip or popover) relative to another element, with automatic fallback when it would overflow the viewport. Support is newer than the features above (Chromium first), so check current browser support. Use `anchor-name`, `position-anchor` and `position-area`, or the `anchor()` function.

```css
.trigger { anchor-name: --tip; }

.tooltip {
  position: absolute;
  position-anchor: --tip;
  position-area: top;               /* above the anchor */
  position-try-fallbacks: flip-block;
  margin-bottom: 0.5rem;
}
```

### 36. How do you optimize CSS performance?
- Ship less CSS: remove unused rules, split critical CSS, and load non-critical CSS without blocking render.
- Stylesheets in `<head>` block rendering, so keep them small and cached with long max-age and hashed file names.
- Animate `transform` and `opacity`. Avoid layout thrashing from reading and writing layout in loops in JavaScript.
- Use `content-visibility` and containment for large pages.
- Use `font-display: swap` or `optional` and preload key fonts to limit layout shift.
- Selector complexity rarely matters in modern engines. Measure with the browser's Performance panel before micro-optimizing.

```html
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
```
