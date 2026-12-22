# 14. In-Memory File System (Composite Pattern)

A tree of files and directories with paths, listing, size, search, move, and delete. It is the canonical use of the Composite pattern, and it also tests path parsing and edge-case handling.

Related: [Design Patterns](../../design-patterns/README.md), [SOLID](../../solid/README.md), [OOP](../../oop/README.md), [System Design](../../system-design/README.md), [Machine Coding](../../machine-coding/README.md), [Study Guide](../../study-guide/README.md)

Back to [Low-Level Design and Backend Machine Coding](../README.md).

## Table of Contents

- [Requirements](#requirements)
- [Clarifying Questions](#clarifying-questions)
- [Entities and Class Diagram](#entities-and-class-diagram)
- [Key Design Decisions](#key-design-decisions)
- [Implementation](#implementation)
- [Extensions](#extensions)
- [Complexity](#complexity)

## Requirements

Functional:

- `mkdir(path)` creates all missing directories (like `mkdir -p`).
- `writeFile(path, content)` creates or overwrites a file. Parent directory must exist.
- `readFile(path)`, `ls(path)` (sorted names, directories end with `/`), `du(path)` (total bytes), `find(path, predicate)`.
- `mv(src, dst)` and `rm(path)`.
- Paths are absolute, may contain `.` and `..`.

Non-functional:

- Operations on a file and a directory go through the same interface where the semantics match (size, walk).
- Clear errors: not found, not a directory, already exists.
- Moving a directory into itself is rejected.

## Clarifying Questions

- Permissions, owners, timestamps? Symlinks and hard links?
- Maximum file size and path length?
- Is concurrent access in scope (locks per node)?
- Do we need wildcard search (`*.ts`) or regex?

## Entities and Class Diagram

```mermaid
classDiagram
    class FsNode {
        <<abstract>>
        +name string
        +parent DirNode
        +size() number
        +walk() FsNode[]
    }
    class FileNode {
        +content string
    }
    class DirNode {
        +children Map
        +add(node)
        +remove(name)
    }
    class FileSystem {
        +mkdir(path)
        +writeFile(path, content)
        +readFile(path) string
        +ls(path) string[]
        +du(path) number
        +find(path, predicate) string[]
        +mv(src, dst)
        +rm(path)
    }
    FsNode <|-- FileNode
    FsNode <|-- DirNode
    DirNode "1" o-- "*" FsNode
    FileSystem --> DirNode : root
```

## Key Design Decisions

- Composite: `FileNode` and `DirNode` share `FsNode`. `size()` on a directory sums its children recursively, and callers do not check types.
- Children are a `Map<name, node>`: O(1) lookup per path segment and no duplicate names by construction.
- Each node keeps a `parent` pointer so `mv` can detach and `pathOf` can reconstruct a path. The cost is keeping the pointer consistent; all structure changes go through `DirNode.add` and `remove`.
- Path resolution is one function that handles `.` and `..` and returns a node or throws. Every public method uses it, so error behavior is uniform.
- `walk()` is a generator (lazy, depth-first). `find` and `du` use it, so adding a new query needs no new traversal code. This is the Visitor idea without the boilerplate.
- Cycle guard in `mv`: walk up from the destination and refuse if the source appears.
- Java mapping: abstract class with `FileNode` and `DirNode`, `TreeMap` children for sorted listing, `Files.walkFileTree` is the library equivalent.

## Implementation

Run with `node 14-file-system.ts`.

```ts
import assert from 'node:assert/strict';

class FsError extends Error {}

abstract class FsNode {
  name: string;
  parent: DirNode | null = null;
  constructor(name: string) { this.name = name; }
  abstract size(): number;
  *walk(): Generator<FsNode> { yield this; }
  path(): string {
    const parts: string[] = [];
    for (let n: FsNode | null = this; n && n.parent; n = n.parent) parts.unshift(n.name);
    return '/' + parts.join('/');
  }
}

class FileNode extends FsNode {
  content: string;
  constructor(name: string, content: string) { super(name); this.content = content; }
  size() { return Buffer.byteLength(this.content); }
}

class DirNode extends FsNode {
  readonly children = new Map<string, FsNode>();
  size() { let s = 0; for (const c of this.children.values()) s += c.size(); return s; }
  add(node: FsNode) {
    if (this.children.has(node.name)) throw new FsError(`already exists: ${node.name}`);
    this.children.set(node.name, node);
    node.parent = this;
  }
  remove(name: string) { const n = this.children.get(name)!; this.children.delete(name); n.parent = null; return n; }
  *walk(): Generator<FsNode> {
    yield this;
    for (const name of [...this.children.keys()].sort()) yield* this.children.get(name)!.walk();
  }
}

class FileSystem {
  private root = new DirNode('');

  private split(path: string): string[] {
    if (!path.startsWith('/')) throw new FsError(`path must be absolute: ${path}`);
    const out: string[] = [];
    for (const seg of path.split('/')) {
      if (seg === '' || seg === '.') continue;
      if (seg === '..') out.pop(); else out.push(seg);
    }
    return out;
  }
  private resolve(path: string): FsNode {
    let node: FsNode = this.root;
    for (const seg of this.split(path)) {
      if (!(node instanceof DirNode)) throw new FsError(`not a directory: ${node.path()}`);
      const next = node.children.get(seg);
      if (!next) throw new FsError(`not found: ${path}`);
      node = next;
    }
    return node;
  }
  private parentOf(path: string): { dir: DirNode; name: string } {
    const parts = this.split(path);
    const name = parts.pop();
    if (!name) throw new FsError('invalid path');
    const dir = this.resolve('/' + parts.join('/'));
    if (!(dir instanceof DirNode)) throw new FsError(`not a directory: ${dir.path()}`);
    return { dir, name };
  }

  mkdir(path: string) {
    let dir = this.root;
    for (const seg of this.split(path)) {
      let next = dir.children.get(seg);
      if (!next) { next = new DirNode(seg); dir.add(next); }
      if (!(next instanceof DirNode)) throw new FsError(`not a directory: ${next.path()}`);
      dir = next;
    }
  }
  writeFile(path: string, content: string) {
    const { dir, name } = this.parentOf(path);
    const existing = dir.children.get(name);
    if (existing instanceof FileNode) existing.content = content;
    else if (existing) throw new FsError(`is a directory: ${path}`);
    else dir.add(new FileNode(name, content));
  }
  readFile(path: string): string {
    const n = this.resolve(path);
    if (!(n instanceof FileNode)) throw new FsError(`is a directory: ${path}`);
    return n.content;
  }
  ls(path: string): string[] {
    const n = this.resolve(path);
    if (n instanceof FileNode) return [n.name];
    return [...(n as DirNode).children.values()].map((c) => c.name + (c instanceof DirNode ? '/' : '')).sort();
  }
  du(path: string): number { return this.resolve(path).size(); }
  find(path: string, predicate: (n: FsNode) => boolean): string[] {
    return [...this.resolve(path).walk()].filter(predicate).map((n) => n.path());
  }
  rm(path: string) {
    const { dir, name } = this.parentOf(path);
    if (!dir.children.has(name)) throw new FsError(`not found: ${path}`);
    dir.remove(name);
  }
  mv(src: string, dst: string) {
    const node = this.resolve(src);
    const { dir, name } = this.parentOf(dst);
    for (let n: FsNode | null = dir; n; n = n.parent) if (n === node) throw new FsError('cannot move into itself');
    node.parent!.remove(node.name);
    node.name = name;
    dir.add(node); // throws if the name exists; a production version would re-attach on failure
  }
}

// Demo
const fs = new FileSystem();
fs.mkdir('/home/asha/projects');
fs.writeFile('/home/asha/notes.txt', 'buy milk');
fs.writeFile('/home/asha/projects/app.ts', 'console.log(1);');
fs.writeFile('/home/asha/projects/README.md', '# app');
console.log('ls /home/asha:', fs.ls('/home/asha'));
console.log('du /home:', fs.du('/home'), 'bytes');
console.log('find *.ts:', fs.find('/', (n) => n instanceof FileNode && n.name.endsWith('.ts')));
fs.mv('/home/asha/projects', '/home/asha/work');
console.log('after mv:', fs.ls('/home/asha'), fs.readFile('/home/asha/work/app.ts'));
assert.throws(() => fs.mv('/home', '/home/asha/work/home'), /into itself/);
assert.throws(() => fs.readFile('/home/asha'), /is a directory/);
assert.throws(() => fs.ls('/nope'), /not found/);
assert.equal(fs.readFile('/home/asha/../asha/./notes.txt'), 'buy milk');
fs.rm('/home/asha/work');
console.log('after rm:', fs.ls('/home/asha'), 'du:', fs.du('/'));
console.log('ok');
```

Expected output:

```text
ls /home/asha: [ 'notes.txt', 'projects/' ]
du /home: 28 bytes
find *.ts: [ '/home/asha/projects/app.ts' ]
after mv: [ 'notes.txt', 'work/' ] console.log(1);
after rm: [ 'notes.txt' ] du: 8
ok
```

## Extensions

- Permissions: add `mode` and `owner` to `FsNode` and check them in `resolve` and write paths.
- Symlinks: a `LinkNode` whose `target` is a path, resolved with a hop limit to prevent loops.
- Copy (`cp -r`): a `clone()` method on `FsNode`, deep for directories.
- Timestamps and sorting by modified time: set them through a clock, as in the other problems.
- Search by size, extension, or content: pass richer predicates, or build an index.
- Watchers: emit events on change to the [event bus](./05-pubsub-event-bus.md).
- Quotas: maintain a running `size` per directory and update it on writes, so `du` is O(1) instead of O(subtree).
- Trie view: the same structure is a trie keyed by path segments, which is why prefix queries are cheap.

## Complexity

- Path resolution: O(depth) map lookups.
- `du`: O(subtree) as written; O(1) with cached sizes.
- `ls`: O(c log c) for c children because of sorting.
- `find`: O(subtree).
