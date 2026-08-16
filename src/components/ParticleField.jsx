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
    const duration = 9 + pseudoRandom(i + 100) * 12;
    const glyph = GLYPHS[i % GLYPHS.length];
    const size = 10 + pseudoRandom(i + 200) * 26; // 10px - 36px, randomized per particle
    const isNear = size > 24; // larger particles read as closer to the viewer
    // Independent horizontal drift keyframes so each particle wanders on
    // its own gust instead of falling in one constant direction.
    const gustA = (pseudoRandom(i + 300) - 0.5) * 180;
    const gustB = (pseudoRandom(i + 400) - 0.5) * 180;
    const gustC = (pseudoRandom(i + 500) - 0.5) * 180;
    const rotate = (pseudoRandom(i + 600) - 0.5) * 120;
    return { id: i, left, delay, duration, glyph, size, isNear, gustA, gustB, gustC, rotate };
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
            fontSize: `${p.size}px`,
            color: "var(--color-buckwheat-white)",
            filter: p.isNear ? "blur(2px)" : "none",
          }}
          initial={{ y: "0vh", x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: "120vh",
            x: [0, p.gustA, p.gustB, p.gustC, 0],
            rotate: [0, p.rotate, -p.rotate, p.rotate, 0],
            opacity: [0, 1, 1, 1, 0],
          }}
          transition={{
            y: { duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" },
            x: { duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" },
            rotate: { duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" },
            opacity: { duration: p.duration, delay: p.delay, repeat: Infinity, ease: "linear" },
          }}
        >
          {p.glyph}
        </motion.span>
      ))}
    </div>
  );
}
