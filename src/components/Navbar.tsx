"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Expertise", href: "/#skills", sectionId: "skills" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActiveSection(pathname.startsWith("/projects/") ? "projects" : "");
      return;
    }

    const observedIds = ["hero", ...links.map(({ sectionId }) => sectionId)];
    const sections = observedIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    if (!sections.length) return;

    const handleTopClear = () => {
      if (window.scrollY < 140) setActiveSection("");
    };
    handleTopClear();
    window.addEventListener("scroll", handleTopClear, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 140) {
          setActiveSection("");
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target instanceof HTMLElement) {
          setActiveSection(visible.target.id === "hero" ? "" : visible.target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.15, 0.4] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", handleTopClear);
      observer.disconnect();
    };
  }, [isHome, pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`} aria-label="Main navigation">
      <div className="container nav-content">
        <div className="logo"><Link href="/" aria-label="Ayan Jyoti Bora — home">AJB.</Link></div>
        <div className="nav-links">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${activeSection === link.sectionId ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Link href="/#contact" className="nav-cta">Let&apos;s talk ↗</Link>
        <button
          type="button"
          className="nav-menu-button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
          <span>{menuOpen ? "Close" : "Menu"}</span>
        </button>
      </div>
      {menuOpen && (
        <div id="mobile-navigation" className="mobile-nav">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={closeMenu}>{link.label}</Link>
          ))}
          <Link href="/#contact" onClick={closeMenu}>Let&apos;s talk ↗</Link>
        </div>
      )}
    </nav>
  );
}
