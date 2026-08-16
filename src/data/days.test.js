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
