// Records Intro.mov: opens out/intro/<language> (after `next build`) in
// Chrome, steps through the film frame by frame and encodes it with ffmpeg.
//
//   public/sam/intro/intro-<language>-<time>.mp4   one per language and time of day
//   public/sam/intro/poster-<language>.jpg         the cover frame
//   public/sam/intro/manifest.json                 hash of the inputs
//
// Only the greeting slide depends on the time of day, so the other frames are
// captured once per language and shared by its four videos.
//
//   npm run intro:video            record if an input changed since the last run
//   npm run intro:video -- --force record anyway
//   npm run intro:video -- --only=en
//   node scripts/intro-video.mjs --check   warn if the videos are older than their inputs
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { serveStatic } from "./static-server.mjs";

const run = promisify(execFile);
const OUT = "out";
const TARGET = join("public", "sam", "intro");
const LANGUAGES = ["de", "en", "es", "ca", "it"];
const TIMES = ["morning", "afternoon", "evening", "night"];
const FPS = 30;
// The film is laid out at 1920×1080 and captured at 2/3 scale: 1280×720 keeps
// the text sharp at about 2 MB per file.
const SCALE = 2 / 3;
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
// Everything the film is drawn from. A change here means: record again.
const INPUTS = [
  "content/intro.ts",
  "content/profile.ts",
  "content/hobbies.ts",
  "content/cv",
  "components/intro",
  "app/intro",
  "public/sam/photo.webp",
  "scripts/intro-video.mjs",
];

const args = process.argv.slice(2);
const force = args.includes("--force");
const only = args.find((arg) => arg.startsWith("--only="))?.slice(7).split(",");
const languages = only ?? LANGUAGES;

const filesOf = (path) =>
  statSync(path).isDirectory() ? readdirSync(path).sort().flatMap((name) => filesOf(join(path, name))) : [path];
const inputHash = () => {
  const hash = createHash("sha256");
  for (const file of INPUTS.flatMap(filesOf)) hash.update(file).update(readFileSync(file));
  return hash.digest("hex").slice(0, 16);
};
const manifestPath = join(TARGET, "manifest.json");
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : null;
const hash = inputHash();

if (args.includes("--check")) {
  if (manifest?.hash !== hash) console.warn("intro: the slides changed since Intro.mov was recorded. Run npm run intro:video after the build.");
  process.exit(0);
}
if (!force && !only && manifest?.hash === hash) {
  console.log("intro: nothing changed, the videos are up to date (--force records anyway).");
  process.exit(0);
}
if (!existsSync(join(OUT, "intro"))) {
  console.error("intro: out/intro is missing. Run npm run build first.");
  process.exit(1);
}

const { chromium } = await import("playwright-core");
const { default: ffmpeg } = await import("ffmpeg-static");
const server = await serveStatic(OUT, BASE_PATH);
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
const work = mkdtempSync(join(tmpdir(), "intro-"));
mkdirSync(TARGET, { recursive: true });

const pad = (frame) => String(frame).padStart(5, "0");

async function record(language) {
  const started = Date.now();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: SCALE });
  await page.addInitScript(() => {
    window.__introControlled = true;
  });
  await page.goto(`${server.origin}${BASE_PATH}/intro/${language}`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => window.__introSeek && window.__introInfo);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((image) => image.decode().catch(() => {})));
  });
  const info = await page.evaluate(() => window.__introInfo);
  const [variantStart, variantEnd] = info.timeDependentMs;
  const frames = Math.round((info.durationMs / 1000) * FPS);
  const dir = join(work, language);
  for (const folder of ["shared", ...TIMES]) mkdirSync(join(dir, folder), { recursive: true });

  const shoot = async (ms, time, path, quality = 92) => {
    await page.evaluate(([at, when]) => window.__introSeek(at, when), [ms, time]);
    await page.screenshot({ path, type: "jpeg", quality });
  };

  for (let frame = 0; frame < frames; frame += 1) {
    const ms = (frame * 1000) / FPS;
    const dependsOnTime = ms >= variantStart && ms < variantEnd;
    for (const time of dependsOnTime ? TIMES : [TIMES[0]]) {
      await shoot(ms, time, join(dir, dependsOnTime ? time : "shared", `${pad(frame)}.jpg`));
    }
  }
  await shoot(info.posterMs, "morning", join(TARGET, `poster-${language}.jpg`), 82);
  await page.close();

  for (const time of TIMES) {
    const sequence = join(dir, `sequence-${time}`);
    mkdirSync(sequence);
    for (let frame = 0; frame < frames; frame += 1) {
      const own = join(dir, time, `${pad(frame)}.jpg`);
      symlinkSync(existsSync(own) ? own : join(dir, "shared", `${pad(frame)}.jpg`), join(sequence, `${pad(frame)}.jpg`));
    }
    const file = join(TARGET, `intro-${language}-${time}.mp4`);
    await run(ffmpeg, [
      "-y", "-loglevel", "error",
      "-framerate", String(FPS), "-i", join(sequence, "%05d.jpg"),
      "-c:v", "libx264", "-preset", "medium", "-crf", "23", "-tune", "animation",
      "-profile:v", "high", "-level", "4.1", "-pix_fmt", "yuv420p",
      "-movflags", "+faststart",
      file,
    ]);
    console.log(`intro: ${file} (${(statSync(file).size / 1e6).toFixed(1)} MB)`);
  }
  rmSync(dir, { recursive: true, force: true });
  console.log(`intro: ${language} done in ${Math.round((Date.now() - started) / 1000)} s`);
}

try {
  // Two languages at a time: Chrome draws while ffmpeg encodes the other.
  const waiting = [...languages];
  await Promise.all(
    [0, 1].map(async () => {
      while (waiting.length) await record(waiting.shift());
    }),
  );
  if (!only) writeFileSync(manifestPath, `${JSON.stringify({ hash, fps: FPS, width: 1280, height: 720, languages: LANGUAGES, times: TIMES }, null, 2)}\n`);
  // So a preview of out/ shows the new files without another build.
  if (existsSync(OUT)) {
    mkdirSync(join(OUT, "sam", "intro"), { recursive: true });
    for (const name of readdirSync(TARGET)) copyFileSync(join(TARGET, name), join(OUT, "sam", "intro", name));
  }
} finally {
  await browser.close();
  server.close();
  rmSync(work, { recursive: true, force: true });
}
