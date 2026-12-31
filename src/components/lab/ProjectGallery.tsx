'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';

gsap.registerPlugin(ScrollTrigger);

function PlateGlyph({ type }: { type: ProjectItem['diagramType'] }) {
  // Crisp minimalist architectural vector marks unique to each build
  const common = 'h-full w-full stroke-[#f0ece3]/65 fill-none';
  switch (type) {
    case 'voice':
      return (
        <svg viewBox="0 0 120 48" className={common} strokeWidth="1.2">
          {[14, 26, 38, 50, 62, 74, 86, 98, 110].map((x, i) => {
            const h = [8, 18, 12, 30, 38, 24, 14, 20, 10][i];
            return (
              <line
                key={x}
                x1={x}
                y1={24 - h / 2}
                x2={x}
                y2={24 + h / 2}
                stroke={i === 4 ? '#d9381e' : 'currentColor'}
                strokeWidth={i === 4 ? '2' : '1.2'}
              />
            );
          })}
        </svg>
      );
    case 'mcp':
      return (
        <svg viewBox="0 0 120 48" className={common} strokeWidth="1.2">
          <rect x="10" y="16" width="22" height="16" />
          <rect x="49" y="12" width="22" height="24" stroke="#d9381e" strokeWidth="1.6" />
          <rect x="88" y="6" width="22" height="14" />
          <rect x="88" y="28" width="22" height="14" />
          <line x1="32" y1="24" x2="49" y2="24" />
          <line x1="71" y1="20" x2="88" y2="13" />
          <line x1="71" y1="28" x2="88" y2="35" />
        </svg>
      );
    case 'agri':
      return (
        <svg viewBox="0 0 120 48" className={common} strokeWidth="1.2">
          <path d="M12 38 Q 40 38, 60 12 Q 80 38, 108 38" stroke="#d9381e" strokeWidth="1.5" />
          <circle cx="60" cy="12" r="4" fill="#d9381e" stroke="none" />
          <line x1="12" y1="38" x2="108" y2="38" />
          <line x1="60" y1="12" x2="60" y2="38" strokeDasharray="3 3" />
        </svg>
      );
    case 'pharma':
      return (
        <svg viewBox="0 0 120 48" className={common} strokeWidth="1.2">
          <circle cx="30" cy="24" r="14" />
          <circle cx="60" cy="24" r="14" stroke="#d9381e" />
          <circle cx="90" cy="24" r="14" />
          <line x1="55" y1="24" x2="65" y2="24" stroke="#d9381e" strokeWidth="1.8" />
          <line x1="60" y1="19" x2="60" y2="29" stroke="#d9381e" strokeWidth="1.8" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 48" className={common} strokeWidth="1.2">
          <line x1="10" y1="14" x2="110" y2="14" strokeOpacity="0.35" />
          <line x1="10" y1="24" x2="86" y2="24" stroke="#d9381e" strokeWidth="1.5" />
          <line x1="10" y1="34" x2="98" y2="34" strokeOpacity="0.55" />
          <circle cx="86" cy="24" r="3.5" fill="#d9381e" stroke="none" />
        </svg>
      );
  }
}

export function ProjectGallery() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'featured'>('all');
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const visibleProjects = filter === 'featured' ? PROJECTS.filter((p) => p.featured) : PROJECTS;

  // GSAP Pinned Horizontal Scroll Gallery on Desktop (when showing all 8 plates)
  useEffect(() => {
    const mm = gsap.matchMedia();
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    mm.add('(min-width: 1024px)', () => {
      const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 64);
      if (getDistance() <= 40) return;

      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.7,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, [filter]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    if (selected) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="drafting-grid-dark relative overflow-hidden bg-[#0e0e0d] text-[#f0ece3]"
    >
      <div className="flex min-h-screen flex-col justify-between py-20 lg:py-16">
        {/* Top darkroom bar */}
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#f0ece3]/15 pb-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#d9381e]">
                {lang === 'en' ? '02 / Selected Works · Exhibition Rail' : '02 / 開発プロジェクト展示'}
              </p>
              <h2 className="font-editorial mt-2 text-4xl leading-none tracking-tight sm:text-6xl">
                {lang === 'en' ? (
                  <>
                    Built Artifacts <em className="text-[#f0ece3]/50">(0{visibleProjects.length})</em>
                  </>
                ) : (
                  <>
                    開発アーカイブ <em className="text-[#f0ece3]/50">(0{visibleProjects.length})</em>
                  </>
                )}
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex border border-[#f0ece3]/25 font-mono text-[10px] uppercase tracking-[0.12em]">
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className={`px-3.5 py-2 transition-colors ${
                    filter === 'all' ? 'bg-[#d9381e] text-[#f0ece3]' : 'text-[#f0ece3]/70 hover:text-[#f0ece3]'
                  }`}
                >
                  All (8)
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('featured')}
                  className={`px-3.5 py-2 transition-colors ${
                    filter === 'featured' ? 'bg-[#d9381e] text-[#f0ece3]' : 'text-[#f0ece3]/70 hover:text-[#f0ece3]'
                  }`}
                >
                  Résumé Picks (3)
                </button>
              </div>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#f0ece3]/50 lg:inline">
                Scroll to glide →
              </span>
            </div>
          </div>
        </div>

        {/* Horizontal Exhibition Rail */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex gap-6 overflow-x-auto px-4 pb-6 sm:px-8 lg:overflow-visible lg:pb-0"
        >
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              onClick={() => setSelected(project)}
              data-cursor="OPEN"
              className="group relative flex w-[84vw] max-w-[430px] shrink-0 flex-col justify-between border border-[#f0ece3]/18 bg-[#151513] p-6 transition-colors duration-300 hover:border-[#d9381e] sm:w-[400px] sm:p-8"
            >
              <div>
                {/* Plate header */}
                <div className="flex items-start justify-between border-b border-[#f0ece3]/12 pb-4">
                  <span className="font-editorial text-5xl leading-none text-[#f0ece3]/25 transition-colors group-hover:text-[#d9381e]">
                    0{idx + 1}
                  </span>
                  <div className="text-right font-mono text-[10px] uppercase tracking-[0.14em]">
                    <span className="block text-[#f0ece3]/50">{project.year}</span>
                    {project.featured && (
                      <span className="mt-1 inline-block text-[#d9381e]">★ Résumé</span>
                    )}
                  </div>
                </div>

                {/* Custom architectural vector glyph */}
                <div className="my-6 h-14 w-full border-y border-[#f0ece3]/10 py-2">
                  <PlateGlyph type={project.diagramType} />
                </div>

                <h3 className="font-editorial text-3xl leading-[1.06] text-[#f0ece3] transition-colors group-hover:text-[#ffffff]">
                  {project.title}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-[#d9381e]">
                  {project.subtitle[lang]}
                </p>
                <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-[#f0ece3]/70">
                  {project.summary[lang]}
                </p>
              </div>

              <div className="mt-8 border-t border-[#f0ece3]/12 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="border border-[#f0ece3]/15 px-2 py-0.5 font-mono text-[10px] text-[#f0ece3]/70"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[#f0ece3]/70 transition-colors group-hover:text-[#d9381e]">
                  <span>{lang === 'en' ? 'Inspect Monograph' : '構成を開く'}</span>
                  <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom footer rail indicator */}
        <div className="mx-auto mt-8 flex w-full max-w-[1440px] items-center justify-between px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f0ece3]/40 sm:px-8">
          <span>{lang === 'en' ? 'Click any plate for system breakdown & source' : '各カードをクリックして構成・GitHubを表示'}</span>
          <span>LOCAL / OPEN-SOURCE BUILDS</span>
        </div>
      </div>

      {/* Slide-over Monograph Case Study Drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] flex justify-end bg-black/70 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-[#0e0e0d]/20 bg-[#f0ece3] text-[#0e0e0d] shadow-2xl"
              role="dialog"
              aria-modal="true"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#0e0e0d]/15 bg-[#f0ece3]/95 px-6 py-4 backdrop-blur-md">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#d9381e]">
                  {selected.year} · {selected.featured ? 'RÉSUMÉ PICK' : 'ARCHIVE BUILD'}
                </span>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="inline-flex h-8 w-8 items-center justify-center border border-[#0e0e0d]/25 transition-colors hover:bg-[#0e0e0d] hover:text-[#f0ece3]"
                  aria-label="Close drawer"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="flex-1 p-6 sm:p-10">
                <h3 className="font-editorial text-4xl leading-[1.04] sm:text-5xl">
                  {selected.title}
                </h3>
                <p className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-[#d9381e]">
                  {selected.subtitle[lang]}
                </p>

                <p className="mt-6 text-sm leading-relaxed text-[#3a3936] sm:text-base">
                  {selected.details[lang]}
                </p>

                <div className="mt-8 border-t border-[#0e0e0d]/15 pt-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6c6a64]">
                    {lang === 'en' ? 'System Flow' : 'システム構成'}
                  </p>
                  <ol className="mt-4 divide-y divide-[#0e0e0d]/15 border-y border-[#0e0e0d]/15">
                    {selected.architecture[lang].map((step, i) => (
                      <li key={i} className="flex items-start gap-4 py-3.5 text-sm">
                        <span className="font-mono text-xs font-semibold text-[#d9381e]">
                          0{i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                  {selected.tech.map((t) => (
                    <span
                      key={t}
                      className="border border-[#0e0e0d]/25 px-2.5 py-1 font-mono text-[11px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-3">
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#0e0e0d] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#f0ece3] transition-colors hover:bg-[#d9381e]"
                  >
                    <Github size={15} />
                    <span>View Source on GitHub</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
