"use client";

import { useMemo, useState } from "react";
import styles from "./RetirementCalculator.module.css";

const DEFAULT_VALUES = {
  currentAge: "50",
  retirementAge: "65",
  currentSavings: "50000",
  monthlyContribution: "500",
  annualReturn: "7",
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

function calculateRetirement(values) {
  const currentAge = Number.parseFloat(values.currentAge);
  const retirementAge = Number.parseFloat(values.retirementAge);
  const currentSavings = Number.parseFloat(values.currentSavings);
  const monthlyContribution = Number.parseFloat(values.monthlyContribution);
  const annualReturn = Number.parseFloat(values.annualReturn);

  if (
    !Number.isFinite(currentAge) ||
    !Number.isFinite(retirementAge) ||
    !Number.isFinite(currentSavings) ||
    !Number.isFinite(monthlyContribution) ||
    !Number.isFinite(annualReturn)
  ) {
    return { error: "Please enter valid values in all fields.", result: null };
  }

  if (
    currentAge < 0 ||
    retirementAge <= currentAge ||
    currentSavings < 0 ||
    monthlyContribution < 0 ||
    annualReturn < 0
  ) {
    return {
      error:
        "Retirement age must be greater than current age, and all monetary values and return rate must be non-negative.",
      result: null,
    };
  }

  const yearsToRetirement = retirementAge - currentAge;
  const totalMonths = yearsToRetirement * 12;
  const monthlyRate = annualReturn / 100 / 12;

  const totalAtRetirement =
    monthlyRate === 0
      ? currentSavings + monthlyContribution * totalMonths
      : currentSavings * (1 + monthlyRate) ** totalMonths +
        monthlyContribution * (((1 + monthlyRate) ** totalMonths - 1) / monthlyRate);

  const totalContributed = currentSavings + monthlyContribution * totalMonths;
  const interestEarned = totalAtRetirement - totalContributed;

  return {
    error: "",
    result: {
      yearsToRetirement,
      totalAtRetirement,
      totalContributed,
      interestEarned,
    },
  };
}

export default function RetirementCalculator() {
  const [currentAge, setCurrentAge] = useState(DEFAULT_VALUES.currentAge);
  const [retirementAge, setRetirementAge] = useState(DEFAULT_VALUES.retirementAge);
  const [currentSavings, setCurrentSavings] = useState(DEFAULT_VALUES.currentSavings);
  const [monthlyContribution, setMonthlyContribution] = useState(
    DEFAULT_VALUES.monthlyContribution
  );
  const [annualReturn, setAnnualReturn] = useState(DEFAULT_VALUES.annualReturn);
  const [error, setError] = useState("");
  const [result, setResult] = useState(() => calculateRetirement(DEFAULT_VALUES).result);

  const summary = useMemo(() => {
    if (!result) {
      return null;
    }

    return [
      { label: `Total at Retirement (${result.yearsToRetirement} Years)`, value: formatCurrency(result.totalAtRetirement) },
      { label: "Total Contributed", value: formatCurrency(result.totalContributed) },
      { label: "Interest Earned", value: formatCurrency(result.interestEarned) },
    ];
  }, [result]);

  function handleSubmit(event) {
    event.preventDefault();
    const next = calculateRetirement({
      currentAge,
      retirementAge,
      currentSavings,
      monthlyContribution,
      annualReturn,
    });
    setError(next.error);
    setResult(next.result);
  }

  return (
    <>
      <section className={styles.calculatorPanel}>
        <h2>Calculator</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="currentAge">Current Age</label>
          <input
            id="currentAge"
            type="number"
            value={currentAge}
            onChange={(event) => setCurrentAge(event.target.value)}
            placeholder="Example: 50"
          />

          <label htmlFor="retirementAge">Retirement Age</label>
          <input
            id="retirementAge"
            type="number"
            value={retirementAge}
            onChange={(event) => setRetirementAge(event.target.value)}
            placeholder="Example: 65"
          />

          <label htmlFor="currentSavings">Current Savings ($)</label>
          <input
            id="currentSavings"
            type="number"
            value={currentSavings}
            onChange={(event) => setCurrentSavings(event.target.value)}
            placeholder="Example: 50000"
          />

          <label htmlFor="monthlyContribution">Monthly Contribution ($)</label>
          <input
            id="monthlyContribution"
            type="number"
            value={monthlyContribution}
            onChange={(event) => setMonthlyContribution(event.target.value)}
            placeholder="Example: 500"
          />

          <label htmlFor="annualReturn">Expected Annual Return (%)</label>
          <input
            id="annualReturn"
            type="number"
            step="0.01"
            value={annualReturn}
            onChange={(event) => setAnnualReturn(event.target.value)}
            placeholder="Example: 7"
          />

          <button type="submit">Calculate</button>
        </form>
      </section>

      <section className={styles.resultPanel} aria-live="polite">
        <h2>Result</h2>
        {error && <p className={styles.error}>{error}</p>}

        {!error && !result && (
          <p className={styles.placeholder}>
            Enter your retirement details and click Calculate to view projection.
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
