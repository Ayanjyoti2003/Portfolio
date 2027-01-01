const certifications = [
  { name: "Generative AI for Software Developers", issuer: "Coursera" },
  { name: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild · 2026" },
  { name: "MongoDB Basics for Students", issuer: "MongoDB · 2025" },
  { name: "From Relational Model (SQL) to MongoDB Document Model", issuer: "MongoDB · 2025" },
  { name: "Angular & JavaScript Development", issuer: "Infosys Springboard" },
];

export default function About() {
  return (
    <section id="about" className="section container">
      <p className="section-kicker">A little about me</p>
      <h2 className="section-title about-title">About</h2>

      <div className="about-copy">
        <p>
          Hello, I&apos;m Ayan — a Full Stack Developer and AI Engineer from Assam, India. I enjoy turning complex ideas into useful digital products, from intelligent document workflows and computer vision systems to real-time web and mobile applications.
        </p>
        <p>
          I graduated with a Bachelor of Technology in Computer Science from The Assam Kaziranga University in June 2026. My work spans frontend and backend engineering, AI-powered application development, and building systems that are practical, reliable, and thoughtfully designed.
        </p>
      </div>

      <div className="grid-cols-2">
        <div className="glass-card about-card">
          <p className="section-kicker about-card-kicker">Academic background</p>
          <h3 className="about-degree">Bachelor of Technology</h3>
          <p className="about-sub">Computer Science</p>
          <p className="about-sub">The Assam Kaziranga University · Jorhat, Assam</p>
          <div className="about-degree-meta">
            <span>2022 – 2026</span>
            <span className="about-cgpa">CGPA: 8.01/10</span>
          </div>
        </div>

        <div className="glass-card about-card">
          <p className="section-kicker about-card-kicker">Certifications</p>
          <ul className="cert-list">
            {certifications.map((cert) => (
              <li key={cert.name} className="cert-item">
                <span className="cert-name">{cert.name}</span>
                <span className="cert-issuer">{cert.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
