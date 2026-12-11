import { motion } from "framer-motion";
import { FiBookOpen, FiBriefcase } from "react-icons/fi";
import { EDUCATION_TIMELINE, PROFILE } from "../data/portfolioData";

export default function AboutTimeline() {
  return (
    <section className="section section-alt" id="about">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">ABOUT ME &amp; EDUCATION</span>
          <h2 className="section-title">Background &amp; Academic Track</h2>
          <p className="section-subtitle">
            Combining strong engineering fundamentals with hands-on full-stack software development.
          </p>
        </div>

        <div className="about-layout">
          <motion.div
            className="about-summary-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="about-card-head">
              <span className="icon-pill">
                <FiBriefcase aria-hidden="true" />
              </span>
              <div>
                <h3>Who I Am</h3>
                <span className="about-location">{PROFILE.location}</span>
              </div>
            </div>

            <p className="about-paragraph about-paragraph-compact">{PROFILE.aboutText}</p>
          </motion.div>

          <div className="timeline-panel">
            <div className="timeline-header">
              <span className="icon-pill icon-pill-cyan">
                <FiBookOpen aria-hidden="true" />
              </span>
              <h3>Education History</h3>
            </div>

            <ol className="timeline" aria-label="Education timeline, most recent first">
              {EDUCATION_TIMELINE.map((edu, index) => (
                <motion.li
                  key={`${edu.degree}-${edu.period}`}
                  className={`timeline-item ${edu.current ? "timeline-item-active" : ""}`}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.12 }}
                >
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="timeline-card">
                    <div className="timeline-top">
                      <span className="timeline-period">{edu.period}</span>
                      <span className="timeline-score">{edu.score}</span>
                    </div>
                    <h4 className="timeline-degree">{edu.degree}</h4>
                    {edu.stream && <p className="timeline-stream">{edu.stream}</p>}
                    <p className="timeline-institution">{edu.institution}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
