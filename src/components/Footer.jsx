import React from 'react';
import { SOCIAL_LINKS } from '../data/products';
import { ExternalLink, Lock, ShieldCheck, Scale } from 'lucide-react';
import BrandLogo from './BrandLogo';
import StitchDivider from './StitchDivider';
import { Link } from '../utils/router';

export default function Footer({ onOpenAdmin, onOpenLegal }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0E0A06] text-[#A89888] text-xs pb-10">
      <StitchDivider className="mb-8" showCenterDiamond={true} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Top Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 pb-6 border-b border-white/10">
          <div className="flex flex-col items-center md:items-start">
            <BrandLogo variant="badge" size="sm" />
            <p className="text-[11px] text-[#8A7A6A] mt-2">
              Кожаные изделия ручной работы • Санкт-Петербург
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 font-medium">
            <Link to="/" className="hover:text-[#FFB95A] transition-colors">Главная</Link>
            <Link to="/catalog" className="hover:text-[#FFB95A] transition-colors">Каталог</Link>
            <Link to="/calculator" className="hover:text-[#FFB95A] transition-colors">Калькулятор</Link>
            <Link to="/contacts" className="hover:text-[#FFB95A] transition-colors">Контакты</Link>
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFB95A] hover:underline flex items-center gap-1"
              >
                <span>{item.short}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
            <button
              onClick={onOpenAdmin}
              className="hover:text-[#FFB95A] text-[#8C7A68] transition-colors flex items-center gap-1.5 py-1 px-2.5 rounded-lg border border-white/10 hover:border-[#FFB95A]/40 text-[11px]"
            >
              <Lock className="w-3 h-3 text-[#FFB95A]" />
              <span>Вход для мастера</span>
            </button>
          </div>
        </div>

        {/* Legal Row (152-ФЗ, ст. 437 ГК РФ) */}
        <div className="space-y-3 text-[11px] text-[#7D6D5E]">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-[#A89888]">
            <button
              onClick={() => onOpenLegal && onOpenLegal('privacy')}
              className="hover:text-[#FFB95A] transition-colors flex items-center gap-1.5 underline decoration-white/20"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#FFB95A]" />
              <span>Политика конфиденциальности (152-ФЗ)</span>
            </button>
            <button
              onClick={() => onOpenLegal && onOpenLegal('terms')}
              className="hover:text-[#FFB95A] transition-colors flex items-center gap-1.5 underline decoration-white/20"
            >
              <Scale className="w-3.5 h-3.5 text-[#FFB95A]" />
              <span>Пользовательское соглашение и оферта</span>
            </button>
            <button
              onClick={() => onOpenLegal && onOpenLegal('consent')}
              className="hover:text-[#FFB95A] transition-colors underline decoration-white/20"
            >
              Согласие на обработку данных
            </button>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-3 pt-2 border-t border-white/5 text-[10px] text-[#6E6053]">
            <p className="text-center md:text-left max-w-2xl leading-relaxed">
              Информация на сайте не является публичной офертой (ст. 437 ГК РФ). Упоминаемые бренды часов принадлежат их правообладателям и указаны для обозначения совместимости. По каждой оплате выдаётся чек ФНС «Мой налог» (422-ФЗ). * Instagram принадлежит компании Meta Platforms Inc., признанной экстремистской и запрещённой на территории РФ.
            </p>
            <div className="text-center md:text-right shrink-0">
              © {currentYear} Millstone • Виталий Жерновой (Самозанятый, СПб)
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
