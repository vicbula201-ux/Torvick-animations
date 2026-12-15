#!/usr/bin/env python3
"""
clips.py — pasa los clips de apoyo de un video largo a cuadros JPEG, para que
largo.html los muestre sincronizados con T (LARGOS.K.Clip) y el exportador
(Chromium sin H.264) los pueda dibujar.

    python3 herramientas/clips.py largos/<id>/clips.json [--solo n1,n2]

clips.json:
    { "id": "rumbo", "clips": [
        { "n": "vp08a", "fuente": "largos/rumbo/media/apoyo/vp08.mp4", "desde": 0, "hasta": 5, "ancho": 360 },
        ... ] }

Deja largos/<id>/media/clips/<n>/00001.jpg… (30 fps; no van a git) y
largos/<id>/clips.js con cuantos cuadros tiene cada uno (ese si va a git).
Un clip que ya esta con los mismos parametros no se rehace.
"""
import argparse
import json
import os
import subprocess
import sys

raiz = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('clips')
    ap.add_argument('--solo')
    a = ap.parse_args()
    cfg = json.load(open(os.path.join(raiz, a.clips)))
    vid = cfg['id']
    base = os.path.join('largos', vid, 'media', 'clips')
    solo = set(a.solo.split(',')) if a.solo else None
    info = {}
    for c in cfg['clips']:
        n = c['n']
        fps = c.get('fps', 30)
        rel = base + '/' + n
        carpeta = os.path.join(raiz, rel)
        firma = json.dumps(c, sort_keys=True)
        marca = os.path.join(carpeta, '.firma')
        hecho = os.path.exists(marca) and open(marca).read() == firma
        if not hecho and (solo is None or n in solo):
            os.makedirs(carpeta, exist_ok=True)
            for f in os.listdir(carpeta):
                os.remove(os.path.join(carpeta, f))
            vf = 'fps=%d,scale=%d:-2:flags=lanczos' % (fps, c.get('ancho', 540))
            if c.get('recorte'):
                vf = 'crop=%s,' % c['recorte'] + vf
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['desde']), '-to', str(c['hasta']), '-i', os.path.join(raiz, c['fuente']),
                            '-an', '-vf', vf, '-q:v', str(c.get('calidad', 3)), os.path.join(carpeta, '%05d.jpg')], check=True)
            open(marca, 'w').write(firma)
            print('clip', n, file=sys.stderr)
        cuadros = len([f for f in os.listdir(carpeta) if f.endswith('.jpg')]) if os.path.isdir(carpeta) else 0
        w, h = c.get('ancho', 540), 0
        if cuadros:
            dims = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0',
                                   os.path.join(carpeta, '00001.jpg')], capture_output=True, text=True).stdout.strip().split(',')
            w, h = int(dims[0]), int(dims[1])
        info[n] = {'dir': rel, 'cuadros': cuadros, 'fps': fps, 'w': w, 'h': h}
    with open(os.path.join(raiz, 'largos', vid, 'clips.js'), 'w') as fh:
        fh.write('/* GENERADO por herramientas/clips.py — no editar a mano. */\n')
        fh.write('window.CLIPS = window.CLIPS || {};\n')
        fh.write('window.CLIPS[%s] = %s;\n' % (json.dumps(vid), json.dumps(info, indent=1)))
    print(len(info), 'clips ->', os.path.join('largos', vid, 'clips.js'), file=sys.stderr)


if __name__ == '__main__':
    main()
