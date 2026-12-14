# Lo que el equipo ya corrigió (léelo ANTES de armar o corregir un post)

Cada regla salió de una corrección real del grupo. Si el equipo tiene que repetir una de estas, fallamos: cada
corrección cuesta tiempo y créditos (Kazuo, 4 nov 2026). Cuando el equipo corrija algo que sirve para los
siguientes posts (no un dato de ese post), añade aquí una línea: `- **regla** (quién, fecha; ejemplo)`, en su
sección, y haz commit junto con la corrección. Si ya estaba, refuérzala con «(repetida: fecha)».

## Imágenes y diseño
- **Nunca una barra o bloque de color sólido abajo de la foto**, en la portada ni en ninguna slide a sangre. La foto
  llena toda la slide; si es apaisada, otra foto más vertical o encuadre que deje ver las caras (Kazuo y Don,
  3-4 nov 2026; repetida 3 veces: Otoboke Beaver, Shonen Knife, Morning Musume).
- **No cortar caras.** Sube la foto (`encuadre`) para que se vea a la gente; si el texto tapa, oscurece un poco
  más el degradado de abajo en vez de bajar la foto (Kazuo, Otoboke Beaver, 3 nov 2026).
- **Si una imagen no se puede recortar bien**, va completa en un marco (tipo `texto` con imagen en tarjeta) y el texto
  abajo (Kazuo, Otoboke Beaver slide 3).
- **Fotos donde la persona se vea bien**: de frente, linda, buena luz; nunca la primera que salga (Kazuo, Nao Toyama).
- **Fotos de la época de la que habla el post**: un aniversario lleva fotos de entonces y de los integrantes
  originales, no de hoy (Don, Morning Musume).
- **Lo rojo nunca partido entre renglones con texto blanco delante** (Don y Kazuo, Morning Musume, 4 nov 2026).
- **Logo de JSpace arriba** en la portada cuando la foto lo permite (Don, Nanase Aikawa).
- **Sé propositivo con el diseño**: varía la disposición según las imágenes, como en Otoboke Beaver (Kazuo, 3 nov).

- **Composición equilibrada, ni mucho ni poco espacio** (Kazuo, 11 dic 2026; la misma regla del fanclub): la plantilla ya lo hace sola. Si sobra espacio, la tarjeta de foto crece (tope ×1,5) o el texto y la cifra crecen un poco, y lo que quede se reparte arriba y abajo; si falta, la foto se achica hasta ×0,7. `render.mjs` falla con aviso (sale 3) si un texto pisa una foto en tarjeta o una burbuja, se sale por un lado, baja del pie o queda por debajo de 26 px. Si salta, acorta el texto o cambia la imagen; nunca lo saltes.
- **Texto de portada siempre legible sobre la foto**: si el texto cae sobre una zona clara, acorta el título (máx. 3 renglones), usa sombra 1 y revisa el subtítulo y «Desliza» (Kazuo, Chainsaw Man, 4 nov 2026).

## Textos
- **Que no suene a IA**: frases cortas, de fan que sabe, sin fórmulas («cabe destacar», «sin duda», tres adjetivos
  seguidos) (Don, Morning Musume).
- **Cada slide habla del tema del post**: nada de datos laterales de otra persona (Don: en Morning Musume, nada de
  Sakura Oda; solo el éxito del grupo hoy).
- **Lo que importa del contexto, no la ficha técnica**: p. ej. por qué la artista es importante en la música
  japonesa (Don, Nanase Aikawa).

## Datos
- **Integrantes según la fecha del hecho**: verifica quién estaba en la banda ESE día (Otoboke Beaver: en Bogotá ya
  tocaba Leo, no Kahokiss; Shonen Knife: Naoko Yamano, Atsuko Yamano y Risa Kawano) (Kazuo, 3 nov 2026).

## Collabs
- **Conciertos en Colombia → collab con Bunkawave** (`"colaboradores": ["bunkawave"]`) (Kazuo, 4 nov 2026).

## Horarios y pedidos
- **Un solo horario, siempre el mismo**: nunca des dos horas distintas para un post en mensajes diferentes. Antes de
  decir una hora, léela de `programado.json`/el preview (Kazuo, 3 nov 2026).
- **Si piden UN cambio («solo eso», «no cambies nada más»), cambia solo eso** (Don, Morning Musume).

## Etiquetas
- **Estrenos de películas en cines de Colombia: etiqueta a Cinépolis Colombia y a las cadenas que podrían tenerla** (`cinepolis.co`, `cinecolombia`, `cinemarkcol`, `procinal`) más al estudio o distribuidora; verifica cada usuario con business_discovery antes (Kazuo, 5 nov 2026; One Piece Doble Aventura).
- **Nunca cortar la cara del protagonista** de una foto o visual (ojos, frente y barbilla siempre dentro del encuadre); si la imagen es horizontal, mejor otra vertical o mostrarla entera, nunca recortarla para llenar (Kazuo, 25 nov 2026; efeméride de prueba de Ichigo).
- **Efemérides: el protagonista centrado en la slide** (cara en el centro horizontal), medido sobre la foto original, no a ojo (Kazuo, 25 nov 2026; Megumin descentrada).
- **Efemérides: la bajada dice el rol** («Compositor de Studio Ghibli», «Guitarrista de X JAPAN»); en aniversarios el director va en el título («Paprika, de Satoshi Kon, cumple 20 años») (Kazuo, 25 nov 2026).
- **Efemérides sin foto buena no se arman**: `"estado": "falta imagen"` y el bot le pide la foto a Kazuo 2 días antes. Las portadas de DVD de BABYMETAL no sirven (poca calidad estética) (Kazuo, 25 nov 2026).
- **No usar «firma/firman» para decir que alguien hace la canción o el opening** (suena rarísimo): usa «pone el tema», «presenta», «canta», «hace el opening» (Kazuo, 3 dic 2026).

## Comunicados oficiales
- **Cuando la fuente es un comunicado oficial (imagen/aviso de la banda, estudio o artista), añade una slide con el aviso traducido al español** y, a la próxima, pide el enlace de la imagen original para bajarla y traducirla encima tal cual (Kazuo, 13 dic 2026; B-Radio pausa).

## AnoFanclub
- **«-Chan» de ano:** si en español suena «chistoso» (títulos juguetones, como «Aura de ano-Chan»), se deja el -Chan; en lo serio, solo «ano» (Kazuo, 14 dic 2026).
