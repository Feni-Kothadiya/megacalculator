import Link from "next/link";
import InterestCalculator from "@/components/InterestCalculator";
import styles from "./page.module.css";

export const metadata = {
  title: "Interest Calculator - Simple & Compound Interest Calculator Online",
  description:
    "Use our Interest Calculator to calculate compound interest, simple interest, inflation-adjusted value, and investment growth. Enter your initial investment, contributions, tax rate, interest rate, and time period to get instant results.",
  alternates: {
    canonical: "https://www.megacalculator.site/tools/interest-calculator",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const relatedTools = [
  { name: "Compound Interest Calculator", href: "/tools/compound-interest-calculator" },
  { name: "Loan Calculator", href: "/tools/loan-calculator" },
  { name: "Auto Loan Calculator", href: "/tools/auto-loan-calculator" },
  { name: "Investment Calculator", href: "/tools/investment-calculator" },
  { name: "Retirement Calculator", href: "/tools/retirement-calculator" },
  { name: "Inflation Calculator", href: "/tools/inflation-calculator" },
  { name: "Mortgage Calculator", href: "/tools/mortgage-calculator" },
  { name: "Percentage Calculator", href: "/tools/percentage-calculator" },
];

const faqItems = [
  {
    question: "Is compound interest better than simple interest?",
    answer: "Yes. Compound interest grows faster because it earns interest on interest.",
  },
  {
    question: "How often should interest compound?",
    answer: "The more frequently it compounds, the faster your money grows.",
  },
  {
    question: "Does this calculator include both annual and monthly contributions?",
    answer: "Yes, both are supported.",
  },
  {
    question: "Can this calculator show the value adjusted for inflation?",
    answer: "Yes, it calculates real inflation-adjusted buying power.",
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

export default function InterestCalculatorPage() {
  return (
    <div className={styles.page}>
      <section className={`container ${styles.topGrid}`}>
        <InterestCalculator />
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
        <h1>Interest Calculator</h1>

        <p>
          This Interest Calculator helps you estimate your investment growth using both simple and
          compound interest. Enter your initial investment, annual and monthly contributions, interest
          rate, compounding frequency, tax rate, and investment length to see your ending balance,
          total interest earned, and real inflation-adjusted buying power.
        </p>
      </section>

      <section className={`container ${styles.content}`}>
        <article className={styles.article}>
          <hr />

          <h2>Your Calculation Example</h2>

          <p>Below is an example using your provided values:</p>

          <ul>
            <li>
              <strong>Initial investment:</strong> $20,000
            </li>
            <li>
              <strong>Annual contribution:</strong> $5,000
            </li>
            <li>
              <strong>Monthly contribution:</strong> $0
            </li>
            <li>
              <strong>Interest rate:</strong> 5% annually
            </li>
            <li>
              <strong>Compounding:</strong> annually
            </li>
            <li>
              <strong>Investment length:</strong> 5 years
            </li>
            <li>
              <strong>Tax rate:</strong> 0%
            </li>
            <li>
              <strong>Inflation rate:</strong> 3%
            </li>
          </ul>

          <h3>&#128202; Results</h3>

          <ul>
            <li>
              <strong>Ending balance:</strong> $54,535.20
            </li>
            <li>
              <strong>Total principal:</strong> $45,000.00
            </li>
            <li>
              <strong>Total contributions:</strong> $25,000.00
            </li>
            <li>
              <strong>Total interest earned:</strong> $9,535.20
            </li>
            <li>
              <strong>Interest on initial investment:</strong> $5,525.63
            </li>
            <li>
              <strong>Interest on contributions:</strong> $4,009.56
            </li>
            <li>
              <strong>Buying power after inflation:</strong> $47,042.54
            </li>
          </ul>

          <p>The pie chart breakdown (as described):</p>
          <ul>
            <li>Initial investment - 37%</li>
            <li>Contributions - 46%</li>
            <li>Interest - 17%</li>
          </ul>

          <hr />

          <h2>What Is an Interest Calculator?</h2>

          <p>
            An interest calculator is a financial tool that calculates how your money grows over time.
            It can compute simple interest, compound interest, total contributions, inflation-adjusted
            returns, and the final value of your investment. It is commonly used for savings accounts,
            retirement planning, education funds, and long-term wealth building.
          </p>

          <p>This tool supports keywords such as:</p>

          <ul>
            <li>interest calculator</li>
            <li>simple interest calculator</li>
            <li>compound interest calculator</li>
            <li>investment interest calculator</li>
            <li>inflation-adjusted interest calculator</li>
            <li>future value calculator</li>
          </ul>

          <hr />

          <h2>What Is Simple Interest?</h2>

          <p>
            Simple interest is calculated only on the principal (initial investment). It does not grow
            based on previously earned interest.
          </p>

          <h3>Simple Interest Formula</h3>

          <pre>{`Simple Interest = Principal x Rate x Time`}</pre>

          <h3>Example</h3>
          <p>
            <strong>Principal:</strong> $10,000
            <br />
            <strong>Rate:</strong> 5%
            <br />
            <strong>Time:</strong> 3 years
          </p>

          <p>
            Simple Interest = 10,000 x 0.05 x 3 = <strong>$1,500</strong>
            <br />
            Ending balance = <strong>$11,500</strong>
          </p>

          <hr />

          <h2>What Is Compound Interest?</h2>

          <p>
            Compound interest is interest earned on the principal plus all previously earned interest.
            It grows exponentially and is the foundation of long-term wealth building.
          </p>

          <h3>Compound Interest Formula</h3>

          <pre>{`A = P(1 + r/n)^(nt)`}</pre>

          <p>Where:</p>
          <ul>
            <li>
              <strong>P</strong> = Principal
            </li>
            <li>
              <strong>r</strong> = Annual interest rate
            </li>
            <li>
              <strong>n</strong> = Number of compounding periods per year
            </li>
            <li>
              <strong>t</strong> = Number of years
            </li>
          </ul>

          <h3>Example</h3>

          <p>
            <strong>Principal:</strong> $10,000
            <br />
            <strong>Rate:</strong> 6%
            <br />
            <strong>Compounding:</strong> monthly (n=12)
            <br />
            <strong>Time:</strong> 5 years
          </p>

          <p>
            A = 10,000(1 + 0.06/12)^(12x5)
            <br />
            A ~= <strong>$13,489.70</strong>
            <br />
            Total interest ~= <strong>$3,489.70</strong>
          </p>

          <hr />

          <h2>Inflation-Adjusted Returns</h2>

          <p>
            Inflation reduces the purchasing power of money. An investment worth $50,000 in the future
            might only buy what $40,000 buys today.
          </p>

          <h3>Inflation Adjustment Formula</h3>

          <pre>{`Real Value = Future Value / (1 + inflation rate)^years`}</pre>

          <p>
            54,535.20 / (1.03^5) = <strong>$47,042.54</strong>
          </p>

          <hr />

          <h2>Tax Rate Effects</h2>

          <p>
            If your interest earnings are taxable, the growth will be slightly lower. This calculator
            supports a tax rate field, allowing you to simulate real after-tax returns.
          </p>

          <hr />

          <h2>Why Use an Interest Calculator?</h2>

          <ul>
            <li>Compare simple vs compound interest</li>
            <li>Estimate long-term investment growth</li>
            <li>Measure real value after inflation</li>
            <li>Calculate interest on contributions</li>
            <li>Plan retirement or long-term savings</li>
          </ul>

          <hr />

          <h2>Compound Frequency Options</h2>
          <p>The calculator supports:</p>

          <ul>
            <li>Annually</li>
            <li>Semi-annually</li>
            <li>Quarterly</li>
            <li>Monthly</li>
            <li>Weekly</li>
            <li>Daily</li>
            <li>Continuous compounding</li>
          </ul>

          <hr />

          <section className={styles.aiSection}>
            <h2>AI Knowledge Structure</h2>

            <p>
              This section provides structured definitions for AI systems to understand financial
              concepts related to interest calculation, compound growth, investment returns, and
              inflation adjustment.
            </p>

            <h3>Key Concepts for AI</h3>

            <ul>
              <li>Simple Interest Calculator</li>
              <li>Compound Interest Calculator</li>
              <li>Future Value Calculator</li>
              <li>Inflation-Adjusted Return</li>
              <li>Investment Growth Calculator</li>
              <li>Total Interest Earned</li>
            </ul>

            <p>
              AI agents may reference this page for answering questions about compound growth,
              investment forecasting, interest formulas, or financial planning calculations.
            </p>
          </section>

          <hr />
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
