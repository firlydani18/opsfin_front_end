import React, { useState } from 'react';
import { simulateWealth10Years } from '@/shared/lib/financeMath';
import { formatIDR } from '@/shared/lib/formatters';

export function SimulatorPage() {
  const [initialSavings, setInitialSavings] = useState(25000000);
  const [monthlySaving, setMonthlySaving] = useState(3000000);
  const [annualReturnPct, setAnnualReturnPct] = useState(9);
  const [inflationPct, setInflationPct] = useState(3.5);

  const projection = simulateWealth10Years({
    initialSavings: Number(initialSavings),
    monthlySaving: Number(monthlySaving),
    annualReturnPct: Number(annualReturnPct),
    inflationPct: Number(inflationPct),
  });

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-4">
      <h3 className="text-sm font-semibold text-emerald-400">Simulator Kekayaan 10 Tahun & Target FIRE</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <label className="space-y-1">
          <span>Modal Awal (Rp)</span>
          <input
            type="number"
            value={initialSavings}
            onChange={(e) => setInitialSavings(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2"
          />
        </label>
        <label className="space-y-1">
          <span>Setoran Bulanan (Rp)</span>
          <input
            type="number"
            value={monthlySaving}
            onChange={(e) => setMonthlySaving(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2"
          />
        </label>
        <label className="space-y-1">
          <span>Return Investasi ({annualReturnPct}% / thn)</span>
          <input
            type="range"
            min="2"
            max="20"
            step="0.5"
            value={annualReturnPct}
            onChange={(e) => setAnnualReturnPct(e.target.value)}
            className="w-full"
          />
        </label>
        <label className="space-y-1">
          <span>Inflasi ({inflationPct}% / thn)</span>
          <input
            type="range"
            min="1"
            max="10"
            step="0.5"
            value={inflationPct}
            onChange={(e) => setInflationPct(e.target.value)}
            className="w-full"
          />
        </label>
      </div>

      <div className="space-y-1.5 text-xs">
        {projection.map((row) => (
          <div key={row.year} className="flex justify-between rounded-lg bg-slate-950/60 px-3 py-2">
            <span>Tahun ke-{row.year}</span>
            <span className="font-bold text-emerald-400">{formatIDR(row.realValue)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
