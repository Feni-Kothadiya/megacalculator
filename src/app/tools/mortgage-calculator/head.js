const webApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Mortgage Calculator",
  url: "https://www.megacalculator.site/tools/mortgage-calculator",
  applicationCategory: "Calculator",
  operatingSystem: "All",
  description:
    "Free Mortgage Calculator to estimate monthly payment, total interest, and total repayment for home loans.",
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
