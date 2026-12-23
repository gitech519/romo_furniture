# Content Quality Findings - ROMO Furnishers

Audit date: 2026-12-23 | Score: 75/100 | Weight: 23%

## What works
- Homepage content_quality.py score 94 with 0 filler score, 0 AI-pattern score, 1.0 information density and 235 unique tokens out of 778
- Crawl word counts are healthy on core pages: home 680, about 317, contact 512, digital-catalog 458, digital-catalog/105 375, products/curtains 389, products/sofa 384, showroom 502, privacy-policy 906
- Clear B2B trade positioning, verified product facts (CAT No. 105, 220 GSM, 36 shades) and exact showroom addresses are published
- Eight-plus fabric types are named across home, about and showroom content

## Findings

### [Medium] Both Mosha Velvet product detail pages are thin
- **Evidence / description:** Crawl word counts are 247 on /products/curtains/mosha-velvet and 251 on /products/sofa/mosha-velvet, below the 300-word crawl thin-page threshold and well below competing product pages. Unique fabric advice, use cases and FAQs are limited.
- **Recommendation:** Expand each page to at least 350 to 500 words of unique, use-case-specific copy (GSM and drape explanation, care and durability, shade pairing for sofas or curtains, wholesale order process, FAQs). Do not duplicate text between the two pages.
- **Effort:** Medium | **Surface:** Codebase/CMS
- **Verify / falsify:** Re-crawl the two URLs and confirm word counts exceed 300 and the two pages have distinct content.

### [High] Promoted fabrics lack dedicated content
- **Evidence / description:** The site promotes Mosha Velvet plus Sheer, Chenille, Jute, Organza, Self Textured Velvet, Suede, Double Mosha, Special Collection and Self Printed Mosha, but only Mosha Velvet has product and catalog pages. No pages or sections explain these fabrics or answer related buyer questions.
- **Recommendation:** Create a fabric guide section or individual pages for the highest-demand fabrics with verified specs only. Do not publish product pages for fabrics that cannot be supplied with confirmed facts.
- **Effort:** High | **Surface:** Codebase/CMS
- **Verify / falsify:** Check for new indexable URLs or sections and confirm each has unique content, correct schema and internal links.

### [Medium] No pricing guidance, MOQ or delivery terms published
- **Evidence / description:** The site says wholesale rates are shared on WhatsApp but does not explain what affects pricing, minimum order, dispatch or delivery across Pakistan. Competitor pages publish per-yard or per-meter pricing and fuller product specs.
- **Recommendation:** Add a short wholesale pricing and ordering guide covering what determines price, how quotes work and dispatch from Lahore and Karachi, using only owner-confirmed terms. Do not invent prices or MOQs.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** Confirm the published terms match owner policy and appear in the rendered HTML of the home or contact page.

### [Medium] Limited trust and proof signals
- **Evidence / description:** About provides company and sourcing information but the site has no verified testimonials, client types served, years in business, certifications or team details. E-E-A-T signals are thin for a B2B supplier.
- **Recommendation:** Add only verifiable trust content: years established, trade customer types, showroom photos, certifications or test reports if held, and named testimonials with permission.
- **Effort:** Medium | **Surface:** Codebase/CMS
- **Verify / falsify:** Every new claim can be matched to an owner-supplied fact or document.

