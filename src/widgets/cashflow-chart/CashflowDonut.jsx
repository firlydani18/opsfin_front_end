import React from 'react';
import { formatIDR } from '@/shared/lib/formatters';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];

export function CashflowDonut({ categories = [], hidden = false }) {
  const total = categories.reduce((acc, c) => acc + c.total, 0);
  if (!total) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-sm text-slate-400">
        Belum ada pengeluaran pada periode ini.
      </div>
    );
  }

  let cumulative = 0;
  const segments = categories.map((c, idx) => {
    const pct = (c.total / total) * 100;
    const start = cumulative;
    cumulative += pct;
    return `${COLORS[idx % COLORS.length]} ${start.toFixed(1)}% ${cumulative.toFixed(1)}%`;
  });

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
      <h3 className="mb-3 text-sm font-semibold text-slate-200">Distribusi Pengeluaran</h3>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <div
          className="relative h-32 w-32 shrink-0 rounded-full"
          style={{ background: `conic-gradient(${segments.join(', ')})` }}
        >
          <div className="absolute inset-4 flex items-center justify-center rounded-full bg-slate-900 text-center text-xs font-semibold text-slate-200">
            {hidden ? '••••' : formatIDR(total)}
          </div>
        </div>
        <div className="w-full space-y-1.5 text-xs">
          {categories.map((c, idx) => (
            <div key={c.category} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span className="text-slate-300">{c.category}</span>
              </div>
              <span className="font-medium text-slate-100">{formatIDR(c.total, hidden)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
