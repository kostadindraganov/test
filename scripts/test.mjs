// Real checks for this repo: required proof files exist and no markdown file is empty.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

let failures = 0;
const fail = (msg) => { console.error(`FAIL ${msg}`); failures++; };

for (const required of ["README.md", "MODAL-TEST.md"]) {
  if (!existsSync(required)) fail(`${required} is missing`);
  else if (readFileSync(required, "utf8").trim().length === 0) fail(`${required} is empty`);
}
if (existsSync("MODAL-TEST.md") && !/modal/i.test(readFileSync("MODAL-TEST.md", "utf8")))
  fail("MODAL-TEST.md does not mention Modal");

const walk = (dir) => readdirSync(dir).flatMap((name) => {
  if (name === ".git" || name === "node_modules") return [];
  const path = join(dir, name);
  return statSync(path).isDirectory() ? walk(path) : [path];
});
for (const file of walk(".").filter((f) => f.endsWith(".md"))) {
  if (readFileSync(file, "utf8").trim().length === 0) fail(`${file} is an empty markdown file`);
}
if (failures) { console.error(`${failures} test failure(s)`); process.exit(1); }
console.log("test: required files present, markdown non-empty");
