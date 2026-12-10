import { motion } from "framer-motion";
import {
  SiPython,
  SiJavascript,
  SiReact,
  SiDjango,
  SiFastapi,
  SiHtml5,
  SiPostgresql,
  SiSqlite,
  SiGit,
  SiGithub,
  SiVercel,
  SiRender,
} from "react-icons/si";
import { FaDatabase, FaKey, FaAws, FaCss3Alt } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";
import { TECH_SKILLS, TOOLS_LIST } from "../data/portfolioData";

const ICON_MAP = {
  python: { Icon: SiPython, color: "#3776AB" },
  javascript: { Icon: SiJavascript, color: "#EAB308" },
  react: { Icon: SiReact, color: "#0EA5E9" },
  django: { Icon: SiDjango, color: "#092E20" },
  fastapi: { Icon: SiFastapi, color: "#059669" },
  html5: { Icon: SiHtml5, color: "#E34F26" },
  css3: { Icon: FaCss3Alt, color: "#1572B6" },
  postgresql: { Icon: SiPostgresql, color: "#336791" },
  sqlite: { Icon: SiSqlite, color: "#0284C7" },
  sql: { Icon: FaDatabase, color: "#4F46E5" },
  api: { Icon: FaKey, color: "#0F172A" },
  git: { Icon: SiGit, color: "#F05032" },
  github: { Icon: SiGithub, color: "#0F172A" },
  vscode: { Icon: VscVscode, color: "#007ACC" },
  aws: { Icon: FaAws, color: "#F59E0B" },
  vercel: { Icon: SiVercel, color: "#0F172A" },
  render: { Icon: SiRender, color: "#4F46E5" },
};

function SkillGrid({ title, subtitle, items }) {
  return (
    <div className="skills-group">
      <div className="skills-group-head">
        <h3>{title}</h3>
        <span>{subtitle}</span>
      </div>

      <div className="skills-grid">
        {items.map((item, index) => {
          const entry = ICON_MAP[item.iconKey] || { Icon: FaDatabase, color: "#4F46E5" };
          const IconComponent = entry.Icon;
          return (
            <motion.div
              className="skill-tile"
              key={item.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              whileHover={{ y: -4 }}
            >
              <span
                className="skill-logo-box"
                style={{ "--skill-color": entry.color }}
                aria-hidden="true"
              >
                <IconComponent size={24} />
              </span>
              <div className="skill-meta">
                <strong className="skill-name">{item.name}</strong>
                <span className="skill-category">{item.category}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function SkillsSection() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">TECHNICAL EXPERTISE</span>
          <h2 className="section-title">Skills &amp; Tools</h2>
          <p className="section-subtitle">
            Technologies, frameworks, databases, and developer tools I use to build and ship software.
          </p>
        </div>

        <div className="skills-groups-stack">
          <SkillGrid
            title="Technical Skills"
            subtitle="Languages, Frameworks & Databases"
            items={TECH_SKILLS}
          />
          <SkillGrid
            title="Tools & Platforms"
            subtitle="Version Control, Editors & Cloud"
            items={TOOLS_LIST}
          />
        </div>
      </div>
    </section>
  );
}
