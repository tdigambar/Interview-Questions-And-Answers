# TypeScript Interview Questions and Answers

A study guide for TypeScript interviews, organized from fundamentals to advanced type-system and tooling topics. Code samples were compiled with `tsc --noEmit` under `strict` and `noUncheckedIndexedAccess`.

Version context (December 2026): TypeScript 6.0 (March 2026) was the last release built on the JavaScript codebase. TypeScript 7.0 (July 2026) is the native Go port, and the `typescript` package on npm now ships the native `tsc`. See [question 43](#43-what-is-the-native-typescript-compiler-typescript-7-and-how-do-you-migrate) for details. Language features below are available in TypeScript 5.x and later unless noted.

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What is TypeScript, and what does it check?](#1-what-is-typescript-and-what-does-it-check)
  - [2. What are the basic types in TypeScript?](#2-what-are-the-basic-types-in-typescript)
  - [3. What is type inference, and when should you annotate?](#3-what-is-type-inference-and-when-should-you-annotate)
  - [4. What is the difference between `interface` and `type`?](#4-what-is-the-difference-between-interface-and-type)
  - [5. What is the difference between `any`, `unknown`, and `never`?](#5-what-is-the-difference-between-any-unknown-and-never)
  - [6. How do arrays and tuples differ?](#6-how-do-arrays-and-tuples-differ)
  - [7. What are union and intersection types?](#7-what-are-union-and-intersection-types)
  - [8. What are literal types, widening, and `as const`?](#8-what-are-literal-types-widening-and-as-const)
  - [9. Should you use `enum`, a union of literals, or an `as const` object?](#9-should-you-use-enum-a-union-of-literals-or-an-as-const-object)
  - [10. What is the difference between `readonly` and `const`?](#10-what-is-the-difference-between-readonly-and-const)
  - [11. How does TypeScript handle optional properties, `undefined`, and `null`?](#11-how-does-typescript-handle-optional-properties-undefined-and-null)
  - [12. What is structural typing, and what are excess property checks?](#12-what-is-structural-typing-and-what-are-excess-property-checks)
  - [13. How do you type functions, optional parameters, and overloads?](#13-how-do-you-type-functions-optional-parameters-and-overloads)
  - [14. What are type assertions and the non-null assertion? When are they safe?](#14-what-are-type-assertions-and-the-non-null-assertion-when-are-they-safe)
- [Intermediate Level](#intermediate-level)
  - [15. What are generics, and how do constraints work?](#15-what-are-generics-and-how-do-constraints-work)
  - [16. What do `keyof`, `typeof`, and indexed access types do?](#16-what-do-keyof-typeof-and-indexed-access-types-do)
  - [17. What are the most important built-in utility types?](#17-what-are-the-most-important-built-in-utility-types)
  - [18. How does type narrowing work, and what are type guards?](#18-how-does-type-narrowing-work-and-what-are-type-guards)
  - [19. What are discriminated unions, and how do you check exhaustiveness with `never`?](#19-what-are-discriminated-unions-and-how-do-you-check-exhaustiveness-with-never)
  - [20. What are assertion functions?](#20-what-are-assertion-functions)
  - [21. What does the `satisfies` operator do, and how is it different from a type annotation or `as`?](#21-what-does-the-satisfies-operator-do-and-how-is-it-different-from-a-type-annotation-or-as)
  - [22. What is declaration merging and module augmentation?](#22-what-is-declaration-merging-and-module-augmentation)
  - [23. How do classes work in TypeScript?](#23-how-do-classes-work-in-typescript)
  - [24. How do you type asynchronous code and errors?](#24-how-do-you-type-asynchronous-code-and-errors)
  - [25. What are index signatures, `Record`, and `noUncheckedIndexedAccess`?](#25-what-are-index-signatures-record-and-nouncheckedindexedaccess)
  - [26. How do ES modules, `import type`, and `verbatimModuleSyntax` work?](#26-how-do-es-modules-import-type-and-verbatimmodulesyntax-work)
  - [27. What is `moduleResolution`, and which setting should you use?](#27-what-is-moduleresolution-and-which-setting-should-you-use)
  - [28. How do declaration files (`.d.ts`) and `@types` packages work?](#28-how-do-declaration-files-dts-and-types-packages-work)
  - [29. Which `tsconfig.json` options matter most?](#29-which-tsconfigjson-options-matter-most)
  - [30. How do you type a React component?](#30-how-do-you-type-a-react-component)
- [Advanced Level](#advanced-level)
  - [31. What are conditional types, and what is distribution?](#31-what-are-conditional-types-and-what-is-distribution)
  - [32. What does `infer` do?](#32-what-does-infer-do)
  - [33. What are mapped types, key remapping, and modifiers?](#33-what-are-mapped-types-key-remapping-and-modifiers)
  - [34. What are template literal types?](#34-what-are-template-literal-types)
  - [35. How do recursive types work, and what are the limits?](#35-how-do-recursive-types-work-and-what-are-the-limits)
  - [36. What are branded (opaque) types?](#36-what-are-branded-opaque-types)
  - [37. What is variance, and how do `strictFunctionTypes`, `in`, and `out` relate?](#37-what-is-variance-and-how-do-strictfunctiontypes-in-and-out-relate)
  - [38. How do you validate data at runtime with Zod?](#38-how-do-you-validate-data-at-runtime-with-zod)
  - [39. How do decorators work in TypeScript today?](#39-how-do-decorators-work-in-typescript-today)
  - [40. What is the `using` declaration, and how does explicit resource management work?](#40-what-is-the-using-declaration-and-how-does-explicit-resource-management-work)
  - [41. What are `const` type parameters and `NoInfer`?](#41-what-are-const-type-parameters-and-noinfer)
  - [42. How do you keep TypeScript builds and editors fast?](#42-how-do-you-keep-typescript-builds-and-editors-fast)
  - [43. What is the native TypeScript compiler (TypeScript 7), and how do you migrate?](#43-what-is-the-native-typescript-compiler-typescript-7-and-how-do-you-migrate)
  - [44. Can Node run TypeScript directly?](#44-can-node-run-typescript-directly)
  - [45. How do you test types?](#45-how-do-you-test-types)
  - [46. Where can TypeScript's type system be unsound, and how do you defend against it?](#46-where-can-typescripts-type-system-be-unsound-and-how-do-you-defend-against-it)
- [Related Topics](#related-topics)

---

## Basic Level

### 1. What is TypeScript, and what does it check?

TypeScript is a statically typed superset of JavaScript. The compiler (`tsc`) type-checks code and then erases the types, producing plain JavaScript. Types exist only at compile time, so they cannot be inspected at runtime.

Benefits: errors found before execution, editor completion and safe refactoring, and types that document intent. Limits: TypeScript does not validate data that arrives at runtime (JSON, form input, API responses). Use a runtime validator for that (see [question 38](#38-how-do-you-validate-data-at-runtime-with-zod)).

---

### 2. What are the basic types in TypeScript?

| Type | Meaning |
| --- | --- |
| `string`, `number`, `boolean` | Primitives |
| `bigint`, `symbol` | Other primitives |
| `null`, `undefined` | Absence of a value |
| `T[]` / `Array<T>` | Arrays |
| `[string, number]` | Tuples |
| `object` | Any non-primitive |
| `unknown` | Top type: anything can be assigned, nothing can be done without narrowing |
| `any` | Disables checking |
| `void` | A function that returns nothing useful |
| `never` | A value that cannot exist (throws forever, exhausted union) |

```typescript
const id: number = 1;
const tags: string[] = ["a", "b"];
const pair: [string, number] = ["age", 30];

function fail(message: string): never {
  throw new Error(message);
}
```

---

### 3. What is type inference, and when should you annotate?

TypeScript infers types from initializers, return statements, and context. Annotate where inference cannot help or where you want a stable contract: function parameters, exported function return types, and public API boundaries. Let inference work for local variables.

```typescript
const count = 3; // type 3 (literal, because const)
let name = "Ada"; // type string (widened, because let)

function add(a: number, b: number) {
  return a + b; // return type inferred as number
}

const handlers = [1, 2, 3].map((n) => n * 2); // n inferred as number
console.log(count, name, add(1, 2), handlers);
```

---

### 4. What is the difference between `interface` and `type`?

Both describe object shapes and are largely interchangeable for objects.

| | `interface` | `type` |
| --- | --- | --- |
| Object shapes | Yes | Yes |
| Unions, primitives, tuples, mapped/conditional types | No | Yes |
| Extension | `extends` | Intersection `&` |
| Declaration merging | Yes | No (duplicate identifier error) |
| `implements` by a class | Yes | Yes, if it is an object type |

```typescript
interface User {
  name: string;
}
interface User {
  age: number; // merged: User now has name and age
}

type Id = string | number; // only a type alias can name a union
type Admin = User & { role: "admin" };

const admin: Admin = { name: "Ada", age: 36, role: "admin" };
const id: Id = 1;
console.log(admin, id);
```

Practical rule: use `interface` for public object contracts that others may extend, and `type` for unions, tuples, and computed types. Pick one convention per codebase.

---

### 5. What is the difference between `any`, `unknown`, and `never`?

- `any` turns off type checking for a value. It spreads silently.
- `unknown` is the type-safe top type. You must narrow it before use.
- `never` is the bottom type. Nothing is assignable to it, and it is assignable to everything.

```typescript
function parse(input: unknown): string {
  if (typeof input === "string") return input.toUpperCase();
  if (typeof input === "number") return input.toFixed(2);
  throw new TypeError("unsupported input");
}

const loose: any = JSON.parse("{}");
loose.anything.goes(); // compiles, fails at runtime if wrong

// @ts-expect-error: unknown must be narrowed first
const bad: string = (JSON.parse("1") as unknown).toString();
console.log(parse("a"), bad);
```

Prefer `unknown` for values of uncertain type. Under `strict`, `catch (e)` variables are `unknown` (`useUnknownInCatchVariables`). `JSON.parse` and `response.json()` return `any`, so assign the result to `unknown` and validate it.

---

### 6. How do arrays and tuples differ?

An array has a variable length of one element type. A tuple has a fixed shape with a type per position. Tuples can have optional elements, rest elements, and labels, and can be `readonly`.

```typescript
const nums: number[] = [1, 2, 3];
const point: [x: number, y: number] = [10, 20];
const entry: readonly [string, number] = ["a", 1];
const withRest: [string, ...number[]] = ["total", 1, 2, 3];

const [x, y] = point;
console.log(nums, x, y, entry, withRest);
```

---

### 7. What are union and intersection types?

A union (`A | B`) is a value that is one of the members. An intersection (`A & B`) is a value that satisfies all members.

```typescript
type Status = "idle" | "loading" | "error";
type Id = string | number;

type Person = { name: string };
type Employee = { employeeId: number };
type Staff = Person & Employee;

const staff: Staff = { name: "John", employeeId: 123 };
const status: Status = "idle";
const id: Id = "x1";
console.log(staff, status, id);
```

You can only access members common to every union member until you narrow. Intersecting incompatible primitives (`string & number`) gives `never`.

---

### 8. What are literal types, widening, and `as const`?

A literal type is a single value (`"GET"`, `42`). `let` widens literals to their base type, while `const` keeps them. `as const` freezes an expression to its narrowest, `readonly` type.

```typescript
const ROLES = ["admin", "user", "guest"] as const;
type Role = (typeof ROLES)[number]; // "admin" | "user" | "guest"

const config = { retries: 3, mode: "fast" } as const;
// config.retries is the literal 3 and is readonly

function setRole(role: Role) {
  console.log(role, config.mode);
}
setRole("admin");
```

---

### 9. Should you use `enum`, a union of literals, or an `as const` object?

Enums are one of the few TypeScript features that emit runtime code, so they are not "just types". Trade-offs:

- Enums emit a runtime object, and numeric enums also emit a reverse mapping (Enum[0] returns the name). String enums are nominal: a plain string literal is not assignable to them.
- const enum is inlined at compile time, but it complicates per-file transpilers (isolatedModules) and library publishing, so most teams avoid it.
- Enums are not erasable syntax. They are rejected by `erasableSyntaxOnly` and by Node's built-in type stripping (see [question 44](#44-can-node-run-typescript-directly)).

A union of literals or an `as const` object is erasable and tree-shakes well:

```typescript
export const Status = {
  Active: "active",
  Disabled: "disabled",
} as const;

export type Status = (typeof Status)[keyof typeof Status]; // "active" | "disabled"

function label(s: Status): string {
  return s === Status.Active ? "On" : "Off";
}
console.log(label("active"), label(Status.Disabled));
```

Enums are still valid when an existing codebase or generated code uses them. Prefer the `as const` pattern for new code.

---

### 10. What is the difference between `readonly` and `const`?

`const` stops a variable from being reassigned. `readonly` stops a property or array from being modified through that type. Both are compile-time only. `readonly` does not freeze the object at runtime (use `Object.freeze` for that), and it is shallow.

```typescript
const arr = [1, 2, 3];
arr.push(4); // allowed: const does not make the array immutable

const ro: readonly number[] = [1, 2, 3];
// @ts-expect-error: push does not exist on readonly arrays
ro.push(4);

interface User {
  readonly id: number;
  name: string;
}
const user: User = { id: 1, name: "Alice" };
// @ts-expect-error: id is readonly
user.id = 2;
user.name = "Bob";
console.log(arr, ro, user);
```

---

### 11. How does TypeScript handle optional properties, `undefined`, and `null`?

With `strictNullChecks` (part of `strict`), `null` and `undefined` are separate types, so you must handle them. An optional property `p?: T` has type `T | undefined`.

```typescript
interface Profile {
  name: string;
  nickname?: string;
}

function display(p: Profile): string {
  return p.nickname ?? p.name; // ?? only falls back for null/undefined
}

function length(s: string | null): number {
  return s?.length ?? 0; // optional chaining
}
console.log(display({ name: "Ada" }), length(null));
```

Use `??` instead of `||` when `0`, `""`, or `false` are valid values. The option `exactOptionalPropertyTypes` distinguishes "missing" from "explicitly `undefined`".

---

### 12. What is structural typing, and what are excess property checks?

TypeScript compares types by shape, not by name. A value is assignable if it has at least the required members. Fresh object literals are an exception: extra properties are flagged to catch typos.

```typescript
interface Point {
  x: number;
  y: number;
}
const p3 = { x: 1, y: 2, z: 3 };
const ok: Point = p3; // fine: not a fresh literal

// @ts-expect-error: excess property check applies to object literals
const bad: Point = { x: 1, y: 2, z: 3 };
console.log(ok, bad);
```

Because types are structural, two unrelated types with the same shape are interchangeable. Use branding ([question 36](#36-what-are-branded-opaque-types)) when you need nominal behavior.

---

### 13. How do you type functions, optional parameters, and overloads?

```typescript
function greet(name: string, greeting = "Hello"): string {
  return `${greeting}, ${name}`;
}

type Callback = (err: Error | null, value?: string) => void;

// Overloads: signatures first, one implementation last
function toArray(value: string): string[];
function toArray(value: number): number[];
function toArray(value: string | number): (string | number)[] {
  return [value];
}

const a = toArray("x"); // string[]
console.log(greet("Ada"), a);
const cb: Callback = () => {};
cb(null);
```

Prefer a union or a generic over overloads when one signature can express the relationship. The implementation signature is not visible to callers.

---

### 14. What are type assertions and the non-null assertion? When are they safe?

`value as T` tells the compiler to trust you. It performs no runtime check, so a wrong assertion causes runtime errors. `x!` removes `null | undefined` from `x` the same way.

```typescript
const input = document.getElementById("name") as HTMLInputElement | null;

function first(items: string[]): string {
  const f = items[0]; // string | undefined under noUncheckedIndexedAccess
  if (f === undefined) throw new Error("empty");
  return f; // narrowing is safer than f!
}
console.log(input, first(["a"]));
```

Prefer narrowing, type guards, or validation over assertions. Assertions are acceptable at boundaries you have verified another way. `as unknown as T` is a red flag.

---

## Intermediate Level

### 15. What are generics, and how do constraints work?

Generics parameterize a type or function so one definition works for many types while preserving relationships between inputs and outputs. Use `extends` to constrain what `T` can be, and defaults to make parameters optional.

```typescript
function identity<T>(arg: T): T {
  return arg;
}

function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

interface ApiResponse<TData = unknown> {
  data: TData;
  status: number;
}

const r: ApiResponse<string[]> = { data: ["a"], status: 200 };
console.log(identity(1), longest("ab", "abc"), getProp({ a: 1 }, "a"), r);
```

Do not add a type parameter that appears only once in the signature. It adds nothing over the concrete type.

---

### 16. What do `keyof`, `typeof`, and indexed access types do?

```typescript
const user = { id: 1, name: "Ada", tags: ["x"] };

type User = typeof user; // type of a value
type UserKey = keyof User; // "id" | "name" | "tags"
type NameType = User["name"]; // string
type TagItem = User["tags"][number]; // string

function pluck<K extends UserKey>(k: K): User[K] {
  return user[k];
}
const n: NameType = "x";
const t: TagItem = "y";
const key: UserKey = "id";
console.log(pluck("id"), n, t, key);
```

---

### 17. What are the most important built-in utility types?

```typescript
interface User {
  id: number;
  name: string;
  email: string;
}

type Draft = Partial<User>; // all optional
type Full = Required<Draft>; // all required
type Preview = Pick<User, "id" | "name">;
type NoEmail = Omit<User, "email">;
type Frozen = Readonly<User>;
type RoleMap = Record<"admin" | "user", boolean>;

type Fn = (a: string, b: number) => Promise<boolean>;
type Args = Parameters<Fn>; // [a: string, b: number]
type Ret = ReturnType<Fn>; // Promise<boolean>
type Resolved = Awaited<Ret>; // boolean

type Mixed = string | number | null | undefined;
type Defined = NonNullable<Mixed>; // string | number
type OnlyStr = Extract<Mixed, string>; // string
type NotStr = Exclude<Mixed, string>; // number | null | undefined

declare const _t: [Draft, Full, Preview, NoEmail, Frozen, RoleMap, Args, Resolved, Defined, OnlyStr, NotStr];
```

`Omit` is not distributive over unions and accepts any string key, so it can hide typos. Use a stricter helper when that matters.

---

### 18. How does type narrowing work, and what are type guards?

Control-flow analysis narrows a type inside branches. Built-in narrowing includes `typeof`, `instanceof`, `in`, equality checks, truthiness, and discriminant checks. A user-defined type guard returns `x is T`.

```typescript
interface Cat {
  meow(): void;
}
interface Dog {
  bark(): void;
}

function isCat(animal: Cat | Dog): animal is Cat {
  return "meow" in animal;
}

function speak(animal: Cat | Dog) {
  if (isCat(animal)) animal.meow();
  else animal.bark();
}

function process(v: string | number | Date) {
  if (typeof v === "string") return v.toUpperCase();
  if (v instanceof Date) return v.toISOString();
  return v.toFixed(1);
}

// Since TypeScript 5.5, simple guards are inferred
const isString = (v: unknown) => typeof v === "string";
const onlyStrings = [1, "a", 2, "b"].filter(isString); // string[]
console.log(speak, process("a"), onlyStrings);
```

A type guard that returns the wrong answer is a lie the compiler cannot detect, so keep the check faithful to the type.

---

### 19. What are discriminated unions, and how do you check exhaustiveness with `never`?

A discriminated union has a shared literal property (the tag). Checking the tag narrows the union. Assigning the leftover value to `never` makes the compiler fail when a new variant is added but not handled.

```typescript
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number }
  | { kind: "rect"; width: number; height: number };

function assertNever(x: never): never {
  throw new Error(`Unhandled: ${JSON.stringify(x)}`);
}

function area(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.radius ** 2;
    case "square":
      return s.size ** 2;
    case "rect":
      return s.width * s.height;
    default:
      return assertNever(s); // error if a new kind is added and not handled
  }
}
console.log(area({ kind: "square", size: 2 }));
```

The same pattern models request state well: `{ status: "loading" } | { status: "success"; data: T } | { status: "error"; error: Error }`.

---

### 20. What are assertion functions?

An assertion function uses `asserts` in its return type. If it returns normally, the compiler narrows the argument for the rest of the scope.

```typescript
function assertIsString(v: unknown): asserts v is string {
  if (typeof v !== "string") throw new TypeError("expected string");
}

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

function run(x: unknown, y: number | null) {
  assertIsString(x);
  console.log(x.length); // x is string
  assert(y !== null, "y required");
  console.log(y.toFixed(0)); // y is number
}
run("a", 1);
```

Assertion functions must be called through an explicitly typed reference (a declared function or a variable with a type annotation).

---

### 21. What does the `satisfies` operator do, and how is it different from a type annotation or `as`?

`satisfies` checks that an expression matches a type without changing the inferred type of the expression. An annotation widens to the annotated type. `as` bypasses checking.

```typescript
type Colors = Record<string, string | [number, number, number]>;

const palette = {
  red: [255, 0, 0],
  green: "#00ff00",
} satisfies Colors;

palette.red.map((n) => n / 2); // still a tuple, not string | tuple
palette.green.toUpperCase(); // still a string

// @ts-expect-error: typo is caught by satisfies
const typo = { red: 1 } satisfies Colors;
console.log(palette, typo);
```

---

### 22. What is declaration merging and module augmentation?

Interfaces with the same name in the same scope merge, as do namespaces, and a namespace can merge with a class, function, or enum. This lets you extend existing types, including those from libraries, through module augmentation.

```typescript
// Extending a global
declare global {
  interface Window {
    appVersion: string;
  }
}

// Extending a module's types
declare module "node:http" {
  interface IncomingMessage {
    userId?: string;
  }
}

export {};
```

Type aliases do not merge. Augmentation only affects types, so you must still provide the runtime value yourself.

---

### 23. How do classes work in TypeScript?

TypeScript adds `public`, `protected`, `private` (compile-time only), `readonly`, `abstract`, `override`, and parameter properties. JavaScript's `#name` fields are truly private at runtime.

```typescript
abstract class Shape {
  abstract area(): number;
  describe(): string {
    return `area ${this.area()}`;
  }
}

class Circle extends Shape {
  readonly #secret = 42;
  constructor(public readonly radius: number) {
    super();
  }
  override area(): number {
    return Math.PI * this.radius ** 2 + this.#secret * 0;
  }
}

interface Printable {
  print(): void;
}
class Doc implements Printable {
  print() {}
}
console.log(new Circle(1).describe(), new Doc());
```

`implements` only checks that the class satisfies an interface. It does not inherit anything. Enable `noImplicitOverride` so `override` is required. Parameter properties are not erasable syntax (see [question 44](#44-can-node-run-typescript-directly)).

---

### 24. How do you type asynchronous code and errors?

```typescript
interface User {
  id: number;
  name: string;
}

async function fetchJson(url: string): Promise<unknown> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function loadAll(ids: number[]) {
  const results = await Promise.allSettled(ids.map((id) => fetchJson(`/api/users/${id}`)));
  return results.filter((r): r is PromiseFulfilledResult<unknown> => r.status === "fulfilled");
}

async function safe<T>(p: Promise<T>): Promise<[T, null] | [null, Error]> {
  try {
    return [await p, null];
  } catch (e) {
    return [null, e instanceof Error ? e : new Error(String(e))];
  }
}

declare const u: User;
console.log(u, loadAll, safe);
```

`catch` variables are `unknown` under `strict`, so narrow with `instanceof Error`. `fetch(...).json()` is untyped data, so validate it ([question 38](#38-how-do-you-validate-data-at-runtime-with-zod)) instead of asserting `as User`.

---

### 25. What are index signatures, `Record`, and `noUncheckedIndexedAccess`?

An index signature types an object with arbitrary keys. By default, indexing returns `T`, even though the key may be missing. `noUncheckedIndexedAccess` makes it `T | undefined`, which is more honest.

```typescript
const scores: Record<string, number> = { ada: 10 };
const s = scores["bob"]; // number | undefined with noUncheckedIndexedAccess
if (s !== undefined) console.log(s.toFixed(1));

const list = [1, 2, 3];
const firstItem = list[0]; // number | undefined
console.log(firstItem?.toFixed(0));

const m = new Map<string, number>(); // Map is often better than a dictionary object
console.log(m.get("x") ?? 0);
```

`noUncheckedIndexedAccess` is not part of `strict`. Enable it explicitly.

---

### 26. How do ES modules, `import type`, and `verbatimModuleSyntax` work?

`import type` is erased entirely. With `verbatimModuleSyntax` (TypeScript 5.0), imports and exports are emitted as you write them, and type-only imports must be marked with `type`. This is predictable and works with per-file transpilers.

```typescript
import type { Server } from "node:http";
import { createServer, type IncomingMessage } from "node:http";

export type { Server };
export function make(handler: (req: IncomingMessage) => void): Server {
  return createServer((req) => handler(req));
}
```

`verbatimModuleSyntax` replaces `importsNotUsedAsValues` and `preserveValueImports`. In a package with `"type": "module"`, Node ESM requires file extensions in relative imports (`./util.js`, even from a `.ts` source). Recent TypeScript versions also allow `.ts` extensions in imports when `allowImportingTsExtensions` or `rewriteRelativeImportExtensions` is set.

---

### 27. What is `moduleResolution`, and which setting should you use?

It controls how TypeScript finds the file behind an import specifier. It should match the runtime or bundler that will resolve the same import.

| Project | `module` | `moduleResolution` |
| --- | --- | --- |
| Node.js app or library (ESM or CJS) | `nodenext` | `nodenext` |
| Bundled app (Vite, webpack, esbuild) or Bun | `preserve` (or `esnext`) | `bundler` |
| Legacy | `commonjs` | `node10` (deprecated in 6.0 and removed in 7.0, so migrate) |

`classic` was removed. `nodenext` follows Node's rules, including the `exports` field in `package.json` and per-file ESM/CJS mode. `bundler` allows extensionless relative imports but still honors `exports`.

---

### 28. How do declaration files (`.d.ts`) and `@types` packages work?

A `.d.ts` file contains only type information. Libraries ship their own (`"types"` field in `package.json`) or get community typings from DefinitelyTyped (`npm i -D @types/node`). Use `declare` to describe values that exist at runtime but have no TypeScript source.

```typescript
// globals.d.ts
declare const __APP_VERSION__: string;

declare module "*.svg" {
  const url: string;
  export default url;
}
```

Since TypeScript 6.0, `types` in `tsconfig.json` defaults to an empty list, so global typings such as `@types/node` must be listed explicitly: `"types": ["node"]`. Library authors can use `declaration: true` to emit `.d.ts` files, and `isolatedDeclarations` to require annotations that make fast declaration emit possible.

---

### 29. Which `tsconfig.json` options matter most?

```jsonc
{
  "compilerOptions": {
    "target": "es2022",
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "lib": ["es2023"],
    "types": ["node"],
    "rootDir": "./src",
    "outDir": "./dist",

    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitOverride": true,
    "noFallthroughCasesInSwitch": true,

    "verbatimModuleSyntax": true,
    "isolatedModules": true,
    "erasableSyntaxOnly": true,
    "skipLibCheck": true,

    "declaration": true,
    "sourceMap": true,
    "incremental": true
  },
  "include": ["src"]
}
```

| Option | Purpose |
| --- | --- |
| `strict` | Enables the strict family: `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`, `strictBindCallApply`, `strictPropertyInitialization`, `noImplicitThis`, `useUnknownInCatchVariables`, `alwaysStrict`. Default is `true` starting in TypeScript 6.0 |
| `noUncheckedIndexedAccess` | Adds `undefined` to index and array access. Not in `strict` |
| `exactOptionalPropertyTypes` | Optional means "absent", not "may be `undefined`". Not in `strict` |
| `isolatedModules` | Flags code that a single-file transpiler (esbuild, SWC, Babel) cannot compile correctly |
| `verbatimModuleSyntax` | Emit imports and exports exactly as written |
| `erasableSyntaxOnly` | Error on enums, namespaces with values, parameter properties, and other syntax that needs emit |
| `skipLibCheck` | Skip type-checking `.d.ts` files, which speeds builds |
| `target` / `lib` | Output syntax level and available built-in types |

TypeScript 6.0 changed several defaults (`strict: true`, `module: esnext`, `target` set to the current ECMAScript year, `types: []`, `rootDir` defaulting to the tsconfig directory). Set the values you depend on explicitly. A bundler-only app typically uses `"module": "preserve"`, `"moduleResolution": "bundler"`, and `"noEmit": true`.

---

### 30. How do you type a React component?

Type props with an interface or type alias and let the return type be inferred. Plain function components are the common convention. `React.FC` is no longer needed and is not required to type `children`.

```tsx
import { useState, type ComponentProps, type ReactNode } from "react";

interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children?: ReactNode;
}

export function Button({ label, onClick, disabled = false, children }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
      {children}
    </button>
  );
}

// Reuse the props of a native element
type InputProps = ComponentProps<"input"> & { label: string };

export function Field({ label, ...rest }: InputProps) {
  return (
    <label>
      {label}
      <input {...rest} />
    </label>
  );
}

export function Counter() {
  const [count, setCount] = useState(0); // inferred as number
  const [user, setUser] = useState<{ name: string } | null>(null); // explicit when initial value is not representative
  return (
    <div>
      <Button label={`Count ${count}`} onClick={() => setCount((c) => c + 1)} />
      <Field label="Name" onChange={(e) => setUser({ name: e.target.value })} value={user?.name ?? ""} />
    </div>
  );
}
```

Event handler types come from `React.ChangeEvent<HTMLInputElement>` and similar, but inline handlers usually infer them for you.

---

## Advanced Level

### 31. What are conditional types, and what is distribution?

A conditional type `T extends U ? X : Y` picks a type based on assignability. When `T` is a naked type parameter and a union is passed, the conditional distributes over each member.

```typescript
type IsString<T> = T extends string ? true : false;
type A = IsString<"a">; // true

type ToArray<T> = T extends unknown ? T[] : never;
type B = ToArray<string | number>; // string[] | number[] (distributed)

type ToArrayNoDist<T> = [T] extends [unknown] ? T[] : never;
type C = ToArrayNoDist<string | number>; // (string | number)[]

declare const _x: [A, B, C];
```

Wrapping both sides in a tuple `[T] extends [U]` turns distribution off. `never` passed to a distributive conditional produces `never`.

---

### 32. What does `infer` do?

`infer` declares a type variable inside the `extends` clause of a conditional type, to be captured from the matched position.

```typescript
type ElementOf<T> = T extends readonly (infer E)[] ? E : never;
type Num = ElementOf<number[]>; // number

type Unwrap<T> = T extends Promise<infer U> ? Unwrap<U> : T;
type Val = Unwrap<Promise<Promise<string>>>; // string

type FirstArg<F> = F extends (first: infer A, ...rest: never[]) => unknown ? A : never;
type Arg = FirstArg<(id: number, name: string) => void>; // number

// Constrained infer (TypeScript 4.7+)
type FirstString<T> = T extends [infer S extends string, ...unknown[]] ? S : never;
type FS = FirstString<["a", 1]>; // "a"

declare const _x: [Num, Val, Arg, FS];
```

Prefer the built-ins (`ReturnType`, `Parameters`, `Awaited`, `InstanceType`) over rewriting them.

---

### 33. What are mapped types, key remapping, and modifiers?

A mapped type builds a new type by iterating over keys. You can add or remove `readonly` and `?` with `+` and `-`, and rename keys with `as`.

```typescript
type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type AllRequired<T> = { [K in keyof T]-?: T[K] };

type Getters<T> = {
  [K in keyof T & string as `get${Capitalize<K>}`]: () => T[K];
};

// Filter keys by value type
type OnlyStrings<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};

interface User {
  name: string;
  age: number;
}
type G = Getters<User>; // { getName: () => string; getAge: () => number }
type S = OnlyStrings<User>; // { name: string }
declare const _x: [Mutable<User>, AllRequired<User>, G, S];
```

Homomorphic mapped types (`[K in keyof T]`) preserve modifiers and map over tuples and arrays element-wise.

---

### 34. What are template literal types?

They build string types from other types, with intrinsic helpers `Uppercase`, `Lowercase`, `Capitalize`, and `Uncapitalize`. Unions inside a template expand to a cross product.

```typescript
type Method = "GET" | "POST";
type Route = `/api/${"users" | "orders"}`;
type Endpoint = `${Method} ${Route}`; // 4 combinations

type EventName<T extends string> = `on${Capitalize<T>}`;
type Click = EventName<"click">; // "onClick"

// Parse with infer
type Params<S extends string> = S extends `${string}:${infer P}/${infer Rest}`
  ? P | Params<`/${Rest}`>
  : S extends `${string}:${infer P}`
    ? P
    : never;
type P = Params<"/users/:userId/posts/:postId">; // "userId" | "postId"

declare const _x: [Endpoint, Click, P];
```

Large unions in templates can explode the type count. Keep cross products small.

---

### 35. How do recursive types work, and what are the limits?

Types can reference themselves in object, tuple, conditional, and template positions. TypeScript limits instantiation depth, so very deep recursion fails with an error such as "excessively deep and possibly infinite".

```typescript
type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

type DeepReadonly<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;

interface Config {
  db: { host: string; ports: number[] };
}
const cfg: DeepReadonly<Config> = { db: { host: "h", ports: [1] } };
// @ts-expect-error: nested property is readonly
cfg.db.host = "x";

const data: Json = { a: [1, { b: null }] };
console.log(cfg, data);
```

If a recursive type becomes slow, simplify it, add tail-recursive accumulators, or stop type-level computation and validate at runtime.

---

### 36. What are branded (opaque) types?

Structural typing treats `UserId` and `OrderId` (both strings) as interchangeable. A brand adds a phantom property so they become distinct, with no runtime cost.

```typescript
declare const brand: unique symbol;
type Brand<T, B extends string> = T & { readonly [brand]: B };

type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

function asUserId(s: string): UserId {
  if (!s.startsWith("u_")) throw new Error("invalid user id");
  return s as UserId; // the only place a cast is needed
}

function loadUser(id: UserId) {
  return id;
}

const uid = asUserId("u_1");
loadUser(uid);
// @ts-expect-error: a raw string is not a UserId
loadUser("u_1");
declare const oid: OrderId;
// @ts-expect-error: OrderId is not UserId
loadUser(oid);
```

Create brands only through validating constructors, and brand money amounts, IDs, and sanitized strings.

---

### 37. What is variance, and how do `strictFunctionTypes`, `in`, and `out` relate?

Variance describes how subtyping of type arguments carries over to the generic type. Producers (return positions) are covariant. Consumers (parameter positions) are contravariant. Mutable containers are, in principle, invariant.

```typescript
class Animal {
  name = "";
}
class Dog extends Animal {
  bark() {}
}

// Covariant: Dog[] is assignable to readonly Animal[]
const dogs: readonly Dog[] = [new Dog()];
const animals: readonly Animal[] = dogs;

// Contravariant parameters under strictFunctionTypes
type Handler<T> = (value: T) => void;
const handleAnimal: Handler<Animal> = (a) => console.log(a.name);
const handleDog: Handler<Dog> = handleAnimal; // OK: accepts a wider input
// @ts-expect-error: a Dog-only handler cannot accept every Animal
const bad: Handler<Animal> = (d: Dog) => d.bark();

// Explicit variance annotations (TypeScript 4.7+)
interface Producer<out T> {
  get(): T;
}
interface Consumer<in T> {
  accept(value: T): void;
}
declare const _x: [Producer<Dog>, Consumer<Animal>, typeof animals, typeof handleDog, typeof bad];
```

Two caveats. Method-shorthand parameters are still checked bivariantly even under `strictFunctionTypes`, which is a deliberate unsoundness. Mutable arrays are also covariant in TypeScript (`Dog[]` is assignable to `Animal[]`), which is unsound.

---

### 38. How do you validate data at runtime with Zod?

TypeScript types disappear at runtime, so external data (HTTP bodies, env vars, files) must be validated. Schema libraries such as Zod define a schema once and derive the static type from it. This sample uses Zod 4 (current at the time of writing: check the Zod docs for your installed version).

```typescript
import { z } from "zod";

const UserSchema = z.object({
  id: z.number().int().positive(),
  email: z.email(),
  role: z.enum(["admin", "user"]).default("user"),
  tags: z.array(z.string()).optional(),
});

type User = z.infer<typeof UserSchema>; // output type

const result = UserSchema.safeParse(JSON.parse('{"id":1,"email":"a@b.co"}'));
if (result.success) {
  const user: User = result.data;
  console.log(user.role); // "user" (default applied)
} else {
  console.error(result.error.issues);
}
```

Use `safeParse` for expected failures and `parse` when you want an exception. Use `z.input<typeof S>` when the type before defaults and transforms differs from `z.infer`. Alternatives include Valibot, ArkType, and Effect Schema. Zod 4 also supports the Standard Schema interface, so libraries can accept any compliant validator.

---

### 39. How do decorators work in TypeScript today?

TypeScript 5.0 implemented the ECMAScript (Stage 3) decorators proposal. They work without any flag and apply to classes, methods, accessors, fields, and `accessor` members. The older `experimentalDecorators` option enables the legacy, pre-standard semantics (used by Angular's older setups, NestJS, TypeORM) and has a different signature and order of evaluation. The two modes are not compatible.

```typescript
function logged<This, Args extends unknown[], R>(
  target: (this: This, ...args: Args) => R,
  context: ClassMethodDecoratorContext<This, (this: This, ...args: Args) => R>,
) {
  const name = String(context.name);
  return function (this: This, ...args: Args): R {
    console.log(`calling ${name}`);
    return target.call(this, ...args);
  };
}

class Service {
  @logged
  greet(who: string) {
    return `hi ${who}`;
  }
}
console.log(new Service().greet("Ada"));
```

Legacy decorators also had `emitDecoratorMetadata` (reflection metadata) that the standard proposal does not provide. Frameworks that depend on it still require `experimentalDecorators`. Decorators are not erasable syntax, so they do not run under Node's type stripping.

---

### 40. What is the `using` declaration, and how does explicit resource management work?

Since TypeScript 5.2, `using` and `await using` declare a resource that is disposed automatically at the end of the scope, in reverse order, even if an error is thrown. The object implements `Symbol.dispose` (or `Symbol.asyncDispose`).

```typescript
class Connection implements Disposable {
  constructor(readonly name: string) {
    console.log(`open ${name}`);
  }
  [Symbol.dispose]() {
    console.log(`close ${this.name}`);
  }
}

class AsyncLock implements AsyncDisposable {
  async [Symbol.asyncDispose]() {
    console.log("unlock");
  }
}

async function work() {
  using db = new Connection("db"); // closed when work() exits
  await using lock = new AsyncLock();
  console.log("working", db.name, lock);
}
work();
```

It needs the `esnext.disposable` library types (included by `lib: ["esnext"]`) and a runtime or helper that provides `Symbol.dispose`. Check your target runtime's support before relying on it. `using` is not a type-only feature, so it is not erasable.

---

### 41. What are `const` type parameters and `NoInfer`?

A `const` type parameter (TypeScript 5.0) infers the narrowest literal type, as if the argument had `as const`. `NoInfer<T>` (TypeScript 5.4) prevents an argument position from being used as an inference site.

```typescript
function routes<const T extends readonly string[]>(paths: T): T {
  return paths;
}
const r = routes(["/a", "/b"]); // readonly ["/a", "/b"], not string[]

function createState<T extends string>(states: T[], initial: NoInfer<T>) {
  return { states, initial };
}
createState(["idle", "busy"], "idle");
// @ts-expect-error: "oops" is not in the states list
createState(["idle", "busy"], "oops");
console.log(r);
```

---

### 42. How do you keep TypeScript builds and editors fast?

- Set `skipLibCheck`, `incremental`, and a minimal `include`, and list only the global `types` you need.
- Use project references (`composite`) and `tsc --build` to split large monorepos.
- Annotate exported function return types, or enable `isolatedDeclarations`, so declaration emit does not need deep inference.
- Prefer `interface extends` over large intersections, and avoid huge unions and deeply recursive conditional types.
- Run `tsc --noEmit --extendedDiagnostics` or `--generateTrace` to find expensive types.
- Use a transpiler (esbuild, SWC, or Node type stripping) for emit and run `tsc --noEmit` separately for type checking.
- Try the native compiler ([question 43](#43-what-is-the-native-typescript-compiler-typescript-7-and-how-do-you-migrate)).

---

### 43. What is the native TypeScript compiler (TypeScript 7), and how do you migrate?

TypeScript 7.0, released in July 2026 according to the [official announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/), is a port of the compiler and language service from TypeScript to Go. The language is the same. The team reports typical full-build speedups of roughly 8x to 12x, plus multithreading and a language-server-protocol based editor service. `npm install -D typescript` provides the new `tsc` executable.

Earlier it was previewed as `tsgo` in the `@typescript/native-preview` package from the `microsoft/typescript-go` repository. That repository is now described as the staging repo for 7.0.

Migration notes (from the [TypeScript 6.0 announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/)):

- TypeScript 6.0 is the bridge release. It deprecates options that 7.0 removes, and `"ignoreDeprecations": "6.0"` silences the errors only temporarily.
- Deprecated or removed options include `target: es5`, `downlevelIteration`, `moduleResolution: node10` and `classic`, `module: amd | umd | systemjs | none`, `baseUrl`, `outFile`, `esModuleInterop: false`, `allowSyntheticDefaultImports: false`, and `alwaysStrict: false`.
- Set `types` and `rootDir` explicitly, since their defaults changed.
- The programmatic compiler API differs from the JavaScript one. Tools that import the `typescript` package as a library (some linters, codegen, and build plugins) need versions that support it. Check each tool's documentation. The `typescript` package alias approach in the 7.0 announcement lets you run 6.x and 7.x side by side.

Check the current release notes before upgrading, because details such as the 7.1 API work are still evolving.

---

### 44. Can Node run TypeScript directly?

Yes, with limits. Node.js can execute `.ts` files by stripping type annotations and replacing them with whitespace (`node file.ts`). It is enabled by default in current Node releases (it arrived behind a flag in 22.6, and is on by default in 23.6 and 22.18). Check the [Node.js documentation](https://nodejs.org/api/typescript.html) for the status in your version, or inspect `process.features.typescript` (`'strip'` when type stripping is on).

Constraints:

- No type checking. Run `tsc --noEmit` separately.
- Only erasable syntax works. Enums, namespaces with runtime values, parameter properties, and decorators need transformation and are not supported.
- `tsconfig.json` is not used, so paths and other options do not apply, and relative imports must include the real file extension (`./util.ts`).
- Types must be imported with `import type` or `type` modifiers.
- JSX is not supported, and type stripping does not apply to files inside `node_modules`.
- For older Node versions or unsupported syntax, use `tsx` or a build step.

The `erasableSyntaxOnly` compiler option (TypeScript 5.8) makes `tsc` report syntax that type stripping cannot handle, and `verbatimModuleSyntax` keeps import semantics aligned.

---

### 45. How do you test types?

Write type-level assertions that fail compilation when a type changes. Test runners such as Vitest provide `expectTypeOf`, and `tsd` and `tsc --noEmit` on fixtures are alternatives. A minimal helper needs no library:

```typescript
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Expect<T extends true> = T;

type Case1 = Expect<Equal<Awaited<Promise<string>>, string>>;
type Case2 = Expect<Equal<Parameters<(a: number) => void>, [a: number]>>;
// @ts-expect-error: types differ
type Case3 = Expect<Equal<string, number>>;

declare const _x: [Case1, Case2, Case3];
```

---

### 46. Where can TypeScript's type system be unsound, and how do you defend against it?

- `any`, `as` assertions, and non-null assertions (`!`) override the checker.
- Arrays and index access are optimistic without `noUncheckedIndexedAccess`.
- Mutable arrays and objects are covariant, so a `Dog[]` can be passed where `Animal[]` is expected and mutated.
- Method shorthand parameters are bivariant.
- `Object.keys(obj)` returns `string[]`, not `(keyof T)[]`, because objects may have extra properties.
- `JSON.parse`, `response.json()`, and `localStorage` return `any` or `unknown` data that is never validated.
- Type guards and assertion functions are trusted, not verified.

Defenses: `strict`, `noUncheckedIndexedAccess`, lint rules such as `@typescript-eslint/no-explicit-any` and `no-unsafe-*`, runtime validation at boundaries, `readonly` types, and exhaustive `switch` checks.

---

## Related Topics

- [JavaScript](../javascript/README.md)
- [React](../react/README.md)
- [Node.js](../node/README.md)
