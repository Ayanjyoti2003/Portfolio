import Image from "next/image";
import Link from "next/link";

const featured = [
  {
    number: "01",
    title: "Krikbuzz Live",
    type: "Real-time sports platform · Web + mobile",
    description: "A live cricket match centre bringing together ball-by-ball updates, predictions, fan chat and an AI-powered match assistant — with separate web and mobile clients.",
    stack: ["Next.js", "FastAPI", "WebSockets", "Expo", "Supabase", "Groq"],
    slug: "krikbuzz-live",
    image: null,
    imageAlt: "Krikbuzz Live mobile application screenshots",
    visual: "krikbuzz",
  },
  {
    number: "02",
    title: "FormWise",
    type: "Agentic document automation",
    description: "An AI paperwork assistant built to discover documents, extract evidence, verify facts and keep people in control of important workflow decisions.",
    stack: ["Python", "FastAPI", "Strands Agents", "Next.js", "RapidOCR", "ONNX Runtime"],
    slug: "formwise",
    image: null,
    imageAlt: "FormWise document workflow dashboard",
    visual: "formwise",
  },
  {
    number: "03",
    title: "Job Shield",
    type: "AI job analysis · Collaborative project",
    description: "An AI-assisted platform for resume analysis, job matching and scam detection. Major contributor on a six-member core development team across frontend, backend and AI/ML integration.",
    stack: ["Next.js", "TypeScript", "AI/ML", "Backend Engineering"],
    slug: "job-intelligence-platform",
    image: "/JobShield.png",
    imageAlt: "Original Job Shield project cover",
    visual: "jobintel",
  },
  {
    number: "04",
    title: "PRISMORG",
    type: "Computer vision attendance",
    description: "A face-recognition attendance system combining multi-camera processing with a service-oriented desktop deployment architecture.",
    stack: ["Python", "FastAPI", "OpenCV", "PostgreSQL", "Electron"],
    slug: "prismorg",
    image: null,
    imageAlt: "PRISMORG attendance dashboard",
    visual: "prismorg",
  },
];

function ProjectVisual({ project }: { project: (typeof featured)[number] }) {
  return (
    <div className={`project-card-visual project-visual-${project.visual}`}>
      {project.image ? (
        <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 700px) 100vw, 50vw" />
      ) : (
        <div className="project-visual-placeholder" aria-label={project.imageAlt}>
          <span className="project-visual-index">PROJECT / {project.number}</span>
          <span className="project-visual-name">{project.title}</span>
          <span className="project-visual-hint">Project preview coming soon</span>
        </div>
      )}
      <span className="project-visual-open" aria-hidden="true">↗</span>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section container work-section">
      <div className="work-heading">
        <div>
          <p className="section-kicker">Selected work · 2025—26</p>
          <h2 className="section-title">Projects built to do something useful.</h2>
        </div>
        <p className="section-intro">A closer look at four projects across real-time systems, agentic AI, computer vision and full-stack engineering.</p>
      </div>

      <div className="project-card-grid">
        {featured.map((project) => (
          <Link className="project-card" href={`/projects/${project.slug}`} key={project.slug}>
            <ProjectVisual project={project} />
            <div className="project-card-copy">
              <div className="project-card-meta">
                <span className="project-type">{project.type}</span>
                <span className="project-number">{project.number}</span>
              </div>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">{project.stack.map((item) => <span className="skill-badge" key={item}>{item}</span>)}</div>
              <span className="project-card-link">Explore case study <span aria-hidden="true">↗</span></span>
            </div>
          </Link>
        ))}
      </div>
      <div className="github-more">
        <p>Want to see more experiments and smaller builds?</p>
        <a href="https://github.com/Ayanjyoti2003" target="_blank" rel="noopener noreferrer">Explore my GitHub <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
