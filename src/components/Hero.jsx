import React, { useState } from 'react';
import { ArrowRight, Sliders, ShieldCheck, Clock, Truck, Scissors } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { Link } from '../utils/router';

export default function Hero() {
  const [lampPos, setLampPos] = useState({ x: 50, y: 38 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setLampPos({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative hero-logo-banner pt-8 sm:pt-12 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Interactive warm workshop lamp glow tracking cursor */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500 hidden md:block"
        style={{
          background: `radial-gradient(420px circle at ${lampPos.x}% ${lampPos.y}%, rgba(255, 185, 90, 0.11), transparent 70%)`
        }}
      />

      {/* Subtle slowly rotating Millstone (жернов) geometric watermark */}
      <div className="pointer-events-none absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] opacity-[0.06]">
        <svg viewBox="0 0 200 200" className="w-full h-full animate-slow-spin text-[#FFB95A]">
          <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="6 6" />
          <circle cx="100" cy="100" r="72" fill="none" stroke="currentColor" strokeWidth="0.6" />
          <circle cx="100" cy="100" r="24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 4" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x1 = 100 + Math.cos(angle) * 28;
            const y1 = 100 + Math.sin(angle) * 28;
            const x2 = 100 + Math.cos(angle) * 70;
            const y2 = 100 + Math.sin(angle) * 70;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="0.6" />;
          })}
        </svg>
      </div>

      {/* Animated Golden Saddle-Stitch SVG Threads (Left & Right decorative flow) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-0 w-full h-[380px] opacity-35"
      >
        <defs>
          <linearGradient id="stitchGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFB95A" stopOpacity="0" />
            <stop offset="20%" stopColor="#FFB95A" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#F2A238" stopOpacity="0.18" />
            <stop offset="80%" stopColor="#FFB95A" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FFB95A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M -40 85 Q 340 18 720 110 T 1480 65"
          fill="none"
          stroke="url(#stitchGrad)"
          strokeWidth="1.5"
          strokeDasharray="10 8"
          className="animate-stitch-flow"
        />
        <path
          d="M -40 315 Q 380 375 720 290 T 1480 335"
          fill="none"
          stroke="url(#stitchGrad)"
          strokeWidth="1.2"
          strokeDasharray="8 10"
          className="animate-stitch-flow"
          style={{ animationDuration: '16s', animationDirection: 'reverse' }}
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Seamless Hero Content (no border, no box) */}
        <div className="py-6 sm:py-10 text-center">
          <div className="flex flex-col items-center max-w-2xl mx-auto">
            
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFB95A]/10 border border-[#FFB95A]/25 text-[#FFB95A] text-[11px] font-semibold uppercase tracking-wider mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFB95A] animate-pulse" />
              <span>Санкт-Петербург • Пошив на заказ</span>
            </span>

            {/* Seamless 1-to-1 Cliché Logo */}
            <h1 className="flex flex-col items-center">
              <BrandLogo variant="hero" />
              <span className="text-base sm:text-xl font-semibold text-[#EFE3D4] mt-5">
                Широкий ассортимент авторских изделий из натуральной кожи — ручная работа по вашим меркам
              </span>
            </h1>

            {/* Compact CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
              <Link
                to="/catalog"
                className="px-7 py-3.5 rounded-xl bg-[#FFB95A] hover:bg-[#F2A238] text-[#0E0A06] font-bold text-sm transition-all shadow-md hover:shadow-lg hover:shadow-[#FFB95A]/20 hover:-translate-y-0.5 flex items-center gap-2"
              >
                <span>Смотреть каталог</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/calculator"
                className="px-6 py-3.5 rounded-xl bg-[#241A10]/90 hover:bg-[#2F2215] text-[#F7EFE4] border border-[#3E2C1A] font-semibold text-sm transition-all hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Sliders className="w-4 h-4 text-[#FFB95A]" />
                <span>Собрать свой заказ</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Ultra-concise 4-item benefit strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          <div className="bg-[#1D150D]/90 border border-[#352516] hover:border-[#FFB95A]/50 transition-colors rounded-2xl px-4 py-3 flex items-center gap-3">
            <Scissors className="w-5 h-5 text-[#FFB95A] shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-bold text-[#F7EFE4]">Ручной и машинный шов</div>
              <div className="text-[11px] text-[#A6927A]">Седельный и машинный пошив</div>
            </div>
          </div>

          <div className="bg-[#1D150D]/90 border border-[#352516] hover:border-[#FFB95A]/50 transition-colors rounded-2xl px-4 py-3 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#FFB95A] shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-bold text-[#F7EFE4]">Цельная кожа 4 мм</div>
              <div className="text-[11px] text-[#A6927A]">Чепрак, Alran, аллигатор</div>
            </div>
          </div>

          <div className="bg-[#1D150D]/90 border border-[#352516] hover:border-[#FFB95A]/50 transition-colors rounded-2xl px-4 py-3 flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#FFB95A] shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-bold text-[#F7EFE4]">Срок от 3 дней</div>
              <div className="text-[11px] text-[#A6927A]">Фотоотчёт перед отправкой</div>
            </div>
          </div>

          <div className="bg-[#1D150D]/90 border border-[#352516] hover:border-[#FFB95A]/50 transition-colors rounded-2xl px-4 py-3 flex items-center gap-3">
            <Truck className="w-5 h-5 text-[#FFB95A] shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-bold text-[#F7EFE4]">Доставка по РФ</div>
              <div className="text-[11px] text-[#A6927A]">СДЭК и Почта из СПб</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
