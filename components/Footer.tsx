"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Download, Mail } from "lucide-react";
import { SITE_META } from "@/data/portfolio";
import { VnkMonogram } from "./VnkMonogram";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#151515] text-[#FAF8F4] border-t border-white/10">
      <div className="arch-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="md:col-span-5 space-y-5">
            <VnkMonogram className="h-8 w-auto text-[#FAF8F4]" />
            <div>
              <p className="font-condensed text-2xl tracking-[0.16em] uppercase text-[#FAF8F4]">
                VNK — Beyond the Visible
              </p>
              <p className="text-sm text-[#A6A6A6] mt-1.5">
                Architecture. Design. Visualization.
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF5900] mt-3">
                Designed with intention.
              </p>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A6A6A6]">
              Index
            </p>
            <ul className="space-y-2 text-sm">
              {[
                ["01 — Home", "/"],
                ["02 — Projects", "/projects"],
                ["03 — Technical Drawings", "/drawings"],
                ["04 — Renders & Archive", "/renders"],
                ["05 — About & Toolkit", "/about"],
                ["06 — Contact", "/contact"],
                ["PDF Viewer", "/portfolio"],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-[#FAF8F4]/75 hover:text-[#FF5900] transition-colors font-mono text-xs"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A6A6A6]">
              Connect & Downloads
            </p>
            <a
              href={`mailto:${SITE_META.email}`}
              className="flex items-center gap-2.5 text-sm text-[#FAF8F4]/90 hover:text-[#FF5900] transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-[#FF5900] shrink-0" />
              <span>{SITE_META.email}</span>
            </a>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SITE_META.portfolioPdfUrl}
                download="VNK-Selected-Portfolio.pdf"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-[#FF5900] hover:text-[#FF5900] font-mono text-[11px] uppercase tracking-[0.15em] px-4 py-2 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Download Selected PDF
              </a>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-[#FF5900] hover:text-[#FF5900] font-mono text-[11px] uppercase tracking-[0.15em] px-4 py-2 transition-colors"
              >
                View PDF Online
              </Link>
            </div>
            <p className="text-[11px] text-[#A6A6A6]/75 leading-relaxed pt-1">
              {SITE_META.institution} · {SITE_META.period}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-[#A6A6A6] tracking-[0.06em]">
            © {year} {SITE_META.fullName}. All academic &amp; personal works preserved. Office drawings attributed to respective firms.
          </p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#FAF8F4]/75 hover:text-[#FF5900] border border-white/20 hover:border-[#FF5900] px-3.5 py-2 transition-colors shrink-0"
          >
            Back to Top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
