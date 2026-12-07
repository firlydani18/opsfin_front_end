import React from 'react';
import { QueryProvider } from './providers/QueryProvider';
import { useFinanceStore } from '@/entities/finance/model/useFinanceStore';
import { Header } from '@/widgets/header/Header';
import { BottomNav } from '@/widgets/bottom-nav/BottomNav';
import { PinLockModal } from '@/widgets/pin-lock/PinLockModal';
import { LoginModal } from '@/features/auth/LoginModal';
import { WalletPage } from '@/pages/WalletPage';
import { TransactionsPage } from '@/pages/TransactionsPage';
import { BudgetsPage } from '@/pages/BudgetsPage';
import { SavingsPage } from '@/pages/SavingsPage';
import { SimulatorPage } from '@/pages/SimulatorPage';
import { SettingsPage } from '@/pages/SettingsPage';

function MainShell() {
  const { activeTab, token } = useFinanceStore();

  if (!token) {
    return <LoginModal />;
  }

  return (
    <div className="min-h-screen bg-slate-950 pb-20">
      <PinLockModal />
      <Header />
      <main className="mx-auto max-w-3xl p-4">
        {activeTab === 'wallet' && <WalletPage />}
        {activeTab === 'transactions' && <TransactionsPage />}
        {activeTab === 'budgets' && <BudgetsPage />}
        {activeTab === 'savings' && <SavingsPage />}
        {activeTab === 'simulator' && <SimulatorPage />}
        {activeTab === 'settings' && <SettingsPage />}
      </main>
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <QueryProvider>
      <MainShell />
    </QueryProvider>
  );
}
