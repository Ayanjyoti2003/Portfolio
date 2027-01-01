"use client";

import { useCallback, useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaPause, FaPlay } from "react-icons/fa";

type FlowNode = {
  title: string;
  detail: string;
};

type ProcessSlide = {
  id: string;
  label: string;
  title: string;
  // Ordered strictly along the S-curve: 0→1→2 ↓ 3→4→5 (R→L) ↓ 6 (full-width finish)
  nodes: [FlowNode, FlowNode, FlowNode, FlowNode, FlowNode, FlowNode, FlowNode];
};

const SLIDES: ProcessSlide[] = [
  {
    id: "process",
    label: "Workflow",
    title: "How I build software",
    nodes: [
      { title: "Problem", detail: "Scope goals" },
      { title: "Design", detail: "APIs & UI" },
      { title: "Backend", detail: "FastAPI / Node" },
      { title: "AI Layer", detail: "Models & agents" },
      { title: "Frontend", detail: "Next.js / Expo" },
      { title: "Verify", detail: "Tests & review" },
      { title: "Shipped", detail: "Deployed, observable & built for real users" },
    ],
  },
  {
    id: "agentic",
    label: "FormWise",
    title: "Agentic document pipeline",
    nodes: [
      { title: "Discover", detail: "Find inputs" },
      { title: "OCR", detail: "Local / Textract" },
      { title: "Extract", detail: "Structured facts" },
      { title: "Cite", detail: "Provenance" },
      { title: "Verify", detail: "Cross-checks" },
      { title: "Conflicts", detail: "Flag mismatches" },
      { title: "Human Approval", detail: "Reviewable decisions before final paperwork output" },
    ],
  },
  {
    id: "realtime",
    label: "Krikbuzz Live",
    title: "Real-time system flow",
    nodes: [
      { title: "Simulator", detail: "Ball events" },
      { title: "FastAPI", detail: "Match API" },
      { title: "WebSockets", detail: "Live broadcast" },
      { title: "Supabase", detail: "Postgres state" },
      { title: "Groq AI", detail: "Match Q&A" },
      { title: "Predictions", detail: "Scoring & ranks" },
      { title: "Web + Mobile", detail: "Synced Next.js web client & dedicated Expo app" },
    ],
  },
];

// Grid positions along the 5x5 serpentine grid (node index -> gridArea)
const NODE_POSITIONS = [
  "1 / 1", // P1 (top-left)
  "1 / 3", // P2 (top-center)
  "1 / 5", // P3 (top-right)
  "3 / 5", // P4 (mid-right)
  "3 / 3", // P5 (mid-center)
  "3 / 1", // P6 (mid-left)
  "5 / 1 / 5 / 6", // P7 (bottom full-width outcome)
] as const;

const ARROWS = [
  { key: "1-2", area: "1 / 2", dir: "right" },
  { key: "2-3", area: "1 / 4", dir: "right" },
  { key: "3-4", area: "2 / 5", dir: "down" },
  { key: "4-5", area: "3 / 4", dir: "left" },
  { key: "5-6", area: "3 / 2", dir: "left" },
  { key: "6-7", area: "4 / 1", dir: "down" },
] as const;

// 7 nodes + 6 arrows => phases 0..12 (even = node, odd = arrow)
const MAX_PHASE = 12;
const NODE_HOLD_MS = 780;
const ARROW_HOLD_MS = 520;
const HOLD_DURATION_MS = 1600;

export default function HeroProcessCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [phase, setPhase] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const slideCount = SLIDES.length;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReducedMotion(media.matches);
      if (media.matches) setPhase(MAX_PHASE);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      const normalized = (index + slideCount) % slideCount;
      setActiveIndex(normalized);
      setPhase(reducedMotion ? MAX_PHASE : 0);
    },
    [reducedMotion, slideCount]
  );

  useEffect(() => {
    if (reducedMotion || paused) return;

    const isComplete = phase >= MAX_PHASE;
    const isArrowPhase = phase % 2 === 1;
    const delay = isComplete
      ? HOLD_DURATION_MS
      : isArrowPhase
        ? ARROW_HOLD_MS
        : NODE_HOLD_MS;

    const timer = window.setTimeout(
      () => {
        if (isComplete) {
          setActiveIndex((current) => (current + 1) % slideCount);
          setPhase(0);
        } else {
          setPhase((current) => current + 1);
        }
      },
      delay
    );

    return () => window.clearTimeout(timer);
  }, [activeIndex, paused, phase, reducedMotion, slideCount]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToSlide(activeIndex + 1);
    } else if (event.key === " ") {
      event.preventDefault();
      setPaused((prev) => !prev);
    }
  };

  const progress = reducedMotion ? 100 : Math.min(100, Math.round(((phase + 1) / (MAX_PHASE + 1)) * 100));

  return (
    <div
      className="process-carousel-wrap"
      role="region"
      aria-roledescription="carousel"
      aria-label="Engineering workflow showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div className="process-carousel-stage">
        {SLIDES.map((slide, index) => {
          const offset = (index - activeIndex + slideCount) % slideCount;
          const roleClass = offset === 0 ? "is-active" : offset === 1 ? "is-next" : "is-prev";
          const isActive = offset === 0;

          return (
            <article
              key={slide.id}
              className={`process-slide ${roleClass} ${isActive && paused ? "is-paused" : ""}`}
              aria-hidden={!isActive}
              onClick={
                isActive
                  ? () => setPaused((prev) => !prev)
                  : () => goToSlide(index)
              }
              title={
                isActive
                  ? paused
                    ? "Click to resume animation"
                    : "Click to pause animation"
                  : `View ${slide.title}`
              }
            >
              <div className="process-slide-head">
                <div>
                  <span className="process-slide-kicker">{slide.label}</span>
                  <h2 className="process-slide-title">{slide.title}</h2>
                </div>
                {isActive && (
                  <span className="process-slide-status">
                    {paused ? "Paused · Click to resume" : "Click to pause"}
                  </span>
                )}
              </div>

              <div className="sflow-grid">
                {slide.nodes.map((node, nodeIndex) => {
                  const isOutcome = nodeIndex === 6;
                  const nodeVisible = !isActive || reducedMotion || phase >= nodeIndex * 2;
                  const isCurrentNode =
                    isActive && !reducedMotion && phase >= nodeIndex * 2 && phase < (nodeIndex + 1) * 2;

                  return (
                    <div
                      key={node.title}
                      className={`sflow-node ${isOutcome ? "sflow-node-outcome" : ""} ${nodeVisible ? "is-visible" : ""} ${isCurrentNode ? "is-current" : ""}`}
                      style={{ gridArea: NODE_POSITIONS[nodeIndex] }}
                    >
                      <span className="sflow-node-dot" aria-hidden="true" />
                      <div className="sflow-node-copy">
                        <strong>{node.title}</strong>
                        <span>{node.detail}</span>
                      </div>
                    </div>
                  );
                })}

                {ARROWS.map((arrow, arrowIndex) => {
                  const arrowVisible = !isActive || reducedMotion || phase >= arrowIndex * 2 + 1;
                  return (
                    <div
                      key={arrow.key}
                      className={`sflow-arrow sflow-arrow-${arrow.dir} ${arrowVisible ? "is-visible" : ""}`}
                      style={{ gridArea: arrow.area }}
                      aria-hidden="true"
                    >
                      <span className="sflow-arrow-line" />
                      <span className="sflow-arrow-head" />
                    </div>
                  );
                })}
              </div>

              <div className="process-progress" aria-hidden="true">
                <span style={{ width: `${isActive ? progress : 0}%` }} />
              </div>
            </article>
          );
        })}
      </div>

      <div className="process-controls">
        <button
          type="button"
          className="process-ctrl-btn"
          onClick={() => goToSlide(activeIndex - 1)}
          aria-label="Previous slide"
        >
          <FaChevronLeft aria-hidden="true" />
        </button>

        <div className="process-dots" role="tablist" aria-label="Choose process slide">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Show ${slide.title}`}
              className={`process-dot ${index === activeIndex ? "is-active" : ""}`}
              onClick={() => goToSlide(index)}
            />
          ))}
        </div>

        <button
          type="button"
          className="process-ctrl-btn"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
        >
          {paused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
        </button>

        <button
          type="button"
          className="process-ctrl-btn"
          onClick={() => goToSlide(activeIndex + 1)}
          aria-label="Next slide"
        >
          <FaChevronRight aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
