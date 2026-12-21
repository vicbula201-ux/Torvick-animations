# Reels verticales: el armazón, el estilo 1, el estilo 2 y el fluido

> Sacado tal cual de CLAUDE.md (diciembre de 2026) para no cargarlo en cada sesión. Las reglas generales siguen en CLAUDE.md.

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

## Formatos y piezas de los reels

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

