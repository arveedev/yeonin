# Yeon-in's birthday countdown

A daily-unlocking countdown site from Aug 16 to Sep 11, built with Vite + React.

## Local development

```bash
npm install
npm run dev
```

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
