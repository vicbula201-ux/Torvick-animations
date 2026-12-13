#!/bin/bash
# preparar.sh: deja listas las dos pruebas de "7 tipos" (Remotion y HyperFrames) despues de clonar el repo.
# Copia el motor compilado, las fuentes, React/three/GSAP y la pista de audio (voz + X y vistos, sacada del video
# grabado con grabar.js). Necesita videos/siete-tipos-voz.mp4 (node herramientas/grabar.js siete-tipos ...).
set -e
AQUI="$(cd "$(dirname "$0")" && pwd)"
RAIZ="$(cd "$AQUI/.." && pwd)"
cd "$AQUI"
node capas/capas-7-tipos.js > /dev/null
bash capas/copiar-motor.sh remotion-7-tipos/public/motor
bash capas/copiar-motor.sh hyperframes-7-tipos/assets/motor
mkdir -p remotion-7-tipos/public/fuentes hyperframes-7-tipos/assets/fonts hyperframes-7-tipos/assets/vendor
cp capas/fuentes/* remotion-7-tipos/public/fuentes/
cp capas/fuentes/*.woff2 hyperframes-7-tipos/assets/fonts/
cp capas/capas-7-tipos.json capas/muestras-7-tipos.json remotion-7-tipos/public/
cp capas/vendor/react.production.min.js capas/vendor/react-dom.production.min.js hyperframes-7-tipos/assets/vendor/
[ -s capas/vendor/gsap.min.js ] || curl -sSfL -o capas/vendor/gsap.min.js https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js
cp capas/vendor/gsap.min.js hyperframes-7-tipos/assets/vendor/
ffmpeg -loglevel error -y -i "$RAIZ/videos/siete-tipos-voz.mp4" -vn -c:a pcm_s16le -ar 48000 remotion-7-tipos/public/audio.wav
cp remotion-7-tipos/public/audio.wav hyperframes-7-tipos/assets/audio.wav
(cd hyperframes-7-tipos && node armar.cjs)
[ -d remotion-7-tipos/node_modules ] || (cd remotion-7-tipos && npm ci)
echo "listo: pruebas/remotion-7-tipos (bash render-trozos.sh) y pruebas/hyperframes-7-tipos (bash render.sh)"
