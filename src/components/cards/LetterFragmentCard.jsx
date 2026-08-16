export default function LetterFragmentCard({ content }) {
  return (
    <div
      style={{
        border: "1px solid var(--color-scarf-red)",
        borderRadius: "8px",
        padding: "18px",
      }}
    >
      <p
        style={{
          margin: 0,
          fontFamily: "var(--font-letter)",
          fontSize: "19px",
          lineHeight: 1.7,
        }}
      >
        {content.text}
      </p>
    </div>
  );
}
