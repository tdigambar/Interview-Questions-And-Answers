# Operating Systems, Concurrency and Computer Fundamentals Interview Questions and Answers

Interview questions on how computers actually run your code, for senior and lead roles: operating system internals, concurrency from threads to the Node.js event loop, and the computer-science fundamentals that interviewers still ask. Examples use Node.js (ES modules, tested on Node 24), with Java and Linux notes where they matter. Numbers marked approximate are orders of magnitude that vary by hardware.

Related: [Node.js](../node/README.md), [Java](../java/README.md), [JavaScript async](../javascript/async.md), [DSA](../dsa/README.md), [System Design](../system-design/README.md), [Study Guide](../study-guide/README.md)

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What is the difference between a process, a thread and a coroutine (green thread)?](#1-what-is-the-difference-between-a-process-a-thread-and-a-coroutine-green-thread)
  - [2. What are user space, kernel space and system calls?](#2-what-are-user-space-kernel-space-and-system-calls)
  - [3. What is the difference between the stack and the heap?](#3-what-is-the-difference-between-the-stack-and-the-heap)
  - [4. What is virtual memory and how does paging work?](#4-what-is-virtual-memory-and-how-does-paging-work)
  - [5. What are page faults and swapping?](#5-what-are-page-faults-and-swapping)
  - [6. What is a memory leak, and can it happen in garbage-collected languages?](#6-what-is-a-memory-leak-and-can-it-happen-in-garbage-collected-languages)
  - [7. What is a file descriptor?](#7-what-is-a-file-descriptor)
  - [8. What is the difference between concurrency and parallelism?](#8-what-is-the-difference-between-concurrency-and-parallelism)
  - [9. What is a race condition and a critical section?](#9-what-is-a-race-condition-and-a-critical-section)
  - [10. How do a mutex, semaphore, monitor, spinlock and read-write lock differ?](#10-how-do-a-mutex-semaphore-monitor-spinlock-and-read-write-lock-differ)
  - [11. What is a deadlock? What are the four Coffman conditions, and how do you prevent or detect it?](#11-what-is-a-deadlock-what-are-the-four-coffman-conditions-and-how-do-you-prevent-or-detect-it)
  - [12. What are zombie and orphan processes, and how do signals work?](#12-what-are-zombie-and-orphan-processes-and-how-do-signals-work)
  - [13. How are integers represented? What are two's complement, overflow and BigInt?](#13-how-are-integers-represented-what-are-twos-complement-overflow-and-bigint)
  - [14. Why does 0.1 + 0.2 not equal 0.3, and how should you handle money?](#14-why-does-01--02-not-equal-03-and-how-should-you-handle-money)
  - [15. What is endianness?](#15-what-is-endianness)
  - [16. What is the difference between Unicode, UTF-8 and UTF-16, and why is string length tricky?](#16-what-is-the-difference-between-unicode-utf-8-and-utf-16-and-why-is-string-length-tricky)
  - [17. What is the difference between hashing, encryption and encoding?](#17-what-is-the-difference-between-hashing-encryption-and-encoding)
  - [18. What are the Big-O costs of common operations, and what is amortized analysis?](#18-what-are-the-big-o-costs-of-common-operations-and-what-is-amortized-analysis)
  - [19. What is the difference between compilation, interpretation and JIT compilation?](#19-what-is-the-difference-between-compilation-interpretation-and-jit-compilation)
- [Intermediate Level](#intermediate-level)
  - [20. What does a context switch cost?](#20-what-does-a-context-switch-cost)
  - [21. How does the OS schedule processes? What are preemption, round robin, priority and starvation?](#21-how-does-the-os-schedule-processes-what-are-preemption-round-robin-priority-and-starvation)
  - [22. What are the inter-process communication (IPC) mechanisms?](#22-what-are-the-inter-process-communication-ipc-mechanisms)
  - [23. What are the I/O models: blocking, non-blocking, multiplexing and asynchronous?](#23-what-are-the-io-models-blocking-non-blocking-multiplexing-and-asynchronous)
  - [24. How do select, poll, epoll and io_uring differ, and how does libuv use them?](#24-how-do-select-poll-epoll-and-io_uring-differ-and-how-does-libuv-use-them)
  - [25. How do containers differ from virtual machines? What are namespaces and cgroups?](#25-how-do-containers-differ-from-virtual-machines-what-are-namespaces-and-cgroups)
  - [26. How do file systems, journaling and fsync work, and what does durability require?](#26-how-do-file-systems-journaling-and-fsync-work-and-what-does-durability-require)
  - [27. What do load average and the CPU metrics mean?](#27-what-do-load-average-and-the-cpu-metrics-mean)
  - [28. Which Linux commands do you use for troubleshooting? (cheat sheet)](#28-which-linux-commands-do-you-use-for-troubleshooting-cheat-sheet)
  - [29. How do you diagnose high CPU, a memory leak, too many open files and port already in use?](#29-how-do-you-diagnose-high-cpu-a-memory-leak-too-many-open-files-and-port-already-in-use)
  - [30. What are livelock, starvation and priority inversion?](#30-what-are-livelock-starvation-and-priority-inversion)
  - [31. What are atomic operations and compare-and-swap, and what is memory visibility?](#31-what-are-atomic-operations-and-compare-and-swap-and-what-is-memory-visibility)
  - [32. What makes code thread-safe, and why is immutability helpful?](#32-what-makes-code-thread-safe-and-why-is-immutability-helpful)
  - [33. What are the classic concurrency problems: producer-consumer, readers-writers and dining philosophers?](#33-what-are-the-classic-concurrency-problems-producer-consumer-readers-writers-and-dining-philosophers)
  - [34. How do you size a thread pool? What is Little's law?](#34-how-do-you-size-a-thread-pool-what-is-littles-law)
  - [35. How do async/await and event loops compare with threads?](#35-how-do-asyncawait-and-event-loops-compare-with-threads)
  - [36. What is a check-then-act race across awaits in Node.js, and how do you fix it?](#36-what-is-a-check-then-act-race-across-awaits-in-nodejs-and-how-do-you-fix-it)
  - [37. How do the event loop, worker_threads, cluster and child_process differ in Node.js?](#37-how-do-the-event-loop-worker_threads-cluster-and-child_process-differ-in-nodejs)
  - [38. How do SharedArrayBuffer and Atomics work in Node.js?](#38-how-do-sharedarraybuffer-and-atomics-work-in-nodejs)
  - [39. How do you block the Node.js event loop, and how do you detect it?](#39-how-do-you-block-the-nodejs-event-loop-and-how-do-you-detect-it)
  - [40. What is AsyncLocalStorage and why use it?](#40-what-is-asynclocalstorage-and-why-use-it)
  - [41. What are the key Java concurrency concepts an interviewer expects?](#41-what-are-the-key-java-concurrency-concepts-an-interviewer-expects)
  - [42. How does garbage collection work? Compare reference counting, mark-sweep and generational collection.](#42-how-does-garbage-collection-work-compare-reference-counting-mark-sweep-and-generational-collection)
  - [43. What causes a stack overflow, and what are tail calls?](#43-what-causes-a-stack-overflow-and-what-are-tail-calls)
  - [44. How do clocks and time zones work, and what are the pitfalls?](#44-how-do-clocks-and-time-zones-work-and-what-are-the-pitfalls)
- [Advanced Level](#advanced-level)
  - [45. How do CPU caches and cache lines affect performance?](#45-how-do-cpu-caches-and-cache-lines-affect-performance)
  - [46. What is false sharing?](#46-what-is-false-sharing)
  - [47. What is memory ordering, and why does it matter?](#47-what-is-memory-ordering-and-why-does-it-matter)
  - [48. What is NUMA?](#48-what-is-numa)
  - [49. What are the actor model and CSP, and how do they compare with shared memory?](#49-what-are-the-actor-model-and-csp-and-how-do-they-compare-with-shared-memory)
  - [50. What are lock-free and wait-free data structures, and what is the ABA problem?](#50-what-are-lock-free-and-wait-free-data-structures-and-what-is-the-aba-problem)
  - [51. What is the difference between optimistic and pessimistic concurrency control?](#51-what-is-the-difference-between-optimistic-and-pessimistic-concurrency-control)
  - [52. What are the pitfalls of distributed locks?](#52-what-are-the-pitfalls-of-distributed-locks)
  - [53. What is idempotency, and why is exactly-once delivery an illusion?](#53-what-is-idempotency-and-why-is-exactly-once-delivery-an-illusion)
  - [54. What is backpressure, and how do you implement it?](#54-what-is-backpressure-and-how-do-you-implement-it)
  - [55. How do logical clocks and vector clocks order events in distributed systems?](#55-how-do-logical-clocks-and-vector-clocks-order-events-in-distributed-systems)
  - [56. How do you tell whether a workload is CPU-bound or I/O-bound, and how do you profile it?](#56-how-do-you-tell-whether-a-workload-is-cpu-bound-or-io-bound-and-how-do-you-profile-it)
  - [57. What latency numbers should every programmer know?](#57-what-latency-numbers-should-every-programmer-know)
  - [58. A service has p99 latency spikes every few minutes while average latency is fine. How do you investigate?](#58-a-service-has-p99-latency-spikes-every-few-minutes-while-average-latency-is-fine-how-do-you-investigate)

## Basic Level

### 1. What is the difference between a process, a thread and a coroutine (green thread)?

| Unit | Scheduled by | Memory | Typical cost | Communication |
| --- | --- | --- | --- | --- |
| Process | OS kernel | Own virtual address space | Heavy (MBs, ms to start) | IPC: pipes, sockets, shared memory |
| Thread | OS kernel | Shares the process heap, has its own stack | Medium (stack of about 1 MB by default on the JVM, 8 MB virtual on Linux glibc) | Shared memory plus locks |
| Coroutine / green thread | A user-space runtime (event loop, Go scheduler, JVM virtual-thread scheduler) | Shares everything, small stack or heap-allocated frame | Light (KBs) | Channels, promises, shared state |

A process crash does not take down other processes. A thread crash (for example a segfault) kills the whole process. Coroutines are cooperative: they switch only at suspension points (`await`, channel operations, blocking calls the runtime intercepts), so one that spins in a loop starves the others on that scheduler. Go multiplexes goroutines onto OS threads. Java 21 virtual threads do the same (see [../java/README.md](../java/README.md)). JavaScript `async` functions are stackless coroutines driven by the event loop.

### 2. What are user space, kernel space and system calls?

The CPU runs code in at least two privilege levels. Kernel code can touch hardware and all memory. User code cannot. A program asks the kernel to act for it through a system call (`read`, `write`, `open`, `mmap`, `epoll_wait`, `clone`, `futex`). The call traps into the kernel, which validates arguments, does the work and returns.

Each trap costs on the order of 100 ns to a microsecond (approximate, and higher with some security mitigations). That is why libraries buffer I/O, why one `write` of 64 KB beats 64,000 one-byte writes, and why `strace -c` is a quick way to see what a process spends its calls on. Node's `fs.readFile`, a socket `write` and `process.hrtime` all end in system calls (the last often through the vDSO, which avoids the trap).

### 3. What is the difference between the stack and the heap?

| | Stack | Heap |
| --- | --- | --- |
| Holds | Call frames, locals, return addresses | Objects with dynamic lifetime |
| Allocation | Move a pointer, very fast | Allocator or GC, slower |
| Lifetime | Ends when the function returns | Until freed or garbage collected |
| Size | Small and fixed per thread | Limited by memory |
| Failure | Stack overflow (deep or infinite recursion) | Out of memory, fragmentation, leaks |
| Thread safety | Private to a thread | Shared, needs synchronization |

In managed languages, primitives and references usually sit in frames and objects live on the heap, though escape analysis can place short-lived objects on the stack or remove them. V8's default stack is roughly 1 MB, which gives about 10,000 to 11,000 frames for a simple recursive function (approximate). The JVM defaults to 1 MB per thread on 64-bit Linux (`-Xss`).

### 4. What is virtual memory and how does paging work?

Each process sees a private, contiguous virtual address space. The CPU's memory management unit translates virtual addresses to physical frames through page tables, in pages of 4 KiB on most systems (2 MiB or 1 GiB huge pages are also available). The translation lookaside buffer (TLB) caches recent translations, and a TLB miss costs a page-table walk.

Benefits: isolation between processes, the ability to allocate more address space than RAM, lazy allocation (a page is backed by a frame only when first touched), memory-mapped files (`mmap`), shared libraries mapped once, and copy-on-write (`fork`). Page permissions (read, write, execute) let the kernel stop code execution from data pages and catch null dereferences.

### 5. What are page faults and swapping?

A page fault occurs when a process touches a virtual page without a valid mapping. The kernel handles it:

- Minor fault: the page is in memory, or must be zero-filled or copied (copy-on-write). Cheap, microseconds.
- Major fault: the data must be read from disk (a file-backed page or swapped-out page). Costs milliseconds on disk, tens to hundreds of microseconds on SSD (approximate).
- Invalid access: the kernel sends `SIGSEGV`.

Swapping moves anonymous pages to disk when RAM is short. Heavy swapping causes thrashing: the CPU waits on disk and latency jumps by orders of magnitude. On Linux, check `vmstat 1` (`si`/`so` columns), `free -h` and `ps -o min_flt,maj_flt -p PID`. When memory runs out and swap cannot help, the OOM killer terminates a process. A container that exceeds its memory limit is OOM-killed and exits with code 137. Many latency-sensitive servers run with little or no swap and fail fast instead.

### 6. What is a memory leak, and can it happen in garbage-collected languages?

A leak is memory that is no longer useful but is still reachable (or never freed), so usage grows without bound. In C it is a missing `free`. In Node and Java, the GC frees unreachable objects, so leaks are unintended references:

- Unbounded caches, `Map`s or arrays used as registries that never evict.
- Event listeners and subscriptions never removed (`MaxListenersExceededWarning` is a hint).
- Closures capturing large objects, timers and intervals never cleared.
- Per-request data stored in module-level variables.
- Native memory: Buffers, streams, native addons, thread stacks, direct ByteBuffers in Java.

Diagnosis in Node: watch `process.memoryUsage()` (`rss`, `heapUsed`, `external`, `arrayBuffers`), take two heap snapshots a few minutes apart under load (`node --heapsnapshot-signal=SIGUSR2 app.js`, or `v8.writeHeapSnapshot()`), and compare retained sizes in Chrome DevTools. Growing `rss` with flat `heapUsed` points to native memory or fragmentation. See the troubleshooting recipe in [question 29](#29-how-do-you-diagnose-high-cpu-a-memory-leak-too-many-open-files-and-port-already-in-use).

### 7. What is a file descriptor?

A file descriptor (FD) is a small non-negative integer that indexes a per-process table of open resources. In Unix, files, directories, pipes, sockets, terminals and devices are all accessed through FDs. By convention 0 is stdin, 1 is stdout and 2 is stderr. A child created by `fork` inherits its parent's FDs, which is how shell redirection and pipes work.

Every process has a limit (`ulimit -n`, often 1024 by default for shells, higher under systemd or containers) and the system has a global limit (`/proc/sys/fs/file-max`). Hitting the per-process limit gives `EMFILE` ("too many open files"). A busy server needs one FD per connection, so raise the limit (`LimitNOFILE` in systemd) and, more importantly, close what you open. Leaked FDs are as damaging as leaked memory. On Windows the equivalent is a handle, not an FD.

### 8. What is the difference between concurrency and parallelism?

Concurrency is structuring a program as several tasks whose lifetimes overlap, so progress can interleave. Parallelism is executing several tasks at the same instant on multiple cores. A single-core machine can be concurrent but not parallel. Node's event loop gives concurrency for I/O on one thread. `worker_threads` or multiple processes give parallelism for CPU work.

Concurrency is about dealing with many things at once (latency and responsiveness). Parallelism is about doing many things at once (throughput). Amdahl's law bounds the gain: if a fraction `s` of the work is serial, the speedup on `n` cores is at most `1 / (s + (1 - s) / n)`. With 10 percent serial work, no number of cores gives more than 10x.

### 9. What is a race condition and a critical section?

A race condition is a bug where the result depends on the relative timing of operations on shared state. A critical section is the code that accesses that shared state and must not run concurrently. The classic case is `counter++`, which is a read, an add and a write. Two threads can both read 5 and both write 6.

Data race (unsynchronized conflicting memory accesses, undefined or surprising behavior in the memory model) and race condition (a logic bug that depends on ordering) are related but not identical: you can have a race condition with perfectly synchronized accesses, for example check-then-act with separate locks. Fixes: confine state to one thread, make it immutable, use atomics, or guard the critical section with a lock. The runnable demo is in [question 38](#38-how-do-sharedarraybuffer-and-atomics-work-in-nodejs).

### 10. How do a mutex, semaphore, monitor, spinlock and read-write lock differ?

| Primitive | What it does | Notes |
| --- | --- | --- |
| Mutex | One owner at a time | Only the owner may unlock. Waiters sleep. |
| Semaphore | Counter allowing up to N holders | Any thread may release. A binary semaphore is not a mutex because it has no ownership. Used for pools and signaling. |
| Monitor | Mutex plus condition variables (`wait`/`notify`) | Java `synchronized` with `wait`/`notifyAll`, or `ReentrantLock` with `Condition`. |
| Spinlock | Busy-waits in a loop on an atomic flag | Good only for very short sections on multicore, common in kernels. Wasteful if the holder is descheduled. |
| Read-write lock | Many readers or one writer | Wins when reads dominate and sections are long. Watch writer starvation and the higher overhead. |

Prefer the highest-level tool that fits (concurrent collections, queues, immutable data) before reaching for locks. Hold locks briefly, never call unknown code or do I/O while holding one, and always acquire multiple locks in a fixed order.

### 11. What is a deadlock? What are the four Coffman conditions, and how do you prevent or detect it?

A deadlock is a state where a set of threads each wait for a resource held by another in the set, so none can proceed. It requires all four Coffman conditions:

1. Mutual exclusion: a resource is held by one thread at a time.
2. Hold and wait: a thread holds one resource while waiting for another.
3. No preemption: resources cannot be forcibly taken away.
4. Circular wait: a cycle of threads each waits for the next one's resource.

Prevention means breaking one condition: acquire locks in a global order (breaks circular wait, the most practical fix), acquire all locks at once or use `tryLock` with timeout and back-off (breaks hold and wait), or use lock-free structures. Detection builds a wait-for graph and looks for cycles: databases do this and abort a victim transaction, and the JVM shows `Found one Java-level deadlock` in `jstack` output or via `ThreadMXBean.findDeadlockedThreads()`. Node has no thread locks on the main thread, but you can deadlock promise-based mutexes (two keyed locks taken in opposite orders), and databases deadlock across concurrent transactions. Retry on the deadlock error code (for Postgres `40P01`) with a short back-off.

### 12. What are zombie and orphan processes, and how do signals work?

A zombie is a child that has exited but whose parent has not yet called `wait()` to collect its exit status. It uses no memory, only a process-table entry, and shows as state `Z` in `ps`. You cannot kill a zombie. Fix the parent so it reaps children, or kill the parent so `init` adopts and reaps them. An orphan is a running child whose parent has exited. The kernel reparents it to PID 1 (or a subreaper).

This matters in containers: if your app is PID 1 and spawns children, nobody reaps them unless you use an init such as `docker run --init` or `tini`. PID 1 also gets no default signal handlers, so a Node process as PID 1 ignores `SIGTERM` unless it installs a handler.

Signals are asynchronous notifications to a process.

| Signal | Default | Catchable | Typical use |
| --- | --- | --- | --- |
| `SIGTERM` (15) | Terminate | Yes | Polite shutdown. Orchestrators send it first. |
| `SIGKILL` (9) | Terminate | No | Forced kill after the grace period. |
| `SIGINT` (2) | Terminate | Yes | Ctrl+C. |
| `SIGHUP` (1) | Terminate | Yes | Terminal closed, often reused for config reload. |
| `SIGPIPE` | Terminate | Yes | Write to a closed pipe. Node ignores it and reports `EPIPE`. |
| `SIGSEGV` (11) | Core dump | Rarely useful | Invalid memory access. |

```js
process.on('SIGTERM', async () => {
  server.close();          // stop accepting new connections
  await drainInFlight();   // finish current work within the grace period
  process.exit(0);
});
```

### 13. How are integers represented? What are two's complement, overflow and BigInt?

Signed integers use two's complement: the top bit has weight `-2^(n-1)`. An n-bit signed integer ranges from `-2^(n-1)` to `2^(n-1) - 1` (a 32-bit `int` holds -2,147,483,648 to 2,147,483,647). Negate by inverting bits and adding one. The benefit is that addition and subtraction use the same hardware for signed and unsigned values, and there is one zero.

Overflow behavior depends on the language. Java `int` wraps silently (`Integer.MAX_VALUE + 1` is `Integer.MIN_VALUE`), and `Math.addExact` throws instead. C signed overflow is undefined behavior. JavaScript numbers are doubles, so integers are exact only up to `Number.MAX_SAFE_INTEGER` (2^53 - 1), but bitwise operators convert to 32-bit signed integers:

```js
console.log(2 ** 31 | 0);                 // -2147483648
console.log(2 ** 53 === 2 ** 53 + 1);     // true, precision lost
console.log(9007199254740993n + 1n);      // 9007199254740994n, BigInt is exact
```

Use `BigInt` for IDs above 2^53 (Twitter snowflake IDs, 64-bit database keys; send them as strings in JSON), for money in minor units if values can be huge, and for cryptography. You cannot mix `BigInt` and `Number` in arithmetic, `JSON.stringify` throws on `BigInt`, and `BigInt` is slower than numbers.

### 14. Why does 0.1 + 0.2 not equal 0.3, and how should you handle money?

JavaScript numbers are IEEE 754 binary64 doubles: 1 sign bit, 11 exponent bits, 52 fraction bits (53 bits of precision). Numbers like 0.1 and 0.2 have no finite binary representation, just as 1/3 has none in decimal, so each is stored as the nearest double and the sum is off by one unit in the last place:

```js
console.log(0.1 + 0.2);                    // 0.30000000000000004
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON); // true, compare with a tolerance
```

Other facts: `NaN !== NaN`, there are `+0` and `-0`, and the largest finite double is about 1.8e308. Java `float`/`double` and Python `float` behave the same.

For money, never use binary floats. Store integer minor units (cents) in a `BigInt` or integer column, or use a decimal type (`DECIMAL`/`NUMERIC` in SQL, `BigDecimal` in Java, a decimal library in JS). Define the rounding mode explicitly, keep the currency with the amount, and avoid dividing money without an allocation rule (split 100 cents three ways as 34, 33, 33). See [../payments/README.md](../payments/README.md).

### 15. What is endianness?

Endianness is the byte order of multi-byte values in memory. Little-endian (x86, most ARM setups) stores the least significant byte first. Big-endian stores the most significant byte first, which is also "network byte order" used in TCP/IP headers. The 32-bit value `0x01020304` is stored as `04 03 02 01` on little-endian.

It matters when you parse binary protocols, files or hardware data, and when you share memory between systems. Node's `Buffer` has explicit methods (`readUInt32BE`, `readUInt32LE`), and `DataView` takes an endianness flag, while typed arrays use the platform's order:

```js
console.log(new Uint8Array(new Uint32Array([1]).buffer)[0]); // 1 on little-endian machines
```

Always specify byte order in a wire format. Do not assume the host's order.

### 16. What is the difference between Unicode, UTF-8 and UTF-16, and why is string length tricky?

Unicode is the catalog of code points (U+0000 to U+10FFFF). UTF-8 and UTF-16 are encodings of those code points into bytes. UTF-8 uses 1 to 4 bytes per code point, is ASCII-compatible and is the standard for files, HTTP and databases. UTF-16 uses 2 or 4 bytes (surrogate pairs for code points above U+FFFF) and is what JavaScript and Java use internally.

So "length" has several meanings:

```js
const s = '😀';
console.log(s.length);                // 2  UTF-16 code units
console.log([...s].length);           // 1  code points
console.log(Buffer.byteLength(s));    // 4  UTF-8 bytes
console.log('é'.normalize('NFD').length); // 2  e + combining accent
```

A user-perceived character (grapheme cluster, such as an emoji with a skin tone or a flag) can be many code points. Use `Intl.Segmenter` for graphemes, `normalize()` before comparing, and limit by bytes when a column or protocol limit is in bytes. Common bugs: slicing a string in the middle of a surrogate pair, MySQL's `utf8` being only 3 bytes (use `utf8mb4`), and missing `charset=utf-8` headers.

### 17. What is the difference between hashing, encryption and encoding?

| | Purpose | Reversible | Key | Example |
| --- | --- | --- | --- | --- |
| Encoding | Represent data in another format | Yes, by anyone | None | Base64, URL encoding, UTF-8 |
| Hashing | Fixed-size fingerprint | No | None (HMAC adds one) | SHA-256, bcrypt |
| Encryption | Confidentiality | Yes, with the key | Yes | AES-GCM, RSA |

Base64 is not security. Use fast hashes (SHA-256) for integrity and checksums, HMAC for message authentication, and slow, salted, memory-hard password hashes (argon2id, scrypt, bcrypt) for passwords. Never use MD5 or SHA-1 for security. Prefer authenticated encryption (AES-GCM, ChaCha20-Poly1305) over unauthenticated modes. Compare secrets with a constant-time function (`crypto.timingSafeEqual`). Hash tables use non-cryptographic hashes for speed, which is a different goal. See [../security/README.md](../security/README.md).

### 18. What are the Big-O costs of common operations, and what is amortized analysis?

Big-O describes how cost grows with input size, ignoring constants. Amortized analysis averages the cost over a sequence of operations: appending to a dynamic array is O(1) amortized because the array doubles when full, so an occasional O(n) copy is spread across the n appends before it.

| Operation | Cost |
| --- | --- |
| Array index read/write | O(1) |
| Array push/pop (end) | O(1) amortized |
| Array insert/remove in the middle, `shift` | O(n) |
| `includes`/`indexOf` on array | O(n) |
| Hash map/set get, set, has | O(1) average, O(n) worst case |
| Balanced tree or sorted-index lookup | O(log n) |
| Binary search (sorted) | O(log n) |
| Comparison sort (`Array.prototype.sort`) | O(n log n) |
| String concatenation in a loop | Often O(n^2) in naive languages, usually fine in V8 (ropes) but use `join` or builders to be safe |

Real performance also depends on cache behavior, allocation and I/O. An O(n) scan of a contiguous array can beat an O(log n) pointer-chasing tree for small n. In interviews, state the time and space complexity and say what you assume about input size. More in [../dsa/README.md](../dsa/README.md).

### 19. What is the difference between compilation, interpretation and JIT compilation?

A compiler translates source to machine code ahead of time (C, Go, Rust). An interpreter executes source or bytecode directly (early Python, shell). A JIT compiler starts by interpreting, profiles hot code and compiles it to machine code at runtime, using observed types to specialize.

V8 runs JavaScript through the Ignition interpreter, then baseline and optimizing compilers (Sparkplug, Maglev, TurboFan in current releases). If an assumption breaks (a function that always received integers now gets a string), the optimized code is discarded (deoptimization). The JVM compiles source to bytecode, interprets it, then compiles hot methods in tiers (C1 and C2). Consequences: warm-up (the first requests and benchmarks are slow), keeping object shapes and types stable in hot paths helps, and ahead-of-time options (GraalVM native image, AWS Lambda SnapStart for Java) trade peak speed for startup.


## Intermediate Level

### 20. What does a context switch cost?

A context switch saves one thread's registers and stack pointer and loads another's. Between processes it also switches the address space (page tables), which can flush TLB entries unless the CPU tags them (PCID). The direct cost is on the order of a few microseconds (approximate, depends on CPU, kernel and mitigations). The larger, indirect cost is cold CPU caches and TLB: the new thread starts with the previous thread's data in the cache.

Practical effects: thousands of threads that all run produce high context-switch rates (`vmstat 1` column `cs`, `pidstat -w`), lower throughput and worse tail latency. Voluntary switches mean threads block on I/O or locks. Involuntary ones mean the scheduler preempted a runnable thread, which signals CPU saturation. Event loops and coroutines avoid kernel switches because switching tasks is a function call.

### 21. How does the OS schedule processes? What are preemption, round robin, priority and starvation?

The scheduler decides which runnable thread gets a CPU. A preemptive scheduler can interrupt a running thread (timer interrupt or a higher-priority wakeup). A cooperative one waits for the thread to yield (JavaScript's event loop, coroutines).

| Policy | Idea | Weakness |
| --- | --- | --- |
| FIFO / FCFS | Run in arrival order | Long job blocks short ones (convoy effect) |
| Round robin | Fixed time slice per task, rotate | Slice too small wastes switches, too large hurts latency |
| Priority | Highest priority first | Starvation of low-priority tasks |
| Shortest job first | Minimizes average wait | Needs run-time prediction, starves long jobs |
| Multilevel feedback queue | Move tasks between queues by behavior | Tuning complexity |

Starvation is prevented by aging (raise priority as waiting time grows). Linux's default scheduler for normal tasks is CFS (before kernel 6.6) and EEVDF (from 6.6), both fair-share designs that track how much CPU each task has received, with `nice` values as weights. Real-time classes (`SCHED_FIFO`, `SCHED_RR`) run above them. In containers, CPU limits use the CFS bandwidth controller, which can throttle a process even when the host has idle cores, producing latency spikes.

### 22. What are the inter-process communication (IPC) mechanisms?

| Mechanism | Characteristics | Typical use |
| --- | --- | --- |
| Pipe / named pipe (FIFO) | Byte stream, one direction, kernel buffer | Shell pipelines, parent-child |
| Unix domain socket | Bidirectional, local only, can pass FDs | Local services (Docker socket, Postgres local socket, nginx to app) |
| TCP/UDP socket | Works across machines | Everything networked |
| Shared memory | Fastest, no copy, needs your own synchronization | Databases, `SharedArrayBuffer`, high-throughput data |
| Message queue (POSIX/SysV, or Kafka, SQS at the system level) | Discrete messages, decouples sender and receiver | Work distribution |
| Signals | Tiny async notification, no payload | Shutdown, reload |
| Files / memory-mapped files | Persistent, simple | Lock files, config, large data |

Node examples: `child_process.fork()` opens an IPC channel with `process.send`, `cluster` workers use the same channel, and `worker_threads` use `MessagePort` (structured clone, with transfer for `ArrayBuffer`s) or shared memory. Choose by copy cost, need for ordering and delivery guarantees, and whether the peers are on one host.

### 23. What are the I/O models: blocking, non-blocking, multiplexing and asynchronous?

| Model | Behavior |
| --- | --- |
| Blocking | The call sleeps until data is ready and copied. One thread per connection. |
| Non-blocking | The call returns immediately with `EAGAIN` if not ready. You must poll. |
| Multiplexing (`select`, `poll`, `epoll`, `kqueue`) | One thread waits on many FDs and is told which are ready, then performs the non-blocking read itself. |
| Asynchronous (Windows IOCP, Linux `io_uring`, POSIX AIO) | You submit the operation and get notified on completion, after the data has been copied. |

The distinction between readiness (multiplexing: "you can read now") and completion (async: "your read finished") is the usual follow-up question. Blocking threads scale to thousands of connections at a memory and context-switch cost. Multiplexed event loops scale to tens or hundreds of thousands of idle connections (the C10K problem and beyond). Regular disk files are always reported ready by `epoll` (and `epoll` refuses them), so event loops cannot use readiness for file I/O and fall back to a thread pool or `io_uring`.

### 24. How do select, poll, epoll and io_uring differ, and how does libuv use them?

- `select`: bitmask of FDs, limited to `FD_SETSIZE` (1024), the kernel and user copy and scan the whole set on each call. O(n).
- `poll`: array of FDs, no hard limit, still O(n) per call.
- `epoll` (Linux): register interest once (`epoll_ctl`), then `epoll_wait` returns only ready FDs. Scales with the number of ready FDs, not total FDs. Supports level-triggered and edge-triggered modes. `kqueue` is the BSD/macOS equivalent.
- `io_uring` (Linux 5.1+): shared submission and completion ring buffers between user and kernel, so many operations can be submitted with few or no system calls. Supports true async file and network I/O. It has had a notable security history, and some container runtimes and cloud sandboxes disable it.

Node uses libuv: sockets, pipes and timers go through the platform poller (`epoll` on Linux, `kqueue` on macOS, IOCP on Windows), all on the event loop thread. File system operations, `dns.lookup` (which calls `getaddrinfo`), and some `crypto` and `zlib` work run on libuv's thread pool (4 threads by default, `UV_THREADPOOL_SIZE` up to 1024). libuv has used `io_uring` for some file operations on Linux in some versions. Check your libuv version before relying on it. The event loop phases, thread pool and `setImmediate` versus `process.nextTick` are covered in [../node/README.md](../node/README.md), and the async patterns in [../javascript/async.md](../javascript/async.md).

### 25. How do containers differ from virtual machines? What are namespaces and cgroups?

A VM virtualizes hardware: a hypervisor runs a full guest OS with its own kernel. A container is an ordinary process (or group) on the host kernel, isolated by two kernel features:

- Namespaces limit what a process can see: `pid`, `net`, `mnt` (filesystem), `uts` (hostname), `ipc`, `user`, `cgroup` and `time`.
- Control groups (cgroups) limit and account for what it can use: CPU, memory, I/O, number of processes.

A container image supplies the filesystem (layers via overlayfs). Containers start in milliseconds and are lightweight, but all share the host kernel, so isolation is weaker than a VM (a kernel exploit affects all). Hence stronger sandboxes such as Firecracker microVMs (used by AWS Lambda and Fargate) and gVisor. Operational points for Node and Java: the memory cgroup limit kills the process (exit 137) when exceeded, set heap limits below the container limit (`--max-old-space-size`, `-XX:MaxRAMPercentage`), CPU quotas throttle rather than hide cores (`os.availableParallelism()` reports usable parallelism in recent Node versions), and PID 1 must handle signals and reap zombies. See [../docker-kubernetes/README.md](../docker-kubernetes/README.md).

### 26. How do file systems, journaling and fsync work, and what does durability require?

A file system maps names to blocks and metadata (inodes). A journaling file system (ext4, XFS, NTFS) first writes intended metadata changes (and optionally data) to a log, so after a crash it replays or discards the log instead of scanning the whole disk. Ext4 by default journals metadata only (`data=ordered`), so file contents can still be lost or torn.

A successful `write()` only means the data reached the OS page cache. It is not durable. `fsync(fd)` asks the kernel to flush the file's data and metadata to the device, `fdatasync` skips non-essential metadata. A newly created file also needs an `fsync` on its parent directory for the directory entry to be durable. Drives may have volatile write caches, so reliable storage relies on flush/FUA commands or power-loss-protected caches.

Databases use this deliberately. A write-ahead log is appended and fsynced at commit (Postgres `synchronous_commit`, `fsync` settings), then data pages are written lazily. `fsync` is slow (about 0.1 to a few ms on SSD, more on HDD, approximate), so systems batch commits (group commit). Safe file replace pattern: write a temp file, `fsync` it, `rename` it over the target (atomic on POSIX), then `fsync` the directory. In Node: `fs.promises.open` then `fh.sync()`. Redis `appendfsync everysec` versus `always` is the same trade-off, see [../redis-caching/README.md](../redis-caching/README.md).

### 27. What do load average and the CPU metrics mean?

On Linux, load average (the three numbers from `uptime`, for 1, 5 and 15 minutes) is an exponentially damped average of tasks that are runnable plus tasks in uninterruptible sleep (usually waiting for disk or NFS). Compare it with the core count: a load of 8 on 8 cores is fully busy, 16 means about 8 tasks are waiting on average. High load with low CPU use points to I/O wait or lock contention (look at state `D` in `ps`). Other systems (BSD, macOS) count only runnable tasks.

CPU time breakdown in `top` or `vmstat`:

| Field | Meaning |
| --- | --- |
| `us` | User-space code |
| `sy` | Kernel (system calls, interrupts, networking) |
| `ni` | Niced processes |
| `id` | Idle |
| `wa` | Idle while waiting for I/O |
| `hi`, `si` | Hardware and software interrupts |
| `st` | Stolen by the hypervisor (noisy neighbor on a VM) |

High `sy` suggests heavy system-call or network activity, high `wa` means a disk bottleneck, and high `st` on cloud instances means you share a CPU, or on burstable AWS instances (T-series) that credits ran out. Per-core view (`mpstat -P ALL 1`) matters for single-threaded programs like Node: one core at 100 percent while the others idle is saturation, even though total CPU shows 12 percent on 8 cores.

### 28. Which Linux commands do you use for troubleshooting? (cheat sheet)

| Goal | Linux/macOS | Windows PowerShell equivalent |
| --- | --- | --- |
| Top CPU/memory processes | `top`, `htop`, `ps aux --sort=-%cpu \| head` | `Get-Process \| Sort CPU -Desc \| Select -First 10` |
| Threads of a process | `top -H -p PID`, `ps -L -p PID` | `(Get-Process -Id PID).Threads.Count` |
| Open files and ports | `lsof -p PID`, `lsof -i :3000` | `Get-NetTCPConnection -LocalPort 3000` |
| Sockets and states | `ss -tanp`, `ss -s` | `netstat -ano`, `Get-NetTCPConnection` |
| System calls | `strace -f -tt -p PID`, `strace -c -p PID` | Process Monitor (Sysinternals) |
| CPU, memory, swap, run queue | `vmstat 1` | `Get-Counter '\Processor(_Total)\% Processor Time'` |
| Disk latency and utilization | `iostat -x 1` | `Get-Counter '\PhysicalDisk(*)\Avg. Disk sec/Read'` |
| Memory | `free -h`, `cat /proc/meminfo` | `Get-CimInstance Win32_OperatingSystem` |
| Disk space and inodes | `df -h`, `df -i`, `du -sh * \| sort -h` | `Get-PSDrive -PSProvider FileSystem` |
| Service logs | `journalctl -u myapp -f --since "1 hour ago"` | `Get-WinEvent -LogName Application -MaxEvents 50` |
| Kernel messages (OOM kills) | `dmesg -T \| grep -i -E "killed process\|oom"` | Event Viewer |
| Network path and DNS | `curl -v`, `dig`, `traceroute`, `tcpdump` | `Test-NetConnection host -Port 443`, `Resolve-DnsName` |
| Per-process I/O, switches | `pidstat -d -w 1` | Resource Monitor |

How to read `vmstat 1`: `r` is the run queue (consistently above the core count means CPU saturation), `b` is blocked tasks, `si`/`so` are swap-in/out (nonzero means memory pressure), `wa` is I/O wait. In `iostat -x`, rising `await` (average latency) with `%util` near 100 on a single disk means the disk is saturated (the meaning of `%util` is weaker for NVMe and arrays, so check latency and queue size). In `free -h`, read the `available` column, not `free`, because the page cache is reclaimable. Use the USE method (Brendan Gregg): for each resource check Utilization, Saturation and Errors.

### 29. How do you diagnose high CPU, a memory leak, too many open files and port already in use?

High CPU:

```bash
top -H -p <pid>                      # which thread is hot; one thread at 100% means a single-threaded bottleneck
node --cpu-prof app.js               # writes a .cpuprofile, open in Chrome DevTools or VS Code
node --inspect app.js                # attach DevTools, record a CPU profile on the live process
perf top -p <pid>                    # native view (Linux), add --perf-basic-prof for JS symbols
```

Check for catastrophic regex backtracking, large synchronous `JSON.parse`/`JSON.stringify`, sync crypto, tight loops, or GC churn (`--trace-gc`). Decide whether it is CPU in user space (`us`) or kernel (`sy`) first.

Memory leak: track `rss` and `heapUsed` over time. Take heap snapshots at two points and diff in DevTools (retained size, "Objects allocated between snapshots"). In production use `--heapsnapshot-signal=SIGUSR2` or `v8.writeHeapSnapshot()` (it pauses the process and can need memory about the heap size, so do it on one instance after removing it from the load balancer). If `heapUsed` is flat but `rss` grows, look at Buffers, native addons, fragmentation, or the allocator. For the JVM, use `jcmd <pid> GC.heap_dump` and Eclipse MAT.

Too many open files (`EMFILE`):

```bash
ulimit -n                             # shell limit
cat /proc/<pid>/limits | grep -i "open files"
ls /proc/<pid>/fd | wc -l             # current count
lsof -p <pid> | awk '{print $5}' | sort | uniq -c   # types: REG, IPv4, pipe ...
ss -tan | awk '{print $1}' | sort | uniq -c         # many CLOSE_WAIT = app is not closing sockets
```

Raise the limit (`LimitNOFILE=65536` in the systemd unit, `--ulimit nofile` in Docker) only after checking for leaks: unclosed streams, missing `res.destroy`, HTTP clients without keep-alive agents, or an unbounded fan-out like `Promise.all` over 100,000 file reads (bound concurrency).

Port already in use (`EADDRINUSE`):

```bash
ss -ltnp | grep :3000          # or: lsof -i :3000
```

```powershell
Get-NetTCPConnection -LocalPort 3000 | Select LocalAddress, State, OwningProcess
Get-Process -Id <OwningProcess>
# or: netstat -ano | findstr :3000
```

Common causes: a previous instance still running, a crash-restart loop, two services configured with the same port, or a socket lingering in `TIME_WAIT` (usually harmless, Node sets `SO_REUSEADDR` on listening sockets). A process hang is diagnosed with `strace -p <pid>` (blocked in `futex`, `epoll_wait`, `read`?) and `ss`/`lsof` for stuck connections.

### 30. What are livelock, starvation and priority inversion?

- Livelock: threads are active, not blocked, but keep reacting to each other and make no progress (two people stepping aside in a corridor, or two transactions retrying at the same instant). Fix with randomized back-off and a tie-breaker.
- Starvation: a thread is perpetually denied a resource because others keep getting it (a reader-preferring lock starving writers, a low-priority task, an unfair lock). Fix with fair locks, aging and bounded queues.
- Priority inversion: a high-priority task waits on a lock held by a low-priority task, which a medium-priority task keeps preempting, so the high-priority task is effectively blocked by the medium one. The Mars Pathfinder lander hit this in 1997 and reset repeatedly. Fix with priority inheritance (the lock holder temporarily runs at the waiter's priority) or priority ceilings. Linux exposes this through `PTHREAD_PRIO_INHERIT` and PI futexes.

In application code, the same patterns appear as retry storms (add jitter), unfair job queues where one tenant monopolizes workers (per-tenant limits), and a slow low-priority consumer holding a shared database connection.

### 31. What are atomic operations and compare-and-swap, and what is memory visibility?

An atomic operation is indivisible: no other thread sees it half-done. Hardware provides them (`LOCK XADD`, `CMPXCHG` on x86). Compare-and-swap (CAS) writes a new value only if the current value equals an expected one, and reports success. It underlies lock-free algorithms:

```text
do {
  old = load(counter)
  new = old + 1
} while (!compareAndSwap(counter, old, new))   // retry if another thread changed it
```

Visibility is a separate problem. Without synchronization, one thread's write may stay in a store buffer or register, or be reordered, so another thread may read a stale value or see writes out of order. The language memory model defines which synchronization actions create a "happens-before" edge that guarantees visibility: in Java, `volatile`, `synchronized`, `Lock`, `Thread.start/join` and the atomic classes. `volatile` gives visibility and ordering but not atomicity of compound actions (`count++` on a volatile is still a race). In JavaScript, `Atomics` operations on shared typed arrays are sequentially consistent. See [question 38](#38-how-do-sharedarraybuffer-and-atomics-work-in-nodejs) and [question 47](#47-what-is-memory-ordering-and-why-does-it-matter).

### 32. What makes code thread-safe, and why is immutability helpful?

Code is thread-safe if it behaves correctly when called from multiple threads without extra caller synchronization. Strategies, from most to least preferred:

1. No shared state: pure functions, per-request objects, thread confinement (`ThreadLocal`, one event loop thread, one actor).
2. Immutable shared state: objects never change after construction (`final` fields and records in Java, `Object.freeze`, copy-on-write). Immutable data needs no locks and is safe to publish.
3. Synchronized access to mutable state: locks, atomics, concurrent collections.

Pitfalls: check-then-act sequences, compound operations on thread-safe collections (`if (!map.containsKey(k)) map.put(k, v)` races, use `putIfAbsent` or `computeIfAbsent`), unsafe publication (leaking `this` from a constructor), and lazy singletons (double-checked locking needs `volatile` in Java). Node has the same shape of problem across `await`, see [question 36](#36-what-is-a-check-then-act-race-across-awaits-in-nodejs-and-how-do-you-fix-it).

### 33. What are the classic concurrency problems: producer-consumer, readers-writers and dining philosophers?

Producer-consumer: producers add to a bounded buffer, consumers remove. Needs mutual exclusion on the buffer, blocking when full (producers wait) and when empty (consumers wait). Solutions: two semaphores (empty slots, filled slots) plus a mutex, a monitor with condition variables, or simply a `BlockingQueue` (Java `ArrayBlockingQueue`). The bound is what gives backpressure. In Node, an async queue or a stream with `highWaterMark` plays the same role.

Readers-writers: many readers may read together, writers need exclusivity. Reader preference can starve writers, writer preference can starve readers, a fair queue avoids both. Use a read-write lock (`ReentrantReadWriteLock`, `StampedLock`) or copy-on-write snapshots.

Dining philosophers: five philosophers, five forks, each needs two. If all pick up the left fork, they deadlock. Fixes: order the forks and always take the lower-numbered first (breaks circular wait), allow at most four at the table (a semaphore), use an arbitrator (waiter), or `tryLock` with back-off. It illustrates the four Coffman conditions from [question 11](#11-what-is-a-deadlock-what-are-the-four-coffman-conditions-and-how-do-you-prevent-or-detect-it).

### 34. How do you size a thread pool? What is Little's law?

Little's law: in a stable system, the average number in the system `L` equals the arrival rate `λ` times the average time in the system `W` (`L = λ × W`). A service handling 200 requests/second with 50 ms average latency has on average 200 × 0.05 = 10 requests in flight. This tells you how many concurrent workers, connections or database connections you need.

Sizing rules of thumb (starting points, then measure):

- CPU-bound work: about the number of cores (cores or cores + 1). More threads only add context switches.
- I/O-bound work: `threads ≈ cores × (1 + wait time / compute time)`. If a task computes 5 ms and waits 45 ms, each core can keep about 10 threads busy.
- Prefer bounded queues so overload produces rejection (HTTP 429/503) rather than unbounded memory and latency.
- Pool size is limited downstream: a database with 100 connections cannot serve 1,000 busy threads. Small connection pools often perform better than large ones.
- Separate pools (bulkheads) so slow calls to one dependency cannot consume all workers.

Node specifics: the libuv pool defaults to 4 threads and is shared by `fs`, `dns.lookup`, `crypto.pbkdf2`, `zlib`, so a burst of slow file operations can delay DNS lookups. For CPU work use a worker pool such as Piscina sized to `os.availableParallelism()`. Java 21 virtual threads change the I/O-bound math, see [../java/README.md](../java/README.md).

### 35. How do async/await and event loops compare with threads?

| | Threads | Event loop with async/await |
| --- | --- | --- |
| Switching | Preemptive, any instruction | Cooperative, only at `await` |
| Data races | Possible anywhere | None inside one synchronous run, but interleaving between awaits |
| Memory per task | Stack (hundreds of KB to MB) | A promise and closure (hundreds of bytes) |
| CPU parallelism | Yes | No, one thread runs JS |
| Blocking call | Blocks one thread | Blocks every request on the loop |
| Debugging | Deadlocks, races, heisenbugs | Async stack traces, unhandled rejections |

Event loops win for many mostly-idle connections (I/O bound, such as API gateways and BFFs). Threads win for CPU-heavy work and for code that blocks in libraries you cannot make async. `async/await` is syntax over promises: each `await` suspends the function and queues its continuation as a microtask once the promise settles. Mixed workloads use both: an event loop front end and worker threads or separate services for CPU work. Detailed event loop behavior is in [../node/README.md](../node/README.md) and [../javascript/async.md](../javascript/async.md).

### 36. What is a check-then-act race across awaits in Node.js, and how do you fix it?

Node runs your JavaScript on one thread, but any `await` lets other requests run. A read, an `await`, then a write on the same state is a race, exactly as with threads. This is a lost update: two withdrawals both read 100 and both succeed.

```js
// race.mjs
const db = new Map([['acct', 100]]);
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function withdrawBad(key, amt) {
  const bal = db.get(key);               // check
  if (bal < amt) throw new Error('insufficient');
  await sleep(10);                       // any await: DB call, network, etc.
  db.set(key, bal - amt);                // act on a stale value
}

class KeyedMutex {                       // per-key promise queue
  #tails = new Map();
  async run(key, fn) {
    const prev = this.#tails.get(key) ?? Promise.resolve();
    const next = prev.then(fn, fn);      // start after the previous task settles
    const tail = next.catch(() => {});
    this.#tails.set(key, tail);
    try { return await next; }
    finally { if (this.#tails.get(key) === tail) this.#tails.delete(key); }
  }
}
const mutex = new KeyedMutex();

async function withdrawGood(key, amt) {
  return mutex.run(key, async () => {
    const bal = db.get(key);
    if (bal < amt) throw new Error('insufficient');
    await sleep(10);
    db.set(key, bal - amt);
  });
}

const bad = await Promise.allSettled([withdrawBad('acct', 80), withdrawBad('acct', 80)]);
console.log('unsafe:', db.get('acct'), bad.map(x => x.status));
db.set('acct', 100);
const good = await Promise.allSettled([withdrawGood('acct', 80), withdrawGood('acct', 80)]);
console.log('safe  :', db.get('acct'), good.map(x => x.status));
```

Output (run with Node 24):

```text
unsafe: 20 [ 'fulfilled', 'fulfilled' ]
safe  : 20 [ 'fulfilled', 'rejected' ]
```

Unsafe: both succeeded, 160 was withdrawn from 100. Safe: the second sees 20 and is rejected. The per-key queue only protects a single process. With several instances (cluster, pods) the same bug returns, so the real fix lives in the datastore: an atomic conditional update (`UPDATE accounts SET balance = balance - 80 WHERE id = $1 AND balance >= 80`), a transaction with `SELECT ... FOR UPDATE`, a version check, or a Redis Lua script. Also guard against duplicate in-flight requests with idempotency keys ([question 53](#53-what-is-idempotency-and-why-is-exactly-once-delivery-an-illusion)).

### 37. How do the event loop, worker_threads, cluster and child_process differ in Node.js?

| | Isolation | Memory | Use for | Communication |
| --- | --- | --- | --- | --- |
| Event loop (main thread) | none | Shared heap | Concurrent I/O | Direct |
| `worker_threads` | Separate V8 isolate and event loop in the same process | Own heap, can share `SharedArrayBuffer` | CPU-heavy JS (image processing, parsing, hashing) | `postMessage` (structured clone, transferables), shared memory |
| `cluster` | Separate processes, same script | Separate | Use all cores for an HTTP server, crash isolation | IPC channel, shared listening socket |
| `child_process` | Separate process, any program | Separate | Run external programs (ffmpeg, git, Python) | stdio pipes, IPC with `fork` |

`cluster` is simple, but in containers and Kubernetes it is usually better to run one Node process per container and scale pods, so the platform handles restarts and CPU limits. Worker threads are not free: each has its own heap (tens of MB) and startup cost, so reuse them through a pool. Posting large objects copies them, so transfer `ArrayBuffer`s or share memory. Worker threads do not help I/O-bound work, because the event loop already handles it. See [../node/README.md](../node/README.md).

### 38. How do SharedArrayBuffer and Atomics work in Node.js?

`SharedArrayBuffer` (SAB) is memory that several worker threads can map. Ordinary reads and writes on it have no atomicity or ordering guarantees, so you need `Atomics` for counters, flags and locks. `Atomics.add/sub/and/or/xor/exchange/compareExchange/load/store` are atomic and sequentially consistent, and `Atomics.wait/notify` let a thread sleep until another wakes it (`wait` blocks the thread, so use it in workers, or `Atomics.waitAsync` where available).

```js
// counter.mjs
import { Worker, isMainThread, workerData } from 'node:worker_threads';

if (isMainThread) {
  const sab = new SharedArrayBuffer(8);
  const view = new Int32Array(sab);              // [0] plain increments, [1] atomic increments
  const N = 4, ITER = 100000;
  const workers = Array.from({ length: N }, () =>
    new Worker(new URL(import.meta.url), { workerData: { sab, ITER } }));
  await Promise.all(workers.map(w => new Promise(r => w.on('exit', r))));
  console.log('expected      :', N * ITER);
  console.log('plain  (racy) :', view[0]);
  console.log('Atomics.add   :', Atomics.load(view, 1));
} else {
  const view = new Int32Array(workerData.sab);
  for (let i = 0; i < workerData.ITER; i++) {
    view[0]++;                                   // read-modify-write, not atomic
    Atomics.add(view, 1, 1);                     // atomic
  }
}
```

Output from one run (the racy value varies on every run and machine):

```text
expected      : 400000
plain  (racy) : 246288
Atomics.add   : 400000
```

`Atomics.compareExchange` builds a spinlock or mutex on a SAB, and `Atomics.wait/notify` lets it sleep instead of spinning. In browsers, SABs require cross-origin isolation headers (COOP and COEP). Node has no such restriction.

### 39. How do you block the Node.js event loop, and how do you detect it?

Anything synchronous that runs long stops all other requests, timers and I/O callbacks: `JSON.parse` of a 50 MB body, `*Sync` file or crypto calls (`pbkdf2Sync`), a catastrophic regex (ReDoS), a big `for` loop, large array sorting or deep cloning, and heavy template rendering. The symptom is high p99 latency with low CPU on other cores, health-check timeouts and unresponsive timers.

Detect lag with `perf_hooks.monitorEventLoopDelay` (a histogram in nanoseconds) and `performance.eventLoopUtilization()`:

```js
// lag.mjs
import { monitorEventLoopDelay } from 'node:perf_hooks';

const h = monitorEventLoopDelay({ resolution: 10 });
h.enable();
setTimeout(() => { const end = Date.now() + 300; while (Date.now() < end); }, 50); // blocks ~300 ms
setTimeout(() => {
  h.disable();
  const ms = n => (n / 1e6).toFixed(1);
  console.log('min', ms(h.min), 'mean', ms(h.mean), 'p99', ms(h.percentile(99)), 'max', ms(h.max), 'ms');
}, 800);
```

Output from one run (exact numbers vary):

```text
min 10.7 mean 28.6 p99 299.9 max 299.9 ms
```

In production, export the p99 and max of this histogram and alert on them, and find the culprit with `node --cpu-prof` or a flame graph (Clinic.js, 0x). Fixes: move CPU work to `worker_threads`, stream and chunk large payloads, split loops with `setImmediate` to yield, use async APIs, limit input sizes, and use a safe regex engine such as RE2 for untrusted patterns.

### 40. What is AsyncLocalStorage and why use it?

`AsyncLocalStorage` (`node:async_hooks`) keeps context that follows an asynchronous call chain, like thread-local storage does for threads. Use it for request IDs, trace IDs, tenant and user context, and per-request loggers without passing parameters everywhere.

```js
import { AsyncLocalStorage } from 'node:async_hooks';
const als = new AsyncLocalStorage();

function log(msg) { console.log(`[${als.getStore()?.reqId ?? '-'}] ${msg}`); }

async function handler(reqId) {
  await als.run({ reqId }, async () => {
    log('start');
    await new Promise(r => setTimeout(r, 10));
    log('after await');          // same reqId, even with interleaved requests
  });
}
await Promise.all([handler('a1'), handler('b2')]);
```

Caveats: context is lost when code crosses callback APIs that are not promise or async-resource aware (some older libraries, native callbacks, connection pools that reuse a callback created in another context), so test it. It adds a small overhead. Never stash mutable shared state in it. OpenTelemetry's Node context manager is built on it.

### 41. What are the key Java concurrency concepts an interviewer expects?

This guide does not repeat the Java material, which is in [../java/README.md](../java/README.md). The map for revision:

| Topic | One-line answer |
| --- | --- |
| Java Memory Model | Defines happens-before. Without it, visibility and ordering are not guaranteed. |
| `synchronized` | Intrinsic monitor: mutual exclusion plus visibility, reentrant, not interruptible. |
| `volatile` | Visibility and ordering for one variable, not atomic compound actions. |
| `ReentrantLock` | Explicit lock with `tryLock`, timeouts, interruptible waits, fairness option, multiple `Condition`s. Always unlock in `finally`. |
| `ConcurrentHashMap` | Fine-grained or lock-free updates (CAS plus per-bin locks), atomic `compute`/`merge`. No null keys or values. |
| `ExecutorService` | Pools threads and queues tasks. Know bounded queues and rejection policies. |
| `CompletableFuture` | Composable async pipelines (`thenApply`, `thenCompose`, `allOf`). Pass an executor, and handle exceptions with `exceptionally` or `handle`. |
| Virtual threads (Java 21) | Cheap JVM-scheduled threads, write blocking code at scale. Watch pinning in `synchronized` blocks (improved in newer releases) and avoid pooling them. |

### 42. How does garbage collection work? Compare reference counting, mark-sweep and generational collection.

- Reference counting: each object counts its references and is freed when the count hits zero. Reclaims promptly and incrementally but cannot free cycles, and costs on every pointer update. CPython uses it plus a cycle collector, Swift uses ARC.
- Mark-sweep: starting from roots (stacks, globals), mark reachable objects, then sweep the rest. Handles cycles. It pauses the program unless made concurrent or incremental. It fragments memory, so mark-compact or copying phases move live objects together.
- Copying (semi-space): copy live objects to a new space and discard the old one. Cost is proportional to live data, which suits young objects.
- Generational: most objects die young (the generational hypothesis), so collect a small young generation often and cheaply, and promote survivors to an old generation collected rarely. A write barrier tracks old-to-young references.

V8 uses a generational design: a young-generation scavenger (copying) and an old-generation mark-sweep-compact with concurrent and incremental marking to shorten pauses. The JVM offers G1 (default), ZGC and Shenandoah (low pause, mostly concurrent) and Parallel (throughput). Go uses a concurrent, non-generational mark-sweep. Trade-offs to state: throughput versus pause time versus memory overhead. Tuning questions usually come down to allocation rate and heap sizing. In Node, `--max-old-space-size`, `--trace-gc` and heap snapshots are the tools.

### 43. What causes a stack overflow, and what are tail calls?

Each function call pushes a frame on the thread's fixed-size stack. Unbounded or very deep recursion exhausts it: `RangeError: Maximum call stack size exceeded` in JavaScript, `StackOverflowError` in Java, a segfault in C. Fixes: convert recursion to iteration with an explicit stack or queue, bound the depth, or process large trees in chunks. Be careful with recursive algorithms on user-controlled input (deeply nested JSON, ASTs), which is also a denial-of-service vector.

A tail call is a call that is the last action of a function (`return f(x)`). A compiler can reuse the current frame (tail call optimization), so recursion runs in constant stack space. Scheme and many functional languages guarantee it. ECMAScript 2015 specifies proper tail calls, but only Safari's engine implements them. V8 (Node and Chrome) does not, and neither does Java, so do not rely on it. Use loops, or a trampoline (return a thunk that a loop keeps calling).

### 44. How do clocks and time zones work, and what are the pitfalls?

- Wall clock (`Date.now()`, `System.currentTimeMillis()`, `CLOCK_REALTIME`) tells calendar time. It can jump backward or forward through NTP corrections, manual changes, VM pauses and leap seconds. Never use it to measure elapsed time.
- Monotonic clock (`performance.now()`, `process.hrtime.bigint()`, `System.nanoTime()`, `CLOCK_MONOTONIC`) only moves forward at a steady rate and is the right tool for durations, timeouts and rate limiters. Its value has no calendar meaning and is not comparable between machines.
- NTP keeps clocks within roughly milliseconds on a LAN and tens of milliseconds over the internet (approximate). It usually slews (gently speeds or slows) small errors and steps large ones. AWS offers the Amazon Time Sync Service for instances.
- Leap seconds: UTC occasionally inserts a second (27 since 1972, the last on 31 December 2016). Unix time pretends days have exactly 86,400 seconds, so a leap second repeats or smears. Cloud providers commonly smear it over hours. Standards bodies voted in 2022 to stop leap seconds by 2035.
- Time zones and DST: offsets change by political decision, days may have 23 or 25 hours, and some local times do not exist or occur twice. Store instants in UTC (ISO 8601 with `Z`, or `timestamptz` in Postgres), store the user's IANA zone name (`Asia/Kolkata`, not `+05:30`) separately, and convert only for display. For a future event at a local wall time (a meeting at 9:00 in Berlin), store local time plus zone, because the UTC instant can shift if rules change. Use `Intl.DateTimeFormat`, `Temporal` (where available) or a library (Luxon, date-fns-tz), and avoid `new Date('2026-03-08 02:30')` style ambiguous parsing.


## Advanced Level

### 45. How do CPU caches and cache lines affect performance?

CPUs are much faster than main memory, so they keep recent data in a hierarchy: per-core L1 (tens of KB) and L2 (hundreds of KB to a few MB), and a shared L3 (tens of MB). Data moves between levels in cache lines, typically 64 bytes on x86 and many ARM cores (some ARM designs use 128).

Consequences:

- Spatial locality: iterating a contiguous array is fast because each fetched line serves several elements and the hardware prefetcher guesses the next. Linked lists and pointer-heavy object graphs miss the cache on every hop.
- Temporal locality: reusing recent data keeps it in cache. Blocking (tiling) loops exploit it.
- Layout: a struct-of-arrays can beat an array-of-structs when a loop touches only one field. In JavaScript, typed arrays are contiguous, arrays of objects are not.
- Row-major versus column-major traversal of a 2D array can differ by several times in speed for the same Big-O.

This is why an O(n) scan of a small array often beats an O(log n) pointer-based structure, and why microbenchmarks that fit in cache mislead. Approximate costs are in [question 57](#57-what-latency-numbers-should-every-programmer-know).

### 46. What is false sharing?

Cores keep caches coherent per cache line (MESI-style protocols). If two threads write different variables that sit on the same 64-byte line, each write invalidates the other core's copy, and the line ping-pongs between cores even though the data is logically independent. Throughput drops, sometimes by several times, with no lock involved.

Typical cases: per-thread counters stored next to each other in an array, or a producer index and consumer index in one queue object. Fix by padding or aligning hot variables to separate lines: Java `@jdk.internal.vm.annotation.Contended` (used inside `LongAdder` and `ConcurrentHashMap` cells) and manual padding fields, C++ `alignas(64)`, Go padding fields. In Node with a `SharedArrayBuffer`, give each worker its own slot spaced 16 `Int32` elements (64 bytes) apart instead of adjacent indexes, then sum the slots when reading. Detect it with `perf c2c` on Linux, or by observing that per-thread throughput falls as threads are added.

### 47. What is memory ordering, and why does it matter?

Compilers and CPUs reorder and buffer memory operations for speed, as long as a single thread cannot tell. Other threads can. A classic example:

```text
Thread A: data = 42; ready = true;
Thread B: if (ready) use(data);   // may see ready == true and data == 0 without ordering
```

Hardware differs: x86 has a relatively strong model (total store order: stores are not reordered with other stores, but a store can be delayed past a later load), while ARM and POWER allow more reordering. Code that works on x86 can break on ARM (Graviton, Apple silicon), a real concern when migrating AWS fleets.

You do not program fences by hand in most languages. You use synchronization that creates happens-before edges: Java `volatile`, locks and `java.util.concurrent`, C++ `std::atomic` with memory orders (`relaxed`, `acquire`, `release`, `seq_cst`), and JavaScript `Atomics` (sequentially consistent). Acquire/release means: a release store makes all earlier writes visible to any thread that does an acquire load of that same variable and sees the stored value. Broken double-checked locking (a non-volatile lazy singleton) is the classic interview bug: another thread can see a non-null reference to an object whose fields are not yet initialized.

### 48. What is NUMA?

In a Non-Uniform Memory Access system (multi-socket servers, and some large single-socket chips), each CPU socket has local memory, and reaching another socket's memory takes longer (often 1.5 to 2 times the latency, approximate). The OS tries to allocate memory near the CPU that runs the thread, but it can place threads and memory badly.

For most web applications this is invisible, because cloud instances are usually small or the hypervisor hides it. It matters for large databases and JVMs on big instances: pin processes to a node (`numactl --cpunodebind=0 --membind=0`), keep a process within one node when possible, use `-XX:+UseNUMA` for the JVM, and check `numastat` and `lscpu`. Interview answer: know what it is, why remote access is slower, and that the first move is to keep a thread and its memory on the same node.

### 49. What are the actor model and CSP, and how do they compare with shared memory?

Both avoid shared mutable state by communicating through messages.

- Actor model (Erlang/OTP, Akka, Orleans): each actor owns private state and a mailbox, processes one message at a time, and can send messages, create actors and change behavior. Senders do not wait for receivers (asynchronous, addressed by actor identity). Failure is handled by supervision trees ("let it crash"). Location transparency allows actors across machines.
- CSP (Communicating Sequential Processes: Go channels, Clojure core.async): independent routines communicate over typed channels, and the channel is the named entity, not the process. Channels can be unbuffered (sender and receiver rendezvous, which gives natural synchronization) or buffered (bounded, giving backpressure). `select` waits on several channels.

Mailboxes in actors are usually unbounded by default, so a slow actor can run out of memory, while a bounded channel blocks the sender. Both still have deadlocks (two actors awaiting each other) and ordering questions. In Node, workers with `postMessage` and `MessageChannel` resemble actors, a single async function consuming an async queue behaves like one, and `EventEmitter` is not an actor because handlers run inline. Kafka consumers with a partition key (one partition, one consumer, in-order processing) and per-key queues like the one in [question 36](#36-what-is-a-check-then-act-race-across-awaits-in-nodejs-and-how-do-you-fix-it) apply the same idea: serialize per entity.

### 50. What are lock-free and wait-free data structures, and what is the ABA problem?

Lock-free means that some thread always makes progress even if others are suspended, typically through CAS retry loops. Wait-free means every thread finishes in a bounded number of steps. Blocking structures can stall everyone if the lock holder is descheduled (or hits a long GC pause).

Examples: Java `AtomicLong`, `LongAdder` (striped cells to cut contention), `ConcurrentLinkedQueue`, `ConcurrentSkipListMap`, the LMAX Disruptor ring buffer (single writer, pre-allocated slots, padded sequences to avoid false sharing), and Treiber stacks.

The ABA problem: a thread reads value A, gets descheduled, other threads change A to B and back to A (possibly freeing and reusing a node), and the first thread's CAS succeeds although the structure changed underneath. Fixes: tag pointers with a version counter (`AtomicStampedReference` in Java), hazard pointers or epoch-based reclamation (C++), or rely on a garbage collector that will not reuse a node while it is referenced.

Lock-free is not automatically faster. Under high contention, CAS retries burn CPU, and a simple lock or sharded design can win. They are also hard to write correctly, so use library implementations.

### 51. What is the difference between optimistic and pessimistic concurrency control?

Pessimistic: assume conflicts, lock first. `SELECT ... FOR UPDATE` in SQL, mutexes. Safe under high contention, but holds locks (blocking, deadlock risk, lock waits grow with latency).

Optimistic: assume conflicts are rare, do the work without locks, and validate at commit. If someone else changed the data, retry or fail. Typical forms are a version column or `ETag`:

```sql
UPDATE orders
SET status = 'PAID', version = version + 1
WHERE id = $1 AND version = $2;      -- 0 rows updated means someone else won, re-read and retry
```

Other forms: compare-and-swap in memory, MongoDB's `findOneAndUpdate` with a version filter, DynamoDB conditional writes (`ConditionExpression`, see [../aws/dynamodb.md](../aws/dynamodb.md)), HTTP `If-Match`, and Postgres `SERIALIZABLE` isolation (which aborts conflicting transactions, so callers must retry on SQLSTATE `40001`).

Choose optimistic for read-mostly or low-conflict data, and pessimistic (or a single-writer queue per key) for hot rows such as an inventory counter or an account balance where retries would pile up. Isolation levels, MVCC and locking details are in [../sql/README.md](../sql/README.md).

### 52. What are the pitfalls of distributed locks?

A distributed lock (Redis, ZooKeeper, etcd, a database row, DynamoDB conditional write) guards a resource across processes. Pitfalls:

- Lock expiry: locks need a TTL (lease) so a crashed holder does not block forever. If the holder pauses (GC pause, VM stall, slow network) beyond the TTL, another client takes the lock, then the first resumes and both believe they hold it.
- Clock and timing assumptions: algorithms that depend on bounded clock drift and bounded delays (Redlock is the well-known debated case) can fail when those bounds break.
- Release errors: releasing a lock someone else now holds. Store a unique token and release only if the token matches, atomically (a Lua script with compare-and-delete in Redis).
- Fencing tokens: the lock service issues an increasing number with each grant, and the protected resource rejects writes carrying an older number. This is the only mechanism that makes a lease-based lock safe against pauses, and it requires the resource to participate.
- Failover: asynchronous replication can lose a lock when a Redis primary fails before replicating it.
- Wrong tool: often you do not need a lock. Prefer idempotent operations, a conditional write, a unique constraint, or a single consumer per partition.

```text
SET lock:order:42 <random-token> NX PX 30000     # acquire with a 30 s lease
-- release only if the token still matches (atomic, in a Lua script):
if redis.call('get', KEYS[1]) == ARGV[1] then return redis.call('del', KEYS[1]) else return 0 end
```

Use a lock for efficiency (avoid duplicate work), where an occasional double execution is tolerable, and fencing or database constraints for correctness. Implementation details are in [../redis-caching/README.md](../redis-caching/README.md).

### 53. What is idempotency, and why is exactly-once delivery an illusion?

An operation is idempotent if repeating it has the same effect as doing it once (`PUT /users/1`, `SET x = 5`, delete by ID). `POST /payments` is not, and `counter += 1` is not.

Networks lose requests and responses. A client that times out cannot tell whether the server did the work, so it must either retry (possible duplicates, "at-least-once") or not retry (possible loss, "at-most-once"). A system cannot guarantee both with an unreliable network, so "exactly-once delivery" is not achievable end to end. What systems provide is exactly-once effect: at-least-once delivery plus idempotent processing. Kafka's "exactly-once semantics" holds within Kafka (idempotent producer plus transactions with read-process-write to Kafka topics). It does not cover your external database call or an email.

Implementation: the client sends an idempotency key (a UUID per logical operation). The server stores the key with the result in the same transaction as the business write, protected by a unique constraint, and returns the stored result for repeats. Consumers deduplicate by message ID, or use the outbox pattern (write the event in the same database transaction, publish afterward) and an inbox table. Keep keys long enough to cover the retry window, and handle concurrent duplicates (second request arrives while the first is in progress). Payment specifics are in [../payments/README.md](../payments/README.md), and system-level patterns in [../system-design/README.md](../system-design/README.md).

### 54. What is backpressure, and how do you implement it?

Backpressure is a signal from a slow consumer to a fast producer to slow down, so buffers do not grow without bound. Without it, memory grows, latency rises (queues full of stale work) and the process eventually dies.

Techniques: bounded queues (block or reject when full), pull-based consumption (the consumer asks for the next item), credit-based flow control (TCP windows, HTTP/2 streams, reactive streams `request(n)`), concurrency limits, and load shedding (respond 429 or 503 with `Retry-After`, drop low-priority work).

In Node, `writable.write()` returns `false` when the internal buffer exceeds `highWaterMark`, and the producer should wait for `'drain'`. `stream.pipeline` and `for await` over a readable handle this for you:

```js
import { pipeline } from 'node:stream/promises';
import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';

await pipeline(createReadStream('big.log'), createGzip(), createWriteStream('big.log.gz'));
```

Common mistakes: `Promise.all(items.map(fetch))` over a huge array (unbounded concurrency, use a limiter such as `p-limit` or process in batches), reading a whole file with `readFile` instead of a stream, unbounded in-memory job arrays, and queue consumers that ack before finishing. Put limits at every hop: ingress rate limits, a bounded worker queue, and connection pool limits.

### 55. How do logical clocks and vector clocks order events in distributed systems?

Physical clocks across machines cannot be perfectly synchronized, so timestamps cannot reliably order events from different nodes. Logical clocks capture causality ("happened-before") instead.

- Lamport clock: each node keeps a counter, increments it on each event, attaches it to messages, and on receipt sets its counter to `max(local, received) + 1`. If A happened before B, then `L(A) < L(B)`. The converse is not true: `L(A) < L(B)` does not prove causality, and it cannot detect concurrency.
- Vector clock: each node keeps a vector of counters, one per node. On send, attach the vector, on receive take the element-wise maximum then increment your own entry. Compare two vectors: if all entries are less than or equal and one is smaller, A happened before B. If neither dominates, the events are concurrent (a conflict to resolve). Dynamo-style stores used these to detect conflicting writes, and the cost is vector size growing with the number of writers.
- Hybrid logical clocks (HLC) combine physical time with a logical counter (CockroachDB, MongoDB). Google Spanner's TrueTime exposes clock uncertainty and waits it out to get external consistency.

Practical rules: use a per-entity version or sequence number from one authority where you can, do not resolve conflicts with "last write wins" by wall clock unless losing writes is acceptable (clock skew will make you lose the newest one), and use CRDTs or application-level merging when concurrent writes are expected. More on consistency models in [../system-design/README.md](../system-design/README.md).

### 56. How do you tell whether a workload is CPU-bound or I/O-bound, and how do you profile it?

Look at where the time goes while the system is under realistic load.

| Observation | Likely cause |
| --- | --- |
| Cores near 100 percent in `us`, latency rises with load | CPU-bound. Profile and optimize or scale out. |
| Low CPU, high `wa`, disk `await` high | Disk-bound. Check queries, indexes, logging volume, fsync. |
| Low CPU, low disk, latency high | Waiting on network or locks: slow dependencies, connection pool exhaustion, lock contention. |
| One core at 100 percent, others idle | Single-threaded bottleneck (Node event loop, one hot thread). |
| High `sy` | System-call or network heavy (many small reads, writes, context switches). |
| High `st` | Noisy neighbor or exhausted CPU credits. |

Tools: sampling CPU profilers and flame graphs (`node --cpu-prof`, `perf`, async-profiler for the JVM, Chrome DevTools), tracing (OpenTelemetry spans show time spent waiting on each dependency), `performance.eventLoopUtilization()` for Node (close to 1 means the loop is the bottleneck), and wait-time views (`pg_stat_activity` wait events, `EXPLAIN ANALYZE`). Rules: measure first, find the biggest block on the flame graph, fix, re-measure. Profile in production-like conditions, because JIT warm-up, caches and data volume change the result. Amdahl's law bounds what any one fix can give.

### 57. What latency numbers should every programmer know?

The table gives rough orders of magnitude based on the well-known "latency numbers every programmer should know" list. They are approximate, hardware-dependent, and change over time. Use them for reasoning about ratios, not for precise predictions.

| Operation | Approximate time |
| --- | --- |
| CPU cycle (3 GHz) | 0.3 ns |
| L1 cache reference | 1 ns |
| Branch mispredict | 3 to 5 ns |
| L2 cache reference | 3 to 5 ns |
| Mutex lock/unlock (uncontended) | 20 to 25 ns |
| Main memory reference | 50 to 100 ns |
| System call (simple) | 100 ns to 1 microsecond |
| Compress 1 KB with a fast codec | 2 to 3 microseconds |
| NVMe SSD random read | 10 to 100 microseconds |
| Read 1 MB sequentially from RAM | 10 to 50 microseconds |
| Round trip within the same data center or AZ | 0.2 to 1 ms |
| SSD sync write (`fsync`) | 0.1 to several ms |
| Read 1 MB sequentially from SSD | 0.1 to 1 ms |
| HDD seek | 5 to 10 ms |
| Round trip across AWS regions on one continent | 10 to 100 ms |
| Round trip across continents | 100 to 300 ms |

Main takeaways: memory is about 100 times slower than L1, a network call inside a data center is thousands of times slower than a memory read, and a cross-region call is a million times slower. So batch network calls, cache close to the caller, avoid sequential awaits for independent calls (`Promise.all`, with limits), and minimize round trips.

### 58. A service has p99 latency spikes every few minutes while average latency is fine. How do you investigate?

Start by finding the period and scope, then work through resources with the USE method (utilization, saturation, errors). Candidates, with how to check each:

1. Garbage collection pauses: `node --trace-gc`, JVM GC logs, correlate pause timestamps with spikes. Look at allocation rate and heap size.
2. Event loop blocked: `monitorEventLoopDelay` p99 and max ([question 39](#39-how-do-you-block-the-nodejs-event-loop-and-how-do-you-detect-it)). A periodic job, cache refresh, or large JSON parse on a timer is typical, and the period often matches a `setInterval` or cron.
3. CPU throttling in containers: check cgroup `cpu.stat` (`nr_throttled`, `throttled_usec`), or the Kubernetes throttling metric. Tiny CPU limits with bursty work create latency spikes at low average CPU.
4. Noisy neighbors or burst credits: `st` in `top`, CloudWatch `CPUCreditBalance` on T instances.
5. Connection pool exhaustion or queueing: pool wait time metrics, database `pg_stat_activity`, slow queries, lock waits, autovacuum or checkpoints on the database.
6. Disk stalls: `iostat -x` await spikes, log rotation, `fsync` from a database checkpoint.
7. Network: retransmits (`ss -ti`, `nstat`), DNS resolution (`dns.lookup` uses the 4-thread libuv pool, so slow DNS can delay file I/O), TLS handshakes after idle keep-alive timeouts, load balancer idle timeout shorter than the client's keep-alive.
8. Memory pressure: swap activity, page cache eviction, an OOM-killed worker restarting (cold JIT and caches after restart).
9. Retries and thundering herds: synchronized cache expiry (add jitter), client retries amplifying load.

Use distributed traces to see which span grows in a slow request, and compare with a fast one. Record percentiles (p50, p95, p99, max) rather than averages, and check for coordinated omission in load tests. Fix the cause, then confirm the spike pattern disappears in the metrics.
