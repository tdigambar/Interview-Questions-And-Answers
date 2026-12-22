# JavaScript Programming Problems & Solutions

Interview-style JavaScript problems with tested solutions, complexity analysis, and notes on edge cases. Every solution was run on Node.js (the repo targets Node 20, see `.nvmrc`) and the outputs shown in comments match what the code prints. Examples are self-contained: paste one into a Node.js file or a browser console to run it.

For concepts and theory behind these problems, see the [JavaScript README](./README.md).

**Conventions**
- Each problem has a difficulty (Easy, Medium, Hard), a problem statement, code, complexity, and notes.
- Problems are numbered `section.problem` and ordered by difficulty within each topic area where possible.
- `console.log` comments show the printed value. Where the printed form is long, `JSON.stringify` is used.

---

## Table of Contents

- [1. Strings](#1-strings)
  - [1.1 Reverse a String](#11-reverse-a-string)
  - [1.2 Palindrome Check](#12-palindrome-check)
  - [1.3 Count Vowels](#13-count-vowels)
  - [1.4 Capitalize Every Word](#14-capitalize-every-word)
  - [1.5 Reverse the Words in a Sentence](#15-reverse-the-words-in-a-sentence)
  - [1.6 First Repeating Character](#16-first-repeating-character)
  - [1.7 First Non-Repeating Character](#17-first-non-repeating-character)
  - [1.8 Valid Parentheses](#18-valid-parentheses)
  - [1.9 Longest Substring Without Repeating Characters](#19-longest-substring-without-repeating-characters)
  - [1.10 Group Anagrams](#110-group-anagrams)
  - [1.11 Parse a Query String](#111-parse-a-query-string)
- [2. Arrays](#2-arrays)
  - [2.1 FizzBuzz](#21-fizzbuzz)
  - [2.2 Remove Duplicates (uniq)](#22-remove-duplicates-uniq)
  - [2.3 Two Sum](#23-two-sum)
  - [2.4 Most Frequent Element](#24-most-frequent-element)
  - [2.5 Missing Number](#25-missing-number)
  - [2.6 Second Largest Element](#26-second-largest-element)
  - [2.7 Rotate an Array](#27-rotate-an-array)
  - [2.8 Chunk an Array](#28-chunk-an-array)
  - [2.9 Group By](#29-group-by)
  - [2.10 Flatten a Nested Array](#210-flatten-a-nested-array)
  - [2.11 Merge Two Sorted Arrays](#211-merge-two-sorted-arrays)
  - [2.12 Segregate 0s and 1s](#212-segregate-0s-and-1s)
  - [2.13 Binary Search](#213-binary-search)
  - [2.14 Best Time to Buy and Sell Stock](#214-best-time-to-buy-and-sell-stock)
  - [2.15 Maximum Subarray (Kadane's Algorithm)](#215-maximum-subarray-kadanes-algorithm)
  - [2.16 Search in a Rotated Sorted Array](#216-search-in-a-rotated-sorted-array)
  - [2.17 Merge Overlapping Intervals](#217-merge-overlapping-intervals)
- [3. Numbers and Math](#3-numbers-and-math)
  - [3.1 Sum of Numbers Without a Loop](#31-sum-of-numbers-without-a-loop)
  - [3.2 Prime Numbers up to N](#32-prime-numbers-up-to-n)
  - [3.3 Factorial](#33-factorial)
  - [3.4 Fibonacci Number](#34-fibonacci-number)
  - [3.5 ASCII Pyramid](#35-ascii-pyramid)
- [4. Objects and JSON](#4-objects-and-json)
  - [4.1 Flatten an Object to Dot Notation](#41-flatten-an-object-to-dot-notation)
  - [4.2 Deep Clone](#42-deep-clone)
  - [4.3 Deep Equal](#43-deep-equal)
  - [4.4 JSON.stringify Basics](#44-jsonstringify-basics)
- [5. Data Structures and Algorithms](#5-data-structures-and-algorithms)
  - [5.1 Reverse a Linked List](#51-reverse-a-linked-list)
  - [5.2 Binary Tree Inorder Traversal](#52-binary-tree-inorder-traversal)
  - [5.3 Graph Traversal: DFS and BFS](#53-graph-traversal-dfs-and-bfs)
  - [5.4 LRU Cache](#54-lru-cache)
  - [5.5 Event Emitter](#55-event-emitter)
  - [5.6 Observable (Observer Pattern)](#56-observable-observer-pattern)
- [6. Functions and Language Internals](#6-functions-and-language-internals)
  - [6.1 Once](#61-once)
  - [6.2 Compose and Pipe](#62-compose-and-pipe)
  - [6.3 Curry](#63-curry)
  - [6.4 Memoize](#64-memoize)
  - [6.5 Debounce (Leading, Trailing, Cancel, Flush)](#65-debounce-leading-trailing-cancel-flush)
  - [6.6 Throttle (Leading, Trailing, Cancel)](#66-throttle-leading-trailing-cancel)
  - [6.7 Implement call, apply, and bind](#67-implement-call-apply-and-bind)
  - [6.8 Array map, filter, and reduce Polyfills](#68-array-map-filter-and-reduce-polyfills)
- [7. Async JavaScript](#7-async-javascript)
  - [7.1 Sleep and Timeout Wrapper](#71-sleep-and-timeout-wrapper)
  - [7.2 Promise.all, allSettled, race, and any](#72-promiseall-allsettled-race-and-any)
  - [7.3 Promise Pool with a Concurrency Limit](#73-promise-pool-with-a-concurrency-limit)
  - [7.4 Retry with Exponential Backoff](#74-retry-with-exponential-backoff)
- [8. Output Prediction Puzzles](#8-output-prediction-puzzles)
  - [8.1 Closures in Loops](#81-closures-in-loops)
  - [8.2 `this` Puzzles](#82-this-puzzles)
  - [8.3 Event Loop Order](#83-event-loop-order)
  - [8.4 Promise Chain Ordering](#84-promise-chain-ordering)

---

## 1. Strings

### 1.1 Reverse a String

**Difficulty:** Easy

**Problem:** Reverse a string without using `reverse()`. Then make it safe for emoji and combining characters.

```javascript
// Backward loop: reverses UTF-16 code units.
const reverseString = (str) => {
  let result = '';
  for (let i = str.length - 1; i >= 0; i--) result += str[i];
  return result;
};

// Iterates by code point, so emoji (surrogate pairs) stay intact.
const reverseCodePoints = (str) => [...str].reverse().join('');

// Iterates by grapheme cluster, so "e" + combining accent stays together.
const reverseGraphemes = (str) =>
  [...new Intl.Segmenter().segment(str)].map((s) => s.segment).reverse().join('');

console.log(reverseString('Hello World')); // dlroW olleH
console.log(reverseString('') === '');      // true
// The surrogate pair of the emoji is split, so the result is not 'b😀a'.
console.log(reverseString('a😀b') === 'b😀a');      // false
console.log(reverseCodePoints('a😀b') === 'b😀a');  // true
// Code points still detach the combining accent from its base letter.
console.log(reverseCodePoints('ae\u0301') === 'e\u0301a');  // false
console.log(reverseGraphemes('ae\u0301') === 'e\u0301a');   // true
```

**Complexity:** Time O(n), space O(n).

**Notes:**
- Strings are immutable, so an in-place reverse is impossible; O(n) extra space is the minimum.
- `Intl.Segmenter` is available in Node 16+ and current browsers.

---

### 1.2 Palindrome Check

**Difficulty:** Easy

**Problem:** Check whether a string reads the same forwards and backwards, ignoring case and anything that is not a letter or digit.

```javascript
const isPalindrome = (str) => {
  const chars = [...str.toLowerCase()].filter((c) => /[\p{L}\p{N}]/u.test(c));
  for (let left = 0, right = chars.length - 1; left < right; left++, right--) {
    if (chars[left] !== chars[right]) return false;
  }
  return true;
};

console.log(isPalindrome('A man, a plan, a canal: Panama')); // true
console.log(isPalindrome('Madam'));  // true
console.log(isPalindrome('Hello'));  // false
console.log(isPalindrome(''));       // true
console.log(isPalindrome('été'));    // true
console.log(isPalindrome('0P'));     // false
```

**Complexity:** Time O(n), space O(n) for the cleaned character array.

**Notes:**
- `/[^a-zA-Z0-9]/` would delete non-English letters, so `\p{L}\p{N}` with the `u` flag is used instead.
- A true O(1)-space version skips non-alphanumeric characters with two pointers on the original string (works on UTF-16 units only).

---

### 1.3 Count Vowels

**Difficulty:** Easy

**Problem:** Count the vowels (`a e i o u`, either case) in a string.

```javascript
const countVowels = (str) => (str.match(/[aeiou]/gi) ?? []).length;

const countVowelsLoop = (str) => {
  const vowels = new Set('aeiouAEIOU');
  let count = 0;
  for (const ch of str) if (vowels.has(ch)) count++;
  return count;
};

console.log(countVowels('JavaScript'));     // 3
console.log(countVowelsLoop('HELLO World')); // 3
console.log(countVowels('rhythm'));         // 0
console.log(countVowels(''));               // 0
```

**Complexity:** Time O(n), space O(1) for the loop (O(n) for the regex match array).

**Notes:** `match` returns `null` when there is no match, hence `?? []`. Accented vowels (`é`) are not counted.

---

### 1.4 Capitalize Every Word

**Difficulty:** Easy

**Problem:** Upper-case the first letter of each word and lower-case the rest.

```javascript
const capitalizeWords = (sentence) =>
  sentence.toLowerCase().replace(/(^|\s)\S/gu, (match) => match.toUpperCase());

console.log(capitalizeWords('hello world'));      // Hello World
console.log(capitalizeWords('HELLO wORLD'));      // Hello World
console.log(capitalizeWords("don't stop"));       // Don't Stop
console.log(capitalizeWords(''));                 //

// Common bug: \b treats the apostrophe as a word boundary.
console.log("don't stop".replace(/\b\w/g, (c) => c.toUpperCase())); // Don'T Stop
```

**Complexity:** Time O(n), space O(n).

**Notes:** Splitting on `' '` and mapping works too but breaks on tabs and newlines. Drop `toLowerCase()` if the rest of each word must be preserved (`iPhone` stays `iPhone`).

---

### 1.5 Reverse the Words in a Sentence

**Difficulty:** Easy

**Problem:** Reverse the order of words and collapse extra whitespace.

```javascript
const reverseWords = (sentence) => sentence.trim().split(/\s+/).reverse().join(' ');

console.log(reverseWords('  JavaScript is   powerful  ')); // powerful is JavaScript
console.log(reverseWords('one'));                           // one
console.log(JSON.stringify(reverseWords('   ')));           // ""
```

**Complexity:** Time O(n), space O(n).

**Notes:** `''.split(/\s+/)` returns `['']`, which joins back to `''`, so empty input needs no special case.

---

### 1.6 First Repeating Character

**Difficulty:** Easy

**Problem:** Return the first character whose second occurrence is reached earliest while scanning left to right, or `null` if all characters are distinct.

```javascript
const firstRepeatingChar = (str) => {
  const seen = new Set();
  for (const ch of str) {
    if (seen.has(ch)) return ch;
    seen.add(ch);
  }
  return null;
};

console.log(firstRepeatingChar('success')); // c
console.log(firstRepeatingChar('hello'));   // l
console.log(firstRepeatingChar('abc'));     // null
console.log(firstRepeatingChar(''));        // null
```

**Complexity:** Time O(n), space O(k) where k is the number of distinct characters.

**Notes:** In `success`, `s` also repeats, but `c` hits its second occurrence first (index 3 versus index 5). Clarify this definition in an interview.

---

### 1.7 First Non-Repeating Character

**Difficulty:** Easy

**Problem:** Return the index of the first character that appears exactly once, or `-1`.

```javascript
const firstUniqueChar = (str) => {
  const counts = new Map();
  for (const ch of str) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  let index = 0;
  for (const ch of str) {
    if (counts.get(ch) === 1) return index;
    index += ch.length; // index in UTF-16 units, matches str[index]
  }
  return -1;
};

console.log(firstUniqueChar('loveleetcode')); // 2
console.log(firstUniqueChar('aabb'));         // -1
console.log(firstUniqueChar(''));             // -1
console.log(firstUniqueChar('😀😀x'));        // 4
```

**Complexity:** Time O(n), space O(k) for k distinct characters. It is O(1) only if the alphabet is fixed (for example `a-z`).

**Notes:** A plain object counter would break on keys such as `__proto__`; a `Map` has no such problem.

---

### 1.8 Valid Parentheses

**Difficulty:** Easy

**Problem:** Given a string of `()[]{}` characters, check that brackets close in the correct order. Any other character makes the string invalid.

```javascript
const isValidParentheses = (str) => {
  const openerFor = new Map([[')', '('], [']', '['], ['}', '{']]);
  const openers = new Set(openerFor.values());
  const stack = [];

  for (const ch of str) {
    if (openers.has(ch)) stack.push(ch);
    else if (openerFor.has(ch)) {
      if (stack.pop() !== openerFor.get(ch)) return false;
    } else return false;
  }
  return stack.length === 0;
};

console.log(isValidParentheses('()[]{}')); // true
console.log(isValidParentheses('{[()]}')); // true
console.log(isValidParentheses('([)]'));   // false
console.log(isValidParentheses('(('));     // false
console.log(isValidParentheses(')'));      // false
console.log(isValidParentheses(''));       // true
```

**Complexity:** Time O(n), space O(n).

**Notes:** `stack.pop()` on an empty stack returns `undefined`, which never equals an opener, so a leading closer is rejected without a separate length check.

---

### 1.9 Longest Substring Without Repeating Characters

**Difficulty:** Medium

**Problem:** Return the length of the longest substring with no repeated character (sliding window).

```javascript
const lengthOfLongestSubstring = (s) => {
  const lastSeen = new Map();
  let left = 0;
  let best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch)) left = Math.max(left, lastSeen.get(ch) + 1);
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
};

console.log(lengthOfLongestSubstring('abcabcbb')); // 3
console.log(lengthOfLongestSubstring('bbbbb'));    // 1
console.log(lengthOfLongestSubstring('pwwkew'));   // 3
console.log(lengthOfLongestSubstring('abba'));     // 2
console.log(lengthOfLongestSubstring(''));         // 0
```

**Complexity:** Time O(n), space O(min(n, k)) where k is the alphabet size.

**Notes:** `Math.max(left, ...)` stops the window from moving backwards (the `abba` case). Indexes are UTF-16 units, so emoji count as two.

---

### 1.10 Group Anagrams

**Difficulty:** Medium

**Problem:** Group words that are anagrams of each other.

```javascript
const groupAnagrams = (words) => {
  const groups = new Map();
  for (const word of words) {
    const key = [...word].sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(word);
  }
  return [...groups.values()];
};

console.log(JSON.stringify(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])));
// [["eat","tea","ate"],["tan","nat"],["bat"]]
console.log(JSON.stringify(groupAnagrams([''])));  // [[""]]
console.log(JSON.stringify(groupAnagrams([])));    // []
```

**Complexity:** Time O(n · k log k) for n words of average length k, space O(n · k).

**Notes:**
- A count-based key (`Array(26).fill(0)` joined with `#`) gives O(n · k) but only works for lowercase `a-z`.
- `Object.groupBy` / `Map.groupBy` need Node 21+, so they are avoided here (the repo targets Node 20).

---

### 1.11 Parse a Query String

**Difficulty:** Medium

**Problem:** Turn `?a=1&b=2&a=3&c=hello%20world&d` into an object. Repeated keys become arrays, a key without `=` gets `''`, and `+` means space.

```javascript
const decode = (s) => decodeURIComponent(s.replace(/\+/g, ' '));

const parseQuery = (queryString) => {
  const entries = new Map(); // a Map keeps keys like "__proto__" harmless
  for (const pair of queryString.replace(/^\?/, '').split('&')) {
    if (!pair) continue;
    const eq = pair.indexOf('=');
    const key = decode(eq === -1 ? pair : pair.slice(0, eq));
    const value = eq === -1 ? '' : decode(pair.slice(eq + 1));
    if (!entries.has(key)) entries.set(key, value);
    else entries.set(key, [entries.get(key), value].flat());
  }
  return Object.fromEntries(entries);
};

console.log(JSON.stringify(parseQuery('?a=1&b=2&a=3&c=hello%20world&d')));
// {"a":["1","3"],"b":"2","c":"hello world","d":""}
console.log(JSON.stringify(parseQuery('q=a+b&x=1=2')));  // {"q":"a b","x":"1=2"}
console.log(JSON.stringify(parseQuery('')));             // {}

// Built-in equivalent
console.log(Object.fromEntries(new URLSearchParams('a=1&b=2')).b); // 2
```

**Complexity:** Time O(n), space O(n).

**Notes:** `decodeURIComponent` throws `URIError` on malformed input such as `%E0%A4%A`; wrap it in `try/catch` if the input is untrusted. `Object.fromEntries` creates `__proto__` as an own property, so it cannot pollute `Object.prototype`.

---

## 2. Arrays

### 2.1 FizzBuzz

**Difficulty:** Easy

**Problem:** For `1..n` return `Fizz` for multiples of 3, `Buzz` for multiples of 5, `FizzBuzz` for both, otherwise the number as a string.

```javascript
const fizzBuzz = (n) =>
  Array.from({ length: n }, (_, i) => {
    const num = i + 1;
    return (num % 3 === 0 ? 'Fizz' : '') + (num % 5 === 0 ? 'Buzz' : '') || String(num);
  });

console.log(fizzBuzz(15).join(' '));
// 1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz
console.log(fizzBuzz(0).length); // 0
```

**Complexity:** Time O(n), space O(n).

**Notes:** Building the word from two independent checks avoids the separate `% 15` branch and scales to extra rules.

---

### 2.2 Remove Duplicates (uniq)

**Difficulty:** Easy

**Problem:** Remove duplicates while preserving first-seen order.

```javascript
const uniq = (arr) => [...new Set(arr)];

const uniqBy = (arr, keyFn) => {
  const seen = new Set();
  return arr.filter((item) => {
    const key = keyFn(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

console.log(uniq([1, 2, 2, 3, 1, 4]));                // [ 1, 2, 3, 4 ]
console.log(uniq([NaN, NaN, 0, -0]));                  // [ NaN, 0 ]
console.log(uniq([{ a: 1 }, { a: 1 }]).length);        // 2
console.log(JSON.stringify(uniqBy([{ id: 1 }, { id: 1 }, { id: 2 }], (o) => o.id))); // [{"id":1},{"id":2}]
```

**Complexity:** Time O(n), space O(n).

**Notes:** `Set` uses SameValueZero: `NaN` equals `NaN`, and `0` equals `-0`. Objects compare by reference, so use `uniqBy` for value-based identity. `arr.indexOf(x) === i` also works but is O(n²).

---

### 2.3 Two Sum

**Difficulty:** Easy

**Problem:** Return the indices of two different elements that add up to `target`, or `[]` if none exist.

```javascript
const twoSum = (nums, target) => {
  const indexByValue = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complementIndex = indexByValue.get(target - nums[i]);
    if (complementIndex !== undefined) return [complementIndex, i];
    indexByValue.set(nums[i], i);
  }
  return [];
};

console.log(twoSum([2, 7, 11, 15], 9)); // [ 0, 1 ]
console.log(twoSum([3, 3], 6));         // [ 0, 1 ]
console.log(twoSum([-1, -2, -3], -5));  // [ 1, 2 ]
console.log(twoSum([3], 6));            // []
console.log(twoSum([], 0));             // []
```

**Complexity:** Time O(n), space O(n).

**Notes:** The lookup happens before the insert, so an element is never paired with itself, and duplicates (`[3, 3]`) still work.

---

### 2.4 Most Frequent Element

**Difficulty:** Easy

**Problem:** Return the value that occurs most often. On a tie, return the one that reached the top count first. Return `undefined` for an empty array.

```javascript
const mostFrequent = (arr) => {
  const counts = new Map();
  let best;
  let bestCount = 0;
  for (const value of arr) {
    const count = (counts.get(value) ?? 0) + 1;
    counts.set(value, count);
    if (count > bestCount) {
      best = value;
      bestCount = count;
    }
  }
  return best;
};

console.log(mostFrequent([1, 3, 2, 3, 4, 3, 2])); // 3
console.log(mostFrequent([1, 2, 2, 1]));          // 2
console.log(mostFrequent([]));                    // undefined
```

**Complexity:** Time O(n), space O(k) for k distinct values.

**Notes:** The tie rule is "first to reach the maximum count", which is why `[1, 2, 2, 1]` returns `2`, not `1`. Say so explicitly if an interviewer asks for "first in the array".

---

### 2.5 Missing Number

**Difficulty:** Easy

**Problem:** Given `n` distinct numbers taken from `0..n`, find the missing one.

```javascript
const missingNumber = (nums) => {
  const n = nums.length;
  const expected = (n * (n + 1)) / 2;
  return expected - nums.reduce((sum, x) => sum + x, 0);
};

// XOR variant: no overflow concerns in other languages.
const missingNumberXor = (nums) =>
  nums.reduce((acc, x, i) => acc ^ x ^ (i + 1), 0);

console.log(missingNumber([3, 0, 1]));                      // 2
console.log(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]));    // 8
console.log(missingNumber([0]));                            // 1
console.log(missingNumberXor([3, 0, 1]));                   // 2
console.log(missingNumberXor([0, 1]));                      // 2
```

**Complexity:** Time O(n), space O(1).

**Notes:** In JavaScript the sum is safe until it exceeds `Number.MAX_SAFE_INTEGER` (about 9 × 10¹⁵, so n around 1.3 × 10⁸). The XOR version avoids that limit.

---

### 2.6 Second Largest Element

**Difficulty:** Easy

**Problem:** Return the second largest distinct value, or `null` if there is none.

```javascript
const secondLargest = (arr) => {
  let first = -Infinity;
  let second = -Infinity;
  for (const num of arr) {
    if (num > first) {
      second = first;
      first = num;
    } else if (num < first && num > second) {
      second = num;
    }
  }
  return second === -Infinity ? null : second;
};

console.log(secondLargest([10, 5, 8, 20, 20, 9])); // 10
console.log(secondLargest([5, 5, 5]));             // null
console.log(secondLargest([-3, -1, -2]));          // -2
console.log(secondLargest([1]));                   // null
console.log(secondLargest([]));                    // null
```

**Complexity:** Time O(n), space O(1). The sort-based alternative (`[...new Set(arr)].sort((a, b) => b - a)[1]`) is O(n log n).

**Notes:** Sorting without a comparator would order numbers as strings (`[5, 25, 100].sort()` gives `[100, 25, 5]`), so always pass a numeric comparator such as `(a, b) => b - a`. An input containing `-Infinity` as the real second value is reported as `null`.

---

### 2.7 Rotate an Array

**Difficulty:** Easy

**Problem:** Rotate an array right by `k` positions (negative `k` rotates left) without mutating the input.

```javascript
const rotate = (arr, k) => {
  if (arr.length === 0) return [];
  const offset = ((k % arr.length) + arr.length) % arr.length;
  return [...arr.slice(arr.length - offset), ...arr.slice(0, arr.length - offset)];
};

console.log(rotate([1, 2, 3, 4, 5], 2));  // [ 4, 5, 1, 2, 3 ]
console.log(rotate([1, 2, 3, 4, 5], -1)); // [ 2, 3, 4, 5, 1 ]
console.log(rotate([1, 2, 3], 6));        // [ 1, 2, 3 ]
console.log(rotate([], 3));               // []
```

**Complexity:** Time O(n), space O(n).

**Notes:** `((k % n) + n) % n` normalizes negative and oversized `k`. `slice(-0)` returns the whole array, which is why the code uses `arr.length - offset` instead of a negative index.

---

### 2.8 Chunk an Array

**Difficulty:** Easy

**Problem:** Split an array into pieces of at most `size` elements.

```javascript
const chunk = (arr, size) => {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError('size must be a positive integer');
  }
  const chunks = [];
  for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
  return chunks;
};

console.log(JSON.stringify(chunk([1, 2, 3, 4, 5], 2))); // [[1,2],[3,4],[5]]
console.log(JSON.stringify(chunk([], 3)));              // []
console.log(JSON.stringify(chunk([1, 2], 5)));          // [[1,2]]
try { chunk([1], 0); } catch (e) { console.log(e.name); } // RangeError
```

**Complexity:** Time O(n), space O(n).

---

### 2.9 Group By

**Difficulty:** Easy

**Problem:** Group items by the result of a key function (like lodash `groupBy`).

```javascript
const groupBy = (items, keyFn) => {
  const groups = new Map();
  items.forEach((item, index) => {
    const key = keyFn(item, index);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });
  return groups;
};

const people = [
  { name: 'Ann', age: 30 },
  { name: 'Bob', age: 25 },
  { name: 'Cy', age: 30 },
];

console.log(JSON.stringify(Object.fromEntries(groupBy(people, (p) => p.age))));
// {"25":[{"name":"Bob","age":25}],"30":[{"name":"Ann","age":30},{"name":"Cy","age":30}]}
console.log(groupBy([1.2, 1.5, 2.1], Math.floor).get(1)); // [ 1.2, 1.5 ]
```

**Complexity:** Time O(n), space O(n).

**Notes:** Returning a `Map` preserves key types and insertion order and avoids prototype-key collisions. Node 21+ has `Object.groupBy` / `Map.groupBy` built in.

---

### 2.10 Flatten a Nested Array

**Difficulty:** Medium

**Problem:** Flatten a nested array to a given depth (default: fully).

```javascript
// Built-in
console.log([1, [2, [3, [4]], 5], 6].flat(Infinity)); // [ 1, 2, 3, 4, 5, 6 ]

// Recursive with depth
const flatten = (arr, depth = Infinity) =>
  arr.reduce(
    (acc, item) =>
      Array.isArray(item) && depth > 0 ? acc.concat(flatten(item, depth - 1)) : acc.concat([item]),
    [],
  );

// Iterative: no recursion limit, preserves order
const flattenIterative = (arr) => {
  const stack = [...arr];
  const result = [];
  while (stack.length) {
    const item = stack.pop();
    if (Array.isArray(item)) stack.push(...item);
    else result.push(item);
  }
  return result.reverse();
};

console.log(flatten([1, [2, [3, [4]], 5], 6]));      // [ 1, 2, 3, 4, 5, 6 ]
console.log(flatten([1, [2, [3, [4]]]], 1));         // [ 1, 2, [ 3, [ 4 ] ] ]
console.log(flatten([]));                            // []
console.log(flattenIterative([1, [], [[2]], [3, [4]]])); // [ 1, 2, 3, 4 ]
console.log(flattenIterative(
  Array.from({ length: 50000 }).reduce((acc) => [acc], [1]),
)); // [ 1 ]
```

**Complexity:** Time O(n) for the iterative version (n counts all elements and nested arrays), space O(n). The `reduce` + `concat` version is O(n · d) because each level copies.

**Notes:** `flat()` removes holes in sparse arrays. The recursive version overflows the call stack on very deep nesting (it failed between 1,000 and 5,000 levels in a Node 24 test; the limit varies by engine); the iterative one does not. Neither handles circular arrays.

---

### 2.11 Merge Two Sorted Arrays

**Difficulty:** Easy

**Problem:** Merge two sorted arrays into one sorted array in linear time.

```javascript
const mergeSorted = (a, b) => {
  const merged = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    merged.push(a[i] <= b[j] ? a[i++] : b[j++]);
  }
  while (i < a.length) merged.push(a[i++]);
  while (j < b.length) merged.push(b[j++]);
  return merged;
};

console.log(mergeSorted([1, 3, 5, 7], [2, 4, 6, 8])); // [ 1, 2, 3, 4, 5, 6, 7, 8 ]
console.log(mergeSorted([], [1, 2]));                 // [ 1, 2 ]
console.log(mergeSorted([1, 1], [1]));                // [ 1, 1, 1 ]
console.log(mergeSorted([-3, 0], [-5, 4]));           // [ -5, -3, 0, 4 ]
```

**Complexity:** Time O(n + m), space O(n + m). `[...a, ...b].sort((x, y) => x - y)` is shorter but O((n + m) log(n + m)).

**Notes:** Using `<=` keeps the merge stable (equal elements from `a` come first). This is the merge step of merge sort.

---

### 2.12 Segregate 0s and 1s

**Difficulty:** Easy

**Problem:** Rearrange a binary array in place so all 0s come before all 1s.

```javascript
const segregate01 = (arr) => {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    if (arr[left] === 0) left++;
    else if (arr[right] === 1) right--;
    else {
      [arr[left], arr[right]] = [arr[right], arr[left]];
      left++;
      right--;
    }
  }
  return arr;
};

console.log(segregate01([0, 1, 0, 1, 1, 1]));    // [ 0, 0, 1, 1, 1, 1 ]
console.log(segregate01([1, 0, 1, 0, 0, 1, 1])); // [ 0, 0, 0, 1, 1, 1, 1 ]
console.log(segregate01([]));                    // []
console.log(segregate01([1, 1]));                // [ 1, 1 ]
```

**Complexity:** Time O(n), space O(1), single pass.

**Notes:** Counting the zeros and refilling the array is also O(n)/O(1) but takes two passes. This is the two-way partition behind the Dutch national flag problem.

---

### 2.13 Binary Search

**Difficulty:** Easy

**Problem:** Return the index of `target` in a sorted array, or `-1`.

```javascript
const binarySearch = (arr, target) => {
  let left = 0;
  let right = arr.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
};

const arr = [1, 3, 5, 7, 9, 11, 13];
console.log(binarySearch(arr, 7));  // 3
console.log(binarySearch(arr, 4));  // -1
console.log(binarySearch(arr, 1));  // 0
console.log(binarySearch(arr, 13)); // 6
console.log(binarySearch([], 1));   // -1
```

**Complexity:** Time O(log n), space O(1). A recursive version uses O(log n) stack.

**Notes:** `left + (right - left) / 2` is the overflow-safe form for fixed-width integers; plain `(left + right) / 2` is fine in JavaScript for any array that fits in memory. With duplicates, this returns any matching index, not necessarily the first.

---

### 2.14 Best Time to Buy and Sell Stock

**Difficulty:** Easy

**Problem:** With one buy and one later sell, return the maximum profit (0 if none).

```javascript
const maxProfit = (prices) => {
  let minPrice = Infinity;
  let best = 0;
  for (const price of prices) {
    minPrice = Math.min(minPrice, price);
    best = Math.max(best, price - minPrice);
  }
  return best;
};

console.log(maxProfit([7, 1, 5, 3, 6, 4])); // 5
console.log(maxProfit([7, 6, 4, 3, 1]));    // 0
console.log(maxProfit([2, 4, 1]));          // 2
console.log(maxProfit([]));                 // 0
```

**Complexity:** Time O(n), space O(1).

**Notes:** Track the cheapest price seen so far; the best sale at each step is `price - minPrice`.

---

### 2.15 Maximum Subarray (Kadane's Algorithm)

**Difficulty:** Medium

**Problem:** Find the largest sum of a contiguous, non-empty subarray.

```javascript
const maxSubArray = (nums) => {
  if (nums.length === 0) throw new RangeError('array must not be empty');
  let current = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
};

console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
console.log(maxSubArray([-3, -1, -2]));                    // -1
console.log(maxSubArray([5]));                             // 5
try { maxSubArray([]); } catch (e) { console.log(e.name); } // RangeError
```

**Complexity:** Time O(n), space O(1).

**Notes:** At each element either extend the running subarray or start a new one. Initializing from `nums[0]` (not `0`) makes all-negative input work.

---

### 2.16 Search in a Rotated Sorted Array

**Difficulty:** Medium

**Problem:** A sorted array of distinct values was rotated at an unknown pivot, for example `[4, 5, 6, 7, 0, 1, 2]`. Find the index of `target` in O(log n).

```javascript
const searchRotated = (nums, target) => {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (nums[mid] === target) return mid;

    if (nums[left] <= nums[mid]) {
      // left half [left..mid] is sorted
      if (nums[left] <= target && target < nums[mid]) right = mid - 1;
      else left = mid + 1;
    } else {
      // right half [mid..right] is sorted
      if (nums[mid] < target && target <= nums[right]) left = mid + 1;
      else right = mid - 1;
    }
  }
  return -1;
};

console.log(searchRotated([4, 5, 6, 7, 0, 1, 2], 0)); // 4
console.log(searchRotated([4, 5, 6, 7, 0, 1, 2], 3)); // -1
console.log(searchRotated([1], 0));                   // -1
console.log(searchRotated([1, 3], 3));                // 1
console.log(searchRotated([5, 1, 3], 3));             // 2
// A sorted array that was not rotated also works.
console.log(searchRotated([1, 2, 3, 4], 4));          // 3
console.log(searchRotated([], 1));                    // -1
```

**Complexity:** Time O(log n), space O(1).

**Notes:** At every step one half is sorted; test whether the target lies inside that half to decide which half to keep. With duplicate values (`[1, 1, 1, 0, 1]`) the sorted-half test can fail and the worst case degrades to O(n).

---

### 2.17 Merge Overlapping Intervals

**Difficulty:** Medium

**Problem:** Merge all overlapping intervals (touching intervals such as `[1,4]` and `[4,5]` also merge). Do not mutate the input.

```javascript
const mergeIntervals = (intervals) => {
  const sorted = intervals.map(([start, end]) => [start, end]).sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const interval of sorted) {
    const last = merged.at(-1);
    if (last && interval[0] <= last[1]) last[1] = Math.max(last[1], interval[1]);
    else merged.push(interval);
  }
  return merged;
};

const input = [[1, 3], [2, 6], [8, 10], [15, 18]];
console.log(JSON.stringify(mergeIntervals(input)));              // [[1,6],[8,10],[15,18]]
console.log(JSON.stringify(mergeIntervals([[1, 4], [4, 5]])));   // [[1,5]]
console.log(JSON.stringify(mergeIntervals([[1, 4], [0, 4]])));   // [[0,4]]
console.log(JSON.stringify(mergeIntervals([[1, 4], [2, 3]])));   // [[1,4]]
console.log(JSON.stringify(mergeIntervals([[1, 4], [0, 0]])));   // [[0,0],[1,4]]
console.log(JSON.stringify(mergeIntervals([])));                 // []
console.log(JSON.stringify(input));                              // [[1,3],[2,6],[8,10],[15,18]]
```

**Complexity:** Time O(n log n) for the sort, space O(n) (copies plus output).

**Notes:** Copying the pairs first matters: merging mutates `last[1]`, which would otherwise change the caller's inner arrays. `Array.prototype.at(-1)` reads the last element. Two intervals overlap when `a.start <= b.end && b.start <= a.end`.

---

## 3. Numbers and Math

### 3.1 Sum of Numbers Without a Loop

**Difficulty:** Easy

**Problem:** Sum an array without `for` or `while`.

```javascript
const sumReduce = (arr) => arr.reduce((acc, n) => acc + n, 0);

// Recursion by index: no array copies, O(n) stack.
const sumRecursive = (arr, index = 0) =>
  index >= arr.length ? 0 : arr[index] + sumRecursive(arr, index + 1);

console.log(sumReduce([1, 2, 3, 4, 5]));    // 15
console.log(sumReduce([]));                 // 0
console.log(sumReduce([-1, 1, 0.5]));       // 0.5
console.log(sumRecursive([10, 20, 30]));    // 60
console.log(sumRecursive([]));              // 0
```

**Complexity:** `reduce`: time O(n), space O(1). Recursive: time O(n), space O(n) call stack.

**Notes:** Always pass the initial value `0` to `reduce`; without it an empty array throws `TypeError`. Avoid the `[first, ...rest]` recursive form: it copies the array on every call (O(n²)) and breaks on arrays containing `undefined`.

---

### 3.2 Prime Numbers up to N

**Difficulty:** Easy

**Problem:** Check whether a number is prime, then list all primes up to `n`.

```javascript
const isPrime = (num) => {
  if (!Number.isInteger(num) || num < 2) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
};

// Sieve of Eratosthenes
const primesUpTo = (limit) => {
  if (limit < 2) return [];
  const composite = new Uint8Array(limit + 1);
  const primes = [];
  for (let i = 2; i <= limit; i++) {
    if (composite[i]) continue;
    primes.push(i);
    for (let j = i * i; j <= limit; j += i) composite[j] = 1;
  }
  return primes;
};

console.log(isPrime(97), isPrime(1), isPrime(2), isPrime(-7), isPrime(91)); // true false true false false
console.log(primesUpTo(30).join(' ')); // 2 3 5 7 11 13 17 19 23 29
console.log(primesUpTo(100).length);   // 25
console.log(primesUpTo(1));            // []
```

**Complexity:** `isPrime`: time O(√n), space O(1). Sieve: time O(n log log n), space O(n).

**Notes:** Use `i * i <= num` instead of calling `Math.sqrt` on every iteration. Starting the inner loop at `i * i` skips multiples already crossed out by smaller primes.

---

### 3.3 Factorial

**Difficulty:** Easy

**Problem:** Compute `n!`. Handle invalid input and numbers too large for `Number`.

```javascript
const assertNonNegativeInteger = (n) => {
  if (!Number.isInteger(n) || n < 0) throw new RangeError('n must be a non-negative integer');
};

const factorial = (n) => {
  assertNonNegativeInteger(n);
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
};

const factorialRecursive = (n) => {
  assertNonNegativeInteger(n);
  return n <= 1 ? 1 : n * factorialRecursive(n - 1);
};

// Exact for any size
const factorialBig = (n) => {
  assertNonNegativeInteger(n);
  let result = 1n;
  for (let i = 2n; i <= BigInt(n); i++) result *= i;
  return result;
};

console.log(factorial(5), factorialRecursive(5), factorial(0)); // 120 120 1
console.log(factorial(170) < Infinity, factorial(171));          // true Infinity
console.log(Number.isSafeInteger(factorial(18)), Number.isSafeInteger(factorial(19))); // true false
console.log(factorialBig(25));                                   // 15511210043330985984000000n
try { factorial(-1); } catch (e) { console.log(e.name); }        // RangeError
```

**Complexity:** Iterative: time O(n), space O(1). Recursive: time O(n), space O(n). BigInt: multiplication cost grows with the digits, so total time is worse than O(n).

**Notes:** `Number` results are exact only up to `18!`. `171!` overflows to `Infinity`. Return or throw for invalid input rather than returning an error string.

---

### 3.4 Fibonacci Number

**Difficulty:** Easy

**Problem:** Return the nth Fibonacci number (`F(0) = 0`, `F(1) = 1`).

```javascript
const fibonacci = (n) => {
  if (!Number.isInteger(n) || n < 0) throw new RangeError('n must be a non-negative integer');
  let prev = 0;
  let curr = 1;
  for (let i = 0; i < n; i++) [prev, curr] = [curr, prev + curr];
  return prev;
};

// Naive recursion: shown only to explain why it is slow.
const fibNaive = (n) => (n < 2 ? n : fibNaive(n - 1) + fibNaive(n - 2));

// Top-down memoization
const fibMemo = (n, memo = new Map()) => {
  if (n < 2) return n;
  if (!memo.has(n)) memo.set(n, fibMemo(n - 1, memo) + fibMemo(n - 2, memo));
  return memo.get(n);
};

const fibonacciBig = (n) => {
  let [prev, curr] = [0n, 1n];
  for (let i = 0; i < n; i++) [prev, curr] = [curr, prev + curr];
  return prev;
};

console.log([0, 1, 2, 5, 7, 10].map(fibonacci)); // [ 0, 1, 1, 5, 13, 55 ]
console.log(fibNaive(10), fibMemo(50));          // 55 12586269025
console.log(Number.isSafeInteger(fibonacci(78)), Number.isSafeInteger(fibonacci(79))); // true false
console.log(fibonacciBig(100));                  // 354224848179261915075n
```

**Complexity:** Iterative: time O(n), space O(1). Memoized: time O(n), space O(n). Naive recursion: time O(2ⁿ) (precisely O(φⁿ)), space O(n).

**Notes:** `Number` stays exact through `F(78)`. Use BigInt beyond that. Fast doubling computes `F(n)` in O(log n) multiplications.

---

### 3.5 ASCII Pyramid

**Difficulty:** Easy

**Problem:** Print a centered pyramid of `n` rows: row `i` (0-based) has `n - 1 - i` leading spaces and `2i + 1` stars.

```javascript
const pyramid = (n) =>
  Array.from({ length: n }, (_, i) => ' '.repeat(n - 1 - i) + '*'.repeat(2 * i + 1));

console.log(pyramid(3).join('\n'));
//   *
//  ***
// *****
console.log(pyramid(0).length); // 0
console.log(pyramid(1));        // [ '*' ]
```

**Complexity:** Time O(n²) (the output has n² characters), space O(n²).

---

## 4. Objects and JSON

### 4.1 Flatten an Object to Dot Notation

**Difficulty:** Medium

**Problem:** Convert a nested object into a flat one whose keys are dot-separated paths. Array indices become path segments.

```javascript
const isTraversable = (value) =>
  Array.isArray(value) ||
  (value !== null && typeof value === 'object' &&
    [Object.prototype, null].includes(Object.getPrototypeOf(value)));

const flattenObject = (obj, prefix = '', out = {}) => {
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (isTraversable(value) && Object.keys(value).length > 0) flattenObject(value, path, out);
    else out[path] = value; // primitives, Dates, empty {} and []
  }
  return out;
};

const input = {
  name: 'John',
  address: { city: 'New York', zip: { code: '10001' } },
  hobbies: ['reading', 'coding'],
  tags: [],
  nothing: null,
};

console.log(flattenObject(input));
// {
//   name: 'John',
//   'address.city': 'New York',
//   'address.zip.code': '10001',
//   'hobbies.0': 'reading',
//   'hobbies.1': 'coding',
//   tags: [],
//   nothing: null
// }
console.log(flattenObject({ users: [{ name: 'Ann' }] })); // { 'users.0.name': 'Ann' }
console.log(flattenObject({}));                           // {}
```

**Complexity:** Time O(n) in the total number of leaves, space O(n) plus recursion depth.

**Notes:** Empty containers are kept as leaves so no data disappears. Keys that already contain `.` make the result ambiguous; pick another separator if that can happen. `null` is a leaf (it is excluded by the `!== null` check).

---

### 4.2 Deep Clone

**Difficulty:** Medium

**Problem:** Copy a value so that no nested object is shared with the original. Support cycles, `Date`, `RegExp`, `Map`, and `Set`.

```javascript
const deepClone = (value, seen = new WeakMap()) => {
  if (value === null || typeof value !== 'object') return value; // primitives and functions
  if (seen.has(value)) return seen.get(value);

  if (value instanceof Date) return new Date(value.getTime());
  if (value instanceof RegExp) return new RegExp(value.source, value.flags);

  if (value instanceof Map) {
    const copy = new Map();
    seen.set(value, copy);
    value.forEach((v, k) => copy.set(deepClone(k, seen), deepClone(v, seen)));
    return copy;
  }
  if (value instanceof Set) {
    const copy = new Set();
    seen.set(value, copy);
    value.forEach((v) => copy.add(deepClone(v, seen)));
    return copy;
  }

  const copy = Array.isArray(value) ? [] : Object.create(Object.getPrototypeOf(value));
  seen.set(value, copy);
  for (const key of Object.keys(value)) copy[key] = deepClone(value[key], seen);
  return copy;
};

const original = { n: 1, date: new Date(0), nested: { list: [1, { x: 2 }] }, map: new Map([['k', { v: 1 }]]) };
original.self = original; // cycle

const copy = deepClone(original);
console.log(copy !== original, copy.nested !== original.nested);   // true true
console.log(copy.self === copy);                                    // true
console.log(copy.date instanceof Date, copy.date !== original.date); // true true
console.log(copy.map.get('k') !== original.map.get('k'));           // true
copy.nested.list[1].x = 99;
console.log(original.nested.list[1].x);                             // 2

// Built-in (Node 17+, all modern browsers)
const viaStructured = structuredClone(original);
console.log(viaStructured.self === viaStructured);                  // true
try { structuredClone({ fn() {} }); } catch (e) { console.log(e.name); } // DataCloneError
console.log(JSON.stringify(JSON.parse(JSON.stringify({ d: new Date(0), u: undefined, n: NaN })))); // {"d":"1970-01-01T00:00:00.000Z","n":null}
```

**Complexity:** Time O(n), space O(n) for the `WeakMap` and the copy.

**Notes:**
- Prefer `structuredClone` in production. It throws on functions and drops prototypes (class instances become plain objects).
- `JSON.parse(JSON.stringify(x))` turns dates into strings, drops `undefined` and functions, converts `NaN` to `null`, and throws on cycles.
- The hand-written version ignores symbol keys, getters, and non-enumerable properties.

---

### 4.3 Deep Equal

**Difficulty:** Medium

**Problem:** Compare two values structurally (like Node's `assert.deepStrictEqual`).

```javascript
const deepEqual = (a, b) => {
  if (Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
  if (Array.isArray(a) && a.length !== b.length) return false;

  if (a instanceof Date) return Object.is(a.getTime(), b.getTime());
  if (a instanceof RegExp) return String(a) === String(b);
  if (a instanceof Map) {
    return a.size === b.size && [...a].every(([k, v]) => b.has(k) && deepEqual(v, b.get(k)));
  }
  if (a instanceof Set) {
    return a.size === b.size && [...a].every((v) => b.has(v));
  }

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((key) => Object.hasOwn(b, key) && deepEqual(a[key], b[key]));
};

console.log(deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })); // true
console.log(deepEqual({ a: 1 }, { a: 1, b: undefined }));            // false
console.log(deepEqual(NaN, NaN));                                    // true
console.log(deepEqual([1, 2], { 0: 1, 1: 2, length: 2 }));           // false
console.log(deepEqual(new Date(5), new Date(5)));                    // true
console.log(deepEqual(new Map([['a', { x: 1 }]]), new Map([['a', { x: 1 }]]))); // true
console.log(deepEqual(0, -0));                                       // false
console.log(deepEqual(null, undefined));                             // false
console.log(deepEqual([], [,]));                                    // false
```

**Complexity:** Time O(n) in the size of the smaller structure, space O(d) recursion depth.

**Notes:** `Object.is` makes `NaN` equal itself and `0` differ from `-0`, matching `deepStrictEqual`. Circular structures recurse forever; track visited pairs in a `WeakMap` if needed. `Set` members and `Map` keys compare by identity here.

---

### 4.4 JSON.stringify Basics

**Difficulty:** Medium

**Problem:** Implement a simplified `JSON.stringify` (no `replacer` or `space` arguments).

```javascript
const ESCAPES = { '"': '\\"', '\\': '\\\\', '\b': '\\b', '\f': '\\f', '\n': '\\n', '\r': '\\r', '\t': '\\t' };

const quote = (s) =>
  `"${s.replace(/["\\\u0000-\u001f]/g, (c) =>
    ESCAPES[c] ?? `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`)}"`;

const stringify = (value) => {
  if (value !== null && typeof value === 'object' && typeof value.toJSON === 'function') {
    value = value.toJSON();
  }
  if (value === null) return 'null';

  switch (typeof value) {
    case 'string': return quote(value);
    case 'number': return Number.isFinite(value) ? String(value) : 'null';
    case 'boolean': return String(value);
    case 'bigint': throw new TypeError('Do not know how to serialize a BigInt');
    case 'undefined':
    case 'function':
    case 'symbol': return undefined; // skipped in objects, "null" in arrays
  }

  if (Array.isArray(value)) return `[${value.map((v) => stringify(v) ?? 'null').join(',')}]`;

  const parts = [];
  for (const [key, v] of Object.entries(value)) {
    const s = stringify(v);
    if (s !== undefined) parts.push(`${quote(key)}:${s}`);
  }
  return `{${parts.join(',')}}`;
};

const samples = [
  { a: 1, b: [true, null, 'x"y\n'], c: { d: undefined, e: () => 1, f: NaN } },
  [undefined, () => 1, Infinity, -0],
  'tab\there',
  new Date(0),
  [],
  {},
  42,
];
console.log(samples.every((s) => stringify(s) === JSON.stringify(s))); // true
console.log(stringify({ a: [1, undefined], b: undefined }));          // {"a":[1,null]}
console.log(stringify(undefined));                                    // undefined
```

**Complexity:** Time O(n) in the output size, space O(d) recursion plus the output.

**Notes:** Not handled: circular references (the real one throws `TypeError`), the `replacer` and `space` arguments, and lone surrogates (real `JSON.stringify` escapes them). Remember the rules interviewers ask about: `undefined`, functions, and symbols vanish from objects and become `null` in arrays; `NaN` and `Infinity` become `null`; `Map` and `Set` become `{}`.

---

## 5. Data Structures and Algorithms

### 5.1 Reverse a Linked List

**Difficulty:** Easy

**Problem:** Reverse a singly linked list and return the new head.

```javascript
class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

const fromArray = (values) => values.reduceRight((next, val) => new ListNode(val, next), null);
const toArray = (head) => {
  const out = [];
  for (let node = head; node; node = node.next) out.push(node.val);
  return out;
};

const reverseList = (head) => {
  let prev = null;
  let curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
};

console.log(toArray(reverseList(fromArray([1, 2, 3, 4])))); // [ 4, 3, 2, 1 ]
console.log(toArray(reverseList(fromArray([1]))));          // [ 1 ]
console.log(reverseList(null));                             // null
```

**Complexity:** Time O(n), space O(1). A recursive version uses O(n) stack.

---

### 5.2 Binary Tree Inorder Traversal

**Difficulty:** Easy

**Problem:** Return the values of a binary tree in left, node, right order.

```javascript
class TreeNode {
  constructor(val, left = null, right = null) {
    this.val = val;
    this.left = left;
    this.right = right;
  }
}

const inorderRecursive = (root, out = []) => {
  if (root) {
    inorderRecursive(root.left, out);
    out.push(root.val);
    inorderRecursive(root.right, out);
  }
  return out;
};

const inorderIterative = (root) => {
  const out = [];
  const stack = [];
  let node = root;
  while (node || stack.length) {
    while (node) {
      stack.push(node);
      node = node.left;
    }
    node = stack.pop();
    out.push(node.val);
    node = node.right;
  }
  return out;
};

//       4
//     2   6
//    1 3 5 7
const tree = new TreeNode(
  4,
  new TreeNode(2, new TreeNode(1), new TreeNode(3)),
  new TreeNode(6, new TreeNode(5), new TreeNode(7)),
);
console.log(inorderRecursive(tree));  // [ 1, 2, 3, 4, 5, 6, 7 ]
console.log(inorderIterative(tree));  // [ 1, 2, 3, 4, 5, 6, 7 ]
console.log(inorderIterative(null));  // []
```

**Complexity:** Time O(n), space O(h) where h is the tree height (O(n) for a skewed tree, O(log n) for a balanced one), excluding the output array.

**Notes:** Do not build the result with `[...left, val, ...right]`; copying at every level makes it O(n²) on skewed trees. Inorder on a binary search tree yields sorted values.

---

### 5.3 Graph Traversal: DFS and BFS

**Difficulty:** Medium

**Problem:** Traverse a graph (adjacency list) from a start vertex using depth-first and breadth-first search.

```javascript
const graph = {
  A: ['B', 'C'],
  B: ['A', 'D', 'E'],
  C: ['A', 'F'],
  D: ['B'],
  E: ['B', 'F'],
  F: ['C', 'E'],
};

const dfsRecursive = (graph, start, visited = new Set(), order = []) => {
  visited.add(start);
  order.push(start);
  for (const next of graph[start] ?? []) {
    if (!visited.has(next)) dfsRecursive(graph, next, visited, order);
  }
  return order;
};

// Mark vertices as visited when popped, and push neighbors in reverse,
// so the order matches the recursive version.
const dfsIterative = (graph, start) => {
  const visited = new Set();
  const order = [];
  const stack = [start];
  while (stack.length) {
    const vertex = stack.pop();
    if (visited.has(vertex)) continue;
    visited.add(vertex);
    order.push(vertex);
    for (const next of [...(graph[vertex] ?? [])].reverse()) {
      if (!visited.has(next)) stack.push(next);
    }
  }
  return order;
};

const bfs = (graph, start) => {
  const visited = new Set([start]);
  const order = [];
  const queue = [start];
  for (let head = 0; head < queue.length; head++) { // index instead of shift(): O(1) dequeue
    const vertex = queue[head];
    order.push(vertex);
    for (const next of graph[vertex] ?? []) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push(next);
      }
    }
  }
  return order;
};

console.log(dfsRecursive(graph, 'A').join(''));  // ABDEFC
console.log(dfsIterative(graph, 'A').join(''));  // ABDEFC
console.log(bfs(graph, 'A').join(''));           // ABCDEF
console.log(dfsRecursive({}, 'X'));              // [ 'X' ]
```

**Complexity:** Time O(V + E), space O(V) for the visited set and the stack or queue.

**Notes:** Marking a vertex visited when it is pushed (instead of when popped) still visits every vertex but gives a different order than recursive DFS (`ACFEBD` here), which is a common interview trap. BFS finds shortest paths in unweighted graphs.

---

### 5.4 LRU Cache

**Difficulty:** Medium

**Problem:** Build a fixed-capacity cache with O(1) `get` and `put` that evicts the least recently used entry.

```javascript
class LRUCache {
  #capacity;
  #map = new Map(); // a Map iterates in insertion order: first key = least recently used

  constructor(capacity) {
    if (!Number.isInteger(capacity) || capacity < 1) {
      throw new RangeError('capacity must be a positive integer');
    }
    this.#capacity = capacity;
  }

  get(key) {
    if (!this.#map.has(key)) return undefined;
    const value = this.#map.get(key);
    this.#map.delete(key); // re-insert to mark as most recently used
    this.#map.set(key, value);
    return value;
  }

  put(key, value) {
    this.#map.delete(key);
    this.#map.set(key, value);
    if (this.#map.size > this.#capacity) {
      this.#map.delete(this.#map.keys().next().value); // evict the oldest
    }
  }

  get size() {
    return this.#map.size;
  }
}

const cache = new LRUCache(2);
cache.put('a', 1);
cache.put('b', 2);
console.log(cache.get('a'));    // 1
cache.put('c', 3);              // evicts "b"
console.log(cache.get('b'));    // undefined
cache.put('a', 10);             // update keeps size at 2
console.log(cache.get('a'));    // 10
console.log(cache.size);        // 2
cache.put('d', 4);              // evicts "c"
console.log(cache.get('c'));    // undefined
```

**Complexity:** Time O(1) per operation, space O(capacity).

**Notes:** Interviewers often ask for the classic design instead: a hash map from key to node plus a doubly linked list. The `Map` trick relies on the spec guarantee that `Map` iterates in insertion order. A stored value of `undefined` is indistinguishable from a miss in this `get`.

---

### 5.5 Event Emitter

**Difficulty:** Medium

**Problem:** Implement `on`, `off`, `once`, and `emit` (like Node's `EventEmitter`).

```javascript
class EventEmitter {
  #listeners = new Map(); // event -> array of listener functions

  on(event, listener) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, []);
    this.#listeners.get(event).push(listener);
    return () => this.off(event, listener); // unsubscribe handle
  }

  once(event, listener) {
    const wrapper = (...args) => {
      this.off(event, wrapper);
      listener(...args);
    };
    wrapper.original = listener;
    return this.on(event, wrapper);
  }

  off(event, listener) {
    const list = this.#listeners.get(event);
    if (!list) return;
    const index = list.findIndex((l) => l === listener || l.original === listener);
    if (index !== -1) list.splice(index, 1);
    if (list.length === 0) this.#listeners.delete(event);
  }

  emit(event, ...args) {
    const list = this.#listeners.get(event);
    if (!list) return false;
    for (const listener of [...list]) listener(...args); // copy: listeners may unsubscribe while running
    return true;
  }
}

const emitter = new EventEmitter();
const onHello = (name) => console.log(`hello ${name}`);

const unsubscribe = emitter.on('greet', onHello);
emitter.once('greet', (name) => console.log(`once ${name}`));

console.log(emitter.emit('greet', 'Ann')); // hello Ann / once Ann / true
console.log(emitter.emit('greet', 'Bob')); // hello Bob / true
unsubscribe();
console.log(emitter.emit('greet', 'Cy'));  // false
```

**Complexity:** `on` and `emit` are O(1) and O(L) for L listeners; `off` is O(L).

**Notes:** Copying the listener array before iterating prevents skipped listeners when `once` removes itself during `emit`. Real Node emitters also have an error-event rule and a max-listeners warning.

---

### 5.6 Observable (Observer Pattern)

**Difficulty:** Hard

**Problem:** Build a minimal RxJS-style `Observable` with `subscribe`, unsubscription with cleanup, `complete`, `error`, and a `map` operator.

```javascript
class Observable {
  constructor(producer) {
    this._producer = producer; // (observer) => optional cleanup function
  }

  subscribe(observerOrNext) {
    const observer = typeof observerOrNext === 'function' ? { next: observerOrNext } : observerOrNext;
    let closed = false;
    let cleanup;

    // Mark as closed first so re-entrant calls (for example an unsubscribe
    // triggered from inside `complete`) do nothing.
    const finish = (callback, arg) => {
      if (closed) return;
      closed = true;
      try {
        callback?.(arg);
      } finally {
        cleanup?.();
      }
    };
    const safeObserver = {
      next: (value) => { if (!closed) observer.next?.(value); },
      error: (err) => finish(observer.error?.bind(observer), err),
      complete: () => finish(observer.complete?.bind(observer)),
    };

    cleanup = this._producer(safeObserver);
    if (closed) cleanup?.(); // producer finished synchronously, before cleanup existed

    return {
      unsubscribe: () => {
        if (closed) return;
        closed = true;
        cleanup?.();
      },
    };
  }
  map(fn) {
    return new Observable((observer) => {
      const sub = this.subscribe({
        next: (value) => observer.next(fn(value)),
        error: (err) => observer.error(err),
        complete: () => observer.complete(),
      });
      return () => sub.unsubscribe();
    });
  }
}

// Emits 1, 2, 3 every 10 ms, then completes
const ticker = new Observable((observer) => {
  let n = 0;
  const id = setInterval(() => {
    observer.next(++n);
    if (n === 3) observer.complete();
  }, 10);
  return () => {
    clearInterval(id);
    console.log('cleanup');
  };
});

// Unsubscribing early runs the cleanup immediately (prints "cleanup" first).
const sub = ticker.subscribe((v) => console.log('never printed', v));
sub.unsubscribe();

ticker.map((x) => x * 10).subscribe({
  next: (v) => console.log('value', v),
  complete: () => console.log('done'),
});
// After 10, 20, 30 ms: value 10, value 20, value 30, done, cleanup (once)
```
**Complexity:** Each emission costs O(1) per operator in the chain. Space is O(1) per subscription.

**Notes:** Observables are lazy (nothing runs until `subscribe`) and unicast (each subscriber runs the producer again). A `Promise` is eager and resolves once. The pub/sub in 5.5 is hot and multicast.

---

## 6. Functions and Language Internals

### 6.1 Once

**Difficulty:** Easy

**Problem:** Wrap a function so it runs only on the first call; later calls return the first result.

```javascript
const once = (fn) => {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
};

const init = once(() => {
  console.log('initialized');
  return 'ready';
});

console.log(init()); // initialized, then ready
console.log(init()); // ready
```

**Complexity:** O(1) time and space per call.

**Notes:** `called` is set before `fn` runs, so a function that throws is not retried. Set the flag after `fn` returns if retry-on-error is wanted.

---

### 6.2 Compose and Pipe

**Difficulty:** Easy

**Problem:** Combine functions so the output of one feeds the next. `pipe` runs left to right, `compose` right to left.

```javascript
const pipe = (...fns) => (input) => fns.reduce((acc, fn) => fn(acc), input);
const compose = (...fns) => (input) => fns.reduceRight((acc, fn) => fn(acc), input);

// Async pipe: awaits each step
const pipeAsync = (...fns) => (input) =>
  fns.reduce((promise, fn) => promise.then(fn), Promise.resolve(input));

const add1 = (x) => x + 1;
const double = (x) => x * 2;

console.log(pipe(add1, double)(3));    // 8
console.log(compose(add1, double)(3)); // 7
console.log(pipe()(5));                // 5

pipeAsync(add1, async (x) => x * 10, String)(1).then((v) => console.log(typeof v, v)); // string 20
```

**Complexity:** Time O(k) for k functions, space O(1).

**Notes:** With no functions both return the identity function. Each function in the chain should take one argument; use `curry` (6.3) to adapt multi-argument functions.

---

### 6.3 Curry

**Difficulty:** Medium

**Problem:** Turn `f(a, b, c)` into something callable as `f(a)(b)(c)`, `f(a, b)(c)`, or `f(a)(b, c)`.

```javascript
const curry = (fn) =>
  function curried(...args) {
    return args.length >= fn.length
      ? fn.apply(this, args)
      : (...more) => curried.apply(this, [...args, ...more]);
  };

const add = curry((a, b, c) => a + b + c);
console.log(add(1)(2)(3));    // 6
console.log(add(1, 2)(3));    // 6
console.log(add(1)(2, 3));    // 6
console.log(add(1, 2, 3));    // 6

const map = curry((fn, arr) => arr.map(fn));
console.log(map((x) => x * 2)([1, 2, 3])); // [ 2, 4, 6 ]
```

**Complexity:** O(1) work per call, plus the final call.

**Notes:** Currying relies on `fn.length`, which ignores parameters with default values and rest parameters (`(a, b = 1) => ...` has length 1). Extra arguments beyond `fn.length` are passed through.

---

### 6.4 Memoize

**Difficulty:** Medium

**Problem:** Cache results by arguments so repeated calls skip the work.

```javascript
const memoize = (fn, resolver = (...args) => JSON.stringify(args)) => {
  const cache = new Map();
  return function (...args) {
    const key = resolver(...args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
};

let calls = 0;
const slowSquare = memoize((n) => {
  calls++;
  return n * n;
});
console.log(slowSquare(4), slowSquare(4), calls); // 16 16 1

const fib = memoize((n) => (n < 2 ? n : fib(n - 1) + fib(n - 2)));
console.log(fib(50)); // 12586269025

// Custom resolver for object arguments
const byId = memoize((user) => user.name.toUpperCase(), (user) => user.id);
console.log(byId({ id: 1, name: 'ann' }), byId({ id: 1, name: 'changed' })); // ANN ANN
```

**Complexity:** O(1) per cache hit plus key computation; space O(k) for k distinct argument lists.

**Notes:**
- `JSON.stringify` keys collapse `undefined` to `null`, drop functions, depend on property order, and throw on cycles or BigInt. Supply a `resolver` for such inputs.
- The cache never evicts. Combine it with the LRU cache (5.4) for unbounded input domains.
- For async functions, cache the promise; delete it on rejection so errors are not cached.

---

### 6.5 Debounce (Leading, Trailing, Cancel, Flush)

**Difficulty:** Medium

**Problem:** Delay a function until calls have stopped for `wait` ms. Support `leading` and `trailing` options, plus `cancel()` and `flush()`.

```javascript
const debounce = (fn, wait, { leading = false, trailing = true } = {}) => {
  let timer;
  let lastArgs;
  let lastThis;
  let result;

  const invoke = () => {
    const args = lastArgs;
    const ctx = lastThis;
    lastArgs = lastThis = undefined;
    result = fn.apply(ctx, args);
  };

  function debounced(...args) {
    const isFirstCall = timer === undefined;
    lastArgs = args;
    lastThis = this;
    clearTimeout(timer);
    timer = setTimeout(() => {
      timer = undefined;
      if (trailing && lastArgs) invoke();
      lastArgs = lastThis = undefined;
    }, wait);
    if (leading && isFirstCall) invoke();
    return result;
  }

  debounced.cancel = () => {
    clearTimeout(timer);
    timer = lastArgs = lastThis = undefined;
  };
  debounced.flush = () => {
    if (timer === undefined) return result;
    clearTimeout(timer);
    timer = undefined;
    if (lastArgs) invoke();
    return result;
  };
  return debounced;
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const log = [];
  const trailing = debounce((x) => log.push(`trailing:${x}`), 50);
  trailing(1); trailing(2); trailing(3);
  await sleep(100);

  const both = debounce((x) => log.push(`both:${x}`), 50, { leading: true });
  both(1); both(2); both(3);
  await sleep(100);

  const leadingOnly = debounce((x) => log.push(`leading:${x}`), 50, { leading: true, trailing: false });
  leadingOnly(1); leadingOnly(2);
  await sleep(100);

  const cancelled = debounce((x) => log.push(`cancelled:${x}`), 50);
  cancelled(1);
  cancelled.cancel();
  await sleep(100);

  const flushed = debounce((x) => log.push(`flushed:${x}`), 50);
  flushed(1);
  flushed.flush();
  await sleep(100);

  console.log(log.join(' '));
  // trailing:3 both:1 both:3 leading:1 flushed:1
})();
```

**Complexity:** O(1) time and space per call.

**Notes:** Typical uses: search-as-you-type (trailing) and ignoring double clicks (leading). When both options are on, a single call fires once (leading), and a burst fires on both edges. Debouncing needs a timer reset on every call; see 6.6 for the rate-limiting counterpart.

---

### 6.6 Throttle (Leading, Trailing, Cancel)

**Difficulty:** Medium

**Problem:** Allow a function to run at most once per `wait` ms. With `trailing` enabled, the last call made during the window runs when it ends.

```javascript
const throttle = (fn, wait, { leading = true, trailing = true } = {}) => {
  let timer;
  let lastArgs;
  let lastThis;
  let result;

  const remember = (ctx, args) => {
    if (trailing) {
      lastArgs = args;
      lastThis = ctx;
    }
  };
  const onWindowEnd = () => {
    timer = undefined;
    if (lastArgs) {
      const args = lastArgs;
      const ctx = lastThis;
      lastArgs = lastThis = undefined;
      result = fn.apply(ctx, args);
      timer = setTimeout(onWindowEnd, wait); // the trailing call opens a new window
    }
  };

  function throttled(...args) {
    if (timer === undefined) {
      timer = setTimeout(onWindowEnd, wait);
      if (leading) result = fn.apply(this, args);
      else remember(this, args);
    } else {
      remember(this, args);
    }
    return result;
  }

  throttled.cancel = () => {
    clearTimeout(timer);
    timer = lastArgs = lastThis = undefined;
  };
  return throttled;
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const log = [];
  const t = throttle((x) => log.push(x), 100);
  t(1);            // runs immediately
  t(2);            // remembered
  await sleep(30);
  t(3);            // replaces 2
  await sleep(150);
  console.log(log.join(',')); // 1,3

  const noTrailing = [];
  const t2 = throttle((x) => noTrailing.push(x), 100, { trailing: false });
  t2(1); t2(2); t2(3);
  await sleep(150);
  t2(4);
  await sleep(150);
  console.log(noTrailing.join(',')); // 1,4
})();
```

**Complexity:** O(1) time and space per call.

**Notes:** Use throttle for scroll, resize, and mousemove handlers, where you want steady updates; use debounce (6.5) when only the final value matters. A simple version that stores `Date.now()` has no trailing call, so the last event can be lost.

---

### 6.7 Implement call, apply, and bind

**Difficulty:** Medium

**Problem:** Re-implement `Function.prototype.call`, `apply`, and `bind`, including `new` on a bound function and partial application.

```javascript
const define = (name, fn) =>
  Object.defineProperty(Function.prototype, name, { value: fn, writable: true, configurable: true });

define('myCall', function (context, ...args) {
  const target = context === null || context === undefined ? globalThis : Object(context);
  const key = Symbol('fn');
  Object.defineProperty(target, key, { value: this, configurable: true }); // non-enumerable
  try {
    return target[key](...args);
  } finally {
    delete target[key];
  }
});

define('myApply', function (context, args = []) {
  return this.myCall(context, ...args);
});

define('myBind', function (context, ...preset) {
  const fn = this;
  function bound(...args) {
    // Called with `new`: ignore the bound context and use the new object.
    return fn.myCall(new.target ? this : context, ...preset, ...args);
  }
  if (fn.prototype) bound.prototype = Object.create(fn.prototype);
  return bound;
});

function greet(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}

console.log(greet.myCall({ name: 'Ann' }, 'Hi', '!'));        // Hi, Ann!
console.log(greet.myApply({ name: 'Bob' }, ['Hello', '?']));  // Hello, Bob?
const hiAnn = greet.myBind({ name: 'Cy' }, 'Hey');
console.log(hiAnn('.'));                                      // Hey, Cy.
console.log(hiAnn.myCall({ name: 'Ignored' }, '...'));        // Hey, Cy...

function Point(x, y) {
  this.x = x;
  this.y = y;
}
const BoundPoint = Point.myBind({ ignored: true }, 1);
const p = new BoundPoint(2);
console.log(p.x, p.y, p instanceof Point); // 1 2 true
console.log(Math.max.myApply(null, [3, 9, 4])); // 9
```

**Complexity:** O(n) in the number of arguments.

**Notes:**
- Temporarily attaching the function under a unique `Symbol` key avoids clobbering existing properties. It fails on frozen objects; `Reflect.apply(fn, context, args)` is the robust modern replacement.
- This polyfill follows sloppy-mode semantics (`null` becomes `globalThis`, primitives are boxed). The native strict-mode `call` passes `null` and primitives through unchanged.
- A bound function's `this` cannot be changed again with `call`, `apply`, or another `bind`.

---

### 6.8 Array map, filter, and reduce Polyfills

**Difficulty:** Medium

**Problem:** Implement `Array.prototype.map`, `filter`, and `reduce`, matching the native behavior for `thisArg`, sparse arrays, and an empty array without an initial value.

```javascript
const define = (name, fn) =>
  Object.defineProperty(Array.prototype, name, { value: fn, writable: true, configurable: true }); // non-enumerable

const assertCallable = (cb) => {
  if (typeof cb !== 'function') throw new TypeError(`${String(cb)} is not a function`);
};

define('myMap', function (callback, thisArg) {
  assertCallable(callback);
  const result = new Array(this.length);
  for (let i = 0; i < this.length; i++) {
    if (i in this) result[i] = callback.call(thisArg, this[i], i, this); // skips holes
  }
  return result;
});

define('myFilter', function (callback, thisArg) {
  assertCallable(callback);
  const result = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this && callback.call(thisArg, this[i], i, this)) result.push(this[i]);
  }
  return result;
});

define('myReduce', function (callback, initialValue) {
  assertCallable(callback);
  const length = this.length;
  let i = 0;
  let acc;
  if (arguments.length >= 2) {
    acc = initialValue;
  } else {
    while (i < length && !(i in this)) i++; // first existing element
    if (i >= length) throw new TypeError('Reduce of empty array with no initial value');
    acc = this[i++];
  }
  for (; i < length; i++) {
    if (i in this) acc = callback(acc, this[i], i, this);
  }
  return acc;
});

console.log([1, 2, 3].myMap((x) => x * 2));                  // [ 2, 4, 6 ]
console.log([1, 2, 3, 4].myFilter((x) => x % 2 === 0));      // [ 2, 4 ]
console.log([1, 2, 3].myReduce((a, b) => a + b));            // 6
console.log([].myReduce((a, b) => a + b, 0));                // 0
console.log([1, , 3].myMap((x) => x));                       // [ 1, <1 empty item>, 3 ]
console.log([undefined].myReduce((a) => a, 'init'));         // init
try { [].myReduce((a, b) => a + b); } catch (e) { console.log(e.message); } // Reduce of empty array with no initial value
console.log(['a', 'b'].myMap(function () { return this.prefix; }, { prefix: 'p' })); // [ 'p', 'p' ]
```

**Complexity:** Time O(n), space O(n) for `map` and `filter`, O(1) for `reduce`.

**Notes:** Check `arguments.length` (not `initialValue === undefined`) to tell "no initial value" apart from an explicit `undefined`. Defining the methods with `Object.defineProperty` keeps them out of `for...in` loops. `reduce` fixes its length before iterating, like the native one.

---

## 7. Async JavaScript

### 7.1 Sleep and Timeout Wrapper

**Difficulty:** Easy

**Problem:** Write `sleep(ms)` and `withTimeout(promise, ms)`, which rejects if the promise does not settle in time.

```javascript
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const withTimeout = (promise, ms, message = `Timed out after ${ms} ms`) => {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(message)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
};

(async () => {
  console.log(await withTimeout(sleep(20).then(() => 'fast'), 100)); // fast

  try {
    await withTimeout(sleep(200), 30);
  } catch (e) {
    console.log(e.message); // Timed out after 30 ms
  }

})();
```

**Complexity:** O(1) time and space.

**Notes:** `Promise.race` does not cancel the slow operation; it only stops waiting. Real cancellation needs an `AbortSignal` passed to the work itself (for example `fetch(url, { signal: AbortSignal.timeout(ms) })`). `finally` clears the timer so it cannot keep the process alive.

---

### 7.2 Promise.all, allSettled, race, and any

**Difficulty:** Medium

**Problem:** Implement the four promise combinators from scratch.

```javascript
const promiseAll = (iterable) =>
  new Promise((resolve, reject) => {
    const items = [...iterable];
    const results = new Array(items.length);
    let remaining = items.length;
    if (remaining === 0) return resolve(results);
    items.forEach((item, i) => {
      Promise.resolve(item).then((value) => {
        results[i] = value; // keep input order
        if (--remaining === 0) resolve(results);
      }, reject);
    });
  });

const promiseAllSettled = (iterable) =>
  promiseAll(
    [...iterable].map((item) =>
      Promise.resolve(item).then(
        (value) => ({ status: 'fulfilled', value }),
        (reason) => ({ status: 'rejected', reason }),
      ),
    ),
  );

const promiseRace = (iterable) =>
  new Promise((resolve, reject) => {
    for (const item of iterable) Promise.resolve(item).then(resolve, reject);
  }); // an empty iterable never settles

const promiseAny = (iterable) =>
  new Promise((resolve, reject) => {
    const items = [...iterable];
    const errors = new Array(items.length);
    let remaining = items.length;
    const fail = () => reject(new AggregateError(errors, 'All promises were rejected'));
    if (remaining === 0) return fail();
    items.forEach((item, i) => {
      Promise.resolve(item).then(resolve, (err) => {
        errors[i] = err;
        if (--remaining === 0) fail();
      });
    });
  });

const delay = (ms, value, fail = false) =>
  new Promise((res, rej) => setTimeout(() => (fail ? rej(value) : res(value)), ms));

(async () => {
  console.log(await promiseAll([delay(30, 'a'), 2, delay(10, 'c')])); // [ 'a', 2, 'c' ]
  console.log(await promiseAll([]));                                  // []
  console.log(await promiseAll([delay(10, 'x'), delay(5, 'boom', true)]).catch((e) => `rejected: ${e}`)); // rejected: boom

  console.log(await promiseAllSettled([1, Promise.reject('no')]));
  // [ { status: 'fulfilled', value: 1 }, { status: 'rejected', reason: 'no' } ]

  console.log(await promiseRace([delay(30, 'slow'), delay(5, 'fast')])); // fast
  console.log(await promiseAny([delay(5, 'e1', true), delay(20, 'ok')])); // ok

  const err = await promiseAny([Promise.reject(1), Promise.reject(2)]).catch((e) => e);
  console.log(err.constructor.name, err.errors); // AggregateError [ 1, 2 ]
})();
```

**Complexity:** Time O(n), space O(n).

**Notes:** Wrap each item in `Promise.resolve` so plain values and thenables work. Write results by index, not with `push`, to keep input order. `all` rejects on the first rejection, `allSettled` never rejects, `race` settles with the first outcome, and `any` fulfills with the first success. `AggregateError` is available from Node 15.

---

### 7.3 Promise Pool with a Concurrency Limit

**Difficulty:** Medium

**Problem:** Run async tasks with at most `limit` in flight at once and return the results in input order.

```javascript
const promisePool = async (tasks, limit) => {
  if (!Number.isInteger(limit) || limit < 1) throw new RangeError('limit must be a positive integer');
  const results = new Array(tasks.length);
  let next = 0;
  let failed = false;

  const worker = async () => {
    while (!failed && next < tasks.length) {
      const index = next++; // safe: JS is single-threaded between awaits
      try {
        results[index] = await tasks[index]();
      } catch (err) {
        failed = true; // stop scheduling new tasks
        throw err;
      }
    }
  };

  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
  return results;
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  let running = 0;
  let maxRunning = 0;
  const makeTask = (id, ms) => async () => {
    running++;
    maxRunning = Math.max(maxRunning, running);
    await sleep(ms);
    running--;
    return id;
  };

  const tasks = [makeTask('a', 40), makeTask('b', 10), makeTask('c', 10), makeTask('d', 10), makeTask('e', 10)];
  console.log(await promisePool(tasks, 2)); // [ 'a', 'b', 'c', 'd', 'e' ]
  console.log(maxRunning);                  // 2
  console.log(await promisePool([], 3));    // []

  let started = 0;
  const failing = [
    async () => { started++; throw new Error('bad'); },
    async () => { started++; await sleep(10); },
    async () => { started++; },
    async () => { started++; },
  ];
  console.log(await promisePool(failing, 1).catch((e) => e.message), started); // bad 1
})();
```

**Complexity:** Time is roughly (total task time) / `limit`, space O(n) for the results.

**Notes:** Tasks are functions that start the work when called. Passing already-created promises would start them all at once. The same worker-loop pattern powers crawlers and bulk API uploads. Tasks already running when one fails are not cancelled.

---

### 7.4 Retry with Exponential Backoff

**Difficulty:** Medium

**Problem:** Retry a failing async function with exponentially growing delays, optional jitter, and a predicate that decides whether an error is retryable.

```javascript
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const retry = async (
  fn,
  { retries = 3, baseDelay = 100, factor = 2, maxDelay = 5000, jitter = true, shouldRetry = () => true } = {},
) => {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      if (attempt >= retries || !shouldRetry(err)) throw err;
      const delay = Math.min(baseDelay * factor ** attempt, maxDelay);
      await sleep(jitter ? Math.random() * delay : delay); // "full jitter"
    }
  }
};

(async () => {
  let calls = 0;
  const flaky = async () => {
    if (++calls < 3) throw new Error(`fail ${calls}`);
    return 'ok';
  };
  const start = Date.now();
  console.log(await retry(flaky, { baseDelay: 20, jitter: false }), calls); // ok 3
  console.log(Date.now() - start >= 55); // true (20 ms + 40 ms waited)

  let attempts = 0;
  const alwaysFails = async () => { attempts++; throw new Error('nope'); };
  console.log(await retry(alwaysFails, { retries: 2, baseDelay: 1 }).catch((e) => e.message), attempts); // nope 3

  let fatalCalls = 0;
  const fatal = async () => { fatalCalls++; throw Object.assign(new Error('400'), { status: 400 }); };
  await retry(fatal, { shouldRetry: (e) => e.status >= 500 }).catch(() => {});
  console.log(fatalCalls); // 1
})();
```

**Complexity:** At most `retries + 1` calls; total waiting time is bounded by the sum of the capped delays.

**Notes:** Jitter spreads retries from many clients so they do not hit a recovering server at the same instant. Only retry idempotent operations and transient errors (network failures, 429, 5xx). Never retry 4xx validation errors.

---

## 8. Output Prediction Puzzles

### 8.1 Closures in Loops

**Difficulty:** Easy

**Problem:** What does each loop print?

```javascript
// A: var is function-scoped, so all callbacks share one `i`
for (var i = 0; i < 3; i++) setTimeout(() => console.log('A', i), 0);

// B: let creates a fresh binding per iteration
for (let j = 0; j < 3; j++) setTimeout(() => console.log('B', j), 0);

// C: an IIFE captures the current value (the pre-ES6 fix)
for (var k = 0; k < 3; k++) {
  ((captured) => setTimeout(() => console.log('C', captured), 0))(k);
}

// Output: A 3, A 3, A 3, B 0, B 1, B 2, C 0, C 1, C 2
```

**Explanation:** The loops finish before any timer fires. With `var` there is one `i`, which is `3` by then. `let` in a `for` header copies the variable into a new scope on each iteration. Timers with equal delays run in the order they were created.

**Notes:** Passing a third argument also works: `setTimeout(console.log, 0, 'D', i)`.

---

### 8.2 `this` Puzzles

**Difficulty:** Medium

**Problem:** Predict the result of each line (the file runs in strict mode).

```javascript
'use strict';

const person = {
  name: 'Ada',
  regular() { return this?.name; },
  later() {
    return [1].map(() => this.name)[0];           // arrow keeps `this`
  },
  laterRegular() {
    return [1].map(function () { return this; })[0]; // plain call: undefined in strict mode
  },
};

console.log(person.regular());                  // Ada
console.log((person.regular)());                // Ada
const detached = person.regular;
console.log(detached());                        // undefined
console.log((0, person.regular)());             // undefined
console.log(person.later());                    // Ada
console.log(person.laterRegular());             // undefined
console.log(person.regular.bind({ name: 'Bob' }).call({ name: 'Eve' })); // Bob
console.log(person.regular.call({ name: 'Eve' }));                       // Eve

const Counter = function () { this.n = 0; };
const c = new Counter();
console.log(c.n, c instanceof Counter);         // 0 true
```

**Explanation:** `this` is decided by how a function is called, not where it is defined. A method call (`obj.fn()`, also `(obj.fn)()`) binds `this` to `obj`. The comma operator in `(0, obj.fn)()` returns the bare function, so the reference is lost. In sloppy mode a bare call would use `globalThis`; in strict mode (and in ES modules and class bodies) it is `undefined`. Arrow functions never get their own `this`; they use the one from the surrounding scope. `bind` fixes `this` permanently, so a later `call` cannot override it.

---

### 8.3 Event Loop Order

**Difficulty:** Medium

**Problem:** In what order does this print?

```javascript
console.log('1 sync');

setTimeout(() => console.log('2 timeout'), 0);
setImmediate(() => console.log('3 immediate (Node)'));
process.nextTick(() => console.log('4 nextTick (Node)'));
Promise.resolve().then(() => console.log('5 promise'));
queueMicrotask(() => console.log('6 microtask'));

(async () => {
  console.log('7 async start');
  await null;
  console.log('8 after await');
})();

console.log('9 sync end');

// Output:
// 1 sync
// 7 async start
// 9 sync end
// 4 nextTick (Node)
// 5 promise
// 6 microtask
// 8 after await
// 3 immediate (Node)   (order of 2 and 3 can swap, see notes)
// 2 timeout
```

**Explanation:** Synchronous code runs first, including the body of an `async` function up to its first `await`. Then Node drains the `nextTick` queue, then the promise microtask queue (in the order jobs were queued). Only then do timers and the check phase (`setImmediate`) run.

**Notes:** From the main module, `setTimeout(0)` versus `setImmediate` order depends on process timing and is not guaranteed. Inside an I/O callback, `setImmediate` always runs first. Browsers have no `process.nextTick` or `setImmediate`; the microtask-before-macrotask rule is the same.

---

### 8.4 Promise Chain Ordering

**Difficulty:** Hard

**Problem:** Two independent promise chains interleave. In what order do they print?

```javascript
Promise.resolve()
  .then(() => {
    console.log('a');
    return Promise.resolve('x'); // returning a promise adds extra ticks
  })
  .then(() => console.log('c'));

Promise.resolve()
  .then(() => console.log('b'))
  .then(() => console.log('d'))
  .then(() => console.log('e'))
  .then(() => console.log('f'));

// Output: a b d e c f
```

**Explanation:** Each `.then` callback is one microtask. Returning a promise from a `.then` callback makes the engine schedule extra microtasks to adopt that promise's state (two additional ticks), so `c` runs after `d` and `e`. The lesson: `return value` and `return Promise.resolve(value)` are not equivalent in timing.

---

## 9. Interview Checklist

Before saying "done", run through these:

- **Edge cases:** empty input, one element, duplicates, negative numbers, `NaN`, `undefined` or `null`, very large input, Unicode (emoji, accents).
- **Complexity:** state time and space, and say what dominates (sorting, hashing, recursion depth).
- **Mutation:** say whether the function changes its input. Prefer non-mutating code (`toSorted`, `toReversed`, `with`, and spread are available in Node 20) unless in-place is the point.
- **Equality:** `Map` and `Set` use SameValueZero; `===` treats `NaN` as unequal to itself; `Object.is` distinguishes `0` and `-0`.
- **Async code:** cancel timers, never leave promises unhandled, and say what happens on rejection.

---

*Related reading: the [JavaScript README](./README.md) covers the language concepts behind these problems.*
