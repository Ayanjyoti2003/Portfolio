const entries = [
  {
    date: "DEC 2026",
    kind: "COMPETITION · AI ENGINEERING",
    categoryType: "milestone",
    title: "India AI Open 2026",
    organisation: "AccioJob",
    role: "Round 2 · Project development",
    points: [
      "Cleared the first-round assessment and qualified for Round 2.",
      "Built Krikbuzz Live for the Round 2 problem statement and completed the AI walkthrough evaluation.",
    ],
    tags: ["Krikbuzz Live", "AI Engineering", "Full-stack Development"],
  },
  {
    date: "SEP 2026",
    kind: "HACKATHON · AGENTIC AI",
    categoryType: "milestone",
    title: "Agents for Humans",
    organisation: "Devpost Hackathon",
    role: "Team Lead · Two-person team",
    points: [
      "Led a two-person team to build FormWise, an AI-powered paperwork assistant.",
      "Contributed across the agentic workflow, document intelligence pipeline, and application implementation.",
    ],
    tags: ["FormWise", "Strands Agents SDK", "Document Intelligence"],
  },
  {
    date: "AUG 2025",
    kind: "NATIONAL HACKATHON · COMPUTER VISION",
    categoryType: "milestone",
    title: "IBM National Hackathon 2025",
    organisation: "S-VYASA University · Bengaluru",
    role: "Team Lead · Four-person team",
    points: [
      "Represented The Assam Kaziranga University and led a four-member team to the finalist round.",
      "Built an AI-powered contactless office access system combining face recognition, employee identification, and attendance logging.",
    ],
    tags: ["Finalist", "Computer Vision", "FastAPI", "React"],
  },
  {
    date: "JUL – AUG 2025",
    kind: "PROFESSIONAL EXPERIENCE",
    categoryType: "work",
    title: "Full Stack Web Development Intern",
    organisation: "Future Interns",
    role: "Intern",
    points: [
      "Built and deployed three full-stack web applications covering frontend interfaces, backend APIs, authentication, and database integration.",
      "Delivered a personal portfolio website, MiniShop, and a rebranding of the JioSaavn webpage.",
    ],
    tags: ["React", "Next.js", "Node.js", "MongoDB"],
  },
  {
    date: "2023",
    kind: "HACKATHON · PRODUCT DESIGN",
    categoryType: "milestone",
    title: "Smart India Hackathon",
    organisation: "University-level proposal",
    role: "Core concept & UI/UX design",
    points: [
      "Proposed the core concept for an Alumni–Student Interaction and Management Platform, defining its product vision and features.",
      "Played a major role in UI/UX design using Figma and collaborated on the proposal and presentation submitted through the university.",
    ],
    tags: ["Product Concept", "Figma", "UI/UX Design"],
  },
] as const;

export default function Experience() {
  return (
    <section id="experience" className="section container experience-section">
      <div className="work-heading">
        <div>
          <p className="section-kicker">Experience · milestones · recognition</p>
          <h2 className="section-title">Experience</h2>
        </div>
      </div>

      <div className="experience-list">
        {entries.map((entry) => (
          <article
            className={`experience-card ${entry.categoryType === "work" ? "experience-card-work" : "experience-card-milestone"}`}
            key={entry.title}
          >
            <div className="experience-entry-topline">
              <span className="experience-entry-kind">{entry.kind}</span>
              <time className="experience-entry-date">{entry.date}</time>
            </div>
            <div className="experience-entry-heading">
              <div>
                <h3>{entry.title}</h3>
                <p className="experience-entry-organisation">{entry.organisation}</p>
              </div>
              <span className="experience-entry-role">{entry.role}</span>
            </div>
            <ul className="experience-points">
              {entry.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <div className="project-tags">{entry.tags.map((tag) => <span className="skill-badge" key={tag}>{tag}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
