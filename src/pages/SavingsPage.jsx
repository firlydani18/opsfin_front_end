import React from 'react';
import { useBuckets, useDebts, useWishlists, useInvalidateFinance } from '@/entities/finance/api/useFinanceQueries';
import { financeApi } from '@/entities/finance/api/financeApi';
import { useFinanceStore } from '@/entities/finance/model/useFinanceStore';
import { formatIDR } from '@/shared/lib/formatters';

export function SavingsPage() {
  const { hideBalances } = useFinanceStore();
  const { data: buckets = [] } = useBuckets();
  const { data: debts = [] } = useDebts();
  const { data: wishlists = [] } = useWishlists();
  const invalidate = useInvalidateFinance();

  const handleCheckout = async (id) => {
    try {
      await financeApi.checkoutWishlist(id);
      invalidate();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleSettle = async (id) => {
    await financeApi.settleDebt(id);
    invalidate();
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-2.5">
        <h3 className="text-sm font-semibold">Kantong Tabungan</h3>
        {buckets.map((b) => (
          <div key={b.id} className="flex items-center justify-between rounded-xl bg-slate-950/60 p-3 text-xs">
            <div>
              <p className="font-semibold">{b.name}</p>
              <p className="text-slate-400">Target: {formatIDR(b.target_amount, hideBalances)}</p>
            </div>
            <span className="font-bold text-emerald-400">{formatIDR(b.balance, hideBalances)}</span>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-2.5">
        <h3 className="text-sm font-semibold">Wishlist & Checkout</h3>
        {wishlists.map((w) => (
          <div key={w.id} className="flex items-center justify-between rounded-xl bg-slate-950/60 p-3 text-xs">
            <div>
              <p className="font-semibold">{w.title}</p>
              <p className="text-slate-400">
                Target {formatIDR(w.target_amount, hideBalances)} • Terkumpul {formatIDR(w.bucket_balance, hideBalances)}
              </p>
            </div>
            {w.status === 'purchased' ? (
              <span className="rounded-lg bg-emerald-500/20 px-2.5 py-1 text-emerald-400">Terbeli</span>
            ) : (
              <button
                onClick={() => handleCheckout(w.id)}
                className="rounded-lg bg-sky-500 px-3 py-1.5 font-semibold text-slate-950"
              >
                Checkout
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-2.5">
        <h3 className="text-sm font-semibold">Tracker Hutang, Piutang & Reimburse</h3>
        {debts.map((d) => (
          <div key={d.id} className="flex items-center justify-between rounded-xl bg-slate-950/60 p-3 text-xs">
            <div>
              <p className="font-semibold">{d.counterparty} ({d.debt_type})</p>
              <p className="text-slate-400">{d.note} • {formatIDR(d.amount, hideBalances)}</p>
            </div>
            {d.is_settled ? (
              <span className="text-emerald-400">Lunas</span>
            ) : (
              <button onClick={() => handleSettle(d.id)} className="rounded-lg bg-amber-500 px-3 py-1.5 font-semibold text-slate-950">
                Lunasi
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
