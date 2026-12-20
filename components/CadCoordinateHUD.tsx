"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "./ThemeProvider";

export function CadCoordinateHUD() {
  const xRef = useRef<HTMLSpanElement>(null);
  const yRef = useRef<HTMLSpanElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer) return;

    let rafId: number | null = null;
    let lastX = 0;
    let lastY = 0;

    const onMove = (e: PointerEvent) => {
      lastX = Math.round(e.clientX);
      lastY = Math.round(e.clientY);
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        if (xRef.current) xRef.current.textContent = String(lastX).padStart(4, "0");
        if (yRef.current) yRef.current.textContent = String(lastY).padStart(4, "0");
        rafId = null;
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  const modeLabel = theme === "blueprint" ? "CAD" : theme === "dark" ? "DARK" : "PAPER";

  return (
    <div
      aria-hidden="true"
      className="hidden lg:flex fixed bottom-4 left-4 z-40 items-center gap-2.5 px-2.5 py-1 bg-[#151515]/88 text-[#FAF8F4] border border-white/15 font-mono text-[9px] uppercase tracking-[0.16em] pointer-events-none select-none"
    >
      <span className="w-1.5 h-1.5 bg-[#FF5900]" />
      <span>
        X:<span ref={xRef} className="text-white/95 ml-0.5">0000</span>
      </span>
      <span className="text-white/30">·</span>
      <span>
        Y:<span ref={yRef} className="text-white/95 ml-0.5">0000</span>
      </span>
      <span className="text-white/30">|</span>
      <span className="text-[#FF5900]">{modeLabel}</span>
    </div>
  );
}
