import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SubpageShell from "@/components/subpage-shell";
import {
  buildBreadcrumbSchema,
  CASE_STUDY_INDEX,
  jsonLdString,
  LAST_MODIFIED,
  SITE_NAME,
  SITE_URL,
} from "@/data/seo";

const PAGE_URL = `${SITE_URL}/projects`;

export const metadata: Metadata = {
  title: "Projects & Case Studies — AnzoBite, Fetchora, Portfolio & Atlas",
  description:
    "Explore verified project case studies by Awanish Dohare (AWANISH-D): AnzoBite™, Fetchora (Universal Downloader), AWANISH-D Portfolio, and Project Atlas.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: PAGE_URL,
    siteName: SITE_NAME,
    title: "Projects & Case Studies | AWANISH-D",
    description:
      "Verified full-stack, product strategy, and web engineering case studies built by Awanish Dohare (AWANISH-D).",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "AWANISH-D Projects & Case Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@awanish_d_",
    creator: "@awanish_d_",
    title: "Projects & Case Studies | AWANISH-D",
    description:
      "Verified case studies: AnzoBite™, Fetchora (Universal Downloader), AWANISH-D Portfolio, and Project Atlas.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function ProjectsIndexPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#collection`,
        url: PAGE_URL,
        name: "Projects & Case Studies — AWANISH-D",
        description:
          "Verified software engineering and digital product case studies by Awanish Dohare (AWANISH-D).",
        inLanguage: "en-IN",
        dateModified: LAST_MODIFIED,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: CASE_STUDY_INDEX.map((project, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: project.title,
            url: `${SITE_URL}${project.path}`,
          })),
        },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects" },
      ]),
    ],
  };

  return (
    <SubpageShell breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(schema) }}
      />

      <div className="container pb-20 space-y-14">
        <header className="max-w-3xl space-y-4 border-b border-white/10 pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.34em] text-[#E85B28]">
            Verified Case Studies
          </p>
          <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] text-[#EDEDED]">
            Selected <span className="italic text-[#E85B28]">Work</span>
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#9E9EA6]">
            Dedicated, crawlable case studies documenting architecture,
            implementation status, engineering focus, and verified public links
            — with zero invented metrics.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CASE_STUDY_INDEX.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col justify-between border border-white/12 bg-[#0A0A0A] overflow-hidden transition-colors hover:border-[#E85B28]/60"
            >
              <div>
                {project.image && project.slug !== "awanish-d-portfolio" ? (
                  <Link href={project.path} className="block relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#050505]">
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </Link>
                ) : (
                  <Link
                    href={project.path}
                    className="flex aspect-[16/10] w-full flex-col justify-between border-b border-white/10 bg-[#0D0D0F] p-7"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E85B28]">
                      {project.number} — {project.category}
                    </span>
                    <span className="font-display text-3xl sm:text-4xl uppercase tracking-[-0.01em] text-[#EDEDED]">
                      {project.title}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E9EA6]">
                      {project.stack.join(" · ")}
                    </span>
                  </Link>
                )}

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E85B28]">
                      {project.category}
                    </span>
                    <span className="font-mono text-[11px] text-[#9E9EA6]">
                      {project.status}
                    </span>
                  </div>
                  <h2 className="font-condensed text-2xl sm:text-3xl font-bold uppercase tracking-[0.03em] text-[#EDEDED] group-hover:text-[#E85B28] transition-colors">
                    <Link href={project.path}>{project.title}</Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-[#9E9EA6]">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-[#9E9EA6]">
                  {project.stack.slice(0, 3).join(" · ")}
                </span>
                <Link
                  href={project.path}
                  className="inline-flex items-center gap-1.5 font-condensed text-xs font-semibold uppercase tracking-[0.2em] text-[#E85B28] hover:text-[#FF7E47] transition-colors"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SubpageShell>
  );
}
