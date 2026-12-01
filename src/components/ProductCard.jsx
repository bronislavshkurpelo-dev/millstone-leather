import React, { useState } from 'react';
import { Heart, Star, ShoppingBag, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useRouter } from '../utils/router';
import { getReviewSummary, formatReviewsWord } from '../services/reviewsStore';

export default function ProductCard({ product }) {
  const { navigate } = useRouter();
  const [isFav, setIsFav] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  const gallery = Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : [product.image];
  const hasCarousel = gallery.length > 1;
  const currentImg = gallery[activeSlide] || product.image;

  const { count, avg } = getReviewSummary(product.id);

  const openProduct = () => navigate(`/product/${product.id}`);

  const toggleFavorite = (e) => {
    e.stopPropagation();
    setIsFav((prev) => !prev);
  };

  const prevSlide = (e) => {
    e.stopPropagation();
    setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setActiveSlide((prev) => (prev + 1) % gallery.length);
  };

  // Ozon-style horizontal hover scrubbing across image
  const handleMouseMove = (e) => {
    if (!hasCarousel) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = Math.max(0, Math.min(0.999, (e.clientX - rect.left) / rect.width));
    const idx = Math.floor(relX * gallery.length);
    if (idx !== activeSlide) setActiveSlide(idx);
  };

  return (
    <article
      onClick={openProduct}
      onMouseLeave={() => hasCarousel && setActiveSlide(0)}
      className="group h-full bg-[#1E160E] rounded-2xl p-2.5 sm:p-3 border border-[#362617] hover:border-[#FFB95A] hover:shadow-xl hover:shadow-black/40 transition-all duration-200 cursor-pointer flex flex-col justify-between"
    >
      <div>
        {/* Ozon-style Tall Product Photo Container with Image Carousel */}
        <div
          onMouseMove={handleMouseMove}
          className="relative aspect-[3/4] rounded-xl bg-[#0F0A06] overflow-hidden flex items-center justify-center p-2.5 sm:p-3 mb-2.5 border border-[#2B1E12]"
        >
          <img
            src={currentImg}
            alt={product.title}
            className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-300"
            loading="lazy"
          />

          {/* Top-right Favorite Heart */}
          <button
            type="button"
            onClick={toggleFavorite}
            aria-label={isFav ? 'Удалить из избранного' : 'В избранное'}
            className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-[#1B130B]/85 hover:bg-[#1B130B] border border-white/10 shadow-sm flex items-center justify-center transition-transform active:scale-90"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isFav
                  ? 'fill-[#EF4444] text-[#EF4444]'
                  : 'text-[#C4B098] hover:text-[#FFB95A]'
              }`}
            />
          </button>

          {/* Carousel Prev/Next Arrows (visible on hover when >1 photo) */}
          {hasCarousel && (
            <>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Предыдущее фото"
                className="absolute left-1.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-[#0E0A06]/75 hover:bg-[#0E0A06] text-[#F7EFE4] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center border border-white/10"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Следующее фото"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-[#0E0A06]/75 hover:bg-[#0E0A06] text-[#F7EFE4] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center border border-white/10"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Bottom-left Compact Tag Pill */}
          {product.tag && (
            <span
              className={`absolute left-2 z-10 px-2 py-0.5 text-[10px] font-bold bg-[#0E0A06]/90 text-[#FFB95A] border border-[#FFB95A]/30 rounded-md backdrop-blur-sm ${
                hasCarousel ? 'bottom-6' : 'bottom-2'
              }`}
            >
              {product.tag}
            </span>
          )}

          {/* Ozon-style Bottom Carousel Dots */}
          {hasCarousel && (
            <div className="absolute bottom-2 inset-x-0 z-10 flex items-center justify-center gap-1.5">
              {gallery.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveSlide(idx);
                  }}
                  aria-label={`Фото ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeSlide
                      ? 'w-4 bg-[#FFB95A]'
                      : 'w-1.5 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* 1. Price Row FIRST */}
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

        {/* 3. Rating & Reviews Count Micro-row */}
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
          openProduct();
        }}
        className="w-full py-2.5 px-3 rounded-xl bg-[#FFB95A] hover:bg-[#F2A238] active:scale-[0.98] text-[#0E0A06] font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 shadow-sm"
      >
        <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        <span>Подробнее</span>
      </button>
    </article>
  );
}
