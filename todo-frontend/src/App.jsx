
import { useEffect, useState } from "react";
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "../src/service/todoService.js";
import "./App.css";

const emptyForm = {
  title: "",
  description: "",
  isDone: false,
};

function App() {
  const [todos, setTodos] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadTodos() {
    setLoading(true);
    setError("");

    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTodos();
  }, []);

  function handleChange(event) {
    const { name, value, checked, type } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSaving(true);

    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        isDone: form.isDone,
      };

      if (editingId !== null) {
        await updateTodo(editingId, payload);
        setSuccess("Todo updated successfully.");
      } else {
        await createTodo(payload);
        setSuccess("Todo created successfully.");
      }

      resetForm();
      await loadTodos();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function startEditing(todo) {
    setEditingId(todo.id);
    setForm({
      title: todo.title ?? "",
      description: todo.description ?? "",
      isDone: Boolean(todo.isDone),
    });
    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this todo?")) {
      return;
    }

    setError("");
    setSuccess("");

    try {
      await deleteTodo(id);
      setTodos((previous) =>
          previous.filter((todo) => todo.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      setSuccess("Todo deleted successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleCompleted(todo) {
    setError("");
    setSuccess("");

    try {
      const updated = {
        title: todo.title,
        description: todo.description,
        isDone: !todo.isDone,
      };

      await updateTodo(todo.id, updated);
      await loadTodos();
      setSuccess("Todo status updated.");
    } catch (err) {
      setError(err.message);
    }
  }

  const completedCount = todos.filter(
      (todo) => todo.isDone
  ).length;

  return (
      <main className="app">
        <header className="hero">
          <div className="brand">
            <span className="brand-icon">✓</span>
            <span>TodoFlow</span>
          </div>

          <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
          <h1>Make today count.</h1>
          <p className="subtitle">
            Organize your tasks, focus on what matters,
            and get things done.
          </p>

          <div className="stats">
            <div className="stat">
              <span>Total tasks</span>
              <strong>{todos.length}</strong>
            </div>
            <div className="stat">
              <span>Completed</span>
              <strong>{completedCount}</strong>
            </div>
            <div className="stat">
              <span>Remaining</span>
              <strong>{todos.length - completedCount}</strong>
            </div>
          </div>
        </header>

        <section className="workspace">
          <div className="form-card">
            <div className="section-heading">
              <div>
                <p className="eyebrow">TASK MANAGER</p>
                <h2>
                  {editingId !== null ? "Edit task" : "Create a task"}
                </h2>
              </div>
              <span className="heading-icon">
              {editingId !== null ? "✎" : "+"}
            </span>
            </div>

            <form onSubmit={handleSubmit}>
              <label htmlFor="title">Task title</label>
              <input
                  id="title"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="e.g. Complete Spring Boot project"
                  minLength={3}
                  maxLength={50}
                  required
              />

              <label htmlFor="description">Description</label>
              <textarea
                  id="description"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Add some details about your task..."
                  maxLength={100}
                  rows={4}
                  required
              />

              <label className="check-label">
                <input
                    type="checkbox"
                    name="isDone"
                    checked={form.isDone}
                    onChange={handleChange}
                />
                Mark as completed
              </label>

              <div className="form-actions">
                <button
                    type="submit"
                    className="primary-button"
                    disabled={saving}
                >
                  {saving
                      ? "Saving..."
                      : editingId !== null
                          ? "Save changes"
                          : "Add task"}
                </button>

                {editingId !== null && (
                    <button
                        type="button"
                        className="secondary-button"
                        onClick={resetForm}
                    >
                      Cancel
                    </button>
                )}
              </div>
            </form>
          </div>

          <div className="list-section">
            <div className="list-heading">
              <div>
                <p className="eyebrow">YOUR WORK</p>
                <h2>My tasks</h2>
              </div>
              <span className="task-count">{todos.length} tasks</span>
            </div>

            {error && (
                <div className="alert error" role="alert">
                  {error}
                </div>
            )}

            {success && (
                <div className="alert success" role="status">
                  {success}
                </div>
            )}

            {loading ? (
                <div className="empty-state">
                  <p>Loading your tasks...</p>
                </div>
            ) : todos.length === 0 ? (
                <div className="empty-state">
                  <span className="empty-icon">☑</span>
                  <h3>No tasks yet</h3>
                  <p>Create your first task using the form.</p>
                </div>
            ) : (
                <div className="todo-list">
                  {todos.map((todo) => (
                      <article
                          className={`todo-card ${
                              todo.isDone ? "completed" : ""
                          }`}
                          key={todo.id}
                      >
                        <button
                            type="button"
                            className={`status-button ${
                                todo.isDone ? "checked" : ""
                            }`}
                            aria-label={
                              todo.isDone
                                  ? "Mark as incomplete"
                                  : "Mark as complete"
                            }
                            onClick={() => toggleCompleted(todo)}
                        >
                          {todo.isDone ? "✓" : ""}
                        </button>

                        <div className="todo-content">
                          <h3>{todo.title}</h3>
                          <p>{todo.description}</p>
                          <span className="status-text">
                      {todo.isDone ? "Completed" : "In progress"}
                    </span>
                        </div>

                        <div className="todo-actions">
                          <button
                              type="button"
                              className="edit-button"
                              onClick={() => startEditing(todo)}
                          >
                            Edit
                          </button>
                          <button
                              type="button"
                              className="delete-button"
                              onClick={() => handleDelete(todo.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </article>
                  ))}
                </div>
            )}
          </div>
        </section>

        <footer>
          TodoFlow · Built with React and Spring Boot
        </footer>
      </main>
  );
}

export default App;
