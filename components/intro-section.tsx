import Image from "next/image";
import Link from "next/link";
import { BRAND, EXPERIENCE, PRINCIPLES, SKILL_GROUPS } from "@/data/portfolio";

export default function IntroSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 relative overflow-hidden bg-[#070708] border-t border-white/10 py-24 lg:py-32"
    >
      {/* Subtle atmospheric ember glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-1/3 h-[520px] w-[520px] rounded-full opacity-22"
        style={{
          background:
            "radial-gradient(circle, #E85B28 0%, rgba(232,91,40,0.08) 42%, transparent 70%)",
        }}
      />

      <div className="container relative z-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Founder portrait frame */}
          <div className="lg:col-span-4">
            <div className="relative mx-auto lg:mx-0 max-w-xs sm:max-w-sm">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-10 rounded-full opacity-35"
                style={{
                  background:
                    "radial-gradient(circle at 50% 40%, rgba(232,91,40,0.48) 0%, rgba(232,91,40,0.12) 45%, transparent 70%)",
                }}
              />
              <div className="relative border border-white/12 bg-[#0A0A0A] p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#050505]">
                  <Image
                    src={BRAND.portraitSrc}
                    alt="Awanish Dohare (AWANISH-D) — Full Stack Developer & Digital Product Strategist in Raipur, Chhattisgarh"
                    fill
                    sizes="(max-width: 1024px) 80vw, 340px"
                    className="object-cover object-top grayscale-[12%] contrast-[1.06] brightness-[0.94]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(5,5,5,0.2) 0%, transparent 25%, transparent 70%, rgba(5,5,5,0.85) 100%)",
                    }}
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#E85B28] to-transparent" />
                </div>
                <div className="px-2 pt-4 pb-2 space-y-1">
                  <p className="font-condensed text-sm font-bold uppercase tracking-[0.18em] text-[#EDEDED]">
                    {BRAND.fullName}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9E9EA6]">
                    {BRAND.location} · {BRAND.languages}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Bio + Experience + Skills */}
          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-[#E85B28]">
                Profile &amp; Philosophy
              </p>
              <h2
                id="about-heading"
                className="font-serif-editorial text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.1] text-[#EDEDED] max-w-2xl"
              >
                Bridging <span className="italic text-[#E85B28]">business</span>{" "}
                thinking, visual craft, and software execution
              </h2>
              <div className="max-w-2xl space-y-4 text-sm sm:text-base leading-relaxed text-[#9E9EA6]">
                <p>
                  I&apos;m Awanish Dohare (AWANISH-D), a Founder &amp; Digital
                  Product Strategist and Full Stack Developer based in Raipur,
                  Chhattisgarh. I graduated with a Bachelor of Computer
                  Applications (2023–2026) from Sarguja University, Ambikapur.
                </p>
                <p>
                  Professionally, I work as Graphic Designer &amp; Operations
                  Associate at ACADZA while leading product planning, web
                  presence, branding, and launch readiness for AnzoBite™
                  alongside full-stack projects Fetchora (Universal Downloader)
                  and Project Atlas.
                </p>
                <p>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.18em] text-[#E85B28] hover:text-[#FF7E47] transition-colors"
                  >
                    Read full profile &amp; experience →
                  </Link>
                </p>
              </div>
            </div>

            {/* Working Principles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {PRINCIPLES.map((principle) => (
                <div
                  key={principle.num}
                  className="border border-white/10 bg-[#0A0A0A] p-5 space-y-1.5"
                >
                  <span className="font-mono text-[10px] text-[#E85B28] tabular-nums">
                    {principle.num}
                  </span>
                  <h3 className="font-condensed text-base font-bold uppercase tracking-[0.06em] text-[#EDEDED]">
                    {principle.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#9E9EA6]">
                    {principle.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Experience & Education rows */}
            <div className="pt-8 border-t border-white/10 space-y-8">
              <div>
                <h3 className="font-condensed text-sm font-bold uppercase tracking-[0.2em] text-[#EDEDED] mb-4">
                  Experience &amp; Education
                </h3>
                <div className="divide-y divide-white/10 border-y border-white/10">
                  {EXPERIENCE.map((item) => (
                    <article
                      key={item.organization}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-5 items-baseline"
                    >
                      <time className="sm:col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E85B28] tabular-nums">
                        {item.period}
                      </time>
                      <div className="sm:col-span-9 space-y-1">
                        <p className="font-condensed text-base font-bold uppercase tracking-[0.04em] text-[#EDEDED]">
                          {item.organization}{" "}
                          <span className="font-sans text-xs font-normal tracking-normal text-[#9E9EA6] normal-case">
                            — {item.role}
                          </span>
                        </p>
                        <p className="text-xs leading-relaxed text-[#9E9EA6]">
                          {item.highlights[0]}
                        </p>
                      </div>
                    </article>
                  ))}
                  <article className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-5 items-baseline">
                    <time className="sm:col-span-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E85B28] tabular-nums">
                      {BRAND.educationPeriod}
                    </time>
                    <div className="sm:col-span-9">
                      <p className="font-condensed text-base font-bold uppercase tracking-[0.04em] text-[#EDEDED]">
                        {BRAND.education}
                      </p>
                    </div>
                  </article>
                </div>
              </div>

              {/* Clean Skills index */}
              <div>
                <h3 className="font-condensed text-sm font-bold uppercase tracking-[0.2em] text-[#EDEDED] mb-4">
                  Tools &amp; Technologies
                </h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.label} className="space-y-1">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#E85B28]">
                        {group.label}
                      </dt>
                      <dd className="text-sm leading-relaxed text-[#9E9EA6]">
                        {group.items.join(" · ")}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
