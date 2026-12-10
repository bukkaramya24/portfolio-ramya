import { FiAward, FiBookOpen, FiBriefcase } from "react-icons/fi";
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
          <div className="about-summary-card">
            <div className="about-card-head">
              <span className="icon-pill">
                <FiBriefcase aria-hidden="true" />
              </span>
              <div>
                <h3>Who I Am</h3>
                <span className="about-location">{PROFILE.location}</span>
              </div>
            </div>

            <p className="about-paragraph">
              I am an Electronics and Communication Engineering graduate (2022–2026) passionate about
              building reliable, user-friendly full-stack web applications. My core strengths span
              Python, FastAPI, JavaScript, React.js, PostgreSQL, and clean RESTful architecture.
            </p>
            <p className="about-paragraph">
              I completed Python Full-Stack Development training under NxtWave CCBP 4.0 Intensive
              and earned the FutureSkills Prime / NASSCOM Gold Certificate (89%), strengthening my
              problem-solving, API design, and deployment workflow skills.
            </p>

            <div className="training-highlight">
              <FiAward className="training-icon" aria-hidden="true" />
              <div>
                <strong>NxtWave CCBP 4.0 Intensive — Gold Certified</strong>
                <span>Python Full-Stack Development &amp; Problem Solving</span>
              </div>
            </div>
          </div>

          <div className="timeline-panel">
            <div className="timeline-header">
              <span className="icon-pill icon-pill-cyan">
                <FiBookOpen aria-hidden="true" />
              </span>
              <h3>Education History</h3>
            </div>

            <ol className="timeline" aria-label="Education timeline, most recent first">
              {EDUCATION_TIMELINE.map((edu) => (
                <li
                  key={`${edu.degree}-${edu.period}`}
                  className={`timeline-item ${edu.current ? "timeline-item-active" : ""}`}
                >
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="timeline-card">
                    <div className="timeline-top">
                      <span className="timeline-period">{edu.period}</span>
                      <span className="timeline-score">{edu.score}</span>
                    </div>
                    <h4 className="timeline-degree">{edu.degree}</h4>
                    <p className="timeline-stream">{edu.stream}</p>
                    <p className="timeline-institution">{edu.institution}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
