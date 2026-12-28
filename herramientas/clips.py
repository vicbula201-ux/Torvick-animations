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

Los videos del iPhone (HDR HLG) se pasan a SDR con el mismo tono que el corte
(cortar.HDR_A_SDR); los grabados en vertical (rotacion -90) salen verticales.
"recorte": "w:h:x:y" (px del original) acerca el plano sin perder nitidez: sirve
para dejar afuera algo que no deberia verse. "giro": 90 | 180 | 270 (a la
derecha) endereza una toma cenital que el celular guardo de lado.
"fps": 60 en un clip de 60 cuadros deja hacer camara lenta suave (K.Clip con
velocidad 0.5).
"""
import argparse
import json
import os
import subprocess
import sys

from cortar import HDR_A_SDR, es_hdr

raiz = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))


def medidas(ruta):
    """ancho y alto como se ve (con la rotacion del celular aplicada)"""
    out = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
                          'stream=width,height:stream_side_data=rotation', '-of', 'json', ruta],
                         capture_output=True, text=True).stdout
    st = json.loads(out)['streams'][0]
    w, h = st['width'], st['height']
    rot = 0
    for sd in st.get('side_data_list', []):
        if 'rotation' in sd:
            rot = int(sd['rotation'])
    return (h, w) if abs(rot) % 180 == 90 else (w, h)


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
        firma = json.dumps(dict(c, matriz='bt601'), sort_keys=True)
        marca = os.path.join(carpeta, '.firma')
        hecho = os.path.exists(marca) and open(marca).read() == firma
        if not hecho and (solo is None or n in solo):
            os.makedirs(carpeta, exist_ok=True)
            for f in os.listdir(carpeta):
                os.remove(os.path.join(carpeta, f))
            fuente = os.path.join(raiz, c['fuente'])
            ancho = c.get('ancho', 540)
            if es_hdr(fuente):
                fw, fh = medidas(fuente)
                if c.get('recorte'):
                    fw, fh = [int(v) for v in c['recorte'].split(':')[:2]]
                alto = int(round(ancho * fh / fw / 2)) * 2
                vf = 'fps=%d,%s' % (fps, HDR_A_SDR.format(w=ancho, h=alto))
            else:
                vf = 'fps=%d,scale=%d:-2:flags=lanczos' % (fps, ancho)
            if c.get('recorte'):
                vf = 'crop=%s,' % c['recorte'] + vf
            giro = {90: ',transpose=1', 180: ',hflip,vflip', 270: ',transpose=2'}.get(c.get('giro'), '')
            vf += giro
            # un JPEG siempre se lee como BT.601: sin esto las tomas en HD salen palidas en el navegador
            vf += ',scale=out_color_matrix=bt601:out_range=pc,format=yuvj420p'
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['desde']), '-to', str(c['hasta']), '-i', fuente,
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
