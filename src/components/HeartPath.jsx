import { motion } from "framer-motion";
import { isDateUnlocked } from "../lib/dateUtils";

export default function HeartPath({ days, today, onSelectDay }) {
  return (
    <div style={{ position: "relative", padding: "24px 16px", zIndex: 1 }}>
      {days.map((day, index) => {
        const unlocked = isDateUnlocked(day.date, today);
        const isFinale = day.type === "finale";
        const xOffset = Math.sin(index * 0.9) * 40;

        return (
          <div
            key={day.date}
            style={{
              display: "flex",
              justifyContent: "center",
              transform: `translateX(${xOffset}px)`,
              marginBottom: "18px",
            }}
          >
            <motion.button
              type="button"
              aria-label={day.title}
              disabled={!unlocked}
              onClick={() => unlocked && onSelectDay(day.date)}
              animate={unlocked ? { scale: [1, 1.08, 1] } : {}}
              transition={{ duration: 2, repeat: unlocked ? Infinity : 0 }}
              style={{
                width: isFinale ? 48 : 34,
                height: isFinale ? 48 : 34,
                borderRadius: "50%",
                border: "none",
                background: unlocked
                  ? isFinale
                    ? "var(--color-goblin-amber)"
                    : "var(--color-scarf-red)"
                  : "rgba(255,255,255,0.15)",
                color: "var(--color-text-light)",
                cursor: unlocked ? "pointer" : "not-allowed",
              }}
            >
              {isFinale ? "❤" : ""}
            </motion.button>
          </div>
        );
      })}
    </div>
  );
}
