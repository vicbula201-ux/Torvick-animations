#!/bin/bash
# copiar-motor.sh <carpeta>: copia el motor (los .js compilados que usa "7 tipos"), la voz y la foto de la marca
# a <carpeta>, para que Remotion (public/motor) y HyperFrames (assets/motor) lo carguen. Las copias no van a git.
set -e
RAIZ="$(cd "$(dirname "$0")/../.." && pwd)"
DEST="$1"
[ -n "$DEST" ] || { echo "uso: copiar-motor.sh <carpeta>"; exit 1; }
mkdir -p "$DEST/voces" "$DEST/marca"
for f in motor primitivas cuerpo perfil frente equipo tor novia nutricion muebles marca reel plantillas vivo \
         tor3d escena3d plano plantilla siete-tipos; do
  cp "$RAIZ/$f.js" "$DEST/$f.js"
done
cp "$RAIZ/voces/siete-tipos.js" "$DEST/voces/"
cp "$RAIZ/marca/torvick.jpg" "$DEST/marca/"
VEND="$RAIZ/pruebas/capas/vendor"
mkdir -p "$VEND"
[ -s "$VEND/three.min.js" ] || curl -sSfL -o "$VEND/three.min.js" https://cdnjs.cloudflare.com/ajax/libs/three.js/0.149.0/three.min.js
[ -s "$VEND/react.production.min.js" ] || curl -sSfL -o "$VEND/react.production.min.js" https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js
[ -s "$VEND/react-dom.production.min.js" ] || curl -sSfL -o "$VEND/react-dom.production.min.js" https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js
cp "$VEND/three.min.js" "$DEST/"
echo "motor copiado a $DEST"
