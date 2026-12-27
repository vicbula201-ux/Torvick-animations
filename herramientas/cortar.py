#!/usr/bin/env python3
"""
cortar.py — arma el corte de un video largo a partir de la grabacion CRUDA,
sin tocarla, con una lista de cortes (largos/<id>/cortes.json).

    python3 herramientas/cortar.py largos/<id>/cortes.json [opciones]

Siempre:
  - calcula los tramos finales: los de "tramos" (en ese orden: puede ir un
    gancho del minuto 14 antes del inicio) menos lo de "quitar" (arranques en
    falso, palabras repetidas, muletillas), y acorta solos los silencios largos
    (los reflexivos se acortan menos). Cada borde cae en el punto mas callado
    cercano y en un cuadro exacto (30 fps), para que el audio y el video corten
    juntos;
  - escribe largos/<id>/corte.json y corte.js (los tramos y los segundos de
    cada salto: el plan los usa para alternar el encuadre en los cortes);
  - rehace la transcripcion en la linea de tiempo del corte:
    largos/<id>/transcripcion.json/.js/.txt (con las correcciones del json);
  - arma la voz: corta el audio con fundidos cruzados de 20 ms en cada salto,
    centra la voz y le da UNA ganancia pareja (hacia -14 LUFS sin pasar de -1 dBFS
    de pico) -> largos/<id>/media/voz-corte.wav. Con "pulir": true en el json
    ademas ecualiza, limpia y comprime (audio de celular con ruido)

Opciones:
  --video liviano     largos/<id>/media/fuente.mp4 (1280x720) para planificar y
                      mirar en largo.html
  --video master      largos/<id>/media/master-corte.mov (1920x1080, casi sin
                      perdida, con la voz en PCM) para exportar
  --de <video>        de donde salen los cuadros (por defecto la copia de
                      trabajo media/trabajo/master-1080-sdr.mp4 si existe; si no,
                      el original del json, pasado de HDR a SDR al vuelo)
  --rango a-b         solo ese tramo del corte (segundos del corte): deja
                      media/tramo-<a>-<b>.mov para revisar una parte sin
                      esperar el master entero (grabar-largo.js --fuente ese
                      archivo --fuente-desde a)
  --sin-voz           no rehace la voz (si ya esta)
  (con "voz" en el json, la voz sale del microfono externo sincronizado por
   herramientas/sincronizar-mic.py; los cortes siguen saliendo de la camara)
  --revisar           muestra cada corte con las palabras de los costados

La copia de trabajo sale del original (4K HDR HLG del iPhone) con:
  ffmpeg -i original -map 0:v:0 -an -vf fps=30,<HDR_A_SDR> -c:v libx264 -crf 15
         -g 30 trabajo/master-1080-sdr.mp4
"""
import argparse
import bisect
import hashlib
import json
import math
import os
import subprocess
import sys
import tempfile

import numpy as np

FPS = 30
SR = 48000
HOP = 480  # 10 ms
XF = 960   # fundido cruzado de 20 ms

# HLG (bt2020) -> SDR bt709, tono "hable" (el mas natural en las pruebas de piel)
HDR_A_SDR = ('zscale=w={w}:h={h}:filter=lanczos:tin=arib-std-b67:pin=bt2020:min=bt2020nc:t=linear:npl=170,'
             'format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,'
             'format=yuv420p,eq=saturation=1.05')

raiz = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))


def ruta(p):
    return p if os.path.isabs(p) else os.path.join(raiz, p)


def fmt(s):
    return '%02d:%05.2f' % (int(s // 60), s - 60 * int(s // 60))


def leer_wav(p):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '2', '-ar', str(SR), '-f', 's16le', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.int16).reshape(-1, 2).astype(np.float32) / 32768.0


def envolvente(x):
    m = x.mean(axis=1)
    n = len(m) // HOP
    r = np.sqrt(np.mean(m[:n * HOP].reshape(n, HOP) ** 2, axis=1) + 1e-12)
    db = 20 * np.log10(r)
    # un cuadro es silencio solo si los vecinos (50 ms) tambien lo son
    k = 2
    pad = np.pad(db, k, mode='edge')
    return np.max(np.stack([pad[i:i + n] for i in range(2 * k + 1)]), axis=0)


def mas_callado(env, x0, x1):
    """el punto mas callado entre x0 y x1"""
    if x1 < x0:
        x0 = x1 = (x0 + x1) / 2
    i0, i1 = max(0, int(round(x0 * 100))), min(len(env) - 1, int(round(x1 * 100)))
    if i1 <= i0:
        return (x0 + x1) / 2
    j = i0 + int(np.argmin(env[i0:i1 + 1]))
    return (j + 0.5) / 100.0


def ajustar_quitar(q, pal, env):
    """los bordes de un corte caen en el hueco entre palabras (en su punto mas
    callado), nunca adentro de una palabra que queda: se quitan las palabras
    cuyo centro cae en [q0, q1]"""
    q0, q1 = q[0], q[1]
    mid = lambda w: (w['ini'] + w['fin']) / 2
    fuera = [w for w in pal if q0 <= mid(w) <= q1]
    prev = [w for w in pal if mid(w) < q0]
    sig = [w for w in pal if mid(w) > q1]
    if not fuera:
        return None
    p_fin = prev[-1]['fin'] if prev else q0 - 0.1
    s_ini = sig[0]['ini'] if sig else q1 + 0.1
    a = mas_callado(env, p_fin - 0.02, fuera[0]['ini'] + 0.03)
    b = mas_callado(env, fuera[-1]['fin'] - 0.03, s_ini + 0.02)
    return (a, b) if b > a else None


def restar(rangos, quitar):
    out = []
    for a, b in rangos:
        trozos = [(a, b)]
        for qa, qb in quitar:
            nuevo = []
            for x, y in trozos:
                if qb <= x or qa >= y:
                    nuevo.append((x, y))
                    continue
                if qa > x:
                    nuevo.append((x, qa))
                if qb < y:
                    nuevo.append((qb, y))
            trozos = nuevo
        out.extend(trozos)
    return out


def acortar_silencios(rangos, env, cfg, toma=None, aire=None):
    """saca el medio de los silencios largos sobre la linea de tiempo ya cortada.
      max / queda / antes         una pausa dentro de una toma: si pasa de max, queda en "queda" (con "antes"
                                  justo delante de la palabra que sigue)
      uniones {max, queda, antes} el silencio en la union de dos tomas: es donde mas se nota el tiempo muerto
                                  (la persona ya termino la linea y se queda mirando), va mas corto
      aire {toma: s}              una toma que pide su propio aire delante (un capitulo): "aire" en su tramo"""
    umbral = cfg.get('umbral_db', -44)
    refl = [tuple(r) for r in cfg.get('tramos_reflexivos', [])]
    toma = toma or list(range(len(rangos)))
    aire = aire or {}
    # linea de tiempo virtual: cuadros de 10 ms de cada tramo, en orden
    idx = []  # (tramo, segundo crudo)
    for k, (a, b) in enumerate(rangos):
        for i in range(int(math.ceil(a * 100)), int(b * 100)):
            idx.append((k, i / 100.0))
    sil = np.array([env[min(len(env) - 1, int(s * 100))] < umbral for _, s in idx])
    sacar = []  # (inicio, fin) en indices virtuales
    i = 0
    n = len(sil)
    while i < n:
        if not sil[i]:
            i += 1
            continue
        j = i
        while j < n and sil[j]:
            j += 1
        largo = (j - i) / 100.0
        s0 = idx[i][1]
        t0, t1 = toma[idx[i][0]], toma[idx[j - 1][0]] if j < n else None
        regla = cfg
        if t1 is not None and t0 != t1:
            regla = cfg.get('uniones', cfg)
            if t1 in aire:
                regla = {'max': aire[t1], 'queda': aire[t1], 'antes': min(0.12, aire[t1] / 2)}
        elif any(x <= s0 < y for x, y in refl):
            regla = cfg['reflexivo']
        antes = regla.get('antes', cfg.get('antes', 0.17))
        # el silencio del principio y del final del video no se toca
        if largo > regla['max'] and i > 0 and j < n:
            v0 = i + int(round((regla['queda'] - antes) * 100))
            v1 = j - int(round(antes * 100))
            if v1 - v0 >= 6:
                sacar.append((v0, v1))
        i = j
    # de vuelta a tramos crudos
    quitar_virtual = np.zeros(n, bool)
    for v0, v1 in sacar:
        quitar_virtual[v0:v1] = True
    out = []
    i = 0
    while i < n:
        if quitar_virtual[i]:
            i += 1
            continue
        k = idx[i][0]
        j = i
        while j < n and not quitar_virtual[j] and idx[j][0] == k:
            j += 1
        a = idx[i][1]
        b = idx[j - 1][1] + 0.01
        # los bordes de cada tramo quedan exactos (no redondeados a 10 ms)
        if i == 0 or idx[i - 1][0] != k:
            a = rangos[k][0]
        if j == n or idx[j][0] != k:
            b = rangos[k][1]
        out.append((a, b))
        i = j
    return out, sum(v1 - v0 for v0, v1 in sacar) / 100.0, len(sacar)


def cuadrar(rangos):
    out = []
    for a, b in rangos:
        fa, fb = int(round(a * FPS)), int(round(b * FPS))
        if fb - fa >= 2:
            if out and out[-1][1] == fa:
                out[-1] = (out[-1][0], fb)
            else:
                out.append((fa, fb))
    return out


def armar_voz(x, cuadros):
    """concatena con fundidos cruzados de potencia constante; dura exactamente lo mismo que el video"""
    total = sum(fb - fa for fa, fb in cuadros) * (SR // FPS)
    y = np.zeros((total + 2 * XF, 2), np.float32)
    h = XF // 2
    ramp = np.linspace(0, 1, XF, dtype=np.float32)
    fin_in, fin_out = np.sin(ramp * np.pi / 2), np.cos(ramp * np.pi / 2)
    pos = 0
    for k, (fa, fb) in enumerate(cuadros):
        sa, sb = fa * (SR // FPS), fb * (SR // FPS)
        a0, b0 = max(0, sa - h), min(len(x), sb + h)
        seg = x[a0:b0].copy()
        pre = sa - a0
        if k > 0:
            seg[:XF] *= fin_in[:len(seg[:XF]), None]
        if k < len(cuadros) - 1:
            seg[-XF:] *= fin_out[-len(seg[-XF:]):, None]
        d0 = pos - pre + XF
        y[d0:d0 + len(seg)] += seg
        pos += sb - sa
    return y[XF:XF + total]


def ganancia_voz(y, salida):
    """la voz tal cual: solo los cortes y una ganancia pareja (regla del autor: su voz no se procesa). Sube lo que
    deje el pico, hasta -14 LUFS y sin pasar de -1 dBFS"""
    pico = float(np.abs(y).max()) or 1.0
    pcm = (np.clip(y, -1, 1) * 32767).astype(np.int16)
    log = subprocess.run(['ffmpeg', '-v', 'info', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-',
                          '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], input=pcm.tobytes(), capture_output=True).stderr.decode()
    lufs = float(log[log.rfind('I:') + 2:].split('LUFS')[0])
    db = min(-14 - lufs, -1 - 20 * math.log10(pico))
    pcm = (np.clip(y * 10 ** (db / 20), -1, 1) * 32767).astype(np.int16)
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_s16le', salida],
                   input=pcm.tobytes(), check=True)
    return {'input_i': '%.1f' % lufs, 'input_tp': '%.1f' % (20 * math.log10(pico)), 'gana': db}


def pulir_voz(y, salida):
    """ecualiza, baja el ruido y comprime. Solo si cortes.json lo pide ("pulir": true): un audio de celular con ruido"""
    # voz al centro (la mitad del ancho estereo), sin cambiar el nivel
    m, s = (y[:, 0] + y[:, 1]) / 2, (y[:, 0] - y[:, 1]) / 2
    y = np.stack([m + 0.5 * s, m - 0.5 * s], axis=1)
    tmp = salida + '.crudo.wav'
    pcm = (np.clip(y, -1, 1) * 32767).astype(np.int16)
    proc = subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-',
                           '-c:a', 'pcm_s16le', tmp], input=pcm.tobytes(), check=True)
    cadena = ('highpass=f=75,afftdn=nr=8:nf=-52:tn=1,'
              'equalizer=f=250:t=q:w=1.2:g=-1.5,equalizer=f=4200:t=q:w=1.0:g=1.5,'
              'acompressor=threshold=-24dB:ratio=2.2:attack=10:release=180:makeup=2,'
              'alimiter=limit=0.89:level=false')
    medir = subprocess.run(['ffmpeg', '-v', 'info', '-i', tmp, '-af', cadena + ',loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json',
                            '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(medir[medir.rfind('{'):medir.rfind('}') + 1])
    final = cadena + (',loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=%s:measured_TP=%s:measured_LRA=%s:'
                      'measured_thresh=%s:offset=%s:linear=true' % (j['input_i'], j['input_tp'], j['input_lra'],
                                                                     j['input_thresh'], j['target_offset']))
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tmp, '-af', final, '-ar', str(SR), '-c:a', 'pcm_s16le', salida], check=True)
    os.remove(tmp)
    return j


def bloques(cuadros):
    """tramos seguidos en orden creciente: cada bloque sale de una sola pasada de ffmpeg. Un hueco largo (tomas
    descartadas) abre otro bloque: saltar con -ss es mucho mas rapido que decodificar lo que no se usa"""
    out = [[cuadros[0]]]
    for c in cuadros[1:]:
        if 0 <= c[0] - out[-1][-1][1] <= 6 * FPS:
            out[-1].append(c)
        else:
            out.append([c])
    return out


def es_hdr(p):
    t = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=color_transfer',
                        '-of', 'csv=p=0', p], capture_output=True, text=True).stdout.strip()
    return t in ('arib-std-b67', 'smpte2084')


def recortar_rango(cuadros, A, B):
    """los tramos crudos que caen en los cuadros [A, B) del corte"""
    out, t = [], 0
    for fa, fb in cuadros:
        n = fb - fa
        a, b = max(A, t), min(B, t + n)
        if b > a:
            out.append((fa + a - t, fa + b - t))
        t += n
    return out


def armar_video(cuadros, de, salida, modo, voz):
    w, h = (1280, 720) if modo == 'liviano' else (1920, 1080)
    hdr = es_hdr(de)
    # los bloques terminados quedan en media/partes-<modo>/ hasta el final: si la maquina se reinicia, la misma
    # orden sigue desde el ultimo (el nombre lleva la huella del bloque: si cambia el corte, se rehace solo ese)
    tmpd = os.path.join(os.path.dirname(salida), 'partes-' + modo)
    os.makedirs(tmpd, exist_ok=True)
    partes = []
    for k, bl in enumerate(bloques(cuadros)):
        ini = max(0.0, bl[0][0] / FPS - 2.0)
        sel = '+'.join('between(t,%.5f,%.5f)' % (fa / FPS - 0.5 / FPS, fb / FPS - 0.5 / FPS) for fa, fb in bl)
        # primero se eligen los cuadros y despues se pasan a SDR / se achican: la conversion de color es lo
        # caro y asi solo se hace sobre lo que queda (en una grabacion de una hora con muchas tomas descartadas
        # es varias veces mas rapido)
        vf = "fps=%d,select='%s',setpts=N/%d/TB" % (FPS, sel, FPS)
        if hdr:
            vf += ',' + HDR_A_SDR.format(w=w, h=h)
        elif modo != 'master':
            vf += ',scale=%d:%d:flags=lanczos' % (w, h)
        huella = hashlib.sha1((vf + de + modo).encode()).hexdigest()[:12]
        script = os.path.join(tmpd, 'f%03d.txt' % k)
        with open(script, 'w') as fh:
            fh.write(vf)
        parte = os.path.join(tmpd, 'p-%s.mp4' % huella)
        if os.path.exists(parte):
            partes.append(parte)
            continue
        cod = (['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23'] if modo == 'liviano' else
               ['-c:v', 'libx264', '-preset', 'medium', '-crf', '14'])
        n = sum(fb - fa for fa, fb in bl)
        print('  bloque', k + 1, ':', len(bl), 'tramos,', round(n / FPS, 1), 's', file=sys.stderr)
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-nostats', '-ss', '%.4f' % ini, '-copyts', '-i', de,
                        '-map', '0:v:0', '-an', '-filter_script:v', script, '-frames:v', str(n),
                        '-r', str(FPS), '-fps_mode', 'cfr'] + cod +
                       ['-pix_fmt', 'yuv420p', '-g', str(FPS), '-color_primaries', 'bt709', '-color_trc', 'bt709',
                        '-colorspace', 'bt709', '-video_track_timescale', '15360', parte + '.tmp.mp4'], check=True)
        os.replace(parte + '.tmp.mp4', parte)
        partes.append(parte)
    lista = os.path.join(tmpd, 'lista.txt')
    with open(lista, 'w') as fh:
        fh.write('\n'.join("file '%s'" % p for p in partes))
    acod = ['-c:a', 'aac', '-b:a', '160k'] if modo == 'liviano' else ['-c:a', 'pcm_s16le']
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lista, '-i', voz,
                    '-map', '0:v', '-map', '1:a', '-c:v', 'copy'] + acod +
                   ['-shortest', '-movflags', '+faststart', salida], check=True)
    for f in os.listdir(tmpd):
        os.remove(os.path.join(tmpd, f))
    os.rmdir(tmpd)


def frases(pal):
    fr, act = [], []
    for i, w in enumerate(pal):
        act.append(w)
        corta = w['p'].endswith(('.', '?', '!', '…'))
        pausa = i + 1 < len(pal) and pal[i + 1]['ini'] - w['fin'] > 0.7
        if corta or pausa or len(act) >= 40 or i == len(pal) - 1:
            fr.append({'ini': act[0]['ini'], 'fin': act[-1]['fin'], 'texto': ' '.join(x['p'] for x in act)})
            act = []
    return fr


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('cortes')
    ap.add_argument('--video', choices=['liviano', 'master'])
    ap.add_argument('--de')
    ap.add_argument('--sin-voz', action='store_true')
    ap.add_argument('--rango')
    ap.add_argument('--revisar', action='store_true')
    a = ap.parse_args()

    cfg = json.load(open(ruta(a.cortes)))
    vid = cfg['id']
    carpeta = os.path.join(raiz, 'largos', vid)
    media = os.path.join(carpeta, 'media')

    print('leyendo la voz…', file=sys.stderr)
    x = leer_wav(ruta(cfg['audio']))
    env = envolvente(x)

    # 1) tramos menos lo que se quita (cada borde en el hueco entre palabras)
    pk = json.load(open(ruta(cfg['palabras'])))['palabras']
    quitar = []
    for q in cfg['quitar']:
        r = ajustar_quitar(q, pk, env)
        if r is None:
            print('ojo: el corte', q, 'no tiene palabras adentro (no se aplica)', file=sys.stderr)
        else:
            quitar.append(r)
    # "pegar": pausas de adentro de una frase que se cierran a mano, en tiempos de la fuente
    # (dejan la frase dicha de un solo impulso; solo si ahi hay silencio de verdad)
    for qa, qb in cfg.get('pegar', []):
        nivel = float(np.max(env[int(qa * 100):int(qb * 100) + 1]))
        if nivel > cfg['silencios'].get('umbral_db', -40) + 6:
            print('ojo: "pegar" %.2f-%.2f no es silencio (%.0f dB): no se aplica' % (qa, qb, nivel), file=sys.stderr)
        else:
            quitar.append((qa, qb))
    base, toma, aire = [], [], {}
    for k, tr in enumerate(cfg['tramos']):
        r = restar([(tr['de'], tr['a'])], quitar)
        base.extend(r)
        toma.extend([k] * len(r))
        if 'aire' in tr:
            aire[k] = tr['aire']
    crudo_s = sum(b - a for a, b in base)

    if a.revisar:
        mid = lambda w: (w['ini'] + w['fin']) / 2
        for qa, qb in quitar:
            antes = [w['p'] for w in pk if mid(w) < qa][-4:]
            dentro = [w['p'] for w in pk if qa <= mid(w) <= qb]
            despues = [w['p'] for w in pk if mid(w) > qb][:4]
            print('%7.2f-%7.2f  %s [%s] %s' % (qa, qb, ' '.join(antes), ' '.join(dentro), ' '.join(despues)))

    # 2) silencios largos
    rangos, sacado, nsil = acortar_silencios(base, env, cfg['silencios'], toma, aire)
    cuadros = cuadrar(rangos)
    dur = sum(fb - fa for fa, fb in cuadros) / FPS
    print('corte: %.1f s (de %.1f s de tramos; %d silencios acortados, -%.1f s) · %d tramos' %
          (dur, crudo_s, nsil, sacado, len(cuadros)), file=sys.stderr)

    # 3) corte.json / corte.js
    tramos, t, saltos = [], 0.0, []
    for k, (fa, fb) in enumerate(cuadros):
        tramos.append({'de': round(fa / FPS, 4), 'a': round(fb / FPS, 4), 't': round(t, 4)})
        if k > 0:
            saltos.append(round(t, 4))
        t += (fb - fa) / FPS
    corte = {'id': vid, 'fps': FPS, 'dur': round(dur, 4), 'tramos': tramos, 'saltos': saltos}
    with open(os.path.join(carpeta, 'corte.json'), 'w') as fh:
        json.dump(corte, fh, indent=0)
    with open(os.path.join(carpeta, 'corte.js'), 'w') as fh:
        fh.write('/* GENERADO por herramientas/cortar.py — no editar a mano. */\n')
        fh.write('window.CORTES = window.CORTES || {};\n')
        fh.write('window.CORTES[%s] = %s;\n' % (json.dumps(vid), json.dumps(corte)))

    # 4) transcripcion en la linea de tiempo del corte
    tr = json.load(open(ruta(cfg['transcripcion'])))
    corr = cfg.get('correcciones', [])
    # cada palabra va al tramo con el que mas se solapa. El reconocedor estira la ultima palabra de una toma
    # sobre el silencio que sigue ("dias." de 292,29 a 293,25 cuando la voz termina en 292,46) y adelanta la
    # primera ~0,3 s: con "el centro adentro del tramo" esas palabras se perdian del texto aunque suenan. Las
    # palabras de lo que se quita (su centro en un rango de quitar) no entran nunca.
    mid = lambda w: (w['ini'] + w['fin']) / 2
    mudo = lambda a, b: b - 0.04 <= a or env[int(a * 100):max(int(a * 100) + 1, int((b - 0.04) * 100))].max() < -46
    dueno = {}
    for i, w in enumerate(tr['palabras']):
        if any(qa <= mid(w) <= qb for qa, qb in quitar):
            continue
        mejor, k_mejor = 0.0, None
        for k, tm in enumerate(tramos):
            s = min(w['fin'], tm['a']) - max(w['ini'], tm['de'])
            if s > mejor:
                mejor, k_mejor = s, k
        if k_mejor is None:
            # la primera palabra corta de una frase ("Y", "No", "En") puede quedar entera antes del tramo en los
            # tiempos del reconocedor, aunque suena adentro: si termina a menos de 0,25 s del comienzo y ese hueco
            # es silencio en el audio, es la primera palabra del tramo
            for k, tm in enumerate(tramos):
                if 0 <= tm['de'] - w['fin'] <= 0.25 and tm['de'] - w['ini'] <= 0.6 and mudo(w['ini'] + 0.05, tm['de']):
                    k_mejor = k
                    break
        if k_mejor is not None:
            dueno.setdefault(k_mejor, []).append(w)
    pal = []
    for k, tm in enumerate(tramos):
        a0, b0, t0 = tm['de'], tm['a'], tm['t']
        for w in dueno.get(k, []):
            p = w['p']
            for c in corr:
                if c['de'] <= w['ini'] <= c['a'] and c['busca'] in p and c['pon'] not in p:
                    p = p.replace(c['busca'], c['pon'])
            pal.append({'p': p, 'ini': round(t0 + max(w['ini'], a0) - a0, 3),
                        'fin': round(t0 + min(w['fin'], b0) - a0, 3)})
    fr = frases(pal)
    out = os.path.join(carpeta, 'transcripcion.json')
    with open(out, 'w') as fh:
        json.dump({'dur': round(dur, 3), 'palabras': pal, 'frases': fr}, fh, ensure_ascii=False, indent=0)
    with open(os.path.join(carpeta, 'transcripcion.txt'), 'w') as fh:
        for f in fr:
            fh.write('[%s - %s] %s\n' % (fmt(f['ini']), fmt(f['fin']), f['texto']))
    with open(os.path.join(carpeta, 'transcripcion.js'), 'w') as fh:
        fh.write('/* GENERADO por herramientas/cortar.py — no editar a mano. */\n')
        fh.write('window.TRANSCRIPCIONES = window.TRANSCRIPCIONES || {};\n')
        fh.write('window.TRANSCRIPCIONES[%s] = %s;\n' % (json.dumps(vid), json.dumps(
            {'dur': round(dur, 3), 'palabras': pal, 'frases': fr}, ensure_ascii=False)))
    print('transcripcion:', len(pal), 'palabras,', len(fr), 'frases', file=sys.stderr)

    # 5) voz
    voz = os.path.join(media, 'voz-corte.wav')
    if not a.sin_voz or not os.path.exists(voz):
        xv = x
        # si "audio" ya es el microfono puesto en el tiempo de la camara (voz-mic.wav), la voz sale directo de ahi
        if cfg.get('voz') and os.path.basename(cfg['audio']) != 'voz-mic.wav':
            # microfono externo sincronizado (herramientas/sincronizar-mic.py): la voz sale de ahi,
            # los cortes y silencios siguen saliendo del audio de la camara
            v = cfg['voz']
            raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', ruta(v['archivo']),
                                  '-ac', '2', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout
            xm = np.frombuffer(raw, np.int16).reshape(-1, 2).astype(np.float32) / 32768.0
            # muestra t de la camara = muestra desfase + t * (1 + deriva) del mic (interpolada: la deriva
            # son milesimas de muestra; asetrate de ffmpeg redondea la frecuencia y no la corregia)
            xv = np.zeros_like(x)
            d0, k = v['desfase'] * SR, 1.0 + v.get('deriva', 0.0)
            curva = v.get('curva')
            if curva:
                # el desfase medido ventana por ventana (sincronizar-mic.py --curva), interpolado
                ct = np.array([c[0] for c in curva], np.float64) * SR
                cd = np.array([c[1] for c in curva], np.float64) * SR
            idx = np.arange(len(xm), dtype=np.float64)
            for c0 in range(0, len(x), SR * 60):
                t = np.arange(c0, min(len(x), c0 + SR * 60), dtype=np.float64)
                m = t + np.interp(t, ct, cd) if curva else d0 + t * k
                for ch in range(2):
                    xv[c0:c0 + len(t), ch] = np.interp(m, idx, xm[:, ch], left=0.0, right=0.0)
            print('voz del microfono: %s (%s)' % (v['archivo'], ('curva de %d puntos' % len(curva)) if curva else
                  ('desfase %+.4f s, deriva %.2e' % (v['desfase'], v.get('deriva', 0.0)))), file=sys.stderr)
        y = armar_voz(xv, cuadros)
        j = pulir_voz(y, voz) if cfg.get('pulir') else ganancia_voz(y, voz)
        xv = y = None        # varios GB: se sueltan antes del video
        print('voz: %s (estaba en %s LUFS, pico %s dB%s)' % (voz, j['input_i'], j['input_tp'], '' if cfg.get('pulir') else
              '; solo ganancia, %+.1f dB' % j['gana']), file=sys.stderr)
    del x

    # 6) video
    if a.video:
        de = a.de and ruta(a.de)
        if not de:
            trabajo = os.path.join(media, 'trabajo', 'master-1080-sdr.mp4')
            de = trabajo if os.path.exists(trabajo) else ruta(cfg['fuente'])
        salida = os.path.join(media, 'fuente.mp4' if a.video == 'liviano' else 'master-corte.mov')
        lista, voz_v = cuadros, voz
        if a.rango:
            r0, r1 = [float(v) for v in a.rango.split('-')]
            A, B = int(round(r0 * FPS)), int(round(r1 * FPS))
            lista = recortar_rango(cuadros, A, B)
            salida = os.path.join(media, 'tramo-%d-%d.mov' % (round(r0), round(r1)))
            voz_v = os.path.join(media, 'voz-tramo.wav')
            subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', '%.4f' % (A / FPS), '-t', '%.4f' % ((B - A) / FPS), '-i', voz,
                            '-c:a', 'pcm_s16le', voz_v], check=True)
        print('video', a.video, 'desde', de, file=sys.stderr)
        armar_video(lista, de, salida, a.video, voz_v)
        print('listo:', salida, file=sys.stderr)


if __name__ == '__main__':
    main()
