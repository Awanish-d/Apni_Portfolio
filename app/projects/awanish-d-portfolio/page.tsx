import type { Metadata } from "next";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import SubpageShell from "@/components/subpage-shell";
import {
  buildProjectSchema,
  CASE_STUDY_INDEX,
  jsonLdString,
  PORTFOLIO_CASE_STUDY_DETAILS,
  SITE_NAME,
  SITE_URL,
} from "@/data/seo";

const meta = CASE_STUDY_INDEX.find((p) => p.slug === "awanish-d-portfolio")!;
const PAGE_URL = `${SITE_URL}${meta.path}`;

export const metadata: Metadata = {
  title: "AWANISH-D Portfolio Case Study — Next.js 16 & Technical SEO",
  description: meta.description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: PAGE_URL,
    siteName: SITE_NAME,
    title: "AWANISH-D Portfolio Case Study | AWANISH-D",
    description: meta.description,
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "AWANISH-D Portfolio Case Study",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@awanish_d_",
    creator: "@awanish_d_",
    title: "AWANISH-D Portfolio Case Study | AWANISH-D",
    description: meta.description,
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function PortfolioCaseStudyPage() {
  const schema = buildProjectSchema(meta);

  return (
    <SubpageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Projects", href: "/projects" },
        { label: "AWANISH-D Portfolio" },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(schema) }}
      />

      <article className="container pb-16 space-y-14">
        <header className="space-y-5 border-b border-white/10 pb-12">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#E85B28]">
            {meta.number} — {meta.category} · {meta.status}
          </p>
          <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-[-0.015em] leading-[0.95] text-[#EDEDED]">
            AWANISH-D <span className="text-[#E85B28]">Portfolio</span>
          </h1>
          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[#9E9EA6]">
            {meta.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {meta.stack.map((tag) => (
              <span
                key={tag}
                className="border border-white/12 bg-[#0A0A0A] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#EDEDED]/85"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={SITE_URL}
              className="inline-flex h-11 items-center gap-2 bg-[#E85B28] px-5 font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-[#050505] transition-colors hover:bg-[#FF7E47]"
            >
              <ExternalLink size={14} strokeWidth={2} />
              <span>Visit Homepage</span>
            </a>
            {meta.githubUrl && (
              <a
                href={meta.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1.5 border border-white/20 bg-[#0A0A0A] px-5 font-condensed text-xs font-medium uppercase tracking-[0.22em] text-[#EDEDED] transition-colors hover:border-[#E85B28] hover:text-[#E85B28]"
              >
                <span>GitHub Repository</span>
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </a>
            )}
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-white/10 bg-[#0A0A0A] p-6 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E85B28]">01 · Architecture</p>
            <h2 className="font-condensed text-xl font-bold uppercase tracking-[0.04em] text-[#EDEDED]">
              Framework &amp; Stack
            </h2>
            <ul className="space-y-2.5">
              {PORTFOLIO_CASE_STUDY_DETAILS.architecture.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9E9EA6]">
                  <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-[#E85B28] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-white/10 bg-[#0A0A0A] p-6 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E85B28]">02 · Performance</p>
            <h2 className="font-condensed text-xl font-bold uppercase tracking-[0.04em] text-[#EDEDED]">
              Typography &amp; Media
            </h2>
            <ul className="space-y-2.5">
              {PORTFOLIO_CASE_STUDY_DETAILS.typographyAndMedia.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9E9EA6]">
                  <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-[#E85B28] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-white/10 bg-[#0A0A0A] p-6 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E85B28]">03 · Discoverability</p>
            <h2 className="font-condensed text-xl font-bold uppercase tracking-[0.04em] text-[#EDEDED]">
              SEO &amp; Accessibility
            </h2>
            <ul className="space-y-2.5">
              {PORTFOLIO_CASE_STUDY_DETAILS.seoAndAccessibility.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9E9EA6]">
                  <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-[#E85B28] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <p className="border-l-2 border-[#E85B28] pl-4 text-xs sm:text-sm leading-relaxed text-[#9E9EA6] max-w-3xl">
          {PORTFOLIO_CASE_STUDY_DETAILS.honestNote}
        </p>
      </article>
    </SubpageShell>
  );
}
