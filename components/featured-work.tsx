"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { buildMailtoHref, PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ProjectArtwork } from "@/components/project-artworks";
import AnzobiteFlagship from "@/components/anzobite-flagship";

const GitHubMark = ({ size = 15 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
);

export default function FeaturedWork() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const openProjectModal = (project: ProjectItem) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setSelectedProject(project);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    const raf = requestAnimationFrame(() => closeBtnRef.current?.focus());
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      lastTriggerRef.current?.focus();
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 relative bg-[#050505] border-t border-white/10 py-24 lg:py-32 overflow-hidden"
    >
      {/* Subtle section atmospheric wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[80vw] -translate-x-1/2 rounded-full blur-[130px] opacity-16"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(232,91,40,0.45), transparent 72%)",
        }}
      />

      <div className="container relative z-10 space-y-16">
        {/* Scene Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="max-w-3xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-[#E85B28] mb-3">
              Selected Work — Scene 04
            </p>
            <h2
              id="projects-heading"
              className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.06] text-[#EDEDED]"
            >
              Built with <span className="italic text-[#E85B28]">purpose,</span>{" "}
              verified in production.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#9E9EA6]">
            Three verified projects chosen for real product thinking and
            engineering substance — led by AnzoBite™ as the flagship build.
          </p>
        </div>

        {/* Flagship AnzoBite™ Monograph */}
        <AnzobiteFlagship />

        {/* Secondary Selected Engineering Builds */}
        <div className="pt-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-5 border-b border-white/10">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-[#E85B28] mb-2">
                Engineering Builds
              </p>
              <h3 className="font-serif-editorial text-3xl sm:text-4xl font-normal text-[#EDEDED]">
                Further{" "}
                <span className="italic text-[#9E9EA6]">verified</span> work
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E85B28] hover:text-[#FF7E47] transition-colors"
              >
                All Case Studies →
              </Link>
              <Link
                href="/projects/awanish-d-portfolio"
                className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9E9EA6] hover:text-[#EDEDED] transition-colors"
              >
                Portfolio Case Study
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between border border-white/12 bg-[#0A0A0A] p-5 sm:p-6 transition-colors hover:border-[#E85B28]/45"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => openProjectModal(project)}
                    aria-label={`Open ${project.title} quick preview`}
                    className="block w-full overflow-hidden border border-white/12 bg-[#050505] text-left transition-colors hover:border-[#E85B28]/60"
                  >
                    <div className="aspect-[16/10] w-full">
                      <ProjectArtwork project={project} />
                    </div>
                  </button>

                  <div className="mt-6 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#E85B28]">
                        {project.category}
                      </span>
                      <span className="font-mono text-[11px] text-[#9E9EA6] tabular-nums">
                        {project.id}
                      </span>
                    </div>
                    <h4 className="font-condensed text-3xl font-bold uppercase tracking-[0.03em] text-[#EDEDED] transition-colors group-hover:text-[#E85B28]">
                      <Link href={project.caseStudyPath}>
                        {project.title}
                        {project.slug === "universal-downloader" ? " (Universal Downloader)" : ""}
                      </Link>
                    </h4>
                    <p className="text-sm leading-relaxed text-[#9E9EA6]">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={project.caseStudyPath}
                      className="inline-flex h-9 items-center gap-1.5 bg-[#E85B28] px-4 font-condensed text-[11px] font-semibold uppercase tracking-[0.2em] text-[#050505] transition-colors hover:bg-[#FF7E47]"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight size={13} strokeWidth={2} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      className="inline-flex h-9 items-center gap-1.5 border border-white/20 bg-[#050505] px-3.5 font-condensed text-[11px] font-medium uppercase tracking-[0.2em] text-[#EDEDED] transition-colors hover:border-[#E85B28] hover:text-[#E85B28]"
                    >
                      <span>Preview</span>
                    </button>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 border border-white/20 bg-[#050505] px-3.5 font-condensed text-[11px] font-medium uppercase tracking-[0.2em] text-[#EDEDED] transition-colors hover:border-[#E85B28] hover:text-[#E85B28]"
                      >
                        <ExternalLink size={13} strokeWidth={1.75} />
                        <span>Live</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 items-center gap-1.5 border border-white/20 bg-[#050505] px-3.5 font-condensed text-[11px] font-medium uppercase tracking-[0.2em] text-[#EDEDED] transition-colors hover:border-[#E85B28] hover:text-[#E85B28]"
                      >
                        <GitHubMark size={13} />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9E9EA6]">
                    {project.tags.slice(0, 2).join(" · ")}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Case-Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#0A0A0A]"
            >
              <div className="sticky top-0 z-30 flex items-center justify-between border-b border-white/12 bg-[#0A0A0A] px-6 py-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#E85B28]">
                  Project {selectedProject.id} — {selectedProject.title}
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="flex h-8 w-8 items-center justify-center border border-white/18 bg-[#050505] text-[#EDEDED] transition-colors hover:border-[#E85B28] hover:text-[#E85B28]"
                >
                  <X size={16} strokeWidth={1.75} />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="aspect-[16/9] w-full overflow-hidden border border-white/12">
                  <ProjectArtwork project={selectedProject} />
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9E9EA6]">
                    {selectedProject.category} · {selectedProject.status}
                  </p>
                  <h3
                    id="project-modal-title"
                    className="mt-1.5 font-display text-4xl sm:text-5xl uppercase tracking-[-0.01em] text-[#EDEDED]"
                  >
                    {selectedProject.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#9E9EA6]">
                    {selectedProject.description}
                  </p>
                </div>

                {selectedProject.secondaryScreenshotSrc && (
                  <div className="overflow-hidden border border-white/12">
                    <div className="relative aspect-[16/9] w-full bg-[#050505]">
                      <Image
                        src={selectedProject.secondaryScreenshotSrc}
                        alt={`${selectedProject.title} supported platforms screenshot`}
                        fill
                        sizes="(max-width: 768px) 100vw, 720px"
                        className="object-cover object-top scale-[1.03] origin-left"
                      />
                    </div>
                    <p className="border-t border-white/10 bg-[#0E0E10] px-4 py-2.5 font-mono text-[11px] text-[#9E9EA6]">
                      Live view — Supported platforms and workflow
                    </p>
                  </div>
                )}

                <div className="border-t border-white/10 pt-5">
                  <p className="font-condensed text-sm font-bold uppercase tracking-[0.14em] text-[#EDEDED] mb-3">
                    Verified Implementation Highlights
                  </p>
                  <ul className="space-y-2">
                    {selectedProject.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm text-[#9E9EA6]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rotate-45 bg-[#E85B28] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="font-condensed text-sm font-bold uppercase tracking-[0.14em] text-[#EDEDED] mb-2">
                    Key Engineering Focus
                  </p>
                  <p className="text-sm leading-relaxed text-[#9E9EA6]">
                    {selectedProject.challenges}
                  </p>
                </div>

                <p className="border-l-2 border-[#E85B28] pl-3 text-xs text-[#9E9EA6]">
                  {selectedProject.honestNote}
                </p>

                <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  <Link
                    href={selectedProject.caseStudyPath}
                    className="inline-flex h-10 items-center gap-2 bg-[#E85B28] px-5 font-condensed text-xs font-semibold uppercase tracking-[0.22em] text-[#050505] transition-colors hover:bg-[#FF7E47]"
                  >
                    <span>Full Case Study</span>
                    <ArrowUpRight size={14} strokeWidth={2} />
                  </Link>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 border border-white/20 bg-[#050505] px-5 font-condensed text-xs font-medium uppercase tracking-[0.22em] text-[#EDEDED] transition-colors hover:border-[#E85B28] hover:text-[#E85B28]"
                    >
                      <ExternalLink size={14} strokeWidth={1.75} />
                      <span>Live Demo</span>
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 border border-white/20 bg-[#050505] px-5 font-condensed text-xs font-medium uppercase tracking-[0.22em] text-[#EDEDED] transition-colors hover:border-[#E85B28] hover:text-[#E85B28]"
                    >
                      <GitHubMark size={14} />
                      <span>Source Code</span>
                    </a>
                  )}
                  <a
                    href={buildMailtoHref(
                      `Inquiry about ${selectedProject.title}`,
                      `Hi Awanish,\n\nI'd like to discuss ${selectedProject.title} or a similar project.\n`
                    )}
                    className="inline-flex h-10 items-center gap-2 border border-white/20 bg-[#050505] px-5 font-condensed text-xs font-medium uppercase tracking-[0.22em] text-[#EDEDED] transition-colors hover:border-[#E85B28] hover:text-[#E85B28]"
                  >
                    <span>Discuss</span>
                    <ArrowUpRight size={14} strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
