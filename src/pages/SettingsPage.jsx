import React, { useState } from 'react';
import { useProfiles, useInvalidateFinance } from '@/entities/finance/api/useFinanceQueries';
import { financeApi } from '@/entities/finance/api/financeApi';
import { useFinanceStore } from '@/entities/finance/model/useFinanceStore';
import { sha256Hex } from '@/shared/lib/crypto';
import { GuidePanel } from '@/features/app-guide/GuidePanel';

export function SettingsPage() {
  const { period, setActiveProfileId } = useFinanceStore();
  const { data: profiles = [] } = useProfiles();
  const invalidate = useInvalidateFinance();
  const [pin, setPin] = useState('');
  const [msg, setMsg] = useState('');

  const savePin = async (e) => {
    e.preventDefault();
    if (pin.length !== 4) return setMsg('PIN harus 4 digit.');
    await financeApi.setPin(pin);
    localStorage.setItem('opsfin_pin_hash', await sha256Hex(pin));
    setPin('');
    setMsg('PIN 4-digit berhasil diaktifkan.');
  };

  const downloadJson = async () => {
    const data = await financeApi.exportJson();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `opsfin_backup_${period}.json`;
    a.click();
  };

  const downloadCsv = async () => {
    const csv = await financeApi.exportCsv(period);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `opsfin_transactions_${period}.csv`;
    a.click();
  };

  const switchProfile = async (id) => {
    await financeApi.activateProfile(id);
    setActiveProfileId(id);
    invalidate();
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-2.5">
        <h3 className="text-sm font-semibold">Multi-Profil</h3>
        {profiles.map((p) => (
          <div key={p.id} className="flex items-center justify-between rounded-xl bg-slate-950/60 p-3 text-xs">
            <div>
              <p className="font-semibold">{p.name}</p>
              <p className="text-slate-400">{p.role} • {p.location}</p>
            </div>
            <button
              onClick={() => switchProfile(p.id)}
              className={`rounded-lg px-3 py-1.5 font-semibold ${
                p.is_active ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
              }`}
            >
              {p.is_active ? 'Aktif' : 'Pilih'}
            </button>
          </div>
        ))}
      </div>

      <form onSubmit={savePin} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-2.5">
        <h3 className="text-sm font-semibold">Keamanan PIN 4-Digit</h3>
        <div className="flex gap-2">
          <input
            type="password"
            maxLength={4}
            inputMode="numeric"
            placeholder="PIN Baru (4 digit)"
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs"
          />
          <button className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950">Simpan PIN</button>
        </div>
        {msg && <p className="text-xs text-emerald-400">{msg}</p>}
      </form>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-2.5">
        <h3 className="text-sm font-semibold">Backup Data</h3>
        <div className="flex gap-2">
          <button onClick={downloadCsv} className="flex-1 rounded-xl bg-sky-500 py-2 text-xs font-semibold text-slate-950">
            Ekspor CSV (Excel)
          </button>
          <button onClick={downloadJson} className="flex-1 rounded-xl bg-slate-800 py-2 text-xs font-semibold text-slate-100">
            Ekspor JSON Penuh
          </button>
        </div>
      </div>

      <GuidePanel />
    </div>
  );
}
