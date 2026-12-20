// Submit only this site's canonical URLs to participating search engines.
// Usage: node scripts/submit-indexnow.mjs ["/changed-page" ...]
// With no paths, submit the canonical URLs from the live sitemap (initial submission).
import { setTimeout as sleep } from "node:timers/promises";

const origin = "https://www.webpulsestudio.co.uk";
const key = "bea4194eda40291d367bfd0173f63747";
const keyLocation = origin + "/" + key + ".txt";
const wait = process.argv.includes("--wait");
const args = process.argv.slice(2).filter(arg => arg !== "--wait");
let sitemap;
for (let attempt = 0; attempt < (wait ? 30 : 1); attempt++) {
  try {
    const keyResult = await fetch(keyLocation, { cache: "no-store", signal: AbortSignal.timeout(10000) });
    if (!keyResult.ok || (await keyResult.text()).trim() !== key) throw new Error("Public key is not deployed yet");
    const result = await fetch(origin + "/sitemap.xml", { cache: "no-store", signal: AbortSignal.timeout(10000) });
    if (!result.ok) throw new Error("Sitemap unavailable: " + result.status);
    sitemap = await result.text();
    break;
  } catch (error) {
    if (!wait || attempt === 29) throw error;
    console.log("Waiting for production deployment…");
    await sleep(20000);
  }
}
const urls = [...new Set([...sitemap.matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map(match => match[1].trim().replaceAll("&amp;", "&")))];
const canonical = new Set(urls.filter(value => { try { const url = new URL(value); return url.origin === origin && !url.search && !url.hash && !url.pathname.startsWith("/api/") && !url.pathname.startsWith("/concepts/") && !url.pathname.startsWith("/newsletter/"); } catch { return false; } }));
const selected = args.length ? [...new Set(args.map(path => new URL(path, origin).href))] : [...canonical];
if (!selected.length || selected.some(url => !canonical.has(url))) throw new Error("Only canonical URLs from the live sitemap may be submitted");
const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList: selected }),
  signal: AbortSignal.timeout(20000),
});
if (![200, 202].includes(response.status)) throw new Error("IndexNow returned HTTP " + response.status + ": " + (await response.text()).slice(0, 300));
console.log("IndexNow accepted " + selected.length + " canonical URLs (HTTP " + response.status + "). Acceptance is not a guarantee of indexing.");
