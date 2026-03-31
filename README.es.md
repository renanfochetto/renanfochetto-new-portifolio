# Renan Fochetto - Portfolio

[English](./README.md) | [Português](./README.pt-BR.md) | Español

<p>
  <a href="https://nextjs.org/"><img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-0A0A0A?logo=next.js"></a>
  <a href="https://react.dev/"><img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?logo=react"></a>
  <a href="https://www.typescriptlang.org/"><img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white"></a>
  <a href="./LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-22C55E"></a>
</p>

Portafolio personal listo para producción, construido con Next.js App Router y enfocado en performance, accesibilidad, SEO y UX.

**Sitio**: `https://renanfochetto.dev`

## ✨ Por qué este proyecto destaca

- Experiencia multilingüe: `en`, `pt`, `es`
- Sistema de tema con preferencia persistente entre modo claro y oscuro
- Constelación de Tecnologías interactiva (canvas + lista accesible por teclado)
- Páginas de error personalizadas: `not-found`, `error` y `global-error`
- Analytics con Umami (solo en producción)
- SEO técnico (`robots`, `sitemap`, metadata por locale)
- Encabezados de seguridad y CSP configurados en `next.config.mjs`

## 🛠️ Stack

- `next@16.2.1`
- `react@19.2.0` + `react-dom@19.2.0`
- `typescript@^5`
- `tailwindcss@^4.1.9`
- `next-themes`
- `lucide-react`
- fuentes locales vía `next/font/local` (`Space Grotesk`, `JetBrains Mono`)

## 🎨 Notas de identidad visual

La interfaz sigue una identidad visual de doble acento entre temas:

- el modo claro usa un acento rojo cálido
- el modo oscuro usa un acento cyan
- tarjetas minimalistas con alto contraste, glow sutil y movimiento leve

## 🗂️ Estructura del proyecto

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

## 🚀 Como ejecutar

Prerrequisito: versión de Node.js compatible con Next.js 16.

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## 🔐 Variables de entorno

Estas variables son opcionales y solo necesarias para habilitar analytics:

- `NEXT_PUBLIC_UMAMI_URL`
- `NEXT_PUBLIC_UMAMI_WEBSITE_ID`

Si faltan, la aplicación funciona normalmente sin cargar el script de Umami.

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

## 🌍 i18n y enrutamiento

- idiomas soportados: `en`, `pt`, `es`
- configuración i18n: `config/i18n-config.ts`
- fuente de contenido/traducciones: `lib/i18n.ts`
- redirección de raíz por `Accept-Language`: `proxy.ts`

Comportamiento actual:

- `/` redirecciona a `/{locale}`
- locale interno por defecto: `en`

## ♿ SEO, seguridad y accesibilidad

Implementado en el código:

- `app/robots.ts`
- `app/sitemap.ts` con alternates por idioma
- metadata por idioma en `app/[locale]/layout.tsx`
- CSP + security headers en `next.config.mjs`
- `public/.well-known/security.txt`
- skip link, atributos ARIA, soporte de teclado y tratamiento de reduced motion

## ☁️ Deploy

Proyecto listo para hosting Node.js usando:

```bash
npm run build
npm run start
```

## 📄 Licencia

MIT License. Ver `LICENSE`.

## 🤝 Contacto

- Sitio: `https://renanfochetto.dev`
- Email: `self@renanfochetto.dev`
- GitHub: `https://github.com/renanfochetto`
- LinkedIn: `https://linkedin.com/in/renanfochetto`

