import Image from "next/image";
import { notFound } from "next/navigation";
import photo from "../assets/anderson-mendes.jpg";
import { getContent } from "../data/content";
import { hasLocale, identity, socials, tools } from "../data/portfolio";
import { Header } from "../components/Header";
import { ScrollReveal } from "../components/ScrollReveal";
import { AuraBackground, GlowButton, SectionHeading, Serif } from "../components/ui";
import {
  ArrowUpRightIcon,
  CheckIcon,
  GithubIcon,
  Icon,
  LinkedinIcon,
  MailIcon,
} from "../components/icons";

const socialIcon = { github: GithubIcon, linkedin: LinkedinIcon } as const;

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { profile, stats, about, experience, education, languages, projects, skills, nav, ui } = getContent(lang);

  return (
    <>
      <AuraBackground />
      <Header locale={lang} nav={nav} ui={ui} />
      <ScrollReveal />

      <main id="topo" className="relative z-10">
        {/* ---------------- Hero ---------------- */}
        <section className="flex min-h-svh items-center px-6 pb-20 pt-32" aria-labelledby="hero-title">
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
            {identity.available && (
              <span className="hero-in chip mb-8 gap-2">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-light" />
                </span>
                {ui.available}
              </span>
            )}

            <h1
              id="hero-title"
              className="hero-in text-[clamp(2.5rem,7vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.035em]"
              style={{ "--hero-delay": "80ms" } as React.CSSProperties}
            >
              <span className="block text-white">{profile.headline.line1}</span>
              <span className="text-gradient-silver block">
                {profile.headline.line2} <Serif>{profile.headline.accent}</Serif>
              </span>
            </h1>

            <p
              className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-copy"
              style={{ "--hero-delay": "160ms" } as React.CSSProperties}
            >
              {ui.hello} <strong className="font-medium text-white">{identity.name}</strong>.{" "}
              {profile.summary}
            </p>

            <div
              className="hero-in mt-10 flex flex-col items-center gap-4 sm:flex-row"
              style={{ "--hero-delay": "240ms" } as React.CSSProperties}
            >
              <GlowButton href="#projetos" icon={<ArrowUpRightIcon />}>
                {ui.viewProjects}
              </GlowButton>
              <a href="#contato" className="button-ghost">
                <MailIcon className="text-lg" /> {ui.getInTouch}
              </a>
            </div>

            <dl
              className="hero-in mt-16 grid w-full max-w-2xl grid-cols-3 divide-x divide-white/5 rounded-2xl border border-white/5 bg-white/[0.02]"
              style={{ "--hero-delay": "320ms" } as React.CSSProperties}
            >
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse gap-1 px-4 py-5">
                  <dt className="text-xs text-muted sm:text-sm">{s.label}</dt>
                  <dd className="text-xl font-medium tracking-tight text-white sm:text-2xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------------- Sobre ---------------- */}
        <section id="sobre" className="px-6 py-24 md:py-32" aria-labelledby="sobre-title">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1.1fr_1fr]">
            <div>
              <SectionHeading
                id="sobre-title"
                eyebrow={ui.aboutEyebrow}
                title={
                  <>
                    {about.title.text} <Serif>{about.title.accent}</Serif>
                  </>
                }
              />
              <div className="reveal space-y-5 text-lg leading-relaxed text-copy">
                {about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            <div className="reveal media-card" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
              <div className="media-card__beam" />
              <div className="media-card__glow" />
              <div className="media-card__dots" />
              <div className="media-card__inner p-8">
                <div className="mx-auto aspect-square w-40 overflow-hidden rounded-full border border-white/10 bg-gradient-to-b from-accent-light/25 to-transparent shadow-[0_0_40px_-8px_var(--ui-accent)] ring-1 ring-accent/30 ring-offset-4 ring-offset-[#050505]">
                  <Image
                    src={photo}
                    alt={ui.photoAlt}
                    sizes="160px"
                    placeholder="blur"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-6 text-center text-xl font-medium tracking-tight text-white">{identity.name}</p>
                <p className="mt-1 text-center text-sm text-copy">{profile.role}</p>
                <p className="text-center text-sm text-muted">{profile.location}</p>
                <ul className="mt-6 flex flex-wrap justify-center gap-2">
                  {tools.slice(0, 6).map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Trajetória ---------------- */}
        <section id="trajetoria" className="px-6 py-24 md:py-32" aria-labelledby="trajetoria-title">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              id="trajetoria-title"
              eyebrow={ui.journeyEyebrow}
              title={
                <>
                  {ui.journeyTitle.text} <Serif>{ui.journeyTitle.accent}</Serif>
                </>
              }
            />

            <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
              {/* Experiência em linha do tempo */}
              <div className="reveal trail-card flex-col gap-0">
                <h3 className="eyebrow">{ui.experienceLabel}</h3>
                <ol className="mt-6 w-full space-y-8 border-l border-white/10 pl-6">
                  {experience.map((e) => (
                    <li key={e.role + e.org} className="relative">
                      <span
                        className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent-light shadow-[0_0_12px_var(--ui-accent)]"
                        aria-hidden="true"
                      />
                      <p className="text-lg font-medium leading-tight text-white">{e.role}</p>
                      <p className="mt-1 text-copy">{e.org}</p>
                      {(e.period || e.place) && (
                        <p className="mt-1 text-sm text-muted">{[e.period, e.place].filter(Boolean).join(" · ")}</p>
                      )}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-col gap-6">
                <div className="reveal trail-card flex-col gap-0" style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
                  <h3 className="eyebrow">{ui.educationLabel}</h3>
                  <ul className="mt-5 space-y-4">
                    {education.map((ed) => (
                      <li key={ed.course}>
                        <p className="text-lg font-medium leading-tight text-white">{ed.course}</p>
                        <p className="mt-1 text-copy">{ed.org}</p>
                        <p className="mt-1 text-sm text-muted">{ed.area}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="reveal trail-card flex-col gap-0" style={{ "--reveal-delay": "180ms" } as React.CSSProperties}>
                  <h3 className="eyebrow">{ui.languagesLabel}</h3>
                  <ul className="mt-5 w-full space-y-3">
                    {languages.map((l) => (
                      <li key={l.name} className="flex items-baseline justify-between gap-4">
                        <span className="font-medium text-white">{l.name}</span>
                        <span className="text-sm text-muted">{l.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Projetos ---------------- */}
        <section id="projetos" className="px-6 py-24 md:py-32" aria-labelledby="projetos-title">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              id="projetos-title"
              eyebrow={ui.projectsEyebrow}
              title={
                <>
                  {ui.projectsTitle.text} <Serif>{ui.projectsTitle.accent}</Serif>
                </>
              }
              description={ui.projectsDescription}
            />

            <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((p, i) => (
                <li
                  key={p.title}
                  className="reveal"
                  style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
                >
                  <article className="media-card h-full">
                    <div className="media-card__beam" />
                    <div className="media-card__glow" />
                    <div className="media-card__dots" />
                    <div className="media-card__inner flex flex-col p-6">
                      <div className="icon-tile">
                        <Icon name={p.icon} />
                      </div>
                      <h3 className="mt-6 text-xl font-medium tracking-tight text-white">{p.title}</h3>
                      <p className="mt-3 leading-relaxed text-copy">{p.description}</p>

                      <ul className="mt-5 space-y-2 text-sm text-muted">
                        {p.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <CheckIcon className="mt-0.5 shrink-0 text-accent-light" /> {h}
                          </li>
                        ))}
                      </ul>

                      <ul className="mt-6 flex flex-wrap gap-2" aria-label={ui.technologiesAria}>
                        {p.tags.map((t) => (
                          <li key={t} className="chip chip--accent">
                            {t}
                          </li>
                        ))}
                      </ul>

                      {(p.repo || p.demo) && (
                        <div className="mt-auto flex gap-4 pt-6 text-sm font-medium">
                          {p.repo && (
                            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-white/80 hover:text-accent-light">
                              <GithubIcon /> {ui.code}
                            </a>
                          )}
                          {p.demo && (
                            <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-white/80 hover:text-accent-light">
                              <ArrowUpRightIcon /> {ui.viewLive}
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- Habilidades ---------------- */}
        <section id="habilidades" className="px-6 py-24 md:py-32" aria-labelledby="habilidades-title">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              id="habilidades-title"
              eyebrow={ui.skillsEyebrow}
              title={
                <>
                  {ui.skillsTitle.text} <Serif>{ui.skillsTitle.accent}</Serif>
                </>
              }
            />

            <ul className="grid gap-5 md:grid-cols-2">
              {skills.map((s, i) => (
                <li key={s.title} className="reveal" style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}>
                  <div className="trail-card">
                    <div className="icon-tile">
                      <Icon name={s.icon} />
                    </div>
                    <div>
                      <h3 className="trail-card__title text-lg font-medium leading-tight text-white transition-colors">{s.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <ul className="reveal mt-10 flex flex-wrap gap-2" aria-label={ui.toolsAria}>
              {tools.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- Contato ---------------- */}
        <section id="contato" className="px-6 py-24 md:py-32" aria-labelledby="contato-title">
          <div className="reveal media-card mx-auto max-w-4xl">
            <div className="media-card__beam" />
            <div className="media-card__glow" />
            <div className="media-card__dots" />
            <div className="media-card__inner flex flex-col items-center px-6 py-16 text-center md:px-16">
              <span className="eyebrow">{ui.contactEyebrow}</span>
              <h2 id="contato-title" className="mt-3 text-4xl font-medium leading-[1.08] tracking-tight text-white md:text-5xl">
                {ui.contactTitle.text} <Serif>{ui.contactTitle.accent}</Serif>
              </h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-copy">
                {ui.contactText}
              </p>
              <div className="mt-10">
                <GlowButton href={`mailto:${identity.email}`} icon={<MailIcon />}>
                  {identity.email}
                </GlowButton>
              </div>
              <ul className="mt-8 flex gap-3">
                {socials.map((s) => {
                  const C = socialIcon[s.icon];
                  return (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="grid h-11 w-11 place-items-center rounded-full border border-white/10 text-xl text-white/75 transition-colors hover:border-accent/40 hover:text-accent-light"
                      >
                        <C />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/5 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-muted sm:flex-row">
          <p>
            © 2026 {identity.name}. {ui.footer}
          </p>
          <a href="#topo" className="hover:text-white">
            {ui.backToTop}
          </a>
        </div>
      </footer>
    </>
  );
}
