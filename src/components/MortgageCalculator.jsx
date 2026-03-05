"use client";

import { useMemo, useState } from "react";
import styles from "./MortgageCalculator.module.css";

const DEFAULT_VALUES = {
  homePrice: "300000",
  downPayment: "60000",
  dpType: "amount",
  rate: "6.5",
  years: "30",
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

function calculateMortgage({ homePrice, downPayment, dpType, rate, years }) {
  const parsedHomePrice = Number.parseFloat(homePrice);
  const parsedDownPayment = Number.parseFloat(downPayment);
  const parsedRate = Number.parseFloat(rate);
  const parsedYears = Number.parseFloat(years);

  if (
    !Number.isFinite(parsedHomePrice) ||
    !Number.isFinite(parsedDownPayment) ||
    !Number.isFinite(parsedRate) ||
    !Number.isFinite(parsedYears)
  ) {
    return { error: "Please enter valid numbers in all fields.", result: null };
  }

  if (parsedHomePrice <= 0 || parsedYears <= 0 || parsedRate < 0 || parsedDownPayment < 0) {
    return {
      error: "Values must be positive, and interest rate cannot be negative.",
      result: null,
    };
  }

  const dpAmount =
    dpType === "percent"
      ? (parsedHomePrice * parsedDownPayment) / 100
      : parsedDownPayment;

  const loanAmount = parsedHomePrice - dpAmount;
  if (loanAmount <= 0) {
    return {
      error: "Down payment cannot be equal to or greater than home price.",
      result: null,
    };
  }

  const monthlyRate = parsedRate / 100 / 12;
  const payments = parsedYears * 12;

  const monthly =
    monthlyRate === 0
      ? loanAmount / payments
      : (loanAmount * monthlyRate * (1 + monthlyRate) ** payments) /
        ((1 + monthlyRate) ** payments - 1);

  const total = monthly * payments;
  const interest = total - loanAmount;

  return {
    error: "",
    result: {
      homePrice: parsedHomePrice,
      dpAmount,
      loanAmount,
      monthly,
      total,
      interest,
    },
  };
}

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(DEFAULT_VALUES.homePrice);
  const [downPayment, setDownPayment] = useState(DEFAULT_VALUES.downPayment);
  const [dpType, setDpType] = useState(DEFAULT_VALUES.dpType);
  const [rate, setRate] = useState(DEFAULT_VALUES.rate);
  const [years, setYears] = useState(DEFAULT_VALUES.years);
  const [error, setError] = useState("");
  const [result, setResult] = useState(
    () => calculateMortgage(DEFAULT_VALUES).result
  );

  const summary = useMemo(() => {
    if (!result) {
      return null;
    }

    return [
      { label: "Home Price", value: formatCurrency(result.homePrice) },
      { label: "Down Payment", value: formatCurrency(result.dpAmount) },
      { label: "Loan Amount", value: formatCurrency(result.loanAmount) },
      { label: "Monthly Payment", value: formatCurrency(result.monthly) },
      { label: "Total Interest", value: formatCurrency(result.interest) },
      { label: "Total Payment", value: formatCurrency(result.total) },
    ];
  }, [result]);

  function handleSubmit(event) {
    event.preventDefault();
    const next = calculateMortgage({
      homePrice,
      downPayment,
      dpType,
      rate,
      years,
    });

    setError(next.error);
    setResult(next.result);
  }

  return (
    <>
      <section className={styles.calculatorPanel}>
        <h2>Calculator</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="homePrice">Home Price ($)</label>
          <input
            id="homePrice"
            type="number"
            value={homePrice}
            onChange={(event) => setHomePrice(event.target.value)}
            placeholder="Example: 350000"
          />

          <label htmlFor="downPayment">Down Payment ($ or %)</label>
          <input
            id="downPayment"
            type="number"
            value={downPayment}
            onChange={(event) => setDownPayment(event.target.value)}
            placeholder="Example: 20000"
          />

          <label htmlFor="dpType">Down Payment Type</label>
          <select
            id="dpType"
            value={dpType}
            onChange={(event) => setDpType(event.target.value)}
          >
            <option value="amount">Amount ($)</option>
            <option value="percent">Percent (%)</option>
          </select>

          <label htmlFor="rate">Interest Rate (%)</label>
          <input
            id="rate"
            type="number"
            step="0.01"
            value={rate}
            onChange={(event) => setRate(event.target.value)}
            placeholder="Example: 6.5"
          />

          <label htmlFor="years">Loan Term (Years)</label>
          <input
            id="years"
            type="number"
            value={years}
            onChange={(event) => setYears(event.target.value)}
            placeholder="30"
          />

          <button type="submit">Calculate</button>
        </form>
      </section>

      <section className={styles.resultPanel} aria-live="polite">
        <h2>Result</h2>
        {error && <p className={styles.error}>{error}</p>}

        {!error && !result && (
          <p className={styles.placeholder}>
            Enter mortgage details and click Calculate to view results.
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
