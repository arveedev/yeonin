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
        zIndex: 2,
        background: "rgba(20, 10, 30, 0.9)",
        borderRadius: "16px",
        padding: "20px",
        maxWidth: "360px",
        margin: "40px auto",
      }}
    >
      <button
        type="button"
        aria-label="close"
        onClick={onClose}
        style={{
          position: "absolute",
          top: "12px",
          right: "12px",
          background: "transparent",
          border: "none",
          color: "var(--color-text-light)",
          fontSize: "18px",
        }}
      >
        close
      </button>
      <h2 style={{ marginTop: 0 }}>{day.title}</h2>
      {ContentComponent ? <ContentComponent content={day.content} /> : null}
    </motion.div>
  );
}
