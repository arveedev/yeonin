import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import PhotocardPullCard from "./PhotocardPullCard";

vi.mock("canvas-confetti", () => ({ default: vi.fn() }));

const members = Array.from({ length: 7 }, (_, i) => ({
  id: `m${i}`,
  name: `Member ${i}`,
  photoUrl: `/photos/bts/m${i}.jpg`,
  caption: `caption ${i}`,
}));

beforeEach(() => {
  window.localStorage.clear();
});

test("all members render as locked slots before any pull", () => {
  render(<PhotocardPullCard content={{ members }} />);
  for (const member of members) {
    expect(screen.queryByText(member.name)).not.toBeInTheDocument();
  }
  expect(screen.getAllByText("???")).toHaveLength(7);
});

test("pulling once reveals exactly one member, not all of them", async () => {
  const user = userEvent.setup();
  render(<PhotocardPullCard content={{ members }} />);
  await user.click(screen.getByRole("button", { name: /pull a card/i }));
  const revealedNames = members.filter((m) => screen.queryByText(m.name));
  expect(revealedNames).toHaveLength(1);
  expect(screen.getAllByText("???")).toHaveLength(6);
});

test("a member already unlocked via the BTS game shows up revealed from the start", () => {
  window.localStorage.setItem("yeonin-bts-collection", JSON.stringify(["m3"]));
  render(<PhotocardPullCard content={{ members }} />);
  expect(screen.getByText("Member 3")).toBeInTheDocument();
  expect(screen.getAllByText("???")).toHaveLength(6);
});

test("once all members are collected, the button shows a completion state", async () => {
  window.localStorage.setItem(
    "yeonin-bts-collection",
    JSON.stringify(members.map((m) => m.id))
  );
  render(<PhotocardPullCard content={{ members }} />);
  expect(screen.getByRole("button", { name: /collected them all/i })).toBeDisabled();
});
