import React from "react";

interface VnkMonogramProps {
  className?: string;
  strokeColor?: string;
  accentColor?: string;
  animated?: boolean;
}

/**
 * Custom architectural drafting-line VNK monogram.
 * Geometric construction on a 120x36 grid inspired by structural elevation linework.
 */
export function VnkMonogram({
  className = "h-7 w-auto",
  strokeColor = "currentColor",
  accentColor = "#FF5900",
  animated = false,
}: VnkMonogramProps) {
  return (
    <svg
      viewBox="0 0 132 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="VNK Monogram"
    >
      {/* Architectural construction guides */}
      <line x1="0" y1="6" x2="132" y2="6" stroke={strokeColor} strokeOpacity="0.18" strokeWidth="0.75" />
      <line x1="0" y1="34" x2="132" y2="34" stroke={strokeColor} strokeOpacity="0.18" strokeWidth="0.75" />
      {/* V */}
      <path
        d="M8 6L24 34L40 6"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        className={animated ? "vnk-draw" : undefined}
      />
      {/* N */}
      <path
        d="M52 34V6L78 34V6"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        className={animated ? "vnk-draw" : undefined}
      />
      {/* K */}
      <path
        d="M92 6V34M120 6L95 21L122 34"
        stroke={strokeColor}
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        className={animated ? "vnk-draw" : undefined}
      />
      {/* Signature orange datum point */}
      <rect x="125" y="29" width="5" height="5" fill={accentColor} />
    </svg>
  );
}
