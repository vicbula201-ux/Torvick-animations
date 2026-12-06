// armar.cjs: escribe index.html, la composicion HyperFrames de "7 tipos en el gimnasio".
//   node armar.cjs
// El plato 3D es el motor de Tor (assets/motor, copiado con ../capas/copiar-motor.sh) que dibuja el cuadro de cada
// segundo cuando HyperFrames manda 'hf-seek'. Encima, las capas 2D en HTML con una linea de tiempo GSAP: el rotulo
// del gancho, la etiqueta de cada tipo, los numeros grandes y los subtitulos palabra por palabra (los datos salen de
// ../capas/capas-7-tipos.json, los mismos que usa la version Remotion). Cada capa esta escrita en el HTML con su
// id, su data-start y su data-duration (el contrato de HyperFrames); el desenfoque de movimiento de HyperFrames
// (data-motion-blur) suaviza lo que se mueve de las capas.
const fs = require('fs');
const path = require('path');

const AQUI = __dirname;
const C = JSON.parse(fs.readFileSync(path.join(AQUI, '../capas/capas-7-tipos.json'), 'utf8'));
const COL = C.colores;
const r3 = (v) => Math.round(v * 1000) / 1000;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const TOTAL = C.total;

const SCRIPTS = ['motor', 'primitivas', 'cuerpo', 'perfil', 'frente', 'equipo', 'tor', 'novia', 'nutricion', 'muebles',
  'marca', 'reel', 'plantillas', 'vivo', 'three.min', 'tor3d', 'escena3d', 'plano', 'plantilla', 'voces/siete-tipos', 'siete-tipos'];

// las fuentes, de ../capas/fuentes/fuentes.css con la ruta de assets/fonts
const fuentes = fs.readFileSync(path.join(AQUI, '../capas/fuentes/fuentes.css'), 'utf8')
  .replace(/url\(([^)]+)\)/g, (m, f) => "url('assets/fonts/" + f.replace(/['"]/g, '') + "')");

/* ---------- rotulos (el del gancho y las 8 etiquetas) ---------- */
function partes(texto) {
  const out = [];
  texto.split(/(\*[^*]+\*)/).forEach((t) => {
    if (!t) return;
    const clave = /^\*/.test(t);
    t.replace(/\*/g, '').split(/(\s+)/).forEach((w) => { if (w.trim()) out.push({ w, clave }); });
  });
  return out;
}
const rotulos = [];
rotulos.push({ id: 'rot', texto: C.rotulo.texto, y: C.rotulo.y, s: C.rotulo.s, desde: C.rotulo.desde, sale: C.rotulo.sale, entrada: 'abre' });
C.etiquetas.forEach((e) => rotulos.push({ id: 'e' + e.j, texto: e.texto, y: C.yEtiqueta, s: 0.92, desde: e.desde, sale: e.sale, entrada: 'latigo' }));
rotulos.forEach((r) => { r.ini = r3(r.desde); r.dur = r3(r.sale + 0.42 - r.desde); });

function htmlRotulo(r, pista) {
  const px = r3(62 * r.s), H = r3(94 * r.s);
  const ws = partes(r.texto).map((p, i) =>
    `<span class="rw${p.clave ? ' clave' : ''}" id="${r.id}-w${i}">${esc(p.w)}</span>`).join(' ');
  return `      <div id="${r.id}" class="clip capa fila" style="top:${r.y}px" data-start="${r.ini}" data-duration="${r.dur}" data-track-index="${pista}" data-s="${r.s}">
        <div class="rot" id="${r.id}-in" style="height:${H}px;font-size:${px}px">
          <svg class="rot-svg" id="${r.id}-svg" aria-hidden="true"><path class="rot-sombra" id="${r.id}-sombra" fill="${COL.amarillo}"/><path class="rot-caja" fill="${COL.INK}" stroke="#ffffff"/></svg>
          <div class="rot-txt">${ws}</div>
        </div>
      </div>`;
}

/* ---------- numeros grandes ---------- */
const grandes = C.grandes.map((g, i) => {
  const o = { id: 'g' + i, g, ini: r3(g.desde), dur: r3(g.hasta + 0.32 - g.desde) };
  if (g.cuenta) {
    const c = g.cuenta;
    o.valores = [];
    for (let n = c.de; n <= c.a; n++) {
      // el segundo en que aparece n (la misma cuenta que el video: de + floor((a - de + 0.999) * k^pot))
      const kn = n === c.de ? 0 : Math.pow((n - c.de) / (c.a - c.de + 0.999), 1 / c.pot);
      o.valores.push({ n, t: r3(c.desde + kn * (c.hasta - c.desde)) });
    }
  }
  return o;
});
function htmlGrande(o, pista) {
  const g = o.g, color = COL[g.color] || COL.amarillo;
  const txt = g.cuenta ? g.texto.replace('{n}', String(g.cuenta.de)) : g.texto;
  const top = r3(C.yGrande - g.px * 0.86);
  return `      <div id="${o.id}" class="clip capa fila" style="top:${top}px" data-start="${o.ini}" data-duration="${o.dur}" data-track-index="${pista}">
        <div class="g-in" id="${o.id}-in"><div class="g-pulso" id="${o.id}-p" style="font-size:${g.px}px;--color:${color}">${
          g.cuenta ? '<span class="g-txt" id="' + o.id + '-txt" data-plantilla="' + esc(g.texto) + '">' + esc(txt) + '</span>' : '<span class="g-txt">' + esc(txt) + '</span>'
        }</div></div>
      </div>`;
}

/* ---------- subtitulos ---------- */
let finPrev = 0;
const subs = C.subtitulos.map((q, i) => {
  const ini = r3(Math.max(q.t0 - 0.04, finPrev));
  const fin = r3(q.t1);
  finPrev = fin;
  return { id: 's' + i, q, ini, dur: r3(fin - ini) };
});
function htmlSub(o, pista) {
  const ws = o.q.palabras.map((w, i) => {
    const base = w.color ? COL[w.color] : '#ffffff';
    return `<span class="sw" id="${o.id}-w${i}"><span class="swi" id="${o.id}-wi${i}" style="color:${base}">${esc(w.texto)}</span></span>`;
  }).join(' ');
  return `      <div id="${o.id}" class="clip capa sub" data-start="${o.ini}" data-duration="${o.dur}" data-track-index="${pista}"><div class="sub-in" id="${o.id}-in">${ws}</div></div>`;
}

/* ---------- la linea de tiempo (GSAP), escrita con los tiempos ya calculados ---------- */
const L = [];
const T = (v) => r3(v);
rotulos.forEach((r) => {
  const n = partes(r.texto).length, a = r.desde;
  const sh = r3(10 * r.s);
  if (r.entrada === 'abre') {
    // la caja se abre de izquierda a derecha con cola larga, las palabras entran desenfocadas una tras otra
    L.push(`tl.fromTo('#${r.id}-in', { clipPath: 'inset(-30px 100% -40px -10px)' }, { clipPath: 'inset(-30px -80px -40px -10px)', duration: 0.62, ease: 'power4.out' }, ${T(a)});`);
    L.push(`tl.fromTo('#${r.id}-in', { y: 18, scale: 0.94 }, { y: 0, scale: 1, duration: 0.7, ease: 'expo.out' }, ${T(a)});`);
  } else {
    // latigo: entra desde la izquierda rapido y se asienta (el desenfoque de movimiento hace la estela)
    L.push(`tl.fromTo('#${r.id}-in', { x: -260, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: 'expo.out' }, ${T(a)});`);
    L.push(`tl.fromTo('#${r.id}-in', { clipPath: 'inset(-30px 100% -40px -10px)' }, { clipPath: 'inset(-30px -80px -40px -10px)', duration: 0.42, ease: 'power3.out' }, ${T(a)});`);
  }
  for (let i = 0; i < n; i++) {
    L.push(`tl.fromTo('#${r.id}-w${i}', { opacity: 0, filter: 'blur(6px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.14, ease: 'power2.out' }, ${T(a + 0.1 + i * 0.067)});`);
  }
  L.push(`tl.fromTo('#${r.id}-sombra', { x: 0, y: 0, opacity: 0 }, { x: ${sh}, y: ${sh}, opacity: 1, duration: 0.5, ease: 'back.out(2.2)' }, ${T(a + 0.16)});`);
  // salida: un solo movimiento, mas corta que la entrada
  L.push(`tl.to('#${r.id}-in', { y: -40, opacity: 0, filter: 'blur(6px)', duration: 0.3, ease: 'power3.in' }, ${T(r.sale)});`);
});
grandes.forEach((o) => {
  const g = o.g, a = g.desde;
  L.push(`tl.fromTo('#${o.id}-in', { opacity: 0 }, { opacity: 1, duration: 0.12, ease: 'power1.out' }, ${T(a)});`);
  L.push(`tl.fromTo('#${o.id}-in', { scale: 0.35, y: 90, rotation: -7 }, { scale: 1, y: 0, rotation: 0, duration: 0.75, ease: 'elastic.out(1, 0.55)' }, ${T(a)});`);
  if (o.valores) {
    // un golpecito de escala cada vez que cambia el numero: base en 1, cada golpe dura hasta el siguiente (sin pisarse)
    L.push(`tl.set('#${o.id}-p', { scale: 1 }, 0);`);
    const vs = o.valores.slice(1);
    vs.forEach((v, k) => {
      const dur = r3(Math.min(0.2, vs[k + 1] ? vs[k + 1].t - v.t : 0.2));
      if (dur < 0.017) return;
      L.push(`tl.fromTo('#${o.id}-p', { scale: 1.12 }, { scale: 1, duration: ${dur}, ease: 'power2.out', immediateRender: false }, ${T(v.t)});`);
    });
    const c = g.cuenta;
    if (c.colorAlFinal) L.push(`tl.set('#${o.id}-p', { '--color': '${COL[c.colorAlFinal]}' }, ${T(o.valores[o.valores.length - 1].t)});`);
  }
  L.push(`tl.to('#${o.id}-in', { y: -70, scale: 0.75, opacity: 0, filter: 'blur(6px)', duration: 0.26, ease: 'power3.in' }, ${T(g.hasta)});`);
});
subs.forEach((o) => {
  const ps = o.q.palabras;
  ps.forEach((w, i) => {
    const t0 = Math.max(o.ini, w.t - 0.03);
    const act = w.color ? COL[w.color] : COL.amarillo, base = w.color ? COL[w.color] : '#ffffff';
    L.push(`tl.fromTo('#${o.id}-w${i}', { opacity: 0, filter: 'blur(6px)' }, { opacity: 1, filter: 'blur(0px)', duration: 0.12, ease: 'power2.out' }, ${T(t0)});`);
    L.push(`tl.fromTo('#${o.id}-w${i}', { scale: 0.5, y: 26 }, { scale: 1, y: 0, duration: 0.34, ease: 'back.out(2.4)' }, ${T(t0)});`);
    // la palabra que suena: crece y se pinta; vuelve cuando suena la siguiente
    const sig = ps[i + 1];
    L.push(`tl.fromTo('#${o.id}-wi${i}', { scale: 1, y: 0, color: '${base}' }, { scale: 1.1, y: -6, color: '${act}', duration: ${r3(Math.min(0.14, sig ? sig.t - Math.max(o.ini + 0.02, w.t) : 0.14))}, ease: 'power3.out' }, ${T(Math.max(o.ini, w.t - 0.02))});`);
    if (sig) L.push(`tl.to('#${o.id}-wi${i}', { scale: 1, y: 0, color: '${base}', duration: 0.16, ease: 'power2.out' }, ${T(sig.t - 0.02)});`);
  });
});

/* ---------- la cuenta de los numeros (texto en funcion del segundo, desde hf-seek) ---------- */
const cuentas = grandes.filter((o) => o.valores).map((o) => ({ id: o.id + '-txt', plantilla: o.g.texto, valores: o.valores.map((v) => [v.n, v.t]) }));

const html = `<!doctype html>
<!-- generado por armar.cjs (node armar.cjs); no editar a mano -->
<html lang="es" data-resolution="portrait">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <style>
${fuentes}
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: #ffffff; }
      #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #ffffff; }
      #plato { position: absolute; inset: 0; }
      .capa { position: absolute; left: 0; width: 1080px; pointer-events: none; }
      .fila { display: flex; justify-content: center; }
      /* rotulo negro con punta: Barlow Semi Condensed 800, la palabra clave en amarillo, sombra dura amarilla */
      .rot { position: relative; display: flex; align-items: center; font-family: 'Barlow Semi Condensed', sans-serif;
             font-weight: 800; color: #ffffff; white-space: nowrap; letter-spacing: 0.02em; }
      .rot-svg { position: absolute; left: 0; top: 0; overflow: visible; }
      .rot-txt { position: relative; line-height: 1; }
      .rw { display: inline-block; }
      .rw.clave { color: ${COL.amarillo}; }
      /* numeros grandes: Archivo Black con borde y sombra de tinta */
      .g-in, .g-pulso { display: inline-block; }
      .g-txt { display: inline-block; font-family: 'Archivo Black', sans-serif; line-height: 1; color: var(--color);
               -webkit-text-stroke: 10px ${COL.INK}; paint-order: stroke fill; text-shadow: 8px 8px 0 ${COL.INK}; white-space: nowrap; }
      /* subtitulos: la frase en 1 o 2 filas parejas, abajo (y ${C.ySub}) */
      .sub { top: 0; height: ${C.ySub + 30}px; display: flex; align-items: flex-end; justify-content: center; }
      .sub-in { width: 920px; text-align: center; text-wrap: balance; font-family: 'Barlow Semi Condensed', sans-serif;
                font-weight: 800; font-size: 80px; line-height: 1.06; }
      .sw { display: inline-block; margin: 0 12px; }
      .swi { display: inline-block; -webkit-text-stroke: 14px ${COL.INK}; paint-order: stroke fill; text-shadow: 5px 6px 0 ${COL.INK}; }
    </style>
    <script src="assets/vendor/gsap.min.js"></script>
    <script src="assets/vendor/react.production.min.js"></script>
    <script src="assets/vendor/react-dom.production.min.js"></script>
    <script>
      // el motor no dibuja el rotulo, las etiquetas, los numeros ni los subtitulos: los dibuja esta pagina
      window.CAPAS_FUERA = true;
      window.TORVICK_FOTO = 'assets/motor/marca/torvick.jpg';
    </script>
${SCRIPTS.map((s) => `    <script src="assets/motor/${s}.js"></script>`).join('\n')}
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1080" data-height="1920"
         data-motion-blur="on">
      <div id="plato" data-layout-ignore data-motion-blur="off"></div>
${htmlRotulo(rotulos[0], 1)}
${rotulos.slice(1).map((r) => htmlRotulo(r, 2)).join('\n')}
${grandes.map((o) => htmlGrande(o, 3)).join('\n')}
${subs.map((o) => htmlSub(o, 4)).join('\n')}
      <audio id="voz" class="clip" src="assets/audio.wav" data-start="0" data-duration="${TOTAL}" data-track-index="5" data-volume="1"></audio>
    </div>
    <script>
      (function () {
        window.__hf = window.__hf || {};
        window.__hf.buildReady = window.__hf.buildReady || {};
        var h = React.createElement;
        var def = REELS.buscar('siete-tipos');
        var escenas = REELS.conMarca(def);
        // las duraciones de la voz (voces/siete-tipos.js), como las pasa grabar.js --tiempos: el cierre dura su linea
        var voz = window.VOCES && VOCES['siete-tipos'];
        if (voz && voz.durs && voz.durs.length === escenas.length)
          escenas = escenas.map(function (e, i) { return Object.assign({}, e, { dur: voz.durs[i] }); });
        var CUES = {}, total = 0;
        escenas.forEach(function (e) { CUES[e.nombre] = total; total += e.dur; });

        /* ---- el plato 3D: el motor de Tor dibuja el segundo t (ReactDOM.render es sincronico) ---- */
        var plato = document.getElementById('plato');
        function Plato(p) {
          return h('div', { style: { position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, background: '#ffffff', overflow: 'hidden' } },
            h(CompositionContext.Provider, { value: { T: p.T, authoredTotal: total, CUES: CUES } },
              h(REELS.Reel, { escenas: escenas, estilo: def.estilo, escenario: def.escenario })));
        }
        /* ---- la cuenta de los numeros grandes ---- */
        var CUENTAS = ${JSON.stringify(cuentas)};
        function cuentas(t) {
          CUENTAS.forEach(function (c) {
            var el = document.getElementById(c.id), n = c.valores[0][0];
            c.valores.forEach(function (v) { if (t >= v[1]) n = v[0]; });
            var txt = c.plantilla.replace('{n}', String(n));
            if (el.textContent !== txt) el.textContent = txt;
          });
        }
        function dibujar(t) { ReactDOM.render(h(Plato, { T: t }), plato); cuentas(t); }

        /* ---- las cajas de los rotulos: se miden una vez con la fuente ya cargada ---- */
        function cajas() {
          document.querySelectorAll('.rot').forEach(function (rot) {
            var s = parseFloat(rot.parentNode.getAttribute('data-s')), txt = rot.querySelector('.rot-txt');
            var pad = 32 * s, punta = 38 * s, H = 94 * s, r = 14 * s;
            txt.style.marginLeft = pad + 'px'; txt.style.marginRight = (pad + punta) + 'px';
            var w = txt.offsetWidth + pad * 2, W = w + punta;
            var forma = 'M ' + r + ' 0 L ' + w + ' 0 L ' + W + ' ' + H / 2 + ' L ' + w + ' ' + H + ' L ' + r + ' ' + H +
              ' Q 0 ' + H + ' 0 ' + (H - r) + ' L 0 ' + r + ' Q 0 0 ' + r + ' 0 Z';
            var svg = rot.querySelector('.rot-svg');
            svg.setAttribute('width', W); svg.setAttribute('height', H);
            svg.querySelectorAll('path').forEach(function (p) { p.setAttribute('d', forma); });
            svg.querySelector('.rot-caja').setAttribute('stroke-width', 3 * s);
          });
        }

        var listo = Promise.all([
          document.fonts.load("800 62px 'Barlow Semi Condensed'", 'ÁÉÍÓÚÑ¿?'),
          document.fonts.load("700 40px 'Barlow Semi Condensed'", 'ÁÉÍÓÚÑ'),
          document.fonts.load("40px 'Archivo Black'", 'ÁÉÍÓÚÑ'),
          new Promise(function (ok) { var im = new Image(); im.onload = im.onerror = function () { ok(); }; im.src = window.TORVICK_FOTO; })
        ]).then(function () { return document.fonts.ready; }).then(function () {
          cajas();
          dibujar(0);
          var tl = gsap.timeline({ paused: true });
${L.map((l) => '          ' + l).join('\n')}
          window.__timelines = window.__timelines || {};
          window.__timelines['main'] = tl;
        });
        window.__hf.buildReady['motor'] = listo;
        // el plato se dibuja solo en los instantes de cuadro (t = n / 60). El desenfoque de movimiento de HyperFrames
        // vuelve a buscar varios instantes dentro de cada cuadro para medir lo que se mueve: si el plato se redibujara
        // en cada uno, cada cuadro costaria varias veces el 3D (y la captura se pasaba de su tiempo).
        var ultimo = 0;
        window.addEventListener('hf-seek', function (e) {
          var t = e.detail.time, fr = t * 60, n = Math.round(fr);
          cuentas(t);
          if (Math.abs(fr - n) > 0.02 || n === ultimo) return;
          ultimo = n;
          ReactDOM.render(h(Plato, { T: n / 60 }), plato);
        });
      })();
    </script>
  </body>
</html>
`;
fs.writeFileSync(path.join(AQUI, 'index.html'), html);
console.log('index.html:', rotulos.length, 'rotulos,', grandes.length, 'numeros,', subs.length, 'subtitulos,', L.length, 'tweens');
