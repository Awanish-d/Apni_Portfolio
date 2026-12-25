"use client";

import { ArrowUpRight } from "lucide-react";
import { buildMailtoHref, SERVICES } from "@/data/portfolio";

/**
 * Restored full visible 01–07 services ledger (no accordion hiding descriptions).
 * Styled to match the restored cinematic obsidian + ember aesthetic.
 */
export default function CapabilitiesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-16 relative bg-[#050505] border-t border-white/10 py-24 lg:py-32"
    >
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 pb-8 border-b border-white/12">
          <div className="max-w-3xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-[#E85B28] mb-3">
              Capabilities
            </p>
            <h2
              id="services-heading"
              className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-[#EDEDED]"
            >
              From an <span className="italic text-[#9E9EA6]">idea</span> to a
              complete <span className="text-[#E85B28]">digital business.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#9E9EA6]">
            Seven connected disciplines spanning research, strategy, product
            design, web &amp; mobile engineering, branding, and launch.
          </p>
        </div>

        <ol className="divide-y divide-white/10 border-b border-white/10">
          {SERVICES.map((service) => (
            <li
              key={service.id}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 py-7 lg:py-8 items-start transition-colors hover:bg-white/[0.02] px-2 -mx-2"
            >
              <div className="lg:col-span-1 flex items-center gap-3 lg:block">
                <span className="font-mono text-xs text-[#E85B28]">
                  {service.num}
                </span>
                <span className="lg:hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[#9E9EA6]">
                  {service.phaseLabel}
                </span>
              </div>

              <div className="lg:col-span-4">
                <h3 className="font-condensed text-2xl sm:text-[1.7rem] font-bold uppercase tracking-[0.03em] text-[#EDEDED] transition-colors group-hover:text-[#E85B28]">
                  {service.title}
                </h3>
                <p className="hidden lg:block mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#9E9EA6]">
                  {service.phaseLabel}
                </p>
              </div>

              <p className="lg:col-span-4 text-sm leading-relaxed text-[#9E9EA6]">
                {service.description}
              </p>

              <div className="lg:col-span-3 flex flex-col items-start lg:items-end justify-between gap-3">
                <p className="text-[11px] leading-relaxed text-[#EDEDED]/72 lg:text-right">
                  {service.deliverables.join(" · ")}
                </p>
                <a
                  href={buildMailtoHref(
                    `Inquiry: ${service.title}`,
                    `Hi Awanish,\n\nI'd like to discuss ${service.title}.\n`
                  )}
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#9E9EA6] transition-colors group-hover:text-[#E85B28]"
                >
                  <span>Inquire</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
