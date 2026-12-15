"use client";

import { useEffect, useState } from "react";
import { identity, localeMeta, localePath, locales, type Content, type Locale } from "@/app/data/portfolio";

/** Grava a escolha de idioma (lida pelo proxy.ts) para a página inicial não redirecionar mais. */
const rememberLocale = (l: Locale) => {
  document.cookie = `lang=${l}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
};

function LanguageSwitcher({ current, label, className = "" }: { current: Locale; label: string; className?: string }) {
  return (
    <ul className={`flex items-center gap-1 text-sm font-medium ${className}`} aria-label={label}>
      {locales.map((l) => {
        const active = l === current;
        return (
          <li key={l}>
            <a
              // Português aponta para /pt, que grava a escolha no servidor e leva para "/" (funciona sem JS).
              href={l === "pt" ? "/pt" : localePath(l)}
              onClick={() => rememberLocale(l)}
              hrefLang={localeMeta[l].htmlLang}
              lang={localeMeta[l].htmlLang}
              title={localeMeta[l].name}
              aria-label={localeMeta[l].name}
              aria-current={active ? "page" : undefined}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                active ? "bg-white/10 text-white" : "text-white/55 hover:text-white"
              }`}
            >
              {localeMeta[l].short}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Header({ locale, nav, ui }: { locale: Locale; nav: Content["nav"]; ui: Content["ui"] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "border-b border-[color-mix(in_srgb,var(--ui-accent)_12%,transparent)] bg-[#060608]/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6" aria-label={ui.navAria}>
        <a href="#topo" className="flex items-center gap-2.5 font-medium tracking-tight text-white">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-b from-accent-light to-accent-dark text-xs font-semibold text-[#050505]">
            {identity.initials}
          </span>
          <span>{identity.name}</span>
        </a>

        <ul className="hidden items-center gap-7 xl:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-[0.9375rem] font-medium text-white/75 transition-colors hover:text-white">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 xl:flex">
          <LanguageSwitcher current={locale} label={ui.languageAria} />
          <a href="#contato" className="button-ghost py-2! text-sm">
            {ui.letsTalk}
          </a>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white xl:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? ui.closeMenu : ui.openMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-4" aria-hidden="true">
            <span className={`absolute left-0 h-px w-4 bg-current transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-px w-4 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-px w-4 bg-current transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>

      {open && (
        <div id="menu-mobile" className="px-6 pb-6 xl:hidden">
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-lg text-white/85 hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <LanguageSwitcher current={locale} label={ui.languageAria} className="mt-4 px-1" />
        </div>
      )}
    </header>
  );
}
