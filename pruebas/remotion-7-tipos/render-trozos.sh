#!/bin/bash
# Graba la version Remotion por tramos de 600 cuadros (10 s): si se corta, la misma orden sigue desde el ultimo
# tramo terminado. Al final junta los tramos y les pone la voz (audio.wav).
#   bash render-trozos.sh [salida.mp4]
set -e
cd "$(dirname "$0")"
SALIDA="${1:-../../videos/siete-tipos-remotion.mp4}"
CHROME=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
TOTAL=$(node -e "console.log(require('./public/muestras-7-tipos.json').length)")
mkdir -p out/trozos
: > out/trozos/lista.txt
for ((a = 0; a < TOTAL; a += 600)); do
  b=$((a + 599)); if ((b >= TOTAL)); then b=$((TOTAL - 1)); fi
  f=$(printf 'out/trozos/t%05d.mp4' "$a")
  if [ ! -s "$f" ]; then
    echo "tramo $a-$b $(date +%H:%M:%S)"
    npx remotion render SieteTipos "$f.tmp.mp4" --frames="$a-$b" --muted --crf=17 --jpeg-quality=95 \
      --concurrency=2 --browser-executable="$CHROME" --gl=swangle --timeout=240000 --log=error
    mv "$f.tmp.mp4" "$f"
  fi
  echo "file '$(basename "$f")'" >> out/trozos/lista.txt
done
ffmpeg -y -loglevel error -f concat -safe 0 -i out/trozos/lista.txt -i public/audio.wav \
  -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$SALIDA"
echo "listo: $SALIDA $(date +%H:%M:%S)"
