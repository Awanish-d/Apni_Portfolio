import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found on AWANISH-D.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-screen flex-col items-center justify-center bg-[#050505] px-6 text-center text-[#EDEDED]"
    >
      <p className="font-mono text-xs uppercase tracking-[0.36em] text-[#E85B28]">
        Error 404
      </p>
      <h1 className="mt-4 font-display text-6xl sm:text-8xl uppercase tracking-[-0.02em]">
        Lost in <span className="text-[#E85B28]">Orbit</span>
      </h1>
      <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-[#9E9EA6]">
        The page you requested does not exist or may have moved. Explore the
        portfolio home or browse verified project case studies.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 bg-[#E85B28] px-6 font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-[#050505] transition-colors hover:bg-[#FF7E47]"
        >
          <ArrowLeft size={14} strokeWidth={2} />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/projects"
          className="inline-flex h-11 items-center border border-white/20 bg-[#0A0A0A] px-6 font-condensed text-xs font-medium uppercase tracking-[0.22em] text-[#EDEDED] transition-colors hover:border-[#E85B28] hover:text-[#E85B28]"
        >
          <span>View Projects</span>
        </Link>
      </div>
    </main>
  );
}
