import { projectMeta, type Content } from "../portfolio";

const summary =
  "Analyste de données avec une expérience concrète en Python, SQL et automatisation avec n8n, je transforme les données en insights exploitables pour l'entreprise.";

export const fr: Content = {
  meta: { description: summary },
  profile: {
    role: "Analyste de données | Solutions d'IA et automatisation",
    headline: { line1: "Je transforme les données", line2: "en", accent: "décisions" },
    summary,
    location: "Curvelo, MG · Brésil",
  },
  nav: [
    { label: "À propos", href: "#sobre" },
    { label: "Parcours", href: "#trajetoria" },
    { label: "Projets", href: "#projetos" },
    { label: "Compétences", href: "#habilidades" },
    { label: "Contact", href: "#contato" },
  ],
  stats: [
    { value: "7+", label: "ans d'expérience" },
    { value: "Python", label: "& SQL" },
    { value: "n8n", label: "automatisation" },
  ],
  about: {
    title: { text: "Des données qui deviennent", accent: "des décisions" },
    paragraphs: [
      "Je suis analyste de données, avec une expérience concrète en Python (Pandas, NumPy, Matplotlib et Streamlit), en SQL (MySQL et PostgreSQL) et en automatisation de processus avec n8n. Je transforme les données en insights exploitables pour l'entreprise.",
      "Je travaille sur l'analyse exploratoire, le nettoyage et la visualisation de données, la création de tableaux de bord et l'automatisation de flux de travail, afin de réduire les tâches opérationnelles manuelles. J'ai une formation en science des données et en intelligence artificielle, et j'utilise l'IA pour travailler plus vite, en validant chaque résultat avec SQL et les statistiques.",
      "Diplômé en analyse et développement de systèmes, j'évolue depuis 2019 dans des environnements business et technologiques. Je suis ouvert à des opportunités en tant qu'analyste de données et à des échanges sur l'analyse de données, l'automatisation et la business intelligence.",
    ],
  },
  experience: [
    {
      role: "Analyste de données",
      org: "Mendes & Souza Marketing Digital",
      period: "nov. 2019 – aujourd'hui",
      place: "Curvelo, MG, Brésil · À distance",
    },
    { role: "Développeur", org: "Freelance", period: "déc. 2026 – aujourd'hui" },
  ],
  education: [
    {
      course: "Diplôme de technologue en analyse et développement de systèmes",
      org: "Grupo Projeção",
      area: "Technologies de l'information",
    },
  ],
  languages: [
    { name: "Portugais", level: "Langue maternelle" },
    { name: "Anglais", level: "Compétence professionnelle limitée" },
    { name: "Français", level: "Compétence professionnelle limitée" },
  ],
  projects: [
    {
      ...projectMeta.superrh,
      description:
        "Un projet réel, construit de zéro pour une chaîne de magasins à Brasília : une plateforme de recrutement avec vivier de talents, offres d'emploi et processus de sélection par magasin, et analyse de CV par IA. La décision finale revient toujours à un humain.",
      highlights: [
        "Isolation des données entre magasins garantie dans la base (Row Level Security)",
        "CV en PDF, Word ou photo lus par l'IA et comparés à l'offre",
        "Réception automatique par e-mail avec n8n",
        "Plus de 350 tests automatisés",
        "En phase finale de tests, avec des données fictives",
      ],
    },
    {
      ...projectMeta.marketing,
      description:
        "Tableau de bord de performance marketing sur des données e-commerce GA4 réelles (échantillon public de Google) : un pipeline SQL et Python mène les données de BigQuery à une vue interactive des revenus, du ROAS, du CPA et de l'entonnoir.",
      highlights: [
        "Trafic, entonnoir et revenus réels ; dépenses média simulées et toujours signalées",
        "Indicateurs recalculés à partir des totaux de la période, jamais de moyennes de moyennes",
        "Filtres par période et par canal, comparaison avec la période précédente",
        "Trois langues et trois modes d'affichage",
        "Tests en Python et TypeScript",
      ],
    },
    {
      ...projectMeta.portfolio,
      title: "Ce portfolio",
      description:
        "Site personnel avec fond animé, typographie éditoriale et composants en verre, développé avec Next.js et publié sur Vercel.",
      highlights: [
        "Disponible en portugais, anglais et français",
        "Fond aurore en CSS pur",
        "Animations qui respectent reduced motion",
        "Polices locales optimisées",
      ],
    },
  ],
  skills: [
    {
      title: "Analyse de données",
      text: "Analyse exploratoire, nettoyage et visualisation avec Pandas, NumPy et Matplotlib, et requêtes SQL avancées sur MySQL et PostgreSQL.",
      icon: "chart",
    },
    {
      title: "Automatisation des processus",
      text: "Workflows n8n et scripts Python qui éliminent les tâches répétitives et réduisent le travail manuel.",
      icon: "magic",
    },
    {
      title: "Tableaux de bord & apps de données",
      text: "Tableaux de bord et applications interactives avec Streamlit pour présenter les résultats clairement.",
      icon: "code",
    },
    {
      title: "IA appliquée",
      text: "Formation en science des données et en IA : j'utilise l'IA pour accélérer mon travail, en validant chaque résultat avec SQL et les statistiques.",
      icon: "cpu",
    },
  ],
  ui: {
    navAria: "Principale",
    letsTalk: "Discutons",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    languageAria: "Langue",
    available: "Ouvert aux opportunités · à distance, hybride ou sur site",
    hello: "Bonjour, je suis",
    viewProjects: "Voir les projets",
    getInTouch: "Me contacter",
    aboutEyebrow: "À propos",
    journeyEyebrow: "Parcours",
    journeyTitle: { text: "Expérience et", accent: "formation" },
    experienceLabel: "Expérience",
    educationLabel: "Formation",
    languagesLabel: "Langues",
    projectsEyebrow: "Projets",
    projectsTitle: { text: "Ce que j'ai", accent: "construit" },
    projectsDescription:
      "Des projets concrets où j'ai appliqué Python, les données, l'automatisation et l'IA pour résoudre de vrais problèmes.",
    technologiesAria: "Technologies",
    code: "Code",
    viewLive: "Voir en ligne",
    skillsEyebrow: "Compétences",
    skillsTitle: { text: "Ce que je", accent: "fais" },
    toolsAria: "Outils",
    contactEyebrow: "Contact",
    contactTitle: { text: "Et si on construisait", accent: "quelque chose ensemble ?" },
    contactText:
      "Je suis ouvert aux opportunités, aux missions freelance et aux bonnes discussions sur la technologie. Je vous répondrai dès que possible.",
    footer: "Fait avec Next.js.",
    photoAlt: "Photo d'Anderson Mendes de Souza",
    backToTop: "Retour en haut ↑",
  },
};
