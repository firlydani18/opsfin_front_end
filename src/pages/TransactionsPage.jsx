import React from 'react';
import { Trash2 } from 'lucide-react';
import { TransactionForm } from '@/features/transaction-form/TransactionForm';
import { CsvImportPanel } from '@/features/csv-import/CsvImportModal';
import { useTransactions, useInvalidateFinance } from '@/entities/finance/api/useFinanceQueries';
import { financeApi } from '@/entities/finance/api/financeApi';
import { useFinanceStore } from '@/entities/finance/model/useFinanceStore';
import { formatIDR } from '@/shared/lib/formatters';

export function TransactionsPage() {
  const { hideBalances } = useFinanceStore();
  const { data: items = [] } = useTransactions();
  const invalidate = useInvalidateFinance();

  const handleDelete = async (id) => {
    await financeApi.deleteTransaction(id);
    invalidate();
  };

  return (
    <div className="space-y-4">
      <TransactionForm />
      <CsvImportPanel />

      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-2">
        <h3 className="text-sm font-semibold text-slate-200">Riwayat Transaksi</h3>
        {items.length === 0 ? (
          <p className="text-xs text-slate-400">Belum ada transaksi pada periode ini.</p>
        ) : (
          <div className="divide-y divide-slate-800">
            {items.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between py-2.5 text-xs">
                <div>
                  <p className="font-semibold text-slate-100">{tx.category}</p>
                  <p className="text-slate-400">{tx.tx_date} • {tx.note || tx.account}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={tx.tx_type === 'income' ? 'font-bold text-emerald-400' : 'font-bold text-rose-400'}>
                    {tx.tx_type === 'income' ? '+' : '-'}{formatIDR(tx.amount, hideBalances)}
                  </span>
                  <button onClick={() => handleDelete(tx.id)} className="text-slate-500 hover:text-rose-400">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
