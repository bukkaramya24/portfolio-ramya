import "./App.css";

function App() {
  const skills = [
    "Python",
    "JavaScript",
    "React",
    "HTML",
    "CSS",
    "SQL",
    "Git & GitHub",
    "AWS Fundamentals",
    "Manual Testing",
  ];

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2>Ramya<span>Bukka</span></h2>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="about">

        <div className="blob blob1"></div>
        <div className="blob blob2"></div>

        <div className="hero-text">
          <p className="hello">HELLO, I'M</p>

          <h1>
            Ramya <span> Bukka</span>
          </h1>

          <h2>Aspiring Software Developer</h2>

          <p className="description">
            I build practical web applications and continuously
            improve my skills in Python, React, JavaScript and SQL.
          </p>

          <div className="hero-buttons">
            <a
              href="#projects"
              className="main-btn"
            >
              View My Work →
            </a>

            <a
              href="https://github.com/bukkaramya24"
              target="_blank"
              rel="noreferrer"
              className="outline-btn"
            >
              GitHub
            </a>
          </div>
        </div>

        <div className="photo-area">
          <div className="photo-ring">
            <img
              src="/profile.jpg"
              alt="Ramya Bukka"
            />
          </div>

          
        </div>

      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>About Me</h2>
        </div>

        <div className="about-card">
          <div className="about-icon">💻</div>

          <div>
            <p>
              I am a B.Tech graduate focused on building my career
              in software development. I enjoy learning new
              technologies, solving coding problems and creating
              useful applications.
            </p>

            <p>
              Currently, I am undergoing Python Full Stack
              Development training at NxtWave Intensive.
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section" id="skills">
        <div className="section-heading">
          <p>MY TOOLKIT</p>
          <h2>Skills</h2>
        </div>

        <div className="skills">
          {skills.map((skill, index) => (
            <div
              className="skill-card"
              key={skill}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span>✦</span>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section" id="education">
  <div className="section-heading">
    <p>MY JOURNEY</p>
    <h2>Education</h2>
  </div>

  {/* BTECH */}
  <div className="education-card">
    <div className="year">2022 — 2026</div>

    <div>
      <h3>Bachelor of Technology</h3>
      <p>AVN Institute of Engineering and Technology, Hyderabad</p>
      <strong>CGPA: 8.00</strong>
    </div>
  </div>

  {/* INTERMEDIATE */}
  <div className="education-card">
    <div className="year">2020 — 2022</div>

    <div>
      <h3>Intermediate</h3>
      <p>Sri Chaitanya Junior Kalasala</p>
      <strong>Percentage: 93%</strong>
    </div>
  </div>

  {/* SSC */}
  <div className="education-card">
    <div className="year">2020</div>

    <div>
      <h3>SSC</h3>
      <p>Sri Chaitanya High School</p>
      <strong>CGPA: 10</strong>
    </div>
  </div>
</section>

     
      {/* PROJECTS */}
<section className="section" id="projects">
  <div className="section-heading">
    <p>WHAT I'VE BUILT</p>
    <h2>Projects</h2>
  </div>

  <div className="project-grid">

    {/* PROJECT 1 */}
    <div className="project-card">
      <div className="project-number">01</div>

      <h3>Job Application Tracker</h3>

      <p>
        A React-based application that helps users manage and
        track job applications, application status, dates and
        important details in one place.
      </p>

      <div className="tags">
        <span>React</span>
        <span>JavaScript</span>
        <span>HTML</span>
        <span>CSS</span>
        <span>LocalStorage</span>
      </div>

      <a
        href="https://github.com/bukkaramya24/job-application-tracker"
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        View Project on GitHub ↗
      </a>
    </div>


    {/* PROJECT 2 */}
    <div className="project-card">
      <div className="project-number">02</div>

      <h3>Personal Portfolio</h3>

      <p>
        A responsive portfolio website built with React to
        showcase my technical skills, education, projects,
        training and certifications.
      </p>

      <div className="tags">
        <span>React</span>
        <span>JavaScript</span>
        <span>CSS</span>
        <span>Responsive Design</span>
      </div>

      <a
        href="https://github.com/bukkaramya24"
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        View GitHub Profile ↗
      </a>
    </div>

  </div>
</section>

      
     {/* TRAINING */}
<section className="section">
  <div className="section-heading">
    <p>MY LEARNING</p>
    <h2>Training</h2>
  </div>

  <div className="training">

    <div className="training-logo">
      N
    </div>

    <div>
      <h3>NxtWave Intensive</h3>

      <p>
        Python Full Stack Development
      </p>

      <div className="training-tags">
        <span>Python</span>
        <span>HTML</span>
        <span>CSS</span>
        <span>JavaScript</span>
        <span>React</span>
        <span>SQL</span>
        <span>GitHub</span>
        <span>Problem Solving</span>
      </div>
    </div>

  </div>
</section>

      {/* CERTIFICATES */}
<section className="section" id="certificates">
  <div className="section-heading">
    <p>MY ACHIEVEMENTS</p>
    <h2>Certificates</h2>
    <small>Click any certificate to view it</small>
  </div>

  <div className="certificate-grid">

    {/* DATA ANALYTICS */}
    <a
      href="/certificates/data-analytics.jpeg"
      target="_blank"
      rel="noreferrer"
      className="certificate-card"
    >
      <div className="certificate-icon">📊</div>

      <div>
        <h3>Data Analytics with Python</h3>
        <p>NPTEL Elite</p>
        <span>View Certificate ↗</span>
      </div>
    </a>


    {/* CLOUD COMPUTING */}
    <a
      href="/certificates/cloud-computing.jpeg"
      target="_blank"
      rel="noreferrer"
      className="certificate-card"
    >
      <div className="certificate-icon">☁️</div>

      <div>
        <h3>Cloud Computing</h3>
        <p>NPTEL</p>
        <span>View Certificate ↗</span>
      </div>
    </a>


    {/* MACHINE LEARNING */}
    <a
      href="/certificates/machine-learning.jpeg"
      target="_blank"
      rel="noreferrer"
      className="certificate-card"
    >
      <div className="certificate-icon">🤖</div>

      <div>
        <h3>Machine Learning</h3>
        <p>NPTEL</p>
        <span>View Certificate ↗</span>
      </div>
    </a>


    
    
       

  </div>
</section>

      
     {/* CONTACT */}
<section className="contact" id="contact">

  <p>LET'S CONNECT</p>

  <h2>Let's Build Something Together</h2>

  <p className="contact-text">
    I am open to entry-level software opportunities, internships,
    and projects where I can learn, contribute and grow.
  </p>

  <a
    href="mailto:bukkaramya24@gmail.com"
    className="main-btn"
  >
    Get In Touch →
  </a>

  <div className="socials">

    <a href="mailto:bukkaramya24@gmail.com">
      Email
    </a>

    <a
      href="https://linkedin.com/in/bukka-ramya-16b0762b9"
      target="_blank"
      rel="noreferrer"
    >
      LinkedIn
    </a>

    <a
      href="https://github.com/bukkaramya24"
      target="_blank"
      rel="noreferrer"
    >
      GitHub
    </a>

    <a
      href="https://leetcode.com/u/BukkaRamya24/"
      target="_blank"
      rel="noreferrer"
    >
      LeetCode
    </a>

  </div>

</section>

      <footer>
        © {new Date().getFullYear()} Ramya Bukka
      </footer>

    </div>
  );
}

export default App;