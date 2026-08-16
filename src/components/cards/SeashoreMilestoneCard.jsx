import { motion } from "framer-motion";

export default function SeashoreMilestoneCard({ content }) {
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
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4 }}
      >
        {content.message}
      </motion.p>
    </div>
  );
}
