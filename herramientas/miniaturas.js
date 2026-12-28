/* ============================================================
   miniaturas.js — guarda las miniaturas de YouTube de un video largo

       node herramientas/miniaturas.js <id> [--salida videos]

   Abre miniaturas.html (largos/<id>/miniaturas.jsx) y deja un JPG de 1920x1080
   por miniatura, de menos de 2 MB (el limite de YouTube), y una hoja chica con
   todas a 320 px para ver si se leen en el celular.
   ============================================================ */
'use strict';
const path = require('path');
const fs = require('fs');
const { execFileSync } = require('child_process');
let pw; try { pw = require('playwright'); } catch (e) { pw = require('/opt/node22/lib/node_modules/playwright'); }

(async () => {
  const a = process.argv.slice(2), id = a[0], k = a.indexOf('--salida');
  if (!id) { console.error('uso: node herramientas/miniaturas.js <id> [--salida carpeta]'); process.exit(1); }
  const raiz = path.resolve(__dirname, '..'), salida = path.resolve(k > 0 ? a[k + 1] : 'videos'), vendor = process.env.TORVICK_VENDOR;
  fs.mkdirSync(salida, { recursive: true });
  const b = await pw.chromium.launch();
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', (e) => console.log('error en la pagina:', e.message));
  if (vendor) await p.route('**/*.production.min.js', (r) => r.fulfill({ body: fs.readFileSync(path.join(vendor, path.basename(r.request().url()))), contentType: 'application/javascript' }));
  const hechas = [];
  for (let n = 1, total = 1; n <= total; n++) {
    await p.goto('file://' + path.join(raiz, 'miniaturas.html') + '?id=' + id + '&n=' + n);
    total = await p.evaluate(() => window.TOTAL);
    await p.evaluate(async () => { await document.fonts.load("100px 'Archivo Black'"); await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode())); });
    await p.waitForTimeout(150);
    const f = path.join(salida, id + '-miniatura-' + n + '-' + (await p.evaluate(() => window.NOMBRE)) + '.jpg');
    for (let q = 94; q >= 70; q -= 4) { await p.screenshot({ path: f, type: 'jpeg', quality: q, clip: { x: 0, y: 0, width: 1920, height: 1080 } }); if (fs.statSync(f).size < 1.95e6) break; }
    hechas.push(f);
    console.log(f, Math.round(fs.statSync(f).size / 1024) + ' KB', await p.evaluate(() => document.fonts.check("100px 'Archivo Black'") ? '' : 'SIN la letra Archivo Black'));
  }
  await b.close();
  const ent = []; hechas.forEach((f) => ent.push('-i', f));
  execFileSync('ffmpeg', ['-v', 'error', '-y', ...ent, '-filter_complex', hechas.map((f, i) => '[' + i + ']scale=320:-1[a' + i + ']').join(';') + ';' + hechas.map((f, i) => '[a' + i + ']').join('') + 'hstack=' + hechas.length, '-frames:v', '1', '-update', '1', path.join(salida, id + '-miniaturas-chicas.jpg')]);
})().catch((e) => { console.error(e); process.exit(1); });
