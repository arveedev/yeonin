import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import QuizCard from "./QuizCard";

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

test("shows correct feedback when the right option is chosen", async () => {
  const user = userEvent.setup();
  render(<QuizCard content={content} />);
  await user.click(screen.getByLabelText("b"));
  await user.click(screen.getByRole("button", { name: /check/i }));
  expect(screen.getByText(/correct/i)).toBeInTheDocument();
});

test("shows incorrect feedback when the wrong option is chosen", async () => {
  const user = userEvent.setup();
  render(<QuizCard content={content} />);
  await user.click(screen.getByLabelText("a"));
  await user.click(screen.getByRole("button", { name: /check/i }));
  expect(screen.getByText(/not quite/i)).toBeInTheDocument();
});
