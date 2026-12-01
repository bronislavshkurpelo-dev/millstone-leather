import React, { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';

const STORAGE_KEY = 'millstone_cookie_consent_v1';

export default function CookieBanner({ onOpenLegal }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const consented = localStorage.getItem(STORAGE_KEY);
      if (!consented) {
        const timer = setTimeout(() => setVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch (e) {
      setVisible(false);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'accepted');
    } catch (e) {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:max-w-sm z-40 bg-[#0E0A06]/95 border border-[#FFB95A]/30 p-4 rounded-2xl shadow-2xl backdrop-blur-md text-xs text-[#E8DDD0]">
      <div className="flex items-start gap-3">
        <ShieldCheck className="w-4 h-4 text-[#FFB95A] shrink-0 mt-0.5" />
        <div className="flex-grow">
          <p className="leading-relaxed text-[#C9BBA9]">
            Используем cookie для работы сайта. Продолжая, вы соглашаетесь с{' '}
            <button
              onClick={() => onOpenLegal('privacy')}
              className="text-[#FFB95A] hover:underline font-semibold"
            >
              Политикой (152-ФЗ)
            </button>.
          </p>
          <div className="flex items-center gap-2 mt-2.5">
            <button
              onClick={handleAccept}
              className="py-1.5 px-4 rounded-lg bg-[#FFB95A] hover:bg-[#F2A238] text-[#0E0A06] font-bold text-xs transition-colors"
            >
              Принять
            </button>
          </div>
        </div>
        <button
          onClick={handleAccept}
          className="text-[#8A7A6A] hover:text-white p-0.5"
          aria-label="Закрыть"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
