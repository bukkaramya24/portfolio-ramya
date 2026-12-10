import { motion } from "framer-motion";
import { FiDownload, FiExternalLink, FiGithub, FiLinkedin } from "react-icons/fi";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolioData";

export default function Hero() {
  const linkedin = SOCIAL_LINKS.find((s) => s.label === "LinkedIn");
  const github = SOCIAL_LINKS.find((s) => s.label === "GitHub");

  return (
    <section className="hero" id="home">
      <div className="hero-bg-glow hero-bg-glow-1" aria-hidden="true" />
      <div className="hero-bg-glow hero-bg-glow-2" aria-hidden="true" />

      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p className="hero-greeting">Hello, I am</p>

          <h1 className="hero-title">
            {PROFILE.firstName} <span>{PROFILE.lastName}</span>
          </h1>

          <p className="hero-role-badge">{PROFILE.role}</p>

          <p className="hero-intro">{PROFILE.tagline}</p>

          <div className="hero-actions">
            <a
              href={PROFILE.resumeViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <FiExternalLink aria-hidden="true" />
              View Resume
            </a>

            <a
              href={PROFILE.resumeDownloadUrl}
              download={PROFILE.resumeDownloadName}
              className="btn btn-secondary"
            >
              <FiDownload aria-hidden="true" />
              Download Resume
            </a>
          </div>

          <div className="hero-socials">
            {github && (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
              >
                <FiGithub aria-hidden="true" />
                GitHub
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
              >
                <FiLinkedin aria-hidden="true" />
                LinkedIn
              </a>
            )}
            <a href="#projects" className="hero-social-link hero-projects-jump">
              Explore Projects →
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-photo-wrap"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
        >
          <div className="hero-photo-orbit">
            <div className="hero-photo-ring" aria-hidden="true" />
            <div className="hero-photo-frame">
              <img
                src={PROFILE.photo}
                alt={`${PROFILE.name} — ${PROFILE.role}`}
                className="hero-photo"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
