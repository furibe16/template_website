import Link from "next/link";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";
import type { Locale } from "@/lib/i18n";

type NavLabels = { home: string; contact: string };

export function SiteHeader({ lang, labels }: { lang: Locale; labels?: NavLabels }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <Link href={`/${lang}`} className="text-base font-semibold text-gray-900">
            Next.js Template
          </Link>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-4 text-sm">
            <Link href={`/${lang}`} className="text-gray-700 hover:text-gray-900">
              {labels?.home ?? "Home"}
            </Link>
            <Link href={`/${lang}/contact`} className="text-gray-700 hover:text-gray-900">
              {labels?.contact ?? "Contact"}
            </Link>
          </nav>
          <LanguageSwitcher lang={lang} />
        </div>
      </div>
    </header>
  );
}
