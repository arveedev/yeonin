import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HeartPath from "./HeartPath";

const days = [
  { date: "2026-08-16", type: "opening-scene", title: "our beginning" },
  { date: "2026-08-17", type: "letter-fragment", title: "letter fragment 1" },
  { date: "2026-08-18", type: "bts-game", title: "match the member" },
];

test("renders one marker per day", () => {
  render(<HeartPath days={days} today="2026-08-17" onSelectDay={() => {}} />);
  expect(screen.getAllByRole("button")).toHaveLength(3);
});

test("markers for dates after today are disabled", () => {
  render(<HeartPath days={days} today="2026-08-17" onSelectDay={() => {}} />);
  expect(screen.getByLabelText("our beginning")).toBeEnabled();
  expect(screen.getByLabelText("letter fragment 1")).toBeEnabled();
  expect(screen.getByLabelText("match the member")).toBeDisabled();
});

test("clicking an unlocked marker calls onSelectDay with its date", async () => {
  const user = userEvent.setup();
  const onSelectDay = vi.fn();
  render(<HeartPath days={days} today="2026-08-17" onSelectDay={onSelectDay} />);
  await user.click(screen.getByLabelText("letter fragment 1"));
  expect(onSelectDay).toHaveBeenCalledWith("2026-08-17");
});

test("clicking a locked marker does not call onSelectDay", async () => {
  const user = userEvent.setup();
  const onSelectDay = vi.fn();
  render(<HeartPath days={days} today="2026-08-17" onSelectDay={onSelectDay} />);
  await user.click(screen.getByLabelText("match the member"));
  expect(onSelectDay).not.toHaveBeenCalled();
});

test("an unlocked day that has not been opened shows a sparkle", () => {
  render(
    <HeartPath days={days} today="2026-08-17" onSelectDay={() => {}} isOpened={() => false} />
  );
  expect(screen.getAllByLabelText("new")).toHaveLength(2);
});

test("an unlocked day that has already been opened does not show a sparkle", () => {
  render(
    <HeartPath
      days={days}
      today="2026-08-17"
      onSelectDay={() => {}}
      isOpened={(date) => date === "2026-08-16"}
    />
  );
  expect(screen.getAllByLabelText("new")).toHaveLength(1);
});
