import type { ReactNode } from "react";
import { ArrowRightIcon } from "./icons";

export function AuraBackground() {
  return (
    <div className="aura" aria-hidden="true">
      <div className="aura__blob aura__blob--1" />
      <div className="aura__blob aura__blob--2" />
      <div className="aura__blob aura__blob--3" />
      <div className="aura__arc" />
      <div className="aura__grain" />
    </div>
  );
}

export function GlowButton({
  href,
  children,
  icon,
  external,
}: {
  href: string;
  children: ReactNode;
  icon: ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className="button-glow"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="button-glow__border" aria-hidden="true" />
      <span className="button-glow__inner" aria-hidden="true" />
      <span className="button-glow__row">
        <span className="button-glow__icon text-sm text-white">{icon}</span>
        <span className="whitespace-nowrap text-base tracking-tight">{children}</span>
        <span className="button-glow__arrow text-xs" aria-hidden="true">
          <ArrowRightIcon />
        </span>
      </span>
    </a>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
}) {
  return (
    <div className="reveal mb-12 max-w-2xl">
      <span className="eyebrow">{eyebrow}</span>
      <h2 id={id} className="mt-3 text-4xl font-medium leading-[1.08] tracking-tight text-white md:text-[2.75rem]">
        {title}
      </h2>
      {description && <p className="mt-4 text-lg leading-relaxed text-copy">{description}</p>}
    </div>
  );
}

/** Palavra em destaque na fonte serifada itálica, como nos títulos da referência. */
export function Serif({ children }: { children: ReactNode }) {
  return <span className="font-display italic font-normal text-gradient-accent pr-1">{children}</span>;
}
