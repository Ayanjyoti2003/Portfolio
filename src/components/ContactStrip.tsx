"use client";

import Link from "next/link";
import { useState } from "react";
import { FaCheck, FaCopy, FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const EMAIL = "ayanjyotibora8@gmail.com";

export default function ContactStrip() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="container contact-section" aria-labelledby="contact-heading">
      <div className="contact-band">
        <div className="contact-copy">
          <p className="section-kicker">Get in touch</p>
          <h2 id="contact-heading">Open to roles, collaborations, and interesting builds.</h2>
        </div>
        <div className="contact-actions">
          <div className="contact-primary-row">
            <a href={`mailto:${EMAIL}`} className="btn btn-primary">
              <FaEnvelope aria-hidden="true" /> Email me
            </a>
            <button type="button" className="btn btn-outline" onClick={handleCopy}>
              {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
              {copied ? "Copied" : "Copy email"}
            </button>
          </div>
          <div className="contact-secondary-row">
            <a href="/My__Resume_2026_Sep%20Official.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-outline contact-resume-btn">
              Resume <span aria-hidden="true">↗</span>
            </a>
            <div className="contact-social-row">
              <Link href="https://github.com/Ayanjyoti2003" target="_blank" rel="noopener noreferrer" className="contact-icon-btn" aria-label="GitHub">
                <FaGithub aria-hidden="true" />
              </Link>
              <Link href="https://linkedin.com/in/ayanjyoti-bora" target="_blank" rel="noopener noreferrer" className="contact-icon-btn" aria-label="LinkedIn">
                <FaLinkedin aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
