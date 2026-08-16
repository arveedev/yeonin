import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BtsGameCard from "./BtsGameCard";

const content = { clue: "a clue", correctMemberId: "jimin" };

test("renders the clue and all 7 members", () => {
  render(<BtsGameCard content={content} />);
  expect(screen.getByText("a clue")).toBeInTheDocument();
  expect(screen.getAllByRole("button")).toHaveLength(7);
});

test("selecting the correct member shows a correct icon on that button, no text below", async () => {
  const user = userEvent.setup();
  render(<BtsGameCard content={content} />);
  await user.click(screen.getByRole("button", { name: "Jimin" }));
  expect(screen.getByLabelText("correct")).toBeInTheDocument();
  expect(screen.queryByText(/correct!/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/try again/i)).not.toBeInTheDocument();
});

test("selecting the wrong member shows an incorrect icon on that button, no text below", async () => {
  const user = userEvent.setup();
  render(<BtsGameCard content={content} />);
  await user.click(screen.getByRole("button", { name: "V" }));
  expect(screen.getByLabelText("incorrect")).toBeInTheDocument();
  expect(screen.queryByText(/try again/i)).not.toBeInTheDocument();
});
