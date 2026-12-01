import React from 'react';
import { ArrowDown, Sliders, ShieldCheck, Clock, Truck, Scissors } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Hero() {
  return (
    <section className="pt-4 sm:pt-6 pb-8 px-4 sm:px-6 lg:px-8 bg-[#130D07]">
      <div className="max-w-7xl mx-auto">
        
        {/* Compact Reference-Styled Honey-Amber Vignette Banner */}
        <div className="hero-logo-banner rounded-3xl px-6 py-10 sm:py-14 text-center shadow-2xl border border-[#FFB95A]/25 overflow-hidden relative">
          <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto">
            
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#0E0A06]/85 text-[#FFB95A] text-[11px] font-bold uppercase tracking-wider mb-5">
              Санкт-Петербург • Пошив на заказ
            </span>

            {/* Exact 1-to-1 Cliché Logo */}
            <h1 className="flex flex-col items-center">
              <BrandLogo variant="hero" />
              <span className="text-base sm:text-xl font-bold text-[#0E0A06] mt-4">
                Ремешки для часов, ремни, сумки и кошельки ручной работы
              </span>
            </h1>

            {/* Compact CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
              <a
                href="#catalog"
                className="px-7 py-3.5 rounded-xl bg-[#0E0A06] hover:bg-[#241A10] text-[#FFB95A] font-bold text-sm transition-all shadow-lg flex items-center gap-2"
              >
                <span>Смотреть каталог</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href="#customizer"
                className="px-6 py-3.5 rounded-xl bg-[#FFF6E6]/90 hover:bg-white text-[#0E0A06] font-bold text-sm transition-all shadow-sm flex items-center gap-2"
              >
                <Sliders className="w-4 h-4" />
                <span>Собрать свой заказ</span>
              </a>
            </div>
          </div>
        </div>

        {/* Ultra-concise 4-item benefit strip in dark amber-espresso tones */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          <div className="bg-[#1D150D] border border-[#352516] rounded-2xl px-4 py-3 flex items-center gap-3">
            <Scissors className="w-5 h-5 text-[#FFB95A] shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-bold text-[#F7EFE4]">100% ручной шов</div>
              <div className="text-[11px] text-[#A6927A]">Седельный, двумя иглами</div>
            </div>
          </div>

          <div className="bg-[#1D150D] border border-[#352516] rounded-2xl px-4 py-3 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-[#FFB95A] shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-bold text-[#F7EFE4]">Цельная кожа 4 мм</div>
              <div className="text-[11px] text-[#A6927A]">Чепрак, Alran, аллигатор</div>
            </div>
          </div>

          <div className="bg-[#1D150D] border border-[#352516] rounded-2xl px-4 py-3 flex items-center gap-3">
            <Clock className="w-5 h-5 text-[#FFB95A] shrink-0" />
            <div>
              <div className="text-xs sm:text-sm font-bold text-[#F7EFE4]">Срок от 3 дней</div>
              <div className="text-[11px] text-[#A6927A]">Фотоотчёт перед отправкой</div>
            </div>
          </div>

          <div className="bg-[#1D150D] border border-[#352516] rounded-2xl px-4 py-3 flex items-center gap-3">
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
