# Java Interview Questions and Answers

Core Java questions, ordered from basic to advanced, with short examples. Code targets Java 21 or later unless a question says otherwise. At the time of writing, Java 25 (September 2025) is the latest LTS release, and Java 21 and 17 are still widely deployed LTS lines.

Related: [Hibernate and JPA questions](hibernate.md) · [OOP concepts](../oop/README.md) · [Design Patterns](../design-patterns/README.md)

## Table of Contents

- [Basic](#basic)
  - [1. What is the difference between JDK, JRE, and JVM, and which versions are LTS?](#1-what-is-the-difference-between-jdk-jre-and-jvm-and-which-versions-are-lts)
  - [2. What are the primitive types, and what are the pitfalls of autoboxing?](#2-what-are-the-primitive-types-and-what-are-the-pitfalls-of-autoboxing)
  - [3. What is the difference between `==` and `equals()`, and what is the String pool?](#3-what-is-the-difference-between--and-equals-and-what-is-the-string-pool)
  - [4. Why is `String` immutable, and when do you use `StringBuilder` and text blocks?](#4-why-is-string-immutable-and-when-do-you-use-stringbuilder-and-text-blocks)
  - [5. What does `var` do?](#5-what-does-var-do)
  - [6. What are the four pillars of OOP?](#6-what-are-the-four-pillars-of-oop)
  - [7. What is the difference between an abstract class and an interface?](#7-what-is-the-difference-between-an-abstract-class-and-an-interface)
  - [8. What is the difference between overloading and overriding?](#8-what-is-the-difference-between-overloading-and-overriding)
  - [9. What is the difference between checked and unchecked exceptions, and how does try-with-resources work?](#9-what-is-the-difference-between-checked-and-unchecked-exceptions-and-how-does-try-with-resources-work)
  - [10. What is the contract between `equals()` and `hashCode()`?](#10-what-is-the-contract-between-equals-and-hashcode)
  - [11. How do `ArrayList` and `LinkedList` differ?](#11-how-do-arraylist-and-linkedlist-differ)
  - [12. How do the main `Set` and `Map` implementations compare?](#12-how-do-the-main-set-and-map-implementations-compare)
  - [13. How do you create immutable classes and collections?](#13-how-do-you-create-immutable-classes-and-collections)
- [Intermediate](#intermediate)
  - [14. How does `HashMap` work internally?](#14-how-does-hashmap-work-internally)
  - [15. How do `HashMap`, `Hashtable`, and `ConcurrentHashMap` differ?](#15-how-do-hashmap-hashtable-and-concurrenthashmap-differ)
  - [16. What is a fail-fast iterator and why do you get `ConcurrentModificationException`?](#16-what-is-a-fail-fast-iterator-and-why-do-you-get-concurrentmodificationexception)
  - [17. What is the difference between `Comparable` and `Comparator`?](#17-what-is-the-difference-between-comparable-and-comparator)
  - [18. How do generics work, what is type erasure, and what is PECS?](#18-how-do-generics-work-what-is-type-erasure-and-what-is-pecs)
  - [19. What are lambdas, functional interfaces, and method references?](#19-what-are-lambdas-functional-interfaces-and-method-references)
  - [20. How do Streams and Collectors work?](#20-how-do-streams-and-collectors-work)
  - [21. How should you use `Optional`?](#21-how-should-you-use-optional)
  - [22. What are records and when should you use them?](#22-what-are-records-and-when-should-you-use-them)
  - [23. What are sealed classes, pattern matching, and switch expressions?](#23-what-are-sealed-classes-pattern-matching-and-switch-expressions)
  - [24. What is the difference between `synchronized` and `volatile`, and what does the Java Memory Model guarantee?](#24-what-is-the-difference-between-synchronized-and-volatile-and-what-does-the-java-memory-model-guarantee)
  - [25. How do thread pools and the Executor framework work?](#25-how-do-thread-pools-and-the-executor-framework-work)
  - [26. How does `CompletableFuture` work?](#26-how-does-completablefuture-work)
  - [27. Which `java.util.concurrent` utilities should you know?](#27-which-javautilconcurrent-utilities-should-you-know)
  - [28. What is a deadlock and how do you prevent it?](#28-what-is-a-deadlock-and-how-do-you-prevent-it)
  - [29. What are the date and time classes to use?](#29-what-are-the-date-and-time-classes-to-use)
- [Advanced](#advanced)
  - [30. What are virtual threads?](#30-what-are-virtual-threads)
  - [31. What is structured concurrency, and what is its status?](#31-what-is-structured-concurrency-and-what-is-its-status)
  - [32. How is JVM memory organized?](#32-how-is-jvm-memory-organized)
  - [33. How does garbage collection work and which collector should you choose?](#33-how-does-garbage-collection-work-and-which-collector-should-you-choose)
  - [34. Why is `finalize()` deprecated, and how do you release resources?](#34-why-is-finalize-deprecated-and-how-do-you-release-resources)
  - [35. What are classloaders and the Java module system?](#35-what-are-classloaders-and-the-java-module-system)
  - [36. What are reflection and annotations, and what are their costs?](#36-what-are-reflection-and-annotations-and-what-are-their-costs)
  - [37. What are the problems with Java serialization?](#37-what-are-the-problems-with-java-serialization)
  - [38. How do you implement a thread-safe Singleton?](#38-how-do-you-implement-a-thread-safe-singleton)

---

## Basic

### 1. What is the difference between JDK, JRE, and JVM, and which versions are LTS?

- **JVM** runs bytecode. It provides the class loader, JIT compiler, garbage collector, and runtime.
- **JRE** is the JVM plus the standard class library. Oracle and OpenJDK no longer ship a separate JRE download since Java 11. Use the JDK, or build a trimmed runtime with `jlink`.
- **JDK** is the JRE plus tools (`javac`, `jar`, `jlink`, `jcmd`, `jfr`).

Java releases every six months. LTS releases are 8, 11, 17, 21, and 25. Non-LTS releases get updates only until the next release, so production systems usually stay on an LTS.

```bash
javac -version
java -version
java Hello.java   # source-file mode: compile and run a single file (Java 11+)
```

### 2. What are the primitive types, and what are the pitfalls of autoboxing?

Java has eight primitives: `byte`, `short`, `int`, `long`, `float`, `double`, `boolean`, `char`. Each has a wrapper class (`Integer`, `Long`, and so on) used in generics and collections.

Pitfalls:

- Unboxing a `null` wrapper throws `NullPointerException`.
- `==` on wrappers compares references. `Integer` caches -128 to 127, so results differ by value.
- Boxing in hot loops creates garbage.
- Use `BigDecimal` for money, not `float` or `double`.

```java
public class Boxing {
    public static void main(String[] args) {
        Integer a = 127, b = 127;
        Integer c = 128, d = 128;
        System.out.println(a == b);       // true (cached)
        System.out.println(c == d);       // false (different objects)
        System.out.println(c.equals(d));  // true

        Integer missing = null;
        try {
            int x = missing;              // unboxing null
        } catch (NullPointerException e) {
            System.out.println("NPE on unboxing");
        }
        System.out.println(0.1 + 0.2);    // 0.30000000000000004
    }
}
```

### 3. What is the difference between `==` and `equals()`, and what is the String pool?

`==` compares primitive values or object references. `equals()` compares logical equality, and the default `Object.equals` is the same as `==`. Override it for value types.

String literals and compile-time constant expressions are interned in the string pool, so equal literals share one object. `new String("a")` always creates a new object. `intern()` returns the pooled instance. Always compare strings with `equals()`.

```java
import java.util.Objects;

public class StringEquality {
    public static void main(String[] args) {
        String a = "hello";
        String b = "hello";
        String c = new String("hello");
        String part = "hel";
        String d = part + "lo";            // runtime concatenation

        System.out.println(a == b);            // true
        System.out.println(a == c);            // false
        System.out.println(a == d);            // false
        System.out.println(a == d.intern());   // true
        System.out.println(a.equals(c));       // true
        System.out.println(Objects.equals(null, a)); // false, null-safe
    }
}
```

### 4. Why is `String` immutable, and when do you use `StringBuilder` and text blocks?

`String` is immutable (final class, final internal state). This makes it safe as a `HashMap` key, thread-safe, and cacheable (its hash code is computed once).

Repeated `+` in a loop creates many intermediate strings. Use `StringBuilder` (not thread-safe, fast) instead. `StringBuffer` is the old synchronized variant and is rarely needed. A single `a + b + c` expression is already optimized by the compiler, so only loops are a concern.

Text blocks (Java 15+) hold multi-line strings without escape noise. Incidental indentation is stripped based on the closing delimiter position.

```java
public class Strings {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 3; i++) {
            sb.append(i).append(',');
        }
        System.out.println(sb);

        String json = """
            {
              "name": "Ada",
              "age": 36
            }
            """;
        System.out.print(json);
        System.out.println("a,b".repeat(2) + " " + "  x ".strip() + " " + " ".isBlank());
    }
}
```

### 5. What does `var` do?

`var` (Java 10+) lets the compiler infer the type of a local variable from its initializer. It is still statically typed. It cannot be used for fields, method parameters, return types, or without an initializer. Use it when the type is obvious from the right-hand side, and avoid it when it hides the type.

```java
import java.util.*;

public class Var {
    public static void main(String[] args) {
        var list = new ArrayList<String>();   // ArrayList<String>
        list.add("x");
        for (var s : list) {
            System.out.println(s.length());
        }
        // var x;            // error: cannot infer type
        // var n = null;     // error
    }
}
```

### 6. What are the four pillars of OOP?

The language-neutral explanations (with TypeScript examples) are in [OOP](../oop/README.md). In Java terms:

- **Encapsulation:** keep state private and expose behavior through methods.
- **Inheritance:** a subclass reuses and specializes a superclass (`extends`). Prefer [composition over inheritance](../oop/README.md#5-why-prefer-composition-over-inheritance) when the relationship is not truly "is-a".
- **Polymorphism:** one type, many implementations. Overriding is resolved at run time, overloading at compile time.
- **Abstraction:** expose what a type does through abstract classes and interfaces, and hide how.

### 7. What is the difference between an abstract class and an interface?

The language-neutral comparison (shared state vs shared capability, "start with an interface") is in [OOP: abstract class vs interface](../oop/README.md#8-what-is-the-difference-between-an-abstract-class-and-an-interface). The Java specifics:

- A class extends one class (abstract or not) and implements many interfaces.
- An abstract class can have instance fields, constructors, and members with any access level. An interface has no instance state, only `public static final` constants, and no constructors.
- An interface can have abstract methods, `default` methods (Java 8+), `static` methods, and `private` methods (Java 9+). Conflicting `default` methods from two interfaces must be resolved explicitly in the implementing class.
- Interfaces can be `sealed` to restrict implementors (see [sealed classes](#23-what-are-sealed-classes-pattern-matching-and-switch-expressions)).
- An interface with exactly one abstract method is a functional interface and can be the target of a lambda.

```java
interface Greeter {
    String name();
    default String greet() { return "Hello, " + name(); }
}

abstract class Base implements Greeter {
    protected final String name;
    Base(String name) { this.name = name; }
    public String name() { return name; }
}

class Person extends Base {
    Person(String n) { super(n); }
}

public class Abstraction {
    public static void main(String[] args) {
        System.out.println(new Person("Ada").greet());
    }
}
```

### 8. What is the difference between overloading and overriding?

- **Overloading:** same method name, different parameter lists, in the same class or hierarchy. Chosen at compile time from the static types of the arguments. The return type alone cannot distinguish overloads.
- **Overriding:** a subclass replaces an inherited instance method with the same signature. Chosen at run time from the object's actual class. The return type may be covariant, the access cannot be narrower, and `static`, `private`, and `final` methods cannot be overridden (a same-named `static` method in a subclass hides the parent's method instead). Instance methods are virtual by default. Always add `@Override`.

The concept across languages (and why JavaScript has no overloading) is in [OOP: overriding vs overloading](../oop/README.md#7-what-is-the-difference-between-method-overriding-and-overloading).

```java
class Animal {
    String sound() { return "..."; }
    String describe(Object o) { return "object"; }
    String describe(String s) { return "string"; }
}

class Dog extends Animal {
    @Override String sound() { return "Woof"; }
}

public class Dispatch {
    public static void main(String[] args) {
        Animal a = new Dog();
        System.out.println(a.sound());                  // Woof (run-time type)
        Object o = "text";
        System.out.println(a.describe(o));              // object (compile-time type)
        System.out.println(a.describe("text"));         // string
    }
}
```

### 9. What is the difference between checked and unchecked exceptions, and how does try-with-resources work?

- **Checked** exceptions extend `Exception` but not `RuntimeException` (for example `IOException`). The compiler forces you to catch them or declare them with `throws`.
- **Unchecked** exceptions extend `RuntimeException` or `Error`. They usually signal programming errors (`NullPointerException`, `IllegalArgumentException`) or unrecoverable conditions (`OutOfMemoryError`).
- `throw` raises an exception. `throws` declares what a method may raise.

Guidelines: do not catch `Throwable` or `Error`, do not swallow exceptions, and preserve the cause when wrapping.

`try-with-resources` closes any `AutoCloseable` in reverse order, even on exceptions. Exceptions thrown by `close()` are attached as suppressed exceptions instead of hiding the primary one.

```java
import java.io.*;
import java.nio.file.*;

public class Resources {
    static class Res implements AutoCloseable {
        final String name;
        Res(String name) { this.name = name; System.out.println("open " + name); }
        @Override public void close() { System.out.println("close " + name); }
    }

    public static void main(String[] args) throws IOException {
        try (Res a = new Res("A"); Res b = new Res("B")) {
            System.out.println("body");
        }   // closes B, then A

        Path p = Files.createTempFile("demo", ".txt");
        Files.writeString(p, "line1\nline2");
        try (BufferedReader r = Files.newBufferedReader(p)) {
            System.out.println(r.readLine());
        } catch (IOException e) {
            throw new UncheckedIOException("read failed", e);   // keep the cause
        } finally {
            Files.deleteIfExists(p);
        }
    }
}
```

### 10. What is the contract between `equals()` and `hashCode()`?

- `equals` must be reflexive, symmetric, transitive, consistent, and `x.equals(null)` must be `false`.
- Equal objects must have equal hash codes. Unequal objects may share a hash code, but collisions slow down hash-based collections.
- If you override one, override the other, and use the same fields in both. (Equality in general, including JavaScript and Python, is in [OOP: object equality](../oop/README.md#16-how-should-object-equality-be-defined).)
- Do not use mutable fields in a key. If they change after insertion, the object is lost in `HashMap`/`HashSet`.

Use `Objects.equals` and `Objects.hash`, or use a `record`, which generates both.

```java
import java.util.*;

public class Point {
    private final int x, y;
    Point(int x, int y) { this.x = x; this.y = y; }

    @Override public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof Point p)) return false;
        return x == p.x && y == p.y;
    }
    @Override public int hashCode() { return Objects.hash(x, y); }

    public static void main(String[] args) {
        Set<Point> set = new HashSet<>();
        set.add(new Point(1, 2));
        System.out.println(set.contains(new Point(1, 2)));   // true
    }
}
```

### 11. How do `ArrayList` and `LinkedList` differ?

| | `ArrayList` | `LinkedList` |
|---|---|---|
| Structure | Resizable array | Doubly linked nodes |
| `get(i)` | O(1) | O(n) |
| Add at end | O(1) amortized | O(1) |
| Insert or remove in the middle | O(n), shifts elements | O(1) at a known node, but O(n) to find it |
| Memory | Compact, cache friendly | Extra node object per element |

`ArrayList` is the right default. `LinkedList` rarely wins in practice because of poor cache locality. For queues and stacks use `ArrayDeque`. Since Java 21, `List` also has `getFirst()`, `getLast()`, and `reversed()` (Sequenced Collections).

### 12. How do the main `Set` and `Map` implementations compare?

| Type | Order | Lookup | Null | Notes |
|---|---|---|---|---|
| `HashMap`/`HashSet` | None | O(1) average | One null key | Default choice |
| `LinkedHashMap`/`LinkedHashSet` | Insertion (or access) order | O(1) | One null key | Access order enables an LRU cache |
| `TreeMap`/`TreeSet` | Sorted by `Comparable` or `Comparator` | O(log n) | No null key with natural order | Navigable: `floor`, `ceiling`, `subMap` |
| `EnumMap`/`EnumSet` | Enum declaration order | O(1) | No null key | Very compact |
| `ConcurrentHashMap` | None | O(1) | No null keys or values | Thread-safe |

A `TreeSet` treats elements as duplicates when the comparator returns 0, not when `equals` is true.

```java
import java.util.*;

public class Lru<K, V> extends LinkedHashMap<K, V> {
    private final int capacity;
    Lru(int capacity) { super(16, 0.75f, true); this.capacity = capacity; }
    @Override protected boolean removeEldestEntry(Map.Entry<K, V> e) { return size() > capacity; }

    public static void main(String[] args) {
        Lru<String, Integer> cache = new Lru<>(2);
        cache.put("a", 1); cache.put("b", 2);
        cache.get("a");
        cache.put("c", 3);                 // evicts "b"
        System.out.println(cache.keySet()); // [a, c]
    }
}
```

### 13. How do you create immutable classes and collections?

An immutable class has `final` fields, no setters, a `final` class (or private constructor), and defensive copies of mutable inputs and outputs. Immutable objects are inherently thread-safe and safe to share. The general benefits and costs are in [OOP: immutability](../oop/README.md#14-what-is-immutability-and-why-does-it-matter).

`List.of`, `Set.of`, `Map.of` (Java 9+) create unmodifiable collections that reject `null` and throw `UnsupportedOperationException` on changes. `List.copyOf` makes an unmodifiable copy. `Collections.unmodifiableList` is only a read-only view of a list that may still change underneath. `Stream.toList()` (Java 16+) also returns an unmodifiable list.

```java
import java.util.*;

public class Immutable {
    public static void main(String[] args) {
        List<String> source = new ArrayList<>(List.of("a", "b"));
        List<String> view = Collections.unmodifiableList(source);
        List<String> copy = List.copyOf(source);
        source.add("c");
        System.out.println(view);   // [a, b, c], view reflects changes
        System.out.println(copy);   // [a, b]
        try {
            copy.add("x");
        } catch (UnsupportedOperationException e) {
            System.out.println("immutable");
        }
    }
}
```

---

## Intermediate

### 14. How does `HashMap` work internally?

- It stores entries in an array of buckets. The index is `(n - 1) & hash`, where `hash` is `h ^ (h >>> 16)` of `hashCode()`. The table size is always a power of two.
- Colliding entries are chained in a linked list. Since Java 8, a bucket with 8 or more entries is converted to a red-black tree when the table has at least 64 buckets (otherwise the table is resized instead). This changes the worst case from O(n) to O(log n). Trees shrink back to lists at 6 entries.
- The default load factor is 0.75. When the size exceeds `capacity * 0.75`, the table doubles and entries are redistributed.
- `get` computes the hash, finds the bucket, then compares by hash and `equals`.
- It is not thread-safe. Concurrent modification can lose updates or corrupt state, so use `ConcurrentHashMap`.
- Pre-size with `HashMap.newHashMap(n)` (Java 19+) when the entry count is known.

### 15. How do `HashMap`, `Hashtable`, and `ConcurrentHashMap` differ?

- `Hashtable` is a legacy class that synchronizes every method, which is slow and still not enough for compound operations. Do not use it.
- `HashMap` is unsynchronized and fastest for single-threaded use.
- `ConcurrentHashMap` is thread-safe with fine-grained locking (CAS and per-bin locks), lock-free reads, and atomic compound methods. It rejects null keys and values. Its iterators are weakly consistent and never throw `ConcurrentModificationException`. `size()` is only an estimate under concurrent updates.

Use the atomic methods instead of check-then-act:

```java
import java.util.concurrent.*;

public class Counters {
    public static void main(String[] args) throws Exception {
        ConcurrentHashMap<String, Integer> counts = new ConcurrentHashMap<>();
        try (ExecutorService pool = Executors.newFixedThreadPool(4)) {
            for (int i = 0; i < 1000; i++) {
                pool.submit(() -> counts.merge("hits", 1, Integer::sum));  // atomic
            }
        }   // close() waits for tasks (Java 19+)
        System.out.println(counts);   // {hits=1000}
        counts.computeIfAbsent("k", k -> 42);
    }
}
```

### 16. What is a fail-fast iterator and why do you get `ConcurrentModificationException`?

Iterators of `ArrayList`, `HashMap`, and similar classes check a `modCount` field. If the collection is structurally modified outside the iterator during iteration, the next call throws `ConcurrentModificationException`. It is a best-effort bug detector, not a thread-safety guarantee. Remove through `Iterator.remove()`, or use `removeIf`. `CopyOnWriteArrayList` and `ConcurrentHashMap` iterators do not fail.

```java
import java.util.*;

public class SafeRemove {
    public static void main(String[] args) {
        List<Integer> nums = new ArrayList<>(List.of(1, 2, 3, 4));
        nums.removeIf(n -> n % 2 == 0);
        System.out.println(nums);   // [1, 3]
        try {
            for (Integer n : nums) {
                nums.remove(n);     // modifies during iteration
            }
        } catch (ConcurrentModificationException e) {
            System.out.println("CME");
        }
    }
}
```

### 17. What is the difference between `Comparable` and `Comparator`?

`Comparable<T>` defines the natural order inside the class (`compareTo`). `Comparator<T>` defines an external order and can be composed. Never implement `compare` by subtracting integers because it can overflow. Use `Integer.compare`.

```java
import java.util.*;

public class Sorting {
    record Person(String name, int age) {}

    public static void main(String[] args) {
        List<Person> people = new ArrayList<>(List.of(
            new Person("Bo", 30), new Person("Al", 30), new Person("Cy", 25)));
        people.sort(Comparator.comparingInt(Person::age)
                              .thenComparing(Person::name, Comparator.reverseOrder()));
        System.out.println(people);
    }
}
```

### 18. How do generics work, what is type erasure, and what is PECS?

Generics give compile-time type safety. The compiler erases type parameters to their bounds and inserts casts, so at run time `List<String>` and `List<Integer>` are both `List`. Consequences: no `new T()`, no `new T[n]`, no `instanceof List<String>`, and no overloads that differ only by type argument.

Generics are invariant: `List<Integer>` is not a `List<Number>`. Use wildcards, following **PECS** (Producer Extends, Consumer Super):

- `List<? extends Number>`: you can read `Number`, but not add.
- `List<? super Integer>`: you can add `Integer`, but reads return `Object`.

```java
import java.util.*;

public class Pecs {
    static double sum(Collection<? extends Number> src) {
        double s = 0;
        for (Number n : src) s += n.doubleValue();
        return s;
    }
    static void fill(Collection<? super Integer> dst) {
        for (int i = 0; i < 3; i++) dst.add(i);
    }
    public static void main(String[] args) {
        List<Number> nums = new ArrayList<>();
        fill(nums);
        System.out.println(sum(nums));   // 3.0
    }
}
```

### 19. What are lambdas, functional interfaces, and method references?

A lambda is a concise implementation of a functional interface (one abstract method, optionally annotated `@FunctionalInterface`). Common ones in `java.util.function`: `Function`, `Predicate`, `Supplier`, `Consumer`, `BiFunction`, `UnaryOperator`. Lambdas can capture only effectively final local variables. `this` inside a lambda refers to the enclosing instance, unlike in an anonymous class. Method references (`String::length`, `System.out::println`, `ArrayList::new`) are shorthand for lambdas that just call a method.

```java
import java.util.function.*;

public class Lambdas {
    public static void main(String[] args) {
        Function<String, Integer> len = String::length;
        Predicate<String> empty = String::isEmpty;
        Supplier<StringBuilder> make = StringBuilder::new;
        Function<Integer, Integer> inc = x -> x + 1;
        System.out.println(len.andThen(inc).apply("abc"));   // 4
        System.out.println(empty.negate().test(""));          // false
        System.out.println(make.get().append("ok"));
    }
}
```

### 20. How do Streams and Collectors work?

A stream is a lazy pipeline: a source, zero or more intermediate operations (`filter`, `map`, `flatMap`, `sorted`, `distinct`, `limit`), and one terminal operation (`collect`, `forEach`, `reduce`, `count`, `findFirst`). Nothing runs until the terminal operation. A stream can be consumed once. Avoid side effects in lambdas.

Prefer `toList()` (Java 16+) for an unmodifiable list. `Collectors.toMap` throws on duplicate keys unless you pass a merge function. Primitive streams (`IntStream`) avoid boxing. Parallel streams use the common `ForkJoinPool`. They help only for CPU-bound work on large, splittable, stateless data, and can hurt with blocking I/O. Java 24 added `Stream.gather` (Gatherers) for custom intermediate operations.

```java
import java.util.*;
import java.util.stream.*;

public class Streams {
    record Order(String customer, String status, double amount) {}

    public static void main(String[] args) {
        List<Order> orders = List.of(
            new Order("ann", "PAID", 10), new Order("bob", "PAID", 25),
            new Order("ann", "OPEN", 5),  new Order("ann", "PAID", 7));

        Map<String, Double> paidTotals = orders.stream()
            .filter(o -> o.status().equals("PAID"))
            .collect(Collectors.groupingBy(Order::customer,
                     TreeMap::new, Collectors.summingDouble(Order::amount)));
        System.out.println(paidTotals);   // {ann=17.0, bob=25.0}

        Map<Boolean, Long> split = orders.stream()
            .collect(Collectors.partitioningBy(o -> o.amount() > 8, Collectors.counting()));
        System.out.println(split);

        System.out.println(IntStream.rangeClosed(1, 5).sum());
    }
}
```

### 21. How should you use `Optional`?

`Optional<T>` models a return value that may be absent. Use it as a method return type only, not for fields, parameters, or collections (return an empty collection instead). Never call `get()` without checking. Prefer `orElse`, `orElseGet` (lazy), `orElseThrow`, `map`, `flatMap`, `ifPresentOrElse`. `orElse(expensive())` always evaluates its argument, `orElseGet` does not.

```java
import java.util.*;

public class Optionals {
    static Optional<String> find(Map<String, String> m, String k) {
        return Optional.ofNullable(m.get(k));
    }
    public static void main(String[] args) {
        Map<String, String> m = Map.of("a", "Alpha");
        System.out.println(find(m, "a").map(String::toUpperCase).orElse("none"));
        System.out.println(find(m, "z").orElseGet(() -> "computed"));
        find(m, "z").ifPresentOrElse(System.out::println, () -> System.out.println("absent"));
    }
}
```

### 22. What are records and when should you use them?

A record (Java 16+) is a transparent, shallowly immutable data carrier. The compiler generates the canonical constructor, accessors (`name()`, not `getName()`), `equals`, `hashCode`, and `toString`. Records are implicitly final, cannot extend a class, can implement interfaces, and can declare compact constructors for validation, static methods, and nested records. Fields that hold mutable objects are still mutable, so copy them defensively. Record patterns (Java 21) deconstruct records in `instanceof` and `switch`.

Records suit DTOs, value objects, and map keys. They are a poor fit for JPA entities because entities need a no-arg constructor and mutable state.

```java
import java.util.List;

public class Records {
    record Range(int lo, int hi) {
        Range {                                   // compact constructor
            if (lo > hi) throw new IllegalArgumentException("lo > hi");
        }
        int length() { return hi - lo; }
    }
    record Team(String name, List<String> members) {
        Team { members = List.copyOf(members); }  // defensive copy
    }

    public static void main(String[] args) {
        var r = new Range(1, 5);
        System.out.println(r + " " + r.length() + " " + r.equals(new Range(1, 5)));
        Object o = r;
        if (o instanceof Range(int lo, int hi)) {  // record pattern
            System.out.println(lo + ".." + hi);
        }
    }
}
```

### 23. What are sealed classes, pattern matching, and switch expressions?

- **Switch expressions** (Java 14) return a value, use `->` with no fall-through, and must be exhaustive.
- **Pattern matching for `instanceof`** (Java 16) binds a typed variable: `if (o instanceof String s)`.
- **Sealed types** (Java 17) restrict which classes may extend or implement them with `permits`. Subtypes must be `final`, `sealed`, or `non-sealed`.
- **Pattern matching for `switch`** (Java 21) switches on type, with record patterns and `when` guards. Over a sealed hierarchy, the compiler checks exhaustiveness, so no `default` is needed, and adding a new subtype breaks the build until handled.

Together these model algebraic data types.

```java
public class Shapes {
    sealed interface Shape permits Circle, Rect, Square {}
    record Circle(double r) implements Shape {}
    record Rect(double w, double h) implements Shape {}
    record Square(double s) implements Shape {}

    static double area(Shape s) {
        return switch (s) {
            case Circle c -> Math.PI * c.r() * c.r();
            case Rect(double w, double h) -> w * h;
            case Square sq when sq.s() > 100 -> -1;      // guard
            case Square sq -> sq.s() * sq.s();
        };
    }

    static String day(int d) {
        return switch (d) {
            case 1, 7 -> "weekend";
            case 2, 3, 4, 5, 6 -> "weekday";
            default -> throw new IllegalArgumentException("bad day " + d);
        };
    }

    public static void main(String[] args) {
        System.out.println(area(new Rect(2, 3)));
        System.out.println(day(7));
    }
}
```

### 24. What is the difference between `synchronized` and `volatile`, and what does the Java Memory Model guarantee?

Without synchronization, threads may see stale values and instructions may be reordered. The Java Memory Model (JMM) defines **happens-before** rules that guarantee visibility and ordering:

- Unlocking a monitor happens-before every later lock of the same monitor.
- A write to a `volatile` field happens-before every later read of it.
- `Thread.start()` happens-before the started thread's actions, and a thread's actions happen-before a successful `join()`.
- Writes to `final` fields set in a constructor are visible to other threads after safe publication.

`synchronized` gives mutual exclusion plus visibility. `volatile` gives visibility and ordering only, so `count++` on a volatile field is still not atomic. Use `AtomicInteger`/`LongAdder` for counters. Double-checked locking is safe only with a `volatile` field.

```java
import java.util.concurrent.atomic.*;

public class Visibility {
    private static volatile boolean running = true;   // without volatile the loop may never end
    private static int unsafe = 0;
    private static final AtomicInteger safe = new AtomicInteger();

    public static void main(String[] args) throws Exception {
        Thread worker = new Thread(() -> { while (running) { Thread.onSpinWait(); } });
        worker.start();
        Thread[] ts = new Thread[4];
        for (int i = 0; i < ts.length; i++) {
            ts[i] = new Thread(() -> {
                for (int j = 0; j < 10_000; j++) { unsafe++; safe.incrementAndGet(); }
            });
            ts[i].start();
        }
        for (Thread t : ts) t.join();
        running = false;
        worker.join();
        System.out.println("atomic=" + safe.get() + " plain<=40000: " + unsafe);
    }
}
```

### 25. How do thread pools and the Executor framework work?

`ExecutorService` decouples task submission from thread management. `ThreadPoolExecutor` takes core size, max size, a queue, and a rejection policy. Tasks go to core threads first, then the queue, then extra threads up to max, and then they are rejected. The `Executors` factories hide dangerous defaults: `newFixedThreadPool` uses an unbounded queue and `newCachedThreadPool` can create unlimited threads. For production, configure `ThreadPoolExecutor` with a bounded queue.

Since Java 19, `ExecutorService` is `AutoCloseable`: `close()` waits for submitted tasks. Always shut pools down. Use `submit` with `Future.get()` to see exceptions. Exceptions in `execute()` tasks go to the thread's uncaught exception handler.

```java
import java.util.*;
import java.util.concurrent.*;

public class Pools {
    public static void main(String[] args) throws Exception {
        ThreadPoolExecutor pool = new ThreadPoolExecutor(
            2, 4, 30, TimeUnit.SECONDS,
            new ArrayBlockingQueue<>(10),
            new ThreadPoolExecutor.CallerRunsPolicy());   // back-pressure
        try {
            List<Future<Integer>> futures = new ArrayList<>();
            for (int i = 1; i <= 3; i++) {
                int n = i;
                futures.add(pool.submit(() -> n * n));
            }
            for (Future<Integer> f : futures) System.out.println(f.get(1, TimeUnit.SECONDS));
        } finally {
            pool.shutdown();
        }
    }
}
```

### 26. How does `CompletableFuture` work?

`CompletableFuture<T>` is a composable asynchronous result. Chain stages with `thenApply` (map), `thenCompose` (flatMap), `thenCombine` (join two), `thenAccept`, and combine many with `allOf`/`anyOf`. Handle errors with `exceptionally`, `handle`, or `whenComplete`. Without an executor argument, `supplyAsync` uses the common `ForkJoinPool`, so pass your own executor for blocking work. Use `orTimeout` and `completeOnTimeout` (Java 9+) to bound waits. `join()` throws unchecked `CompletionException`, `get()` throws checked `ExecutionException`.

```java
import java.util.concurrent.*;

public class Futures {
    public static void main(String[] args) {
        try (ExecutorService io = Executors.newFixedThreadPool(2)) {
            CompletableFuture<Integer> price = CompletableFuture.supplyAsync(() -> 40, io);
            CompletableFuture<Integer> tax = CompletableFuture.supplyAsync(() -> 2, io);

            int total = price.thenCombine(tax, Integer::sum)
                             .orTimeout(1, TimeUnit.SECONDS)
                             .exceptionally(ex -> -1)
                             .join();
            System.out.println(total);   // 42

            CompletableFuture<String> failing = CompletableFuture
                .supplyAsync(() -> { throw new IllegalStateException("boom"); }, io);
            System.out.println(failing.handle((v, ex) -> ex == null ? v : "failed: " + ex.getCause().getMessage()).join());
        }
    }
}
```

### 27. Which `java.util.concurrent` utilities should you know?

| Class | Use |
|---|---|
| `ReentrantLock`, `ReadWriteLock`, `StampedLock` | Explicit locks with `tryLock`, timeouts, and fairness |
| `Condition` | Wait and signal on a lock, like `wait`/`notify` |
| `CountDownLatch` | One-shot: wait until N events happen |
| `CyclicBarrier`, `Phaser` | Reusable rendezvous of N threads |
| `Semaphore` | Limit concurrent access to a resource |
| `BlockingQueue` (`ArrayBlockingQueue`, `LinkedBlockingQueue`) | Producer-consumer hand-off |
| `AtomicInteger`, `AtomicReference`, `LongAdder` | Lock-free counters and CAS |
| `CopyOnWriteArrayList` | Read-heavy lists with rare writes |
| `ThreadLocal` | Per-thread state (be careful with pools and virtual threads) |

Always unlock in `finally`.

```java
import java.util.concurrent.*;
import java.util.concurrent.locks.*;

public class Locking {
    private final Lock lock = new ReentrantLock();
    private int value;

    void inc() {
        lock.lock();
        try { value++; } finally { lock.unlock(); }
    }

    public static void main(String[] args) throws Exception {
        Locking l = new Locking();
        CountDownLatch done = new CountDownLatch(2);
        for (int i = 0; i < 2; i++) {
            Thread.ofPlatform().start(() -> {
                for (int j = 0; j < 1000; j++) l.inc();
                done.countDown();
            });
        }
        done.await();
        System.out.println(l.value);   // 2000
    }
}
```

### 28. What is a deadlock and how do you prevent it?

A deadlock happens when threads hold locks and each waits for a lock held by another. The four conditions are mutual exclusion, hold and wait, no preemption, and circular wait. Prevent it by always acquiring locks in a fixed global order, holding fewer locks for less time, using `tryLock` with a timeout, or avoiding shared locks with message passing and immutable data. Diagnose with `jstack <pid>` or `jcmd <pid> Thread.print`, which report "Found one Java-level deadlock".

```java
public class Deadlock {
    static final Object A = new Object(), B = new Object();

    // Both threads lock in the same order (A, then B): no deadlock.
    static void work(String name) {
        synchronized (A) {
            synchronized (B) {
                System.out.println(name + " has both locks");
            }
        }
    }

    public static void main(String[] args) throws Exception {
        Thread t1 = new Thread(() -> work("t1"));
        Thread t2 = new Thread(() -> work("t2"));
        t1.start(); t2.start();
        t1.join(); t2.join();
    }
}
```

### 29. What are the date and time classes to use?

Use `java.time` (Java 8+), which is immutable and thread-safe. Avoid `java.util.Date`, `Calendar`, and `SimpleDateFormat` (mutable, not thread-safe, confusing months and years) except at legacy boundaries, where `Date.toInstant()` and `Date.from(instant)` convert.

- `Instant`: a point on the UTC timeline. Store and transmit timestamps with it.
- `LocalDate`, `LocalDateTime`: no zone. Use for birthdays or schedules, not for exact moments.
- `ZonedDateTime`, `OffsetDateTime`: with zone or offset.
- `Duration` (time-based) and `Period` (date-based), `DateTimeFormatter` (thread-safe).
- Inject a `Clock` so time-dependent code is testable.

```java
import java.time.*;
import java.time.format.DateTimeFormatter;

public class Time {
    public static void main(String[] args) {
        Clock fixed = Clock.fixed(Instant.parse("2026-12-01T10:15:30Z"), ZoneOffset.UTC);
        Instant now = Instant.now(fixed);
        ZonedDateTime ny = now.atZone(ZoneId.of("America/New_York"));
        System.out.println(ny.format(DateTimeFormatter.ISO_OFFSET_DATE_TIME));
        System.out.println(Duration.between(now, now.plusSeconds(90)).toMinutes());
        System.out.println(Period.between(LocalDate.of(2026, 1, 31), LocalDate.of(2026, 12, 1)));
    }
}
```

---

## Advanced

### 30. What are virtual threads?

Virtual threads (Project Loom, final in Java 21) are lightweight threads scheduled by the JVM onto a small pool of carrier (platform) threads. A virtual thread that blocks on I/O, `sleep`, or a lock from `java.util.concurrent` is unmounted from its carrier, so you can run hundreds of thousands of them with simple blocking code, instead of async callbacks. They suit I/O-bound, request-per-thread servers. They do not speed up CPU-bound work.

Guidelines:

- Create one per task. Never pool them.
- Limit access to scarce resources (database connections) with a `Semaphore`, not with pool size.
- Avoid long `synchronized` blocks around blocking calls. In Java 21 to 23 they pin the carrier. Java 24 removed most `synchronized` pinning (JEP 491). Native calls still pin.
- Be careful with `ThreadLocal`: with millions of threads, per-thread caches become expensive.
- `Thread.isVirtual()` tells them apart.

```java
import java.time.Duration;
import java.util.concurrent.*;
import java.util.stream.IntStream;

public class Virtual {
    public static void main(String[] args) throws Exception {
        try (ExecutorService ex = Executors.newVirtualThreadPerTaskExecutor()) {
            var futures = IntStream.range(0, 10_000)
                .mapToObj(i -> ex.submit(() -> {
                    Thread.sleep(Duration.ofMillis(100));   // blocking is cheap here
                    return i;
                })).toList();
            long sum = 0;
            for (var f : futures) sum += f.get();
            System.out.println(sum);
        }
        Thread t = Thread.ofVirtual().name("v1").start(() ->
            System.out.println(Thread.currentThread().isVirtual()));
        t.join();
    }
}
```

### 31. What is structured concurrency, and what is its status?

Structured concurrency (`StructuredTaskScope`) treats related subtasks as one unit of work: they start in a scope, and the scope does not exit until all subtasks finish or are cancelled. If one fails, the others are cancelled, and errors and thread dumps keep the parent-child relationship. It replaces ad hoc `ExecutorService` plus `Future` code for fan-out/fan-in.

Status: it has been a preview API since Java 21 (JEP 453), re-previewed in each release with API changes (in Java 25 the constructors were replaced by `StructuredTaskScope.open()` factory methods, JEP 505). In Java 25 you must run with `--enable-preview`. Some sources report finalization in a later release, so check the current JEP before relying on it. Do not use preview APIs in LTS production code without a plan to track API changes.

Scoped values (`ScopedValue`) are the immutable, bounded-lifetime alternative to `ThreadLocal` for passing context to child tasks. They were finalized in Java 25 (JEP 506) after several previews. Verify against your JDK's release notes.

### 32. How is JVM memory organized?

- **Heap:** all objects and arrays, shared by threads, managed by the GC, split into generations (young and old) in most collectors. Set with `-Xms`/`-Xmx`.
- **Metaspace:** class metadata, in native memory (replaced PermGen in Java 8). Bounded by `-XX:MaxMetaspaceSize`.
- **Thread stacks:** one per platform thread with frames for local variables and calls. Size set by `-Xss`. Too deep recursion causes `StackOverflowError`.
- **Code cache:** JIT-compiled code.
- **Direct memory and native memory:** `ByteBuffer.allocateDirect`, JNI, and the Foreign Function and Memory API (final in Java 22).

Common errors: `OutOfMemoryError: Java heap space`, `Metaspace`, `unable to create native thread`. Tools: `jcmd`, `jmap -histo`, `jstat`, Java Flight Recorder, and heap-dump analysis in Eclipse MAT. Use `-XX:+HeapDumpOnOutOfMemoryError`. In containers, the JVM sizes the heap from the container limit (default max heap is 25% of memory, tune with `-XX:MaxRAMPercentage`).

### 33. How does garbage collection work and which collector should you choose?

The GC reclaims objects that are no longer reachable from GC roots (thread stacks, static fields, JNI references). Most objects die young, so collectors use generations: minor collections clean the young area cheaply, major or mixed collections clean old data.

| Collector | Flag | Goal |
|---|---|---|
| G1 | `-XX:+UseG1GC` (default on server-class machines since Java 9) | Balanced throughput and pause time; region-based; pause target `-XX:MaxGCPauseMillis` |
| ZGC | `-XX:+UseZGC` | Sub-millisecond pauses on large heaps; concurrent. Generational mode is the default since Java 23 and non-generational mode was removed in Java 24 |
| Shenandoah | `-XX:+UseShenandoahGC` | Low pauses, concurrent compaction (not in every vendor build) |
| Parallel | `-XX:+UseParallelGC` | Maximum throughput for batch jobs |
| Serial | `-XX:+UseSerialGC` | Small heaps and single-core containers |

Start with the default G1. Switch to ZGC when pause time matters and heaps are large. Measure with GC logs (`-Xlog:gc*`) before tuning. A memory leak in Java means objects that stay reachable by mistake: static collections, unbounded caches, listeners never removed, and `ThreadLocal` values in pooled threads.

### 34. Why is `finalize()` deprecated, and how do you release resources?

`Object.finalize()` is deprecated for removal since Java 18 (JEP 421). Finalizers run at unpredictable times, may never run, slow down GC, can resurrect objects, and have security problems. Release resources deterministically with `AutoCloseable` and try-with-resources. As a safety net for native resources, use `java.lang.ref.Cleaner`, which must not reference the object it cleans. Use `WeakReference` and `WeakHashMap` for caches keyed by identity, and prefer a real cache library with size limits.

```java
import java.lang.ref.Cleaner;

public class Handle implements AutoCloseable {
    private static final Cleaner CLEANER = Cleaner.create();

    private static class State implements Runnable {      // must not reference Handle
        public void run() { System.out.println("native resource freed"); }
    }

    private final Cleaner.Cleanable cleanable = CLEANER.register(this, new State());

    @Override public void close() { cleanable.clean(); }   // idempotent

    public static void main(String[] args) {
        try (Handle h = new Handle()) {
            System.out.println("using handle");
        }
    }
}
```

### 35. What are classloaders and the Java module system?

A **classloader** loads classes on demand. The default hierarchy is bootstrap (core JDK), platform, and application. Loading delegates to the parent first. A class is identified by its name and its loader, so the same class loaded by two loaders is two types, which is the source of many `ClassCastException` and `NoClassDefFoundError` surprises in application servers and plugins.

The **module system** (JPMS, Java 9) groups packages into modules declared in `module-info.java`. A module states what it `requires` and which packages it `exports`, giving strong encapsulation: non-exported packages are inaccessible, even through reflection (unless `opens`). Since Java 17, JDK internals are strongly encapsulated, so old `--illegal-access` workarounds no longer work. Many applications still run on the classpath as the unnamed module. `jlink` builds a minimal runtime image from the modules you need.

```java
// module-info.java
module com.example.orders {
    requires java.sql;
    requires transitive com.example.common;
    exports com.example.orders.api;
    opens com.example.orders.model to com.fasterxml.jackson.databind;
}
```

### 36. What are reflection and annotations, and what are their costs?

Reflection inspects and manipulates classes, methods, and fields at run time (`Class.forName`, `getDeclaredMethod`, `Method.invoke`). Frameworks (Spring, Hibernate, Jackson) use it. Costs: slower than direct calls, no compile-time checking, it breaks encapsulation (`setAccessible` is restricted by modules), and it needs extra configuration for GraalVM native images.

Annotations are metadata. Retention decides when they are visible: `SOURCE` (compiler only), `CLASS` (in bytecode), `RUNTIME` (readable by reflection). Frameworks need `RUNTIME`. Annotation processors generate code at compile time and avoid run-time reflection.

```java
import java.lang.annotation.*;
import java.lang.reflect.Method;

public class Reflect {
    @Retention(RetentionPolicy.RUNTIME)
    @Target(ElementType.METHOD)
    @interface Audited { String value() default "default"; }

    @Audited("hello")
    public void hello() { System.out.println("hello called"); }

    public static void main(String[] args) throws Exception {
        Method m = Reflect.class.getMethod("hello");
        System.out.println(m.getAnnotation(Audited.class).value());
        m.invoke(new Reflect());
    }
}
```

### 37. What are the problems with Java serialization?

Native serialization (`Serializable`) is a security and maintenance risk. Deserializing untrusted data can run attacker-controlled code through gadget chains, it exposes private state, and `serialVersionUID` mismatches break compatibility. Effective Java and the JDK team recommend avoiding it. Use JSON, Protocol Buffers, or Avro for data exchange. If you must deserialize, set an `ObjectInputFilter` (JEP 290, and a process-wide filter with `-Djdk.serialFilter`), mark sensitive fields `transient`, and never deserialize untrusted input.

### 38. How do you implement a thread-safe Singleton?

Prefer to let a DI container manage single instances (see [Dependency Injection](../design-patterns/README.md#26-dependency-injection)). For when a singleton is appropriate and why it is often harmful, see [Singleton Pattern](../design-patterns/README.md#3-singleton-pattern). Without a container, the simplest safe options are an enum or the initialization-on-demand holder idiom. Class initialization is guaranteed thread-safe by the JVM, and the holder is lazy.

```java
public class Singletons {
    enum Registry {                   // safe against reflection and serialization
        INSTANCE;
        String label() { return "registry"; }
    }

    static final class Config {
        private Config() {}
        private static class Holder { static final Config INSTANCE = new Config(); }
        static Config get() { return Holder.INSTANCE; }
    }

    public static void main(String[] args) {
        System.out.println(Registry.INSTANCE.label());
        System.out.println(Config.get() == Config.get());   // true
    }
}
```

Double-checked locking also works, but only if the instance field is `volatile`.
