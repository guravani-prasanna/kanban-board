import { useState } from "react";
import { useTaskStore } from "../store/taskStore";

export default function AddTaskForm() {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("todo");

  const { addTask } = useTaskStore();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    addTask({
      title,
      status,
    });

    setTitle("");
    setStatus("todo");
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Add Task Form">
      <input
        type="text"
        placeholder="New Task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        aria-label="Task title"
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        aria-label="Select status"
      >
        <option value="todo">To Do</option>
        <option value="inprogress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <button type="submit">Add</button>
    </form>
  );
}
