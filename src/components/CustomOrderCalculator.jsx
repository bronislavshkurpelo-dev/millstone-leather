import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Sliders } from 'lucide-react';
import { MASTER_VK_LINK } from '../data/products';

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

export default function CustomOrderCalculator() {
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
    <section id="customizer" className="py-12 sm:py-16 bg-[#FFF5E4] border-y border-[#EFE2CE] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B86E10] mb-1">
              <Sliders className="w-3.5 h-3.5" />
              <span>Калькулятор заказа</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#140E08]">
              Соберите своё изделие за 30 секунд
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#6E5C4B]">
            Готовое ТЗ сразу откроется в диалоге с мастером в VK
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left: Compact Controls (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#EFE2CE] rounded-3xl p-5 sm:p-6 shadow-xs space-y-6">
            
            {/* 1. Item */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#7A6856] block mb-2.5">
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
                        ? 'bg-[#0E0A06] border-[#0E0A06] text-white shadow-sm'
                        : 'bg-[#FFFBF4] border-[#ECE0CE] text-[#2A2018] hover:border-[#FFB95A]'
                    }`}
                  >
                    <div className="text-xs sm:text-sm font-bold leading-snug">{item.name}</div>
                    <div className={`text-[11px] mt-1 font-medium ${selectedItem.id === item.id ? 'text-[#FFB95A]' : 'text-[#847260]'}`}>
                      от {item.basePrice.toLocaleString('ru-RU')} ₽
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Leather */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#7A6856] block mb-2.5">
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
                        ? 'bg-[#FFF3DC] border-[#F2A238] text-[#140E08] shadow-xs'
                        : 'bg-[#FFFBF4] border-[#ECE0CE] text-[#3D3024] hover:border-[#FFB95A]'
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: leather.color }}
                    />
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold truncate">{leather.name}</div>
                      <div className="text-[11px] text-[#7A6856]">
                        {leather.addPrice === 0 ? 'В базе' : `+${leather.addPrice.toLocaleString('ru-RU')} ₽`}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Thread & Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#F2E7D6]">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#7A6856] block mb-2.5">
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
                          ? 'bg-[#0E0A06] border-[#0E0A06] text-[#FFB95A]'
                          : 'bg-[#FFFBF4] border-[#ECE0CE] text-[#3D3024]'
                      }`}
                    >
                      <span className="w-3 h-3 rounded-full border border-black/20" style={{ backgroundColor: thread.hex }} />
                      <span>{thread.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7A6856] block mb-2">
                  4. Дополнительно
                </span>
                <label className="flex items-center gap-2.5 text-xs sm:text-sm text-[#2A2018] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasInitials}
                    onChange={(e) => setHasInitials(e.target.checked)}
                    className="w-4 h-4 accent-[#0E0A06] rounded"
                  />
                  <span>Тиснение инициалов <strong className="text-[#B86E10]">+500 ₽</strong></span>
                </label>
                {hasInitials && (
                  <input
                    type="text"
                    maxLength={14}
                    placeholder="Например: V.Z. или имя"
                    value={initialsText}
                    onChange={(e) => setInitialsText(e.target.value)}
                    className="w-full bg-[#FFFBF4] border border-[#E2D2B8] rounded-lg px-3 py-1.5 text-xs text-[#140E08] focus:outline-none focus:border-[#F2A238]"
                  />
                )}
                <label className="flex items-center gap-2.5 text-xs sm:text-sm text-[#2A2018] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasGiftBox}
                    onChange={(e) => setHasGiftBox(e.target.checked)}
                    className="w-4 h-4 accent-[#0E0A06] rounded"
                  />
                  <span>Подарочный бокс <strong className="text-[#B86E10]">+1 200 ₽</strong></span>
                </label>
              </div>
            </div>

          </div>

          {/* Right: Crisp Obsidian Summary Card (5 cols) */}
          <div className="lg:col-span-5 bg-[#0E0A06] text-[#FFFBF4] rounded-3xl p-6 sm:p-7 shadow-xl">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFB95A] block mb-1">
              Ваш заказ
            </span>
            <h3 className="text-xl font-extrabold text-white mb-5">
              Предварительный расчёт
            </h3>

            <div className="space-y-2.5 text-xs sm:text-sm pb-5 border-b border-white/10">
              <div className="flex justify-between gap-2">
                <span className="text-[#B5A392]">Изделие</span>
                <span className="font-semibold text-right">{selectedItem.name}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#B5A392]">Кожа</span>
                <span className="font-semibold text-right">{selectedLeather.name}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#B5A392]">Нить</span>
                <span className="font-semibold">{selectedThread.name}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#B5A392]">Срок пошива</span>
                <span className="font-semibold text-[#FFB95A]">{selectedItem.time}</span>
              </div>
            </div>

            <div className="py-5 flex items-baseline justify-between">
              <span className="text-sm text-[#B5A392]">Ориентир цены:</span>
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

              <button
                type="button"
                onClick={copyToClipboard}
                className="w-full py-3 px-5 rounded-xl bg-white/10 hover:bg-white/15 text-[#F2E7D8] font-semibold text-xs transition-colors flex items-center justify-center gap-2"
              >
                {copied ? <Check className="w-4 h-4 text-[#FFB95A]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Скопировано в буфер' : 'Скопировать расчёт'}</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
