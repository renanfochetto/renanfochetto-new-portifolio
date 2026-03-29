# Renan Fochetto - Portfolio

Portfolio pessoal com foco em UX, acessibilidade, SEO e internacionalizacao, construido com Next.js (App Router).

[Next.js 16](https://nextjs.org/) · [TypeScript 5](https://www.typescriptlang.org/) · [Tailwind CSS 4](https://tailwindcss.com/)

## Sobre

Este projeto apresenta o portfolio de Front-End com:

- i18n com 3 idiomas (`en`, `pt`, `es`)
- tema dark/light com `next-themes`
- secao interativa de tecnologias com canvas (`tech constellation`)
- analytics com Umami (somente em producao)
- configuracoes de SEO no App Router
- headers de seguranca no `next.config.mjs`

## Stack atual (verificada)

- Framework: `next@16.2.1`
- React: `react@19.2.0` / `react-dom@19.2.0`
- Linguagem: TypeScript (`^5`)
- Estilos: Tailwind CSS (`^4.1.9`)
- Tema: `next-themes`
- Icones: `lucide-react`
- Fontes: `Space Grotesk` e `JetBrains Mono`

## Como rodar

Pre-requisito: Node.js 18+

Opcional (analytics em producao): copie `.env.example` para `.env.local` e preencha as variaveis do Umami.

```bash
npm install
npm run dev
```

Aplicacao local: `http://localhost:3000`

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run lint:fix
npm run lint:a11y
```

## Estrutura do projeto

```text
renanfochetto-new-portifolio/
├── app/
│   ├── [locale]/
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── global-error.tsx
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
│   └── humans.txt
├── middleware.ts
└── next.config.mjs
```

## Internacionalizacao

- Locales suportados: `en`, `pt`, `es`
- Configuracao: `config/i18n-config.ts`
- Conteudo de traducao: `lib/i18n.ts`
- Middleware de idioma: `middleware.ts`

Comportamento atual:

- `/` redireciona com base no `Accept-Language`
- locale padrao interno: `en`

## Analytics

- Implementacao: `components/analytics/umami.tsx`
- O script do Umami e carregado apenas em producao
- O script so e carregado quando `NEXT_PUBLIC_UMAMI_URL` e `NEXT_PUBLIC_UMAMI_WEBSITE_ID` estiverem definidos
- Eventos customizados sao enviados por `hooks/use-umami.ts`

Variaveis esperadas (ver `.env.example`):

- `NEXT_PUBLIC_UMAMI_URL`
- `NEXT_PUBLIC_UMAMI_WEBSITE_ID`

## Seguranca

Itens verificados:

- `Content-Security-Policy` configurada em `next.config.mjs`
- `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`
- `security.txt` em `public/.well-known/security.txt`

## SEO

Itens implementados:

- `robots.ts`
- `sitemap.ts`
- `alternates.languages` (hreflang)
- metadata por locale em `app/[locale]/layout.tsx`
- JSON-LD (`Person` e `WebSite`) em `app/[locale]/layout.tsx`

## Acessibilidade

O projeto contem recursos de acessibilidade como:

- skip link (`components/ui/skip-link.tsx`)
- labels e atributos ARIA em componentes interativos
- suporte a reduced motion em estilos e hooks

## Licenca

Este projeto esta licenciado sob a MIT License.
Veja `LICENSE` para os detalhes completos.

## Autor

Renan Fochetto

- Site: `https://renanfochetto.dev`
- Email: `self@renanfochetto.dev`
- GitHub: `https://github.com/renanfochetto`
- LinkedIn: `https://linkedin.com/in/renanfochetto`
