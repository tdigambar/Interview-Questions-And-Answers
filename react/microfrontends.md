# Microfrontends with Turborepo and Module Federation

A minimal monorepo layout and the configuration for a host plus one remote, with a short set of interview questions. For core React topics see the [React guide](./README.md).

## Table of Contents

- [Basic](#basic)
  - [1. What are microfrontends and when should you use them?](#1-what-are-microfrontends-and-when-should-you-use-them)
  - [2. What does Turborepo do in this setup?](#2-what-does-turborepo-do-in-this-setup)
- [Intermediate](#intermediate)
  - [3. What is Module Federation?](#3-what-is-module-federation)
  - [4. How do you configure a webpack host and remote?](#4-how-do-you-configure-a-webpack-host-and-remote)
  - [5. How do you do it with Vite?](#5-how-do-you-do-it-with-vite)
  - [6. How do you run the apps in development?](#6-how-do-you-run-the-apps-in-development)
- [Advanced](#advanced)
  - [7. Why must React be a singleton?](#7-why-must-react-be-a-singleton)
  - [8. What are the main risks and alternatives?](#8-what-are-the-main-risks-and-alternatives)

## Basic

### 1. What are microfrontends and when should you use them?

Microfrontends split a large frontend into smaller apps that teams build and deploy independently.

- Benefits: team autonomy, independent deploys, incremental migration of legacy apps, clear ownership.
- Costs: more infrastructure, harder debugging, duplicated dependencies, inconsistent UX if there is no shared design system.
- Use them when several teams own different parts of the UI, or when you migrate a large app step by step. For one team, a modular monolith is simpler.
- Composition: at build time (publish each microapp as a package, which is simple but couples the builds) or at runtime (Module Federation, import maps, or `single-spa`, which lets teams deploy independently).
- Routing: the host owns top-level routes and each microapp owns its internal routes. A lifecycle manager such as `single-spa` mounts and unmounts microapps.
- Styling: avoid CSS collisions with CSS Modules, CSS-in-JS or Shadow DOM.
- Tech mix: microapps can use different frameworks or library versions where needed, at the cost of a larger total bundle.

### 2. What does Turborepo do in this setup?

Turborepo runs the scripts in your `package.json` files in dependency order, in parallel where possible, and caches task outputs. It does not install dependencies; your package manager does.

Layout:

```text
apps/
  host/     # shell that loads remotes
  mfe1/     # remote microfrontend
packages/
  ui/       # shared UI primitives
package.json
turbo.json
```

Root `package.json` (Turborepo 2.x expects the `packageManager` field):

```json
{
  "private": true,
  "packageManager": "npm@10.9.0",
  "workspaces": ["apps/*", "packages/*"],
  "devDependencies": {
    "turbo": "^2"
  }
}
```

`turbo.json`. Since Turborepo 2.0 the `pipeline` key is named `tasks`:

```json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    }
  }
}
```

`cache: false` and `persistent: true` are for long-running dev servers. Run `npx @turbo/codemod migrate` to upgrade an older `turbo.json`.

## Intermediate

### 3. What is Module Federation?

A mechanism that lets one app load modules from another app's separately deployed bundle at runtime. A **remote** exposes modules in a `remoteEntry` file. A **host** consumes them with a dynamic `import()`. Shared libraries such as React are negotiated at runtime.

### 4. How do you configure a webpack host and remote?

Remote (`apps/mfe1/webpack.config.js`):

```js
const { ModuleFederationPlugin } = require('webpack').container;

new ModuleFederationPlugin({
  name: 'mfe1',
  filename: 'remoteEntry.js',
  exposes: { './App': './src/App' },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
});
```

Host (`apps/host/webpack.config.js`):

```js
const { ModuleFederationPlugin } = require('webpack').container;

new ModuleFederationPlugin({
  name: 'host',
  remotes: {
    mfe1: 'mfe1@http://localhost:3001/remoteEntry.js',
  },
  shared: {
    react: { singleton: true },
    'react-dom': { singleton: true },
  },
});
```

Load the remote lazily in the host:

```jsx
import { lazy, Suspense } from 'react';

const Mfe1App = lazy(() => import('mfe1/App'));

export default function Shell() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Mfe1App />
    </Suspense>
  );
}
```

With webpack, the entry file should use an async boundary (`import('./bootstrap')` in `index.js`). Otherwise shared modules can fail with "Shared module is not available for eager consumption".

### 5. How do you do it with Vite?

Use the `@module-federation/vite` plugin, which is built on the Module Federation runtime and can consume webpack and Rspack remotes. The older `@originjs/vite-plugin-federation` is a separate plugin with a different API.

```js
// apps/mfe1/vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { federation } from '@module-federation/vite';

export default defineConfig({
  server: { port: 3001, origin: 'http://localhost:3001' },
  plugins: [
    react(),
    federation({
      name: 'mfe1',
      filename: 'remoteEntry.js',
      exposes: { './App': './src/App.jsx' },
      shared: { react: { singleton: true }, 'react-dom': { singleton: true } },
    }),
  ],
});
```

In the host, declare the remote with `type: 'module'` because a Vite remote is an ES module:

```js
federation({
  name: 'host',
  remotes: {
    mfe1: { type: 'module', name: 'mfe1', entry: 'http://localhost:3001/remoteEntry.js' },
  },
  shared: { react: { singleton: true }, 'react-dom': { singleton: true } },
});
```

Option names can change between plugin versions. Check the [Module Federation Vite docs](https://module-federation.io/integrations/build-tool/vite.html) for the version you install.

### 6. How do you run the apps in development?

From the repo root, let Turborepo start all `dev` tasks:

```bash
npx turbo run dev
```

Or start a single workspace with npm:

```bash
npm run dev --workspace apps/mfe1
npm run dev --workspace apps/host
```

In production the host points at the deployed `remoteEntry` URLs, and Turborepo orders and caches builds.

## Advanced

### 7. Why must React be a singleton?

Two copies of React break hooks and context ("Invalid hook call") because each copy keeps its own internal dispatcher. `singleton: true` makes the host and remotes share one instance. Use `requiredVersion` to fail early on incompatible versions, and keep shared libraries on the same major version across teams.

### 8. What are the main risks and alternatives?

- Version drift of shared dependencies, and runtime failure when a remote is down. Wrap each remote in an error boundary with a fallback.
- Larger total bundle size and slower first load if shared dependencies are not deduplicated.
- Cross-app state: communicate through props, the URL, or custom events (or `window.postMessage` for iframes) instead of sharing a store.
- Alternatives: a monorepo with one deployable app, iframes, or build-time composition (publish `ui` as an npm package).
