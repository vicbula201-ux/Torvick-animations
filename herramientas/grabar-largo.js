/* ============================================================
   grabar-largo.js — exporta un video largo de largo.html a MP4

       node herramientas/grabar-largo.js <id> [opciones]

     --salida <carpeta>   por defecto ./videos
     --fuente <video>     el master en 4K (o el que sea) en vez del video del plan;
                          tiene que ser el MISMO corte: el plan se hizo con el liviano
     --fuente-desde <s>   la fuente empieza en ese segundo del corte (un tramo
                          armado con cortar.py --rango, para revisar sin el master)
     --fps 60             60 cuadros por segundo: las animaciones, los zooms y las transiciones
                          se dibujan al doble (la camara sigue a 30: cada cuadro va dos veces)
     --4k                 exporta 3840x2160 (los graficos se dibujan al doble)
     --desde <s> --hasta <s>   solo un tramo (para revisar)
     --cuadros 12.5,40,61 solo esas fotos (PNG), sin video
     --rehacer 340-362,910-925   vuelve a grabar solo esos segundos y une con lo ya grabado
     --sin-recorte        no calcula las mascaras (usa las que ya esten; para revisar rapido)
     --trabajos <n>       paginas en paralelo (por defecto: nucleos - 1, hasta 6)
     --crf <n>            calidad x264 (por defecto 18; menos = mejor)
     --preset <p>         preset de x264 (por defecto fast)
     --musica             agrega la musica sintetizada debajo de la voz
     --musica-wav <wav>   o una musica propia
     --nivel-efectos <dB> volumen de los efectos (por defecto -6)

   Por cada cuadro: lee el cuadro del video (ffmpeg), se lo pasa a la pagina en
   modo render (#<id>/render), mueve T y saca la foto del lienzo (1920x1080, o
   3840x2160 con --4k). Los cuadros en que no hay nada encima de la camara pasan
   directo, sin navegador (mas rapido y sin perder calidad). Si el plan pone
   textos detras de la persona (p.detras), antes calcula las mascaras con
   herramientas/recortar.py.
   Graba por tramos de 20 s en <salida>/<id>.trozos/: si la maquina se reinicia, la
   misma orden sigue donde quedo; si cambio el plan (o el motor) avisa y empieza de
   nuevo, salvo con --rehacer, que conserva lo que no se toca. Los trozos quedan ahi
   para las correcciones (se pueden borrar cuando el video esta aprobado).
   Al final une los tramos, mezcla la voz del video con los efectos que marcan
   los beats (herramientas/audio.py) y deja:
     <id>.mp4        el video editado
     <id>.srt        subtitulos desde la transcripcion (para subir a YouTube)
     <id>-cues.json  los efectos con su segundo

   Necesita Node, Playwright, ffmpeg y python3 con numpy. Si el CDN de React no
   esta disponible, TORVICK_VENDOR=<carpeta> con react.production.min.js y
   react-dom.production.min.js los sirve en local (igual que grabar.js).
   ============================================================ */
'use strict';

const path = require('path');
const fs = require('fs');
const os = require('os');
const crypto = require('crypto');
const { spawn, execFileSync } = require('child_process');

function cargarPlaywright() {
  const rutas = ['playwright', '/opt/node22/lib/node_modules/playwright'];
  for (const r of rutas) { try { return require(r); } catch (e) { /* sigue */ } }
  throw new Error('No encuentro Playwright: npm i -g playwright');
}

function opciones(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const k = a.slice(2);
      const v = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : true;
      o[k] = v;
    } else o._.push(a);
  }
  return o;
}

const raiz = path.resolve(__dirname, '..');
const FPS_CAMARA = 30;
let FPS = 30;
const TROZO = 20;   // segundos por tramo

async function abrirPagina(browser, id, escala) {
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: escala || 1 });
  p.on('pageerror', (e) => console.log('error en la pagina:', e.message));
  p.on('console', (m) => { if (m.type() === 'warning' || m.type() === 'error') console.log('pagina:', m.text()); });
  const vendor = process.env.TORVICK_VENDOR;
  let actual = null;
  await p.route('**/*', (r) => {
    const u = r.request().url();
    if (u.startsWith('http://cuadro.local/')) {
      return r.fulfill({ body: actual || Buffer.alloc(0), contentType: 'image/jpeg' });
    }
    if (vendor) {
      for (const f of ['react.production.min.js', 'react-dom.production.min.js']) {
        if (u.endsWith(f)) return r.fulfill({ body: fs.readFileSync(path.join(vendor, f)), contentType: 'application/javascript' });
      }
    }
    return r.continue();
  });
  await p.goto('file://' + path.join(raiz, 'largo.html') + '#' + id + '/render');
  await p.waitForFunction(() => window.LARGO && document.fonts && document.fonts.status === 'loaded', null, { timeout: 90000 });
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => window.LARGO.precargar && window.LARGO.precargar());
  // cada cuadro nuevo se sirve en una URL distinta para que el navegador no lo cachee
  let n = 0;
  p.cuadro = async (buf) => {
    actual = buf;
    await p.evaluate((u) => window.LARGO.cuadro(u), 'http://cuadro.local/' + (n++) + '.jpg');
  };
  // mueve T y espera a que todo lo que se dibuja (imagenes, mascaras) este listo
  p.ver = async (t) => { await p.evaluate((t) => window.LARGO.seek(t), t); };
  return p;
}

// lee un flujo MJPEG de ffmpeg y entrega los cuadros de a uno
function lectorCuadros(args) {
  const ff = spawn('ffmpeg', args, { stdio: ['ignore', 'pipe', 'inherit'] });
  let buf = Buffer.alloc(0);
  const cola = [];
  let esperando = null, fin = false;
  const despachar = () => {
    while (esperando && cola.length) { const r = esperando; esperando = null; r(cola.shift()); }
    if (esperando && fin) { const r = esperando; esperando = null; r(null); }
  };
  ff.stdout.on('data', (d) => {
    buf = Buffer.concat([buf, d]);
    for (;;) {
      const ini = buf.indexOf(Buffer.from([0xff, 0xd8]));
      if (ini < 0) { buf = Buffer.alloc(0); break; }
      const fn = buf.indexOf(Buffer.from([0xff, 0xd9]), ini + 2);
      if (fn < 0) { if (ini > 0) buf = buf.subarray(ini); break; }
      cola.push(buf.subarray(ini, fn + 2));
      buf = buf.subarray(fn + 2);
    }
    if (cola.length > 60) ff.stdout.pause();
    despachar();
  });
  ff.stdout.on('end', () => { fin = true; despachar(); });
  return {
    siguiente: () => new Promise((r) => {
      if (cola.length < 20) ff.stdout.resume();
      esperando = r; despachar();
    })
  };
}

function srt(trans) {
  const fmt = (s) => {
    const ms = Math.round(s * 1000);
    const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, se = Math.floor(ms / 1000) % 60, r = ms % 1000;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(se).padStart(2, '0') + ',' + String(r).padStart(3, '0');
  };
  // bloques de hasta ~42 caracteres por linea y 2 lineas, cortados en pausas o puntuacion
  const out = [];
  let act = [];
  const cerrar = () => {
    if (!act.length) return;
    const txt = act.map((w) => w.p).join(' ');
    let lineas = [txt];
    if (txt.length > 42) {
      const mitad = txt.lastIndexOf(' ', Math.ceil(txt.length / 2) + 4);
      lineas = [txt.slice(0, mitad), txt.slice(mitad + 1)];
    }
    out.push({ ini: act[0].ini, fin: act[act.length - 1].fin, txt: lineas.join('\n') });
    act = [];
  };
  trans.palabras.forEach((w, i) => {
    const prev = act[act.length - 1];
    if (prev && (w.ini - prev.fin > 0.6 || act.map((x) => x.p).join(' ').length + w.p.length > 80)) cerrar();
    act.push(w);
    if (/[.?!]$/.test(w.p)) cerrar();
  });
  cerrar();
  return out.map((b, i) => (i + 1) + '\n' + fmt(b.ini) + ' --> ' + fmt(Math.max(b.fin, b.ini + 0.8)) + '\n' + b.txt + '\n').join('\n');
}

function leerTranscripcion(id) {
  const f = path.join(raiz, 'largos', id, 'transcripcion.json');
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
}

(async () => {
  const o = opciones(process.argv.slice(2));
  const id = o._[0];
  FPS = Number(o.fps || 30);
  if (FPS % FPS_CAMARA) throw new Error('--fps tiene que ser 30 o 60');
  const DOBLE = FPS / FPS_CAMARA;
  if (!id) { console.error('uso: node herramientas/grabar-largo.js <id> [--desde s] [--hasta s] [--cuadros a,b] [--salida dir]'); process.exit(1); }
  const salida = path.resolve(o.salida || 'videos');
  fs.mkdirSync(salida, { recursive: true });
  const { chromium } = cargarPlaywright();
  const browser = await chromium.launch();
  const escala = o['4k'] ? 2 : 1;
  const W = 1920 * escala, H = 1080 * escala;
  const p0 = await abrirPagina(browser, id, escala);
  const info = await p0.evaluate(() => ({ total: window.LARGO.total, video: window.LARGO.video }));
  const fuente = o.fuente ? path.resolve(String(o.fuente)) : path.join(raiz, info.video);
  if (!fs.existsSync(fuente)) throw new Error('no encuentro el video: ' + fuente);
  const off = Number(o['fuente-desde'] || 0);
  // si la fuente es mas chica que la salida, un poco de nitidez despues de agrandarla
  const altoFuente = Number(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=height',
    '-of', 'csv=p=0', fuente]).toString().trim()) || H;
  // color: el video HD es BT.709 pero un JPEG siempre se lee como BT.601. Se convierte al sacar los cuadros y se
  // vuelve a BT.709 al codificar; si no, la camara sale palida y los colores de la marca corridos
  const matriz = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=color_space',
    '-of', 'csv=p=0', fuente]).toString().trim();
  const deMatriz = /bt470bg|smpte170m/.test(matriz) ? 'bt601' : 'bt709';
  const escalar = 'scale=' + W + ':' + H + ':flags=lanczos:in_color_matrix=' + deMatriz + (altoFuente < H * 0.95 ? ',unsharp=5:5:0.6:5:5:0' : '') +
    ',scale=in_color_matrix=' + deMatriz + ':out_color_matrix=bt601:out_range=pc,format=yuvj420p';
  if (altoFuente < H * 0.95) console.log('ojo: la fuente es de ' + altoFuente + 'p y la salida de ' + H + 'p (se agranda)');

  // ---------- mascaras para los textos detras de la persona ----------
  const recorte = await p0.evaluate(() => window.LARGO.tramos().recorte || []);
  if (recorte.length && !o['sin-recorte']) {
    console.log('recortando a la persona en', recorte.length, 'tramos…');
    execFileSync('python3', [path.join(raiz, 'herramientas', 'recortar.py'), fuente, '--tramos',
      recorte.map((r) => r[0].toFixed(2) + '-' + r[1].toFixed(2)).join(','),
      '--out', path.join(raiz, 'largos', id, 'media', 'recorte'), '--desde', String(off)], { stdio: 'inherit' });
  }

  // ---------- fotos sueltas ----------
  if (o.cuadros) {
    const ts = String(o.cuadros).split(',').map(Number);
    for (const t of ts) {
      const jpg = execFileSync('ffmpeg', ['-v', 'error', '-ss', String(Math.max(0, t - off)), '-i', fuente, '-frames:v', '1',
        '-vf', escalar, '-f', 'image2pipe', '-c:v', 'mjpeg', '-q:v', '2', '-'], { maxBuffer: 1 << 28 });
      await p0.cuadro(jpg);
      await p0.ver(t);
      const dest = path.join(salida, id + '-' + t.toFixed(2) + '.png');
      await p0.screenshot({ path: dest, clip: { x: 0, y: 0, width: 1920, height: 1080 } });
      console.log('foto', dest);
    }
    await browser.close();
    return;
  }

  // ---------- efectos ----------
  await p0.evaluate(() => window.LARGO.recolectar());
  const cues = await p0.evaluate(() => window.LARGO.cues());
  const desde = Number(o.desde || 0);
  const hasta = Math.min(Number(o.hasta || info.total), info.total);
  const nTot = Math.floor((hasta - desde) * FPS);
  // '1' = cuadro con algo encima (pasa por el navegador) · '0' = camara limpia (pasa directo)
  const marcas = await p0.evaluate(([a, n, fps]) => window.LARGO.ocupados(a, n, fps), [desde, nTot, FPS]);
  await p0.close();
  const directos = marcas.split('').filter((c) => c === '0').length;
  console.log('cuadros:', nTot, '·', directos, 'pasan directo (' + Math.round(100 * directos / Math.max(1, nTot)) + ' %)');

  const trabajos = Math.max(1, Number(o.trabajos || Math.min(6, Math.max(1, os.cpus().length - 1))));
  const crf = String(o.crf || 18);
  const preset = String(o.preset || 'fast');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'largo-' + id + '-'));
  const sufijo = (o.desde || o.hasta) ? '-' + Math.round(desde) + '-' + Math.round(hasta) : '';
  const t0 = Date.now();
  let hechos = 0;

  // ---------- tramos: cada uno queda en disco, asi se puede seguir o rehacer solo una parte ----------
  const dirT = path.join(salida, id + sufijo + '.trozos');
  fs.mkdirSync(dirT, { recursive: true });
  const h = crypto.createHash('sha1');
  const st = fs.statSync(fuente);
  const formato = [fuente, st.size, FPS, W, crf, preset, desde, nTot].join('|');
  ['largo.js', 'largo-kit.js', 'largo-plantillas.js', 'largo-iconos.js', 'tor.js', 'novia.js', 'nutricion.js', 'perfil.js', 'frente.js']
    .map((f) => path.join(raiz, f))
    .concat(fs.readdirSync(path.join(raiz, 'largos', id)).filter((f) => f.endsWith('.js')).sort().map((f) => path.join(raiz, 'largos', id, f)))
    .forEach((f) => { if (fs.existsSync(f)) h.update(fs.readFileSync(f)); });
  const clave = { formato, codigo: h.digest('hex') };
  const fClave = path.join(dirT, 'clave.json');
  const antes = fs.existsSync(fClave) ? JSON.parse(fs.readFileSync(fClave, 'utf8')) : null;
  const rehacer = o.rehacer ? String(o.rehacer).split(',').map((r) => r.split('-').map(Number)) : null;
  const borrar = (f) => { if (fs.existsSync(f)) fs.unlinkSync(f); };
  const nombre = (k) => path.join(dirT, 'tramo-' + String(k).padStart(3, '0') + '.mp4');
  const por = TROZO * FPS, nTr = Math.ceil(nTot / por);
  if (antes && antes.formato !== clave.formato) {
    console.log('cambio la fuente o el formato: se graba todo de nuevo');
    for (let k = 0; k < 2000; k++) borrar(nombre(k));
  } else if (antes && antes.codigo !== clave.codigo && !rehacer) {
    console.log('cambio el plan o el motor: se graba todo de nuevo (con --rehacer a-b se graba solo esa parte)');
    for (let k = 0; k < nTr; k++) borrar(nombre(k));
  }
  if (rehacer) {
    for (let k = 0; k < nTr; k++) {
      const a = desde + k * TROZO, b = a + TROZO;
      if (rehacer.some((q) => q[0] < b && q[1] > a)) borrar(nombre(k));
    }
  }
  fs.writeFileSync(fClave, JSON.stringify(clave));
  const pendientes = [...Array(nTr).keys()].filter((k) => !fs.existsSync(nombre(k)));
  const nPend = pendientes.reduce((s, k) => s + Math.min(nTot, (k + 1) * por) - k * por, 0);
  console.log('tramos:', nTr, '· por grabar', pendientes.length, '(' + nPend + ' cuadros a ' + FPS + ' por segundo)');

  const grabarTramo = async (p, k) => {
    const i0 = k * por, i1 = Math.min(nTot, (k + 1) * por);
    const a = desde + i0 / FPS;
    const lector = lectorCuadros(['-v', 'error', '-ss', Math.max(0, a - off).toFixed(4), '-i', fuente, '-frames:v', String(Math.ceil((i1 - i0) / DOBLE)),
      '-vf', 'fps=' + FPS_CAMARA + ',' + escalar, '-f', 'image2pipe', '-c:v', 'mjpeg', '-q:v', '2', '-']);
    const seg = nombre(k), aux = seg.replace(/\.mp4$/, '.tmp.mp4');
    const enc = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-vf', 'scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p',
      '-c:v', 'libx264', '-preset', preset, '-crf', crf, '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
      '-r', String(FPS), '-threads', '2', aux],
    { stdio: ['pipe', 'inherit', 'inherit'] });
    let ultimo = null, puesto = null;
    for (let i = i0; i < i1; i++) {
      if ((i - i0) % DOBLE === 0) { const c = await lector.siguiente(); if (c) ultimo = c; }
      let foto = ultimo;
      if (marcas[i] !== '0' || !ultimo) {
        if (ultimo && ultimo !== puesto) { await p.cuadro(ultimo); puesto = ultimo; }
        await p.ver(desde + i / FPS);
        foto = await p.screenshot({ type: 'jpeg', quality: 95, clip: { x: 0, y: 0, width: 1920, height: 1080 } });
      }
      if (!enc.stdin.write(foto)) await new Promise((r) => enc.stdin.once('drain', r));
      hechos++;
      if (hechos % 600 === 0) {
        const s = (Date.now() - t0) / 1000;
        console.log(id, 'cuadro', hechos, '/', nPend, '·', (hechos / s).toFixed(1), 'cuadros/s · faltan ~' +
          Math.round((nPend - hechos) / (hechos / s) / 60) + ' min');
      }
    }
    enc.stdin.end();
    const cod = await new Promise((r) => enc.on('close', r));
    if (cod !== 0) throw new Error('ffmpeg fallo en el tramo ' + k);
    fs.renameSync(aux, seg);
  };
  const cola = pendientes.slice();
  await Promise.all([...Array(Math.min(trabajos, cola.length)).keys()].map(async () => {
    let p = null, usos = 0;
    while (cola.length) {
      const k = cola.shift();
      if (p && usos >= 6) { await p.close(); p = null; }   // pagina nueva cada tanto: no se llena la memoria
      if (!p) { p = await abrirPagina(browser, id, escala); usos = 0; }
      await grabarTramo(p, k);
      usos++;
    }
    if (p) await p.close();
  }));
  await browser.close();

  const lista = path.join(tmp, 'lista.txt');
  fs.writeFileSync(lista, [...Array(nTr).keys()].map((k) => "file '" + nombre(k) + "'").join('\n'));
  const mudo = path.join(tmp, 'mudo.mp4');
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lista, '-c', 'copy', mudo], { stdio: 'inherit' });

  // ---------- audio: voz del video + efectos (+ musica opcional) ----------
  const fCues = path.join(salida, id + sufijo + '-cues.json');
  const cuesTramo = cues.filter((c) => c.t >= desde && c.t < hasta).map((c) => Object.assign({}, c, { t: c.t - desde }));
  fs.writeFileSync(fCues, JSON.stringify(cuesTramo, null, 1));
  const voz = path.join(tmp, 'voz.wav');
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', String(Math.max(0, desde - off)), '-t', String(hasta - desde), '-i', fuente,
    '-vn', '-ac', '2', '-ar', '48000', '-c:a', 'pcm_s16le', voz], { stdio: 'inherit' });
  const mezcla = path.join(tmp, 'mezcla.wav');
  const args = [path.join(raiz, 'herramientas', 'audio.py'), '--dur', String(hasta - desde), '--cues', fCues,
    '--out', mezcla, '--base', voz, '--nivel-efectos', String(o['nivel-efectos'] || -6)];
  if (o['musica-wav']) args.push('--musica', String(o['musica-wav']));
  else if (!o.musica) args.push('--sin-musica');
  execFileSync('python3', args, { stdio: 'inherit' });

  // volumen final: -14 LUFS, lo que usa YouTube (que baja lo que suena fuerte, pero no sube lo que suena bajo). Solo
  // una ganancia pareja para todo, sin pasar de -1 dBFS de pico: la voz no se comprime ni se toca
  const med = require('child_process').spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', mezcla, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
    { maxBuffer: 1 << 28 }).stderr.toString();
  const resumen = med.slice(med.lastIndexOf('Summary:'));
  const lufs = parseFloat((/I:\s*(-?[\d.]+) LUFS/.exec(resumen) || [])[1]), pico = parseFloat((/Peak:\s*(-?[\d.]+) dBFS/.exec(resumen) || [])[1]);
  const gana = isFinite(lufs) && isFinite(pico) && lufs > -50 ? Math.min(-14 - lufs, -1 - pico) : 0;
  console.log('volumen: ' + lufs + ' LUFS, pico ' + pico + ' -> ' + (gana >= 0 ? '+' : '') + gana.toFixed(1) + ' dB');

  const final = path.join(salida, id + sufijo + '.mp4');
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', mudo, '-i', mezcla, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
    '-af', 'volume=' + gana.toFixed(2) + 'dB', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', final], { stdio: 'inherit' });

  const tr = leerTranscripcion(id);
  if (tr && !sufijo) fs.writeFileSync(path.join(salida, id + '.srt'), srt(tr));
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('listo:', final, '·', (hasta - desde).toFixed(1), 's ·', cuesTramo.length, 'efectos ·',
    Math.round((Date.now() - t0) / 1000), 's');
})().catch((e) => { console.error(e); process.exit(1); });
