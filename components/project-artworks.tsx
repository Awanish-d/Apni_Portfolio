import Image from "next/image";
import type { ProjectItem } from "@/data/portfolio";

/**
 * Real Vercel browser capture for Fetchora (scrollbar cropped cleanly)
 * and a sharp editorial preview for Project Atlas (public repo MVP).
 */
export function ProjectArtwork({ project }: { project: ProjectItem }) {
  if (project.visualTheme === "fetchora" && project.screenshotSrc) {
    return (
      <div className="flex h-full w-full flex-col bg-[#070709]">
        <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#0E0E10] px-3.5 py-2 shrink-0">
          <span className="h-2 w-2 rounded-full bg-[#E85B28]/60" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="ml-2 font-mono text-[10px] text-[#9E9EA6] truncate">
            universal-downloade.vercel.app
          </span>
        </div>
        <div className="relative flex-1 w-full overflow-hidden">
          <Image
            src={project.screenshotSrc}
            alt="Fetchora (UniversalDownloader) full-stack web application deployed on Vercel"
            fill
            sizes="(max-width: 1024px) 100vw, 600px"
            className="object-cover object-top scale-[1.03] origin-left"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0D0D0F] p-6 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 h-48 w-48 rounded-full blur-[70px] opacity-25"
        style={{
          background: "radial-gradient(circle, #E85B28 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <span className="grid h-6 w-6 place-items-center bg-[#E85B28] font-display text-xs text-[#050505]">
            A
          </span>
          <span className="font-condensed text-sm font-bold uppercase tracking-[0.08em] text-[#EDEDED]">
            Project Atlas
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9E9EA6]">
          Next.js 16 · Supabase
        </span>
      </div>

      <div className="relative z-10 my-auto py-4 space-y-4">
        <h4 className="font-serif-editorial text-2xl sm:text-3xl font-normal leading-tight text-[#EDEDED]">
          Structured paths for <span className="italic text-[#E85B28]">learning</span>, building, and tracking progress
        </h4>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { n: "01", t: "Web Foundations" },
            { n: "02", t: "Frontend Eng." },
            { n: "03", t: "Backend Systems" },
          ].map((path) => (
            <div
              key={path.n}
              className="border border-white/12 bg-[#070709] p-3"
            >
              <span className="block font-mono text-[10px] text-[#E85B28] tabular-nums">
                {path.n}
              </span>
              <span className="mt-0.5 block text-xs text-[#EDEDED]/90">
                {path.t}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9E9EA6]">
        <span>Public Repository Preview</span>
        <span className="text-[#E85B28]">CI Passing</span>
      </div>
    </div>
  );
}
