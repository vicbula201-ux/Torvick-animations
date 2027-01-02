"""Tomas de apoyo en tarjeta para videos verticales (1080x1920, 30 fps):
la foto o el video en una tarjeta con esquinas redondeadas y sombra, sobre el
mismo material desenfocado y oscurecido, con un zoom lento de todo el cuadro.

  python3 herramientas/tarjetas.py foto  <img> <salida.mp4> <dur> [--centro 800] [--ancho 1000] [--esquinas cx,cy,r]
  python3 herramientas/tarjetas.py video <vid> <salida.mp4> <desde> <dur> [--centro 800] [--ancho 1000]

--recorte w,h,x,y usa solo esa parte de la foto o del video (para dejar por fuera un texto quemado).
--desenfoque N (40): mas alto (90-160) cuando en el fondo se alcanzan a leer letras o formas.
"""
import argparse, os, subprocess, tempfile
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

W, H, FPS, ESC = 1080, 1920, 30, 1.25     # se compone a 1,25x y el zoom baja a 1080
RADIO, ZOOM = 26, 0.05


def _pushpull(a, m):
    """rellena lo que no tiene dato (m=0) desde lo que si, con una piramide (suave a cualquier distancia)"""
    if min(a.shape[:2]) <= 2:
        tot = m.sum()
        v = (a * m[..., None]).sum((0, 1)) / max(tot, 1e-6)
        return np.broadcast_to(v, a.shape).copy()
    h, w = a.shape[:2]
    h2, w2 = (h + 1) // 2, (w + 1) // 2
    ap = np.pad(a * m[..., None], ((0, h2 * 2 - h), (0, w2 * 2 - w), (0, 0)))
    mp = np.pad(m, ((0, h2 * 2 - h), (0, w2 * 2 - w)))
    sa = ap.reshape(h2, 2, w2, 2, 3).sum((1, 3))
    sm = mp.reshape(h2, 2, w2, 2).sum((1, 3))
    gruesa = _pushpull(sa / np.maximum(sm, 1e-6)[..., None], (sm > 0).astype(np.float32))
    arriba = gruesa.repeat(2, 0).repeat(2, 1)[:h, :w]
    arriba = np.asarray(Image.fromarray(np.clip(arriba, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.5))).astype(np.float32)
    return np.where(m[..., None] > 0, a, arriba)


def rellenar_circulo(im, cx, cy, r):
    """la foto venia recortada en circulo: rellena lo de afuera desde el borde (pared lisa)"""
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    h, w = a.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w]
    d = np.sqrt((xx - cx) ** 2 + (yy - cy) ** 2)
    m = (d <= r).astype(np.float32)
    lleno = _pushpull(a, m)
    lleno = np.asarray(Image.fromarray(np.clip(lleno, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(6))).astype(np.float32)
    fuera = d > r
    lleno += np.random.default_rng(1).normal(0, 2.2, lleno.shape)
    peso = np.clip((d - r + 3) / 6, 0, 1)[..., None]      # funde 6 px en el borde
    out = a * (1 - peso) + lleno * peso
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8))


def mascara(w, h, r):
    m = Image.new('L', (w, h), 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, w - 1, h - 1], r, fill=255)
    return m


def sombra(w, h, x, y, r):
    s = Image.new('RGBA', (int(W * ESC), int(H * ESC)), (0, 0, 0, 0))
    ImageDraw.Draw(s).rounded_rectangle([x, y + 18, x + w, y + h + 18], r, fill=(0, 0, 0, 150))
    return s.filter(ImageFilter.GaussianBlur(28))


def fondo(im, desenfoque=40):
    bw, bh = int(W * ESC), int(H * ESC)
    k = max(bw / im.width, bh / im.height)
    b = im.convert('RGB').resize((int(im.width * k) + 1, int(im.height * k) + 1), Image.LANCZOS)
    b = b.crop(((b.width - bw) // 2, (b.height - bh) // 2, (b.width - bw) // 2 + bw, (b.height - bh) // 2 + bh))
    b = b.filter(ImageFilter.GaussianBlur(desenfoque))
    return Image.blend(b, Image.new('RGB', b.size, (0, 0, 0)), 0.35)


def zoom_cmd(entrada_args, salida, dur, extra_filtro=''):
    vf = (extra_filtro + "scale=w='trunc(%d*(1+%f*t/%f)/2)*2':h=-2:eval=frame:flags=lanczos,"
          "crop=%d:%d,setsar=1,fps=%d,format=yuv420p" % (W, ZOOM, dur, W, H, FPS))
    return ['ffmpeg', '-v', 'error', '-y'] + entrada_args + ['-t', '%.3f' % dur, '-vf', vf, '-an',
            '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-r', str(FPS),
            '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', salida]


def foto(a):
    im = Image.open(a.entrada)
    if a.esquinas:
        cx, cy, r = [float(v) for v in a.esquinas.split(',')]
        im = rellenar_circulo(im, cx, cy, r)
    if a.recorte:
        w, h, x0, y0 = [int(v) for v in a.recorte.split(',')]
        im = im.crop((x0, y0, x0 + w, y0 + h))
    im = im.convert('RGB')
    cw = int(a.ancho * ESC)
    ch = int(im.height * cw / im.width)
    if a.alto and ch > a.alto * ESC:
        ch = int(a.alto * ESC)
        cw = int(im.width * ch / im.height)
    x, y = (int(W * ESC) - cw) // 2, int(a.centro * ESC) - ch // 2
    lienzo = fondo(im, a.desenfoque).convert('RGBA')
    lienzo.alpha_composite(sombra(cw, ch, x, y, RADIO * ESC))
    carta = im.resize((cw, ch), Image.LANCZOS).convert('RGBA')
    carta.putalpha(mascara(cw, ch, int(RADIO * ESC)))
    lienzo.alpha_composite(carta, (x, y))
    tmp = tempfile.mkdtemp()
    png = os.path.join(tmp, 'cuadro.png')
    lienzo.convert('RGB').save(png)
    subprocess.run(zoom_cmd(['-loop', '1', '-framerate', str(FPS), '-i', png], a.salida, a.dur), check=True)


def video(a):
    tmp = tempfile.mkdtemp()
    cuadro = os.path.join(tmp, 'c.png')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '%.3f' % (a.desde + 0.5), '-i', a.entrada, '-frames:v', '1', cuadro], check=True)
    im = Image.open(cuadro)
    corte = ''
    if a.recorte:
        w, h, x0, y0 = [int(v) for v in a.recorte.split(',')]
        im = im.crop((x0, y0, x0 + w, y0 + h))
        corte = 'crop=%d:%d:%d:%d,' % (w, h, x0, y0)
    cw = int(a.ancho * ESC) // 2 * 2
    ch = int(im.height * cw / im.width) // 2 * 2
    x, y = (int(W * ESC) - cw) // 2, int(a.centro * ESC) - ch // 2
    m = os.path.join(tmp, 'm.png'); mascara(cw, ch, int(RADIO * ESC)).save(m)
    s = os.path.join(tmp, 's.png'); sombra(cw, ch, x, y, RADIO * ESC).save(s)
    bw, bh = int(W * ESC), int(H * ESC)
    fc = ('[0:v]%sfps=%d,split[a][b];'
          '[a]scale=%d:%d:force_original_aspect_ratio=increase,crop=%d:%d,gblur=sigma=%d,eq=brightness=-0.13:saturation=0.85[bg];'
          '[bg][2:v]overlay=0:0[bgs];'
          '[b]scale=%d:%d:flags=lanczos,format=rgba[fg0];[fg0][1:v]alphamerge[fg];'
          '[bgs][fg]overlay=%d:%d,format=yuv420p,'
          "scale=w='trunc(%d*(1+%f*t/%f)/2)*2':h=-2:eval=frame:flags=lanczos,crop=%d:%d,setsar=1[v]"
          % (corte, FPS, bw, bh, bw, bh, a.desenfoque, cw, ch, x, y, W, ZOOM, a.dur, W, H))
    cmd = ['ffmpeg', '-v', 'error', '-y', '-ss', '%.3f' % a.desde, '-t', '%.3f' % (a.dur + 0.2), '-i', a.entrada,
           '-loop', '1', '-i', m, '-loop', '1', '-i', s, '-filter_complex', fc, '-map', '[v]', '-t', '%.3f' % a.dur, '-an',
           '-c:v', 'libx264', '-preset', 'medium', '-crf', '14', '-r', str(FPS), '-pix_fmt', 'yuv420p',
           '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', a.salida]
    subprocess.run(cmd, check=True)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('tipo', choices=['foto', 'video'])
    ap.add_argument('entrada'); ap.add_argument('salida')
    ap.add_argument('n', type=float, nargs='+')
    ap.add_argument('--centro', type=float, default=800)
    ap.add_argument('--ancho', type=float, default=1000)
    ap.add_argument('--alto', type=float, default=0)
    ap.add_argument('--esquinas')
    ap.add_argument('--recorte')
    ap.add_argument('--desenfoque', type=int, default=40)      # mas alto si el fondo deja leer letras o formas
    a = ap.parse_args()
    if a.tipo == 'foto':
        a.dur = a.n[0]; foto(a)
    else:
        a.desde, a.dur = a.n; video(a)
    print('listo', a.salida)
