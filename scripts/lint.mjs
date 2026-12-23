// Lint: every JSON file parses, markdown files end with a newline and contain no tab characters.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

let failures = 0;
const fail = (msg) => { console.error(`FAIL ${msg}`); failures++; };
const walk = (dir) => readdirSync(dir).flatMap((name) => {
  if (name === ".git" || name === "node_modules") return [];
  const path = join(dir, name);
  return statSync(path).isDirectory() ? walk(path) : [path];
});
for (const file of walk(".")) {
  const text = readFileSync(file, "utf8");
  if (file.endsWith(".json")) {
    try { JSON.parse(text); } catch (e) { fail(`${file} is not valid JSON: ${e.message}`); }
  }
  if (file.endsWith(".md")) {
    if (text.length && !text.endsWith("\n")) fail(`${file} does not end with a newline`);
    if (text.includes("\t")) fail(`${file} contains tab characters`);
  }
}
if (failures) { console.error(`${failures} lint failure(s)`); process.exit(1); }
console.log("lint: JSON valid, markdown clean");
