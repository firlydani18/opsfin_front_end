export function computeHealthScore({ income, expense, saved, totalReserve }) {
  let score = 50;
  if (income > 0) {
    const rate = (saved + (income - expense)) / income;
    if (rate >= 0.3) score += 25;
    else if (rate >= 0.15) score += 15;
    else if (rate < 0) score -= 20;
  }
  if (expense > 0 && totalReserve >= expense * 3) score += 25;
  else if (expense > 0 && totalReserve >= expense) score += 10;
  return Math.max(0, Math.min(100, score));
}

export function simulateWealth10Years({ initialSavings, monthlySaving, annualReturnPct, inflationPct, years = 10 }) {
  const realRate = (1 + annualReturnPct / 100) / (1 + inflationPct / 100) - 1;
  const monthlyRate = realRate / 12;
  const rows = [];
  let balance = initialSavings;
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      balance = balance * (1 + monthlyRate) + monthlySaving;
    }
    rows.push({ year: y, realValue: Math.round(balance) });
  }
  return rows;
}
