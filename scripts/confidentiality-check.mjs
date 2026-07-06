#!/usr/bin/env node
// Confidentiality gate (spec Step 7). Scans every git-tracked file for real
// client identifiers. Any match fails the build. Add real VA names or other
// identifiers to BLOCKLIST as they come up.
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

const BLOCKLIST = [
  "parentis",
  "jingoo",
  "caream",
  "axiscare",
  "wellsky",
  "15sfgpPDbrTtLkhyUDM5",
];

const files = execSync("git ls-files --cached --others --exclude-standard", {
  encoding: "utf-8",
})
  .split("\n")
  .filter(Boolean)
  // This script must name the blocked terms, so it exempts itself.
  .filter((f) => f !== "scripts/confidentiality-check.mjs");

let failed = false;
for (const file of files) {
  let content;
  try {
    content = readFileSync(file, "utf-8").toLowerCase();
  } catch {
    continue; // binary or unreadable
  }
  for (const term of BLOCKLIST) {
    if (content.includes(term.toLowerCase())) {
      console.error(`BLOCKED: "${term}" found in ${file}`);
      failed = true;
    }
  }
}

if (failed) {
  console.error("\nConfidentiality gate FAILED — remove the identifiers above.");
  process.exit(1);
}
console.log(`Confidentiality gate passed (${files.length} files scanned).`);
