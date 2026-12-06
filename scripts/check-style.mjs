// Writing rules (CLAUDE.md): no em dashes anywhere we write, and no ß in Swiss
// German. Runs before every build; a hit fails the build with file and line.
import fs from "node:fs";
import path from "node:path";

const roots = ["content", "components", "app", "lib", "docs", "README.md", "CLAUDE.md"];
const files = roots.flatMap((root) => {
  if (!fs.existsSync(root)) return [];
  if (fs.statSync(root).isFile()) return [root];
  const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : /\.(ts|tsx|md|css)$/.test(entry.name) ? [full] : [];
    });
  return walk(root);
});

const problems = [];
for (const file of files) {
  const lines = fs.readFileSync(file, "utf8").split("\n");
  const germanFile = /[\/]de\.ts$/.test(file);
  lines.forEach((line, index) => {
    if (line.includes("—")) problems.push(`${file}:${index + 1} em dash`);
    if (line.includes("ß") && (germanFile || /\bde:/.test(line))) problems.push(`${file}:${index + 1} ß in German (write ss)`);
  });
}
if (problems.length) {
  console.error(`Style check failed:\n${problems.join("\n")}`);
  process.exit(1);
}
console.log(`style: ${files.length} files ok`);
