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
        <div className="hero-content">
          <motion.p
            className="hero-greeting"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            Hello, I am
          </motion.p>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
          >
            {PROFILE.firstName} <span>{PROFILE.lastName}</span>
          </motion.h1>

          <motion.p
            className="hero-role-badge"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: "easeOut" }}
          >
            {PROFILE.role}
          </motion.p>

          <motion.p
            className="hero-intro"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
          >
            {PROFILE.tagline}
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32, ease: "easeOut" }}
          >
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
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.4, ease: "easeOut" }}
          >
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
          </motion.div>
        </div>

        <motion.div
          className="hero-photo-wrap"
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.14, ease: "easeOut" }}
        >
          <div className="hero-photo-orbit">
            <div className="hero-photo-pulse" aria-hidden="true" />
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
