import Link from "next/link";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h2 className="footer-brand">Ayan Jyoti Bora</h2>
            <p className="footer-copy">
              Full Stack Developer and AI Engineer building practical web, mobile, and AI-powered applications.
            </p>
          </div>

          <div>
            <h3 className="footer-heading">Links</h3>
            <ul className="footer-links">
              <li><Link href="/#about">About</Link></li>
              <li><Link href="/#projects">Projects</Link></li>
              <li><Link href="/#skills">Expertise</Link></li>
              <li><Link href="/#experience">Experience</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-heading">Connect</h3>
            <p className="footer-copy">
              Feel free to reach out for collaborations, roles, or a quick chat.
            </p>
            <div className="footer-socials">
              <Link href="https://github.com/Ayanjyoti2003" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <FaGithub />
              </Link>
              <Link href="https://linkedin.com/in/ayanjyoti-bora" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedin />
              </Link>
              <a href="mailto:ayanjyotibora8@gmail.com" aria-label="Email">
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Ayan Jyoti Bora. All rights reserved.</p>
          <p>Built with Next.js</p>
        </div>
      </div>
    </footer>
  );
}
