"use client";

import Link from "next/link";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="hero-eyebrow">Full Stack Developer / AI Engineer</p>
          <h1 className="hero-title">
            Building
            <span>intelligent</span>
            <span className="hero-accent">software.</span>
          </h1>
          <p className="hero-description">
            I design and build thoughtful digital products — from AI-powered workflows and computer vision systems to real-time web and mobile applications.
          </p>
          <div className="hero-actions">
            <Link href="#projects" className="btn btn-primary">Explore selected work <span aria-hidden="true">↗</span></Link>
            <a href="/My_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline">View resume <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-socials" aria-label="Social links">
            <Link href="https://github.com/Ayanjyoti2003" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></Link>
            <Link href="https://linkedin.com/in/ayanjyoti-bora" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></Link>
            <a href="mailto:ayanjyotibora8@gmail.com" aria-label="Email"><FaEnvelope /></a>
          </div>
        </div>

        <div className="hero-visual" role="img" aria-label="Abstract orbital illustration representing connected software systems">
          <div className="visual-frame" />
          <div className="visual-orbit" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-core"><span className="visual-mark">AJB</span></div>
          <span className="visual-node node-one" />
          <span className="visual-node node-two" />
          <span className="visual-label label-top">SYSTEMS / 001</span>
          <span className="visual-label label-bottom">IDEAS INTO INTERFACES</span>
        </div>
      </div>
      <span className="hero-scroll" aria-hidden="true">Scroll to explore</span>
    </section>
  );
}
