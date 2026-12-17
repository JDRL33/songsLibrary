/**
 * Convierte los marcadores de sección (`{comment: Coro}`, `{comment: Verso 1}`,
 * `{comment: Puente}`, ...) en bloques ChordPro con inicio y fin:
 *
 *   {start_of_chorus: Coro}
 *   ...
 *   {end_of_chorus}
 *
 * Los comentarios que no son secciones (notas, acordes sueltos, etc.) se
 * conservan tal cual.
 */

const SECTION_RE =
  /^(intro|verso(?:\s+(?:[ivx]+|\d+))?|coro(?:\s+\d+)?|estribillo(?:\s+\d+)?|pre[-\s]?coro(?:\s+\d+)?|puente(?:\s+\d+)?|bridge(?:\s+\d+)?|chorus(?:\s+\d+)?|final(?:\s+\d+)?|outro|instrumental(?:\s+\d+)?|interl[uú]dio(?:\s+\d+)?|interlude(?:\s+\d+)?|solo(?:\s+\d+)?|riff|tag|(?:primera|segunda|tercera) parte)$/i;

const SECTION_COMMENT_RE = /^\{comment:\s*(.+?)\s*\}$/;

function canonicalLabel(raw) {
  let label = raw
    .replace(/[.:\s]+$/, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();

  let m;
  if ((m = label.match(/^pre[-\s]?coro(\s+\d+)?$/))) {
    label = `pre-coro${m[1] || ""}`;
  } else if ((m = label.match(/^chorus(\s+\d+)?$/))) {
    label = `coro${m[1] || ""}`;
  } else if ((m = label.match(/^bridge(\s+\d+)?$/))) {
    label = `puente${m[1] || ""}`;
  } else if ((m = label.match(/^interl[uú]dio(\s+\d+)?$/))) {
    label = `interludio${m[1] || ""}`;
  } else if ((m = label.match(/^interlude(\s+\d+)?$/))) {
    label = `interludio${m[1] || ""}`;
  } else if ((m = label.match(/^outro(\s+\d+)?$/))) {
    label = `final${m[1] || ""}`;
  }

  return label
    .split(" ")
    .map((w) => {
      if (/^[ivx]+$/.test(w)) return w.toUpperCase();
      if (w === "pre-coro") return "Pre-Coro";
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(" ");
}

function sectionKind(label) {
  const lower = label.toLowerCase();
  if (/^(coro|estribillo)/.test(lower)) return "chorus";
  if (/^(puente|bridge)/.test(lower)) return "bridge";
  return "verse";
}

function parseSectionMarker(line) {
  const cm = line.match(SECTION_COMMENT_RE);
  if (!cm) return null;
  const raw = cm[1].trim();
  if (!SECTION_RE.test(raw.replace(/[.:\s]+$/, ""))) return null;
  const label = canonicalLabel(raw);
  return { type: sectionKind(label), label };
}

function block(type, label, content) {
  const body = content.filter((l) => l.trim().length > 0);
  if (!body.length) return [];
  const start = label
    ? `{start_of_${type}: ${label}}`
    : `{start_of_${type}}`;
  return [start, ...body, `{end_of_${type}}`];
}

/**
 * Transforma las líneas del cuerpo de una canción. Si no hay ningún marcador
 * de sección devuelve las líneas sin cambios. Las líneas previas al primer
 * marcador se agrupan en una sección (Intro si empieza con "Intro", si no
 * Verso).
 */
export function structureLines(lines) {
  if (!lines.some((line) => parseSectionMarker(line))) return lines;

  const out = [];
  let preamble = [];
  let current = null;
  let sawSection = false;

  // Cada bloque se separa del siguiente con una línea en blanco para que
  // visores ChordPro (Zamar, etc.) muestren un espacio entre estrofas.
  const pushBlock = (type, label, blockLines) => {
    const b = block(type, label, blockLines);
    if (!b.length) return;
    if (out.length && out[out.length - 1] !== "") out.push("");
    out.push(...b);
  };

  const flush = () => {
    if (!current) return;
    pushBlock(current.type, current.label, current.lines);
    current = null;
  };

  for (const line of lines) {
    const marker = parseSectionMarker(line);
    if (marker) {
      if (!sawSection && preamble.length) {
        const first = preamble.find((l) => l.trim().length > 0) || "";
        const label = /^\s*intro\b/i.test(first) ? "Intro" : "Verso";
        pushBlock("verse", label, preamble);
      }
      preamble = [];
      flush();
      sawSection = true;
      current = { type: marker.type, label: marker.label, lines: [] };
      continue;
    }
    if (current) current.lines.push(line);
    else preamble.push(line);
  }
  flush();
  if (!sawSection && preamble.length) out.push(...preamble);
  return out;
}
