export default function NotFound() {
  return (
    <div className="site-container" style={{ textAlign: "center", padding: "8rem 0" }}>
      <h1 style={{ fontSize: "4rem", fontWeight: 800, marginBottom: "1rem" }}>
        404
      </h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: "2rem" }}>
        This project doesn't exist or has been removed.
      </p>
      <a href="/" className="detail-cta">
        ← Back to Portfolio
      </a>
    </div>
  );
}
