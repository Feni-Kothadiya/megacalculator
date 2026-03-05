const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Pregnancy Calculator",
  url: "https://www.megacalculator.site/tools/pregnancy-calculator",
  description:
    "Free online pregnancy calculator to estimate due date, gestational age, trimester, and weekly milestones.",
  inLanguage: "en",
};

const calculatorSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Pregnancy Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "All",
  url: "https://www.megacalculator.site/tools/pregnancy-calculator",
  description:
    "Online pregnancy due date calculator that estimates gestational age, trimester, and important pregnancy milestones.",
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
      name: "Pregnancy Calculator",
      item: "https://www.megacalculator.site/tools/pregnancy-calculator",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How is a pregnancy due date calculated?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A pregnancy due date is typically calculated as 40 weeks (280 days) from the first day of your last menstrual period.",
      },
    },
    {
      "@type": "Question",
      name: "How accurate is a pregnancy calculator?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pregnancy calculators provide an estimate. Only about 5% of babies are born on the exact due date.",
      },
    },
    {
      "@type": "Question",
      name: "What trimester am I in?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pregnancy is divided into three trimesters: weeks 1-13 (first), 14-27 (second), and 28-40 (third).",
      },
    },
    {
      "@type": "Question",
      name: "Can ultrasound change my due date?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, early ultrasounds may adjust your estimated due date based on fetal measurements.",
      },
    },
    {
      "@type": "Question",
      name: "How many weeks is a full-term pregnancy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A full-term pregnancy typically lasts between 39 and 40 weeks.",
      },
    },
    {
      "@type": "Question",
      name: "What is gestational age?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Gestational age refers to how far along the pregnancy is, measured in weeks from the last menstrual period.",
      },
    },
    {
      "@type": "Question",
      name: "When does the second trimester start?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The second trimester begins at week 14 of pregnancy.",
      },
    },
    {
      "@type": "Question",
      name: "Is this pregnancy calculator free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, the Pregnancy Calculator on Mega Calculator is completely free to use.",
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
