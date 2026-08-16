import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function PhotocardPullCard({ content }) {
  const [pulled, setPulled] = useState(false);

  const handlePull = () => {
    setPulled(true);
    confetti({ particleCount: 80, spread: 70, colors: ["#a970d8", "#f2b25c"] });
  };

  if (!pulled) {
    return (
      <button type="button" onClick={handlePull}>
        pull cards
      </button>
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
      {content.members.map((member, index) => (
        <motion.div
          key={member.id}
          initial={{ opacity: 0, rotateY: 90 }}
          animate={{ opacity: 1, rotateY: 0 }}
          transition={{ delay: index * 0.15, duration: 0.4 }}
          style={{
            border: "1px solid var(--color-bts-purple)",
            borderRadius: "10px",
            padding: "8px",
            textAlign: "center",
          }}
        >
          <img
            src={member.photoUrl}
            alt={member.name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "/photos/placeholder.svg";
            }}
            style={{ width: "100%", borderRadius: "6px" }}
          />
          <p style={{ margin: "6px 0 0", fontWeight: 500 }}>{member.name}</p>
          <p style={{ margin: "2px 0 0", fontSize: "12px" }}>{member.caption}</p>
        </motion.div>
      ))}
    </div>
  );
}
