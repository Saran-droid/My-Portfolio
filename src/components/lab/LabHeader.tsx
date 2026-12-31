'use client';

import { PROFILE } from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';
import { LiveClocks } from '@/components/lab/LiveClocks';

export function LabHeader() {
  const { lang, setLang } = useLanguage();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#0e0e0d]/15 bg-[#f0ece3]/88 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-8">
        {/* Masthead Index */}
        <a href="#top" className="flex items-center gap-3">
          <span className="inline-flex h-7 w-7 items-center justify-center bg-[#0e0e0d] font-mono text-[11px] font-semibold text-[#f0ece3]">
            SR
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-[#0e0e0d] sm:inline">
            {PROFILE.name} — Folio ’26
          </span>
        </a>

        {/* Live dual timezone clocks */}
        <div className="hidden lg:block">
          <LiveClocks />
        </div>

        {/* Right Nav + Language Switch */}
        <div className="flex items-center gap-4 sm:gap-6">
          <nav className="hidden items-center gap-5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#3a3936] md:flex">
            <a href="#lab" className="transition-colors hover:text-[#d9381e]">
              {lang === 'en' ? '01 Lab' : '01 設計'}
            </a>
            <a href="#work" className="transition-colors hover:text-[#d9381e]">
              {lang === 'en' ? '02 Work' : '02 開発'}
            </a>
            <a href="#ledger" className="transition-colors hover:text-[#d9381e]">
              {lang === 'en' ? '03 Ledger' : '03 経歴'}
            </a>
            <a href="#dossier" className="transition-colors hover:text-[#d9381e]">
              {lang === 'en' ? '04 Dossier' : '04 応募書類'}
            </a>
          </nav>

          <div className="flex items-center border border-[#0e0e0d]/25 font-mono text-[10px]">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 uppercase tracking-wider transition-colors ${
                lang === 'en'
                  ? 'bg-[#0e0e0d] text-[#f0ece3]'
                  : 'text-[#3a3936] hover:text-[#0e0e0d]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('ja')}
              className={`px-2.5 py-1 tracking-wider transition-colors ${
                lang === 'ja'
                  ? 'bg-[#d9381e] text-[#f0ece3]'
                  : 'text-[#3a3936] hover:text-[#0e0e0d]'
              }`}
            >
              JP
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
