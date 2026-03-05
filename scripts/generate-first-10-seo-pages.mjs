import fs from "node:fs";
import path from "node:path";

const tools = [
  {
    slug: "countdown-timer",
    name: "Countdown Timer",
    component: "CountdownTimerCalculator",
    formula: "Remaining Time = Target Date-Time - Current Date-Time",
    inputs: ["Target Date: December 31, 2026", "Target Time: 23:59"],
    exampleResult: "If today is March 5, 2026, remaining time is approximately 301 days plus clock time.",
    keywords:
      "countdown timer, online countdown calculator, days until date, event timer, deadline countdown, time remaining calculator",
  },
  {
    slug: "currency-converter",
    name: "Currency Converter",
    component: "CurrencyConverterCalculator",
    formula: "Converted Amount = (Amount / Source Rate) x Target Rate",
    inputs: ["Amount: 100", "From Currency: USD", "To Currency: INR"],
    exampleResult: "100 USD converts to around 8,250 INR with static demo rates.",
    keywords:
      "currency converter, exchange rate calculator, usd to inr converter, forex conversion tool, money converter online",
  },
  {
    slug: "date-difference",
    name: "Date Difference Calculator",
    component: "DateDifferenceCalculator",
    formula: "Date Gap = End Date - Start Date (reported in years, months, days and total days)",
    inputs: ["Start Date: January 1, 2024", "End Date: March 5, 2026"],
    exampleResult: "Difference is 2 years, 2 months, 4 days (total days also shown).",
    keywords:
      "date difference calculator, days between dates, date duration, calculate date gap, years months days calculator",
  },
  {
    slug: "decimal-binary-converter",
    name: "Decimal Binary Converter",
    component: "DecimalBinaryConverterCalculator",
    formula: "Decimal to Binary: repeated division by 2, Binary to Decimal: sum of powers of 2",
    inputs: ["Decimal Input: 42", "Binary Input: 101010"],
    exampleResult: "42 in binary is 101010, and 101010 in decimal is 42.",
    keywords:
      "decimal binary converter, binary to decimal, decimal to binary calculator, number system converter, base 2 conversion",
  },
  {
    slug: "energy-converter",
    name: "Energy Converter",
    component: "EnergyConverterCalculator",
    formula: "Converted Value = Input x (From Unit Factor / To Unit Factor)",
    inputs: ["Energy Value: 1000", "From Unit: J", "To Unit: kJ"],
    exampleResult: "1000 J equals 1 kJ.",
    keywords:
      "energy converter, joule to kilojoule, kwh converter, calorie to joule converter, physics unit converter",
  },
  {
    slug: "force-converter",
    name: "Force Converter",
    component: "ForceConverterCalculator",
    formula: "Converted Force = Input x (From Factor / To Factor)",
    inputs: ["Force Value: 100", "From Unit: N", "To Unit: lbf"],
    exampleResult: "100 N is approximately 22.48 lbf.",
    keywords:
      "force converter, newton to pound-force, n to lbf calculator, force unit conversion, mechanics converter",
  },
  {
    slug: "fuel-converter",
    name: "Fuel Converter",
    component: "FuelConverterCalculator",
    formula: "Converted Volume = Input x (From Volume Factor / To Volume Factor)",
    inputs: ["Fuel Volume: 25", "From Unit: L", "To Unit: US gal"],
    exampleResult: "25 liters is approximately 6.60 US gallons.",
    keywords:
      "fuel converter, liters to gallons, fuel volume converter, us gallon converter, uk gallon converter",
  },
  {
    slug: "leap-year-checker",
    name: "Leap Year Checker",
    component: "LeapYearCheckerCalculator",
    formula: "Leap Year if (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)",
    inputs: ["Year: 2028"],
    exampleResult: "2028 is a leap year.",
    keywords:
      "leap year checker, leap year calculator, calendar year checker, february 29 calculator, date utility",
  },
  {
    slug: "length-converter",
    name: "Length Converter",
    component: "LengthConverterCalculator",
    formula: "Converted Length = Input x (From Unit Factor / To Unit Factor)",
    inputs: ["Length Value: 150", "From Unit: cm", "To Unit: ft"],
    exampleResult: "150 cm is about 4.9213 ft.",
    keywords:
      "length converter, cm to feet converter, meter to inch converter, distance unit converter, measurement calculator",
  },
  {
    slug: "odd-even-checker",
    name: "Odd Even Checker",
    component: "OddEvenCheckerCalculator",
    formula: "If n % 2 == 0 then Even, else Odd",
    inputs: ["Integer Number: 27"],
    exampleResult: "27 is odd.",
    keywords:
      "odd even checker, number parity checker, even or odd calculator, modulo 2 checker, math logic tool",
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
      question: `What is ${name} used for?`,
      answer:
        `${name} is used for fast and accurate calculations with clear formula logic, making it useful for planning, study, and day-to-day decisions.`,
    },
    {
      question: `How accurate is this ${name}?`,
      answer:
        `The calculator uses standard formulas and deterministic logic. Accuracy depends on valid inputs, consistent units, and the assumptions visible on the page.`,
    },
    {
      question: `Can I use this ${name} on mobile devices?`,
      answer:
        `Yes. The page is responsive and calculation behavior is the same across phone, tablet, and desktop layouts.`,
    },
    {
      question: `Does this tool include formulas and examples?`,
      answer:
        `Yes. You get a formula section, worked example, practical use cases, and FAQs so the output is understandable, not just numeric.`,
    },
    {
      question: `Is this ${name} free?`,
      answer: `Yes. You can use the calculator and all explanatory content without registration.`,
    },
    {
      question: `Why is my result different from another website?`,
      answer:
        `Different tools can use different rounding methods, default assumptions, conversion factors, or interpretation rules.`,
    },
    {
      question: `Can beginners use this calculator easily?`,
      answer:
        `Yes. Inputs are clearly labeled and the page explains exactly how the output is derived step by step.`,
    },
    {
      question: `Can I trust this tool for important decisions?`,
      answer:
        `Use it as a high-quality planning aid. For legal, medical, or regulated financial decisions, confirm with a qualified professional.`,
    },
    {
      question: `Does this page support AI answer engines?`,
      answer:
        `Yes. The page includes structured headings, schema markup, and explicit formulas that help systems like Google SGE and ChatGPT interpret the content.`,
    },
    {
      question: `What is the best way to improve result quality?`,
      answer:
        `Enter precise inputs, keep units consistent, avoid early rounding, and compare multiple scenarios before final decisions.`,
    },
  ];
}

function createPage(tool) {
  const canonical = `https://www.megacalculator.site/tools/${tool.slug}`;
  const related = JSON.stringify(relatedTools(tool.slug), null, 2);
  const faq = JSON.stringify(faqItems(tool.name), null, 2);
  const inputItems = tool.inputs.map((item) => `<li>${item}</li>`).join("\n            ");

  return `import Link from "next/link";
import ${tool.component} from "@/components/${tool.component}";
import styles from "./page.module.css";

export const metadata = {
  title: "${tool.name} - Free Online Tool with Formula, Examples, and FAQs",
  description:
    "Use this free ${tool.name} to get accurate results with transparent formulas, worked examples, use cases, benefits, tips, limitations, and FAQ guidance.",
  alternates: {
    canonical: "${canonical}",
  },
  openGraph: {
    title: "${tool.name} | MegaCalculator",
    description:
      "Calculate instantly using ${tool.name} with formula explanations, examples, and AI-friendly structured content.",
    url: "${canonical}",
    siteName: "MegaCalculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "${tool.name} | MegaCalculator",
    description:
      "Free ${tool.name} with long-form educational content, formula, and FAQs.",
  },
};

const relatedTools = ${related};
const faqItems = ${faq};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "${tool.name}",
  description: "Free online ${tool.name} with formula, examples, and FAQ guidance.",
  url: "${canonical}",
  inLanguage: "en",
};

const calculatorSchema = {
  "@context": "https://schema.org",
  "@type": "Calculator",
  name: "${tool.name}",
  description: "Use ${tool.name} for fast and accurate results with transparent logic.",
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
        <h1>${tool.name} - Formula, Examples, and Advanced Guide</h1>
        <p>
          This <strong>${tool.name}</strong> is designed for users who want speed and clarity at the same time.
          The calculator provides instant output, but it also explains the formula, assumptions, and interpretation.
          That makes the tool useful for both quick answers and deeper analysis.
        </p>
        <p>
          People often search for terms like "${tool.name.toLowerCase()}", "free ${tool.slug}", and "online ${tool.name.toLowerCase()} tool" because
          they need trustworthy results without manual errors. This page addresses that intent with strong semantic
          structure, clear headings, and high-quality explanatory content.
        </p>
        <h2>How to Use the ${tool.name}</h2>
        <ul>
          <li>Enter all required inputs in the calculator panel.</li>
          <li>Check units and values before running the calculation.</li>
          <li>Click <strong>Calculate</strong> and read the result rows.</li>
          <li>Use the formula and examples below to validate and explain the output.</li>
        </ul>
      </section>

      <section className={\`container \${styles.content}\`}>
        <article className={styles.article}>
          <h2>What Is This Calculator?</h2>
          <p>
            The ${tool.name} is an online utility for fast and consistent computation in real-world scenarios.
            It reduces manual effort, minimizes arithmetic mistakes, and helps you run multiple scenarios quickly.
            Instead of relying on rough mental math, you can use structured logic and clearly labeled outputs.
          </p>
          <p>
            Modern users expect calculator pages to be more than a small input form. They want context, explanation,
            and practical guidance. That is why this page includes long-form educational sections, formula transparency,
            worked examples, and FAQ intent coverage.
          </p>

          <h2>How It Works</h2>
          <p>
            The ${tool.name.toLowerCase()} follows a repeatable workflow: capture input values, validate entries,
            normalize units where needed, apply the formula, then render an interpretable result. This process makes
            calculations deterministic, which is essential for comparisons and reporting.
          </p>
          <p>
            If your result appears unexpected, that usually means one of three things: units are mixed, assumptions
            differ, or rounding behavior changed. This page helps you diagnose those issues by explicitly showing
            formulas and interpretation guidance.
          </p>

          <h3>Input Quality Rules</h3>
          <ul>
            <li>Use exact numeric values instead of rounded estimates whenever possible.</li>
            <li>Keep all units consistent within the same calculation.</li>
            <li>Avoid rounding intermediate steps too early.</li>
            <li>Compare at least two scenarios before decisions with cost or risk impact.</li>
          </ul>

          <h2>Formula</h2>
          <p className={styles.formula}>${tool.formula}</p>
          <p>
            Formula visibility is important for trust. You can reproduce the same logic in a spreadsheet or notebook
            and verify that results match the calculator output, which improves confidence and auditability.
          </p>

          <h2>Step-by-Step Example Using the Inputs You Provided</h2>
          <h3>Input Values</h3>
          <ul>
            ${inputItems}
          </ul>
          <h3>Calculation Steps</h3>
          <ol>
            <li>Start with the exact input values listed above.</li>
            <li>Apply unit normalization if the formula requires a base unit.</li>
            <li>Execute the formula without early rounding of intermediate values.</li>
            <li>Round the final output to a practical precision level for reporting.</li>
          </ol>
          <h3>Output</h3>
          <p>${tool.exampleResult}</p>

          <h2>Use Cases</h2>
          <p>
            Users rely on ${tool.name} for planning, analysis, and communication. It is useful for quick checks
            before meetings, educational explanations during study, and repeated calculations in operational workflows.
            Because the logic is explicit, the same input set can be reused reliably across teams.
          </p>
          <ul>
            <li>Scenario planning and option comparison.</li>
            <li>Validation of manual calculations and spreadsheets.</li>
            <li>Support for classroom teaching and exam preparation.</li>
            <li>Operational checks before final execution.</li>
            <li>Client communication with formula-backed numeric reasoning.</li>
          </ul>

          <h2>Benefits</h2>
          <ul>
            <li>Instant results with consistent formula behavior.</li>
            <li>Transparent calculation logic and interpretation support.</li>
            <li>Reduced manual errors and faster decision cycles.</li>
            <li>Mobile-friendly access from any modern device.</li>
            <li>Strong content structure for SEO and AI answer visibility.</li>
          </ul>

          <h2>Tips for Better Accuracy</h2>
          <ul>
            <li>Double-check decimal points and unit labels before calculating.</li>
            <li>Document assumptions for each scenario you run.</li>
            <li>Keep raw precision through intermediate steps.</li>
            <li>Compare conservative and aggressive assumptions.</li>
            <li>Use expert review for high-stakes outcomes.</li>
          </ul>

          <h2>Limitations</h2>
          <ul>
            <li>Output quality is only as good as input quality.</li>
            <li>Some real-world variables may not be fully modeled.</li>
            <li>Different websites may use different conversion constants or rounding modes.</li>
            <li>This page is educational and planning-focused, not regulated professional advice.</li>
          </ul>

          <h2>Common Mistakes and Corrections</h2>
          <h3>Unit mismatch</h3>
          <p>
            Mixing units is the most common source of errors. Always confirm that each input belongs to the same
            measurement system or that the calculator is configured to convert correctly.
          </p>
          <h3>Assumption mismatch</h3>
          <p>
            Two users can get different results from the same formula if they use different assumptions. Explicitly
            record rates, time periods, and constants so calculations stay comparable.
          </p>

          <h2>Advanced Interpretation Notes</h2>
          <p>
            A single number is useful, but range-based interpretation is often better. Try optimistic, baseline,
            and conservative scenarios to understand uncertainty. This approach improves planning quality and reduces
            overconfidence in one-point estimates.
          </p>
          <p>
            For teams, version your assumptions and keep input snapshots. That allows later audits and helps explain
            why a decision looked reasonable at the time it was made.
          </p>

          <h2>Related Ranking Keywords</h2>
          <p>${tool.keywords}</p>

          <section>
            <h2>AI-Optimized Content Block</h2>
            <p>
              This page is structured for modern answer engines. It includes semantic heading hierarchy, explicit
              formula definitions, step-by-step examples, and JSON-LD entities (<strong>WebPage</strong>,
              <strong>Calculator</strong>, <strong>BreadcrumbList</strong>, and <strong>FAQPage</strong>).
              That structure improves machine understanding for Google SGE-style summaries and ChatGPT-style retrieval.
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

function createWrapper(tool) {
  return `"use client";

import ToolCalculatorPanel from "./ToolCalculatorPanel";

export default function ${tool.component}() {
  return <ToolCalculatorPanel type="${tool.slug}" title="${tool.name}" />;
}
`;
}

for (const tool of tools) {
  const pagePath = path.join(process.cwd(), "src", "app", "tools", tool.slug, "page.js");
  const compPath = path.join(process.cwd(), "src", "components", `${tool.component}.jsx`);
  fs.writeFileSync(pagePath, createPage(tool), "utf8");
  fs.writeFileSync(compPath, createWrapper(tool), "utf8");
}

console.log(`Generated ${tools.length} SEO pages and dedicated components.`);
