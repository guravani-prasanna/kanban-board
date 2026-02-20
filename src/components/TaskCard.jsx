import { useDrag } from "react-dnd";

const TaskCard = ({ task }) => {
  const [{ isDragging }, drag] = useDrag(
    () => ({
      type: "TASK",
      item: { id: task.id },
      collect: (monitor) => ({
        isDragging: !!monitor.isDragging(),
      }),
    }),
    [task.id],
  );

  return (
    <div
      ref={drag}
      style={{
        padding: "10px",
        marginBottom: "10px",
        background: "#28a745",
        color: "white",
        borderRadius: "6px",
        cursor: "move",
        opacity: isDragging ? 0.5 : 1,
      }}
    >
      {task.title}
    </div>
  );
};

export default TaskCard;
