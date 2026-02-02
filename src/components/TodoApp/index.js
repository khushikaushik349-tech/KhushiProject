import React, { Component } from "react";
import "./index.css";

class TodoApp extends Component {
  state = {
    task: "",
    priority: "Low",
    todos: [],
    filter: "All"
  };

  componentDidMount() {
    const stored = JSON.parse(localStorage.getItem("todos"));
    if (stored) this.setState({ todos: stored });
  }

  componentDidUpdate(_, prevState) {
    if (prevState.todos !== this.state.todos) {
      localStorage.setItem(
        "todos",
        JSON.stringify(this.state.todos)
      );
    }
  }

  addTask = () => {
    if (!this.state.task.trim()) return;

    this.setState({
      todos: [
        ...this.state.todos,
        {
          id: Date.now(),
          text: this.state.task,
          completed: false,
          priority: this.state.priority
        }
      ],
      task: "",
      priority: "Low"
    });
  };

  toggleComplete = (id) => {
    this.setState({
      todos: this.state.todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    });
  };

  deleteTask = (id) => {
    this.setState({
      todos: this.state.todos.filter((t) => t.id !== id)
    });
  };

  getFilteredTodos = () => {
    const { todos, filter } = this.state;
    if (filter === "Active") return todos.filter((t) => !t.completed);
    if (filter === "Completed") return todos.filter((t) => t.completed);
    return todos;
  };

  render() {
    return (
      <div className="todo-wrapper">
        <div className="todo-card">
          <h2>Todo App</h2>

          <div className="todo-input-row">
            <input
              placeholder="Add a task..."
              value={this.state.task}
              onChange={(e) =>
                this.setState({ task: e.target.value })
              }
            />

            <select
              value={this.state.priority}
              onChange={(e) =>
                this.setState({ priority: e.target.value })
              }
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button onClick={this.addTask}>Add</button>
          </div>

          <div className="todo-filters">
            <button onClick={() => this.setState({ filter: "All" })}>
              All
            </button>
            <button onClick={() => this.setState({ filter: "Active" })}>
              Active
            </button>
            <button
              onClick={() => this.setState({ filter: "Completed" })}
            >
              Completed
            </button>
          </div>

          {this.getFilteredTodos().map((todo) => (
            <div className="todo-item" key={todo.id}>
              <div className="todo-left">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => this.toggleComplete(todo.id)}
                />

                <span
                  className={`todo-text ${
                    todo.completed ? "done" : ""
                  }`}
                >
                  {todo.text}
                </span>

                <span className={`priority ${todo.priority}`}>
                  {todo.priority}
                </span>
              </div>

              <button onClick={() => this.deleteTask(todo.id)}>
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default TodoApp;