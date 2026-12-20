"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers, Minimize2, Maximize2 } from "lucide-react";

interface StackLayer {
  id: string;
  code: string;
  elev: string;
  title: string;
  subtitle: string;
  href: string;
  zExploded: number;
  zAssembled: number;
  border: string;
  bg: string;
}

const LAYERS: StackLayer[] = [
  {
    id: "renders",
    code: "L-03",
    elev: "+7.20m",
    title: "Envelope & Renders",
    subtitle: "Facade Skins · Interiors · Light",
    href: "/renders",
    zExploded: 112,
    zAssembled: 24,
    border: "border-[#FF5900]/85",
    bg: "bg-[#FF5900]/16",
  },
  {
    id: "projects",
    code: "L-02",
    elev: "+3.60m",
    title: "Spatial Form & Projects",
    subtitle: "10 Case Studies · Villas · Studios",
    href: "/projects",
    zExploded: 56,
    zAssembled: 12,
    border: "border-[#151515]/55 dark:border-[#FAF8F4]/55",
    bg: "bg-[#FAF8F4]/82 dark:bg-[#1E1E1E]/82",
  },
  {
    id: "drawings",
    code: "L-01",
    elev: "±0.00m",
    title: "CAD & Technical Plans",
    subtitle: "25 Sheets · Electrical · Plumbing",
    href: "/drawings",
    zExploded: 0,
    zAssembled: 0,
    border: "border-cyan-400/80",
    bg: "bg-[#0E1922]/94",
  },
];

export function ArchIsometricStack() {
  const [exploded, setExploded] = useState(true);
  const [activeId, setActiveId] = useState<string | null>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = sceneRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const rx = 58 - py * 14;
      const rz = -38 + px * 22;
      el.style.transition = "transform 0.08s linear";
      el.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateZ(${rz.toFixed(1)}deg) translate3d(0, 18px, 0)`;
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const el = sceneRef.current;
    if (!el) return;
    el.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = "rotateX(58deg) rotateZ(-38deg) translate3d(0, 18px, 0)";
  };

  return (
    <div className="relative border border-[var(--border-strong)] bg-[var(--bg-elevated)] overflow-hidden">
      {/* Architectural corner registration marks */}
      <span aria-hidden="true" className="absolute top-2.5 left-3 font-mono text-[11px] text-[#FF5900] select-none">+</span>
      <span aria-hidden="true" className="absolute top-2.5 right-3 font-mono text-[11px] text-[#FF5900] select-none">+</span>
      <span aria-hidden="true" className="absolute bottom-2.5 left-3 font-mono text-[11px] text-[#FF5900] select-none">+</span>
      <span aria-hidden="true" className="absolute bottom-2.5 right-3 font-mono text-[11px] text-[#FF5900] select-none">+</span>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
        {/* Left: Lag-free GPU 3D Axonometric Stage */}
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="lg:col-span-7 relative h-[360px] sm:h-[440px] flex items-center justify-center drafting-grid border-b lg:border-b-0 lg:border-r border-[var(--border)] select-none overflow-hidden"
          style={{ perspective: "1200px" }}
        >
          {/* Floating datum label */}
          <div className="absolute top-5 left-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
            <span className="w-5 h-px bg-[#FF5900]" />
            <span>AXONOMETRIC 1:100 · ORBIT</span>
          </div>

          {/* Elevation Scale Strip (left edge) */}
          <div
            aria-hidden="true"
            className="hidden sm:flex flex-col justify-between h-44 absolute left-6 top-1/2 -translate-y-1/2 border-l border-[var(--border-strong)] pl-2.5 font-mono text-[9px] text-[var(--fg-muted)]"
          >
            <span>+7.20m</span>
            <span>+3.60m</span>
            <span>±0.00m</span>
          </div>

          {/* 3D Isometric Scene (mutated via ref, zero React re-renders!) */}
          <div
            ref={sceneRef}
            className="relative w-[195px] h-[195px] sm:w-[235px] sm:h-[235px] will-change-transform"
            style={{
              transformStyle: "preserve-3d",
              transform: "rotateX(58deg) rotateZ(-38deg) translate3d(0, 18px, 0)",
            }}
          >
            {/* Vertical elevation guide pins */}
            <span
              aria-hidden="true"
              className={`absolute top-0 left-0 w-px bg-[#FF5900]/50 transition-opacity duration-300 ${
                exploded ? "opacity-100" : "opacity-0"
              }`}
              style={{
                height: "112px",
                transformOrigin: "top left",
                transform: "rotateX(-90deg)",
              }}
            />
            <span
              aria-hidden="true"
              className={`absolute bottom-0 right-0 w-px bg-[#FF5900]/50 transition-opacity duration-300 ${
                exploded ? "opacity-100" : "opacity-0"
              }`}
              style={{
                height: "112px",
                transformOrigin: "bottom right",
                transform: "rotateX(-90deg) translateY(-112px)",
              }}
            />

            {LAYERS.map((layer) => {
              const isActive = activeId === layer.id;
              const z = exploded
                ? layer.zExploded + (isActive ? 14 : 0)
                : layer.zAssembled + (isActive ? 10 : 0);

              return (
                <Link
                  key={layer.id}
                  href={layer.href}
                  onMouseEnter={() => setActiveId(layer.id)}
                  onMouseLeave={() => setActiveId(null)}
                  className={`absolute inset-0 border-2 ${layer.border} ${layer.bg} block will-change-transform ${
                    isActive ? "shadow-[0_0_24px_rgba(255,89,0,0.38)]" : ""
                  }`}
                  style={{
                    transform: `translateZ(${z}px)`,
                    transition: "transform 0.42s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s ease",
                  }}
                  aria-label={`Open ${layer.title}`}
                >
                  {/* CAD grid linework */}
                  {layer.id === "drawings" && (
                    <div className="absolute inset-0 p-3 opacity-90">
                      <div className="w-full h-full border border-cyan-300/45 grid grid-cols-3 grid-rows-3">
                        <div className="border border-cyan-300/30 col-span-2" />
                        <div className="border border-cyan-300/30 row-span-2" />
                        <div className="border border-cyan-300/30" />
                        <div className="border border-cyan-300/30" />
                        <div className="border border-cyan-300/30 col-span-3" />
                      </div>
                    </div>
                  )}

                  {/* Spatial form massing blocks */}
                  {layer.id === "projects" && (
                    <div className="absolute inset-0 p-4">
                      <div className="grid grid-cols-2 gap-2 h-full">
                        <div className="border border-current/25 bg-black/5 dark:bg-white/5" />
                        <div className="border border-current/25 bg-black/10 dark:bg-white/10" />
                        <div className="border border-current/25 col-span-2 bg-[#FF5900]/12" />
                      </div>
                    </div>
                  )}

                  {/* Facade louver fins */}
                  {layer.id === "renders" && (
                    <div className="absolute inset-0 p-3">
                      <div className="w-full h-full flex gap-1.5 items-stretch">
                        {Array.from({ length: 10 }).map((_, idx) => (
                          <span
                            key={idx}
                            className="flex-1 bg-[#FF5900]/32 border-r border-[#FF5900]/75"
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Crisp corner sheet tag */}
                  <span className="absolute bottom-2 right-2.5 font-mono text-[10px] font-medium tracking-[0.16em] px-1.5 py-0.5 bg-[#151515] text-[#FAF8F4]">
                    {layer.code} · {layer.elev}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Toggle Exploded / Assembled */}
          <div className="absolute bottom-5 right-6">
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              className="inline-flex items-center gap-2 bg-[#151515] text-[#FAF8F4] hover:bg-[#FF5900] font-mono text-[10px] uppercase tracking-[0.16em] px-3.5 py-2 border border-white/15 transition-colors"
            >
              {exploded ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  Assemble Stack
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" />
                  Explode Layers
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right: Interactive Layer Directory */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF5900]">
              <Layers className="w-3.5 h-3.5" />
              <span>Interactive 3D Section</span>
            </div>
            <h3 className="font-condensed text-3xl sm:text-4xl font-bold uppercase tracking-tight leading-[0.95]">
              Exploded Portfolio Anatomy
            </h3>
            <p className="text-xs sm:text-sm text-[var(--fg-muted)] leading-relaxed">
              Every discipline sits on its own dedicated plane. Hover any layer to lift it in 3D space, or click to enter that wing directly.
            </p>
          </div>

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {LAYERS.map((layer) => {
              const isActive = activeId === layer.id;
              return (
                <Link
                  key={layer.id}
                  href={layer.href}
                  onMouseEnter={() => setActiveId(layer.id)}
                  onMouseLeave={() => setActiveId(null)}
                  className={`group flex items-center justify-between gap-4 py-3.5 px-2 transition-colors ${
                    isActive ? "bg-[#FF5900]/10" : "hover:bg-[#FF5900]/5"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-[11px] font-medium px-2 py-1 border shrink-0 transition-colors ${
                        isActive
                          ? "bg-[#FF5900] border-[#FF5900] text-[#FAF8F4]"
                          : "border-[var(--border-strong)] text-[#FF5900]"
                      }`}
                    >
                      {layer.code}
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold truncate group-hover:text-[#FF5900] transition-colors">
                        {layer.title}
                      </p>
                      <p className="font-mono text-[10px] text-[var(--fg-muted)] truncate">
                        {layer.elev} · {layer.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isActive
                        ? "text-[#FF5900] translate-x-0.5 -translate-y-0.5"
                        : "text-[var(--fg-muted)]"
                    }`}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
