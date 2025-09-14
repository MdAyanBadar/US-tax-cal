import { useState } from "react";
import FilingStatusSelector from "./components/FilingStatusSelector";
import IncomeForm from "./components/IncomeForm";
import DeductionsForm from "./components/DeductionsForm";
import CreditsForm from "./components/CreditsForm";
import TaxSummary from "./components/TaxSummary";

export default function App() {
  const [step, setStep] = useState(1);

  const [filingStatus, setFilingStatus] = useState("single");
  const [incomeData, setIncomeData] = useState({ wages: 0, selfEmployment: 0, investments: 0 });
  const [deductionsData, setDeductionsData] = useState({ standard: 0, itemized: 0 });
  const [creditsData, setCreditsData] = useState({ childTaxCredit: 0, earnedIncomeCredit: 0 });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleReset = () => {
    setStep(1);
    setFilingStatus("single");
    setIncomeData({ wages: 0, selfEmployment: 0, investments: 0 });
    setDeductionsData({ standard: 0, itemized: 0 });
    setCreditsData({ childTaxCredit: 0, earnedIncomeCredit: 0 });
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">
          U.S. Tax Filing Wizard
        </h1>

        {step === 1 && (
          <div>
            <FilingStatusSelector filingStatus={filingStatus} setFilingStatus={setFilingStatus} />
            <div className="mt-4 flex justify-end">
              <button
                onClick={nextStep}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <IncomeForm incomeData={incomeData} setIncomeData={setIncomeData} />
            <div className="mt-4 flex justify-between">
              <button
                onClick={prevStep}
                className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-2 px-4 rounded-lg"
              >
                Back
              </button>
              <button
                onClick={nextStep}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
  <div>
    <DeductionsForm
      filingStatus={filingStatus}   // <-- pass filing status here
      deductionsData={deductionsData}
      setDeductionsData={setDeductionsData}
    />
    <div className="mt-4 flex justify-between">
      <button
        onClick={prevStep}
        className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-2 px-4 rounded-lg"
      >
        Back
      </button>
      <button
        onClick={nextStep}
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
      >
        Next
      </button>
    </div>
  </div>
)}


        {step === 4 && (
          <div>
            <CreditsForm creditsData={creditsData} setCreditsData={setCreditsData} />
            <div className="mt-4 flex justify-between">
              <button
                onClick={prevStep}
                className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-2 px-4 rounded-lg"
              >
                Back
              </button>
              <button
                onClick={nextStep}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg"
              >
                Calculate
              </button>
            </div>
          </div>
        )}

        {step === 5 && (
  <div>
    <TaxSummary
      incomeData={incomeData}
      deductionsData={deductionsData}
      creditsData={creditsData}
      filingStatus={filingStatus}
    />
    <div className="mt-4 flex justify-center">
      <button
        onClick={handleReset}
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
      >
        Start Over
      </button>
    </div>
  </div>
)}

      </div>
    </div>
  );
}
