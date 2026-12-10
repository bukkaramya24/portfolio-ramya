export const PROFILE = {
  name: "Ramya Bukka",
  firstName: "Ramya",
  lastName: "Bukka",
  role: "Aspiring Full-Stack Developer",
  tagline:
    "Aspiring Full-Stack Developer passionate about building modern web applications using Python, React.js, JavaScript, Django, and SQL. Enthusiastic about learning new technologies, solving real-world problems, and transforming creative ideas into practical solutions.",
  aboutText:
    "I am a motivated and enthusiastic aspiring Software Developer with a strong interest in full-stack web development. I have knowledge of Python, JavaScript, React.js, Django, SQL, HTML, and CSS. I enjoy building projects, exploring new technologies, and improving my problem-solving skills. My goal is to grow as a developer and contribute to building innovative and user-friendly applications.",
  photo: "/profile.jpg",
  location: "Hyderabad, Telangana, India",
  phone: "+91 8790844169",
  phoneHref: "tel:+918790844169",
  email: "bukkaramya24@gmail.com",
  emailHref: "mailto:bukkaramya24@gmail.com",
  githubUsername: "bukkaramya24",
  // Replace RESUME_VIEW_URL with your public Google Drive share link once ready
  resumeViewUrl: "/Ramya_Bukka_Resume.pdf",
  resumeDownloadUrl: "/Ramya_Bukka_Resume.pdf",
  resumeDownloadName: "Ramya_Bukka_Resume.pdf",
};

export const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    url: "https://linkedin.com/in/bukka-ramya-16b0762b9",
    handle: "bukka-ramya-16b0762b9",
  },
  {
    label: "GitHub",
    url: "https://github.com/bukkaramya24",
    handle: "@bukkaramya24",
  },
  {
    label: "LeetCode",
    url: "https://leetcode.com/u/BukkaRamya24/",
    handle: "BukkaRamya24",
  },
];

export const EDUCATION_TIMELINE = [
  {
    period: "2022 – 2026",
    degree: "Bachelor of Technology (B.Tech)",
    stream: "Electronics and Communication Engineering",
    institution: "AVN Institute of Engineering and Technology, Hyderabad",
    score: "CGPA: 8.00 / 10",
    current: true,
  },
  {
    period: "2020 – 2022",
    degree: "Intermediate (MPC)",
    stream: "Mathematics, Physics & Chemistry",
    institution: "Sri Chaitanya Junior Kalasala, Hyderabad",
    score: "Percentage: 93%",
    current: false,
  },
  {
    period: "2020",
    degree: "SSC (10th Standard)",
    stream: "Secondary School Certificate",
    institution: "Sri Chaitanya High School, Hyderabad",
    score: "CGPA: 10 / 10",
    current: false,
  },
];

export const TECH_SKILLS = [
  { name: "Python", iconKey: "python", category: "Language & Backend" },
  { name: "JavaScript", iconKey: "javascript", category: "Language" },
  { name: "React.js", iconKey: "react", category: "Frontend" },
  { name: "Django", iconKey: "django", category: "Backend" },
  { name: "FastAPI", iconKey: "fastapi", category: "Backend" },
  { name: "HTML5", iconKey: "html5", category: "Frontend" },
  { name: "CSS3", iconKey: "css3", category: "Frontend" },
  { name: "PostgreSQL", iconKey: "postgresql", category: "Database" },
  { name: "SQLite", iconKey: "sqlite", category: "Database" },
  { name: "SQL", iconKey: "sql", category: "Database" },
  { name: "REST APIs & JWT", iconKey: "api", category: "Backend" },
];

export const TOOLS_LIST = [
  { name: "Git", iconKey: "git", category: "Version Control" },
  { name: "GitHub", iconKey: "github", category: "Collaboration" },
  { name: "VS Code", iconKey: "vscode", category: "Code Editor" },
  { name: "AWS Fundamentals", iconKey: "aws", category: "Cloud" },
  { name: "Vercel", iconKey: "vercel", category: "Deployment" },
  { name: "Render", iconKey: "render", category: "Cloud Hosting" },
];

export const PROJECTS = [
  {
    id: "hostelhub",
    title: "HostelHub — Hostel Management Platform",
    description:
      "Full-stack hostel discovery and booking platform connecting customers with hostel owners via dedicated dashboards, JWT role-based authentication, room-sharing pricing, vacancies, and booking status management.",
    coverImage: "/projects/hostelhub.png",
    techStack: [
      "React.js",
      "FastAPI",
      "Python",
      "PostgreSQL",
      "SQLAlchemy",
      "JWT",
    ],
    githubUrl: "https://github.com/bukkaramya24/HostelHub",
    liveUrl: "https://hostel-hub-chi-sepia.vercel.app",
    liveLabel: "Live Demo",
  },
  {
    id: "interactive-bookstore",
    title: "BookNest — Interactive Bookstore",
    description:
      "Responsive online bookstore built with React where users browse titles, search and filter by category, inspect book details, manage cart item quantities, and place orders with automatic total calculation.",
    coverImage: "/projects/bookstore.png",
    techStack: [
      "React.js",
      "JavaScript",
      "React Router",
      "Context API",
      "CSS3",
      "Vite",
    ],
    githubUrl: "https://github.com/bukkaramya24/interactive-bookstore",
    liveUrl: "https://interactive-bookstore-green.vercel.app",
    liveLabel: "Live Demo",
  },
  {
    id: "job-application-tracker",
    title: "Job Application Tracker",
    description:
      "React productivity application to track job applications across Applied, Interview, Selected, and Rejected stages with full CRUD operations, search, status filters, and LocalStorage persistence.",
    coverImage: "/projects/job-tracker.png",
    techStack: [
      "React.js",
      "JavaScript",
      "React Router",
      "Context API",
      "CSS3",
      "LocalStorage",
    ],
    githubUrl: "https://github.com/bukkaramya24/job-application-tracker",
    liveUrl: "https://bukkaramya24.github.io/job-application-tracker/",
    liveLabel: "Live Demo",
  },
  {
    id: "portfolio-ramya",
    title: "Personal Developer Portfolio",
    description:
      "Responsive full-stack developer portfolio featuring an interactive education timeline, project showcase with live GitHub activity & contribution calendar, verified certificates, resume access, and contact form.",
    coverImage: "/projects/portfolio.png",
    techStack: ["React.js", "JavaScript", "CSS3", "Vite", "GitHub API"],
    githubUrl: "https://github.com/bukkaramya24/portfolio-ramya",
    liveUrl: "https://portfolio-ramya.vercel.app",
    liveLabel: "Live Demo",
  },
];

export const CERTIFICATES = [
  {
    id: "ccbp-gold",
    title: "CCBP 4.0 Intensive — Gold Certificate",
    issuer: "FutureSkills Prime & NASSCOM IT-ITeS SSC",
    date: "Oct 2026",
    score: "Score: 89% (Gold Category)",
    fileUrl: "/certificates/ccbp-4-intensive-gold.pdf",
    badge: "GOLD",
  },
  {
    id: "data-analytics",
    title: "Data Analytics with Python",
    issuer: "NPTEL Elite • IIT Roorkee",
    date: "Jan – Apr 2025",
    score: "Consolidated Score: 61%",
    fileUrl: "/certificates/data-analytics.jpeg",
    badge: "ELITE",
  },
  {
    id: "machine-learning",
    title: "Machine Learning for Engineering & Science",
    issuer: "NPTEL • IIT Madras",
    date: "Jan – Apr 2025",
    score: "Consolidated Score: 52%",
    fileUrl: "/certificates/machine-learning.jpeg",
    badge: "NPTEL",
  },
  {
    id: "cloud-computing",
    title: "Cloud Computing",
    issuer: "NPTEL • IIT Kharagpur",
    date: "Jul – Oct 2024",
    score: "Consolidated Score: 57%",
    fileUrl: "/certificates/cloud-computing.jpeg",
    badge: "NPTEL",
  },
];
