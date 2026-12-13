# El rumbo del canal — storyboard de la edición

Video largo de El Torvick (20:58 después de los cortes; la grabación cruda dura 24:38).
Lo que manda es la voz. Cada animación entra cuando él dice la palabra, y los
tiempos salen de la transcripción (`t('frase', desde)` en `plan.jsx`).

## Idea de edición

- **Él es el que conecta.** La cámara está en pantalla la mayor parte del video.
  Las escenas a pantalla completa suman ~70 s; otros ~270 s llevan su cara en un
  recuadro (PiP) o en una tarjeta al costado. El resto es cámara con capas encima:
  frases clave, titulares al costado de la cara, palabras detrás de él, cajas y
  etiquetas.
- **Los saltos de corte no se ven.** En cada salto el plano alterna entre general y
  cerrado (zoom 1,12), salvo donde hay un movimiento de cámara a propósito.
- **Los momentos emocionales van sin adornos.** En zona de confort, "esto me
  apasiona" y disciplina hay un empuje lento hacia la cara y una sola palabra. No hay
  gráficos encima.
- **Los números se sacan de los materiales, no se inventan.** Salen de las capturas
  de YouTube Studio, de Instagram y TikTok, y de lo que él mismo dice:

  | Dato | Origen |
  |---|---|
  | 585 → 1.173 suscriptores en 2026 | captura de Studio |
  | Vistas: 7,2 K, 11 K, 121 y 46 | captura c180204 |
  | 155 seguidores en Instagram | captura c180707 |
  | 47 seguidores y 1.243 me gusta en TikTok | captura c180814 |
  | 5.000 suscriptores y 4.000 horas | lo dice él: es su objetivo, no un requisito de YouTube |

- **Identidad:** la de las animaciones originales de disciplina llevada a nivel pro.
  - Línea de tinta, monigotes, etiquetas negras con flechita y la palabra clave en
    caja amarilla.
  - Paleta de cinco colores sobre papel.
  - Inter Tight 900 + IBM Plex Mono.
  - Entradas con máscara y desenfoque.
  - Sin emojis ni stickers.

## Estructura (tiempos del corte)

| Tramo | Qué pasa en pantalla |
|---|---|
| 0:00 Gancho | "hacer que las cosas sucedan", golpe de zoom con **100** detrás de él, título **EL RUMBO DEL CANAL** detrás de él |
| 0:16 Intro | teléfonos con los Shorts de Tor (PiP), "Mi tiempo es finito", TRABAJO DE TIEMPO COMPLETO, lista "Lo que toma tiempo" |
| 1:15 Cap. 1 · El perfeccionismo | el bucle del perfeccionista (idea → detalle → detalle, nunca llega a ACCIÓN), OBSESIVO detrás |
| 2:05 Números | 1.173 suscriptores, curva del año "Objetivo cumplido", "Gracias a los Shorts", meta 2027 |
| 3:01 Solo contra equipos | "Superproducciones", ELLOS (guion, grabar, edición, miniatura) contra YO solo, "Todo un proceso" |
| 3:49 Cap. 2 · Calidad o cantidad | la balanza (calidad pesa, después cantidad y al final "acción constante"), "Preparado, no perfecto", MI PROBLEMA |
| 4:36 Cap. 3 · Mi 2026 | línea del año con el video de escoliosis y el podcast, ventana del podcast con lo que costaba (logística, sonido, micrófonos), motivacionales |
| 6:01 El reto de las flexiones | **la muestra**: la curva que no despegaba, "1 suscriptor = 1 flexión", la serie de videos, el salto de la curva, sin micrófono, el plan de la superproducción contra lo que funcionó, META 1.000 cumplida |
| 7:35 Cap. 4 · El futuro del canal | 52 semanas = 1 video semanal, vlogs en Barranquilla, vistas por video (lo que funcionó y lo que no), Entrena con Tor, de 2D a 3D hecho con IA, 2-3 suscriptores al día, "Volver al origen", META 5.000 |
| 10:41 Cap. 5 · Cambiar el chip | la parodia del youtuber exagerado (zoom, destello, sacudida, "3 PASOS PARA BAJAR DE PESO"), "Mi yo natural", vertical y horizontal, 10 videos buenos → **100 videos hechos** |
| 12:32 Cap. 6 · Tomarlo en serio | "La paradoja", 5.000 suscriptores + 4.000 horas, UN GRAN RETO, "Como un trabajo más" |
| 14:46 Cap. 7 · Salir de mi zona de confort | empujes lentos, "Ultra ñoño" (leer, educarse, la IA), el monigote que sale de la zona de confort, ARTE detrás, ESTO ME APASIONA |
| 16:58 Cap. 8 · Menos presión, más disciplina | LENTO, PERO SEGURO, "Más disciplina de la normal", PUNTO Y FINAL |
| 19:01 Lo que viene en 2027 | los temas del canal, animaciones de Tor + "Sistemas" |
| 19:41 Si llegaste hasta aquí | gracias, botón de suscripción, LIKE y pantalla final (18 s, la cámara a la izquierda y dos huecos para los videos sugeridos de YouTube) |

## Capítulos para la descripción de YouTube

```
0:00 Introducción
1:15 El perfeccionismo
3:49 Calidad o cantidad
4:36 Mi 2026
6:01 El reto de las flexiones
7:35 El futuro del canal
10:41 Cambiar el chip
12:32 Tomarlo en serio
14:46 Salir de mi zona de confort
16:58 Menos presión, más disciplina
19:01 Lo que viene en 2027
19:41 Si llegaste hasta aquí
```

## Archivos

| Archivo | Qué es |
|---|---|
| `cortes.json` | los cortes de la grabación cruda: tramos, lo que se quita y las correcciones de la transcripción |
| `corte.js`, `transcripcion.*` | salen de `herramientas/cortar.py` |
| `clips.json`, `clips.js` | los fragmentos de apoyo que se ven dentro de los teléfonos y las ventanas (`herramientas/clips.py`) |
| `plan.jsx` | la edición completa: cada texto, escena, zoom y sonido |
| `REFERENCIAS.md` | qué se tomó de cada video de referencia |
| `media/` | fuera de git: el master original intacto, la copia de trabajo, el corte, los clips y las máscaras |

Las escenas reutilizables están en `largo-kit.jsx` (`LARGOS.K`) y se describen en
`LARGOS.md`.
