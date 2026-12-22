import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { HI } from "../src/hi.js";

const files = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? files(path) : /\.(tsx?|js)$/.test(name) ? [path] : [];
});

// Texts written straight into t("...") or rich("...").
const used = new Set();
for (const file of files("src")) {
  for (const m of readFileSync(file, "utf8").matchAll(/\b(?:t|rich)\(\s*"((?:[^"\\]|\\.)*)"/g)) used.add(m[1]);
}

// Texts kept in data files and passed to t(variable) later. Only sentences and names: not ids, times or code.
const DATA = ["src/site.ts", "src/finder.js", "src/clinic.ts", "src/components/Viewer.tsx", "src/components/FirstVisit.tsx", "src/components/Faq.tsx", "src/components/Team.tsx", "src/pages/About.tsx"];
const SKIP = new Set(["Muskaan", "Aman Raj", "Sector 4, Bokaro Steel City", "Asia/Kolkata"]);
const data = new Set();
for (const file of DATA) {
  for (const m of readFileSync(file, "utf8").matchAll(/"((?:[^"\\]|\\.)*)"/g)) {
    const text = m[1];
    if (text === "Dr. ") continue;
    if (/^[A-Z][A-Za-z'.,!?:()\- ]{3,}/.test(text) && !SKIP.has(text) && !/^(Dr\.\s)?[A-Z][a-z]+ [A-Z][a-z]+$/.test(text) || /^Dr\./.test(text)) data.add(text);
  }
}

test("every text passed to t() or rich() has a Hindi version", () => {
  assert.ok(used.size > 50);
  assert.deepEqual([...used].filter((text) => !(text in HI)), []);
});

test("every sentence and name kept in the data files has a Hindi version", () => {
  assert.ok(data.size > 100);
  assert.deepEqual([...data].filter((text) => !(text in HI)).sort(), []);
});

test("Hindi keeps the same {blanks} as the English text", () => {
  const blanks = (text) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort().join(",");
  const wrong = Object.entries(HI).filter(([en, hi]) => blanks(en) !== blanks(hi)).map(([en]) => en);
  assert.deepEqual(wrong, []);
});

test("no Hindi entry is empty, and whole sentences change", () => {
  const bad = Object.entries(HI).filter(([en, hi]) => !hi.trim() || (hi === en && /[a-z]{4}/i.test(en) && en.split(" ").length > 2)).map(([en]) => en);
  assert.deepEqual(bad, []);
});
