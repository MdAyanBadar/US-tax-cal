import { useState, useEffect } from "react";

const CHILD_TAX_CREDIT_PER_CHILD = 2000;

export default function CreditsForm({ creditsData, setCreditsData }) {
  const [hasChildren, setHasChildren] = useState(creditsData.childTaxCredit > 0);
  const [numChildren, setNumChildren] = useState(
    creditsData.childTaxCredit / CHILD_TAX_CREDIT_PER_CHILD || 0
  );

  // Update child tax credit whenever number of children changes
  useEffect(() => {
    const credit = hasChildren ? numChildren * CHILD_TAX_CREDIT_PER_CHILD : 0;
    setCreditsData((prev) => ({ ...prev, childTaxCredit: credit }));
  }, [hasChildren, numChildren, setCreditsData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCreditsData((prev) => ({ ...prev, [name]: Number(value) }));
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-2">Enter Your Tax Credits</h2>

      <div>
        <label className="block font-medium text-gray-700 mb-1">
          Do you have children?
        </label>
        <select
          value={hasChildren ? "yes" : "no"}
          onChange={(e) => setHasChildren(e.target.value === "yes")}
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500"
        >
          <option value="no">No</option>
          <option value="yes">Yes</option>
        </select>
      </div>

      {hasChildren && (
        <div>
          <label className="block font-medium text-gray-700">Number of Children</label>
          <input
            type="number"
            min="1"
            value={numChildren}
            onChange={(e) => setNumChildren(Number(e.target.value))}
            className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-sm text-gray-500 mt-1">
            Child Tax Credit will be automatically calculated (${CHILD_TAX_CREDIT_PER_CHILD} per child)
          </p>
        </div>
      )}

      <div>
        <label className="block font-medium text-gray-700">Earned Income Credit ($)</label>
        <input
          type="number"
          name="earnedIncomeCredit"
          value={creditsData.earnedIncomeCredit}
          onChange={handleChange}
          className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
}
