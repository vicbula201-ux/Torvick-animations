#!/usr/bin/env python3
"""Toma de apoyo vertical (1080x1920, 30 fps): una tarjeta blanca con el numero que sube
y la linea de crecimiento que se dibuja, sobre una imagen desenfocada y oscurecida.

  python3 herramientas/grafica.py <datos.json> <clave> <salida.mp4> <dur> --nombre Torvick --unidad "suscriptores en YouTube" \
      --avatar marca/torvick.jpg --fondo cuadro.jpg --de 585 --a 1249 --ejes "ene 2026,ene 2027" --sube 1.0,4.4

datos.json: { "<clave>": [valores en orden] } (la linea de la captura, ya en unidades).
--sube ini,fin: entre que segundos crece (antes se queda en el primer valor, despues en el ultimo).
"""
import argparse, json, subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H, FPS, S = 1080, 1920, 30, 2        # la tarjeta se dibuja al doble y se reduce
INK, YEL, GRIS = (20, 17, 15), (255, 212, 0), (120, 114, 106)
FU = '/usr/share/fonts/opentype/inter/'


def fuente(n, t):
    return ImageFont.truetype(FU + n + '.otf', int(t * S))


def miles(v):
    return f'{int(round(v)):,}'.replace(',', '.')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('datos'); ap.add_argument('clave'); ap.add_argument('salida'); ap.add_argument('dur', type=float)
    ap.add_argument('--nombre', required=True); ap.add_argument('--unidad', required=True)
    ap.add_argument('--avatar'); ap.add_argument('--fondo', required=True)
    ap.add_argument('--de', type=float, required=True); ap.add_argument('--a', type=float, required=True, dest='hasta')
    ap.add_argument('--ejes', default=','); ap.add_argument('--sube', default='0.6,3.0')
    ap.add_argument('--centro', type=float, default=760)
    a = ap.parse_args()
    s0, s1 = [float(v) for v in a.sube.split(',')]
    v = np.array(json.load(open(a.datos))[a.clave], float)
    v[0], v[-1] = a.de, a.hasta
    v = np.maximum.accumulate(np.clip(v, a.de, a.hasta))
    cw, ch = 940, 860
    b = Image.open(a.fondo).convert('RGB')
    k = max(W / b.width, H / b.height) * 1.06
    b = b.resize((int(b.width * k), int(b.height * k)), Image.LANCZOS)
    x0, y0 = (b.width - W) // 2, (b.height - H) // 2
    b = b.crop((x0, y0, x0 + W, y0 + H)).filter(ImageFilter.GaussianBlur(34))
    b = Image.blend(b, Image.new('RGB', b.size, (0, 0, 0)), 0.42)
    sx, sy = (W - cw) // 2, int(a.centro - ch / 2)
    som = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(som).rounded_rectangle([sx, sy + 16, sx + cw, sy + ch + 16], 34, fill=(0, 0, 0, 150))
    b = Image.alpha_composite(b.convert('RGBA'), som.filter(ImageFilter.GaussianBlur(24))).convert('RGB')
    av = None
    if a.avatar:
        im = Image.open(a.avatar).convert('RGB'); l = min(im.size)
        im = im.crop(((im.width - l) // 2, 0 if im.height > im.width else (im.height - l) // 2, (im.width + l) // 2, l if im.height > im.width else (im.height + l) // 2))
        av = im.resize((104 * S, 104 * S), Image.LANCZOS)
        mk = Image.new('L', av.size, 0); ImageDraw.Draw(mk).ellipse([0, 0, av.width - 1, av.height - 1], fill=255)
    fn, fu, fe, fg = fuente('Inter-Bold', 44), fuente('Inter-Medium', 32), fuente('Inter-Medium', 28), fuente('InterDisplay-Black', 190)
    gx0, gx1, gy0, gy1 = 62, cw - 62, 480, 762
    n = int(round(a.dur * FPS))
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                           '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-pix_fmt', 'yuv420p',
                           '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', a.salida], stdin=subprocess.PIPE)
    mascara = Image.new('L', (cw * S, ch * S), 0)
    ImageDraw.Draw(mascara).rounded_rectangle([0, 0, cw * S - 1, ch * S - 1], 34 * S, fill=255)
    mascara = mascara.resize((cw, ch), Image.LANCZOS)
    listo = None
    for i in range(n):
        T = i / FPS
        q = min(1, max(0, (T - s0) / (s1 - s0))); q = q * q * (3 - 2 * q)
        if q < 1 or listo is None:
            c = Image.new('RGB', (cw * S, ch * S), (255, 255, 255)); d = ImageDraw.Draw(c)
            x = 62 * S
            if av:
                c.paste(av, (x, 56 * S), mk); x += 128 * S
            d.text((x, 64 * S), a.nombre, font=fn, fill=INK)
            d.text((x, 118 * S), a.unidad, font=fu, fill=GRIS)
            pos = q * (len(v) - 1); val = float(np.interp(pos, np.arange(len(v)), v))
            d.text((56 * S, 190 * S), miles(val), font=fg, fill=INK)
            m = max(2, int(pos) + 1)
            pts = [((gx0 + (gx1 - gx0) * j / (len(v) - 1)) * S, (gy1 - (gy1 - gy0) * (v[j] - a.de) / (a.hasta - a.de) - 4) * S) for j in range(min(m, len(v)))]
            pts.append(((gx0 + (gx1 - gx0) * pos / (len(v) - 1)) * S, (gy1 - (gy1 - gy0) * (val - a.de) / (a.hasta - a.de) - 4) * S))
            d.polygon([(pts[0][0], gy1 * S)] + pts + [(pts[-1][0], gy1 * S)], fill=(255, 236, 140))
            d.line([(gx0 * S, gy1 * S), (gx1 * S, gy1 * S)], fill=(214, 208, 198), width=3 * S)
            d.line(pts, fill=INK, width=9 * S, joint='curve')
            r = 15 * S; px, py = pts[-1]
            d.ellipse([px - r, py - r, px + r, py + r], fill=YEL, outline=INK, width=6 * S)
            e0, e1 = a.ejes.split(',')
            d.text((gx0 * S, 784 * S), e0, font=fe, fill=GRIS)
            d.text((gx1 * S, 784 * S), e1, font=fe, fill=GRIS, anchor='ra')
            carta = c.resize((cw, ch), Image.LANCZOS)
            base = b.copy(); base.paste(carta, (sx, sy), mascara)
            if q >= 1:
                listo = base
        else:
            base = listo
        z = 1 + 0.035 * T / a.dur                   # el mismo zoom lento de las demas tarjetas
        w2, h2 = W / z, H / z
        ff.stdin.write(base.resize((W, H), Image.BICUBIC, box=((W - w2) / 2, (H - h2) / 2, (W + w2) / 2, (H + h2) / 2)).tobytes())
    ff.stdin.close(); ff.wait()
    print('listo', a.salida)


if __name__ == '__main__':
    main()
