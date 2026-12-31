const entries = [
  {
    date: "DEC 2026",
    kind: "COMPETITION · AI ENGINEERING",
    title: "India AI Open 2026",
    organisation: "AccioJob",
    role: "Round 2 · Project development",
    description: "Cleared the first-round assessment and qualified for Round 2. Developed Krikbuzz Live in response to the Round 2 problem statement and completed the AI walkthrough as part of the competition process.",
    tags: ["Krikbuzz Live", "AI Engineering", "Full-stack Development"],
  },
  {
    date: "OCT 2026",
    kind: "HACKATHON · AGENTIC AI",
    title: "Agents for Humans",
    organisation: "Devpost Hackathon",
    role: "Team Lead · Two-person team",
    description: "Worked in a two-person team to build FormWise, an AI-powered paperwork assistant. Held the team-lead role while contributing to the agentic workflow, document intelligence pipeline and application implementation.",
    tags: ["FormWise", "Strands Agents SDK", "Document Intelligence"],
  },
  {
    date: "AUG 2025",
    kind: "NATIONAL HACKATHON · COMPUTER VISION",
    title: "IBM National Hackathon 2025",
    organisation: "S-VYASA University · Bengaluru",
    role: "Team Lead · Four-person team",
    description: "Represented The Assam Kaziranga University and led a four-member team in developing an AI-powered contactless office access system, combining face recognition, employee identification and attendance logging.",
    tags: ["Finalist", "Computer Vision", "FastAPI", "React"],
  },
  {
    date: "JUL – AUG 2025",
    kind: "PROFESSIONAL EXPERIENCE",
    title: "Full Stack Web Development Intern",
    organisation: "Future Interns",
    role: "Intern",
    description: "Built and deployed three full-stack applications, working across frontend interfaces, backend APIs, authentication and database integration. Projects included a portfolio website, MiniShop and a Gym Tracker application.",
    tags: ["React", "Next.js", "Node.js", "MongoDB"],
  },
  {
    date: "2023",
    kind: "HACKATHON · PRODUCT DESIGN",
    title: "Smart India Hackathon",
    organisation: "University-level proposal",
    role: "Core concept & UI/UX design",
    description: "Proposed the core concept for an Alumni–Student Interaction and Management Platform, shaping its product vision and feature requirements. Played a major role in UI/UX design using Figma and collaborated with the team to prepare the proposal and presentation for submission through the university.",
    tags: ["Product Concept", "Figma", "UI/UX Design"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section container experience-section">
      <div className="work-heading">
        <div>
          <p className="section-kicker">Experience · milestones · recognition</p>
          <h2 className="section-title">Experience &amp; Achievements.</h2>
        </div>
        <p className="section-intro">A timeline of the teams, challenges and opportunities that have shaped how I build software.</p>
      </div>

      <div className="experience-timeline">
        {entries.map((entry, index) => (
          <article className="experience-entry" key={entry.title}>
            <div className="experience-entry-marker" aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span></div>
            <div className="experience-entry-content">
              <div className="experience-entry-topline"><span className="experience-entry-kind">{entry.kind}</span><time>{entry.date}</time></div>
              <div className="experience-entry-heading">
                <div><h3>{entry.title}</h3><p className="experience-entry-organisation">{entry.organisation}</p></div>
                <span className="experience-entry-role">{entry.role}</span>
              </div>
              <p className="experience-entry-description">{entry.description}</p>
              <div className="project-tags">{entry.tags.map((tag) => <span className="skill-badge" key={tag}>{tag}</span>)}</div>
            </div>
          </article>
        ))}
      </div>

      <style jsx global>{`
        .experience-timeline{position:relative;margin-top:2.5rem;border-top:1px solid var(--card-border)}
        .experience-entry{display:grid;grid-template-columns:4.5rem minmax(0,1fr);gap:1.25rem;padding:2rem 0;border-bottom:1px solid var(--card-border)}
        .experience-entry-marker{display:flex;justify-content:center;align-items:flex-start;padding-top:.2rem;color:var(--accent-secondary);font:.72rem var(--font-mono)}
        .experience-entry-content{min-width:0}
        .experience-entry-topline,.experience-entry-heading{display:flex;justify-content:space-between;align-items:flex-start;gap:1rem}
        .experience-entry-kind,.experience-entry-topline time{font:.67rem var(--font-mono);letter-spacing:.09em;color:var(--text-muted)}
        .experience-entry-topline time{white-space:nowrap}
        .experience-entry-heading{margin-top:1rem}
        .experience-entry-heading h3{font-size:clamp(1.35rem,2.5vw,1.8rem);letter-spacing:-.035em}
        .experience-entry-organisation{margin-top:.25rem;color:var(--accent-secondary);font-size:.9rem}
        .experience-entry-role{flex:none;padding:.4rem .65rem;border:1px solid var(--card-border);border-radius:999px;color:var(--text-secondary);font-size:.72rem}
        .experience-entry-description{max-width:760px;margin-top:1.1rem;color:var(--text-secondary);font-size:.94rem;line-height:1.75}
        .experience-entry .project-tags{margin-top:1.1rem}
        @media(max-width:700px){.experience-entry{grid-template-columns:2.25rem minmax(0,1fr);gap:.5rem;padding:1.5rem 0}.experience-entry-heading{flex-direction:column}.experience-entry-role{white-space:normal}.experience-entry-topline{flex-direction:column;gap:.45rem}}
      `}</style>
    </section>
  );
}
