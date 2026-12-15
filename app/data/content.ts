import type { Content, Locale } from "./portfolio";
import { en } from "./locales/en";
import { fr } from "./locales/fr";
import { pt } from "./locales/pt";

const content: Record<Locale, Content> = { pt, en, fr };

export const getContent = (locale: Locale): Content => content[locale];
