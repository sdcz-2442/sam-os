// Prints the static CV pages (out/cv/<variant>.html) to PDF after `next build`:
// out/sam/cv/cv-<variant>.pdf, for every language and focus. Uses the Chrome that is already installed (GitHub's
// Ubuntu runners have one), so nothing is downloaded.
//
// Locally without Chrome the step is skipped with a warning; in CI it fails.
import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright-core";

const OUT = "out";
const LANGUAGES = ["de", "en", "es", "ca", "it"];
// Balanced CVs ("de") and one per focus ("dev-de", "tpo-de").
const VARIANTS = [...LANGUAGES, ...["dev", "tpo"].flatMap((focus) => LANGUAGES.map((language) => `${focus}-${language}`))];
// Spacing levels, see the end of components/cv/cv.css.
const FITS = ["", "cv-compact", "cv-compact cv-tight", "cv-compact cv-tight cv-split"];
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".json": "application/json",
};

if (!existsSync(join(OUT, "cv"))) {
  console.error("cv-pdf: out/cv is missing. Run next build first.");
  process.exit(1);
}

// A tiny static server for out/, aware of the base path and of extensionless URLs.
const server = createServer((request, response) => {
  let path = decodeURIComponent(new URL(request.url ?? "/", "http://x").pathname);
  if (BASE_PATH && path.startsWith(BASE_PATH)) path = path.slice(BASE_PATH.length) || "/";
  const candidates = [path, `${path}.html`, join(path, "index.html")];
  for (const candidate of candidates) {
    const file = normalize(join(OUT, candidate));
    if (!file.startsWith(normalize(OUT))) break;
    if (existsSync(file) && statSync(file).isFile()) {
      response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
      response.end(readFileSync(file));
      return;
    }
  }
  response.writeHead(404);
  response.end();
});
await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();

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
  await page.goto(`http://127.0.0.1:${port}${BASE_PATH}/cv/${variant}`, { waitUntil: "networkidle" });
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
  writeFileSync(file, pdf);
  console.log(`cv-pdf: ${file} (${pages} pages${fit ? `, ${fit}` : ""})`);
}
await browser.close();
server.close();
