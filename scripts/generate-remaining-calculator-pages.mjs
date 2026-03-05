import fs from "node:fs";
import path from "node:path";

const tools = [
  {
    slug: "amortization-calculator",
    name: "Amortization Calculator",
    component: "AmortizationCalculator",
    formula: "M = P x [r(1 + r)^n] / [(1 + r)^n - 1]",
    exampleInputs: ["Loan amount: $250,000", "Annual interest: 6.5%", "Term: 30 years"],
    exampleResult: "Monthly payment: about $1,580.17",
    keywords:
      "amortization calculator, monthly payment calculator, loan payoff, principal and interest, mortgage planning",
  },
  {
    slug: "area-calculator",
    name: "Area Calculator",
    component: "AreaCalculator",
    formula: "Rectangle: A = l x w, Circle: A = pi r^2, Triangle: A = (b x h)/2",
    exampleInputs: ["Shape: Circle", "Radius: 7 m"],
    exampleResult: "Area: about 153.94 square meters",
    keywords: "area calculator, geometry calculator, circle area, rectangle area, triangle area",
  },
  {
    slug: "bmi-calculator",
    name: "BMI Calculator",
    component: "BmiCalculator",
    formula: "BMI = weight (kg) / [height (m)]^2",
    exampleInputs: ["Weight: 72 kg", "Height: 175 cm"],
    exampleResult: "BMI: 23.51 (normal range)",
    keywords: "bmi calculator, body mass index, healthy bmi, weight status, fitness calculator",
  },
  {
    slug: "bmr-calculator",
    name: "BMR Calculator",
    component: "BmrCalculator",
    formula:
      "Male: 10W + 6.25H - 5A + 5, Female: 10W + 6.25H - 5A - 161 (Mifflin-St Jeor)",
    exampleInputs: ["Sex: Male", "Age: 30", "Weight: 80 kg", "Height: 178 cm"],
    exampleResult: "BMR: about 1,767.5 calories/day",
    keywords:
      "bmr calculator, basal metabolic rate, resting calories, mifflin st jeor, calorie planning",
  },
  {
    slug: "body-fat-calculator",
    name: "Body Fat Calculator",
    component: "BodyFatCalculator",
    formula: "US Navy method (waist, neck, height, and hip for women)",
    exampleInputs: ["Sex: Female", "Height: 165 cm", "Neck: 34 cm", "Waist: 78 cm", "Hip: 96 cm"],
    exampleResult: "Body fat: approximately 29-31%",
    keywords: "body fat calculator, body fat percentage, navy formula, fat tracking, health metrics",
  },
  {
    slug: "calorie-calculator",
    name: "Calorie Calculator",
    component: "CalorieCalculator",
    formula: "Daily Calories = BMR x Activity Factor",
    exampleInputs: ["Sex: Female", "Age: 28", "Weight: 65 kg", "Height: 168 cm", "Activity: Moderate"],
    exampleResult: "Maintenance calories: around 2,150 kcal/day",
    keywords:
      "calorie calculator, maintenance calories, tdee calculator, weight loss calories, nutrition planning",
  },
  {
    slug: "due-date-calculator",
    name: "Due Date Calculator",
    component: "DueDateCalculator",
    formula: "Estimated Due Date = LMP + 280 days + (cycle length - 28)",
    exampleInputs: ["LMP: January 10, 2026", "Cycle length: 30 days"],
    exampleResult: "Estimated due date: October 20, 2026",
    keywords:
      "due date calculator, pregnancy due date, lmp calculator, estimated delivery date, pregnancy planner",
  },
  {
    slug: "finance-calculator",
    name: "Finance Calculator",
    component: "FinanceCalculator",
    formula:
      "FV = P(1 + r/m)^(mt) + PMT x [((1 + r/m)^(mt) - 1)/(r/m)]",
    exampleInputs: ["Initial amount: $20,000", "Monthly contribution: $400", "Annual return: 8%", "Years: 15"],
    exampleResult: "Future value: roughly $180,000 to $190,000",
    keywords:
      "finance calculator, future value calculator, investment growth, compound return, savings projection",
  },
  {
    slug: "ideal-weight-calculator",
    name: "Ideal Weight Calculator",
    component: "IdealWeightCalculator",
    formula:
      "Devine: Male = 50 + 2.3 x inches over 5ft, Female = 45.5 + 2.3 x inches over 5ft",
    exampleInputs: ["Sex: Male", "Height: 180 cm"],
    exampleResult: "Reference ideal weight: about 75 kg",
    keywords:
      "ideal weight calculator, healthy weight estimate, devine formula, target weight, body weight planning",
  },
  {
    slug: "income-tax-calculator",
    name: "Income Tax Calculator",
    component: "IncomeTaxCalculator",
    formula: "Progressive bracket calculation with taxable income and deductions",
    exampleInputs: ["Income: $95,000", "Filing status: Single", "Deduction: Standard"],
    exampleResult: "Estimated federal tax and effective tax rate",
    keywords:
      "income tax calculator, tax bracket calculator, federal tax estimate, effective tax rate, taxable income",
  },
  {
    slug: "inflation-calculator",
    name: "Inflation Calculator",
    component: "InflationCalculator",
    formula: "Future Cost = Present Cost x (1 + inflation rate)^years",
    exampleInputs: ["Current cost: $100", "Inflation: 3.5%", "Years: 10"],
    exampleResult: "Future cost: about $141 after 10 years",
    keywords:
      "inflation calculator, purchasing power, future price calculator, inflation impact, money value over time",
  },
  {
    slug: "pace-calculator",
    name: "Pace Calculator",
    component: "PaceCalculator",
    formula: "Pace = Time / Distance and Speed = Distance / Time",
    exampleInputs: ["Distance: 10 km", "Time: 52 minutes 30 seconds"],
    exampleResult: "Pace: 5:15 per km and speed: 11.43 km/h",
    keywords: "pace calculator, running pace, speed to pace, race pace planner, training calculator",
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    component: "PercentageCalculator",
    formula: "Percent of value and percent change formulas",
    exampleInputs: ["Base value: 850", "Percentage: 18%"],
    exampleResult: "18% of 850 = 153",
    keywords:
      "percentage calculator, percent of number, percent change, discount calculator, markup percentage",
  },
  {
    slug: "salary-calculator",
    name: "Salary Calculator",
    component: "SalaryCalculator",
    formula: "Annual Salary = Hourly Rate x Hours per Week x Weeks per Year",
    exampleInputs: ["Hourly rate: $28", "Hours/week: 40", "Weeks/year: 52"],
    exampleResult: "Annual salary: $58,240 and monthly: about $4,853",
    keywords:
      "salary calculator, hourly to salary, annual income calculator, monthly pay estimate, paycheck planning",
  },
  {
    slug: "sales-tax-calculator",
    name: "Sales Tax Calculator",
    component: "SalesTaxCalculator",
    formula: "Tax = Price x Rate and Total = Price + Tax",
    exampleInputs: ["Price: $89.99", "Tax rate: 8.25%"],
    exampleResult: "Tax: $7.42 and total: $97.41",
    keywords:
      "sales tax calculator, tax on price, total with tax, retail tax estimate, invoice math",
  },
  {
    slug: "simple-calculator",
    name: "Simple Calculator",
    component: "SimpleCalculator",
    formula: "Addition, subtraction, multiplication, division, and percentage operations",
    exampleInputs: ["Value A: 125", "Operation: Multiply", "Value B: 14"],
    exampleResult: "Result: 1,750",
    keywords:
      "simple calculator, basic calculator, arithmetic calculator, quick math, free online calculator",
  },
  {
    slug: "speed-calculator",
    name: "Speed Calculator",
    component: "SpeedCalculator",
    formula: "Speed = Distance / Time",
    exampleInputs: ["Distance: 150 km", "Time: 2.5 hours"],
    exampleResult: "Average speed: 60 km/h",
    keywords:
      "speed calculator, distance time speed, average speed calculator, travel speed, physics calculator",
  },
  {
    slug: "tip-calculator",
    name: "Tip Calculator",
    component: "TipCalculator",
    formula: "Tip = Bill x Tip %, Total = Bill + Tip, Split = Total / People",
    exampleInputs: ["Bill: $124.50", "Tip: 18%", "People: 3"],
    exampleResult: "Tip: $22.41, Total: $146.91, Per person: $48.97",
    keywords:
      "tip calculator, gratuity calculator, split bill calculator, restaurant tip, total bill with tip",
  },
  {
    slug: "volume-calculator",
    name: "Volume Calculator",
    component: "VolumeCalculator",
    formula: "Cube: a^3, Cylinder: pi r^2 h, Sphere: 4/3 pi r^3",
    exampleInputs: ["Shape: Cylinder", "Radius: 4 cm", "Height: 12 cm"],
    exampleResult: "Volume: about 603.19 cubic centimeters",
    keywords:
      "volume calculator, 3d volume, cylinder volume, sphere volume, cubic units",
  },
];

function relatedTools(slug) {
  return tools
    .filter((tool) => tool.slug !== slug)
    .slice(0, 8)
    .map((tool) => ({ name: tool.name, href: `/tools/${tool.slug}` }));
}

function faqItems(name) {
  return [
    {
      question: `How accurate is this ${name}?`,
      answer:
        `This ${name} uses standard formulas and input validation. Accuracy depends on correct values, consistent units, and realistic assumptions.`,
    },
    {
      question: `Can I use this ${name} on mobile?`,
      answer:
        `Yes. The calculator and long-form guide work on phones, tablets, and desktops with the same calculation logic.`,
    },
    {
      question: `Does this ${name} include formulas?`,
      answer:
        `Yes. The page includes the core formula, variable definitions, and a worked example for easy verification.`,
    },
    {
      question: `Is this ${name} free?`,
      answer:
        `Yes. You can run unlimited calculations without sign-up.`,
    },
    {
      question: `Why does my output differ from another calculator?`,
      answer:
        `Different calculators may use different rounding rules, assumptions, or formula variants. Compare those settings first.`,
    },
    {
      question: `Can beginners use this tool?`,
      answer:
        `Yes. The page explains each step clearly, so beginners can understand both input setup and result interpretation.`,
    },
    {
      question: `Can this calculator replace professional advice?`,
      answer:
        `No. It is a planning and educational tool. Confirm high-stakes decisions with a qualified expert.`,
    },
    {
      question: `How can I improve result quality?`,
      answer:
        `Use precise inputs, avoid unit mismatch, and test multiple scenarios before finalizing your decision.`,
    },
    {
      question: `Is this tool good for SEO and AI search visibility?`,
      answer:
        `Yes. The page includes structured headings, FAQ intent coverage, and JSON-LD for search and answer engines.`,
    },
    {
      question: `Who should use this calculator?`,
      answer:
        `Students, professionals, planners, and everyday users who need fast and reliable calculations.`,
    },
  ];
}

function pageText(tool) {
  const canonical = `https://www.megacalculator.site/tools/${tool.slug}`;
  const related = JSON.stringify(relatedTools(tool.slug), null, 2);
  const faqs = JSON.stringify(faqItems(tool.name), null, 2);
  const inputList = tool.exampleInputs.map((item) => `<li>${item}</li>`).join("\\n            ");

  return `import Link from "next/link";
import ${tool.component} from "@/components/${tool.component}";
import styles from "./page.module.css";

export const metadata = {
  title: "${tool.name} - Free Online Tool with Formula, Examples & FAQs",
  description:
    "Use this free ${tool.name} to get instant results with formula details, worked examples, use cases, tips, limitations, and FAQ answers.",
  alternates: {
    canonical: "${canonical}",
  },
  openGraph: {
    title: "${tool.name} | MegaCalculator",
    description:
      "Accurate ${tool.name} with formula, examples, FAQs, and high-quality educational content.",
    url: "${canonical}",
    siteName: "MegaCalculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "${tool.name} | MegaCalculator",
    description:
      "Calculate fast with the ${tool.name}. Includes formulas, examples, and FAQ guidance.",
  },
};

const relatedTools = ${related};
const faqItems = ${faqs};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "${tool.name}",
  description: "Free online ${tool.name} with formulas, examples, and FAQ guidance.",
  url: "${canonical}",
  inLanguage: "en",
};

const calculatorSchema = {
  "@context": "https://schema.org",
  "@type": "Calculator",
  name: "${tool.name}",
  description: "Use ${tool.name} to calculate values quickly with transparent formula logic.",
  url: "${canonical}",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "All",
  publisher: {
    "@type": "Organization",
    name: "MegaCalculator",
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
      item: "https://www.megacalculator.site/tools",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "${tool.name}",
      item: "${canonical}",
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function ${tool.component}Page() {
  return (
    <div className={styles.page}>
      <section className={\`container \${styles.topGrid}\`}>
        <${tool.component} />
        <aside className={styles.relatedTop}>
          <h2>Related Calculators</h2>
          <p>Explore more tools:</p>
          <ul>
            {relatedTools.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className={\`container \${styles.introBlock}\`}>
        <h1>${tool.name} - Formula, Examples, and Practical Guide</h1>
        <p>
          This <strong>${tool.name}</strong> gives instant, repeatable results using standard methods and
          clear validation. Instead of a black-box output, this page explains the formula, logic, and
          interpretation so users can make better decisions. The content is written for high-intent search
          queries and conversational AI systems, with strong semantic heading structure and clear answer blocks.
        </p>
        <p>
          Users often need more than one number. They need context, reliability, and confidence in how results
          were calculated. That is why this page includes long-form educational content, practical examples,
          use cases, tips, and limitations in addition to the working calculator.
        </p>
        <h2>How to Use the ${tool.name}</h2>
        <ul>
          <li>Enter all required values in the calculator form.</li>
          <li>Keep units consistent for accurate outputs.</li>
          <li>Click <strong>Calculate</strong> to view the result immediately.</li>
          <li>Use the worked example and FAQ section to validate understanding.</li>
        </ul>
      </section>

      <section className={\`container \${styles.content}\`}>
        <article className={styles.article}>
          <h2>What Is This Calculator?</h2>
          <p>
            The ${tool.name} is an online utility designed to reduce manual errors and speed up repeated
            calculations. It is useful when users need quick estimates for planning, comparison, and decision
            support. Because the tool uses explicit formula logic, results remain consistent when inputs stay
            the same.
          </p>
          <p>
            High-quality calculator pages should include both computation and explanation. This page does both.
            It helps users calculate values quickly while also learning the reasoning behind the result. That
            combination improves trust and supports better ranking for informational and transactional keyword sets.
          </p>

          <h2>How It Works</h2>
          <p>
            The ${tool.name.toLowerCase()} follows four steps: collect inputs, validate data, apply the formula,
            and display readable output rows. Validation catches missing or unrealistic values before the final
            calculation runs. Formula execution then uses normalized numeric values and rounding logic to present
            a practical answer.
          </p>
          <p>
            This structure helps users compare scenarios quickly. You can run multiple input sets and observe
            how the result changes, which is especially valuable for planning and forecasting workflows.
          </p>

          <h3>Input Quality Checklist</h3>
          <ul>
            <li>Use exact values wherever possible.</li>
            <li>Maintain consistent units across fields.</li>
            <li>Avoid early rounding before final interpretation.</li>
            <li>Compare multiple scenarios before making decisions.</li>
          </ul>

          <h2>Formula</h2>
          <p className={styles.formula}>${tool.formula}</p>
          <p>
            Formula transparency is important because it lets you verify every step manually. You can use the
            same formula in a spreadsheet, paper worksheet, or classroom setting and match the calculator output.
          </p>

          <h2>Step-by-Step Example Using Inputs</h2>
          <h3>Inputs</h3>
          <ul>
            ${inputList}
          </ul>
          <h3>Calculation Flow</h3>
          <ol>
            <li>Normalize the inputs and convert units where needed.</li>
            <li>Apply the formula exactly as shown in the formula section.</li>
            <li>Round the output to practical precision for interpretation.</li>
            <li>Cross-check whether the final value is realistic for your scenario.</li>
          </ol>
          <h3>Example Result</h3>
          <p>${tool.exampleResult}</p>

          <h2>Use Cases</h2>
          <p>
            The ${tool.name} is commonly used for personal planning, education, and professional pre-analysis.
            It supports fast feasibility checks before deeper analysis or expert review. Many users rely on it
            to compare options, test assumptions, and communicate decisions with a clear numeric basis.
          </p>
          <ul>
            <li>Initial planning and rough-order estimation.</li>
            <li>Scenario comparison across multiple input sets.</li>
            <li>Documentation support for reports and proposals.</li>
            <li>Learning and classroom demonstrations.</li>
            <li>Validation of spreadsheet or manual calculations.</li>
          </ul>

          <h2>Benefits</h2>
          <ul>
            <li>Fast output without manual arithmetic overhead.</li>
            <li>Transparent formula and calculation logic.</li>
            <li>Mobile-friendly and accessible from any device.</li>
            <li>Works for beginners and advanced users.</li>
            <li>Supports SEO discoverability and AI retrieval with structured data.</li>
          </ul>

          <h2>Tips</h2>
          <ul>
            <li>Always confirm unit consistency before calculating.</li>
            <li>Store input assumptions for repeat calculations later.</li>
            <li>Run best-case and worst-case values for risk awareness.</li>
            <li>Use results as a decision aid, not an absolute guarantee.</li>
            <li>Validate high-stakes outcomes with a qualified professional.</li>
          </ul>

          <h2>Limitations</h2>
          <ul>
            <li>The output quality depends completely on input quality.</li>
            <li>Real-world conditions can differ from formula assumptions.</li>
            <li>Different tools may round values differently.</li>
            <li>This tool is educational and planning-focused, not legal or medical advice.</li>
          </ul>

          <h2>Related Ranking Keywords</h2>
          <p>${tool.keywords}</p>

          <section>
            <h2>AI-Optimized Content Block</h2>
            <p>
              This page is intentionally structured for Google SGE-style summaries and ChatGPT-style retrieval.
              It includes explicit formulas, worked examples, FAQ intent coverage, and schema entities
              (<strong>WebPage</strong>, <strong>Calculator</strong>, <strong>BreadcrumbList</strong>, and
              <strong>FAQPage</strong>) to improve interpretation by modern answer engines.
            </p>
          </section>
        </article>
      </section>

      <section className={\`container \${styles.faqSection}\`}>
        <h2>Frequently Asked Questions (FAQ)</h2>
        <div className={styles.faqList}>
          {faqItems.map((item, index) => (
            <details key={item.question} className={styles.faqItem} open={index === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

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
    </div>
  );
}
`;
}

function wrapperText(tool) {
  return `"use client";

import ToolCalculatorPanel from "./ToolCalculatorPanel";

export default function ${tool.component}() {
  return <ToolCalculatorPanel type="${tool.slug}" title="${tool.name}" />;
}
`;
}

for (const tool of tools) {
  const pagePath = path.join(process.cwd(), "src", "app", "tools", tool.slug, "page.js");
  const componentPath = path.join(process.cwd(), "src", "components", `${tool.component}.jsx`);
  fs.writeFileSync(pagePath, pageText(tool), "utf8");
  fs.writeFileSync(componentPath, wrapperText(tool), "utf8");
}

console.log(`Generated ${tools.length} calculator pages and wrapper components.`);
