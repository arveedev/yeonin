export default function MemoryPhotoCard({ content }) {
  return (
    <figure style={{ margin: 0 }}>
      <img
        src={content.photoUrl}
        alt={content.caption}
        style={{ width: "100%", borderRadius: "12px", display: "block" }}
      />
      <figcaption style={{ marginTop: "8px", fontSize: "14px" }}>{content.caption}</figcaption>
    </figure>
  );
}
