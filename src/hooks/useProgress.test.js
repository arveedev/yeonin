import { renderHook, act } from "@testing-library/react";
import { useProgress } from "./useProgress";

beforeEach(() => {
  window.localStorage.clear();
});

test("starts with no opened dates", () => {
  const { result } = renderHook(() => useProgress());
  expect(result.current.openedDates).toEqual([]);
  expect(result.current.openedCount).toBe(0);
  expect(result.current.isOpened("2026-08-16")).toBe(false);
});

test("markOpened adds a date and persists it", () => {
  const { result } = renderHook(() => useProgress());
  act(() => {
    result.current.markOpened("2026-08-16");
  });
  expect(result.current.isOpened("2026-08-16")).toBe(true);
  expect(result.current.openedCount).toBe(1);
});

test("markOpened does not duplicate an already-opened date", () => {
  const { result } = renderHook(() => useProgress());
  act(() => {
    result.current.markOpened("2026-08-16");
    result.current.markOpened("2026-08-16");
  });
  expect(result.current.openedCount).toBe(1);
});

test("loads previously opened dates from localStorage on mount", () => {
  window.localStorage.setItem("yeonin-countdown-progress", JSON.stringify(["2026-08-16"]));
  const { result } = renderHook(() => useProgress());
  expect(result.current.isOpened("2026-08-16")).toBe(true);
});
