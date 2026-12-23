# Full SEO Audit Report — ROMO Furnishers (www.romofurnishers.com)

**Audit date:** 2026-12-23  
**Audit scope:** 11 live HTML pages (complete crawl), XML sitemap, robots.txt, transport and security headers, structured data, AI/agent readiness, content quality, images, keyword and competitor research, and off-site entity checks.  
**Audit tooling:** Claude SEO v3.0.0 skill (`render_page`, `crawl_site`, `sitemap_discovery`, `page_checks`, `transport_check`, `content_quality`, `agentic_check`, `agent_ux_check`, `lighthouse_agentic` local, `preload_check`, `metadata_template`, `keyword_discover`, `capture_screenshot`) plus WebSearch.

---

## 1. Executive Verdict (Answer-First)

**ROMO Furnishers has a clean, well-engineered SEO foundation for a wholesale fabric supplier, but it is being held back by an inconsistent brand footprint and a very small content library.** The site earns an **SEO Health Score of 78/100**: technical hygiene, structured data coverage and AI-crawler readiness are strong, while content depth, keyword coverage and off-site entity consistency lag behind competitors such as Sheikh Jee.  

- **Business type:** B2B wholesale furnishing fabric supplier with two showrooms (Lahore and Karachi) and nationwide wholesale dispatch.
- **Single biggest lever:** publish fabric-specific commercial content (expanded product pages plus buying guides for the eight-plus fabrics already promoted) so the site can compete for non-brand wholesale queries.
- **Top 3 blockers:** (1) indexed legacy Netlify pages show the wrong phone, email and address and appear ahead of the live domain in search results; (2) only 11 pages and one product catalog, with two product pages under 300 words; (3) an orphaned, indexable `/sofa-fabric-lahore` route and a canonicalized-away curtain product page dilute the site's landing-page choices.

---

## 2. Coverage & Data Limitations (Upfront)

| Item | Result / Status |
| --- | --- |
| Pages crawled | 11 (all HTTP 200), crawl complete, 0 errors |
| HTML pages | 11 |
| Sitemap URLs | 10 (one crawl-only URL: `/products/curtains/mosha-velvet`) |
| Robots.txt | Valid, 200, allows crawling, declares AI bot groups and sitemap |
| Tools run live | `render_page`, `crawl_site`, `sitemap_discovery`, `page_checks` (all 11 pages), `transport_check`, `content_quality`, `agentic_check --ua-matrix`, `agent_ux_check`, local Lighthouse (Agentic Browsing, mobile), `preload_check`, `metadata_template`, `keyword_discover`, `capture_screenshot`, WebSearch |
| Google Search Console | **Unavailable** — no credentials configured |
| GA4 | **Unavailable** — no credentials configured |
| CrUX / PageSpeed Insights API | **Unavailable** — no API key configured |
| DataForSEO | **Unavailable** — no MCP/data credentials |
| Bing Webmaster Tools / backlinks | **Unavailable** — no API key; Common Crawl graph lookup timed out |
| Matomo | **Unavailable** — no credentials |
| Live AI assistant scraper | **Not used** — assistant visibility is a WebSearch proxy check only |
| Additional limitation | `page_checks.py` reported 9 visible body words on every page; crawl word counts (247 to 906 words) were used instead and the 9-word count is treated as an extraction artifact. |

Field performance metrics (real-user LCP/INP/CLS), search query volumes, rankings and backlink counts were **not measured** in this audit because the relevant APIs are not connected. No numeric keyword volumes, difficulty scores or positions are reported as measured values.

---

## 3. Weighted Score Breakdown

| Category | Weight | Score (0-100) | Weighted Points | Top Takeaway |
| --- | --- | --- | --- | --- |
| Technical SEO | 22% | 84 | 18.48 | Strong crawl, TLS, robots and sitemap hygiene; one orphan city route and one canonicalized product page need decisions. |
| Content Quality | 23% | 75 | 17.25 | Clear B2B copy and good readability, but only one catalog and thin product pages. |
| On-Page SEO | 20% | 80 | 16.00 | Titles, H1 count and uniqueness are solid; meta lengths, H1 wording and internal links to money pages need work. |
| Schema / Structured Data | 10% | 82 | 8.20 | Valid Organization, WebSite, Product, FAQ, Breadcrumb and page schema; no LocalBusiness schema for showrooms. |
| Performance (CWV) | 10% | 70 | 7.00 | Good preload signals and lab CLS 0, but no field CWV data and missing image dimensions in static HTML. |
| AI Search Readiness | 10% | 78 | 7.80 | All agentic P0 checks pass and llms.txt is live; entity grounding is harmed by legacy Netlify NAP conflicts. |
| Images | 5% | 75 | 3.75 | Zero missing alt text and modern image formats; static width/height attributes missing and first content image lazy-loaded. |
| **Total** | **100%** | **78** | **78.48 (rounds to 78)** | **Good foundation, needs content depth and off-site cleanup to reach 85+.** |

---

## 4. Keyword Opportunities and PAA / Questions

**Data source:** WebSearch (zero-paid-tool fallback) + onsite n-gram discovery from `keyword_discover.py`. No measured keyword tool is connected, so monthly search volume, difficulty score, current position and current ranking are **unmeasured and left null**. Difficulty and opportunity are qualitative judgments from observed top-10 SERP competition and onsite relevance.

| # | Keyword | Cluster | Intent | Est. difficulty | Opportunity | Current ranking | Target URL | Recommended action |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | wholesale fabric suppliers in pakistan | wholesale fabric | Commercial | Medium | High | Not measured | /about | Strengthen About and homepage wholesale sections with trade copy and LocalBusiness schema |
| 2 | wholesale fabric online pakistan | wholesale fabric | Transactional | Medium | High | Not measured | /digital-catalog | Improve catalog guide and online ordering or WhatsApp quote steps |
| 3 | wholesale fabric market in lahore | local wholesale | Commercial | Medium | High | Not measured | /showroom | Showroom page with exact Lahore address, LocalBusiness schema and buyer directions |
| 4 | mosha velvet | velvet | Commercial | Medium | High | Not measured | /products/sofa/mosha-velvet | Expand both Mosha Velvet product pages with unique specs and use-case answers |
| 5 | mosha velvet cat 105 | velvet | Transactional | Low | High | Not measured | /digital-catalog/105 | Keep CAT 105 facts consistent across catalog, product and home pages |
| 6 | velvet fabric wholesale pakistan | velvet | Commercial | Medium | High | Not measured | /products/sofa/mosha-velvet | Add velvet wholesale section and internal links |
| 7 | sofa fabric | sofa | Commercial | High | Medium | Not measured | /products/sofa | Add FAQs and fabric guidance to category page |
| 8 | sofa cloth designs | sofa | Informational | Medium | Medium | Not measured | /products/sofa | Create a design and shade guide with descriptive alt text |
| 9 | sofa upholstery fabric | sofa | Commercial | Medium | Medium | Not measured | /products/sofa/mosha-velvet | Strengthen GSM, durability and care details |
| 10 | upholstery fabric | upholstery | Commercial | High | Medium | Not measured | /products/sofa | Use term naturally in sofa category and product copy |
| 11 | curtain fabric | curtain | Commercial | High | Medium | Not measured | /products/curtains | Add FAQs and fabric comparisons to curtain category |
| 12 | wholesale curtain fabric | curtain | Commercial | Medium | High | Not measured | /products/curtains | Add wholesale trade framing and drapery use cases |
| 13 | sheer curtains | curtain | Informational | High | Medium | Not measured | /products/curtains | Create sheer fabric guide section |
| 14 | net curtains | curtain | Commercial | Medium | Medium | Not measured | /products/curtains | Create net curtain fabric guide section |
| 15 | curtain cloth market | curtain | Informational | Medium | Medium | Not measured | /products/curtains | Add buyer guide section on choosing curtain cloth |
| 16 | chenille fabric pakistan | fabric types | Commercial | Medium | Medium | Not measured | /products/sofa | Create fabric guide after confirming stocked specs |
| 17 | jute fabric pakistan | fabric types | Commercial | Low | Medium | Not measured | /products/curtains | Create fabric guide with verified facts |
| 18 | organza fabric wholesale | fabric types | Commercial | Low | Medium | Not measured | /products/curtains | Create fabric guide with verified facts |
| 19 | suede upholstery fabric | fabric types | Commercial | Medium | Medium | Not measured | /products/sofa | Create fabric guide with verified facts |
| 20 | double mosha velvet | velvet | Commercial | Low | Medium | Not measured | /digital-catalog | Add catalog entry only after GSM and shades are confirmed |

### People Also Ask / Question Opportunities

**Data source:** Question-mining fallback (live Google PAA box hidden in WebSearch; questions inferred from site content and search observations).

| Question | Source type | Intent | Funnel | Answered on site | Target URL | Format |
| --- | --- | --- | --- | --- | --- | --- |
| What is Mosha Velvet fabric? | inferred_question | Informational | TOFU | Yes | /products/sofa/mosha-velvet | Direct answer block |
| What GSM is Mosha Velvet CAT No. 105? | inferred_question | Informational | MOFU | Yes | /digital-catalog/105 | Direct answer block |
| How many shades are available in Mosha Velvet CAT 105? | inferred_question | Informational | MOFU | Yes | /digital-catalog/105 | Direct answer block |
| Is Mosha Velvet suitable for both sofas and curtains? | inferred_question | Informational | MOFU | Yes | /products/sofa/mosha-velvet | Direct answer block |
| Where can I buy wholesale sofa fabric in Lahore? | inferred_question | Commercial | BOFU | Yes | /showroom | Local listing with address |
| Who supplies wholesale curtain fabric in Karachi? | inferred_question | Commercial | BOFU | Yes | /contact | Direct answer block |
| What is the wholesale price of sofa fabric in Pakistan? | inferred_question | Commercial | BOFU | No | /contact | Quote guidance block |
| What is the minimum order quantity for wholesale furnishing fabric? | inferred_question | Commercial | BOFU | No | /contact | Direct answer block |
| Do you deliver wholesale fabric across Pakistan? | inferred_question | Commercial | BOFU | No | /contact | How-to steps with coverage list |
| What is the difference between sofa fabric and curtain fabric? | inferred_question | Informational | TOFU | No | /products/sofa | Comparison table |
| How do I choose the right GSM for sofa upholstery? | inferred_question | Informational | MOFU | No | /products/sofa/mosha-velvet | How-to steps |
| Which furnishing fabrics does ROMO Furnishers supply? | inferred_question | Commercial | MOFU | Yes | / | Direct answer block |

---

## 5. Competitor Snapshot and Content Gap Matrix

**Selection method:** top organic results returned by WebSearch on 2026-12-23 for `Sheikh Jee fabric Lahore wholesale sofa curtain fabric`, `wholesale curtain fabric Lahore price per meter sofa fabric` and `mosha velvet fabric wholesale price Pakistan`.

**Competitors:** sheikhjee.com, furniturehub.pk, sadatinterior.com.

| Dimension | Your site (ROMO Furnishers) | Competitors | Winner |
| --- | --- | --- | --- |
| Product page depth | 2 product detail pages for one catalog (CAT 105), about 250 words each | Product pages with design codes, composition, width, usage, pricing and delivery notes | Competitors |
| Price transparency | Wholesale rates on request via WhatsApp and contact form | Per-yard or per-meter PKR prices published on product pages | Competitors |
| Fabric range coverage | 8+ fabric types promoted in copy; only Mosha Velvet has product and catalog pages | Browsable collections across velvet, linen, chenille, jacquard, sheer and net | Competitors |
| Technical SEO and AI readiness | Organization, WebSite, Product, FAQPage, BreadcrumbList JSON-LD; llms.txt and llms-full.txt; explicit AI crawler groups; one H1 per page; zero broken links | Retail e-commerce storefronts with standard storefront markup observed via search listings; not fully crawled | **Your site** |
| Local presence and contact clarity | Exact Lahore and Karachi showroom addresses on footer, contact and showroom pages; WhatsApp number | Lahore store addresses and long brand history; online-only storefronts for furniturehub.pk and sadatinterior.com | Tie |
| Brand entity consistency | Live domain plus legacy Netlify pages indexed with conflicting NAP | Single consistent domain and contact set per brand | Competitors |

### Prioritized Content Gaps

| Topic | Gap type | Funnel | Why it matters | Recommended format | Priority | Effort |
| --- | --- | --- | --- | --- | --- | --- |
| Fabric-specific buying guides (velvet, suede, chenille, jute, organza, sheer, net) | Missing page | TOFU | Competitor and supplier results answer these queries; ROMO has only Mosha Velvet pages | Guide | High | Medium |
| Wholesale pricing, MOQ and delivery process | Thin coverage | BOFU | Buyers compare terms; competitors publish prices | Direct answer block + process steps | High | Low |
| Product and catalog pages for other promoted fabrics | Missing page | MOFU | Commercial queries for chenille, jute, organza, suede, double mosha have no landing page | Product collection pages | High | High |
| Sofa fabric versus curtain fabric comparison | Missing comparison | MOFU | Comparison content earns AI Overview and PAA citations | Comparison table | Medium | Low |
| GSM and durability guidance for upholstery fabric | Thin coverage | MOFU | Explains why 220 GSM Mosha Velvet fits sofas and curtains | How-to steps | Medium | Low |
| Verified customer proof and trade references | Missing proof | MOFU | Trust signals are thin against established competitors | Case study or testimonial section | Medium | Medium |
| Local showroom experience content for Lahore and Karachi | Thin coverage | BOFU | Local queries convert on showroom trust and directions; keep on existing pages, not new city pages | Showroom guide section | Medium | Low |

---

## 6. AI / Agentic Readiness, Assistant Visibility Check and Off-Site Entity Consistency

### 6.1 Agent and AI crawler readiness

| Check | Status | Evidence |
| --- | --- | --- |
| Server-rendered content without JS | Pass (P0) | 871 words in HTML without JavaScript; no JS shell marker |
| robots.txt reachable | Pass (P0) | HTTP 200, 4 groups |
| Deliberate AI crawler groups | Pass (P0) | OAI-SearchBot, Claude-SearchBot, PerplexityBot named; no search crawlers blocked at root |
| WAF / user-agent matrix | Pass (P0) | Browser, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User all HTTP 200, identical 130752 bytes, no challenge |
| User-triggered agent policy | Pass (P1) | robots.txt allows user-triggered agents; none blocked at root |
| llms.txt / llms-full.txt | Pass (P1) | Both HTTP 200, 2516 and 3847 bytes; Lighthouse llms.txt check pass |
| Unknown URLs | Pass (P1) | Probe URL returns HTTP 404, not a soft-200 catch-all |
| Agent accessibility tree | Pass | Lighthouse local mobile run: 3/3 Agentic Browsing checks; all 33 axe rules passed; CLS 0 |
| Agent UX (semantic HTML + a11y) | Score 96/100 | 18 real buttons, 52 real anchors, 0 div-onclick widgets, 11 semantic landmarks, 0 unnamed interactive nodes; 1 input without an accessible label |
| Content-Signal policy | Info | No Content-Signal line in robots.txt (optional) |
| Markdown delivery | Info | `Accept: text/markdown` not negotiated; `/index.md` returns 404 (optional) |
| WebMCP tools | Info | 0 forms, 0 `registerTool` call sites; quote form not exposed as WebMCP tool (optional) |
| Other discovery files | Not applicable | api-catalog, oauth metadata, agent-card, ucp, ai-catalog all 404; not required for this business |

**AI readiness summary (score 82/100):** technically excellent — AI search crawlers can fetch, parse and cite the site. The limiting factor is **entity grounding**, not crawlability.

### 6.2 Search and Entity Grounding Check (WebSearch Proxy) — 2026-12-23

Method: WebSearch proxy, zero-paid-tool fallback. No live assistant scraper was used. Results vary by engine, session and location. Scores are null (not measured numerically).

| Query | Type | ROMO appeared | Live domain cited | Sources returned | Factual errors observed |
| --- | --- | --- | --- | --- | --- |
| ROMO Furnishers wholesale fabric Lahore Karachi | Brand | Yes (legacy only) | No | romo-furnishers.netlify.app | Legacy pages show +92 333 5597495, sales@romofurnishers.com and Shop # 11B-12B, Haram Center, Ferozepur Road, Lahore — conflicts with live NAP; live domain did not appear |
| wholesale sofa fabric Pakistan curtain fabric supplier Lahore Karachi | Category | No | No | sheikhjee.com, sheraztextile.com, kintex.com.pk, novrintextiles.com | None observed |
| mosha velvet fabric wholesale price Pakistan | Category | No | No | ranavelvett.com, divinostudios.pk, wcfabrics.com, indiamart.com, suppliervelvet.com | None observed |
| Sheikh Jee fabric Lahore wholesale sofa curtain fabric | Brand | Yes (legacy only) | No | sheikhjee.com, romo-furnishers.netlify.app | Legacy pages surfaced with outdated phone, email and address |
| wholesale curtain fabric Lahore price per meter sofa fabric | Category | No | No | furniturehub.pk, sadatinterior.com, sheikhjee.com, ichrabazarlahore.pk | None observed |
| what is Mosha velvet fabric used for GSM upholstery curtain | Use-case | No | No | suppliervelvet.com, haoyangfabric.com, everintex.com, velenatex.com | None observed |

**Interpretation:** a brand query returning only the old microsite, and category queries returning competitors, indicates the live domain is not yet the entity search engines associate with "ROMO Furnishers". Fixing off-site consistency and re-indexing is the highest-leverage brand action.

### 6.3 Off-site entity consistency matrix

Canonical name: **ROMO Furnishers**. Canonical NAP: phone **0313 5288233**, email **info@romofurnishers.com**, Lahore **143 main Ferozpur road Opp Wapda Hospital Lahore**, Karachi **Shop No. 01, Plot No. SA-83, Karachi Administration Employees Co-operative Housing Society, Block-7, Karachi, Pakistan**.

| Platform | URL | HTTP / status | Name match | Facts status | Notes |
| --- | --- | --- | --- | --- | --- |
| Live website | https://www.romofurnishers.com/ | 200 | Exact | Aligned | Canonical NAP published in footer, contact and showroom pages and Organization schema |
| Facebook | https://www.facebook.com/romofurnishers | 200 | Exact | Unverified | Page title matches; bio NAP not checked |
| Instagram | https://www.instagram.com/romofurnishers/ | 200 | Exact | Unverified | Bio reads "ROMO Furnishers Fabric Supplier"; NAP not checked |
| TikTok | https://www.tiktok.com/@romo.furnishers | 200 | Unverified | Unverified | Generic TikTok title; profile details not checked |
| Legacy microsite | https://romo-furnishers.netlify.app/ | 404 direct request; still in WebSearch index | Exact | **Contradicts site** | Indexed pages show old phone, email and Haram Center address |
| Google Business Profile | Not verified | No API access | Unverified | Unverified | Claim and verify both showroom listings with exact addresses |

**Fact contradictions to resolve:** phone `0313 5288233` vs `+92 333 5597495`; email `info@romofurnishers.com` vs `sales@romofurnishers.com`; Lahore address `143 main Ferozpur road Opp Wapda Hospital Lahore` vs `Shop # 11B-12B, Haram Center, Ferozepur Road, Lahore`.

---

## 7. Top 5 Inline Copy-Paste Fixes

Full deployable files are in `romofurnishers.com-audit/fixes/`.

### Fix 1 — Add showroom LocalBusiness/FurnitureStore schema (High impact, Low effort)

File: `fixes/01-organization-localbusiness-schema.jsonld`. Append the two `FurnitureStore` nodes and the Organization `department` references to the existing site-wide JSON-LD. Verified facts only: no hours, geo or prices are included.

```json
{
  "@type": "FurnitureStore",
  "@id": "https://www.romofurnishers.com/#showroom-lahore",
  "name": "ROMO Furnishers Lahore Showroom",
  "telephone": "+92 313 5288233",
  "parentOrganization": { "@id": "https://www.romofurnishers.com/#organization" },
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "143 Main Ferozpur Road, Opposite Wapda Hospital",
    "addressLocality": "Lahore",
    "addressCountry": "PK"
  }
}
```

### Fix 2 — Homepage and showroom meta descriptions (Medium impact, Low effort)

File: `fixes/04-titles-and-descriptions.csv`.

```text
HOME (158 chars):
Wholesale sofa & curtain fabric in Pakistan. Mosha Velvet CAT 105, 220 GSM, 36 shades. Velvet, sheer, chenille, jute, organza, suede. Stock: Lahore & Karachi.

SHOWROOM (147 chars):
Visit the ROMO Furnishers fabric showroom in Lahore and Karachi to inspect wholesale sofa, curtain and velvet fabrics, sample books and bulk stock.
```

### Fix 3 — Clean up the legacy Netlify footprint (High impact, Low effort, off-site)

1. On the `romo-furnishers.netlify.app` project, add 301 redirects from every indexed old URL to the matching page on `https://www.romofurnishers.com/` (for example `/about/` to `/about`, `/products/sofa-fabric/` to `/products/sofa`).
2. Request removal of the legacy URLs in Google Search Console and Bing Webmaster Tools.
3. Update Facebook, Instagram and TikTok bios to the live phone, email and addresses listed in `fixes/05-copy-and-offsite.md`.

### Fix 4 — Resolve the `/sofa-fabric-lahore` orphan (Medium impact, Low effort)

Either remove the route and 301 it to `/products/sofa`, or add it to `src/app/sitemap.ts` and link it from relevant pages. It currently returns HTTP 200 with a self-canonical and `index, follow` while being absent from the sitemap and all internal links.

### Fix 5 — Decide the curtain product canonical (Medium impact, Low effort)

`/products/curtains/mosha-velvet` canonicals to `/products/sofa/mosha-velvet` and is excluded from the sitemap. If curtain queries are a priority, make it self-canonical, add it to the sitemap, expand it past 300 words with unique curtain copy and link it from `/products/curtains`. Otherwise replace it with a 301 redirect.

---

## 8. Category Findings

### 8.1 Technical SEO — 84/100

**What works:** HTTPS enforced with one-hop 308 redirect; non-www redirects to www; TLS valid (63 days remaining); HSTS present; robots.txt allows crawling and declares AI crawler groups and sitemap; XML sitemap valid; unknown URLs return 404; complete crawl of 11 pages with 0 errors, 0 broken internal links, 0 redirect chains and 0 duplicate titles/descriptions/H1s.

**Findings**

| Severity | Finding | Evidence | Recommendation | Effort / Surface |
| --- | --- | --- | --- | --- |
| Medium | Legacy `/sofa-fabric-lahore` route is live, indexable and orphaned | HTTP 200, canonical self, robots index follow; not in sitemap.xml; no internal references in `src/` | Remove and 301 to `/products/sofa`; or add to sitemap and link it | Low / Codebase/CMS |
| Medium | `/products/curtains/mosha-velvet` canonicals to `/products/sofa/mosha-velvet` and is excluded from the sitemap | `page_checks` canonical_status = other; comment in `src/app/sitemap.ts` says primary product URLs only | Confirm intent; either self-canonical + sitemap + unique content, or 301 redirect | Low / Codebase/CMS |
| Low | Heading-level skips on 3 pages | `page_checks` flagged heading_level_skips = 1 on `/digital-catalog/105`, `/products/curtains`, `/products/sofa` | Re-level headings sequentially without changing visual style | Low / Codebase/CMS |
| Low | Security headers could be tightened | HSTS missing includeSubDomains/preload; CSP has unsafe-inline and unsafe-eval and no object-src; Permissions-Policy absent | Add includeSubDomains, Permissions-Policy and object-src 'none'; migrate CSP after testing | Medium / Hosting/DNS |

### 8.2 Content Quality — 75/100

**What works:** homepage `content_quality.py` score 94 with 0 filler and 0 AI-pattern scores; strong core word counts (home 680, about 317, contact 512, digital-catalog 458, digital-catalog/105 375, products/curtains 389, products/sofa 384, showroom 502, privacy-policy 906); verified product facts; clear B2B positioning; eight-plus fabric names promoted.

**Findings**

| Severity | Finding | Evidence | Recommendation | Effort / Surface |
| --- | --- | --- | --- | --- |
| High | Promoted fabrics lack dedicated content | Only Mosha Velvet has product/catalog pages; Sheer, Chenille, Jute, Organza, Self Textured Velvet, Suede, Double Mosha, Special Collection, Self Printed Mosha appear only in copy | Create fabric guides or pages with verified specs only | High / Codebase/CMS |
| Medium | Both Mosha Velvet product pages are thin | Crawl word counts: `/products/curtains/mosha-velvet` 247, `/products/sofa/mosha-velvet` 251 (below 300) | Expand each to 350-500 unique words with use cases and FAQs | Medium / Codebase/CMS |
| Medium | No pricing, MOQ or delivery guidance | Copy directs buyers to WhatsApp but explains no pricing factors, MOQ or dispatch terms | Add a short wholesale pricing and ordering guide from owner-confirmed terms | Low / Codebase/CMS |
| Medium | Limited trust and proof signals | No verified testimonials, years established, certifications or team details | Add only verifiable proof and trade references | Medium / Codebase/CMS |

### 8.3 On-Page SEO — 80/100

**What works:** all 11 pages unique titles (50-59 chars) and descriptions (136-166 chars); one H1 per page; self-referencing canonicals except the intentional curtain product canonical; zero empty or generic anchors; zero http links on HTTPS pages; `metadata_template.py` found 0 templated pages (site risk low).

**Findings**

| Severity | Finding | Evidence | Recommendation | Effort / Surface |
| --- | --- | --- | --- | --- |
| Medium | Homepage meta description too long | 166 characters (heuristic limit 160) | Use 158-character replacement in `fixes/04-titles-and-descriptions.csv` | Low / Codebase/CMS |
| Medium | Brand-led H1s on about, showroom and contact lack keywords | H1s: "The Fabric Behind Beautiful Interiors.", "The ROMO Flagship.", "Contact ROMO" | Keep brand phrases as eyebrow text and use descriptive H1s from `fixes/05-copy-and-offsite.md` | Low / Codebase/CMS |
| Medium | Money pages are least internally linked | Inlinks: `/products/curtains/mosha-velvet` 1, `/digital-catalog/105` 2, `/products/curtains` 2, `/products/sofa` 3 vs 10 for top pages | Add contextual internal links from home guide, price section, FAQ, about and catalog | Low / Codebase/CMS |
| Low | Showroom meta description slightly short | 136 characters vs 140-160 target | Use 147-character replacement | Low / Codebase/CMS |
| Low | Open Graph image missing on 10 of 11 pages | Only homepage defines `og:image` | Add a default 1200x630 `og:image` in root layout metadata | Low / Codebase/CMS |

### 8.4 Schema / Structured Data — 82/100

**What works:** 0 invalid JSON-LD blocks across 11 pages; Organization + WebSite site-wide with verified phone, email, sameAs, areaServed, knowsAbout and contactPoint; BreadcrumbList on all inner pages; FAQPage on home, digital-catalog, product category and product detail pages; Product schema on `/products/sofa/mosha-velvet`, `/products/curtains/mosha-velvet` and `/digital-catalog/105` with verified CAT 105, 220 GSM and 36-shade facts; AboutPage, ContactPage, CollectionPage and WebPage types matched to page roles.

**Findings**

| Severity | Finding | Evidence | Recommendation | Effort / Surface |
| --- | --- | --- | --- | --- |
| Medium | No LocalBusiness/FurnitureStore schema for the two showrooms | Organization schema has no address or department nodes; exact addresses already published on site | Deploy `fixes/01-organization-localbusiness-schema.jsonld`; add hours/geo only when confirmed | Low / Codebase/CMS |
| Low | Product schema has no offers/availability | Product JSON-LD omits offers because no price is published | Keep omitted unless pricing or availability is approved and published | Low / Codebase/CMS |

### 8.5 Performance (CWV) — 70/100

**What works:** `preload_check.py` score 75 with LCP preload candidate, `fetchpriority=high` and 3 preload hints; hero and key gallery images preloaded via HTTP Link headers; local mobile Lighthouse measured CLS 0; no bfcache blockers (no unload/beforeunload listeners, no no-store cache-control).

**Findings**

| Severity | Finding | Evidence | Recommendation | Effort / Surface |
| --- | --- | --- | --- | --- |
| Medium | No field Core Web Vitals data | CrUX/PSI/GSC/GA4 unavailable in this audit | Connect PSI API key and Search Console/CrUX and re-audit after 28 days | Low / Hosting/DNS |
| Low | No speculation rules or prerender hints | `preload_check.py` found 0 speculation rules and 0 prerender links | Add conservative speculation rules for top navigation paths and measure | Low / Codebase/CMS |

### 8.6 Images — 75/100

**What works:** 0 missing alt attributes on content images across all 11 pages; 0 control images missing alt; all images served through Next.js image optimization in WebP.

**Findings**

| Severity | Finding | Evidence | Recommendation | Effort / Surface |
| --- | --- | --- | --- | --- |
| Medium | Images lack width/height attributes in static HTML | 43 of 43 homepage images, 14 on `/about`, 11 on `/showroom`; lab mobile CLS measured 0 | Ensure Next.js Image width/height or aspect-ratio containers are set on content images | Low / Codebase/CMS |
| Medium | First content image is lazy-loaded | `page_checks.py` flagged the first main-content image on the homepage | Keep hero preload/fetchpriority high and set priority on the first content image | Low / Codebase/CMS |

### 8.7 Supplementary: Backlinks, Search Experience and Visual/Mobile

- **Backlinks:** not measured. No Bing Webmaster API key configured; the Common Crawl web graph lookup timed out. Treat as an open diagnostic, not a zero score.
- **Search experience:** intent is split between wholesale sourcing queries and local showroom discovery. Category, showroom and contact pages match intent; product pages are thinner than competitor listings and price queries are answered only with a WhatsApp instruction.
- **Visual/mobile above-the-fold:** desktop shows logo, navigation, search box, WhatsApp CTA and full-width hero sofa image; the H1 sits below the fold. Mobile shows logo, hamburger menu and hero image only; no visible headline, value proposition or CTA above the fold. Screenshots: `screenshots/www_romofurnishers_com_desktop.png` and `screenshots/www_romofurnishers_com_mobile.png`.
- **Accessibility:** `agent_ux_check.py` score 96/100; one input on the homepage lacks an accessible label or aria attribute.

---

## 9. Deliverables Index

| Artifact | Path |
| --- | --- |
| Structured audit data (validated PASS, 0 errors, 0 warnings) | `romofurnishers.com-audit/audit-data.json` |
| Action plan | `romofurnishers.com-audit/ACTION-PLAN.md` |
| Full report (this file) | `romofurnishers.com-audit/FULL-AUDIT-REPORT.md` |
| Specialist findings (Markdown + JSON) | `romofurnishers.com-audit/findings/` |
| Ready-to-paste fix kit | `romofurnishers.com-audit/fixes/` |
| Desktop and mobile screenshots | `romofurnishers.com-audit/screenshots/` |
| Raw crawl, page checks, headers, agentic and Lighthouse data | `romofurnishers.com-audit/raw/` |

**Note on data honesty:** no search volumes, keyword difficulty scores, ranking positions, field Core Web Vitals, backlink metrics or live assistant visibility scores are presented because they were not measured with an approved tool in this audit.
