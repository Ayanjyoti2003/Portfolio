"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { ProjectGalleryItem } from "@/data/projects";

export default function ProjectGallery({ items }: { items: ProjectGalleryItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(
    () => setActiveIndex((current) => (current === null ? null : (current - 1 + items.length) % items.length)),
    [items.length]
  );
  const showNext = useCallback(
    () => setActiveIndex((current) => (current === null ? null : (current + 1) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, showPrev, showNext]);

  const activeShot = activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      <div className="case-study-gallery-grid">
        {items.map((shot, index) => (
          <figure className="case-study-gallery-item" key={shot.src}>
            <button
              type="button"
              className="case-study-gallery-button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Inspect ${shot.title} screenshot`}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                className="case-study-gallery-image"
                unoptimized
              />
            </button>
            <figcaption className="case-study-gallery-caption">
              {shot.title}
            </figcaption>
          </figure>
        ))}
      </div>

      {activeShot && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeShot.title} screenshot preview`}
          onClick={close}
        >
          <div className="gallery-lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <div className="gallery-lightbox-bar">
              <span className="gallery-lightbox-title">{activeShot.title}</span>
              <div className="gallery-lightbox-controls">
                <button type="button" className="gallery-lightbox-btn" onClick={showPrev} aria-label="Previous screenshot">←</button>
                <button type="button" className="gallery-lightbox-btn" onClick={showNext} aria-label="Next screenshot">→</button>
                <button type="button" className="gallery-lightbox-btn" onClick={close} aria-label="Close preview">✕</button>
              </div>
            </div>
            <div className="gallery-lightbox-stage">
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                width={activeShot.width}
                height={activeShot.height}
                className="gallery-lightbox-image"
                unoptimized
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
