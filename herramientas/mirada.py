#!/usr/bin/env python3
"""
mirada.py — hacia donde mira la persona en cada cuadro de una grabacion: a la
camara, a la pantalla (leyendo), hacia abajo, con los ojos cerrados.

    ~/.torvick/py/bin/python herramientas/mirada.py <video> --out largos/<id>/media/mirada.npz
        [--zona x,y,lado]     la parte del cuadro donde esta la cara (px del video, cuadrada)
        [--procesos 4]        cuantos trozos a la vez
        [--cortes largos/<id>/cortes.json --margen 5]   solo las tomas elegidas (y 5 s a cada lado): la
                              grabacion cruda entera tarda 3 o 4 veces mas

Usa el detector de caras de MediaPipe (gratis, de Google; el modelo es
~/.torvick/modelos/face_landmarker.task, de storage.googleapis.com/mediapipe-models).
Solo mide: no toca la imagen. Deja por cuadro (30 fps):
  t        segundo de la grabacion
  cara     1 si encontro la cara
  gx, gy   donde esta el iris dentro del ojo (promedio de los dos; -1..1)
  yaw, pitch, roll   el giro de la cabeza, en grados
  cierre   0 ojos abiertos .. 1 cerrados
  boca     cuanto abre la boca

Segundo paso, cada vez que cambia el corte:

    ~/.torvick/py/bin/python herramientas/mirada.py --ventanas largos/<id>

lee media/mirada.npz y corte.json, y deja largos/<id>/mirada.js: los ratos DEL CORTE en que mira a la camara.
largo.jsx (ajustarMirada) solo muestra la cara en esos ratos, y revisar-largo.js avisa de lo que quede.
"Mirar a la camara" = el angulo de los ojos en el mundo (giro de la cabeza + 180 * iris) cerca del centro de la
persona, que se mide en la misma grabacion (la mediana), y los ojos no caidos. Un parpadeo no cuenta como irse.
"""
import argparse
import json
import os
import subprocess
import sys
import numpy as np

FPS = 30
LADO = 512
AQUI = os.path.dirname(os.path.abspath(__file__))
MODELO = os.path.expanduser('~/.torvick/modelos/face_landmarker.task')


def trozo(video, zona, rangos, salida):
    import mediapipe as mp
    from mediapipe.tasks import python as mpp
    from mediapipe.tasks.python import vision
    op = vision.FaceLandmarkerOptions(base_options=mpp.BaseOptions(model_asset_path=MODELO), num_faces=1,
                                      running_mode=vision.RunningMode.VIDEO, output_face_blendshapes=True,
                                      output_facial_transformation_matrixes=True)
    det = vision.FaceLandmarker.create_from_options(op)
    filas, reloj = [], 0
    for a, b in rangos:
        reloj = uno(video, zona, a, b, det, mp, filas, reloj)
    det.close()
    np.save(salida, np.array(filas, np.float32))


def uno(video, zona, a, b, det, mp, filas, reloj):
    x, y, l = zona
    p = subprocess.Popen(['ffmpeg', '-v', 'error', '-threads', '1', '-ss', '%.4f' % a, '-t', '%.4f' % (b - a), '-i', video, '-an',
                          '-vf', 'fps=%d,crop=%d:%d:%d:%d,scale=%d:%d' % (FPS, l, l, x, y, LADO, LADO),
                          '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
    n, i = LADO * LADO * 3, 0
    while True:
        q = p.stdout.read(n)
        if len(q) < n:
            break
        img = np.frombuffer(q, np.uint8).reshape(LADO, LADO, 3)
        r = det.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=img), reloj)
        reloj += 33
        t = a + i / FPS
        i += 1
        if not r.face_landmarks:
            filas.append([t, 0] + [0] * 7)
            continue
        L = r.face_landmarks[0]
        P = lambda k: np.array([L[k].x, L[k].y])
        g = []
        for e0, e1, ar, ab, ir in ((33, 133, 159, 145, 468), (362, 263, 386, 374, 473)):
            c0, c1, iris = P(e0), P(e1), P(ir)
            u = (c1 - c0) / (np.linalg.norm(c1 - c0) + 1e-9)
            v = np.array([-u[1], u[0]])
            anc = np.linalg.norm(c1 - c0)
            d = iris - (c0 + c1) / 2
            g.append([d @ u / anc * 2, d @ v / anc * 2, np.linalg.norm(P(ar) - P(ab)) / anc])
        g = np.mean(g, 0)
        bs = {c.category_name: c.score for c in r.face_blendshapes[0]}
        R = np.array(r.facial_transformation_matrixes[0])[:3, :3]
        yaw = np.degrees(np.arctan2(R[0, 2], R[2, 2]))
        pitch = np.degrees(np.arcsin(np.clip(-R[1, 2], -1, 1)))
        roll = np.degrees(np.arctan2(R[1, 0], R[1, 1]))
        filas.append([t, 1, g[0], g[1], yaw, pitch, roll, (bs['eyeBlinkLeft'] + bs['eyeBlinkRight']) / 2, bs['jawOpen']])
    p.wait()
    return reloj + 1000


def clasificar(z, giro=24.0, caida=15.0):
    """por cuadro: 1 mira a la camara, 0 a otro lado, -1 parpadeo (vale lo que valga alrededor)"""
    h = z['yaw'] + 180 * z['gx']
    v = z['pitch'] + 90 * z['gy']
    hay = z['cara'] > 0
    c = z['cierre']
    abierto = hay & (c < 0.45)
    # el centro: la moda del angulo horizontal (la camara es donde mas mira) y la mediana del vertical ahi
    hist, bor = np.histogram(h[abierto], bins=np.arange(-90, 91, 4))
    h0 = np.median(h[abierto & (np.abs(h - bor[int(np.argmax(hist))] - 2) < 12)])
    v0 = np.median(v[abierto & (np.abs(h - h0) < 12)])
    ok = np.where(hay & (np.abs(h - h0) < giro) & (v - v0 < caida) & (v - v0 > -30), 1, 0)
    ok[hay & (c >= 0.45)] = -1
    return ok, h - h0, v - v0


def ventanas(carpeta):
    z = dict(np.load(os.path.join(carpeta, 'media', 'mirada.npz')))
    corte = json.load(open(os.path.join(carpeta, 'corte.json')))
    ok, _, _ = clasificar(z)
    orden = np.argsort(z['t'])
    t, ok = z['t'][orden], ok[orden]
    # sobre la linea de tiempo del corte
    m = np.full(int(round(corte['dur'] * FPS)), 0)
    for tr in corte['tramos']:
        k0, n = int(round(tr['t'] * FPS)), int(round((tr['a'] - tr['de']) * FPS))
        i = np.clip(np.searchsorted(t, tr['de'] + (np.arange(n) + 0.5) / FPS) - 1, 0, len(t) - 1)
        q = ok[i].copy()
        q[np.abs(t[i] - tr['de'] - np.arange(n) / FPS) > 0.1] = 0
        # un parpadeo toma el valor de los lados: si de algun lado mira a la camara y dura poco, sigue mirando
        a = 0
        while a < n:
            if q[a] != -1:
                a += 1
                continue
            b = a
            while b < n and q[b] == -1:
                b += 1
            izq, der = q[a - 1] if a else None, q[b] if b < n else None
            q[a:b] = 1 if (b - a <= 12 and 0 not in (izq, der)) else 0
            a = b
        # un cuadro suelto no cuenta (ni a favor ni en contra)
        for v in (0, 1):
            a = 0
            while a < n:
                b = a
                while b < n and q[b] == q[a]:
                    b += 1
                if q[a] == v and b - a <= 3 and a > 0 and b < n:
                    q[a:b] = 1 - v
                a = b
        m[k0:k0 + n] = q[:max(0, len(m) - k0)]
    v, a = [], 0
    while a < len(m):
        b = a
        while b < len(m) and m[b] == m[a]:
            b += 1
        if m[a] == 1 and b - a >= 9:
            v.append([round(a / FPS, 3), round(b / FPS, 3)])
        a = b
    ident = corte['id']
    with open(os.path.join(carpeta, 'mirada.js'), 'w') as fh:
        fh.write('/* GENERADO por herramientas/mirada.py --ventanas — no editar a mano. */\n')
        fh.write('window.MIRADA = window.MIRADA || {};\nwindow.MIRADA[%s] = %s;\n' % (json.dumps(ident), json.dumps(v)))
    print('mira a la camara %.0f %% del corte, en %d ratos' % (100 * (m == 1).mean(), len(v)))


def main():
    if '--ventanas' in sys.argv:
        return ventanas(sys.argv[sys.argv.index('--ventanas') + 1])
    ap = argparse.ArgumentParser()
    ap.add_argument('video')
    ap.add_argument('--out', required=True)
    ap.add_argument('--zona', default='600,80,800')
    ap.add_argument('--procesos', type=int, default=4)
    ap.add_argument('--trozo', help=argparse.SUPPRESS)
    ap.add_argument('--cortes')
    ap.add_argument('--margen', type=float, default=5)
    ap.add_argument('--desde', type=float, default=0)
    ap.add_argument('--hasta', type=float)
    a = ap.parse_args()
    zona = [int(v) for v in a.zona.split(',')]
    if a.trozo:
        return trozo(a.video, zona, [[float(v) for v in r.split('-')] for r in a.trozo.split(',')], a.out)
    dur = a.hasta or float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', a.video],
                                          capture_output=True, text=True).stdout)
    m = a.procesos
    if a.cortes:
        rs = sorted([max(0, t['de'] - a.margen), min(dur, t['a'] + a.margen)] for t in json.load(open(a.cortes))['tramos'])
        junto = [rs[0]]
        for r in rs[1:]:
            if r[0] <= junto[-1][1] + 1:
                junto[-1][1] = max(junto[-1][1], r[1])
            else:
                junto.append(r)
    else:
        junto = [[a.desde, dur]]
    junto = [[np.floor(i * FPS) / FPS, np.ceil(f * FPS) / FPS] for i, f in junto]
    # se reparte parejo entre los procesos (partiendo el rango que haga falta)
    total = sum(f - i for i, f in junto)
    cuota = np.ceil(total * FPS / m) / FPS
    partes, libre = [[]], cuota
    for i, f in junto:
        while f - i > 1e-6:
            c = min(f - i, libre)
            partes[-1].append((i, i + c))
            i, libre = i + c, libre - c
            if libre < 1e-6:
                partes.append([])
                libre = cuota
    partes = [p for p in partes if p]
    m = len(partes)
    print('midiendo', round(total, 1), 's en', m, 'procesos', flush=True)
    ps = [subprocess.Popen([sys.executable, '-I', os.path.abspath(__file__), a.video, '--zona', a.zona, '--out', a.out + '.%d.npy' % k,
                            '--trozo', ','.join('%.5f-%.5f' % r for r in p)]) for k, p in enumerate(partes)]
    if any(p.wait() for p in ps):
        sys.exit('fallo un trozo')
    x = np.concatenate([np.load(a.out + '.%d.npy' % k) for k in range(m)])
    np.savez_compressed(a.out, **{n: x[:, j] for j, n in enumerate(['t', 'cara', 'gx', 'gy', 'yaw', 'pitch', 'roll', 'cierre', 'boca'])})
    for k in range(m):
        os.remove(a.out + '.%d.npy' % k)
    print('cuadros', len(x), '· con cara', round(100 * x[:, 1].mean(), 1), '%')


if __name__ == '__main__':
    main()
