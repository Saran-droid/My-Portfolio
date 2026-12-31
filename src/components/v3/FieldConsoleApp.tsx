'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  Terminal,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  JAPANESE_MILESTONES,
  METRICS,
  PIPELINE_STAGES,
  PROFILE,
  PROJECTS,
  RESUME_DOCS,
  SKILL_GROUPS,
  SPOKEN_LANGUAGES,
  type ProjectItem,
} from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';
import { TerrainScene3D, type SceneMode } from '@/components/v3/TerrainScene3D';
import { InteractiveTerminal } from '@/components/v3/InteractiveTerminal';
import { TiltCard } from '@/components/v3/TiltCard';

const SCENE_MODES: { key: SceneMode; label: string }[] = [
  { key: 'wave', label: '01 WAVE' },
  { key: 'terrain', label: '02 TERRAIN' },
  { key: 'tunnel', label: '03 TUNNEL' },
];

export function FieldConsoleApp() {
  const { lang, setLang } = useLanguage();
  const [sceneMode, setSceneMode] = useState<SceneMode>('wave');
  const [filter, setFilter] = useState<'all' | 'featured' | 'agents' | 'rag'>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState('');
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);

  // Global Cmd/Ctrl + K command palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === 'featured') return p.featured;
    if (filter === 'agents') return p.category === 'agents';
    if (filter === 'rag') return p.category === 'rag';
    return true;
  });

  const copyVal = async (key: 'email' | 'phone', val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(key);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const paletteActions = [
    { label: 'Jump → Hero / 3D Viewport', href: '#hero', kind: 'NAV' },
    { label: 'Jump → Interactive Terminal', href: '#console', kind: 'NAV' },
    { label: 'Jump → Project Modules (08)', href: '#modules', kind: 'NAV' },
    { label: 'Jump → Experience Rack', href: '#experience', kind: 'NAV' },
    { label: 'Jump → Japan Track (JLPT)', href: '#tokyo', kind: 'NAV' },
    { label: 'Jump → Résumé PDFs & Contact', href: '#resumes', kind: 'NAV' },
    { label: '3D Mode → Neural Wave Mesh', action: () => setSceneMode('wave'), kind: '3D' },
    { label: '3D Mode → Topographic Terrain', action: () => setSceneMode('terrain'), kind: '3D' },
    { label: '3D Mode → Routing Ring Tunnel', action: () => setSceneMode('tunnel'), kind: '3D' },
    { label: 'Switch Language → English', action: () => setLang('en'), kind: 'LANG' },
    { label: 'Switch Language → 日本語', action: () => setLang('ja'), kind: 'LANG' },
    ...RESUME_DOCS.map((d) => ({
      label: `Download → ${d.title.en}`,
      href: d.href,
      download: d.filename,
      kind: 'PDF',
    })),
  ].filter((a) => a.label.toLowerCase().includes(paletteQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-[#080b12] pb-28 text-[#e8eef6]">
      {/* ── Top Hardware Telemetry Bar ─────────────────────────────── */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#080b12]/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <a href="#hero" className="flex items-center gap-2.5 font-mono text-xs">
            <span className="inline-flex h-7 w-7 items-center justify-center bg-[#b8ff2c] font-bold text-[#080b12]">
              SR
            </span>
            <span className="tracking-[0.1em] text-[#e8eef6]">FIELD_CONSOLE // V3</span>
          </a>

          <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#92a0b4] md:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#b8ff2c] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b8ff2c]" />
            </span>
            <span>{PROFILE.availability[lang]}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-1.5 border border-white/15 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[10px] text-[#92a0b4] transition-colors hover:border-[#b8ff2c]/60 hover:text-[#b8ff2c]"
            >
              <Command size={11} />
              <span>K</span>
            </button>

            <div className="flex border border-white/15 font-mono text-[10px]">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 transition-colors ${
                  lang === 'en' ? 'bg-[#b8ff2c] font-bold text-[#080b12]' : 'text-[#92a0b4] hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('ja')}
                className={`px-2.5 py-1 transition-colors ${
                  lang === 'ja' ? 'bg-[#b8ff2c] font-bold text-[#080b12]' : 'text-[#92a0b4] hover:text-white'
                }`}
              >
                JP
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── HERO: Full-Bleed Switchable 3D WebGL Field ─────────────── */}
      <section
        id="hero"
        className="blueprint-grid relative flex min-h-[92vh] items-center overflow-hidden border-b border-white/10 pt-14"
      >
        <TerrainScene3D mode={sceneMode} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080b12]/45 via-transparent to-[#080b12]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-5 inline-flex items-center gap-2 border border-[#b8ff2c]/40 bg-[#b8ff2c]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#b8ff2c]">
                <span>SYS.READY</span>
                <span className="text-white/40">|</span>
                <span>{PROFILE.name} ({PROFILE.nameJa})</span>
              </div>

              <h1
                className="font-bold tracking-tight text-[#e8eef6]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {lang === 'en' ? (
                  <>
                    <span className="block text-[clamp(2.8rem,7.2vw,6.2rem)] leading-[0.94]">
                      GEN AI
                    </span>
                    <span className="block text-[clamp(2.8rem,7.2vw,6.2rem)] leading-[0.94] text-[#b8ff2c]">
                      ENGINEER.
                    </span>
                  </>
                ) : (
                  <span className="block text-[clamp(2.2rem,5.2vw,4.5rem)] leading-[1.15]">
                    生成AI <span className="text-[#b8ff2c]">エンジニア。</span>
                  </span>
                )}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#b6c2d4] sm:text-lg">
                {PROFILE.heroSummary[lang]}
              </p>

              {/* 3D Viewport Live Mode Switcher */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#console"
                  className="inline-flex items-center gap-2 bg-[#b8ff2c] px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#080b12] transition-transform hover:-translate-y-0.5"
                >
                  <Terminal size={14} />
                  <span>{lang === 'en' ? 'Open Terminal' : 'ターミナルを開く'}</span>
                </a>
                <a
                  href="#resumes"
                  className="inline-flex items-center gap-2 border border-white/25 bg-[#0e1420]/70 px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#e8eef6] backdrop-blur-sm transition-colors hover:border-[#b8ff2c] hover:text-[#b8ff2c]"
                >
                  <Download size={14} />
                  <span>{lang === 'en' ? 'EN / JP Résumés' : '応募書類 PDF'}</span>
                </a>
              </div>
            </div>

            {/* Right Compact Operator ID + 3D Mode Switcher */}
            <div className="space-y-3 lg:col-span-4">
              <div className="bracket-frame console-panel p-4 backdrop-blur-md">
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-[#b8ff2c]/40 bg-[#080b12]">
                    <Image
                      src="/profile.jpg"
                      alt={PROFILE.name}
                      fill
                      sizes="80px"
                      priority
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0 font-mono text-[11px]">
                    <p className="text-[#b8ff2c]">OPERATOR // 2026</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#e8eef6]">{PROFILE.name}</p>
                    <p className="mt-1 text-[#92a0b4]">LangGraph · RAG · MCP</p>
                    <p className="text-[#38bdf8]">IND / Remote / Japan</p>
                  </div>
                </div>
              </div>

              <div className="console-panel flex items-center justify-between gap-2 p-2 backdrop-blur-md">
                <span className="pl-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#92a0b4]">
                  3D VIEW
                </span>
                <div className="flex gap-1">
                  {SCENE_MODES.map((m) => (
                    <button
                      key={m.key}
                      type="button"
                      onClick={() => setSceneMode(m.key)}
                      className={`px-2.5 py-1.5 font-mono text-[10px] transition-colors ${
                        sceneMode === m.key
                          ? 'bg-[#b8ff2c] font-bold text-[#080b12]'
                          : 'border border-white/10 text-[#92a0b4] hover:text-white'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Live Metrics Strip ─────────────────────────────────────── */}
      <section className="border-b border-white/10 bg-[#0a0f18]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-4 sm:divide-y-0">
          {METRICS.map((m) => (
            <div key={m.value} className="px-5 py-6 sm:px-7">
              <p className="font-mono text-3xl font-semibold text-[#b8ff2c] sm:text-4xl">
                {m.value}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[#e8eef6]">
                {m.label[lang]}
              </p>
              <p className="mt-0.5 text-xs text-[#92a0b4]">{m.detail[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Interactive Terminal Console ───────────────────────────── */}
      <section id="console" className="border-b border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#b8ff2c]">
                {'// 01. INTERACTIVE_SHELL'}
              </p>
              <h2
                className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {lang === 'en' ? 'Query my profile live.' : 'ターミナルでプロフィールを検索。'}
              </h2>
            </div>
            <p className="font-mono text-xs text-[#92a0b4]">
              {lang === 'en'
                ? 'Try "mode terrain" or press ⌘K / Ctrl+K anywhere'
                : '「mode terrain」や Ctrl+K コマンドパレットを試せます'}
            </p>
          </div>

          <InteractiveTerminal onChangeMode={setSceneMode} />

          {/* Compact 5-Stage Pipeline Readout Bar */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {PIPELINE_STAGES.map((stage) => (
              <div key={stage.id} className="console-panel p-4">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#38bdf8]">
                  <span>STG_{stage.index}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#b8ff2c]" />
                </div>
                <p className="mt-2 text-sm font-semibold text-[#e8eef6]">{stage.label[lang]}</p>
                <p className="mt-1 font-mono text-[11px] text-[#92a0b4]">{stage.shortRole[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Project Modules (3D Perspective Tilt Grid) ─────────────── */}
      <section id="modules" className="blueprint-grid border-b border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#b8ff2c]">
                {'// 02. PROJECT_MODULES'}
              </p>
              <h2
                className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {lang === 'en' ? 'Built Systems (08)' : '開発システム一覧 (08)'}
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
              {(
                [
                  ['all', 'ALL (8)'],
                  ['featured', 'RÉSUMÉ (3)'],
                  ['agents', 'AGENTS/MCP'],
                  ['rag', 'RAG/NLP'],
                ] as const
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setFilter(k)}
                  className={`border px-3 py-1.5 transition-colors ${
                    filter === k
                      ? 'border-[#b8ff2c] bg-[#b8ff2c] font-bold text-[#080b12]'
                      : 'border-white/15 bg-[#0e1420] text-[#92a0b4] hover:text-white'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {filteredProjects.map((project, idx) => (
              <TiltCard
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`console-panel group flex cursor-pointer flex-col justify-between p-5 transition-colors hover:border-[#b8ff2c]/60 ${
                  project.featured && filter === 'all' ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#38bdf8]">MOD-0{idx + 1} · {project.year}</span>
                    {project.featured && (
                      <span className="border border-[#b8ff2c]/40 bg-[#b8ff2c]/10 px-2 py-0.5 text-[#b8ff2c]">
                        ★ RÉSUMÉ
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-xl font-bold tracking-tight text-[#e8eef6] group-hover:text-[#b8ff2c]">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-[#38bdf8]">
                    {project.subtitle[lang]}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#92a0b4]">
                    {project.summary[lang]}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#b6c2d4]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#92a0b4] group-hover:text-[#b8ff2c]">
                    <span>{lang === 'en' ? 'Inspect Spec' : '詳細を見る'}</span>
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Experience Rack ────────────────────────────────────────── */}
      <section id="experience" className="border-b border-white/10 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#b8ff2c]">
            {'// 03. EXPERIENCE_RACK'}
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {lang === 'en' ? 'Work History' : '職務経歴'}
          </h2>

          <div className="mt-10 space-y-5">
            {EXPERIENCES.map((exp, idx) => (
              <div key={exp.id} className="bracket-frame console-panel grid gap-6 p-6 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <span className="font-mono text-[10px] text-[#38bdf8]">
                    UNIT-0{idx + 1} · {exp.period[lang]}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-[#e8eef6]">{exp.company}</h3>
                  <p className="mt-1 font-mono text-xs text-[#b8ff2c]">{exp.role[lang]}</p>
                  <p className="mt-1 text-xs text-[#92a0b4]">
                    {exp.location[lang]} · {exp.type[lang]}
                  </p>
                  {exp.metricBadge && (
                    <div className="mt-4 inline-flex border border-[#b8ff2c]/50 bg-[#b8ff2c]/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#b8ff2c]">
                      {exp.metricBadge[lang]}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-8">
                  <ul className="space-y-3">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex gap-3 text-sm leading-relaxed text-[#cbd5e1]">
                        <span className="mt-0.5 font-mono text-xs text-[#b8ff2c]">
                          0{i + 1}
                        </span>
                        <span>{h[lang]}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#92a0b4]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Stack Matrix */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((g) => (
              <div key={g.id} className="console-panel p-5">
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="font-semibold text-[#e8eef6]">{g.title[lang]}</span>
                  <span className="text-[#b8ff2c]">{g.index}</span>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {g.skills.map((s) => (
                    <span
                      key={s}
                      className="border border-white/10 bg-[#080b12] px-2 py-1 font-mono text-[10px] text-[#cbd5e1]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tokyo Track (Subway / Departure Board Aesthetic) ───────── */}
      <section id="tokyo" className="border-b border-white/10 bg-[#0a0f18] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Departure Board */}
            <div className="bracket-frame overflow-hidden border border-[#b8ff2c]/40 bg-[#080b12] p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className="text-[#b8ff2c]">{'// TOKYO_TRACK · 日本就業ライン'}</span>
                <span className="text-[#38bdf8]">LINE JP-01</span>
              </div>
              <h2
                className="mt-3 text-3xl font-bold sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {lang === 'en' ? 'Languages & JLPT Transit.' : '語学・日本語資格ルート。'}
              </h2>

              {/* Animated rail line */}
              <div className="relative mt-6 h-0.5 w-full overflow-hidden bg-white/10">
                <div className="animate-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-[#b8ff2c] to-transparent" />
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {JAPANESE_MILESTONES.map((m) => (
                  <div
                    key={m.level}
                    className={`border p-4 font-mono ${
                      m.status === 'done'
                        ? 'border-[#b8ff2c] bg-[#b8ff2c]/12'
                        : m.status === 'current'
                          ? 'border-[#38bdf8]/60 bg-[#38bdf8]/10'
                          : 'border-dashed border-white/25 bg-white/[0.02]'
                    }`}
                  >
                    <p className="text-xs font-bold text-[#e8eef6]">{m.level}</p>
                    <p className="mt-1 text-[11px] text-[#b8ff2c]">
                      {m.status === 'done' ? 'PASSED' : m.status === 'current' ? 'AWAITING' : 'NEXT'}
                    </p>
                    <p className="mt-2 text-xs text-[#cbd5e1]">{m.label[lang]}</p>
                    <p className="mt-0.5 text-[10px] text-[#92a0b4]">{m.date[lang]}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 divide-y divide-white/10 border-t border-white/10 font-mono text-xs">
                {SPOKEN_LANGUAGES.map((l) => (
                  <div key={l.name.en} className="flex items-center justify-between py-2.5">
                    <span className="text-[#e8eef6]">{l.name[lang]}</span>
                    <span className="text-[#92a0b4]">{l.level[lang]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certs */}
            <div className="console-panel flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] text-[#38bdf8]">{'// EDUCATION'}</p>
                <h3 className="mt-3 text-2xl font-bold text-[#e8eef6]">{EDUCATION.degree[lang]}</h3>
                <p className="mt-1 text-sm text-[#92a0b4]">{EDUCATION.school}</p>
                <div className="mt-4 flex items-center justify-between border-y border-white/10 py-3 font-mono text-xs">
                  <span className="text-[#92a0b4]">{EDUCATION.period[lang]}</span>
                  <span className="font-bold text-[#b8ff2c]">CGPA {EDUCATION.cgpa}</span>
                </div>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#92a0b4]">
                  Verified Certifications
                </p>
                <ul className="mt-3 space-y-2.5 text-xs">
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.title} className="flex items-baseline justify-between gap-3">
                      <span className="text-[#e8eef6]">{c.title}</span>
                      <span className="shrink-0 font-mono text-[10px] text-[#596579]">
                        {c.issuer}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Résumé Pack & Contact ──────────────────────────────────── */}
      <section id="resumes" className="blueprint-grid py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#b8ff2c]">
            {'// 04. DOWNLOAD_DISPATCH'}
          </p>
          <h2
            className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {lang === 'en' ? 'Grab the right résumé.' : '応募書類をダウンロード。'}
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {RESUME_DOCS.map((doc) => (
              <div key={doc.id} className="console-panel flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#b8ff2c]">{doc.badge[lang]}</span>
                    <FileText size={14} className="text-[#596579]" />
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-[#e8eef6]">{doc.title[lang]}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#92a0b4]">
                    {doc.subtitle[lang]}
                  </p>
                  <p className="mt-3 font-mono text-[10px] text-[#596579]">{doc.pages[lang]}</p>
                </div>

                <div className="mt-6 flex gap-2">
                  <a
                    href={doc.href}
                    download={doc.filename}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 bg-[#b8ff2c] px-4 py-2.5 font-mono text-[11px] font-bold uppercase text-[#080b12] transition-colors hover:bg-white"
                  >
                    <Download size={13} />
                    <span>PDF</span>
                  </a>
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center border border-white/20 px-3 py-2.5 text-[#e8eef6] transition-colors hover:border-[#b8ff2c] hover:text-[#b8ff2c]"
                    aria-label={`Open ${doc.title.en}`}
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="console-panel flex items-center justify-between gap-2 p-4">
              <div className="min-w-0">
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#596579]">
                  <Mail size={11} className="text-[#b8ff2c]" /> EMAIL
                </span>
                <a href={`mailto:${PROFILE.email}`} className="mt-1 block truncate text-xs font-semibold hover:text-[#b8ff2c]">
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyVal('email', PROFILE.email)}
                className="border border-white/15 p-2 text-[#92a0b4] hover:text-[#b8ff2c]"
                aria-label="Copy email"
              >
                {copied === 'email' ? <Check size={13} className="text-[#b8ff2c]" /> : <Copy size={13} />}
              </button>
            </div>

            <div className="console-panel flex items-center justify-between gap-2 p-4">
              <div className="min-w-0">
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#596579]">
                  <Phone size={11} className="text-[#b8ff2c]" /> PHONE
                </span>
                <a href={PROFILE.phoneHref} className="mt-1 block font-mono text-xs font-semibold hover:text-[#b8ff2c]">
                  {PROFILE.phone}
                </a>
              </div>
              <button
                type="button"
                onClick={() => copyVal('phone', PROFILE.phone)}
                className="border border-white/15 p-2 text-[#92a0b4] hover:text-[#b8ff2c]"
                aria-label="Copy phone"
              >
                {copied === 'phone' ? <Check size={13} className="text-[#b8ff2c]" /> : <Copy size={13} />}
              </button>
            </div>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="console-panel flex items-center justify-between p-4 hover:border-[#b8ff2c]/50"
            >
              <div>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#596579]">
                  <Github size={11} className="text-[#b8ff2c]" /> GITHUB
                </span>
                <span className="mt-1 block text-xs font-semibold">{PROFILE.githubDisplay}</span>
              </div>
              <ArrowUpRight size={14} className="text-[#92a0b4]" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="console-panel flex items-center justify-between p-4 hover:border-[#b8ff2c]/50"
            >
              <div>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#596579]">
                  <Linkedin size={11} className="text-[#b8ff2c]" /> LINKEDIN
                </span>
                <span className="mt-1 block truncate text-xs font-semibold">{PROFILE.linkedinDisplay}</span>
              </div>
              <ArrowUpRight size={14} className="text-[#92a0b4]" />
            </a>
          </div>
        </div>
      </section>

      {/* ── Floating Bottom Command Dock ───────────────────────────── */}
      <nav
        aria-label="Floating console dock"
        className="fixed inset-x-0 bottom-5 z-40 flex justify-center px-3"
      >
        <div className="flex items-center gap-1 border border-white/15 bg-[#0c121e]/90 p-1.5 font-mono text-[10px] uppercase tracking-wider shadow-2xl shadow-black/70 backdrop-blur-lg">
          {[
            ['#hero', '3D'],
            ['#console', 'CLI'],
            ['#modules', 'MODS'],
            ['#experience', 'EXP'],
            ['#tokyo', 'JP'],
            ['#resumes', 'PDF'],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="px-3 py-2 text-[#92a0b4] transition-all hover:-translate-y-0.5 hover:bg-white/[0.08] hover:text-[#b8ff2c]"
            >
              {label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="ml-1 inline-flex items-center gap-1 bg-[#b8ff2c] px-3 py-2 font-bold text-[#080b12] transition-colors hover:bg-white"
          >
            <Command size={11} />
            <span>K</span>
          </button>
        </div>
      </nav>

      {/* ── Project Spec Modal ─────────────────────────────────────── */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="bracket-frame console-panel max-h-[86vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs text-[#38bdf8]">
                  {selectedProject.year} {'//'} {selectedProject.subtitle[lang]}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="border border-white/15 p-1.5 text-[#92a0b4] hover:border-[#b8ff2c] hover:text-[#b8ff2c]"
                  aria-label="Close modal"
                >
                  <X size={15} />
                </button>
              </div>
              <h3
                className="mt-5 text-3xl font-bold text-[#e8eef6]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#b6c2d4]">
                {selectedProject.details[lang]}
              </p>
              <ol className="mt-6 space-y-2">
                {selectedProject.architecture[lang].map((step, i) => (
                  <li
                    key={i}
                    className="flex gap-3 border border-white/10 bg-[#080b12]/80 px-4 py-3 text-xs text-[#e8eef6]"
                  >
                    <span className="font-mono font-bold text-[#b8ff2c]">0{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {selectedProject.tech.map((t) => (
                  <span
                    key={t}
                    className="border border-white/12 px-2 py-1 font-mono text-[10px] text-[#92a0b4]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 bg-[#b8ff2c] px-5 py-2.5 font-mono text-xs font-bold uppercase text-[#080b12] hover:bg-white"
              >
                <Github size={14} />
                <span>View Source</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Command Palette (⌘K / Ctrl+K) ──────────────────────────── */}
      <AnimatePresence>
        {paletteOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPaletteOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 p-4 pt-24 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="bracket-frame console-panel w-full max-w-lg overflow-hidden"
            >
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3 font-mono text-xs">
                <Command size={14} className="text-[#b8ff2c]" />
                <input
                  autoFocus
                  type="text"
                  value={paletteQuery}
                  onChange={(e) => setPaletteQuery(e.target.value)}
                  placeholder="Jump to section, switch 3D mode, download PDF..."
                  className="w-full bg-transparent text-[#e8eef6] placeholder-[#596579] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  className="text-[#596579] hover:text-white"
                >
                  ESC
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-white/5">
                {paletteActions.map((act) => {
                  const content = (
                    <div className="flex w-full items-center justify-between px-4 py-3 text-left font-mono text-xs text-[#cbd5e1] transition-colors hover:bg-[#b8ff2c]/10 hover:text-[#b8ff2c]">
                      <span>{act.label}</span>
                      <span className="border border-white/15 px-1.5 py-0.5 text-[9px] text-[#92a0b4]">
                        {act.kind}
                      </span>
                    </div>
                  );
                  if ('href' in act && act.href) {
                    return (
                      <a
                        key={act.label}
                        href={act.href}
                        download={'download' in act ? act.download : undefined}
                        onClick={() => setPaletteOpen(false)}
                        className="block"
                      >
                        {content}
                      </a>
                    );
                  }
                  return (
                    <button
                      key={act.label}
                      type="button"
                      onClick={() => {
                        if ('action' in act && act.action) act.action();
                        setPaletteOpen(false);
                      }}
                      className="block w-full"
                    >
                      {content}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
