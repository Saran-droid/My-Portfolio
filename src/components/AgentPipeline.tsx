'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Terminal } from 'lucide-react';
import { PIPELINE_STAGES, UI } from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';

export default function AgentPipeline() {
  const { lang } = useLanguage();
  const [activeId, setActiveId] = useState(PIPELINE_STAGES[0].id);
  const activeStage = PIPELINE_STAGES.find((s) => s.id === activeId) ?? PIPELINE_STAGES[0];

  return (
    <section
      id="architecture"
      className="border-b border-zinc-200/80 py-20 sm:py-28 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-400">
            {UI.pipeline.eyebrow[lang]}
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-white">
            {UI.pipeline.title[lang]}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            {UI.pipeline.subtitle[lang]}
          </p>
        </div>

        {/* Interactive Node Graph Selector */}
        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PIPELINE_STAGES.map((stage, idx) => {
            const isActive = stage.id === activeId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                className={`group relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                  isActive
                    ? 'border-emerald-500/70 bg-emerald-500/8 shadow-sm dark:border-emerald-400/60 dark:bg-emerald-400/10'
                    : 'border-zinc-200 bg-white hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-700'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`font-mono text-xs font-semibold ${
                      isActive
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-zinc-400 dark:text-zinc-500'
                    }`}
                  >
                    {stage.index}
                  </span>
                  {idx < PIPELINE_STAGES.length - 1 && (
                    <ArrowRight
                      size={13}
                      className="hidden text-zinc-300 lg:block dark:text-zinc-700"
                    />
                  )}
                </div>
                <p className="mt-3 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  {stage.label[lang]}
                </p>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  {stage.shortRole[lang]}
                </p>
                {isActive && (
                  <motion.div
                    layoutId="pipeline-active-indicator"
                    className="absolute inset-x-4 bottom-0 h-0.5 rounded-full bg-emerald-500 dark:bg-emerald-400"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Panel */}
        <div className="surface-card mt-6 overflow-hidden rounded-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeStage.id}-${lang}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                  <span>STEP {activeStage.index}</span>
                  <span className="text-zinc-300 dark:text-zinc-700">/</span>
                  <span>{activeStage.shortRole[lang]}</span>
                </div>

                <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  {activeStage.title[lang]}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
                  {activeStage.description[lang]}
                </p>

                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-emerald-500/25 bg-emerald-500/6 px-4 py-3 text-sm dark:border-emerald-400/20 dark:bg-emerald-400/8">
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400"
                  />
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      {UI.pipeline.impactLabel[lang]}
                    </span>
                    <p className="mt-0.5 font-medium text-zinc-900 dark:text-zinc-100">
                      {activeStage.impact[lang]}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {activeStage.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Clean code/flow preview panel */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-200 shadow-lg">
                  <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
                      <Terminal size={12} className="text-emerald-400" />
                      <span>pipeline_{activeStage.id}.py</span>
                    </div>
                    <div className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                      <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                    </div>
                  </div>
                  <pre className="overflow-x-auto p-5 font-mono text-xs leading-6 text-zinc-300">
                    <code>{activeStage.snippet}</code>
                  </pre>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
