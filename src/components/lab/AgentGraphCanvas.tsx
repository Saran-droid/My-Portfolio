'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { PIPELINE_STAGES } from '@/data/portfolio';
import { useLanguage } from '@/components/language-provider';
import { Play, RotateCcw } from 'lucide-react';

interface GraphNode {
  id: string;
  index: string;
  x: number;
  y: number;
  radius: number;
}

const INITIAL_LAYOUT: [number, number][] = [
  [0.12, 0.50],
  [0.32, 0.28],
  [0.54, 0.62],
  [0.72, 0.28],
  [0.89, 0.50],
];

const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 1], // self-correction loop
  [2, 3],
  [1, 3],
  [3, 4],
];

export function AgentGraphCanvas() {
  const { lang } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [runningPulse, setRunningPulse] = useState(false);
  const [traceLine, setTraceLine] = useState<string>(
    'READY — Drag any node or fire a simulated agent pass.'
  );

  const nodesRef = useRef<GraphNode[]>([]);
  const draggingRef = useRef<{ idx: number; offsetX: number; offsetY: number } | null>(null);
  const hoveredRef = useRef<number | null>(null);
  const pulseRef = useRef<{ active: boolean; step: number; t: number }>({
    active: false,
    step: 0,
    t: 0,
  });
  const selectedRef = useRef(0);
  useEffect(() => {
    selectedRef.current = selectedIdx;
  }, [selectedIdx]);

  const initNodes = useCallback((w: number, h: number) => {
    nodesRef.current = PIPELINE_STAGES.map((stage, i) => {
      const [nx, ny] = INITIAL_LAYOUT[i];
      return {
        id: stage.id,
        index: stage.index,
        x: nx * w,
        y: ny * h,
        radius: w < 520 ? 24 : 30,
      };
    });
  }, []);

  const triggerSignal = () => {
    pulseRef.current = { active: true, step: 0, t: 0 };
    setRunningPulse(true);
    setSelectedIdx(0);
    setTraceLine(`[01] ${PIPELINE_STAGES[0].label[lang]} → capturing network trace...`);
  };

  const resetLayout = () => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    initNodes(wrap.clientWidth, wrap.clientHeight);
    setTraceLine(
      lang === 'en'
        ? 'RESET — Graph snapped back to canonical layout.'
        : 'リセット — 標準レイアウトへ戻しました。'
    );
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = wrap.clientWidth;
    let h = wrap.clientHeight;
    const resize = () => {
      w = wrap.clientWidth || 640;
      h = wrap.clientHeight || 340;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodesRef.current.length === 0) {
        initNodes(w, h);
      } else {
        nodesRef.current.forEach((n) => {
          n.radius = w < 520 ? 24 : 30;
          n.x = Math.max(n.radius + 20, Math.min(w - n.radius - 20, n.x));
          n.y = Math.max(n.radius + 20, Math.min(h - n.radius - 36, n.y));
        });
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const getPos = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const findNode = (px: number, py: number) => {
      const nodes = nodesRef.current;
      // Check top-most first with generous hit padding (+18px)
      for (let i = nodes.length - 1; i >= 0; i--) {
        const n = nodes[i];
        const dx = px - n.x;
        const dy = py - n.y;
        if (dx * dx + dy * dy <= (n.radius + 18) ** 2) return i;
      }
      return null;
    };

    const onDown = (e: PointerEvent) => {
      const p = getPos(e);
      const hit = findNode(p.x, p.y);
      if (hit === null) return;
      const n = nodesRef.current[hit];
      draggingRef.current = { idx: hit, offsetX: p.x - n.x, offsetY: p.y - n.y };
      hoveredRef.current = hit;
      setSelectedIdx(hit);
      canvas.style.cursor = 'grabbing';
      canvas.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      const p = getPos(e);
      const drag = draggingRef.current;
      if (drag !== null) {
        const n = nodesRef.current[drag.idx];
        n.x = Math.max(n.radius + 20, Math.min(w - n.radius - 20, p.x - drag.offsetX));
        n.y = Math.max(n.radius + 20, Math.min(h - n.radius - 36, p.y - drag.offsetY));
        canvas.style.cursor = 'grabbing';
        return;
      }
      const hit = findNode(p.x, p.y);
      hoveredRef.current = hit;
      canvas.style.cursor = hit !== null ? 'grab' : 'default';
    };

    const onUp = (e: PointerEvent) => {
      if (draggingRef.current !== null) {
        try {
          canvas.releasePointerCapture(e.pointerId);
        } catch {
          // Ignore if already released
        }
      }
      draggingRef.current = null;
      const p = getPos(e);
      const hit = findNode(p.x, p.y);
      hoveredRef.current = hit;
      canvas.style.cursor = hit !== null ? 'grab' : 'default';
    };

    const onLeave = () => {
      if (draggingRef.current === null) {
        hoveredRef.current = null;
        canvas.style.cursor = 'default';
      }
    };

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    canvas.addEventListener('pointerleave', onLeave);

    let rafId = 0;

    const render = () => {
      rafId = requestAnimationFrame(render);
      const nodes = nodesRef.current;

      ctx.clearRect(0, 0, w, h);

      // Crisp static drafting grid
      ctx.strokeStyle = 'rgba(14,14,13,0.06)';
      ctx.lineWidth = 1;
      for (let gx = 40; gx < w; gx += 48) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 40; gy < h; gy += 48) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Draw curved architectural edges
      EDGES.forEach(([aIdx, bIdx]) => {
        const a = nodes[aIdx];
        const b = nodes[bIdx];
        if (!a || !b) return;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 + (aIdx === 2 && bIdx === 1 ? 56 : -26);

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, b.x, b.y);
        const isLoop = aIdx === 2 && bIdx === 1;
        ctx.setLineDash(isLoop ? [4, 5] : []);
        ctx.strokeStyle = isLoop ? 'rgba(217,56,30,0.45)' : 'rgba(14,14,13,0.28)';
        ctx.lineWidth = isLoop ? 1.5 : 1.25;
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Animate signal traversal along [0->1->2->3->4]
      if (pulseRef.current.active) {
        pulseRef.current.t += 0.022;
        const s = pulseRef.current.step;
        const a = nodes[s];
        const b = nodes[s + 1];
        if (a && b) {
          const u = Math.min(pulseRef.current.t, 1);
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2 - 26;
          const px = (1 - u) * (1 - u) * a.x + 2 * (1 - u) * u * mx + u * u * b.x;
          const py = (1 - u) * (1 - u) * a.y + 2 * (1 - u) * u * my + u * u * b.y;

          ctx.beginPath();
          ctx.arc(px, py, 12, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(217,56,30,0.22)';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, 5.5, 0, Math.PI * 2);
          ctx.fillStyle = '#d9381e';
          ctx.fill();

          if (pulseRef.current.t >= 1) {
            pulseRef.current.t = 0;
            pulseRef.current.step += 1;
            const nextIdx = pulseRef.current.step;
            if (nextIdx < nodes.length) {
              setSelectedIdx(nextIdx);
              setTraceLine(
                `[${PIPELINE_STAGES[nextIdx].index}] ${PIPELINE_STAGES[nextIdx].label[lang]} → ${PIPELINE_STAGES[nextIdx].shortRole[lang]}`
              );
            } else {
              pulseRef.current.active = false;
              setRunningPulse(false);
              setTraceLine(
                lang === 'en'
                  ? 'COMPLETE — 10h+ manual workflow compressed to 1.5h (~85% reduction).'
                  : '完了 — 10時間以上の手作業を1.5時間へ短縮（約85%削減）。'
              );
            }
          }
        }
      }

      // Draw rock-solid Nodes with crisp hover lock-on feedback
      nodes.forEach((n, i) => {
        const isSel = i === selectedRef.current;
        const isHover = i === hoveredRef.current;
        const isDrag = draggingRef.current?.idx === i;
        const r = n.radius + (isDrag ? 3 : isHover ? 2 : 0);

        if (isHover && !isSel) {
          ctx.beginPath();
          ctx.setLineDash([4, 3]);
          ctx.arc(n.x, n.y, r + 9, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(14,14,13,0.45)';
          ctx.lineWidth = 1.25;
          ctx.stroke();
          ctx.setLineDash([]);
        }

        if (isSel) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, r + 8, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(217,56,30,0.65)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        // Tactile drop shadow (lifts higher while dragging)
        const shadowOffset = isDrag ? 6 : isHover ? 4 : 2;
        ctx.beginPath();
        ctx.arc(n.x + shadowOffset * 0.6, n.y + shadowOffset, r, 0, Math.PI * 2);
        ctx.fillStyle = isDrag ? 'rgba(14,14,13,0.22)' : 'rgba(14,14,13,0.12)';
        ctx.fill();

        // Main circle
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = isSel ? '#d9381e' : isHover ? '#fffdf9' : '#f7f4ee';
        ctx.fill();
        ctx.strokeStyle = isSel || isHover ? '#0e0e0d' : 'rgba(14,14,13,0.72)';
        ctx.lineWidth = isHover || isSel ? 2 : 1.5;
        ctx.stroke();

        // Index text
        ctx.font = '600 12px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isSel ? '#f0ece3' : '#0e0e0d';
        ctx.fillText(n.index, n.x, n.y);

        // Node label below
        ctx.font = '600 11px "Space Grotesk", sans-serif';
        ctx.fillStyle = isSel ? '#d9381e' : '#0e0e0d';
        ctx.fillText(PIPELINE_STAGES[i].label[lang], n.x, n.y + r + 16);
      });
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, [initNodes, lang]);

  const active = PIPELINE_STAGES[selectedIdx] ?? PIPELINE_STAGES[0];

  return (
    <div className="border border-[#0e0e0d]/25 bg-[#f7f4ee]">
      {/* Drafting Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0e0e0d]/15 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#3a3936]">
          <span className="inline-block h-2 w-2 rounded-full bg-[#d9381e]" />
          <span>{lang === 'en' ? 'Interactive LangGraph Sandbox · Drag Nodes' : 'インタラクティブ設計図 · ドラッグ可能'}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetLayout}
            className="inline-flex items-center gap-1.5 border border-[#0e0e0d]/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#0e0e0d] transition-colors hover:border-[#0e0e0d] hover:bg-[#0e0e0d] hover:text-[#f0ece3]"
          >
            <RotateCcw size={11} />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={triggerSignal}
            disabled={runningPulse}
            className="inline-flex items-center gap-1.5 bg-[#d9381e] px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f0ece3] transition-colors hover:bg-[#0e0e0d] disabled:opacity-60"
          >
            <Play size={11} fill="currentColor" />
            <span>{runningPulse ? 'Running...' : 'Fire Signal'}</span>
          </button>
        </div>
      </div>

      {/* Canvas Stage — uses exact 1:1 native grab/grabbing cursor */}
      <div
        ref={wrapRef}
        data-native-cursor="true"
        className="relative h-[290px] w-full select-none sm:h-[340px]"
      >
        <canvas ref={canvasRef} className="block h-full w-full touch-none" />
      </div>

      {/* Live trace ribbon */}
      <div className="border-y border-[#0e0e0d]/15 bg-[#0e0e0d] px-4 py-2 font-mono text-[11px] text-[#f0ece3] sm:px-6">
        <span className="text-[#d9381e]">TRACE:// </span>
        <span>{traceLine}</span>
      </div>

      {/* Selected Node Inspection Panel */}
      <div className="grid gap-6 p-5 sm:grid-cols-12 sm:p-6">
        <div className="sm:col-span-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d9381e]">
            NODE {active.index} · {active.shortRole[lang]}
          </p>
          <h3 className="font-editorial mt-1 text-2xl leading-tight text-[#0e0e0d] sm:text-3xl">
            {active.title[lang]}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#3a3936]">
            {active.description[lang]}
          </p>
          <p className="mt-3 border-l-2 border-[#d9381e] pl-3 text-xs font-medium text-[#0e0e0d]">
            {active.impact[lang]}
          </p>
        </div>
        <div className="flex flex-col justify-between gap-4 sm:col-span-5">
          <pre className="overflow-x-auto bg-[#0e0e0d] p-4 font-mono text-[11px] leading-5 text-[#f0ece3]/90">
            <code>{active.snippet}</code>
          </pre>
          <div className="flex flex-wrap gap-1.5">
            {active.tools.map((tool) => (
              <span
                key={tool}
                className="border border-[#0e0e0d]/20 px-2 py-0.5 font-mono text-[10px] text-[#3a3936]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
