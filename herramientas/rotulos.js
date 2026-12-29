// node herramientas/rotulos.js <id-3d>
// Busca rotulos, etapas y fichas que le tapan la cabeza a un personaje (sin dibujar nada, tarda segundos): cada
// decima de segundo proyecta las cabezas de la toma en la pantalla y las compara con la caja del rotulo que esta puesto.
// Solo cuentan las cabezas que se ven grandes (mas de 70 px); % es cuanto de la cabeza queda debajo.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const id = process.argv[2], raiz = path.join(__dirname, '..'), V = process.env.TORVICK_VENDOR;
  const b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.log('error en la pagina:', e.message));
  if (V) await p.route('**/*', r => { const f = path.join(V, path.basename(new URL(r.request().url()).pathname)); return /^https?:/.test(r.request().url()) && fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: 'application/javascript' }) : r.continue(); });
  await p.goto('file://' + path.join(raiz, 'reels.html') + '#' + id, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(i => window.CINE_VIDEOS && window.CINE_VIDEOS[i] && window.CINE_VIDEOS[i].hud, id, { timeout: 90000 });
  const L = await p.evaluate(i => {
    const VI = window.CINE_VIDEOS[i], h = VI.hud, C = window.CINE, med = window.PS.medir, cajas = [], sal = {};
    (h.rotulos || []).forEach(q => { const k = q[3] || 1, tx = q[2].replace(/\*/g, ''); cajas.push([q[0] + 0.15, q[1], tx, med(tx, 62 * k) + (102 + 1.2 * tx.length) * k, 268, 272 + 94 * k + 8]); });
    (h.etapas || []).forEach(e => cajas.push([e[0] + 0.15, e[1], 'ETAPA ' + e[2] + ' ' + e[3], med(e[3], e[4] || 56) + 340, 262, 392]));
    (h.fichas || []).forEach(q => { const px = q[5] || 42, y = q[4] || 418; cajas.push([q[0] + 0.15, q[1], q[2], med(q[2], px) + 60, y, y + px + 22]); });
    const res = a => Math.hypot(a[0], a[1], a[2]), sub = (a, b) => a.map((x, n) => x - b[n]), por = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nor = a => { const r = res(a) || 1; return a.map(x => x / r); };
    cajas.forEach(c => {
      for (let s = c[0]; s < c[1] - 0.1; s += 0.1) {
        const t = VI.tomas.find(t => s >= t.de && s < t.a); if (!t) continue;
        if (t.prepara && !t._lista) { t.prepara(t); t._lista = true; }
        const e = t.estado(s, t), k = e.cam, ade = nor(sub(k.m, k.p)); let der = nor(cruz(ade, [0, 1, 0])), arr = cruz(der, ade);
        const ro = (k.rola || 0) * Math.PI / 180, d2 = der.map((x, n) => x * Math.cos(ro) + arr[n] * Math.sin(ro)), a2 = arr.map((x, n) => x * Math.cos(ro) - der[n] * Math.sin(ro)), f = 960 / Math.tan((k.fov || 35) * Math.PI / 360);
        (e.actores || []).forEach(ac => {
          const F = ac.F || (ac.pose && C.esqueleto(ac.pose)); if (!F || !F.cabeza) return;
          const w = F.cabeza, m = w.o.map((x, n) => x + 0.10 * w.Y[n]), v = sub(m, k.p), z = por(v, ade); if (z < 0.2) return;
          const x = 540 + f * por(v, d2) / z, y = 960 - f * por(v, a2) / z, r = 0.13 * f / z; if (2 * r < 70 || y + r < 0) return;
          const ix = Math.min(x + r * 0.75, 540 + c[3] / 2) - Math.max(x - r * 0.75, 540 - c[3] / 2), iy = Math.min(y + r, c[5]) - Math.max(y - r, c[4]);
          if (ix > 0 && iy > 0) { const q = Math.min(1, ix / (1.5 * r)) * iy / (2 * r); (sal[c[2]] = sal[c[2]] || { toma: t.nombre, n: 0, max: 0, en: 0 }).n++; if (q > sal[c[2]].max) { sal[c[2]].max = q; sal[c[2]].en = s; sal[c[2]].toma = t.nombre; } }
        });
      }
    });
    return Object.entries(sal).filter(x => x[1].max > 0.12);
  }, id);
  L.forEach(x => console.log(x[0].padEnd(28), 'toma ' + x[1].toma + ' · tapa el ' + Math.round(100 * x[1].max) + ' % a los ' + x[1].en.toFixed(1) + ' s (' + (x[1].n / 10).toFixed(1) + ' s)'));
  if (!L.length) console.log('ningun rotulo tapa una cabeza');
  await b.close();
})();
