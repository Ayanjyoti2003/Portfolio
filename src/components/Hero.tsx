import Link from "next/link";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import HeroProcessCarousel from "@/components/HeroProcessCarousel";

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="hero-eyebrow">Ayan Jyoti Bora · Full Stack &amp; AI</p>
          <h1 className="hero-title">
            Building intelligent
            <span className="hero-accent">software.</span>
          </h1>
          <p className="hero-description">
            I&apos;m Ayan — I design and build thoughtful digital products, from AI-powered workflows and computer vision systems to real-time web and mobile applications.
          </p>
          <div className="hero-actions">
            <Link href="#projects" className="btn btn-primary">View projects <span aria-hidden="true">↗</span></Link>
            <a href="/My__Resume_2026_Sep%20Official.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline">View resume <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-socials" aria-label="Social links">
            <Link href="https://github.com/Ayanjyoti2003" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></Link>
            <Link href="https://linkedin.com/in/ayanjyoti-bora" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></Link>
            <a href="mailto:ayanjyotibora8@gmail.com" aria-label="Email"><FaEnvelope /></a>
          </div>
        </div>

        <HeroProcessCarousel />
      </div>
    </section>
  );
}
