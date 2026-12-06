#!/bin/bash
# Graba la version HyperFrames a 60 cuadros por segundo (con el desenfoque de movimiento de las capas).
# Por segmentos: si se corta, la misma orden reutiliza los segmentos ya terminados (--resume).
#   bash render.sh [salida.mp4]
set -e
cd "$(dirname "$0")"
SALIDA="${1:-../../videos/siete-tipos-hyperframes.mp4}"
export DO_NOT_TRACK=1 HYPERFRAMES_NO_TELEMETRY=1 HYPERFRAMES_NO_UPDATE_CHECK=1 HF_SEGMENTED_CAPTURE=true
# sin esto, si la terminal que lanzo la grabacion se cierra (nohup, setsid), HyperFrames la cancela
export HYPERFRAMES_RENDER_DETACHED=1
LANZADOR=/root/.claude/skills/hyperframes/scripts/plugin-cli.mjs
if [ -f "$LANZADOR" ]; then HF="node $LANZADOR"; else HF="npx --yes hyperframes@0.10.15"; fi
$HF render -o "$SALIDA" -f 60 -w 2 --quality looks --resume --protocol-timeout 600000 --player-ready-timeout 120000
