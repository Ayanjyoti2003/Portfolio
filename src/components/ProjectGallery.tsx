"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ProjectGalleryItem } from "@/data/projects";

const SWIPE_THRESHOLD_PX = 45;

export default function ProjectGallery({ items }: { items: ProjectGalleryItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const close = useCallback(() => {
    setActiveIndex(null);
    setDragOffset(0);
  }, []);
  const showPrev = useCallback(
    () => setActiveIndex((current) => (current === null ? null : (current - 1 + items.length) % items.length)),
    [items.length]
  );
  const showNext = useCallback(
    () => setActiveIndex((current) => (current === null ? null : (current + 1) % items.length)),
    [items.length]
  );

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    setDragOffset(0);
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = event.touches[0];
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > Math.abs(dy)) {
      setDragOffset(Math.max(-90, Math.min(90, dx * 0.6)));
    }
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;
    setDragOffset(0);
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_THRESHOLD_PX || Math.abs(dx) <= Math.abs(dy)) return;

    if (dx < 0) showNext();
    else showPrev();
  };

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

      {activeShot && activeIndex !== null && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeShot.title} screenshot preview`}
          onClick={close}
        >
          <div className="gallery-lightbox-panel" onClick={(event) => event.stopPropagation()}>
            <div className="gallery-lightbox-bar">
              <div className="gallery-lightbox-meta">
                <span className="gallery-lightbox-title">{activeShot.title}</span>
                <span className="gallery-lightbox-count">{activeIndex + 1} / {items.length}</span>
              </div>
              <div className="gallery-lightbox-controls">
                <button type="button" className="gallery-lightbox-btn" onClick={showPrev} aria-label="Previous screenshot">←</button>
                <button type="button" className="gallery-lightbox-btn" onClick={showNext} aria-label="Next screenshot">→</button>
                <button type="button" className="gallery-lightbox-btn" onClick={close} aria-label="Close preview">✕</button>
              </div>
            </div>
            <div
              className="gallery-lightbox-stage"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={() => {
                touchStartRef.current = null;
                setDragOffset(0);
              }}
            >
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                width={activeShot.width}
                height={activeShot.height}
                className="gallery-lightbox-image"
                style={{
                  transform: dragOffset ? `translateX(${dragOffset}px)` : undefined,
                  transition: dragOffset ? "none" : "transform 0.2s ease",
                }}
                draggable={false}
                unoptimized
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
