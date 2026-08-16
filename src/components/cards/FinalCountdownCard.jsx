import { useEffect, useState } from "react";

function getRemaining(target) {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { hours, minutes, seconds };
}

export default function FinalCountdownCard({ content }) {
  const [remaining, setRemaining] = useState(() => getRemaining(content.countdownTarget));

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(getRemaining(content.countdownTarget));
    }, 1000);
    return () => clearInterval(id);
  }, [content.countdownTarget]);

  return (
    <div>
      <p>{content.fragmentText}</p>
      <p data-testid="countdown-clock" style={{ fontSize: "20px", fontWeight: 500 }}>
        {String(remaining.hours).padStart(2, "0")}:{String(remaining.minutes).padStart(2, "0")}:
        {String(remaining.seconds).padStart(2, "0")}
      </p>
    </div>
  );
}
