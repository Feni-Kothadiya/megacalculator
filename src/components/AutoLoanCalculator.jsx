"use client";

import { useMemo, useState } from "react";
import styles from "./AutoLoanCalculator.module.css";

const DEFAULT_VALUES = {
  loanAmount: "15000",
  apr: "3",
  months: "60",
  vehicleType: "new",
};

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatCurrency(value) {
  return currencyFormatter.format(value);
}

function calculateAutoLoan({ loanAmount, apr, months, vehicleType }) {
  const parsedLoanAmount = Number.parseFloat(loanAmount);
  const parsedApr = Number.parseFloat(apr);
  const parsedMonths = Number.parseInt(months, 10);

  if (
    !Number.isFinite(parsedLoanAmount) ||
    !Number.isFinite(parsedApr) ||
    !Number.isInteger(parsedMonths)
  ) {
    return { error: "Please enter valid values in all fields.", result: null };
  }

  if (parsedLoanAmount <= 0 || parsedApr < 0 || parsedMonths <= 0) {
    return {
      error: "Loan amount and months must be positive, and APR cannot be negative.",
      result: null,
    };
  }

  const monthlyRate = parsedApr / 100 / 12;

  const monthlyPayment =
    monthlyRate === 0
      ? parsedLoanAmount / parsedMonths
      : (parsedLoanAmount * monthlyRate * (1 + monthlyRate) ** parsedMonths) /
        ((1 + monthlyRate) ** parsedMonths - 1);

  const totalAmountPaid = monthlyPayment * parsedMonths;
  const totalInterestPaid = totalAmountPaid - parsedLoanAmount;

  return {
    error: "",
    result: {
      vehicleType,
      loanAmount: parsedLoanAmount,
      apr: parsedApr,
      months: parsedMonths,
      monthlyPayment,
      totalAmountPaid,
      totalInterestPaid,
    },
  };
}

export default function AutoLoanCalculator() {
  const [loanAmount, setLoanAmount] = useState(DEFAULT_VALUES.loanAmount);
  const [apr, setApr] = useState(DEFAULT_VALUES.apr);
  const [months, setMonths] = useState(DEFAULT_VALUES.months);
  const [vehicleType, setVehicleType] = useState(DEFAULT_VALUES.vehicleType);
  const [error, setError] = useState("");
  const [result, setResult] = useState(() => calculateAutoLoan(DEFAULT_VALUES).result);

  const summary = useMemo(() => {
    if (!result) {
      return null;
    }

    return [
      { label: "Vehicle Type", value: result.vehicleType === "new" ? "New" : "Used" },
      { label: "Loan Amount", value: formatCurrency(result.loanAmount) },
      { label: "APR", value: `${result.apr}%` },
      { label: "Loan Term", value: `${result.months} months` },
      { label: "Monthly Payment", value: formatCurrency(result.monthlyPayment) },
      { label: "Total Interest", value: formatCurrency(result.totalInterestPaid) },
      { label: "Total Amount Paid", value: formatCurrency(result.totalAmountPaid) },
    ];
  }, [result]);

  function handleSubmit(event) {
    event.preventDefault();
    const next = calculateAutoLoan({ loanAmount, apr, months, vehicleType });
    setError(next.error);
    setResult(next.result);
  }

  return (
    <>
      <section className={styles.calculatorPanel}>
        <h2>Calculator</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="loanAmount">Loan Amount ($)</label>
          <input
            id="loanAmount"
            type="number"
            value={loanAmount}
            onChange={(event) => setLoanAmount(event.target.value)}
            placeholder="Example: 15000"
          />

          <label htmlFor="months">Loan Term (Months)</label>
          <input
            id="months"
            type="number"
            value={months}
            onChange={(event) => setMonths(event.target.value)}
            placeholder="Example: 60"
          />

          <label htmlFor="vehicleType">Vehicle Type</label>
          <select
            id="vehicleType"
            value={vehicleType}
            onChange={(event) => setVehicleType(event.target.value)}
          >
            <option value="new">New</option>
            <option value="used">Used</option>
          </select>

          <label htmlFor="apr">Interest Rate (APR %)</label>
          <input
            id="apr"
            type="number"
            step="0.01"
            value={apr}
            onChange={(event) => setApr(event.target.value)}
            placeholder="Example: 3.5"
          />

          <button type="submit">Calculate</button>
        </form>
      </section>

      <section className={styles.resultPanel} aria-live="polite">
        <h2>Result</h2>
        {error && <p className={styles.error}>{error}</p>}

        {!error && !result && (
          <p className={styles.placeholder}>
            Enter auto loan details and click Calculate to view results.
          </p>
        )}

        {!error && summary && (
          <div className={styles.result}>
            {summary.map((item) => (
              <div key={item.label} className={styles.resultRow}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
