# AI Search Readiness Findings - ROMO Furnishers

Audit date: 2026-12-23 | Score: 78/100 | Weight: 10%

## What works
- agentic_check.py passes all 4 P0 checks: server-rendered content (871 words without JS), robots reachable, deliberate AI robot groups, and identical HTTP 200 responses to browser, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot and Perplexity-User
- llms.txt (2516 bytes) and llms-full.txt (3847 bytes) return HTTP 200 and pass the Lighthouse llms.txt check
- Local Lighthouse Agentic Browsing category scored 3/3 (100%) on mobile: accessibility tree passed all 33 axe rules, CLS 0, llms.txt present
- agent_ux_check.py score 96/100: 18 real buttons, 52 real anchors, 0 div-onclick widgets, 11 semantic landmarks, 0 unnamed interactive nodes

## Findings

### [High] Legacy Netlify pages with conflicting NAP remain indexed and outrank the live domain in search observations
- **Evidence / description:** WebSearch for 'ROMO Furnishers wholesale fabric Lahore Karachi', 'ROMO Furnishers' and 'Sheikh Jee fabric Lahore wholesale sofa curtain fabric' returned pages on romo-furnishers.netlify.app showing +92 333 5597495, sales@romofurnishers.com and Shop # 11B-12B, Haram Center, Ferozepur Road, Lahore. These conflict with the live site's 0313 5288233, info@romofurnishers.com and 143 main Ferozpur road Opp Wapda Hospital Lahore. Direct requests to the Netlify URLs now return HTTP 404, but the indexed snippets persist and the live domain did not appear in the returned WebSearch results for the brand query.
- **Recommendation:** Add 301 redirects on the Netlify project to the live site, request removal of the legacy URLs in Search Console and Bing Webmaster Tools, request indexing of the live pages, and update every social bio and Google Business Profile to the exact live NAP.
- **Effort:** Low | **Surface:** Off-Site Accounts
- **Verify / falsify:** Search for 'ROMO Furnishers' in 30 days and confirm the live domain appears and legacy netlify URLs are gone or redirect; confirm no page shows the old phone, email or Haram Center address.

### [Low] Search input on the homepage lacks an accessible label
- **Evidence / description:** agent_ux_check.py found 1 input without aria attributes and without an accessible label on the homepage.
- **Recommendation:** Add an aria-label or visually hidden label to the search input.
- **Effort:** Low | **Surface:** Codebase/CMS
- **Verify / falsify:** Re-run agent_ux_check.py and confirm inputs_without_label is 0.

### [Info] Optional agent features are not declared
- **Evidence / description:** agentic_check.py reports info-level gaps: no Content-Signal preference in robots.txt, no Markdown content negotiation or .md alternate, and no WebMCP tool registration for the quote form.
- **Recommendation:** Treat as optional roadmap items. If desired, declare a Content-Signal policy, add Markdown alternates, and expose the quote form as a WebMCP tool after confirming backend handling.
- **Effort:** Medium | **Surface:** Codebase/CMS
- **Verify / falsify:** Re-run agentic_check.py and confirm the chosen checks move from info to pass.

## Off-site entity consistency
- Live site phone 0313 5288233 vs legacy Netlify pages +92 333 5597495
- Live site email info@romofurnishers.com vs legacy Netlify pages sales@romofurnishers.com
- Live site Lahore address 143 main Ferozpur road Opp Wapda Hospital Lahore vs legacy Netlify pages Shop # 11B-12B, Haram Center, Ferozepur Road, Lahore
- **Website**: https://www.romofurnishers.com/ | name=Exact | facts=Aligned | Live site with canonical NAP: 0313 5288233, info@romofurnishers.com, 143 main Ferozpur road Opp Wapda Hospital Lahore and the Karachi Block-7 address.
- **Facebook**: https://www.facebook.com/romofurnishers | name=Exact | facts=Unverified | Profile returned HTTP 200 with title ROMO Furnishers; bio phone, email and address were not verified in this audit.
- **Instagram**: https://www.instagram.com/romofurnishers/ | name=Exact | facts=Unverified | Profile returned HTTP 200 as ROMO Furnishers Fabric Supplier (@romofurnishers); bio NAP was not verified.
- **TikTok**: https://www.tiktok.com/@romo.furnishers | name=Unverified | facts=Unverified | URL returned HTTP 200 with a generic TikTok page title; profile details were not verified.
- **Legacy website**: https://romo-furnishers.netlify.app/ | name=Exact | facts=Contradicts site | Returned HTTP 404 to direct requests on 2026-12-23, but legacy pages remain indexed in search results with +92 333 5597495, sales@romofurnishers.com and Shop # 11B-12B, Haram Center, Ferozepur Road, Lahore.
- **Google Business Profile**: not verified | name=Unverified | facts=Unverified | No GBP credentials configured; presence and NAP were not verified. Claim and verify both showroom listings with exact addresses.

## Assistant visibility check (WebSearch Proxy, 2026-12-23)
- **ROMO Furnishers wholesale fabric Lahore Karachi** (Brand): appeared=True, live domain cited=False, sources=romo-furnishers.netlify.app | Returned legacy Netlify pages showing +92 333 5597495, sales@romofurnishers.com and Shop # 11B-12B, Haram Center, Ferozepur Road, Lahore, which conflict with the live site NAP. Live www.romofurnishers.com did not appear.
- **wholesale sofa fabric Pakistan curtain fabric supplier Lahore Karachi** (Category): appeared=False, live domain cited=False, sources=sheikhjee.com, sheraztextile.com, kintex.com.pk, novrintextiles.com | None observed; ROMO absent from returned results.
- **mosha velvet fabric wholesale price Pakistan** (Category): appeared=False, live domain cited=False, sources=ranavelvett.com, divinostudios.pk, wcfabrics.com, indiamart.com, suppliervelvet.com | None observed; ROMO absent from returned results.
- **Sheikh Jee fabric Lahore wholesale sofa curtain fabric** (Brand): appeared=True, live domain cited=False, sources=sheikhjee.com, romo-furnishers.netlify.app | Legacy Netlify pages surfaced with outdated phone, email and address.
- **wholesale curtain fabric Lahore price per meter sofa fabric** (Category): appeared=False, live domain cited=False, sources=furniturehub.pk, sadatinterior.com, sheikhjee.com, ichrabazarlahore.pk | None observed; ROMO absent from returned results.
- **what is Mosha velvet fabric used for GSM upholstery curtain** (Use-Case): appeared=False, live domain cited=False, sources=suppliervelvet.com, haoyangfabric.com, everintex.com, velenatex.com | None observed; ROMO absent from returned results.

