import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import "./styles/theme.css";
import ParticleField from "./components/ParticleField";
import HeartPath from "./components/HeartPath";
import DayCard from "./components/DayCard";
import Finale from "./components/Finale";
import { DAYS } from "./data/days";
import { getTodayDateString } from "./lib/dateUtils";
import { useProgress } from "./hooks/useProgress";

export default function App() {
  const today = getTodayDateString();
  const [selectedDate, setSelectedDate] = useState(null);
  const { markOpened, openedCount, isOpened } = useProgress();

  const selectedDay = DAYS.find((d) => d.date === selectedDate);
  const isFinale = selectedDay?.type === "finale";

  const handleSelectDay = (date) => {
    setSelectedDate(date);
    const day = DAYS.find((d) => d.date === date);
    if (day?.type !== "finale") {
      markOpened(date);
    }
  };

  return (
    <main>
      <ParticleField />

      {!selectedDay && (
        <>
          <p style={{ position: "relative", zIndex: 1, textAlign: "center", paddingTop: "12px" }}>
            {openedCount}/26 hearts collected
          </p>
          <HeartPath days={DAYS} today={today} onSelectDay={handleSelectDay} isOpened={isOpened} />
        </>
      )}

      <AnimatePresence>
        {selectedDay && !isFinale && (
          <DayCard key={selectedDay.date} day={selectedDay} onClose={() => setSelectedDate(null)} />
        )}
      </AnimatePresence>

      {selectedDay && isFinale && <Finale days={DAYS} />}
    </main>
  );
}
