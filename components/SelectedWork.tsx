"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Users, Building2, User } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { FacadeComparison } from "./FacadeComparison";
import { Tilt3DCard } from "./Tilt3DCard";

type WorkTab = "All" | "Featured" | "Facade & Interiors" | "Architecture" | "Workshop & Technical";

const TABS: WorkTab[] = [
  "All",
  "Featured",
  "Facade & Interiors",
  "Architecture",
  "Workshop & Technical",
];

function filterProjects(tab: WorkTab): ProjectItem[] {
  switch (tab) {
    case "Featured":
      return PROJECTS.filter((p) => p.featured);
    case "Facade & Interiors":
      return PROJECTS.filter((p) => p.category === "Facade" || p.category === "Interiors");
    case "Architecture":
      return PROJECTS.filter((p) => p.category === "Architecture" || p.slug === "students-activity-centre");
    case "Workshop & Technical":
      return PROJECTS.filter((p) => p.category === "Workshops" || p.category === "Technical Drawings");
    default:
      return PROJECTS;
  }
}

function AttributionBadge({ type }: { type: ProjectItem["attribution"] }) {
  const Icon =
    type === "Individual Work"
      ? User
      : type === "Professional Office Documentation"
      ? Building2
      : Users;
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] border border-[var(--border-strong)] px-2 py-0.5 text-[var(--fg-muted)]">
      <Icon className="w-3 h-3 text-[#FF5900]" />
      {type}
    </span>
  );
}

export function SelectedWork() {
  const [tab, setTab] = useState<WorkTab>("All");
  const visible = filterProjects(tab);
  const facadeProject = PROJECTS.find((p) => p.slug === "facade-designing");

  return (
    <section id="work" className="py-20 md:py-28 drafting-grid border-b border-[var(--border)]">
      <div className="arch-container">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[var(--border-strong)]">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#FF5900]">02</span>
              <span className="w-8 h-px bg-[#FF5900]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
                Curated Exhibition · 71-Page Source Portfolio
              </span>
            </div>
            <h2 className="font-condensed text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.95]">
              Selected Work
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col lg:items-end gap-2">
            <p className="text-sm text-[var(--fg-muted)] lg:text-right max-w-md">
              Ten documented projects spanning facade studies, interiors, residential villas, academic studios, sectional research, and real-world CAD working drawings.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="py-5 flex flex-wrap gap-2 border-b border-[var(--border)]">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] px-3.5 py-2 border transition-colors ${
                tab === t
                  ? "bg-[#FF5900] border-[#FF5900] text-[#FAF8F4]"
                  : "border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:border-[#FF5900] hover:text-[#FF5900]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Asymmetric Exhibition Rows */}
        <div className="divide-y divide-[var(--border)]">
          {visible.map((project, idx) => {
            const isEven = idx % 2 === 1;
            const isPortraitHero =
              project.slug === "swasraya" ||
              project.slug === "students-activity-centre" ||
              project.slug === "aeronex-coworking";

            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Image Column */}
                <div
                  className={`lg:col-span-7 ${isEven ? "lg:order-2" : "lg:order-1"}`}
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group block cursor-crosshair-arch"
                  >
                    <Tilt3DCard
                      maxTilt={5.5}
                      className="relative overflow-hidden border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[#FF5900] transition-colors"
                    >
                      <div
                        className={`overflow-hidden ${
                          isPortraitHero ? "aspect-[16/10] bg-[#EFECE5] dark:bg-[#191919]" : "aspect-[16/10]"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.heroImage}
                          alt={project.heroAlt}
                          loading="lazy"
                          decoding="async"
                          className={`w-full h-full transition-transform duration-700 ease-arch group-hover:scale-[1.03] ${
                            isPortraitHero
                              ? "object-contain p-3 sm:p-4"
                              : project.slug === "professional-drawings"
                              ? "object-contain bg-[#F7F6F2] p-2"
                              : "object-cover"
                          }`}
                        />
                      </div>
                      <div
                        className="absolute top-3 left-3 bg-[#151515]/88 text-[#FAF8F4] font-mono text-[10px] tracking-[0.18em] px-2.5 py-1 flex items-center gap-2"
                        style={{ transform: "translateZ(24px)" }}
                      >
                        <span className="text-[#FF5900]">{project.number}</span>
                        <span>·</span>
                        <span>{project.category.toUpperCase()}</span>
                      </div>
                      <div
                        className="absolute bottom-3 right-3 bg-[#FF5900] text-[#FAF8F4] font-mono text-[10px] uppercase tracking-[0.15em] px-3 py-1.5 inline-flex items-center gap-1.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                        style={{ transform: "translateZ(28px)" }}
                      >
                        Open Case Study
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </div>
                    </Tilt3DCard>
                  </Link>
                </div>

                {/* Editorial Text Column */}
                <div
                  className={`lg:col-span-5 space-y-5 ${isEven ? "lg:order-1" : "lg:order-2"}`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-condensed text-5xl md:text-6xl font-bold text-[#FF5900]/90 leading-none">
                      {project.number}
                    </span>
                    <div className="space-y-1">
                      <AttributionBadge type={project.attribution} />
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                        {project.typology} {project.year ? `· ${project.year}` : ""}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.08]">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hover:text-[#FF5900] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[var(--fg-muted)] leading-relaxed">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 py-4 border-y border-[var(--border)]">
                    {project.specs.slice(0, 4).map((s) => (
                      <div key={s.label}>
                        <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                          {s.label}
                        </span>
                        <span className="block font-mono text-xs text-[var(--fg)] mt-0.5">
                          {s.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 bg-[#151515] text-[#FAF8F4] dark:bg-[#FAF8F4] dark:text-[#151515] hover:bg-[#FF5900] dark:hover:bg-[#FF5900] dark:hover:text-[#FAF8F4] font-mono text-[11px] uppercase tracking-[0.16em] px-5 py-3 transition-colors"
                    >
                      View Case Study
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <span className="font-mono text-[10px] text-[var(--fg-muted)] uppercase tracking-[0.14em]">
                      {project.images.length} Plates
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Highlighted Interactive Facade Comparison Module */}
        {facadeProject?.comparison && (
          <div className="mt-10 border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF5900]">
                  Interactive Study · Project 01
                </p>
                <h3 className="font-condensed text-3xl sm:text-4xl font-bold uppercase tracking-tight leading-none">
                  Facade Louver Comparison
                </h3>
                <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
                  Compare the two design alternatives from page 07 of the portfolio over the same structural residential frame: sculptural angular vertical louvers versus calm uniform timber slats.
                </p>
                <Link
                  href="/projects/facade-designing"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.15em] text-[#FF5900] hover:underline"
                >
                  Open Full Facade Study
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
              <div className="lg:col-span-8">
                <FacadeComparison {...facadeProject.comparison} />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
