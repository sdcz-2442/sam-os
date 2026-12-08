// The CV PDFs are printed after `next build` (scripts/cv-pdf.mjs) into out/,
// so the dev server has none and the CV download would 404. In development,
// copy the last built PDFs into public/sam/cv (ignored by git).
import { cpSync, existsSync, mkdirSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Relative to this file: the dev server may start from another folder.
const inWorkshop = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));

export function copyBuiltCvPdfs() {
  const from = inWorkshop("out/sam/cv");
  const to = inWorkshop("public/sam/cv");
  if (!existsSync(from)) {
    console.warn("dev: no built CV PDFs yet, so the CV download needs `npm run build` once.");
    return;
  }
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
  const built = statSync(from).mtime.toLocaleString("sv-SE").slice(0, 16);
  console.log(`dev: CV PDFs copied from the last build (${built}); rebuild after CV changes.`);
}
