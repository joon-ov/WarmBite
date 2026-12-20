"use client";

import Image from "next/image";
import { ArrowRight, Clock3, Flame, Lock, ShieldCheck, Sparkles, Truck, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CheckoutForm } from "@/components/checkout-form";
import { ProductGallery } from "@/components/product-gallery";
import { formatMoney, product, productFeatures } from "@/lib/product";
import { site } from "@/lib/site";

export function Storefront({ initialCheckoutOpen = false }: { initialCheckoutOpen?: boolean }) {
  const [checkoutOpen, setCheckoutOpen] = useState(initialCheckoutOpen);
  const [quantity, setQuantity] = useState(1);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!checkoutOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previousActive = triggerRef.current;

    document.body.style.overflow = "hidden";

    // Focus the close button when the drawer opens.
    closeRef.current?.focus();

    const getFocusable = () => {
      const panel = panelRef.current;
      if (!panel) return [] as HTMLElement[];
      return Array.from(
        panel.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => !el.hasAttribute("disabled") && el.getAttribute("aria-hidden") !== "true");
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setCheckoutOpen(false);
        window.history.replaceState(null, "", "/");
        return;
      }
      if (e.key !== "Tab") return;
      const focusable = getFocusable();
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey) {
        if (!active || active === first || !panelRef.current?.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      // Restore focus to the trigger that opened the drawer.
      previousActive?.focus();
    };
  }, [checkoutOpen]);

  function openCheckout(trigger: HTMLButtonElement | null) {
    triggerRef.current = trigger;
    setCheckoutOpen(true);
    window.history.replaceState(null, "", "/?checkout=1");
  }

  function closeCheckout() {
    setCheckoutOpen(false);
    window.history.replaceState(null, "", "/");
  }

  const shippingLabel = product.shippingCentavos === 0 ? "Free" : formatMoney(product.shippingCentavos);
  const unitPriceLabel = formatMoney(product.priceCentavos);

  return (
    <>
      <div ref={contentRef} inert={checkoutOpen ? true : undefined} aria-hidden={checkoutOpen ? true : undefined}>
        <section className="hero hero-cinematic" aria-labelledby="product-title">
          <div className="hero-copy">
            <p className="eyebrow"><Sparkles size={14} aria-hidden /> The lunch you look forward to</p>
            <h1 id="product-title">{product.name}</h1>
            <p className="lead">{product.description}</p>
            <div className="hero-stats" aria-label="Product details">
              <div><strong>55°C</strong><span>Digital readout</span></div>
              <div><strong>03</strong><span>Compartments</span></div>
              <div><strong>01</strong><span>Lift-out tray</span></div>
            </div>
            <div className="hero-meta">
              <p className="price">
                {formatMoney(product.priceCentavos)}
                <small>Free shipping</small>
              </p>
              <p className="muted delivery-note">{product.deliveryNote}</p>
            </div>
            <div className="hero-actions">
              <button type="button" onClick={(e) => openCheckout(e.currentTarget)} className="btn btn-primary">
                Buy now <ArrowRight size={16} aria-hidden />
              </button>
              <a href="#explore" className="btn btn-secondary">Explore the box</a>
            </div>
            <div className="pill-row" aria-label="Trust notes">
              <span className="pill"><ShieldCheck size={14} aria-hidden /> {site.testMode ? "Stripe sandbox checkout" : "Secure checkout"}</span>
              <span className="pill"><Truck size={14} aria-hidden /> Nationwide delivery</span>
            </div>
          </div>

          <ProductGallery />
        </section>

        <section id="explore" className="section feature-strip" aria-labelledby="explore-title">
          <div className="section-intro">
            <p className="eyebrow"><Flame size={14} aria-hidden /> Made for lunch breaks</p>
            <h2 id="explore-title">Small details. Better lunch hour.</h2>
            <p className="muted">
              {product.highlights.join(" · ")}
            </p>
          </div>
          <div className="grid-3">
            {productFeatures.map((feature) => (
              <article className="feature feature-editorial" key={feature.number}>
                <div className="feature-media">
                  <Image
                    src={feature.image}
                    alt={feature.imageAlt}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                    className="cutout-image"
                  />
                </div>
                <div className="feature-body">
                  <span className="feature-number">{feature.number}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section anatomy" aria-labelledby="anatomy-title">
          <div className="anatomy-copy">
            <p className="eyebrow"><Clock3 size={14} aria-hidden /> A closer look</p>
            <h2 id="anatomy-title">Everything has its place.</h2>
            <p className="muted">
              From the outside it is a compact white-and-grey lunch box with a clear temperature
              readout. Inside, the removable tray and separated compartments make it easy to pack
              the meal you actually want to eat.
            </p>
            <ul className="anatomy-list">
              <li>Heating base with a front display showing 55°C</li>
              <li>White-lined lid with a grey outer frame</li>
              <li>Removable stainless steel food tray</li>
              <li>Dark grey, three-compartment tray for separated dishes</li>
            </ul>
          </div>
          <div className="anatomy-media">
            <Image
              src="/images/open-lid-cutout.webp"
              alt="Smart lunch box opened with its lid raised, showing the interior"
              fill
              sizes="(max-width: 900px) 100vw, 45vw"
              className="cutout-image"
            />
            <span className="anatomy-tag">Open / fill / heat / enjoy</span>
          </div>
        </section>

        <section className="cta-band" aria-labelledby="cta-title">
          <div>
            <p className="eyebrow">Ready when you are</p>
            <h2 id="cta-title">Make your next lunch a warm one.</h2>
            <p className="muted">{formatMoney(product.priceCentavos)} · Free shipping</p>
          </div>
          <button type="button" onClick={(e) => openCheckout(e.currentTarget)} className="btn btn-primary btn-lg">
            Go to checkout <ArrowRight size={18} aria-hidden />
          </button>
        </section>
      </div>

      {checkoutOpen && (
        <div className="drawer-root">
          <button
            type="button"
            className="drawer-backdrop"
            aria-label="Close checkout"
            onClick={closeCheckout}
            tabIndex={-1}
          />
          <aside
            ref={panelRef}
            className="drawer-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-drawer-title"
          >
            <div className="drawer-header">
              <div>
                <p className="eyebrow"><Lock size={14} aria-hidden /> Secure checkout</p>
                <h2 id="checkout-drawer-title" className="drawer-title">Checkout</h2>
                <p className="muted" style={{ marginTop: "0.35rem" }}>
                  Complete delivery details for <strong>{product.name}</strong>.
                </p>
              </div>
              <button ref={closeRef} type="button" className="ghost-btn drawer-close" onClick={closeCheckout} aria-label="Close checkout">
                <X size={20} aria-hidden />
              </button>
            </div>

            <div className="drawer-summary">
              <div>
                <div style={{ fontWeight: 700 }}>{product.name}</div>
                <div className="muted" style={{ fontSize: "0.9rem" }}>{product.deliveryNote}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: 700 }}>
                  {unitPriceLabel}{site.quantityEnabled && quantity > 1 ? <span className="muted" style={{ fontWeight: 500 }}> × {quantity}</span> : null}
                </div>
                <div className="muted" style={{ fontSize: "0.9rem" }}>Shipping {shippingLabel}</div>
              </div>
            </div>

            <div className="drawer-body">
              <CheckoutForm quantity={quantity} onQuantityChange={setQuantity} />
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
