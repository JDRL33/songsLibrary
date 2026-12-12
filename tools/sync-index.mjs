import { execSync } from "child_process";
import fs from "fs";

const out = execSync("node tools/build-index.mjs", { encoding: "utf8" });
const rows = out.trim().split("\n").filter(Boolean);
const section = [
  "## Índice",
  "",
  "| Canción | Categoría | Tono | Archivo |",
  "|---|---|---|---|",
  ...rows,
  "",
].join("\n");

let readme = fs.readFileSync("README.md", "utf8");
const start = readme.indexOf("## Índice");
const end = readme.indexOf("## Importar desde la web");
if (start === -1 || end === -1 || end < start) {
  console.error("No se pudo localizar la sección de índice en README.md");
  process.exit(1);
}
readme = readme.slice(0, start) + section + "\n" + readme.slice(end);
fs.writeFileSync("README.md", readme);
console.log(`Índice regenerado con ${rows.length} canciones.`);
