import { projectMeta, type Content } from "../portfolio";

const summary =
  "Data Analyst with hands-on experience in Python, SQL and n8n automation, turning data into actionable business insights.";

export const en: Content = {
  meta: { description: summary },
  profile: {
    role: "Data Analyst | AI Solutions & Automation",
    headline: { line1: "Turning data", line2: "into", accent: "decisions" },
    summary,
    location: "Curvelo, MG · Brazil",
  },
  nav: [
    { label: "About", href: "#sobre" },
    { label: "Journey", href: "#trajetoria" },
    { label: "Projects", href: "#projetos" },
    { label: "Skills", href: "#habilidades" },
    { label: "Contact", href: "#contato" },
  ],
  stats: [
    { value: "7+", label: "years of experience" },
    { value: "Python", label: "& SQL" },
    { value: "n8n", label: "automation" },
  ],
  about: {
    title: { text: "Data that becomes", accent: "business decisions" },
    paragraphs: [
      "I'm a Data Analyst with hands-on experience in Python (Pandas, NumPy, Matplotlib and Streamlit), SQL (MySQL and PostgreSQL) and process automation with n8n, turning data into actionable business insights.",
      "I work on exploratory analysis, data cleaning and visualization, dashboard development and workflow automation, cutting down manual operational work. I have a background in Data Science and Artificial Intelligence, and I use AI to work faster while validating every result with SQL and statistics.",
      "I hold a degree in Systems Analysis and Development and have worked in business and technology environments since 2019. I'm open to Data Analyst opportunities and to conversations about Data Analysis, Automation and Business Intelligence.",
    ],
  },
  experience: [
    { role: "Data Analyst", org: "Mendes & Souza Marketing Digital", period: "Nov 2019 – Present", place: "Curvelo, MG, Brazil · Remote" },
    { role: "Developer", org: "Freelance", period: "Dec 2026 – Present" },
  ],
  education: [
    {
      course: "Technology Degree in Systems Analysis and Development",
      org: "Grupo Projeção",
      area: "Information Technology",
    },
  ],
  languages: [
    { name: "Portuguese", level: "Native" },
    { name: "English", level: "Limited working proficiency" },
    { name: "French", level: "Limited working proficiency" },
  ],
  projects: [
    {
      ...projectMeta.superrh,
      tags: projectMeta.superrh.tags.map((t) => (t === "IA" ? "AI" : t)),
      description:
        "A real project, built from scratch for a retail chain in Brasília: a recruiting platform with a talent pool, per-store job openings and hiring processes, and AI-powered résumé analysis. The final decision is always made by a person.",
      highlights: [
        "Store-level data isolation enforced in the database (Row Level Security)",
        "Résumés in PDF, Word or photo read by AI and matched against the job",
        "Automatic intake by email with n8n",
        "More than 350 automated tests",
        "In final testing, using fictitious data",
      ],
    },
    {
      ...projectMeta.marketing,
      description:
        "Marketing performance dashboard on real GA4 e-commerce data (Google's public sample): a SQL and Python pipeline takes the data from BigQuery to an interactive view of revenue, ROAS, CPA and the funnel.",
      highlights: [
        "Real traffic, funnel and revenue; media spend is simulated and always labeled",
        "Metrics recomputed from period totals, never averages of averages",
        "Period and channel filters, comparison with the previous period",
        "Three languages and three color modes",
        "Tests in Python and TypeScript",
      ],
    },
    {
      ...projectMeta.portfolio,
      title: "This portfolio",
      description:
        "Personal website with an animated background, editorial typography and glass components, built with Next.js and deployed on Vercel.",
      highlights: [
        "Available in Portuguese, English and French",
        "Aurora background in pure CSS",
        "Animations that respect reduced motion",
        "Optimized local fonts",
      ],
    },
  ],
  skills: [
    {
      title: "Data Analysis",
      text: "Exploratory analysis, data cleaning and visualization with Pandas, NumPy and Matplotlib, plus advanced SQL queries in MySQL and PostgreSQL.",
      icon: "chart",
    },
    {
      title: "Process Automation",
      text: "n8n workflows and Python scripts that eliminate repetitive tasks and reduce manual work.",
      icon: "magic",
    },
    {
      title: "Dashboards & Data Apps",
      text: "Dashboards and interactive Streamlit applications that present results clearly.",
      icon: "code",
    },
    {
      title: "Applied AI",
      text: "Background in Data Science and AI: I use AI to speed up my work, validating every result with SQL and statistics.",
      icon: "cpu",
    },
  ],
  ui: {
    navAria: "Main",
    letsTalk: "Let's talk",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    languageAria: "Language",
    available: "Open to opportunities · remote, hybrid or on-site",
    hello: "Hi, I'm",
    viewProjects: "View projects",
    getInTouch: "Get in touch",
    aboutEyebrow: "About me",
    journeyEyebrow: "Journey",
    journeyTitle: { text: "Experience and", accent: "education" },
    experienceLabel: "Experience",
    educationLabel: "Education",
    languagesLabel: "Languages",
    projectsEyebrow: "Projects",
    projectsTitle: { text: "Things I've", accent: "built" },
    projectsDescription: "Hands-on projects where I applied Python, data, automation and AI to solve real problems.",
    technologiesAria: "Technologies",
    code: "Code",
    viewLive: "View live",
    skillsEyebrow: "Skills",
    skillsTitle: { text: "What I", accent: "do" },
    toolsAria: "Tools",
    contactEyebrow: "Contact",
    contactTitle: { text: "Shall we build", accent: "something together?" },
    contactText:
      "I'm open to job opportunities, freelance work and good conversations about technology. I'll get back to you as soon as I can.",
    footer: "Built with Next.js.",
    photoAlt: "Photo of Anderson Mendes de Souza",
    backToTop: "Back to top ↑",
  },
};
