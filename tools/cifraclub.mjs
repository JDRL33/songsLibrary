/**
 * Shared CifraClub helpers: browser-ish HTTP client + full artist catalogue.
 *
 * CifraClub's artist landing page (`/<artist-slug>/`) only lists the popular
 * songs. The complete catalogue is behind "Ver más":
 *   /explorar/musicas/?artist=<artist-id>&order=alphabetical&page=<n>
 * and is paginated at 50 songs per page.
 */
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36";

const BASE = "https://www.cifraclub.com";

export async function getText(url) {
  const r = await fetch(url, { headers: { "User-Agent": UA } });
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return r.text();
}

export function decodeEntities(s) {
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

export function slugify(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Return { id, name, songs: [{ slug, title }] } for one artist slug, reading
 * every page of the alphabetical listing.
 */
export async function getArtistSongs(artistSlug) {
  const page = await getText(`${BASE}/${artistSlug}/`);
  const nameM = page.match(/<title>([^<]*)<\/title>/);
  const name = nameM ? decodeEntities(nameM[1].split(":")[0].trim()) : artistSlug;
  const idM = page.match(/\/explorar\/musicas\/\?artist=(\d+)/);
  if (!idM) return { id: null, name, songs: [] };

  const songs = [];
  const seen = new Set();
  const songRe = new RegExp(`href="/${artistSlug}/([a-z0-9-]+)/"`, "g");

  for (let pageNo = 1; ; pageNo++) {
    const html = await getText(
      `${BASE}/explorar/musicas/?artist=${idM[1]}&order=alphabetical&page=${pageNo}`
    );
    let found = 0;
    let m;
    while ((m = songRe.exec(html)) !== null) {
      found++;
      const songSlug = m[1];
      if (seen.has(songSlug)) continue;
      seen.add(songSlug);
      // The anchor is followed by the song name in a <p ... primaryLabel>.
      const after = html.slice(m.index, m.index + 2000);
      const tm = after.match(/primaryLabel[^>]*>([\s\S]*?)<\/p>/);
      const title = tm
        ? decodeEntities(tm[1].replace(/<[^>]*>/g, "")).trim()
        : songSlug;
      songs.push({ slug: songSlug, title });
    }
    if (found < 50) break;
  }

  return { id: idM[1], name, songs };
}

export { BASE, UA };
