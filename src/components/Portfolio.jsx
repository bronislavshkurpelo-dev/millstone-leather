import React, { useState } from 'react';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { useProducts } from '../hooks/useProducts';
import ProductModal from './ProductModal';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [favorites, setFavorites] = useState({});
  const { products } = useProducts();

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter((item) => item.category === activeCategory);

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="catalog" className="py-10 sm:py-14 bg-[#FFFBF4] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact Marketplace Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#140E08]">
              Каталог изделий
            </h2>
            <p className="text-xs sm:text-sm text-[#7A6856] mt-1">
              Отшиваем под ваши мерки • {filteredProducts.length} моделей
            </p>
          </div>

          {/* Horizontal Category Pills (Marketplace style) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#0E0A06] text-[#FFB95A] shadow-sm'
                    : 'bg-white text-[#4A3B2D] hover:bg-[#F7ECDC] border border-[#EBE0CE]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Ozon-style Marketplace Product Grid (2 cols mobile, 3 tablet, 4 desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          {filteredProducts.map((product) => {
            const isFav = Boolean(favorites[product.id]);
            return (
              <article
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="group bg-white rounded-2xl p-2.5 sm:p-3 border border-[#EFE3D0] hover:border-[#FFB95A] hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Ozon-style Tall Product Photo Container */}
                  <div className="relative aspect-[3/4] rounded-xl bg-[#F7F1E7] overflow-hidden flex items-center justify-center p-2.5 sm:p-3 mb-2.5">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />

                    {/* Top-right Favorite Heart (Ozon classic) */}
                    <button
                      type="button"
                      onClick={(e) => toggleFavorite(e, product.id)}
                      aria-label="В избранное"
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow-sm flex items-center justify-center transition-transform active:scale-90"
                    >
                      <Heart
                        className={`w-4 h-4 transition-colors ${
                          isFav
                            ? 'fill-[#E04F3E] text-[#E04F3E]'
                            : 'text-[#8C7966] hover:text-[#140E08]'
                        }`}
                      />
                    </button>

                    {/* Bottom-left Compact Tag Pill (Ozon classic) */}
                    {product.tag && (
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 text-[10px] font-bold bg-[#0E0A06]/85 text-[#FFB95A] rounded-md backdrop-blur-sm">
                        {product.tag}
                      </span>
                    )}
                  </div>

                  {/* 1. Price Row FIRST (exact Ozon hierarchy) */}
                  <div className="flex items-baseline flex-wrap gap-1.5 mb-1 px-0.5">
                    <span className="text-base sm:text-lg font-extrabold text-[#140E08] tracking-tight">
                      {product.price}
                    </span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#FFF1D6] text-[#9A5B0A]">
                      под заказ
                    </span>
                  </div>

                  {/* 2. Brand + 2-line Title (clean & scannable, no long text) */}
                  <h3 className="text-xs sm:text-[13px] font-medium text-[#2A2018] group-hover:text-[#B86E10] transition-colors line-clamp-2 leading-snug min-h-[2.3rem] px-0.5 mb-1.5">
                    <span className="font-bold text-[#140E08]">Millstone</span> / {product.title}
                  </h3>

                  {/* 3. Rating & Lead Time Micro-row (exact Ozon style) */}
                  <div className="flex items-center gap-1.5 text-[11px] text-[#7D6B59] px-0.5 mb-3">
                    <Star className="w-3.5 h-3.5 fill-[#F5A623] text-[#F5A623] shrink-0" />
                    <span className="font-bold text-[#140E08]">5.0</span>
                    <span>•</span>
                    <span className="truncate">{product.leadTime}</span>
                  </div>
                </div>

                {/* 4. Full-width Marketplace CTA Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProduct(product);
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#FFB95A] hover:bg-[#F2A238] active:scale-[0.98] text-[#0E0A06] font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Заказать</span>
                </button>
              </article>
            );
          })}
        </div>

      </div>

      {/* Product Details Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}
