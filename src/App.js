import React, { useState } from "react";
import "./App.css"; // Import CSS file

export default function InstallmentCalculator() {
  const [contractValue, setContractValue] = useState("");
  const [contractYears, setContractYears] = useState("");
  const [result, setResult] = useState(null);

  // Truncate to 3 decimal places (no rounding)
  const truncate3 = (num) => {
    return Math.floor(num * 1000) / 1000;
  };

  const calculateInstallment = () => {
    let value = parseFloat(contractValue);
    let years = parseFloat(contractYears);

    if (isNaN(value) || isNaN(years) || value <= 0 || years <= 0) {
      setResult("Please enter valid positive numbers!");
      return;
    }

    let months = years * 12;
    let firstValue = truncate3(value / months);
    let secondValue = truncate3(firstValue * 10.33);
    let thirdValue = truncate3(secondValue / 100);
    let installment = truncate3(firstValue + thirdValue);

    setResult({
      months,
      firstValue,
      secondValue,
      thirdValue,
      installment,
    });
  };

  return (
    <div className="calculator-container">
      <h1 className="title">Installment Calculator</h1>

      <div className="input-group">
        <label>Contract Value:</label>
        <input
          type="number"
          value={contractValue}
          onChange={(e) => setContractValue(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>Contract Years:</label>
        <input
          type="number"
          value={contractYears}
          onChange={(e) => setContractYears(e.target.value)}
        />
      </div>

      <button className="calculate-btn" onClick={calculateInstallment}>
        Calculate
      </button>

      {result && typeof result === "object" && (
        <div className="result-box">
          <p><b>Total Contract Months:</b> {result.months}</p>
          <p><b>First Value (Contract ÷ Months):</b> {result.firstValue}</p>
          <p><b>Second Value (×10.33):</b> {result.secondValue}</p>
          <p><b>Third Value (÷100):</b> {result.thirdValue}</p>
          <p className="final-result">
            Final Installment: {result.installment}
          </p>
        </div>
      )}

      {typeof result === "string" && (
        <p className="error">{result}</p>
      )}
    </div>
  );
}
