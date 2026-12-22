# Browser APIs Interview Questions and Answers

DOM events, event delegation, debouncing and throttling, cookies and web storage, Web Workers, and the browser security basics that JavaScript developers are expected to know.

**Related:** [Core language](README.md) | [Asynchronous JavaScript](async.md) | [Programming problems](programs.md)

## Table of Contents

- [DOM Events](#dom-events)
  - [1. What is event bubbling and how do you stop it?](#1-what-is-event-bubbling-and-how-do-you-stop-it)
  - [2. What is debouncing and throttling?](#2-what-is-debouncing-and-throttling)
- [Cookies and Web Storage](#cookies-and-web-storage)
  - [3. What are cookies and how do you work with them in JavaScript?](#3-what-are-cookies-and-how-do-you-work-with-them-in-javascript)
  - [4. What is Web Storage (localStorage and sessionStorage)?](#4-what-is-web-storage-localstorage-and-sessionstorage)
- [Background Work](#background-work)
  - [5. What are Web Workers in JavaScript?](#5-what-are-web-workers-in-javascript)
- [Browser Security](#browser-security)
  - [6. How do you prevent XSS in browser JavaScript?](#6-how-do-you-prevent-xss-in-browser-javascript)

## DOM Events

### 1. What is event bubbling and how do you stop it?

**Event Bubbling** is the process where an event starts from the target element and propagates up through its ancestors in the DOM tree.

**Event Propagation Order:**
1. **Capturing Phase** - Window → Document → Parent → Target (rarely used)
2. **Target Phase** - Event reaches the target element
3. **Bubbling Phase** - Target → Parent → Document → Window (default)

---

#### Example: Event Bubbling

```javascript
// HTML: <div id="parent"><button id="child">Click Me</button></div>

const parent = document.getElementById('parent');
const child = document.getElementById('child');

parent.addEventListener('click', () => {
  console.log('Parent clicked');
});

child.addEventListener('click', () => {
  console.log('Child clicked');
});

// When you click the button:
// Output:
// "Child clicked"    ← Target phase
// "Parent clicked"   ← Bubbling phase (event bubbles up)
```

---

#### How to Stop Event Bubbling

**1. `stopPropagation()` - Stops bubbling to parent**

```javascript
child.addEventListener('click', (event) => {
  event.stopPropagation(); // ✅ Stops bubbling
  console.log('Child clicked');
});

// Output: "Child clicked" (parent handler won't run)
```

**2. `preventDefault()` - Prevents default action (not bubbling)**

```javascript
// Prevents form submission but doesn't stop bubbling
form.addEventListener('submit', (event) => {
  event.preventDefault();
  console.log('Form not submitted');
});
```

---

#### Practical Example: Modal Close

```javascript
const overlay = document.getElementById('overlay');
const modalContent = document.querySelector('.modal-content');

// Close modal when clicking overlay
overlay.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Prevent closing when clicking modal content
modalContent.addEventListener('click', (event) => {
  event.stopPropagation(); // Don't bubble to overlay
});
```

---

#### Comparison Table

| Method | Purpose | Example Use Case |
|--------|---------|------------------|
| `stopPropagation()` | Stops event bubbling | Modal content, dropdown menu |
| `preventDefault()` | Prevents default action | Form submit, link navigation |
| `stopImmediatePropagation()` | Stops all handlers | Emergency stop of all events |

---

#### Event Delegation (Using Bubbling)

```javascript
// ✅ GOOD - Single listener on parent (better performance)
const list = document.querySelector('.list');
list.addEventListener('click', (event) => {
  if (event.target.classList.contains('list-item')) {
    console.log('Item clicked:', event.target.textContent);
  }
});

// Benefits: Works with dynamically added elements, better performance
```

**Key Points:**
- `event.target` - Element that triggered the event
- `event.currentTarget` - Element with the event listener
- Most events bubble (click, keydown, submit). `focus`, `blur`, `load` and `mouseenter` do not. Use `focusin`/`focusout` when you need bubbling focus events

**Listener options:**

```javascript
el.addEventListener('click', handler, { capture: true }); // run during the capturing phase
el.addEventListener('click', handler, { once: true });    // auto-remove after the first call
el.addEventListener('scroll', handler, { passive: true }); // promise not to call preventDefault (smoother scrolling)
el.addEventListener('click', handler, { signal: controller.signal }); // remove with controller.abort()
```

`stopPropagation()` is best used sparingly, because it also hides the event from analytics or other delegated listeners. Use `event.target.closest('.item')` in delegated handlers so clicks on children of the item still match.

### 2. What is debouncing and throttling?

Both techniques limit how often a function runs in response to high-frequency events such as typing, scrolling, or resizing.

**Debouncing** delays the call until a given time has passed since the last event. Each new event resets the timer, so only the last event in a burst triggers the function. Use it when only the final value matters: search-as-you-type, form validation, auto-save.

**Throttling** allows at most one call per time window, and keeps calling at that rate while events continue. Use it when intermediate updates matter: scroll position tracking, infinite scroll checks, mouse movement, resize handlers.

```
User events:  ||||||||||||||||||||
Debounce:     ------------------- X   (once, after the burst ends)
Throttle:     X-----X-----X-----X     (at a regular rate during the burst)
```

| Feature | Debouncing | Throttling |
|---------|-----------|------------|
| **Runs** | After the events stop | At a regular interval during the events |
| **Best for** | Search input, validation, auto-save | Scroll, resize, mousemove |
| **Guarantees** | The last call is the one that runs | A maximum call rate |

```javascript
// debounce and throttle are the helpers implemented in programs.md
const search = debounce((query) => fetchResults(query), 300);
input.addEventListener('input', (e) => search(e.target.value));   // one request after 300 ms of silence

const onScroll = throttle(() => checkLoadMore(), 500);
window.addEventListener('scroll', onScroll);                      // at most twice per second
```

**Leading vs trailing.** A trailing debounce runs after the delay (the default). A leading debounce runs on the first event and then ignores events until the delay passes. Throttle can also run on the leading edge, the trailing edge, or both.

**Remember to clean up.** Cancel pending timers when the component or page goes away, otherwise the callback can run against removed elements.

Full implementations with leading/trailing options, `cancel` and `flush` are in [programs.md: Debounce](programs.md#65-debounce-leading-trailing-cancel-flush) and [programs.md: Throttle](programs.md#66-throttle-leading-trailing-cancel).

## Cookies and Web Storage

### 3. What are cookies and how do you work with them in JavaScript?

Cookies are small pieces of data (max ~4KB) stored in the browser that are automatically sent to the server with every HTTP request. They are commonly used for session management, user preferences, and tracking.

**Key Characteristics**:
- Automatically sent with HTTP requests
- Can have expiration dates
- Can be secured with HttpOnly, Secure, and SameSite flags

```javascript
// Set a cookie that lives for 7 days (max-age is in seconds and avoids hard-coded dates)
document.cookie = "username=john_doe; max-age=604800; path=/";

// Set with security flags
document.cookie = "theme=dark; Secure; SameSite=Strict; path=/";

// HttpOnly cookies cannot be created or read from JavaScript. Only the server can set them
// (Set-Cookie: sessionId=abc123; HttpOnly; Secure; SameSite=Strict)

// Get all cookies
console.log(document.cookie); // "username=john_doe; sessionId=abc123"

// Simple helper functions
function setCookie(name, value, days) {
    const maxAge = days * 24 * 60 * 60;
    document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; max-age=${maxAge}; path=/; SameSite=Lax`;
}

function getCookie(name) {
    const cookies = document.cookie.split('; ');
    for (const cookie of cookies) {
        const index = cookie.indexOf('=');          // values may contain '='
        const key = decodeURIComponent(cookie.slice(0, index));
        if (key === name) return decodeURIComponent(cookie.slice(index + 1));
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
}

// Usage
setCookie('theme', 'dark', 7);
console.log(getCookie('theme')); // 'dark'
deleteCookie('theme');
```

**Use Cases**: Authentication tokens, user preferences, shopping cart, session management

**Cookie attributes to know:**

| Attribute | Purpose |
|-----------|---------|
| `HttpOnly` | Not readable from JavaScript, which limits what an XSS attack can steal |
| `Secure` | Sent only over HTTPS |
| `SameSite=Strict/Lax/None` | Controls cross-site sending (CSRF protection). Browsers treat missing `SameSite` as `Lax`. `None` requires `Secure` |
| `Domain` / `Path` | Which hosts and paths receive the cookie |
| `Max-Age` / `Expires` | Lifetime. Without them it is a session cookie |

Store session identifiers in `HttpOnly; Secure; SameSite` cookies set by the server. The newer Cookie Store API (`cookieStore.get()`) offers an async alternative to `document.cookie` in supporting browsers.

### 4. What is Web Storage (localStorage and sessionStorage)?

Web Storage API provides two mechanisms for storing data in the browser: `localStorage` (persistent) and `sessionStorage` (session-only). Both offer ~5-10MB storage and don't send data with HTTP requests.

**Comparison**:

| Feature | localStorage | sessionStorage | Cookies |
|---------|-------------|----------------|---------|
| Storage Limit | ~5-10MB | ~5-10MB | ~4KB |
| Expiration | Never | Tab close | Configurable |
| Sent with HTTP | No | No | Yes |

```javascript
// ========== localStorage (persists after browser close) ==========
localStorage.setItem('username', 'john_doe');
localStorage.setItem('theme', 'dark');

const username = localStorage.getItem('username');
console.log(username); // 'john_doe'

localStorage.removeItem('username');
localStorage.clear(); // Remove all items

// Storing objects (must stringify/parse)
const user = { name: 'Alice', age: 30 };
localStorage.setItem('user', JSON.stringify(user));
const storedUser = JSON.parse(localStorage.getItem('user'));

// ========== sessionStorage (cleared when tab closes) ==========
sessionStorage.setItem('tempData', 'temporary');
const temp = sessionStorage.getItem('tempData');
sessionStorage.removeItem('tempData');
sessionStorage.clear();

// ========== Storage Events (listen for changes in other tabs) ==========
window.addEventListener('storage', (event) => {
    console.log(`Key: ${event.key}`);
    console.log(`New Value: ${event.newValue}`);
});

// ========== Error Handling ==========
try {
    localStorage.setItem('key', 'value');
} catch (error) {
    if (error.name === 'QuotaExceededError') {
        console.error('Storage quota exceeded');
    }
}
```

**Use Cases**:
- **localStorage**: User preferences, shopping cart, offline data
- **sessionStorage**: Form data, temporary state, wizard steps
- **Cookies**: Authentication, server-side sessions

**Key Points**:
- Both use synchronous API (key-value storage)
- Data is stored as strings only
- XSS attacks can read storage, so do not keep access tokens or secrets in it. Prefer `HttpOnly` cookies for authentication
- Data is scoped per origin. `localStorage` is shared by all tabs of that origin, `sessionStorage` is per tab
- The synchronous API blocks the main thread, and storage is not available in Web Workers or Service Workers. For larger or structured data use **IndexedDB** (async, hundreds of MB, supports indexes and transactions) or the **Cache API**
- Storage can throw (private mode, quota, disabled by the user), so wrap access in `try/catch` instead of only checking `typeof Storage`

## Background Work

### 5. What are Web Workers in JavaScript?

Web Workers allow you to run JavaScript code in background threads without blocking the main thread.

```javascript
// main.js
const worker = new Worker('worker.js');

worker.postMessage({ command: 'start', data: [1, 2, 3, 4, 5] });

worker.onmessage = function(e) {
    console.log('Result from worker:', e.data);
};

worker.onerror = function(error) {
    console.error('Worker error:', error);
};

// worker.js
self.onmessage = function(e) {
    const { command, data } = e.data;
    
    if (command === 'start') {
        // Heavy computation
        const result = data.reduce((sum, num) => sum + num * num, 0);
        self.postMessage({ result });
    }
};

// SharedArrayBuffer (for shared memory)
const sharedBuffer = new SharedArrayBuffer(1024);
const sharedArray = new Int32Array(sharedBuffer);
```

**Notes:**

- Workers do not have access to the DOM, `window` or the main thread's variables. They communicate by message passing (`postMessage`), and data is copied with the structured clone algorithm. Large buffers can be transferred instead of copied: `worker.postMessage(buf, [buf])`.
- `SharedArrayBuffer` requires a cross-origin isolated page (`Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` headers) and `Atomics` for safe access.
- Module workers: `new Worker('worker.js', { type: 'module' })`.
- Other worker types are Service Workers (network proxy, offline, push) and Shared Workers. Node.js has `worker_threads`.
- Workers are best for CPU-heavy tasks (parsing, image processing, crypto). They do not speed up I/O, which is already asynchronous.

## Browser Security

### 6. How do you prevent XSS in browser JavaScript?

Cross-site scripting (XSS) happens when untrusted data is interpreted as HTML or script. In browser code, the main rules are:

```javascript
// ❌ Parsed as HTML: an <img onerror=...> payload runs
el.innerHTML = userComment;

// ✅ Inserted as plain text
el.textContent = userComment;

// ✅ If you must render user-supplied HTML, sanitize it first (DOMPurify)
el.innerHTML = DOMPurify.sanitize(userHtml);
```

- Prefer `textContent`, `setAttribute` with fixed attribute names, and `createElement`. Treat `innerHTML`, `outerHTML`, `insertAdjacentHTML` and `document.write` as unsafe sinks.
- Never pass user data to `eval`, `new Function`, string arguments of `setTimeout`, or `javascript:` URLs. Validate URL schemes (allow `https:` and `http:`) before putting user URLs in `href` or `src`.
- Send a **Content Security Policy** header to limit where scripts can load from and to block inline scripts. **Trusted Types** make unsafe sinks reject plain strings.
- Keep tokens out of JavaScript-readable storage. Use `HttpOnly` cookies for sessions (see [web storage](#4-what-is-web-storage-localstorage-and-sessionstorage) and [cookies](#3-what-are-cookies-and-how-do-you-work-with-them-in-javascript)).
- Frameworks such as React escape interpolated values by default. Risk returns with `dangerouslySetInnerHTML` and similar escape hatches.

For the full treatment (stored, reflected and DOM-based XSS, output encoding by context, CSP and Trusted Types) see the security guide: [XSS](../security/README.md#7-what-is-cross-site-scripting-xss-and-how-do-you-prevent-it) and [CSP and Trusted Types](../security/README.md#8-what-is-content-security-policy-csp-and-what-are-trusted-types). SQL injection is a server-side problem, covered in [the security guide](../security/README.md#21-what-is-sql-injection-and-how-do-you-prevent-it).
