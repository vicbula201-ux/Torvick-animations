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
prensa-piernas.jsx               reels de ejercicios en estilo 2 (con V.escena)
peptidos.jsx, cristiano.jsx,
kane.jsx, lebron.jsx,
marihuana.jsx                    reels con Tor en estilo 2 (con PL.escena2)
identidad.jsx/.html  foto de perfil y portadas de destacadas (PNG en identidad/)
face-pull.html    redirige a reels.html#face-pull
largo.html        videos largos de YouTube (16:9): el video con cortes + capas encima
largo.jsx         window.LARGOS: cámara, texto detrás de la persona, escenas, textos, tarjetas, CTA, sonidos
largo-iconos.jsx  LARGOS.I: íconos de línea de los largos (prueba-largos.html los muestra)
largo-plantillas.jsx  LARGOS.X: escenas armadas con datos para los largos
largos/<id>/      un video largo: plan.jsx + transcripcion.* (+ media/, fuera de git)
largos/perfil.jpg     foto de perfil del botón de suscripción
LARGOS.md         guía de estilo y flujo de los videos largos
clips.html        los shorts que salen de los largos: guion de cada uno + su cierre
clip-cierre.jsx   window.CLIPS: el cierre de esos shorts, igual al original y con
                  YouTube, Instagram, TikTok y @eltorvick
largos/<id>/clips.jsx  los shorts de un largo (guion, subtítulos del cierre, `desde`);
                  clips.md el mismo guion en texto y el estilo de esos shorts
cambio.html       P4 · Cambio Físico: videos verticales del autor hablando a cámara
cambio.jsx        window.CAMBIOS: subtítulos, DÍA N detrás de la persona, títulos,
                  números, tarjetas, listas, emojis 3D, capítulos, firma
cambio/emoji/     211 emojis 3D (Fluent Emoji de Microsoft, MIT) por nombre en español
cambios/<id>/     un video vertical: plan.jsx + transcripcion.* (+ media/, fuera de git);
                  cambios/lista.js los pone en los botones de cambio.html
CAMBIO.md         análisis de los 5 reels de referencia, estilo y flujo del P4
p5/               P5 (reviews, entrevistas, retos, divagaciones): estilo.md, la
                  guía de edición; reviews-alimentos.md, la serie de reviews (el
                  aguacate: cambios/aguacate/plan.jsx); un análisis por tipo;
                  resumen.md con lo común y lo que le falta al motor del P4
compilar.js       regenera los .js desde los .jsx
prueba-piezas.html  verificación: motor + las 21 piezas + las piezas de B
herramientas/     grabar.js (exporta MP4 con música y efectos; con --voz,
                  calzado y mezclado con la voz grabada), voz.py (encuentra
                  cada línea en la grabación), lote.js (una carpeta de voces
                  -> varios reels), audio.py (sintetiza la música y los
                  efectos), imagenes.js (exporta los PNG de identidad.html)
                  y las de los largos: transcribir.py, recortar.py,
                  revisar-largo.js, grabar-largo.js, tramos.py; cierre-clip.js
                  (le pone el cierre con la firma a un short); grabar-cambio.js
                  (graba los verticales del P4) y viejos.py (detecta subtítulos
                  y contadores quemados para reeditar); montar.py (arma el corte
                  desde las tomas en bruto, con tomas de apoyo y el HDR del iPhone
                  pasado a color normal), seguir.py (sigue un objeto del video
                  para pegarle su rotulo), tarjetas.py (una foto o un video
                  horizontal como toma de apoyo vertical: tarjeta sobre el mismo
                  material desenfocado, con zoom lento; --recorte deja por fuera
                  un texto quemado) y grafica.py (toma de apoyo con el número que
                  sube y la línea de crecimiento que se dibuja: suscriptores,
                  seguidores); no son parte de la app
trabajo/          para el autor: tablero de piezas y cómo pasar de la voz al
                  video (sin datos personales: el repositorio es público)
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
- No poner la frase del guion como texto en pantalla.
- No apilar los elementos verticalmente en las escenas del generador: ese
  formato es 16:9 horizontal (sujeto a la izquierda x 100-620, transición
  al centro x 800-1200, resultado a la derecha x 1300-1800). Los reels de
  ejercicios son la excepción: van en 1080x1920 y ahí la comparación
  mal/bien se apila arriba/abajo.
- No usar degradados, sombras internas, glassmorphism ni estética futurista.
- No usar emoji en el lienzo. (La excepción es el P4, `cambio.html`: ahí sí,
  pero solo los emojis 3D de `cambio/emoji/`, nunca los del sistema. En los
  videos del P5, tampoco, salvo un emoji chico al lado de cada opción de una
  lista, que el autor pidió en la review del aguacate.)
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
francés).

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
`giro`, `aro`, `corona`, `anillo`, `billete`) y salud (`bareto` con
`encendido`, `pulmones` con `humo`, `persona` con `color`, `receta`).
Efectos de `V` para darles más vida: `V.Estela` (la figura con su estela de
movimiento: en las ejecuciones de los ejercicios), `V.Humo`, `V.Polvo` (la
tiza), `V.Confeti` (festejos) y `V.Ondas` (ruido, la tribuna). En los
ejercicios nuevos (`sentadilla-maquina.jsx`, `prensa-piernas.jsx`) los
errores van con una sola figura grande que pasa de mal a bien (X que se
retira con `hasta`, luego el visto) y la ejecución lleva un contador de
repeticiones (`B.Cuenta` en `encima`).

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

**Calzar el video con la voz grabada (automático):** el autor graba UNA
toma por reel con todas las líneas del guion en orden (el cierre incluido)
y medio segundo de silencio entre línea y línea, y la nombra con el id del
reel (`plancha.m4a`). Después:

```
node herramientas/grabar.js plancha --voz voces/plancha.m4a   # un reel
node herramientas/lote.js voces                               # todos los de la carpeta
```

`herramientas/voz.py` busca las pausas y elige las que mejor reparten la
grabación entre las líneas según sus sílabas (programación dinámica; sin
reconocimiento de voz, sin internet, solo numpy y ffmpeg). Cada escena pasa
a durar lo que dura su línea, la escena nueva entra 0,2 s antes de que
arranque su línea, el cierre de marca nunca baja de su duración y la voz
no se toca (ni se acelera ni se corta por dentro). Como todas las escenas
usan `f(fracción)`, la coreografía se estira sola. Sale `<id>-con-voz.mp4`
(voz + X + vistos, efectos a −6 dB; `--nivel-efectos` lo cambia) y
`<id>-voz.txt`, el informe: qué tramo cayó en cada escena y avisos cuando
algo no cuadra (una línea con un ritmo muy distinto al resto, pocas pausas
claras, una escena que quedó en menos de la mitad de lo pensado). Si la
grabación casi no tiene pausas y los ritmos no cuadran, para antes de grabar
el video. `lote.js` acepta nombres con mayúsculas, tildes o espacios y avisa
si un archivo no corresponde a ningún reel. Las voces van en `voces/`
(ignorada por git: es la voz del autor y el repositorio es público).

Probado con voces sintéticas (espeak-ng) sobre los guiones de los 36 reels:
ninguna escena corrida y el peor borde a 0,15 s; detecta líneas saltadas o
repetidas. Falta probarlo con la voz real del autor.

A mano sigue funcionando como antes: en `reels.html` cambiá la duración de
cada escena hasta que coincida con la grabación. Para que quede fijo, pasá
los números a `ESCENAS` (`grabar.js --voz` los imprime al terminar).

**Exportar:** `reels.html#<id>/render` muestra solo el lienzo a 1080x1920,
sin controles, y deja `window.REEL` (`seek`, `setPlaying`, `total`,
`cues`, `guion`) para grabar cuadro por cuadro con un navegador
automatizado. `reels.html#<id>/render/2.6,6.5,…` usa esas duraciones (una
por escena, cierre incluido; si no son tantas como escenas, se ignoran):
así las pasa `grabar.js --voz`. Eso hace la herramienta de escritorio:

```
node herramientas/grabar.js <id> [carpeta]   # por defecto ./videos (ignorada por git)
```

Deja `<id>.mp4` (video + los sonidos de las X y los vistos, sin música,
listo para ponerle la voz), `<id>-guion.txt` (cada línea de voz con su
tramo de tiempo) y `<id>-cues.json`. Con `--con-musica` deja además
`<id>-con-musica.mp4` con la música original sintetizada por
`herramientas/audio.py` (sin derechos de terceros). Si el id no existe,
avisa y muestra la lista (antes grababa el primer reel sin decir nada).
Necesita Node, Playwright, ffmpeg y python3 con numpy. Sin eso, grabá la
pantalla con el reel en reproducción.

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
Tor (amarilla y negra) y las portadas de historias destacadas (entreno,
nutrición, descanso, suplementos). `node herramientas/imagenes.js` las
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

## Shorts de los videos largos — `clips.html`

Los shorts que salen de cada largo llegan hechos en **otro estilo** (ilustración
plana: contorno azul marino, el chico de camiseta naranja, círculos celestes,
subtítulos palabra por palabra en Montserrat Black con la palabra que suena en
amarillo; detalle en `largos/concentracion/clips.md`). No usan la paleta de
cinco ni el pizarrón, y llegan **sin voz** (solo efectos).

Su cierre ("mira el video completo") no traía la firma. `clip-cierre.jsx` lo
rearma igual que el original, medido cuadro a cuadro, y pone arriba la pastilla
**YouTube · Instagram · TikTok · @eltorvick**; la tarjeta lleva la miniatura del
largo (`miniatura` en el registro, o `--miniatura`) o, sin ella, un recorte de la
original. `largos/<id>/shorts.md` guarda la lista de shorts por hacer de cada largo
con su fragmento del guion. El resto del short
y el audio no se tocan:

```
node herramientas/cierre-clip.js concentracion-1 --video "Short 1 - 5 a 50 minutos.mp4" [--miniatura mini.jpg]
```

Cada short se registra en `largos/<id>/clips.jsx` con `desde` (primer cuadro del
cierre), los subtítulos del cierre con el segundo de cada palabra y el guion
completo (voz + lo que se ve), que `clips.html` muestra al lado del cierre. Los
MP4 originales no van a git: se pasan con `--video`.

## P4 · Cambio Físico — `cambio.html`

La serie vertical del cambio físico del autor ("Día 12 de cambio físico: hoy
hago el mercado…"), honesta y desde el aprendizaje, para Instagram, TikTok y
YouTube Shorts. El autor graba vertical, **corta en Premiere** y manda el corte;
encima se ponen subtítulos, palabras gigantes, números, listas, emojis y la
firma. Todo está en **`CAMBIO.md`**: el análisis de los 5 reels de referencia,
el estilo, la fórmula de un episodio, el flujo y la referencia del plan. Lo
esencial:

- Mismo mecanismo que los largos (el video manda el tiempo, `t('frase')` de la
  transcripción, máscaras de `recortar.py` para lo que va detrás), pero en
  **1080x1920** y con otro estilo: base del reel "día 302 de 365" (números
  gigantes detrás de la cabeza, tarjetas blancas) + la mecánica del reel de la
  creadora en rosa (subtítulos con la palabra que suena en caja, listas que se
  arman, capítulos en un marco sobre color, antes/ahora).
- **Blanco, amarillo y negro** (rojo y verde solo para la X/tachado y el visto).
  Inter Tight 800 (subtítulos y tarjetas), Archivo Black (lo gigante), Permanent
  Marker (notas a mano), IBM Plex Mono (etiquetas de datos).
- **Subtítulos siempre**: 1 a 3 palabras en y 1230, blancos con sombra negra
  dura, la que suena en caja amarilla con letra negra, números y `marcadas` en
  amarillo.
- **En el P4 sí van emojis** (pedido del autor): solo los 3D de
  `cambio/emoji/`, nunca los del sistema; uno a la vez, cuando se nombra la cosa.
- La firma va sola al final de todos (YouTube · Instagram · TikTok ·
  @eltorvick + "SÍGUEME PARA EL DÍA N+1"); con `serie` también el sello
  "DÍA 12 · CAMBIO FÍSICO" arriba a la izquierda.
- Audio: la voz del video a ~-14 LUFS (lo que esperan Reels/TikTok) con los
  efectos debajo; sin música salvo `--musica`.
- `cambio.html#<id>` carga sola la carpeta `cambios/<id>/`; las pruebas locales
  van en `cambios/_<algo>/` (ignoradas por git: nunca subir videos ajenos).
- **Reeditar un video viejo con edición quemada** (sin el crudo): se tapa lo
  viejo con piezas nuevas en el mismo lugar y segundo (`subs.tapar` + barra
  negra, `p.contador`, `p.tarjeta({ tapa })`, `p.suscribete({ tapa })`,
  `p.parche`); `herramientas/viejos.py` detecta los subtítulos y el contador
  viejos. Receta en `CAMBIO.md`, "Reeditar un video viejo".

```
python3 herramientas/transcribir.py cambios/<id>/media/fuente.mp4 --out cambios/<id>/transcripcion.json
node compilar.js && node herramientas/grabar-cambio.js <id> --cuadros 1,5.5,12
node herramientas/grabar-cambio.js <id> [--fuente master.mp4 --4k]
```

## P5 · Reviews, entrevistas, retos y divagaciones — `p5/`

Videos verticales del autor hablando a cámara que no son el cambio físico: una
review (un producto, una comida, un suplemento), una entrevista, un reto o una
divagación (habla de un tema). El autor graba, **corta en Premiere** y manda el
corte con la categoría; la edición se hace con el **motor del P4**
(`cambio.html`, mismo flujo y comandos). **`p5/estilo.md` es la guía que se
aplica**: la base común (subtítulos de 1-3 palabras con la palabra que suena en
la caja amarilla, la palabra o el número grande encima, golpes de zoom,
desenfoque, un efecto de sonido por cada cosa que entra) y lo que suma cada
categoría. **Sin música** (pedido del autor). **Sin emojis** (no le convencieron:
en su lugar, el nombre encima de la cosa o una pastilla con ícono). Sin memes ni
clips con derechos de terceros. Los análisis de los 25 videos de referencia están
en el resto de `p5/`; los videos de referencia no van al repositorio.

**Reviews de alimentos** (`p5/reviews-alimentos.md`): el autor manda las tomas
en bruto (a cámara + tomas de apoyo) y el guion. `montar.py` arma el corte con las
tomas de apoyo encima de la voz, ubicadas por frase (`"apoyo"` en `corte.json`);
`seguir.py` sigue los objetos; el plan usa las piezas de reviews de `cambio.jsx`:
`rotulo` (el nombre encima del objeto, que lo sigue), `tabla` (información
nutricional: cada fila se enciende cuando se dice), `barras`, `veredicto` (el
sello Torvick con la nota), `cta` con `pregunta` y `firma: { estilo: 'grande' }`;
con `sigueme: t('sígueme')` es el cierre que dice el autor a cámara (las redes y
@eltorvick entran mientras pregunta). Los planes del P5 llevan **`lectura: 2`**
(pedido del autor: «se va muy rápido», «muy saturado»): cada tarjeta se queda 2 s
después de su último dato y entra una cosa a la vez; `grabar-cambio.js <id> --plan`
muestra el horario que quedó. Con los cortes que anota `montar.py` (`t.corte()`), una
tarjeta grande y su desenfoque terminan justo antes del cambio de toma, y los
subtítulos tampoco cruzan el corte. La barra de pasos arriba se probó y no le gustó.
`cambios/aguacate/plan.jsx` es la referencia (armado sobre el guion antes de
grabar) y `cambios/_muestrario/` muestra todas las piezas (carpeta local, fuera de
git).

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
