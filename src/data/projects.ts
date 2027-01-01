export type ProjectGalleryItem = {
  src: string;
  title: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  cardDescription: string;
  cardStack: string[];
  frame: "phones" | "browser" | "desktop";
  windowLabel?: string;
  image?: string;
  imageAlt: string;
  imageWidth?: number;
  imageHeight?: number;
  previewScreens?: ProjectGalleryItem[];
  summary: string;
  overview: string;
  role: string;
  highlights: string[];
  architecture: string[];
  stack: string[];
  gallery?: ProjectGalleryItem[];
  repository?: string;
  download?: {
    label: string;
    href: string;
    filename: string;
    platform?: "android" | "windows";
    meta?: string;
  };
  note?: string;
};

const krikbuzzGallery: ProjectGalleryItem[] = [
  {
    src: "/krikbuzz/01-home.png",
    title: "Home",
    alt: "Krikbuzz Live home screen displaying the live match card, quick links to Scorecard, Predict, Chat and Ask, and the Open Live Match Centre button.",
    width: 796,
    height: 1600,
  },
  {
    src: "/krikbuzz/02-live-match-centre.png",
    title: "Live Match Centre",
    alt: "Krikbuzz Live Match Centre showing the live scoreboard, current run rate, batters, partnership, current bowler and recent over deliveries.",
    width: 795,
    height: 1600,
  },
  {
    src: "/krikbuzz/03-commentary.png",
    title: "Commentary",
    alt: "Krikbuzz Live Commentary tab showing the completed over summary, innings report and key moments toggles, and ball-by-ball commentary feed.",
    width: 792,
    height: 1600,
  },
  {
    src: "/krikbuzz/04-predictions.png",
    title: "Predictions",
    alt: "Krikbuzz Live Predict tab featuring the next-over prediction scoring rules, status card and prediction history prompt.",
    width: 793,
    height: 1600,
  },
  {
    src: "/krikbuzz/05-leaderboard.png",
    title: "Leaderboard",
    alt: "Krikbuzz Live Leaderboard tab showing live rankings and cumulative prediction points for players in the match.",
    width: 801,
    height: 1600,
  },
  {
    src: "/krikbuzz/06-ask-the-match.png",
    title: "Ask the Match",
    alt: "Krikbuzz Live Ask the Match tab presenting the database-grounded AI assistant, suggested match questions and question input field.",
    width: 793,
    height: 1600,
  },
];

export const projects: Project[] = [
  {
    slug: "krikbuzz-live",
    repository: "https://github.com/Ayanjyoti2003/Krikbuzz-Live",
    download: {
      label: "Download APK",
      href: "https://github.com/Ayanjyoti2003/Krikbuzz-Live/releases/download/v1.0.0/Krikbuzz_Live_v.1.0.0.apk",
      filename: "Krikbuzz_Live_v.1.0.0.apk",
      platform: "android",
      meta: "Android · 92 MB (GitHub Release v1.0.0)",
    },
    title: "Krikbuzz Live",
    category: "Real-time cricket · Web + mobile",
    cardDescription: "A live cricket experience with ball-by-ball updates, predictions, fan chat and an AI match assistant — built as separate web and mobile clients.",
    cardStack: ["Next.js", "FastAPI", "WebSockets", "Expo", "Supabase", "Groq"],
    frame: "phones",
    imageAlt: "Krikbuzz Live mobile app screens showing Home, Live Match Centre and Ask the Match",
    previewScreens: [krikbuzzGallery[0], krikbuzzGallery[1], krikbuzzGallery[5]],
    summary: "A real-time match centre that brings the game, its community and AI-powered insights together.",
    overview: "Krikbuzz Live is a cricket experience spanning a mobile-first web client and a dedicated Expo mobile app. The platform is designed around a continuously updating match centre, with a shared backend serving both clients.",
    role: "Full-stack project development across the web experience, API integration and mobile foundation.",
    highlights: [
      "Live scoreboard and ball-by-ball feed delivered through WebSockets.",
      "Demo match simulator that keeps the match experience active for development and demonstrations.",
      "AI-assisted predictions and an “Ask the Match” experience.",
      "Fan chat and leaderboard features.",
      "Dedicated React Native app foundation with shared TypeScript contracts and platform-specific secure token storage."
    ],
    architecture: [
      "Next.js App Router web client and Expo / React Native mobile client.",
      "FastAPI backend for authentication, matches, predictions, chat and match questions.",
      "WebSocket hub for distributing live match events.",
      "Supabase Postgres for persistent application data; Groq as the AI provider.",
      "Shared TypeScript contracts and API utilities used by web and mobile."
    ],
    stack: ["Next.js", "React", "TypeScript", "FastAPI", "Python", "WebSockets", "Expo", "React Native", "Supabase", "Groq"],
    gallery: krikbuzzGallery,
    note: "The web and mobile clients are separate deliverables; the mobile app is not simply a responsive version of the website."
  },
  {
    slug: "formwise",
    repository: "https://github.com/Ayanjyoti2003/AI-Paperwork",
    title: "FormWise",
    category: "Agentic AI · Document workflows",
    cardDescription: "An AI paperwork assistant that finds documents, extracts evidence, verifies information and keeps people in control of important decisions.",
    cardStack: ["Python", "FastAPI", "Strands Agents", "Next.js", "RapidOCR", "ONNX Runtime"],
    frame: "browser",
    windowLabel: "formwise · dashboard",
    image: "/formwise-preview.png",
    imageAlt: "FormWise document workflow dashboard",
    imageWidth: 1887,
    imageHeight: 873,
    summary: "An AI paperwork assistant built around evidence, verification and human approval.",
    overview: "FormWise explores how agentic AI can make paperwork workflows more manageable. Its workflow combines document discovery, OCR, evidence-backed extraction and verification, while keeping important decisions reviewable by a person.",
    role: "Designed and implemented the agent workflow, backend services, observability and supporting frontend experience.",
    highlights: [
      "Agent and tool workflow built with the Strands Agents SDK.",
      "OCR pipeline using RapidOCR with ONNX Runtime, with optional AWS Textract support.",
      "Evidence-backed fact extraction, verification and conflict detection.",
      "Human-in-the-loop approval for consequential workflow steps.",
      "Safe observability that avoids logging prompts, personal data and API keys.",
      "Model readiness checks and automated tests; 58 tests passed during the reported implementation phase."
    ],
    architecture: [
      "Next.js and TypeScript frontend.",
      "Python FastAPI backend with Strands agent orchestration.",
      "OCR provider layer supporting local RapidOCR and optional AWS Textract.",
      "Model readiness and observability hooks designed to fail safely."
    ],
    stack: ["Python", "FastAPI", "Strands Agents SDK", "Next.js", "TypeScript", "RapidOCR", "ONNX Runtime", "AWS Textract"],
    note: "Built for the Agents for Humans 2026 hackathon."
  },
  {
    slug: "job-intelligence-platform",
    title: "Job Shield",
    category: "AI job analysis · Collaborative project",
    cardDescription: "A platform for resume analysis, job matching and scam detection. Core development team contributor across frontend, backend and AI/ML integration.",
    cardStack: ["Next.js", "TypeScript", "AI/ML", "Backend Engineering"],
    frame: "browser",
    windowLabel: "job shield · web app",
    image: "/JobShield.png",
    imageAlt: "Job Shield project cover",
    imageWidth: 1919,
    imageHeight: 875,
    summary: "An AI-assisted platform for analysing job opportunities, matching resumes and identifying potential scams.",
    overview: "Job Shield was developed as a collaborative academic major project by a six-member team. It brings together job analysis, resume matching and scam-detection workflows to help users assess opportunities more carefully.",
    role: "Major contributor and core development team member. Contributed to frontend and backend development, AI/ML integration, testing and debugging, documentation and project coordination.",
    highlights: [
      "AI-assisted job scam analysis and community-informed reporting.",
      "Resume analysis and job matching workflows.",
      "Frontend and backend implementation contributions.",
      "Testing, debugging, documentation and coordination across the team."
    ],
    architecture: [
      "Web application built with a modern TypeScript-based frontend.",
      "Backend services supporting job and resume workflows.",
      "AI/ML integration for analysis and matching capabilities."
    ],
    stack: ["Next.js", "TypeScript", "Frontend Engineering", "Backend Engineering", "AI/ML"],
    repository: "https://github.com/sourav-bhowal/job-intelligence-platform",
    note: "Collaborative academic project. Presented here as a major contributor, not as the sole author or project lead."
  },
  {
    slug: "prismorg",
    title: "PRISMORG",
    category: "Computer vision · Attendance",
    cardDescription: "A face-recognition attendance system combining multi-camera processing with a service-oriented desktop deployment architecture.",
    cardStack: ["Python", "FastAPI", "OpenCV", "PostgreSQL", "Electron"],
    frame: "desktop",
    image: "/prismorg-preview.png",
    imageAlt: "PRISMORG attendance dashboard",
    imageWidth: 1906,
    imageHeight: 998,
    summary: "A face-recognition attendance system designed for multi-camera processing and dependable desktop operation.",
    overview: "PRISMORG is an AI attendance system built around face recognition and a desktop-oriented deployment model. The system combines a Python backend with camera processing, persistent records and a desktop client.",
    role: "Project development spanning computer vision workflows, backend integration and application architecture.",
    highlights: [
      "Face recognition pipeline using MTCNN and InceptionResnetV1.",
      "512-dimensional face embeddings for identity representation.",
      "Multi-camera processing and attendance recording.",
      "FastAPI services with PostgreSQL persistence.",
      "Electron desktop client and Windows service architecture with process supervision and recovery."
    ],
    architecture: [
      "Python computer-vision pipeline for face detection and recognition.",
      "FastAPI backend and PostgreSQL data layer.",
      "Electron desktop interface.",
      "Windows service architecture for background operation and process recovery."
    ],
    stack: ["Python", "MTCNN", "InceptionResnetV1", "OpenCV", "FastAPI", "PostgreSQL", "Electron"],
    repository: "https://github.com/Ayanjyoti2003/AI-Attendance-System",
    download: {
      label: "Download",
      href: "https://github.com/Ayanjyoti2003/AI-Attendance-System/releases",
      filename: "Prismorg Setup 1.0.0.exe",
      platform: "windows",
      meta: "Windows installer · GitHub Releases",
    },
  }
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
