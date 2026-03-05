"use client";

import { useMemo, useState } from "react";
import styles from "./UniversalCalculator.module.css";

const CURRENCY_RATES = {
  USD: 1,
  EUR: 0.92,
  INR: 82.5,
  GBP: 0.79,
};

function formatNumber(value) {
  if (!Number.isFinite(value)) {
    return "Error";
  }
  return Number(value.toFixed(6)).toLocaleString("en-US");
}

function getVariant(slug) {
  if (slug === "word-counter") return "word";
  if (slug === "password-generator") return "password";
  if (slug === "odd-even-checker") return "oddEven";
  if (slug === "decimal-binary-converter") return "decimalBinary";
  if (slug === "countdown-timer") return "countdown";
  if (slug === "leap-year-checker") return "leap";
  if (slug === "currency-converter") return "currency";
  return "numeric";
}

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function buildPassword(length, includeUpper, includeNumbers, includeSymbols) {
  let chars = "abcdefghijklmnopqrstuvwxyz";
  if (includeUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (includeNumbers) chars += "0123456789";
  if (includeSymbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";

  let output = "";
  for (let i = 0; i < length; i += 1) {
    const idx = Math.floor(Math.random() * chars.length);
    output += chars[idx];
  }
  return output;
}

export default function UniversalCalculator({ toolName, toolSlug }) {
  const variant = useMemo(() => getVariant(toolSlug), [toolSlug]);

  const [a, setA] = useState("100");
  const [b, setB] = useState("10");
  const [operation, setOperation] = useState("multiply");
  const [resultRows, setResultRows] = useState([]);
  const [error, setError] = useState("");

  const [text, setText] = useState("");
  const [year, setYear] = useState("2026");
  const [decimalInput, setDecimalInput] = useState("42");
  const [binaryInput, setBinaryInput] = useState("101010");
  const [targetDate, setTargetDate] = useState("2026-12-31");
  const [amount, setAmount] = useState("100");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [passwordLength, setPasswordLength] = useState("12");
  const [useUpper, setUseUpper] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(false);

  function handleNumericSubmit(event) {
    event.preventDefault();
    const parsedA = Number.parseFloat(a);
    const parsedB = Number.parseFloat(b);

    if (!Number.isFinite(parsedA) || !Number.isFinite(parsedB)) {
      setError("Please enter valid numbers.");
      setResultRows([]);
      return;
    }

    let value = 0;
    if (operation === "add") value = parsedA + parsedB;
    if (operation === "subtract") value = parsedA - parsedB;
    if (operation === "multiply") value = parsedA * parsedB;
    if (operation === "divide") value = parsedB === 0 ? Number.NaN : parsedA / parsedB;
    if (operation === "percentOf") value = (parsedA * parsedB) / 100;
    if (operation === "percentChange") {
      value = parsedA === 0 ? Number.NaN : ((parsedB - parsedA) / parsedA) * 100;
    }

    if (!Number.isFinite(value)) {
      setError("Calculation could not be completed with the current values.");
      setResultRows([]);
      return;
    }

    setError("");
    setResultRows([
      { label: "Tool", value: toolName },
      { label: "Input A", value: formatNumber(parsedA) },
      { label: "Input B", value: formatNumber(parsedB) },
      { label: "Result", value: formatNumber(value) },
    ]);
  }

  function handleWordCounterSubmit(event) {
    event.preventDefault();
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, "").length;
    const lines = text ? text.split(/\r?\n/).length : 0;
    setError("");
    setResultRows([
      { label: "Words", value: words.toLocaleString("en-US") },
      { label: "Characters", value: chars.toLocaleString("en-US") },
      { label: "Characters (No Spaces)", value: charsNoSpaces.toLocaleString("en-US") },
      { label: "Lines", value: lines.toLocaleString("en-US") },
    ]);
  }

  function handlePasswordSubmit(event) {
    event.preventDefault();
    const len = Number.parseInt(passwordLength, 10);
    if (!Number.isInteger(len) || len < 4 || len > 64) {
      setError("Password length must be between 4 and 64.");
      setResultRows([]);
      return;
    }
    const pwd = buildPassword(len, useUpper, useNumbers, useSymbols);
    setError("");
    setResultRows([
      { label: "Generated Password", value: pwd },
      { label: "Length", value: String(len) },
    ]);
  }

  function handleOddEvenSubmit(event) {
    event.preventDefault();
    const parsed = Number.parseInt(a, 10);
    if (!Number.isInteger(parsed)) {
      setError("Please enter a valid integer.");
      setResultRows([]);
      return;
    }
    setError("");
    setResultRows([
      { label: "Number", value: parsed.toLocaleString("en-US") },
      { label: "Result", value: parsed % 2 === 0 ? "Even" : "Odd" },
    ]);
  }

  function handleDecimalBinarySubmit(event) {
    event.preventDefault();
    const parsedDecimal = Number.parseInt(decimalInput, 10);
    const parsedBinary = Number.parseInt(binaryInput, 2);

    if (!Number.isInteger(parsedDecimal) || !/^[01]+$/.test(binaryInput)) {
      setError("Please enter a valid decimal and binary value.");
      setResultRows([]);
      return;
    }

    setError("");
    setResultRows([
      { label: "Decimal to Binary", value: parsedDecimal.toString(2) },
      { label: "Binary to Decimal", value: String(parsedBinary) },
    ]);
  }

  function handleCountdownSubmit(event) {
    event.preventDefault();
    const end = new Date(`${targetDate}T00:00:00`);
    if (Number.isNaN(end.getTime())) {
      setError("Please select a valid target date.");
      setResultRows([]);
      return;
    }

    const now = new Date();
    const diffMs = end.getTime() - now.getTime();
    const totalDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    setError("");
    setResultRows([
      { label: "Target Date", value: targetDate },
      {
        label: "Days Remaining",
        value: totalDays >= 0 ? totalDays.toLocaleString("en-US") : "Date has passed",
      },
    ]);
  }

  function handleLeapSubmit(event) {
    event.preventDefault();
    const parsedYear = Number.parseInt(year, 10);
    if (!Number.isInteger(parsedYear)) {
      setError("Please enter a valid year.");
      setResultRows([]);
      return;
    }
    setError("");
    setResultRows([
      { label: "Year", value: String(parsedYear) },
      { label: "Leap Year", value: isLeapYear(parsedYear) ? "Yes" : "No" },
    ]);
  }

  function handleCurrencySubmit(event) {
    event.preventDefault();
    const parsedAmount = Number.parseFloat(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount < 0) {
      setError("Please enter a valid amount.");
      setResultRows([]);
      return;
    }

    const usd = parsedAmount / CURRENCY_RATES[fromCurrency];
    const converted = usd * CURRENCY_RATES[toCurrency];
    setError("");
    setResultRows([
      { label: "From", value: `${formatNumber(parsedAmount)} ${fromCurrency}` },
      { label: "To", value: `${formatNumber(converted)} ${toCurrency}` },
      { label: "Rate Source", value: "Static demo rates" },
    ]);
  }

  return (
    <>
      <section className={styles.calculatorPanel}>
        <h2>Calculator</h2>

        {variant === "numeric" && (
          <form className={styles.form} onSubmit={handleNumericSubmit}>
            <label htmlFor="valueA">Value A</label>
            <input
              id="valueA"
              type="number"
              value={a}
              onChange={(event) => setA(event.target.value)}
            />

            <label htmlFor="valueB">Value B</label>
            <input
              id="valueB"
              type="number"
              value={b}
              onChange={(event) => setB(event.target.value)}
            />

            <label htmlFor="operation">Operation</label>
            <select
              id="operation"
              value={operation}
              onChange={(event) => setOperation(event.target.value)}
            >
              <option value="add">Add</option>
              <option value="subtract">Subtract</option>
              <option value="multiply">Multiply</option>
              <option value="divide">Divide</option>
              <option value="percentOf">Percent Of</option>
              <option value="percentChange">Percent Change</option>
            </select>

            <button type="submit">Calculate</button>
          </form>
        )}

        {variant === "word" && (
          <form className={styles.form} onSubmit={handleWordCounterSubmit}>
            <label htmlFor="wordText">Enter Text</label>
            <textarea
              id="wordText"
              rows={7}
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="Type or paste text..."
            />
            <button type="submit">Count</button>
          </form>
        )}

        {variant === "password" && (
          <form className={styles.form} onSubmit={handlePasswordSubmit}>
            <label htmlFor="passwordLength">Length</label>
            <input
              id="passwordLength"
              type="number"
              min="4"
              max="64"
              value={passwordLength}
              onChange={(event) => setPasswordLength(event.target.value)}
            />
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={useUpper}
                onChange={(event) => setUseUpper(event.target.checked)}
              />
              Include uppercase
            </label>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={useNumbers}
                onChange={(event) => setUseNumbers(event.target.checked)}
              />
              Include numbers
            </label>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                checked={useSymbols}
                onChange={(event) => setUseSymbols(event.target.checked)}
              />
              Include symbols
            </label>
            <button type="submit">Generate Password</button>
          </form>
        )}

        {variant === "oddEven" && (
          <form className={styles.form} onSubmit={handleOddEvenSubmit}>
            <label htmlFor="oddEvenValue">Enter Number</label>
            <input
              id="oddEvenValue"
              type="number"
              value={a}
              onChange={(event) => setA(event.target.value)}
            />
            <button type="submit">Check</button>
          </form>
        )}

        {variant === "decimalBinary" && (
          <form className={styles.form} onSubmit={handleDecimalBinarySubmit}>
            <label htmlFor="decimalValue">Decimal</label>
            <input
              id="decimalValue"
              type="number"
              value={decimalInput}
              onChange={(event) => setDecimalInput(event.target.value)}
            />
            <label htmlFor="binaryValue">Binary</label>
            <input
              id="binaryValue"
              type="text"
              value={binaryInput}
              onChange={(event) => setBinaryInput(event.target.value)}
            />
            <button type="submit">Convert</button>
          </form>
        )}

        {variant === "countdown" && (
          <form className={styles.form} onSubmit={handleCountdownSubmit}>
            <label htmlFor="targetDate">Target Date</label>
            <input
              id="targetDate"
              type="date"
              value={targetDate}
              onChange={(event) => setTargetDate(event.target.value)}
            />
            <button type="submit">Calculate Countdown</button>
          </form>
        )}

        {variant === "leap" && (
          <form className={styles.form} onSubmit={handleLeapSubmit}>
            <label htmlFor="leapYear">Year</label>
            <input
              id="leapYear"
              type="number"
              value={year}
              onChange={(event) => setYear(event.target.value)}
            />
            <button type="submit">Check Leap Year</button>
          </form>
        )}

        {variant === "currency" && (
          <form className={styles.form} onSubmit={handleCurrencySubmit}>
            <label htmlFor="currencyAmount">Amount</label>
            <input
              id="currencyAmount"
              type="number"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />

            <label htmlFor="fromCurrency">From</label>
            <select
              id="fromCurrency"
              value={fromCurrency}
              onChange={(event) => setFromCurrency(event.target.value)}
            >
              {Object.keys(CURRENCY_RATES).map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
            </select>

            <label htmlFor="toCurrency">To</label>
            <select
              id="toCurrency"
              value={toCurrency}
              onChange={(event) => setToCurrency(event.target.value)}
            >
              {Object.keys(CURRENCY_RATES).map((code) => (
                <option key={code} value={code}>
                  {code}
                </option>
              ))}
            </select>
            <button type="submit">Convert</button>
          </form>
        )}
      </section>

      <section className={styles.resultPanel} aria-live="polite">
        <h2>Result</h2>
        {error && <p className={styles.error}>{error}</p>}

        {!error && resultRows.length === 0 && (
          <p className={styles.placeholder}>
            Fill the fields and click the button to calculate your result.
          </p>
        )}

        {!error && resultRows.length > 0 && (
          <div className={styles.result}>
            {resultRows.map((item) => (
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
