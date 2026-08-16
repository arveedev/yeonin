import { renderHook, act } from "@testing-library/react";
import { useCollectedMembers } from "./useCollectedMembers";

beforeEach(() => {
  window.localStorage.clear();
});

test("starts with no collected members", () => {
  const { result } = renderHook(() => useCollectedMembers());
  expect(result.current.collectedIds).toEqual([]);
  expect(result.current.isUnlocked("jimin")).toBe(false);
});

test("unlock adds a member and persists it", () => {
  const { result } = renderHook(() => useCollectedMembers());
  act(() => {
    result.current.unlock("jimin");
  });
  expect(result.current.isUnlocked("jimin")).toBe(true);
});

test("unlock does not duplicate an already-unlocked member", () => {
  const { result } = renderHook(() => useCollectedMembers());
  act(() => {
    result.current.unlock("jimin");
    result.current.unlock("jimin");
  });
  expect(result.current.collectedIds).toEqual(["jimin"]);
});

test("loads previously unlocked members from localStorage on mount", () => {
  window.localStorage.setItem("yeonin-bts-collection", JSON.stringify(["v"]));
  const { result } = renderHook(() => useCollectedMembers());
  expect(result.current.isUnlocked("v")).toBe(true);
});
