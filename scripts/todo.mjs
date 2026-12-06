// Lists what is still to fill in: TODO(sam) markers and "TODO" values in content/.
import fs from "node:fs";
import path from "node:path";

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : full.endsWith(".ts") ? [full] : [];
  });

let count = 0;
for (const file of walk("content")) {
  if (file.endsWith("_template.ts")) continue;
  fs.readFileSync(file, "utf8").split("\n").forEach((line, index) => {
    if (/TODO/.test(line)) {
      count += 1;
      console.log(`${file.split(path.sep).join("/")}:${index + 1}  ${line.trim().slice(0, 110)}`);
    }
  });
}
console.log(count ? `\n${count} open item(s).` : "Nothing left to fill in.");
