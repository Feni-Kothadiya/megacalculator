const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Retirement Calculator",
  url: "https://www.megacalculator.site/tools/retirement-calculator",
  description:
    "Free online retirement calculator to estimate future retirement savings using compound interest.",
  inLanguage: "en",
};

const calculatorSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Retirement Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "All",
  url: "https://www.megacalculator.site/tools/retirement-calculator",
  description:
    "Online retirement savings calculator that calculates total retirement savings, total contributions, and interest earned.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.megacalculator.site/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Tools",
      item: "https://www.megacalculator.site/tools/",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Retirement Calculator",
      item: "https://www.megacalculator.site/tools/retirement-calculator",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How does a retirement calculator work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A retirement calculator estimates your future savings using compound interest, your current balance, monthly contributions, and expected annual return.",
      },
    },
    {
      "@type": "Question",
      name: "How accurate is this retirement calculator?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It provides estimates based on fixed assumptions. Actual results may vary due to market performance, inflation, and contribution changes.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use this calculator for 401(k) planning?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, you can use this tool to estimate 401(k), IRA, pension, or other retirement investment growth.",
      },
    },
    {
      "@type": "Question",
      name: "Does this calculator include inflation?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No, this version does not automatically adjust for inflation. You may lower the return rate to simulate inflation-adjusted growth.",
      },
    },
    {
      "@type": "Question",
      name: "What annual return rate should I assume?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Many investors assume 6% to 8% annually based on historical averages, but actual returns depend on your investment strategy.",
      },
    },
    {
      "@type": "Question",
      name: "Why is compound interest important for retirement?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Compound interest allows your earnings to generate additional earnings over time, significantly increasing long-term retirement savings.",
      },
    },
    {
      "@type": "Question",
      name: "Is this retirement calculator free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, the Retirement Calculator on Mega Calculator is completely free to use.",
      },
    },
    {
      "@type": "Question",
      name: "How can I increase my retirement savings?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can increase savings by contributing more monthly, investing consistently, starting early, and choosing diversified investments.",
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