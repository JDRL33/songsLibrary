# AGENTS.md — songsLibrary-chordPro

## Qué es
Biblioteca de canciones cristianas en formato ChordPro (`.cho`), importada desde
[CifraClub](https://www.cifraclub.com/) (fuente principal). El repo no es un
proyecto de app; es una colección de datos + herramientas de importación.

## Stack y estructura
- Node v24 (ESM, `import`/`await fetch`). **No Python** en este entorno.
- Windows. No hay `package.json`, tests, linter ni CI.
- Estructura:
  - `canciones/{adoracion,alabanza,himnos}/*.cho` — archivos de canción.
  - `tools/fetch-cifraclub.mjs` — importa desde CifraClub (fuente actual).
  - `tools/fetch-lacuerda.mjs` — importa desde lacuerda.net (fallback/legacy).
  - `tools/build-index.mjs` — imprime filas del índice (una por línea).
  - `tools/sync-index.mjs` — regenera la tabla de índice en `README.md`.
- `README.md` documenta el formato ChordPro.

## Comandos
- Importar una canción desde CifraClub:
  `node tools/fetch-cifraclub.mjs <artist-slug> <song-slug> <categoria> [key] [tempo] [archivo]`
  (ej: `node tools/fetch-cifraclub.mjs marco-barrientos ven-espiritu-ven adoracion`)
  - `[archivo]` permite forzar el slug del archivo (útil cuando dos canciones
    de distinto artista comparten título).
- Importar desde lacuerda.net (legacy, ya no se usa):
  `node tools/fetch-lacuerda.mjs <artist-slug> <song-slug> <categoria> [key] [bpm]`
- Regenerar el índice del README: `node tools/sync-index.mjs`
- Verificación rápida: `find canciones -name "*.cho" | wc -l`

## Convenciones
- Formato `.cho`: directivas `{title}`, `{artist}`, `{key}`, `{tempo}` (si se
  encuentra), `{time: 4/4}`; acordes inline como `[Chord]`.
- Nombres de archivo: slug del título (`minúsculas, guiones`). Categorías:
  `adoracion`, `alabanza`, `himnos`.
- Las peticiones HTTP a CifraClub/lacuerda requieren `User-Agent` de navegador
  (sin él devuelven 403).

## Reglas de dominio / trampas conocidas
- CifraClub es la única fuente: la biblioteca no debe mezclar canciones de lacuerda.net.
- El HTML de CifraClub es una app Next.js: los datos de cada línea de canción
  están en `div.kvMV`; los acordes van en `<b data-chord-name="...">`.
- Cada línea viene en DOS filas dentro del bloque: arriba los acordes separados
  por espacios (las columnas), abajo la letra. El acorde debe insertarse en la
  columna exacta de su sílaba (`[B]` en la columna 10 → `Y contempla[B]r…`), no
  apilado al inicio de la línea. Los `div` con `class="tabs"` son tablaturas y
  se ignoran.
- No confundir los marcadores de sección (`[Intro]`, `[Estribillo]`,
  `[Primera Parte]`) con acordes: el importador los pasa a `{comment: ...}`.
- `{tempo}` casi nunca está en la página; solo se escribe si aparece.
- Algunas canciones solo publican tablatura en la página principal: el importador
  reintenta con `/simplificada/` y, si tampoco hay cifra, guarda la letra de
  `/letra/` con `{comment: Sin acordes disponibles en CifraClub}`.
- Los títulos duplicados entre artistas requieren el argumento `[archivo]` para
  no sobrescribirse.

## Verificación
- Tras tocar el importador, re-importa al menos una canción y revisa el `.cho`.
- **No importes todas las letras mas sin antes mostrar una muestra y revisar su formato.**
- Tras cambiar archivos, corre `node tools/sync-index.mjs` para actualizar el índice.
