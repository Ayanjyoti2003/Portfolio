import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaAndroid, FaWindows } from "react-icons/fa";
import ContactStrip from "@/components/ContactStrip";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectVisual from "@/components/ProjectVisual";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found | Ayan Jyoti Bora" };
  return {
    title: `${project.title} | Ayan Jyoti Bora`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  if (projectIndex === -1) notFound();

  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const hasGallery = project.slug === "krikbuzz-live" && Boolean(project.gallery?.length);

  return (
    <>
      <Navbar />
      <main className="case-study-page">
        <div className="container case-study-container">
          <Link href="/#projects" className="back-link">← Back to projects</Link>

          <header className="case-study-header">
            <div className="case-study-header-copy">
              <p className="section-kicker">{project.category}</p>
              <h1>{project.title}</h1>
              <p className="case-study-summary">{project.summary}</p>
              <p className="case-study-role">
                <span>Role:</span> {project.role}
              </p>
              <div className="case-study-actions">
                {project.repository && (
                  <a
                    className="project-link project-link-badge"
                    href={project.repository}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub repository <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.download && (
                  <a
                    className="project-link project-link-badge project-link-download"
                    href={project.download.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={project.download.meta}
                    aria-label={`${project.download.label} for ${project.title}${project.download.meta ? ` (${project.download.meta})` : ""}`}
                  >
                    {project.download.platform === "windows" && <FaWindows className="download-icon" aria-hidden="true" />}
                    {project.download.platform === "android" && <FaAndroid className="download-icon" aria-hidden="true" />}
                    {project.download.label} <span aria-hidden="true">↓</span>
                  </a>
                )}
              </div>
            </div>

            <div className="case-study-cover">
              <ProjectVisual project={project} priority compact />
            </div>
          </header>

          <section className="case-study-block">
            <h2>Overview</h2>
            <p className="case-study-body">{project.overview}</p>
            {project.note && <p className="case-study-note">{project.note}</p>}
          </section>

          {hasGallery && project.gallery && (
            <section className="case-study-block" aria-labelledby="case-study-gallery-heading">
              <div className="case-study-block-head">
                <h2 id="case-study-gallery-heading">Mobile screens</h2>
                <span className="case-study-hint">Click any screen to enlarge</span>
              </div>
              <ProjectGallery items={project.gallery} />
            </section>
          )}

          <section className="case-study-block">
            <div className="case-study-columns">
              <div>
                <h2>Highlights</h2>
                <ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <div>
                <h2>Architecture</h2>
                <ul>{project.architecture.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            </div>
          </section>

          <section className="case-study-block">
            <h2>Stack</h2>
            <div className="project-tags">
              {project.stack.map((item) => <span className="skill-badge" key={item}>{item}</span>)}
            </div>
          </section>

          <nav className="case-study-next" aria-label="Project navigation">
            <Link href="/#projects" className="back-link">← All projects</Link>
            <Link href={`/projects/${nextProject.slug}`} className="case-study-next-link">
              <span>Next project</span>
              <strong>{nextProject.title} →</strong>
            </Link>
          </nav>
        </div>
        <ContactStrip />
      </main>
      <Footer />
    </>
  );
}
