// src/components/EditTaskModal.jsx
import { useState } from "react";
import { useTaskStore } from "../store/taskStore";

export default function EditTaskModal({ task, onClose }) {
  const [value, setValue] = useState(task.title);
  const updateTask = useTaskStore((state) => state.updateTask);

  const handleSave = () => {
    updateTask(task.id, value);
    onClose();
  };

  return (
    <div style={modalStyle}>
      <div style={modalContent}>
        <input value={value} onChange={(e) => setValue(e.target.value)} />
        <button onClick={handleSave}>Save</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

const modalStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.3)",
};

const modalContent = {
  background: "white",
  padding: "20px",
  margin: "100px auto",
  width: "300px",
};
