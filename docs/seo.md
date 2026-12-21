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

## AI search visibility (GEO)
The public site explicitly allows OAI-SearchBot and PerplexityBot, while retaining the existing API exclusion and wildcard policy. Google and Bing retain normal crawl access; this does not change the site's AI-training crawler policy. Check production robots.txt and sitemap.xml after deployment. Verify search crawler access at the hosting/firewall layer if blocking is observed; robots.txt alone does not guarantee access.

Canonical service entities reference one organisation ID and the AI services overview links its six service entities in structured data. Original guides are accessible from Insights and included in the sitemap, with article metadata and links to relevant services. Keep company identity and external profiles consistent; add directory profiles to sameAs only after verifying the actual public URLs. Publish client case studies only with permission and evidence; label internal concepts clearly.

Monthly: review Google Search Console and Bing Webmaster Tools (including AI Performance where available), analytics referral traffic, and a consistent set of buyer questions on ChatGPT Search, Perplexity and Copilot. Record actual citations and landing pages, not just whether a brand name appears. No special schema or llms.txt guarantees AI inclusion. Submit the changed canonical URLs via IndexNow after the production release: /ai-automation /blog /ai-agent-vs-chatbot /ai-automation-readiness-checklist (plus affected service pages if substantially changed).
