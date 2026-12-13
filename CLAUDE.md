# JSpace · noticias diarias

Posts y carruseles de noticias para @jspaceco_ (anime, manga, J-music, cultura japonesa), dos automáticos al día (J-music
12:30, anime 18:30) más extras a las 15:00 y 21:00 (pedidos del equipo y resúmenes de los domingos), publicados en Instagram y Facebook con la API oficial. **Nada sale sin aprobación del grupo de Telegram**: a las 8:00 se arman los posts del día y se mandan al grupo como preview; las rutinas de publicar solo publican lo aprobado. Excepciones: el de mediodía (J-music, 12:30) sale aunque nadie lo apruebe si no lleva video (Kazuo, 17 nov 2026; el bot lo aprueba solo a su hora), y las efemérides del calendario aprobado (`noticias/efemerides.json`, Kazuo, 25 nov 2026), que se programan solas. El flujo completo está en la
skill **/jspace** (`.claude/skills/jspace/SKILL.md`).

- `plantilla/noticia.html`: la slide (1080×1350) dibujada desde `noticia.json`. Portada = imagen oficial a sangre con
  el texto encima (como Koryugi); resto con el estilo de los carruseles de ElKazuoTV: negro #0A0A0A con rejilla de
  rayos, rojo #FF3636, Poppins Black/Medium, línea roja como separador. Solo el logo NUEVO de JSpace (recuadro rojo
  inclinado). Tipos: portada, poster, historia, semanal, mosaico, texto, dato, cierre. Sin fuente.
- `scripts/render.mjs <carpeta>`: noticia.json → slide-NN.jpg + hoja.png.
- `scripts/publicar.mjs`: publica en Instagram y Facebook (Facebook sin la slide de cierre), o deja en cola.
- `scripts/telegram.mjs`: el bot de Telegram del equipo (lo corre GitHub Actions); lo que piden por ahí pasa por
  aprobación en el grupo antes de publicarse.
- `noticias/AAAA-MM-DD-slug/`: una carpeta por noticia (imágenes, noticia.json, JPG, leyenda.txt).
- `noticias/ideas-AAAA-MM-DD.md`: la lista de la mañana (rutina de las 8:00).
- `noticias/publicadas.md`: registro de lo publicado (para no repetir).

**Hora:** manda la de Bogotá (UTC−5, sin horario de verano). En la nube el reloj está en UTC: antes de decir «hoy»,
«mañana», un día de la semana o elegir franja, saca la fecha con `TZ=America/Bogota date`. De 19:00 a 24:00 de Bogotá,
en UTC ya es el día siguiente (ej.: lunes 11:40 p. m. en Bogotá = martes 04:40 UTC). Al equipo, las horas siempre en
hora de Bogotá.

**Si una fuente no abre** (bloqueo de la nube, página que carga con JavaScript como Crunchyroll News, muro de pago):
NUNCA le pidas al equipo que te pegue el texto ni que te busque nada: investigar es tu trabajo. Saca el tema del título
o del slug del link y haz al menos 6 búsquedas antes de rendirte: en inglés, en japonés (nombre de la obra en japonés +
la palabra clave: ダンス, PV, 主題歌, アニメ化…) y en español; abre los mejores resultados (Anime Corner, Final Weapon,
Oricon, Natalie, animate Times, Dengeki, PR TIMES, la web o la cuenta oficial de la obra). Con que el hecho central esté
confirmado en una fuente seria, arma el post con lo verificado y deja fuera los detalles que no pudiste confirmar.
Solo si nada confirma el hecho central, no lo armes y di qué buscaste.
Un post de la cuenta oficial (X, YouTube, Instagram, TikTok) de la obra, el estudio, la editorial, el artista o el
seiyuu ES fuente primaria, aunque ningún medio lo haya cubierto. X e Instagram no abren desde la nube: si encuentras el
enlace de ese post oficial (por el buscador o por otra nota), mándaselo al equipo tal cual, con lo que ya sabes, para
que lo abra, baje el video y te lo devuelva por el chat; con eso confirmas y armas el post.

**Si un video no se puede bajar** (YouTube bloquea la nube): NUNCA le pidas al equipo el enlace. Búscalo tú (WebSearch
con `site:youtube.com` + el nombre en japonés o en inglés, o el canal oficial del estudio, la editorial o el artista;
para Precure, el canal oficial de Toei) y mándale al equipo el enlace exacto del video oficial para que lo baje y lo
devuelva por el chat; mientras, deja listo todo lo demás del post (y su preview, si el video es opcional).

**Videos en calidad completa:** el bot de Telegram solo baja archivos de hasta 20 MB, así que el equipo sube los videos
pesados a Cloudinary (Media Library, carpeta `jspace`) y pega en el chat el enlace (`res.cloudinary.com/...`). Un
enlace así no es una noticia: es material para el post del que hablan. Bájalo con curl a la carpeta de la noticia y
úsalo igual que un video mandado por el chat. Lo mismo con enlaces directos a un MP4 (Google Drive compartido, etc.).

**Imágenes: búscalas tú, el equipo no debe tener que mandarte fotos.** La miniatura de YouTube o la primera imagen que
salga es el último recurso, nunca la primera opción. Cuando la noticia es de una persona (artista, seiyuu, banda),
busca fotos buenas de ella: perfil de su agencia o su web oficial, fotos de prensa en las notas de Natalie, Oricon,
animate Times, Mantan Web, Billboard Japan o Real Sound (abre la nota y saca las URLs de las imágenes en alta; las
galerías de Natalie traen varias), y el visual o la portada del single o del anime. Baja 3-5 candidatas, míralas todas
con Read y elige la mejor: nítida, en alta (mínimo 1080 de ancho), la persona de frente o bien encuadrada, que se vea
bien (ojos abiertos, buena luz, nada cortado por el texto de la portada). Si te piden «otra foto donde se vea mejor»,
repite la búsqueda con fuentes nuevas, no recortes la misma. Solo fotos oficiales o de prensa, nunca de fans.

Reglas: nunca inventar datos; rumores no se publican; si algo no cuadra, no se publica y se avisa. Los carruseles
animados de collab ElKazuoTV × JSpace siguen yendo por carrusel-animado, con su propio flujo (estático antes, guion
literal).

**🎵 Subidos a mano:** si existe `noticias/entrada/<id>.manual.json`, el equipo eligió subir ese post a mano desde la
app de Instagram para ponerle una canción (la API no lo permite). No lo publiques ni lo metas en cola; cuéntalo como
publicado al revisar `publicadas.md` para no repetir la noticia.

**Descargas:** nunca pongas correos ni datos personales del equipo en las peticiones (User-Agent, formularios, URLs):
eso queda esperando un permiso que nadie aprueba y la rutina se traba. Si un sitio te limita (Wikimedia, 429), no
insistas: busca la foto en otra fuente.

**Lo aprendido:** lee `aprendido.md` antes de armar o corregir cualquier post: son las correcciones que el equipo ya
hizo y no debe repetir. Cuando el equipo corrija algo que vale para los siguientes posts, añádelo ahí (en el mismo
commit de la corrección).

**Antes de mandar un preview, revísalo tú** (Kazuo, 4 nov 2026: cada corrección cuesta tiempo y créditos, la meta es
que el equipo apruebe a la primera). Abre `hoja.png` con Read y comprueba, slide por slide:
- **Portada sin barra de color abajo:** la foto llena las 1350 px de alto. La plantilla ya ignora `alto_imagen` en la
  portada; si la foto es apaisada (un grupo en fila), busca otra más vertical o encuádrala para que se vean las caras.
- **Lo rojo nunca partido entre renglones con texto blanco delante:** «50 mil CDs en / **solo cinco días**», no
  «50 mil CDs en **solo** / **cinco días**». La plantilla ya baja la frase roja al renglón siguiente; si aun así se ve
  mal, reescribe el título para que la parte roja quede entera.
- Nada cortado por el texto (caras, manos, logos), ningún texto desbordado, fotos nítidas.
- Todo lo de `aprendido.md`.
Si algo falla, corrígelo y vuelve a renderizar ANTES de mandar el preview.

**Historias (prueba del 4 al 18 nov 2026):** cada post publicado sale también en historias de Instagram (la portada en
vertical, `historia.jpg`; la API no pone stickers). El informe del lunes 16 de noviembre dice si sirvieron (alcance o
visitas al perfil si hay métricas; si no, likes de los posts con historia frente a los de antes) y pregunta al grupo
si seguimos. El 18 se apagan solas.

**Reels de prueba en Instagram (Kazuo; probados del 4 nov al 4 dic 2026, llegaron a ~10× más gente que los carruseles, y desde el 11 dic 2026 siguen sin fecha de fin):** solo los ven quienes NO siguen la
cuenta; los seguidores ven el carrusel. Se suben con graduación automática (Kazuo, 11 dic 2026): si le va bien entre los no seguidores, Instagram lo pasa solo a los seguidores (lo decide en ~72 h). Nadie lo gradúa a mano.
- **Post con video:** automático. `publicar.mjs` sube el `reel.mp4` (el mismo de Facebook) como reel de prueba
  después del carrusel. No admite collab; `"reel_prueba": false` en noticia.json lo apaga.
- **Post sin video que lo valga** (artista o banda con una canción conocida, anime con un opening famoso): corre `node scripts/portada-animada.mjs noticias/<carpeta>` (sale `reel-cancion.mp4`, 8 s, sin
  música) y pon en noticia.json `"cancion": "<artista – canción>"` con la canción que mejor le queda. Cuando el post
  sale, el bot se lo manda a Kazuo POR PRIVADO (no al grupo) y él le pone la canción desde la app. Nunca pegues tú
  música con derechos al video. Máximo uno al día.
- **Sin aprobación aparte** (Kazuo, 4 nov 2026): el reel de prueba va con lo que se aprobó del carrusel. Nunca lo
  mandes a aprobar ni preguntes por él. Pero cada vez que corrijas el carrusel (titular, etiqueta, foto de portada,
  párrafo, créditos, video), vuelve a generar el reel con los mismos cambios ANTES del nuevo preview:
  `node scripts/reel.mjs noticias/<carpeta> <clip> <segundos> <desde>` (los del video del post) y, si existe
  `reel-cancion.mp4`, `node scripts/portada-animada.mjs noticias/<carpeta>`. Así el reel siempre coincide con el
  carrusel aprobado.
- Al terminar el mes, el informe del lunes 7 de diciembre compara el alcance con y sin reel de prueba y pregunta si
  seguimos.

**Collab con Bunkawave (Kazuo, 4 nov 2026):** todo post de un **concierto en Colombia** (anuncio, fecha, aniversario
de un concierto) va en collab con Bunkawave: `"colaboradores": ["bunkawave"]` en noticia.json (si también va con
ElKazuoTV, los dos: `["elkazuotv", "bunkawave"]`). Son amigos de JSpace y aceptan. Por ahora sin su logo en las
slides: Kazuo les está preguntando si se puede poner, como el de ElKazuoTV; cuando lo pase, se añade a la plantilla.
Nota: el reel de prueba de Instagram no admite collab, sale sin ellos.

**Etiquetar a la productora (Kazuo, 4 nov 2026):** en todo post de un **evento** (concierto, festival, firma, gira
con fecha), averiguar qué productora lo organiza, buscando en notas de prensa o en la boletería, y etiquetarla a ella y al artista:
`"etiquetas": ["breakfast_live", "otobokebeaver"]` en noticia.json (usuarios de Instagram sin @). El publicador
las pone en la primera imagen del post. Verificar el usuario exacto antes: business_discovery con el token (p. ej.
`breakfastlive` es otra cuenta; la de la productora colombiana es `breakfast_live`). Si no se confirma la productora,
se etiqueta solo al artista y se avisa en la vista previa. Nunca etiquetar después desde la app: al editar las
etiquetas de un post publicado, Instagram le quita la collab (pasó con Otoboke, 4 nov 2026) y no se puede volver a poner.

**Fijados del perfil (Kazuo, 4 nov 2026):** cada lunes, en el informe «📊 Cómo nos fue», añade una línea «📌 Para
fijar esta semana:» con los 3 posts que conviene fijar en el perfil (`node scripts/publicar.mjs --informe 30`: los de
más alcance del último mes, sin repetir tema), con sus links y cuáles se cambian
respecto a la semana anterior (anótalos en noticias/rendimiento.md). La API de Instagram no deja fijar posts: los
fija Kazuo desde la app («…» → «Fijar en tu perfil»).

**Efemérides: calendario aprobado, sin aprobación del grupo (Kazuo, 25 nov 2026).** Está en `noticias/efemerides.json`
(25 nov 2026 → 31 dic 2027: cumpleaños de mangakas, cantantes, seiyuus y personajes, y aniversarios redondos de
obras; lo genera `scripts/efemerides-base.py`). Kazuo aprobó la lista completa, así que NO se manda a aprobar: la
rutina de las 8:00 arma y programa sola cada una **una semana antes** (y pone al día las de los próximos 7 días que no
tengan carpeta). Salen TODAS las de `"estado": "aprobada"` (Kazuo eligió en la página cuáles van; puede haber varias el mismo día;
`"no va"` no se arma; sus decisiones están en `noticias/efemerides-decisiones.json`). Antes de
diseñar, confirma la fecha en una fuente seria (Wikipedia en japonés, web oficial, agencia, fanbook); si no cuadra,
márcala `"estado": "descartada"` con una `nota` y avísalo en el mensaje del día. Nunca más «por confirmar» sin hacer
nada: se confirma ese mismo día o se descarta (25 nov 2026: Paprika 20 años se quedó en «por confirmar» y no salió). **La efeméride es lo primero que sale en el día** (Kazuo, 25 nov 2026): la primera a las **9:00**. Si hay más de
una, se reparten y tienen prioridad sobre las noticias extra (pedidos del equipo): la 2.ª a las 15:00 y la 3.ª a las
21:00 (si ahí había un extra, el extra se corre a otra hora o al día siguiente y se avisa); desde la 4.ª, 10:30, 17:00
y 13:30. Los domingos, las 15:00 y las 21:00 siguen siendo de los resúmenes: 9:00, 10:30, 13:30, 17:00, 20:00. Nunca
a las 12:30 ni a las 18:30 (los automáticos), ni una hora que ya pasó o a menos de una hora. Al programarla, `"estado": "programada"` y su `carpeta` en el json.
**Formato de las efemérides (Kazuo, 25 nov 2026): NO son carruseles.** Es UNA sola imagen con la slide `efemeride`:
el protagonista (persona o personaje) en foto grande, sin círculo ni marco (`"imagen"`, `"encuadre"`), `"etiqueta"`
(CUMPLEAÑOS, ANIVERSARIO u HOMENAJE), `"titulo"` corto con la parte importante en rojo («Feliz cumpleaños, **Satoru
Gojo**») y `"subtitulo"` de una línea (obra, o edad y fecha).
- **La cara del protagonista NUNCA puede quedar cortada** (Kazuo, 25 nov 2026: en una de prueba de Bleach se salía la
  cara de Ichigo). Busca una imagen vertical o cuadrada; si solo hay horizontal, la plantilla la muestra entera, a
  todo el ancho, fundida con su fondo difuminado (no la recorta). Revisa la imagen con Read: cara completa, ojos y
  barbilla dentro, nada tapado por el texto ni por las burbujas.
- **Si es un autor** (mangaka, director, compositor, ilustrador; boceto de Kazuo, 25 nov 2026): sus obras principales
  en burbujas, sin nombre, en arco alrededor de su cabeza (arriba y a los lados, nunca encima de la cara):
  `"circulos": ["bleach.jpg", "burn-the-witch.jpg", …]` (3 a 6 portadas o visuales oficiales). Ajusta `"cabeza": [x, y]`
  (centro de su cabeza en la slide; por defecto [540, 400]) y, si hace falta, `"radio"` (por defecto 370) para que el
  arco rodee la cabeza. Debajo del subtítulo, `"texto"` con MÁXIMO 3 obras: «Autor de **Bleach**, **Burn the Witch**
  y **Klub**». Las burbujas son solo para las obras, nunca para el protagonista.
- **El protagonista SIEMPRE centrado** (Kazuo, 25 nov 2026: Megumin quedó cargada a un lado). Antes de dar por buena
  la imagen, ubica el centro de su cara en la foto original (con una cuadrícula si hace falta) y recorta para que quede
  en el centro horizontal de la slide. Si la foto no deja centrarla sin cortar la cara, busca otra.
- **La bajada dice qué es el protagonista** respecto a la obra o el grupo: «Compositor de Studio Ghibli · 76 años»,
  «Guitarrista de X JAPAN · 1964 – 1998», nunca solo «Studio Ghibli · cumple 76 años» (parece que cumple el estudio). En
  aniversarios, el crédito va integrado en el título («**Paprika**, de Satoshi Kon, cumple 20 años») y la bajada lleva
  el dato del estreno. Bajadas de UNA línea: si se parte, acórtala.
- **Sin imagen buena, no se arma** (Kazuo, 25 nov 2026). Si después de buscar no hay una foto o visual oficial en alta,
  bien encuadrada y con buena estética, NO la armes ni la programes: ponle `"estado": "falta imagen"` y una `nota` con lo
  que buscaste. El bot le escribe a Kazuo por privado 2 días antes de la fecha para que él mande la foto; cuando llegue
  por el chat, ármala con esa foto y prográmala. Si Kazuo descarta las fotos de una ya armada, borra su carpeta y
  pásala a «falta imagen».
- SIN slide de cierre ni ninguna otra. Lo que haya que contar va en la leyenda. Sin reel de prueba aparte
  (`"reel_prueba": false`).

**Sin prioridad para Colombia (Kazuo, 25 nov 2026):** las noticias de Colombia no van primero ni tienen regla
especial; se eligen por lo mismo que las demás (interés para el público y que sea anime, manga o J-music de verdad).
Nada de notas de prensa local que solo mencionan «manga» o «anime» de pasada (p. ej. «alias Manga»).

**Radar de noticias (Kazuo, 4 nov 2026):** `.github/workflows/radar.yml` corre `scripts/radar.mjs` cada 2 horas, gratis
(sin Claude): lee Anime News Network, Anime Corner, MyAnimeList y Natalie y
avisa al grupo «🔥 ¿Lo armo?» cuando sale algo de los nombres de `noticias/radar.json` (máx. 6 al día).
También lee cuentas oficiales de X (`radar.json` → `x.cuentas`, por fxtwitter, gratis; máx. 3 avisos de X al día dentro de los 6):
un «Ármalo» de X llega con el tuit, sus fotos y su video (fuente primaria). fxtwitter solo resuelve algunas cuentas
(11 dic 2026: 7 de 42 probadas, todas de J-music; Kazuo las aprobó).
Si alguien toca «Ármalo», llega como un pedido normal (tipo noticia): ármalo con la skill y manda el preview. Los links
de Google Noticias redirigen: si no abren, busca la nota por el titular. Los lunes, con el informe, ajusta la lista de
nombres de `noticias/radar.json` según lo que funcione.

**Horario semanal** (`docs/semana/`, en GitHub Pages: cfernandezramos96-ux.github.io/jspace-noticias/docs/semana/): lo arma
`scripts/semana.mjs` en cada vuelta del bot. Muestra lo publicado, aprobado, sin aprobar y los huecos de los dos
automáticos.
- **Noticias de anime y J-music a la vez** (Kazuo, 4 nov 2026: un opening o ending, una seiyuu que canta, un concierto
  de anime, la cantante de Evangelion): pon `"temas": ["anime", "jmusic"]` en noticia.json. Pueden ir en cualquiera de
  los dos automáticos (la `franja` dice en cuál va); no repitas el mismo tema en el otro hueco del día.
- **Lo que no subimos nosotros** (collabs publicadas desde ElKazuoTV u otra cuenta): la API no las trae. El equipo pega
  el link en el grupo con «collab», «subimos» o «salió» y el bot lo anota en `noticias/externos.json`. Cuenta para no
  repetir la noticia. Si tú armas una collab que publica otra cuenta, añádela tú a ese archivo (`codigo`, `link`,
  `fecha`, `cuenta`, `texto`).
- **Posts que el equipo sube a mano** al feed de JSpace: los anota `scripts/escaneo.mjs` (sin Claude) al abrir Claude en
  el PC. No se usa Metricool para esto: no trae los posts a tiempo (Kazuo, 4 nov 2026).

**AnoFanclub Latam (Kazuo, 11 dic 2026):** el mismo bot atiende el grupo del fanclub de ano (@anofanclub.latam),
registrado con `/fanclub` (`noticias/ano/config.json`). **Desde el 13 dic 2026 el fanclub tiene su grupo propio («Anofanclub»):** radar de ano, previews, aprobaciones y avisos de «ya salió» van solo ahí, nunca al grupo de JSpace. Un mensaje en el grupo de JSpace que empieza con «ano», «#ano», «fanclub» o «あの» sigue siendo un pedido del fanclub, pero su preview llega al grupo del fanclub. Todo pedido con `"marca": "ano"` se arma con
`plantilla/ano/GUIA.md` (léela antes): piezas bilingües español + portugués con la plantilla del fanclub
(`scripts/ano-render.mjs`), en `noticias/ano/<carpeta>`, y preview con `"marca": "ano"`. **Sale solo con aprobación
del grupo** («✅ Aprobar» → próximo horario del fanclub: 11:00, 14:00, 17:00 o 20:00 de Bogotá; «🚀 Publicar ya» → al momento): el bot deja `programado.json` y `publicar.mjs --cola` lo publica en
@anofanclub.latam y en la página «Ano-chan Fanclub Latam» (cuentas según `"marca": "ano"`), nunca en JSpace. Su radar (`scripts/ano-radar.mjs`, dentro de radar.mjs)
mira Toy's Factory, su YouTube oficial y Google Noticias en japonés; los tuits de X los lee el bot (fxtwitter) cuando
alguien pega el link, y llegan en `tuits` del pedido con sus fotos y video en `archivos`.
