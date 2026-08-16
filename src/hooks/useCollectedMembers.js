import { useState, useCallback } from "react";

const STORAGE_KEY = "yeonin-bts-collection";

function loadCollectedIds() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useCollectedMembers() {
  const [collectedIds, setCollectedIds] = useState(loadCollectedIds);

  const isUnlocked = useCallback((id) => collectedIds.includes(id), [collectedIds]);

  const unlock = useCallback((id) => {
    setCollectedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { collectedIds, isUnlocked, unlock };
}
