#!/usr/bin/env python3
"""Acorta un reel ya grabado: quita silencios o frases enteras de la imagen, la voz y los efectos a la vez.

  python3 herramientas/recortar.py cortes.json --parte imagen|sonido|todo

cortes.json: { "video", "voz" (wav 48 kHz), "cues", "salida", "total" (cuadros), "fps": 60,
  "quitar": [[desde, hasta], ...]   en segundos del video original,
  "parches": [[cuadro_a, cuadro_b, "carpeta con AAAAA.mp4 de 120 cuadros"], ...]   tomas regrabadas (opcional) }
Entre frases se dejan 0,30-0,38 s de aire. La voz no se procesa: solo se corta (con 8 ms de fundido en cada union).
Cada corte se come primero la cola de la toma que termina, asi el salto cae justo en el cambio de plano.
"""
import json, math, os, subprocess, sys, wave
import numpy as np

# que se reproduzca entero en cualquier telefono: nivel 4.2, sin picos de peso y un cuadro clave por segundo
LIVIANO = ['-profile:v', 'high', '-level:v', '4.2', '-refs', '3', '-bf', '2', '-maxrate', '9M', '-bufsize', '9M', '-g', '60']
AQUI = os.path.dirname(os.path.abspath(__file__))
c = json.load(open(sys.argv[1])); parte = sys.argv[sys.argv.index('--parte') + 1] if '--parte' in sys.argv else 'todo'
fps, total = c.get('fps', 60), c['total']
Q = [(math.ceil(a * fps - 1e-6), math.ceil(b * fps - 1e-6)) for a, b in c['quitar']]
queda, p = [], 0
for a, b in Q:
    assert p <= a < b <= total, (a, b)
    queda.append((p, a)); p = b
queda.append((p, total)); queda = [x for x in queda if x[1] > x[0]]
nuevo = sum(b - a for a, b in queda); base = os.path.splitext(c['salida'])[0]; mezcla = base + '-mezcla.wav'
print('queda', nuevo, 'cuadros ·', round(nuevo / fps, 2), 's')

if parte in ('sonido', 'todo'):
    w = wave.open(c['voz']); r, n = w.getframerate(), w.getnchannels(); assert w.getsampwidth() == 2
    x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).reshape(-1, n).astype(np.float64); f = int(r * 0.008); L = []
    for i, (a, b) in enumerate(queda):
        s = x[a * r // fps: b * r // fps].copy(); g = np.linspace(0, 1, f)[:, None]
        if i: s[:f] *= g
        if i < len(queda) - 1: s[-f:] *= g[::-1]
        L.append(s)
    voz = base + '-voz.wav'; o = wave.open(voz, 'wb'); o.setnchannels(n); o.setsampwidth(2); o.setframerate(r); o.writeframes(np.concatenate(L).round().astype(np.int16).tobytes()); o.close()
    def mueve(t):   # un efecto dentro de lo quitado se corre a la union si anunciaba lo que sigue; si no, se va
        k = t * fps; q = 0
        for a, b in Q:
            if k >= b: q += b - a
            elif k >= a: return (a - q) / fps if b - k < 0.35 * fps else None
        return (k - q) / fps
    cu = []
    for e in json.load(open(c['cues'])):
        t = mueve(e['t'])
        if t is not None: cu.append(dict(e, t=round(t, 3)))
    json.dump(cu, open(base + '-cues.json', 'w'), indent=1)
    subprocess.run(['python3', AQUI + '/audio.py', '--dur', str(nuevo / fps), '--cues', base + '-cues.json', '--out', mezcla, '--sin-musica', '--base', voz, '--nivel-voz=-16', '--nivel-efectos=-1', '--suave'], check=True)

if parte in ('imagen', 'todo'):
    T = []   # (archivo, desde, hasta) en cuadros del archivo
    for a, b in queda:
        k = a
        for pa, pb, d in sorted(c.get('parches', [])):
            for i in range(pa, pb, 120):
                j = min(pb, i + 120); u, v = max(k, i), min(b, j)
                if u >= v: continue
                if u > k: T.append((c['video'], k, u))
                T.append((f'{d}/{i:05d}.mp4', u - i, v - i)); k = v
        if k < b: T.append((c['video'], k, b))
    assert sum(b - a for _, a, b in T) == nuevo
    ent, fil = [], []; arch = sorted({t[0] for t in T})
    for i, s in enumerate(arch):
        ent += ['-i', s]; m = [j for j, t in enumerate(T) if t[0] == s]
        fil.append(f'[{i}:v]split={len(m)}' + ''.join(f'[s{j}]' for j in m))
    fil += [f'[s{j}]trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS[p{j}]' for j, (_, a, b) in enumerate(T)]
    fil.append(''.join(f'[p{j}]' for j in range(len(T))) + f'concat=n={len(T)}:v=1[o]')
    subprocess.run(['nice', '-n', '5', 'ffmpeg', '-v', 'error', '-y'] + ent + ['-filter_complex', ';'.join(fil), '-map', '[o]', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium', '-tune', 'animation', *LIVIANO, '-r', str(fps), base + '-mudo.mp4'], check=True)

if os.path.exists(base + '-mudo.mp4') and os.path.exists(mezcla):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', base + '-mudo.mp4', '-i', mezcla, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', c['salida']], check=True)
    print('listo', c['salida'])
