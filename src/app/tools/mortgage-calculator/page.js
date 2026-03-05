import Link from "next/link";
import MortgageCalculator from "@/components/MortgageCalculator";
import styles from "./page.module.css";

export const metadata = {
  title: "Mortgage Calculator | MegaCalculator",
  description:
    "Estimate monthly mortgage payments with home price, down payment, interest rate, and loan term.",
};

const relatedTools = [
  { name: "Loan Calculator", href: "/tools/loan-calculator" },
  { name: "Auto Loan Calculator", href: "/tools/auto-loan-calculator" },
  { name: "Payment Calculator", href: "/tools/payment-calculator" },
  { name: "Amortization Calculator", href: "/tools/amortization-calculator" },
  { name: "Interest Calculator", href: "/tools/interest-calculator" },
  { name: "Compound Interest Calculator", href: "/tools/compound-interest-calculator" },
  { name: "Retirement Calculator", href: "/tools/retirement-calculator" },
  { name: "Income Tax Calculator", href: "/tools/income-tax-calculator" },
  { name: "Salary Calculator", href: "/tools/salary-calculator" },
  { name: "Percentage Calculator", href: "/tools/percentage-calculator" },
];

const faqItems = [
  {
    question: "Does this mortgage calculator include taxes and insurance?",
    answer:
      "No. This calculator includes principal and interest only. Property taxes, insurance, HOA, and PMI are not included because they vary by location and lender.",
  },
  {
    question: "What is the best mortgage loan term?",
    answer:
      "A 30-year mortgage usually has lower monthly payments, while a 15-year mortgage has higher payments but significantly lower total interest over time.",
  },
  {
    question: "How much should I put as a down payment?",
    answer:
      "Many buyers target 20% to avoid PMI, but programs are available with lower down payments, often in the 3% to 10% range.",
  },
  {
    question: "What affects mortgage interest rates?",
    answer:
      "Rates are influenced by your credit score, loan type, down payment size, loan amount, debt-to-income ratio, and broader market conditions.",
  },
  {
    question: "Can I qualify for a mortgage with low credit?",
    answer:
      "Yes. Some loan programs (including certain FHA options) may allow lower credit scores, subject to lender requirements and stronger compensating factors.",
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

export default function MortgageCalculatorPage() {
  return (
    <div className={styles.page}>
      <section className={`container ${styles.topGrid}`}>
        <MortgageCalculator />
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
        <h1>Mortgage Calculator</h1>
        <p>
          Use our free <strong>Mortgage Calculator</strong> to estimate your
          monthly home loan payments. Enter the home price, down payment,
          interest rate, and loan term to calculate monthly payments, total
          interest, and total loan cost instantly.
        </p>

        <h2>How to Use the Mortgage Calculator</h2>
        <ul>
          <li>
            <strong>Enter the home price</strong> - The total cost of the
            property.
          </li>
          <li>
            <strong>Add your down payment</strong> - Use amount ($) or
            percentage (%).
          </li>
          <li>
            <strong>Input the interest rate</strong> - Your annual mortgage
            rate.
          </li>
          <li>
            <strong>Select the loan term</strong> - Usually 15, 20, or 30
            years.
          </li>
          <li>
            Click <strong>Calculate</strong> to view monthly payment, interest,
            and total cost.
          </li>
        </ul>
      </section>

      <section className={`container ${styles.content}`}>
        <article className={styles.article}>
          <h2>What Is a Mortgage?</h2>
          <p>
            A mortgage is a loan used to purchase a home or real estate
            property. The loan is repaid over a fixed term, usually 15 to 30
            years, with monthly payments that include principal and interest.
            Understanding payment size helps with budgeting and lender
            comparisons.
          </p>

          <h2>Mortgage Payment Formula</h2>
          <p>The monthly payment uses the standard amortization formula:</p>
          <p className={styles.formula}>
            M = P x ( r(1+r)<sup>n</sup> / ((1+r)<sup>n</sup> - 1) )
          </p>
          <ul>
            <li>
              <strong>M</strong> = Monthly mortgage payment
            </li>
            <li>
              <strong>P</strong> = Loan amount (home price - down payment)
            </li>
            <li>
              <strong>r</strong> = Monthly interest rate (annual rate / 12)
            </li>
            <li>
              <strong>n</strong> = Number of payments (years x 12)
            </li>
          </ul>

          <h2>How Down Payment Affects Your Mortgage</h2>
          <p>
            A larger down payment lowers the borrowed amount and reduces monthly
            payments. Many buyers target 20% down to avoid PMI and improve loan
            terms.
          </p>

          <h3>Example</h3>
          <ul>
            <li>Home Price: $300,000</li>
            <li>Down Payment: $60,000 (20%)</li>
            <li>Loan Amount: $240,000</li>
            <li>Interest Rate: 6.5%</li>
            <li>Loan Term: 30 years</li>
          </ul>
          <p>
            With these assumptions, the monthly payment is roughly{" "}
            <strong>$1,517</strong> (excluding taxes and insurance).
          </p>

          <h2>Monthly Mortgage Breakdown: Principal vs Interest</h2>
          <p>
            Every mortgage payment is split into two main parts:{" "}
            <strong>principal</strong> and <strong>interest</strong>.
            Understanding this breakdown helps you see how your loan balance
            decreases over time.
          </p>

          <h3>Principal</h3>
          <p>
            Principal is the amount of money you actually borrowed. When you
            pay principal, your loan balance gets smaller.
          </p>

          <h3>Interest</h3>
          <p>
            Interest is what the lender charges you for borrowing money. During
            the first years of your mortgage, most of your payment goes toward
            interest instead of reducing the loan.
          </p>

          <h3>Simple Example</h3>
          <p>
            For a <strong>$250,000</strong> loan at <strong>6%</strong>, your
            first monthly payment might look like this:
          </p>
          <ul>
            <li>
              <strong>$1,030</strong> goes to interest
            </li>
            <li>
              <strong>$251</strong> goes to principal
            </li>
          </ul>
          <p>But 10 years later, the same payment might look like this:</p>
          <ul>
            <li>
              <strong>$650</strong> interest
            </li>
            <li>
              <strong>$631</strong> principal
            </li>
          </ul>
          <p>
            Over time, more of your money reduces the loan, helping you build
            equity faster. This calculator helps you visualize this shift and
            understand your long-term cost.
          </p>

          <h2>Benefits of Using a Mortgage Calculator</h2>
          <ul>
            <li>Estimate monthly payments before buying a home</li>
            <li>See how down payment changes loan amount and cost</li>
            <li>Compare multiple interest rates and terms quickly</li>
            <li>Plan your budget with realistic payment expectations</li>
            <li>Understand long-term interest paid over the loan</li>
          </ul>

          <h2>Conclusion</h2>
          <p>
            A mortgage calculator helps you evaluate affordability before
            applying for a loan. Use it to compare scenarios and make confident,
            data-driven home-buying decisions.
          </p>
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
