import { useState } from "react";

export default function QuizCard({ content }) {
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState("");

  const handleCheck = () => {
    if (selected === null) {
      setError("select an option first");
      return;
    }
    setError("");
    setChecked(true);
  };

  const handleSelect = (index) => {
    setSelected(index);
    setChecked(false);
    setError("");
  };

  return (
    <div>
      <p>{content.question}</p>
      <div role="radiogroup" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {content.options.map((option, index) => (
          <label key={option} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <input
              type="radio"
              name="quiz-option"
              aria-label={option}
              checked={selected === index}
              onChange={() => handleSelect(index)}
            />
            {option}
          </label>
        ))}
      </div>

      {error && <p style={{ color: "var(--color-scarf-red)", fontSize: "13px" }}>{error}</p>}

      <button type="button" onClick={handleCheck}>
        check
      </button>

      {checked && (
        <p>{selected === content.correctIndex ? "correct!" : "not quite — but it's still us."}</p>
      )}
    </div>
  );
}
