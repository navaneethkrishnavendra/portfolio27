"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Menu, X, Download, Presentation, Layers, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { VnkMonogram } from "./VnkMonogram";
import { useTheme } from "./ThemeProvider";
import { SITE_META } from "@/data/portfolio";
import { InterviewMode } from "./InterviewMode";

const NAV_LINKS = [
  { num: "01", label: "Home", href: "/" },
  { num: "02", label: "Projects", href: "/projects" },
  { num: "03", label: "Drawings", href: "/drawings" },
  { num: "04", label: "Renders", href: "/renders" },
  { num: "05", label: "About", href: "/about" },
  { num: "06", label: "Contact", href: "/contact" },
];

export function Navbar({ onOpenInterview }: { onOpenInterview?: () => void }) {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [localInterviewOpen, setLocalInterviewOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  const triggerInterview = () => {
    setMenuOpen(false);
    if (onOpenInterview) {
      onOpenInterview();
    } else {
      setLocalInterviewOpen(true);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || pathname !== "/"
            ? "bg-[var(--bg)]/95 border-b border-[var(--border)]"
            : "bg-gradient-to-b from-black/60 via-black/25 to-transparent text-[#FAF8F4]"
        }`}
      >
        <div className="arch-container h-16 md:h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className={`flex items-center gap-3 group shrink-0 ${
              scrolled || pathname !== "/" ? "text-[var(--fg)]" : "text-[#FAF8F4]"
            }`}
            aria-label="VNK Home"
          >
            <VnkMonogram className="h-6 md:h-7 w-auto" />
            <span className="hidden xl:inline font-mono text-[10px] tracking-[0.22em] uppercase opacity-70 border-l border-current/25 pl-3">
              Beyond the Visible
            </span>
          </Link>

          {/* Desktop Index Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.num}
                  href={item.href}
                  className={`group flex items-baseline gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? "text-[#FF5900]"
                      : scrolled || pathname !== "/"
                      ? "text-[var(--fg)]/75 hover:text-[#FF5900]"
                      : "text-[#FAF8F4]/85 hover:text-[#FF5900]"
                  }`}
                >
                  <span className={`text-[9px] ${isActive ? "text-[#FF5900]" : "opacity-50 group-hover:text-[#FF5900]"}`}>
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              onClick={triggerInterview}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#FF5900] hover:bg-[#E04E00] text-[#FAF8F4] font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-2 transition-colors"
              title="Launch 90-second recruiter presentation"
            >
              <Presentation className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Interview Mode</span>
            </button>

            <a
              href={SITE_META.portfolioPdfUrl}
              download="VNK-Selected-Portfolio.pdf"
              className={`hidden md:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] px-3 py-2 border transition-colors ${
                scrolled || pathname !== "/"
                  ? "border-[var(--border-strong)] text-[var(--fg)] hover:border-[#FF5900] hover:text-[#FF5900]"
                  : "border-[#FAF8F4]/40 text-[#FAF8F4] hover:border-[#FF5900] hover:text-[#FF5900]"
              }`}
              title="Download optimized selected-works PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span>PDF</span>
            </a>

            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("vnk:open-command"))}
              aria-label="Open quick search (Ctrl+K)"
              title="Quick Jump (Ctrl+K)"
              className={`hidden md:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-2 border transition-colors ${
                scrolled || pathname !== "/"
                  ? "border-[var(--border)] text-[var(--fg-muted)] hover:border-[#FF5900] hover:text-[#FF5900]"
                  : "border-[#FAF8F4]/30 text-[#FAF8F4]/80 hover:border-[#FF5900] hover:text-[#FF5900]"
              }`}
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Ctrl+K</span>
            </button>

            <button
              onClick={toggleTheme}
              title={`Theme: ${theme === "light" ? "Paper" : theme === "dark" ? "Obsidian" : "Blueprint CAD"} (click to cycle)`}
              aria-label={`Switch theme (current: ${theme})`}
              className={`p-2 border transition-colors ${
                scrolled || pathname !== "/"
                  ? "border-[var(--border)] text-[var(--fg)] hover:border-[#FF5900] hover:text-[#FF5900]"
                  : "border-[#FAF8F4]/35 text-[#FAF8F4] hover:border-[#FF5900] hover:text-[#FF5900]"
              }`}
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : theme === "dark" ? (
                <Layers className="w-4 h-4 text-cyan-300" />
              ) : (
                <Sun className="w-4 h-4 text-[#FF5900]" />
              )}
            </button>

            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className={`lg:hidden p-2 border transition-colors ${
                scrolled || pathname !== "/"
                  ? "border-[var(--border)] text-[var(--fg)] hover:border-[#FF5900]"
                  : "border-[#FAF8F4]/35 text-[#FAF8F4] hover:border-[#FF5900]"
              }`}
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[90] bg-[#151515] text-[#FAF8F4] flex flex-col justify-between p-6 sm:p-10"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-5">
              <VnkMonogram className="h-7 w-auto text-[#FAF8F4]" />
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 border border-white/25 hover:border-[#FF5900] hover:text-[#FF5900] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col divide-y divide-white/10 my-auto py-4">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + idx * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={handleNavClick}
                    className="flex items-baseline gap-4 py-3.5 group"
                  >
                    <span className="font-mono text-xs text-[#FF5900]">{item.num}</span>
                    <span className="font-display text-3xl sm:text-5xl font-medium tracking-tight group-hover:text-[#FF5900] transition-colors">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-white/15 pt-5 flex flex-wrap gap-3 items-center justify-between">
              <div className="flex flex-wrap gap-2.5">
                <button
                  onClick={triggerInterview}
                  className="inline-flex items-center gap-2 bg-[#FF5900] text-[#FAF8F4] font-mono text-xs uppercase tracking-[0.15em] px-4 py-2.5"
                >
                  <Presentation className="w-4 h-4" />
                  Interview Mode
                </button>
                <a
                  href={SITE_META.portfolioPdfUrl}
                  download="VNK-Selected-Portfolio.pdf"
                  className="inline-flex items-center gap-2 border border-white/30 text-[#FAF8F4] font-mono text-xs uppercase tracking-[0.15em] px-4 py-2.5"
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </a>
              </div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
                {SITE_META.email}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!onOpenInterview && (
        <InterviewMode
          open={localInterviewOpen}
          onClose={() => setLocalInterviewOpen(false)}
        />
      )}
    </>
  );
}
