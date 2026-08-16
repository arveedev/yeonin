import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the countdown heading", () => {
  render(<App />);
  expect(screen.getByText("Yeon-in's countdown")).toBeInTheDocument();
});
