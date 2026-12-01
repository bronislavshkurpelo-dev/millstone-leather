import React from 'react';

/**
 * 1-to-1 Millstone Brand Logo extracted directly from the master's cliché reference.
 */
export default function BrandLogo({ variant = 'badge', size = 'md', showSubtitle = false, lightMode = false, className = '' }) {
  if (variant === 'hero') {
    return (
      <img
        src="/images/millstone-cliche-black.png"
        alt="Millstone"
        className={`w-[240px] sm:w-[320px] md:w-[380px] h-auto object-contain select-none pointer-events-none ${className}`}
      />
    );
  }

  const sizeStyles = {
    sm: {
      box: 'px-3 py-1.5 rounded-xl',
      img: 'h-6 sm:h-7 w-auto',
      sub: 'text-[10px]'
    },
    md: {
      box: 'px-4 py-2 rounded-xl',
      img: 'h-8 sm:h-9 w-auto',
      sub: 'text-[10px]'
    }
  }[size] || {
    box: 'px-4 py-2 rounded-xl',
    img: 'h-8 sm:h-9 w-auto',
    sub: 'text-[10px]'
  };

  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <div
        className={`logo-vignette-bg ${sizeStyles.box} shadow-sm flex items-center justify-center overflow-hidden`}
      >
        <img
          src="/images/millstone-cliche-black.png"
          alt="Millstone"
          className={`${sizeStyles.img} object-contain select-none pointer-events-none`}
        />
      </div>
      {showSubtitle && (
        <span
          className={`hidden sm:block ${sizeStyles.sub} font-semibold uppercase tracking-[0.14em] leading-tight ${
            lightMode ? 'text-[#5C4936]' : 'text-[#b5a392]'
          }`}
        >
          Кожа ручной работы
          <span className={`block font-bold ${lightMode ? 'text-[#140E08]' : 'text-[#FFB95A]'}`}>
            Санкт-Петербург
          </span>
        </span>
      )}
    </div>
  );
}
