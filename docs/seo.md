# Search visibility maintenance

Canonical production origin: https://www.webpulsestudio.co.uk
Sitemap: https://www.webpulsestudio.co.uk/sitemap.xml
Robots: https://www.webpulsestudio.co.uk/robots.txt

## Google Search Console
Verify the Domain property webpulsestudio.co.uk with the DNS record supplied by Google, then submit sitemap.xml. If using URL-prefix verification, set GOOGLE_SITE_VERIFICATION to the actual HTML meta token in the production deployment environment. Request indexing for the homepage and key service pages after substantial updates. Track coverage, impressions, clicks, queries and Core Web Vitals. A sitemap and indexing requests do not guarantee inclusion or ranking.

## Bing and other search engines
Verify the canonical site in Bing Webmaster Tools (or import the verified Google property) and submit sitemap.xml. IndexNow is configured with a public key and a safe submission script. The initial workflow submits the live sitemap after the key appears in production. For later changes run the workflow manually with only the changed canonical paths, or run `node scripts/submit-indexnow.mjs /changed-page` from a network-enabled machine. IndexNow is for participating engines; Google Search Console is separate. HTTP 200/202 means received, not indexed.

## Publishing
Keep each public page self-canonical, written for a distinct user need, and linked from a relevant section. Add new public pages to the sitemap. Do not index fictional demo sites, API endpoints or transactional confirmation pages. Use factual company information, genuine client reviews and actual service areas. Only create a Google Business Profile if the business meets Google's in-person customer-contact eligibility requirements. Review the production reports before making additional ranking claims.
