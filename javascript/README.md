# JavaScript Interview Questions and Answers

A comprehensive collection of JavaScript interview questions covering basic to advanced concepts for frontend and full-stack development interviews.

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What is JavaScript?](#1-what-is-javascript)
  - [2. What are the different data types in JavaScript?](#2-what-are-the-different-data-types-in-javascript)
  - [3. What is the difference between `var`, `let`, and `const`?](#3-what-is-the-difference-between-var-let-and-const)
  - [4. What is hoisting in JavaScript?](#4-what-is-hoisting-in-javascript)
  - [5. What is the difference between `==` and `===`?](#5-what-is-the-difference-between--and-)
  - [6. What are functions in JavaScript?](#6-what-are-functions-in-javascript)
  - [7. What are arrays and how do you manipulate them?](#7-what-are-arrays-and-how-do-you-manipulate-them)
  - [8. What are objects in JavaScript?](#8-what-are-objects-in-javascript)
  - [9. What is the `this` keyword in JavaScript?](#9-what-is-the-this-keyword-in-javascript)
  - [10. What are closures in JavaScript?](#10-what-are-closures-in-javascript)
- [Intermediate Level](#intermediate-level)
  - [11. What is Callback Hell?](#11-what-is-callback-hell)
  - [12. What are promises and async/await in JavaScript?](#12-what-are-promises-and-asyncawait-in-javascript)
  - [13. Explain immutability and why it matters](#13-explain-immutability-and-why-it-matters)
  - [14. What are handled and unhandled exceptions in promises?](#14-what-are-handled-and-unhandled-exceptions-in-promises)
  - [15. What is event bubbling and how do you stop it?](#15-what-is-event-bubbling-and-how-do-you-stop-it)
  - [16. What is debouncing and throttling?](#16-what-is-debouncing-and-throttling)
  - [17. What is prototypal inheritance in JavaScript?](#17-what-is-prototypal-inheritance-in-javascript)
  - [18. What is the difference between synchronous and asynchronous JavaScript?](#18-what-is-the-difference-between-synchronous-and-asynchronous-javascript)
  - [19. What are higher-order functions?](#19-what-are-higher-order-functions)
  - [20. What is destructuring in JavaScript?](#20-what-is-destructuring-in-javascript)
  - [21. What are template literals?](#21-what-are-template-literals)
  - [22. What are classes in JavaScript?](#22-what-are-classes-in-javascript)
  - [23. What are modules in JavaScript?](#23-what-are-modules-in-javascript)
  - [24. What is the event loop in JavaScript?](#24-what-is-the-event-loop-in-javascript)
  - [25. What are generators in JavaScript?](#25-what-are-generators-in-javascript)
  - [26. What is the difference between `call`, `apply`, and `bind`?](#26-what-is-the-difference-between-call-apply-and-bind)
- [Advanced Level](#advanced-level)
  - [27. What are proxies in JavaScript?](#27-what-are-proxies-in-javascript)
  - [28. What are symbols in JavaScript?](#28-what-are-symbols-in-javascript)
  - [29. What are WeakMap and WeakSet?](#29-what-are-weakmap-and-weakset)
  - [30. What is the difference between shallow and deep copying?](#30-what-is-the-difference-between-shallow-and-deep-copying)
  - [31. What are decorators in JavaScript, and are they standard?](#31-what-are-decorators-in-javascript-and-are-they-standard)
  - [32. What are Web Workers in JavaScript?](#32-what-are-web-workers-in-javascript)
  - [33. What are async iterators and async generators?](#33-what-are-async-iterators-and-async-generators)
  - [34. What is the difference between `Object.create()` and `new` operator?](#34-what-is-the-difference-between-objectcreate-and-new-operator)
  - [35. What are tagged template literals?](#35-what-are-tagged-template-literals)
  - [36. What are JavaScript engines and how do they work?](#36-what-are-javascript-engines-and-how-do-they-work)
  - [37. What are cookies and how do you work with them in JavaScript?](#37-what-are-cookies-and-how-do-you-work-with-them-in-javascript)
  - [38. What is Web Storage (localStorage and sessionStorage)?](#38-what-is-web-storage-localstorage-and-sessionstorage)
  - [39. How do you prevent SQL Injection and XSS attacks in web applications?](#39-how-do-you-prevent-sql-injection-and-xss-attacks-in-web-applications)
  - [40. What are Polyfills and how do you implement them?](#40-what-are-polyfills-and-how-do-you-implement-them)
  - [41. Explain how async generators differ from regular ones](#41-explain-how-async-generators-differ-from-regular-ones)
- [Additional Core Questions](#additional-core-questions)
  - [42. What is scope, lexical scope and the scope chain?](#42-what-is-scope-lexical-scope-and-the-scope-chain)
  - [43. What are truthy and falsy values, and how does type coercion work?](#43-what-are-truthy-and-falsy-values-and-how-does-type-coercion-work)
  - [44. What is the difference between `null` and `undefined`?](#44-what-is-the-difference-between-null-and-undefined)
  - [45. What is an IIFE and why was it used?](#45-what-is-an-iife-and-why-was-it-used)
  - [46. What are currying, partial application and memoization?](#46-what-are-currying-partial-application-and-memoization)
  - [47. What is the difference between `for...in`, `for...of` and `forEach`?](#47-what-is-the-difference-between-forin-forof-and-foreach)
  - [48. What is strict mode?](#48-what-is-strict-mode)
  - [49. How do you create custom errors and handle errors properly?](#49-how-do-you-create-custom-errors-and-handle-errors-properly)
  - [50. What is the `new` keyword doing?](#50-what-is-the-new-keyword-doing)
  - [51. What are the JSON pitfalls interviewers ask about?](#51-what-are-the-json-pitfalls-interviewers-ask-about)
  - [52. What is the difference between `Object.freeze`, `Object.seal` and `Object.preventExtensions`?](#52-what-is-the-difference-between-objectfreeze-objectseal-and-objectpreventextensions)
- [Modern JavaScript Features](#modern-javascript-features)
  - [53. What do optional chaining and nullish coalescing do?](#53-what-do-optional-chaining-and-nullish-coalescing-do)
  - [54. When should you use `Map` and `Set` instead of objects and arrays?](#54-when-should-you-use-map-and-set-instead-of-objects-and-arrays)
  - [55. What do `Object.groupBy()` and `Map.groupBy()` do?](#55-what-do-objectgroupby-and-mapgroupby-do)
  - [56. What set operations are available on `Set`?](#56-what-set-operations-are-available-on-set)
  - [57. What do `Promise.try()` and `Promise.withResolvers()` solve?](#57-what-do-promisetry-and-promisewithresolvers-solve)
  - [58. What are iterator helpers, and when would you use `Array.fromAsync()`?](#58-what-are-iterator-helpers-and-when-would-you-use-arrayfromasync)
  - [59. Why use `RegExp.escape()`?](#59-why-use-regexpescape)
  - [60. What is the Temporal API, and how does it differ from `Date`?](#60-what-is-the-temporal-api-and-how-does-it-differ-from-date)
  - [61. What are `using` and `await using` declarations?](#61-what-are-using-and-await-using-declarations)
  - [62. What useful features were added in ES2022 to ES2025?](#62-what-useful-features-were-added-in-es2022-to-es2025)
  - [63. What is the difference between `Map` and a plain object, and `WeakMap` and `Map`?](#63-what-is-the-difference-between-map-and-a-plain-object-and-weakmap-and-map)

---

## Basic Level

### 1. What is JavaScript?

JavaScript is a high-level, interpreted programming language that is primarily used for creating interactive web pages. It's a multi-paradigm language supporting object-oriented, imperative, and functional programming styles. JavaScript can run on both the client-side (browser) and server-side (Node.js).

### 2. What are the different data types in JavaScript?

JavaScript has two main categories of data types:

**Primitive Types**:
- `number` - Integer and floating-point numbers
- `string` - Text data
- `boolean` - true or false
- `undefined` - Variable declared but not assigned
- `null` - Intentional absence of value
- `symbol` - Unique identifier (ES6)
- `bigint` - Large integers (ES2020)

**Reference Types** (all are objects):
- `object` - Collections of key-value pairs
- `array` - Ordered lists (an array is an object)
- `function` - Callable objects
- Also `Date`, `Map`, `Set`, `RegExp`, `Error`, `Promise` and others

Primitives are immutable and compared by value. Objects are compared by reference (`{} === {}` is `false`), and variables hold a reference to the object.

```javascript
// Primitive types
let num = 42;
let str = "Hello";
let bool = true;
let undef = undefined;
let nul = null;
let sym = Symbol('id');
let big = 123n;

// Reference types
let obj = { name: "John" };
let arr = [1, 2, 3];
let func = function() { return "Hello"; };

// typeof results
typeof 42;          // "number"
typeof "hi";        // "string"
typeof undefined;   // "undefined"
typeof null;        // "object"  (a historical bug that cannot be fixed)
typeof [];          // "object"  (use Array.isArray(arr))
typeof function(){} // "function"
typeof Symbol();    // "symbol"
typeof 10n;         // "bigint"

// Number quirks
0.1 + 0.2 === 0.3;           // false (binary floating point). Compare with a tolerance or use integers (cents)
Number.MAX_SAFE_INTEGER;     // 9007199254740991. Use BigInt beyond this
NaN === NaN;                 // false. Use Number.isNaN(x) or Object.is(x, NaN)
```

### 3. What is the difference between `var`, `let`, and `const`?

**var**:
- Function-scoped or globally-scoped
- Can be redeclared
- Can be reassigned
- Hoisted with undefined value

**let**:
- Block-scoped
- Cannot be redeclared in same scope
- Can be reassigned
- Hoisted but not initialized (Temporal Dead Zone)

**const**:
- Block-scoped
- Cannot be redeclared
- Cannot be reassigned
- Must be initialized during declaration

```javascript
// var example
function varExample() {
    console.log(x); // undefined (hoisted)
    var x = 5;
    var x = 10; // Can redeclare
    x = 15; // Can reassign
}

// let example
function letExample() {
    // console.log(y); // ReferenceError (Temporal Dead Zone)
    let y = 5;
    // let y = 10; // SyntaxError: Cannot redeclare
    y = 15; // Can reassign
}

// const example
function constExample() {
    // console.log(z); // ReferenceError (Temporal Dead Zone)
    const z = 5;
    // const z = 10; // SyntaxError: Cannot redeclare
    // z = 15; // TypeError: Cannot reassign
}
```

### 4. What is hoisting in JavaScript?

Hoisting is the behavior where declarations are processed before code runs, so a name can be used earlier in its scope than where it is written. Nothing physically moves. The engine registers declarations while creating the scope, before executing it.

| Declaration | Hoisted? | Value before its line runs |
|-------------|----------|----------------------------|
| `var` | Yes, function-scoped | `undefined` |
| `let` / `const` | Yes, but in the Temporal Dead Zone | Access throws `ReferenceError` |
| Function declaration | Yes, with its body | Fully callable |
| Function expression / arrow (`const f = () => {}`) | Only the variable binding | Calling it early throws (`TypeError` for `var`, `ReferenceError` for `let/const`) |
| `class` | Yes, but in the TDZ | Access throws `ReferenceError` |

```javascript
// Variable hoisting
console.log(x); // undefined (not ReferenceError)
var x = 5;

// Function hoisting
sayHello(); // "Hello!" (works because function is hoisted)

function sayHello() {
    console.log("Hello!");
}

// let/const hoisting (Temporal Dead Zone)
console.log(y); // ReferenceError
let y = 10;
```

### 5. What is the difference between `==` and `===`?

**`==` (Loose Equality)**:
- Performs type coercion
- Converts operands to same type before comparison
- Can lead to unexpected results

**`===` (Strict Equality)**:
- No type coercion
- Compares both value and type
- More predictable and recommended

```javascript
// Loose equality examples
console.log(5 == "5");    // true (string "5" converted to number)
console.log(true == 1);   // true (boolean true converted to 1)
console.log(null == undefined); // true
console.log(0 == false);  // true

// Strict equality examples
console.log(5 === "5");   // false (different types)
console.log(true === 1);  // false (different types)
console.log(null === undefined); // false
console.log(0 === false); // false
```

**Edge cases:**

```javascript
NaN === NaN;             // false
Object.is(NaN, NaN);     // true
Object.is(0, -0);        // false (=== says true)
[] == false;             // true  (coercion surprises are why === is preferred)
null == 0;               // false
null >= 0;               // true
```

`Object.is()` uses "same-value" equality: it treats `NaN` as equal to itself and distinguishes `+0` from `-0`. The one accepted use of `==` is `value == null`, which matches both `null` and `undefined`.

### 6. What are functions in JavaScript?

Functions are reusable blocks of code that can be called to perform specific tasks.

```javascript
// Function declaration
function greet(name) {
    return `Hello, ${name}!`;
}

// Function expression
const greet2 = function(name) {
    return `Hello, ${name}!`;
};

// Arrow function (ES6)
const greet3 = (name) => {
    return `Hello, ${name}!`;
};

// Arrow function (shorthand)
const greet4 = name => `Hello, ${name}!`;

// Function with default parameters
function greet5(name = "World") {
    return `Hello, ${name}!`;
}

// Function with rest parameters
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
```

### 7. What are arrays and how do you manipulate them?

Arrays are ordered collections of data that can hold multiple values.

```javascript
// Creating arrays
let fruits = ["apple", "banana", "orange"];
let numbers = new Array(1, 2, 3, 4, 5);

// Array methods
fruits.push("grape");        // Add to end
fruits.pop();               // Remove from end
fruits.unshift("kiwi");     // Add to beginning
fruits.shift();             // Remove from beginning

// Array iteration
fruits.forEach(fruit => console.log(fruit));

// Array transformation
const upperFruits = fruits.map(fruit => fruit.toUpperCase());
const longFruits = fruits.filter(fruit => fruit.length > 5);

// Array searching
const found = fruits.find(fruit => fruit.startsWith("a"));
const index = fruits.indexOf("banana");

// Array reduction
const total = numbers.reduce((sum, num) => sum + num, 0);
```

**Mutating vs non-mutating methods:**

| Mutate the original array | Return a new array / value |
|---------------------------|----------------------------|
| `push`, `pop`, `shift`, `unshift`, `splice`, `sort`, `reverse`, `fill` | `map`, `filter`, `slice`, `concat`, `flat`, `flatMap`, spread `[...arr]` |
| | ES2023: `toSorted()`, `toReversed()`, `toSpliced()`, `with(index, value)` |

```javascript
const nums = [3, 1, 2];
const sorted = nums.toSorted((a, b) => a - b); // [1, 2, 3], nums is unchanged
nums.at(-1);          // 2 (last element)
nums.findLast(n => n > 1);  // 2

// Pitfall: the default sort() converts values to strings
[10, 9, 1].sort();             // [1, 10, 9]
[10, 9, 1].sort((a, b) => a - b); // [1, 9, 10]
```

**`forEach` vs `map` vs `filter` vs `reduce`:** `forEach` returns nothing and is used for side effects. `map` returns a new array of the same length. `filter` returns the elements that pass a test. `reduce` folds the array into one value. `forEach` cannot be stopped with `break`, and `await` inside a `forEach` callback does not pause the loop. Use `for...of` for that.

### 8. What are objects in JavaScript?

Objects are collections of key-value pairs where keys are strings (or symbols) and values can be any data type.

```javascript
// Object creation
const person = {
    name: "John",
    age: 30,
    city: "New York",
    greet: function() {
        return `Hello, I'm ${this.name}`;
    }
};

// Accessing properties
console.log(person.name);        // Dot notation
console.log(person["age"]);      // Bracket notation

// Adding properties
person.email = "john@example.com";
person["phone"] = "123-456-7890";

// Object methods
const keys = Object.keys(person);
const values = Object.values(person);
const entries = Object.entries(person);

// Object destructuring
const { name, age, city } = person;

// Object spread
const updatedPerson = { ...person, age: 31 };
```

### 9. What is the `this` keyword in JavaScript?

The value of `this` is decided by **how a function is called**, not where it is defined (except for arrow functions, which take `this` from their surrounding scope).

| How the function is called | Value of `this` |
|----------------------------|-----------------|
| `new Foo()` | The newly created object |
| `fn.call(obj)`, `fn.apply(obj)`, `fn.bind(obj)()` | `obj` |
| `obj.method()` | `obj` |
| Plain call `fn()` | `undefined` in strict mode and ES modules, `globalThis` in sloppy mode |
| Arrow function | `this` of the enclosing scope (cannot be changed with `call`/`bind`) |
| DOM event handler (regular function) | The element (`event.currentTarget`) |

```javascript
// Losing `this`: extracting a method from its object
const user = { name: 'Ann', hi() { return this?.name; } };
const hi = user.hi;
hi();            // undefined, because the call has no object before the dot
setTimeout(user.hi, 0); // same problem. Fix with an arrow wrapper or user.hi.bind(user)
```

```javascript
// Global context
console.log(this); // Window object (in a classic browser script); undefined in an ES module

// Object method
const obj = {
    name: "John",
    greet: function() {
        return `Hello, I'm ${this.name}`;
    }
};

// Constructor function
function Person(name) {
    this.name = name;
    this.greet = function() {
        return `Hello, I'm ${this.name}`;
    };
}

const person1 = new Person("Alice");

// Arrow functions (lexical this)
const obj2 = {
    name: "Bob",
    greet: () => {
        // ❌ WRONG: Arrow function doesn't bind its own 'this'
        // 'this' refers to global/window object, NOT obj2
        return `Hello, I'm ${this.name}`; // undefined or global name
    },
    greet2: function() {
        // ✅ CORRECT: Regular function binds 'this' to obj2
        const inner = () => {
            // Arrow function inherits 'this' from greet2
            return `Hello, I'm ${this.name}`; // this.name = "Bob"
        };
        return inner();
    }
};

console.log(obj2.greet());  // "Hello, I'm undefined" (or global name)
console.log(obj2.greet2()); // "Hello, I'm Bob"
```

### 10. What are closures in JavaScript?

A closure is a function that has access to variables in its outer (enclosing) scope even after the outer function has returned.

```javascript
// Basic closure
function outerFunction(x) {
    return function innerFunction(y) {
        return x + y; // x is "closed over"
    };
}

const add5 = outerFunction(5);
console.log(add5(3)); // 8

// Practical closure example
function createCounter() {
    let count = 0;
    return {
        increment: () => ++count,
        decrement: () => --count,
        getCount: () => count
    };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.getCount());  // 2
```

**Classic interview question: closures in loops**

```javascript
for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 0);
}
// Prints 3, 3, 3: `var` is function-scoped, so all callbacks share one `i`

for (let i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 0);
}
// Prints 0, 1, 2: `let` creates a new binding for every iteration
```

**Uses:** data privacy (module pattern), function factories, memoization, partial application, event handlers that remember state. **Cost:** a closure keeps the variables it references alive, so a long-lived closure over a large object can cause a memory leak.

---

## Intermediate Level

### 11. What is Callback Hell?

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

### 12. What are promises and async/await in JavaScript?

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

**6. Cancelling and timing out requests with `AbortController`**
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

**7. Order of execution (microtasks)**
`.then()` callbacks and code after `await` run as microtasks. They run after the current synchronous code and before the next timer (see the event loop question).

**Key Takeaways:**
- **Promises** - Handle async operations with `.then()/.catch()`
- **Async/Await** - Syntactic sugar making promises easier to read
- **Use `Promise.all()`** for parallel operations
- **Use `try-catch`** with async/await for error handling

### 13. Explain immutability and why it matters

**Immutability** means that data cannot be changed after it's created. Instead of modifying existing data, you create new data structures with the desired changes.

**Why Immutability Matters:**

1. **Predictability**: Data doesn't change unexpectedly
2. **Debugging**: Easier to track changes and find bugs
3. **Performance**: Enables shallow equality checks
4. **React/Framework Compatibility**: Required for proper re-rendering
5. **Thread Safety**: Prevents race conditions in concurrent code

**Mutable vs Immutable Examples:**

```javascript
// ❌ MUTABLE - Changes original array
const numbers = [1, 2, 3];
numbers.push(4);  // Original array is modified
console.log(numbers); // [1, 2, 3, 4]

// ✅ IMMUTABLE - Creates new array
const numbers = [1, 2, 3];
const newNumbers = [...numbers, 4];  // New array created
console.log(numbers);    // [1, 2, 3] (unchanged)
console.log(newNumbers); // [1, 2, 3, 4]

// ❌ MUTABLE - Changes original object
const user = { name: 'John', age: 30 };
user.age = 31;  // Original object is modified
console.log(user); // { name: 'John', age: 31 }

// ✅ IMMUTABLE - Creates new object
const user = { name: 'John', age: 30 };
const updatedUser = { ...user, age: 31 };  // New object created
console.log(user);        // { name: 'John', age: 30 } (unchanged)
console.log(updatedUser); // { name: 'John', age: 31 }
```

**Immutable Array Operations:**

```javascript
const original = [1, 2, 3];

// Adding element
const withFour = [...original, 4];              // [1, 2, 3, 4]
const withZero = [0, ...original];              // [0, 1, 2, 3]

// Removing element
const withoutTwo = original.filter(n => n !== 2); // [1, 3]

// Updating element
const updated = original.map(n => n === 2 ? 20 : n); // [1, 20, 3]

// Original array remains unchanged
console.log(original); // [1, 2, 3]
```

**Immutable Object Operations:**

```javascript
const original = { name: 'John', age: 30, city: 'NYC' };

// Adding property
const withEmail = { ...original, email: 'john@example.com' };

// Updating property
const older = { ...original, age: 31 };

// Removing property
const { city, ...withoutCity } = original;

// Nested object update
const user = {
  name: 'John',
  address: { city: 'NYC', country: 'USA' }
};

// Deep update
const updatedUser = {
  ...user,
  address: {
    ...user.address,
    city: 'LA'
  }
};
```

**Why It Matters in React:**

```javascript
// ❌ MUTABLE - React won't detect changes
function TodoList() {
  const [todos, setTodos] = useState([{ id: 1, text: 'Task 1' }]);
  
  const addTodo = (text) => {
    todos.push({ id: 2, text });  // Mutating original array
    setTodos(todos);  // React won't re-render (same reference)
  };
}

// ✅ IMMUTABLE - React detects changes
function TodoList() {
  const [todos, setTodos] = useState([{ id: 1, text: 'Task 1' }]);
  
  const addTodo = (text) => {
    setTodos([...todos, { id: 2, text }]);  // New array reference
    // React detects change and re-renders
  };
}
```

**Performance Benefits:**

```javascript
// Shallow equality check (fast)
function areEqual(arr1, arr2) {
  return arr1 === arr2;  // Only checks reference, not contents
}

const arr1 = [1, 2, 3];
const arr2 = [1, 2, 3];

console.log(areEqual(arr1, arr2)); // false (different references)

// With immutability, same data = same reference
const original = [1, 2, 3];
const copy = original;  // Same reference

console.log(areEqual(original, copy)); // true (same reference)
```

**Best Practices:**

```javascript
// ✅ DO: Use spread operator
const newArray = [...oldArray, newItem];
const newObject = { ...oldObject, newProp: value };

// ✅ DO: Use map/filter/reduce
const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);

// ✅ DO: Use Object.assign for multiple updates
const updated = Object.assign({}, original, { prop1: 1, prop2: 2 });

// ❌ DON'T: Mutate original data
original.push(item);        // Bad
original.property = value;  // Bad
delete original.property;   // Bad

// ❌ DON'T: Use mutable methods
original.sort();            // Mutates original
original.reverse();         // Mutates original
original.splice(0, 1);      // Mutates original

// ✅ DO: Use the non-mutating versions (ES2023)
const sorted = original.toSorted();
const reversed = original.toReversed();
const withoutFirst = original.toSpliced(0, 1);
const replaced = original.with(1, 99);   // copy with index 1 replaced
```

**`const` vs `Object.freeze` vs deep freeze:**

```javascript
const user = { name: 'John', address: { city: 'NYC' } };
user.name = 'Jane';          // allowed: const prevents reassignment of the variable, not mutation of the object

Object.freeze(user);
user.name = 'Bob';           // silently ignored (TypeError in strict mode)
user.address.city = 'LA';    // still allowed. freeze is shallow
```

Spread and `Object.assign` copy only one level, so nested objects are still shared. Use `structuredClone()` for a full copy, or update each nested level, or use Immer.

**Deep Immutability with Libraries:**

```javascript
// Using Immer (popular library)
import { produce } from 'immer';

const state = { todos: [{ id: 1, text: 'Task' }] };

const newState = produce(state, draft => {
  draft.todos.push({ id: 2, text: 'New Task' });
  draft.todos[0].text = 'Updated Task';
  // Can write "mutating" code, but it's actually immutable
});

// Original state unchanged, newState has changes
```

**Key Takeaways:**
- **Immutability** = Data doesn't change, new data is created
- **Benefits**: Predictability, easier debugging, better performance
- **React**: Requires immutability for proper re-rendering
- **Methods**: Spread operator, map/filter/reduce, Object.assign
- **Avoid**: push, pop, sort, reverse, direct property assignment
- **Libraries**: Immer, Immutable.js for complex immutable updates

### 14. What are handled and unhandled exceptions in promises?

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
```javascript
async function fetchWithRetry(url, retries = 3) {
    for (let i = 1; i <= retries; i++) {
        try {
            return await fetch(url).then(r => r.json());
        } catch (error) {
            if (i === retries) throw error;
            await new Promise(r => setTimeout(r, 1000 * i));
        }
    }
}
```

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

### 15. What is event bubbling and how do you stop it?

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

### 16. What is debouncing and throttling?

Both are techniques to control how often a function executes, especially for performance optimization with events like scrolling, resizing, or typing.

---

#### Debouncing

**Definition:** Delays function execution until after a specified time has passed since the last event.

**When to use:** Search input, form validation, window resize

**How it works:**
- Wait for user to stop typing/acting
- Execute function only after delay period
- Each new event resets the timer

```javascript
function debounce(func, delay) {
  let timeoutId;
  
  return function(...args) {
    clearTimeout(timeoutId); // Clear previous timer
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

// Usage: Search input
const searchInput = document.getElementById('search');
const search = debounce((query) => {
  console.log('Searching for:', query);
  // Make API call
}, 500);

searchInput.addEventListener('input', (e) => search(e.target.value));

// User types "hello" → Only 1 API call after 500ms of inactivity
```

---

#### Throttling

**Definition:** Limits function execution to once per specified time period.

**When to use:** Scroll events, button clicks, window resize

**How it works:**
- Execute immediately on first call
- Ignore subsequent calls until time period passes
- Execute at regular intervals during continuous events

```javascript
function throttle(func, limit) {
  let inThrottle;
  
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Usage: Scroll event
const handleScroll = throttle(() => {
  console.log('Scrolled at:', Date.now());
  // Update scroll position, load more content
}, 1000);

window.addEventListener('scroll', handleScroll);

// Executes maximum once per second while scrolling
```

---

#### Comparison

**Visual Representation:**

```
User Actions:  ||||||||||||||||||||
               ↓

Debouncing:    ------------------- X  (waits until end)
               
Throttling:    X-----X-----X-----X    (regular intervals)
```

| Feature | Debouncing | Throttling |
|---------|-----------|------------|
| **Execution** | After delay ends | At regular intervals |
| **Best for** | Search, form validation | Scroll, resize, button clicks |
| **Guarantees** | Last call executes | Consistent execution rate |
| **Example** | Wait 500ms after typing stops | Execute once per second while scrolling |

---

#### Real-World Examples

**Debouncing - Search Autocomplete**
```javascript
const searchAPI = debounce((query) => {
  fetch(`/api/search?q=${query}`)
    .then(res => res.json())
    .then(results => displayResults(results));
}, 300);

// User types: "j" "a" "v" "a"
// API called only once after 300ms of no typing
```

**Throttling - Infinite Scroll**
```javascript
const loadMore = throttle(() => {
  const scrollPosition = window.scrollY + window.innerHeight;
  const threshold = document.body.offsetHeight - 500;
  
  if (scrollPosition > threshold) {
    fetchMoreItems();
  }
}, 500);

window.addEventListener('scroll', loadMore);

// Checks scroll position maximum once every 500ms
```

---

#### When to Use Which?

**Use Debouncing when:**
- ✅ You want to wait for user to finish an action
- ✅ Only the final result matters
- ✅ Examples: Search input, form validation, auto-save

**Use Throttling when:**
- ✅ You want regular updates during continuous action
- ✅ Intermediate results matter
- ✅ Examples: Scroll position tracking, mouse movement, resize events

---

#### Advanced: Leading vs Trailing

```javascript
// Trailing debounce (default) - executes after delay
function debounceTrailing(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}

// Leading debounce - executes immediately, then waits
function debounceLeading(func, delay) {
  let timeoutId;
  return function(...args) {
    const callNow = !timeoutId;
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => timeoutId = null, delay);
    if (callNow) func.apply(this, args);
  };
}
```

**Key Takeaways:**
- **Debouncing** = Wait until action stops
- **Throttling** = Limit execution rate
- Both improve performance by reducing function calls
- Choose based on whether you need final result or continuous updates

### 17. What is prototypal inheritance in JavaScript?

**Prototypal Inheritance** is JavaScript's way of allowing objects to inherit properties and methods from other objects through the prototype chain.

**Key Concept:** Every object has a hidden `[[Prototype]]` property that links to another object.

---

#### The Prototype Chain

```javascript
const animal = {
  eats: true,
  walk() {
    console.log('Animal walks');
  }
};

const rabbit = {
  jumps: true
};

// Set animal as prototype of rabbit
Object.setPrototypeOf(rabbit, animal); // `rabbit.__proto__ = animal` also works but is legacy. Prefer Object.create() at creation time

console.log(rabbit.eats);  // true (inherited from animal)
console.log(rabbit.jumps); // true (own property)
rabbit.walk();             // "Animal walks" (inherited method)
```

**Prototype Chain Lookup:**
```
rabbit.eats → rabbit object (not found)
           → animal object (found: true)
           → Object.prototype (if not found)
           → null (end of chain)
```

---

#### Constructor Functions and Prototypes

```javascript
// Constructor function
function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Add method to prototype (shared by all instances)
Person.prototype.greet = function() {
  return `Hello, I'm ${this.name}`;
};

// Create instances
const john = new Person('John', 30);
const jane = new Person('Jane', 25);

console.log(john.greet()); // "Hello, I'm John"
console.log(jane.greet()); // "Hello, I'm Jane"

// Both instances share the same greet method
console.log(john.greet === jane.greet); // true
```

---

#### ES6 Classes (Syntactic Sugar)

```javascript
// Class syntax (under the hood, still uses prototypes)
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  speak() {
    console.log(`${this.name} makes a sound`);
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name); // Call parent constructor
    this.breed = breed;
  }
  
  speak() {
    console.log(`${this.name} barks`);
  }
}

const dog = new Dog('Buddy', 'Golden Retriever');
dog.speak(); // "Buddy barks"
```

---

#### Prototype Methods

**1. `Object.create()` - Create object with specific prototype**
```javascript
const animal = {
  eats: true
};

const rabbit = Object.create(animal);
rabbit.jumps = true;

console.log(rabbit.eats);  // true (inherited)
console.log(rabbit.jumps); // true (own property)
```

**2. Checking prototypes**
```javascript
// Check if object is prototype of another
console.log(animal.isPrototypeOf(rabbit)); // true

// Get prototype
console.log(Object.getPrototypeOf(rabbit) === animal); // true

// Check own property (not inherited)
console.log(rabbit.hasOwnProperty('jumps')); // true
console.log(rabbit.hasOwnProperty('eats'));  // false
```

---

#### Inheritance Example

```javascript
// Parent constructor
function Vehicle(brand) {
  this.brand = brand;
}

Vehicle.prototype.start = function() {
  console.log(`${this.brand} is starting`);
};

// Child constructor
function Car(brand, model) {
  Vehicle.call(this, brand); // Call parent constructor
  this.model = model;
}

// Set up inheritance
Car.prototype = Object.create(Vehicle.prototype);
Car.prototype.constructor = Car;

// Add child-specific method
Car.prototype.drive = function() {
  console.log(`${this.brand} ${this.model} is driving`);
};

const myCar = new Car('Toyota', 'Camry');
myCar.start(); // "Toyota is starting" (inherited)
myCar.drive(); // "Toyota Camry is driving" (own method)
```

---

#### Comparison: Prototypal vs Classical Inheritance

| Feature | JavaScript (Prototypal) | Classical (Java, C++) |
|---------|------------------------|----------------------|
| **Inheritance** | Objects inherit from objects | Classes inherit from classes |
| **Syntax** | Prototype chain | Class-based |
| **Flexibility** | Dynamic, runtime changes | Static, compile-time |
| **Memory** | Methods shared via prototype | Methods live on the class and are shared by instances |
| **Class syntax** | `class` is syntax over prototypes (no separate class system) | Classes are a distinct language construct |

---

#### Common Pitfalls

**1. Modifying built-in prototypes (BAD PRACTICE)**
```javascript
// ❌ Don't do this
Array.prototype.myMethod = function() {
  // Can break existing code
};

// ✅ Create your own class instead
class MyArray extends Array {
  myMethod() {
    // Safe custom method
  }
}
```

**2. Losing constructor reference**
```javascript
// ❌ Wrong
Child.prototype = Parent.prototype; // Both point to same object

// ✅ Correct
Child.prototype = Object.create(Parent.prototype);
Child.prototype.constructor = Child;
```

---

#### Real-World Example

```javascript
// Shape (parent)
function Shape(color) {
  this.color = color;
}

Shape.prototype.getColor = function() {
  return this.color;
};

// Circle (child)
function Circle(color, radius) {
  Shape.call(this, color);
  this.radius = radius;
}

Circle.prototype = Object.create(Shape.prototype);
Circle.prototype.constructor = Circle;

Circle.prototype.getArea = function() {
  return Math.PI * this.radius ** 2;
};

const circle = new Circle('red', 5);
console.log(circle.getColor()); // "red" (inherited)
console.log(circle.getArea());  // 78.54 (own method)
```

**Key Takeaways:**
- **Every object has a prototype** (except `Object.prototype`)
- **Inheritance via prototype chain** - properties/methods lookup
- **Constructor functions** use `prototype` property to share methods
- **ES6 classes** are syntactic sugar over prototypes
- **Use `Object.create()`** for clean prototypal inheritance

### 18. What is the difference between synchronous and asynchronous JavaScript?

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

### 19. What are higher-order functions?

Higher-order functions are functions that either take other functions as arguments or return functions as their result.

```javascript
// Function that takes another function as argument
function higherOrderFunction(callback) {
    return callback(10);
}

const result = higherOrderFunction(x => x * 2); // 20

// Function that returns another function
function createMultiplier(factor) {
    return function(number) {
        return number * factor;
    };
}

const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15

// Built-in higher-order functions
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(x => x * 2);
const evens = numbers.filter(x => x % 2 === 0);
const sum = numbers.reduce((acc, x) => acc + x, 0);
```

### 20. What is destructuring in JavaScript?

Destructuring allows you to extract values from arrays or properties from objects into distinct variables.

```javascript
// Array destructuring
const colors = ["red", "green", "blue"];
const [first, second, third] = colors;
const [primary, ...rest] = colors;

// Object destructuring
const person = { name: "John", age: 30, city: "NYC" };
const { name, age, city } = person;
const { name: fullName, age: years } = person; // Renaming

// Nested destructuring
const user = {
    id: 1,
    profile: {
        name: "John",
        address: {
            city: "NYC",
            country: "USA"
        }
    }
};

const { profile: { name, address: { city } } } = user;

// Function parameter destructuring
function greet({ name, age }) {
    return `Hello ${name}, you are ${age} years old`;
}
```

### 21. What are template literals?

Template literals are string literals that allow embedded expressions and multi-line strings.

```javascript
// Basic template literal
const name = "John";
const age = 30;
const message = `Hello, my name is ${name} and I am ${age} years old`;

// Multi-line strings
const multiLine = `
    This is a
    multi-line
    string
`;

// Expression evaluation
const a = 5;
const b = 10;
const calculation = `${a} + ${b} = ${a + b}`;

// Tagged template literals
function highlight(strings, ...values) {
    return strings.reduce((result, string, i) => {
        return result + string + (i < values.length ? `<mark>${values[i]}</mark>` : '');
    }, '');
}

const highlighted = highlight`Hello ${name}, you are ${age} years old`;
```

### 22. What are classes in JavaScript?

Classes are syntactic sugar over JavaScript's prototype-based inheritance, introduced in ES6.

```javascript
// Class declaration
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    
    greet() {
        return `Hello, I'm ${this.name}`;
    }
    
    // Static method
    static species() {
        return "Homo sapiens";
    }
    
    // Getter
    get info() {
        return `${this.name} is ${this.age} years old`;
    }
    
    // Setter
    set newAge(age) {
        if (age > 0) {
            this.age = age;
        }
    }
}

// Class inheritance
class Student extends Person {
    constructor(name, age, grade) {
        super(name, age);
        this.grade = grade;
    }
    
    study() {
        return `${this.name} is studying`;
    }
    
    // Method overriding
    greet() {
        return `Hello, I'm ${this.name}, a student`;
    }
}

// Usage
const student = new Student("Alice", 20, "A");
console.log(student.greet());
console.log(student.study());
```

**Modern class features (ES2022):**

```javascript
class Counter {
    count = 0;                 // public instance field
    #secret = 42;              // private field: only accessible inside the class body
    static instances = 0;      // static field

    static { Counter.instances = 0; }  // static initialization block

    #validate(n) { return n >= 0; }    // private method

    increment = () => { this.count++; }; // arrow field keeps `this` bound when passed as a callback

    hasSecret(other) { return #secret in other; } // brand check
}

new Counter().#secret; // SyntaxError, truly private (unlike a `_secret` naming convention)
```

**Things to remember:**

- Class declarations are hoisted but sit in the Temporal Dead Zone, so you cannot use a class before its declaration.
- Class bodies are always in strict mode, and a class constructor cannot be called without `new`.
- A subclass constructor must call `super()` before using `this`.
- `typeof Person` is `"function"`. Methods are placed on `Person.prototype` and are not enumerable.
- Extracting a method (`const f = obj.method`) loses `this`, so bind it or use an arrow-function field.

### 23. What are modules in JavaScript?

Modules allow you to split your code into separate files and import/export functionality.

```javascript
// math.js (ES6 modules)
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;

export default function multiply(a, b) {
    return a * b;
}

// utils.js
const formatDate = (date) => date.toLocaleDateString();
const formatCurrency = (amount) => `$${amount.toFixed(2)}`;

export { formatDate, formatCurrency };

// main.js
import multiply, { add, subtract } from './math.js';
import { formatDate, formatCurrency } from './utils.js';

// CommonJS (Node.js)
// math.js
exports.add = (a, b) => a + b;
module.exports = { add, subtract };

// main.js
const { add, subtract } = require('./math.js');
```

**ES modules vs CommonJS:**

| ES Modules (`import`/`export`) | CommonJS (`require`/`module.exports`) |
|--------------------------------|---------------------------------------|
| Standard, works in browsers and Node.js | Node.js only (legacy) |
| Static structure, so bundlers can tree-shake unused exports | Dynamic, `require` can be called anywhere |
| Imports are live read-only bindings | Exports are copies of values at `require` time |
| Loaded asynchronously, supports top-level `await` | Loaded synchronously |
| Strict mode always, no `__dirname` (use `import.meta.url`) | `__dirname`, `__filename` available |
| In Node: `.mjs` or `"type": "module"` in `package.json` | `.cjs` or default |

**Dynamic import** loads a module on demand and returns a promise. It is the basis of code splitting:

```javascript
const { default: Chart } = await import('./chart.js');
```

Circular dependencies work in both systems, but they can expose partially initialized exports. Modern Node.js can `require()` synchronous ES modules, which eases interoperability.

### 24. What is the event loop in JavaScript?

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

### 25. What are generators in JavaScript?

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

### 26. What is the difference between `call`, `apply`, and `bind`?

These methods allow you to control the `this` context of a function. All three are used to explicitly set what `this` refers to when a function is called.

**Comparison Table:**

| Feature | `call()` | `apply()` | `bind()` |
|---------|----------|-----------|----------|
| **Invokes immediately?** | ✅ Yes | ✅ Yes | ❌ No (returns function) |
| **Arguments format** | Individual | Array | Individual |
| **Returns** | Function result | Function result | New function |
| **Use case** | Immediate execution | Immediate with array args | Create reusable function |

**1. `call()` - Invokes immediately with arguments listed individually**

```javascript
function greet(greeting, punctuation) {
    return `${greeting}, ${this.name}${punctuation}`;
}

const person = { name: "John" };

// Syntax: func.call(thisArg, arg1, arg2, ...)
const result = greet.call(person, "Hello", "!");
// Output: "Hello, John!"
```

**2. `apply()` - Invokes immediately with arguments as an array**

```javascript
function greet(greeting, punctuation) {
    return `${greeting}, ${this.name}${punctuation}`;
}

const person = { name: "John" };

// Syntax: func.apply(thisArg, [argsArray])
const result = greet.apply(person, ["Hello", "!"]);
// Output: "Hello, John!"

// Useful with Math functions
const numbers = [5, 6, 2, 3, 7];
const max = Math.max.apply(null, numbers); // 7
```

**3. `bind()` - Returns a new function (doesn't invoke immediately)**

```javascript
function greet(greeting, punctuation) {
    return `${greeting}, ${this.name}${punctuation}`;
}

const person = { name: "John" };

// Syntax: func.bind(thisArg, arg1, arg2, ...)
const boundGreet = greet.bind(person, "Hello");
boundGreet("!"); // "Hello, John!"

// Can invoke later
setTimeout(boundGreet, 1000, "?");
```

**Practical Examples:**

```javascript
// Example 1: Borrowing Methods
const person1 = {
    name: "Alice",
    introduce: function() {
        return `Hi, I'm ${this.name}`;
    }
};

const person2 = { name: "Bob" };

person1.introduce.call(person2);  // "Hi, I'm Bob"
person1.introduce.apply(person2); // "Hi, I'm Bob"
const bobIntroduce = person1.introduce.bind(person2);
bobIntroduce(); // "Hi, I'm Bob"

// Example 2: Event Handlers
class Button {
    constructor(label) {
        this.label = label;
        this.clicks = 0;
    }
    
    handleClick() {
        this.clicks++;
        console.log(`${this.label} clicked ${this.clicks} times`);
    }
}

const button = new Button("Submit");

// Without bind - loses context ❌
// element.addEventListener('click', button.handleClick);

// With bind - preserves context ✅
element.addEventListener('click', button.handleClick.bind(button));

// Example 3: Function Currying with bind
function multiply(a, b) {
    return a * b;
}

const double = multiply.bind(null, 2);
const triple = multiply.bind(null, 3);

console.log(double(5));  // 10
console.log(triple(5));  // 15

// Example 4: Array-like Objects
function sumArguments() {
    // Convert arguments to array
    const args = Array.prototype.slice.call(arguments);
    return args.reduce((sum, num) => sum + num, 0);
}

console.log(sumArguments(1, 2, 3, 4)); // 10

// Modern alternative with spread operator
const modernMax = Math.max(...[1, 2, 3, 4, 5]); // 5
```

**Notes:**

- `bind()` returns a new function and its bound `this` cannot be changed afterwards, even with `call`. Arrow functions ignore `call`, `apply` and `bind` for `this`.
- In strict mode, `fn.call(null)` gives `this === null`. In sloppy mode it becomes the global object.
- A common interview task is to implement `bind` or `call` yourself (see the polyfill question and [programs.md](programs.md)).

**When to Use Each:**

- **Use `call()`**: When you need immediate execution with a few known arguments
- **Use `apply()`**: When you need immediate execution with arguments in an array
- **Use `bind()`**: When you need to create a new function with fixed `this` context (event handlers, callbacks, partial application)

---

## Advanced Level

### 27. What are proxies in JavaScript?

Proxies allow you to intercept and customize operations performed on objects (property get/set, `delete`, `in`, function calls, and so on). They power reactivity in Vue 3 and libraries such as Immer and MobX. Use `Reflect` inside traps so the default behavior (and `this`/receiver handling) is preserved.

```javascript
// Basic proxy
const target = { name: "John", age: 30 };
const proxy = new Proxy(target, {
    get(target, property, receiver) {
        console.log(`Getting ${String(property)}`);
        return Reflect.get(target, property, receiver);
    },
    set(target, property, value, receiver) {
        console.log(`Setting ${String(property)} to ${value}`);
        return Reflect.set(target, property, value, receiver); // returns true on success
    }
});

proxy.name; // "Getting name"
proxy.age = 31; // "Setting age to 31"

// Validation proxy
const userProxy = new Proxy({}, {
    set(target, property, value) {
        if (property === 'age' && (typeof value !== 'number' || value < 0)) {
            throw new Error('Age must be a positive number');
        }
        target[property] = value;
        return true;
    }
});

userProxy.age = 25; // OK
// userProxy.age = -5; // Error: Age must be a positive number
```

### 28. What are symbols in JavaScript?

Symbols are primitive data types that represent unique identifiers.

```javascript
// Creating symbols
const sym1 = Symbol();
const sym2 = Symbol('description');
const sym3 = Symbol('description');

console.log(sym2 === sym3); // false (each symbol is unique)

// Global symbol registry
const globalSym = Symbol.for('global');
const sameGlobalSym = Symbol.for('global');
console.log(globalSym === sameGlobalSym); // true

// Using symbols as object keys
const obj = {
    [sym1]: 'value1',
    [sym2]: 'value2',
    regularKey: 'value3'
};

// Well-known symbols
class MyArray extends Array {
    static get [Symbol.species]() {
        return Array; // Return Array instead of MyArray
    }
}

// Custom iteration
const iterable = {
    [Symbol.iterator]: function* () {
        yield 1;
        yield 2;
        yield 3;
    }
};

for (const value of iterable) {
    console.log(value); // 1, 2, 3
}
```

### 29. What are WeakMap and WeakSet?

WeakMap and WeakSet are collections that hold weak references to their keys/elements.

```javascript
// WeakMap - keys must be objects
const weakMap = new WeakMap();
const obj1 = { id: 1 };
const obj2 = { id: 2 };

weakMap.set(obj1, 'value1');
weakMap.set(obj2, 'value2');

console.log(weakMap.get(obj1)); // 'value1'

// WeakSet - elements must be objects
const weakSet = new WeakSet();
const obj3 = { id: 3 };
const obj4 = { id: 4 };

weakSet.add(obj3);
weakSet.add(obj4);

console.log(weakSet.has(obj3)); // true

// Key differences from Map/Set:
// - No iteration methods
// - No size property
// - Keys/elements can be garbage collected
// - No enumeration of keys/elements
```

**Use cases:** attaching metadata or caches to objects you do not own (the entry disappears when the object is collected, so there is no leak), and private data per instance.

```javascript
const cache = new WeakMap();
function expensive(obj) {
    if (!cache.has(obj)) cache.set(obj, computeSomething(obj));
    return cache.get(obj);
}
```

Related: `WeakRef` holds a weak reference to an object, and `FinalizationRegistry` runs a callback after an object is collected. Both are rarely needed, and the timing of garbage collection is not guaranteed. Since ES2023, non-registered symbols can also be used as WeakMap keys.

### 30. What is the difference between shallow and deep copying?

**Shallow Copy**: Creates a new object but copies references to nested objects.
**Deep Copy**: Creates a new object and recursively copies all nested objects.

```javascript
const original = {
    name: "John",
    age: 30,
    address: {
        city: "NYC",
        country: "USA"
    },
    hobbies: ["reading", "coding"]
};

// Shallow copy methods
const shallow1 = Object.assign({}, original);
const shallow2 = { ...original };

// Deep copy methods
const deepBest = structuredClone(original); // Built-in (modern browsers, Node 17+). Handles Date, Map, Set, RegExp, typed arrays, circular references
// It throws on functions and DOM nodes, and drops prototypes and class methods (the result is a plain object)

const deep1 = JSON.parse(JSON.stringify(original)); // Limited: loses functions, undefined, Symbol; Date becomes a string; Map/Set become {}; throws on circular references

// Custom deep copy function
function deepCopy(obj) {
    if (obj === null || typeof obj !== 'object') return obj;
    if (obj instanceof Date) return new Date(obj);
    if (obj instanceof Array) return obj.map(item => deepCopy(item));
    if (typeof obj === 'object') {
        const copy = {};
        Object.keys(obj).forEach(key => {
            copy[key] = deepCopy(obj[key]);
        });
        return copy;
    }
}

const deep2 = deepCopy(original);

// Modifying nested object
shallow1.address.city = "LA"; // Affects original
deep2.address.city = "LA";    // Doesn't affect original
```

### 31. What are decorators in JavaScript, and are they standard?

Decorators use annotation-like syntax to customize classes and class elements during definition. They are a TC39 proposal, not syntax that can be assumed to work in every JavaScript runtime. TypeScript and JavaScript tooling may support different decorator semantics, so check the specific compiler and proposal version.

A function that wraps another function is a userland decorator pattern, but it does not by itself use JavaScript decorator syntax:

```javascript
function withLogging(fn) {
    return function(...args) {
        console.log(`Calling ${fn.name}`);
        return fn.apply(this, args);
    };
}

const loggedAdd = withLogging((a, b) => a + b);
loggedAdd(2, 3);
```

### 32. What are Web Workers in JavaScript?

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

### 33. What are async iterators and async generators?

Async iterators allow you to iterate over asynchronous data sources.

```javascript
// Async generator
async function* asyncNumberGenerator() {
    for (let i = 1; i <= 5; i++) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        yield i;
    }
}

// Using async iterator
async function processAsyncData() {
    for await (const number of asyncNumberGenerator()) {
        console.log(number);
    }
}

// Custom async iterable
const asyncIterable = {
    async *[Symbol.asyncIterator]() {
        yield 'first';
        await new Promise(resolve => setTimeout(resolve, 1000));
        yield 'second';
        await new Promise(resolve => setTimeout(resolve, 1000));
        yield 'third';
    }
};

// Usage
(async () => {
    for await (const value of asyncIterable) {
        console.log(value);
    }
})();
```

### 34. What is the difference between `Object.create()` and `new` operator?

**Object.create()**: Creates a new object with specified prototype.
**new operator**: Creates an instance of a constructor function.

```javascript
// Object.create() example
const parent = {
    greet() {
        return `Hello, I'm ${this.name}`;
    }
};

const child = Object.create(parent);
child.name = "John";
console.log(child.greet()); // "Hello, I'm John"

// new operator example
function Person(name) {
    this.name = name;
}

Person.prototype.greet = function() {
    return `Hello, I'm ${this.name}`;
};

const person = new Person("John");
console.log(person.greet()); // "Hello, I'm John"

// Comparison
console.log(Object.getPrototypeOf(child) === parent); // true
console.log(Object.getPrototypeOf(person) === Person.prototype); // true
```

### 35. What are tagged template literals?

Tagged template literals allow you to parse template literals with a function.

```javascript
// Basic tagged template
function myTag(strings, ...values) {
    console.log('Strings:', strings);
    console.log('Values:', values);
    return 'Processed result';
}

const name = 'John';
const age = 30;
const result = myTag`Hello ${name}, you are ${age} years old`;

// Advanced example - SQL query builder
function sql(strings, ...values) {
    return {
        query: strings.join('?'),
        params: values
    };
}

const userId = 123;
const query = sql`SELECT * FROM users WHERE id = ${userId}`;
console.log(query); // { query: "SELECT * FROM users WHERE id = ?", params: [123] }

// HTML escaping
function html(strings, ...values) {
    return strings.reduce((result, string, i) => {
        const value = values[i] ? String(values[i])
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;') : '';
        return result + string + value;
    }, '');
}

const userInput = '<script>alert("xss")</script>';
const safeHtml = html`<div>${userInput}</div>`;
```

### 36. What are JavaScript engines and how do they work?

JavaScript engines are programs that execute JavaScript code. Popular engines include V8 (Chrome, Node.js), SpiderMonkey (Firefox), and JavaScriptCore (Safari).

**How V8 runs your code (simplified pipeline):**

1. **Parse** the source into an Abstract Syntax Tree (AST).
2. **Ignition** (interpreter) turns the AST into bytecode and starts executing right away.
3. While running, the engine collects type feedback and finds "hot" functions.
4. **JIT compilers** (V8's Sparkplug, Maglev and TurboFan) compile hot code to optimized machine code, based on assumptions about the types seen so far.
5. If an assumption breaks (for example, a function that always got numbers suddenly receives a string), the engine **deoptimizes** back to slower code.
6. A **garbage collector** (generational, mark-and-sweep) reclaims memory for objects that are no longer reachable.

**Code that helps the optimizer:**

```javascript
// Hidden classes (shapes): objects created with the same properties in the same order share a shape
const a = { x: 1, y: 2 };
const b = { x: 3, y: 4 };           // same shape as `a`, so property access can be cached (inline caching)

const c = { y: 2 };
c.x = 1;                            // different property order gives a different shape, which is slower for code that handles both

// Keep functions monomorphic: call them with the same kinds of arguments
function add(a, b) { return a + b; }
add(1, 2); add(3, 4);               // optimizes for numbers
add('a', 'b');                      // new type seen, may cause deoptimization

// Avoid changing an object's shape after creation (delete obj.prop, adding properties later)
// Avoid holes and mixed element types in arrays when performance matters
```

**Memory leaks** in JavaScript are usually objects that stay reachable by accident: forgotten timers and event listeners, detached DOM nodes held in variables, growing global caches (use `WeakMap` or an eviction policy), and closures that capture large objects. Find them with the Memory tab in DevTools (heap snapshots).

Do not micro-optimize without measuring with a profiler (DevTools Performance tab, `console.time`, or `performance.now()`).

### 37. What are cookies and how do you work with them in JavaScript?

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

### 38. What is Web Storage (localStorage and sessionStorage)?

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

### 39. How do you prevent SQL Injection and XSS attacks in web applications?

Security is crucial in web development. Two of the most common attacks are SQL Injection (backend) and Cross-Site Scripting/XSS (frontend). Here's how to prevent them:

---

#### SQL Injection Attack

SQL Injection occurs when attackers insert malicious SQL code through user input to manipulate or access the database.

**Vulnerable Code (❌ Never do this)**:
```javascript
// BAD: Direct string concatenation
const userId = req.body.userId; // User input: "1 OR 1=1"
const query = `SELECT * FROM users WHERE id = ${userId}`;
db.query(query); // Executes: SELECT * FROM users WHERE id = 1 OR 1=1
// Returns all users instead of one!
```

**Prevention Methods**:

```javascript
// ✅ Method 1: Parameterized Queries (Best Practice)
const query = 'SELECT * FROM users WHERE id = ?';
db.query(query, [userId]); // Values are escaped automatically

// ✅ Method 2: Prepared Statements
const query = 'SELECT * FROM users WHERE email = ? AND status = ?';
db.execute(query, [email, status]);

// ✅ Method 3: ORM Libraries (Sequelize, Prisma, TypeORM)
const user = await User.findOne({ where: { id: userId } });

// ✅ Method 4: Input Validation
function validateUserId(id) {
    const numId = parseInt(id, 10);
    if (isNaN(numId) || numId <= 0) {
        throw new Error('Invalid user ID');
    }
    return numId;
}
const safeId = validateUserId(req.body.userId);
```

---

#### Cross-Site Scripting (XSS) Attack

XSS occurs when attackers inject malicious JavaScript code into web pages that executes in other users' browsers.

**Types of XSS**:
1. **Stored XSS**: Malicious script stored in database
2. **Reflected XSS**: Script reflected from URL/input
3. **DOM-based XSS**: Script manipulates DOM directly

**Vulnerable Code (❌ Never do this)**:
```javascript
// BAD: Directly inserting user input
const username = "<script>alert('XSS')</script>";
document.getElementById('welcome').innerHTML = `Welcome ${username}`;
// Script executes!

// BAD: Using eval with user input
const userCode = req.query.code;
eval(userCode); // Never use eval with user input!

// BAD: Unescaped template rendering
const comment = req.body.comment; // "<img src=x onerror='alert(1)'>"
res.send(`<div>${comment}</div>`); // XSS vulnerability
```

**Prevention Methods**:

```javascript
// ✅ Method 1: Use textContent instead of innerHTML
const username = "<script>alert('XSS')</script>";
document.getElementById('welcome').textContent = `Welcome ${username}`;
// Displays as plain text, doesn't execute

// ✅ Method 2: Escape HTML characters
function escapeHtml(unsafe) {
    return unsafe
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
const safeUsername = escapeHtml(username);
element.innerHTML = `Welcome ${safeUsername}`;

// ✅ Method 3: Content Security Policy (CSP) Headers
// In your server (Express.js example)
app.use((req, res, next) => {
    res.setHeader(
        "Content-Security-Policy",
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'"
    );
    next();
});

// ✅ Method 4: Sanitize user input (DOMPurify library)
import DOMPurify from 'dompurify';
const dirty = "<img src=x onerror='alert(1)'>";
const clean = DOMPurify.sanitize(dirty);
element.innerHTML = clean; // Safe to use

// ✅ Method 5: React automatically escapes (when using JSX)
function Welcome({ username }) {
    return <div>Welcome {username}</div>; // Auto-escaped
}
// But be careful with dangerouslySetInnerHTML!

// ✅ Method 6: Validate input on the backend (allow-list), and encode on output
// Regex stripping of "<tags>" is NOT a reliable defense. Attackers bypass it with malformed markup.
// Validate the shape (type, length, format) with a schema library such as Zod, then
// encode for the context where the data is used (HTML body, attribute, URL, JavaScript, CSS).
// Do not escape on input and then store the escaped value, or you will double-escape later.
const { z } = require('zod');
const commentSchema = z.object({ comment: z.string().trim().min(1).max(1000) });
const { comment } = commentSchema.parse(req.body);

// ✅ Method 7: Use HTTP-only cookies for sensitive data
res.cookie('sessionId', token, {
    httpOnly: true,  // Prevents JavaScript access
    secure: true,    // HTTPS only
    sameSite: 'strict' // CSRF protection
});
```

---

#### Additional Security Best Practices

```javascript
// 1. Input Validation
function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// 2. Rate Limiting (prevents brute force)
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 100 // limit each IP to 100 requests per window (named `max` in older versions)
});
app.use('/api/', limiter);

// 3. CORS Configuration
const cors = require('cors');
app.use(cors({
    origin: 'https://yourdomain.com',
    credentials: true
}));

// 4. Helmet.js (sets security headers)
const helmet = require('helmet');
app.use(helmet());

// 5. Password Hashing
const bcrypt = require('bcrypt');
const hashedPassword = await bcrypt.hash(password, 10);

// 6. JWT Token Validation
const jwt = require('jsonwebtoken');
function verifyToken(token) {
    try {
        return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        throw new Error('Invalid token');
    }
}

// 7. Environment Variables (never hardcode secrets)
// Use .env file
require('dotenv').config();
const dbPassword = process.env.DB_PASSWORD;
```

---

#### Security Checklist

**Frontend**:
- ✅ Escape all user input before rendering
- ✅ Use `textContent` instead of `innerHTML` when possible
- ✅ Implement Content Security Policy (CSP)
- ✅ Use DOMPurify for sanitizing HTML
- ✅ Avoid `eval()`, `Function()`, `setTimeout(string)` with user input
- ✅ Validate input on client side (but always validate on server too)

**Also know:**
- **CSRF** (Cross-Site Request Forgery): defend with `SameSite` cookies, CSRF tokens for cookie-authenticated state-changing requests, and checking the `Origin` header.
- **Trusted Types** and a strict CSP (nonces, no `unsafe-inline`) reduce DOM-based XSS.
- **Dependency and supply-chain risk**: lock versions, run `npm audit`, review new packages, and avoid loading scripts from third-party CDNs you do not control (use Subresource Integrity when you must).
- Hash passwords with a slow algorithm (bcrypt, scrypt or Argon2), and never log secrets or tokens.
- ORMs and query builders are safe only when you use their parameter APIs. Raw string-built queries (including `sequelize.query` and `$queryRawUnsafe`) are still injectable. Parameters cannot be used for table or column names, so allow-list those.

**Backend**:
- ✅ Use parameterized queries or ORMs
- ✅ Validate and sanitize all user input
- ✅ Implement rate limiting
- ✅ Use HTTPS everywhere
- ✅ Set security headers (Helmet.js)
- ✅ Use HTTP-only and Secure flags for cookies
- ✅ Hash passwords (never store plain text)
- ✅ Keep dependencies updated
- ✅ Implement proper authentication and authorization
- ✅ Log security events for monitoring

### 40. What are Polyfills and how do you implement them?

**Answer:**
A polyfill is a piece of code (usually JavaScript) that provides functionality that is not natively supported by a browser or environment. It "fills in" the gap to make a feature available in older browsers that don't support it.

**Key Concepts:**
- **Polyfill**: Code that implements a feature in older browsers
- **Shim**: Code that provides a consistent API across different environments
- **Ponyfill**: Standalone implementation that doesn't modify global scope

**Why Polyfills are Needed:**
1. Browser compatibility (older browsers don't support new features)
2. Feature detection (check if feature exists before using)
3. Progressive enhancement (graceful degradation)

**Example: Array.prototype.includes() Polyfill:**

```javascript
if (!Array.prototype.includes) {
  Array.prototype.includes = function(searchElement, fromIndex) {
    fromIndex = fromIndex || 0;
    if (fromIndex < 0) fromIndex = Math.max(0, this.length + fromIndex);
    
    for (let i = fromIndex; i < this.length; i++) {
      if (this[i] === searchElement || 
          (Number.isNaN(this[i]) && Number.isNaN(searchElement))) {
        return true;
      }
    }
    return false;
  };
}

// Usage
[1, 2, 3].includes(2); // true
```

**Example: Object.assign() Polyfill:**

```javascript
if (typeof Object.assign !== 'function') {
  Object.assign = function(target) {
    if (target == null) throw new TypeError('Cannot convert null to object');
    const to = Object(target);
    
    for (let i = 1; i < arguments.length; i++) {
      const source = arguments[i];
      if (source != null) {
        for (const key in source) {
          if (Object.prototype.hasOwnProperty.call(source, key)) {
            to[key] = source[key];
          }
        }
      }
    }
    return to;
  };
}

// Usage
Object.assign({}, { a: 1 }, { b: 2 }); // { a: 1, b: 2 }
```

**Example: String.prototype.startsWith() Polyfill:**

```javascript
if (!String.prototype.startsWith) {
  String.prototype.startsWith = function(searchString, position) {
    position = position || 0;
    return this.slice(position, position + searchString.length) === searchString;
  };
}

// Usage
'Hello World'.startsWith('Hello'); // true
```

**Feature Detection:**

```javascript
// Always check if feature exists before polyfilling
if (!Array.prototype.includes) {
  Array.prototype.includes = function() { /* implementation */ };
}
```

**Using Polyfill Libraries:**

```javascript
// core-js
import 'core-js/actual/array/includes';
```

> **Security warning:** do not load polyfills from the `polyfill.io` CDN. In 2024 the domain was acquired by a new owner and began serving malicious code to the sites that embedded it. Bundle polyfills yourself (core-js) or use a CDN you control.

**Best Practices:**

1. **Feature Detection**: Always check before polyfilling
2. **Use Ponyfills**: Standalone functions that don't modify global scope
3. **Conditional Loading**: Load polyfills only when needed
4. **Bundle Size**: Import only specific features, not entire library
5. **Use Transpilers**: Babel with @babel/preset-env handles polyfills automatically

**Polyfill vs transpile:** new *APIs* (methods, objects such as `Promise`, `Array.prototype.includes`, `structuredClone`) can be polyfilled. New *syntax* (`async/await`, optional chaining, classes, private fields) cannot be polyfilled and must be transpiled by Babel, SWC or esbuild to the target browser level.

**Common Polyfills:**
- **Built-in methods**: `Array.prototype.includes`, `Object.entries`, `Array.prototype.at`, `Object.hasOwn`
- **Built-in objects**: `Promise`, `Map`, `Set`, `Symbol`, `URL`
- **Newer APIs**: `structuredClone`, `Promise.withResolvers`, `Array.prototype.toSorted`

**Interview exercise:** implement `Function.prototype.bind`, `Promise.all`, `Array.prototype.map` or `reduce`, `debounce` and `flat` from scratch.

**Modern Approach:**
Use a `browserslist` target with Babel (`@babel/preset-env` with `useBuiltIns: 'usage'` and core-js) or your bundler's equivalent. It includes only the polyfills and syntax transforms your target browsers need.

**When to Use Polyfills:**
- ✅ Supporting older browsers
- ✅ Using new features in production
- ✅ Need consistent behavior across browsers

**When NOT to Use Polyfills:**
- ❌ Modern browsers only (no need)
- ❌ Large bundle size concern
- ❌ Feature can't be polyfilled (e.g., syntax features)

---

### 41. Explain how async generators differ from regular ones

**Regular Functions vs Async Generators:**

1. **Regular Generators (`function*`)**:
   - Return a **Generator** object.
   - Values are synchronous.
   - Iterated via `for...of`.
   - `yield` returns `{ value, done }`.

2. **Async Generators (`async function*`)**:
   - Return an **AsyncGenerator** object.
   - Values are asynchronous (Promises).
   - Iterated via `for await...of`.
   - Can use `await` inside the generator.
   - `yield` returns a Promise resolving to `{ value, done }`.

```javascript
// Regular Generator
function* regularGen() {
    yield 1;
    yield 2;
}

for (const val of regularGen()) {
    console.log(val); // 1, 2
}

// Async Generator
async function* asyncGen() {
    await new Promise(r => setTimeout(r, 100)); // Can use await
    yield 1;
    yield 2;
}

(async () => {
    for await (const val of asyncGen()) {
        console.log(val); // 1, 2
    }
})();
```

---

## Additional Core Questions

### 42. What is scope, lexical scope and the scope chain?

**Scope** decides where a variable can be accessed. JavaScript has global scope, function scope, block scope (`let`, `const`, `class`) and module scope. **Lexical scope** means scope is fixed by where code is written, not where it is called. When a variable is not found in the current scope, the engine looks in the enclosing scope, and continues outward. That lookup path is the **scope chain**.

```javascript
const level = 'global';

function outer() {
    const level = 'outer';
    function inner() {
        return level;       // finds 'outer' first
    }
    return inner;
}

function caller() {
    const level = 'caller';
    return outer()();       // 'outer', not 'caller': lookup follows where `inner` was written
}
```

### 43. What are truthy and falsy values, and how does type coercion work?

The **falsy** values are `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined` and `NaN`. Everything else is truthy, including `"0"`, `"false"`, `[]` and `{}`.

```javascript
if ([]) console.log('empty array is truthy');

1 + '2';        // "12"  (+ with a string concatenates)
'3' - 1;        // 2     (- converts to numbers)
[] + {};        // "[object Object]"
true + 1;       // 2
+'';            // 0
+'abc';         // NaN
```

`==` uses the abstract equality rules above. Prefer `===` and convert explicitly (`Number(x)`, `String(x)`, `Boolean(x)`). `||` returns the first truthy operand, `&&` the first falsy one, and `??` the first operand that is not `null` or `undefined`.

### 44. What is the difference between `null` and `undefined`?

`undefined` means a value was not assigned (uninitialized variable, missing property, missing argument, function with no `return`). `null` is an explicit "no value" that a programmer assigns.

```javascript
let a;               // undefined
const o = {};
o.missing;           // undefined
typeof null;         // "object" (legacy bug)
null == undefined;   // true
null === undefined;  // false
JSON.stringify({ a: undefined, b: null }); // '{"b":null}'
```

Default parameters and destructuring defaults apply only to `undefined`, not `null`.

### 45. What is an IIFE and why was it used?

An Immediately Invoked Function Expression runs as soon as it is defined and creates its own scope. It was used before ES modules and `let`/`const` to avoid polluting the global scope and to create private variables.

```javascript
(function () {
    const private = 'hidden';
    console.log('runs once');
})();

(async () => {
    const data = await fetchData(); // used to await in scripts without top-level await
})();
```

### 46. What are currying, partial application and memoization?

```javascript
// Currying: a function of n arguments becomes n functions of one argument
const add = (a) => (b) => (c) => a + b + c;
add(1)(2)(3); // 6

// Generic curry
function curry(fn) {
    return function curried(...args) {
        return args.length >= fn.length
            ? fn.apply(this, args)
            : (...more) => curried.apply(this, [...args, ...more]);
    };
}
const sum3 = curry((a, b, c) => a + b + c);
sum3(1)(2, 3); // 6

// Partial application: fix some arguments now, supply the rest later
const double = (n) => (x) => x * n;  // or multiply.bind(null, 2)

// Memoization: cache results of pure functions by argument
function memoize(fn) {
    const cache = new Map();
    return (...args) => {
        const key = JSON.stringify(args);
        if (!cache.has(key)) cache.set(key, fn(...args));
        return cache.get(key);
    };
}
const fib = memoize((n) => (n < 2 ? n : fib(n - 1) + fib(n - 2)));
fib(50); // fast, because each value is computed once
```

Memoize only pure functions, and bound the cache size (or use a `WeakMap` keyed by object) so it cannot grow without limit.

### 47. What is the difference between `for...in`, `for...of` and `forEach`?

| Construct | Iterates over | Notes |
|-----------|---------------|-------|
| `for...in` | Enumerable property **keys** (including inherited ones) | Meant for objects. Avoid for arrays (order and inherited keys) |
| `for...of` | Values of any **iterable** (arrays, strings, Map, Set, generators) | Supports `break`, `continue`, `return` and `await` |
| `forEach` | Array elements | Cannot break, and `await` does not pause it |
| `Object.keys/values/entries` | Own enumerable keys, values or pairs | Combine with `for...of` for objects |

```javascript
for (const key in { a: 1, b: 2 }) console.log(key);     // a, b
for (const ch of 'hi') console.log(ch);                  // h, i
for (const [k, v] of Object.entries({ a: 1 })) {}        // k = 'a', v = 1
```

### 48. What is strict mode?

`'use strict'` (automatic in ES modules and class bodies) turns silent errors into thrown errors. Assigning to an undeclared variable throws `ReferenceError` instead of creating a global, writing to a read-only property throws, duplicate parameter names are a `SyntaxError`, `this` is `undefined` in plain function calls instead of the global object, and `with` is disallowed.

### 49. How do you create custom errors and handle errors properly?

```javascript
class ValidationError extends Error {
    constructor(message, options) {
        super(message, options);       // options.cause (ES2022) chains the original error
        this.name = 'ValidationError';
    }
}

try {
    try {
        JSON.parse('{bad json}');
    } catch (err) {
        throw new ValidationError('Invalid payload', { cause: err });
    }
} catch (err) {
    if (err instanceof ValidationError) console.log(err.message, err.cause);
    else throw err;                     // do not swallow errors you cannot handle
} finally {
    // always runs, even after return or throw
}
```

`try/catch` does not catch errors in callbacks that run later (`setTimeout`, un-awaited promises). Catch them inside the callback, or `await` the promise inside the `try`. Throw `Error` objects (not strings) so you get a stack trace. Use `catch {}` without a binding when you do not need the error.

### 50. What is the `new` keyword doing?

`new Foo(args)` performs four steps: it creates an empty object whose prototype is `Foo.prototype`, calls `Foo` with `this` set to that object, uses the object returned by the constructor if it returns an object (otherwise the new object), and returns it.

```javascript
function myNew(Constructor, ...args) {
    const obj = Object.create(Constructor.prototype);
    const result = Constructor.apply(obj, args);
    return result instanceof Object ? result : obj;
}
```

Arrow functions and methods defined with shorthand syntax cannot be used with `new`.

### 51. What are the JSON pitfalls interviewers ask about?

- `JSON.stringify` drops `undefined`, functions and symbols from objects, turns them into `null` inside arrays, converts `NaN` and `Infinity` to `null`, turns `Date` into an ISO string, and throws on `BigInt` and circular references.
- `JSON.parse` returns strings for dates. Use a reviver function if you need `Date` objects.
- `JSON.stringify(obj, null, 2)` pretty-prints. A `toJSON()` method customizes serialization.
- Parse untrusted JSON inside `try/catch`.

### 52. What is the difference between `Object.freeze`, `Object.seal` and `Object.preventExtensions`?

| Method | Add properties | Delete properties | Change values |
|--------|---------------|-------------------|---------------|
| `Object.preventExtensions(o)` | No | Yes | Yes |
| `Object.seal(o)` | No | No | Yes |
| `Object.freeze(o)` | No | No | No |

All three are shallow, and violations fail silently in sloppy mode and throw `TypeError` in strict mode. `const` only stops reassigning the variable.

---

## Modern JavaScript Features

### 53. What do optional chaining and nullish coalescing do?

Optional chaining (`?.`) safely accesses a property or calls a method when the value to its left might be `null` or `undefined`; the chain then evaluates to `undefined`. Nullish coalescing (`??`) supplies a fallback only for `null` or `undefined`, unlike `||`, which also replaces valid falsy values such as `0`, `false`, and an empty string.

```javascript
const city = user?.address?.city ?? "Unknown";
const quantity = inputQuantity ?? 1; // Keeps 0 if it was provided
```

### 54. When should you use `Map` and `Set` instead of objects and arrays?

Use a `Map` for key-value data when keys may be any value or when you need map-specific iteration and size behavior. Use a `Set` when values must be unique and membership checks are frequent. Objects are often best for records with known string or symbol keys; arrays are best for ordered sequences where duplicates are meaningful.

### 55. What do `Object.groupBy()` and `Map.groupBy()` do?

They group iterable values by a callback result. `Object.groupBy()` creates a null-prototype object with string or symbol keys; `Map.groupBy()` keeps arbitrary keys such as objects. Both return arrays containing the original element references, not copies.

```javascript
const byStatus = Object.groupBy(orders, order => order.status);
const byOwner = Map.groupBy(tasks, task => task.owner);
```

### 56. What set operations are available on `Set`?

Modern `Set` includes `union()`, `intersection()`, `difference()`, `symmetricDifference()`, `isSubsetOf()`, `isSupersetOf()`, and `isDisjointFrom()`. These return a new set or a boolean and accept set-like inputs. Check target-runtime support when supporting older environments.

### 57. What do `Promise.try()` and `Promise.withResolvers()` solve?

`Promise.try(fn)` invokes a callback synchronously and converts either its returned value or a synchronous throw into a promise result, making mixed sync/async callbacks easier to handle uniformly. `Promise.withResolvers()` returns `{ promise, resolve, reject }`, useful when an event or callback outside the executor must settle a promise. Neither replaces good async control flow, and both should be checked against the project's runtime targets.

### 58. What are iterator helpers, and when would you use `Array.fromAsync()`?

Iterator helpers such as `map()`, `filter()`, `take()`, and `toArray()` process iterator values lazily, which can avoid intermediate arrays and can work with large or unbounded sequences. `Array.fromAsync()` collects an async iterable, iterable, or array-like value into a promise of an array. It consumes values sequentially; `Promise.all()` is usually the better choice when independent promises should run concurrently.

### 59. Why use `RegExp.escape()`?

`RegExp.escape(text)` safely escapes text intended to be inserted as a literal part of a dynamically constructed regular expression. Hand-written replacements often miss edge cases, so use the built-in where supported or a vetted polyfill for older targets.

```javascript
const pattern = new RegExp(`^${RegExp.escape(userInput)}$`);
```

### 60. What is the Temporal API, and how does it differ from `Date`?

Temporal provides separate types for instants, zoned date-times, calendar dates, plain times, and durations. Compared with `Date`, it makes time zones explicit, avoids mutable date objects, and supports nanosecond precision. Runtime support is still uneven, so check compatibility or use an approved polyfill before relying on it in production.

### 61. What are `using` and `await using` declarations?

They provide scope-based resource cleanup. `using` disposes a value with `Symbol.dispose` when its block exits; `await using` supports asynchronous disposal with `Symbol.asyncDispose`. Cleanup runs when leaving the scope, including on exceptions. These are relatively new and not supported by every target runtime, so verify availability or compiler support.

### 62. What useful features were added in ES2022 to ES2025?

| Feature | What it does |
|---------|--------------|
| `Array.prototype.at()` | Index from the end: `arr.at(-1)` |
| `Object.hasOwn(obj, key)` | Safer replacement for `obj.hasOwnProperty(key)` |
| `structuredClone()` | Built-in deep copy |
| `Array.prototype.findLast()`, `findLastIndex()` | Search from the end |
| `toSorted()`, `toReversed()`, `toSpliced()`, `with()` | Non-mutating array methods (ES2023) |
| Error `cause` | `new Error('msg', { cause: err })` |
| Top-level `await` | Use `await` at the top of an ES module |
| Private class fields and methods (`#x`) | True encapsulation |
| `Promise.withResolvers()` | Create a promise with externally accessible `resolve`/`reject` |
| `Object.groupBy()`, `Map.groupBy()` | Group items by key |
| `String.prototype.replaceAll()`, `isWellFormed()` | String helpers |
| Logical assignment `??=`, `\|\|=`, `&&=` | `user.name ??= 'Anonymous'` |
| Numeric separators | `1_000_000` |

### 63. What is the difference between `Map` and a plain object, and `WeakMap` and `Map`?

| | Object | Map | WeakMap |
|---|--------|-----|---------|
| Key types | String or Symbol | Any value | Objects (and non-registered symbols) only |
| Order | Insertion order for string keys (integer-like keys come first, sorted) | Insertion order | Not iterable |
| Size | Manual (`Object.keys(o).length`) | `map.size` | None |
| Prototype keys | Inherits (`toString`), so `Object.create(null)` is safer | None | None |
| Garbage collection | Normal | Keys are strongly held | Keys held weakly |
| Performance for frequent add and delete | Not designed for it | Optimized | Optimized |

## Conclusion

These JavaScript interview questions cover fundamental concepts to advanced features, including ES6+ syntax, asynchronous programming, modern JavaScript patterns, and performance optimization. Understanding these concepts will help you excel in JavaScript interviews and build robust, efficient applications.

Key areas covered include:
- **Core JavaScript**: Variables, functions, objects, arrays
- **ES6+ Features**: Classes, modules, destructuring, template literals
- **Asynchronous Programming**: Promises, async/await, event loop
- **Advanced Concepts**: Proxies, symbols, generators, decorators, polyfills
- **Performance**: Engine optimization, memory management
- **Modern Patterns**: Web Workers, async iterators, tagged templates
- **Modern Built-ins**: Set operations, grouping, iterator helpers, promise helpers, Temporal, and resource management
- **Browser Storage**: Cookies, localStorage, sessionStorage, and web storage APIs
- **Security**: SQL Injection prevention, XSS protection, and security best practices
- **Compatibility**: Polyfills and feature detection for browser support
