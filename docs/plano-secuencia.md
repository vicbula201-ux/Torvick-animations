# Plano secuencia, la fábrica y los videos de concepto

> Sacado tal cual de CLAUDE.md (diciembre de 2026) para no cargarlo en cada sesión. Las reglas generales siguen en CLAUDE.md.

## Plano secuencia

**Plano secuencia** (`plano.jsx`, `window.PS`; pedido del autor en noviembre de 2026, con
referencias de reels virales: "sin cambio de escena, casi todo en un solo plano", "más color, más
vida, que rompa la cuarta pared, más ambiente detrás, no solo fondo blanco"). Videos de concepto
(no "estás haciendo mal..."): el gancho es una pregunta que abre debate y el cierre pide la opinión
en los comentarios. `pesado-liviano.jsx` es la referencia. Lo que trae:

- **Un solo plano:** las escenas (una por línea de voz) llevan `continua: true` y `reel.jsx` no hace
  transición entre ellas; la cámara es UN recorrido para todo el video (`camara: [[[escena,
  fracción], {az, el, dist, y, dx, dz}], ...]`) con deriva de cámara en mano, y el encuadre
  automático se calcula sobre todo el video (sin saltos). `libre` deja tramos sin encuadre
  (el primer plano del gancho); `zona(T, b)` corre a Tor cuando hay una tarjeta arriba.
- **Fluido** (pedido del autor): la cámara pasa por las llaves con una curva continua (Hermite, no
  frena en cada llave) y las poses se funden solas en ~0,25 s cuando cambian de golpe entre
  escenas (`vistaSuave`: promedia la pose con la de unos instantes antes; `suave: false` lo apaga).
- **Los tiempos siguen siendo fracciones:** se escriben `[escena, fracción]` y `b.f(j, x)`, `b.k(T,
  a, c)` y `b.entre(T, a, c)` los pasan a segundos; así el video se estira con la voz.
- **Los escenarios** (pedido del autor: "dependiendo del ejercicio y lo que estemos hablando, en un
  escenario u otro, la gran mayoría en el gimnasio"): `'gym'` (por defecto en PS y en `E3.escena`),
  `'parque'` (pasto, el piso de goma de la calistenia, árboles, bancos, faroles, barras, colinas y
  nubes: flexiones, fondos, plancha), `'super'` (estantes con productos, neveras con luz, frutas y
  carteles: tabla nutricional, grasas), `'casa'` (la sala: ventana, cuadros, biblioteca, lámpara,
  tele y la alfombra), `'cocina'` (muebles con mesón, estufa, lavaplatos y piso de damero: hierro;
  de noche, chatarra) y `'calle'` (una plaza rodeada de fachadas, el bar con su neón, tiendas con
  toldo y faroles: cerveza de noche, vape de día); `{ tipo, noche: true }` oscurece (ventanas
  encendidas, luna). Se elige por video (`REELS.registrar({ escenario })`) o por escena
  (`E3.escena({ escenario })`, como la cama de la cerveza en la casa o el pre-entreno del ex en el
  gimnasio); `false` vuelve al lienzo blanco. `window.E3_ESCENARIO` lo fuerza para probar. Sobre un
  escenario el rótulo lleva un borde blanco fino y el visto un borde negro. `E3.charla({ gesto,
  lado: 'izq', piezas, ... })` arma una escena con Tor que explica ('explica', 'senala', 'duda',
  'cansado', 'flex') y las piezas 2D a la derecha (`hierro-3d.jsx`, `grasas-3d.jsx`,
  `carbohidratos-3d.jsx`).
- **El gimnasio de Tor** (`escenario: 'gym'` en TOR3D, por defecto en PS): sala redonda de 12
  paneles alrededor de Tor (los que quedan del lado de la cámara se esconden), piso de goma, charco
  de luz debajo de Tor, paredes cálidas oscuras con la franja amarilla, racks de mancuernas de
  colores, ventanas con luz, espejos, árbol de discos y los neones ENTRENA CON TOR y TOR GYM (por
  encima de la cabeza). Colores del escenario en `ESC_TONOS` (tonos de la paleta).
- **Tor vivo:** `PS.depie(T, {x, z, gesto})` (respira, pasa el peso, la mano acompaña lo que dice),
  `PS.mirarCamara(pose, cam, k)` y `PS.senalar(pose, cam, k, lado)` (cuarta pared), la boca
  `'habla'` con `abre` (se abre con el volumen de la voz), `PS.Toque` (toca la pantalla: anillos y
  la grieta del vidrio), `PS.Rebobina` (rebobina el video), el clon que aparece en una nube de tiza,
  el que cae del cielo. Mancuernas por mano con color y tamaño (`pesaColor`, `pesaTam`), la bici
  estática (`tipo: 'bici'`, `TOR3D.bici(pedal)`) y la caminadora (`tipo: 'cinta'`, con `avance`: los
  metros que corrió la banda, así se ve que se mueve; su suelo está a `TOR3D.CINTA_SUELO`) con
  `TOR3D.correr(fase, { x, z, suelo, cansancio, largo, alto })` (la pose de correr: una fase = una
  zancada de cada pierna; con `cansancio` los pasos se acortan y el tronco se cae).
- **Los "como lograr tu primer..."** (dominada, muscle up, L-sit; maximo 40 s con la accion y el cierre):
  un contador arriba a la derecha (`PS.Pastilla`: DOMINADAS 0 en rojo que pasa a 1 en verde cuando sale), los
  pasos numerados en tarjetas (`PS.Paso`, con `children` y `h` para meter algo adentro, como la barra de
  dificultad del remo invertido) y la ultima escena con la primera repeticion entera (confeti y `PS.Grande`).
  Tor va de una estacion a otra caminando (`PS.caminar(T, desde, hasta, u)`: mira hacia donde va) y las
  poses se arman con `PS.mezclar(a, b, k)` y `PS.girar(pose, grados, x, z)`. Las barras y paralelas son
  `barraFija` y `paralelas` (la barra baja del remo invertido es otra `barraFija` con `alto` 1,25). Con varias
  figuras, `encuadre: false` deja a una fuera del encuadre automatico (en el Ironman la camara sigue al que
  habla y los otros dos siguen entrenando al costado).
- **Los "absurdos"** (pedido del autor: "¿qué pasaría si...?", videos que se comparten): una sola acción
  que nunca para y un contador que hace volar el tiempo (km y reloj en `maraton-sin-parar.jsx`, las
  repeticiones sobre la cabeza en `liviano-sin-parar.jsx`); cada etapa con su dato y su estudio, y la
  moraleja seria al final (descansar, llegar cerca del fallo). Lo absurdo es la premisa, no los datos.
- **Subtítulos** palabra por palabra (abajo, y 1440): cada palabra entra con rebote cuando se dice,
  la que suena va en amarillo, y `claves` pinta palabras (`{ pesado: 'rojo', liviano: 'verde' }`).
- **Tarjetas:** `PS.Estudio` (autor, año y qué midió: el dato siempre con su estudio),
  `PS.Barras`, `PS.Encuesta` (el debate), `PS.Grande`, `PS.Reserva` (repeticiones en reserva),
  `PS.Tarjeta` + `PS.Etiqueta` para armar otras.

**La isla** (`escenario: 'isla'`, `isla.jsx`): una isla chiquita de arena (radio 3,7) con el mar alrededor (se
mueve), palmeras, rocas, un refugio de palos y hojas, islotes a lo lejos, sol y nubes (de noche, la luna).
Objetos: `coco` (`abierto` con su pajita), `fogata` (`llama` 0..1 que titila con `T`; `brillo` de noche),
`lanza` (`de`, `a`), `pez`, `cangrejo`, `pelota` (la pelota con cara: `pinta` 0..1 dibuja la cara; es la
parodia de la pelicula, sin copiar su dibujo), `tronco` (`de`, `a`: al hombro), `rama` (un arbol con una rama
horizontal a la altura `alto`, para colgarse), `barco` (el rescate) y `sos` (piedras en la arena, `k` 0..1).
La noche se hace con un rectangulo INK encima (como en el maraton) y el fuego con `V.Halo`. Las figuras
llevan `barba` 0..1 (de barba de dias, gris, a barba de naufrago, oscura y larga: crece con los dias) y
`audifonos` (`true` o `'uno'`: se quito uno). Ademas: `piscina` (la piscina contracorriente del Ironman,
el agua se mueve con `T`; Tor nada en el lugar con medio cuerpo bajo el agua) y `cigarro` (en la boca, con
`V.Humo`; el que tira en ¿que es peor?).

## La tanda de las 12 ideas (diciembre de 2026)

Pedido del autor: "ideas diferentes pero con potencial", cada una del largo que necesita (las de risa, cortas;
las que explican, un poco más). Todas son plano secuencia armados con `PT.concepto` (los objetos y las figuras
extra van en `d.vista`). Lo que hay que saber de cada una:

- **`beso.jsx`**: Tor y su novia se besan de pie, abrazados; Tor mira al que llegó escroleando, le dice que no
  hay nada que ver, que siga, y vuelve al beso (corazones; sin estudio).
- **`que-prefieres.jsx`**: opción A (mamado sin entrenar, pero con el pene pequeño) u opción B (grande, pero
  flaco para siempre: `quien: 'flaco'`). El tamaño se cuenta con un pepinillo y un pepino dibujados; el dato de
  la media lleva su estudio (Veale y col., 2015). Pregunta final y "te leo en los comentarios".
- **`erecciones.jsx`**: Tor acostado; la "carpa" en la manta (`cama` con `carpa` 0..1, `carpaX`, `carpaZ`), que
  tapa con una `almohada` apenas se da cuenta. Nada explícito: ni forma ni movimiento (TikTok e Instagram lo
  castigan aunque sea animado). La explicación con sus estudios: REM, locus coeruleus (Bancroft 2005, "la
  explicación más aceptada") y la edad (Schiavi y Schreiner-Engel 1988). **Riesgo de plataforma:** avisarle al
  autor antes de publicar.
- **`espalda-polea.jsx`**: ¿se puede entrenar espalda solo con una polea? (Haugen y col. 2023: máquinas y pesas
  libres dan la misma hipertrofia) y cinco ejercicios con una sola polea a distintas alturas.
- **`iceberg-gym.jsx`**: el iceberg es un panel a la izquierda que baja de nivel con cada línea; Tor lo actúa a la
  derecha (~1 min). Cada historia con su fuente y **sin nombres propios de personas**; la del fondo es una muerte
  y se cuenta con respeto y con la lección.
- **`delicioso.jsx`**: "ejercicios para el delicioso", cada uno con sus series en grande (`3x15`): Kegel (Dorey y
  col. 2004/2005), cardio (Gerbild y col. 2018), puente y plancha (sin dato, la línea no promete nada). Con buen
  gusto: el chiste es el título y la novia que aprueba al final.
- **`tecnica-ejercicios.jsx`** (Tor rankea/explica ejercicios como un influencer): formato pódcast, Tor sentado
  al micrófono (`mesa`, `silla`, `microfono`) da la clave de diez ejercicios, una columna de íconos que se va
  llenando, y al final dos preguntas de una voz de entrevista fuera de cuadro (`habla: 'entrevista'`; en el
  borrador, `--voces entrevista=~/.torvick/voz/doctor-generica.wav`), en blanco y negro con el marco de REC.
- **`review-huevo.jsx`**: Tor reseña el huevo como un producto, una nota por categoría con su dato (USDA, Evenepoel
  1998, Drouin-Chartier 2020); lo que es opinión de Tor se dice como opinión. Objetos `huevo` (`frito: true`) y
  `sarten`.
- **`cobra-sofa.jsx`**: ¿y si la Cobra dejara el sofá? Tor lo levanta y le recuerda cómo estaba en la Velada del
  Año 4 (13 de julio de 2024); los pasos al día con su estudio (Paluch y col. 2022). **Caricatura con cariño de
  una figura pública:** `quien: 'cobra'` (pelo, barba corta, gafas transparentes, audífonos; `laptop` y `sofa`),
  no se burla de su cuerpo, **no habla** (su voz no se clona) y sus fotos de referencia no van a git.
- **`siete-tipos.jsx`**: 7 tipos de personas en el gimnasio. Ocho estaciones en un círculo (radio 2,9), todas con
  un Tor con su ropa y su manía, y la cámara en el medio que va de una a otra sin cortes (en el gancho da la vuelta
  entera). El octavo tipo es el que está viendo el video entre series (cuarta pared). Sin estudios.
- **`ranking-satira.jsx`**: Tor de "experto" con gafas de sol (`gafas: 'sol'`) califica hábitos del 1 al 10 en
  desorden, con lógica de experto falso (lo absurdo arriba, el número 1 es no ir). **Regla de la sátira:** ninguna
  razón se presenta como dato real ni lleva estudio, y al final Tor se saca las gafas y dice la verdad (duerme,
  toma agua, calienta, entrena pierna). Se toma el concepto del chiste de la referencia, nunca su texto.
- **`voy-pa-adentro.jsx`**: abajo, en "La canción".

Piezas nuevas de TOR3D: `quien: 'flaco'` (Tor sin músculo) y `'cobra'`; `gafas: 'sol'` (Tor, el flaco y la
Cobra); `toalla: true` (la toalla amarilla al cuello, pegada al torso, cae a los dos lados del pecho); los objetos
`almohada`, `mesa`, `silla`, `microfono`, `laptop`, `huevo`, `sarten`, `shaker` (el batido, en la mano) y
`parlante` (`pulso` 0..1: el cono salta con el bombo); y el escenario `{ tipo: 'gym', rojo: true }` (el gimnasio
de noche con la luz roja de la entrada de una discoteca). `PT.concepto` acepta además `d.figura`, `d.x`/`d.z`/
`d.giro`, `d.vista`, `d.encima`/`d.lienzo`/`d.sobre`, `d.hablantes`, `d.ySub` y `d.suave: false` (sin el fundido
de poses: lo que sigue a las manos, como el shaker o la toalla, no se queda atrás).

**La canción** (`voy-pa-adentro.jsx`, parodia del video viral de la entrada a la discoteca, pero entrando al
gimnasio: "que no me paren, que hoy es pierna"). **No se copia ni la música ni la letra:** se toma el tempo y
el género (dembow, 117,5 BPM); la base la sintetiza `audio.dembow(dur, bpm, semilla, partes)` (piano en fa
sostenido menor, bombo en cada tiempo, la caja del dembow, hats y bajo 808; `partes` es una letra por compás:
`i` intro, `f` completa, `p` solo piano, `o` se apaga, `x` silencio) y la letra es nuestra. Cada escena dura
un número entero de compases (2,0426 s cada uno) y todo se mueve al pulso (la fase del compás desde T = 0).
`herramientas/cancion.py <id>` arma la voz: clona cada línea (voz.py), corre cada palabra a la semicorchea más
cercana (rubberband de ffmpeg: estira o encoge sin cambiar el tono), mezcla con la base (que baja un poco cuando
suena la voz) y deja `voces/<id>.js` (karaoke y boca), `videos/<id>-voz.wav` (la mezcla),
`videos/<id>-base.wav` (la base sola, para grabar encima) y `videos/<id>-solo-voz.wav`; `--grabar` graba el
video. La voz clonada no canta, dice la letra a tiempo: **la versión para publicar es Víctor cantando encima de
`<id>-base.wav`** (`cancion.py <id> --pista su-canto.wav --grabar` toma sus palabras para los subtítulos). Al
subirla, el sonido es original (no se usa el audio de la canción viral).

**Lo que grabó Víctor (diciembre de 2026):** la cantó a su tempo, sin la base en los audífonos (115,2 BPM, no 117,5;
el coro y el "voy pa' adentro" del final van parejos a ese pulso, el verso es más suelto y más largo que dos compases
por línea). No se estiró su voz: su toma se cortó en bloques (coro, verso, el "voy pa' adentro" x4) y cada bloque se
corrió para que su primera palabra caiga en un compas; la base se hizo a su tempo y cada escena dura lo que dura su
línea. `cancion.py --bpm 115.2 --tiempos d1,d2,... --oidas <palabras>.json` arma eso (`--tiempos`: escenas que no son
compases enteros, la base sigue de compás en compás; `--oidas`: las palabras de cada escena con su tiempo, sin volver a
oír la pista) y `voy-pa-adentro.jsx` toma el tempo de `voces/voy-pa-adentro.js` (`bpm`), así el baile va al pulso de su
voz. El coro del final que grabó después de una pausa no entró (el video termina en el "voy pa' adentro" x4).

## Los videos de relojes (diciembre de 2026)

Pedido del autor, con notas de Gemini que estaban desactualizadas (hablaban del Apple Watch Series 10 y decían que
el Apple Watch no mide la recuperación sin apps aparte): **se verifica todo contra lo vigente** (en septiembre de 2026
salieron el Series 12 y el Ultra 4, con puntaje de preparación; Garmin sacó el Fenix 9 y los Forerunner 70 y 170). Por
eso los videos nombran **familias** (Forerunner, Venu, Vivoactive, Fenix, Instinct) y no modelos, que cambian cada año.

- **`garmin.jsx`** (¿quieres comprarte un Garmin?, en el parque): computadora de entrenamiento, la energía del 1 al 100,
  y tres pasos (tu deporte, la pantalla AMOLED o MIP, no pagar por lo que no se usa); las calorías no son exactas
  (Fuller y col., 2020: 158 estudios, "for energy expenditure, no brand was accurate") y la banda de pecho en pesas
  (Boudreaux y col., 2018; Gillinov y col., 2017).
- **`apple-garmin.jsx`** (en el gimnasio): rondas con un marcador APPLE : GARMIN arriba a la derecha (batería para
  Garmin, lo inteligente para Apple, el pulso empatado con Fuller 2020: "Apple Watch and Garmin being the most
  accurate") y el desempate es el que mira; al final, ninguna marca mide bien las calorías.
- **Las marcas se nombran, su arte no se copia:** `RJ.Redondo` (caja oscura, bisel con marcas, cinco botones) y
  `RJ.Cuadrado` (caja blanca con trazo INK, corona) son relojes genéricos; los iconos de `RJ.Icono` son propios.
- En TOR3D, `relojes: { I: 'redondo' | 'cuadrado', D: ..., cara: [afuera, arriba, adelante] }` pone un reloj en cada
  muñeca (la cara se orienta sola hacia afuera y arriba; con `cara` mira hacia otro lado, como al mostrarlo a la
  cámara) y `banda: true` la banda de pecho del pulsómetro. `voz.py` sabe decir las marcas (`PRONUNCIA`).
- **Para que entren en el minuto:** la acción y el cierre dicen lo mínimo (`accion.vo` corto, como "Mándaselo a quien
  quiera un Garmin.", y `cierreVo: 'Sígueme para más contenido.'`): sus escenas igual duran 3,6 y 3,5 s (`MIN_ACCION`,
  `MIN_CIERRE`). Quedaron en 59,6 y 49,6 s con la voz clonada. La clonada se comía el primer "team" de "¿Team Apple o
  team Garmin?": el debate quedó "¿Y tú, Apple o Garmin?" (mejor sin palabras en inglés al comienzo de una línea).

## La fábrica de Tor — `fabrica/` y `PT.concepto`

Pedido del autor (diciembre de 2026, a partir de la fábrica de YouTube de Adrián Sáenz): tener los videos
en un solo lugar y que salgan en serie, sin VPS. Tres partes:

- **El panel** (https://claude.ai/artifact/E6mM8M5Tp9wcV3crnReZuq, privado; fuente en `fabrica/panel.html`,
  con las capacidades `db`, `assets` y `downloads`): arriba la cola de ideas ("¿Qué video hacemos?", con
  formato y voz), la línea (cola → guion → voz → grabando → listo → publicado) y el catálogo de todos los
  videos con su portada, el video, la nota (qué versión subir, voz clonada), el guion con tiempos, las
  fuentes, "Descargar MP4" y "Ya lo publiqué". Los datos viven en la base del artifact: colección `ideas`
  (`texto, formato, voz, estado: cola|proceso|hecha|descartada, creada, respuesta`) y colección `videos`
  (doc id = id del reel; `titulo, formato, estado: listo|publicado, dur, voz: real|clonada|ninguna, fecha,
  archivo, poster` (ids de assets), `guion, fuentes, nota, orden, idVideo, publicado`). Los videos del
  panel son copias livianas (1080x1920, 30 fps, CRF 23 con tope de bitrate: menos de 20 MiB cada una; el
  panel guarda 1 GiB en total).
- **"Procesa la cola de la fábrica"** (lo que el autor escribe en el chat): leer `ideas` con estado `cola`
  (ArtifactData `query`), pasar cada una a `proceso`, escribir el guion con su estudio (los datos siempre
  verificados, como en todos los videos), armar el `.jsx` (con `PT.concepto` si es un video de concepto;
  si no, a mano como siempre), `bash herramientas/fabrica.sh <id>` (voz clonada de borrador, grabación y
  copia para el panel en `videos/panel/`; si chatterbox y torch viven en un entorno aparte, `TORVICK_PY=<su
  python>` antes de la orden), subir el `.mp4` y el `.jpg` al panel (`Artifact` con `url`,
  `asset: true`, `file_paths`), escribir la ficha en `videos` (estado `listo`) y dejar la idea en `hecha`
  con `respuesta` (el id del video). Una cosa a la vez: nunca dos voces o grabaciones juntas.
- **`PT.concepto`** (`plantilla.jsx`): un plano secuencia de concepto es una lista de líneas `{ vo, gesto,
  cara, musc, marca, plano, tarjeta }`; la cámara (una llave a mitad de cada línea, de un lado y del otro,
  primer plano en el gancho y en el debate), las poses (`explica`, `duda`, `arriba`, `camara`, `flex`,
  `pesa`, `cansado`, `brazos`), las tarjetas (`estudio`, `barras`, `grande`, `encuesta`, `paso`), las X y
  vistos, el rótulo del gancho, el toque de la pantalla en el debate, los subtítulos y la boca salen solos.
  `frecuencia.jsx` es la referencia (el archivo entero son los datos). Lo que la plantilla no hace (una
  escena con objetos especiales, dos personajes) se escribe a mano con `PS.video`, como antes.

