'use client';

import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { EXPERIENCES, UI } from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';

export default function Experience() {
  const { lang } = useLanguage();

  return (
    <section
      id="experience"
      className="border-b border-zinc-200/80 py-20 sm:py-28 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
            {UI.experience.eyebrow[lang]}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            {UI.experience.title[lang]}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {UI.experience.subtitle[lang]}
          </p>
        </div>

        <div className="mt-12 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {EXPERIENCES.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-10"
            >
              {/* Left timeline metadata */}
              <div className="lg:col-span-4">
                <p className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {exp.period[lang]}
                </p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {exp.company}
                </h3>
                <p className="mt-1 text-sm font-medium text-emerald-700 dark:text-emerald-400">
                  {exp.role[lang]}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                  <MapPin size={12} />
                  <span>{exp.location[lang]}</span>
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {exp.type[lang]}
                </p>
                {exp.metricBadge && (
                  <div className="mt-4 inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/8 px-3 py-1 font-mono text-xs font-semibold text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/10 dark:text-emerald-300">
                    {exp.metricBadge[lang]}
                  </div>
                )}
              </div>

              {/* Right impact bullets */}
              <div className="lg:col-span-8">
                <ul className="space-y-3.5">
                  {exp.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm leading-relaxed text-zinc-700 sm:text-[15px] dark:text-zinc-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
