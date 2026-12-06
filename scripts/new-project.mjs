// npm run new:project "My project" -> content/projects/my-project.ts from the template.
import fs from "node:fs";

const name = process.argv.slice(2).join(" ").trim();
if (!name) {
  console.error('Usage: npm run new:project "Project name"');
  process.exit(1);
}
const slug = name.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const constant = slug.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase()).replace(/^\d/, "p$&");
const target = `content/projects/${slug}.ts`;
if (fs.existsSync(target)) {
  console.error(`${target} already exists.`);
  process.exit(1);
}
const template = fs.readFileSync("content/projects/_template.ts", "utf8")
  .replace(/^\/\/ Copy this file[\s\S]*?\n(?=import)/, "")
  .replace("export const myProject", `export const ${constant}`)
  .replace('slug: "my-project"', `slug: "${slug}"`)
  .replaceAll("my-project", slug)
  .replace(/title: \{ de: "TODO", en: "TODO"/, `title: { de: "${name}", en: "${name}"`);
fs.writeFileSync(target, template);
console.log(`Created ${target}.`);
console.log(`Next: add "${constant}" to the list in content/projects/index.ts, fill in the TODOs, remove draft: true.`);
