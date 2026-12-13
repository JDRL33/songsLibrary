#!/usr/bin/env node
/**
 * Import every CifraClub song of an artist into canciones/.
 *
 * Runs tools/fetch-cifraclub.mjs once per song (sequential, small delay) and
 * never clobbers a song of a different artist: if the generated slug already
 * belongs to someone else, the file is restored and re-imported with the
 * artist slug appended (same convention as `abba-padre-miel-san-marcos.cho`).
 *
 * Usage: node tools/import-artist.mjs <artist-slug> [--dry]
 */
import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";
import { getArtistSongs, slugify } from "./cifraclub.mjs";

const DIR = "canciones";
const artistSlug = process.argv[2];
const dry = process.argv.includes("--dry");
if (!artistSlug) {
  console.error("Usage: node tools/import-artist.mjs <artist-slug> [--dry]");
  process.exit(1);
}

const { name: artistName, songs } = await getArtistSongs(artistSlug);
if (!songs.length) {
  console.error(`No se encontraron canciones para ${artistSlug}`);
  process.exit(1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Snapshot the library so we can detect (and undo) an accidental overwrite.
const snapshot = new Map();
for (const f of fs.readdirSync(DIR)) {
  if (f.endsWith(".cho")) snapshot.set(f, fs.readFileSync(path.join(DIR, f)));
}

const isPortuguese = (s) =>
  /-(portugues|pt-br|em-portugues)$/.test(s.slug) || /\((portugu[eê]s|pt-br)\)/i.test(s.title);

function run(songSlug, fileSlug) {
  const args = ["tools/fetch-cifraclub.mjs", artistSlug, songSlug];
  if (fileSlug) args.push("", "", fileSlug);
  const res = spawnSync(process.execPath, args, { encoding: "utf8" });
  const out = `${res.stdout || ""}${res.stderr || ""}`.trim();
  const m = out.match(/WROTE (.+?) \((\d+) lines\)/);
  if (!m) return { error: out.split("\n").slice(-1)[0] || "sin salida" };
  return { file: m[1].replace(/\\/g, "/"), lines: Number(m[2]) };
}

const summary = { artist: artistName, slug: artistSlug, total: songs.length, ok: [], noChords: [], renamed: [], skipped: [], errors: [] };
const written = new Set();
const batchBytes = new Map();

// A file name is taken when it already exists in the library or was written
// earlier in this batch. A file from a previous import of the same artist is
// a re-import, so it may be overwritten.
function taken(fileName) {
  if (written.has(fileName)) return true;
  const prev = snapshot.get(fileName);
  if (!prev) return false;
  const prevArtist = (prev.toString("utf8").match(/^\{artist:\s*(.+?)\}/m) || [])[1] || "";
  return prevArtist.trim().toLowerCase() !== artistName.trim().toLowerCase();
}

function importWithUniqueName(song, base, content) {
  const stem = base.replace(/\.cho$/, "");
  const candidates = [
    `${stem}-${slugify(artistName) || artistSlug}`,
    `${stem}-${song.slug}`,
    song.slug,
  ];
  let target = null;
  for (const c of candidates) {
    if (!taken(`${c}.cho`)) {
      target = path.join(DIR, `${c}.cho`);
      break;
    }
  }
  if (!target) target = path.join(DIR, `${stem}-${song.slug}-${Date.now()}.cho`);
  fs.writeFileSync(target, content);
  return target.replace(/\\/g, "/");
}

for (let i = 0; i < songs.length; i++) {
  const song = songs[i];
  const tag = `[${i + 1}/${songs.length}] ${song.title}`;

  if (isPortuguese(song)) {
    summary.skipped.push({ song: song.slug, reason: "versión en portugués" });
    console.log(`SKIP  ${tag} (portugués)`);
    continue;
  }

  let r = run(song.slug);
  if (r.error) {
    summary.errors.push({ song: song.slug, error: r.error });
    console.log(`ERROR ${tag}: ${r.error}`);
    continue;
  }

  let base = path.basename(r.file);
  let content = fs.readFileSync(r.file, "utf8");

  if (taken(base)) {
    // Free the name: restore the file that was there before (either a song of
    // another artist or an earlier song of this same batch), then move this
    // song to a unique name.
    if (batchBytes.has(base)) fs.writeFileSync(path.join(DIR, base), batchBytes.get(base));
    else if (snapshot.has(base)) fs.writeFileSync(path.join(DIR, base), snapshot.get(base));
    else fs.unlinkSync(path.join(DIR, base));

    const target = importWithUniqueName(song, base, content);
    summary.renamed.push({ song: song.slug, file: target, because: "nombre ya usado" });
    console.log(`RENAME ${tag} -> ${path.basename(target)}`);
    base = path.basename(target);
    r = { file: target, lines: r.lines };
  }

  written.add(base);
  content = fs.readFileSync(r.file, "utf8");
  batchBytes.set(base, fs.readFileSync(r.file));
  if (/Sin acordes disponibles en CifraClub/.test(content)) {
    summary.noChords.push({ song: song.slug, file: r.file });
    console.log(`LETRA ${tag} -> ${base} (sin acordes)`);
  } else {
    summary.ok.push({ song: song.slug, file: r.file, lines: r.lines });
    console.log(`OK    ${tag} -> ${base} (${r.lines} líneas)`);
  }

  await sleep(dry ? 0 : 250);
}

console.log("\n=== RESUMEN ===");
console.log(
  JSON.stringify(
    {
      artist: summary.artist,
      total: summary.total,
      importadas: summary.ok.length,
      soloLetra: summary.noChords.map((x) => x.file),
      renombradas: summary.renamed,
      saltadas: summary.skipped,
      errores: summary.errors,
    },
    null,
    2
  )
);
