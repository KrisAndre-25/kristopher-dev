/**
 * Genera public/cv/CV_Kristopher_Astudillo.pdf desde cv/cv.html con Chromium
 * (texto seleccionable, una columna, sin encabezado ni pie de página).
 *
 * Requiere Playwright. Si no está instalado en este proyecto:
 *   npx -y -p playwright node cv/build-cv.cjs
 * o con NODE_PATH apuntando a otra instalación de Playwright.
 */
const path = require("node:path");
const { chromium } = require("playwright");

(async () => {
  const src = path.resolve(__dirname, "cv.html");
  const out = path.resolve(__dirname, "../public/cv/CV_Kristopher_Astudillo.pdf");
  // Usa el Chromium de Playwright; si no está descargado, Chrome o Edge del sistema.
  let browser;
  for (const opts of [{}, { channel: "chrome" }, { channel: "msedge" }]) {
    try {
      browser = await chromium.launch(opts);
      break;
    } catch {
      /* probar el siguiente */
    }
  }
  if (!browser) throw new Error("No se encontró Chromium, Chrome ni Edge.");
  const page = await browser.newPage();
  await page.goto("file:///" + src.replace(/\\/g, "/"));
  await page.pdf({ path: out, format: "A4", printBackground: false, preferCSSPageSize: true });
  await browser.close();
  console.log("CV generado en", out);
})();
