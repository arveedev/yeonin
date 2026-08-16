import { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function QuizCard({ content }) {
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState("");

  const handleCheck = () => {
    if (selected === null) {
      setError("select an option first");
      return;
    }
    setError("");
    setChecked(true);
    if (selected === content.correctIndex) {
      confetti({ particleCount: 100, spread: 80, colors: ["#a970d8", "#f2b25c", "#f0e0ff"] });
    }
  };

  const handleSelect = (index) => {
    setSelected(index);
    setChecked(false);
    setError("");
  };

  return (
    <div>
      <p
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "17px",
          marginBottom: "14px",
        }}
      >
        {content.question}
      </p>
      <div role="radiogroup" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {content.options.map((option, index) => {
          const isSelected = selected === index;
          const showCorrect = checked && isSelected && index === content.correctIndex;
          const showWrong = checked && isSelected && index !== content.correctIndex;

          return (
            <motion.button
              key={option}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={option}
              onClick={() => handleSelect(index)}
              whileTap={{ scale: 0.97 }}
              animate={
                showWrong
                  ? { x: [0, -8, 8, -8, 8, 0] }
                  : showCorrect
                    ? { scale: [1, 1.06, 1] }
                    : { x: 0, scale: 1 }
              }
              transition={{ duration: 0.45 }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "10px",
                padding: "11px 14px",
                borderRadius: "10px",
                textAlign: "left",
                border: `1px solid ${
                  showCorrect
                    ? "var(--color-goblin-amber)"
                    : showWrong
                      ? "var(--color-scarf-red)"
                      : "var(--color-bts-purple)"
                }`,
                background: isSelected ? "rgba(169, 112, 216, 0.18)" : "rgba(255, 255, 255, 0.03)",
                color: "var(--color-text-light)",
                cursor: "pointer",
              }}
            >
              <span>{option}</span>
              {showCorrect && (
                <motion.span
                  aria-label="correct"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  style={{ color: "var(--color-goblin-amber)", fontWeight: 700, fontSize: "16px" }}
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
                  style={{ color: "var(--color-scarf-red)", fontWeight: 700, fontSize: "16px" }}
                >
                  ✕
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>

      {error && <p style={{ color: "var(--color-scarf-red)", fontSize: "13px" }}>{error}</p>}

      <motion.button
        type="button"
        onClick={handleCheck}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        style={{
          marginTop: "14px",
          padding: "10px 24px",
          borderRadius: "999px",
          border: "1px solid var(--color-bts-purple)",
          background: "linear-gradient(135deg, var(--color-bts-purple-dark), var(--color-bts-purple))",
          color: "#ffffff",
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: "14px",
          cursor: "pointer",
        }}
      >
        check
      </motion.button>
    </div>
  );
}
