import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

function pseudoRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

// Clustered toward the right/bottom so the field reads as growing up behind
// the couple illustration, rather than spanning the full width evenly.
function buildFlowers(count, seedOffset) {
  return Array.from({ length: count }, (_, i) => {
    const seed = i + seedOffset;
    const leftPercent = 30 + pseudoRandom(seed + 1) * 70;
    const stemHeight = 12 + pseudoRandom(seed + 50) * 18;
    const scale = 0.6 + pseudoRandom(seed + 100) * 0.4;
    const tint = pseudoRandom(seed + 200) > 0.62 ? "#e79bb0" : "#f6f2ea";
    const delay = pseudoRandom(seed + 300) * 1.6;
    const sway = 3 + pseudoRandom(seed + 400) * 5;
    const swayDuration = 2.5 + pseudoRandom(seed + 500) * 2.5;
    return { id: seed, leftPercent, stemHeight, scale, tint, delay, sway, swayDuration };
  });
}

const BUCKWHEAT_BACK = buildFlowers(36, 5000);
const BUCKWHEAT_FRONT = buildFlowers(14, 6000);

function FlowerCluster({ leftPercent, stemHeight, scale, tint, delay, blurred, sway, swayDuration }) {
  const blossomSize = 6 * scale;
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scaleY: 0.4, y: 8, rotate: 0 }}
      animate={{
        opacity: blurred ? 0.6 : 1,
        scaleY: 1,
        y: 0,
        rotate: [0, sway, -sway, 0],
      }}
      transition={{
        opacity: { delay, duration: 0.6, ease: "easeOut" },
        scaleY: { delay, duration: 0.6, ease: "easeOut" },
        y: { delay, duration: 0.6, ease: "easeOut" },
        rotate: { delay: delay + 0.6, duration: swayDuration, repeat: Infinity, ease: "easeInOut" },
      }}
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
        <span style={{ width: `${blossomSize * 0.8}px`, height: `${blossomSize * 0.8}px`, borderRadius: "50%", background: tint }} />
        <span style={{ width: `${blossomSize}px`, height: `${blossomSize}px`, borderRadius: "50%", background: tint, marginTop: "-2px" }} />
        <span style={{ width: `${blossomSize * 0.8}px`, height: `${blossomSize * 0.8}px`, borderRadius: "50%", background: tint }} />
      </div>
      <div style={{ width: "2px", height: `${stemHeight}px`, background: "#4f7a3d" }} />
    </motion.div>
  );
}

function OceanWave({ color, duration, opacity, bottom, height, path, reverse }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 800 60"
      preserveAspectRatio="none"
      style={{ position: "absolute", left: 0, bottom, width: "200%", height, opacity }}
      animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      <path d={path} fill={color} />
    </motion.svg>
  );
}

const WAVE_PATH_A =
  "M0,30 C50,10 150,50 200,30 C250,10 350,50 400,30 C450,10 550,50 600,30 C650,10 750,50 800,30 L800,60 L0,60 Z";
const WAVE_PATH_B =
  "M0,20 C60,45 140,5 220,25 C300,45 380,5 460,25 C540,45 620,5 700,25 C740,35 780,15 800,20 L800,60 L0,60 Z";
const WAVE_PATH_C =
  "M0,35 C80,15 160,45 240,20 C320,0 400,40 480,25 C560,10 640,45 720,25 C760,15 780,30 800,25 L800,60 L0,60 Z";
const WAVE_PATH_D =
  "M0,15 C40,40 120,0 180,20 C260,45 320,5 400,25 C480,45 540,5 620,20 C700,40 760,10 800,15 L800,60 L0,60 Z";
const WAVE_PATH_E =
  "M0,40 C70,20 130,50 210,30 C290,10 350,45 430,28 C510,12 580,42 660,28 C730,16 770,32 800,30 L800,60 L0,60 Z";

// Five layers, alternating direction and each at a different speed/opacity,
// for real parallax depth instead of two waves moving in lockstep.
const WAVE_LAYERS = [
  { color: "#6fb2c0", duration: 5, opacity: 0.3, bottom: "38%", height: "22px", path: WAVE_PATH_D, reverse: false },
  { color: "#4a92a3", duration: 7, opacity: 0.42, bottom: "34%", height: "28px", path: WAVE_PATH_C, reverse: true },
  { color: "#3e7686", duration: 9, opacity: 0.55, bottom: "29%", height: "36px", path: WAVE_PATH_A, reverse: false },
  { color: "#336679", duration: 12, opacity: 0.68, bottom: "24%", height: "42px", path: WAVE_PATH_E, reverse: true },
  { color: "#2c5768", duration: 16, opacity: 0.85, bottom: "18%", height: "50px", path: WAVE_PATH_B, reverse: false },
];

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
  const [seaRevealed, setSeaRevealed] = useState(false);
  const [groupPhotoZoomed, setGroupPhotoZoomed] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    confetti({ particleCount: 150, spread: 100, colors: ["#a970d8", "#f2b25c", "#b6342c"] });
    const seaTimer = setTimeout(() => setSeaRevealed(true), 1600);
    return () => clearTimeout(seaTimer);
  }, []);

  // The door opens and the sea/buckwheat scene settles in first; the
  // heading and letter start appearing shortly after.
  const contentStartDelay = 2.4;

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

      {/* fixed bottom stage: the sea sits furthest back, the buckwheat field
          stays permanently visible in front of it at the very bottom, swaying. */}
      <div
        aria-hidden="true"
        style={{ position: "fixed", left: 0, right: 0, bottom: 0, height: "68vh", overflow: "visible", zIndex: 1 }}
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
        {seaRevealed &&
          WAVE_LAYERS.map((wave, index) => <OceanWave key={index} {...wave} />)}
        {BUCKWHEAT_BACK.map((f) => (
          <FlowerCluster key={f.id} {...f} blurred />
        ))}
        {BUCKWHEAT_FRONT.map((f) => (
          <FlowerCluster key={f.id} {...f} />
        ))}
      </div>

      <motion.img
        src="/illustrations/couple-back-to-back.png"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: 24, y: 24 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 2.8, duration: 1.2 }}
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
        aria-label="back to path"
        style={{
          position: "fixed",
          top: "14px",
          left: "14px",
          zIndex: 4,
          width: "36px",
          height: "36px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          border: "1px solid var(--color-bts-purple)",
          background: "rgba(20, 10, 30, 0.8)",
          color: "var(--color-text-light)",
          fontSize: "18px",
          lineHeight: 1,
          cursor: "pointer",
        }}
      >
        ‹
      </button>

      <div style={{ position: "relative", zIndex: 2, padding: "70px 20px 42vh" }}>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: contentStartDelay, duration: 1 }}
          style={{ textAlign: "center" }}
        >
          {finaleDay?.title ?? "happy birthday, Yeon-in"}
        </motion.h1>

        <motion.div
          initial={{ scaleY: 0.05, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ delay: contentStartDelay + 0.4, duration: 1, ease: "easeOut" }}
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
                transition={{ delay: contentStartDelay + 0.8 + index * 0.5, duration: 0.8 }}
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

          {closingParagraphs.length > 0 && (
            <div
              data-testid="closing-message"
              style={{ padding: "6px 22px 22px", textAlign: "left" }}
            >
              <div style={{ height: "1px", background: "rgba(182, 52, 44, 0.4)", margin: "0 0 16px" }} />
              {closingParagraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: contentStartDelay + 0.8 + fragments.length * 0.5 + 0.6 + index * 0.5,
                    duration: 0.8,
                  }}
                  style={{
                    fontFamily: "var(--font-letter)",
                    fontSize: "19px",
                    lineHeight: 1.7,
                    color: "#3a2b1a",
                    margin: "0 0 10px",
                  }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          )}

          <motion.img
            src="/illustrations/bts-group-birthday.jpg"
            alt="BTS group birthday photo"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/photos/placeholder.svg";
            }}
            onClick={() => setGroupPhotoZoomed(true)}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: contentStartDelay + 0.8 + fragments.length * 0.5 + closingParagraphs.length * 0.5 + 1.2,
              duration: 0.8,
            }}
            style={{
              display: "block",
              width: "100%",
              cursor: "pointer",
              borderTop: "1px solid rgba(182, 52, 44, 0.4)",
            }}
          />
        </motion.div>
      </div>

      <AnimatePresence>
        {groupPhotoZoomed && (
          <motion.div
            key="group-photo-zoom"
            data-testid="group-photo-zoom-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setGroupPhotoZoomed(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 60,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "28px",
              background: "rgba(5, 2, 8, 0.9)",
            }}
          >
            <motion.img
              src="/illustrations/bts-group-birthday.jpg"
              alt="BTS group birthday photo"
              initial={{ scale: 0.6, opacity: 0, rotate: -4 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.6, opacity: 0, rotate: 4 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              onClick={(event) => event.stopPropagation()}
              style={{
                maxWidth: "88vw",
                maxHeight: "80vh",
                borderRadius: "10px",
                border: "2px solid var(--color-goblin-amber)",
                objectFit: "contain",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
