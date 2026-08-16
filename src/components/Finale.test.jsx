import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import Finale from "./Finale";

vi.mock("canvas-confetti", () => ({ default: vi.fn() }));

const days = [
  { date: "2026-08-16", type: "opening-scene", title: "our beginning", content: {} },
  {
    date: "2026-08-17",
    type: "letter-fragment",
    title: "letter fragment 1",
    content: { fragmentNumber: 1, text: "part one." },
  },
  {
    date: "2026-08-18",
    type: "letter-fragment",
    title: "letter fragment 2",
    content: { fragmentNumber: 2, text: "part two." },
  },
  {
    date: "2026-08-19",
    type: "final-countdown",
    title: "one more day",
    content: { fragmentText: "the final part.", countdownTarget: "2026-08-20T00:00:00" },
  },
  {
    date: "2026-08-20",
    type: "finale",
    title: "happy birthday, Yeon-in",
    content: { closingParagraphs: ["a closing paragraph.", "forever yours,", "— love"] },
  },
];

test("assembles the letter fragments in order, each as its own paragraph", () => {
  render(<Finale days={days} />);
  const letter = screen.getByTestId("assembled-letter");
  expect(letter).toHaveTextContent("part one.");
  expect(letter).toHaveTextContent("part two.");
  expect(letter).toHaveTextContent("the final part.");
  const paragraphs = letter.querySelectorAll("p");
  expect(paragraphs).toHaveLength(3);
  expect(paragraphs[0]).toHaveTextContent("part one.");
  expect(paragraphs[1]).toHaveTextContent("part two.");
  expect(paragraphs[2]).toHaveTextContent("the final part.");
});

test("renders the birthday heading", () => {
  render(<Finale days={days} />);
  expect(screen.getByText(/happy birthday, yeon-in/i)).toBeInTheDocument();
});

test("renders the closing message paragraphs from the finale day's content", () => {
  render(<Finale days={days} />);
  const closing = screen.getByTestId("closing-message");
  expect(closing).toHaveTextContent("a closing paragraph.");
  expect(closing).toHaveTextContent("forever yours,");
  expect(closing).toHaveTextContent("— love");
});

test("clicking back to path calls onBack", async () => {
  const user = userEvent.setup();
  const onBack = vi.fn();
  render(<Finale days={days} onBack={onBack} />);
  await user.click(screen.getByRole("button", { name: /back to path/i }));
  expect(onBack).toHaveBeenCalled();
});

test("renders the BTS group photo at the bottom of the letter, and it zooms in/out on tap", async () => {
  const user = userEvent.setup();
  render(<Finale days={days} />);
  expect(screen.queryByTestId("group-photo-zoom-overlay")).not.toBeInTheDocument();
  await user.click(screen.getByAltText("BTS group birthday photo"));
  expect(screen.getByTestId("group-photo-zoom-overlay")).toBeInTheDocument();
  await user.click(screen.getByTestId("group-photo-zoom-overlay"));
  await waitFor(() => {
    expect(screen.queryByTestId("group-photo-zoom-overlay")).not.toBeInTheDocument();
  });
});
