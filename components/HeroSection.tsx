"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Image as ImageIcon, Presentation } from "lucide-react";
import { SITE_META } from "@/data/portfolio";
import { ArchWireframe3D } from "./ArchWireframe3D";

export function HeroSection({ onOpenInterview }: { onOpenInterview: () => void }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = stageRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rx = -py * 18;
      const ry = px * 22;
      el.style.transition = "transform 0.1s linear";
      el.style.transform = `perspective(1300px) rotateX(${(10 + rx).toFixed(2)}deg) rotateY(${(-18 + ry).toFixed(2)}deg) translate3d(0, 0, 0)`;
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const el = stageRef.current;
    if (!el) return;
    el.style.transition = "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = "perspective(1300px) rotateX(10deg) rotateY(-18deg) translate3d(0, 0, 0)";
  };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#0D0D0E] text-[#FAF8F4] pt-24 pb-8"
    >
      {/* Clean GPU-friendly architectural grid + subtle warm spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 55% at 72% 48%, rgba(255, 89, 0, 0.14), transparent 68%), radial-gradient(ellipse 45% 45% at 15% 80%, rgba(34, 211, 238, 0.06), transparent 65%), linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 56px 56px, 56px 56px",
        }}
      />

      {/* Top right coordinates HUD */}
      <div className="pointer-events-none hidden lg:flex items-center gap-3 absolute top-24 right-10 font-mono text-[10px] tracking-[0.22em] text-white/45 uppercase z-20">
        <span className="w-6 h-px bg-[#FF5900]" />
        <span>20°25&apos;59&quot;N · 85°50&apos;02&quot;E</span>
      </div>

      {/* Main Split 3D Hero Stage */}
      <div className="relative z-10 arch-container flex-1 flex items-center py-6 md:py-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left: Bold Editorial Identity */}
          <div className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF5900]" />
              <span className="text-white/85">{SITE_META.fullName}</span>
              <span className="text-white/30">·</span>
              <span className="text-[#FF5900]">B.Arch</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-condensed font-bold uppercase tracking-[-0.015em] leading-[0.87] text-[clamp(3.2rem,8.2vw,7.4rem)]"
            >
              <span className="block text-[#FAF8F4]">Designing</span>
              <span className="block text-[#FAF8F4]">Beyond</span>
              <span className="block text-[#FF5900]">The Visible.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="max-w-lg font-mono text-xs sm:text-[13px] tracking-[0.06em] text-white/65 leading-relaxed"
            >
              Interactive 3D architectural archive — cleanly separating{" "}
              <span className="text-cyan-300">CAD Technical Drawings</span>,{" "}
              <span className="text-[#FF5900]">Renders</span>, and{" "}
              <span className="text-white">Spatial Case Studies</span>.
            </motion.p>

            {/* Primary Wing Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap gap-2.5 pt-1"
            >
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 bg-[#FF5900] hover:bg-[#E04E00] text-[#FAF8F4] font-mono text-[11px] uppercase tracking-[0.15em] px-5 py-3.5 transition-colors font-medium"
              >
                Projects
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/drawings"
                className="inline-flex items-center gap-2 border border-cyan-400/50 text-cyan-200 hover:bg-cyan-400/15 font-mono text-[11px] uppercase tracking-[0.15em] px-4 py-3.5 transition-colors"
              >
                <Layers className="w-3.5 h-3.5" />
                Drawings
              </Link>
              <Link
                href="/renders"
                className="inline-flex items-center gap-2 border border-white/25 text-white hover:border-[#FF5900] hover:text-[#FF5900] font-mono text-[11px] uppercase tracking-[0.15em] px-4 py-3.5 transition-colors"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                Renders
              </Link>
              <button
                onClick={onOpenInterview}
                className="inline-flex items-center gap-2 border border-white/20 text-white/75 hover:border-white hover:text-white font-mono text-[11px] uppercase tracking-[0.15em] px-4 py-3.5 transition-colors"
              >
                <Presentation className="w-3.5 h-3.5" />
                90s Pitch
              </button>
            </motion.div>
          </div>

          {/* Right: Interactive 3D Floating Architectural Deck */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="arch-float relative w-full max-w-[540px] h-[340px] sm:h-[430px] md:h-[460px] flex items-center justify-center">
              {/* Subtle rotating 3D wireframe cube orbiting top-left behind deck */}
              <div className="hidden sm:block absolute -top-4 left-2 opacity-45 pointer-events-none scale-75">
                <ArchWireframe3D />
              </div>
              <div
                ref={stageRef}
                className="relative w-[260px] h-[180px] sm:w-[360px] sm:h-[240px] will-change-transform"
                style={{
                  transformStyle: "preserve-3d",
                  transform: "perspective(1300px) rotateX(10deg) rotateY(-18deg) translate3d(0, 0, 0)",
                }}
              >
                {/* BACK 3D PLANE — Blueprint CAD Drawing */}
                <Link
                  href="/drawings"
                  aria-label="Open Technical Drawings"
                  className="group absolute -top-12 -left-10 sm:-top-16 sm:-left-16 w-[78%] aspect-[16/10] border border-cyan-400/70 bg-[#0B1721] p-1.5 shadow-[0_24px_50px_rgba(0,0,0,0.65)] block hover:border-cyan-300 transition-colors"
                  style={{ transform: "translateZ(-75px)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/drawings/villa-47-gf-electrical.webp"
                    alt="CAD Electrical Drawing Plane"
                    decoding="async"
                    className="w-full h-full object-contain bg-[#F7F6F2] opacity-90 group-hover:opacity-100"
                  />
                  <span className="absolute -top-5 left-0 font-mono text-[9px] uppercase tracking-[0.18em] text-cyan-300">
                    CAD · ±0.00m
                  </span>
                </Link>

                {/* CENTER 3D PLANE — Main Architectural Project */}
                <Link
                  href="/projects/ecoterra-academy"
                  aria-label="Open Ecoterra Academy Case Study"
                  className="group absolute inset-0 border-2 border-[#FAF8F4]/70 bg-[#151515] shadow-[0_32px_70px_rgba(0,0,0,0.75)] overflow-hidden block hover:border-[#FF5900] transition-colors"
                  style={{ transform: "translateZ(0px)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={SITE_META.heroSrc}
                    alt="Ecoterra Academy architectural render"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em]">
                    <span className="text-[#FAF8F4]">01 · Ecoterra Academy</span>
                    <span className="text-[#FF5900]">Open →</span>
                  </div>
                </Link>

                {/* FRONT 3D PLANE — Facade Study Render */}
                <Link
                  href="/renders"
                  aria-label="Open Renders Archive"
                  className="group absolute -bottom-12 -right-8 sm:-bottom-16 sm:-right-14 w-[66%] aspect-[16/10] border-2 border-[#FF5900] bg-[#151515] shadow-[0_28px_60px_rgba(255,89,0,0.28)] overflow-hidden block"
                  style={{ transform: "translateZ(62px)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/facade/facade-hero.webp"
                    alt="Facade Louver Render Study"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <span className="absolute bottom-1.5 right-2 bg-[#FF5900] text-[#FAF8F4] font-mono text-[8px] uppercase tracking-[0.16em] px-1.5 py-0.5">
                    Renders · +7.20m
                  </span>
                </Link>

                {/* FLOATING TOP TAG — Interior Miniature */}
                <Link
                  href="/projects/interior-designing"
                  aria-label="Open Interior Design Study"
                  className="hidden sm:block absolute -top-10 -right-12 w-[36%] aspect-[4/3] border border-white/50 bg-[#151515] shadow-2xl overflow-hidden hover:border-[#FF5900] transition-colors"
                  style={{ transform: "translateZ(95px)" }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/projects/interior/living-hero.webp"
                    alt="Interior Design Visualization"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </Link>

                {/* Corner registration ticks floating in 3D */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-4 -left-4 font-mono text-xs text-[#FF5900]"
                  style={{ transform: "translateZ(35px)" }}
                >
                  +
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-4 -left-4 font-mono text-xs text-white/40"
                  style={{ transform: "translateZ(35px)" }}
                >
                  +
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Process Datum Bar */}
      <div className="relative z-10 arch-container pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em]">
          {SITE_META.processSteps.map((step, i) => (
            <span key={step} className="inline-flex items-center gap-4">
              <span className={i === 3 ? "text-[#FF5900]" : "text-white/65"}>{step}</span>
              {i < SITE_META.processSteps.length - 1 && (
                <span className="text-white/25">→</span>
              )}
            </span>
          ))}
        </div>
        <Link
          href="/#explore"
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/60 hover:text-[#FF5900] transition-colors"
        >
          Scroll to Exploded 3D Model ↓
        </Link>
      </div>
    </section>
  );
}
