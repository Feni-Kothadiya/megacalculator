import Link from "next/link";
import PregnancyCalculator from "@/components/PregnancyCalculator";
import styles from "./page.module.css";

export const metadata = {
  title: "Pregnancy Calculator | Due Date & Weekly Pregnancy Tracker | Mega Calculator",
  description:
    "Free Pregnancy Calculator by Mega Calculator. Calculate your due date, current pregnancy week, trimester, and important milestones. Track your pregnancy timeline instantly.",
  keywords: [
    "pregnancy calculator",
    "due date calculator",
    "pregnancy week calculator",
    "gestation calculator",
    "conception calculator",
    "ovulation calculator",
    "pregnancy timeline",
    "trimester calculator",
    "baby due date estimator",
  ],
  alternates: {
    canonical: "https://www.megacalculator.site/tools/pregnancy-calculator",
  },
  openGraph: {
    title: "Pregnancy Calculator | Estimate Your Due Date & Pregnancy Week",
    description:
      "Calculate your due date and track pregnancy milestones week by week. Free pregnancy calculator by Mega Calculator.",
    type: "website",
    url: "https://www.megacalculator.site/tools/pregnancy-calculator",
    siteName: "Mega Calculator",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pregnancy Calculator - Due Date & Weekly Tracker",
    description:
      "Estimate your baby's due date, pregnancy week, trimester, and key milestones with our free online calculator.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const relatedTools = [
  { name: "Pregnancy Conception Calculator", href: "/tools/pregnancy-conception-calculator" },
  { name: "Due Date Calculator", href: "/tools/due-date-calculator" },
  { name: "Age Calculator", href: "/tools/age-calculator" },
  { name: "Countdown Timer", href: "/tools/countdown-timer" },
  { name: "BMI Calculator", href: "/tools/bmi-calculator" },
  { name: "Calorie Calculator", href: "/tools/calorie-calculator" },
  { name: "BMR Calculator", href: "/tools/bmr-calculator" },
  { name: "Ideal Weight Calculator", href: "/tools/ideal-weight-calculator" },
];

const faqItems = [
  {
    question: "How accurate is my due date?",
    answer:
      "Only about 5% of babies are born on their exact due date. Most are born within two weeks before or after.",
  },
  {
    question: "Can my cycle length affect due date?",
    answer: "Yes, irregular cycles may impact due date estimates.",
  },
  {
    question: "What if I do not know my LMP?",
    answer: "You can use conception date or ultrasound data instead.",
  },
  {
    question: "Is pregnancy exactly 9 months?",
    answer: "Pregnancy is closer to 9 months and 1 week (40 weeks total).",
  },
  {
    question: "When should I see a doctor?",
    answer: "Schedule your first prenatal visit as soon as pregnancy is confirmed.",
  },
  {
    question: "Does this calculator work for IVF pregnancies?",
    answer: "Yes, IVF transfer dates can be used for accurate estimation.",
  },
  {
    question: "What is full term?",
    answer: "Full term is between 39 and 40 weeks of pregnancy.",
  },
  {
    question: "Is this tool free?",
    answer: "Yes, Mega Calculator provides this Pregnancy Calculator completely free.",
  },
];

export default function PregnancyCalculatorPage() {
  return (
    <div className={styles.page}>
      <section className={`container ${styles.topGrid}`}>
        <PregnancyCalculator />
        <aside className={styles.relatedTop}>
          <h2>Related Calculators</h2>
          <p>Explore more health and date tools:</p>
          <ul>
            {relatedTools.map((tool) => (
              <li key={tool.href}>
                <Link href={tool.href}>{tool.name}</Link>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className={`container ${styles.introBlock}`}>
        <h1>Pregnancy Calculator - Calculate Your Due Date & Track Weekly Milestones</h1>
        <p>
          The Pregnancy Calculator on Mega Calculator is a free online tool that estimates your
          baby&apos;s due date, current pregnancy week, trimester stage, and key developmental
          milestones. It helps expectant parents track gestational age and understand pregnancy
          progress week by week.
        </p>
      </section>

      <section className={`container ${styles.content}`}>
        <article className={styles.article}>
          <h2>How the Pregnancy Calculator Works</h2>
          <p>
            This due date calculator estimates pregnancy length based on standard medical guidelines.
            A typical pregnancy lasts approximately 40 weeks (280 days) from the first day of your
            last menstrual period (LMP).
          </p>

          <p>The calculator can estimate results based on:</p>
          <ul>
            <li>Last menstrual period (LMP)</li>
            <li>Conception date</li>
            <li>Ultrasound date</li>
            <li>IVF transfer date</li>
          </ul>

          <h2>Pregnancy Calculation Formula</h2>
          <p>
            <strong>Estimated Due Date = First Day of LMP + 280 Days</strong>
          </p>

          <p>Alternatively:</p>
          <ul>
            <li>Conception Date + 266 Days</li>
            <li>IVF Transfer Date + 261-266 Days (depending on embryo age)</li>
          </ul>

          <h2>Pregnancy Trimesters Explained</h2>

          <h3>First Trimester (Weeks 1-13)</h3>
          <p>Major organs begin forming. Early symptoms like nausea and fatigue are common.</p>

          <h3>Second Trimester (Weeks 14-27)</h3>
          <p>Baby growth accelerates. Many women feel increased energy during this stage.</p>

          <h3>Third Trimester (Weeks 28-40)</h3>
          <p>Rapid fetal weight gain occurs. The body prepares for labor and delivery.</p>

          <h2>Weekly Pregnancy Milestones</h2>
          <ul>
            <li>Week 4-5: Pregnancy test positive</li>
            <li>Week 6-7: Heartbeat detectable</li>
            <li>Week 12: Miscarriage risk decreases</li>
            <li>Week 20: Anatomy scan ultrasound</li>
            <li>Week 24: Baby may survive outside womb (with medical support)</li>
            <li>Week 37-40: Full term pregnancy</li>
          </ul>

          <h2>Why Use a Pregnancy Due Date Calculator?</h2>
          <ul>
            <li>Track pregnancy progress accurately</li>
            <li>Prepare for doctor visits</li>
            <li>Plan maternity leave</li>
            <li>Monitor trimester transitions</li>
            <li>Understand fetal development milestones</li>
          </ul>

          <h2>Pregnancy Planning & Health Tips</h2>

          <h3>Nutrition</h3>
          <p>
            Proper prenatal nutrition is essential. Folic acid, iron, calcium, and DHA are important
            nutrients during pregnancy.
          </p>

          <h3>Exercise</h3>
          <p>
            Moderate exercise supports healthy pregnancy unless advised otherwise by your doctor.
          </p>

          <h3>Medical Checkups</h3>
          <p>
            Regular prenatal visits help monitor baby development and maternal health.
          </p>

          <h2>Limitations of This Pregnancy Calculator</h2>
          <ul>
            <li>Provides estimates, not exact delivery dates</li>
            <li>Does not replace professional medical advice</li>
            <li>Individual pregnancy lengths may vary</li>
            <li>Ultrasound dating may override LMP estimates</li>
          </ul>

          <h2>Start Tracking Your Pregnancy Today</h2>
          <p>
            Use the Pregnancy Calculator on Mega Calculator to estimate your due date, monitor weekly
            progress, and understand key milestones throughout your pregnancy journey.
          </p>
        </article>
      </section>

      <section className={`container ${styles.faqSection}`}>
        <h2>Frequently Asked Questions</h2>
        <div className={styles.faqList}>
          {faqItems.map((item, index) => (
            <details key={item.question} className={styles.faqItem} open={index === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
