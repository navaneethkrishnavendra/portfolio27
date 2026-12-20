"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

export function SpatialGallery3D() {
  const items = PROJECTS.slice(0, 6);
  const count = items.length;
  const stepAngle = 360 / count;

  const ringRef = useRef<HTMLDivElement>(null);
  const angleRef = useRef(0);
  const draggingRef = useRef(false);
  const movedRef = useRef(false);
  const startXRef = useRef(0);
  const startAngleRef = useRef(0);
  const pausedRef = useRef(false);

  const [paused, setPaused] = useState(false);
  const [radius, setRadius] = useState(340);

  useEffect(() => {
    const updateRadius = () => {
      if (window.innerWidth < 640) setRadius(210);
      else if (window.innerWidth < 1024) setRadius(290);
      else setRadius(380);
    };
    updateRadius();
    window.addEventListener("resize", updateRadius, { passive: true });
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const applyTransform = () => {
      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(-${radius}px) rotateY(${angleRef.current.toFixed(2)}deg)`;
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;
      if (!pausedRef.current && !draggingRef.current) {
        angleRef.current -= dt * 0.009;
        applyTransform();
      }
      rafId = requestAnimationFrame(tick);
    };

    applyTransform();
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [radius]);

  const rotateBy = (dir: -1 | 1) => {
    angleRef.current = Math.round(angleRef.current / stepAngle) * stepAngle + dir * stepAngle;
    if (ringRef.current) {
      ringRef.current.style.transition = "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
      ringRef.current.style.transform = `translateZ(-${radius}px) rotateY(${angleRef.current}deg)`;
      window.setTimeout(() => {
        if (ringRef.current) ringRef.current.style.transition = "none";
      }, 560);
    }
  };

  return (
    <div className="space-y-6 pt-4">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#FF5900]">
            3D Spatial Carousel · Drag or Spin
          </p>
          <h3 className="font-condensed text-3xl sm:text-4xl font-bold uppercase tracking-tight mt-0.5">
            Project Orbit Stage
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => rotateBy(1)}
            aria-label="Rotate carousel left"
            className="p-2 border border-[var(--border-strong)] hover:border-[#FF5900] hover:text-[#FF5900] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume orbit" : "Pause orbit"}
            className="inline-flex items-center gap-1.5 px-3 py-2 border border-[var(--border-strong)] hover:border-[#FF5900] hover:text-[#FF5900] font-mono text-[10px] uppercase tracking-[0.14em] transition-colors"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            {paused ? "Orbit" : "Pause"}
          </button>
          <button
            type="button"
            onClick={() => rotateBy(-1)}
            aria-label="Rotate carousel right"
            className="p-2 border border-[var(--border-strong)] hover:border-[#FF5900] hover:text-[#FF5900] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <Link
            href="/projects"
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#151515] text-[#FAF8F4] dark:bg-[#FF5900] hover:bg-[#FF5900] font-mono text-[10px] uppercase tracking-[0.14em] px-3.5 py-2 transition-colors ml-1"
          >
            All {PROJECTS.length}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Interactive 3D Cylindrical Stage */}
      <div
        onPointerDown={(e) => {
          draggingRef.current = true;
          movedRef.current = false;
          startXRef.current = e.clientX;
          startAngleRef.current = angleRef.current;
          if (ringRef.current) ringRef.current.style.transition = "none";
          e.currentTarget.setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          const dx = e.clientX - startXRef.current;
          if (Math.abs(dx) > 6) movedRef.current = true;
          angleRef.current = startAngleRef.current + dx * 0.25;
          if (ringRef.current) {
            ringRef.current.style.transform = `translateZ(-${radius}px) rotateY(${angleRef.current.toFixed(2)}deg)`;
          }
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerCancel={() => {
          draggingRef.current = false;
        }}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = paused;
        }}
        className="relative h-[300px] sm:h-[360px] md:h-[400px] flex items-center justify-center overflow-hidden border border-[var(--border-strong)] bg-[#0E0E10] select-none cursor-grab active:cursor-grabbing"
        style={{ perspective: "1300px" }}
      >
        {/* Subtle radial ground glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 40% at 50% 82%, rgba(255, 89, 0, 0.22), transparent 70%), radial-gradient(ellipse 70% 50% at 50% 50%, rgba(255,255,255,0.03), transparent 70%)",
          }}
        />

        {/* Floor perspective datum ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 w-[70%] max-w-[680px] h-16 border border-[#FF5900]/25 rounded-[100%]"
        />

        {/* Rotating 3D Cylinder Ring */}
        <div
          ref={ringRef}
          className="relative w-[220px] sm:w-[270px] md:w-[300px] h-[160px] sm:h-[195px] md:h-[215px] will-change-transform"
          style={{
            transformStyle: "preserve-3d",
            transform: `translateZ(-${radius}px) rotateY(0deg)`,
          }}
        >
          {items.map((p, i) => {
            const angle = i * stepAngle;
            return (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                draggable={false}
                onClick={(e) => {
                  if (movedRef.current) {
                    e.preventDefault();
                    movedRef.current = false;
                  }
                }}
                className="group absolute inset-0 border border-white/30 bg-[#151515] hover:border-[#FF5900] overflow-hidden block shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-colors"
                style={{
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  backfaceVisibility: "hidden",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.heroImage}
                  alt={p.heroAlt}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute top-2.5 left-2.5 bg-black/75 border border-white/20 px-2 py-0.5 font-mono text-[9px] text-[#FF5900] tracking-[0.16em]">
                  {p.number} · {p.category.toUpperCase()}
                </div>
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="font-display text-xs sm:text-sm font-semibold text-[#FAF8F4] truncate">
                    {p.shortTitle}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#FF5900] shrink-0" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom HUD hint */}
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/45 whitespace-nowrap">
          DRAG HORIZONTALLY TO SPIN · CLICK ANY PLATE TO OPEN
        </div>
      </div>
    </div>
  );
}
