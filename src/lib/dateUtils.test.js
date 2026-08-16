import { getDebugDateOverride, getTodayDateString, isDateUnlocked } from "./dateUtils";

describe("getDebugDateOverride", () => {
  test("returns null when not in dev mode", () => {
    expect(getDebugDateOverride("?debug=2026-08-20", false)).toBeNull();
  });

  test("returns null when no debug param present", () => {
    expect(getDebugDateOverride("", true)).toBeNull();
  });

  test("returns the date when present in dev mode", () => {
    expect(getDebugDateOverride("?debug=2026-08-20", true)).toBe("2026-08-20");
  });

  test("returns null for a malformed date", () => {
    expect(getDebugDateOverride("?debug=not-a-date", true)).toBeNull();
  });
});

describe("getTodayDateString", () => {
  test("returns the override date when provided", () => {
    expect(getTodayDateString("2026-08-20")).toBe("2026-08-20");
  });

  test("returns a YYYY-MM-DD formatted string when no override", () => {
    const result = getTodayDateString(null);
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("isDateUnlocked", () => {
  test("returns true when date is before today", () => {
    expect(isDateUnlocked("2026-08-16", "2026-08-20")).toBe(true);
  });

  test("returns true when date equals today", () => {
    expect(isDateUnlocked("2026-08-20", "2026-08-20")).toBe(true);
  });

  test("returns false when date is after today", () => {
    expect(isDateUnlocked("2026-08-21", "2026-08-20")).toBe(false);
  });
});
