import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiCheckCircle,
  FiCode,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from "react-icons/fi";
import { PROFILE, SOCIAL_LINKS } from "../data/portfolioData";

const SOCIAL_ICONS = {
  LinkedIn: FiLinkedin,
  GitHub: FiGithub,
  LeetCode: FiCode,
};

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "idle", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: "error",
        text: "Please fill in your name, email address, and message.",
      });
      return;
    }

    setStatus({ type: "sending", text: "Sending your message..." });

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          _subject: `Portfolio Contact from ${trimmedName}`,
        }),
      });

      if (response.ok) {
        setStatus({
          type: "success",
          text: `Thank you, ${trimmedName}! Your message has been sent successfully.`,
        });
        setFormData({ name: "", email: "", message: "" });
        return;
      }
      throw new Error("Submission service returned non-OK status");
    } catch {
      const subject = encodeURIComponent(`Portfolio Contact from ${trimmedName}`);
      const body = encodeURIComponent(
        `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setStatus({
        type: "success",
        text: "Opening your email client to send the message directly to Ramya Bukka.",
      });
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <motion.div
          className="section-header section-header-light"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow section-eyebrow-light">GET IN TOUCH</span>
          <h2 className="section-title">Contact Me</h2>
          <p className="section-subtitle">
            Open to entry-level full-stack developer roles, internships, and collaborative
            software projects.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info-card"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <h3>Direct Contact</h3>
            <p className="contact-intro">
              Feel free to reach out by phone, email, or connect with me on LinkedIn and GitHub.
            </p>

            <div className="contact-details">
              <a href={PROFILE.emailHref} className="contact-detail-item">
                <span className="contact-icon-box" aria-hidden="true">
                  <FiMail />
                </span>
                <div>
                  <small>Email</small>
                  <strong>{PROFILE.email}</strong>
                </div>
              </a>

              <a href={PROFILE.phoneHref} className="contact-detail-item">
                <span className="contact-icon-box" aria-hidden="true">
                  <FiPhone />
                </span>
                <div>
                  <small>Phone</small>
                  <strong>{PROFILE.phone}</strong>
                </div>
              </a>

              <div className="contact-detail-item">
                <span className="contact-icon-box" aria-hidden="true">
                  <FiMapPin />
                </span>
                <div>
                  <small>Location</small>
                  <strong>{PROFILE.location}</strong>
                </div>
              </div>
            </div>

            <div className="contact-socials-wrap">
              <span className="contact-socials-label">Social Profiles</span>
              <div className="contact-socials">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = SOCIAL_ICONS[social.label] || FiCode;
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-pill"
                    >
                      <Icon aria-hidden="true" />
                      {social.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.16 }}
          >
            <h3>Send a Message</h3>

            <div className="form-group">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {status.text && (
              <motion.div
                className={`form-status ${
                  status.type === "error" ? "form-status-error" : "form-status-success"
                }`}
                role="status"
                initial={{ opacity: 0, scale: 0.94, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                {status.type === "success" && <FiCheckCircle aria-hidden="true" />}
                <span>{status.text}</span>
              </motion.div>
            )}

            <button
              type="submit"
              className="btn btn-primary submit-btn"
              disabled={status.type === "sending"}
            >
              <FiSend aria-hidden="true" />
              {status.type === "sending" ? "Sending..." : "Send Message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
