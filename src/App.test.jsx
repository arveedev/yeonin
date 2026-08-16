import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import App from "./App";

vi.mock("canvas-confetti", () => ({ default: vi.fn() }));

test("renders the home screen with the heart path", () => {
  render(<App />);
  expect(screen.getAllByRole("button").length).toBeGreaterThan(0);
});

test("opening an unlocked day shows its DayCard, and closing returns home", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByLabelText("our beginning"));
  expect(screen.getByRole("heading", { name: "our beginning" })).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /close/i }));
  await waitFor(() => {
    expect(screen.queryByRole("heading", { name: "our beginning" })).not.toBeInTheDocument();
  });
});
