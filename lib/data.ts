// ─── Central Data Layer ───────────────────────────────────────────────────────
// Edit this file to update all portfolio content.

export const PERSONAL = {
  name: { first: "Aditya", last: "Rai" },
  taglines: [
    "I build full-stack web applications.",
    "I engineer backend systems at scale.",
    "I craft ML models that learn.",
    "I turn ideas into products.",
  ],
  bio: `I'm a Full-Stack Developer and ML Engineer pursuing my BCA at Chandigarh
University. I love building production-grade applications — from reactive
frontends to intelligent backend systems. My work sits at the intersection
of clean architecture and real-world impact.`,
  stats: [
    { label: "Projects Built", value: 10, suffix: "+" },
    { label: "CGPA", value: 8, suffix: ".0" },
    { label: "Certifications", value: 3, suffix: "" },
    { label: "Cups of Coffee", value: 500, suffix: "+" },
  ],
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const PROJECTS_DATA = [
  {
    id: 1,
    title: "AIShieldX",
    desc: "AI-powered cybersecurity threat detection platform using ML models to identify and classify network intrusions in real time.",
    tags: ["Python", "Streamlit", "scikit-learn", "Pandas", "ML"],
    cat: "ml",
    accent: "cyan",
    live: "https://aishieldx.streamlit.app",
    repo: "https://github.com/adityaa35/cybersecurity-project",
  },
  {
    id: 2,
    title: "RestoReserve Pro",
    desc: "Full-stack restaurant reservation system with real-time table management, booking flows, and an admin dashboard.",
    tags: ["React", "Node.js", "MongoDB", "Express", "JWT"],
    cat: "fullstack",
    accent: "violet",
    live: null,
    repo: "https://github.com/adityaa35/restoreserve-pro",
  },
  {
    id: 3,
    title: "Developer Portfolio",
    desc: "Ultra-premium personal portfolio with cinematic animations, glassmorphism UI, particle canvas, and custom cursor.",
    tags: ["Next.js", "TypeScript", "Framer Motion", "Tailwind"],
    cat: "fullstack",
    accent: "green",
    live: "https://adityaa35.github.io",
    repo: null,
  },
  {
    id: 4,
    title: "AI Chatbot in C++",
    desc: "Command-line AI chatbot built in C++ implementing pattern-matching NLP logic and dynamic response generation.",
    tags: ["C++", "NLP", "OOP", "STL"],
    cat: "systems",
    accent: "amber",
    live: null,
    repo: "https://github.com/adityaa35/Project.cpp",
  },
];

export const PROJECT_FILTERS = [
  { label: "All", value: "all" },
  { label: "Full-Stack", value: "fullstack" },
  { label: "ML / AI", value: "ml" },
  { label: "Systems", value: "systems" },
];

export const SKILLS_DATA = [
  {
    category: "Frontend",
    color: "cyan",
    items: [
      { name: "React / Next.js", pct: 88 },
      { name: "TypeScript", pct: 82 },
      { name: "Tailwind CSS", pct: 90 },
      { name: "Framer Motion", pct: 75 },
    ],
  },
  {
    category: "Backend & APIs",
    color: "violet",
    items: [
      { name: "Node.js / Express", pct: 85 },
      { name: "Python / FastAPI", pct: 88 },
      { name: "REST & GraphQL", pct: 80 },
      { name: "C / C++", pct: 78 },
    ],
  },
  {
    category: "ML / Data",
    color: "green",
    items: [
      { name: "scikit-learn", pct: 82 },
      { name: "Pandas / NumPy", pct: 85 },
      { name: "TensorFlow", pct: 70 },
      { name: "Streamlit", pct: 88 },
    ],
  },
  {
    category: "Databases & DevOps",
    color: "amber",
    items: [
      { name: "MongoDB", pct: 83 },
      { name: "MySQL / PostgreSQL", pct: 78 },
      { name: "Git / GitHub", pct: 90 },
      { name: "Docker", pct: 65 },
    ],
  },
];

export const TECH_CLOUD = [
  "React", "Next.js", "TypeScript", "Python", "Node.js",
  "Tailwind", "MongoDB", "MySQL", "Git", "Docker",
  "scikit-learn", "Pandas", "FastAPI", "C++", "Linux",
];

export const EXPERIENCE_DATA = [
  {
    id: 1,
    title: "BCA — Bachelor of Computer Applications",
    org: "Chandigarh University, Mohali",
    period: "Aug 2023 – Jun 2026",
    color: "cyan",
    desc: "CGPA 8.0/10. Coursework: Data Structures, DBMS, Operating Systems, Web Technologies, Machine Learning.",
  },
  {
    id: 2,
    title: "Class XII — Science (PCM + CS)",
    org: "RKT Senior Secondary School",
    period: "2021 – 2023",
    color: "violet",
    desc: "Completed higher secondary with Physics, Chemistry, Mathematics and Computer Science.",
  },
  {
    id: 3,
    title: "Class X",
    org: "DAV Institution",
    period: "2019 – 2021",
    color: "green",
    desc: "Foundation in Mathematics, Science and Computer fundamentals.",
  },
];

export const CERTIFICATIONS_DATA = [
  {
    title: "AI-Powered Threat Detection",
    issuer: "Coursera",
    id: "1EWQURC9H55O",
    color: "cyan",
  },
  {
    title: "Introduction to Business Analytics",
    issuer: "Coursera",
    id: "CERT-002",
    color: "violet",
  },
  {
    title: "Design Thinking for Innovation",
    issuer: "Coursera",
    id: "CERT-003",
    color: "amber",
  },
];

export const CONTACT_DATA = {
  email: "adityarai7979@gmail.com",
  phone: "+91 70616 29566",
  location: "Patna, Bihar, India",
  socials: [
    { label: "GitHub", href: "https://github.com/adityaa35", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aditya-x0001/", icon: "linkedin" },
    { label: "Portfolio", href: "https://adityaa35.github.io", icon: "globe" },
  ],
};
