import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { useCollectedMembers } from "../../hooks/useCollectedMembers";
import { DAYS } from "../../data/days";

// Members who are the correct answer to a BTS game must be won there, never
// handed out by a random pull.
const RESERVED_MEMBER_IDS = new Set(
  DAYS.filter((day) => day.type === "bts-game").map((day) => day.content.correctMemberId)
);

const PULL_ANIMATION_MS = 900;

function pickRandomLockedBatch(members, isUnlocked, count) {
  const eligible = members.filter((member) => !isUnlocked(member.id) && !RESERVED_MEMBER_IDS.has(member.id));
  const shuffled = [...eligible].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

const MAX_PULLS_PER_VISIT = 2;

export default function PhotocardPullCard({ content }) {
  const { isUnlocked, unlock } = useCollectedMembers();
  const [justPulledIds, setJustPulledIds] = useState([]);
  const [pullsUsed, setPullsUsed] = useState(0);
  const [pulling, setPulling] = useState(false);
  const [zoomedId, setZoomedId] = useState(null);

  const eligible = content.members.filter(
    (member) => !isUnlocked(member.id) && !RESERVED_MEMBER_IDS.has(member.id)
  );
  const canPullMore = pullsUsed < MAX_PULLS_PER_VISIT && eligible.length > 0;
  const showPullModal = pulling || canPullMore;
  const zoomedMember = content.members.find((member) => member.id === zoomedId);

  const handlePull = () => {
    const picks = pickRandomLockedBatch(content.members, isUnlocked, 1);
    if (picks.length === 0) {
      setPullsUsed(MAX_PULLS_PER_VISIT);
      return;
    }
    setPulling(true);
    picks.forEach((member) => unlock(member.id));
    setJustPulledIds(picks.map((member) => member.id));
    confetti({ particleCount: 100, spread: 80, colors: ["#a970d8", "#f2b25c", "#f0e0ff"] });
    setTimeout(() => {
      setPulling(false);
      setPullsUsed((n) => n + 1);
    }, PULL_ANIMATION_MS);
  };

  return (
    <div style={{ position: "relative" }}>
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
              onClick={unlocked ? () => setZoomedId(member.id) : undefined}
              whileTap={unlocked ? { scale: 0.96 } : {}}
              style={{
                border: `1px solid ${unlocked ? "var(--color-bts-purple)" : "rgba(169, 112, 216, 0.3)"}`,
                borderRadius: "12px",
                padding: "8px",
                textAlign: "center",
                cursor: unlocked ? "pointer" : "default",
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

      <AnimatePresence>
        {showPullModal && (
          <motion.div
            key="pull-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(10, 5, 15, 0.85)",
              borderRadius: "12px",
            }}
          >
            <motion.button
              type="button"
              onClick={handlePull}
              disabled={pulling}
              whileHover={pulling ? {} : { scale: 1.04 }}
              whileTap={pulling ? {} : { scale: 0.96 }}
              animate={
                pulling
                  ? { scale: [1, 1.15, 1], rotate: [0, 6, -6, 0] }
                  : {
                      boxShadow: [
                        "0 0 0px rgba(169,112,216,0.4)",
                        "0 0 22px rgba(169,112,216,0.7)",
                        "0 0 0px rgba(169,112,216,0.4)",
                      ],
                    }
              }
              transition={
                pulling
                  ? { duration: 0.6, repeat: Infinity }
                  : { boxShadow: { duration: 2, repeat: Infinity } }
              }
              style={{
                padding: "14px 28px",
                borderRadius: "999px",
                border: "1px solid var(--color-bts-purple)",
                background: "linear-gradient(135deg, var(--color-bts-purple-dark), var(--color-bts-purple))",
                color: "#ffffff",
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "16px",
                cursor: pulling ? "default" : "pointer",
              }}
            >
              {pulling ? "✨ revealing..." : pullsUsed === 0 ? "✨ pull a card" : "✨ pull one more card!"}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {zoomedMember && (
          <motion.div
            key="zoom-overlay"
            data-testid="zoom-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setZoomedId(null)}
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
              key={zoomedMember.id}
              src={zoomedMember.photoUrl}
              alt={zoomedMember.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/photos/placeholder.svg";
              }}
              initial={{ scale: 0.6, opacity: 0, rotate: -6 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.6, opacity: 0, rotate: 6 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              onClick={(event) => event.stopPropagation()}
              style={{
                maxWidth: "88vw",
                maxHeight: "78vh",
                borderRadius: "12px",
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
