'use client';

import { motion } from 'framer-motion';
import { SKILL_GROUPS, UI } from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';

export default function Skills() {
  const { lang } = useLanguage();

  return (
    <section
      id="skills"
      className="border-b border-zinc-200/80 py-20 sm:py-28 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
            {UI.skills.eyebrow[lang]}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            {UI.skills.title[lang]}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {UI.skills.subtitle[lang]}
          </p>
        </div>

        <div className="mt-12 grid divide-y divide-zinc-200 overflow-hidden rounded-3xl border border-zinc-200 bg-white sm:grid-cols-2 sm:divide-x lg:grid-cols-4 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-[#111114]">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="flex flex-col p-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold tracking-tight text-zinc-950 dark:text-white">
                  {group.title[lang]}
                </h3>
                <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  {group.index}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-xs text-zinc-800 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
