import Link from "next/link";
import ScientificCalculator from "@/components/ScientificCalculator";
import styles from "./page.module.css";

const calculatorCategories = [
  {
    title: "Finance & Money",
    tools: [
      "/tools/loan-calculator",
      "/tools/mortgage-calculator",
      "/tools/auto-loan-calculator",
      "/tools/amortization-calculator",
      "/tools/interest-calculator",
      "/tools/compound-interest-calculator",
      "/tools/investment-calculator",
      "/tools/retirement-calculator",
      "/tools/interest-rate-calculator",
      "/tools/inflation-calculator",
      "/tools/salary-calculator",
      "/tools/income-tax-calculator",
      "/tools/finance-calculator",
      "/tools/percentage-calculator",
      "/tools/percentage-change",
      "/tools/sales-tax-calculator",
      "/tools/tip-calculator",
      "/tools/currency-converter",
    ],
  },
  {
    title: "Health & Fitness",
    tools: [
      "/tools/bmi-calculator",
      "/tools/calorie-calculator",
      "/tools/body-fat-calculator",
      "/tools/bmr-calculator",
      "/tools/ideal-weight-calculator",
      "/tools/pace-calculator",
    ],
  },
  {
    title: "Pregnancy Calculators",
    tools: [
      "/tools/pregnancy-calculator",
      "/tools/pregnancy-conception-calculator",
      "/tools/due-date-calculator",
    ],
  },
  {
    title: "Date & Time",
    tools: [
      "/tools/age-calculator",
      "/tools/date-difference",
      "/tools/countdown-timer",
      "/tools/timezone-converter",
      "/tools/leap-year-checker",
    ],
  },
  {
    title: "Unit Converters & Measurement",
    tools: [
      "/tools/temperature-converter",
      "/tools/speed-calculator",
      "/tools/area-calculator",
      "/tools/volume-calculator",
      "/tools/length-converter",
      "/tools/volume-converter",
      "/tools/energy-converter",
      "/tools/force-converter",
      "/tools/fuel-converter",
      "/tools/power-converter",
      "/tools/pressure-converter",
    ],
  },
  {
    title: "Math & Logic",
    tools: [
      "/tools/simple-calculator",
      "/tools/odd-even-checker",
      "/tools/decimal-binary-converter",
    ],
  },
  {
    title: "Productivity Tools",
    tools: ["/tools/word-counter", "/tools/password-generator"],
  },
];

const WORD_OVERRIDES = {
  bmi: "BMI",
  bmr: "BMR",
};

function getToolName(path) {
  const slug = path.split("/").pop() || "";
  return slug
    .split("-")
    .map(
      (part) =>
        WORD_OVERRIDES[part] || part.charAt(0).toUpperCase() + part.slice(1)
    )
    .join(" ");
}

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={`container ${styles.calculatorSection}`}>
        <h1>Scientific Calculator</h1>
        <div className={styles.sectionHeading}>
        </div>
        <ScientificCalculator />
      </section>

      <section id="all-calculators" className={`container ${styles.catalog}`}>
        <div className={styles.catalogHeading}>
          <h2>All Calculators</h2>
          <p>Browse calculators grouped by category.</p>
        </div>

        <div className={styles.categoryMasonry}>
          {calculatorCategories.map((category) => (
            <article key={category.title} className={styles.categoryCard}>
              <h3>{category.title}</h3>
              <ul
                className={
                  category.tools.length > 8 ? styles.twoColumnList : styles.oneColumnList
                }
              >
                {category.tools.map((tool) => (
                  <li key={tool}>
                    <Link href={tool} className={styles.toolLink}>
                      {getToolName(tool)}
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
