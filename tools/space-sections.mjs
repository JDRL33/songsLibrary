#!/usr/bin/env node
/**
 * Inserta una línea en blanco entre bloques de sección
 * (`{end_of_...}` seguido de `{start_of_...}`) en todas las canciones,
 * para que visores ChordPro como Zamar muestren un espacio entre estrofas.
 *
 * Usage: node tools/space-sections.mjs
 */
import fs from "fs";
import path from "path";

const DIR = "canciones";
let changed = 0;
let unchanged = 0;

for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith(".cho"))) {
  const full = path.join(DIR, file);
  const content = fs.readFileSync(full, "utf8");
  const lines = content.split(/\r?\n/);
  const out = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    out.push(line);
    if (/^\{end_of_[a-z_]+\}\s*$/.test(line.trim())) {
      const next = lines[i + 1];
      if (next !== undefined && next.trim() !== "") out.push("");
    }
  }

  const updated = out.join(content.includes("\r\n") ? "\r\n" : "\n");
  if (updated !== content) {
    fs.writeFileSync(full, updated, "utf8");
    changed++;
  } else {
    unchanged++;
  }
}

console.log(`Canciones con espacio entre secciones: ${changed}, sin cambios: ${unchanged}`);
