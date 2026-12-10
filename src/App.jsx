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
    <div className="portfolio">
      <Navbar />
      <main>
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
  );
}
