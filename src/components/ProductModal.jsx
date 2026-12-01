import React, { useState, useEffect } from 'react';
import { X, Check, Clock, ExternalLink, MessageSquare, Star, Send } from 'lucide-react';
import { MASTER_VK_LINK } from '../data/products';
import { getReviewsForProduct, addReviewForProduct, formatReviewsWord } from '../services/reviewsStore';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export default function ProductModal({ product, onClose, onReviewAdded }) {
  useBodyScrollLock(Boolean(product));
  const [reviews, setReviews] = useState([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [author, setAuthor] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');

  useEffect(() => {
    if (product) {
      setReviews(getReviewsForProduct(product.id));
      setShowReviewForm(false);
    }
  }, [product]);

  if (!product) return null;

  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + (r.rating || 5), 0) / reviews.length).toFixed(1)
    : '5.0';

  const vkMessage = encodeURIComponent(
    `Здравствуйте, Виталий! Интересует изделие из каталога Millstone:\n• ${product.title} (${product.price})\nХочу уточнить детали и сроки пошива.`
  );

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const updated = addReviewForProduct(product.id, { author, city, rating, text });
    setReviews(updated);
    setAuthor('');
    setCity('');
    setRating(5);
    setText('');
    setShowReviewForm(false);
    if (onReviewAdded) onReviewAdded();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div
        role="dialog"
        aria-modal="true"
        className="relative bg-[#1B130B] border border-[#3E2C1A] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto overscroll-contain shadow-2xl z-10 my-4"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="sticky sm:absolute top-3 right-3 sm:top-4 sm:right-4 float-right z-20 w-9 h-9 rounded-full bg-[#130D07]/90 hover:bg-[#2B1F14] text-[#C4B098] hover:text-white flex items-center justify-center transition-colors border border-[#3E2C1A]"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Product Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 clear-both sm:clear-none">
          
          {/* Image Column */}
          <div className="relative bg-[#0E0A06] min-h-[280px] md:min-h-[420px] flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-[#322314]">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-[380px] w-full h-auto object-contain object-center"
            />
            {product.tag && (
              <span className="absolute top-4 left-4 px-3 py-1 text-xs font-bold bg-[#FFB95A] text-[#0E0A06] rounded-lg shadow">
                {product.tag}
              </span>
            )}
          </div>

          {/* Details Column */}
          <div className="p-5 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center flex-wrap gap-2 text-xs text-[#A8947C] mb-2">
                <span className="inline-flex items-center gap-1 font-bold text-[#F7EFE4]">
                  <Star className="w-3.5 h-3.5 fill-[#FFB95A] text-[#FFB95A]" />
                  {avgRating}
                </span>
                <span>•</span>
                <span>{formatReviewsWord(reviews.length)}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#FFB95A]" />
                  {product.leadTime}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#F7EFE4] mb-2 leading-snug">
                {product.title}
              </h3>

              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-extrabold text-[#FFB95A]">
                  {product.price}
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-[#FFB95A]/15 text-[#F7C97E]">
                  под заказ
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#C4B098] leading-relaxed mb-5">
                {product.description}
              </p>

              {/* Compact Specs */}
              {Array.isArray(product.details) && product.details.length > 0 && (
                <div className="space-y-1.5 mb-5">
                  <span className="text-[11px] uppercase tracking-wider text-[#A8947C] font-bold block mb-1.5">
                    Характеристики:
                  </span>
                  {product.details.slice(0, 4).map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#E8DDD0]">
                      <Check className="w-4 h-4 text-[#FFB95A] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-[#322314] flex flex-col sm:flex-row gap-2.5">
              <a
                href={`${MASTER_VK_LINK}?msg=${vkMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3.5 px-5 rounded-xl bg-[#FFB95A] hover:bg-[#F2A238] text-[#0E0A06] font-bold text-center text-sm transition-colors shadow-sm flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Заказать в VK</span>
                <ExternalLink className="w-4 h-4 opacity-75" />
              </a>

              <button
                onClick={onClose}
                className="py-3.5 px-5 rounded-xl bg-[#271C11] hover:bg-[#352617] text-[#D6C4AF] text-sm font-semibold transition-colors border border-[#3E2C1A]"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>

        {/* Marketplace Reviews Section inside Product Card */}
        <div className="p-5 sm:p-7 border-t border-[#322314] bg-[#150E08]">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-3">
              <h4 className="text-base sm:text-lg font-extrabold text-[#F7EFE4]">
                Отзывы покупателей
              </h4>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#FFB95A]/15 text-[#FFB95A] text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-[#FFB95A]" />
                {avgRating} · {formatReviewsWord(reviews.length)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowReviewForm((prev) => !prev)}
              className="text-xs font-bold text-[#FFB95A] hover:text-[#F7C97E] border border-[#FFB95A]/40 hover:border-[#FFB95A] px-3.5 py-1.5 rounded-xl transition-colors"
            >
              {showReviewForm ? 'Отмена' : '+ Оставить отзыв'}
            </button>
          </div>

          {/* Add Review Form */}
          {showReviewForm && (
            <form onSubmit={handleAddReview} className="mb-5 p-4 rounded-2xl bg-[#1E160E] border border-[#3E2C1A] space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#C4B098] font-semibold">Оценка:</span>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      className="p-0.5"
                      aria-label={`Оценка ${num}`}
                    >
                      <Star
                        className={`w-5 h-5 ${
                          num <= rating ? 'fill-[#FFB95A] text-[#FFB95A]' : 'text-[#5A4633]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  required
                  placeholder="Ваше имя"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full bg-[#130D07] border border-[#3E2C1A] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-[#F7EFE4] placeholder:text-[#7E6B57] focus:outline-none focus:border-[#FFB95A]"
                />
                <input
                  type="text"
                  placeholder="Город (например, Санкт-Петербург)"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#130D07] border border-[#3E2C1A] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-[#F7EFE4] placeholder:text-[#7E6B57] focus:outline-none focus:border-[#FFB95A]"
                />
              </div>

              <textarea
                rows={2}
                required
                placeholder="Поделитесь впечатлениями о качестве кожи, шва и сроках..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full bg-[#130D07] border border-[#3E2C1A] rounded-xl px-3.5 py-2 text-xs sm:text-sm text-[#F7EFE4] placeholder:text-[#7E6B57] focus:outline-none focus:border-[#FFB95A] resize-none"
              />

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFB95A] hover:bg-[#F2A238] text-[#0E0A06] font-bold text-xs transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Опубликовать отзыв</span>
              </button>
            </form>
          )}

          {/* Reviews List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-4 rounded-2xl bg-[#1E160E] border border-[#322314] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs sm:text-sm font-bold text-[#F7EFE4]">{rev.author}</div>
                    <div className="text-[11px] text-[#8E7A64]">{rev.city} • {rev.date}</div>
                  </div>
                  <div className="flex items-center gap-0.5 shrink-0">
                    {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#FFB95A] text-[#FFB95A]" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-[#D6C4AF] leading-relaxed">
                  {rev.text}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
