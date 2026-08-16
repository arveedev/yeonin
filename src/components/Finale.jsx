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
  const finaleDay = days.find((d) => d.type === "finale");
  const closingParagraphs = finaleDay?.content?.closingParagraphs ?? [];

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
      <motion.img
        src="/illustrations/couple-back-to-back.png"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: 24, y: 24 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 1.4, duration: 1.2 }}
        style={{
          position: "fixed",
          right: "4%",
          bottom: 0,
          width: "40vw",
          maxWidth: "170px",
          pointerEvents: "none",
          zIndex: 3,
        }}
      />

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

      {closingParagraphs.length > 0 && (
        <div
          data-testid="closing-message"
          style={{
            maxWidth: "320px",
            margin: "28px auto 0",
            fontFamily: "var(--font-display)",
          }}
        >
          {closingParagraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2 + index * 0.5, duration: 0.8 }}
              style={{ margin: "10px 0", lineHeight: 1.6 }}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      )}

      <div style={{ marginTop: "32px", textAlign: "left", maxWidth: "320px", marginInline: "auto" }}>
        <h3>26 days, together</h3>
        {days
          .filter((d) => d.type !== "finale")
          .map((d) => (
            <p key={d.date} style={{ fontSize: "13px", margin: "4px 0" }}>
              {d.date} — <span>{d.title}</span>
            </p>
          ))}
      </div>
    </div>
  );
}
