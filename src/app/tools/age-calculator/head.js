const webApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Age Calculator",
  url: "https://www.megacalculator.site/tools/age-calculator",
  applicationCategory: "Calculator",
  operatingSystem: "All",
  description:
    "Free tool to calculate your exact age in years, months, and days using your date of birth or two custom dates.",
  publisher: {
    "@type": "Organization",
    name: "MegaCalculator",
  },
};

export default function Head() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationSchema) }}
    />
  );
}
