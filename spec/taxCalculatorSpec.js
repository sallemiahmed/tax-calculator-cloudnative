const { calculateTax } = require('../taxCalculator.js');

describe('Tax Calculator', () => {
  it('returns 0 for zero income (single)', () => {
    expect(calculateTax(0, 'single')).toBe(0);
  });

  it('applies 10% bracket for low income (single)', () => {
    expect(calculateTax(10000, 'single')).toBe(1000);
  });

  it('applies compound brackets for mid income (single)', () => {
    // $50000 single: $1100 (10% of 11000) + $4047 (12% of 33725) + $1161 (22% of 5275) = 6308
    expect(calculateTax(50000, 'single')).toBeCloseTo(6307.50, 1);
  });

  it('applies 10% bracket for low income (married)', () => {
    expect(calculateTax(15000, 'married')).toBe(1500);
  });

  it('applies compound brackets for mid income (married)', () => {
    // $100000 married: 22000*0.10 + 67450*0.12 + 10550*0.22 = 2200 + 8094 + 2321 = 12615
    expect(calculateTax(100000, 'married')).toBeCloseTo(12615, 0);
  });

  it('throws for negative income', () => {
    expect(() => calculateTax(-100, 'single')).toThrowError('Income cannot be negative');
  });

  it('throws for invalid filing status', () => {
    expect(() => calculateTax(50000, 'invalid')).toThrowError('Invalid filing status');
  });
});
