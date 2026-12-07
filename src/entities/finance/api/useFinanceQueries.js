import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { financeApi } from './financeApi';
import { useFinanceStore } from '../model/useFinanceStore';

export function useWalletSummary() {
  const { period, token } = useFinanceStore();
  return useQuery({
    queryKey: ['wallet', period],
    queryFn: () => financeApi.getWalletSummary(period),
    enabled: Boolean(token),
  });
}

export function useTransactions() {
  const { period, token } = useFinanceStore();
  return useQuery({
    queryKey: ['transactions', period],
    queryFn: () => financeApi.getTransactions(period),
    enabled: Boolean(token),
  });
}

export function useBudgets() {
  const { period, token } = useFinanceStore();
  return useQuery({
    queryKey: ['budgets', period],
    queryFn: () => financeApi.getBudgets(period),
    enabled: Boolean(token),
  });
}

export function useBills() {
  const { token } = useFinanceStore();
  return useQuery({
    queryKey: ['bills'],
    queryFn: financeApi.getBills,
    enabled: Boolean(token),
  });
}

export function useBuckets() {
  const { token } = useFinanceStore();
  return useQuery({
    queryKey: ['buckets'],
    queryFn: financeApi.getBuckets,
    enabled: Boolean(token),
  });
}

export function useDebts() {
  const { token } = useFinanceStore();
  return useQuery({
    queryKey: ['debts'],
    queryFn: financeApi.getDebts,
    enabled: Boolean(token),
  });
}

export function useWishlists() {
  const { token } = useFinanceStore();
  return useQuery({
    queryKey: ['wishlists'],
    queryFn: financeApi.getWishlists,
    enabled: Boolean(token),
  });
}

export function useProfiles() {
  const { token } = useFinanceStore();
  return useQuery({
    queryKey: ['profiles'],
    queryFn: financeApi.getProfiles,
    enabled: Boolean(token),
  });
}

export function useInvalidateFinance() {
  const qc = useQueryClient();
  return () => {
    qc.invalidateQueries({ queryKey: ['wallet'] });
    qc.invalidateQueries({ queryKey: ['transactions'] });
    qc.invalidateQueries({ queryKey: ['budgets'] });
    qc.invalidateQueries({ queryKey: ['bills'] });
    qc.invalidateQueries({ queryKey: ['buckets'] });
    qc.invalidateQueries({ queryKey: ['debts'] });
    qc.invalidateQueries({ queryKey: ['wishlists'] });
    qc.invalidateQueries({ queryKey: ['profiles'] });
  };
}
