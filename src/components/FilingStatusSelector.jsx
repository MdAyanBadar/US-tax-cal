export default function FilingStatusSelector({ filingStatus, setFilingStatus }) {
  const options = [
    "single",
    "married_joint",
    "married_separate",
    "head_of_household",
    "widow"
  ];

  return (
    <div className="space-y-2">
      <label className="block font-medium text-gray-700">Filing Status</label>
      <select
        value={filingStatus}
        onChange={(e) => setFilingStatus(e.target.value)}
        className="border rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-500"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt.replace("_", " ").toUpperCase()}
          </option>
        ))}
      </select>
    </div>
  );
}
