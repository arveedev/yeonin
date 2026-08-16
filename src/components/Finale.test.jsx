import { render, screen } from "@testing-library/react";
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

test("assembles the full letter from fragments in order", () => {
  render(<Finale days={days} />);
  const letter = screen.getByTestId("assembled-letter");
  expect(letter.textContent).toBe("part one. part two. the final part.");
});

test("renders the recap list of every day", () => {
  render(<Finale days={days} />);
  expect(screen.getByText("our beginning")).toBeInTheDocument();
  expect(screen.getByText("letter fragment 1")).toBeInTheDocument();
  expect(screen.getByText("letter fragment 2")).toBeInTheDocument();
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
