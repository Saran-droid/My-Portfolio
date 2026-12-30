'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { METRICS, PROFILE, UI } from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';

export default function Hero() {
  const { lang } = useLanguage();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200/80 pt-28 pb-16 sm:pt-36 sm:pb-24 dark:border-zinc-800/80"
    >
      {/* Subtle architectural grid & soft radial emerald ambient glow */}
      <div className="bg-grid-subtle pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_55%,transparent_100%)]" />
      <div className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-emerald-500/10 blur-[110px] dark:bg-emerald-400/10" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/8 px-3.5 py-1.5 text-xs font-medium text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75 dark:bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
              </span>
              <span>{PROFILE.availability[lang]}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="mb-3 font-mono text-xs uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400"
            >
              {lang === 'ja' ? `${PROFILE.name} / ${PROFILE.nameJa}` : PROFILE.headlineRole[lang]}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className={`font-bold tracking-tight text-zinc-950 dark:text-white ${
                lang === 'ja'
                  ? 'text-3xl leading-[1.28] sm:text-5xl sm:leading-[1.2]'
                  : 'text-4xl leading-[1.08] sm:text-6xl sm:leading-[1.05]'
              }`}
            >
              {PROFILE.heroTitleStart[lang]}{' '}
              <span className="text-emerald-600 dark:text-emerald-400">
                {PROFILE.heroTitleAccent[lang]}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400"
            >
              {PROFILE.heroSummary[lang]}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-600 dark:bg-emerald-400 dark:text-zinc-950 dark:hover:bg-emerald-300"
              >
                <span>{UI.hero.ctaPrimary[lang]}</span>
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-emerald-400"
              >
                <Download size={15} />
                <span>{UI.hero.ctaSecondary[lang]}</span>
              </a>
            </motion.div>

            {/* Social / direct contact row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <Mail size={15} />
                <span className="font-mono text-xs sm:text-sm">{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950 dark:hover:text-white"
              >
                <Phone size={15} />
                <span className="font-mono text-xs sm:text-sm">{PROFILE.phone}</span>
              </a>
            </motion.div>
          </div>

          {/* Right editorial profile card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="lg:col-span-5"
          >
            <div className="surface-card overflow-hidden rounded-3xl shadow-xl shadow-zinc-950/5 dark:shadow-black/40">
              {/* Header strip */}
              <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-3 dark:border-zinc-800">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                  <span>{UI.hero.profileLabel[lang]}</span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <MapPin size={11} />
                  {PROFILE.location[lang]}
                </span>
              </div>

              {/* Portrait + Identity */}
              <div className="flex items-center gap-4 p-5">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 sm:h-28 sm:w-28 dark:border-zinc-700 dark:bg-zinc-900">
                  <Image
                    src="/profile.jpg"
                    alt={PROFILE.name}
                    fill
                    sizes="(max-width: 640px) 96px, 112px"
                    priority
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                    {PROFILE.name}
                  </h2>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {PROFILE.nameJa}
                  </p>
                  <div className="mt-3 space-y-1.5 text-xs">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {UI.hero.focusLabel[lang]}
                      </span>
                      <p className="font-medium text-zinc-800 dark:text-zinc-200">
                        {UI.hero.focusValue[lang]}
                      </p>
                    </div>
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                        {UI.hero.targetLabel[lang]}
                      </span>
                      <p className="font-medium text-zinc-800 dark:text-zinc-200">
                        {UI.hero.targetValue[lang]}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified metrics 2x2 hairline grid */}
              <div className="grid grid-cols-2 divide-x divide-y divide-zinc-200 border-t border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
                {METRICS.map((metric) => (
                  <div key={metric.value} className="p-4 sm:p-5">
                    <p className="font-mono text-2xl font-semibold tracking-tight text-zinc-950 sm:text-[26px] dark:text-white">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      {metric.label[lang]}
                    </p>
                    <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                      {metric.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
