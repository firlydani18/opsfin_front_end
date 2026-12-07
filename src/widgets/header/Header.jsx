import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Lock, LogOut } from 'lucide-react';
import { useFinanceStore } from '@/entities/finance/model/useFinanceStore';

export function Header() {
  const { hideBalances, toggleHideBalances, period, setPeriod, setLocked, setToken } = useFinanceStore();
  const [clock, setClock] = useState('');

  useEffect(() => {
    const update = () =>
      setClock(new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }));
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/90 backdrop-blur px-4 py-3">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-2">
        <div>
          <h1 className="text-base font-bold tracking-tight text-emerald-400">OpsFin v10</h1>
          <p className="text-xs text-slate-400">Golang Gin + PostgreSQL • {clock}</p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="month"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
          />
          <button
            onClick={toggleHideBalances}
            title="Sensor Saldo"
            className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:text-white"
          >
            {hideBalances ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
          <button
            onClick={() => setLocked(true)}
            title="Kunci PIN"
            className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 hover:text-white"
          >
            <Lock size={16} />
          </button>
          <button
            onClick={() => setToken('')}
            title="Keluar"
            className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-rose-400 hover:text-rose-300"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
