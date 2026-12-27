"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { ANZOBITE_DATA } from "@/data/portfolio";

const SCREEN_TABS = [
  {
    id: "hero",
    label: "Landing Page",
    shortLabel: "Landing",
    url: "anzobite.in",
    src: "/images/projects/anzobite/anzobite-hero.png",
    caption: "Live pre-launch website — Swad Jo Dil Jeet Le.",
  },
  {
    id: "roadmap",
    label: "Launch Roadmap",
    shortLabel: "Roadmap",
    url: "anzobite.in/#launch-cities",
    src: "/images/projects/anzobite/anzobite-roadmap.png",
    caption:
      "Interactive pilot rollout hubs for Baikunthpur, Charcha, and Patna (Korea district, Chhattisgarh).",
  },
  {
    id: "promise",
    label: "Brand Promise",
    shortLabel: "Promise",
    url: "anzobite.in/#why-anzobite",
    src: "/images/projects/anzobite/anzobite-promise.png",
    caption:
      "Thermal-lock packaging, local kitchen focus, transparent pricing, and hygiene standard messaging.",
  },
] as const;

export default function AnzobiteFlagship() {
  const [activeTab, setActiveTab] =
    useState<(typeof SCREEN_TABS)[number]["id"]>("hero");
  const currentScreen =
    SCREEN_TABS.find((t) => t.id === activeTab) ?? SCREEN_TABS[0];

  return (
    <article
      id="anzobite"
      aria-labelledby="anzobite-heading"
      className="scroll-mt-20 relative overflow-hidden border border-white/12 bg-[#080808] p-6 sm:p-10 lg:p-14"
    >
      {/* Subtle atmospheric ember glow anchored behind the masthead & device stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 -right-36 h-[480px] w-[480px] rounded-full opacity-25"
        style={{
          background:
            "radial-gradient(circle, #E85B28 0%, rgba(232,91,40,0.08) 42%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#E85B28]/65 to-transparent"
      />

      {/* Masthead */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="relative h-12 w-12 overflow-hidden border border-[#E85B28]/45 bg-[#7F0000] shrink-0 shadow-[0_0_24px_rgba(232,91,40,0.2)]">
              <Image
                src="/images/projects/anzobite/anzobite-logo-256.png"
                alt="AnzoBite food delivery marketplace logo"
                fill
                sizes="48px"
                className="object-cover"
              />
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#E85B28]">
                01 — Flagship Product Case Study
              </p>
              <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9E9EA6]">
                {ANZOBITE_DATA.status} · {ANZOBITE_DATA.region}
              </p>
            </div>
          </div>

          <h3
            id="anzobite-heading"
            className="font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-[-0.015em] leading-[0.9] text-[#EDEDED]"
          >
            ANZO<span className="text-[#E85B28]">BITE</span>
            <span className="align-super font-mono text-xs tracking-normal text-[#9E9EA6] ml-1">
              ™
            </span>
          </h3>

          <p className="font-serif-editorial text-xl sm:text-2xl italic leading-snug text-[#EDEDED]/92 max-w-2xl">
            &ldquo;{ANZOBITE_DATA.tagline}&rdquo;
          </p>

          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#9E9EA6]">
            {ANZOBITE_DATA.roleSummary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/projects/anzobite"
            className="group inline-flex h-11 items-center gap-2 border border-[#E85B28]/60 bg-[#E85B28]/10 px-5 font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-[#E85B28] transition-colors hover:bg-[#E85B28] hover:text-[#050505]"
          >
            <span>Full Case Study</span>
            <ArrowUpRight
              size={14}
              strokeWidth={2}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
          <a
            href={ANZOBITE_DATA.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-11 items-center gap-2 bg-[#E85B28] px-5 font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-[#050505] transition-colors hover:bg-[#FF7E47]"
          >
            <ExternalLink size={14} strokeWidth={2} />
            <span>Visit anzobite.in</span>
          </a>
          <a
            href={ANZOBITE_DATA.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-11 items-center gap-1.5 border border-white/20 bg-[#0A0A0A] px-5 font-condensed text-xs font-medium uppercase tracking-[0.22em] text-[#EDEDED] transition-colors hover:border-[#E85B28] hover:text-[#E85B28]"
          >
            <span>@anzobite</span>
            <ArrowUpRight
              size={14}
              strokeWidth={1.75}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>

      {/* Real Device Showcase: Framed Browser + Real Android Phone */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 py-12 border-b border-white/10 items-center">
        {/* Left: Real anzobite.in Browser Frame */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="AnzoBite website views"
              className="grid w-full grid-cols-3 sm:inline-flex sm:w-auto max-w-full items-center gap-1 border border-white/12 bg-[#050505] p-1"
            >
              {SCREEN_TABS.map((tab, idx) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    id={`anzobite-tab-${tab.id}`}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    aria-controls="anzobite-screen-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight") {
                        e.preventDefault();
                        const next = SCREEN_TABS[(idx + 1) % SCREEN_TABS.length];
                        setActiveTab(next.id);
                      } else if (e.key === "ArrowLeft") {
                        e.preventDefault();
                        const prev =
                          SCREEN_TABS[(idx - 1 + SCREEN_TABS.length) % SCREEN_TABS.length];
                        setActiveTab(prev.id);
                      }
                    }}
                    className={`h-11 sm:h-9 min-w-0 whitespace-nowrap px-1.5 sm:px-3.5 font-condensed text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.18em] transition-colors ${
                      active
                        ? "bg-[#E85B28] text-[#050505]"
                        : "text-[#9E9EA6] hover:text-[#EDEDED]"
                    }`}
                  >
                    <span className="sm:hidden">{tab.shortLabel}</span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] text-[#9E9EA6] truncate">
              {currentScreen.url}
            </span>
          </div>

          <div
            id="anzobite-screen-panel"
            role="tabpanel"
            aria-labelledby={`anzobite-tab-${currentScreen.id}`}
            className="overflow-hidden border border-white/15 bg-[#050505] shadow-[0_24px_70px_rgba(0,0,0,0.72)]"
          >
            <div className="flex items-center gap-2 border-b border-white/10 bg-[#0E0E10] px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E85B28]/60" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="ml-3 font-mono text-[11px] text-[#9E9EA6] truncate">
                https://www.{currentScreen.url}
              </span>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={currentScreen.src}
                alt={currentScreen.caption}
                fill
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <p className="font-mono text-[11px] leading-relaxed text-[#9E9EA6]">
            {currentScreen.caption}
          </p>
        </div>

        {/* Right: Realistic Android Phone Frame displaying genuine app home UI */}
        <div className="lg:col-span-4 flex flex-col items-center">
          <div className="relative w-full max-w-[260px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-10 rounded-full opacity-35"
              style={{
                background:
                  "radial-gradient(circle, rgba(232,91,40,0.5) 0%, rgba(232,91,40,0.12) 45%, transparent 70%)",
              }}
            />
            <div className="relative rounded-[2.2rem] border border-white/20 bg-[#121214] p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.85)]">
              <div className="mx-auto mb-1.5 h-1 w-12 rounded-full bg-white/15" />
              <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[1.6rem] bg-[#050505]">
                <Image
                  src="/images/projects/anzobite/anzobite-app-home-v2.webp"
                  alt="Actual AnzoBite Android app home screen showing Baikunthpur location, veg mode toggle, grocery banner, food categories, and restaurant discovery"
                  fill
                  sizes="260px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <p className="relative mt-4 text-center font-mono text-[10px] leading-relaxed uppercase tracking-[0.14em] text-[#9E9EA6]">
              Actual Android App Preview · Not Yet on Play Store
            </p>
          </div>
        </div>
      </div>

      {/* 8-Stage Journey Grid */}
      <div className="relative z-10 py-12 border-b border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#E85B28] mb-2">
              Execution Ledger
            </p>
            <h4 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#EDEDED]">
              Idea to{" "}
              <span className="italic text-[#9E9EA6]">pre-launch</span>{" "}
              readiness
            </h4>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9E9EA6] tabular-nums">
            08 Stages
          </span>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
          {ANZOBITE_DATA.journey.map((step) => (
            <li
              key={step.num}
              className="group border-t border-white/15 pt-4 space-y-2 transition-colors hover:border-[#E85B28]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#E85B28] tabular-nums">
                  {step.num}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9E9EA6]">
                  {step.state}
                </span>
              </div>
              <h5 className="font-condensed text-base font-bold uppercase tracking-[0.06em] text-[#EDEDED]">
                {step.stage}
              </h5>
              <p className="text-xs leading-relaxed text-[#9E9EA6]">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* 2x2 implementation status matrix */}
      <div className="relative z-10 pt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
        {ANZOBITE_DATA.statusGroups.map((group) => (
          <div
            key={group.heading}
            className="border border-white/10 bg-[#0C0C0E] p-6"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#E85B28] mb-1.5">
              {group.tag}
            </p>
            <h4 className="font-condensed text-lg font-bold uppercase tracking-[0.05em] text-[#EDEDED] mb-4">
              {group.heading}
            </h4>
            <ul className="space-y-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#9E9EA6]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 rotate-45 bg-[#E85B28]/80 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="relative z-10 mt-8 border-l-2 border-[#E85B28] pl-4 text-xs leading-relaxed text-[#9E9EA6] max-w-3xl">
        {ANZOBITE_DATA.integrityNote}
      </p>
    </article>
  );
}
