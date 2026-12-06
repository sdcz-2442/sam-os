// Turns docs/FEATURES.md into content/backlog.json for the Reminders app.
// Runs before dev, build and typecheck; the JSON is generated, not committed.
import fs from "node:fs";

const source = fs.readFileSync("docs/FEATURES.md", "utf8");
const tickets = source
  .split(/^## /m)
  .slice(1)
  .map((block) => {
    const [heading, ...rest] = block.split("\n");
    const [, id = "", title = ""] = heading.match(/^(f-\d+)\s*\S\s*(.*)$/) ?? [];
    const field = (name) => rest.find((line) => line.startsWith(`- ${name}:`))?.slice(name.length + 3).trim() ?? "";
    return { id, title: title.trim(), status: field("Status") || "todo", story: field("Story"), acceptance: field("Acceptance") };
  })
  .filter((ticket) => ticket.id);

fs.writeFileSync("content/backlog.json", `${JSON.stringify(tickets, null, 2)}\n`);
console.log(`backlog: ${tickets.length} tickets`);
