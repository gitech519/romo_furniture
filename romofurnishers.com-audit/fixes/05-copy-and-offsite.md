# Copy and Off-Site Fixes — ROMO Furnishers

All facts below come from the live site or from the owner-supplied showroom addresses. Nothing here invents prices, hours, ratings, or certifications.

## 1. H1 copy for the three brand-toned pages

Keep the current page design and eyebrow text; change only the heading wording.

| Page | Current H1 | Recommended H1 | Eyebrow to keep |
| --- | --- | --- | --- |
| `/about` | The Fabric Behind Beautiful Interiors. | Wholesale Furnishing Fabric Supplier in Pakistan | The Fabric Behind Beautiful Interiors. |
| `/showroom` | The ROMO Flagship. | ROMO Furnishers Fabric Showroom in Lahore and Karachi | The ROMO Flagship. |
| `/contact` | Contact ROMO | Contact ROMO Furnishers for Wholesale Fabric in Pakistan | Contact ROMO |

These keep the existing brand voice while giving search engines and AI answer engines a descriptive page heading.

## 2. Meta description edits

Paste the proposed descriptions from `04-titles-and-descriptions.csv`. Only two pages need a change:

- Home: shorten from 166 to 158 characters.
- Showroom: expand from 136 to 147 characters.

## 3. Internal links to add (code-level content edits)

Add contextual links from existing copy blocks:

- Homepage wholesale guide section: link the first mention of Mosha Velvet to `/products/sofa/mosha-velvet`, and link "curtain fabrics" to `/products/curtains`.
- Homepage price section: link "CAT No. 105" to `/digital-catalog/105`.
- About page: link "sofa upholstery fabric" to `/products/sofa` and "showroom" to `/showroom`.
- Digital catalog page: add a link under the CAT 105 card to `/products/sofa/mosha-velvet` and `/products/curtains/mosha-velvet`.
- Footer: make sure the fabric list links to `/products/sofa`, `/products/curtains` and `/digital-catalog/105`.

## 4. Off-site entity cleanup (highest-priority off-page work)

Search results for "ROMO Furnishers wholesale fabric Lahore Karachi" and "Sheikh Jee fabric Lahore" currently surface old pages on `romo-furnishers.netlify.app` with contact details that differ from the live site:

| Field | Live site (canonical) | Legacy Netlify pages in search results |
| --- | --- | --- |
| Phone | 0313 5288233 | +92 333 5597495 |
| Email | info@romofurnishers.com | sales@romofurnishers.com |
| Address | 143 main Ferozpur road Opp Wapda Hospital Lahore | Shop # 11B-12B, Haram Center, Ferozepur Road, Lahore |

Direct requests to the legacy Netlify URLs now return HTTP 404, but the old URLs remain indexed. Recommended actions:

1. In the Netlify account that owns `romo-furnishers.netlify.app`, add 301 redirects from the old URLs to the matching pages on `https://www.romofurnishers.com/` so both users and crawlers reach the canonical pages.
2. In Google Search Console (and Bing Webmaster Tools if set up), submit a temporary removal request for the legacy URLs and request indexing for the live equivalents after the 301s are live.
3. Update the Facebook, Instagram and TikTok bios so all three use the live phone, email and addresses below.
4. Claim or verify both Google Business Profiles with the exact addresses below, and keep the name, phone and categories identical everywhere.

### Social bio block (use the same facts everywhere)

```
ROMO Furnishers - wholesale sofa, curtain and furnishing fabric supplier in Pakistan.
Phone / WhatsApp: 0313 5288233
Email: info@romofurnishers.com
Showroom Lahore: 143 main Ferozpur road Opp Wapda Hospital Lahore
Showroom Karachi: Shop No. 01, Plot No. SA-83, Karachi Administration Employees Co-operative Housing Society, Block-7, Karachi, Pakistan
Wholesale catalog: https://www.romofurnishers.com/digital-catalog
```

### Google Business Profile description draft (only after both profiles are verified)

```
ROMO Furnishers supplies wholesale sofa upholstery, curtain and furnishing fabrics to furniture makers, upholstery workshops, curtain makers and fabric dealers. Our published catalog is Mosha Velvet CAT No. 105, a 220 GSM velvet fabric in 36 shades. Visit our showroom in Lahore or Karachi to inspect fabric rolls and sample books, or contact us on WhatsApp at 0313 5288233 for wholesale rates.
```
