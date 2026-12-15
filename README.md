# Portfólio

Site pessoal em **Next.js 16 + React 19 + Tailwind CSS 4**, com visual escuro, fundo aurora animado,
tipografia Inter + Instrument Serif e cards em vidro — inspirado no design system de referência
em `asimov-design-system/` (pasta local, ignorada pelo git).

## Idiomas

O site existe em português (`/`), inglês (`/en`) e francês (`/fr`), com seletor de idioma no topo.
Na página inicial (`/`) o idioma é automático (`proxy.ts`): a escolha feita no seletor (cookie `lang`)
vence; senão o idioma do navegador decide (inglês ou francês redirecionam; outros idiomas vão para o inglês;
sem preferência, fica o português). `/pt` grava a escolha do português e leva para `/`.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção (o mesmo que a Vercel executa)
npm run lint
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Textos em cada idioma | `app/data/locales/pt.ts`, `en.ts`, `fr.ts` (edite os três) |
| Nome, e-mail, links, ferramentas, tags dos projetos | `app/data/portfolio.ts` |
| Cores de acento (tema) | `app/globals.css` → variáveis `--ui-accent*` em `:root` |
| Seções da página | `app/[lang]/page.tsx` |
| Componentes (botão, header, fundo, ícones) | `app/components/` |
| Fontes locais | `app/fonts/` (licença OFL) |
| Foto | `app/assets/anderson-mendes.jpg` |
| Imagem de prévia ao compartilhar o link | `public/og/*.jpg`, gerada com `node scripts/og-image.mjs` (precisa do Chrome) |

## Deploy na Vercel

1. Suba o repositório para o GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório — o framework Next.js é detectado sozinho.
3. Nenhuma variável de ambiente é necessária.
