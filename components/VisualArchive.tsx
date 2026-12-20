"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, ArrowUpRight } from "lucide-react";
import { ARCHIVE_FILTERS, ARCHIVE_ITEMS, type ArchiveFilter } from "@/data/archive";

export function VisualArchive() {
  const [filter, setFilter] = useState<ArchiveFilter>("All Works");
  const [query, setQuery] = useState("");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHIVE_ITEMS.filter((item) => {
      const matchCat = filter === "All Works" || item.category === filter;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.projectName.toLowerCase().includes(q) ||
        item.drawingType.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [filter, query]);

  const activeItem = lightboxIdx !== null ? items[lightboxIdx] : null;

  useEffect(() => {
    setLightboxIdx(null);
    setZoom(1);
  }, [filter, query]);

  useEffect(() => {
    if (lightboxIdx === null || items.length === 0) {
      setZoom(1);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % items.length));
        setZoom(1);
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
        setZoom(1);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, items.length]);

  return (
    <section id="archive" className="py-20 md:py-28 bg-[var(--bg-elevated)] border-b border-[var(--border)]">
      <div className="arch-container">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[var(--border)]">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#FF5900]">04</span>
              <span className="w-8 h-px bg-[#FF5900]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--fg-muted)]">
                Design Research &amp; Index
              </span>
            </div>
            <h2 className="font-condensed text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.95]">
              Visual Archive
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--fg-muted)] max-w-2xl">
              Curated plates across studio architecture, facade explorations, interior renders, sectional research, and CAD documentation extracted from the 71-page source portfolio.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--fg-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search project, drawing type, category..."
                aria-label="Search visual archive"
                className="w-full bg-[var(--bg)] border border-[var(--border-strong)] pl-10 pr-4 py-3 font-mono text-xs placeholder:text-[var(--fg-muted)]/70 focus:border-[#FF5900] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="py-5 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)]">
          <div className="flex flex-wrap gap-1.5">
            {ARCHIVE_FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 border transition-colors ${
                  filter === f
                    ? "bg-[#151515] text-[#FAF8F4] border-[#151515] dark:bg-[#FF5900] dark:border-[#FF5900]"
                    : "border-[var(--border)] text-[var(--fg-muted)] hover:border-[#FF5900] hover:text-[#FF5900]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] text-[var(--fg-muted)]">
            Showing {items.length} of {ARCHIVE_ITEMS.length} plates
          </span>
        </div>

        {/* Editorial Masonry Grid */}
        {items.length > 0 ? (
          <div className="mt-8 columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {items.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setLightboxIdx(idx)}
                className="cv-auto card-3d-lift break-inside-avoid group block w-full text-left border border-[var(--border)] bg-[var(--bg)] overflow-hidden hover:border-[#FF5900] cursor-crosshair-arch"
              >
                <div className="overflow-hidden bg-[#151515]/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto block transition-transform duration-500 ease-arch group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-3.5 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#FF5900]">
                      {item.category} · {item.drawingType}
                    </p>
                    <h3 className="font-display text-sm font-medium mt-1 leading-snug truncate">
                      {item.title}
                    </h3>
                    <p className="font-mono text-[10px] text-[var(--fg-muted)] mt-0.5">
                      {item.projectName} · p.{item.sourcePage}
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-[var(--fg-muted)] group-hover:text-[#FF5900] transition-colors mt-1" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center border border-dashed border-[var(--border)] mt-8">
            <p className="font-mono text-sm text-[var(--fg-muted)]">
              No archive plates match &ldquo;{query}&rdquo;.
            </p>
            <button
              onClick={() => {
                setQuery("");
                setFilter("All Works");
              }}
              className="mt-4 font-mono text-xs uppercase tracking-[0.15em] text-[#FF5900] hover:underline"
            >
              Reset Archive Filters
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIdx !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#0D0D0D]/96 text-[#FAF8F4] flex flex-col"
          >
            <div className="flex items-center justify-between px-5 sm:px-8 h-16 border-b border-white/15 shrink-0">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF5900]">
                  {activeItem.projectName} · PDF p.{activeItem.sourcePage}
                </p>
                <p className="font-display text-sm sm:text-base truncate">{activeItem.title}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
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
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close lightbox"
                  className="p-2 border border-white/20 hover:border-[#FF5900] hover:text-[#FF5900] ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 relative overflow-auto flex items-center justify-center p-4 sm:p-8">
              <button
                onClick={() => {
                  setLightboxIdx((lightboxIdx - 1 + items.length) % items.length);
                  setZoom(1);
                }}
                aria-label="Previous image"
                className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 p-2.5 bg-black/70 border border-white/25 hover:border-[#FF5900] hover:text-[#FF5900]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeItem.src}
                alt={activeItem.title}
                style={{ transform: `scale(${zoom})`, transformOrigin: "center center" }}
                className="max-h-[75vh] w-auto object-contain transition-transform duration-200"
              />

              <button
                onClick={() => {
                  setLightboxIdx((lightboxIdx + 1) % items.length);
                  setZoom(1);
                }}
                aria-label="Next image"
                className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 p-2.5 bg-black/70 border border-white/25 hover:border-[#FF5900] hover:text-[#FF5900]"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 sm:px-8 py-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <p className="text-xs sm:text-sm text-white/75">{activeItem.caption}</p>
              <Link
                href={`/projects/${activeItem.projectSlug}`}
                onClick={() => setLightboxIdx(null)}
                className="inline-flex items-center gap-1.5 bg-[#FF5900] hover:bg-[#E04E00] text-[#FAF8F4] font-mono text-[10px] uppercase tracking-[0.16em] px-4 py-2 shrink-0"
              >
                Open Project
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
