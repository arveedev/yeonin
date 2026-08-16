import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

function pseudoRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function buildFlowers(count, seedOffset) {
  return Array.from({ length: count }, (_, i) => {
    const seed = i + seedOffset;
    const leftPercent = pseudoRandom(seed + 1) * 100;
    const stemHeight = 18 + pseudoRandom(seed + 50) * 26;
    const scale = 0.7 + pseudoRandom(seed + 100) * 0.5;
    const tint = pseudoRandom(seed + 200) > 0.62 ? "#e79bb0" : "#f6f2ea";
    const delay = pseudoRandom(seed + 300) * 1.6;
    return { id: seed, leftPercent, stemHeight, scale, tint, delay };
  });
}

const BUCKWHEAT_BACK = buildFlowers(36, 5000);
const BUCKWHEAT_FRONT = buildFlowers(14, 6000);

function FlowerCluster({ leftPercent, stemHeight, scale, tint, delay, blurred, flying }) {
  const blossomSize = 6 * scale;
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scaleY: 0.4, y: 8 }}
      animate={
        flying
          ? { opacity: 0, y: -260, scale: scale * 1.3, rotate: leftPercent > 50 ? 45 : -45 }
          : { opacity: blurred ? 0.6 : 1, scaleY: 1, y: 0 }
      }
      transition={
        flying
          ? { delay: delay * 0.15, duration: 1.4, ease: "easeOut" }
          : { delay, duration: 0.6, ease: "easeOut" }
      }
      style={{
        position: "absolute",
        left: `${leftPercent}%`,
        bottom: 0,
        transformOrigin: "bottom center",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        filter: blurred && !flying ? "blur(1.5px)" : "none",
      }}
    >
      <div style={{ display: "flex", gap: "2px" }}>
        <span style={{ width: `${blossomSize * 0.8}px`, height: `${blossomSize * 0.8}px`, borderRadius: "50%", background: tint }} />
        <span style={{ width: `${blossomSize}px`, height: `${blossomSize}px`, borderRadius: "50%", background: tint, marginTop: "-2px" }} />
        <span style={{ width: `${blossomSize * 0.8}px`, height: `${blossomSize * 0.8}px`, borderRadius: "50%", background: tint }} />
      </div>
      <div style={{ width: "2px", height: `${stemHeight}px`, background: "#4f7a3d" }} />
    </motion.div>
  );
}

function OceanWave({ color, duration, opacity, bottom }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 800 60"
      preserveAspectRatio="none"
      style={{ position: "absolute", left: 0, bottom, width: "200%", height: "40px", opacity }}
      animate={{ x: ["0%", "-50%"] }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      <path
        d="M0,30 C50,10 150,50 200,30 C250,10 350,50 400,30 C450,10 550,50 600,30 C650,10 750,50 800,30 L800,60 L0,60 Z"
        fill={color}
      />
    </motion.svg>
  );
}

function assembleFragments(days) {
  const fragments = days
    .filter((d) => d.type === "letter-fragment")
    .sort((a, b) => a.content.fragmentNumber - b.content.fragmentNumber)
    .map((d) => d.content.text);
  const finalCountdown = days.find((d) => d.type === "final-countdown");
  if (finalCountdown) fragments.push(finalCountdown.content.fragmentText);
  return fragments;
}

export default function Finale({ days, onBack }) {
  const [flowersFlying, setFlowersFlying] = useState(false);
  const [seaRevealed, setSeaRevealed] = useState(false);

  useEffect(() => {
    confetti({ particleCount: 150, spread: 100, colors: ["#a970d8", "#f2b25c", "#b6342c"] });
    const flyTimer = setTimeout(() => setFlowersFlying(true), 3200);
    const seaTimer = setTimeout(() => setSeaRevealed(true), 3500);
    return () => {
      clearTimeout(flyTimer);
      clearTimeout(seaTimer);
    };
  }, []);

  const fragments = assembleFragments(days);
  const finaleDay = days.find((d) => d.type === "finale");
  const closingParagraphs = finaleDay?.content?.closingParagraphs ?? [];

  return (
    <div style={{ position: "relative", zIndex: 2, minHeight: "100vh" }}>
      {/* opening doors */}
      <motion.div
        aria-hidden="true"
        initial={{ x: 0 }}
        animate={{ x: "-100%" }}
        transition={{ delay: 0.3, duration: 1, ease: "easeInOut" }}
        style={{
          position: "fixed",
          top: 0,
          bottom: 0,
          left: 0,
          width: "50%",
          background: "#0c0714",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />
      <motion.div
        aria-hidden="true"
        initial={{ x: 0 }}
        animate={{ x: "100%" }}
        transition={{ delay: 0.3, duration: 1, ease: "easeInOut" }}
        style={{
          position: "fixed",
          top: 0,
          bottom: 0,
          right: 0,
          width: "50%",
          background: "#0c0714",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />

      {/* fixed bottom stage: buckwheat field blooming, then flying up to reveal the sea */}
      <div
        aria-hidden="true"
        style={{ position: "fixed", left: 0, right: 0, bottom: 0, height: "38vh", overflow: "hidden", zIndex: 1 }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: seaRevealed ? 1 : 0 }}
          transition={{ duration: 1.4 }}
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, #cfe4e6 0%, #a9c9d1 35%, #5f8f9c 55%, #2f5c6b 70%)",
          }}
        />
        {seaRevealed && (
          <>
            <OceanWave color="#3e7686" duration={9} opacity={0.55} bottom="30%" />
            <OceanWave color="#2c5768" duration={13} opacity={0.75} bottom="26%" />
          </>
        )}
        {BUCKWHEAT_BACK.map((f) => (
          <FlowerCluster key={f.id} {...f} blurred flying={flowersFlying} />
        ))}
        {BUCKWHEAT_FRONT.map((f) => (
          <FlowerCluster key={f.id} {...f} flying={flowersFlying} />
        ))}
      </div>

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

      <button
        type="button"
        onClick={onBack}
        style={{
          position: "fixed",
          top: "14px",
          left: "14px",
          zIndex: 4,
          padding: "8px 16px",
          borderRadius: "999px",
          border: "1px solid var(--color-bts-purple)",
          background: "rgba(20, 10, 30, 0.8)",
          color: "var(--color-text-light)",
          fontSize: "13px",
          cursor: "pointer",
        }}
      >
        ‹ back to path
      </button>

      <div style={{ position: "relative", zIndex: 2, padding: "70px 20px 42vh" }}>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
          style={{ textAlign: "center" }}
        >
          happy birthday, Yeon-in
        </motion.h1>

        <motion.div
          initial={{ scaleY: 0.05, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ delay: 1.6, duration: 1, ease: "easeOut" }}
          style={{
            transformOrigin: "top center",
            maxWidth: "420px",
            margin: "24px auto 0",
            borderRadius: "6px",
            overflow: "hidden",
            boxShadow: "0 14px 34px rgba(0, 0, 0, 0.45)",
            background: "linear-gradient(180deg, #f8efdc, #ecdfbf)",
          }}
        >
          <div style={{ height: "12px", background: "var(--color-scarf-red)" }} />
          <div data-testid="assembled-letter" style={{ padding: "22px 22px 6px" }}>
            {fragments.map((text, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 + index * 0.5, duration: 0.8 }}
                style={{
                  fontFamily: "var(--font-letter)",
                  fontSize: "19px",
                  lineHeight: 1.7,
                  color: "#3a2b1a",
                  textAlign: "left",
                  margin: "0 0 18px",
                }}
              >
                {text}
              </motion.p>
            ))}
          </div>
        </motion.div>

        {closingParagraphs.length > 0 && (
          <div
            data-testid="closing-message"
            style={{
              maxWidth: "420px",
              margin: "28px auto 0",
              fontFamily: "var(--font-display)",
              textAlign: "left",
            }}
          >
            {closingParagraphs.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 + fragments.length * 0.5 + 0.6 + index * 0.5, duration: 0.8 }}
                style={{ margin: "10px 0", lineHeight: 1.6 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
