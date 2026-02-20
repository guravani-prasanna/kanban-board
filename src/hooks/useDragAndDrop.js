export const useDragAndDrop = () => {
  const onDragStart = (e, id) => {
    e.dataTransfer.setData("id", id);
  };

  const onDrop = (e, callback) => {
    const id = e.dataTransfer.getData("id");
    callback(id);
  };

  return { onDragStart, onDrop };
};
