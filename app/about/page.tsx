import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AboutSection } from "@/components/AboutSection";
import { SoftwareMatrix } from "@/components/SoftwareMatrix";
import { PageTransition3D } from "@/components/PageTransition3D";

export const metadata: Metadata = {
  title: "About & Toolkit",
  description:
    "Profile, education timeline, workshops, case study visits, and digital architecture toolkit of Vendra Navaneeth Krishna.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)]">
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
              Wing 04 · Studio Profile &amp; Software
            </span>
          </div>
          <AboutSection />
          <SoftwareMatrix />
        </PageTransition3D>
      </main>
      <Footer />
    </div>
  );
}
