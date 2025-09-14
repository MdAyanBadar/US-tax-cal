import { useState } from "react";

export default function TaxForm({ onSubmit }) {
  const [income, setIncome] = useState("");
  const [deductions, setDeductions] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ income: Number(income), deductions: Number(deductions) });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block font-medium text-gray-700">
          Annual Income ($)
        </label>
        <input
          type="number"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label className="block font-medium text-gray-700">
          Deductions ($)
        </label>
        <input
          type="number"
          value={deductions}
          onChange={(e) => setDeductions(e.target.value)}
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg shadow-md transition"
      >
        Calculate Tax
      </button>
    </form>
  );
}
