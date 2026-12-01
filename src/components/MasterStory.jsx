import React from 'react';
import { Compass, CheckCircle2, ExternalLink } from 'lucide-react';
import { MASTER_VK_LINK } from '../data/products';

const STEPS = [
  { num: '01', title: 'Заявка в VK', desc: 'Обсуждаем модель и мерки' },
  { num: '02', title: 'Подбор кожи', desc: 'Видео отрезов и нити' },
  { num: '03', title: 'Пошив 3–7 дн.', desc: '100% ручной седельный шов' },
  { num: '04', title: 'Фото и СДЭК', desc: 'Фотоотчёт и отправка по РФ' },
];

export default function MasterStory() {
  return (
    <section id="about" className="py-12 sm:py-16 bg-[#FFFBF4] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Compact Master Card */}
        <div className="bg-white border border-[#EFE2CE] rounded-3xl p-6 sm:p-8 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Photo (5 cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden bg-[#F7F1E7] border border-[#EFE2CE] aspect-[4/3] flex items-center justify-center p-4 relative">
              <img
                src="/images/catalog/img1.jpg"
                alt="Ремешок из кожи аллигатора на часы Franck Muller"
                className="w-full h-full object-contain"
              />
              <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-[#0E0A06]/85 text-[#FFB95A] text-[11px] font-bold">
                Franck Muller • кожа аллигатора
              </span>
            </div>
          </div>

          {/* Laconic Bio (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#B86E10] bg-[#FFF2DC] px-3 py-1 rounded-full">
              <Compass className="w-3.5 h-3.5" />
              <span>Норильск ➔ Санкт-Петербург</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#140E08] leading-tight">
              Виталий Жерновой — основатель Millstone
            </h2>

            <p className="text-sm text-[#4D3F32] leading-relaxed">
              Шью штучные кожаные изделия без конвейера и прессованной кожи. Каждую вещь делаю лично от раскроя до финишной полировки — вы общаетесь напрямую со мной.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#140E08]">
                <CheckCircle2 className="w-4 h-4 text-[#D98A1E] shrink-0" />
                <span>Шов двумя иглами — не распустится</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#140E08]">
                <CheckCircle2 className="w-4 h-4 text-[#D98A1E] shrink-0" />
                <span>Посадка под ваш корпус часов</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#140E08]">
                <CheckCircle2 className="w-4 h-4 text-[#D98A1E] shrink-0" />
                <span>Латунная фурнитура и клише</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#140E08]">
                <CheckCircle2 className="w-4 h-4 text-[#D98A1E] shrink-0" />
                <span>Срок службы 10+ лет</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={MASTER_VK_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0E0A06] hover:bg-[#241A10] text-[#FFB95A] font-bold text-xs sm:text-sm transition-colors"
              >
                <span>Профиль Виталия в VK</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Ultra-clean 4-step order bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {STEPS.map((step) => (
            <div key={step.num} className="bg-white border border-[#EFE2CE] rounded-2xl p-4">
              <span className="text-lg font-extrabold text-[#D98A1E] block mb-1">{step.num}</span>
              <div className="text-sm font-bold text-[#140E08]">{step.title}</div>
              <div className="text-xs text-[#7A6856] mt-0.5">{step.desc}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
