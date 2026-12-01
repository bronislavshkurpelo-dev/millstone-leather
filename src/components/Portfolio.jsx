import React, { useState } from 'react';
import { Heart, Star, ShoppingBag, MessageCircle } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { useProducts } from '../hooks/useProducts';
import { getReviewSummary, formatReviewsWord } from '../services/reviewsStore';
import ProductModal from './ProductModal';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [favorites, setFavorites] = useState({});
  const [reviewsVersion, setReviewsVersion] = useState(0);
  const { products } = useProducts();

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter((item) => item.category === activeCategory);

  const toggleFavorite = (e, id) => {
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="catalog" className="py-10 sm:py-14 bg-[#130D07] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact Marketplace Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F7EFE4]">
              Каталог изделий
            </h2>
            <p className="text-xs sm:text-sm text-[#A8947C] mt-1">
              Отшиваем под ваши мерки • {filteredProducts.length} моделей
            </p>
          </div>

          {/* Horizontal Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#FFB95A] text-[#0E0A06] font-bold shadow-sm'
                    : 'bg-[#1F160E] text-[#D6C4AF] hover:bg-[#2B1F14] border border-[#382717]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Ozon-style Marketplace Product Grid (2 cols mobile, 3 tablet, 4 desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5" data-rev={reviewsVersion}>
          {filteredProducts.map((product) => {
            const isFav = Boolean(favorites[product.id]);
            const { count, avg } = getReviewSummary(product.id);
            return (
              <article
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="group bg-[#1E160E] rounded-2xl p-2.5 sm:p-3 border border-[#362617] hover:border-[#FFB95A] hover:shadow-xl hover:shadow-black/40 transition-all duration-200 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Ozon-style Tall Product Photo Container */}
                  <div className="relative aspect-[3/4] rounded-xl bg-[#0F0A06] overflow-hidden flex items-center justify-center p-2.5 sm:p-3 mb-2.5 border border-[#2B1E12]">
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
                      aria-label={isFav ? 'Удалить из избранного' : 'В избранное'}
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-[#1B130B]/85 hover:bg-[#1B130B] border border-white/10 shadow-sm flex items-center justify-center transition-transform active:scale-90"
                    >
                      <Heart
                        className={`w-4 h-4 transition-colors ${
                          isFav
                            ? 'fill-[#EF4444] text-[#EF4444]'
                            : 'text-[#C4B098] hover:text-[#FFB95A]'
                        }`}
                      />
                    </button>

                    {/* Bottom-left Compact Tag Pill (Ozon classic) */}
                    {product.tag && (
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 text-[10px] font-bold bg-[#0E0A06]/90 text-[#FFB95A] border border-[#FFB95A]/30 rounded-md backdrop-blur-sm">
                        {product.tag}
                      </span>
                    )}
                  </div>

                  {/* 1. Price Row FIRST (exact Ozon hierarchy) */}
                  <div className="flex items-baseline flex-wrap gap-1.5 mb-1 px-0.5">
                    <span className="text-base sm:text-lg font-extrabold text-[#FFB95A] tracking-tight">
                      {product.price}
                    </span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#FFB95A]/15 text-[#F7C97E]">
                      под заказ
                    </span>
                  </div>

                  {/* 2. Brand + 2-line Title */}
                  <h3 className="text-xs sm:text-[13px] font-medium text-[#EFE3D4] group-hover:text-[#FFB95A] transition-colors line-clamp-2 leading-snug min-h-[2.3rem] px-0.5 mb-1.5">
                    <span className="font-bold text-white">Millstone</span> / {product.title}
                  </h3>

                  {/* 3. Rating & Reviews Count Micro-row (exact Ozon style) */}
                  <div className="flex items-center gap-1.5 text-[11px] text-[#A8947C] px-0.5 mb-3">
                    <Star className="w-3.5 h-3.5 fill-[#FFB95A] text-[#FFB95A] shrink-0" />
                    <span className="font-bold text-[#F7EFE4]">{avg}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 text-[#C4B098] truncate">
                      <MessageCircle className="w-3 h-3 shrink-0" />
                      {formatReviewsWord(count)}
                    </span>
                  </div>
                </div>

                {/* 4. Full-width Marketplace CTA Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProduct(product);
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#FFB95A] hover:bg-[#F2A238] active:scale-[0.98] text-[#0E0A06] font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Заказать</span>
                </button>
              </article>
            );
          })}
        </div>

      </div>

      {/* Product Details & Reviews Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onReviewAdded={() => setReviewsVersion((v) => v + 1)}
        />
      )}
    </section>
  );
}
