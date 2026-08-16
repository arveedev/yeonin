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
