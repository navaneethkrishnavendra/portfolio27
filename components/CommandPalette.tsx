"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Compass,
  Layers,
  Image as ImageIcon,
  User,
  Mail,
  FileText,
  Presentation,
  Sun,
  Moon,
  ArrowUpRight,
  X,
} from "lucide-react";
import { PROJECTS, SITE_META } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";

interface CommandItem {
  id: string;
  group: "Wings" | "Projects" | "Actions";
  label: string;
  meta: string;
  icon: React.ComponentType<{ className?: string }>;
  action: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { setTheme } = useTheme();

  const items: CommandItem[] = useMemo(() => {
    const closeAnd = (fn: () => void) => () => {
      setOpen(false);
      setQuery("");
      fn();
    };

    const wingItems: CommandItem[] = [
      { id: "w-home", group: "Wings", label: "Home — 3D Exhibition Portal", meta: "/", icon: Compass, action: closeAnd(() => router.push("/")) },
      { id: "w-projects", group: "Wings", label: "Selected Projects", meta: "/projects", icon: Compass, action: closeAnd(() => router.push("/projects")) },
      { id: "w-drawings", group: "Wings", label: "Technical Drawings (CAD Lab)", meta: "/drawings · 25 Sheets", icon: Layers, action: closeAnd(() => router.push("/drawings")) },
      { id: "w-renders", group: "Wings", label: "Renders & Visual Archive", meta: "/renders", icon: ImageIcon, action: closeAnd(() => router.push("/renders")) },
      { id: "w-about", group: "Wings", label: "About & Software Toolkit", meta: "/about", icon: User, action: closeAnd(() => router.push("/about")) },
      { id: "w-contact", group: "Wings", label: "Contact & Enquiries", meta: "/contact", icon: Mail, action: closeAnd(() => router.push("/contact")) },
      { id: "w-pdf", group: "Wings", label: "Portfolio PDF Viewer", meta: "/portfolio", icon: FileText, action: closeAnd(() => router.push("/portfolio")) },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `p-${p.slug}`,
      group: "Projects",
      label: `${p.number} — ${p.title}`,
      meta: `${p.category} · ${p.typology}`,
      icon: ArrowUpRight,
      action: closeAnd(() => router.push(`/projects/${p.slug}`)),
    }));

    const actionItems: CommandItem[] = [
      {
        id: "a-pitch",
        group: "Actions",
        label: "Launch 90-Second Interview Mode",
        meta: "Presentation",
        icon: Presentation,
        action: closeAnd(() => window.dispatchEvent(new CustomEvent("vnk:open-interview"))),
      },
      {
        id: "a-download",
        group: "Actions",
        label: "Download Selected Portfolio PDF",
        meta: "2.24 MB",
        icon: FileText,
        action: closeAnd(() => {
          const a = document.createElement("a");
          a.href = SITE_META.portfolioPdfUrl;
          a.download = "VNK-Selected-Portfolio.pdf";
          a.click();
        }),
      },
      { id: "a-light", group: "Actions", label: "Theme: Drafting Paper (Light)", meta: "Appearance", icon: Sun, action: closeAnd(() => setTheme("light")) },
      { id: "a-dark", group: "Actions", label: "Theme: Obsidian Studio (Dark)", meta: "Appearance", icon: Moon, action: closeAnd(() => setTheme("dark")) },
      { id: "a-bp", group: "Actions", label: "Theme: Blueprint CAD Mode", meta: "Appearance", icon: Layers, action: closeAnd(() => setTheme("blueprint")) },
    ];

    return [...wingItems, ...projectItems, ...actionItems];
  }, [router, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.meta.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    const onCustomOpen = () => setOpen(true);
    window.addEventListener("keydown", onGlobalKey);
    window.addEventListener("vnk:open-command", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onGlobalKey);
      window.removeEventListener("vnk:open-command", onCustomOpen);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      const t = setTimeout(() => inputRef.current?.focus(), 40);
      return () => {
        clearTimeout(t);
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  const handleInputKeyDown = (e: React.KeyboardEvent) => {
    if (filtered.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIdx]?.action();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[110] bg-black/70 flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -16, scale: 0.96, rotateX: -6 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, y: -10, scale: 0.97, rotateX: -4 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 1200 }}
            className="w-full max-w-xl bg-[var(--bg-elevated)] text-[var(--fg)] border border-[#FF5900]/70 shadow-[0_32px_90px_rgba(0,0,0,0.65)] overflow-hidden"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
              <Search className="w-4 h-4 text-[#FF5900] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to project, CAD drawings, renders, theme..."
                className="w-full bg-transparent text-sm focus:outline-none placeholder:text-[var(--fg-muted)]"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="p-1 text-[var(--fg-muted)] hover:text-[#FF5900]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results list */}
            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length > 0 ? (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={item.action}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? "bg-[#FF5900] text-[#FAF8F4]"
                          : "hover:bg-[#FF5900]/10"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-[#FAF8F4]" : "text-[#FF5900]"}`} />
                        <div className="min-w-0">
                          <p className="font-display text-sm font-medium truncate">{item.label}</p>
                          <p className={`font-mono text-[10px] truncate ${isActive ? "text-white/80" : "text-[var(--fg-muted)]"}`}>
                            {item.group} · {item.meta}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className={`w-3.5 h-3.5 shrink-0 ${isActive ? "opacity-100" : "opacity-35"}`} />
                    </button>
                  );
                })
              ) : (
                <p className="py-10 text-center font-mono text-xs text-[var(--fg-muted)]">
                  No matches for &ldquo;{query}&rdquo;
                </p>
              )}
            </div>

            {/* Footer hints */}
            <div className="px-4 py-2.5 border-t border-[var(--border)] flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
              <span>↑↓ Navigate · ↵ Open · Esc Close</span>
              <span className="text-[#FF5900]">VNK Quick Index</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
