export default function LetterFragmentCard({ content }) {
  return (
    <div
      style={{
        border: "1px solid var(--color-scarf-red)",
        borderRadius: "8px",
        padding: "16px",
      }}
    >
      <p style={{ color: "var(--color-scarf-red)", fontSize: "12px", margin: 0 }}>
        letter fragment {content.fragmentNumber}
      </p>
      <p style={{ marginTop: "8px" }}>{content.text}</p>
    </div>
  );
}
