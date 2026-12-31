'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, ExternalLink } from 'lucide-react';
import { PROFILE, RESUME_DOCS } from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';

export function DossierContact() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);

  const copyText = async (key: 'email' | 'phone', val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section id="dossier" className="drafting-grid bg-[#f0ece3] pt-20 pb-10 text-[#0e0e0d] sm:pt-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="flex items-baseline justify-between border-b border-[#0e0e0d] pb-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#d9381e]">
            {lang === 'en' ? '05 / Résumé Dossier & Contact' : '05 / 応募書類・お問い合わせ'}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6c6a64]">
            AVAILABLE IMMEDIATELY
          </span>
        </div>

        {/* Giant Editorial CTA Poster */}
        <div className="py-12 sm:py-16">
          <h2 className="font-editorial text-[clamp(3.2rem,9.5vw,8.6rem)] leading-[0.88] tracking-[-0.02em] text-[#0e0e0d]">
            {lang === 'en' ? (
              <>
                Let’s talk <em className="text-[#d9381e]">agents</em> &amp; roles.
              </>
            ) : (
              <>
                お気軽に<em className="text-[#d9381e]">ご連絡</em>ください。
              </>
            )}
          </h2>
          <p className="mt-6 max-w-2xl text-base text-[#3a3936]">
            {lang === 'en'
              ? 'Open to remote Gen AI / AI Engineer roles worldwide and relocation to Japan. Download the exact format you need below — English résumé, Rirekisho, or Shokumu Keirekisho.'
              : '生成AIエンジニア／AIエンジニアとして即日入社可能です。リモート勤務・日本での勤務いずれも対応いたします。目的に合った応募書類をダウンロードいただけます。'}
          </p>
        </div>

        {/* 3 Tactile Archival Paper Résumé Folios with Hanko Seal */}
        <div className="grid gap-5 md:grid-cols-3">
          {RESUME_DOCS.map((doc, idx) => (
            <div
              key={doc.id}
              data-cursor="PDF"
              className="group relative flex flex-col justify-between border border-[#0e0e0d]/30 bg-[#f7f4ee] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0e0e0d] hover:shadow-[6px_6px_0px_#0e0e0d]"
            >
              {/* Authentic Hanko vermilion seal on Japanese docs */}
              {doc.id !== 'en' && (
                <span
                  aria-hidden="true"
                  className="hanko-seal absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-sm text-base font-bold leading-none select-none"
                >
                  {doc.id === 'rirekisho' ? '履' : '職'}
                </span>
              )}

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d9381e]">
                  FOLIO 0{idx + 1} · {doc.badge[lang]}
                </p>
                <h3 className="font-editorial mt-3 pr-12 text-3xl leading-tight text-[#0e0e0d]">
                  {doc.title[lang]}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#3a3936]">
                  {doc.subtitle[lang]}
                </p>
                <p className="mt-4 font-mono text-[11px] text-[#6c6a64]">{doc.pages[lang]}</p>
              </div>

              <div className="mt-8 flex items-center gap-2 border-t border-[#0e0e0d]/15 pt-4">
                <a
                  href={doc.href}
                  download={doc.filename}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#0e0e0d] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#f0ece3] transition-colors hover:bg-[#d9381e]"
                >
                  <Download size={13} />
                  <span>{lang === 'en' ? 'Download PDF' : 'ダウンロード'}</span>
                </a>
                <a
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-[#0e0e0d]/30 px-3 py-2.5 text-[#0e0e0d] transition-colors hover:bg-[#0e0e0d] hover:text-[#f0ece3]"
                  aria-label={`Open ${doc.title.en}`}
                >
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Ledger Row */}
        <div className="mt-10 grid divide-y divide-[#0e0e0d]/20 border-y border-[#0e0e0d]/25 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="flex flex-col justify-between py-5 sm:pr-5">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6c6a64]">
              <span>Email</span>
              <button
                type="button"
                onClick={() => copyText('email', PROFILE.email)}
                className="inline-flex items-center gap-1 hover:text-[#d9381e]"
              >
                {copied === 'email' ? <Check size={11} /> : <Copy size={11} />}
                <span>{copied === 'email' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-2 truncate text-sm font-semibold text-[#0e0e0d] hover:text-[#d9381e]"
            >
              {PROFILE.email}
            </a>
          </div>

          <div className="flex flex-col justify-between py-5 sm:px-5">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6c6a64]">
              <span>Phone</span>
              <button
                type="button"
                onClick={() => copyText('phone', PROFILE.phone)}
                className="inline-flex items-center gap-1 hover:text-[#d9381e]"
              >
                {copied === 'phone' ? <Check size={11} /> : <Copy size={11} />}
                <span>{copied === 'phone' ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <a
              href={PROFILE.phoneHref}
              className="mt-2 font-mono text-sm font-semibold text-[#0e0e0d] hover:text-[#d9381e]"
            >
              {PROFILE.phone}
            </a>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between py-5 lg:px-5"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6c6a64]">
              <span>GitHub</span>
              <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d9381e]" />
            </div>
            <span className="mt-2 text-sm font-semibold text-[#0e0e0d] group-hover:text-[#d9381e]">
              {PROFILE.githubDisplay}
            </span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between py-5 sm:pl-5"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#6c6a64]">
              <span>LinkedIn</span>
              <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#d9381e]" />
            </div>
            <span className="mt-2 text-sm font-semibold text-[#0e0e0d] group-hover:text-[#d9381e]">
              {PROFILE.linkedinDisplay}
            </span>
          </a>
        </div>

        {/* Colophon Footer */}
        <footer className="mt-10 flex flex-col items-start justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6c6a64] sm:flex-row sm:items-center">
          <span>© 2026 {PROFILE.name} ({PROFILE.nameJa}) — Experiment Branch</span>
          <span>Typeset in Instrument Serif · Space Grotesk · JetBrains Mono · Built with Three.js / GSAP / Lenis</span>
        </footer>
      </div>
    </section>
  );
}
