import { getById, updateTodo, deleteTodo } from "$lib/todos.js";

export async function GET({ params }) {
  const todo = getById(params.id);
  if (!todo) {
    return new Response(JSON.stringify({ error: "Not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }
  return new Response(JSON.stringify(todo), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function PUT({ params, request }) {
  try {
    const body = await request.json();
    const allowed = {};
    if ("text" in body) allowed.text = String(body.text);
    if ("done" in body) allowed.done = Boolean(body.done);

    const updated = updateTodo(params.id, allowed);
    if (!updated) {
      return new Response(JSON.stringify({ error: "Not found" }), {
        status: 404,
        headers: { "Content-Type": "application/json" },
      });
    }
    return new Response(JSON.stringify(updated), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "invalid JSON" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function DELETE({ params }) {
  const ok = deleteTodo(params.id);
  if (!ok) {
    return new Response(JSON.stringify({ error: "Not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }
  return new Response(null, { status: 204 });
}
