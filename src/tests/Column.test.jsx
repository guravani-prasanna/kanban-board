import { render, screen } from "@testing-library/react";
import Column from "../components/Column";

test("renders column title", () => {
  render(<Column title="Test" status="todo" tasks={[]} />);
  expect(screen.getByText("Test")).toBeInTheDocument();
});
