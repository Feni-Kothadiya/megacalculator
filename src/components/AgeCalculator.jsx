"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import styles from "./AgeCalculator.module.css";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function getTodayInputValue() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseInputDate(value) {
  if (!value) {
    return null;
  }

  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) {
    return null;
  }

  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date;
}

function formatDisplayDate(date) {
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function daysInMonth(year, monthIndex) {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

function getDateDiff(startDate, endDate) {
  if (endDate < startDate) {
    return null;
  }

  let years = endDate.getUTCFullYear() - startDate.getUTCFullYear();
  let months = endDate.getUTCMonth() - startDate.getUTCMonth();
  let days = endDate.getUTCDate() - startDate.getUTCDate();

  if (days < 0) {
    months -= 1;
    let borrowMonth = endDate.getUTCMonth() - 1;
    let borrowYear = endDate.getUTCFullYear();

    if (borrowMonth < 0) {
      borrowMonth = 11;
      borrowYear -= 1;
    }

    days += daysInMonth(borrowYear, borrowMonth);
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = Math.floor((endDate.getTime() - startDate.getTime()) / MS_PER_DAY);

  return {
    years,
    months,
    days,
    totalDays,
  };
}

function runAgeCalculation({ mode, dob, asOfDate, startDate, endDate }) {
  if (mode === "dob") {
    const birth = parseInputDate(dob);
    const target = parseInputDate(asOfDate);

    if (!birth || !target) {
      return {
        error: "Please enter valid dates for date of birth and target date.",
        result: null,
      };
    }

    const diff = getDateDiff(birth, target);
    if (!diff) {
      return {
        error: "Target date must be on or after date of birth.",
        result: null,
      };
    }

    return {
      error: "",
      result: {
        title: "Exact Age",
        rows: [
          { label: "Date of Birth", value: formatDisplayDate(birth) },
          { label: "Age As Of", value: formatDisplayDate(target) },
          {
            label: "Age",
            value: `${diff.years} years, ${diff.months} months, ${diff.days} days`,
          },
          { label: "Total Days", value: diff.totalDays.toLocaleString("en-US") },
        ],
      },
    };
  }

  const start = parseInputDate(startDate);
  const end = parseInputDate(endDate);

  if (!start || !end) {
    return { error: "Please enter valid start and end dates.", result: null };
  }

  const diff = getDateDiff(start, end);
  if (!diff) {
    return { error: "End date must be on or after start date.", result: null };
  }

  return {
    error: "",
    result: {
      title: "Date Difference",
      rows: [
        { label: "Start Date", value: formatDisplayDate(start) },
        { label: "End Date", value: formatDisplayDate(end) },
        {
          label: "Difference",
          value: `${diff.years} years, ${diff.months} months, ${diff.days} days`,
        },
        { label: "Total Days", value: diff.totalDays.toLocaleString("en-US") },
      ],
    },
  };
}

const DEFAULT_VALUES = {
  mode: "dob",
  dob: "2000-03-15",
  asOfDate: "",
  startDate: "2020-01-01",
  endDate: "2023-06-01",
};

export default function AgeCalculator() {
  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const hydratedToday = isHydrated ? getTodayInputValue() : "";

  const [mode, setMode] = useState(DEFAULT_VALUES.mode);
  const [dob, setDob] = useState(DEFAULT_VALUES.dob);
  const [asOfDate, setAsOfDate] = useState(null);
  const [startDate, setStartDate] = useState(DEFAULT_VALUES.startDate);
  const [endDate, setEndDate] = useState(DEFAULT_VALUES.endDate);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const effectiveAsOfDate = asOfDate ?? hydratedToday;

  const resultRows = useMemo(() => (result ? result.rows : []), [result]);

  function handleSubmit(event) {
    event.preventDefault();
    const next = runAgeCalculation({
      mode,
      dob,
      asOfDate: effectiveAsOfDate,
      startDate,
      endDate,
    });
    setError(next.error);
    setResult(next.result);
  }

  return (
    <>
      <section className={styles.calculatorPanel}>
        <h2>Calculator</h2>

        <div className={styles.modeToggle}>
          <button
            type="button"
            className={mode === "dob" ? styles.activeTab : ""}
            onClick={() => setMode("dob")}
          >
            Calculate My Age
          </button>
          <button
            type="button"
            className={mode === "between" ? styles.activeTab : ""}
            onClick={() => setMode("between")}
          >
            Age Between Dates
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          {mode === "dob" ? (
            <>
              <label htmlFor="dob">Date of Birth</label>
              <input
                id="dob"
                type="date"
                value={dob}
                onChange={(event) => setDob(event.target.value)}
              />

              <label htmlFor="asOfDate">Calculate Age As Of</label>
              <input
                id="asOfDate"
                type="date"
                value={effectiveAsOfDate}
                onChange={(event) => setAsOfDate(event.target.value)}
              />
            </>
          ) : (
            <>
              <label htmlFor="startDate">Start Date</label>
              <input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(event) => setStartDate(event.target.value)}
              />

              <label htmlFor="endDate">End Date</label>
              <input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(event) => setEndDate(event.target.value)}
              />
            </>
          )}

          <button type="submit">
            {mode === "dob" ? "Calculate Age" : "Calculate Difference"}
          </button>
        </form>
      </section>

      <section className={styles.resultPanel} aria-live="polite">
        <h2>Result</h2>
        {error && <p className={styles.error}>{error}</p>}

        {!error && !result && (
          <p className={styles.placeholder}>
            Enter valid dates and click calculate to view results.
          </p>
        )}

        {!error && result && (
          <>
            <p className={styles.resultTitle}>{result.title}</p>
            <div className={styles.result}>
              {resultRows.map((item) => (
                <div key={item.label} className={styles.resultRow}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
