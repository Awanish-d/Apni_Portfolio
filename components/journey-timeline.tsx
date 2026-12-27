"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { JOURNEY_STAGES } from "@/data/portfolio";

// Measured descending circular arc coordinates inside 1440 x 850 space
// Evenly spaced 16% apart so cards never collide across 1280px–1920px+
const ARC_NODES = [
  { x: 10, y: 31 },
  { x: 26, y: 35 },
  { x: 42, y: 38.5 },
  { x: 58, y: 41 },
  { x: 74, y: 43 },
  { x: 90, y: 44.5 },
] as const;

const PIVOT = { x: 71, y: 5.5 };

export default function JourneyTimeline() {
  const prefersReduced = usePrefersReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(5);
  const [smoothPos, setSmoothPos] = useState(5);
  const targetPosRef = useRef(5);
  const smoothPosRef = useRef(5);
  const rafRef = useRef(0);
  const isVisibleRef = useRef(false);
  const lockTimerRef = useRef<number | null>(null);
  const [isLocked, setIsLocked] = useState(false);

  const scheduleInertia = () => {
    if (prefersReduced || rafRef.current || !isVisibleRef.current) return;
    if (typeof window !== "undefined" && window.innerWidth < 1280) return;

    const tick = () => {
      rafRef.current = 0;
      if (!isVisibleRef.current || document.hidden) return;
      const diff = targetPosRef.current - smoothPosRef.current;
      if (Math.abs(diff) > 0.002) {
        smoothPosRef.current += diff * 0.14;
        setSmoothPos(smoothPosRef.current);
        rafRef.current = requestAnimationFrame(tick);
      } else {
        smoothPosRef.current = targetPosRef.current;
        setSmoothPos(smoothPosRef.current);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  // Visibility & cleanup gating so the dial loop only runs on demand on desktop
  useEffect(() => {
    const el = stageRef.current;
    if (!el || prefersReduced) return;

    const stopRaf = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (!entry.isIntersecting) stopRaf();
      },
      { threshold: 0.02 }
    );
    io.observe(el);

    const onVisibility = () => {
      if (document.hidden) stopRaf();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stopRaf();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
        lockTimerRef.current = null;
      }
    };
  }, [prefersReduced]);

  const displayPos = prefersReduced ? activeIndex : smoothPos;

  // Continuous pointer -> arc projection on desktop (>= 1280px)
  useEffect(() => {
    const el = stageRef.current;
    if (!el || prefersReduced) return;

    const onMove = (e: PointerEvent) => {
      if (isLocked) return;
      if (window.innerWidth < 1280) return;
      const rect = el.getBoundingClientRect();
      const px = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const minX = ARC_NODES[0].x;
      const maxX = ARC_NODES[ARC_NODES.length - 1].x;
      const normalized = Math.max(0, Math.min(1, (px - minX) / (maxX - minX)));
      const continuous = normalized * (JOURNEY_STAGES.length - 1);
      targetPosRef.current = continuous;
      const rounded = Math.round(continuous);
      setActiveIndex((prev) => (prev === rounded ? prev : rounded));
      scheduleInertia();
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    return () => el.removeEventListener("pointermove", onMove);
  });

  const selectStage = (idx: number) => {
    setIsLocked(true);
    setActiveIndex(idx);
    targetPosRef.current = idx;
    if (prefersReduced || (typeof window !== "undefined" && window.innerWidth < 1280)) {
      smoothPosRef.current = idx;
      setSmoothPos(idx);
    } else {
      scheduleInertia();
    }
    if (lockTimerRef.current !== null) window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => setIsLocked(false), 1200);
  };

  const floorIdx = Math.max(
    0,
    Math.min(ARC_NODES.length - 2, Math.floor(displayPos))
  );
  const frac = Math.max(0, Math.min(1, displayPos - floorIdx));
  const nodeA = ARC_NODES[floorIdx];
  const nodeB = ARC_NODES[floorIdx + 1];
  const targetX = nodeA.x + (nodeB.x - nodeA.x) * frac;
  const targetY = nodeA.y + (nodeB.y - nodeA.y) * frac;

  const SvgW = 1000;
  const SvgH = 560;
  const pvx = (PIVOT.x / 100) * SvgW;
  const pvy = (PIVOT.y / 100) * SvgH;
  const tx = (targetX / 100) * SvgW;
  const ty = (targetY / 100) * SvgH;

  const dx = tx - pvx;
  const dy = ty - pvy;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = -dy / dist;
  const ny = dx / dist;
  const halfSpread = 34;

  const primaryAngle = Math.atan2(dy, dx);
  const companionAngle = primaryAngle + 1.15;
  const compLen = 205;
  const cx2 = pvx + Math.cos(companionAngle) * compLen;
  const cy2 = pvy + Math.sin(companionAngle) * compLen;

  const activeStage = JOURNEY_STAGES[activeIndex];

  const railPath = ARC_NODES.map((n, i) => {
    const x = (n.x / 100) * SvgW;
    const y = (n.y / 100) * SvgH;
    return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  return (
    <section
      id="process"
      aria-labelledby="journey-heading"
      className="scroll-mt-16 relative bg-[#050505] border-t border-white/5 overflow-hidden"
    >
      <div
        ref={stageRef}
        className="relative min-h-[100svh] w-full py-24 xl:py-0 xl:h-[850px] flex flex-col justify-between"
      >
        {/* Warm black atmospheric backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 65% 24%, rgba(232,91,40,0.16) 0%, rgba(30,14,8,0.42) 38%, #050505 78%)",
          }}
        />

        {/* Desktop: Glowing Celestial Clock Dial, Volumetric Light Beam & Arc Rail */}
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${SvgW} ${SvgH}`}
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full xl:block"
        >
          <defs>
            <linearGradient
              id="beamGrad"
              x1={pvx.toFixed(2)}
              y1={pvy.toFixed(2)}
              x2={tx.toFixed(2)}
              y2={ty.toFixed(2)}
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFE7D4" stopOpacity="0.82" />
              <stop offset="28%" stopColor="#E85B28" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#E85B28" stopOpacity="0.06" />
            </linearGradient>
            <radialGradient id="pivotGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF5EC" stopOpacity="1" />
              <stop offset="45%" stopColor="#E85B28" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#E85B28" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="nodeFlood" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E85B28" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#E85B28" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle
            cx={pvx.toFixed(2)}
            cy={pvy.toFixed(2)}
            r="268"
            fill="none"
            stroke="rgba(237,237,237,0.12)"
            strokeWidth="1.2"
          />
          <circle
            cx={pvx.toFixed(2)}
            cy={pvy.toFixed(2)}
            r="242"
            fill="none"
            stroke="rgba(232,91,40,0.22)"
            strokeWidth="1"
          />
          <circle
            cx={pvx.toFixed(2)}
            cy={pvy.toFixed(2)}
            r="214"
            fill="none"
            stroke="rgba(237,237,237,0.08)"
            strokeWidth="0.9"
          />

          {/* Rounded radial degree ticks to prevent SSR/CSR hydration float mismatch */}
          {Array.from({ length: 48 }).map((_, i) => {
            const ang = (i / 48) * Math.PI * 2;
            const r1 = i % 4 === 0 ? 226 : 233;
            const r2 = 242;
            return (
              <line
                key={i}
                x1={(pvx + Math.cos(ang) * r1).toFixed(2)}
                y1={(pvy + Math.sin(ang) * r1).toFixed(2)}
                x2={(pvx + Math.cos(ang) * r2).toFixed(2)}
                y2={(pvy + Math.sin(ang) * r2).toFixed(2)}
                stroke={
                  i % 4 === 0
                    ? "rgba(237,237,237,0.34)"
                    : "rgba(237,237,237,0.14)"
                }
                strokeWidth={i % 4 === 0 ? 1.5 : 0.8}
              />
            );
          })}

          <polygon
            points={`${pvx.toFixed(1)},${pvy.toFixed(1)} ${(tx + nx * halfSpread).toFixed(1)},${(ty + ny * halfSpread).toFixed(1)} ${(tx - nx * halfSpread).toFixed(1)},${(ty - ny * halfSpread).toFixed(1)}`}
            fill="url(#beamGrad)"
          />
          <line
            x1={pvx.toFixed(2)}
            y1={pvy.toFixed(2)}
            x2={tx.toFixed(2)}
            y2={ty.toFixed(2)}
            stroke="rgba(255,235,215,0.88)"
            strokeWidth="2.4"
          />
          <circle cx={tx.toFixed(2)} cy={ty.toFixed(2)} r="54" fill="url(#nodeFlood)" />

          <line
            x1={pvx.toFixed(2)}
            y1={pvy.toFixed(2)}
            x2={cx2.toFixed(2)}
            y2={cy2.toFixed(2)}
            stroke="rgba(237,237,237,0.68)"
            strokeWidth="2.2"
          />
          <circle
            cx={(pvx + Math.cos(companionAngle) * 112).toFixed(2)}
            cy={(pvy + Math.sin(companionAngle) * 112).toFixed(2)}
            r="6.5"
            fill="#050505"
            stroke="rgba(237,237,237,0.8)"
            strokeWidth="2"
          />

          <circle cx={pvx.toFixed(2)} cy={pvy.toFixed(2)} r="28" fill="url(#pivotGlow)" />
          <circle
            cx={pvx.toFixed(2)}
            cy={pvy.toFixed(2)}
            r="11"
            fill="#FFE6D1"
            stroke="#E85B28"
            strokeWidth="2"
          />

          <path
            d={railPath}
            fill="none"
            stroke="rgba(237,237,237,0.16)"
            strokeWidth="1.5"
          />
          <path
            d={railPath}
            fill="none"
            stroke="#E85B28"
            strokeOpacity="0.6"
            strokeWidth="1.2"
            strokeDasharray="6 8"
          />

          <g transform={`translate(${SvgW * 0.5}, ${SvgH * 0.91})`}>
            {[140, 235, 340, 460].map((r, i) => (
              <ellipse
                key={r}
                cx={0}
                cy={0}
                rx={r}
                ry={r * 0.16}
                fill="none"
                stroke={
                  i === 1
                    ? "rgba(232,91,40,0.42)"
                    : `rgba(237,237,237,${0.12 - i * 0.02})`
                }
                strokeWidth={i === 1 ? 1.6 : 1}
              />
            ))}
          </g>
        </svg>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-48"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(232,91,40,0.22) 0%, rgba(5,5,5,0) 68%)",
          }}
        />

        {/* Top-left Bodoni Serif Title */}
        <div className="container relative z-20 xl:pt-[84px] flex flex-col xl:flex-row xl:items-start justify-between gap-6">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-[#E85B28] mb-3">
              Scene 03 — Concept to Launch Process
            </p>
            <h2
              id="journey-heading"
              className="font-serif-editorial text-4xl sm:text-5xl lg:text-[3.2rem] font-normal uppercase leading-[1.06] tracking-[0.04em] text-[#EDEDED]"
            >
              A Journey
              <br />
              Through <span className="italic text-[#E85B28]">The Build</span>
            </h2>
            <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-condensed text-[10px] uppercase tracking-[0.26em] text-[#9E9EA6]">
              <span>Ideas</span>
              <span className="text-[#E85B28]">·</span>
              <span>Research</span>
              <span className="text-[#E85B28]">·</span>
              <span>Strategy</span>
              <span className="text-[#E85B28]">·</span>
              <span>Design</span>
              <span className="text-[#E85B28]">·</span>
              <span>Launch</span>
            </p>
          </div>

          <p className="edge-caption hidden xl:block text-right pt-2 pr-1 shrink-0">
            Move across
            <br />
            to swing the
            <br />
            dial beam
            <span className="edge-caption-rule ml-auto" />
          </p>
        </div>

        {/* Desktop Interactive Arc Card Deck (>= 1280px, no double-translate) */}
        <div className="relative z-20 hidden xl:block flex-1 w-full">
          {JOURNEY_STAGES.map((stage, idx) => {
            const pos = ARC_NODES[idx];
            const isActive = idx === activeIndex;
            const distance = Math.abs(idx - displayPos);
            const focusScale = isActive
              ? 1.04
              : Math.max(0.92, 1 - distance * 0.025);

            return (
              <button
                key={stage.code}
                type="button"
                onClick={() => selectStage(idx)}
                onFocus={() => selectStage(idx)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") {
                    e.preventDefault();
                    selectStage(Math.min(JOURNEY_STAGES.length - 1, idx + 1));
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    selectStage(Math.max(0, idx - 1));
                  }
                }}
                aria-pressed={isActive}
                className={`group absolute w-[clamp(176px,13.8vw,202px)] text-left transition-[transform,opacity] duration-300 ${
                  isActive ? "z-30" : "z-10 opacity-82 hover:opacity-100"
                }`}
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y - 24}%`,
                  transform: `translate(-50%, 0) scale(${focusScale.toFixed(3)})`,
                }}
              >
                <div className="mb-2.5 flex flex-col items-center">
                  <span
                    className={`font-display text-2xl tracking-[0.06em] transition-colors ${
                      isActive ? "text-[#EDEDED]" : "text-[#EDEDED]/55"
                    }`}
                  >
                    {stage.code}
                  </span>
                  <span
                    className={`mt-1.5 h-3 w-3 rounded-full border transition-[border-color,background-color,box-shadow] duration-300 ${
                      isActive
                        ? "border-[#FFE6D1] bg-[#E85B28] shadow-[0_0_22px_#E85B28]"
                        : "border-white/30 bg-[#0A0A0A]"
                    }`}
                  />
                </div>

                <div
                  className={`relative border p-3.5 transition-[border-color,background-color,box-shadow] duration-300 ${
                    isActive
                      ? "border-[#E85B28] bg-[#120b08]/96 shadow-[0_0_45px_rgba(232,91,40,0.3)]"
                      : "border-white/12 bg-[#0A0A0A]/94"
                  }`}
                >
                  <p className="font-condensed text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E85B28]">
                    {stage.code} / {stage.title}
                  </p>
                  <h3 className="mt-1 font-condensed text-[16px] font-bold uppercase tracking-[0.03em] text-[#EDEDED] leading-tight">
                    {stage.subtitle}
                  </h3>
                  <p className="mt-1.5 text-[10.5px] leading-relaxed text-[#9E9EA6]">
                    {stage.summary}
                  </p>

                  <ul className="mt-2.5 space-y-1 border-t border-white/10 pt-2">
                    {stage.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-1.5 text-[9.5px] leading-snug text-[#EDEDED]/82"
                      >
                        <span className="mt-1 h-1 w-1 rounded-full bg-[#E85B28] shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-2.5 flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.14em] text-[#EDEDED]/60">
                    <span>{stage.ctaLabel}</span>
                    <ArrowUpRight
                      size={11}
                      className={isActive ? "text-[#E85B28]" : "text-[#EDEDED]/40"}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Desktop bottom edge captions */}
        <div className="container relative z-20 hidden xl:flex items-end justify-between pb-7 pointer-events-none">
          <p className="edge-caption">
            Same
            <br />
            Curiosity
            <br />
            A Stronger
            <br />
            Tomorrow
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#9E9EA6]">
            Active Stage:{" "}
            <span className="text-[#E85B28]">
              {activeStage.code} {activeStage.title}
            </span>
          </p>
          <p className="edge-caption text-right">
            Still
            <br />
            Building
            <br />
            What&apos;s
            <br />
            Next
            <span className="edge-caption-rule ml-auto" />
          </p>
        </div>

        {/* Laptop (<=1279px), Tablet & Mobile Vertical Rail */}
        <div className="container relative z-20 mt-10 grid grid-cols-[auto_1fr] gap-4 sm:gap-6 xl:hidden">
          <div
            role="tablist"
            aria-label="Product build stages"
            className="flex flex-col justify-between gap-2 border-l border-white/15 pl-3"
          >
            {JOURNEY_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={stage.code}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => selectStage(idx)}
                  className={`relative min-h-[44px] text-left py-2.5 pr-2 transition-colors ${
                    isActive
                      ? "text-[#E85B28]"
                      : "text-[#9E9EA6] hover:text-[#EDEDED]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[17px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full border transition-[border-color,background-color,box-shadow] ${
                      isActive
                        ? "border-[#FFE6D1] bg-[#E85B28] shadow-[0_0_12px_#E85B28]"
                        : "border-white/25 bg-[#050505]"
                    }`}
                  />
                  <span className="block font-display text-xl leading-none">
                    {stage.code}
                  </span>
                  <span className="font-condensed text-[9px] uppercase tracking-[0.2em]">
                    {stage.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between border border-[#E85B28]/50 bg-[#0A0A0A]/95 p-5 sm:p-7">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#E85B28]">
                {activeStage.code} — {activeStage.title}
              </p>
              <h3 className="mt-2 font-condensed text-2xl sm:text-3xl font-bold uppercase tracking-[0.04em] text-[#EDEDED]">
                {activeStage.subtitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#9E9EA6]">
                {activeStage.summary}
              </p>
              <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                {activeStage.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-center gap-2.5 text-sm text-[#EDEDED]/85"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E85B28] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9E9EA6]">
              <span>{activeStage.ctaLabel}</span>
              <span>
                {activeIndex + 1} / {JOURNEY_STAGES.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
