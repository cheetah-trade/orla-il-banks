/**
 * What a person reads before connecting a bank: the README's Supported table
 * and the commands they copy. Both drift by hand, so they are held here.
 */
import { deepStrictEqual } from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { COMPANIES } from "../dist/companies.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

/** The rows of the first table under `heading`, as cells, header row first. */
function table(markdown, heading) {
  const lines = markdown.split(/\r?\n/);
  const from = lines.indexOf(heading);
  if (from < 0) throw new Error(`no ${heading}`);
  const rows = [];
  for (const line of lines.slice(from + 1)) {
    if (line.startsWith("|")) {
      if (!/^\|[-| ]+\|$/.test(line)) rows.push(line.split("|").slice(1, -1).map((c) => c.trim()));
    } else if (rows.length > 0) break;
  }
  return rows;
}

/** Id (without backticks) to the cell of the column named `column`. */
function byId(rows, column) {
  const at = rows[0].indexOf(column);
  if (at < 0) throw new Error(`no column ${column}`);
  return Object.fromEntries(rows.slice(1).map((r) => [r[0].replaceAll("`", ""), r[at]]));
}

test("the README's Live-checked column is the Results table of docs/live-check.md", () => {
  const readme = byId(table(read("README.md"), "## Supported"), "Live-checked");
  const results = byId(table(read("docs/live-check.md"), "## Results"), "Live-checked (date, version, where)");
  deepStrictEqual(Object.keys(readme).sort(), Object.keys(COMPANIES).sort());
  deepStrictEqual(readme, results);
});

test("every command a person copies names the version in package.json", () => {
  const { version } = JSON.parse(read("package.json"));
  for (const path of ["README.md", "docs/live-check.md", "templates/github-actions/orla-il-banks.yml"]) {
    const named = [...read(path).matchAll(/orla-il-banks@([0-9][^\s`]*)/g)].map((m) => m[1]);
    deepStrictEqual([...new Set(named)], [version], path);
  }
  deepStrictEqual(/^Version: (.+)$/m.exec(read("docs/live-check.md"))?.[1], version);
});
