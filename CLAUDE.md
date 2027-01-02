# Generador de escenas animadas — estilo pizarra

App web de archivos sueltos que genera escenas animadas para video a partir
de una frase de guion. Sin bundler, sin npm, sin TypeScript; solo React UMD
y Babel standalone desde CDN.

**Cómo se abre.** Doble clic en `index.html`. Nada más. Hace falta internet
la primera vez, para que bajen React y Babel del CDN.
**Dónde está cada cosa** (el mapa completo, archivo por archivo, en `docs/mapa.md`):

```
index.html, app.jsx    el generador de escenas (16:9)
motor.js               reloj, Easing, animate, interpolate, clamp, Stage
primitivas.jsx         window.M (helpers) + window.P (piezas SVG)
cuerpo/perfil/frente/equipo.jsx   window.B: cuerpos 2D y equipo
tor.jsx, novia.jsx, muebles.jsx, nutricion.jsx, marca.jsx   Tor, la novia, MU, N, MARCA
reel.jsx, reels.html   el armazón de los reels verticales (un botón por video)
plantillas.jsx (PL), vivo.jsx (V), top3.jsx (TOP3)          estilo 2 y formatos 2D
tor3d.jsx (TOR3D), escena3d.jsx (E3)                         Tor 3D (three.js)
cine-tor / cine3d / cine-luz / cine-mundo / cine-hud.jsx      el estilo cine (CINET, CINE)
cine-tomas / cine-lugares / cine-deportes / cine-maquinas.jsx  el taller de tomas, lugares, poses y autos (CINE)
cine-montana / cine-nieve / cine-gym / cine-barra / cine-sitios.jsx  montañas, ejercicios, barra y lugares con C.kit (CINE)
cine-malecon / cine-quilla / cine-mando.jsx  el malecón de Barranquilla; comando, buceo, playa y cuartel (CINE)
cine-aire / agua / ola / arena / via / octagono / templo / selva / estadio / apalaches.jsx  los mundos de deporte (CINE)
cine-agarre.jsx, cine-andes.jsx  cómo se agarra cada cosa (lápiz, hoja, cigarro...) y el gesto de loco; llantas de verdad, nevados y la carretera en zetas (CINE)
cine-cosas.jsx  celular y portátil con una página real, libro, balanza, cama y alcoba (CINE)
cine-estilo.jsx  EL ESTILO DE TORVICK: cámara viva, cámara lenta, varias cámaras por acción, luz de costado y contraluz (CINE)
plano.jsx (PS), plantilla.jsx (PT), zombis.jsx (ZB), relojes.jsx (RJ)
<video>.jsx / <video>-3d.jsx   un archivo por video (solo escenas)
voces/<id>.js          tiempos y volumen de la voz (generado por herramientas/voz.py)
largo*.jsx, largos/, LARGOS.md   videos largos de YouTube (16:9)
tienda/, ebooks/, identidad.*, tor-hoja.*, fabrica/   tienda, e-books, imagen de marca, panel
herramientas/          grabar.js, voz.py, sincronizar.py, dialogo.py, cancion.py... (no son la app)
pruebas/               Remotion y HyperFrames (no son la app)
docs/                  la documentación detallada (ver la tabla de abajo)
```

## Qué leer según lo que vayas a hacer

Este archivo tiene solo lo que vale siempre. Antes de tocar un formato, leé su documento y abrí su archivo de
referencia (copiá su forma, no la inventes):

| Si vas a… | Leé | Referencia |
|---|---|---|
| un reel nuevo o tocar el armazón, estilo 1/2/fluido, top 3 2D, caras, ropa, escenografía, exportar | `docs/reels.md` | `face-pull.jsx`, `fondos.jsx`, `curl-mancuernas.jsx`, `plancha.jsx` (V.escena), `hierro.jsx` (PL), `remo-serrucho.jsx`, `biceps-top3.jsx` |
| Tor 3D, el look vivo, el desenfoque `--fluido`, el estilo arena (ejercicios y deportes nuevos) | `docs/3d.md` | `remo-mancuernas-3d.jsx`, `hyrox.jsx` |
| el estilo cine (Tor con volumen, luz real, paisaje: carreras y deportes al aire libre) | `docs/3d.md` (primero "El estilo de Torvick") | `ufc-3d.jsx`, `buceo-3d.jsx` (el estilo vigente); `marathon-sables.jsx`, `ultraman.jsx`, `formula-1.jsx` (con el taller); gimnasio y consejos: `que-es-peor-3d.jsx` (`C.kit`) |
| un plano secuencia, `PT.concepto`, la fábrica, la tanda de 12 ideas, la canción, relojes | `docs/plano-secuencia.md` | `pesado-liviano.jsx`, `frecuencia.jsx` |
| la voz (clonada, doblaje, sincronizar la voz de Víctor) | `docs/voz.md` | `herramientas/voz.py`, `sincronizar.py` |
| una colaboración (Passa, el Dr. Emmanuel) o APOCALIPSIS FIT | `docs/colaboraciones.md` | `tor-passa.jsx`, `rodilla-doc.jsx`, `zombis-2.jsx` |
| un tema tabú, sexual o de vicios | `docs/temas.md` | `cerveza.jsx`, `porno.jsx` |
| la tienda o la oferta | `docs/tienda.md` | `tienda/enlaces.js` |
| un e-book | `docs/ebooks.md` | `ebooks/7-errores.html` |
| un video largo de YouTube | `docs/largos.md` y `LARGOS.md` | `largos/<id>/plan.jsx` |
| Remotion o HyperFrames | `docs/pruebas.md` | `pruebas/` |

Al terminar un cambio que valga para el futuro, anotalo en el documento de `docs/` que corresponda, no aquí;
aquí solo entra una regla nueva que valga para todo.

## Reglas que valen siempre (pedidos del autor)

- **El repositorio es público.** No van a git: `ebooks/privado/`, los PDF, `videos/`, los audios y videos de
  referencia, la voz de Víctor (`~/.torvick/`), planes de negocio y finanzas, ni lo de un colaborador que no lo
  aprobó (la propuesta, la arroba y la foto del Dr. Emmanuel).
- **Solo se entregan videos 3D** (id con `-3d`); los nuevos de ejercicios y deportes van en el estilo arena.
- **El estilo de Torvick (2 de enero de 2027, aprobado por Víctor con el video de la UFC: "de ahora en adelante").** Todo
  video nuevo del estilo cine, y todo audio nuevo que mande, sale así desde la primera versión, sin que lo pida: apertura
  con un plano cada 0.6-1 s y Tor en casi todos, el primer cuadro ya en acción, un plano cada 1.5 s en promedio, la misma
  acción desde varias cámaras, cámara lenta en el impacto, luz de costado con contraluz y aire con haces, y las poses
  revisadas cuadro a cuadro. La receta: "El estilo de Torvick" en `docs/3d.md`; las piezas: `cine-estilo.jsx`; antes de
  grabar: `node herramientas/ritmo.js <id>`.
- **La firma de Torvick va en todos los videos** (sello y cierre de `reel.jsx`; no se apaga) y los nuevos llevan
  la escena de acción (`accion`).
- **Cada dato lleva su estudio** (verificado, y lo vigente: los modelos y precios cambian). No exagerar la
  evidencia; la sátira nunca presenta un chiste como dato.
- **Nada explícito** (ni sexual ni asqueroso de más): TikTok e Instagram castigan aunque sea animado.
- **Sin armas a la vista** (imagen, sonido y rótulo), aunque el tema sea militar, salvo que Víctor las pida: Instagram y Facebook son sensibles.
- **Marcas, juegos y personas:** se nombran, pero no se copia su logo, su arte, su música ni su letra.
- **La voz de Víctor no se procesa** (solo cortes y una ganancia pareja); su `vo` es lo que dijo de verdad. La voz
  clonada de otra persona es solo con su permiso, y lo publicado con voz clonada se marca como hecho con IA.
- **Zonas que tapan las apps** (1080x1920): el sello arriba a la izquierda (y 140-215), rótulos desde y 230;
  nada importante abajo de y 1560 ni en el borde derecho entre y 1000-1700.
- **La tienda:** nada de testimonios, ventas ni precios "antes" inventados; no se dice "gym" en la tienda.
- **Nunca dos voces o grabaciones a la vez** (cada una se come la máquina).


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
