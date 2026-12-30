'use client';

import { motion } from 'framer-motion';
import { Award, CheckCircle2, Clock, GraduationCap, Languages, Sparkles } from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  JAPANESE_MILESTONES,
  SPOKEN_LANGUAGES,
  UI,
} from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';

export default function Education() {
  const { lang } = useLanguage();

  return (
    <section
      id="education"
      className="border-b border-zinc-200/80 py-20 sm:py-28 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
            {UI.credentials.eyebrow[lang]}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            {UI.credentials.title[lang]}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Left: Education & Certifications */}
          <div className="space-y-6 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45 }}
              className="surface-card rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-center gap-2.5 text-zinc-500 dark:text-zinc-400">
                <GraduationCap size={17} className="text-emerald-600 dark:text-emerald-400" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  {UI.credentials.educationLabel[lang]}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {EDUCATION.degree[lang]}
              </h3>
              <p className="mt-1 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                {EDUCATION.school}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {EDUCATION.period[lang]}
                </span>
                <div className="inline-flex items-baseline gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/8 px-3.5 py-1 dark:border-emerald-400/25 dark:bg-emerald-400/10">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    CGPA
                  </span>
                  <span className="font-mono text-base font-semibold text-emerald-700 dark:text-emerald-300">
                    {EDUCATION.cgpa}
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="surface-card rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-center gap-2.5 text-zinc-500 dark:text-zinc-400">
                <Award size={17} className="text-emerald-600 dark:text-emerald-400" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  {UI.credentials.certsLabel[lang]}
                </span>
              </div>

              <div className="mt-5 divide-y divide-zinc-200 dark:divide-zinc-800">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                      {cert.tag[lang]}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Languages & Japan Track */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="surface-card flex flex-col rounded-3xl p-6 sm:p-8 lg:col-span-6"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-zinc-500 dark:text-zinc-400">
                <Languages size={17} className="text-emerald-600 dark:text-emerald-400" />
                <span className="font-mono text-xs uppercase tracking-wider">
                  {UI.credentials.languagesLabel[lang]}
                </span>
              </div>
              <span className="rounded-full border border-zinc-200 bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                日本語 · JP
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {SPOKEN_LANGUAGES.map((item) => (
                <div key={item.name.en}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-semibold text-zinc-950 dark:text-white">
                      {item.name[lang]}
                    </span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      {item.level[lang]}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                      className="h-full rounded-full bg-emerald-600 dark:bg-emerald-400"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Japan Progression Timeline */}
            <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50/80 p-5 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="grid gap-3 sm:grid-cols-3">
                {JAPANESE_MILESTONES.map((m) => (
                  <div
                    key={m.level}
                    className={`rounded-xl border p-3.5 ${
                      m.status === 'done'
                        ? 'border-emerald-500/40 bg-emerald-500/10 dark:border-emerald-400/35 dark:bg-emerald-400/10'
                        : m.status === 'current'
                          ? 'border-zinc-400/60 bg-white dark:border-zinc-600 dark:bg-zinc-900'
                          : 'border-dashed border-zinc-300 bg-transparent dark:border-zinc-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-zinc-950 dark:text-white">
                        {m.level}
                      </span>
                      {m.status === 'done' ? (
                        <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" />
                      ) : m.status === 'current' ? (
                        <Clock size={14} className="text-amber-600 dark:text-amber-400" />
                      ) : (
                        <Sparkles size={14} className="text-zinc-400" />
                      )}
                    </div>
                    <p className="mt-2 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                      {m.label[lang]}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                      {m.date[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {UI.credentials.japanNote[lang]}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
