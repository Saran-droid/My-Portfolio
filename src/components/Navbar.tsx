'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Download, FileText, Menu, X } from 'lucide-react';
import { PROFILE, RESUME_DOCS, UI } from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';
import { ThemeToggle } from '@/components/ThemeToggle';

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setResumeOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const navLinks = [
    { href: '#architecture', label: UI.nav.architecture[lang] },
    { href: '#experience', label: UI.nav.work[lang] },
    { href: '#projects', label: UI.nav.projects[lang] },
    { href: '#skills', label: UI.nav.skills[lang] },
    { href: '#contact', label: UI.nav.contact[lang] },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-zinc-200/80 bg-[#fafaf9]/85 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#09090b]/85'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-300 bg-white font-mono text-xs font-semibold text-zinc-900 transition-colors group-hover:border-emerald-500 group-hover:text-emerald-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:group-hover:border-emerald-400 dark:group-hover:text-emerald-400">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-200/60 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div
            className="inline-flex h-9 items-center rounded-full border border-zinc-200 bg-white/80 p-0.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900/80"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === 'en'
                  ? 'bg-zinc-900 text-white dark:bg-emerald-400 dark:text-zinc-950 font-semibold'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('ja')}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === 'ja'
                  ? 'bg-zinc-900 text-white dark:bg-emerald-400 dark:text-zinc-950 font-semibold'
                  : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              日本語
            </button>
          </div>

          {/* Resume Dropdown (Desktop) */}
          <div className="relative hidden sm:block" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setResumeOpen((v) => !v)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-zinc-900 bg-zinc-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-600 hover:border-emerald-600 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-emerald-400 dark:hover:border-emerald-400"
            >
              <FileText size={13} />
              <span>{UI.nav.resume[lang]}</span>
              <ChevronDown
                size={13}
                className={`transition-transform duration-200 ${resumeOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {resumeOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-80 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl shadow-zinc-950/10 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-black/50"
                >
                  <div className="border-b border-zinc-100 px-4 py-2.5 dark:border-zinc-800/80">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      {lang === 'en' ? 'Select Résumé Document' : '応募書類を選択'}
                    </p>
                  </div>
                  <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                    {RESUME_DOCS.map((doc) => (
                      <a
                        key={doc.id}
                        href={doc.href}
                        download={doc.filename}
                        onClick={() => setResumeOpen(false)}
                        className="group flex items-start justify-between gap-3 px-4 py-3 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                              {doc.title[lang]}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                            {doc.pages[lang]}
                          </p>
                        </div>
                        <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors group-hover:border-emerald-500 group-hover:text-emerald-600 dark:border-zinc-800 dark:text-zinc-400 dark:group-hover:border-emerald-400 dark:group-hover:text-emerald-400">
                          <Download size={13} />
                        </span>
                      </a>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <ThemeToggle />

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 bg-white/80 text-zinc-700 md:hidden dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b border-zinc-200 bg-[#fafaf9]/95 backdrop-blur-lg md:hidden dark:border-zinc-800 dark:bg-[#09090b]/95"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 border-t border-zinc-200 pt-3 dark:border-zinc-800">
                <p className="px-3 pb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  {lang === 'en' ? 'Download Résumés' : '応募書類ダウンロード'}
                </p>
                {RESUME_DOCS.map((doc) => (
                  <a
                    key={doc.id}
                    href={doc.href}
                    download={doc.filename}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <span>{doc.title[lang]}</span>
                    <Download size={14} className="text-emerald-600 dark:text-emerald-400" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
