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
    <section id="about" className="py-12 sm:py-16 bg-[#130D07] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Compact Master Card */}
        <div className="bg-[#1D150D] border border-[#352516] rounded-3xl p-6 sm:p-8 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Photo (5 cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden bg-[#0E0A06] border border-[#352516] aspect-[4/3] flex items-center justify-center p-4 relative">
              <img
                src="/images/catalog/img1.jpg"
                alt="Ремешок из кожи аллигатора на часы Franck Muller"
                className="w-full h-full object-contain"
              />
              <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-[#0E0A06]/90 border border-[#FFB95A]/30 text-[#FFB95A] text-[11px] font-bold">
                Franck Muller • кожа аллигатора
              </span>
            </div>
          </div>

          {/* Laconic Bio (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#FFB95A] bg-[#FFB95A]/15 border border-[#FFB95A]/30 px-3 py-1 rounded-full">
              <Compass className="w-3.5 h-3.5" />
              <span>Норильск ➔ Санкт-Петербург</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F7EFE4] leading-tight">
              Виталий Жерновой — основатель Millstone
            </h2>

            <p className="text-sm text-[#C4B098] leading-relaxed">
              Шью штучные кожаные изделия без конвейера и прессованной кожи. Каждую вещь делаю лично от раскроя до финишной полировки — вы общаетесь напрямую со мной.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F7EFE4]">
                <CheckCircle2 className="w-4 h-4 text-[#FFB95A] shrink-0" />
                <span>Шов двумя иглами — не распустится</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F7EFE4]">
                <CheckCircle2 className="w-4 h-4 text-[#FFB95A] shrink-0" />
                <span>Посадка под ваш корпус часов</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F7EFE4]">
                <CheckCircle2 className="w-4 h-4 text-[#FFB95A] shrink-0" />
                <span>Латунная фурнитура и клише</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F7EFE4]">
                <CheckCircle2 className="w-4 h-4 text-[#FFB95A] shrink-0" />
                <span>Срок службы 10+ лет</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={MASTER_VK_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFB95A] hover:bg-[#F2A238] text-[#0E0A06] font-bold text-xs sm:text-sm transition-colors"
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
            <div key={step.num} className="bg-[#1D150D] border border-[#352516] rounded-2xl p-4">
              <span className="text-lg font-extrabold text-[#FFB95A] block mb-1">{step.num}</span>
              <div className="text-sm font-bold text-[#F7EFE4]">{step.title}</div>
              <div className="text-xs text-[#A6927A] mt-0.5">{step.desc}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
