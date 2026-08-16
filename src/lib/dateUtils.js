const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function getDebugDateOverride(
  search = typeof window !== "undefined" ? window.location.search : "",
  isDev = import.meta.env.DEV
) {
  if (!isDev) return null;
  const params = new URLSearchParams(search);
  const debug = params.get("debug");
  if (!debug || !DATE_PATTERN.test(debug)) return null;
  return debug;
}

export function getTodayDateString(overrideDate = getDebugDateOverride()) {
  if (overrideDate) return overrideDate;
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isDateUnlocked(dateString, todayString) {
  return dateString <= todayString;
}
