import { useTaskStore } from "../store/taskStore";

describe("taskStore", () => {
  it("adds a task optimistically", async () => {
    const { addTask } = useTaskStore.getState();

    await addTask({ title: "Test Task", status: "todo" });

    const tasks = useTaskStore.getState().tasks;
    expect(tasks.length).toBeGreaterThan(0);
  });
});
