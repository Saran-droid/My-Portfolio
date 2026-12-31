'use client';

import { EXPERIENCES } from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';

export function ExperienceLedger() {
  const { lang } = useLanguage();

  return (
    <section
      id="ledger"
      className="border-b border-[#0e0e0d]/15 bg-[#f0ece3] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="flex items-baseline justify-between border-b border-[#0e0e0d] pb-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#d9381e]">
            {lang === 'en' ? '03 / Experience Ledger' : '03 / 職務経歴台帳'}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6c6a64]">
            2024 — 2026
          </span>
        </div>

        <div className="divide-y divide-[#0e0e0d]/25 border-b border-[#0e0e0d]/25">
          {EXPERIENCES.map((exp, idx) => (
            <article key={exp.id} className="grid gap-8 py-12 lg:grid-cols-12 lg:gap-10">
              {/* Oversized serif year stamp */}
              <div className="lg:col-span-4">
                <p className="font-editorial text-6xl leading-none tracking-tight text-[#0e0e0d] sm:text-7xl">
                  {idx === 0 ? '’25—’26' : '’24'}
                </p>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6c6a64]">
                  {exp.period[lang]}
                </p>
                <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#0e0e0d]">
                  {exp.company}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#d9381e]">{exp.role[lang]}</p>
                <p className="mt-1 font-mono text-[11px] text-[#6c6a64]">
                  {exp.location[lang]} · {exp.type[lang]}
                </p>
                {exp.metricBadge && (
                  <div className="mt-5 inline-flex items-center border border-[#d9381e] bg-[#d9381e]/8 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#d9381e]">
                    {exp.metricBadge[lang]}
                  </div>
                )}
              </div>

              {/* Ledger entries */}
              <div className="lg:col-span-8">
                <ul className="divide-y divide-[#0e0e0d]/12">
                  {exp.highlights.map((bullet, i) => (
                    <li key={i} className="flex gap-5 py-4 first:pt-0">
                      <span className="font-mono text-xs font-semibold text-[#d9381e]">
                        0{i + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-[#22211e] sm:text-[15px]">
                        {bullet[lang]}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-[#0e0e0d]/20 bg-[#f7f4ee] px-2.5 py-1 font-mono text-[11px] text-[#3a3936]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
