/* capas-7-tipos.js: exporta las capas 2D del video "7 tipos" (subtitulos, rotulo del gancho, etiquetas y
   numeros grandes) con sus tiempos en segundos, para que Remotion y HyperFrames las dibujen a su manera.
   node pruebas/capas/capas-7-tipos.js  ->  pruebas/capas/capas-7-tipos.json
   Los tiempos salen de voces/siete-tipos.js (la voz) y de las fracciones de siete-tipos.jsx. */
const fs = require('fs'), path = require('path');
const raiz = path.join(__dirname, '..', '..');
global.window = {};
require(path.join(raiz, 'voces', 'siete-tipos.js'));
const voz = window.VOCES['siete-tipos'];

const NOMBRES = ['Gancho', 'Fotógrafo', 'Descansa', 'Grita', 'Experto', 'Enero', 'Concierto', 'Entrena', 'Bonus', 'Debate', 'Acción', 'Cierre'];
let acc = 0;
const escenas = voz.durs.map((d, i) => { const e = { nombre: NOMBRES[i], at: +acc.toFixed(3), dur: d }; acc += d; return e; });
const total = +acc.toFixed(3);
const f = (j, u) => +(escenas[j].at + escenas[j].dur * u).toFixed(3);

// las mismas claves de color que el video (siete-tipos.jsx)
const CLAVES = { siete: 'amarillo', cuarenta: 'amarillo', veinte: 'amarillo', cinco: 'amarillo', febrero: 'rojo', bonus: 'amarillo', 'tú.': 'amarillo', comentarios: 'amarillo' };
const norm = (w) => String(w).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9%]/g, '');
const claves = {}; Object.keys(CLAVES).forEach((k) => { claves[norm(k)] = CLAVES[k]; });

// los trozos de subtitulo: el mismo corte que plano.jsx (hasta 4 palabras o ~18 letras; corta en los signos)
const res = []; let cur = null;
voz.palabras.filter((p) => p[3] <= 9).forEach((p) => {
  const txt = p[2], letras = cur ? cur.ws.reduce((s, w) => s + w[2].length + 1, 0) : 0;
  const cambia = cur && cur.linea !== p[3];
  if (!cur || cambia || cur.ws.length >= 4 || letras + txt.length > 18 || cur.corta || p[0] - cur.ws[cur.ws.length - 1][1] > 0.45) {
    cur = { ws: [], linea: p[3] }; res.push(cur);
  }
  cur.ws.push(p);
  cur.corta = /[.?!,;:]$/.test(txt) && cur.ws.length >= 2 || /[.?!]$/.test(txt);
});
const subtitulos = res.map((q, i) => {
  const fin = q.ws[q.ws.length - 1][1] + 0.35, sig = res[i + 1];
  const t1 = sig ? Math.min(sig.ws[0][0], Math.max(fin, sig.ws[0][0] - 0.05)) : fin;
  return {
    t0: q.ws[0][0], t1: +t1.toFixed(3),
    palabras: q.ws.map((w) => ({ t: w[0], fin: w[1], texto: String(w[2]).toUpperCase(), color: claves[norm(w[2])] || null }))
  };
});

const NOMBRE = { 1: '1 · EL FOTÓGRAFO', 2: '2 · EL QUE DESCANSA', 3: '3 · EL QUE GRITA', 4: '4 · EL EXPERTO', 5: '5 · EL DE ENERO', 6: '6 · EL DEL CONCIERTO', 7: '7 · EL QUE SÍ ENTRENA', 8: 'BONUS · EL DE ENTRE SERIES' };
const etiquetas = [1, 2, 3, 4, 5, 6, 7, 8].map((j) => ({ j, texto: NOMBRE[j], desde: f(j, 0.03), sale: f(j, 0.93), hasta: f(j, 1) }));

// numeros grandes: { texto | cuenta: { de, a, u0, u1, pot, plantilla } }, color, desde, hasta, px
const G = (j, texto, color, u0, u1, px, extra) => Object.assign({ j, texto, color, desde: f(j, u0), hasta: f(j, u1), px: px || 116 }, extra || {});
const grandes = [
  G(1, '{n} FOTOS', 'amarillo', 0.12, 0.74, 116, { cuenta: { de: 1, a: 40, desde: f(1, 0.12), hasta: f(1, 0.67), pot: 1.5 } }),
  G(1, 'SUBE 1', 'verde', 0.74, 0.98),
  G(2, '{n} MIN', 'amarillo', 0.2, 0.98, 116, { cuenta: { de: 1, a: 20, desde: f(2, 0.2), hasta: f(2, 0.75), pot: 1, colorAlFinal: 'rojo' } }),
  G(3, '5 KG', 'amarillo', 0.3, 0.98, 150),
  G(4, 'CONSEJO GRATIS', 'amarillo', 0.18, 0.6, 80),
  G(4, '0 SENTADILLAS', 'rojo', 0.6, 0.98, 80),
  G(5, '1 DE ENERO', 'amarillo', 0.18, 0.6, 100),
  G(5, 'FEBRERO', 'rojo', 0.62, 0.98, 120),
  G(6, '0 SERIES', 'rojo', 0.6, 0.98, 120),
  G(7, '¿NOMBRE?', 'gris', 0.66, 0.9, 120),
  G(8, 'SÍ, TÚ', 'amarillo', 0.62, 0.98, 130),
  G(9, '¿CUÁL ERES?', 'amarillo', 0.12, 0.98, 104)
];

const capas = {
  id: 'siete-tipos', fps: 60, ancho: 1080, alto: 1920, total, escenas,
  colores: { INK: '#14110F', amarillo: '#FFD400', rojo: '#E03A2F', verde: '#16A06A', gris: '#C9C3B8' },
  rotulo: { texto: '7 TIPOS DE *PERSONAS*', desde: f(0, 0.04), sale: f(0, 0.88), hasta: f(1, 0.08), y: 262, s: 1.15 },
  etiquetas, grandes, subtitulos, ySub: 1440, yEtiqueta: 262, yGrande: 470
};
fs.writeFileSync(path.join(__dirname, 'capas-7-tipos.json'), JSON.stringify(capas, null, 1));
console.log('capas: total', total, 's,', escenas.length, 'escenas,', subtitulos.length, 'trozos de subtitulo,', grandes.length, 'grandes');
