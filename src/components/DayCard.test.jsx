import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DayCard from "./DayCard";

test("renders the day title and dispatches to the matching card type", () => {
  const day = {
    date: "2026-08-17",
    type: "letter-fragment",
    title: "a piece of the letter",
    content: { fragmentNumber: 1, text: "a fragment" },
  };
  render(<DayCard day={day} onClose={() => {}} />);
  expect(screen.getByText("a piece of the letter")).toBeInTheDocument();
  expect(screen.getByText("a fragment")).toBeInTheDocument();
});

test("clicking close calls onClose", async () => {
  const user = userEvent.setup();
  const onClose = vi.fn();
  const day = {
    date: "2026-08-16",
    type: "opening-scene",
    title: "our beginning",
    content: { message: "hello" },
  };
  render(<DayCard day={day} onClose={onClose} />);
  await user.click(screen.getByRole("button", { name: /close/i }));
  expect(onClose).toHaveBeenCalled();
});
