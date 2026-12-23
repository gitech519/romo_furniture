# SEO Action Plan — ROMO Furnishers (www.romofurnishers.com)

**Audit date:** 2026-12-23  
**Baseline SEO Health Score:** 78/100  
**30-day recheck target:** 2027-01-22  
**Companion documents:** `FULL-AUDIT-REPORT.md`, `audit-data.json`, `findings/`, `fixes/`

---

## How to read this plan

Every task has an **impact** (effect on rankings, trust or AI citation), an **effort** (Low = under 1 hour of editing, Medium = a focused content/code change, High = new pages or campaign work) and a **surface** (Codebase/CMS, Hosting/DNS or Off-Site Accounts). Tasks marked **Confirm first** depend on facts only the owner can verify; do not publish guessed facts (hours, geo coordinates, prices, MOQ, testimonials).

> No keyword search volumes, ranking positions or field Core Web Vitals are shown as numbers because no paid or Search Console tool was connected in this audit. Use this plan as a prioritized work queue, then connect Search Console and a keyword tool to size the opportunities.

---

## Phase 1 — Critical Fixes and Quick Wins (Days 1–7)

| # | Task | Priority | Surface | Effort | Verify | Files |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Add 301 redirects on the legacy `romo-furnishers.netlify.app` Netlify project to the matching live pages; request URL removal in Search Console and Bing Webmaster Tools; request indexing of live pages | High | Off-Site Accounts | Low | Searching "ROMO Furnishers" shows the live domain; legacy URLs redirect or disappear; no search result shows `+92 333 5597495`, `sales@romofurnishers.com` or the Haram Center address | `fixes/05-copy-and-offsite.md` §4 |
| 2 | Update Facebook, Instagram and TikTok bios to the exact live phone, email and addresses; claim/verify both Google Business Profiles and use the same NAP | High | Off-Site Accounts | Low | Every profile reads `0313 5288233`, `info@romofurnishers.com`, Lahore `143 main Ferozpur road Opp Wapda Hospital Lahore` and Karachi `Shop No. 01, Plot No. SA-83, Karachi Administration Employees Co-operative Housing Society, Block-7, Karachi, Pakistan` | `fixes/05-copy-and-offsite.md` §4 (bio block) |
| 3 | Deploy the Organization + two `FurnitureStore` JSON-LD nodes with exact showroom addresses | High | Codebase/CMS | Low | Rich Results Test on homepage and `/showroom` parses both `FurnitureStore` nodes; addresses match page copy | `fixes/01-organization-localbusiness-schema.jsonld` |
| 4 | Apply the two meta description edits: homepage 166 → 158 chars, showroom 136 → 147 chars | Medium | Codebase/CMS | Low | `page_checks.py` on `/` and `/showroom` reports lengths 158 and 147 | `fixes/04-titles-and-descriptions.csv` |
| 5 | Resolve the orphan `/sofa-fabric-lahore` route | Medium | Codebase/CMS | Low | `curl -I https://www.romofurnishers.com/sofa-fabric-lahore` returns 301 to `/products/sofa` (or 410); or the URL appears in `sitemap.xml` and has internal links | `fixes/README.md` (decision) |
| 6 | Add a default `og:image` (1200×630) in the root layout metadata | Low | Codebase/CMS | Low | 3 non-home pages return an `og:image` tag whose URL responds 200 | `fixes/README.md` |
| 7 | Replace `public/llms.txt` with the revised file (key facts before first H2, all list items linked) | Low | Codebase/CMS | Low | `https://www.romofurnishers.com/llms.txt` returns 200 with the new text; links still resolve | `fixes/03-llms.txt` |

**Phase 1 outcome:** the brand entity is consistent across the web, local showrooms are machine-readable, meta descriptions are within range and social shares have preview images.

---

## Phase 2 — High-Impact Improvements (Weeks 2–3)

| # | Task | Priority | Surface | Effort | Verify | Files |
| --- | --- | --- | --- | --- | --- | --- |
| 8 | Expand `/products/sofa/mosha-velvet` and `/products/curtains/mosha-velvet` to 350–500 words each of unique, use-case-specific copy (GSM and drape, durability/care, shade pairing, wholesale order process, FAQs). Do not duplicate text between the two pages | High | Codebase/CMS | Medium | Re-crawl shows both URLs above 300 words with distinct content | `fixes/README.md` |
| 9 | Confirm the canonical strategy for `/products/curtains/mosha-velvet`: either make it self-canonical, add to `src/app/sitemap.ts`, expand its copy and link it from `/products/curtains`, or 301-redirect it to `/products/sofa/mosha-velvet` | Medium | Codebase/CMS | Low | Rendered `rel=canonical` matches intent; sitemap matches | `src/app/sitemap.ts`, `src/app/products/curtains/[id]/layout.tsx` |
| 10 | Make H1s descriptive on `/about`, `/showroom` and `/contact` while moving the current brand phrases into the existing eyebrow text | Medium | Codebase/CMS | Low | Re-fetch shows one keyword-bearing H1 per page in the same visual position | `fixes/05-copy-and-offsite.md` §1 |
| 11 | Add contextual internal links to the four least-linked money pages (`/products/sofa`, `/products/curtains`, `/digital-catalog/105`, `/products/curtains/mosha-velvet`) from homepage guide, price section, FAQ, about and catalog pages | Medium | Codebase/CMS | Low | `crawl_site.py` shows inlink counts increase for those URLs | `fixes/05-copy-and-offsite.md` §3 |
| 12 | Fix heading-level skips on `/digital-catalog/105`, `/products/curtains` and `/products/sofa` (H2 → H4 jumps) | Low | Codebase/CMS | Low | `page_checks.py` reports `heading_level_skips = 0` on all three | `findings/technical.md` |
| 13 | Add an accessible label to the homepage search input; ensure the hero/LCP image has `fetchpriority="high"`, is not lazy-loaded, and content images have width/height or aspect-ratio containers | Low | Codebase/CMS | Low | `agent_ux_check.py` `inputs_without_label = 0`; `page_checks.py` `missing_dimensions = 0`; `first_image_lazy_loaded` false | `findings/images.md`, `findings/ai-search.md` |
| 14 | Tighten security headers: add `includeSubDomains` to HSTS, add a `Permissions-Policy`, add `object-src 'none'` to CSP; plan a nonce-based CSP to remove `unsafe-inline`/`unsafe-eval` | Low | Hosting/DNS | Medium | `transport_check.py` shows the new headers and no broken scripts | `findings/technical.md` |

**Phase 2 outcome:** product pages become substantive enough to compete, the site's strongest commercial URLs receive link equity, and technical hygiene is complete.

---

## Phase 3 — Content and Authority (Month 2)

| # | Task | Priority | Surface | Effort | Verify |
| --- | --- | --- | --- | --- | --- |
| 15 | Publish verified fabric buying guides for velvet, sheer, chenille, jute, organza, suede and net fabrics (only fabrics with confirmed specs) | High | Codebase/CMS | High | New indexable pages/sections with unique copy, FAQ schema where genuine, internal links and alt text |
| 16 | Add a wholesale pricing, MOQ and delivery guide using owner-confirmed terms (factors affecting rate, how quotes work, dispatch from Lahore and Karachi) — **Confirm first** | High | Codebase/CMS | Low | Published terms match owner policy and appear in rendered HTML |
| 17 | Create product/catalog pages for other promoted fabrics (self-textured velvet, double mosha, self-printed mosha, special collection) once GSM, shades and stock are confirmed — **Confirm first** | High | Codebase/CMS | High | Each new page has verified specs, Product schema without invented offers, and appears in sitemap |
| 18 | Add comparison content (sofa fabric vs curtain fabric, how to choose GSM for upholstery) as direct-answer sections with tables | Medium | Codebase/CMS | Low | Sections appear in rendered HTML and answer the inferred PAA questions |
| 19 | Add verified trust signals: years established, trade customer types, showroom photos, certifications/test reports if held, testimonials with permission — **Confirm first** | Medium | Codebase/CMS | Medium | Every claim traceable to an owner-supplied fact |
| 20 | Publish a showroom experience section on `/showroom` (what buyers can inspect, sample books, how to plan a visit) without creating new city pages | Medium | Codebase/CMS | Low | Copy added to existing showroom page |
| 21 | Decide optional AI policy features: `Content-Signal` line in `robots.txt`, Markdown delivery, WebMCP tool for the quote form | Low | Codebase/CMS | Medium | `agentic_check.py` moves chosen items from info to pass |

**Phase 3 outcome:** the site covers the informational and commercial queries competitors answer, and builds the E-E-A-T depth B2B buyers expect.

---

## Phase 4 — Monitoring and Iteration (Ongoing)

| # | Task | Priority | Effort |
| --- | --- | --- | --- |
| 22 | Connect Google Search Console, GA4, PageSpeed Insights API and a keyword data source; replace null/unmeasured fields with real query, position and CWV data | High | Low |
| 23 | Run the 30-day recheck on **2027-01-22** (see checklist below) and compare scores, inlinks, assistant visibility and indexed legacy URLs | Medium | Low |
| 24 | Monitor brand search results monthly for legacy Netlify URLs and old NAP until fully removed | Medium | Low |
| 25 | Baseline SEO-critical elements with `seo-drift` and re-audit after major template or content changes | Low | Low |

---

## 30-Day Recheck Checklist (2027-01-22)

1. Re-run the 6 assistant visibility queries in `audit-data.json` and confirm the live domain appears and legacy Netlify results are gone.
2. Re-run `crawl_site.py` and confirm the status of `/sofa-fabric-lahore` and `/products/curtains/mosha-velvet`, sitemap contents and inlink counts.
3. Validate the Organization + `FurnitureStore` JSON-LD in Rich Results Test on the homepage and `/showroom`.
4. Re-run `page_checks.py` on `/` and `/showroom` and confirm meta description lengths are 158 and 147.
5. Re-run `transport_check.py` and confirm HSTS/CSP/Permissions-Policy changes if made.
6. Check field CWV in CrUX or Search Console after connecting API credentials.
7. Re-run `agent_ux_check.py` and confirm `inputs_without_label` is 0.

---

## Score Targets

| Category | Weight | Baseline | 30-day realistic target | 90-day target |
| --- | --- | --- | --- | --- |
| Technical SEO | 22% | 84 | 90 | 94 |
| Content Quality | 23% | 75 | 80 | 86 |
| On-Page SEO | 20% | 80 | 88 | 92 |
| Schema / Structured Data | 10% | 82 | 92 | 94 |
| Performance (CWV) | 10% | 70 | 78 (after field data connected) | 85 |
| AI Search Readiness | 10% | 78 | 86 | 90 |
| Images | 5% | 75 | 85 | 90 |
| **Weighted health score** | **100%** | **78** | **~83** | **~88** |

Scores above assume the Phase 1–2 tasks are completed and verified, and field data is connected for the Performance category. They are planning targets, not guaranteed rankings.

---

## Open Decisions (owner input required)

- Whether `/sofa-fabric-lahore` is removed (recommended, since the site's policy is no city pages) or kept and properly linked.
- Whether `/products/curtains/mosha-velvet` should be independently indexable.
- Opening hours and geo coordinates for both showrooms (for schema and Google Business Profiles).
- Ownership/login access for the legacy Netlify project and both Google Business Profiles.
- Whether wholesale prices, MOQ or availability can be published (enables verified `Offer` schema).
- Confirmed specifications for the other promoted fabrics before creating pages for them.
- Approved verified trust facts (years in business, customer types, certifications, testimonials).
