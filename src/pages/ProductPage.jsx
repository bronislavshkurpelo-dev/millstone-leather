import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Heart,
  MessageSquare,
  Send,
  ShieldCheck,
  Sliders,
  Star,
  Truck
} from 'lucide-react';
import { CATEGORIES, MASTER_VK_LINK, MASTER_TG_LINK, MASTER_MAX_LINK } from '../data/products';
import { useProducts } from '../hooks/useProducts';
import {
  getReviewsForProduct,
  addReviewForProduct,
  formatReviewsWord
} from '../services/reviewsStore';
import { Link } from '../utils/router';
import ProductCard from '../components/ProductCard';

export default function ProductPage({ productId, onOpenLegal }) {
  const { products } = useProducts();
  const product = products.find((p) => String(p.id) === String(productId));

  const [isFav, setIsFav] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [author, setAuthor] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [reviewConsent, setReviewConsent] = useState(false);

  useEffect(() => {
    if (product) {
      setReviews(getReviewsForProduct(product.id));
      setShowReviewForm(false);
      setActiveSlide(0);
    }
  }, [product]);

  if (!product) {
    return (
      <section className="py-20 bg-[#130D07] min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-extrabold text-[#F7EFE4] mb-2">
            Изделие не найдено
          </h1>
          <p className="text-sm text-[#A8947C] mb-6">
            Возможно, модель была обновлена или удалена из каталога.
          </p>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FFB95A] text-[#0E0A06] font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Вернуться в каталог</span>
          </Link>
        </div>
      </section>
    );
  }

  const gallery = Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : [product.image];
  const hasCarousel = gallery.length > 1;
  const currentImg = gallery[activeSlide] || product.image;

  const categoryObj = CATEGORIES.find((c) => c.id === product.category);
  const avgRating = reviews.length > 0
    ? (reviews.reduce((sum, r) => sum + (r.rating || 5), 0) / reviews.length).toFixed(1)
    : '5.0';

  const similarProducts = products.filter((p) => p.id !== product.id).slice(0, 4);

  const vkMessage = encodeURIComponent(
    `Здравствуйте, Виталий! Хочу заказать изделие с сайта Millstone:\n• ${product.title} (${product.price})\nПодскажите по срокам и выбору кожи.`
  );

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!text.trim() || !reviewConsent) return;
    const updated = addReviewForProduct(product.id, { author, city, rating, text });
    setReviews(updated);
    setAuthor('');
    setCity('');
    setRating(5);
    setText('');
    setReviewConsent(false);
    setShowReviewForm(false);
  };

  return (
    <section className="py-8 sm:py-12 bg-[#130D07] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Breadcrumbs */}
        <nav className="text-xs text-[#8E7A64] flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-[#FFB95A] transition-colors">Главная</Link>
          <span>/</span>
          <Link to="/catalog" className="hover:text-[#FFB95A] transition-colors">Каталог</Link>
          {categoryObj && (
            <>
              <span>/</span>
              <span>{categoryObj.name}</span>
            </>
          )}
          <span>/</span>
          <span className="text-[#EFE3D4] font-semibold line-clamp-1">{product.title}</span>
        </nav>

        {/* Main Ozon-style Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Left: Product Photo Carousel (6 cols) */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative bg-[#0E0A06] border border-[#322314] rounded-3xl aspect-[4/5] sm:aspect-square flex items-center justify-center p-6 sm:p-8 overflow-hidden shadow-xl">
              <img
                src={currentImg}
                alt={product.title}
                className="w-full h-full object-contain transition-opacity duration-200"
              />
              {product.tag && (
                <span className="absolute top-4 left-4 px-3 py-1 text-xs font-bold bg-[#FFB95A] text-[#0E0A06] rounded-lg shadow">
                  {product.tag}
                </span>
              )}
              <button
                type="button"
                onClick={() => setIsFav((prev) => !prev)}
                aria-label={isFav ? 'Удалить из избранного' : 'В избранное'}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#1B130B]/90 hover:bg-[#2A1D12] border border-white/10 flex items-center justify-center transition-transform active:scale-90"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isFav ? 'fill-[#EF4444] text-[#EF4444]' : 'text-[#C4B098]'
                  }`}
                />
              </button>

              {hasCarousel && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length)}
                    aria-label="Предыдущее фото"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1B130B]/90 hover:bg-[#2A1D12] border border-[#3E2C1A] text-[#F7EFE4] flex items-center justify-center transition-colors shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % gallery.length)}
                    aria-label="Следующее фото"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#1B130B]/90 hover:bg-[#2A1D12] border border-[#3E2C1A] text-[#F7EFE4] flex items-center justify-center transition-colors shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <span className="absolute bottom-4 right-4 px-2.5 py-1 rounded-lg bg-[#0E0A06]/85 border border-white/10 text-[11px] font-bold text-[#EFE3D4]">
                    {activeSlide + 1} / {gallery.length}
                  </span>
                </>
              )}
            </div>

            {/* Clickable Thumbnails Strip */}
            {hasCarousel && (
              <div className="flex items-center gap-2.5 overflow-x-auto overscroll-x-contain touch-pan-x pb-1 no-scrollbar">
                {gallery.map((imgSrc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    className={`w-16 h-20 sm:w-20 sm:h-24 rounded-xl bg-[#0E0A06] p-1.5 border-2 shrink-0 overflow-hidden transition-all ${
                      idx === activeSlide
                        ? 'border-[#FFB95A] shadow-md shadow-[#FFB95A]/20'
                        : 'border-[#322314] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${product.title} — ракурс ${idx + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Title, Price, Specs, Buy Box (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex items-center flex-wrap gap-2.5 text-xs text-[#A8947C] mb-2">
                <a href="#reviews" className="inline-flex items-center gap-1 font-bold text-[#F7EFE4] hover:text-[#FFB95A]">
                  <Star className="w-4 h-4 fill-[#FFB95A] text-[#FFB95A]" />
                  <span>{avgRating}</span>
                </a>
                <span>•</span>
                <a href="#reviews" className="hover:text-[#FFB95A] underline decoration-[#4A3623]">
                  {formatReviewsWord(reviews.length)}
                </a>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#FFB95A]" />
                  Срок: {product.leadTime}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#F7EFE4] leading-tight">
                {product.title}
              </h1>
            </div>

            {/* Buy Box (Ozon-style elevated price & action card) */}
            <div className="bg-[#1E160E] border border-[#3A2918] rounded-2xl p-5 sm:p-6 space-y-4 shadow-lg">
              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl font-extrabold text-[#FFB95A]">
                  {product.price}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#FFB95A]/15 text-[#F7C97E]">
                  пошив на заказ
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={`${MASTER_VK_LINK}?msg=${vkMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-5 rounded-xl bg-[#FFB95A] hover:bg-[#F2A238] text-[#0E0A06] font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Заказать в VK</span>
                  <ExternalLink className="w-4 h-4 opacity-75" />
                </a>

                <Link
                  to="/calculator"
                  className="py-3.5 px-5 rounded-xl bg-[#2A1E13] hover:bg-[#362617] border border-[#44311E] text-[#F7EFE4] font-semibold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <Sliders className="w-4 h-4 text-[#FFB95A]" />
                  <span>Калькулятор</span>
                </Link>
              </div>

              {/* Alternative messengers (Telegram & MAX) */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[#8E7A64]">Или написать в:</span>
                <a
                  href={MASTER_TG_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-lg bg-[#150E08] hover:bg-[#2A1E13] border border-[#382717] text-[#FFB95A] font-semibold transition-colors"
                >
                  Telegram
                </a>
                <a
                  href={MASTER_MAX_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 rounded-lg bg-[#150E08] hover:bg-[#2A1E13] border border-[#382717] text-[#FFB95A] font-semibold transition-colors"
                >
                  MAX
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#322314] text-xs text-[#C4B098]">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#FFB95A] shrink-0" />
                  <span>СДЭК и Почта из СПб</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#FFB95A] shrink-0" />
                  <span>Гарантия на шов</span>
                </div>
              </div>
            </div>

            {/* Description & Specs */}
            <div className="space-y-4">
              <p className="text-sm text-[#D6C4AF] leading-relaxed">
                {product.description}
              </p>

              {Array.isArray(product.details) && product.details.length > 0 && (
                <div className="bg-[#1A120A] border border-[#322314] rounded-2xl p-5 space-y-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#A8947C] block mb-2">
                    Характеристики
                  </span>
                  {product.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#EFE3D4]">
                      <Check className="w-4 h-4 text-[#FFB95A] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Dedicated Reviews Section */}
        <div id="reviews" className="bg-[#1A120A] border border-[#322314] rounded-3xl p-6 sm:p-8 scroll-mt-24">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#F7EFE4]">
                Отзывы покупателей
              </h2>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-[#FFB95A]/15 text-[#FFB95A] text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-[#FFB95A]" />
                {avgRating} · {formatReviewsWord(reviews.length)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowReviewForm((prev) => !prev)}
              className="text-xs sm:text-sm font-bold text-[#FFB95A] hover:text-[#F7C97E] border border-[#FFB95A]/40 hover:border-[#FFB95A] px-4 py-2 rounded-xl transition-colors"
            >
              {showReviewForm ? 'Отмена' : '+ Оставить отзыв'}
            </button>
          </div>

          {showReviewForm && (
            <form onSubmit={handleAddReview} className="mb-6 p-5 rounded-2xl bg-[#21170E] border border-[#3E2C1A] space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#C4B098] font-semibold">Ваша оценка:</span>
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Ваше имя"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full bg-[#130D07] border border-[#3E2C1A] rounded-xl px-4 py-2.5 text-sm text-[#F7EFE4] placeholder:text-[#7E6B57] focus:outline-none focus:border-[#FFB95A]"
                />
                <input
                  type="text"
                  placeholder="Город (например, Санкт-Петербург)"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#130D07] border border-[#3E2C1A] rounded-xl px-4 py-2.5 text-sm text-[#F7EFE4] placeholder:text-[#7E6B57] focus:outline-none focus:border-[#FFB95A]"
                />
              </div>

              <textarea
                rows={3}
                required
                placeholder="Поделитесь впечатлениями о качестве кожи, шва и сроках..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full bg-[#130D07] border border-[#3E2C1A] rounded-xl px-4 py-2.5 text-sm text-[#F7EFE4] placeholder:text-[#7E6B57] focus:outline-none focus:border-[#FFB95A] resize-none"
              />

              {/* Required 152-FZ (art. 10.1) Consent Checkbox for publishing review */}
              <label className="flex items-start gap-2 text-[11px] text-[#B5A089] cursor-pointer leading-relaxed">
                <input
                  type="checkbox"
                  required
                  checked={reviewConsent}
                  onChange={(e) => setReviewConsent(e.target.checked)}
                  className="w-4 h-4 mt-0.5 accent-[#FFB95A] rounded shrink-0"
                />
                <span>
                  Даю{' '}
                  <button
                    type="button"
                    onClick={() => onOpenLegal && onOpenLegal('consent')}
                    className="text-[#FFB95A] hover:underline font-semibold"
                  >
                    согласие на публикацию имени и отзыва
                  </button>{' '}
                  (ст. 10.1 152-ФЗ)
                </span>
              </label>

              <button
                type="submit"
                disabled={!reviewConsent}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-colors ${
                  reviewConsent
                    ? 'bg-[#FFB95A] hover:bg-[#F2A238] text-[#0E0A06] cursor-pointer'
                    : 'bg-[#362717] text-[#8A755E] cursor-not-allowed'
                }`}
              >
                <Send className="w-4 h-4" />
                <span>Опубликовать отзыв</span>
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="p-4 sm:p-5 rounded-2xl bg-[#21170E] border border-[#352516] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[#F7EFE4]">{rev.author}</div>
                    <div className="text-[11px] text-[#8E7A64]">{rev.city} • {rev.date}</div>
                  </div>
                  <div className="flex items-center gap-0.5 shrink-0">
                    {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#FFB95A] text-[#FFB95A]" />
                    ))}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-[#D6C4AF] leading-relaxed">
                  {rev.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Similar Products */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-extrabold text-[#F7EFE4]">
              Другие изделия мастерской
            </h2>
            <Link to="/catalog" className="text-xs font-bold text-[#FFB95A] hover:underline">
              Смотреть все →
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {similarProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
