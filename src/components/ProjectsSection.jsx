import { useState } from "react";
import { motion } from "framer-motion";
import { FiChevronDown, FiChevronUp, FiExternalLink, FiGithub } from "react-icons/fi";
import { PROJECTS } from "../data/portfolioData";
import GitHubActivity from "./GitHubActivity";

export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? PROJECTS : PROJECTS.slice(0, 3);
  const hiddenCount = Math.max(PROJECTS.length - 3, 0);

  return (
    <section className="section section-alt" id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">FEATURED WORK</span>
          <h2 className="section-title">Projects &amp; GitHub Activity</h2>
          <p className="section-subtitle">
            Full-stack and frontend applications built with clean architecture, live deployments,
            and open-source repositories.
          </p>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <div className="project-cover-wrap">
                <img
                  src={project.coverImage}
                  alt={`${project.title} preview`}
                  className="project-cover"
                  loading="lazy"
                />
                <span className="project-index-badge">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech-wrap" aria-label="Tech stack">
                  {project.techStack.map((tech) => (
                    <span className="tech-badge" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-card btn-card-outline"
                  >
                    <FiGithub aria-hidden="true" />
                    GitHub
                  </a>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-card btn-card-solid"
                  >
                    <FiExternalLink aria-hidden="true" />
                    {project.liveLabel || "Live Demo"}
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {hiddenCount > 0 && (
          <div className="projects-toggle-wrap">
            <button
              type="button"
              className="btn btn-secondary view-more-btn"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? (
                <>
                  Show Less <FiChevronUp aria-hidden="true" />
                </>
              ) : (
                <>
                  View More Projects ({hiddenCount} more) <FiChevronDown aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        )}

        <GitHubActivity />
      </div>
    </section>
  );
}
