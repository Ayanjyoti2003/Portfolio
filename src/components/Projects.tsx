import Image from "next/image";
import Link from "next/link";

const featured = [
  {
    title: "Krikbuzz Live",
    type: "Real-time cricket · Web + mobile",
    description: "A live cricket experience with ball-by-ball updates, predictions, fan chat and an AI match assistant — built as separate web and mobile clients.",
    stack: ["Next.js", "FastAPI", "WebSockets", "Expo", "Supabase", "Groq"],
    slug: "krikbuzz-live",
    image: "/krikbuzz-preview.webp",
    imageAlt: "Krikbuzz Live mobile app screens",
    repository: "https://github.com/Ayanjyoti2003/Krikbuzz-Live",
    download: "coming-soon",
  },
  {
    title: "FormWise",
    type: "Agentic AI · Document workflows",
    description: "An AI paperwork assistant that finds documents, extracts evidence, verifies information and keeps people in control of important decisions.",
    stack: ["Python", "FastAPI", "Strands Agents", "Next.js", "RapidOCR", "ONNX Runtime"],
    slug: "formwise",
    image: "/formwise-preview.webp",
    imageAlt: "FormWise document workflow dashboard",
    repository: "https://github.com/Ayanjyoti2003/AI-Paperwork",
  },
  {
    title: "Job Shield",
    type: "AI job analysis · Collaborative project",
    description: "A platform for resume analysis, job matching and scam detection. Core development team contributor across frontend, backend and AI/ML integration.",
    stack: ["Next.js", "TypeScript", "AI/ML", "Backend Engineering"],
    slug: "job-intelligence-platform",
    image: "/JobShield.png",
    imageAlt: "Job Shield project cover",
    repository: "https://github.com/sourav-bhowal/job-intelligence-platform",
  },
  {
    title: "PRISMORG",
    type: "Computer vision · Attendance",
    description: "A face-recognition attendance system combining multi-camera processing with a service-oriented desktop deployment architecture.",
    stack: ["Python", "FastAPI", "OpenCV", "PostgreSQL", "Electron"],
    slug: "prismorg",
    image: "/prismorg-preview.webp",
    imageAlt: "PRISMORG attendance dashboard",
    repository: "https://github.com/Ayanjyoti2003/AI-Attendance-System",
  },
];

function ProjectVisual({ project }: { project: (typeof featured)[number] }) {
  return (
    <div className={`project-card-visual project-visual-${project.slug}`}>
      <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 700px) 100vw, 42vw" />
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section container work-section">
      <div className="work-heading">
        <div>
          <p className="section-kicker">Recent builds · 2025—26</p>
          <h2 className="section-title">Projects</h2>
        </div>
        <p className="section-intro">A closer look at real-time systems, agentic AI, computer vision and full-stack engineering.</p>
      </div>
      <div className="project-card-list">
        {featured.map((project) => (
          <article className="project-row" key={project.slug}>
            <Link className="project-row-visual" href={`/projects/${project.slug}`} aria-label={`View ${project.title} case study`}>
              <ProjectVisual project={project} />
            </Link>
            <div className="project-row-content">
              <p className="project-type">{project.type}</p>
              <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">{project.stack.map((item) => <span className="skill-badge" key={item}>{item}</span>)}</div>
              <div className="project-row-actions">
                <Link className="project-link" href={`/projects/${project.slug}`}>Case study <span aria-hidden="true">↗</span></Link>
                <a className="project-link project-link-badge" href={project.repository} target="_blank" rel="noopener noreferrer" aria-label={`GitHub repository for ${project.title}`}>GitHub <span aria-hidden="true">↗</span></a>
                {"download" in project && project.download === "coming-soon" && (
                  <span className="project-link project-link-badge project-link-muted" aria-label="Android APK download will be available later">APK · Coming soon</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="github-more">
        <p>More experiments and smaller builds</p>
        <a href="https://github.com/Ayanjyoti2003" target="_blank" rel="noopener noreferrer">Explore GitHub ↗</a>
      </div>
    </section>
  );
}
