'use client';

import { useEffect, useRef, useState } from 'react';
import {
  EXPERIENCES,
  JAPANESE_MILESTONES,
  PROFILE,
  PROJECTS,
  RESUME_DOCS,
  SKILL_GROUPS,
} from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';
import type { SceneMode } from '@/components/v3/TerrainScene3D';

interface TermEntry {
  id: number;
  command: string;
  lines: { text: string; tone?: 'lime' | 'cyan' | 'dim' | 'default'; href?: string }[];
}

const QUICK_CMDS = [
  'whoami',
  'experience',
  'projects',
  'skills',
  'japanese',
  'resume',
  'mode terrain',
  'mode tunnel',
  'clear',
];

export function InteractiveTerminal({
  onChangeMode,
}: {
  onChangeMode: (mode: SceneMode) => void;
}) {
  const { lang } = useLanguage();
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState<number>(-1);
  const nextId = useRef(2);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [entries, setEntries] = useState<TermEntry[]>([
    {
      id: 1,
      command: 'boot --profile saranragav',
      lines: [
        { text: 'SR-CONSOLE v3.0 ready. Interactive query engine online.', tone: 'lime' },
        {
          text: 'Type "help" or click a command chip below to inspect résumés, projects, or switch the live 3D mode.',
          tone: 'dim',
        },
      ],
    },
  ]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    const lower = cmd.toLowerCase();

    setHistory((prev) => [cmd, ...prev]);
    setHistIdx(-1);

    if (lower === 'clear') {
      setEntries([]);
      setInput('');
      return;
    }

    let lines: TermEntry['lines'] = [];

    if (lower === 'help') {
      lines = [
        { text: 'Available commands:', tone: 'cyan' },
        { text: '  whoami       — Summary & availability' },
        { text: '  experience   — Value Health & Codtechit roles' },
        { text: '  projects     — Core résumé builds + full index' },
        { text: '  skills       — Languages, AI/LLM, Backend, ML' },
        { text: '  japanese     — JLPT N5/N4 & Japan track' },
        { text: '  resume       — Direct links to all 3 PDFs' },
        { text: '  contact      — Email, Phone, GitHub, LinkedIn' },
        { text: '  mode <name>  — Switch 3D hero: wave | terrain | tunnel' },
        { text: '  clear        — Clear console buffer' },
      ];
    } else if (lower === 'whoami') {
      lines = [
        { text: `${PROFILE.name} (${PROFILE.nameJa})`, tone: 'lime' },
        { text: PROFILE.headlineRole[lang], tone: 'cyan' },
        { text: PROFILE.availability[lang] },
        { text: PROFILE.heroSummary[lang], tone: 'dim' },
      ];
    } else if (lower === 'experience') {
      lines = EXPERIENCES.flatMap((e) => [
        { text: `■ ${e.company} — ${e.role[lang]} (${e.period[lang]})`, tone: 'lime' as const },
        ...e.highlights.map((h) => ({ text: `  · ${h[lang]}` })),
      ]);
    } else if (lower === 'projects') {
      lines = PROJECTS.map((p) => ({
        text: `  [${p.featured ? '★' : '·'}] ${p.title} (${p.year}) — ${p.subtitle[lang]}`,
        tone: p.featured ? ('lime' as const) : ('default' as const),
        href: p.github,
      }));
    } else if (lower === 'skills') {
      lines = SKILL_GROUPS.map((g) => ({
        text: `${g.index} ${g.title[lang].padEnd(16)} :: ${g.skills.join(' · ')}`,
        tone: g.id === 'ai' ? ('lime' as const) : ('default' as const),
      }));
    } else if (lower === 'japanese' || lower === 'jp') {
      lines = JAPANESE_MILESTONES.map((m) => ({
        text: `  [${m.status === 'done' ? 'PASS' : m.status === 'current' ? 'WAIT' : 'NEXT'}] ${m.level} — ${m.label[lang]} (${m.date[lang]})`,
        tone: m.status === 'done' ? ('lime' as const) : ('cyan' as const),
      }));
    } else if (lower === 'resume' || lower === 'cv') {
      lines = RESUME_DOCS.map((d) => ({
        text: `  ↓ ${d.title[lang]} (${d.pages[lang]})`,
        tone: 'cyan' as const,
        href: d.href,
      }));
    } else if (lower === 'contact') {
      lines = [
        { text: `  Email    : ${PROFILE.email}`, tone: 'lime', href: `mailto:${PROFILE.email}` },
        { text: `  Phone    : ${PROFILE.phone}`, href: PROFILE.phoneHref },
        { text: `  GitHub   : ${PROFILE.githubDisplay}`, tone: 'cyan', href: PROFILE.github },
        { text: `  LinkedIn : ${PROFILE.linkedinDisplay}`, tone: 'cyan', href: PROFILE.linkedin },
      ];
    } else if (lower.startsWith('mode ')) {
      const m = lower.replace('mode ', '').trim();
      if (m === 'wave' || m === 'terrain' || m === 'tunnel') {
        onChangeMode(m);
        lines = [
          {
            text: `3D viewport switched → ${m.toUpperCase()}. Scroll up to inspect.`,
            tone: 'lime',
          },
        ];
      } else {
        lines = [
          { text: `Unknown mode "${m}". Try: mode wave | mode terrain | mode tunnel`, tone: 'dim' },
        ];
      }
    } else {
      lines = [
        {
          text: `command not found: "${cmd}". Type "help" for available commands.`,
          tone: 'dim',
        },
      ];
    }

    const id = nextId.current++;
    setEntries((prev) => [...prev, { id, command: cmd, lines }]);
    setInput('');
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      runCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (histIdx + 1 < history.length) {
        const next = histIdx + 1;
        setHistIdx(next);
        setInput(history[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx > 0) {
        const next = histIdx - 1;
        setHistIdx(next);
        setInput(history[next]);
      } else {
        setHistIdx(-1);
        setInput('');
      }
    }
  };

  return (
    <div className="bracket-frame console-panel overflow-hidden">
      {/* Terminal Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0a0f18] px-4 py-2.5 font-mono text-[11px]">
        <div className="flex items-center gap-2 text-[#92a0b4]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#b8ff2c]" />
          <span className="text-[#e8eef6]">saranragav@field-console</span>
          <span>:~</span>
        </div>
        <span className="text-[10px] uppercase tracking-[0.16em] text-[#596579]">
          INTERACTIVE SHELL · CLICK OR TYPE
        </span>
      </div>

      {/* Quick command chips */}
      <div className="flex flex-wrap gap-1.5 border-b border-white/10 bg-[#0c121e] px-4 py-2.5">
        {QUICK_CMDS.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => runCommand(c)}
            className="border border-white/12 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#92a0b4] transition-colors hover:border-[#b8ff2c]/60 hover:text-[#b8ff2c]"
          >
            $ {c}
          </button>
        ))}
      </div>

      {/* Output Buffer */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="h-[300px] overflow-y-auto px-4 py-4 font-mono text-xs leading-6 sm:px-5"
      >
        {entries.map((entry) => (
          <div key={entry.id} className="mb-4 last:mb-0">
            <p className="text-[#b8ff2c]">
              <span className="text-[#596579]">$ </span>
              {entry.command}
            </p>
            <div className="mt-1 space-y-0.5 pl-2">
              {entry.lines.map((line, i) => {
                const colorClass =
                  line.tone === 'lime'
                    ? 'text-[#b8ff2c]'
                    : line.tone === 'cyan'
                      ? 'text-[#38bdf8]'
                      : line.tone === 'dim'
                        ? 'text-[#596579]'
                        : 'text-[#e8eef6]/85';
                if (line.href) {
                  return (
                    <a
                      key={i}
                      href={line.href}
                      target={line.href.startsWith('http') || line.href.endsWith('.pdf') ? '_blank' : undefined}
                      rel={line.href.startsWith('http') || line.href.endsWith('.pdf') ? 'noopener noreferrer' : undefined}
                      className={`block underline decoration-white/20 underline-offset-4 hover:text-[#b8ff2c] ${colorClass}`}
                    >
                      {line.text}
                    </a>
                  );
                }
                return (
                  <p key={i} className={`whitespace-pre-wrap break-words ${colorClass}`}>
                    {line.text}
                  </p>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Active Input Line */}
      <div className="flex items-center gap-2 border-t border-white/10 bg-[#090d16] px-4 py-3 font-mono text-xs sm:px-5">
        <span className="text-[#b8ff2c]">$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="help, projects, japanese, mode tunnel..."
          className="w-full bg-transparent text-[#e8eef6] placeholder-[#596579] focus:outline-none"
          aria-label="Interactive portfolio terminal input"
        />
        <span className="cursor-blink inline-block h-4 w-2 shrink-0 bg-[#b8ff2c]" />
      </div>
    </div>
  );
}
