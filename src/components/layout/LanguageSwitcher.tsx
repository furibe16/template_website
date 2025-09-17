'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { type Locale, locales, localeNames } from '@/lib/i18n';

export default function LanguageSwitcher({ lang }: { lang: Locale }) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const dropdown = document.getElementById('template-language-dropdown');
      const button = document.getElementById('template-language-menu');
      if (
        dropdown &&
        button &&
        !dropdown.contains(e.target as Node) &&
        !button.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  function hasConsent() {
    if (typeof document === 'undefined') return false;
    return /(?:^|; )CONSENT=1(?:;|$)/.test(document.cookie);
  }

  function setLocaleCookie(locale: Locale) {
    // Only set if user consented
    if (!hasConsent()) return;
    // 1 year
    document.cookie = `NEXT_LOCALE=${locale}; Path=/; Max-Age=${60 * 60 * 24 * 365}; SameSite=Lax`;
  }

  const handleLanguageChange = (e: React.MouseEvent, newLocale: Locale) => {
    e.preventDefault();
    e.stopPropagation();
    const pathWithoutLocale = pathname.replace(/^\/(en|es)/, '') || '/';
    const newPath = `/${newLocale}${pathWithoutLocale}`;
    setLocaleCookie(newLocale);
    router.push(newPath);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left">
      <button
        id="template-language-menu"
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((v) => !v);
        }}
        className="inline-flex items-center rounded-md border px-3 py-2 text-sm font-medium shadow-sm hover:bg-gray-50"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span className="mr-1 font-semibold">{localeNames[lang]}</span>
        <svg className="ml-1 h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" />
        </svg>
      </button>

      {isOpen && (
        <div
          id="template-language-dropdown"
          className="absolute right-0 z-50 mt-2 w-40 origin-top-right rounded-md border bg-white shadow-lg"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="template-language-menu"
        >
          <div className="py-1" role="none">
            {locales.map((l) => (
              <button
                key={l}
                onClick={(e) => handleLanguageChange(e, l)}
                className={`block w-full px-4 py-2 text-left text-sm ${
                  l === lang ? 'bg-gray-100 font-semibold' : 'hover:bg-gray-50'
                }`}
                role="menuitem"
              >
                {localeNames[l]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
