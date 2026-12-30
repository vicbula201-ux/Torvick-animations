/* Tor en tres etapas: boceto, modelo 3D y animacion. Se desliza (el mando o el propio dibujo) y una linea va
   convirtiendo una etapa en la otra; en la ultima, Tor corre. Uso: <div class="etapas" data-etapas></div> + etapas.css.
   Las tiras son de 7x2 cuadros de 408x648 (un ciclo de carrera de 2/3 de segundo). */
(function () {
  var W = 408, H = 648, N = 14, CICLO = 2 / 3, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function arma(caja) {
    caja.innerHTML = '<div class="piso"></div><canvas class="escena" role="img" aria-label="Tor pasa de boceto a modelo 3D y a animación"></canvas>' +
      '<div class="mando"><p class="guia">Desliza y mira cómo nace Tor</p><input type="range" min="0" max="200" value="0" aria-label="Desliza para ver cómo nace Tor">' +
      '<div class="pasos-t"><button type="button">Boceto</button><button type="button">Modelo 3D</button><button type="button">Animación</button></div></div>';
    var cv = caja.querySelector('canvas'), g = cv.getContext('2d'), r = caja.querySelector('input'), bs = [].slice.call(caja.querySelectorAll('button'));
    var im = {}, p = 0, meta = null, corre = 0, paso = 0, antes = 0, visible = false, listo = false, tocado = false, solo = false, pide = 0;
    function pon(v) { p = Math.max(0, Math.min(2, v)); r.value = Math.round(p * 100); var k = Math.round(p); bs.forEach(function (b, i) { b.setAttribute('aria-pressed', i === k); }); r.setAttribute('aria-valuetext', bs[k].textContent); despierta(); }
    function mia() { tocado = true; meta = null; }
    r.addEventListener('input', function () { mia(); pon(r.value / 100); });
    bs.forEach(function (b, i) { b.addEventListener('click', function () { tocado = true; if (quieto) pon(i); else { meta = i; despierta(); } }); });
    var x0 = null, p0 = 0;
    cv.addEventListener('pointerdown', function (e) { x0 = e.clientX; p0 = p; mia(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
    cv.addEventListener('pointermove', function (e) { if (x0 !== null) pon(p0 + (e.clientX - x0) / cv.clientWidth * 2.4); });
    ['pointerup', 'pointercancel'].forEach(function (n) { cv.addEventListener(n, function () { x0 = null; }); });
    function mide() { var d = Math.min(2, devicePixelRatio || 1); cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; }
    function capa(n, q, x, y, a, h, de, hasta) {
      if (hasta <= de) return; var i = im[n], w = n === 'boceto' ? i.width : W, z = n === 'boceto' ? i.height : H, sx = n === 'boceto' ? 0 : q % 7 * W, sy = n === 'boceto' ? 0 : Math.floor(q / 7) * H;
      g.drawImage(i, sx + de * w, sy, (hasta - de) * w, z, x + de * a, y, (hasta - de) * a, h);
    }
    function dibuja() {
      var w = cv.width, h = cv.height, d = w / cv.clientWidth, alto = h * 0.97, ancho = alto * W / H, x = (w - ancho) / 2, y = h - alto, q = p > 1 ? Math.floor(paso / CICLO * N) % N : 0;
      g.clearRect(0, 0, w, h);
      // las lineas del piso corren con el
      g.strokeStyle = '#FFFCF6'; g.lineWidth = 5 * d; g.lineCap = 'round';
      [[0.955, 150, 0.0], [0.87, 105, 0.4]].forEach(function (l) { g.setLineDash([l[1] * d, l[1] * 0.8 * d]); g.lineDashOffset = (paso * 330 * (l[0] > 0.9 ? 1 : 0.75) + l[2] * 200) * d; g.beginPath(); g.moveTo(0, h * l[0]); g.lineTo(w, h * l[0]); g.stroke(); }); g.setLineDash([]);
      var k = Math.min(1, Math.floor(p)), f = p - k, u = -0.02 + f * 1.04, a = k ? 'malla' : 'boceto', b = k ? 'final' : 'malla', c = Math.max(0, Math.min(1, u));
      capa(b, q, x, y, ancho, alto, 0, c); capa(a, q, x, y, ancho, alto, c, 1);
      if (f > 0.004 && f < 0.996) { var X = x + c * ancho; g.strokeStyle = '#FFD400'; g.lineWidth = 4 * d; g.beginPath(); g.moveTo(X, y + alto * 0.02); g.lineTo(X, h * 0.985); g.stroke(); }
    }
    function cuadro(t) {
      pide = 0; if (!visible || !listo) { antes = 0; return; }
      var dt = antes ? Math.min(0.05, (t - antes) / 1000) : 0; antes = t;
      if (meta !== null) { var s = dt * 1.05, m = meta; if (Math.abs(m - p) <= s) { meta = null; pon(m); } else pon(p + (m > p ? s : -s)); }
      corre = quieto ? 0 : Math.max(0, Math.min(1, (p - 1) * 1.4)); paso = p > 1 ? paso + dt * corre : 0;
      dibuja(); if (meta !== null || corre > 0) despierta(); else antes = 0;
    }
    function despierta() { if (!pide) pide = requestAnimationFrame(cuadro); }
    function arranca() { if (!listo || !visible) return; despierta(); if (!solo && !tocado) { solo = true; if (quieto) pon(2); else setTimeout(function () { if (!tocado) { meta = 2; despierta(); } }, 700); } }
    function carga() { var falta = 3; ['boceto', 'malla', 'final'].forEach(function (n) { var i = new Image(); i.onload = function () { im[n] = i; if (!--falta) { listo = true; mide(); arranca(); } }; i.src = 'img/ts/ciclo-' + n + '.webp'; }); }
    addEventListener('resize', function () { if (listo) { mide(); despierta(); } });
    pon(0);
    if (!('IntersectionObserver' in window)) { visible = true; carga(); return; }
    var cerca = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { cerca.disconnect(); carga(); } }, { rootMargin: '600px' }); cerca.observe(caja);
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; arranca(); }, { threshold: 0.35 }).observe(cv);
  }
  [].forEach.call(document.querySelectorAll('[data-etapas]'), arma);
})();
