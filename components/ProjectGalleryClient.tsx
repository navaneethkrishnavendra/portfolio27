"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import type { ProjectImage } from "@/data/portfolio";

export function ProjectGalleryClient({
  images,
  projectTitle,
}: {
  images: ProjectImage[];
  projectTitle: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (active === null) {
      setZoom(1);
      return;
    }
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") {
        setActive((i) => (i === null ? null : (i + 1) % images.length));
        setZoom(1);
      }
      if (e.key === "ArrowLeft") {
        setActive((i) => (i === null ? null : (i - 1 + images.length) % images.length));
        setZoom(1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, images.length]);

  const current = active !== null ? images[active] : null;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {images.map((img, i) => (
          <figure
            key={img.src}
            className={`group border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden ${
              i === 0 || img.aspect === "wide" ? "md:col-span-2" : ""
            }`}
          >
            <button
              onClick={() => setActive(i)}
              className="relative block w-full overflow-hidden bg-[#EFECE5] dark:bg-[#191919] cursor-crosshair-arch"
              aria-label={`Open ${img.caption} in fullscreen`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                loading={i === 0 ? "eager" : "lazy"}
                className={`w-full block transition-transform duration-500 ease-arch group-hover:scale-[1.02] ${
                  img.aspect === "portrait" ? "max-h-[760px] object-contain mx-auto p-3" : "h-auto object-cover"
                }`}
              />
              <span className="absolute top-3 right-3 bg-[#151515]/80 text-[#FAF8F4] p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </span>
            </button>
            <figcaption className="p-4 flex items-start justify-between gap-4 border-t border-[var(--border)]">
              <p className="text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed">{img.caption}</p>
              <span className="font-mono text-[10px] text-[#FF5900] shrink-0">
                p.{String(img.sourcePage).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {current && active !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} gallery`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#0B0B0B]/96 text-[#FAF8F4] flex flex-col"
          >
            <div className="flex items-center justify-between px-5 sm:px-8 h-16 border-b border-white/15 shrink-0">
              <div>
                <p className="font-mono text-[10px] text-[#FF5900] uppercase tracking-[0.18em]">
                  {projectTitle} · {String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
                </p>
                <p className="font-mono text-xs text-white/65">Source PDF Page {current.sourcePage}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setZoom((z) => Math.max(1, +(z - 0.5).toFixed(1)))}
                  aria-label="Zoom out"
                  className="p-2 border border-white/20 hover:border-[#FF5900] hover:text-[#FF5900]"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setZoom((z) => Math.min(3, +(z + 0.5).toFixed(1)))}
                  aria-label="Zoom in"
                  className="p-2 border border-white/20 hover:border-[#FF5900] hover:text-[#FF5900]"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActive(null)}
                  aria-label="Close fullscreen gallery"
                  className="p-2 border border-white/20 hover:border-[#FF5900] hover:text-[#FF5900] ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-auto flex items-center justify-center p-4 sm:p-8 relative">
              <button
                onClick={() => {
                  setActive((active - 1 + images.length) % images.length);
                  setZoom(1);
                }}
                aria-label="Previous image"
                className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 p-2.5 bg-black/70 border border-white/25 hover:border-[#FF5900] hover:text-[#FF5900]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.src}
                alt={current.alt}
                style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
                className="max-h-[78vh] w-auto object-contain transition-transform duration-200"
              />
              <button
                onClick={() => {
                  setActive((active + 1) % images.length);
                  setZoom(1);
                }}
                aria-label="Next image"
                className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 p-2.5 bg-black/70 border border-white/25 hover:border-[#FF5900] hover:text-[#FF5900]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 sm:px-8 py-4 border-t border-white/15 shrink-0">
              <p className="text-xs sm:text-sm text-white/80 max-w-4xl">{current.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
