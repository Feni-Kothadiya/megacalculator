"use client";

import { useMemo, useState } from "react";
import styles from "./PregnancyCalculator.module.css";

const METHOD_OPTIONS = [
  { value: "lmp", label: "Last Menstrual Period (LMP)" },
  { value: "conception", label: "Conception Date" },
  { value: "ultrasound", label: "Ultrasound Date" },
  { value: "ivf", label: "IVF Transfer Date" },
];

const DEFAULT_VALUES = {
  method: "lmp",
  baseDate: "",
  ultrasoundWeeks: "8",
  ultrasoundDays: "0",
  embryoAgeDays: "5",
};

const MS_PER_DAY = 24 * 60 * 60 * 1000;

function parseInputDate(value) {
  if (!value) {
    return null;
  }
  const parts = value.split("-").map((item) => Number.parseInt(item, 10));
  if (parts.length !== 3 || parts.some((part) => Number.isNaN(part))) {
    return null;
  }
  const [year, month, day] = parts;
  return new Date(Date.UTC(year, month - 1, day));
}

function dateToInputValue(date) {
  const year = date.getUTCFullYear();
  const month = `${date.getUTCMonth() + 1}`.padStart(2, "0");
  const day = `${date.getUTCDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(date, days) {
  return new Date(date.getTime() + days * MS_PER_DAY);
}

function diffDays(fromDate, toDate) {
  return Math.floor((toDate.getTime() - fromDate.getTime()) / MS_PER_DAY);
}

function getTrimester(weeks) {
  if (weeks < 14) {
    return "First Trimester (Weeks 1-13)";
  }
  if (weeks < 28) {
    return "Second Trimester (Weeks 14-27)";
  }
  return "Third Trimester (Weeks 28-40)";
}

function formatDisplayDate(date) {
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function calculatePregnancy(values) {
  const baseDate = parseInputDate(values.baseDate);
  const today = parseInputDate(dateToInputValue(new Date()));

  if (!baseDate || !today) {
    return { error: "Please select a valid date.", result: null };
  }

  const ultrasoundWeeks = Number.parseInt(values.ultrasoundWeeks, 10);
  const ultrasoundDays = Number.parseInt(values.ultrasoundDays, 10);
  const embryoAgeDays = Number.parseInt(values.embryoAgeDays, 10);

  let dueDate = null;
  if (values.method === "lmp") {
    dueDate = addDays(baseDate, 280);
  } else if (values.method === "conception") {
    dueDate = addDays(baseDate, 266);
  } else if (values.method === "ultrasound") {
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
    const gestationAtScanDays = ultrasoundWeeks * 7 + ultrasoundDays;
    dueDate = addDays(baseDate, 280 - gestationAtScanDays);
  } else if (values.method === "ivf") {
    if (!Number.isInteger(embryoAgeDays) || embryoAgeDays < 0 || embryoAgeDays > 6) {
      return {
        error: "Embryo age must be between 0 and 6 days.",
        result: null,
      };
    }
    dueDate = addDays(baseDate, 266 - embryoAgeDays);
  }

  if (!dueDate) {
    return { error: "Unable to calculate due date. Please check your input.", result: null };
  }

  const lmpEquivalent = addDays(dueDate, -280);
  const gestationalDays = diffDays(lmpEquivalent, today);
  const clampedGestationalDays = Math.max(0, gestationalDays);
  const currentWeek = Math.floor(clampedGestationalDays / 7) + 1;
  const currentDay = clampedGestationalDays % 7;
  const trimester = getTrimester(currentWeek);
  const daysRemaining = Math.max(0, diffDays(today, dueDate));

  const milestoneItems = [
    { week: 5, text: "Pregnancy test positive (around Week 4-5)." },
    { week: 7, text: "Heartbeat may be detectable (around Week 6-7)." },
    { week: 12, text: "Miscarriage risk generally decreases around Week 12." },
    { week: 20, text: "Anatomy scan is commonly scheduled around Week 20." },
    { week: 24, text: "Viability milestone is around Week 24 with medical support." },
    { week: 37, text: "Week 37+ enters full-term window planning." },
  ];

  const nextMilestone =
    milestoneItems.find((item) => item.week > currentWeek) ??
    { week: 40, text: "Final full-term stage (Week 37-40)." };

  return {
    error: "",
    result: {
      dueDate,
      currentWeek,
      currentDay,
      trimester,
      daysRemaining,
      nextMilestone,
    },
  };
}

export default function PregnancyCalculator() {
  const [method, setMethod] = useState(DEFAULT_VALUES.method);
  const [baseDate, setBaseDate] = useState(DEFAULT_VALUES.baseDate);
  const [ultrasoundWeeks, setUltrasoundWeeks] = useState(DEFAULT_VALUES.ultrasoundWeeks);
  const [ultrasoundDays, setUltrasoundDays] = useState(DEFAULT_VALUES.ultrasoundDays);
  const [embryoAgeDays, setEmbryoAgeDays] = useState(DEFAULT_VALUES.embryoAgeDays);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const dateLabel = useMemo(() => {
    if (method === "conception") {
      return "Conception Date";
    }
    if (method === "ultrasound") {
      return "Ultrasound Date";
    }
    if (method === "ivf") {
      return "IVF Transfer Date";
    }
    return "First Day of LMP";
  }, [method]);

  const summary = useMemo(() => {
    if (!result) {
      return null;
    }
    return [
      { label: "Estimated Due Date", value: formatDisplayDate(result.dueDate) },
      {
        label: "Current Pregnancy Age",
        value: `Week ${result.currentWeek}, Day ${result.currentDay}`,
      },
      { label: "Current Trimester", value: result.trimester },
      { label: "Days Remaining", value: `${result.daysRemaining} days` },
      {
        label: `Next Milestone (Week ${result.nextMilestone.week})`,
        value: result.nextMilestone.text,
      },
    ];
  }, [result]);

  function handleSubmit(event) {
    event.preventDefault();
    const next = calculatePregnancy({
      method,
      baseDate,
      ultrasoundWeeks,
      ultrasoundDays,
      embryoAgeDays,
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

          <label htmlFor="baseDate">{dateLabel}</label>
          <input
            id="baseDate"
            type="date"
            value={baseDate}
            onChange={(event) => setBaseDate(event.target.value)}
          />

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

          {method === "ivf" && (
            <>
              <label htmlFor="embryoAgeDays">Embryo Age at Transfer (Days)</label>
              <select
                id="embryoAgeDays"
                value={embryoAgeDays}
                onChange={(event) => setEmbryoAgeDays(event.target.value)}
              >
                <option value="3">3-day embryo</option>
                <option value="5">5-day embryo</option>
              </select>
            </>
          )}

          <button type="submit">Calculate</button>
        </form>
      </section>

      <section className={styles.resultPanel} aria-live="polite">
        <h2>Result</h2>
        {error && <p className={styles.error}>{error}</p>}

        {!error && !result && (
          <p className={styles.placeholder}>
            Enter your details and click calculate to view due date and pregnancy timeline.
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
