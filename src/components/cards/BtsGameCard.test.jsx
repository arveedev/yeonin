import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import BtsGameCard from "./BtsGameCard";

vi.mock("canvas-confetti", () => ({ default: vi.fn() }));

const content = { clue: "a clue", correctMemberId: "jimin" };

beforeEach(() => {
  window.localStorage.clear();
});

test("renders the clue and all 7 members by default", () => {
  render(<BtsGameCard content={content} />);
  expect(screen.getByText("a clue")).toBeInTheDocument();
  expect(screen.getAllByRole("button")).toHaveLength(7);
});

test("renders only the members listed in content.options when provided", () => {
  render(<BtsGameCard content={{ ...content, options: ["v", "jungkook", "jimin"] }} />);
  expect(screen.getAllByRole("button")).toHaveLength(3);
  expect(screen.getByRole("button", { name: "V" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Jungkook" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Jimin" })).toBeInTheDocument();
});

test("selecting the correct member shows a correct icon and a celebratory photo, no text below", async () => {
  const user = userEvent.setup();
  render(<BtsGameCard content={content} />);
  await user.click(screen.getByRole("button", { name: "Jimin" }));
  expect(screen.getByLabelText("correct")).toBeInTheDocument();
  expect(screen.getByAltText("Jimin")).toHaveAttribute("src", "/photos/bts/jimin.jpg");
  expect(screen.queryByText(/correct!/i)).not.toBeInTheDocument();
  expect(screen.queryByText(/try again/i)).not.toBeInTheDocument();
});

test("selecting the wrong member shows an incorrect icon, no celebratory photo, no text below", async () => {
  const user = userEvent.setup();
  render(<BtsGameCard content={content} />);
  await user.click(screen.getByRole("button", { name: "V" }));
  expect(screen.getByLabelText("incorrect")).toBeInTheDocument();
  expect(screen.queryByAltText("Jimin")).not.toBeInTheDocument();
  expect(screen.queryByText(/try again/i)).not.toBeInTheDocument();
});

test("a correct answer persists the member as unlocked in the shared collection", async () => {
  const user = userEvent.setup();
  render(<BtsGameCard content={content} />);
  await user.click(screen.getByRole("button", { name: "Jimin" }));
  const stored = JSON.parse(window.localStorage.getItem("yeonin-bts-collection"));
  expect(stored).toContain("jimin");
});
