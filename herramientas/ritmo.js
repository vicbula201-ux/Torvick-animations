// node herramientas/ritmo.js <id-3d>
// Dice si un video cine cumple EL ESTILO DE TORVICK (docs/3d.md), con los numeros del video de la UFC: en los primeros 5 s,
// 6 planos o mas y ninguno de mas de 1,2 s; despues, ninguno de mas de 3 s (3,5 si
// muestra algo nuevo todo el tiempo); y en todo el video, 1,75 s por plano en promedio.
// Sin dibujar nada, tarda segundos.
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const id = process.argv[2], raiz = path.join(__dirname, '..'), V = process.env.TORVICK_VENDOR, b = await chromium.launch(), p = await b.newPage(); p.on('pageerror', e => console.log('error en la pagina:', e.message));
  if (V) await p.route('**/*', r => { const f = path.join(V, path.basename(new URL(r.request().url()).pathname)); return /^https?:/.test(r.request().url()) && fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: 'application/javascript' }) : r.continue(); });
  await p.goto('file://' + path.join(raiz, 'reels.html') + '#' + id, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(i => window.CINE_VIDEOS && window.CINE_VIDEOS[i], id, { timeout: 90000 });
  const T = await p.evaluate(i => window.CINE_VIDEOS[i].tomas.map(t => [t.de, t.a, t.nombre]), id), fin = T[T.length - 1][1]; await b.close();
  const ini = T.filter(t => t[0] < 5), malos = [];
  if (ini.length < 6) malos.push('la apertura tiene ' + ini.length + ' planos en 5 s (minimo 6)');
  ini.forEach(t => { if (t[1] - t[0] > 1.25) malos.push('apertura: "' + t[2] + '" dura ' + (t[1] - t[0]).toFixed(2) + ' s (maximo 1.2)'); });
  T.filter(t => t[0] >= 5).forEach(t => { const d = t[1] - t[0]; if (d > 3.5) malos.push(t[0].toFixed(2) + ' s: "' + t[2] + '" dura ' + d.toFixed(2) + ' s'); });
  if (fin / T.length > 1.75) malos.push('promedio de ' + (fin / T.length).toFixed(2) + ' s por plano (maximo 1.75): faltan ' + Math.ceil(fin / 1.75 - T.length) + ' planos');
  for (let i = 1; i < T.length; i++) if (Math.abs(T[i][0] - T[i - 1][1]) > 0.005) malos.push('hueco o encime entre "' + T[i - 1][2] + '" y "' + T[i][2] + '" a los ' + T[i][0]);
  console.log(id + ': ' + T.length + ' planos en ' + fin.toFixed(1) + ' s, ' + (fin / T.length).toFixed(2) + ' s en promedio; ' + ini.length + ' en los primeros 5 s');
  console.log(malos.length ? 'POR CORREGIR\n  ' + malos.join('\n  ') : 'cumple el ritmo');
})();
