import Link from "next/link";
import { ArrowRight, Package, ShieldCheck, Truck } from "lucide-react";
import { formatMoney, product } from "@/lib/product";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow"><Package size={14} aria-hidden /> One-product store</p>
          <h1>{product.name}</h1>
          <p className="lead">{product.description}</p>
          <p className="price">
            {formatMoney(product.priceCentavos)}
            <small>+ {formatMoney(product.shippingCentavos)} shipping</small>
          </p>
          <p className="muted" style={{ marginBottom: "1.5rem" }}>{product.deliveryNote}</p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <Link href="/checkout" className="btn btn-primary">
              Buy now <ArrowRight size={16} aria-hidden />
            </Link>
            <a href="#details" className="btn btn-secondary">View details</a>
          </div>
          <div className="pill-row" aria-label="Trust notes">
            <span className="pill"><ShieldCheck size={14} aria-hidden /> Stripe sandbox checkout</span>
            <span className="pill"><Truck size={14} aria-hidden /> Physical delivery</span>
          </div>
        </div>

        <div className="card media" aria-label="Product image placeholder">
          <div className="placeholder-art">
            <div>
              <Package size={40} aria-hidden style={{ margin: "0 auto 0.75rem", opacity: 0.55 }} />
              <div>[P: Product hero image]</div>
              <div style={{ fontSize: "0.82rem", marginTop: "0.4rem" }}>{product.imageAlt}</div>
            </div>
          </div>
          <div className="pill-row">
            {product.highlights.map((item) => (
              <span className="pill" key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="details" className="section">
        <h2>Why this product</h2>
        <p className="muted" style={{ marginBottom: "1.25rem", maxWidth: "62ch" }}>
          Placeholder detail section. Replace with approved product content before launch.
        </p>
        <div className="grid-3">
          {product.highlights.map((item, i) => (
            <article className="card feature" key={item}>
              <Package size={20} aria-hidden />
              <h3 style={{ marginTop: "0.75rem", fontSize: "1.1rem" }}>Feature {i + 1}</h3>
              <p>{item}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
