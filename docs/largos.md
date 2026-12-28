# Videos largos (resumen; la guía completa es LARGOS.md)

> Sacado tal cual de CLAUDE.md (diciembre de 2026) para no cargarlo en cada sesión. Las reglas generales siguen en CLAUDE.md.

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
  `node compilar.js && node herramientas/revisar-largo.js <id>; node herramientas/textos-largo.js <id>` →
  `largo.html#<id>` → `node herramientas/grabar-largo.js <id> [--fuente master.mp4 --fps 60 --4k]`
  (MP4 + .srt en `videos/`; graba por trozos: se retoma, y `--rehacer a-b` corrige solo un pedazo).
- El estilo parte de las animaciones **originales** de disciplina (línea de
  tinta, monigotes, dianas, barras, etiquetas negras con flechita) llevadas a
  nivel profesional: Inter Tight 900/800 + IBM Plex Mono, palabra clave en
  caja amarilla, entradas con máscara y desenfoque (ease-out exponencial),
  sombras suaves, empuje lento. **Sin emojis ni stickers** (pedido del autor:
  se veían "chafa"); el lienzo usa la paleta de cinco + blanco/papel.
- Sobre la cámara: frases clave al ritmo de la voz, titulares al costado de la
  cara, palabras gigantes **detrás de la persona** (`p.detras`, máscaras de
  `herramientas/persona.py`), tarjetas, datos, recortes de estudios. Escenas
  con transición `latigo`, `barrido` o `zoom`, o divididas (la cámara en una
  tarjeta al costado).
- Las 2 reglas de oro valen igual: todo entra animado y todo deriva.
- **Víctor nunca sale mirando la pantalla** (pedido suyo): si lee, solo la animación a pantalla llena, sin él en la
  esquina; y poco aire entre frases. `LARGOS.md`, "Ritmo entre frases y mirada". Esto manda sobre cuánto tiempo sale la
  cámara: el presentador conecta, pero solo cuando te mira.
- `largos/<id>/media/` no va a git (videos pesados y máscaras); sí van el plan
  y la transcripción. Los `.js` de `largos/` también se generan con `compilar.js`.
- `largos/disciplina/` es la reedición del video ya publicado (sin crudo):
  recrea cada animación vieja, tapa los insertos (`fuente-tramos.json`,
  `p.mantener`) y esconde las placas viejas con primeros planos. Para videos
  nuevos no hace falta.
- `largos/habitos-grasa/` es la referencia de un largo desde la grabación cruda, a 60 cuadros, con escenas propias en
  varios archivos; lo aprendido está en `LARGOS.md`. También de los clips verticales con escenas propias, las miniaturas
  y los textos para publicar (`ENTREGA.md`).
