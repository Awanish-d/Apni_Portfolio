import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { BRAND, SOCIAL_LINKS } from "@/data/portfolio";

interface Crumb {
  label: string;
  href?: string;
}

export default function SubpageShell({
  breadcrumbs,
  children,
}: {
  breadcrumbs: Crumb[];
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#050505] text-[#EDEDED] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-[#E85B28] focus:px-4 focus:py-2 focus:font-condensed focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.2em] focus:text-[#050505]"
      >
        Skip to main content
      </a>

      <div className="film-grain" aria-hidden="true" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/92 backdrop-blur-md">
        <div className="container flex h-[64px] items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-[22px] tracking-[0.04em] text-[#EDEDED] transition-colors hover:text-[#E85B28] whitespace-nowrap"
            aria-label="AWANISH-D Home"
          >
            AWANISH<span className="text-[#E85B28]">-</span>D
          </Link>

          <nav aria-label="Secondary navigation" className="flex items-center gap-5 sm:gap-7">
            <Link
              href="/"
              className="font-condensed text-[11px] font-medium uppercase tracking-[0.22em] text-[#9E9EA6] transition-colors hover:text-[#EDEDED]"
            >
              Home
            </Link>
            <Link
              href="/projects"
              className="font-condensed text-[11px] font-medium uppercase tracking-[0.22em] text-[#9E9EA6] transition-colors hover:text-[#EDEDED]"
            >
              Projects
            </Link>
            <Link
              href="/about"
              className="font-condensed text-[11px] font-medium uppercase tracking-[0.22em] text-[#9E9EA6] transition-colors hover:text-[#EDEDED]"
            >
              About
            </Link>
            <Link
              href="/#contact"
              className="hidden sm:inline-flex h-8 items-center border border-[#E85B28]/60 bg-[#E85B28]/10 px-3.5 font-condensed text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E85B28] transition-colors hover:bg-[#E85B28] hover:text-[#050505]"
            >
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        <div className="container pt-10 pb-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E9EA6]">
            {breadcrumbs.map((crumb, idx) => (
              <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true" className="text-[#E85B28]">/</span>}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-[#EDEDED] transition-colors">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-[#EDEDED]">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        </div>

        {children}

        <div className="container pb-20">
          <div className="border-t border-white/10 pt-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-condensed text-xs uppercase tracking-[0.22em] text-[#9E9EA6] transition-colors hover:text-[#E85B28]"
            >
              <ArrowLeft size={14} strokeWidth={1.75} />
              <span>All Case Studies</span>
            </Link>
            <Link
              href="/#contact"
              className="inline-flex h-10 items-center bg-[#E85B28] px-5 font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-[#050505] transition-colors hover:bg-[#FF7E47]"
            >
              Start a Conversation
            </Link>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/10 bg-[#050505] py-8">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9E9EA6]">
            {BRAND.fullName} · {BRAND.location}
          </p>
          <nav aria-label="Footer social links" className="flex flex-wrap items-center justify-center gap-5">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-condensed text-xs uppercase tracking-[0.2em] text-[#9E9EA6] hover:text-[#EDEDED] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <small className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9E9EA6]">
            &copy; 2026 {BRAND.mark}
          </small>
        </div>
      </footer>
    </div>
  );
}
