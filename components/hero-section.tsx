"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useReducedMotion } from "motion/react";

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [isComplete, setIsComplete] = useState(!!shouldReduceMotion);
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
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
        handleSkip();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleSkip]);

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    // High-DPI support
    const dpr = window.devicePixelRatio || 1;
    let canvasWidth = window.innerWidth;
    let canvasHeight = window.innerHeight;
    canvas.width = canvasWidth * dpr;
    canvas.height = canvasHeight * dpr;
    ctx.scale(dpr, dpr);

    const handleResize = () => {
      if (!canvas) return;
      const newDpr = window.devicePixelRatio || 1;
      canvasWidth = window.innerWidth;
      canvasHeight = window.innerHeight;
      canvas.width = canvasWidth * newDpr;
      canvas.height = canvasHeight * newDpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(newDpr, newDpr);
    };
    window.addEventListener("resize", handleResize);

    // Film grain texture (pre-generated for performance)
    const grainCanvas = document.createElement("canvas");
    grainCanvas.width = 256;
    grainCanvas.height = 256;
    const grainCtx = grainCanvas.getContext("2d")!;
    const grainData = grainCtx.createImageData(256, 256);
    const grainPixels = grainData.data;
    for (let i = 0; i < grainPixels.length; i += 4) {
      const val = Math.random() * 255;
      grainPixels[i] = val;
      grainPixels[i + 1] = val;
      grainPixels[i + 2] = val;
      grainPixels[i + 3] = Math.random() * 30 + 10; // subtle alpha
    }
    grainCtx.putImageData(grainData, 0, 0);

    // Load portrait image
    const img = new window.Image();
    img.src = "/images/awanish-profile.jpg";
    let imageLoaded = false;

    // Particle arrays - pre-allocated for performance
    let portraitParticles: {
      startX: number; startY: number;
      x: number; y: number; tx: number; ty: number;
      color: string; size: number;
    }[] = [];

    let textParticles: {
      x: number; y: number; tx: number; ty: number;
      vx: number; vy: number; size: number;
    }[] = [];

    let namePoints: { x: number; y: number }[] = [];
    let portPoints: { x: number; y: number }[] = [];

    // Animation state
    const startTime = performance.now();
    let phase = 0;
    let phaseProgress = 0;

    // Generate glyph points efficiently using small offscreen canvas
    const getGlyphPoints = (text: string, fontSize: number): { points: { x: number; y: number }[]; textWidth: number; textHeight: number } => {
      const offC = document.createElement("canvas");
      const offT = offC.getContext("2d");
      if (!offT) return { points: [], textWidth: 0, textHeight: 0 };

      // Use smaller canvas for text - just big enough to contain the text
      const measureCanvas = document.createElement("canvas");
      const measureCtx = measureCanvas.getContext("2d")!;
      measureCtx.font = `bold ${fontSize}px "Geist", "Helvetica Neue", sans-serif`;
      const textMetrics = measureCtx.measureText(text);
      const textWidth = Math.ceil(textMetrics.width);
      const textHeight = Math.ceil(fontSize * 1.2);

      offC.width = textWidth;
      offC.height = textHeight;
      offT.fillStyle = "#ffffff";
      offT.font = `bold ${fontSize}px "Geist", "Helvetica Neue", sans-serif`;
      offT.textAlign = "center";
      offT.textBaseline = "middle";
      offT.fillText(text, textWidth / 2, textHeight / 2);

      const imgData = offT.getImageData(0, 0, textWidth, textHeight);
      const data = imgData.data;
      const points: { x: number; y: number }[] = [];

      // Sample at step 2 for good density
      for (let y = 0; y < textHeight; y += 2) {
        for (let x = 0; x < textWidth; x += 2) {
          const idx = (y * textWidth + x) * 4;
          if (data[idx + 3] > 128) {
            points.push({ x, y });
          }
        }
      }
      return { points, textWidth, textHeight };
    };

    // Initialize text glyph targets
    const initTextTargets = () => {
      const fontSize = Math.min(canvasWidth * 0.1, 80);
      const nameData = getGlyphPoints("AWANISH-D", fontSize);
      const portData = getGlyphPoints("PORTFOLIO", fontSize * 0.85);

      namePoints = nameData.points;
      portPoints = portData.points;

      const centerX = canvasWidth / 2;
      const centerY = canvasHeight / 2;

      // Offset to center the text
      const nameOffsetX = centerX - nameData.textWidth / 2;
      const nameOffsetY = centerY - nameData.textHeight / 2;
      const portOffsetX = centerX - portData.textWidth / 2;
      const portOffsetY = centerY - portData.textHeight / 2;

      // Apply offsets to points
      namePoints = namePoints.map(p => ({ x: p.x + nameOffsetX, y: p.y + nameOffsetY }));
      portPoints = portPoints.map(p => ({ x: p.x + portOffsetX, y: p.y + portOffsetY }));

      const maxPts = Math.max(namePoints.length, portPoints.length);

      // Initialize text particles with spring physics
      textParticles = [];
      for (let i = 0; i < maxPts; i++) {
        const pt = namePoints[i % namePoints.length];
        const angle = Math.random() * Math.PI * 2;
        const radius = 150 + Math.random() * 200;
        textParticles.push({
          x: centerX + Math.cos(angle) * radius,
          y: centerY + Math.sin(angle) * radius,
          tx: pt.x,
          ty: pt.y,
          vx: 0,
          vy: 0,
          size: 0.6 + Math.random() * 0.4,
        });
      }
    };

    // Initialize portrait particles
    const initPortraitParticles = () => {
      // High resolution sampling grid preserving aspect ratio
      const pWidth = 240;
      const pHeight = 300;
      const offCanvas = document.createElement("canvas");
      const offCtx = offCanvas.getContext("2d");
      if (!offCtx) return;

      offCanvas.width = pWidth;
      offCanvas.height = pHeight;
      offCtx.drawImage(img, 0, 0, pWidth, pHeight);

      const imgData = offCtx.getImageData(0, 0, pWidth, pHeight);
      const data = imgData.data;

      const centerX = canvasWidth / 2;
      const centerY = canvasHeight / 2;
      const scale = Math.min(canvasWidth, canvasHeight) / 500;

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

            // Tuned contrast curve: boost darker facial details (eyes, beard, shadows) while preserving highlights
            const contrastLum = Math.pow(rawLum, 0.7);
            const grayVal = Math.round(Math.max(30, Math.min(255, contrastLum * 255)));

            const tx = centerX + (x - pWidth / 2) * scale;
            const ty = centerY + (y - pHeight / 2) * scale;
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.min(canvasWidth, canvasHeight) * (0.8 + Math.random() * 0.5);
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
              size: 0.4 + contrastLum * 0.5,
            });
          }
        }
      }
    };

    img.onload = () => {
      imageLoaded = true;
      initTextTargets();
      initPortraitParticles();
    };

    // Motion constants
    const LERP_FACTOR = 0.1;

    // Easing functions
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);
    const easeOutExpo = (t: number) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

    const animate = (now: number) => {
      // Guard against negative or NaN elapsed time
      const elapsed = Math.max(0, (now - startTime) / 1000); // seconds

      // Clear with deep black
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      // Phase timing - ensure phaseProgress is always clamped
      if (elapsed < 0.8) {
        phase = 1;
        phaseProgress = Math.min(1, Math.max(0, elapsed / 0.8));
      } else if (elapsed < 1.6) {
        phase = 2;
        phaseProgress = Math.min(1, Math.max(0, (elapsed - 0.8) / 0.8));
      } else if (elapsed < 3.2) {
        phase = 3;
        phaseProgress = Math.min(1, Math.max(0, (elapsed - 1.6) / 1.6));
      } else if (elapsed < 4.8) {
        phase = 4;
        phaseProgress = Math.min(1, Math.max(0, (elapsed - 3.2) / 1.6));
      } else if (elapsed < 5.8) {
        phase = 5;
        phaseProgress = Math.min(1, Math.max(0, (elapsed - 4.8) / 1.0));
      } else if (elapsed < 7.2) {
        phase = 6; // Portrait assembly (fast, fluid 1.4s)
        phaseProgress = Math.min(1, Math.max(0, (elapsed - 5.8) / 1.4));
      } else if (elapsed < 9.2) {
        phase = 7; // Portrait 2-second hold
        phaseProgress = Math.min(1, Math.max(0, (elapsed - 7.2) / 2.0));
      } else if (elapsed < 10.0) {
        phase = 8; // Fade out particles to website
        phaseProgress = Math.min(1, Math.max(0, (elapsed - 9.2) / 0.8));
      } else {
        setIsComplete(true);
        return;
      }

      const centerX = canvasWidth / 2;
      const centerY = canvasHeight / 2;

      // Phase 1: Black screen + glowing white dot
      if (phase === 1) {
        const p = easeOutCubic(phaseProgress);
        const radius = Math.max(0, p * 4);
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.fill();

        // Glow
        const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 40);
        grad.addColorStop(0, "rgba(255,255,255,0.5)");
        grad.addColorStop(0.5, "rgba(255,255,255,0.1)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 40, 0, Math.PI * 2);
        ctx.fill();
      }
      // Phase 2: Dot stretches vertically into letter "I"
      else if (phase === 2) {
        const p = easeOutCubic(phaseProgress);
        const heightFactor = Math.sin(p * Math.PI * 0.5) * 90;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(centerX - 1.5, centerY - heightFactor, 3, heightFactor * 2);

        // Subtle glow on the I
        const grad = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 60);
        grad.addColorStop(0, "rgba(255,255,255,0.15)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(centerX - 30, centerY - heightFactor - 30, 60, heightFactor * 2 + 60);
      }
      // Phase 3: AWANISH-D formation
      else if (phase === 3) {
        const p = easeOutQuart(phaseProgress);

        // Update text particle targets to namePoints
        textParticles.forEach((tp, i) => {
          const target = namePoints[i % namePoints.length];
          tp.tx = target.x;
          tp.ty = target.y;

          // Direct smooth interpolation (no bouncing/rubber-banding)
          tp.x += (tp.tx - tp.x) * LERP_FACTOR;
          tp.y += (tp.ty - tp.y) * LERP_FACTOR;
        });

        ctx.fillStyle = "#ffffff";
        ctx.globalAlpha = Math.max(0, Math.min(1, p * 1.5));
        textParticles.forEach((tp) => {
          ctx.beginPath();
          ctx.arc(tp.x, tp.y, Math.max(0, tp.size), 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;
      }
      // Phase 4: AWANISH-D transforms into PORTFOLIO
      else if (phase === 4) {
        // Update text particle targets to portPoints
        textParticles.forEach((tp, i) => {
          const target = portPoints[i % portPoints.length];
          tp.tx = target.x;
          tp.ty = target.y;

          tp.x += (tp.tx - tp.x) * LERP_FACTOR;
          tp.y += (tp.ty - tp.y) * LERP_FACTOR;
        });

        ctx.fillStyle = "#ffffff";
        textParticles.forEach((tp) => {
          ctx.beginPath();
          ctx.arc(tp.x, tp.y, Math.max(0, tp.size), 0, Math.PI * 2);
          ctx.fill();
        });
      }
      // Phase 5: PORTFOLIO disintegrates
      else if (phase === 5) {
        const p = easeOutCubic(phaseProgress);
        const opacity = 1 - p * 0.7;

          textParticles.forEach((tp) => {
            // Precise dispersion
            const noiseX = (Math.random() - 0.5) * 4 * p;
            const noiseY = (Math.random() - 0.5) * 4 * p;
            tp.vx = (tp.vx + noiseX) * 0.96;
            tp.vy = (tp.vy + noiseY - 0.2 * p) * 0.96;
            tp.x += tp.vx;
            tp.y += tp.vy;

            ctx.fillStyle = `rgba(255,255,255,${Math.max(0, opacity)})`;
            ctx.beginPath();
            ctx.arc(tp.x, tp.y, Math.max(0, tp.size * (1 - p * 0.5)), 0, Math.PI * 2);
            ctx.fill();
          });
      }
      // Phase 6: Form actual portrait from image pixels (Direct Time-Based Easing)
      else if (phase === 6) {
        if (imageLoaded && portraitParticles.length > 0) {
          const p = easeOutExpo(phaseProgress);

          portraitParticles.forEach((pt) => {
            pt.x = pt.startX + (pt.tx - pt.startX) * p;
            pt.y = pt.startY + (pt.ty - pt.startY) * p;

            ctx.globalAlpha = Math.max(0, Math.min(1, p * 1.5));
            ctx.fillStyle = pt.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, Math.max(0, pt.size), 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.globalAlpha = 1;
        }
      }
      // Phase 7: Solid 2-second hold of particle portrait
      else if (phase === 7) {
        if (imageLoaded && portraitParticles.length > 0) {
          portraitParticles.forEach((pt) => {
            // Keep particles locked to targets during hold
            pt.x = pt.tx;
            pt.y = pt.ty;

            ctx.fillStyle = pt.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, Math.max(0, pt.size), 0, Math.PI * 2);
            ctx.fill();
          });
        }
      }
      // Phase 8: Smooth exit - fade particles to website
      else if (phase === 8) {
        if (imageLoaded && portraitParticles.length > 0) {
          const progress = easeInOutCubic(phaseProgress);
          const alpha = 1 - progress;

          portraitParticles.forEach((pt) => {
            // Very slow drift during fade
            pt.x += (pt.tx - pt.x) * (LERP_FACTOR * 0.2);
            pt.y += (pt.ty - pt.y) * (LERP_FACTOR * 0.2);

            ctx.globalAlpha = Math.max(0, alpha);
            ctx.fillStyle = pt.color;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, Math.max(0, pt.size), 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.globalAlpha = 1;
        }
      }

      // Film grain overlay (subtle, static)
      if (phase >= 3 && phase <= 8) {
        ctx.globalAlpha = 0.03;
        const pattern = ctx.createPattern(grainCanvas, "repeat");
        if (pattern) {
          ctx.fillStyle = pattern;
          ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        }
        ctx.globalAlpha = 1;
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion || isComplete) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] bg-[#050505] overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {/* Skip hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.2em] text-white/30 pointer-events-none z-20">
        <kbd className="px-2 py-0.5 bg-white/5 border border-white/10 rounded">Esc</kbd>
        <span>to skip intro</span>
      </div>
    </div>
  );
}