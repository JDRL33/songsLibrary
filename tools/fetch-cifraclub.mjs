#!/usr/bin/env node
/**
 * Fetch a song from cifraclub.com and convert to a .cho (ChordPro) file.
 *
 * CifraClub renders each line as two rows inside a `div.kvMV` block:
 *   1. the chord row: chords separated by spaces (the spaces are the columns)
 *   2. the lyric row: the plain lyric text
 * The importer therefore inserts every `[Chord]` at the exact column the
 * chord occupies in the chord row, i.e. above its syllable in the lyric.
 *
 * Usage: node tools/fetch-cifraclub.mjs <artist-slug> <song-slug> [key] [tempo] [archivo]
 */
import fs from "fs";
import path from "path";
import { structureLines } from "./sections.mjs";

const [, , artist, song, keyArg, tempoArg, fileSlugArg] = process.argv;
if (!artist || !song) {
  console.error("Usage: node tools/fetch-cifraclub.mjs <artist-slug> <song-slug> [key] [tempo] [archivo]");
  process.exit(1);
}

const url = `https://www.cifraclub.com/${artist}/${song}/`;
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36";

async function getText(u) {
  const r = await fetch(u, { headers: { "User-Agent": UA } });
  if (!r.ok) throw new Error(`${u}: HTTP ${r.status}`);
  return r.text();
}

const html = await getText(url);

// --- Title / artist from <title> ---
let title = song;
let artistName = artist.replace(/-/g, " ");
const titleMatch = html.match(/<title>([^<]+)<\/title>/);
if (titleMatch) {
  const parts = titleMatch[1].split(" - ");
  if (parts.length >= 2) {
    const t = decodeEntities(parts[0]).replace(/\s*\(acordes\)\s*$/, "").trim();
    if (t) title = t;
    if (parts[1]) artistName = decodeEntities(parts[1]).trim();
  }
}

// --- Key ("Tonalidad: X") ---
let key = keyArg || "";
const keyM = html.match(/Tonalidad:\s*([A-G][#b]?)/);
if (!key && keyM) key = keyM[1];

// --- Tempo (only if the page provides one) ---
let tempo = tempoArg || "";
if (!tempo) {
  const tempoM = html.match(/Tempo:\s*(\d+)/i);
  if (tempoM) tempo = tempoM[1];
}

// --- Helpers -----------------------------------------------------------------
function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;/g, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

// Split a raw HTML line into chords (with their column) and visible text.
function tokenizeLine(raw) {
  const chords = [];
  let text = "";
  let col = 0;
  const parts = raw.split(/(<b\b[^>]*data-chord-name="[^"]*"[^>]*>[\s\S]*?<\/b>)/g);
  for (const p of parts) {
    if (!p) continue;
    const cm = p.match(/^<b\b[^>]*data-chord-name="([^"]*)"/);
    if (cm) {
      const name = decodeEntities(cm[1]).trim();
      chords.push({ col, name });
      col += name.length;
    } else {
      const visible = decodeEntities(p.replace(/<[^>]*>/g, "").replace(/\u200B/g, ""));
      text += visible;
      col += visible.length;
    }
  }
  return { chords, text };
}

// Insert [Chord] at its column in the lyric. Columns already inserted are
// compensated so later chords keep their original position.
function renderLine(chords, lyric) {
  let out = "";
  let cursor = 0;
  for (const { col, name } of chords) {
    const target = Math.max(cursor, Math.min(lyric.length, col));
    out += lyric.slice(cursor, target) + `[${name}]`;
    cursor = target;
  }
  out += lyric.slice(cursor);
  return out;
}

// Pull section markers such as [Intro], [Estribillo], [Primera Parte] out of
// the text and turn them into ChordPro comments. Any bracketed text in the
// lyric is a marker: real chords always come from <b data-chord-name>.
function splitMarkers(text) {
  const markers = [];
  const clean = text
    .replace(/\[([^\]]+)\]/g, (_, inner) => {
      markers.push(inner.trim());
      return "";
    })
    .replace(/\u200B/g, "");
  return { clean, markers };
}

function cleanLyricText(s) {
  return s
    .replace(/\u200B/g, "")
    .replace(/_/g, "")
    .replace(/-{2,}/g, "-")
    .replace(/\s+$/, "");
}

// --- Body --------------------------------------------------------------------
function extractBody(html) {
  const lines = [];
  const re = /<div class="kvMV">([\s\S]*?)<\/div>/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const block = m[1];
    // Tab content is not part of the song lyric.
    if (/class="tabs"/.test(block) || /<span class="tab">/.test(block)) continue;

    const segments = block
      .replace(/<br\s*\/?>/gi, "\n")
      .split("\n")
      .map(tokenizeLine);

    let pendingChords = [];

    for (const seg of segments) {
      const { clean, markers } = splitMarkers(seg.text);
      // Stray brackets (e.g. editorial notes such as "[F - E7]" split across
      // blocks) are not chords: drop the leftover bracket characters.
      const lyric = cleanLyricText(clean.replace(/[\[\]]/g, ""));
      const hasLyric = lyric.trim().length > 0;

      // Chord row (chords only, no lyric).
      if (seg.chords.length > 0 && !hasLyric) {
        // A marker in the chord row (e.g. "[Intro] F C G") is a structural
        // chord line, not the chords of the next lyric line.
        for (const marker of markers) {
          if (marker) lines.push(`{comment: ${marker}}`);
        }
        if (markers.length) {
          lines.push(seg.chords.map((c) => `[${c.name}]`).join(" "));
        } else {
          // Plain chord row: it belongs to the lyric row that follows.
          if (pendingChords.length) {
            lines.push(pendingChords.map((c) => `[${c.name}]`).join(" "));
          }
          pendingChords = seg.chords.slice();
        }
        continue;
      }

      // Nothing at all (blank row).
      if (!hasLyric) continue;

      const chords = pendingChords.concat(seg.chords);
      pendingChords = [];

      const rendered = chords.length ? renderLine(chords, lyric) : lyric;
      if (rendered.trim()) lines.push(rendered.trimEnd());
      for (const marker of markers) {
        if (marker) lines.push(`{comment: ${marker}}`);
      }
    }

    // A block that only had a chord row (e.g. an intro).
    if (pendingChords.length) {
      const onlyChords = pendingChords.map((c) => `[${c.name}]`).join(" ");
      if (onlyChords) lines.push(onlyChords);
    }
  }
  return lines;
}

// Plain-lyrics fallback (/letra/ page): lyrics have no chords, so they are
// separated by zero-width spaces instead of chord rows.
function extractLetra(html) {
  const lines = [];
  const re = /<div class="kvMV">([\s\S]*?)<\/div>/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const text = decodeEntities(
      m[1].replace(/<br\s*\/?>/gi, "\u200B").replace(/<[^>]*>/g, " ")
    );
    for (const part of text.split(/[\u200B\n]/)) {
      const line = part.replace(/\s+/g, " ").trim();
      if (line) lines.push(line);
    }
  }
  return lines;
}

function hasMusic(lines) {
  return lines.some((line) => {
    if (!/\[[^\]]+\]/.test(line)) return false;
    const withoutChords = line.replace(/\[[^\]]*\]/g, "");
    return /[a-záéíóúñ]/i.test(withoutChords);
  });
}

// Normalize annotation-only lines ("Verso 1", "CORO:", "Puente"...), drop
// empty comments and stray "//" separators used by CifraClub.
const SECTION_WORD =
  /^(verso(\s+[ivx\d]+)?|coro|pre[- ]?coro|puente|final|instrumental|interludio|intro|outro|solo|primera parte|segunda parte|tercera parte|pre coro)$/i;

function cleanupLines(lines) {
  const out = [];
  for (let line of lines) {
    line = line.replace(/^\s+/, "").replace(/\s+$/, "").replace(/\/{2,}/g, "");
    line = line.replace(/^\s+/, "").replace(/\s+$/, "");
    if (!line) continue;
    if (/^\{comment:\s*[-–—]?\s*\}$/.test(line)) continue;

    if (!/\[/.test(line)) {
      const parts = line.split(/\s{2,}/).filter(Boolean);
      if (parts.length && parts.every((p) => SECTION_WORD.test(p.replace(/[.:\s]+$/, "")))) {
        out.push(`{comment: ${parts.map((p) => p.replace(/[.:\s]+$/, "")).join(" · ")}}`);
        continue;
      }
      const m = line.match(
        /^([A-G][#b]?(?:m|maj|min|dim|aug|sus|add)?\d*(?:\/[A-G][#b]?)?)\s{2,}(.+)$/
      );
      if (m && SECTION_WORD.test(m[2].replace(/[.:\s]+$/, ""))) {
        out.push(`[${m[1]}]`);
        out.push(`{comment: ${m[2].trim()}}`);
        continue;
      }
    }
    out.push(line);
  }
  return out;
}

let bodyLines = extractBody(html);

if (!hasMusic(bodyLines)) {
  // Some songs only publish a tablature on the main page; the simplified
  // view usually has the chord/lyric version.
  try {
    const simplified = await getText(url + "simplificada/");
    const alt = extractBody(simplified);
    if (hasMusic(alt)) bodyLines = alt;
  } catch {
    // ignore and fall through to the lyrics page
  }
}

if (!hasMusic(bodyLines)) {
  // Last resort: keep the lyrics, with a note that there are no chords.
  try {
    const letra = await getText(url + "letra/");
    const lyrics = extractLetra(letra);
    if (lyrics.length) {
      bodyLines = ["{comment: Sin acordes disponibles en CifraClub}", ...lyrics];
    }
  } catch {
    // ignore
  }
}

bodyLines = cleanupLines(bodyLines);
bodyLines = structureLines(bodyLines);

// --- Write file ---------------------------------------------------------------
const header = [
  `{title: ${title}}`,
  `{artist: ${artistName}}`,
  key ? `{key: ${key}}` : null,
  tempo ? `{tempo: ${tempo}}` : null,
  `{time: 4/4}`,
]
  .filter(Boolean)
  .join("\n");

const content = header + "\n\n" + bodyLines.join("\n") + "\n";

function slugify(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const dir = "canciones";
fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, (fileSlugArg || slugify(title)) + ".cho");
fs.writeFileSync(file, content, "utf8");
console.log(`WROTE ${file} (${bodyLines.length} lines)`);
