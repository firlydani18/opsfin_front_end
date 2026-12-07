import React from 'react';
import { Wallet, ArrowLeftRight, PieChart, PiggyBank, TrendingUp, Settings } from 'lucide-react';
import { useFinanceStore } from '@/entities/finance/model/useFinanceStore';

const TABS = [
  { id: 'wallet', label: 'Dompet', Icon: Wallet },
  { id: 'transactions', label: 'Transaksi', Icon: ArrowLeftRight },
  { id: 'budgets', label: 'Anggaran', Icon: PieChart },
  { id: 'savings', label: 'Tabungan', Icon: PiggyBank },
  { id: 'simulator', label: 'FIRE', Icon: TrendingUp },
  { id: 'settings', label: 'Pengaturan', Icon: Settings },
];

export function BottomNav() {
  const { activeTab, setActiveTab } = useFinanceStore();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-800 bg-slate-950/95 backdrop-blur">
      <div className="mx-auto grid max-w-3xl grid-cols-6">
        {TABS.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition ${
                active ? 'text-emerald-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
