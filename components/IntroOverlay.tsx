"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function IntroOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const seen = sessionStorage.getItem("vnk-intro-seen");
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (seen || reduced) return;
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        sessionStorage.setItem("vnk-intro-seen", "1");
      }, 950);
      return () => clearTimeout(timer);
    } catch {
      return;
    }
  }, []);

  const skip = () => {
    setVisible(false);
    try {
      sessionStorage.setItem("vnk-intro-seen", "1");
    } catch {
      // ignore
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Opening architectural sequence"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#151515] text-[#FAF8F4] overflow-hidden"
        >
          {/* Drafting grid lines animating in */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none"
            preserveAspectRatio="none"
            viewBox="0 0 1200 800"
          >
            {[160, 320, 480, 640].map((y, i) => (
              <motion.line
                key={`h-${y}`}
                x1="0"
                y1={y}
                x2="1200"
                y2={y}
                stroke="rgba(250,248,244,0.08)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, delay: i * 0.06, ease: "easeOut" }}
              />
            ))}
            {[200, 400, 600, 800, 1000].map((x, i) => (
              <motion.line
                key={`v-${x}`}
                x1={x}
                y1="0"
                x2={x}
                y2="800"
                stroke="rgba(250,248,244,0.08)"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, delay: 0.1 + i * 0.05, ease: "easeOut" }}
              />
            ))}
            {/* Signature orange datum cross */}
            <motion.line
              x1="0"
              y1="400"
              x2="1200"
              y2="400"
              stroke="rgba(255,89,0,0.45)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          {/* Animated VNK Monogram */}
          <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
            <svg viewBox="0 0 132 40" fill="none" className="h-14 sm:h-20 w-auto">
              <motion.path
                d="M8 6L24 34L40 6"
                stroke="#FAF8F4"
                strokeWidth="3"
                strokeLinecap="square"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M52 34V6L78 34V6"
                stroke="#FAF8F4"
                strokeWidth="3"
                strokeLinecap="square"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M92 6V34M120 6L95 21L122 34"
                stroke="#FAF8F4"
                strokeWidth="3"
                strokeLinecap="square"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.rect
                x="125"
                y="29"
                width="5"
                height="5"
                fill="#FF5900"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25, delay: 0.92 }}
              />
            </svg>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="font-mono text-xs sm:text-sm tracking-[0.35em] text-[#FAF8F4]/90 uppercase"
            >
              Vendra Navaneeth Krishna
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="font-condensed text-lg sm:text-2xl tracking-[0.28em] text-[#FF5900] uppercase"
            >
              Beyond the Visible
            </motion.p>
          </div>

          <button
            onClick={skip}
            className="absolute bottom-8 right-8 z-20 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FAF8F4]/60 hover:text-[#FF5900] border border-[#FAF8F4]/20 hover:border-[#FF5900] px-3 py-1.5 transition-colors"
          >
            Skip Intro →
          </button>

          <div className="absolute bottom-8 left-8 z-20 font-mono text-[10px] tracking-[0.2em] text-[#FAF8F4]/40 hidden sm:block">
            LINE → FORM → SPACE → EXPERIENCE
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
