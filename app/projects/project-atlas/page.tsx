import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import SubpageShell from "@/components/subpage-shell";
import { PROJECTS } from "@/data/portfolio";
import {
  buildProjectSchema,
  CASE_STUDY_INDEX,
  jsonLdString,
  SITE_NAME,
  SITE_URL,
} from "@/data/seo";

const meta = CASE_STUDY_INDEX.find((p) => p.slug === "project-atlas")!;
const detail = PROJECTS.find((p) => p.slug === "project-atlas")!;
const PAGE_URL = `${SITE_URL}${meta.path}`;

export const metadata: Metadata = {
  title: "Project Atlas Case Study — Developer Learning Platform MVP",
  description: meta.description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: PAGE_URL,
    siteName: SITE_NAME,
    title: "Project Atlas Case Study | AWANISH-D",
    description: meta.description,
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Project Atlas Case Study — AWANISH-D",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@awanish_d_",
    creator: "@awanish_d_",
    title: "Project Atlas Case Study | AWANISH-D",
    description: meta.description,
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function ProjectAtlasCaseStudyPage() {
  const schema = buildProjectSchema(meta);

  return (
    <SubpageShell
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Projects", href: "/projects" },
        { label: "Project Atlas" },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(schema) }}
      />

      <article className="container pb-16 space-y-14">
        <header className="space-y-5 border-b border-white/10 pb-12">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#E85B28]">
            {meta.number} — {detail.category} · {detail.status}
          </p>
          <h1 className="font-display text-4xl sm:text-6xl uppercase tracking-[-0.015em] leading-[0.95] text-[#EDEDED]">
            Project <span className="text-[#E85B28]">Atlas</span>
          </h1>
          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-[#9E9EA6]">
            {detail.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {detail.tags.map((tag) => (
              <span
                key={tag}
                className="border border-white/12 bg-[#0A0A0A] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#EDEDED]/85"
              >
                {tag}
              </span>
            ))}
          </div>
          {detail.githubUrl && (
            <div className="pt-2">
              <a
                href={detail.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 bg-[#E85B28] px-5 font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-[#050505] transition-colors hover:bg-[#FF7E47]"
              >
                <span>Inspect Public Repository</span>
                <ArrowUpRight size={14} strokeWidth={2} />
              </a>
            </div>
          )}
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="font-serif-editorial text-3xl font-normal text-[#EDEDED]">
              Verified Implementation Highlights
            </h2>
            <ul className="space-y-3">
              {detail.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9E9EA6]">
                  <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-[#E85B28] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif-editorial text-3xl font-normal text-[#EDEDED]">
              Key Engineering Focus
            </h2>
            <p className="text-sm leading-relaxed text-[#9E9EA6]">{detail.challenges}</p>
            <p className="border-l-2 border-[#E85B28] pl-4 text-xs sm:text-sm leading-relaxed text-[#9E9EA6]">
              {detail.honestNote}
            </p>
          </div>
        </section>
      </article>
    </SubpageShell>
  );
}
