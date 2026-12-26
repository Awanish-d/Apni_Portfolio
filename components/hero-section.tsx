"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useReducedMotion } from "motion/react";
import { BRAND } from "@/data/portfolio";

const INTRO_DURATION_SECONDS = 4.6;

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [isComplete, setIsComplete] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const handleSkip = useCallback(() => {
    if (!hasInteracted) {
      setHasInteracted(true);
      setIsComplete(true);
    }
  }, [hasInteracted]);

  useEffect(() => {
    if (shouldReduceMotion || isComplete) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleSkip();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSkip, shouldReduceMotion, isComplete]);

  useEffect(() => {
    if (shouldReduceMotion || isComplete) {
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let canvasWidth = window.innerWidth;
    let canvasHeight = window.innerHeight;
    canvas.width = Math.round(canvasWidth * dpr);
    canvas.height = Math.round(canvasHeight * dpr);
    ctx.scale(dpr, dpr);

    const handleResize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvasWidth = window.innerWidth;
      canvasHeight = window.innerHeight;
      canvas.width = Math.round(canvasWidth * dpr);
      canvas.height = Math.round(canvasHeight * dpr);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    window.addEventListener("resize", handleResize);

    // Subtle pre-generated grain pattern
    const grainCanvas = document.createElement("canvas");
    grainCanvas.width = 160;
    grainCanvas.height = 160;
    const grainCtx = grainCanvas.getContext("2d");
    let grainPattern: CanvasPattern | null = null;
    if (grainCtx) {
      const grainData = grainCtx.createImageData(160, 160);
      const grainPixels = grainData.data;
      for (let i = 0; i < grainPixels.length; i += 4) {
        const val = Math.random() * 255;
        grainPixels[i] = val;
        grainPixels[i + 1] = val;
        grainPixels[i + 2] = val;
        grainPixels[i + 3] = Math.random() * 26 + 8;
      }
      grainCtx.putImageData(grainData, 0, 0);
      grainPattern = ctx.createPattern(grainCanvas, "repeat");
    }

    // Load lightweight 18.8 KB optimized JPEG specifically for particle sampling
    const img = new window.Image();
    img.decoding = "async";
    img.src = BRAND.portraitCanvasSrc;
    let imageLoaded = false;

    let portraitParticles: {
      startX: number;
      startY: number;
      x: number;
      y: number;
      tx: number;
      ty: number;
      color: string;
      size: number;
    }[] = [];

    let textParticles: {
      x: number;
      y: number;
      tx: number;
      ty: number;
      vx: number;
      vy: number;
      size: number;
    }[] = [];

    let namePoints: { x: number; y: number }[] = [];
    let portPoints: { x: number; y: number }[] = [];

    const startTime = performance.now();
    let phase = 0;
    let phaseProgress = 0;

    const getGlyphPoints = (
      text: string,
      fontSize: number
    ): { points: { x: number; y: number }[]; textWidth: number; textHeight: number } => {
      const offC = document.createElement("canvas");
      const offT = offC.getContext("2d");
      if (!offT) return { points: [], textWidth: 0, textHeight: 0 };

      offT.font = `bold ${fontSize}px "Geist", "Helvetica Neue", sans-serif`;
      const textWidth = Math.max(1, Math.ceil(offT.measureText(text).width));
      const textHeight = Math.max(1, Math.ceil(fontSize * 1.2));

      offC.width = textWidth;
      offC.height = textHeight;
      offT.fillStyle = "#ffffff";
      offT.font = `bold ${fontSize}px "Geist", "Helvetica Neue", sans-serif`;
      offT.textAlign = "center";
      offT.textBaseline = "middle";
      offT.fillText(text, textWidth / 2, textHeight / 2);

      const data = offT.getImageData(0, 0, textWidth, textHeight).data;
      const points: { x: number; y: number }[] = [];
      const step = canvasWidth < 640 ? 3 : 2;

      for (let y = 0; y < textHeight; y += step) {
        for (let x = 0; x < textWidth; x += step) {
          if (data[(y * textWidth + x) * 4 + 3] > 128) {
            points.push({ x, y });
          }
        }
      }
      return { points, textWidth, textHeight };
    };

    const initTextTargets = () => {
      const fontSize = Math.min(canvasWidth * 0.11, 82);
      const nameData = getGlyphPoints("AWANISH-D", fontSize);
      const portData = getGlyphPoints("PORTFOLIO", fontSize * 0.85);

      const centerX = canvasWidth / 2;
      const centerY = canvasHeight / 2;

      namePoints = nameData.points.map((p) => ({
        x: p.x + centerX - nameData.textWidth / 2,
        y: p.y + centerY - nameData.textHeight / 2,
      }));
      portPoints = portData.points.map((p) => ({
        x: p.x + centerX - portData.textWidth / 2,
        y: p.y + centerY - portData.textHeight / 2,
      }));

      const maxPts = Math.min(2800, Math.max(namePoints.length, portPoints.length));
      textParticles = [];
      for (let i = 0; i < maxPts; i++) {
        const pt = namePoints[i % namePoints.length];
        const angle = Math.random() * Math.PI * 2;
        const radius = 140 + Math.random() * 190;
        textParticles.push({
          x: centerX + Math.cos(angle) * radius,
          y: centerY + Math.sin(angle) * radius,
          tx: pt.x,
          ty: pt.y,
          vx: 0,
          vy: 0,
          size: 1.2 + Math.random() * 0.7,
        });
      }
    };

    const initPortraitParticles = () => {
      // Optimized resolution keeping crisp silhouette with ~5x fewer draw calls
      const isCompact = canvasWidth < 640;
      const pWidth = isCompact ? 110 : 148;
      const pHeight = isCompact ? 146 : 196;
      const offCanvas = document.createElement("canvas");
      const offCtx = offCanvas.getContext("2d");
      if (!offCtx) return;

      offCanvas.width = pWidth;
      offCanvas.height = pHeight;
      offCtx.drawImage(img, 0, 0, pWidth, pHeight);

      const data = offCtx.getImageData(0, 0, pWidth, pHeight).data;
      const centerX = canvasWidth / 2;
      const centerY = canvasHeight / 2;
      const displayHeight = Math.min(canvasHeight * 0.62, canvasWidth * 0.92, 420);
      const scale = displayHeight / pHeight;

      portraitParticles = [];
      for (let y = 0; y < pHeight; y += 1) {
        for (let x = 0; x < pWidth; x += 1) {
          const index = (y * pWidth + x) * 4;
          const r = data[index];
          const g = data[index + 1];
          const b = data[index + 2];
          const alpha = data[index + 3];

          if (alpha > 50) {
            const rawLum = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
            const contrastLum = Math.pow(rawLum, 0.72);
            const grayVal = Math.round(Math.max(28, Math.min(255, contrastLum * 255)));

            const tx = centerX + (x - pWidth / 2) * scale;
            const ty = centerY + (y - pHeight / 2) * scale;
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.min(canvasWidth, canvasHeight) * (0.55 + Math.random() * 0.45);
            const startX = centerX + Math.cos(angle) * radius;
            const startY = centerY + Math.sin(angle) * radius;

            portraitParticles.push({
              startX,
              startY,
              x: startX,
              y: startY,
              tx,
              ty,
              color: `rgb(${grayVal},${grayVal},${grayVal})`,
              size: Math.max(1, scale * (0.42 + contrastLum * 0.42)),
            });
          }
        }
      }
    };

    initTextTargets();
    img.onload = () => {
      imageLoaded = true;
      initPortraitParticles();
    };

    const LERP_FACTOR = 0.18;
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);
    const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const animate = (now: number) => {
      const elapsed = Math.max(0, (now - startTime) / 1000);

      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      if (elapsed < 0.35) {
        phase = 1;
        phaseProgress = Math.min(1, elapsed / 0.35);
      } else if (elapsed < 0.7) {
        phase = 2;
        phaseProgress = Math.min(1, (elapsed - 0.35) / 0.35);
      } else if (elapsed < 1.45) {
        phase = 3;
        phaseProgress = Math.min(1, (elapsed - 0.7) / 0.75);
      } else if (elapsed < 2.15) {
        phase = 4;
        phaseProgress = Math.min(1, (elapsed - 1.45) / 0.7);
      } else if (elapsed < 2.55) {
        phase = 5;
        phaseProgress = Math.min(1, (elapsed - 2.15) / 0.4);
      } else if (elapsed < 3.35) {
        phase = 6;
        phaseProgress = Math.min(1, (elapsed - 2.55) / 0.8);
      } else if (elapsed < 4.05) {
        phase = 7;
        phaseProgress = Math.min(1, (elapsed - 3.35) / 0.7);
      } else if (elapsed < INTRO_DURATION_SECONDS) {
        phase = 8;
        phaseProgress = Math.min(1, (elapsed - 4.05) / (INTRO_DURATION_SECONDS - 4.05));
      } else {
        setIsComplete(true);
        return;
      }

      const centerX = canvasWidth / 2;
      const centerY = canvasHeight / 2;

      if (phase === 1) {
        const p = easeOutCubic(phaseProgress);
        const radius = Math.max(0, p * 4);
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();

        const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 40);
        grad.addColorStop(0, "rgba(255,255,255,0.5)");
        grad.addColorStop(0.5, "rgba(255,255,255,0.12)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 40, 0, Math.PI * 2);
        ctx.fill();
      } else if (phase === 2) {
        const p = easeOutCubic(phaseProgress);
        const heightFactor = Math.sin(p * Math.PI * 0.5) * 90;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(centerX - 1.5, centerY - heightFactor, 3, heightFactor * 2);

        const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 60);
        grad.addColorStop(0, "rgba(255,255,255,0.18)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(centerX - 30, centerY - heightFactor - 30, 60, heightFactor * 2 + 60);
      } else if (phase === 3) {
        const p = easeOutQuart(phaseProgress);
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = Math.max(0, Math.min(1, p * 1.4));
        for (let i = 0; i < textParticles.length; i++) {
          const tp = textParticles[i];
          const target = namePoints[i % namePoints.length];
          tp.x += (target.x - tp.x) * LERP_FACTOR;
          tp.y += (target.y - tp.y) * LERP_FACTOR;
          ctx.fillRect(tp.x, tp.y, tp.size, tp.size);
        }
        ctx.globalAlpha = 1;
      } else if (phase === 4) {
        ctx.fillStyle = "#ffffff";
        for (let i = 0; i < textParticles.length; i++) {
          const tp = textParticles[i];
          const target = portPoints[i % portPoints.length];
          tp.x += (target.x - tp.x) * LERP_FACTOR;
          tp.y += (target.y - tp.y) * LERP_FACTOR;
          ctx.fillRect(tp.x, tp.y, tp.size, tp.size);
        }
      } else if (phase === 5) {
        const p = easeOutCubic(phaseProgress);
        const opacity = Math.max(0, 1 - p * 0.85);
        ctx.fillStyle = `rgba(255,255,255,${opacity.toFixed(3)})`;
        for (let i = 0; i < textParticles.length; i++) {
          const tp = textParticles[i];
          tp.vx = (tp.vx + (Math.random() - 0.5) * 4.5 * p) * 0.94;
          tp.vy = (tp.vy + (Math.random() - 0.5) * 4.5 * p - 0.2 * p) * 0.94;
          tp.x += tp.vx;
          tp.y += tp.vy;
          const sz = Math.max(0.5, tp.size * (1 - p * 0.4));
          ctx.fillRect(tp.x, tp.y, sz, sz);
        }
      } else if (phase === 6 && imageLoaded && portraitParticles.length > 0) {
        const p = easeOutExpo(phaseProgress);
        ctx.globalAlpha = Math.max(0, Math.min(1, p * 1.4));
        for (let i = 0; i < portraitParticles.length; i++) {
          const pt = portraitParticles[i];
          pt.x = pt.startX + (pt.tx - pt.startX) * p;
          pt.y = pt.startY + (pt.ty - pt.startY) * p;
          ctx.fillStyle = pt.color;
          ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
        }
        ctx.globalAlpha = 1;
      } else if (phase === 7 && imageLoaded && portraitParticles.length > 0) {
        for (let i = 0; i < portraitParticles.length; i++) {
          const pt = portraitParticles[i];
          ctx.fillStyle = pt.color;
          ctx.fillRect(pt.tx, pt.ty, pt.size, pt.size);
        }
      } else if (phase === 8 && imageLoaded && portraitParticles.length > 0) {
        const alpha = Math.max(0, 1 - easeInOutCubic(phaseProgress));
        ctx.globalAlpha = alpha;
        for (let i = 0; i < portraitParticles.length; i++) {
          const pt = portraitParticles[i];
          ctx.fillStyle = pt.color;
          ctx.fillRect(pt.tx, pt.ty, pt.size, pt.size);
        }
        ctx.globalAlpha = 1;
      }

      if (phase >= 3 && phase <= 8 && grainPattern) {
        ctx.globalAlpha = 0.03;
        ctx.fillStyle = grainPattern;
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        ctx.globalAlpha = 1;
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [shouldReduceMotion, isComplete]);

  if (shouldReduceMotion || isComplete) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Opening intro animation"
      className="fixed inset-0 z-[100] bg-[#050505] overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full block"
      />

      <button
        type="button"
        onClick={handleSkip}
        aria-label="Skip intro animation"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2.5 border border-white/30 bg-[#0A0A0A]/90 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#EDEDED] backdrop-blur-sm transition-colors hover:border-[#E85B28] hover:text-[#E85B28] focus-visible:outline-2 focus-visible:outline-[#E85B28]"
      >
        <span>Skip Intro</span>
        <kbd className="border border-white/25 bg-white/10 px-1.5 py-0.5 text-[10px]">
          Esc
        </kbd>
      </button>
    </div>
  );
}
