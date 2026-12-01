import React from 'react';
import { ArrowRight, Sliders } from 'lucide-react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import { Link } from '../utils/router';

export default function HomePage() {
  const { products } = useProducts();
  const featured = products.slice(0, 4);

  return (
    <div>
      <Hero />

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

      {/* Compact Calculator Callout Strip */}
      <section className="pb-14 pt-2 bg-[#130D07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1D150D] border border-[#352516] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5">
            <div>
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
              className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-[#FFB95A] hover:bg-[#F2A238] text-[#0E0A06] font-bold text-sm transition-colors flex items-center justify-center gap-2 shrink-0"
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
