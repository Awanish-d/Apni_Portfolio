"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { BRAND, SOCIAL_LINKS } from "@/data/portfolio";

/**
 * Closing poster footer featuring the ivory-to-ember AWANISH-D wordmark over atmospheric fog.
 */
export default function SiteFooter() {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLElement>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = stageRef.current;
    if (!el || prefersReduced) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      tx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      ty = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
    };
    const tick = () => {
      cx += (tx - cx) * 0.055;
      cy += (ty - cy) * 0.055;
      setPointer({ x: cx, y: cy });
      raf = requestAnimationFrame(tick);
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, [prefersReduced]);

  const wordStyle = prefersReduced
    ? undefined
    : {
        transform: `translate3d(${(pointer.x * -14).toFixed(1)}px, ${(pointer.y * -8).toFixed(1)}px, 0)`,
      };

  return (
    <footer
      ref={stageRef}
      aria-label="AWANISH-D Finale Footer"
      className="relative min-h-[82svh] w-full overflow-hidden bg-[#050505] border-t border-white/10 flex flex-col justify-between"
    >
      {/* Atmospheric Burnt-Orange Smoke & Ember Furnace Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="animate-ember-pulse absolute left-1/2 top-[50%] h-[74vh] w-[96vw] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 44%, rgba(232,91,40,0.46) 0%, rgba(168,46,16,0.26) 40%, rgba(5,5,5,0) 76%)",
          }}
        />
        <div
          className="animate-fog-drift absolute -left-24 top-1/4 h-[52vh] w-[52vw] rounded-full blur-[95px]"
          style={{
            background:
              "radial-gradient(circle, rgba(232,91,40,0.22) 0%, transparent 72%)",
          }}
        />
        <div
          className="animate-fog-drift absolute -right-24 bottom-1/4 h-[52vh] w-[52vw] rounded-full blur-[95px]"
          style={{
            background:
              "radial-gradient(circle, rgba(168,46,16,0.24) 0%, transparent 72%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, transparent 24%, rgba(5,5,5,0.72) 74%, #050505 100%)",
          }}
        />
      </div>

      {/* Top Edge Captions */}
      <div className="container relative z-20 flex items-start justify-between pt-14 md:pt-16 pointer-events-none">
        <p className="edge-caption border-l border-[#E85B28] pl-3">
          Ideas
          <br />
          Strategy
          <br />
          Products
          <br />
          Real Impact
        </p>

        <p className="edge-caption text-right">
          Same
          <br />
          Curiosity
          <br />
          A Stronger
          <br />
          Tomorrow
          <span className="edge-caption-rule ml-auto" />
        </p>
      </div>

      {/* Center Monumental Ivory-to-Ember AWANISH-D Poster Wordmark (Portrait-Free) */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-12">
        <blockquote className="mb-8 text-center font-serif-editorial text-lg sm:text-xl text-[#EDEDED]/88 max-w-md">
          &ldquo;{BRAND.statement}&rdquo;
        </blockquote>

        <div
          aria-hidden="true"
          className="pointer-events-none select-none w-full max-w-[1440px] flex items-center justify-center"
          style={wordStyle}
        >
          <p
            className="wordmark-ivory-ember wordmark-scratch font-display uppercase text-center leading-[0.84] tracking-[-0.02em]"
            style={{
              fontSize: "clamp(4.2rem, 19vw, 17.5rem)",
            }}
          >
            AWANISH-D
          </p>
        </div>

        <p className="mt-8 font-condensed text-[11px] uppercase tracking-[0.34em] text-[#EDEDED]/65 text-center">
          {BRAND.fullName} · {BRAND.position}
        </p>
      </div>

      {/* Bottom Corner Captions + Functional Footer Bar */}
      <div className="container relative z-20 pb-8 space-y-6">
        <div className="hidden sm:flex items-end justify-between pointer-events-none">
          <p className="edge-caption border-l border-[#E85B28] pl-3">
            A
            <br />
            Founder&apos;s
            <br />
            World
          </p>
          <p className="edge-caption text-right">
            Research
            <br />
            Design
            <br />
            Build
            <br />
            Launch
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-white/15 pt-5">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="font-condensed text-xs uppercase tracking-[0.26em] text-[#EDEDED] hover:text-[#E85B28] transition-colors"
            >
              Contact — {BRAND.email}
            </a>
            <Link
              href="/about"
              className="font-condensed text-xs uppercase tracking-[0.22em] text-[#9E9EA6] hover:text-[#EDEDED] transition-colors"
            >
              About
            </Link>
            <Link
              href="/projects"
              className="font-condensed text-xs uppercase tracking-[0.22em] text-[#9E9EA6] hover:text-[#EDEDED] transition-colors"
            >
              Projects
            </Link>
          </div>

          <nav
            aria-label="Social links"
            className="flex flex-wrap items-center justify-center gap-5"
          >
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-condensed text-xs uppercase tracking-[0.22em] text-[#9E9EA6] hover:text-[#EDEDED] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <small className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9E9EA6]">
            &copy; 2026 {BRAND.mark} — All rights reserved
          </small>
        </div>
      </div>
    </footer>
  );
}
