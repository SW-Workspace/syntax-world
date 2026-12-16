// Site audit, run with Playwright CLI against a local production server (see README: "Pruebas").
// Every sitemap URL at 375, 768 and 1440 px: status, horizontal overflow, one h1, meta/OG/canonical, JSON-LD,
// console errors, broken images, animations that never finish, broken internal links and OG images.
// eslint-disable-next-line @typescript-eslint/no-unused-expressions -- playwright-cli run-code takes a bare function
async page => {
  const BASE = "http://localhost:3123";
  const local = u => u.replace(/^https:\/\/www\.syntaxworld\.site/, BASE);
  const xml = await (await fetch(BASE + "/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => local(m[1]));
  const sizes = [[375, 812], [768, 1024], [1440, 900]];
  const problems = [], links = new Set(), ogs = new Set(), rows = [];
  let errors = [];
  page.on("console", m => { if (m.type() === "error" && !/_vercel\//.test(m.location().url)) errors.push(m.text()); });
  page.on("pageerror", e => errors.push(String(e)));

  for (const [w, h] of sizes) {
    await page.setViewportSize({ width: w, height: h });
    for (const url of urls) {
      errors = [];
      const res = await page.goto(url, { waitUntil: "load" });
      await page.waitForTimeout(400);
      // scroll like a reader so lazy images load and scroll-triggered animations fire
      for (let i = 0; i < 60; i++) {
        const done = await page.evaluate(() => { window.scrollBy(0, innerHeight * 0.7); return innerHeight + scrollY >= document.body.scrollHeight - 2; });
        await page.waitForTimeout(120);
        if (done) break;
      }
      await page.waitForTimeout(1600);
      const r = await page.evaluate(() => {
        const meta = n => document.querySelector(`meta[name="${n}"], meta[property="${n}"]`)?.getAttribute("content") || "";
        let ld = 0, ldBad = 0;
        document.querySelectorAll('script[type="application/ld+json"]').forEach(s => { try { JSON.parse(s.textContent); ld++; } catch { ldBad++; } });
        const hidden = [...document.querySelectorAll("[data-rise], [data-stagger] > *, [data-hero]")].filter(e => +getComputedStyle(e).opacity < 0.9).length;
        const wide = [...document.querySelectorAll("body *")].filter(e => { const b = e.getBoundingClientRect(); return b.width > 0 && b.right > innerWidth + 1 && getComputedStyle(e).position !== "fixed" && !e.closest("[data-htrack],[data-marquee],[data-bigtext],[data-stage],.sp-glow"); }).slice(0, 3).map(e => e.tagName + "." + (e.className?.baseVal ?? e.className));
        return {
          overflow: document.documentElement.scrollWidth - innerWidth, wide,
          h1: document.querySelectorAll("h1").length, title: document.title, desc: meta("description"),
          canonical: document.querySelector('link[rel="canonical"]')?.href || "", hreflang: document.querySelectorAll('link[rel="alternate"][hreflang]').length,
          og: meta("og:image"), ogTitle: meta("og:title"), tw: meta("twitter:card"), ld, ldBad, hidden,
          brokenImg: [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src),
          links: [...document.querySelectorAll("a[href^='/']")].map(a => a.getAttribute("href").split("#")[0]).filter(Boolean),
        };
      });
      r.links.forEach(l => links.add(l));
      if (r.og) ogs.add(r.og);
      const p = [];
      if (res.status() !== 200) p.push("status " + res.status());
      if (r.overflow > 0) p.push(`overflow ${r.overflow}px ${r.wide.join(",")}`);
      if (r.h1 !== 1) p.push(`h1=${r.h1}`);
      if (!r.desc || r.desc.length < 70 || r.desc.length > 170) p.push(`desc ${r.desc.length}`);
      if (!r.canonical) p.push("no canonical");
      if (!r.og || !r.ogTitle || !r.tw) p.push("og/twitter missing");
      if (!r.ld || r.ldBad) p.push(`ld ${r.ld} ok / ${r.ldBad} bad`);
      if (r.hidden) p.push(`${r.hidden} animated elements still hidden`);
      if (r.brokenImg.length) p.push("broken img " + r.brokenImg.join(","));
      if (errors.length) p.push("console: " + errors.slice(0, 2).join(" | ").slice(0, 200));
      if (p.length) problems.push(`${w}px ${url.replace(BASE, "")}: ${p.join("; ")}`);
      if (w === 1440) rows.push(`${url.replace(BASE, "") || "/"} | ${r.title.length}c "${r.title}" | desc ${r.desc.length}c | hreflang ${r.hreflang} | ld ${r.ld}`);
    }
  }
  for (const l of links) { const s = (await fetch(BASE + l)).status; if (s !== 200) problems.push(`broken link ${l} -> ${s}`); }
  for (const o of ogs) {
    const r = await fetch(local(o));
    const t = r.headers.get("content-type");
    if (r.status !== 200 || !t.startsWith("image/")) problems.push(`og image ${o} -> ${r.status} ${t}`);
  }
  return `${urls.length} URLs x ${sizes.length} viewports, ${links.size} internal links, ${ogs.size} og images\n\nPROBLEMS (${problems.length}):\n${problems.join("\n") || "none"}\n\nPAGES:\n${rows.join("\n")}`;
}
