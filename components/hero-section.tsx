"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { BRAND } from "@/data/portfolio";

const INTRO_DURATION_SECONDS = 4.2;
const LUMINANCE_BUCKETS = 16;

// Precomputed gamma LUT avoids Math.pow() per portrait pixel
const GAMMA_LUT = new Float32Array(256);
for (let i = 0; i < 256; i++) {
  GAMMA_LUT[i] = Math.pow(i / 255, 0.72);
}

interface PortraitParticle {
  startX: number;
  startY: number;
  tx: number;
  ty: number;
  size: number;
}

interface TextParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

export default function HeroSection() {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [isComplete, setIsComplete] = useState(false);
  const dismissedRef = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const handleSkip = useCallback(() => {
    if (!dismissedRef.current) {
      dismissedRef.current = true;
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
      setIsComplete(true);
    }
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || isComplete) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        if (e.key === " ") e.preventDefault();
        handleSkip();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSkip, shouldReduceMotion, isComplete]);

  useEffect(() => {
    if (shouldReduceMotion || isComplete) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const getDpr = (w: number) =>
      Math.min(window.devicePixelRatio || 1, w < 640 ? 1.25 : 1.75);

    let canvasWidth = window.innerWidth;
    let canvasHeight = window.innerHeight;
    let dpr = getDpr(canvasWidth);

    const applyCanvasSize = (w: number, h: number) => {
      canvasWidth = w;
      canvasHeight = h;
      dpr = getDpr(w);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    applyCanvasSize(canvasWidth, canvasHeight);

    const handleResize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      // Ignore small vertical-only mobile browser chrome resizes to prevent stalls
      if (nextW === canvasWidth && Math.abs(nextH - canvasHeight) < 96) {
        return;
      }
      applyCanvasSize(nextW, nextH);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    // Global .film-grain CSS overlay handles subtle grain without double per-frame CanvasPattern fills

    // Group portrait particles into 16 luminance buckets to cut fillStyle state changes by ~1000x
    const bucketColors: string[] = Array.from(
      { length: LUMINANCE_BUCKETS },
      (_, b) => {
        const lum = Math.round(28 + (b / (LUMINANCE_BUCKETS - 1)) * 227);
        return `rgb(${lum},${lum},${lum})`;
      }
    );
    let portraitBuckets: PortraitParticle[][] = Array.from(
      { length: LUMINANCE_BUCKETS },
      () => []
    );

    const img = new window.Image();
    img.decoding = "async";
    img.src = BRAND.portraitCanvasSrc;
    let imageLoaded = false;

    const isLowPower =
      canvasWidth < 640 ||
      (typeof navigator !== "undefined" &&
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency <= 4);

    let textParticles: TextParticle[] = [];
    let namePoints: { x: number; y: number }[] = [];
    let portPoints: { x: number; y: number }[] = [];

    const getGlyphPoints = (text: string, fontSize: number) => {
      const offC = document.createElement("canvas");
      const offT = offC.getContext("2d", { willReadFrequently: true });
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
      const step = isLowPower ? 5 : 4;

      for (let y = 0; y < textHeight; y += step) {
        for (let x = 0; x < textWidth; x += step) {
          if (data[(y * textWidth + x) * 4 + 3] > 128) {
            points.push({ x, y });
          }
        }
      }
      return { points, textWidth, textHeight };
    };

    let nameReady = false;
    let portReady = false;
    let particlesReady = false;

    const initNameTargets = () => {
      if (nameReady) return;
      nameReady = true;
      const fontSize = Math.min(canvasWidth * 0.11, 82);
      const nameData = getGlyphPoints("AWANISH-D", fontSize);
      const centerX = canvasWidth / 2;
      const centerY = canvasHeight / 2;
      namePoints = nameData.points.map((p) => ({
        x: p.x + centerX - nameData.textWidth / 2,
        y: p.y + centerY - nameData.textHeight / 2,
      }));
    };

    const initPortTargets = () => {
      if (portReady) return;
      portReady = true;
      const fontSize = Math.min(canvasWidth * 0.11, 82);
      const portData = getGlyphPoints("PORTFOLIO", fontSize * 0.85);
      const centerX = canvasWidth / 2;
      const centerY = canvasHeight / 2;
      portPoints = portData.points.map((p) => ({
        x: p.x + centerX - portData.textWidth / 2,
        y: p.y + centerY - portData.textHeight / 2,
      }));
    };

    const ensureTextParticles = () => {
      if (particlesReady) return;
      initNameTargets();
      initPortTargets();
      particlesReady = true;
      const centerX = canvasWidth / 2;
      const centerY = canvasHeight / 2;
      const cap = isLowPower ? 700 : 1250;
      const maxPts = Math.min(cap, Math.max(namePoints.length, portPoints.length));
      textParticles = [];
      for (let i = 0; i < maxPts; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = 140 + Math.random() * 190;
        textParticles.push({
          x: centerX + Math.cos(angle) * radius,
          y: centerY + Math.sin(angle) * radius,
          vx: 0,
          vy: 0,
          size: isLowPower ? 2.0 + Math.random() * 0.6 : 1.7 + Math.random() * 0.6,
        });
      }
    };

    const initPortraitParticles = () => {
      const pWidth = isLowPower ? 54 : 88;
      const pHeight = isLowPower ? 72 : 116;
      const offCanvas = document.createElement("canvas");
      const offCtx = offCanvas.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      offCanvas.width = pWidth;
      offCanvas.height = pHeight;
      offCtx.drawImage(img, 0, 0, pWidth, pHeight);

      const data = offCtx.getImageData(0, 0, pWidth, pHeight).data;
      const centerX = canvasWidth / 2;
      const centerY = canvasHeight / 2;
      const displayHeight = Math.min(canvasHeight * 0.62, canvasWidth * 0.92, 420);
      const scale = displayHeight / pHeight;

      portraitBuckets = Array.from({ length: LUMINANCE_BUCKETS }, () => []);
      for (let y = 0; y < pHeight; y += 1) {
        for (let x = 0; x < pWidth; x += 1) {
          const index = (y * pWidth + x) * 4;
          if (data[index + 3] <= 50) continue;

          const lumByte =
            (data[index] * 77 + data[index + 1] * 150 + data[index + 2] * 29) >> 8;
          const contrastLum = GAMMA_LUT[lumByte];
          const bucketIdx = Math.min(
            LUMINANCE_BUCKETS - 1,
            Math.max(0, Math.round(contrastLum * (LUMINANCE_BUCKETS - 1)))
          );

          const tx = centerX + (x - pWidth / 2) * scale;
          const ty = centerY + (y - pHeight / 2) * scale;
          const angle = Math.random() * Math.PI * 2;
          const radius =
            Math.min(canvasWidth, canvasHeight) * (0.55 + Math.random() * 0.42);

          portraitBuckets[bucketIdx].push({
            startX: centerX + Math.cos(angle) * radius,
            startY: centerY + Math.sin(angle) * radius,
            tx,
            ty,
            size: Math.max(1.2, scale * (0.5 + contrastLum * 0.46)),
          });
        }
      }
    };

    // Spread glyph sampling into tiny idle slices during phases 1–2
    const prepNameTimer = window.setTimeout(() => {
      if (!dismissedRef.current) initNameTargets();
    }, 90);
    const prepPortTimer = window.setTimeout(() => {
      if (!dismissedRef.current) ensureTextParticles();
    }, 200);

    let prepPortraitTimer: number | null = null;
    img.onload = () => {
      imageLoaded = true;
      prepPortraitTimer = window.setTimeout(() => {
        if (!dismissedRef.current) initPortraitParticles();
      }, 0);
    };

    // Pre-cache phase 1/2 glow gradients (no per-frame allocations)
    const dotGlowGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 40);
    dotGlowGrad.addColorStop(0, "rgba(255,255,255,0.5)");
    dotGlowGrad.addColorStop(0.5, "rgba(255,255,255,0.12)");
    dotGlowGrad.addColorStop(1, "rgba(255,255,255,0)");

    const lineGlowGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 60);
    lineGlowGrad.addColorStop(0, "rgba(255,255,255,0.18)");
    lineGlowGrad.addColorStop(1, "rgba(255,255,255,0)");

    let elapsedOffset = 0;
    let segmentStart = performance.now();
    let isPaused = document.hidden;

    const LERP_FACTOR = 0.2;
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);
    const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const drawPortraitBuckets = (progress: number | null) => {
      for (let b = 0; b < LUMINANCE_BUCKETS; b++) {
        const list = portraitBuckets[b];
        if (list.length === 0) continue;
        ctx.fillStyle = bucketColors[b];
        if (progress === null) {
          for (let i = 0; i < list.length; i++) {
            const pt = list[i];
            ctx.fillRect(pt.tx, pt.ty, pt.size, pt.size);
          }
        } else {
          for (let i = 0; i < list.length; i++) {
            const pt = list[i];
            const px = pt.startX + (pt.tx - pt.startX) * progress;
            const py = pt.startY + (pt.ty - pt.startY) * progress;
            ctx.fillRect(px, py, pt.size, pt.size);
          }
        }
      }
    };

    const minFrameGap = isLowPower ? 1000 / 32 : 0;
    let lastDrawNow = 0;

    const animate = (now: number) => {
      if (dismissedRef.current || isPaused) {
        animFrameRef.current = null;
        return;
      }

      if (minFrameGap > 0 && lastDrawNow > 0 && now - lastDrawNow < minFrameGap) {
        animFrameRef.current = requestAnimationFrame(animate);
        return;
      }
      lastDrawNow = now;

      const elapsed = elapsedOffset + Math.max(0, (now - segmentStart) / 1000);
      let phase = 0;
      let phaseProgress = 0;

      if (elapsed < 0.32) {
        phase = 1;
        phaseProgress = Math.min(1, elapsed / 0.32);
      } else if (elapsed < 0.65) {
        phase = 2;
        phaseProgress = Math.min(1, (elapsed - 0.32) / 0.33);
      } else if (elapsed < 1.35) {
        phase = 3;
        phaseProgress = Math.min(1, (elapsed - 0.65) / 0.7);
      } else if (elapsed < 2.0) {
        phase = 4;
        phaseProgress = Math.min(1, (elapsed - 1.35) / 0.65);
      } else if (elapsed < 2.38) {
        phase = 5;
        phaseProgress = Math.min(1, (elapsed - 2.0) / 0.38);
      } else if (elapsed < 3.12) {
        phase = 6;
        phaseProgress = Math.min(1, (elapsed - 2.38) / 0.74);
      } else if (elapsed < 3.7) {
        phase = 7;
        phaseProgress = Math.min(1, (elapsed - 3.12) / 0.58);
      } else if (elapsed < INTRO_DURATION_SECONDS) {
        phase = 8;
        phaseProgress = Math.min(
          1,
          (elapsed - 3.7) / (INTRO_DURATION_SECONDS - 3.7)
        );
      } else {
        dismissedRef.current = true;
        animFrameRef.current = null;
        setIsComplete(true);
        return;
      }

      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      const centerX = canvasWidth / 2;
      const centerY = canvasHeight / 2;

      if (phase === 1) {
        const p = easeOutCubic(phaseProgress);
        const radius = Math.max(0, p * 4);
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.fillStyle = dotGlowGrad;
        ctx.beginPath();
        ctx.arc(0, 0, 40, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (phase === 2) {
        const p = easeOutCubic(phaseProgress);
        const heightFactor = Math.sin(p * Math.PI * 0.5) * 90;
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.fillStyle = lineGlowGrad;
        ctx.fillRect(-30, -heightFactor - 30, 60, heightFactor * 2 + 60);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(-1.5, -heightFactor, 3, heightFactor * 2);
        ctx.restore();
      } else if (phase === 3) {
        if (!particlesReady) ensureTextParticles();
        const p = easeOutQuart(phaseProgress);
        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = Math.max(0, Math.min(1, p * 1.4));
        const nameLen = namePoints.length;
        if (nameLen > 0) {
          for (let i = 0; i < textParticles.length; i++) {
            const tp = textParticles[i];
            const target = namePoints[i % nameLen];
            tp.x += (target.x - tp.x) * LERP_FACTOR;
            tp.y += (target.y - tp.y) * LERP_FACTOR;
            ctx.fillRect(tp.x, tp.y, tp.size, tp.size);
          }
        }
        ctx.globalAlpha = 1;
      } else if (phase === 4) {
        ctx.fillStyle = "#ffffff";
        const portLen = portPoints.length;
        if (portLen > 0) {
          for (let i = 0; i < textParticles.length; i++) {
            const tp = textParticles[i];
            const target = portPoints[i % portLen];
            tp.x += (target.x - tp.x) * LERP_FACTOR;
            tp.y += (target.y - tp.y) * LERP_FACTOR;
            ctx.fillRect(tp.x, tp.y, tp.size, tp.size);
          }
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
      } else if (phase === 6 && imageLoaded) {
        const p = easeOutExpo(phaseProgress);
        ctx.globalAlpha = Math.max(0, Math.min(1, p * 1.4));
        drawPortraitBuckets(p);
        ctx.globalAlpha = 1;
      } else if (phase === 7 && imageLoaded) {
        drawPortraitBuckets(null);
      } else if (phase === 8 && imageLoaded) {
        ctx.globalAlpha = Math.max(0, 1 - easeInOutCubic(phaseProgress));
        drawPortraitBuckets(null);
        ctx.globalAlpha = 1;
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        elapsedOffset += Math.max(0, (performance.now() - segmentStart) / 1000);
        isPaused = true;
        if (animFrameRef.current !== null) {
          cancelAnimationFrame(animFrameRef.current);
          animFrameRef.current = null;
        }
      } else if (!dismissedRef.current) {
        isPaused = false;
        segmentStart = performance.now();
        if (animFrameRef.current === null) {
          animFrameRef.current = requestAnimationFrame(animate);
        }
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);

    if (!isPaused) {
      animFrameRef.current = requestAnimationFrame(animate);
    }

    return () => {
      window.clearTimeout(prepNameTimer);
      window.clearTimeout(prepPortTimer);
      if (prepPortraitTimer !== null) window.clearTimeout(prepPortraitTimer);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      if (animFrameRef.current !== null) {
        cancelAnimationFrame(animFrameRef.current);
        animFrameRef.current = null;
      }
    };
  }, [shouldReduceMotion, isComplete]);

  if (shouldReduceMotion || isComplete) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Opening intro animation"
      onClick={handleSkip}
      className="fixed inset-0 z-[100] bg-[#050505] overflow-hidden cursor-pointer touch-manipulation"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full block"
      />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleSkip();
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 inline-flex min-h-[44px] items-center gap-2.5 border border-white/30 bg-[#0A0A0A]/92 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#EDEDED] transition-colors hover:border-[#E85B28] hover:text-[#E85B28] focus-visible:outline-2 focus-visible:outline-[#E85B28]"
      >
        <span>Skip Intro</span>
        <kbd className="border border-white/25 bg-white/10 px-1.5 py-0.5 text-[10px]">
          Esc
        </kbd>
      </button>
    </div>
  );
}
