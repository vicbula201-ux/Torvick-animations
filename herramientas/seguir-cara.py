#!/usr/bin/env python3
"""
seguir-cara.py — dónde está la cara en cada momento de un video largo, para
recortarlo en vertical (9:16) sin perderla.

    python3 herramientas/seguir-cara.py <id> [--video largos/<id>/media/fuente.mp4] [--fps 6]

Lee el corte (el liviano alcanza: solo se mira la posicion; si no esta, el master), busca la cara en
6 cuadros por segundo (OpenCV, el detector de caras de frente que trae) y
suaviza la posicion dentro de cada toma: entre dos saltos del corte el
encuadre se mueve despacio (sin temblar), y en cada salto puede cambiar de
golpe (ahi ya hay un corte). Donde no encuentra la cara (una mano delante, la
cabeza girada) sigue la ultima posicion buena.

Deja largos/<id>/cara.js (window.CARAS[id] = { paso, x, y, h }: centro de la
cara y su alto, en fracciones del cuadro) y largos/<id>/cara.json. Son solo
numeros: van a git.

Necesita python3 con numpy y OpenCV 4 (pip install "opencv-python-headless<5":
el 5 ya no trae los detectores) y ffmpeg.
"""
import argparse
import json
import os
import subprocess
import sys

import numpy as np

raiz = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
W, H = 640, 360


def leer_cuadros(video, fps):
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', video, '-vf', 'fps=%g,scale=%d:%d' % (fps, W, H),
                          '-f', 'rawvideo', '-pix_fmt', 'gray', '-'], stdout=subprocess.PIPE)
    n = W * H
    while True:
        b = p.stdout.read(n)
        if len(b) < n:
            break
        yield np.frombuffer(b, np.uint8).reshape(H, W)
    p.wait()


def suavizar(v, ancho):
    """media movil centrada (ancho en muestras), sin correrse en los bordes"""
    if len(v) < 3:
        return v
    k = max(1, int(ancho) // 2)
    out = np.empty_like(v)
    for i in range(len(v)):
        a, b = max(0, i - k), min(len(v), i + k + 1)
        out[i] = v[a:b].mean()
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('id')
    ap.add_argument('--video')
    ap.add_argument('--fps', type=float, default=6)
    ap.add_argument('--suave', type=float, default=1.6, help='segundos de la media movil dentro de una toma')
    a = ap.parse_args()
    import cv2

    carpeta = os.path.join(raiz, 'largos', a.id)
    video = a.video or os.path.join(carpeta, 'media', 'fuente.mp4')
    if not a.video and not os.path.exists(video):
        video = os.path.join(carpeta, 'media', 'master-corte.mov')
    if not os.path.exists(video):
        sys.exit('no encuentro el video: ' + video)
    corte = json.load(open(os.path.join(carpeta, 'corte.json')))
    saltos = [0.0] + list(corte.get('saltos', [])) + [float(corte.get('dur', 1e9))]

    det = cv2.CascadeClassifier(os.path.join(cv2.data.haarcascades, 'haarcascade_frontalface_default.xml'))
    xs, ys, hs = [], [], []
    for i, img in enumerate(leer_cuadros(video, a.fps)):
        caras = det.detectMultiScale(img, scaleFactor=1.1, minNeighbors=6, minSize=(48, 48))
        if len(caras):
            x, y, w, h = max(caras, key=lambda c: c[2] * c[3])
            xs.append((x + w / 2) / W)
            ys.append((y + h / 2) / H)
            hs.append(h / H)
        else:
            xs.append(np.nan)
            ys.append(np.nan)
            hs.append(np.nan)
        if i % 600 == 0:
            print('  %d s' % (i / a.fps), file=sys.stderr)
    xs, ys, hs = np.array(xs), np.array(ys), np.array(hs)
    n = len(xs)
    if not n:
        sys.exit('no pude leer cuadros de ' + video)
    t = np.arange(n) / a.fps
    print('cuadros: %d · con cara: %d %%' % (n, round(100 * np.isfinite(xs).mean())), file=sys.stderr)

    # la cara de referencia (mediana): si una toma no tiene ninguna deteccion, va ahi
    ref = [float(np.nanmedian(xs)), float(np.nanmedian(ys)), float(np.nanmedian(hs))]
    out = [np.full(n, ref[0]), np.full(n, ref[1]), np.full(n, ref[2])]
    for k in range(len(saltos) - 1):
        sel = np.where((t >= saltos[k]) & (t < saltos[k + 1]))[0]
        if not len(sel):
            continue
        for j, v in enumerate((xs, ys, hs)):
            s = v[sel].copy()
            ok = np.isfinite(s)
            if not ok.any():
                out[j][sel] = ref[j]
                continue
            # fuera lo que salta lejos de la mediana de la toma (una deteccion falsa)
            med = np.nanmedian(s)
            lejos = np.abs(s - med) > (0.12 if j < 2 else 0.08)
            s[lejos] = np.nan
            ok = np.isfinite(s)
            if not ok.any():
                s[:] = med
            else:
                idx = np.arange(len(s))
                s = np.interp(idx, idx[ok], s[ok])
            out[j][sel] = suavizar(s, a.suave * a.fps)

    datos = {'paso': round(1 / a.fps, 6), 'x': [round(float(v), 4) for v in out[0]],
             'y': [round(float(v), 4) for v in out[1]], 'h': [round(float(v), 4) for v in out[2]], 'ref': ref}
    with open(os.path.join(carpeta, 'cara.json'), 'w') as fh:
        json.dump(datos, fh)
    with open(os.path.join(carpeta, 'cara.js'), 'w') as fh:
        fh.write('// generado por herramientas/seguir-cara.py (la cara en cada momento del corte)\n')
        fh.write('window.CARAS = window.CARAS || {};\nwindow.CARAS[%s] = %s;\n' % (json.dumps(a.id), json.dumps(datos)))
    print('listo: largos/%s/cara.js · cara media en x %.3f, y %.3f (alto %.3f)' % (a.id, ref[0], ref[1], ref[2]),
          file=sys.stderr)


if __name__ == '__main__':
    main()
