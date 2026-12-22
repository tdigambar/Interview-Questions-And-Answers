# Node.js Interview Programs

Practical Node.js coding questions with complete, runnable answers.

- Requires Node.js >= 20.11.0 (see the repo `.nvmrc`).
- Each program is one self-contained file. Save it as `program.js` and run `node program.js`. Only program 13 needs `npm install`.
- Every program was run on Node.js v24.13.1. The output shown comes from that run.
- Programs use CommonJS (`require`). Programs that start servers listen on a random free port and close themselves, so they exit on their own.

## Table of Contents

1. [Promisify a callback API](#1-promisify-a-callback-api)
2. [EventEmitter: on, once, off, error and awaiting an event](#2-eventemitter-on-once-off-error-and-awaiting-an-event)
3. [Stream pipeline: read, transform, gzip, write](#3-stream-pipeline-read-transform-gzip-write)
4. [A simple HTTP server (no framework)](#4-a-simple-http-server-no-framework)
5. [Rate limiter (token bucket)](#5-rate-limiter-token-bucket)
6. [Retry with exponential backoff and jitter](#6-retry-with-exponential-backoff-and-jitter)
7. [Worker threads for CPU-bound work](#7-worker-threads-for-cpu-bound-work)
8. [Read a large file line by line](#8-read-a-large-file-line-by-line)
9. [Graceful shutdown](#9-graceful-shutdown)
10. [Event loop output order](#10-event-loop-output-order)
11. [Run async tasks with a concurrency limit](#11-run-async-tasks-with-a-concurrency-limit)
12. [Implement Promise.all](#12-implement-promiseall)
13. [Real-time chat with Socket.IO (rooms, validation, acknowledgements)](#13-real-time-chat-with-socketio-rooms-validation-acknowledgements)

---

### 1. Promisify a callback API

Convert a Node-style `(err, result)` callback function into a function that returns a Promise.

```javascript
const fs = require('fs');
const { promisify } = require('util');

// What util.promisify does for any (err, result) callback API
function myPromisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn.call(this, ...args, (err, result) => (err ? reject(err) : resolve(result)));
    });
  };
}

// A callback-style function that follows the Node convention: callback last, error first
function addLater(a, b, callback) {
  setTimeout(() => {
    if (typeof a !== 'number' || typeof b !== 'number') {
      return callback(new TypeError('a and b must be numbers'));
    }
    callback(null, a + b);
  }, 10);
}

async function main() {
  const add = myPromisify(addLater);
  console.log('2 + 3 =', await add(2, 3));

  try {
    await add('x', 1);
  } catch (err) {
    console.log('rejected:', err.message);
  }

  // The built-in version works the same way
  const readFile = promisify(fs.readFile);
  const source = await readFile(__filename, 'utf8');
  console.log('first line:', source.split('\n')[0]);
}

main();
```

Output:

```text
2 + 3 = 5
rejected: a and b must be numbers
first line: const fs = require('fs');
```

Key points:

- The Node convention is "callback last, error first". `util.promisify` relies on it.
- Always reject with an `Error` object, never a string.
- For modern code prefer the built-in promise APIs (`fs/promises`, `timers/promises`, `stream/promises`) over promisifying.

---

### 2. EventEmitter: on, once, off, error and awaiting an event

Build a service that emits events, and show listener management.

```javascript
const { EventEmitter, once } = require('events');

class OrderService extends EventEmitter {
  create(id, amount) {
    if (amount <= 0) {
      // An 'error' event with no listener throws, so always attach one
      this.emit('error', new RangeError(`Invalid amount for order ${id}`));
      return;
    }
    this.emit('created', { id, amount });
  }
}

const orders = new OrderService();

// on: runs every time
orders.on('created', (order) => console.log('audit log:', order.id));

// once: runs only for the first event
orders.once('created', (order) => console.log('first order ever:', order.id));

// Named handler so it can be removed later
const sendEmail = (order) => console.log('email sent for', order.id);
orders.on('created', sendEmail);

orders.on('error', (err) => console.log('error event:', err.message));

orders.create(1, 50);
orders.create(2, 75);
orders.off('created', sendEmail);
orders.create(3, 20);
orders.create(4, -5);

console.log('listeners on "created":', orders.listenerCount('created'));

// Promise form: wait for the next event (rejects if 'error' is emitted first)
(async () => {
  setTimeout(() => orders.create(5, 10), 10);
  const [order] = await once(orders, 'created');
  console.log('awaited order:', order.id);
})();
```

Output:

```text
audit log: 1
first order ever: 1
email sent for 1
audit log: 2
email sent for 2
audit log: 3
error event: Invalid amount for order 4
listeners on "created": 1
audit log: 5
awaited order: 5
```

Key points:

- `once` removes the listener after the first call; `off` removes a named listener.
- Emitting `error` with no listener throws and can crash the process.
- `events.once(emitter, name)` returns a Promise for the next event, and rejects if `error` is emitted first.
- Listeners run synchronously, in the order they were added.

---

### 3. Stream pipeline: read, transform, gzip, write

Process a file without loading it into memory.

```javascript
const fs = require('fs');
const fsp = require('fs/promises');
const os = require('os');
const path = require('path');
const zlib = require('zlib');
const { Transform } = require('stream');
const { pipeline } = require('stream/promises');

// A Transform stream: receives chunks, pushes changed chunks
const upperCase = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  },
});

async function main() {
  const dir = await fsp.mkdtemp(path.join(os.tmpdir(), 'pipeline-'));
  const input = path.join(dir, 'input.txt');
  const output = path.join(dir, 'output.txt.gz');

  try {
    await fsp.writeFile(input, 'hello streams\n'.repeat(10000));

    // pipeline connects the streams, applies backpressure, and destroys
    // every stream if any one of them fails (plain .pipe() does not)
    await pipeline(
      fs.createReadStream(input),
      upperCase,
      zlib.createGzip(),
      fs.createWriteStream(output)
    );

    const restored = zlib.gunzipSync(await fsp.readFile(output)).toString();
    console.log('starts with:', JSON.stringify(restored.slice(0, 14)));
    console.log('round trip ok:', restored === 'HELLO STREAMS\n'.repeat(10000));
    console.log('compressed smaller:', (await fsp.stat(output)).size < (await fsp.stat(input)).size);
  } finally {
    await fsp.rm(dir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error('pipeline failed:', err);
  process.exitCode = 1;
});
```

Output:

```text
starts with: "HELLO STREAMS\n"
round trip ok: true
compressed smaller: true
```

Key points:

- `stream/promises.pipeline` handles backpressure and destroys all streams when one fails; `.pipe()` does not.
- A `Transform` stream receives chunks and pushes changed chunks.
- Memory use stays constant for any file size.

---

### 4. A simple HTTP server (no framework)

Routing, JSON responses, a request body size limit and error handling with the built-in `http` module.

```javascript
const http = require('http');

const MAX_BODY_BYTES = 1024 * 1024; // 1 MB

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

async function readJsonBody(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      const err = new Error('Payload too large');
      err.status = 413;
      throw err;
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString() || '{}');
  } catch {
    const err = new Error('Invalid JSON');
    err.status = 400;
    throw err;
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, `http://${req.headers.host}`);

    if (req.method === 'GET' && pathname === '/health') {
      return sendJson(res, 200, { status: 'ok' });
    }
    if (req.method === 'POST' && pathname === '/echo') {
      return sendJson(res, 200, { received: await readJsonBody(req) });
    }
    sendJson(res, 404, { error: 'Not found' });
  } catch (err) {
    sendJson(res, err.status || 500, { error: err.status ? err.message : 'Internal Server Error' });
  }
});

server.listen(0, '127.0.0.1', async () => {
  const base = `http://127.0.0.1:${server.address().port}`;

  // Built-in fetch (Node 18+) is used here as the client
  console.log('GET /health  ->', await (await fetch(`${base}/health`)).json());

  const echo = await fetch(`${base}/echo`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Ada' }),
  });
  console.log('POST /echo   ->', echo.status, await echo.json());

  const bad = await fetch(`${base}/echo`, { method: 'POST', body: '{oops' });
  console.log('bad JSON     ->', bad.status, await bad.json());

  const missing = await fetch(`${base}/nope`);
  console.log('GET /nope    ->', missing.status);

  server.close();
});
```

Output:

```text
GET /health  -> { status: 'ok' }
POST /echo   -> 200 { received: { name: 'Ada' } }
bad JSON     -> 400 { error: 'Invalid JSON' }
GET /nope    -> 404
```

Key points:

- Read the body with `for await (const chunk of req)` and enforce a size limit.
- Send `Content-Length` and a proper `Content-Type`.
- Never leak internal error messages: unknown errors become a generic 500.
- Listening on port `0` picks a free port, which keeps tests from clashing.

---

### 5. Rate limiter (token bucket)

Limit how often each client can call an API, while allowing short bursts.

```javascript
// Token bucket: allows bursts up to `capacity`, refills `refillPerSecond` tokens per second.
class TokenBucket {
  constructor({ capacity, refillPerSecond, now = () => Date.now() }) {
    this.capacity = capacity;
    this.refillPerSecond = refillPerSecond;
    this.now = now; // injectable clock makes the class easy to test
    this.tokens = capacity;
    this.last = now();
  }

  tryRemove(count = 1) {
    const current = this.now();
    const elapsedSeconds = (current - this.last) / 1000;
    this.tokens = Math.min(this.capacity, this.tokens + elapsedSeconds * this.refillPerSecond);
    this.last = current;

    if (this.tokens >= count) {
      this.tokens -= count;
      return true;
    }
    return false;
  }
}

// One bucket per client key (for example IP address or API key).
// In production, evict idle keys, and use Redis if you run more than one process.
class RateLimiter {
  constructor(options) {
    this.options = options;
    this.buckets = new Map();
  }

  allow(key) {
    if (!this.buckets.has(key)) this.buckets.set(key, new TokenBucket(this.options));
    return this.buckets.get(key).tryRemove();
  }
}

// Express/connect style middleware
function rateLimit(limiter) {
  return (req, res, next) => {
    if (limiter.allow(req.ip)) return next();
    res.statusCode = 429;
    res.setHeader('Retry-After', '1');
    res.end('Too Many Requests');
  };
}

// --- Demo with a fake clock ---
let time = 0;
const limiter = new RateLimiter({ capacity: 3, refillPerSecond: 1, now: () => time });

const attempt = (key) => (limiter.allow(key) ? 'allowed' : 'blocked');
console.log('t=0s   :', [1, 2, 3, 4].map(() => attempt('a')).join(', '));
console.log('other  :', attempt('b'));
time = 1000;
console.log('t=1s   :', [1, 2].map(() => attempt('a')).join(', '));
time = 10000;
console.log('t=10s  :', [1, 2, 3, 4].map(() => attempt('a')).join(', '));
console.log('middleware factory is a function:', typeof rateLimit(limiter) === 'function');
```

Output:

```text
t=0s   : allowed, allowed, allowed, blocked
other  : allowed
t=1s   : allowed, blocked
t=10s  : allowed, allowed, allowed, blocked
middleware factory is a function: true
```

Key points:

- Token bucket: capacity = max burst, refill rate = sustained rate.
- Injecting the clock (`now`) makes time-based code testable.
- This is in memory, so it is per process. Use Redis (atomic Lua script or `INCR` with `EXPIRE`) when you run several instances.
- Return `429` with a `Retry-After` header.
- Other algorithms: fixed window (simple, allows bursts at window edges), sliding window log (exact, more memory), leaky bucket (smooth output).

---

### 6. Retry with exponential backoff and jitter

Retry a flaky async operation without hammering the failing service.

```javascript
const { setTimeout: sleep } = require('timers/promises');

/**
 * Retry an async function with exponential backoff and "full jitter".
 * delay = random(0, min(maxDelayMs, baseDelayMs * 2 ** attempt))
 * Jitter stops many clients from retrying at the same moment.
 */
async function retry(fn, {
  retries = 3,
  baseDelayMs = 100,
  maxDelayMs = 2000,
  shouldRetry = () => true,
  signal,
} = {}) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      if (attempt >= retries || !shouldRetry(err)) throw err;
      const delay = Math.random() * Math.min(maxDelayMs, baseDelayMs * 2 ** attempt);
      await sleep(delay, undefined, { signal }); // rejects with AbortError if cancelled
    }
  }
}

// --- Demo: fails twice, succeeds on the third call ---
async function flaky(attempt) {
  console.log('call', attempt + 1);
  if (attempt < 2) {
    const err = new Error('temporary failure');
    err.code = 'ETEMP';
    throw err;
  }
  return 'success';
}

async function main() {
  console.log('result:', await retry(flaky, { baseDelayMs: 10 }));

  // Do not retry errors that can never succeed (for example HTTP 400)
  await retry(async () => { throw new Error('bad request'); }, {
    baseDelayMs: 10,
    shouldRetry: (err) => err.message !== 'bad request',
  }).catch((err) => console.log('gave up immediately:', err.message));

  // Gives up after `retries` retries and rethrows the last error
  let calls = 0;
  await retry(async () => { calls++; throw new Error('always fails'); }, { retries: 2, baseDelayMs: 5 })
    .catch((err) => console.log(`gave up after ${calls} calls:`, err.message));
}

main();
```

Output:

```text
call 1
call 2
call 3
result: success
gave up immediately: bad request
gave up after 3 calls: always fails
```

Key points:

- Delay doubles on each attempt, capped by `maxDelayMs`.
- Jitter (random delay) stops many clients from retrying together.
- Retry only errors that can succeed later (timeouts, 503), not validation errors (400).
- Retries need idempotent operations, or an idempotency key.
- Pass an `AbortSignal` so callers can cancel the wait.

---

### 7. Worker threads for CPU-bound work

Run CPU-heavy code in parallel without blocking the event loop.

```javascript
const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

function fib(n) {
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
}

if (isMainThread) {
  // Main thread: start one worker per job so the event loop is never blocked
  const runWorker = (n) =>
    new Promise((resolve, reject) => {
      const worker = new Worker(__filename, { workerData: n });
      worker.once('message', resolve);
      worker.once('error', reject);
      worker.once('exit', (code) => {
        if (code !== 0) reject(new Error(`Worker stopped with exit code ${code}`));
      });
    });

  const timer = setInterval(() => {}, 10); // proves the main thread stays responsive
  Promise.all([30, 32, 34].map(runWorker))
    .then((results) => console.log('fib(30), fib(32), fib(34) =', results.join(', ')))
    .catch((err) => {
      console.error(err);
      process.exitCode = 1;
    })
    .finally(() => clearInterval(timer));
} else {
  // Worker thread: runs in its own V8 isolate with its own event loop
  parentPort.postMessage(fib(workerData));
}
```

Output:

```text
fib(30), fib(32), fib(34) = 832040, 2178309, 5702887
```

Key points:

- Workers have their own V8 isolate and event loop; data is copied with `postMessage` (or shared with `SharedArrayBuffer`).
- Use workers for CPU-bound JavaScript. I/O-bound work does not need them.
- Creating a worker is expensive; use a pool (for example `piscina`) for many small jobs.
- `child_process` / `cluster` use separate processes; `worker_threads` uses threads in one process.

---

### 8. Read a large file line by line

Process a file that is too big to load into memory.

```javascript
const fs = require('fs');
const fsp = require('fs/promises');
const os = require('os');
const path = require('path');
const readline = require('readline');

// Reads a file one line at a time. Memory use stays flat however large the file is,
// unlike fs.readFile, which loads the whole file into memory.
async function* readLines(file) {
  const rl = readline.createInterface({
    input: fs.createReadStream(file, { encoding: 'utf8' }),
    crlfDelay: Infinity, // treat \r\n as a single line break
  });
  try {
    for await (const line of rl) yield line;
  } finally {
    rl.close();
  }
}

async function main() {
  const dir = await fsp.mkdtemp(path.join(os.tmpdir(), 'lines-'));
  const file = path.join(dir, 'numbers.txt');

  try {
    // Create a test file with 100,000 lines
    const out = fs.createWriteStream(file);
    for (let i = 1; i <= 100000; i++) {
      if (!out.write(`${i}\n`)) await new Promise((resolve) => out.once('drain', resolve));
    }
    await new Promise((resolve, reject) => out.end((err) => (err ? reject(err) : resolve())));

    let count = 0;
    let sum = 0;
    for await (const line of readLines(file)) {
      count++;
      sum += Number(line);
    }
    console.log('lines:', count);
    console.log('sum:', sum);
  } finally {
    await fsp.rm(dir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
```

Output:

```text
lines: 100000
sum: 5000050000
```

Key points:

- `readline` with `for await` gives one line at a time and respects backpressure.
- `crlfDelay: Infinity` makes `\r\n` count as one line break.
- The writer checks the return value of `write()` and waits for `drain`.

---

### 9. Graceful shutdown

Stop an HTTP server without dropping in-flight requests when the platform sends `SIGTERM`.

```javascript
const http = require('http');

const server = http.createServer((req, res) => {
  setTimeout(() => res.end('done\n'), 200); // a slow in-flight request
});

let shuttingDown = false;

function shutdown(signal) {
  if (shuttingDown) return; // ignore repeated signals
  shuttingDown = true;
  console.log(`${signal} received: no new connections, finishing in-flight requests`);

  // 1. Stop accepting new connections; the callback runs when all connections have ended
  server.close(async (err) => {
    // 2. Close other resources here (database pool, queue consumers, ...)
    console.log('server closed', err ? `with error: ${err.message}` : 'cleanly');
    process.exitCode = err ? 1 : 0;
  });

  // 3. Drop idle keep-alive connections so close() is not held open by them
  server.closeIdleConnections();

  // 4. Safety net: force-close whatever is still open after 5 seconds.
  // unref() lets the process exit earlier if everything finished.
  setTimeout(() => {
    console.log('forcing remaining connections closed');
    server.closeAllConnections();
  }, 5000).unref();
}

process.on('SIGTERM', () => shutdown('SIGTERM')); // sent by Docker, Kubernetes, systemd
process.on('SIGINT', () => shutdown('SIGINT')); // Ctrl+C

server.listen(0, '127.0.0.1', async () => {
  const url = `http://127.0.0.1:${server.address().port}`;
  const inFlight = fetch(url).then((r) => r.text());

  // Simulate the platform sending SIGTERM while the request is still running.
  // (process.emit works on every OS; process.kill(pid, 'SIGTERM') would
  // terminate the process on Windows without running the handler.)
  setTimeout(() => process.emit('SIGTERM'), 50);

  console.log('in-flight request finished with:', JSON.stringify(await inFlight));
});
```

Output:

```text
SIGTERM received: no new connections, finishing in-flight requests
in-flight request finished with: "done\n"
server closed cleanly
```

Key points:

- `server.close()` stops new connections and waits for existing ones.
- `closeIdleConnections()` (Node 18.2+) ends idle keep-alive sockets that would block `close()`.
- Set a timeout as a safety net, and `unref()` it so it does not keep the process alive.
- Set `process.exitCode` and let the loop drain instead of calling `process.exit()` right away.
- Windows: `process.kill(pid, "SIGTERM")` terminates the process without running handlers, which is why the demo uses `process.emit`.

---

### 10. Event loop output order

Predict the output. This is one of the most common Node.js interview questions.

```javascript
const fs = require('fs');

console.log('1. sync');

// From the main module, the order of these two (6 and 7) can vary between runs
setTimeout(() => console.log('6. setTimeout 0'), 0);
setImmediate(() => console.log('7. setImmediate'));
Promise.resolve().then(() => console.log('4. promise'));
process.nextTick(() => console.log('3. nextTick'));
queueMicrotask(() => console.log('5. queueMicrotask'));

console.log('2. sync');

// Inside an I/O callback, setImmediate always runs before setTimeout 0
setTimeout(() => {
  fs.readFile(__filename, () => {
    setTimeout(() => console.log('9. timeout (inside I/O callback)'), 0);
    setImmediate(() => console.log('8. immediate (inside I/O callback)'));
  });
}, 50);
```

Output (lines 6 and 7 can swap):

```text
1. sync
2. sync
3. nextTick
4. promise
5. queueMicrotask
7. setImmediate
6. setTimeout 0
8. immediate (inside I/O callback)
9. timeout (inside I/O callback)
```

Key points:

- Order: synchronous code, `process.nextTick`, promise microtasks (`queueMicrotask` shares the queue), then loop phases.
- `setTimeout(0)` vs `setImmediate` from the main module can vary between runs.
- Inside an I/O callback, `setImmediate` always runs first.

---

### 11. Run async tasks with a concurrency limit

Process many items, but only N at a time (for example 1000 API calls, 5 at once).

```javascript
// Run `worker(item)` for every item, with at most `limit` running at the same time.
// Results keep the order of the input array.
async function mapLimit(items, limit, worker) {
  const results = new Array(items.length);
  let next = 0;

  async function runner() {
    while (next < items.length) {
      const index = next++; // safe: JavaScript is single threaded between awaits
      results[index] = await worker(items[index], index);
    }
  }

  const runners = Array.from({ length: Math.min(limit, items.length) }, runner);
  await Promise.all(runners); // rejects on the first error
  return results;
}

// --- Demo ---
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  let running = 0;
  let maxRunning = 0;

  const results = await mapLimit([5, 4, 3, 2, 1], 2, async (n) => {
    running++;
    maxRunning = Math.max(maxRunning, running);
    await sleep(n * 10);
    running--;
    return n * 2;
  });

  console.log('results (input order):', results);
  console.log('max concurrent tasks:', maxRunning);
}

main();
```

Output:

```text
results (input order): [ 10, 8, 6, 4, 2 ]
max concurrent tasks: 2
```

Key points:

- `Promise.all(items.map(fn))` starts everything at once and can overload a server.
- Each runner pulls the next index, so a slow task does not hold up the others.
- Results are written by index, so the output order matches the input order.
- Libraries: `p-limit`, `p-map`.

---

### 12. Implement Promise.all

Write your own `Promise.all`.

```javascript
// Promise.all: resolves with all values in input order, rejects on the first rejection
function promiseAll(iterable) {
  return new Promise((resolve, reject) => {
    const items = Array.from(iterable);
    const results = new Array(items.length);
    let remaining = items.length;

    if (remaining === 0) return resolve(results);

    items.forEach((item, index) => {
      Promise.resolve(item).then((value) => {
        results[index] = value; // by index, not push, to keep the order
        if (--remaining === 0) resolve(results);
      }, reject);
    });
  });
}

const delay = (value, ms) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

async function main() {
  console.log(await promiseAll([delay('a', 30), 'b', delay('c', 10)]));
  console.log(await promiseAll([]));

  try {
    await promiseAll([delay('slow', 30), Promise.reject(new Error('boom'))]);
  } catch (err) {
    console.log('rejected with:', err.message);
  }

  // For comparison: allSettled never rejects
  const settled = await Promise.allSettled([Promise.resolve(1), Promise.reject(new Error('x'))]);
  console.log(settled.map((r) => r.status));
}

main();
```

Output:

```text
[ 'a', 'b', 'c' ]
[]
rejected with: boom
[ 'fulfilled', 'rejected' ]
```

Key points:

- Wrap each item in `Promise.resolve` so plain values work.
- Store results by index, not with `push`, because promises finish in any order.
- An empty input resolves immediately.
- `Promise.allSettled` never rejects; `Promise.race` settles with the first result; `Promise.any` resolves with the first fulfillment.

---

### 13. Real-time chat with Socket.IO (rooms, validation, acknowledgements)

A WebSocket-based chat server with rooms and a test client. Install with `npm install socket.io socket.io-client`.

```javascript
// npm install socket.io socket.io-client
const http = require('http');
const { Server } = require('socket.io');
const { io: connect } = require('socket.io-client');

// ----- Server -----
const httpServer = http.createServer();
const io = new Server(httpServer, {
  cors: { origin: 'http://localhost:5173', methods: ['GET', 'POST'] }, // your React app
});

io.on('connection', (socket) => {
  socket.on('joinRoom', (roomId) => {
    if (typeof roomId !== 'string' || roomId.length > 50) return; // validate client input
    socket.join(roomId);
    socket.to(roomId).emit('userJoined', socket.id); // everyone in the room except the sender
  });

  socket.on('sendMessage', ({ roomId, text } = {}, ack) => {
    if (typeof text !== 'string' || text.length === 0 || text.length > 500) {
      return ack?.({ ok: false, error: 'Invalid message' });
    }
    // Only members of a room may post to it
    if (!socket.rooms.has(roomId)) return ack?.({ ok: false, error: 'Join the room first' });
    io.to(roomId).emit('receiveMessage', { from: socket.id, text }); // includes the sender
    ack?.({ ok: true });
  });
});

// ----- Client (normally this lives in the React app) -----
httpServer.listen(0, '127.0.0.1', async () => {
  const url = `http://127.0.0.1:${httpServer.address().port}`;
  const alice = connect(url);
  const bob = connect(url);
  await Promise.all([alice, bob].map((s) => new Promise((resolve) => s.on('connect', resolve))));

  alice.emit('joinRoom', 'general');
  alice.on('userJoined', () => console.log('alice saw: someone joined general'));
  await new Promise((resolve) => setTimeout(resolve, 50));
  bob.emit('joinRoom', 'general');

  bob.on('receiveMessage', (msg) => {
    console.log('bob received:', msg.text);
    alice.disconnect();
    bob.disconnect();
    io.close();
  });

  await new Promise((resolve) => setTimeout(resolve, 100));
  console.log('ack for outsider post:', await bob.emitWithAck('sendMessage', { roomId: 'other', text: 'hi' }));
  console.log('ack for valid post:', await alice.emitWithAck('sendMessage', { roomId: 'general', text: 'hello room' }));
});
```

Output:

```text
alice saw: someone joined general
ack for outsider post: { ok: false, error: 'Join the room first' }
ack for valid post: { ok: true }
bob received: hello room
```

Key points:

- `socket.to(room)` sends to everyone in the room except the sender; `io.to(room)` includes the sender.
- Validate every payload from the client and check room membership before broadcasting.
- Acknowledgement callbacks (`emitWithAck`) give request/response semantics.
- Set an explicit CORS origin. To authenticate, check a token in `io.use((socket, next) => ...)` using `socket.handshake.auth.token`.
- To scale to several servers, add `@socket.io/redis-adapter`.
- Use `socket.io` for auto-reconnect and fallbacks. Use the plain `ws` package when you only need raw WebSockets.
- In the browser: `import { io } from "socket.io-client"; const socket = io("http://localhost:4000");`.

---

## Quick Reference: Common Follow-up Questions

| Question | Short answer |
|----------|--------------|
| `process.nextTick` vs `Promise.then` | The `nextTick` queue is drained first, then promise microtasks. Both run before the next event loop phase. |
| `setImmediate` vs `setTimeout(0)` | `setImmediate` runs in the check phase. From the main module the order varies; inside an I/O callback `setImmediate` is first. |
| Why is `fs.readFileSync` bad in a server? | It blocks the event loop, so every other request waits. Use it only at startup. |
| How do you use all CPU cores? | `cluster` or several processes behind a load balancer for request handling; `worker_threads` for CPU-bound jobs. |
| What happens on an unhandled promise rejection? | Since Node 15 the process crashes with exit code 1 unless there is an `unhandledRejection` handler. |
| `require` vs `import` | `require` is CommonJS (sync, dynamic). `import` is ES modules (static, async loading); enable with `"type": "module"` or the `.mjs` extension. |
