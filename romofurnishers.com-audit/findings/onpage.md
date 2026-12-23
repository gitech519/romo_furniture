# On-Page SEO Findings - ROMO Furnishers

Audit date: 2026-12-23 | Score: 80/100 | Weight: 20%

## What works
- All 11 crawled pages return HTTP 200 and have unique titles and meta descriptions
- Titles are 50 to 59 characters and lead with keywords
- Each page has exactly one H1 and a self-referencing canonical (except the intentionally canonicalized curtain product page)
- Zero links without anchor text, zero generic anchors and zero http links on HTTPS pages
- metadata_template.py found 0 templated pages out of 11 (templated ratio 0.0, site risk low)

## Findings

### [Medium] Homepage meta description is longer than 160 characters
- **Evidence / description:** page_checks.py measured 166 characters for the homepage meta description, above the 160-character display heuristic.
- **Recommendation:** Use the 158-character description in fixes/04-titles-and-descriptions.csv that keeps all fabric keywords and both cities.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** Fetch the homepage and confirm meta_description_length is 158 or below.

### [Low] Showroom meta description is slightly short
- **Evidence / description:** The showroom meta description is 136 characters, just below the 140 to 160 target range the site has used elsewhere.
- **Recommendation:** Use the 147-character replacement in fixes/04-titles-and-descriptions.csv.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** Fetch /showroom and confirm meta_description_length is 147.

### [Medium] H1 wording on three pages lacks descriptive keywords
- **Evidence / description:** H1 text is 'The Fabric Behind Beautiful Interiors.' on /about, 'The ROMO Flagship.' on /showroom and 'Contact ROMO' on /contact. Brand-led H1s leave keyword signals to the title tags.
- **Recommendation:** Keep the existing eyebrow copy and visual style, and move the brand phrases into eyebrows while making H1s descriptive as proposed in fixes/05-copy-and-offsite.md.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** Re-fetch the three pages and confirm one descriptive H1 each, rendered in the same visual position.

### [Medium] Money pages are the least internally linked
- **Evidence / description:** Crawl inlink counts show /products/curtains/mosha-velvet has 1 inlink, /digital-catalog/105 has 2, /products/curtains has 2 and /products/sofa has 3, versus 10 inlinks for the homepage, about, contact, digital-catalog, showroom and privacy-policy.
- **Recommendation:** Add contextual internal links from the homepage wholesale guide, price section and FAQ, and from about and digital-catalog pages to the product and catalog pages.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** Re-run crawl_site.py and confirm inlinks increase for the four money pages.

### [Low] Open Graph image missing on most pages
- **Evidence / description:** Only the homepage defines og:image. The other 10 pages including /showroom, /products/sofa and /digital-catalog/105 lack og:image, so shared links have no preview image.
- **Recommendation:** Set a default og:image (1200x630) in the root layout metadata so every page inherits it, and override where appropriate.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** Fetch 3 non-home pages and confirm an og:image meta tag is present and returns HTTP 200.

