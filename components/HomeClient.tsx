"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Navbar } from "./Navbar";
import { IntroOverlay } from "./IntroOverlay";
import { HeroSection } from "./HeroSection";
import { ExhibitionPortal } from "./ExhibitionPortal";
import { Footer } from "./Footer";
import { InterviewMode } from "./InterviewMode";

export function HomeClient() {
  const [interviewOpen, setInterviewOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const handler = () => setInterviewOpen(true);
    window.addEventListener("vnk:open-interview", handler);
    return () => window.removeEventListener("vnk:open-interview", handler);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <IntroOverlay />

      {/* Architectural Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#FF5900] origin-left z-[60] pointer-events-none"
      />

      <Navbar onOpenInterview={() => setInterviewOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenInterview={() => setInterviewOpen(true)} />
        <ExhibitionPortal />
      </main>

      <Footer />

      <InterviewMode open={interviewOpen} onClose={() => setInterviewOpen(false)} />
    </div>
  );
}
