import { motion } from "framer-motion";
import { FiAward, FiExternalLink } from "react-icons/fi";
import { CERTIFICATES } from "../data/portfolioData";

export default function CertificatesSection() {
  return (
    <section className="section" id="certificates">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">CERTIFICATIONS</span>
          <h2 className="section-title">Verified Certificates</h2>
          <p className="section-subtitle">
            Industry-aligned assessments and technical certifications. Click any card to view the
            certificate in a new tab.
          </p>
        </div>

        <div className="certificates-grid">
          {CERTIFICATES.map((cert, index) => (
            <motion.a
              key={cert.id}
              href={cert.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="certificate-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <div className="certificate-top">
                <span className="certificate-icon-box" aria-hidden="true">
                  <FiAward size={22} />
                </span>
                <span className="certificate-badge">{cert.badge}</span>
              </div>

              <h3 className="certificate-title">{cert.title}</h3>
              <p className="certificate-issuer">{cert.issuer}</p>

              <div className="certificate-meta">
                <span>{cert.date}</span>
                <span>{cert.score}</span>
              </div>

              <span className="certificate-cta">
                View Certificate <FiExternalLink aria-hidden="true" />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
