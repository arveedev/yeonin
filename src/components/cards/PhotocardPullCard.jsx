import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function PhotocardPullCard({ content }) {
  const [pulled, setPulled] = useState(false);

  const handlePull = () => {
    setPulled(true);
    confetti({ particleCount: 100, spread: 80, colors: ["#a970d8", "#f2b25c", "#f0e0ff"] });
  };

  if (!pulled) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: "24px 0" }}>
        <motion.button
          type="button"
          onClick={handlePull}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          animate={{ boxShadow: ["0 0 0px rgba(169,112,216,0.4)", "0 0 22px rgba(169,112,216,0.7)", "0 0 0px rgba(169,112,216,0.4)"] }}
          transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
          style={{
            padding: "14px 28px",
            borderRadius: "999px",
            border: "1px solid var(--color-bts-purple)",
            background: "linear-gradient(135deg, var(--color-bts-purple-dark), var(--color-bts-purple))",
            color: "#ffffff",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          ✨ pull cards
        </motion.button>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px" }}>
      {content.members.map((member, index) => (
        <motion.div
          key={member.id}
          initial={{ opacity: 0, rotateY: 100, scale: 0.7 }}
          animate={{ opacity: 1, rotateY: 0, scale: 1 }}
          transition={{ delay: index * 0.15, duration: 0.5, ease: "easeOut" }}
          style={{
            border: "1px solid var(--color-bts-purple)",
            borderRadius: "12px",
            padding: "8px",
            textAlign: "center",
            background: "linear-gradient(160deg, rgba(169,112,216,0.12), rgba(20,10,30,0.4))",
          }}
        >
          <div
            style={{
              width: "100%",
              aspectRatio: "3 / 4",
              borderRadius: "8px",
              overflow: "hidden",
              background: "#2a1d38",
            }}
          >
            <img
              src={member.photoUrl}
              alt={member.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/photos/placeholder.svg";
              }}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
          <p
            style={{
              margin: "8px 0 0",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              color: "var(--color-goblin-amber)",
            }}
          >
            {member.name}
          </p>
          <p style={{ margin: "2px 0 0", fontSize: "12px", color: "var(--color-text-muted)" }}>
            {member.caption}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
