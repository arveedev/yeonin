import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import QuizCard from "./QuizCard";

vi.mock("canvas-confetti", () => ({ default: vi.fn() }));

const content = {
  question: "a question",
  options: ["a", "b", "c"],
  correctIndex: 1,
};

test("shows an error when checking without a selection", async () => {
  const user = userEvent.setup();
  render(<QuizCard content={content} />);
  await user.click(screen.getByRole("button", { name: /check/i }));
  expect(screen.getByText(/select an option first/i)).toBeInTheDocument();
});

test("shows a correct icon on the chosen button when right, with no text feedback", async () => {
  const user = userEvent.setup();
  render(<QuizCard content={content} />);
  await user.click(screen.getByLabelText("b"));
  await user.click(screen.getByRole("button", { name: /check/i }));
  expect(screen.getByLabelText("correct")).toBeInTheDocument();
  expect(screen.queryByText(/correct!/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/not quite/i)).not.toBeInTheDocument();
});

test("shows an incorrect icon on the chosen button when wrong, with no text feedback", async () => {
  const user = userEvent.setup();
  render(<QuizCard content={content} />);
  await user.click(screen.getByLabelText("a"));
  await user.click(screen.getByRole("button", { name: /check/i }));
  expect(screen.getByLabelText("incorrect")).toBeInTheDocument();
  expect(screen.queryByText(/not quite/i)).not.toBeInTheDocument();
});
