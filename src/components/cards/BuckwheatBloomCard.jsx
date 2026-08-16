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
