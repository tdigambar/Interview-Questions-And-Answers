# Tailwind CSS Interview Questions and Answers

Tailwind CSS interview questions targeting v4 (CSS-first configuration).

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What is Tailwind CSS and what is utility-first?](#1-what-is-tailwind-css-and-what-is-utility-first)
  - [2. What are the pros and cons of Tailwind?](#2-what-are-the-pros-and-cons-of-tailwind)
  - [3. How do you set up Tailwind v4?](#3-how-do-you-set-up-tailwind-v4)
  - [4. How does Tailwind generate CSS and why must class names be complete strings?](#4-how-does-tailwind-generate-css-and-why-must-class-names-be-complete-strings)
  - [5. What are the main utility categories and the spacing scale?](#5-what-are-the-main-utility-categories-and-the-spacing-scale)
  - [6. How does Tailwind handle responsive design?](#6-how-does-tailwind-handle-responsive-design)
  - [7. How do state variants (hover, focus, group, peer, aria, data) work?](#7-how-do-state-variants-hover-focus-group-peer-aria-data-work)
- [Intermediate Level](#intermediate-level)
  - [8. How do you customize the theme in v4 (@theme)?](#8-how-do-you-customize-the-theme-in-v4-theme)
  - [9. How did configuration change from v3 to v4?](#9-how-did-configuration-change-from-v3-to-v4)
  - [10. How do you implement dark mode?](#10-how-do-you-implement-dark-mode)
  - [11. How do you build multi-theme or semantic color systems?](#11-how-do-you-build-multi-theme-or-semantic-color-systems)
  - [12. What are arbitrary values, properties and variants?](#12-what-are-arbitrary-values-properties-and-variants)
  - [13. How do you handle container queries in Tailwind?](#13-how-do-you-handle-container-queries-in-tailwind)
  - [14. Should you use @apply, and how do you create reusable styles?](#14-should-you-use-apply-and-how-do-you-create-reusable-styles)
  - [15. How do you avoid class conflicts and manage conditional classes?](#15-how-do-you-avoid-class-conflicts-and-manage-conditional-classes)
  - [16. How do you use plugins and official extras?](#16-how-do-you-use-plugins-and-official-extras)
  - [17. How do animations and transitions work in Tailwind?](#17-how-do-animations-and-transitions-work-in-tailwind)
- [Advanced Level](#advanced-level)
  - [18. How does Tailwind v4 use cascade layers?](#18-how-does-tailwind-v4-use-cascade-layers)
  - [19. How do you use Tailwind with component libraries and frameworks (React, Vue, Next.js)?](#19-how-do-you-use-tailwind-with-component-libraries-and-frameworks-react-vue-nextjs)
  - [20. How do you optimize Tailwind output and build performance?](#20-how-do-you-optimize-tailwind-output-and-build-performance)
  - [21. How do you build a design system or component API with Tailwind?](#21-how-do-you-build-a-design-system-or-component-api-with-tailwind)
  - [22. How do you keep Tailwind markup accessible and maintainable?](#22-how-do-you-keep-tailwind-markup-accessible-and-maintainable)
  - [23. How do you test Tailwind-styled UI?](#23-how-do-you-test-tailwind-styled-ui)

## Basic Level

### 1. What is Tailwind CSS and what is utility-first?
Tailwind is a utility-first CSS framework. You compose designs from small single-purpose classes (`flex`, `p-4`, `text-sm`) in markup, and Tailwind generates only the CSS for the classes it finds in your source files. The current major version is v4 (released January 2025). The answers below target v4. Where v3 differs, it is noted.

```html
<button class="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
  Save
</button>
```

### 2. What are the pros and cons of Tailwind?
**Pros**: no naming overhead, styles live next to markup, small production CSS (only used utilities), a constrained design scale, consistent output across a team, no dead CSS to clean up.

**Cons**: long class lists, a learning curve for the utility names, repeated markup unless you extract components, and weaker separation of structure and style. The standard remedy for repetition is to extract a framework component (React, Vue, a template partial), not CSS classes.

### 3. How do you set up Tailwind v4?
v4 needs no `tailwind.config.js` and no `@tailwind` directives. Install the package and one integration, then import Tailwind in your CSS.

```bash
npm install tailwindcss @tailwindcss/vite
```

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({ plugins: [tailwindcss()] });
```

```css
/* src/styles.css */
@import "tailwindcss";
```

Other integrations: `@tailwindcss/postcss` (PostCSS, Next.js), and `@tailwindcss/cli` (`npx @tailwindcss/cli -i in.css -o out.css --watch`). Tailwind v4 detects source files automatically, ignoring files in `.gitignore`. Add more with `@source "../node_modules/some-lib";`. v4 targets modern browsers (Safari 16.4+, Chrome 111+, Firefox 128+). Projects that need older browsers should stay on v3.4.

### 4. How does Tailwind generate CSS and why must class names be complete strings?
The compiler scans your files as plain text for tokens that look like class names, and generates CSS for matches. It does not execute your code, so partial names built at runtime are never found.

```jsx
// Broken: "bg-red-500" never appears in source
<div className={`bg-${color}-500`} />

// Works: full class names are present
const colors = { red: 'bg-red-500', blue: 'bg-blue-500' };
<div className={colors[color]} />
```

For classes that only exist at runtime, use `@source inline("bg-red-500")` in v4.1 and later (or `safelist` in a v3 config).

### 5. What are the main utility categories and the spacing scale?
Layout (`flex`, `grid`, `block`, `hidden`, `absolute`), spacing (`p-*`, `m-*`, `gap-*`), sizing (`w-*`, `h-*`, `size-*`, `max-w-*`), typography (`text-*`, `font-*`, `leading-*`, `tracking-*`), color (`bg-*`, `text-*`, `border-*`), borders and effects (`rounded-*`, `shadow-*`, `ring-*`), and transitions/transforms.

In v4 the spacing scale is derived from one variable (`--spacing: 0.25rem`), so `p-4` is `1rem`, and any integer works (`p-13`, `w-17`) without config.

```html
<div class="mx-auto flex max-w-3xl items-center gap-4 p-6">
  <img class="size-12 rounded-full" src="avatar.jpg" alt="">
  <p class="text-sm/6 text-gray-700">Hello</p>
</div>
```

### 6. How does Tailwind handle responsive design?
It is mobile-first. Unprefixed utilities apply to all sizes, and prefixed ones (`sm:`, `md:`, `lg:`, `xl:`, `2xl:`) apply at that minimum width and up (`min-width` media queries). Use `max-md:` to target below a breakpoint, and `md:max-lg:` for a range.

```html
<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">...</div>
<p class="text-base md:text-lg max-sm:hidden">...</p>
```

Default breakpoints in v4 are `sm` 40rem, `md` 48rem, `lg` 64rem, `xl` 80rem and `2xl` 96rem. Custom ones are set with `--breakpoint-*` in `@theme`.

### 7. How do state variants (hover, focus, group, peer, aria, data) work?
Variants are prefixes that apply a utility under a condition. They can be stacked and are applied left to right in v4.

```html
<button class="bg-blue-600 hover:bg-blue-700 focus-visible:outline-2 disabled:opacity-50
               aria-pressed:bg-blue-900 data-[state=open]:rotate-180">
</button>

<a class="group block">
  <span class="group-hover:underline">Title</span>
</a>

<input class="peer" required>
<p class="hidden peer-invalid:block">Required</p>

<div class="has-[img]:flex not-first:mt-2">...</div>
```

`group` styles descendants from a parent's state, `peer` styles later siblings from a sibling's state. Others: `first:`, `last:`, `odd:`, `placeholder:`, `before:`/`after:` (which set `content: ""` automatically), `motion-reduce:`, `print:`.

## Intermediate Level

### 8. How do you customize the theme in v4 (@theme)?
Define design tokens as CSS variables inside `@theme`. Tailwind creates the matching utilities from the variable namespace, such as `--color-*` for colors, `--font-*`, `--text-*`, `--breakpoint-*`, `--radius-*`, `--shadow-*`, `--ease-*`.

```css
@import "tailwindcss";

@theme {
  --font-display: "Inter", sans-serif;
  --color-brand-500: oklch(0.62 0.2 260);
  --color-brand-600: oklch(0.55 0.2 260);
  --breakpoint-3xl: 120rem;
}
```

This creates `font-display`, `bg-brand-500`, `text-brand-600`, `3xl:` and so on. Variables are also available as normal CSS custom properties (`var(--color-brand-500)`). Reset a whole namespace with `--color-*: initial;`. By default only variables that are used are emitted. Use `@theme static` to emit them all.

### 9. How did configuration change from v3 to v4?
| v3 | v4 |
| --- | --- |
| `tailwind.config.js` | CSS-first: `@theme`, `@plugin`, `@source` in your CSS |
| `@tailwind base; components; utilities;` | `@import "tailwindcss";` |
| `content: [...]` globs | automatic source detection, `@source` for extras |
| PostCSS plugin `tailwindcss` | `@tailwindcss/postcss`, `@tailwindcss/vite` or CLI |
| `darkMode: 'class'` | `@custom-variant dark (...)` |
| `bg-opacity-50` | `bg-black/50` (opacity utilities removed) |
| `shadow-sm`, `shadow`, `rounded-sm`, `rounded` | renamed to `shadow-xs`, `shadow-sm`, `rounded-xs`, `rounded-sm` |
| `outline-none` | `outline-hidden` (`outline-none` now sets `outline-style: none`) |
| `ring` (3px) | `ring-3`; `ring` is now 1px |
| `flex-shrink-*`, `flex-grow-*` | `shrink-*`, `grow-*` |
| `bg-gradient-to-r` | `bg-linear-to-r` |
| `!` important prefix | `!` suffix: `bg-red-500!` |

Default border color changed to `currentColor`, and `@tailwindcss/upgrade` automates most of the migration. A JS config can still be loaded with `@config "../tailwind.config.js";`, but it is for legacy use.

### 10. How do you implement dark mode?
By default, `dark:` follows `prefers-color-scheme`. For a manual toggle, redefine the variant in CSS (v4 has no `darkMode` option).

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));
```

```html
<html class="dark">
<body class="bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
```

```js
// Apply saved choice early (inline in <head>) to avoid a flash
const dark = localStorage.theme === 'dark' ||
  (!('theme' in localStorage) && matchMedia('(prefers-color-scheme: dark)').matches);
document.documentElement.classList.toggle('dark', dark);
```

For many themes, use semantic CSS variables so components need no `dark:` variants (see the theming question).

### 11. How do you build multi-theme or semantic color systems?
Define runtime variables for themes, then map them into Tailwind using `@theme inline`. `inline` makes utilities reference the variable's value directly instead of another variable, which is needed when the value points to a variable that changes per theme.

```css
@import "tailwindcss";

:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.2 0 0);
  --primary: oklch(0.55 0.2 260);
}
.dark {
  --background: oklch(0.15 0 0);
  --foreground: oklch(0.95 0 0);
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-primary: var(--primary);
}
```

```html
<div class="bg-background text-foreground">...</div>
```

This is the pattern used by shadcn/ui.

### 12. What are arbitrary values, properties and variants?
Square brackets generate one-off values from the design system escape hatch. Parentheses reference CSS variables (v4 syntax).

```html
<div class="top-[117px] w-[calc(100%-2rem)] bg-[#1da1f2] grid-cols-[1fr_2fr]"></div>
<div class="bg-(--brand) [--gap:1rem] [mask-type:luminance]"></div>
<div class="[&>li]:mt-2 [&_p]:text-sm hover:[&:not(:first-child)]:underline"></div>
<p class="text-[length:var(--size)] bg-[url('/img.png')]"></p>
```

Underscores stand for spaces. If the same arbitrary value appears more than a few times, make it a theme token instead.

### 13. How do you handle container queries in Tailwind?
v4 includes container query support without a plugin. Mark a parent with `@container` and use `@`-prefixed variants.

```html
<div class="@container">
  <div class="flex flex-col @md:flex-row @lg:gap-8">...</div>
</div>
<div class="@container/card">
  <p class="@sm/card:text-lg"></p>
</div>
```

Use container variants for reusable components and breakpoints for page layout.

### 14. Should you use @apply, and how do you create reusable styles?
Prefer extracting components in your framework (`<Button>`), where one markup definition is reused. `@apply` inlines utilities into custom CSS. It suits cases where you cannot control markup (CMS content, third-party widgets), but it hides the utility in a separate file, can duplicate CSS, and breaks the "everything visible in markup" benefit. Tailwind's own docs advise against overusing it.

```css
@layer components {
  .prose-link { @apply font-medium text-blue-600 underline hover:text-blue-800; }
}
```

In v4, a stylesheet that is separate from the main CSS (CSS Modules, Vue/Svelte `<style>`) must load theme context with `@reference "../app.css";` before using `@apply` or theme variables.

Define custom utilities and variants natively:

```css
@utility tab-4 { tab-size: 4; }
@custom-variant theme-midnight (&:where([data-theme="midnight"] *));
```

### 15. How do you avoid class conflicts and manage conditional classes?
Tailwind does not resolve conflicts: if two utilities set the same property, the one later in the generated stylesheet wins, not the later one in the class attribute. Use `tailwind-merge` to dedupe overrides, `clsx` for conditions, and `class-variance-authority` (cva) or `tailwind-variants` for component variants. The usual helper is:

```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
// cn('px-2 py-1', isLarge && 'px-4') -> 'py-1 px-4'
```

Check that your `tailwind-merge` version supports Tailwind v4 (I could not verify which release line that is, so check its changelog).

### 16. How do you use plugins and official extras?
In v4, load plugins from CSS with `@plugin`.

```css
@import "tailwindcss";
@plugin "@tailwindcss/typography";
@plugin "@tailwindcss/forms";
```

```html
<article class="prose dark:prose-invert">...</article>
```

For small additions, use `@utility` and `@custom-variant` instead of writing a JS plugin.

### 17. How do animations and transitions work in Tailwind?
```html
<button class="transition-colors duration-200 ease-out hover:bg-blue-700
               motion-safe:hover:-translate-y-0.5 motion-reduce:transition-none">
</button>
<div class="animate-spin"></div>
<div class="animate-pulse bg-gray-200"></div>
```

Custom keyframes go in `@theme`:

```css
@theme {
  --animate-wiggle: wiggle 1s ease-in-out infinite;
  @keyframes wiggle {
    0%, 100% { transform: rotate(-3deg); }
    50% { transform: rotate(3deg); }
  }
}
```

The `starting:` variant (`@starting-style`) styles an element's initial state for enter transitions. Respect `motion-reduce:`.

## Advanced Level

### 18. How does Tailwind v4 use cascade layers?
v4 uses native `@layer` (`theme`, `base`, `components`, `utilities`) so utilities win over base and component styles regardless of specificity, and your unlayered CSS beats all layers. Preflight (the reset) lives in `base`.

```css
@layer base {
  h1 { @apply text-3xl font-bold; }
}
@layer components {
  .card { border-radius: var(--radius-lg); padding: --spacing(4); }
}
```

`--spacing(4)` is the v4 function that reads the theme scale in CSS. Tailwind v4 also uses `@property` and `color-mix()`, which is part of why its browser baseline is higher.

### 19. How do you use Tailwind with component libraries and frameworks (React, Vue, Next.js)?
- Next.js: use `@tailwindcss/postcss` and import the CSS file in the root layout.
- Library components that ship Tailwind classes need `@source` so those classes are generated.
- Pass `className` through components and merge with `cn()` so consumers can override.
- In Vue, Svelte and CSS Modules, use `@reference` for `@apply`.
- Server components work well because Tailwind has no runtime. Avoid mixing with runtime CSS-in-JS.

```css
@import "tailwindcss";
@source "../node_modules/@acme/ui/dist";
```

### 20. How do you optimize Tailwind output and build performance?
- Production CSS only includes classes found in sources. Typical sizes are small and compress well.
- v4 uses the Rust-based Oxide engine and Lightning CSS (minification, prefixing), and the Tailwind team reports much faster full and incremental builds than v3.
- Keep `@source` paths narrow. Do not scan large directories such as build output or `node_modules` unless required.
- Do not generate classes dynamically at runtime.
- Check that dev servers and production builds both minify (`vite build`, or `--minify` in the CLI).

### 21. How do you build a design system or component API with Tailwind?
Define tokens in `@theme` (color, spacing, type, radius, motion), expose semantic names (`bg-surface`, `text-muted`) over raw palette names, and ship components with typed variants.

```tsx
import { cva, type VariantProps } from 'class-variance-authority';

const button = cva('inline-flex items-center rounded-md font-medium focus-visible:outline-2', {
  variants: {
    intent: { primary: 'bg-primary text-white', ghost: 'bg-transparent hover:bg-black/5' },
    size: { sm: 'h-8 px-3 text-sm', md: 'h-10 px-4' },
  },
  defaultVariants: { intent: 'primary', size: 'md' },
});

type Props = VariantProps<typeof button> & React.ComponentProps<'button'>;
export const Button = ({ intent, size, className, ...p }: Props) =>
  <button className={cn(button({ intent, size }), className)} {...p} />;
```

### 22. How do you keep Tailwind markup accessible and maintainable?
Utilities do not provide semantics, so use proper elements first. Helpful utilities: `sr-only` (visually hidden text), `focus-visible:` rings (never remove focus outlines without a replacement), `motion-reduce:`, `forced-colors:`, and `aria-*`/`data-*` variants for state styling. Check color contrast for custom palettes. For maintainability, use the official Prettier plugin `prettier-plugin-tailwindcss` to sort classes, and Tailwind IntelliSense in the editor.

```html
<button class="rounded px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
  <span class="sr-only">Close</span>
  <svg aria-hidden="true" class="size-4">...</svg>
</button>
```

### 23. How do you test Tailwind-styled UI?
Test behaviour and accessibility, not class names. Use Testing Library queries by role and label, and visual regression tools (Playwright screenshots, Chromatic, Storybook) for appearance, since a utility test in jsdom cannot check computed layout. Note that jsdom does not load your Tailwind CSS unless you import it, and does not evaluate media or container queries meaningfully.

```ts
test('button is accessible', () => {
  render(<Button>Save</Button>);
  expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();
});
```
