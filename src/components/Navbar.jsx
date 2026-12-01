import React, { useState, useEffect } from 'react';
import { Menu, X, ExternalLink, Lock } from 'lucide-react';
import { MASTER_VK_LINK } from '../data/products';
import BrandLogo from './BrandLogo';
import { Link, useRouter } from '../utils/router';

const NAV_ITEMS = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/calculator', label: 'Калькулятор' },
  { to: '/contacts', label: 'Контакты' }
];

export default function Navbar({ onOpenAdmin }) {
  const { path } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (to) => {
    if (to === '/') return path === '/' || path === '';
    if (to === '/catalog') return path.startsWith('/catalog') || path.startsWith('/product');
    return path.startsWith(to);
  };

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
          <Link to="/" className="group flex items-center shrink-0">
            <BrandLogo size="sm" showSubtitle={true} />
          </Link>

          {/* Desktop Multi-Page Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`transition-colors py-1 ${
                  isActive(item.to)
                    ? 'text-[#FFB95A] border-b-2 border-[#FFB95A]'
                    : 'text-[#D6C4AF] hover:text-[#FFB95A]'
                }`}
              >
                {item.label}
              </Link>
            ))}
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
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-1.5 text-sm font-semibold ${
                  isActive(item.to) ? 'text-[#FFB95A]' : 'text-[#F7EFE4] hover:text-[#FFB95A]'
                }`}
              >
                {item.label}
              </Link>
            ))}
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
      {/* Subtle animated golden stitch seam along header bottom */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 4"
        preserveAspectRatio="none"
        className="w-full h-[3px] block pointer-events-none"
      >
        <defs>
          <linearGradient id="navStitchGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
            <stop offset="0%" stopColor="#FFB95A" stopOpacity="0" />
            <stop offset="12%" stopColor="#FFB95A" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#FFB95A" stopOpacity="0.8" />
            <stop offset="88%" stopColor="#FFB95A" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFB95A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line
          x1="0"
          y1="2"
          x2="1440"
          y2="2"
          stroke="url(#navStitchGrad)"
          strokeWidth="1.8"
          strokeDasharray="9 9"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className="animate-stitch-flow"
          style={{ animationDuration: '18s' }}
        />
      </svg>
    </header>
  );
}
