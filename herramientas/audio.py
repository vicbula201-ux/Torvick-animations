#!/usr/bin/env python3
"""
audio.py — arma la pista de un reel: musica original + efectos en los momentos marcados.

    python3 herramientas/audio.py --dur 32 --cues cues.json --out pista.wav [--sin-musica]
                                  [--musica mi-tema.wav] [--bpm 118] [--semilla 3]

cues.json = [{"tipo": "error"|"bien"|"paso"|"marca"|"golpe"|"siu", "t": segundos, "g": ganancia}, ...]
("siu": el festejo "¡siuuu!" sintetizado, para el video de Cristiano;
 "publico": la tribuna que estalla, para el de LeBron)
(lo escribe herramientas/grabar.js a partir de window.REEL.cues()).

Para los videos largos (herramientas/grabar-largo.js):
    --base voz.wav        la voz del video va debajo de todo, a volumen original
    --nivel-voz -15       mas fuerte que lo normal (-19): para una voz sin pausas, que si no queda baja
    --nivel-efectos -6    dB de los efectos (0 = como en los reels)
    tipos extra: pop, whoosh (cruza de izquierda a derecha, como la banda amarilla),
    ding, click, campana, subida
Con --base y musica, la musica baja sola cuando hay voz.

Todo se sintetiza aca, sin samples ajenos: la musica es original y libre de derechos.
Si se pasa --musica, usa ese archivo (wav) como fondo en vez del tema sintetizado.
Solo necesita numpy.
"""
import argparse
import json
import wave

import numpy as np

SR = 48000


# ---------------------------------------------------------------- utilidades

def seg(t):
    return int(round(t * SR))


def env_adsr(n, a=0.005, d=0.08, s=0.6, r=0.1):
    """envolvente simple, en muestras"""
    a, d, r = seg(a), seg(d), seg(r)
    e = np.ones(n) * s
    a = min(a, n)
    e[:a] = np.linspace(0, 1, a, endpoint=False)
    d2 = min(d, max(0, n - a))
    e[a:a + d2] = np.linspace(1, s, d2, endpoint=False)
    r = min(r, n)
    if r > 0:
        e[n - r:] *= np.linspace(1, 0, r)
    return e


def decae(n, tau):
    return np.exp(-np.arange(n) / (tau * SR))


def pasabajos(x, corte):
    """FIR de ventana (sinc) por FFT: suave y sin dependencias"""
    taps = 255
    fc = corte / SR
    m = np.arange(taps) - (taps - 1) / 2
    h = np.sinc(2 * fc * m) * np.hamming(taps)
    h /= h.sum()
    nfft = 1 << int(np.ceil(np.log2(len(x) + taps)))
    y = np.fft.irfft(np.fft.rfft(x, nfft) * np.fft.rfft(h, nfft), nfft)[:len(x) + taps - 1]
    return y[(taps - 1) // 2:(taps - 1) // 2 + len(x)]


def pasaaltos(x, corte):
    return x - pasabajos(x, corte)


def nota(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)


def poner(buf, x, t, g=1.0, pan=0.0):
    """suma x (mono) en buf (estereo) en el segundo t"""
    i = seg(t)
    if i >= buf.shape[0] or i + len(x) <= 0:
        return
    j0 = max(0, -i)
    x = x[j0:]
    i = max(0, i)
    n = min(len(x), buf.shape[0] - i)
    izq = np.sqrt(0.5 * (1 - pan))
    der = np.sqrt(0.5 * (1 + pan))
    buf[i:i + n, 0] += x[:n] * g * izq * 1.414
    buf[i:i + n, 1] += x[:n] * g * der * 1.414


# ---------------------------------------------------------------- instrumentos

def bombo(rng):
    n = seg(0.42)
    t = np.arange(n) / SR
    f = 48 + 110 * np.exp(-t / 0.035)
    fase = 2 * np.pi * np.cumsum(f) / SR
    x = np.sin(fase) * decae(n, 0.16)
    click = rng.standard_normal(seg(0.004)) * 0.25
    x[:len(click)] += click
    return np.tanh(1.6 * x) * 0.9


def palmas(rng):
    n = seg(0.22)
    x = np.zeros(n)
    for k, dt in enumerate((0, 0.011, 0.022)):
        r = rng.standard_normal(n - seg(dt)) * decae(n - seg(dt), 0.012 if k < 2 else 0.07)
        x[seg(dt):] += r
    x = pasaaltos(pasabajos(x, 6500), 900)
    return x / (np.abs(x).max() + 1e-9) * 0.6


def charles(rng, abierto=False):
    n = seg(0.18 if abierto else 0.05)
    x = rng.standard_normal(n) * decae(n, 0.05 if abierto else 0.012)
    x = pasaaltos(x, 7000)
    return x / (np.abs(x).max() + 1e-9) * 0.35


def bajo(f, dur):
    n = seg(dur)
    t = np.arange(n) / SR
    x = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) + 0.12 * np.sin(2 * np.pi * 3 * f * t)
    x *= env_adsr(n, a=0.004, d=0.09, s=0.55, r=0.05)
    return np.tanh(1.3 * x) * 0.55


def acorde(fs, dur):
    """pad suave: triangulos levemente desafinados"""
    n = seg(dur)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for f in fs:
        for det in (-0.12, 0.12):
            ph = 2 * np.pi * f * (1 + det / 100) * t
            x += (2 / np.pi) * np.arcsin(np.sin(ph))
    x *= env_adsr(n, a=0.03, d=0.25, s=0.55, r=0.2)
    return pasabajos(x / (len(fs) * 2), 2600) * 0.5


def pluck(f, dur=0.32):
    n = seg(dur)
    t = np.arange(n) / SR
    x = (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2 * f * t)) * decae(n, 0.09)
    return x * 0.3


# ---------------------------------------------------------------- musica

def musica(dur, bpm=118, semilla=3):
    rng = np.random.default_rng(semilla)
    buf = np.zeros((seg(dur) + SR, 2))
    pulso = 60.0 / bpm
    compas = 4 * pulso
    # La menor: Am - F - C - G (i VI III VII), energica sin ser agresiva
    progresion = [(57, [57, 60, 64]), (53, [53, 57, 60]), (48, [55, 60, 64]), (55, [55, 59, 62])]
    melodia = [76, 74, 72, 74, 76, 79, 76, 72]
    k_bombo, k_palmas = bombo(rng), palmas(rng)
    hh, hh_ab = charles(rng), charles(rng, True)
    ducker = np.ones(buf.shape[0])
    c = 0
    t0 = 0.0
    while t0 < dur:
        raiz, notas = progresion[c % 4]
        # pad + compresion de lado (baja en cada bombo)
        poner(buf, acorde([nota(m) for m in notas], compas), t0, 0.55)
        for b in range(4):
            tb = t0 + b * pulso
            poner(buf, k_bombo, tb, 0.9)
            i = seg(tb)
            m = seg(0.18)
            ducker[i:i + m] = np.minimum(ducker[i:i + m], 0.45 + 0.55 * np.linspace(0, 1, len(ducker[i:i + m])))
            if b in (1, 3):
                poner(buf, k_palmas, tb, 0.75, pan=0.05)
            # bajo en corcheas, octava arriba en el contratiempo
            poner(buf, bajo(nota(raiz - 12), pulso * 0.48), tb, 0.8)
            poner(buf, bajo(nota(raiz), pulso * 0.42), tb + pulso / 2, 0.5)
            poner(buf, hh, tb, 0.35, pan=-0.3)
            poner(buf, hh_ab if b == 3 else hh, tb + pulso / 2, 0.55, pan=0.3)
        # pluck melodico cada dos compases, para que no sea monotono
        if c % 2 == 1:
            for j, mm in enumerate(melodia):
                poner(buf, pluck(nota(mm)), t0 + j * pulso / 2, 0.45, pan=0.2 if j % 2 else -0.2)
        t0 += compas
        c += 1
    buf[:, 0] *= ducker
    buf[:, 1] *= ducker
    buf = buf[:seg(dur)]
    # entrada y salida suaves
    fi, fo = seg(0.25), seg(1.2)
    buf[:fi] *= np.linspace(0, 1, fi)[:, None]
    buf[-fo:] *= np.linspace(1, 0, fo)[:, None]
    return buf


# ---------------------------------------------------------------- dembow (la base de "voy pa' adentro")

def piano(f, dur=0.9, vel=1.0, rng=None):
    """piano sintetizado: parciales un poco inarmonicos que se apagan (los agudos antes) y el golpe del martillo"""
    n = seg(dur)
    t = np.arange(n) / SR
    x = np.zeros(n)
    for k in range(1, 10):
        fk = k * f * np.sqrt(1 + 0.00035 * k * k)
        if fk > SR / 2.4:
            break
        amp = (1.0 if k % 2 else 0.75) / k ** 1.25
        x += amp * np.sin(2 * np.pi * fk * t + 0.3 * k) * np.exp(-t / (0.6 / k ** 0.6))
    if rng is not None:
        m = min(n, seg(0.012))
        x[:m] += pasabajos(rng.standard_normal(m) * np.exp(-np.arange(m) / (0.003 * SR)), 2500) * 0.4
    a, r = seg(0.002), seg(0.03)
    x[:a] *= np.linspace(0, 1, a)
    x[-r:] *= np.linspace(1, 0, r)
    return x * 0.22 * vel


def caja_dembow(rng):
    """el golpe del dembow: un tono corto que cae y ruido brillante"""
    n = seg(0.16)
    t = np.arange(n) / SR
    tono = np.sin(2 * np.pi * np.cumsum(185 + 70 * np.exp(-t / 0.01)) / SR) * np.exp(-t / 0.045)
    ruido = pasaaltos(pasabajos(rng.standard_normal(n), 8000), 1200) * np.exp(-t / 0.055)
    x = 0.55 * tono + 0.6 * ruido
    return x / (np.abs(x).max() + 1e-9) * 0.6


def bajo808(f, dur):
    n = seg(dur)
    t = np.arange(n) / SR
    x = np.sin(2 * np.pi * np.cumsum(f * (1 + 0.5 * np.exp(-t / 0.03))) / SR) * env_adsr(n, a=0.003, d=0.15, s=0.7, r=0.04)
    return np.tanh(1.8 * x) * 0.6


def dembow(dur, bpm=117.5, semilla=7, partes=None):
    """base original de reggaeton (dembow) en Fa# menor: bombo en cada pulso, el golpe en 3-6 de cada medio compas,
    charles en corcheas, bajo y un riff de piano. partes = una letra por compas: 'i' intro (piano y charles),
    'f' completa, 'p' solo piano (el corte), 'o' final (se va apagando), 'x' silencio. Sin samples ajenos."""
    rng = np.random.default_rng(semilla)
    buf = np.zeros((seg(dur) + SR, 2))
    pulso = 60.0 / bpm
    s16 = pulso / 4
    compas = 4 * pulso
    ncomp = int(np.ceil(dur / compas))
    partes = (partes or 'f' * ncomp).ljust(ncomp, 'f')
    acordes = [[54, 57, 61], [50, 54, 57], [52, 56, 59], [49, 52, 56]]
    raices = [42, 38, 40, 37]
    riff = [[(0, 69), (3, 73), (6, 76), (10, 73), (12, 69)],
            [(0, 69), (3, 74), (6, 78), (10, 74), (12, 69)],
            [(0, 68), (3, 71), (6, 76), (10, 71), (12, 68)],
            [(0, 68), (3, 73), (6, 76), (10, 80), (12, 76), (14, 73)]]
    k_bombo, k_caja = bombo(rng), caja_dembow(rng)
    hh, hh_ab = charles(rng), charles(rng, True)
    ducker = np.ones(buf.shape[0])
    for c in range(ncomp):
        t0, ps = c * compas, partes[c]
        if ps == 'x':
            continue
        q = c % 4
        apaga = 1.0
        if ps == 'o':   # el final: cada compas mas bajo
            j = c - partes.index('o')
            apaga = max(0.15, 1 - 0.35 * j)
        # piano: el acorde grave largo y el riff arriba
        for m in acordes[q]:
            poner(buf, piano(nota(m - 12), compas * 0.95, 0.55, rng), t0, 0.5 * apaga, pan=-0.15)
        for sl, m in riff[q]:
            poner(buf, piano(nota(m), 0.55, 0.9 + 0.1 * (sl == 0), rng), t0 + sl * s16, 0.75 * apaga, pan=0.15)
        if ps == 'p':
            continue
        lleno = ps == 'f'
        for b in range(4):
            tb = t0 + b * pulso
            if lleno or (ps == 'o' and b == 0):
                poner(buf, k_bombo, tb, 0.95 * apaga)
                i = seg(tb)
                mm = seg(0.16)
                ducker[i:i + mm] = np.minimum(ducker[i:i + mm], 0.55 + 0.45 * np.linspace(0, 1, len(ducker[i:i + mm])))
            poner(buf, hh, tb, (0.3 if lleno else 0.22) * apaga, pan=-0.3)
            abierto = b == 3 and c % 2 == 1
            poner(buf, hh_ab if abierto else hh, tb + 2 * s16, (0.5 if lleno else 0.32) * apaga, pan=0.3)
            if lleno and q == 3 and b == 3:   # redoble de charles al final de cada 4 compases
                for r in (1, 3):
                    poner(buf, hh, tb + r * s16, 0.28, pan=0.1)
        if lleno or ps == 'o':
            for sl in (3, 6, 11, 14):
                poner(buf, k_caja, t0 + sl * s16, 0.8 * apaga, pan=0.05)
        if lleno:
            r = nota(raices[q] - 12)
            for sl, largo in ((0, 5), (6, 2), (8, 5), (14, 2)):
                poner(buf, bajo808(r, largo * s16 * 0.95), t0 + sl * s16, 0.75)
    buf[:, 0] *= ducker
    buf[:, 1] *= ducker
    buf = buf[:seg(dur)]
    fo = seg(0.6)
    buf[-fo:] *= np.linspace(1, 0, fo)[:, None]
    return buf


# ---------------------------------------------------------------- efectos

def fx_error():
    """'eh-eh' de respuesta incorrecta: dos tonos graves y asperos"""
    out = []
    for f, d in ((233, 0.14), (175, 0.24)):
        n = seg(d)
        t = np.arange(n) / SR
        x = np.sign(np.sin(2 * np.pi * f * t)) * 0.5 + 0.5 * np.sin(2 * np.pi * f * 1.01 * t)
        x = pasabajos(x, 2400) * env_adsr(n, a=0.004, d=0.05, s=0.8, r=0.04)
        out.append(x)
        out.append(np.zeros(seg(0.03)))
    x = np.concatenate(out)
    return x / (np.abs(x).max() + 1e-9) * 0.8


def fx_bien():
    """'tin' brillante de campanita"""
    n = seg(0.9)
    t = np.arange(n) / SR
    f = 1975.5  # Si6
    x = (np.sin(2 * np.pi * f * t) * decae(n, 0.32)
         + 0.45 * np.sin(2 * np.pi * f * 2.0 * t) * decae(n, 0.16)
         + 0.25 * np.sin(2 * np.pi * f * 2.76 * t) * decae(n, 0.08)
         + 0.12 * np.sin(2 * np.pi * f * 5.4 * t) * decae(n, 0.03))
    x[:seg(0.002)] *= np.linspace(0, 1, seg(0.002))
    return x / (np.abs(x).max() + 1e-9) * 0.62


def fx_paso(rng):
    """barrido de aire corto para el cambio de escena"""
    n = seg(0.36)
    x = rng.standard_normal(n)
    x = pasaaltos(pasabajos(x, 5000), 600)
    e = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    return x * e / (np.abs(x * e).max() + 1e-9) * 0.22


def fx_marca():
    """arpegio ascendente para el cierre de marca"""
    out = np.zeros(seg(1.2))
    for j, m in enumerate((72, 76, 79, 84)):
        p = pluck(nota(m), 0.7) * 1.6
        i = seg(j * 0.07)
        out[i:i + len(p)] += p[:len(out) - i]
    return out / (np.abs(out).max() + 1e-9) * 0.55


def fx_golpe(rng):
    k = bombo(rng)
    return k * 0.7


def fx_pop():
    """'bloop' corto: un tono que cae rapido, para stickers y textos"""
    n = seg(0.12)
    t = np.arange(n) / SR
    f = 320 + 700 * np.exp(-t / 0.025)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * decae(n, 0.045)
    x[:seg(0.003)] *= np.linspace(0, 1, seg(0.003))
    return x / (np.abs(x).max() + 1e-9) * 0.7


def fx_whoosh(rng):
    """aire que cruza de izquierda a derecha (estereo): la banda amarilla"""
    n = seg(0.5)
    x = pasaaltos(pasabajos(rng.standard_normal(n), 4200), 500)
    e = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    x = x * e / (np.abs(x * e).max() + 1e-9) * 0.5
    pan = np.linspace(-0.8, 0.8, n)
    izq, der = np.sqrt(0.5 * (1 - pan)), np.sqrt(0.5 * (1 + pan))
    return np.stack([x * izq, x * der], axis=1) * 1.414


def fx_whoosh_suave(rng):
    """el whoosh de los largos: mas grave y mas redondo, sin el siseo"""
    n = seg(0.55)
    x = pasaaltos(pasabajos(rng.standard_normal(n), 2200), 220)
    e = np.sin(np.pi * np.linspace(0, 1, n) ** 0.8) ** 2
    x = x * e / (np.abs(x * e).max() + 1e-9) * 0.5
    pan = np.linspace(-0.6, 0.6, n)
    izq, der = np.sqrt(0.5 * (1 - pan)), np.sqrt(0.5 * (1 + pan))
    return np.stack([x * izq, x * der], axis=1) * 1.414


def fx_pop_suave():
    """un toque de madera corto (en vez del 'bloop' de los reels)"""
    n = seg(0.09)
    t = np.arange(n) / SR
    f = 380 + 260 * np.exp(-t / 0.012)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * decae(n, 0.03)
    x[:seg(0.002)] *= np.linspace(0, 1, seg(0.002))
    return x / (np.abs(x).max() + 1e-9) * 0.6


def fx_click():
    n = seg(0.03)
    t = np.arange(n) / SR
    x = np.sin(2 * np.pi * 2300 * t) * decae(n, 0.006)
    return x / (np.abs(x).max() + 1e-9) * 0.6


def fx_campana():
    """dos golpes de campanita (suscribirse)"""
    out = np.zeros(seg(1.1))
    for j, f in enumerate((1318.5, 1760.0)):
        n = seg(0.9)
        t = np.arange(n) / SR
        x = (np.sin(2 * np.pi * f * t) * decae(n, 0.3) + 0.4 * np.sin(2 * np.pi * f * 2.0 * t) * decae(n, 0.12))
        i = seg(j * 0.13)
        out[i:i + n] += x[:len(out) - i]
    return out / (np.abs(out).max() + 1e-9) * 0.55


def fx_subida(rng):
    """subida de tension: ruido y tono que suben"""
    n = seg(1.1)
    t = np.arange(n) / SR
    f = 260 * (4 ** (t / t[-1]))
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4 + pasaaltos(rng.standard_normal(n), 2000) * 0.25
    x *= np.linspace(0, 1, n) ** 2
    x[-seg(0.05):] *= np.linspace(1, 0, seg(0.05))
    return x / (np.abs(x).max() + 1e-9) * 0.5


def resonador(x, f, bw):
    """formante: filtro de 2 polos con frecuencia f y ancho bw (arrays, cambian en el tiempo)"""
    r = np.exp(-np.pi * bw / SR)
    c1 = (2 * r * np.cos(2 * np.pi * f / SR)).tolist()
    c2 = (-r * r).tolist()
    g = (1 - r).tolist()
    xs = x.tolist()
    y = [0.0] * len(xs)
    y1 = y2 = 0.0
    for i in range(len(xs)):
        v = g[i] * xs[i] + c1[i] * y1 + c2[i] * y2
        y2 = y1
        y1 = v
        y[i] = v
    return np.array(y)


def fx_siu(rng):
    """'¡siuuu!' de festejo, sintetizado (sin grabaciones ajenas): una 's' de ruido y una
    vocal 'i' que se cierra en 'u' larga, gritada por cuatro voces (Tor y la tribuna)"""
    dur = 1.9
    n = seg(dur)
    t = np.arange(n) / SR
    out = np.zeros((n, 2))
    voces = [(1.0, 0.0, 1.0, 0.0), (0.82, 0.035, 0.55, -0.5), (1.14, 0.05, 0.45, 0.5), (0.7, 0.02, 0.5, -0.2)]
    k = np.clip((t - 0.2) / 0.3, 0, 1)
    k = k * k * (3 - 2 * k)                       # de 'i' a 'u'
    F = [(280 + 40 * k, 70), (2250 - 1380 * k, 110), (2950 - 650 * k, 160)]
    for mult, retraso, gan, pan in voces:
        # tono de grito: sube al principio y cae despacio, con vibrato
        f0 = 250 * mult * (1 + 0.16 * np.clip(t / 0.22, 0, 1) - 0.2 * np.clip((t - 0.4) / 1.3, 0, 1))
        f0 *= 1 + 0.018 * np.sin(2 * np.pi * 5.6 * t + rng.uniform(0, 6))
        fase = np.cumsum(f0) / SR
        fuente = 2 * (fase % 1) - 1
        fuente = pasabajos(fuente, 3600) + 0.04 * rng.standard_normal(n)
        vocal = sum(resonador(fuente, fq, np.full(n, bw)) * w for (fq, bw), w in zip(F, (1.0, 0.55, 0.3)))
        env = np.clip((t - 0.15) / 0.05, 0, 1) * np.where(t < 1.3, 1.0, np.exp(-(t - 1.3) / 0.18))
        ese = pasaaltos(rng.standard_normal(n), 4200) * np.clip(t / 0.03, 0, 1) * np.clip((0.19 - t) / 0.05, 0, 1)
        x = vocal / (np.abs(vocal).max() + 1e-9) * env + 0.35 * ese
        i = seg(retraso)
        izq, der = np.sqrt(0.5 * (1 - pan)), np.sqrt(0.5 * (1 + pan))
        out[i:, 0] += x[:n - i] * gan * izq
        out[i:, 1] += x[:n - i] * gan * der
    # un poco de estadio: ecos cortos
    eco = np.zeros_like(out)
    for d, a in ((0.045, 0.32), (0.083, 0.24), (0.131, 0.16), (0.2, 0.1)):
        j = seg(d)
        eco[j:] += out[:-j] * a
    out += np.stack([pasabajos(eco[:, 0], 3000), pasabajos(eco[:, 1], 3000)], axis=1)
    return out / (np.abs(out).max() + 1e-9) * 0.85


def fx_publico(rng):
    """la tribuna que estalla: un murmullo de muchas voces que crece y se apaga, con
    gritos sueltos ("oh", "eh") encima. Sintetizado, sin grabaciones ajenas."""
    dur = 3.2
    n = seg(dur)
    t = np.arange(n) / SR
    ruido = rng.standard_normal(n)
    banda = pasabajos(ruido, 2600) - pasabajos(ruido, 260)
    mod = 1 + 0.25 * np.sin(2 * np.pi * 3.1 * t) * np.sin(2 * np.pi * 0.7 * t)
    env = np.clip(t / 0.35, 0, 1) ** 1.5 * np.where(t < 1.9, 1.0, np.exp(-(t - 1.9) / 0.5))
    base = banda * mod * env
    gritos = np.zeros(n)
    for _ in range(7):
        t0, d = 0.1 + rng.uniform(0, 1.4), rng.uniform(0.5, 1.1)
        i0, m = seg(t0), seg(d)
        tt = np.arange(m) / SR
        f0 = rng.uniform(180, 340) * (1 + 0.12 * np.sin(np.pi * tt / d))
        fuente = 2 * ((np.cumsum(f0) / SR) % 1) - 1
        f1, f2 = rng.choice([500.0, 650.0]), rng.choice([900.0, 1100.0, 1700.0])
        v = resonador(fuente, np.full(m, f1), np.full(m, 90.0)) + 0.5 * resonador(fuente, np.full(m, f2), np.full(m, 140.0))
        v = v / (np.abs(v).max() + 1e-9) * np.sin(np.pi * tt / d) ** 0.5
        j1 = min(n, i0 + m)
        gritos[i0:j1] += v[:j1 - i0] * rng.uniform(0.25, 0.45)
    x = base / (np.abs(base).max() + 1e-9) + gritos * env
    out = np.stack([x, np.roll(x, seg(0.013))], axis=1)
    return out / (np.abs(out).max() + 1e-9) * 0.8


def _sierra(f0):
    """fuente de voz: diente de sierra con la frecuencia f0 (array)"""
    return 2 * ((np.cumsum(f0) / SR) % 1) - 1


def _norm(x, pico):
    return x / (np.abs(x).max() + 1e-9) * pico


def fx_hipo(rng):
    """'¡hip!': una vocal corta que salta de tono hacia arriba y se corta en seco"""
    n = seg(0.2)
    t = np.arange(n) / SR
    f0 = 215 + 340 * np.clip(t / 0.07, 0, 1) ** 2
    fuente = pasabajos(_sierra(f0), 4200)
    v = resonador(fuente, np.full(n, 340.0), np.full(n, 80.0)) + 0.6 * resonador(fuente, np.full(n, 2200.0), np.full(n, 130.0))
    env = np.clip(t / 0.012, 0, 1) * np.clip((0.118 - t) / 0.012, 0, 1)
    return _norm(v, 1.0) * env * 0.8


def fx_eructo(rng):
    """eructo de caricatura: voz muy grave y rasposa, con temblor"""
    dur = 0.5
    n = seg(dur)
    t = np.arange(n) / SR
    jit = _norm(pasabajos(rng.standard_normal(n), 30), 1.0)
    f0 = 84 * (1 - 0.3 * t / dur) * (1 + 0.14 * jit)
    fuente = pasabajos(_sierra(f0), 2600) + 0.12 * rng.standard_normal(n)
    v = (resonador(fuente, np.full(n, 470.0), np.full(n, 100.0)) + 0.6 * resonador(fuente, np.full(n, 880.0), np.full(n, 140.0))
         + 0.15 * resonador(fuente, np.full(n, 2400.0), np.full(n, 220.0)))
    temblor = 0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 23 * t))
    env = np.clip(t / 0.02, 0, 1) * np.clip((dur - t) / 0.12, 0, 1)
    return _norm(v, 1.0) * temblor * env * 0.8


def fx_vomito(rng):
    """'bluaaj' de caricatura: una voz grave que se abre de 'u' a 'a' con gorgoteo, y el
    chapoteo del liquido al final. Sintetizado."""
    dur = 1.3
    n = seg(dur)
    t = np.arange(n) / SR
    k = np.clip(t / 0.35, 0, 1)
    jit = _norm(pasabajos(rng.standard_normal(n), 25), 1.0)
    f0 = (150 - 62 * np.clip(t / 0.9, 0, 1)) * (1 + 0.1 * jit)
    fuente = pasabajos(_sierra(f0), 3000) + 0.22 * rng.standard_normal(n)
    v = resonador(fuente, 320 + 430 * k, np.full(n, 110.0)) + 0.6 * resonador(fuente, 800 + 400 * k, np.full(n, 150.0))
    gorgoteo = 0.55 + 0.45 * np.sin(2 * np.pi * 17 * t + 2 * np.sin(2 * np.pi * 3 * t))
    env = np.clip(t / 0.06, 0, 1) * np.where(t < 0.8, 1.0, np.exp(-(t - 0.8) / 0.1))
    voz = _norm(v, 1.0) * gorgoteo * env
    r = rng.standard_normal(n)
    banda = pasabajos(r, 1900) - pasabajos(r, 320)
    burbujas = 0.5 + 0.5 * np.repeat(rng.random(n // 700 + 1), 700)[:n]
    env_l = np.clip((t - 0.22) / 0.3, 0, 1) * np.where(t < 0.95, 1.0, np.exp(-(t - 0.95) / 0.12))
    liquido = _norm(banda, 1.0) * burbujas * env_l
    return _norm(0.8 * voz + 0.55 * liquido, 0.8)


def fx_llanto(rng):
    """llanto de caricatura ('buaaa-ja-ja'): tres sollozos que caen de tono"""
    out = np.zeros(seg(1.5))
    for t0, d, f_ini in ((0.0, 0.62, 520.0), (0.66, 0.3, 470.0), (1.0, 0.44, 430.0)):
        m = seg(d)
        tt = np.arange(m) / SR
        f0 = f_ini * (1 - 0.32 * tt / d) * (1 + 0.035 * np.sin(2 * np.pi * 7.5 * tt))
        fuente = pasabajos(_sierra(f0), 3800)
        k = np.clip(tt / 0.08, 0, 1)
        v = (resonador(fuente, 350 + 450 * k, np.full(m, 100.0)) + 0.55 * resonador(fuente, 900 + 400 * k, np.full(m, 140.0))
             + 0.2 * resonador(fuente, np.full(m, 2700.0), np.full(m, 200.0)))
        env = np.clip(tt / 0.03, 0, 1) * np.clip((d - tt) / 0.08, 0, 1)
        i0 = seg(t0)
        out[i0:i0 + m] += (_norm(v, 1.0) * env)[:len(out) - i0]
    return _norm(out, 0.7)


def fx_sirena():
    """sirena de patrulla: un tono que sube y baja dos veces"""
    dur = 1.5
    n = seg(dur)
    t = np.arange(n) / SR
    f = 760 + 380 * np.sin(2 * np.pi * 1.4 * t - np.pi / 2)
    fase = np.cumsum(f) / SR
    x = np.sin(2 * np.pi * fase) + 0.35 * np.sign(np.sin(2 * np.pi * fase))
    x = pasabajos(x, 3200)
    env = np.clip(t / 0.08, 0, 1) * np.clip((dur - t) / 0.25, 0, 1)
    return _norm(x, 1.0) * env * 0.5


def fx_crunch(rng):
    """mordiscos crujientes (papas, galletas): tres rafagas de granos de ruido"""
    out = np.zeros(seg(0.5))
    for t0 in (0.0, 0.17, 0.31):
        m = seg(0.09)
        granos = pasaaltos(rng.standard_normal(m), 1800) * (rng.random(m) > 0.7)
        x = granos * decae(m, 0.024) * rng.uniform(0.7, 1.0)
        i0 = seg(t0)
        out[i0:i0 + m] += x
    return _norm(out, 0.75)


def fx_tos(rng):
    """tos seca de caricatura: dos golpes de aire con un poco de voz"""
    out = np.zeros(seg(0.5))
    for t0, g in ((0.0, 1.0), (0.2, 0.8)):
        m = seg(0.16)
        tt = np.arange(m) / SR
        r = rng.standard_normal(m)
        aire = pasabajos(r, 3200) - pasabajos(r, 450)
        f0 = 170 * (1 - 0.3 * tt / 0.16)
        voz = resonador(pasabajos(_sierra(f0), 2500), np.full(m, 620.0), np.full(m, 160.0))
        x = (_norm(aire, 1.0) + 0.5 * _norm(voz, 1.0)) * decae(m, 0.04) * np.clip(tt / 0.006, 0, 1)
        i0 = seg(t0)
        out[i0:i0 + m] += x * g
    return _norm(out, 0.8)


def poner2(buf, x, t, g=1.0):
    """como poner, pero x ya es estereo"""
    i = seg(t)
    if i >= buf.shape[0] or i + len(x) <= 0:
        return
    j0 = max(0, -i)
    x = x[j0:]
    i = max(0, i)
    n = min(len(x), buf.shape[0] - i)
    buf[i:i + n] += x[:n] * g


def normalizar_voz(voz, objetivo=-19.0):
    """lleva la voz a ~-19 dBFS RMS medido solo donde se habla"""
    mono = np.abs(voz).mean(axis=1)
    w = seg(0.05)
    n = len(mono) // w
    rms = np.sqrt(np.mean(mono[:n * w].reshape(n, w) ** 2, axis=1) + 1e-12)
    hablado = rms[rms > np.percentile(rms, 50)]
    actual = 20 * np.log10(np.sqrt(np.mean(hablado ** 2)) + 1e-12)
    return voz * 10 ** ((objetivo - actual) / 20)


def limitar(x, techo=0.92):
    """limitador de picos: baja la ganancia rapido y la devuelve despacio"""
    w = seg(0.005)
    n = len(x) // w + 1
    pad = np.zeros((n * w, 2))
    pad[:len(x)] = x
    picos = np.abs(pad).reshape(n, w, 2).max(axis=(1, 2))
    g = np.minimum(1.0, techo / (picos + 1e-9))
    # mira hacia adelante un bloque y suelta en ~120 ms
    g = np.minimum(g, np.concatenate([g[1:], [1.0]]))
    suelta = np.exp(-1 / (0.12 / 0.005))
    for i in range(1, n):
        g[i] = min(g[i], g[i - 1] * suelta + (1 - suelta))
    gm = np.repeat(g, w)[:len(x)]
    return x * gm[:, None]


def envolvente_voz(voz):
    """0..1 segun cuanto se habla (ventanas de 50 ms, suavizado)"""
    mono = np.abs(voz).mean(axis=1)
    w = seg(0.05)
    n = len(mono) // w
    rms = np.sqrt(np.mean(mono[:n * w].reshape(n, w) ** 2, axis=1) + 1e-12)
    ref = np.percentile(rms, 90) + 1e-9
    k = np.clip(rms / ref, 0, 1)
    k = np.convolve(k, np.ones(8) / 8, mode='same')
    return np.interp(np.arange(len(mono)), np.arange(n) * w + w / 2, k)


# ---------------------------------------------------------------- mezcla

def leer_wav(ruta, dur, fundido=True):
    w = wave.open(ruta)
    sr, ch, n = w.getframerate(), w.getnchannels(), w.getnframes()
    x = np.frombuffer(w.readframes(n), dtype=np.int16).astype(float) / 32768
    x = x.reshape(-1, ch)
    if ch == 1:
        x = np.repeat(x, 2, axis=1)
    if sr != SR:
        idx = np.arange(0, len(x), sr / SR)
        x = np.stack([np.interp(idx, np.arange(len(x)), x[:, c]) for c in range(2)], axis=1)
    reps = int(np.ceil(seg(dur) / len(x)))
    x = np.tile(x, (reps, 1))[:seg(dur)]
    if fundido:
        fo = seg(1.2)
        x[-fo:] *= np.linspace(1, 0, fo)[:, None]
    return x


def fx_arena(rng):
    """un pie que se hunde en la arena seca: un golpe sordo y el roce de los granos"""
    n = seg(0.24)
    t = np.arange(n) / SR
    roce = pasaaltos(pasabajos(rng.standard_normal(n), rng.uniform(3000, 4200)), rng.uniform(500, 800))
    env = np.minimum(1, t / 0.012) * np.exp(-t / rng.uniform(0.045, 0.065))
    grano = np.repeat(rng.random(n // 60 + 1), 60)[:n] ** 2 * 0.8 + 0.35
    sordo = np.sin(2 * np.pi * np.cumsum(62 + 40 * np.exp(-t / 0.02)) / SR) * np.exp(-t / 0.035)
    x = roce * env * grano
    x = x / (np.abs(x).max() + 1e-9) + 0.45 * sordo
    return x / (np.abs(x).max() + 1e-9) * 0.5


def fx_viento(rng):
    """una rafaga del desierto: entra y se va en 4,4 s, con dos soplidos que se mueven de lado a lado"""
    n = seg(4.4)
    t = np.arange(n) / SR
    izq = pasaaltos(pasabajos(rng.standard_normal(n), 620), 90)
    der = pasaaltos(pasabajos(rng.standard_normal(n), 620), 90)
    silba = pasaaltos(pasabajos(rng.standard_normal(n), 1500), 800) * 0.22
    e = np.sin(np.pi * t / t[-1]) ** 1.3
    sopla = 0.65 + 0.35 * np.sin(2 * np.pi * (0.55 * t + rng.random())) * np.sin(2 * np.pi * 0.23 * t + rng.random())
    x = np.stack([(izq + silba) * (0.8 + 0.2 * np.sin(t * 1.7)), (der + silba) * (0.8 - 0.2 * np.sin(t * 1.7))], axis=1) * (e * sopla)[:, None]
    return x / (np.abs(x).max() + 1e-9) * 0.4


def fx_fuego(rng):
    """la fogata: un soplido grave y chasquidos sueltos, 1,7 s"""
    n = seg(1.7)
    x = pasabajos(rng.standard_normal(n), 420) * 0.5
    for _ in range(26):
        i, m = int(rng.integers(0, n - seg(0.03))), seg(rng.uniform(0.004, 0.018))
        x[i:i + m] += pasaaltos(rng.standard_normal(m), 900) * decae(m, 0.004) * rng.uniform(0.3, 1.6)
    e = np.minimum(1, np.minimum(np.arange(n) / seg(0.15), (n - np.arange(n)) / seg(0.4)))
    return x * e / (np.abs(x).max() + 1e-9) * 0.45


def _pico(x, k):
    return x / (np.abs(x).max() + 1e-9) * k


def fx_hierba(rng):
    """un pie (o una mano) en el pasto: el roce corto de las hojas y el golpe blando de la tierra"""
    n = seg(0.22)
    t = np.arange(n) / SR
    roce = pasaaltos(pasabajos(rng.standard_normal(n), rng.uniform(5200, 7000)), rng.uniform(1500, 2100))
    hojas = np.repeat(rng.random(n // 90 + 1), 90)[:n] ** 3 + 0.12
    env = np.minimum(1, t / 0.02) * np.exp(-t / rng.uniform(0.05, 0.075))
    sordo = np.sin(2 * np.pi * np.cumsum(70 + 45 * np.exp(-t / 0.015)) / SR) * np.exp(-t / 0.04)
    return _pico(_pico(roce * env * hojas, 0.7) + 0.55 * sordo, 0.5)


def fx_madera(rng):
    """la zapatilla en una tabla: un golpe hueco"""
    n = seg(0.26)
    t = np.arange(n) / SR
    f = rng.uniform(150, 190)
    x = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.045) + 0.55 * np.sin(2 * np.pi * f * 2.37 * t) * np.exp(-t / 0.028) + 0.3 * np.sin(2 * np.pi * f * 4.1 * t) * np.exp(-t / 0.014)
    x += 0.35 * pasabajos(rng.standard_normal(n), 2600) * np.exp(-t / 0.008)
    return _pico(x, 0.5)


def fx_metal(rng):
    """la zapatilla en un escalon de rejilla: golpe corto y un timbre que queda vibrando"""
    n = seg(0.55)
    t = np.arange(n) / SR
    f = rng.uniform(300, 360)
    x = sum(a * np.sin(2 * np.pi * f * r * t + rng.random() * 6) * np.exp(-t / d) for a, r, d in ((1, 1, 0.09), (0.6, 2.76, 0.07), (0.42, 5.4, 0.12), (0.22, 8.9, 0.09)))
    x += 0.8 * pasabajos(rng.standard_normal(n), 1800) * np.exp(-t / 0.012)
    return _pico(x * np.minimum(1, t / 0.0015), 0.5)


def fx_jadeo(rng):
    """respirar fuerte: entra el aire (agudo y corto) y sale (grave y largo)"""
    n = seg(1.0)
    t = np.arange(n) / SR
    r = rng.standard_normal(n)
    entra = pasaaltos(pasabajos(r, 3600), 1300) * np.where(t < 0.36, np.sin(np.pi * np.clip(t / 0.36, 0, 1)) ** 1.5, 0)
    u = np.clip((t - 0.42) / 0.5, 0, 1)
    sale = pasaaltos(pasabajos(rng.standard_normal(n), 2100), 480) * np.sin(np.pi * u ** 0.6) ** 1.4
    return _pico(_pico(entra, 0.5) + _pico(sale, 0.9), 0.5)


def fx_bocina(rng):
    """la bocina de aire de la largada"""
    n = seg(0.85)
    t = np.arange(n) / SR
    f = 415 * (1 - 0.05 * np.exp(-t / 0.03))
    x = sum(_sierra(f * r + 1.5 * np.sin(2 * np.pi * 6 * t)) for r in (1, 1.26, 1.498))
    x = pasabajos(x, 3200) * env_adsr(n, 0.012, 0.1, 0.85, 0.12)
    return _pico(x, 0.45)


def fx_brazada(rng):
    """la mano que entra al agua: un chapoteo corto con burbujas"""
    n = seg(0.7)
    t = np.arange(n) / SR
    ch = pasaaltos(pasabajos(rng.standard_normal(n), rng.uniform(4200, 5600)), 700) * np.minimum(1, t / 0.012) * np.exp(-t / rng.uniform(0.11, 0.16))
    x = _pico(ch, 0.8)
    for _ in range(9):
        i, m = int(rng.integers(seg(0.03), n - seg(0.09))), seg(rng.uniform(0.025, 0.06))
        tt = np.arange(m) / SR
        f = rng.uniform(420, 1100) * (1 + tt / tt[-1] * rng.uniform(0.3, 0.9))
        x[i:i + m] += np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / tt[-1]) * rng.uniform(0.08, 0.22) * np.exp(-i / seg(0.4))
    return _pico(x, 0.5)


def fx_ola(rng):
    """el mar abierto: una ola que llega y se deshace, 4,2 s, de lado a lado"""
    n = seg(4.2)
    t = np.arange(n) / SR
    e = np.sin(np.pi * t / t[-1]) ** 1.6 * (0.7 + 0.3 * np.sin(2 * np.pi * 0.42 * t + rng.random() * 6))
    c = [pasabajos(rng.standard_normal(n), 900) + 0.45 * pasaaltos(pasabajos(rng.standard_normal(n), 5200), 1600) * e for _ in range(2)]
    x = np.stack([c[0] * (0.8 + 0.2 * np.sin(t)), c[1] * (0.8 - 0.2 * np.sin(t))], axis=1) * e[:, None]
    return _pico(x, 0.4)


def fx_rueda(rng):
    """la bici lanzada: el zumbido de las cubiertas, el aire y la cadena, 2,8 s"""
    n = seg(2.8)
    t = np.arange(n) / SR
    e = np.minimum(1, np.minimum(t / 0.35, (t[-1] - t) / 0.45))
    aire = pasaaltos(pasabajos(rng.standard_normal(n), 1100), 120) * (0.85 + 0.15 * np.sin(2 * np.pi * 1.35 * t))
    goma = pasaaltos(pasabajos(rng.standard_normal(n), 420), 170) * 1.1
    cad = np.zeros(n)
    for k in range(int(2.8 * 46)):
        i, m = seg(k / 46 + rng.uniform(0, 0.004)), seg(0.006)
        if i + m < n:
            cad[i:i + m] += pasabajos(pasaaltos(rng.standard_normal(m), 1800), 4600) * decae(m, 0.0016) * (0.7 + 0.3 * np.sin(2 * np.pi * 1.35 * k / 46))
    return _pico((aire + goma + 0.55 * cad) * e, 0.42)


def _motor(fase, rng, aspero=0.25):
    """el timbre de un motor a partir de su fase (en ciclos): sierra, sus mitades y ruido que late con ella"""
    x = (2 * (fase % 1) - 1) + 0.62 * (2 * ((fase * 0.5) % 1) - 1) + 0.35 * np.sin(2 * np.pi * fase * 2 + 1.1 * np.sin(2 * np.pi * fase))
    return x + aspero * pasabajos(rng.standard_normal(len(fase)), 5200) * (0.5 + 0.5 * np.sin(2 * np.pi * fase))


def fx_pasada(rng, f0=430.0, dur=2.6, cruce=1.15, vel=62.0, dist=5.0, sentido=1, grave=3800):
    """un auto que pasa: el tono baja al cruzar (Doppler) y viaja de un oido al otro"""
    n = seg(dur)
    t = np.arange(n) / SR
    x = vel * (t - cruce)
    d = np.sqrt(x * x + dist * dist)
    dop = 1 / (1 + (vel * x / d) / 340.0)
    y = _motor(np.cumsum(f0 * dop * (1 + 0.004 * np.sin(2 * np.pi * 9 * t))) / SR, rng)
    y = pasabajos(y, grave) + 0.35 * pasaaltos(pasabajos(rng.standard_normal(n), 2400), 300)
    a = (dist / d) ** 0.85 * np.minimum(1, np.minimum(t / 0.12, (dur - t) / 0.35))
    p = 0.5 + 0.42 * sentido * np.tanh(x / (dist * 2.2))
    return _pico(np.stack([y * a * np.sqrt(1 - p), y * a * np.sqrt(p)], axis=1), 0.6)


def fx_acelera(rng, f0=250.0, f1=520.0, dur=2.8, marchas=3, grave=2600):
    """desde adentro: sube de vueltas, corta y pasa de marcha"""
    n = seg(dur)
    t = np.arange(n) / SR
    u = (t / dur * marchas) % 1
    m = np.floor(t / dur * marchas)
    f = (f0 + (f1 - f0) * (0.30 * m / max(1, marchas - 1))) + (f1 - f0) * 0.70 * u ** 0.75
    corte = np.where((u < 0.05) & (m > 0), 0.25, 1.0)
    y = pasabajos(_motor(np.cumsum(pasabajos(f, 40)) / SR, rng, 0.3) * pasabajos(corte, 60), grave)
    return _pico(y * np.minimum(1, np.minimum(t / 0.1, (dur - t) / 0.4)), 0.5)


def fx_chirrido(rng):
    """la goma que se arrastra al frenar"""
    n = seg(0.8)
    t = np.arange(n) / SR
    f = 980 - 260 * t / t[-1] + 26 * np.sin(2 * np.pi * 21 * t) + pasabajos(rng.standard_normal(n), 60) * 60
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) + 0.5 * np.sin(4 * np.pi * np.cumsum(f) / SR + 0.6) + 0.5 * pasaaltos(pasabajos(rng.standard_normal(n), 2600), 700)
    return _pico(y * np.minimum(1, np.minimum(t / 0.05, (t[-1] - t) / 0.3)), 0.4)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--dur', type=float, required=True)
    ap.add_argument('--cues', required=True)
    ap.add_argument('--nivel-voz', type=float, default=-19.0, help='volumen de la voz de --base, en dBFS RMS mientras habla')
    ap.add_argument('--out', required=True)
    ap.add_argument('--sin-musica', action='store_true')
    ap.add_argument('--musica', default=None, help='wav propio para el fondo')
    ap.add_argument('--bpm', type=float, default=118)
    ap.add_argument('--semilla', type=int, default=3)
    ap.add_argument('--nivel-musica', type=float, default=-21.0, help='dB RMS del fondo')
    ap.add_argument('--base', default=None, help='wav de la voz (videos largos): va a volumen original')
    ap.add_argument('--suave', action='store_true', help='reels cine: sin campanita ni tribuna, y pasos, toques, jadeos y barridos muy abajo')
    ap.add_argument('--nivel-efectos', type=float, default=0.0, help='dB de los efectos')
    a = ap.parse_args()

    rng = np.random.default_rng(a.semilla)
    total = np.zeros((seg(a.dur), 2))
    voz = normalizar_voz(leer_wav(a.base, a.dur, fundido=False), a.nivel_voz) if a.base else None

    if not a.sin_musica:
        fondo = leer_wav(a.musica, a.dur) if a.musica else musica(a.dur, a.bpm, a.semilla)
        rms = np.sqrt(np.mean(fondo ** 2)) + 1e-9
        fondo *= 10 ** (a.nivel_musica / 20) / rms
        fondo = fondo[:len(total)]
        if voz is not None:
            # la musica baja hasta -10 dB mientras se habla
            k = envolvente_voz(voz)[:len(fondo)]
            fondo *= (1 - 0.68 * k)[:, None]
        total[:len(fondo)] += fondo

    efectos = {'error': fx_error(), 'bien': fx_bien(), 'ding': fx_bien(), 'paso': fx_paso(rng),
               'marca': fx_marca(), 'golpe': fx_golpe(rng), 'pop': fx_pop(), 'whoosh': fx_whoosh(rng),
               'click': fx_click(), 'campana': fx_campana(), 'subida': fx_subida(rng), 'siu': fx_siu(rng),
               'publico': fx_publico(rng), 'hipo': fx_hipo(rng), 'eructo': fx_eructo(rng), 'vomito': fx_vomito(rng),
               'llanto': fx_llanto(rng), 'sirena': fx_sirena(), 'crunch': fx_crunch(rng), 'tos': fx_tos(rng),
               # con variantes: suena una distinta cada vez
               'arena': [fx_arena(rng) for _ in range(7)], 'viento': [fx_viento(rng) for _ in range(4)], 'fuego': fx_fuego(rng),
               'pasto': [fx_hierba(rng) for _ in range(7)], 'madera': [fx_madera(rng) for _ in range(5)], 'metal': [fx_metal(rng) for _ in range(5)],
               'jadeo': [fx_jadeo(rng) for _ in range(3)], 'bocina': fx_bocina(rng),
               'brazada': [fx_brazada(rng) for _ in range(6)], 'ola': [fx_ola(rng) for _ in range(3)], 'rueda': [fx_rueda(rng) for _ in range(2)],
               'monoplaza': [fx_pasada(rng, f, sentido=k) for f, k in ((455, 1), (430, -1), (480, 1))],
               'kart': [fx_pasada(rng, f, vel=24, dist=3.2, dur=2.4, sentido=k, grave=3000) for f, k in ((205, 1), (225, -1), (190, 1))],
               'acelera': [fx_acelera(rng), fx_acelera(rng, 230, 480, 2.4, 2)], 'kartmotor': fx_acelera(rng, 120, 235, 2.6, 1, 2200), 'chirrido': fx_chirrido(rng)}
    ganancia = {'error': 0.85, 'bien': 0.75, 'ding': 0.6, 'paso': 0.5, 'marca': 0.7, 'golpe': 0.6,
                'pop': 0.55, 'whoosh': 0.7, 'click': 0.6, 'campana': 0.6, 'subida': 0.5, 'siu': 0.9, 'publico': 0.75,
                'hipo': 0.7, 'eructo': 0.75, 'vomito': 0.8, 'llanto': 0.6, 'sirena': 0.45, 'crunch': 0.75, 'tos': 0.75,
                'arena': 0.22, 'viento': 0.16, 'fuego': 0.35,
                'pasto': 0.24, 'madera': 0.26, 'metal': 0.2, 'jadeo': 0.16, 'bocina': 0.3, 'brazada': 0.3, 'ola': 0.17, 'rueda': 0.2,
                'monoplaza': 0.3, 'kart': 0.24, 'acelera': 0.17, 'kartmotor': 0.15, 'chirrido': 0.13}
    if voz is not None:
        # en los largos los efectos acompanan a la voz: quedan unos dB por debajo
        ganancia.update({'error': 0.3, 'golpe': 0.35, 'ding': 0.45, 'bien': 0.45, 'pop': 0.6, 'whoosh': 0.8,
                         'click': 0.5, 'campana': 0.45, 'subida': 0.4, 'marca': 0.5})
        # debajo de una voz, el aire y el 'bloop' van mas suaves (sin agudos que piquen)
        efectos['whoosh'] = fx_whoosh_suave(rng)
        efectos['pop'] = fx_pop_suave()
    nivel = 10 ** (a.nivel_efectos / 20)
    if a.suave:
        # pedido del autor: el ambiente se intuye, no se oye. Sin campanita ni tribuna; pasos, toques y jadeos, muy abajo
        for k, f in {'campana': 0, 'publico': 0, 'paso': 0.35, 'pasto': 0.35, 'arena': 0.35, 'madera': 0.35, 'metal': 0.35,
                     'pop': 0.3, 'jadeo': 0.3, 'whoosh': 0.5, 'golpe': 0.6, 'bien': 0.5}.items():
            ganancia[k] *= f
    with open(a.cues) as fh:
        cues = json.load(fh)
    for i, c in enumerate(cues):
        x = efectos.get(c['tipo'])
        if x is None:
            continue
        if isinstance(x, list):
            x = x[i % len(x)]
        g = ganancia[c['tipo']] * float(c.get('g', 1)) * nivel
        if x.ndim == 2:
            poner2(total, x, max(0.0, float(c['t'])), g)
        else:
            poner(total, x, max(0.0, float(c['t'])), g)
    if voz is not None:
        total += voz[:len(total)]

    if voz is not None:
        total = limitar(total)
    pico = np.abs(total).max()
    if pico > 0.89:
        total *= 0.89 / pico
    pcm = (np.clip(total, -1, 1) * 32767).astype(np.int16)
    w = wave.open(a.out, 'wb')
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
    w.close()
    print('pista', a.out, '·', round(a.dur, 2), 's ·', len(cues), 'efectos')


if __name__ == '__main__':
    main()
