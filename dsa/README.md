# Data Structures and Algorithms Interview Questions

Questions and answers on data structures and algorithms, with JavaScript implementations. Each solution states its time and space complexity. Code samples were run with Node.js and the outputs in the comments were checked.

## Table of Contents

- [Fundamentals](#fundamentals)
  - [1. What are time complexity and space complexity?](#1-what-are-time-complexity-and-space-complexity)
  - [2. What is the Big-O of common JavaScript operations?](#2-what-is-the-big-o-of-common-javascript-operations)
  - [3. What is recursion, and how does memoization help?](#3-what-is-recursion-and-how-does-memoization-help)
  - [4. How does a hash table work?](#4-how-does-a-hash-table-work)
- [Arrays and Strings](#arrays-and-strings)
  - [5. How does a dynamic array work?](#5-how-does-a-dynamic-array-work)
  - [6. What is the two-pointer technique?](#6-what-is-the-two-pointer-technique)
  - [7. What is the sliding window technique?](#7-what-is-the-sliding-window-technique)
  - [8. What are prefix sums and how are they used?](#8-what-are-prefix-sums-and-how-are-they-used)
  - [9. How do you solve maximum subarray (Kadane) and merge intervals?](#9-how-do-you-solve-maximum-subarray-kadane-and-merge-intervals)
- [Linked Lists](#linked-lists)
  - [10. How is a singly linked list implemented?](#10-how-is-a-singly-linked-list-implemented)
  - [11. What are the classic linked list problems?](#11-what-are-the-classic-linked-list-problems)
- [Stacks and Queues](#stacks-and-queues)
  - [12. What is a stack?](#12-what-is-a-stack)
  - [13. What is a queue, and how do you build an O(1) queue in JavaScript?](#13-what-is-a-queue-and-how-do-you-build-an-o1-queue-in-javascript)
  - [14. What are monotonic stack and deque problems?](#14-what-are-monotonic-stack-and-deque-problems)
- [Trees](#trees)
  - [15. What is a binary tree, and what are its traversals?](#15-what-is-a-binary-tree-and-what-are-its-traversals)
  - [16. What is a binary search tree (BST)?](#16-what-is-a-binary-search-tree-bst)
  - [17. What is a heap, and how do you solve top-K problems?](#17-what-is-a-heap-and-how-do-you-solve-top-k-problems)
  - [18. What is a trie?](#18-what-is-a-trie)
- [Graphs](#graphs)
  - [19. How do you represent a graph and traverse it with BFS and DFS?](#19-how-do-you-represent-a-graph-and-traverse-it-with-bfs-and-dfs)
  - [20. How does topological sort work?](#20-how-does-topological-sort-work)
  - [21. How does Dijkstra's algorithm find shortest paths?](#21-how-does-dijkstras-algorithm-find-shortest-paths)
  - [22. What is the Bellman-Ford algorithm?](#22-what-is-the-bellman-ford-algorithm)
  - [23. What is Union-Find (disjoint set)?](#23-what-is-union-find-disjoint-set)
  - [24. How does Kruskal's algorithm build a minimum spanning tree?](#24-how-does-kruskals-algorithm-build-a-minimum-spanning-tree)
- [Sorting and Searching](#sorting-and-searching)
  - [25. What are the common sorting algorithms?](#25-what-are-the-common-sorting-algorithms)
  - [26. How does binary search work?](#26-how-does-binary-search-work)
  - [27. What are common binary search variants?](#27-what-are-common-binary-search-variants)
- [Algorithm Paradigms](#algorithm-paradigms)
  - [28. What is dynamic programming, and what are the common patterns?](#28-what-is-dynamic-programming-and-what-are-the-common-patterns)
  - [29. What are greedy algorithms?](#29-what-are-greedy-algorithms)
  - [30. What is backtracking?](#30-what-is-backtracking)
  - [31. What are the common bit manipulation techniques?](#31-what-are-the-common-bit-manipulation-techniques)
- [Advanced Data Structures and Algorithms](#advanced-data-structures-and-algorithms)
  - [32. What are segment trees and Fenwick trees?](#32-what-are-segment-trees-and-fenwick-trees)
  - [33. What are the main string matching algorithms?](#33-what-are-the-main-string-matching-algorithms)
  - [34. What are common matrix problems?](#34-what-are-common-matrix-problems)
  - [35. How do you design an LRU cache?](#35-how-do-you-design-an-lru-cache)
  - [36. How do you design an LFU cache?](#36-how-do-you-design-an-lfu-cache)

---

## Fundamentals

### 1. What are time complexity and space complexity?

**Time complexity** describes how the number of operations grows with input size `n`. **Space complexity** describes how much extra memory an algorithm needs (not counting the input). Both are usually stated for the worst case in Big-O notation, which drops constants and lower-order terms.

| Class | Name | Typical example |
|-------|------|-----------------|
| O(1) | Constant | Array index, Map lookup (average) |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | Single scan |
| O(n log n) | Linearithmic | Merge sort, heap sort |
| O(n²) | Quadratic | Nested loops over the same input |
| O(2ⁿ) | Exponential | Naive Fibonacci, subsets |
| O(n!) | Factorial | Permutations |

**Amortized** cost averages over a sequence of operations. `array.push` is O(1) amortized: most pushes are O(1), and an occasional resize costs O(n).

Recursion uses stack space: a recursion of depth `d` costs O(d) space.

```javascript
// O(1)
const first = (arr) => arr[0];

// O(n)
function indexOf(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

// O(log n): the problem size halves each iteration
function countHalvings(n) {
  let steps = 0;
  while (n > 1) {
    n = Math.floor(n / 2);
    steps++;
  }
  return steps;
}

// O(n²): all pairs
function hasDuplicatePair(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) return true;
    }
  }
  return false;
}

console.log(countHalvings(1024)); // 10
console.log(hasDuplicatePair([1, 2, 3, 2])); // true
```

### 2. What is the Big-O of common JavaScript operations?

Complexities below are what the language specification and mainstream engines (V8) give in practice. Engines may optimize special cases, so treat them as general guidance.

| Operation | Complexity | Note |
|-----------|------------|------|
| `arr[i]`, `arr.length` | O(1) | |
| `arr.push`, `arr.pop` | O(1) amortized | |
| `arr.shift`, `arr.unshift` | O(n) | Re-indexes every element; avoid for queues |
| `arr.splice`, `arr.slice`, `arr.concat`, spread | O(n) | Copies or shifts elements |
| `arr.indexOf`, `includes`, `find` | O(n) | |
| `arr.sort` | O(n log n) | Stable since ES2019; the default comparator sorts as strings |
| `Map` / `Set`: `get`, `set`, `has`, `delete` | O(1) average | Iteration is in insertion order |
| Object property lookup | O(1) average | Integer-like keys are ordered first |
| `str[i]`, `str.length` | O(1) | Strings are immutable |
| `str.slice`, `concat`, `split`, `includes` | O(n) | |

Common traps:

```javascript
console.log([10, 9, 1].sort());              // [1, 10, 9]  (string order)
console.log([10, 9, 1].sort((a, b) => a - b)); // [1, 9, 10]

// O(n²) hidden in a loop: includes is O(n)
function uniqueSlow(arr) {
  const out = [];
  for (const x of arr) if (!out.includes(x)) out.push(x);
  return out;
}

// O(n) with a Set
const uniqueFast = (arr) => [...new Set(arr)];

console.log(uniqueSlow([1, 2, 2, 3])); // [1, 2, 3]
console.log(uniqueFast([1, 2, 2, 3])); // [1, 2, 3]
```

### 3. What is recursion, and how does memoization help?

A recursive function needs a **base case** that stops the recursion and a **recursive case** that moves toward the base case. Each call adds a stack frame, so very deep recursion throws `RangeError: Maximum call stack size exceeded` (roughly 10,000 frames in typical engines). JavaScript engines do not perform tail-call optimization in practice.

**Memoization** caches results of calls with the same arguments, which turns exponential overlapping-subproblem recursion into polynomial time.

```javascript
// O(n) time, O(n) stack
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

// O(2^n) time: recomputes the same subproblems
function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

// O(n) time, O(n) space: memoized
function fibMemo(n, memo = new Map()) {
  if (n <= 1) return n;
  if (memo.has(n)) return memo.get(n);
  const value = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  memo.set(n, value);
  return value;
}

// O(n) time, O(1) space: iterative
function fibIter(n) {
  let prev = 0, curr = 1;
  for (let i = 0; i < n; i++) [prev, curr] = [curr, prev + curr];
  return prev;
}

// O(log n) time: fast exponentiation, handles negative exponents
function power(x, n) {
  if (n < 0) return 1 / power(x, -n);
  if (n === 0) return 1;
  const half = power(x, Math.floor(n / 2));
  return n % 2 === 0 ? half * half : half * half * x;
}

console.log(factorial(5));   // 120
console.log(fib(10));        // 55
console.log(fibMemo(50));    // 12586269025
console.log(fibIter(50));    // 12586269025
console.log(power(2, 10));   // 1024
console.log(power(2, -2));   // 0.25
```

Use recursion for trees, graphs, divide and conquer and backtracking. Convert to an explicit stack when depth can be large.

### 4. How does a hash table work?

A hash table maps keys to buckets using a hash function. Two keys that land in the same bucket **collide**. **Chaining** stores colliding entries in a list per bucket. **Open addressing** probes for another free slot. Operations are O(1) on average and O(n) in the worst case (all keys in one bucket). Real implementations resize when the load factor (entries / buckets) grows, which keeps chains short. In JavaScript, use `Map` or `Set`; this implementation shows the mechanism.

```javascript
class HashTable {
  constructor(size = 53) {
    this.buckets = Array.from({ length: size }, () => []);
    this.count = 0;
  }

  _hash(key) {
    let h = 0;
    for (let i = 0; i < key.length; i++) {
      h = (h * 31 + key.charCodeAt(i)) % this.buckets.length;
    }
    return h;
  }

  set(key, value) { // O(1) average
    const bucket = this.buckets[this._hash(key)];
    for (const pair of bucket) {
      if (pair[0] === key) {
        pair[1] = value;
        return;
      }
    }
    bucket.push([key, value]);
    this.count++;
  }

  get(key) { // O(1) average
    const bucket = this.buckets[this._hash(key)];
    for (const pair of bucket) {
      if (pair[0] === key) return pair[1];
    }
    return undefined;
  }

  delete(key) { // O(1) average
    const bucket = this.buckets[this._hash(key)];
    const i = bucket.findIndex((pair) => pair[0] === key);
    if (i === -1) return false;
    bucket.splice(i, 1);
    this.count--;
    return true;
  }

  keys() { // O(buckets + n)
    return this.buckets.flat().map((pair) => pair[0]);
  }
}

const table = new HashTable(3); // small size forces collisions
table.set('apple', 1);
table.set('Banana', 2);
table.set('cherry', 3);
table.set('apple', 10);
console.log(table.get('apple'));  // 10
console.log(table.get('missing')); // undefined
console.log(table.delete('Banana'), table.count); // true 2
```

**Classic use: Two Sum.** Find indices of two numbers adding to `target` in one pass by remembering what you have seen.

```javascript
// O(n) time, O(n) space
function twoSum(nums, target) {
  const seen = new Map(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}

console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
console.log(twoSum([3, 3], 6));          // [0, 1]
```

---

## Arrays and Strings

### 5. How does a dynamic array work?

A dynamic array stores elements in a contiguous block. When the block is full it allocates a block of double the capacity and copies the elements over. Doubling makes `push` O(1) amortized. Inserting or removing in the middle shifts elements, so it is O(n).

| Operation | Complexity |
|-----------|------------|
| Access by index | O(1) |
| Push / pop at end | O(1) amortized |
| Insert / remove at index | O(n) |
| Search (unsorted) | O(n) |

```javascript
class DynamicArray {
  constructor(capacity = 4) {
    this.data = new Array(capacity);
    this.length = 0;
  }

  get(index) { // O(1)
    this._check(index, this.length - 1);
    return this.data[index];
  }

  push(value) { // O(1) amortized
    if (this.length === this.data.length) this._resize(this.data.length * 2);
    this.data[this.length++] = value;
    return this.length;
  }

  pop() { // O(1)
    if (this.length === 0) return undefined;
    const value = this.data[--this.length];
    this.data[this.length] = undefined;
    return value;
  }

  insert(index, value) { // O(n)
    this._check(index, this.length);
    if (this.length === this.data.length) this._resize(this.data.length * 2);
    for (let i = this.length; i > index; i--) this.data[i] = this.data[i - 1];
    this.data[index] = value;
    this.length++;
  }

  remove(index) { // O(n)
    this._check(index, this.length - 1);
    const value = this.data[index];
    for (let i = index; i < this.length - 1; i++) this.data[i] = this.data[i + 1];
    this.data[--this.length] = undefined;
    return value;
  }

  _resize(capacity) { // O(n)
    const next = new Array(capacity);
    for (let i = 0; i < this.length; i++) next[i] = this.data[i];
    this.data = next;
  }

  _check(index, max) {
    if (!Number.isInteger(index) || index < 0 || index > max) {
      throw new RangeError(`Index ${index} out of range`);
    }
  }
}

const da = new DynamicArray(2);
[1, 2, 3, 4, 5].forEach((x) => da.push(x));
da.insert(1, 99);
console.log(da.remove(0), da.pop(), da.length, da.get(0)); // 1 5 4 99
```

### 6. What is the two-pointer technique?

Two indices move through the data to avoid a nested loop. Common shapes:

- **Opposite ends**: start at both ends and move inward (sorted pair sum, palindrome, container with most water).
- **Same direction (slow/fast)**: one pointer writes, one reads (remove duplicates, partition).

Each pointer only moves one way, so these solutions are O(n) time and O(1) extra space (after sorting if needed).

```javascript
// Remove duplicates from a sorted array in place. O(n) time, O(1) space.
function removeDuplicates(nums) {
  if (nums.length === 0) return 0;
  let slow = 0;
  for (let fast = 1; fast < nums.length; fast++) {
    if (nums[fast] !== nums[slow]) nums[++slow] = nums[fast];
  }
  return slow + 1;
}

// Two Sum on a sorted array, returns indices. O(n) time, O(1) space.
function twoSumSorted(nums, target) {
  let left = 0, right = nums.length - 1;
  while (left < right) {
    const sum = nums[left] + nums[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return [-1, -1];
}

// Container with most water. Move the shorter wall: it is the limit,
// so keeping it can never give a larger area at a smaller width.
// O(n) time, O(1) space.
function maxArea(height) {
  let left = 0, right = height.length - 1, best = 0;
  while (left < right) {
    const area = (right - left) * Math.min(height[left], height[right]);
    best = Math.max(best, area);
    if (height[left] < height[right]) left++;
    else right--;
  }
  return best;
}

// Palindrome ignoring case and non-alphanumerics. O(n) time, O(1) space.
function isPalindrome(s) {
  const isAlnum = (c) => /[a-z0-9]/i.test(c);
  let left = 0, right = s.length - 1;
  while (left < right) {
    if (!isAlnum(s[left])) { left++; continue; }
    if (!isAlnum(s[right])) { right--; continue; }
    if (s[left].toLowerCase() !== s[right].toLowerCase()) return false;
    left++;
    right--;
  }
  return true;
}

// 3Sum: unique triplets summing to 0. O(n²) time, O(1) extra space besides output.
function threeSum(nums) {
  const a = [...nums].sort((x, y) => x - y);
  const result = [];
  for (let i = 0; i < a.length - 2; i++) {
    if (a[i] > 0) break;
    if (i > 0 && a[i] === a[i - 1]) continue; // skip duplicate anchors
    let l = i + 1, r = a.length - 1;
    while (l < r) {
      const sum = a[i] + a[l] + a[r];
      if (sum === 0) {
        result.push([a[i], a[l], a[r]]);
        l++;
        r--;
        while (l < r && a[l] === a[l - 1]) l++;
        while (l < r && a[r] === a[r + 1]) r--;
      } else if (sum < 0) l++;
      else r--;
    }
  }
  return result;
}

const dup = [1, 1, 2, 2, 3, 4, 4, 5];
const k = removeDuplicates(dup);
console.log(k, dup.slice(0, k));                       // 5 [ 1, 2, 3, 4, 5 ]
console.log(twoSumSorted([2, 7, 11, 15], 9));          // [ 0, 1 ]
console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));     // 49
console.log(isPalindrome('A man, a plan, a canal: Panama')); // true
console.log(threeSum([-1, 0, 1, 2, -1, -4]));          // [ [ -1, -1, 2 ], [ -1, 0, 1 ] ]
```

### 7. What is the sliding window technique?

A window `[left, right]` moves across an array or string. Expand `right`, and shrink `left` when the window breaks a condition. Each index enters and leaves the window at most once, so the cost is O(n) instead of O(n·k).

```javascript
// Fixed window: maximum sum of k consecutive elements. O(n) time, O(1) space.
function maxSumSubarray(arr, k) {
  if (k <= 0 || k > arr.length) return null;
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += arr[i];
  let best = windowSum;
  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k];
    best = Math.max(best, windowSum);
  }
  return best;
}

// Variable window: longest substring without repeating characters.
// O(n) time, O(min(n, alphabet)) space.
function lengthOfLongestSubstring(s) {
  const lastSeen = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) left = lastSeen.get(ch) + 1;
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}

// Minimum window substring containing all characters of t (with multiplicity).
// O(n + m) time, O(alphabet) space.
function minWindow(s, t) {
  if (t.length === 0) return '';
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) || 0) + 1);
  let missing = t.length;
  let left = 0, bestStart = 0, bestLen = Infinity;

  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    if (need.has(c)) {
      if (need.get(c) > 0) missing--;
      need.set(c, need.get(c) - 1);
    }
    while (missing === 0) { // window is valid: try to shrink it
      if (right - left + 1 < bestLen) {
        bestLen = right - left + 1;
        bestStart = left;
      }
      const d = s[left++];
      if (need.has(d)) {
        need.set(d, need.get(d) + 1);
        if (need.get(d) > 0) missing++;
      }
    }
  }
  return bestLen === Infinity ? '' : s.slice(bestStart, bestStart + bestLen);
}

console.log(maxSumSubarray([2, 1, 5, 1, 3, 2], 3));       // 9
console.log(lengthOfLongestSubstring('abcabcbb'));          // 3
console.log(lengthOfLongestSubstring('abba'));              // 2
console.log(minWindow('ADOBECODEBANC', 'ABC'));             // BANC
console.log(JSON.stringify(minWindow('a', 'aa')));          // ""
```

### 8. What are prefix sums and how are they used?

A prefix array stores `prefix[i] = nums[0] + ... + nums[i-1]`. The sum of `nums[l..r]` is then `prefix[r+1] - prefix[l]` in O(1) after O(n) preprocessing. Combined with a hash map of earlier prefix sums, it counts subarrays with a given sum, including arrays with negative numbers (where a sliding window does not work).

```javascript
class RangeSum {
  constructor(nums) { // O(n) time and space
    this.prefix = [0];
    for (const x of nums) this.prefix.push(this.prefix[this.prefix.length - 1] + x);
  }
  sum(left, right) { // O(1), inclusive indices
    return this.prefix[right + 1] - this.prefix[left];
  }
}

// Number of subarrays whose sum equals k. O(n) time, O(n) space.
function subarraySum(nums, k) {
  const seen = new Map([[0, 1]]); // prefix sum -> occurrences
  let sum = 0, count = 0;
  for (const x of nums) {
    sum += x;
    count += seen.get(sum - k) || 0;
    seen.set(sum, (seen.get(sum) || 0) + 1);
  }
  return count;
}

const rs = new RangeSum([-2, 0, 3, -5, 2, -1]);
console.log(rs.sum(0, 2), rs.sum(2, 5));      // 1 -1
console.log(subarraySum([1, 1, 1], 2));       // 2
console.log(subarraySum([1, -1, 0], 0));      // 3
```

### 9. How do you solve maximum subarray (Kadane) and merge intervals?

**Kadane's algorithm** keeps the best subarray sum ending at each index: either extend the previous subarray or start fresh.

**Merge intervals**: sort by start, then extend the last merged interval while the next one overlaps.

```javascript
// O(n) time, O(1) space. Returns the largest sum (at least one element).
function maxSubArray(nums) {
  let current = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}

// O(n log n) time, O(n) space.
function mergeIntervals(intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const [start, end] of sorted) {
    const last = merged[merged.length - 1];
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else merged.push([start, end]);
  }
  return merged;
}

console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
console.log(maxSubArray([-3, -1, -2]));                     // -1
console.log(mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]])); // [ [ 1, 6 ], [ 8, 10 ], [ 15, 18 ] ]
console.log(mergeIntervals([[1, 4], [4, 5]]));              // [ [ 1, 5 ] ]
```

---

## Linked Lists

### 10. How is a singly linked list implemented?

A linked list stores nodes that point to the next node. There is no random access, but insertion and removal at a known node is O(1). Keeping a `tail` reference makes append O(1).

| Operation | Complexity |
|-----------|------------|
| Prepend / append (with tail) | O(1) |
| Access / search by index | O(n) |
| Insert / remove at index | O(n) to find, O(1) to relink |
| Remove last | O(n) (singly linked) |

```javascript
class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  append(val) { // O(1)
    const node = new ListNode(val);
    if (this.tail) this.tail.next = node;
    else this.head = node;
    this.tail = node;
    this.length++;
  }

  prepend(val) { // O(1)
    const node = new ListNode(val, this.head);
    this.head = node;
    if (!this.tail) this.tail = node;
    this.length++;
  }

  insert(index, val) { // O(n)
    if (index < 0 || index > this.length) throw new RangeError('Index out of range');
    if (index === 0) return this.prepend(val);
    if (index === this.length) return this.append(val);
    let prev = this.head;
    for (let i = 0; i < index - 1; i++) prev = prev.next;
    prev.next = new ListNode(val, prev.next);
    this.length++;
  }

  remove(index) { // O(n)
    if (index < 0 || index >= this.length) throw new RangeError('Index out of range');
    let removed;
    if (index === 0) {
      removed = this.head;
      this.head = removed.next;
      if (!this.head) this.tail = null;
    } else {
      let prev = this.head;
      for (let i = 0; i < index - 1; i++) prev = prev.next;
      removed = prev.next;
      prev.next = removed.next;
      if (removed === this.tail) this.tail = prev;
    }
    this.length--;
    return removed.val;
  }

  reverse() { // O(n) time, O(1) space
    let prev = null, current = this.head;
    this.tail = this.head;
    while (current) {
      const next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }
    this.head = prev;
  }

  toArray() {
    const out = [];
    for (let n = this.head; n; n = n.next) out.push(n.val);
    return out;
  }
}

const list = new LinkedList();
list.append(2);
list.append(3);
list.prepend(1);
list.insert(3, 4);
console.log(list.toArray());                  // [ 1, 2, 3, 4 ]
console.log(list.remove(3), list.tail.val);   // 4 3
list.reverse();
console.log(list.toArray(), list.tail.val);   // [ 3, 2, 1 ] 1
```

### 11. What are the classic linked list problems?

- **Reverse a list**: three pointers (`prev`, `current`, `next`).
- **Cycle detection (Floyd)**: a slow pointer moves 1 step and a fast pointer moves 2. They meet only if there is a cycle. To find the cycle start, reset one pointer to the head and move both 1 step at a time; they meet at the start.
- **Middle node**: when `fast` reaches the end, `slow` is at the middle.
- **Merge two sorted lists**: a dummy head simplifies the code.

All run in O(n) time and O(1) space (`ListNode` is defined in the previous question).

```javascript
function reverseList(head) {
  let prev = null;
  while (head) {
    const next = head.next;
    head.next = prev;
    prev = head;
    head = next;
  }
  return prev;
}

function detectCycle(head) { // returns the node where the cycle starts, or null
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      let start = head;
      while (start !== slow) {
        start = start.next;
        slow = slow.next;
      }
      return start;
    }
  }
  return null;
}

function middleNode(head) { // second middle when the length is even
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}

function mergeTwoLists(a, b) {
  const dummy = new ListNode(0);
  let tail = dummy;
  while (a && b) {
    if (a.val <= b.val) { tail.next = a; a = a.next; }
    else { tail.next = b; b = b.next; }
    tail = tail.next;
  }
  tail.next = a || b;
  return dummy.next;
}

const fromArray = (arr) => arr.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => {
  const out = [];
  for (; head; head = head.next) out.push(head.val);
  return out;
};

console.log(toArray(reverseList(fromArray([1, 2, 3, 4])))); // [ 4, 3, 2, 1 ]
console.log(middleNode(fromArray([1, 2, 3, 4, 5])).val);    // 3
console.log(toArray(mergeTwoLists(fromArray([1, 3, 5]), fromArray([2, 4, 6])))); // [ 1, 2, 3, 4, 5, 6 ]

const cyc = fromArray([1, 2, 3, 4, 5]);
cyc.next.next.next.next.next = cyc.next.next; // 5 -> 3
console.log(detectCycle(cyc).val);                          // 3
console.log(detectCycle(fromArray([1, 2, 3])));             // null
```

---

## Stacks and Queues

### 12. What is a stack?

A stack is LIFO (last in, first out). `push`, `pop` and `peek` are O(1). Typical uses are bracket matching, undo history, DFS and expression evaluation. A **min stack** returns the minimum in O(1) by storing the running minimum with each element.

```javascript
class Stack {
  constructor() { this.items = []; }
  push(x) { this.items.push(x); }                       // O(1)
  pop() { return this.items.pop(); }                    // O(1), undefined if empty
  peek() { return this.items[this.items.length - 1]; }  // O(1)
  isEmpty() { return this.items.length === 0; }
  size() { return this.items.length; }
}

// Valid brackets. O(n) time, O(n) space.
function isValid(s) {
  const open = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of s) {
    if (ch in open) {
      if (stack.pop() !== open[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
}

class MinStack {
  constructor() { this.stack = []; } // entries are [value, minSoFar]
  push(x) {
    const min = this.stack.length ? Math.min(x, this.getMin()) : x;
    this.stack.push([x, min]);
  }
  pop() { return this.stack.pop()[0]; }
  top() { return this.stack[this.stack.length - 1][0]; }
  getMin() { return this.stack[this.stack.length - 1][1]; }
}

console.log(isValid('({[]})'), isValid('(]'), isValid('(('), isValid(')')); // true false false false
const ms = new MinStack();
[5, 3, 7, 3].forEach((x) => ms.push(x));
console.log(ms.getMin()); // 3
ms.pop(); ms.pop();
console.log(ms.getMin()); // 3
ms.pop();
console.log(ms.getMin()); // 5
```

### 13. What is a queue, and how do you build an O(1) queue in JavaScript?

A queue is FIFO (first in, first out). `Array.prototype.shift` is O(n), so a queue built on `push`/`shift` is slow for large inputs. Track a head index instead, and compact occasionally. A **circular queue** reuses a fixed buffer.

```javascript
class Queue {
  constructor() {
    this.items = [];
    this.head = 0;
  }
  enqueue(x) { this.items.push(x); } // O(1)
  dequeue() { // O(1) amortized
    if (this.isEmpty()) return undefined;
    const x = this.items[this.head];
    this.items[this.head++] = undefined;
    if (this.head * 2 >= this.items.length) { // compact so memory is released
      this.items = this.items.slice(this.head);
      this.head = 0;
    }
    return x;
  }
  peek() { return this.items[this.head]; }
  isEmpty() { return this.head >= this.items.length; }
  size() { return this.items.length - this.head; }
}

class CircularQueue {
  constructor(capacity) {
    this.buffer = new Array(capacity);
    this.head = 0;
    this.count = 0;
  }
  enqueue(x) { // O(1)
    if (this.isFull()) return false;
    this.buffer[(this.head + this.count) % this.buffer.length] = x;
    this.count++;
    return true;
  }
  dequeue() { // O(1)
    if (this.isEmpty()) return undefined;
    const x = this.buffer[this.head];
    this.head = (this.head + 1) % this.buffer.length;
    this.count--;
    return x;
  }
  isEmpty() { return this.count === 0; }
  isFull() { return this.count === this.buffer.length; }
}

const q = new Queue();
for (let i = 1; i <= 5; i++) q.enqueue(i);
console.log(q.dequeue(), q.dequeue(), q.size(), q.peek()); // 1 2 3 3

const cq = new CircularQueue(3);
console.log(cq.enqueue(1), cq.enqueue(2), cq.enqueue(3), cq.enqueue(4)); // true true true false
console.log(cq.dequeue(), cq.enqueue(4), cq.dequeue(), cq.dequeue(), cq.dequeue()); // 1 true 2 3 4
```

### 14. What are monotonic stack and deque problems?

A **monotonic stack** keeps elements in sorted order. When a new element breaks the order, pop until it fits. Each element is pushed and popped once, so the whole pass is O(n). It answers "next greater/smaller element" and histogram questions. A **monotonic deque** of indices gives the maximum of every sliding window in O(n).

```javascript
// Next greater element to the right (-1 if none). O(n) time, O(n) space.
function nextGreaterElements(nums) {
  const result = Array(nums.length).fill(-1);
  const stack = []; // indices with decreasing values
  for (let i = 0; i < nums.length; i++) {
    while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {
      result[stack.pop()] = nums[i];
    }
    stack.push(i);
  }
  return result;
}

// Largest rectangle in a histogram. O(n) time, O(n) space.
function largestRectangleArea(heights) {
  const stack = []; // indices with increasing heights
  let best = 0;
  for (let i = 0; i <= heights.length; i++) {
    const current = i === heights.length ? 0 : heights[i]; // sentinel flushes the stack
    while (stack.length && heights[stack[stack.length - 1]] > current) {
      const h = heights[stack.pop()];
      const left = stack.length ? stack[stack.length - 1] : -1;
      best = Math.max(best, h * (i - left - 1));
    }
    stack.push(i);
  }
  return best;
}

// Sliding window maximum. O(n) time, O(k) space.
function maxSlidingWindow(nums, k) {
  const result = [];
  const deque = []; // indices with decreasing values
  let head = 0;     // head index avoids O(n) shift()
  for (let i = 0; i < nums.length; i++) {
    if (head < deque.length && deque[head] <= i - k) head++;           // drop out-of-window
    while (deque.length > head && nums[deque[deque.length - 1]] < nums[i]) deque.pop();
    deque.push(i);
    if (i >= k - 1) result.push(nums[deque[head]]);
  }
  return result;
}

console.log(nextGreaterElements([2, 1, 2, 4, 3]));        // [ 4, 2, 4, -1, -1 ]
console.log(largestRectangleArea([2, 1, 5, 6, 2, 3]));    // 10
console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3)); // [ 3, 3, 5, 5, 6, 7 ]
```

---

## Trees

### 15. What is a binary tree, and what are its traversals?

A binary tree node has at most two children. Traversal orders:

- **Inorder** (left, node, right): sorted order for a BST.
- **Preorder** (node, left, right): copying or serializing a tree.
- **Postorder** (left, right, node): deleting a tree, computing subtree values.
- **Level order** (BFS): level by level, using a queue.

All traversals are O(n) time. Space is O(h) for the recursion stack, where `h` is the height (O(log n) balanced, O(n) skewed), and O(w) for level order, where `w` is the maximum width.

```javascript
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

// Builds a tree from a level-order array with nulls, e.g. [3, 9, 20, null, null, 15, 7]
function buildTree(values) {
  if (!values.length || values[0] === null) return null;
  const root = new TreeNode(values[0]);
  const queue = [root];
  let i = 1;
  for (let h = 0; h < queue.length && i < values.length; h++) {
    const node = queue[h];
    if (i < values.length && values[i] !== null) queue.push((node.left = new TreeNode(values[i])));
    i++;
    if (i < values.length && values[i] !== null) queue.push((node.right = new TreeNode(values[i])));
    i++;
  }
  return root;
}

function inorder(node, out = []) {
  if (node) {
    inorder(node.left, out);
    out.push(node.val);
    inorder(node.right, out);
  }
  return out;
}

function preorder(node, out = []) {
  if (node) {
    out.push(node.val);
    preorder(node.left, out);
    preorder(node.right, out);
  }
  return out;
}

function postorder(node, out = []) {
  if (node) {
    postorder(node.left, out);
    postorder(node.right, out);
    out.push(node.val);
  }
  return out;
}

// Iterative inorder with an explicit stack (safe for deep trees)
function inorderIterative(root) {
  const out = [], stack = [];
  let current = root;
  while (current || stack.length) {
    while (current) {
      stack.push(current);
      current = current.left;
    }
    current = stack.pop();
    out.push(current.val);
    current = current.right;
  }
  return out;
}

function levelOrder(root) {
  if (!root) return [];
  const result = [];
  let level = [root];
  while (level.length) {
    result.push(level.map((n) => n.val));
    const next = [];
    for (const n of level) {
      if (n.left) next.push(n.left);
      if (n.right) next.push(n.right);
    }
    level = next;
  }
  return result;
}

const maxDepth = (node) => (node ? 1 + Math.max(maxDepth(node.left), maxDepth(node.right)) : 0);

// Balanced check in O(n): each subtree returns its height, or -1 if unbalanced.
// (Calling height() at every node would be O(n²).)
function isBalanced(root) {
  function height(node) {
    if (!node) return 0;
    const l = height(node.left);
    if (l === -1) return -1;
    const r = height(node.right);
    if (r === -1 || Math.abs(l - r) > 1) return -1;
    return 1 + Math.max(l, r);
  }
  return height(root) !== -1;
}

// Lowest common ancestor in a binary tree. O(n) time, O(h) space.
function lowestCommonAncestor(root, p, q) {
  if (!root || root === p || root === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  return left && right ? root : left || right;
}

const tree = buildTree([3, 9, 20, null, null, 15, 7]);
console.log(inorder(tree));          // [ 9, 3, 15, 20, 7 ]
console.log(preorder(tree));         // [ 3, 9, 20, 15, 7 ]
console.log(postorder(tree));        // [ 9, 15, 7, 20, 3 ]
console.log(inorderIterative(tree)); // [ 9, 3, 15, 20, 7 ]
console.log(levelOrder(tree));       // [ [ 3 ], [ 9, 20 ], [ 15, 7 ] ]
console.log(maxDepth(tree), isBalanced(tree)); // 3 true
console.log(isBalanced(buildTree([1, 2, null, 3]))); // false
console.log(lowestCommonAncestor(tree, tree.left, tree.right.right).val); // 3
```

### 16. What is a binary search tree (BST)?

In a BST every node's left subtree holds smaller values and its right subtree holds larger values. Search, insert and delete are O(h): O(log n) when balanced and O(n) when the tree degenerates into a list (for example, inserting sorted data). Self-balancing trees (AVL, red-black) keep `h = O(log n)`.

Deleting a node with two children replaces its value with the inorder successor (smallest value in the right subtree), then deletes that successor.

```javascript
// Uses TreeNode from the previous question.
class BST {
  constructor() { this.root = null; }

  insert(val) { // O(h); ignores duplicates
    const node = new TreeNode(val);
    if (!this.root) {
      this.root = node;
      return this;
    }
    let current = this.root;
    while (true) {
      if (val === current.val) return this;
      const side = val < current.val ? 'left' : 'right';
      if (!current[side]) {
        current[side] = node;
        return this;
      }
      current = current[side];
    }
  }

  search(val) { // O(h)
    let current = this.root;
    while (current && current.val !== val) {
      current = val < current.val ? current.left : current.right;
    }
    return current;
  }

  min(node = this.root) {
    while (node && node.left) node = node.left;
    return node;
  }

  max(node = this.root) {
    while (node && node.right) node = node.right;
    return node;
  }

  delete(val) { // O(h)
    this.root = this._delete(this.root, val);
  }

  _delete(node, val) {
    if (!node) return null;
    if (val < node.val) node.left = this._delete(node.left, val);
    else if (val > node.val) node.right = this._delete(node.right, val);
    else {
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      const successor = this.min(node.right);
      node.val = successor.val;
      node.right = this._delete(node.right, successor.val);
    }
    return node;
  }
}

// Validate a BST by passing allowed bounds down. O(n) time, O(h) space.
// Comparing only with the direct parent is a common bug.
function isValidBST(node, min = -Infinity, max = Infinity) {
  if (!node) return true;
  if (node.val <= min || node.val >= max) return false;
  return isValidBST(node.left, min, node.val) && isValidBST(node.right, node.val, max);
}

// Kth smallest: inorder traversal stops after k nodes. O(h + k) time.
function kthSmallest(root, k) {
  const stack = [];
  let current = root;
  while (current || stack.length) {
    while (current) {
      stack.push(current);
      current = current.left;
    }
    current = stack.pop();
    if (--k === 0) return current.val;
    current = current.right;
  }
  return undefined;
}

// LCA in a BST: walk down until the values split. O(h) time, O(1) space.
function lcaBST(root, p, q) {
  while (root) {
    if (p < root.val && q < root.val) root = root.left;
    else if (p > root.val && q > root.val) root = root.right;
    else return root.val;
  }
  return null;
}

const bst = new BST();
[8, 3, 10, 1, 6, 14, 4, 7, 13].forEach((v) => bst.insert(v));
console.log(inorder(bst.root));                  // [ 1, 3, 4, 6, 7, 8, 10, 13, 14 ]
console.log(bst.min().val, bst.max().val, bst.search(6).val, bst.search(5)); // 1 14 6 null
bst.delete(3);
bst.delete(8);
console.log(inorder(bst.root), isValidBST(bst.root)); // [ 1, 4, 6, 7, 10, 13, 14 ] true
console.log(kthSmallest(bst.root, 3), lcaBST(bst.root, 4, 7)); // 6 4
console.log(isValidBST(buildTree([5, 1, 6, null, null, 3, 7]))); // false
```

### 17. What is a heap, and how do you solve top-K problems?

A heap is a complete binary tree stored in an array where each parent is ordered before its children (min-heap: parent ≤ children). For index `i`, the children are `2i+1` and `2i+2` and the parent is `(i-1) >> 1`.

| Operation | Complexity |
|-----------|------------|
| Peek | O(1) |
| Push / pop | O(log n) |
| Build from an array (heapify) | O(n) |

JavaScript has no built-in heap, so interviews expect you to write one. This version takes a comparator, so it works as a min-heap, a max-heap or a priority queue of objects.

**Top-K**: keep a min-heap of size `k`. Each element costs O(log k), so the total is O(n log k) time and O(k) space. This beats sorting (O(n log n)) when `k` is small.

```javascript
class Heap {
  constructor(compare = (a, b) => a - b) { // min-heap by default
    this.data = [];
    this.compare = compare;
  }
  size() { return this.data.length; }
  peek() { return this.data[0]; }

  push(value) { // O(log n)
    this.data.push(value);
    this._up(this.data.length - 1);
  }

  pop() { // O(log n)
    const d = this.data;
    if (d.length === 0) return undefined;
    const top = d[0];
    const last = d.pop();
    if (d.length > 0) {
      d[0] = last;
      this._down(0);
    }
    return top;
  }

  _up(i) {
    const d = this.data;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(d[i], d[parent]) >= 0) break;
      [d[i], d[parent]] = [d[parent], d[i]];
      i = parent;
    }
  }

  _down(i) {
    const d = this.data, n = d.length;
    while (true) {
      let best = i;
      const l = 2 * i + 1, r = l + 1;
      if (l < n && this.compare(d[l], d[best]) < 0) best = l;
      if (r < n && this.compare(d[r], d[best]) < 0) best = r;
      if (best === i) break;
      [d[i], d[best]] = [d[best], d[i]];
      i = best;
    }
  }
}

// Kth largest element. O(n log k) time, O(k) space.
function findKthLargest(nums, k) {
  const heap = new Heap();
  for (const x of nums) {
    heap.push(x);
    if (heap.size() > k) heap.pop(); // drop the smallest
  }
  return heap.peek();
}

// K most frequent elements. O(n log k) time, O(n) space.
function topKFrequent(nums, k) {
  const counts = new Map();
  for (const x of nums) counts.set(x, (counts.get(x) || 0) + 1);
  const heap = new Heap((a, b) => a[1] - b[1]); // by count
  for (const entry of counts) {
    heap.push(entry);
    if (heap.size() > k) heap.pop();
  }
  return heap.data.map(([num]) => num).sort((a, b) => a - b);
}

const h = new Heap();
[5, 3, 8, 1, 9, 2].forEach((x) => h.push(x));
console.log(h.pop(), h.pop(), h.pop(), h.size()); // 1 2 3 3
console.log(findKthLargest([3, 2, 1, 5, 6, 4], 2)); // 5
console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));   // [ 1, 2 ]
```

### 18. What is a trie?

A trie (prefix tree) stores strings character by character, so words with a common prefix share a path. Insert, search and prefix lookup cost O(L) for a word of length `L`, independent of how many words are stored. Space is O(total characters) in the worst case. Typical uses are autocomplete, spell check and prefix counting.

```javascript
class Trie {
  constructor() {
    this.root = { children: new Map(), isEnd: false };
  }

  insert(word) { // O(L)
    let node = this.root;
    for (const ch of word) {
      if (!node.children.has(ch)) node.children.set(ch, { children: new Map(), isEnd: false });
      node = node.children.get(ch);
    }
    node.isEnd = true;
  }

  _find(prefix) {
    let node = this.root;
    for (const ch of prefix) {
      node = node.children.get(ch);
      if (!node) return null;
    }
    return node;
  }

  search(word) { // O(L)
    const node = this._find(word);
    return node !== null && node.isEnd;
  }

  startsWith(prefix) { // O(L)
    return this._find(prefix) !== null;
  }

  delete(word) { // O(L): removes nodes no longer needed by other words
    const helper = (node, i) => {
      if (i === word.length) {
        if (!node.isEnd) return false;
        node.isEnd = false;
        return node.children.size === 0;
      }
      const child = node.children.get(word[i]);
      if (!child) return false;
      if (helper(child, i + 1)) {
        node.children.delete(word[i]);
        return node.children.size === 0 && !node.isEnd;
      }
      return false;
    };
    helper(this.root, 0);
  }

  wordsWithPrefix(prefix) { // O(L + size of the subtree)
    const out = [];
    const walk = (node, path) => {
      if (node.isEnd) out.push(path);
      for (const [ch, child] of node.children) walk(child, path + ch);
    };
    const start = this._find(prefix);
    if (start) walk(start, prefix);
    return out;
  }
}

const trie = new Trie();
['apple', 'app', 'apt', 'bat'].forEach((w) => trie.insert(w));
console.log(trie.search('app'), trie.search('ap'), trie.startsWith('ap')); // true false true
console.log(trie.wordsWithPrefix('ap')); // [ 'app', 'apple', 'apt' ]
trie.delete('app');
console.log(trie.search('app'), trie.search('apple')); // false true
trie.delete('apple');
console.log(trie.wordsWithPrefix('ap')); // [ 'apt' ]
```

---

## Graphs

### 19. How do you represent a graph and traverse it with BFS and DFS?

An **adjacency list** (`Map` from vertex to neighbors) uses O(V + E) space and is the default. An adjacency matrix uses O(V²) space and gives O(1) edge lookup, which suits dense graphs.

- **BFS** uses a queue and visits vertices by distance from the start. It finds shortest paths in unweighted graphs.
- **DFS** uses recursion or a stack and goes deep first. It is used for connectivity, cycle detection, topological sort and backtracking.

Both are O(V + E) time and O(V) space. Mark vertices visited to avoid infinite loops on cycles.

```javascript
class Graph {
  constructor(directed = false) {
    this.adj = new Map();
    this.directed = directed;
  }

  addEdge(u, v) {
    if (!this.adj.has(u)) this.adj.set(u, []);
    if (!this.adj.has(v)) this.adj.set(v, []);
    this.adj.get(u).push(v);
    if (!this.directed) this.adj.get(v).push(u);
  }

  bfs(start) {
    const visited = new Set([start]);
    const queue = [start];
    const order = [];
    for (let head = 0; head < queue.length; head++) { // index instead of shift()
      const v = queue[head];
      order.push(v);
      for (const next of this.adj.get(v) || []) {
        if (!visited.has(next)) {
          visited.add(next);
          queue.push(next);
        }
      }
    }
    return order;
  }

  dfs(start, visited = new Set(), order = []) {
    visited.add(start);
    order.push(start);
    for (const next of this.adj.get(start) || []) {
      if (!visited.has(next)) this.dfs(next, visited, order);
    }
    return order;
  }

  dfsIterative(start) {
    const visited = new Set();
    const stack = [start];
    const order = [];
    while (stack.length) {
      const v = stack.pop();
      if (visited.has(v)) continue; // mark on pop to get a true DFS order
      visited.add(v);
      order.push(v);
      const neighbors = this.adj.get(v) || [];
      for (let i = neighbors.length - 1; i >= 0; i--) { // reversed so the first neighbor is visited first
        if (!visited.has(neighbors[i])) stack.push(neighbors[i]);
      }
    }
    return order;
  }

  // Shortest path by edge count (unweighted). Returns an array of vertices or null.
  shortestPath(start, target) {
    const parent = new Map([[start, null]]);
    const queue = [start];
    for (let head = 0; head < queue.length; head++) {
      const v = queue[head];
      if (v === target) {
        const path = [];
        for (let n = v; n !== null; n = parent.get(n)) path.push(n);
        return path.reverse();
      }
      for (const next of this.adj.get(v) || []) {
        if (!parent.has(next)) {
          parent.set(next, v);
          queue.push(next);
        }
      }
    }
    return null;
  }
}

// Number of islands in a grid of '1' (land) and '0' (water).
// O(rows * cols) time, O(rows * cols) recursion space in the worst case.
// Mutates the grid to mark visited cells.
function numIslands(grid) {
  const rows = grid.length, cols = rows ? grid[0].length : 0;
  function sink(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== '1') return;
    grid[r][c] = '0';
    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);
  }
  let count = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        count++;
        sink(r, c);
      }
    }
  }
  return count;
}

const g = new Graph();
[['A', 'B'], ['A', 'C'], ['B', 'D'], ['B', 'E'], ['C', 'F'], ['E', 'F']].forEach(([u, v]) => g.addEdge(u, v));
console.log(g.bfs('A'));              // [ 'A', 'B', 'C', 'D', 'E', 'F' ]
console.log(g.dfs('A'));              // [ 'A', 'B', 'D', 'E', 'F', 'C' ]
console.log(g.dfsIterative('A'));     // [ 'A', 'B', 'D', 'E', 'F', 'C' ]
console.log(g.shortestPath('A', 'F')); // [ 'A', 'C', 'F' ]
console.log(g.shortestPath('A', 'Z')); // null
console.log(numIslands([
  ['1', '1', '0', '0'],
  ['1', '0', '0', '1'],
  ['0', '0', '1', '1'],
])); // 2
```

### 20. How does topological sort work?

A topological order of a directed acyclic graph (DAG) lists every vertex before the vertices it points to (for example, courses ordered by prerequisites). **Kahn's algorithm** repeatedly removes vertices with in-degree 0. If fewer than `V` vertices are output, the graph has a cycle. A DFS alternative outputs the reverse of the finishing order but needs extra state to detect cycles.

Time O(V + E), space O(V + E).

```javascript
// Returns an order of vertices 0..n-1, or null if there is a cycle.
function topologicalSort(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  const indegree = Array(n).fill(0);
  for (const [u, v] of edges) { // edge u -> v
    adj[u].push(v);
    indegree[v]++;
  }
  const queue = [];
  for (let i = 0; i < n; i++) if (indegree[i] === 0) queue.push(i);

  const order = [];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    order.push(u);
    for (const v of adj[u]) {
      if (--indegree[v] === 0) queue.push(v);
    }
  }
  return order.length === n ? order : null;
}

// Course Schedule: prerequisites [a, b] means take b before a.
const canFinish = (numCourses, prerequisites) =>
  topologicalSort(numCourses, prerequisites.map(([a, b]) => [b, a])) !== null;

console.log(topologicalSort(6, [[5, 2], [5, 0], [4, 0], [4, 1], [2, 3], [3, 1]])); // [ 4, 5, 2, 0, 3, 1 ]
console.log(topologicalSort(3, [[0, 1], [1, 2], [2, 0]]));                     // null
console.log(canFinish(2, [[1, 0]]), canFinish(2, [[1, 0], [0, 1]]));           // true false
```

### 21. How does Dijkstra's algorithm find shortest paths?

Dijkstra finds the shortest distance from a source to every vertex in a graph with **non-negative** edge weights. It repeatedly takes the unvisited vertex with the smallest known distance (using a priority queue) and relaxes its edges. It fails with negative weights; use Bellman-Ford instead.

With a binary heap: O((V + E) log V) time, O(V) space. JavaScript has no built-in priority queue, so this uses the `Heap` class from the heap question. Instead of a decrease-key operation, it pushes duplicates and skips stale entries.

```javascript
// graph: { A: [{ node: 'B', weight: 1 }, ...], ... }
function dijkstra(graph, start) {
  const dist = {};
  for (const u in graph) {
    dist[u] = Infinity;
    for (const { node } of graph[u]) dist[node] = Infinity;
  }
  dist[start] = 0;

  const pq = new Heap((a, b) => a.dist - b.dist);
  pq.push({ node: start, dist: 0 });

  while (pq.size() > 0) {
    const { node, dist: d } = pq.pop();
    if (d > dist[node]) continue; // stale entry
    for (const { node: next, weight } of graph[node] || []) {
      const candidate = d + weight;
      if (candidate < dist[next]) {
        dist[next] = candidate;
        pq.push({ node: next, dist: candidate });
      }
    }
  }
  return dist;
}

const roads = {
  A: [{ node: 'B', weight: 1 }, { node: 'C', weight: 4 }],
  B: [{ node: 'C', weight: 2 }, { node: 'D', weight: 5 }],
  C: [{ node: 'D', weight: 1 }],
  D: [],
  E: [],
};
console.log(dijkstra(roads, 'A')); // { A: 0, B: 1, C: 3, D: 4, E: Infinity }
```

### 22. What is the Bellman-Ford algorithm?

Bellman-Ford computes shortest paths from a source when edge weights can be **negative**. It relaxes every edge `V - 1` times, because a shortest path has at most `V - 1` edges. If a further pass still improves a distance, a negative cycle is reachable from the source.

Time O(V · E), space O(V).

```javascript
// edges: [[u, v, weight], ...] with vertices 0..V-1. Returns null on a negative cycle.
function bellmanFord(edges, V, start) {
  const dist = Array(V).fill(Infinity);
  dist[start] = 0;

  for (let i = 0; i < V - 1; i++) {
    let changed = false;
    for (const [u, v, w] of edges) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        changed = true;
      }
    }
    if (!changed) break; // early exit
  }

  for (const [u, v, w] of edges) {
    if (dist[u] !== Infinity && dist[u] + w < dist[v]) return null;
  }
  return dist;
}

console.log(bellmanFord([[0, 1, 4], [0, 2, 5], [1, 2, -3], [2, 3, 2]], 4, 0)); // [ 0, 4, 1, 3 ]
console.log(bellmanFord([[0, 1, 1], [1, 2, -1], [2, 0, -1]], 3, 0));           // null
```

### 23. What is Union-Find (disjoint set)?

Union-Find tracks which elements belong to the same group. `find` returns a group representative and `union` merges two groups. **Path compression** and **union by rank** together make each operation O(α(n)) amortized, where α is the inverse Ackermann function (effectively constant). Space is O(n). Uses: connected components, cycle detection in undirected graphs, Kruskal's algorithm.

```javascript
class UnionFind {
  constructor(n) {
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.rank = Array(n).fill(0);
    this.count = n; // number of groups
  }

  find(x) {
    if (this.parent[x] !== x) this.parent[x] = this.find(this.parent[x]); // path compression
    return this.parent[x];
  }

  union(x, y) { // returns false if already in the same group
    const rx = this.find(x), ry = this.find(y);
    if (rx === ry) return false;
    if (this.rank[rx] < this.rank[ry]) this.parent[rx] = ry;
    else if (this.rank[rx] > this.rank[ry]) this.parent[ry] = rx;
    else {
      this.parent[ry] = rx;
      this.rank[rx]++;
    }
    this.count--;
    return true;
  }

  connected(x, y) { return this.find(x) === this.find(y); }
}

function countComponents(n, edges) {
  const uf = new UnionFind(n);
  for (const [u, v] of edges) uf.union(u, v);
  return uf.count;
}

console.log(countComponents(5, [[0, 1], [1, 2], [3, 4]])); // 2
const uf = new UnionFind(4);
uf.union(0, 1);
console.log(uf.connected(0, 1), uf.connected(1, 2), uf.union(1, 0)); // true false false
```

### 24. How does Kruskal's algorithm build a minimum spanning tree?

A minimum spanning tree (MST) connects all vertices of a weighted undirected graph with the smallest total weight. Kruskal sorts edges by weight and adds an edge when it joins two different components (checked with Union-Find). Time is O(E log E) for the sort, space O(V). If the graph is disconnected, the result is a spanning forest with fewer than `V - 1` edges. Prim's algorithm is the alternative, using a heap, with O(E log V) time.

```javascript
// Uses UnionFind from the previous question. edges: [[u, v, weight], ...]
function kruskal(edges, V) {
  const sorted = [...edges].sort((a, b) => a[2] - b[2]);
  const uf = new UnionFind(V);
  const mst = [];
  let totalWeight = 0;
  for (const [u, v, w] of sorted) {
    if (uf.union(u, v)) {
      mst.push([u, v, w]);
      totalWeight += w;
      if (mst.length === V - 1) break;
    }
  }
  return { mst, totalWeight };
}

console.log(kruskal([[0, 1, 10], [0, 2, 6], [0, 3, 5], [1, 3, 15], [2, 3, 4]], 4));
// { mst: [ [ 2, 3, 4 ], [ 0, 3, 5 ], [ 0, 1, 10 ] ], totalWeight: 19 }
```

---

## Sorting and Searching

### 25. What are the common sorting algorithms?

| Algorithm | Best | Average | Worst | Space | Stable |
|-----------|------|---------|-------|-------|--------|
| Bubble | O(n) with early exit | O(n²) | O(n²) | O(1) | Yes |
| Selection | O(n²) | O(n²) | O(n²) | O(1) | No |
| Insertion | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Merge | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Heap | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Counting | O(n + k) | O(n + k) | O(n + k) | O(k) | Yes |

A **stable** sort keeps equal elements in their original order. Comparison sorts cannot beat O(n log n). Counting sort avoids comparisons and works for integers in a small range `k`. Insertion sort is fastest on small or nearly sorted input, so production sorts such as TimSort use it for small runs.

```javascript
// Bubble sort: swap adjacent out-of-order pairs; stop when a pass makes no swap.
function bubbleSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return arr;
}

// Selection sort: place the minimum of the unsorted part at the front.
function selectionSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < arr.length; j++) if (arr[j] < arr[min]) min = j;
    if (min !== i) [arr[i], arr[min]] = [arr[min], arr[i]];
  }
  return arr;
}

// Insertion sort: insert each element into the sorted prefix.
function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const current = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > current) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = current;
  }
  return arr;
}

// Merge sort: split, sort halves, merge. Use <= so equal elements keep their order (stable).
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = arr.length >> 1;
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    result.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  while (i < left.length) result.push(left[i++]);
  while (j < right.length) result.push(right[j++]);
  return result;
}

// Quick sort (Lomuto partition, random pivot). Expected O(n log n).
// Many equal keys degrade Lomuto to O(n²); use three-way partitioning for that case.
function quickSort(arr, left = 0, right = arr.length - 1) {
  if (left < right) {
    const r = left + Math.floor(Math.random() * (right - left + 1));
    [arr[r], arr[right]] = [arr[right], arr[r]];
    const pivot = arr[right];
    let i = left;
    for (let j = left; j < right; j++) {
      if (arr[j] < pivot) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        i++;
      }
    }
    [arr[i], arr[right]] = [arr[right], arr[i]];
    quickSort(arr, left, i - 1);
    quickSort(arr, i + 1, right);
  }
  return arr;
}

const sample = [38, 27, 43, 3, 9, 82, 10];
console.log(bubbleSort([...sample]));    // [ 3, 9, 10, 27, 38, 43, 82 ]
console.log(selectionSort([...sample])); // [ 3, 9, 10, 27, 38, 43, 82 ]
console.log(insertionSort([...sample])); // [ 3, 9, 10, 27, 38, 43, 82 ]
console.log(mergeSort(sample));          // [ 3, 9, 10, 27, 38, 43, 82 ]
console.log(quickSort([...sample]));     // [ 3, 9, 10, 27, 38, 43, 82 ]
```

### 26. How does binary search work?

Binary search finds a target in a **sorted** array by comparing with the middle element and discarding half the range each step. Time O(log n), space O(1) iteratively (O(log n) recursively). The most common bugs are off-by-one loop bounds and infinite loops. Pick one convention and keep it: below, `lowerBound` uses a half-open range `[lo, hi)`.

- **lower bound**: first index with `arr[i] >= target` (the insertion point).
- **upper bound**: first index with `arr[i] > target`.
- First occurrence is the lower bound if it holds the target. Last occurrence is `upperBound - 1`. Count is `upperBound - lowerBound`.

`mid = lo + ((hi - lo) >> 1)` avoids integer overflow in languages with fixed-width integers. It is not needed for JavaScript numbers, but it is a good habit.

```javascript
function binarySearch(arr, target) { // closed range [lo, hi]
  let lo = 0, hi = arr.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

function lowerBound(arr, target) { // half-open range [lo, hi)
  let lo = 0, hi = arr.length;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function upperBound(arr, target) {
  let lo = 0, hi = arr.length;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (arr[mid] <= target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

const findFirst = (arr, t) => {
  const i = lowerBound(arr, t);
  return arr[i] === t ? i : -1;
};
const findLast = (arr, t) => {
  const i = upperBound(arr, t) - 1;
  return i >= 0 && arr[i] === t ? i : -1;
};

const sorted = [1, 2, 2, 2, 3, 4, 5];
console.log(binarySearch([2, 5, 8, 12, 16, 23], 12));        // 3
console.log(binarySearch([2, 5, 8, 12, 16, 23], 7));         // -1
console.log(findFirst(sorted, 2), findLast(sorted, 2));       // 1 3
console.log(findFirst(sorted, 6), findLast(sorted, 0));       // -1 -1
console.log(lowerBound(sorted, 6), upperBound(sorted, 2) - lowerBound(sorted, 2)); // 7 3
```

### 27. What are common binary search variants?

Binary search applies whenever a yes/no condition is monotonic over the search space.

- **Rotated sorted array**: at each step one half is sorted. Check whether the target lies in the sorted half. This version assumes distinct values.
- **Minimum of a rotated array**: compare `nums[mid]` with `nums[hi]`.
- **Search on the answer**: binary search over possible answers, with a feasibility check that is monotonic (integer square root, minimum eating speed, minimum ship capacity).

```javascript
// O(log n) time, O(1) space. Distinct values.
function searchRotated(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (nums[mid] === target) return mid;
    if (nums[lo] <= nums[mid]) { // left half sorted
      if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
      else lo = mid + 1;
    } else {                     // right half sorted
      if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
      else hi = mid - 1;
    }
  }
  return -1;
}

function findMinRotated(nums) { // distinct values
  let lo = 0, hi = nums.length - 1;
  while (lo < hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (nums[mid] > nums[hi]) lo = mid + 1;
    else hi = mid;
  }
  return nums[lo];
}

// Integer square root: largest m with m*m <= x. O(log x).
function mySqrt(x) {
  let lo = 0, hi = x, answer = 0;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (mid * mid <= x) {
      answer = mid;
      lo = mid + 1;
    } else hi = mid - 1;
  }
  return answer;
}

// Smallest eating speed that finishes all piles within h hours.
// O(n log max(piles)) time, O(1) space.
function minEatingSpeed(piles, h) {
  let lo = 1, hi = Math.max(...piles);
  while (lo < hi) {
    const speed = lo + ((hi - lo) >> 1);
    const hours = piles.reduce((sum, p) => sum + Math.ceil(p / speed), 0);
    if (hours <= h) hi = speed;
    else lo = speed + 1;
  }
  return lo;
}

console.log(searchRotated([4, 5, 6, 7, 0, 1, 2], 0), searchRotated([4, 5, 6, 7, 0, 1, 2], 3)); // 4 -1
console.log(findMinRotated([4, 5, 6, 7, 0, 1, 2]), findMinRotated([1, 2, 3])); // 0 1
console.log(mySqrt(8), mySqrt(16), mySqrt(0)); // 2 4 0
console.log(minEatingSpeed([3, 6, 7, 11], 8)); // 4
```

---

## Algorithm Paradigms

### 28. What is dynamic programming, and what are the common patterns?

Dynamic programming (DP) applies when a problem has **overlapping subproblems** and **optimal substructure**. Steps: define the state, write the recurrence, set base cases, choose the evaluation order (top-down with memoization or bottom-up table), then reduce space if only the last row or few values are used.

| Pattern | Examples | Typical complexity |
|---------|----------|--------------------|
| 1D linear | Climbing stairs, house robber | O(n) time, O(1) space |
| Unbounded choice | Coin change | O(amount × coins) time |
| 0/1 choice | 0/1 knapsack | O(n × capacity) time |
| Two sequences | LCS, edit distance | O(m × n) time |
| Increasing subsequence | LIS | O(n log n) with binary search |

```javascript
// Climbing stairs: ways(n) = ways(n-1) + ways(n-2). O(n) time, O(1) space.
function climbStairs(n) {
  let prev = 1, curr = 1;
  for (let i = 2; i <= n; i++) [prev, curr] = [curr, prev + curr];
  return curr;
}

// House robber: no two adjacent houses. O(n) time, O(1) space.
function rob(nums) {
  let skip = 0, take = 0;
  for (const x of nums) [skip, take] = [Math.max(skip, take), skip + x];
  return Math.max(skip, take);
}

// Coin change: fewest coins for amount, -1 if impossible. O(amount * coins) time, O(amount) space.
function coinChange(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a) dp[a] = Math.min(dp[a], dp[a - coin] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}

// 0/1 knapsack with a 1D array. Iterate capacity downward so each item is used once.
// O(n * capacity) time, O(capacity) space.
function knapsack(weights, values, capacity) {
  const dp = Array(capacity + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    for (let w = capacity; w >= weights[i]; w--) {
      dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
    }
  }
  return dp[capacity];
}

// Longest common subsequence. O(m * n) time and space.
function longestCommonSubsequence(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1] + 1
        : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[a.length][b.length];
}

// Edit distance (insert, delete, replace). O(m * n) time and space.
function minDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = a[i - 1] === b[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[a.length][b.length];
}

// Longest strictly increasing subsequence. tails[i] = smallest tail of an
// increasing subsequence of length i + 1. O(n log n) time, O(n) space.
function lengthOfLIS(nums) {
  const tails = [];
  for (const num of nums) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < num) lo = mid + 1;
      else hi = mid;
    }
    tails[lo] = num;
  }
  return tails.length;
}

console.log(climbStairs(5), rob([2, 7, 9, 3, 1]));                  // 8 12
console.log(coinChange([1, 2, 5], 11), coinChange([2], 3), coinChange([1], 0)); // 3 -1 0
console.log(knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7));               // 9
console.log(longestCommonSubsequence('abcde', 'ace'));              // 3
console.log(minDistance('horse', 'ros'), minDistance('', 'abc'));   // 3 3
console.log(lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]), lengthOfLIS([2, 2, 2])); // 4 1
```

### 29. What are greedy algorithms?

A greedy algorithm makes the locally best choice at each step and never reconsiders. It is correct only when the problem has the **greedy-choice property**, usually shown with an exchange argument. When it does not hold, use DP. Example: coins `[1, 3, 4]` and amount `6`. Greedy takes `4 + 1 + 1` (3 coins) while the optimum is `3 + 3` (2 coins).

```javascript
// Activity selection: sort by end time, take every compatible activity.
// O(n log n) time, O(n) space.
function activitySelection(start, end) {
  const activities = start.map((s, i) => ({ start: s, end: end[i] }))
    .sort((a, b) => a.end - b.end);
  const selected = [];
  let lastEnd = -Infinity;
  for (const a of activities) {
    if (a.start >= lastEnd) {
      selected.push(a);
      lastEnd = a.end;
    }
  }
  return selected;
}

// Fractional knapsack: take items by value/weight ratio. O(n log n) time.
function fractionalKnapsack(weights, values, capacity) {
  const items = weights.map((w, i) => ({ w, v: values[i], ratio: values[i] / w }))
    .sort((a, b) => b.ratio - a.ratio);
  let total = 0, remaining = capacity;
  for (const item of items) {
    if (remaining <= 0) break;
    const take = Math.min(item.w, remaining);
    total += take * item.ratio;
    remaining -= take;
  }
  return total;
}

// Jump game: can you reach the last index? O(n) time, O(1) space.
function canJump(nums) {
  let reach = 0;
  for (let i = 0; i < nums.length; i++) {
    if (i > reach) return false;
    reach = Math.max(reach, i + nums[i]);
  }
  return true;
}

console.log(activitySelection([1, 3, 0, 5, 8, 5], [2, 4, 6, 7, 9, 9]).length); // 4
console.log(fractionalKnapsack([10, 20, 30], [60, 100, 120], 50));              // 240
console.log(canJump([2, 3, 1, 1, 4]), canJump([3, 2, 1, 0, 4]), canJump([]));   // true false true
console.log(coinChange([1, 3, 4], 6)); // 2 (DP finds it; greedy would give 3)
```

### 30. What is backtracking?

Backtracking builds a solution step by step, and undoes (backtracks) a choice when it leads to a dead end. The pattern is **choose, explore, un-choose**. Pruning invalid branches early is what keeps it practical. Complexity is exponential or factorial in the worst case: subsets O(n · 2ⁿ), permutations O(n · n!).

```javascript
// All subsets. O(n * 2^n) time.
function subsets(nums) {
  const result = [];
  (function backtrack(start, current) {
    result.push([...current]);
    for (let i = start; i < nums.length; i++) {
      current.push(nums[i]);
      backtrack(i + 1, current);
      current.pop();
    }
  })(0, []);
  return result;
}

// All permutations of distinct numbers. O(n * n!) time, O(n) extra space.
function permute(nums) {
  const result = [];
  const used = Array(nums.length).fill(false);
  (function backtrack(current) {
    if (current.length === nums.length) {
      result.push([...current]);
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      current.push(nums[i]);
      backtrack(current);
      current.pop();
      used[i] = false;
    }
  })([]);
  return result;
}

// Combinations summing to target; each candidate may be reused.
// Sorting lets us stop a loop as soon as a candidate is too large.
function combinationSum(candidates, target) {
  const nums = [...candidates].sort((a, b) => a - b);
  const result = [];
  (function backtrack(start, remaining, current) {
    if (remaining === 0) {
      result.push([...current]);
      return;
    }
    for (let i = start; i < nums.length && nums[i] <= remaining; i++) {
      current.push(nums[i]);
      backtrack(i, remaining - nums[i], current);
      current.pop();
    }
  })(0, target, []);
  return result;
}

// N-Queens with O(1) conflict checks using column and diagonal sets.
// Roughly O(n!) time.
function solveNQueens(n) {
  const result = [];
  const cols = new Set(), diag = new Set(), anti = new Set();
  const queens = []; // queens[row] = column
  (function backtrack(row) {
    if (row === n) {
      result.push(queens.map((c) => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1)));
      return;
    }
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || diag.has(row - c) || anti.has(row + c)) continue;
      cols.add(c); diag.add(row - c); anti.add(row + c);
      queens.push(c);
      backtrack(row + 1);
      queens.pop();
      cols.delete(c); diag.delete(row - c); anti.delete(row + c);
    }
  })(0);
  return result;
}

console.log(subsets([1, 2, 3]).length);              // 8
console.log(permute([1, 2, 3]).length);              // 6
console.log(combinationSum([2, 3, 6, 7], 7));        // [ [ 2, 2, 3 ], [ 7 ] ]
console.log(solveNQueens(4));                        // [ [ '.Q..', '...Q', 'Q...', '..Q.' ], [ '..Q.', 'Q...', '...Q', '.Q..' ] ]
console.log(solveNQueens(8).length);                 // 92
```

### 31. What are the common bit manipulation techniques?

JavaScript bitwise operators convert numbers to **32-bit signed integers**. Use `>>>` for an unsigned right shift and `>>> 0` to read a result as unsigned.

| Trick | Expression |
|-------|------------|
| Test bit `i` | `(n >> i) & 1` |
| Set / clear / toggle bit `i` | `n \| (1 << i)`, `n & ~(1 << i)`, `n ^ (1 << i)` |
| Clear the lowest set bit | `n & (n - 1)` |
| Isolate the lowest set bit | `n & -n` |
| `a ^ a = 0`, `a ^ 0 = a` | Cancels duplicates |

```javascript
const isPowerOfTwo = (n) => n > 0 && (n & (n - 1)) === 0; // O(1)

function countSetBits(n) { // O(number of set bits), 32-bit input
  let count = 0;
  n >>>= 0;
  while (n) {
    n &= n - 1;
    count++;
  }
  return count;
}

// Every element appears twice except one. O(n) time, O(1) space.
const singleNumber = (nums) => nums.reduce((acc, x) => acc ^ x, 0);

// Missing number in 0..n. O(n) time, O(1) space.
function missingNumber(nums) {
  let xor = nums.length;
  nums.forEach((x, i) => { xor ^= i ^ x; });
  return xor;
}

function reverseBits(n) { // 32-bit, returns unsigned. O(32)
  let result = 0;
  for (let i = 0; i < 32; i++) {
    result = (result << 1) | (n & 1);
    n >>>= 1;
  }
  return result >>> 0;
}

// Subsets via bitmask. O(n * 2^n); only valid for n <= 30.
function subsetsBitMask(nums) {
  const result = [];
  for (let mask = 0; mask < (1 << nums.length); mask++) {
    const subset = [];
    for (let i = 0; i < nums.length; i++) if (mask & (1 << i)) subset.push(nums[i]);
    result.push(subset);
  }
  return result;
}

console.log(isPowerOfTwo(16), isPowerOfTwo(18), isPowerOfTwo(0)); // true false false
console.log(countSetBits(11), countSetBits(-1));                  // 3 32
console.log(singleNumber([4, 1, 2, 1, 2]), missingNumber([3, 0, 1])); // 4 2
console.log(reverseBits(43261596));                               // 964176192
console.log(subsetsBitMask([1, 2, 3]).length);                    // 8
```

---

## Advanced Data Structures and Algorithms

### 32. What are segment trees and Fenwick trees?

Both answer range queries with point updates in O(log n).

- **Fenwick tree (BIT)**: simpler and smaller (O(n) space), but limited to operations with an inverse such as sums.
- **Segment tree**: more general (min, max, gcd and, with lazy propagation, range updates). Build is O(n), query and update are O(log n), and space is O(n) (the `4n` array below is a safe upper bound).

Compared with a prefix-sum array (O(1) query, O(n) update), these balance both operations.

```javascript
class SegmentTree { // range sum
  constructor(arr) {
    this.n = arr.length;
    this.tree = Array(4 * Math.max(1, this.n)).fill(0);
    if (this.n) this._build(arr, 0, 0, this.n - 1);
  }
  _build(arr, node, lo, hi) {
    if (lo === hi) {
      this.tree[node] = arr[lo];
      return;
    }
    const mid = (lo + hi) >> 1;
    this._build(arr, 2 * node + 1, lo, mid);
    this._build(arr, 2 * node + 2, mid + 1, hi);
    this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
  }
  query(left, right) { return this._query(0, 0, this.n - 1, left, right); } // inclusive
  _query(node, lo, hi, left, right) {
    if (left > hi || right < lo) return 0;
    if (left <= lo && hi <= right) return this.tree[node];
    const mid = (lo + hi) >> 1;
    return this._query(2 * node + 1, lo, mid, left, right) +
           this._query(2 * node + 2, mid + 1, hi, left, right);
  }
  update(index, value) { this._update(0, 0, this.n - 1, index, value); }
  _update(node, lo, hi, index, value) {
    if (lo === hi) {
      this.tree[node] = value;
      return;
    }
    const mid = (lo + hi) >> 1;
    if (index <= mid) this._update(2 * node + 1, lo, mid, index, value);
    else this._update(2 * node + 2, mid + 1, hi, index, value);
    this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
  }
}

class FenwickTree { // prefix sums, 0-based public API
  constructor(n) {
    this.size = n;
    this.tree = Array(n + 1).fill(0);
  }
  add(index, delta) { // O(log n)
    for (let i = index + 1; i <= this.size; i += i & -i) this.tree[i] += delta;
  }
  prefix(index) { // sum of [0..index], O(log n)
    let sum = 0;
    for (let i = index + 1; i > 0; i -= i & -i) sum += this.tree[i];
    return sum;
  }
  range(left, right) {
    return this.prefix(right) - (left > 0 ? this.prefix(left - 1) : 0);
  }
}

const data = [1, 3, 5, 7, 9, 11];
const st = new SegmentTree(data);
console.log(st.query(1, 3));   // 15
st.update(1, 10);
console.log(st.query(1, 3));   // 22

const fw = new FenwickTree(data.length);
data.forEach((x, i) => fw.add(i, x));
console.log(fw.range(1, 3));   // 15
fw.add(1, 7);                  // 3 -> 10
console.log(fw.range(1, 3));   // 22
```

### 33. What are the main string matching algorithms?

Naive matching is O(n · m). Two better approaches:

- **KMP**: precompute for the pattern the longest proper prefix that is also a suffix (the `lps` table) so the text index never moves backward. Time O(n + m), space O(m).
- **Rabin-Karp**: compare rolling hashes of the pattern and each text window, and verify on a hash match. Expected O(n + m); worst case O(n · m) when many hashes collide. It extends well to multi-pattern search.

```javascript
function computeLPS(pattern) {
  const lps = Array(pattern.length).fill(0);
  let len = 0;
  for (let i = 1; i < pattern.length; ) {
    if (pattern[i] === pattern[len]) lps[i++] = ++len;
    else if (len > 0) len = lps[len - 1];
    else lps[i++] = 0;
  }
  return lps;
}

// All start indices of pattern in text. O(n + m) time, O(m) space.
function kmpSearch(text, pattern) {
  if (pattern.length === 0) return [];
  const lps = computeLPS(pattern);
  const matches = [];
  let j = 0;
  for (let i = 0; i < text.length; i++) {
    while (j > 0 && text[i] !== pattern[j]) j = lps[j - 1];
    if (text[i] === pattern[j]) j++;
    if (j === pattern.length) {
      matches.push(i - j + 1);
      j = lps[j - 1];
    }
  }
  return matches;
}

// Rabin-Karp with a rolling hash modulo a small prime (small for readability; use a larger one in practice).
function rabinKarp(text, pattern) {
  const m = pattern.length, n = text.length;
  if (m === 0 || m > n) return [];
  const base = 256, mod = 101;
  let high = 1; // base^(m-1) % mod
  for (let i = 0; i < m - 1; i++) high = (high * base) % mod;

  let ph = 0, th = 0;
  for (let i = 0; i < m; i++) {
    ph = (ph * base + pattern.charCodeAt(i)) % mod;
    th = (th * base + text.charCodeAt(i)) % mod;
  }
  const matches = [];
  for (let i = 0; i <= n - m; i++) {
    if (ph === th && text.startsWith(pattern, i)) matches.push(i); // verify to rule out collisions
    if (i < n - m) {
      th = (base * (th - text.charCodeAt(i) * high) + text.charCodeAt(i + m)) % mod;
      if (th < 0) th += mod;
    }
  }
  return matches;
}

console.log(computeLPS('ABABCABAB'));                     // [ 0, 0, 1, 2, 0, 1, 2, 3, 4 ]
console.log(kmpSearch('ABABDABACDABABCABAB', 'ABABCABAB')); // [ 10 ]
console.log(kmpSearch('aaaa', 'aa'), rabinKarp('aaaa', 'aa')); // [ 0, 1, 2 ] [ 0, 1, 2 ]
console.log(rabinKarp('GEEKS FOR GEEKS', 'GEEK'));        // [ 0, 10 ]
```

### 34. What are common matrix problems?

Matrix problems are index manipulation. State the loop bounds clearly and test with 1×1, 1×n and n×1 inputs.

- **Rotate 90° clockwise in place**: transpose, then reverse each row. O(n²) time, O(1) space.
- **Spiral order**: shrink four boundaries. O(m · n) time.
- **Search a matrix whose rows and columns are sorted**: start at the top-right corner. Each step removes a row or column. O(m + n) time, O(1) space.

```javascript
function rotate(matrix) {
  const n = matrix.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];
    }
  }
  matrix.forEach((row) => row.reverse());
  return matrix;
}

function spiralOrder(matrix) {
  if (!matrix.length) return [];
  const result = [];
  let top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) result.push(matrix[top][c]);
    top++;
    for (let r = top; r <= bottom; r++) result.push(matrix[r][right]);
    right--;
    if (top <= bottom) {
      for (let c = right; c >= left; c--) result.push(matrix[bottom][c]);
      bottom--;
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r--) result.push(matrix[r][left]);
      left++;
    }
  }
  return result;
}

function searchMatrix(matrix, target) {
  if (!matrix.length || !matrix[0].length) return false;
  let row = 0, col = matrix[0].length - 1;
  while (row < matrix.length && col >= 0) {
    const value = matrix[row][col];
    if (value === target) return true;
    if (value > target) col--;
    else row++;
  }
  return false;
}

console.log(rotate([[1, 2, 3], [4, 5, 6], [7, 8, 9]])); // [ [ 7, 4, 1 ], [ 8, 5, 2 ], [ 9, 6, 3 ] ]
console.log(spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]])); // [ 1, 2, 3, 6, 9, 8, 7, 4, 5 ]
console.log(spiralOrder([[1, 2, 3, 4]]), spiralOrder([[1], [2], [3]])); // [ 1, 2, 3, 4 ] [ 1, 2, 3 ]
const sortedGrid = [[1, 4, 7, 11], [2, 5, 8, 12], [3, 6, 9, 16], [10, 13, 14, 17]];
console.log(searchMatrix(sortedGrid, 5), searchMatrix(sortedGrid, 15)); // true false
```

### 35. How do you design an LRU cache?

A Least Recently Used cache evicts the entry that was used longest ago when it is full. `get` and `put` must be O(1). The classic design is a hash map plus a doubly linked list. In JavaScript, `Map` iterates in insertion order, so deleting and re-inserting a key moves it to the "most recent" end, and `map.keys().next().value` is the least recent key. Space is O(capacity).

```javascript
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) { // O(1)
    if (!this.cache.has(key)) return -1;
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value); // mark as most recently used
    return value;
  }

  put(key, value) { // O(1)
    if (this.capacity <= 0) return;
    if (this.cache.has(key)) this.cache.delete(key);
    else if (this.cache.size >= this.capacity) {
      this.cache.delete(this.cache.keys().next().value); // evict the least recently used
    }
    this.cache.set(key, value);
  }
}

const lru = new LRUCache(2);
lru.put(1, 1);
lru.put(2, 2);
console.log(lru.get(1)); // 1
lru.put(3, 3);           // evicts key 2
console.log(lru.get(2)); // -1
lru.put(4, 4);           // evicts key 1
console.log(lru.get(1), lru.get(3), lru.get(4)); // -1 3 4
```

### 36. How do you design an LFU cache?

A Least Frequently Used cache evicts the entry with the lowest use count, and breaks ties by evicting the least recently used among them. This O(1) design keeps three maps: key to value, key to frequency, and frequency to an insertion-ordered `Set` of keys, plus the current `minFreq`. Space is O(capacity).

```javascript
class LFUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.minFreq = 0;
    this.values = new Map();    // key -> value
    this.freqs = new Map();     // key -> frequency
    this.buckets = new Map();   // frequency -> Set of keys (insertion order = recency)
  }

  get(key) { // O(1)
    if (!this.values.has(key)) return -1;
    this._touch(key);
    return this.values.get(key);
  }

  put(key, value) { // O(1)
    if (this.capacity <= 0) return;
    if (this.values.has(key)) {
      this.values.set(key, value);
      this._touch(key);
      return;
    }
    if (this.values.size >= this.capacity) this._evict();
    this.values.set(key, value);
    this.freqs.set(key, 1);
    if (!this.buckets.has(1)) this.buckets.set(1, new Set());
    this.buckets.get(1).add(key);
    this.minFreq = 1;
  }

  _touch(key) {
    const freq = this.freqs.get(key);
    const bucket = this.buckets.get(freq);
    bucket.delete(key);
    if (bucket.size === 0) {
      this.buckets.delete(freq);
      if (this.minFreq === freq) this.minFreq++;
    }
    this.freqs.set(key, freq + 1);
    if (!this.buckets.has(freq + 1)) this.buckets.set(freq + 1, new Set());
    this.buckets.get(freq + 1).add(key);
  }

  _evict() {
    const bucket = this.buckets.get(this.minFreq);
    const key = bucket.values().next().value;
    bucket.delete(key);
    if (bucket.size === 0) this.buckets.delete(this.minFreq);
    this.values.delete(key);
    this.freqs.delete(key);
  }
}

const lfu = new LFUCache(2);
lfu.put(1, 1);
lfu.put(2, 2);
console.log(lfu.get(1)); // 1
lfu.put(3, 3);           // evicts key 2 (lowest frequency)
console.log(lfu.get(2)); // -1
console.log(lfu.get(3)); // 3
lfu.put(4, 4);           // keys 1 and 3 both have frequency 2; evicts key 1 (least recent)
console.log(lfu.get(1), lfu.get(3), lfu.get(4)); // -1 3 4
```
