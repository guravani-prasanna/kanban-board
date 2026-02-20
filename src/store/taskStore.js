import { create } from "zustand";

export const useTaskStore = create((set) => ({
  tasks: [],

  fetchTasks: () =>
    set({
      tasks: [{ id: "1", title: "Sample Task", status: "todo" }],
    }),

  addTask: (title) =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        {
          id: Date.now().toString(),
          title,
          status: "todo",
        },
      ],
    })),

  moveTask: (id, newStatus) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task,
      ),
    })),
}));
