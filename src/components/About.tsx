export default function About() {
  return (
    <section id="about" style={{ background: "rgba(17,34,64,0.3)" }}>
      <div className="container">
        <span className="section-label">// 01. à propos</span>
        <h2 className="section-title">Mon parcours</h2>

        <div style={{
          display: "grid", gridTemplateColumns: "1fr 380px", gap: "4rem", alignItems: "center",
        }} className="about-grid">
          <div>
            <p style={{ marginBottom: "1.2rem", fontSize: "1.05rem" }}>
              Je suis <strong style={{ color: "var(--text)" }}>Mekem Sonfouo Dilane</strong>,
              orienté vers l'<strong style={{ color: "var(--accent)" }}>administration réseau, systèmes et sécurité</strong>.
              J'aime mettre en place des environnements fiables, bien configurés et protégés.
            </p>
            <p style={{ marginBottom: "1.2rem", fontSize: "1.05rem" }}>
              J'ai développé mes compétences en administration de serveurs <strong style={{ color: "var(--accent)" }}>Linux</strong>
              et <strong style={{ color: "var(--accent)" }}>Windows Server</strong>, en sécurité réseau avec
              <strong style={{ color: "var(--accent)" }}> OPNsense</strong>, ainsi qu'en virtualisation avec VMware
              et en conteneurisation avec Docker.
            </p>
            <p style={{ fontSize: "1.05rem" }}>
              Pour automatiser les tâches et simplifier l'administration, j'utilise
              <strong style={{ color: "var(--accent)" }}> Bash, Python et PowerShell</strong>.
              Je poursuis aussi mes projets en sécurité et en développement backend, deux domaines qui complètent mon intérêt pour les systèmes et les réseaux.
            </p>

            <blockquote style={{
              borderLeft: "3px solid var(--accent)", paddingLeft: "1.2rem", marginTop: "2rem",
              color: "var(--text-muted)", fontStyle: "italic", fontSize: "1rem",
            }}>
              « Un système bien administré est un système compris, automatisé et sécurisé. »
            </blockquote>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "280px" }}>
              <div style={{
                position: "absolute", inset: "-4px", background: "linear-gradient(135deg, var(--accent), transparent)",
                borderRadius: "14px", zIndex: 0,
              }} />
              <img
                src="https://raw.githubusercontent.com/mekem688/Mon-porto-folio/main/me-profile.webp"
                alt="Mekem Sonfouo Dilane"
                style={{
                  width: "280px", height: "320px", objectFit: "cover", borderRadius: "12px",
                  position: "relative", zIndex: 1, filter: "grayscale(20%)",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; }
          .about-grid > div:last-child { order: -1; }
        }
      `}</style>
    </section>
  );
}
