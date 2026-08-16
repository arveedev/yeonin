import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useCollectedMembers } from "../../hooks/useCollectedMembers";
import { DAYS } from "../../data/days";

// Members who are the correct answer to a BTS game must be won there, never
// handed out by a random pull.
const RESERVED_MEMBER_IDS = new Set(
  DAYS.filter((day) => day.type === "bts-game").map((day) => day.content.correctMemberId)
);

function pickRandomLockedBatch(members, isUnlocked, count) {
  const eligible = members.filter((member) => !isUnlocked(member.id) && !RESERVED_MEMBER_IDS.has(member.id));
  const shuffled = [...eligible].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export default function PhotocardPullCard({ content }) {
  const { isUnlocked, unlock } = useCollectedMembers();
  const [justPulledIds, setJustPulledIds] = useState([]);
  const [hasPulled, setHasPulled] = useState(false);

  const eligible = content.members.filter(
    (member) => !isUnlocked(member.id) && !RESERVED_MEMBER_IDS.has(member.id)
  );
  const pullCount = Math.min(2, eligible.length);
  const showButton = !hasPulled && eligible.length > 0;

  const handlePull = () => {
    const picks = pickRandomLockedBatch(content.members, isUnlocked, 2);
    picks.forEach((member) => unlock(member.id));
    setJustPulledIds(picks.map((member) => member.id));
    setHasPulled(true);
    if (picks.length > 0) {
      confetti({ particleCount: 100, spread: 80, colors: ["#a970d8", "#f2b25c", "#f0e0ff"] });
    }
  };

  return (
    <div>
      {showButton && (
        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 2,
            display: "flex",
            justifyContent: "center",
            padding: "12px 0 20px",
            background: "rgba(20, 10, 30, 0.94)",
          }}
        >
          <motion.button
            type="button"
            onClick={handlePull}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            animate={{
              boxShadow: [
                "0 0 0px rgba(169,112,216,0.4)",
                "0 0 22px rgba(169,112,216,0.7)",
                "0 0 0px rgba(169,112,216,0.4)",
              ],
            }}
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
            {pullCount === 1 ? "✨ pull 1 card" : "✨ pull 2 cards"}
          </motion.button>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "12px" }}>
        {content.members.map((member) => {
          const unlocked = isUnlocked(member.id);
          return (
            <motion.div
              key={member.id}
              initial={false}
              animate={
                justPulledIds.includes(member.id) ? { rotateY: [90, 0], scale: [0.8, 1] } : { rotateY: 0, scale: 1 }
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
