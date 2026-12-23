# Images Findings - ROMO Furnishers

Audit date: 2026-12-23 | Score: 75/100 | Weight: 5%

## What works
- 0 missing alt attributes on content images across all 11 pages
- 0 control or interactive images missing alt text
- All images are served through Next.js image optimization with WebP sources

## Findings

### [Medium] Static HTML images lack width and height attributes
- **Evidence / description:** page_checks.py reports missing width and height attributes on all images on every page (43 of 43 on the homepage, 14 on /about, 11 on /showroom). Despite this, the local mobile Lighthouse run measured CLS 0, so the practical risk may be limited by CSS sizing.
- **Recommendation:** Review Next.js Image usage and ensure width, height or explicit aspect-ratio containers are set on content images, especially hero and gallery images, to protect against future layout shifts.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** Re-run page_checks.py and confirm missing_dimensions drops; re-check CLS in a full Lighthouse performance run.

### [Medium] First content image is lazy-loaded on the homepage
- **Evidence / description:** page_checks.py flagged the first image in main content on the homepage as loading=lazy. The hero preload with fetchpriority high mitigates this for the main visual.
- **Recommendation:** Ensure the true LCP image is not lazy-loaded. Keep preload and fetchpriority high on the hero and set priority on the first content image.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** Fetch the rendered homepage HTML and confirm the LCP image has fetchpriority high and no loading=lazy.

## Screenshots
- Desktop above-the-fold: screenshots/www_romofurnishers_com_desktop.png
- Mobile above-the-fold: screenshots/www_romofurnishers_com_mobile.png

