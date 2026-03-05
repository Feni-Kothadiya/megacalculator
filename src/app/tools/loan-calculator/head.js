const webApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Loan Calculator",
  url: "https://www.megacalculator.site/tools/loan-calculator",
  applicationCategory: "Calculator",
  operatingSystem: "All",
  description:
    "Free Loan Calculator to estimate monthly payment, total interest, and total repayment for fixed-rate loans.",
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
