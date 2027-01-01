import Image from "next/image";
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

  const hasGallery = project.slug === "krikbuzz-live" && Boolean(project.gallery?.length);

  return (
    <main className="case-study-page">
      <div className="container">
        <Link href="/#projects" className="back-link">← Back to projects</Link>
        <header className="case-study-hero">
          <p className="section-kicker">{project.category}</p>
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

        {hasGallery && project.gallery && (
          <section className="case-study-section" aria-labelledby="case-study-gallery-heading">
            <p className="section-kicker">02 / Product screens</p>
            <h2 id="case-study-gallery-heading">Inside the experience</h2>
            <p className="case-study-body">A product-flow walkthrough, from the live match overview to commentary, predictions, rankings and match Q&amp;A.</p>
            <div className="case-study-gallery-grid">
              {project.gallery.map((shot, index) => (
                <figure className="case-study-gallery-item" key={shot.src}>
                  <div className="case-study-gallery-frame">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 520px) 100vw, (max-width: 900px) 50vw, 33vw"
                    />
                  </div>
                  <figcaption className="case-study-gallery-caption">
                    <span className="case-study-gallery-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                    <span className="case-study-gallery-title">{shot.title}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="case-study-section">
          <p className="section-kicker">{hasGallery ? "03" : "02"} / Build notes</p>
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
          <p className="section-kicker">{hasGallery ? "04" : "03"} / Toolkit</p>
          <h2>Technologies</h2>
          <div className="project-tags">{project.stack.map((item) => <span className="skill-badge" key={item}>{item}</span>)}</div>
          {project.note && <p className="case-study-note">{project.note}</p>}
        </section>

        {project.repository && <div className="case-study-footer"><a className="project-link project-link-badge" href={project.repository} target="_blank" rel="noreferrer">GitHub repository ↗</a>{project.slug === "krikbuzz-live" && <span className="project-link project-link-badge project-link-muted">Android APK · Coming soon</span>}</div>}
      </div>
    </main>
  );
}
