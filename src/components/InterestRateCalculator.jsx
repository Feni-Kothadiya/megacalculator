"use client";

import { useMemo, useState } from "react";
import styles from "./InterestRateCalculator.module.css";

const DEFAULT_VALUES = {
  loanAmount: "32000",
  loanYears: "3",
  loanMonths: "0",
  monthlyPayment: "960",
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

function calculateInterestRate({ loanAmount, loanYears, loanMonths, monthlyPayment }) {
  const principal = Number.parseFloat(loanAmount);
  const years = Number.parseFloat(loanYears);
  const months = Number.parseFloat(loanMonths);
  const payment = Number.parseFloat(monthlyPayment);

  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(years) ||
    !Number.isFinite(months) ||
    !Number.isFinite(payment)
  ) {
    return { error: "Please enter valid values in all fields.", result: null };
  }

  if (principal <= 0 || years < 0 || months < 0 || payment <= 0) {
    return {
      error: "Loan amount and payment must be positive, and term values cannot be negative.",
      result: null,
    };
  }

  const totalPayments = Math.round(years * 12 + months);

  if (totalPayments <= 0) {
    return { error: "Loan term must be at least 1 month.", result: null };
  }

  const zeroRatePayment = principal / totalPayments;
  if (payment < zeroRatePayment) {
    return {
      error:
        "Monthly payment is too low for this loan amount and term. Increase payment or extend term.",
      result: null,
    };
  }

  if (Math.abs(payment - zeroRatePayment) < 1e-9) {
    return {
      error: "",
      result: {
        interestRatePercent: 0,
        totalPayments,
        totalPaid: payment * totalPayments,
        totalInterest: payment * totalPayments - principal,
      },
    };
  }

  function paymentForAnnualRate(annualRate) {
    const monthlyRate = annualRate / 12;
    if (monthlyRate === 0) {
      return principal / totalPayments;
    }
    return (
      (principal * monthlyRate) /
      (1 - (1 + monthlyRate) ** -totalPayments)
    );
  }

  let low = 0;
  let high = 1;

  while (paymentForAnnualRate(high) < payment && high < 100) {
    high *= 2;
  }

  let guess = 0;
  for (let i = 0; i < 60; i += 1) {
    guess = (low + high) / 2;
    const solvedPayment = paymentForAnnualRate(guess);
    if (solvedPayment > payment) {
      high = guess;
    } else {
      low = guess;
    }
  }

  const totalPaid = payment * totalPayments;
  const totalInterest = totalPaid - principal;

  return {
    error: "",
    result: {
      interestRatePercent: guess * 100,
      totalPayments,
      totalPaid,
      totalInterest,
    },
  };
}

export default function InterestRateCalculator() {
  const [loanAmount, setLoanAmount] = useState(DEFAULT_VALUES.loanAmount);
  const [loanYears, setLoanYears] = useState(DEFAULT_VALUES.loanYears);
  const [loanMonths, setLoanMonths] = useState(DEFAULT_VALUES.loanMonths);
  const [monthlyPayment, setMonthlyPayment] = useState(DEFAULT_VALUES.monthlyPayment);
  const [error, setError] = useState("");
  const [result, setResult] = useState(() => calculateInterestRate(DEFAULT_VALUES).result);

  const summary = useMemo(() => {
    if (!result) {
      return null;
    }

    return [
      { label: "Interest Rate (APR)", value: `${result.interestRatePercent.toFixed(3)}%` },
      { label: "Number of Payments", value: result.totalPayments.toLocaleString("en-US") },
      { label: "Total of Payments", value: formatCurrency(result.totalPaid) },
      { label: "Total Interest Paid", value: formatCurrency(result.totalInterest) },
    ];
  }, [result]);

  function handleSubmit(event) {
    event.preventDefault();
    const next = calculateInterestRate({
      loanAmount,
      loanYears,
      loanMonths,
      monthlyPayment,
    });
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
            placeholder="Example: 32000"
          />

          <label htmlFor="loanYears">Loan Term (Years)</label>
          <input
            id="loanYears"
            type="number"
            value={loanYears}
            onChange={(event) => setLoanYears(event.target.value)}
            placeholder="Example: 3"
          />

          <label htmlFor="loanMonths">Loan Term (Months)</label>
          <input
            id="loanMonths"
            type="number"
            value={loanMonths}
            onChange={(event) => setLoanMonths(event.target.value)}
            placeholder="Example: 0"
          />

          <label htmlFor="monthlyPayment">Monthly Payment ($)</label>
          <input
            id="monthlyPayment"
            type="number"
            value={monthlyPayment}
            onChange={(event) => setMonthlyPayment(event.target.value)}
            placeholder="Example: 960"
          />

          <button type="submit">Calculate Interest Rate</button>
        </form>
      </section>

      <section className={styles.resultPanel} aria-live="polite">
        <h2>Result</h2>
        {error && <p className={styles.error}>{error}</p>}

        {!error && !result && (
          <p className={styles.placeholder}>
            Enter loan details and click calculate to view results.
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
