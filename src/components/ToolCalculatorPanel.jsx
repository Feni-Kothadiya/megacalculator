"use client";

import { useMemo, useState } from "react";
import styles from "./UniversalCalculator.module.css";

const ACTIVITY_FACTORS = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  veryActive: 1.9,
};

const TAX_BRACKETS_SINGLE = [
  { upTo: 11600, rate: 0.1 },
  { upTo: 47150, rate: 0.12 },
  { upTo: 100525, rate: 0.22 },
  { upTo: 191950, rate: 0.24 },
  { upTo: 243725, rate: 0.32 },
  { upTo: 609350, rate: 0.35 },
  { upTo: Number.POSITIVE_INFINITY, rate: 0.37 },
];

const CURRENCY_RATES = {
  USD: 1,
  EUR: 0.92,
  INR: 82.5,
  GBP: 0.79,
  JPY: 149.8,
  CAD: 1.35,
  AUD: 1.52,
};

const LENGTH_UNITS = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  km: 1000,
  in: 0.0254,
  ft: 0.3048,
  yd: 0.9144,
  mi: 1609.344,
};

const ENERGY_UNITS = {
  J: 1,
  kJ: 1000,
  cal: 4.184,
  kcal: 4184,
  Wh: 3600,
  kWh: 3600000,
};

const FORCE_UNITS = {
  N: 1,
  kN: 1000,
  lbf: 4.4482216152605,
  dyn: 0.00001,
};

const FUEL_UNITS = {
  L: 1,
  mL: 0.001,
  "US gal": 3.785411784,
  "UK gal": 4.54609,
  bbl: 158.987294928,
};

const POWER_UNITS = {
  W: 1,
  kW: 1000,
  MW: 1000000,
  hp: 745.6998715822702,
};

const PRESSURE_UNITS = {
  Pa: 1,
  kPa: 1000,
  bar: 100000,
  psi: 6894.757293168361,
  atm: 101325,
};

const VOLUME_UNITS = {
  mL: 0.001,
  L: 1,
  m3: 1000,
  "US gal": 3.785411784,
  "UK gal": 4.54609,
  "ft3": 28.316846592,
};

const TIMEZONE_OFFSETS = {
  UTC: 0,
  EST: -5,
  PST: -8,
  IST: 5.5,
  CET: 1,
  JST: 9,
  AEST: 10,
};

const INITIAL_STATE = {
  "amortization-calculator": {
    loanAmount: "250000",
    annualRate: "6.5",
    years: "30",
  },
  "area-calculator": {
    shape: "rectangle",
    length: "12",
    width: "9",
    radius: "7",
    base: "10",
    height: "6",
  },
  "bmi-calculator": {
    weightKg: "72",
    heightCm: "175",
  },
  "bmr-calculator": {
    sex: "male",
    age: "30",
    weightKg: "80",
    heightCm: "178",
  },
  "body-fat-calculator": {
    sex: "female",
    heightCm: "165",
    neckCm: "34",
    waistCm: "78",
    hipCm: "96",
  },
  "calorie-calculator": {
    sex: "female",
    age: "28",
    weightKg: "65",
    heightCm: "168",
    activity: "moderate",
  },
  "due-date-calculator": {
    lmp: "2026-01-10",
    cycleLength: "30",
  },
  "countdown-timer": {
    targetDate: "2026-12-31",
    targetTime: "23:59",
  },
  "currency-converter": {
    amount: "100",
    fromCurrency: "USD",
    toCurrency: "INR",
  },
  "date-difference": {
    startDate: "2024-01-01",
    endDate: "2026-03-05",
  },
  "decimal-binary-converter": {
    decimalInput: "42",
    binaryInput: "101010",
  },
  "energy-converter": {
    value: "1000",
    fromUnit: "J",
    toUnit: "kJ",
  },
  "finance-calculator": {
    principal: "20000",
    monthlyContribution: "400",
    annualReturn: "8",
    years: "15",
  },
  "force-converter": {
    value: "100",
    fromUnit: "N",
    toUnit: "lbf",
  },
  "fuel-converter": {
    value: "25",
    fromUnit: "L",
    toUnit: "US gal",
  },
  "ideal-weight-calculator": {
    sex: "male",
    heightCm: "180",
  },
  "leap-year-checker": {
    year: "2028",
  },
  "length-converter": {
    value: "150",
    fromUnit: "cm",
    toUnit: "ft",
  },
  "password-generator": {
    length: "12",
    includeUpper: true,
    includeNumbers: true,
    includeSymbols: false,
  },
  "odd-even-checker": {
    number: "27",
  },
  "percentage-change": {
    oldValue: "850",
    newValue: "1020",
  },
  "power-converter": {
    value: "1500",
    fromUnit: "W",
    toUnit: "kW",
  },
  "pressure-converter": {
    value: "101325",
    fromUnit: "Pa",
    toUnit: "atm",
  },
  "temperature-converter": {
    value: "100",
    fromUnit: "C",
    toUnit: "F",
  },
  "timezone-converter": {
    dateTime: "2026-03-05T10:30",
    fromZone: "UTC",
    toZone: "IST",
  },
  "volume-converter": {
    value: "10",
    fromUnit: "L",
    toUnit: "US gal",
  },
  "word-counter": {
    text: "Paste or type your text here to count words, characters, and lines.",
  },
  "income-tax-calculator": {
    annualIncome: "95000",
    deduction: "14600",
  },
  "inflation-calculator": {
    currentValue: "100",
    inflationRate: "3.5",
    years: "10",
  },
  "pace-calculator": {
    distanceKm: "10",
    hours: "0",
    minutes: "52",
    seconds: "30",
  },
  "percentage-calculator": {
    mode: "percentOf",
    valueA: "850",
    valueB: "18",
  },
  "salary-calculator": {
    hourlyRate: "28",
    hoursPerWeek: "40",
    weeksPerYear: "52",
  },
  "sales-tax-calculator": {
    price: "89.99",
    taxRate: "8.25",
  },
  "simple-calculator": {
    valueA: "125",
    valueB: "14",
    operation: "multiply",
  },
  "speed-calculator": {
    distance: "150",
    hours: "2",
    minutes: "30",
  },
  "tip-calculator": {
    billAmount: "124.5",
    tipPercent: "18",
    people: "3",
  },
  "volume-calculator": {
    shape: "cube",
    side: "6",
    radius: "4",
    height: "12",
  },
};

function toNumber(value, label) {
  const parsed = Number.parseFloat(value);
  if (!Number.isFinite(parsed)) {
    throw new Error(`Please enter a valid ${label}.`);
  }
  return parsed;
}

function formatNumber(value, digits = 2) {
  if (!Number.isFinite(value)) return "N/A";
  return value.toLocaleString("en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  });
}

function daysBetween(fromDate, toDate) {
  const ms = toDate.getTime() - fromDate.getTime();
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

function convertUnit(value, fromUnit, toUnit, map) {
  const fromFactor = map[fromUnit];
  const toFactor = map[toUnit];
  if (!fromFactor || !toFactor) {
    throw new Error("Please select valid units.");
  }
  return (value * fromFactor) / toFactor;
}

function dateSpan(startDate, endDate) {
  let from = new Date(startDate);
  let to = new Date(endDate);
  let reversed = false;
  if (from > to) {
    reversed = true;
    [from, to] = [to, from];
  }

  let years = to.getFullYear() - from.getFullYear();
  let months = to.getMonth() - from.getMonth();
  let days = to.getDate() - from.getDate();

  if (days < 0) {
    const previousMonthDays = new Date(to.getFullYear(), to.getMonth(), 0).getDate();
    days += previousMonthDays;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const totalDays = daysBetween(from, to);
  return { years, months, days, totalDays, reversed };
}

function buildPassword(length, includeUpper, includeNumbers, includeSymbols) {
  let chars = "abcdefghijklmnopqrstuvwxyz";
  if (includeUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (includeNumbers) chars += "0123456789";
  if (includeSymbols) chars += "!@#$%^&*()_+-=[]{}|;:,.<>?";
  if (!chars) return "";
  let output = "";
  for (let i = 0; i < length; i += 1) {
    const idx = Math.floor(Math.random() * chars.length);
    output += chars[idx];
  }
  return output;
}

function convertTemperature(value, fromUnit, toUnit) {
  let celsius = value;
  if (fromUnit === "F") celsius = (value - 32) * (5 / 9);
  if (fromUnit === "K") celsius = value - 273.15;

  if (toUnit === "C") return celsius;
  if (toUnit === "F") return celsius * (9 / 5) + 32;
  return celsius + 273.15;
}

function calculate(type, values, title) {
  switch (type) {
    case "amortization-calculator": {
      const loanAmount = toNumber(values.loanAmount, "loan amount");
      const annualRate = toNumber(values.annualRate, "interest rate");
      const years = toNumber(values.years, "loan term");
      const n = Math.round(years * 12);
      const monthlyRate = annualRate / 100 / 12;
      const payment =
        monthlyRate === 0
          ? loanAmount / n
          : (loanAmount * monthlyRate * (1 + monthlyRate) ** n) / ((1 + monthlyRate) ** n - 1);
      const totalPaid = payment * n;
      const totalInterest = totalPaid - loanAmount;
      return [
        { label: "Calculator", value: title },
        { label: "Monthly Payment", value: `$${formatNumber(payment)}` },
        { label: "Total Payment", value: `$${formatNumber(totalPaid)}` },
        { label: "Total Interest", value: `$${formatNumber(totalInterest)}` },
      ];
    }
    case "area-calculator": {
      const shape = values.shape;
      let area = 0;
      if (shape === "rectangle") {
        area = toNumber(values.length, "length") * toNumber(values.width, "width");
      } else if (shape === "circle") {
        const radius = toNumber(values.radius, "radius");
        area = Math.PI * radius * radius;
      } else {
        area = (toNumber(values.base, "base") * toNumber(values.height, "height")) / 2;
      }
      return [
        { label: "Calculator", value: title },
        { label: "Shape", value: shape },
        { label: "Area", value: `${formatNumber(area, 4)} sq units` },
      ];
    }
    case "bmi-calculator": {
      const weight = toNumber(values.weightKg, "weight");
      const heightM = toNumber(values.heightCm, "height") / 100;
      const bmi = weight / (heightM * heightM);
      let category = "Underweight";
      if (bmi >= 18.5 && bmi < 25) category = "Normal";
      if (bmi >= 25 && bmi < 30) category = "Overweight";
      if (bmi >= 30) category = "Obese";
      return [
        { label: "Calculator", value: title },
        { label: "BMI", value: formatNumber(bmi) },
        { label: "Category", value: category },
      ];
    }
    case "bmr-calculator": {
      const age = toNumber(values.age, "age");
      const weight = toNumber(values.weightKg, "weight");
      const height = toNumber(values.heightCm, "height");
      const sex = values.sex;
      const bmr = sex === "male" ? 10 * weight + 6.25 * height - 5 * age + 5 : 10 * weight + 6.25 * height - 5 * age - 161;
      return [
        { label: "Calculator", value: title },
        { label: "BMR", value: `${formatNumber(bmr)} kcal/day` },
      ];
    }
    case "body-fat-calculator": {
      const sex = values.sex;
      const height = toNumber(values.heightCm, "height");
      const neck = toNumber(values.neckCm, "neck");
      const waist = toNumber(values.waistCm, "waist");
      let bodyFat = 0;
      if (sex === "male") {
        bodyFat =
          495 /
            (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height)) -
          450;
      } else {
        const hip = toNumber(values.hipCm, "hip");
        bodyFat =
          495 /
            (1.29579 -
              0.35004 * Math.log10(waist + hip - neck) +
              0.221 * Math.log10(height)) -
          450;
      }
      return [
        { label: "Calculator", value: title },
        { label: "Estimated Body Fat", value: `${formatNumber(bodyFat)}%` },
      ];
    }
    case "calorie-calculator": {
      const age = toNumber(values.age, "age");
      const weight = toNumber(values.weightKg, "weight");
      const height = toNumber(values.heightCm, "height");
      const sex = values.sex;
      const factor = ACTIVITY_FACTORS[values.activity] ?? 1.2;
      const bmr = sex === "male" ? 10 * weight + 6.25 * height - 5 * age + 5 : 10 * weight + 6.25 * height - 5 * age - 161;
      const maintenance = bmr * factor;
      return [
        { label: "Calculator", value: title },
        { label: "BMR", value: `${formatNumber(bmr)} kcal/day` },
        { label: "Maintenance", value: `${formatNumber(maintenance)} kcal/day` },
        { label: "Weight Loss (approx)", value: `${formatNumber(maintenance - 500)} kcal/day` },
      ];
    }
    case "due-date-calculator": {
      const lmp = new Date(`${values.lmp}T00:00:00`);
      if (Number.isNaN(lmp.getTime())) throw new Error("Please enter a valid LMP date.");
      const cycleLength = toNumber(values.cycleLength, "cycle length");
      const dueDate = new Date(lmp);
      dueDate.setDate(dueDate.getDate() + 280 + (cycleLength - 28));
      const now = new Date();
      const daysToDue = daysBetween(now, dueDate);
      return [
        { label: "Calculator", value: title },
        { label: "Estimated Due Date", value: dueDate.toLocaleDateString("en-US") },
        { label: "Days From Today", value: `${daysToDue}` },
      ];
    }
    case "countdown-timer": {
      const target = new Date(`${values.targetDate}T${values.targetTime || "00:00"}:00`);
      if (Number.isNaN(target.getTime())) throw new Error("Please enter a valid target date and time.");
      const now = new Date();
      let diffMs = target.getTime() - now.getTime();
      const isPast = diffMs < 0;
      diffMs = Math.abs(diffMs);
      const totalSeconds = Math.floor(diffMs / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      return [
        { label: "Calculator", value: title },
        { label: "Target Date", value: target.toLocaleString("en-US") },
        { label: isPast ? "Time Since Target" : "Time Remaining", value: `${days}d ${hours}h ${minutes}m ${seconds}s` },
      ];
    }
    case "currency-converter": {
      const amount = toNumber(values.amount, "amount");
      const fromRate = CURRENCY_RATES[values.fromCurrency];
      const toRate = CURRENCY_RATES[values.toCurrency];
      if (!fromRate || !toRate) throw new Error("Please select valid currencies.");
      const usd = amount / fromRate;
      const converted = usd * toRate;
      return [
        { label: "Calculator", value: title },
        { label: "From", value: `${formatNumber(amount, 4)} ${values.fromCurrency}` },
        { label: "To", value: `${formatNumber(converted, 4)} ${values.toCurrency}` },
        { label: "Rate Basis", value: "Static demo market rates" },
      ];
    }
    case "date-difference": {
      const start = new Date(`${values.startDate}T00:00:00`);
      const end = new Date(`${values.endDate}T00:00:00`);
      if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
        throw new Error("Please enter valid start and end dates.");
      }
      const span = dateSpan(start, end);
      return [
        { label: "Calculator", value: title },
        { label: "Direction", value: span.reversed ? "End date is before start date" : "Start to end date" },
        { label: "Difference", value: `${span.years} years, ${span.months} months, ${span.days} days` },
        { label: "Total Days", value: formatNumber(span.totalDays, 0) },
      ];
    }
    case "decimal-binary-converter": {
      const decimalValue = Number.parseInt(values.decimalInput, 10);
      const binaryText = String(values.binaryInput ?? "").trim();
      if (!Number.isInteger(decimalValue)) throw new Error("Please enter a valid decimal integer.");
      if (!/^[01]+$/.test(binaryText)) throw new Error("Please enter a valid binary number.");
      const binaryFromDecimal = decimalValue.toString(2);
      const decimalFromBinary = Number.parseInt(binaryText, 2);
      return [
        { label: "Calculator", value: title },
        { label: "Decimal to Binary", value: binaryFromDecimal },
        { label: "Binary to Decimal", value: `${decimalFromBinary}` },
      ];
    }
    case "energy-converter": {
      const value = toNumber(values.value, "energy value");
      const converted = convertUnit(value, values.fromUnit, values.toUnit, ENERGY_UNITS);
      return [
        { label: "Calculator", value: title },
        { label: "Input", value: `${formatNumber(value, 6)} ${values.fromUnit}` },
        { label: "Converted", value: `${formatNumber(converted, 6)} ${values.toUnit}` },
      ];
    }
    case "finance-calculator": {
      const principal = toNumber(values.principal, "initial amount");
      const monthlyContribution = toNumber(values.monthlyContribution, "monthly contribution");
      const annualReturn = toNumber(values.annualReturn, "annual return");
      const years = toNumber(values.years, "years");
      const m = 12;
      const monthlyRate = annualReturn / 100 / m;
      const n = years * m;
      const principalGrowth = principal * (1 + monthlyRate) ** n;
      const contributionGrowth =
        monthlyRate === 0
          ? monthlyContribution * n
          : monthlyContribution * (((1 + monthlyRate) ** n - 1) / monthlyRate);
      const futureValue = principalGrowth + contributionGrowth;
      return [
        { label: "Calculator", value: title },
        { label: "Projected Value", value: `$${formatNumber(futureValue)}` },
      ];
    }
    case "force-converter": {
      const value = toNumber(values.value, "force value");
      const converted = convertUnit(value, values.fromUnit, values.toUnit, FORCE_UNITS);
      return [
        { label: "Calculator", value: title },
        { label: "Input", value: `${formatNumber(value, 6)} ${values.fromUnit}` },
        { label: "Converted", value: `${formatNumber(converted, 6)} ${values.toUnit}` },
      ];
    }
    case "fuel-converter": {
      const value = toNumber(values.value, "fuel value");
      const converted = convertUnit(value, values.fromUnit, values.toUnit, FUEL_UNITS);
      return [
        { label: "Calculator", value: title },
        { label: "Input", value: `${formatNumber(value, 6)} ${values.fromUnit}` },
        { label: "Converted", value: `${formatNumber(converted, 6)} ${values.toUnit}` },
      ];
    }
    case "ideal-weight-calculator": {
      const sex = values.sex;
      const heightCm = toNumber(values.heightCm, "height");
      const heightIn = heightCm / 2.54;
      const overFiveFeet = Math.max(0, heightIn - 60);
      const ideal = (sex === "male" ? 50 : 45.5) + 2.3 * overFiveFeet;
      return [
        { label: "Calculator", value: title },
        { label: "Reference Ideal Weight", value: `${formatNumber(ideal)} kg` },
      ];
    }
    case "leap-year-checker": {
      const year = Number.parseInt(values.year, 10);
      if (!Number.isInteger(year)) throw new Error("Please enter a valid year.");
      const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
      return [
        { label: "Calculator", value: title },
        { label: "Year", value: `${year}` },
        { label: "Leap Year", value: isLeap ? "Yes" : "No" },
      ];
    }
    case "length-converter": {
      const value = toNumber(values.value, "length value");
      const converted = convertUnit(value, values.fromUnit, values.toUnit, LENGTH_UNITS);
      return [
        { label: "Calculator", value: title },
        { label: "Input", value: `${formatNumber(value, 6)} ${values.fromUnit}` },
        { label: "Converted", value: `${formatNumber(converted, 6)} ${values.toUnit}` },
      ];
    }
    case "password-generator": {
      const length = Number.parseInt(values.length, 10);
      if (!Number.isInteger(length) || length < 4 || length > 64) {
        throw new Error("Password length must be an integer between 4 and 64.");
      }
      const password = buildPassword(
        length,
        Boolean(values.includeUpper),
        Boolean(values.includeNumbers),
        Boolean(values.includeSymbols)
      );
      return [
        { label: "Calculator", value: title },
        { label: "Generated Password", value: password },
        { label: "Length", value: `${length}` },
      ];
    }
    case "odd-even-checker": {
      const number = Number.parseInt(values.number, 10);
      if (!Number.isInteger(number)) throw new Error("Please enter a valid integer.");
      return [
        { label: "Calculator", value: title },
        { label: "Number", value: formatNumber(number, 0) },
        { label: "Classification", value: number % 2 === 0 ? "Even" : "Odd" },
      ];
    }
    case "percentage-change": {
      const oldValue = toNumber(values.oldValue, "old value");
      const newValue = toNumber(values.newValue, "new value");
      if (oldValue === 0) throw new Error("Old value cannot be zero for percentage change.");
      const change = ((newValue - oldValue) / oldValue) * 100;
      return [
        { label: "Calculator", value: title },
        { label: "Old Value", value: formatNumber(oldValue, 4) },
        { label: "New Value", value: formatNumber(newValue, 4) },
        { label: "Percentage Change", value: `${formatNumber(change, 4)}%` },
      ];
    }
    case "power-converter": {
      const value = toNumber(values.value, "power value");
      const converted = convertUnit(value, values.fromUnit, values.toUnit, POWER_UNITS);
      return [
        { label: "Calculator", value: title },
        { label: "Input", value: `${formatNumber(value, 6)} ${values.fromUnit}` },
        { label: "Converted", value: `${formatNumber(converted, 6)} ${values.toUnit}` },
      ];
    }
    case "pressure-converter": {
      const value = toNumber(values.value, "pressure value");
      const converted = convertUnit(value, values.fromUnit, values.toUnit, PRESSURE_UNITS);
      return [
        { label: "Calculator", value: title },
        { label: "Input", value: `${formatNumber(value, 6)} ${values.fromUnit}` },
        { label: "Converted", value: `${formatNumber(converted, 6)} ${values.toUnit}` },
      ];
    }
    case "temperature-converter": {
      const value = toNumber(values.value, "temperature value");
      const converted = convertTemperature(value, values.fromUnit, values.toUnit);
      return [
        { label: "Calculator", value: title },
        { label: "Input", value: `${formatNumber(value, 4)} ${values.fromUnit}` },
        { label: "Converted", value: `${formatNumber(converted, 4)} ${values.toUnit}` },
      ];
    }
    case "timezone-converter": {
      const dateTime = values.dateTime ? new Date(values.dateTime) : Number.NaN;
      if (Number.isNaN(dateTime.getTime())) throw new Error("Please enter a valid date and time.");
      const fromOffset = TIMEZONE_OFFSETS[values.fromZone];
      const toOffset = TIMEZONE_OFFSETS[values.toZone];
      if (fromOffset == null || toOffset == null) throw new Error("Please select valid time zones.");
      const utcMs = dateTime.getTime() - fromOffset * 60 * 60 * 1000;
      const converted = new Date(utcMs + toOffset * 60 * 60 * 1000);
      return [
        { label: "Calculator", value: title },
        { label: "Input Time", value: `${dateTime.toLocaleString("en-US")} (${values.fromZone})` },
        { label: "Converted Time", value: `${converted.toLocaleString("en-US")} (${values.toZone})` },
      ];
    }
    case "volume-converter": {
      const value = toNumber(values.value, "volume value");
      const converted = convertUnit(value, values.fromUnit, values.toUnit, VOLUME_UNITS);
      return [
        { label: "Calculator", value: title },
        { label: "Input", value: `${formatNumber(value, 6)} ${values.fromUnit}` },
        { label: "Converted", value: `${formatNumber(converted, 6)} ${values.toUnit}` },
      ];
    }
    case "word-counter": {
      const text = String(values.text ?? "");
      const trimmed = text.trim();
      const words = trimmed ? trimmed.split(/\s+/).length : 0;
      const characters = text.length;
      const charactersNoSpaces = text.replace(/\s/g, "").length;
      const lines = text ? text.split(/\r?\n/).length : 0;
      return [
        { label: "Calculator", value: title },
        { label: "Words", value: formatNumber(words, 0) },
        { label: "Characters", value: formatNumber(characters, 0) },
        { label: "Characters (No Spaces)", value: formatNumber(charactersNoSpaces, 0) },
        { label: "Lines", value: formatNumber(lines, 0) },
      ];
    }
    case "income-tax-calculator": {
      const income = toNumber(values.annualIncome, "annual income");
      const deduction = toNumber(values.deduction, "deduction");
      const taxableIncome = Math.max(0, income - deduction);
      let remaining = taxableIncome;
      let previousCap = 0;
      let tax = 0;

      TAX_BRACKETS_SINGLE.forEach((bracket) => {
        if (remaining <= 0) return;
        const taxableAtBracket = Math.min(remaining, bracket.upTo - previousCap);
        tax += taxableAtBracket * bracket.rate;
        remaining -= taxableAtBracket;
        previousCap = bracket.upTo;
      });

      return [
        { label: "Calculator", value: title },
        { label: "Taxable Income", value: `$${formatNumber(taxableIncome)}` },
        { label: "Estimated Tax", value: `$${formatNumber(tax)}` },
        { label: "Effective Rate", value: `${formatNumber((tax / income) * 100)}%` },
      ];
    }
    case "inflation-calculator": {
      const currentValue = toNumber(values.currentValue, "current value");
      const inflationRate = toNumber(values.inflationRate, "inflation rate") / 100;
      const years = toNumber(values.years, "years");
      const futureValue = currentValue * (1 + inflationRate) ** years;
      return [
        { label: "Calculator", value: title },
        { label: "Future Cost", value: `$${formatNumber(futureValue)}` },
      ];
    }
    case "pace-calculator": {
      const distanceKm = toNumber(values.distanceKm, "distance");
      const totalMinutes =
        toNumber(values.hours, "hours") * 60 +
        toNumber(values.minutes, "minutes") +
        toNumber(values.seconds, "seconds") / 60;
      const pace = totalMinutes / distanceKm;
      const paceMinutes = Math.floor(pace);
      const paceSeconds = Math.round((pace - paceMinutes) * 60);
      const totalHours = totalMinutes / 60;
      const speed = distanceKm / totalHours;
      return [
        { label: "Calculator", value: title },
        { label: "Pace", value: `${paceMinutes}:${String(paceSeconds).padStart(2, "0")} per km` },
        { label: "Speed", value: `${formatNumber(speed)} km/h` },
      ];
    }
    case "percentage-calculator": {
      const mode = values.mode;
      const a = toNumber(values.valueA, "first value");
      const b = toNumber(values.valueB, "second value");
      let result = 0;
      let label = "";
      if (mode === "percentOf") {
        result = (a * b) / 100;
        label = `${formatNumber(b)}% of ${formatNumber(a)}`;
      } else {
        result = a === 0 ? Number.NaN : ((b - a) / a) * 100;
        label = `Percent change from ${formatNumber(a)} to ${formatNumber(b)}`;
      }
      if (!Number.isFinite(result)) throw new Error("Invalid values for selected percentage mode.");
      return [
        { label: "Calculator", value: title },
        { label, value: mode === "percentOf" ? formatNumber(result) : `${formatNumber(result)}%` },
      ];
    }
    case "salary-calculator": {
      const hourlyRate = toNumber(values.hourlyRate, "hourly rate");
      const hoursPerWeek = toNumber(values.hoursPerWeek, "hours/week");
      const weeksPerYear = toNumber(values.weeksPerYear, "weeks/year");
      const weekly = hourlyRate * hoursPerWeek;
      const annual = weekly * weeksPerYear;
      const monthly = annual / 12;
      return [
        { label: "Calculator", value: title },
        { label: "Weekly Salary", value: `$${formatNumber(weekly)}` },
        { label: "Monthly Salary", value: `$${formatNumber(monthly)}` },
        { label: "Annual Salary", value: `$${formatNumber(annual)}` },
      ];
    }
    case "sales-tax-calculator": {
      const price = toNumber(values.price, "price");
      const taxRate = toNumber(values.taxRate, "tax rate");
      const tax = (price * taxRate) / 100;
      return [
        { label: "Calculator", value: title },
        { label: "Tax Amount", value: `$${formatNumber(tax)}` },
        { label: "Total Cost", value: `$${formatNumber(price + tax)}` },
      ];
    }
    case "simple-calculator": {
      const a = toNumber(values.valueA, "value A");
      const b = toNumber(values.valueB, "value B");
      let result = 0;
      if (values.operation === "add") result = a + b;
      if (values.operation === "subtract") result = a - b;
      if (values.operation === "multiply") result = a * b;
      if (values.operation === "divide") result = b === 0 ? Number.NaN : a / b;
      if (!Number.isFinite(result)) throw new Error("Division by zero is not allowed.");
      return [
        { label: "Calculator", value: title },
        { label: "Result", value: formatNumber(result, 6) },
      ];
    }
    case "speed-calculator": {
      const distance = toNumber(values.distance, "distance");
      const totalHours = toNumber(values.hours, "hours") + toNumber(values.minutes, "minutes") / 60;
      const speed = distance / totalHours;
      return [
        { label: "Calculator", value: title },
        { label: "Average Speed", value: `${formatNumber(speed)} km/h` },
      ];
    }
    case "tip-calculator": {
      const bill = toNumber(values.billAmount, "bill amount");
      const tipPercent = toNumber(values.tipPercent, "tip percent");
      const people = Math.max(1, Math.round(toNumber(values.people, "people")));
      const tip = (bill * tipPercent) / 100;
      const total = bill + tip;
      return [
        { label: "Calculator", value: title },
        { label: "Tip Amount", value: `$${formatNumber(tip)}` },
        { label: "Total Bill", value: `$${formatNumber(total)}` },
        { label: "Per Person", value: `$${formatNumber(total / people)}` },
      ];
    }
    case "volume-calculator": {
      const shape = values.shape;
      let volume = 0;
      if (shape === "cube") {
        const side = toNumber(values.side, "side");
        volume = side ** 3;
      } else if (shape === "cylinder") {
        const radius = toNumber(values.radius, "radius");
        const height = toNumber(values.height, "height");
        volume = Math.PI * radius ** 2 * height;
      } else {
        const radius = toNumber(values.radius, "radius");
        volume = (4 / 3) * Math.PI * radius ** 3;
      }
      return [
        { label: "Calculator", value: title },
        { label: "Shape", value: shape },
        { label: "Volume", value: `${formatNumber(volume, 4)} cubic units` },
      ];
    }
    default:
      return [{ label: "Calculator", value: title }];
  }
}

function Input({ id, label, value, onChange, type = "number", step = "any", min }) {
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        step={step}
        min={min}
        onChange={(event) => onChange(id, event.target.value)}
      />
    </>
  );
}

export default function ToolCalculatorPanel({ type, title }) {
  const defaultState = useMemo(() => INITIAL_STATE[type] ?? {}, [type]);
  const [values, setValues] = useState(defaultState);
  const [resultRows, setResultRows] = useState([]);
  const [error, setError] = useState("");

  function setField(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    try {
      const rows = calculate(type, values, title);
      setError("");
      setResultRows(rows);
    } catch (submitError) {
      setError(submitError.message || "Calculation failed.");
      setResultRows([]);
    }
  }

  return (
    <>
      <section className={styles.calculatorPanel}>
        <h2>Calculator</h2>
        <form className={styles.form} onSubmit={handleSubmit}>
          {type === "amortization-calculator" && (
            <>
              <Input id="loanAmount" label="Loan Amount ($)" value={values.loanAmount} onChange={setField} />
              <Input id="annualRate" label="Annual Interest Rate (%)" value={values.annualRate} onChange={setField} />
              <Input id="years" label="Loan Term (Years)" value={values.years} onChange={setField} />
            </>
          )}

          {type === "area-calculator" && (
            <>
              <label htmlFor="shape">Shape</label>
              <select id="shape" value={values.shape} onChange={(e) => setField("shape", e.target.value)}>
                <option value="rectangle">Rectangle</option>
                <option value="circle">Circle</option>
                <option value="triangle">Triangle</option>
              </select>
              {values.shape === "rectangle" && (
                <>
                  <Input id="length" label="Length" value={values.length} onChange={setField} />
                  <Input id="width" label="Width" value={values.width} onChange={setField} />
                </>
              )}
              {values.shape === "circle" && (
                <Input id="radius" label="Radius" value={values.radius} onChange={setField} />
              )}
              {values.shape === "triangle" && (
                <>
                  <Input id="base" label="Base" value={values.base} onChange={setField} />
                  <Input id="height" label="Height" value={values.height} onChange={setField} />
                </>
              )}
            </>
          )}

          {type === "bmi-calculator" && (
            <>
              <Input id="weightKg" label="Weight (kg)" value={values.weightKg} onChange={setField} />
              <Input id="heightCm" label="Height (cm)" value={values.heightCm} onChange={setField} />
            </>
          )}

          {type === "bmr-calculator" && (
            <>
              <label htmlFor="sex">Sex</label>
              <select id="sex" value={values.sex} onChange={(e) => setField("sex", e.target.value)}>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              <Input id="age" label="Age (years)" value={values.age} onChange={setField} />
              <Input id="weightKg" label="Weight (kg)" value={values.weightKg} onChange={setField} />
              <Input id="heightCm" label="Height (cm)" value={values.heightCm} onChange={setField} />
            </>
          )}

          {type === "body-fat-calculator" && (
            <>
              <label htmlFor="sex">Sex</label>
              <select id="sex" value={values.sex} onChange={(e) => setField("sex", e.target.value)}>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              <Input id="heightCm" label="Height (cm)" value={values.heightCm} onChange={setField} />
              <Input id="neckCm" label="Neck (cm)" value={values.neckCm} onChange={setField} />
              <Input id="waistCm" label="Waist (cm)" value={values.waistCm} onChange={setField} />
              {values.sex === "female" && (
                <Input id="hipCm" label="Hip (cm)" value={values.hipCm} onChange={setField} />
              )}
            </>
          )}

          {type === "calorie-calculator" && (
            <>
              <label htmlFor="sex">Sex</label>
              <select id="sex" value={values.sex} onChange={(e) => setField("sex", e.target.value)}>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              <Input id="age" label="Age (years)" value={values.age} onChange={setField} />
              <Input id="weightKg" label="Weight (kg)" value={values.weightKg} onChange={setField} />
              <Input id="heightCm" label="Height (cm)" value={values.heightCm} onChange={setField} />
              <label htmlFor="activity">Activity Level</label>
              <select id="activity" value={values.activity} onChange={(e) => setField("activity", e.target.value)}>
                <option value="sedentary">Sedentary</option>
                <option value="light">Light</option>
                <option value="moderate">Moderate</option>
                <option value="active">Active</option>
                <option value="veryActive">Very Active</option>
              </select>
            </>
          )}

          {type === "due-date-calculator" && (
            <>
              <Input id="lmp" label="Last Menstrual Period (LMP)" value={values.lmp} onChange={setField} type="date" />
              <Input id="cycleLength" label="Cycle Length (days)" value={values.cycleLength} onChange={setField} />
            </>
          )}

          {type === "countdown-timer" && (
            <>
              <Input id="targetDate" label="Target Date" value={values.targetDate} onChange={setField} type="date" />
              <Input id="targetTime" label="Target Time" value={values.targetTime} onChange={setField} type="time" />
            </>
          )}

          {type === "currency-converter" && (
            <>
              <Input id="amount" label="Amount" value={values.amount} onChange={setField} />
              <label htmlFor="fromCurrency">From Currency</label>
              <select
                id="fromCurrency"
                value={values.fromCurrency}
                onChange={(e) => setField("fromCurrency", e.target.value)}
              >
                {Object.keys(CURRENCY_RATES).map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
              <label htmlFor="toCurrency">To Currency</label>
              <select id="toCurrency" value={values.toCurrency} onChange={(e) => setField("toCurrency", e.target.value)}>
                {Object.keys(CURRENCY_RATES).map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </>
          )}

          {type === "date-difference" && (
            <>
              <Input id="startDate" label="Start Date" value={values.startDate} onChange={setField} type="date" />
              <Input id="endDate" label="End Date" value={values.endDate} onChange={setField} type="date" />
            </>
          )}

          {type === "decimal-binary-converter" && (
            <>
              <Input id="decimalInput" label="Decimal Integer" value={values.decimalInput} onChange={setField} />
              <Input id="binaryInput" label="Binary Number" value={values.binaryInput} onChange={setField} type="text" />
            </>
          )}

          {type === "energy-converter" && (
            <>
              <Input id="value" label="Energy Value" value={values.value} onChange={setField} />
              <label htmlFor="fromUnit">From Unit</label>
              <select id="fromUnit" value={values.fromUnit} onChange={(e) => setField("fromUnit", e.target.value)}>
                {Object.keys(ENERGY_UNITS).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
              <label htmlFor="toUnit">To Unit</label>
              <select id="toUnit" value={values.toUnit} onChange={(e) => setField("toUnit", e.target.value)}>
                {Object.keys(ENERGY_UNITS).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </>
          )}

          {type === "finance-calculator" && (
            <>
              <Input id="principal" label="Initial Amount ($)" value={values.principal} onChange={setField} />
              <Input
                id="monthlyContribution"
                label="Monthly Contribution ($)"
                value={values.monthlyContribution}
                onChange={setField}
              />
              <Input id="annualReturn" label="Annual Return (%)" value={values.annualReturn} onChange={setField} />
              <Input id="years" label="Years" value={values.years} onChange={setField} />
            </>
          )}

          {type === "ideal-weight-calculator" && (
            <>
              <label htmlFor="sex">Sex</label>
              <select id="sex" value={values.sex} onChange={(e) => setField("sex", e.target.value)}>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
              <Input id="heightCm" label="Height (cm)" value={values.heightCm} onChange={setField} />
            </>
          )}

          {type === "force-converter" && (
            <>
              <Input id="value" label="Force Value" value={values.value} onChange={setField} />
              <label htmlFor="fromUnit">From Unit</label>
              <select id="fromUnit" value={values.fromUnit} onChange={(e) => setField("fromUnit", e.target.value)}>
                {Object.keys(FORCE_UNITS).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
              <label htmlFor="toUnit">To Unit</label>
              <select id="toUnit" value={values.toUnit} onChange={(e) => setField("toUnit", e.target.value)}>
                {Object.keys(FORCE_UNITS).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </>
          )}

          {type === "fuel-converter" && (
            <>
              <Input id="value" label="Fuel Volume" value={values.value} onChange={setField} />
              <label htmlFor="fromUnit">From Unit</label>
              <select id="fromUnit" value={values.fromUnit} onChange={(e) => setField("fromUnit", e.target.value)}>
                {Object.keys(FUEL_UNITS).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
              <label htmlFor="toUnit">To Unit</label>
              <select id="toUnit" value={values.toUnit} onChange={(e) => setField("toUnit", e.target.value)}>
                {Object.keys(FUEL_UNITS).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </>
          )}

          {type === "income-tax-calculator" && (
            <>
              <Input id="annualIncome" label="Annual Income ($)" value={values.annualIncome} onChange={setField} />
              <Input id="deduction" label="Deduction ($)" value={values.deduction} onChange={setField} />
            </>
          )}

          {type === "leap-year-checker" && (
            <>
              <Input id="year" label="Year" value={values.year} onChange={setField} />
            </>
          )}

          {type === "length-converter" && (
            <>
              <Input id="value" label="Length Value" value={values.value} onChange={setField} />
              <label htmlFor="fromUnit">From Unit</label>
              <select id="fromUnit" value={values.fromUnit} onChange={(e) => setField("fromUnit", e.target.value)}>
                {Object.keys(LENGTH_UNITS).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
              <label htmlFor="toUnit">To Unit</label>
              <select id="toUnit" value={values.toUnit} onChange={(e) => setField("toUnit", e.target.value)}>
                {Object.keys(LENGTH_UNITS).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </>
          )}

          {type === "odd-even-checker" && (
            <>
              <Input id="number" label="Integer Number" value={values.number} onChange={setField} />
            </>
          )}

          {type === "password-generator" && (
            <>
              <Input id="length" label="Password Length (4-64)" value={values.length} onChange={setField} />
              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={Boolean(values.includeUpper)}
                  onChange={(event) => setField("includeUpper", event.target.checked)}
                />
                Include uppercase letters
              </label>
              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={Boolean(values.includeNumbers)}
                  onChange={(event) => setField("includeNumbers", event.target.checked)}
                />
                Include numbers
              </label>
              <label className={styles.checkboxRow}>
                <input
                  type="checkbox"
                  checked={Boolean(values.includeSymbols)}
                  onChange={(event) => setField("includeSymbols", event.target.checked)}
                />
                Include symbols
              </label>
            </>
          )}

          {type === "percentage-change" && (
            <>
              <Input id="oldValue" label="Old Value" value={values.oldValue} onChange={setField} />
              <Input id="newValue" label="New Value" value={values.newValue} onChange={setField} />
            </>
          )}

          {type === "power-converter" && (
            <>
              <Input id="value" label="Power Value" value={values.value} onChange={setField} />
              <label htmlFor="fromUnit">From Unit</label>
              <select id="fromUnit" value={values.fromUnit} onChange={(e) => setField("fromUnit", e.target.value)}>
                {Object.keys(POWER_UNITS).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
              <label htmlFor="toUnit">To Unit</label>
              <select id="toUnit" value={values.toUnit} onChange={(e) => setField("toUnit", e.target.value)}>
                {Object.keys(POWER_UNITS).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </>
          )}

          {type === "pressure-converter" && (
            <>
              <Input id="value" label="Pressure Value" value={values.value} onChange={setField} />
              <label htmlFor="fromUnit">From Unit</label>
              <select id="fromUnit" value={values.fromUnit} onChange={(e) => setField("fromUnit", e.target.value)}>
                {Object.keys(PRESSURE_UNITS).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
              <label htmlFor="toUnit">To Unit</label>
              <select id="toUnit" value={values.toUnit} onChange={(e) => setField("toUnit", e.target.value)}>
                {Object.keys(PRESSURE_UNITS).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </>
          )}

          {type === "temperature-converter" && (
            <>
              <Input id="value" label="Temperature Value" value={values.value} onChange={setField} />
              <label htmlFor="fromUnit">From Unit</label>
              <select id="fromUnit" value={values.fromUnit} onChange={(e) => setField("fromUnit", e.target.value)}>
                <option value="C">Celsius (C)</option>
                <option value="F">Fahrenheit (F)</option>
                <option value="K">Kelvin (K)</option>
              </select>
              <label htmlFor="toUnit">To Unit</label>
              <select id="toUnit" value={values.toUnit} onChange={(e) => setField("toUnit", e.target.value)}>
                <option value="C">Celsius (C)</option>
                <option value="F">Fahrenheit (F)</option>
                <option value="K">Kelvin (K)</option>
              </select>
            </>
          )}

          {type === "timezone-converter" && (
            <>
              <Input id="dateTime" label="Date and Time" value={values.dateTime} onChange={setField} type="datetime-local" />
              <label htmlFor="fromZone">From Time Zone</label>
              <select id="fromZone" value={values.fromZone} onChange={(e) => setField("fromZone", e.target.value)}>
                {Object.keys(TIMEZONE_OFFSETS).map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>
              <label htmlFor="toZone">To Time Zone</label>
              <select id="toZone" value={values.toZone} onChange={(e) => setField("toZone", e.target.value)}>
                {Object.keys(TIMEZONE_OFFSETS).map((zone) => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>
            </>
          )}

          {type === "volume-converter" && (
            <>
              <Input id="value" label="Volume Value" value={values.value} onChange={setField} />
              <label htmlFor="fromUnit">From Unit</label>
              <select id="fromUnit" value={values.fromUnit} onChange={(e) => setField("fromUnit", e.target.value)}>
                {Object.keys(VOLUME_UNITS).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
              <label htmlFor="toUnit">To Unit</label>
              <select id="toUnit" value={values.toUnit} onChange={(e) => setField("toUnit", e.target.value)}>
                {Object.keys(VOLUME_UNITS).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </>
          )}

          {type === "word-counter" && (
            <>
              <label htmlFor="text">Text</label>
              <textarea
                id="text"
                rows={7}
                value={values.text}
                onChange={(event) => setField("text", event.target.value)}
                placeholder="Type or paste text..."
              />
            </>
          )}

          {type === "inflation-calculator" && (
            <>
              <Input id="currentValue" label="Current Value ($)" value={values.currentValue} onChange={setField} />
              <Input id="inflationRate" label="Inflation Rate (%)" value={values.inflationRate} onChange={setField} />
              <Input id="years" label="Years" value={values.years} onChange={setField} />
            </>
          )}

          {type === "pace-calculator" && (
            <>
              <Input id="distanceKm" label="Distance (km)" value={values.distanceKm} onChange={setField} />
              <Input id="hours" label="Hours" value={values.hours} onChange={setField} />
              <Input id="minutes" label="Minutes" value={values.minutes} onChange={setField} />
              <Input id="seconds" label="Seconds" value={values.seconds} onChange={setField} />
            </>
          )}

          {type === "percentage-calculator" && (
            <>
              <label htmlFor="mode">Mode</label>
              <select id="mode" value={values.mode} onChange={(e) => setField("mode", e.target.value)}>
                <option value="percentOf">Percent of Value</option>
                <option value="percentChange">Percent Change</option>
              </select>
              <Input
                id="valueA"
                label={values.mode === "percentOf" ? "Base Value" : "Original Value"}
                value={values.valueA}
                onChange={setField}
              />
              <Input
                id="valueB"
                label={values.mode === "percentOf" ? "Percentage" : "New Value"}
                value={values.valueB}
                onChange={setField}
              />
            </>
          )}

          {type === "salary-calculator" && (
            <>
              <Input id="hourlyRate" label="Hourly Rate ($)" value={values.hourlyRate} onChange={setField} />
              <Input id="hoursPerWeek" label="Hours per Week" value={values.hoursPerWeek} onChange={setField} />
              <Input id="weeksPerYear" label="Weeks per Year" value={values.weeksPerYear} onChange={setField} />
            </>
          )}

          {type === "sales-tax-calculator" && (
            <>
              <Input id="price" label="Price ($)" value={values.price} onChange={setField} />
              <Input id="taxRate" label="Tax Rate (%)" value={values.taxRate} onChange={setField} />
            </>
          )}

          {type === "simple-calculator" && (
            <>
              <Input id="valueA" label="Value A" value={values.valueA} onChange={setField} />
              <label htmlFor="operation">Operation</label>
              <select id="operation" value={values.operation} onChange={(e) => setField("operation", e.target.value)}>
                <option value="add">Add</option>
                <option value="subtract">Subtract</option>
                <option value="multiply">Multiply</option>
                <option value="divide">Divide</option>
              </select>
              <Input id="valueB" label="Value B" value={values.valueB} onChange={setField} />
            </>
          )}

          {type === "speed-calculator" && (
            <>
              <Input id="distance" label="Distance (km)" value={values.distance} onChange={setField} />
              <Input id="hours" label="Hours" value={values.hours} onChange={setField} />
              <Input id="minutes" label="Minutes" value={values.minutes} onChange={setField} />
            </>
          )}

          {type === "tip-calculator" && (
            <>
              <Input id="billAmount" label="Bill Amount ($)" value={values.billAmount} onChange={setField} />
              <Input id="tipPercent" label="Tip (%)" value={values.tipPercent} onChange={setField} />
              <Input id="people" label="Number of People" value={values.people} onChange={setField} />
            </>
          )}

          {type === "volume-calculator" && (
            <>
              <label htmlFor="shape">Shape</label>
              <select id="shape" value={values.shape} onChange={(e) => setField("shape", e.target.value)}>
                <option value="cube">Cube</option>
                <option value="cylinder">Cylinder</option>
                <option value="sphere">Sphere</option>
              </select>
              {values.shape === "cube" && (
                <Input id="side" label="Side Length" value={values.side} onChange={setField} />
              )}
              {values.shape === "cylinder" && (
                <>
                  <Input id="radius" label="Radius" value={values.radius} onChange={setField} />
                  <Input id="height" label="Height" value={values.height} onChange={setField} />
                </>
              )}
              {values.shape === "sphere" && (
                <Input id="radius" label="Radius" value={values.radius} onChange={setField} />
              )}
            </>
          )}

          <button type="submit">Calculate</button>
        </form>

        {error && <p className={styles.error}>{error}</p>}
      </section>

      <section className={styles.resultPanel}>
        <h2>Result</h2>
        <div className={styles.result}>
          {resultRows.length === 0 ? (
            <p className={styles.placeholder}>Enter values and click Calculate to view the result.</p>
          ) : (
            resultRows.map((row) => (
              <div key={row.label} className={styles.resultRow}>
                <span>{row.label}</span>
                <strong>{row.value}</strong>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
}
