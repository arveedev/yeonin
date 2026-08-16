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

test("cards are hidden until pulled", () => {
  render(<PhotocardPullCard content={{ members }} />);
  expect(screen.queryByText("Member 0")).not.toBeInTheDocument();
});

test("pulling reveals all 7 member cards", async () => {
  const user = userEvent.setup();
  render(<PhotocardPullCard content={{ members }} />);
  await user.click(screen.getByRole("button", { name: /pull cards/i }));
  for (const member of members) {
    expect(screen.getByText(member.name)).toBeInTheDocument();
  }
});
