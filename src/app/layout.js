import Link from "next/link";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata = {
  title: "Mega Calculator",
  description: "Professional online calculators for finance, health, date, and more.",
};

export default function RootLayout({ children }) {
  const year = new Date().getFullYear();

  return (
    <html lang="en">
      <body suppressHydrationWarning className={`${manrope.variable} ${spaceGrotesk.variable}`}>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand">
              MegaCalculator
            </Link>
            <nav className="main-nav">
              <Link href="/">Home</Link>
              <Link href="/#all-calculators">All Calculators</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <p>(c) {year} MegaCalculator</p>
            <p>Accurate tools for daily decisions.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
