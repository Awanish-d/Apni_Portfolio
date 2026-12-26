export const SITE_URL = "https://awanish-d.vercel.app";
export const SITE_NAME = "AWANISH-D";
export const LAST_MODIFIED = "2026-12-26";

export const GOOGLE_VERIFICATION_TOKENS = [
  // Existing token added in commit eac4c86 (Jul 18, 2026) — preserved until property ownership is confirmed
  "xlHndVf0XhEqxMI8eRU0srjs7dvpN5LTY5mumlFMi3Q",
  // Current Google Search Console verification token provided by site owner
  "OkyC5zwQoqs5qCspS_xCXJ2Xx3Fwq5-QaVhYj-NVT4g",
] as const;

export interface CaseStudySummary {
  slug: string;
  path: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  description: string;
  role: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  image?: string;
  imageAlt?: string;
  applicationCategory?: string;
  dateModified: string;
}

export const CASE_STUDY_INDEX: CaseStudySummary[] = [
  {
    slug: "anzobite",
    path: "/projects/anzobite",
    number: "01",
    title: "AnzoBite™",
    subtitle: "Hyper-Local Food Delivery Marketplace",
    category: "Flagship Product",
    status: "Pre-Launch • 2026 Rollout",
    description:
      "Case study of AnzoBite™, a hyper-local food delivery marketplace planned for Baikunthpur, Charcha, and Patna (Korea district, Chhattisgarh) covering brand identity, product strategy, UI/UX, pre-launch web platform, and rollout preparation.",
    role: "Product planning, web & technology, brand identity, business operations, and launch preparation.",
    stack: ["Web SPA", "Brand Identity", "Mobile UI/UX", "API Integration"],
    liveUrl: "https://www.anzobite.in/",
    image: "/images/projects/anzobite/anzobite-hero.png",
    imageAlt: "AnzoBite pre-launch food delivery website hero screen",
    applicationCategory: "FoodDeliveryApplication",
    dateModified: LAST_MODIFIED,
  },
  {
    slug: "universal-downloader",
    path: "/projects/universal-downloader",
    number: "02",
    title: "Fetchora (Universal Downloader)",
    subtitle: "Full-Stack Media Analysis & Download Web App",
    category: "Full-Stack Web App",
    status: "Live Frontend & Public Repo",
    description:
      "Case study of Fetchora (Universal Downloader, GitHub: Awanish-d/UniversalDownloader) — a media web app pairing a responsive frontend with an Express 5 backend, SQLite WAL job queue, rate limiting, and SSRF hostname filtering.",
    role: "Full-stack architecture, Express 5 API, SQLite job queue, platform adapters, and frontend.",
    stack: ["JavaScript", "Node.js", "Express 5", "SQLite (WAL)"],
    liveUrl: "https://universal-downloade.vercel.app/",
    githubUrl: "https://github.com/Awanish-d/UniversalDownloader",
    image: "/images/projects/fetchora-live.png",
    imageAlt: "Fetchora (Universal Downloader) web application deployed on Vercel",
    applicationCategory: "MultimediaApplication",
    dateModified: LAST_MODIFIED,
  },
  {
    slug: "awanish-d-portfolio",
    path: "/projects/awanish-d-portfolio",
    number: "03",
    title: "AWANISH-D Portfolio",
    subtitle: "Cinematic Editorial Portfolio & Technical SEO System",
    category: "Personal Brand & Engineering",
    status: "Live in Production",
    description:
      "Technical case study of awanish-d.vercel.app built with Next.js 16.5.3, React 19.3, TypeScript, Tailwind CSS v4, Turbopack, self-hosted WOFF2 fonts, Schema.org JSON-LD, accessible interactive scenes, and image optimization.",
    role: "Concept, design direction, full-stack Next.js implementation, technical SEO, and structured data.",
    stack: ["Next.js 16.5.3", "React 19.3", "TypeScript", "Tailwind CSS v4"],
    liveUrl: SITE_URL,
    githubUrl: "https://github.com/Awanish-d/Apni_Portfolio-Redesign",
    image: "/opengraph-image",
    imageAlt: "AWANISH-D portfolio Open Graph brand card",
    applicationCategory: "WebApplication",
    dateModified: LAST_MODIFIED,
  },
  {
    slug: "project-atlas",
    path: "/projects/project-atlas",
    number: "04",
    title: "Project Atlas",
    subtitle: "Developer Learning Platform MVP",
    category: "Full-Stack Web Platform",
    status: "Public MVP Repository",
    description:
      "Case study of Project Atlas (GitHub: Awanish-d/project-atlas) — a developer learning platform MVP using Next.js 16, React 19, TypeScript, Tailwind CSS v4, Supabase Auth & Postgres RLS, and GitHub Actions CI.",
    role: "Full-stack MVP architecture, authentication flows, database RLS schema, UI components, and CI setup.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Supabase"],
    githubUrl: "https://github.com/Awanish-d/project-atlas",
    applicationCategory: "EducationalApplication",
    dateModified: LAST_MODIFIED,
  },
];

export const PORTFOLIO_CASE_STUDY_DETAILS = {
  architecture: [
    "Next.js 16.5.3 App Router with Turbopack, Cache Components, and Partial Prefetching enabled.",
    "React 19.3 and strict TypeScript 5 across Server and Client Components.",
    "Tailwind CSS v4 design tokens defining the dark editorial palette (#050505, #0A0A0A, #EDEDED, #E85B28).",
    "Dedicated crawlable routes for /about, /projects, and each verified case study instead of trapping project copy in client modals.",
  ],
  typographyAndMedia: [
    "Self-hosted WOFF2 display and editorial typefaces (Anton, Oswald, Bodoni Moda) paired with Geist and Geist Mono via next/font.",
    "Replaced a mislabeled 4.2 MB PNG portrait (.jpg extension) with true-format optimized variants: 48.5 KB WebP for UI, 145.9 KB progressive JPEG for structured data, and 18.8 KB JPEG for the intro canvas.",
    "Converted a mislabeled JPEG (.webp extension) app preview to true WebP and generated a 256×256 PNG variant of the 2000×2000 AnzoBite logo.",
    "Reduced the hero particle intro from 10 seconds to ~4.5 seconds with a visible Skip Intro control and lower per-frame particle density.",
  ],
  seoAndAccessibility: [
    "Route-level canonical URLs, unique titles, descriptions, Open Graph tags, and Twitter Cards with shared metadataBase.",
    "App Router robots.ts, sitemap.ts, manifest.ts, dynamic opengraph-image.tsx, branded PNG icons, and factual public/llms.txt.",
    "Schema.org JSON-LD graph combining WebSite, ProfilePage, Person, ItemList, BreadcrumbList, and project SoftwareApplication / CreativeWork entities.",
    "Skip-to-content landmark, semantic heading hierarchy, ARIA tabpanel wiring, modal focus management, improved text contrast, and reduced-motion respect.",
  ],
  honestNote:
    "Repository code is verified directly from D:\\Awanish\\Apni_Portfolio-Redesign (package.json, next.config.ts, app/, components/, data/). No fabricated Lighthouse scores, traffic numbers, or ranking claims are published.",
} as const;

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildProjectSchema(project: CaseStudySummary) {
  const url = `${SITE_URL}${project.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${project.title} Case Study | ${SITE_NAME}`,
        description: project.description,
        inLanguage: "en-IN",
        dateModified: project.dateModified,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        author: { "@id": `${SITE_URL}/#person` },
        about: { "@id": `${url}#project` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#project`,
        name: project.title,
        description: project.description,
        url: project.liveUrl ?? url,
        applicationCategory: project.applicationCategory ?? "WebApplication",
        operatingSystem: "Web",
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: "Awanish Dohare",
          url: SITE_URL,
        },
        ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
        ...(project.image
          ? {
              image: project.image.startsWith("http")
                ? project.image
                : `${SITE_URL}${project.image}`,
            }
          : {}),
        keywords: project.stack.join(", "),
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
        { name: project.title, path: project.path },
      ]),
    ],
  };
}

export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
