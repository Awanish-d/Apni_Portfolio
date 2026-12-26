import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import SubpageShell from "@/components/subpage-shell";
import { ANZOBITE_DATA } from "@/data/portfolio";
import {
  buildProjectSchema,
  CASE_STUDY_INDEX,
  jsonLdString,
  SITE_NAME,
  SITE_URL,
} from "@/data/seo";

const project = CASE_STUDY_INDEX.find((p) => p.slug === "anzobite")!;
const PAGE_URL = `${SITE_URL}${project.path}`;

export const metadata: Metadata = {
  title: "AnzoBite™ Case Study — Hyper-Local Food Delivery Marketplace",
  description: project.description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: PAGE_URL,
    siteName: SITE_NAME,
    title: "AnzoBite™ Case Study | AWANISH-D",
    description: project.description,
    images: [
      {
        url: `${SITE_URL}/images/projects/anzobite/anzobite-hero.png`,
        width: 1024,
        height: 640,
        alt: "AnzoBite pre-launch website landing screen",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@awanish_d_",
    creator: "@awanish_d_",
    title: "AnzoBite™ Case Study | AWANISH-D",
    description: project.description,
    images: [`${SITE_URL}/images/projects/anzobite/anzobite-hero.png`],
  },
};

const SCREENSHOTS = [
  {
    src: "/images/projects/anzobite/anzobite-hero.png",
    title: "Pre-Launch Landing Page",
    alt: "AnzoBite pre-launch website landing screen — Swad Jo Dil Jeet Le",
    caption: "Live pre-launch website at anzobite.in.",
  },
  {
    src: "/images/projects/anzobite/anzobite-roadmap.png",
    title: "Launch City Roadmap",
    alt: "AnzoBite interactive launch city roadmap for Baikunthpur, Charcha, and Patna",
    caption: "Interactive pilot rollout hubs across Baikunthpur, Charcha, and Patna (Korea, CG).",
  },
  {
    src: "/images/projects/anzobite/anzobite-promise.png",
    title: "Brand Promise & Standards",
    alt: "AnzoBite thermal-lock packaging, local kitchen focus, and transparent pricing promise",
    caption: "Brand promise covering thermal-lock packaging, local kitchen focus, and transparent pricing.",
  },
] as const;

export default function AnzobiteCaseStudyPage() {
  const schema = buildProjectSchema(project);

  return (
    <SubpageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Projects", href: "/projects" },
        { label: "AnzoBite™" },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(schema) }}
      />

      <article className="container pb-16 space-y-16">
        {/* Header */}
        <header className="space-y-6 border-b border-white/10 pb-12">
          <div className="flex items-center gap-4">
            <span className="relative h-14 w-14 overflow-hidden border border-[#E85B28]/45 bg-[#7F0000] shrink-0">
              <Image
                src="/images/projects/anzobite/anzobite-logo-256.png"
                alt="AnzoBite food delivery marketplace logo"
                fill
                sizes="56px"
                className="object-cover"
              />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#E85B28]">
                01 — Flagship Product Case Study
              </p>
              <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E9EA6]">
                {ANZOBITE_DATA.status} · {ANZOBITE_DATA.region}
              </p>
            </div>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-[-0.015em] leading-[0.92] text-[#EDEDED]">
            ANZO<span className="text-[#E85B28]">BITE</span>
            <span className="align-super font-mono text-sm text-[#9E9EA6] ml-1">™</span>
          </h1>

          <p className="font-serif-editorial text-xl sm:text-2xl italic text-[#EDEDED]/92 max-w-2xl">
            &ldquo;{ANZOBITE_DATA.tagline}&rdquo;
          </p>

          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[#9E9EA6]">
            {ANZOBITE_DATA.roleSummary}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={ANZOBITE_DATA.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 bg-[#E85B28] px-5 font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-[#050505] transition-colors hover:bg-[#FF7E47]"
            >
              <ExternalLink size={14} strokeWidth={2} />
              <span>Visit anzobite.in</span>
            </a>
            <a
              href={ANZOBITE_DATA.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-1.5 border border-white/20 bg-[#0A0A0A] px-5 font-condensed text-xs font-medium uppercase tracking-[0.22em] text-[#EDEDED] transition-colors hover:border-[#E85B28] hover:text-[#E85B28]"
            >
              <span>@anzobite</span>
              <ArrowUpRight size={14} strokeWidth={1.75} />
            </a>
          </div>
        </header>

        {/* All Screenshots in Static HTML for Crawlability */}
        <section aria-labelledby="anzobite-visuals" className="space-y-8">
          <h2 id="anzobite-visuals" className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#EDEDED]">
            Verified Website &amp; App Previews
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-6">
              {SCREENSHOTS.map((shot, i) => (
                <figure key={shot.src} className="overflow-hidden border border-white/12 bg-[#0A0A0A]">
                  <div className="relative aspect-[16/10] w-full bg-[#050505]">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      priority={i === 0}
                      sizes="(max-width: 1024px) 100vw, 800px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="border-t border-white/10 px-4 py-3 text-xs text-[#9E9EA6]">
                    <strong className="font-condensed uppercase tracking-[0.12em] text-[#EDEDED] mr-2">
                      {shot.title}:
                    </strong>
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            <figure className="lg:col-span-4 border border-white/12 bg-[#0A0A0A] p-4 space-y-3">
              <div className="relative aspect-[9/19.5] w-full max-w-[280px] mx-auto overflow-hidden rounded-[1.5rem] border border-white/15 bg-[#050505]">
                <Image
                  src="/images/projects/anzobite/anzobite-app-home-v2.webp"
                  alt="Actual AnzoBite Android app home screen showing Baikunthpur location, veg mode toggle, grocery banner, food categories, and restaurant discovery"
                  fill
                  sizes="280px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="text-center font-mono text-[11px] leading-relaxed text-[#9E9EA6]">
                Actual Android app preview — not yet published on Google Play or App Store.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 8-Stage Execution Ledger */}
        <section aria-labelledby="anzobite-stages" className="space-y-8 border-t border-white/10 pt-12">
          <h2 id="anzobite-stages" className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#EDEDED]">
            Idea to Pre-Launch Execution Ledger
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ANZOBITE_DATA.journey.map((step) => (
              <li key={step.num} className="border-t border-white/15 pt-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#E85B28] tabular-nums">{step.num}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E9EA6]">{step.state}</span>
                </div>
                <h3 className="font-condensed text-lg font-bold uppercase tracking-[0.04em] text-[#EDEDED]">
                  {step.stage}
                </h3>
                <p className="text-xs leading-relaxed text-[#9E9EA6]">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Implementation Status */}
        <section aria-labelledby="anzobite-status" className="space-y-6 border-t border-white/10 pt-12">
          <h2 id="anzobite-status" className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#EDEDED]">
            Verified Implementation Status
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ANZOBITE_DATA.statusGroups.map((group) => (
              <div key={group.heading} className="border border-white/10 bg-[#0A0A0A] p-6 space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E85B28]">{group.tag}</p>
                <h3 className="font-condensed text-xl font-bold uppercase tracking-[0.04em] text-[#EDEDED]">
                  {group.heading}
                </h3>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9E9EA6]">
                      <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-[#E85B28] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="border-l-2 border-[#E85B28] pl-4 text-xs sm:text-sm leading-relaxed text-[#9E9EA6] max-w-3xl">
            {ANZOBITE_DATA.integrityNote}
          </p>
        </section>
      </article>
    </SubpageShell>
  );
}
