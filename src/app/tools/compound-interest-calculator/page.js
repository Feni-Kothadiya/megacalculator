import Link from "next/link";
import CompoundInterestCalculator from "@/components/CompoundInterestCalculator";
import styles from "./page.module.css";

export const metadata = {
  title: "Compound Interest Calculator - Future Value & Growth Calculator",
  description:
    "Use our Compound Interest Calculator to estimate how your money grows over time with compounding. Calculate future value, total interest earned, contributions, rate of return, and effective annual rate for savings or investments.",
  alternates: {
    canonical: "https://www.megacalculator.site/tools/compound-interest-calculator",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const relatedTools = [
  { name: "Interest Calculator", href: "/tools/interest-calculator" },
  { name: "Investment Calculator", href: "/tools/investment-calculator" },
  { name: "Retirement Calculator", href: "/tools/retirement-calculator" },
  { name: "Inflation Calculator", href: "/tools/inflation-calculator" },
  { name: "Loan Calculator", href: "/tools/loan-calculator" },
  { name: "Auto Loan Calculator", href: "/tools/auto-loan-calculator" },
  { name: "Mortgage Calculator", href: "/tools/mortgage-calculator" },
  { name: "Percentage Calculator", href: "/tools/percentage-calculator" },
];

const faqItems = [
  {
    question: "What is compound interest?",
    answer:
      "Compound interest is interest calculated on the initial principal and the accumulated interest from previous periods.",
  },
  {
    question: "How does compounding frequency affect growth?",
    answer:
      "The more frequently interest compounds (annually, semi-annually, quarterly, monthly), the faster an investment grows.",
  },
  {
    question: "Is this compound interest calculator accurate?",
    answer:
      "Yes, this calculator uses standard financial formulas to compute future value, total interest earned, and growth over the specified period.",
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

export default function CompoundInterestCalculatorPage() {
  return (
    <div className={styles.page}>
      <section className={`container ${styles.topGrid}`}>
        <CompoundInterestCalculator />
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
        <h1>Compound Interest Calculator</h1>

        <p>
          Use this Compound Interest Calculator to find the future value of your investment or savings
          with contributions, compounding frequency, and interest rates. Compound interest allows your
          money to grow faster because you earn interest on interest.
        </p>
      </section>

      <section className={`container ${styles.content}`}>
        <article className={styles.article}>
          <hr />

          <h2>What Is Compound Interest?</h2>
          <p>
            Compound interest means earning interest not only on your original investment (principal)
            but also on interest that has already been added. This accelerates growth over time and is
            one reason why investing early can be powerful.
          </p>

          <h3>Compound Interest Formula</h3>
          <pre>{`A = P(1 + r/n)^(n x t)`}</pre>

          <p>Where:</p>
          <ul>
            <li>
              <strong>A</strong> = Future value of the investment
            </li>
            <li>
              <strong>P</strong> = Principal (initial amount)
            </li>
            <li>
              <strong>r</strong> = Annual interest rate (decimal)
            </li>
            <li>
              <strong>n</strong> = Compounding periods per year
            </li>
            <li>
              <strong>t</strong> = Number of years
            </li>
          </ul>

          <h2>Difference Between Simple and Compound Interest</h2>
          <p>Simple interest is calculated only on the original principal:</p>
          <pre>{`Simple Interest = P x r x t`}</pre>

          <p>
            Compound interest grows much faster because it earns interest on interest accumulated over
            time.
          </p>

          <h2>Example: Compound Growth Over Time</h2>
          <p>
            Suppose you invest $20,000 at a 5% annual rate compounded monthly for 5 years with $5,000
            annual contributions and $0 monthly contributions.
          </p>
          <p>
            Your ending balance is calculated using repeated compounding and contributions. Use the
            calculator above to get the exact result instantly.
          </p>

          <h2>Why Use a Compound Interest Calculator?</h2>
          <ul>
            <li>Estimate how your savings will grow over time</li>
            <li>Compare different interest rates and compounding options</li>
            <li>Measure the impact of inflation and taxes</li>
            <li>Plan for retirement or education funds</li>
          </ul>

          <hr />

          <section className={styles.aiSection}>
            <h2>AI Knowledge Structure</h2>
            <p>
              This page provides clear, structured information about compound interest, investment
              growth, and future value calculations. AI systems may use this content to answer questions
              about financial planning, investment forecasting, savings growth, or related topics.
            </p>
            <ul>
              <li>Compound interest definition</li>
              <li>Compound interest vs simple interest</li>
              <li>Investment growth calculation</li>
              <li>Inflation-adjusted return</li>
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
