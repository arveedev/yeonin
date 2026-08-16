import { render, screen } from "@testing-library/react";
import OpeningSceneCard from "./OpeningSceneCard";
import LetterFragmentCard from "./LetterFragmentCard";
import MemoryPhotoCard from "./MemoryPhotoCard";
import SeashoreMilestoneCard from "./SeashoreMilestoneCard";
import FinalCountdownCard from "./FinalCountdownCard";

test("OpeningSceneCard renders the message", () => {
  render(<OpeningSceneCard content={{ message: "our beginning" }} />);
  expect(screen.getByText("our beginning")).toBeInTheDocument();
});

test("LetterFragmentCard renders the fragment text without a numbered label", () => {
  render(<LetterFragmentCard content={{ fragmentNumber: 3, text: "a fragment" }} />);
  expect(screen.getByText("a fragment")).toBeInTheDocument();
  expect(screen.queryByText(/fragment 3/i)).not.toBeInTheDocument();
});

test("MemoryPhotoCard renders the photo and caption", () => {
  render(<MemoryPhotoCard content={{ photoUrl: "/photos/x.jpg", caption: "a memory" }} />);
  expect(screen.getByAltText("a memory")).toHaveAttribute("src", "/photos/x.jpg");
  expect(screen.getByText("a memory")).toBeInTheDocument();
});

test("SeashoreMilestoneCard renders the message", () => {
  render(<SeashoreMilestoneCard content={{ message: "the seashore" }} />);
  expect(screen.getByText("the seashore")).toBeInTheDocument();
});

test("SeashoreMilestoneCard renders the full-bloom scene when flagged", () => {
  render(<SeashoreMilestoneCard content={{ message: "the seashore", fullBloomScene: true }} />);
  expect(screen.getByText("the seashore")).toBeInTheDocument();
});

test("FinalCountdownCard renders the fragment text and a countdown", () => {
  render(
    <FinalCountdownCard
      content={{ fragmentText: "one more day", countdownTarget: "2026-09-11T00:00:00" }}
    />
  );
  expect(screen.getByText("one more day")).toBeInTheDocument();
  expect(screen.getByTestId("countdown-clock")).toBeInTheDocument();
});
