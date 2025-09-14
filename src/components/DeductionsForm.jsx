import { useEffect } from "react";

// Standard deductions for 2025
const STANDARD_DEDUCTIONS_2025 = {
  single: 15000,
  married_separate: 15000,
  married_joint: 30000,
  widow: 30000,
  head_of_household: 22500,
};

export default function DeductionsForm({ filingStatus, deductionsData, setDeductionsData }) {
  // Automatically set standard deduction when filing status changes
  useEffect(() => {
    setDeductionsData((prev) => ({
      ...prev,
      standard: STANDARD_DEDUCTIONS_2025[filingStatus] || 0,
    }));
  }, [filingStatus, setDeductionsData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setDeductionsData({
      ...deductionsData,
      [name]: Number(value),
    });
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Enter Your Deductions</h2>

      <div>
        <label className="block font-medium text-gray-700">Standard Deduction ($)</label>
        <input
          type="number"
          name="standard"
          value={deductionsData.standard}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500 bg-gray-100"
          readOnly
        />
        <p className="text-sm text-gray-500 mt-1">
          Automatically set based on your filing status.
        </p>
      </div>

      <div>
        <label className="block font-medium text-gray-700">Itemized Deductions ($)</label>
        <input
          type="number"
          name="itemized"
          value={deductionsData.itemized}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500"
        />
        <p className="text-sm text-gray-500 mt-1">
          Enter only if you are itemizing deductions instead of taking the standard deduction.
        </p>
      </div>
    </div>
  );
}
