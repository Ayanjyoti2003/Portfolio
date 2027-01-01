import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectVisual({
  project,
  priority = false,
  compact = false,
}: {
  project: Project;
  priority?: boolean;
  compact?: boolean;
}) {
  if (project.frame === "phones" && project.previewScreens?.length) {
    return (
      <div className={`phone-trio-stage ${compact ? "phone-trio-compact" : ""}`}>
        <div className="phone-trio-grid">
          {project.previewScreens.map((screen, index) => (
            <div
              key={screen.src}
              className={`phone-frame ${index === 1 ? "phone-frame-center" : "phone-frame-side"}`}
            >
              <div className="phone-screen">
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  width={screen.width}
                  height={screen.height}
                  unoptimized
                  priority={priority}
                  className="phone-image"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!project.image || !project.imageWidth || !project.imageHeight) {
    return null;
  }

  if (project.frame === "browser") {
    return (
      <div className="window-stage">
        <div className="browser-frame">
          <div className="browser-bar" aria-hidden="true">
            <span className="browser-dots">
              <i />
              <i />
              <i />
            </span>
            {project.windowLabel && <span className="browser-label">{project.windowLabel}</span>}
          </div>
          <div className="browser-viewport">
            <Image
              src={project.image}
              alt={project.imageAlt}
              width={project.imageWidth}
              height={project.imageHeight}
              unoptimized
              priority={priority}
              className="window-image"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="window-stage window-stage-desktop">
      <div className="desktop-frame">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          unoptimized
          priority={priority}
          className="window-image"
        />
      </div>
    </div>
  );
}
