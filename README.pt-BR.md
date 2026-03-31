# Renan Fochetto - Portfolio

[English](./README.md) | Português | [Español](./README.es.md)

<p>
  <a href="https://nextjs.org/"><img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-0A0A0A?logo=next.js"></a>
  <a href="https://react.dev/"><img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?logo=react"></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white"></a>
  <a href="./LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-22C55E"></a>
</p>

Portfólio pessoal pronto para produção, construído com Next.js App Router e focado em performance, acessibilidade, SEO e UX.

**Site**: `https://renanfochetto.dev`

## ✨ Por que este projeto se destaca

- Experiência multilíngue: `en`, `pt`, `es`
- Sistema de tema com preferência persistente entre modo claro e escuro
- Constelação de Tecnologias interativa (canvas + lista acessível por teclado)
- Páginas de erro customizadas: `not-found`, `error` e `global-error`
- Analytics com Umami (somente em produção)
- SEO técnico (`robots`, `sitemap`, metadata por locale)
- Headers de segurança e CSP configurados em `next.config.mjs`

## 🛠️ Tecnologias

- `next@16.2.1`
- `react@19.2.0` + `react-dom@19.2.0`
- `typescript@^5`
- `tailwindcss@^4.1.9`
- `next-themes`
- `lucide-react`
- fontes locais via `next/font/local` (`Space Grotesk`, `JetBrains Mono`)

## 🎨 Notas de identidade visual

A interface segue uma identidade visual com dois acentos entre os temas:

- o modo claro usa um acento vermelho quente
- o modo escuro usa um acento cyan
- cartões minimalistas com alto contraste, glow sutil e movimento leve

## 🗂️ Estrutura do projeto

```text
renanfochetto-new-portifolio/
├── app/
│   ├── [locale]/
│   ├── global-error.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── analytics/
│   ├── layout/
│   ├── providers/
│   ├── sections/
│   └── ui/
├── config/
├── data/
├── hooks/
├── lib/
├── public/
│   ├── .well-known/security.txt
│   ├── fonts/
│   ├── icons/
│   └── humans.txt
├── proxy.ts
└── next.config.mjs
```

## 🚀 Como rodar

Pré-requisito: versão do Node.js compatível com Next.js 16.

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## 🔐 Variáveis de ambiente

Estas variáveis são opcionais e necessárias apenas para habilitar o analytics:

- `NEXT_PUBLIC_UMAMI_URL`
- `NEXT_PUBLIC_UMAMI_WEBSITE_ID`

Se estiverem ausentes, a aplicação funciona normalmente sem carregar o script do Umami.

## 📜 Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run lint:fix
npm run lint:a11y
npm run optimize-svgs
```

## 🌍 i18n e roteamento

- idiomas suportados: `en`, `pt`, `es`
- configuração i18n: `config/i18n-config.ts`
- fonte de conteúdo/traduções: `lib/i18n.ts`
- redirecionamento da raiz por `Accept-Language`: `proxy.ts`

Comportamento atual:

- `/` redireciona para `/{locale}`
- locale padrão interno: `en`

## ♿ SEO, segurança e acessibilidade

Implementado no código:

- `app/robots.ts`
- `app/sitemap.ts` com alternates por idioma
- metadata por locale em `app/[locale]/layout.tsx`
- CSP + security headers em `next.config.mjs`
- `public/.well-known/security.txt`
- skip link, atributos ARIA, suporte a teclado e tratamento de reduced motion

## ☁️ Deploy

Projeto pronto para hospedagem Node.js usando:

```bash
npm run build
npm run start
```

## 📄 Licença

MIT License. Veja `LICENSE`.

## 🤝 Contato

- Site: `https://renanfochetto.dev`
- Email: `self@renanfochetto.dev`
- GitHub: `https://github.com/renanfochetto`
- LinkedIn: `https://linkedin.com/in/renanfochetto`

