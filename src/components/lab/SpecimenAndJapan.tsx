'use client';

import {
  CERTIFICATIONS,
  EDUCATION,
  JAPANESE_MILESTONES,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
} from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';

export function SpecimenAndJapan() {
  const { lang } = useLanguage();

  return (
    <section className="bg-[#0e0e0d] py-20 text-[#f0ece3] sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Type-Specimen Technical Stack */}
        <div className="flex items-baseline justify-between border-b border-[#f0ece3]/25 pb-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#d9381e]">
            {lang === 'en' ? '04 / Stack Specimen & Background' : '04 / 技術スタック・学歴・語学'}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#f0ece3]/45">
            PYTHON-FIRST
          </span>
        </div>

        <div className="mt-10 divide-y divide-[#f0ece3]/15 border-b border-[#f0ece3]/15">
          {SKILL_GROUPS.map((group) => (
            <div key={group.id} className="grid gap-4 py-7 lg:grid-cols-12 lg:items-baseline">
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="font-mono text-xs text-[#d9381e]">{group.index}</span>
                <h3 className="font-editorial text-3xl text-[#f0ece3] sm:text-4xl">
                  {group.title[lang]}
                </h3>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 lg:col-span-8">
                {group.skills.map((skill, sIdx) => (
                  <span
                    key={skill}
                    className="group inline-flex items-baseline gap-4 font-sans text-lg font-medium text-[#f0ece3]/85 transition-colors hover:text-[#d9381e] sm:text-2xl"
                  >
                    <span>{skill}</span>
                    {sIdx < group.skills.length - 1 && (
                      <span className="text-[#f0ece3]/20">/</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education + Japan Track Split */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          {/* Education & Certs */}
          <div className="border border-[#f0ece3]/18 bg-[#141412] p-6 sm:p-8 lg:col-span-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d9381e]">
              {lang === 'en' ? 'Education & Certifications' : '学歴・資格'}
            </p>
            <h3 className="font-editorial mt-3 text-3xl leading-tight sm:text-4xl">
              {EDUCATION.degree[lang]}
            </h3>
            <p className="mt-2 text-sm text-[#f0ece3]/75">{EDUCATION.school}</p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-[#f0ece3]/12 py-4 font-mono text-xs">
              <span className="text-[#f0ece3]/60">{EDUCATION.period[lang]}</span>
              <span className="text-[#d9381e] font-semibold">CGPA {EDUCATION.cgpa} / 10</span>
            </div>

            <ul className="mt-5 divide-y divide-[#f0ece3]/10">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title} className="flex items-baseline justify-between gap-3 py-3 text-sm">
                  <span className="text-[#f0ece3]/85">{c.title}</span>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#f0ece3]/45">
                    {c.issuer}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages & Japan Journey (Vermilion accented) */}
          <div className="relative overflow-hidden border border-[#d9381e]/60 bg-[#d9381e] p-6 text-[#f0ece3] sm:p-8 lg:col-span-6">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-6 select-none font-editorial text-[140px] leading-none text-[#0e0e0d]/12"
            >
              日本
            </span>

            <p className="relative font-mono text-[10px] uppercase tracking-[0.18em] text-[#f0ece3]/85">
              {lang === 'en' ? 'Languages & Japan Track' : '語学・日本就業への取り組み'}
            </p>
            <h3 className="font-editorial relative mt-3 text-3xl leading-tight sm:text-4xl">
              {lang === 'en' ? 'Fluent in English. Building toward Tokyo.' : '英語（流暢）× 日本語学習中。'}
            </h3>

            <div className="relative mt-6 space-y-4">
              {SPOKEN_LANGUAGES.map((item) => (
                <div key={item.name.en} className="border-t border-[#f0ece3]/25 pt-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold uppercase tracking-wide">
                      {item.name[lang]}
                    </span>
                    <span className="font-mono text-[11px] text-[#f0ece3]/90">
                      {item.level[lang]}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Railway-style JLPT progression */}
            <div className="relative mt-8 grid gap-3 sm:grid-cols-3">
              {JAPANESE_MILESTONES.map((m) => (
                <div
                  key={m.level}
                  className={`border p-3.5 ${
                    m.status === 'done'
                      ? 'border-[#0e0e0d] bg-[#0e0e0d] text-[#f0ece3]'
                      : m.status === 'current'
                        ? 'border-[#f0ece3] bg-[#f0ece3]/15 text-[#f0ece3]'
                        : 'border-dashed border-[#f0ece3]/50 text-[#f0ece3]/85'
                  }`}
                >
                  <p className="font-mono text-xs font-semibold">{m.level}</p>
                  <p className="mt-1.5 text-xs font-medium">{m.label[lang]}</p>
                  <p className="mt-0.5 font-mono text-[10px] opacity-75">{m.date[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
