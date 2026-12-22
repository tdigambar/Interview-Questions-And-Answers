/**
 * Vanilla JavaScript To-Do List
 *
 * HOW TO RUN (no build step, no dependencies)
 *   1. Save this file next to an index.html that contains:
 *
 *        <!doctype html>
 *        <html lang="en">
 *          <head><meta charset="utf-8"><title>Todo</title></head>
 *          <body>
 *            <div id="app"></div>
 *            <script src="todo-list-vanilla.js"></script>
 *          </body>
 *        </html>
 *
 *   2. Open index.html in a browser (double-click it, or run `npx serve .`).
 *
 * The script mounts itself into #app. To mount elsewhere, load the script and call
 * `new TodoList(document.getElementById('my-container'))`.
 *
 * DESIGN NOTES
 * - The page shell (form, filters, list) is built once. Only the list items and the
 *   counters are re-rendered, so the input keeps its focus and any text being typed.
 * - User text is only ever assigned through `textContent`, never `innerHTML`, so a
 *   todo such as `<img src=x onerror=alert(1)>` is displayed as plain text (no XSS).
 * - One delegated listener on the <ul> handles every checkbox and delete button,
 *   instead of two listeners per item.
 * - Accessibility: real <label>, <form>, <button> and <ul> elements; filter buttons
 *   expose `aria-pressed`; icon-free buttons have descriptive `aria-label`s; a polite
 *   live region announces the remaining count; focus moves to the input after delete.
 */

class TodoList {
  static FILTERS = ['all', 'active', 'completed'];
  static STYLE_ID = 'todo-list-vanilla-styles';
  static STYLES = `
    .todo { max-width: 600px; margin: 0 auto; padding: 20px; font-family: system-ui, sans-serif; }
    .todo-form { display: flex; gap: 8px; margin-bottom: 16px; }
    .todo-form label { position: absolute; left: -9999px; }  /* visually hidden, still read by screen readers */
    .todo-input { flex: 1; padding: 8px; border: 1px solid #767676; border-radius: 4px; }
    .todo button { padding: 6px 12px; border: 1px solid #767676; border-radius: 4px; background: #f8f9fa; color: #111; cursor: pointer; }
    .todo button[aria-pressed="true"] { background: #0b5ed7; border-color: #0b5ed7; color: #fff; }
    .todo-add { background: #146c43 !important; border-color: #146c43 !important; color: #fff !important; }
    .todo-filters { display: flex; gap: 8px; margin-bottom: 16px; }
    .todo-list { list-style: none; margin: 0; padding: 0; }
    .todo-item { display: flex; align-items: center; gap: 10px; padding: 8px; margin: 4px 0; border: 1px solid #ddd; border-radius: 4px; background: #fff; }
    .todo-item.is-done { background: #d1e7dd; }
    .todo-item.is-done .todo-text { text-decoration: line-through; }
    .todo-item label { display: flex; align-items: center; gap: 10px; flex: 1; cursor: pointer; overflow-wrap: anywhere; }
    .todo-delete { background: #b02a37 !important; border-color: #b02a37 !important; color: #fff !important; }
    .todo button:focus-visible, .todo-input:focus-visible, .todo-item input:focus-visible { outline: 3px solid #ffbf47; outline-offset: 2px; }
    .todo-empty, .todo-status { color: #495057; text-align: center; }
  `;

  #todos = [];
  #filter = 'all';
  #nextId = 1;
  #els = {};

  constructor(container) {
    if (!(container instanceof HTMLElement)) {
      throw new TypeError('TodoList needs a DOM element to mount into');
    }
    this.container = container;
    this.#injectStyles();
    this.#buildShell();
    this.render();
  }

  // ----- State (no DOM access) -----

  addTodo(text) {
    const trimmed = String(text).trim();
    if (!trimmed) return null; // ignore blank input
    const todo = { id: this.#nextId++, text: trimmed, completed: false, createdAt: new Date().toISOString() };
    this.#todos.push(todo);
    this.render();
    return todo;
  }

  toggleTodo(id) {
    const todo = this.#todos.find((t) => t.id === id);
    if (!todo) return;
    todo.completed = !todo.completed;
    this.render();
  }

  deleteTodo(id) {
    this.#todos = this.#todos.filter((t) => t.id !== id);
    this.render();
  }

  setFilter(filter) {
    if (!TodoList.FILTERS.includes(filter)) return;
    this.#filter = filter;
    this.render();
  }

  getFilteredTodos() {
    switch (this.#filter) {
      case 'active':
        return this.#todos.filter((t) => !t.completed);
      case 'completed':
        return this.#todos.filter((t) => t.completed);
      default:
        return this.#todos;
    }
  }

  getStats() {
    const completed = this.#todos.filter((t) => t.completed).length;
    return { total: this.#todos.length, active: this.#todos.length - completed, completed };
  }

  // ----- DOM -----

  /** Tiny element factory. Text always goes through textContent, never innerHTML. */
  #el(tag, { text, attrs = {}, className, on = {} } = {}, ...children) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    for (const [name, value] of Object.entries(attrs)) node.setAttribute(name, value);
    for (const [type, handler] of Object.entries(on)) node.addEventListener(type, handler);
    node.append(...children);
    return node;
  }

  #injectStyles() {
    if (document.getElementById(TodoList.STYLE_ID)) return;
    const style = this.#el('style', { text: TodoList.STYLES, attrs: { id: TodoList.STYLE_ID } });
    document.head.append(style);
  }

  #buildShell() {
    const inputId = `todo-input-${Math.random().toString(36).slice(2, 8)}`;
    const input = this.#el('input', {
      className: 'todo-input',
      attrs: { id: inputId, type: 'text', placeholder: 'Add a new todo...', autocomplete: 'off' },
    });
    const form = this.#el(
      'form',
      {
        className: 'todo-form',
        on: {
          submit: (event) => {
            event.preventDefault();
            if (this.addTodo(input.value)) input.value = '';
            input.focus();
          },
        },
      },
      this.#el('label', { text: 'New todo', attrs: { for: inputId } }),
      input,
      this.#el('button', { text: 'Add Todo', className: 'todo-add', attrs: { type: 'submit' } }),
    );

    const filterButtons = {};
    const filters = this.#el('div', { className: 'todo-filters', attrs: { role: 'group', 'aria-label': 'Filter todos' } });
    for (const name of TodoList.FILTERS) {
      filterButtons[name] = this.#el('button', {
        attrs: { type: 'button' },
        on: { click: () => this.setFilter(name) },
      });
      filters.append(filterButtons[name]);
    }

    const status = this.#el('p', { className: 'todo-status', attrs: { role: 'status', 'aria-live': 'polite' } });
    const empty = this.#el('p', { className: 'todo-empty' });
    const list = this.#el('ul', {
      className: 'todo-list',
      attrs: { 'aria-label': 'Todo items' },
      on: {
        // Event delegation: one listener serves every item, including future ones.
        change: (event) => {
          const id = this.#idFrom(event.target);
          if (id !== null && event.target.matches('input[type="checkbox"]')) this.toggleTodo(id);
        },
        click: (event) => {
          const button = event.target.closest('button[data-action="delete"]');
          const id = button && this.#idFrom(button);
          if (id !== null && id !== undefined) {
            this.deleteTodo(id);
            input.focus(); // the focused button disappears, so move focus somewhere sensible
          }
        },
      },
    });

    const root = this.#el(
      'section',
      { className: 'todo', attrs: { 'aria-labelledby': `${inputId}-title` } },
      this.#el('h1', { text: 'Vanilla JS Todo List', attrs: { id: `${inputId}-title` } }),
      form,
      filters,
      status,
      list,
      empty,
    );
    this.container.replaceChildren(root);
    this.#els = { input, filterButtons, status, empty, list };
  }

  #idFrom(node) {
    const item = node.closest('li[data-id]');
    return item ? Number(item.dataset.id) : null;
  }

  #renderItem(todo) {
    const checkbox = this.#el('input', { attrs: { type: 'checkbox' } });
    checkbox.checked = todo.completed;
    return this.#el(
      'li',
      { className: `todo-item${todo.completed ? ' is-done' : ''}`, attrs: { 'data-id': String(todo.id) } },
      this.#el('label', {}, checkbox, this.#el('span', { text: todo.text, className: 'todo-text' })),
      this.#el('button', {
        text: 'Delete',
        className: 'todo-delete',
        attrs: { type: 'button', 'data-action': 'delete', 'aria-label': `Delete "${todo.text}"` },
      }),
    );
  }

  render() {
    const { filterButtons, status, empty, list } = this.#els;
    const stats = this.getStats();

    const labels = { all: `All (${stats.total})`, active: `Active (${stats.active})`, completed: `Completed (${stats.completed})` };
    for (const name of TodoList.FILTERS) {
      filterButtons[name].textContent = labels[name];
      filterButtons[name].setAttribute('aria-pressed', String(name === this.#filter));
    }

    status.textContent = `${stats.active} ${stats.active === 1 ? 'item' : 'items'} left`;

    const visible = this.getFilteredTodos();
    list.replaceChildren(...visible.map((todo) => this.#renderItem(todo))); // one batched DOM update
    empty.hidden = visible.length > 0;
    empty.textContent = this.#filter === 'all' ? 'No todos yet. Add one above!' : `No ${this.#filter} todos.`;
  }
}

// Auto-mount when the page has <div id="app"></div>.
if (typeof document !== 'undefined') {
  const mount = () => {
    const container = document.getElementById('app');
    if (container) window.todoApp = new TodoList(container);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
}
