#!/bin/bash
# Pone las tres versiones de "7 tipos" lado a lado (original | Remotion | HyperFrames), cada una en 540x960:
#   videos/siete-tipos-comparacion.mp4   el video entero, con la voz del original
#   videos/siete-tipos-gancho-lento.mp4  el giro del gancho (0 a 3 s) a un cuarto de velocidad, sin sonido:
#                                        ahi se ve el desenfoque de movimiento y como entran las capas
#   videos/siete-tipos-cuadros.png       el mismo instante del giro (1,8 s) en las tres, a tamano completo
#   bash comparar.sh
set -e
cd "$(dirname "$0")/../videos"
O=siete-tipos-voz.mp4 R=siete-tipos-remotion.mp4 H=siete-tipos-hyperframes.mp4
for f in $O $R $H; do [ -s "$f" ] || { echo "falta videos/$f"; exit 1; }; done
FUENTE=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf
rotulo() { echo "drawtext=fontfile=$FUENTE:text='$1':x=(w-tw)/2:y=h-64:fontsize=34:fontcolor=white:box=1:boxcolor=0x14110F@0.85:boxborderw=14"; }
# cada version llega con otra matriz de color (el original sin etiqueta = bt601, Remotion bt470bg de rango completo,
# HyperFrames bt709): se pasa cada una a RGB con la suya antes de juntarlas, si no el verde de HyperFrames sale chillon
panel() { echo "[$1:v]scale=540:960:flags=lanczos,format=gbrp,setsar=1,$(rotulo "$2")[$3]"; }
SALE="scale=out_color_matrix=bt709:out_range=tv,format=yuv420p"
TAG="-colorspace bt709 -color_primaries bt709 -color_trc bt709"
TRES="$(panel 0 ORIGINAL a);$(panel 1 REMOTION b);$(panel 2 HYPERFRAMES c);[a][b][c]hstack=inputs=3,$SALE"

ffmpeg -y -loglevel error -i $O -i $R -i $H -filter_complex "$TRES[v]" -map '[v]' -map 0:a \
  -c:v libx264 -crf 18 -preset medium $TAG -c:a aac -b:a 192k -shortest siete-tipos-comparacion.mp4

ffmpeg -y -loglevel error -t 3 -i $O -t 3 -i $R -t 3 -i $H -filter_complex "$TRES,setpts=4*PTS[v]" -map '[v]' -an \
  -r 60 -c:v libx264 -crf 16 -preset medium $TAG siete-tipos-gancho-lento.mp4

ffmpeg -y -loglevel error -ss 1.8 -i $O -ss 1.8 -i $R -ss 1.8 -i $H -filter_complex \
  "[0:v]format=gbrp,$(rotulo ORIGINAL)[a];[1:v]format=gbrp,$(rotulo REMOTION)[b];[2:v]format=gbrp,$(rotulo HYPERFRAMES)[c];[a][b][c]hstack=inputs=3" \
  -frames:v 1 siete-tipos-cuadros.png
ls -la siete-tipos-comparacion.mp4 siete-tipos-gancho-lento.mp4 siete-tipos-cuadros.png
