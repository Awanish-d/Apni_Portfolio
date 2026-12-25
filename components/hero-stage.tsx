"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { BRAND } from "@/data/portfolio";

export default function HeroStage() {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReduced) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      setPointer({ x: cx, y: cy });
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [prefersReduced]);

  const wordTransform = prefersReduced
    ? undefined
    : `translate3d(${(pointer.x * -14).toFixed(2)}px, ${(pointer.y * -8).toFixed(2)}px, 0)`;

  const portraitTransform = prefersReduced
    ? undefined
    : `translate3d(${(pointer.x * 16).toFixed(2)}px, ${(pointer.y * 10).toFixed(2)}px, 0)`;

  return (
    <section
      id="home"
      ref={stageRef}
      aria-label="AWANISH-D Hero Stage"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050505] pt-[80px] pb-8"
    >
      {/* Atmospheric ember glow & dark studio depth */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="animate-ember-pulse absolute left-1/2 top-[48%] h-[78vh] w-[88vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(232,91,40,0.34) 0%, rgba(168,46,16,0.16) 38%, rgba(5,5,5,0) 72%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, transparent 26%, rgba(5,5,5,0.72) 72%, #050505 100%)",
          }}
        />
        {/* Subtle horizontal atmospheric streak behind letters */}
        <div className="absolute inset-x-0 top-[52%] h-[1px] bg-gradient-to-r from-transparent via-[#E85B28]/25 to-transparent" />
      </div>

      {/* Bottom-right architectural dot matrix */}
      <div
        aria-hidden="true"
        className="dot-matrix pointer-events-none absolute right-6 bottom-[92px] hidden h-[28px] w-[96px] opacity-65 lg:block xl:right-10"
      />

      {/* Side chevron rail markers (matching reference opening furniture) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 hidden -translate-y-1/2 flex-col gap-5 text-[10px] text-[#EDEDED]/65 lg:flex"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i}>▸</span>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-5 text-[10px] text-[#EDEDED]/65 lg:flex"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i}>◂</span>
        ))}
      </div>

      {/* Top overline framing */}
      <div className="container relative z-20 flex flex-col items-center pt-4 md:pt-8">
        <p className="flex flex-wrap items-center justify-center gap-3 text-center font-condensed text-[11px] font-medium uppercase tracking-[0.28em] text-[#EDEDED]/90 md:text-xs">
          <span className="tracking-[0.35em] text-[#E85B28]" aria-hidden="true">
            •••
          </span>
          <span>From an idea to a complete digital business</span>
          <span className="tracking-[0.35em] text-[#E85B28]" aria-hidden="true">
            •••
          </span>
        </p>
      </div>

      {/* Monumental Wordmark + Layered Portrait Core */}
      <div className="relative z-10 my-auto flex w-full flex-col items-center justify-center px-3 py-6 md:px-6">
        {/* Micro-chips anchored around the giant display word */}
        <div className="container pointer-events-none relative z-20 flex flex-wrap items-center justify-between gap-2 pb-3 sm:pb-4">
          <span className="inline-flex items-center gap-1.5 border border-[#EDEDED]/25 bg-[#EDEDED] px-2.5 py-0.5 font-condensed text-[9px] font-semibold uppercase tracking-[0.18em] text-[#050505] md:text-[10px]">
            • {BRAND.position} •
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 border border-[#EDEDED]/25 bg-[#EDEDED] px-2.5 py-0.5 font-condensed text-[9px] font-semibold uppercase tracking-[0.18em] text-[#050505] md:text-[10px]">
            • Raipur, India •
          </span>
        </div>

        {/* Display Wordmark */}
        <div
          className="relative flex w-full max-w-[1440px] items-center justify-center select-none"
          style={{
            transform: wordTransform,
            willChange: prefersReduced ? undefined : "transform",
          }}
        >
          <h1
            className="wordmark-distressed wordmark-scratch font-display text-center uppercase leading-[0.86] tracking-[-0.015em]"
            style={{
              fontSize: "clamp(3.9rem, 17.5vw, 16.5rem)",
            }}
          >
            AWANISH-D
          </h1>
        </div>

        {/* Actual Portrait — seamlessly integrated with dark vignette + ember rim */}
        <div
          className="relative z-20 mt-6 sm:mt-4 md:-mt-10 lg:-mt-20 w-[min(68vw,275px)] sm:w-[250px] md:w-[270px] lg:w-[300px]"
          style={{
            transform: portraitTransform,
            willChange: prefersReduced ? undefined : "transform",
          }}
        >
          {/* Backlit ember rim halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full blur-3xl opacity-55"
            style={{
              background:
                "radial-gradient(circle at 50% 35%, rgba(232,91,40,0.48), transparent 68%)",
            }}
          />

          <div className="relative aspect-[3/4] overflow-hidden border border-white/10 bg-[#0A0A0A] shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
            <Image
              src={BRAND.portraitSrc}
              alt="Portrait of Awanish Dohare (AWANISH-D), Full Stack Developer and Digital Product Strategist in Raipur, Chhattisgarh"
              fill
              priority
              sizes="(max-width: 640px) 64vw, 330px"
              className="object-cover object-top grayscale-[12%] contrast-[1.08] brightness-[0.92]"
            />
            {/* Seamless dark studio edge vignette + subtle warm lower blend */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(5,5,5,0.28) 0%, transparent 22%, transparent 62%, rgba(5,5,5,0.92) 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                boxShadow: "inset 0 0 42px rgba(5,5,5,0.65)",
              }}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#E85B28] to-transparent" />

            {/* Subtle name plate inside lower portrait fade */}
            <div className="absolute inset-x-0 bottom-3 px-4 text-center">
              <p className="font-condensed text-[11px] font-semibold uppercase tracking-[0.28em] text-[#EDEDED]">
                {BRAND.fullName}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Rail & Scroll Cue */}
      <div className="container relative z-20 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-5 sm:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2.5 bg-[#E85B28] px-5 py-2.5 font-condensed text-xs font-semibold uppercase tracking-[0.24em] text-[#050505] transition-colors hover:bg-[#FF7E47]"
          >
            <span>Explore Projects</span>
            <ArrowDownRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            />
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 border border-white/20 bg-[#0A0A0A]/80 px-5 py-2.5 font-condensed text-xs font-medium uppercase tracking-[0.24em] text-[#EDEDED] transition-colors hover:border-[#E85B28] hover:text-[#E85B28]"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        <a
          href="#universe"
          className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-[#9E9EA6] transition-colors hover:text-[#EDEDED]"
        >
          <span className="h-[1px] w-10 bg-[#E85B28]/70" aria-hidden="true" />
          <span>Scroll into Scene 02</span>
        </a>
      </div>
    </section>
  );
}
