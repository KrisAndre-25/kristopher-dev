/**
 * Genera public/og-image.jpg (1200×630) desde og/og.html con Chromium.
 *   npx -y -p playwright node og/build-og.cjs
 * o con NODE_PATH apuntando a otra instalación de Playwright.
 */
const path = require("node:path");
const { chromium } = require("playwright");

(async () => {
  let browser;
  for (const opts of [{}, { channel: "chrome" }, { channel: "msedge" }]) {
    try { browser = await chromium.launch(opts); break; } catch { /* probar el siguiente */ }
  }
  if (!browser) throw new Error("No se encontró Chromium, Chrome ni Edge.");
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto("file:///" + path.resolve(__dirname, "og.html").replace(/\\/g, "/"));
  await page.waitForLoadState("networkidle");
  const out = path.resolve(__dirname, "../public/og-image.jpg");
  await page.screenshot({ path: out, type: "jpeg", quality: 92 });
  await browser.close();
  console.log("Imagen OG generada en", out);
})();
