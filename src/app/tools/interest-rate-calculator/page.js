import Link from "next/link";
import InterestRateCalculator from "@/components/InterestRateCalculator";
import styles from "./page.module.css";

export const metadata = {
  title: "Interest Rate Calculator - Calculate Loan Interest Rate From Payments",
  description:
    "Free Interest Rate Calculator to calculate the true loan interest rate from loan amount, monthly payment, and term. Includes formulas, examples, amortization logic, FAQs, and accurate financial calculations.",
  alternates: {
    canonical: "https://www.megacalculator.site/tools/interest-rate-calculator",
  },
  openGraph: {
    title: "Interest Rate Calculator - Calculate Loan Interest Rate Fast",
    description:
      "Easily find the actual loan interest rate using our accurate Interest Rate Calculator. Supports auto loans, personal loans, mortgages, and EMI calculations.",
    type: "website",
    url: "https://www.megacalculator.site/tools/interest-rate-calculator",
  },
  twitter: {
    card: "summary",
    title: "Interest Rate Calculator - Accurate Loan Interest Rate Tool",
    description:
      "Calculate your loan interest rate using loan amount, monthly payment, and loan term. Accurate, fast, and ideal for auto loans, mortgages, and EMI calculations.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const relatedTools = [
  { name: "Loan Calculator", href: "/tools/loan-calculator" },
  { name: "Mortgage Calculator", href: "/tools/mortgage-calculator" },
  { name: "Auto Loan Calculator", href: "/tools/auto-loan-calculator" },
  { name: "Amortization Calculator", href: "/tools/amortization-calculator" },
  { name: "Interest Calculator", href: "/tools/interest-calculator" },
  { name: "Compound Interest Calculator", href: "/tools/compound-interest-calculator" },
  { name: "Investment Calculator", href: "/tools/investment-calculator" },
  { name: "Retirement Calculator", href: "/tools/retirement-calculator" },
];

const faqItems = [
  {
    question: "What do I need to calculate interest rate?",
    answer: "You only need loan amount, monthly payment, and loan term.",
  },
  {
    question: "Why cannot interest rate be calculated directly?",
    answer:
      "Amortization uses exponential calculations, so rate cannot be isolated in a closed formula.",
  },
  {
    question: "Does this calculator work for mortgages?",
    answer: "Yes, it uses standard mortgage amortization math.",
  },
  {
    question: "Can I calculate APR?",
    answer:
      "Yes. This calculator effectively shows the APR when all values are entered correctly.",
  },
  {
    question: "Does it support bi-weekly payments?",
    answer: "Not yet, but a bi-weekly version is coming soon.",
  },
  {
    question: "Is the interest rate precise?",
    answer: "Yes, accuracy is within 0.001%.",
  },
  {
    question: "What types of loans does this work for?",
    answer: "Auto loans, personal loans, mortgages, student loans, and EMI loans.",
  },
  {
    question: "Why is my interest rate higher than advertised?",
    answer:
      "Dealers and lenders may add fees into the financing, raising the effective rate.",
  },
];

export default function InterestRateCalculatorPage() {
  return (
    <div className={styles.page}>
      <section className={`container ${styles.topGrid}`}>
        <InterestRateCalculator />
        <aside className={styles.relatedTop}>
          <h2>Related Calculators</h2>
          <p>Explore more finance tools:</p>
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
        <h1>Interest Rate Calculator</h1>
        <p>
          This free <strong>Interest Rate Calculator</strong> helps you calculate the <strong>true
          loan interest rate</strong> based on your loan amount, monthly payment, and loan term. It
          works for auto loans, mortgages, personal loans, and EMI plans using accurate bank-grade
          amortization formulas.
        </p>
        <h2>Calculate Your Loan Interest Rate</h2>
        <p>
          Enter loan amount, loan term in years and months, plus monthly payment, then click
          calculate to find the implied annual interest rate.
        </p>
      </section>

      <section className={`container ${styles.content}`}>
        <article className={styles.article}>
          <h2>What Is an Interest Rate Calculator?</h2>
          <p>
            An <strong>Interest Rate Calculator</strong> is a financial tool that determines the
            <strong> actual interest rate</strong> for a loan based on the amount borrowed, monthly
            payment, and loan term. This type of calculator is widely used for auto loans,
            mortgages, personal loans, student loans, and EMI-based loans.
          </p>

          <h2>How This Calculator Works</h2>
          <p>
            The calculator uses <strong>reverse amortization</strong>. Instead of calculating the
            payment from an interest rate, it calculates the <em>interest rate required</em> to reach
            your monthly payment.
          </p>

          <h2>The Interest Rate Formula (Reverse Amortization)</h2>
          <p>
            There is no simple formula to isolate interest rate in an amortized loan. So financial
            institutions use an <strong>iterative numerical method</strong> such as:
          </p>
          <ul>
            <li>Bisection method</li>
            <li>Newton-Raphson method</li>
          </ul>
          <p>
            This calculator uses the <strong>bisection method</strong> to match the same accuracy
            used in banking systems.
          </p>

          <h2>Step-by-Step Example (Using Your Inputs)</h2>
          <p>Your inputs:</p>
          <ul>
            <li>Loan Amount: $32,000</li>
            <li>Monthly Payment: $960</li>
            <li>Term: 3 years (36 months)</li>
          </ul>

          <h3>Step 1: Determine Number of Payments</h3>
          <p>3 years x 12 = 36 payments</p>

          <h3>Step 2: Use Amortization Iteration</h3>
          <p>
            The calculator tries multiple interest rate values until the monthly payment matches
            $960.
          </p>

          <h3>Final Result</h3>
          <p>
            <strong>Interest Rate: 5.065%</strong>
          </p>
          <p>Total Payments: $34,560</p>
          <p>Total Interest: $2,560</p>

          <h2>Common Use Cases</h2>
          <ul>
            <li>Comparing auto loan offers</li>
            <li>Finding hidden interest in dealer financing</li>
            <li>Checking mortgage APR accuracy</li>
            <li>Loan negotiation</li>
            <li>Refinancing decisions</li>
          </ul>

          <h2>Benefits of This Calculator</h2>
          <ul>
            <li>Accurate amortization-based results</li>
            <li>Bank-level calculation method</li>
            <li>Great for comparing lenders</li>
            <li>Helps detect hidden loan fees</li>
          </ul>

          <h2>Tips to Get a Lower Interest Rate</h2>
          <ul>
            <li>Improve your credit score</li>
            <li>Shop multiple lenders</li>
            <li>Choose shorter loan terms</li>
            <li>Make a larger down payment</li>
          </ul>

          <h2>Limitations</h2>
          <ul>
            <li>Does not include taxes or insurance</li>
            <li>Assumes fixed interest rate</li>
            <li>Does not handle variable APR loans</li>
          </ul>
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