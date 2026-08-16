import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useCollectedMembers } from "../../hooks/useCollectedMembers";

function pickRandomLocked(members, isUnlocked) {
  const locked = members.filter((member) => !isUnlocked(member.id));
  if (locked.length === 0) return null;
  return locked[Math.floor(Math.random() * locked.length)];
}

export default function PhotocardPullCard({ content }) {
  const { isUnlocked, unlock } = useCollectedMembers();
  const [justPulledId, setJustPulledId] = useState(null);

  const allCollected = content.members.every((member) => isUnlocked(member.id));

  const handlePull = () => {
    const member = pickRandomLocked(content.members, isUnlocked);
    if (!member) return;
    unlock(member.id);
    setJustPulledId(member.id);
    confetti({ particleCount: 100, spread: 80, colors: ["#a970d8", "#f2b25c", "#f0e0ff"] });
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "center", padding: "12px 0 20px" }}>
        <motion.button
          type="button"
          onClick={handlePull}
          disabled={allCollected}
          whileHover={allCollected ? {} : { scale: 1.04 }}
          whileTap={allCollected ? {} : { scale: 0.96 }}
          animate={
            allCollected
              ? {}
              : {
                  boxShadow: [
                    "0 0 0px rgba(169,112,216,0.4)",
                    "0 0 22px rgba(169,112,216,0.7)",
                    "0 0 0px rgba(169,112,216,0.4)",
                  ],
                }
          }
          transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
          style={{
            padding: "14px 28px",
            borderRadius: "999px",
            border: "1px solid var(--color-bts-purple)",
            background: allCollected
              ? "rgba(169, 112, 216, 0.25)"
              : "linear-gradient(135deg, var(--color-bts-purple-dark), var(--color-bts-purple))",
            color: "#ffffff",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "16px",
            cursor: allCollected ? "default" : "pointer",
            opacity: allCollected ? 0.7 : 1,
          }}
        >
          {allCollected ? "you've collected them all ✨" : "✨ pull a card"}
        </motion.button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px" }}>
        {content.members.map((member) => {
          const unlocked = isUnlocked(member.id);
          return (
            <motion.div
              key={member.id}
              initial={false}
              animate={
                justPulledId === member.id ? { rotateY: [90, 0], scale: [0.8, 1] } : { rotateY: 0, scale: 1 }
              }
              transition={{ duration: 0.5, ease: "easeOut" }}
              style={{
                border: `1px solid ${unlocked ? "var(--color-bts-purple)" : "rgba(169, 112, 216, 0.3)"}`,
                borderRadius: "12px",
                padding: "8px",
                textAlign: "center",
                background: unlocked
                  ? "linear-gradient(160deg, rgba(169,112,216,0.12), rgba(20,10,30,0.4))"
                  : "rgba(255, 255, 255, 0.03)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  aspectRatio: "3 / 4",
                  borderRadius: "8px",
                  overflow: "hidden",
                  background: "#2a1d38",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {unlocked ? (
                  <img
                    src={member.photoUrl}
                    alt={member.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/photos/placeholder.svg";
                    }}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                ) : (
                  <span aria-hidden="true" style={{ fontSize: "28px", color: "rgba(169, 112, 216, 0.5)" }}>
                    ?
                  </span>
                )}
              </div>
              <p
                style={{
                  margin: "8px 0 0",
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  color: unlocked ? "var(--color-goblin-amber)" : "var(--color-text-muted)",
                }}
              >
                {unlocked ? member.name : "???"}
              </p>
              {unlocked && (
                <p style={{ margin: "2px 0 0", fontSize: "12px", color: "var(--color-text-muted)" }}>
                  {member.caption}
                </p>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
