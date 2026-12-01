import React, { useState, useEffect } from 'react';
import { Menu, X, ExternalLink, Lock } from 'lucide-react';
import { MASTER_VK_LINK } from '../data/products';
import BrandLogo from './BrandLogo';

export default function Navbar({ onOpenAdmin }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#130D07]/95 backdrop-blur-md shadow-xl border-b border-[#342415]'
          : 'bg-[#130D07] border-b border-[#291C10]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-[72px] flex items-center justify-between gap-4">
          
          {/* Logo */}
          <a href="#" className="group flex items-center shrink-0">
            <BrandLogo variant="badge" size="sm" showSubtitle={true} lightMode={false} />
          </a>

          {/* Concise Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#D6C4AF]">
            <a href="#catalog" className="hover:text-[#FFB95A] transition-colors">
              Каталог
            </a>
            <a href="#customizer" className="hover:text-[#FFB95A] transition-colors">
              Калькулятор
            </a>
            <a href="#about" className="hover:text-[#FFB95A] transition-colors">
              О мастере
            </a>
            <a href="#contacts" className="hover:text-[#FFB95A] transition-colors">
              Контакты
            </a>
          </nav>

          {/* Desktop VK CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href={MASTER_VK_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider font-bold text-[#0E0A06] bg-[#FFB95A] hover:bg-[#F2A238] rounded-xl transition-colors shadow-md shadow-[#FFB95A]/15"
            >
              <span>Написать в VK</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={MASTER_VK_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 text-xs font-bold text-[#0E0A06] bg-[#FFB95A] rounded-xl inline-flex items-center gap-1"
            >
              <span>VK</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#F7EFE4] hover:bg-[#24190F] rounded-xl border border-[#3A2918]"
              aria-label="Открыть меню"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#2E2012] space-y-2.5">
            <a href="#catalog" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-sm font-semibold text-[#F7EFE4] hover:text-[#FFB95A]">
              Каталог изделий
            </a>
            <a href="#customizer" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-sm font-semibold text-[#F7EFE4] hover:text-[#FFB95A]">
              Калькулятор заказа
            </a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-sm font-semibold text-[#F7EFE4] hover:text-[#FFB95A]">
              О мастере
            </a>
            <a href="#contacts" onClick={() => setMobileMenuOpen(false)} className="block py-1.5 text-sm font-semibold text-[#F7EFE4] hover:text-[#FFB95A]">
              Контакты
            </a>
            <div className="pt-2 flex flex-col gap-2">
              <a
                href={MASTER_VK_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-[#FFB95A] text-[#0E0A06] font-bold text-sm text-center flex items-center justify-center gap-2"
              >
                <span>Написать Виталию в VK</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenAdmin) onOpenAdmin();
                }}
                className="w-full py-2.5 rounded-xl bg-[#21170E] border border-[#3A2918] text-[#C4B098] font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5 text-[#FFB95A]" />
                <span>Панель мастера</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
