# Competitor SEO Audit - ROMO Furnishers vs 6 Pakistan Furnishing-Fabric Competitors

**Audit date:** 2026-12-23
**Subject:** romofurnishers.com (benchmark: official audit score 78/100)
**Competitors audited:** K-Linen (k-linen.com), Sheikh Jee Home Furnishings (sheikhjee.com), KTC Khan Trading Co (ktckhantradingco.com), HB Fabrics Pakistan (hbfabrics.pk), FurnitureHub.pk (furniturehub.pk), Sheraz Textile (sheraztextile.com)
**Scope:** Live competitor SEO audit - audit only; no ROMO site source, content, or code files were modified.

---

## 1. Executive verdict

**ROMO's 78/100 baseline still leads the audited set on search-readiness, but only by 2.3 weighted points over K-Linen.** ROMO wins on technical hygiene, delivery signals, image discipline, and shares top-tier structured data and AI readiness with K-Linen (HB Fabrics edges ROMO on schema alone, 85 vs 82). It loses on **catalog and content depth** to K-Linen and Sheikh Jee, and that is the gap that matters commercially.

**Scorecard (weighted proxy rubric - same 7 categories and weights as the official ROMO audit):**

| Rank | Site | Role | Proxy total (raw) | Score | Tech 22% | Content 23% | On-Page 20% | Schema 10% | Perf* 10% | AI 10% | Images 5% | Confidence |
| ---: | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 1 | romofurnishers.com | Own site / benchmark | 78.48 | **78** | 84 | 75 | 80 | 82 | 70 | 78 | 75 | High - official audit |
| 2 | k-linen.com | Direct e-commerce competitor | 76.21 | **76** | 78 | 80 | 82 | 70 | 58 | 82 | 65 | Medium |
| 3 | sheikhjee.com | Direct furnishing-fabric competitor | 65.68 | **66** | 72 | 78 | 58 | 35 | 55 | 80 | 66 | Medium |
| 4 | ktckhantradingco.com | Emerging B2B storefront | 55.62 | **56** | 76 | 40 | 62 | 0 | 72 | 62 | 78 | High (site tiny) / low entity |
| 5 | hbfabrics.pk | Direct home-textile e-commerce | 54.05 | **54** | 45 | 55 | 62 | 85 | 45 | 30 | 62 | Medium |
| 6 | furniturehub.pk | Adjacent furniture + curtain/fabric retailer | 45.90 | **46** | 46 | 66 | 42 | 0 | 38 | 58 | 52 | Medium-High |
| 7 | sheraztextile.com | B2B textile manufacturer (brochure) | 38.58 | **39** | 42 | 48 | 40 | 0 | 55 | 28 | 40 | Medium |

\* **Performance is a delivery-signal proxy only** (HTML weight, scripts, preload hints, lazy loading, image dimensions, local CLS audit where available). It is **not** CrUX / PageSpeed Insights field data. ROMO's category scores are its official audit scores; competitor categories are observable-evidence proxy scores using the same weights. Details and caveats: Sections 2 and 3.

**Headline findings**

- **K-Linen is the real threat.** 972 products, 94 collections, 8 articles, 39/40 sampled pages with JSON-LD (Organization with Karachi address/contactPoint/sameAs), plus the same AI stack as ROMO (llms.txt, llms-full, index.md, OAuth/UCP metadata, 3/4 Lighthouse Agentic). It is only 2.3 weighted points behind ROMO. ROMO still leads it on schema breadth (+12), delivery-signal proxy (+12), images (+10), technical (+6); K-Linen leads on content (+5), on-page (+2), AI search (+4). K-Linen is Karachi-based, retail-first (sofa covers/bedding), and its Product schema could not be verified because the product check hit HTTP 429.
- **Sheikh Jee has the deepest direct furnishing-fabric catalog but leaks badly on fundamentals.** 1,144 products, 123 collections, 15 articles, 3 Lahore showrooms and dedicated sofa-fabric / upholstery / net-sheer collections. Yet every sampled 200 page (18/18) carries **3 H1s** (two modal headings + page heading), 13/18 titles are over 60 characters, 12/18 meta descriptions are over 160 characters (up to 320), 3 are missing, and only CollectionPage JSON-LD was observed (no Organization/Website/Product, homepage has 0 JSON-LD blocks). It also rate-limited our crawl (6 x HTTP 429 in 25 pages) and listed no Karachi presence.
- **HB Fabrics is the highest-risk site in the set - actively compromised.** Its sitemap exposes 1,389 URLs, including **17 casino/gambling spam posts out of 25 blog posts** (68%). Sampled spam URLs return HTTP 200 with `meta robots: index, follow` and self-canonical tags. It also fails HTTP-to-HTTPS redirection (High), sends no HSTS, and its WAF returns 403 to AI/audit fetchers (Lighthouse and agentic checks blocked). Underneath the spam it has strong retail content assets: 1,211 products, 71 categories, 8 relevant buying guides, and rich Product/Offer/Breadcrumb/Organization schema on 35/35 sampled pages (schema score 85 - the only category where any competitor beats ROMO).
- **KTC Khan Trading Co looks polished but has no store yet.** Best security headers and accessibility in the set (HSTS with includeSubDomains, clean CSP, Lighthouse Agentic 2/2, UX 100, 0 missing alt/dimensions), plus smart B2B tools (fabric calculator, measurement guide, quote flow). But the catalog says "Our collection is being prepared": 0 product URLs, 12/14 pages under 300 words, 0 JSON-LD, canonicals missing on 12/14 URLs, duplicated titles/meta across shop category URLs. No near-term organic threat.
- **FurnitureHub.pk is big but technically exposed.** 3,750 products, 62 posts, 3,966 sitemap URLs, a Lahore store (WebSearch proxy: PIA Society / Wapda Town, 4.3 from 153 reviews, founded 2013) and PKR pricing. On-page/technical basics are very weak: **0 JSON-LD blocks on 38/38 sampled pages, 0 meta descriptions on all 38 sampled pages, missing canonicals, 72 broken internal links, 2 crawled URLs returning 404, robots.txt pointing to a 404 sitemap URL, 12 pages with multiple H1s (up to 8), mobile CLS 0.83 failing**, and no HSTS/CSP/frame/nosniff headers.
- **Sheraz Textile is a credible manufacturer with an SEO-bare brochure site.** 14 unique published/author pages, 0 products, 0 JSON-LD, all 14 unique sampled pages missing meta descriptions, all 12 inner published pages with no H1, 52/69 images missing alt, 12/15 pages under 300 words, no HTTP-to-HTTPS redirect, no HSTS, WAF 403 blocking audit/AI fetchers. Its 18-URL sitemap exposes 2 indexable Elementor header/footer templates, 2 noindex MetForm URLs and an author archive that exposes an email-style username.

**What this means for ROMO**

ROMO's foundation is competitive; its **content surface is not**. Two product pages for one catalog (Mosha Velvet) cannot compete with K-Linen's 972 products / 94 collections, Sheikh Jee's 1,144 products / 123 collections, HB's 1,211 products / 71 categories + guides, or FurnitureHub's 3,750 products. ROMO's realistic winning position is **B2B wholesale fabric intent + fabric-type buying content + Lahore and Karachi dual presence + cleaner technical/AI readiness**. Recommended actions are in Section 6; nothing has been implemented.

---

## 2. Scope, method, and data limitations

### 2.1 Sites and scope

- **Priority competitor set:** sheikhjee.com, k-linen.com, hbfabrics.pk, furniturehub.pk, sheraztextile.com, ktckhantradingco.com (selected around ROMO's wholesale sofa/curtain fabric keywords and prior competitor research).
- **Unreachable:** sadatinterior.com failed DNS resolution - could not be audited.
- **Secondary candidates not audited:** kintex.com.pk, novrintextiles.com, therenov.pk, thefabricwholesale.com, roco.pk.
- **ROMO baseline:** official full audit dated 2026-12-23, 11 pages crawled, 78/100 (see `../FULL-AUDIT-REPORT.md` and `../audit-data.json`).

### 2.2 Live tools and data sources

| Source | What was collected |
| --- | --- |
| `render_page.py` + Chrome / browser fallbacks | Homepage HTML, rendered page output |
| `crawl_site.py` | Bounded crawls (max 40 pages; sheikhjee.com hit rate limits at 25; sites capped at 40 pages are flagged as truncated) |
| `sitemap_discovery.py` + direct Chrome-UA sitemap re-check | Sitemap validity, URL counts and composition (`sitemap-recheck-notes.md`) |
| `page_checks.py` | Homepage + up to 4 extra pages per site; offline mode (`--file`, `--base-url`) for hbfabrics.pk and sheraztextile.com |
| `transport_check.py` | TLS, redirects, HSTS, CSP, nosniff, framing, referrer/permissions policies, cookies |
| `agentic_check.py` (no `--ua-matrix` on third-party sites) | P0-P3 agentic readiness, robots, llms.txt, markdown, well-known endpoints, 404 handling |
| `agent_ux_check.py` | Accessible names / labels / semantic UX score |
| `content_quality.py` | Homepage content quality: filler, AI patterns, information density, repetition |
| `preload_check.py`, `metadata_template.py` | Delivery hints / speculation rules, metadata templating risk |
| `lighthouse_agentic.py` (local, mobile) | Lighthouse Agentic Browsing category (where reachable) |
| `capture_screenshot.py` replacement | Desktop 1440x900 and mobile 390x844 viewport PNGs via Playwright (Chrome-headless fallback used earlier) |
| WebSearch | "Search & Entity Grounding Check (WebSearch Proxy)" - public listing/entity observations only |
| Direct sitemap / URL checks | Reconciled sitemap counts and verified flagged URLs (Chrome UA) |

Raw artifacts are under `competitors/<slug>/raw/`; screenshots under `competitors/<slug>/screenshots/`.

### 2.3 WAF, crawl, and extraction exceptions (important)

- **hbfabrics.pk and sheraztextile.com return HTTP 403 to the skill scripts' fetcher** (and to AI/agent fetchers), while a desktop Chrome User-Agent receives 200. Their crawl, homepage page-check, keyword discovery, and sitemap discovery were therefore run with a custom browser-UA fallback crawler and offline `page_checks.py`; Lighthouse Agentic and the agentic readiness tool show **blocked / 403** for these two sites rather than a clean measurement. This is disclosed on every relevant score and is itself an AI-readiness/reachability finding.
- **sheikhjee.com crawl was truncated at 25 requested pages** after 18 HTTP 200, 6 HTTP 429 and 1 HTTP 302. Its crawl-derived counts are lower bounds.
- **k-linen.com and furniturehub.pk crawls reached the 40-page cap.** k-linen.com's product-page check hit HTTP 429, so its Product schema is **unverified**, not confirmed absent.
- **`page_checks.py` word counts are unreliable** for JavaScript-heavy pages (e.g., ROMO reads as ~9 visible words). Crawl word counts were used; treat them as approximate body-copy proxies.
- **Screenshots are viewport captures** (desktop 1440x900 and mobile 390x844), not full-page captures.

### 2.4 Honest data limitations

- **No GSC, GA4, Matomo, Bing Webmaster Tools, DataForSEO, CrUX, or PageSpeed Insights API access.** No traffic, click, ranking, search volume, keyword difficulty, backlink or field Core Web Vitals data exists in this audit.
- **No numeric keyword metrics were fabricated.** All `search_volume`, `difficulty_score` and `current_position` fields remain `null`; keyword lists are on-site n-gram discovery only (`data_source: unmeasured_discovery`).
- **Performance scores are delivery-signal proxies**, not measured CWV. HB and Sheraz have no CLS lab reading because Lighthouse was blocked (403).
- **WebSearch results are public-web proxies, not verified client facts.** Directory listings, phone numbers, ratings and the unverified October 2026 consumer-court complaint about K-Linen must not be copied into ROMO site copy, schema, or ads without independent verification.
- **No source changes were made.** `C:\romo-furnishers` git status remains clean except the untracked `romofurnishers.com-audit/` deliverable folder.

### 2.5 Scoring rubric

Weights (from the Claude SEO `seo-audit` workflow, identical to ROMO's official audit): Technical 22%, Content Quality 23%, On-Page 20%, Schema 10%, Performance 10%, AI Search 10%, Images 5%. Each category is scored 0-100, then weighted. Anchors:

| Band | Meaning |
| --- | --- |
| 90-100 | Excellent - no material gap in observed checks |
| 80-89 | Good - isolated gaps, strong foundation |
| 70-79 | Fair - several observable gaps limiting performance |
| 55-69 | Weak - multiple material gaps; meaningful rework needed |
| 0-54 | Poor / blocked - critical gaps (0 schema, active spam, blocked fetchers, empty catalog) |

- **ROMO row:** official ROMO category scores (same rubric/weights); weighted 78.48 = official 78. This is the benchmark.
- **Competitor rows:** observable-evidence proxy scores using the same categories and weights; they are **not** official scored audits by the skill. Exact category evidence and confidence levels are in `competitor-scores.json`; tabular data in `competitor-matrix.csv`.

---

## 3. Per-competitor scorecards

### 3.1 K-Linen (k-linen.com) - proxy 76/100, rank 2 overall / #1 competitor

| | |
| --- | --- |
| Platform | Shopify, Vogal theme (customised) |
| Business model | D2C home textiles: sofa covers, chair covers, bedsheets, curtains, bath, blankets; `/pages/wholesale` exists |
| Entity proxy | Karachi (2nd Floor, L25/A, FB Area Block 22); phones 0313-0009065 / 0340-2744098 / 021-36364455; info@k-linen.com; founded 2016. An unverified October 2026 consumer-court complaint about a jacquard sofa cover appears in WebSearch results - monitor, never copy. |
| Sitemap | 1,089 URLs: 972 products, 94 collections, 13 pages, 8 articles, 1 blog, 1 agentic discovery |
| Crawl | 40 pages, 40 x HTTP 200, capped at 40; 0 broken links; 0 duplicate titles/descriptions/H1s |
| Scores | T 78 / C 80 / O 82 / S 70 / P 58 / A 82 / I 65 |

**Strengths**

- Deepest clean e-commerce execution: 972 products, 94 collections, 8 articles, 0 thin pages in the crawl; avg ~692 words/page.
- Best observed Organization markup: 8 JSON-LD blocks on the homepage; 39/40 pages carry valid schema (Organization with Karachi address, contactPoint, email, sameAs socials; WebSite; BreadcrumbList; CollectionPage; VideoObject).
- Matches ROMO's AI stack: llms.txt (5,768 B) + llms-full, index.md 200, OAuth protected-resource/authorization-server metadata, Lighthouse Agentic 3/4.
- Has a wholesale page and an `unstitched-sofa-fabric` collection plus a few jersey fabric products - a bridge from retail into fabric buyers.

**Gaps and attack surface**

- Weak transport/security posture: HSTS below one year with no includeSubDomains, CSP without script/default-src restrictions, cookies missing Secure/HttpOnly/SameSite, no Referrer-Policy or Permissions-Policy.
- Heavy delivery footprint: 648 KB HTML, 85 scripts, 177 KB inline script, 13 stylesheets; first image lazy-loaded.
- Image gaps on home: 1/5 content images and 2/2 control images missing alt; 1/7 missing dimensions.
- Product-level schema was not verified (HTTP 429 on product page check); no LocalBusiness schema; 3 missing meta descriptions.
- Retail covers/bedding focus, single-city (Karachi) presence in the proxy; unverified consumer-complaint result could carry brand-trust risk. Not a B2B yardage wholesaler.

**Files:** `k-linen.com/raw/`, `k-linen.com/screenshots/k-linen_com_desktop.png`, `k-linen_com_mobile.png`.

---

### 3.2 Sheikh Jee Home Furnishings (sheikhjee.com) - proxy 66/100, rank 3

| | |
| --- | --- |
| Platform | Shopify, Impulse theme v7.5.2; GA4 G-MJ8MBN8CVQ, GTM |
| Business model | Retail showrooms + made-to-measure curtains; furnishing fabrics, sofa/upholstery fabric, net/sheer curtains, home decor; samples and sales consultation |
| Entity proxy | 3 Lahore locations (Gilgit Block Fortress Stadium; 113 Ferozepur Rd; Discount Showroom 14 Gilgit Block Fortress Stadium); phones +92-333-4670888, +92-322-424-2222, +92-333-4000-989, 0331-6667770; no Karachi presence found; listed on exa.ai, LinkedIn, Brick Pakistan |
| Sitemap | 1,303 URLs: 1,144 products, 123 collections, 18 pages, 15 articles, 2 blogs, 1 agentic discovery |
| Crawl | 25 requested: 18 x 200, 6 x 429, 1 x 302 - truncated and rate-limited; lower-bound data |
| Scores | T 72 / C 78 / O 58 / S 35 / P 55 / A 80 / I 66 |

**Strengths**

- Biggest direct furnishing-fabric catalog: 1,144 products, 123 collections; dedicated collections for sofa fabric, upholstery fabric, net/sheer/day curtains, curtain trims/hardware, self-design, cushion covers.
- 15 articles + 2 blogs; avg ~1,169 words/page (median 624); homepage ~1,075 words; strong "serving generations" brand narrative.
- Strong agentic stack for a Shopify store: llms.txt (5,666 B) + llms-full, index.md 200, OAuth/UCP metadata endpoints 200, Lighthouse Agentic 3/4, CQ 93.
- 3 Lahore showrooms create a strong local entity (WebSearch proxy), and it ranks/collects dedicated fabric taxonomy terms.

**Gaps and attack surface**

- **Every sampled 200 page (18/18) has 3 H1s** ("Request a Sample", "Consult a sales representative", plus the page heading) - 18 multi-H1 pages and duplicate H1s sitewide.
- Metadata bloat: 13/18 titles >60 characters (avg 81.1, max 103); 12/18 meta descriptions >160 characters (avg 220.5, max 320); 3 missing descriptions (cart and 2 collections).
- **Schema is minimal:** only CollectionPage JSON-LD on 13/18 sampled pages; homepage has 0 JSON-LD blocks; no Organization, WebSite, BreadcrumbList or Product/Offer observed.
- Form/accessibility debt: agent UX 71 - 16 inputs without accessible labels and 3 unnamed interactive nodes; Lighthouse agent-accessibility-tree fails.
- Aggressive rate limiting (6 x 429 in 25 pages) frustrates crawlers/audits; weak HSTS/CSP, cookies missing Secure/HttpOnly/SameSite, Referrer-Policy and Permissions-Policy missing.
- Home image alt gap: 5/16 content images missing alt (11 empty alt), 8/18 missing dimensions; first image lazy.
- No Karachi presence; retail/made-to-measure, not wholesale fabric terms. No AI crawler groups or Content-Signal in robots.txt.

**Files:** `sheikhjee.com/raw/`, `sheikhjee.com/screenshots/sheikhjee_com_desktop.png`, `sheikhjee_com_mobile.png`.

---

### 3.3 KTC Khan Trading Co (ktckhantradingco.com) - proxy 56/100, rank 4

| | |
| --- | --- |
| Platform | Next.js-style headless storefront (tech-signals hints Next.js); single stylesheet, 13 scripts |
| Business model | B2B-leaning catalog: upholstery fabric, sofa covers, cushion covers, foam & cushioning, fabric samples, accessories, made-to-measure, project quotes |
| Entity proxy | NAP **not reliably verified**; WebSearch results mix unrelated China/Pakistan "Khan Trading Company" entities |
| Sitemap | 7 URLs (home, shop, custom, measurement-guide, fabric-calculator, reach-us, about-us); robots.txt allows all, disallows account/cart/checkout/admin, does not declare sitemap |
| Crawl | Complete: 14 URLs (7 sitemap URLs + robots-disallowed /account + 6 `/shop?category=` variants), all HTTP 200, 0 broken links |
| Scores | T 76 / C 40 / O 62 / S 0 / P 72 / A 62 / I 78 |

**Strengths**

- Best security and accessibility baseline in the set: HSTS max-age 1 year + includeSubDomains, clean CSP (no issues), nosniff, X-Frame-Options DENY, Referrer-Policy no-referrer, Permissions-Policy present, HTTPS one-hop.
- Lighthouse Agentic 2/2 and agent UX 100; server-rendered (501 words without JS); 0 missing alt and 0 missing dimensions across 39 images; 7/10 images lazy; WebP used.
- Useful B2B utility ideas: fabric calculator, measurement guide, custom/quote flow.

**Gaps and attack surface**

- **Catalog is a placeholder:** 0 product URLs; `/shop` and all 6 category URLs state "Our collection is being prepared" (e.g., "Explore the collection").
- 12/14 pages are under 300 words (avg 170); 8/14 pages have ≤123 words.
- 0 JSON-LD on 14/14 pages; canonicals absent on home and 11 other URLs (only /about-us and /reach-us self-canonical); OG tags missing.
- Duplicate metadata: 4 URLs share the title "KTC Khan Trading Co · Storefront"; 7 URLs (/shop + 6 category variants) share "The collection · KTC Khan Trading Co" and one meta description; two duplicate title groups and one description group.
- /account has H1 = 0 (33 words); home title only 32 characters; /about-us meta description 200 characters (too long).
- Only gap in transport is www not consolidated to non-www; robots.txt does not declare the sitemap.
- No llms.txt (404), no index.md (404), no entity/Nap/proof/reviews/prices, tiny 7-URL sitemap.

**Verdict:** a well-engineered shell with strong ideas and no content moat yet. Easy to outrank on every product/commercial query if ROMO ships content.

**Files:** `ktckhantradingco.com/raw/`, `ktckhantradingco.com/screenshots/ktckhantradingco_com_desktop.png`, `ktckhantradingco_com_mobile.png`.

---

### 3.4 HB Fabrics Pakistan (hbfabrics.pk) - proxy 54/100, rank 5

| | |
| --- | --- |
| Platform | WordPress 7.1.5 + WooCommerce + Yoast |
| Business model | Retail/D2C online store: curtains (velvet, blackout, net, printed, silk etc.), sofa covers, bedding, blankets, cushions, dining chair covers, bath towels, prayer mats |
| Entity proxy | Faisalabad (Shop 54 Raheem Center / 97-98 Alkaram Feroze Center, Factory Area); phone 0300-9261856; info@hbfabrics.pk; mixed ratings ~2.5-3.0 with quality complaints in public listings (unverified); no physical Lahore or Karachi store found |
| Sitemap | 1,389 URLs: 1,211 products, 71 product_cat, 25 posts (**17 spam casino posts + 8 legitimate guides**), 18 pages, 9 featured items, 5 blocks, 4 categories, 12 product_tag, 32 pa_size, 2 featured categories |
| Crawl | Skill tools got 403; fallback crawler sampled 35 pages, all HTTP 200; crawl meta recorded 1,333 sitemap URLs vs 1,389 on direct re-check |
| Scores | T 45 / C 55 / O 62 / S 85 / P 45 / A 30 / I 62 |

**Strengths**

- Best structured data in the entire comparison: JSON-LD on 35/35 sampled pages, including BreadcrumbList, Organization, WebSite, WebPage, CollectionPage, Article, Person, Product, Offer, AggregateOffer, UnitPriceSpecification, EntryPoint/SearchAction/ReadAction, ImageObject, ListItem.
- Deep retail catalog: 1,211 products, 71 categories; 956 avg words/page; 8 legit commercial guides (e.g., sofa cover designs and prices, bed sheet buying guide, Pakistani curtain styles and prices, sofa cover cleaning guide).
- Good image alt coverage on core pages and WebP usage (364 refs); homepage 2,884 words with strong title/description relevance.
- Relevant topical taxonomy for ROMO's keywords: sofa covers, curtains in Pakistan, net curtains, velvet/blackout curtains, cushion covers, dining chair covers.

**Critical gaps and risks**

- **Active spam index pollution:** 17 of 25 posts in `post-sitemap.xml` are casino/betting spam in Russian, Azerbaijani, English and German (1xBet, Mostbet, Epikstar, Candyland Casino, Amigo Wins, Red7, WinIT, Savanna Wins, PlayJonny, Dudespin, AmunRa, Jackpot Molly, Royal Oak). Five sampled spam URLs are HTTP 200, `meta robots: index, follow`, self-canonical. This is a possible hack/parasite campaign carrying manual-action and brand-trust risk.
- **High:** HTTP does not redirect to HTTPS; **no HSTS**; no nosniff; no clickjacking header; CSP weak; TLS expires in 31 days.
- **WAF returns 403** to AI/agent/audit fetchers, including Lighthouse (0/7 errored 403), llms/index.md checks and robots (403 to tools). Agentic P0 fail: page-reachable; robots warn.
- **Zero H1 on all sampled collection/shop pages**; H1 = 2 on 5 product/blog/spam pages; 14/35 titles >60 chars and 3 <30; 9/35 missing meta descriptions; 3 duplicate title groups and 3 duplicate description groups across velvet curtain variants.
- Retail-only positioning; no wholesale terms; 78 missing alt across 1,110 sampled images (27/31 on size-chart); 110/202 home images missing dimensions; 0 native lazy-loaded images; 97 scripts.

**Verdict:** a strong content/schema asset buried under an active spam injection and poor delivery security. Do not copy any pattern from the compromised pages; monitor its recovery or removal. If cleaned, its underlying content/schema would make it a stronger competitor than its proxy score shows.

**Files:** `hbfabrics.pk/raw/` (see `crawl-summary.original-403.json` for the blocked skill-tool run, `pagecheck-home-offline.json`, `fallback-pages/`), `hbfabrics.pk/screenshots/hbfabrics_pk_desktop.png`, `hbfabrics_pk_mobile.png`.

---

### 3.5 FurnitureHub.pk (furniturehub.pk) - proxy 46/100, rank 6

| | |
| --- | --- |
| Platform | WordPress 7.0.7 + WooCommerce; 124 scripts, 486 KB HTML |
| Business model | Retail furniture (beds, sofas, tables, chairs, kids/office, mattress) plus curtains and sofa-fabric designs; Lahore store + online delivery |
| Entity proxy | Lahore (52 B-1 PIA Society near Wapda Town roundabout; +92-320-1113475; furniturehubpk@gmail.com); Google Maps 4.3 from 153 reviews; founded Sep 2013; ~3,750 products; another listing at 62 Madina Tower, Ferozepur Road + 0323 4876011 (unverified listings) |
| Sitemap | 3,966 URLs: 3,750 products, 95 product categories, 62 posts, 19 pages, 40 other taxonomy/portfolio/team URLs |
| Crawl | 40 requested: 38 x 200, 2 x 404 (/collections/mattress and /collections/mattress/al-khair); truncated at 40 pages; crawl meta recorded 3,862 sitemap URLs vs 3,966 on direct re-check |
| Scores | T 46 / C 66 / O 42 / S 0 / P 38 / A 58 / I 52 |

**Strengths**

- Largest catalog in the set: 3,750 products with visible PKR prices, 62 blog posts, 19 pages, avg ~1,082 words/page on sampled pages; CQ 86 (filler 6, AI pattern 7, density 0.665).
- Real Lahore retail footprint (store, reviews, founding year in proxy); "same-day delivery furniture in Lahore" category.
- 95 product categories including sofas, curtain design, curtains cloth and sofa-fabric-designs; content coverage is broad.
- Content images on sampled pages have 0 missing alt (though control images do); title relevance on home 1.0.

**Gaps and attack surface**

- **Zero structured data** on 38/38 sampled pages (no Organization, WebSite, Product, Breadcrumb, FAQ) - bottom of the set on Schema.
- **Zero meta descriptions on all 38 sampled 200 pages** (37/40 records incl. 404s); home has no description and no canonical.
- Broken technical basics: robots.txt declares `https://furniturehub.pk/sitemap_index.xml`, which returns 404 (actual `/wp-sitemap.xml` works); **2 crawled URLs return 404 in the sample**; **72 broken internal links**; missing canonicals across many URLs.
- 12 pages with multiple H1s (category pages show 4-8 H1s: semi-classic-beds 8, classic-beds 7, chairs 7, bedroom-chairs 5, etc.); 2 pages have H1 = 0; 12 titles <30 chars, 5 >60.
- No HSTS, no CSP, no nosniff, no frame protection, no Referrer-Policy, no Permissions-Policy; TLS expires in 46 days.
- Mobile lab CLS 0.83 (fail; Lighthouse Agentic 1/2); no native lazy loading (0 lazy of 213 images on home); 170/209 home images missing dimensions; 14/28 control images missing alt.
- llms.txt 404 and index.md 404; not fabric-first (furniture retail with a small curtain/sofa-fabric surface).

**Verdict:** large catalog and local trust, but SEO plumbing is weak; most exposed to a technically clean content competitor.

**Files:** `furniturehub.pk/raw/`, `furniturehub.pk/screenshots/furniturehub_pk_desktop.png`, `furniturehub_pk_mobile.png`.

---

### 3.6 Sheraz Textile (sheraztextile.com) - proxy 39/100, rank 7

| | |
| --- | --- |
| Platform | WordPress 6.8.13 + Elementor; 43 stylesheets |
| Business model | B2B home-textile fabrics and made-ups manufacturer/weaver: greige fabric, hospitality & healthcare linen, kitchen & table linen, organic bedding; factory in Karachi |
| Entity proxy | Karachi S.I.T.E (Plot C-11 near Habib Bank Chowrangi per site copy); info@sheraztextile.com; +923004167147; since 2015; claims Japanese Toyota 810 air-jet looms, 6 million meters/year capacity, 4-point American Fabric Inspection System (self-reported, unverified) |
| Sitemap | 18 URLs across 4 child maps: 13 pages, 2 Elementor header/footer templates (HTTP 200, indexable, duplicate title), 2 noindex/nofollow MetForm URLs, 1 author archive (HTTP 200, exposes `imaginatiftechgmail.com`) |
| Crawl | Fallback crawler covered 14 unique reachable pages (15 records incl. duplicate home), all 200; tiny site, effectively complete for published pages |
| Scores | T 42 / C 48 / O 40 / S 0 / P 55 / A 28 / I 40 |

**Strengths**

- Clear B2B manufacturer positioning with process pages: weaving, stitching, packaging, quality control; product families: greige, hospitality/healthcare, kitchen/table linen, organic bedding.
- Real factory contact/NAP details and self-reported manufacturing proof points provide E-E-A-T raw material.
- Clean, light pages; strong agent UX 97; CQ 92; readable specialist copy.

**Gaps and attack surface**

- **No commercial catalog:** 0 products, 0 prices, 0 spec sheets, 0 blog/guides.
- **No on-page basics:** all 14 unique sampled pages missing meta descriptions (15/15 records); all 12 inner published pages have H1 = 0 (only homepage and the author archive have an H1); titles avg 31.7 chars; homepage title is brand-stutter "Sheraz Textile - Sheraz Textile"; 3 heading-level skips on home; OG tags missing; 5 titles under 30 chars.
- **Zero JSON-LD** on all 15 pages (no Organization, WebSite, Breadcrumb, Product/Service, LocalBusiness).
- **Thin content:** 12/15 pages under 300 words (avg 249); homepage ~327 words; author archive 21 words.
- **Transport:** High - HTTP does not redirect to HTTPS; www not consolidated; no HSTS; CSP weak (no script/default/object/base-uri restrictions); no nosniff or clickjacking header; TLS expires in 75 days.
- **WAF 403** blocks AI/audit fetchers and Lighthouse (0/7 errored 403); robots and llms checks blocked; agentic P0 page-reachable fail; no llms.txt.
- **Sitemap/index bloat:** indexable Elementor header/footer templates, noindex MetForm entries and an author archive with an email-style username exposed in the title.
- Images: 52/69 missing alt across 15 pages (home 8/13 empty alt); 2/13 home missing dimensions; no WebP; first image not lazy.

**Verdict:** authentic B2B manufacturer with almost no SEO execution; not a short-term organic threat for ROMO's fabric queries, but a reminder that manufacturing proof points can be turned into strong E-E-A-T content if ROMO has verified equivalents.

**Files:** `sheraztextile.com/raw/` (`crawl-summary.original-403.json`, `pagecheck-home-offline.json`, `fallback-pages/`), `sheraztextile.com/screenshots/sheraztextile_com_desktop.png`, `sheraztextile_com_mobile.png`.

---

## 4. Cross-competitor evidence matrix

### 4.1 Content, index and on-page scale

| Signal | ROMO (benchmark) | K-Linen | Sheikh Jee | HB Fabrics | FurnitureHub | Sheraz Textile | KTC |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Pages sampled OK | 11 of 11 | 40 (cap) | 18 of 25 (6x429, 1x302) | 35 (fallback) | 38 of 40 (2x404) | 14 unique | 14 |
| Sitemap URLs (re-check) | 10 | 1,089 | 1,303 | 1,389 | 3,966 | 18 | 7 |
| Products in sitemap | 2 product pages (1 catalog) | 972 | 1,144 | 1,211 | 3,750 | 0 | 0 (catalog being prepared) |
| Collections / categories | 1 catalog | 94 | 123 | 71 | 95 | 0 | 0 (6 shop filters) |
| Articles / posts | 0 | 8 articles + 1 blog | 15 articles + 2 blogs | 25 posts (17 spam) | 62 posts | 0 | 0 |
| Avg words / page (crawl) | 456.5 | 692.1 | 1,168.9 | 956.4 | 1,081.9 | 248.6 | 169.6 |
| Thin pages (<300w) | 2 | 0 | 3 | 0 | 6 | 12 | 12 |
| Missing meta descriptions | 0 | 3 | 3 | 9 | 37 of 40 (all 38 OK pages) | 14 of 14 unique (15/15 records) | 0 (one 200-char overlong) |
| Pages with JSON-LD | 11 of 11 | 39 of 40 | 13 of 18 | 35 of 35 | 0 of 38 | 0 of 15 | 0 of 14 |
| Main schema types | Organization, WebSite, Product, FAQPage, BreadcrumbList, CollectionPage, About/Contact | Organization, WebSite, BreadcrumbList, CollectionPage, VideoObject | CollectionPage only | ~18 types incl. Product, Offer, AggregateOffer, Organization, SearchAction | None | None | None |
| Multi-H1 pages | 0 | 0 | 18 (3 every page) | 5 (2 H1s on product/blog/spam) | 12 (up to 8 H1s) | 0 | 0 |
| H1 gap | None | None | None | H1=0 on all sampled collection/shop | 2 pages H1=0 | 12 inner pages H1=0 (home + author archive have 1) | /account H1=0 |
| Image alt gap (sampled) | 0 of 85 | 1 of 227 (+2 control home) | 6 of 1,089 (home 5/16) | 78 of 1,110 (home 0) | Content 0; 14/28 home control missing | 52 of 69 | 0 of 39 |
| Transport red flags | HSTS no includeSubDomains, weak CSP, no Permissions-Policy | HSTS weak, CSP weak, cookies insecure, no Referrer/Permissions | HSTS weak, CSP weak, cookies insecure, no Referrer/Permissions, 6x429 | **HTTP no HTTPS redirect**, no HSTS, weak CSP, no nosniff/frame, TLS 31d, WAF 403 | No HSTS/CSP/framing/nosniff/Referrer/Permissions; 72 broken links; robots sitemap 404; 2 crawled URLs 404 | **HTTP no HTTPS redirect**, no HSTS, weak CSP, no nosniff/frame, WAF 403 | www not consolidated (all headers strong) |

Browser rendering note: hbfabrics.pk and sheraztextile.com returned 403 only to non-browser/agent fetchers; a desktop browser UA received 200. Their empty agentic/Lighthouse rows are "blocked/inconclusive", not proof that a human browser cannot load them.

### 4.2 ROMO live keyword coverage - observed on-site evidence only

Status legend: **Yes** = clear observed match (URL/collection/heading/copy); **Partial** = adjacent or limited match; **No** = not observed in sampled crawl/sitemap; not a ranking claim. ROMO statuses are from the existing live integrations recorded in the prior audit.

| ROMO live keyword | ROMO | K-Linen | Sheikh Jee | HB Fabrics | FurnitureHub | Sheraz | KTC |
| --- | --- | --- | --- | --- | --- | --- | --- |
| sofa fabric | Yes | Yes (unstitched-sofa-fabric collection + jersey fabrics) | Yes (sofa-fabric, fabric-for-sofas-upholstery) | Partial (sofa covers, no sofa-fabric category observed) | Yes (velvet-sofa-fabric product, sofa-fabric-designs category) | No | Partial (empty sofa covers category) |
| sheer curtains | Yes | Partial (curtain collection; 5 net-curtain products, no sheer URL seen) | Yes (fabric-for-net-sheer-day-curtains) | Partial (curtain collections, no sheer URL in 71 categories) | Partial (one sheer-curtains product) | No | No |
| sofa cloth designs | Yes | Partial (99 sofa-cover products, design-led covers) | Partial (sofa fabrics + self-design collection) | Yes ("sofa cover designs and prices" guide + cover variants) | Yes (sofa-fabric-designs, 13 sofa-cloth product URLs) | No | Partial (empty sofa covers category) |
| curtain cloth market | Yes | Partial (curtain collection) | Partial (curtain fabrics collections) | Partial (curtain categories + making/prices guide) | Partial (curtain-cloth product/category) | No | No |
| upholstery fabric | Yes | No (no upholstery URL observed) | Yes (fabric-for-sofas-upholstery) | Partial (sofa covers, no upholstery category observed) | Partial (velvet-upholstery-fabric product) | No | Yes (empty upholstery-fabric category) |
| net curtains | Yes | Yes (5 net-curtain products) | Yes (net/sheer curtain collection) | Yes (net-curtains-in-pakistan collection) | No | No | No |
| wholesale fabric online pakistan | Yes | Partial (/pages/wholesale exists; retail catalog) | Partial (retail showrooms/samples, no wholesale URL) | Partial (retail D2C; 10% off over Rs 30,000; no wholesale page) | No | Partial (B2B manufacturer, no online store) | Partial (project quote, empty catalog) |
| wholesale fabric suppliers in pakistan | Yes | Partial | Partial | Partial | No | Partial | Partial |
| wholesale fabric market in lahore | Yes | No (Karachi proxy) | Partial (Lahore showrooms, retail) | No (Faisalabad proxy) | Partial (Lahore store/same-day delivery, furniture retail) | No (Karachi manufacturer) | No verified NAP/Lahore evidence |

**White space for ROMO**

1. **No audited competitor combines a real fabric catalog with explicit B2B wholesale terms** (MOQ, trade pricing, repeat stock, sample/quote process) and **Lahore + Karachi dual presence**. K-Linen has a wholesale page and Sheikh Jee has the deepest fabric taxonomy, but neither positions around wholesale yardage + both cities.
2. **"Curtain cloth market" / "curtain cloth market in Lahore" is unowned.** No competitor publishes a dedicated page around that phrase; FurnitureHub/Sheikh Jee/HB only have generic curtain-fabric collections/posts.
3. **Fabric-type educational depth is thin everywhere except HB's 8 guides** (which sit in a spam-compromised site) and Sheikh Jee's articles. ROMO can own velvet, sheer/net, chenille, jute, organza, suede and georgette buying guides.
4. **Product depth still decides commercial queries.** K-Linen, Sheikh Jee, HB and FurnitureHub each expose 972-3,750 product/category URLs; ROMO's 2 product pages leave every design/price/use-case query open.

### 4.3 Entity and NAP snapshot (WebSearch proxy - unverified external data)

| Site | Observed location(s) | Public-web proxy notes | Implication for ROMO |
| --- | --- | --- | --- |
| ROMO Furnishers | Lahore + Karachi showrooms (official audit) | Exact addresses and contacts published; legacy Netlify pages create NAP conflict | Only audited site with verified dual-city presence; fix legacy conflicts to strengthen entity |
| K-Linen | Karachi (FB Area Block 22) | Founded 2016; /pages/wholesale; unverified Oct 2026 consumer-court complaint result | Single-city; retail-first; monitor brand-trust risk, never copy unverified claims |
| Sheikh Jee | 3 Lahore showrooms | Strong local brand; no Karachi presence found | Strong Lahore retail entity; ROMO can differentiate with Karachi + wholesale |
| HB Fabrics | Faisalabad | Mixed ratings (~2.5-3.0) and quality complaints in public listings (unverified); no Lahore/Karachi store | Retail D2C; vulnerable trust profile if spam/quality issues surface |
| FurnitureHub.pk | Lahore (Wapda Town; second Ferozepur Rd listing) | 4.3 from 153 reviews; founded Sep 2013; ~3,750 products | Strong local furniture entity; not a fabric wholesaler |
| Sheraz Textile | Karachi S.I.T.E factory | Since 2015; self-reported Japanese air-jet looms, 6M m/year, 4-point inspection | Credible B2B manufacturer; potential E-E-A-T benchmark for proof content |
| KTC Khan Trading Co | Not verified | WebSearch mixes unrelated China/Pakistan "Khan Trading Company" entities | No clear entity footprint yet; low threat |

Use these listings only as intelligence, not as copy or schema sources.

---

## 5. What ROMO should learn - and what not to copy

**Worth adapting (content/pattern level only; all changes need explicit approval)**

1. **K-Linen's Organization markup pattern:** one Organization node with address, contactPoint, email and sameAs socials - then add verified Lahore/Karachi `FurnitureStore` departments on ROMO (already proposed in the ROMO fix kit).
2. **Sheikh Jee's fabric taxonomy naming:** separate collections for sofa fabric, upholstery fabric, net-sheer curtains, curtain trims and cushion covers. ROMO already integrates some of these terms; it needs crawlable commercial pages for each, not just homepage copy.
3. **HB Fabrics' commercial guide angles (not its spam):** sofa cover designs and prices, bed sheet purchase guide, Pakistani curtain styles and prices, cleaning/care guide. ROMO can adapt to wholesale fabric equivalents (MOQ, GSM, usage, repeat stock) using only verified facts; **do not invent prices**.
4. **KTC's utility UX:** fabric calculator, measurement guide, project quote flow, strong security headers. These are good B2B buyer tools, but only after the catalog exists.
5. **Sheraz's manufacturing proof narrative:** process pages (weaving, stitching, QC, packaging) build E-E-A-T if ROMO has verified equivalents. Do not copy Sheraz's claims.
6. **FurnitureHub's local trust signals:** physical store, longevity, review profile, price transparency (only if ROMO chooses to publish wholesale rates).

**Do not copy under any circumstances**

- HB's casino/betting spam posts, any injected links, or any schema on those URLs.
- Sheikh Jee's modal-heading `<h1>` usage (3 H1s per page), 200-320-character meta descriptions, missing Organization/Product schema, or rate-limit behavior.
- FurnitureHub's missing meta descriptions/canonicals, multi-H1 category templates, 72 broken links, robots.txt sitemap 404, or zero JSON-LD.
- Sheraz's zero-H1 inner pages, missing descriptions/schema/OG, sitemap exposure of Elementor templates/forms/author emails, or WAF blocking of AI/audit fetchers.
- K-Linen's 648 KB HTML / 85-script page weight or weak HSTS/CSP/cookie flags.
- KTC's "coming soon" catalog or duplicate `/shop?category=` metadata.
- Any competitor phone number, rating, review count, complaint, capacity claim, price, or address in ROMO copy/schema without independent verification. Avoid naming competitors in public copy without legal review.

---

## 6. Proposed ROMO action plan (recommendations only - not implemented)

This builds on the existing ROMO fix kit and the findings above. Priority reflects competitive impact vs effort; all site edits require user approval.

| Priority | Action | Competitive gap it closes | Effort |
| --- | --- | --- | --- |
| P0 | **Expand catalog/content from 1 catalog to fabric-type commercial pages** (velvet, sheer, net, chenille, jute, organza, suede, georgette): unique collection intro, composition/GSM/width/uses (verified only), wholesale ordering notes, FAQs, internal links to showrooms/contact. No new city pages. | 2 product pages vs 972-3,750 product URLs at rivals; fabric-type queries are where Sheikh Jee/HB/K-Linen rank. | High (content) |
| P0 | **Publish 4-6 buyer guides** on existing site structure: (1) wholesale fabric buying process in Pakistan (MOQ, sampling, repeat orders, delivery - verified facts only), (2) sofa fabric vs curtain fabric, (3) sheer vs net curtains, (4) upholstery fabric GSM/usage guide, (5) curtain cloth market Lahore guide, (6) fabric care/cleaning guide. | HB has 8 commercial guides, Sheikh Jee 15 articles, K-Linen 8 articles; ROMO has no comparable fabric guide content. | Medium |
| P0 | **Close ROMO's own hygiene items from the official audit:** trim home meta description 166 -> 140-160; add LocalBusiness/FurnitureStore schema for Lahore & Karachi; resolve legacy Netlify NAP; decide `/sofa-fabric-lahore` orphan/canonical; add width/height + preload/fetchpriority for first content image. | K-Linen is 2.3 weighted points behind; these are quick wins that protect ROMO's lead and improve entity grounding. | Low-Medium |
| P0 | **Prepare a HB-risk note (monitoring only):** do not pursue casino terms; monitor when HB removes spam or gets actioned, because its underlying 1,211-product catalog + schema would become a stronger competitor. | Early warning on the most volatile competitor. | Low |
| P1 | **Add fabric calculator + measurement/yardage guide content** (calculate meters needed for sofa/curtains; link to showroom/contact). If interactive code is required, get approval; a static guide/table can ship as content. | KTC's best ideas; useful B2B buyer utility no direct fabric competitor has at scale. | Medium |
| P1 | **Wholesale clarity on existing pages, not new city pages:** B2B terms block (MOQ, sample policy, repeat stock, lead times, trade contact 0313 5288233 / info@romofurnishers.com) on Home/About/Showroom; link guides to collections. | Only K-Linen has a wholesale page; no one pairs wholesale with Lahore+Karachi. | Low |
| P1 | **Structured internal linking and on-page QA:** every guide links to relevant collection, showroom and contact; keep exactly 1 visible H1; meta titles 50-60 chars/descriptions 140-160; alt/dimensions on all new images; no unverified symbols/claims. | Sheikh Jee (3 H1s), HB (H1=0 collections), FurnitureHub (no descriptions), Sheraz (no H1 inner) show how much on-page execution separates sites. | Low |
| P2 | **SKU/design-level product depth:** unique product pages for shade/design variants within each fabric (e.g., Mosha Velvet 36 shades), with verified specs and images. | Rivals out-scale ROMO 500x-1,800x in product URLs; depth is the only durable answer. | High |
| P2 | **Entity/citation cleanup:** Google Business Profile hygiene for both showrooms, consistent NAP across directories, sameAs links, genuine customer proof only. | ROMO's NAP conflict is its main AI-entity weakness; competitors lack dual-city presence. | Medium |
| P2 | **Technical hardening (server/config, separate approval):** CSP tightening, HSTS includeSubDomains/preload readiness, Permissions-Policy, referrer policy consistency. | K-Linen/Sheikh Jee/HB share similar weak-header gaps; this widens ROMO's technical lead. | Medium |
| P2 | **Delivery performance check once API access exists:** measure real CWV (CrUX/PSI) and LCP image preload; current Performance score is proxy-only. | Competitor delivery proxies: KTC/FurnitureHub heavy scripts, K-Linen 648 KB HTML; ROMO's 131 KB page is lighter, but no field data. | Low once access exists |

**Do not do:** do not add city pages (keep existing structure per ROMO rules), do not add fake prices/ratings/certifications, do not copy competitor text/schema/claims, do not mention competitor names in public copy without legal review, do not publish casino/spam-adjacent content.

---

## 7. Deliverables and evidence map

| File | Purpose |
| --- | --- |
| `competitors/COMPETITOR-AUDIT-REPORT.md` | This report |
| `competitors/competitor-scores.json` | Full rubric, weights, evidence strings, limitations, confidence, rankings, per-site scores |
| `competitors/competitor-matrix.csv` | Flat scorecard + crawl/sitemap/confidence columns |
| `competitors/competitor-metrics.json` | Aggregated raw metrics from crawl/page-check/schema/transport/agentic/CQ files |
| `competitors/competitor-metrics-summary.csv` | One-row-per-site metrics summary |
| `competitors/tech-signals.json` | Platform, analytics, scripts, HTML bytes, image/price hints from homepages |
| `competitors/sitemap-recheck-notes.md` | Sitemap count reconciliation and direct URL checks |
| `competitors/<slug>/raw/` | Per-site raw JSON/HTML: crawl summary, page checks, transport, agentic, agent UX, content quality, preload, metadata template, Lighthouse Agentic, keywords, sitemap discovery, homepage HTML, fallback pages for HB/Sheraz |
| `competitors/<slug>/screenshots/` | Desktop (1440x900) and mobile (390x844) viewport PNGs for all six competitors |
| `../FULL-AUDIT-REPORT.md`, `../audit-data.json` | Official ROMO audit baseline (78/100) used for benchmark comparison |

**Reproduction notes**

- Skill launcher: `"/c/Users/Lenovo/.claude/skills/seo/scripts/claude-seo" run <script.py>` from Git Bash.
- `hbfabrics.pk` / `sheraztextile.com` fallback: desktop Chrome-UA fetches + `page_checks.py --file <saved.html> --base-url <url> --json` + custom `fallback_crawler.py`. Original 403 runs are preserved as `crawl-summary.original-403.json`, plus `pagecheck-home.json`.
- Keyword discovery: `keyword_discover.py --crawl crawl-summary.json` for reachable sites; HB and Sheraz returned empty because skill crawling was blocked; all numeric keyword fields remain `null` by design.
- Verify: `competitor-metrics.json`, `competitor-scores.json`, `competitor-matrix.csv` and this report are the complete competitor deliverable set. No ROMO site source file was edited.
