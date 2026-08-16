import { useState, useCallback } from "react";

const STORAGE_KEY = "yeonin-countdown-progress";

function loadOpenedDates() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useProgress() {
  const [openedDates, setOpenedDates] = useState(loadOpenedDates);

  const isOpened = useCallback((date) => openedDates.includes(date), [openedDates]);

  const markOpened = useCallback((date) => {
    setOpenedDates((prev) => {
      if (prev.includes(date)) return prev;
      const next = [...prev, date];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { openedDates, isOpened, markOpened, openedCount: openedDates.length };
}
