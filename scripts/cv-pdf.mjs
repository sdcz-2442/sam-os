// Prints the static CV pages (out/cv/<variant>.html) to PDF after `next build`:
// out/sam/cv/cv-<variant>.pdf, for every language and focus. Uses the Chrome that is already installed (GitHub's
// Ubuntu runners have one), so nothing is downloaded.
//
// Locally without Chrome the step is skipped with a warning; in CI it fails.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { PDFDocument } from "pdf-lib";
import { chromium } from "playwright-core";
import { serveStatic } from "./static-server.mjs";

const OUT = "out";
const LANGUAGES = ["de", "en", "es", "ca", "it"];
// Balanced CVs ("de") and one per focus ("dev-de", "tpo-de").
const VARIANTS = [...LANGUAGES, ...["dev", "tpo"].flatMap((focus) => LANGUAGES.map((language) => `${focus}-${language}`))];
// Spacing levels, see the end of components/cv/cv.css.
const FITS = ["", "cv-compact", "cv-compact cv-tight", "cv-compact cv-tight cv-split"];
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

if (!existsSync(join(OUT, "cv"))) {
  console.error("cv-pdf: out/cv is missing. Run next build first.");
  process.exit(1);
}

// Language, author and title in the PDF itself, so screen readers and
// applicant tracking systems read the CV in the right language.
async function withMetadata(pdf, { lang, author, title }) {
  const doc = await PDFDocument.load(pdf);
  doc.setLanguage(lang);
  doc.setAuthor(author);
  doc.setTitle(title);
  return Buffer.from(await doc.save({ updateFieldAppearances: false }));
}

const server = await serveStatic(OUT, BASE_PATH);

let browser;
try {
  browser = await chromium.launch(
    process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" },
  );
} catch (error) {
  server.close();
  if (process.env.CI) {
    console.error("cv-pdf: Chrome is required in CI.", error);
    process.exit(1);
  }
  console.warn("cv-pdf: Chrome not found, the CV PDFs were not generated. Set CHROME_PATH to enable.");
  process.exit(0);
}

mkdirSync(join(OUT, "sam", "cv"), { recursive: true });
const page = await browser.newPage();
for (const variant of VARIANTS) {
  await page.goto(`${server.origin}${BASE_PATH}/cv/${variant}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const file = join(OUT, "sam", "cv", `cv-${variant}.pdf`);
  // Her template keeps the CV to two pages. Try the master spacing first, then
  // tighter fallbacks (cv.css) until it fits.
  let pages = 0;
  let pdf;
  let fit = "";
  for (fit of FITS) {
    await page.evaluate((classes) => {
      const sheet = document.querySelector(".cv-sheet");
      sheet?.classList.remove("cv-compact", "cv-tight", "cv-split");
      if (classes) sheet?.classList.add(...classes.split(" "));
    }, fit);
    pdf = await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true });
    pages = (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) ?? []).length;
    if (pages <= 2) break;
  }
  if (pages > 2) {
    console.error(`cv-pdf: ${variant} needs ${pages} pages even with the tightest spacing.`);
    process.exitCode = 1;
  }
  const meta = await page.evaluate(() => ({
    lang: document.querySelector(".cv-sheet")?.getAttribute("lang") ?? document.documentElement.lang,
    author: document.querySelector(".cv-sheet h1")?.textContent?.trim() ?? "",
    title: document.title,
  }));
  writeFileSync(file, await withMetadata(pdf, meta));
  console.log(`cv-pdf: ${file} (${pages} pages${fit ? `, ${fit}` : ""})`);
}
await browser.close();
server.close();
