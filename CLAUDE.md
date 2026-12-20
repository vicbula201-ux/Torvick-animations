# Generador de escenas animadas — estilo pizarra

App web de archivos sueltos que genera escenas animadas para video a partir
de una frase de guion. Sin bundler, sin npm, sin TypeScript; solo React UMD
y Babel standalone desde CDN.

**Cómo se abre.** Doble clic en `index.html`. Nada más. Hace falta internet
la primera vez, para que bajen React y Babel del CDN.

```
index.html        estructura, fuentes, React UMD, Babel standalone
motor.js          reloj de autor, Easing, animate, interpolate, clamp,
                  useComposition, Shot, Stage
primitivas.jsx    window.M (helpers de movimiento) + window.P (piezas SVG)
app.jsx           UI, llamada al modelo, transpilación, montaje, ajuste
cuerpo.jsx        window.B: espalda, estación de polea, overlays SVG
perfil.jsx        B.Perfil: figura de perfil articulada + poses
frente.jsx        B.Frente: figura de frente + poses
equipo.jsx        mancuerna, banco, barra, barra libre con discos, colchoneta, sombra
tor.jsx           window.TOR: Tor, el avatar de la marca (pose de doble bíceps)
novia.jsx         window.NOVIA: la novia de Tor (de frente, y capas para B.Perfil)
muebles.jsx       window.MU: escenografía (farol, cama, sofá, tele, tacho, despertador)
nutricion.jsx     window.N: comida, plato, balanza y dial (videos de nutrición)
marca.jsx         window.MARCA: firma de Torvick (nombre, redes, sello, cierre)
reel.jsx          window.REELS: armazón común de los reels verticales
plantillas.jsx    window.PL: escenas armadas con datos para los videos con Tor
vivo.jsx          window.V: el estilo 2 (cámara viva, parpadeo, efectos, rótulos)
marca/torvick.jpg la foto de Torvick para el cierre del estilo 2
reels.html        abre los reels: lienzo 9:16 + guion + selector de video
face-pull.jsx, sentadilla-sumo.jsx, elevacion-piernas.jsx,
press-banca.jsx, dominadas.jsx   un archivo por video (solo escenas)
silla-extensora.jsx, fondos.jsx, flexiones.jsx, remo-t.jsx,
encogimientos.jsx, jalon.jsx, curl-barra.jsx, fondos-banco.jsx,
pantorrilla.jsx                  reels cortos de ejercicios (formato actual, ~30 s)
proteinas.jsx, hierro.jsx, grasas.jsx, carbohidratos.jsx,
minerales.jsx, objetivos.jsx     reels cortos con Tor (nutrición y temas de entreno)
curl-mancuernas.jsx              primer reel del ESTILO 2 (el formato de ahora en adelante)
triceps-polea.jsx, bulgara.jsx,
abduccion.jsx, plancha.jsx,
hip-thrust.jsx, remo-bajo.jsx,
elevacion-lateral.jsx,
triceps-frances.jsx,
sentadilla-maquina.jsx,
prensa-piernas.jsx, abdominal.jsx,
press-militar.jsx, peso-muerto.jsx,
zancada.jsx, abdominal-polea.jsx,
flexion-pecho.jsx                reels de ejercicios en estilo 2 (con V.escena)
peptidos.jsx, cristiano.jsx,
kane.jsx, lebron.jsx,
marihuana.jsx, creatina.jsx,
porno.jsx                        reels con Tor en estilo 2 (con PL.escena2)
biceps-top3.jsx                  top 3 de bíceps (perfil, estilo 2, ~15 s + acción)
top3.jsx                         window.TOP3: el formato "top 3 según la ciencia" (gancho + ejercicio)
espalda-top3.jsx, pecho-top3.jsx,
triceps-top3.jsx, abdominales-top3.jsx (con Tor),
gluteos-top3.jsx, isquios-top3.jsx,
cuadriceps-top3.jsx (con la novia de Tor)   top 3 por músculo, ~16 s + acción
remo-serrucho.jsx                primer reel del ESTILO FLUIDO (halo, destellos, desenfoque)
tor3d.jsx                        window.TOR3D: Tor en 3D (three.js), el mismo trazo con volumen
escena3d.jsx                     window.E3: armador de escenas 3D, rotulos pulidos, formato top 3 en 3D
remo-mancuernas-3d.jsx           primer reel con Tor 3D (remo inclinado con dos mancuernas)
press-militar-3d.jsx, flexiones-3d.jsx,
zancada-3d.jsx, abdominal-polea-3d.jsx,
pecho-top3-3d.jsx, triceps-top3-3d.jsx,
abdominales-top3-3d.jsx, gluteos-top3-3d.jsx,
isquios-top3-3d.jsx, cuadriceps-top3-3d.jsx,
cerveza-3d.jsx, ex-3d.jsx, vape-3d.jsx,
chatarra-3d.jsx, novato-avanzado-3d.jsx   los mismos videos rehechos en 3D (mismo guion)
tabla-nutricional-3d.jsx         video nuevo en 3D: como leer la tabla nutricional
plancha-3d.jsx, abduccion-3d.jsx los primeros grabados con la voz real de Víctor
                                 (sincronizar.py); la abducción usa la máquina 'abductora'
curl-mancuernas-3d.jsx, peso-muerto-3d.jsx,
peptidos-3d.jsx, creatina-3d.jsx,
calistenia-gym-3d.jsx            rehechos en 3D con el guion como lo grabó Víctor (su voz,
                                 sincronizada); el de calistenia en 3D no lleva la escena
                                 de flexibilidad (no la grabó)
remo-serrucho-3d.jsx             el remo serrucho en 3D (mismo guion que el fluido): rodilla y
                                 mano en el banco, una sola mancuerna (pesas { I: null, D })
fondos-3d.jsx (parque),
triceps-polea-3d.jsx,
hierro-3d.jsx (cocina),
grasas-3d.jsx (super),
carbohidratos-3d.jsx             los que faltaban en 3D, armados con el guion como lo grabo Victor
                                 (noviembre de 2026: 27 audios, todos con su voz sincronizada)
plano.jsx                        window.PS: el formato PLANO SECUENCIA (videos de concepto con pregunta,
                                 un solo plano, Tor que habla, gimnasio detras, subtitulos, tarjetas)
pesado-liviano.jsx, fallo.jsx,
cardio-musculo.jsx,
maquinas-libre.jsx, parciales.jsx  los primeros 5 en plano secuencia (con la voz clonada de Victor)
contar-calorias.jsx (cocina),
maraton-sin-parar.jsx,
liviano-sin-parar.jsx            plano secuencia nuevos (noviembre de 2026): ¿contar calorias?, y dos
                                 "absurdos" (¿y si corres una maraton y nunca paras? ¿y si levantas un
                                 peso liviano y nunca paras?): el tiempo vuela con un contador
primera-dominada.jsx,
primer-muscle-up.jsx,
primer-l-sit.jsx (parque),
que-es-peor.jsx, crush-gym.jsx,
isla.jsx, ironman.jsx,
veganos.jsx (super)              la tanda de 8 plano secuencia (noviembre de 2026): los tres "como lograr
                                 tu primer..." (40 s como maximo), ¿que es peor? (dos Tors), el crush del
                                 gym (con la novia de Tor), la isla (Tor naufrago con barba y Wilson),
                                 el Ironman (tres Tors: piscina, bici y caminadora) y veganos
voces/<id>.js                    la voz de cada plano secuencia: duraciones, palabras con su tiempo y
                                 volumen (sin audio; lo genera herramientas/voz.py)
tor-passa.jsx                    colaboración con Passa Trainer (Edgar Martínez, @passa_trainer):
                                 Tor y Passa discuten sobre los BCAA, dos personajes y dos voces
zombis.jsx                       window.ZB: las piezas de la serie APOCALIPSIS FIT (zombis con Passa)
zombis-1.jsx, zombis-2.jsx,
zombis-3.jsx                     sus 3 capítulos (la calle, el súper y el gimnasio abandonados); el 3 en dos
                                 versiones (zombis-3b) según lo que decidió el público; el 2 ya va en su versión 3
                                 (el capítulo 1 llegó a los 50 likes)
plantilla.jsx                    window.PT: la plantilla de concepto de la fábrica (PT.concepto: un plano
                                 secuencia entero a partir de una lista de líneas, sin escribir escenas)
frecuencia.jsx                   el primer video hecho solo con datos (PT.concepto): ¿basta con una vez por semana?
cinturon.jsx                     ¿para qué sirve el cinturón? (PT.concepto con la voz de Víctor; `figura: { cinto: true }`
                                 es el cinturón de pesas de Tor, justo encima del short; con él, el abdomen encendido sube)
rodilla-doc.jsx                  colaboración con el Dr. Emmanuel (borrador): ¿te tronó la rodilla? (el cruzado
                                 anterior, el VAR con la repetición en cámara lenta; en la cancha)
beso.jsx, que-prefieres.jsx,
erecciones.jsx, espalda-polea.jsx,
iceberg-gym.jsx, delicioso.jsx,
tecnica-ejercicios.jsx,
review-huevo.jsx, cobra-sofa.jsx,
siete-tipos.jsx,
ranking-satira.jsx               la tanda de las 12 ideas (diciembre de 2026, PT.concepto): ver "La tanda de
                                 las 12 ideas" más abajo
siete-tipos-pulido.jsx           7 tipos con cortes (prueba): ver "La versión pulida de 7 tipos" más abajo
relojes.jsx                      window.RJ: los relojes dibujados (redondo de entrenamiento y cuadrado inteligente, sin logos)
garmin.jsx, apple-garmin.jsx     los videos de relojes (diciembre de 2026): ¿quieres comprarte un Garmin? y Apple Watch
                                 versus Garmin (PT.concepto, un minuto como máximo; ver "Los videos de relojes")
hyrox.jsx                        ¿quieres hacer un HYROX? (diciembre de 2026): el ESTILO ARENA, el de ahora en adelante
                                 (imita un video que el autor hizo con ChatGPT; ver "El estilo arena")
voy-pa-adentro.jsx               la parodia cantada: Tor entra al gimnasio al ritmo de una base de dembow ORIGINAL
                                 (audio.dembow) con la letra a tiempo (herramientas/cancion.py)
fabrica/panel.html               la fuente del panel de la fábrica de Tor (un Artifact de claude.ai: cola de
                                 ideas y catálogo de videos; ver "La fábrica de Tor")
novato-avanzado.jsx,
calistenia-gym.jsx               pantalla dividida: los dos Tors en paralelo
gluteos.jsx                      con la novia de Tor (público femenino)
cerveza.jsx, ex.jsx, gta6.jsx,
vape.jsx, chatarra.jsx           la fórmula del de la marihuana: tema tabú + Tor en un
                                 estado ridículo + cierre de parodia (para compartir)
identidad.jsx/.html  foto de perfil y portadas de destacadas (PNG en identidad/)
tor-hoja.jsx/.html   hoja de modelo de Tor 3D (frente, press inclinado 3/4, perfil con bíceps)
                     en 1920x1080, por acabado; node herramientas/tor-hoja.js -> identidad/
                     (?quien=emmanuel o --quien emmanuel --salida <carpeta>: la del doctor)
tienda/           la tienda de Entrena con Tor (HTML estático): index.html (la tienda),
                  7-errores.html (la página de los anuncios, con el contador del lanzamiento), gracias-7-errores.html
                  (después de pagar); links de pago, precios, lanzamiento, redes y píxeles en enlaces.js
ebooks/           los e-books en A4 (HTML -> PDF): ebook.css, 7-errores.html (la guía de 24
                  hojas, con su edición regalo), img/ (láminas de los reels); la rutina va
                  en ebooks/privado/ (fuera de git)
face-pull.html    redirige a reels.html#face-pull
pruebas/          "7 tipos" rehecho con Remotion y con HyperFrames, para comparar (ver "Pruebas con Remotion
                  y HyperFrames"); no es parte de la app
largo.html        videos largos de YouTube (16:9): el video con cortes + capas encima
largo.jsx         window.LARGOS: cámara, texto detrás de la persona, escenas, textos, tarjetas, CTA, sonidos
largo-iconos.jsx  LARGOS.I: íconos de línea de los largos (prueba-largos.html los muestra)
largo-plantillas.jsx  LARGOS.X: escenas armadas con datos para los largos
largo-vertical.jsx    LARGOS.vertical: clips 9:16 de un largo (largos/<id>/verticales.jsx; ver LARGOS.md)
largos/<id>/      un video largo: plan.jsx + transcripcion.* (+ media/, fuera de git)
largos/perfil.jpg     foto de perfil del botón de suscripción
LARGOS.md         guía de estilo y flujo de los videos largos
compilar.js       regenera los .js desde los .jsx
prueba-piezas.html  verificación: motor + las 21 piezas + las piezas de B
herramientas/     grabar.js (exporta MP4 con música y efectos; --voz dobla; --tiempos y
                  --pista graban con una voz ya hecha; --look vivo, la prueba del look vivo;
                  --fluido, el desenfoque de movimiento del 3D),
                  fabrica.sh (la cadena de la fábrica: voz, video y copia para el panel),
                  sincronizar.py (TU voz grabada:
                  elige tomas, corta y sincroniza), dialogo.py (dos voces grabadas por
                  separado en una colaboración), voz.py (la voz del plano secuencia:
                  clonada o la tuya, con subtitulos y boca), cancion.py (la voz de un
                  video cantado: la letra a la semicorchea sobre la base de dembow), locutor.py
                  (la voz de Torvick: perfil y líneas), audio.py
                  (sintetiza la música y los efectos), imagenes.js (exporta
                  los PNG de identidad.html) y las de los largos: transcribir.py,
                  recortar.py, revisar-largo.js, grabar-largo.js, tramos.py,
                  seguir-cara.py y grabar-vertical.js (los clips verticales),
                  sincronizar-mic.py (la voz de un micrófono aparte, alineada con la cámara);
                  no son parte de la app
```

**Los .jsx son la fuente; los .js son generados.** `index.html` carga
`primitivas.js` y `app.js`, no los `.jsx` (y `reels.html` carga además
las piezas de `B`, `marca.js`, `reel.js` y un `.js` por video). Si editás
un `.jsx`, corré:

```
node compilar.js                 # todos
node compilar.js dominadas.jsx   # uno solo
```

y commiteá el `.jsx` y su `.js` juntos. **No edites los `.js` a mano**: llevan
una cabecera que lo dice y el próximo `node compilar.js` los pisa.

El rodeo existe por un límite del navegador, no por gusto: un
`<script type="text/babel" src="algo.jsx">` se pide por XHR, y todos los
navegadores bloquean esa petición cuando la página se abrió con `file://`.
Un `<script src="algo.js">` normal sí carga. Por eso tampoco hay que
ponerle `crossorigin` a los tags de React: ese atributo vuelve la petición
CORS y la rompe bajo `file://`.

Babel igual se carga en runtime, porque transpila la escena que devuelve
el modelo en cada generación.

---

## Paleta cerrada — cinco colores, ninguno más

```js
P.C.INK = '#14110F'  // negro del trazo, todo contorno
P.C.YEL = '#FFD400'  // énfasis, resaltado, lo deseable
P.C.RED = '#E03A2F'  // error, mito, fallo, lo que se descarta
P.C.GRN = '#16A06A'  // solución, progreso, red encendida
P.C.GRY = '#C9C3B8'  // apagado, inactivo, secundario
```

El lienzo siempre es blanco `#ffffff`. La UI de la app es oscura
(`#171614` fondo, `#201F1C` paneles, `#3A362F` bordes) y no comparte
paleta con el lienzo.

## Tipografía

| Familia | Uso |
|---|---|
| Archivo Black | números y glifos de impacto dentro de las piezas |
| Barlow Semi Condensed (500/600/700) | rótulos y toda la UI |
| Courier Prime | código y detalles monoespaciados |

---

## Los cinco helpers de `M`

```js
M.pop(T, cuando, dur = 0.42)          // -> { opacity, scale }  entrada con rebote
M.slide(T, cuando, desdeX, dur = 0.4) // -> { opacity, x }      entra desde un borde
M.draw(T, cuando, dur = 0.5)          // -> 0..1  para strokeDashoffset
M.life(T, periodo = 3.2, amp = 8, fase = 0) // -> oscilación continua e infinita
M.vibra(T, hz = 44, amp = 4)          // -> temblor: lo que falla, lo roto
```

Las firmas son contrato: el prompt de sistema las referencia por nombre.

## Las piezas de `P`

`Cerebro` `Figura` `Escritorio` `Corazon` `Pesa` `Basurita` `Rotulo` `Nube`
`Parlante` `Tacha` `Visto` `Telefono` `Caballo` `Gallina` `Risa` `Flecha`
`Medidor` `Meta` `Reloj` `Bombillo` `Trazo`

Estilo obligatorio de cada pieza: trazo `#14110F` de 11 a 19 px, relleno
`#ffffff` en las formas cerradas (nunca transparente), `strokeLinecap` y
`strokeLinejoin` en `round`, prop `s` de escala con `viewBox` fijo, y
`style={{ display:'block', overflow:'visible' }}`.

`P.Rotulo` es el único texto permitido en el lienzo: 2 a 4 palabras,
máximo dos por escena. Nunca poner la frase del guion en pantalla.

## Utilidades del motor

```js
clamp(v, min, max)
interpolate([tA, tB], [vA, vB], ease)     // -> (T) => valor
animate({ from, to, start, end, ease })   // -> (T) => valor
```

`animate` devuelve `from` antes de `start` y `to` después de `end`.
Nunca extrapola.

Easing: `linear`, `easeInQuad`, `easeOutQuad`, `easeInOutQuad`,
`easeInCubic`, `easeOutCubic`, `easeInOutCubic`, `easeOutQuart`,
`easeInOutQuart`, `easeOutExpo`, `easeInOutSine`, `easeOutBack`,
`easeOutElastic`.

---

## Las dos reglas de oro

1. **Nada aparece de golpe.** Todo entra con `M.pop` (rebote) o
   `M.slide` (desde el borde).
2. **Nada se queda inmóvil.** Todo lo que permanece en pantalla respira
   con `M.life`.

## La regla de `f(fracción)`

Toda escena empieza así:

```js
function Escena({ T, at, dur }) {
  const f = (v) => at + dur * v;
  const t = clamp((T - at) / dur, 0, 1);
```

Todos los tiempos se escriben con `f(fracción)`, con la fracción entre 0 y 1.
Está prohibido escribir segundos sueltos (`0.5`, `2`, `at + 3`) dentro de
`animate()`, `M.pop()` o `M.slide()`.

```js
M.pop(T, f(0.1), 0.4)      // correcto
M.pop(T, at + 1.2, 0.4)    // prohibido
```

La única excepción es la regla del primer fotograma: el elemento principal
usa `M.pop(T, at - 0.6, 0.5)` para que ya esté en pantalla en `T = at`.

Si esto se rompe, la escena deja de reescalarse: al alargarla, la
coreografía se queda atascada en su duración original y el resto del tiempo
queda muerto. Por eso la regla aparece dos veces en el prompt de sistema,
una al inicio y otra al cierre como auto-revisión. **No suavizarla.**

## Confinamiento del lienzo

El contenedor del escenario (`.motor-marco`) lleva `position: relative` y
un `aspect-ratio` igual al del lienzo (16/9 por defecto). Si se le saca el
`position: relative`, el contenido en `position: absolute` escapa y se
monta sobre la UI, dejando los botones sin poder clickear.

`Stage` acepta `ancho` y `alto` (1920x1080 si no se pasan; 1080x1920 para
video vertical) y `debajo`, una función `({ T, total, seek, playing,
setPlaying }) => elemento` que se dibuja debajo de los controles, fuera del
lienzo. El reel la usa para el guion y para exponer `window.REEL`.

---

## NO HACER

- No usar CSS `@keyframes`, `animation:` ni `transition:` para la animación
  de la escena. Todo se calcula desde `T`.
- No usar librerías de animación: ni GSAP, ni Framer Motion, ni Lottie,
  ni anime.js.
- No inventar colores fuera de la paleta de cinco.
- No poner la frase del guion como texto en pantalla (la excepción son los subtítulos palabra
  por palabra del plano secuencia, pedido del autor a partir de sus referencias).
- No apilar los elementos verticalmente en las escenas del generador: ese
  formato es 16:9 horizontal (sujeto a la izquierda x 100-620, transición
  al centro x 800-1200, resultado a la derecha x 1300-1800). Los reels de
  ejercicios son la excepción: van en 1080x1920 y ahí la comparación
  mal/bien se apila arriba/abajo.
- No usar degradados, sombras internas, glassmorphism ni estética futurista
  (las excepciones son el resplandor de `V.Halo` del estilo fluido y la luz del gimnasio del
  plano secuencia: el charco de luz debajo de Tor y la viñeta, pedidos del autor).
- No usar emoji en el lienzo.
- No tapar piezas con rectángulos opacos para "recortarlas": eso borra el
  trazo de abajo.
- No agregar un bundler, ni TypeScript, ni un paso de compilación.

---

## Cómo se itera

El campo "¿Algo no te gustó?" manda una conversación de tres mensajes:
el pedido original como turno del usuario, **el código actual como turno
del asistente**, y el ajuste como último turno. Mandar el código como turno
del asistente es lo que hace que el modelo corrija en vez de rehacer.
No reemplazarlo por "acá está el código: ..." dentro del mensaje del usuario.

## Videos de ejercicios — reels verticales

Todos viven en `reels.html` (doble clic, como `index.html`); arriba hay un
botón por video. A la izquierda corre el reel; a la derecha está el guion:
la línea de la escena actual en grande (para leerla mientras se graba la
voz), la lista de escenas (clic para saltar) y la duración de cada una,
editable. Las duraciones se guardan en el navegador, por video;
"Restablecer tiempos" vuelve a las del archivo.

**Un video = un archivo** que define sus escenas y se registra:

```js
global.REELS.registrar({ id: 'dominadas', titulo: 'Dominadas', escenas: ESCENAS })
// ESCENAS = [{ nombre, dur, C: EscX, vo: 'línea de locución' }, ...]
```

Las ayudas para escribir escenas están en `REELS.ayudas` (`Pos`, `Rot`,
`Camara`, `Recorte`, `sale`, `junta`, `reps`, `Mal`, `Bien`, `sonido`).
`face-pull.jsx` es la implementación de referencia del armazón;
`fondos.jsx` lo es del formato corto. Para sumar un video: crear `nuevo.jsx`,
agregarlo a `FUENTES` en `compilar.js` y un `<script src="nuevo.js">` en
`reels.html`.

**La firma de Torvick va en TODOS los videos, siempre** (pedido del autor):
`reel.jsx` la agrega sola, no hay que hacer nada en cada video y no se
puede apagar. Son dos cosas:

- el **sello** de la esquina superior izquierda (nombre + YouTube,
  Instagram y TikTok) durante todo el video, que se retira al llegar al
  cierre;
- la **escena de cierre** de 3 s: "TORVICK" con resaltador, los tres
  logos animados, `@eltorvick` y "SÍGUEME PARA MÁS".

Los logos están dibujados con la paleta de cinco (YouTube rojo, Instagram
amarillo, TikTok negro con eco rojo). El nombre, la arroba y el número de
`B.Cuenta` son el único texto del lienzo además de `P.Rotulo`.

**Estilo 2 (de ahora en adelante, `estilo: 2` en `REELS.registrar`):** la
misma esencia (lienzo blanco, trazo INK, paleta de cinco, Tor, rótulos, X y
vistos) con más fluidez, inspirada en los reels que el autor tomó de
referencia. Lo que cambia, todo desde `vivo.jsx` y `reel.jsx`:

- **Sin música.** Solo suenan las X (error) y los vistos ("tin"); tampoco
  hay whoosh entre escenas. `grabar.js` ya exporta así (`--con-musica`
  deja además la versión vieja).
- **60 cuadros por segundo** al exportar (`REEL.fps`).
- **Cámara viva** (`V.Camara`): cada escena encadena tomas (plano general
  → primer plano del músculo o del agarre → general) sin cortes, con
  deriva de cámara en mano, temblor cuando sale una X (`golpes`) y golpe
  de zoom en los momentos fuertes (`pulsos`). Los tiempos son fracciones.
- **Tor vivo:** parpadea (`parpadeo` en `B.Frente`, `B.Perfil` y `TOR.Tor`,
  con `V.parpadeo(T)`), sombra en el piso (`V.Sombra`).
- **Efectos:** `V.Brillo` (aros que salen del músculo que trabaja),
  `V.Chispa` (estallido amarillo al llegar arriba), `V.Lineas` (líneas de
  velocidad detrás de lo que se mueve), `V.Gotas` (sudor en los errores).
- **Rótulos** con `V.Rot`: entran deslizando con rebote.
- **Transición** de zoom entre escenas (la que sale crece y se funde, la
  que entra llega desde un poco más cerca), en vez del empuje lateral.
- **Sello de dos filas** (`MARCA.Esquina2`): TORVICK con YouTube,
  Instagram y TikTok, y ENTRENA CON TOR con Instagram y TikTok.
- **Cierre de 3,5 s** (`MARCA.EscMarca2`): Torvick con su foto
  (`marca/torvick.jpg`), las tres redes y @eltorvick; abajo Tor sacando
  bíceps con "ENTRENA / CON TOR" (misma tipografía, sin arroba) e
  Instagram y TikTok; "SÍGUEME PARA MÁS". Los videos con Tor se suben al
  YouTube de Torvick y al Instagram/TikTok de Entrena con Tor.

`curl-mancuernas.jsx` es la referencia del estilo 2. Los videos anteriores
siguen con el estilo 1 (no llevan `estilo`).

Para no escribir la cámara y los efectos a mano en cada escena hay dos
armadores del estilo 2 (los tiempos siguen siendo fracciones):

- **`V.escena({...})`** (ejercicios; `plancha.jsx` es el más simple):
  `fig` `{x, y, s}` y `figura(T, f, t, s)` con el cuerpo (elemento
  principal: entra con pop en `at - 0.6` y respira solo; `vibra` lo hace
  temblar), o `comparar: { cmp, mal, bien }` para las dos franjas mal/bien
  apiladas; `tomas`, `golpes` y `pulsos` como `V.Camara` (cada X suma su
  golpe); `lienzo` (SVG dentro de la cámara), `encima` (elementos fuera de
  la cámara, como `B.Cuenta`), `mal` / `bien` `[{x, y, cuando, s, hasta}]`
  y `r1` / `r2` (rótulos `V.Rot`, con `y` opcional). `V.fase` y `V.ida`
  arman las repeticiones (va, aguanta, vuelve lento).
- **`PL.escena2({...})`** (videos con Tor): lo mismo que `PL.escena` pero
  con cámara viva, Tor que parpadea y rótulos `V.Rot`.

Las tomas se escriben con un `en([x, y])` que pasa coordenadas del cuerpo
a coordenadas del lienzo (`foco`) y un `mira` que dice dónde queda ese
punto en pantalla; en los primeros planos bajá `mira` para que la cabeza
no quede debajo del rótulo de arriba. En `B.Frente`, `sinZapato` en un lado
termina la pierna en el tobillo (el pie de atrás de la búlgara, apoyado en
el banco y fuera de vista). En `B.Perfil`, `cabezaEncima: true` en la pose
dibuja la cabeza delante de los brazos (brazos arriba, como en el tríceps
francés). `flexion-pecho.jsx` es la versión en estilo 2 de
`flexiones.jsx`; `zancada.jsx` pasa a una vista de frente para mostrar la
rodilla que se va hacia adentro (valgo).

**Estilo fluido** (pedido del autor a partir de un video de referencia hecho
con IA; `remo-serrucho.jsx` es la referencia): lo mismo del estilo 2 con
cámara más cinematográfica (empujes largos y suaves y **cortes** a primer
plano: dos tomas casi pegadas, `[0.44, A], [0.441, B]`), el músculo que
trabaja encendido con **`V.Halo`** (resplandor amarillo difuminado que late; es
la única excepción a "sin degradados") y **`V.Destellos`** (estrellitas de
cuatro puntas que titilan), **`V.Movido`** (desenfoque de movimiento: copias
difuminadas de la mancuerna o la barra unos instantes antes), `V.Sombra suave`
y el equipo con volumen (el banco con su cara de arriba y sus patas de atrás).
La repetición tira rápido (38 %), aguanta y baja lento; el tronco acompaña el
tirón (sube apenas). Va en los videos nuevos de ahora en adelante.

**Tor 3D** (`tor3d.jsx`, `window.TOR3D`; pedido del autor: "que siga siendo
Tor, pero mejorado"): el mismo Tor con volumen, dibujado con three.js r149
(`three.min.js` del CDN de cdnjs, cargado en `reels.html`; `grabar.js` lo
sirve igual que React). Sombreado plano de dos tonos, contorno negro grueso
(casco invertido), short gris, el músculo que trabaja en amarillo (o rojo
en el error) y mancuernas con agarre neutro. Las proporciones copian al Tor
dibujado (pedido del autor: "que se parezca más al original"): cabeza de
huevo chica (~15 % del alto) con orejas en C, ojos de punto, nariz de rayita
y sonrisa chica, sin cejas; cuello visible, torso en V con cintura angosta,
brazos con la rayita gris del bíceps, short hasta medio muslo y la U de las
rodillas. El sombreado es casi plano (el blanco apenas se apaga). El esqueleto se
calcula como en `B.Perfil` (tobillos fijos, rodillas y codos por IK) con
`bisagra`, `rodillas`, `remo`, `balanceo`, `respira` y `cabeza`; la cámara
gira alrededor de Tor (`az` 0 de frente, 90 de costado, 180 de espaldas; `el`,
`dist`, `y`, `dz`) y las tomas se encadenan como en `V.Camara` (dos llaves
casi pegadas = corte). `TOR3D.proyectar(vista, 'dorsalI' | 'manoD' | [x,y,z])`
da el punto en el lienzo para poner encima los rótulos, X, vistos, flechas,
`V.Halo` y `V.Destellos` en SVG. `remo-mancuernas-3d.jsx` es la referencia
(su `escena3d` arma cámara en mano, estela de la mancuerna, golpe de las X y
rótulos): error con balanceo, colocación de costado, ejecución con corte a
primer plano, bajada lenta, giro a la espalda para los músculos, error contra
corrección y un giro completo alrededor de Tor antes de la acción y el cierre.
En el navegador sin GPU (el exportador) cada cuadro tarda ~0,5 s: se dibuja al doble
de resolución (2160x3840) y se achica, para que los bordes salgan nítidos
(`TOR3D_SS = 1` en la página vuelve al tamaño simple). Las mancuernas fantasma están
apagadas (`SIN_FANTASMAS`) y el temblor va en la cámara 3D: correr la imagen con CSS la
volvía borrosa (pedido del autor: "más nítido").

**Acabados del Tor 3D (prueba, noviembre de 2026):** `window.TOR3D_ACABADO` antes de
dibujar elige el sombreado: `'plano'` (el de los reels, por defecto), `'cel'` (dibujo 2D
pro: sombra marcada y un brillo duro en el músculo que trabaja) o `'arcilla'` (3D de
estudio: sombreado suave, bordes que se oscurecen y brillo de vinilo en el músculo). El
músculo encendido toma una sombra dorada más cálida en los dos nuevos. `ropa.short:
'caqui'` es un color de prueba fuera de la paleta de cinco (propuesta para el autor).
`tor-hoja.html?acabado=cel&short=caqui` arma la hoja de modelo para comparar.

**Look vivo (prueba, diciembre de 2026;** pedido del autor: "colores vivos, más fluido, sin perder el estilo
de Tor", a partir de la fábrica de YouTube de Adrián Sáenz y de un video de motion graphics): se enciende con
`window.TOR3D_LOOK = 'vivo'`, `reels.html?look=vivo` o `node herramientas/grabar.js <id> ... --look vivo`; sin
eso todo queda como siempre. Lo que cambia:

- **Luz:** los mismos dos tonos de Tor, con la luz principal apenas cálida, la sombra que se tiñe de violeta
  (el cielo la llena) y dos luces de contorno en los personajes (cálida del lado de la luz, violeta del
  otro); los escenarios no llevan contorno de color (`rimK` 0). El gimnasio tiene paredes cálidas, piso de
  goma con tono y el charco de luz más dorado.
- **Postproducción** (`crearPost` en `tor3d.jsx`, three.js puro: la escena en una textura y tres pasos):
  desenfoque de lente del fondo (empieza detrás de la figura más lejana que sigue la cámara, así todo Tor
  queda nítido; más fuerte en los primeros planos; solo mezcla píxeles del fondo, el contorno no se corre),
  resplandor de lo brillante con color (neones, ventanas, el músculo encendido; el blanco de Tor no) y
  etalonado (más saturación y contraste, sombras frías y luces cálidas, viñeta solo con escenario).
  `window.TOR3D_POST = { dof, bloom, vineta, apagado }` lo ajusta para probar; `vista.post: false` lo apaga.
- **Cámara en ráfagas** (plano secuencia): en cada línea la cámara da un tirón corto (arranca rápido y frena en
  ~9 cuadros: se corre de costado y se aleja un poco) y después empuja lento hacia Tor el resto de la línea.

Es la excepción de "sin degradados" del look vivo (como el halo del estilo fluido): solo si el autor la aprueba
pasa a ser el look por defecto.

**Correcciones del autor al avatar 3D** (siguen valiendo para todo lo nuevo):

- **El avatar nunca se sale del cuadro.** `E3.escena` mide la escena en 25 momentos y
  aleja o corre la cámara (suavizado, sin "respirar") para que el cuerpo entero quede en
  la zona libre: debajo del sello, sin tocar los rótulos (se miden de verdad, estén donde
  estén), ni las `piezas` 2D fijas, ni lo que la escena declare en `ocupa: [[x0, y0, x1,
  y1]]` (un termómetro, una grilla, la tabla nutricional). `zona: [x0, y0, x1, y1]`
  reemplaza la zona (por ejemplo, para dejar lugar a un contador). Las barras entran
  enteras (sus discos), y `vista.encuadreExtra: [[x, y, z, r]]` suma puntos que también
  tienen que verse (el tope de una repetición). Una figura que se va caminando a
  propósito lleva `encuadre: false` y la cámara se queda quieta. Las X y los vistos se
  corren solos si caen encima del avatar. Una pieza 2D que va encima del avatar a
  propósito lleva `libre: true`.
- **No atraviesa nada.** Las manos y los codos se empujan fuera del torso, la cabeza, los
  muslos y las canillas (con mancuernas, con el margen del disco); `_libre: true` en la
  pose lo apaga (manos apoyadas en el piso, como en la plancha). Si un disco tapa la
  cara, se cambia el ángulo de la cámara (sentadillas con barra: desde atrás o de frente).
- **Cuerpo:** trapecios marcados, hombros más chicos, six pack, la V de los oblicuos y
  tetillas (Tor). Los glúteos son parte del short o de la calza (un solo volumen con dos
  lóbulos, sin bolas sueltas) y se pintan desde el shader cuando trabajan. La novia:
  cintura más fina, caderas anchas que bajan redondas a los muslos, glúteos redondos con
  la raya del medio, busto en el top; siempre deportiva y con buen gusto.

**El estilo 3D es el de ahora en adelante** (pedido del autor: "rehacé los
videos con ese estilo"). Los videos rehechos llevan el mismo id con `-3d` y el
mismo guion que el original; el original 2D sigue en el repo. **Solo se entregan
los 3D** (pedido del autor: "no los mandes 2D, solo 3D a partir de ahora"): si un
video que manda a sincronizar no tiene versión 3D, primero se arma el `-3d` y
después se sincroniza. Cuando Víctor graba con otras palabras, el `vo` del `-3d`
se pasa a su manera de decirlo (así el reparto de la voz encuentra cada oración).

- **Pose general** (`TOR3D.esqueleto(pose, quien)`): todo en el mundo (y arriba,
  piso en 0, Tor mira a +z): `cadera`, `tronco` [inclina, gira, ladea] (90 boca
  abajo, -90 boca arriba), `cabeza` [mira arriba, gira, ladea], `manoI/D` y
  `pieI/D` (tobillos), `codoI/D` y `rodillaI/D` (hacia donde doblan, en el marco
  del cuerpo [afuera, arriba, adelante]), `hombros { sube, junta }`, `pies`
  (punta abajo +) y `panza` 0..1. Se dan los extremos; codos y rodillas salen
  por IK, asi que la profundidad sale sola (sentado, acostado, de rodillas).
- **Figuras** (`vista.figuras`): `{ quien: 'tor' | 'novia', pose, musc, cara, ropa,
  pesas: 'neutro' | 'prono' | [x, y, z] (el eje de la mancuerna) | { I, D } (una por
  mano, como el curl alternado; `null` deja esa mano libre, como en el remo serrucho),
  fantasmas, oculto }`. Musculos: pecho, abdomen,
  oblicuos, dorsal, romboides, trapecio (atras y la bajada del cuello), lumbar,
  deltoides, biceps, triceps, gluteos, cuadriceps, isquios, gemelos, con
  `true`/'rojo'/'gris'/'claro' y `brillo`. Caras: los ojos, bocas, cejas, color,
  mejillas y nariz roja del Tor 2D (ver la cabecera de `tor3d.jsx`). Ropa:
  `{ camiseta, mangas, short }` con nombres de color. La novia: pelo negro con
  cola de caballo, top amarillo y calzas grises.
- **Objetos** (`vista.objetos`, cada uno `{ tipo, ... }`): mancuerna, barra, ez,
  banco (con `respaldo { ang, largo }`), colchoneta, polea (`alto`, `fin`,
  `agarre` o `manos` para la cuerda en V), barraFija, paralelas, rueda, rodillo
  (con `pivote`: la palanca de extension/femoral), smith, prensa, y la
  escenografia: farol, jarra, balde, cama (`manta`), sofa, manta, nevera
  (`abre`), tacho (`abre`), celular, helado, vape, paquete y brazo; y la máquina de
  abducción `abductora` (`alto`, `respaldo`, `rodillas` y `pies` de la figura: las
  almohadillas van solas por afuera de las rodillas).
- **E3.escena** arma la escena: `tomas` (camara que gira), `vista(T, f, t)`,
  `lienzo(T, f, t, pr, info)` (SVG encima: `pr(que, i)` proyecta un punto de la
  figura i, `'m:pecho'` el centro de un musculo), `encima`, `piezas` (los iconos
  2D de `N`/`P`/`MU` en pantalla, como en `PL`), `mal`, `bien`, `golpes`, `r1`,
  `r2` y `sobreRot` (encima de los rótulos: la X que tacha el rótulo de un mito;
  `encima` queda debajo de ellos). Ayudas: `E3.poseFlex`, `E3.poseNovia`, `E3.Flecha`, `E3.Guia`,
  `E3.brilla` (V.Halo y destellos sobre musculos), `E3.contador`,
  `E3.fantasmas`, y el top 3: `E3.gancho({ musculo, musc, brillo, figura })` y
  `E3.ejercicio({ n, r1, r2, brillo, tomas, vista(T, f, k, kEn) })`.
- **Rotulos pulidos** (`E3.Rot`, pedido del autor): negro con punta, Barlow
  Semi Condensed 800 (cargada en `reels.html`), ancho medido de verdad, sombra
  dura de color (`tono`: amarillo por defecto, 'rojo' en los errores, 'verde'
  en la correccion, 'gris'), la palabra entre asteriscos en amarillo
  (`'REMA AL *ABDOMEN*'`) y entrada abriendose de izquierda a derecha. La
  pregunta de `accion` no lleva asteriscos (la dibuja `MARCA`).
- En vertical, un cuerpo acostado es ancho: para flexiones, banca o prensa,
  camaras en diagonal (az 40-70) y `dist` 6-8; para que Tor quede mas abajo en
  pantalla se SUBE `y` de la camara.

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

**Colaboraciones con otros creadores** (pedido del autor, noviembre de 2026: llevar gente a Tor
con creadores del nicho). Cada creador tiene su avatar en el mismo estilo que Tor; el primero es
**Passa** (`quien: 'passa'` en las figuras de TOR3D): el cuerpo de Tor con el copete y el jopo
oscuros, cejas gruesas, **sin barba ni bigote** (pedido de Passa), musculosa y short negros (su
ropa por defecto), guantes oscuros y la medalla amarilla con la P, como su logo; en 2D es
`TOR.Passa` (el Tor de frente con su pelo, cejas, musculosa, guantes y medalla). Su saludo: "¿Qué la Kentucky, mi
gente? Aquí les saluda el Passa". `tor-passa.jsx` es la referencia: plano secuencia con dos
personajes y **dos voces** — cada escena dice quién habla (`habla: 'passa'`), `voz.py` usa la
referencia de cada uno (`--voces passa=~/.torvick/voz/passa.wav:0.8`, el número es la
expresividad), guarda el volumen de cada voz por separado (`envs` en `voces/<id>.js`) y la boca de
cada uno se mueve solo con la suya (`ex.abreDe('passa')` en `vista`); `hablantes: { tor: { nombre,
color }, passa: {...} }` pone el nombre del que habla arriba de los subtítulos y su color en la
palabra que suena. `PRONUNCIA` en `voz.py` dice cómo se pronuncia lo que se escribe distinto
(Kentucky, Passa, BCAA); el subtítulo usa el texto del guion. **La voz clonada de otra persona es
solo con su permiso**: el video de muestra es un borrador para que el creador vea la idea; se
publica con su voz clonada solo si él lo aprueba (y marcado como hecho con IA), o se graba con
las voces reales y se sincroniza.

**El Dr. Emmanuel** (diciembre de 2026, propuesta de colaboración con un médico amigo de Víctor: lesiones
deportivas y urgencias; **es médico general**, nunca "médico de lesiones deportivas": en pantalla va "médico general"
y "experiencia en trauma deportivo", como él pidió): `quien: 'emmanuel'` en las figuras de TOR3D es el cuerpo de Tor con pelo corto
oscuro con volumen arriba y mechones en la frente, gafas de marco grueso, bigote fino y candado, y su ropa
por defecto (como él pidió: **pijama médica negra, sin bata**): `ropa: { camiseta: 'negro', pijama: true,
pantalon: 'negro' }` (la pijama con cuello en V, bolsillo y mangas cortas, y el pantalón largo; `pijama`
y `pantalon` solo existen en él), el estetoscopio gris al cuello, el pin rojo de la cruz en el pecho y el
reloj negro en la muñeca izquierda. `estetoscopio: false` y `gafas: false` en la figura los sacan. En 2D es
`TOR.Emmanuel` (el Tor de frente con su pelo, gafas, pijama, pantalón y estetoscopio), listo para
`colabora.Figura`. Su hoja de modelo: `tor-hoja.html?quien=emmanuel` (frente, 3/4 explicando, perfil, y
con Tor agarrándose la rodilla). La propuesta (avatar + 8 ideas con su estudio + "El VAR del Doc", una
sección fija: Tor se lesiona, el doctor congela y repite en cámara lenta el mecanismo, qué hacer y cómo
prevenirlo) **no va a git** hasta que él apruebe (el repositorio es público), y lo mismo su arroba y su
foto. Su voz, la real (graba sus líneas y se sincronizan como en `tor-passa.jsx`); clonada solo con su
permiso y marcada como hecha con IA.

**El primer video con él: `rodilla-doc.jsx`** (¿te tronó la rodilla?, el tema que eligió; diciembre de 2026). El gancho
arranca con la acción y la voz llega después: una escena con `antes: 1.25` (segundos de silencio antes de su línea;
`voz.py` lo respeta) deja ver a Tor con el balón entre conos, el frenazo y el ¡POP! antes del grito. El doctor entra
pidiendo el VAR: la jugada se rebobina y se repite en cámara lenta (`tiempoJugada` pasa el tiempo del video a segundos de
la jugada: en vivo, rebobinada, lenta por tramos con las palabras y de vuelta al vivo) mientras la cámara gira alrededor;
después, ping-pong de preguntas de Tor y respuestas con su estudio (Koga 2010, Boden 2000, Cimino 2010, Mayo Clinic,
Webster y Hewett 2018, Maniar y col. 2022), con el estudio al pie de cada tarjeta para no tapar a los personajes. El
borrador tuvo la voz clonada de Víctor y una voz sintética genérica para el doctor; **la versión final va con las voces
reales de los dos** (diciembre de 2026: cada uno grabó sus líneas por separado y se juntaron con `sincronizar.py --solo`
y `dialogo.py`, que también respeta `antes`). El doctor reescribió sus cuatro respuestas largas (más técnicas: el valgo
con el fémur que gira, el pop con la rodilla que se hincha en 2 a 4 horas porque el ligamento sangra, salir de la cancha
con hielo, pierna en alto, vendaje y resonancia, y la prevención con glúteos e isquios como "el freno natural"); el `vo`
es lo que dijo cada uno, palabra por palabra, y las tarjetas acompañan cada frase (la sospecha del cruzado con su
ALERTA ROJA, los primeros auxilios, la prevención; Tor intenta pararse y no puede, el hielo y el vendaje en la rodilla, el
Tor de la próxima temporada salta y gira para mostrar los glúteos). Su arroba queda vacía en `colabora` hasta que la
apruebe. Piezas nuevas: el escenario `'cancha'` (el pasto del
parque con el círculo central y la línea de cal, dos arcos y árboles) y los objetos `balon` (`p` es el centro, a 0,11 del
piso; rueda con `inclina` y `giro`, `s` lo hace aparecer) y `cono`.

**Las voces reales de una colaboración** (`tor-passa.jsx` ya va así, noviembre de 2026): cada uno
graba sus líneas por separado y en cualquier orden (Edgar mandó además un audio releyendo una parte:
se pega dentro del suyo donde va). Tres pasos:

```
python3 herramientas/sincronizar.py tor-passa tor.m4a   out-tor   --plan --solo tor   --clips clips-tor
python3 herramientas/sincronizar.py tor-passa passa.wav out-passa --plan --solo passa --clips clips-passa
python3 herramientas/dialogo.py tor-passa guion.json tor=clips-tor passa=clips-passa --salida videos/tor-passa-voz.wav
python3 herramientas/voz.py tor-passa --pista videos/tor-passa-voz.wav --tiempos <los de dialogo.py> \
        --oidas videos/tor-passa-voz.palabras.json
```

`--solo` deja en blanco las líneas del otro (cada grabación busca solo las suyas) y `--clips` guarda
la toma elegida de cada escena con sus palabras y su tiempo; `guion.json` es el de `grabar.js
<id> --solo-guion` (dice quién habla). `dialogo.py` lleva cada voz a -19 dBFS (una sola ganancia
por persona, la voz no se toca), pone cada toma en su escena con un respiro corto y un fundido de
12 ms en las puntas, y avisa si una toma empieza o termina con sonido fuerte (palabra cortada).
`--oidas` le pasa a `voz.py` los tiempos de cada palabra de la transcripción original: con ruido de
fondo whisper no oye todo y los subtítulos se adelantaban. **El `vo` de cada escena es lo que dice
de verdad** (los subtítulos son literales): si no se entiende una frase, se transcribe ese tramo
solo y se compara con otro reconocedor (`voz.py` usa whisper de transformers; `transcribir.py`,
parakeet + whisper de sherpa); "¿Cómo así que...?" se oía "con lo así que". Si el reconocedor
corre una palabra (la ubica antes de que suene, o la estira sobre un silencio), se corrige su
tiempo en el JSON de la transcripción y se vuelve a cortar: así se recuperaron el "Bueno," de Tor y
el "vez? ¡Che!" de Passa. Antes de grabar conviene transcribir la pista armada y comparar escena por
escena con el guion. Lo que uno no grabó a propósito (Víctor no leyó "compártele este video a un
amigo que consume BCAA") no va en el `vo`, pero la escena de acción sigue con su animación.

**La plantilla de las colaboraciones:** `colabora: { titulo: ['PASSA', 'TRAINER'], arroba:
'@passa_trainer', redes: ['instagram', 'tiktok'], Figura }` en `REELS.registrar` (o en `PS.video`)
pone al invitado en 2D junto a Tor en la escena de acción (los dos sacando bíceps) y cambia el
cierre por `MARCA.EscMarcaColab`: tres filas con Torvick (foto, YouTube, Instagram, TikTok y
@eltorvick), Entrena con Tor (Instagram y TikTok) y el invitado (su avatar 2D, su nombre, sus redes
y su arroba), y "SÍGUENOS PARA MÁS". `Figura` es el componente 2D del invitado (por defecto
`TOR.Passa`); para un creador nuevo se hace su avatar 3D (`quien`), su versión 2D y se llena
`colabora`. Solo los videos de colaboración llevan `colabora`; los demás siguen con su cierre.
En `tor-passa.jsx` además acompañan lo que se dice: el "¡CÁLLATE!" de la interrupción, un
marcador TOR : PASSA arriba a la derecha que suma un punto cuando alguien gana un argumento, y
globos de historieta ("!" de Tor enojado, "¿?" de Passa ofendido).

**APOCALIPSIS FIT, la serie de zombis con Passa** (pedido del autor, diciembre de 2026: "un mundo
postapocalíptico con zombies, Passa y Tor sobreviviendo", lo absurdo y divertido con educación fitness).
Tres capítulos en plano secuencia de 60 s como máximo, cada uno con un tema núcleo y su estudio:
`zombis-1.jsx` CORRE (resistencia: base aeróbica y los intervalos 4x4 de Helgerud 2007; en la calle con
autos), `zombis-2.jsx` LEVANTA (fuerza: bisagra de cadera, lanzar, el agarre de Leong 2015 y qué comer en
el fin del mundo; en el súper abandonado) y `zombis-3.jsx` APUNTA (agilidad y coordinación: el zigzag, los
esguinces de tobillo de Hübscher 2010, apuntar-respirar-disparar, saltar un muro y cómo entrenarlo; en el
gimnasio abandonado). Las reglas de la serie:

- **Suspenso de serie y el público decide:** cada capítulo termina en un cliffhanger con `ZB.Decide` (la
  meta de likes, o comentar una palabra: ABRIR o HUIR) y el siguiente abre con `ZB.Anterior` ("en el
  capítulo anterior" + lo que ganó). Por eso el 2 y el 3 salen en **dos versiones** del mismo archivo
  (`variante 'a'` / `'b'`, ids `zombis-2` / `zombis-2b`): misma voz (`voz: 'zombis-2'`) y misma animación,
  solo cambia esa tarjeta; se sube la que corresponda a lo que pasó. Cuando ya se sabe lo que decidió el
  público, el capítulo se reescribe para eso y queda una sola versión (el 2, desde la versión 3).
- **Ganchos que rompen el molde:** un zombi que golpea la pantalla desde adentro, un zombi haciendo press de
  banca, la flecha que le da a la cámara (`Grieta`: el vidrio roto en un punto fijo de la pantalla; un punto
  3D cerca de la cámara se mueve con el temblor). La cuarta pared, siempre que se pueda.
- **Sin sangre:** el zombi que cae se deshace en polvo verde (`ZB.Deshace`); las armas son de caricatura
  (la ballesta y su virote). Passa sigue sin barba; mordido se pone verde (`cara.color` verde) y le salen
  los ojos en espiral.
- **Zombis** (`quien: 'zombi'` en TOR3D: piel verde, un ojo grande y otro chico, boca torcida con dos
  dientes, ropa rota de `ZB.ROPA`): `TOR3D.zombi(fase, { x, z, largo, ataque, lado })` es la caminata
  (brazos adelante, cabeza caída, bamboleo) y `ZB.zombi(x, z, ang, fase, o)` la gira hacia `ang`. En el
  capítulo 3, `zp` suma `embiste` (se lanza contra el que pasa), `estira` (por encima del muro), `agacha`
  y `muerde`. Los zombis van con `encuadre: false` (la cámara sigue a Tor y a Passa) y no atraviesan a
  nadie: esperan en su lugar hasta que la escena los manda.
- **Objetos nuevos:** `auto` (`color`, `ladea`: la rueda pinchada, `roto`), `bidon` (`inclina`, `ladea`,
  `giro`: para lanzarlo), `estanteria` (`cae` 0..1), `lata` (`'atun'` o `'alta'`), `ballesta` (`de` la
  culata, `a` la punta, `cargada`), `virote` (`p`, `dir`), `muro` (`ancho` x `alto`, 0,3 de grueso) y
  `cajon` (el cajón pliométrico). Una barra que se suelta en el piso lleva `encuadre: false` (si no, el
  encuadre automático aleja la cámara para que entren sus discos).
- **Escenarios abandonados:** `{ tipo: 'gym', abandonado: true }` (oscuro, ventanas tapiadas, neones rotos,
  espejo roto; `ZB.Parpadeo` es la luz que falla) y `{ tipo: 'super', abandonado: true }` (neveras apagadas
  y la puerta del almacén, de donde sale el golpe del final del 2).
- **Capítulo 1, versión 2** (diciembre de 2026, correcciones de Edgar: "más intercambio, más líneas técnicas para
  lo que yo hablo"): 14 líneas en ping-pong; Passa explica la técnica (aguantar el ritmo, las mitocondrias y los
  capilares con Holloszy y Coyle 1984 y Andersen y Henriksson 1977, el 4 x 4 y la semana) y Tor ancla los datos y
  le sigue el chiste. Se graba con las voces reales de los dos (el guion está en el Drive); `voces/zombis-1.js` se
  borró (tenía la voz clonada vieja) y vuelve a armarse con esa grabación. Edgar pidió además, para el capítulo 2,
  la parte de comida: proteína para no perder músculo, carbohidratos para la energía, grasas como reserva y que Tor
  mencione su video anterior de nutrición.
- **Capítulo 2, versión 3** (diciembre de 2026, con las notas de Edgar; el capítulo 1 llegó a los 50 likes): 17
  líneas en tres tomas con `cortes`. (1) La calle: sigue donde terminó el 1, Tor arriba del muro sube a Passa de la
  mano ("¡llegamos a los cincuenta likes!", el corazón que cuenta de 47 a 50 y el confeti) y saltan al otro lado
  (`subeMuro` y `salto`, aparte de `trepa`, que es para la estantería de 2,13 m). (2) El súper: el gancho de la
  estantería con la espalda redonda, la bisagra de cadera con el bidón y su lanzamiento, el **pollo asado** (en vez
  del atún, pedido de Edgar: "consume proteína para que no pierdas músculo") que Passa le tira a Tor y de pasada
  tumba a un zombi, Longland 2016, la horda, el agarre con Leong 2015 (tres íconos dibujados), carbohidratos y
  grasas (4 y 9 kcal/g) y Tor que manda a sus videos de grasas y carbohidratos (dos portadas). (3) El escombro:
  un bloque del techo atrapa a Tor; Passa se coloca con la misma bisagra y, en "empujo con las piernas", **la
  imagen se congela** (la vista y la cámara se quedan en ese instante: `quieto(T)` y la deriva deshecha; todo el
  3D en gris con un `div` `mixBlendMode: 'saturation'` al comienzo de `encima`, las tarjetas y los subtítulos en
  color encima) y vota el público: 60 likes y Passa lo levanta. Objetos nuevos: `pollo` (dorado, con los huesitos
  de los muslos; `p` es la base) y `escombro` (bloque de concreto con pedazos, varillas y grietas: `ancho`, `alto`,
  `fondo`). Con `cortes`, el fundido de poses de `vistaSuave` ya no cruza un corte (otra toma, otro lugar).
- **Las voces:** borrador con las voces clonadas de los dos (`voz.py ... --voces passa=...`); se publica
  así solo con el permiso de Edgar y marcado como hecho con IA, o se graba con las voces reales y se
  sincroniza (como `tor-passa.jsx`).

**Top 3 por músculo** (formato de `biceps-top3.jsx`, ~16 s con la acción y
el cierre): `TOP3.gancho({ musculo, fig, figura, tomas })` (el músculo
encendido, "TOP 3 <MÚSCULO>", "SEGÚN LA CIENCIA" y el 3) y
`TOP3.ejercicio({ n, fig, centro, foco, zoom, dibujo(T, s, k, extra), musculo(g),
r1, r2 })`: una repetición con estela, `k` 0 = estirado (el inicio) .. 1 =
contraído, brillo en el músculo al estirar y chispa al contraer.
`TOP3.Ella` es la novia de Tor de perfil sobre cualquier pose de `B.Perfil`;
`TOP3.atras`/`adelante` dan el punto del músculo de un lado del segmento.
Las figuras con máquina no se copian: los reels de cada ejercicio las exportan
en **`window.PIEZAS`** (`remoBajo`, `tricepsFrances`, `tricepsPolea`,
`abdominalPolea`, `smith`, `prensa`, `sillaExtensora`, `fondos`, `gluteos`:
`{ pose, Maquina, Figura… }`); por eso los `*-top3.js` van al final de
`reels.html`, después de esos reels.

**Escena de acción (comenta, comparte, guarda):** con `accion` en
`REELS.registrar` (`true` o `{ dur, pregunta, vo }`) `reel.jsx` suma, justo
antes del cierre, `MARCA.EscAccion`: arriba la pregunta (`pregunta`, por
defecto "¿ESTÁS DE ACUERDO?"), Tor sacando bíceps y abajo tres botones
(comentar, compartir, guardar) que una mano toca en orden; cada toque suena
(`pop`, y el guardar con el "tin"), al compartir sale un avión de papel que
vuela hasta un amigo (se pinta de amarillo con su visto) y al guardar el
marcador se llena. Va en todos los videos nuevos (pedido del autor).

**Pantalla dividida (comparaciones):** `novato-avanzado.jsx` y
`calistenia-gym.jsx` arman cada escena con un `duelo({...})` local sobre
`PL.escena2`: dos Tors (`tor` acepta una lista), uno por mitad (centros x 270
y 810), con ropa distinta (`ropa`) y un ícono propio sobre la cabeza, la
línea del medio y el VS de `PL.versus(T, f, op)` (en `lienzo`), las piezas de
cada lado arriba y el visto para quien gana el tema. Los rótulos pueden ir a
un costado (`r1.x`).

**La novia de Tor** (`novia.jsx`, para el público femenino): de frente,
`<NOVIA.Novia s pose k parpadeo boca />` (pelo negro largo, top amarillo,
calzas grises; poses `'abajo'`, `'cadera'`, `'saludo'`, `'flex'`); de perfil,
`NOVIA.perfil(g, T, { glu })` devuelve las capas `fondo` (cola de caballo que
cuelga con la gravedad), `agarre` (top deportivo y glúteo más redondo, en
amarillo con `glu`) y `encima` (pelo y pestañas) para sumar a un `B.Perfil`
(ver `Ella` en `gluteos.jsx`). Siempre deportiva y con buen gusto.

**Temas sensibles:** en `porno.jsx` el gancho no muestra nada sexual (ni
erección ni movimientos): TikTok e Instagram bajan o castigan los videos que
muestran o sugieren estimulación sexual aunque sean animados. Se cuenta con
Tor de noche en la cama, el dorso del celular y un globo "18+".

**La fórmula que más se comparte** (pedido del autor, por cómo funcionó el
de la marihuana): un tema tabú o un vicio, Tor en un estado ridículo y fácil
de reconocer, las razones con evidencia y un cierre de parodia; se manda con
un "jajaja, este eres tú". `cerveza.jsx` (borracho en el farol, el vómito en
el balde, "¿la última?" "¡no, gracias!"), `ex.jsx` (llorando en el sofá con
helado; apaga el celular y se va a entrenar), `gta6.jsx` (viciado; "Lucía no
es real", misiones del día), `vape.jsx` (la nube que lo tapa; al tacho) y
`chatarra.jsx` (las 2 AM visto desde adentro de la nevera). Reglas:

- El gancho dice la frase del autor ("Deja de tomar cerveza") y la escena de
  acción pregunta a quién mandárselo (`accion.pregunta`).
- **No exagerar la evidencia**: en `vape.jsx` no se dice que sea peor que el
  cigarro (probablemente es menos tóxico que fumar); sí que engancha igual o
  más y que ninguno es sano. Las cifras llevan su estudio en la cabecera.
- **Nada explícito** (ni sexual ni asqueroso de más): el vómito es un chorro
  amarillo de caricatura y el chiste de "Lucía" y "el club" es un personaje
  que camina y un cartel de neón.
- **Juegos y marcas:** se nombran (GTA 6) pero no se copia su logo, su arte
  ni sus personajes; lo que se ve en la tele es un dibujo genérico propio.

**Caras de Tor** (`B.Frente`, `TOR.Tor` y el `tor` de `PL`): `ojos`
`'borracho'` (cada ojo para un lado), `'espiral'` (hipnotizado), `'corazon'`,
`'grandes'`, `'llanto'` (> <), `'x'` y `'rojos'`; `boca` `'abierta'`, `'o'`,
`'ondulada'` (mareo), `'llena'` (cachetes inflados) y `'dientes'`; `gesto`
`{ cejas: 'enojo' | 'triste' | 'alzadas', cara: { color, v } (verde de
náuseas, rojo de rabia, amarillo de la luz de una pantalla), mejillas,
nariz: 'roja', mirada, giroOjos, latido, giro, boca, pupila }`; y `panza`
0..1 (la barriga que crece). En `PL`, `giro` inclina a todo Tor desde los
pies (el tambaleo del borracho) y `detras(T, f)` dibuja detrás de él.

**Escenografía** (`muebles.jsx`, `window.MU`): en coordenadas de Tor
`MU.cama()`, `MU.manta()`, `MU.sofa()`, `MU.mantaSofa()`, `MU.balde(c,
nivel)` y la pose `MU.poseSentado()` (de frente, sentado: la cadera baja 250);
piezas sueltas `MU.Farol`, `MU.Tacho`, `MU.Tele` (con `children` para la
pantalla), `MU.Despertador` (`hora`, `gira`, `suena`), `MU.Mesita` y
`MU.Ventana`. Sonidos nuevos de `audio.py` (sintetizados): `hipo`, `eructo`,
`vomito`, `llanto`, `sirena`, `crunch` y `tos`.

**Tor disfrazado:** `ropa` en `B.Frente`, `TOR.Tor` y el `tor` de `PL`
(`{ camiseta, cuello, short, numero, colorNumero, escudo, mangas }`) le pone
una camiseta de color con cuello y puños, el número en el pecho (blanco o
`colorNumero`), el short de color, el escudo `'cruz'` (Inglaterra) y, con
`mangas: false`, una musculosa de básquet; siempre con la paleta de cinco.
`ojos: 'rojos'` le pone los ojos rojos y entrecerrados (marihuana).
`cristiano.jsx` lo viste con la de Portugal y termina con el festejo
"¡siuuu!"; `kane.jsx` con la de Inglaterra (y los rivales van como
camisetas, `N.ICONOS.camiseta`, con `rayas` para el Barcelona); `lebron.jsx`
con una musculosa blanca y, con Bronny, la amarilla de los Lakers, y cierra
con la tiza al aire y la tribuna. Los sonidos especiales son tipos de
`herramientas/audio.py`, sintetizados (sin grabaciones ajenas): `siu`
(Cristiano) y `publico` (la tribuna); `grabar.js` deja sonar, además de las
X y los vistos, los efectos que una escena marca a propósito con
`sonido()` (`siu`, `publico`, `golpe`, `whoosh`, `campana`, `pop`).

Íconos para los videos con Tor en `N.ICONOS`: fútbol (`balon` con `giro`,
`arco`, `copa`, `mundo`, `balonOro`, `camiseta`), básquet (`basket` con
`giro`, `aro`, `corona`, `anillo`, `billete`), salud (`bareto` con
`encendido`, `pulmones` con `humo`, `persona` con `color`, `receta`) y
suplementos (`bote` con `color` en la etiqueta, `cuchara` con `lleno`,
`rinones` con `color`, `bateria` con `p`, `vaso` con `p`, `cabeza` con pelo,
`brote`) y vicios (`jarra` con `p`, `lata`, `vape`, `cajetilla`, `helado`,
`control`, `panuelos`, `corazonRoto` con `k`, `estrella` con `on`, `fuego`;
en `N.COMIDA`, `pizza`, `gaseosa` y `dona`). `PL.escena2` acepta además `encima(T, f)` (encima de los rótulos:
la X que tacha el rótulo de un mito), `fondo(g, T, f)` en cada Tor (detrás
de él, como la cabecera de una cama), `x`/`y` animados y `PL.alBiceps(g, p,
'gota')` (agua que entra al músculo).
Efectos de `V` para darles más vida: `V.Estela` (la figura con su estela de
movimiento: en las ejecuciones de los ejercicios), `V.Humo`, `V.Polvo` (la
tiza), `V.Confeti` (festejos) y `V.Ondas` (ruido, la tribuna). En los
ejercicios nuevos (`sentadilla-maquina.jsx`, `prensa-piernas.jsx`) los
errores van con una sola figura grande que pasa de mal a bien (X que se
retira con `hasta`, luego el visto) y la ejecución lleva un contador de
repeticiones (`B.Cuenta` en `encima`).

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


**Formato corto:** 30 a 35 s *con* el cierre
de 3 s; la retención de Shorts/Reels está en 20-25 s, así que nada
redundante. Siete escenas de 2,5 a 5,5 s: Gancho, Posición, Ejecución,
Músculos, Error 1, Error 2, Cierre. Los cinco primeros videos (face pull a
dominadas) son más largos, del formato anterior (hasta 60 s).

- **Gancho:** la voz dice "Estás haciendo mal tu/tus <ejercicio>". En
  pantalla **no** va ese texto: solo el ejercicio mal hecho (vibrando,
  músculo en rojo), dos `Mal` (X rojas, cada una con su sonido de error)
  y el rótulo con el nombre del ejercicio.
- **`Mal`** (X que vibra) y **`Bien`** (visto que se dibuja) registran
  solos su sonido: "error" y "tin". Usarlos siempre en vez de
  `P.Tacha`/`P.Visto` sueltos, así el video exportado suena sincronizado.
  `sonido(tipo, segundo)` marca otro efecto a mano.
- Cada escena tiene su `vo` (la línea de locución). Se escribe para leerse
  a ~3 palabras por segundo dentro de la duración de la escena.

Entre escena y escena `reel.jsx` hace un empuje corto (0,36 s) que suena
como un "whoosh"; no hace falta hacer transiciones a mano.

**Zonas que tapan las apps:** el sello ocupa arriba a la izquierda
(y 140-215), así que los rótulos van de y 230 para abajo. Abajo de y 1560
y el borde derecho entre y 1000-1700 los tapan el texto y los botones de
Instagram/TikTok: ahí no va nada importante.

**Calzar el video con la voz grabada:** cambiá la duración de cada escena
hasta que coincida con lo que dura esa frase en tu grabación. Como todas
las escenas usan `f(fracción)`, la coreografía se estira sola. Para que
el cambio quede fijo, pasá los números a `ESCENAS` en el `.jsx` del video.

**Exportar:** `reels.html#<id>/render` muestra solo el lienzo a 1080x1920,
sin controles, y deja `window.REEL` (`seek`, `setPlaying`, `total`,
`cues`, `guion`) para grabar cuadro por cuadro con un navegador
automatizado. Eso hace la herramienta de escritorio:

```
node herramientas/grabar.js <id> [carpeta]   # por defecto ./videos (ignorada por git)
```

Graba por tramos de 10 s en `<carpeta>/<id>.trozos/` (cada tramo con los efectos que marcó): si
la máquina se reinicia a mitad de la grabación, la misma orden sigue desde el último tramo
terminado (cambiar los tiempos o la pista empieza de cero). Deja `<id>.mp4` (video + los sonidos de las X y los vistos, sin música,
listo para ponerle la voz), `<id>-guion.txt` (cada línea de voz con su
tramo de tiempo) y `<id>-cues.json`. Con `--con-musica` deja además
`<id>-con-musica.mp4` con la música original sintetizada por
`herramientas/audio.py` (sin derechos de terceros). Necesita Node, Playwright, ffmpeg y
python3 con numpy. Sin eso, grabá la pantalla con el reel en reproducción.

**Videos de nutrición:** mismo formato corto, misma música y sonidos, y
el protagonista es **Tor**, el avatar de la marca (`TOR.Tor`: la figura
de frente de `B.Frente` con `flex` 0..1 para la pose de doble bíceps y
`boca` `'sonrisa'`/`'triste'`). Las piezas de comida están en `window.N`.
El gancho sigue la misma idea que en ejercicios —señalar el error del que
mira— adaptada: "Estás comiendo poca proteína." (en pantalla, Tor triste,
un medidor en rojo y las X). Escenas de `proteinas.jsx`: Gancho, Qué es,
Para qué, Fuentes, Cuánta, Ejemplo (con números concretos), Cierre. Los
números del libro van en rótulos (`1,6 A 2,2 G`) o en `B.Cuenta`.

Los videos con Tor nuevos se escriben con **`PL.escena({...})`**
(`plantillas.jsx`): cada escena es un objeto con `tor` (uno o varios),
`piezas` (cualquier pieza de `P`, `N` o `B` con su posición y su
`cuando`), `lienzo` (flechas y líneas), `mal`, `bien`, `r1` y `r2`; los
tiempos son fracciones y la plantilla aplica pop, respiración y sonidos.
`PL.grilla` arma la escena de fuentes (comida en platos, cada una cuando
la voz la nombra). `hierro.jsx` es la referencia. Ganchos usados, todos
"error del que mira": "Estás ignorando el hierro", "Estás evitando las
grasas", "Estás comiendo pocos carbohidratos", "Estás olvidando los
minerales", "Estás entrenando sin un objetivo claro".

**Identidad:** `identidad.html` (doble clic) muestra la foto de perfil de
Tor (amarilla y negra) y las portadas de historias destacadas, en el orden
sugerido para el perfil (diciembre de 2026): Ejercicios (mancuerna), Nutrición
(manzana), Top 3 (podio), Mitos (matraz: lo que dice la ciencia), Calistenia
(colgado de la barra), Suplementos (shaker), Hábitos (calendario con vistos y una
X), ¿Y si...? (globo con la pregunta), Biomecánica (el brazo con el ángulo del
codo), Descanso (luna), Humor (Tor muerto de risa: 7 tipos, la sátira, la canción, ¿qué prefieres?),
Apocalipsis (el zombi de la serie Apocalipsis Fit), Guías (libro) y Colabs (Tor y un invitado). El nombre de
cada una está en `IDENTIDAD.NOMBRES`; la vista previa muestra la cabecera de
@entrenacontor con la bio propuesta. `node herramientas/imagenes.js` las
exporta a `identidad/` en 1080x1080 (perfil y destacadas cuadradas) y
1080x1920 (destacadas para subir como historia).

Código de color en estos videos (misma paleta de cinco):
`YEL` músculo principal, trayectoria, guía · `GRY` músculo secundario,
cable flojo, short · `RED` error (y el trapecio cuando se encogen los
hombros) · `GRN` lo correcto: visto, flechas de corrección.

Las piezas de `window.B` son reutilizables para cualquier ejercicio:

```js
// cuerpo.jsx
B.Espalda   // posterior: codo, rot, enc, ret, piernas | brazos:'arriba' + sube (dominadas,
            // manos fijas con anclaManos) | cuerpoEntero, rodillas | musc{dp,inf,rm,tra,rom,dor,rM,trapRojo}
B.Estacion  // lateral con polea: p, rot, paso, tension, poleaY, carga, cable, suelta
B.Cuenta    // anillo que se vacía con un número adentro (n, p)
B.FlechaS B.Arco B.Puntos B.Anillo   // overlays SVG que van dentro de children
// perfil.jsx
B.Perfil    // perfil articulado (mira a la izquierda); pose = puntos explícitos
B.posePerfil.depie / sentadilla / acostado / banco / colgado / mezclar / mover / girar
// frente.jsx
B.Frente    // de frente o cenital (acostado visto de arriba)
B.poseFrente.depie / sumo / bancaArriba / mezclar
// equipo.jsx: cada uno suelto o en versión G para dibujar dentro de un cuerpo
B.Mancuerna B.Banco B.Barra B.Colchoneta  (+ MancuernaG, BancoG, BarraG, ColchonetaG, SombraG, PisoG)
B.BarraLibreG   // barra olímpica con discos: vista 'lado' (el disco, en la mano) o 'frente'
B.geoEspalda B.geoEstacion B.geoPerfil B.geoFrente   // las mismas coordenadas, sin dibujar
```

Los cuerpos reciben `fondo`, `children` (y `agarre`/`medio` los nuevos) como
función `(g) => <g>…</g>`: `g` trae las articulaciones en coordenadas del
viewBox, así las flechas, guías y mancuernas siguen al cuerpo. Músculos:
`musc` amarillo (principal), `muscGris` gris (secundario), `muscRojo` rojo
(error) en `B.Perfil` y `B.Frente`.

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

## El estilo arena — `hyrox.jsx` (diciembre de 2026)

Pedido del autor: "analiza esta animación e imítala de ahora en adelante, y mejora la fluidez del 3D", a partir de un
video que hizo con ChatGPT con su voz (Tor recorre las 8 estaciones de un HYROX). **De aquí en adelante los videos
nuevos de ejercicios y deportes van con este estilo**; `hyrox.jsx` es la referencia. Lo que se tomó del video:

- **Tomas cortas con cortes** (2 o 3 por línea de voz) con `cortes` de `PS.video`: cada toma empuja lento o gira un
  poco alrededor de Tor (la cámara va de `c0` a `c1` dentro de la toma), con su golpe de zoom al entrar; nunca un
  plano quieto. Se cambia de ángulo cuando cambia la frase (de costado, de frente, de tres cuartos por detrás).
- **El HUD de la competencia**, todo propio (el logo y el arte de HYROX no se copian, la marca solo se nombra): el
  marcador arriba a la derecha (`HYROX INDIVIDUAL n / 8` con sus 8 segmentos que se llenan), la etiqueta de la
  estación (el número en su caja amarilla y el nombre en el rótulo negro con punta, en y 250) y la ficha con la
  distancia debajo (y 356; en los wall balls cuenta `N / 100`). Rótulos de transición: "OTRO *KILÓMETRO*",
  "*ÚLTIMO* KILÓMETRO", "*8 DE 8* ¡META!" con confeti (el confeti va debajo del rótulo).
- **Subtítulos** de 2 a 4 palabras con la clave en amarillo (y la de riesgo en rojo), los del plano secuencia.
- **Tor sin camiseta, con muñequeras amarillas** (`munequeras: true` en la figura) y cara decidida (cejas de enojo, los
  dientes cuando se cansa, sudor desde la estación 6); el músculo que trabaja encendido con `V.Halo`.
- **El escenario arena** (`escenario: { tipo: 'arena', piso, avance }` en TOR3D): un pabellón con público en las
  gradas (siluetas de colores), vallas con chevrones, la banda amarilla y negra de peligro, el techo con luces y el
  piso de la estación (`piso`: `'cesped'` el trineo y el farmer, `'pista'` los burpees, `'azul'` SkiErg y remo,
  `'violeta'` las zancadas, `'oscuro'` los wall balls y la meta) y `'pasillo'` (el kilómetro de carrera: muros bajos
  con chevrones, columnas de luz amarilla, pórticos y la ciudad al atardecer detrás). Tor se queda en el origen y el
  pabellón corre debajo de él con `avance` (metros recorridos: cada pose tiene su función de avance, como `avCorrer`);
  el lado de la valla que queda entre la cámara y Tor se esconde solo.
- **El equipo de HYROX** (objetos de TOR3D): `skierg` (`manos`: los cables van de las poleas a las manos), `trineo`
  (los postes para empujar; con `giro: 180` y la `cuerda` para el Sled Pull), `cuerda` (`puntos`: un tubo que pasa por
  ellos; en el Sled Pull los últimos puntos son el rollo en el piso), `remoErg` (`asiento`, `mango`), `kettlebell` (`p` = el asa, `s` la agranda; se
  usa con 1,3 para que se lea), `saco` (el saco de arena en los hombros, con asas amarillas), `balonMed` y `diana` (el
  blanco de los wall balls a 3 m).

**Lo que se mejoró: la fluidez del 3D** (desenfoque de movimiento). `node herramientas/grabar.js <id> ... --fluido`
pone `window.TOR3D_MB = { fps, obturador: 0.5, max: 8, px: 2.5 }` y cada cuadro promedia varios instantes dentro de
medio cuadro (el obturador de 180° del cine): mide cuánto se mueven en pantalla la cabeza, la cadera, las manos, los
codos, las rodillas, los tobillos y unos puntos fijos del escenario (el giro de la cámara) y toma una muestra cada
2,5 px, hasta 8 (lo quieto sigue con una sola: cuesta lo mismo que antes). Cada muestra se dibuja encima de las
anteriores con opacidad 1/(k+1) (el promedio exacto, sin anillos de color). Las muestras nunca cruzan un corte
(`limite` de la toma) y los rótulos, el HUD y los subtítulos quedan nítidos (son 2D, encima). Lo hace
`TOR3D.Lienzo` con `vistaEn(t)` (la vista en cualquier instante; `PS.video` se la pasa sola). Es la idea que dio la
prueba de Remotion, sin Remotion. Costo: unas dos horas y media para 75 s a 60 cuadros (el look vivo con el
desenfoque, el doble).

**La voz de la referencia** (la de Víctor): se separó de la música del video de ChatGPT con UVR (la música no se
usa), se cortó a lo que dice, se le dio un respiro antes del "Sígueme" y se sincronizó con `voz.py --pista ...
--tiempos ... --oidas` (las palabras de la transcripción con su tiempo, corregidas a mano: Hyrox, SkiErg, Sandbag
Lunges...). Ni el video de referencia ni su audio van a git.

**Las láminas del e-book de HYROX** (diciembre de 2026, la guía "Cómo prepararte para un HYROX" vive en
`ebooks/privado/hyrox-guia/`, fuera de git): salen de este mismo reel. `window.CAPAS_FUERA = true` le saca el HUD,
los subtítulos, el halo y el toque, y `window.HYROX_SIN_ARENA = true` deja a Tor y su equipo sobre blanco
(`escenario: false`; `PS.video` ahora respeta `escenario: false` en vez de poner el gimnasio). Se captura solo el
`<canvas>` de `reels.html#hyrox/render` en el instante de cada estación y se recorta lo blanco.

**El e-book del Ironman** (diciembre de 2026, "Cómo prepararte para un IRONMAN", 33 hojas como el de HYROX): vive en
`ebooks/privado/ironman-guia/ironman.html` (fuera de git) y sale con `node herramientas/ebook.js
ebooks/privado/ironman-guia/ironman.html ebooks/pdf/guia-ironman.pdf`. Seis partes (entender la carrera, tu punto de
partida, las tres disciplinas, combustible y cuerpo, el plan de 24 semanas con cinco bloques y descargas cada 4, y el
día), las reglas del reglamento IRONMAN 2026 y unos 30 estudios. Sus fotos (`img/`) son cuadros del reel del Ironman
que el autor hizo con ChatGPT en el estilo de Tor: van a color dentro de un marco (`.foto-esc`), no con multiply. Se
presenta como guía independiente, sin relación con IRONMAN ni con The IRONMAN Group.

**El e-book de Garmin** (diciembre de 2026, "Cómo elegir tu Garmin según tu deporte", 26 hojas, mismo estilo): vive en
`ebooks/privado/garmin-guia/garmin.html` (fuera de git) y sale con `node herramientas/ebook.js
ebooks/privado/garmin-guia/garmin.html ebooks/pdf/guia-garmin.pdf`. Nace del reel viral de Garmin del autor y trae todos sus
modelos y los demás de hoy (Forerunner, vívoactive, Venu, fēnix, Enduro, Instinct, tactix, Descent, Approach, MARQ, CIRQA y
Edge): el test de 1 minuto, una hoja por deporte, pantalla, batería (lo que dijo el reel, revisado con los manuales), qué tan
preciso es (11 estudios), la banda de pecho, Connect+, la tabla de todos los modelos y los primeros 14 días. Las marcas son
OFICIAL (manual o comunicado de Garmin), EVIDENCIA (estudio) y CONSEJO (opinión). Precios: los sugeridos de lanzamiento en
EE. UU.; baterías: las de los manuales. Sus fotos (`img/`) son cuadros del reel del autor sin los rótulos (sin primeros planos
del reloj con su marca). Una asesora de Garmin la revisa antes de venderla; es una guía independiente, sin aval de Garmin.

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

## Landing de la tienda — `tienda/`

**La estrategia de ventas** (pedido del autor, noviembre de 2026), en tres pasos:

1. **Regalo** para los seguidores más fieles: la edición regalo de *Los 7 errores*
   (`7-errores-regalo.pdf`, con dedicatoria y una hoja más al final con 4 preguntas: qué
   aprendiste, qué te confundió, qué aplicaste, qué necesitas). Sus respuestas mejoran
   el producto y los textos; un comentario solo se publica con su permiso.
2. **Producto de entrada: la guía de 24 hojas** (diciembre de 2026: se amplió de 12 a 24 para
   que valga más; una sola versión, no dos), vendida con contenido y anuncios que llevan a
   `tienda/7-errores.html`. **Precio de lanzamiento US$3,99 hasta el 7 de enero de 2027 (se alargó el 17 de diciembre, antes de que terminara, para cubrir el lanzamiento del 1 de enero);
   desde el 8 de enero, US$6,99** (`ENLACES.lanzamiento`). Tiene que valer por sí sola: el
   test, una hoja de "manos a la obra" por error, el plan de 4 semanas y el registro.
3. **Producto siguiente: la Rutina para principiantes** (12 semanas). **Su precio no se
   publica por ahora** (pedido del autor): quien compra la guía tiene un **descuento especial**
   en la próxima compra (`ENLACES.compradores`). Se ofrece al final del PDF, en la página de
   gracias y en el seguimiento por correo (solo a quien aceptó recibirlo).

Reglas de la oferta (el autor pidió "decir que cuesta 6,99 y que el lanzamiento es 3,99" con un
contador): se hace **de verdad**, no como truco. El US$6,99 es el precio que la guía va a tener
de verdad desde el 8 de enero, y la página lo dice así ("Precio normal US$6,99 desde el 8 de
enero"); el contador cuenta hasta esa misma fecha, igual para todos (nunca uno que se reinicia
por visitante); al pasar la fecha, `tienda.js` esconde todo lo del lanzamiento (`[data-lanza]`) y
los botones dicen el precio normal solos. **Ese día hay que subir el precio en Hotmart.** Para
alargar el lanzamiento, se cambia la fecha antes de que termine, nunca después. Nada de "antes
US$X" ni ahorros inventados (un precio de referencia falso es publicidad engañosa: en Colombia lo
sanciona la SIC). El código del cupón de comprador va solo en el PDF (las páginas son públicas).
Ya no hay "guía gratis" en ninguna página pública.

**Configuración común: `tienda/enlaces.js`** (lo único que se llena antes de publicar):
`sitio`, `checkout.errores` y `checkout.rutinas` (links de pago de Hotmart), `precios`
(lo que dicen los botones, el PDF y Tor), `lanzamiento` (`errores: { hasta, despues }`: la fecha
del fin del precio de lanzamiento y el precio que sigue; `TIENDA.precio()` lo aplica solo),
`compradores` (`cupon`: el código de Hotmart del descuento de comprador, que el PDF dice en su
última hoja; vacío = pedirlo por mensaje directo con la palabra DESCUENTO), `redes`, `formulario`
(herramienta de correo),
`referidos` y `medicion` (`metaPixel`, `tiktokPixel`, `cloudflare`; vacíos = no se carga
nada). **`tienda/tienda.js`** lo aplica en las tres páginas: cada `[data-producto]` lleva
al pago con el origen de la visita (`sck` = `ref-<código>` del referido, o
`<utm_source>-<utm_campaign>` del anuncio, o el `data-pagina` del `<body>`; más los `utm_*`
tal cual) — **Hotmart no acepta `_` en `sck`**; `data-sin-link` es a dónde va el botón
mientras no haya link; `[data-precio]` toma su texto de `precios`; y `TIENDA.evento()`
manda `ViewContent`, `InitiateCheckout`, `Lead` y eventos propios a los píxeles. La
compra (`Purchase`) se mide con la integración de píxel de Hotmart, no desde estas
páginas. Las muestras de `tienda/img/errores/` son la portada y hojas reales del PDF de venta,
**borrosas** (`borrosa-03/05/07/11/13/19/21.jpg`: el test, arma tu plan, la doble progresión, la
proteína, el sueño, las semanas 2 a 4 y el registro); ninguna hoja nítida de la guía paga va en la
tienda (el repositorio es público). Si cambia la guía, se regeneran con `node herramientas/ebook.js
ebooks/7-errores.html --hojas <carpeta>` y `ffmpeg -i hoja-XX.png -vf "scale=46:-2:flags=area,
scale=760:-2:flags=bicubic,gblur=sigma=4" -q:v 4 borrosa-XX.jpg` (la portada, nítida, a 520 px).

**`7-errores.html`** (anuncios): un solo producto, sin menú y **sin spoilers** (pedido del autor,
diciembre de 2026: "ya estás dando las respuestas"): la página no dice cuáles son los 7 errores ni
cómo se arreglan. Promesa, señales que el lector reconoce (lo que siente, no la causa), **el test de
30 segundos** (7 preguntas de sí o no; cada respuesta enciende su carta bloqueada, solo "#n" y el
candado, **sin pista** (pedido del autor), y LO COMETES / VAS BIEN; al final "Cometes N de 7" con el
botón de compra), las hojas reales **borrosas** con el sello "Se desbloquea con la guía" y **sin pie de
foto**, la semana 1 y la checklist con las tareas tapadas, tres datos con su estudio que nombran el
error solo por su número ("evidencia científica", no "estudios", en los títulos), la caja de compra
(garantía de 7 días), quién está detrás, preguntas y una barra de compra fija en el celular. El precio
de lanzamiento va con "Precio normal US$6,99 desde el 8 de enero" y **un contador** (días, horas,
minutos y segundos) en la portada y en la compra, y en la barra fija; todo eso es `[data-lanza]`. Se
dice "barriga", no "panza".
**`gracias-7-errores.html`** (la página de agradecimiento externa de Hotmart; con
`?estado=pendiente` para PSE/Efecty): dónde llega la guía, el permiso para el
seguimiento por correo (casilla obligatoria) y la rutina como paso siguiente (sin precio, con el
descuento de comprador).

**Publicada en Netlify** (diciembre de 2026): el proyecto `entrenacontor` del equipo de Víctor sirve la
carpeta `tienda/` tal cual en **https://www.entrenacontor.com/** (`ENLACES.sitio`; el dominio ya está
conectado y entrenacontor.com y entrenacontor.netlify.app llevan ahí). Para volver a publicar,
se copia `tienda/` a una carpeta aparte con un `netlify.toml` (`publish = "."`) y se usa la operación
deploy-site del conector de Netlify (el comando que da corre con `NODE_USE_ENV_PROXY=1` detrás del proxy).
Las vistas previas que no son producción piden iniciar sesión en Netlify; la producción es pública. Si
cambia el dominio, se cambia `sitio` y se vuelve a exportar el PDF (su link a la rutina sale de ahí).

`tienda/index.html` es una página estática (sin React ni compilación) para el
link de la bio. En la portada Tor saluda (cuadros `tor-saludo-a/b/c`), pregunta
el objetivo y el nivel, recomienda una guía y hace un **tour** de 4 pasos por
esa tarjeta hasta el botón de compra (`PRODUCTOS` en el script; el botón
"¿Te ayudo?" lo vuelve a llamar). Después: un teléfono con 3 reels, "la biomecánica de cada
ejercicio, explicada fácil" (pedido del autor: la palabra clave **biomecánica**), en **Tor 3D** (por
defecto) o **Tor dibujado** (`tienda/video/<id>-3d.*` y `<id>.*`, 540x960 sin audio; los 3D salen de
`videos/<id>-3d-voz.mp4`), antes/después (`comp-sin`/`comp-con`),
el pack con los libros en un carrusel que se arrastra (cada uno con su valor),
las guías con portadas dibujadas en CSS, **referidos** (cada quien crea su
link `?ref=código`; el código viaja al checkout de Hotmart como `sck=ref-código` y el
cupón de 25 % se manda a mano), los consejos por correo (con casilla de permiso), la
**calculadora** (calorías, proteína, carbohidratos y grasa según peso y objetivo; pedido del autor:
no la misma comida tres veces): el día se reparte en **desayuno, almuerzo, cena y 0 a 2 meriendas**
(`REPARTO`), cada una con **su menú** (`TIEMPOS`: huevos, yogur, avena y pan en el desayuno; pollo,
carne, pescado, legumbres, arroz y papa en el almuerzo y la cena; yogur, fruta y frutos secos en la
merienda), su plato y sus porciones, y abajo "Tu día completo" con todas; quién está
detrás, la garantía, preguntas y cierre. La palabra "gym" no se usa (pedido
del autor): se dice ejercicio o entrenar. Misma identidad que los videos (blanco, trazo INK, paleta de cinco,
Archivo Black + Barlow Semi Condensed, rótulos negros con punta, sombras
duras). Los dibujos de `tienda/img/` son SVG exportados de `TOR.Tor`,
`NOVIA.Novia` y las piezas de `N`/`P`: si cambia Tor, hay que volver a
exportarlos. Los cobros van por Hotmart: cada botón toma su link de
`ENLACES.checkout` (en `enlaces.js`); sin link, lleva a su sección. No poner
testimonios ni cifras de ventas inventadas.

**Modo piloto** (`<body class="piloto">`, el estado actual): solo se ven los dos
pasos: **1, la guía de los 7 errores** (`#p-errores`, con su portada real, una hoja borrosa y "Hacer
el test", que lleva a `7-errores.html#test`) y **2, la Rutina para principiantes** (`#p-rutinas`, con
`img/muestra-rutina.jpg`, el equipo que hace falta y, **en vez del precio**, el descuento para quien
compró la guía). El pack y las demás guías siguen en el HTML con la
clase `catalogo` (ocultas); sacar `piloto` del `<body>` las vuelve a mostrar.
En el piloto, Tor recomienda primero la guía de los 7 errores a todos (pedido del autor: es el
producto que se empuja) y la rutina como paso 2; los referidos piden seguir a @entrenacontor y dan un
cupón de 25 % para la rutina o la próxima guía. Los videos van en MP4 y WebM (el script elige
el que el navegador reproduce) con un botón de play si no arrancan solos; las
kcal de la calculadora salen de sumar los macros. Las páginas legales
(`privacidad.html`, `terminos.html`, `reembolsos.html`, estilo en `legal.css`)
son textos base: falta un correo de contacto del responsable.

## E-books — `ebooks/`

Cada e-book es un HTML con una `<section class="pagina">` por hoja A4 y el
estilo común de `ebooks/ebook.css` (misma identidad: blanco, trazo INK, paleta
de cinco, rótulos con punta, cajas con sombra dura, "Tor dice", cajas de
estudio). `node herramientas/ebook.js <archivo.html> [--hojas carpeta]` lo
pasa a PDF en `ebooks/pdf/` (fuera de git) y avisa si algo toca el pie.
Las figuras de los ejercicios son **láminas** sacadas de los reels con
`node herramientas/laminas.js ebooks/img id:Escena:fracción[:nombre]` (solo el
cuerpo y su máquina, sin rótulos; usar fracciones 0,3 a 0,85, no el final de la
escena). Los dibujos de Tor salen de `tienda/img/` y de `ebooks/img/eb-*.svg`.
**El repositorio es público:** la rutina (`rutina-principiantes.html`) vive en
`ebooks/privado/`, que no va a git. La guía de los 7 errores sigue en git (era gratis
y ya está en el historial); si se quiere sacar, moverla a `privado/` y guardar una
copia fuera del contenedor. **Sus dos ediciones** salen del mismo HTML:
`node herramientas/ebook.js ebooks/7-errores.html` (venta, la que se sube a Hotmart) y
`... --edicion regalo` (`7-errores-regalo.pdf`); lo de una sola edición lleva
`solo-venta` / `solo-regalo`. **La guía tiene 24 hojas** (25 la de regalo): portada, índice, el test
(hoja 3), y por cada error dos hojas, la que lo explica y su "manos a la obra" (arma tu plan, la doble
progresión con números, revisa tu técnica, tu proteína, duerme mejor, bajar grasa sin perder músculo y
tu tablero de progreso); después la semana 1 (hoja 18), las semanas 2 a 4, la checklist, el registro,
el glosario, la evidencia científica (24 estudios) y el cierre. La cabecera y el pie de cada hoja los
pone el script del final (con el número de cada hoja visible), y `<span data-ref="id">` escribe el
número de la hoja de ese id (dentro de un `.paso-t`, que es flex, el texto va envuelto en un
`<span>`). El cierre ofrece la rutina **sin precio** ("Conoce la rutina", con el link de
`tienda/enlaces.js`: `sitio` + `#p-rutinas` con `utm_source=pdf`) y el descuento de comprador
(`compradores.cupon`; sin cupón, pedirlo por mensaje directo); el exportador avisa si un link quedó
apuntando a Instagram.
Cada dato lleva su estudio en la hoja y la lista completa al final.
Los links `<a href="#id">` quedan clicables en el PDF: la rutina (17 hojas) tiene
un índice que lleva a cada hoja, "Entrena con Tor" arriba de cada hoja vuelve
al índice, y un glosario al final. Sus opciones de semana son A (6 días), B
(5 días) y C (3 días de cuerpo completo, con su propio registro); la C es la
recomendada para quien empieza de cero. El registro es por sesión (fecha y las
repeticiones de cada serie), porque la doble progresión mira todas las series.

## Videos largos de YouTube — `largo.html`

Los videos educativos de 10 a 13 minutos (masa muscular, creatina,
disciplina, concentración…). El autor manda el video **con sus cortes
finales**; el sistema pone encima textos, escenas, tarjetas y zooms
sincronizados con la voz. Todo está en **`LARGOS.md`**: el estilo, el flujo
semanal (liviano para planificar, master 4K para exportar) y la referencia
del plan. Lo esencial:

- La voz manda el tiempo: `T` es el segundo del video, no una duración de
  autor. Los tiempos del plan se sacan de la transcripción con
  `t = LARGOS.buscador(id)` → `t('frase', desde)`. Dentro de una escena sigue
  valiendo `f(fracción)` o los tiempos de `t()`; nunca segundos inventados.
- Flujo: `herramientas/transcribir.py` → `largos/<id>/plan.jsx` →
  `node compilar.js && node herramientas/revisar-largo.js <id>` →
  `largo.html#<id>` → `node herramientas/grabar-largo.js <id> [--fuente master.mp4 --4k]`
  (MP4 + .srt en `videos/`).
- El estilo parte de las animaciones **originales** de disciplina (línea de
  tinta, monigotes, dianas, barras, etiquetas negras con flechita) llevadas a
  nivel profesional: Inter Tight 900/800 + IBM Plex Mono, palabra clave en
  caja amarilla, entradas con máscara y desenfoque (ease-out exponencial),
  sombras suaves, empuje lento. **Sin emojis ni stickers** (pedido del autor:
  se veían "chafa"); el lienzo usa la paleta de cinco + blanco/papel.
- Sobre la cámara: frases clave al ritmo de la voz, titulares al costado de la
  cara, palabras gigantes **detrás de la persona** (`p.detras`, máscaras de
  `herramientas/recortar.py`), tarjetas, datos, recortes de estudios. Escenas
  con transición `latigo`, `barrido` o `zoom`, o divididas (la cámara en una
  tarjeta al costado).
- Las 2 reglas de oro valen igual: todo entra animado y todo deriva.
- La cámara tiene que estar en pantalla más de la mitad del tiempo: las
  escenas explican, pero el que conecta es el presentador.
- `largos/<id>/media/` no va a git (videos pesados y máscaras); sí van el plan
  y la transcripción. Los `.js` de `largos/` también se generan con `compilar.js`.
- `largos/disciplina/` es la reedición del video ya publicado (sin crudo):
  recrea cada animación vieja, tapa los insertos (`fuente-tramos.json`,
  `p.mantener`) y esconde las placas viejas con primeros planos. Para videos
  nuevos no hace falta.

## Pruebas con Remotion y HyperFrames — `pruebas/`

Pedido del autor (diciembre de 2026): probar si Remotion o HyperFrames "pulen mejor la animación", con un solo video
(`siete-tipos`), una versión con cada uno. Las dos usan **el mismo motor de Tor** (los `.js` compilados, copiados con
`pruebas/preparar.sh`) para el 3D, la misma voz y los mismos tiempos; lo que cambia es lo que cada uno agrega:

- **`pruebas/remotion-7-tipos/`** (Remotion 4, React 19): el motor corre dentro de la composición con `T = frame /
  fps` y `Promedio` (en `src/SieteTipos.jsx`) promedia varias muestras entre cuadro y cuadro con el `Freeze` de
  Remotion en fracciones de cuadro (desenfoque de movimiento de verdad sobre el 3D). Las muestras van por cuadro
  (`capas/muestras-7-tipos.json`, medidas del movimiento del video original: 1 en lo quieto, hasta 12 en el giro del
  gancho), porque cada muestra es un cuadro 3D entero. **No se usa `<CameraMotionBlur>` tal cual** (queda como la
  composición `SieteTiposCamara`): suma las capas con plus-lighter a opacidad 1/N, cada capa se redondea a 8 bits y en
  lo quieto el error se suma N veces, así que salen anillos de color en los degradados del gimnasio; `Promedio` pone la
  muestra k encima con opacidad 1/(k+1) (la media exacta, sin anillos, y un dibujo 3D menos por cuadro).
  `HtmlInCanvasMotionBlur` (suma en flotante) sale en blanco sin GPU: el WebGL del motor pierde el contexto. El rótulo,
  las etiquetas, los números grandes y los subtítulos se rehicieron con `spring()` (`src/Capas.jsx`) y van fuera del
  desenfoque (texto nítido). `bash render-trozos.sh` graba por tramos de 10 s (sigue donde quedó) y le pone la voz.
- **`pruebas/hyperframes-7-tipos/`** (HyperFrames 0.10.15): `index.html` lo escribe `node armar.cjs` (no se edita a
  mano). El plato 3D es el motor dibujado en el evento `hf-seek`, **una vez por cuadro** (`t = n / 60`): el desenfoque
  de movimiento de HyperFrames (`data-motion-blur="on"`) vuelve a buscar varios instantes dentro de cada cuadro y, si
  el 3D se redibujara en cada uno, la captura se pasaba de su tiempo. Ese desenfoque solo toca las capas HTML (no el
  3D). Las capas son HTML con una línea de tiempo GSAP (entradas con cola larga, palabras que entran desenfocadas,
  rebote en los números). `bash render.sh` graba a 60 cuadros (con `HYPERFRAMES_RENDER_DETACHED=1`: sin eso, si la
  terminal que la lanzó se cierra, HyperFrames la cancela con `render_cancelled_parent_exited`). El verificador marca
  dos errores que no aplican: `performance.now` y `requestAnimationFrame` existen en `motor.js` (el reloj de `Stage`)
  y en three.js, pero aquí no se ejecutan.
- **Lo que se tocó del motor** (sin cambiar nada de los videos): `window.CAPAS_FUERA` hace que `plano.jsx`
  (subtítulos), `plantilla.jsx` (rótulo del gancho) y `siete-tipos.jsx` (etiquetas y números) no dibujen sus capas 2D,
  y `window.TORVICK_FOTO` cambia la ruta de la foto del cierre (`marca.jsx`). Las dos pruebas aplican las duraciones
  de `voces/siete-tipos.js` a las escenas (como `grabar.js --tiempos`): sin eso el cierre dura 3,5 s y no los 4,48 de
  su línea.
- Lo que no va a git (`pruebas/.gitignore`): las copias del motor, las fuentes, React/three/GSAP y el audio (se
  regeneran con `preparar.sh`), y las salidas. Los videos quedan en `videos/siete-tipos-remotion.mp4` y
  `videos/siete-tipos-hyperframes.mp4`. Remotion es gratis para personas y empresas de hasta 3 personas.
- **`bash pruebas/comparar.sh`** pone las tres lado a lado (original | Remotion | HyperFrames, 540x960 cada una):
  `videos/siete-tipos-comparacion.mp4` (entero, con la voz), `siete-tipos-gancho-lento.mp4` (el giro del gancho a un
  cuarto de velocidad) y `siete-tipos-cuadros.png` (el cuadro de 1,8 s a tamaño completo). Cada versión llega con otra
  matriz de color (el original sin etiqueta, Remotion bt470bg de rango completo, HyperFrames bt709): se pasa cada una a
  RGB con la suya antes de juntarlas; si no, el verde de HyperFrames sale chillón (el archivo de HyperFrames está bien).

**Lo que dio la prueba** (diciembre de 2026, en este contenedor sin GPU):

- **Remotion sí cambia la fluidez del 3D**: en los movimientos rápidos (el giro del gancho, los paseos de la cámara de
  una estación a otra, las entradas del cierre) Tor y el gimnasio se ven con la estela de una cámara de verdad en vez
  de cuadros nítidos sueltos; en lo quieto queda igual al original. Costo: 3 h 07 min de grabación contra ~1 h del
  original (`grabar.js`), porque cada muestra es un cuadro 3D entero (el tramo del gancho, con hasta 12 muestras, tardó
  60 min solo). La mejora no viene de Remotion sino de la técnica (promediar instantes intermedios de `T`): como todo el
  motor es función de `T`, `grabar.js` podría hacer lo mismo sin Remotion.
- **HyperFrames no cambia el 3D**: su desenfoque de movimiento solo toca las capas HTML, así que Tor se ve igual que en
  el original; lo que cambia son las entradas de los textos (curvas de GSAP, palabras que entran desenfocadas). Grabó
  en 39 min (dos trabajadores en paralelo).

**La versión pulida de 7 tipos** (`siete-tipos-pulido.jsx`, diciembre de 2026): el autor mandó el 7 tipos pulido por otra
herramienta de edición (recortó nuestro video en tomas, acercó a Tor recortando la imagen y apretó la voz) y preguntó si se
podía mejorar. Se rehízo desde el 3D (Tor nítido, no un recorte): `siete-tipos.jsx` arma los dos con `SIETE_TIPOS.armar(o)`
(`armar({})` es el original, igual que antes; `o.tm` cambia los momentos con nombre y `o.tomas` las tomas). PS.video ahora
acepta **`cortes`** (con la cámara como función quieta por toma): cada toma se encuadra sola (el suavizado del encuadre no
cruza un corte), entra con un golpe de zoom (`golpeZoom`, 0,07) y empuja lento hacia Tor (`empujeToma`, después del
encuadre automático), y sin ráfagas del look vivo; sin `cortes` todo queda como antes. La versión pulida: el gancho pasa
por los siete en tomas cortas y en "y tú seguramente eres alguno de ellos" Tor levanta la vista del celular hacia la
cámara; cada tipo tiene dos tomas (cuerpo entero y, al cambiar la frase, más cerca de tres cuartos: la zona del encuadre
llega hasta y 2450, así las piernas quedan fuera del cuadro), un solo Tor por toma (sin los vecinos), el número más chico
debajo del nombre, la voz de Víctor sin "con el celular" ni "Caballero: hace lo suyo y se retira" y con las pausas
acortadas (`videos/siete-tipos-pulido-clips`, fuera de git), y se graba con `--look vivo`.

## Verificación

`prueba-piezas.html` renderiza el motor (un cuadrado que cruza el lienzo en
loop) y las 21 piezas en cuadrícula, cada una con su nombre. Revisar a ojo:
ningún trazo cortado en el borde de su `viewBox`, ninguna forma cerrada con
interior transparente, el caballo se lee como caballo y la gallina como
gallina, `P.Cerebro` con `on` en 0, 0.5 y 1 da tres estados distintos, y
`P.Medidor` cambia de color solo al variar `p`. Abajo están las piezas de
`B`: la espalda en sus estados (codos, rotación, hombros encogidos,
músculos), la estación lateral (cuerda suelta, cable flojo, tenso, tirón
completo) y la cuenta.
