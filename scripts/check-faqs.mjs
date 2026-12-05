/**
 * After `npm run build`, fail when a page shows FAQ <details> without a
 * matching FAQPage JSON-LD, or when any question or answer string differs.
 *
 * Usage: node scripts/check-faqs.mjs
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { normalizeText } from "./html-text.mjs";

const ROOT = process.cwd();
const ROOTS = [join(ROOT, ".next/server/app"), join(ROOT, ".next/server/pages"), join(ROOT, "out")];

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, name.name);
    if (name.isDirectory()) walk(path, out);
    else if (name.name.endsWith(".html")) out.push(path);
  }
  return out;
}

function visibleFaqs(html) {
  const faqs = [];
  const re = /<details\b[^>]*>([\s\S]*?)<\/details>/gi;
  let match;
  while ((match = re.exec(html))) {
    const block = match[1];
    const summary = block.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i);
    if (!summary) continue;
    const answer = block.slice(summary.index + summary[0].length);
    faqs.push({
      question: normalizeText(summary[1]),
      answer: normalizeText(answer),
    });
  }
  return faqs.filter((faq) => faq.question);
}

function schemaFaqs(html) {
  const faqs = [];
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = re.exec(html))) {
    let data;
    try {
      data = JSON.parse(match[1]);
    } catch {
      continue;
    }
    const nodes = [];
    const walkNodes = (node) => {
      if (!node || typeof node !== "object") return;
      if (Array.isArray(node)) return node.forEach(walkNodes);
      nodes.push(node);
      if (node["@graph"]) walkNodes(node["@graph"]);
    };
    walkNodes(data);
    for (const node of nodes) {
      const type = node["@type"];
      const types = Array.isArray(type) ? type : [type];
      if (!types.includes("FAQPage") || !Array.isArray(node.mainEntity)) continue;
      for (const entity of node.mainEntity) {
        faqs.push({
          question: normalizeText(String(entity.name ?? "")),
          answer: normalizeText(String(entity.acceptedAnswer?.text ?? "")),
        });
      }
    }
  }
  return faqs;
}

function sameList(a, b) {
  if (a.length !== b.length) return false;
  return a.every((item, i) => item.question === b[i].question && item.answer === b[i].answer);
}

function main() {
  const files = ROOTS.flatMap((dir) => walk(dir));
  if (files.length === 0) {
    console.error("check-faqs: no prerendered HTML found. Run npm run build first.");
    process.exit(1);
  }

  const problems = [];
  let pagesWithFaqs = 0;
  for (const file of files) {
    const html = readFileSync(file, "utf8");
    const visible = visibleFaqs(html);
    const schema = schemaFaqs(html);
    if (visible.length === 0 && schema.length === 0) continue;
    pagesWithFaqs += 1;
    const label = relative(ROOT, file);
    if (visible.length === 0) {
      problems.push(`${label}: FAQPage JSON-LD with no visible FAQ`);
      continue;
    }
    if (schema.length === 0) {
      problems.push(`${label}: visible FAQ with no FAQPage JSON-LD (${visible.length} questions)`);
      continue;
    }
    if (!sameList(visible, schema)) {
      problems.push(`${label}: visible FAQ (${visible.length}) does not match FAQPage JSON-LD (${schema.length})`);
      const limit = Math.max(visible.length, schema.length);
      for (let i = 0; i < limit; i += 1) {
        const left = visible[i];
        const right = schema[i];
        if (!left || !right || left.question !== right.question || left.answer !== right.answer) {
          problems.push(`  Q${i + 1} visible: ${left ? left.question : "(missing)"}`);
          problems.push(`  Q${i + 1} schema:  ${right ? right.question : "(missing)"}`);
          if (left && right && left.question === right.question) {
            problems.push(`  answer visible: ${left.answer.slice(0, 180)}`);
            problems.push(`  answer schema:  ${right.answer.slice(0, 180)}`);
          }
          break;
        }
      }
    }
  }

  if (problems.length) {
    console.error(`check-faqs: ${problems.length} problem(s)`);
    for (const problem of problems) console.error(`  ${problem}`);
    process.exit(1);
  }
  console.log(`check-faqs: ${pagesWithFaqs} FAQ pages match their JSON-LD`);
}

main();
