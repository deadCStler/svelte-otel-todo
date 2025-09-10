let todos = [];
let nextId = 0;

export function getAll() {
  return todos;
}

export function getById(id) {
  return todos.find((t) => t.id === id);
}

export function createTodo(text) {
  const todo = {
    id: String(++nextId),
    text,
    done: false,
    createdAt: new Date().toISOString(),
  };
  todos.push(todo);
  return todo;
}

export function updateTodo(id, patch) {
  const t = getById(id);
  if (!t) return null;
  Object.assign(t, patch);
  return t;
}

export function deleteTodo(id) {
  const idx = todos.findIndex((t) => t.id === id);
  if (idx === -1) return false;
  todos.splice(idx, 1);
  return true;
}
