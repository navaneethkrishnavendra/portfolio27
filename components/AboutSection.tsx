import React from "react";
import { GraduationCap, Compass, MapPin, Mic } from "lucide-react";
import {
  ABOUT_STATEMENT,
  CASE_STUDY_VISITS,
  EDUCATION,
  INTERESTS,
  LANGUAGES,
  SITE_META,
  TALKS_ATTENDED,
  WORKSHOPS,
} from "@/data/portfolio";
import { Tilt3DCard } from "./Tilt3DCard";

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 drafting-grid border-b border-[var(--border)]">
      <div className="arch-container">
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-10 pb-6 border-b border-[var(--border-strong)]">
          <span className="font-mono text-xs text-[#FF5900]">05</span>
          <span className="w-8 h-px bg-[#FF5900]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
            Profile &amp; Trajectory
          </span>
        </div>

        {/* Portrait + Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4">
            <Tilt3DCard maxTilt={7} className="border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3">
              <div className="aspect-[3/4] overflow-hidden bg-[#151515]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SITE_META.portraitSrc}
                  alt="Portrait of Vendra Navaneeth Krishna"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="pt-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-semibold">{SITE_META.fullName}</p>
                  <p className="font-mono text-[10px] text-[var(--fg-muted)] uppercase tracking-[0.14em]">
                    B.Arch · PMCA
                  </p>
                </div>
                <span className="font-mono text-[10px] text-[#FF5900] border border-[#FF5900]/40 px-2 py-0.5">
                  p.04
                </span>
              </div>
            </Tilt3DCard>

            {/* Languages & Interests */}
            <div className="mt-6 border border-[var(--border)] bg-[var(--bg-elevated)] p-5 space-y-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5900] mb-2.5">
                  Languages
                </p>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((lang) => (
                    <span
                      key={lang}
                      className="font-mono text-xs border border-[var(--border-strong)] px-2.5 py-1"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border-t border-[var(--border)] pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5900] mb-2.5">
                  Interests
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {INTERESTS.map((interest) => (
                    <span
                      key={interest}
                      className="font-mono text-[11px] bg-[var(--bg)] border border-[var(--border)] px-2.5 py-1 text-[var(--fg)]/85"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-12">
            <div>
              <h2 className="font-condensed text-5xl sm:text-7xl font-bold uppercase tracking-tight leading-[0.92]">
                Hey! I&apos;m <span className="text-[#FF5900]">Navaneeth.</span>
              </h2>
              <p className="mt-6 text-lg sm:text-xl leading-relaxed text-[var(--fg)]/90 font-light max-w-3xl">
                {ABOUT_STATEMENT}
              </p>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                {SITE_META.secondaryTagline}
              </p>
            </div>

            {/* Education Architectural Timeline */}
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <GraduationCap className="w-4 h-4 text-[#FF5900]" />
                <h3 className="font-mono text-xs uppercase tracking-[0.22em]">Education Timeline</h3>
              </div>
              <div className="relative border-l border-[#FF5900]/50 pl-6 space-y-7">
                {EDUCATION.map((edu, i) => (
                  <div key={edu.institution} className="relative">
                    <span
                      className={`w-2.5 h-2.5 absolute -left-[29.5px] top-1.5 ${
                        i === 0 ? "bg-[#FF5900]" : "bg-[var(--bg)] border-2 border-[#FF5900]"
                      }`}
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-lg font-semibold">{edu.institution}</h4>
                      <span className="font-mono text-xs text-[#FF5900]">{edu.period}</span>
                    </div>
                    <p className="font-mono text-xs text-[var(--fg-muted)] mt-0.5">{edu.program}</p>
                    <p className="text-sm text-[var(--fg-muted)] mt-2 leading-relaxed">{edu.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Workshops & Case Studies */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#FF5900]" />
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em]">Workshops</h3>
                </div>
                <div className="space-y-4 divide-y divide-[var(--border)]">
                  {WORKSHOPS.map((ws) => (
                    <div key={ws.title} className="pt-3 first:pt-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="font-display font-semibold text-sm">{ws.title}</p>
                        <span className="font-mono text-[10px] text-[#FF5900]">{ws.date}</span>
                      </div>
                      <p className="font-mono text-[10px] text-[var(--fg-muted)] mt-0.5">
                        Mentor: {ws.mentor}
                      </p>
                      <p className="text-xs text-[var(--fg-muted)] mt-1.5 leading-relaxed">
                        {ws.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border border-[var(--border)] bg-[var(--bg-elevated)] p-6 space-y-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FF5900]" />
                  <h3 className="font-mono text-xs uppercase tracking-[0.2em]">Case Study Visits</h3>
                </div>
                <div className="space-y-3">
                  {CASE_STUDY_VISITS.map((v) => (
                    <div key={v.location} className="border-l-2 border-[#FF5900]/60 pl-3.5">
                      <p className="font-display font-semibold text-sm">{v.location}</p>
                      <p className="text-xs text-[var(--fg-muted)] mt-0.5 leading-relaxed">{v.note}</p>
                    </div>
                  ))}
                </div>
                <div className="pt-3 border-t border-[var(--border)]">
                  <div className="flex items-center gap-2 mb-2.5">
                    <Mic className="w-3.5 h-3.5 text-[#FF5900]" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                      Talks Attended ({TALKS_ATTENDED.length})
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--fg-muted)] leading-relaxed">
                    {TALKS_ATTENDED.join(" · ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
