# Asynchronous JavaScript Interview Questions and Answers

Callbacks, promises, `async`/`await`, the event loop and microtasks, generators and async iterators, cancellation with `AbortController`, and handling rejected promises.

**Related:** [Core language](README.md) | [Browser APIs](browser-apis.md) | [Programming problems](programs.md)

## Table of Contents

- [Callbacks, Promises and async/await](#callbacks-promises-and-asyncawait)
  - [1. What is the difference between synchronous and asynchronous JavaScript?](#1-what-is-the-difference-between-synchronous-and-asynchronous-javascript)
  - [2. What is Callback Hell?](#2-what-is-callback-hell)
  - [3. What are promises and async/await in JavaScript?](#3-what-are-promises-and-asyncawait-in-javascript)
  - [4. How do you cancel or time out async work with `AbortController`?](#4-how-do-you-cancel-or-time-out-async-work-with-abortcontroller)
  - [5. What are handled and unhandled exceptions in promises?](#5-what-are-handled-and-unhandled-exceptions-in-promises)
- [Event Loop and Microtasks](#event-loop-and-microtasks)
  - [6. What is the event loop in JavaScript?](#6-what-is-the-event-loop-in-javascript)
- [Generators and Async Iterators](#generators-and-async-iterators)
  - [7. What are generators in JavaScript?](#7-what-are-generators-in-javascript)
  - [8. What are async iterators and async generators, and how do they differ from regular generators?](#8-what-are-async-iterators-and-async-generators-and-how-do-they-differ-from-regular-generators)
- [Newer Promise APIs](#newer-promise-apis)
  - [9. What do `Promise.try()` and `Promise.withResolvers()` solve?](#9-what-do-promisetry-and-promisewithresolvers-solve)

## Callbacks, Promises and async/await

### 1. What is the difference between synchronous and asynchronous JavaScript?

**Synchronous**: Code executes line by line, blocking until each operation completes.

**Asynchronous**: Code can execute multiple operations concurrently without blocking.

```javascript
// Synchronous example
console.log("1");
console.log("2");
console.log("3");
// Output: 1, 2, 3

// Asynchronous example
console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3");
// Output: 1, 3, 2

// Asynchronous with promises
async function asyncExample() {
    console.log("Start");
    
    const result1 = await fetch('/api/data1');
    const result2 = await fetch('/api/data2');
    
    console.log("Both requests completed");
}
```

### 2. What is Callback Hell?

**Callback Hell** (also called "Pyramid of Doom") occurs when multiple nested callbacks create deeply indented, hard-to-read code. This happens when asynchronous operations depend on each other.

**Problem Example:**
```javascript
// ❌ Callback Hell - Hard to read and maintain
getUser(userId, function(user) {
  getUserPosts(user.id, function(posts) {
    getPostComments(posts[0].id, function(comments) {
      getUserProfile(comments[0].authorId, function(profile) {
        updateProfile(profile.id, { lastActive: new Date() }, function(result) {
          console.log('Done!', result);
          // This is 5 levels deep!
        });
      });
    });
  });
});
```

**Problems with Callback Hell:**
- ❌ Hard to read and understand
- ❌ Difficult to debug
- ❌ Error handling is complex
- ❌ Easy to make mistakes
- ❌ Creates horizontal and vertical scrolling

**Solutions:**

**1. Using Promises:**
```javascript
// ✅ Using Promises - Flatter and cleaner
getUser(userId)
  .then(user => getUserPosts(user.id))
  .then(posts => getPostComments(posts[0].id))
  .then(comments => getUserProfile(comments[0].authorId))
  .then(profile => updateProfile(profile.id, { lastActive: new Date() }))
  .then(result => console.log('Done!', result))
  .catch(error => console.error('Error:', error));
```

**2. Using Async/Await (Best):**
```javascript
// ✅ Using async/await - Most readable
async function updateUserActivity(userId) {
  try {
    const user = await getUser(userId);
    const posts = await getUserPosts(user.id);
    const comments = await getPostComments(posts[0].id);
    const profile = await getUserProfile(comments[0].authorId);
    const result = await updateProfile(profile.id, { lastActive: new Date() });
    console.log('Done!', result);
  } catch (error) {
    console.error('Error:', error);
  }
}
```

**3. Named Functions (Partial Solution):**
```javascript
// ✅ Better than nested callbacks
function handleProfile(profile) {
  updateProfile(profile.id, { lastActive: new Date() }, handleResult);
}

function handleComments(comments) {
  getUserProfile(comments[0].authorId, handleProfile);
}

function handlePosts(posts) {
  getPostComments(posts[0].id, handleComments);
}

function handleUser(user) {
  getUserPosts(user.id, handlePosts);
}

getUser(userId, handleUser);
```

**Key Takeaways:**
- **Callback Hell** = Deeply nested callbacks that are hard to read
- **Solution**: Use Promises or async/await for cleaner code
- Modern JavaScript favors async/await for best readability

### 3. What are promises and async/await in JavaScript?

**Promise** is an object representing the eventual completion or failure of an asynchronous operation.

**Promise States:**
1. **Pending** - Initial state
2. **Fulfilled** - Operation completed successfully
3. **Rejected** - Operation failed

---

#### Creating a Promise

```javascript
const myPromise = new Promise((resolve, reject) => {
    const success = true;
    
    if (success) {
        resolve("Operation successful"); // Fulfilled
    } else {
        reject("Operation failed"); // Rejected
    }
});
```

---

#### Using Promises - `.then()` / `.catch()`

```javascript
// Chaining promises
fetch('https://api.example.com/users')
    .then(response => response.json())
    .then(data => {
        console.log('Users:', data);
        return fetch(`https://api.example.com/posts`);
    })
    .then(response => response.json())
    .then(posts => console.log('Posts:', posts))
    .catch(error => console.error('Error:', error))
    .finally(() => console.log('Request completed'));
```

---

#### Async/Await (Modern Approach)

**Async/await** makes asynchronous code look and behave like synchronous code.

```javascript
// Async function returns a promise
async function fetchUserData() {
    try {
        const response = await fetch('https://api.example.com/users');
        const data = await response.json();
        console.log('Users:', data);
        return data;
    } catch (error) {
        console.error('Error:', error);
    }
}

// Usage
fetchUserData();
```

---

#### Promise Methods

**1. `Promise.all()` - Wait for all to complete**
```javascript
const promises = [
    fetch('/api/users'),
    fetch('/api/posts'),
    fetch('/api/comments')
];

Promise.all(promises)
    .then(responses => Promise.all(responses.map(r => r.json())))
    .then(data => console.log(data))
    .catch(error => console.error('One failed:', error));

// ⚠️ If ANY promise rejects, entire Promise.all rejects
```

**2. `Promise.allSettled()` - Wait for all, get all results**
```javascript
Promise.allSettled(promises)
    .then(results => {
        results.forEach(result => {
            if (result.status === 'fulfilled') {
                console.log('Success:', result.value);
            } else {
                console.log('Failed:', result.reason);
            }
        });
    });

// ✅ Always resolves, never rejects
```

**3. `Promise.race()` - First to complete wins**
```javascript
Promise.race([
    fetch('/api/fast'),
    fetch('/api/slow')
])
    .then(response => console.log('First response:', response));

// Returns first promise to resolve/reject
```

**4. `Promise.any()` - First to succeed wins**
```javascript
Promise.any([
    fetch('/api/server1'),
    fetch('/api/server2'),
    fetch('/api/server3')
])
    .then(response => console.log('First success:', response))
    .catch(error => console.error('All failed:', error));

// Returns first fulfilled promise, ignores rejections
```

---

#### Comparison: Promises vs Async/Await

```javascript
// Using Promises (.then)
function getUserPosts() {
    return fetch('/api/user/1')
        .then(response => response.json())
        .then(user => fetch(`/api/users/${user.id}/posts`))
        .then(response => response.json())
        .then(posts => console.log(posts))
        .catch(error => console.error(error));
}

// Using Async/Await (cleaner)
async function getUserPosts() {
    try {
        const userResponse = await fetch('/api/user/1');
        const user = await userResponse.json();
        
        const postsResponse = await fetch(`/api/users/${user.id}/posts`);
        const posts = await postsResponse.json();
        
        console.log(posts);
    } catch (error) {
        console.error(error);
    }
}
```

---

#### Real-World Example: Parallel Requests

```javascript
// ❌ Sequential (slow) - 6 seconds total
async function fetchSequential() {
    const user = await fetch('/api/user'); // 2s
    const posts = await fetch('/api/posts'); // 2s
    const comments = await fetch('/api/comments'); // 2s
}

// ✅ Parallel (fast) - 2 seconds total
async function fetchParallel() {
    const [user, posts, comments] = await Promise.all([
        fetch('/api/user'),
        fetch('/api/posts'),
        fetch('/api/comments')
    ]);
}
```

---

#### Key Differences

| Feature | Promises | Async/Await |
|---------|----------|-------------|
| **Syntax** | `.then()` chains | `await` keyword |
| **Readability** | Can be complex | Cleaner, linear |
| **Error handling** | `.catch()` | `try-catch` |
| **Debugging** | Harder | Easier |
| **Return value** | Promise | Promise (implicit) |

---

#### Important Notes

**1. `await` only works inside `async` functions**
```javascript
// ❌ Error
function getData() {
    const data = await fetch('/api'); // SyntaxError
}

// ✅ Correct
async function getData() {
    const data = await fetch('/api');
}
```

**2. Async functions always return a promise**
```javascript
async function getValue() {
    return 42; // Automatically wrapped in Promise.resolve(42)
}

getValue().then(value => console.log(value)); // 42
```

**3. Multiple awaits run sequentially**
```javascript
// Sequential (3 seconds)
const a = await task1(); // 1s
const b = await task2(); // 1s
const c = await task3(); // 1s

// Parallel (1 second)
const [a, b, c] = await Promise.all([task1(), task2(), task3()]);
```

**4. `fetch` does not reject on HTTP errors**
```javascript
// fetch only rejects on network failure. A 404 or 500 response is still a "successful" fetch.
const res = await fetch('/api/data');
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();
```

**5. `await` in loops and `forEach`**
```javascript
// ❌ forEach ignores the returned promises. The loop finishes before the work does
items.forEach(async (item) => { await save(item); });

// ✅ Sequential
for (const item of items) await save(item);

// ✅ Parallel
await Promise.all(items.map((item) => save(item)));
```

**6. Cancelling requests**
Pass an `AbortSignal` to `fetch` to cancel it or to add a timeout. See [how to cancel or time out async work with `AbortController`](#4-how-do-you-cancel-or-time-out-async-work-with-abortcontroller).

**7. Order of execution (microtasks)**
`.then()` callbacks and code after `await` run as microtasks. They run after the current synchronous code and before the next timer (see [the event loop question](#6-what-is-the-event-loop-in-javascript)).

**Key Takeaways:**
- **Promises** - Handle async operations with `.then()/.catch()`
- **Async/Await** - Syntactic sugar making promises easier to read
- **Use `Promise.all()`** for parallel operations
- **Use `try-catch`** with async/await for error handling

### 4. How do you cancel or time out async work with `AbortController`?

An `AbortController` creates an `AbortSignal` that you pass to an operation that supports cancellation, such as `fetch`. Calling `controller.abort()` makes the pending operation reject with an `AbortError`. Use it for timeouts, for cancelling a request when the user navigates away, and for ignoring stale responses.

```javascript
const controller = new AbortController();
const timer = setTimeout(() => controller.abort(), 5000);

try {
    const res = await fetch('/api/slow', { signal: controller.signal });
    console.log(await res.json());
} catch (err) {
    if (err.name === 'AbortError') console.log('Request cancelled');
} finally {
    clearTimeout(timer);
}

// Shorthand: fetch(url, { signal: AbortSignal.timeout(5000) })
```

`AbortError` is a normal outcome of cancelling, so check `err.name` and do not report it as a failure. See [promises and async/await](#3-what-are-promises-and-asyncawait-in-javascript) for the basics and [programs.md: Sleep and Timeout Wrapper](programs.md#71-sleep-and-timeout-wrapper) for a timeout helper that works with any promise.

### 5. What are handled and unhandled exceptions in promises?

**Handled Exceptions**: Errors caught using `.catch()` or `try-catch` blocks.

**Unhandled Exceptions**: Promise rejections not caught, causing potential crashes.

---

#### 1. Handled Promise Exceptions

**Using `.catch()`**
```javascript
// ✅ HANDLED
fetch("/api/data")
    .then(response => response.json())
    .catch(error => console.error("Error:", error.message));
```

**Using `async/await` with `try-catch`**
```javascript
// ✅ HANDLED
async function getData() {
    try {
        const data = await fetch("/api/data");
        return data;
    } catch (error) {
        console.error("Error:", error);
        return null;
    }
}
```

**Using `Promise.allSettled()`**
```javascript
// ✅ HANDLED - All promises complete regardless of failures
const results = await Promise.allSettled([
    fetch("/api/users"),
    fetch("/api/posts")
]);

results.forEach(result => {
    if (result.status === 'fulfilled') {
        console.log("Success:", result.value);
    } else {
        console.error("Failed:", result.reason);
    }
});
```

---

#### 2. Unhandled Promise Exceptions

**Missing `.catch()`**
```javascript
// ❌ UNHANDLED
fetch("/api/data")
    .then(response => response.json());
// No .catch() - unhandled rejection!
```

**Async without `try-catch`**
```javascript
// ❌ UNHANDLED
async function getData() {
    const data = await fetch("/api/data"); // If fails, error unhandled
    return data;
}
```

**Promise.all without error handling**
```javascript
// ❌ UNHANDLED
Promise.all([promise1, promise2])
    .then(results => console.log(results));
// No .catch() - if any rejects, unhandled!
```

---

#### 3. Global Error Handlers

**Node.js**
```javascript
process.on('unhandledRejection', (reason, promise) => {
    console.error('🚨 Unhandled Rejection:', reason);
    process.exit(1);
});
```

**Browser**
```javascript
window.addEventListener('unhandledrejection', (event) => {
    console.error('🚨 Unhandled rejection:', event.reason);
    event.preventDefault();
});
```

---

#### 4. Practical Comparison

```javascript
// ❌ BAD
async function fetchUser() {
    const response = await fetch("/api/user");
    return await response.json();
}

// ✅ GOOD
async function fetchUserSafe() {
    try {
        const response = await fetch("/api/user");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return await response.json();
    } catch (error) {
        console.error("Failed:", error);
        return null;
    }
}
```

---

#### 5. Error Handling Patterns

**Centralized Error Handler**
```javascript
function handleError(error, context = "") {
    console.error(`[${context}]`, error.message);
    return { success: false, error: "An error occurred" };
}

async function fetchData(url) {
    try {
        const response = await fetch(url);
        return await response.json();
    } catch (error) {
        return handleError(error, "fetchData");
    }
}
```

**Retry Logic**
Retrying with exponential backoff is a separate exercise: see [programs.md: Retry with Exponential Backoff](programs.md#74-retry-with-exponential-backoff).

---

#### Summary Table

| Type | Method | Handled? |
|------|--------|----------|
| Promise with `.catch()` | `promise.then().catch()` | ✅ Yes |
| Promise without `.catch()` | `promise.then()` | ❌ No |
| Async with `try-catch` | `try { await fetch() } catch {}` | ✅ Yes |
| Async without `try-catch` | `await fetch()` | ❌ No |
| Global handler | `process.on('unhandledRejection')` | ✅ Yes |

**Best Practices:**
- Always use `.catch()` or `try-catch`
- Add global error handlers
- Use `Promise.allSettled()` for parallel operations
- Log errors with context
- Return fallback values when appropriate

## Event Loop and Microtasks

### 6. What is the event loop in JavaScript?

The event loop is the mechanism that allows JavaScript to handle asynchronous operations while remaining single-threaded.

```javascript
// Event loop example
console.log("1");

setTimeout(() => console.log("2"), 0);

Promise.resolve().then(() => console.log("3"));

console.log("4");

// Output: 1, 4, 3, 2

// Explanation:
// 1. "1" - Synchronous execution
// 2. setTimeout - Added to Web APIs, then to Task Queue
// 3. Promise - Added to Microtask Queue
// 4. "4" - Synchronous execution
// 5. "3" - Microtask Queue (higher priority)
// 6. "2" - Task Queue
```

**The model:**

1. JavaScript runs one piece of code at a time on the **call stack**.
2. Timers, network, and DOM events are handled by the environment (browser APIs or Node's libuv), which later queue a callback.
3. **Macrotasks** (the task queue) include `setTimeout`, `setInterval`, DOM events, and I/O callbacks. One macrotask runs per loop turn.
4. **Microtasks** include promise callbacks (`.then`, code after `await`), `queueMicrotask()` and `MutationObserver`. The whole microtask queue is drained after the current task and before the next macrotask or rendering.
5. In the browser, rendering (style, layout, paint, and `requestAnimationFrame` callbacks) happens between tasks.

```javascript
console.log('A');
setTimeout(() => console.log('B'), 0);                  // macrotask
Promise.resolve().then(() => console.log('C'));         // microtask
queueMicrotask(() => console.log('D'));                 // microtask
(async () => {
    console.log('E');                                   // runs synchronously up to the first await
    await null;
    console.log('F');                                   // microtask
})();
console.log('G');

// Output: A, E, G, C, D, F, B
```

**Gotchas:**

- A long synchronous loop blocks everything (rendering, clicks, timers). Split work into chunks or move it to a Web Worker.
- `setTimeout(fn, 0)` does not run immediately. It runs after the current task and all microtasks (and browsers clamp nested timers to at least 4 ms).
- Microtasks that keep queuing new microtasks can starve rendering and timers.
- In **Node.js**, `process.nextTick()` callbacks run before promise microtasks, and `setImmediate()` runs in the check phase after I/O. Node's loop has phases (timers, pending, poll, check, close).
- JavaScript is single-threaded, but the runtime is not. I/O and timers happen outside the JS thread.

Practice: [programs.md: Event Loop Order](programs.md#83-event-loop-order) and [Promise Chain Ordering](programs.md#84-promise-chain-ordering).

## Generators and Async Iterators

### 7. What are generators in JavaScript?

Generators are functions that can be paused and resumed, allowing you to control the execution flow.

```javascript
// Generator function
function* numberGenerator() {
    yield 1;
    yield 2;
    yield 3;
    return 4;
}

const gen = numberGenerator();
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: 4, done: true }

// Generator with parameters
function* fibonacci() {
    let a = 0, b = 1;
    while (true) {
        yield a;
        [a, b] = [b, a + b];
    }
}

const fib = fibonacci();
console.log(fib.next().value); // 0
console.log(fib.next().value); // 1
console.log(fib.next().value); // 1
console.log(fib.next().value); // 2
```

For generators that `await` between values, see [async iterators and async generators](#8-what-are-async-iterators-and-async-generators-and-how-do-they-differ-from-regular-generators).

### 8. What are async iterators and async generators, and how do they differ from regular generators?

An **async iterator** is an object whose `next()` method returns a promise of `{ value, done }`. An object is **async iterable** if it has a `[Symbol.asyncIterator]()` method. An **async generator** (`async function*`) is the easy way to produce one. You consume it with `for await...of`.

| | Regular generator (`function*`) | Async generator (`async function*`) |
|---|---|---|
| Returns | Generator object | AsyncGenerator object |
| `next()` returns | `{ value, done }` | A promise of `{ value, done }` |
| Can use `await` inside | No | Yes |
| Consumed with | `for...of` | `for await...of` |
| Protocol method | `[Symbol.iterator]` | `[Symbol.asyncIterator]` |

```javascript
// Regular generator: values are available synchronously
function* regularGen() {
    yield 1;
    yield 2;
}
for (const val of regularGen()) console.log(val); // 1, 2

// Async generator: can await between yields
async function* asyncNumberGenerator() {
    for (let i = 1; i <= 3; i++) {
        await new Promise(resolve => setTimeout(resolve, 100));
        yield i;
    }
}

(async () => {
    for await (const number of asyncNumberGenerator()) {
        console.log(number); // 1, 2, 3 (one every 100 ms)
    }
})();

// Custom async iterable
const asyncIterable = {
    async *[Symbol.asyncIterator]() {
        yield 'first';
        await new Promise(resolve => setTimeout(resolve, 100));
        yield 'second';
    }
};

(async () => {
    for await (const value of asyncIterable) console.log(value);
})();
```

Typical uses are paginated APIs, streams (Node.js readable streams are async iterable), and event or message sequences. `for await...of` also accepts a plain iterable of promises and awaits each value in order. `Array.fromAsync()` collects an async iterable into an array (see [iterator helpers](README.md#42-what-are-iterator-helpers-and-when-would-you-use-arrayfromasync)).

## Newer Promise APIs

### 9. What do `Promise.try()` and `Promise.withResolvers()` solve?

`Promise.try(fn)` invokes a callback synchronously and converts either its returned value or a synchronous throw into a promise result, making mixed sync/async callbacks easier to handle uniformly. `Promise.withResolvers()` returns `{ promise, resolve, reject }`, useful when an event or callback outside the executor must settle a promise. Neither replaces good async control flow, and both should be checked against the project's runtime targets.
