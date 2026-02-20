import { useState } from "react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import Column from "./components/Column";
import { useTaskStore } from "./store/taskStore";

function App() {
  const { addTask } = useTaskStore();
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (!input.trim()) return;
    addTask(input);
    setInput("");
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div
        style={{ padding: "40px", background: "#f4f6f8", minHeight: "100vh" }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
          Kanban Board
        </h1>

        {/* INPUT BOX */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "40px",
            gap: "10px",
          }}
        >
          <input
            type="text"
            placeholder="Enter task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{
              padding: "10px",
              width: "300px",
              borderRadius: "6px",
              border: "1px solid #ccc",
            }}
          />
          <button
            onClick={handleAdd}
            style={{
              padding: "10px 20px",
              background: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Add
          </button>
        </div>

        {/* 3 COLUMNS */}
        <div style={{ display: "flex", justifyContent: "center", gap: "30px" }}>
          <Column title="To Do" status="todo" />
          <Column title="In Progress" status="inprogress" />
          <Column title="Done" status="done" />
        </div>
      </div>
    </DndProvider>
  );
}

export default App;
