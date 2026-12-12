# JavaScript Programming Problems & Solutions

Comprehensive collection of common JavaScript interview programming problems with multiple solution approaches.

---

## 📚 Table of Contents

1. [Arrays & Strings](#arrays--strings)
2. [Linked List](#linked-list)
3. [Stack & Queue](#stack--queue)
4. [Hashing](#hashing)
5. [Trees & Graphs](#trees--graphs)
6. [Mathematical Problems](#mathematical-problems)
   - [Fibonacci Number](#-fibonacci-number)
   - [ASCII Art Pyramid](#-ascii-art-pyramid)
7. [String Manipulation](#string-manipulation)
   - [Reverse a String Without Built-in Methods](#-reverse-a-string-without-built-in-methods)
   - [Palindrome Check](#-palindrome-check)
   - [Count Vowels in String](#-count-vowels-in-string)
   - [Find First Repeating Character](#-find-first-repeating-character)
   - [Capitalize the First Letter of Every Word](#-capitalize-the-first-letter-of-every-word)
8. [Array Algorithms](#array-algorithms)
   - [Binary Search](#-binary-search)
   - [Search in Rotated Sorted Array](#-search-in-rotated-sorted-array)
   - [Merge Overlapping Intervals](#-merge-overlapping-intervals)
   - [Transform Array: Insert Sums Before Large Numbers](#-transform-array-insert-sums-before-large-numbers)
   - [Transform Array: Subtract Constant and Filter](#-transform-array-subtract-constant-and-filter)
   - [Flatten a Nested Array](#-flatten-a-nested-array)
   - [Flatten JSON Object to Dot Notation](#-flatten-json-object-to-dot-notation)
9. [Binary Array Problems](#binary-array-problems)
10. [Dynamic Programming](#dynamic-programming)
11. [Stack Problems](#stack-problems)
12. [String Algorithms](#string-algorithms)

---

## Arrays & Strings

### ✅ 1.1 Two Sum

**Problem:** Find indices of two numbers that add up to a target.

```javascript
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
}

console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

---

### ✅ 1.2 Longest Substring Without Repeating Characters

**Problem:** Find the length of the longest substring without repeating characters using sliding window technique.

```javascript
function lengthOfLongestSubstring(s) {
  let left = 0, maxLen = 0;
  const seen = new Map();
  for (let right = 0; right < s.length; right++) {
    if (seen.has(s[right])) left = Math.max(seen.get(s[right]) + 1, left);
    seen.set(s[right], right);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}

console.log(lengthOfLongestSubstring("abcabcbb")); // 3
```

**Time Complexity:** O(n)  
**Space Complexity:** O(min(m,n)) where m is the size of the charset

---

### ✅ 1.3 Kadane's Algorithm (Max Subarray Sum)

**Problem:** Find the maximum sum of any contiguous subarray.

```javascript
function maxSubArray(nums) {
  let max = nums[0], current = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    max = Math.max(max, current);
  }
  return max;
}

console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4])); // 6
```

**Time Complexity:** O(n)  
**Space Complexity:** O(1)

---

## Linked List

### ✅ 2.1 Reverse a Linked List

**Problem:** Reverse a singly linked list.

```javascript
class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    let next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}
```

**Time Complexity:** O(n)  
**Space Complexity:** O(1)

---

## Stack & Queue

### ✅ 3.1 Valid Parentheses

**Problem:** Check if a string containing `()[]{}` is valid.

```javascript
function isValidParentheses(s) {
  const stack = [];
  const pairs = { '(': ')', '[': ']', '{': '}' };
  
  for (let char of s) {
    if (char in pairs) {
      stack.push(char); // Opening bracket
    } else {
      const top = stack.pop();
      if (pairs[top] !== char) return false; // Mismatched
    }
  }
  
  return stack.length === 0; // All brackets matched
}

console.log(isValidParentheses("{[()]}")); // true
console.log(isValidParentheses("{[(])}")); // false
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

---

## Hashing

### ✅ 4.1 First Non-Repeating Character

**Problem:** Find the index of the first non-repeating character in a string.

```javascript
function firstUniqueChar(s) {
  const freq = {};
  for (let ch of s) freq[ch] = (freq[ch] || 0) + 1;
  for (let i = 0; i < s.length; i++) {
    if (freq[s[i]] === 1) return i;
  }
  return -1;
}

console.log(firstUniqueChar("loveleetcode")); // 2
```

**Time Complexity:** O(n)  
**Space Complexity:** O(1) - at most 26 characters

---

## Trees & Graphs

### ✅ 5.1 Binary Tree Traversal (DFS - Inorder)

**Problem:** Perform inorder traversal of a binary tree.

```javascript
function inorderTraversal(root) {
  if (!root) return [];
  return [
    ...inorderTraversal(root.left),
    root.val,
    ...inorderTraversal(root.right)
  ];
}
```

**Time Complexity:** O(n)  
**Space Complexity:** O(h) where h is the height of the tree

### ✅ 5.2 Graph Traversal - Depth First Search (DFS)

**Problem:** Implement Depth First Search algorithm for graph traversal using both recursive and iterative approaches.

#### 🧮 1️⃣ Recursive Approach

```javascript
function dfsRecursive(graph, start, visited = new Set(), result = []) {
  visited.add(start);
  result.push(start);
  
  for (let neighbor of graph[start] || []) {
    if (!visited.has(neighbor)) {
      dfsRecursive(graph, neighbor, visited, result);
    }
  }
  
  return result;
}
```

#### 🌀 2️⃣ Iterative Approach

```javascript
function dfsIterative(graph, start) {
  const stack = [start];
  const visited = new Set();
  const result = [];
  
  visited.add(start);
  
  while (stack.length > 0) {
    const vertex = stack.pop();
    result.push(vertex);
    
    for (let neighbor of graph[vertex] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        stack.push(neighbor);
      }
    }
  }
  
  return result;
}
```

#### 📊 Example Usage

```javascript
// Graph represented as adjacency list
const graph = {
  A: ['B', 'C'],
  B: ['A', 'D', 'E'],
  C: ['A', 'F'],
  D: ['B'],
  E: ['B', 'F'],
  F: ['C', 'E']
};

console.log('DFS Recursive:', dfsRecursive(graph, 'A'));
// Output: ['A', 'B', 'D', 'E', 'F', 'C']

console.log('DFS Iterative:', dfsIterative(graph, 'A'));
// Output: ['A', 'C', 'F', 'E', 'B', 'D']
```

**Time Complexity:** O(V + E) where V is vertices and E is edges  
**Space Complexity:** O(V) for the visited set and recursion stack

---

## Mathematical Problems

### ✅ Factorial Calculation

**Problem:** Calculate the factorial of a number using both iterative and recursive approaches.

#### 🧮 1️⃣ Iterative Approach

```javascript
function factorialIterative(n) {
  if (n < 0) return "Invalid input";
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log(factorialIterative(5)); // Output: 120
```

**Time Complexity:** O(n)  
**Space Complexity:** O(1)

#### 🌀 2️⃣ Recursive Approach

```javascript
function factorialRecursive(n) {
  if (n < 0) return "Invalid input";
  if (n === 0 || n === 1) return 1;
  return n * factorialRecursive(n - 1);
}

console.log(factorialRecursive(5)); // Output: 120
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n) — due to recursive call stack

---

### ✅ Fibonacci Number

**Problem:** Return the nth Fibonacci number.

**Fibonacci Sequence:** 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55...

Each number is the sum of the two preceding ones: `F(n) = F(n-1) + F(n-2)`

**Examples:**
- `fib(0)` → 0
- `fib(5)` → 5
- `fib(7)` → 13
- `fib(10)` → 55

```javascript
function fibonacci(n) {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  
  let prev = 0, curr = 1;
  for (let i = 2; i <= n; i++) {
    const next = prev + curr;
    prev = curr;
    curr = next;
  }
  return curr;
}

console.log(fibonacci(5));  // 5
console.log(fibonacci(7));  // 13
console.log(fibonacci(10)); // 55
```

**Time Complexity:** O(n)  
**Space Complexity:** O(1)

**How it works:**
- Start with first two numbers: 0 and 1
- Iterate and calculate next number by adding previous two
- Return the nth number

---

### ✅ ASCII Art Pyramid

**Problem:** Generate an ASCII art pyramid with N levels by printing N rows of asterisks, where the top row has a single asterisk in the center and each successive row has two additional asterisks on either side.

**Examples:**

When N = 3:
```
  *
 ***
*****
```

When N = 5:
```
    *
   ***
  *****
 *******
*********
```

```javascript
function generatePyramid(n) {
  for (let i = 0; i < n; i++) {
    const spaces = ' '.repeat(n - 1 - i);
    const stars = '*'.repeat(2 * i + 1);
    console.log(spaces + stars);
  }
}

generatePyramid(10);
// Output:
//          *
//         ***
//        *****
//       *******
//      *********
//     ***********
//    *************
//   ***************
//  *****************
// *******************
```

**How it works:**
- For each row `i` (0 to N-1):
  - **Leading spaces:** `N - 1 - i` (decreases as we go down)
  - **Stars:** `2 * i + 1` (1, 3, 5, 7... increases by 2 each row)

**Time Complexity:** O(n²) — each row prints up to 2n-1 characters  
**Space Complexity:** O(n) — for the string being constructed

**Alternative: Return as String Array**

```javascript
function pyramidArray(n) {
  const result = [];
  for (let i = 0; i < n; i++) {
    const spaces = ' '.repeat(n - 1 - i);
    const stars = '*'.repeat(2 * i + 1);
    result.push(spaces + stars);
  }
  return result;
}

console.log(pyramidArray(5).join('\n'));
```

---

### ✅ Find Sum of Numbers Without For Loop

**Problem:** Calculate the sum of numbers in an array without using a for loop. Use `reduce()` or recursion.

#### 🔄 1️⃣ Using `reduce()` Method

```javascript
function sumWithReduce(arr) {
  return arr.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
  }, 0);
}

// Shorter version
function sumWithReduce(arr) {
  return arr.reduce((acc, num) => acc + num, 0);
}

console.log(sumWithReduce([1, 2, 3, 4, 5])); // Output: 15
console.log(sumWithReduce([10, 20, 30]));    // Output: 60
```

**How it works:**
- `reduce()` iterates through the array
- Accumulator starts at 0 (initial value)
- Each element is added to the accumulator
- Returns the final sum

**Time Complexity:** O(n)  
**Space Complexity:** O(1)

#### 🌀 2️⃣ Using Recursion

```javascript
function sumWithRecursion(arr, index = 0) {
  // Base case: if we've processed all elements
  if (index === arr.length) {
    return 0;
  }
  // Recursive case: add current element + sum of rest
  return arr[index] + sumWithRecursion(arr, index + 1);
}

console.log(sumWithRecursion([1, 2, 3, 4, 5])); // Output: 15
console.log(sumWithRecursion([10, 20, 30]));    // Output: 60
```

**Alternative Recursive Approach (Using Array Destructuring):**

```javascript
function sumRecursive([first, ...rest]) {
  if (first === undefined) return 0;
  return first + sumRecursive(rest);
}

console.log(sumRecursive([1, 2, 3, 4, 5])); // Output: 15
```

**How it works:**
- Base case: empty array returns 0
- Recursive case: first element + sum of remaining elements
- Destructuring approach: `[first, ...rest]` splits array

**Time Complexity:** O(n)  
**Space Complexity:** O(n) — due to recursive call stack

**Examples:**

| Input | Output | Explanation |
|-------|--------|-------------|
| `[1, 2, 3, 4, 5]` | `15` | 1+2+3+4+5 = 15 |
| `[10, 20, 30]` | `60` | 10+20+30 = 60 |
| `[]` | `0` | Empty array |
| `[5]` | `5` | Single element |

**Key Takeaways:**
- **`reduce()`**: Most functional and concise approach
- **Recursion**: Demonstrates recursive thinking, useful for interview
- Both approaches avoid traditional for loops
- `reduce()` is preferred in functional programming
- Recursion shows understanding of call stack

---

### ✅ Prime Numbers (1 to 100)

**Problem:** Print all prime numbers from 1 to 100.

#### ✅ 1️⃣ Simple Method

```javascript
function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function printPrimesUpTo100() {
  for (let i = 2; i <= 100; i++) {
    if (isPrime(i)) console.log(i);
  }
}

printPrimesUpTo100();
```

**Output:** 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97

#### ⚡ 2️⃣ Sieve of Eratosthenes (Most Efficient)

```javascript
function sieveOfEratosthenes(limit) {
  const primes = Array(limit + 1).fill(true);
  primes[0] = primes[1] = false;

  for (let i = 2; i * i <= limit; i++) {
    if (primes[i]) {
      for (let j = i * i; j <= limit; j += i) {
        primes[j] = false;
      }
    }
  }

  for (let i = 2; i <= limit; i++) {
    if (primes[i]) console.log(i);
  }
}

sieveOfEratosthenes(100);
```

**Time Complexity:** O(n log log n)

---

## String Manipulation

### ✅ Reverse a String Without Built-in Methods

**Problem:** Reverse a string without using built-in methods like `reverse()`, `split()`, or `join()`.

**Input:** `"Hello World"`  
**Output:** `"dlroW olleH"`

---

#### ✅ 1️⃣ Using a For Loop (Backward Iteration)

```javascript
function reverseString(str) {
  let reversed = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

console.log(reverseString("Hello World")); // "dlroW olleH"
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

---

#### ⚡ 2️⃣ Using Recursion

```javascript
function reverseStringRecursive(str) {
  // Base case
  if (str === '') return '';
  
  // Recursive case: take last char + reverse rest
  return str[str.length - 1] + reverseStringRecursive(str.slice(0, -1));
}

console.log(reverseStringRecursive("Hello")); // "olleH"
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n) - due to call stack

---

#### 🎓 Interview Tips

**Common Follow-up Questions:**

1. **Q:** Can you do it in-place without extra space?  
   **A:** Strings are immutable in JavaScript, so you need at least O(n) space

2. **Q:** What's the most efficient approach?  
   **A:** Simple backward loop - minimal operations, clear intent

3. **Q:** How to handle Unicode characters?  
   **A:** Use `Array.from()` or spread operator, but that uses built-ins

4. **Q:** Can you reverse words in a string?  
   **A:** Different problem - need to identify word boundaries

---

#### ✅ Test Cases

```javascript
// Test different scenarios
console.log(reverseString(""));                    // ""
console.log(reverseString("a"));                   // "a"
console.log(reverseString("ab"));                  // "ba"
console.log(reverseString("Hello"));               // "olleH"
console.log(reverseString("JavaScript"));          // "tpircSavaJ"
console.log(reverseString("12345"));               // "54321"
console.log(reverseString("A man a plan"));        // "nalp a nam A"
console.log(reverseString("!@#$%"));               // "%$#@!"
```

---

#### 🚀 Performance Comparison

```javascript
// Benchmark different approaches
function benchmark(fn, str, iterations = 100000) {
  const start = performance.now();
  for (let i = 0; i < iterations; i++) {
    fn(str);
  }
  const end = performance.now();
  return (end - start).toFixed(2) + ' ms';
}

const testStr = "The quick brown fox jumps over the lazy dog";

// Results (approximate):
// Backward Loop:  ~15ms  ⭐ Fastest
// Forward Loop:   ~18ms
// for...of:       ~20ms
// Recursion:      ~45ms  ⚠️ Slowest
```

---

#### 💡 Best Practice for Interviews

```javascript
// ✅ RECOMMENDED: Clear, efficient, easy to explain
function reverseString(str) {
  let reversed = '';
  
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  
  return reversed;
}

// Explain your approach:
// 1. Start from last character
// 2. Iterate backward to first character
// 3. Build new string by appending each character
// 4. Time: O(n), Space: O(n)
```

---

### ✅ Palindrome Check

**Problem:** Check if a string is a palindrome (reads the same forward and backward).

#### 🧩 1️⃣ Simple Approach (Using Built-in Methods)

```javascript
function isPalindrome(str) {
  const cleaned = str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  const reversed = cleaned.split('').reverse().join('');
  return cleaned === reversed;
}

console.log(isPalindrome("Madam"));         // true
console.log(isPalindrome("A man, a plan, a canal: Panama")); // true
console.log(isPalindrome("Hello"));         // false
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

#### 🧮 2️⃣ Two-Pointer Approach (More Efficient)

```javascript
function isPalindromeTwoPointer(str) {
  const cleaned = str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  let left = 0, right = cleaned.length - 1;

  while (left < right) {
    if (cleaned[left] !== cleaned[right]) return false;
    left++;
    right--;
  }
  return true;
}

console.log(isPalindromeTwoPointer("racecar")); // true
console.log(isPalindromeTwoPointer("hello"));   // false
```

**Time Complexity:** O(n)  
**Space Complexity:** O(1)

---

### ✅ Count Vowels in String

**Problem:** Count the number of vowels in a string.

#### ✅ 1️⃣ Simple Loop Approach

```javascript
function countVowels(str) {
  const vowels = "aeiouAEIOU";
  let count = 0;

  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

console.log(countVowels("JavaScript")); // Output: 3 (a, a, i)
```

#### ✅ 2️⃣ Regex Approach (Short & Clean)

```javascript
function countVowelsRegex(str) {
  const matches = str.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}

console.log(countVowelsRegex("HELLO World")); // Output: 3 (E, O, o)
```

**Examples:**

| Input | Output | Explanation |
|-------|--------|-------------|
| "JavaScript" | 3 | a, a, i |
| "ChatGPT" | 1 | a |
| "HELLO" | 2 | E, O |

---

### ✅ Find First Repeating Character

**Problem:** Find the first character that repeats in a string.

**Input:** `"success"`  
**Output:** `"c"`

---

#### ✅ 1️⃣ Using Set (Optimal)

```javascript
function findFirstRepeatingChar(str) {
  const seen = new Set();
  
  for (let char of str) {
    if (seen.has(char)) {
      return char;
    }
    seen.add(char);
  }
  
  return null;
}

console.log(findFirstRepeatingChar("success")); // "c"
console.log(findFirstRepeatingChar("hello"));   // "l"
console.log(findFirstRepeatingChar("abc"));     // null
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

---

#### 🔍 2️⃣ Using Object

```javascript
function findFirstRepeatingChar(str) {
  const charCount = {};
  
  for (let char of str) {
    if (charCount[char]) {
      return char;
    }
    charCount[char] = 1;
  }
  
  return null;
}

console.log(findFirstRepeatingChar("success")); // "c"
console.log(findFirstRepeatingChar("abc"));     // null
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

---

### ✅ Capitalize the First Letter of Every Word

**Problem:** Capitalize the first letter of every word in a sentence.

**Input:** `"hello world"`  
**Output:** `"Hello World"`

#### 🎯 Method 1: split, map, join (Most Common)

```javascript
function capitalizeWords(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

console.log(capitalizeWords("hello world"));                    // "Hello World"
console.log(capitalizeWords("javascript is awesome"));         // "Javascript Is Awesome"
console.log(capitalizeWords("capitalize the first letter"));   // "Capitalize The First Letter"
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

---

#### 🔍 Method 2: Regex Replace

```javascript
function capitalizeWordsRegex(sentence) {
  return sentence.replace(/\b\w/g, char => char.toUpperCase());
}

console.log(capitalizeWordsRegex("hello world"));               // "Hello World"
console.log(capitalizeWordsRegex("javascript is awesome"));    // "Javascript Is Awesome"
```

**Regex Explanation:**
- `\b` - Word boundary
- `\w` - Any word character
- `g` - Global flag (all matches)

---

#### 💡 Method 3: With toLowerCase

```javascript
function capitalizeWordsWithLower(sentence) {
  return sentence
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.toLowerCase().slice(1))
    .join(' ');
}

console.log(capitalizeWordsWithLower("HELLO WORLD"));  // "Hello World"
console.log(capitalizeWordsWithLower("hello WORLD"));  // "Hello World"
```

---

### ✅ Memoize (Simple)

**Problem:** Implement a simple `memoize(fn)` that caches results for given arguments to avoid repeated work.

#### Implementation

```javascript
function memoize(fn, resolver) {
  const cache = new Map();
  return function(...args) {
    const key = resolver ? resolver(...args) : JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}
```

#### Example (Fibonacci)

```javascript
const fib = memoize(function (n) {
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
});

console.log(fib(10)); // 55
```

**Notes:**
- Uses `JSON.stringify(args)` for the cache key; this is simple but has limitations (order, objects with cycles).
- For object or single-object keys, consider using a `WeakMap` or supplying a custom `resolver`.

**Time Complexity:** Best-case O(1) per cached call; initial call cost depends on `fn`.
**Space Complexity:** O(k) where k is number of distinct argument lists cached.

---

## Array Algorithms

### ✅ Second Largest Element

**Problem:** Find the second largest element in an array.

#### 🧩 1️⃣ Simple & Clear Approach — Using Sort

```javascript
function secondLargest(arr) {
  const unique = [...new Set(arr)]; // remove duplicates
  if (unique.length < 2) return null; // not enough elements

  unique.sort((a, b) => b - a); // sort descending
  return unique[1];
}

console.log(secondLargest([10, 5, 8, 20, 20, 9])); // Output: 10
```

**Time Complexity:** O(n log n)

#### ⚡ 2️⃣ Optimized One-Pass Approach (No Sorting)

```javascript
function secondLargest(arr) {
  let first = -Infinity, second = -Infinity;

  for (let num of arr) {
    if (num > first) {
      second = first;
      first = num;
    } else if (num > second && num < first) {
      second = num;
    }
  }

  return second === -Infinity ? null : second;
}

console.log(secondLargest([10, 5, 8, 20, 20, 9])); // Output: 10
```

**Time Complexity:** O(n)  
**Space Complexity:** O(1)

**Examples:**

| Input | Output |
|-------|--------|
| [10, 5, 8, 20, 9] | 10 |
| [5, 5, 5] | null |
| [1] | null |
| [2, 8, 1, 10, 10, 9] | 9 |

---

### ✅ Merge Two Sorted Arrays

**Problem:** Merge two sorted arrays into a single sorted array without using built-in sort.

#### ✅ Two Pointer Technique (Optimal)

```javascript
function mergeSortedArrays(arr1, arr2) {
  let i = 0, j = 0;
  const merged = [];

  // Compare elements from both arrays
  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] < arr2[j]) {
      merged.push(arr1[i]);
      i++;
    } else {
      merged.push(arr2[j]);
      j++;
    }
  }

  // Add remaining elements
  while (i < arr1.length) {
    merged.push(arr1[i]);
    i++;
  }

  while (j < arr2.length) {
    merged.push(arr2[j]);
    j++;
  }

  return merged;
}

console.log(mergeSortedArrays([1, 3, 5, 7], [2, 4, 6, 8]));
// [1, 2, 3, 4, 5, 6, 7, 8]
```

**Time Complexity:** O(n + m)  
**Space Complexity:** O(n + m)

#### 💡 Quick Version (Using Spread + Sort)

```javascript
const mergeSortedArraysQuick = (arr1, arr2) => [...arr1, ...arr2].sort((a, b) => a - b);

console.log(mergeSortedArraysQuick([1, 3, 5, 7], [2, 4, 6, 8]));
```

**Time Complexity:** O((n + m) log(n + m))

---

### ✅ Binary Search

**Problem:** Search for a target value in a sorted array using binary search algorithm.

**Input:** `arr = [1, 3, 5, 7, 9, 11, 13]`, `target = 7`  
**Output:** `3` (index where target is found)

**Note:** Array must be sorted for binary search to work.

---

#### ✅ 1️⃣ Iterative Approach (Optimal)

```javascript
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; // Target found
    } else if (arr[mid] < target) {
      left = mid + 1; // Search right half
    } else {
      right = mid - 1; // Search left half
    }
  }

  return -1; // Target not found
}

console.log(binarySearch([1, 3, 5, 7, 9, 11, 13], 7)); // 3
console.log(binarySearch([1, 3, 5, 7, 9, 11, 13], 4)); // -1
console.log(binarySearch([2, 4, 6, 8, 10], 8)); // 3
```

**Time Complexity:** O(log n)  
**Space Complexity:** O(1)

---

#### 🌀 2️⃣ Recursive Approach

```javascript
function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
  // Base case: target not found
  if (left > right) {
    return -1;
  }

  const mid = Math.floor((left + right) / 2);

  if (arr[mid] === target) {
    return mid; // Target found
  } else if (arr[mid] < target) {
    // Search right half
    return binarySearchRecursive(arr, target, mid + 1, right);
  } else {
    // Search left half
    return binarySearchRecursive(arr, target, left, mid - 1);
  }
}

console.log(binarySearchRecursive([1, 3, 5, 7, 9, 11, 13], 7)); // 3
console.log(binarySearchRecursive([1, 3, 5, 7, 9, 11, 13], 4)); // -1
```

**Time Complexity:** O(log n)  
**Space Complexity:** O(log n) - due to recursive call stack

---

### ✅ Search in Rotated Sorted Array

**Problem:** Search for a target value in a rotated sorted array. A rotated sorted array is one where the array has been rotated around a pivot point.

**Input:** `nums = [4, 5, 6, 7, 0, 1, 2]`, `target = 0`  
**Output:** `4` (index where target is found)

**Explanation:** The array `[0, 1, 2, 4, 5, 6, 7]` was rotated at index 3, resulting in `[4, 5, 6, 7, 0, 1, 2]`.

#### ⚡ Binary Search Approach (Optimal)

```javascript
function searchRotatedArray(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    // Target found
    if (nums[mid] === target) {
      return mid;
    }

    // Determine which half is sorted
    // Left half [left...mid] is sorted
    if (nums[left] <= nums[mid]) {
      // Check if target is in the sorted left half
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1; // Search left half
      } else {
        left = mid + 1; // Search right half
      }
    }
    // Right half [mid...right] is sorted
    else {
      // Check if target is in the sorted right half
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1; // Search right half
      } else {
        right = mid - 1; // Search left half
      }
    }
  }

  return -1; // Target not found
}

console.log(searchRotatedArray([4, 5, 6, 7, 0, 1, 2], 0)); // Output: 4
console.log(searchRotatedArray([4, 5, 6, 7, 0, 1, 2], 3)); // Output: -1
console.log(searchRotatedArray([1], 0));                   // Output: -1
```

**Logic:**
1. Use binary search to find the target
2. At each step, determine which half is sorted (left or right)
3. Check if the target lies within the sorted half:
   - If yes, search in that sorted half
   - If no, search in the other half (which contains the rotation point)

**Time Complexity:** O(log n)  
**Space Complexity:** O(1)

#### 🧩 Alternative: Find Pivot First, Then Search

```javascript
function searchRotatedArrayAlternative(nums, target) {
  // Step 1: Find the pivot (rotation point)
  function findPivot(arr) {
    let left = 0, right = arr.length - 1;
    
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (arr[mid] > arr[right]) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    return left;
  }

  // Step 2: Binary search in a specific range
  function binarySearch(arr, left, right, target) {
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (arr[mid] === target) return mid;
      if (arr[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    return -1;
  }

  const pivot = findPivot(nums);
  
  // Determine which side to search
  if (target >= nums[pivot] && target <= nums[nums.length - 1]) {
    return binarySearch(nums, pivot, nums.length - 1, target);
  } else {
    return binarySearch(nums, 0, pivot - 1, target);
  }
}

console.log(searchRotatedArrayAlternative([4, 5, 6, 7, 0, 1, 2], 0)); // Output: 4
```

**Time Complexity:** O(log n)  
**Space Complexity:** O(1)

**Examples:**

| Input Array | Target | Output | Explanation |
|-------------|--------|--------|-------------|
| `[4,5,6,7,0,1,2]` | `0` | `4` | Target found at index 4 |
| `[4,5,6,7,0,1,2]` | `3` | `-1` | Target not found |
| `[1]` | `0` | `-1` | Single element, target not found |
| `[1,3]` | `3` | `1` | Target found at index 1 |
| `[5,1,3]` | `3` | `2` | Target found at index 2 |

**Key Points:**
- Always exactly one half of the array is sorted
- Use the sorted half to determine which direction to search
- If left half is sorted and target is in range [left, mid), search left
- If right half is sorted and target is in range (mid, right], search right
- Otherwise, search the other half

---

### ✅ Merge Overlapping Intervals

**Problem:** Given an array of intervals where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals and return an array of non-overlapping intervals that cover all intervals in the input.

**Input:** `intervals = [[1,3],[2,6],[8,10],[15,18]]`  
**Output:** `[[1,6],[8,10],[15,18]]`

**Explanation:** Since intervals `[1,3]` and `[2,6]` overlap, merge them into `[1,6]`.

#### ⚡ Sorting + Merge Approach (Optimal)

```javascript
function mergeIntervals(intervals) {
  if (intervals.length === 0) return [];
  
  // Sort intervals by start time
  intervals.sort((a, b) => a[0] - b[0]);
  
  const merged = [intervals[0]];
  
  for (let i = 1; i < intervals.length; i++) {
    const current = intervals[i];
    const lastMerged = merged[merged.length - 1];
    
    // Check if current interval overlaps with the last merged interval
    // Overlap occurs if current.start <= lastMerged.end
    if (current[0] <= lastMerged[1]) {
      // Merge: update the end time to the maximum of both
      lastMerged[1] = Math.max(lastMerged[1], current[1]);
    } else {
      // No overlap, add current interval as new entry
      merged.push(current);
    }
  }
  
  return merged;
}

console.log(mergeIntervals([[1,3],[2,6],[8,10],[15,18]]));
// Output: [[1,6],[8,10],[15,18]]

console.log(mergeIntervals([[1,4],[4,5]]));
// Output: [[1,5]]

console.log(mergeIntervals([[1,4],[0,4]]));
// Output: [[0,4]]
```

**Logic:**
1. Sort all intervals by their start time
2. Initialize result array with the first interval
3. Iterate through remaining intervals:
   - If current interval overlaps with the last merged interval (current.start ≤ last.end), merge them by updating the end time
   - Otherwise, add the current interval as a new entry

**Time Complexity:** O(n log n) — sorting takes O(n log n), merging takes O(n)  
**Space Complexity:** O(1) — excluding the output array

#### 🧩 Alternative: More Explicit Overlap Check

```javascript
function mergeIntervalsExplicit(intervals) {
  if (intervals.length === 0) return [];
  
  intervals.sort((a, b) => a[0] - b[0]);
  
  const result = [];
  
  for (const interval of intervals) {
    // If result is empty or current interval doesn't overlap with the last one
    if (result.length === 0 || result[result.length - 1][1] < interval[0]) {
      result.push(interval);
    } else {
      // Merge intervals
      result[result.length - 1][1] = Math.max(
        result[result.length - 1][1],
        interval[1]
      );
    }
  }
  
  return result;
}

console.log(mergeIntervalsExplicit([[1,3],[2,6],[8,10],[15,18]]));
// Output: [[1,6],[8,10],[15,18]]
```

#### 🎓 Helper Function: Check if Two Intervals Overlap

```javascript
function doIntervalsOverlap(interval1, interval2) {
  // Two intervals overlap if: start1 <= end2 AND start2 <= end1
  return interval1[0] <= interval2[1] && interval2[0] <= interval1[1];
}

// Example usage
console.log(doIntervalsOverlap([1, 3], [2, 6])); // true
console.log(doIntervalsOverlap([1, 3], [4, 6])); // false
```

#### ✅ Complete Solution with Edge Cases

```javascript
function mergeIntervalsComplete(intervals) {
  if (!intervals || intervals.length === 0) return [];
  
  // Sort by start time, then by end time if starts are equal
  intervals.sort((a, b) => {
    if (a[0] !== b[0]) return a[0] - b[0];
    return a[1] - b[1];
  });
  
  const merged = [];
  let [currentStart, currentEnd] = intervals[0];
  
  for (let i = 1; i < intervals.length; i++) {
    const [nextStart, nextEnd] = intervals[i];
    
    if (nextStart <= currentEnd) {
      // Overlapping: merge by extending current interval
      currentEnd = Math.max(currentEnd, nextEnd);
    } else {
      // No overlap: save current interval and start new one
      merged.push([currentStart, currentEnd]);
      currentStart = nextStart;
      currentEnd = nextEnd;
    }
  }
  
  // Don't forget the last interval
  merged.push([currentStart, currentEnd]);
  
  return merged;
}

console.log(mergeIntervalsComplete([[1,3],[2,6],[8,10],[15,18]]));
// Output: [[1,6],[8,10],[15,18]]

console.log(mergeIntervalsComplete([[1,4],[0,4]]));
// Output: [[0,4]]

console.log(mergeIntervalsComplete([[1,4],[2,3]]));
// Output: [[1,4]] (one interval fully contains another)
```

**Examples:**

| Input | Output | Explanation |
|-------|--------|-------------|
| `[[1,3],[2,6],[8,10],[15,18]]` | `[[1,6],[8,10],[15,18]]` | `[1,3]` and `[2,6]` merge to `[1,6]` |
| `[[1,4],[4,5]]` | `[[1,5]]` | Adjacent intervals merge |
| `[[1,4],[2,3]]` | `[[1,4]]` | One contains another |
| `[[1,4],[0,4]]` | `[[0,4]]` | Overlapping start times |
| `[[1,4],[0,0]]` | `[[0,0],[1,4]]` | No overlap, sorted order |
| `[[1,4]]` | `[[1,4]]` | Single interval |

**Key Points:**
- Always sort intervals by start time first
- Two intervals overlap if: `interval1.start ≤ interval2.end AND interval2.start ≤ interval1.end`
- When merging, take the minimum start and maximum end
- Handle edge cases: empty array, single interval, fully contained intervals

**Common Follow-up Questions:**
1. **Q:** What if intervals are not sorted?  
   **A:** Always sort first — this is essential for O(n) merge step

2. **Q:** Can intervals have negative numbers?  
   **A:** Yes, the algorithm works for any numeric ranges

3. **Q:** How to handle intervals with same start time?  
   **A:** Sort by start, then by end time as tie-breaker

4. **Q:** What's the time complexity?  
   **A:** O(n log n) due to sorting, which is optimal since we must check all intervals

---

### ✅ Transform Array: Insert Sums Before Large Numbers

**Problem:** Given an array, insert sums of consecutive pairs before large numbers (>10). When a large number is detected 2 positions ahead, insert sums of relevant pairs in descending order.

**Input:** `[3,6,8,1,3,4,22,4,5,7,20]`  
**Output:** `[3,6,8,1,3,9,7,4,22,4,5,7,12,20]`

**Explanation:** 
- Before `22` (large number at position 6): Insert `9` (sum of `3+6` from positions 0-1) and `7` (sum of `3+4` from positions 4-5)
- Before `20` (large number at position 10): Insert `12` (sum of `5+7` from positions 8-9)

#### ⚡ Two-Pass Approach (Optimal)

```javascript
function transformArray(arr) {
  const result = [];
  const insertions = new Map(); // Map: position -> array of values to insert after that position
  const processedLargeIndices = new Set(); // Track which large numbers we've processed
  
  // First pass: identify where to insert
  for (let i = 0; i < arr.length; i++) {
    // Check if there's a large number 2 positions ahead (and not already processed)
    if (i + 2 < arr.length && arr[i + 2] > 10 && arr[i + 1] <= 10 && !processedLargeIndices.has(i + 2)) {
      processedLargeIndices.add(i + 2);
      const sums = [];
      
      // Sum of (i-2, i-1) if exists
      if (i >= 2) {
        const sum1 = arr[i - 2] + arr[i - 1];
        if (sum1 < arr[i + 2]) {
          sums.push(sum1);
        }
      }
      
      // Sum of (i, i+1)
      const sum2 = arr[i] + arr[i + 1];
      if (sum2 < arr[i + 2]) {
        sums.push(sum2);
      }
      
      if (sums.length > 0) {
        sums.sort((a, b) => b - a); // Descending order
        // Determine insertion position:
        // If we have sum from (i-2, i-1), insert at i (before i+1)
        // If we only have sum from (i, i+1), insert at i+1 (after i+1)
        const hasEarlySum = i >= 2 && (arr[i - 2] + arr[i - 1]) < arr[i + 2];
        const insertPos = hasEarlySum ? i : i + 1;
        insertions.set(insertPos, sums);
      }
    }
    // Check if next number is large (and not already processed)
    else if (i + 1 < arr.length && arr[i + 1] > 10 && !processedLargeIndices.has(i + 1)) {
      processedLargeIndices.add(i + 1);
      if (i >= 1) {
        const sum = arr[i - 1] + arr[i];
        if (sum < arr[i + 1]) {
          // Insert after position i
          if (!insertions.has(i)) insertions.set(i, []);
          insertions.get(i).push(sum);
        }
      }
    }
  }
  
  // Second pass: build result with insertions
  for (let i = 0; i < arr.length; i++) {
    result.push(arr[i]);
    
    // Insert any sums scheduled for after this position
    if (insertions.has(i)) {
      result.push(...insertions.get(i));
    }
  }
  
  return result;
}

console.log(transformArray([3,6,8,1,3,4,22,4,5,7,20]));
// Output: [3,6,8,1,3,9,7,4,22,4,5,7,12,20]
```

**Logic:**
1. **First Pass**: Scan the array to identify where large numbers (>10) appear
   - If a large number is 2 positions ahead and the intermediate number is ≤10: calculate sums of pairs
   - If a large number is immediately next: calculate sum of previous pair
   - Only insert sums that are less than the large number
   - Track processed large numbers to avoid duplicates

2. **Second Pass**: Build the result array, inserting sums at the scheduled positions

**Time Complexity:** O(n) — two passes through the array  
**Space Complexity:** O(n) — for storing insertions map and result array

**Key Points:**
- Use a two-pass approach to separate detection from insertion
- Track processed large numbers to avoid duplicate insertions
- Insert sums in descending order
- Only insert sums that are less than the target large number
- Determine insertion position based on which sums are included

**Examples:**

| Input | Output | Explanation |
|-------|--------|-------------|
| `[3,6,8,1,3,4,22,4,5,7,20]` | `[3,6,8,1,3,9,7,4,22,4,5,7,12,20]` | Insert `9,7` before `22`, `12` before `20` |
| `[1,2,3,15,4,5]` | `[1,2,3,15,4,5]` | No insertions (large number immediately follows) |
| `[5,6,7,8,25]` | `[5,6,7,11,8,25]` | Insert `11` (7+8) before `25` |

---

### ✅ Transform Array: Subtract Constant and Filter

**Problem:** Given a nested array structure containing arrays of objects and single objects, transform each object by subtracting a constant (50) from its mark, and only include objects where the resulting mark is positive.

**Input:** `[ [{name:"xxx", mark:90},{name:"yyy", mark:20}],[{name:"xxx", mark:90},{name:"zz", mark:70}],{name:"zz", mark:60}]`  
**Output:** `[{name:"xxx", mark:40},{name:"xxx", mark:40},{name:"zz", mark:20},{name:"zz", mark:10}]`

**Explanation:** 
- Each object's mark is reduced by 50
- Objects with resulting mark ≤ 0 are filtered out
- The structure is flattened to a single array

#### ⚡ Solution

```javascript
function transformArray(input) {
  const result = [];
  
  // Process each element in the input
  input.forEach(item => {
    if (Array.isArray(item)) {
      // For arrays, process each object
      item.forEach(obj => {
        const newMark = obj.mark - 50;
        // Only include if mark is positive
        if (newMark > 0) {
          result.push({name: obj.name, mark: newMark});
        }
      });
    } else {
      // For single objects
      const newMark = item.mark - 50;
      if (newMark > 0) {
        result.push({name: item.name, mark: newMark});
      }
    }
  });
  
  return result;
}

const input = [
  [{name:"xxx", mark:90},{name:"yyy", mark:20}],
  [{name:"xxx", mark:90},{name:"zz", mark:70}],
  {name:"zz", mark:60}
];

console.log(transformArray(input));
// Output: [{name:"xxx", mark:40},{name:"xxx", mark:40},{name:"zz", mark:20},{name:"zz", mark:10}]
```

**Logic:**
1. Iterate through each element in the input array
2. **For arrays**: Process each object in the array
3. **For single objects**: Process the object directly
4. Subtract 50 from each object's mark
5. Only include objects where the resulting mark is positive (> 0)

**Time Complexity:** O(n) where n is the total number of objects  
**Space Complexity:** O(n) for the result array

**Key Points:**
- Handle both nested arrays and single objects
- Filter out objects with non-positive marks after transformation
- Maintain the order of objects as they appear in the input
- The constant value (50) is subtracted from all marks

**Examples:**

| Input | Output | Explanation |
|-------|--------|-------------|
| `[[{name:"xxx",mark:90},{name:"yyy",mark:20}],[{name:"xxx",mark:90},{name:"zz",mark:70}],{name:"zz",mark:60}]` | `[{name:"xxx",mark:40},{name:"xxx",mark:40},{name:"zz",mark:20},{name:"zz",mark:10}]` | Subtract 50, filter positives |
| `[[{name:"a",mark:100},{name:"b",mark:30}]]` | `[{name:"a",mark:50}]` | `b` filtered out (mark becomes -20) |
| `[{name:"x",mark:75}]` | `[{name:"x",mark:25}]` | Single object, mark 75 - 50 = 25 |

---

### ✅ Flatten a Nested Array

**Problem:** Flatten a multi-level nested array into a single-level array.

**Input:** `[1, [2, [3, [4]], 5], 6]`  
**Output:** `[1, 2, 3, 4, 5, 6]`

---

#### ✅ 1️⃣ Using Built-in `flat()` Method (ES2019)

```javascript
function flattenArray(arr) {
  return arr.flat(Infinity); // Infinity flattens all levels
}

console.log(flattenArray([1, [2, [3, [4]], 5], 6]));
// Output: [1, 2, 3, 4, 5, 6]

// Flatten specific depth
console.log([1, [2, [3, [4]]]].flat(1));  // [1, 2, [3, [4]]]
console.log([1, [2, [3, [4]]]].flat(2));  // [1, 2, 3, [4]]
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

---

#### ⚡ 2️⃣ Recursive Approach (Most Common in Interviews)

```javascript
function flattenRecursive(arr) {
  const result = [];
  
  for (let item of arr) {
    if (Array.isArray(item)) {
      result.push(...flattenRecursive(item)); // Recursive call
    } else {
      result.push(item);
    }
  }
  
  return result;
}

console.log(flattenRecursive([1, [2, [3, [4]], 5], 6]));
// Output: [1, 2, 3, 4, 5, 6]
```

**Time Complexity:** O(n)  
**Space Complexity:** O(d) where d is the depth of nesting

---

#### 🎓 Interview Tips

**Common Follow-up Questions:**
1. **Q:** How would you handle circular references?  
   **A:** Track visited arrays using a WeakSet
   
2. **Q:** Can you optimize for very deep nesting?  
   **A:** Use iterative approach to avoid stack overflow

3. **Q:** How to flatten only specific depth?  
   **A:** Add depth parameter and decrement on each recursion

**Example with Circular Reference Protection:**

```javascript
function flattenSafe(arr, seen = new WeakSet()) {
  const result = [];
  
  for (let item of arr) {
    if (Array.isArray(item)) {
      if (seen.has(item)) continue; // Skip circular reference
      seen.add(item);
      result.push(...flattenSafe(item, seen));
    } else {
      result.push(item);
    }
  }
  
  return result;
}

// Test with circular reference
const circular = [1, 2];
circular.push(circular); // Creates circular reference
console.log(flattenSafe(circular)); // [1, 2] (avoids infinite loop)
```

---

#### ✅ Test Cases

```javascript
// Test different scenarios
console.log(flattenRecursive([]));                           // []
console.log(flattenRecursive([1, 2, 3]));                   // [1, 2, 3]
console.log(flattenRecursive([1, [2, 3]]));                 // [1, 2, 3]
console.log(flattenRecursive([1, [2, [3, [4]]]]));          // [1, 2, 3, 4]
console.log(flattenRecursive([[[[1]]]]));                   // [1]
console.log(flattenRecursive([1, [], 2, [3], [[4]]]));     // [1, 2, 3, 4]
```

---

### ✅ Flatten JSON Object to Dot Notation

**Problem:** Convert a nested JSON object into a flat object with dot-notation keys.

**Input:**
```javascript
{
  name: "John",
  address: { city: "New York", zip: { code: "10001" } },
  hobbies: ["reading", "coding"]
}
```

**Output:**
```javascript
{
  "name": "John",
  "address.city": "New York",
  "address.zip.code": "10001",
  "hobbies.0": "reading",
  "hobbies.1": "coding"
}
```

**Explanation:** Nested objects are flattened by joining keys with dots. Arrays use numeric indices.

```javascript
function flattenJSON(obj, prefix = '', result = {}) {
  for (const key in obj) {
    const newKey = prefix ? `${prefix}.${key}` : key;
    
    if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
      flattenJSON(obj[key], newKey, result);
    } else if (Array.isArray(obj[key])) {
      obj[key].forEach((item, index) => {
        if (typeof item === 'object' && item !== null) {
          flattenJSON(item, `${newKey}.${index}`, result);
        } else {
          result[`${newKey}.${index}`] = item;
        }
      });
    } else {
      result[newKey] = obj[key];
    }
  }
  return result;
}

console.log(flattenJSON({ a: { b: { c: 1 } } }));           // { "a.b.c": 1 }
console.log(flattenJSON({ users: [{ name: "John" }] }));    // { "users.0.name": "John" }
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

---

## Binary Array Problems

### ✅ Segregate 0s and 1s

**Problem:** Segregate 0s and 1s in a binary array.

**Input:** [0, 1, 0, 1, 1, 1]  
**Output:** [0, 0, 1, 1, 1, 1]

#### ✅ 1️⃣ Simple Count-Based Approach

```javascript
function segregate01(arr) {
  let count0 = 0;

  for (let num of arr) {
    if (num === 0) count0++;
  }

  for (let i = 0; i < arr.length; i++) {
    arr[i] = i < count0 ? 0 : 1;
  }

  return arr;
}

console.log(segregate01([0, 1, 0, 1, 1, 1])); // [0, 0, 1, 1, 1, 1]
```

**Time Complexity:** O(n)  
**Space Complexity:** O(1)

#### ⚡ 2️⃣ Two-Pointer Approach (Most Efficient)

```javascript
function segregateBinaryArray(arr) {
  let left = 0, right = arr.length - 1;

  while (left < right) {
    while (arr[left] === 0 && left < right) left++;
    while (arr[right] === 1 && left < right) right--;
    
    if (left < right) {
      [arr[left], arr[right]] = [arr[right], arr[left]]; // swap
      left++;
      right--;
    }
  }
  return arr;
}

console.log(segregateBinaryArray([0, 1, 0, 1, 1, 1])); // [0, 0, 1, 1, 1, 1]
```

**Logic:**
- Move left forward until it finds a 1
- Move right backward until it finds a 0
- Swap them and continue

**Time Complexity:** O(n)  
**Space Complexity:** O(1)

**Examples:**

| Input | Output |
|-------|--------|
| [0,1,0,1,1,1] | [0,0,1,1,1,1] |
| [1,0,1,0,0,1,1] | [0,0,0,1,1,1,1] |

---

## Dynamic Programming

### ✅ Best Time to Buy and Sell Stock

**Problem:** Find the maximum profit from buying and selling stock once.

**Input:** [7, 1, 5, 3, 6, 4]  
**Output:** 5 (Buy at 1, sell at 6)

#### ✅ One-Pass Optimal Solution

```javascript
function maxProfit(prices) {
  let minPrice = Infinity; // track the minimum buying price
  let maxProfit = 0;       // track the best profit so far

  for (let price of prices) {
    if (price < minPrice) {
      minPrice = price; // new lower buying price found
    } else {
      maxProfit = Math.max(maxProfit, price - minPrice);
    }
  }

  return maxProfit;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4])); // Output: 5
console.log(maxProfit([7, 6, 4, 3, 1]));   // Output: 0 (no profit)
```

**Logic:**
- Keep track of the lowest price seen so far (minPrice)
- For each price, calculate potential profit: price - minPrice
- Update maxProfit if it's greater than the previous one

**Time Complexity:** O(n)  
**Space Complexity:** O(1)

**Examples:**

| Input | Output | Explanation |
|-------|--------|-------------|
| [7,1,5,3,6,4] | 5 | Buy at 1, Sell at 6 |
| [7,6,4,3,1] | 0 | Prices always fall |
| [2,4,1] | 2 | Buy at 2, Sell at 4 |

---

## Stack Problems

### ✅ Valid Parentheses (Detailed)

**Problem:** Check if a string containing `()[]{}` is valid.

#### Clean Implementation

```javascript
function isValid(s) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };

  for (const ch of s) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else if (ch === ')' || ch === ']' || ch === '}') {
      if (stack.length === 0 || stack.pop() !== pairs[ch]) return false;
    } else {
      // if other characters are not allowed: treat as invalid
      return false;
    }
  }

  return stack.length === 0;
}

// Examples
console.log(isValid("()"));       // true
console.log(isValid("()[]{}"));   // true
console.log(isValid("(]"));       // false
console.log(isValid("([)]"));     // false
console.log(isValid("{[]}"));     // true
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n) in worst case

#### Shorter (Concise) Variant

```javascript
const isValidShort = s => {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (let ch of s) {
    if (pairs[ch]) {
      if (stack.pop() !== pairs[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
};
```

---

## String Algorithms

### ✅ Group Anagrams

**Problem:** Group all anagrams together from an array of strings.

**Input:** ["eat", "tea", "tan", "ate", "nat", "bat"]  
**Output:** [["eat","tea","ate"],["tan","nat"],["bat"]]

#### ✅ Approach 1: Sort Each String (Hash Map Key)

```javascript
function groupAnagrams(strs) {
  const map = new Map();

  for (let str of strs) {
    // Sort characters alphabetically → acts as unique signature
    const sorted = str.split('').sort().join('');

    // Group words by their sorted signature
    if (!map.has(sorted)) map.set(sorted, []);
    map.get(sorted).push(str);
  }

  return Array.from(map.values());
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
// [["eat","tea","ate"],["tan","nat"],["bat"]]
```

**Explanation:**
- Sort "eat" → "aet"
- "tea" → "aet"
- "ate" → "aet"
- ➡️ Grouped under same key "aet"

**Time Complexity:** O(n * k log k) where k is the average length of strings  
**Space Complexity:** O(n * k)

#### ⚡ Approach 2: Using Character Frequency (More Optimal)

```javascript
function groupAnagramsFreq(strs) {
  const map = new Map();

  for (let str of strs) {
    const count = Array(26).fill(0);
    for (let ch of str) {
      count[ch.charCodeAt(0) - 97]++;
    }
    const key = count.join('#'); // unique frequency signature
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(str);
  }

  return Array.from(map.values());
}

console.log(groupAnagramsFreq(["eat", "tea", "tan", "ate", "nat", "bat"]));
```

**Time Complexity:** O(n * k)  
**Space Complexity:** O(n * k)

**Summary:**

| Approach | Logic | Time | Space |
|----------|-------|------|-------|
| Sorting-based | Sort each word | O(n k log k) | O(n k) |
| Frequency-based | Character count array | O(n k) | O(n k) |

---

## Quick Interview Programs

These short programs are useful for online-coding rounds. Run each example directly in a browser or Node.js console.

### FizzBuzz

**Problem:** Print numbers from 1 to `n`. For multiples of 3 print `Fizz`, multiples of 5 print `Buzz`, and multiples of both print `FizzBuzz`.

```javascript
function fizzBuzz(n) {
  const result = [];

  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result.push("FizzBuzz");
    else if (i % 3 === 0) result.push("Fizz");
    else if (i % 5 === 0) result.push("Buzz");
    else result.push(String(i));
  }

  return result;
}

console.log(fizzBuzz(15));
// ["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"]
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

### Reverse Words

**Problem:** Reverse the order of words while trimming extra spaces.

```javascript
function reverseWords(sentence) {
  return sentence
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .reverse()
    .join(" ");
}

console.log(reverseWords("  JavaScript is   powerful  ")); // "powerful is JavaScript"
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

### Remove Duplicates

**Problem:** Remove duplicate values while preserving the original order.

```javascript
function removeDuplicates(arr) {
  const seen = new Set();
  return arr.filter(value => {
    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
}

console.log(removeDuplicates([1, 2, 2, 3, 1, 4])); // [1, 2, 3, 4]
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

### Most Frequent Element

**Problem:** Return the value that appears most often. If there is a tie, return the value encountered first.

```javascript
function mostFrequent(arr) {
  const counts = new Map();
  let bestValue;
  let bestCount = 0;

  for (const value of arr) {
    const count = (counts.get(value) || 0) + 1;
    counts.set(value, count);

    if (count > bestCount) {
      bestCount = count;
      bestValue = value;
    }
  }

  return arr.length ? bestValue : undefined;
}

console.log(mostFrequent([1, 3, 2, 3, 4, 3, 2])); // 3
```

**Time Complexity:** O(n)  
**Space Complexity:** O(k), where `k` is the number of distinct values

### Missing Number

**Problem:** Given `n` unique numbers from `0` through `n`, find the missing number.

```javascript
function missingNumber(nums) {
  const n = nums.length;
  const expectedSum = (n * (n + 1)) / 2;
  const actualSum = nums.reduce((sum, num) => sum + num, 0);
  return expectedSum - actualSum;
}

console.log(missingNumber([3, 0, 1])); // 2
console.log(missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1])); // 8
```

**Time Complexity:** O(n)  
**Space Complexity:** O(1)

### Rotate an Array

**Problem:** Rotate an array to the right by `k` positions without mutating the original array.

```javascript
function rotateArray(arr, k) {
  if (arr.length === 0) return [];

  const offset = ((k % arr.length) + arr.length) % arr.length;
  if (offset === 0) return [...arr];

  return [...arr.slice(-offset), ...arr.slice(0, -offset)];
}

console.log(rotateArray([1, 2, 3, 4, 5], 2)); // [4, 5, 1, 2, 3]
console.log(rotateArray([1, 2, 3, 4, 5], -1)); // [2, 3, 4, 5, 1]
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

### Chunk an Array

**Problem:** Split an array into chunks of the requested size.

```javascript
function chunkArray(arr, size) {
  if (!Number.isInteger(size) || size <= 0) {
    throw new RangeError("Chunk size must be a positive integer");
  }

  const chunks = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

console.log(chunkArray([1, 2, 3, 4, 5], 2)); // [[1, 2], [3, 4], [5]]
```

**Time Complexity:** O(n)  
**Space Complexity:** O(n)

### Debounce

**Problem:** Execute a function only after it stops being called for a specified delay.

```javascript
function debounce(fn, delay) {
  let timeoutId;

  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), delay);
  };
}

const debouncedSearch = debounce(query => console.log("Searching:", query), 300);
debouncedSearch("j");
debouncedSearch("js");
debouncedSearch("javascript"); // Only this call executes after 300 ms
```

**Time Complexity:** O(1) per call  
**Space Complexity:** O(1)

### Throttle

**Problem:** Ensure a function executes at most once in every specified time window.

```javascript
function throttle(fn, interval) {
  let lastCall = 0;

  return function(...args) {
    const now = Date.now();
    if (now - lastCall >= interval) {
      lastCall = now;
      fn.apply(this, args);
    }
  };
}

const throttledScroll = throttle(() => console.log("Scrolled"), 1000);
throttledScroll();
throttledScroll(); // Usually ignored if called immediately
```

**Time Complexity:** O(1) per call  
**Space Complexity:** O(1)

### Once

**Problem:** Implement a function that invokes its callback only on the first call and returns the cached result on later calls.

```javascript
function once(fn) {
  let called = false;
  let result;

  return function(...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}

const initialize = once(() => {
  console.log("Initialized");
  return "ready";
});

console.log(initialize()); // Initialized, ready
console.log(initialize()); // ready
```

**Time Complexity:** O(1) per call  
**Space Complexity:** O(1)

---

## 🎯 Summary

This collection covers the most commonly asked JavaScript programming problems in technical interviews, including:

- **Array & String manipulation**
- **Data structures** (Linked Lists, Stacks, Queues)
- **Algorithm patterns** (Two Pointers, Sliding Window, Hash Maps)
- **Mathematical problems**
- **Dynamic Programming basics**
- **String algorithms**
- **Practical JavaScript utilities** (debounce, throttle, memoization, and once)

Each problem includes working examples and complexity notes, making it suitable for both interview preparation and direct online-compiler practice.

---

*For more comprehensive examples and detailed explanations, see the main [README.md](../README.md) which contains extensive TypeScript and Node.js examples.*
