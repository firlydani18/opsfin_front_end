import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { sha256Hex } from '@/shared/lib/crypto';
import { useFinanceStore } from '@/entities/finance/model/useFinanceStore';

export function PinLockModal() {
  const { isLocked, setLocked } = useFinanceStore();
  const [pin, setPin] = useState('');
  const [err, setErr] = useState('');

  if (!isLocked) return null;

  const handleUnlock = async (e) => {
    e.preventDefault();
    const saved = localStorage.getItem('opsfin_pin_hash');
    const hashed = await sha256Hex(pin);
    if (!saved || saved === hashed) {
      setLocked(false);
      setPin('');
      setErr('');
    } else {
      setErr('PIN 4-digit salah.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 p-4">
      <form onSubmit={handleUnlock} className="w-full max-w-xs rounded-2xl border border-slate-800 bg-slate-900 p-6 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
          <Lock size={22} />
        </div>
        <h2 className="text-lg font-bold">Buka Kunci OpsFin</h2>
        <input
          type="password"
          inputMode="numeric"
          maxLength={4}
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
          placeholder="••••"
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-center text-2xl tracking-[0.6em]"
        />
        {err && <p className="text-xs text-rose-400">{err}</p>}
        <button className="w-full rounded-xl bg-emerald-500 py-2.5 font-semibold text-slate-950 hover:bg-emerald-400">
          Buka
        </button>
      </form>
    </div>
  );
}
