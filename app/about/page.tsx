import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SubpageShell from "@/components/subpage-shell";
import {
  BRAND,
  EXPERIENCE,
  PRINCIPLES,
  SKILL_GROUPS,
  SOCIAL_LINKS,
} from "@/data/portfolio";
import {
  buildBreadcrumbSchema,
  CASE_STUDY_INDEX,
  jsonLdString,
  LAST_MODIFIED,
  SITE_NAME,
  SITE_URL,
} from "@/data/seo";

const PAGE_URL = `${SITE_URL}/about`;

export const metadata: Metadata = {
  title: "About Awanish Dohare — Experience, Education & Capabilities",
  description:
    "About Awanish Dohare (AWANISH-D), Founder & Digital Product Strategist and Full Stack Developer in Raipur, Chhattisgarh. Verified experience at ACADZA and Vedantu Learning Centre, BCA from Sarguja University.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "profile",
    firstName: "Awanish",
    lastName: "Dohare",
    username: "awanish_d_",
    locale: "en_IN",
    url: PAGE_URL,
    siteName: SITE_NAME,
    title: "About Awanish Dohare | AWANISH-D",
    description:
      "Verified biography, work experience, education, working principles, and technical stack of Awanish Dohare (AWANISH-D) in Raipur, Chhattisgarh.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "AWANISH-D — Awanish Dohare, Founder & Digital Product Strategist and Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@awanish_d_",
    creator: "@awanish_d_",
    title: "About Awanish Dohare | AWANISH-D",
    description:
      "Verified biography, work experience, education, and stack of Awanish Dohare (AWANISH-D).",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${PAGE_URL}#aboutpage`,
        url: PAGE_URL,
        name: "About Awanish Dohare (AWANISH-D)",
        description:
          "Verified profile, experience, education, and working principles of Awanish Dohare, Founder & Digital Product Strategist and Full Stack Developer based in Raipur, Chhattisgarh.",
        inLanguage: "en-IN",
        dateModified: LAST_MODIFIED,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  };

  return (
    <SubpageShell breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(schema) }}
      />

      <article className="container pb-20 space-y-20">
        {/* Hero Bio */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start border-b border-white/10 pb-16">
          <div className="lg:col-span-4">
            <div className="border border-white/12 bg-[#0A0A0A] p-2.5 max-w-sm">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#050505]">
                <Image
                  src={BRAND.portraitSrc}
                  alt="Portrait of Awanish Dohare (AWANISH-D), Founder & Digital Product Strategist and Full Stack Developer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 360px"
                  className="object-cover object-top grayscale-[10%] contrast-[1.06] brightness-[0.94]"
                />
              </div>
              <div className="px-2 pt-4 pb-2 space-y-1">
                <p className="font-condensed text-sm font-bold uppercase tracking-[0.18em] text-[#EDEDED]">
                  {BRAND.fullName}
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9E9EA6]">
                  {BRAND.location}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.34em] text-[#E85B28]">
              Profile &amp; Experience
            </p>
            <h1 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.05] text-[#EDEDED]">
              Awanish <span className="italic text-[#E85B28]">Dohare</span>
            </h1>
            <p className="font-condensed text-sm uppercase tracking-[0.22em] text-[#EDEDED]/85">
              {BRAND.position} · Full Stack Developer · {BRAND.location}
            </p>
            <div className="max-w-2xl space-y-4 text-sm sm:text-base leading-relaxed text-[#9E9EA6]">
              <p>
                I&apos;m Awanish Dohare (AWANISH-D), a Founder &amp; Digital
                Product Strategist and Full Stack Developer based in Raipur,
                Chhattisgarh, India. I graduated with a Bachelor of Computer
                Applications (2023–2026) from Sarguja University, Ambikapur.
              </p>
              <p>
                My work bridges product planning, visual craft, and full-stack
                engineering — from helping shape hyper-local product rollouts
                like AnzoBite™ to building web platforms such as Fetchora
                (Universal Downloader), Project Atlas, and this portfolio.
              </p>
              <p>
                I communicate in {BRAND.languages} and work with founders,
                teams, and businesses across Chhattisgarh and remote
                collaborations.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 border border-white/15 bg-[#0A0A0A] px-4 font-condensed text-xs uppercase tracking-[0.18em] text-[#EDEDED] transition-colors hover:border-[#E85B28] hover:text-[#E85B28]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={13} strokeWidth={1.75} />
                </a>
              ))}
            </div>
          </div>
        </header>

        {/* Experience */}
        <section aria-labelledby="experience-heading" className="space-y-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-[#E85B28] mb-2">
              Career Ledger
            </p>
            <h2
              id="experience-heading"
              className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#EDEDED]"
            >
              Work <span className="italic text-[#9E9EA6]">Experience</span>
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {EXPERIENCE.map((item) => (
              <article
                key={item.organization}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8"
              >
                <div className="md:col-span-3 space-y-1">
                  <time className="block font-mono text-xs uppercase tracking-[0.14em] text-[#E85B28] tabular-nums">
                    {item.period}
                  </time>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E9EA6]">
                    {item.status}
                  </p>
                </div>
                <div className="md:col-span-9 space-y-3">
                  <h3 className="font-condensed text-2xl font-bold uppercase tracking-[0.04em] text-[#EDEDED]">
                    {item.organization}
                  </h3>
                  <p className="text-sm font-medium text-[#EDEDED]/85">
                    {item.role}
                  </p>
                  <ul className="space-y-2">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9E9EA6]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-[#E85B28] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}

            <article className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8">
              <div className="md:col-span-3 space-y-1">
                <time className="block font-mono text-xs uppercase tracking-[0.14em] text-[#E85B28] tabular-nums">
                  {BRAND.educationPeriod}
                </time>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#9E9EA6]">
                  Education
                </p>
              </div>
              <div className="md:col-span-9 space-y-2">
                <h3 className="font-condensed text-2xl font-bold uppercase tracking-[0.04em] text-[#EDEDED]">
                  Sarguja University, Ambikapur
                </h3>
                <p className="text-sm text-[#9E9EA6]">{BRAND.education}</p>
              </div>
            </article>
          </div>
        </section>

        {/* Working Principles */}
        <section aria-labelledby="principles-heading" className="space-y-8">
          <h2
            id="principles-heading"
            className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#EDEDED]"
          >
            Working <span className="italic text-[#E85B28]">Principles</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PRINCIPLES.map((principle) => (
              <div
                key={principle.num}
                className="border border-white/10 bg-[#0A0A0A] p-6 space-y-2"
              >
                <span className="font-mono text-xs text-[#E85B28] tabular-nums">
                  {principle.num}
                </span>
                <h3 className="font-condensed text-lg font-bold uppercase tracking-[0.06em] text-[#EDEDED]">
                  {principle.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#9E9EA6]">
                  {principle.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section aria-labelledby="skills-heading" className="space-y-8">
          <h2
            id="skills-heading"
            className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#EDEDED]"
          >
            Tools &amp; <span className="italic text-[#9E9EA6]">Technologies</span>
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-white/10 pt-8">
            {SKILL_GROUPS.map((group) => (
              <div key={group.label} className="space-y-2">
                <dt className="font-mono text-xs uppercase tracking-[0.22em] text-[#E85B28]">
                  {group.label}
                </dt>
                <dd className="text-sm leading-relaxed text-[#9E9EA6]">
                  {group.items.join(" · ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Selected Case Studies */}
        <section aria-labelledby="case-studies-heading" className="space-y-6 border-t border-white/10 pt-12">
          <h2
            id="case-studies-heading"
            className="font-serif-editorial text-3xl font-normal text-[#EDEDED]"
          >
            Verified Case Studies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CASE_STUDY_INDEX.map((study) => (
              <Link
                key={study.slug}
                href={study.path}
                className="group flex items-start justify-between gap-4 border border-white/12 bg-[#0A0A0A] p-5 transition-colors hover:border-[#E85B28]"
              >
                <div className="space-y-1">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E85B28]">
                    {study.number} · {study.status}
                  </span>
                  <h3 className="font-condensed text-xl font-bold uppercase tracking-[0.04em] text-[#EDEDED] group-hover:text-[#E85B28] transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#9E9EA6]">
                    {study.subtitle}
                  </p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="mt-1 shrink-0 text-[#9E9EA6] group-hover:text-[#E85B28] transition-colors"
                />
              </Link>
            ))}
          </div>
        </section>
      </article>
    </SubpageShell>
  );
}
