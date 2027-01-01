import Link from "next/link";
import { FaAndroid, FaWindows } from "react-icons/fa";
import ProjectVisual from "@/components/ProjectVisual";
import { projects, type Project } from "@/data/projects";

function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="project-card-actions">
      <Link className="project-link" href={`/projects/${project.slug}`}>
        Case study <span aria-hidden="true">↗</span>
      </Link>
      {project.repository && (
        <a
          className="project-link project-link-badge"
          href={project.repository}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`GitHub repository for ${project.title}`}
        >
          GitHub <span aria-hidden="true">↗</span>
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
  );
}

function ProjectMeta({ project }: { project: Project }) {
  return (
    <>
      <p className="project-type">{project.category}</p>
      <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
      <p className="project-description">{project.cardDescription}</p>
      <div className="project-tags">
        {project.cardStack.map((item) => <span className="skill-badge" key={item}>{item}</span>)}
      </div>
      <ProjectActions project={project} />
    </>
  );
}

export default function Projects() {
  const [featured, second, third, fourth] = projects;

  return (
    <section id="projects" className="section container work-section">
      <div className="work-heading">
        <div>
          <p className="section-kicker">Recent builds · 2025—26</p>
          <h2 className="section-title">Projects</h2>
        </div>
      </div>

      <div className="projects-bento">
        {featured && (
          <article className="project-feature-card">
            <Link
              className="project-visual-link"
              href={`/projects/${featured.slug}`}
              aria-label={`View ${featured.title} case study`}
            >
              <ProjectVisual project={featured} />
            </Link>
            <div className="project-feature-copy">
              <ProjectMeta project={featured} />
            </div>
          </article>
        )}

        {(second || third) && (
          <div className="projects-pair-grid">
            {[second, third].filter((p): p is Project => Boolean(p)).map((project) => (
              <article className="project-grid-card" key={project.slug}>
                <Link
                  className="project-visual-link"
                  href={`/projects/${project.slug}`}
                  aria-label={`View ${project.title} case study`}
                >
                  <ProjectVisual project={project} />
                </Link>
                <div className="project-grid-copy">
                  <ProjectMeta project={project} />
                </div>
              </article>
            ))}
          </div>
        )}

        {fourth && (
          <article className="project-feature-card project-feature-reverse">
            <div className="project-feature-copy">
              <ProjectMeta project={fourth} />
            </div>
            <Link
              className="project-visual-link"
              href={`/projects/${fourth.slug}`}
              aria-label={`View ${fourth.title} case study`}
            >
              <ProjectVisual project={fourth} />
            </Link>
          </article>
        )}
      </div>

      <div className="github-more">
        <p>More experiments and smaller builds</p>
        <a href="https://github.com/Ayanjyoti2003" target="_blank" rel="noopener noreferrer">Explore GitHub ↗</a>
      </div>
    </section>
  );
}
