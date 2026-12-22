import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { advise, AREAS, SYMPTOMS } from "../src/finder.js";

const site = readFileSync("src/site.ts", "utf8");
const ids = [...site.matchAll(/\{ id: "(\w+)", name:/g)].map((m) => m[1]);

test("treatments have unique ids", () => {
  assert.equal(ids.length, 11);
  assert.equal(new Set(ids).size, ids.length);
});

test("every treatment the finder suggests exists", () => {
  for (const a of AREAS) for (const s of SYMPTOMS) for (const id of advise(a.id, s.id).treat) assert.ok(ids.includes(id), id);
});

test("every treatment is handled by a dentist who is listed", () => {
  const dentists = [...site.matchAll(/dentists: \[([\s\S]*?)\n  \],/g)][0][1];
  for (const m of site.matchAll(/dentist: "([^"]+)"/g)) assert.ok(dentists.includes(`name: "${m[1]}"`), m[1]);
});
