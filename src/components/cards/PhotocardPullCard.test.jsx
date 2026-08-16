import { render, screen, waitFor } from "@testing-library/react";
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

test("all members render as locked slots, with a pull-a-card modal shown up front", () => {
  render(<PhotocardPullCard content={{ members }} />);
  for (const member of members) {
    expect(screen.queryByText(member.name)).not.toBeInTheDocument();
  }
  expect(screen.getAllByText("???")).toHaveLength(7);
  expect(screen.getByRole("button", { name: /pull a card/i })).toBeInTheDocument();
});

test("pulling reveals exactly one member, then the modal reappears offering one more pull", async () => {
  const user = userEvent.setup();
  render(<PhotocardPullCard content={{ members }} />);
  await user.click(screen.getByRole("button", { name: /pull a card/i }));

  await waitFor(() => {
    expect(screen.getByRole("button", { name: /pull one more card/i })).toBeInTheDocument();
  });
  const revealedAfterFirst = members.filter((m) => screen.queryByText(m.name));
  expect(revealedAfterFirst).toHaveLength(1);

  await user.click(screen.getByRole("button", { name: /pull one more card/i }));
  await waitFor(() => {
    expect(screen.queryByRole("button", { name: /pull/i })).not.toBeInTheDocument();
  });
  const revealedAfterSecond = members.filter((m) => screen.queryByText(m.name));
  expect(revealedAfterSecond).toHaveLength(2);
});

test("a member already unlocked via the BTS game shows up revealed from the start", () => {
  window.localStorage.setItem("yeonin-bts-collection", JSON.stringify(["m3"]));
  render(<PhotocardPullCard content={{ members }} />);
  expect(screen.getByText("Member 3")).toBeInTheDocument();
  expect(screen.getAllByText("???")).toHaveLength(6);
});

test("no pull modal renders once all members are already collected", () => {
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
  await user.click(screen.getByRole("button", { name: /pull a card/i }));
  await waitFor(() => {
    expect(screen.getByText("RM")).toBeInTheDocument();
  });
  expect(screen.queryByText("Jimin")).not.toBeInTheDocument();
});

test("tapping an unlocked photo card zooms it in, and it can be dismissed", async () => {
  const user = userEvent.setup();
  window.localStorage.setItem("yeonin-bts-collection", JSON.stringify(["m0"]));
  render(<PhotocardPullCard content={{ members }} />);
  expect(screen.queryAllByAltText("Member 0")).toHaveLength(1);
  await user.click(screen.getByText("Member 0"));
  expect(screen.getAllByAltText("Member 0")).toHaveLength(2);
  await user.click(screen.getByTestId("zoom-overlay"));
  await waitFor(() => {
    expect(screen.queryAllByAltText("Member 0")).toHaveLength(1);
  });
});
