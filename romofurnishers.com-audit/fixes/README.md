# ROMO Furnishers Fix Kit — Deployment Checklist

Audit date: 2026-12-23. Domain: www.romofurnishers.com. All snippets use verified facts only.

## Files in this folder

| File | Purpose | Target |
| --- | --- | --- |
| `01-organization-localbusiness-schema.jsonld` | Organization plus two FurnitureStore nodes with the exact Lahore and Karachi showroom addresses | Replace or extend the site-wide JSON-LD in `src/app/layout.tsx` / `src/components/JsonLd.tsx` |
| `02-product-schema.jsonld` | Reference Product JSON-LD for Mosha Velvet using verified CAT 105, 220 GSM and 36 shades facts | `src/lib/seo.ts` (`MOSHA_VELVET_PRODUCT`) |
| `03-llms.txt` | Revised llms.txt with all key facts before the first H2 and every list item carrying a link | `public/llms.txt` |
| `04-titles-and-descriptions.csv` | Per-page title and description decisions, including the two descriptions that need length fixes | Page metadata / `layout.tsx` files |
| `05-copy-and-offsite.md` | H1 copy, internal-link targets, legacy-Netlify cleanup and social/GBP bio text | Page content and off-site profiles |

## Deployment checklist

1. Paste the JSON-LD in `01-organization-localbusiness-schema.jsonld` into the site-wide Organization graph. Keep the existing `@id` values so other schema references stay connected. Do not add opening hours, geo coordinates or price ranges until the owner confirms them.
2. Apply the two meta description changes from `04-titles-and-descriptions.csv` (homepage and showroom page).
3. Update the H1 wording on about, showroom and contact as described in `05-copy-and-offsite.md`, keeping the current eyebrow text and layout.
4. Add the internal links listed in section 3 of `05-copy-and-offsite.md`.
5. Replace `public/llms.txt` with `03-llms.txt` only after confirming the links still match live pages.
6. Handle the legacy Netlify domain with 301 redirects to the live site (see section 4 of `05-copy-and-offsite.md`).
7. Validate after deploy: Rich Results Test on the homepage, showroom page and a product page; `npm run build`; check rendered HTML for self-referencing canonical tags and `index, follow`.

## TO CONFIRM before acting

- Opening hours for the Lahore and Karachi showrooms (used only if you want them in LocalBusiness schema and Google Business Profiles).
- Geographic coordinates for both showrooms if you want `geo` properties in schema.
- Whether `/products/curtains/mosha-velvet` should stay canonicalized to `/products/sofa/mosha-velvet` (current design, excluded from sitemap) or become self-canonical with unique curtain-focused copy and an entry in `sitemap.ts`.
- Whether the legacy `/sofa-fabric-lahore` route should be removed or redirected to `/products/sofa`, since it is live, indexable, not in the sitemap and not linked from any page.
- Ownership and login access for the old `romo-furnishers.netlify.app` Netlify project and for both Google Business Profiles.
- Whether Facebook, Instagram and TikTok bios currently show the old phone or email and need updating.
- Whether wholesale pricing or MOQ can be published, which would allow a verified `Offer` in Product schema.
- Whether the site should declare a Content-Signal line in robots.txt and offer Markdown delivery; both are optional policy choices.

## Verification commands used in this audit

```bash
"${CLAUDE_PLUGIN_ROOT}/scripts/claude-seo" run page_checks.py --url https://www.romofurnishers.com/ --json
"${CLAUDE_PLUGIN_ROOT}/scripts/claude-seo" run transport_check.py https://www.romofurnishers.com --json
"${CLAUDE_PLUGIN_ROOT}/scripts/claude-seo" run agentic_check.py https://www.romofurnishers.com --ua-matrix --json
"${CLAUDE_PLUGIN_ROOT}/scripts/claude-seo" run validate_audit_data.py romofurnishers.com-audit/audit-data.json --output-dir romofurnishers.com-audit/ --json
```
