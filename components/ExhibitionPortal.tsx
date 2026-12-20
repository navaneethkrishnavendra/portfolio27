"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Image as ImageIcon, Compass, User } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { TECHNICAL_DRAWINGS } from "@/data/drawings";
import { ARCHIVE_ITEMS } from "@/data/archive";
import { Tilt3DCard } from "./Tilt3DCard";
import { ArchIsometricStack } from "./ArchIsometricStack";
import { SpatialGallery3D } from "./SpatialGallery3D";

const WINGS = [
  {
    num: "01",
    title: "Selected Projects",
    tag: "Case Studies",
    href: "/projects",
    stat: `${PROJECTS.length} Projects`,
    desc: "Residential villas, adaptive facades, academic studios, interior design & sectional research.",
    image: "/projects/ecoterra-academy/ecoterra-hero.webp",
    icon: Compass,
    accentBg: "bg-[#151515] text-[#FAF8F4]",
  },
  {
    num: "02",
    title: "Technical Drawings",
    tag: "The Drawing Lab · CAD",
    href: "/drawings",
    stat: `${TECHNICAL_DRAWINGS.length} CAD Sheets`,
    desc: "Dedicated blueprint viewer for floor plans, electrical, plumbing, lighting & construction details.",
    image: "/drawings/villa-47-gf-electrical.webp",
    icon: Layers,
    accentBg: "bg-[#0E1922] text-[#FAF8F4]",
  },
  {
    num: "03",
    title: "Renders & Archive",
    tag: "Visual Gallery",
    href: "/renders",
    stat: `${ARCHIVE_ITEMS.length} Plates`,
    desc: "All exterior renders, interior spaces, facade louver studies & visual plates in one searchable wall.",
    image: "/projects/facade/facade-hero.webp",
    icon: ImageIcon,
    accentBg: "bg-[#1C1714] text-[#FAF8F4]",
  },
  {
    num: "04",
    title: "About & Toolkit",
    tag: "Profile & Software",
    href: "/about",
    stat: "B.Arch · PMCA",
    desc: "Design philosophy, education timeline, workshops, case-study visits & verified software stack.",
    image: "/projects/interior/living-hero.webp",
    icon: User,
    accentBg: "bg-[#181818] text-[#FAF8F4]",
  },
];

export function ExhibitionPortal() {
  return (
    <section
      id="explore"
      className="py-16 md:py-24 drafting-grid border-b border-[var(--border)] overflow-x-clip"
    >
      <div className="arch-container space-y-16 md:space-y-20">
        {/* Unique Architectural Specification Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-[var(--border)] py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
          <span className="text-[#FF5900]">● Live Exhibition Portal</span>
          <span>Scale 1:100</span>
          <span>10 Projects</span>
          <span>25 CAD Sheets</span>
          <span>B.Arch · PMCA</span>
          <span>2024 — Present</span>
        </div>

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[var(--border-strong)] pb-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#FF5900]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
                Interactive Spatial Index · Dedicated Wings
              </span>
            </div>
            <h2 className="font-condensed text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.94]">
              Choose Your <span className="text-[#FF5900]">Exhibition Wing</span>
            </h2>
          </div>
          <p className="text-sm text-[var(--fg-muted)] max-w-md">
            Everything is cleanly segregated into its own focused space — CAD drawings in the Blueprint Lab, renders in the Visual Gallery, and case studies inside Projects — for instant load speed.
          </p>
        </div>

        {/* Signature 3D Exploded Axonometric Section */}
        <ArchIsometricStack />

        {/* 3D Interactive Wing Portal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {WINGS.map((wing, i) => {
            const Icon = wing.icon;
            return (
              <motion.div
                key={wing.href}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link href={wing.href} className="block group focus:outline-none">
                  <Tilt3DCard
                    maxTilt={7}
                    className={`border border-[var(--border-strong)] ${wing.accentBg} overflow-hidden transition-colors duration-300 group-hover:border-[#FF5900]`}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={wing.image}
                        alt={wing.title}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full transition-transform duration-700 ease-arch group-hover:scale-[1.06] ${
                          wing.href === "/drawings"
                            ? "object-contain bg-[#F7F6F2] p-3 opacity-90 group-hover:opacity-100"
                            : "object-cover opacity-80 group-hover:opacity-95"
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />

                      {/* Floating 3D-depth badge */}
                      <div
                        className="absolute top-4 left-4 flex items-center gap-2 bg-black/82 border border-white/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em]"
                        style={{ transform: "translateZ(26px)" }}
                      >
                        <span className="text-[#FF5900]">A-{wing.num}</span>
                        <span className="text-white/40">|</span>
                        <span className="text-white/90">{wing.stat}</span>
                      </div>

                      <div
                        className="absolute top-4 right-4 w-9 h-9 bg-[#FF5900] text-[#FAF8F4] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ transform: "translateZ(32px)" }}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </div>

                      <div
                        className="absolute bottom-4 left-4 right-4"
                        style={{ transform: "translateZ(22px)" }}
                      >
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5900] mb-1">
                          <Icon className="w-3.5 h-3.5" />
                          <span>{wing.tag}</span>
                        </div>
                        <h3 className="font-condensed text-3xl sm:text-4xl font-bold uppercase tracking-tight leading-none text-[#FAF8F4]">
                          {wing.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-5 flex items-center justify-between gap-4 border-t border-white/10">
                      <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                        {wing.desc}
                      </p>
                      <span className="hidden sm:inline-flex font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF5900] shrink-0 group-hover:translate-x-1 transition-transform">
                        Enter →
                      </span>
                    </div>
                  </Tilt3DCard>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive 3D Cylindrical Project Carousel */}
        <SpatialGallery3D />

        {/* Compact Contact Strip */}
        <div className="border border-[var(--border-strong)] bg-[#151515] text-[#FAF8F4] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF5900]">
              Internships &amp; Collaborations
            </p>
            <h3 className="font-condensed text-3xl sm:text-4xl font-bold uppercase tracking-tight">
              Let&apos;s Build Something Meaningful.
            </h3>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#FF5900] hover:bg-[#E04E00] text-[#FAF8F4] font-mono text-xs uppercase tracking-[0.16em] px-5 py-3 transition-colors"
            >
              Get in Touch
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 border border-white/30 hover:border-[#FF5900] hover:text-[#FF5900] font-mono text-xs uppercase tracking-[0.16em] px-5 py-3 transition-colors"
            >
              PDF Viewer
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
