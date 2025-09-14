export default function IncomeForm({ incomeData, setIncomeData }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setIncomeData({
      ...incomeData,
      [name]: Number(value),
    });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Enter Your Income</h2>

      <div>
        <label className="block font-medium text-gray-700">Wages / Salary ($)</label>
        <input
          type="number"
          name="wages"
          value={incomeData.wages}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block font-medium text-gray-700">Self-Employment Income ($)</label>
        <input
          type="number"
          name="selfEmployment"
          value={incomeData.selfEmployment}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block font-medium text-gray-700">Investments / Dividends ($)</label>
        <input
          type="number"
          name="investments"
          value={incomeData.investments}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
}
