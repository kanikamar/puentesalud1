/**
 * End-to-end smoke test. Run against a production server:
 *   npm run build && npm start   (in another terminal)
 *   node tests/smoke.mjs [baseUrl]
 * Uses the Playwright package available in the environment.
 */
import { createRequire } from "node:module";
// require() resolves a globally installed Playwright (NODE_PATH) as well as a local one
const { chromium } = createRequire(import.meta.url)("playwright");
import { mkdirSync } from "node:fs";

const BASE = process.argv[2] ?? "http://localhost:3000";
const SHOTS = process.env.SHOTS_DIR;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

let failures = 0;
const check = (cond, msg) => {
  console.log(`${cond ? "✓" : "✗"} ${msg}`);
  if (!cond) failures++;
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));

// 1. Root redirects by Accept-Language
const esCtx = await browser.newContext({ locale: "es-MX", extraHTTPHeaders: { "Accept-Language": "es-MX,es;q=0.9" } });
const esPage = await esCtx.newPage();
await esPage.goto(BASE + "/");
check(esPage.url().endsWith("/es"), `Spanish browser redirected to /es (${esPage.url()})`);
check((await esPage.getAttribute("html", "lang")) === "es", "html lang=es");
await esCtx.close();

// 2. Homepage content
await page.goto(BASE + "/en");
check((await page.textContent("h1")).includes("language barrier"), "Homepage hero heading");
check(await page.locator("text=Explore the Health Library").isVisible(), "Primary CTA visible");
if (SHOTS) await page.screenshot({ path: `${SHOTS}/home-en.png`, fullPage: true });

// 3. Dictionary preview live search
await page.fill("#home-dictionary-search", "riñon");
await page.waitForTimeout(200);
check(await page.locator("#home-dictionary-results >> text=Kidney").isVisible(), "Home dictionary preview: 'riñon' finds Kidney");

// 4. Language switch preserves page
await page.goto(BASE + "/en/medical-dictionary/kidney");
await page.click('nav[aria-label="Choose language"] a[hreflang="es"]');
await page.waitForURL("**/es/medical-dictionary/kidney");
check(page.url().endsWith("/es/medical-dictionary/kidney"), "Language switch keeps the current page");
check((await page.textContent("h1")).includes("Riñón"), "Spanish term page heading");

// 5. Dictionary search, A–Z, category
await page.goto(BASE + "/es/medical-dictionary");
await page.fill("#dictionary-search", "presion");
await page.waitForTimeout(200);
const first = await page.locator("ul.grid li h3").first().textContent();
check(/Presión arterial/.test(first), `Dictionary: 'presion' → first result "${first}"`);
await page.fill("#dictionary-search", "");
await page.getByRole("navigation", { name: "Explorar de la A a la Z" }).getByRole("button", { name: "R", exact: true }).click();
const rCount = await page.locator("ul.grid li").count();
check(rCount > 0, `Dictionary A–Z 'R' shows ${rCount} terms`);
await page.fill("#dictionary-search", "zzzzqq");
await page.waitForTimeout(200);
check(await page.locator("text=Ningún término coincide").isVisible(), "Dictionary empty state");
if (SHOTS) {
  await page.fill("#dictionary-search", "");
  await page.screenshot({ path: `${SHOTS}/dictionary-es.png` });
}

// 6. Health library filters + URL sync + language switch keeps filters
await page.goto(BASE + "/en/health-library");
await page.click('button:has-text("Nutrition")');
check((await page.locator("ul.grid li article").count()) >= 1, "Library category filter shows results");
check(page.url().includes("category=nutrition"), "Filter is reflected in URL");
await page.click('nav[aria-label="Choose language"] a[hreflang="es"]');
await page.waitForURL("**/es/health-library?category=nutrition");
await page.waitForTimeout(300);
check((await page.locator("#library-results-heading").textContent()).includes("Nutrición"), "Filter preserved after switching language");

// 7. Article page
await page.goto(BASE + "/en/health-library/understanding-blood-pressure");
for (const s of ["In plain language", "Clinical definition", "Why it matters", "Common misconceptions", "Visual guide", "References"]) {
  check(await page.locator(`h2:has-text("${s}")`).first().isVisible(), `Article section: ${s}`);
}
check(await page.locator("text=pending medical & linguistic review").first().isVisible(), "Review status shown");
check(await page.locator("text=Educational information only").first().isVisible(), "Disclaimer shown");
if (SHOTS) await page.screenshot({ path: `${SHOTS}/article-en.png`, fullPage: true });

// 8. Research dashboard interaction
await page.goto(BASE + "/en/research");
await page.selectOption("#dataset-select", "adult-hypertension-2017-2018");
await page.click('button:has-text("By age group")');
await page.waitForTimeout(300);
check((await page.locator(".recharts-bar-rectangle").count()) === 3, "Dashboard: hypertension by age renders 3 bars");
await page.selectOption("#dataset-select", "household-food-insecurity");
await page.waitForTimeout(300);
check((await page.locator(".recharts-line").count()) === 1, "Dashboard: line chart renders");
check(await page.locator("text=Correlation is not causation").isVisible(), "Correlation/causation note");
if (SHOTS) await page.screenshot({ path: `${SHOTS}/research-en.png`, fullPage: true });

// 9. Site search
await page.goto(BASE + "/en/search?q=interpreter");
check((await page.locator("main li.card").count()) >= 2, "Site search finds interpreter results");

// 10. Student resources filter
await page.goto(BASE + "/en/student-resources");
await page.selectOption("#resource-status", "submitted");
await page.waitForTimeout(200);
const sub = await page.locator("main ul.grid li").count();
check(sub >= 1 && (await page.locator("main ul.grid li >> text=confirm details on the official website").count()) === sub, "Submitted listings are flagged");

// 11. Guide download
await page.goto(BASE + "/es/healthcare-navigation/requesting-an-interpreter");
const [download] = await Promise.all([page.waitForEvent("download"), page.click('button:has-text("Descargar texto")')]);
check(download.suggestedFilename().endsWith("-es.txt"), `Guide download: ${download.suggestedFilename()}`);

// 12. 404s
for (const p of ["/en/nope", "/es/health-library/no-existe"]) {
  const res = await page.goto(BASE + p);
  check(res.status() === 404, `${p} returns 404`);
}
check(await page.locator("text=Página no encontrada").first().isVisible(), "Localized 404 page");
if (SHOTS) await page.screenshot({ path: `${SHOTS}/404-es.png` });

// 13. Keyboard: skip link is first focusable and works
await page.goto(BASE + "/en");
await page.keyboard.press("Tab");
check((await page.evaluate(() => document.activeElement?.textContent)) === "Skip to main content", "Skip link is first tab stop");

// 14. Mobile menu
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto(BASE + "/en");
await mobile.click('button[aria-controls="mobile-menu"]');
check(await mobile.locator("#mobile-menu >> text=Medical Dictionary").isVisible(), "Mobile menu opens");
await mobile.keyboard.press("Escape");
check(!(await mobile.locator("#mobile-menu").isVisible()), "Mobile menu closes on Escape");
if (SHOTS) await mobile.screenshot({ path: `${SHOTS}/home-mobile.png`, fullPage: true });

const relevantErrors = errors.filter((e) => !/404|Failed to load resource/.test(e));
check(relevantErrors.length === 0, `No browser console errors${relevantErrors.length ? ": " + relevantErrors.join(" | ") : ""}`);

await browser.close();
console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
