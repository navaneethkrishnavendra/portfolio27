import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, AlertCircle } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PdfViewerClient } from "@/components/PdfViewerClient";
import { SITE_META } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Portfolio PDF Viewer",
  description: "View and download the optimized selected-work architectural portfolio PDF of Vendra Navaneeth Krishna.",
};

export default function PortfolioPdfPage() {
  return (
    <div className="paper-grain min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-[72px] py-12 md:py-16">
        <div className="arch-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-strong)] pb-6">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)] hover:text-[#FF5900] mb-4"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Exhibition
              </Link>
              <h1 className="font-condensed text-4xl sm:text-6xl font-bold uppercase tracking-tight leading-none">
                Selected Portfolio PDF
              </h1>
              <p className="text-sm text-[var(--fg-muted)] mt-3 max-w-2xl">
                Optimized 20-page recruiter-ready edition (2.24 MB) generated from approved academic and personal showcase works — designed to load fast without exposing the heavy source PDF.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-xs text-[var(--fg-muted)]">
            <AlertCircle className="w-4 h-4 text-[#FF5900] shrink-0 mt-0.5" />
            <p>
              Confidential client office drawings (Antlon Architects, VAID, Square Associates), phone number, and date of birth are intentionally omitted from the public downloadable PDF pending explicit publication approval.
            </p>
          </div>

          <PdfViewerClient url={SITE_META.portfolioPdfUrl} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
