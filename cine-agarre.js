/* GENERADO por compilar.js desde cine-agarre.jsx — no editar a mano. */
/* ============================================================
   CINE-AGARRE — agrega a window.CINE las manos que agarran de verdad (pedido del autor, 29 de diciembre de 2026:
   "agarrar bien, sin atravesarse": el lapiz de los jueces, el cigarro, la hoja, el certificado, el machete).
   Antes la mano iba a un punto a ojo y la cosa se dibujaba cerca. Aqui es al reves: se dice donde y como va la COSA,
   la mano se acomoda a ella, y la cosa se dibuja pegada a la mano que de verdad quedo.

     modelo.manoR (cine-tor.jsx): 'lapiz' | 'hoja' | 'pinza' (cigarro) | 'mechero' | 'mango' (machete, barra)   — hace falta fino: true de cerca
     C.toma3(p, 'R', 'lapiz', { en: punto, eje: direccion, cara: direccion }, k, { polo })
        lleva la mano al agarre: el punto de contacto en `en`, el eje de la cosa en `eje`.
          lapiz    eje: hacia la punta         cara: hacia donde mira la palma (casi siempre el papel)
          hoja     eje: hacia adentro de la hoja   cara: la cara que toca el pulgar
          pinza    eje: hacia la brasa          cara: del lado del pulgar
          mechero  eje: hacia la llama (arriba)  cara: hacia donde miran los nudillos
          borde    eje: hacia adentro de la tabla o el libro (el canto queda en la horqueta)   cara: la cara que toca el pulgar
          mango    eje: hacia la hoja (sale del lado del pulgar)   cara: hacia donde miran los nudillos
     C.enMano(F, 'R', 'lapiz', corre) -> matriz: Y es el eje de la cosa, Z su cara y el origen el contacto (corre: metros sobre el eje)
     C.escribe(p, 'R', papel, o) + C.lapiz(ob, id, F, 'R')      escribe apoyado: la punta toca el papel y avanza por renglones
     C.loco(p, t, k, o)      el dedo da vueltas al lado de la sien, sin tocar la oreja ("estas loco")
     C.senalaCamara(p, k, cam, o)    apunta a la camara con el brazo recto y la mira
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
    ve = K.vec,
    P = C.pieza,
    pon = P.pon,
    add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    dot = ve.dot,
    cruz = ve.cruz,
    norma = ve.norma,
    mez = ve.mez,
    largo = ve.largo,
    suave = C.suave,
    lerp = C.lerp,
    clamp = C.clamp;

  // en la mano: [hacia los dedos, hacia la palma, hacia el pulgar]. o: el contacto; a: el eje de la cosa; b: su cara
  var AG = {
    lapiz: {
      o: [0.110, 0.0475, 0.0330],
      a: norma([0.60, 0.62, -0.30]),
      b: [0, 1, 0]
    },
    hoja: {
      o: [0.1145, 0.0470, 0.0100],
      a: norma([0.47, 0.88, 0]),
      b: [-0.88, 0.47, 0]
    },
    pinza: {
      o: [0.1140, 0.0465, 0.0230],
      a: norma([0.47, 0.88, 0.10]),
      b: [-0.88, 0.47, 0]
    },
    mechero: {
      o: [0.0790, 0.0330, 0.0300],
      a: [0, 0, 1],
      b: [1, 0, 0]
    },
    borde: {
      o: [0.0830, 0.0470, 0.0000],
      a: [1, 0, 0],
      b: [0, 1, 0]
    },
    mango: {
      o: [0.0800, 0.0330, 0.0000],
      a: [0, 0, 1],
      b: [1, 0, 0]
    }
  };
  function trio(a, b) {
    var A = norma(a),
      B = norma(sub(b, mul(A, dot(A, b))));
    return [A, B, cruz(A, B)];
  }
  function toma3(p, S, g, q, k, o) {
    if (k == null) k = 1;
    if (k <= 0) return p;
    o = o || {};
    var G = AG[g],
      s = S === 'L' ? 1 : -1,
      l = trio(G.a, G.b),
      W = trio(q.eje, q.cara);
    W[2] = mul(W[2], -s);
    var al = function (v) {
      return add(add(mul(W[0], dot(v, l[0])), mul(W[1], dot(v, l[1]))), mul(W[2], dot(v, l[2])));
    };
    return C.lleva(p, S, sub(q.en, al(G.o)), k, {
      dedos: al([1, 0, 0]),
      pulgar: al([0, 0, 1]),
      polo: o.polo || [s * 0.8, -0.8, -0.2]
    });
  }
  function deMano(F, S, v, punto) {
    var h = F['mano' + S],
      s = S === 'L' ? 1 : -1,
      d = add(add(mul(h.Y, -v[0]), mul(h.X, -s * v[1])), mul(h.Z, v[2]));
    return punto ? add(h.o, d) : d;
  }
  function enMano(F, S, g, corre) {
    var G = AG[g],
      a = norma(deMano(F, S, G.a)),
      b0 = deMano(F, S, G.b),
      b = norma(sub(b0, mul(a, dot(a, b0)))),
      o = add(deMano(F, S, G.o, true), mul(a, corre || 0));
    return C.Me(o, cruz(a, b), a, b);
  }

  /* ---------------- escribir ----------------
     papel: { p: donde empieza el renglon, X: hacia donde avanza, Z: el renglon de abajo, N: la normal (arriba) } */
  var PUNTA = 0.034; // del contacto a la punta
  function trazo(u, o) {
    var v = o.vel || 1,
      r = o.renglon || 0.075,
      d = r / (0.055 * v),
      n = Math.floor(u / d),
      f = u / d - n,
      vuelve = suave(0.86, 1, f),
      x = r * Math.min(1, f / 0.86) * (1 - vuelve),
      w = 1 - suave(0.82, 0.88, f);
    return {
      x: x + 0.0022 * Math.sin(u * 23 * v) * w,
      z: 0.012 * (n % (o.filas || 5) + vuelve) + (0.0042 * Math.sin(u * 31 * v + 1) + 0.002 * Math.sin(u * 13 * v)) * w,
      alza: 0.012 * Math.sin(Math.PI * clamp((f - 0.84) / 0.16, 0, 1)) + 0.0025 * Math.max(0, Math.sin(u * 5.1 * v) - 0.7) / 0.3 * w
    };
  }
  function escribe(p, S, Q, u, o) {
    o = o || {};
    var N = Q.N || [0, 1, 0],
      s = S === 'L' ? 1 : -1,
      q = o.quieto ? {
        x: 0.03,
        z: 0.012,
        alza: o.alza || 0
      } : trazo(u, o),
      en = add(add(add(Q.p, mul(Q.X, q.x)), mul(Q.Z, q.z)), mul(N, q.alza + 0.0015));
    // el lapiz cae hacia el hombro: se apoya en la horqueta de la mano
    var eje = norma(add(add(mul(N, -0.80), mul(Q.Z, -0.34)), mul(Q.X, s * 0.38))),
      lado = mul(Q.X, s),
      cara = norma(add(add(mul(lado, 0.75), mul(N, -0.60)), mul(Q.Z, 0.10)));
    return toma3(p, S, 'lapiz', {
      en: sub(en, mul(eje, PUNTA)),
      eje: eje,
      cara: cara
    }, o.k == null ? 1 : o.k, {
      polo: o.polo
    });
  }
  function lapiz(ob, id, F, S, c) {
    pon(ob, id, function () {
      return C.juntar([P.cil(0.0042, 0.0042, 0.124, c || 0xFFC800, 12, [0, -0.046, 0], null, 6), P.cil(0.0008, 0.0042, 0.018, 0xE8C48A, 0, [0, 0.025, 0], null, 12), P.cil(0.0004, 0.0012, 0.006, 0x17130F, 0, [0, 0.031, 0], null, 8), P.cil(0.0044, 0.0044, 0.010, 0xC9CED4, 3, [0, -0.112, 0], null, 12), P.cil(0.0041, 0.0041, 0.010, 0xE07A6E, 0, [0, -0.121, 0], null, 12)]);
    }, enMano(F, S, 'lapiz'), {
      g: 'lapiz' + (c || ''),
      linea: 0.0007
    });
  }

  // lo que se va escribiendo: el trazo queda en el papel detras de la punta (mismos Q, u y o que C.escribe)
  function tinta(ob, id, Q, u, o) {
    o = o || {};
    var v = o.vel || 1,
      r = o.renglon || 0.075,
      d = r / (0.055 * v),
      fl = o.filas || 5,
      n = Math.floor(u / d),
      f = Math.min(1, (u / d - n) / 0.86),
      N = Q.N || [0, 1, 0],
      m = n % fl,
      i,
      j,
      T = 14;
    for (i = 0; i <= m; i++) for (j = 0; j < T; j++) if (i < m || (j + 1) / T <= f) pon(ob, id + i + '_' + j, function () {
      return C.juntar([0, 1, 2].map(function (h) {
        return P.caja(r / T * 0.42, 0.0006, 0.0011, 0x2B4FA0, 0, [r / T * (h / 3 + 0.12), 0, (h % 2 ? 1 : -1) * 0.0004], [0, h % 2 ? 62 : -58, 0]);
      }));
    }, C.Me(add(add(add(Q.p, mul(Q.X, r * j / T)), mul(Q.Z, 0.012 * i)), mul(N, 0.0008)), Q.X, N, cruz(Q.X, N)), {
      g: 'tinta' + r,
      linea: 0,
      sombra: false
    });
  }

  /* ---------------- los mandos del paracaidas: el puño cerrado en la manija, la palma adelante, los codos abiertos ----------------
     en, dir: del sitio al mundo; frena 0 arriba .. 1 abajo en la cadera; kL, kR: cuanto agarra cada mano */
  function mandos(p, en, dir, o) {
    o = o || {};
    var fr = o.frena || 0;
    [['L', 1], ['R', -1]].forEach(function (n) {
      var s = n[1],
        k = o['k' + n[0]];
      toma3(p, n[0], 'mango', {
        en: en(s * (lerp(0.300, 0.330, fr) + 0.07 * Math.sin(Math.PI * fr)), lerp(0.985, 0.10, fr), lerp(0.10, 0.15, fr) + 0.27 * Math.sin(Math.PI * fr)),
        eje: dir(-s, lerp(0.12, 0.05, fr), 0),
        cara: dir(0, lerp(1, -0.35, fr), lerp(0.22, 1, fr))
      }, k == null ? 1 : k, {
        polo: dir(s, lerp(-0.45, -0.1, fr), lerp(-0.25, -0.5, fr * fr))
      });
    });
    return p;
  }
  // la manija en la mano y su linea hasta la cola del ala (M: la matriz de G.ala). suelta: 'R' si esa mano la dejo ir
  function manijas(ob, id, F, M, o) {
    o = o || {};
    [['L', 1], ['R', -1]].forEach(function (n) {
      var s = n[1],
        a = o.suelta === n[0] ? null : enMano(F, n[0], 'mango'),
        W = function (v) {
          return new global.THREE.Vector3(v[0], v[1], v[2]).applyMatrix4(M).toArray();
        },
        c = a ? new global.THREE.Vector3(0, 0, 0).applyMatrix4(a).toArray() : W([s * 0.20, 0.52, 0.03]),
        up = W([s * 0.24, 0.98, -0.02]);
      if (!a) a = C.Me(c, [0, 0, 1], norma([1, 0, 0]), [0, 1, 0]);
      pon(ob, id + 'm' + n[0], function () {
        return C.juntar([P.cil(0.0115, 0.0115, 0.115, 0xE03A2F, 12, [0, 0, 0], null, 12)]);
      }, a, {
        g: 'manija',
        linea: 0.0012
      });
      var t = function (q, b, h, g) {
        var d = sub(b, q),
          l = largo(d),
          y = mul(d, 1 / l),
          x = norma(cruz(y, [0.3, 0.1, 1]));
        ob.push({
          id: id + h + n[0],
          geo: _hilo(g),
          M: new global.THREE.Matrix4().multiplyMatrices(C.Me(q, x, y, cruz(x, y)), new global.THREE.Matrix4().makeScale(1, l, 1)),
          linea: 0,
          sombra: false
        });
      };
      t(c, up, 'h', 0.0042);
      t(up, W([s * 1.95, 3.80, -1.30]), 'c', 0.0032);
    });
  }
  var _h = {};
  function _hilo(g) {
    return _h[g] || (_h[g] = C.juntar([P.cil(g, g, 1, 0xF4F1EA, 12, [0, 0.5, 0], null, 6)]));
  }

  /* ---------------- gestos ---------------- */
  // el dedo da vueltas al lado de la sien; o: { S, vel, gira: grados de la cabeza hacia el dedo }
  function loco(p, t, k, o) {
    if (k <= 0) return p;
    o = o || {};
    var S = o.S || 'R',
      s = S === 'L' ? 1 : -1,
      a = t * (o.vel || 8.2),
      r = o.radio || 0.046;
    if (o.cabeza !== false && p.cabeza) p.cabeza = [p.cabeza[0], p.cabeza[1], (p.cabeza[2] || 0) - s * 5 * k];
    var F = C.esqueleto(p),
      H = F.cabeza,
      w = function (v) {
        return add(add(mul(H.X, v[0]), mul(H.Y, v[1])), mul(H.Z, v[2]));
      };
    // la yema queda a unos 5 cm de la sien, adelante de la oreja
    var q = o.lejos || 0.338,
      mu = add(H.o, w([s * q, 0.056 + (o.alto || 0) + r * Math.sin(a), 0.055 + r * Math.cos(a)]));
    return C.lleva(p, S, mu, k, {
      polo: o.polo || add(w([s, -0.55, -0.1]), [0, 0, 0]),
      dedos: norma(w([-s * 0.92, 0.32, 0.12])),
      pulgar: w([s * 0.1, -0.25, -0.9])
    });
  }
  // apunta a la camara: el brazo casi recto del hombro al lente, y los ojos tambien
  function senalaCamara(p, k, cam, o) {
    if (k <= 0) return p;
    o = o || {};
    var S = o.S || 'R',
      s = S === 'L' ? 1 : -1,
      F = C.esqueleto(p),
      h = F['brazo' + S].o,
      d = norma(sub(add(cam, o.corre || [0, 0, 0]), h));
    return C.lleva(p, S, add(h, mul(d, o.largo || 0.50)), k, {
      polo: o.polo || add(mul(F.torax.X, s * 0.7), [0, -0.9, 0]),
      dedos: d,
      pulgar: norma(add(mul(F.torax.X, -s * 0.8), [0, 0.6, 0]))
    });
  }
  // gira la cabeza (cuello y cabeza) hasta que la cara queda de frente al punto; k: cuanto
  function miraA(p, punto, k) {
    var G2 = Math.PI / 180,
      i;
    k = k == null ? 1 : k;
    p.cuello = (p.cuello || [0, 0, 0]).slice();
    p.cabeza = (p.cabeza || [0, 0, 0]).slice();
    for (i = 0; i < 4; i++) {
      var F = C.esqueleto(p),
        H = F.cabeza,
        d = norma(sub(punto, add(H.o, mul(H.Y, 0.09)))),
        x = dot(d, H.X),
        y = dot(d, H.Y),
        z = dot(d, H.Z),
        gy = Math.atan2(x, Math.max(0.05, z)) / G2 * k,
        gx = -Math.asin(clamp(y, -1, 1)) / G2 * k;
      if (k < 1 && i) break;
      p.cuello[0] += gx * 0.4;
      p.cuello[1] += gy * 0.4;
      p.cabeza[0] += gx * 0.6;
      p.cabeza[1] += gy * 0.6;
    }
    return p;
  }
  Object.assign(C, {
    AGARRES: AG,
    toma3: toma3,
    enMano: enMano,
    deMano: deMano,
    escribe: escribe,
    lapiz: lapiz,
    tinta: tinta,
    mandos: mandos,
    manijas: manijas,
    loco: loco,
    senalaCamara: senalaCamara,
    miraA: miraA
  });
})(window);
