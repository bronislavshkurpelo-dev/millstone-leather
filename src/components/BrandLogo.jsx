import React from 'react';

/**
 * 1-to-1 Millstone Brand Logo extracted directly from the master's cliché reference:
 * Crisp transparent high-res wordmark on the signature honey-amber (#ffb95a) radial vignette.
 */
export default function BrandLogo({ variant = 'badge', size = 'md', showSubtitle = false, className = '' }) {
  if (variant === 'hero') {
    return (
      <div className={`relative inline-flex items-center justify-center ${className}`}>
        {/* Warm honey-amber radial vignette aura matching reference */}
        <div
          className="relative px-10 sm:px-16 md:px-24 py-8 sm:py-11 md:py-14 rounded-[100%] hero-amber-aura select-none flex items-center justify-center"
        >
          <img
            src="/images/millstone-cliche-black.png"
            alt="Millstone"
            className="w-[230px] sm:w-[330px] md:w-[410px] h-auto object-contain drop-shadow-[0_2px_10px_rgba(255,185,90,0.3)] select-none pointer-events-none"
          />
        </div>
      </div>
    );
  }

  const sizeStyles = {
    sm: {
      box: 'px-3.5 py-1.5 rounded-xl',
      img: 'h-7 sm:h-8 w-auto',
      sub: 'text-[9px]'
    },
    md: {
      box: 'px-4 py-2 rounded-xl',
      img: 'h-9 sm:h-10 w-auto',
      sub: 'text-[9px] sm:text-[10px]'
    },
    lg: {
      box: 'px-5 py-2.5 rounded-2xl',
      img: 'h-11 sm:h-12 w-auto',
      sub: 'text-[10px]'
    }
  }[size] || {
    box: 'px-4 py-2 rounded-xl',
    img: 'h-9 sm:h-10 w-auto',
    sub: 'text-[9px] sm:text-[10px]'
  };

  if (variant === 'script') {
    return (
      <div className={`inline-flex flex-col ${className}`}>
        <img
          src="/images/millstone-cliche-amber.png"
          alt="Millstone"
          className={`${sizeStyles.img} object-contain drop-shadow-[0_2px_8px_rgba(255,185,90,0.2)] select-none`}
        />
        {showSubtitle && (
          <span className={`${sizeStyles.sub} uppercase tracking-[0.22em] text-[#a3907c] mt-1`}>
            Leather Workshop • СПб
          </span>
        )}
      </div>
    );
  }

  // Default: 'badge' — faithful compact vignette plaque with 1-to-1 black cliché logo
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className={`logo-vignette-bg ${sizeStyles.box} border border-[#ffb95a]/35 shadow-[0_4px_20px_rgba(240,168,67,0.18)] group-hover:shadow-[0_4px_26px_rgba(255,185,90,0.35)] transition-all duration-300 flex items-center justify-center overflow-hidden`}
      >
        <img
          src="/images/millstone-cliche-black.png"
          alt="Millstone"
          className={`${sizeStyles.img} object-contain select-none pointer-events-none`}
        />
      </div>
      {showSubtitle && (
        <span className={`hidden sm:block ${sizeStyles.sub} uppercase tracking-[0.22em] text-[#a6927d] leading-snug`}>
          Leather Workshop
          <span className="block text-[#f0a843]/85">Санкт-Петербург</span>
        </span>
      )}
    </div>
  );
}
