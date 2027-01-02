// node herramientas/tirones.js <id-3d> [toma,toma… | 0-20 (segundos)]   (con nombres mide solo esas tomas, para probar un arreglo)
// Busca tirones en un video cine antes de grabarlo (sin dibujar nada, tarda segundos): en cada toma mide cuanto
// cambia de un cuadro al siguiente el movimiento de cada hueso (cm y grados) y de la camara. Un brazo que nada o
// un pie que corre da hasta unos 13 grados; 20 o mas en un solo cuadro es un salto que se ve.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const id = process.argv[2], raiz = path.join(__dirname, '..'), V = process.env.TORVICK_VENDOR;
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.log('error en la pagina:', e.message));
  if (V) await p.route('**/*', r => { const f = path.join(V, path.basename(new URL(r.request().url()).pathname)); return /^https?:/.test(r.request().url()) && fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: 'application/javascript' }) : r.continue(); });
  await p.goto('file://' + path.join(raiz, 'reels.html') + '#' + id, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(i => (window.CINE_VIDEOS && window.CINE_VIDEOS[i]) || (/marathon/.test(i) && window.MDS), id, { timeout: 90000 });
  const L = await p.evaluate(([i, solo]) => ((window.CINE_VIDEOS || {})[i] || window.MDS).tomas.filter(t => !solo || solo.includes(t.nombre) || solo.includes(t.nombre.replace(/ \d$/, '')) || solo.some(x => /^\d+-\d+$/.test(x) && t.de >= +x.split('-')[0] && t.de < +x.split('-')[1])).map(t => {
    if (t.prepara && !t._lista) { t.prepara(t); t._lista = true; }
    let a = null, bb = null; const mx = {};
    for (let s = t.de + 0.001; s < t.a; s += 1 / 60) {
      const e = t.estado(s, t), q = { 'camara cm': e.cam.p.map(x => x * 100), 'mira cm': e.cam.m.map(x => x * 100) };
      (e.actores || []).slice(0, 2).forEach((ac, n) => { const F = ac.F || (ac.pose && window.CINE.esqueleto(ac.pose)); for (const h in F || {}) { const w = F[h]; if (!w || !w.X) continue; q[n + ' ' + h + ' grados'] = w.X.concat(w.Y).map(x => x * 57.3); if (/mano|pie|cabeza|pelvis/.test(h)) q[n + ' ' + h + ' cm'] = w.o.map(x => x * 100); } });
      if (a && bb) for (const k in q) if (a[k] && bb[k]) { const d = Math.hypot(...q[k].map((x, n) => x - 2 * bb[k][n] + a[k][n])); if (!mx[k] || d > mx[k][0]) mx[k] = [d, s]; }
      a = bb; bb = q;
    }
    const tope = k => /camara|mira/.test(k) ? 4 : /cm/.test(k) ? 6 : 20;
    return [t.nombre, Object.entries(mx).filter(x => x[1][0] > tope(x[0])).sort((x, y) => y[1][0] - x[1][0]).slice(0, 6).map(x => x[0].replace(/ (cm|grados)/, '') + ' ' + x[1][0].toFixed(0) + (/cm/.test(x[0]) ? ' cm' : ' grados') + ' a los ' + x[1][1].toFixed(2) + ' s')];
  }), [id, process.argv[3] && process.argv[3].split(',')]);
  const M = L.filter(l => l[1].length); M.forEach(l => console.log(l[0].padEnd(18), l[1].join(' · ')));
  console.log(M.length ? M.length + ' tomas para mirar de ' + L.length : 'sin tirones en ' + L.length + ' tomas');
  await b.close();
})();
