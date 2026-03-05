"use client";

import { useMemo, useState } from "react";
import styles from "./CompoundInterestCalculator.module.css";

const FREQUENCY_OPTIONS = [
  { value: "1", label: "Annually", periods: 1 },
  { value: "2", label: "Semi-Annually", periods: 2 },
  { value: "4", label: "Quarterly", periods: 4 },
  { value: "12", label: "Monthly", periods: 12 },
];

const DEFAULT_VALUES = {
  initialAmount: "20000",
  annualContribution: "5000",
  monthlyContribution: "0",
  interestRate: "5",
  compoundFrequency: "1",
  years: "5",
  taxRate: "0",
  inflationRate: "3",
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

function calculateCompound(values) {
  const principal = Number.parseFloat(values.initialAmount);
  const annualContribution = Number.parseFloat(values.annualContribution);
  const monthlyContribution = Number.parseFloat(values.monthlyContribution);
  const annualRate = Number.parseFloat(values.interestRate) / 100;
  const periodsPerYear = Number.parseInt(values.compoundFrequency, 10);
  const years = Number.parseFloat(values.years);
  const taxRate = Number.parseFloat(values.taxRate) / 100;
  const inflationRate = Number.parseFloat(values.inflationRate) / 100;

  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualContribution) ||
    !Number.isFinite(monthlyContribution) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(periodsPerYear) ||
    !Number.isFinite(years) ||
    !Number.isFinite(taxRate) ||
    !Number.isFinite(inflationRate)
  ) {
    return { error: "Please enter valid values in all fields.", result: null };
  }

  if (
    principal < 0 ||
    annualContribution < 0 ||
    monthlyContribution < 0 ||
    annualRate < 0 ||
    periodsPerYear <= 0 ||
    years <= 0 ||
    taxRate < 0 ||
    taxRate > 1 ||
    inflationRate < 0
  ) {
    return {
      error:
        "Values must be non-negative. Years must be greater than zero. Tax rate must be between 0 and 100.",
      result: null,
    };
  }

  const totalPeriods = Math.round(years * periodsPerYear);
  const periodRate = annualRate / periodsPerYear;
  const periodContribution =
    annualContribution / periodsPerYear + (monthlyContribution * 12) / periodsPerYear;

  let balance = principal;
  let contributionTotal = 0;

  for (let i = 0; i < totalPeriods; i += 1) {
    balance *= 1 + periodRate;
    balance += periodContribution;
    contributionTotal += periodContribution;
  }

  const totalPrincipal = principal + contributionTotal;
  const totalInterest = balance - totalPrincipal;
  const interestAfterTax = totalInterest * (1 - taxRate);
  const inflationAdjustedValue = balance / (1 + inflationRate) ** years;
  const effectiveAnnualRate = (1 + annualRate / periodsPerYear) ** periodsPerYear - 1;
  const rateOfReturn = totalPrincipal === 0 ? 0 : (totalInterest / totalPrincipal) * 100;

  return {
    error: "",
    result: {
      balance,
      totalPrincipal,
      contributionTotal,
      totalInterest,
      interestAfterTax,
      inflationAdjustedValue,
      effectiveAnnualRate,
      rateOfReturn,
    },
  };
}

export default function CompoundInterestCalculator() {
  const [initialAmount, setInitialAmount] = useState(DEFAULT_VALUES.initialAmount);
  const [annualContribution, setAnnualContribution] = useState(DEFAULT_VALUES.annualContribution);
  const [monthlyContribution, setMonthlyContribution] = useState(
    DEFAULT_VALUES.monthlyContribution
  );
  const [interestRate, setInterestRate] = useState(DEFAULT_VALUES.interestRate);
  const [compoundFrequency, setCompoundFrequency] = useState(DEFAULT_VALUES.compoundFrequency);
  const [years, setYears] = useState(DEFAULT_VALUES.years);
  const [taxRate, setTaxRate] = useState(DEFAULT_VALUES.taxRate);
  const [inflationRate, setInflationRate] = useState(DEFAULT_VALUES.inflationRate);
  const [error, setError] = useState("");
  const [result, setResult] = useState(() => calculateCompound(DEFAULT_VALUES).result);

  const summary = useMemo(() => {
    if (!result) {
      return null;
    }

    return [
      { label: "Ending Balance", value: formatCurrency(result.balance) },
      { label: "Total Principal", value: formatCurrency(result.totalPrincipal) },
      { label: "Total Contributions", value: formatCurrency(result.contributionTotal) },
      { label: "Total Interest", value: formatCurrency(result.totalInterest) },
      { label: "Interest After Tax", value: formatCurrency(result.interestAfterTax) },
      {
        label: "Inflation-Adjusted Value",
        value: formatCurrency(result.inflationAdjustedValue),
      },
      { label: "Effective Annual Rate", value: `${(result.effectiveAnnualRate * 100).toFixed(2)}%` },
      { label: "Rate of Return", value: `${result.rateOfReturn.toFixed(2)}%` },
    ];
  }, [result]);

  function handleSubmit(event) {
    event.preventDefault();
    const next = calculateCompound({
      initialAmount,
      annualContribution,
      monthlyContribution,
      interestRate,
      compoundFrequency,
      years,
      taxRate,
      inflationRate,
    });
    setError(next.error);
    setResult(next.result);
  }

  return (
    <>
      <section className={styles.calculatorPanel}>
        <h2>Calculator</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="initialAmount">Initial Investment ($)</label>
          <input
            id="initialAmount"
            type="number"
            value={initialAmount}
            onChange={(event) => setInitialAmount(event.target.value)}
            placeholder="Example: 20000"
          />

          <label htmlFor="annualContribution">Annual Contribution ($)</label>
          <input
            id="annualContribution"
            type="number"
            value={annualContribution}
            onChange={(event) => setAnnualContribution(event.target.value)}
            placeholder="Example: 5000"
          />

          <label htmlFor="monthlyContribution">Monthly Contribution ($)</label>
          <input
            id="monthlyContribution"
            type="number"
            value={monthlyContribution}
            onChange={(event) => setMonthlyContribution(event.target.value)}
            placeholder="Example: 0"
          />

          <label htmlFor="interestRate">Annual Interest Rate (%)</label>
          <input
            id="interestRate"
            type="number"
            step="0.01"
            value={interestRate}
            onChange={(event) => setInterestRate(event.target.value)}
            placeholder="Example: 5"
          />

          <label htmlFor="compoundFrequency">Compounding Frequency</label>
          <select
            id="compoundFrequency"
            value={compoundFrequency}
            onChange={(event) => setCompoundFrequency(event.target.value)}
          >
            {FREQUENCY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <label htmlFor="years">Investment Length (Years)</label>
          <input
            id="years"
            type="number"
            value={years}
            onChange={(event) => setYears(event.target.value)}
            placeholder="Example: 5"
          />

          <label htmlFor="taxRate">Tax Rate (%)</label>
          <input
            id="taxRate"
            type="number"
            step="0.01"
            value={taxRate}
            onChange={(event) => setTaxRate(event.target.value)}
            placeholder="Example: 0"
          />

          <label htmlFor="inflationRate">Inflation Rate (%)</label>
          <input
            id="inflationRate"
            type="number"
            step="0.01"
            value={inflationRate}
            onChange={(event) => setInflationRate(event.target.value)}
            placeholder="Example: 3"
          />

          <button type="submit">Calculate</button>
        </form>
      </section>

      <section className={styles.resultPanel} aria-live="polite">
        <h2>Result</h2>
        {error && <p className={styles.error}>{error}</p>}

        {!error && !result && (
          <p className={styles.placeholder}>
            Enter your investment details and click Calculate to view results.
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
