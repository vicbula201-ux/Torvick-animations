# El rumbo del canal — entrega

## Qué se entrega

| Archivo (en `videos/`, fuera de git) | Qué es |
|---|---|
| `el-rumbo-del-canal.mp4` | el video completo: 1920×1080, 30 fps, H.264 + AAC, voz a -14 LUFS, sin marcas de agua |
| `el-rumbo-del-canal.srt` | subtítulos en español sacados de la transcripción (para subir a YouTube) |
| `muestra-el-rumbo-del-canal.mp4` | la muestra de 89 s (6:04–7:33, el reto de las flexiones) |

**Proyecto editable**, en el repositorio:

- `largos/rumbo/plan.jsx`: cada texto, escena, zoom y sonido, con su tiempo
  sacado de la voz.
- `cortes.json`: los cortes de la grabación cruda.
- `clips.json`: los fragmentos de apoyo.
- `STORYBOARD.md`: la estructura y los capítulos.

Los medios pesados están en `largos/rumbo/media/`. La grabación original está
intacta y es de solo lectura.

## Versión 2 (correcciones del autor, diciembre de 2026)

| Lo que pidió | Lo que se hizo |
|---|---|
| Los sonidos de las palabras, saturados | Las frases ya no suenan; el resto de los sonidos es más suave (whoosh y pop nuevos), se ralean (no más de dos en 0,6 s) y van 3 dB más bajos (`--nivel-efectos -9`) |
| La animación de los 1.173 suscriptores | `K.EscContador`: el número sube en rodillo hasta 1.173, con su foto, el subrayado y "+588 desde el 1 de enero" a mano (585 el 1 ene 2026 en la misma captura de YouTube Studio) |
| La gráfica de crecimiento y la balanza | Se quedan igual |
| Los puntos del podcast (logística, buen lugar…) | `K.EscTareas`: una nota adhesiva por cada cosa que nombra, con su ícono, y el sello "UN TRABAJO" |
| Instagram y TikTok fuera del cuadro | `K.EscRedes`: las dos capturas enteras dentro del cuadro, con la red y la arroba; lo mismo con la grilla de Shorts (las vistas de 1.000 o más se marcan) |
| El "sin micrófono" de 6:59 y el micrófono que seguía en la transición | El motor: el contenido de una escena dividida entra cuando la cámara ya se achicó y sale antes de que crezca; dos divididas pegadas se funden sin mover la cámara |
| "Ultra ñoño" y "En este canal" encima de la cámara | El tamaño de la letra de las listas mide también el número y el ícono |
| "3 pasos para bajar de peso" | Miniatura gritada: el cuarto se vuelve rayos rojos y amarillos que giran, "3 PASOS" detrás de él con contorno, flechas rojas a la cara, "PARA BAJAR DE PESO", y en "¡si no lo haces!" los rayos se oscurecen y aparece el sello "¡CONSECUENCIAS!" (el micrófono queda delante) |
| La mente que se resiste | `K.EscMente`: su mente tira de la cuerda ("¡No lo hagas!"), él tira ("¡Hay que hacerlo!"), la cuerda se corta en "punto y final" y llega a los carteles PROGRESAR, AVANZAR y BUEN CONTENIDO |
| "Dale like y compártelo con un amigo" | `K.CapaLike`: el cursor da like, comparte y un avión de papel llega a un amigo |
| La idea simple | `K.EscIdea`: la superproducción se apaga y la idea simple (1 suscriptor = 1 flexión) lo catapulta |
| Barranquilla | `K.EscCiudad`: una ciudad dibujada (monumento, puente, palmeras, río), sin fotos de terceros; si mandás tus fotos o videos de la ciudad, se ponen en su lugar |

## Cómo se hizo

1. **Copia de trabajo.** Sale del original (iPhone, 4K HEVC HLG 60 fps): HDR → SDR
   con mapeo de tonos, 1080p a 30 fps. El original no se toca.
2. **Corte** (`herramientas/cortar.py`):
   - se quitan arranques en falso, repeticiones y muletillas;
   - los silencios largos se acortan;
   - cada corte cae entre palabras y en un cuadro exacto;
   - resultado: 24:38 → 20:58.
3. **Voz del micrófono.** La voz sale del micrófono (`media/mic/mic-original.m4a`),
   no del celular.
   - `herramientas/sincronizar-mic.py` la alinea con el audio de la cámara por la
     forma de onda: compara la envolvente de las dos en 24 ventanas.
   - Resultado: mic = cámara + 22,2138 s, con una deriva de -16 ms en 24 minutos
     que se corrige. El error queda por debajo de 1,5 ms en toda la grabación.
   - Se anota en `cortes.json` (`voz`).
   - `cortar.py` toma de ahí la voz y deja los cortes y silencios exactamente
     donde estaban.
   - Comprobado contra la voz del celular en el corte final: 0 a 1 ms de
     diferencia de principio a fin.
   - Fondo 23 dB más silencioso que el celular.
4. **Pulido de la voz.** Fundidos de 20 ms en cada salto, filtro de graves,
   reducción de ruido suave, compresión y -14 LUFS.
5. **Transcripción con el tiempo de cada palabra.** Parakeet TDT + Whisper turbo;
   los errores de nombres se corrigen en `cortes.json`.
6. **Plan.** Cada animación entra cuando dice la palabra: los tiempos salen de
   `t('frase')`, nunca a ojo.
7. **Recorte de la persona** (Robust Video Matting) solo en los tramos con palabras
   detrás de él.
8. **Render** (`herramientas/grabar-largo.js`):
   - las capas se dibujan con React en Chromium cuadro por cuadro sobre el
     corte;
   - los cuadros sin nada encima pasan directo;
   - la voz se mezcla con los efectos.

## Herramientas (todas gratis y de código abierto; sin Blender ni servicios pagos)

| Herramienta | Para qué |
|---|---|
| FFmpeg 6.1 (zscale, libx264) | HDR → SDR, cortes, codificación, mezcla y medición de sonoridad (EBU R128) |
| Python 3 + NumPy | corte por palabras, procesado de voz, síntesis de los efectos de sonido (`herramientas/audio.py`, sin grabaciones ajenas) |
| sherpa-onnx 2.0 con NVIDIA Parakeet TDT 0.6b v3 y Whisper turbo | transcripción con el tiempo de cada palabra |
| ONNX Runtime 1.29 + Robust Video Matting (MobileNetV3) | máscara de la persona para los textos detrás de él |
| Node.js 22 + Playwright 1.63 (Chromium) | dibuja cada cuadro de las animaciones |
| React 18 + Babel (UMD) | las escenas y capas (`largo.jsx`, `largo-kit.jsx`, el plan) |
| Inter Tight, IBM Plex Mono (Google Fonts, licencia OFL) | tipografía |

## Cambiar algo y volver a exportar

1. Abrí `largo.html#rumbo` en el navegador: se ve el corte con todas las capas
   encima, con la línea de tiempo y la transcripción.
2. Editá `largos/rumbo/plan.jsx`. Por ejemplo, cambiá un texto o el momento en que
   entra una escena con `t('otra frase')`.
3. Exportá:

   ```
   node compilar.js
   node herramientas/grabar-largo.js rumbo --fuente largos/rumbo/media/master-corte.mov
   ```

   Para revisar solo un tramo, agregá `--desde 360 --hasta 450`; para fotos sueltas,
   `--cuadros 12.5,40`.

**En 4K:**

1. Armá la copia de trabajo en 4K con el comando de la cabecera de
   `herramientas/cortar.py`, cambiando la escala a 3840x2160.
2. Corré `cortar.py --video master --de <esa copia>`.
3. Exportá con `grabar-largo.js ... --4k`: los gráficos se dibujan al doble.

## Qué queda del lado de YouTube

- **Pantalla final:** los últimos 18 s (de 20:39,5 al final) tienen dos huecos y
  la cámara a la izquierda. En YouTube Studio → Pantalla final, poné ahí los dos
  videos sugeridos y el botón de suscripción.
- **Capítulos:** pegá en la descripción la lista de `STORYBOARD.md`.
- **Subtítulos:** subí `el-rumbo-del-canal.srt` (Subtítulos → Subir archivo → con
  tiempos).

## Datos que aparecen en pantalla y de dónde salen

| Dato | Fuente |
|---|---|
| Suscriptores 585 → 1.173 en 2026 (curva mes a mes) | captura de YouTube Studio |
| Vistas por video: Masa muscular 7,2 K, Creatina 11 K, Disciplina 121, Concentración 46 | capturas de YouTube |
| Fechas del video de escoliosis (31 ene 2026) y del podcast (feb–abr 2026) | lista de videos del canal |
| "2 a 3 suscriptores, de a poco, un video diario" y los Shorts con 1-1,4 K vistas | sus palabras y la captura de Shorts |
| +588 suscriptores desde el 1 de enero | la misma captura de YouTube Studio: 585 el 1 ene 2026 y 1.173 el 11 dic 2026 |
| Perfiles @entrenacontor de Instagram y TikTok | capturas de los perfiles |
| 5.000 suscriptores y 4.000 horas | lo que dice él: 5.000 es su objetivo y las 4.000 horas son para monetizar |

No se inventó ninguna cifra ni se citó ningún estudio. Los clips de apoyo son todos
del propio canal (Shorts de Entrena con Tor, el podcast y videos anteriores).
