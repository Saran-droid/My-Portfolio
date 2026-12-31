'use client';

import { useSyncExternalStore } from 'react';

function subscribe(callback: () => void) {
  const id = window.setInterval(callback, 1000 * 30);
  return () => window.clearInterval(id);
}

function getSnapshot(): string {
  const now = new Date();
  const fmt = (tz: string) =>
    new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: tz,
    }).format(now);
  return `IND ${fmt('Asia/Kolkata')}  ·  TYO ${fmt('Asia/Tokyo')}`;
}

function getServerSnapshot(): string {
  return 'IND --:--  ·  TYO --:--';
}

export function LiveClocks() {
  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <span className="font-mono text-[11px] tracking-[0.1em] text-[#3a3936] tabular-nums">
      {value}
    </span>
  );
}
