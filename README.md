# Librería de Canciones Cristianas (ChordPro)

Colección de canciones cristianas en formato [ChordPro](https://www.chordpro.org/) (`.cho`), organizadas por categoría.

## Estructura

```text
canciones/
  adoracion/   # Canciones de adoración
  alabanza/    # Canciones de alabanza
  himnos/      # Himnos tradicionales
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
- `{transpose: +2}` para indicar transporte sugerido

## Cómo agregar una canción

1. Crea un archivo `.cho` dentro de la categoría correspondiente.
2. Usa nombre en minúsculas y guiones: `mi-cancion.cho`.
3. Completa al menos `title`, `key` y los acordes sobre la letra.

## Artistas

La biblioteca contiene canciones de los siguientes artistas:

- Barak
- Danilo Montero
- En Espiritu Y En Verdad
- Jesús Adrián Romero
- Marco Barrientos
- Marcos Witt
- Miel San Marcos
- Montesanto

## Índice

| Canción | Categoría | Tono | Archivo |
|---|---|---|---|
| Abre mis ojos | Adoracion | E | `canciones/adoracion/abre-mis-ojos.cho` |
| Agnus Dei | Adoracion | A | `canciones/adoracion/agnus-dei-en-espiritu-en-verdad.cho` |
| Agnus Dei | Adoracion | A | `canciones/adoracion/agnus-dei-marco-barrientos.cho` |
| Amor Sin Condicion | Adoracion | G | `canciones/adoracion/amor-sin-condicion.cho` |
| Como David | Adoracion | A | `canciones/adoracion/como-david.cho` |
| Con Mi Dios | Adoracion | E | `canciones/adoracion/con-mi-dios.cho` |
| Dame De Beber | Adoracion | D | `canciones/adoracion/dame-de-beber.cho` |
| Hermoso Eres | Adoracion | A | `canciones/adoracion/hermoso-eres.cho` |
| Lo Único Que Quiero | Adoracion | F# | `canciones/adoracion/lo-unico-que-quiero.cho` |
| Mi Universo | Adoracion | G | `canciones/adoracion/mi-universo.cho` |
| No Hay Lugar Más Alto | Adoracion | B | `canciones/adoracion/no-hay-lugar-mas-alto.cho` |
| Preciosa Sangre | Adoracion | A | `canciones/adoracion/preciosa-sangre.cho` |
| Renuévame | Adoracion | D | `canciones/adoracion/renuevame.cho` |
| Sumergeme | Adoracion | C | `canciones/adoracion/sumergeme.cho` |
| Tu Fidelidad | Adoracion | D | `canciones/adoracion/tu-fidelidad.cho` |
| Ven Espíritu Ven | Adoracion | F | `canciones/adoracion/ven-espiritu-ven.cho` |
| A Danzar | Alabanza | C# | `canciones/alabanza/a-danzar.cho` |
| A Dios El Padre | Alabanza | F | `canciones/alabanza/a-dios-el-padre.cho` |
| A Sus Pies | Alabanza | C | `canciones/alabanza/a-sus-pies.cho` |
| A tí sea la Gloria | Alabanza | A | `canciones/alabanza/a-ti-sea-la-gloria.cho` |
| A ti | Alabanza | F | `canciones/alabanza/a-ti.cho` |
| Abba Padre | Alabanza | C | `canciones/alabanza/abba-padre-miel-san-marcos.cho` |
| Abba Padre | Alabanza | Bb | `canciones/alabanza/abba-padre.cho` |
| Abre los cielos | Alabanza | Bb | `canciones/alabanza/abre-los-cielos.cho` |
| Abre Mis Ojos Oh Cristo | Alabanza | E | `canciones/alabanza/abre-mis-ojos-oh-cristo.cho` |
| Acepta | Alabanza | Bb | `canciones/alabanza/acepta.cho` |
| Acuérdate | Alabanza | F | `canciones/alabanza/acuerdate.cho` |
| Admirable | Alabanza | D | `canciones/alabanza/admirable.cho` |
| Adonai | Alabanza | G | `canciones/alabanza/adonai.cho` |
| Agradecido | Alabanza | Eb | `canciones/alabanza/agradecido.cho` |
| Ahora Vuelvo | Alabanza | E | `canciones/alabanza/ahora-vuelvo.cho` |
| Al Estar Ante Tí | Alabanza | D | `canciones/alabanza/al-estar-ante-ti.cho` |
| Al Estar Aqui | Alabanza | F# | `canciones/alabanza/al-estar-aqui-marcos-witt.cho` |
| Al Estar Aquí | Alabanza | A | `canciones/alabanza/al-estar-aqui.cho` |
| Al Que Es Digno | Alabanza | D | `canciones/alabanza/al-que-es-digno.cho` |
| Al que está sentado | Alabanza | F | `canciones/alabanza/al-que-esta-sentado.cho` |
| Al Que Me Ciñe | Alabanza | G | `canciones/alabanza/al-que-me-cine.cho` |
| Al que murió | Alabanza | D | `canciones/alabanza/al-que-murio.cho` |
| Al Rey | Alabanza | Bb | `canciones/alabanza/al-rey.cho` |
| Alabadle | Alabanza | G | `canciones/alabanza/alabadle.cho` |
| Alabemos | Alabanza | C | `canciones/alabanza/alabemos.cho` |
| Alegrense | Alabanza | E | `canciones/alabanza/alegrense.cho` |
| Alegría | Alabanza | C | `canciones/alabanza/alegria.cho` |
| Aleluya a nuestro Dios | Alabanza | B | `canciones/alabanza/aleluya-a-nuestro-dios.cho` |
| Aleluya | Alabanza | D | `canciones/alabanza/aleluya-marcos-witt.cho` |
| Aleluya | Alabanza | F | `canciones/alabanza/aleluya.cho` |
| Alfa y Omega | Alabanza | D | `canciones/alabanza/alfa-y-omega.cho` |
| Algo Está Cayendo Aquí | Alabanza | G | `canciones/alabanza/algo-esta-cayendo-aqui.cho` |
| Algo Más | Alabanza | F | `canciones/alabanza/algo-mas.cho` |
| Algo Sucede | Alabanza | B | `canciones/alabanza/algo-sucede.cho` |
| Alzad Oh Puertas | Alabanza | Eb | `canciones/alabanza/alzad-oh-puertas.cho` |
| Amamos tu presencia | Alabanza | E | `canciones/alabanza/amamos-tu-presencia.cho` |
| Amanece | Alabanza | E | `canciones/alabanza/amanece.cho` |
| Amante de ti, Senhor | Alabanza | A | `canciones/alabanza/amante-de-ti-senhor.cho` |
| Amarte más | Alabanza | F | `canciones/alabanza/amarte-mas.cho` |
| Amo A Cristo | Alabanza | C | `canciones/alabanza/amo-a-cristo.cho` |
| Amor Eterno | Alabanza | E | `canciones/alabanza/amor-eterno.cho` |
| Apasionados | Alabanza | D | `canciones/alabanza/apasionados.cho` |
| Aqui estoy | Alabanza | E | `canciones/alabanza/aqui-estoy-marco-barrientos.cho` |
| Aqui estoy otra vez | Alabanza | F | `canciones/alabanza/aqui-estoy-otra-vez.cho` |
| Aquí Estoy | Alabanza | A | `canciones/alabanza/aqui-estoy.cho` |
| Así te anhelo | Alabanza | F# | `canciones/alabanza/asi-te-anhelo.cho` |
| Asombrado estoy de tí | Alabanza | F | `canciones/alabanza/asombrado-estoy-de-ti.cho` |
| Aumenta Mi Fé | Alabanza | F | `canciones/alabanza/aumenta-mi-fe.cho` |
| Avivanos | Alabanza | E | `canciones/alabanza/avivanos.cho` |
| Ayer Te Vi | Alabanza | Eb | `canciones/alabanza/ayer-te-vi.cho` |
| Ayúdame | Alabanza | F | `canciones/alabanza/ayudame.cho` |
| Bajo sus pies | Alabanza | G | `canciones/alabanza/bajo-sus-pies.cho` |
| Baruch Hashem | Alabanza | A | `canciones/alabanza/baruch-hashem.cho` |
| Bautizados En Fuego | Alabanza | D | `canciones/alabanza/bautizados-en-fuego.cho` |
| Bautizame | Alabanza | A | `canciones/alabanza/bautizame.cho` |
| Bendito Jesús | Alabanza | B | `canciones/alabanza/bendito-jesus.cho` |
| Bienaventurado | Alabanza | C | `canciones/alabanza/bienaventurado.cho` |
| Bienvenido Espíritu Santo (Part. Marco Barrientos) | Alabanza | C | `canciones/alabanza/bienvenido-espiritu-santo-part-marco-barrientos.cho` |
| Bigger than my imagination | Alabanza | Bb | `canciones/alabanza/bigger-than-my-imagination.cho` |
| Bondadoso Dios | Alabanza | Bb | `canciones/alabanza/bondadoso-dios.cho` |
| Brilla | Alabanza | G | `canciones/alabanza/brilla.cho` |
| Bueno es alabar | Alabanza | G | `canciones/alabanza/bueno-es-alabar.cho` |
| Buscando Refugio | Alabanza | B | `canciones/alabanza/buscando-refugio.cho` |
| Cada Dia | Alabanza | C | `canciones/alabanza/cada-dia.cho` |
| Cada mañana | Alabanza | D | `canciones/alabanza/cada-manana.cho` |
| Caigo Rendido | Alabanza | G | `canciones/alabanza/caigo-rendido.cho` |
| Canción a Dios | Alabanza | G | `canciones/alabanza/cancion-a-dios.cho` |
| Canta Al Señor | Alabanza | A | `canciones/alabanza/canta-al-senor.cho` |
| Cantad Alegres | Alabanza | Eb | `canciones/alabanza/cantad-alegres.cho` |
| Cantare de Tu Amor | Alabanza | C | `canciones/alabanza/cantare-de-tu-amor.cho` |
| Cantaremos de tu amor | Alabanza | G | `canciones/alabanza/cantaremos-de-tu-amor.cho` |
| Celebrad a Cristo | Alabanza | E | `canciones/alabanza/celebrad-a-cristo.cho` |
| Celebraré Tu Amor | Alabanza | A | `canciones/alabanza/celebrare-tu-amor.cho` |
| Cerca de Jesus | Alabanza | D | `canciones/alabanza/cerca-de-jesus.cho` |
| Cerca de Ti | Alabanza | G | `canciones/alabanza/cerca-de-ti.cho` |
| Cielo y tierra | Alabanza | F | `canciones/alabanza/cielo-y-tierra.cho` |
| Clamamos | Alabanza | C | `canciones/alabanza/clamamos.cho` |
| Como Búfalo | Alabanza | Bb | `canciones/alabanza/como-bufalo.cho` |
| Como David (Part. Jairo High) | Alabanza | A | `canciones/alabanza/como-david-part-jairo-high.cho` |
| Como el ciervo | Alabanza | G | `canciones/alabanza/como-el-ciervo.cho` |
| Como en el cielo | Alabanza | C | `canciones/alabanza/como-en-el-cielo.cho` |
| Como La Brisa | Alabanza | D | `canciones/alabanza/como-la-brisa.cho` |
| Como Te Lo Puedo Decir | Alabanza | G | `canciones/alabanza/como-te-lo-puedo-decir.cho` |
| Como tu no hay nadie | Alabanza | A | `canciones/alabanza/como-tu-no-hay-nadie.cho` |
| Con Brazo Fuerte | Alabanza | F | `canciones/alabanza/con-brazo-fuerte.cho` |
| Con Manos Vacías | Alabanza | G | `canciones/alabanza/con-manos-vacias.cho` |
| Con mis manos levantadas | Alabanza | E | `canciones/alabanza/con-mis-manos-levantadas.cho` |
| Con Poder | Alabanza | B | `canciones/alabanza/con-poder.cho` |
| Con Tu Sangre | Alabanza | C | `canciones/alabanza/con-tu-sangre.cho` |
| Con voz de mando | Alabanza | D | `canciones/alabanza/con-voz-de-mando.cho` |
| Crece Mas Mi Amor Por Ti | Alabanza | A | `canciones/alabanza/crece-mas-mi-amor-por-ti.cho` |
| Creo en Ti | Alabanza | E | `canciones/alabanza/creo-en-ti.cho` |
| Cristo, Altísimo Señor | Alabanza | E | `canciones/alabanza/cristo-altisimo-senor.cho` |
| Cristo Es Mi Señor | Alabanza | D | `canciones/alabanza/cristo-es-mi-senor.cho` |
| Cristo Yo Te Amo | Alabanza | G | `canciones/alabanza/cristo-yo-te-amo.cho` |
| Cuán Bello Es El Señor | Alabanza | D | `canciones/alabanza/cuan-bello-es-el-senor.cho` |
| Cuán Grande Es Dios | Alabanza | C | `canciones/alabanza/cuan-grande-es-dios.cho` |
| Cuando Pienso | Alabanza | A | `canciones/alabanza/cuando-pienso.cho` |
| Cuando veo tu amor | Alabanza | B | `canciones/alabanza/cuando-veo-tu-amor.cho` |
| Cuanto Amo Tu Ley | Alabanza | F | `canciones/alabanza/cuanto-amo-tu-ley.cho` |
| Cuenta Conmigo | Alabanza | Ab | `canciones/alabanza/cuenta-conmigo.cho` |
| Dame Este Monte | Alabanza | A | `canciones/alabanza/dame-este-monte.cho` |
| Dame Tus Ojos | Alabanza | C | `canciones/alabanza/dame-tus-ojos.cho` |
| Damos Honor A Tí | Alabanza | G | `canciones/alabanza/damos-honor-a-ti.cho` |
| Danzare, Cantare | Alabanza | B | `canciones/alabanza/danzare-cantare.cho` |
| Danzo En El Río | Alabanza | D | `canciones/alabanza/danzo-en-el-rio.cho` |
| De Gloria En Gloria | Alabanza | Bb | `canciones/alabanza/de-gloria-en-gloria-marco-barrientos.cho` |
| De Gloria En Gloria | Alabanza | D | `canciones/alabanza/de-gloria-en-gloria-marcos-witt.cho` |
| De Hombro a Hombro | Alabanza | F | `canciones/alabanza/de-hombro-a-hombro.cho` |
| De Tal Manera | Alabanza | C | `canciones/alabanza/de-tal-manera.cho` |
| De Ti Dependo | Alabanza | F# | `canciones/alabanza/de-ti-dependo.cho` |
| Derrama de Tu Fuego | Alabanza | Eb | `canciones/alabanza/derrama-de-tu-fuego.cho` |
| Derrama de Tu Gloria | Alabanza | F | `canciones/alabanza/derrama-de-tu-gloria.cho` |
| Derramo El Perfume | Alabanza | Bb | `canciones/alabanza/derramo-el-perfume.cho` |
| Desciende Espíritu Santo | Alabanza | F# | `canciones/alabanza/desciende-espiritu-santo.cho` |
| Desciende | Alabanza | C | `canciones/alabanza/desciende-miel-san-marcos.cho` |
| Desciende | Alabanza | E | `canciones/alabanza/desciende.cho` |
| Desde el cielo | Alabanza | E | `canciones/alabanza/desde-el-cielo.cho` |
| Desesperado | Alabanza | B | `canciones/alabanza/desesperado.cho` |
| Dia de Jubileo | Alabanza | G | `canciones/alabanza/dia-de-jubileo.cho` |
| Dia Feliz | Alabanza | C | `canciones/alabanza/dia-feliz.cho` |
| Digno de Adorar | Alabanza | D | `canciones/alabanza/digno-de-adorar.cho` |
| Digno Eres Señor | Alabanza | A | `canciones/alabanza/digno-eres-senor.cho` |
| Digno es él | Alabanza | G | `canciones/alabanza/digno-es-el.cho` |
| Digno y Santo | Alabanza | G | `canciones/alabanza/digno-y-santo.cho` |
| Dios al mundo amó | Alabanza | D | `canciones/alabanza/dios-al-mundo-amo.cho` |
| Dios de Amor | Alabanza | G | `canciones/alabanza/dios-de-amor.cho` |
| Dios De Lo Imposible | Alabanza | Bb | `canciones/alabanza/dios-de-lo-imposible.cho` |
| Dios de mi salvación | Alabanza | D | `canciones/alabanza/dios-de-mi-salvacion.cho` |
| Dios De Pactos | Alabanza | A | `canciones/alabanza/dios-de-pactos.cho` |
| Dios En Casa | Alabanza | C | `canciones/alabanza/dios-en-casa.cho` |
| Dios En Todo Tiempo | Alabanza | B | `canciones/alabanza/dios-en-todo-tiempo.cho` |
| Dios Es Mas Grande | Alabanza | C | `canciones/alabanza/dios-es-mas-grande.cho` |
| Dios esta aquí | Alabanza | A | `canciones/alabanza/dios-esta-aqui.cho` |
| Dios ha Sido Bueno | Alabanza | F | `canciones/alabanza/dios-ha-sido-bueno.cho` |
| Dios há sido fiel | Alabanza | C | `canciones/alabanza/dios-ha-sido-fiel.cho` |
| Dios Háblame | Alabanza | A | `canciones/alabanza/dios-hablame.cho` |
| Dios Imparable | Alabanza | A | `canciones/alabanza/dios-imparable.cho` |
| Dios no está muerto | Alabanza | F# | `canciones/alabanza/dios-no-esta-muerto.cho` |
| Dios | Alabanza | C | `canciones/alabanza/dios.cho` |
| Directo Al Corazon | Alabanza | G | `canciones/alabanza/directo-al-corazon.cho` |
| ¿Dónde está Dios? | Alabanza | E | `canciones/alabanza/donde-esta-dios.cho` |
| Dulce Amor | Alabanza | Eb | `canciones/alabanza/dulce-amor.cho` |
| Dulce Refugio | Alabanza | C | `canciones/alabanza/dulce-refugio.cho` |
| Echad La Hoz | Alabanza | C | `canciones/alabanza/echad-la-hoz.cho` |
| El aire de tu casa | Alabanza | Ab | `canciones/alabanza/el-aire-de-tu-casa.cho` |
| El Amado Viene | Alabanza | A | `canciones/alabanza/el-amado-viene.cho` |
| El anhelo de mi voz | Alabanza | C | `canciones/alabanza/el-anhelo-de-mi-voz.cho` |
| El Brillo de Mis Ojos | Alabanza | D | `canciones/alabanza/el-brillo-de-mis-ojos.cho` |
| El Deseado de las Naciones | Alabanza | E | `canciones/alabanza/el-deseado-de-las-naciones.cho` |
| El Es El Rey | Alabanza | G | `canciones/alabanza/el-es-el-rey-jesus-adrian-romero.cho` |
| El Es El Rey | Alabanza | G | `canciones/alabanza/el-es-el-rey.cho` |
| El Gozo Del Señor | Alabanza | A | `canciones/alabanza/el-gozo-del-senor.cho` |
| El Gran Yo Soy | Alabanza | D | `canciones/alabanza/el-gran-yo-soy.cho` |
| El Jardin | Alabanza | D | `canciones/alabanza/el-jardin.cho` |
| El Monte Del Señor | Alabanza | A | `canciones/alabanza/el-monte-del-senor.cho` |
| El que lavó mis pies | Alabanza | Bb | `canciones/alabanza/el-que-lavo-mis-pies.cho` |
| El Rey Gobierna Todo | Alabanza | C | `canciones/alabanza/el-rey-gobierna-todo.cho` |
| El Santo de Israel | Alabanza | A | `canciones/alabanza/el-santo-de-israel.cho` |
| El Señor Es Mi Pastor | Alabanza | C | `canciones/alabanza/el-senor-es-mi-pastor.cho` |
| El Señor es mi rey | Alabanza | B | `canciones/alabanza/el-senor-es-mi-rey.cho` |
| En El Estoy Seguro | Alabanza | C | `canciones/alabanza/en-el-estoy-seguro.cho` |
| En La Azotea | Alabanza | A | `canciones/alabanza/en-la-azotea.cho` |
| En Los Montes, En Los Valles | Alabanza | D | `canciones/alabanza/en-los-montes-en-los-valles.cho` |
| En Tí | Alabanza | G | `canciones/alabanza/en-ti.cho` |
| En Tu Abrazo | Alabanza | B | `canciones/alabanza/en-tu-abrazo.cho` |
| En Tu Luz | Alabanza | E | `canciones/alabanza/en-tu-luz.cho` |
| En tu presencia | Alabanza | D | `canciones/alabanza/en-tu-presencia-marco-barrientos.cho` |
| En Tu Presencia | Alabanza | D | `canciones/alabanza/en-tu-presencia.cho` |
| En una sola voz | Alabanza | A | `canciones/alabanza/en-una-sola-voz.cho` |
| Enamorame | Alabanza | E | `canciones/alabanza/enamorame.cho` |
| Enciende Una Luz | Alabanza | G | `canciones/alabanza/enciende-una-luz.cho` |
| Enviame a Mi | Alabanza | E | `canciones/alabanza/enviame-a-mi.cho` |
| Eras Tú | Alabanza | C | `canciones/alabanza/eras-tu.cho` |
| Eres Bueno | Alabanza | D | `canciones/alabanza/eres-bueno.cho` |
| Eres Dios | Alabanza | D | `canciones/alabanza/eres-dios-miel-san-marcos.cho` |
| Eres Dios | Alabanza | G# | `canciones/alabanza/eres-dios.cho` |
| Eres la fuente | Alabanza | Eb | `canciones/alabanza/eres-la-fuente.cho` |
| Eres mi padre | Alabanza | Db | `canciones/alabanza/eres-mi-padre.cho` |
| Eres Mi Pastor (part. Kim Richards) | Alabanza | G | `canciones/alabanza/eres-mi-pastor-part-kim-richards.cho` |
| Eres mi sanador | Alabanza | C | `canciones/alabanza/eres-mi-sanador.cho` |
| Eres Santo | Alabanza | A | `canciones/alabanza/eres-santo.cho` |
| Eres Suficiente | Alabanza | B | `canciones/alabanza/eres-suficiente.cho` |
| Eres Todopoderoso | Alabanza | G | `canciones/alabanza/eres-todopoderoso.cho` |
| Eres Tú | Alabanza | G# | `canciones/alabanza/eres-tu.cho` |
| Es aquí, es ahora | Alabanza | A | `canciones/alabanza/es-aqui-es-ahora.cho` |
| Es grande | Alabanza | G | `canciones/alabanza/es-grande.cho` |
| Es Jesús | Alabanza | G | `canciones/alabanza/es-jesus.cho` |
| Es Navidad | Alabanza | Bb | `canciones/alabanza/es-navidad.cho` |
| Es por tí | Alabanza | Db | `canciones/alabanza/es-por-ti.cho` |
| Es por tu amor | Alabanza | F | `canciones/alabanza/es-por-tu-amor.cho` |
| Es por tu gracia | Alabanza | E | `canciones/alabanza/es-por-tu-gracia.cho` |
| Es tiempo de amar | Alabanza | G | `canciones/alabanza/es-tiempo-de-amar.cho` |
| Es tu presencia | Alabanza | G | `canciones/alabanza/es-tu-presencia.cho` |
| Escalera Con Las Nubes | Alabanza | B | `canciones/alabanza/escalera-con-las-nubes.cho` |
| Escribiré mil canciones | Alabanza | E | `canciones/alabanza/escribire-mil-canciones.cho` |
| Escucharte hablar | Alabanza | G | `canciones/alabanza/escucharte-hablar.cho` |
| Espérame | Alabanza | E | `canciones/alabanza/esperame.cho` |
| Esperar en ti | Alabanza | G | `canciones/alabanza/esperar-en-ti.cho` |
| Espíritu Santo ven | Alabanza | E | `canciones/alabanza/espiritu-santo-ven.cho` |
| Este dia especial | Alabanza | B | `canciones/alabanza/este-dia-especial.cho` |
| Este Es El Dia | Alabanza | C# | `canciones/alabanza/este-es-el-dia.cho` |
| Exaltado Estás | Alabanza | C | `canciones/alabanza/exaltado-estas.cho` |
| Exaltate | Alabanza | G | `canciones/alabanza/exaltate.cho` |
| Fiesta En El Desierto | Alabanza | C# | `canciones/alabanza/fiesta-en-el-desierto.cho` |
| Fiesta | Alabanza | C | `canciones/alabanza/fiesta.cho` |
| Fue en la cruz | Alabanza | C | `canciones/alabanza/fue-en-la-cruz.cho` |
| Fue Por Mi | Alabanza | F | `canciones/alabanza/fue-por-mi.cho` |
| Fuente de vida | Alabanza | G | `canciones/alabanza/fuente-de-vida.cho` |
| Fuerza de Vida | Alabanza | Ab | `canciones/alabanza/fuerza-de-vida.cho` |
| Generación Que Danza | Alabanza | D | `canciones/alabanza/generacion-que-danza.cho` |
| Gloria, Reino y Poder | Alabanza | G# | `canciones/alabanza/gloria-reino-y-poder.cho` |
| Gloria y honor | Alabanza | D | `canciones/alabanza/gloria-y-honor.cho` |
| Gloria | Alabanza | Ab | `canciones/alabanza/gloria.cho` |
| Glorifícate | Alabanza | F | `canciones/alabanza/glorificate-miel-san-marcos.cho` |
| Glorificate | Alabanza | G | `canciones/alabanza/glorificate.cho` |
| Graças | Alabanza | G | `canciones/alabanza/gracas.cho` |
| Gracia | Alabanza | G | `canciones/alabanza/gracia.cho` |
| Gracias / Tu Fidelidad (part. Un Corazón) | Alabanza | C | `canciones/alabanza/gracias-tu-fidelidad-part-un-corazon.cho` |
| Grande es el Señor | Alabanza | E | `canciones/alabanza/grande-es-el-senor.cho` |
| Grande Y Fuerte | Alabanza | A | `canciones/alabanza/grande-y-fuerte.cho` |
| Grandes Cosas | Alabanza | D | `canciones/alabanza/grandes-cosas.cho` |
| Hacemos Hoy | Alabanza | F | `canciones/alabanza/hacemos-hoy.cho` |
| Has Aumentado | Alabanza | G | `canciones/alabanza/has-aumentado-jesus-adrian-romero.cho` |
| Has Aumentado | Alabanza | G | `canciones/alabanza/has-aumentado.cho` |
| Has Cambiado | Alabanza | G# | `canciones/alabanza/has-cambiado.cho` |
| Hasta Acabar Mi Viaje | Alabanza | F | `canciones/alabanza/hasta-acabar-mi-viaje.cho` |
| Hasta ver tu gloria | Alabanza | G | `canciones/alabanza/hasta-ver-tu-gloria.cho` |
| Hay Libertad | Alabanza | C | `canciones/alabanza/hay-libertad.cho` |
| Hay Momentos | Alabanza | C | `canciones/alabanza/hay-momentos.cho` |
| Hay poder | Alabanza | A | `canciones/alabanza/hay-poder.cho` |
| Hay Victoria | Alabanza | A | `canciones/alabanza/hay-victoria.cho` |
| Heme Aqui | Alabanza | G | `canciones/alabanza/heme-aqui.cho` |
| Hombres de Compromiso | Alabanza | G | `canciones/alabanza/hombres-de-compromiso.cho` |
| Hosanna | Alabanza | B | `canciones/alabanza/hosanna.cho` |
| Hoy Y Siempre Te Alabaré | Alabanza | G | `canciones/alabanza/hoy-y-siempre-te-alabare.cho` |
| Hoy | Alabanza | C | `canciones/alabanza/hoy.cho` |
| Ilumina | Alabanza | D | `canciones/alabanza/ilumina.cho` |
| Incomparable Dios | Alabanza | G | `canciones/alabanza/incomparable-dios.cho` |
| Increible | Alabanza | Db | `canciones/alabanza/increible.cho` |
| Infinito Dios | Alabanza | C | `canciones/alabanza/infinito-dios.cho` |
| Invencible | Alabanza | D | `canciones/alabanza/invencible.cho` |
| Jehová de los ejércitos | Alabanza | C | `canciones/alabanza/jehova-de-los-ejercitos.cho` |
| Jesucristo | Alabanza | D | `canciones/alabanza/jesucristo.cho` |
| Jesus es el señor | Alabanza | G | `canciones/alabanza/jesus-es-el-senor-marcos-witt.cho` |
| Jesús es el Señor | Alabanza | C | `canciones/alabanza/jesus-es-el-senor.cho` |
| Jesús Es Mi Rey Soberano | Alabanza | A | `canciones/alabanza/jesus-es-mi-rey-soberano.cho` |
| Jesús | Alabanza | B | `canciones/alabanza/jesus-jesus-adrian-romero.cho` |
| Jesús | Alabanza | Bb | `canciones/alabanza/jesus-marcos-witt.cho` |
| Jesús (part. Marcos Vidal) | Alabanza | B | `canciones/alabanza/jesus-part-marcos-vidal.cho` |
| Jesús Salva | Alabanza | D | `canciones/alabanza/jesus-salva.cho` |
| Jesús | Alabanza | C | `canciones/alabanza/jesus.cho` |
| Júbilo (part. Maverick City Música) | Alabanza | D | `canciones/alabanza/jubilo-part-maverick-city-musica.cho` |
| Junto a Tus Pies | Alabanza | C | `canciones/alabanza/junto-a-tus-pies.cho` |
| La Anunciación | Alabanza | D | `canciones/alabanza/la-anunciacion.cho` |
| La Bendición | Alabanza | D | `canciones/alabanza/la-bendicion.cho` |
| La Casa de Dios | Alabanza | D | `canciones/alabanza/la-casa-de-dios.cho` |
| La Cosecha | Alabanza | A | `canciones/alabanza/la-cosecha.cho` |
| La Fuerza De Tu Amor | Alabanza | D | `canciones/alabanza/la-fuerza-de-tu-amor.cho` |
| La Niña Y El Lobo | Alabanza | G | `canciones/alabanza/la-nina-y-el-lobo.cho` |
| La Sunamita (part. Alex Marquez) | Alabanza | Ab | `canciones/alabanza/la-sunamita-part-alex-marquez.cho` |
| La Tierra Canta | Alabanza | B | `canciones/alabanza/la-tierra-canta.cho` |
| La Unica Razon | Alabanza | A | `canciones/alabanza/la-unica-razon.cho` |
| Las naciones proclamen | Alabanza | C | `canciones/alabanza/las-naciones-proclamen.cho` |
| Lávame | Alabanza | D | `canciones/alabanza/lavame.cho` |
| Leche Y Miel | Alabanza | D | `canciones/alabanza/leche-y-miel.cho` |
| Levántate Señor | Alabanza | A | `canciones/alabanza/levantate-senor.cho` |
| Levántate Y Resplandece | Alabanza | C# | `canciones/alabanza/levantate-y-resplandece.cho` |
| Levantaté y Salvame | Alabanza | C | `canciones/alabanza/levantate-y-salvame.cho` |
| Levántate | Alabanza | Eb | `canciones/alabanza/levantate.cho` |
| Libertad | Alabanza | F | `canciones/alabanza/libertad.cho` |
| Libre | Alabanza | C | `canciones/alabanza/libre-miel-san-marcos.cho` |
| Libre Soy | Alabanza | C | `canciones/alabanza/libre-soy.cho` |
| Libre | Alabanza | G | `canciones/alabanza/libre.cho` |
| Llegó El Tiempo | Alabanza | F | `canciones/alabanza/llego-el-tiempo.cho` |
| Lo hiciste por mí | Alabanza | B | `canciones/alabanza/lo-hiciste-por-mi.cho` |
| Lord I Seek You | Alabanza | D | `canciones/alabanza/lord-i-seek-you.cho` |
| Los carros del Faraón | Alabanza | D | `canciones/alabanza/los-carros-del-faraon.cho` |
| Los muros caen | Alabanza | A | `canciones/alabanza/los-muros-caen.cho` |
| Los Muros Caerán | Alabanza | C | `canciones/alabanza/los-muros-caeran.cho` |
| Majestuoso, Poderoso | Alabanza | D | `canciones/alabanza/majestuoso-poderoso.cho` |
| Manda Lluvia | Alabanza | D | `canciones/alabanza/manda-lluvia.cho` |
| Manda tu Fuego | Alabanza | Bb | `canciones/alabanza/manda-tu-fuego.cho` |
| Maravillado estoy de ti | Alabanza | G | `canciones/alabanza/maravillado-estoy-de-ti.cho` |
| Mas El Dios de Toda Gracia | Alabanza | A | `canciones/alabanza/mas-el-dios-de-toda-gracia.cho` |
| Mas Que Palabras | Alabanza | G | `canciones/alabanza/mas-que-palabras.cho` |
| Mas Que Un Concepto | Alabanza | G | `canciones/alabanza/mas-que-un-concepto.cho` |
| Mayor es El | Alabanza | Bb | `canciones/alabanza/mayor-es-el.cho` |
| Me Acerco | Alabanza | A | `canciones/alabanza/me-acerco.cho` |
| Me enamoro más | Alabanza | D | `canciones/alabanza/me-enamoro-mas.cho` |
| Me Gozaré | Alabanza | E | `canciones/alabanza/me-gozare.cho` |
| Me Gusta Estar En Tu Casa | Alabanza | G | `canciones/alabanza/me-gusta-estar-en-tu-casa.cho` |
| Me Has Atraido Jesus | Alabanza | G | `canciones/alabanza/me-has-atraido-jesus.cho` |
| Me has llamado a conocerte | Alabanza | C | `canciones/alabanza/me-has-llamado-a-conocerte.cho` |
| Me sanaste con tu bien | Alabanza | A | `canciones/alabanza/me-sanaste-con-tu-bien.cho` |
| Me vuelvo a tí | Alabanza | C# | `canciones/alabanza/me-vuelvo-a-ti.cho` |
| Mereces Gloria | Alabanza | G | `canciones/alabanza/mereces-gloria.cho` |
| Mesias | Alabanza | F# | `canciones/alabanza/mesias.cho` |
| Mi Anhelo | Alabanza | G | `canciones/alabanza/mi-anhelo.cho` |
| Mi Corazón Te Canta | Alabanza | Ab | `canciones/alabanza/mi-corazon-te-canta.cho` |
| Mi Día | Alabanza | E | `canciones/alabanza/mi-dia.cho` |
| Mi Dios es refugio | Alabanza | A | `canciones/alabanza/mi-dios-es-refugio.cho` |
| Mi Entorno | Alabanza | G | `canciones/alabanza/mi-entorno.cho` |
| Mi Fe Se Gastó | Alabanza | G | `canciones/alabanza/mi-fe-se-gasto.cho` |
| Mi Gozo | Alabanza | D | `canciones/alabanza/mi-gozo.cho` |
| Mi Herencia | Alabanza | G | `canciones/alabanza/mi-herencia.cho` |
| Mi Pan, Mi Luz | Alabanza | A | `canciones/alabanza/mi-pan-mi-luz.cho` |
| MI Primer amor | Alabanza | A | `canciones/alabanza/mi-primer-amor.cho` |
| Mi Refugio (part. Josh Morales y Sam Rivera) | Alabanza | C | `canciones/alabanza/mi-refugio-part-josh-morales-y-sam-rivera.cho` |
| Mi Vida Te Daré | Alabanza | G | `canciones/alabanza/mi-vida-te-dare.cho` |
| Mil Gracias | Alabanza | C# | `canciones/alabanza/mil-gracias.cho` |
| Mira Nomás | Alabanza | D | `canciones/alabanza/mira-nomas.cho` |
| Mira | Alabanza | G | `canciones/alabanza/mira.cho` |
| Motivo de mi cancion | Alabanza | E | `canciones/alabanza/motivo-de-mi-cancion.cho` |
| Muéstrame tu rostro | Alabanza | F# | `canciones/alabanza/muestrame-tu-rostro.cho` |
| Muévete | Alabanza | A | `canciones/alabanza/muevete.cho` |
| Mundo Interior | Alabanza | C# | `canciones/alabanza/mundo-interior.cho` |
| Música del cielo | Alabanza | E | `canciones/alabanza/musica-del-cielo.cho` |
| Nada Es Imposible | Alabanza | Bb | `canciones/alabanza/nada-es-imposible.cho` |
| Nada Soy Sin Tí | Alabanza | G | `canciones/alabanza/nada-soy-sin-ti.cho` |
| Nadie Como Tú | Alabanza | G | `canciones/alabanza/nadie-como-tu.cho` |
| Ni ojo vió | Alabanza | G | `canciones/alabanza/ni-ojo-vio.cho` |
| No a Nosotros | Alabanza | A | `canciones/alabanza/no-a-nosotros.cho` |
| No Callaré | Alabanza | A | `canciones/alabanza/no-callare.cho` |
| No cambiaría | Alabanza | C | `canciones/alabanza/no-cambiaria.cho` |
| No Es Como Yo | Alabanza | E | `canciones/alabanza/no-es-como-yo.cho` |
| No Hay Argumento | Alabanza | D | `canciones/alabanza/no-hay-argumento.cho` |
| No Hay Lugar Mas Grande | Alabanza | A | `canciones/alabanza/no-hay-lugar-mas-grande.cho` |
| No Hay Nadie Como Tu | Alabanza | G | `canciones/alabanza/no-hay-nadie-como-tu.cho` |
| No Hay Paredes | Alabanza | F | `canciones/alabanza/no-hay-paredes.cho` |
| No me daba cuenta | Alabanza | Ab | `canciones/alabanza/no-me-daba-cuenta.cho` |
| No me iré | Alabanza | Bb | `canciones/alabanza/no-me-ire.cho` |
| No merecía tanto amor | Alabanza | E | `canciones/alabanza/no-merecia-tanto-amor.cho` |
| No Necesito Mucho | Alabanza | E | `canciones/alabanza/no-necesito-mucho.cho` |
| No podria vivir | Alabanza | Bb | `canciones/alabanza/no-podria-vivir.cho` |
| No Soy Huérfano | Alabanza | E | `canciones/alabanza/no-soy-huerfano.cho` |
| Nuestro Dios | Alabanza | G | `canciones/alabanza/nuestro-dios-marco-barrientos.cho` |
| Nuestro Dios | Alabanza | E | `canciones/alabanza/nuestro-dios.cho` |
| Nuestro Padre Eres Tú | Alabanza | D | `canciones/alabanza/nuestro-padre-eres-tu.cho` |
| Nuestro Salvador | Alabanza | A | `canciones/alabanza/nuestro-salvador.cho` |
| Padre En Tí | Alabanza | F | `canciones/alabanza/padre-en-ti.cho` |
| Pan de Vida | Alabanza | G | `canciones/alabanza/pan-de-vida.cho` |
| Pausa En La Eternidad | Alabanza | A | `canciones/alabanza/pausa-en-la-eternidad.cho` |
| Pegado A Ti | Alabanza | F | `canciones/alabanza/pegado-a-ti.cho` |
| Perdonados | Alabanza | D | `canciones/alabanza/perdonados.cho` |
| Perfume a Tus Pies | Alabanza | E | `canciones/alabanza/perfume-a-tus-pies.cho` |
| Poderoso de Israel | Alabanza | C | `canciones/alabanza/poderoso-de-israel.cho` |
| Poderoso Dios | Alabanza | C | `canciones/alabanza/poderoso-dios-marco-barrientos.cho` |
| Poderoso Dios | Alabanza | C | `canciones/alabanza/poderoso-dios.cho` |
| Poderoso | Alabanza | G | `canciones/alabanza/poderoso.cho` |
| Poema de salvación | Alabanza | D | `canciones/alabanza/poema-de-salvacion.cho` |
| Porque para siempre | Alabanza | E | `canciones/alabanza/porque-para-siempre-marcos-witt.cho` |
| Porque Para Siempre | Alabanza | G | `canciones/alabanza/porque-para-siempre.cho` |
| Porque tu eres bueno | Alabanza | A | `canciones/alabanza/porque-tu-eres-bueno.cho` |
| Prefiero a Cristo | Alabanza | G | `canciones/alabanza/prefiero-a-cristo.cho` |
| Proezas | Alabanza | A | `canciones/alabanza/proezas.cho` |
| Puestos los ojos en Jesús | Alabanza | F | `canciones/alabanza/puestos-los-ojos-en-jesus.cho` |
| Que Baje El Cielo | Alabanza | D | `canciones/alabanza/que-baje-el-cielo.cho` |
| Que brille Jesús | Alabanza | A | `canciones/alabanza/que-brille-jesus.cho` |
| Qué Dulce | Alabanza | A | `canciones/alabanza/que-dulce.cho` |
| Que Huyan Los Fantasmas | Alabanza | A | `canciones/alabanza/que-huyan-los-fantasmas.cho` |
| Que lindo es mi Cristo | Alabanza | F | `canciones/alabanza/que-lindo-es-mi-cristo.cho` |
| Que los cielos se abran hoy | Alabanza | D | `canciones/alabanza/que-los-cielos-se-abran-hoy.cho` |
| Que Ruja El Leon | Alabanza | A | `canciones/alabanza/que-ruja-el-leon.cho` |
| Que Seas Mi Hogar | Alabanza | G | `canciones/alabanza/que-seas-mi-hogar.cho` |
| Que Seria De Mi | Alabanza | G | `canciones/alabanza/que-seria-de-mi.cho` |
| Que Tu Río Fluya | Alabanza | D | `canciones/alabanza/que-tu-rio-fluya.cho` |
| Quién como Tú? | Alabanza | G# | `canciones/alabanza/quien-como-tu.cho` |
| Quién es como tú? | Alabanza | A | `canciones/alabanza/quien-es-como-tu.cho` |
| Quiero cantar una linda canción | Alabanza | E | `canciones/alabanza/quiero-cantar-una-linda-cancion.cho` |
| Quiero Entender | Alabanza | G | `canciones/alabanza/quiero-entender.cho` |
| Quiero Levantar Mis Manos | Alabanza | A | `canciones/alabanza/quiero-levantar-mis-manos.cho` |
| Quiero llenar tu trono de alabanzas | Alabanza | E | `canciones/alabanza/quiero-llenar-tu-trono-de-alabanzas.cho` |
| Quiero Proclamar | Alabanza | D | `canciones/alabanza/quiero-proclamar.cho` |
| Quiero quedarme contigo | Alabanza | B | `canciones/alabanza/quiero-quedarme-contigo.cho` |
| Quizá | Alabanza | Bb | `canciones/alabanza/quiza.cho` |
| Rebosa Mi Corazón | Alabanza | D | `canciones/alabanza/rebosa-mi-corazon.cho` |
| Recibe toda la gloria | Alabanza | B | `canciones/alabanza/recibe-toda-la-gloria.cho` |
| Regalo Celestial | Alabanza | A | `canciones/alabanza/regalo-celestial.cho` |
| Regocijate Oh Moradora de Sion | Alabanza | F | `canciones/alabanza/regocijate-oh-moradora-de-sion.cho` |
| Remolineando | Alabanza | C | `canciones/alabanza/remolineando.cho` |
| Renuevo Espiritual | Alabanza | A | `canciones/alabanza/renuevo-espiritual.cho` |
| Restauraras el Santo Lugar | Alabanza | E | `canciones/alabanza/restauraras-el-santo-lugar.cho` |
| Revelación | Alabanza | A | `canciones/alabanza/revelacion.cho` |
| Rey de Gloria | Alabanza | G | `canciones/alabanza/rey-de-gloria-marcos-witt.cho` |
| Rey de gloria | Alabanza | E | `canciones/alabanza/rey-de-gloria.cho` |
| Rey de Reyes | Alabanza | D | `canciones/alabanza/rey-de-reyes.cho` |
| Rey Vencedor | Alabanza | D | `canciones/alabanza/rey-vencedor.cho` |
| Roca eterna | Alabanza | C | `canciones/alabanza/roca-eterna.cho` |
| Salmo 45 | Alabanza | B | `canciones/alabanza/salmo-45.cho` |
| Salmo 84 | Alabanza | F# | `canciones/alabanza/salmo-84.cho` |
| Sana Nuestra Tierra | Alabanza | G | `canciones/alabanza/sana-nuestra-tierra.cho` |
| Sananos | Alabanza | E | `canciones/alabanza/sananos.cho` |
| Santo es el que Vive (Acústico) | Alabanza | Bb | `canciones/alabanza/santo-es-el-que-vive-acustico.cho` |
| Santo Es El Que Vive | Alabanza | Eb | `canciones/alabanza/santo-es-el-que-vive.cho` |
| Santo, Santo, Santo | Alabanza | D | `canciones/alabanza/santo-santo-santo.cho` |
| Santo y Poderoso | Alabanza | A | `canciones/alabanza/santo-y-poderoso.cho` |
| Santo | Alabanza | G | `canciones/alabanza/santo.cho` |
| Se acaba todo | Alabanza | A | `canciones/alabanza/se-acaba-todo.cho` |
| Se Desbaratan Mis Suenos | Alabanza | Bb | `canciones/alabanza/se-desbaratan-mis-suenos.cho` |
| Se Oye En Las Naciones | Alabanza | G | `canciones/alabanza/se-oye-en-las-naciones.cho` |
| Se quedó conmigo | Alabanza | F | `canciones/alabanza/se-quedo-conmigo.cho` |
| Sendas Antiguas | Alabanza | E | `canciones/alabanza/sendas-antiguas.cho` |
| Sentado En Su Trono | Alabanza | G | `canciones/alabanza/sentado-en-su-trono-jesus-adrian-romero.cho` |
| Sentado En Su Trono | Alabanza | E | `canciones/alabanza/sentado-en-su-trono.cho` |
| Será Llena La Tierra | Alabanza | C | `canciones/alabanza/sera-llena-la-tierra-marcos-witt.cho` |
| Sera Llena La Tierra | Alabanza | A | `canciones/alabanza/sera-llena-la-tierra.cho` |
| Si Hubiera Estado Alli | Alabanza | G | `canciones/alabanza/si-hubiera-estado-alli.cho` |
| Si Puedes Creer | Alabanza | E | `canciones/alabanza/si-puedes-creer.cho` |
| Sigues siendo Dios | Alabanza | D | `canciones/alabanza/sigues-siendo-dios.cho` |
| Silencio Interno | Alabanza | Bb | `canciones/alabanza/silencio-interno.cho` |
| Simplemente Gracias | Alabanza | C | `canciones/alabanza/simplemente-gracias.cho` |
| Sin Reservas | Alabanza | F | `canciones/alabanza/sin-reservas.cho` |
| Sin ti no sé vivir | Alabanza | F# | `canciones/alabanza/sin-ti-no-se-vivir.cho` |
| Sobre Tu regazo | Alabanza | F# | `canciones/alabanza/sobre-tu-regazo.cho` |
| Sobrenatural | Alabanza | G | `canciones/alabanza/sobrenatural.cho` |
| Solo El Eco | Alabanza | Bb | `canciones/alabanza/solo-el-eco.cho` |
| Solo En Tí | Alabanza | C | `canciones/alabanza/solo-en-ti.cho` |
| Sólo hay uno | Alabanza | A | `canciones/alabanza/solo-hay-uno.cho` |
| Sólo pienso en tí | Alabanza | Eb | `canciones/alabanza/solo-pienso-en-ti.cho` |
| Solo Por Tu Sangre | Alabanza | Bb | `canciones/alabanza/solo-por-tu-sangre.cho` |
| Sólo tu eres mi Dios | Alabanza | G | `canciones/alabanza/solo-tu-eres-mi-dios.cho` |
| Sólo Tú Señor Jesús | Alabanza | E | `canciones/alabanza/solo-tu-senor-jesus.cho` |
| Somos El Pueblo de Dios | Alabanza | G | `canciones/alabanza/somos-el-pueblo-de-dios.cho` |
| Somos Libres | Alabanza | Bb | `canciones/alabanza/somos-libres.cho` |
| Soplando Vida | Alabanza | F# | `canciones/alabanza/soplando-vida.cho` |
| Soy Feliz | Alabanza | C | `canciones/alabanza/soy-feliz.cho` |
| Soy libre de aflicción | Alabanza | D | `canciones/alabanza/soy-libre-de-afliccion.cho` |
| Soy Nueva Criatura | Alabanza | B | `canciones/alabanza/soy-nueva-criatura.cho` |
| Soy Una Saeta | Alabanza | E | `canciones/alabanza/soy-una-saeta.cho` |
| Sublime Poesia | Alabanza | Ab | `canciones/alabanza/sublime-poesia.cho` |
| Sumergeme En Tu Gloria (feat. Marcos Yaroide) | Alabanza | D | `canciones/alabanza/sumergeme-en-tu-gloria-feat-marcos-yaroide.cho` |
| Tal Como Soy | Alabanza | G | `canciones/alabanza/tal-como-soy.cho` |
| Te Alabare Mi Buen Jesus | Alabanza | C | `canciones/alabanza/te-alabare-mi-buen-jesus.cho` |
| Te Alabo | Alabanza | E | `canciones/alabanza/te-alabo.cho` |
| Te Amo | Alabanza | F | `canciones/alabanza/te-amo.cho` |
| Te Anhelo | Alabanza | A | `canciones/alabanza/te-anhelo.cho` |
| Te Dare Lo Mejor | Alabanza | Eb | `canciones/alabanza/te-dare-lo-mejor.cho` |
| Te dejo ganar | Alabanza | Ab | `canciones/alabanza/te-dejo-ganar.cho` |
| Te doy gloria | Alabanza | C | `canciones/alabanza/te-doy-gloria-marco-barrientos.cho` |
| Te Doy Gloria | Alabanza | C | `canciones/alabanza/te-doy-gloria.cho` |
| Te Exaltamos | Alabanza | E | `canciones/alabanza/te-exaltamos.cho` |
| Te Exalto | Alabanza | G | `canciones/alabanza/te-exalto.cho` |
| Te invito a cantar | Alabanza | D | `canciones/alabanza/te-invito-a-cantar.cho` |
| Te Mire A Los Ojos | Alabanza | D | `canciones/alabanza/te-mire-a-los-ojos.cho` |
| Te Necesito Más Que Ayer | Alabanza | A | `canciones/alabanza/te-necesito-mas-que-ayer.cho` |
| Te proclamamos rey | Alabanza | E | `canciones/alabanza/te-proclamamos-rey.cho` |
| Te quiero adorar | Alabanza | C# | `canciones/alabanza/te-quiero-adorar.cho` |
| Te Vengo a Bendecir | Alabanza | E | `canciones/alabanza/te-vengo-a-bendecir.cho` |
| Te vengo a decir | Alabanza | D | `canciones/alabanza/te-vengo-a-decir.cho` |
| Te Veo | Alabanza | G | `canciones/alabanza/te-veo.cho` |
| Temprano Yo Te Buscaré | Alabanza | G | `canciones/alabanza/temprano-yo-te-buscare.cho` |
| Tengo Hambre de Tí | Alabanza | A | `canciones/alabanza/tengo-hambre-de-ti.cho` |
| Tengo la palabra | Alabanza | D | `canciones/alabanza/tengo-la-palabra.cho` |
| Tengo la victoria | Alabanza | A | `canciones/alabanza/tengo-la-victoria.cho` |
| Tengo Sed | Alabanza | C | `canciones/alabanza/tengo-sed.cho` |
| Tiempo | Alabanza | A | `canciones/alabanza/tiempo.cho` |
| Tienen Tu Color | Alabanza | C | `canciones/alabanza/tienen-tu-color.cho` |
| Toda Gloria Y Majestad | Alabanza | F# | `canciones/alabanza/toda-gloria-y-majestad.cho` |
| Toda la noche sin parar | Alabanza | C | `canciones/alabanza/toda-la-noche-sin-parar.cho` |
| Todo Es Tuyo | Alabanza | A | `canciones/alabanza/todo-es-tuyo.cho` |
| Todo Lo Has Cambiado | Alabanza | C | `canciones/alabanza/todo-lo-has-cambiado.cho` |
| Todo Lo Que Respira | Alabanza | G | `canciones/alabanza/todo-lo-que-respira.cho` |
| Todo Poderoso | Alabanza | G | `canciones/alabanza/todo-poderoso-miel-san-marcos.cho` |
| Todo Poderoso | Alabanza | B | `canciones/alabanza/todo-poderoso.cho` |
| Todo va a estar bien | Alabanza | A | `canciones/alabanza/todo-va-a-estar-bien.cho` |
| Toma Toda Mi Vida | Alabanza | C | `canciones/alabanza/toma-toda-mi-vida.cho` |
| Trae El Cielo Aquí | Alabanza | D | `canciones/alabanza/trae-el-cielo-aqui.cho` |
| Tu amor por mi | Alabanza | D | `canciones/alabanza/tu-amor-por-mi.cho` |
| Tu Bandera | Alabanza | F# | `canciones/alabanza/tu-bandera.cho` |
| Tu, Cordero De Dios | Alabanza | D | `canciones/alabanza/tu-cordero-de-dios.cho` |
| Tu eres Dios | Alabanza | G | `canciones/alabanza/tu-eres-dios.cho` |
| Tu eres el gozo | Alabanza | D | `canciones/alabanza/tu-eres-el-gozo.cho` |
| Tu Eres Fiel | Alabanza | F# | `canciones/alabanza/tu-eres-fiel.cho` |
| Tu Eres Rey | Alabanza | G | `canciones/alabanza/tu-eres-rey-danilo-montero.cho` |
| Tu eres rey | Alabanza | C# | `canciones/alabanza/tu-eres-rey.cho` |
| Tú Estas Aqui | Alabanza | E | `canciones/alabanza/tu-estas-aqui.cho` |
| Tu Habitación | Alabanza | A | `canciones/alabanza/tu-habitacion.cho` |
| Tu Habitas | Alabanza | E | `canciones/alabanza/tu-habitas.cho` |
| Tú Harás | Alabanza | F | `canciones/alabanza/tu-haras.cho` |
| Tu has sido fiel | Alabanza | C | `canciones/alabanza/tu-has-sido-fiel.cho` |
| Tu Hijo Soy | Alabanza | Bb | `canciones/alabanza/tu-hijo-soy.cho` |
| Tu luz brilla | Alabanza | G# | `canciones/alabanza/tu-luz-brilla.cho` |
| Tú Me Haces Tan Feliz | Alabanza | D | `canciones/alabanza/tu-me-haces-tan-feliz.cho` |
| Tu Mirada | Alabanza | G | `canciones/alabanza/tu-mirada.cho` |
| Tu Misericordia | Alabanza | F | `canciones/alabanza/tu-misericordia-marcos-witt.cho` |
| Tu Misericordia | Alabanza | D | `canciones/alabanza/tu-misericordia.cho` |
| Tu Nombre Es Cristo | Alabanza | D | `canciones/alabanza/tu-nombre-es-cristo.cho` |
| Tu Nombre | Alabanza | D | `canciones/alabanza/tu-nombre.cho` |
| Tu Nos Creaste | Alabanza | D | `canciones/alabanza/tu-nos-creaste.cho` |
| tu y yo | Alabanza | G | `canciones/alabanza/tu-y-yo.cho` |
| Tuya la gloria es | Alabanza | F | `canciones/alabanza/tuya-la-gloria-es.cho` |
| Un Adorador | Alabanza | B | `canciones/alabanza/un-adorador.cho` |
| Un Destello de Tu Gloria | Alabanza | B | `canciones/alabanza/un-destello-de-tu-gloria.cho` |
| Una Vez Más | Alabanza | D | `canciones/alabanza/una-vez-mas.cho` |
| Unidos por su sangre | Alabanza | B | `canciones/alabanza/unidos-por-su-sangre.cho` |
| Unidos | Alabanza | D | `canciones/alabanza/unidos.cho` |
| Usa Mi Vida | Alabanza | A | `canciones/alabanza/usa-mi-vida-marcos-witt.cho` |
| Usa mi vida | Alabanza | F# | `canciones/alabanza/usa-mi-vida.cho` |
| Vamos a Cantar | Alabanza | E | `canciones/alabanza/vamos-a-cantar.cho` |
| Vasos de barro | Alabanza | F# | `canciones/alabanza/vasos-de-barro.cho` |
| Ven a este lugar | Alabanza | D | `canciones/alabanza/ven-a-este-lugar.cho` |
| Ven, Es Hora de Adorarle | Alabanza | E | `canciones/alabanza/ven-es-hora-de-adorarle.cho` |
| Ven Te Necesito | Alabanza | D | `canciones/alabanza/ven-te-necesito.cho` |
| Ven y deleitate | Alabanza | D | `canciones/alabanza/ven-y-deleitate.cho` |
| Venció | Alabanza | B | `canciones/alabanza/vencio.cho` |
| Vengan, cantemos al Señor | Alabanza | F# | `canciones/alabanza/vengan-cantemos-al-senor.cho` |
| Vengo a Vender | Alabanza | F# | `canciones/alabanza/vengo-a-vender.cho` |
| Venid fieles todos | Alabanza | C | `canciones/alabanza/venid-fieles-todos.cho` |
| Viene Ya | Alabanza | Bb | `canciones/alabanza/viene-ya.cho` |
| Viento Recio | Alabanza | B | `canciones/alabanza/viento-recio.cho` |
| Vino Celestial | Alabanza | A | `canciones/alabanza/vino-celestial.cho` |
| Vivifica | Alabanza | A | `canciones/alabanza/vivifica.cho` |
| Viviré | Alabanza | B | `canciones/alabanza/vivire.cho` |
| Vivo Está | Alabanza | D | `canciones/alabanza/vivo-esta.cho` |
| Vivo para adorarte | Alabanza | D | `canciones/alabanza/vivo-para-adorarte.cho` |
| Vuelve A Llamar | Alabanza | G | `canciones/alabanza/vuelve-a-llamar.cho` |
| Vuelve a Llorar | Alabanza | G | `canciones/alabanza/vuelve-a-llorar.cho` |
| Vuelvo a tí | Alabanza | Ab | `canciones/alabanza/vuelvo-a-ti.cho` |
| Yeshua Hamashiaj | Alabanza | Eb | `canciones/alabanza/yeshua-hamashiaj.cho` |
| Yeshua | Alabanza | A | `canciones/alabanza/yeshua.cho` |
| Yo Confío | Alabanza | E | `canciones/alabanza/yo-confio.cho` |
| Yo Creo | Alabanza | C | `canciones/alabanza/yo-creo-miel-san-marcos.cho` |
| Yo Creo | Alabanza | D | `canciones/alabanza/yo-creo.cho` |
| Yo Iré | Alabanza | F# | `canciones/alabanza/yo-ire.cho` |
| Yo me rindo a el | Alabanza | D | `canciones/alabanza/yo-me-rindo-a-el.cho` |
| Yo quiero mas | Alabanza | C | `canciones/alabanza/yo-quiero-mas.cho` |
| Yo sé quien soy yo | Alabanza | A | `canciones/alabanza/yo-se-quien-soy-yo.cho` |
| Yo Soy La Ofrenda | Alabanza | G | `canciones/alabanza/yo-soy-la-ofrenda.cho` |
| Yo Soy | Alabanza | E | `canciones/alabanza/yo-soy.cho` |
| Yo te Busco | Alabanza | D | `canciones/alabanza/yo-te-busco.cho` |
| Yo Venceré | Alabanza | C | `canciones/alabanza/yo-vencere.cho` |
| You Reign | Alabanza | G | `canciones/alabanza/you-reign.cho` |
| A el alto y sublime | Himnos | G | `canciones/himnos/a-el-alto-y-sublime.cho` |
| Cuan grande es El | Himnos | B | `canciones/himnos/cuan-grande-es-el-en-espiritu-en-verdad.cho` |
| Cuan grande es El | Himnos | B | `canciones/himnos/cuan-grande-es-el-marcos-witt.cho` |
| Gracia Sublime Es | Himnos | B | `canciones/himnos/gracia-sublime-es.cho` |
| Gracias | Himnos | C | `canciones/himnos/gracias.cho` |
| Mas El Dios Toda Gracia | Himnos | A | `canciones/himnos/mas-el-dios-toda-gracia.cho` |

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
