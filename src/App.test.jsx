import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import App from "./App";
import { DAYS } from "./data/days";

vi.mock("canvas-confetti", () => ({ default: vi.fn() }));

const firstDayTitle = DAYS[0].title;

test("renders the home screen with the heart path", () => {
  render(<App />);
  expect(screen.getAllByRole("button").length).toBeGreaterThan(0);
});

test("opening an unlocked day shows its DayCard, and closing returns home", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByLabelText(firstDayTitle));
  expect(screen.getByRole("heading", { name: firstDayTitle })).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /close/i }));
  await waitFor(() => {
    expect(screen.queryByRole("heading", { name: firstDayTitle })).not.toBeInTheDocument();
  });
});

test("clicking the backdrop outside the card also closes it", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByLabelText(firstDayTitle));
  expect(screen.getByRole("heading", { name: firstDayTitle })).toBeInTheDocument();
  await user.click(screen.getByTestId("day-card-backdrop"));
  await waitFor(() => {
    expect(screen.queryByRole("heading", { name: firstDayTitle })).not.toBeInTheDocument();
  });
});
