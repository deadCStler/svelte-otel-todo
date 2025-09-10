<script>
    import { onMount } from "svelte";

    let todos = [];
    let text = "";
    let loading = false;
    let error = "";

    async function loadTodos() {
        loading = true;
        try {
            const res = await fetch("/api/todos");
            todos = await res.json();
        } catch (e) {
            error = "Failed to load todos";
        } finally {
            loading = false;
        }
    }

    onMount(() => {
        loadTodos();
    });

    async function addTodo() {
        if (!text.trim()) return;
        const res = await fetch("/api/todos", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text }),
        });

        if (res.ok) {
            const newTodo = await res.json();
            todos = [...todos, newTodo];
            text = "";
        } else {
            const err = await res.json().catch(() => ({}));
            alert(err.error || "Failed to create");
        }
    }

    async function toggleDone(todo) {
        const res = await fetch(`/api/todos/${todo.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ done: !todo.done }),
        });
        if (res.ok) {
            const updated = await res.json();
            todos = todos.map((t) => (t.id === updated.id ? updated : t));
        }
    }

    async function deleteTodo(id) {
        const res = await fetch(`/api/todos/${id}`, { method: "DELETE" });
        if (res.status === 204) {
            todos = todos.filter((t) => t.id !== id);
        } else {
            alert("Failed to delete");
        }
    }
</script>

<main>
    <h1>SvelteKit — OTel demo: Todo App</h1>
    <p>Simple demo for demonstrating frontend and backend traces.</p>

    <div style="margin:1rem 0;">
        <input
            type="text"
            bind:value={text}
            placeholder="New todo..."
            on:keydown={(e) => e.key === "Enter" && addTodo()}
        />
        <button on:click={addTodo}>Add</button>
        <button on:click={loadTodos} style="margin-left:0.5rem;">Reload</button>
    </div>

    {#if loading}
        <p>Loading…</p>
    {:else if error}
        <p style="color:red">{error}</p>
    {:else if todos.length === 0}
        <p>No todos yet — add one above.</p>
    {:else}
        <ul>
            {#each todos as t}
                <li class="todo">
                    <input
                        type="checkbox"
                        checked={t.done}
                        on:change={() => toggleDone(t)}
                    />
                    <span class:done={t.done}>{t.text}</span>
                    <small style="margin-left:auto; color:#666;"
                        >{new Date(t.createdAt).toLocaleTimeString()}</small
                    >
                    <button
                        on:click={() => deleteTodo(t.id)}
                        style="margin-left:0.5rem;">Delete</button
                    >
                </li>
            {/each}
        </ul>
    {/if}
</main>

<style>
    main {
        max-width: 720px;
        margin: 2rem auto;
        font-family: system-ui, sans-serif;
    }
    .todo {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 0;
    }
    .done {
        text-decoration: line-through;
        color: #888;
    }
    input[type="text"] {
        padding: 0.5rem;
        width: 60%;
    }
    button {
        padding: 0.4rem 0.6rem;
    }
</style>
