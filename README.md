# Renan Fochetto - Portfolio

English | [Português](./README.pt-BR.md) | [Español](./README.es.md)

<p>
  <a href="https://nextjs.org/"><img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-0A0A0A?logo=next.js"></a>
  <a href="https://react.dev/"><img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?logo=react"></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white"></a>
  <a href="./LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-22C55E"></a>
</p>

Production-ready personal portfolio built with Next.js App Router, focused on performance, accessibility, SEO, and UX.

**Live**: `https://renanfochetto.dev`

## ✨ Why this project stands out

- Multilingual experience: `en`, `pt`, `es`
- Theme system with persistent light/dark preference
- Interactive Tech Constellation (canvas + keyboard-friendly fallback list)
- Custom error pages: `not-found`, `error`, and `global-error`
- Privacy-friendly analytics with Umami (production only)
- Technical SEO setup (`robots`, `sitemap`, locale-aware metadata)
- Security headers and CSP configured in `next.config.mjs`

## 🛠️ Tech stack

- `next@16.2.1`
- `react@19.2.0` + `react-dom@19.2.0`
- `typescript@^5`
- `tailwindcss@^4.1.9`
- `next-themes`
- `lucide-react`
- local fonts via `next/font/local` (`Space Grotesk`, `JetBrains Mono`)

## 🎨 Visual identity notes

The interface follows a dual-accent identity across themes:

- light mode uses a warm red accent
- dark mode uses a cyan accent
- minimal, high-contrast cards with subtle glow and motion

## 🗂️ Project structure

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

## 🚀 Getting started

Prerequisite: a Node.js version compatible with Next.js 16.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## 🔐 Environment variables

These variables are optional and only required to enable analytics:

- `NEXT_PUBLIC_UMAMI_URL`
- `NEXT_PUBLIC_UMAMI_WEBSITE_ID`

If they are missing, the app still runs normally and does not inject Umami.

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

## 🌍 i18n and routing

- supported locales: `en`, `pt`, `es`
- i18n config: `config/i18n-config.ts`
- translation/content source: `lib/i18n.ts`
- root locale redirect based on `Accept-Language`: `proxy.ts`

Current behavior:

- `/` redirects to `/{locale}`
- internal default locale is `en`

## ♿ SEO, security, and accessibility

Implemented in the codebase:

- `app/robots.ts`
- `app/sitemap.ts` with locale alternates
- locale-aware metadata in `app/[locale]/layout.tsx`
- CSP + security headers in `next.config.mjs`
- `public/.well-known/security.txt`
- skip link, ARIA attributes, keyboard support, and reduced-motion handling

## ☁️ Deploy

This project is ready for Node.js hosting using:

```bash
npm run build
npm run start
```

## 📄 License

MIT License. See `LICENSE`.

## 🤝 Contact

- Website: `https://renanfochetto.dev`
- Email: `self@renanfochetto.dev`
- GitHub: `https://github.com/renanfochetto`
- LinkedIn: `https://linkedin.com/in/renanfochetto`
