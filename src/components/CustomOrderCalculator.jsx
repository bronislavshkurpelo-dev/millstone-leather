import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Sliders } from 'lucide-react';
import { MASTER_VK_LINK, MASTER_TG_LINK, MASTER_MAX_LINK } from '../data/products';

const ITEM_TYPES = [
  { id: 'strap', name: 'Ремешок для часов', basePrice: 3500, time: '3–4 дня' },
  { id: 'belt', name: 'Ремень (чепрак 4 мм)', basePrice: 4800, time: '3–5 дней' },
  { id: 'wallet', name: 'Кошелёк / Трифолд', basePrice: 5200, time: '3–5 дней' },
  { id: 'bag', name: 'Сумка / Саквояж', basePrice: 16500, time: '7–12 дней' },
  { id: 'case', name: 'Чехол / Тубус', basePrice: 4500, time: '3–5 дней' },
  { id: 'cardholder', name: 'Картхолдер / Ключница', basePrice: 2800, time: '2–3 дня' },
];

const LEATHER_TYPES = [
  { id: 'cheprak', name: 'Цельный чепрак 4 мм', addPrice: 0, color: '#8B4513' },
  { id: 'pullup', name: 'Pull-Up (винтаж)', addPrice: 600, color: '#6E3B23' },
  { id: 'alran', name: 'Французская Alran', addPrice: 1200, color: '#5A7838' },
  { id: 'croc', name: 'Кожа аллигатора', addPrice: 4500, color: '#1F1A17' },
];

const THREAD_COLORS = [
  { id: 'beige', name: 'Бежевая', hex: '#D8C3A5' },
  { id: 'brown', name: 'Шоколад', hex: '#4E311E' },
  { id: 'black', name: 'Чёрная', hex: '#141414' },
  { id: 'red', name: 'Красная', hex: '#B91C1C' },
];

export default function CustomOrderCalculator({ onOpenLegal }) {
  const [selectedItem, setSelectedItem] = useState(ITEM_TYPES[0]);
  const [selectedLeather, setSelectedLeather] = useState(LEATHER_TYPES[0]);
  const [selectedThread, setSelectedThread] = useState(THREAD_COLORS[0]);
  const [hasInitials, setHasInitials] = useState(false);
  const [initialsText, setInitialsText] = useState('');
  const [hasGiftBox, setHasGiftBox] = useState(false);
  const [copied, setCopied] = useState(false);

  let totalPrice = selectedItem.basePrice + selectedLeather.addPrice;
  if (hasInitials) totalPrice += 500;
  if (hasGiftBox) totalPrice += 1200;

  const orderSummaryText =
`Здравствуйте, Виталий! Расчёт с сайта Millstone:
• Изделие: ${selectedItem.name}
• Кожа: ${selectedLeather.name}
• Нить: ${selectedThread.name}${hasInitials ? `\n• Тиснение: "${initialsText || 'Да'}" (+500 ₽)` : ''}${hasGiftBox ? '\n• Подарочный бокс (+1 200 ₽)' : ''}
• Ориентир: ~${totalPrice.toLocaleString('ru-RU')} ₽ (${selectedItem.time})`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(orderSummaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="customizer" className="py-6 sm:py-10 bg-[#130D07] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FFB95A] mb-1">
              <Sliders className="w-3.5 h-3.5" />
              <span>Калькулятор заказа</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F7EFE4]">
              Соберите своё изделие за 30 секунд
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#A8947C]">
            Готовое ТЗ сразу откроется в диалоге с мастером в VK
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left: Compact Controls (7 cols) */}
          <div className="lg:col-span-7 bg-[#21170E] border border-[#382717] rounded-3xl p-5 sm:p-6 shadow-xl space-y-6">
            
            {/* 1. Item */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B59F86] block mb-2.5">
                1. Изделие
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {ITEM_TYPES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className={`p-3 rounded-xl text-left border transition-all ${
                      selectedItem.id === item.id
                        ? 'bg-[#FFB95A] border-[#FFB95A] text-[#0E0A06] shadow-md'
                        : 'bg-[#160F09] border-[#332315] text-[#EFE3D4] hover:border-[#FFB95A]/60'
                    }`}
                  >
                    <div className="text-xs sm:text-sm font-bold leading-snug">{item.name}</div>
                    <div className={`text-[11px] mt-1 font-semibold ${selectedItem.id === item.id ? 'text-[#2B1C0B]' : 'text-[#A6927A]'}`}>
                      от {item.basePrice.toLocaleString('ru-RU')} ₽
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Leather */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#B59F86] block mb-2.5">
                2. Кожа
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {LEATHER_TYPES.map((leather) => (
                  <button
                    key={leather.id}
                    type="button"
                    onClick={() => setSelectedLeather(leather)}
                    className={`p-3 rounded-xl flex items-center gap-3 text-left border transition-all ${
                      selectedLeather.id === leather.id
                        ? 'bg-[#2E2012] border-[#FFB95A] text-[#F7EFE4]'
                        : 'bg-[#160F09] border-[#332315] text-[#D6C4AF] hover:border-[#FFB95A]/50'
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-full border border-white/25 shrink-0"
                      style={{ backgroundColor: leather.color }}
                    />
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold truncate">{leather.name}</div>
                      <div className="text-[11px] text-[#FFB95A]">
                        {leather.addPrice === 0 ? 'В базе' : `+${leather.addPrice.toLocaleString('ru-RU')} ₽`}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Thread & Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-[#322314]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B59F86] block mb-2.5">
                  3. Цвет нити
                </span>
                <div className="flex flex-wrap gap-2">
                  {THREAD_COLORS.map((thread) => (
                    <button
                      key={thread.id}
                      type="button"
                      onClick={() => setSelectedThread(thread)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                        selectedThread.id === thread.id
                          ? 'bg-[#FFB95A] border-[#FFB95A] text-[#0E0A06]'
                          : 'bg-[#160F09] border-[#332315] text-[#D6C4AF] hover:border-[#FFB95A]/50'
                      }`}
                    >
                      <span className="w-3 h-3 rounded-full border border-black/30" style={{ backgroundColor: thread.hex }} />
                      <span>{thread.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#B59F86] block mb-2">
                  4. Дополнительно
                </span>
                <label className="flex items-center gap-2.5 text-xs sm:text-sm text-[#EFE3D4] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasInitials}
                    onChange={(e) => setHasInitials(e.target.checked)}
                    className="w-4 h-4 accent-[#FFB95A] rounded"
                  />
                  <span>Тиснение инициалов <strong className="text-[#FFB95A]">+500 ₽</strong></span>
                </label>
                {hasInitials && (
                  <input
                    type="text"
                    maxLength={14}
                    placeholder="Например: V.Z. или имя"
                    value={initialsText}
                    onChange={(e) => setInitialsText(e.target.value)}
                    className="w-full bg-[#130D07] border border-[#44301D] rounded-lg px-3 py-1.5 text-xs text-[#F7EFE4] focus:outline-none focus:border-[#FFB95A]"
                  />
                )}
                <label className="flex items-center gap-2.5 text-xs sm:text-sm text-[#EFE3D4] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasGiftBox}
                    onChange={(e) => setHasGiftBox(e.target.checked)}
                    className="w-4 h-4 accent-[#FFB95A] rounded"
                  />
                  <span>Подарочный бокс <strong className="text-[#FFB95A]">+1 200 ₽</strong></span>
                </label>
              </div>
            </div>

          </div>

          {/* Right: Summary Card (5 cols) */}
          <div className="lg:col-span-5 bg-[#0E0A06] border border-[#FFB95A]/35 text-[#F7EFE4] rounded-3xl p-6 sm:p-7 shadow-2xl">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFB95A] block mb-1">
              Ваш заказ
            </span>
            <h3 className="text-xl font-extrabold text-white mb-5">
              Предварительный расчёт
            </h3>

            <div className="space-y-2.5 text-xs sm:text-sm pb-5 border-b border-white/10">
              <div className="flex justify-between gap-2">
                <span className="text-[#A8947C]">Изделие</span>
                <span className="font-semibold text-right">{selectedItem.name}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#A8947C]">Кожа</span>
                <span className="font-semibold text-right">{selectedLeather.name}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#A8947C]">Нить</span>
                <span className="font-semibold">{selectedThread.name}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#A8947C]">Срок пошива</span>
                <span className="font-semibold text-[#FFB95A]">{selectedItem.time}</span>
              </div>
            </div>

            <div className="py-5 flex items-baseline justify-between">
              <span className="text-sm text-[#A8947C]">Ориентир цены:</span>
              <span className="text-3xl font-extrabold text-[#FFB95A]">
                ~{totalPrice.toLocaleString('ru-RU')} ₽
              </span>
            </div>

            <div className="space-y-2.5">
              <a
                href={`${MASTER_VK_LINK}?msg=${encodeURIComponent(orderSummaryText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-[#FFB95A] hover:bg-[#F2A238] text-[#0E0A06] font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <span>Отправить Виталию в VK</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <div className="grid grid-cols-2 gap-2">
                <a
                  href={MASTER_TG_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-[#FFB95A] font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Telegram</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={MASTER_MAX_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-[#FFB95A] font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>MAX</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <button
                type="button"
                onClick={copyToClipboard}
                className="w-full py-3 px-5 rounded-xl bg-white/10 hover:bg-white/15 text-[#F2E7D8] font-semibold text-xs transition-colors flex items-center justify-center gap-2"
              >
                {copied ? <Check className="w-4 h-4 text-[#FFB95A]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Скопировано в буфер' : 'Скопировать расчёт'}</span>
              </button>

              <p className="text-[10px] text-[#8A7662] text-center pt-1.5 leading-relaxed">
                Расчёт ориентировочный и не является публичной офертой (ст. 437 ГК РФ).{' '}
                <button
                  type="button"
                  onClick={() => onOpenLegal && onOpenLegal('terms')}
                  className="text-[#FFB95A] hover:underline"
                >
                  Условия заказа
                </button>
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
