
const API_URL = "http://localhost:8080/api/todos";

async function request(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });

    if (!response.ok) {
        let message = `Error: ${response.status}`;

        try {
            const error = await response.json();
            message = error.message || message;
        } catch {
            // Response body may be empty.
        }

        throw new Error(message);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

// Get all todos
export function getTodos() {
    return request(API_URL);
}

// Create todo
export function createTodo(todo) {
    return request(API_URL, {
        method: "POST",
        body: JSON.stringify(todo),
    });
}

// Get todo by ID
export function getTodoById(id) {
    return request(`${API_URL}/${id}`);
}

// Update todo
export function updateTodo(id, todo) {
    return request(`${API_URL}/${id}`, {
        method: "PUT",
        body: JSON.stringify(todo),
    });
}

// Delete todo
export function deleteTodo(id) {
    return request(`${API_URL}/${id}`, {
        method: "DELETE",
    });
}
