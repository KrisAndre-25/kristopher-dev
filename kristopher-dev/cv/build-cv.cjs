/**
 * Genera public/cv/CV_Kristopher_Astudillo.pdf desde cv/cv.html con Chromium
 * (texto seleccionable, una columna, sin encabezado ni pie de página).
 *
 * Requiere Playwright. Si no está instalado en este proyecto:
 *   npx -y -p playwright node cv/build-cv.cjs
 * o con NODE_PATH apuntando a otra instalación de Playwright.
 */
const path = require("node:path");
const fs = require("node:fs");
const { chromium } = require("playwright");
const { PDFDocument } = require("pdf-lib");

/** Metadatos que leen los ATS y buscadores de documentos (Chromium solo copia el <title>). */
const META = {
  title: "CV Kristopher Astudillo - Desarrollador Full Stack y Desarrollador de Software",
  author: "Kristopher André Astudillo Durán",
  subject: "Curriculum vitae - Desarrollador Full Stack, Desarrollador de Software, Desarrollo con IA",
  keywords: [
    "Desarrollador Full Stack", "Desarrollador de Software", "Software Engineer", "Frontend", "Backend",
    "React", "TypeScript", "JavaScript", "Java", "Spring Boot", "Node.js", "API REST", "SQL", "PostgreSQL",
    "AWS", "Docker", "Terraform", "Inteligencia Artificial", "Agentes de IA", "LLM", "Claude Code",
    "Playwright", "Agile", "Scrum", "Kanban",
  ],
};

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

  const pdf = await PDFDocument.load(fs.readFileSync(out));
  pdf.setTitle(META.title);
  pdf.setAuthor(META.author);
  pdf.setSubject(META.subject);
  pdf.setKeywords([META.keywords.join(", ")]);
  pdf.setLanguage("es-CL");
  pdf.setCreator("cv/cv.html + Playwright (Chromium)");
  fs.writeFileSync(out, await pdf.save());
  console.log("CV generado en", out);
})();
