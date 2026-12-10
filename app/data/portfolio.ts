// Todo o conteúdo do portfólio fica aqui: edite este arquivo para trocar textos,
// projetos e links sem mexer nos componentes.
// Itens marcados com "TODO" são provisórios e precisam do seu conteúdo real.

export type IconName = "code" | "cpu" | "chart" | "magic";

export const profile = {
  name: "Anderson Mendes de Souza",
  initials: "AM",
  role: "Analista de Dados",
  // Linha 1, linha 2 e a palavra em destaque (serifada) no fim da linha 2.
  headline: { line1: "Transformo dados", line2: "em", accent: "decisões" },
  summary:
    "Analista de Dados com experiência prática em Python, SQL e automação com N8N, transformando dados em insights acionáveis para o negócio.",
  location: "Curvelo, MG · Brasil",
  email: "mendes.ams@gmail.com",
  available: true,
};

export const socials = [
  { label: "GitHub", href: "https://github.com/andersonmsouza", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/anderson-mendes-souza-python/", icon: "linkedin" },
] as const;

export const nav = [
  { label: "Sobre", href: "#sobre" },
  { label: "Trajetória", href: "#trajetoria" },
  { label: "Projetos", href: "#projetos" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Contato", href: "#contato" },
];

export const stats = [
  { value: "7+", label: "anos de experiência" },
  { value: "Python", label: "& SQL" },
  { value: "N8N", label: "automação" },
];

// Traduzido do resumo do LinkedIn.
export const about = {
  title: { text: "Dados que viram", accent: "decisões de negócio" },
  paragraphs: [
    "Sou Analista de Dados com experiência prática em Python (Pandas, NumPy, Matplotlib e Streamlit), SQL (MySQL e PostgreSQL) e automação de processos com N8N, transformando dados em insights acionáveis para o negócio.",
    "Atuo em análise exploratória, tratamento e visualização de dados, construção de dashboards e automação de fluxos de trabalho, reduzindo o esforço operacional manual. Tenho base em Ciência de Dados e Inteligência Artificial, e uso IA para trabalhar mais rápido, validando cada resultado com SQL e estatística.",
    "Sou formado em Análise e Desenvolvimento de Sistemas, com experiência desde 2019 em ambientes de negócios e tecnologia. Estou aberto a oportunidades como Analista de Dados e a conversas sobre Análise de Dados, Automação e Business Intelligence.",
  ],
};

export const experience = [
  {
    role: "Analista de Dados",
    org: "Mendes & Souza Marketing Digital",
    period: "nov. 2019 – atual",
    place: "Curvelo, MG",
  },
  {
    role: "Desenvolvedor",
    org: "Freelancer",
    period: undefined as string | undefined,
    place: undefined as string | undefined,
  },
];

export const education = [
  {
    course: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    org: "Grupo Projeção",
    area: "Tecnologia da Informação",
  },
];

export const languages = [
  { name: "Português", level: "Nativo" },
  { name: "Inglês", level: "Profissional limitado" },
  { name: "Francês", level: "Profissional limitado" },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  icon: IconName;
  repo?: string;
  demo?: string;
  highlights: string[];
};

export const projects: Project[] = [
  {
    title: "CV Analyser",
    description:
      "Analisador de currículos com IA: lê PDFs de candidatos e gera resumo estruturado, nota de 0 a 10 e parecer crítico frente a uma vaga, com ranking dos candidatos.",
    tags: ["Python", "Groq LLM", "Streamlit", "SQLite", "PyMuPDF"],
    icon: "cpu",
    highlights: [
      "Notas em JSON mode com validação",
      "Ranking interativo com AgGrid",
      "Importação opcional do Google Drive",
    ],
    repo: undefined, // TODO: link do GitHub
  },
  {
    title: "Analisador de CV (Web)",
    description:
      "Versão web do analisador de currículos, construída com Next.js e Tailwind CSS para rodar direto no navegador.", // TODO
    tags: ["Next.js", "React", "TypeScript", "Tailwind"],
    icon: "code",
    highlights: ["Interface responsiva", "App Router do Next.js", "Pronto para deploy na Vercel"],
  },
  {
    title: "Este portfólio",
    description:
      "Site pessoal com fundo animado, tipografia editorial e componentes em vidro, feito em Next.js e publicado na Vercel.",
    tags: ["Next.js 16", "React 19", "Tailwind 4"],
    icon: "magic",
    highlights: ["Fundo aurora em CSS puro", "Animações que respeitam reduced motion", "Fontes locais otimizadas"],
  },
];

export const skills: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Análise de Dados",
    text: "Análise exploratória, tratamento e visualização com Pandas, NumPy e Matplotlib, e consultas SQL avançadas em MySQL e PostgreSQL.",
    icon: "chart",
  },
  {
    title: "Automação de Processos",
    text: "Fluxos no N8N e scripts Python que eliminam tarefas repetitivas e reduzem trabalho manual.",
    icon: "magic",
  },
  {
    title: "Dashboards & Apps de Dados",
    text: "Dashboards e aplicações interativas com Streamlit para apresentar resultados de forma clara.",
    icon: "code",
  },
  {
    title: "IA Aplicada",
    text: "Base em Ciência de Dados e IA: uso IA para acelerar o trabalho, validando cada resultado com SQL e estatística.",
    icon: "cpu",
  },
];

export const tools = [
  "Python",
  "SQL",
  "MySQL",
  "PostgreSQL",
  "Pandas",
  "NumPy",
  "Matplotlib",
  "Streamlit",
  "N8N",
  "Git & GitHub",
  "LLM APIs",
];
