'use client';

import {
  Bot,
  BookOpen,
  Database,
  FileText,
  GraduationCap,
  PhoneCall,
  Sprout,
  Stethoscope,
} from 'lucide-react';
import type { ProjectItem } from '@/data/portfolio';

const FLOW_CONFIG: Record<
  ProjectItem['diagramType'],
  { nodes: string[]; icon: typeof Bot }
> = {
  voice: {
    nodes: ['Twilio Call', 'Groq LLM', 'Postgres + SMS'],
    icon: PhoneCall,
  },
  mcp: {
    nodes: ['NL Query', 'MCP Router', 'SQL / CSV'],
    icon: Database,
  },
  agri: {
    nodes: ['Query', 'Classifier', 'Groq Advice'],
    icon: Sprout,
  },
  pharma: {
    nodes: ['Intent', 'RAG + SQL', 'Escalation'],
    icon: Stethoscope,
  },
  rag: {
    nodes: ['PDF Docs', 'ChromaDB', 'ReAct Loop'],
    icon: Bot,
  },
  notes: {
    nodes: ['Lecture PDF', 'Embeddings', 'Docker QA'],
    icon: FileText,
  },
  exam: {
    nodes: ['Bloom Level', 'Groq API', 'Paper Bank'],
    icon: GraduationCap,
  },
  books: {
    nodes: ['Mood Query', 'Vectors', 'Book Match'],
    icon: BookOpen,
  },
};

export function ProjectDiagram({ type }: { type: ProjectItem['diagramType'] }) {
  const { nodes, icon: Icon } = FLOW_CONFIG[type];

  return (
    <div className="bg-grid-subtle relative flex h-28 items-center justify-between overflow-hidden border-b border-zinc-200 px-4 dark:border-zinc-800">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/[0.06] via-transparent to-transparent" />

      <div className="relative z-10 flex w-full items-center justify-between gap-1.5">
        {nodes.map((node, idx) => (
          <div key={node} className="flex flex-1 items-center gap-1.5 min-w-0">
            <div
              className={`flex-1 truncate rounded-lg border px-2 py-2 text-center font-mono text-[10px] font-medium ${
                idx === 1
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-400/12 dark:text-emerald-300'
                  : 'border-zinc-200/90 bg-white/90 text-zinc-600 dark:border-zinc-700/80 dark:bg-zinc-900/90 dark:text-zinc-300'
              }`}
            >
              {idx === 1 && (
                <Icon
                  size={11}
                  className="mx-auto mb-1 text-emerald-600 dark:text-emerald-400"
                />
              )}
              <span className="block truncate">{node}</span>
            </div>
            {idx < nodes.length - 1 && (
              <span className="h-px w-2.5 shrink-0 bg-zinc-300 dark:bg-zinc-700" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
