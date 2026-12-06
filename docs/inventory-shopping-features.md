# Inventory shopping and buyer resources — 5 December 2026

## Public pages

- `/new-arrivals-pei`: active, fresh-feed VINs first observed after the baseline within 14 days. The label means first recorded, not physical lot arrival.
- `/used-car-price-reductions-pei`: latest observed downward asking-price transition within 30 days, only when the current feed still matches that price. Later increases clear the reduction.
- `/ownership-cost-calculator-pei`: two client-side budgets using entered monthly payment, insurance, maintenance reserve, parking, annual tire allowance, annual km, consumption and energy price. No stored or submitted calculator entries. Explicitly excludes upfront purchase cash, taxes/fees, depreciation and unentered costs.
- `/trade-in-preparation-pei`: interactive checklist; no personal data collected, progress resets on reload.
- `/compare?vins=VIN1,VIN2,VIN3`: validated, unique VINs, capped at three. Shared links do not overwrite local picks unless the visitor explicitly saves them. Copy-link fallback exposes a selectable URL. Current inventory and asking prices are loaded when opened; unavailable VINs are identified. Comparison URLs remain noindex and are excluded from the sitemap.

Added five guides for family SUV fit, insurance quote questions, financed trades, warning-light questions and purchases when new to PEI. The guide registry generates metadata, Article/Breadcrumb markup and sitemap entries. Each has contextual inventory links and four FAQs. Existing guide and shopping pages provide inbound links. The guide hub now has 36 guides.

## Immutable history

`netlify/functions/inventory-observer.mts` checks the sheet at `30 * * * *` UTC, i.e. every hour at half past in Atlantic time across DST. Its source is the same shared sheet as the site. A production deploy-success handler also requests a current observation to initialize tracking. Stale, mixed-timestamp, empty, unpriced-only, invalid-identity and duplicate-VIN reads are rejected. Source pull timestamps are Atlantic wall-time values; no guessed UTC conversion is applied.

Each accepted source pull is stored once at `snapshots/<source timestamp>.json` in the site-wide `inventory-observations-v1` Netlify Blobs store with `onlyIfNew`. Snapshots are immutable public inventory data, not mutable counters or shopper data. No source sheet writes or read-modify-write transactions are used. Scheduled runs operate only for the published site; the deploy event explicitly requires the production context.

`inventory-history.mts` reads snapshots from the last 90 days and derives first observations and price transitions. The first snapshot in the available history is a baseline and its VINs are excluded from new-arrival labels. The reader exposes only summarized public VIN/price metadata and sends `X-Robots-Tag: noindex`. Snapshots persist across deploys; no automatic deletion is performed. The site reads summaries with a 15-minute cache and independently checks live-feed freshness before rendering promotional cards. Failed history reads show a useful empty state rather than invented changes.

Netlify site-wide stores are shared by previews: do not seed or mutate production observations from preview/manual tests. Use fixtures in tests. There is no dependency on the optional PostgreSQL importer.

## Validation and operation

Unit tests cover baseline exclusion, new-VIN windows, lower-price transitions, mismatched current price, price increases, stale/mixed/duplicate feeds, VIN sharing validation and calculator arithmetic. Existing guide-route, inventory-freshness, photo and ADF tests remain part of the check. Run the production build and browser tests for normal/shared/unavailable comparisons, calculator inputs, checklist reset and responsive layout.

After deployment verify `/.netlify/functions/inventory-history`, the scheduled function and deployment event logs. Confirm a real baseline exists, with no baseline stock advertised as new or reduced. Only later qualifying feed changes populate those pages. Monitor source freshness and function errors alongside ordinary inventory checks.

Production verification: deploy `6b14ae5a38f3aae374bb66e6` is ready from commit `9a3a9fc`. The production deploy event recorded the real source pull `2026-12-05T09:05:25`, containing 40 priced vehicles; every VIN is marked baseline and no reduction was invented. Netlify reports the `30 * * * *` observer schedule and all three custom functions. Live comparison links load and copy the selected current VINs. Local browser checks verified calculator totals ($725/month for the documented test assumptions), a single-column 390px layout, unavailable VINs, removal and checklist reset. All 39 unit tests and the Next.js 16.5.0 production build pass; the dependency audit reports zero vulnerabilities.
