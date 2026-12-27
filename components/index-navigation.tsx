"use client";

import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "universe", label: "Universe", href: "#universe" },
  { id: "process", label: "Process", href: "#process" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "services", label: "Services", href: "#services" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export default function IndexNavigation() {
  const [activeId, setActiveId] = useState<string>("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      const next = window.scrollY > 40;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };

    const handleScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    // IntersectionObserver tracks active section without forced layout on every scroll frame
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    for (const section of sections) io.observe(section);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color] duration-300 ${
          isScrolled
            ? "bg-[#050505]/92 md:bg-[#050505]/86 md:backdrop-blur-md"
            : "bg-gradient-to-b from-[#050505]/92 via-[#050505]/45 to-transparent"
        }`}
      >
        {/* Scroll progress hairline */}
        <div
          ref={progressBarRef}
          aria-hidden="true"
          style={{ transform: "scaleX(0)" }}
          className="h-[2px] w-full origin-left bg-[#E85B28]"
        />

        <div className="container relative flex h-[64px] items-center justify-between gap-4">
          {/* Left: Wordmark + Architectural Roles */}
          <div className="flex items-center gap-4 min-w-0">
            <a
              href="#home"
              className="font-display text-[22px] tracking-[0.04em] text-[#EDEDED] transition-colors hover:text-[#E85B28] whitespace-nowrap"
              aria-label="AWANISH-D Home"
            >
              AWANISH<span className="text-[#E85B28]">-</span>D
            </a>
            <span
              aria-hidden="true"
              className="hidden sm:block h-4 w-[1px] bg-white/20 shrink-0"
            />
            <p className="hidden md:flex items-center gap-2 font-condensed text-[10px] uppercase tracking-[0.26em] text-[#9E9EA6] whitespace-nowrap">
              <span>Founder</span>
              <span className="text-[#E85B28]">·</span>
              <span>Strategist</span>
              <span className="text-[#E85B28]">·</span>
              <span>Builder</span>
            </p>
          </div>

          {/* Center/Right: Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative py-1 font-condensed text-[11px] font-medium uppercase tracking-[0.24em] transition-colors duration-300 ${
                    isActive
                      ? "text-[#EDEDED]"
                      : "text-[#9E9EA6] hover:text-[#EDEDED]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-[#E85B28] transition-transform duration-300 ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Meta + Mobile Burger */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden xl:flex items-center gap-3 font-condensed text-[10px] uppercase tracking-[0.24em] text-[#EDEDED]/55">
              <span>{BRAND.edition}</span>
              <span className="flex items-center gap-1" aria-hidden="true">
                <i className="h-1.5 w-1.5 rounded-full bg-[#E85B28]" />
                <i className="h-1.5 w-1.5 rounded-full bg-white/30" />
                <i className="h-1.5 w-1.5 rounded-full bg-white/15" />
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="lg:hidden relative flex h-11 w-11 items-center justify-center border border-white/15 bg-[#0A0A0A]/80 text-[#EDEDED] transition-colors hover:border-[#E85B28]"
            >
              <span className="sr-only">Menu</span>
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ${
                  menuOpen ? "translate-y-0 rotate-45" : "-translate-y-1.5"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-[1.5px] w-4 bg-current transition-transform duration-300 ${
                  menuOpen ? "translate-y-0 -rotate-45" : "translate-y-1.5"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Architectural hairline rule with subtle notch */}
        <div className="relative h-[1px] w-full overflow-hidden" aria-hidden="true">
          <div
            className={`h-full w-full transition-opacity duration-500 ${
              isScrolled ? "opacity-100" : "opacity-60"
            }`}
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(237,237,237,0.16) 14%, rgba(232,91,40,0.48) 50%, rgba(237,237,237,0.16) 86%, transparent 100%)",
            }}
          />
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <nav
        id="mobile-nav-drawer"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#050505]/98 px-6 pt-28 pb-10 transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          menuOpen
            ? "visible opacity-100 translate-y-0"
            : "invisible pointer-events-none opacity-0 -translate-y-4"
        }`}
      >
        <ul className="space-y-4">
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.id}>
              <a
                href={item.href}
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => setMenuOpen(false)}
                className={`flex items-baseline justify-between border-b border-white/10 py-3 font-display text-4xl uppercase tracking-[0.04em] transition-colors ${
                  activeId === item.id
                    ? "text-[#E85B28]"
                    : "text-[#EDEDED] hover:text-[#E85B28]"
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-[#9E9EA6]">
                  0{idx + 1}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="space-y-2 border-t border-white/10 pt-6">
          <p className="font-condensed text-[11px] uppercase tracking-[0.3em] text-[#E85B28]">
            {BRAND.position}
          </p>
          <p className="text-sm text-[#9E9EA6]">{BRAND.statement}</p>
          <a
            href={`mailto:${BRAND.email}`}
            tabIndex={menuOpen ? 0 : -1}
            className="inline-block pt-2 font-mono text-xs text-[#EDEDED] underline decoration-[#E85B28]/60 underline-offset-4"
          >
            {BRAND.email}
          </a>
        </div>
      </nav>
    </>
  );
}
