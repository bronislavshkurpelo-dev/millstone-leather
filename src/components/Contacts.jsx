import React, { useState } from 'react';
import { MessageSquare, MapPin, Send, ExternalLink, ChevronDown } from 'lucide-react';
import { MASTER_VK_LINK } from '../data/products';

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

  const handleQuickInquiry = (e) => {
    e.preventDefault();
    const query = encodeURIComponent(
      `Здравствуйте, Виталий! Заявка с сайта Millstone:\nИмя: ${name || 'Клиент'}\nКонтакт: ${contact}\nПожелания: ${comment || 'Консультация по заказу'}`
    );
    window.open(`${MASTER_VK_LINK}?msg=${query}`, '_blank');
  };

  return (
    <section id="contacts" className="py-12 sm:py-16 bg-[#FFF5E4] border-t border-[#EFE2CE] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#140E08]">
            Обсудим ваш заказ
          </h2>
          <p className="text-xs sm:text-sm text-[#6E5C4B] mt-1.5">
            Отвечаю лично в VK каждый день с 10:00 до 22:00
          </p>
        </div>

        {/* Equal-height 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch mb-12">
          
          {/* Left: Direct VK */}
          <div className="bg-[#0E0A06] text-white rounded-3xl p-6 sm:p-7 shadow-lg flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between gap-4 mb-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#FFB95A] block">
                    Прямая связь
                  </span>
                  <h3 className="text-xl font-extrabold text-white mt-0.5">
                    Страница мастера в VK
                  </h3>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-[#FFB95A]/15 border border-[#FFB95A]/40 flex items-center justify-center text-[#FFB95A] font-extrabold text-base shrink-0">
                  VK
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#B8A898] leading-relaxed mb-6">
                Свежие работы, видео отрезов кожи, процесс пошива и отзывы клиентов.
              </p>

              <a
                href={MASTER_VK_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 bg-[#FFB95A] hover:bg-[#F2A238] text-[#0E0A06] font-bold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 mb-6"
              >
                <span>Открыть vk.ru/millstone_v</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-5 border-t border-white/10">
              <div className="p-3.5 rounded-2xl bg-white/5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#FFB95A] mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Город</span>
                </div>
                <div className="text-xs sm:text-sm font-bold">Санкт-Петербург</div>
                <div className="text-[11px] text-[#9E8E7E]">СДЭК / Почта по РФ</div>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#FFB95A] mb-1">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Ответ</span>
                </div>
                <div className="text-xs sm:text-sm font-bold">1–2 часа</div>
                <div className="text-[11px] text-[#9E8E7E]">Ежедневно 10–22</div>
              </div>
            </div>
          </div>

          {/* Right: Quick Inquiry Form */}
          <div className="bg-white border border-[#EFE2CE] rounded-3xl p-6 sm:p-7 shadow-xs flex flex-col justify-between h-full">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#B86E10] block">
                Быстрая заявка
              </span>
              <h3 className="text-xl font-extrabold text-[#140E08] mt-0.5 mb-4">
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
                    className="w-full bg-[#FFFBF4] border border-[#E5D6BF] rounded-xl px-4 py-2.5 text-sm text-[#140E08] focus:outline-none focus:border-[#F2A238]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="VK или телефон"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full bg-[#FFFBF4] border border-[#E5D6BF] rounded-xl px-4 py-2.5 text-sm text-[#140E08] focus:outline-none focus:border-[#F2A238]"
                  />
                </div>

                <textarea
                  rows={3}
                  placeholder="Что хотите заказать (модель, цвет кожи, размеры)..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full bg-[#FFFBF4] border border-[#E5D6BF] rounded-xl px-4 py-2.5 text-sm text-[#140E08] focus:outline-none focus:border-[#F2A238] resize-none"
                />
              </form>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                form="quick-inquiry-form"
                className="w-full py-3.5 px-5 rounded-xl bg-[#FFB95A] hover:bg-[#F2A238] text-[#0E0A06] font-bold text-sm transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Написать мастеру в VK</span>
              </button>

              <p className="text-[10px] text-[#847260] text-center pt-2 leading-relaxed">
                Нажимая кнопку, вы соглашаетесь с{' '}
                <button
                  type="button"
                  onClick={() => onOpenLegal && onOpenLegal('privacy')}
                  className="text-[#B86E10] hover:underline font-semibold"
                >
                  Политикой конфиденциальности (152-ФЗ)
                </button>
              </p>
            </div>
          </div>

        </div>

        {/* Compact FAQ */}
        <div className="max-w-3xl mx-auto">
          <div className="space-y-2">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="bg-white border border-[#EFE2CE] rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-[#140E08] hover:text-[#B86E10] transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`w-4 h-4 text-[#D98A1E] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-[#5C4936] leading-relaxed border-t border-[#F4EBD9] pt-2.5">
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
