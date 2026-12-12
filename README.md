# Fortran website

Next.js App Router site for Kenya-wide solar PV, home batteries, EV charging, electric perimeter fencing, electrical wiring and CCTV services. The main website project lives in this directory; the Sanity Studio is in the sibling `../src/sanity` directory.

## Live site

[Visit the Fortran website](https://fortran-solar-cctv-site.fortran.workers.dev)

## Run locally

```bash
cp .env.example .env.local
npm install
npm run dev
```

Set `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SANITY_PROJECT_ID`, and `NEXT_PUBLIC_SANITY_DATASET` in `.env.local`. The project ID and dataset in `.env.example` match the existing Studio configuration. Without Sanity environment values, the site uses clearly labelled example content so the pages can be previewed before publishing CMS documents. Search indexing is disabled by default; set `NEXT_PUBLIC_ALLOW_INDEXING=true` only after replacing example content and confirming the live domain and CMS pages are ready.

To run the Studio in a second terminal:

```bash
cd ../src/sanity
npm run dev
```

The Studio schemas are in `../src/sanity/schemaTypes`. Published records use the `project`, `service`, `serviceArea`, `testimonial`, and `siteSettings` document types. Configure one `siteSettings` document for the business contact details, service regions and trust signals.

## Lead capture

The quote estimator submits to `POST /api/leads`. Configure `GOHIGHLEVEL_WEBHOOK_URL` in the server-side `.env.local` file with an HTTPS GoHighLevel workflow webhook URL. The route validates the lead with Zod before forwarding contact details, selected system sizes, estimate range, and consent. The webhook URL must never use a `NEXT_PUBLIC_` prefix.

The on-screen price and savings ranges are illustrative KES preview estimates, not market-verified prices. Confirm all Sanity starting prices and estimator rates for the business before launch. Electric fencing and electrical wiring estimates require a site assessment before a final scope or quote. Replace sample project and testimonial content with verified business information before launch.

## Cloudflare Workers deployment

The site uses the OpenNext Cloudflare adapter to run its App Router pages and lead API route on Workers.

```bash
npx wrangler login
npm run cf:preview
npm run cf:deploy
```

Set `NEXT_PUBLIC_SITE_URL`, Sanity public settings, and `NEXT_PUBLIC_ALLOW_INDEXING` in the build environment before deployment. Keep `GOHIGHLEVEL_WEBHOOK_URL` as a Worker secret; without it, quote submissions return an unavailable response. Keep indexing disabled until the production domain and published business content are ready. `npm run cf:typegen` generates Cloudflare binding types when needed.

## Validation

```bash
npm run lint
npx tsc --noEmit
npm run build
```

For the Cloudflare production bundle, run `npm run cf:preview`.

Build the Studio separately with `cd ../src/sanity && npm run build`.
