import { MotionConfig } from "framer-motion";
import AnimatedBackground from "./components/AnimatedBackground";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutTimeline from "./components/AboutTimeline";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import CertificatesSection from "./components/CertificatesSection";
import ContactSection from "./components/ContactSection";
import { PROFILE } from "./data/portfolioData";
import "./App.css";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="portfolio">
        <AnimatedBackground />
        <CustomCursor />
        <Navbar />
        <main className="portfolio-main">
          <Hero />
          <AboutTimeline />
          <SkillsSection />
          <ProjectsSection />
          <CertificatesSection />
          <ContactSection />
        </main>
        <footer className="footer">
          <div className="container footer-inner">
            <p>
              © {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; Vite.
            </p>
            <p className="footer-sub">{PROFILE.location}</p>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
