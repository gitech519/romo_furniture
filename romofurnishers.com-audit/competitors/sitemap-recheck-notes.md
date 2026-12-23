# Sitemap re-check notes (2026-12-23)

These direct sitemap checks used a desktop Chrome User-Agent over HTTPS. They reconcile small differences between crawler metadata (`raw/crawl-summary.json` → `meta.sitemap_urls_count`) and the live sitemap index at audit time.

| Site | Crawler metadata count | Direct sitemap re-check | Breakdown |
| --- | ---: | ---: | --- |
| romofurnishers.com | 10 | 10 | Valid urlset; prior official audit baseline |
| sheikhjee.com | 1,303 | 1,303 | 1,144 products, 123 collections, 18 pages, 15 articles, 2 blogs, 1 agentic discovery |
| k-linen.com | 1,089 | 1,089 | 972 products, 94 collections, 13 pages, 8 articles, 1 blog, 1 agentic discovery |
| hbfabrics.pk | 1,333 | 1,389 | 1,211 products, 71 product categories, 25 posts (17 spam + 8 legit), 18 pages, 9 featured items, 5 blocks, 4 categories, 12 product tags, 32 size terms, 2 featured-item categories |
| furniturehub.pk | 3,862 | 3,966 | 3,750 products, 62 posts, 19 pages, 95 product categories, 40 other taxonomy/template URLs |
| sheraztextile.com | 14 | 18 | 13 pages, 2 indexable Elementor header/footer templates, 2 `noindex,nofollow` MetForm URLs, 1 author archive |
| ktckhantradingco.com | 7 | 7 | 7 static URLs; `/shop?category=` variants are not listed in the sitemap |

Notes:
- `hbfabrics.pk` and `sheraztextile.com` returned HTTP 403 to several Python/skill fetchers, so their counts came from browser-UA requests; `hbfabrics.pk` was checked with PowerShell `Invoke-WebRequest` because some Python sessions were also challenged.
- `hbfabrics.pk` spam posts: the 17 non-textile post URLs in `post-sitemap.xml` cover casino/betting topics (1xBet, Mostbet, Epikstar, Candyland Casino, Amigo Wins, Red7, WinIT, Savanna Wins, PlayJonny, Dudespin, AmunRa, Jackpot Molly, Royal Oak, etc.). Five sampled spam URLs returned HTTP 200 with `meta robots: index, follow` and self-referencing canonicals (see `hbfabrics.pk/raw/crawl-summary.json` and `fallback-pages/`).
- `sheraztextile.com` extra sitemap URLs verified live: `/elementor-hf/header-website/` (200, `Sheraz Textile – Sheraz Textile`), `/elementor-hf/footer-website/` (200, same title), `/metform-form/contact/` (200, `noindex,nofollow`), `/metform-form/quote-form/` (200, `noindex,nofollow`), `/author/imaginatiftechgmail-com/` (200, title exposes `imaginatiftech@gmail.com`).
- `furniturehub.pk` robots.txt declares `https://furniturehub.pk/sitemap_index.xml`, which returns 404; the working index is `https://furniturehub.pk/wp-sitemap.xml` (200, 15 child maps).
