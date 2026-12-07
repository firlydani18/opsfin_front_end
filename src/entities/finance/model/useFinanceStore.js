import { create } from 'zustand';
import { currentPeriod } from '@/shared/lib/formatters';

export const useFinanceStore = create((set) => ({
  activeTab: 'wallet',
  period: currentPeriod(),
  hideBalances: false,
  isLocked: Boolean(localStorage.getItem('opsfin_pin_hash')),
  token: localStorage.getItem('opsfin_jwt_token') || '',
  activeProfileId: Number(localStorage.getItem('opsfin_active_profile_id') || 0),

  setActiveTab: (activeTab) => set({ activeTab }),
  setPeriod: (period) => set({ period }),
  toggleHideBalances: () => set((s) => ({ hideBalances: !s.hideBalances })),
  setLocked: (isLocked) => set({ isLocked }),
  setToken: (token) => {
    if (token) localStorage.setItem('opsfin_jwt_token', token);
    else localStorage.removeItem('opsfin_jwt_token');
    set({ token });
  },
  setActiveProfileId: (id) => {
    localStorage.setItem('opsfin_active_profile_id', String(id));
    set({ activeProfileId: Number(id) });
  },
}));
