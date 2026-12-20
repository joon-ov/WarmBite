<div align="center">

# Warm Bite 🍱

One product. One very good lunch. One checkout that slides in like it owns the place.

<img src="public/images/hero-cutout.webp" alt="Warm Bite smart lunch box" width="460" />

**Warm Bite** is a single-page, one-product storefront for a smart heated lunch box, built with Next.js 16, TypeScript, Tailwind v4, and Stripe sandbox checkout. No cart maze, no endless navigation — just the product, a side-drawer checkout, and a verified Stripe webhook that writes real (well, sandbox-real) orders to managed Neon Postgres.

**Live site:** [warmbite-psi.vercel.app](https://warmbite-psi.vercel.app)

> **Heads up:** this build is Stripe **test mode only**. No real money moves here. The payment banner up top is the honest one.

</div>

---

## Meet the lunch box

| The box | Open it | Warm it |
| :---: | :---: | :---: |
| <img src="public/images/hero-cutout.webp" alt="White and grey smart lunch box" width="240" /> | <img src="public/images/open-lid-cutout.webp" alt="Open lunch box showing the interior" width="240" /> | <img src="public/images/heating-base-cutout.webp" alt="Heating base with 55°C display" width="240" /> |

| The lid | The tray | Three compartments |
| :---: | :---: | :---: |
| <img src="public/images/lid-cutout.webp" alt="Lunch box lid" width="240" /> | <img src="public/images/tray-cutout.webp" alt="Removable stainless steel tray" width="240" /> | <img src="public/images/tray-three-compartment-cutout.webp" alt="Three-compartment tray" width="240" /> |

---

## The vibe

- **Single page storefront** — product story up front, checkout lives in a right-side drawer.
- **Buy now / Go to checkout** — both open the drawer. Close it with `X`, the backdrop, or `Esc`.
- **Keyboard-friendly drawer** — focus is trapped inside while open and restored to the trigger on close.
- **Stripe-hosted sandbox checkout** — card details never touch this app.
- **Server-calculated totals** — the client can suggest; the server decides.
- **Webhook is the source of truth** — only verified `checkout.session.completed` + paid events create confirmed orders.
- **Managed Neon Postgres order store** — persistent across Vercel deployments and function instances.
- **Read-only admin view** — `/admin/orders`, password protected, no edit buttons pretending to be useful.
- **Quantity selector** — because one lunch box is rarely enough.
- **Optimized WebP product cutouts** — transparent, tiny, and easy on first load.

---

## What's under the hood

| Piece | What it does |
| --- | --- |
| `src/lib/product.ts` | Product copy, prices, images, features — the single source of truth |
| `src/lib/site.ts` | Brand name, support email, test-mode and feature flags |
| `src/components/storefront.tsx` | The one-page storefront + checkout drawer state |
| `src/components/checkout-form.tsx` | Delivery details form and Stripe redirect |
| `src/app/api/checkout/route.ts` | Creates Stripe Checkout Sessions server-side |
| `src/app/api/webhooks/stripe/route.ts` | Verifies Stripe events and records paid orders |
| `src/lib/db.ts` | Lazy Neon Postgres connection + schema setup |
| `src/app/admin/orders/page.tsx` | Password-protected, read-only order list |

---

## Get it warm and running

### 1. Install the snacks

```bash
npm install
```

### 2. Make your `.env.local`

The repo is linked to the `warmbite` Vercel project, so pull the real env values (including `DATABASE_URL`) instead of hand-copying secrets:

```bash
vercel env pull .env.local --yes
```

For a fresh clone outside this project, copy `.env.example` and fill in **sandbox/test** values only:

```env
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_BASE_URL=http://localhost:3000
DATABASE_URL=postgres://...
ADMIN_PASSWORD=your-local-admin-password
```

### 3. Start the server

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). Click **Buy now**. Watch the drawer slide in. Feel fancy.

---

## Webhook setup (the part that makes orders real-ish)

Stripe needs to tell this app when a test payment succeeded.

**Deployed (Vercel):** a test-mode webhook endpoint is configured for
`checkout.session.completed` at the production URL
`https://warmbite-psi.vercel.app/api/webhooks/stripe`, with a Vercel automation
bypass query parameter so Stripe can reach the protected deployment. Its signing
secret is stored in Vercel as `STRIPE_WEBHOOK_SECRET` (production only). If the
deployment domain changes, update the endpoint in Stripe Dashboard → Developers → Webhooks
and rotate that env var.

**Local dev:** use the Stripe CLI:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copy the printed `whsec_...` into `STRIPE_WEBHOOK_SECRET` in `.env.local`, restart the dev server, then complete a test checkout with Stripe's test card.

Verified paid orders land in Neon Postgres and show up at `/admin/orders` after you sign in with `ADMIN_PASSWORD`.

---

## Scripts you can throw around

```bash
npm run dev     # start the dev server
npm run lint    # ask ESLint if anything is suspicious
npm run build   # production build
npm run start   # serve the production build
```

---

## Before this goes live-ish

This is a sandbox demo, not a production checkout system wearing a trench coat.

- Keep **test keys only** unless you deliberately upgrade the whole flow.
- Replace placeholder/support details in `src/lib/site.ts` and product copy in `src/lib/product.ts`.
- Orders persist in managed Neon Postgres; there is no local database file to babysit.
- The admin view is intentionally read-only and password-gated — not a CMS.

---

## FAQ (the short version)

**Why only one product?**  
Because focus is a feature. Also, lunch.

**Why a drawer instead of a checkout page?**  
Fewer clicks, less context switching, and the product stays visible while you fill in details.

**Can I use live Stripe keys?**  
Please don't. This build is wired and labeled for sandbox/test mode.

**Where do orders go?**  
Managed Neon Postgres, written only after a verified Stripe webhook says the session was paid.
