"use client";

import React, { useState, useRef } from "react";
import { MoveHorizontal } from "lucide-react";

interface FacadeComparisonProps {
  beforeSrc: string;
  beforeLabel: string;
  afterSrc: string;
  afterLabel: string;
  caption?: string;
}

export function FacadeComparison({
  beforeSrc,
  beforeLabel,
  afterSrc,
  afterLabel,
  caption,
}: FacadeComparisonProps) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setPos(pct);
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        className="relative w-full aspect-[16/10] overflow-hidden border border-[var(--border)] bg-[#151515] select-none touch-none cursor-ew-resize"
        onPointerDown={(e) => {
          draggingRef.current = true;
          e.currentTarget.setPointerCapture?.(e.pointerId);
          updatePosition(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updatePosition(e.clientX);
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerLeave={() => {
          draggingRef.current = false;
        }}
      >
        {/* After image (bottom full width) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={afterSrc}
          alt={afterLabel}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before image (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={beforeSrc}
            alt={beforeLabel}
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Labels */}
        <div className="absolute top-3 left-3 bg-[#151515]/85 text-[#FAF8F4] font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-white/15 pointer-events-none">
          {beforeLabel}
        </div>
        <div className="absolute top-3 right-3 bg-[#151515]/85 text-[#FAF8F4] font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-white/15 pointer-events-none">
          {afterLabel}
        </div>

        {/* Divider Line & Handle */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-[#FF5900] pointer-events-none"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#FF5900] text-[#FAF8F4] flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Accessible range input */}
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare facade louver alternatives"
          className="sr-only"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        {caption && <p className="text-xs text-[var(--fg-muted)]">{caption}</p>}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setPos(100)}
            className={`font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border transition-colors ${
              pos > 80
                ? "border-[#FF5900] text-[#FF5900]"
                : "border-[var(--border)] text-[var(--fg-muted)] hover:border-[#FF5900]"
            }`}
          >
            Angular
          </button>
          <button
            type="button"
            onClick={() => setPos(50)}
            className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border border-[var(--border)] text-[var(--fg-muted)] hover:border-[#FF5900] transition-colors"
          >
            50 / 50
          </button>
          <button
            type="button"
            onClick={() => setPos(0)}
            className={`font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 border transition-colors ${
              pos < 20
                ? "border-[#FF5900] text-[#FF5900]"
                : "border-[var(--border)] text-[var(--fg-muted)] hover:border-[#FF5900]"
            }`}
          >
            Slatted
          </button>
        </div>
      </div>
    </div>
  );
}
