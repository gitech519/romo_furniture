# Technical SEO Findings - ROMO Furnishers

Audit date: 2026-12-23 | Score: 84/100 | Weight: 22%

## What works
- HTTPS is enforced: http-to-https 308 in one hop and non-www redirects to www
- TLS certificate valid (Let's Encrypt, 63 days remaining), HSTS present with max-age=63072000
- robots.txt returns 200, allows all crawlers, declares explicit groups for OAI-SearchBot, Claude-SearchBot and PerplexityBot and references the sitemap
- XML sitemap is a valid urlset returning 200
- Unknown URLs return HTTP 404 rather than a soft 200
- Crawl of 11 pages found 0 broken internal links, 0 redirect chains, 0 duplicate titles, descriptions or H1s

## Findings

### [Medium] Legacy /sofa-fabric-lahore route is live, indexable and orphaned
- **Evidence / description:** https://www.romofurnishers.com/sofa-fabric-lahore returns HTTP 200 with a self-referencing canonical and meta robots index, follow. It is absent from sitemap.xml and has no internal links in src/, so no visitor or crawler can discover it from the site. It conflicts with the previously stated no-city-pages policy.
- **Recommendation:** Decide the strategy: either remove the route and 301 it to /products/sofa with a noindex response, or if it is wanted, add it to src/app/sitemap.ts and link it from relevant pages. Do not leave it orphaned and indexable.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** After the change, curl -I https://www.romofurnishers.com/sofa-fabric-lahore returns 301/308/410 or the page appears in sitemap.xml and internal links; confirm with a fresh crawl.

### [Medium] Curtain product page canonicalizes to the sofa product page and is excluded from the sitemap
- **Evidence / description:** /products/curtains/mosha-velvet sets rel=canonical to /products/sofa/mosha-velvet and is intentionally omitted from sitemap.ts (comment in src/app/sitemap.ts). The page has a curtain-specific title, H1 and metadata but cannot rank on its own while canonicalized away.
- **Recommendation:** Confirm this consolidation is intended. If curtain fabric queries are a business priority, make the page self-canonical, add it to the sitemap, expand it beyond 300 words with unique curtain copy and link to it from /products/curtains. Otherwise replace the duplicate page with a 301 redirect to the sofa page.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** Inspect the rendered canonical tag and sitemap.xml after the change; check in Search Console URL Inspection that the chosen canonical is Google-selected after re-crawl.

### [Low] Three pages have heading-level skips
- **Evidence / description:** page_checks.py flagged heading-level skips in the main content on /digital-catalog/105, /products/curtains and /products/sofa (for example H2 to H4).
- **Recommendation:** Re-level headings sequentially inside those pages (H1 to H2 to H3 to H4) without changing visual styling.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** Re-run page_checks.py on the three URLs and confirm heading_level_skips is 0.

### [Low] Security headers could be tightened
- **Evidence / description:** HSTS lacks includeSubDomains and preload; CSP uses 'unsafe-inline' and 'unsafe-eval' in script-src and sets no object-src restriction; Permissions-Policy is absent.
- **Recommendation:** Add includeSubDomains to Strict-Transport-Security and consider a Permissions-Policy and an object-src 'none' CSP directive. Remove unsafe-eval/inline only with Next.js nonce-based CSP testing.
- **Effort:** Medium | **Surface:** Hosting/DNS
- **Verify / falsify:** Re-run transport_check.py and confirm hsts.issues and csp.issues are reduced without breaking scripts.

