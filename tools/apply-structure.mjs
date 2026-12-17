#!/usr/bin/env node
/**
 * Aplica structureLines() a todas las canciones existentes en canciones/.
 * Convierte `{comment: Coro}` etc. en bloques `{start_of_chorus}...{end_of_chorus}`.
 *
 * Usage: node tools/apply-structure.mjs
 */
import fs from "fs";
import path from "path";
import { structureLines } from "./sections.mjs";

const DIR = "canciones";
let changed = 0;
let skipped = 0;
let alreadyStructured = 0;

for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith(".cho"))) {
  const full = path.join(DIR, file);
  const content = fs.readFileSync(full, "utf8");
  if (/\{start_of_/.test(content)) {
    alreadyStructured++;
    continue;
  }
  const sep = content.indexOf("\n\n");
  if (sep === -1) {
    skipped++;
    continue;
  }
  const header = content.slice(0, sep);
  const body = content.slice(sep + 2).replace(/\n$/, "");
  const lines = body.split(/\r?\n/);
  const next = structureLines(lines);
  if (next === lines) {
    skipped++;
    continue;
  }
  const updated = `${header}\n\n${next.join("\n").replace(/\s+$/, "")}\n`;
  if (updated !== content) {
    fs.writeFileSync(full, updated, "utf8");
    changed++;
  }
}

console.log(
  `Estructuras actualizadas: ${changed}, sin marcadores: ${skipped}, ya estructuradas: ${alreadyStructured}`
);
