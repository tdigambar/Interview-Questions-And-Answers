# JavaScript Interview Questions and Answers

Core-language interview questions for frontend and full-stack roles: types, scope, closures, `this`, prototypes and classes, ES6+ syntax, modules, error handling and modern built-ins. Asynchronous JavaScript and browser APIs have their own guides, and coding exercises are in `programs.md`.

**Related:** [Asynchronous JavaScript](async.md) | [Browser APIs](browser-apis.md) | [Programming problems](programs.md)

## Guides

| Guide | What it covers | Questions |
|-------|----------------|-----------|
| [Core language](#fundamentals) (this page) | Types, scope, hoisting, closures, `this`, prototypes and classes, ES6+ syntax, modules, error handling, modern built-ins | 46 |
| [Asynchronous JavaScript](async.md) | Callbacks, promises, async/await, event loop and microtasks, generators and async iterators, AbortController, unhandled rejections | 9 |
| [Browser APIs](browser-apis.md) | DOM events, delegation, debouncing and throttling, cookies and web storage, Web Workers, XSS basics | 6 |
| [Programming problems](programs.md) | Coding exercises with solutions: strings, arrays, objects, functions, async utilities, output puzzles (algorithm problems link to the [DSA guide](../dsa/README.md)) | 48 problems, plus 12 links to the DSA guide |

## Table of Contents

- [Fundamentals](#fundamentals)
  - [1. What is JavaScript?](#1-what-is-javascript)
  - [2. What are the different data types in JavaScript?](#2-what-are-the-different-data-types-in-javascript)
  - [3. What is the difference between `var`, `let`, and `const`?](#3-what-is-the-difference-between-var-let-and-const)
  - [4. What is scope, lexical scope and the scope chain?](#4-what-is-scope-lexical-scope-and-the-scope-chain)
  - [5. What is hoisting in JavaScript?](#5-what-is-hoisting-in-javascript)
  - [6. What is the difference between `==` and `===`?](#6-what-is-the-difference-between--and-)
  - [7. What are truthy and falsy values, and how does type coercion work?](#7-what-are-truthy-and-falsy-values-and-how-does-type-coercion-work)
  - [8. What is the difference between `null` and `undefined`?](#8-what-is-the-difference-between-null-and-undefined)
  - [9. What is strict mode?](#9-what-is-strict-mode)
- [Functions, Closures and `this`](#functions-closures-and-this)
  - [10. What are functions in JavaScript?](#10-what-are-functions-in-javascript)
  - [11. What are higher-order functions?](#11-what-are-higher-order-functions)
  - [12. What are closures in JavaScript?](#12-what-are-closures-in-javascript)
  - [13. What is an IIFE and why was it used?](#13-what-is-an-iife-and-why-was-it-used)
  - [14. What is the `this` keyword in JavaScript?](#14-what-is-the-this-keyword-in-javascript)
  - [15. What is the difference between `call`, `apply`, and `bind`?](#15-what-is-the-difference-between-call-apply-and-bind)
  - [16. What are currying, partial application and memoization?](#16-what-are-currying-partial-application-and-memoization)
- [Objects, Arrays and Copying](#objects-arrays-and-copying)
  - [17. What are arrays and how do you manipulate them?](#17-what-are-arrays-and-how-do-you-manipulate-them)
  - [18. What are objects in JavaScript?](#18-what-are-objects-in-javascript)
  - [19. What is destructuring in JavaScript?](#19-what-is-destructuring-in-javascript)
  - [20. What is the difference between `for...in`, `for...of` and `forEach`?](#20-what-is-the-difference-between-forin-forof-and-foreach)
  - [21. Explain immutability and why it matters](#21-explain-immutability-and-why-it-matters)
  - [22. What is the difference between `Object.freeze`, `Object.seal` and `Object.preventExtensions`?](#22-what-is-the-difference-between-objectfreeze-objectseal-and-objectpreventextensions)
  - [23. What is the difference between shallow and deep copying?](#23-what-is-the-difference-between-shallow-and-deep-copying)
  - [24. What are the JSON pitfalls interviewers ask about?](#24-what-are-the-json-pitfalls-interviewers-ask-about)
- [Prototypes and Classes](#prototypes-and-classes)
  - [25. What is prototypal inheritance in JavaScript?](#25-what-is-prototypal-inheritance-in-javascript)
  - [26. What is the `new` keyword doing?](#26-what-is-the-new-keyword-doing)
  - [27. What is the difference between `Object.create()` and `new` operator?](#27-what-is-the-difference-between-objectcreate-and-new-operator)
  - [28. What are classes in JavaScript?](#28-what-are-classes-in-javascript)
  - [29. What are decorators in JavaScript, and are they standard?](#29-what-are-decorators-in-javascript-and-are-they-standard)
- [ES6+ Syntax, Modules and Symbols](#es6-syntax-modules-and-symbols)
  - [30. What are template literals and tagged template literals?](#30-what-are-template-literals-and-tagged-template-literals)
  - [31. What are modules in JavaScript?](#31-what-are-modules-in-javascript)
  - [32. What do optional chaining and nullish coalescing do?](#32-what-do-optional-chaining-and-nullish-coalescing-do)
  - [33. What are symbols in JavaScript?](#33-what-are-symbols-in-javascript)
  - [34. What are proxies in JavaScript?](#34-what-are-proxies-in-javascript)
- [Collections](#collections)
  - [35. When should you use `Map` and `Set` instead of objects and arrays, and how does `WeakMap` differ?](#35-when-should-you-use-map-and-set-instead-of-objects-and-arrays-and-how-does-weakmap-differ)
  - [36. What are WeakMap and WeakSet?](#36-what-are-weakmap-and-weakset)
  - [37. What do `Object.groupBy()` and `Map.groupBy()` do?](#37-what-do-objectgroupby-and-mapgroupby-do)
  - [38. What set operations are available on `Set`?](#38-what-set-operations-are-available-on-set)
- [Error Handling](#error-handling)
  - [39. How do you create custom errors and handle errors properly?](#39-how-do-you-create-custom-errors-and-handle-errors-properly)
- [Engines and Compatibility](#engines-and-compatibility)
  - [40. What are JavaScript engines and how do they work?](#40-what-are-javascript-engines-and-how-do-they-work)
  - [41. What are Polyfills and how do you implement them?](#41-what-are-polyfills-and-how-do-you-implement-them)
- [Modern Built-ins](#modern-built-ins)
  - [42. What are iterator helpers, and when would you use `Array.fromAsync()`?](#42-what-are-iterator-helpers-and-when-would-you-use-arrayfromasync)
  - [43. Why use `RegExp.escape()`?](#43-why-use-regexpescape)
  - [44. What is the Temporal API, and how does it differ from `Date`?](#44-what-is-the-temporal-api-and-how-does-it-differ-from-date)
  - [45. What are `using` and `await using` declarations?](#45-what-are-using-and-await-using-declarations)
  - [46. What useful features were added in ES2022 to ES2025?](#46-what-useful-features-were-added-in-es2022-to-es2025)

## Fundamentals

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

### 4. What is scope, lexical scope and the scope chain?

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

### 5. What is hoisting in JavaScript?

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

### 6. What is the difference between `==` and `===`?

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

### 7. What are truthy and falsy values, and how does type coercion work?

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

### 8. What is the difference between `null` and `undefined`?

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

### 9. What is strict mode?

`'use strict'` (automatic in ES modules and class bodies) turns silent errors into thrown errors. Assigning to an undeclared variable throws `ReferenceError` instead of creating a global, writing to a read-only property throws, duplicate parameter names are a `SyntaxError`, `this` is `undefined` in plain function calls instead of the global object, and `with` is disallowed.

## Functions, Closures and `this`

### 10. What are functions in JavaScript?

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

### 11. What are higher-order functions?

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

### 12. What are closures in JavaScript?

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

### 13. What is an IIFE and why was it used?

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

### 14. What is the `this` keyword in JavaScript?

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

### 15. What is the difference between `call`, `apply`, and `bind`?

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
- A common interview task is to implement `bind` or `call` yourself (see [polyfills](#41-what-are-polyfills-and-how-do-you-implement-them) and [programs.md: Implement call, apply, and bind](programs.md#67-implement-call-apply-and-bind)).

**When to Use Each:**

- **Use `call()`**: When you need immediate execution with a few known arguments
- **Use `apply()`**: When you need immediate execution with arguments in an array
- **Use `bind()`**: When you need to create a new function with fixed `this` context (event handlers, callbacks, partial application)

### 16. What are currying, partial application and memoization?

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

Full versions with edge cases are in [programs.md: Curry](programs.md#63-curry) and [Memoize](programs.md#64-memoize).

## Objects, Arrays and Copying

### 17. What are arrays and how do you manipulate them?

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

### 18. What are objects in JavaScript?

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

### 19. What is destructuring in JavaScript?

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

### 20. What is the difference between `for...in`, `for...of` and `forEach`?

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

### 21. Explain immutability and why it matters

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

Spread and `Object.assign` copy only one level, so nested objects are still shared. Use `structuredClone()` for a full copy (see [shallow vs deep copying](#23-what-is-the-difference-between-shallow-and-deep-copying)), or update each nested level, or use Immer. See also [`Object.freeze`, `seal` and `preventExtensions`](#22-what-is-the-difference-between-objectfreeze-objectseal-and-objectpreventextensions).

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

### 22. What is the difference between `Object.freeze`, `Object.seal` and `Object.preventExtensions`?

| Method | Add properties | Delete properties | Change values |
|--------|---------------|-------------------|---------------|
| `Object.preventExtensions(o)` | No | Yes | Yes |
| `Object.seal(o)` | No | No | Yes |
| `Object.freeze(o)` | No | No | No |

All three are shallow, and violations fail silently in sloppy mode and throw `TypeError` in strict mode. `const` only stops reassigning the variable.

### 23. What is the difference between shallow and deep copying?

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

// Modifying nested object
shallow1.address.city = "LA"; // Affects original
deepBest.address.city = "LA";    // Doesn't affect original
```

Writing a deep clone by hand (handling `Date`, `Map`, `Set` and circular references) is a common exercise: see [programs.md: Deep Clone](programs.md#42-deep-clone). For immutable updates without copying everything, see [immutability](#21-explain-immutability-and-why-it-matters).

### 24. What are the JSON pitfalls interviewers ask about?

- `JSON.stringify` drops `undefined`, functions and symbols from objects, turns them into `null` inside arrays, converts `NaN` and `Infinity` to `null`, turns `Date` into an ISO string, and throws on `BigInt` and circular references.
- `JSON.parse` returns strings for dates. Use a reviver function if you need `Date` objects.
- `JSON.stringify(obj, null, 2)` pretty-prints. A `toJSON()` method customizes serialization.
- Parse untrusted JSON inside `try/catch`.

## Prototypes and Classes

### 25. What is prototypal inheritance in JavaScript?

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

### 26. What is the `new` keyword doing?

`new Foo(args)` performs four steps: it creates an empty object whose prototype is `Foo.prototype`, calls `Foo` with `this` set to that object, uses the object returned by the constructor if it returns an object (otherwise the new object), and returns it.

```javascript
function myNew(Constructor, ...args) {
    const obj = Object.create(Constructor.prototype);
    const result = Constructor.apply(obj, args);
    return result instanceof Object ? result : obj;
}
```

Arrow functions and methods defined with shorthand syntax cannot be used with `new`.

### 27. What is the difference between `Object.create()` and `new` operator?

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

### 28. What are classes in JavaScript?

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

### 29. What are decorators in JavaScript, and are they standard?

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

## ES6+ Syntax, Modules and Symbols

### 30. What are template literals and tagged template literals?

**Template literals** are string literals written with backticks. They allow embedded expressions (`${...}`) and multi-line strings.

```javascript
const name = "John";
const age = 30;
const message = `Hello, my name is ${name} and I am ${age} years old`;

const multiLine = `
    This is a
    multi-line
    string
`;

const a = 5;
const b = 10;
const calculation = `${a} + ${b} = ${a + b}`; // "5 + 10 = 15"
```

**Tagged template literals** pass the template to a function (the *tag*). The tag receives an array of the literal string parts and then each interpolated value as separate arguments, and it can return any value, not only a string.

```javascript
function myTag(strings, ...values) {
    console.log(strings); // [ 'Hello ', ', you are ', ' years old' ]
    console.log(values);  // [ 'John', 30 ]
    return 'Processed result';
}
myTag`Hello ${name}, you are ${age} years old`;

// Wrap interpolated values
function highlight(strings, ...values) {
    return strings.reduce((result, str, i) => {
        return result + str + (i < values.length ? `<mark>${values[i]}</mark>` : '');
    }, '');
}
highlight`Hello ${name}, you are ${age} years old`;
// "Hello <mark>John</mark>, you are <mark>30</mark> years old"

// Build a parameterized query: values become parameters, not part of the SQL text
function sql(strings, ...values) {
    return { query: strings.join('?'), params: values };
}
const userId = 123;
sql`SELECT * FROM users WHERE id = ${userId}`;
// { query: "SELECT * FROM users WHERE id = ?", params: [ 123 ] }

// Escape HTML in interpolated values
function html(strings, ...values) {
    return strings.reduce((result, str, i) => {
        const value = i < values.length
            ? String(values[i]).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            : '';
        return result + str + value;
    }, '');
}
html`<div>${'<script>alert("xss")</script>'}</div>`;
// '<div>&lt;script&gt;alert("xss")&lt;/script&gt;</div>'
```

`strings.raw` and the built-in `String.raw` tag give the unprocessed text, so backslashes are not interpreted as escape sequences (`` String.raw`C:\new\table` `` keeps `\n` and `\t` as typed). Libraries such as styled-components and `graphql-tag` use tagged templates.

### 31. What are modules in JavaScript?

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

### 32. What do optional chaining and nullish coalescing do?

Optional chaining (`?.`) safely accesses a property or calls a method when the value to its left might be `null` or `undefined`; the chain then evaluates to `undefined`. Nullish coalescing (`??`) supplies a fallback only for `null` or `undefined`, unlike `||`, which also replaces valid falsy values such as `0`, `false`, and an empty string.

```javascript
const city = user?.address?.city ?? "Unknown";
const quantity = inputQuantity ?? 1; // Keeps 0 if it was provided
```

### 33. What are symbols in JavaScript?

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

### 34. What are proxies in JavaScript?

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

## Collections

### 35. When should you use `Map` and `Set` instead of objects and arrays, and how does `WeakMap` differ?

Use a `Map` for key-value data when keys may be any value or when you need map-specific iteration and size behavior. Use a `Set` when values must be unique and membership checks are frequent. Objects are often best for records with known string or symbol keys. Arrays are best for ordered sequences where duplicates are meaningful.

```javascript
const unique = [...new Set([1, 2, 2, 3])];   // [1, 2, 3]

const counts = new Map();
for (const word of ['a', 'b', 'a']) counts.set(word, (counts.get(word) ?? 0) + 1);
counts.size;                                 // 2
```

| | Object | Map | WeakMap |
|---|--------|-----|---------|
| Key types | String or Symbol | Any value | Objects (and non-registered symbols) only |
| Order | Insertion order for string keys (integer-like keys come first, sorted) | Insertion order | Not iterable |
| Size | Manual (`Object.keys(o).length`) | `map.size` | None |
| Prototype keys | Inherits (`toString`), so `Object.create(null)` is safer | None | None |
| Garbage collection | Normal | Keys are strongly held | Keys held weakly |
| Performance for frequent add and delete | Not designed for it | Optimized | Optimized |

Use `WeakMap` and `WeakSet` to attach data to objects without keeping them alive (see [WeakMap and WeakSet](#36-what-are-weakmap-and-weakset)).

### 36. What are WeakMap and WeakSet?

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

### 37. What do `Object.groupBy()` and `Map.groupBy()` do?

They group iterable values by a callback result. `Object.groupBy()` creates a null-prototype object with string or symbol keys; `Map.groupBy()` keeps arbitrary keys such as objects. Both return arrays containing the original element references, not copies.

```javascript
const byStatus = Object.groupBy(orders, order => order.status);
const byOwner = Map.groupBy(tasks, task => task.owner);
```

### 38. What set operations are available on `Set`?

Modern `Set` includes `union()`, `intersection()`, `difference()`, `symmetricDifference()`, `isSubsetOf()`, `isSupersetOf()`, and `isDisjointFrom()`. These return a new set or a boolean and accept set-like inputs. Check target-runtime support when supporting older environments.

## Error Handling

### 39. How do you create custom errors and handle errors properly?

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

## Engines and Compatibility

### 40. What are JavaScript engines and how do they work?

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

### 41. What are Polyfills and how do you implement them?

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

Worked examples of `Array.prototype.includes`, `Object.assign` and `String.prototype.startsWith` polyfills are in [programs.md: Small Polyfills](programs.md#69-small-polyfills-includes-objectassign-and-startswith). Polyfills for `bind`, `map` and `reduce` are in [6.7](programs.md#67-implement-call-apply-and-bind) and [6.8](programs.md#68-array-map-filter-and-reduce-polyfills).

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

**Interview exercise:** implement `Function.prototype.bind` ([programs.md 6.7](programs.md#67-implement-call-apply-and-bind)), `Promise.all` ([7.2](programs.md#72-promiseall-allsettled-race-and-any)), `Array.prototype.map` or `reduce` ([6.8](programs.md#68-array-map-filter-and-reduce-polyfills)), `debounce` ([6.5](programs.md#65-debounce-leading-trailing-cancel-flush)) and `flat` ([2.10](programs.md#210-flatten-a-nested-array)) from scratch.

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

## Modern Built-ins

### 42. What are iterator helpers, and when would you use `Array.fromAsync()`?

Iterator helpers such as `map()`, `filter()`, `take()`, and `toArray()` process iterator values lazily, which can avoid intermediate arrays and can work with large or unbounded sequences. `Array.fromAsync()` collects an async iterable, iterable, or array-like value into a promise of an array. It consumes values sequentially; `Promise.all()` is usually the better choice when independent promises should run concurrently.

### 43. Why use `RegExp.escape()`?

`RegExp.escape(text)` safely escapes text intended to be inserted as a literal part of a dynamically constructed regular expression. Hand-written replacements often miss edge cases, so use the built-in where supported or a vetted polyfill for older targets.

```javascript
const pattern = new RegExp(`^${RegExp.escape(userInput)}$`);
```

### 44. What is the Temporal API, and how does it differ from `Date`?

Temporal provides separate types for instants, zoned date-times, calendar dates, plain times, and durations. Compared with `Date`, it makes time zones explicit, avoids mutable date objects, and supports nanosecond precision. Runtime support is still uneven, so check compatibility or use an approved polyfill before relying on it in production.

### 45. What are `using` and `await using` declarations?

They provide scope-based resource cleanup. `using` disposes a value with `Symbol.dispose` when its block exits; `await using` supports asynchronous disposal with `Symbol.asyncDispose`. Cleanup runs when leaving the scope, including on exceptions. These are relatively new and not supported by every target runtime, so verify availability or compiler support.

### 46. What useful features were added in ES2022 to ES2025?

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
