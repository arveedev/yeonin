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

test("pulling reveals exactly 2 members, not all of them, and the button then disappears", async () => {
  const user = userEvent.setup();
  render(<PhotocardPullCard content={{ members }} />);
  await user.click(screen.getByRole("button", { name: /pull 2 cards/i }));
  const revealedNames = members.filter((m) => screen.queryByText(m.name));
  expect(revealedNames).toHaveLength(2);
  expect(screen.getAllByText("???")).toHaveLength(5);
  expect(screen.queryByRole("button", { name: /pull/i })).not.toBeInTheDocument();
});

test("a member already unlocked via the BTS game shows up revealed from the start", () => {
  window.localStorage.setItem("yeonin-bts-collection", JSON.stringify(["m3"]));
  render(<PhotocardPullCard content={{ members }} />);
  expect(screen.getByText("Member 3")).toBeInTheDocument();
  expect(screen.getAllByText("???")).toHaveLength(6);
});

test("no pull button renders once all members are already collected", () => {
  window.localStorage.setItem(
    "yeonin-bts-collection",
    JSON.stringify(members.map((m) => m.id))
  );
  render(<PhotocardPullCard content={{ members }} />);
  expect(screen.queryByRole("button", { name: /pull/i })).not.toBeInTheDocument();
});

test("never pulls a member reserved as a BTS-game answer (e.g. Jimin)", async () => {
  const user = userEvent.setup();
  const reservedAndOne = [
    { id: "jimin", name: "Jimin", photoUrl: "/photos/bts/jimin.jpg", caption: "c" },
    { id: "rm", name: "RM", photoUrl: "/photos/bts/rm.jpg", caption: "c" },
  ];
  render(<PhotocardPullCard content={{ members: reservedAndOne }} />);
  await user.click(screen.getByRole("button", { name: /pull 1 card/i }));
  expect(screen.queryByText("Jimin")).not.toBeInTheDocument();
  expect(screen.getByText("RM")).toBeInTheDocument();
});
