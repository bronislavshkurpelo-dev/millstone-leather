import React from 'react';

/**
 * Restrained, luxury-atelier animated horizontal saddle-stitch seam divider.
 * Fades smoothly into transparent edges so it integrates cleanly without clutter.
 */
export default function StitchDivider({ className = '', showCenterDiamond = true }) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-full flex items-center justify-center overflow-hidden select-none pointer-events-none ${className}`}
    >
      <svg
        viewBox="0 0 1200 16"
        preserveAspectRatio="none"
        className="w-full h-4 opacity-55"
      >
        <defs>
          <linearGradient id="seamFade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFB95A" stopOpacity="0" />
            <stop offset="18%" stopColor="#FFB95A" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#FFB95A" stopOpacity="0.7" />
            <stop offset="82%" stopColor="#FFB95A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FFB95A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line
          x1="0"
          y1="8"
          x2="1200"
          y2="8"
          stroke="url(#seamFade)"
          strokeWidth="1.25"
          strokeDasharray="8 8"
          strokeLinecap="round"
          className="animate-stitch-flow"
          style={{ animationDuration: '20s' }}
        />
      </svg>

      {showCenterDiamond && (
        <span className="absolute w-2 h-2 rotate-45 bg-[#130D07] border border-[#FFB95A]/60" />
      )}
    </div>
  );
}
