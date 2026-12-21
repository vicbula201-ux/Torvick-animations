# E-books

> Sacado tal cual de CLAUDE.md (diciembre de 2026) para no cargarlo en cada sesión. Las reglas generales siguen en CLAUDE.md.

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

## Las guías de HYROX, Ironman y Garmin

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

