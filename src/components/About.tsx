export default function About() {
  return (
    <section id="about" className="section container">
      <p className="section-kicker">A little about me</p>
      <h2 className="section-title" style={{ marginBottom: "2rem" }}>Engineering with curiosity and intent.</h2>

      <div style={{ marginBottom: "3rem", color: "var(--text-secondary)", fontSize: "1.05rem", lineHeight: "1.85", maxWidth: "820px" }}>
        <p style={{ marginBottom: "1rem" }}>
          Hello, I'm Ayan — a Full Stack Developer and AI Engineer from Assam, India. I enjoy turning complex ideas into useful digital products, from intelligent document workflows and computer vision systems to real-time web and mobile applications.
        </p>
        <p>
          I hold a Bachelor of Technology in Computer Science from The Assam Kaziranga University, graduating in June 2026. My work spans frontend and backend engineering, AI-powered application development, and building systems that are practical, reliable, and thoughtfully designed.
        </p>
      </div>

      <div className="grid-cols-2">
        <div className="glass-card">
          <p className="section-kicker" style={{ marginBottom: "1.25rem" }}>Academic background</p>
          <h3 style={{ fontSize: "1.35rem", marginBottom: ".55rem", color: "var(--text-primary)" }}>Bachelor of Technology</h3>
          <p style={{ color: "var(--text-secondary)", marginBottom: ".25rem" }}>Computer Science</p>
          <p style={{ color: "var(--text-secondary)", marginBottom: "1.25rem" }}>The Assam Kaziranga University · Jorhat, Assam</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: ".5rem", color: "var(--text-muted)", fontSize: ".85rem" }}>
            <span>2022 – June 2026</span>
            <span style={{ color: "var(--accent-secondary)", fontWeight: 600 }}>CGPA: 8.01/10</span>
          </div>
        </div>

        <div className="glass-card">
          <p className="section-kicker" style={{ marginBottom: "1.25rem" }}>Certifications</p>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "1rem" }}>
            <li style={{ color: "var(--text-secondary)" }}>Generative AI for Software Developers — Coursera</li>
            <li style={{ color: "var(--text-secondary)" }}>Artificial Intelligence Fundamentals — IBM SkillsBuild (2026)</li>
            <li style={{ color: "var(--text-secondary)" }}>MongoDB Basics for Students — MongoDB (2025)</li>
            <li style={{ color: "var(--text-secondary)" }}>From Relational Model (SQL) to MongoDB Document Model (2025)</li>
            <li style={{ color: "var(--text-secondary)" }}>Angular & JavaScript Development — Infosys Springboard</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
