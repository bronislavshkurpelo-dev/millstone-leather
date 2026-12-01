import React, { useState } from 'react';
import { MessageSquare, MapPin, Send, ExternalLink, ChevronDown } from 'lucide-react';
import { MASTER_VK_LINK, SOCIAL_LINKS } from '../data/products';

const FAQ_ITEMS = [
  {
    q: 'Как определить размер ремня?',
    a: 'Измерьте старый ремень от края пряжки до рабочего отверстия или обхват талии поверх брюк. Центральное отверстие сделаю ровно под ваш размер.'
  },
  {
    q: 'Можно ли нанести инициалы?',
    a: 'Да: горячее тиснение латунным шрифтом или гравировка на пряжке, кошельке или ремне.'
  },
  {
    q: 'Как проходит доставка?',
    a: 'Отправляю из Санкт-Петербурга по всей РФ через СДЭК или Почту России с фотоотчётом перед отправкой.'
  }
];

export default function Contacts({ onOpenLegal }) {
  const [openFaq, setOpenFaq] = useState(null);
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [comment, setComment] = useState('');
  const [consentChecked, setConsentChecked] = useState(false);

  const handleQuickInquiry = (e) => {
    e.preventDefault();
    if (!consentChecked) return;
    const query = encodeURIComponent(
      `Здравствуйте, Виталий! Заявка с сайта Millstone:\nИмя: ${name || 'Клиент'}\nКонтакт: ${contact}\nПожелания: ${comment || 'Консультация по заказу'}`
    );
    window.open(`${MASTER_VK_LINK}?msg=${query}`, '_blank');
  };

  return (
    <section id="contacts" className="py-12 sm:py-16 bg-[#130D07] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#F7EFE4]">
            Обсудим ваш заказ
          </h2>
          <p className="text-xs sm:text-sm text-[#A8947C] mt-1.5">
            Отвечаю лично каждый день с 10:00 до 22:00 в любом удобном мессенджере
          </p>
        </div>

        {/* Equal-height 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch mb-12">
          
          {/* Left: All Direct Social Channels */}
          <div className="bg-[#21170E] border border-[#3A2918] text-white rounded-3xl p-6 sm:p-7 shadow-xl flex flex-col justify-between h-full">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFB95A] block">
                Прямая связь
              </span>
              <h3 className="text-xl font-extrabold text-[#F7EFE4] mt-0.5 mb-2">
                Каналы и мессенджеры мастера
              </h3>
              <p className="text-xs sm:text-sm text-[#BFA98E] leading-relaxed mb-5">
                Свежие работы, видео отрезов кожи, процесс пошива и прямая связь с Виталием.
              </p>

              {/* 4 Channels Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-4">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3.5 rounded-xl border transition-all flex items-center justify-between gap-2 ${
                      item.id === 'vk'
                        ? 'bg-[#FFB95A] hover:bg-[#F2A238] border-[#FFB95A] text-[#0E0A06]'
                        : 'bg-[#150E08] hover:bg-[#2A1E13] border-[#382717] hover:border-[#FFB95A]/60 text-[#F7EFE4]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold leading-tight">{item.name}</div>
                      <div
                        className={`text-[11px] truncate mt-0.5 ${
                          item.id === 'vk' ? 'text-[#2B1C0B] font-medium' : 'text-[#A8947C]'
                        }`}
                      >
                        {item.handle}
                      </div>
                    </div>
                    <ExternalLink
                      className={`w-4 h-4 shrink-0 ${
                        item.id === 'vk' ? 'text-[#0E0A06]' : 'text-[#FFB95A]'
                      }`}
                    />
                  </a>
                ))}
              </div>

              <p className="text-[10px] text-[#7D6B59] leading-snug mb-5">
                * Instagram принадлежит компании Meta Platforms Inc., признанной экстремистской организацией и запрещённой на территории РФ.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-5 border-t border-white/10">
              <div className="p-3.5 rounded-2xl bg-[#150E08] border border-[#302114]">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#FFB95A] mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Город</span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#F7EFE4]">Санкт-Петербург</div>
                <div className="text-[11px] text-[#9E8A72]">СДЭК / Почта по РФ</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#150E08] border border-[#302114]">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#FFB95A] mb-1">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Ответ</span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#F7EFE4]">1–2 часа</div>
                <div className="text-[11px] text-[#9E8A72]">Ежедневно 10–22</div>
              </div>
            </div>
          </div>

          {/* Right: Quick Inquiry Form */}
          <div className="bg-[#21170E] border border-[#3A2918] rounded-3xl p-6 sm:p-7 shadow-xl flex flex-col justify-between h-full">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFB95A] block">
                Быстрая заявка
              </span>
              <h3 className="text-xl font-extrabold text-[#F7EFE4] mt-0.5 mb-4">
                Напишите пожелания
              </h3>

              <form onSubmit={handleQuickInquiry} id="quick-inquiry-form" className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Ваше имя"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#150E08] border border-[#3D2B1A] rounded-xl px-4 py-2.5 text-sm text-[#F7EFE4] placeholder:text-[#8A755E] focus:outline-none focus:border-[#FFB95A]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="VK, Telegram, MAX или телефон"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full bg-[#150E08] border border-[#3D2B1A] rounded-xl px-4 py-2.5 text-sm text-[#F7EFE4] placeholder:text-[#8A755E] focus:outline-none focus:border-[#FFB95A]"
                  />
                </div>

                <textarea
                  rows={3}
                  placeholder="Что хотите заказать (модель, цвет кожи, размеры)..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-[#150E08] border border-[#3D2B1A] rounded-xl px-4 py-2.5 text-sm text-[#F7EFE4] placeholder:text-[#8A755E] focus:outline-none focus:border-[#FFB95A] resize-none"
                />

                {/* Required 152-FZ Consent Checkbox (unchecked by default) */}
                <label className="flex items-start gap-2.5 text-[11px] text-[#B5A089] cursor-pointer pt-1 leading-relaxed">
                  <input
                    type="checkbox"
                    required
                    checked={consentChecked}
                    onChange={(e) => setConsentChecked(e.target.checked)}
                    className="w-4 h-4 mt-0.5 accent-[#FFB95A] rounded shrink-0"
                  />
                  <span>
                    Даю{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal && onOpenLegal('consent')}
                      className="text-[#FFB95A] hover:underline font-semibold"
                    >
                      согласие на обработку персональных данных
                    </button>{' '}
                    и принимаю{' '}
                    <button
                      type="button"
                      onClick={() => onOpenLegal && onOpenLegal('privacy')}
                      className="text-[#FFB95A] hover:underline font-semibold"
                    >
                      Политику конфиденциальности (152-ФЗ)
                    </button>
                  </span>
                </label>
              </form>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                form="quick-inquiry-form"
                disabled={!consentChecked}
                className={`w-full py-3.5 px-5 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 ${
                  consentChecked
                    ? 'bg-[#FFB95A] hover:bg-[#F2A238] text-[#0E0A06] cursor-pointer'
                    : 'bg-[#362717] text-[#8A755E] cursor-not-allowed'
                }`}
              >
                <Send className="w-4 h-4" />
                <span>Написать мастеру в VK</span>
              </button>
            </div>
          </div>

        </div>

        {/* Compact FAQ */}
        <div className="max-w-3xl mx-auto">
          <div className="space-y-2">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-[#21170E] border border-[#382717] rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-[#F7EFE4] hover:text-[#FFB95A] transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`w-4 h-4 text-[#FFB95A] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-[#C4B098] leading-relaxed border-t border-[#322314] pt-2.5">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
