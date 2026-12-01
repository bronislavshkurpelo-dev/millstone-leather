import React from 'react';
import { SOCIAL_LINKS } from '../data/products';

export function SocialIcon({ id, className = 'w-4 h-4' }) {
  if (id === 'vk') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12.785 17.75c-6.16 0-9.67-4.22-9.815-11.25h3.08c.1 5.16 2.38 7.34 4.18 7.79V6.5h2.9v4.45c1.78-.19 3.65-2.22 4.28-4.45h2.9c-.48 2.75-2.51 4.78-3.95 5.61 1.44.67 3.74 2.44 4.62 5.64h-3.19c-.69-2.14-2.4-3.79-4.66-4.01v4.01h-.355Z" />
      </svg>
    );
  }
  if (id === 'tg') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M20.665 3.717 2.935 10.554c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434Z" />
      </svg>
    );
  }
  if (id === 'max') {
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2.75C6.89 2.75 2.75 6.72 2.75 11.62c0 2.57 1.14 4.88 2.96 6.5l-.68 3.13 3.24-1.38c1.16.39 2.42.6 3.73.6 5.11 0 9.25-3.97 9.25-8.85S17.11 2.75 12 2.75Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M7.8 14.5V8.9l4.2 3.8 4.2-3.8v5.6"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (id === 'ig') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
        <circle cx="12" cy="12" r="4.1" />
        <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return null;
}

/**
 * Styled Millstone-themed social & messenger buttons.
 * variant="cards"   -> large tactile buttons with icon, name & handle (for Contacts page)
 * variant="compact" -> sleek pill buttons with icon + label (for Footer, ProductPage, Calculator)
 */
export default function SocialButtons({
  variant = 'compact',
  ids = ['vk', 'max', 'tg', 'ig'],
  className = ''
}) {
  const items = SOCIAL_LINKS.filter((s) => ids.includes(s.id));

  if (variant === 'cards') {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 ${className}`}>
        {items.map((item) => {
          const isPrimary = item.id === 'vk';
          return (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group p-3.5 rounded-2xl border transition-all duration-200 flex items-center gap-3 shadow-sm hover:-translate-y-0.5 ${
                isPrimary
                  ? 'bg-[#FFB95A] hover:bg-[#F2A238] border-[#FFB95A] text-[#0E0A06]'
                  : 'bg-[#150E08] hover:bg-[#2A1E13] border-[#3A2918] hover:border-[#FFB95A]/70 text-[#F7EFE4]'
              }`}
            >
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  isPrimary
                    ? 'bg-[#0E0A06]/12 text-[#0E0A06]'
                    : 'bg-[#FFB95A]/12 border border-[#FFB95A]/25 text-[#FFB95A] group-hover:bg-[#FFB95A] group-hover:text-[#0E0A06]'
                }`}
              >
                <SocialIcon id={item.id} className="w-5 h-5" />
              </span>

              <div className="min-w-0">
                <div className="text-sm font-extrabold leading-tight">{item.name}</div>
                <div
                  className={`text-[11px] truncate mt-0.5 ${
                    isPrimary ? 'text-[#2B1C0B] font-semibold' : 'text-[#A8947C]'
                  }`}
                >
                  {item.handle}
                </div>
              </div>
            </a>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {items.map((item) => (
        <a
          key={item.id}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1E160E] hover:bg-[#FFB95A] border border-[#3A2918] hover:border-[#FFB95A] text-[#F7EFE4] hover:text-[#0E0A06] font-bold text-xs transition-all duration-200 shadow-xs hover:-translate-y-0.5"
        >
          <SocialIcon
            id={item.id}
            className="w-4 h-4 text-[#FFB95A] group-hover:text-[#0E0A06] transition-colors shrink-0"
          />
          <span>{item.short}</span>
        </a>
      ))}
    </div>
  );
}
