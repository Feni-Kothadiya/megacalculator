const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Pregnancy Conception Calculator",
  url: "https://www.megacalculator.site/tools/pregnancy-conception-calculator",
  description: "Online calculator to estimate pregnancy conception date and fertile window.",
  inLanguage: "en",
};

const calculatorSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Pregnancy Conception Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "All",
  url: "https://www.megacalculator.site/tools/pregnancy-conception-calculator",
  description:
    "Estimates most probable conception dates and possible intercourse dates leading to pregnancy.",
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
      name: "Pregnancy Conception Calculator",
      item: "https://www.megacalculator.site/tools/pregnancy-conception-calculator",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How is conception date calculated from due date?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Conception date is typically estimated by subtracting 266 days from the due date, since pregnancy lasts about 38 weeks from conception.",
      },
    },
    {
      "@type": "Question",
      name: "How long can sperm live inside the body?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sperm can live inside a woman's body for up to 3 to 5 days, which is why the fertile window includes days before ovulation.",
      },
    },
    {
      "@type": "Question",
      name: "Is this conception calculator accurate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The calculator provides an estimate based on standard pregnancy timelines. Individual variations may occur.",
      },
    },
    {
      "@type": "Question",
      name: "Can I use ultrasound date to estimate conception?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, early ultrasound measurements can provide a reliable estimate of gestational age and conception timing.",
      },
    },
    {
      "@type": "Question",
      name: "What is the fertile window?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The fertile window includes the five days before ovulation and the day of ovulation when conception is most likely.",
      },
    },
    {
      "@type": "Question",
      name: "Is this calculator free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, this Pregnancy Conception Calculator is completely free to use on Mega Calculator.",
      },
    },
    {
      "@type": "Question",
      name: "Can cycle length affect conception estimate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, irregular or longer cycles may slightly shift ovulation and conception timing.",
      },
    },
    {
      "@type": "Question",
      name: "Does this replace medical advice?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No, this tool provides estimates only and should not replace professional medical consultation.",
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
