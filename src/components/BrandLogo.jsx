import React from 'react';

/**
 * Seamless 1-to-1 Millstone Brand Logo extracted directly from the master's cliché.
 * Renders directly in warm honey-amber (#ffb95a) on transparent background so it blends
 * naturally into the dark espresso surfaces without heavy boxes or glaring badges.
 */
export default function BrandLogo({ variant = 'default', size = 'md', showSubtitle = false, className = '' }) {
  if (variant === 'hero') {
    return (
      <img
        src="/images/millstone-cliche-amber.png"
        alt="Millstone"
        className={`w-[200px] sm:w-[260px] md:w-[300px] h-auto object-contain select-none pointer-events-none opacity-95 drop-shadow-[0_4px_24px_rgba(255,185,90,0.14)] ${className}`}
      />
    );
  }

  const sizeStyles = {
    sm: {
      img: 'h-7 sm:h-8 w-auto',
      sub: 'text-[10px]'
    },
    md: {
      img: 'h-8 sm:h-9 w-auto',
      sub: 'text-[10px]'
    },
    lg: {
      img: 'h-10 sm:h-11 w-auto',
      sub: 'text-[11px]'
    }
  }[size] || {
    img: 'h-8 sm:h-9 w-auto',
    sub: 'text-[10px]'
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/images/millstone-cliche-amber.png"
        alt="Millstone"
        className={`${sizeStyles.img} object-contain select-none pointer-events-none opacity-95 group-hover:opacity-100 transition-opacity`}
      />
      {showSubtitle && (
        <span className="hidden sm:block pl-3 border-l border-[#3A2918] text-[10px] font-medium uppercase tracking-[0.14em] leading-tight text-[#A6927A]">
          Кожа ручной работы
          <span className="block font-semibold text-[#E8D8C3]">
            Санкт-Петербург
          </span>
        </span>
      )}
    </div>
  );
}
