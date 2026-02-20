export const getTasks = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: "1", title: "Design UI", status: "todo" },
        { id: "2", title: "Setup Backend", status: "inprogress" },
        { id: "3", title: "Deploy App", status: "done" },
      ]);
    }, 500);
  });
