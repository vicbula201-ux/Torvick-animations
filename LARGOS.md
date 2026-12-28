# Videos largos de YouTube — estilo y flujo

Los videos educativos largos (10 a 13 min, 16:9) se editan solos a partir del
video con los cortes finales: se transcribe la voz, se escribe un **plan**
(qué aparece y cuándo, anclado a las palabras que se dicen), se revisa y se
graba. Nada de línea de tiempo a mano.

```
largo.html            vista previa: el video corre y encima se ven las capas (doble clic)
largo.jsx             el motor: cámara, texto detrás de la persona, escenas, textos, tarjetas, CTA, sonidos
largo-iconos.jsx      LARGOS.I: los íconos de línea (diana, pesa, cerebro, batería…)
largo-plantillas.jsx  LARGOS.X: escenas armadas con datos (Frase, Barras, Comparar, Camino…)
prueba-largos.html    todos los íconos y las poses del monigote (doble clic)
largos/perfil.jpg     la foto de perfil del botón de suscripción
largos/<id>/
  media/fuente.mp4    el video con los cortes finales (no va a git)
  media/recorte/      máscaras de la persona para los textos detrás (generadas, no van a git)
  transcripcion.*     .json/.js/.txt con el tiempo de cada palabra (generado)
  plan.jsx            el plan de edición de ese video
herramientas/
  transcribir.py      voz -> palabras con tiempo (parakeet + whisper, sin internet)
  mirada.py           en qué ratos mira a la cámara (ver "Ritmo entre frases y mirada")
  persona.py          separa a la persona del fondo (Robust Video Matting) para p.detras
  revisar-largo.js    revisa el plan antes de grabar
  textos-largo.js     textos cortados por el borde, encimados o que duran muy poco
  grabar-largo.js     graba el MP4 final (1080p o 4K) + subtítulos .srt
  tramos.py           solo para reeditar un video que ya traía edición
  audio.py            mezcla voz + efectos (+ música opcional)
```

## Flujo semanal

1. **Grabar y cortar** (los cortes son del autor). Exportar el **master** en
   4K, 30 fps, sin textos ni música quemados. Encuadre con aire a los
   costados: los titulares van al lado de la cara. Los clips propios
   (gimnasio, b-roll) van dentro del corte; capturas de estudios y fotos, como
   archivos sueltos en `media/` (se ponen con `p.imagen` o `p.paper`).
2. **Mandar un liviano para planificar**: el mismo corte comprimido (720p o
   1080p, ~30 MB) más el guion con notas si hay algo puntual ("en
   'pestañas' va la captura del estudio"). Con eso se transcribe y se escribe
   el plan: los tiempos son los mismos que en el master porque el corte es
   el mismo.
3. `python3 herramientas/transcribir.py largos/<id>/media/fuente.mp4 --out largos/<id>/transcripcion.json`
4. Escribir `largos/<id>/plan.jsx` (receta abajo) y sumar sus dos `<script>`
   en `largo.html`.
5. `node compilar.js && node herramientas/revisar-largo.js <id>`, y luego `node herramientas/textos-largo.js <id>` (unos 4 min;
   con `desde hasta` en segundos mira solo ese rato). Lo que avise se mira con una foto.
6. Mirar `largo.html#<id>` o fotos sueltas:
   `node herramientas/grabar-largo.js <id> --cuadros 12.5,40,61`
7. **Exportar en 4K con el master**:
   `node herramientas/grabar-largo.js <id> --fuente ruta/al/master.mp4 --4k`
   → `videos/<id>.mp4` (3840×2160) + `videos/<id>.srt`. Los gráficos se
   dibujan al doble de resolución y la cámara sale del master sin pasar por el
   comprimido. Los tramos con la cámara limpia pasan directo, sin navegador.

### Entregas en 4K (el video pesado)

El adjunto de Claude Code obliga a comprimir, y eso es lo que borroneaba el
video de disciplina (llegó en 1280×720). Dos caminos:

- **Liviano + render en tu PC (recomendado).** Mandas el liviano para
  planificar; cuando el plan está, en tu computadora corres el paso 7 con el
  master. Una sola instalación: Node, ffmpeg, Python 3 con `numpy` y
  `onnxruntime`, y `npm i -g playwright && npx playwright install chromium`.
  Un video de 12 min en 4K tarda del orden de 1 a 3 h según la máquina.
- **Subir el master a Google Drive** y pasar el enlace. Hace falta que el
  entorno de Claude pueda entrar a Drive: en la configuración del entorno,
  *Network access* → agregar `drive.google.com` y
  `drive.usercontent.google.com` a *Allowed domains*. Ahí se baja el master y
  el render 4K sale de acá.

## El estilo

**La base son las animaciones originales de disciplina**: fondo claro, línea
de tinta pareja y redondeada, monigotes de palitos, dianas, barras amarillas
y grises, etiquetas negras con flechita, números de capítulo "01 | PREGUNTA",
HOY en rojo → MAÑANA en verde. Encima, lo que hace que se vea profesional
(lo que hacen Borja, Jeff Nippard, Adrián Sáenz y Adrià Solà):

- **Tipografía**: Inter Tight 900/800 con el espaciado cerrado (números y
  titulares enormes, como Borja), IBM Plex Mono para rótulos chicos
  ("CAPÍTULO 1 DE 3", "cada punto = 1 persona"). Nada de contornos gruesos ni
  sombras duras.
- **Resaltado**: la palabra clave va en **caja amarilla que se estira de
  izquierda a derecha** y el texto pasa a tinta.
- **Movimiento**: todo entra con *ease-out* exponencial (acelera y frena en
  seco), subiendo desde una línea de corte (máscara) y enfocándose desde un
  desenfoque. Las palabras entran **al ritmo de la voz**. Las líneas se
  dibujan solas. Los números cuentan. Sale rápido hacia arriba.
- **Profundidad**: sombras suaves y largas en tarjetas, fondo de papel con
  viñeta suave, empuje lento de toda la escena (nada queda quieto, sin
  rebotes de caricatura).
- **Sin emojis ni stickers.** El color sale de la paleta.

**Paleta**: tinta `#14110F`, amarillo `#FFD400` (lo clave), blanco/papel;
rojo `#E03A2F` (error, lo que daña) y verde `#16A06A` (lo correcto, el
progreso) solo de apoyo; gris `#C9C3B8` para lo secundario.

**Sobre la cámara** (el presentador es la estrella: más de la mitad del
video), de más a menos frecuente:
- `texto` (estilo `linea`): la frase clave abajo, palabra por palabra al
  ritmo de la voz, con velo oscuro suave detrás. Una cada 10-20 s de cámara.
- `titular`: texto grande al costado de la cara (Sáenz), con línea chica
  debajo y barra opcional. Para las ideas fuertes, 1 cada ~1 min.
- `detras`: **la palabra gigante detrás de la persona** (Nippard). La firma;
  4-6 por video, en los remates.
- `caja` (tinta sobre amarillo), `etiqueta` (la negra con flechita, para
  nombres y datos sobre clips), `tarjeta` (blanca flotante con título,
  número, lista o barra), `dato` (caja oscura con números grandes), `paper`
  (recorte de un estudio con la frase resaltada), `imagen`.
- Cámara: primer plano corto (`golpe`) en los remates, `empuje` lento en lo
  emotivo, blanco y negro para la ironía.

**Escenas a pantalla completa**: una idea por escena, 2 a 8 s, armada mientras
se habla (cada pieza entra cuando se la nombra). Rótulo amarillo arriba a la
izquierda (`encabezado`) cuando hace falta contexto.

**Transiciones**: `latigo` (paneo rápido con desenfoque: la de todos los
días), `barrido` (panel amarillo con filo de tinta: para abrir capítulos y
escenas importantes), `zoom` (la cámara se acerca y la escena llega desde
grande), `fundido`, `pop`, `corte`. Y la **escena dividida**
(`{ camara: 'der' }`): la cámara se achica a una tarjeta al costado y la
explicación queda al lado, sin perder la cara.

**Sonido**: whoosh (transiciones, tarjetas, titulares), pop suave (frases),
click (etiquetas), ding (vistos), error (X), golpe (capítulos, texto detrás),
click + campana (suscribirse). Sintetizado por `audio.py`; los efectos quedan
por debajo de la voz (~-19 dBFS).

## Cómo escribir el plan (receta)

1. Leer `transcripcion.txt` entero y marcar: gancho, capítulos (preguntas),
   analogías, números, citas, remates, pedidos de suscripción.
2. Capítulos → `p.capitulo`; lo que se promete al inicio → escena
   `X.Opciones` (se enciende cada punto cuando se nombra).
3. Cada explicación que se entiende mejor dibujada → una escena anclada a las
   palabras con `t()`.
4. Sobre la cámara: frases clave, 1 titular por minuto, 4-6 textos detrás,
   un cambio de encuadre cada 10-15 s.
5. Densidad de referencia para 10 min: 25-40 escenas y la cámara en pantalla
   más del 55 % del tiempo.
6. `revisar-largo.js` + fotos sueltas en los momentos clave.

## El plan

```jsx
(function (global) {
  var L = global.LARGOS, E = L.E, X = L.X, p = L.plan;
  var t = L.buscador('concentracion');      // t('frase', desde) -> segundo en que se dice

  L.registrar({
    id: 'concentracion', titulo: 'Concentración',
    video: 'largos/concentracion/media/fuente.mp4',
    plan: [
      p.texto(t('el celular') - 0.05, t('el celular') + 2, 'el celular te distrae', { marcadas: ['celular'] }),
      p.titular(t('pestañas') - 0.1, t('pestañas') + 3, '47 pestañas\nabiertas', { marcadas: ['pestañas'], sub: 'así está tu cerebro' }),
      p.detras(t('foco') - 0.05, t('foco') + 2, 'FOCO', { color: 'amarillo' }),
      p.camara(t('muy importante') - 0.1, t('muy importante') + 1.6, { zoom: 1.25, foco: [0.5, 0.4], mov: 'golpe' }),
      p.escena(30.2, 36.5, X.Fila, { con: '→', items: [
        { n: 'celular', txt: 'Notificación', c: t('notificación') },
        { n: 'cerebro', txt: 'Te distraes', c: t('distraes') }] }),
      p.paper(a, b, { fuente: 'Ward et al. · 2017', texto: '…', resaltar: '…' }),
      p.capitulo(40, 43, { n: 1, de: 3, titulo: '¿Por qué no te puedes concentrar?', corto: 'Por qué' }),
      p.cita(a, b, { texto: '…', autor: '…', rol: '…' }),
      p.escena(a, b, X.Barras, { encabezado: '…', barras: [{ v: 47, txt: '…' }, { v: 12, txt: '…', color: 'amarillo' }] }, { camara: 'der' }),
      p.suscribete(a, b),
      p.cierre(fin - 12, fin)
    ]
  });
})(window);
```

Todos los tiempos son segundos del video y conviene sacarlos de la voz con
`t('frase', desde)`: si la frase se repite, `desde` dice a partir de qué
segundo buscar. `t.fin('frase')` da el final de la frase.

### Beats (`LARGOS.plan`)

| beat | qué hace |
|---|---|
| `texto(ini, fin, txt, o)` | frase clave abajo al ritmo de la voz. `o`: `marcadas` (palabras en caja amarilla; `'qué'` con tilde no marca `'que'`; `'palabra:verde'` cambia el color de la caja), `pos`, `tam`, `color`, `voz: false` (entra toda junta, sin esperar a la voz) |
| `titular(ini, fin, txt, o)` | texto grande al costado. `lado` izq/der, `sub` (+ `cSub`: cuándo entra), `barra` (0..1), `marcadas`, `tam` |
| `caja` · `etiqueta` | tinta sobre amarillo · la negra con flechita (`dir`, `pos`) |
| `detras(ini, fin, txt, o)` | palabra gigante detrás de la persona. `color`, `x`, `y`, `tam` (**en píxeles**; sin `tam` se ajusta sola). Con la cara centrada, `y: 196` deja la palabra legible por encima de la cabeza. La cabeza tapa ~300 px: mejor palabras largas y grandes, o dos palabras con espacios de más para que la cabeza caiga en el hueco (`'¿POR   QUÉ?'`). Estilo miniatura "gritada": `fondo: 'rayos'` (el cuarto desaparece y gira un fondo de rayos rojo y amarillo; `alarma: t` lo pasa a rayos oscuros que giran rápido), `contorno: true`, `fuente: 'cond'`, `italica: true` |
| `capa(ini, fin, C, props)` | un componente propio encima de la cámara, sin escena (`K.CapaLike`, `K.CapaFlechas`, `K.CapaSello`); recibe `T`, `at` y `dur` |
| `tarjeta(ini, fin, o)` | tarjeta blanca flotante: `lado`, `etiqueta`, `titulo`, `valor` + `unidad`, `texto`, `items: [{ texto, bien, mal }]`, `barra` |
| `dato(ini, fin, o)` | caja oscura: `filas: [{ etiqueta, valor, unidad, color }]`, `lado` |
| `paper(ini, fin, o)` | recorte de un estudio: `fuente`, `texto`, `resaltar` (palabras), `pos` |
| `imagen(ini, fin, src, o)` | imagen propia: `estilo` tarjeta/completa, `ancho`, `pos`, `pie`, `resaltar: [{ x, y, w, h, c }]` |
| `camara(ini, fin, o)` | `zoom`, `foco` [x, y] 0..1, `mov` corte/suave/golpe/empuje, `bn`, `desenfoque`, `oscuro` |
| `escena(ini, fin, C, props, o)` | pantalla completa; `o.entra`/`o.sale`: latigo, barrido, zoom, fundido, pop, corte; `o.camara: 'der'/'izq'` la vuelve dividida |
| `capitulo(ini, fin, o)` | `n`, `de`, `titulo`, `corto` (rótulo de arriba), `marcadas` |
| `cita(ini, fin, o)` | `texto`, `autor`, `rol`, `marcadas`, `previa: true` (la frase entera ya está en tenue y cada palabra se entinta con la voz: no queda vacía mientras la voz presenta al autor) |
| `lista(ini, fin, o)` | `titulo`, `items: [{ texto, ico, t, check, tacha }]` |
| `suscribete(ini, fin)` · `meta(ini, fin, { desde, hasta })` · `cierre(ini, fin)` | CTA con la foto de perfil, meta de suscriptores, pantalla final |
| `sonido(t, tipo)` · `flash(t)` · `sacudida(t)` | sueltos |
| `mantener(ini, fin)` | solo al reeditar: tramo del video viejo que se deja |

Reglas automáticas (no hace falta cuidarlas a mano):
- lo de encima de la cámara termina de salir antes de que arranque la
  transición de una escena (salvo `sobreEscena: true`); si le quedan menos
  de 0,4 s, no sale y `revisar-largo.js` avisa ("texto muy corto");
- el rótulo chico de capítulo se retira antes de la escena siguiente;
- dos cosas en la misma zona no se pisan: la anterior se va justo antes;
- las plantillas muestran su primera pieza apenas terminan de entrar (una
  escena nunca entra vacía);
- **ningún encuadre cambia durante una transición**: el zoom de `p.camara` espera a que la escena tape la cámara (o ya
  está puesto cuando la destapa); los textos se van antes de que la cámara empiece a achicarse;
- **dos escenas con tarjeta seguidas** (`der`, `izq`, `pip`, en cualquier orden): la cámara viaja directo de una tarjeta a
  la otra, sin volver a crecer; el dibujo de una se funde con el de la otra;
- menos de 0,65 s de cámara entre dos escenas no se ve (una transición pisa a la otra): el motor las pega;
- el volumen final apunta a -14 LUFS con una sola ganancia pareja, sin pasar de -1 dBFS de pico: si la voz tiene picos
  altos queda más baja (los "8 hábitos" quedaron cerca de -20) y **no se comprime ni se limita**: la voz de Víctor no se
  procesa. Los efectos se bajan lo mismo (`--nivel-efectos -15` en ese video) para que no la tapen;
- antes de entregar, buscar saltos de un solo cuadro en los trozos exportados (diferencia entre cuadros mucho mayor que
  la de sus vecinos) y mirar cada uno: ahí aparecen los brillos que cambian de golpe, los clips que se pasan de su
  último plano y las fotos que se cuelan. En los clips de apoyo, revisar el primer y el último cuadro;
- `grabar-largo.js` calcula solo las máscaras que piden los `detras` (si las que hay salieron de la copia liviana,
  bórralas de `media/recorte/` antes del export: las que existen no se rehacen).

### Escenas armadas (`LARGOS.X`)

`Frase`, `Numero`, `Barras`, `Comparar`, `Fila`, `Balanza`, `Camino`,
`Progreso`, `Capas`, `Bateria`, `Pensamiento`, `Alrededor`, `Grafico`,
`Puntos`, `Opciones`, `Icono`, `Paso`, `Multitud`, `Tareas`, `Calendario`.
Las props están en la cabecera de `largo-plantillas.jsx`. Todas aceptan
`encabezado` y funcionan como escena dividida.

### Kit para escenas propias (`LARGOS.E`)

`Escena` (fondo + empuje), `Fondo`, `Pos`, `Palabras` (tipografía cinética),
`Titulo`, `Texto`, `Rot`/`Etiqueta`, `Ico`/`Icono` (íconos de línea que se
dibujan solos), `Monigote`/`Figura` (poses: depie, brazos, señala, empuja,
triste, sentado, piensa, carga, caído, camina, corre; `{ de, a, k }` mezcla
dos), `Flecha`, `Linea`, `Check`, `Tacha`, `Tachon`, `Barra`, `Num`,
`Tarjeta`, `Barras`, `Grafico`, `Puntos`, `Burbuja`, `Opciones`. Reciben `T`,
`c` (cuándo entra) y `s` (cuándo sale, opcional). Ejemplos de escenas propias:
`largos/disciplina/plan.jsx`.

### Kit documental (`LARGOS.K`, `largo-kit.jsx`)

Nació con "El rumbo del canal" (`largos/rumbo/`). Sirve para videos con clips de
apoyo, datos reales y la cara en una esquina.

- **Piezas:**
  - `K.clip(id, nombre)` y `K.Clip`: un clip de apoyo pasado a cuadros por
    `herramientas/clips.py`, sincronizado con `T`.
  - `K.Telefono` y `K.Ventana`: un clip o una imagen dentro de un teléfono o de una
    ventana de navegador.
  - `K.Curva`: una curva de datos reales con meta, banda y número en la cabeza.
  - `K.Meta`, `K.Boton` y `K.POSES` (flexiones).
- **Escenas:**
  - **Datos:** `EscCurva`, `EscMeta`, `EscVistas`, `EscRequisitos`.
  - **Clips de apoyo:** `EscTelefonos`, `EscLinea` (la línea del año con hitos que
    llevan miniatura o clip).
  - **Ideas:** `EscIgualdad`, `EscPlan`, `EscSerie`, `EscCien`, `EscEquipo`,
    `EscBalanza`, `EscBucle`, `EscSemanas`.
  - **Cierre:** `EscFinal`, la pantalla final de YouTube con la cámara en
    `camara: 'izq'`.
  - **Segunda tanda** (correcciones del autor al rumbo, diciembre de 2026):
    `EscContador` (el número del canal en rodillo, con la foto, el subrayado y una
    nota a mano), `EscTareas` (notas adhesivas que se pegan una por cosa que dice),
    `EscRedes` (capturas de perfiles enteras dentro del cuadro, con la red, la arroba
    y `resaltar`), `EscMente` (la mente que tira de la cuerda, la cuerda se corta y
    llega a sus carteles), `EscIdea` (la superproducción que se apaga y la idea
    simple que lo catapulta), `EscCiudad` (una ciudad dibujada con pin, ruta y
    corredor; dibujo propio, sin fotos de terceros), y para `p.capa`: `CapaLike`
    (el cursor da like, comparte y el avión de papel llega a un amigo),
    `CapaFlechas` (flechas gordas de miniatura) y `CapaSello`. Piezas sueltas:
    `Nota` (letra a mano, Caveat), `Sello`, `Rodillo`, `Pegatina`, `Globo`,
    `Cerebro`.

  Las props de cada una están en la cabecera de `largo-kit.jsx`.
- **Escenas divididas pegadas** (`camara: 'der'` una tras otra): la cámara no se
  mueve y el contenido de una se funde con el de la otra. El contenido de una
  dividida entra cuando la cámara ya se achicó y se va antes de que crezca (nunca
  queda dibujado encima de la cara mientras cambia de tamaño).
- **Sonidos:** cada beat suma el suyo, pero `LARGOS.cues()` los ralea (dos en
  menos de 0,14 s se juntan, y no suenan más de dos en 0,6 s, salvo los de
  `p.sonido`). En los largos el whoosh y el pop son las versiones suaves de
  `audio.py`, y `grabar-largo.js --nivel-efectos -9` los baja más.
- **Lo que el recorte no toma** (el micrófono delante de los rayos):
  `recorteExtra: [[x0, y0, x1, y1, desde, hasta]]` en `L.registrar`, en fracción
  del cuadro.
- **La cara en una esquina:** `p.escena(a, b, K.EscAlgo, props, { camara: 'pip' })`
  pone la cámara en un recuadro abajo a la derecha (x 1452-1860, y 596-1020). La
  escena recibe `pip` y se acomoda a la izquierda de ese recuadro, así que no
  dibujes nada importante ahí.

**Grabación cruda:** `herramientas/cortar.py largos/<id>/cortes.json` arma el corte
sin tocar el original. Los tramos y lo que se quita salen de `cortes.json`, y los
bordes caen entre palabras. Deja la transcripción y la voz (solo cortes y una ganancia pareja) en tiempo de
corte. Con `--video liviano` hace la copia para planificar y con `--video master`
la del export.

## Ritmo entre frases y mirada (pedidos del autor, valen para todo largo nuevo)

Víctor corrigió lo mismo 20 veces en la primera entrega de los "8 hábitos": silencios entre frases y planos suyos
mirando la pantalla. Las reglas, y lo que las cumple solo:

1. **Menos aire entre frases, sin comerse la última palabra.** En `cortes.json`, `silencios`: dentro de una toma
   `max .42 / queda .28 / antes .12`; donde se unen dos tomas (`uniones`) `max .22 / queda .18 / antes .07`, que es donde
   más se nota. Los títulos de capítulo llevan `"aire": 0.34` en su tramo. Una pausa de adentro de una frase que la deja
   "colgada" se cierra a mano con `"pegar": [[a, b]]` (segundos de la fuente; solo se aplica si ahí hay silencio).
   Después de cortar, medir: ninguna pausa de más de 0,45 s y ningún borde con voz pegada (nivel en los 100 ms de afuera).
2. **Nunca se lo ve mirando la pantalla.** Cuando lee, va solo la animación a pantalla llena: ni en la esquina ni en una
   tarjeta. `~/.torvick/py/bin/python herramientas/mirada.py` mide hacia dónde mira en cada cuadro (`media/mirada.npz`, una vez por
   grabación) y con `--ventanas largos/<id>` escribe `mirada.js`, los ratos en que mira a la cámara en el corte. **Se
   vuelve a correr cada vez que cambia el corte.**
3. **La cara se destapa cuando ya está mirando a la cámara**, y se tapa antes de que deje de mirar; ningún corte cae
   dentro de una transición. Con `mirada.js`, `largo.jsx` (`ajustarMirada`) corre las entradas y salidas, pega dos escenas
   si entre ellas quedaría menos de 1,5 s de cara y pasa a pantalla llena las tarjetas donde se va la mirada.
   En esas, la tarjeta **se asoma** en su sitio solo mientras mira a la cámara (`b.asoma`, ratos de 3,2 s o más) y el dibujo
   vuelve al centro cuando se va; `sinAsoma: true` la apaga y `sinCara: [[desde, hasta]]` la esconde cuando tapa el dibujo.
   `revisar-largo.js <id>` avisa lo que no pudo arreglar (`MIRADA …`) y con `--mirada` lista lo que movió. Un pestañeo o un
   gesto de menos de medio segundo se queda: es natural. Lo demás se tapa con una **escena nueva**, no con un texto encima.
4. Un capítulo termina en la última idea ("sostenibilidad"), no en la frase de relleno que viene después.

Una escena pensada para la esquina que se queda sola se corre al centro (215 px; `corre` en el beat lo cambia), y las
listas a pantalla llena llevan un dibujo al costado (`dibujo: (T, props) => elemento`). Si la escena ya usa el lado derecho
(un título o un rótulo pasado de x 1400), lleva `corre: 0`: al correrse, el borde corta el texto.

**Tomas de apoyo:** en `clips.json`, `"recorte": "ancho:alto:x:y"` (en píxeles del original) acerca el plano para dejar algo
afuera (la computadora en la esquina) y `"giro": 270` endereza una toma vertical. Un video grabado acostado va en un
`K.Telefono` con `horizontal`.

## Exportar a 60 cuadros, por trozos

`--fps 60` dibuja las animaciones, los zooms y las transiciones a 60 (la cámara sigue a 30, cada cuadro va dos
veces): es lo que más se nota en los látigos y los empujes. Si el original es 1080p no se exporta en 4K.
`grabar-largo.js` graba en trozos de 20 s en `<salida>/<id>.trozos/`: si se corta, la misma orden sigue donde quedó,
y para una corrección `--rehacer 340-362,910-925` graba solo esos segundos y vuelve a unir. **El color:** un JPEG se
lee siempre como BT.601 y el video HD es BT.709; la conversión va en `clips.py` y en `grabar-largo.js` (sin ella el
amarillo de la marca salía `255,203,0` y la cámara pálida). Si se agrega otro paso con JPEG, que la lleve también.

## Lo que se aprendió con "8 hábitos para perder grasa" (`largos/habitos-grasa/`)

22,8 minutos, más de 80 escenas propias repartidas en `escenas.jsx`, `escenas2.jsx`, `escenas3.jsx` y `escenas4.jsx` (el plan solo las llama).
- **Una escena nunca entra vacía**: algo de lo que se nombra ya está (en gris, punteado o a medio dibujar) cuando la
  transición termina, y se completa con la palabra. Los huecos punteados del rompecabezas y los platos vacíos salen de ahí.
- **Una escena de más de ~15 s se parte en dos con un momento de cámara** en el remate ("¿Y qué sucedió?"). La segunda
  mitad es la misma escena con la prop `desde` (el `at` original): lo que ya había entrado está puesto y no se repite.
  El título de la primera mitad no se vuelve a dibujar en la segunda.
- **Cuidado con `t('frase')` sin `desde`**: encuentra la primera vez que se dice. Una frase corriente ("que disfrutes")
  cayó cinco segundos antes; siempre con `desde` si no es única.
- **Las tomas de apoyo** entran a pantalla llena (una por capítulo, con el movimiento de `K.Clip`), con la frase clave
  encima. Lo gráfico que YouTube limita por edad (heridas) se corta en `clips.json`, no se difumina.
- **Las analogías** (la Odisea, la casa de los dos, el rompecabezas) son dibujo propio: nada de fotogramas ni personajes ajenos.
- **La sección final no lleva placa de capítulo** (lo pidió en la grabación): transición natural.

## Reeditar un video que ya tiene edición

Fue el caso de disciplina (solo estaba el video publicado, en 720p). `tramos.py`
marca en qué tramos se ve la cámara y en cuáles había un inserto; el plan tapa
cada inserto con una escena nueva y `revisar-largo.js` avisa si quedó alguno a
la vista (y si una escena dividida mostraría uno en su tarjeta). Las placas de
texto viejas sobre la cámara se esconden con un primer plano corto (zoom 1,4
con el foco arriba: con 1,3 asomaban; si la placa está más alta, 1,5-1,55). Un
tramo de cámara de menos de ~1 s entre dos escenas se tapa encadenándolas con
`corte` (si no, la cámara parpadea entre dos látigos). La música
y los efectos viejos quedan en el audio. Con el video crudo nada de esto hace
falta.

## Clips verticales (9:16) de un largo

Pedido del autor (rumbo, diciembre de 2026): sacar del largo clips para Shorts, Reels y TikTok con las
animaciones **rearmadas para vertical**, no recortadas. Tres piezas:

- **`largos/<id>/verticales.jsx`**: cada clip es `L.vertical({ id, n, nombre, titulo, tramos, gancho, claves,
  reemplazos, regiones, extra })`. `tramos` son segundos del **corte** (con `t('frase', desde)`, como el plan;
  varios tramos se pegan con un destello blanco y un golpe de zoom). El clip lee el plan del largo tal cual:
  - cada escena sube a un **panel** arriba (baja como cortina, hasta 960 de alto) y la cámara queda debajo; si no
    hay escena, la cámara llena el cuadro. `regiones: [{ en, caja: [x0, y0, x1, y1], alto, props }]` dice qué
    parte de la escena (en sus coordenadas de 1920x1080) entra en el panel, el alto máximo del panel y lo que
    cambia de la escena en vertical (`props`, encima de las del plan: `{ w: 1000 }` angosta la curva, `{ pip:
    false }` centra la tarjeta de los requisitos). Sin región, la escena entra entera (o su lado, si es dividida).
  - las frases `linea` del plan pasan a **subtítulos palabra por palabra** (Inter Tight 900, la palabra que suena
    en amarillo; `claves` pinta palabras con su caja de color y `reemplazos` junta lo que el reconocedor separó:
    `'mil 173': '1.173'`); los titulares, cajas y etiquetas van centrados arriba (o debajo del panel).
  - `gancho: { txt, marcadas, hasta }` es el titular de los primeros segundos; `extra` suma beats del plan
    (`p.titular`, `p.caja`, `p.etiqueta`) solo para el vertical: en el rumbo, las frases clave de los tramos que en
    el largo eran solo cámara (siempre con sus palabras, nunca inventadas).
  - los capítulos no salen; lo que el vertical todavía no sabe rearmar (palabras detrás de la persona, tarjetas
    sueltas) avisa en la consola y no sale.
- **`herramientas/seguir-cara.py <id>`** (OpenCV, gratis) sigue la cara en el corte (6 cuadros por segundo,
  suavizado por toma, cortado en los saltos de `corte.json`) y deja `largos/<id>/cara.js`: el recorte vertical
  sigue a la persona aunque cambie de silla entre tomas.
- **`node herramientas/grabar-vertical.js <id> [n | todos]`** graba a 1080x1920 y 30 cuadros. La cámara sale del
  **original en 4K** (la franja del medio, de HDR a SDR con el mismo tono que `cortar.py`; queda en
  `media/vertical/cara-<n>.mp4` y se reusa), la voz de `master-corte.mov` y los efectos de las escenas, a -14 LUFS.
  `--cuadros 1.5,20` saca fotos para revisar (del master 1080, rápido); `--sin-4k` graba sin el original.
  Deja `videos/<id>-vertical-<n>-<nombre>.mp4`.

`largo.html#<id>/vertical/<n>` lo muestra en el navegador (sin video si no está `media/fuente.mp4`).

**Segunda forma, la que se usa ahora: escenas propias** (`largos/habitos-grasa/verticales.jsx` y `escenas-v.jsx`). En
vez de recortar las del 16:9, cada clip trae sus escenas dibujadas para 1080x1920 (`propias`, en segundos del clip con
`L.relojVertical(tramos)`), sus titulares (`textos`), la firma (`sello`) y una última pantalla (`cierre`). Lo que se
aprendió:

- La escena baja a pantalla llena, sin Víctor en la esquina, justo donde él lee; cuando se va, él ya mira a la cámara.
- El panel arranca en el borde de una palabra, y lo de adentro empieza **mientras baja** (0,2-0,3 s antes de que
  termine): si espera a que llegue, queda medio segundo de tablero vacío.
- **Nada de titular de entrada** (pedido del autor, vale para todos los verticales): el clip abre de golpe con los
  subtítulos y la animación ya andando. La primera escena propia empieza antes del 0 (`ini: -0.6`), a pantalla llena, y
  baja a 960 cerca del segundo 1: así tampoco se ve el cuadro suelto de la toma anterior que puede traer la cámara en
  el primer cuadro. `gancho` sigue en el motor solo por los clips viejos del rumbo.
- El subtítulo no cambia de altura a mitad de una frase y se apaga cuando el panel le pasa por encima.
- **El borde de cada tramo se busca en el silencio**, no en la hora de la palabra: `transcripcion.json` se pasa hasta
  0,1 s y deja el arranque de la palabra siguiente ("di…"). Se mira el volumen cada 20 ms.
- `--fps 60` para la entrega. La cámara es a 30: solo las animaciones van a 60.

## Miniaturas de YouTube

`largos/<id>/miniaturas.jsx` define `window.MINIATURAS['<id>'] = [{ nombre, C }]` (1920x1080) y
`node herramientas/miniaturas.js <id>` deja un JPG de menos de 2 MB por cada una y una hoja a 320 px, para ver si se
leen en el celular. `miniaturas.html?id=<id>&n=1` las muestra.

- La foto es un **cuadro real del video** con una expresión clara y mirando a la cámara:
  `herramientas/recorte-foto.py` lo recorta con la silueta de `persona.py` y le pone el borde blanco. No se le cambia
  la cara ni el cuerpo.
- Una idea por miniatura, 2 a 4 palabras en Archivo Black, él de un lado y el dibujo del otro. Abajo a la derecha
  YouTube pone la duración: ahí nada importante.
- El título y la miniatura no dicen lo mismo: uno completa al otro.
- Los textos para publicar (títulos, descripción con capítulos y estudios, hashtags y los de cada clip) van en
  `largos/<id>/ENTREGA.md`.
