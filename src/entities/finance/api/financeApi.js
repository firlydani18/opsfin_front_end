import { apiRequest } from '@/shared/api/apiClient';

export const financeApi = {
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  register: (payload) => apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  googleLogin: (credential) => apiRequest('/auth/google', { method: 'POST', body: JSON.stringify({ credential }) }),
  me: () => apiRequest('/auth/me'),
  setPin: (pin) => apiRequest('/auth/pin', { method: 'POST', body: JSON.stringify({ pin }) }),
  verifyPin: (pin) => apiRequest('/auth/pin/verify', { method: 'POST', body: JSON.stringify({ pin }) }),

  getProfiles: () => apiRequest('/profiles'),
  createProfile: (payload) => apiRequest('/profiles', { method: 'POST', body: JSON.stringify(payload) }),
  activateProfile: (id) => apiRequest(`/profiles/${id}/activate`, { method: 'POST' }),

  getWalletSummary: (period) => apiRequest(`/wallet/summary?period=${encodeURIComponent(period)}`),

  getBudgets: (period) => apiRequest(`/budgets?period=${encodeURIComponent(period)}`),
  upsertBudget: (payload) => apiRequest('/budgets', { method: 'POST', body: JSON.stringify(payload) }),
  closeMonth: (period) => apiRequest('/budgets/close-month', { method: 'POST', body: JSON.stringify({ period }) }),

  getBills: () => apiRequest('/bills'),
  createBill: (payload) => apiRequest('/bills', { method: 'POST', body: JSON.stringify(payload) }),
  payBill: (id, period, undo = false) =>
    apiRequest(`/bills/${id}/pay?period=${encodeURIComponent(period)}&undo=${undo}`, { method: 'POST' }),

  getTransactions: (period) => apiRequest(`/transactions?period=${encodeURIComponent(period)}`),
  createTransaction: (payload) => apiRequest('/transactions', { method: 'POST', body: JSON.stringify(payload) }),
  deleteTransaction: (id) => apiRequest(`/transactions/${id}`, { method: 'DELETE' }),
  importCsv: (payload) => apiRequest('/transactions/import-csv', { method: 'POST', body: JSON.stringify(payload) }),

  getBuckets: () => apiRequest('/savings/buckets'),
  createBucket: (payload) => apiRequest('/savings/buckets', { method: 'POST', body: JSON.stringify(payload) }),
  getDebts: () => apiRequest('/savings/debts'),
  createDebt: (payload) => apiRequest('/savings/debts', { method: 'POST', body: JSON.stringify(payload) }),
  settleDebt: (id) => apiRequest(`/savings/debts/${id}/settle`, { method: 'POST' }),

  getWishlists: () => apiRequest('/wishlists'),
  createWishlist: (payload) => apiRequest('/wishlists', { method: 'POST', body: JSON.stringify(payload) }),
  checkoutWishlist: (id) => apiRequest(`/wishlists/${id}/checkout`, { method: 'POST' }),

  exportJson: () => apiRequest('/backup/json'),
  exportCsv: (period) => apiRequest(`/backup/csv?period=${encodeURIComponent(period)}`),
};
