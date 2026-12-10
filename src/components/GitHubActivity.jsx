import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitHubCalendar } from "react-github-calendar";
import { FiCode, FiExternalLink, FiFolder, FiGitCommit, FiGithub, FiStar } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

const CALENDAR_THEME = {
  light: ["#e2e8f0", "#bfdbfe", "#60a5fa", "#2563eb", "#1e3a8a"],
  dark: ["#e2e8f0", "#bfdbfe", "#60a5fa", "#2563eb", "#1e3a8a"],
};

const LANGUAGE_COLORS = {
  JavaScript: "#eab308",
  Python: "#3776ab",
  CSS: "#0ea5e9",
  HTML: "#e34f26",
  TypeScript: "#3178c6",
};

const DEFAULT_LANGUAGES = [
  { name: "JavaScript", count: 3, pct: 60 },
  { name: "CSS", count: 1, pct: 20 },
  { name: "Python", count: 1, pct: 20 },
];

export default function GitHubActivity() {
  const username = PROFILE.githubUsername;
  const [stats, setStats] = useState({
    publicRepos: 4,
    totalStars: 0,
    contributionsLastYear: 26,
    languages: DEFAULT_LANGUAGES,
  });

  useEffect(() => {
    let active = true;

    async function loadGitHubStats() {
      try {
        const [userRes, reposRes, contribRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100`),
          fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`),
        ]);

        if (!active) return;

        let publicRepos = 4;
        let totalStars = 0;
        let languages = DEFAULT_LANGUAGES;
        let contributionsLastYear = 26;

        if (userRes.ok) {
          const userData = await userRes.json();
          if (typeof userData.public_repos === "number") {
            publicRepos = userData.public_repos;
          }
        }

        if (reposRes.ok) {
          const repos = await reposRes.json();
          if (Array.isArray(repos)) {
            totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
            const langCounts = {};
            repos.forEach((r) => {
              if (r.language) {
                langCounts[r.language] = (langCounts[r.language] || 0) + 1;
              }
            });
            const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0);
            if (totalLangRepos > 0) {
              languages = Object.entries(langCounts)
                .sort((a, b) => b[1] - a[1])
                .map(([name, count]) => ({
                  name,
                  count,
                  pct: Math.round((count / totalLangRepos) * 100),
                }));
            }
          }
        }

        if (contribRes.ok) {
          const contribData = await contribRes.json();
          if (contribData?.total?.lastYear !== undefined) {
            contributionsLastYear = contribData.total.lastYear;
          }
        }

        if (active) {
          setStats({ publicRepos, totalStars, contributionsLastYear, languages });
        }
      } catch {
        // Keep reliable fallback metrics if offline or rate-limited
      }
    }

    loadGitHubStats();
    return () => {
      active = false;
    };
  }, [username]);

  return (
    <motion.div
      className="github-section"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="github-section-head">
        <div>
          <h3>GitHub Stats &amp; Contributions</h3>
          <p>Live activity and contribution calendar for @{username}</p>
        </div>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="github-profile-pill"
        >
          <FiGithub aria-hidden="true" />
          github.com/{username}
          <FiExternalLink aria-hidden="true" />
        </a>
      </div>

      <div className="github-grid">
        <motion.div
          className="github-stats-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <h4>GitHub Stats</h4>

          <div className="github-metrics">
            <div className="github-metric">
              <FiFolder className="metric-icon" aria-hidden="true" />
              <div>
                <strong>{stats.publicRepos}</strong>
                <span>Public Repositories</span>
              </div>
            </div>

            <div className="github-metric">
              <FiGitCommit className="metric-icon" aria-hidden="true" />
              <div>
                <strong>{stats.contributionsLastYear}</strong>
                <span>Contributions (Last Year)</span>
              </div>
            </div>

            <div className="github-metric">
              <FiStar className="metric-icon" aria-hidden="true" />
              <div>
                <strong>{stats.totalStars}</strong>
                <span>Stars Earned</span>
              </div>
            </div>

            <div className="github-metric">
              <FiCode className="metric-icon" aria-hidden="true" />
              <div>
                <strong>{stats.languages[0]?.name || "JavaScript"}</strong>
                <span>Primary Language</span>
              </div>
            </div>
          </div>

          <div className="github-langs">
            <span className="github-langs-label">Repository Languages</span>
            <div className="lang-bar" role="img" aria-label="Language distribution">
              {stats.languages.map((lang) => (
                <span
                  key={lang.name}
                  style={{
                    width: `${lang.pct}%`,
                    backgroundColor: LANGUAGE_COLORS[lang.name] || "#4f46e5",
                  }}
                  title={`${lang.name}: ${lang.pct}%`}
                />
              ))}
            </div>
            <div className="lang-legend">
              {stats.languages.map((lang) => (
                <span key={lang.name} className="lang-legend-item">
                  <i
                    style={{ backgroundColor: LANGUAGE_COLORS[lang.name] || "#4f46e5" }}
                    aria-hidden="true"
                  />
                  {lang.name} ({lang.pct}%)
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="github-calendar-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.16 }}
        >
          <h4>GitHub Contribution Calendar</h4>
          <div className="github-calendar-scroll">
            <GitHubCalendar
              username={username}
              colorScheme="light"
              theme={CALENDAR_THEME}
              blockSize={10}
              blockMargin={3}
              fontSize={12}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
