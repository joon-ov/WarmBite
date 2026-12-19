# One-Product Store (Stripe Sandbox / Test Mode)

One-product physical-goods storefront (approved SDD v0.3 flow), switched to **Stripe sandbox test mode**.

## What’s included

- Next.js 16 App Router + TypeScript + Tailwind v4
- Placeholder product/brand/content in `src/lib/product.ts` and `src/lib/site.ts`
- Physical checkout form with delivery address + server-side validation
- Optional quantity selector (O-01)
- Stripe Checkout (hosted, sandbox/test mode) via server route
- Verified Stripe webhook (`checkout.session.completed`, paid) as source of truth
- Local SQLite order store (`.data/store.db`) for development
- Read-only admin order view at `/admin/orders` (O-04), password-protected
- Dark mode, multi-page flow, Lucide icons (O-06)

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env file and fill sandbox/test values:
   ```bash
   cp .env.example .env.local
   ```
3. Set required values in `.env.local`:
   - `STRIPE_SECRET_KEY=sk_test_...` (Stripe sandbox/test secret key)
   - `STRIPE_WEBHOOK_SECRET=whsec_...`
   - `NEXT_PUBLIC_BASE_URL=http://localhost:3000`
   - `ADMIN_PASSWORD=...`

4. Run dev server:
   ```bash
   npm run dev
   ```

## Stripe sandbox webhook (local)

Use Stripe CLI (free) or a Stripe test webhook endpoint:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Then copy the printed `whsec_...` into `STRIPE_WEBHOOK_SECRET`.

## Important notes

- **Sandbox/test mode only**. Do not configure live keys.
- **Placeholders**: replace all `[P: ...]` values in `src/lib/product.ts` / `src/lib/site.ts` before launch.
- **Server-side totals**: checkout amount is computed from server product/shipping config; client values are not trusted.
- **SQLite is for local/dev**. For serverless deployment, replace `src/lib/db.ts` with a free-tier managed Postgres (per spec D-07) before production use.
- **Admin view** is read-only and protected by `ADMIN_PASSWORD`; it is not a full CMS.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```
