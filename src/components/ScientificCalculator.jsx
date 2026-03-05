"use client";

import { useMemo, useState } from "react";
import styles from "./ScientificCalculator.module.css";

const KEYS = [
  { label: "sin", action: "append", value: "sin(", variant: "functionKey" },
  { label: "cos", action: "append", value: "cos(", variant: "functionKey" },
  { label: "tan", action: "append", value: "tan(", variant: "functionKey" },
  { action: "angle", span: 2 },
  { label: "7", action: "append", value: "7", variant: "numberKey" },
  { label: "8", action: "append", value: "8", variant: "numberKey" },
  { label: "9", action: "append", value: "9", variant: "numberKey" },
  { label: "+", action: "append", value: "+", variant: "operatorKey" },
  { label: "Back", action: "back", variant: "actionKey" },

  { label: "sin^-1", action: "append", value: "asin(", variant: "functionKey" },
  { label: "cos^-1", action: "append", value: "acos(", variant: "functionKey" },
  { label: "tan^-1", action: "append", value: "atan(", variant: "functionKey" },
  { label: "pi", action: "append", value: "pi", variant: "functionKey" },
  { label: "e", action: "append", value: "e", variant: "functionKey" },
  { label: "4", action: "append", value: "4", variant: "numberKey" },
  { label: "5", action: "append", value: "5", variant: "numberKey" },
  { label: "6", action: "append", value: "6", variant: "numberKey" },
  { label: "-", action: "append", value: "-", variant: "operatorKey" },
  { label: "Ans", action: "ans", variant: "memoryKey" },

  { label: "x^y", action: "append", value: "^", variant: "functionKey" },
  { label: "x^3", action: "append", value: "^3", variant: "functionKey" },
  { label: "x^2", action: "append", value: "^2", variant: "functionKey" },
  { label: "e^x", action: "append", value: "exp(", variant: "functionKey" },
  { label: "10^x", action: "append", value: "pow10(", variant: "functionKey" },
  { label: "1", action: "append", value: "1", variant: "numberKey" },
  { label: "2", action: "append", value: "2", variant: "numberKey" },
  { label: "3", action: "append", value: "3", variant: "numberKey" },
  { label: "×", action: "append", value: "×", variant: "operatorKey" },
  { label: "M+", action: "mplus", variant: "memoryKey" },

  { label: "y√x", action: "append", value: "√", variant: "functionKey" },
  { label: "3√x", action: "append", value: "cbrt(", variant: "functionKey" },
  { label: "√x", action: "append", value: "sqrt(", variant: "functionKey" },
  { label: "ln", action: "append", value: "ln(", variant: "functionKey" },
  { label: "log", action: "append", value: "log(", variant: "functionKey" },
  { label: "0", action: "append", value: "0", variant: "numberKey" },
  { label: ".", action: "append", value: ".", variant: "numberKey" },
  { label: "EXP", action: "append", value: "*10^(", variant: "operatorKey" },
  { label: "/", action: "append", value: "/", variant: "operatorKey" },
  { label: "M-", action: "mminus", variant: "memoryKey" },

  { label: "(", action: "append", value: "(", variant: "actionKey" },
  { label: ")", action: "append", value: ")", variant: "actionKey" },
  { label: "1/x", action: "append", value: "inv(", variant: "functionKey" },
  { label: "%", action: "append", value: "/100", variant: "functionKey" },
  { label: "n!", action: "append", value: "!", variant: "functionKey" },
  { label: "±", action: "toggleSign", variant: "actionKey" },
  { label: "RND", action: "random", variant: "actionKey" },
  { label: "AC", action: "clear", variant: "actionKey" },
  { label: "=", action: "equals", variant: "equalKey" },
  { label: "MR", action: "mr", variant: "memoryKey" },
];

function factorial(value) {
  if (!Number.isInteger(value) || value < 0) {
    throw new Error("Factorial supports non-negative integers only.");
  }

  let result = 1;
  for (let index = 2; index <= value; index += 1) {
    result *= index;
  }
  return result;
}

function formatResult(value) {
  if (!Number.isFinite(value)) {
    return "Error";
  }

  const rounded = Number.parseFloat(value.toPrecision(12));
  return String(rounded);
}

function transformNthRoot(expression) {
  const pattern = /(\d+(?:\.\d+)?|\([^()]+\))√(\d+(?:\.\d+)?|\([^()]+\))/;
  let output = expression;

  while (pattern.test(output)) {
    output = output.replace(pattern, "root($2,$1)");
  }

  return output;
}

function prepareExpression(rawExpression) {
  return transformNthRoot(rawExpression)
    .replaceAll("×", "*")
    .replace(/\^/g, "**")
    .replace(/\bpi\b/g, "Math.PI")
    .replace(/\be\b/g, "Math.E")
    .replace(/\blog\(/g, "log10(")
    .replace(/\bln\(/g, "ln(")
    .replace(/(\d+(?:\.\d+)?|\([^()]+\))!/g, "factorial($1)");
}

export default function ScientificCalculator() {
  const [expression, setExpression] = useState("");
  const [answer, setAnswer] = useState("0");
  const [memory, setMemory] = useState(0);
  const [angleMode, setAngleMode] = useState("deg");

  const screenValue = expression || answer || "0";

  const memoryLabel = useMemo(() => formatResult(memory), [memory]);

  function evaluateRaw(rawExpression) {
    const preparedExpression = prepareExpression(rawExpression);
    const toRadians = (value) =>
      angleMode === "deg" ? (value * Math.PI) / 180 : value;
    const fromRadians = (value) =>
      angleMode === "deg" ? (value * 180) / Math.PI : value;

    try {
      const result = Function(
        "sin",
        "cos",
        "tan",
        "asin",
        "acos",
        "atan",
        "sqrt",
        "cbrt",
        "ln",
        "log10",
        "exp",
        "pow10",
        "root",
        "inv",
        "factorial",
        `"use strict"; return (${preparedExpression});`
      )(
        (value) => Math.sin(toRadians(value)),
        (value) => Math.cos(toRadians(value)),
        (value) => Math.tan(toRadians(value)),
        (value) => fromRadians(Math.asin(value)),
        (value) => fromRadians(Math.acos(value)),
        (value) => fromRadians(Math.atan(value)),
        (value) => Math.sqrt(value),
        (value) => Math.cbrt(value),
        (value) => Math.log(value),
        (value) => Math.log10(value),
        (value) => Math.exp(value),
        (value) => 10 ** value,
        (value, degree) => value ** (1 / degree),
        (value) => 1 / value,
        factorial
      );

      return Number.isFinite(result) ? result : null;
    } catch {
      return null;
    }
  }

  function evaluateExpression() {
    if (!expression) {
      return;
    }

    const result = evaluateRaw(expression);
    if (result === null) {
      setAnswer("Error");
      return;
    }

    const formatted = formatResult(result);
    setExpression(formatted === "Error" ? expression : formatted);
    setAnswer(formatted);
  }

  function getCurrentNumber() {
    if (expression) {
      const expressionResult = evaluateRaw(expression);
      if (expressionResult !== null) {
        return expressionResult;
      }
    }

    const answerNumber = Number(answer);
    if (Number.isFinite(answerNumber)) {
      return answerNumber;
    }

    return null;
  }

  function onClick(key) {
    if (key.action === "clear") {
      setExpression("");
      setAnswer("0");
      setMemory(0);
      return;
    }

    if (key.action === "back") {
      setExpression((current) => current.slice(0, -1));
      return;
    }

    if (key.action === "equals") {
      evaluateExpression();
      return;
    }

    if (key.action === "ans") {
      setExpression((current) => `${current}${answer === "Error" ? "" : answer}`);
      return;
    }

    if (key.action === "toggleSign") {
      setExpression((current) => {
        if (!current) {
          return "-";
        }

        if (current.startsWith("-(") && current.endsWith(")")) {
          return current.slice(2, -1);
        }

        return `-(${current})`;
      });
      return;
    }

    if (key.action === "random") {
      setExpression((current) => `${current}${formatResult(Math.random())}`);
      return;
    }

    if (key.action === "mr") {
      setExpression((current) => `${current}${memoryLabel === "Error" ? "" : memoryLabel}`);
      return;
    }

    if (key.action === "mplus") {
      const value = getCurrentNumber();
      if (value !== null) {
        setMemory((current) => current + value);
      }
      return;
    }

    if (key.action === "mminus") {
      const value = getCurrentNumber();
      if (value !== null) {
        setMemory((current) => current - value);
      }
      return;
    }

    if (key.action === "append") {
      setExpression((current) => `${current}${key.value}`);
      return;
    }
  }

  return (
    <section className={styles.calculatorCard} aria-label="Scientific Calculator">
      <div className={styles.header}>
        <h2>Scientific Calculator</h2>
      </div>

      <div className={styles.screen}>
        <div className={styles.screenMeta}>
          <span>{angleMode.toUpperCase()}</span>
          <span>M: {memoryLabel}</span>
        </div>
        <p className={styles.expression}>{screenValue}</p>
        <p className={styles.answer}>Ans: {answer}</p>
      </div>

      <div className={styles.keypad}>
        {KEYS.map((key, index) =>
          key.action === "angle" ? (
            <div
              key={`angle-${index}`}
              className={`${styles.angleCell} ${key.span === 2 ? styles.span2 : ""}`}
            >
              <label>
                <input
                  type="radio"
                  name="angle-mode"
                  checked={angleMode === "deg"}
                  onChange={() => setAngleMode("deg")}
                />
                Deg
              </label>
              <label>
                <input
                  type="radio"
                  name="angle-mode"
                  checked={angleMode === "rad"}
                  onChange={() => setAngleMode("rad")}
                />
                Rad
              </label>
            </div>
          ) : (
            <button
              key={`${key.label}-${index}`}
              type="button"
              className={`${styles.key} ${styles[key.variant]}`}
              onClick={() => onClick(key)}
            >
              {key.label}
            </button>
          )
        )}
      </div>
    </section>
  );
}
