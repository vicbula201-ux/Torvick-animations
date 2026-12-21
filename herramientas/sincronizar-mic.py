#!/usr/bin/env python3
"""
sincronizar-mic.py — sincroniza el audio de un micrófono externo con el de la cámara.

    python3 herramientas/sincronizar-mic.py <audio de la camara> <audio del microfono> [--guardar largos/<id>/cortes.json]

Compara las dos grabaciones por su envolvente de volumen (no por la onda: dos
micrófonos distintos cambian la fase, pero el ritmo de la voz es el mismo):

  1. busca el desfase global sobre toda la grabación;
  2. lo vuelve a medir en ventanas de 30 s a lo largo del video, con precisión
     de menos de un cuadro;
  3. ajusta una recta: mic = desfase + t * (1 + deriva). La deriva es la
     diferencia de reloj entre los dos aparatos (unos ms en 20 min).

Con --guardar escribe {"voz": {"archivo", "desfase", "deriva"}} en el
cortes.json. A partir de ahí cortar.py arma la voz con el micrófono y sigue
calculando los cortes y los silencios con el audio de la cámara, así que los
cortes no se mueven.

Con --curva guarda además la medida de cada ventana ("curva": [[t, desfase],
...], sin las que no se parecen y sin los saltos sueltos) y cortar.py la sigue
por tramos en vez de la recta: hay relojes que no se desvían parejo (en "8
hábitos" la recta dejaba errores de hasta 22 ms; la curva, de 2 a 3 ms).
"""
import argparse
import json
import os
import subprocess
import sys

import numpy as np

SR = 8000
H = 40          # envolvente a 200 Hz
ER = SR / H


def leer(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)


def envolvente(x):
    x = x[:len(x) // H * H].reshape(-1, H)
    return np.log(np.sqrt((x ** 2).mean(1)) + 1e-4)


def norm(v):
    return (v - v.mean()) / (v.std() + 1e-9)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('camara')
    ap.add_argument('microfono')
    ap.add_argument('--guardar', help='cortes.json donde anotar la sincronizacion')
    ap.add_argument('--ventana', type=float, default=30.0)
    ap.add_argument('--paso', type=float, default=60.0)
    ap.add_argument('--curva', action='store_true', help='guarda la medida de cada ventana (cortar.py la sigue por tramos)')
    a = ap.parse_args()

    c, m = envolvente(leer(a.camara)), envolvente(leer(a.microfono))
    # 1) desfase global
    n = 1 << int(np.ceil(np.log2(len(c) + len(m))))
    r = np.fft.irfft(np.fft.rfft(norm(m), n) * np.conj(np.fft.rfft(norm(c), n)), n)
    lags = np.arange(n)
    lags[lags > n // 2] -= n
    k = int(np.argmax(r))
    g = lags[k] / ER
    print('desfase global: %+.3f s (correlacion %.2f)' % (g, r[k] / min(len(c), len(m))))

    # 2) ventanas a lo largo del video
    res = []
    t = 10.0
    while t + a.ventana < len(c) / ER:
        seg = c[int(t * ER):int((t + a.ventana) * ER)]
        lo = int((t + g - 3) * ER)
        hi = int((t + g + a.ventana + 3) * ER)
        if lo >= 0 and hi <= len(m):
            rr = np.correlate(norm(m[lo:hi]), norm(seg), 'valid') / len(seg)
            k = int(np.argmax(rr))
            d = 0.0
            if 0 < k < len(rr) - 1:
                den = rr[k - 1] - 2 * rr[k] + rr[k + 1]
                d = 0.5 * (rr[k - 1] - rr[k + 1]) / den if den else 0.0
            res.append((t, (lo + k + d) / ER - t, rr[k]))
        t += a.paso
    R = np.array(res)
    ok = R[R[:, 2] > 0.6]
    if len(ok) < 3:
        sys.exit('no encuentro la misma voz en los dos audios (¿es la misma toma?)')
    pend, base = np.polyfit(ok[:, 0], ok[:, 1], 1)
    resid = np.abs(ok[:, 1] - (pend * ok[:, 0] + base)).max() * 1000
    print('mic = camara + %.4f s, deriva %.3e (%.1f ms en %.0f s) · %d de %d ventanas · error max %.1f ms' %
          (base, pend, pend * len(c) / ER * 1000, len(c) / ER, len(ok), len(R), resid))
    fin_mic = len(m) / ER - base
    print('el microfono cubre de %.2f s a %.2f s de la camara' % (-base, fin_mic))

    curva = None
    if a.curva:
        # cada ventana contra la mediana de sus vecinas: un salto suelto (una palabra que se parece a otra) no entra
        ts, ds = ok[:, 0] + a.ventana / 2, ok[:, 1]
        bien = np.ones(len(ds), bool)
        for i in range(len(ds)):
            vec = ds[max(0, i - 3):i + 4]
            if abs(ds[i] - np.median(vec)) > 0.012:
                bien[i] = False
        ts, ds = ts[bien], ds[bien]
        # suavizado de 3 (la medida de cada ventana tiene ~1-2 ms de ruido)
        dsu = np.array([np.median(ds[max(0, i - 1):i + 2]) for i in range(len(ds))])
        err = np.abs(ds - dsu).max() * 1000
        curva = [[round(float(x), 2), round(float(y), 5)] for x, y in zip(ts, dsu)]
        print('curva: %d puntos (%d descartados), diferencia max con la medida %.1f ms' % (len(curva), int((~bien).sum()), err))

    if a.guardar:
        cfg = json.load(open(a.guardar))
        raiz = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
        arch = os.path.relpath(os.path.abspath(a.microfono), raiz)
        cfg['voz'] = {'archivo': arch, 'desfase': round(float(base), 5), 'deriva': float('%.4e' % pend),
                      'cubre': [round(float(-base), 2), round(float(fin_mic), 2)],
                      'nota': 'mic = camara * (1 + deriva) + desfase; la mide herramientas/sincronizar-mic.py'}
        if curva:
            cfg['voz']['curva'] = curva
            cfg['voz']['nota'] = ('mic = camara + desfase(t), interpolado en "curva" [t de la camara, desfase]; '
                                  'la mide herramientas/sincronizar-mic.py --curva')
        with open(a.guardar, 'w') as fh:
            json.dump(cfg, fh, ensure_ascii=False, indent=2)
        print('anotado en', a.guardar)


if __name__ == '__main__':
    main()
