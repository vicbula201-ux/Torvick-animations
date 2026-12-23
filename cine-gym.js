/* GENERADO por compilar.js desde cine-gym.jsx — no editar a mano. */
/* ============================================================
   CINE-GYM — agrega a window.CINE el entrenamiento y la cocina: el gimnasio, el equipo (barra, discos, rack, mancuernas,
   paralelas, colchoneta), la cocina y los huevos, y las posturas de fuerza (sentadilla, peso muerto, press, curl, puente,
   plancha, L-sit, sentado). Lo usan cinturon-3d, delicioso-3d, primer-l-sit-3d, review-huevo-3d y que-es-peor-3d.
   Va despues de cine-deportes.js y cine-tomas.js.

     var S = C.sentadilla(t, { p, rumbo, k });     // k 0 parado, 1 abajo -> { pose, barra: [x, y, z] }
     C.G.barra(ob, 'b1', S.barra, rumbo, { discos: 2 });
   Todas las posturas devuelven la pose; las que cargan algo, ademas donde va la barra.
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
    ve = K.vec,
    clamp = C.clamp,
    lerp = C.lerp,
    suave = C.suave,
    azar = C.azar,
    G2R = C.G2R;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    norma = ve.norma,
    mez = ve.mez,
    cruz = ve.cruz;
  var CENTRO = 0.076; // el tobillo cuando la suela apoya

  // el lugar de una postura: w(punto local) y d(direccion local)
  function sitio(p, rumbo) {
    var a = (rumbo || 0) * G2R,
      c = Math.cos(a),
      s = Math.sin(a);
    return {
      w: function (x, y, z) {
        return [p[0] + c * x + s * z, p[1] + y, p[2] - s * x + c * z];
      },
      d: function (x, y, z) {
        return norma([c * x + s * z, y, -s * x + c * z]);
      }
    };
  }
  function pies(q, S, ancho, gira, z) {
    ['L', 'R'].forEach(function (n, i) {
      var s = i ? -1 : 1;
      q['pie' + n] = {
        p: S.w(s * ancho, CENTRO, z || 0),
        gira: s * gira,
        polo: S.d(s * Math.sin(gira * 1.25 * G2R), 0.12, Math.cos(gira * G2R))
      };
    });
    return q;
  }
  // la mano cerrada sobre un punto de una barra: pul es el eje del agarre
  function agarra(q, n, punto, polo, dedos, pul) {
    var s = n === 'L' ? 1 : -1;
    dedos = norma(dedos);
    pul = norma(sub(pul, mul(dedos, ve.dot(pul, dedos))));
    q['brazo' + n] = {
      p: C.empuna(punto, dedos, pul, s),
      polo: polo,
      dedos: dedos,
      pulgar: pul
    };
    return q;
  }
  var DOS = [['L', 1], ['R', -1]];

  /* ---------------- con la barra ---------------- */
  function sentadilla(t, o) {
    // k: 0 parado .. 1 abajo; aire: infla el pecho y aprieta
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      k: 0,
      ancho: 0.20,
      tiembla: 0,
      sinBarra: false,
      mira: 0
    }, o || {});
    var k = o.k,
      S = sitio(o.p, o.rumbo),
      te = o.tiembla * Math.sin(t * 47) * 0.003,
      L = lerp(5, 40, k),
      r = Math.sin(t * 1.9) * (1 - k);
    var q = pies({
      o: S.w(te, lerp(0.928, 0.545, k), lerp(-0.005, -0.265, k)),
      rumbo: o.rumbo,
      pelvis: [L * 0.72, 0, 0],
      abdomen: [L * 0.10, 0, 0],
      torax: [L * 0.18 - r, 0, 0],
      cuello: [-L * 0.36, 0, 0],
      cabeza: [-L * 0.34 + o.mira, 0, 0],
      hombroL: 4,
      hombroR: 4
    }, S, o.ancho, 20);
    var F = C.esqueleto(q);
    if (o.sinBarra) {
      DOS.forEach(function (n) {
        var h = F['hombro' + n[0]] ? F['hombro' + n[0]].o : F['brazo' + n[0]].o;
        q['brazo' + n[0]] = {
          p: add(h, add(mul(S.d(0, lerp(-0.6, 0.02, k), 1), 0.46), mul(S.d(-n[1], 0, 0), 0.10))),
          polo: S.d(n[1], -0.8, 0),
          dedos: S.d(-n[1] * 0.3, 0, 1),
          pulgar: S.d(0, 1, 0)
        };
      });
      return {
        pose: q
      };
    }
    var b = C.pegado(F, 'torax', [0, 1.448, -0.118]);
    DOS.forEach(function (n) {
      var s = n[1];
      agarra(q, n[0], add(b, mul(S.d(1, 0, 0), s * 0.345)), S.d(s * 0.55, -1, lerp(-0.35, -0.8, k)), S.d(0, 1, 0.42), S.d(-s, 0, 0));
    });
    return {
      pose: q,
      barra: b
    };
  }
  function pesoMuerto(t, o) {
    // k: 0 la barra en el suelo .. 1 arriba
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      k: 0,
      ancho: 0.145,
      tiembla: 0,
      agarre: 0.265,
      piso: 0.225
    }, o || {});
    var k = o.k,
      S = sitio(o.p, o.rumbo),
      te = o.tiembla * Math.sin(t * 47) * 0.003,
      L = lerp(60, 3, Math.pow(clamp(k, 0, 1), 1.15));
    var q = pies({
      o: S.w(te, lerp(0.60, 0.932, k), lerp(-0.30, 0, k)),
      rumbo: o.rumbo,
      pelvis: [L * 0.80, 0, 0],
      abdomen: [L * 0.08, 0, 0],
      torax: [L * 0.12, 0, 0],
      cuello: [-L * 0.30, 0, 0],
      cabeza: [-L * 0.28, 0, 0],
      hombroL: -2,
      hombroR: -2
    }, S, o.ancho, 10);
    var b = S.w(0, lerp(o.piso, 0.795, k), lerp(0.095, 0.155, k));
    DOS.forEach(function (n) {
      var s = n[1];
      agarra(q, n[0], add(b, mul(S.d(1, 0, 0), s * o.agarre)), S.d(s * 0.6, 0.05, -1), S.d(0, -1, 0.05), S.d(-s, 0, 0));
    });
    return {
      pose: q,
      barra: b
    };
  }
  function press(t, o) {
    // k: 0 en los hombros .. 1 arriba
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      k: 0,
      ancho: 0.17,
      tiembla: 0
    }, o || {});
    var k = o.k,
      S = sitio(o.p, o.rumbo),
      te = o.tiembla * Math.sin(t * 47) * 0.003,
      m = Math.sin(Math.PI * clamp(k * 1.25, 0, 1));
    var q = pies({
      o: S.w(te, 0.930, 0.01),
      rumbo: o.rumbo,
      pelvis: [-2, 0, 0],
      abdomen: [-3 - 3 * m, 0, 0],
      torax: [-4 - 5 * m, 0, 0],
      cuello: [2 - 4 * m, 0, 0],
      cabeza: [0 - 8 * m + 3 * k, 0, 0],
      hombroL: lerp(4, 22, k),
      hombroR: lerp(4, 22, k)
    }, S, o.ancho, 12);
    var b = S.w(te, lerp(1.475, 2.045, k), lerp(0.155, 0.015, suave(0.45, 1, k)) + 0.045 * m);
    DOS.forEach(function (n) {
      var s = n[1];
      agarra(q, n[0], add(b, mul(S.d(1, 0, 0), s * 0.275)), S.d(s * 0.7, -1, lerp(0.55, 0.15, k)), S.d(0, 1, -0.10), S.d(-s, 0, 0));
    });
    return {
      pose: q,
      barra: b
    };
  }
  /* ---------------- mancuernas: kL, kR 0 abajo .. 1 arriba ---------------- */
  function curl(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      kL: 0,
      kR: 0
    }, o || {});
    var S = sitio(o.p, o.rumbo),
      q = C.parado(t, {
        p: o.p,
        rumbo: o.rumbo,
        ancho: 0.13,
        suelo: function () {
          return o.p[1];
        },
        peso: 0
      }),
      F = C.esqueleto(q);
    DOS.forEach(function (n) {
      var s = n[1],
        k = o['k' + n[0]],
        a = lerp(12, 138, k) * G2R,
        h = F['brazo' + n[0]].o,
        c = add(h, add(mul(S.d(s, 0, 0), 0.055), [0, -0.276, 0]));
      c = add(c, mul(S.d(0, 0, 1), 0.03 * k));
      var d = S.d(s * 0.10, -Math.cos(a), Math.sin(a));
      q['brazo' + n[0]] = {
        p: add(c, mul(d, 0.262)),
        polo: S.d(s * 0.12, -0.55 * k, -1),
        dedos: d,
        pulgar: S.d(s, 0, 0)
      };
    });
    return q;
  }
  // donde va lo que lleva en el puno: la matriz con el eje X a lo largo del agarre
  function enPuno(F, n) {
    var s = n === 'L' ? 1 : -1,
      h = F['mano' + n],
      o = sub(sub(h.o, mul(h.Y, 0.082)), mul(h.X, s * 0.034));
    return {
      o: o,
      eje: h.Z,
      M: C.Me(o, h.Z, h.X, h.Y)
    };
  }

  /* ---------------- en el suelo ---------------- */
  function puente(t, o) {
    // boca arriba, rodillas dobladas; k: 0 la cadera en el suelo .. 1 arriba. Y local = hacia la cabeza
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      k: 0,
      resp: 0.3
    }, o || {});
    var S = sitio(o.p, o.rumbo),
      a = lerp(0, 33, o.k),
      r = Math.sin(t * 6.283 * o.resp),
      ca = Math.cos(a * G2R),
      sa = Math.sin(a * G2R),
      A = S.d(0, 0, 1),
      U = [0, 1, 0],
      Y = add(mul(A, ca), mul(U, -sa)),
      Z = add(mul(U, ca), mul(A, sa)),
      X = cruz(Y, Z);
    var h = S.w(0, 0.118, 0.42),
      q = {
        o: add(h, mul(Y, -0.42)),
        ejes: {
          X: X,
          Y: Y,
          Z: Z
        },
        pelvis: [0, 0, 0],
        abdomen: [-1.5 * r * (1 - o.k), 0, 0],
        torax: [a * 0.45 - 1.5 * r * (1 - o.k), 0, 0],
        cuello: [6 + a * 0.35, 0, 0],
        cabeza: [5 + a * 0.20, 0, 0],
        hombroL: -2,
        hombroR: -2
      };
    DOS.forEach(function (n) {
      var s = n[1],
        wx = function (x, y, z) {
          return S.w(-x, y, z);
        };
      q['pie' + n[0]] = {
        p: wx(s * 0.125, CENTRO + 0.006, -0.47),
        cab: 90 + a,
        gira: 0,
        polo: norma(add(U, add(mul(X, s * 0.10), mul(A, -0.25))))
      };
      q['brazo' + n[0]] = {
        p: wx(s * 0.335, 0.045, -0.06),
        polo: norma(add(mul(X, s), mul(U, 0.25))),
        dedos: norma(add(mul(A, -1), mul(X, s * 0.10))),
        pulgar: norma(mul(X, -s))
      };
    });
    return q;
  }
  function plancha(t, o) {
    // sobre los antebrazos; cae: cuanto se le hunde la cadera
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      cae: 0,
      tiembla: 0
    }, o || {});
    var S = sitio(o.p, o.rumbo),
      a = 5.5,
      ca = Math.cos(a * G2R),
      sa = Math.sin(a * G2R),
      A = S.d(0, 0, 1),
      U = [0, 1, 0],
      Y = add(mul(A, ca), mul(U, sa)),
      Z = add(mul(U, -ca), mul(A, sa)),
      X = cruz(Y, Z),
      r = Math.sin(t * 2.2),
      te = o.tiembla * Math.sin(t * 50) * 0.0025;
    var q = {
        o: S.w(te, 0.268 - 0.11 * o.cae + 0.004 * r, 0),
        ejes: {
          X: X,
          Y: Y,
          Z: Z
        },
        pelvis: [2 + 12 * o.cae, 0, 0],
        abdomen: [2 - 14 * o.cae, 0, 0],
        torax: [3 - 5 * o.cae + r, 0, 0],
        cuello: [-8, 0, 0],
        cabeza: [-8, 0, 0],
        hombroL: 0,
        hombroR: 0
      },
      F = C.esqueleto(q);
    DOS.forEach(function (n) {
      var s = n[1],
        h = F['brazo' + n[0]].o;
      q['pie' + n[0]] = {
        p: add(S.w(-s * 0.10, 0, -0.835), [0, 0.172, 0]),
        cab: 4,
        punta: 74,
        polo: norma(add(Z, mul(X, s * 0.05)))
      };
      q['brazo' + n[0]] = {
        p: add([h[0], S.w(0, 0.042, 0)[1], h[2]], add(mul(A, 0.250), mul(X, -s * 0.035))),
        polo: norma(add([0, -1, 0], mul(A, -0.25))),
        dedos: norma(add(A, mul(X, -s * 0.12))),
        pulgar: [0, 1, 0]
      };
    });
    return q;
  }
  /* L-sit y su camino. hb: altura de las barras; th: grados del muslo (0 colgando, 90 al frente), fl: cuanto dobla la rodilla,
     { L: [th, fl], R: [th, fl] }; suelo: apoyado en las palmas sentado en el piso (alza: cuanto despega la cola) */
  function lsit(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      hb: 0.30,
      L: [90, 0],
      R: [90, 0],
      ancho: 0.245,
      encoge: 0,
      tiembla: 0,
      suelo: false,
      alza: 0,
      echa: 0
    }, o || {});
    var S = sitio(o.p, o.rumbo),
      te = o.tiembla * Math.sin(t * 49) * 0.003,
      r = Math.sin(t * 2) * 0.003,
      fl = clamp((o.L[0] + o.R[0]) / 180, 0, 1.2);
    var y = o.suelo ? 0.112 + o.alza : o.hb + 0.165 + r - 0.075 * o.encoge,
      q = {
        o: S.w(te, y, o.suelo ? 0 : lerp(0, -0.055, fl)),
        rumbo: o.rumbo,
        pelvis: [-6 * fl - o.echa, 0, 0],
        abdomen: [4 * fl, 0, 0],
        torax: [5 * fl + o.echa * 0.3, 0, 0],
        cuello: [2 + o.echa * 0.3, 0, 0],
        cabeza: [-2 + 8 * o.encoge, 0, 0],
        hombroL: lerp(-7, 20, o.encoge),
        hombroR: lerp(-7, 20, o.encoge)
      },
      F = C.esqueleto(q);
    DOS.forEach(function (n) {
      var s = n[1],
        h = F['muslo' + n[0]].o,
        g = o[n[0]],
        a = g[0] * G2R,
        b = (g[0] - g[1]) * G2R,
        di = function (x) {
          return S.d(s * 0.03, -Math.cos(x), Math.sin(x));
        };
      q['pie' + n[0]] = {
        p: add(h, add(mul(di(a), 0.424), mul(di(b), 0.411))),
        cab: -(g[0] - g[1]) + lerp(8, 44, suave(20, 90, g[0])),
        polo: S.d(s * 0.06, Math.sin((a + b) / 2), Math.cos((a + b) / 2))
      };
      if (o.suelo) q['brazo' + n[0]] = {
        p: S.w(s * 0.235, 0.045, 0.05),
        polo: S.d(s * 0.5, 0, -1),
        dedos: S.d(s * 0.25, -0.12, 1),
        pulgar: S.d(-s, 0, 0.2)
      };else agarra(q, n[0], S.w(s * o.ancho, o.hb, 0.0), S.d(s * 0.45, 0, -1), S.d(0, -1, 0.02), S.d(0, 0.02, 1));
    });
    return q;
  }
  /* ---------------- sentado: p es el borde de atras del asiento a su altura ---------------- */
  function sentado(t, o) {
    o = Object.assign({
      p: [0, 0.45, 0],
      rumbo: 0,
      recuesta: 6,
      pies: 0.44,
      abre: 0.13,
      piso: 0,
      hunde: 0
    }, o || {});
    var S = sitio([o.p[0], 0, o.p[2]], o.rumbo),
      r = Math.sin(t * 1.7),
      R = o.recuesta;
    var q = {
      o: S.w(0, o.p[1] + 0.112 - o.hunde, 0),
      rumbo: o.rumbo,
      pelvis: [-R * 0.8, 0, 0],
      abdomen: [-R * 0.1, 0, 0],
      torax: [-R * 0.1 - r, 0, 0],
      cuello: [R * 0.45, 0, 0],
      cabeza: [R * 0.45, 0, 0]
    };
    DOS.forEach(function (n) {
      var s = n[1];
      q['pie' + n[0]] = {
        p: S.w(s * o.abre, o.piso + CENTRO, o.pies),
        gira: s * 9,
        polo: S.d(s * 0.12, 0.8, 0.6)
      };
      q['brazo' + n[0]] = {
        p: S.w(s * 0.14, o.p[1] + 0.225, 0.27),
        polo: S.d(s, -0.4, -0.5),
        dedos: S.d(-s * 0.25, -0.15, 1),
        pulgar: S.d(-s, 0.35, 0)
      };
    });
    return q;
  }

  /* ============================================================
     LAS PIEZAS
     ============================================================ */
  var _g = {},
    AC = 0xB9BEC4,
    NE = 0x26272B,
    RO = 0xD9362B,
    AM = 0xFFC800,
    VE = 0x14905F,
    BL = 0xF4F1EA;
  function una(id, f) {
    return _g[id] || (_g[id] = f());
  }
  function T3() {
    return global.THREE;
  }
  function caja(w, h, d, c, tipo, p, r) {
    return {
      geo: new (T3().BoxGeometry)(w, h, d),
      color: c,
      tipo: tipo || 0,
      p: p,
      r: r
    };
  }
  function cil(a, b, h, c, tipo, p, r, n) {
    return {
      geo: new (T3().CylinderGeometry)(a, b, h, n || 28),
      color: c,
      tipo: tipo || 0,
      p: p,
      r: r
    };
  }
  function bola(r, c, tipo, p, s) {
    return {
      geo: new (T3().SphereGeometry)(r, 28, 20),
      color: c,
      tipo: tipo || 0,
      p: p,
      s: s
    };
  }
  function torno(P, c, tipo, p, r, n) {
    return {
      geo: new (T3().LatheGeometry)(P.map(function (q) {
        return new (T3().Vector2)(q[0], q[1]);
      }), n || 36),
      color: c,
      tipo: tipo || 0,
      p: p,
      r: r
    };
  }
  function blando(c, m, r, col, tipo, res) {
    return {
      prims: [K.prim.cajaR(c, m, r, 'libre', 0.02)],
      color: col,
      tipo: tipo || 0,
      res: res || 0.03
    };
  }
  function pon(ob, id, f, M, mas) {
    ob.push(Object.assign({
      id: id,
      geo: una(mas && mas.g || id, f)
    }, M ? {
      M: M
    } : {}, mas || {}));
  }
  var FINA = {
    linea: 0.0011
  };

  // un disco parado, con el eje en X: el borde, el hueco y el aro
  function disco(x, r, an, c) {
    var Rz = [0, 0, 90];
    return [torno([[0.026, -an / 2], [r * 0.40, -an / 2], [r * 0.45, -an * 0.30], [r * 0.80, -an * 0.30], [r * 0.86, -an / 2], [r * 0.98, -an / 2], [r, -an * 0.38], [r, an * 0.38], [r * 0.98, an / 2], [r * 0.86, an / 2], [r * 0.80, an * 0.30], [r * 0.45, an * 0.30], [r * 0.40, an / 2], [0.026, an / 2]], c, 3, [x, 0, 0], Rz, 44), cil(0.052, 0.052, an + 0.006, AC, 3, [x, 0, 0], Rz, 24)];
  }
  var G = {};
  // o.discos: lista de [radio, ancho, color] de adentro hacia afuera
  var JUEGOS = {
    pesada: [[0.225, 0.058, RO], [0.225, 0.058, RO], [0.225, 0.052, 0x2B4FA0], [0.225, 0.044, AM]],
    media: [[0.225, 0.058, RO], [0.225, 0.044, AM]],
    liviana: [[0.225, 0.034, VE]],
    vacia: [],
    corta: [[0.225, 0.052, RO]]
  };
  G.barra = function (ob, id, p, rumbo, o) {
    o = o || {};
    var j = o.juego || 'media';
    pon(ob, id, function () {
      var L = [cil(0.0145, 0.0145, 1.32, AC, 3, [0, 0, 0], [0, 0, 90], 16)];
      [-1, 1].forEach(function (s) {
        L.push(cil(0.034, 0.034, 0.03, AC, 3, [s * 0.665, 0, 0], [0, 0, 90], 20), cil(0.025, 0.025, j === 'corta' ? 0.17 : 0.42, AC, 3, [s * (j === 'corta' ? 0.76 : 0.885), 0, 0], [0, 0, 90], 18));
        var x = 0.684;
        JUEGOS[j].forEach(function (d) {
          L = L.concat(disco(s * (x + d[1] / 2), d[0], d[1], d[2]));
          x += d[1] + 0.003;
        });
        L.push(cil(0.043, 0.043, 0.04, NE, 3, [s * (x + 0.022), 0, 0], [0, 0, 90], 20));
      });
      return C.juntar(L);
    }, o.M || (o.ladea ? C.Mr(p, 0, rumbo || 0, o.ladea) : C.Mt(p, rumbo || 0)), {
      g: 'barra-' + j,
      linea: 0.0013
    });
  };
  G.mancuerna = function (ob, id, M, o) {
    o = o || {};
    pon(ob, id, function () {
      var c = o.c || NE,
        L = [cil(0.016, 0.016, 0.15, AC, 3, [0, 0, 0], [0, 0, 90], 14)];
      [-1, 1].forEach(function (s) {
        L.push({
          geo: new (T3().CylinderGeometry)(0.062, 0.062, 0.075, 6),
          color: c,
          tipo: 0,
          p: [s * 0.108, 0, 0],
          r: [0, 0, 90]
        }, cil(0.040, 0.040, 0.004, o.c2 || AM, 0, [s * 0.1475, 0, 0], [0, 0, 90], 20));
      });
      return C.juntar(L);
    }, M, {
      g: 'manc-' + (o.c || 'n') + (o.c2 || ''),
      linea: 0.0012
    });
  };
  G.pesaRusa = function (ob, id, p, ry, c, k) {
    pon(ob, id, function () {
      return C.juntar([torno([[0, 0], [0.075, 0], [0.085, 0.012], [0.112, 0.06], [0.116, 0.105], [0.098, 0.155], [0.055, 0.185], [0, 0.19]], c || NE, 0), {
        geo: new (T3().TorusGeometry)(0.062, 0.0165, 12, 30, Math.PI * 1.25),
        color: AC,
        tipo: 3,
        p: [0, 0.232, 0],
        r: [0, 0, -22]
      }, cil(0.05, 0.05, 0.004, AM, 0, [0, 0.105, 0.114], [90, 0, 0])]);
    }, C.Mt(p, ry || 0, k || 1), {
      g: 'rusa' + (c || 0),
      linea: 0.0013
    });
  };
  G.colchoneta = function (ob, id, p, ry, c, lar) {
    pon(ob, id, function () {
      var L = lar || 1.9;
      return C.juntar([caja(0.68, 0.014, L, c || RO, 2, [0, 0.007, 0]), caja(0.60, 0.004, 0.02, BL, 2, [0, 0.014, L / 2 - 0.07]), caja(0.60, 0.004, 0.02, BL, 2, [0, 0.014, -L / 2 + 0.07])]);
    }, C.Mt(p, ry || 0), {
      g: 'colch' + (c || 0) + (lar || ''),
      linea: 0.0010
    });
  };
  // paralelas: hb altura de las barras (0.30 bajas, 1.15 altas); an: medio ancho
  G.paralelas = function (ob, id, p, ry, hb, o) {
    o = o || {};
    var an = o.ancho || 0.245,
      L = o.largo || (hb > 0.6 ? 1.7 : 0.52);
    pon(ob, id, function () {
      var m = new C.Malla(),
        c = C.colorL(o.c || RO),
        n = C.colorL(NE),
        r = hb > 0.6 ? 0.021 : 0.0185;
      [-1, 1].forEach(function (s) {
        var x = s * an;
        m.tubo([[x, hb, -L / 2], [x, hb, L / 2]], r, c, 3, 14);
        [-1, 1].forEach(function (z) {
          var zz = z * L * 0.40;
          if (hb > 0.6) m.tubo([[x, hb, zz], [x, 0, zz]], 0.026, n, 3, 12);else {
            m.tubo([[x, hb, z * L * 0.36], [x, 0.02, z * L * 0.48]], 0.016, c, 3, 12);
            m.tubo([[x - 0.12, 0.016, z * L * 0.48], [x + 0.12, 0.016, z * L * 0.48]], 0.017, n, 0, 12);
          }
        });
      });
      if (hb > 0.6) [-1, 1].forEach(function (z) {
        m.viga([-an - 0.2, 0.02, z * L * 0.40], [an + 0.2, 0.02, z * L * 0.40], 0.05, 0.02, n, 3);
      });
      var pu = [];
      [-1, 1].forEach(function (s) {
        [-1, 1].forEach(function (z) {
          pu.push(bola(r * 1.15, NE, 0, [s * an, hb, z * L / 2]));
        });
      });
      pu.push({
        geo: m.geo(),
        propio: true,
        color: 0xffffff
      });
      return pu.length ? {
        a: m.geo(),
        b: C.juntar(pu.slice(0, 4))
      } : null;
    }.bind(null), C.Mt(p, ry || 0), {
      g: 'par' + hb + (o.c || '') + an,
      dos: true,
      linea: 0.0013
    });
    var q = ob[ob.length - 1],
      g = q.geo;
    if (g && g.a) {
      q.geo = g.a;
      ob.push(Object.assign({}, q, {
        id: id + 'p',
        geo: g.b
      }));
    }
  };
  // el rack de sentadilla: dos parantes con ganchos a la altura h
  G.rack = function (ob, id, p, ry, h) {
    h = h || 1.36;
    pon(ob, id, function () {
      var L = [],
        c = 0x33353B;
      [-1, 1].forEach(function (s) {
        var x = s * 0.56;
        L.push(caja(0.075, 2.3, 0.075, c, 3, [x, 1.15, -0.30]), caja(0.075, 2.3, 0.075, c, 3, [x, 1.15, -1.25]), caja(0.075, 0.07, 1.3, c, 3, [x, 0.035, -0.75]), caja(0.075, 0.075, 0.95, c, 3, [x, 2.26, -0.775]), caja(0.05, 0.035, 0.10, RO, 3, [x, h - 0.035, -0.22]), caja(0.05, 0.10, 0.022, RO, 3, [x, h + 0.005, -0.172]), caja(0.03, 0.05, 0.85, AM, 3, [x, 0.62, -0.775]));
        for (var i = 0; i < 12; i++) L.push(cil(0.011, 0.011, 0.079, 0x111214, 0, [x, 0.4 + i * 0.15, -0.30], [90, 0, 0], 10));
      });
      L.push(caja(1.195, 0.075, 0.075, c, 3, [0, 2.26, -1.25]), caja(1.195, 0.075, 0.075, c, 3, [0, 0.4, -1.25]), cil(0.017, 0.017, 1.12, AC, 3, [0, 2.26, -0.30], [0, 0, 90], 14));
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'rack' + h,
      linea: 0.0014
    });
  };
  G.banco = function (ob, id, p, ry) {
    pon(ob, id, function () {
      return C.juntar([blando([0, 0.42, 0], [0.145, 0.04, 0.60], 0.03, NE, 2), caja(0.08, 0.06, 1.0, RO, 3, [0, 0.35, 0]), caja(0.07, 0.34, 0.07, RO, 3, [0, 0.18, 0.42]), caja(0.07, 0.34, 0.07, RO, 3, [0, 0.18, -0.42]), caja(0.50, 0.045, 0.07, RO, 3, [0, 0.022, 0.42]), caja(0.50, 0.045, 0.07, RO, 3, [0, 0.022, -0.42])]);
    }, C.Mt(p, ry || 0), {
      g: 'banco',
      linea: 0.0013
    });
  };
  G.cajon = function (ob, id, p, ry, h) {
    h = h || 0.6;
    pon(ob, id, function () {
      var L = [caja(0.62, h, 0.62, 0xC79A62, 0, [0, h / 2, 0])];
      [-1, 1].forEach(function (z) {
        L.push(caja(0.18, 0.045, 0.004, 0x3A2A1C, 0, [0, h * 0.72, z * 0.311]));
      });
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'cajon' + h,
      linea: 0.0013
    });
  };
  G.bolsa = function (ob, id, p, t) {
    pon(ob, id, function () {
      return C.juntar([{
        prims: [K.prim.cajaR([0, -1.42, 0], [0.17, 0.52, 0.17], 0.165, 'libre', 0.01)],
        color: RO,
        tipo: 3,
        res: 0.03
      }, cil(0.173, 0.173, 0.06, NE, 2, [0, -1.10, 0]), cil(0.173, 0.173, 0.06, NE, 2, [0, -1.72, 0]), cil(0.008, 0.008, 0.95, AC, 3, [0, -0.46, 0], null, 8)]);
    }, C.Mr(p, 2 * Math.sin(t * 1.3), 0, 2 * Math.sin(t * 1.1 + 1)), {
      g: 'bolsa',
      linea: 0.0014
    });
  };
  // el mueble con mancuernas, contra una pared (mira a +z)
  G.mueble = function (ob, id, p, ry, n) {
    n = n || 8;
    pon(ob, id, function () {
      var W = n * 0.36,
        L = [];
      [-1, 1].forEach(function (s) {
        L.push(caja(0.06, 1.05, 0.50, 0x33353B, 3, [s * (W / 2 + 0.05), 0.52, 0]));
      });
      [0.32, 0.66, 1.0].forEach(function (y, f) {
        L.push(caja(W + 0.1, 0.035, 0.34, 0x4A4D55, 3, [0, y - 0.05, 0.03 - 0.05 * f], [14, 0, 0]));
        for (var i = 0; i < n; i++) {
          var x = -W / 2 + (i + 0.5) * 0.36,
            r = 0.052 + 0.007 * (2 - f) + 0.0022 * i;
          [-1, 1].forEach(function (z) {
            L.push({
              geo: new (T3().CylinderGeometry)(r, r, 0.09, 6),
              color: NE,
              tipo: 0,
              p: [x, y + r - 0.02 - z * 0.022, 0.03 - 0.05 * f + z * 0.095],
              r: [104, 0, 0]
            }, cil(r * 0.62, r * 0.62, 0.004, [AM, RO, VE][f], 0, [x, y + r - 0.02 - z * 0.034, 0.03 - 0.05 * f + z * 0.143], [104, 0, 0], 14));
          });
          L.push(cil(0.014, 0.014, 0.14, AC, 3, [x, y + r - 0.02, 0.03 - 0.05 * f], [104, 0, 0], 10));
        }
      });
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'mueble' + n,
      linea: 0.0011
    });
  };
  G.arbol = function (ob, id, p, ry) {
    pon(ob, id, function () {
      var L = [caja(0.5, 0.05, 0.5, 0x33353B, 3, [0, 0.025, 0]), caja(0.07, 1.25, 0.07, 0x33353B, 3, [0, 0.63, 0])];
      [[0.34, 0.225, RO], [0.80, 0.20, 0x2B4FA0], [1.14, 0.13, AM]].forEach(function (q) {
        [-1, 1].forEach(function (s) {
          disco(s * 0.10, q[1], 0.055, q[2]).concat(disco(s * 0.165, q[1], 0.055, q[2])).forEach(function (d) {
            d.p = [d.p[0], q[0], 0];
            L.push(d);
          });
        });
      });
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'arbol',
      linea: 0.0012
    });
  };
  // la maquina de cable: la torre con sus pesas; pesas: cuanto suben (metros)
  G.torre = function (ob, id, p, ry, sube) {
    pon(ob, id, function () {
      var L = [caja(0.7, 0.06, 0.8, 0x33353B, 3, [0, 0.03, 0.1]), caja(0.7, 0.08, 0.28, 0x33353B, 3, [0, 2.2, 0.0])];
      [-1, 1].forEach(function (s) {
        L.push(caja(0.07, 2.2, 0.10, 0x33353B, 3, [s * 0.31, 1.1, -0.1]), cil(0.012, 0.012, 2.1, AC, 3, [s * 0.10, 1.1, -0.1], null, 12));
      });
      for (var i = 0; i < 9; i++) L.push(caja(0.40, 0.052, 0.16, i < 5 ? NE : 0x4A4D55, 3, [0, 0.12 + i * 0.056, -0.1]));
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'torre',
      linea: 0.0013
    });
    pon(ob, id + 's', function () {
      var L = [];
      for (var i = 0; i < 4; i++) L.push(caja(0.40, 0.052, 0.16, i ? 0x4A4D55 : RO, 3, [0, 0.12 + (9 + i) * 0.056, -0.1]));
      return C.juntar(L);
    }, C.Mt(add(p, [0, sube || 0, 0]), ry || 0), {
      g: 'torres',
      linea: 0.0012
    });
  };

  /* ---------------- el gimnasio: 16 x 18 m, ventanales a +x, ladrillo a -x, el cartel TOR al fondo (-z) ----------------
     El sol entra siempre: las paredes no dan sombra. o.luz: 'dia' | 'noche' enciende los tubos del techo */
  var PISO0 = {
    alto: function () {
      return -0.06;
    },
    centro: [0, 0],
    rumbo: 0,
    largo: [-12, 12],
    ancho: [-12, 12],
    paso: 1.5,
    lejos: 500,
    arena: 0x8A8F86,
    arena2: 0x9DA095,
    ondas: 0,
    vuela: 0,
    suelo: 'pasto'
  };
  function ladrillos(m, x0, x1, y0, y1, pone, tonos, sem) {
    var h = 0.115,
      w = 0.34,
      f = 0;
    for (var y = y0; y < y1 - 0.02; y += h, f++) for (var x = x0 - f % 2 * w / 2; x < x1; x += w) {
      var a = Math.max(x0, x) + 0.006,
        b = Math.min(x1, x + w) - 0.006;
      if (b - a < 0.03) continue;
      var c = C.tonoL(tonos[Math.floor(azar(sem + f * 7.3 + x * 3.1) * tonos.length)], 0.85 + 0.3 * azar(sem + f * 3.7 + x * 5.7));
      pone(m, a, b, y + 0.005, Math.min(y1, y + h) - 0.005, c);
    }
  }
  G.sala = function (ob, o) {
    o = o || {};
    var X = 7,
      ZA = -7,
      ZB = 9,
      H = 4.6,
      L0 = {
        linea: 0,
        sombra: false
      },
      no = o.noche;
    pon(ob, 'gym-piso', function () {
      var L = [];
      for (var i = 0; i < 14; i++) for (var j = 0; j < 16; j++) {
        var k = 0.94 + 0.12 * azar(i * 3.1 + j * 7.7);
        L.push({
          geo: new (T3().BoxGeometry)(0.992, 0.05, 0.992),
          color: new (T3().Color)(0x5E6269).multiplyScalar(k).getHex(),
          p: [-X + 0.5 + i, -0.025, ZA + 0.5 + j]
        });
      }
      L.push(caja(2 * X, 0.04, ZB - ZA, 0x1C1D20, 0, [0, -0.03, 1]));
      [-1, 1].forEach(function (s) {
        L.push(caja(0.07, 0.003, ZB - ZA, AM, 0, [s * 4.4, 0.001, 1]));
      });
      return C.juntar(L);
    }, null, {
      linea: 0
    });
    pon(ob, 'gym-lad', function () {
      var m = new C.Malla(),
        to = [0xC67A5C, 0xB66A4E, 0xD08A6C, 0xAA6248];
      m.viga([-X - 0.10, H / 2, ZA], [-X - 0.10, H / 2, ZB], 0.075, H / 2, C.colorL(0xB9A898), 0);
      ladrillos(m, ZA, ZB, 0.9, H, function (g, a, b, y0, y1, c) {
        var i = g.v([-X, y0, a], [1, 0, 0], c, 0),
          j = g.v([-X, y0, b], [1, 0, 0], c, 0),
          k = g.v([-X, y1, b], [1, 0, 0], c, 0),
          l = g.v([-X, y1, a], [1, 0, 0], c, 0);
        g.cuad(i, l, k, j);
        g.cuad(i, j, k, l);
      }, to, 3);
      m.viga([-X + 0.01, 0.45, ZA], [-X + 0.01, 0.45, ZB], 0.03, 0.45, C.colorL(0x2B2D32), 0);
      m.viga([-X + 0.02, 0.92, ZA], [-X + 0.02, 0.92, ZB], 0.03, 0.025, C.colorL(AM), 0);
      return m.geo();
    }, null, L0);
    pon(ob, 'gym-fondo', function () {
      var L = [caja(2 * X + 0.4, H, 0.14, 0x56606E, 0, [0, H / 2, ZA - 0.07]), caja(2 * X + 0.4, H, 0.14, 0xD8D2C4, 0, [0, H / 2, ZB + 0.07]), caja(2 * X, 0.9, 0.03, 0x2B2D32, 0, [0, 0.45, ZB - 0.01]), caja(2 * X, 0.05, 0.04, AM, 0, [0, 0.92, ZB - 0.02])];
      for (var i = 0; i < 5; i++) L.push(caja(0.10, H, 0.06, 0x6E7886, 3, [-5.6 + i * 2.8, H / 2, ZA + 0.03]));
      return C.juntar(L);
    }, null, L0);
    var S = C.senal('gymTor', [['TOR', 0.74, '#14110F', '', 0.5]], 3.0, 1.15, {
      y: 0,
      postes: 0,
      fondo: '#FFD400',
      borde: '#14110F'
    });
    C.ponSenal(ob, 'gym-cartel', S, [0, 2.75, ZA + 0.10], 0, 1);
    var S2 = C.senal('gymTor2', [['CONSTANCIA', 0.50, '#FFD400', '', 0.5]], 3.6, 0.7, {
      y: 0,
      postes: 0,
      fondo: '#14110F',
      borde: '#FFD400'
    });
    C.ponSenal(ob, 'gym-cartel2', S2, [-X + 0.07, 2.9, 1.2], 90, 1);
    var S3 = C.senal('gymTor3', [['UNA MÁS', 0.60, '#F4F1EA', '', 0.5]], 3.2, 0.8, {
      y: 0,
      postes: 0,
      fondo: '#D9362B',
      borde: '#F4F1EA'
    });
    C.ponSenal(ob, 'gym-cartel3', S3, [0.6, 2.7, ZB - 0.04], 180, 1);
    pon(ob, 'gym-vent', function () {
      var L = [caja(0.16, 0.7, ZB - ZA, 0xD8D2C4, 0, [X + 0.08, 0.35, 1]), caja(0.16, 0.5, ZB - ZA, 0xD8D2C4, 0, [X + 0.08, H - 0.25, 1]), caja(0.22, 0.05, ZB - ZA, 0x33353B, 3, [X + 0.05, 0.72, 1])];
      for (var i = 0; i <= 8; i++) L.push(caja(i % 2 ? 0.06 : 0.14, 3.5, i % 2 ? 0.06 : 0.16, 0x33353B, 3, [X + 0.06, 2.35, ZA + i * 2]));
      [1.6, 2.7, 3.6].forEach(function (y) {
        L.push(caja(0.05, 0.045, ZB - ZA, 0x33353B, 3, [X + 0.06, y, 1]));
      });
      return C.juntar(L);
    }, null, L0);
    pon(ob, 'gym-ciudad', function () {
      var L = [];
      for (var i = 0; i < 60; i++) {
        var x = 46 + 90 * azar(i * 3.1),
          z = -130 + 260 * azar(i * 1.7),
          h = 6 + 24 * azar(i * 5.3) * (x / 70),
          w = 5 + 7 * azar(i * 2.3);
        L.push(caja(w, h, w * (0.7 + 0.6 * azar(i)), [0xD8CFC0, 0xC9A890, 0xB4C0CC, 0xE4DCCB, 0xA8B4C0][i % 5], 0, [x, h / 2 - 2, z]));
      }
      return C.juntar(L);
    }, null, L0);
    pon(ob, 'gym-techo', function () {
      var L = [caja(2 * X + 0.4, 0.06, ZB - ZA, 0x6A6E76, 0, [0, H + 0.36, 1])];
      for (var i = 0; i < 6; i++) {
        var z = ZA + 1 + i * 2.8;
        L.push(caja(2 * X, 0.05, 0.12, 0x24262A, 3, [0, H + 0.30, z]), caja(2 * X, 0.05, 0.12, 0x24262A, 3, [0, H - 0.02, z]));
        for (var j = 0; j < 14; j++) L.push(caja(0.035, 0.42, 0.035, 0x24262A, 3, [-X + 0.5 + j, H + 0.14, z], [0, 0, j % 2 ? 42 : -42]));
      }
      return C.juntar(L);
    }, null, L0);
    pon(ob, 'gym-tubos' + (no ? 'n' : ''), function () {
      var L = [];
      for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) L.push(caja(0.09, 0.05, 1.5, no ? 0xFFF2D6 : 0xF6F1E4, 7, [-4.4 + i * 4.4, H - 0.18, ZA + 3 + j * 4.6]));
      return C.juntar(L);
    }, null, L0);
    if (!o.vacio) {
      G.mueble(ob, 'gm1', [-6.55, 0, -2.4], 90, 10);
      G.mueble(ob, 'gm2', [-6.55, 0, 3.2], 90, 10);
      if (!o.sinRack) G.rack(ob, 'gr1', [-3.4, 0, -4.6], 0);
      G.arbol(ob, 'ga1', [-1.9, 0, -5.9], 0);
      G.torre(ob, 'gt1', [2.9, 0, -6.2], 0, 0);
      G.torre(ob, 'gt2', [4.4, 0, -6.2], 0, 0);
      G.banco(ob, 'gb1', [4.6, 0, -2.2], 20);
      G.cajon(ob, 'gc1', [5.9, 0, 2.6], 12);
      G.bolsa(ob, 'gbo', [5.6, 3.1, 5.6], o.t || 0);
      [0, 1, 2, 3].forEach(function (i) {
        G.pesaRusa(ob, 'gk' + i, [-0.6 + i * 0.36, 0, -6.4], 0, [RO, AM, VE, 0x2B4FA0][i], 0.9 + 0.1 * i);
      });
      G.banco(ob, 'gb2', [-4.6, 0, 6.6], 70);
      G.cajon(ob, 'gc2', [3.4, 0, 8.0], -8, 0.45);
      G.arbol(ob, 'ga2', [1.4, 0, 8.2], 0);
    }
  };

  /* ---------------- la cocina: la mesada de frente a z = 0.55 (alto 0.92), la pared al fondo a z = -2.2 ---------------- */
  G.cocina = function (ob, o) {
    o = o || {};
    var L0 = {
        linea: 0,
        sombra: false
      },
      Y = 0.92;
    pon(ob, 'co-piso', function () {
      var L = [];
      for (var i = -8; i < 8; i++) for (var j = -7; j < 9; j++) L.push(caja(0.495, 0.04, 0.495, (i + j) % 2 ? 0xE9DFC9 : 0xC26A48, 12, [i * 0.5 + 0.25, -0.02, j * 0.5 + 0.25]));
      return C.juntar(L);
    }, null, {
      linea: 0
    });
    pon(ob, 'co-pared', function () {
      var L = [caja(8, 3.2, 0.1, 0xF0DDB4, 0, [0, 1.6, -2.45]), caja(0.1, 3.2, 7, 0xE8D2A4, 0, [-4, 1.6, 0.6]), caja(0.1, 0.95, 7, 0xE8D2A4, 0, [4, 0.47, 0.6]), caja(0.1, 0.6, 7, 0xE8D2A4, 0, [4, 2.9, 0.6]), caja(8, 0.08, 7, 0xF6EEDC, 0, [0, 3.2, 0.6]), caja(8, 3.2, 0.1, 0xE8D2A4, 0, [0, 1.6, 4.1])];
      for (var i = 0; i < 26; i++) for (var j = 0; j < 4; j++) L.push(caja(0.292, 0.142, 0.012, j === 3 ? AM : new (T3().Color)(0xF7F3E8).multiplyScalar(0.93 + 0.08 * azar(i * 3 + j * 7)).getHex(), 12, [-3.75 + i * 0.3 + j % 2 * 0.15 * 0, 1.02 + j * 0.15, -2.395]));
      [0, 1, 2, 3].forEach(function (i) {
        L.push(caja(0.07, 1.7, 0.07, 0xF6EEDC, 0, [3.98, 1.78, -2.4 + i * 2.1]));
      });
      L.push(caja(0.06, 0.06, 7, 0xF6EEDC, 0, [3.98, 1.85, 0.6]));
      return C.juntar(L);
    }, null, L0);
    pon(ob, 'co-muebles', function () {
      var L = [caja(7.8, 0.86, 0.6, 0x2F6B57, 0, [0, 0.45, -2.1]), caja(7.9, 0.05, 0.66, 0xF1EBDD, 12, [0, 0.905, -2.08]), caja(7.8, 0.06, 0.56, NE, 0, [0, 0.03, -2.08])],
        i;
      for (i = 0; i < 8; i++) L.push(caja(0.92, 0.72, 0.02, 0x357A63, 0, [-3.4 + i * 0.97, 0.50, -1.79]), caja(0.22, 0.018, 0.03, AM, 3, [-3.4 + i * 0.97, 0.78, -1.765]));
      L.push(caja(1.05, 0.72, 0.022, 0xC9CED4, 3, [0.97, 0.50, -1.785]), caja(0.72, 0.36, 0.01, 0x1C1D20, 12, [0.97, 0.46, -1.77]), caja(0.8, 0.02, 0.05, 0x8E9296, 3, [0.97, 0.74, -1.75]), caja(1.0, 0.012, 0.52, 0x1C1D20, 12, [0.97, 0.935, -2.06]));
      [[0.74, -2.18], [1.2, -2.18], [0.74, -1.95], [1.2, -1.95]].forEach(function (q) {
        L.push({
          geo: new (T3().TorusGeometry)(0.085, 0.010, 8, 26),
          color: 0x5A5E66,
          tipo: 3,
          p: [q[0], 0.95, q[1]],
          r: [90, 0, 0]
        });
      });
      L.push(caja(2.6, 0.045, 0.28, 0xA87644, 0, [-1.6, 1.98, -2.28]), caja(2.6, 0.045, 0.28, 0xA87644, 0, [-1.6, 2.42, -2.28]));
      for (i = 0; i < 10; i++) {
        var x = -2.75 + i * 0.255,
          h = 0.12 + 0.12 * azar(i * 3.7),
          y = i % 2 ? 2.445 : 2.005;
        L.push(cil(0.062, 0.055, h, [RO, AM, BL, 0x3F7FA8, VE][i % 5], 12, [x, y + h / 2, -2.28]), cil(0.05, 0.05, 0.025, 0xA87644, 0, [x, y + h + 0.01, -2.28]));
      }
      L.push(blando([0.97, 2.28, -2.18], [0.52, 0.10, 0.24], 0.03, 0xC9CED4, 3), blando([0.97, 2.75, -2.26], [0.18, 0.42, 0.15], 0.02, 0xC9CED4, 3), blando([3.05, 1.05, -2.02], [0.43, 1.05, 0.36], 0.05, RO, 12), caja(0.86, 0.012, 0.01, 0x7A1C16, 0, [3.05, 1.42, -1.655]), caja(0.03, 0.38, 0.04, AC, 3, [2.70, 1.70, -1.64]), caja(0.03, 0.5, 0.04, AC, 3, [2.70, 1.05, -1.64]));
      return C.juntar(L);
    }, null, {
      linea: 0.0012
    });
    if (!o.sinMesa) pon(ob, 'co-mesa', function () {
      var L = [caja(2.7, 0.055, 0.86, 0xB98450, 0, [0, Y - 0.028, 0.72]), caja(2.5, 0.84, 0.62, BL, 0, [0, 0.43, 0.70]), caja(2.52, 0.08, 0.60, NE, 0, [0, 0.04, 0.70])];
      for (var i = 0; i < 7; i++) L.push(caja(2.7, 0.002, 0.004, 0x8A5C32, 0, [0, Y + 0.0005, 0.36 + i * 0.12]));
      for (i = 0; i < 5; i++) L.push(caja(0.012, 0.74, 0.01, 0xD8D2C4, 0, [-1 + i * 0.5, 0.47, 1.012]));
      return C.juntar(L);
    }, null, {
      linea: 0.0012
    });
    pon(ob, 'co-lamp', function () {
      return C.juntar([-0.75, 0.75].reduce(function (L, x) {
        return L.concat([cil(0.006, 0.006, 0.8, NE, 0, [x, 2.8, 0.7], null, 6), torno([[0.03, 0.18], [0.05, 0.16], [0.17, 0.02], [0.175, 0]], RO, 12, [x, 2.24, 0.7]), bola(0.055, 0xFFF2D6, 7, [x, 2.28, 0.7])]);
      }, []));
    }, null, {
      linea: 0.0011,
      sombra: false
    });
  };
  /* ---------------- para contar: el manometro, la lata, el cinturon suelto, la flecha ---------------- */
  // el manometro: r radio, k 0..1; mira a +z
  G.manometro = function (ob, id, M, k) {
    pon(ob, id, function () {
      var L = [cil(1, 1, 0.16, NE, 3, [0, 0, 0], [90, 0, 0], 56), cil(0.90, 0.90, 0.02, 0xFBF8F1, 12, [0, 0, 0.085], [90, 0, 0], 56), cil(0.16, 0.19, 0.5, AC, 3, [0, -1.18, 0], null, 24), {
        geo: new (T3().TorusGeometry)(0.95, 0.065, 12, 64),
        color: RO,
        tipo: 3,
        p: [0, 0, 0.075]
      }];
      for (var i = 0; i <= 20; i++) {
        var a = (225 - 270 * i / 20) * G2R,
          g = i % 5 === 0,
          u = i / 20;
        L.push(caja(g ? 0.045 : 0.022, g ? 0.17 : 0.10, 0.012, 0x14110F, 0, [Math.cos(a) * 0.62, Math.sin(a) * 0.62, 0.10], [0, 0, a / G2R - 90]), caja(0.150, 0.075, 0.010, u < 0.34 ? 0xC9C3B8 : u < 0.68 ? AM : VE, 0, [Math.cos(a) * 0.79, Math.sin(a) * 0.79, 0.099], [0, 0, a / G2R - 90]));
      }
      return C.juntar(L);
    }, M, {
      g: 'mano',
      linea: 0.0014
    });
    pon(ob, id + 'a', function () {
      return C.juntar([caja(0.05, 0.72, 0.022, RO, 0, [0, 0.26, 0.13]), cil(0.10, 0.10, 0.05, NE, 3, [0, 0, 0.125], [90, 0, 0], 28)]);
    }, M.clone().multiply(C.Mr([0, 0, 0], 0, 0, 135 - 270 * k)), {
      g: 'manoA',
      linea: 0.0010
    });
  };
  // la lata: k 0 entera .. 1 aplastada (alto 0.122 m)
  G.lata = function (ob, id, p, k, c) {
    var n = Math.round(clamp(k, 0, 1) * 14),
      u = n / 14;
    pon(ob, id, function () {
      var m = new C.Malla(),
        A = 40,
        F = 26,
        ant = null,
        col = C.colorL(c || RO),
        al = C.colorL(0xC9CED4),
        bl = C.colorL(BL),
        h = 0.122 * (1 - 0.66 * u),
        i,
        j;
      var q = function (i, j) {
        var v = i / F,
          a = j / A * 6.2832,
          r = 0.033 * (v < 0.06 ? lerp(0.80, 1, v / 0.06) : v > 0.90 ? lerp(1, 0.82, (v - 0.90) / 0.10) : 1),
          w = Math.sin(Math.PI * clamp((v - 0.05) / 0.87, 0, 1));
        r *= 1 + u * w * (0.16 * Math.sin(v * 26 + 1.4 * Math.sin(a * 2)) + 0.10 * Math.sin(a * 5 + v * 9));
        return [Math.cos(a) * r + u * 0.006 * Math.sin(v * 5), h * v, Math.sin(a) * r];
      };
      for (i = 0; i <= F; i++) {
        var f = [];
        for (j = 0; j < A; j++) {
          var P = q(i, j),
            a1 = q(i, j + 0.2),
            b1 = q(Math.min(F, i + 0.2), j),
            b0 = q(Math.max(0, i - 0.2), j),
            no = norma(cruz(sub(b1, b0), sub(a1, P))),
            v = i / F;
          f.push(m.v(P, no, v < 0.06 || v > 0.90 ? al : v > 0.38 && v < 0.58 ? bl : col, 3));
        }
        if (ant) for (j = 0; j < A; j++) m.cuad(ant[j], f[j], f[(j + 1) % A], ant[(j + 1) % A]);
        ant = f;
      }
      var ce = m.v([u * 0.006 * Math.sin(5), h * 0.985, 0], [0, 1, 0], al, 3),
        bo = [];
      for (j = 0; j < A; j++) {
        var w = q(F, j);
        bo.push(m.v(w, [0, 1, 0], al, 3));
      }
      for (j = 0; j < A; j++) m.tri(ce, bo[(j + 1) % A], bo[j]);
      return m.geo();
    }, C.Mt(p, 0), {
      g: 'lata' + n + (c || ''),
      linea: 0.0010
    });
    return 0.122 * (1 - 0.66 * u);
  };
  // el cinturon suelto, cerrado, de pie: el centro en el origen
  G.cinto = function (ob, id, M, c) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        n = 60,
        cu = C.colorL(c || 0x7A4322),
        hi = C.colorL(0xE8C890),
        i,
        f,
        ant = null;
      for (i = 0; i <= n; i++) {
        var a = i / n * 6.2832 + 1.5708,
          x = Math.cos(a),
          z = Math.sin(a),
          no = norma([x / 0.16, 0, z / 0.12]);
        f = [[0.168, -0.05, 1], [0.168, 0.05, 1], [0.157, 0.05, -1], [0.157, -0.05, -1]].map(function (q) {
          return m.v([x * q[0], q[1], z * (q[0] - 0.040)], mul(no, q[2]), cu, 2);
        });
        if (ant) {
          m.cuad(ant[0], ant[1], f[1], f[0]);
          m.cuad(ant[2], ant[3], f[3], f[2]);
          m.cuad(ant[1], ant[2], f[2], f[1]);
          m.cuad(ant[3], ant[0], f[0], f[3]);
        }
        ant = f;
      }
      [-0.041, 0.041].forEach(function (y) {
        var pt = [];
        for (i = 0; i <= n; i++) {
          a = i / n * 6.2832;
          pt.push([Math.cos(a) * 0.1685, y, Math.sin(a) * 0.1285]);
        }
        m.tubo(pt, 0.0016, hi, 0, 5);
      });
      return m.geo();
    }, M, {
      g: 'cinto' + (c || ''),
      linea: 0.0012
    });
    pon(ob, id + 'h', function () {
      return C.juntar([caja(0.052, 0.076, 0.010, 0xC9CED4, 3, [0.004, 0, 0.134]), caja(0.062, 0.090, 0.008, 0xAEB4BB, 3, [-0.055, 0, 0.126], [0, -16, 0])]);
    }, M, {
      g: 'cintoH',
      linea: 0.0010
    });
  };
  // una flecha: sale del origen hacia +z, largo 1
  G.flecha = function (ob, id, M, c) {
    pon(ob, id, function () {
      return C.juntar([cil(0.13, 0.13, 0.62, c || AM, 12, [0, 0, 0.31], [90, 0, 0], 24), cil(0, 0.32, 0.40, c || AM, 12, [0, 0, 0.80], [90, 0, 0], 28)]);
    }, M, {
      g: 'flecha' + (c || ''),
      linea: 0.0012,
      sombra: false
    });
  };
  var LCOCINA = Object.assign({}, PISO0, {
    arena: 0x6E8A4A,
    arena2: 0x86A05A
  });

  /* ============================================================
     LOS HUEVOS
     ============================================================ */
  function perfilH(r, n) {
    var P = [];
    for (var i = 0; i <= (n || 22); i++) {
      var a = i / (n || 22) * Math.PI,
        y = -Math.cos(a);
      P.push([Math.max(0, Math.sin(a)) * r * (1 - 0.13 * y), y * r * (y > 0 ? 1.42 : 1.16)]);
    }
    return P;
  } // el centro cerca de la parte ancha
  G.huevo = function (ob, id, M, o) {
    o = o || {};
    pon(ob, id, function () {
      return C.juntar([torno(perfilH(1, 30), o.c || 0xE8BE94, 0, null, null, 48)]);
    }, M, {
      g: 'huevo' + (o.c || ''),
      linea: o.linea == null ? 0.0011 : o.linea
    });
  };
  G.R = 0.0215; // el radio de un huevo de verdad: la matriz lleva esta escala
  // medio huevo duro, con el corte hacia arriba (+Y); k escala
  G.medio = function (ob, id, M, o) {
    pon(ob, id, function () {
      var P = perfilH(1, 30),
        T = T3(),
        n = 40,
        m = new C.Malla(),
        bl = C.colorL(0xFBF7EC),
        ye = C.colorL(0xFFB90A),
        i,
        j,
        ant = null;
      for (i = 0; i <= 30; i++) {
        var f = [];
        for (j = 0; j <= n / 2; j++) {
          var a = Math.PI + j / (n / 2) * Math.PI;
          f.push(m.v([Math.cos(a) * P[i][0], Math.sin(a) * P[i][0], P[i][1]], norma([Math.cos(a), Math.sin(a), P[i][1] * 0.6]), bl, 12));
        }
        if (ant) for (j = 0; j < n / 2; j++) m.cuad(ant[j], ant[j + 1], f[j + 1], f[j]);
        ant = f;
      }
      var ce = m.v([0, 0, 0], [0, 1, 0], bl, 12),
        pr = null;
      for (i = 0; i <= 60; i++) {
        var q = i <= 30 ? P[i] : [-P[60 - i][0], P[60 - i][1]],
          v = m.v([q[0], 0, q[1]], [0, 1, 0], bl, 12);
        if (pr != null) m.tri(ce, v, pr);
        pr = v;
      }
      return m.geo();
    }, M, {
      g: 'medioA',
      linea: 0.0010
    });
    pon(ob, id + 'y', function () {
      return C.juntar([bola(0.60, 0xFFB90A, 12, [0, 0.02, -0.06], [1, 0.16, 1])]);
    }, M, {
      g: 'medioY',
      linea: 0.0006
    });
  };
  // un huevo frito: la clara con el borde irregular y la yema; k escala (1 = 6 cm de radio)
  G.frito = function (ob, id, M, o) {
    o = o || {};
    pon(ob, id, function () {
      var m = new C.Malla(),
        n = 56,
        R = 7,
        ant = null,
        bl = C.colorL(0xFFFDF4),
        to = C.colorL(0xE0A860),
        rr = function (a) {
          return 0.066 * (1 + 0.16 * Math.sin(a * 3 + 1) + 0.09 * Math.sin(a * 5 + 2) + 0.05 * Math.sin(a * 9));
        };
      for (var i = 0; i <= R; i++) {
        var u = i / R,
          f = [];
        for (var j = 0; j < n; j++) {
          var a = j / n * 6.2832,
            r = rr(a) * u,
            y = 0.009 * Math.pow(1 - Math.pow(u, 5), 0.6) + 0.0012 * Math.sin(a * 7 + u * 9) * u,
            k = suave(0.90, 1, u);
          f.push(m.v([Math.cos(a) * r, y, Math.sin(a) * r], norma([Math.cos(a) * u * u * 0.9, 1, Math.sin(a) * u * u * 0.9]), {
            r: lerp(bl.r, to.r, k),
            g: lerp(bl.g, to.g, k),
            b: lerp(bl.b, to.b, k)
          }, 12));
        }
        if (ant) for (j = 0; j < n; j++) m.cuad(ant[j], ant[(j + 1) % n], f[(j + 1) % n], f[j]);
        ant = f;
      }
      return m.geo();
    }, M, {
      g: 'frito',
      linea: 0.0009
    });
    pon(ob, id + 'y', function () {
      return C.juntar([bola(0.0235, 0xFFB000, 12, [0.004, 0.010, -0.003], [1, 0.62, 1])]);
    }, M, {
      g: 'fritoY',
      linea: 0.0007
    });
  };
  G.yema = function (ob, id, p, r, M) {
    pon(ob, id, function () {
      return C.juntar([bola(1, 0xFFB000, 12, null, [1, 0.86, 1])]);
    }, M || C.Mt(p, 0, r), {
      g: 'yema',
      linea: 0.0008
    });
  };
  // la sarten: el centro del fondo en el origen, el mango hacia +z
  G.sarten = function (ob, id, M) {
    pon(ob, id, function () {
      return C.juntar([torno([[0, 0], [0.112, 0], [0.122, 0.006], [0.146, 0.044], [0.149, 0.045], [0.150, 0.041], [0.126, 0.001], [0.115, -0.006], [0, -0.006]], 0x2A2B2F, 3), blando([0, 0.040, 0.245], [0.0135, 0.0085, 0.105], 0.007, RO, 0, 0.007), caja(0.022, 0.010, 0.05, AC, 3, [0, 0.036, 0.155])]);
    }, M, {
      g: 'sarten',
      linea: 0.0011
    });
  };
  G.plato = function (ob, id, M) {
    pon(ob, id, function () {
      return C.juntar([torno([[0, 0.004], [0.082, 0.004], [0.092, 0.010], [0.128, 0.020], [0.131, 0.019], [0.095, 0.003], [0.08, 0], [0, 0]], BL, 12), {
        geo: new (T3().TorusGeometry)(0.118, 0.0022, 6, 48),
        color: RO,
        tipo: 12,
        p: [0, 0.0185, 0],
        r: [90, 0, 0]
      }]);
    }, M, {
      g: 'plato',
      linea: 0.0009
    });
  };
  // un vaso: el vidrio, y adentro los huevos crudos (nivel 0..1)
  G.vaso = function (ob, id, M, nivel, n) {
    if (nivel > 0.02) {
      var h = 0.012 + 0.098 * nivel;
      pon(ob, id + 'c', function () {
        return C.juntar([cil(0.0335, 0.0285, 1, 0xF7E9B8, 12, [0, 0.5, 0])]);
      }, M.clone().multiply(C.Mt([0, 0.011, 0], 0, [1, h - 0.011, 1])), {
        g: 'vasoC',
        linea: 0
      });
      for (var i = 0; i < (n || 3); i++) {
        var a = i * 2.2 + 0.4;
        G.yema(ob, id + 'y' + i, null, 0, M.clone().multiply(C.Mt([Math.cos(a) * 0.0135, h + 0.003 - 0.006 * i * 0.3, Math.sin(a) * 0.0135], 0, 0.0168)));
      }
    }
    pon(ob, id, function () {
      return C.juntar([torno([[0, 0], [0.031, 0], [0.0325, 0.004], [0.039, 0.142], [0.0372, 0.142], [0.0305, 0.010], [0, 0.009]], 0xDDEBF0, 14)]);
    }, M, {
      g: 'vaso',
      linea: 0,
      sombra: false
    });
  };
  G.carton = function (ob, id, M, faltan) {
    pon(ob, id, function () {
      var L = [blando([0, 0.016, 0], [0.155, 0.016, 0.055], 0.008, 0xA9A294, 0, 0.012)];
      return C.juntar(L);
    }, M, {
      g: 'carton',
      linea: 0.0010
    });
    for (var i = 0; i < 12; i++) if (!(faltan > i)) G.huevo(ob, id + 'h' + i, M.clone().multiply(C.Mt([(i % 6 - 2.5) * 0.049, 0.040, i < 6 ? 0.025 : -0.025], 0, 0.0205)), {
      c: i % 5 === 2 ? 0xF4E3CC : 0
    });
  };

  // la luz del gimnasio (el sol entra por los ventanales) y la de la cocina a la manana
  C.LUZ.gym = {
    sol: [0.70, 0.46, 0.40],
    solC: 0xFFE4C0,
    solK: 1.50,
    amb: 0xA4BADC,
    ambK: 0.60,
    hor: 0xF0E2D0,
    horK: 0.55,
    reb: 0xB89C88,
    rebK: 0.46,
    niebla: 0xDCDCDA,
    nieblaSol: 0xFFECD0,
    dens: 0.0020,
    blando: 0.016,
    cielo: {
      alto: 0x4C8ACC,
      medio: 0xA8CBE4,
      bajo: 0xF2E8D6,
      halo: 0xFFE8C0,
      haloK: 0.8,
      nubes: 0.6,
      nube: 0xFFF7EA,
      tam: 1.6
    }
  };
  C.LUZ.cocina = {
    sol: [0.66, 0.42, 0.55],
    solC: 0xFFE2B4,
    solK: 1.38,
    amb: 0xB4C4DC,
    ambK: 0.52,
    hor: 0xF6E4C8,
    horK: 0.52,
    reb: 0xD8A880,
    rebK: 0.44,
    niebla: 0xF0E2CC,
    nieblaSol: 0xFFECD0,
    dens: 0.0020,
    blando: 0.020,
    cielo: C.LUZ.gym.cielo
  };
  // la camiseta sin dorsal: solo la T de la gorra
  var _liso = null;
  C.LISO = function () {
    if (_liso) return _liso;
    var c = document.createElement('canvas'),
      g = c.getContext('2d');
    c.width = 1024;
    c.height = 352;
    _liso = new global.THREE.CanvasTexture(c);
    C.conLetras(_liso, function () {
      g.clearRect(0, 0, 1024, 352);
      g.fillStyle = '#FBF8F1';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '250px "Archivo Black", Arial Black, Arial';
      g.fillText('T', 768, 190);
    });
    return _liso;
  };
  C.sitio = sitio;
  C.G = G;
  Object.assign(C, {
    agarraBarra: agarra,
    sentadilla: sentadilla,
    pesoMuerto: pesoMuerto,
    press: press,
    curl: curl,
    enPuno: enPuno,
    puenteCadera: puente,
    plancha: plancha,
    lsit: lsit,
    sentadoEn: sentado,
    PISO0: PISO0,
    LCOCINA: LCOCINA,
    pieza: {
      caja: caja,
      cil: cil,
      bola: bola,
      torno: torno,
      blando: blando,
      pon: pon,
      disco: disco
    }
  });
})(window);
