# 13. Text Editor with Undo and Redo (Command and Memento)

An editor core that supports insert, delete, undo, redo, grouped actions, and checkpoints. It is the cleanest way to show Command (reversible operations) and Memento (snapshots) side by side, and when to choose each.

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

- `insert(pos, text)` and `delete(pos, length)` on a document.
- `undo()` and `redo()` with unlimited depth (configurable limit).
- A new edit after an undo clears the redo history.
- Group several edits into one undo step (a macro, for example "replace all").
- Save and restore a named checkpoint of the whole document.

Non-functional:

- Each command is small and testable alone.
- Undo must restore exactly the previous text, including after deletes.
- Memory for history is bounded.

## Clarifying Questions

- Single user or collaborative editing? (Collaborative needs operational transformation or CRDTs, which is a different problem.)
- Plain text, or rich text and multiple cursors?
- Is the history persisted across sessions?
- Should consecutive typing merge into one undo step?

## Entities and Class Diagram

```mermaid
classDiagram
    class Editor {
        +execute(command)
        +undo() boolean
        +redo() boolean
        +checkpoint() Memento
        +restore(memento)
    }
    class Document {
        +text string
        +insertAt(pos, text)
        +deleteAt(pos, len) string
    }
    class Command {
        <<interface>>
        +apply(doc)
        +revert(doc)
    }
    class Memento {
        +text string
    }
    Editor --> Document
    Editor "1" o-- "*" Command : undo and redo stacks
    Command <|.. InsertCommand
    Command <|.. DeleteCommand
    Command <|.. MacroCommand
    MacroCommand "1" o-- "*" Command
    Editor ..> Memento
```

## Key Design Decisions

- Command pattern: each edit knows how to apply and revert itself. `DeleteCommand` remembers the text it removed when applied, so revert can put it back. History is two stacks, undo and redo.
- Memento for coarse snapshots (named versions, autosave): store an immutable copy of the state. It is simple and obviously correct but costs O(n) memory per snapshot. Commands cost O(change size).
- Which to use: commands for fine-grained undo on large documents, mementos for small state or checkpoints. Many editors use both.
- Composite: `MacroCommand` holds a list of commands, applies them in order and reverts them in reverse order. That gives atomic grouping for free.
- Pushing a new command clears the redo stack, because the redo branch no longer follows from the current state.
- History is bounded by dropping the oldest command when the limit is exceeded.
- Java mapping: `Deque<Command>` for both stacks, same interfaces; Swing's `UndoManager` is the library version.

## Implementation

Run with `node 13-text-editor-undo-redo.ts`.

```ts
import assert from 'node:assert/strict';

class Document {
  text = '';
  insertAt(pos: number, s: string) {
    if (pos < 0 || pos > this.text.length) throw new RangeError(`bad position ${pos}`);
    this.text = this.text.slice(0, pos) + s + this.text.slice(pos);
  }
  deleteAt(pos: number, len: number): string {
    if (pos < 0 || len < 0 || pos + len > this.text.length) throw new RangeError('bad range');
    const removed = this.text.slice(pos, pos + len);
    this.text = this.text.slice(0, pos) + this.text.slice(pos + len);
    return removed;
  }
}

interface Command { apply(d: Document): void; revert(d: Document): void }

class InsertCommand implements Command {
  private pos: number;
  private s: string;
  constructor(pos: number, s: string) { this.pos = pos; this.s = s; }
  apply(d: Document) { d.insertAt(this.pos, this.s); }
  revert(d: Document) { d.deleteAt(this.pos, this.s.length); }
}

class DeleteCommand implements Command {
  private pos: number;
  private len: number;
  private removed = '';
  constructor(pos: number, len: number) { this.pos = pos; this.len = len; }
  apply(d: Document) { this.removed = d.deleteAt(this.pos, this.len); }
  revert(d: Document) { d.insertAt(this.pos, this.removed); }
}

class MacroCommand implements Command {
  private commands: Command[];
  constructor(commands: Command[]) { this.commands = commands; }
  apply(d: Document) { this.commands.forEach((c) => c.apply(d)); }
  revert(d: Document) { [...this.commands].reverse().forEach((c) => c.revert(d)); }
}

class Memento { readonly text: string; constructor(text: string) { this.text = text; } }

class Editor {
  private doc = new Document();
  private undoStack: Command[] = [];
  private redoStack: Command[] = [];
  private limit: number;
  constructor(limit = 100) { this.limit = limit; }

  get text() { return this.doc.text; }

  execute(c: Command) {
    c.apply(this.doc); // if this throws, nothing is recorded
    this.undoStack.push(c);
    if (this.undoStack.length > this.limit) this.undoStack.shift();
    this.redoStack = [];
  }
  undo(): boolean {
    const c = this.undoStack.pop();
    if (!c) return false;
    c.revert(this.doc);
    this.redoStack.push(c);
    return true;
  }
  redo(): boolean {
    const c = this.redoStack.pop();
    if (!c) return false;
    c.apply(this.doc);
    this.undoStack.push(c);
    return true;
  }
  checkpoint(): Memento { return new Memento(this.doc.text); }
  restore(m: Memento) { // restoring is itself undoable: express it as replace-all
    const old = this.doc.text;
    this.execute(new MacroCommand([new DeleteCommand(0, old.length), new InsertCommand(0, m.text)]));
  }
}

// Demo
const ed = new Editor();
ed.execute(new InsertCommand(0, 'Hello'));
ed.execute(new InsertCommand(5, ' world'));
console.log('1:', JSON.stringify(ed.text));
ed.execute(new DeleteCommand(0, 6));
console.log('2 after delete:', JSON.stringify(ed.text));
ed.undo();
console.log('3 after undo:', JSON.stringify(ed.text));
ed.undo();
console.log('4 after undo:', JSON.stringify(ed.text));
ed.redo();
console.log('5 after redo:', JSON.stringify(ed.text));
ed.execute(new InsertCommand(0, '>> ')); // new edit clears redo
console.log('6 redo possible:', ed.redo());

const saved = ed.checkpoint();
ed.execute(new MacroCommand([new DeleteCommand(3, 5), new InsertCommand(3, 'HELLO')])); // "replace Hello"
console.log('7 macro:', JSON.stringify(ed.text));
ed.undo(); // one undo reverts the whole macro
console.log('8 undo macro:', JSON.stringify(ed.text));
ed.execute(new InsertCommand(0, 'junk'));
ed.restore(saved);
console.log('9 restored:', JSON.stringify(ed.text));
ed.undo();
console.log('10 undo restore:', JSON.stringify(ed.text));
assert.throws(() => ed.execute(new DeleteCommand(0, 999)), RangeError);
assert.equal(ed.text, 'junk>> Hello world');
console.log('ok');
```

Expected output:

```text
1: "Hello world"
2 after delete: "world"
3 after undo: "Hello world"
4 after undo: "Hello"
5 after redo: "Hello world"
6 redo possible: false
7 macro: ">> HELLO world"
8 undo macro: ">> Hello world"
9 restored: ">> Hello world"
10 undo restore: "junk>> Hello world"
ok
```

## Extensions

- Coalescing: merge consecutive single-character inserts at adjacent positions into one command (`mergeWith(next)` on the command, called by `execute`).
- Cursor and selection restore: store cursor position in each command so undo puts the caret back.
- Efficient large documents: replace the string with a rope or piece table so insert and delete are O(log n).
- Persistent history: serialize commands as JSON operations and replay.
- Collaborative editing: operational transformation or CRDTs (Yjs, Automerge); undo then becomes "undo my own operations".
- Multiple documents: one `Editor` per document, plus a workspace holding them.
- Same pattern in other domains: drawing apps (shapes), spreadsheets, form builders.

## Complexity

- `execute`, `undo`, `redo`: O(n) here because of string slicing; O(log n) with a rope.
- Memory: O(sum of edit sizes) for commands; O(n) per memento.
