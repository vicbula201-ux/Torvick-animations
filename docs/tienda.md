# La tienda

> Sacado tal cual de CLAUDE.md (diciembre de 2026) para no cargarlo en cada sesión. Las reglas generales siguen en CLAUDE.md.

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
`sitio`, `checkout.<guía>` (links de pago de Hotmart; vacío = lista de espera), `precios`
(lo que dicen los botones, el PDF y Tor), `lanzamiento` (`errores: { hasta, despues }`: la fecha
del fin del precio de lanzamiento y el precio que sigue; `TIENDA.precio()` lo aplica solo),
`compradores` (`cupon`: el código de Hotmart del descuento de comprador, que el PDF dice en su
última hoja; vacío = pedirlo por mensaje directo con la palabra DESCUENTO), `redes`, `formulario`
(herramienta de correo del seguimiento de compra; la lista de espera no lo usa),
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
(cada publicación gasta 15 de los 300 créditos del mes) se copia `tienda/` a una carpeta aparte con un `netlify.toml` (`publish = "."`) y se usa la operación
deploy-site del conector de Netlify (el comando que da corre con `NODE_USE_ENV_PROXY=1` detrás del proxy).
Las vistas previas que no son producción piden iniciar sesión en Netlify; la producción es pública. Si
cambia el dominio, se cambia `sitio` y se vuelve a exportar el PDF (su link a la rutina sale de ahí).

## TorvickSports: el apartado y su página (`tienda/torvicksports.html`)

Pedido del autor (30 de diciembre de 2026): Entrena con Tor es "la panadería" y **TorvickSports**, la comunidad de
WhatsApp donde se aprende a hacer el pan. En la tienda es secundaria: el protagonista sigue siendo Tor.

- **El nombre** se escribe TorvickSports (con K y junto) en todas partes.
- **El apartado** es `#torvicksports` en `index.html` (`.taller`), después de "quién está detrás" y antes de la
  garantía. Es el único bloque con otra identidad: azul petróleo `#063B4F`, naranja `#FF8A00` y crema `#FFFCF6`. Tor
  también invita desde su saludo ("Hacer animaciones", `comunidad()` en el script) y hay un link en el pie.
- **La página** `torvicksports.html` se comparte como `https://www.entrenacontor.com/torvicksports` con su
  `?utm_source=...&utm_campaign=...` (el origen queda en el formulario). Siempre se comparte la página, no el link de WhatsApp.
- **El formulario** se llama `comunidad-torvicksports` y lo guarda Netlify (Forms). Al terminar sale el botón de
  WhatsApp si `ENLACES.comunidad.whatsapp` tiene el link (ya lo tiene); vacío, dice que la invitación llega al correo.
- **Publicado el 30 de diciembre de 2026.** Netlify filtra el spam (Akismet) y `submission_count` solo cuenta las respuestas
  verificadas: la inscripción de prueba con datos falsos quedó registrada, pero no sumó. Las pruebas se hacen con datos
  reales, y cada tanto se mira también la pestaña de spam del formulario. A quien caiga ahí igual le sale el botón de WhatsApp.
- Los datos que pide están en `privacidad.html`: si cambia un campo, se cambia ahí también.
- **Imágenes:** `img/ts/` (Tor en boceto, malla y final, los logos en SVG y `compartir.jpg`); los logos completos, en
  `identidad/torvicksports/`. Con `[hidden]` hace falta `display: none !important`, porque el formulario es `grid`.

## La portada (`tienda/index.html`), desde el 25 de diciembre de 2026

Pedido del autor: "que no sea todo exclusivamente hacia los 7 errores, pero que obviamente todavía va a
estar ahí" y **listas de espera**. La página gira alrededor de la pregunta **"¿Cuál es tu próximo
reto?"**. Es estática (sin React ni compilación) y va en este orden:

1. **Portada**: Tor saluda (`tor-saludo-a/b/c`) y pregunta el reto: HYROX, Ironman o Ultraman, el reloj o
   empezar a entrenar (`saludo`, `reto`, `triatlon`, `nivel`, `base` en el script). Cada respuesta lleva a la
   tarjeta de esa guía o a la lista de espera con la casilla ya marcada; "empezar a entrenar" recomienda los
   7 errores (con su **tour** de 4 pasos hasta el botón de compra).
2. **`#guias`**: cuatro tarjetas de retos (`.reto[data-guia]`: hyrox, ironman, ultraman, garmin; foto de Tor en
   `img/guias/<id>.jpg` y su tapa real `tapa-<id>.jpg`) y, en "Desde cero", **los 7 errores** (`#p-errores`, a la
   venta) y **la rutina** (`#p-rutinas`, en lista de espera). `gracias-7-errores.html` enlaza a `#p-rutinas`: no
   borrar ese id. Debajo va el aviso de que son **guías independientes, sin aval de esas marcas**.
3. **`#lista`**: la lista de espera. 4. **`#videos`**: el teléfono con el comienzo de 4 videos (Ultraman, HYROX,
   Red Bull 400 y press militar), sin audio. 5. Antes/después, referidos (cupón de 25 % para la próxima guía),
   **calculadora**, quién está detrás, el bloque **para marcas, eventos e historias** (`#marcas`, con cifras reales
   y fechadas; el botón abre el mensaje directo), garantía, preguntas y cierre.

**Sacar una guía a la venta:** poner su link en `ENLACES.checkout.<id>` y su precio en `ENLACES.precios.<id>`
(`enlaces.js`). Su tarjeta pasa sola de "Avísame" a "La quiero · precio" y la etiqueta a "Disponible hoy". Hasta
entonces no se publica precio ni fecha. Un colaborador (nombre o foto) entra a la página solo con su permiso.

**La lista de espera es un formulario de Netlify** (`lista-de-espera`; Forms es gratis y sin tope en el plan
actual). Netlify lo detecta al publicar: si cambia el nombre de un campo hay que volver a publicar. Una casilla por
guía (`hyrox`, `ironman`, `ultraman`, `garmin`, `rutina`, `otra`, valor `si`: salen como columnas en el CSV), `guias`
(la lista junta), `origen` (`TIENDA.canal()`: de qué red vino), nombre y "¿qué te cuesta más?" opcionales, correo y
**permiso obligatorios**, y la trampa `bot-field` para robots. Se ve en Netlify > entrenacontor > Forms, y se baja en
CSV. **Links para historias, bio y mensajes:** `https://www.entrenacontor.com/?guia=hyrox#lista` abre el formulario
con esa guía marcada (sirve con varias, `?guia=hyrox,ironman#lista`, y con `utm_source=instagram&utm_campaign=historia`
antes del `#`). Netlify solo guarda: los correos se mandan aparte, con una herramienta de correo.

**El plan gratis de Netlify va por créditos:** 300 al mes; publicar cuesta 15 y cada GB de visitas 20; los
formularios no gastan. Si se acaban, **la página se apaga** hasta el mes siguiente. Por eso los videos de la
portada van livianos (540x960, máximo 14 segundos y 1,5 MB, `preload="metadata"`), las imágenes de abajo con
`loading="lazy"`, y se juntan los cambios para publicar pocas veces. Las vistas previas no gastan.

El plan gratis también pone **el aviso "Powered by Netlify" abajo a la derecha** de todas las páginas (los equipos
gratis creados desde el 30 de octubre de 2026, como este, solo lo quitan pasando a un plan pago). Por eso nada fijo
va a menos de 66 px del borde de abajo: la barra de compra de `7-errores.html`, el botón de ayuda y la burbuja del
tour flotan más arriba (el aviso llegó a tapar el botón de comprar en el celular).

Los registros que el filtro de Netlify cree sospechosos no salen en la lista principal: hay que mirar también la
pestaña **Spam** del formulario. Las pruebas desde un navegador automático caen ahí; las hechas como un celular
normal entran bien.

La imagen que sale al compartir el link es `img/compartir.jpg` (1200x630) y su dirección en el `<head>` tiene
que ser completa (`https://...`).

La **calculadora** (pedido del autor: no la misma comida tres veces): el día se reparte en **desayuno, almuerzo,
cena y 0 a 2 meriendas** (`REPARTO`), cada una con **su menú** (`TIEMPOS`), su plato y sus porciones, y abajo "Tu
día completo"; las kcal salen de sumar los macros. **Referidos:** cada quien crea su link `?ref=código`; el código
viaja al checkout de Hotmart como `sck=ref-código` y el cupón se manda a mano. La palabra "gym" no se usa (pedido
del autor): se dice ejercicio o entrenar. Misma identidad que los videos (blanco, trazo INK, paleta de cinco, Archivo
Black + Barlow Semi Condensed, rótulos negros con punta, sombras duras). Los dibujos de `tienda/img/` son SVG
exportados de `TOR.Tor`, `NOVIA.Novia` y las piezas de `N`/`P`: si cambia Tor, hay que volver a exportarlos. No
poner testimonios ni cifras de ventas inventadas. Los videos van en MP4 y WebM (el script elige el que el navegador
reproduce) con un botón de play si no arrancan solos. Las páginas legales (`privacidad.html`, `terminos.html`,
`reembolsos.html`, estilo en `legal.css`) son textos base: falta un correo de contacto y la ciudad del responsable.

El catálogo viejo (el pack, el carrusel de libros y las guías de biomecánica y nutrición) se quitó; está en el commit
`3eaacd4` si hace falta.
