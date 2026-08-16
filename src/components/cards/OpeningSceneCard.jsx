import { motion } from "framer-motion";

export default function OpeningSceneCard({ content }) {
  return (
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      style={{ fontSize: "18px", lineHeight: 1.6 }}
    >
      {content.message}
    </motion.p>
  );
}
