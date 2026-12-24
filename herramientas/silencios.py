#!/usr/bin/env python3
"""python3 herramientas/silencios.py voz.wav [minimo=0.24]  -> los huecos sin voz, aunque adentro haya una respiracion o un chasquido.
Mide la fuerza cada 20 ms; lo que no llega a -36 dB, o suena menos de 60 ms seguidos, no cuenta como voz."""
import sys, wave
import numpy as np
w = wave.open(sys.argv[1]); m = float(sys.argv[2]) if len(sys.argv) > 2 else 0.24
r, n = w.getframerate(), w.getnchannels(); x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).reshape(-1, n)[:, 0] / 32768.0
h = int(r * 0.02); db = [20 * np.log10(np.sqrt(np.mean(x[i:i + h] ** 2)) + 1e-6) for i in range(0, len(x) - h, h)]
v = [d > -36 for d in db]; i = 0
while i < len(v):
    j = i
    while j < len(v) and v[j] == v[i]: j += 1
    if v[i] and j - i < 3: v[i:j] = [False] * (j - i)
    i = j
i = 0
while i < len(v):
    j = i
    while j < len(v) and v[j] == v[i]: j += 1
    if not v[i] and (j - i) * 0.02 >= m: print('%6.2f - %6.2f   %.2f' % (i * 0.02, j * 0.02, (j - i) * 0.02))
    i = j
