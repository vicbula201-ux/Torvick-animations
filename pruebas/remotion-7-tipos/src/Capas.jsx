// Las capas 2D de "7 tipos" hechas en Remotion: el rotulo del gancho, la etiqueta de cada tipo, los numeros
// grandes y los subtitulos palabra por palabra. Misma identidad que el video (paleta de cinco, Barlow Semi
// Condensed 800, Archivo Black, sombra dura), pero cada movimiento es un spring() de Remotion: las cosas llegan
// con inercia y se asientan solas en vez de seguir una curva fija.
import React from 'react';
import { spring, useVideoConfig } from 'remotion';

const FUENTE = "'Barlow Semi Condensed', sans-serif";
const IMPACTO = "'Archivo Black', sans-serif";
let CTX = null;
function medir(txt, px, fam = FUENTE, peso = 800) {
  if (!CTX) CTX = document.createElement('canvas').getContext('2d');
  CTX.font = peso + ' ' + px + 'px ' + fam;
  return CTX.measureText(txt).width;
}
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// spring que arranca en el segundo "desde" (0 antes)
function resorte(T, desde, fps, config) {
  if (T < desde) return 0;
  return spring({ frame: (T - desde) * fps, fps, config });
}
// respiracion: nada se queda inmovil (regla de oro del estilo)
const vida = (T, periodo, amp, fase = 0) => Math.sin((T / periodo) * Math.PI * 2 + fase) * amp;

const SUAVE = { damping: 200, stiffness: 120, mass: 1 };      // sin rebote: aperturas y salidas
const REBOTE = { damping: 11, stiffness: 170, mass: 0.7 };    // llega, se pasa un poco y se asienta
const GOLPE = { damping: 8, stiffness: 220, mass: 0.6 };      // pulso corto (cada vez que cambia un numero)

/* ---- rotulo negro con punta (el del gancho y la etiqueta de cada tipo) ---- */
function Rotulo({ T, fps, texto, y, s, desde, sale, hasta, colores }) {
  if (T < desde || T > hasta + 0.6) return null;
  const px = 62 * s, esp = 1.2 * s, H = 94 * s, pad = 32 * s, punta = 38 * s, sh = 10 * s, r = 14 * s;
  const partes = []; texto.split(/(\*[^*]+\*)/).forEach((t) => { if (t) partes.push({ t: t.replace(/\*/g, ''), clave: /^\*/.test(t) }); });
  let tw = 0; partes.forEach((q) => { q.w = medir(q.t, px) + esp * q.t.length; tw += q.w; });
  const W = tw + pad * 2 + punta, x = (1080 - W) / 2;
  const abre = resorte(T, desde, fps, SUAVE);
  const letra = resorte(T, desde + 0.1, fps, REBOTE);
  const sombra = resorte(T, desde + 0.18, fps, REBOTE);
  const fuera = resorte(T, sale, fps, SUAVE);
  const w = Math.max(r * 2, (W - punta) * Math.min(abre, 1)), pk = punta * Math.min(abre, 1);
  const forma = (dx, dy) => `M ${dx + r} ${dy} L ${dx + w} ${dy} L ${dx + w + pk} ${dy + H / 2} L ${dx + w} ${dy + H} L ${dx + r} ${dy + H} Q ${dx} ${dy + H} ${dx} ${dy + H - r} L ${dx} ${dy + r} Q ${dx} ${dy} ${dx + r} ${dy} Z`;
  const id = 'rr' + Math.round(y) + texto.length;
  let xs = pad;
  return (
    <div style={{ position: 'absolute', left: x, top: y, opacity: 1 - fuera,
      transform: `translateY(${(vida(T, 3.4, 5) - 46 * fuera).toFixed(2)}px) scale(${(1 - 0.08 * fuera).toFixed(4)})`, transformOrigin: 'left center' }}>
      <svg width={W + sh + 6} height={H + sh + 6} style={{ display: 'block', overflow: 'visible' }}>
        <defs><clipPath id={id}><path d={forma(0, 0)} /></clipPath></defs>
        <path d={forma(sh * sombra, sh * sombra)} fill={colores.amarillo} opacity={clamp(sombra * 1.4, 0, 1)} />
        <path d={forma(0, 0)} fill={colores.INK} stroke="#ffffff" strokeWidth={3 * s} />
        <g clipPath={`url(#${id})`}>
          <text y={H / 2 + px * 0.36 + (1 - letra) * 46} fontFamily={FUENTE} fontWeight={800} fontSize={px} letterSpacing={esp} opacity={clamp(letra * 1.3, 0, 1)}>
            {partes.map((q, i) => { const el = <tspan key={i} x={xs} fill={q.clave ? colores.amarillo : '#ffffff'}>{q.t}</tspan>; xs += q.w; return el; })}
          </text>
        </g>
      </svg>
    </div>
  );
}

/* ---- numero grande (con su cuenta: 1 -> 40 FOTOS, 1 -> 20 MIN) ---- */
function Grande({ T, fps, g, y, colores }) {
  if (T < g.desde || T > g.hasta + 0.6) return null;
  const e = resorte(T, g.desde, fps, REBOTE);
  const fuera = resorte(T, g.hasta, fps, SUAVE);
  let texto = g.texto, color = colores[g.color] || colores.amarillo, pulso = 0;
  if (g.cuenta) {
    const c = g.cuenta, k = clamp((T - c.desde) / (c.hasta - c.desde), 0, 1);
    const n = Math.min(c.a, c.de + Math.floor((c.a - c.de + 0.999) * Math.pow(k, c.pot)));
    texto = g.texto.replace('{n}', String(n));
    if (c.colorAlFinal && n >= c.a) color = colores[c.colorAlFinal];
    if (n > c.de) {   // el segundo en que aparecio este numero: un golpecito de escala
      const kn = Math.pow((n - c.de) / (c.a - c.de + 0.999), 1 / c.pot), tn = c.desde + kn * (c.hasta - c.desde);
      pulso = 1 - resorte(T, tn, fps, GOLPE);
    }
  }
  const px = g.px, sc = (0.35 + 0.65 * e) * (1 + 0.1 * pulso) * (1 - 0.25 * fuera);
  const dy = (1 - e) * 90 + vida(T, 3, 6) - 70 * fuera, giro = (1 - e) * -7;
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }}>
      <g opacity={clamp(e * 2, 0, 1) * (1 - fuera)} transform={`translate(540 ${(y + dy).toFixed(2)}) rotate(${giro.toFixed(3)}) scale(${sc.toFixed(4)})`}>
        <text x={8} y={8} textAnchor="middle" fontFamily={IMPACTO} fontSize={px} fill={colores.INK}>{texto}</text>
        <text x={0} y={0} textAnchor="middle" fontFamily={IMPACTO} fontSize={px} fill={color} stroke={colores.INK} strokeWidth={10} style={{ paintOrder: 'stroke' }}>{texto}</text>
      </g>
    </svg>
  );
}

/* ---- subtitulos palabra por palabra ---- */
function Subtitulos({ T, fps, capas }) {
  const C = capas.colores;
  const q = capas.subtitulos.find((s) => T >= s.t0 - 0.04 && T < s.t1);
  if (!q) return null;
  const px = 80, esp = 22;
  const ws = q.palabras.map((w) => ({ w, ancho: medir(w.texto, px) * 1.08 + 16 }));
  const total = ws.reduce((s, w) => s + w.ancho + esp, -esp);
  let filas = [ws];
  if (total > 900 && ws.length > 1) {
    let mejor = 1, dif = 1e9;
    for (let c = 1; c < ws.length; c++) {
      const a = ws.slice(0, c).reduce((s, w) => s + w.ancho + esp, 0), d = Math.abs(a - (total - a));
      if (d < dif) { dif = d; mejor = c; }
    }
    filas = [ws.slice(0, mejor), ws.slice(mejor)];
  }
  let activa = -1; q.palabras.forEach((w, i) => { if (T >= w.t - 0.02) activa = i; });
  const y0 = capas.ySub, alto = px * 1.06, dy = vida(T, 3.2, 4);
  let idx = 0;
  return (
    <svg width={1080} height={1920} style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none' }}>
      <g transform={`translate(0 ${dy.toFixed(2)})`}>
        {filas.map((fila, fi) => {
          const ancho = fila.reduce((s, w) => s + w.ancho + esp, -esp);
          let x = 540 - ancho / 2;
          const y = y0 + (fi - (filas.length - 1)) * alto;
          return fila.map((it) => {
            const i = idx++, w = it.w, cx = x + it.ancho / 2; x += it.ancho + esp;
            if (T < w.t - 0.03) return null;
            const e = resorte(T, w.t - 0.03, fps, { damping: 12, stiffness: 260, mass: 0.6 });
            // la palabra que suena crece con un resorte, y vuelve cuando suena la siguiente
            const sig = q.palabras[i + 1];
            const act = i <= activa ? resorte(T, w.t - 0.02, fps, GOLPE) * (sig ? 1 - resorte(T, sig.t - 0.02, fps, SUAVE) : 1) : 0;
            const relleno = i === activa ? (w.color ? C[w.color] : C.amarillo) : (w.color ? C[w.color] : '#ffffff');
            const sc = (0.45 + 0.55 * e) * (1 + 0.1 * act);
            return (
              <g key={fi + '-' + i} transform={`translate(${cx.toFixed(2)} ${(y + (1 - e) * 26 - 6 * act).toFixed(2)}) scale(${sc.toFixed(4)})`} opacity={clamp(e * 1.6, 0, 1)}>
                <text x={5} y={6} textAnchor="middle" fontFamily={FUENTE} fontWeight={800} fontSize={px} fill={C.INK} stroke={C.INK} strokeWidth={16} strokeLinejoin="round">{w.texto}</text>
                <text x={0} y={0} textAnchor="middle" fontFamily={FUENTE} fontWeight={800} fontSize={px} fill={relleno} stroke={C.INK} strokeWidth={14} strokeLinejoin="round" style={{ paintOrder: 'stroke' }}>{w.texto}</text>
              </g>
            );
          });
        })}
      </g>
    </svg>
  );
}

export function Capas({ T, capas }) {
  const { fps } = useVideoConfig();
  const C = capas.colores, r = capas.rotulo;
  return (
    <>
      <Rotulo T={T} fps={fps} texto={r.texto} y={r.y} s={r.s} desde={r.desde} sale={r.sale} hasta={r.hasta} colores={C} />
      {capas.etiquetas.map((e) => (
        <Rotulo key={e.j} T={T} fps={fps} texto={e.texto} y={capas.yEtiqueta} s={0.92} desde={e.desde} sale={e.sale} hasta={e.hasta} colores={C} />
      ))}
      {capas.grandes.map((g, i) => <Grande key={i} T={T} fps={fps} g={g} y={capas.yGrande} colores={C} />)}
      <Subtitulos T={T} fps={fps} capas={capas} />
    </>
  );
}
