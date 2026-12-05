/**
 * After `npm run build`, read every prerendered HTML file and fail when:
 * - a page has zero or more than one h1
 * - an h1–h3 textContent glues a lowercase letter or "&" to the next capital
 *   (`DeckRepair`, `MaintenancePortland`, `Siding &Deck`)
 *
 * Usage: node scripts/check-headings.mjs
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { textContent } from "./html-text.mjs";

const ROOT = process.cwd();
const ROOTS = [join(ROOT, ".next/server/app"), join(ROOT, ".next/server/pages"), join(ROOT, "out")];
const GLUE = /[a-z&][A-Z]/;

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, name.name);
    if (name.isDirectory()) walk(path, out);
    else if (name.name.endsWith(".html")) out.push(path);
  }
  return out;
}

function headings(html, tag) {
  const found = [];
  const re = new RegExp(`<${tag}\\b[^>]*>`, "gi");
  let match;
  while ((match = re.exec(html))) {
    const start = match.index + match[0].length;
    const close = html.toLowerCase().indexOf(`</${tag}>`, start);
    if (close === -1) break;
    found.push(textContent(html.slice(start, close)));
    re.lastIndex = close + tag.length + 3;
  }
  return found;
}

function main() {
  const files = ROOTS.flatMap((dir) => walk(dir)).filter((file) => {
    const html = readFileSync(file, "utf8");
    return /<html[\s>]|<body[\s>]|<main[\s>]/i.test(html);
  });
  if (files.length === 0) {
    console.error("check-headings: no prerendered HTML found. Run npm run build first.");
    process.exit(1);
  }

  const problems = [];
  for (const file of files) {
    const html = readFileSync(file, "utf8");
    const h1 = headings(html, "h1");
    const label = relative(ROOT, file);
    if (h1.length !== 1) problems.push(`${label}: expected 1 h1, found ${h1.length}`);
    for (const tag of ["h1", "h2", "h3"]) {
      for (const text of headings(html, tag)) {
        const hit = text.match(GLUE);
        if (hit) problems.push(`${label}: <${tag}> glues "${hit[0]}" in "${text.replace(/\s+/g, " ").trim()}"`);
      }
    }
  }

  if (problems.length) {
    console.error(`check-headings: ${problems.length} problem(s)`);
    for (const problem of problems) console.error(`  ${problem}`);
    process.exit(1);
  }
  console.log(`check-headings: ${files.length} pages ok`);
}

main();
