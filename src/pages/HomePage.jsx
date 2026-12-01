import React, { useRef, useState, useEffect } from 'react';
import { ArrowRight, Sliders, ChevronLeft, ChevronRight, MessageCircle, Ruler, Palette, Camera } from 'lucide-react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import StitchDivider from '../components/StitchDivider';
import { useProducts } from '../hooks/useProducts';
import { Link } from '../utils/router';

const MASTER_ADVANTAGES = [
  {
    icon: MessageCircle,
    title: 'Напрямую без посредников',
    desc: 'Общаетесь лично с мастером — без наценок магазинов и переплат.'
  },
  {
    icon: Ruler,
    title: 'Точно по вашим меркам',
    desc: 'Подгонка под корпус часов, обхват талии и нужный формат карманов.'
  },
  {
    icon: Palette,
    title: 'Свой дизайн и кожа',
    desc: 'Выбираете кожу по видео, цвет нити, фурнитуру и именное тиснение.'
  },
  {
    icon: Camera,
    title: 'Фотоотчёт до отправки',
    desc: 'Присылаю фото и видео готового изделия перед отправкой СДЭКом.'
  }
];

const CRAFT_TAGS = [
  'Ручной и машинный шов',
  'Цельный чепрак 4 мм',
  'Французская кожа Alran',
  'Именное тиснение фольгой',
  'Латунная фурнитура',
  'Мокрая формовка',
  'Доставка по всей РФ'
];

export default function HomePage() {
  const { products } = useProducts();
  const featured = products.slice(0, 12);
  const showcaseRail = products.slice(0, 10);

  const popularRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const updateScrollButtons = () => {
    const el = popularRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener('resize', updateScrollButtons);
    return () => window.removeEventListener('resize', updateScrollButtons);
  }, [products.length]);

  const scrollPopular = (direction) => {
    const el = popularRef.current;
    if (!el) return;
    const step = Math.max(260, el.clientWidth * 0.78);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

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

      {/* Concise Advantages of Ordering Directly from the Master */}
      <section className="pt-10 pb-4 sm:pt-12 sm:pb-6 bg-[#130D07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#F7EFE4]">
              Почему заказывают у мастера
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {MASTER_ADVANTAGES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#1D150D] border border-[#352516] hover:border-[#FFB95A]/45 transition-colors rounded-2xl p-4 sm:p-5 flex flex-col gap-2.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#FFB95A]/12 border border-[#FFB95A]/25 flex items-center justify-center text-[#FFB95A]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-[#F7EFE4]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#A8947C] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StitchDivider className="my-2" />
      </div>

      {/* Featured Catalog Scrollable Shelf (Ozon-style horizontal carousel) */}
      <section className="py-8 sm:py-12 bg-[#130D07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#F7EFE4]">
                Популярные работы
              </h2>
              <p className="text-xs sm:text-sm text-[#A8947C] mt-0.5">
                Листайте подборку или откройте весь каталог
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Prev / Next Scroll Buttons */}
              <button
                type="button"
                onClick={() => scrollPopular(-1)}
                disabled={!canLeft}
                aria-label="Листать влево"
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
                  canLeft
                    ? 'bg-[#1F160E] hover:bg-[#FFB95A] text-[#FFB95A] hover:text-[#0E0A06] border-[#382717] cursor-pointer'
                    : 'bg-[#171009] text-[#574636] border-[#291C10] cursor-not-allowed'
                }`}
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollPopular(1)}
                disabled={!canRight}
                aria-label="Листать вправо"
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${
                  canRight
                    ? 'bg-[#1F160E] hover:bg-[#FFB95A] text-[#FFB95A] hover:text-[#0E0A06] border-[#382717] cursor-pointer'
                    : 'bg-[#171009] text-[#574636] border-[#291C10] cursor-not-allowed'
                }`}
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <Link
                to="/catalog"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1F160E] hover:bg-[#2B1F14] border border-[#382717] text-xs font-bold text-[#FFB95A] transition-colors ml-1"
              >
                <span>Весь каталог ({products.length})</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div
            ref={popularRef}
            onScroll={updateScrollButtons}
            className="flex gap-3 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth overscroll-x-contain touch-pan-x no-scrollbar pb-2"
          >
            {featured.map((product) => (
              <div
                key={product.id}
                className="w-[47%] sm:w-[42%] md:w-[31%] lg:w-[23.5%] shrink-0 snap-start flex flex-col"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          <div className="mt-5 text-center sm:hidden">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StitchDivider className="my-2" showCenterDiamond={false} />
      </div>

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
