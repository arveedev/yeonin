import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { BTS_MEMBERS } from "../../data/btsMembers";
import { useCollectedMembers } from "../../hooks/useCollectedMembers";

export default function BtsGameCard({ content }) {
  const [selectedId, setSelectedId] = useState(null);
  const [result, setResult] = useState(null);
  const { unlock } = useCollectedMembers();

  const choices = content.options
    ? content.options.map((id) => BTS_MEMBERS.find((member) => member.id === id)).filter(Boolean)
    : BTS_MEMBERS;
  const correctMember = BTS_MEMBERS.find((member) => member.id === content.correctMemberId);

  const handlePick = (memberId) => {
    setSelectedId(memberId);
    const isRight = memberId === content.correctMemberId;
    setResult(isRight ? "correct" : "wrong");
    if (isRight) {
      unlock(content.correctMemberId);
      confetti({ particleCount: 100, spread: 80, colors: ["#a970d8", "#f2b25c", "#f0e0ff"] });
    }
  };

  return (
    <div>
      <p>{content.clue}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
        {choices.map((member) => {
          const isSelected = selectedId === member.id;
          const showCorrect = isSelected && result === "correct";
          const showWrong = isSelected && result === "wrong";

          return (
            <motion.button
              key={member.id}
              type="button"
              onClick={() => handlePick(member.id)}
              whileTap={{ scale: 0.95 }}
              animate={
                showWrong
                  ? { x: [0, -8, 8, -8, 8, 0] }
                  : showCorrect
                    ? { scale: [1, 1.08, 1] }
                    : { x: 0, scale: 1 }
              }
              transition={{ duration: 0.45 }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "6px",
                padding: "10px",
                borderRadius: "8px",
                border: `1px solid ${
                  showCorrect
                    ? "var(--color-goblin-amber)"
                    : showWrong
                      ? "var(--color-scarf-red)"
                      : "var(--color-bts-purple)"
                }`,
                background: showCorrect ? "var(--color-bts-purple)" : "transparent",
                color: "var(--color-text-light)",
              }}
            >
              <span>{member.name}</span>
              {showCorrect && (
                <motion.span
                  aria-label="correct"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  style={{ color: "var(--color-goblin-amber)", fontWeight: 700 }}
                >
                  ✓
                </motion.span>
              )}
              {showWrong && (
                <motion.span
                  aria-label="incorrect"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  style={{ color: "var(--color-scarf-red)", fontWeight: 700 }}
                >
                  ✕
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {result === "correct" && correctMember && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
            style={{ marginTop: "16px", textAlign: "center" }}
          >
            <img
              src={`/photos/bts/${correctMember.id}.jpg`}
              alt={correctMember.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/photos/placeholder.svg";
              }}
              style={{
                width: "150px",
                height: "190px",
                objectFit: "cover",
                borderRadius: "10px",
                border: "2px solid var(--color-goblin-amber)",
              }}
            />
            <p
              style={{
                marginTop: "8px",
                fontFamily: "var(--font-display)",
                color: "var(--color-goblin-amber)",
                fontWeight: 700,
              }}
            >
              {correctMember.name}!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
