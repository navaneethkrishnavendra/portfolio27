"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  Download,
  Lock,
  Layers,
  AlertCircle,
} from "lucide-react";
import {
  TECHNICAL_DRAWINGS,
  DRAWING_PROJECTS,
  type DrawingCategory,
} from "@/data/drawings";

const CATEGORIES: DrawingCategory[] = [
  "All",
  "Floor Plans",
  "Electrical",
  "Plumbing",
  "Ceiling & Lighting",
  "Sections & Details",
  "Structural",
];

export function DrawingLab() {
  const [selectedProject, setSelectedProject] = useState("All Projects");
  const [selectedCategory, setSelectedCategory] = useState<DrawingCategory>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [fullscreen, setFullscreen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  const filtered = useMemo(() => {
    return TECHNICAL_DRAWINGS.filter((d) => {
      const matchProj = selectedProject === "All Projects" || d.project === selectedProject;
      const matchCat = selectedCategory === "All" || d.category === selectedCategory;
      return matchProj && matchCat;
    });
  }, [selectedProject, selectedCategory]);

  const current = filtered[activeIndex] ?? filtered[0] ?? null;

  useEffect(() => {
    setActiveIndex(0);
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [selectedProject, selectedCategory]);

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const stepDrawing = useCallback(
    (dir: -1 | 1) => {
      if (filtered.length === 0) return;
      setActiveIndex((prev) => (prev + dir + filtered.length) % filtered.length);
      resetView();
    },
    [filtered.length, resetView]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!fullscreen) return;
      if (e.key === "Escape") setFullscreen(false);
      if (e.key === "ArrowRight") stepDrawing(1);
      if (e.key === "ArrowLeft") stepDrawing(-1);
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(4.5, +(z + 0.35).toFixed(2)));
      if (e.key === "-") setZoom((z) => Math.max(0.75, +(z - 0.35).toFixed(2)));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreen, stepDrawing]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && zoom === 1 && !fullscreen) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.2 : -0.2;
      setZoom((z) => Math.min(4.5, Math.max(0.8, +(z + delta).toFixed(2))));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoom, fullscreen]);

  return (
    <section
      id="drawing-lab"
      className="blueprint-grid text-[#FAF8F4] py-20 md:py-28 border-y border-white/10"
    >
      <div className="arch-container">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-white/15">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#FF5900]">03</span>
              <span className="w-8 h-px bg-[#FF5900]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/65">
                Interactive CAD Viewer
              </span>
            </div>
            <h2 className="font-condensed text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-[0.95]">
              The Drawing Lab
            </h2>
            <p className="mt-3 text-base sm:text-lg text-white/75 font-light">
              Architecture beyond the render — inspect original vector plans, electrical layouts, plumbing drawings, and construction details at full zoom.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col lg:items-end gap-2 font-mono text-[11px] text-white/60">
            <div className="inline-flex items-center gap-2 text-[#FF5900]">
              <Layers className="w-4 h-4" />
              <span>{TECHNICAL_DRAWINGS.length} Original Sheets · High-Res Vector Export</span>
            </div>
            <p className="lg:text-right text-[10px] tracking-[0.06em] max-w-sm">
              Original geometry &amp; dimensions strictly preserved. Office sheets carry full firm attribution and are preview-only pending release approval.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="py-5 border-b border-white/15 flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 border transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#FF5900] border-[#FF5900] text-[#FAF8F4]"
                    : "border-white/20 text-white/75 hover:border-[#FF5900] hover:text-[#FAF8F4]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <label htmlFor="drawing-project-select" className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/55">
              Project:
            </label>
            <select
              id="drawing-project-select"
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="bg-[#0B141C] border border-white/25 text-[#FAF8F4] font-mono text-xs px-3 py-1.5 focus:border-[#FF5900] focus:outline-none"
            >
              {DRAWING_PROJECTS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Main Viewer Shell */}
        <div
          className={
            fullscreen
              ? "fixed inset-0 z-[95] bg-[#0B141C] flex flex-col p-4 sm:p-6"
              : "mt-6 border border-white/20 bg-[#0B141C]/90"
          }
        >
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-white/15 bg-[#081018]">
            <div className="min-w-0">
              {current ? (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-mono text-[11px] text-[#FF5900]">
                    {String(activeIndex + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-sm sm:text-base font-medium truncate">
                    {current.project} — {current.title}
                  </h3>
                  <span className="font-mono text-[10px] border border-white/20 px-2 py-0.5 text-white/70">
                    {current.level}
                  </span>
                </div>
              ) : (
                <span className="font-mono text-xs text-white/60">No drawings match this filter</span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.35).toFixed(2)))}
                aria-label="Zoom out"
                className="p-2 border border-white/20 hover:border-[#FF5900] hover:text-[#FF5900] transition-colors"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono text-[11px] w-12 text-center text-white/80">
                {Math.round(zoom * 100)}%
              </span>
              <button
                onClick={() => setZoom((z) => Math.min(4.5, +(z + 0.35).toFixed(2)))}
                aria-label="Zoom in"
                className="p-2 border border-white/20 hover:border-[#FF5900] hover:text-[#FF5900] transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={resetView}
                title="Fit to screen / Reset view"
                aria-label="Reset zoom and pan"
                className="p-2 border border-white/20 hover:border-[#FF5900] hover:text-[#FF5900] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => stepDrawing(-1)}
                aria-label="Previous drawing"
                className="p-2 border border-white/20 hover:border-[#FF5900] hover:text-[#FF5900] transition-colors ml-1"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => stepDrawing(1)}
                aria-label="Next drawing"
                className="p-2 border border-white/20 hover:border-[#FF5900] hover:text-[#FF5900] transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setFullscreen((f) => !f)}
                aria-label={fullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                className="p-2 border border-white/20 hover:border-[#FF5900] hover:text-[#FF5900] transition-colors ml-1"
              >
                {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Interactive Drawing Canvas */}
          <div
            ref={stageRef}
            onPointerDown={(e) => {
              if (zoom <= 1) return;
              draggingRef.current = true;
              setIsDragging(true);
              lastPosRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
              e.currentTarget.setPointerCapture?.(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              setPan({
                x: e.clientX - lastPosRef.current.x,
                y: e.clientY - lastPosRef.current.y,
              });
            }}
            onPointerUp={() => {
              draggingRef.current = false;
              setIsDragging(false);
            }}
            onPointerCancel={() => {
              draggingRef.current = false;
              setIsDragging(false);
            }}
            onDoubleClick={() => {
              if (zoom === 1) {
                setZoom(2.1);
              } else {
                resetView();
              }
            }}
            className={`relative overflow-hidden bg-[#F7F6F2] flex items-center justify-center select-none ${
              fullscreen ? "flex-1 min-h-[300px]" : "h-[400px] sm:h-[520px] lg:h-[600px]"
            } ${zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"}`}
          >
            {current ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={current.src}
                alt={`${current.project} — ${current.title}`}
                draggable={false}
                style={{
                  transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                  transition: isDragging ? "none" : "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="max-h-full max-w-full object-contain pointer-events-none p-2 sm:p-4"
              />
            ) : (
              <div className="text-[#151515] font-mono text-sm">
                No drawings in this combination — adjust filters above.
              </div>
            )}

            {/* Corner HUD hint */}
            <div className="absolute bottom-3 left-3 bg-[#151515]/85 text-[#FAF8F4] font-mono text-[10px] tracking-[0.12em] px-2.5 py-1 pointer-events-none">
              {zoom > 1 ? "DRAG TO PAN · DOUBLE-CLICK TO FIT" : "DOUBLE-CLICK OR USE + TO ZOOM"}
            </div>
          </div>

          {/* Drawing Metadata Footer */}
          {current && (
            <div className="px-4 py-3.5 border-t border-white/15 bg-[#081018] flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-1.5 font-mono text-[11px]">
                <div>
                  <span className="text-white/40 block text-[9px] uppercase">Firm / Source</span>
                  <span className="text-white/90">{current.firm}</span>
                </div>
                <div>
                  <span className="text-white/40 block text-[9px] uppercase">Scale</span>
                  <span className="text-white/90">{current.scale}</span>
                </div>
                <div>
                  <span className="text-white/40 block text-[9px] uppercase">Date</span>
                  <span className="text-white/90">{current.date}</span>
                </div>
                <div>
                  <span className="text-white/40 block text-[9px] uppercase">Source Page</span>
                  <span className="text-[#FF5900]">PDF p. {current.sourcePage}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {current.requiresApproval ? (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-amber-300 border border-amber-400/35 bg-amber-500/10 px-2.5 py-1.5">
                    <AlertCircle className="w-3 h-3" />
                    Office Attribution · Download Locked
                    <Lock className="w-3 h-3 ml-0.5" />
                  </span>
                ) : (
                  <a
                    href={current.src}
                    download
                    className="inline-flex items-center gap-1.5 bg-[#FF5900] hover:bg-[#E04E00] text-[#FAF8F4] font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Sheet
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Thumbnail Strip */}
          {!fullscreen && filtered.length > 0 && (
            <div className="p-3 bg-[#060C12] border-t border-white/10 overflow-x-auto no-scrollbar">
              <div className="flex gap-2.5 min-w-max">
                {filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveIndex(idx);
                      resetView();
                    }}
                    className={`group text-left w-32 sm:w-36 shrink-0 border p-1 transition-all ${
                      idx === activeIndex
                        ? "border-[#FF5900] bg-[#FF5900]/10"
                        : "border-white/15 hover:border-white/45 bg-white/5"
                    }`}
                  >
                    <div className="aspect-[16/10] bg-white overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <p className="font-mono text-[9px] leading-tight text-white/80 mt-1.5 truncate">
                      {item.project}
                    </p>
                    <p className="font-mono text-[8px] text-white/45 truncate">{item.title}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
