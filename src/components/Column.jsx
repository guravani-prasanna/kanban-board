import { useDrop } from "react-dnd";
import TaskCard from "./TaskCard";
import { useTaskStore } from "../store/taskStore";

const Column = ({ title, status }) => {
  const { tasks, moveTask } = useTaskStore();

  const filteredTasks = tasks.filter((task) => task.status === status);

  const [, drop] = useDrop(
    () => ({
      accept: "TASK",
      drop: (item) => moveTask(item.id, status),
    }),
    [status],
  );

  return (
    <div
      ref={drop}
      style={{
        width: "300px",
        minHeight: "400px",
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>{title}</h2>

      {filteredTasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};

export default Column;
