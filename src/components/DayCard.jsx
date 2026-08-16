import { motion } from "framer-motion";
import OpeningSceneCard from "./cards/OpeningSceneCard";
import LetterFragmentCard from "./cards/LetterFragmentCard";
import MemoryPhotoCard from "./cards/MemoryPhotoCard";
import SeashoreMilestoneCard from "./cards/SeashoreMilestoneCard";
import FinalCountdownCard from "./cards/FinalCountdownCard";
import BuckwheatBloomCard from "./cards/BuckwheatBloomCard";
import QuizCard from "./cards/QuizCard";
import BtsGameCard from "./cards/BtsGameCard";
import PhotocardPullCard from "./cards/PhotocardPullCard";

const TYPE_COMPONENTS = {
  "opening-scene": OpeningSceneCard,
  "letter-fragment": LetterFragmentCard,
  "memory-photo": MemoryPhotoCard,
  "seashore-milestone": SeashoreMilestoneCard,
  "final-countdown": FinalCountdownCard,
  "buckwheat-bloom": BuckwheatBloomCard,
  quiz: QuizCard,
  "bts-game": BtsGameCard,
  "photocard-pull": PhotocardPullCard,
};

export default function DayCard({ day, onClose }) {
  const ContentComponent = TYPE_COMPONENTS[day.type];

  return (
    <motion.div
      onClick={(event) => event.stopPropagation()}
      initial={{ opacity: 0, rotate: -10, scale: 0.6, y: 60 }}
      animate={{ opacity: 1, rotate: 0, scale: 1, y: 0 }}
      exit={{
        opacity: 0,
        rotate: 20,
        scale: 0.05,
        y: 220,
        transition: { duration: 0.4, ease: "easeIn" },
      }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      style={{
        position: "relative",
        background: "rgba(20, 10, 30, 0.94)",
        borderRadius: "16px",
        padding: "28px 20px 20px",
        maxWidth: "360px",
        width: "100%",
        maxHeight: "85vh",
        overflowY: "auto",
      }}
    >
      <button
        type="button"
        aria-label="close"
        onClick={onClose}
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          width: "30px",
          height: "30px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "rgba(255, 255, 255, 0.1)",
          border: "none",
          borderRadius: "50%",
          color: "var(--color-text-light)",
          fontSize: "16px",
          lineHeight: 1,
          cursor: "pointer",
        }}
      >
        ×
      </button>

      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5 }}
        style={{ marginTop: 0, paddingRight: "36px" }}
      >
        {day.title}
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.32, duration: 0.6 }}
      >
        {ContentComponent ? <ContentComponent content={day.content} /> : null}
      </motion.div>
    </motion.div>
  );
}
