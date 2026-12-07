import React, { useState } from 'react';
import { useBudgets, useBills, useInvalidateFinance } from '@/entities/finance/api/useFinanceQueries';
import { financeApi } from '@/entities/finance/api/financeApi';
import { useFinanceStore } from '@/entities/finance/model/useFinanceStore';
import { formatIDR } from '@/shared/lib/formatters';

export function BudgetsPage() {
  const { period, hideBalances } = useFinanceStore();
  const { data: budgets = [] } = useBudgets();
  const { data: bills = [] } = useBills();
  const invalidate = useInvalidateFinance();
  const [category, setCategory] = useState('');
  const [limit, setLimit] = useState('');
  const [msg, setMsg] = useState('');

  const addBudget = async (e) => {
    e.preventDefault();
    await financeApi.upsertBudget({ category, monthly_limit: Number(limit), period });
    setCategory('');
    setLimit('');
    invalidate();
  };

  const closeMonth = async () => {
    try {
      const res = await financeApi.closeMonth(period);
      setMsg(`Tutup bulan berhasil: ${formatIDR(res.swept_amount)} disapu ke ${res.bucket_name}`);
      invalidate();
    } catch (err) {
      setMsg(err.message);
    }
  };

  const toggleBill = async (bill) => {
    const isPaid = bill.last_paid_period === period;
    await financeApi.payBill(bill.id, period, isPaid);
    invalidate();
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold">Anggaran Bulanan ({period})</h3>
          <button onClick={closeMonth} className="rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-semibold text-slate-950">
            Tutup Bulan
          </button>
        </div>
        {msg && <p className="text-xs text-emerald-400">{msg}</p>}

        <form onSubmit={addBudget} className="flex gap-2">
          <input
            required
            placeholder="Kategori"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs"
          />
          <input
            required
            type="number"
            placeholder="Batas (Rp)"
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
            className="w-32 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs"
          />
          <button className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950">Simpan</button>
        </form>

        <div className="space-y-2.5">
          {budgets.map((b) => {
            const pct = b.monthly_limit > 0 ? Math.min(100, Math.round((b.spent / b.monthly_limit) * 100)) : 0;
            return (
              <div key={b.id} className="rounded-xl bg-slate-950/60 p-3 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="font-semibold">{b.category}</span>
                  <span className={b.is_over_budget ? 'text-rose-400 font-bold' : 'text-slate-300'}>
                    {formatIDR(b.spent, hideBalances)} / {formatIDR(b.monthly_limit, hideBalances)}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full ${b.is_over_budget ? 'bg-rose-500' : 'bg-emerald-500'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
        <h3 className="text-sm font-semibold">Tagihan Rutin (Bayar Cepat)</h3>
        {bills.map((bill) => {
          const paid = bill.last_paid_period === period;
          return (
            <div key={bill.id} className="flex items-center justify-between rounded-xl bg-slate-950/60 p-3 text-xs">
              <div>
                <p className="font-semibold">{bill.title}</p>
                <p className="text-slate-400">Tgl {bill.due_day} • {formatIDR(bill.amount, hideBalances)}</p>
              </div>
              <button
                onClick={() => toggleBill(bill)}
                className={`rounded-lg px-3 py-1.5 font-semibold ${
                  paid ? 'bg-slate-800 text-slate-300' : 'bg-emerald-500 text-slate-950'
                }`}
              >
                {paid ? 'Batal Bayar' : 'Bayar'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
