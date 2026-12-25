# AWANISH-D — Portfolio

Personal portfolio of **Awanish Dohare (AWANISH-D)** — Full Stack Developer & Digital Product Strategist based in Raipur, Chhattisgarh, India.

> From an idea to a complete digital business.

Live site: [https://awanish-d.vercel.app/](https://awanish-d.vercel.app/)

## Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript & React 19
- **Styling**: Tailwind CSS v4
- **Animation**: Motion & Canvas 2D
- **Typography**: Geist, Geist Mono, Anton, Oswald, Bodoni Moda (self-hosted WOFF2)
- **SEO**: App Router `robots.ts`, `sitemap.ts`, `manifest.ts`, `opengraph-image.tsx`, and Schema.org JSON-LD (`WebSite`, `ProfilePage`, `Person`)

## Development

```bash
npm ci
npm run dev
```

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Structure

- `app/` — App Router layout, page, global styles, and SEO metadata routes
- `components/` — Portfolio scenes, AnzoBite™ flagship case study, projects, services, profile, contact, footer, and structured data
- `data/portfolio.ts` — Verified portfolio content
- `hooks/` — Client hooks
- `public/` — Self-hosted fonts, verified project assets, original portrait, and resume PDF
