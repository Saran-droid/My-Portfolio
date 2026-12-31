'use client';

import Image from 'next/image';
import { METRICS, PROFILE } from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';
import { AgentGraphCanvas } from '@/components/lab/AgentGraphCanvas';

export function LabAboutAndGraph() {
  const { lang } = useLanguage();

  return (
    <section id="lab" className="relative border-b border-[#0e0e0d]/15 bg-[#f0ece3] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Section index header */}
        <div className="flex items-baseline justify-between border-b border-[#0e0e0d] pb-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#d9381e]">
            {lang === 'en' ? '01 / Field Notes & Architecture Lab' : '01 / プロフィール・設計ラボ'}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6c6a64]">
            COIMBATORE → TOKYO
          </span>
        </div>

        {/* Asymmetric editorial bio + portrait + stat monument */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Portrait with editorial duotone -> color hover reveal */}
          <div className="lg:col-span-3">
            <div
              data-cursor="INFO"
              className="group relative aspect-[4/5] w-full overflow-hidden border border-[#0e0e0d]/25 bg-[#0e0e0d]"
            >
              <Image
                src="/profile.jpg"
                alt={PROFILE.name}
                fill
                sizes="(max-width: 1024px) 100vw, 25vw"
                className="object-cover object-top grayscale contrast-110 transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-[#0e0e0d]/80 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f0ece3]">
                <span>{PROFILE.name}</span>
                <span className="text-[#d9381e]">● ’26</span>
              </div>
            </div>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#6c6a64]">
              {lang === 'en' ? 'Hover to reveal color' : 'ホバーでカラー表示'}
            </p>
          </div>

          {/* Editorial copy + monumental metric */}
          <div className="lg:col-span-9">
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-8">
                <h2 className="font-editorial text-4xl leading-[1.04] tracking-tight text-[#0e0e0d] sm:text-6xl">
                  {lang === 'en' ? (
                    <>
                      Turning brittle 10-hour manual workflows into{' '}
                      <em className="text-[#d9381e]">quiet, self-correcting</em> pipelines.
                    </>
                  ) : (
                    <>
                      10時間以上の手作業を、<em className="text-[#d9381e]">静かで自律的な</em>
                      パイプラインへ。
                    </>
                  )}
                </h2>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#3a3936] sm:text-base">
                  {lang === 'en'
                    ? 'Over an 8-month Gen AI internship at Value Health Inc., I built Playwright acquisition pipelines across ~15 healthcare payers, hierarchical LangGraph agents that inspect browser network traces to repair extraction scripts, and FastAPI/Docker prototypes—handing off deployment-ready code to DevOps.'
                    : 'Value Health Inc. での約8か月間のインターンシップでは、医療関連企業約15社のデータ収集自動化（Playwright）、ネットワーク通信解析＋自己修正を行う階層型LangGraphエージェント、FastAPI / Dockerプロトタイプ開発を担当し、製品デモ向けのデプロイ可能なコードをDevOpsチームへ引き継ぎました。'}
                </p>
              </div>

              {/* Monumental single number callout */}
              <div className="flex flex-col justify-end border-t border-[#0e0e0d]/20 pt-5 md:col-span-4 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6c6a64]">
                  {lang === 'en' ? 'Headline Reduction' : '月次処理時間の削減率'}
                </span>
                <p className="font-editorial mt-1 text-7xl leading-none text-[#d9381e] sm:text-8xl">
                  ~85%
                </p>
                <p className="mt-2 font-mono text-xs text-[#0e0e0d]">
                  {lang === 'en' ? '10+ hrs → 1.5 hrs / month' : '10時間以上 → 1.5時間 / 月'}
                </p>
              </div>
            </div>

            {/* 4-column brutalist hairline metrics ledger */}
            <div className="mt-10 grid grid-cols-2 border-y border-[#0e0e0d]/20 sm:grid-cols-4">
              {METRICS.map((m, i) => (
                <div
                  key={m.value}
                  className={`py-5 ${i !== 0 ? 'sm:border-l sm:border-[#0e0e0d]/15 sm:pl-5' : ''} ${
                    i % 2 === 1 ? 'border-l border-[#0e0e0d]/15 pl-5 sm:border-l' : ''
                  } ${i >= 2 ? 'border-t border-[#0e0e0d]/15 sm:border-t-0' : ''}`}
                >
                  <p className="font-mono text-2xl font-semibold tracking-tight text-[#0e0e0d] sm:text-3xl">
                    {m.value}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#3a3936]">{m.label[lang]}</p>
                  <p className="mt-0.5 text-[11px] text-[#6c6a64]">{m.detail[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive 2D Draggable LangGraph Canvas Sandbox */}
        <div className="mt-16">
          <AgentGraphCanvas />
        </div>
      </div>
    </section>
  );
}
