import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { isDateUnlocked } from "../lib/dateUtils";

const SIGNIFICANT_TYPES = ["opening-scene", "seashore-milestone", "final-countdown"];
const BTS_TYPES = ["bts-game", "photocard-pull"];
const ROW_HEIGHT = 48; // px — compact fixed row height, so the trail covers 27 days without excess scrolling
const MAX_OFFSET_PERCENT = 42; // widest the path is ever allowed to swing, still safely inside the padded container
const CONTENT_MAX_WIDTH = 440; // caps the column so percentage-based swings stay meaningfully wide on any screen
const WAVE_CYCLES = 3.4; // how many full S-bends the ribbon makes over all 27 days

function pseudoRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// A slow, irregular envelope (two overlaid sine waves at different
// frequencies/phases) so the path's width varies as it goes — some
// stretches swing wide, others stay narrow — instead of one constant amplitude.
function widthEnvelope(index) {
  const slow = Math.sin(index * 0.35 + 1.3) * 0.5 + 0.5;
  const ripple = Math.sin(index * 0.9 + 4.7) * 0.5 + 0.5;
  return 0.6 + 0.4 * (slow * 0.7 + ripple * 0.3);
}

// Catmull-Rom to cubic-bezier conversion, so the path is one continuous
// curve through every marker with no sharp corners at the joins.
function smoothPathD(points) {
  if (points.length < 2) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2.x} ${p2.y}`;
  }
  return d;
}

function daysUntil(fromDateStr, toDateStr) {
  const from = new Date(`${fromDateStr}T00:00:00`);
  const to = new Date(`${toDateStr}T00:00:00`);
  return Math.max(0, Math.round((to - from) / (1000 * 60 * 60 * 24)));
}

function HeartIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 29" fill="currentColor" aria-hidden="true">
      <path d="M16 29 C 6 21, 0 14, 0 8 C 0 3, 4 0, 8.5 0 C 12 0, 15 2, 16 5 C 17 2, 20 0, 23.5 0 C 28 0, 32 3, 32 8 C 32 14, 26 21, 16 29 Z" />
    </svg>
  );
}

export default function HeartPath({ days, today, onSelectDay, isOpened = () => false }) {
  const finaleDay = days[days.length - 1];
  const countdownNumber = finaleDay ? daysUntil(today, finaleDay.date) : null;
  const focusRef = useRef(null);

  // The most recently unlocked day — where she'd actually want to land,
  // instead of always scrolling back up to day one.
  let focusIndex = 0;
  days.forEach((day, index) => {
    if (isDateUnlocked(day.date, today)) focusIndex = index;
  });

  useEffect(() => {
    focusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  // A dominant traveling sine wave carries the path through several full
  // S-bends — a genuinely flowing ribbon, not a wandering line — with a
  // lighter layer of per-day randomness on top so it never reads as a
  // perfectly mechanical, identical-every-loop curve.
  const jitter = days.map((_, index) => pseudoRandom(index * 17.233 + 5) * 2 - 1);
  const lastIndex = Math.max(days.length - 1, 1);
  const offsetsPercent = days.map((_, index) => {
    const t = index / lastIndex;
    const wave = Math.sin(t * Math.PI * 2 * WAVE_CYCLES + 0.6);
    const prev = jitter[index - 1] ?? jitter[index];
    const next = jitter[index + 1] ?? jitter[index];
    const noise = (prev + jitter[index] * 2 + next) / 4; // roughly -1..1, gentle organic wobble
    const combined = wave * 0.8 + noise * 0.2;
    return combined * MAX_OFFSET_PERCENT * widthEnvelope(index);
  });

  const totalHeight = days.length * ROW_HEIGHT;
  const pathPoints = offsetsPercent.map((pct, index) => ({
    x: 50 + pct,
    y: index * ROW_HEIGHT + ROW_HEIGHT / 2,
  }));
  const pathD = smoothPathD(pathPoints);

  return (
    <div
      style={{
        position: "relative",
        maxWidth: CONTENT_MAX_WIDTH,
        margin: "0 auto",
        padding: "24px 16px",
        zIndex: 1,
        pointerEvents: "none",
      }}
    >
      {countdownNumber !== null && countdownNumber > 0 && (
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-display)",
            fontSize: "min(50vw, 320px)",
            fontWeight: 700,
            color: "var(--color-bts-purple)",
            opacity: 0.5,
            zIndex: 0,
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          {countdownNumber}
        </div>
      )}

      <div style={{ position: "relative", height: totalHeight, pointerEvents: "none" }}>
        <svg
          aria-hidden="true"
          viewBox={`0 0 100 ${totalHeight}`}
          preserveAspectRatio="none"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 0 }}
        >
          <path
            d={pathD}
            fill="none"
            stroke="var(--color-scarf-red)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="1 7"
            opacity="0.65"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {days.map((day, index) => {
          const unlocked = isDateUnlocked(day.date, today);
          const isFinale = day.type === "finale";
          const isBts = BTS_TYPES.includes(day.type);
          const isSignificant = isFinale || SIGNIFICANT_TYPES.includes(day.type);
          const isHeartShaped = isSignificant || isBts;
          const leftPercent = 50 + offsetsPercent[index];
          const showSparkle = unlocked && !isOpened(day.date);
          const size = isFinale ? 54 : isHeartShaped ? 44 : 34;
          const badgeOffset = size / 2 + 10;

          return (
            <div
              key={day.date}
              ref={index === focusIndex ? focusRef : undefined}
              style={{
                position: "absolute",
                top: index * ROW_HEIGHT,
                left: `${leftPercent}%`,
                transform: "translateX(-50%)",
                height: ROW_HEIGHT,
                display: "flex",
                alignItems: "center",
                zIndex: 1,
                pointerEvents: "none",
              }}
            >
              {showSparkle && (
                <span
                  aria-label="new"
                  style={{
                    position: "absolute",
                    top: -6,
                    right: `calc(50% - ${badgeOffset}px)`,
                    fontSize: "14px",
                    pointerEvents: "none",
                  }}
                >
                  ✨
                </span>
              )}
              <motion.button
                type="button"
                aria-label={day.title}
                disabled={!unlocked}
                onClick={() => unlocked && onSelectDay(day.date)}
                animate={unlocked ? { scale: [1, 1.08, 1] } : {}}
                transition={{ duration: 2, repeat: unlocked ? Infinity : 0 }}
                style={{
                  width: size,
                  height: size,
                  pointerEvents: "auto",
                  border: "none",
                  borderRadius: isHeartShaped ? 0 : "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 0,
                  background: isHeartShaped
                    ? "transparent"
                    : unlocked
                      ? "var(--color-scarf-red)"
                      : "rgba(255,255,255,0.15)",
                  color: unlocked
                    ? isFinale
                      ? "var(--color-goblin-amber)"
                      : isBts
                        ? "var(--color-bts-purple)"
                        : "var(--color-scarf-red)"
                    : "rgba(255,255,255,0.3)",
                  cursor: unlocked ? "pointer" : "not-allowed",
                }}
              >
                {isHeartShaped ? <HeartIcon size={size} /> : null}
              </motion.button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
