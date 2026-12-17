// Dados que não mudam entre idiomas (nome, links, tecnologias) e os tipos do conteúdo.
// Os textos de cada idioma ficam em app/data/locales/{pt,en,fr}.ts:
// ao editar um texto, lembre-se de atualizar as três versões.

export type IconName = "code" | "cpu" | "chart" | "magic";

export const locales = ["pt", "en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Caminho da página inicial de cada idioma (o português fica na raiz). */
export const localePath = (locale: Locale) => (locale === defaultLocale ? "/" : `/${locale}`);

export const localeMeta: Record<Locale, { short: string; name: string; htmlLang: string; ogLocale: string }> = {
  pt: { short: "PT", name: "Português", htmlLang: "pt-BR", ogLocale: "pt_BR" },
  en: { short: "EN", name: "English", htmlLang: "en", ogLocale: "en_US" },
  fr: { short: "FR", name: "Français", htmlLang: "fr", ogLocale: "fr_FR" },
};

/**
 * Endereço público do site, usado para gerar links completos (hreflang, canonical, Open Graph).
 * Na Vercel, VERCEL_PROJECT_PRODUCTION_URL traz o domínio de produção sozinho; se um dia
 * você ligar um domínio próprio, ele passa a valer sem mexer aqui.
 */
export const siteUrl = new URL(
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://portfolio-eta-ivory-47.vercel.app",
);

export const identity = {
  name: "Anderson Mendes de Souza",
  initials: "AM",
  email: "mendes.ams@gmail.com",
  available: true,
};

export const socials = [
  { label: "GitHub", href: "https://github.com/andersonmsouza", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/anderson-mendes-souza-python/", icon: "linkedin" },
] as const;

export const tools = [
  "Python",
  "SQL",
  "MySQL",
  "PostgreSQL",
  "Pandas",
  "NumPy",
  "Matplotlib",
  "Streamlit",
  "n8n",
  "Next.js",
  "TypeScript",
  "Supabase",
  "FastAPI",
  "Git & GitHub",
  "LLM APIs",
];

/** Parte técnica dos projetos; descrição e destaques vêm de cada idioma. */
export const projectMeta = {
  superrh: {
    title: "SuperRH Intelligence",
    tags: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Python", "FastAPI", "n8n", "IA"],
    icon: "chart" as IconName,
    repo: "https://github.com/andersonmsouza/superrh-intelligence",
    demo: "https://superrh-intelligence-flame.vercel.app",
  },
  marketing: {
    title: "Marketing Analytics Dashboard",
    tags: ["Python", "SQL", "BigQuery", "Pandas", "Next.js", "TypeScript", "Recharts"],
    icon: "chart" as IconName,
    repo: "https://github.com/andersonmsouza/marketing-analytics-dashboard",
    demo: "https://marketing-analytics-dashboard-one.vercel.app",
  },
  portfolio: {
    tags: ["Next.js 16", "React 19", "Tailwind 4"],
    icon: "magic" as IconName,
  },
};

/** Título com uma parte final em destaque (fonte serifada). */
export type Accented = { text: string; accent: string };

export type Project = {
  title: string;
  description: string;
  tags: string[];
  icon: IconName;
  repo?: string;
  demo?: string;
  highlights: string[];
};

export type Content = {
  meta: { description: string };
  profile: {
    role: string;
    headline: { line1: string; line2: string; accent: string };
    summary: string;
    location: string;
  };
  nav: { label: string; href: string }[];
  stats: { value: string; label: string }[];
  about: { title: Accented; paragraphs: string[] };
  experience: { role: string; org: string; period?: string; place?: string }[];
  education: { course: string; org: string; area: string }[];
  languages: { name: string; level: string }[];
  projects: Project[];
  skills: { title: string; text: string; icon: IconName }[];
  ui: {
    navAria: string;
    letsTalk: string;
    openMenu: string;
    closeMenu: string;
    languageAria: string;
    available: string;
    hello: string;
    viewProjects: string;
    getInTouch: string;
    aboutEyebrow: string;
    journeyEyebrow: string;
    journeyTitle: Accented;
    experienceLabel: string;
    educationLabel: string;
    languagesLabel: string;
    projectsEyebrow: string;
    projectsTitle: Accented;
    projectsDescription: string;
    technologiesAria: string;
    code: string;
    viewLive: string;
    skillsEyebrow: string;
    skillsTitle: Accented;
    toolsAria: string;
    contactEyebrow: string;
    contactTitle: Accented;
    contactText: string;
    footer: string;
    photoAlt: string;
    backToTop: string;
  };
};
