const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Interest Rate Calculator",
  url: "https://www.megacalculator.site/tools/interest-rate-calculator",
  description:
    "Free online Interest Rate Calculator that calculates loan interest rates using loan amount, monthly payments, and loan term. Includes formulas, examples, and FAQs.",
};

const calculatorSchema = {
  "@context": "https://schema.org",
  "@type": "Calculator",
  name: "Interest Rate Calculator",
  description:
    "A calculator that determines the true interest rate of a loan based on loan amount, monthly payment, and repayment term.",
  provider: {
    "@type": "Organization",
    name: "MegaCalculator",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Tools",
      item: "https://www.megacalculator.site/tools",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Interest Rate Calculator",
      item: "https://www.megacalculator.site/tools/interest-rate-calculator",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How does the interest rate calculator work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The calculator uses iterative amortization calculations to determine the exact interest rate needed to match your monthly payment, loan term, and loan amount.",
      },
    },
    {
      "@type": "Question",
      name: "Can I calculate interest rate without knowing the APR?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. If you know the loan amount, monthly payment, and loan term, you can calculate the true interest rate using this calculator.",
      },
    },
    {
      "@type": "Question",
      name: "Is this calculator accurate for auto loans and personal loans?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. This calculator uses the same amortization logic used by banks for auto loans, personal loans, student loans, and mortgages.",
      },
    },
    {
      "@type": "Question",
      name: "Does this calculator support EMI calculations?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, the calculator supports EMI-based calculations used in India and other countries.",
      },
    },
    {
      "@type": "Question",
      name: "Can interest rate be calculated backward from a monthly payment?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. This method is called reverse loan amortization, and it is what the calculator performs to find the correct rate.",
      },
    },
    {
      "@type": "Question",
      name: "Does inflation affect the interest rate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Inflation affects buying power, not your loan's stated interest rate.",
      },
    },
    {
      "@type": "Question",
      name: "Is simple interest the same as amortized interest?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Most real loans use amortized monthly compounding, which this calculator supports.",
      },
    },
    {
      "@type": "Question",
      name: "Is the interest rate shown APR?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The interest rate calculated is effectively the APR for the loan under typical amortization rules.",
      },
    },
  ],
};

export default function Head() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(calculatorSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
