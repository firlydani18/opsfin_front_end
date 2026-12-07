import React from 'react';
import { useWalletSummary } from '@/entities/finance/api/useFinanceQueries';
import { useFinanceStore } from '@/entities/finance/model/useFinanceStore';
import { formatIDR } from '@/shared/lib/formatters';
import { CashflowDonut } from '@/widgets/cashflow-chart/CashflowDonut';

export function WalletPage() {
  const { hideBalances } = useFinanceStore();
  const { data, isLoading, error } = useWalletSummary();

  if (isLoading) return <p className="text-sm text-slate-400">Memuat ringkasan dompet...</p>;
  if (error) return <p className="text-sm text-rose-400">{error.message}</p>;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/60 to-slate-900 p-5">
        <p className="text-xs uppercase tracking-wider text-emerald-400">Total Uang Likuid</p>
        <p className="mt-1 text-3xl font-bold">{formatIDR(data?.total_liquid, hideBalances)}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl bg-slate-950/60 p-3">
            <span className="text-slate-400">Rekening Bank</span>
            <p className="mt-0.5 font-semibold">{formatIDR(data?.bank_balance, hideBalances)}</p>
          </div>
          <div className="rounded-xl bg-slate-950/60 p-3">
            <span className="text-slate-400">Dompet Tunai</span>
            <p className="mt-0.5 font-semibold">{formatIDR(data?.cash_balance, hideBalances)}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3.5">
          <span className="text-slate-400">Pemasukan</span>
          <p className="mt-1 text-sm font-bold text-emerald-400">{formatIDR(data?.monthly_income, hideBalances)}</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3.5">
          <span className="text-slate-400">Pengeluaran</span>
          <p className="mt-1 text-sm font-bold text-rose-400">{formatIDR(data?.monthly_expense, hideBalances)}</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3.5">
          <span className="text-slate-400">Burn Rate / Hari</span>
          <p className="mt-1 text-sm font-bold text-amber-400">{formatIDR(data?.daily_burn_rate, hideBalances)}</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-3.5">
          <span className="text-slate-400">Health Score</span>
          <p className="mt-1 text-sm font-bold text-sky-400">{data?.health_score}/100 ({data?.health_label})</p>
        </div>
      </div>

      <CashflowDonut categories={data?.category_spends || []} hidden={hideBalances} />
    </div>
  );
}
