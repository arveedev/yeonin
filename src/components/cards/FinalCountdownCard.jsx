import { useEffect, useState } from "react";

function getRemaining(target) {
  const diff = Math.max(0, new Date(target).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function TimeUnit({ value, label }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "var(--font-display)", fontSize: "26px", fontWeight: 700 }}>
        {String(value).padStart(2, "0")}
      </div>
      <div
        style={{
          fontSize: "10px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "var(--color-text-muted)",
        }}
      >
        {label}
      </div>
    </div>
  );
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
      <div
        data-testid="countdown-clock"
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "16px",
          marginTop: "14px",
        }}
      >
        <TimeUnit value={remaining.days} label="days" />
        <TimeUnit value={remaining.hours} label="hrs" />
        <TimeUnit value={remaining.minutes} label="min" />
        <TimeUnit value={remaining.seconds} label="sec" />
      </div>
    </div>
  );
}
