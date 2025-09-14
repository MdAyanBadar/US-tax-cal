// src/utils/taxCalculator.js

const brackets = {
  single: [
    { rate: 0.10, min: 0, max: 11925 },
    { rate: 0.12, min: 11925, max: 48475 },
    { rate: 0.22, min: 48475, max: 103350 },
    { rate: 0.24, min: 103350, max: 197300 },
    { rate: 0.32, min: 197300, max: 250525 },
    { rate: 0.35, min: 250525, max: 626350 },
    { rate: 0.37, min: 626350, max: Infinity },
  ],
  married_joint: [
    { rate: 0.10, min: 0, max: 23850 },
    { rate: 0.12, min: 23850, max: 96950 },
    { rate: 0.22, min: 96950, max: 206700 },
    { rate: 0.24, min: 206700, max: 394600 },
    { rate: 0.32, min: 394600, max: 501050 },
    { rate: 0.35, min: 501050, max: 751600 },
    { rate: 0.37, min: 751600, max: Infinity },
  ],
  // ...other filing statuses
};

export default function calculateTax(incomeData, deductionsData, creditsData, filingStatus) {
  if (!brackets[filingStatus]) return { taxableIncome: 0, taxOwed: 0, taxBreakdown: [] };

  const totalIncome = Object.values(incomeData).reduce((sum, val) => sum + val, 0);
  const deduction = Math.max(deductionsData.standard || 0, deductionsData.itemized || 0);
  const taxableIncome = Math.max(0, totalIncome - deduction);

  let taxOwed = 0;
  let taxBreakdown = [];

  for (const bracket of brackets[filingStatus]) {
    if (taxableIncome > bracket.min) {
      const incomeInBracket = Math.min(taxableIncome, bracket.max) - bracket.min;
      const taxInBracket = incomeInBracket * bracket.rate;
      taxOwed += taxInBracket;
      taxBreakdown.push({ rate: bracket.rate, incomeInBracket, taxInBracket });
    }
  }

  const totalCredits = Object.values(creditsData).reduce((sum, val) => sum + val, 0);
  taxOwed = Math.max(0, taxOwed - totalCredits);

  return { taxableIncome, taxOwed, taxBreakdown, totalIncome, deduction, totalCredits };
}
