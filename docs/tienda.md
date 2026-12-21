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

