#!/usr/bin/env python3
"""
recorte-foto.py — un cuadro del video con la persona recortada y borde blanco
de calcomania, para las miniaturas.

    python3 herramientas/recorte-foto.py <video> <segundo> <salida.png> [--mascaras dir]
        [--rellena x0,y0,x1,y1:cuadro] [--quita x0,y0,x1,y1 | x,y,x,y,x,y...] [--borde 13]

Las mascaras son las de persona.py (--alto igual al del video). --rellena toma
una zona de la mascara de OTRO cuadro (el microfono, que no se mueve, cuando la
red lo deja agujereado). --quita borra una caja o un poligono (un pedazo de silla). No cambia
la cara ni el cuerpo: solo recorta y sube un poco la luz.
"""
import argparse
import io
import os
import subprocess

import numpy as np
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

FPS = 30


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('video')
    ap.add_argument('segundo', type=float)
    ap.add_argument('salida')
    ap.add_argument('--mascaras', required=True)
    ap.add_argument('--rellena', action='append', default=[])
    ap.add_argument('--quita', action='append', default=[])
    ap.add_argument('--borde', type=int, default=13)
    ap.add_argument('--luz', type=float, default=1.12)
    a = ap.parse_args()
    n = int(round(a.segundo * FPS))
    png = subprocess.run(['ffmpeg', '-v', 'error', '-ss', '%.4f' % (n / FPS + 0.002), '-i', a.video, '-frames:v', '1',
                          '-f', 'image2pipe', '-c:v', 'png', '-'], check=True, capture_output=True).stdout
    im = Image.open(io.BytesIO(png)).convert('RGB')

    def masc(k):
        m = Image.open(os.path.join(a.mascaras, '%06d.png' % k)).convert('L')
        return np.asarray(m.resize(im.size, Image.LANCZOS)).astype(np.float32) / 255

    m = masc(n)
    for z in a.rellena:
        caja, k = z.split(':')
        x0, y0, x1, y1 = [int(v) for v in caja.split(',')]
        m[y0:y1, x0:x1] = np.maximum(m[y0:y1, x0:x1], masc(int(k))[y0:y1, x0:x1])
    for z in a.quita:
        v = [int(q) for q in z.split(',')]
        if len(v) == 4:
            v = [v[0], v[1], v[2], v[1], v[2], v[3], v[0], v[3]]
        zona = Image.new('L', im.size, 0)
        ImageDraw.Draw(zona).polygon(v, fill=255)
        m[np.asarray(zona) > 0] = 0
    # borde limpio: lo medio transparente se va y se come un pixel de halo
    m = np.clip((m - 0.35) / 0.5, 0, 1)
    M = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    im = ImageEnhance.Color(ImageEnhance.Contrast(ImageEnhance.Brightness(im).enhance(a.luz)).enhance(1.08)).enhance(1.1)
    im = im.filter(ImageFilter.UnsharpMask(2, 70, 2))
    # la calcomania: la silueta engordada en blanco, con aire alrededor
    p = a.borde * 3
    W = Image.new('L', (im.width + 2 * p, im.height + p), 0)
    W.paste(M, (p, p))
    b = W.filter(ImageFilter.GaussianBlur(a.borde * 0.62)).point(lambda v: max(0, min(255, int((v - 26) * 9))))
    # abajo la foto se corta en el borde del cuadro: el blanco tambien
    out = Image.new('RGBA', W.size, (255, 255, 255, 0))
    out.paste(Image.new('RGBA', W.size, (255, 255, 255, 255)), (0, 0), b)
    capa = Image.new('RGBA', W.size, (0, 0, 0, 0))
    capa.paste(im, (p, p))
    out = Image.composite(capa, out, W)
    out.putalpha(Image.fromarray(np.maximum(np.asarray(b), np.asarray(W))))
    out.save(a.salida)
    print(a.salida, out.size)


if __name__ == '__main__':
    main()
