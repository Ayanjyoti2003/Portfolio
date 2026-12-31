import Link from "next/link";

const featured = [
  {
    number: "01",
    title: "Krikbuzz Live",
    type: "Real-time sports platform",
    description: "A live cricket match centre built for the web and mobile, bringing together ball-by-ball updates, predictions, fan chat and an AI-powered match assistant.",
    stack: ["Next.js", "FastAPI", "WebSockets", "Expo", "Supabase", "Groq"],
    slug: "krikbuzz-live",
  },
  {
    number: "02",
    title: "FormWise",
    type: "Agentic document automation",
    description: "An AI paperwork assistant designed to discover documents, extract evidence, verify facts and keep people in control of important workflow decisions.",
    stack: ["Python", "FastAPI", "Strands Agents", "Next.js", "RapidOCR", "ONNX Runtime"],
    slug: "formwise",
  },
  {
    number: "03",
    title: "Job Intelligence Platform",
    type: "Collaborative academic project",
    description: "An AI-assisted platform for job analysis, resume matching and scam detection. Contributed across frontend, backend, AI/ML integration and project delivery as a core team member.",
    stack: ["Next.js", "TypeScript", "AI/ML", "Backend Engineering"],
    slug: "job-intelligence-platform",
  },
  {
    number: "04",
    title: "PRISMORG",
    type: "Computer vision attendance",
    description: "A computer-vision attendance system combining face recognition, multi-camera processing and a service-oriented desktop deployment architecture.",
    stack: ["Python", "FastAPI", "OpenCV", "PostgreSQL", "Electron"],
    slug: "prismorg",
  },
];

const more = [
  {
    title: "Gym Tracker",
    description: "A React Native fitness app for workout logging, progress analytics and an AI fitness coach, with Firebase and offline data support.",
    stack: "React Native · Expo · Firebase · AI",
    image: "/Dashboard.jpeg",
    repo: "https://github.com/Ayanjyoti2003/Gym-Tracker",
    demo: "https://expo.dev/accounts/ayanjyoti/projects/gym-tracker",
  },
  {
    title: "Job Shield",
    description: "A final-year project exploring AI-powered resume analysis, job matching and job scam detection with community reporting workflows.",
    stack: "Next.js · TypeScript · Node.js · MongoDB",
    image: "/JobShield.png",
    repo: "https://github.com/Ayanjyoti2003/Job-Shield",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section container work-section">
      <div className="work-heading">
        <div>
          <p className="section-kicker">Selected work · 2025—26</p>
          <h2 className="section-title">A few things I’ve built.</h2>
        </div>
        <p className="section-intro">A mix of intelligent systems, useful products and engineering experiments — built to solve real problems.</p>
      </div>

      <div className="featured-projects">
        {featured.map((project) => (
          <Link className="featured-project" href={`/projects/${project.slug}`} key={project.slug}>
            <div className="project-number">{project.number}</div>
            <div className="project-copy">
              <p className="project-type">{project.type}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tags">{project.stack.map((item) => <span className="skill-badge" key={item}>{item}</span>)}</div>
            </div>
            <span className="project-arrow" aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>

      <div className="more-work-heading">
        <div>
          <p className="section-kicker">Also in the workshop</p>
          <h3>More projects</h3>
        </div>
        <p>Smaller builds and earlier explorations.</p>
      </div>
      <div className="more-projects">
        {more.map((project) => (
          <article className="more-project-card" key={project.title}>
            <div className="more-project-image"><img src={project.image} alt={project.title} /></div>
            <div className="more-project-copy">
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <span className="more-project-stack">{project.stack}</span>
              <div className="more-project-links">
                <a href={project.repo} target="_blank" rel="noreferrer">Source code ↗</a>
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Project page ↗</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
