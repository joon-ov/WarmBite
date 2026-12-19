import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import Link from "next/link";
import { Package, ShieldCheck } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { site } from "@/lib/site";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: `${site.brand} — ${site.testMode ? "Test Store" : "Store"}`,
  description: "One-product store placeholder. Stripe sandbox test mode only.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable}`}>
        <div className="banner" role="status">
          <ShieldCheck size={14} style={{ display: "inline", verticalAlign: "text-bottom", marginRight: 6 }} aria-hidden />
          STRIPE SANDBOX (TEST MODE) — no real payments are processed. Placeholder content only.
        </div>
        <header className="site-header">
          <div className="shell">
            <Link className="brand" href="/">
              <Package size={18} aria-hidden />
              <span>{site.brand}</span>
            </Link>
            <nav className="nav" aria-label="Primary">
              <Link href="/">Product</Link>
              <Link href="/checkout">Checkout</Link>
              {site.adminEnabled && <Link href="/admin/orders">Orders</Link>}
              <ThemeToggle />
            </nav>
          </div>
        </header>
        <main className="main">
          <div className="shell">{children}</div>
        </main>
        <footer className="footer">
          <div className="shell">
            <span>{site.brand} · Placeholder storefront</span>
            <span>Stripe sandbox · {site.supportEmail}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
