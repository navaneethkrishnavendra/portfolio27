"use client";

import React from "react";

export function ArchWireframe3D({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`arch-scene pointer-events-none select-none ${className}`}
    >
      <div className="arch-cube">
        <div className="arch-face arch-front" />
        <div className="arch-face arch-back" />
        <div className="arch-face arch-right" />
        <div className="arch-face arch-left" />
        <div className="arch-face arch-top" />
        <div className="arch-face arch-bottom" />
        {/* Inner orange datum core */}
        <div className="arch-core" />
      </div>
    </div>
  );
}
