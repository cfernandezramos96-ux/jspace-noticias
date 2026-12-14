# AnoFanclub Latam · cómo armar una noticia de ano

Fanclub NO oficial de la cantante japonesa ano (あの / あのちゃん) para Latinoamérica: @anofanclub.latam. Pedido con
`"marca": "ano"` en `noticias/entrada/<id>.json` (viene del grupo del fanclub o de su radar). Kazuo, 11 dic 2026.

**Publicación con aprobación (Kazuo, 11 dic 2026):** tú NUNCA publicas ni programas por tu cuenta (ni
`programado.json`, ni `publicar.mjs` a mano, ni Metricool). El bot manda el preview al grupo del fanclub; cuando alguien
toca «✅ Aprobar y publicar», el bot deja `programado.json` con la hora de ese momento y la rutina de publicar lo saca con
`publicar.mjs --cola`, que ya publica las carpetas de `noticias/ano/` en @anofanclub.latam y en la página «Ano-chan
Fanclub Latam» (no en JSpace). Carrusel + reel: sale el carrusel y luego el reel (Instagram y Facebook). En el
fanclub el reel sale NORMAL al feed, nunca como reel de prueba (trial) como en JSpace (Kazuo, 11 dic 2026). Pon
`"marca": "ano"` en noticia.json. Nunca se usa la plantilla ni el logo de JSpace.

**NUNCA modifiques `plantilla/ano/plantilla.html` ni `scripts/ano-render.mjs`** (Kazuo, 13 dic 2026: una rutina cambió
la plantilla por su cuenta y las piezas salieron con una composición que él no aprobó). El diseño lo cambia Kazuo en
una sesión aparte. Si una corrección del grupo pide algo que la plantilla no hace, arma la pieza con lo que hay y
explícalo en la `nota` del preview.

**Qué cubrimos:** el fanclub es un «ping» de TODO su contenido (Kazuo, 13 dic 2026): cada video nuevo de sus dos
canales de YouTube (ano official channel y あのちゅーる, sus vlogs), con lo que pasa en el video contado a partir de la
descripción que llega en el pedido (y el título); si la descripción no alcanza, busca notas del video en japonés. Nunca
le pidas al grupo que pegue el resumen de YouTube. Además, todo lo de ano, no solo noticias: apariciones en TV y radio, dramas, películas, revistas y portadas,
entrevistas, publicidad, colaboraciones, eventos y lives. Para una aparición en TV sin fecha que destacar: `noticia`
sin `fecha`, con la captura o foto oficial del programa a todo el ancho (`"forma": "ancha"`, la plantilla lo centra).

**Horarios:** no pongas hora en el preview. Al aprobar, el bot lo manda al próximo horario libre del fanclub (11:00,
14:00, 17:00 o 20:00 de Bogotá; uno por horario), o al momento con «🚀 Publicar ya».

## Pasos
1. Lee el pedido. Si trae `tuits` (el bot ya leyó X), el tuit oficial de ano o de su equipo es fuente primaria; sus
   fotos y video ya están en `archivos`. Si es un link de prensa o del radar, confírmalo en una fuente seria (Toy's
   Factory, Natalie, Oricon, Billboard Japan, Real Sound). Nunca inventes datos; rumores no.
2. Carpeta `noticias/ano/AAAA-MM-DD-slug/` (fecha de Bogotá). Copia ahí las imágenes y el video.
3. Imágenes: portada del single, foto de prensa o visual oficial en alta. Nunca fotos de fans. Mira las candidatas con
   Read y elige.
   **Si la noticia no trae foto ni imagen propia** (Kazuo, 11 dic 2026), usa PRIMERO el banco
   `noticias/ano/fotos/` (fotos oficiales 2024-2026: prensa, visuales, MV y en vivo; nada de cuando era muy joven):
   - `fotos.json` trae por foto `archivo`, `fuente`, `año`, `orientacion`, `descripcion`, `encuadre` (cópialo tal cual
     a `"encuadre"` en noticia.json) y `portada_sangre` (`true` = sirve para la portada `"estilo": "foto"`).
   - **No repitas:** antes de elegir, junta las imágenes de las últimas 10 carpetas de `noticias/ano/` (por fecha del
     nombre; `ls -d noticias/ano/20* | sort | tail -10`) y descarta las del banco que ya salgan ahí (mismo nombre de
     archivo). Entre las que quedan, la más reciente que le vaya al tema (en vivo para shows, foto de artista para
     lanzamientos).
   - Cópiala a la carpeta de la noticia con su mismo nombre (así la próxima vez se ve que ya se usó).
   - Si en el banco no queda ninguna que sirva, busca otra oficial (Toy's Factory, Natalie, Oricon, WWDJAPAN,
     Billboard Japan, Real Sound): cara bien visible, mínimo 1080 de ancho, lo más reciente posible. Si es buena,
     súmala al banco y a `fotos.json` en el mismo commit.
4. Escribe `noticia.json` (formato abajo) y `leyenda.txt`.
5. `node scripts/ano-render.mjs noticias/ano/<carpeta>`. Si termina con código 3, algo se sale: acorta ese texto y
   repite. Abre `hoja.png` con Read: nada cortado, caras completas, el portugués sin pisar nada.
6. Deja `noticias/entrada/<id>.preview.json`:
   `{ "marca": "ano", "carpeta": "noticias/ano/<carpeta>", "titular": "…", "nota": "opcional" }` (sin hora ni franja).
   Commit y push. El bot manda las slides en calidad completa, el reel, la leyenda y los botones de aprobar.
7. Corrección (`tipo: instruccion` con `marca: ano`): cambia lo pedido en la misma carpeta, vuelve a renderizar y deja
   otro `<id-del-preview>.preview.json` con `"marca": "ano"`.

## Formato: ¿post o carrusel?
- **Post (1 slide `noticia`)**: un solo hecho (single, colaboración, fecha, anuncio).
- **Carrusel (`portada` + `dato`… + `cierre`)**: varios hechos (agenda del mes, gira con fechas, resumen) o una noticia
  con mucho que contar. 4 a 7 slides.
- **Reel**: siempre que la noticia traiga video (MV, tráiler, clip de un show, video del tuit). Clip de 20-30 s desde
  la parte más fuerte; el script normaliza el audio. Sin video, no hay reel.

## Idiomas
Todo va en **español y portugués de Brasil** en la misma pieza: `[es, pt]`. Un solo texto (sin lista) sirve para los
dos: úsalo solo para nombres propios (títulos de canciones, bandas). Portugués natural de Brasil, no traducción
palabra por palabra: «lança em», «clipe», «show», «fã-clube», «a ano» (con artículo). Español neutro latino. Tono de
fan informado: cercano, sin exageraciones ni emojis en las slides.

## Reglas de gráfica (Kazuo, 11 dic 2026: nada mal graficado)
- La plantilla ya pone el logo chico con sombra suave y la bandera de Brasil UNA vez por slide (en el titular en
  portugués si lo hay): no la agregues a mano. «Desliza / arraste» va centrado.
- Ningún texto puede pisar una foto: si pasa, el render sale con código 3 y avisa cuál.
- **Textos pequeños en ES | PT lado a lado**, nunca uno debajo del otro: etiquetas, párrafos, listas del cierre y notas
  del reel. La plantilla ya los pone en dos columnas; tú solo cuida el largo.
- **Largo máximo:** párrafo `texto` ≤ 140 caracteres por idioma (dos columnas de ~5 líneas); `mini` y cada ítem de
  `lista` ≤ 30; etiquetas ≤ 18; `titulo` 1-3 palabras (≤ 16 caracteres; si no, la plantilla lo achica).
- Los titulares grandes (Anton) sí van uno debajo del otro: español arriba, portugués (con bandera) abajo.
- Las cintas y grapas nunca tapan texto (la plantilla pone el texto por encima).
- `ano-render.mjs` termina con código 3 si algo se sale de la zona segura (pie, derecha, interfaz del reel) o si un
  párrafo es demasiado largo para las dos columnas: acorta y repite. Nunca mandes un preview con código 3.
- Mira `hoja.png` con Read antes de mandar: nada pisado, nada cortado, caras completas.

- **Sin imagen al lado, todo centrado** (en horizontal y en vertical): lo hace la plantilla sola.
- **Colaboraciones, participaciones en discos (tributos, compilados), lanzamientos y anuncios con arte oficial →
  carrusel**, no post (Kazuo, 11 dic 2026): `portada` (foto de ano + titular) → `imagen` (la portada del álbum o el
  anuncio oficial, ENTERO, sin recortar) → `dato`(s) con los detalles (quién arregla, fecha, tracklist) → `cierre`.
- En titulares grandes no uses « »: la plantilla los cambia por “ ”.

## Agenda del fanclub (Kazuo, 13 dic 2026)
El bot deja solo, 3 días antes, pedidos «Agenda del fanclub (AAAA-MM-DD): …» desde `noticias/ano/agenda.json`. Ármalos
como cualquier pedido y pon en el preview `"dia"` (el mismo del pedido): al aprobarlo sale ESE día. Son posts de UNA
imagen salvo que se diga otra cosa. Comunidad y aniversarios siempre en los dos idiomas, cálidos, de fan a fan.
- **Aniversarios** («hace X años»; cumpleaños de canciones, hitos, su época en ゆるめるモ! o en I'S): confirma la fecha en
  la fuente antes de armar (si no cuadra, no lo armes: pon `"estado": "no va"` y una `nota` en agenda.json y dilo en el
  preview). Slide `dato`: `fecha` = los años («3»), `etiqueta` ["ANIVERSARIO", "ANIVERSÁRIO"], `titulo` = la canción o
  el hito, `subtitulo` (single, tie-up), `texto` [es, pt] de una línea («Hace 3 años salió…»), `imagen` = la portada
  oficial del single (sin tinte) o una foto de prensa de esa época (con tinte). Cumpleaños de ano: `portada`
  `"estilo": "foto"` con su mejor foto. Leyenda: invita a contar su recuerdo con esa canción.
- **Portadas de singles y álbumes** (Kazuo, 13 dic 2026: no la encontré y él la sacó buscando el nombre en Google):
  primero la búsqueda de iTunes, que da la portada oficial en alta y confirma la fecha:
  `https://itunes.apple.com/search?term=<nombre en japonés>&country=jp&entity=album` → `artworkUrl100` cambiando
  `100x100bb` por `1200x1200bb`. Si hay varias ediciones, usa la que sale con ano (mírala con Read): en collabs suele
  haber una edición sin ella. Si no aparece, busca en Tower Records, Natalie, Oricon o la disquera. No uses fotos de
  relleno.
- **Aniversarios de MVs** (un MV, una collab con video o un single con MV oficial; Kazuo, 13 dic 2026): antes de armar,
  PÍDELE EL VIDEO a Kazuo: escribe en `noticias/entrada/<id>.resultado.txt` (el bot lo manda al grupo del fanclub)
  qué video es, el link oficial de YouTube y qué tramo sirve («🎬 Para el aniversario de X (sale el DD.MM) necesito el
  MV: <link>. Bájalo y mándalo por aquí»). NO mandes preview hasta que llegue: con el video, la pieza lleva `"reel"`
  (el MV en la plantilla de reel) además de la imagen, y entonces sí va el preview.
- **Fanarts** (cada 15 días): slide `cierre` con `titulo` tipo «MÁNDANOS TU / FANART» / «MANDE SUA / FANART» (varía la
  frase cada vez; mira las anteriores en `noticias/ano/`) y `lista` de 3 pasos: publícalo etiquetando a
  @anofanclub.latam, usa #AnoFanartLatam, los elegidos salen en el fanclub. Cuando el grupo mande un fanart (imagen o
  link + @ del autor), slide `imagen` con «Fanart de @autor» en el `texto`: NUNCA sin el @ del autor ni de alguien
  que no aceptó.
- **Encuestas** (cada 15 días, en la semana sin fanart). Si es de CANCIONES (Kazuo, 13 dic 2026) es un carrusel:
  1. slide `canciones`: `titulo` [es, pt] («¿CUÁL ES TU FAVORITA?») y `canciones` (3 o 4) con `imagen` = portada
     oficial del single y `nombre` en romaji o en inglés, NUNCA en japonés («Chu, Tayōsei», «Iinazukkyun»);
  2. una slide `imagen` por canción: la portada, `etiqueta` ["OPCIÓN A", "OPÇÃO A"], `titulo` (nombre), `texto` de una
     línea con el dato y la invitación a oír («Opening de Ranma ½ · activa el sonido 🔊» / «Abertura de Ranma ½ · ative
     o som 🔊»; nunca «escúchala con sonido», Kazuo, 13 dic 2026) y el fragmento: `"audio"`, `"desde"`, `"segundos"` (15) → sale como video en el carrusel;
  3. `cierre` «ELIGE TU / FAVORITA» / «ESCOLHA SUA / FAVORITA» con «Vota en la encuesta del post» primero.
  Y en noticia.json `"encuesta": ["Iinazukkyun", "Chu, Tayōsei", …]`: la encuesta NATIVA de Instagram (2 a 4 opciones,
  máx. 25 caracteres, en el mismo orden A-D). La leyenda es la pregunta: empieza con «¿Cuál es tu favorita? / Qual é a
  sua favorita?» y no pidas votar en comentarios. Facebook no la tiene: publicar.mjs le añade solo «Comenta tu favorita: A, B, C o D».
  Los fragmentos los pasa Kazuo: en la `nota` del preview pídele el audio de cada canción (o el link de YouTube oficial
  y el minuto); mientras, manda el preview sin audio. Cuando lleguen (archivos en `archivos`), ponlos en su slide y
  vuelve a mandar el preview. Otras encuestas (look, MV, aparición en TV): slide
  `cierre` con la pregunta en `titulo` y 3 o 4 opciones en `lista` («A · …», «B · …»), y las mismas en `"encuesta"`. Temas: canción favorita de una era, look, mejor MV,
  mejor aparición en TV, qué canción quieren en vivo… Anota la pregunta en `noticias/ano/agenda-hecho.json` →
  `"preguntas"` (lista) para no repetirla.
- **Cuenta regresiva:** cuando armes una noticia de un lanzamiento o evento con fecha, añade a `agenda.json` → `fechas`
  dos entradas `"tipo": "cuenta"`, `"estado": "aprobada"`: 7 días antes («FALTA 1 SEMANA») y el mismo día («¡HOY!»),
  con `titulo`, `detalle` y `fuente`. Slide `dato`: `fecha` = días que faltan (o «HOY»), portada oficial sin tinte.

## noticia.json
```json
{
  "titular": "ano canta en «BYE LIE», el nuevo single de Paledusk",
  "link": "https://…",
  "slides": [
    { "tipo": "noticia", "imagen": "byelie.jpg", "encuadre": "50% 50%", "forma": "cuadrada|vertical", "tinte": false,
      "etiqueta": ["COLABORACIÓN", "COLABORAÇÃO"], "fecha": "16.12", "cuando": ["sale", "lança"],
      "titulo": "BYE LIE", "subtitulo": "PALEDUSK × ANO",
      "texto": ["Nuevo single de Paledusk con ano de invitada · sale el 16.12", "Novo single do Paledusk com a ano de convidada · lança em 16.12"] }
  ],
  "reel": { "video": "clip.mp4", "desde": 5, "segundos": 30, "numero": 1, "etiqueta": ["NUEVO MV", "NOVO CLIPE"],
    "titulo": "LOVE NI DIVE", "texto": ["NUEVO MV CON SU SHOW EN COREA", "NOVO CLIPE COM SEU SHOW NA COREIA"],
    "nota": ["Dirigido por Cyran", "Direção de Cyran"] }
}
```
Tipos de slide:
- `noticia`: foto + etiqueta + `fecha` grande (opcional) + `cuando`; `titulo` (muy corto, 1-3 palabras: nombre de la
  canción o del evento), `subtitulo` opcional, `texto` de una o dos líneas.
- `portada`: `imagen`, `etiqueta`, `grande` (cifra o palabra corta, opcional), `mini` [es, pt], `titulo` [es, pt].
  - **Portada con foto a sangre** (`"estilo": "foto"`, Kazuo, 11 dic 2026): la foto llena la slide (como JSpace) y abajo,
    centrados, van `grande` + `etiqueta` + `titulo`. Úsala SOLO si hay una foto oficial vertical y nítida de ano (o de su
    concierto) con la cara completa arriba, y la noticia cabe en fecha + etiqueta + titular corto: SIN `mini` (con más
    texto se ve saturada; la plantilla no lo dibuja). Si hay que explicar más, portada normal. Un titular igual en los
    dos idiomas (un nombre propio) va una sola vez. También sirve como post de una imagen.
  - Portada normal con foto: la etiqueta va junto a la fecha grande y las dos columnas miden lo mismo; no metas fotos
    apaisadas que la descompensen (usa `encuadre`). La fecha grande va sola, sin frase que la explique.
- `dato`: `fecha` (o cifra) grande, `imagen`, `etiqueta`, `titulo`, `subtitulo` opcional, `texto` [es, pt] de 1-3
  líneas. `**palabra**` resalta (rojo en español, blanco en portugués).
- `imagen`: la imagen oficial entera (álbum, afiche, anuncio) centrada y sin recortar; `etiqueta`, `titulo` opcional y
  `texto` [es, pt] corto (≤ 100 caracteres).
- `cierre`: `titulo` [es, pt] con « / » para partir renglones («¿CUÁL ESPERAS / MÁS?»), `lista` de 3 pares [es, pt].
  Por defecto: «ÚNETE AL / FANCLUB», guarda, comenta, síguenos.
- Fotos: `"tinte": true` para fotos en vivo o de prensa de ano (blanco y negro con celeste, el estilo del fanclub);
  portadas de singles y visuales a color (sin tinte). `"forma": "vertical"` para imágenes verticales.
- Reel: video horizontal → tarjeta sobre el mismo video desenfocado; vertical → a sangre. `numero` = siguiente número
  de reel (cuenta las carpetas con reel en `noticias/ano/`).

## leyenda.txt
```
🇪🇸 <2-3 frases: el hecho, la fecha y una pregunta para comentar>
🇧🇷 <lo mismo en portugués de Brasil>

#ano #あの #anofanclub <1-2 más: canción o artista invitado>
```

**Sufijo «-chan» (Kazuo, 14 dic 2026):** cuando en español suena «chistoso» (Aura de ano-Chan, ano-Chan no Denden Denpa, juegos de palabras o tono cariñoso), se deja el «-Chan». En titulares serios o informativos, solo «ano».
