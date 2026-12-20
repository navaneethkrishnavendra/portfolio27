"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Download,
  Mail,
} from "lucide-react";
import { SITE_META, SOFTWARE_GROUPS } from "@/data/portfolio";

interface SlideData {
  num: string;
  tag: string;
  title: string;
  durationSec: number;
  bullets: string[];
  image?: string;
  imageAlt?: string;
  secondaryImage?: string;
  caption?: string;
  isSummary?: boolean;
}

const SLIDES: SlideData[] = [
  {
    num: "01",
    tag: "Introduction & Philosophy",
    title: "Vendra Navaneeth Krishna",
    durationSec: 15,
    image: "/images/portrait-navaneeth.webp",
    imageAlt: "Portrait of Vendra Navaneeth Krishna",
    bullets: [
      "Undergraduate B.Arch student at Piloo Mody College of Architecture (2024–Present).",
      "Core design philosophy: LINE → FORM → SPACE → EXPERIENCE.",
      "Focused on how architecture shapes human pauses, movement, light, and everyday emotion.",
      "Spanning residential design, adaptive facades, parametric studies, visualization & working drawings.",
    ],
    caption: "Portrait — Source Portfolio PDF Page 04",
  },
  {
    num: "02",
    tag: "Facade Design & Expression",
    title: "Adaptive Louvers & Skins",
    durationSec: 15,
    image: "/projects/facade/facade-hero.webp",
    secondaryImage: "/projects/facade/facade-angular-louvers.webp",
    imageAlt: "Adaptive facade designs with decorative panels and angular louvers",
    bullets: [
      "Three facade configurations studied over a single residential massing frame.",
      "Balances privacy, natural cross ventilation, and shifting daylight expression.",
      "Explores terracotta screens, kinetic angular louvers, and uniform timber slats.",
      "Culminates in a planted open terrace softening the architectural envelope.",
    ],
    caption: "Facade Designing — Source PDF pp. 06–07",
  },
  {
    num: "03",
    tag: "Interior & Kitchen Visualization",
    title: "Warm Neutral Minimalism",
    durationSec: 15,
    image: "/projects/interior/living-hero.webp",
    secondaryImage: "/projects/kitchen/kitchen-hero.webp",
    imageAlt: "Residential interior living room and minimalist L-shaped kitchen",
    bullets: [
      "Seamless open-plan living, dining, foyer, and culinary workspaces.",
      "Glossy taupe cabinetry, continuous white quartz, marble-veined backsplash & dark walnut.",
      "Layered 2700K cove lighting, under-cabinet LEDs, and backlit glass display units.",
      "Balances tactile luxury with clean ergonomic functionality.",
    ],
    caption: "Interior & Kitchen Designing — Source PDF pp. 08–09",
  },
  {
    num: "04",
    tag: "Residential & Studio Architecture",
    title: "Raaya Nilayam & Ecoterra Academy",
    durationSec: 15,
    image: "/projects/raaya-nilayam/raaya-hero.webp",
    secondaryImage: "/projects/ecoterra-academy/ecoterra-hero.webp",
    imageAlt: "Raaya Nilayam villa and Ecoterra Academy exterior renders",
    bullets: [
      "Raaya Nilayam: Two-storey biophilic residence pairing stucco, stone, timber & greenery.",
      "Ecoterra Academy (AD-II): 5-acre ecological campus wrapping a lily pond & OAT.",
      "Aeronex Co-Working (AD-III): Parametric terracotta & CNC wooden louver hub in Jatni.",
      "Demonstrates steady studio progression from hand-drafting (AD-I) to parametric design.",
    ],
    caption: "Raaya Nilayam (pp. 10–11) · Ecoterra Academy (pp. 51–55)",
  },
  {
    num: "05",
    tag: "Sectional Research & Technical Drawings",
    title: "Beyond the Render",
    durationSec: 15,
    image: "/projects/decoding-sections/opus-hotel-section.webp",
    secondaryImage: "/drawings/villa-47-gf-electrical.webp",
    imageAlt: "Opus Hotel sectional analysis and Villa 47 CAD electrical drawing",
    bullets: [
      "Decoding Sections Workshop (12/2025): Opus Hotel void study, Admin wall section & Car Museum.",
      "25 vector CAD working drawings across Antlon Architects, VAID & Square Associates.",
      "Includes floor plans, ceiling lighting layouts, electrical, plumbing & centering details.",
      "All office work strictly credited with firm attribution & drafter verification.",
    ],
    caption: "Workshop (pp. 13–17) · Office CAD Documentation (pp. 18–42)",
  },
  {
    num: "06",
    tag: "Toolkit, Education & Contact",
    title: "Ready to Contribute",
    durationSec: 15,
    isSummary: true,
    bullets: [
      "B.Arch — Piloo Mody College of Architecture (2024–Present).",
      "Languages: English, Telugu, Hindi.",
      "Workshops: Vertical Studio & Decoding Sections (Ar. Rohit Garabadu).",
      `Direct Email: ${SITE_META.email}`,
    ],
  },
];

interface InterviewModeProps {
  open: boolean;
  onClose: () => void;
}

export function InterviewMode({ open, onClose }: InterviewModeProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);

  const slide = SLIDES[index];
  const totalSec = SLIDES.reduce((acc, s) => acc + s.durationSec, 0);

  useEffect(() => {
    if (!open) {
      setIndex(0);
      setElapsed(0);
      setPlaying(true);
      return;
    }
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        setIndex((i) => Math.min(SLIDES.length - 1, i + 1));
        setElapsed(0);
      }
      if (e.key === "ArrowLeft") {
        setIndex((i) => Math.max(0, i - 1));
        setElapsed(0);
      }
      if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !playing) return;
    const interval = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 0.1 >= slide.durationSec) {
          if (index < SLIDES.length - 1) {
            setIndex((i) => i + 1);
            return 0;
          } else {
            setPlaying(false);
            return slide.durationSec;
          }
        }
        return +(prev + 0.1).toFixed(2);
      });
    }, 100);
    return () => clearInterval(interval);
  }, [open, playing, index, slide.durationSec]);

  const progressOverall =
    ((SLIDES.slice(0, index).reduce((a, s) => a + s.durationSec, 0) + elapsed) / totalSec) * 100;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Interview Mode — 90-second portfolio presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-[#121212] text-[#FAF8F4] flex flex-col"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 sm:px-8 h-16 border-b border-white/15 shrink-0">
            <div className="flex items-center gap-3">
              <span className="bg-[#FF5900] text-[#FAF8F4] font-mono text-[10px] uppercase tracking-[0.2em] px-2.5 py-1">
                Interview Mode
              </span>
              <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                The 90-Second Portfolio
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 border border-white/25 hover:border-[#FF5900] hover:text-[#FF5900] font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 transition-colors"
              >
                {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{playing ? "Pause" : "Autoplay"}</span>
              </button>
              <a
                href={SITE_META.portfolioPdfUrl}
                download="VNK-Selected-Portfolio.pdf"
                className="hidden md:inline-flex items-center gap-1.5 border border-white/25 hover:border-[#FF5900] hover:text-[#FF5900] font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                PDF
              </a>
              <button
                onClick={onClose}
                aria-label="Exit Interview Mode"
                className="p-2 border border-white/25 hover:border-[#FF5900] hover:text-[#FF5900] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 90s Progress Bar */}
          <div className="h-[3px] w-full bg-white/10 shrink-0">
            <div
              className="h-full bg-[#FF5900] transition-all duration-100 ease-linear"
              style={{ width: `${Math.min(100, progressOverall)}%` }}
            />
          </div>

          {/* Slide Body */}
          <div className="flex-1 overflow-y-auto px-5 sm:px-10 lg:px-16 py-8 md:py-12 flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.num}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Text column */}
                <div className={slide.isSummary ? "lg:col-span-6 space-y-6" : "lg:col-span-5 space-y-6"}>
                  <div className="flex items-center gap-3 font-mono text-xs text-[#FF5900] uppercase tracking-[0.2em]">
                    <span>Slide {slide.num} / 06</span>
                    <span className="w-8 h-px bg-[#FF5900]" />
                    <span className="text-white/60">{slide.tag}</span>
                  </div>
                  <h2 className="font-condensed text-4xl sm:text-5xl lg:text-6xl font-bold uppercase tracking-tight leading-[0.95]">
                    {slide.title}
                  </h2>
                  <ul className="space-y-3.5 border-l border-[#FF5900]/50 pl-5">
                    {slide.bullets.map((b) => (
                      <li key={b} className="text-sm sm:text-base text-white/82 leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                  {slide.isSummary && (
                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={`mailto:${SITE_META.email}?subject=Architecture%20Internship%20Opportunity`}
                        className="inline-flex items-center gap-2 bg-[#FF5900] hover:bg-[#E04E00] text-[#FAF8F4] font-mono text-xs uppercase tracking-[0.16em] px-5 py-3 transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        Email Navaneeth
                      </a>
                      <a
                        href={SITE_META.portfolioPdfUrl}
                        download="VNK-Selected-Portfolio.pdf"
                        className="inline-flex items-center gap-2 border border-white/30 hover:border-[#FF5900] hover:text-[#FF5900] font-mono text-xs uppercase tracking-[0.16em] px-5 py-3 transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        Download Selected PDF
                      </a>
                    </div>
                  )}
                </div>

                {/* Visual column */}
                <div className={slide.isSummary ? "lg:col-span-6" : "lg:col-span-7"}>
                  {slide.isSummary ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border border-white/15 p-5 sm:p-6 bg-white/[0.03]">
                      {SOFTWARE_GROUPS.map((g) => (
                        <div key={g.code} className="space-y-2 border-b border-white/10 pb-3 last:border-b-0">
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF5900]">
                            {g.code} — {g.category}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {g.tools.map((t) => (
                              <span
                                key={t.name}
                                className="font-mono text-[11px] border border-white/20 px-2 py-0.5 text-white/85"
                              >
                                {t.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className={`grid gap-3 ${slide.secondaryImage ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"}`}>
                        <div className={`overflow-hidden border border-white/15 bg-black ${slide.secondaryImage ? "aspect-[4/3]" : "max-h-[460px] flex justify-center"}`}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={slide.image}
                            alt={slide.imageAlt}
                            className={slide.secondaryImage ? "w-full h-full object-cover" : "h-full max-h-[460px] w-auto object-contain"}
                          />
                        </div>
                        {slide.secondaryImage && (
                          <div className="overflow-hidden border border-white/15 bg-white aspect-[4/3]">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={slide.secondaryImage}
                              alt={`${slide.title} supporting view`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                      </div>
                      {slide.caption && (
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">
                          {slide.caption}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Controls */}
          <div className="px-5 sm:px-8 h-16 border-t border-white/15 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5">
              {SLIDES.map((s, i) => (
                <button
                  key={s.num}
                  onClick={() => {
                    setIndex(i);
                    setElapsed(0);
                  }}
                  aria-label={`Go to slide ${s.num}`}
                  className={`font-mono text-[10px] px-2 py-1 border transition-colors ${
                    i === index
                      ? "bg-[#FF5900] border-[#FF5900] text-[#FAF8F4]"
                      : "border-white/20 text-white/55 hover:border-white/60"
                  }`}
                >
                  {s.num}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setIndex((i) => Math.max(0, i - 1));
                  setElapsed(0);
                }}
                disabled={index === 0}
                className="inline-flex items-center gap-1 border border-white/25 px-3 py-1.5 font-mono text-[11px] uppercase disabled:opacity-30 hover:border-[#FF5900] hover:text-[#FF5900] transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Prev
              </button>
              <button
                onClick={() => {
                  setIndex((i) => Math.min(SLIDES.length - 1, i + 1));
                  setElapsed(0);
                }}
                disabled={index === SLIDES.length - 1}
                className="inline-flex items-center gap-1 bg-[#FF5900] hover:bg-[#E04E00] px-3 py-1.5 font-mono text-[11px] uppercase disabled:opacity-30 transition-colors"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
