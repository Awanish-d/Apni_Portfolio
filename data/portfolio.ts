export interface ServiceItem {
  num: string;
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  deliverables: string[];
  phaseLabel: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  caseStudyPath: string;
  title: string;
  subtitle: string;
  category: string;
  status: string;
  summary: string;
  description: string;
  highlights: string[];
  challenges: string;
  tags: string[];
  visualTheme: "fetchora" | "atlas";
  screenshotSrc?: string;
  secondaryScreenshotSrc?: string;
  githubUrl?: string;
  liveUrl?: string;
  honestNote: string;
}

export interface JourneyStage {
  index: number;
  code: string;
  title: string;
  subtitle: string;
  summary: string;
  points: string[];
  ctaLabel: string;
}

export interface UniverseTile {
  id: string;
  label: string;
  sublabel: string;
  kind: "service" | "stack";
  description: string;
  iconKey:
    | "research"
    | "strategy"
    | "design"
    | "web"
    | "mobile"
    | "brand"
    | "launch"
    | "frontend"
    | "backend"
    | "visual";
  x: number;
  y: number;
  depth: number;
  width: number;
  tiltY: number;
  tiltX: number;
}

export interface ExperienceItem {
  organization: string;
  role: string;
  period: string;
  status: "Current" | "Completed";
  highlights: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const BRAND = {
  mark: "AWANISH-D",
  fullName: "AWANISH DOHARE",
  position: "Founder & Digital Product Strategist",
  statement: "From an idea to a complete digital business.",
  location: "Raipur, Chhattisgarh, India",
  education: "BCA Graduate — Sarguja University, Ambikapur",
  educationPeriod: "2023 – 2026",
  languages: "Hindi & English",
  email: "awanish31av@gmail.com",
  portraitSrc: "/images/awanish-profile.webp",
  portraitSchemaSrc: "/images/awanish-profile-portrait.jpg",
  portraitCanvasSrc: "/images/awanish-profile-canvas.jpg",
  edition: "Portfolio — MMXXVI",
} as const;

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "github.com/Awanish-d",
    href: "https://github.com/Awanish-d",
  },
  {
    label: "LinkedIn",
    handle: "in/awanishdohare",
    href: "https://www.linkedin.com/in/awanishdohare/",
  },
  {
    label: "Instagram",
    handle: "@awanish_d_",
    href: "https://www.instagram.com/awanish_d_/",
  },
  {
    label: "X",
    handle: "@awanish_d_",
    href: "https://x.com/awanish_d_",
  },
] as const;

export const ANZOBITE_DATA = {
  name: "AnzoBite™",
  tagline: "Swad Jo Dil Jeet Le. Delivered Hot & Fresh to Your Doorstep.",
  status: "Pre-Launch • 2026 Rollout",
  region: "Baikunthpur, Charcha & Patna (Korea, CG)",
  liveUrl: "https://www.anzobite.in/",
  instagramUrl: "https://www.instagram.com/anzobite/",
  roleSummary:
    "Contributed across product planning, web & technology, brand identity, business operations, and launch preparation.",
  journey: [
    {
      num: "01",
      stage: "Idea & Local Insight",
      detail:
        "Framing a hyper-local food delivery marketplace tailored to hometown eateries, dhabas, sweet shops, and daily food needs in Tier-3 Chhattisgarh towns.",
      state: "Defined",
    },
    {
      num: "02",
      stage: "Research & Positioning",
      detail:
        "Positioning around hot thermal-lock delivery, honest menu pricing without hidden surge fees, and local neighborhood discovery across Baikunthpur, Charcha, and Patna.",
      state: "Defined",
    },
    {
      num: "03",
      stage: "Brand Identity",
      detail:
        "Crimson chef-hat wordmark logo ('ANZO BITE™'), wheat-grain underline motif, bilingual Hinglish brand voice ('Taste Bhi, Grocery Bhi!'), and teaser social visuals.",
      state: "Live",
    },
    {
      num: "04",
      stage: "Product Strategy",
      detail:
        "Phased city rollout roadmap, customer waitlist/city-request intake, kitchen & delivery captain pre-registration workflows, and FAQ transparency.",
      state: "Live",
    },
    {
      num: "05",
      stage: "UI/UX & Design",
      detail:
        "Mobile-first dark app home interface featuring locality selector, veg-mode toggle, grocery banner, food categories, restaurant discovery, and 4-tab navigation.",
      state: "Designed",
    },
    {
      num: "06",
      stage: "Web & App Development",
      detail:
        "Deployed responsive pre-launch SPA at anzobite.in with interactive roadmap tabs, modals, FAQ accordion, and public community feed endpoint (`/api/public-community-feed`).",
      state: "Pre-Launch",
    },
    {
      num: "07",
      stage: "Business Operations",
      detail:
        "Preparing partner kitchen and delivery captain onboarding flows, WhatsApp community channel, thermal packaging promise, and local launch communications.",
      state: "In Progress",
    },
    {
      num: "08",
      stage: "Launch Preparation",
      detail:
        "Pre-registration campaign active via website and Instagram teasers ahead of full Google Play / App Store publishing and live food ordering rollout.",
      state: "In Progress",
    },
  ],
  statusGroups: [
    {
      tag: "Status 01",
      heading: "Implemented & Working",
      items: [
        "Public pre-launch web platform live at anzobite.in (desktop & mobile verified).",
        "Interactive launch city roadmap switching localities and cuisine focus for Baikunthpur, Charcha & Patna.",
        "Customer Voice forms (city request, food point suggestion, feedback) connected to `/api/public-community-feed`.",
        "VIP pre-registration & Partner Network modals (Kitchens & Delivery Captains) and 6-item FAQ accordion.",
        "Public Instagram brand presence (@anzobite) with teaser creatives.",
      ],
    },
    {
      tag: "Status 02",
      heading: "Developed, Not Launched",
      items: [
        "Mobile app home screen UI showcased on anzobite.in (location picker, veg mode, grocery banner, categories, discovery).",
        "Customer ordering flows remain intentionally closed on the public website prior to official launch.",
      ],
    },
    {
      tag: "Status 03",
      heading: "Currently In Progress",
      items: [
        "Pre-launch testing and operational readiness across initial Chhattisgarh pilot localities.",
        "Ongoing kitchen partner and delivery captain onboarding outreach and WhatsApp community setup.",
      ],
    },
    {
      tag: "Status 04",
      heading: "Planned / Pending",
      items: [
        "Public Google Play & App Store listings (buttons currently collect pre-registration alerts).",
        "Dedicated legal policy routes (/privacy, /terms) — currently fall back to the main landing page.",
        "Legacy beta URL anzobitewebsite-beta.vercel.app currently returns HTTP 404.",
      ],
    },
  ],
  integrityNote:
    "Evidence note: All details above were verified from anzobite.in, @anzobite on Instagram, and public web records. Promotional pre-launch targets displayed on anzobite.in (such as ETA goals or kitchen/rider counts) are site rollout messaging — not verified completed orders, revenue, or live customer metrics. Private GitHub repository code (Awanish-d/Anzobite) is not exposed.",
} as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    organization: "ACADZA",
    role: "Graphic Designer & Operations Associate",
    period: "Mar 2026 – Present",
    status: "Current",
    highlights: [
      "Designing social media creatives and marketing materials.",
      "Managing Excel reports and business documentation.",
      "Supporting digital marketing campaigns and daily operations.",
    ],
  },
  {
    organization: "Vedantu Learning Centre",
    role: "Designer & DTPO",
    period: "2025",
    status: "Completed",
    highlights: [
      "Designed educational posters, banners, and promotional creatives.",
      "Produced presentations, DPPs, worksheets, and test papers for JEE, NEET, and Foundation batches.",
      "Created graphics and managed digital academic records using Canva, Photoshop, and MS Office.",
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Frontend & UI",
    items: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Backend & Data",
    items: ["Node.js", "Express", "SQLite", "Supabase (Auth & RLS)", "PHP", "MySQL"],
  },
  {
    label: "Programming",
    items: ["C", "C++", "Java", "Python"],
  },
  {
    label: "Design & Workflow",
    items: ["Git", "GitHub", "GitHub Actions", "VS Code", "Adobe Photoshop", "Canva", "MS Office"],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    num: "01",
    id: "research",
    title: "Business Research & Strategy",
    shortTitle: "Business Research",
    description:
      "Structured market discovery, audience understanding, and competitive framing so product decisions start from real business context.",
    deliverables: [
      "Market & Category Discovery",
      "Competitor Benchmarking",
      "Business Model Framing",
    ],
    phaseLabel: "Discovery",
  },
  {
    num: "02",
    id: "strategy",
    title: "Product Strategy & Planning",
    shortTitle: "Product Strategy",
    description:
      "Translating raw ideas into clear product architecture, prioritized feature roadmaps, and disciplined execution plans.",
    deliverables: [
      "Product Vision & Scope",
      "User Flow Architecture",
      "MVP & Release Roadmaps",
    ],
    phaseLabel: "Planning",
  },
  {
    num: "03",
    id: "design",
    title: "UI/UX & Product Design",
    shortTitle: "UI/UX Design",
    description:
      "Crafting intuitive interfaces, cohesive design systems, and purposeful user journeys built for clarity across screens.",
    deliverables: [
      "Wireframes & Information Hierarchy",
      "Editorial Product Interfaces",
      "Responsive Design Systems",
    ],
    phaseLabel: "Design",
  },
  {
    num: "04",
    id: "web",
    title: "Web Development",
    shortTitle: "Web Development",
    description:
      "Engineering fast, responsive, and accessible web applications from editorial sites to database-backed platforms.",
    deliverables: [
      "Responsive Frontend Architecture",
      "Database & Backend Integration",
      "Performance & Accessibility Polish",
    ],
    phaseLabel: "Engineering",
  },
  {
    num: "05",
    id: "mobile",
    title: "Android & iOS Application Development",
    shortTitle: "Mobile Apps",
    description:
      "Planning and building mobile product experiences designed for everyday reliability on both Android and iOS devices.",
    deliverables: [
      "Cross-Platform Mobile Planning",
      "Touch-First Navigation & UX",
      "Store-Ready Product Flows",
    ],
    phaseLabel: "Mobile",
  },
  {
    num: "06",
    id: "branding",
    title: "Branding & Digital Marketing",
    shortTitle: "Brand & Marketing",
    description:
      "Establishing unmistakable visual identity, social creatives, and digital communication that give a new product presence.",
    deliverables: [
      "Visual Identity & Messaging",
      "Promotional & Social Creatives",
      "Digital Campaign Support",
    ],
    phaseLabel: "Identity",
  },
  {
    num: "07",
    id: "launch",
    title: "Product Launch & Growth",
    shortTitle: "Launch & Growth",
    description:
      "Supporting the transition from finished build to live product through launch readiness, iterative refinement, and growth direction.",
    deliverables: [
      "Launch Readiness & QA",
      "Feedback-Driven Iteration",
      "Post-Launch Digital Direction",
    ],
    phaseLabel: "Launch",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "02",
    slug: "universal-downloader",
    caseStudyPath: "/projects/universal-downloader",
    title: "Fetchora",
    subtitle: "Universal Downloader",
    category: "Full-Stack Media Web App",
    status: "Live Frontend & Public Repo",
    summary:
      "A web-based media downloader supporting public links from YouTube, Instagram, and Pinterest with a modular Node.js/Express backend and SQLite job queue.",
    description:
      "Fetchora (Awanish-d/UniversalDownloader) pairs a responsive multi-page frontend with a custom Express 5 backend implementing modular platform adapters, SQLite-persisted download jobs (WAL mode), rate limiting, and SSRF hostname filtering.",
    highlights: [
      "Express 5 API with `/api/analyze`, `/api/jobs`, job processing, and download routes backed by SQLite (`better-sqlite3`, WAL mode).",
      "SSRF protection (`isPrivateHostname`) blocking localhost, private IPv4 ranges, and link-local addresses, plus `express-rate-limit`.",
      "Modular platform adapters (`youtube.js`, `instagram.js`, `pinterest.js`, `facebook.js`, `tiktok.js`) and SEO/legal frontend pages.",
    ],
    challenges:
      "Handling URL analysis safely on the server while keeping the frontend fast and straightforward — addressed via SSRF filtering, rate limits, and persistent job tracking.",
    tags: ["JavaScript", "Node.js", "Express 5", "SQLite"],
    visualTheme: "fetchora",
    screenshotSrc: "/images/projects/fetchora-live.png",
    secondaryScreenshotSrc: "/images/projects/fetchora-platforms.png",
    githubUrl: "https://github.com/Awanish-d/UniversalDownloader",
    liveUrl: "https://universal-downloade.vercel.app/",
    honestNote:
      "Frontend live on Vercel (HTTP 200 verified). Download history requires the companion Express backend to be reachable.",
  },
  {
    id: "03",
    slug: "project-atlas",
    caseStudyPath: "/projects/project-atlas",
    title: "Project Atlas",
    subtitle: "Developer Learning Platform MVP",
    category: "Full-Stack Web Platform",
    status: "Public MVP Repository",
    summary:
      "A developer learning platform MVP combining searchable technical articles, learning paths, Supabase authentication, bookmarks, and lesson progress tracking.",
    description:
      "Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Supabase, Project Atlas organizes Web Foundations lessons, technical articles, search, user accounts, saved bookmarks, and progress tracking with Postgres Row Level Security and automated GitHub Actions CI.",
    highlights: [
      "Supabase Auth suite (`/login`, `/signup`, `/forgot-password`, `/reset-password`, `/account`) and Postgres schema (`profiles`, `bookmarks`, `lesson_progress`) secured with RLS policies.",
      "Interactive `SearchDialog`, `ArticleExplorer`, `LessonLayout`, `CodeBlock`, bookmarking, path progress tracking, and 4 technical articles.",
      "GitHub Actions CI pipeline running `pnpm lint` and `pnpm build` on every push and pull request.",
    ],
    challenges:
      "Keeping public learning content accessible even without Supabase keys configured, while enforcing strict per-user RLS policies once authentication is connected.",
    tags: ["Next.js 16", "React 19", "TypeScript", "Supabase"],
    visualTheme: "atlas",
    githubUrl: "https://github.com/Awanish-d/project-atlas",
    honestNote:
      "Inspected from the public GitHub repository; no production deployment URL is published yet.",
  },
];

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    index: 0,
    code: "01",
    title: "IDEA",
    subtitle: "Opportunity & Clarity",
    summary:
      "Every digital business begins by distilling the core problem, the people it serves, and why the idea deserves to exist.",
    points: [
      "Problem definition & focus",
      "Audience & use-case clarity",
      "Initial concept framing",
    ],
    ctaLabel: "Stage 01 — Framing",
  },
  {
    index: 1,
    code: "02",
    title: "RESEARCH",
    subtitle: "Market & Reality Check",
    summary:
      "Ground decisions in structured business research before committing time or budget to full product execution.",
    points: [
      "Competitive landscape study",
      "Category positioning insights",
      "Constraint & risk mapping",
    ],
    ctaLabel: "Stage 02 — Discovery",
  },
  {
    index: 2,
    code: "03",
    title: "STRATEGY",
    subtitle: "Architecture & Scope",
    summary:
      "Convert insights into a disciplined product plan — deciding what to build first, how flows connect, and what waits.",
    points: [
      "MVP scope & prioritization",
      "User journey architecture",
      "Release roadmap planning",
    ],
    ctaLabel: "Stage 03 — Blueprint",
  },
  {
    index: 3,
    code: "04",
    title: "DESIGN",
    subtitle: "Interface & Identity",
    summary:
      "Shape how the product looks, reads, and feels — uniting UI/UX clarity with distinct branding across every touchpoint.",
    points: [
      "Editorial visual direction",
      "Responsive UI/UX systems",
      "Brand & creative identity",
    ],
    ctaLabel: "Stage 04 — Craft",
  },
  {
    index: 4,
    code: "05",
    title: "BUILD",
    subtitle: "Web & Mobile Execution",
    summary:
      "Engineer reliable digital products across web and mobile with maintainable structure, speed, and real usability.",
    points: [
      "Responsive web engineering",
      "Database & backend systems",
      "Android & iOS app direction",
    ],
    ctaLabel: "Stage 05 — Build",
  },
  {
    index: 5,
    code: "06",
    title: "LAUNCH",
    subtitle: "Market Entry & Growth",
    summary:
      "Bring the product into the world with launch readiness, digital marketing alignment, and clear room to evolve.",
    points: [
      "Launch QA & readiness",
      "Digital marketing support",
      "Post-launch iteration",
    ],
    ctaLabel: "Stage 06 — Growth",
  },
];

export const UNIVERSE_TILES: UniverseTile[] = [
  {
    id: "u-research",
    label: "Research",
    sublabel: "Business Strategy",
    kind: "service",
    description:
      "Market discovery & strategic positioning before a single pixel or line of code.",
    iconKey: "research",
    x: 11,
    y: 41,
    depth: 0.65,
    width: 142,
    tiltY: 16,
    tiltX: 4,
  },
  {
    id: "u-strategy",
    label: "Strategy",
    sublabel: "Product Planning",
    kind: "service",
    description:
      "Clear MVP scope, roadmaps, and structured digital product architecture.",
    iconKey: "strategy",
    x: 27,
    y: 34,
    depth: 0.78,
    width: 144,
    tiltY: 10,
    tiltX: 6,
  },
  {
    id: "u-design",
    label: "UI / UX",
    sublabel: "Product Design",
    kind: "service",
    description:
      "Intuitive, high-contrast interfaces and cohesive user journeys.",
    iconKey: "design",
    x: 11,
    y: 65,
    depth: 0.88,
    width: 144,
    tiltY: 18,
    tiltX: -2,
  },
  {
    id: "u-web",
    label: "Web Dev",
    sublabel: "Responsive Platforms",
    kind: "service",
    description:
      "Fast, accessible web applications built with modern engineering standards.",
    iconKey: "web",
    x: 73,
    y: 26,
    depth: 0.82,
    width: 148,
    tiltY: -14,
    tiltX: 6,
  },
  {
    id: "u-mobile",
    label: "Mobile",
    sublabel: "Android & iOS",
    kind: "service",
    description:
      "Cross-platform mobile product experiences engineered for daily use.",
    iconKey: "mobile",
    x: 88,
    y: 42,
    depth: 0.74,
    width: 142,
    tiltY: -18,
    tiltX: 2,
  },
  {
    id: "u-brand",
    label: "Branding",
    sublabel: "Digital Marketing",
    kind: "service",
    description:
      "Visual identity, campaign creatives, and digital communication.",
    iconKey: "brand",
    x: 88,
    y: 66,
    depth: 0.8,
    width: 142,
    tiltY: -16,
    tiltX: -5,
  },
  {
    id: "u-launch",
    label: "Launch",
    sublabel: "Product Growth",
    kind: "service",
    description:
      "Structured rollout, QA verification, and iterative post-launch refinement.",
    iconKey: "launch",
    x: 73,
    y: 74,
    depth: 0.62,
    width: 138,
    tiltY: -10,
    tiltX: -6,
  },
  {
    id: "u-frontend",
    label: "Next.js / TS",
    sublabel: "React · Tailwind",
    kind: "stack",
    description:
      "Verified modern frontend stack powering Project Atlas and this portfolio.",
    iconKey: "frontend",
    x: 27,
    y: 75,
    depth: 0.62,
    width: 138,
    tiltY: 14,
    tiltX: -5,
  },
  {
    id: "u-backend",
    label: "Node / SQL",
    sublabel: "Express · Supabase",
    kind: "stack",
    description:
      "Verified backend & database stack across Fetchora and Project Atlas.",
    iconKey: "backend",
    x: 27,
    y: 54,
    depth: 0.38,
    width: 134,
    tiltY: 8,
    tiltX: 2,
  },
  {
    id: "u-visual",
    label: "Visuals",
    sublabel: "Photoshop · Canva",
    kind: "stack",
    description:
      "Verified creative tools used for brand graphics and marketing materials.",
    iconKey: "visual",
    x: 73,
    y: 52,
    depth: 0.38,
    width: 134,
    tiltY: -10,
    tiltX: 1,
  },
];

export const PRINCIPLES = [
  {
    num: "01",
    title: "Strategy Before Code",
    desc: "Every digital product begins with understanding the business problem, user needs, and real market context.",
  },
  {
    num: "02",
    title: "Precision Over Features",
    desc: "Shipping the right solution matters more than shipping more features. Focus on clarity and lasting usefulness.",
  },
  {
    num: "03",
    title: "Technical Excellence",
    desc: "Clean architecture, responsive performance, and maintainable codebases enable long-term product agility.",
  },
  {
    num: "04",
    title: "Partnership Mindset",
    desc: "Working alongside founders and teams with shared ownership of outcomes — from concept through launch.",
  },
] as const;

export function buildMailtoHref(subject: string, body?: string): string {
  const params = new URLSearchParams();
  params.set("subject", subject);
  if (body) params.set("body", body);
  return `mailto:${BRAND.email}?${params.toString().replace(/\+/g, "%20")}`;
}
