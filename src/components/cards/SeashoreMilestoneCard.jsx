import { motion } from "framer-motion";

function pseudoRandom(seed) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

const FOREGROUND_FLOWERS = Array.from({ length: 26 }, (_, i) => {
  const left = pseudoRandom(i + 1) * 100;
  const height = 26 + pseudoRandom(i + 50) * 30;
  const scale = 0.8 + pseudoRandom(i + 100) * 0.6;
  const tint = pseudoRandom(i + 200) > 0.6 ? "#e79bb0" : "#f6f2ea";
  return { id: i, left, height, scale, tint };
});

function Wave({ color, duration, opacity, bottom }) {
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

function ForegroundFlowerField() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "45%" }}>
      {FOREGROUND_FLOWERS.map((f) => (
        <div
          key={f.id}
          style={{
            position: "absolute",
            left: `${f.left}%`,
            bottom: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", gap: "2px" }}>
            <span
              style={{
                width: `${5 * f.scale}px`,
                height: `${5 * f.scale}px`,
                borderRadius: "50%",
                background: f.tint,
              }}
            />
            <span
              style={{
                width: `${6 * f.scale}px`,
                height: `${6 * f.scale}px`,
                borderRadius: "50%",
                background: f.tint,
                marginTop: "-2px",
              }}
            />
            <span
              style={{
                width: `${5 * f.scale}px`,
                height: `${5 * f.scale}px`,
                borderRadius: "50%",
                background: f.tint,
              }}
            />
          </div>
          <div style={{ width: "2px", height: `${f.height}px`, background: "#4f7a3d" }} />
        </div>
      ))}
    </div>
  );
}

function Figure({ left, cloakColor, height }) {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        left: `${left}%`,
        bottom: "28%",
        transform: "translateX(-50%)",
      }}
    >
      <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#f0d9c0", margin: "0 auto" }} />
      <div
        style={{
          width: "12px",
          height: `${height}px`,
          background: cloakColor,
          borderRadius: "4px",
          margin: "2px auto 0",
        }}
      />
    </div>
  );
}

function SimpleSeashore({ message }) {
  return (
    <div
      style={{
        background: "radial-gradient(circle at 50% 30%, #4a2a6a, #1c0f30 70%)",
        borderRadius: "12px",
        padding: "24px 16px",
        minHeight: "160px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4 }}>
        {message}
      </motion.p>
    </div>
  );
}

function FullBloomSeashore({ message }) {
  return (
    <div
      style={{
        position: "relative",
        minHeight: "320px",
        borderRadius: "12px",
        overflow: "hidden",
        background: "linear-gradient(180deg, #cfe4e6 0%, #a9c9d1 35%, #5f8f9c 55%, #2f5c6b 70%)",
      }}
    >
      <Wave color="#3e7686" duration={9} opacity={0.55} bottom="30%" />
      <Wave color="#2c5768" duration={13} opacity={0.75} bottom="26%" />

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "50%",
          bottom: "22%",
          width: "90px",
          height: "10%",
          transform: "translateX(-50%)",
          background: "linear-gradient(180deg, #7a7268, #5a544c)",
          clipPath: "polygon(20% 0, 80% 0, 100% 100%, 0% 100%)",
        }}
      />

      <Figure left={44} cloakColor="#b6342c" height={34} />
      <Figure left={56} cloakColor="#3a3a3a" height={36} />

      <ForegroundFlowerField />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          padding: "14px 18px",
          textAlign: "center",
          background: "linear-gradient(180deg, rgba(8,4,12,0.6) 0%, rgba(8,4,12,0) 100%)",
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
          style={{ margin: 0, color: "#ffffff", fontWeight: 600, textShadow: "0 2px 8px rgba(0, 0, 0, 0.7)" }}
        >
          {message}
        </motion.p>
      </div>
    </div>
  );
}

export default function SeashoreMilestoneCard({ content }) {
  return content.fullBloomScene ? (
    <FullBloomSeashore message={content.message} />
  ) : (
    <SimpleSeashore message={content.message} />
  );
}
