import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="case-study-page">
      <div className="container">
        <Link href="/#projects" className="back-link">← Back to selected work</Link>
        <header className="case-study-hero">
          <p className="section-kicker">Project {project.number} / {project.category}</p>
          <h1>{project.title}</h1>
          <p className="case-study-summary">{project.summary}</p>
          <div className="case-study-meta">
            <div><span>Focus</span><strong>{project.category}</strong></div>
            <div><span>Contribution</span><strong>{project.role}</strong></div>
          </div>
        </header>

        <section className="case-study-section">
          <p className="section-kicker">01 / Overview</p>
          <h2>What it’s about</h2>
          <p className="case-study-body">{project.overview}</p>
        </section>

        <section className="case-study-section">
          <p className="section-kicker">02 / Build notes</p>
          <h2>What went into it</h2>
          <div className="case-study-columns">
            <div>
              <h3>Highlights</h3>
              <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
            <div>
              <h3>Architecture</h3>
              <ul>{project.architecture.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="case-study-section">
          <p className="section-kicker">03 / Toolkit</p>
          <h2>Technologies</h2>
          <div className="project-tags">{project.stack.map((item) => <span className="skill-badge" key={item}>{item}</span>)}</div>
          {project.note && <p className="case-study-note">{project.note}</p>}
        </section>

        {project.repository && <div className="case-study-footer"><a className="btn btn-primary" href={project.repository} target="_blank" rel="noreferrer">View source code ↗</a></div>}
      </div>
    </main>
  );
}
