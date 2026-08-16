import { useState } from "react";
import { motion } from "framer-motion";
import { BTS_MEMBERS } from "../../data/btsMembers";

export default function BtsGameCard({ content }) {
  const [result, setResult] = useState(null);

  const handlePick = (memberId) => {
    setResult(memberId === content.correctMemberId ? "correct" : "wrong");
  };

  return (
    <div>
      <p>{content.clue}</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "8px" }}>
        {BTS_MEMBERS.map((member) => (
          <motion.button
            key={member.id}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => handlePick(member.id)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid var(--color-bts-purple)",
              background:
                result === "correct" && member.id === content.correctMemberId
                  ? "var(--color-bts-purple)"
                  : "transparent",
              color: "var(--color-text-light)",
            }}
          >
            {member.name}
          </motion.button>
        ))}
      </div>
      {result === "correct" && <p>correct!</p>}
      {result === "wrong" && <p>try again</p>}
    </div>
  );
}
