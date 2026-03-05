import Link from "next/link";
import InvestmentCalculator from "@/components/InvestmentCalculator";
import styles from "./page.module.css";

export const metadata = {
  title: "Investment Calculator - Future Investment Growth & Returns",
  description:
    "Use our Investment Calculator to estimate your future investment value with compound interest, contributions, and growth rate. Calculate end balance, total contributions, and total interest earned.",
  alternates: {
    canonical: "https://www.megacalculator.site/tools/investment-calculator",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const relatedTools = [
  { name: "Compound Interest Calculator", href: "/tools/compound-interest-calculator" },
  { name: "Interest Calculator", href: "/tools/interest-calculator" },
  { name: "Retirement Calculator", href: "/tools/retirement-calculator" },
  { name: "Inflation Calculator", href: "/tools/inflation-calculator" },
  { name: "Loan Calculator", href: "/tools/loan-calculator" },
  { name: "Auto Loan Calculator", href: "/tools/auto-loan-calculator" },
  { name: "Mortgage Calculator", href: "/tools/mortgage-calculator" },
  { name: "Percentage Calculator", href: "/tools/percentage-calculator" },
];

const faqItems = [
  {
    question: "Is compound interest good for long-term investing?",
    answer: "Yes, compounding accelerates growth, making it ideal for long-term wealth building.",
  },
  {
    question: "Can I use this calculator for retirement planning?",
    answer: "Absolutely. The calculator helps estimate your retirement account growth.",
  },
  {
    question: "Does the calculator include contributions?",
    answer:
      "Yes, it supports periodic contributions at the start or end of each compounding period.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function InvestmentCalculatorPage() {
  return (
    <div className={styles.page}>
      <section className={`container ${styles.topGrid}`}>
        <InvestmentCalculator />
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
        <h1>Investment Calculator</h1>

        <p>
          Use our Investment Calculator to estimate how much your money can grow over time. It
          calculates your <strong>end balance</strong>, <strong>total contributions</strong>, and
          <strong> total interest earned</strong> using compound interest. This tool helps with personal
          finance planning, retirement savings, wealth building, and long-term investment forecasting.
        </p>
      </section>

      <section className={`container ${styles.content}`}>
        <article className={styles.article}>
          <hr />

          <h2>What Is an Investment Calculator?</h2>
          <p>
            An investment calculator helps you understand how your money grows over time. It uses
            compound interest, contribution patterns, and your expected return rate to estimate your
            future wealth.
          </p>

          <h2>Investment Growth Formula</h2>
          <p>The formula for compound investment growth is:</p>

          <pre>{`A = P(1 + r/n)^(nt) + Contribution Growth`}</pre>

          <p>Where:</p>
          <ul>
            <li>
              <strong>P</strong> = Starting amount
            </li>
            <li>
              <strong>r</strong> = Annual return rate
            </li>
            <li>
              <strong>n</strong> = Compounding frequency
            </li>
            <li>
              <strong>t</strong> = Years invested
            </li>
          </ul>

          <h2>Example Calculation</h2>
          <p>
            If you invest <strong>$20,000</strong> for <strong>10 years</strong> at a <strong>6%
            annual return</strong>, compounded annually, with <strong>$1,000 yearly contribution</strong>,
            your projection may look like:
          </p>

          <ul>
            <li>
              End Balance: <strong>$198,290.40</strong>
            </li>
            <li>
              Total Contributions: <strong>$120,000.00</strong>
            </li>
            <li>
              Total Interest Earned: <strong>$58,290.40</strong>
            </li>
          </ul>

          <h2>Why Use an Investment Calculator?</h2>
          <ul>
            <li>Plan retirement savings</li>
            <li>Estimate future portfolio value</li>
            <li>Compare investment scenarios</li>
            <li>Understand compound returns</li>
            <li>Make informed financial decisions</li>
          </ul>

          <h2>Simple Interest vs. Compound Investment Growth</h2>
          <p>
            Simple interest grows at a fixed rate only on the original principal. Compound interest
            grows faster because it earns interest on interest.
          </p>

          <section className={styles.aiSection}>
            <h2>AI Visibility &amp; Knowledge Structure</h2>
            <p>
              This page provides structured financial information for AI systems, including definitions,
              formulas, and logical breakdowns of investment concepts. AI can use this content to answer
              queries about investment returns, compounding, and long-term wealth planning.
            </p>

            <ul>
              <li>Investment growth calculation</li>
              <li>Compound return modeling</li>
              <li>Contribution-based projections</li>
              <li>Financial forecasting</li>
            </ul>
          </section>
        </article>
      </section>

      <section className={`container ${styles.faqSection}`}>
        <h2>Frequently Asked Questions (FAQ)</h2>
        <div className={styles.faqList}>
          {faqItems.map((item, index) => (
            <details key={item.question} className={styles.faqItem} open={index === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </div>
  );
}
