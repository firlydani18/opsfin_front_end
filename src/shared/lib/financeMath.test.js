import { describe, it, expect } from 'vitest';
import { computeHealthScore, simulateWealth10Years } from './financeMath';

describe('financeMath', () => {
  it('menghitung health score sehat dengan benar', () => {
    const score = computeHealthScore({
      income: 10000000,
      expense: 4000000,
      saved: 3000000,
      totalReserve: 15000000,
    });
    expect(score).toBeGreaterThanOrEqual(80);
  });

  it('mensimulasikan kekayaan 10 tahun', () => {
    const res = simulateWealth10Years({
      initialSavings: 10000000,
      monthlySaving: 2000000,
      annualReturnPct: 8,
      inflationPct: 3,
      years: 10,
    });
    expect(res).toHaveLength(10);
    expect(res[9].realValue).toBeGreaterThan(250000000);
  });
});
