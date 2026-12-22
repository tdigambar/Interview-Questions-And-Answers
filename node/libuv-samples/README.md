# Libuv Samples

Small, runnable examples that show how the Node.js event loop and libuv work. They use only Node.js built-in modules, so there is nothing to install.

Requires Node.js >= 20.11.0 (see the repo `.nvmrc`).

## What is libuv?

libuv is the C library behind Node.js that provides:

- **The event loop**, which runs your callbacks.
- **A thread pool** (default 4 threads) for work that has no non-blocking OS API: most `fs` calls, `dns.lookup`, `crypto.pbkdf2` / `scrypt` / `randomBytes`, and `zlib`.
- **Non-blocking network I/O** (TCP, UDP, pipes) through the OS (epoll, kqueue, IOCP). Sockets do **not** use the thread pool.
- Timers, child processes, signals and file watching.

## Event loop phases

Each loop iteration runs these phases in order:

1. **Timers**: `setTimeout` / `setInterval` callbacks that are due.
2. **Pending callbacks**: some deferred system callbacks (for example certain TCP errors).
3. **Idle, prepare**: internal use only.
4. **Poll**: new I/O events and their callbacks; the loop may wait here.
5. **Check**: `setImmediate` callbacks.
6. **Close callbacks**: for example `socket.on('close')`.

`process.nextTick` and promise microtasks are not phases. They run after the current callback finishes, before the loop moves on. The `nextTick` queue is drained first, then promise microtasks.

## Run the examples

```bash
node index.js --help          # list examples
npm run basic-event-loop      # or: node index.js basic-event-loop
npm run async-io
npm run event-loop-phases
npm run thread-pool
npm run performance
npm test                      # runs all five and fails if any exits non-zero
```

| Script | File | Shows |
|--------|------|-------|
| `basic-event-loop` | `examples/basic-event-loop.js` | sync, `nextTick`, promises, timers, `setImmediate`, and the order inside an I/O callback |
| `async-io` | `examples/async-io-demo.js` | `fs/promises`, a free main thread during I/O, concurrent operations, error handling, cleanup |
| `event-loop-phases` | `examples/event-loop-phases.js` | phase order, the close-callbacks phase, blocking the loop vs yielding with `setImmediate` |
| `thread-pool` | `examples/thread-pool-demo.js` | pool size effect on parallel `pbkdf2`, sync vs async |
| `performance` | `examples/performance-monitoring.js` | timer lag, event loop utilization, memory |

Each example finishes by itself in a few seconds. Timings differ between machines.

### Try a different thread pool size

```bash
# macOS / Linux
UV_THREADPOOL_SIZE=1 npm run thread-pool
UV_THREADPOOL_SIZE=8 npm run thread-pool
```

```powershell
# PowerShell
$env:UV_THREADPOOL_SIZE = 1; npm run thread-pool
Remove-Item Env:UV_THREADPOOL_SIZE
```

The variable must be set before the first thread pool use, which is why it is set outside the script.

## Key concepts

### 1. Execution order

```javascript
setTimeout(() => console.log('timeout'), 0);
setImmediate(() => console.log('immediate'));
Promise.resolve().then(() => console.log('promise'));
process.nextTick(() => console.log('nextTick'));
console.log('sync');
// sync, nextTick, promise, then timeout/immediate
```

- `sync` first, then the `nextTick` queue, then promise microtasks.
- From the main module, the order of `setTimeout(0)` and `setImmediate` is **not guaranteed**. It depends on process performance.
- Inside an I/O callback, `setImmediate` **always** runs before `setTimeout(0)`.

### 2. Microtasks vs macrotasks

- **Microtasks**: `process.nextTick`, `Promise.then`, `queueMicrotask`.
- **Macrotasks** (loop phases): timers, I/O callbacks, `setImmediate`, close callbacks.
- A microtask that keeps scheduling more microtasks starves the loop.

### 3. Thread pool

- Used by: `fs`, `dns.lookup`, `crypto` (`pbkdf2`, `scrypt`, `randomBytes`), `zlib`.
- Not used by: network sockets, timers, or your JavaScript code. A `for` loop in a promise executor still blocks the main thread. Use `worker_threads` for CPU-bound JavaScript.
- Pool size: `UV_THREADPOOL_SIZE` (default 4, maximum 1024).

### 4. Blocking the loop

Any long synchronous work (large `JSON.parse`, `*Sync` APIs, tight loops) delays every timer and request. Split work with `setImmediate`, or move it to a worker thread.

## Interview questions these examples help answer

1. Explain the Node.js event loop and its phases.
2. What is the difference between `setImmediate` and `setTimeout(0)`?
3. Where does `process.nextTick` run, and how is it different from a promise?
4. What does the libuv thread pool do, and what does it not do?
5. Why is `crypto.pbkdf2Sync` bad in a server?
6. How do you measure event loop lag?
7. What happens when you block the event loop?

## Further reading

- [The Node.js Event Loop](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
- [libuv design overview](https://docs.libuv.org/en/v1.x/design.html)
- [perf_hooks: monitorEventLoopDelay](https://nodejs.org/api/perf_hooks.html#perf_hooksmonitoreventloopdelayoptions)
- [worker_threads](https://nodejs.org/api/worker_threads.html)
