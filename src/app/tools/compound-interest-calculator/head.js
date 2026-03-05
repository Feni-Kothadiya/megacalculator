const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Compound Interest Calculator",
  description:
    "A free online compound interest calculator to estimate future value, growth, contributions, and total interest earned over time.",
  url: "https://www.megacalculator.site/tools/compound-interest-calculator",
};

export default function Head() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
    />
  );
}
