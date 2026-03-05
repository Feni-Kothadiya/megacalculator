"use client";

import { useMemo, useState } from "react";
import styles from "./PregnancyConceptionCalculator.module.css";

const METHOD_OPTIONS = [
  { value: "due-date", label: "Calculate From Due Date" },
  { value: "lmp", label: "Calculate From Last Menstrual Period (LMP)" },
  { value: "ultrasound", label: "Calculate From Ultrasound Date" },
];

const DEFAULT_VALUES = {
  method: "due-date",
  baseDate: "",
  cycleLength: "28",
  ultrasoundWeeks: "8",
  ultrasoundDays: "0",
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function addDays(date, days) {
  return new Date(date.getTime() + days * MS_PER_DAY);
}

function parseInputDate(value) {
  if (!value) {
    return null;
  }
  const [year, month, day] = value.split("-").map((part) => Number.parseInt(part, 10));
  if ([year, month, day].some((item) => Number.isNaN(item))) {
    return null;
  }
  return new Date(Date.UTC(year, month - 1, day));
}

function formatDate(date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function formatRange(startDate, endDate) {
  return `${formatDate(startDate)} - ${formatDate(endDate)}`;
}

function calculateConception(values) {
  const baseDate = parseInputDate(values.baseDate);
  if (!baseDate) {
    return { error: "Please select a valid date.", result: null };
  }

  let conceptionCenter = null;

  if (values.method === "due-date") {
    conceptionCenter = addDays(baseDate, -266);
  } else if (values.method === "lmp") {
    const cycleLength = Number.parseInt(values.cycleLength, 10);
    if (!Number.isInteger(cycleLength) || cycleLength < 21 || cycleLength > 40) {
      return {
        error: "Cycle length must be between 21 and 40 days.",
        result: null,
      };
    }
    const ovulationOffset = cycleLength - 14;
    conceptionCenter = addDays(baseDate, ovulationOffset);
  } else if (values.method === "ultrasound") {
    const ultrasoundWeeks = Number.parseInt(values.ultrasoundWeeks, 10);
    const ultrasoundDays = Number.parseInt(values.ultrasoundDays, 10);

    if (
      !Number.isInteger(ultrasoundWeeks) ||
      !Number.isInteger(ultrasoundDays) ||
      ultrasoundWeeks < 0 ||
      ultrasoundDays < 0 ||
      ultrasoundDays > 6
    ) {
      return {
        error: "Enter valid ultrasound gestational age (weeks and days).",
        result: null,
      };
    }

    const gestationDaysAtScan = ultrasoundWeeks * 7 + ultrasoundDays;
    const lmpDate = addDays(baseDate, -gestationDaysAtScan);
    conceptionCenter = addDays(lmpDate, 14);
  }

  if (!conceptionCenter) {
    return { error: "Unable to estimate conception date.", result: null };
  }

  const mostProbConceptionStart = addDays(conceptionCenter, -2);
  const mostProbConceptionEnd = addDays(conceptionCenter, 2);
  const mostProbIntercourseStart = addDays(mostProbConceptionStart, -3);
  const mostProbIntercourseEnd = mostProbConceptionEnd;

  const possibleConceptionStart = addDays(conceptionCenter, -3);
  const possibleConceptionEnd = addDays(conceptionCenter, 7);
  const possibleIntercourseStart = addDays(possibleConceptionStart, -5);
  const possibleIntercourseEnd = possibleConceptionEnd;

  return {
    error: "",
    result: {
      conceptionCenter,
      mostProbConceptionStart,
      mostProbConceptionEnd,
      mostProbIntercourseStart,
      mostProbIntercourseEnd,
      possibleConceptionStart,
      possibleConceptionEnd,
      possibleIntercourseStart,
      possibleIntercourseEnd,
    },
  };
}

export default function PregnancyConceptionCalculator() {
  const [method, setMethod] = useState(DEFAULT_VALUES.method);
  const [baseDate, setBaseDate] = useState(DEFAULT_VALUES.baseDate);
  const [cycleLength, setCycleLength] = useState(DEFAULT_VALUES.cycleLength);
  const [ultrasoundWeeks, setUltrasoundWeeks] = useState(DEFAULT_VALUES.ultrasoundWeeks);
  const [ultrasoundDays, setUltrasoundDays] = useState(DEFAULT_VALUES.ultrasoundDays);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const baseDateLabel = useMemo(() => {
    if (method === "lmp") {
      return "First Day of Last Period (LMP)";
    }
    if (method === "ultrasound") {
      return "Ultrasound Date";
    }
    return "Estimated Due Date";
  }, [method]);

  const summary = useMemo(() => {
    if (!result) {
      return null;
    }

    return [
      {
        label: "Most Probable Conception Dates",
        value: formatRange(result.mostProbConceptionStart, result.mostProbConceptionEnd),
      },
      {
        label: "Most Probable Dates of Sexual Intercourse",
        value: formatRange(result.mostProbIntercourseStart, result.mostProbIntercourseEnd),
      },
      {
        label: "Possible Conception Dates",
        value: formatRange(result.possibleConceptionStart, result.possibleConceptionEnd),
      },
      {
        label: "Possible Dates of Sexual Intercourse",
        value: formatRange(result.possibleIntercourseStart, result.possibleIntercourseEnd),
      },
    ];
  }, [result]);

  function handleSubmit(event) {
    event.preventDefault();
    const next = calculateConception({
      method,
      baseDate,
      cycleLength,
      ultrasoundWeeks,
      ultrasoundDays,
    });
    setError(next.error);
    setResult(next.result);
  }

  return (
    <>
      <section className={styles.calculatorPanel}>
        <h2>Calculator</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label htmlFor="method">Calculation Method</label>
          <select id="method" value={method} onChange={(event) => setMethod(event.target.value)}>
            {METHOD_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <label htmlFor="baseDate">{baseDateLabel}</label>
          <input
            id="baseDate"
            type="date"
            value={baseDate}
            onChange={(event) => setBaseDate(event.target.value)}
          />

          {method === "lmp" && (
            <>
              <label htmlFor="cycleLength">Cycle Length (Days)</label>
              <input
                id="cycleLength"
                type="number"
                value={cycleLength}
                onChange={(event) => setCycleLength(event.target.value)}
                min="21"
                max="40"
              />
            </>
          )}

          {method === "ultrasound" && (
            <div className={styles.inlineGrid}>
              <div>
                <label htmlFor="ultrasoundWeeks">Gestational Weeks at Scan</label>
                <input
                  id="ultrasoundWeeks"
                  type="number"
                  value={ultrasoundWeeks}
                  onChange={(event) => setUltrasoundWeeks(event.target.value)}
                  min="0"
                />
              </div>
              <div>
                <label htmlFor="ultrasoundDays">Additional Days</label>
                <input
                  id="ultrasoundDays"
                  type="number"
                  value={ultrasoundDays}
                  onChange={(event) => setUltrasoundDays(event.target.value)}
                  min="0"
                  max="6"
                />
              </div>
            </div>
          )}

          <button type="submit">Calculate</button>
        </form>
      </section>

      <section className={styles.resultPanel} aria-live="polite">
        <h2>Result</h2>
        {error && <p className={styles.error}>{error}</p>}

        {!error && !result && (
          <p className={styles.placeholder}>
            Enter your details and click calculate to estimate conception and fertile ranges.
          </p>
        )}

        {!error && summary && (
          <>
            <div className={styles.result}>
              {summary.map((item) => (
                <div key={item.label} className={styles.resultRow}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
            <p className={styles.disclaimer}>The results of this calculator are estimation only.</p>
          </>
        )}
      </section>
    </>
  );
}
