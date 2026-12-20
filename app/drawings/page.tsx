import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DrawingLab } from "@/components/DrawingLab";
import { PageTransition3D } from "@/components/PageTransition3D";

export const metadata: Metadata = {
  title: "Technical Drawings — CAD Lab",
  description:
    "Dedicated interactive CAD viewer featuring all 25 original vector floor plans, electrical layouts, plumbing drawings, ceiling & lighting plans, and construction details.",
};

export default function DrawingsPage() {
  return (
    <div className="min-h-screen flex flex-col blueprint-grid text-[#FAF8F4]">
      <Navbar />
      <main className="flex-1 pt-[72px]">
        <PageTransition3D>
          <div className="arch-container pt-8 pb-2 flex items-center justify-between gap-4 border-b border-white/10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white/65 hover:text-[#FF5900] transition-colors pb-3"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Portal
            </Link>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF5900] pb-3">
              Wing 02 · Technical CAD Archive
            </span>
          </div>
          <DrawingLab />
        </PageTransition3D>
      </main>
      <Footer />
    </div>
  );
}
