function calculateTax(income, filingStatus) {
  // Tax brackets for single filer (2023 US simplified)
  const brackets = {
    single: [
      { limit: 11000, rate: 0.10 },
      { limit: 44725, rate: 0.12 },
      { limit: 95375, rate: 0.22 },
      { limit: 182100, rate: 0.24 },
      { limit: 231250, rate: 0.32 },
      { limit: 578125, rate: 0.35 },
      { limit: Infinity, rate: 0.37 }
    ],
    married: [
      { limit: 22000, rate: 0.10 },
      { limit: 89450, rate: 0.12 },
      { limit: 190750, rate: 0.22 },
      { limit: 364200, rate: 0.24 },
      { limit: 462500, rate: 0.32 },
      { limit: 693750, rate: 0.35 },
      { limit: Infinity, rate: 0.37 }
    ]
  };
  if (income < 0) throw new Error('Income cannot be negative');
  if (!brackets[filingStatus]) throw new Error('Invalid filing status');
  let tax = 0;
  let remaining = income;
  let prev = 0;
  for (const b of brackets[filingStatus]) {
    if (remaining <= 0) break;
    const taxable = Math.min(remaining, b.limit - prev);
    tax += taxable * b.rate;
    remaining -= taxable;
    prev = b.limit;
  }
  return Math.round(tax * 100) / 100;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculateTax };
}
