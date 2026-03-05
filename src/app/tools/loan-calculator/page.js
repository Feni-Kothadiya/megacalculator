import Link from "next/link";
import LoanCalculator from "@/components/LoanCalculator";
import styles from "./page.module.css";

export const metadata = {
  title: "Loan Calculator - Monthly Payment & Interest Estimator",
  description:
    "Use our free Loan Calculator to estimate monthly EMI, total interest, and total repayment amount based on loan amount, interest rate, and term.",
  alternates: {
    canonical: "https://www.megacalculator.site/tools/loan-calculator",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const relatedTools = [
  { name: "Mortgage Calculator", href: "/tools/mortgage-calculator" },
  { name: "Auto Loan Calculator", href: "/tools/auto-loan-calculator" },
  { name: "Payment Calculator", href: "/tools/payment-calculator" },
  { name: "Amortization Calculator", href: "/tools/amortization-calculator" },
  { name: "Interest Calculator", href: "/tools/interest-calculator" },
  { name: "Compound Interest Calculator", href: "/tools/compound-interest-calculator" },
  { name: "Retirement Calculator", href: "/tools/retirement-calculator" },
  { name: "Percentage Calculator", href: "/tools/percentage-calculator" },
];

const faqItems = [
  {
    question: "How does this loan calculator work?",
    answer:
      "It uses the standard amortization formula to estimate monthly payment, total interest, and total repayment using loan amount, annual rate, and loan term.",
  },
  {
    question: "Does this calculator include fees or insurance?",
    answer:
      "No. It calculates principal and interest only. Additional lender fees, taxes, insurance, or penalties are not included.",
  },
  {
    question: "Can I use this for personal, auto, or education loans?",
    answer:
      "Yes. You can use it for most fixed-rate installment loans by entering the correct amount, rate, and term.",
  },
  {
    question: "Why does a longer loan term increase total cost?",
    answer:
      "Longer terms reduce monthly payments but increase the number of payments, which usually raises total interest paid.",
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

export default function LoanCalculatorPage() {
  return (
    <div className={styles.page}>
      <section className={`container ${styles.topGrid}`}>
        <LoanCalculator />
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
        <h1>Loan Calculator</h1>
        <p>
          Use our free <strong>Loan Calculator</strong> to estimate your monthly loan payment, total
          interest, and total repayment amount. Enter the loan amount, annual interest rate, and loan
          term to get instant and accurate results.
        </p>

        <h2>How to Use the Loan Calculator</h2>
        <ul>
          <li>
            <strong>Enter loan amount</strong> - Total amount you plan to borrow.
          </li>
          <li>
            <strong>Enter annual interest rate</strong> - Rate offered by your lender.
          </li>
          <li>
            <strong>Enter loan term</strong> - Number of years to repay.
          </li>
          <li>
            Click <strong>Calculate</strong> to view monthly payment and total cost.
          </li>
        </ul>
      </section>

      <section className={`container ${styles.content}`}>
        <article className={styles.article}>
          <h2>What Is a Loan Calculator?</h2>
          <p>
            A loan calculator is a financial tool that helps you estimate how much you will pay every
            month on a fixed-rate loan. It also shows the total amount paid over the full term and the
            total interest cost, helping you compare borrowing options before applying.
          </p>

          <h2>Loan Payment Formula</h2>
          <p>Monthly installment is calculated using the standard amortization formula:</p>
          <p className={styles.formula}>
            M = P x ( r(1+r)<sup>n</sup> / ((1+r)<sup>n</sup> - 1) )
          </p>
          <ul>
            <li>
              <strong>M</strong> = Monthly payment
            </li>
            <li>
              <strong>P</strong> = Loan principal (amount borrowed)
            </li>
            <li>
              <strong>r</strong> = Monthly interest rate (annual rate / 12)
            </li>
            <li>
              <strong>n</strong> = Total number of monthly payments
            </li>
          </ul>

          <h2>Example Loan Calculation</h2>
          <ul>
            <li>Loan Amount: $25,000</li>
            <li>Interest Rate: 8.5% per year</li>
            <li>Loan Term: 5 years</li>
          </ul>
          <p>
            Estimated monthly payment: <strong>$512.91</strong>
            <br />
            Total repayment: <strong>$30,774.80</strong>
            <br />
            Total interest: <strong>$5,774.80</strong>
          </p>

          <h2>What Affects Your Loan Payment?</h2>
          <ul>
            <li>
              <strong>Loan amount:</strong> Higher principal increases payment.
            </li>
            <li>
              <strong>Interest rate:</strong> Higher rates increase total borrowing cost.
            </li>
            <li>
              <strong>Loan term:</strong> Longer term lowers monthly EMI but raises total interest.
            </li>
            <li>
              <strong>Prepayments:</strong> Extra payments can reduce interest and shorten term.
            </li>
          </ul>

          <h2>Why Use This Loan Calculator?</h2>
          <ul>
            <li>Estimate EMI before taking a loan</li>
            <li>Compare multiple rate and term scenarios quickly</li>
            <li>Understand full repayment cost before borrowing</li>
            <li>Plan your monthly budget with confidence</li>
          </ul>

          <h2>Conclusion</h2>
          <p>
            This loan calculator gives you a fast and reliable estimate of monthly payment and long-term
            interest cost, helping you make smarter borrowing decisions.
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
