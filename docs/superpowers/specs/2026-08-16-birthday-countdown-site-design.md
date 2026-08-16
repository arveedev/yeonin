# Yeon-in's Birthday Countdown Site — Design

## Purpose

An interactive, animated single-page website counting down from today (Aug 16) to Yeon-in's birthday on September 11. One link, hosted for free, checked daily. Every day reveals something new — a letter fragment, a memory, a mini-game, a photocard pull — building toward a themed finale on her birthday. Visual language mixes "The Goblin" (the couple's "beginning story") with BTS (her favorite idol group) throughout, never as separate skins but as one blended aesthetic.

## Tech Stack

- **React + Vite** — component-driven, trivial Vercel deploy (auto-detected, zero config)
- **Framer Motion** — page transitions, card flips/unfurls, the letter-assembly animation, ambient motion
- **canvas-confetti** — celebratory bursts (day unlocks, finale)
- **No backend, no database, no auth.** Fully static. Countdown/unlock state is computed client-side from the visitor's local date vs. Sep 11.
- **Hosting**: GitHub repo → Vercel, auto-deploy on push.

## Content Architecture

All daily content lives in one data file, `src/data/days.js`: an array of 27 entries (Aug 16 → Sep 11), each shaped as:

```js
{
  date: "YYYY-MM-DD",
  type: "letter-fragment" | "memory-photo" | "bts-game" | "quiz" | "buckwheat-bloom" | "photocard-pull" | "seashore-milestone" | "finale",
  title: string,
  content: { ... }, // shape depends on type
}
```

A single generic `DayCard` component renders based on `type`. Editing/updating content later means editing this one data file — no component changes needed.

**Unlock logic**: computed from the visitor's local date. `date <= today` → unlockable. Tapping an unlocked day opens its content in an animated view. Sep 11 entry stays locked (shows a teaser) until that date, then opens directly into the finale sequence instead of a normal day card.

**Local state**: `localStorage` tracks which days have been opened, purely cosmetic (a "new" sparkle shown once per day, a small "x/26 hearts collected" progress indicator). Does not gate access — the date does.

**Dev-only date override**: a `?debug=YYYY-MM-DD` query param lets any day's unlock state be previewed during development. Must not function in the production build.

## Home Screen

Winding heart-path layout: a curving path (SVG) with one heart marker per day, glowing/animated for unlocked days, dim for locked/future days. The red scarf ribbon motif animates along the path connecting unlocked hearts. Tapping a heart opens that day's card.

## Visual & Motion System

**Recurring motifs (always blended, never separated by day):**
- Goblin: candlelight flicker, the dokkaebi's sword (small "magical key" styled accent icon, not violent), red scarf ribbon (recurring UI element — wraps cards, ties letter fragments, marks unlocked days), maple leaves drifting, buckwheat flowers (Kim Shin's signature bloom — special, personal motif), the seashore scene (reserved for milestone days + finale backdrop, not every day)
- BTS: purple/violet (ARMY-bomb purple) as dominant accent, BTS logo mark, member photocard-style frames, all 7 members represented in the photocard pool
- Shared palette: deep purple-to-amber gradient blending goblin candlelight and BTS purple as the site's base look

**Constant motion (every screen, always):**
- Background: slow-drifting particle field — hearts, maple leaves, sparkles, buckwheat petals
- Home: heart-path glows/pulses gently; scarf ribbon animates along it
- Cards: enter via flip/unfurl (letter or photocard being drawn); idle elements (candle flicker, glinting sword icon) never fully still
- Micro-interactions: immediate visual response to every tap (scarf ties into a bow, heart pops with sparkles, card corners lift)

## Daily Content Rotation (Aug 16 → Sep 11)

| Day | Type | Notes |
|---|---|---|
| D-26 | opening scene | door-opens intro on the heart-path home screen, "our beginning" framed like the goblin's door |
| D-25 | letter fragment 1 | tied with red scarf ribbon |
| D-24 | bts-game | match member photocard to their signature line/lyric |
| D-23 | memory-photo | real photo + one-line caption (content slot, filled in later) |
| D-22 | buckwheat-bloom | tap-to-grow interaction, field blooms around a quote |
| D-21 | letter fragment 2 | |
| D-20 | quiz | "how well do you know us" multiple choice |
| D-19 | photocard-pull | pack-opening animation, reveals all 7 members' cards |
| D-18 | memory-photo | |
| D-17 | letter fragment 3 | |
| D-16 | seashore-milestone 1 | goblin beach scene as backdrop for a special message |
| D-15 | bts-game | rhythm-tap or word-scramble on a song title |
| D-14 | letter fragment 4 | halfway point |
| D-13 | memory-photo | |
| D-12 | buckwheat-bloom | second tap-to-grow, different quote |
| D-11 | letter fragment 5 | |
| D-10 | photocard-pull | reveals all 7 members' cards |
| D-9 | memory-photo | |
| D-8 | letter fragment 6 | |
| D-7 | quiz | "finish the line" inside-joke fill-in-the-blank |
| D-6 | seashore-milestone 2 | beach backdrop returns, tone shifts more emotional |
| D-5 | bts-game | emoji/lyric decode |
| D-4 | letter fragment 7 | |
| D-3 | memory-photo | |
| D-2 | buckwheat-bloom | final tap-to-grow, field fills the whole screen |
| D-1 | final fragment + countdown clock | hour-by-hour countdown appears |
| Sep 11 | finale | see below |

**Photocard pull rule**: each of the 2 pull days reveals all 7 BTS members' photocards (via a pack-opening animation that draws each card in sequence), so both pull days give her the complete set.

## Finale (Sep 11)

Sep 11 heart glows and pulls her in → goblin-door animation opens onto the seashore backdrop → all 7 collected letter fragments animate together into the full assembled love letter → buckwheat flowers, hearts, maple leaves, and BTS-purple sparkles drift throughout → "happy birthday, Yeon-in" screen → scrollable scrapbook recap of the 26 days. Designed mobile-first — this is expected to be viewed primarily on her phone.

## Build, Testing & Deployment

- Single Vite+React repo, content isolated in `src/data/days.js`
- `?debug=YYYY-MM-DD` override for local dev only, stripped from production behavior
- Deploy: GitHub → Vercel, auto-build on push; content updates later are edit → commit → push
- Pre-launch testing: walk every day's content type at least once via debug override, verify on a real mobile viewport
