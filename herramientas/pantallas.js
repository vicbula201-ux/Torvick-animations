/* Saca las pantallas de la tienda y las deja como data URI en un .js, para mostrarlas dentro de una escena 3D
   (bajo file:// el navegador no deja usar un .jpg suelto como textura).
     node herramientas/pantallas.js siete-errores-img.js
   Guarda window.PANTALLAS = { movil, inicio, portada, hoja1, hoja2 }. La cuenta regresiva se esconde: en el video quedaria vieja.
   movil: la pagina de los 7 errores en un celular (390 de ancho), alta, para deslizarla. inicio: la portada del sitio en computador. */
const fs = require('fs'), path = require('path'), RAIZ = path.join(__dirname, '..'), { chromium } = require('playwright');
(async () => {
  const sale = path.resolve(process.argv[2] || 'siete-errores-img.js'), b = await chromium.launch(), T = 'file://' + RAIZ + '/tienda/';
  const pagina = async (url, w, h, dsf, alto) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dsf, isMobile: w < 500, hasTouch: w < 500, reducedMotion: 'reduce' }), p = await c.newPage();
    await p.goto(T + url); await p.waitForTimeout(1200);
    await p.evaluate(async (tope) => { document.querySelectorAll('*').forEach(e => { if (/TERMINA EN/i.test(e.textContent) && e.children.length && e.textContent.length < 120) e.style.display = 'none'; }); for (let y = 0; y < tope; y += 300) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 40)); } window.scrollTo(0, 0); }, alto || 0);
    await p.waitForTimeout(400); const r = await p.screenshot({ clip: { x: 0, y: 0, width: w, height: alto || h }, fullPage: !!alto }); await c.close(); return r.toString('base64');
  };
  const lee = f => fs.readFileSync(path.join(RAIZ, 'tienda/img/errores', f)).toString('base64');
  const [movil, inicio] = await Promise.all([pagina('7-errores.html', 390, 844, 1.9, 2150), pagina('index.html', 1280, 800, 1.2)]);
  const p = await b.newPage(), L = { movil: ['png', movil, 741, 0.80], inicio: ['png', inicio, 1536, 0.82], portada: ['jpeg', lee('portada.jpg'), 520, 0.9], hoja1: ['jpeg', lee('borrosa-19.jpg'), 380, 0.7], hoja2: ['jpeg', lee('borrosa-05.jpg'), 380, 0.7] }, o = {};
  for (const n in L) o[n] = await p.evaluate(async ([t, d, w, q]) => { const i = new Image(); i.src = 'data:image/' + t + ';base64,' + d; await i.decode(); const c = document.createElement('canvas'); c.width = w; c.height = Math.round(i.height * w / i.width); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, c.width, c.height); return { w: c.width, h: c.height, src: c.toDataURL('image/webp', q) }; }, L[n]);
  await b.close();
  fs.writeFileSync(sale, '/* generado por herramientas/pantallas.js: las pantallas de la tienda para usarlas en 3D. No editar a mano. */\nwindow.PANTALLAS = ' + JSON.stringify(o) + ';\n');
  for (const n in o) console.log(n, o[n].w + 'x' + o[n].h, Math.round(o[n].src.length / 1024) + ' KB');
})();
