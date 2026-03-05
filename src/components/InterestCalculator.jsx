"use client";

import { useMemo, useState } from "react";
import styles from "./InterestCalculator.module.css";

const COMPOUNDING_OPTIONS = [
  { value: "annually", label: "Annually", periods: 1 },
  { value: "semi-annually", label: "Semi-annually", periods: 2 },
  { value: "quarterly", label: "Quarterly", periods: 4 },
  { value: "monthly", label: "Monthly", periods: 12 },
  { value: "weekly", label: "Weekly", periods: 52 },
  { value: "daily", label: "Daily", periods: 365 },
  { value: "continuous", label: "Continuous", periods: 365 },
];

const DEFAULT_VALUES = {
  interestType: "compound",
  initialInvestment: "20000",
  annualContribution: "5000",
  monthlyContribution: "0",
  interestRate: "5",
  compounding: "annually",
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

function toNumber(value) {
  return Number.parseFloat(value);
}

function calculateInterest(values) {
  const parsedInitial = toNumber(values.initialInvestment);
  const parsedAnnualContribution = toNumber(values.annualContribution);
  const parsedMonthlyContribution = toNumber(values.monthlyContribution);
  const parsedRate = toNumber(values.interestRate);
  const parsedYears = toNumber(values.years);
  const parsedTaxRate = toNumber(values.taxRate);
  const parsedInflationRate = toNumber(values.inflationRate);
  const compoundingOption = COMPOUNDING_OPTIONS.find(
    (option) => option.value === values.compounding
  );

  if (
    !Number.isFinite(parsedInitial) ||
    !Number.isFinite(parsedAnnualContribution) ||
    !Number.isFinite(parsedMonthlyContribution) ||
    !Number.isFinite(parsedRate) ||
    !Number.isFinite(parsedYears) ||
    !Number.isFinite(parsedTaxRate) ||
    !Number.isFinite(parsedInflationRate) ||
    !compoundingOption
  ) {
    return { error: "Please enter valid numbers in all fields.", result: null };
  }

  if (
    parsedInitial < 0 ||
    parsedAnnualContribution < 0 ||
    parsedMonthlyContribution < 0 ||
    parsedRate < 0 ||
    parsedYears <= 0 ||
    parsedTaxRate < 0 ||
    parsedTaxRate > 100 ||
    parsedInflationRate < 0
  ) {
    return {
      error:
        "Values must be valid and non-negative. Years must be greater than zero, and tax rate must be between 0 and 100.",
      result: null,
    };
  }

  const periodsPerYear = compoundingOption.periods;
  const totalPeriods = Math.max(1, Math.round(parsedYears * periodsPerYear));
  const annualRateDecimal = parsedRate / 100;
  const periodRate = annualRateDecimal / periodsPerYear;
  const taxFactor = 1 - parsedTaxRate / 100;
  const periodContribution =
    parsedAnnualContribution / periodsPerYear +
    (parsedMonthlyContribution * 12) / periodsPerYear;

  let principalInitial = parsedInitial;
  let principalContributions = 0;
  let interestOnInitial = 0;
  let interestOnContributions = 0;
  let endingBalance = 0;

  if (values.interestType === "simple") {
    for (let period = 0; period < totalPeriods; period += 1) {
      principalContributions += periodContribution;
      interestOnInitial += principalInitial * periodRate * taxFactor;
      interestOnContributions += principalContributions * periodRate * taxFactor;
    }

    endingBalance =
      principalInitial +
      principalContributions +
      interestOnInitial +
      interestOnContributions;
  } else {
    let bucketInitial = principalInitial;
    let bucketContributions = 0;

    for (let period = 0; period < totalPeriods; period += 1) {
      bucketContributions += periodContribution;
      principalContributions += periodContribution;

      const grossInitialInterest = bucketInitial * periodRate;
      const grossContributionInterest = bucketContributions * periodRate;

      const netInitialInterest = grossInitialInterest * taxFactor;
      const netContributionInterest = grossContributionInterest * taxFactor;

      bucketInitial += netInitialInterest;
      bucketContributions += netContributionInterest;
    }

    endingBalance = bucketInitial + bucketContributions;
    interestOnInitial = bucketInitial - principalInitial;
    interestOnContributions = bucketContributions - principalContributions;
  }

  const totalPrincipal = principalInitial + principalContributions;
  const totalInterestEarned = interestOnInitial + interestOnContributions;
  const buyingPowerAfterInflation =
    endingBalance / (1 + parsedInflationRate / 100) ** parsedYears;

  const safeEndingBalance = endingBalance <= 0 ? 1 : endingBalance;
  const initialPercent = (principalInitial / safeEndingBalance) * 100;
  const contributionPercent = (principalContributions / safeEndingBalance) * 100;
  const interestPercent = (totalInterestEarned / safeEndingBalance) * 100;

  return {
    error: "",
    result: {
      interestType: values.interestType,
      compoundingLabel: compoundingOption.label,
      endingBalance,
      totalPrincipal,
      totalContributions: principalContributions,
      totalInterestEarned,
      interestOnInitial,
      interestOnContributions,
      buyingPowerAfterInflation,
      initialPercent,
      contributionPercent,
      interestPercent,
    },
  };
}

export default function InterestCalculator() {
  const [interestType, setInterestType] = useState(DEFAULT_VALUES.interestType);
  const [initialInvestment, setInitialInvestment] = useState(
    DEFAULT_VALUES.initialInvestment
  );
  const [annualContribution, setAnnualContribution] = useState(
    DEFAULT_VALUES.annualContribution
  );
  const [monthlyContribution, setMonthlyContribution] = useState(
    DEFAULT_VALUES.monthlyContribution
  );
  const [interestRate, setInterestRate] = useState(DEFAULT_VALUES.interestRate);
  const [compounding, setCompounding] = useState(DEFAULT_VALUES.compounding);
  const [years, setYears] = useState(DEFAULT_VALUES.years);
  const [taxRate, setTaxRate] = useState(DEFAULT_VALUES.taxRate);
  const [inflationRate, setInflationRate] = useState(DEFAULT_VALUES.inflationRate);
  const [error, setError] = useState("");
  const [result, setResult] = useState(() => calculateInterest(DEFAULT_VALUES).result);

  const summary = useMemo(() => {
    if (!result) {
      return null;
    }

    return [
      { label: "Interest Type", value: result.interestType === "simple" ? "Simple" : "Compound" },
      { label: "Compounding", value: result.compoundingLabel },
      { label: "Ending Balance", value: formatCurrency(result.endingBalance) },
      { label: "Total Principal", value: formatCurrency(result.totalPrincipal) },
      { label: "Total Contributions", value: formatCurrency(result.totalContributions) },
      { label: "Total Interest Earned", value: formatCurrency(result.totalInterestEarned) },
      { label: "Interest On Initial Investment", value: formatCurrency(result.interestOnInitial) },
      {
        label: "Interest On Contributions",
        value: formatCurrency(result.interestOnContributions),
      },
      {
        label: "Buying Power After Inflation",
        value: formatCurrency(result.buyingPowerAfterInflation),
      },
      { label: "Initial Investment Share", value: `${result.initialPercent.toFixed(0)}%` },
      { label: "Contributions Share", value: `${result.contributionPercent.toFixed(0)}%` },
      { label: "Interest Share", value: `${result.interestPercent.toFixed(0)}%` },
    ];
  }, [result]);

  function handleSubmit(event) {
    event.preventDefault();
    const next = calculateInterest({
      interestType,
      initialInvestment,
      annualContribution,
      monthlyContribution,
      interestRate,
      compounding,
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
          <label htmlFor="interestType">Interest Type</label>
          <select
            id="interestType"
            value={interestType}
            onChange={(event) => setInterestType(event.target.value)}
          >
            <option value="compound">Compound Interest</option>
            <option value="simple">Simple Interest</option>
          </select>

          <label htmlFor="initialInvestment">Initial Investment ($)</label>
          <input
            id="initialInvestment"
            type="number"
            value={initialInvestment}
            onChange={(event) => setInitialInvestment(event.target.value)}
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
            placeholder="Example: 250"
          />

          <label htmlFor="interestRate">Interest Rate (% per year)</label>
          <input
            id="interestRate"
            type="number"
            step="0.01"
            value={interestRate}
            onChange={(event) => setInterestRate(event.target.value)}
            placeholder="Example: 5"
          />

          <label htmlFor="compounding">Compounding Frequency</label>
          <select
            id="compounding"
            value={compounding}
            onChange={(event) => setCompounding(event.target.value)}
          >
            {COMPOUNDING_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <label htmlFor="years">Investment Length (Years)</label>
          <input
            id="years"
            type="number"
            step="0.1"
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
            Enter your values and click Calculate to view your investment projection.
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
