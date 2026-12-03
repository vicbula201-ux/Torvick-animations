#!/bin/bash
# ============================================================
# fabrica.sh — la cadena de la fabrica de Tor para un video nuevo
#
#   bash herramientas/fabrica.sh <id> [--look vivo] [--tempo 1.12] [--sin-voz]
#
# 1. la voz de borrador con la voz clonada de Victor (herramientas/voz.py: deja
#    voces/<id>.js y videos/<id>-voz.wav); --sin-voz usa la voz que ya este hecha
# 2. pone <script src="voces/<id>.js"> en reels.html antes del video (los subtitulos
#    y la boca la necesitan al registrarse), si falta
# 3. graba el video con esa voz (herramientas/grabar.js --tiempos --pista; con
#    --look vivo, la prueba del look vivo) -> videos/<id>-voz.mp4
# 4. la copia liviana para el panel de la fabrica (1080x1920, 30 fps, menos de
#    20 MiB) y su portada -> videos/panel/<id>.mp4 y videos/panel/<id>.jpg
#
# Despues Claude sube la copia y la portada al panel (Artifact, asset) y escribe la
# ficha en la coleccion "videos" (ver "La fabrica de Tor" en CLAUDE.md).
# Nunca correr dos de estas a la vez (la voz y la grabacion usan toda la maquina).
# La voz necesita el Python que tiene chatterbox-tts y torch: si no es el python3 del
# sistema (un entorno aparte), se indica con TORVICK_PY=/ruta/al/python.
# ============================================================
set -e
cd "$(dirname "$0")/.."
id=$1; shift || true
[ -n "$id" ] || { echo "uso: bash herramientas/fabrica.sh <id> [--look vivo] [--tempo 1.12] [--sin-voz]"; exit 1; }
look=""; tempo="1.0"; voz=1
while [ $# -gt 0 ]; do
  case $1 in
    --look) look=$2; shift 2;;
    --tempo) tempo=$2; shift 2;;
    --sin-voz) voz=0; shift;;
    *) echo "opcion desconocida: $1"; exit 1;;
  esac
done
[ -f "$id.jsx" ] || { echo "no existe $id.jsx"; exit 1; }
node compilar.js "$id.jsx" > /dev/null

# 1. la voz
if [ $voz = 1 ]; then
  "${TORVICK_PY:-python3}" -B herramientas/voz.py "$id" --ref ~/.torvick/voz/ref.wav --tempo "$tempo"
fi
[ -f "voces/$id.js" ] && [ -f "videos/$id-voz.wav" ] || { echo "falta la voz (voces/$id.js o videos/$id-voz.wav)"; exit 1; }

# 2. la voz cargada antes del video en reels.html
python3 -B - "$id" <<'EOF'
import sys
i = sys.argv[1]; p = 'reels.html'; s = open(p).read()
voz, vid = '<script src="voces/%s.js"></script>' % i, '<script src="%s.js"></script>' % i
if voz not in s:
    if vid not in s: sys.exit('falta %s en reels.html' % vid)
    s = s.replace('  ' + vid, '  ' + voz + '\n  ' + vid, 1); open(p, 'w').write(s); print('reels.html: agregada la voz de', i)
EOF

# 3. el video con la voz
t=$(python3 -B -c "
import json
s=open('voces/$id.js').read(); i=s.index('] = ')+4; d=json.loads(s[i:].rstrip().rstrip(';'))
print(','.join('%.3f'%x for x in d['durs']))")
extra=""; [ -n "$look" ] && extra="--look $look"
node herramientas/grabar.js "$id" videos --tiempos "$t" --pista "videos/$id-voz.wav" $extra

# 4. la copia para el panel
mkdir -p videos/panel
src=videos/$id-voz.mp4
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$src")
kb=$(python3 -c "print(int(min(2400, 19.6e6*8/$d/1000 - 140)))")
ffmpeg -v error -y -i "$src" -vf "scale=1080:1920:flags=lanczos,fps=30" -c:v libx264 -preset medium -tune animation \
  -crf 23 -maxrate ${kb}k -bufsize $((kb*2))k -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "videos/panel/$id.mp4"
ffmpeg -v error -y -ss "$(python3 -c "print($d*0.3)")" -i "$src" -frames:v 1 -vf scale=360:-1 -q:v 4 "videos/panel/$id.jpg"
echo "listo: videos/$id-voz.mp4 ($d s) y videos/panel/$id.mp4 ($(stat -c %s videos/panel/$id.mp4) bytes) + .jpg"
