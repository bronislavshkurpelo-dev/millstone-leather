import React, { useId } from 'react';

/**
 * Restrained, luxury-atelier animated horizontal saddle-stitch seam divider.
 * Uses unique SVG gradient IDs (useId) and non-scaling-stroke for crisp rendering on all screens.
 */
export default function StitchDivider({ className = '', showCenterDiamond = true }) {
  const gradId = useId();

  return (
    <div
      aria-hidden="true"
      className={`relative w-full h-5 flex items-center justify-center overflow-hidden select-none pointer-events-none ${className}`}
    >
      <svg
        viewBox="0 0 1200 20"
        preserveAspectRatio="none"
        className="w-full h-5"
      >
        <defs>
          <linearGradient id={gradId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1200" y2="0">
            <stop offset="0%" stopColor="#FFB95A" stopOpacity="0" />
            <stop offset="15%" stopColor="#FFB95A" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#FFB95A" stopOpacity="0.85" />
            <stop offset="85%" stopColor="#FFB95A" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFB95A" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Subtle creased leather groove line */}
        <line
          x1="0"
          y1="10"
          x2="1200"
          y2="10"
          stroke={`url(#${gradId})`}
          strokeWidth="1"
          strokeOpacity="0.22"
          vectorEffect="non-scaling-stroke"
        />
        {/* Animated waxed golden saddle-stitch thread */}
        <line
          x1="0"
          y1="10"
          x2="1200"
          y2="10"
          stroke={`url(#${gradId})`}
          strokeWidth="2"
          strokeDasharray="10 9"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="animate-stitch-flow"
          style={{ animationDuration: '14s' }}
        />
      </svg>

      {showCenterDiamond && (
        <span className="absolute w-2.5 h-2.5 rotate-45 bg-[#130D07] border border-[#FFB95A]/80 shadow-[0_0_8px_rgba(255,185,90,0.35)]" />
      )}
    </div>
  );
}
