/* ============================================================
   grabar.js — exporta un reel de reels.html a MP4 listo para subir

       node herramientas/grabar.js <id> [carpeta-salida] [--con-musica]
       node herramientas/grabar.js <id> [carpeta-salida] --voz [--musica tema.wav]
       node herramientas/grabar.js <id> [carpeta-salida] --tiempos 2.4,5.1,... --pista voz.wav
       node herramientas/grabar.js <id> --solo-guion guion.json

   Deja en la carpeta (por defecto ./videos):
     <id>.mp4              video + los sonidos de las X (error) y los vistos ("tin"),
                           sin musica (pedido del autor); la voz la grabas vos
     <id>-guion.txt        las lineas de la voz con su segundo de inicio
     <id>-cues.json        los momentos de esos sonidos
   Con --con-musica deja ademas <id>-con-musica.mp4 (musica original + todos los efectos).
   Con --voz (doblaje automatico, herramientas/locutor.py): genera la voz de cada linea,
   alarga cada escena a lo que dura su linea (las escenas usan f(fraccion), la
   coreografia se estira sola) y deja <id>-voz.mp4 con voz + musica + efectos; la
   musica baja sola cuando se habla. --musica usa ese tema en vez del sintetizado.
   Con --tiempos y --pista (lo usa herramientas/sincronizar.py con tu voz grabada): cada escena
   dura lo que dice --tiempos y deja <id>-voz.mp4 con esa pista de voz tal cual + las X y los
   vistos. --solo-guion escribe las escenas (nombre, duracion, linea) en un JSON y termina.
   Con --obreros 3 se graban tres tramos a la vez (la maquina necesita un nucleo o mas por obrero).
   Con --muestras 8 el estilo cine (cine-luz.jsx) promedia 8 fotos por cuadro: mas limpio y mas lento.
   Los videos de estilo 2 se graban a 60 cuadros por segundo (mas fluidos); los demas a 30.
   --fluido: desenfoque de movimiento en el 3D (window.TOR3D_MB): cada cuadro promedia los instantes
   de medio cuadro alrededor, como el obturador de una camara; lo quieto no cambia ni cuesta mas.

   --rehacer 64-68,8-9 vuelve a grabar solo esos segundos de un <id>-voz.mp4 que ya existe (con los mismos
   --tiempos, --pista y --obreros): parte el video en los mismos tramos de 4 s, repite los tocados y lo vuelve a unir.

   Necesita: Node, Playwright (npm i -g playwright && npx playwright install chromium),
   ffmpeg y python3 con numpy. No es parte de la app: es una herramienta de escritorio.
   Si el CDN de React no esta disponible, TORVICK_VENDOR=<carpeta> con
   react.production.min.js y react-dom.production.min.js los sirve en local.
   ============================================================ */
'use strict';

const path = require('path');
const fs = require('fs');
const { spawn, execFileSync } = require('child_process');

function cargarPlaywright() {
  const rutas = ['playwright', '/opt/node22/lib/node_modules/playwright'];
  for (const r of rutas) { try { return require(r); } catch (e) { /* sigue */ } }
  throw new Error('No encuentro Playwright: npm i -g playwright');
}

function fmtT(s) {
  const m = Math.floor(s / 60), r = s - 60 * m;
  return String(m).padStart(2, '0') + ':' + r.toFixed(1).padStart(4, '0');
}

(async () => {
  const args = process.argv.slice(2);
  const conMusica = args.includes('--con-musica');
  const conVoz = args.includes('--voz');
  // --fluido: desenfoque de movimiento en el 3D (cada cuadro promedia los instantes de medio cuadro; ver tor3d.jsx)
  const fluido = args.includes('--fluido');
  const valor = (op) => { const i = args.indexOf(op); return i >= 0 ? args[i + 1] : null; };
  const conValor = ['--musica', '--tiempos', '--pista', '--solo-guion', '--look', '--obreros', '--muestras', '--nivel-voz', '--escala', '--rehacer'];
  // --obreros N: N paginas graban a la vez, cada una el siguiente tramo libre (el estilo cine es lento)
  // --escala 0.8: cada foto del estilo cine se dibuja a esa escala, corrida una fraccion de pixel; al juntarlas vuelve el detalle
  const escala = +valor('--escala') || 0;
  // --muestras N: cuantas fotos se promedian por cuadro en el estilo cine (cine-luz.jsx)
  const obreros = Math.max(1, +valor('--obreros') || 1), muestras = +valor('--muestras') || (valor('--solo-guion') ? 1 : 0);
  const tema = valor('--musica') ? path.resolve(valor('--musica')) : null;
  const pista = valor('--pista') ? path.resolve(valor('--pista')) : null;
  const soloGuion = valor('--solo-guion') ? path.resolve(valor('--solo-guion')) : null;
  const tiempos = valor('--tiempos') ? valor('--tiempos').split(',').map(Number) : null;
  const [id, dirSalida = 'videos'] = args.filter((a, i) => !a.startsWith('--') && !(i > 0 && conValor.indexOf(args[i - 1]) >= 0));
  if (!id) { console.error('uso: node herramientas/grabar.js <id> [carpeta]'); process.exit(1); }
  const raiz = path.resolve(__dirname, '..');
  const salida = path.resolve(dirSalida);
  fs.mkdirSync(salida, { recursive: true });

  const { chromium } = cargarPlaywright();
  const b = await chromium.launch();
  // si la pagina falla, React desmonta la escena y los cuadros salen vacios: se corta la grabacion
  let errorPagina = null;
  const vendor = process.env.TORVICK_VENDOR;
  const pagina = async (nav) => {
  const p = await nav.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  p.on('pageerror', e => { console.log('error en la pagina:', e.message); if (!errorPagina) errorPagina = e.message; });
  if (vendor) {
    await p.route('**/*', r => {
      const u = r.request().url();
      for (const f of ['react.production.min.js', 'react-dom.production.min.js', 'three.min.js']) {
        if (u.endsWith(f) && fs.existsSync(path.join(vendor, f))) return r.fulfill({ body: fs.readFileSync(path.join(vendor, f)), contentType: 'application/javascript' });
      }
      return r.continue();
    });
  }
  if (fluido) await p.addInitScript(() => { window.TOR3D_MB = { fps: 60, obturador: 0.5, max: 8, px: 2.5, registro: [] }; });
  if (escala) await p.addInitScript((m) => { window.CINE_ESCALA = m; }, escala);
  if (muestras) await p.addInitScript((m) => { window.CINE_MUESTRAS = m; }, muestras);
  return p;
  };
  const p = await pagina(b), primera = p;
  const cuadroNuevo = (p) => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  const abrir = async (durs, p2) => {
    const p = p2 || primera;
    // --look vivo: la prueba del look vivo (luz, postproduccion y camara en rafagas; ver tor3d.jsx)
    await p.goto('file://' + path.join(raiz, 'reels.html') + (valor('--look') ? '?look=' + encodeURIComponent(valor('--look')) : '') + '#' + id + '/render' + (durs ? '/' + durs.join(',') : ''), { timeout: 180000 });
    await p.waitForFunction(() => window.REEL && document.fonts && document.fonts.status === 'loaded', null, { timeout: 60000 });
    await p.evaluate(() => document.fonts.ready);
    await p.evaluate(() => window.REEL.setPlaying(false));
    await p.waitForTimeout(300);
    // con la pagina cargada, el reloj puede dar un ultimo paso despues de la pausa: se espera a que pare
    for (let k = 0; k < 3; k++) await cuadroNuevo(p);
  };
  await abrir(tiempos);
  if (soloGuion) {
    const g = await p.evaluate(() => window.REEL.guion);
    fs.writeFileSync(soloGuion, JSON.stringify(g, null, 1));
    await b.close();
    console.log('guion:', soloGuion, '·', g.length, 'escenas');
    return;
  }

  // doblaje: la voz de cada linea manda la duracion de su escena
  const locutor = path.join(raiz, 'herramientas', 'locutor.py');
  const dirVoz = path.join(salida, id + '-voz');
  let voces = null, durs = null;
  if (conVoz) {
    const g0 = await p.evaluate(() => window.REEL.guion);
    fs.mkdirSync(dirVoz, { recursive: true });
    const fLin = path.join(dirVoz, 'pedido.json');
    fs.writeFileSync(fLin, JSON.stringify(g0.map((e, i) => ({ i: i, texto: e.vo || '' })), null, 1));
    execFileSync('python3', [locutor, 'decir', fLin, dirVoz], { stdio: 'inherit' });
    voces = JSON.parse(fs.readFileSync(path.join(dirVoz, 'lineas.json'), 'utf8'));
    const ultima = g0.length - 1;
    durs = g0.map((e, i) => {
      const v = voces[i] && voces[i].dur ? voces[i].dur : 0;
      // la linea entra 0,2 s despues del corte y deja un respiro antes del siguiente
      return Math.round(Math.max(i === ultima ? 3.5 : 2.0, v + (i === ultima ? 0.6 : 0.55)) * 100) / 100;
    });
    console.log('duraciones con la voz:', durs.join(' '));
    await abrir(durs);
  }
  const total = await p.evaluate(() => window.REEL.total);
  const fps = await p.evaluate(() => window.REEL.fps || 30);
  const n = Math.round(total * fps);
  if (fluido) await p.evaluate((f) => { window.TOR3D_MB.fps = f; }, fps);

  // por tramos: si la maquina se reinicia a mitad de la grabacion, la misma orden sigue
  // desde el ultimo tramo terminado (cada tramo guarda tambien los efectos que marco)
  const mudo = path.join(salida, id + '.mudo.mp4');
  const dirTrozos = path.join(salida, id + '.trozos');
  // con varios obreros los tramos son de 4 s: si la maquina se corta se pierde menos
  const TROZO = fps * (obreros > 1 ? 4 : 10);
  const firma = JSON.stringify(Object.assign({ n, fps, total, tiempos, pista, durs }, fluido ? { fluido: true } : {}, muestras ? { muestras } : {}, escala ? { escala } : {}, obreros > 1 ? { tramo: TROZO } : {}));
  const fFirma = path.join(dirTrozos, 'firma.json');
  if (fs.existsSync(dirTrozos) && (!fs.existsSync(fFirma) || fs.readFileSync(fFirma, 'utf8') !== firma)) {
    fs.rmSync(dirTrozos, { recursive: true, force: true });
  }
  fs.mkdirSync(dirTrozos, { recursive: true });
  fs.writeFileSync(fFirma, firma);
  // --rehacer: los tramos que no cambian salen del video ya grabado, sin volver a comprimir
  const rehacer = valor('--rehacer') ? valor('--rehacer').split(',').map(x => x.split('-').map(Number)) : null;
  const hecho = path.join(salida, id + '-voz.mp4'), fMarca = path.join(dirTrozos, 'partido');
  if (rehacer && !fs.existsSync(fMarca)) {
    const cuantos = Math.ceil(n / TROZO), cortes = Array.from({ length: cuantos - 1 }, (_, k) => (k + 1) * TROZO);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', hecho, '-map', '0:v', '-c', 'copy', '-f', 'segment', '-segment_frames', cortes.join(','), '-reset_timestamps', '1', path.join(dirTrozos, '%04d.mp4')], { stdio: 'inherit' });
    const previos = fs.readFileSync(path.join(salida, id + '-cues.json'), 'utf8');
    for (let c = 0; c < cuantos; c++) {
      const nom = path.join(dirTrozos, String(c).padStart(4, '0')), debe = Math.min(n, (c + 1) * TROZO) - c * TROZO;
      const hay = +execFileSync('ffprobe', ['-v', 'error', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', nom + '.mp4']).toString().trim();
      if (hay < debe && c === cuantos - 1) { fs.rmSync(nom + '.mp4'); continue; }   // el sonido corta los ultimos cuadros al unir: el tramo final se graba otra vez
      if (hay !== debe) throw new Error('el tramo ' + c + ' salio de ' + hay + ' cuadros y debe tener ' + debe + ': grabar el video entero');
      if (rehacer.some(r => r[0] * fps < (c + 1) * TROZO && r[1] * fps > c * TROZO)) fs.rmSync(nom + '.mp4');
      else fs.writeFileSync(nom + '.cues.json', c === 0 ? previos : '[]');
    }
    if (!fs.existsSync(path.join(dirTrozos, '0000.cues.json'))) fs.writeFileSync(path.join(dirTrozos, '0001.cues.json'), previos);
    fs.writeFileSync(fMarca, '1');
  }
  const trozos = [], pendientes = [];
  for (let c = 0; c * TROZO < n; c++) {
    const nom = path.join(dirTrozos, String(c).padStart(4, '0'));
    trozos.push(nom);
    if (!(fs.existsSync(nom + '.mp4') && fs.existsSync(nom + '.cues.json'))) pendientes.push(c);
  }
  if (pendientes.length) console.log(id, 'faltan', pendientes.length, 'de', trozos.length, 'tramos ·', n, 'cuadros');
  // un obrero: su pagina graba el siguiente tramo libre hasta que no queda ninguno
  const obrero = async (p) => {
    while (pendientes.length && !errorPagina) {
      const c = pendientes.shift(), nom = trozos[c], parcial = nom + '.parcial.mp4';
      const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps),
        '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '16', '-preset', 'slow', '-tune', 'animation', parcial],
      { stdio: ['pipe', 'inherit', 'inherit'] });
      for (let i = c * TROZO; i < Math.min(n, (c + 1) * TROZO); i++) {
        await p.evaluate((t) => window.REEL.seek(t), i / fps);
        await cuadroNuevo(p);
        // el primer cuadro del tramo se pide dos veces: si el reloj se movio, vuelve a su lugar
        if (i === c * TROZO) { await p.evaluate((t) => window.REEL.seek(t), i / fps); await cuadroNuevo(p); }
        const buf = await p.screenshot({ clip: { x: 0, y: 0, width: 1080, height: 1920 }, type: 'jpeg', quality: 98 });
        if (errorPagina) {
          ff.stdin.end(); await new Promise(r => ff.on('close', r)); fs.rmSync(parcial, { force: true });
          throw new Error('la pagina fallo cerca del cuadro ' + i + ' (' + (i / fps).toFixed(2) + ' s): ' + errorPagina);
        }
        if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
        if (i % 300 === 0) {
          let extra = '';
          if (fluido) {
            const r = await p.evaluate(() => { const a = window.TOR3D_MB.registro.splice(0); return [a.length, a.reduce((s, x) => s + x, 0)]; });
            extra = ' · desenfoque en ' + r[0] + ' cuadros (' + (r[0] ? (r[1] / r[0]).toFixed(1) : 0) + ' muestras)';
          }
          console.log(id, 'cuadro', i, '/', n + extra);
        }
      }
      ff.stdin.end();
      await new Promise(r => ff.on('close', r));
      // los efectos se marcan mientras se dibuja cada escena
      fs.writeFileSync(nom + '.cues.json', JSON.stringify(await p.evaluate(() => window.REEL.cues())));
      fs.renameSync(parcial, nom + '.mp4');
      console.log(id, 'tramo', c + 1, 'de', trozos.length, 'listo · quedan', pendientes.length);
    }
  };
  // cada obrero de mas va en su propio navegador: un solo proceso de dibujo no usa mas de un par de nucleos
  const extras = [], equipo = [p];
  for (let k = 1; k < Math.min(obreros, pendientes.length); k++) {
    const nav = await chromium.launch(); extras.push(nav); const q = await pagina(nav); await abrir(durs || tiempos, q);
    if (fluido) await q.evaluate((f) => { window.TOR3D_MB.fps = f; }, fps);
    equipo.push(q);
  }
  try { await Promise.all(equipo.map(obrero)); }
  catch (e) { for (const x of extras.concat([b])) await x.close(); throw e; }
  for (const x of extras) await x.close();
  const fLista = path.join(dirTrozos, 'lista.txt');
  fs.writeFileSync(fLista, trozos.map(t => "file '" + t + ".mp4'").join('\n') + '\n');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', fLista, '-c', 'copy', mudo], { stdio: 'inherit' });
  const vistos = {}, cues = [];
  for (const t of trozos) {
    for (const c of JSON.parse(fs.readFileSync(t + '.cues.json', 'utf8'))) {
      const k = c.tipo + '@' + c.t;
      if (!vistos[k]) { vistos[k] = true; cues.push(c); }
    }
  }
  cues.sort((x, y) => x.t - y.t);
  const guion = await p.evaluate(() => window.REEL.guion);
  await b.close();

  // solo suenan las X, los vistos y los efectos que una escena marca a proposito (el "siuuu",
  // la tribuna, un golpe...) y todo lo que lleva su volumen (el estilo cine: motores, pasto, olas);
  // los cambios de escena y la marca solo con --con-musica
  const SUENAN = ['error', 'bien', 'siu', 'publico', 'golpe', 'whoosh', 'campana', 'pop',
    'hipo', 'eructo', 'vomito', 'llanto', 'sirena', 'crunch', 'tos', 'arena', 'viento', 'fuego'];
  const fCues = path.join(salida, id + '-cues.json');
  fs.writeFileSync(fCues, JSON.stringify(cues.filter(c => SUENAN.indexOf(c.tipo) >= 0 || (muestras && c.g != null)), null, 1));
  const fCuesTodos = path.join(salida, id + '.cues-todos.json');
  fs.writeFileSync(fCuesTodos, JSON.stringify(cues, null, 1));
  let acc = 0;
  const lineas = guion.map((e) => {
    const l = '[' + fmtT(acc) + ' - ' + fmtT(acc + e.dur) + ']  ' + e.nombre.toUpperCase() + '\n' + e.vo + '\n';
    acc += e.dur;
    return l;
  });
  fs.writeFileSync(path.join(salida, id + '-guion.txt'),
    'GUION · ' + id + ' · ' + total.toFixed(1) + ' s\n' +
    'Lee cada linea dentro de su tramo; el video ya esta cortado a ese ritmo.\n\n' + lineas.join('\n'));

  const audio = path.join(raiz, 'herramientas', 'audio.py');
  const variantes = pista ? [] : [[id + '.mp4', fCues, ['--sin-musica']]];
  // tu voz grabada (sincronizar.py): va tal cual, con las X y los vistos debajo
  if (pista) variantes.push([id + '-voz.mp4', fCues, ['--sin-musica', '--base', pista].concat(valor('--nivel-voz') ? ['--nivel-voz=' + valor('--nivel-voz'), '--nivel-efectos=' + (Number(valor('--nivel-voz')) + 19)] : [])]);
  if (conMusica) variantes.push([id + '-con-musica.mp4', fCuesTodos, []]);
  if (conVoz) {
    // pista de voz: cada linea 0,2 s despues del comienzo de su escena
    let t = 0;
    const plan = { dur: total, lineas: guion.map((e, i) => { const l = { archivo: voces[i] && voces[i].archivo, t: t + 0.2 }; t += e.dur; return l; }) };
    const fPlan = path.join(dirVoz, 'plan.json');
    fs.writeFileSync(fPlan, JSON.stringify(plan, null, 1));
    const fVoz = path.join(dirVoz, 'voz.wav');
    execFileSync('python3', [locutor, 'pista', fPlan, fVoz], { stdio: 'inherit' });
    variantes.push([id + '-voz.mp4', fCues, ['--base', fVoz, '--nivel-efectos', '4'].concat(tema ? ['--musica', tema] : [])]);
  }
  for (const [nombre, cuesArchivo, extra] of variantes) {
    const wav = path.join(salida, nombre + '.wav');
    execFileSync('python3', [audio, '--dur', String(total), '--cues', cuesArchivo, '--out', wav].concat(extra), { stdio: 'inherit' });
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mudo, '-i', wav, '-c:v', 'copy', '-c:a', 'aac',
      '-b:a', '192k', '-shortest', '-movflags', '+faststart', path.join(salida, nombre)], { stdio: 'inherit' });
    fs.unlinkSync(wav);
  }
  fs.unlinkSync(mudo);
  fs.unlinkSync(fCuesTodos);
  fs.rmSync(dirTrozos, { recursive: true, force: true });
  console.log('listo:', variantes.map(v => path.join(salida, v[0])).join(', '), '·', total.toFixed(1), 's ·', fps, 'fps');
})().catch(e => { console.error(e); process.exit(1); });
