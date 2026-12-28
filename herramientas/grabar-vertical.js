/* ============================================================
   grabar-vertical.js — exporta los clips verticales (1080x1920) de un video
   largo (largo-vertical.jsx, largos/<id>/verticales.jsx)

       node herramientas/grabar-vertical.js <id> [n | todos] [opciones]

     --salida <carpeta>   por defecto ./videos
     --cuadros 1.5,20     solo esas fotos (PNG; segundos del clip), sin video
     --sin-4k             la camara sale del master 1080 (mas rapido, menos nitido)
     --trabajos <n>       paginas en paralelo (por defecto: nucleos - 1, hasta 4)
     --crf <n>            calidad x264 (por defecto 18) · --preset (por defecto medium)
     --fps 60             las animaciones a 60 cuadros (la camara sigue a los suyos); por defecto 30
     --nivel-efectos <dB> volumen de los efectos (por defecto -9, como el largo)

   La camara: el recorte vertical usa solo una franja del cuadro (~un tercio
   del ancho), asi que sale del ORIGINAL en 4K (la grabacion cruda HDR, que no
   se toca): con largos/<id>/corte.json cada tramo del clip se busca en el
   crudo, se recorta la franja y se pasa a SDR con el mismo tono que el corte
   (cortar.py). Queda en largos/<id>/media/vertical/cara-<n>.mp4 (se reusa si
   los tramos no cambian). Sin el original, sale del master 1080.

   La voz: los mismos tramos del master del corte (la voz del microfono), con
   fundidos de 12 ms en cada union; encima los efectos que marcan las escenas
   (herramientas/audio.py) y al final -14 LUFS, pico -1 dBTP. Con vozPareja en el
   clip no hay procesador: solo una ganancia igual para todo.

   Deja <salida>/<id>-vertical-<n>-<nombre>.mp4 y su -cues.json.
   Necesita Node, Playwright, ffmpeg (con zscale para el HDR) y python3 con numpy.
   TORVICK_VENDOR=<carpeta> sirve React en local si el CDN no esta.
   ============================================================ */
'use strict';

const path = require('path');
const fs = require('fs');
const os = require('os');
const { spawn, spawnSync, execFileSync } = require('child_process');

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
const FPS = 30;
const VW = 1080, VH = 1920;
// HLG (bt2020) -> SDR bt709: el mismo de herramientas/cortar.py (sin cambiar el tamano)
const HDR_A_SDR = (w, h) => 'zscale=w=' + w + ':h=' + h + ':filter=lanczos:tin=arib-std-b67:pin=bt2020:min=bt2020nc:t=linear:npl=170,' +
  'format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,eq=saturation=1.05';

async function abrirPagina(browser, id, n) {
  const p = await browser.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: 1 });
  p.on('pageerror', (e) => console.log('error en la pagina:', e.message));
  p.on('console', (m) => { if (m.type() === 'warning' || m.type() === 'error') console.log('pagina:', m.text()); });
  const vendor = process.env.TORVICK_VENDOR;
  let actual = null;
  await p.route('**/*', (r) => {
    const u = r.request().url();
    if (u.startsWith('http://cuadro.local/')) return r.fulfill({ body: actual || Buffer.alloc(0), contentType: 'image/jpeg' });
    if (vendor) {
      for (const f of ['react.production.min.js', 'react-dom.production.min.js']) {
        if (u.endsWith(f)) return r.fulfill({ body: fs.readFileSync(path.join(vendor, f)), contentType: 'application/javascript' });
      }
    }
    return r.continue();
  });
  await p.goto('file://' + path.join(raiz, 'largo.html') + '#' + id + '/vertical/' + n + '/render');
  await p.waitForFunction(() => window.LARGO && window.LARGO.vertical && document.fonts && document.fonts.status === 'loaded', null, { timeout: 90000 });
  await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => window.LARGO.precargar && window.LARGO.precargar());
  let k = 0;
  p.cuadro = async (buf) => {
    actual = buf;
    await p.evaluate((u) => window.LARGO.cuadro(u), 'http://cuadro.local/' + (k++) + '.jpg');
  };
  p.ver = async (t) => { await p.evaluate((t) => window.LARGO.seek(t), t); };
  return p;
}

// color: la camara es BT.709 pero un JPEG se lee como BT.601 (igual que en grabar-largo.js)
const A_JPEG = 'scale=in_color_matrix=bt709:out_color_matrix=bt601:out_range=pc,format=yuvj420p';
const A_VIDEO = 'scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p';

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
    if (cola.length > 30) ff.stdout.pause();
    despachar();
  });
  ff.stdout.on('end', () => { fin = true; despachar(); });
  return {
    siguiente: () => new Promise((r) => {
      if (cola.length < 10) ff.stdout.resume();
      esperando = r; despachar();
    })
  };
}

function esHdr(f) {
  try {
    const t = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=color_transfer',
      '-of', 'csv=p=0', f]).toString().trim();
    return t === 'arib-std-b67' || t === 'smpte2084';
  } catch (e) { return false; }
}
function tamano(f) {
  const r = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height',
    '-of', 'csv=p=0', f]).toString().trim().split(',').map(Number);
  return { w: r[0], h: r[1] };
}
const par = (x) => 2 * Math.round(x / 2);

// los tramos del crudo que caen en [A, B) del corte (corte.json: { tramos: [{ de, a, t }] })
function tramosCrudos(corte, A, B) {
  const out = [];
  for (const tr of corte.tramos) {
    const largo = tr.a - tr.de;
    const c0 = Math.max(A, tr.t), c1 = Math.min(B, tr.t + largo);
    if (c1 > c0 + 1e-6) out.push([tr.de + (c0 - tr.t), tr.de + (c1 - tr.t)]);
  }
  return out;
}

// la franja de la camara para el clip: del crudo en 4K (HDR -> SDR) o del master 1080
function prepararCamara(o, id, info, master) {
  const dir = path.join(raiz, 'largos', id, 'media', 'vertical');
  fs.mkdirSync(dir, { recursive: true });
  const fCorte = path.join(raiz, 'largos', id, 'corte.json');
  const fCortes = path.join(raiz, 'largos', id, 'cortes.json');
  let crudo = null;
  if (!o['sin-4k'] && fs.existsSync(fCorte) && fs.existsSync(fCortes)) {
    const cfg = JSON.parse(fs.readFileSync(fCortes, 'utf8'));
    const f = cfg.fuente && path.resolve(raiz, cfg.fuente);
    if (f && fs.existsSync(f)) crudo = f;
  }
  const fuente = crudo || master;
  const firma = JSON.stringify({ tramos: info.tramos, banda: info.banda, fuente: path.relative(raiz, fuente), v: 2 });
  const salida = path.join(dir, 'cara-' + info.n + (crudo ? '' : '-1080') + '.mp4');
  const fFirma = salida.replace(/\.mp4$/, '.json');
  if (fs.existsSync(salida) && fs.existsSync(fFirma) && fs.readFileSync(fFirma, 'utf8') === firma) return salida;

  const t = tamano(fuente);
  const cx = par(info.banda[0] * t.w), cw = par((info.banda[1] - info.banda[0]) * t.w);
  const hdr = esHdr(fuente);
  const vf = 'fps=' + FPS + ',crop=' + cw + ':' + t.h + ':' + cx + ':0' + (hdr ? ',' + HDR_A_SDR(cw, t.h) : '');
  // de donde sale cada pedazo: en el crudo, los tramos que arman cada parte del clip; en el master, el corte tal cual
  const piezas = [];
  if (crudo) {
    const corte = JSON.parse(fs.readFileSync(fCorte, 'utf8'));
    info.tramos.forEach((r) => tramosCrudos(corte, r[0], r[1]).forEach((c) => piezas.push(c)));
  } else info.tramos.forEach((r) => piezas.push(r));
  console.log('camara: ' + piezas.length + ' pedazos de ' + path.relative(raiz, fuente) + ' (' + cw + 'x' + t.h + (hdr ? ', HDR -> SDR' : '') + ')');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cara-'));
  const partes = [];
  let total = 0;
  piezas.forEach((c, i) => {
    const n = Math.round((c[1] - c[0]) * FPS);
    if (n <= 0) return;
    total += n;
    const parte = path.join(tmp, 'p' + String(i).padStart(3, '0') + '.mp4');
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', c[0].toFixed(4), '-i', fuente, '-map', '0:v:0', '-an', '-frames:v', String(n),
      '-vf', vf, '-c:v', 'libx264', '-preset', 'medium', '-crf', '13', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-g', String(FPS),
      '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', parte], { stdio: 'inherit' });
    partes.push(parte);
    process.stdout.write('  pedazo ' + (i + 1) + '/' + piezas.length + '\r');
  });
  const lista = path.join(tmp, 'lista.txt');
  fs.writeFileSync(lista, partes.map((p) => "file '" + p + "'").join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lista, '-c', 'copy', salida], { stdio: 'inherit' });
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.writeFileSync(fFirma, firma);
  console.log('camara lista: ' + path.relative(raiz, salida) + ' · ' + total + ' cuadros');
  return salida;
}

// la voz del clip: los tramos del master del corte, con fundidos cortos en las uniones
function armarVoz(master, tramos, dest) {
  const ent = [], fil = [];
  tramos.forEach((r, i) => {
    ent.push('-ss', r[0].toFixed(4), '-t', (r[1] - r[0]).toFixed(4), '-i', master);
    const d = r[1] - r[0];
    fil.push('[' + i + ':a]aformat=sample_rates=48000:channel_layouts=stereo,afade=t=in:d=0.012,afade=t=out:st=' +
      Math.max(0, d - 0.012).toFixed(4) + ':d=0.012[a' + i + ']');
  });
  const filtro = fil.join(';') + ';' + tramos.map((r, i) => '[a' + i + ']').join('') + 'concat=n=' + tramos.length + ':v=0:a=1[voz]';
  execFileSync('ffmpeg', ['-y', '-v', 'error'].concat(ent, ['-filter_complex', filtro, '-map', '[voz]', '-c:a', 'pcm_s16le', dest]),
    { stdio: 'inherit' });
}

async function grabarClip(browser, o, id, n) {
  const p0 = await abrirPagina(browser, id, n);
  const info = await p0.evaluate(() => ({ total: window.LARGO.total, tramos: window.LARGO.tramos, banda: window.LARGO.banda,
    n: window.LARGO.n, nombre: window.LARGO.nombre, titulo: window.LARGO.titulo, vozPareja: window.LARGO.vozPareja }));
  const master = path.join(raiz, 'largos', id, 'media', 'master-corte.mov');
  if (!fs.existsSync(master)) throw new Error('falta el master del corte: ' + master + ' (herramientas/cortar.py --video master)');
  console.log('clip ' + info.n + ' · ' + info.titulo + ' · ' + info.total.toFixed(1) + ' s · ' + info.tramos.length + ' tramo(s)');
  const salida = path.resolve(o.salida || 'videos');
  fs.mkdirSync(salida, { recursive: true });

  // ---------- fotos sueltas ----------
  if (o.cuadros) {
    const ts = String(o.cuadros).split(',').map(Number);
    // con la camara 4K ya hecha, de ahi; si no, del master 1080 (para revisar rapido)
    const dir = path.join(raiz, 'largos', id, 'media', 'vertical');
    const cara4k = path.join(dir, 'cara-' + info.n + '.mp4');
    const sirve = fs.existsSync(cara4k) && fs.existsSync(cara4k.replace(/\.mp4$/, '.json')) &&
      JSON.parse(fs.readFileSync(cara4k.replace(/\.mp4$/, '.json'), 'utf8')).tramos.toString() === info.tramos.toString();
    const t = tamano(master);
    const cx = par(info.banda[0] * t.w), cw = par((info.banda[1] - info.banda[0]) * t.w);
    for (const tt of ts) {
      const T = await p0.evaluate((x) => window.LARGO.aT(x), tt);
      const jpg = sirve
        ? execFileSync('ffmpeg', ['-v', 'error', '-ss', tt.toFixed(4), '-i', cara4k, '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'mjpeg', '-q:v', '2', '-'], { maxBuffer: 1 << 28 })
        : execFileSync('ffmpeg', ['-v', 'error', '-ss', T.toFixed(4), '-i', master, '-frames:v', '1', '-vf', 'crop=' + cw + ':' + t.h + ':' + cx + ':0',
          '-f', 'image2pipe', '-c:v', 'mjpeg', '-q:v', '2', '-'], { maxBuffer: 1 << 28 });
      await p0.cuadro(jpg);
      await p0.ver(tt);
      const dest = path.join(salida, id + '-v' + info.n + '-' + tt.toFixed(2) + '.png');
      await p0.screenshot({ path: dest, clip: { x: 0, y: 0, width: VW, height: VH } });
      console.log('foto', dest);
    }
    await p0.close();
    return null;
  }

  const cara = prepararCamara(o, id, info, master);
  await p0.evaluate(() => window.LARGO.recolectar());
  const cues = await p0.evaluate(() => window.LARGO.cues());
  await p0.close();

  // --fps 60: la camara va a sus 30 cuadros y las animaciones a 60 (cada cuadro de camara se repite)
  const veces = Math.max(1, Math.round(Number(o.fps || FPS) / FPS)), SAL = FPS * veces;
  const nTot = Math.round(info.total * FPS) * veces;
  const trabajos = Math.max(1, Number(o.trabajos || Math.min(4, Math.max(1, os.cpus().length - 1))));
  const crf = String(o.crf || 18), preset = String(o.preset || 'medium');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vertical-' + id + '-' + info.n + '-'));
  const por = Math.ceil(nTot / veces / trabajos) * veces;
  const t0 = Date.now();
  let hechos = 0;

  const tramo = async (k) => {
    const i0 = k * por, i1 = Math.min(nTot, (k + 1) * por);
    if (i1 <= i0) return null;
    const p = await abrirPagina(browser, id, info.n);
    const lector = lectorCuadros(['-v', 'error', '-ss', (i0 / SAL).toFixed(4), '-i', cara, '-frames:v', String(Math.ceil((i1 - i0) / veces)),
      '-vf', A_JPEG, '-f', 'image2pipe', '-c:v', 'mjpeg', '-q:v', '3', '-']);
    const seg = path.join(tmp, 'tramo-' + String(k).padStart(2, '0') + '.mp4');
    const enc = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(SAL), '-c:v', 'mjpeg', '-i', '-',
      '-vf', A_VIDEO, '-c:v', 'libx264', '-preset', preset, '-crf', crf, '-colorspace', 'bt709', '-color_primaries', 'bt709',
      '-color_trc', 'bt709', '-color_range', 'tv', '-r', String(SAL), seg], { stdio: ['pipe', 'inherit', 'inherit'] });
    let ultimo = null;
    for (let i = i0; i < i1; i++) {
      if (i % veces === 0) {
        const c = await lector.siguiente();
        if (c) ultimo = c;
        if (ultimo) await p.cuadro(ultimo);
      }
      await p.ver(i / SAL);
      const foto = await p.screenshot({ type: 'jpeg', quality: 95, clip: { x: 0, y: 0, width: VW, height: VH } });
      if (!enc.stdin.write(foto)) await new Promise((r) => enc.stdin.once('drain', r));
      hechos++;
      if (hechos % 300 === 0) {
        const s = (Date.now() - t0) / 1000;
        console.log('clip ' + info.n + ' cuadro ' + hechos + ' / ' + nTot + ' · ' + (hechos / s).toFixed(1) + ' cuadros/s · faltan ~' +
          Math.round((nTot - hechos) / (hechos / s) / 60) + ' min');
      }
    }
    enc.stdin.end();
    await new Promise((r) => enc.on('close', r));
    await p.close();
    return seg;
  };
  const segs = (await Promise.all([...Array(trabajos).keys()].map(tramo))).filter(Boolean);

  const lista = path.join(tmp, 'lista.txt');
  fs.writeFileSync(lista, segs.map((s) => "file '" + s + "'").join('\n'));
  const mudo = path.join(tmp, 'mudo.mp4');
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lista, '-c', 'copy', mudo], { stdio: 'inherit' });

  // ---------- audio ----------
  const base = id + '-vertical-' + info.n + (info.nombre ? '-' + info.nombre : '');
  const fCues = path.join(salida, base + '-cues.json');
  fs.writeFileSync(fCues, JSON.stringify(cues, null, 1));
  const voz = path.join(tmp, 'voz.wav');
  armarVoz(master, info.tramos, voz);
  const mezcla = path.join(tmp, 'mezcla.wav');
  execFileSync('python3', [path.join(raiz, 'herramientas', 'audio.py'), '--dur', String(info.total), '--cues', fCues,
    '--out', mezcla, '--base', voz, '--nivel-efectos', String(o['nivel-efectos'] || -9), '--sin-musica'], { stdio: 'inherit' });
  const final = path.join(salida, base + '.mp4');
  // vozPareja: la voz no se procesa, solo una ganancia igual para todo el clip hasta que el pico llegue a -1 dBTP
  let volumen = 'loudnorm=I=-14:TP=-1:LRA=11:linear=true';
  if (info.vozPareja) {
    const med = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', mezcla, '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
    const res = med.slice(med.lastIndexOf('Summary:'));
    const I = Number(/I:\s*(-?[\d.]+) LUFS/.exec(res)[1]), TP = Number(/Peak:\s*(-?[\d.]+) dBFS/.exec(res)[1]);
    const g = Math.min(-14 - I, -1 - TP);
    volumen = 'volume=' + g.toFixed(2) + 'dB';
    console.log('voz: ' + I + ' LUFS, pico ' + TP + ' dBTP -> ganancia pareja ' + g.toFixed(2) + ' dB = ' + (I + g).toFixed(1) + ' LUFS');
  }
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', mudo, '-i', mezcla, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
    '-af', volumen + ',afade=t=out:st=' + Math.max(0, info.total - 0.25).toFixed(3) + ':d=0.25',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-shortest', '-movflags', '+faststart', final], { stdio: 'inherit' });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log('listo: ' + final + ' · ' + info.total.toFixed(1) + ' s · ' + cues.length + ' efectos · ' + Math.round((Date.now() - t0) / 1000) + ' s');
  return final;
}

(async () => {
  const o = opciones(process.argv.slice(2));
  const id = o._[0];
  if (!id) { console.error('uso: node herramientas/grabar-vertical.js <id> [n | todos] [--cuadros a,b] [--salida dir]'); process.exit(1); }
  const { chromium } = cargarPlaywright();
  const browser = await chromium.launch();
  let lista = [Number(o._[1] || 1)];
  if (o._[1] === 'todos') {
    const p = await abrirPagina(browser, id, 1);
    lista = await p.evaluate((i) => window.LARGOS.verticales(i).map((v) => v.n), id);
    await p.close();
  }
  for (const n of lista) await grabarClip(browser, o, id, n);
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
