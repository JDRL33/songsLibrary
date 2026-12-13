#!/usr/bin/env node
/**
 * List every song CifraClub has for one or more artists (full catalogue,
 * all listing pages).
 *
 * Usage: node tools/list-artist-songs.mjs <artist-slug> [more-slugs...]
 * Output: JSON { "<slug>": { id, name, songs: [{slug,title}] } }
 */
import { getArtistSongs } from "./cifraclub.mjs";

const slugs = process.argv.slice(2);
if (!slugs.length) {
  console.error("Usage: node tools/list-artist-songs.mjs <artist-slug> [...]");
  process.exit(1);
}

const result = {};
for (const slug of slugs) {
  result[slug] = await getArtistSongs(slug);
}

console.log(JSON.stringify(result, null, 2));
