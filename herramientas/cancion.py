#!/usr/bin/env python3
"""
La voz de un video CANTADO (plano secuencia): la base de dembow original + cada linea de la letra en su compas.

  python3 herramientas/cancion.py voy-pa-adentro [--ref ~/.torvick/voz/ref.wav] [--bpm 117.5] [--grabar]
  # con la voz que grabo Victor encima de la base (una sola pista, ya en tiempo):
  python3 herramientas/cancion.py voy-pa-adentro --pista videos/voy-pa-adentro-canto.wav [--grabar]
  # si Victor canto a su tempo (sin la base en los audifonos): su toma armada por bloques, la base a ese
  # tempo y cada escena del largo de su linea
  python3 herramientas/cancion.py voy-pa-adentro --pista <su canto armado> --bpm 115.2 --tiempos d1,d2,...

Como funciona:
  - cada escena dura un numero entero de compases: el que sale de redondear su `dur` del .jsx
    (asi el video sin voz ya va a tiempo y los cortes caen en el compas);
  - la letra se dice con la voz clonada (voz.py: clonar_lineas, dos candidatas, la que whisper entiende
    completa) y cada palabra se corre a la semicorchea mas cercana (el ritmo): el audio entre una palabra
    y la siguiente se estira o se encoge un poco (rubberband de ffmpeg, no cambia el tono) y la linea
    entra en su compas. Nada se recorta: solo se acomoda;
  - la base: audio.dembow (original, sin samples ajenos) con una letra por compas segun la escena:
    Intro 'i', Corte 'p' (solo piano), el resto 'f', la accion 'f' y el cierre 'o'.

Deja:
  voces/<id>.js           duraciones, palabras con su tiempo (subtitulos de karaoke) y el volumen de la VOZ
                          (la boca de Tor); va a git, no tiene audio
  videos/<id>-voz.wav     la mezcla (voz + base): la pista del video
  videos/<id>-base.wav    la base sola, del largo del video, para que Victor grabe encima
  videos/<id>-solo-voz.wav la voz sola, ya en tiempo
Con --grabar llama a grabar.js con esos tiempos y esa pista y deja videos/<id>-voz.mp4.

La voz clonada no canta: dice la letra a tiempo. La version para publicar es Victor cantando encima de
<id>-base.wav (--pista). Necesita lo mismo que voz.py (chatterbox solo para clonar) y ffmpeg con rubberband.
"""
import argparse, json, os, re, subprocess, sys, tempfile, wave

import numpy as np
import soundfile as sf
import librosa

AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import audio   # noqa: E402
import voz     # noqa: E402

RAIZ = voz.RAIZ
SR = audio.SR   # 48 kHz para la mezcla (la voz clonada sale a 24 kHz)


def letra_de(nombre):
    n = (nombre or '').lower()
    if n.startswith('intro'): return 'i'
    if n.startswith('corte'): return 'p'
    return 'f'


def canta(e):
    n = (e.get('nombre') or '').lower()
    return any(n.startswith(k) for k in ('coro', 'verso', 'final', 'puente', 'corte'))


def estirar_trozo(y, sr, r):
    """y estirado por r (>1 = mas rapido) con rubberband; vuelve del largo exacto len(y)/r"""
    meta = int(round(len(y) / r))
    if abs(r - 1) < 0.015 or len(y) < int(0.03 * sr):
        z = librosa.resample(y, orig_sr=len(y), target_sr=max(1, meta)) if len(y) != meta and len(y) > 8 else y
        return np.asarray(z[:meta], dtype=np.float32)
    with tempfile.TemporaryDirectory() as d:
        a, b = os.path.join(d, 'a.wav'), os.path.join(d, 'b.wav')
        sf.write(a, y, sr)
        r2 = min(4.0, max(0.25, r))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a, '-filter:a', 'rubberband=tempo=%.4f:transients=crisp' % r2, b], check=True)
        z, _ = sf.read(b, dtype='float32')
    z = z if z.ndim == 1 else z.mean(axis=1)
    if len(z) >= meta: return z[:meta]
    return np.concatenate([z, np.zeros(meta - len(z), dtype=np.float32)])


def a_tiempo(y, sr, oidas, s16, slots_max, primera=0):
    """corre cada palabra a su semicorchea. oidas = [(t0, t1, palabra)] (segundos, de whisper).
    Devuelve el audio nuevo y la funcion que lleva un tiempo del audio original al nuevo."""
    if not oidas:
        return y, (lambda t: t)
    on = [max(0.0, o[0] - 0.02) for o in oidas]   # un poco antes de la palabra: la consonante entra completa
    on[0] = 0.0
    for i in range(1, len(on)):
        on[i] = max(on[i], on[i - 1] + 0.04)
    fin = len(y) / sr
    natural = (oidas[-1][1] - on[0])
    g = max(1.0, natural / (slots_max * s16 * 0.92))
    for _ in range(40):
        slots = []
        for i, t in enumerate(on):
            s = int(round((t - on[0]) / g / s16)) + primera
            if slots and s <= slots[-1]: s = slots[-1] + 1
            slots.append(s)
        ult = slots[-1] + max(1, int(np.ceil((fin - on[-1]) / g / s16)))
        if ult <= slots_max + primera: break
        g *= 1.04
    dest = [s * s16 for s in slots]
    fin_dest = dest[-1] + (fin - on[-1]) / g
    src = on + [fin]; dst = dest + [fin_dest]
    trozos = []
    pad = int(0.04 * sr)
    for i in range(len(src) - 1):
        a0, a1 = int(src[i] * sr), int(src[i + 1] * sr)
        largo_dst = int(round(dst[i + 1] * sr)) - int(round(dst[i] * sr))
        if a1 - a0 < 8 or largo_dst < 8:
            continue
        r = (a1 - a0) / largo_dst
        # con un poco de contexto a cada lado (sin bordes raros) y despues se corta lo que corresponde
        c0, c1 = max(0, a0 - pad), min(len(y), a1 + pad)
        z = estirar_trozo(y[c0:c1], sr, r)
        i0 = int(round((a0 - c0) / r))
        trozos.append(z[i0:i0 + largo_dst])
    # fundidos de 4 ms entre trozos
    n = int(0.004 * sr)
    out = trozos[0].copy() if trozos else y
    for z in trozos[1:]:
        if len(out) > n and len(z) > n:
            cruce = out[-n:] * np.linspace(1, 0, n) + z[:n] * np.linspace(0, 1, n)
            out = np.concatenate([out[:-n], cruce, z[n:]])
        else:
            out = np.concatenate([out, z])
    inicio = int(round(dest[0] * sr))
    out = np.concatenate([np.zeros(inicio, dtype=np.float32), out]).astype(np.float32)

    def mapa(t):
        return float(np.interp(t, src, dst))
    return out, mapa


def leer_mono(ruta):
    y, sr = sf.read(ruta, dtype='float32')
    y = y if y.ndim == 1 else y.mean(axis=1)
    return librosa.resample(y, orig_sr=sr, target_sr=SR) if sr != SR else y


def escribir(ruta, x):
    x = np.asarray(x, dtype=float)
    if x.ndim == 1: x = np.stack([x, x], axis=1)
    pcm = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    w = wave.open(ruta, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('id')
    ap.add_argument('--ref', default=os.path.expanduser('~/.torvick/voz/ref.wav'))
    ap.add_argument('--bpm', type=float, default=117.5)
    ap.add_argument('--pista', help='la voz de Victor cantada encima de la base (en tiempo con el video)')
    ap.add_argument('--ex', type=float, default=0.75); ap.add_argument('--cfg', type=float, default=0.3)
    ap.add_argument('--nivel-base', type=float, default=-21.0, help='dB RMS de la base')
    ap.add_argument('--tiempos', help='la duracion de cada escena (s, separadas por coma) cuando la voz ya armada no '
                    'cae en compases enteros: la base sigue igual de compas en compas')
    ap.add_argument('--oidas', help='con --pista: las palabras de cada escena con su tiempo desde el comienzo de la escena '
                    '({"0": [[ini, fin, "palabra"], ...]}, como el .palabras.json de dialogo.py); sin esto se vuelve a oir la pista')
    ap.add_argument('--grabar', action='store_true')
    a = ap.parse_args()

    g = voz.guion(a.id)
    compas = 4 * 60.0 / a.bpm
    s16 = compas / 16
    ncomp = [max(1, int(round((e.get('dur') or compas) / compas))) for e in g]
    durs = [round(n * compas, 4) for n in ncomp]
    if a.tiempos:
        durs = [float(x) for x in a.tiempos.split(',')]
        if len(durs) != len(g): sys.exit('--tiempos tiene %d duraciones y el video %d escenas' % (len(durs), len(g)))
    inicios = list(np.cumsum([0] + durs[:-1]))
    total = sum(durs)
    partes = ''
    if a.tiempos:
        # una letra por compas: la de la escena donde empieza ese compas (el corte, solo su primer compas)
        prev = -1
        for c in range(int(np.ceil(total / compas - 1e-6))):
            i = max(j for j in range(len(g)) if inicios[j] <= c * compas + 1e-6)
            L = 'o' if i == len(g) - 1 else letra_de(g[i].get('nombre'))
            if L == 'p' and i == prev: L = 'f'
            partes += L; prev = i
    else:
        for i, (e, n) in enumerate(zip(g, ncomp)):
            if i == len(g) - 1: partes += 'o' * n
            else:
                L = letra_de(e.get('nombre'))
                partes += (L + 'f' * (n - 1)) if L == 'p' else L * n
    print('compas %.3f s · %d escenas · %d compases · %.1f s · %s' % (compas, len(g), sum(ncomp), total, partes))

    voz_pista = np.zeros(int(total * SR) + SR, dtype=np.float32)
    palabras = []
    if a.pista:
        y = leer_mono(a.pista)
        voz_pista[:min(len(y), len(voz_pista))] = y[:len(voz_pista)]
        oidas_de = json.load(open(a.oidas)) if a.oidas else None
        for i, e in enumerate(g):
            texto = e.get('vo') or ''
            if not texto.strip(): continue
            t0, t1 = inicios[i], inicios[i] + durs[i]
            if oidas_de is not None:
                oidas = [(float(w[0]), float(w[1]), w[2]) for w in oidas_de.get(str(i), [])]
            else:
                trozo = voz_pista[int(t0 * SR):int(t1 * SR)]
                oidas, _ = voz.transcribir(librosa.resample(trozo, orig_sr=SR, target_sr=voz.SR), voz.SR)
            if not oidas: continue
            for w in voz.alinear(texto, oidas, t0):
                palabras.append(w + [i, e.get('habla') or 'tor'])
    else:
        carpeta = os.path.join(RAIZ, 'videos', a.id + '-voz'); os.makedirs(carpeta, exist_ok=True)
        print('clonando %d lineas con la referencia %s' % (len(g), a.ref))
        lineas = voz.clonar_lineas(g, {'tor': (a.ref, a.ex, a.cfg)}, carpeta)
        for i, (e, y) in enumerate(zip(g, lineas)):
            texto = e.get('vo') or ''
            if not texto.strip() or len(y) < voz.SR * 0.2: continue
            y = voz.acortar_pausas(y, voz.SR, 0.12)
            oidas, _ = voz.transcribir(y, voz.SR)
            if oidas:
                fin = oidas[-1][1] + 0.16
                if len(y) / voz.SR > fin + 0.08:
                    y = y[:int(fin * voz.SR)].copy(); m = int(0.03 * voz.SR); y[-m:] *= np.linspace(1, 0, m)
            y48 = librosa.resample(y, orig_sr=voz.SR, target_sr=SR).astype(np.float32)
            oidas = [(w[0], w[1], w[2]) for w in (oidas or [])]
            if canta(e):
                slots = 16 * ncomp[i] - 2
                z, mapa = a_tiempo(y48, SR, oidas, s16, slots)
                desde = inicios[i]
                print('  %-10s %d palabras a la semicorchea (%.2f -> %.2f s de %.2f)' % (e.get('nombre'), len(oidas), len(y48) / SR, len(z) / SR, durs[i]))
            else:
                z, mapa = y48, (lambda t: t)
                cabe = durs[i] - 0.25
                if len(z) / SR > cabe:
                    r = len(z) / SR / cabe
                    z = estirar_trozo(z, SR, r); f0 = r
                    mapa = (lambda t, f0=f0: t / f0)
                desde = inicios[i] + 0.08
            a0 = int(desde * SR)
            n = min(len(z), len(voz_pista) - a0)
            voz_pista[a0:a0 + n] += z[:n]
            oid2 = [(mapa(w[0]), mapa(w[1]), w[2]) for w in oidas]
            for w in voz.alinear(texto, oid2, desde):
                palabras.append(w + [i, e.get('habla') or 'tor'])
    voz_pista = voz_pista[:int(total * SR)]

    base = audio.dembow(total, a.bpm, 7, partes)
    rms = np.sqrt(np.mean(base ** 2)) + 1e-9
    base *= 10 ** (a.nivel_base / 20) / rms
    voz_st = audio.normalizar_voz(np.stack([voz_pista, voz_pista], axis=1).astype(float))
    k = np.asarray(audio.envolvente_voz(voz_st)).reshape(-1)
    n = min(len(base), len(voz_st), len(k))
    base, voz_st, k = base[:n], voz_st[:n], k[:n]
    mezcla = base * (1 - 0.38 * k)[:, None] + voz_st
    mezcla = audio.limitar(mezcla)
    pico = np.abs(mezcla).max()
    if pico > 0.89: mezcla *= 0.89 / pico

    os.makedirs(os.path.join(RAIZ, 'videos'), exist_ok=True)
    f_mezcla = os.path.join(RAIZ, 'videos', a.id + '-voz.wav')
    escribir(f_mezcla, mezcla)
    escribir(os.path.join(RAIZ, 'videos', a.id + '-base.wav'), base / max(1e-9, np.abs(base).max()) * 0.89)
    escribir(os.path.join(RAIZ, 'videos', a.id + '-solo-voz.wav'), voz_st)
    datos = {'durs': durs, 'fps': 60, 'palabras': palabras, 'env': voz.envolvente(voz_pista, SR), 'bpm': a.bpm}
    js = os.path.join(RAIZ, 'voces', a.id + '.js')
    with open(js, 'w') as f:
        f.write('/* generado por herramientas/cancion.py: la voz de %s (duraciones en compases, palabras y volumen; sin audio). No editar a mano. */\n' % a.id)
        f.write('(window.VOCES = window.VOCES || {})[%s] = %s;\n' % (json.dumps(a.id), json.dumps(datos, ensure_ascii=False)))
    print('listo: %s · %s · %.1f s · %d palabras' % (js, f_mezcla, total, len(palabras)))
    print('tiempos:', ','.join('%.4f' % d for d in durs))
    if a.grabar:
        subprocess.run(['node', os.path.join(RAIZ, 'herramientas', 'grabar.js'), a.id, 'videos', '--tiempos',
                        ','.join('%.4f' % d for d in durs), '--pista', f_mezcla], check=True, cwd=RAIZ)


if __name__ == '__main__':
    main()
