# Performance (CWV) Findings - ROMO Furnishers

Audit date: 2026-12-23 | Score: 70/100 | Weight: 10%

## What works
- preload_check.py score 75: LCP preload candidate detected with fetchpriority high and 3 preload hints
- Hero poster and key gallery images are preloaded in HTTP Link headers
- Lighthouse agentic local mobile run measured cumulative layout shift 0
- No bfcache blockers: no unload or beforeunload listeners and no cache-control no-store

## Findings

### [Medium] No field Core Web Vitals data available
- **Evidence / description:** CrUX, Search Console, GA4 and PageSpeed Insights API are not configured, so real-user LCP, INP and CLS cannot be measured in this audit. Only a local mobile Lighthouse run for the Agentic Browsing category and a CLS value were captured.
- **Recommendation:** Connect PageSpeed Insights API key and Google Search Console, or install the CrUX dashboard, and re-audit field CWV after 28 days of data.
- **Effort:** Low | **Surface:** Hosting/DNS
- **Verify / falsify:** pagespeed_check.py and CrUX report return field data for the homepage and showroom page.

### [Low] No speculation rules or prerendering for top navigation paths
- **Evidence / description:** preload_check.py found 0 speculation rules and 0 prerender links; score is 75 with the recommendation to add speculationrules for prefetch and prerender on top user paths.
- **Recommendation:** Add a conservative speculationrules script for high-intent routes such as /products/sofa, /products/curtains and /digital-catalog, then measure.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** Re-run preload_check.py and confirm speculation rules are detected and score rises.

