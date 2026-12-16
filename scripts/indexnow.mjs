// Tells Bing (which feeds ChatGPT Search and Copilot), Yandex and other IndexNow engines that every URL in the
// sitemap changed, so new pages get crawled in minutes instead of days. Run after each deploy: npm run indexnow
const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://www.syntaxworld.site";
const KEY = "c7369ac3f3b5f764f8a6bef67ff36d34"; // must match public/c7369ac3f3b5f764f8a6bef67ff36d34.txt

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: ${urlList.length} URLs -> HTTP ${res.status}`);
if (!res.ok) process.exit(1);
