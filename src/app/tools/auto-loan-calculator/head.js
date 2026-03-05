const financialProductSchema = {
  "@context": "https://schema.org",
  "@type": "FinancialProduct",
  name: "Auto Loan Calculator",
  description:
    "A free online Auto Loan Calculator that helps users calculate monthly car loan payments, total interest, and financing costs.",
  url: "https://www.megacalculator.site/tools/auto-loan-calculator",
  applicationCategory: "FinanceApplication",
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
