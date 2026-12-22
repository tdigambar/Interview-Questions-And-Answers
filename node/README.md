# Node.js Interview Questions and Answers

Interview questions on Node.js from fundamentals to production concerns. Examples use ES modules and the `node:` prefix, and run on current LTS releases. The repository's `.nvmrc` pins Node 20.11.0, which is end-of-life, so version differences are noted where they matter. Check <https://nodejs.org/en/about/previous-releases> for the current status before relying on version numbers.

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What is Node.js and how does it work?](#1-what-is-nodejs-and-how-does-it-work)
  - [2. Which Node.js version should you use, and how does the release model work?](#2-which-nodejs-version-should-you-use-and-how-does-the-release-model-work)
  - [3. Is Node.js single-threaded?](#3-is-nodejs-single-threaded)
  - [4. How does Node.js differ from browser JavaScript, and what globals are available?](#4-how-does-nodejs-differ-from-browser-javascript-and-what-globals-are-available)
  - [5. When is Node.js a good fit, and when is it not?](#5-when-is-nodejs-a-good-fit-and-when-is-it-not)
  - [6. What are callbacks, promises and async/await, and how do you convert between them?](#6-what-are-callbacks-promises-and-asyncawait-and-how-do-you-convert-between-them)
  - [7. What is the difference between CommonJS and ES modules?](#7-what-is-the-difference-between-commonjs-and-es-modules)
  - [8. Can CommonJS and ESM interoperate?](#8-can-commonjs-and-esm-interoperate)
  - [9. What are the types of npm dependencies, and what do the lockfile and semver do?](#9-what-are-the-types-of-npm-dependencies-and-what-do-the-lockfile-and-semver-do)
  - [10. Which `package.json` fields matter most?](#10-which-packagejson-fields-matter-most)
  - [11. Which built-in features replace common third-party packages?](#11-which-built-in-features-replace-common-third-party-packages)
  - [12. What is the `process` object, and how do exit codes work?](#12-what-is-the-process-object-and-how-do-exit-codes-work)
  - [13. How do you manage configuration and environment variables?](#13-how-do-you-manage-configuration-and-environment-variables)
  - [14. What is an EventEmitter?](#14-what-is-an-eventemitter)
  - [15. What is a Buffer?](#15-what-is-a-buffer)
  - [16. How do you work with files?](#16-how-do-you-work-with-files)
  - [17. How do you work with paths, URLs and the OS?](#17-how-do-you-work-with-paths-urls-and-the-os)
  - [18. How do you create an HTTP server with core modules?](#18-how-do-you-create-an-http-server-with-core-modules)
  - [19. How do you make HTTP requests from Node?](#19-how-do-you-make-http-requests-from-node)
- [Intermediate Level](#intermediate-level)
  - [20. Explain the Node.js event loop and its phases.](#20-explain-the-nodejs-event-loop-and-its-phases)
  - [21. What is the order of `process.nextTick`, promises, `setTimeout(0)` and `setImmediate`?](#21-what-is-the-order-of-processnexttick-promises-settimeout0-and-setimmediate)
  - [22. What is the libuv thread pool and what uses it?](#22-what-is-the-libuv-thread-pool-and-what-uses-it)
  - [23. What is the Reactor pattern in Node.js?](#23-what-is-the-reactor-pattern-in-nodejs)
  - [24. How do you avoid blocking the event loop?](#24-how-do-you-avoid-blocking-the-event-loop)
  - [25. What are streams and what are the four types?](#25-what-are-streams-and-what-are-the-four-types)
  - [26. What is backpressure, and why use `pipeline` instead of `pipe`?](#26-what-is-backpressure-and-why-use-pipeline-instead-of-pipe)
  - [27. How do you handle errors in Node.js?](#27-how-do-you-handle-errors-in-nodejs)
  - [28. How do you run promises concurrently and handle partial failure?](#28-how-do-you-run-promises-concurrently-and-handle-partial-failure)
  - [29. How do you cancel async operations with `AbortController`?](#29-how-do-you-cancel-async-operations-with-abortcontroller)
  - [30. How do you test Node.js code?](#30-how-do-you-test-nodejs-code)
  - [31. How do you debug and profile a Node.js app?](#31-how-do-you-debug-and-profile-a-nodejs-app)
  - [32. How do you use the `crypto` module correctly?](#32-how-do-you-use-the-crypto-module-correctly)
  - [33. What are common security vulnerabilities in Node.js apps and how do you prevent them?](#33-what-are-common-security-vulnerabilities-in-nodejs-apps-and-how-do-you-prevent-them)
  - [34. How do you work with databases and connection pools?](#34-how-do-you-work-with-databases-and-connection-pools)
  - [35. How do you implement caching?](#35-how-do-you-implement-caching)
  - [36. How should you log in a Node.js service?](#36-how-should-you-log-in-a-nodejs-service)
  - [37. How do you shut down a Node.js service gracefully?](#37-how-do-you-shut-down-a-nodejs-service-gracefully)
- [Advanced Level](#advanced-level)
  - [38. What are the differences between `child_process`, `cluster` and `worker_threads`?](#38-what-are-the-differences-between-child_process-cluster-and-worker_threads)
  - [39. How do you use worker threads?](#39-how-do-you-use-worker-threads)
  - [40. How does the `cluster` module work?](#40-how-does-the-cluster-module-work)
  - [41. How do you find and fix memory leaks?](#41-how-do-you-find-and-fix-memory-leaks)
  - [42. How do you monitor event-loop health and performance?](#42-how-do-you-monitor-event-loop-health-and-performance)
  - [43. What is `AsyncLocalStorage`?](#43-what-is-asynclocalstorage)
  - [44. What is the Node.js permission model?](#44-what-is-the-nodejs-permission-model)
  - [45. How do you reduce npm supply-chain risk?](#45-how-do-you-reduce-npm-supply-chain-risk)
  - [46. What are prototype pollution and ReDoS?](#46-what-are-prototype-pollution-and-redos)
  - [47. How do you use Web Streams and stream-based transformation in Node?](#47-how-do-you-use-web-streams-and-stream-based-transformation-in-node)
  - [48. How do you do real-time communication (WebSocket, SSE, HTTP/2)?](#48-how-do-you-do-real-time-communication-websocket-sse-http2)
  - [49. How do you scale and deploy a Node.js application?](#49-how-do-you-scale-and-deploy-a-nodejs-application)
  - [50. What design patterns are common in Node.js?](#50-what-design-patterns-are-common-in-nodejs)
  - [51. Can Node.js run TypeScript directly?](#51-can-nodejs-run-typescript-directly)
  - [52. How does Node.js compare with Deno and Bun?](#52-how-does-nodejs-compare-with-deno-and-bun)
- [Summary](#summary)

---

## Basic Level

### 1. What is Node.js and how does it work?

Node.js is a JavaScript runtime built on Chrome's V8 engine and the **libuv** library. V8 compiles and runs JavaScript. libuv provides the event loop, a thread pool, and cross-platform asynchronous I/O (sockets, files, DNS, timers). Node's C++ layer and core modules (`fs`, `http`, `net`, `crypto`, `stream`) connect the two.

Your JavaScript runs on one main thread. When it starts an I/O operation, Node hands it to the operating system (or the thread pool), continues with other work, and runs your callback or resolves your promise when the result is ready. This is why one process can serve thousands of concurrent connections that mostly wait on I/O.

```javascript
import { readFile } from 'node:fs/promises';

console.log('start');
const data = await readFile(import.meta.filename, 'utf8');  // non-blocking
console.log('read', data.length, 'chars');
```

### 2. Which Node.js version should you use, and how does the release model work?

- Even-numbered majors become **LTS** (long-term support) in October after six months as "Current". Odd-numbered majors never become LTS and are short-lived. Starting with Node 27 the plan is one major per year, each promoted to LTS (see the release page above).
- LTS lines have Active LTS, then Maintenance, then end-of-life. Use an Active or Maintenance LTS line in production.
- Status in December 2026 according to the release schedule pages I found: Node 26 is the newest LTS, Node 24 is in Maintenance, and Node 22 reaches end-of-life on 30 April 2027. Node 20 is already end-of-life. Verify on nodejs.org before quoting dates in an interview.
- Pin the version with `.nvmrc` or `.node-version` (used by `nvm`, `fnm`, Volta) and `"engines"` in `package.json`.

### 3. Is Node.js single-threaded?

Your JavaScript executes on a single thread (the main thread), so two JavaScript statements never run in parallel within one isolate. Node itself is not single-threaded:

- libuv's **thread pool** (4 threads by default, `UV_THREADPOOL_SIZE`) runs `fs`, `dns.lookup`, `zlib`, and some `crypto` work (`pbkdf2`, `scrypt`, `randomBytes`).
- V8 uses extra threads for garbage collection and compilation.
- **Worker threads** run separate JavaScript isolates in parallel.
- Network I/O uses the OS (epoll, kqueue, IOCP) and does not need a thread per connection.

CPU-heavy JavaScript on the main thread blocks every other request (see questions 24 and 39).

### 4. How does Node.js differ from browser JavaScript, and what globals are available?

Same language, different host APIs. Node has no `window`, `document` or DOM, and has access to the file system, processes and sockets. Use `globalThis` for the global object in both.

Node-specific globals: `process`, `Buffer`, `setImmediate`, and (CommonJS only) `require`, `module`, `exports`, `__dirname`, `__filename`.

Web-standard globals available in current Node: `fetch`, `Request`, `Response`, `Headers`, `FormData`, `URL`, `URLSearchParams`, `AbortController`, `AbortSignal`, `TextEncoder`, `TextDecoder`, `structuredClone`, `queueMicrotask`, `EventTarget`, `Event`, `BroadcastChannel`, `performance`, `crypto` (Web Crypto), `Blob`, web streams (`ReadableStream`, ...), `WebSocket` client, `navigator`, and `URLPattern` (Node 24). Each was added in a different release, so check the docs when you support older versions. `fetch` is global since Node 18 and stable since Node 21.

### 5. When is Node.js a good fit, and when is it not?

Good fit: I/O-bound services (REST/GraphQL APIs, proxies, gateways), real-time features (WebSockets, SSE), streaming, CLIs and tooling, server-side rendering, and teams that want one language across front end and back end.

Poor fit: sustained CPU-bound work in the request path (video encoding, large ML inference, heavy cryptography). Use worker threads, a job queue, or a service in another language for those. Node is also not a good choice when you need hard real-time guarantees.

### 6. What are callbacks, promises and async/await, and how do you convert between them?

- **Callbacks**: the original Node style, error-first: `(err, result) => {}`. They lead to nesting and make error handling repetitive.
- **Promises**: represent a future value, chain with `.then()`/`.catch()`, and compose with `Promise.all`.
- **async/await**: syntax over promises that reads like synchronous code and works with `try/catch`.

Prefer promise-based APIs: `node:fs/promises`, `node:timers/promises`, `node:stream/promises`, `node:readline/promises`, `node:dns/promises`.

```javascript
import { readFile } from 'node:fs/promises';
import { setTimeout as sleep } from 'node:timers/promises';
import { promisify } from 'node:util';
import { execFile } from 'node:child_process';

const execFileAsync = promisify(execFile);   // converts an error-first callback API

await sleep(100);
const { stdout } = await execFileAsync('node', ['--version']);
console.log(stdout.trim(), (await readFile('package.json', 'utf8')).length);
```

Pitfalls: `await` inside `forEach` does not wait (use `for...of` or `Promise.all`), and a promise created without `await` or `.catch()` can cause an unhandled rejection. Mixing a callback API with `async` functions can lose errors, so convert at the boundary.

### 7. What is the difference between CommonJS and ES modules?

| | CommonJS (CJS) | ES modules (ESM) |
| --- | --- | --- |
| Syntax | `require()`, `module.exports` | `import`, `export` |
| Loading | Synchronous | Asynchronous, statically analyzable |
| Top-level `await` | No | Yes |
| Strict mode | Opt-in | Always |
| `__dirname`, `__filename` | Available | Use `import.meta.dirname` and `import.meta.filename` (Node 20.11+) |
| Exports | Value copy (snapshot of `module.exports`) | Live bindings |
| File extension in imports | Optional | Required for relative paths (`./a.js`) |
| JSON | `require('./a.json')` | `import data from './a.json' with { type: 'json' }` |

Node treats a file as ESM if it ends in `.mjs`, or ends in `.js` and the nearest `package.json` has `"type": "module"`. Use `.cjs` or `"type": "commonjs"` for CommonJS. New code should be ESM. Recent versions (22.7+ and 20.19+, as far as I know) also detect ESM syntax in ambiguous `.js` files that have no `type` field, but do not rely on it. Set `type` explicitly.

### 8. Can CommonJS and ESM interoperate?

- ESM can `import` CommonJS. `module.exports` becomes the default export. Named imports work only when Node can statically detect them.
- CommonJS can load ESM with `import()` (async) in all versions.
- **`require(esm)`**: `require()` of an ES module works without a flag in Node 22.12+ and 20.19+ (and in Node 24), as long as the module graph has no top-level `await`. Otherwise it throws `ERR_REQUIRE_ASYNC_MODULE`. It may print an experimental warning on some versions. Check `process.features.require_module`.
- A dependency can ship both builds using `"exports"` conditions (`"import"` and `"require"`), though the "dual package hazard" (two copies of state) is real. With `require(esm)` many libraries are now ESM-only.

```javascript
// CommonJS file
async function main() {
  const { setTimeout: sleep } = await import('node:timers/promises');   // dynamic import works everywhere
  await sleep(10);
}
const { add } = require('./math.mjs');   // Node 22.12+/20.19+, math.mjs must not use top-level await
```

Always use the `node:` prefix for built-ins (`node:fs`, `node:path`). It makes the origin explicit, avoids clashes with npm packages of the same name, and is required for some newer modules such as `node:test`, `node:sqlite` and `node:sea`.

### 9. What are the types of npm dependencies, and what do the lockfile and semver do?

| Field | Purpose |
| --- | --- |
| `dependencies` | Needed at runtime |
| `devDependencies` | Build, test, lint tools. Not installed with `npm install --omit=dev` |
| `peerDependencies` | The host must provide it (plugins, for example a React component library needing `react`) |
| `optionalDependencies` | Install failure is tolerated |
| `overrides` | Force a version of a transitive dependency |

- `package-lock.json` records the exact resolved tree and integrity hashes. Commit it.
- `npm install` may update the lockfile. **`npm ci`** installs exactly the lockfile (fails on mismatch), is faster and is the right command for CI and Docker builds.
- Semver ranges: `^1.2.3` allows `1.x.x` (>=1.2.3), `~1.2.3` allows `1.2.x`, and `1.2.3` is exact. For `0.x` versions, `^0.2.3` allows only `0.2.x`.
- `npx <pkg>` runs a package binary without a global install. `npm run <script>` runs scripts. `npm audit` checks for known vulnerabilities.
- Alternatives: pnpm (content-addressable store, strict dependency tree), Yarn, and Bun.

### 10. Which `package.json` fields matter most?

- `"type": "module" | "commonjs"`: how `.js` files are interpreted.
- `"exports"`: the public entry points of a package, with conditions (`import`, `require`, `types`, `default`). It also **encapsulates** the package, so consumers cannot import unlisted internal files. It takes priority over `"main"`.
- `"imports"`: private aliases starting with `#` (`"#utils/*": "./src/utils/*.js"`).
- `"engines"`: supported Node versions (`"node": ">=22"`). Warns by default and fails with `engine-strict`.
- `"scripts"`: `start`, `test`, `build`, plus `pre`/`post` hooks. `postinstall` scripts of dependencies are a supply-chain risk.
- `"bin"`: executable entries, with a `#!/usr/bin/env node` shebang.
- `"files"`: allowlist of what gets published.

```json
{
  "name": "my-lib",
  "type": "module",
  "exports": { ".": { "import": "./dist/index.js", "require": "./dist/index.cjs" } },
  "engines": { "node": ">=22" }
}
```

### 11. Which built-in features replace common third-party packages?

| Need | Built-in | Since |
| --- | --- | --- |
| HTTP client | global `fetch` (undici) | 18 (stable 21) |
| Test runner | `node:test`, `node --test` | stable 20 |
| Watch and restart (nodemon) | `node --watch` | 18.11 (stable 22) |
| `.env` loading (dotenv) | `node --env-file=.env`, `process.loadEnvFile()` | 20.6 / 20.12 |
| CLI argument parsing | `util.parseArgs` | 18.3 (stable 20) |
| UUIDs | `crypto.randomUUID()` | 14.17 |
| Deep clone | `structuredClone()` | 17 |
| Glob | `fs.glob()` | 22 (experimental), stable in 24 |
| Recursive copy/delete | `fs.cp`, `fs.rm({ recursive: true, force: true })` | 16.7 / 14.14 |
| Timeout/cancel | `AbortSignal.timeout()`, `AbortSignal.any()` | 17.3 / 20.3 |
| ANSI colors | `util.styleText()` | 21.7 / 20.12 |
| WebSocket client | global `WebSocket` | 22 |
| SQLite | `node:sqlite` | 22.5 (experimental, check status) |
| Run TypeScript (erasable syntax) | type stripping, no flag | 22.18+ / 24 |
| Run package scripts | `node --run <script>` | 22 |

Examples:

```bash
node --watch server.js
node --env-file=.env --env-file-if-exists=.env.local server.js
node --test --experimental-test-coverage
```

Libraries such as `dotenv`, `nodemon`, `node-fetch`, `uuid`, `rimraf` and `glob` are mostly not needed for new projects. The `request` package was deprecated in 2020 and must not be used.

### 12. What is the `process` object, and how do exit codes work?

`process` is a global with information and control over the current process.

```javascript
process.argv;               // ['node path', 'script path', ...args]
process.env.NODE_ENV;       // environment variables (always strings)
process.cwd();              // working directory
process.platform;           // 'linux' | 'darwin' | 'win32'
process.memoryUsage();      // rss, heapUsed, ...
process.hrtime.bigint();    // monotonic high-resolution time
process.on('SIGTERM', () => { /* shut down */ });
process.exitCode = 1;       // set the exit code and let the process finish
```

Exit code `0` means success and non-zero means failure. Prefer setting `process.exitCode` and letting the event loop drain. `process.exit()` stops immediately, and pending async writes to `stdout` or `stderr` (when they are pipes) and open handles can be lost.

### 13. How do you manage configuration and environment variables?

- Read configuration from `process.env`, validate it once at startup (schema library), and fail fast with a clear message.
- Load local files with `node --env-file=.env app.js` or `process.loadEnvFile('.env')`. A variable already set in the real environment takes precedence over the file (checked on Node 24).
- Do not commit `.env`. In production, inject values from the platform's secret manager.
- Set `NODE_ENV=production` for production. Many libraries change behavior (Express caches views and hides error details).
- Environment variables are visible to child processes and in crash dumps. Do not log them.

### 14. What is an EventEmitter?

`EventEmitter` (from `node:events`) is the basis of many core APIs (streams, HTTP server, `process`). It implements the observer pattern.

```javascript
import { EventEmitter, once } from 'node:events';

class Job extends EventEmitter {}
const job = new Job();

job.on('progress', (pct) => console.log(pct));
job.once('done', () => console.log('finished'));
job.on('error', (err) => console.error('failed', err));   // always add this

setImmediate(() => {
  job.emit('progress', 50);
  job.emit('done');
});

await once(job, 'done');    // promise that resolves on the next 'done'
```

Key points:

- Listeners run **synchronously** in the order registered.
- Emitting `'error'` with no listener **throws** and can crash the process.
- Adding more than 10 listeners for one event prints a `MaxListenersExceededWarning`, which usually indicates a leak (`removeListener`/`off`).
- Async listeners that reject are not handled unless you use `new EventEmitter({ captureRejections: true })`.
- `events.on(emitter, 'x')` returns an async iterator.

### 15. What is a Buffer?

`Buffer` is a fixed-size chunk of raw bytes allocated outside the V8 heap. It is a subclass of `Uint8Array`, used for binary data, file and network I/O, and encodings.

```javascript
const a = Buffer.from('héllo', 'utf8');
a.toString('base64');            // 'aMOpbGxv'
a.toString('hex');
Buffer.alloc(8);                 // zero-filled, safe
Buffer.allocUnsafe(8);           // uninitialized memory, faster, may contain old data
Buffer.concat([a, Buffer.from('!')]);
a.byteLength;                    // bytes, not characters
```

`new Buffer()` is deprecated (security and usability, DEP0005). Use `Buffer.from()`, `Buffer.alloc()` or `Buffer.allocUnsafe()`. Do not concatenate chunks of a multi-byte string by `chunk.toString()` per chunk, because characters can be split across chunks. Use a `StringDecoder`, `TextDecoder` with `{ stream: true }`, or `setEncoding('utf8')` on the stream.

### 16. How do you work with files?

Use `node:fs/promises` for one-off reads and writes, and streams for large files.

```javascript
import { readFile, writeFile, mkdir, readdir, rm, stat, access } from 'node:fs/promises';
import { createReadStream, createWriteStream } from 'node:fs';
import { pipeline } from 'node:stream/promises';

await mkdir('out/logs', { recursive: true });
await writeFile('out/a.json', JSON.stringify({ ok: true }), 'utf8');
const text = await readFile('out/a.json', 'utf8');

for (const entry of await readdir('out', { withFileTypes: true })) {
  console.log(entry.name, entry.isDirectory());
}

await pipeline(createReadStream('big.log'), createWriteStream('big.copy'));
await rm('out', { recursive: true, force: true });
```

Notes:

- `readFile` loads the entire file into memory. Stream anything large.
- `fs.exists()` is deprecated. Checking with `access` and then opening is a race (TOCTOU). Attempt the operation and handle `ENOENT`.
- The synchronous `*Sync` versions block the event loop. They are acceptable at startup or in CLI scripts, not in request handlers.
- Pass `{ flag: 'wx' }` to fail if the file exists, and write to a temp file then `rename` for atomic updates.
- Validate user-provided paths (see question 33, path traversal).
- `fs.watch` is platform-dependent. Prefer `node --watch` for development.

### 17. How do you work with paths, URLs and the OS?

```javascript
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

path.join('a', '..', 'b', 'c.txt');       // 'b/c.txt' (normalizes)
path.resolve('src', 'index.js');          // absolute path
path.extname('a/b.tar.gz');               // '.gz'

const url = new URL('/users?id=1#top', 'https://example.com');
url.searchParams.get('id');               // '1'
url.pathname;                             // '/users'

import.meta.dirname;                      // directory of this module (Node 20.11+)
fileURLToPath(import.meta.url);           // older equivalent
```

Use the WHATWG `URL` class. The legacy `url.parse()` is deprecated and has had security issues (inconsistent hostname parsing). Use `path.join` instead of string concatenation. `path.join` with untrusted input does **not** prevent `..` traversal. On Windows use `path.win32`, or `path.posix` when you need `/` always. `os.availableParallelism()` (Node 18.14+) is the recommended way to size worker pools.

### 18. How do you create an HTTP server with core modules?

```javascript
import { createServer } from 'node:http';

const server = createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'GET' && url.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'ok' }));
  }

  if (req.method === 'POST' && url.pathname === '/echo') {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);   // req is an async iterable
    const body = Buffer.concat(chunks).toString('utf8');
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end(body);
  }

  res.writeHead(404).end();
});

server.listen(3000, () => console.log('http://localhost:3000'));
```

A real service must also limit body size, parse and validate input, handle errors, and set timeouts. Frameworks (Express, Fastify, Hono) provide that. Related server settings: `server.keepAliveTimeout` (default 5 s), `server.headersTimeout`, `server.requestTimeout` (default 300 s since Node 18). Use `node:https` or terminate TLS at a proxy, and `node:http2` for HTTP/2.

### 19. How do you make HTTP requests from Node?

Use the global `fetch` (built on undici). It replaces the deprecated `request` package and the need for `node-fetch` or `axios` in most cases.

```javascript
const res = await fetch('https://api.example.com/items', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'a' }),
  signal: AbortSignal.timeout(5000),    // total timeout, rejects with TimeoutError
});

if (!res.ok) throw new Error(`HTTP ${res.status}`);   // fetch does NOT reject on 4xx/5xx
const data = await res.json();
```

Key points: `fetch` rejects only on network failures or aborts. Always set a timeout. Consume or cancel the body (`await res.arrayBuffer()` or `res.body.cancel()`) so the connection can be reused. For connection pooling, proxies and fine control use `undici` directly (`Agent`, `request`, `setGlobalDispatcher`). Node's `http.Agent` has keep-alive enabled by default since Node 19.

---

## Intermediate Level

### 20. Explain the Node.js event loop and its phases.

The event loop is how Node runs callbacks when I/O, timers and other events complete. It runs these phases in a loop:

1. **Timers**: callbacks from `setTimeout` and `setInterval` whose time has elapsed.
2. **Pending callbacks**: some deferred system-level I/O callbacks (such as certain TCP errors).
3. **Idle, prepare**: internal use.
4. **Poll**: retrieve new I/O events and run their callbacks. If nothing is scheduled, it waits here for I/O (until the next timer is due).
5. **Check**: `setImmediate` callbacks.
6. **Close callbacks**: for example `socket.on('close')`.

Between each callback (since Node 11) Node drains `process.nextTick` and then the promise microtask queue. The loop exits when there is nothing left to do (no active handles or requests).

Timer delays are minimums, not guarantees. A busy main thread delays them.

### 21. What is the order of `process.nextTick`, promises, `setTimeout(0)` and `setImmediate`?

```javascript
import { readFile } from 'node:fs';

setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
process.nextTick(() => console.log('nextTick'));
Promise.resolve().then(() => console.log('promise'));
queueMicrotask(() => console.log('microtask'));
console.log('sync');
```

- Synchronous code runs first (`sync`).
- Then the `nextTick` queue, then the promise microtasks (`promise`, `microtask`). This holds in **CommonJS**. In an **ES module**, the module body itself runs inside a promise job, so the microtask queue drains **before** `nextTick`: `promise`, `microtask`, then `nextTick`.
- `setTimeout(fn, 0)` (actually 1 ms) versus `setImmediate` from the main module is **non-deterministic** (depends on process performance). Inside an I/O callback, `setImmediate` always runs first, because the check phase follows the poll phase.
- A recursive `process.nextTick` or microtask loop starves I/O. `setImmediate` does not, because it yields to the loop between iterations.

Use `queueMicrotask` or promises for most deferral, `setImmediate` to yield to I/O, and reserve `process.nextTick` for cases such as emitting events after a constructor returns.

### 22. What is the libuv thread pool and what uses it?

libuv keeps a pool of worker threads (default **4**, up to 1024 with `UV_THREADPOOL_SIZE`, set before the pool starts). It runs operations that have no non-blocking OS API: most `fs` calls, `dns.lookup` (the default `getaddrinfo` path), `zlib`, and CPU-heavy crypto such as `pbkdf2`, `scrypt` and `randomBytes`.

Network sockets do not use it. A sign of pool saturation is that several simultaneous `fs` or `crypto.pbkdf2` calls take progressively longer, because only 4 run at once. Increase the size, or reduce concurrency. `dns.resolve*` uses c-ares (no thread pool), unlike `dns.lookup`.

### 23. What is the Reactor pattern in Node.js?

The reactor pattern is the model behind the event loop. An application registers interest in events (a socket is readable, a file read finished) together with a handler. A demultiplexer (epoll, kqueue, IOCP, accessed through libuv) waits for events and the loop dispatches each to its handler, which runs to completion without being interrupted. This lets a single thread serve many connections without blocking on any one of them. The constraint is that handlers must be short, because a long handler blocks all others.

### 24. How do you avoid blocking the event loop?

Anything long-running on the main thread delays every request. Typical causes: `*Sync` fs calls, huge `JSON.parse`/`stringify`, synchronous crypto (`pbkdf2Sync`), big regex (ReDoS), large loops, and sorting huge arrays.

Fixes:

- Use async APIs and streams. Parse and process data in chunks.
- Move CPU work to a **worker thread** (question 39) or a separate service or queue.
- Split loops with `await setImmediate()` from `node:timers/promises` between batches.
- Bound input sizes and use linear-time regex.
- Measure: `perf_hooks.monitorEventLoopDelay()` and `--cpu-prof` (questions 31 and 42).

```javascript
import { setImmediate as yieldToLoop } from 'node:timers/promises';

for (let i = 0; i < items.length; i++) {
  process(items[i]);
  if (i % 1000 === 0) await yieldToLoop();   // let I/O callbacks run
}
```

### 25. What are streams and what are the four types?

Streams process data in chunks, so memory use stays constant regardless of size and work can start before all data has arrived. Types:

- **Readable**: source (`fs.createReadStream`, HTTP request on the server, HTTP response on the client).
- **Writable**: destination (`fs.createWriteStream`, HTTP response on the server).
- **Duplex**: both, independent (TCP socket).
- **Transform**: duplex that modifies data (`zlib.createGzip()`, crypto streams).

They are `EventEmitter`s and are async-iterable. Streams work in binary or object mode (`objectMode: true`).

```javascript
import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import { Transform } from 'node:stream';

const upper = new Transform({
  transform(chunk, enc, cb) { cb(null, chunk.toString().toUpperCase()); },
});

await pipeline(
  createReadStream('in.txt'),
  upper,
  createGzip(),
  createWriteStream('out.txt.gz'),
);
```

### 26. What is backpressure, and why use `pipeline` instead of `pipe`?

Backpressure is the signal that a consumer cannot keep up. `writable.write(chunk)` returns `false` when its internal buffer exceeds `highWaterMark` (16 KiB by default, 16 objects in object mode). The producer should stop until the `'drain'` event. Ignoring it makes memory grow.

```javascript
// manual handling
if (!writable.write(chunk)) await once(writable, 'drain');
```

`readable.pipe(writable)` handles backpressure but does **not** forward errors or destroy streams on failure, which leaks file descriptors. Use `stream.pipeline` (or `pipeline` from `node:stream/promises`), which propagates errors, destroys all streams and supports `AbortSignal`. Async iteration with `for await (const chunk of readable)` also applies backpressure. Async generators work as pipeline stages.

### 27. How do you handle errors in Node.js?

Distinguish **operational errors** (expected at runtime: network failure, bad input, file not found, timeout) from **programmer errors** (bugs: `TypeError`, undefined access). Handle the first, and for the second fix the code and let the process crash and restart.

- Use `try/catch` with `await`. A callback API uses the `err` argument. Event emitters use the `'error'` event.
- Throw `Error` objects (never strings), and add context with `cause`:

```javascript
class NotFoundError extends Error {
  name = 'NotFoundError';
  status = 404;
}

try {
  await loadConfig();
} catch (err) {
  throw new Error('Cannot start service', { cause: err });
}
```

- **`unhandledRejection`**: since Node 15 an unhandled rejection throws and terminates the process by default (`--unhandled-rejections=throw`). Handle every promise.
- **`uncaughtException`**: the process is in an unknown state. Log, flush and **exit**, and let a supervisor restart it. Do not resume normal operation.

```javascript
process.on('uncaughtException', (err, origin) => {
  console.error({ err, origin });
  process.exit(1);
});
process.on('unhandledRejection', (reason) => {
  throw reason;           // convert to an uncaught exception
});
```

- Match on `error.code` (`ENOENT`, `ECONNRESET`), not on message text.
- Do not use `domain`, which is deprecated.

### 28. How do you run promises concurrently and handle partial failure?

| Function | Resolves | Rejects |
| --- | --- | --- |
| `Promise.all` | All fulfilled values | On the first rejection |
| `Promise.allSettled` | Always, with `{status, value/reason}` per item | Never |
| `Promise.race` | First settled (fulfilled or rejected) | First settled if rejected |
| `Promise.any` | First fulfilled | `AggregateError` if all reject |

`Promise.all` does not cancel the other promises. Pass an `AbortSignal` to cancel them. Starting thousands of promises at once can exhaust sockets or memory, so limit concurrency with a pool such as `p-limit`, or batches:

```javascript
async function mapLimit(items, limit, fn) {
  const results = [];
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i]);
    }
  }
  await Promise.all(Array.from({ length: limit }, worker));
  return results;
}
```

Also available: `Promise.withResolvers()` (Node 22) and `Array.fromAsync()` (Node 22).

### 29. How do you cancel async operations with `AbortController`?

`AbortController` gives a cancellation signal accepted by `fetch`, `fs/promises`, `timers/promises`, `events.once`, `stream.pipeline`, `child_process`, `http.request`, and others.

```javascript
import { setTimeout as sleep } from 'node:timers/promises';

const ac = new AbortController();
setTimeout(() => ac.abort(), 50);

try {
  await sleep(1000, null, { signal: ac.signal });
} catch (err) {
  if (err.name === 'AbortError') console.log('cancelled');
  else throw err;
}

const signal = AbortSignal.any([ac.signal, AbortSignal.timeout(5000)]);   // Node 20.3+
```

`AbortSignal.timeout(ms)` rejects with a `TimeoutError`, whereas `abort()` rejects with `AbortError`. In your own functions accept `{ signal }` and call `signal.throwIfAborted()`. Also remove listeners when finished.

### 30. How do you test Node.js code?

Use the built-in runner (`node:test`, stable since Node 20), or Vitest/Jest.

```javascript
// sum.test.js, run with: node --test
import { test, describe, mock } from 'node:test';
import assert from 'node:assert/strict';

describe('math', () => {
  test('adds', () => {
    assert.equal(1 + 2, 3);
  });

  test('async works', async () => {
    const fn = mock.fn(async () => 42);
    assert.equal(await fn(), 42);
    assert.equal(fn.mock.callCount(), 1);
  });
});
```

Useful options: `--test-name-pattern`, `--watch`, `--experimental-test-coverage` (coverage), `--test-reporter=spec|tap|lcov`, `mock.timers` for fake timers, `mock.method` for spying, and `t.after`/`beforeEach` hooks. Test pyramid: many unit tests, fewer integration tests with real dependencies (Testcontainers), and few end-to-end tests. Assertions should use `node:assert/strict`, since the legacy mode uses loose `==`.

### 31. How do you debug and profile a Node.js app?

- **Debug**: `node --inspect-brk app.js` and attach Chrome DevTools (`chrome://inspect`) or VS Code. Logging with `console.log` is the fallback.
- **CPU profile**: `node --cpu-prof app.js` produces a `.cpuprofile` to open in DevTools, and `node --prof` is the older V8 tick profiler. Flame graphs: `0x` or `clinic flame`.
- **Memory**: `node --heap-prof`, heap snapshots (`v8.writeHeapSnapshot()`, `--heapsnapshot-signal=SIGUSR2`), and `process.memoryUsage()`.
- **Event loop**: `perf_hooks.monitorEventLoopDelay()`.
- **Diagnostic report**: `node --report-on-fatalerror` or `process.report.writeReport()`.
- **Tracing**: `AsyncLocalStorage` and OpenTelemetry.

### 32. How do you use the `crypto` module correctly?

```javascript
import { randomUUID, randomBytes, createHash, createHmac, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

randomUUID();                                     // v4 UUID, cryptographically secure
randomBytes(32).toString('base64url');            // token
createHash('sha256').update('data').digest('hex');
createHmac('sha256', secret).update(payload).digest();

// password hashing: use a slow, salted KDF
const scryptAsync = promisify(scrypt);
const salt = randomBytes(16);
const hash = await scryptAsync('password', salt, 64);

// constant-time comparison
const ok = a.length === b.length && timingSafeEqual(a, b);
```

Rules: use `crypto.randomBytes`/`randomUUID`/`randomInt` for secrets, never `Math.random()`. Never use plain SHA-256 or MD5 for passwords (use scrypt, argon2 or bcrypt). Use authenticated encryption (AES-256-GCM or ChaCha20-Poly1305) with a unique IV, and never use `crypto.createCipher`, which was removed in Node 22 (use `createCipheriv`). Web Crypto is available as `crypto.subtle`.

### 33. What are common security vulnerabilities in Node.js apps and how do you prevent them?

| Risk | Prevention |
| --- | --- |
| Injection (SQL, NoSQL, command) | Parameterized queries, validate input with schemas, `execFile`/`spawn` with an argument array and no shell |
| XSS | Escape output, CSP header, `httpOnly` cookies |
| Path traversal | Resolve and check `path.resolve(root, input).startsWith(root + path.sep)`, or use `root` options |
| SSRF | Allowlist hosts, block private/link-local IP ranges after DNS resolution, disable redirects |
| Prototype pollution | Reject `__proto__`/`constructor`/`prototype` keys, avoid unsafe deep merge, use `Object.create(null)` or `Map`, `--disable-proto=delete` |
| ReDoS | Avoid nested quantifiers, cap input length, use `re2` for untrusted patterns |
| Broken auth | Short-lived tokens, hashed passwords, rate-limit login, secure cookie flags |
| Insecure dependencies | `npm audit`, lockfile, `npm ci`, Dependabot/Renovate, review new packages |
| Secrets leakage | Environment or secret manager, no secrets in logs or repo |
| DoS | Request body limits, timeouts, rate limiting, `server.requestTimeout`, backpressure |
| Weak randomness | `crypto.randomBytes`, not `Math.random()` |
| Missing headers | `helmet` (Express) |

Also: do not use `eval`, `new Function` or `vm` with untrusted code (`vm` is not a security boundary), run as a non-root user, and keep Node updated because security releases fix runtime CVEs.

```javascript
import { execFile } from 'node:child_process';
// safe: no shell, arguments passed as an array
execFile('convert', [inputPath, '-resize', '200x200', outputPath], callback);
// unsafe: exec(`convert ${userInput} ...`) allows shell injection
```

### 34. How do you work with databases and connection pools?

Create the client/pool **once** at startup and reuse it. Opening a connection per request is slow and exhausts the database. Pool settings (max size, idle timeout, connection timeout) must be sized so that `instances × pool.max` stays below the database's connection limit.

```javascript
import pg from 'pg';

export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 2_000,
});

const { rows } = await pool.query('SELECT * FROM users WHERE id = $1', [id]);   // parameterized

const client = await pool.connect();
try {
  await client.query('BEGIN');
  /* ... */
  await client.query('COMMIT');
} catch (e) {
  await client.query('ROLLBACK');
  throw e;
} finally {
  client.release();
}
```

Handle `pool.on('error')`, close the pool during shutdown (`await pool.end()`), and retry transient failures with backoff. Use an ORM or query builder (Prisma, Drizzle, Kysely, Sequelize, TypeORM, Mongoose) as needed. They manage pooling the same way.

### 35. How do you implement caching?

- **In-process**: a `Map` with TTL and size limit, or the `lru-cache` package. Fast, but per-instance and lost on restart, so each process has its own copy.
- **Distributed**: Redis or Memcached, shared by all instances, with explicit TTLs.
- **HTTP**: `Cache-Control`, `ETag`/`If-None-Match` and a CDN for public responses.

```javascript
const cache = new Map();
async function cached(key, ttlMs, load) {
  const hit = cache.get(key);
  if (hit && hit.expires > Date.now()) return hit.value;
  const value = await load();
  cache.set(key, { value, expires: Date.now() + ttlMs });
  return value;
}
```

The sample has no size bound and no protection against a **cache stampede** (many concurrent misses on one key). Store the in-flight promise instead of the value to coalesce them. Also plan invalidation (TTL, write-through, event-based).

### 36. How should you log in a Node.js service?

Write structured JSON logs to stdout and let the platform collect them. Use `pino` (fast, async) or `winston`. Include level, timestamp, request ID and error stack. Redact secrets. Avoid heavy `console.log` use in hot paths. Libraries such as `pino` use `AsyncLocalStorage` or child loggers to attach request context. Use log levels, and do not log full request bodies or PII.

### 37. How do you shut down a Node.js service gracefully?

Handle `SIGTERM` (sent by Docker, Kubernetes, PM2) and `SIGINT`. Stop accepting new connections, finish in-flight work, close resources, and exit. Use a timeout so a stuck request cannot block the shutdown forever.

```javascript
const server = http.createServer(handler).listen(3000);

async function shutdown(signal) {
  console.log(`received ${signal}`);
  const force = setTimeout(() => process.exit(1), 10_000).unref();
  const closed = new Promise((resolve) => server.close(resolve));   // stop accepting new connections
  server.closeIdleConnections();                                    // Node 18.2+
  await closed;                                                     // in-flight requests finished
  await db.end();
  clearTimeout(force);
  process.exitCode = 0;
}

for (const signal of ['SIGTERM', 'SIGINT']) process.once(signal, () => shutdown(signal));
```

Fail the readiness probe first so the load balancer drains traffic. Under Windows, signals other than `SIGINT`/`SIGBREAK` have limited support. Avoid `process.exit()` before `await`s finish.

---

## Advanced Level

### 38. What are the differences between `child_process`, `cluster` and `worker_threads`?

| | `child_process` | `cluster` | `worker_threads` |
| --- | --- | --- | --- |
| Isolation | Separate OS process, own V8 and memory | Separate processes (forks of the same script) | Separate V8 isolate in the same process |
| Purpose | Run other programs or scripts (`spawn`, `exec`, `execFile`, `fork`) | Use all CPU cores for a network server | Parallel CPU-bound JavaScript |
| Communication | stdio, IPC messages | IPC messages, shared listening port | `postMessage`, transferables, `SharedArrayBuffer` and `Atomics` |
| Overhead | High | High (one process per core) | Lower |
| Failure | Child exit or error is reported to the parent | Worker exit is reported to the primary | An uncaught error in a worker is reported to the parent as an `'error'` event |

Choose `child_process` for external binaries (ffmpeg, git), `cluster` (or container replicas or PM2) to scale a stateless HTTP server across cores, and `worker_threads` for CPU-heavy work such as image processing, parsing or hashing. Workers do not help with I/O-bound work.

### 39. How do you use worker threads?

```javascript
// main.js
import { Worker } from 'node:worker_threads';

function runInWorker(n) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./fib-worker.js', import.meta.url), { workerData: n });
    worker.once('message', resolve);
    worker.once('error', reject);
    worker.once('exit', (code) => code !== 0 && reject(new Error(`exit ${code}`)));
  });
}
console.log(await runInWorker(35));
```

```javascript
// fib-worker.js
import { parentPort, workerData } from 'node:worker_threads';

const fib = (n) => (n < 2 ? n : fib(n - 1) + fib(n - 2));
parentPort.postMessage(fib(workerData));
```

Messages are copied with the structured clone algorithm. Transfer `ArrayBuffer`s with a transfer list to avoid copying, or share memory with `SharedArrayBuffer` plus `Atomics`. Creating a worker costs tens of milliseconds and memory, so use a **pool** (`piscina`) rather than a worker per task. Workers have their own event loop, and `process.env` is copied by default.

### 40. How does the `cluster` module work?

The primary process forks workers (`cluster.fork()`). Workers share the listening port. By default (except on Windows) the primary accepts connections and distributes them to workers round-robin.

```javascript
import cluster from 'node:cluster';
import http from 'node:http';
import { availableParallelism } from 'node:os';

if (cluster.isPrimary) {
  for (let i = 0; i < availableParallelism(); i++) cluster.fork();
  cluster.on('exit', (worker, code) => {
    console.log(`worker ${worker.process.pid} exited (${code}), restarting`);
    cluster.fork();
  });
} else {
  http.createServer((req, res) => res.end(`pid ${process.pid}\n`)).listen(3000);
}
```

Workers do not share memory, so state (sessions, caches, WebSocket connections) must live in external stores like Redis, and sticky sessions may be needed for some protocols. In containers or Kubernetes, prefer one process per container with several replicas, which gives the orchestrator control over restarts and resources. `cluster.isMaster` is deprecated in favor of `cluster.isPrimary`.

### 41. How do you find and fix memory leaks?

Symptoms: RSS or heap grows steadily and never falls after GC, followed by `FATAL ERROR: ... JavaScript heap out of memory` or an OOM kill.

Common causes: unbounded caches or maps, listeners that are never removed, global arrays, closures holding large objects, timers not cleared, unresolved promises, and per-request data stored in module scope.

Process:

1. Monitor `process.memoryUsage().heapUsed` and GC metrics (`perf_hooks` GC entries).
2. Take heap snapshots at different times (`v8.writeHeapSnapshot()` or `--heapsnapshot-signal`) and compare them in Chrome DevTools to find the retained objects.
3. Use `--heap-prof` allocation sampling.
4. Fix the retainer: bound caches (LRU, TTL), use `WeakMap`/`WeakRef` for associated metadata, remove listeners, and clear timers.

The old-space limit is set with `--max-old-space-size=<MB>`. Check the effective limit with `v8.getHeapStatistics().heap_size_limit`. Raising it only postpones a leak. `EventEmitter` leak warnings (`MaxListenersExceededWarning`) are an early sign.

### 42. How do you monitor event-loop health and performance?

```javascript
import { monitorEventLoopDelay, performance } from 'node:perf_hooks';

const h = monitorEventLoopDelay({ resolution: 20 });
h.enable();

setInterval(() => {
  console.log({
    p50: h.percentile(50) / 1e6,     // ms
    p99: h.percentile(99) / 1e6,
    max: h.max / 1e6,
  });
  h.reset();
}, 5000).unref();

performance.mark('start');
// ... work
performance.measure('work', 'start');
```

Export event-loop delay, heap usage, GC pauses, request latency percentiles and active handles to your metrics system (Prometheus, OpenTelemetry). Rising event-loop delay with low CPU on the host means something is blocking or the thread pool is saturated. Load-test with `autocannon` or `k6` before and after changes.

### 43. What is `AsyncLocalStorage`?

`AsyncLocalStorage` (from `node:async_hooks`) keeps context (request ID, user, transaction) across `await`s and callbacks without passing it as an argument. It is the Node equivalent of thread-local storage and is used by logging, tracing (OpenTelemetry) and ORMs. It is a stable API.

```javascript
import { AsyncLocalStorage } from 'node:async_hooks';

const als = new AsyncLocalStorage();

function log(msg) {
  console.log(`[${als.getStore()?.requestId ?? '-'}] ${msg}`);
}

async function handle(id) {
  await als.run({ requestId: id }, async () => {
    log('start');
    await new Promise((r) => setTimeout(r, 10));
    log('end');           // same requestId after await
  });
}
await Promise.all([handle('a'), handle('b')]);
```

Avoid the low-level `async_hooks` hooks (`createHook`), which are experimental and costly.

### 44. What is the Node.js permission model?

Node can restrict what a process may do. Enable it with `--permission` and grant access explicitly. In Node 20-22 the flag was `--experimental-permission`. Check the documentation for your version's stability status.

```bash
node --permission --allow-fs-read=./data --allow-fs-write=./out app.js
node --permission --allow-child-process --allow-worker app.js
```

Without grants, file reads and writes, child processes, workers and native addons are denied and throw `ERR_ACCESS_DENIED`. `process.permission.has('fs.read', path)` checks at runtime. It limits the damage of a compromised dependency or injected code, but it is not a complete sandbox: the Node 24.13 `--help` lists grants for file system, child processes, workers, addons, WASI and the inspector, but none for network access. Use containers or OS-level isolation for untrusted code.

### 45. How do you reduce npm supply-chain risk?

- Commit the lockfile and use `npm ci`. Review lockfile diffs.
- `npm audit` and automated update PRs (Dependabot, Renovate), plus `npm audit signatures` to verify registry signatures and provenance attestations.
- Disable lifecycle scripts for installs you do not trust: `npm ci --ignore-scripts` (pnpm 10 disables dependency scripts by default).
- Prefer well-maintained packages with few transitive dependencies. Watch for typosquats and sudden maintainer changes.
- Use 2FA and trusted publishing (OIDC) with provenance for packages you publish, and scoped tokens.
- Pin versions, and use a private registry or mirror in sensitive environments.
- Remove dependencies you can replace with built-ins (question 11).

### 46. What are prototype pollution and ReDoS?

**Prototype pollution**: attacker-controlled keys such as `__proto__` or `constructor.prototype` are written into an object, changing `Object.prototype` for the whole process. It happens in unsafe recursive merges, `lodash.set`-style helpers and query-string parsers.

```javascript
function merge(target, source) {            // vulnerable
  for (const key in source) {
    if (typeof source[key] === 'object') merge(target[key] ??= {}, source[key]);
    else target[key] = source[key];
  }
}
merge({}, JSON.parse('{"__proto__": {"isAdmin": true}}'));
console.log({}.isAdmin);   // true: every object is now polluted
```

Defenses: skip `__proto__`, `constructor` and `prototype` keys, validate with a strict schema, use `Map` or `Object.create(null)` for dictionaries, `Object.hasOwn()` for checks, freeze prototypes (`Object.freeze(Object.prototype)`) or start with `node --disable-proto=delete`, and keep libraries patched.

**ReDoS** (regular expression denial of service): a regex with nested or overlapping quantifiers (`/(a+)+$/`) takes exponential time on crafted input and blocks the event loop. Defenses: avoid ambiguous patterns, cap input length, use linear-time engines such as `re2`, and run untrusted patterns in a worker with a timeout. `vm` timeouts are not a reliable protection.

### 47. How do you use Web Streams and stream-based transformation in Node?

Node implements the WHATWG Streams API (`ReadableStream`, `WritableStream`, `TransformStream`, global and in `node:stream/web`). `fetch` returns web streams, so you often convert:

```javascript
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { createWriteStream } from 'node:fs';

const res = await fetch('https://example.com/big.bin');
await pipeline(Readable.fromWeb(res.body), createWriteStream('big.bin'));
```

`Readable.toWeb()` and `Writable.toWeb()` convert in the other direction. Use Web Streams for code shared with browsers, Deno, Bun and edge runtimes, and Node streams where the Node ecosystem (`fs`, `zlib`, `http`) expects them. Async generators are the simplest way to write a custom transform: `Readable.from(asyncGenerator())`, or as a stage in `pipeline`.

### 48. How do you do real-time communication (WebSocket, SSE, HTTP/2)?

- **WebSocket**: bidirectional, over a persistent connection. Node has a global WebSocket client (Node 22). For servers use `ws` or Socket.IO (adds rooms, fallbacks, reconnect). Scaling across instances needs a shared pub/sub (Redis adapter).
- **Server-Sent Events**: one-way server-to-client over plain HTTP using `text/event-stream`. Simple, auto-reconnects, works through most proxies. Send heartbeats, and disable response buffering/compression.
- **HTTP/2**: `node:http2` provides multiplexed streams. Most deployments terminate HTTP/2 at a proxy instead.
- **Long polling** is the fallback.

Handle authentication on connect, apply limits (message size, rate), clean up on `close`, and implement ping/pong to detect dead connections.

### 49. How do you scale and deploy a Node.js application?

- Keep services **stateless**. Put sessions, caches and files in external stores.
- Scale horizontally: one process per container or core, behind a load balancer. Use `cluster` or PM2 on bare VMs.
- Containers: pin an LTS image (`node:24-slim` or the current LTS), `npm ci --omit=dev`, run as the non-root `node` user, set `NODE_ENV=production`, handle `SIGTERM`. Start `node server.js` directly instead of through `npm start` so the signal reaches your process, and consider `docker run --init` (tini) for zombie reaping.
- Health, readiness and startup probes.
- Offload slow or CPU-bound work to queues (BullMQ, SQS) and workers.
- Observability: structured logs, metrics, traces, alerts.
- Use a CDN for static content and caching, and a database with connection limits and read replicas as needed.

### 50. What design patterns are common in Node.js?

- **Observer**: `EventEmitter`.
- **Middleware / chain of responsibility**: Express, Koa, Fastify hooks.
- **Singleton**: module caching means each module instance is created once per process. `export const db = createDb()` behaves as a singleton (careful: the cache is keyed by resolved path, so duplicate package versions create duplicates).
- **Factory**: `createServer()`, `createLogger(opts)`.
- **Dependency injection**: pass dependencies as parameters or constructor arguments, which makes testing easier.
- **Strategy**: swap implementations (for example storage backends) behind a common interface.
- **Repository / service layer**: separate data access from business logic.
- **Streams / pipeline**: compose transformations.
- **Pub/sub and job queues**: decouple producers and consumers.
- **Circuit breaker, retry with backoff, and bulkhead** for resilience around remote calls.

### 51. Can Node.js run TypeScript directly?

In Node 24 (and, I believe, 22.18+) Node strips type annotations at runtime when you run a `.ts` file (`node app.ts`), with no flag. Earlier versions needed `--experimental-strip-types` (22.6+). It only supports **erasable syntax**: no `enum`, `namespace`, parameter properties or JSX. No type checking happens, so keep running `tsc --noEmit` in CI. Imports need the real extension (`import './a.ts'`). Use `tsx` or a build step for the unsupported features, and for older Node versions. Type stripping does not apply to files inside `node_modules`.

To check the feature in your version: `process.features.typescript` (`'strip'` on Node 24.13).

### 52. How does Node.js compare with Deno and Bun?

| | Node.js | Deno | Bun |
| --- | --- | --- | --- |
| Engine | V8 | V8 | JavaScriptCore |
| Security defaults | Open (permission model opt-in) | Permissions required | Open |
| TypeScript | Type stripping (erasable syntax) | Built in | Built in |
| npm compatibility | Native | Good (`npm:` specifiers, `node_modules` support) | High, aims at Node compatibility |
| Maturity and LTS | Longest, widest ecosystem and support | Newer | Newer, fast-moving |

All three implement much of the Web API surface (`fetch`, streams, `URL`), which is why portable code increasingly runs everywhere. Node's strengths are stability, ecosystem, tooling and hosting support. Performance claims depend on the benchmark, so measure your workload.

---

## Summary

Focus on how the event loop and thread pool actually behave, promise and error handling, ESM/CJS interop, streams and backpressure, security basics, and how to scale and shut down a service. Know which built-in features now replace common packages, and always state which Node version a behavior applies to.
