import calculateTax from "../utils/taxCalculator";

export default function TaxSummary({ incomeData, deductionsData, creditsData, filingStatus }) {
  if (!incomeData || !deductionsData || !creditsData || !filingStatus) {
    return (
      <div className="mt-6 p-6 border rounded-lg bg-gray-50 shadow-sm text-gray-500">
        No tax information available yet.
      </div>
    );
  }

  const result = calculateTax(incomeData, deductionsData, creditsData, filingStatus);

  const deductionUsed = Math.max(deductionsData.standard || 0, deductionsData.itemized || 0);
  const totalIncome = Object.values(incomeData).reduce((sum, val) => sum + val, 0);
  const totalCredits = Object.values(creditsData).reduce((sum, val) => sum + val, 0);
  const effectiveTaxRate = totalIncome > 0 ? ((result.taxOwed / totalIncome) * 100).toFixed(2) : 0;

  return (
    <div className="mt-6 p-6 border rounded-lg bg-blue-50 shadow-sm space-y-4">
      <h2 className="text-2xl font-bold text-blue-700 mb-3">Tax Summary</h2>

      <p className="text-gray-700"><strong>Filing Status:</strong> {filingStatus.replace(/_/g, " ")}</p>
      <p className="text-gray-700"><strong>Total Income:</strong> ${totalIncome.toLocaleString()}</p>
      <p className="text-gray-700"><strong>Deduction Applied:</strong> ${deductionUsed.toLocaleString()}</p>
      <p className="text-gray-700"><strong>Taxable Income:</strong> ${result.taxableIncome.toLocaleString()}</p>

      {/* Tax bracket breakdown */}
      <h3 className="text-lg font-semibold text-blue-600 mt-2">Tax Bracket Breakdown</h3>
      <div className="ml-4">
        {result.taxBreakdown && result.taxBreakdown.length > 0 ? (
          result.taxBreakdown.map((b, idx) => (
            <p key={idx} className="text-gray-700">
              { (b.rate * 100).toFixed(0) }%: ${b.incomeInBracket.toLocaleString()} → ${b.taxInBracket.toLocaleString()}
            </p>
          ))
        ) : (
          <p className="text-gray-700">No tax bracket data available.</p>
        )}
      </div>

      <h3 className="text-lg font-semibold text-blue-600 mt-2">Tax Credits Applied</h3>
      <p className="text-gray-700"><strong>Total Credits:</strong> ${totalCredits.toLocaleString()}</p>
      <div className="ml-4 text-gray-700">
        {creditsData.childTaxCredit > 0 && (
          <p>Child Tax Credit: ${creditsData.childTaxCredit.toLocaleString()}</p>
        )}
        {creditsData.earnedIncomeCredit > 0 && (
          <p>Earned Income Credit: ${creditsData.earnedIncomeCredit.toLocaleString()}</p>
        )}
      </div>

      <p className="text-gray-700 font-semibold mt-2">
        <strong>Estimated Tax Owed:</strong> ${result.taxOwed.toLocaleString()}
      </p>
      <p className="text-gray-700">
        <strong>Effective Tax Rate:</strong> {effectiveTaxRate}%
      </p>
    </div>
  );
}
