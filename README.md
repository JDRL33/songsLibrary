# Librería de Canciones Cristianas (ChordPro)

Colección de canciones cristianas en formato [ChordPro](https://www.chordpro.org/) (`.cho`).

## Estructura

```text
canciones/   # Un archivo .cho por canción
```

## Formato ChordPro

Cada archivo `.cho` usa directivas y acordes en línea:

```cho
{title: Nombre de la canción}
{artist: Autor o fuente}
{key: G}
{tempo: 72}
{time: 4/4}

{start_of_verse: Verso 1}
[G]Letra con el a[D]corde justo antes de la sí[Em]laba.
{end_of_verse}

{start_of_chorus: Coro}
[C]Texto del [G]coro.
{end_of_chorus}
```

### Directivas útiles

- `{title: ...}` / `{artist: ...}` / `{key: ...}` / `{tempo: ...}` / `{time: ...}`
- `{comment: ...}` o `{c: ...}` para notas (ej. "sube tono")
- `{start_of_verse: Verso 1}` / `{end_of_verse}` (también `chorus`, `bridge`)
- Las secciones de cada canción se separan con bloques: versos, pre-coro,
  intro, interludio, solo y final usan `start_of_verse`; el coro usa
  `start_of_chorus` y el puente `start_of_bridge`.
- `{transpose: +2}` para indicar transporte sugerido

## Cómo agregar una canción

1. Crea un archivo `.cho` dentro de `canciones/`.
2. Usa nombre en minúsculas y guiones: `mi-cancion.cho`.
3. Completa al menos `title`, `key` y los acordes sobre la letra.

## Artistas

La biblioteca contiene canciones de los siguientes artistas:

- Averly Morillo
- Barak
- Christine D'Clario
- Danilo Montero
- Elevation Español
- Elevation Worship
- En Espiritu Y En Verdad
- Gateway Worship
- Gateway Worship Español
- Generación 12
- Grupo Grace
- Hakuna Group Music
- Jesús Adrián Romero
- Marcela Gándara
- Marco Barrientos
- Marcos Witt
- Miel San Marcos
- Montesanto
- Oasis Ministry
- Un Corazón

## Índice

| Canción | Tono | Archivo |
|---|---|---|
| ¿Dónde está Dios? | E | `canciones/donde-esta-dios.cho` |
| ¿Por Qué Lloras? (María Magdalena) | D | `canciones/por-que-lloras-maria-magdalena.cho` |
| ¿Porqué Estación Ix | E | `canciones/porque-estacion-ix.cho` |
| ¿Quién Podrá? | F# | `canciones/quien-podra.cho` |
| (Tu) El Único Rey | Bb | `canciones/tu-el-unico-rey.cho` |
| 1000 Pedazos (Part. Kim Richards Y Louie Abrego) | D | `canciones/1000-pedazos-part-kim-richards-y-louie-abrego.cho` |
| 139 | Eb | `canciones/139.cho` |
| A Benção | G | `canciones/a-bencao.cho` |
| A Danzar | C# | `canciones/a-danzar.cho` |
| A Dios El Padre | F | `canciones/a-dios-el-padre.cho` |
| A el alto y sublime | G | `canciones/a-el-alto-y-sublime.cho` |
| A la sombra de tus alas | C | `canciones/a-la-sombra-de-tus-alas.cho` |
| A Sus Pies | C | `canciones/a-sus-pies.cho` |
| A ti | F | `canciones/a-ti.cho` |
| A tí sea la Gloria | A | `canciones/a-ti-sea-la-gloria.cho` |
| A Tí Sea La Gloria | B | `canciones/a-ti-sea-la-gloria-marcela-gandara.cho` |
| A Ti Te Alabo | C | `canciones/a-ti-te-alabo.cho` |
| A Tus Pies | C | `canciones/a-tus-pies.cho` |
| A una voz | G | `canciones/a-una-voz.cho` |
| Abba Padre | C | `canciones/abba-padre-miel-san-marcos.cho` |
| Abba Padre | Bb | `canciones/abba-padre.cho` |
| Abre los cielos | F | `canciones/abre-los-cielos-gateway-worship.cho` |
| Abre los cielos | Bb | `canciones/abre-los-cielos.cho` |
| Abre mis ojos | E | `canciones/abre-mis-ojos.cho` |
| Abre Mis Ojos Oh Cristo | E | `canciones/abre-mis-ojos-oh-cristo.cho` |
| Abrenos Los Cielos | Bb | `canciones/abrenos-los-cielos.cho` |
| Acepta | Bb | `canciones/acepta.cho` |
| Acuérdate | F | `canciones/acuerdate.cho` |
| Admirable | C | `canciones/admirable-christine-d-clario.cho` |
| Admirable | D | `canciones/admirable.cho` |
| Adonai | G | `canciones/adonai.cho` |
| Agnus Dei | A | `canciones/agnus-dei-en-espiritu-en-verdad.cho` |
| Agnus Dei | A | `canciones/agnus-dei-marco-barrientos.cho` |
| Agradecido | Eb | `canciones/agradecido.cho` |
| Agradecido Estoy | E | `canciones/agradecido-estoy.cho` |
| Agua Viva | G | `canciones/agua-viva-gateway-worship.cho` |
| Agua Viva | G | `canciones/agua-viva.cho` |
| Agua Viva ( En Vivo) Gateway | G | `canciones/agua-viva-en-vivo-gateway.cho` |
| Ahí Estás Tú | D | `canciones/ahi-estas-tu.cho` |
| Ahora Vuelvo | E | `canciones/ahora-vuelvo.cho` |
| Al Estar Ante Tí | D | `canciones/al-estar-ante-ti.cho` |
| Al Estar Aqui | F# | `canciones/al-estar-aqui-marcos-witt.cho` |
| Al Estar Aquí | A | `canciones/al-estar-aqui.cho` |
| Al Estar En Tu Presencia | A | `canciones/al-estar-en-tu-presencia.cho` |
| Al Mundo Paz | E | `canciones/al-mundo-paz.cho` |
| Al Que Es Digno | D | `canciones/al-que-es-digno.cho` |
| Al que está sentado | F | `canciones/al-que-esta-sentado.cho` |
| Al Que Esta Sentado En El Trono | A | `canciones/al-que-esta-sentado-en-el-trono.cho` |
| Al Que Me Ciñe | G | `canciones/al-que-me-cine.cho` |
| Al que murió | D | `canciones/al-que-murio.cho` |
| Al Rey | Bb | `canciones/al-rey.cho` |
| Alaba | E | `canciones/alaba.cho` |
| Alaba (Praise) | A | `canciones/alaba-praise.cho` |
| Alabadle | G | `canciones/alabadle.cho` |
| Alabanzas Al Rey | C | `canciones/alabanzas-al-rey.cho` |
| Alabaster Jar | G | `canciones/alabaster-jar.cho` |
| Alabemos | C | `canciones/alabemos.cho` |
| Alegrense | E | `canciones/alegrense.cho` |
| Alegría | C | `canciones/alegria.cho` |
| Aleluya | B | `canciones/aleluya-elevation-worship.cho` |
| Aleluya | C | `canciones/aleluya-generacion-12.cho` |
| Aleluya | D | `canciones/aleluya-marcos-witt.cho` |
| Aleluya | F | `canciones/aleluya.cho` |
| Aleluya (Alé-grense Los Justos) | Eb | `canciones/aleluya-ale-grense-los-justos.cho` |
| Aleluya a nuestro Dios | B | `canciones/aleluya-a-nuestro-dios.cho` |
| Aleluya Él Viene Ya | E | `canciones/aleluya-el-viene-ya.cho` |
| Alfa y Omega | D | `canciones/alfa-y-omega.cho` |
| Algo Está Cayendo Aquí | G | `canciones/algo-esta-cayendo-aqui.cho` |
| Algo está pasando | Bb | `canciones/algo-esta-pasando.cho` |
| Algo Más | F | `canciones/algo-mas.cho` |
| Algo Nuevo | Eb | `canciones/algo-nuevo.cho` |
| Algo Sucede | B | `canciones/algo-sucede.cho` |
| All He Says I Am | D | `canciones/all-he-says-i-am.cho` |
| All That I Need | D | `canciones/all-that-i-need.cho` |
| Always On Time (feat. Bella Cordero) | F | `canciones/always-on-time-feat-bella-cordero.cho` |
| Always Will Be | E | `canciones/always-will-be.cho` |
| Always Will Be (feat. Anna Byrd) | E | `canciones/always-will-be-feat-anna-byrd.cho` |
| Alzad Oh Puertas | Eb | `canciones/alzad-oh-puertas.cho` |
| Amamos Tu Nombre | C | `canciones/amamos-tu-nombre.cho` |
| Amamos tu presencia | E | `canciones/amamos-tu-presencia.cho` |
| Amanece | E | `canciones/amanece.cho` |
| Amante de ti, Senhor | A | `canciones/amante-de-ti-senhor.cho` |
| Amarte más | F | `canciones/amarte-mas.cho` |
| Amén | G | `canciones/amen.cho` |
| Amo A Cristo | C | `canciones/amo-a-cristo.cho` |
| Amor Eterno | E | `canciones/amor-eterno.cho` |
| Amor Sin Condicion | G | `canciones/amor-sin-condicion.cho` |
| Amor Sin Condición | A | `canciones/amor-sin-condicion-generacion-12.cho` |
| Ancla | D | `canciones/ancla.cho` |
| Anhelo Tu Abrazo | G | `canciones/anhelo-tu-abrazo.cho` |
| Another One (Feat. Chris Brown) | G | `canciones/another-one-feat-chris-brown.cho` |
| Ante Tu Altar | G | `canciones/ante-tu-altar.cho` |
| Antes de Ti | G | `canciones/antes-de-ti.cho` |
| Apasionados | D | `canciones/apasionados.cho` |
| Aqui Como No Céu | C | `canciones/aqui-como-no-ceu.cho` |
| Aqui estoy | E | `canciones/aqui-estoy-marco-barrientos.cho` |
| Aquí Estoy | F# | `canciones/aqui-estoy-elevation-worship.cho` |
| Aquí Estoy | A | `canciones/aqui-estoy.cho` |
| Aqui estoy otra vez | F | `canciones/aqui-estoy-otra-vez.cho` |
| Arde | C | `canciones/arde.cho` |
| Arde (San José) | F | `canciones/arde-san-jose.cho` |
| Arde San Jose | F | `canciones/arde-san-jose-hakuna-group-music.cho` |
| Así Será | D | `canciones/asi-sera.cho` |
| Así te anhelo | F# | `canciones/asi-te-anhelo.cho` |
| Asombrado estoy de tí | F | `canciones/asombrado-estoy-de-ti.cho` |
| Aumenta Mi Fé | F | `canciones/aumenta-mi-fe.cho` |
| Authority | C | `canciones/authority.cho` |
| Autoridad | C | `canciones/autoridad.cho` |
| Avivanos | B | `canciones/avivanos-generacion-12.cho` |
| Avivanos | E | `canciones/avivanos.cho` |
| Ayer Te Vi | Eb | `canciones/ayer-te-vi.cho` |
| Ayúdame | F | `canciones/ayudame.cho` |
| Babel | D | `canciones/babel.cho` |
| Baila Y Déjate de Historias | D | `canciones/baila-y-dejate-de-historias.cho` |
| Bajo Control | C | `canciones/bajo-control.cho` |
| Bajo sus pies | G | `canciones/bajo-sus-pies.cho` |
| Baruch Hashem | A | `canciones/baruch-hashem.cho` |
| Bautizados En Fuego | D | `canciones/bautizados-en-fuego.cho` |
| Bautizame | A | `canciones/bautizame.cho` |
| Bautízame | A | `canciones/bautizame-generacion-12.cho` |
| Bautízame Con Tu Fuego | A | `canciones/bautizame-con-tu-fuego.cho` |
| Bautízanos | F | `canciones/bautizanos.cho` |
| Be Lifted High | G | `canciones/be-lifted-high.cho` |
| Be Lifted Higher | Bb | `canciones/be-lifted-higher.cho` |
| Beautiful | D | `canciones/beautiful.cho` |
| Been So Good | F# | `canciones/been-so-good.cho` |
| Before And After | Eb | `canciones/before-and-after.cho` |
| Bendita Sea Tu Pureza | C | `canciones/bendita-sea-tu-pureza.cho` |
| Bendito Jesús | B | `canciones/bendito-jesus.cho` |
| Bienaventurado | C | `canciones/bienaventurado.cho` |
| Bienvenido Espíritu Santo (Part. Marco Barrientos) | C | `canciones/bienvenido-espiritu-santo-part-marco-barrientos.cho` |
| Bigger than my imagination | Bb | `canciones/bigger-than-my-imagination.cho` |
| Blessed Assurance | C | `canciones/blessed-assurance.cho` |
| Bondadoso Dios | Bb | `canciones/bondadoso-dios.cho` |
| Bound | G | `canciones/bound.cho` |
| Brilla | C | `canciones/brilla-generacion-12.cho` |
| Brilla | G | `canciones/brilla.cho` |
| Bring My Heart Close To You | F | `canciones/bring-my-heart-close-to-you.cho` |
| Bueno es alabar | G | `canciones/bueno-es-alabar.cho` |
| Build Your Church | A | `canciones/build-your-church.cho` |
| Buscando Refugio | B | `canciones/buscando-refugio.cho` |
| By The Grace Of God | E | `canciones/by-the-grace-of-god.cho` |
| Cada Dia | C | `canciones/cada-dia.cho` |
| Cada mañana | D | `canciones/cada-manana.cho` |
| Caigo Rendido | G | `canciones/caigo-rendido.cho` |
| Call Upon The Lord | C | `canciones/call-upon-the-lord.cho` |
| Call Your Name | A | `canciones/call-your-name.cho` |
| Canción a Dios | G | `canciones/cancion-a-dios.cho` |
| Canta Al Señor | A | `canciones/canta-al-senor.cho` |
| Cantad Alegres | Eb | `canciones/cantad-alegres.cho` |
| Cantamos Aleluya | C# | `canciones/cantamos-aleluya.cho` |
| Cantaré | A | `canciones/cantare.cho` |
| Cantare de Tu Amor | C | `canciones/cantare-de-tu-amor.cho` |
| Cantaremos de tu amor | G | `canciones/cantaremos-de-tu-amor.cho` |
| Carta de Amor | C | `canciones/carta-de-amor.cho` |
| Cascada | B | `canciones/cascada.cho` |
| Cast Your Burden | E | `canciones/cast-your-burden.cho` |
| Celebrad a Cristo | E | `canciones/celebrad-a-cristo.cho` |
| Celebraré | A | `canciones/celebrare.cho` |
| Celebraré Tu Amor | A | `canciones/celebrare-tu-amor.cho` |
| Cerca de Jesus | D | `canciones/cerca-de-jesus.cho` |
| Cerca de Ti | G | `canciones/cerca-de-ti.cho` |
| Cerca Estás | G | `canciones/cerca-estas.cho` |
| Christ Is Enough | C | `canciones/christ-is-enough.cho` |
| Cielo En La Tierra | C | `canciones/cielo-en-la-tierra.cho` |
| Cielo y tierra | F | `canciones/cielo-y-tierra.cho` |
| Cirineo | G | `canciones/cirineo.cho` |
| Cirineo Estación V | G | `canciones/cirineo-estacion-v.cho` |
| Clamamos | C | `canciones/clamamos.cho` |
| Clamo a Cristo | F | `canciones/clamo-a-cristo.cho` |
| Come Holy Spirit | Ab | `canciones/come-holy-spirit.cho` |
| Come Thou Fount Come Thou King | A | `canciones/come-thou-fount-come-thou-king.cho` |
| Come Thou Fount, Come Thou King | D | `canciones/come-thou-fount-come-thou-king-gateway-worship.cho` |
| Como Búfalo | Bb | `canciones/como-bufalo.cho` |
| Como David | A | `canciones/como-david.cho` |
| Como David (Part. Jairo High) | A | `canciones/como-david-part-jairo-high.cho` |
| Como Dijiste | Eb | `canciones/como-dijiste.cho` |
| Como el ciervo | G | `canciones/como-el-ciervo.cho` |
| Como El Sol (part. Ruli Y Kim Richards) | C | `canciones/como-el-sol-part-ruli-y-kim-richards.cho` |
| Como en el cielo | C | `canciones/como-en-el-cielo.cho` |
| Como En El Cielo | D | `canciones/como-en-el-cielo-elevation-worship.cho` |
| Como En El Cielo | D | `canciones/como-en-el-cielo-generacion-12.cho` |
| Como La Brisa | D | `canciones/como-la-brisa.cho` |
| Como Rio En Primavera | C | `canciones/como-rio-en-primavera.cho` |
| Como Te Lo Puedo Decir | G | `canciones/como-te-lo-puedo-decir.cho` |
| Como tu no hay nadie | A | `canciones/como-tu-no-hay-nadie.cho` |
| Con Brazo Fuerte | F | `canciones/con-brazo-fuerte.cho` |
| Con Manos Vacías | G | `canciones/con-manos-vacias.cho` |
| Con Mi Dios | E | `canciones/con-mi-dios.cho` |
| Con mis manos levantadas | E | `canciones/con-mis-manos-levantadas.cho` |
| Con Poder | B | `canciones/con-poder.cho` |
| Con Tu Sangre | C | `canciones/con-tu-sangre.cho` |
| Con Tu Voz | A | `canciones/con-tu-voz.cho` |
| Con voz de mando | D | `canciones/con-voz-de-mando.cho` |
| Confía En Dios (Trust In God) Original | C | `canciones/confia-en-dios-trust-in-god-original.cho` |
| Conquistarei Meus Sonhos | A | `canciones/conquistarei-meus-sonhos.cho` |
| Consolador | Db | `canciones/consolador.cho` |
| Consumado Es | D | `canciones/consumado-es.cho` |
| Contigo | G | `canciones/contigo-elevation-worship.cho` |
| Contigo | F | `canciones/contigo-generacion-12.cho` |
| Contigo | G | `canciones/contigo.cho` |
| Contigo Quiero Andar | D | `canciones/contigo-quiero-andar.cho` |
| Contigo Quiero Caminar | F | `canciones/contigo-quiero-caminar.cho` |
| Contigo yo quiero estar | A | `canciones/contigo-yo-quiero-estar.cho` |
| Corazón Abierto | C | `canciones/corazon-abierto.cho` |
| Corriente / Un Dia A La Vez (part. Montesanto) (Pot-Pourri) | G | `canciones/corriente-un-dia-a-la-vez-part-montesanto-pot-pourri.cho` |
| Corro A Ti | B | `canciones/corro-a-ti.cho` |
| Covered By The Blood | B | `canciones/covered-by-the-blood.cho` |
| Crea en mí | G | `canciones/crea-en-mi.cho` |
| Crece Mas Mi Amor Por Ti | A | `canciones/crece-mas-mi-amor-por-ti.cho` |
| Creo en Ti | E | `canciones/creo-en-ti.cho` |
| Cristo Éres Tu | C | `canciones/cristo-eres-tu.cho` |
| Cristo Es Mi Señor | D | `canciones/cristo-es-mi-senor.cho` |
| Cristo Me Ha Sanado | A | `canciones/cristo-me-ha-sanado.cho` |
| Cristo Te Amo | C | `canciones/cristo-te-amo.cho` |
| Cristo Yo Te Amo | G | `canciones/cristo-yo-te-amo.cho` |
| Cristo, Altísimo Señor | E | `canciones/cristo-altisimo-senor.cho` |
| Cristo, sólo tú | E | `canciones/cristo-solo-tu.cho` |
| Cuán Bello Es El Señor | D | `canciones/cuan-bello-es-el-senor.cho` |
| Cuán Grande Es Dios | C | `canciones/cuan-grande-es-dios.cho` |
| Cuan grande es El | B | `canciones/cuan-grande-es-el-en-espiritu-en-verdad.cho` |
| Cuan grande es El | B | `canciones/cuan-grande-es-el-marcos-witt.cho` |
| Cuando él me toca | F | `canciones/cuando-el-me-toca.cho` |
| Cuando Pienso | A | `canciones/cuando-pienso.cho` |
| Cuando veo tu amor | B | `canciones/cuando-veo-tu-amor.cho` |
| Cuanto Amo Tu Ley | F | `canciones/cuanto-amo-tu-ley.cho` |
| Cuanto Más Me Rindo | G | `canciones/cuanto-mas-me-rindo.cho` |
| Cuanto Te Amo | Bb | `canciones/cuanto-te-amo.cho` |
| Cuatro Vientos | E | `canciones/cuatro-vientos.cho` |
| Cuenta Conmigo | Ab | `canciones/cuenta-conmigo.cho` |
| Da Me Tus Ojos | Db | `canciones/da-me-tus-ojos.cho` |
| Dame De Beber | D | `canciones/dame-de-beber.cho` |
| Dame Este Monte | A | `canciones/dame-este-monte.cho` |
| Dame tus ojos | Db | `canciones/dame-tus-ojos-marcela-gandara.cho` |
| Dame Tus Ojos | C | `canciones/dame-tus-ojos.cho` |
| Damos Honor A Tí | G | `canciones/damos-honor-a-ti.cho` |
| Dancing (feat. Tiffany Hudson & Joe L Barnes) | D | `canciones/dancing-feat-tiffany-hudson-joe-l-barnes.cho` |
| Danzando | B | `canciones/danzando.cho` |
| Danzando (part. Christine D'Clario, Travy Joe y Daniel Calveti) | B | `canciones/danzando-part-christine-d-clario-travy-joe-y-daniel-calveti.cho` |
| Danzaré | E | `canciones/danzare.cho` |
| Danzare, Cantare | B | `canciones/danzare-cantare.cho` |
| Danzo En El Río | D | `canciones/danzo-en-el-rio.cho` |
| Daré Todo Por Tí | A | `canciones/dare-todo-por-ti.cho` |
| Darte Gracias | F# | `canciones/darte-gracias.cho` |
| De Gloria En Gloria | Bb | `canciones/de-gloria-en-gloria-marco-barrientos.cho` |
| De Gloria En Gloria | D | `canciones/de-gloria-en-gloria-marcos-witt.cho` |
| De Hombro a Hombro | F | `canciones/de-hombro-a-hombro.cho` |
| De Tal Manera | C | `canciones/de-tal-manera.cho` |
| De Ti Dependo | F# | `canciones/de-ti-dependo.cho` |
| Deliverance | G# | `canciones/deliverance.cho` |
| Dentro De Mí | D | `canciones/dentro-de-mi.cho` |
| Derrama de Tu Fuego | Eb | `canciones/derrama-de-tu-fuego.cho` |
| Derrama de Tu Gloria | F | `canciones/derrama-de-tu-gloria.cho` |
| Derramo El Perfume | Bb | `canciones/derramo-el-perfume.cho` |
| Desciende | C# | `canciones/desciende-christine-d-clario.cho` |
| Desciende | C | `canciones/desciende-miel-san-marcos.cho` |
| Desciende | E | `canciones/desciende.cho` |
| Desciende Espíritu Santo | F# | `canciones/desciende-espiritu-santo.cho` |
| Desde el cielo | E | `canciones/desde-el-cielo.cho` |
| Deseo Amarte | E | `canciones/deseo-amarte.cho` |
| Desesperado | B | `canciones/desesperado.cho` |
| Despierta Mi Corazón | D | `canciones/despierta-mi-corazon.cho` |
| Despojado Estación X | B | `canciones/despojado-estacion-x.cho` |
| Destellos | C | `canciones/destellos.cho` |
| Dia de Jubileo | G | `canciones/dia-de-jubileo.cho` |
| Dia Feliz | C | `canciones/dia-feliz.cho` |
| Dichosa Herida | B | `canciones/dichosa-herida.cho` |
| Digno (Worthy) | Eb | `canciones/digno-worthy.cho` |
| Digno de Adorar | D | `canciones/digno-de-adorar.cho` |
| Digno Eres Señor | A | `canciones/digno-eres-senor.cho` |
| Digno es él | G | `canciones/digno-es-el.cho` |
| Digno Es El Señor | A | `canciones/digno-es-el-senor.cho` |
| Digno y Santo | G | `canciones/digno-y-santo.cho` |
| Dime, Padre | B | `canciones/dime-padre.cho` |
| Dios | C | `canciones/dios.cho` |
| Dios al mundo amó | D | `canciones/dios-al-mundo-amo.cho` |
| Dios Conmigo Estás | D | `canciones/dios-conmigo-estas.cho` |
| Dios de Amor | G | `canciones/dios-de-amor.cho` |
| Dios De Lo Imposible | Bb | `canciones/dios-de-lo-imposible.cho` |
| Dios de maravilla | D | `canciones/dios-de-maravilla.cho` |
| Dios de Maravillas | D | `canciones/dios-de-maravillas.cho` |
| Dios de mi salvación | D | `canciones/dios-de-mi-salvacion.cho` |
| Dios De Pactos | A | `canciones/dios-de-pactos.cho` |
| Dios En Casa | C | `canciones/dios-en-casa.cho` |
| Dios En Todo Tiempo | B | `canciones/dios-en-todo-tiempo.cho` |
| Dios es amor | E | `canciones/dios-es-amor.cho` |
| Dios Es Mas Grande | C | `canciones/dios-es-mas-grande.cho` |
| Dios es rey | E | `canciones/dios-es-rey.cho` |
| Dios esta aquí | A | `canciones/dios-esta-aqui.cho` |
| Dios ha Sido Bueno | F | `canciones/dios-ha-sido-bueno.cho` |
| Dios há sido fiel | C | `canciones/dios-ha-sido-fiel.cho` |
| Dios Háblame | A | `canciones/dios-hablame.cho` |
| Dios Imparable | A | `canciones/dios-imparable.cho` |
| Dios Incomparable | B | `canciones/dios-incomparable.cho` |
| Dios no está muerto | F# | `canciones/dios-no-esta-muerto.cho` |
| Dios Sin Igual | Bb | `canciones/dios-sin-igual.cho` |
| Dios Sobreprotector | F | `canciones/dios-sobreprotector.cho` |
| Directo Al Corazon | G | `canciones/directo-al-corazon.cho` |
| Do It Again | Bb | `canciones/do-it-again.cho` |
| Donde Está El Espíritu de Dios | D | `canciones/donde-esta-el-espiritu-de-dios.cho` |
| Donde Estás Tú Estación Xiv | A | `canciones/donde-estas-tu-estacion-xiv.cho` |
| Dulce Amor | Eb | `canciones/dulce-amor.cho` |
| Dulce Espíritu | G | `canciones/dulce-espiritu.cho` |
| Dulce Refugio | C | `canciones/dulce-refugio.cho` |
| Echad La Hoz | C | `canciones/echad-la-hoz.cho` |
| Echo (feat. Tauren Wells) | D | `canciones/echo-feat-tauren-wells.cho` |
| Eco | D | `canciones/eco.cho` |
| El aire de tu casa | Ab | `canciones/el-aire-de-tu-casa.cho` |
| El Amado Viene | A | `canciones/el-amado-viene.cho` |
| El anhelo de mi voz | C | `canciones/el-anhelo-de-mi-voz.cho` |
| El Arte de Vivir | G | `canciones/el-arte-de-vivir.cho` |
| El Borró | Bb | `canciones/el-borro.cho` |
| El Brillo de Mis Ojos | D | `canciones/el-brillo-de-mis-ojos.cho` |
| El Deseado de las Naciones | E | `canciones/el-deseado-de-las-naciones.cho` |
| El Es El Rey | G | `canciones/el-es-el-rey-jesus-adrian-romero.cho` |
| El Es El Rey | G | `canciones/el-es-el-rey.cho` |
| El Fuego de Tus Ojos | E | `canciones/el-fuego-de-tus-ojos.cho` |
| El Futuro Empezo | G | `canciones/el-futuro-empezo.cho` |
| El Futuro Llegó | Bb | `canciones/el-futuro-llego.cho` |
| El Gozo Del Señor | A | `canciones/el-gozo-del-senor.cho` |
| El Gran Yo Soy | D | `canciones/el-gran-yo-soy.cho` |
| El Jardin | D | `canciones/el-jardin.cho` |
| El Manto | G | `canciones/el-manto.cho` |
| El Manto Del Rey | G# | `canciones/el-manto-del-rey.cho` |
| Él Me Amó Primero | Bb | `canciones/el-me-amo-primero.cho` |
| El me encontró | Eb | `canciones/el-me-encontro.cho` |
| El Mismo Cielo | C | `canciones/el-mismo-cielo.cho` |
| El Monte Del Señor | A | `canciones/el-monte-del-senor.cho` |
| El Mundo Cambiará | A | `canciones/el-mundo-cambiara.cho` |
| El Niño de Belén | C | `canciones/el-nino-de-belen.cho` |
| El Nombre (part. Averly Morillo) | Eb | `canciones/el-nombre-part-averly-morillo.cho` |
| El Nombre de Jesús | Db | `canciones/el-nombre-de-jesus-elevation-worship.cho` |
| El Nombre de Jesús | D | `canciones/el-nombre-de-jesus.cho` |
| El Nos Ama | G | `canciones/el-nos-ama.cho` |
| El Premio | Db | `canciones/el-premio.cho` |
| El que lavó mis pies | Bb | `canciones/el-que-lavo-mis-pies.cho` |
| El Que Resucitó | C | `canciones/el-que-resucito.cho` |
| El Rey Gobierna Todo | C | `canciones/el-rey-gobierna-todo.cho` |
| El Santo de Israel | A | `canciones/el-santo-de-israel.cho` |
| El Señor Es Mi Pastor | C | `canciones/el-senor-es-mi-pastor.cho` |
| El Señor es mi rey | B | `canciones/el-senor-es-mi-rey.cho` |
| El Shaddai | E | `canciones/el-shaddai.cho` |
| El Venció | D | `canciones/el-vencio.cho` |
| En Cristo Puedo (part. Josh Morales) | C | `canciones/en-cristo-puedo-part-josh-morales.cho` |
| En El Estoy Seguro | C | `canciones/en-el-estoy-seguro.cho` |
| En El Trono Esta | F | `canciones/en-el-trono-esta.cho` |
| En La Azotea | A | `canciones/en-la-azotea.cho` |
| En Libertad | E | `canciones/en-libertad.cho` |
| En Los Montes, En Los Valles | D | `canciones/en-los-montes-en-los-valles.cho` |
| En Medio Del Fuego | B | `canciones/en-medio-del-fuego.cho` |
| En Memoria de Ti | D | `canciones/en-memoria-de-ti.cho` |
| En Tí | G | `canciones/en-ti.cho` |
| En Tu Abrazo | B | `canciones/en-tu-abrazo.cho` |
| En Tu Hogar | Ab | `canciones/en-tu-hogar.cho` |
| En Tu Luz | E | `canciones/en-tu-luz.cho` |
| En Tu Mirada | B | `canciones/en-tu-mirada.cho` |
| En tu presencia | D | `canciones/en-tu-presencia-marco-barrientos.cho` |
| En Tu Presencia | D | `canciones/en-tu-presencia.cho` |
| En Tus Brazos | G | `canciones/en-tus-brazos.cho` |
| En una sola voz | A | `canciones/en-una-sola-voz.cho` |
| Enamorado (part. Karen Espinosa) | B | `canciones/enamorado-part-karen-espinosa.cho` |
| Enamorame | E | `canciones/enamorame.cho` |
| Enciende Una Luz | G | `canciones/enciende-una-luz.cho` |
| Enciéndeme | D | `canciones/enciendeme.cho` |
| Encontré | G | `canciones/encontre.cho` |
| Encuéntrame Otra Vez | D | `canciones/encuentrame-otra-vez.cho` |
| Enquanto Eu Viver | D | `canciones/enquanto-eu-viver.cho` |
| Entraré | E | `canciones/entrare.cho` |
| Entre Anestesias | Eb | `canciones/entre-anestesias.cho` |
| Entre Nosotros | Eb | `canciones/entre-nosotros.cho` |
| Enviame a Mi | E | `canciones/enviame-a-mi.cho` |
| Eras Tú | C | `canciones/eras-tu.cho` |
| Eres | G | `canciones/eres.cho` |
| Eres Bueno | D | `canciones/eres-bueno.cho` |
| Eres Dios | G | `canciones/eres-dios-christine-d-clario.cho` |
| Eres Dios | D | `canciones/eres-dios-miel-san-marcos.cho` |
| Eres Dios | G# | `canciones/eres-dios.cho` |
| Eres la fuente | Eb | `canciones/eres-la-fuente.cho` |
| Eres Mi Canción | A | `canciones/eres-mi-cancion.cho` |
| Eres mi fuerza | C# | `canciones/eres-mi-fuerza.cho` |
| Eres mi padre | Db | `canciones/eres-mi-padre.cho` |
| Eres Mi Pastor (part. Kim Richards) | G | `canciones/eres-mi-pastor-part-kim-richards.cho` |
| Eres mi sanador | C | `canciones/eres-mi-sanador.cho` |
| Eres mi todo | D | `canciones/eres-mi-todo.cho` |
| Eres Santo | D | `canciones/eres-santo-christine-d-clario.cho` |
| Eres Santo | B | `canciones/eres-santo-generacion-12.cho` |
| Eres Santo | A | `canciones/eres-santo.cho` |
| Eres Suficiente | B | `canciones/eres-suficiente.cho` |
| Eres Todo Para Mí | C | `canciones/eres-todo-para-mi.cho` |
| Eres Todopoderoso | G | `canciones/eres-todopoderoso.cho` |
| Eres Tú | B | `canciones/eres-tu-generacion-12.cho` |
| Eres Tú | G# | `canciones/eres-tu.cho` |
| Es aquí, es ahora | A | `canciones/es-aqui-es-ahora.cho` |
| Es grande | G | `canciones/es-grande.cho` |
| Es Jesús | G | `canciones/es-jesus.cho` |
| Es Mi Rey | Ab | `canciones/es-mi-rey.cho` |
| Es Navidad | Bb | `canciones/es-navidad.cho` |
| Es por tí | Db | `canciones/es-por-ti.cho` |
| Es por tu amor | F | `canciones/es-por-tu-amor.cho` |
| Es por tu gracia | E | `canciones/es-por-tu-gracia.cho` |
| Es tiempo de amar | G | `canciones/es-tiempo-de-amar.cho` |
| Es Tu Amor | F | `canciones/es-tu-amor.cho` |
| Es tu presencia | G | `canciones/es-tu-presencia.cho` |
| És Tudo Para Mim | C | `canciones/es-tudo-para-mim.cho` |
| Es Una Aventura | Db | `canciones/es-una-aventura.cho` |
| Esa Es La Razón (Part. Christine D’clario, Miel San Marcos Y Travy Joe) | Db | `canciones/esa-es-la-razon-part-christine-d-clario-miel-san-marcos-y-travy-joe.cho` |
| Escalera Con Las Nubes | B | `canciones/escalera-con-las-nubes.cho` |
| Escribiré mil canciones | E | `canciones/escribire-mil-canciones.cho` |
| Escucharte hablar | G | `canciones/escucharte-hablar.cho` |
| Espejos | C | `canciones/espejos.cho` |
| Espérame | E | `canciones/esperame.cho` |
| Esperándote | D | `canciones/esperandote.cho` |
| Esperar en ti | G | `canciones/esperar-en-ti.cho` |
| Espero Em Ti | A | `canciones/espero-em-ti.cho` |
| Espíritu de Dios | E | `canciones/espiritu-de-dios.cho` |
| Espíritu Santo Fluye | E | `canciones/espiritu-santo-fluye.cho` |
| Espíritu Santo ven | E | `canciones/espiritu-santo-ven.cho` |
| Espíritu Ven | G# | `canciones/espiritu-ven.cho` |
| Espíritu ven (mi oración) | D | `canciones/espiritu-ven-mi-oracion.cho` |
| Establece Tu Reino | G | `canciones/establece-tu-reino.cho` |
| Estás en mí | B | `canciones/estas-en-mi.cho` |
| Este dia especial | B | `canciones/este-dia-especial.cho` |
| Este é o Reino | B | `canciones/este-e-o-reino.cho` |
| Este Es El Dia | C# | `canciones/este-es-el-dia.cho` |
| Estoy Convencido | E | `canciones/estoy-convencido.cho` |
| Eterna Luz | E | `canciones/eterna-luz.cho` |
| Eterno | D | `canciones/eterno.cho` |
| Eterno Destino | C | `canciones/eterno-destino.cho` |
| Every Battle | E | `canciones/every-battle.cho` |
| Every Breath | C | `canciones/every-breath.cho` |
| Evidencia (part. Karen Semprini y Louie Abrego) | D | `canciones/evidencia-part-karen-semprini-y-louie-abrego.cho` |
| Exaltado Estás | C | `canciones/exaltado-estas.cho` |
| Exaltate | G | `canciones/exaltate.cho` |
| Exalted One | A | `canciones/exalted-one.cho` |
| Examíname | G# | `canciones/examiname.cho` |
| Existe Um Rei | F | `canciones/existe-um-rei-elevation-worship.cho` |
| Existe Um Rei | F# | `canciones/existe-um-rei.cho` |
| Faithful | E | `canciones/faithful.cho` |
| Fazedor de Milares | F | `canciones/fazedor-de-milares.cho` |
| Fidelidad | C | `canciones/fidelidad.cho` |
| Fidelidad/Grande Es Tu Fidelidad | C | `canciones/fidelidad-grande-es-tu-fidelidad.cho` |
| Fiel | E | `canciones/fiel.cho` |
| Fiesta | C | `canciones/fiesta.cho` |
| Fiesta En El Desierto | C# | `canciones/fiesta-en-el-desierto.cho` |
| First And Last | C | `canciones/first-and-last.cho` |
| Fluye en mí | C | `canciones/fluye-en-mi.cho` |
| For All My Days | E | `canciones/for-all-my-days.cho` |
| For The Lamb | D | `canciones/for-the-lamb.cho` |
| Forever Yours | D | `canciones/forever-yours.cho` |
| Forofos | G | `canciones/forofos.cho` |
| Fortress | C | `canciones/fortress.cho` |
| Found In You | D | `canciones/found-in-you.cho` |
| Frutos | D | `canciones/frutos.cho` |
| Fue en la cruz | C | `canciones/fue-en-la-cruz.cho` |
| Fue Por Mi | F | `canciones/fue-por-mi.cho` |
| Fuente de vida | G | `canciones/fuente-de-vida.cho` |
| Fuerza de Vida | Ab | `canciones/fuerza-de-vida.cho` |
| Fullness | C | `canciones/fullness.cho` |
| Generación Que Danza | D | `canciones/generacion-que-danza.cho` |
| Girando Hacia Tí | D | `canciones/girando-hacia-ti.cho` |
| Give Me Faith | A | `canciones/give-me-faith.cho` |
| Give My Life To You | C | `canciones/give-my-life-to-you.cho` |
| Gloria | Ab | `canciones/gloria.cho` |
| Gloria A Dios En Las Alturas | F | `canciones/gloria-a-dios-en-las-alturas.cho` |
| Gloria a El | D | `canciones/gloria-a-el.cho` |
| Gloria En Lo Alto | Eb | `canciones/gloria-en-lo-alto.cho` |
| Gloria Postrera | G# | `canciones/gloria-postrera.cho` |
| Gloria y honor | D | `canciones/gloria-y-honor.cho` |
| Gloria, Reino y Poder | G# | `canciones/gloria-reino-y-poder.cho` |
| Glorificate | G | `canciones/glorificate.cho` |
| Glorifícate | F | `canciones/glorificate-miel-san-marcos.cho` |
| Glorify You Alone | C | `canciones/glorify-you-alone.cho` |
| Glory Is Yours | B | `canciones/glory-is-yours.cho` |
| God And King | A | `canciones/god-and-king.cho` |
| God Be Praised | A | `canciones/god-be-praised.cho` |
| God I'm Just Grateful | D | `canciones/god-i-m-just-grateful.cho` |
| God is with us now | A | `canciones/god-is-with-us-now.cho` |
| God of My Days | G | `canciones/god-of-my-days.cho` |
| Gone | Bb | `canciones/gone.cho` |
| Gozo (Aunque Lo Llamen Locura) | C | `canciones/gozo-aunque-lo-llamen-locura.cho` |
| Gozo En La Tierra | C | `canciones/gozo-en-la-tierra.cho` |
| Graça (Grace That Won't Let Go) | C | `canciones/graca-grace-that-won-t-let-go.cho` |
| Graças | G | `canciones/gracas.cho` |
| Grace So Glorious | C | `canciones/grace-so-glorious.cho` |
| Grace That Wont Let Go | C | `canciones/grace-that-wont-let-go.cho` |
| Gracia | C | `canciones/gracia-elevation-worship.cho` |
| Gracia | G | `canciones/gracia.cho` |
| Gracia como explosión | G | `canciones/gracia-como-explosion.cho` |
| Gracia Sublime Es | B | `canciones/gracia-sublime-es.cho` |
| Gracia Tan Gloriosa | C | `canciones/gracia-tan-gloriosa.cho` |
| Gracias | D | `canciones/gracias-generacion-12.cho` |
| Gracias | C | `canciones/gracias.cho` |
| Gracias / Tu Fidelidad (part. Un Corazón) | C | `canciones/gracias-tu-fidelidad-part-un-corazon.cho` |
| Gracias por la cruz | F | `canciones/gracias-por-la-cruz.cho` |
| Grande es el Señor | E | `canciones/grande-es-el-senor.cho` |
| Grande Y Fuerte | A | `canciones/grande-y-fuerte.cho` |
| Grandes Cosas | F# | `canciones/grandes-cosas-generacion-12.cho` |
| Grandes Cosas | D | `canciones/grandes-cosas.cho` |
| Grateful | A | `canciones/grateful.cho` |
| Gratitud / Gracias (Medley) | E | `canciones/gratitud-gracias-medley.cho` |
| Graves Into Gardens (feat. Brandon Lake) | B | `canciones/graves-into-gardens-feat-brandon-lake.cho` |
| Great And Mighty King | E | `canciones/great-and-mighty-king.cho` |
| Great In Us | D | `canciones/great-in-us.cho` |
| Great Is (feat. Jenna Barrientes) | F | `canciones/great-is-feat-jenna-barrientes.cho` |
| Great Things Worth It All | G | `canciones/great-things-worth-it-all.cho` |
| Greater Than | G | `canciones/greater-than.cho` |
| Guia Nuestro Camino | D | `canciones/guia-nuestro-camino.cho` |
| Háblame de Cerca (Part. Kairo Worship) | A | `canciones/hablame-de-cerca-part-kairo-worship.cho` |
| Hacedor de Milagros | F | `canciones/hacedor-de-milagros.cho` |
| Hacemos Hoy | F | `canciones/hacemos-hoy.cho` |
| Hallelujah Here Below | D | `canciones/hallelujah-here-below.cho` |
| Haré Un Altar En Mi Casa | E | `canciones/hare-un-altar-en-mi-casa.cho` |
| Has Aumentado | G | `canciones/has-aumentado-jesus-adrian-romero.cho` |
| Has Aumentado | G | `canciones/has-aumentado.cho` |
| Has Cambiado | G# | `canciones/has-cambiado.cho` |
| Hasta Acabar Mi Viaje | F | `canciones/hasta-acabar-mi-viaje.cho` |
| Hasta ver tu gloria | G | `canciones/hasta-ver-tu-gloria.cho` |
| Have Your Way | B | `canciones/have-your-way.cho` |
| Hay Libertad | C | `canciones/hay-libertad.cho` |
| Hay Momentos | C | `canciones/hay-momentos.cho` |
| Hay poder | A | `canciones/hay-poder.cho` |
| Hay Poder | B | `canciones/hay-poder-generacion-12.cho` |
| Hay Un Gran Rey | F# | `canciones/hay-un-gran-rey.cho` |
| Hay Una Nube | G | `canciones/hay-una-nube.cho` |
| Hay Victoria | A | `canciones/hay-victoria.cho` |
| He Is Lord | C | `canciones/he-is-lord.cho` |
| Heme Aqui | G | `canciones/heme-aqui.cho` |
| Hemos Vencido | G | `canciones/hemos-vencido.cho` |
| Here Again | D | `canciones/here-again.cho` |
| Here As In Heaven | D | `canciones/here-as-in-heaven.cho` |
| Here In The Presence | B | `canciones/here-in-the-presence.cho` |
| Hermoso Eres | A | `canciones/hermoso-eres.cho` |
| Higher Than The Sky | C | `canciones/higher-than-the-sky.cho` |
| Hola, Futuro | E | `canciones/hola-futuro.cho` |
| Holy Holy Holy Savior And King | C | `canciones/holy-holy-holy-savior-and-king.cho` |
| Hombres de Compromiso | G | `canciones/hombres-de-compromiso.cho` |
| Hosanna | B | `canciones/hosanna.cho` |
| How Glorious | B | `canciones/how-glorious.cho` |
| How I Love You | A | `canciones/how-i-love-you.cho` |
| How to Praise a King | E | `canciones/how-to-praise-a-king.cho` |
| How To Worship A King | E | `canciones/how-to-worship-a-king.cho` |
| Hoy | C | `canciones/hoy.cho` |
| Hoy Y Siempre Te Alabaré | G | `canciones/hoy-y-siempre-te-alabare.cho` |
| Huracán | C | `canciones/huracan.cho` |
| I Am Found I Am Free | D | `canciones/i-am-found-i-am-free.cho` |
| I Can't Believe | C | `canciones/i-can-t-believe.cho` |
| I Have Decided To Follow Jesus | C | `canciones/i-have-decided-to-follow-jesus.cho` |
| I Just Love You | B | `canciones/i-just-love-you.cho` |
| I Know a Name (feat. Chris Brown & Brandon Lake) | C | `canciones/i-know-a-name-feat-chris-brown-brandon-lake.cho` |
| I Love You Lord | Eb | `canciones/i-love-you-lord.cho` |
| I Thank God Im Free | E | `canciones/i-thank-god-im-free.cho` |
| I Will Look Up | G | `canciones/i-will-look-up.cho` |
| I Will Look Up Female | D | `canciones/i-will-look-up-female.cho` |
| I Will Sing | F | `canciones/i-will-sing.cho` |
| I Will Trust In You | C | `canciones/i-will-trust-in-you.cho` |
| I Will Wait | G | `canciones/i-will-wait.cho` |
| Ilumina | D | `canciones/ilumina.cho` |
| Imagina (part. Isma Acosta y Kim Richards) | E | `canciones/imagina-part-isma-acosta-y-kim-richards.cho` |
| In The Shadow | G | `canciones/in-the-shadow.cho` |
| In The Waiting | A | `canciones/in-the-waiting.cho` |
| Incomparable Dios | G | `canciones/incomparable-dios.cho` |
| Incontrolable Amor | Db | `canciones/incontrolable-amor.cho` |
| Increible | Db | `canciones/increible.cho` |
| Inexplicable | E | `canciones/inexplicable.cho` |
| Infinito Dios | C | `canciones/infinito-dios.cho` |
| Inigualable | Eb | `canciones/inigualable.cho` |
| Inigualável (No One Beside) | C | `canciones/inigualavel-no-one-beside.cho` |
| Invencible | D | `canciones/invencible.cho` |
| Irresistible | C | `canciones/irresistible.cho` |
| It Is Finished | G | `canciones/it-is-finished.cho` |
| It Was For Freedom | C# | `canciones/it-was-for-freedom.cho` |
| Jehová de los ejércitos | C | `canciones/jehova-de-los-ejercitos.cho` |
| Jehovah (feat. Chris Brown) | Db | `canciones/jehovah-feat-chris-brown.cho` |
| Jerusalem Estación Viii | E | `canciones/jerusalem-estacion-viii.cho` |
| Jesucristo | D | `canciones/jesucristo.cho` |
| Jesucristo Basta (Part. Living) | Ab | `canciones/jesucristo-basta-part-living.cho` |
| Jesus | F | `canciones/jesus-averly-morillo.cho` |
| Jesús | B | `canciones/jesus-christine-d-clario.cho` |
| Jesús | C# | `canciones/jesus-gateway-worship.cho` |
| Jesús | D | `canciones/jesus-generacion-12.cho` |
| Jesús | B | `canciones/jesus-jesus-adrian-romero.cho` |
| Jesús | Bb | `canciones/jesus-marcos-witt.cho` |
| Jesús | C | `canciones/jesus.cho` |
| Jesús (part. Marcos Vidal) | B | `canciones/jesus-part-marcos-vidal.cho` |
| Jesus Be The Name (feat. Tiffany Hudson) | Db | `canciones/jesus-be-the-name-feat-tiffany-hudson.cho` |
| Jesus es el señor | G | `canciones/jesus-es-el-senor-marcos-witt.cho` |
| Jesús es el Señor | C | `canciones/jesus-es-el-senor.cho` |
| Jesús Es Mi Rey Soberano | A | `canciones/jesus-es-mi-rey-soberano.cho` |
| Jesus Forever | G | `canciones/jesus-forever.cho` |
| Jesus I Come | D | `canciones/jesus-i-come.cho` |
| Jesús Nació | F | `canciones/jesus-nacio.cho` |
| Jesús Salva | D | `canciones/jesus-salva.cho` |
| Jesús Vengo A Ti | D | `canciones/jesus-vengo-a-ti.cho` |
| Jesús, Eres El Centro | A | `canciones/jesus-eres-el-centro.cho` |
| Jireh | F# | `canciones/jireh.cho` |
| Júbilo (part. Maverick City Música) | D | `canciones/jubilo-part-maverick-city-musica.cho` |
| Junto a Tus Pies | C | `canciones/junto-a-tus-pies.cho` |
| Kadosh (Part. Grupo Hope) | D | `canciones/kadosh-part-grupo-hope.cho` |
| Known By You | D | `canciones/known-by-you.cho` |
| Known By You (feat. Jessie Harris) | D | `canciones/known-by-you-feat-jessie-harris.cho` |
| La Anunciación | D | `canciones/la-anunciacion.cho` |
| La Bendición | Bb | `canciones/la-bendicion-elevation-worship.cho` |
| La Bendición | D | `canciones/la-bendicion.cho` |
| La Casa de Dios | D | `canciones/la-casa-de-dios.cho` |
| La Cosecha | A | `canciones/la-cosecha.cho` |
| La Fila | C# | `canciones/la-fila.cho` |
| La Fuerza De Tu Amor | D | `canciones/la-fuerza-de-tu-amor.cho` |
| La Luz Del Mundo | C | `canciones/la-luz-del-mundo.cho` |
| La medida del amor | D | `canciones/la-medida-del-amor.cho` |
| La Medida Del Amor Estación Xi | D | `canciones/la-medida-del-amor-estacion-xi.cho` |
| La Niña Y El Lobo | G | `canciones/la-nina-y-el-lobo.cho` |
| La Nube de Tu Gloria | F | `canciones/la-nube-de-tu-gloria.cho` |
| La Promesa | D | `canciones/la-promesa.cho` |
| La Promeza | D | `canciones/la-promeza.cho` |
| La Sangre de Jesus | D | `canciones/la-sangre-de-jesus.cho` |
| La Sangre De Jesús | F# | `canciones/la-sangre-de-jesus-generacion-12.cho` |
| La sombra de tus alas | C | `canciones/la-sombra-de-tus-alas.cho` |
| La Sunamita (part. Alex Marquez) | Ab | `canciones/la-sunamita-part-alex-marquez.cho` |
| La Tierra Canta | B | `canciones/la-tierra-canta.cho` |
| La Unica Razon | A | `canciones/la-unica-razon.cho` |
| Las naciones proclamen | C | `canciones/las-naciones-proclamen.cho` |
| Last Word | C | `canciones/last-word.cho` |
| Lavado | B | `canciones/lavado.cho` |
| Lávame | D | `canciones/lavame.cho` |
| Lazos de Amor | D | `canciones/lazos-de-amor.cho` |
| Leão (Lion) | D | `canciones/leao-lion.cho` |
| Leche Y Miel | D | `canciones/leche-y-miel.cho` |
| Let My Soul | Db | `canciones/let-my-soul.cho` |
| Let Us Adore | B | `canciones/let-us-adore.cho` |
| Levántate | D | `canciones/levantate-christine-d-clario.cho` |
| Levántate | D | `canciones/levantate-levantate.cho` |
| Levántate | Eb | `canciones/levantate.cho` |
| Levántate Señor | A | `canciones/levantate-senor.cho` |
| Levántate Y Resplandece | C# | `canciones/levantate-y-resplandece.cho` |
| Levantaté y Salvame | C | `canciones/levantate-y-salvame.cho` |
| Libertad | F | `canciones/libertad.cho` |
| Libre | C | `canciones/libre-miel-san-marcos.cho` |
| Libre | G | `canciones/libre.cho` |
| Libre Soy | D | `canciones/libre-soy-generacion-12.cho` |
| Libre Soy | C | `canciones/libre-soy.cho` |
| Lift High (Emmanuel) | Eb | `canciones/lift-high-emmanuel.cho` |
| Lift Us Out | Bb | `canciones/lift-us-out.cho` |
| Linger | D | `canciones/linger.cho` |
| Lion | D | `canciones/lion.cho` |
| Living For You | B | `canciones/living-for-you.cho` |
| Living God | Eb | `canciones/living-god.cho` |
| Living Water | C | `canciones/living-water.cho` |
| Llegó El Tiempo | F | `canciones/llego-el-tiempo.cho` |
| Lléname | D | `canciones/llename.cho` |
| Llévame al primer amor | A | `canciones/llevame-al-primer-amor.cho` |
| Llueve | D | `canciones/llueve.cho` |
| Lo Harás Otra Vez | Bb | `canciones/lo-haras-otra-vez.cho` |
| Lo hiciste por mí | B | `canciones/lo-hiciste-por-mi.cho` |
| Lo único que quiero | F# | `canciones/lo-unico-que-quiero-marcela-gandara.cho` |
| Lo Único Que Quiero | F# | `canciones/lo-unico-que-quiero.cho` |
| Lo Único Que Quiero (part. Marco Barrientos) | F# | `canciones/lo-unico-que-quiero-part-marco-barrientos.cho` |
| Look How He Lifted Me | G | `canciones/look-how-he-lifted-me.cho` |
| Lord I Seek You | D | `canciones/lord-i-seek-you.cho` |
| Los Brazos De Papá | Ab | `canciones/los-brazos-de-papa.cho` |
| Los carros del Faraón | D | `canciones/los-carros-del-faraon.cho` |
| Los Coros Del Universo | C | `canciones/los-coros-del-universo-hakuna-group-music.cho` |
| Los Coros Del Universo | C | `canciones/los-coros-del-universo.cho` |
| Los muros caen | A | `canciones/los-muros-caen.cho` |
| Los Muros Caerán | C | `canciones/los-muros-caeran.cho` |
| Louvar | E | `canciones/louvar.cho` |
| Louvar Ao Senhor | E | `canciones/louvar-ao-senhor.cho` |
| Love Has Done It | C | `canciones/love-has-done-it.cho` |
| Love Has Found Us | A | `canciones/love-has-found-us.cho` |
| Love Of My Soul | C | `canciones/love-of-my-soul.cho` |
| Lugar de Intimidade | G | `canciones/lugar-de-intimidade.cho` |
| Luz | Bb | `canciones/luz.cho` |
| Madre De Hakuna | E | `canciones/madre-de-hakuna.cho` |
| Madre Estación Xiii | E | `canciones/madre-estacion-xiii.cho` |
| Magnífico | A | `canciones/magnifico.cho` |
| Majestad | A | `canciones/majestad.cho` |
| Majestuoso, Poderoso | D | `canciones/majestuoso-poderoso.cho` |
| Make a Way | B | `canciones/make-a-way.cho` |
| Manda El Fuego | D | `canciones/manda-el-fuego.cho` |
| Manda Lluvia | D | `canciones/manda-lluvia.cho` |
| Manda tu Fuego | Bb | `canciones/manda-tu-fuego.cho` |
| Manda Tu Lluvia | F | `canciones/manda-tu-lluvia.cho` |
| Maravillado estoy de ti | G | `canciones/maravillado-estoy-de-ti.cho` |
| Mas All De Todo | E | `canciones/mas-all-de-todo.cho` |
| Mas Alla De Todo | Eb | `canciones/mas-alla-de-todo.cho` |
| Mas Alto Honor | G | `canciones/mas-alto-honor.cho` |
| Más de ti | E | `canciones/mas-de-ti.cho` |
| Más de Ti (part. Lead) | A | `canciones/mas-de-ti-part-lead.cho` |
| Mas El Dios de Toda Gracia | A | `canciones/mas-el-dios-de-toda-gracia.cho` |
| Mas El Dios Toda Gracia | A | `canciones/mas-el-dios-toda-gracia.cho` |
| Más Fuerte Que La Vida | E | `canciones/mas-fuerte-que-la-vida.cho` |
| Más Grande (part. Lilly Goodman) | Eb | `canciones/mas-grande-part-lilly-goodman.cho` |
| Más Grande Con Lilly Goodman | Eb | `canciones/mas-grande-con-lilly-goodman.cho` |
| Más Que Nunca | G | `canciones/mas-que-nunca.cho` |
| Mas Que Palabras | G | `canciones/mas-que-palabras.cho` |
| Mas Que Un Anhelo | B | `canciones/mas-que-un-anhelo.cho` |
| Mas Que Un Concepto | G | `canciones/mas-que-un-concepto.cho` |
| Mayor es El | Bb | `canciones/mayor-es-el.cho` |
| Me Acerco | A | `canciones/me-acerco.cho` |
| Me amaste a mí | D | `canciones/me-amaste-a-mi.cho` |
| Me Apasionas | B | `canciones/me-apasionas.cho` |
| Me Desgarra | A | `canciones/me-desgarra.cho` |
| Me enamoro más | D | `canciones/me-enamoro-mas.cho` |
| Me Escogiste | D | `canciones/me-escogiste.cho` |
| Me Gozaré | E | `canciones/me-gozare.cho` |
| Me Gusta Estar En Tu Casa | G | `canciones/me-gusta-estar-en-tu-casa.cho` |
| Me Haces Crecer | D | `canciones/me-haces-crecer.cho` |
| Me Has Atraido Jesus | G | `canciones/me-has-atraido-jesus.cho` |
| Me has llamado a conocerte | C | `canciones/me-has-llamado-a-conocerte.cho` |
| Me Rindo | D | `canciones/me-rindo.cho` |
| Me Salvaste (Part. Averly Morillo) | E | `canciones/me-salvaste-part-averly-morillo.cho` |
| Me sanaste con tu bien | A | `canciones/me-sanaste-con-tu-bien.cho` |
| Me Sobrepasa | D | `canciones/me-sobrepasa.cho` |
| Me Vuelvo A Ti | B | `canciones/me-vuelvo-a-ti-generacion-12.cho` |
| Me vuelvo a tí | C# | `canciones/me-vuelvo-a-ti.cho` |
| Melody Of Love | B | `canciones/melody-of-love.cho` |
| Menos de Mi Mas de Ti | Ab | `canciones/menos-de-mi-mas-de-ti.cho` |
| Mereces Gloria | G | `canciones/mereces-gloria.cho` |
| Mesias | F# | `canciones/mesias.cho` |
| Mesías | F | `canciones/mesias-2-averly-morillo.cho` |
| Mesías | F# | `canciones/mesias-averly-morillo.cho` |
| Meu Refugio | Eb | `canciones/meu-refugio.cho` |
| Meu Testemunho | B | `canciones/meu-testemunho.cho` |
| Mi Amado | Eb | `canciones/mi-amado.cho` |
| Mi Anhelo | G | `canciones/mi-anhelo.cho` |
| Mi Corazón Te Canta | Ab | `canciones/mi-corazon-te-canta.cho` |
| Mi deleite esta en ti | B | `canciones/mi-deleite-esta-en-ti.cho` |
| Mi Día | E | `canciones/mi-dia.cho` |
| Mi Dios es refugio | A | `canciones/mi-dios-es-refugio.cho` |
| Mi Entorno | G | `canciones/mi-entorno.cho` |
| Mi Fe Se Gastó | G | `canciones/mi-fe-se-gasto.cho` |
| Mi Gozo | D | `canciones/mi-gozo.cho` |
| Mi Guerrero Poderoso | A | `canciones/mi-guerrero-poderoso.cho` |
| Mi Herencia | G | `canciones/mi-herencia.cho` |
| Mi Manantial | A | `canciones/mi-manantial.cho` |
| Mi Mayor Necesidad | A | `canciones/mi-mayor-necesidad.cho` |
| Mi Pan, Mi Luz | A | `canciones/mi-pan-mi-luz.cho` |
| Mi Paraiso | Eb | `canciones/mi-paraiso-marcela-gandara.cho` |
| Mi Paraiso | E | `canciones/mi-paraiso.cho` |
| Mi peor error | G# | `canciones/mi-peor-error.cho` |
| Mi Peso En Tus Hombros | Ab | `canciones/mi-peso-en-tus-hombros.cho` |
| Mi pobre loco | E | `canciones/mi-pobre-loco.cho` |
| MI Primer amor | A | `canciones/mi-primer-amor.cho` |
| Mi Refugio | C | `canciones/mi-refugio.cho` |
| Mi Refugio (part. Josh Morales y Sam Rivera) | C | `canciones/mi-refugio-part-josh-morales-y-sam-rivera.cho` |
| Mi Testimonio | B | `canciones/mi-testimonio.cho` |
| Mi Universo | G | `canciones/mi-universo.cho` |
| Mi Vida Te Daré | G | `canciones/mi-vida-te-dare.cho` |
| Mientras Viva | D | `canciones/mientras-viva.cho` |
| Mighty Cross | G | `canciones/mighty-cross.cho` |
| Mighty God | A | `canciones/mighty-god.cho` |
| Mighty Warrior | C | `canciones/mighty-warrior.cho` |
| Mil Gracias | C# | `canciones/mil-gracias.cho` |
| Milagros | G | `canciones/milagros.cho` |
| Million Little Miracles (feat. Maverick City Music) | E | `canciones/million-little-miracles-feat-maverick-city-music.cho` |
| Mira | G | `canciones/mira.cho` |
| Mira Nomás | D | `canciones/mira-nomas.cho` |
| Mirada | C | `canciones/mirada.cho` |
| Misael Jiménez | F | `canciones/misael-jimenez.cho` |
| Mismo Dios (Same God) | Db | `canciones/mismo-dios-same-god.cho` |
| Montes | G | `canciones/montes.cho` |
| Montes (Medley) (part. Alex Zurdo) | G | `canciones/montes-medley-part-alex-zurdo.cho` |
| Monuments | F# | `canciones/monuments.cho` |
| More Than Able | C | `canciones/more-than-able.cho` |
| Motivo de mi cancion | E | `canciones/motivo-de-mi-cancion.cho` |
| Muéstrame tu rostro | F# | `canciones/muestrame-tu-rostro.cho` |
| Muévete | A | `canciones/muevete.cho` |
| Mundo | C | `canciones/mundo.cho` |
| Mundo Interior | C# | `canciones/mundo-interior.cho` |
| Murallas | C# | `canciones/murallas.cho` |
| Música del cielo | E | `canciones/musica-del-cielo.cho` |
| My Only Hope | B | `canciones/my-only-hope.cho` |
| My Soul Will Sing | D | `canciones/my-soul-will-sing.cho` |
| My Testimony | B | `canciones/my-testimony.cho` |
| Nacidos de Lo Alto | A | `canciones/nacidos-de-lo-alto.cho` |
| Nació Jesús | C | `canciones/nacio-jesus.cho` |
| Nada | C | `canciones/nada.cho` |
| Nada Es Imposible | F# | `canciones/nada-es-imposible-generacion-12.cho` |
| Nada Es Imposible | Bb | `canciones/nada-es-imposible.cho` |
| Nada Mas | C | `canciones/nada-mas.cho` |
| Nada Soy Sin Tí | G | `canciones/nada-soy-sin-ti.cho` |
| Nadie | D | `canciones/nadie.cho` |
| Nadie Como Tú | G | `canciones/nadie-como-tu.cho` |
| Nadie Más | E | `canciones/nadie-mas.cho` |
| Names | Eb | `canciones/names.cho` |
| Não Me Intimido (part. Juliano Son e Ana Paula Valadão) | Eb | `canciones/nao-me-intimido-part-juliano-son-e-ana-paula-valadao.cho` |
| Never Lost | Eb | `canciones/never-lost.cho` |
| New Doxology | G | `canciones/new-doxology.cho` |
| Ni ojo vió | G | `canciones/ni-ojo-vio.cho` |
| No a Nosotros | A | `canciones/no-a-nosotros.cho` |
| No Callaré | A | `canciones/no-callare.cho` |
| No cambiaría | C | `canciones/no-cambiaria.cho` |
| No Es Como Yo | E | `canciones/no-es-como-yo.cho` |
| No Ha Perdido | D | `canciones/no-ha-perdido.cho` |
| No Has Perdido | Eb | `canciones/no-has-perdido.cho` |
| No Hay Argumento | D | `canciones/no-hay-argumento.cho` |
| No Hay Distancia | Db | `canciones/no-hay-distancia.cho` |
| No Hay Lugar Más Alto | B | `canciones/no-hay-lugar-mas-alto.cho` |
| No Hay Lugar Mas Grande | A | `canciones/no-hay-lugar-mas-grande.cho` |
| No Hay Nadie Como Tu | G | `canciones/no-hay-nadie-como-tu.cho` |
| No Hay Nadie Como Tú | G | `canciones/no-hay-nadie-como-tu-generacion-12.cho` |
| No Hay Otro Lugar | C | `canciones/no-hay-otro-lugar.cho` |
| No Hay Paredes | F | `canciones/no-hay-paredes.cho` |
| No me daba cuenta | Ab | `canciones/no-me-daba-cuenta.cho` |
| No me iré | Bb | `canciones/no-me-ire.cho` |
| No merecía tanto amor | E | `canciones/no-merecia-tanto-amor.cho` |
| No Necesito Mucho | E | `canciones/no-necesito-mucho.cho` |
| No One & You Really Are (feat. Chandler Moore & Tiffany Hudson) | D | `canciones/no-one-you-really-are-feat-chandler-moore-tiffany-hudson.cho` |
| No Pararé | A | `canciones/no-parare.cho` |
| No podria vivir | Bb | `canciones/no-podria-vivir.cho` |
| No Puedo Adorar Sin Ti | Ab | `canciones/no-puedo-adorar-sin-ti.cho` |
| No Sé | G# | `canciones/no-se.cho` |
| No sé qué viste en mí | F | `canciones/no-se-que-viste-en-mi.cho` |
| No Sé Qué Viste En Mí Estación I | F | `canciones/no-se-que-viste-en-mi-estacion-i.cho` |
| No Soy Esclavo | C | `canciones/no-soy-esclavo.cho` |
| No Soy Huérfano | E | `canciones/no-soy-huerfano.cho` |
| No Sweeter Name | G | `canciones/no-sweeter-name.cho` |
| No Vas a Parar | B | `canciones/no-vas-a-parar.cho` |
| Noche | D | `canciones/noche.cho` |
| Noche de Paz | E | `canciones/noche-de-paz.cho` |
| Noche De Paz | C | `canciones/noche-de-paz-generacion-12.cho` |
| None | F | `canciones/none.cho` |
| Not Ashamed | Eb | `canciones/not-ashamed.cho` |
| Nova Nação | C | `canciones/nova-nacao.cho` |
| Nuestro Dios | G | `canciones/nuestro-dios-marco-barrientos.cho` |
| Nuestro Dios | E | `canciones/nuestro-dios.cho` |
| Nuestro Padre Eres Tú | D | `canciones/nuestro-padre-eres-tu.cho` |
| Nuestro Salvador | A | `canciones/nuestro-salvador.cho` |
| Nueva Nación | C | `canciones/nueva-nacion.cho` |
| Nunca Me Avergonzaré | C# | `canciones/nunca-me-avergonzare.cho` |
| O Come To The Altar | B | `canciones/o-come-to-the-altar.cho` |
| O For a Thousand (Hallelujah) | E | `canciones/o-for-a-thousand-hallelujah.cho` |
| O Mesmo Deus (Same God) | Db | `canciones/o-mesmo-deus-same-god.cho` |
| O The Blood | G | `canciones/o-the-blood.cho` |
| Obra de Tu Amor | G | `canciones/obra-de-tu-amor.cho` |
| Ocúpate Tú De Todo | C | `canciones/ocupate-tu-de-todo.cho` |
| Olor a Tostadas | F# | `canciones/olor-a-tostadas.cho` |
| One Single Drop | C | `canciones/one-single-drop.cho` |
| One True God | F | `canciones/one-true-god.cho` |
| Only King Forever | C | `canciones/only-king-forever.cho` |
| Only One For Me | A | `canciones/only-one-for-me.cho` |
| Open The Heavens | D | `canciones/open-the-heavens.cho` |
| Open Up Our Eyes | B | `canciones/open-up-our-eyes.cho` |
| Otra Vez | B | `canciones/otra-vez.cho` |
| Otro Mas | D | `canciones/otro-mas.cho` |
| Overcome | A | `canciones/overcome.cho` |
| Overtaken | B | `canciones/overtaken.cho` |
| Pablo Y Silas | D | `canciones/pablo-y-silas.cho` |
| Padre de Naciones | A | `canciones/padre-de-naciones.cho` |
| Padre En Tí | F | `canciones/padre-en-ti.cho` |
| Padre Mio | C | `canciones/padre-mio.cho` |
| Padre Nuestro | G | `canciones/padre-nuestro-christine-d-clario.cho` |
| Padre Nuestro | C | `canciones/padre-nuestro.cho` |
| Pan de Vida | G | `canciones/pan-de-vida.cho` |
| Papá | A | `canciones/papa.cho` |
| Para sempre YAHWAH | G | `canciones/para-sempre-yahwah.cho` |
| Para Siempre | C | `canciones/para-siempre.cho` |
| Paraíso | A | `canciones/paraiso.cho` |
| Paraísos Sin Tu Rostro Estación Iii | D | `canciones/paraisos-sin-tu-rostro-estacion-iii.cho` |
| Pasión de Dios | G | `canciones/pasion-de-dios.cho` |
| Pausa En La Eternidad | A | `canciones/pausa-en-la-eternidad.cho` |
| Pegado A Ti | F | `canciones/pegado-a-ti.cho` |
| Pensaba En Ti | Eb | `canciones/pensaba-en-ti.cho` |
| Perdonados | D | `canciones/perdonados.cho` |
| Perfume a Tus Pies | E | `canciones/perfume-a-tus-pies-marcela-gandara.cho` |
| Perfume a Tus Pies | E | `canciones/perfume-a-tus-pies.cho` |
| Permaneceré En Ti | A | `canciones/permanecere-en-ti.cho` |
| Plenitud | A | `canciones/plenitud.cho` |
| Poder | D | `canciones/poder.cho` |
| Poderoso | G | `canciones/poderoso.cho` |
| Poderoso de Israel | C | `canciones/poderoso-de-israel.cho` |
| Poderoso Dios | C | `canciones/poderoso-dios-marco-barrientos.cho` |
| Poderoso Dios | C | `canciones/poderoso-dios.cho` |
| Poema de salvación | D | `canciones/poema-de-salvacion.cho` |
| Pon Un Fuego | D | `canciones/pon-un-fuego.cho` |
| Por Amor | G | `canciones/por-amor.cho` |
| Por la Fe (part. Barak, Kim Richards y Robert Green) | C | `canciones/por-la-fe-part-barak-kim-richards-y-robert-green.cho` |
| Por Las Llagas de Jesús | A | `canciones/por-las-llagas-de-jesus.cho` |
| Por Siempre | G | `canciones/por-siempre.cho` |
| Por Su Sangre | E | `canciones/por-su-sangre.cho` |
| Por Tanto Tiempo | D | `canciones/por-tanto-tiempo.cho` |
| Porque para siempre | E | `canciones/porque-para-siempre-marcos-witt.cho` |
| Porque Para Siempre | G | `canciones/porque-para-siempre.cho` |
| Porque tu eres bueno | A | `canciones/porque-tu-eres-bueno.cho` |
| praise | A | `canciones/praise.cho` |
| Praise | A | `canciones/praise-gateway-worship.cho` |
| Praise (feat. Brandon Lake, Chris Brown & Chandler Moore) | A | `canciones/praise-feat-brandon-lake-chris-brown-chandler-moore.cho` |
| Praise Him | B | `canciones/praise-him.cho` |
| Praise Is The Offering | B | `canciones/praise-is-the-offering.cho` |
| Preciosa Sangre | D | `canciones/preciosa-sangre-generacion-12.cho` |
| Preciosa Sangre | A | `canciones/preciosa-sangre.cho` |
| Prefiero a Cristo | G | `canciones/prefiero-a-cristo.cho` |
| Primer Amor | E | `canciones/primer-amor.cho` |
| Proclamamos | A | `canciones/proclamamos.cho` |
| Pródigo | G | `canciones/prodigo.cho` |
| Proezas | A | `canciones/proezas.cho` |
| Psalms 139 | G | `canciones/psalms-139.cho` |
| Puestos los ojos en Jesús | F | `canciones/puestos-los-ojos-en-jesus.cho` |
| Pure | E | `canciones/pure.cho` |
| Que Baje El Cielo | D | `canciones/que-baje-el-cielo.cho` |
| Que Bien Se Está Cuando Se Está Bien | Db | `canciones/que-bien-se-esta-cuando-se-esta-bien.cho` |
| Que brille Jesús | A | `canciones/que-brille-jesus.cho` |
| Qué Dulce | A | `canciones/que-dulce.cho` |
| Qué Harías Tú | F# | `canciones/que-harias-tu.cho` |
| Que Huyan Los Fantasmas | A | `canciones/que-huyan-los-fantasmas.cho` |
| Que lindo es mi Cristo | F | `canciones/que-lindo-es-mi-cristo.cho` |
| Que los cielos se abran hoy | D | `canciones/que-los-cielos-se-abran-hoy.cho` |
| Que Milagro | D | `canciones/que-milagro.cho` |
| Que Ruja El Leon | A | `canciones/que-ruja-el-leon.cho` |
| Que Se Abra El Cielo (part. Marcos Brunet) | Bb | `canciones/que-se-abra-el-cielo-part-marcos-brunet.cho` |
| Que Seas Mi Hogar | G | `canciones/que-seas-mi-hogar.cho` |
| Que Seria De Mi | G | `canciones/que-seria-de-mi.cho` |
| Que Tu Espíritu Descienda | C | `canciones/que-tu-espiritu-descienda.cho` |
| Que Tu Glória | E | `canciones/que-tu-gloria.cho` |
| Que Tu Gozo Venga | D | `canciones/que-tu-gozo-venga.cho` |
| Que Tu Río Fluya | D | `canciones/que-tu-rio-fluya.cho` |
| Que Vuelva Lo Santo Al Altar (Part. Montesanto) | Bb | `canciones/que-vuelva-lo-santo-al-altar-part-montesanto.cho` |
| Quebrantados | B | `canciones/quebrantados.cho` |
| Quebrántame | A | `canciones/quebrantame.cho` |
| Quién Como Tú | C | `canciones/quien-como-tu-generacion-12.cho` |
| Quién como Tú? | G# | `canciones/quien-como-tu.cho` |
| Quien Es Como el Padre | G | `canciones/quien-es-como-el-padre.cho` |
| Quién es como tú? | A | `canciones/quien-es-como-tu.cho` |
| Quién Más (part. Waleska Morales) | Ab | `canciones/quien-mas-part-waleska-morales.cho` |
| Quiero Alabarte | B | `canciones/quiero-alabarte.cho` |
| Quiero cantar una linda canción | E | `canciones/quiero-cantar-una-linda-cancion.cho` |
| Quiero Conocer a Jesús (Yeshua) | G | `canciones/quiero-conocer-a-jesus-yeshua.cho` |
| Quiero Conocer a Jesús (Yeshua) / Nuestro Dios (part. Sofía Mancipe) | G | `canciones/quiero-conocer-a-jesus-yeshua-nuestro-dios-part-sofia-mancipe.cho` |
| Quiero enamorarme más de ti | C# | `canciones/quiero-enamorarme-mas-de-ti.cho` |
| Quiero Entender | G | `canciones/quiero-entender.cho` |
| Quiero Levantar Mis Manos | A | `canciones/quiero-levantar-mis-manos.cho` |
| Quiero llenar tu trono de alabanzas | E | `canciones/quiero-llenar-tu-trono-de-alabanzas.cho` |
| Quiero Más de Tí | D | `canciones/quiero-mas-de-ti.cho` |
| Quiero Proclamar | D | `canciones/quiero-proclamar.cho` |
| Quiero quedarme contigo | B | `canciones/quiero-quedarme-contigo.cho` |
| Quizá | Bb | `canciones/quiza.cho` |
| Raised To Life | C | `canciones/raised-to-life.cho` |
| Real | A | `canciones/real.cho` |
| Reason I'm Alive | A | `canciones/reason-i-m-alive.cho` |
| Rebosa Mi Corazón | D | `canciones/rebosa-mi-corazon.cho` |
| Recibe toda la gloria | B | `canciones/recibe-toda-la-gloria.cho` |
| Reconozco | D | `canciones/reconozco.cho` |
| Regalo Celestial | A | `canciones/regalo-celestial.cho` |
| Regocijate Oh Moradora de Sion | F | `canciones/regocijate-oh-moradora-de-sion.cho` |
| Regresanos | A | `canciones/regresanos.cho` |
| Reinas por la eternidad | G | `canciones/reinas-por-la-eternidad.cho` |
| Remolineando | C | `canciones/remolineando.cho` |
| Renuévame | D | `canciones/renuevame.cho` |
| Renuevo Espiritual | A | `canciones/renuevo-espiritual.cho` |
| Restauraras el Santo Lugar | E | `canciones/restauraras-el-santo-lugar.cho` |
| Resucitó (Part. Josh Morales Y Miel San Marcos) | A | `canciones/resucito-part-josh-morales-y-miel-san-marcos.cho` |
| Resurrecting | Db | `canciones/resurrecting.cho` |
| Revelación | A | `canciones/revelacion.cho` |
| Revelame Tu Majestad | A | `canciones/revelame-tu-majestad.cho` |
| Revelation Song | C | `canciones/revelation-song.cho` |
| Rey | E | `canciones/rey.cho` |
| Rey de gloria | D | `canciones/rey-de-gloria-christine-d-clario.cho` |
| Rey de gloria | E | `canciones/rey-de-gloria.cho` |
| Rey de Gloria | G | `canciones/rey-de-gloria-marcos-witt.cho` |
| Rey de Gloria (Cuán Dulce Amor) (part. Becky Collazos) | Eb | `canciones/rey-de-gloria-cuan-dulce-amor-part-becky-collazos.cho` |
| Rey de Reyes | D | `canciones/rey-de-reyes.cho` |
| Rey Vencedor | D | `canciones/rey-vencedor.cho` |
| Río | Eb | `canciones/rio.cho` |
| Roca eterna | C | `canciones/roca-eterna.cho` |
| Ruido! | Eb | `canciones/ruido.cho` |
| Running | E | `canciones/running-gateway-worship.cho` |
| Running | E | `canciones/running.cho` |
| Salmo 23 | A | `canciones/salmo-23.cho` |
| Salmo 23 (part. Marco Barrientos) | C | `canciones/salmo-23-part-marco-barrientos.cho` |
| Salmo 45 | B | `canciones/salmo-45.cho` |
| Salmo 84 | F# | `canciones/salmo-84.cho` |
| Same God | D | `canciones/same-god.cho` |
| Sana Nuestra Tierra | G | `canciones/sana-nuestra-tierra.cho` |
| Sananos | E | `canciones/sananos.cho` |
| Sanas | C | `canciones/sanas.cho` |
| Santo | C# | `canciones/santo-generacion-12.cho` |
| Santo | G | `canciones/santo.cho` |
| Santo (Tu Nombre Es) | G | `canciones/santo-tu-nombre-es.cho` |
| Santo Es El Que Vive | Eb | `canciones/santo-es-el-que-vive.cho` |
| Santo es el que Vive (Acústico) | Bb | `canciones/santo-es-el-que-vive-acustico.cho` |
| Santo Espíritu | F# | `canciones/santo-espiritu.cho` |
| Santo Espíritu Ven | F | `canciones/santo-espiritu-ven.cho` |
| Santo Santo | D | `canciones/santo-santo.cho` |
| Santo y Poderoso | A | `canciones/santo-y-poderoso.cho` |
| Santo, Santo, Santo | D | `canciones/santo-santo-santo.cho` |
| Save Me | E | `canciones/save-me.cho` |
| Se acaba todo | A | `canciones/se-acaba-todo.cho` |
| Se Desbaratan Mis Suenos | Bb | `canciones/se-desbaratan-mis-suenos.cho` |
| Se Oye En Las Naciones | G | `canciones/se-oye-en-las-naciones.cho` |
| Se Oye Un Son En Alta Esfera | Ab | `canciones/se-oye-un-son-en-alta-esfera.cho` |
| Se quedó conmigo | F | `canciones/se-quedo-conmigo.cho` |
| Seamos Luz | F | `canciones/seamos-luz.cho` |
| See a Victory | G | `canciones/see-a-victory.cho` |
| See You Move | F# | `canciones/see-you-move.cho` |
| Seguirte | A | `canciones/seguirte.cho` |
| Seguro Estoy | A | `canciones/seguro-estoy.cho` |
| Seja Cristo | G | `canciones/seja-cristo.cho` |
| Sencillamente | A | `canciones/sencillamente-hakuna-group-music.cho` |
| Sencillamente | F | `canciones/sencillamente.cho` |
| Sendas Antiguas | E | `canciones/sendas-antiguas.cho` |
| Sentado En Su Trono | G | `canciones/sentado-en-su-trono-jesus-adrian-romero.cho` |
| Sentado En Su Trono | E | `canciones/sentado-en-su-trono.cho` |
| Sera Llena La Tierra | A | `canciones/sera-llena-la-tierra.cho` |
| Será Llena La Tierra | C | `canciones/sera-llena-la-tierra-marcos-witt.cho` |
| Shine a Light | G | `canciones/shine-a-light.cho` |
| Si Hubiera Estado Alli | G | `canciones/si-hubiera-estado-alli.cho` |
| Si No Estás Tú | C | `canciones/si-no-estas-tu.cho` |
| Si Puedes Creer | E | `canciones/si-puedes-creer.cho` |
| Si sabes donde hallarlo | D | `canciones/si-sabes-donde-hallarlo.cho` |
| Si Tú Estas Conmigo | D | `canciones/si-tu-estas-conmigo.cho` |
| Si Tu Presencia Conmigo No Va (part. Marcos Yaroide) | C | `canciones/si-tu-presencia-conmigo-no-va-part-marcos-yaroide.cho` |
| Siempre Estarás | D | `canciones/siempre-estaras.cho` |
| Siempre Fiel | B | `canciones/siempre-fiel-marcela-gandara.cho` |
| Siempre Fiel | A | `canciones/siempre-fiel.cho` |
| Sigues siendo Dios | D | `canciones/sigues-siendo-dios.cho` |
| Silencio Interno | Bb | `canciones/silencio-interno.cho` |
| Simplemente Gracias | C | `canciones/simplemente-gracias.cho` |
| Sin Reservas | F | `canciones/sin-reservas.cho` |
| Sin ti no sé vivir | F# | `canciones/sin-ti-no-se-vivir.cho` |
| So Worthy | F | `canciones/so-worthy.cho` |
| Sobre Tu regazo | F# | `canciones/sobre-tu-regazo.cho` |
| Sobrenatural | G | `canciones/sobrenatural.cho` |
| Socorro | D | `canciones/socorro.cho` |
| Sólo a tí | E | `canciones/solo-a-ti.cho` |
| Sólo de Jesús la sangre | F | `canciones/solo-de-jesus-la-sangre.cho` |
| Solo Dios | C | `canciones/solo-dios.cho` |
| Solo El Eco | Bb | `canciones/solo-el-eco.cho` |
| Solo En Tí | C | `canciones/solo-en-ti.cho` |
| Sólo hay uno | A | `canciones/solo-hay-uno.cho` |
| Sólo pienso en tí | Eb | `canciones/solo-pienso-en-ti.cho` |
| Solo Por Tu Sangre | Bb | `canciones/solo-por-tu-sangre.cho` |
| Sólo Tú | Bb | `canciones/solo-tu.cho` |
| Solo Tú (part Lead) | G | `canciones/solo-tu-part-lead.cho` |
| Sólo tu eres mi Dios | G | `canciones/solo-tu-eres-mi-dios.cho` |
| Sólo Tú Señor Jesús | E | `canciones/solo-tu-senor-jesus.cho` |
| Something Good | G | `canciones/something-good.cho` |
| Somos El Pueblo de Dios | G | `canciones/somos-el-pueblo-de-dios.cho` |
| Somos Iglesia | Eb | `canciones/somos-iglesia.cho` |
| Somos Libres | Bb | `canciones/somos-libres.cho` |
| Somos Tu Iglesia | C | `canciones/somos-tu-iglesia.cho` |
| Somos Uno | C | `canciones/somos-uno.cho` |
| Son para ti | D | `canciones/son-para-ti.cho` |
| Soplando Vida | F# | `canciones/soplando-vida.cho` |
| Soy Feliz | C | `canciones/soy-feliz.cho` |
| Soy libre de aflicción | D | `canciones/soy-libre-de-afliccion.cho` |
| Soy Libre Estación Xv | G | `canciones/soy-libre-estacion-xv.cho` |
| Soy Nueva Criatura | B | `canciones/soy-nueva-criatura.cho` |
| Soy Nuevo | Eb | `canciones/soy-nuevo.cho` |
| Soy Una Saeta | E | `canciones/soy-una-saeta.cho` |
| Standing | A | `canciones/standing.cho` |
| Stay Amazed | A | `canciones/stay-amazed.cho` |
| Steadfast | E | `canciones/steadfast.cho` |
| Sublime Amor | G | `canciones/sublime-amor.cho` |
| Sublime Poesia | Ab | `canciones/sublime-poesia.cho` |
| Sucederá Yo Lo Creo | Ab | `canciones/sucedera-yo-lo-creo.cho` |
| Suena El Arpa | Bb | `canciones/suena-el-arpa.cho` |
| Sueños | D | `canciones/suenos.cho` |
| Sumergeme | C | `canciones/sumergeme.cho` |
| Sumergeme En Tu Gloria (feat. Marcos Yaroide) | D | `canciones/sumergeme-en-tu-gloria-feat-marcos-yaroide.cho` |
| Sun and Shield | C | `canciones/sun-and-shield.cho` |
| Supe Que Me Amabas | Bb | `canciones/supe-que-me-amabas.cho` |
| Sure Been Good (feat. Tiffany Hudson) | F | `canciones/sure-been-good-feat-tiffany-hudson.cho` |
| Suspiro Hoy | C | `canciones/suspiro-hoy.cho` |
| Tal Como Soy | G | `canciones/tal-como-soy.cho` |
| Talking To Jesus (feat. Maverick City Music & Brandon Lake) | B | `canciones/talking-to-jesus-feat-maverick-city-music-brandon-lake.cho` |
| Tan Sólo Una Gota | D | `canciones/tan-solo-una-gota.cho` |
| TĂş eres todo / JesĂşs salva | G | `canciones/tas-eres-todo-jesass-salva.cho` |
| Te Alabare Mi Buen Jesus | C | `canciones/te-alabare-mi-buen-jesus.cho` |
| Te Alabo | E | `canciones/te-alabo.cho` |
| Te Amo | F | `canciones/te-amo.cho` |
| Te Anhelo | A | `canciones/te-anhelo.cho` |
| Te Canta Mi Alma | A | `canciones/te-canta-mi-alma.cho` |
| Te Dare Lo Mejor | Eb | `canciones/te-dare-lo-mejor.cho` |
| Te dejo ganar | Ab | `canciones/te-dejo-ganar.cho` |
| Te doy gloria | C | `canciones/te-doy-gloria-marco-barrientos.cho` |
| Te Doy Gloria | C | `canciones/te-doy-gloria-generacion-12.cho` |
| Te Doy Gloria | C | `canciones/te-doy-gloria.cho` |
| Te Doy Mi Corazón | E | `canciones/te-doy-mi-corazon.cho` |
| Te Entrego | F | `canciones/te-entrego.cho` |
| Te exalta mi alma | B | `canciones/te-exalta-mi-alma.cho` |
| Te Exaltamos | E | `canciones/te-exaltamos.cho` |
| Te Exalto | G | `canciones/te-exalto.cho` |
| Te invito a cantar | D | `canciones/te-invito-a-cantar.cho` |
| Te Mire A Los Ojos | D | `canciones/te-mire-a-los-ojos.cho` |
| Te Necesito Más Que Ayer | A | `canciones/te-necesito-mas-que-ayer.cho` |
| Te proclamamos rey | E | `canciones/te-proclamamos-rey.cho` |
| Te Puedo Ver | E | `canciones/te-puedo-ver.cho` |
| Te quiero adorar | C# | `canciones/te-quiero-adorar.cho` |
| Te Vengo a Bendecir | E | `canciones/te-vengo-a-bendecir.cho` |
| Te vengo a decir | D | `canciones/te-vengo-a-decir.cho` |
| Te Veo | G | `canciones/te-veo.cho` |
| Temprano Yo Te Buscaré | G | `canciones/temprano-yo-te-buscare.cho` |
| Tengo Hambre de Tí | A | `canciones/tengo-hambre-de-ti.cho` |
| Tengo la palabra | D | `canciones/tengo-la-palabra.cho` |
| Tengo la victoria | A | `canciones/tengo-la-victoria.cho` |
| Tengo Sed | C | `canciones/tengo-sed.cho` |
| The Blessing | B | `canciones/the-blessing.cho` |
| The Glory Is Yours | A | `canciones/the-glory-is-yours.cho` |
| The King Is Among Us | C | `canciones/the-king-is-among-us.cho` |
| The Lord Is Here | Db | `canciones/the-lord-is-here.cho` |
| The Lord Reigns | G | `canciones/the-lord-reigns.cho` |
| The One You Love (feat. Chandler Moore) | Db | `canciones/the-one-you-love-feat-chandler-moore.cho` |
| The Whole Earth | Eb | `canciones/the-whole-earth.cho` |
| There Is a Cloud | D | `canciones/there-is-a-cloud.cho` |
| This Is The Kingdom (feat. Pat Barrett) | A | `canciones/this-is-the-kingdom-feat-pat-barrett.cho` |
| Tiempo | A | `canciones/tiempo.cho` |
| Tienen Tu Color | C | `canciones/tienen-tu-color.cho` |
| Toda Gloria Y Majestad | F# | `canciones/toda-gloria-y-majestad.cho` |
| Toda la noche sin parar | C | `canciones/toda-la-noche-sin-parar.cho` |
| Toda La Tierra | D | `canciones/toda-la-tierra.cho` |
| Todo | A | `canciones/todo.cho` |
| Todo Aquel | F | `canciones/todo-aquel.cho` |
| Todo El Mundo Cantará | A | `canciones/todo-el-mundo-cantara.cho` |
| Todo Es Tuyo | A | `canciones/todo-es-tuyo.cho` |
| Todo lo debo | C# | `canciones/todo-lo-debo.cho` |
| Todo lo haces bien | A | `canciones/todo-lo-haces-bien.cho` |
| Todo Lo Haces Nuevo | E | `canciones/todo-lo-haces-nuevo.cho` |
| Todo Lo Has Cambiado | C | `canciones/todo-lo-has-cambiado.cho` |
| Todo Lo Que Respira | G | `canciones/todo-lo-que-respira.cho` |
| Todo Pierdo | D | `canciones/todo-pierdo.cho` |
| Todo Poderoso | G | `canciones/todo-poderoso-miel-san-marcos.cho` |
| Todo Poderoso | B | `canciones/todo-poderoso.cho` |
| Todo va a estar bien | A | `canciones/todo-va-a-estar-bien.cho` |
| Toma Toda Mi Vida | C | `canciones/toma-toda-mi-vida.cho` |
| Tomad Comed | A | `canciones/tomad-comed.cho` |
| Tomad, Comed | A | `canciones/tomad-comed-hakuna-group-music.cho` |
| Trae El Cielo Aquí | D | `canciones/trae-el-cielo-aqui.cho` |
| Trae Tu Fuego | E | `canciones/trae-tu-fuego.cho` |
| Trae Tu Libertad | F# | `canciones/trae-tu-libertad.cho` |
| Transparente | A | `canciones/transparente.cho` |
| Trueno | Bb | `canciones/trueno.cho` |
| Trust In God (feat. Chris Brown & Isaiah Templeton) | C | `canciones/trust-in-god-feat-chris-brown-isaiah-templeton.cho` |
| Tu Amor | G | `canciones/tu-amor-christine-d-clario.cho` |
| Tu Amor | G | `canciones/tu-amor.cho` |
| Tu Amor Es La Llama | B | `canciones/tu-amor-es-la-llama.cho` |
| Tu Amor Me Atrae | E | `canciones/tu-amor-me-atrae.cho` |
| Tu Amor Me Conquisto | B | `canciones/tu-amor-me-conquisto.cho` |
| Tu amor me encuentra | A | `canciones/tu-amor-me-encuentra.cho` |
| Tu Amor No Tiene Fin | E | `canciones/tu-amor-no-tiene-fin.cho` |
| Tu Amor No Tiene Fin (part. Redimi2) | E | `canciones/tu-amor-no-tiene-fin-part-redimi2.cho` |
| Tu amor por mi | D | `canciones/tu-amor-por-mi.cho` |
| Tu Amor Vence | C | `canciones/tu-amor-vence.cho` |
| Tu Bandera | F# | `canciones/tu-bandera.cho` |
| Tu Bendición | D | `canciones/tu-bendicion.cho` |
| Tu Dulce Voz (Lázaro) | C | `canciones/tu-dulce-voz-lazaro.cho` |
| Tu eres Dios | G | `canciones/tu-eres-dios.cho` |
| Tu eres el gozo | D | `canciones/tu-eres-el-gozo.cho` |
| Tu Eres Fiel | F# | `canciones/tu-eres-fiel.cho` |
| Tu eres mi amor | F | `canciones/tu-eres-mi-amor.cho` |
| Tu eres rey | C# | `canciones/tu-eres-rey.cho` |
| Tu Eres Rey | G | `canciones/tu-eres-rey-danilo-montero.cho` |
| Tu Estás Aqui | E | `canciones/tu-estas-aqui-marcela-gandara.cho` |
| Tú Estas Aqui | E | `canciones/tu-estas-aqui.cho` |
| Tu Fidelidad | D | `canciones/tu-fidelidad.cho` |
| Tu Fuego | G | `canciones/tu-fuego.cho` |
| Tu Gloria | A | `canciones/tu-gloria.cho` |
| Tu Gracia | A | `canciones/tu-gracia.cho` |
| Tu Habitación | A | `canciones/tu-habitacion.cho` |
| Tu Habitas | E | `canciones/tu-habitas.cho` |
| Tú Harás | F | `canciones/tu-haras.cho` |
| Tu has sido fiel | C | `canciones/tu-has-sido-fiel.cho` |
| Tu Hijo Soy | Bb | `canciones/tu-hijo-soy.cho` |
| Tu luz brilla | G# | `canciones/tu-luz-brilla.cho` |
| Tu Mano | G | `canciones/tu-mano.cho` |
| Tu Mano / Haz Llover (Pot-Pourri) | E | `canciones/tu-mano-haz-llover-pot-pourri.cho` |
| Tú Me Haces Tan Feliz | D | `canciones/tu-me-haces-tan-feliz.cho` |
| Tu Mi Dios | E | `canciones/tu-mi-dios.cho` |
| Tu Mirada | G | `canciones/tu-mirada.cho` |
| Tu Misericordia | F | `canciones/tu-misericordia-marcos-witt.cho` |
| Tu Misericordia | D | `canciones/tu-misericordia.cho` |
| Tu Nombre | D | `canciones/tu-nombre.cho` |
| Tu Nombre Es Cristo | D | `canciones/tu-nombre-es-cristo.cho` |
| Tu Nombre Santo Es | D | `canciones/tu-nombre-santo-es.cho` |
| Tu Nos Creaste | D | `canciones/tu-nos-creaste.cho` |
| Tu Nos Salvarás | A | `canciones/tu-nos-salvaras.cho` |
| Tu Palabra | Bb | `canciones/tu-palabra.cho` |
| Tu Presencia Es El Cielo | C | `canciones/tu-presencia-es-el-cielo.cho` |
| Tu Proposito | G | `canciones/tu-proposito.cho` |
| Tu Reino Está Aquí | A | `canciones/tu-reino-esta-aqui.cho` |
| tu y yo | G | `canciones/tu-y-yo.cho` |
| Tu, Cordero De Dios | D | `canciones/tu-cordero-de-dios.cho` |
| Tua Mão | G | `canciones/tua-mao.cho` |
| Tumbas a Jardines (Feat. Brandon Lake) | B | `canciones/tumbas-a-jardines-feat-brandon-lake.cho` |
| Tus Caminos | Ab | `canciones/tus-caminos.cho` |
| Tus Palabras | D | `canciones/tus-palabras.cho` |
| Tus Pensamientos | D | `canciones/tus-pensamientos.cho` |
| Tuya la gloria es | F | `canciones/tuya-la-gloria-es.cho` |
| Tuyo Es El Reino / ¿Quién Podrá? | G | `canciones/tuyo-es-el-reino-quien-podra.cho` |
| Tuyo Soy | Eb | `canciones/tuyo-soy.cho` |
| Un Adorador | B | `canciones/un-adorador.cho` |
| Un Destello de Tu Gloria | B | `canciones/un-destello-de-tu-gloria.cho` |
| Un Dios Débil Estación Iv | A | `canciones/un-dios-debil-estacion-iv.cho` |
| Un Encuentro Contigo | A | `canciones/un-encuentro-contigo.cho` |
| Un Encuentro Glorioso | B | `canciones/un-encuentro-glorioso.cho` |
| Un Hogar Sin Ti (Part. Emanuel Deliser) | F# | `canciones/un-hogar-sin-ti-part-emanuel-deliser.cho` |
| Un Segundo | F | `canciones/un-segundo.cho` |
| Un Viaje Largo | G | `canciones/un-viaje-largo.cho` |
| Una Nueva Historia | F# | `canciones/una-nueva-historia.cho` |
| Una Vez Más | D | `canciones/una-vez-mas.cho` |
| Unidos | D | `canciones/unidos.cho` |
| Unidos por su sangre | B | `canciones/unidos-por-su-sangre.cho` |
| Unidos Somos Más Fuertes | Eb | `canciones/unidos-somos-mas-fuertes.cho` |
| Unstoppable God | B | `canciones/unstoppable-god.cho` |
| Unto Your Name | F# | `canciones/unto-your-name.cho` |
| Usa mi vida | F# | `canciones/usa-mi-vida.cho` |
| Usa Mi Vida | A | `canciones/usa-mi-vida-marcos-witt.cho` |
| Used To This | C | `canciones/used-to-this.cho` |
| Valiente Y Esforzada | C | `canciones/valiente-y-esforzada.cho` |
| Vamos a Cantar | E | `canciones/vamos-a-cantar.cho` |
| Vasos de barro | F# | `canciones/vasos-de-barro.cho` |
| Vem a Mim | D | `canciones/vem-a-mim.cho` |
| Vem Ante Seu Trono | B | `canciones/vem-ante-seu-trono.cho` |
| Ven | Ab | `canciones/ven.cho` |
| Ven a este lugar | D | `canciones/ven-a-este-lugar.cho` |
| Ven Ante Su Trono | Ab | `canciones/ven-ante-su-trono.cho` |
| Ven Espíritu Ven | F | `canciones/ven-espiritu-ven.cho` |
| Ven Llénanos | G# | `canciones/ven-llenanos.cho` |
| Ven Señor Derrama Tu Gloria | Eb | `canciones/ven-senor-derrama-tu-gloria.cho` |
| Ven Te Necesito | D | `canciones/ven-te-necesito.cho` |
| Ven y deleitate | D | `canciones/ven-y-deleitate.cho` |
| Ven Y Llename | G | `canciones/ven-y-llename.cho` |
| Ven, Es Hora de Adorarle | E | `canciones/ven-es-hora-de-adorarle.cho` |
| Venció | B | `canciones/vencio.cho` |
| Venga Tu Reino | C | `canciones/venga-tu-reino.cho` |
| Vengan, cantemos al Señor | F# | `canciones/vengan-cantemos-al-senor.cho` |
| Vengo a Tí | E | `canciones/vengo-a-ti.cho` |
| Vengo a Vender | F# | `canciones/vengo-a-vender.cho` |
| Venid fieles todos | C | `canciones/venid-fieles-todos.cho` |
| Ver La Victoria | Bb | `canciones/ver-la-victoria.cho` |
| Verónica Estación Vi | F | `canciones/veronica-estacion-vi.cho` |
| Victoria | C# | `canciones/victoria.cho` |
| Victorias | E | `canciones/victorias.cho` |
| Victory | G | `canciones/victory.cho` |
| Viene El Día (part. Paula Prieto) | A | `canciones/viene-el-dia-part-paula-prieto.cho` |
| Viene Un Rey | Bb | `canciones/viene-un-rey.cho` |
| Viene Ya | Bb | `canciones/viene-ya.cho` |
| Viento Recio | B | `canciones/viento-recio.cho` |
| Viento Y Fuego | A | `canciones/viento-y-fuego.cho` |
| Vine a Adorarte | D | `canciones/vine-a-adorarte.cho` |
| Vino Celestial | A | `canciones/vino-celestial.cho` |
| Vivifica | A | `canciones/vivifica.cho` |
| Viviré | B | `canciones/vivire.cho` |
| Vivo Está | D | `canciones/vivo-esta.cho` |
| Vivo para adorarte | D | `canciones/vivo-para-adorarte.cho` |
| Vivo Porque me Amaste | G | `canciones/vivo-porque-me-amaste.cho` |
| Você Vai Me Encontrar | D | `canciones/voce-vai-me-encontrar.cho` |
| Vuelve A Llamar | G | `canciones/vuelve-a-llamar.cho` |
| Vuelve a Llorar | G | `canciones/vuelve-a-llorar.cho` |
| Vuelvo a Casa | B | `canciones/vuelvo-a-casa.cho` |
| Vuelvo a ti | Ab | `canciones/vuelvo-a-ti-un-corazon.cho` |
| Vuelvo a tí | Ab | `canciones/vuelvo-a-ti.cho` |
| Wait On You | D | `canciones/wait-on-you.cho` |
| Wake Up The World | D | `canciones/wake-up-the-world.cho` |
| Walls | C# | `canciones/walls.cho` |
| We Bow Low | C | `canciones/we-bow-low.cho` |
| We Cry Out | G | `canciones/we-cry-out.cho` |
| We Will See | C | `canciones/we-will-see.cho` |
| We'll Make It Loud | A | `canciones/we-ll-make-it-loud.cho` |
| Were Not Alone | C | `canciones/were-not-alone.cho` |
| What a Miracle (Feat. Chris Brown) | D | `canciones/what-a-miracle-feat-chris-brown.cho` |
| What I See (feat. Chris Brown) | C | `canciones/what-i-see-feat-chris-brown.cho` |
| Whatever You Want | G | `canciones/whatever-you-want.cho` |
| When I Speak Your Name | E | `canciones/when-i-speak-your-name.cho` |
| When Wind Meets Fire (Feat. Chris Brown & Tiffany Hudson) | A | `canciones/when-wind-meets-fire-feat-chris-brown-tiffany-hudson.cho` |
| Who Else (feat. Abbie Gamboa) | Ab | `canciones/who-else-feat-abbie-gamboa.cho` |
| Who You Are | F# | `canciones/who-you-are.cho` |
| Why (feat. Valley Boys) | Db | `canciones/why-feat-valley-boys.cho` |
| Wij Verhogen Uw Naam | Bb | `canciones/wij-verhogen-uw-naam.cho` |
| Wilderness | D | `canciones/wilderness.cho` |
| With You | G | `canciones/with-you.cho` |
| Won My Heart | A | `canciones/won-my-heart.cho` |
| Won't Stop Now | A | `canciones/won-t-stop-now.cho` |
| Worship The Great I Am | F | `canciones/worship-the-great-i-am.cho` |
| Worship To The Great I Am | F | `canciones/worship-to-the-great-i-am.cho` |
| Worthy | Eb | `canciones/worthy.cho` |
| Y Te Caes Estación Vii | C# | `canciones/y-te-caes-estacion-vii.cho` |
| Ya No Soy Esclavo | G | `canciones/ya-no-soy-esclavo.cho` |
| Ya No Vivo Yo | A | `canciones/ya-no-vivo-yo.cho` |
| Yahweh | D | `canciones/yahweh-elevation-worship.cho` |
| Yahweh | C | `canciones/yahweh.cho` |
| Yahweh Se Manifestara | E | `canciones/yahweh-se-manifestara.cho` |
| Yaweh We Love You | B | `canciones/yaweh-we-love-you.cho` |
| Yes and Amen (You Never Fail) | E | `canciones/yes-and-amen-you-never-fail.cho` |
| Yeshua | A | `canciones/yeshua.cho` |
| Yeshua Hamashiaj | Eb | `canciones/yeshua-hamashiaj.cho` |
| Yo Confío | E | `canciones/yo-confio.cho` |
| Yo Creo | A | `canciones/yo-creo-generacion-12.cho` |
| Yo Creo | C | `canciones/yo-creo-miel-san-marcos.cho` |
| Yo Creo | D | `canciones/yo-creo.cho` |
| Yo Iré | F# | `canciones/yo-ire.cho` |
| Yo me rindo a el | D | `canciones/yo-me-rindo-a-el.cho` |
| Yo quiero mas | C | `canciones/yo-quiero-mas.cho` |
| Yo sé quien soy yo | A | `canciones/yo-se-quien-soy-yo.cho` |
| Yo Soy | E | `canciones/yo-soy.cho` |
| Yo Soy El Que Soy (Yud Hei Vav Hei) Grupo Grace | D | `canciones/yo-soy-el-que-soy-yud-hei-vav-hei-grupo-grace.cho` |
| Yo Soy La Ofrenda | G | `canciones/yo-soy-la-ofrenda.cho` |
| Yo te Busco | D | `canciones/yo-te-busco.cho` |
| Yo Venceré | C | `canciones/yo-vencere.cho` |
| Yo Veré | E | `canciones/yo-vere.cho` |
| You Reign | G | `canciones/you-reign.cho` |
| You You Are God | C | `canciones/you-you-are-god-gateway-worship.cho` |
| You You Are God | F | `canciones/you-you-are-god.cho` |
| You, You Are God | C | `canciones/you-you-are-god-youyou-are-god.cho` |
| Your Are Good | A | `canciones/your-are-good.cho` |
| Your Promises | C | `canciones/your-promises.cho` |
| Yours (Glory and Praise) | G | `canciones/yours-glory-and-praise.cho` |

## Importar desde la web

`tools/fetch-cifraclub.mjs` descarga una canción desde [CifraClub](https://www.cifraclub.com/) y la convierte a `.cho`:

```bash
node tools/fetch-cifraclub.mjs <artista-slug> <cancion-slug> <categoria> [tono] [tempo] [archivo]
# ejemplo:
node tools/fetch-cifraclub.mjs montesanto como-david-2 adoracion
```

Cómo funciona la importación: CifraClub renderiza cada línea en dos filas dentro de un `div.kvMV` (la fila de acordes y la fila de letra). El importador lee la columna de cada acorde en la fila superior y coloca el `[Acorde]` en esa misma posición de la letra, de modo que el acorde queda sobre su sílaba.

> Nota: las peticiones a CifraClub requieren un `User-Agent` de navegador (sin él responden 403). Los marcadores de sección (`[Intro]`, `[Estribillo]`, …) se convierten en `{comment: ...}`.

Para regenerar la tabla del índice desde los archivos `.cho`, ejecuta `node tools/sync-index.mjs`.
