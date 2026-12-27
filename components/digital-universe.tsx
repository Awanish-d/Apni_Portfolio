"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Compass,
  Layers,
  Layout,
  Code2,
  Smartphone,
  Sparkles,
  Rocket,
  FileCode2,
  Database,
  Palette,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { BRAND, UNIVERSE_TILES, type UniverseTile } from "@/data/portfolio";

const ICON_MAP = {
  research: Compass,
  strategy: Layers,
  design: Layout,
  web: Code2,
  mobile: Smartphone,
  brand: Sparkles,
  launch: Rocket,
  frontend: FileCode2,
  backend: Database,
  visual: Palette,
} as const;

export default function DigitalUniverse() {
  const prefersReduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const orbitLayerRef = useRef<HTMLDivElement>(null);
  const [hoveredTile, setHoveredTile] = useState<UniverseTile | null>(null);
  const [activeTileId, setActiveTileId] = useState<string>(UNIVERSE_TILES[0].id);
  const [isVisible, setIsVisible] = useState(false);

  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerSmoothRef = useRef({ x: 0, y: 0 });

  // Intersection visibility gating so offscreen loops never burn CPU
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pointer tracking for 3D depth parallax
  useEffect(() => {
    if (prefersReduced) return;
    const el = stageRef.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      pointerTargetRef.current.x =
        ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      pointerTargetRef.current.y =
        ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };
    const onLeave = () => {
      pointerTargetRef.current.x = 0;
      pointerTargetRef.current.y = 0;
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [prefersReduced]);

  // Canvas 2D atmospheric renderer: reflective rings, luminous energy ribbon & embers
  useEffect(() => {
    if (prefersReduced || !isVisible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isCompact = false;
    let coreGrad: CanvasGradient | null = null;
    let floorGrad: CanvasGradient | null = null;
    let lastResizeW = 0;
    let lastResizeH = 0;

    const rebuildGradients = () => {
      const coreR = Math.min(width, height) * 0.46;
      coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, coreR);
      coreGrad.addColorStop(0, "rgba(232,91,40,0.22)");
      coreGrad.addColorStop(0.45, "rgba(130,36,12,0.11)");
      coreGrad.addColorStop(1, "rgba(5,5,5,0)");

      const floorR = width * 0.44;
      floorGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, floorR);
      floorGrad.addColorStop(0, "rgba(232,91,40,0.22)");
      floorGrad.addColorStop(0.5, "rgba(110,28,8,0.08)");
      floorGrad.addColorStop(1, "rgba(5,5,5,0)");
    };

    const resize = (force = false) => {
      const rect = canvas.getBoundingClientRect();
      const nextW = Math.max(1, rect.width);
      const nextH = Math.max(1, rect.height);
      if (
        !force &&
        lastResizeW > 0 &&
        Math.abs(nextW - lastResizeW) < 4 &&
        Math.abs(nextH - lastResizeH) < 96
      ) {
        return;
      }
      lastResizeW = nextW;
      lastResizeH = nextH;
      isCompact = window.innerWidth < 768;
      dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.25 : 1.75);
      width = nextW;
      height = nextH;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildGradients();
    };
    resize(true);
    const onResize = () => resize(false);
    window.addEventListener("resize", onResize, { passive: true });

    // Pre-seed floating embers scaled to viewport capability
    const emberCount = isCompact ? 45 : 80;
    const ribbonSamples = isCompact ? 48 : 68;
    const embers = Array.from({ length: emberCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.9,
      speed: 0.012 + Math.random() * 0.025,
      drift: (Math.random() - 0.5) * 0.014,
      phase: Math.random() * Math.PI * 2,
      ember: Math.random() < 0.72,
    }));

    const startTime = performance.now();
    let raf = 0;
    let isHidden = document.hidden;

    const drawRibbonPass = (
      t: number,
      front: boolean,
      cx: number,
      cy: number,
      rx: number,
      ry: number
    ) => {
      const samples = ribbonSamples;
      const trailDuration = 5.4;
      for (let i = 0; i < samples; i++) {
        const u0 = i / samples;
        const u1 = (i + 1) / samples;
        const tau0 = t - (1 - u0) * trailDuration;
        const tau1 = t - (1 - u1) * trailDuration;

        const z0 = Math.sin(tau0 * 0.72);
        const z1 = Math.sin(tau1 * 0.72);
        const isFront = (z0 + z1) * 0.5 >= 0;
        if (isFront !== front) continue;

        const x0 =
          cx +
          Math.cos(tau0 * 0.72) * rx +
          Math.sin(tau0 * 0.31) * (rx * 0.22);
        const y0 =
          cy +
          Math.sin(tau0 * 0.96) * ry +
          Math.cos(tau0 * 0.43) * (ry * 0.28);

        const x1 =
          cx +
          Math.cos(tau1 * 0.72) * rx +
          Math.sin(tau1 * 0.31) * (rx * 0.22);
        const y1 =
          cy +
          Math.sin(tau1 * 0.96) * ry +
          Math.cos(tau1 * 0.43) * (ry * 0.28);

        const age = Math.pow(u1, 1.5);
        const alpha = age * (front ? 0.85 : 0.42);
        const glowW = (front ? 2.8 : 1.8) + age * 2.2;

        // Heat cooling along the trail: bright peach/ivory head -> burnt orange -> deep ember
        const r = Math.round(145 + age * 110);
        const g = Math.round(35 + age * (age > 0.86 ? 195 : 88));
        const b = Math.round(12 + age * (age > 0.86 ? 180 : 32));

        ctx.strokeStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        ctx.lineWidth = glowW;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();

        // Outer soft bloom near head
        if (age > 0.65) {
          ctx.strokeStyle = `rgba(232,91,40,${((age - 0.65) * 0.45).toFixed(3)})`;
          ctx.lineWidth = glowW * 5.5;
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.stroke();
        }
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (isHidden) return;
      const t = (now - startTime) * 0.001;

      // Smooth pointer state and write directly to DOM / CSS variables (zero React re-renders)
      pointerSmoothRef.current.x +=
        (pointerTargetRef.current.x - pointerSmoothRef.current.x) * 0.07;
      pointerSmoothRef.current.y +=
        (pointerTargetRef.current.y - pointerSmoothRef.current.y) * 0.07;

      const px = pointerSmoothRef.current.x;
      const py = pointerSmoothRef.current.y;

      if (portraitRef.current) {
        portraitRef.current.style.transform = `translate3d(${(px * -10).toFixed(1)}px, ${(py * -6).toFixed(1)}px, 0)`;
      }
      if (orbitLayerRef.current) {
        orbitLayerRef.current.style.setProperty("--ux", px.toFixed(4));
        orbitLayerRef.current.style.setProperty("--uy", py.toFixed(4));
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5 + px * -18;
      const cy = height * 0.49 + py * -10;
      const floorY = height * 0.82;

      // 1. Deep ember ambient core behind silhouette (cached gradient)
      if (coreGrad) {
        const coreR = Math.min(width, height) * 0.46;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = coreGrad;
        ctx.fillRect(-coreR, -coreR, coreR * 2, coreR * 2);
        ctx.restore();
      }

      // 2. Reflective dark floor pool + ember shimmer (cached gradient)
      const headX =
        cx +
        Math.cos(t * 0.72) * (width * 0.34) +
        Math.sin(t * 0.31) * (width * 0.06);
      if (floorGrad) {
        const floorR = width * 0.44;
        ctx.save();
        ctx.translate(width * 0.5 + (headX - cx) * 0.3, floorY);
        ctx.fillStyle = floorGrad;
        ctx.fillRect(-floorR, -height * 0.16, floorR * 2, height * 0.36);
        ctx.restore();
      }

      // 3. Concentric floor energy rings
      ctx.save();
      for (let i = 1; i <= 4; i++) {
        const erx = width * (0.1 + i * 0.085);
        const ery = erx * 0.145;
        ctx.strokeStyle =
          i === 2
            ? "rgba(232,91,40,0.34)"
            : `rgba(237,237,237,${0.05 + (4 - i) * 0.02})`;
        ctx.lineWidth = i === 2 ? 1.4 : 0.9;
        ctx.beginPath();
        ctx.ellipse(width * 0.5, floorY + 12, erx, ery, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // 4. Vertical back halo ring around the central silhouette
      const haloR = Math.min(width, height) * 0.19;
      ctx.strokeStyle = `rgba(232,91,40,${0.26 + Math.sin(t * 1.4) * 0.08})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy - 10, haloR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(237,237,237,0.07)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy - 10, haloR * 1.24, 0, Math.PI * 2);
      ctx.stroke();

      // 5. Ribbon pass behind central frame
      drawRibbonPass(t, false, cx, cy, width * 0.36, height * 0.24);

      // 6. Floating embers
      for (const e of embers) {
        e.y -= e.speed * 0.016;
        e.x += Math.sin(t * 0.6 + e.phase) * e.drift * 0.016;
        if (e.y < -0.05) {
          e.y = 1.05;
          e.x = Math.random();
        }
        const ex = e.x * width + px * -12;
        const ey = e.y * height + py * -8;
        const flicker = 0.45 + 0.55 * Math.sin(t * 2.2 + e.phase);
        const distHead = Math.hypot(ex - headX, ey - cy);
        const flare = Math.max(0, 1 - distHead / 180) * 0.6;
        const alpha = Math.min(1, (0.25 + flare) * flicker);
        ctx.fillStyle = e.ember
          ? `rgba(232,91,40,${alpha.toFixed(3)})`
          : `rgba(237,237,237,${(alpha * 0.55).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ex, ey, e.r * (1 + flare * 0.9), 0, Math.PI * 2);
        ctx.fill();
      }

      // 7. Ribbon front sweep accent
      drawRibbonPass(t, true, cx, cy, width * 0.36, height * 0.24);

      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      isHidden = document.hidden;
      if (isHidden && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else if (!isHidden && !raf) {
        raf = requestAnimationFrame(frame);
      }
    };

    document.addEventListener("visibilitychange", onVisibility);
    if (!isHidden) {
      raf = requestAnimationFrame(frame);
    }
    return () => {
      if (raf) cancelAnimationFrame(raf);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
    };
  }, [prefersReduced, isVisible]);

  const activeTile =
    hoveredTile ??
    UNIVERSE_TILES.find((t) => t.id === activeTileId) ??
    UNIVERSE_TILES[0];

  return (
    <section
      id="universe"
      ref={sectionRef}
      aria-labelledby="universe-heading"
      className="scroll-mt-16 relative bg-[#050505] border-t border-white/5"
    >
      {/* Desktop: Sticky pinned cinematic room with modest scroll travel */}
      <div
        ref={stageRef}
        className="relative min-h-[100svh] w-full overflow-hidden py-24 lg:py-0 lg:flex lg:items-center lg:justify-center"
      >
        {/* Atmospheric fallback gradient when reduced-motion */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 48%, rgba(232,91,40,0.16) 0%, rgba(16,10,8,0.6) 44%, #050505 78%)",
          }}
        />

        {/* Procedural 2D Canvas Engine (ribbon, floor rings, embers) */}
        {!prefersReduced && (
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />
        )}

        {/* Top-left Scene Header & Edge Micro-Captions (matching section 2 reference) */}
        <div className="container relative z-20 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:top-[76px] flex flex-col gap-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-[#E85B28]">
            Scene 02 — The Creative Universe
          </p>
          <h2
            id="universe-heading"
            className="font-serif-editorial text-4xl md:text-5xl lg:text-[3rem] font-normal leading-[1.04] tracking-[-0.02em] text-[#EDEDED] max-w-2xl"
          >
            Capabilities in <span className="italic text-[#E85B28]">Orbit</span>
          </h2>
          <p className="font-condensed text-[11px] uppercase tracking-[0.26em] text-[#9E9EA6]">
            Strategy · Design · Engineering · Growth
          </p>
        </div>


        <p
          aria-hidden="true"
          className="edge-caption pointer-events-none absolute left-8 bottom-10 z-20 hidden xl:block"
        >
          <span className="text-[#E85B28]">AWANISH-D</span>
          <br />
          Product Strategist
        </p>
        <p
          aria-hidden="true"
          className="edge-caption pointer-events-none absolute right-8 bottom-10 z-20 hidden text-right xl:block"
        >
          Services
          <br />
          Stack
          <br />
          Systems
          <br />
          Impact
        </p>

        {/* Central Backlit Portrait Frame */}
        <div
          ref={portraitRef}
          className="relative z-10 mx-auto mt-10 mb-12 lg:my-0 flex items-center justify-center"
        >
          <div className="relative h-[300px] w-[225px] sm:h-[340px] sm:w-[255px] lg:h-[390px] lg:w-[290px] overflow-hidden border border-[#E85B28]/30 bg-[#070707] shadow-[0_0_90px_rgba(232,91,40,0.22)]">
            <Image
              src={BRAND.portraitSrc}
              alt="Awanish Dohare (AWANISH-D), Full Stack Developer and Digital Product Strategist in Chhattisgarh"
              fill
              sizes="(max-width: 1024px) 255px, 290px"
              className="object-cover object-top grayscale-[42%] contrast-[1.15] brightness-[0.76]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at 50% 35%, transparent 32%, rgba(5,5,5,0.78) 88%), linear-gradient(180deg, rgba(5,5,5,0.18) 0%, transparent 35%, rgba(5,5,5,0.94) 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#E85B28]/25"
            />
          </div>
        </div>

        {/* Desktop Floating 3D Perspective Orbit Cards */}
        <div
          ref={orbitLayerRef}
          className="pointer-events-none absolute inset-0 z-20 hidden lg:block"
          style={{ perspective: "1300px" }}
        >
          {UNIVERSE_TILES.map((tile) => {
            const Icon = ICON_MAP[tile.iconKey];
            const isHovered = hoveredTile?.id === tile.id;
            const depthX = prefersReduced ? 0 : tile.depth * 34;
            const depthY = prefersReduced ? 0 : tile.depth * 22;

            return (
              <button
                key={tile.id}
                type="button"
                onMouseEnter={() => {
                  setHoveredTile(tile);
                  setActiveTileId(tile.id);
                }}
                onMouseLeave={() => setHoveredTile(null)}
                onFocus={() => {
                  setHoveredTile(tile);
                  setActiveTileId(tile.id);
                }}
                onBlur={() => setHoveredTile(null)}
                onClick={() => setActiveTileId(tile.id)}
                className={`pointer-events-auto group absolute text-left transition-[border-color,box-shadow,background-color] duration-300 ${
                  isHovered
                    ? "z-40 border-[#E85B28] bg-[#120c0a]/96 shadow-[0_0_45px_rgba(232,91,40,0.34)]"
                    : "z-20 border-white/12 bg-[#0A0A0A]/94 hover:border-[#E85B28]/80 shadow-[0_20px_50px_rgba(0,0,0,0.72)]"
                } border p-4 rounded-sm`}
                style={{
                  left: `${tile.x}%`,
                  top: `${tile.y}%`,
                  width: `${tile.width}px`,
                  transform: `translate(-50%, -50%) translate3d(calc(var(--ux, 0) * ${depthX}px), calc(var(--uy, 0) * ${depthY}px), ${isHovered ? 40 : 0}px) rotateY(${isHovered ? 0 : tile.tiltY}deg) rotateX(${isHovered ? 0 : tile.tiltX}deg) scale(${isHovered ? 1.07 : 1})`,
                  transition: "transform 280ms cubic-bezier(0.16, 1, 0.3, 1), border-color 250ms, box-shadow 250ms",
                }}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className={`flex h-9 w-9 items-center justify-center border transition-colors ${
                      isHovered
                        ? "border-[#E85B28] bg-[#E85B28]/15 text-[#E85B28]"
                        : "border-white/12 bg-white/[0.03] text-[#EDEDED]/85"
                    }`}
                  >
                    <Icon size={17} />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#9E9EA6]">
                    {tile.kind === "service" ? "SRV" : "CORE"}
                  </span>
                </div>
                <p className="font-condensed text-[15px] font-semibold uppercase tracking-[0.06em] text-[#EDEDED] leading-tight">
                  {tile.label}
                </p>
                <p className="mt-0.5 text-[11px] text-[#9E9EA6] leading-snug">
                  {tile.sublabel}
                </p>
                {/* Thin ember rim edge */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#E85B28] to-transparent transition-opacity duration-300 ${
                    isHovered ? "opacity-100" : "opacity-35"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Active Tile Readout HUD (Desktop bottom center) */}
        <div className="hidden lg:flex pointer-events-none absolute bottom-7 left-1/2 z-30 -translate-x-1/2 items-center gap-4 border border-white/10 bg-[#0A0A0A]/95 px-5 py-2.5 max-w-lg w-[min(92vw,500px)]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#E85B28]" aria-hidden="true" />
          <div className="min-w-0">
            <p className="font-condensed text-[11px] uppercase tracking-[0.24em] text-[#E85B28]">
              {activeTile.label} — {activeTile.sublabel}
            </p>
            <p className="text-xs text-[#EDEDED]/85 leading-relaxed">
              {activeTile.description}
            </p>
          </div>
        </div>

        {/* Mobile & Tablet Clean Recomposition Grid */}
        <div className="container relative z-20 lg:hidden">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {UNIVERSE_TILES.map((tile) => {
              const Icon = ICON_MAP[tile.iconKey];
              const isSelected = activeTileId === tile.id;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => setActiveTileId(tile.id)}
                  className={`text-left border p-3.5 transition-colors ${
                    isSelected
                      ? "border-[#E85B28] bg-[#120c0a]/95"
                      : "border-white/10 bg-[#0A0A0A]/90 hover:border-white/25"
                  }`}
                >
                  <Icon
                    size={16}
                    className={isSelected ? "text-[#E85B28] mb-2" : "text-[#EDEDED]/75 mb-2"}
                  />
                  <p className="font-condensed text-sm font-semibold uppercase tracking-[0.06em] text-[#EDEDED]">
                    {tile.label}
                  </p>
                  <p className="text-[11px] text-[#9E9EA6]">{tile.sublabel}</p>
                </button>
              );
            })}
          </div>
          <div className="mt-4 border border-[#E85B28]/30 bg-[#0A0A0A]/95 p-4">
            <p className="font-condensed text-[11px] uppercase tracking-[0.22em] text-[#E85B28]">
              {activeTile.label} — {activeTile.sublabel}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#EDEDED]/85">
              {activeTile.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
