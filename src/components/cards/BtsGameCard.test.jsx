import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BtsGameCard from "./BtsGameCard";

const content = { clue: "a clue", correctMemberId: "jimin" };

test("renders the clue and all 7 members", () => {
  render(<BtsGameCard content={content} />);
  expect(screen.getByText("a clue")).toBeInTheDocument();
  expect(screen.getAllByRole("button")).toHaveLength(7);
});

test("selecting the correct member shows success feedback", async () => {
  const user = userEvent.setup();
  render(<BtsGameCard content={content} />);
  await user.click(screen.getByRole("button", { name: "Jimin" }));
  expect(screen.getByText(/correct/i)).toBeInTheDocument();
});

test("selecting the wrong member shows a retry prompt", async () => {
  const user = userEvent.setup();
  render(<BtsGameCard content={content} />);
  await user.click(screen.getByRole("button", { name: "V" }));
  expect(screen.getByText(/try again/i)).toBeInTheDocument();
});
