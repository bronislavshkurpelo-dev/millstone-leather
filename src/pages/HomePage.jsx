import React from 'react';
import { ArrowRight, Sliders } from 'lucide-react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import { Link } from '../utils/router';

const CRAFT_TAGS = [
  'Ручной седельный шов',
  'Цельный чепрак 4 мм',
  'Французская кожа Alran',
  'Кожа аллигатора',
  'Именное тиснение фольгой',
  'Латунная фурнитура',
  'Мокрая формовка',
  'Доставка по всей РФ'
];

export default function HomePage() {
  const { products } = useProducts();
  const featured = products.slice(0, 4);
  const showcaseRail = products.slice(0, 10);

  return (
    <div>
      <Hero />

      {/* Dynamic Leathercraft Running Ribbon (Pauses on Hover) */}
      <div className="marquee-wrap relative border-y border-[#2E2012] bg-[#171009] py-3 overflow-hidden select-none">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#130D07] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#130D07] to-transparent z-10" />

        <div className="animate-marquee items-center gap-8 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#C9B399]">
          {[...CRAFT_TAGS, ...CRAFT_TAGS].map((tag, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 shrink-0">
              <span>{tag}</span>
              <span className="text-[#FFB95A] text-[10px]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Featured Catalog Preview (Top 4 Ozon-style cards) */}
      <section className="py-10 sm:py-14 bg-[#130D07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#F7EFE4]">
                Популярные работы
              </h2>
              <p className="text-xs sm:text-sm text-[#A8947C] mt-0.5">
                Реальные изделия мастерской — отшиваем под ваши мерки
              </p>
            </div>

            <Link
              to="/catalog"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1F160E] hover:bg-[#2B1F14] border border-[#382717] text-xs font-bold text-[#FFB95A] transition-colors shrink-0"
            >
              <span>Весь каталог ({products.length})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-6 text-center sm:hidden">
            <Link
              to="/catalog"
              className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#1F160E] border border-[#382717] text-sm font-bold text-[#FFB95A]"
            >
              <span>Смотреть весь каталог ({products.length})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* Live Flowing Workshop Showcase Filmstrip (Interactive, clickable, pauses on hover) */}
      <section className="py-6 sm:py-8 bg-[#130D07] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FFB95A]">
            Живая витрина мастерской
          </span>
          <Link to="/catalog" className="text-xs font-semibold text-[#A8947C] hover:text-[#FFB95A] transition-colors">
            Все {products.length} работ →
          </Link>
        </div>

        <div className="marquee-wrap relative overflow-hidden py-2">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-28 bg-gradient-to-r from-[#130D07] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-28 bg-gradient-to-l from-[#130D07] to-transparent z-10" />

          <div className="animate-marquee-slow gap-4 px-2">
            {[...showcaseRail, ...showcaseRail].map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                to={`/product/${item.id}`}
                className="group w-36 sm:w-44 shrink-0 bg-[#1D150D] border border-[#352516] hover:border-[#FFB95A] rounded-2xl p-2 transition-all hover:-translate-y-1 shadow-md"
              >
                <div className="aspect-[3/4] rounded-xl bg-[#0E0A06] overflow-hidden flex items-center justify-center p-2 mb-2">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="text-[11px] font-bold text-[#FFB95A] px-0.5">{item.price}</div>
                <div className="text-[11px] text-[#D6C4AF] line-clamp-1 px-0.5">{item.title}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Calculator Callout Strip */}
      <section className="pb-14 pt-6 bg-[#130D07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-[#1D150D] border border-[#352516] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5">
            {/* Subtle animated warm ember glow */}
            <div className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#FFB95A]/10 blur-3xl animate-ember" />

            <div className="relative z-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FFB95A] block mb-1">
                Индивидуальный пошив
              </span>
              <h3 className="text-lg sm:text-2xl font-extrabold text-[#F7EFE4]">
                Соберите изделие в конструкторе заказа
              </h3>
              <p className="text-xs sm:text-sm text-[#A8947C] mt-1">
                Выберите модель, тип кожи, цвет нити и тиснение — расчёт сразу откроется в VK.
              </p>
            </div>

            <Link
              to="/calculator"
              className="relative z-10 w-full md:w-auto px-6 py-3.5 rounded-xl bg-[#FFB95A] hover:bg-[#F2A238] text-[#0E0A06] font-bold text-sm transition-colors flex items-center justify-center gap-2 shrink-0"
            >
              <Sliders className="w-4 h-4" />
              <span>Открыть калькулятор</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
