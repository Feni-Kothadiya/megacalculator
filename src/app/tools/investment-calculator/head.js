const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Investment Calculator",
  description:
    "A free investment calculator to compute future value, total contributions, and compound interest earnings.",
  url: "https://www.megacalculator.site/tools/investment-calculator",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is an investment calculator?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An investment calculator helps estimate your future investment value using your starting amount, return rate, compounding frequency, and contributions.",
      },
    },
    {
      "@type": "Question",
      name: "How does compound interest affect investments?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Compound interest grows your investment faster by earning interest on both your contributions and previously earned interest.",
      },
    },
    {
      "@type": "Question",
      name: "How accurate is this investment calculator?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "This calculator applies standard compounding formulas and contribution calculations to give accurate projections of future investment value.",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
