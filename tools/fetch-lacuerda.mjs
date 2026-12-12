#!/usr/bin/env node
/**
 * Fetch a song from lacuerda.net and convert to a .cho (ChordPro) file.
 * Usage: node tools/fetch-lacuerda.mjs <artist-slug> <song-slug> <category> [key] [tempo]
 * Example: node tools/fetch-lacuerda.mjs montesanto como_david adoracion Am 140
 */
import fs from "fs";
import path from "path";

const [,, artist, song, category, keyArg, tempoArg] = process.argv;
if (!artist || !song || !category) {
  console.error("Usage: node tools/fetch-lacuerda.mjs <artist-slug> <song-slug> <category> [key] [tempo]");
  process.exit(1);
}

const url = `https://acordes.lacuerda.net/${artist}/${song}`;
const res = await fetch(url, {
  headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" }
});
if (!res.ok) {
  console.error(`Failed to fetch ${url}: ${res.status}`);
  process.exit(2);
}
const html = await res.text();

// Extract title
const titleMatch = html.match(/<meta property="og:title" content="([^"]+)"/i) || html.match(/<TITLE>([^<]+)<\/TITLE>/i);
let title = titleMatch ? titleMatch[1] : song;
title = title.replace(/:\s*Acordes.*$/i, "").replace(/\s*\(.*?\)\s*$/, "").trim();
// Clean artist name
let artistName = artist.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase());
const artistMatch = html.match(/<div class='mhTit'[^>]*>.*?<a href=\/([^\/]+)\/>([^<]+)<\/a>/i);
if (artistMatch) artistName = artistMatch[2].trim();

// Grab the longest <pre> block (the chord sheet)
const pres = [...html.matchAll(/<pre[^>]*>([\s\S]*?)<\/pre>/gi)];
let best = "";
for (const p of pres) if (p[1].length > best.length) best = p[1];
if (!best) {
  console.error("No chord sheet found");
  process.exit(3);
}

// Convert lacuerda <A>Chord</A> markup to ChordPro [Chord]
let body = best
  .replace(/<a[^>]*>(.*?)<\/a>/gi, "[$1]")
  .replace(/<[^>]+>/g, "")
  .replace(/&nbsp;/g, " ")
  .replace(/&amp;/g, "&")
  .replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'")
  .replace(/&#x27;/g, "'")
  .replace(/\r/g, "");

// Try to detect key from first chord if not provided
let key = keyArg || "";
if (!key) {
  const m = body.match(/\[([A-G][#b]?m?[^\]]*)\]/);
  if (m) key = m[1];
}
const tempo = tempoArg || "";

function slugify(s) {
  return s.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const header = [
  `{title: ${title}}`,
  `{artist: ${artistName}}`,
  key ? `{key: ${key}}` : null,
  tempo ? `{tempo: ${tempo}}` : null,
].filter(Boolean).join("\n");

const content = header + "\n\n" + body.trim() + "\n";

const dir = path.join("canciones", category);
fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, slugify(title) + ".cho");
fs.writeFileSync(file, content, "utf8");
console.log(`WROTE ${file} (${body.trim().split("\n").length} lines)`);
