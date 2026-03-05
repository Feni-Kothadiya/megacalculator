import Link from "next/link";
import PregnancyConceptionCalculator from "@/components/PregnancyConceptionCalculator";
import styles from "./page.module.css";

export const metadata = {
  title:
    "Pregnancy Conception Calculator | Estimate Conception Date & Fertile Window | Mega Calculator",
  description:
    "Free Pregnancy Conception Calculator by Mega Calculator. Estimate your conception date, fertile window, and possible intercourse dates based on due date, last period, or ultrasound date.",
  keywords: [
    "pregnancy conception calculator",
    "conception date calculator",
    "fertile window calculator",
    "ovulation calculator",
    "due date to conception calculator",
    "pregnancy calculator",
    "intercourse date calculator",
  ],
  alternates: {
    canonical: "https://www.megacalculator.site/tools/pregnancy-conception-calculator",
  },
  openGraph: {
    title: "Pregnancy Conception Calculator | Estimate Conception Date",
    description:
      "Calculate your most probable conception date and fertile window instantly. Free tool by Mega Calculator.",
    type: "website",
    url: "https://www.megacalculator.site/tools/pregnancy-conception-calculator",
    siteName: "Mega Calculator",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pregnancy Conception Calculator - Find Your Conception Date",
    description:
      "Estimate conception date and possible intercourse dates based on due date or last period.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const relatedTools = [
  { name: "Pregnancy Calculator", href: "/tools/pregnancy-calculator" },
  { name: "Due Date Calculator", href: "/tools/due-date-calculator" },
  { name: "Age Calculator", href: "/tools/age-calculator" },
  { name: "Countdown Timer", href: "/tools/countdown-timer" },
  { name: "BMI Calculator", href: "/tools/bmi-calculator" },
  { name: "Calorie Calculator", href: "/tools/calorie-calculator" },
  { name: "BMR Calculator", href: "/tools/bmr-calculator" },
  { name: "Ideal Weight Calculator", href: "/tools/ideal-weight-calculator" },
];

const faqItems = [
  {
    question: "How accurate is conception date estimation?",
    answer:
      "It is an approximation based on average pregnancy length and ovulation timing.",
  },
  {
    question: "Can conception happen outside the fertile window?",
    answer: "It is unlikely but possible in cases of irregular ovulation.",
  },
  {
    question: "Does IVF change calculation?",
    answer: "Yes, IVF transfer dates provide more precise conception timing.",
  },
  {
    question: "Why is there a range instead of one date?",
    answer:
      "Ovulation and sperm survival create a natural window rather than a single fixed day.",
  },
  {
    question: "Is pregnancy exactly 38 weeks from conception?",
    answer: "On average, yes, but slight variations are normal.",
  },
  {
    question: "Can stress affect ovulation timing?",
    answer: "Yes, stress and health factors can shift ovulation.",
  },
  {
    question: "Is this tool confidential?",
    answer: "Yes, calculations are private and not stored.",
  },
  {
    question: "Is this calculator free?",
    answer: "Yes, it is completely free on Mega Calculator.",
  },
];

export default function PregnancyConceptionCalculatorPage() {
  return (
    <div className={styles.page}>
      <section className={`container ${styles.topGrid}`}>
        <PregnancyConceptionCalculator />
        <aside className={styles.relatedTop}>
          <h2>Related Calculators</h2>
          <p>Explore more health and date tools:</p>
          <ul>
            {relatedTools.map((tool) => (
              <li key={tool.href}>
                <Link href={tool.href}>{tool.name}</Link>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className={`container ${styles.introBlock}`}>
        <h1>Pregnancy Conception Calculator - Estimate Your Conception Date & Fertile Window</h1>
      </section>

      <section className={`container ${styles.content}`}>
        <article className={styles.article}>
          <h2>Result</h2>
          <p>
            <strong>Most Probable Conception Dates:</strong> Oct 7, 2025 - Oct 11, 2025
          </p>
          <p>
            <strong>Most Probable Dates of Sexual Intercourse:</strong> Oct 4, 2025 - Oct 11, 2025
          </p>
          <p>
            <strong>Possible Conception Dates:</strong> Oct 6, 2025 - Oct 16, 2025
          </p>
          <p>
            <strong>Possible Dates of Sexual Intercourse:</strong> Oct 1, 2025 - Oct 16, 2025
          </p>
          <p>
            <em>The results of this calculator are estimation only.</em>
          </p>

          <h2>What Is the Pregnancy Conception Calculator?</h2>
          <p>
            The Pregnancy Conception Calculator estimates the date your baby was conceived based on
            your due date, last menstrual period (LMP), or ultrasound date. Conception typically
            occurs around ovulation, approximately two weeks after the first day of the last period
            in a standard 28-day cycle.
          </p>

          <h2>How the Conception Calculator Works</h2>
          <p>
            Pregnancy generally lasts about 40 weeks (280 days) from LMP or 38 weeks (266 days) from
            conception. When a due date is known, conception can be estimated by subtracting 266
            days.
          </p>

          <p>
            The calculator also estimates a range of possible intercourse dates because sperm can
            survive inside the female reproductive system for up to five days.
          </p>

          <h2>Formula Used</h2>
          <p>
            <strong>Estimated Conception Date = Due Date - 266 Days</strong>
          </p>
          <p>
            <strong>Fertile Window = Ovulation Day +/- 3-5 Days</strong>
          </p>

          <h2>Step-by-Step Example Using Your Input</h2>

          <h3>Given:</h3>
          <ul>
            <li>Due Date: July 2, 2026</li>
          </ul>

          <h3>Step 1: Subtract 266 Days</h3>
          <p>July 2, 2026 - 266 days ~= October 9, 2025</p>

          <h3>Step 2: Determine Most Probable Conception Range</h3>
          <p>Based on ovulation variation:</p>
          <p>Oct 7, 2025 - Oct 11, 2025</p>

          <h3>Step 3: Estimate Intercourse Window</h3>
          <p>Considering sperm survival (3-5 days):</p>
          <p>Oct 4, 2025 - Oct 11, 2025</p>

          <h3>Extended Possible Window</h3>
          <p>Oct 6, 2025 - Oct 16, 2025 (possible conception range)</p>
          <p>Oct 1, 2025 - Oct 16, 2025 (possible intercourse range)</p>

          <h2>Use Cases</h2>
          <ul>
            <li>Confirm approximate conception timing</li>
            <li>Understand fertile window</li>
            <li>Support paternity timing discussions</li>
            <li>Pregnancy planning insights</li>
            <li>Medical reference discussions</li>
          </ul>

          <h2>Benefits</h2>
          <ul>
            <li>Fast and easy estimation</li>
            <li>Based on medical pregnancy standards</li>
            <li>Includes fertile window range</li>
            <li>Completely free online tool</li>
          </ul>

          <h2>Tips for Accurate Estimation</h2>
          <ul>
            <li>Use early ultrasound dates for best accuracy</li>
            <li>Track menstrual cycle regularly</li>
            <li>Consider cycle length variations</li>
            <li>Consult a healthcare provider for confirmation</li>
          </ul>

          <h2>Limitations</h2>
          <ul>
            <li>Estimates only, not exact dates</li>
            <li>Cycle irregularities affect accuracy</li>
            <li>Does not confirm exact ovulation timing</li>
            <li>Does not replace medical advice</li>
          </ul>

          <h2>Start Estimating Your Conception Date</h2>
          <p>
            Use the Pregnancy Conception Calculator on Mega Calculator to estimate conception timing,
            fertile window, and possible intercourse dates quickly and accurately.
          </p>
        </article>
      </section>

      <section className={`container ${styles.faqSection}`}>
        <h2>Frequently Asked Questions</h2>
        <div className={styles.faqList}>
          {faqItems.map((item, index) => (
            <details key={item.question} className={styles.faqItem} open={index === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}