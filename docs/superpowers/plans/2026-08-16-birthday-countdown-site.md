# Yeon-in's Birthday Countdown Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page, mobile-first, always-animated React site that counts down from Aug 16 to Sep 11 (2026), unlocking one new piece of content each day (letter fragments, photos, BTS mini-games, quizzes, buckwheat-bloom moments, photocard pulls, seashore milestones), culminating in a Goblin/BTS themed finale that assembles the full love letter.

**Architecture:** Vite + React SPA, no backend. A single content data file (`src/data/days.js`) drives a generic `DayCard` dispatcher component. Unlock state is derived client-side from the visitor's local date compared against each day's date string. A winding "heart path" home screen (`HeartPath`) is the entry point; tapping an unlocked heart opens that day's card, and the Sep 11 heart opens the `Finale` sequence instead.

**Tech Stack:** React 18, Vite, Framer Motion (animation), canvas-confetti (celebratory bursts), Vitest + React Testing Library + jsdom (tests).

**Spec:** [docs/superpowers/specs/2026-08-16-birthday-countdown-site-design.md](../specs/2026-08-16-birthday-countdown-site-design.md)

## Global Constraints

- Fully static — no backend, no database, no auth.
- All content lives in `src/data/days.js`; components read from it, never hardcode day content.
- Unlock logic: a day is unlocked when `day.date <= today` (string comparison on `YYYY-MM-DD`).
- `?debug=YYYY-MM-DD` date override works only in dev builds (`import.meta.env.DEV`), never in production.
- Mobile-first: all components must be usable at 375px viewport width.
- Never reproduce real BTS song lyrics verbatim — game/quiz content that would normally quote a lyric uses a `[placeholder]` string for the user to fill in with their own wording later.
- Visual language mixes Goblin (candlelight amber, red scarf ribbon, buckwheat flowers, maple leaves, seashore) and BTS (purple accent, member photocards) on every screen — never split into separate "theme days."
- Background particle motion (hearts, maple leaves, sparkles, buckwheat) runs continuously on every screen.

---

## Task 1: Project Scaffold

**Files:**
- Create: `package.json`
- Create: `vite.config.js`
- Create: `vitest.config.js`
- Create: `index.html`
- Create: `src/main.jsx`
- Create: `src/App.jsx`
- Create: `src/styles/theme.css`
- Create: `.gitignore`
- Test: `src/App.test.jsx`

**Interfaces:**
- Produces: `App` default export (React component) that later tasks will extend — for now it just renders a placeholder heading.

- [ ] **Step 1: Scaffold the Vite React project**

```bash
npm create vite@latest . -- --template react
```

When prompted about the non-empty directory (it contains `docs/`), choose to continue/ignore existing files.

- [ ] **Step 2: Install dependencies**

```bash
npm install framer-motion canvas-confetti
npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

- [ ] **Step 3: Configure Vitest**

Create `vitest.config.js`:

```js
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test-setup.js",
    globals: true,
  },
});
```

Create `src/test-setup.js`:

```js
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 4: Add test script to package.json**

Add to `"scripts"` in `package.json`:

```json
"test": "vitest run",
"test:watch": "vitest"
```

- [ ] **Step 5: Create the shared theme CSS**

Create `src/styles/theme.css`:

```css
:root {
  --color-bg-start: #241338;
  --color-bg-end: #3a2110;
  --color-bts-purple: #a970d8;
  --color-bts-purple-dark: #7f4fb0;
  --color-goblin-amber: #f2b25c;
  --color-scarf-red: #b6342c;
  --color-buckwheat-white: #f6f2ea;
  --color-text-light: #f0e0ff;
  --color-text-muted: #cbb8e0;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-height: 100vh;
  background: linear-gradient(160deg, var(--color-bg-start), var(--color-bg-end));
  color: var(--color-text-light);
  font-family: system-ui, sans-serif;
  overflow-x: hidden;
}
```

- [ ] **Step 6: Write App placeholder and its test**

Create `src/App.jsx`:

```jsx
import "./styles/theme.css";

export default function App() {
  return (
    <main>
      <h1>Yeon-in's countdown</h1>
    </main>
  );
}
```

Create `src/App.test.jsx`:

```jsx
import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the countdown heading", () => {
  render(<App />);
  expect(screen.getByText("Yeon-in's countdown")).toBeInTheDocument();
});
```

- [ ] **Step 7: Run the test to verify it passes**

Run: `npm test`
Expected: PASS (1 test)

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "Scaffold Vite React project with test setup"
```

---

## Task 2: Date Utilities

**Files:**
- Create: `src/lib/dateUtils.js`
- Test: `src/lib/dateUtils.test.js`

**Interfaces:**
- Produces:
  - `getDebugDateOverride(search = window.location.search, isDev = import.meta.env.DEV): string | null`
  - `getTodayDateString(overrideDate = getDebugDateOverride()): string` (returns `YYYY-MM-DD`)
  - `isDateUnlocked(dateString: string, todayString: string): boolean`

- [ ] **Step 1: Write the failing tests**

Create `src/lib/dateUtils.test.js`:

```js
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
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- dateUtils`
Expected: FAIL with "Failed to resolve import ./dateUtils"

- [ ] **Step 3: Implement dateUtils.js**

Create `src/lib/dateUtils.js`:

```js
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
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- dateUtils`
Expected: PASS (9 tests)

- [ ] **Step 5: Commit**

```bash
git add src/lib/dateUtils.js src/lib/dateUtils.test.js
git commit -m "Add date unlock utilities"
```

---

## Task 3: BTS Members and Daily Content Data

**Files:**
- Create: `src/data/btsMembers.js`
- Create: `src/data/days.js`
- Test: `src/data/days.test.js`

**Interfaces:**
- Produces:
  - `BTS_MEMBERS: Array<{ id: string, name: string }>` (exactly 7 entries)
  - `DAY_TYPES: string[]` — the allowed `type` values
  - `DAYS: Array<{ date: string, type: string, title: string, content: object }>` (27 entries, `2026-08-16` through `2026-09-11`)

- [ ] **Step 1: Write btsMembers.js**

Create `src/data/btsMembers.js`:

```js
export const BTS_MEMBERS = [
  { id: "rm", name: "RM" },
  { id: "jin", name: "Jin" },
  { id: "suga", name: "Suga" },
  { id: "jhope", name: "J-Hope" },
  { id: "jimin", name: "Jimin" },
  { id: "v", name: "V" },
  { id: "jungkook", name: "Jungkook" },
];
```

- [ ] **Step 2: Write the failing data validation tests**

Create `src/data/days.test.js`:

```js
import { DAYS, DAY_TYPES } from "./days";
import { BTS_MEMBERS } from "./btsMembers";

test("has exactly 27 entries from 2026-08-16 to 2026-09-11", () => {
  expect(DAYS).toHaveLength(27);
  expect(DAYS[0].date).toBe("2026-08-16");
  expect(DAYS[DAYS.length - 1].date).toBe("2026-09-11");
});

test("dates are in strictly ascending order with no gaps", () => {
  for (let i = 1; i < DAYS.length; i++) {
    const prev = new Date(DAYS[i - 1].date);
    const curr = new Date(DAYS[i].date);
    const diffDays = (curr - prev) / (1000 * 60 * 60 * 24);
    expect(diffDays).toBe(1);
  }
});

test("every entry has a type from DAY_TYPES", () => {
  for (const day of DAYS) {
    expect(DAY_TYPES).toContain(day.type);
  }
});

test("the last entry is the finale on 2026-09-11", () => {
  const finale = DAYS[DAYS.length - 1];
  expect(finale.date).toBe("2026-09-11");
  expect(finale.type).toBe("finale");
});

test("both photocard-pull days reveal all 7 members", () => {
  const pullDays = DAYS.filter((d) => d.type === "photocard-pull");
  expect(pullDays).toHaveLength(2);
  for (const day of pullDays) {
    expect(day.content.members).toHaveLength(BTS_MEMBERS.length);
  }
});

test("there are 7 numbered letter fragments plus one final-countdown fragment", () => {
  const fragments = DAYS.filter((d) => d.type === "letter-fragment");
  expect(fragments).toHaveLength(7);
  expect(fragments.map((f) => f.content.fragmentNumber)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  const finalCountdown = DAYS.find((d) => d.type === "final-countdown");
  expect(finalCountdown).toBeDefined();
});
```

- [ ] **Step 3: Run tests to verify they fail**

Run: `npm test -- days`
Expected: FAIL with "Failed to resolve import ./days"

- [ ] **Step 4: Implement days.js**

Create `src/data/days.js`:

```js
import { BTS_MEMBERS } from "./btsMembers";

export const DAY_TYPES = [
  "opening-scene",
  "letter-fragment",
  "memory-photo",
  "bts-game",
  "quiz",
  "buckwheat-bloom",
  "photocard-pull",
  "seashore-milestone",
  "final-countdown",
  "finale",
];

const pullDayMembers = () =>
  BTS_MEMBERS.map((member) => ({
    ...member,
    photoUrl: `/photos/bts/${member.id}.jpg`,
    caption: `[Add a caption for ${member.name} here.]`,
  }));

export const DAYS = [
  {
    date: "2026-08-16",
    type: "opening-scene",
    title: "our beginning",
    content: { message: "[Write the opening scene intro — how this all began.]" },
  },
  {
    date: "2026-08-17",
    type: "letter-fragment",
    title: "letter fragment 1",
    content: { fragmentNumber: 1, text: "[Write fragment 1 here.]" },
  },
  {
    date: "2026-08-18",
    type: "bts-game",
    title: "match the member",
    content: { clue: "[Add a clue or fact about a member here.]", correctMemberId: "jimin" },
  },
  {
    date: "2026-08-19",
    type: "memory-photo",
    title: "a memory",
    content: { photoUrl: "/photos/memories/day-2026-08-19.jpg", caption: "[Add a one-line memory caption.]" },
  },
  {
    date: "2026-08-20",
    type: "buckwheat-bloom",
    title: "buckwheat field",
    content: { quote: "[Add a quote to reveal after the bloom.]" },
  },
  {
    date: "2026-08-21",
    type: "letter-fragment",
    title: "letter fragment 2",
    content: { fragmentNumber: 2, text: "[Write fragment 2 here.]" },
  },
  {
    date: "2026-08-22",
    type: "quiz",
    title: "how well do you know us",
    content: {
      question: "[Add your quiz question here.]",
      options: ["[Option A]", "[Option B]", "[Option C]"],
      correctIndex: 0,
    },
  },
  {
    date: "2026-08-23",
    type: "photocard-pull",
    title: "photocard pull",
    content: { members: pullDayMembers() },
  },
  {
    date: "2026-08-24",
    type: "memory-photo",
    title: "a memory",
    content: { photoUrl: "/photos/memories/day-2026-08-24.jpg", caption: "[Add a one-line memory caption.]" },
  },
  {
    date: "2026-08-25",
    type: "letter-fragment",
    title: "letter fragment 3",
    content: { fragmentNumber: 3, text: "[Write fragment 3 here.]" },
  },
  {
    date: "2026-08-26",
    type: "seashore-milestone",
    title: "the seashore",
    content: { message: "[Add the first seashore milestone message.]" },
  },
  {
    date: "2026-08-27",
    type: "bts-game",
    title: "word scramble",
    content: { clue: "[Add a scrambled song title or fact here.]", correctMemberId: "v" },
  },
  {
    date: "2026-08-28",
    type: "letter-fragment",
    title: "letter fragment 4",
    content: { fragmentNumber: 4, text: "[Write fragment 4 here — the halfway point.]" },
  },
  {
    date: "2026-08-29",
    type: "memory-photo",
    title: "a memory",
    content: { photoUrl: "/photos/memories/day-2026-08-29.jpg", caption: "[Add a one-line memory caption.]" },
  },
  {
    date: "2026-08-30",
    type: "buckwheat-bloom",
    title: "buckwheat field",
    content: { quote: "[Add a second quote to reveal after the bloom.]" },
  },
  {
    date: "2026-08-31",
    type: "letter-fragment",
    title: "letter fragment 5",
    content: { fragmentNumber: 5, text: "[Write fragment 5 here.]" },
  },
  {
    date: "2026-09-01",
    type: "photocard-pull",
    title: "photocard pull",
    content: { members: pullDayMembers() },
  },
  {
    date: "2026-09-02",
    type: "memory-photo",
    title: "a memory",
    content: { photoUrl: "/photos/memories/day-2026-09-02.jpg", caption: "[Add a one-line memory caption.]" },
  },
  {
    date: "2026-09-03",
    type: "letter-fragment",
    title: "letter fragment 6",
    content: { fragmentNumber: 6, text: "[Write fragment 6 here.]" },
  },
  {
    date: "2026-09-04",
    type: "quiz",
    title: "finish the line",
    content: {
      question: "[Add your fill-in-the-blank inside joke here.]",
      options: ["[Option A]", "[Option B]", "[Option C]"],
      correctIndex: 0,
    },
  },
  {
    date: "2026-09-05",
    type: "seashore-milestone",
    title: "the seashore",
    content: { message: "[Add the second seashore milestone message — more emotional as her birthday nears.]" },
  },
  {
    date: "2026-09-06",
    type: "bts-game",
    title: "decode the message",
    content: { clue: "[Add an emoji/lyric decode clue here.]", correctMemberId: "suga" },
  },
  {
    date: "2026-09-07",
    type: "letter-fragment",
    title: "letter fragment 7",
    content: { fragmentNumber: 7, text: "[Write fragment 7 here.]" },
  },
  {
    date: "2026-09-08",
    type: "memory-photo",
    title: "a memory",
    content: { photoUrl: "/photos/memories/day-2026-09-08.jpg", caption: "[Add a one-line memory caption.]" },
  },
  {
    date: "2026-09-09",
    type: "buckwheat-bloom",
    title: "buckwheat field",
    content: { quote: "[Add the final quote — the field fills the whole screen this time.]" },
  },
  {
    date: "2026-09-10",
    type: "final-countdown",
    title: "one more day",
    content: {
      fragmentText: "[Write the final line before the finale.]",
      countdownTarget: "2026-09-11T00:00:00",
    },
  },
  {
    date: "2026-09-11",
    type: "finale",
    title: "happy birthday, Yeon-in",
    content: {},
  },
];
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `npm test -- days`
Expected: PASS (6 tests)

- [ ] **Step 6: Commit**

```bash
git add src/data/btsMembers.js src/data/days.js src/data/days.test.js
git commit -m "Add BTS member roster and 27-day content data"
```

---

## Task 4: Progress Tracking Hook

**Files:**
- Create: `src/hooks/useProgress.js`
- Test: `src/hooks/useProgress.test.js`

**Interfaces:**
- Consumes: nothing from earlier tasks (reads/writes `localStorage` directly)
- Produces: `useProgress(): { openedDates: string[], isOpened(date: string): boolean, markOpened(date: string): void, openedCount: number }`

- [ ] **Step 1: Write the failing tests**

Create `src/hooks/useProgress.test.js`:

```js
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
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- useProgress`
Expected: FAIL with "Failed to resolve import ./useProgress"

- [ ] **Step 3: Implement useProgress.js**

Create `src/hooks/useProgress.js`:

```js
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
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- useProgress`
Expected: PASS (4 tests)

- [ ] **Step 5: Commit**

```bash
git add src/hooks/useProgress.js src/hooks/useProgress.test.js
git commit -m "Add localStorage-backed progress tracking hook"
```

---

## Task 5: Particle Background

**Files:**
- Create: `src/components/ParticleField.jsx`
- Test: `src/components/ParticleField.test.jsx`

**Interfaces:**
- Produces: `ParticleField({ count = 18 })` default export — a fixed-position, non-interactive background layer of drifting hearts/maple leaves/sparkles/buckwheat petals.

- [ ] **Step 1: Write the failing test**

Create `src/components/ParticleField.test.jsx`:

```jsx
import { render, screen } from "@testing-library/react";
import ParticleField from "./ParticleField";

test("renders the requested number of particles", () => {
  render(<ParticleField count={5} />);
  expect(screen.getAllByTestId("particle")).toHaveLength(5);
});

test("particles are not interactive (aria-hidden)", () => {
  render(<ParticleField count={3} />);
  const particles = screen.getAllByTestId("particle");
  particles.forEach((p) => expect(p).toHaveAttribute("aria-hidden", "true"));
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- ParticleField`
Expected: FAIL with "Failed to resolve import ./ParticleField"

- [ ] **Step 3: Implement ParticleField.jsx**

Create `src/components/ParticleField.jsx`:

```jsx
import { motion } from "framer-motion";

const GLYPHS = ["\u{1F49C}", "\u{1F341}", "✨", "❀"]; // heart, maple leaf, sparkle, flower (buckwheat)

function pseudoRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export default function ParticleField({ count = 18 }) {
  const particles = Array.from({ length: count }, (_, i) => {
    const left = pseudoRandom(i + 1) * 100;
    const delay = pseudoRandom(i + 50) * 6;
    const duration = 10 + pseudoRandom(i + 100) * 8;
    const glyph = GLYPHS[i % GLYPHS.length];
    return { id: i, left, delay, duration, glyph };
  });

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          data-testid="particle"
          aria-hidden="true"
          style={{
            position: "absolute",
            left: `${p.left}%`,
            top: "-10%",
            fontSize: "14px",
            color: "var(--color-buckwheat-white)",
          }}
          initial={{ y: "0vh", opacity: 0 }}
          animate={{ y: "120vh", opacity: [0, 1, 1, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {p.glyph}
        </motion.span>
      ))}
    </div>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- ParticleField`
Expected: PASS (2 tests)

- [ ] **Step 5: Commit**

```bash
git add src/components/ParticleField.jsx src/components/ParticleField.test.jsx
git commit -m "Add drifting particle background"
```

---

## Task 6: Heart Path Home Screen

**Files:**
- Create: `src/components/HeartPath.jsx`
- Test: `src/components/HeartPath.test.jsx`

**Interfaces:**
- Consumes: `DAYS` from `src/data/days.js`, `isDateUnlocked` from `src/lib/dateUtils.js`
- Produces: `HeartPath({ days, today, onSelectDay })` default export. Renders one clickable marker per day; unlocked markers call `onSelectDay(date: string)` on click; locked markers are disabled.

- [ ] **Step 1: Write the failing tests**

Create `src/components/HeartPath.test.jsx`:

```jsx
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
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- HeartPath`
Expected: FAIL with "Failed to resolve import ./HeartPath"

- [ ] **Step 3: Implement HeartPath.jsx**

Create `src/components/HeartPath.jsx`:

```jsx
import { motion } from "framer-motion";
import { isDateUnlocked } from "../lib/dateUtils";

export default function HeartPath({ days, today, onSelectDay }) {
  return (
    <div style={{ position: "relative", padding: "24px 16px", zIndex: 1 }}>
      {days.map((day, index) => {
        const unlocked = isDateUnlocked(day.date, today);
        const isFinale = day.type === "finale";
        const xOffset = Math.sin(index * 0.9) * 40;

        return (
          <div
            key={day.date}
            style={{
              display: "flex",
              justifyContent: "center",
              transform: `translateX(${xOffset}px)`,
              marginBottom: "18px",
            }}
          >
            <motion.button
              type="button"
              aria-label={day.title}
              disabled={!unlocked}
              onClick={() => unlocked && onSelectDay(day.date)}
              animate={unlocked ? { scale: [1, 1.08, 1] } : {}}
              transition={{ duration: 2, repeat: unlocked ? Infinity : 0 }}
              style={{
                width: isFinale ? 48 : 34,
                height: isFinale ? 48 : 34,
                borderRadius: "50%",
                border: "none",
                background: unlocked
                  ? isFinale
                    ? "var(--color-goblin-amber)"
                    : "var(--color-scarf-red)"
                  : "rgba(255,255,255,0.15)",
                color: "var(--color-text-light)",
                cursor: unlocked ? "pointer" : "not-allowed",
              }}
            >
              {isFinale ? "❤" : ""}
            </motion.button>
          </div>
        );
      })}
    </div>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- HeartPath`
Expected: PASS (4 tests)

- [ ] **Step 5: Commit**

```bash
git add src/components/HeartPath.jsx src/components/HeartPath.test.jsx
git commit -m "Add winding heart-path home screen"
```

---

## Task 7: Card Content Components (text/photo/countdown types)

**Files:**
- Create: `src/components/cards/OpeningSceneCard.jsx`
- Create: `src/components/cards/LetterFragmentCard.jsx`
- Create: `src/components/cards/MemoryPhotoCard.jsx`
- Create: `src/components/cards/SeashoreMilestoneCard.jsx`
- Create: `src/components/cards/FinalCountdownCard.jsx`
- Test: `src/components/cards/cards.test.jsx`

**Interfaces:**
- Produces: each component takes `{ content }` matching the shape from `days.js` for its type, and renders the relevant text/photo.
  - `OpeningSceneCard({ content: { message } })`
  - `LetterFragmentCard({ content: { fragmentNumber, text } })`
  - `MemoryPhotoCard({ content: { photoUrl, caption } })`
  - `SeashoreMilestoneCard({ content: { message } })`
  - `FinalCountdownCard({ content: { fragmentText, countdownTarget } })`

- [ ] **Step 1: Write the failing tests**

Create `src/components/cards/cards.test.jsx`:

```jsx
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

test("LetterFragmentCard renders the fragment number and text", () => {
  render(<LetterFragmentCard content={{ fragmentNumber: 3, text: "a fragment" }} />);
  expect(screen.getByText(/fragment 3/i)).toBeInTheDocument();
  expect(screen.getByText("a fragment")).toBeInTheDocument();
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

test("FinalCountdownCard renders the fragment text and a countdown", () => {
  render(
    <FinalCountdownCard
      content={{ fragmentText: "one more day", countdownTarget: "2026-09-11T00:00:00" }}
    />
  );
  expect(screen.getByText("one more day")).toBeInTheDocument();
  expect(screen.getByTestId("countdown-clock")).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- cards.test`
Expected: FAIL with import resolution errors

- [ ] **Step 3: Implement the five card components**

Create `src/components/cards/OpeningSceneCard.jsx`:

```jsx
import { motion } from "framer-motion";

export default function OpeningSceneCard({ content }) {
  return (
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      style={{ fontSize: "18px", lineHeight: 1.6 }}
    >
      {content.message}
    </motion.p>
  );
}
```

Create `src/components/cards/LetterFragmentCard.jsx`:

```jsx
export default function LetterFragmentCard({ content }) {
  return (
    <div
      style={{
        border: "1px solid var(--color-scarf-red)",
        borderRadius: "8px",
        padding: "16px",
      }}
    >
      <p style={{ color: "var(--color-scarf-red)", fontSize: "12px", margin: 0 }}>
        letter fragment {content.fragmentNumber}
      </p>
      <p style={{ marginTop: "8px" }}>{content.text}</p>
    </div>
  );
}
```

Create `src/components/cards/MemoryPhotoCard.jsx`:

```jsx
export default function MemoryPhotoCard({ content }) {
  return (
    <figure style={{ margin: 0 }}>
      <img
        src={content.photoUrl}
        alt={content.caption}
        style={{ width: "100%", borderRadius: "12px", display: "block" }}
      />
      <figcaption style={{ marginTop: "8px", fontSize: "14px" }}>{content.caption}</figcaption>
    </figure>
  );
}
```

Create `src/components/cards/SeashoreMilestoneCard.jsx`:

```jsx
import { motion } from "framer-motion";

export default function SeashoreMilestoneCard({ content }) {
  return (
    <div
      style={{
        background: "radial-gradient(circle at 50% 30%, #4a2a6a, #1c0f30 70%)",
        borderRadius: "12px",
        padding: "24px 16px",
        minHeight: "160px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4 }}
      >
        {content.message}
      </motion.p>
    </div>
  );
}
```

Create `src/components/cards/FinalCountdownCard.jsx`:

```jsx
import { useEffect, useState } from "react";

function getRemaining(target) {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { hours, minutes, seconds };
}

export default function FinalCountdownCard({ content }) {
  const [remaining, setRemaining] = useState(() => getRemaining(content.countdownTarget));

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(getRemaining(content.countdownTarget));
    }, 1000);
    return () => clearInterval(id);
  }, [content.countdownTarget]);

  return (
    <div>
      <p>{content.fragmentText}</p>
      <p data-testid="countdown-clock" style={{ fontSize: "20px", fontWeight: 500 }}>
        {String(remaining.hours).padStart(2, "0")}:{String(remaining.minutes).padStart(2, "0")}:
        {String(remaining.seconds).padStart(2, "0")}
      </p>
    </div>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- cards.test`
Expected: PASS (5 tests)

- [ ] **Step 5: Commit**

```bash
git add src/components/cards/OpeningSceneCard.jsx src/components/cards/LetterFragmentCard.jsx src/components/cards/MemoryPhotoCard.jsx src/components/cards/SeashoreMilestoneCard.jsx src/components/cards/FinalCountdownCard.jsx src/components/cards/cards.test.jsx
git commit -m "Add text/photo/countdown day card components"
```

---

## Task 8: Buckwheat Bloom Interaction

**Files:**
- Create: `src/components/cards/BuckwheatBloomCard.jsx`
- Test: `src/components/cards/BuckwheatBloomCard.test.jsx`

**Interfaces:**
- Produces: `BuckwheatBloomCard({ content: { quote } })` — tapping the field blooms flowers and reveals the quote.

- [ ] **Step 1: Write the failing test**

Create `src/components/cards/BuckwheatBloomCard.test.jsx`:

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BuckwheatBloomCard from "./BuckwheatBloomCard";

test("quote is hidden until the field is tapped", async () => {
  const user = userEvent.setup();
  render(<BuckwheatBloomCard content={{ quote: "a quote" }} />);
  expect(screen.queryByText("a quote")).not.toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /tap to bloom/i }));
  expect(screen.getByText("a quote")).toBeInTheDocument();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- BuckwheatBloomCard`
Expected: FAIL with "Failed to resolve import ./BuckwheatBloomCard"

- [ ] **Step 3: Implement BuckwheatBloomCard.jsx**

Create `src/components/cards/BuckwheatBloomCard.jsx`:

```jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FLOWER_POSITIONS = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  delay: (i % 5) * 0.08,
}));

export default function BuckwheatBloomCard({ content }) {
  const [bloomed, setBloomed] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        minHeight: "220px",
        borderRadius: "12px",
        overflow: "hidden",
        background: "linear-gradient(160deg, #2a1745, #1c0f30)",
      }}
    >
      <button
        type="button"
        onClick={() => setBloomed(true)}
        style={{
          position: "absolute",
          inset: 0,
          background: "transparent",
          border: "none",
          color: bloomed ? "transparent" : "var(--color-text-light)",
          cursor: "pointer",
        }}
      >
        {!bloomed && "tap to bloom"}
      </button>

      <AnimatePresence>
        {bloomed &&
          FLOWER_POSITIONS.map((f, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: f.delay, duration: 0.4 }}
              style={{
                position: "absolute",
                left: `${f.left}%`,
                top: `${f.top}%`,
                fontSize: "14px",
                color: "var(--color-buckwheat-white)",
                pointerEvents: "none",
              }}
              aria-hidden="true"
            >
              {"❀"}
            </motion.span>
          ))}
      </AnimatePresence>

      {bloomed && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          style={{
            position: "relative",
            zIndex: 1,
            textAlign: "center",
            padding: "80px 16px 0",
          }}
        >
          {content.quote}
        </motion.p>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- BuckwheatBloomCard`
Expected: PASS (1 test)

- [ ] **Step 5: Commit**

```bash
git add src/components/cards/BuckwheatBloomCard.jsx src/components/cards/BuckwheatBloomCard.test.jsx
git commit -m "Add tap-to-bloom buckwheat interaction"
```

---

## Task 9: Quiz Card

**Files:**
- Create: `src/components/cards/QuizCard.jsx`
- Test: `src/components/cards/QuizCard.test.jsx`

**Interfaces:**
- Produces: `QuizCard({ content: { question, options, correctIndex } })` — requires a selection before checking; shows inline error if none selected; shows correct/incorrect feedback after checking.

- [ ] **Step 1: Write the failing tests**

Create `src/components/cards/QuizCard.test.jsx`:

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import QuizCard from "./QuizCard";

const content = {
  question: "a question",
  options: ["a", "b", "c"],
  correctIndex: 1,
};

test("shows an error when checking without a selection", async () => {
  const user = userEvent.setup();
  render(<QuizCard content={content} />);
  await user.click(screen.getByRole("button", { name: /check/i }));
  expect(screen.getByText(/select an option first/i)).toBeInTheDocument();
});

test("shows correct feedback when the right option is chosen", async () => {
  const user = userEvent.setup();
  render(<QuizCard content={content} />);
  await user.click(screen.getByLabelText("b"));
  await user.click(screen.getByRole("button", { name: /check/i }));
  expect(screen.getByText(/correct/i)).toBeInTheDocument();
});

test("shows incorrect feedback when the wrong option is chosen", async () => {
  const user = userEvent.setup();
  render(<QuizCard content={content} />);
  await user.click(screen.getByLabelText("a"));
  await user.click(screen.getByRole("button", { name: /check/i }));
  expect(screen.getByText(/not quite/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- QuizCard`
Expected: FAIL with "Failed to resolve import ./QuizCard"

- [ ] **Step 3: Implement QuizCard.jsx**

Create `src/components/cards/QuizCard.jsx`:

```jsx
import { useState } from "react";

export default function QuizCard({ content }) {
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState("");

  const handleCheck = () => {
    if (selected === null) {
      setError("select an option first");
      return;
    }
    setError("");
    setChecked(true);
  };

  const handleSelect = (index) => {
    setSelected(index);
    setChecked(false);
    setError("");
  };

  return (
    <div>
      <p>{content.question}</p>
      <div role="radiogroup" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {content.options.map((option, index) => (
          <label key={option} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <input
              type="radio"
              name="quiz-option"
              aria-label={option}
              checked={selected === index}
              onChange={() => handleSelect(index)}
            />
            {option}
          </label>
        ))}
      </div>

      {error && <p style={{ color: "var(--color-scarf-red)", fontSize: "13px" }}>{error}</p>}

      <button type="button" onClick={handleCheck}>
        check
      </button>

      {checked && (
        <p>{selected === content.correctIndex ? "correct!" : "not quite — but it's still us."}</p>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- QuizCard`
Expected: PASS (3 tests)

- [ ] **Step 5: Commit**

```bash
git add src/components/cards/QuizCard.jsx src/components/cards/QuizCard.test.jsx
git commit -m "Add validated quiz card"
```

---

## Task 10: BTS Matching Game Card

**Files:**
- Create: `src/components/cards/BtsGameCard.jsx`
- Test: `src/components/cards/BtsGameCard.test.jsx`

**Interfaces:**
- Consumes: `BTS_MEMBERS` from `src/data/btsMembers.js`
- Produces: `BtsGameCard({ content: { clue, correctMemberId } })` — renders the clue and 7 member buttons; selecting the correct member shows success feedback, wrong shows a retry prompt.

- [ ] **Step 1: Write the failing tests**

Create `src/components/cards/BtsGameCard.test.jsx`:

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import BtsGameCard from "./BtsGameCard";

const content = { clue: "a clue", correctMemberId: "jimin" };

test("renders the clue and all 7 members", () => {
  render(<BtsGameCard content={content} />);
  expect(screen.getByText("a clue")).toBeInTheDocument();
  expect(screen.getAllByRole("button")).toHaveLength(7);
});

test("selecting the correct member shows success feedback", async () => {
  const user = userEvent.setup();
  render(<BtsGameCard content={content} />);
  await user.click(screen.getByRole("button", { name: "Jimin" }));
  expect(screen.getByText(/correct/i)).toBeInTheDocument();
});

test("selecting the wrong member shows a retry prompt", async () => {
  const user = userEvent.setup();
  render(<BtsGameCard content={content} />);
  await user.click(screen.getByRole("button", { name: "V" }));
  expect(screen.getByText(/try again/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- BtsGameCard`
Expected: FAIL with "Failed to resolve import ./BtsGameCard"

- [ ] **Step 3: Implement BtsGameCard.jsx**

Create `src/components/cards/BtsGameCard.jsx`:

```jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { BTS_MEMBERS } from "../../data/btsMembers";

export default function BtsGameCard({ content }) {
  const [result, setResult] = useState(null);

  const handlePick = (memberId) => {
    setResult(memberId === content.correctMemberId ? "correct" : "wrong");
  };

  return (
    <div>
      <p>{content.clue}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
        {BTS_MEMBERS.map((member) => (
          <motion.button
            key={member.id}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => handlePick(member.id)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid var(--color-bts-purple)",
              background:
                result === "correct" && member.id === content.correctMemberId
                  ? "var(--color-bts-purple)"
                  : "transparent",
              color: "var(--color-text-light)",
            }}
          >
            {member.name}
          </motion.button>
        ))}
      </div>
      {result === "correct" && <p>correct!</p>}
      {result === "wrong" && <p>try again</p>}
    </div>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- BtsGameCard`
Expected: PASS (3 tests)

- [ ] **Step 5: Commit**

```bash
git add src/components/cards/BtsGameCard.jsx src/components/cards/BtsGameCard.test.jsx
git commit -m "Add BTS member matching game card"
```

---

## Task 11: Photocard Pull Card

**Files:**
- Create: `src/components/cards/PhotocardPullCard.jsx`
- Test: `src/components/cards/PhotocardPullCard.test.jsx`

**Interfaces:**
- Produces: `PhotocardPullCard({ content: { members } })` — a "pull" button reveals all entries in `content.members` (always 7) in sequence.

- [ ] **Step 1: Write the failing tests**

Create `src/components/cards/PhotocardPullCard.test.jsx`:

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PhotocardPullCard from "./PhotocardPullCard";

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
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- PhotocardPullCard`
Expected: FAIL with "Failed to resolve import ./PhotocardPullCard"

- [ ] **Step 3: Implement PhotocardPullCard.jsx**

Create `src/components/cards/PhotocardPullCard.jsx`:

```jsx
import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function PhotocardPullCard({ content }) {
  const [pulled, setPulled] = useState(false);

  const handlePull = () => {
    setPulled(true);
    confetti({ particleCount: 80, spread: 70, colors: ["#a970d8", "#f2b25c"] });
  };

  if (!pulled) {
    return (
      <button type="button" onClick={handlePull}>
        pull cards
      </button>
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
      {content.members.map((member, index) => (
        <motion.div
          key={member.id}
          initial={{ opacity: 0, rotateY: 90 }}
          animate={{ opacity: 1, rotateY: 0 }}
          transition={{ delay: index * 0.15, duration: 0.4 }}
          style={{
            border: "1px solid var(--color-bts-purple)",
            borderRadius: "10px",
            padding: "8px",
            textAlign: "center",
          }}
        >
          <img
            src={member.photoUrl}
            alt={member.name}
            style={{ width: "100%", borderRadius: "6px" }}
          />
          <p style={{ margin: "6px 0 0", fontWeight: 500 }}>{member.name}</p>
          <p style={{ margin: "2px 0 0", fontSize: "12px" }}>{member.caption}</p>
        </motion.div>
      ))}
    </div>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- PhotocardPullCard`
Expected: PASS (2 tests)

- [ ] **Step 5: Commit**

```bash
git add src/components/cards/PhotocardPullCard.jsx src/components/cards/PhotocardPullCard.test.jsx
git commit -m "Add all-7-member photocard pull card"
```

---

## Task 12: DayCard Dispatcher

**Files:**
- Create: `src/components/DayCard.jsx`
- Test: `src/components/DayCard.test.jsx`

**Interfaces:**
- Consumes: all card components from `src/components/cards/*`
- Produces: `DayCard({ day, onClose })` default export. Renders `day.title` as a header, dispatches `day.content` to the matching card component by `day.type`, wraps content in an entrance animation, and renders a close button that calls `onClose`.

- [ ] **Step 1: Write the failing tests**

Create `src/components/DayCard.test.jsx`:

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import DayCard from "./DayCard";

test("renders the day title and dispatches to the matching card type", () => {
  const day = {
    date: "2026-08-17",
    type: "letter-fragment",
    title: "letter fragment 1",
    content: { fragmentNumber: 1, text: "a fragment" },
  };
  render(<DayCard day={day} onClose={() => {}} />);
  expect(screen.getByText("letter fragment 1")).toBeInTheDocument();
  expect(screen.getByText("a fragment")).toBeInTheDocument();
});

test("clicking close calls onClose", async () => {
  const user = userEvent.setup();
  const onClose = vi.fn();
  const day = {
    date: "2026-08-16",
    type: "opening-scene",
    title: "our beginning",
    content: { message: "hello" },
  };
  render(<DayCard day={day} onClose={onClose} />);
  await user.click(screen.getByRole("button", { name: /close/i }));
  expect(onClose).toHaveBeenCalled();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- DayCard.test`
Expected: FAIL with "Failed to resolve import ./DayCard"

- [ ] **Step 3: Implement DayCard.jsx**

Create `src/components/DayCard.jsx`:

```jsx
import { motion } from "framer-motion";
import OpeningSceneCard from "./cards/OpeningSceneCard";
import LetterFragmentCard from "./cards/LetterFragmentCard";
import MemoryPhotoCard from "./cards/MemoryPhotoCard";
import SeashoreMilestoneCard from "./cards/SeashoreMilestoneCard";
import FinalCountdownCard from "./cards/FinalCountdownCard";
import BuckwheatBloomCard from "./cards/BuckwheatBloomCard";
import QuizCard from "./cards/QuizCard";
import BtsGameCard from "./cards/BtsGameCard";
import PhotocardPullCard from "./cards/PhotocardPullCard";

const TYPE_COMPONENTS = {
  "opening-scene": OpeningSceneCard,
  "letter-fragment": LetterFragmentCard,
  "memory-photo": MemoryPhotoCard,
  "seashore-milestone": SeashoreMilestoneCard,
  "final-countdown": FinalCountdownCard,
  "buckwheat-bloom": BuckwheatBloomCard,
  quiz: QuizCard,
  "bts-game": BtsGameCard,
  "photocard-pull": PhotocardPullCard,
};

export default function DayCard({ day, onClose }) {
  const ContentComponent = TYPE_COMPONENTS[day.type];

  return (
    <motion.div
      initial={{ opacity: 0, rotateX: -90, scale: 0.9 }}
      animate={{ opacity: 1, rotateX: 0, scale: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "relative",
        zIndex: 2,
        background: "rgba(20, 10, 30, 0.9)",
        borderRadius: "16px",
        padding: "20px",
        maxWidth: "360px",
        margin: "40px auto",
      }}
    >
      <button
        type="button"
        aria-label="close"
        onClick={onClose}
        style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          background: "transparent",
          border: "none",
          color: "var(--color-text-light)",
          fontSize: "18px",
        }}
      >
        close
      </button>
      <h2 style={{ marginTop: 0 }}>{day.title}</h2>
      {ContentComponent ? <ContentComponent content={day.content} /> : null}
    </motion.div>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- DayCard.test`
Expected: PASS (2 tests)

- [ ] **Step 5: Commit**

```bash
git add src/components/DayCard.jsx src/components/DayCard.test.jsx
git commit -m "Add DayCard dispatcher with shared entrance animation"
```

---

## Task 13: Finale Sequence

**Files:**
- Create: `src/components/Finale.jsx`
- Test: `src/components/Finale.test.jsx`

**Interfaces:**
- Consumes: `DAYS` array shape (an array of day objects with `type`, `date`, `content`)
- Produces: `Finale({ days })` default export — assembles all `letter-fragment` texts (in date order) plus the `final-countdown` fragment text into the full letter, renders the seashore backdrop and a scrollable recap list of every day's title, and fires confetti on mount.

- [ ] **Step 1: Write the failing tests**

Create `src/components/Finale.test.jsx`:

```jsx
import { render, screen } from "@testing-library/react";
import { vi } from "vitest";
import Finale from "./Finale";

vi.mock("canvas-confetti", () => ({ default: vi.fn() }));

const days = [
  { date: "2026-08-16", type: "opening-scene", title: "our beginning", content: {} },
  {
    date: "2026-08-17",
    type: "letter-fragment",
    title: "letter fragment 1",
    content: { fragmentNumber: 1, text: "part one." },
  },
  {
    date: "2026-08-18",
    type: "letter-fragment",
    title: "letter fragment 2",
    content: { fragmentNumber: 2, text: "part two." },
  },
  {
    date: "2026-08-19",
    type: "final-countdown",
    title: "one more day",
    content: { fragmentText: "the final part.", countdownTarget: "2026-08-20T00:00:00" },
  },
  { date: "2026-08-20", type: "finale", title: "happy birthday, Yeon-in", content: {} },
];

test("assembles the full letter from fragments in order", () => {
  render(<Finale days={days} />);
  const letter = screen.getByTestId("assembled-letter");
  expect(letter.textContent).toBe("part one. part two. the final part.");
});

test("renders the recap list of every day", () => {
  render(<Finale days={days} />);
  expect(screen.getByText("our beginning")).toBeInTheDocument();
  expect(screen.getByText("letter fragment 1")).toBeInTheDocument();
  expect(screen.getByText("letter fragment 2")).toBeInTheDocument();
});

test("renders the birthday heading", () => {
  render(<Finale days={days} />);
  expect(screen.getByText(/happy birthday, yeon-in/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- Finale.test`
Expected: FAIL with "Failed to resolve import ./Finale"

- [ ] **Step 3: Implement Finale.jsx**

Create `src/components/Finale.jsx`:

```jsx
import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

function assembleLetter(days) {
  const fragments = days
    .filter((d) => d.type === "letter-fragment")
    .sort((a, b) => a.content.fragmentNumber - b.content.fragmentNumber)
    .map((d) => d.content.text);
  const finalCountdown = days.find((d) => d.type === "final-countdown");
  if (finalCountdown) fragments.push(finalCountdown.content.fragmentText);
  return fragments.join(" ");
}

export default function Finale({ days }) {
  useEffect(() => {
    confetti({ particleCount: 150, spread: 100, colors: ["#a970d8", "#f2b25c", "#b6342c"] });
  }, []);

  const letter = assembleLetter(days);

  return (
    <div
      style={{
        position: "relative",
        zIndex: 2,
        minHeight: "100vh",
        background: "radial-gradient(circle at 50% 20%, #4a2a6a, #1c0f30 75%)",
        padding: "32px 20px",
        textAlign: "center",
      }}
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        happy birthday, Yeon-in
      </motion.h1>

      <motion.p
        data-testid="assembled-letter"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1.5 }}
        style={{ maxWidth: "320px", margin: "20px auto", lineHeight: 1.7 }}
      >
        {letter}
      </motion.p>

      <div style={{ marginTop: "32px", textAlign: "left", maxWidth: "320px", marginInline: "auto" }}>
        <h3>26 days, together</h3>
        {days
          .filter((d) => d.type !== "finale")
          .map((d) => (
            <p key={d.date} style={{ fontSize: "13px", margin: "4px 0" }}>
              {d.date} — {d.title}
            </p>
          ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- Finale.test`
Expected: PASS (3 tests)

- [ ] **Step 5: Commit**

```bash
git add src/components/Finale.jsx src/components/Finale.test.jsx
git commit -m "Add finale sequence with assembled letter and recap"
```

---

## Task 14: Wire Up App

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `ParticleField`, `HeartPath`, `DayCard`, `Finale`, `DAYS`, `getTodayDateString`, `useProgress`
- Produces: full app behavior — home screen by default; selecting a non-finale unlocked day shows `DayCard`; selecting the finale date shows `Finale`; closing a `DayCard` returns to the home screen.

- [ ] **Step 1: Write the failing tests**

Replace `src/App.test.jsx`:

```jsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import App from "./App";

vi.mock("canvas-confetti", () => ({ default: vi.fn() }));

test("renders the home screen with the heart path", () => {
  render(<App />);
  expect(screen.getAllByRole("button").length).toBeGreaterThan(0);
});

test("opening an unlocked day shows its DayCard, and closing returns home", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByLabelText("our beginning"));
  expect(screen.getByRole("heading", { name: "our beginning" })).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /close/i }));
  expect(screen.queryByRole("heading", { name: "our beginning" })).not.toBeInTheDocument();
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- App.test`
Expected: FAIL — `App` does not yet render `HeartPath`

- [ ] **Step 3: Implement App.jsx**

Replace `src/App.jsx`:

```jsx
import { useState } from "react";
import "./styles/theme.css";
import ParticleField from "./components/ParticleField";
import HeartPath from "./components/HeartPath";
import DayCard from "./components/DayCard";
import Finale from "./components/Finale";
import { DAYS } from "./data/days";
import { getTodayDateString } from "./lib/dateUtils";
import { useProgress } from "./hooks/useProgress";

export default function App() {
  const today = getTodayDateString();
  const [selectedDate, setSelectedDate] = useState(null);
  const { markOpened, openedCount } = useProgress();

  const selectedDay = DAYS.find((d) => d.date === selectedDate);
  const isFinale = selectedDay?.type === "finale";

  const handleSelectDay = (date) => {
    setSelectedDate(date);
    markOpened(date);
  };

  return (
    <main>
      <ParticleField />

      {!selectedDay && (
        <>
          <p style={{ position: "relative", zIndex: 1, textAlign: "center", paddingTop: "12px" }}>
            {openedCount}/26 hearts collected
          </p>
          <HeartPath days={DAYS} today={today} onSelectDay={handleSelectDay} />
        </>
      )}

      {selectedDay && !isFinale && <DayCard day={selectedDay} onClose={() => setSelectedDate(null)} />}

      {selectedDay && isFinale && <Finale days={DAYS} />}
    </main>
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- App.test`
Expected: PASS (2 tests)

- [ ] **Step 5: Run the full test suite**

Run: `npm test`
Expected: PASS (all tests across all files)

- [ ] **Step 6: Commit**

```bash
git add src/App.jsx src/App.test.jsx
git commit -m "Wire up home, day card, and finale views in App"
```

---

## Task 15: Manual Debug-Override Walkthrough

**Files:** none created — manual verification task using `npm run dev`

- [ ] **Step 1: Start the dev server**

Run: `npm run dev`

- [ ] **Step 2: Walk through every day type via the debug override**

Open the dev server URL with `?debug=2026-08-16` first, then revisit with each subsequent date (`2026-08-17`, `2026-08-18`, ... `2026-09-11`) to confirm each day unlocks in order and its card renders without console errors. Confirm the Sep 11 date opens `Finale` instead of a `DayCard`.

- [ ] **Step 3: Check the mobile viewport**

Using the browser's device toolbar, set the viewport to 375x812 (iPhone-sized) and re-check the home screen (heart path fits without horizontal scroll) and at least one card of each type.

- [ ] **Step 4: Fix any issues found**

If any visual overflow, console error, or broken interaction is found, fix it in the relevant component file and re-run `npm test` before continuing.

- [ ] **Step 5: Commit any fixes**

```bash
git add -A
git commit -m "Fix issues found during manual debug-override walkthrough"
```

(Skip this step if no fixes were needed.)

---

## Task 16: Deployment Prep

**Files:**
- Create: `README.md`
- Modify: `.gitignore` (verify `node_modules`, `dist` are excluded — Vite's default scaffold already includes these; add them if missing)

**Interfaces:** none — this task produces documentation and deploy readiness only.

- [ ] **Step 1: Write the README**

Create `README.md`:

```markdown
# Yeon-in's birthday countdown

A daily-unlocking countdown site from Aug 16 to Sep 11, built with Vite + React.

## Local development

\`\`\`bash
npm install
npm run dev
\`\`\`

Preview any day's unlock state during development with a date override, e.g.
`http://localhost:5173/?debug=2026-08-30` (dev-only; has no effect in production).

## Editing daily content

All day-by-day content lives in `src/data/days.js`. Each entry has a `date`,
`type`, `title`, and a `content` object shaped for that type. Replace the
`[bracketed placeholder]` strings with real text, and drop real photos into
`public/photos/` (referencing them from `content.photoUrl` in `days.js`).

## Deployment

1. Push this repo to GitHub.
2. Import the repo in Vercel (https://vercel.com/new) — the Vite framework
   preset is auto-detected, no configuration needed.
3. Every push to the main branch redeploys automatically.
```

- [ ] **Step 2: Verify the production build succeeds**

Run: `npm run build`
Expected: build completes with no errors, producing a `dist/` folder.

- [ ] **Step 3: Commit**

```bash
git add README.md .gitignore
git commit -m "Add README and verify production build"
```

- [ ] **Step 4: Hand off to the user for GitHub + Vercel connection**

This step is manual and outside the scope of this plan: create the GitHub repository under the user's account, push this local repo to it, then connect it in Vercel. Both require the user's own credentials/authorization and should not be automated.

---

## Plan Self-Review Notes

- **Spec coverage:** tech stack (Task 1), unlock logic (Task 2), content data model incl. all-7-member photocard pulls (Task 3), progress tracking (Task 4), particle motion (Task 5), heart-path home screen (Task 6), every day-card content type (Tasks 7–11), shared card entrance animation (Task 12), finale with assembled letter + recap (Task 13), app wiring (Task 14), mobile/debug verification (Task 15), build/deploy (Task 16) — all spec sections are covered.
- **Type consistency:** `day.date`, `day.type`, `day.title`, `day.content` shapes are consistent from Task 3 through Task 14; `TYPE_COMPONENTS` keys in Task 12 match `DAY_TYPES` from Task 3 exactly (excluding `"finale"`, which `App` routes to `Finale` directly).
- **Copyright note:** BTS game/quiz content uses `[placeholder]` clues rather than real lyrics, per the global constraints — the user fills in real wording themselves when editing `days.js`.
