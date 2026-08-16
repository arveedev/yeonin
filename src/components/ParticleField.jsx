import { Fragment, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const HEART = "\u{1F49C}";
const MAPLE_LEAF = "\u{1F341}";
// heart, maple leaf, sparkle, flower (buckwheat), scarf, snow, mic (bts stage)
const GLYPHS = [HEART, MAPLE_LEAF, "✨", "❀", "\u{1F9E3}", "\u{2744}\u{FE0F}", "\u{1F3A4}"];

const MAPLE_LEAF_QUOTE =
  "If you catch a falling maple leaf, you'll fall in love with the person you're walking with.";
const REVEAL_STAGGER_MS = 35;
const REVEAL_CHAR_DURATION_MS = 700;
const READ_BUFFER_MS = 3500;
const QUOTE_DISPLAY_MS =
  Array.from(MAPLE_LEAF_QUOTE).length * REVEAL_STAGGER_MS + REVEAL_CHAR_DURATION_MS + READ_BUFFER_MS;

// Group letters by word (each word's own inline-block + nowrap) so the
// letter-by-letter animation can never split a word mid-way across a line —
// only the space between word groups is a valid line-break point.
function buildWordGroups(quote) {
  let cursor = 0;
  return quote.split(" ").map((word) => {
    const chars = Array.from(word).map((char) => ({ char, absoluteIndex: cursor++ }));
    cursor += 1; // account for the space between words in the stagger timing
    return chars;
  });
}
const MAPLE_LEAF_WORD_GROUPS = buildWordGroups(MAPLE_LEAF_QUOTE);

function pseudoRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Each fall is fully reseeded from `id` + `cycle`, so every loop lands at a
// new starting position with new drift/rotation/size/timing — nothing ever
// repeats the exact same path, unlike a single `repeat: Infinity` keyframe
// set replaying identically forever.
function fallParams(id, cycle) {
  const seed = id * 977 + cycle * 131;
  const left = pseudoRandom(seed + 1) * 100;
  const delay = cycle === 0 ? pseudoRandom(seed + 50) * 6 : pseudoRandom(seed + 50) * 2.5;
  const duration = 9 + pseudoRandom(seed + 100) * 12;
  const isNear = pseudoRandom(seed + 700) > 0.75;
  const size = isNear
    ? 70 + pseudoRandom(seed + 200) * 90 // 70px - 160px, unmistakably close
    : 10 + pseudoRandom(seed + 200) * 18; // 10px - 28px, distant
  const gustA = (pseudoRandom(seed + 300) - 0.5) * 200;
  const gustB = (pseudoRandom(seed + 400) - 0.5) * 200;
  const gustC = (pseudoRandom(seed + 500) - 0.5) * 200;
  const rotate = (pseudoRandom(seed + 600) - 0.5) * 150;
  return { left, delay, duration, isNear, size, gustA, gustB, gustC, rotate };
}

function Particle({ id, glyph, isMapleLeaf, onCatchLeaf }) {
  const [cycle, setCycle] = useState(0);
  const p = fallParams(id, cycle);

  return (
    <motion.span
      key={cycle}
      data-testid="particle"
      aria-hidden={isMapleLeaf ? undefined : "true"}
      role={isMapleLeaf ? "button" : undefined}
      aria-label={isMapleLeaf ? "catch a falling maple leaf" : undefined}
      onClick={isMapleLeaf ? onCatchLeaf : undefined}
      onAnimationComplete={() => setCycle((c) => c + 1)}
      style={{
        position: "absolute",
        left: `${p.left}%`,
        top: "-10%",
        fontSize: `${p.size}px`,
        color: "var(--color-buckwheat-white)",
        filter: p.isNear ? "blur(6px)" : "none",
        pointerEvents: isMapleLeaf ? "auto" : "none",
        cursor: isMapleLeaf ? "pointer" : "default",
      }}
      initial={{ y: "0vh", x: 0, rotate: 0, opacity: 0 }}
      animate={{
        y: "120vh",
        x: [0, p.gustA, p.gustB, p.gustC, 0],
        rotate: [0, p.rotate, -p.rotate, p.rotate, 0],
        opacity: p.isNear ? [0, 0.6, 0.6, 0.6, 0] : [0, 1, 1, 1, 0],
      }}
      transition={{
        y: { duration: p.duration, delay: p.delay, ease: "linear" },
        x: { duration: p.duration, delay: p.delay, ease: "easeInOut" },
        rotate: { duration: p.duration, delay: p.delay, ease: "easeInOut" },
        opacity: { duration: p.duration, delay: p.delay, ease: "linear" },
      }}
    >
      {glyph}
    </motion.span>
  );
}

export default function ParticleField({ count = 18 }) {
  const [showQuote, setShowQuote] = useState(false);

  useEffect(() => {
    if (!showQuote) return undefined;
    const timer = setTimeout(() => setShowQuote(false), QUOTE_DISPLAY_MS);
    return () => clearTimeout(timer);
  }, [showQuote]);

  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    glyph: GLYPHS[i % GLYPHS.length],
  }));

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 6,
      }}
    >
      {particles.map((p) => (
        <Particle
          key={p.id}
          id={p.id}
          glyph={p.glyph}
          isMapleLeaf={p.glyph === MAPLE_LEAF}
          onCatchLeaf={() => setShowQuote(true)}
        />
      ))}

      <AnimatePresence>
        {showQuote && (
          <motion.div
            key="maple-leaf-quote"
            data-testid="maple-leaf-quote"
            exit={{ opacity: 0, transition: { duration: 0.6 } }}
            style={{
              position: "fixed",
              left: "50%",
              top: "10%",
              transform: "translateX(-50%)",
              zIndex: 50,
              width: "min(88vw, 320px)",
              textAlign: "center",
              padding: "10px 14px",
              borderRadius: "12px",
              pointerEvents: "none",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "18px",
              lineHeight: 1.7,
              color: "#ffffff",
              WebkitTextStroke: "3px rgba(8, 4, 12, 0.85)",
              paintOrder: "stroke fill",
            }}
          >
            {MAPLE_LEAF_WORD_GROUPS.map((word, wordIndex) => (
              <Fragment key={wordIndex}>
                <span style={{ display: "inline-block", whiteSpace: "nowrap" }}>
                  {word.map(({ char, absoluteIndex }) => (
                    <motion.span
                      key={absoluteIndex}
                      initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
                      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
                      transition={{
                        delay: (absoluteIndex * REVEAL_STAGGER_MS) / 1000,
                        duration: REVEAL_CHAR_DURATION_MS / 1000,
                        ease: "easeOut",
                      }}
                      style={{ display: "inline-block" }}
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
                {wordIndex < MAPLE_LEAF_WORD_GROUPS.length - 1 ? " " : null}
              </Fragment>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
