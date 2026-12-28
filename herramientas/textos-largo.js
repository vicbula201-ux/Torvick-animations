/* ============================================================
   textos-largo.js — busca textos mal puestos en un largo, antes de exportar

       node herramientas/textos-largo.js <id> [desde hasta]      segundos; sin rango, todo el video

   Recorre largo.html#<id>/render cada 0,2 s y avisa de:
     - CORTADO   un texto que el borde del cuadro corta (la tarjeta de la cara se escondio y corrio la escena,
                 un zoom que se pasa de largo...)
     - ENCIMA    dos textos que se tapan
     - CORTO     un texto que se ve menos de 1,3 s: no se alcanza a leer
   Son pistas para mirar con una foto, no errores seguros: un contador cambia de numero a cada rato y un
   letrero que cruza la calle pasa por el borde a proposito. Los numeros sueltos no se cuentan en CORTO.
   ============================================================ */
'use strict';

const fs = require('fs');
const path = require('path');

function cargarPlaywright() {
  const rutas = ['playwright', '/opt/node22/lib/node_modules/playwright'];
  for (const r of rutas) { try { return require(r); } catch (e) { /* sigue */ } }
  throw new Error('No encuentro Playwright: npm i -g playwright');
}

const PASO = 0.2, PAGINAS = 4, MIN_LEER = 1.3;
const mmss = (t) => Math.floor(t / 60) + ':' + (t % 60).toFixed(1).padStart(4, '0');

// corre dentro de la pagina: los textos que se ven en el segundo t
async function mirar(t) {
  await window.LARGO.seek(t);
  const W = 1920, H = 1080, vistos = [], fuera = [], opacas = new Map();
  const opacidad = (e) => {
    if (!e || e === document.body) return 1;
    if (opacas.has(e)) return opacas.get(e);
    const c = getComputedStyle(e), borroso = /blur\(([\d.]+)px\)/.exec(c.filter);
    let o = c.display === 'none' || c.visibility === 'hidden' || (borroso && +borroso[1] > 4) ? 0 : +c.opacity;
    o *= opacidad(e.parentElement); opacas.set(e, o); return o;
  };
  const bloque = (e) => {   // el rotulo o titulo entero al que pertenece la palabra
    let x = e;
    for (let k = 0; k < 12 && x.parentElement; k++) {
      if (getComputedStyle(x).position === 'absolute' || x.tagName === 'svg' || x.tagName === 'text') return x;
      x = x.parentElement;
    }
    return x;
  };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const n = w.currentNode, s = n.textContent.trim(), padre = n.parentElement;
    if (s.length < 2 || !padre || /SCRIPT|STYLE/.test(padre.tagName) || opacidad(padre) < 0.6) continue;
    const g = document.createRange(); g.selectNodeContents(n);
    const r = g.getBoundingClientRect();
    if (r.width < 12 || r.height < 12 || r.right <= 0 || r.left >= W || r.bottom <= 0 || r.top >= H) continue;
    const vx = (Math.min(W, r.right) - Math.max(0, r.left)) / r.width, vy = (Math.min(H, r.bottom) - Math.max(0, r.top)) / r.height;
    if ((vx < 0.97 && vx > 0.03) || (vy < 0.8 && vy > 0.2)) fuera.push('CORTADO ' + s.slice(0, 40));
    const b = bloque(padre);
    vistos.push({ s, r, b, todo: (b.innerText || b.textContent || s).replace(/\s+/g, ' ').trim().slice(0, 60) });
  }
  for (let i = 0; i < vistos.length; i++) {
    for (let j = i + 1; j < vistos.length; j++) {
      const a = vistos[i], c = vistos[j];
      if (a.b === c.b || a.b.contains(c.b) || c.b.contains(a.b)) continue;
      const x = Math.min(a.r.right, c.r.right) - Math.max(a.r.left, c.r.left), y = Math.min(a.r.bottom, c.r.bottom) - Math.max(a.r.top, c.r.top);
      if (x > 4 && y > 4 && x * y / Math.min(a.r.width * a.r.height, c.r.width * c.r.height) > 0.22) fuera.push('ENCIMA  ' + a.s.slice(0, 28) + ' / ' + c.s.slice(0, 28));
    }
  }
  return { fuera: [...new Set(fuera)], textos: [...new Set(vistos.map((v) => v.todo))] };
}

// junta los segundos seguidos en que se repite lo mismo
function rachas(tiempos, listas) {
  const abiertas = new Map(), todas = [];
  tiempos.forEach((t, i) => listas[i].forEach((k) => {
    const e = abiertas.get(k);
    if (e && t - e.z < PASO * 1.6) e.z = t;
    else { const n = { k, a: t, z: t }; abiertas.set(k, n); todas.push(n); }
  }));
  return todas;
}

(async () => {
  const id = process.argv[2];
  if (!id) { console.error('uso: node herramientas/textos-largo.js <id> [desde hasta]'); process.exit(1); }
  const raiz = path.resolve(__dirname, '..'), vendor = process.env.TORVICK_VENDOR;
  const b = await cargarPlaywright().chromium.launch();
  const abrir = async () => {
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
    if (vendor) {
      await p.route('**/*', (r) => {
        const u = r.request().url();
        for (const f of ['react.production.min.js', 'react-dom.production.min.js']) {
          if (u.endsWith(f)) return r.fulfill({ body: fs.readFileSync(path.join(vendor, f)), contentType: 'application/javascript' });
        }
        return r.continue();
      });
    }
    await p.goto('file://' + path.join(raiz, 'largo.html') + '#' + id + '/render');
    await p.waitForFunction(() => window.LARGO, null, { timeout: 60000 });
    return p;
  };
  const pags = await Promise.all(Array.from({ length: PAGINAS }, abrir));
  const total = await pags[0].evaluate(() => window.LARGO.total);
  const desde = +(process.argv[3] || 0), hasta = Math.min(total, +(process.argv[4] || total));
  const tiempos = []; for (let t = desde; t < hasta; t += PASO) tiempos.push(t);
  const res = new Array(tiempos.length); let sig = 0;
  await Promise.all(pags.map(async (p) => { while (sig < tiempos.length) { const i = sig++; res[i] = await p.evaluate(mirar, tiempos[i]); } }));
  await b.close();

  const avisos = rachas(tiempos, res.map((r) => r.fuera)).filter((e) => e.z > e.a);
  rachas(tiempos, res.map((r) => r.textos)).forEach((e) => {
    const dura = e.z - e.a + PASO, entero = e.a > desde + PASO && e.z < hasta - 2 * PASO;
    if (entero && dura < MIN_LEER && !/^[\d\s.,:%+−-]+$/.test(e.k)) avisos.push({ a: e.a, z: e.z, k: 'CORTO   ' + e.k + ' (' + dura.toFixed(1) + ' s)' });
  });
  avisos.sort((x, y) => x.a - y.a).forEach((e) => console.log(mmss(e.a), '-', mmss(e.z), ' ', e.k));
  console.log(tiempos.length + ' cuadros mirados · ' + avisos.length + ' para revisar');
})().catch((e) => { console.error(e); process.exit(1); });
