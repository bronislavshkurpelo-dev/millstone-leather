import React from 'react';
import { X, Check, Clock, ExternalLink, MessageSquare, Star } from 'lucide-react';
import { MASTER_VK_LINK } from '../data/products';

export default function ProductModal({ product, onClose }) {
  if (!product) return null;

  const vkMessage = encodeURIComponent(
    `Здравствуйте, Виталий! Интересует изделие из каталога Millstone:\n• ${product.title} (${product.price})\nХочу уточнить детали и сроки пошива.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0E0A06]/70 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative bg-white border border-[#EBE0CE] rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl z-10 my-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#FFFBF4] hover:bg-[#F5E8D3] text-[#4A3B2D] hover:text-[#140E08] flex items-center justify-center transition-colors border border-[#EBE0CE]"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Image Column */}
          <div className="relative bg-[#F7F1E7] min-h-[300px] md:min-h-[460px] flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-[#EFE3D0]">
            <img
              src={product.image}
              alt={product.title}
              className="max-h-[420px] w-full h-auto object-contain object-center"
            />
            {product.tag && (
              <span className="absolute top-4 left-4 px-3 py-1 text-xs font-bold bg-[#0E0A06] text-[#FFB95A] rounded-lg">
                {product.tag}
              </span>
            )}
          </div>

          {/* Details Column */}
          <div className="p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#7A6856] mb-2">
                <span className="inline-flex items-center gap-1 font-bold text-[#140E08]">
                  <Star className="w-3.5 h-3.5 fill-[#F5A623] text-[#F5A623]" />
                  5.0
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#D98A1E]" />
                  {product.leadTime}
                </span>
                <span>•</span>
                <span>Ручной шов</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-[#140E08] mb-2 leading-snug">
                {product.title}
              </h3>

              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-2xl font-extrabold text-[#140E08]">
                  {product.price}
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-[#FFF1D6] text-[#9A5B0A]">
                  индивидуальный пошив
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#4D3F32] leading-relaxed mb-5">
                {product.description}
              </p>

              {/* Compact Specs */}
              {Array.isArray(product.details) && product.details.length > 0 && (
                <div className="space-y-1.5 mb-5">
                  <span className="text-[11px] uppercase tracking-wider text-[#8C7966] font-bold block mb-1.5">
                    Характеристики:
                  </span>
                  {product.details.slice(0, 4).map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#33271D]">
                      <Check className="w-4 h-4 text-[#D98A1E] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-[#EFE3D0] flex flex-col sm:flex-row gap-2.5">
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
                className="py-3.5 px-5 rounded-xl bg-[#F6ECDC] hover:bg-[#EFE0C9] text-[#3D3024] text-sm font-semibold transition-colors"
              >
                Закрыть
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
