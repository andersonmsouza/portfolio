import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { getContent } from "../data/content";
import { hasLocale, identity, localeMeta, localePath, locales, siteUrl } from "../data/portfolio";
import "../globals.css";

// Fontes locais (licença OFL) — mesmas do design system de referência.
const inter = localFont({
  src: [
    { path: "../fonts/inter-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/inter-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/inter-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const instrument = localFont({
  src: [
    { path: "../fonts/instrument-serif-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/instrument-serif-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getContent(lang);
  const title = `${identity.name} — ${t.profile.role}`;
  return {
    metadataBase: siteUrl,
    title,
    description: t.meta.description,
    alternates: {
      canonical: localePath(lang),
      languages: {
        ...Object.fromEntries(locales.map((l) => [localeMeta[l].htmlLang, localePath(l)])),
        "x-default": "/",
      },
    },
    openGraph: {
      title,
      description: t.meta.description,
      url: localePath(lang),
      siteName: identity.name,
      locale: localeMeta[lang].ogLocale,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => localeMeta[l].ogLocale),
      type: "website",
      // Gerada por scripts/og-image.mjs (rode de novo se mudar foto, cargo ou frase de destaque).
      images: [{ url: `/og/${lang}.jpg`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: t.meta.description,
      images: [`/og/${lang}.jpg`],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#050505",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={localeMeta[lang].htmlLang}
      suppressHydrationWarning
      className={`${inter.variable} ${instrument.variable} h-full antialiased`}
    >
      <head>
        {/* Marca que há JS para ativar as animações de entrada sem esconder conteúdo sem JS. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
