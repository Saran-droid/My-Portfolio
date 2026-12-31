'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';
import { HeroScene3D } from '@/components/lab/HeroScene3D';

const MARQUEE_ITEMS = [
  'LANGGRAPH AGENTS',
  'RAG PIPELINES',
  'MCP SERVERS',
  'PLAYWRIGHT AUTOMATION',
  'FASTAPI × DOCKER',
  '自律型AIエージェント',
  'GROQ & NVIDIA NIM',
  'CHROMADB · POSTGRES',
];

export function ExhibitionHero() {
  const { lang } = useLanguage();
  const scopeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: 'power4.out',
        stagger: 0.08,
        delay: 0.08,
      });
    }, scopeRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={scopeRef} className="drafting-grid relative pt-14">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Top editorial index strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0e0e0d]/15 py-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#3a3936]">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 rounded-full bg-[#d9381e]" />
            <span>{PROFILE.availability[lang]}</span>
          </div>
          <span>ISSUE NO. 02 — GEN AI ENGINEERING MONOGRAPH</span>
        </div>

        {/* Main Asymmetric Poster Stage */}
        <div className="relative grid items-center gap-6 py-8 lg:grid-cols-12 lg:py-12">
          {/* Vertical Japanese side stamp */}
          <div className="pointer-events-none absolute right-2 top-8 hidden select-none xl:block">
            <p className="writing-vertical font-editorial text-sm tracking-[0.45em] text-[#0e0e0d]/45">
              サランラガヴ・ジェイ・ユー
            </p>
          </div>

          {/* Left giant mixed-typography masthead */}
          <div className="relative z-10 lg:col-span-7">
            <p className="hero-reveal font-mono text-[11px] uppercase tracking-[0.18em] text-[#d9381e]">
              {lang === 'en'
                ? 'Saranragav J U · AI & Data Science ’26'
                : 'サランラガヴ・ジェイ・ユー · 2026年卒'}
            </p>

            <h1 className="hero-reveal mt-4 text-[#0e0e0d]">
              {lang === 'en' ? (
                <>
                  <span className="block font-sans text-[clamp(3.1rem,8.2vw,7.4rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em]">
                    Agentic
                  </span>
                  <span className="font-editorial block text-[clamp(3.6rem,9.2vw,8.4rem)] italic leading-[0.86] tracking-[-0.02em] text-[#d9381e]">
                    Systems
                  </span>
                  <span className="block font-sans text-[clamp(2.8rem,7.2vw,6.4rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em]">
                    &amp; Retrieval.
                  </span>
                </>
              ) : (
                <>
                  <span className="block font-sans text-[clamp(2.5rem,6vw,5.2rem)] font-bold leading-[1.08] tracking-[-0.02em]">
                    生成AIと
                  </span>
                  <span className="font-editorial block text-[clamp(2.8rem,6.6vw,5.8rem)] italic leading-[1.05] text-[#d9381e]">
                    自律エージェント
                  </span>
                  <span className="block font-sans text-[clamp(2.3rem,5.4vw,4.8rem)] font-bold leading-[1.1] tracking-[-0.02em]">
                    の設計・実装。
                  </span>
                </>
              )}
            </h1>

            <p className="hero-reveal mt-6 max-w-xl text-base leading-relaxed text-[#3a3936] sm:text-[17px]">
              {PROFILE.heroSummary[lang]}
            </p>

            <div className="hero-reveal mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                data-cursor="VIEW"
                className="group inline-flex items-center gap-2 bg-[#0e0e0d] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#f0ece3] transition-colors hover:bg-[#d9381e]"
              >
                <span>{lang === 'en' ? 'Enter Exhibition' : 'プロジェクト一覧'}</span>
                <ArrowDownRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#dossier"
                data-cursor="PDF"
                className="group inline-flex items-center gap-2 border border-[#0e0e0d] bg-transparent px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0e0e0d] transition-colors hover:bg-[#0e0e0d] hover:text-[#f0ece3]"
              >
                <span>{lang === 'en' ? 'EN / JP Résumé Dossier' : '履歴書・職務経歴書'}</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* Right real-time Three.js 3D sculpture */}
          <div className="relative lg:col-span-5">
            <HeroScene3D />
            <div className="flex items-center justify-between border-t border-[#0e0e0d]/15 pt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6c6a64]">
              <span>FIG 0.1 — THREE.JS AGENT CONSTELLATION</span>
              <span>DRAG TO ORBIT ↻</span>
            </div>
          </div>
        </div>
      </div>

      {/* High-contrast kinetic marquee strip */}
      <div className="overflow-hidden border-y border-[#0e0e0d] bg-[#0e0e0d] py-3.5 text-[#f0ece3]">
        <div className="animate-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="mx-6 inline-flex items-center gap-6 whitespace-nowrap font-mono text-xs font-medium uppercase tracking-[0.2em]"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#d9381e]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
