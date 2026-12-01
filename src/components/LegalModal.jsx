import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { LEGAL_DOCS } from '../data/legalContent';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';

export default function LegalModal({ isOpen, onClose, initialTab = 'privacy' }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const currentDoc = LEGAL_DOCS[activeTab] || LEGAL_DOCS.privacy;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="bg-[#1B130B] border border-[#3E2C1A] rounded-3xl max-w-3xl w-full max-h-[88vh] shadow-2xl overflow-hidden flex flex-col"
      >
        
        {/* Header */}
        <div className="px-5 py-4 sm:px-6 sm:py-5 border-b border-[#322314] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#FFB95A]/15 border border-[#FFB95A]/30 flex items-center justify-center text-[#FFB95A] shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#FFB95A] block">
                Юридическая информация • РФ
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-[#F7EFE4] truncate">
                Правовые документы Millstone
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-[#271C11] text-[#C4B098] hover:text-white hover:bg-[#362617] flex items-center justify-center transition-colors shrink-0 border border-[#3E2C1A]"
            aria-label="Закрыть"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation — wrapped cleanly so nothing overflows */}
        <div className="flex flex-wrap border-b border-[#322314] bg-[#150E08] px-4 sm:px-6 py-2 gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            className={`py-2 px-3 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              activeTab === 'privacy'
                ? 'bg-[#FFB95A] text-[#0E0A06] font-bold'
                : 'text-[#B5A089] hover:text-[#F7EFE4] hover:bg-[#241A10]'
            }`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span>Политика (152-ФЗ)</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('terms')}
            className={`py-2 px-3 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              activeTab === 'terms'
                ? 'bg-[#FFB95A] text-[#0E0A06] font-bold'
                : 'text-[#B5A089] hover:text-[#F7EFE4] hover:bg-[#241A10]'
            }`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span>Соглашение и оферта</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('consent')}
            className={`py-2 px-3 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              activeTab === 'consent'
                ? 'bg-[#FFB95A] text-[#0E0A06] font-bold'
                : 'text-[#B5A089] hover:text-[#F7EFE4] hover:bg-[#241A10]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>Согласие на данные</span>
          </button>
        </div>

        {/* Document Content (Properly bounded scrollable region with min-h-0) */}
        <div className="p-5 sm:p-7 overflow-y-auto overscroll-contain min-h-0 flex-1 space-y-5 text-sm text-[#D6C4AF] leading-relaxed break-words">
          
          <div className="pb-4 border-b border-[#322314]">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#F7EFE4] mb-1 leading-snug">
              {currentDoc.title}
            </h2>
            <p className="text-xs text-[#FFB95A] font-medium">
              {currentDoc.subtitle}
            </p>
            <span className="text-[11px] text-[#8E7A64] block mt-1">
              {currentDoc.date}
            </span>
          </div>

          {currentDoc.sections.map((section, idx) => (
            <div key={idx} className="space-y-2">
              <h4 className="font-bold text-sm sm:text-base text-[#F7EFE4]">
                {section.heading}
              </h4>
              <div className="space-y-2 text-xs sm:text-sm text-[#C4B098]">
                {section.content.map((p, pIdx) => (
                  <p key={pIdx} className="break-words">{p}</p>
                ))}
              </div>
            </div>
          ))}

          {/* Requisites Footer Box */}
          <div className="bg-[#130D07] border border-[#322314] p-4 rounded-2xl text-xs text-[#A8947C] space-y-1">
            <span className="font-bold text-[#F7EFE4] block mb-1">
              Реквизиты оператора и исполнителя (ст. 9 ЗоЗПП, 422-ФЗ):
            </span>
            <p>Жерновой Виталий (Мастерская Millstone)</p>
            <p>Статус: Плательщик НПД (Самозанятый), выдаётся официальный чек ФНС «Мой налог»</p>
            <p>Регион деятельности: г. Санкт-Петербург, доставка СДЭК и Почтой по всей РФ</p>
            <p className="break-all">Канал связи и отзыв согласия: https://vk.ru/millstone_v</p>
          </div>

        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 sm:px-6 border-t border-[#322314] bg-[#150E08] flex items-center justify-between gap-3 shrink-0">
          <span className="text-[11px] text-[#8E7A64]">
            Соответствует 152-ФЗ и ст. 437 ГК РФ
          </span>
          <button
            type="button"
            onClick={onClose}
            className="py-2 px-5 rounded-xl bg-[#FFB95A] hover:bg-[#F2A238] text-[#0E0A06] font-bold text-xs transition-colors shrink-0"
          >
            Закрыть
          </button>
        </div>

      </div>
    </div>
  );
}
