const financialProductSchema = {
  "@context": "https://schema.org",
  "@type": "FinancialProduct",
  name: "Interest Calculator",
  description:
    "A free online interest calculator to compute simple interest, compound interest, investment growth, total interest earned, and inflation-adjusted value.",
  applicationCategory: "FinanceApplication",
  url: "https://www.megacalculator.site/tools/interest-calculator",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function Head() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(financialProductSchema) }}
    />
  );
}
