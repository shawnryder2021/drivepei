# DrivePEI buyer-content publication — 4 December 2026

Built from the DataForSEO opportunity review in `content-opportunities-2026-12-04.md`. Canada-wide keyword estimates informed priorities; no search-volume claims appear in buyer copy.

## New canonical pages

- `/used-volkswagen-taos-pei`
- `/used-volkswagen-jetta-pei`
- `/guides/used-taos-vs-tiguan-pei`
- `/guides/used-car-lien-check-pei`
- `/guides/used-car-warranty-pei`
- `/guides/buy-used-car-out-of-province-pei`

Model pages use the existing daily source feed and 15-minute page revalidation, exact make/model scopes, current-feed gating and inventory-alert empty states. Jetta GLI can appear as either model or trim in the feed; the keyword search finds both without changing existing VIN URLs. No stock counts or individual prices are hard-coded into evergreen editorial copy.

Four guides include local FAQs, contextual inventory links, current vehicle cards and printable resource links. Three include accessible comparison tables. Canadian 2022 Taos/Tiguan specifications come from the linked manufacturer guides and are explicitly limited to that model year. Lien, inspection, transfer and tax guidance links to ACOL, FCAC, PEI and CRA sources checked during drafting. Warranty content requests exact written terms and makes no listing-specific coverage promise.

Added contextual inbound links from 12 existing guides, Volkswagen/SUV/Tiguan and local category pages, `/used` and relevant vehicle pages. Article dates, metadata, canonical URLs and existing Article/Breadcrumb markup use the guide registry. Model pages include CollectionPage markup. All six URLs enter the existing sitemap; the guide hub now contains 28 guides.

## Validation

- All 29 automated tests pass, including guide-to-inventory route coverage and new Taos/Tiguan selection, sold-stock, stale-feed and unrelated-stock checks.
- Production build and TypeScript checks pass.
- Browser checks at desktop and 390px width: readable article layout, contained horizontally scrollable table, Jetta/GLI keyword search, reset retaining category scope, and no-match alert link.
- Local rendered-page audit passes for all six URLs: HTTP 200, one H1, configured canonical, description, valid JSON-LD, four FAQs and sitemap inclusion. Production URLs are checked again after deployment.
- Rendered editorial sections contain 701–771 words on the model pages and 1,049–1,160 words on the guides, including headings, FAQs, tables and source links.

## Follow-up

Compare new-page impressions, non-brand clicks, guide-to-vehicle visits and successful inquiries over comparable 28-day periods after indexing. Do not infer qualified leads from keyword estimates or page count. Keep the six-page cohort separate from older pages when reviewing Search Console. These pages are publishing work, not a claim that Google has crawled or ranked them.
