import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VisualArchive } from "@/components/VisualArchive";
import { PageTransition3D } from "@/components/PageTransition3D";

export const metadata: Metadata = {
  title: "Renders & Visual Archive",
  description:
    "Dedicated gallery of architectural renders, interior visualizations, facade studies, and sectional research plates by Vendra Navaneeth Krishna.",
};

export default function RendersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-elevated)]">
      <Navbar />
      <main className="flex-1 pt-[72px]">
        <PageTransition3D>
          <div className="arch-container pt-8 pb-2 flex items-center justify-between gap-4 border-b border-[var(--border)]">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg-muted)] hover:text-[#FF5900] transition-colors pb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Portal
            </Link>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5900] pb-3">
              Wing 03 · Renders &amp; Visual Gallery
            </span>
          </div>
          <VisualArchive />
        </PageTransition3D>
      </main>
      <Footer />
    </div>
  );
}
