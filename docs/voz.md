# La voz: clonada, doblada o grabada por Víctor

> Sacado tal cual de CLAUDE.md (diciembre de 2026) para no cargarlo en cada sesión. Las reglas generales siguen en CLAUDE.md.

## La voz del plano secuencia

**La voz del plano secuencia** (`herramientas/voz.py`): con la voz clonada de Víctor
(`python3 herramientas/voz.py <id> --ref ~/.torvick/voz/ref.wav [--grabar]`, Chatterbox
multilingüe, licencia MIT, con su referencia de ~14 s sacada de sus grabaciones) o con la que
grabó él (`--pista videos/<id>-voz.wav --tiempos ...`, después de `sincronizar.py`). Genera dos
candidatas por línea y elige la que whisper entiende completa, corta la cola y acorta las pausas
largas (la voz no se procesa), arma la pista, cada escena dura su línea + un respiro, y deja
`voces/<id>.js` (duraciones, palabras con su tiempo para los subtítulos, volumen para la boca; va
a git, no tiene audio) y `videos/<id>-voz.wav` (fuera de git). `--grabar` llama a `grabar.js
--tiempos --pista`. La referencia de su voz vive en `~/.torvick/voz/` (fuera de git). Parecido de
la voz clonada medido con ECAPA: ~0,79 contra 0,89 de su voz real consigo misma (se parece, no es
idéntica). La clonada lee mas lento que Víctor: `--tempo 1.12` acelera cada linea sin cambiar el tono
(atempo de ffmpeg) para que un borrador entre en su tope (los de 40 s); su voz real nunca se toca.
`PRONUNCIA` lleva tambien muscle up, L-sit, Ironman, B12, SOS, Wilson, Selkirk, sprint, gym, vitamina D, pullover (la clonada decía "pujover") y Kegel ("quejel"), y los números de 100 a 2099 se pasan a letras antes de la voz (la clonada leía "2024" como "dos mil cuatro" y "210" como "veinte diez"; los de dos cifras los dice bien). Al subir un video con la voz clonada, marcarlo como contenido hecho con IA (TikTok e
Instagram lo piden para el audio realista generado). Necesita Python 3.10-3.13 con torch (CPU),
chatterbox-tts, transformers, librosa y soundfile.

## Doblaje y voz grabada de los reels

**Doblaje automático (la voz de Torvick):** `herramientas/locutor.py` y
`grabar.js --voz`. Una vez, `python3 herramientas/locutor.py preparar
<videos terminados con su voz>` separa la voz de la música (UVR) y guarda en
`~/.torvick/voz/` (fuera de git: es la voz del autor) las fuentes y el
perfil (espectro medio, tono, palabras por segundo). Después,
`node herramientas/grabar.js <id> --voz [--musica tema.wav]` dice cada `vo`
con esa voz, **alarga cada escena a lo que dura su línea** (como todo va con
`f(fracción)`, la coreografía se estira sola), graba y deja `<id>-voz.mp4`
con voz + música (baja sola cuando se habla) + X y vistos. El cierre dice
`cierreVo` del `registrar` (el llamado a seguir, por defecto el de la marca).
El render acepta duraciones en el hash: `reels.html#<id>/render/2.6,5.1,...`.
Motor local: Supertonic 3 (MIT) con la voz masculina más parecida (sid 9),
al ritmo del perfil y ecualizado con el espectro de la voz real; **no es un
clon** (parecido 0,74 contra 0,94 de la voz real consigo misma, WeSpeaker).
Para el timbre real hace falta un conversor de voz (kNN-VC) o un servicio
de clonación; ver la conversación del abdominal. `abdominal.jsx` es el
primer reel armado para esto.

**Tu voz grabada, sincronizada sola** (pedido del autor: "no cambias mi voz, simplemente es
sincronización"): `python3 herramientas/sincronizar.py <id> <audio> [carpeta]`. Víctor
graba cada línea con las tomas que quiera (puede cambiar las palabras: manda lo que
dijo, el guion solo orienta). La herramienta transcribe (`transcribir.py`, tiempos por
palabra), reparte lo dicho entre las escenas en orden, parte los reintentos ("los
músculos principales... los músculos principales son...") y elige en cada escena la
**última toma completa y limpia** (descarta las cortadas al final, las trabadas y los
fragmentos; si una escena se grabó en dos partes, junta la mejor de cada una). Corta
donde de verdad empieza y termina el sonido (no se come la última sílaba), acorta las
pausas largas, pega las escenas con un respiro corto (sin silencios) y graba el video con
cada escena del largo de su toma (`grabar.js --tiempos --pista`). La voz no se procesa:
solo cortes y una ganancia pareja. Deja `<id>-voz.mp4`, `<id>-voz.wav` (la pista sola,
para Premiere) y `<id>-voz.txt` (las tomas de cada escena, la elegida con `>>`);
`--elegir 3=2` cambia una toma (`4=2+5` para dos partes) y `--plan` solo elige y corta.
El cierre de marca dice su línea de siempre ("¿Quieres ver más videos similares? Sígueme
para más contenido."); con escena de acción, la pregunta va en la acción y "Sígueme para
más contenido." en el cierre (`plancha-3d.jsx`).

Cómo decide (por si una elección sale rara): las palabras se comparan también por cómo
suenan (el reconocedor escribe "brachial" o "ocempic"); una toma cuenta como completa
solo si dice las partes de la escena **en orden**; un reintento es una frase que repite
el comienzo de una oración (no "te da más fuerza máxima... te da más fuerza relativa");
las tomas no empiezan ni terminan en medio de una oración, pero tampoco se estiran sobre
palabras de otra escena; y una línea que Víctor grabó fuera de orden (la acción después
del cierre, por ejemplo) se rescata si se parece claramente a una sola escena. Antes de
grabar el video conviene correr `--plan` y leer `<id>-voz.txt`.

Lo que aprendió con la tanda de 27 audios (noviembre de 2026): el número dicho aparte cuenta
("2." es "dos"; "Dos." ... "Press inclinado con barra" es una sola línea), las palabras que el
reconocedor pega se encuentran ("pre-banca" tiene "banca"), un segundo intento con otras palabras
se separa ("Los tres mejores... Top tres ejercicios..."), se sacan el "No." de una corrección y el
"1." que anuncia la escena siguiente, una toma grabada fuera de orden (repetiste "uno, dos, tres"
de nuevo) pasa a su escena, el intento abandonado ("...con ayuda del pectoral, el cerracto. Con
ayuda del pectoral, el serrato y el tríceps") queda aparte, y si una parte se dice mejor en una
toma posterior se usa solo el comienzo de la otra (sin repetir). `--quitar 110.9-113.4` deja
afuera lo dicho en esos segundos (un pedazo suelto pegado a la toma buena) y `--elegir 7=1`
sigue sirviendo para cambiar una toma. Si el reconocedor estira una palabra sobre varios
segundos de otra toma (pasó en carbohidratos), se vuelve a transcribir ese tramo y se corrige el
JSON de la transcripción. Las escenas que Víctor no grabó quedan fuera del `-3d` (la del sueño en
`chatarra-3d.jsx`); la acción sin voz queda muda (con sus sonidos).

**Volumen final.** Tus videos salen entre -16 y -18,5 LUFS (medir en estéreo: en mono da 3 dB menos). Una voz sin pausas
queda baja con el nivel de siempre: `grabar.js ... --pista voz.wav --nivel-voz -16` la sube pareja (y los efectos con
ella); el Marathon des Sables quedó en -15,8 LUFS, con la voz al volumen original.

## Acortar un reel ya grabado (`herramientas/recortar.py`)

Quita silencios o frases enteras de la imagen, la voz y los efectos con una sola lista de cortes en segundos (`voces/<id>.cortes.json`), sin volver a
grabar todo. Pedido del autor (malecón, diciembre de 2026): **entre frases no quedan silencios de casi un segundo**, porque cortan el hilo; tampoco se pegan.

- Se dejan de 0,30 a 0,38 s entre una frase y la otra. Se mide con `herramientas/silencios.py voz.wav` antes y después (`silencedetect` parte el hueco en dos si hay una respiración en el medio y engaña). Conviene hacerlo al armar la pista,
- **Nunca se corta dentro de una frase** ni se le quita el final ("…metros | sobre el nivel del mar" se oía cortado, pedido del autor en el Everest): se corta solo donde la voz ya terminó, se deja el aire natural
  de la toma y la unión lleva un fundido corto (30 a 45 ms). Si eso alarga el video unos segundos, gana la naturalidad.
  antes de grabar el video.
- El corte se come la cola de la toma que termina y llega justo al cambio de plano: así la imagen no salta.
- Al quitar una frase entera, lo quitado termina justo donde empieza la primera palabra que sigue: antes de eso todavía se ve el subtítulo de lo quitado.
- Si se quita una frase, se mira que nada en pantalla la anuncie. En `navy-seals-3d.jsx`, `window.SEALS_CORTO = true` deja la pizarra con tres renglones
  para la versión de 1:40 (sin playa, bloque técnico, planificación ni la carrera con botas).
- La pregunta final al público va entera en primer plano, con el lugar detrás.
- **La entrega va liviana:** H.264 nivel 4.2, tope de 9 Mb/s y un cuadro clave por segundo (`LIVIANO` en `recortar.py`). Con nivel 5.0 y picos de 27 Mb/s, al
  autor se le congeló el malecón en el teléfono a los 29 s.

## La voz de Víctor clonada (prueba de la ruta del Líbano, diciembre de 2026)

La pidió él para `letras-libano-3d`; al publicar se marca como hecha con IA. Lo que funcionó con Chatterbox:

- Tres referencias de 7 a 10 s de sus tomas buenas. Tres versiones por frase, una con cada referencia, y se elige midiendo el texto que
  se entiende y el parecido con su voz (0,90 a 0,96; sus grabaciones entre sí dan 0,97).
- Sale más lenta que él: elegir la versión rápida, acortar las pausas de adentro a 0,28 s y subir el ritmo un 5 %. Con 0,30 s entre frases.
- El modelo deja un respiro bajo al final de cada frase, que suena a hueco: cortar 0,11 s después de la última sílaba, con salida suave.
- Con una grabación en marcha, oír la pista para los subtítulos puede tardar más de media hora: transcribir por escena con 2 hilos y
  pasarle el resultado a `voz.py` con `--oidas`.
