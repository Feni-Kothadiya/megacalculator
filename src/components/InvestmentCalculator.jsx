"use client";

import { useMemo, useState } from "react";
import styles from "./InvestmentCalculator.module.css";

const COMPOUND_OPTIONS = [
  { value: "1", label: "Annually", periods: 1 },
  { value: "2", label: "Semi-Annually", periods: 2 },
  { value: "4", label: "Quarterly", periods: 4 },
  { value: "12", label: "Monthly", periods: 12 },
];

const DEFAULT_VALUES = {
  startAmount: "20000",
  years: "10",
  returnRate: "6",
  compoundType: "1",
  contribution: "1000",
  contributionTime: "end",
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

function calculateInvestment(values) {
  const principal = Number.parseFloat(values.startAmount);
  const annualRate = Number.parseFloat(values.returnRate) / 100;
  const years = Number.parseFloat(values.years);
  const compoundingPeriods = Number.parseInt(values.compoundType, 10);
  const contribution = Number.parseFloat(values.contribution);
  const contributionTime = values.contributionTime;

  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(years) ||
    !Number.isInteger(compoundingPeriods) ||
    !Number.isFinite(contribution)
  ) {
    return { error: "Please fill all required fields with valid values.", result: null };
  }

  if (
    principal < 0 ||
    years <= 0 ||
    annualRate < 0 ||
    compoundingPeriods <= 0 ||
    contribution < 0
  ) {
    return {
      error:
        "Starting amount and contribution must be non-negative, years must be greater than zero, and return rate cannot be negative.",
      result: null,
    };
  }

  const totalPeriods = Math.round(years * compoundingPeriods);
  const periodicRate = annualRate / compoundingPeriods;

  let balance = principal * (1 + periodicRate) ** totalPeriods;

  for (let i = 1; i <= totalPeriods; i += 1) {
    if (contributionTime === "start") {
      balance += contribution * (1 + periodicRate) ** (totalPeriods - i + 1);
    } else {
      balance += contribution * (1 + periodicRate) ** (totalPeriods - i);
    }
  }

  const additionalContributions = contribution * totalPeriods;
  const totalContributions = principal + additionalContributions;
  const totalInterest = balance - totalContributions;

  return {
    error: "",
    result: {
      endBalance: balance,
      startAmount: principal,
      additionalContributions,
      totalContributions,
      totalInterest,
    },
  };
}

export default function InvestmentCalculator() {
  const [startAmount, setStartAmount] = useState(DEFAULT_VALUES.startAmount);
  const [years, setYears] = useState(DEFAULT_VALUES.years);
  const [returnRate, setReturnRate] = useState(DEFAULT_VALUES.returnRate);
  const [compoundType, setCompoundType] = useState(DEFAULT_VALUES.compoundType);
  const [contribution, setContribution] = useState(DEFAULT_VALUES.contribution);
  const [contributionTime, setContributionTime] = useState(DEFAULT_VALUES.contributionTime);
  const [error, setError] = useState("");
  const [result, setResult] = useState(() => calculateInvestment(DEFAULT_VALUES).result);

  const summary = useMemo(() => {
    if (!result) {
      return null;
    }

    return [
      { label: "End Balance", value: formatCurrency(result.endBalance) },
      { label: "Starting Amount", value: formatCurrency(result.startAmount) },
      {
        label: "Additional Contributions",
        value: formatCurrency(result.additionalContributions),
      },
      { label: "Total Contributions", value: formatCurrency(result.totalContributions) },
      { label: "Total Interest", value: formatCurrency(result.totalInterest) },
    ];
  }, [result]);

  function handleSubmit(event) {
    event.preventDefault();
    const next = calculateInvestment({
      startAmount,
      years,
      returnRate,
      compoundType,
      contribution,
      contributionTime,
    });
    setError(next.error);
    setResult(next.result);
  }

  return (
    <>
      <section className={styles.calculatorPanel}>
        <h2>Calculator</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="startAmount">Starting Amount ($)</label>
          <input
            id="startAmount"
            type="number"
            value={startAmount}
            onChange={(event) => setStartAmount(event.target.value)}
            placeholder="Example: 20000"
          />

          <label htmlFor="years">Investment Length (Years)</label>
          <input
            id="years"
            type="number"
            value={years}
            onChange={(event) => setYears(event.target.value)}
            placeholder="Example: 10"
          />

          <label htmlFor="returnRate">Return Rate (%)</label>
          <input
            id="returnRate"
            type="number"
            step="0.01"
            value={returnRate}
            onChange={(event) => setReturnRate(event.target.value)}
            placeholder="Example: 6"
          />

          <label htmlFor="compoundType">Compound Frequency</label>
          <select
            id="compoundType"
            value={compoundType}
            onChange={(event) => setCompoundType(event.target.value)}
          >
            {COMPOUND_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <label htmlFor="contribution">Additional Contribution ($)</label>
          <input
            id="contribution"
            type="number"
            value={contribution}
            onChange={(event) => setContribution(event.target.value)}
            placeholder="Example: 1000"
          />

          <label htmlFor="contributionTime">Contribution Timing</label>
          <select
            id="contributionTime"
            value={contributionTime}
            onChange={(event) => setContributionTime(event.target.value)}
          >
            <option value="end">End of each period</option>
            <option value="start">Start of each period</option>
          </select>

          <button type="submit">Calculate</button>
        </form>
      </section>

      <section className={styles.resultPanel} aria-live="polite">
        <h2>Result</h2>
        {error && <p className={styles.error}>{error}</p>}

        {!error && !result && (
          <p className={styles.placeholder}>
            Enter your investment values and click Calculate to view results.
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
