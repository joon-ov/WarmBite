import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { BrandMark } from "@/components/brand-mark";
import { product } from "@/lib/product";
import { site } from "@/lib/site";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: `${product.name} — ${site.brand}`,
  description: product.description,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>
        <div className="banner" role="status">
          <ShieldCheck size={14} style={{ display: "inline", verticalAlign: "text-bottom", marginRight: 6 }} aria-hidden />
          STRIPE SANDBOX (TEST MODE) — no real payments are processed.
        </div>
        <header className="site-header">
          <div className="shell">
            <Link className="brand" href="/">
              <BrandMark />
              <span>{site.brand}</span>
            </Link>
          </div>
        </header>
        <main className="main">
          <div className="shell">{children}</div>
        </main>
        <footer className="footer">
          <div className="shell">
            <span>{site.brand} · {product.name}</span>
            <span>Stripe sandbox · {site.supportEmail}</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
