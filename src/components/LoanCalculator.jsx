"use client";

import { useMemo, useState } from "react";
import styles from "./LoanCalculator.module.css";

const DEFAULT_VALUES = {
  loanAmount: "25000",
  rate: "8.5",
  years: "5",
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

function calculateLoan({ loanAmount, rate, years }) {
  const parsedLoanAmount = Number.parseFloat(loanAmount);
  const parsedRate = Number.parseFloat(rate);
  const parsedYears = Number.parseFloat(years);

  if (
    !Number.isFinite(parsedLoanAmount) ||
    !Number.isFinite(parsedRate) ||
    !Number.isFinite(parsedYears)
  ) {
    return { error: "Please enter valid numbers in all fields.", result: null };
  }

  if (parsedLoanAmount <= 0 || parsedYears <= 0 || parsedRate < 0) {
    return {
      error: "Loan amount and term must be positive, and interest rate cannot be negative.",
      result: null,
    };
  }

  const monthlyRate = parsedRate / 100 / 12;
  const payments = parsedYears * 12;

  const monthlyPayment =
    monthlyRate === 0
      ? parsedLoanAmount / payments
      : (parsedLoanAmount * monthlyRate * (1 + monthlyRate) ** payments) /
        ((1 + monthlyRate) ** payments - 1);

  const totalPayment = monthlyPayment * payments;
  const totalInterest = totalPayment - parsedLoanAmount;

  return {
    error: "",
    result: {
      loanAmount: parsedLoanAmount,
      rate: parsedRate,
      years: parsedYears,
      payments,
      monthlyPayment,
      totalPayment,
      totalInterest,
    },
  };
}

export default function LoanCalculator() {
  const [loanAmount, setLoanAmount] = useState(DEFAULT_VALUES.loanAmount);
  const [rate, setRate] = useState(DEFAULT_VALUES.rate);
  const [years, setYears] = useState(DEFAULT_VALUES.years);
  const [error, setError] = useState("");
  const [result, setResult] = useState(() => calculateLoan(DEFAULT_VALUES).result);

  const summary = useMemo(() => {
    if (!result) {
      return null;
    }

    return [
      { label: "Loan Amount", value: formatCurrency(result.loanAmount) },
      { label: "Interest Rate", value: `${result.rate}%` },
      { label: "Loan Term", value: `${result.years} years` },
      { label: "Number of Payments", value: `${result.payments.toLocaleString("en-US")}` },
      { label: "Monthly Payment", value: formatCurrency(result.monthlyPayment) },
      { label: "Total Interest", value: formatCurrency(result.totalInterest) },
      { label: "Total Payment", value: formatCurrency(result.totalPayment) },
    ];
  }, [result]);

  function handleSubmit(event) {
    event.preventDefault();
    const next = calculateLoan({ loanAmount, rate, years });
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
            placeholder="Example: 25000"
          />

          <label htmlFor="rate">Interest Rate (%)</label>
          <input
            id="rate"
            type="number"
            step="0.01"
            value={rate}
            onChange={(event) => setRate(event.target.value)}
            placeholder="Example: 8.5"
          />

          <label htmlFor="years">Loan Term (Years)</label>
          <input
            id="years"
            type="number"
            value={years}
            onChange={(event) => setYears(event.target.value)}
            placeholder="Example: 5"
          />

          <button type="submit">Calculate</button>
        </form>
      </section>

      <section className={styles.resultPanel} aria-live="polite">
        <h2>Result</h2>
        {error && <p className={styles.error}>{error}</p>}

        {!error && !result && (
          <p className={styles.placeholder}>
            Enter loan details and click Calculate to view results.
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
