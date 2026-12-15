import { projectMeta, type Content } from "../portfolio";

const summary =
  "Analista de Dados com experiência prática em Python, SQL e automação com N8N, transformando dados em insights acionáveis para o negócio.";

export const pt: Content = {
  meta: { description: summary },
  profile: {
    role: "Analista de Dados",
    headline: { line1: "Transformo dados", line2: "em", accent: "decisões" },
    summary,
    location: "Curvelo, MG · Brasil",
  },
  nav: [
    { label: "Sobre", href: "#sobre" },
    { label: "Trajetória", href: "#trajetoria" },
    { label: "Projetos", href: "#projetos" },
    { label: "Habilidades", href: "#habilidades" },
    { label: "Contato", href: "#contato" },
  ],
  stats: [
    { value: "7+", label: "anos de experiência" },
    { value: "Python", label: "& SQL" },
    { value: "N8N", label: "automação" },
  ],
  about: {
    title: { text: "Dados que viram", accent: "decisões de negócio" },
    paragraphs: [
      "Sou Analista de Dados com experiência prática em Python (Pandas, NumPy, Matplotlib e Streamlit), SQL (MySQL e PostgreSQL) e automação de processos com N8N, transformando dados em insights acionáveis para o negócio.",
      "Atuo em análise exploratória, tratamento e visualização de dados, construção de dashboards e automação de fluxos de trabalho, reduzindo o esforço operacional manual. Tenho base em Ciência de Dados e Inteligência Artificial, e uso IA para trabalhar mais rápido, validando cada resultado com SQL e estatística.",
      "Sou formado em Análise e Desenvolvimento de Sistemas, com experiência desde 2019 em ambientes de negócios e tecnologia. Estou aberto a oportunidades como Analista de Dados e a conversas sobre Análise de Dados, Automação e Business Intelligence.",
    ],
  },
  experience: [
    { role: "Analista de Dados", org: "Mendes & Souza Marketing Digital", period: "nov. 2019 – atual", place: "Curvelo, MG" },
    { role: "Desenvolvedor", org: "Freelancer" },
  ],
  education: [
    {
      course: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
      org: "Grupo Projeção",
      area: "Tecnologia da Informação",
    },
  ],
  languages: [
    { name: "Português", level: "Nativo" },
    { name: "Inglês", level: "Profissional limitado" },
    { name: "Francês", level: "Profissional limitado" },
  ],
  projects: [
    {
      ...projectMeta.superrh,
      description:
        "Projeto real, construído do zero para uma rede de supermercados do DF: plataforma de recrutamento com banco de talentos, vagas e processos seletivos por loja e análise de currículos com IA. A decisão final é sempre humana.",
      highlights: [
        "Isolamento entre lojas garantido no banco (Row Level Security)",
        "Currículos em PDF, Word e foto lidos por IA e comparados com a vaga",
        "Recebimento automático por e-mail com N8N",
        "Mais de 350 testes automáticos",
      ],
    },
    {
      ...projectMeta.portfolio,
      title: "Este portfólio",
      description:
        "Site pessoal com fundo animado, tipografia editorial e componentes em vidro, feito em Next.js e publicado na Vercel.",
      highlights: [
        "Disponível em português, inglês e francês",
        "Fundo aurora em CSS puro",
        "Animações que respeitam reduced motion",
        "Fontes locais otimizadas",
      ],
    },
  ],
  skills: [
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
  ],
  ui: {
    navAria: "Principal",
    letsTalk: "Vamos conversar",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    languageAria: "Idioma",
    available: "Disponível para novos projetos",
    hello: "Olá, sou",
    viewProjects: "Ver projetos",
    getInTouch: "Entrar em contato",
    aboutEyebrow: "Sobre mim",
    journeyEyebrow: "Trajetória",
    journeyTitle: { text: "Experiência e", accent: "formação" },
    experienceLabel: "Experiência",
    educationLabel: "Formação",
    languagesLabel: "Idiomas",
    projectsEyebrow: "Projetos",
    projectsTitle: { text: "Coisas que", accent: "construí" },
    projectsDescription: "Projetos práticos em que apliquei Python, dados, automação e IA para resolver problemas concretos.",
    technologiesAria: "Tecnologias",
    code: "Código",
    viewLive: "Ver online",
    skillsEyebrow: "Habilidades",
    skillsTitle: { text: "O que eu", accent: "faço" },
    toolsAria: "Ferramentas",
    contactEyebrow: "Contato",
    contactTitle: { text: "Vamos construir", accent: "algo juntos?" },
    contactText:
      "Estou aberto a oportunidades, freelas e boas conversas sobre tecnologia. Responderei o mais rápido possível.",
    footer: "Feito com Next.js.",
    photoAlt: "Foto de Anderson Mendes de Souza",
    backToTop: "Voltar ao topo ↑",
  },
};
