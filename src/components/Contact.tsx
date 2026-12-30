'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { PROFILE, RESUME_DOCS, UI } from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';

export default function Contact() {
  const { lang } = useLanguage();
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (key: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="pt-20 pb-12 sm:pt-28 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
            {UI.contact.eyebrow[lang]}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
            {UI.contact.title[lang]}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {UI.contact.subtitle[lang]}
          </p>
        </div>

        {/* 3-Document Résumé Pack */}
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {RESUME_DOCS.map((doc, idx) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="surface-card flex flex-col justify-between rounded-3xl p-6 transition-colors hover:border-emerald-500/50 dark:hover:border-emerald-400/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/8 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
                    {doc.badge[lang]}
                  </span>
                  <FileText size={16} className="text-zinc-400" />
                </div>

                <h3 className="mt-4 text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                  {doc.title[lang]}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {doc.subtitle[lang]}
                </p>
                <p className="mt-3 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {doc.pages[lang]}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-2">
                <a
                  href={doc.href}
                  download={doc.filename}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-zinc-950 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-emerald-400"
                >
                  <Download size={13} />
                  <span>{UI.contact.download[lang]}</span>
                </a>
                <a
                  href={doc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-zinc-300 bg-white px-3 py-2.5 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-emerald-400"
                  title={UI.contact.preview[lang]}
                >
                  <ExternalLink size={13} />
                  <span className="sr-only">{UI.contact.preview[lang]}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Direct Contact Strip */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Email with copy */}
          <div className="surface-card flex flex-col justify-between rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <Mail size={13} className="text-emerald-600 dark:text-emerald-400" />
                Email
              </span>
              <button
                type="button"
                onClick={() => handleCopy('email', PROFILE.email)}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[10px] text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                {copiedKey === 'email' ? (
                  <>
                    <Check size={11} className="text-emerald-500" />
                    <span>{UI.contact.copied[lang]}</span>
                  </>
                ) : (
                  <>
                    <Copy size={11} />
                    <span>{UI.contact.copy[lang]}</span>
                  </>
                )}
              </button>
            </div>
            <a
              href={`mailto:${PROFILE.email}`}
              className="mt-3 truncate text-sm font-semibold text-zinc-950 transition-colors hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
            >
              {PROFILE.email}
            </a>
          </div>

          {/* Phone with copy */}
          <div className="surface-card flex flex-col justify-between rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <Phone size={13} className="text-emerald-600 dark:text-emerald-400" />
                Phone
              </span>
              <button
                type="button"
                onClick={() => handleCopy('phone', PROFILE.phone)}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[10px] text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                {copiedKey === 'phone' ? (
                  <>
                    <Check size={11} className="text-emerald-500" />
                    <span>{UI.contact.copied[lang]}</span>
                  </>
                ) : (
                  <>
                    <Copy size={11} />
                    <span>{UI.contact.copy[lang]}</span>
                  </>
                )}
              </button>
            </div>
            <a
              href={PROFILE.phoneHref}
              className="mt-3 font-mono text-sm font-semibold text-zinc-950 transition-colors hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
            >
              {PROFILE.phone}
            </a>
          </div>

          {/* GitHub */}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card group flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-emerald-500/50 dark:hover:border-emerald-400/40"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <Github size={13} className="text-emerald-600 dark:text-emerald-400" />
                GitHub
              </span>
              <ArrowUpRight
                size={14}
                className="text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-500"
              />
            </div>
            <span className="mt-3 truncate text-sm font-semibold text-zinc-950 dark:text-white">
              {PROFILE.githubDisplay}
            </span>
          </a>

          {/* LinkedIn */}
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-card group flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-emerald-500/50 dark:hover:border-emerald-400/40"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                <Linkedin size={13} className="text-emerald-600 dark:text-emerald-400" />
                LinkedIn
              </span>
              <ArrowUpRight
                size={14}
                className="text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-500"
              />
            </div>
            <span className="mt-3 truncate text-sm font-semibold text-zinc-950 dark:text-white">
              {PROFILE.linkedinDisplay}
            </span>
          </a>
        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-8 text-xs text-zinc-500 sm:flex-row dark:border-zinc-800 dark:text-zinc-400">
          <p>
            © 2026 {PROFILE.name} ({PROFILE.nameJa}).
          </p>
          <p className="font-mono text-[11px]">
            Next.js · TypeScript · Tailwind CSS · Framer Motion
          </p>
        </footer>
      </div>
    </section>
  );
}
