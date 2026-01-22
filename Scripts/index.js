const BASE_URL = "https://localhost:7022/api/TodoList";

/* =======================
   GET all todos
   ======================= */
 async function getAllTodos() {
    const response = await fetch(BASE_URL);
    return await response.json();
}

/* =======================
   GET todo by ID
   ======================= */
async function getTodoById(id) {
    const response = await fetch(`${BASE_URL}/${id}`);
    return await response.json();
}

/* =======================
   CREATE new todo
   ======================= */
async function createTodo(todo) {
    const response = await fetch(BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(todo)
    });

    return await response.json();
}

/* =======================
   UPDATE todo
   ======================= */
async function updateTodo(id, todo) {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(todo)
    });

    return await response.ok;
}

/* =======================
   DELETE todo
   ======================= */
async function deleteTodo(id) {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE"
    });

    return response.ok;
}
