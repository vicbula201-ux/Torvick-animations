# Pruebas con Remotion y HyperFrames

> Sacado tal cual de CLAUDE.md (diciembre de 2026) para no cargarlo en cada sesión. Las reglas generales siguen en CLAUDE.md.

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

