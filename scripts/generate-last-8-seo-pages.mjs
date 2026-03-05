import fs from "node:fs";
import path from "node:path";

const tools = [
  {
    slug: "password-generator",
    name: "Password Generator",
    component: "PasswordGeneratorCalculator",
    formula: "Password entropy increases with length and character set size",
    inputs: ["Length: 12", "Uppercase: Yes", "Numbers: Yes", "Symbols: No"],
    exampleResult: "A 12-character mixed password is generated instantly with stronger entropy than short passwords.",
    keywords:
      "password generator, secure password creator, random password tool, strong password generator, online password maker",
  },
  {
    slug: "percentage-change",
    name: "Percentage Change Calculator",
    component: "PercentageChangeCalculator",
    formula: "Percentage Change = ((New Value - Old Value) / Old Value) x 100",
    inputs: ["Old Value: 850", "New Value: 1020"],
    exampleResult: "Percentage change is 20.00% increase.",
    keywords:
      "percentage change calculator, percent increase, percent decrease, growth rate calculator, change percentage formula",
  },
  {
    slug: "power-converter",
    name: "Power Converter",
    component: "PowerConverterCalculator",
    formula: "Converted Power = Input x (From Unit Factor / To Unit Factor)",
    inputs: ["Power Value: 1500", "From Unit: W", "To Unit: kW"],
    exampleResult: "1500 W equals 1.5 kW.",
    keywords:
      "power converter, watt to kilowatt converter, kw converter, horsepower conversion, power unit calculator",
  },
  {
    slug: "pressure-converter",
    name: "Pressure Converter",
    component: "PressureConverterCalculator",
    formula: "Converted Pressure = Input x (From Unit Factor / To Unit Factor)",
    inputs: ["Pressure Value: 101325", "From Unit: Pa", "To Unit: atm"],
    exampleResult: "101325 Pa equals 1 atm.",
    keywords:
      "pressure converter, pa to atm, psi converter, bar to kpa, pressure unit conversion tool",
  },
  {
    slug: "temperature-converter",
    name: "Temperature Converter",
    component: "TemperatureConverterCalculator",
    formula: "C <-> F <-> K conversion formulas based on linear transforms",
    inputs: ["Temperature Value: 100", "From Unit: C", "To Unit: F"],
    exampleResult: "100 C equals 212 F.",
    keywords:
      "temperature converter, celsius to fahrenheit, fahrenheit to celsius, kelvin converter, temperature calculator",
  },
  {
    slug: "timezone-converter",
    name: "Timezone Converter",
    component: "TimezoneConverterCalculator",
    formula: "Target Time = Source Time - Source Offset + Target Offset",
    inputs: ["Date and Time: March 5, 2026 10:30", "From Zone: UTC", "To Zone: IST"],
    exampleResult: "10:30 UTC converts to 16:00 IST on the same date.",
    keywords:
      "timezone converter, time zone calculator, utc to ist converter, world clock converter, meeting time converter",
  },
  {
    slug: "volume-converter",
    name: "Volume Converter",
    component: "VolumeConverterCalculator",
    formula: "Converted Volume = Input x (From Unit Factor / To Unit Factor)",
    inputs: ["Volume Value: 10", "From Unit: L", "To Unit: US gal"],
    exampleResult: "10 liters is approximately 2.6417 US gallons.",
    keywords:
      "volume converter, liters to gallons, ml to liters converter, cubic meter converter, volume unit calculator",
  },
  {
    slug: "word-counter",
    name: "Word Counter",
    component: "WordCounterCalculator",
    formula: "Word count is tokenized by whitespace boundaries",
    inputs: ["Text: paste sample content into the editor"],
    exampleResult: "The tool reports words, characters, characters without spaces, and line count.",
    keywords:
      "word counter, character counter, line counter, text analysis tool, online writing utility",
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
      question: `What does this ${name} calculate?`,
      answer:
        `This ${name} provides instant calculations based on standard logic and transparent formulas, with clear result interpretation.`,
    },
    {
      question: `Is this ${name} accurate?`,
      answer:
        `Yes, the tool is deterministic and formula-based. Accuracy depends on your input quality, unit consistency, and assumptions.`,
    },
    {
      question: `Can I use this ${name} on a mobile phone?`,
      answer:
        `Yes. The page and calculator are fully responsive and work on desktop, tablet, and mobile devices.`,
    },
    {
      question: `Does this page include formulas and examples?`,
      answer:
        `Yes. You get formula explanations, a step-by-step example, use cases, and FAQ guidance for practical understanding.`,
    },
    {
      question: `Is the ${name} free to use?`,
      answer: `Yes. There is no login requirement and no usage limit for standard calculations.`,
    },
    {
      question: `Why are results sometimes different from other tools?`,
      answer:
        `Differences usually come from rounding modes, conversion constants, default assumptions, or different formula variants.`,
    },
    {
      question: `Can beginners use this tool confidently?`,
      answer:
        `Yes. Inputs are clearly labeled and the guide explains how outputs are derived in plain language.`,
    },
    {
      question: `Does this replace professional advice?`,
      answer:
        `No. Use it for planning and educational purposes. For high-stakes decisions, validate with qualified experts.`,
    },
    {
      question: `Is this content optimized for AI search?`,
      answer:
        `Yes. The page uses structured headings and schema markup to improve machine readability for answer engines.`,
    },
    {
      question: `What is the best way to avoid calculation errors?`,
      answer:
        `Use precise values, check units, avoid early rounding, and compare multiple scenarios before final decisions.`,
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
    "Use this free ${tool.name} to calculate instantly with formula details, practical examples, use cases, benefits, tips, limitations, and FAQ answers.",
  alternates: {
    canonical: "${canonical}",
  },
  openGraph: {
    title: "${tool.name} | MegaCalculator",
    description:
      "Accurate ${tool.name} with long-form educational content, formula transparency, and structured FAQ guidance.",
    url: "${canonical}",
    siteName: "MegaCalculator",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "${tool.name} | MegaCalculator",
    description: "Free ${tool.name} with formula, examples, and AI-friendly structure.",
  },
};

const relatedTools = ${related};
const faqItems = ${faq};

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "${tool.name}",
  description: "Free online ${tool.name} with formula, examples, use cases, and FAQs.",
  url: "${canonical}",
  inLanguage: "en",
};

const calculatorSchema = {
  "@context": "https://schema.org",
  "@type": "Calculator",
  name: "${tool.name}",
  description: "Use ${tool.name} for quick and reliable calculations with transparent logic.",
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
          This <strong>${tool.name}</strong> gives instant and consistent outputs for users who need both speed and
          explanation. The page is designed with an SEO-first and AI-first structure: clean heading hierarchy,
          direct formula presentation, scenario-based interpretation, and structured FAQ coverage.
        </p>
        <p>
          Users typically search for terms like &quot;${tool.name.toLowerCase()} online&quot;, &quot;free ${tool.slug}&quot;,
          and &quot;${tool.name.toLowerCase()} formula&quot;. This page answers those intents with long-form content,
          natural keyword placement, and decision-ready examples.
        </p>
        <h2>How to Use the ${tool.name}</h2>
        <ul>
          <li>Enter your input values in the calculator panel.</li>
          <li>Confirm units and assumptions before calculation.</li>
          <li>Click <strong>Calculate</strong> for instant results.</li>
          <li>Validate your understanding with formulas, examples, and FAQ explanations.</li>
        </ul>
      </section>

      <section className={\`container \${styles.content}\`}>
        <article className={styles.article}>
          <h2>What Is This Calculator?</h2>
          <p>
            The ${tool.name} is a focused web utility built to reduce manual effort and improve result consistency.
            Instead of doing repetitive calculations by hand, users can apply a stable formula engine and get clear,
            labeled outputs that are easy to compare and communicate.
          </p>
          <p>
            High-performing calculator pages need both computation and interpretation. This page includes both:
            instant calculation plus educational guidance that helps users understand why the output looks the way it does.
          </p>

          <h2>How It Works</h2>
          <p>
            The ${tool.name.toLowerCase()} follows a simple but rigorous workflow. It collects input values,
            validates the entries, applies formula logic, and then displays results in readable format.
            This approach makes calculations deterministic and repeatable across devices.
          </p>
          <p>
            If results differ from another source, the most likely causes are different conversion constants,
            different rounding choices, or different assumptions. The transparent structure here helps you identify
            exactly where those differences come from.
          </p>

          <h3>Input Quality Checklist</h3>
          <ul>
            <li>Use precise values with clear units.</li>
            <li>Keep all inputs within realistic ranges.</li>
            <li>Avoid rounding intermediate steps early.</li>
            <li>Compare multiple scenarios before acting on one result.</li>
          </ul>

          <h2>Formula</h2>
          <p className={styles.formula}>${tool.formula}</p>
          <p>
            Formula transparency lets you verify the output independently and use the same logic in spreadsheets,
            notebooks, classroom settings, or documentation workflows.
          </p>

          <h2>Step-by-Step Example Using the Inputs You Provided</h2>
          <h3>Input Values</h3>
          <ul>
            ${inputItems}
          </ul>
          <h3>Calculation Steps</h3>
          <ol>
            <li>Load and validate all required input values.</li>
            <li>Normalize units if conversion is required.</li>
            <li>Apply the formula exactly as shown in the formula section.</li>
            <li>Render the final output with practical rounding for interpretation.</li>
          </ol>
          <h3>Output</h3>
          <p>${tool.exampleResult}</p>

          <h2>Use Cases</h2>
          <p>
            The ${tool.name} can be used in education, planning, professional workflows, and everyday tasks.
            It is ideal when quick estimates are needed before deeper analysis, or when you need a transparent
            calculation reference for communication and reporting.
          </p>
          <ul>
            <li>Quick scenario testing and planning.</li>
            <li>Verification of manual or spreadsheet calculations.</li>
            <li>Support for presentations, reports, and client explanations.</li>
            <li>Learning support for students and exam preparation.</li>
            <li>Standardized calculations in recurring workflows.</li>
          </ul>

          <h2>Benefits</h2>
          <ul>
            <li>Fast and consistent outputs.</li>
            <li>Formula clarity with practical interpretation.</li>
            <li>Mobile-friendly and accessible from anywhere.</li>
            <li>Good for both beginners and experienced users.</li>
            <li>Schema-driven structure for better search and AI visibility.</li>
          </ul>

          <h2>Tips</h2>
          <ul>
            <li>Verify units before running the calculation.</li>
            <li>Store your assumptions if results are used in reports.</li>
            <li>Use multiple scenarios to evaluate uncertainty.</li>
            <li>Delay rounding until final output stage.</li>
            <li>Validate high-stakes outputs with expert review.</li>
          </ul>

          <h2>Limitations</h2>
          <ul>
            <li>Inputs drive outputs, so poor inputs produce poor results.</li>
            <li>Not every real-world variable can be modeled in a simple calculator.</li>
            <li>Other tools may show slight differences due to constants or rounding methods.</li>
            <li>This tool is for planning and learning, not regulated professional advice.</li>
          </ul>

          <h2>Common Errors and Fixes</h2>
          <h3>Unit inconsistency</h3>
          <p>
            Mixing unit systems creates misleading outputs. Confirm source and target units before submitting.
          </p>
          <h3>Assumption drift</h3>
          <p>
            If two scenarios use different hidden assumptions, outputs will diverge. Document assumptions clearly
            for each run so comparisons stay fair.
          </p>

          <h2>Advanced Interpretation</h2>
          <p>
            For better decisions, treat outputs as range indicators rather than single absolute truths. Run
            baseline, conservative, and optimistic cases. This improves planning quality and reduces overconfidence.
          </p>
          <p>
            In collaborative environments, saving the exact input set used for each decision also improves auditability
            and communication quality over time.
          </p>

          <h2>Related Ranking Keywords</h2>
          <p>${tool.keywords}</p>

          <section>
            <h2>AI-Optimized Content Block</h2>
            <p>
              This page is optimized for modern answer engines with semantic headings, explicit formulas,
              structured examples, and JSON-LD entities: <strong>WebPage</strong>, <strong>Calculator</strong>,
              <strong>BreadcrumbList</strong>, and <strong>FAQPage</strong>. That improves discoverability in
              Google SGE-style summaries and conversational AI responses.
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
