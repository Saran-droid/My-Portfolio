'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, Layers, X } from 'lucide-react';
import { PROJECTS, UI, type ProjectItem } from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';
import { ProjectDiagram } from '@/components/ProjectDiagram';

type FilterKey = 'featured' | 'agents' | 'rag' | 'all';

export default function Projects() {
  const { lang } = useLanguage();
  const [filter, setFilter] = useState<FilterKey>('featured');
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    if (selected) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selected]);

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'featured') return p.featured;
    if (filter === 'agents') return p.category === 'agents';
    if (filter === 'rag') return p.category === 'rag';
    return true;
  });

  const filters: { key: FilterKey; label: string }[] = [
    { key: 'featured', label: UI.projects.filters.featured[lang] },
    { key: 'agents', label: UI.projects.filters.agents[lang] },
    { key: 'rag', label: UI.projects.filters.rag[lang] },
    { key: 'all', label: UI.projects.filters.all[lang] },
  ];

  return (
    <section
      id="projects"
      className="border-b border-zinc-200/80 py-20 sm:py-28 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
              {UI.projects.eyebrow[lang]}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
              {UI.projects.title[lang]}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {UI.projects.subtitle[lang]}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 rounded-full border border-zinc-200 bg-zinc-100/80 p-1 self-start md:self-end dark:border-zinc-800 dark:bg-zinc-900">
            {filters.map((item) => {
              const active = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setFilter(item.key)}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-zinc-950 text-white dark:bg-emerald-400 dark:text-zinc-950'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="surface-card group flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-zinc-950/5 dark:hover:border-emerald-400/40 dark:hover:shadow-black/40"
              >
                <ProjectDiagram type={project.diagramType} />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                      {project.year}
                    </span>
                    {project.featured && (
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
                        {UI.projects.resumePick[lang]}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {project.subtitle[lang]}
                  </p>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.summary[lang]}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-zinc-200 pt-4 dark:border-zinc-800">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-zinc-300 bg-white px-3 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:border-emerald-500 hover:text-emerald-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-emerald-400 dark:hover:text-emerald-300"
                    >
                      <Layers size={13} />
                      <span>{UI.projects.viewDetails[lang]}</span>
                    </button>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 p-2 text-zinc-700 transition-colors hover:border-zinc-900 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-500 dark:hover:text-white"
                      aria-label={`${project.title} GitHub`}
                      title={UI.projects.code[lang]}
                    >
                      <Github size={15} />
                    </a>

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 rounded-xl bg-zinc-950 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-600 dark:bg-emerald-400 dark:text-zinc-950 dark:hover:bg-emerald-300"
                        title={UI.projects.demo[lang]}
                      >
                        <span>Demo</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case-Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="surface-card max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-zinc-200 bg-white/95 px-6 py-4 backdrop-blur-md dark:border-zinc-800 dark:bg-[#111114]/95">
                <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <span>{selected.year}</span>
                  <span>·</span>
                  <span>{selected.subtitle[lang]}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-colors hover:border-zinc-900 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-400 dark:hover:text-white"
                  aria-label="Close details"
                >
                  <X size={15} />
                </button>
              </div>

              <ProjectDiagram type={selected.diagramType} />

              <div className="p-6 sm:p-8">
                <h3
                  id="project-modal-title"
                  className="text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
                >
                  {selected.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                  {selected.details[lang]}
                </p>

                <div className="mt-6">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    {UI.projects.archHeading[lang]}
                  </h4>
                  <ol className="mt-3 space-y-2.5">
                    {selected.architecture[lang].map((step, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-zinc-50/80 px-4 py-3 text-sm text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200"
                      >
                        <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          0{i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {selected.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-600 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-emerald-400"
                  >
                    <Github size={15} />
                    <span>{UI.projects.code[lang]}</span>
                  </a>
                  {selected.demo && (
                    <a
                      href={selected.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:border-emerald-400/40 dark:text-emerald-300"
                    >
                      <span>{UI.projects.demo[lang]}</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
