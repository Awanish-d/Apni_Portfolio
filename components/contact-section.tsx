"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin } from "lucide-react";
import {
  BRAND,
  buildMailtoHref,
  SERVICES,
  SOCIAL_LINKS,
} from "@/data/portfolio";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setStatusNote(`Email address: ${BRAND.email}`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setStatusNote("Please enter your name and a brief project message.");
      return;
    }

    const subject = `Project Inquiry — ${service} (${name.trim()})`;
    const body = [
      `Name: ${name.trim()}`,
      email.trim() ? `Reply Email: ${email.trim()}` : null,
      `Focus Area: ${service}`,
      "",
      message.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    const href = buildMailtoHref(subject, body);
    setStatusNote(
      "Opening your email client with your message pre-filled. You can also copy the email address directly."
    );
    window.location.href = href;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 relative bg-[#050505] border-t border-white/5 py-24 lg:py-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full opacity-22"
        style={{
          background:
            "radial-gradient(circle, #E85B28 0%, rgba(232,91,40,0.08) 42%, transparent 70%)",
        }}
      />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: Direct Verified Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.36em] text-[#E85B28] mb-4">
                Direct Inquiry
              </p>
              <h2
                id="contact-heading"
                className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.04] tracking-[-0.02em] text-[#EDEDED]"
              >
                Let&apos;s build something{" "}
                <span className="italic text-[#E85B28]">meaningful.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#9E9EA6] max-w-md">
                Available for freelance web development, full-stack builds,
                mobile apps, and product strategy across Raipur, Chhattisgarh,
                and remote collaborations. Reach out directly by email.
              </p>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border border-white/12 bg-[#0A0A0A] p-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail size={16} className="text-[#E85B28] shrink-0" />
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="font-mono text-xs sm:text-sm text-[#EDEDED] hover:text-[#E85B28] transition-colors truncate"
                  >
                    {BRAND.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 border border-white/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#EDEDED]/80 transition-colors hover:border-[#E85B28] hover:text-[#E85B28]"
                >
                  {copied ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>

              <div className="flex items-center gap-3 border border-white/12 bg-[#0A0A0A] p-4 text-xs sm:text-sm text-[#9E9EA6]">
                <MapPin size={16} className="text-[#E85B28] shrink-0" />
                <span>{BRAND.location}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-white/12 bg-[#0A0A0A] px-4 py-3 text-xs text-[#EDEDED] transition-colors hover:border-[#E85B28]"
                >
                  <div>
                    <p className="font-condensed text-sm uppercase tracking-[0.08em]">
                      {link.label}
                    </p>
                    <p className="font-mono text-[9px] text-[#9E9EA6] truncate max-w-[120px]">
                      {link.handle}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="text-[#9E9EA6] transition-colors group-hover:text-[#E85B28]"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Mailto brief composer */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 border border-white/12 bg-[#0A0A0A] p-6 sm:p-9 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
              <p className="font-condensed text-sm uppercase tracking-[0.22em] text-[#EDEDED]">
                Project Brief Composer
              </p>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#9E9EA6]">
                Direct Email
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9E9EA6]">
                  Your Name *
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full border border-white/15 bg-[#050505] px-4 py-3 text-sm text-[#EDEDED] placeholder:text-[#9E9EA6]/75 transition-colors focus:border-[#E85B28] focus:outline-none"
                />
              </label>

              <label className="block space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9E9EA6]">
                  Your Email
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-white/15 bg-[#050505] px-4 py-3 text-sm text-[#EDEDED] placeholder:text-[#9E9EA6]/75 transition-colors focus:border-[#E85B28] focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9E9EA6]">
                Focus Service
              </span>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full border border-white/15 bg-[#050505] px-4 py-3 text-sm text-[#EDEDED] transition-colors focus:border-[#E85B28] focus:outline-none"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title} className="bg-[#050505]">
                    {s.num} — {s.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#9E9EA6]">
                Brief *
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a quick overview of your idea, goals, or questions..."
                className="w-full border border-white/15 bg-[#050505] px-4 py-3 text-sm text-[#EDEDED] placeholder:text-[#9E9EA6]/75 transition-colors focus:border-[#E85B28] focus:outline-none resize-y"
              />
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-3 bg-[#E85B28] px-7 py-3.5 font-condensed text-xs font-semibold uppercase tracking-[0.24em] text-[#050505] transition-colors hover:bg-[#FF7E47]"
              >
                <span>Compose Email Brief</span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
              <span className="font-mono text-[10px] text-[#9E9EA6]">
                Opens your default email client
              </span>
            </div>

            {statusNote && (
              <p
                role="status"
                className="border-l-2 border-[#E85B28] bg-[#050505] px-4 py-2.5 text-xs text-[#EDEDED]/85"
              >
                {statusNote}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
