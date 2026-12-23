# Schema / Structured Data Findings - ROMO Furnishers

Audit date: 2026-12-23 | Score: 82/100 | Weight: 10%

## What works
- All JSON-LD parsed cleanly: 0 invalid blocks across all 11 pages
- Organization and WebSite schema are present site-wide with verified phone, email, social sameAs links, areaServed, knowsAbout and contactPoint
- BreadcrumbList is present on all inner pages
- FAQPage schema is present on home, digital-catalog, both product category pages and product detail pages
- Product schema is present on /products/sofa/mosha-velvet, /products/curtains/mosha-velvet and /digital-catalog/105 with verified CAT 105, 220 GSM and 36-shade facts
- Page-type schema matches pages: AboutPage, ContactPage, CollectionPage, WebPage

## Findings

### [Medium] No LocalBusiness or FurnitureStore schema for the two showrooms
- **Evidence / description:** Organization schema includes telephone, email and areaServed but no address, department, or LocalBusiness/FurnitureStore nodes for the Lahore and Karachi showrooms. Both exact addresses are already published on the site.
- **Recommendation:** Deploy the verified Organization plus two FurnitureStore nodes in fixes/01-organization-localbusiness-schema.jsonld. Add opening hours and geo only once confirmed.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** Run the Rich Results Test on the homepage and showroom page; confirm both FurnitureStore nodes parse and addresses match the page copy character for character.

### [Low] Product schema has no offers or availability information
- **Evidence / description:** Product JSON-LD omits offers because no price is published, which is honest and valid but means the site is not eligible for merchant listing rich results.
- **Recommendation:** If the business decides to publish a wholesale price, MOQ or availability status, add a verified Offer with priceCurrency PKR. Until then keep offers omitted.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** Validate the Product schema in Rich Results Test and confirm every price or availability value matches a published page fact.

