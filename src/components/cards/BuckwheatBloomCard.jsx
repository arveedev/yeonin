import { useState } from "react";
import { motion } from "framer-motion";

function pseudoRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function buildFlowers(count, seedOffset) {
  return Array.from({ length: count }, (_, i) => {
    const seed = i + seedOffset;
    const leftPercent = pseudoRandom(seed + 1) * 100;
    const stemHeight = 20 + pseudoRandom(seed + 50) * 28;
    const scale = 0.7 + pseudoRandom(seed + 100) * 0.5;
    const blossomTint = pseudoRandom(seed + 200) > 0.62 ? "#e79bb0" : "#f6f2ea";
    // Blooms right to left: rightmost flowers (high leftPercent) get almost
    // no delay, leftmost get the longest, so the field fills in from the
    // right edge until it covers the whole width.
    const delay = ((100 - leftPercent) / 100) * 1.8;
    return { id: seed, leftPercent, stemHeight, scale, blossomTint, delay };
  });
}

const BACK_FLOWERS = buildFlowers(42, 1000); // distant, small, blurred — the bulk of the field
const FRONT_FLOWERS = buildFlowers(16, 2000); // near, larger, sharp — in front

function FlowerCluster({ leftPercent, stemHeight, scale, blossomTint, delay, blurred }) {
  const blossomSize = 6 * scale;
  return (
    <motion.div
      initial={{ opacity: 0, scaleY: 0.4, y: 8 }}
      animate={{ opacity: blurred ? 0.6 : 1, scaleY: 1, y: 0 }}
      transition={{ delay, duration: 0.6, ease: "easeOut" }}
      style={{
        position: "absolute",
        left: `${leftPercent}%`,
        bottom: 0,
        transformOrigin: "bottom center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        filter: blurred ? "blur(1.5px)" : "none",
      }}
    >
      <div style={{ display: "flex", gap: "2px" }}>
        <span
          style={{
            width: `${blossomSize * 0.8}px`,
            height: `${blossomSize * 0.8}px`,
            borderRadius: "50%",
            background: blossomTint,
          }}
        />
        <span
          style={{
            width: `${blossomSize}px`,
            height: `${blossomSize}px`,
            borderRadius: "50%",
            background: blossomTint,
            marginTop: "-2px",
          }}
        />
        <span
          style={{
            width: `${blossomSize * 0.8}px`,
            height: `${blossomSize * 0.8}px`,
            borderRadius: "50%",
            background: blossomTint,
          }}
        />
      </div>
      <div
        style={{
          width: "2px",
          height: `${stemHeight}px`,
          background: "#5a8a45",
        }}
      />
    </motion.div>
  );
}

export default function BuckwheatBloomCard({ content }) {
  const [bloomed, setBloomed] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        minHeight: "260px",
        borderRadius: "12px",
        overflow: "hidden",
        background: "linear-gradient(180deg, #2a1745 0%, #1c0f30 55%, #120a1c 100%)",
      }}
    >
      <button
        type="button"
        onClick={() => setBloomed(true)}
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          background: "transparent",
          border: "none",
          color: bloomed ? "transparent" : "var(--color-text-light)",
          pointerEvents: bloomed ? "none" : "auto",
          cursor: "pointer",
        }}
      >
        {!bloomed && "tap to bloom"}
      </button>

      {bloomed && (
        <>
          <div
            aria-hidden="true"
            style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "62%" }}
          >
            {BACK_FLOWERS.map((f) => (
              <FlowerCluster key={f.id} {...f} blurred />
            ))}
            {FRONT_FLOWERS.map((f) => (
              <FlowerCluster key={f.id} {...f} />
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.3, duration: 1 }}
            style={{
              position: "relative",
              zIndex: 1,
              textAlign: "center",
              padding: "18px 16px 0",
              margin: 0,
            }}
          >
            {content.quote}
          </motion.p>
        </>
      )}
    </div>
  );
}
