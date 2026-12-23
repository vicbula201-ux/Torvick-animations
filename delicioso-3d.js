/* GENERADO por compilar.js desde delicioso-3d.jsx — no editar a mano. */
/* ============================================================
   DELICIOSO (diciembre de 2026) — id: delicioso-3d
   Ejercicios para la salud sexual, en el estilo cine y sin nada explicito (docs/temas.md): la manguera que se corta, el
   girasol que se levanta. Con la voz de Victor.
   Fuentes: Dorey 2004 (suelo pelvico: 40 % recupero la funcion normal a los 6 meses), Gerbild 2018 (160 min de cardio
   por semana durante 6 meses bajan los problemas de ereccion).
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    ve = global.CINET.vec,
    add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    norma = ve.norma,
    lerp = C.lerp,
    clamp = C.clamp,
    suave = C.suave,
    curva = C.curva,
    azar = C.azar,
    LUZ = C.LUZ,
    G = C.G,
    P = C.pieza,
    pon = P.pon;
  var k = C.kit('delicioso-3d', {}),
    Z = k.Z,
    TOR = k.TOR,
    plano = k.plano,
    habla = k.habla,
    corre = k.corre;
  var de = function (o) {
      return Object.assign({}, TOR, o);
    },
    AB = de({
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    UNA = de({
      manoL: 'abierta'
    });
  var SER = function (t) {
      return {
        boca: 'seria',
        cejas: 0.5,
        parpado: C.parpado(t, 0.4)
      };
    },
    ESF = function (t) {
      return {
        boca: 'dientes',
        cejas: 0.9,
        parpado: 0.25 + 0.2 * Math.sin(t * 9)
      };
    },
    BIEN = function (t) {
      return {
        boca: 'sonrisa',
        cejas: 0.1,
        feliz: true,
        parpado: C.parpado(t, 0.2)
      };
    },
    FELIZ = function () {
      return {
        boca: 'abierta',
        abre: 0.7,
        feliz: true,
        cejas: 0.1,
        parpado: 0
      };
    };
  function parado(u, o) {
    return C.parado(u, Object.assign({
      ancho: 0.14,
      peso: 0
    }, o || {}));
  }
  function colch(ob, c, p) {
    G.colchoneta(ob, 'co', p || [0, 0, 0.02], 0, c || 0xD9362B, 1.9);
  }

  /* ---------------- 1 · el gancho ---------------- */
  habla(0, 1.30, 'haz esto', 'azotea', {
    gesto: 'explica',
    rumbo: 8,
    cam: [[0.65, 1.42, 2.3], [0, 1.28, 0], [0.45, 1.44, 1.95], [0, 1.32, 0], 46]
  });
  function pte(P0, o) {
    return function (u) {
      return C.puenteCadera(u, Object.assign({
        p: [0, 0, 0],
        k: clamp(curva(P0, u), 0, 1)
      }, o || {}));
    };
  }
  plano(1.30, 2.24, 'uno', 'playa', {
    modelo: AB,
    pose: pte([[0, 0.05], [0.7, 1], [1.2, 1]]),
    cara: ESF,
    sombraR: 2.2,
    obj: function (ob) {
      colch(ob);
    },
    cam: [[2.9, 0.65, 1.7], [0, 0.40, 0.22], [2.8, 0.55, 1.2], [0, 0.40, 0.18], 52]
  });
  plano(2.24, 3.49, 'delicioso', 'tarima', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
          p: [-0.42, 0, 0.35],
          rumbo: 10
        }),
        s = C.sitio([-0.42, 0, 0.35], 10);
      C.lleva(p, 'R', s.w(0.055, 1.315, 0.155), suave(0.0, 0.4, u), {
        polo: s.d(-0.8, -1, 0.2),
        dedos: s.d(1, 0.18, 0.05),
        pulgar: s.d(0, 1, 0.1)
      });
      p.cabeza[1] += 10;
      p.cabeza[2] += 6;
      return p;
    },
    cara: function (t) {
      return {
        boca: 'sonrisa',
        cejas: 0.2,
        alza: 0.4 + 0.5 * Math.abs(Math.sin((t - 2.5) * 9)),
        parpado: 0.1
      };
    },
    sombra: function () {
      return [0, 0, 0, 2.8];
    },
    obj: function (ob, u) {
      G.corazon(ob, 'co', C.Mr([0.42, 1.55 + 0.03 * Math.sin(u * 3), -0.45], 0, -10 + 10 * Math.sin(u * 2), 0).multiply(C.Mt([0, 0, 0], 0, 0.40 * suave(-0.05, 0.25, u) * C.late(u * 1.4) + 0.001)));
    },
    luces: C.reflector([0.1, 3.3, 0.9], 1.0, 0xFFB0A0),
    cam: [[0.4, 1.15, 3.6], [0, 1.28, 0], [0.15, 1.22, 3.15], [0, 1.30, 0], 48],
    polvo: function (e, u) {
      C.papelitos(e, u, [0.1, 0.3, -0.4], {
        n: 140,
        radio: 3,
        alto: 4,
        desde: 0.1
      });
    }
  });

  /* ---------------- 2 · kegel ---------------- */
  plano(3.49, 5.20, 'kegel', 'gym', {
    modelo: AB,
    pose: pte([[0, 0], [3, 0]]),
    cara: SER,
    sombraR: 2.2,
    sala: {
      sinRack: true
    },
    obj: function (ob) {
      colch(ob);
    },
    cam: [[1.9, 1.95, 2.1], [0, 0.30, 0.28], [2.2, 1.35, 1.7], [0, 0.32, 0.22], 52]
  });
  // la manguera: el agua se corta y vuelve. on(e) dice si a la hora e salia agua
  function boqui(F) {
    var h = C.enPuno(F, 'R');
    return {
      o: h.o,
      d: h.eje
    };
  }
  function riega(ob, F, u, on, id) {
    var b = boqui(F),
      d = b.d,
      o = add(b.o, mul(d, 0.15)),
      s = C.sitio([0, 0, 0], 0),
      pt = [add(b.o, mul(d, 0.02)), add(b.o, mul(d, -0.09)), add(b.o, [-0.05, -0.12, -0.13]), add(b.o, [-0.14, -0.55, -0.10]), [-0.46, 0.05, 0.42], [-0.62, 0.02, 0.10], [-1.10, 0.02, -0.40], [-2.0, 0.02, -0.7], [-3.4, 0.02, -0.4]],
      m = new C.Malla(),
      f = [],
      i;
    var cr = new global.THREE.CatmullRomCurve3(pt.map(function (p) {
      return new global.THREE.Vector3(p[0], p[1], p[2]);
    }), false, 'centripetal');
    for (i = 0; i <= 60; i++) {
      var q = cr.getPoint(i / 60);
      f.push([q.x, q.y, q.z]);
    }
    m.tubo(f, 0.017, C.colorL(0x14905F), 0, 12);
    ob.push({
      id: id + 'm',
      geo: m.geo(),
      linea: 0.0011
    });
    pon(ob, id + 'p', function () {
      return C.juntar([P.cil(0.021, 0.021, 0.16, 0x26272B, 0, [0, 0, 0], [90, 0, 0], 20), P.cil(0.030, 0.021, 0.07, 0xFFC800, 3, [0, 0, 0.115], [90, 0, 0], 20)]);
    }, C.Me(b.o, norma(ve.cruz([0, 1, 0], d)), norma(ve.cruz(d, norma(ve.cruz([0, 1, 0], d)))), d), {
      linea: 0.0010
    });
    var V = 3.6,
      w = new C.Malla(),
      seg = [],
      cc = C.colorL(0x9FD8F2),
      T = 0.86;
    for (i = 0; i <= 44; i++) {
      var a = i / 44 * T,
        g = add(add(o, mul(d, V * a)), [0, -4.9 * a * a, 0]);
      if (on(u - a) && g[1] > 0.0) seg.push(g);else {
        if (seg.length > 2) w.tubo(seg, 0.013, cc, 12, 8);
        seg = [];
      }
    }
    if (seg.length > 2) w.tubo(seg, 0.013, cc, 12, 8);
    if (w.geo && (seg.length > 2 || on(u - 0.4))) ob.push({
      id: id + 'w',
      geo: w.geo(),
      linea: 0.0005,
      sombra: false
    });
  }
  function gotas(e, F, u, on) {
    var b = boqui(F),
      o = add(b.o, mul(b.d, 0.15)),
      V = 3.6;
    for (var i = 0; i < 150; i++) {
      var v = 1.05,
        h = (u + 9 + i * v / 150) % v,
        a = h;
      if (!on(u - a)) continue;
      var x = (azar(i * 3.1) - 0.5) * 0.30,
        y = (azar(i * 5.3) - 0.5) * 0.24,
        p = add(add(o, mul(b.d, V * (0.94 + 0.12 * azar(i * 7)) * a)), [x * a, y * a - 4.9 * a * a, 0]);
      if (p[1] < 0.02) continue;
      e(p[0], p[1], p[2], 0.006 + 0.006 * azar(i), 0, 1.6, 1, 0, 0.80, 0.93, 1.0, 0.85);
    }
  }
  function poseR(u) {
    var p = parado(u, {
        rumbo: 0
      }),
      s = C.sitio([0, 0, 0], 0);
    C.agarraBarra(p, 'R', s.w(-0.20, 1.13 + 0.008 * Math.sin(u * 3), 0.33), s.d(-0.9, -0.7, -0.5), s.d(0, -1, 0.15), s.d(0, 0.15, 1));
    C.lleva(p, 'L', s.w(0.205, 1.02, 0.045), 1, {
      polo: s.d(1, 0.05, -0.45),
      dedos: s.d(-0.35, -0.45, 1),
      pulgar: s.d(-0.3, 0.9, 0.35)
    });
    return p;
  }
  var CORTA = function (e) {
      return e < 1.36;
    },
    VUELVE = function (e) {
      return e > 0.22;
    };
  function plantas(ob, o) {
    o = o || {};
    pon(ob, 'mac', function () {
      var L = [P.caja(1.7, 0.42, 0.5, 0xA0603E, 0, [0, 0.21, 0]), P.caja(1.56, 0.03, 0.38, 0x4A3222, 0, [0, 0.42, 0])];
      for (var i = 0; i < 26; i++) L.push(P.bola(0.10 + 0.07 * azar(i * 3), [0x4E7F34, 0x6B9A40, 0x3E6E32][i % 3], 0, [-0.7 + 1.4 * azar(i * 7), 0.46 + 0.12 * azar(i * 5), 0.16 - 0.32 * azar(i * 9)]));
      for (i = 0; i < 9; i++) L.push(P.bola(0.045, [0xD9362B, 0xFFC800, 0xF4F1EA][i % 3], 0, [-0.66 + i * 0.165, 0.66 + 0.06 * azar(i), 0.05 * (i % 3 - 1)]));
      return C.juntar(L);
    }, C.Mt(o.p || [-0.20, 0, 2.02], o.r || 0), {
      linea: 0.0012
    });
  }
  plano(5.20, 7.90, 'como si cortaras', 'azotea', {
    modelo: UNA,
    pose: function (u) {
      var p = poseR(u),
        a = suave(1.30, 1.42, u);
      p.hombroL = p.hombroR = 10 * a;
      p.cabeza[0] += 6;
      p.cabeza[1] -= 6;
      return p;
    },
    cara: function (t) {
      return t < 6.54 ? BIEN(t) : {
        boca: 'dientes',
        cejas: 0.8,
        parpado: 0.75
      };
    },
    sombra: function () {
      return [0, 0, 0.9, 2.8];
    },
    obj: function (ob, u, t, F) {
      riega(ob, F[0], u, CORTA, 'mg');
      plantas(ob);
    },
    polvo: function (e, u, t, F) {
      gotas(e, F[0], u, CORTA);
    },
    cam: [[4.0, 1.35, 2.3], [-0.05, 1.12, 1.12], [3.8, 1.25, 2.4], [-0.05, 1.12, 1.10], 60]
  });
  function reloj(ob, id, p, ry, kk, u) {
    pon(ob, id, function () {
      var L = [P.cil(0.42, 0.42, 0.08, 0xD9362B, 12, [0, 0, 0], [90, 0, 0], 56), P.cil(0.37, 0.37, 0.02, 0xFBF8F1, 12, [0, 0, 0.045], [90, 0, 0], 56), P.cil(0.05, 0.05, 0.10, 0x26272B, 3, [0, 0.47, 0], null, 20), P.cil(0.085, 0.085, 0.05, 0xD9362B, 3, [0, 0.54, 0], null, 24)];
      for (var i = 0; i < 12; i++) {
        var a = i * 30 * C.G2R;
        L.push(P.caja(0.022, i % 3 ? 0.045 : 0.075, 0.01, 0x14110F, 0, [Math.sin(a) * 0.315, Math.cos(a) * 0.315, 0.058], [0, 0, -i * 30]));
      }
      return C.juntar(L);
    }, C.Mt(p, ry), {
      g: 'crono',
      linea: 0.0013
    });
    pon(ob, id + 'a', function () {
      return C.juntar([P.caja(0.026, 0.31, 0.014, 0xD9362B, 0, [0, 0.11, 0.072]), P.cil(0.036, 0.036, 0.03, 0x26272B, 3, [0, 0, 0.07], [90, 0, 0], 20)]);
    }, C.Mt(p, ry).multiply(C.Mr([0, 0, 0], 0, 0, -360 * kk)), {
      g: 'cronoA',
      linea: 0.0009
    });
  }
  plano(7.90, 9.85, 'cinco segundos', 'gym', {
    modelo: AB,
    pose: pte([[0, 0.0], [3, 0.0]]),
    cara: ESF,
    sala: {
      sinRack: true
    },
    sombraR: 2.4,
    obj: function (ob, u) {
      colch(ob);
      reloj(ob, 'rj', [-0.75, 0.62, 0.05], 68, Math.min(1, u / 1.75), u);
      G.pedestal(ob, 'pe', [-0.78, 0, 0.05], 0.18, 0.17);
    },
    cam: [[2.8, 1.05, 1.5], [-0.1, 0.55, 0.22], [2.55, 0.95, 1.25], [-0.1, 0.55, 0.22], 52]
  });
  plano(9.85, 10.85, 'sueltalo', 'azotea', {
    modelo: UNA,
    pose: poseR,
    cara: FELIZ,
    sombra: function () {
      return [0, 0, 0.9, 2.8];
    },
    obj: function (ob, u, t, F) {
      riega(ob, F[0], u, VUELVE, 'mg');
      plantas(ob);
    },
    polvo: function (e, u, t, F) {
      gotas(e, F[0], u, VUELVE);
    },
    cam: [[1.25, 1.05, 2.9], [-0.10, 1.18, 0.4], [1.05, 1.10, 2.7], [-0.10, 1.18, 0.4], 52]
  });

  /* ---------------- 3 · el estudio ---------------- */
  var CAM = [0xF4F1EA, 0x9AA2AE, 0xC9C3B8, 0x7C8696, 0xE2DCCF],
    PEL = [0x3A2A20, 0x1E1A18, 0x6B4A2E, 0x8A8780, 0x2A2220];
  function hombre(i, o) {
    var x = -1.32 + i % 5 * 0.66,
      z = i < 5 ? 0.1 : -0.95,
      xx = x + (i < 5 ? 0 : 0.33) - 0.16,
      si = i === 1 || i === 3 || i === 5 || i === 8;
    return {
      lejos: true,
      modelo: {
        lejos: true,
        gorra: false,
        mochila: false,
        dorsal: false,
        polainas: false,
        pelo: PEL[i % 5],
        colores: {
          camiseta: o && o.t1 && si ? 0xFFC800 : CAM[i % 5],
          short: [0x26272B, 0x2B3550][i % 2]
        }
      },
      pose: function (u) {
        var a = o && si ? suave(o.t0 + i * 0.05, o.t0 + 0.35 + i * 0.05, u) : 0,
          s = Math.max(0, Math.sin((u + i * 0.13) * 7)) * 0.10 * a,
          p = parado(u + i * 1.7, {
            p: [xx, s, z],
            rumbo: i * 37 % 11 - 5
          });
        if (a > 0) C.festeja(p, u + i, a, {
          vel: 7
        });else {
          p.cabeza[0] += 10;
          p.torax[0] += 4;
        }
        return p;
      },
      cara: function (t) {
        return {
          boca: o && si && t > 15.4 ? 'sonrisa' : 'seria',
          cejas: 0.1,
          parpado: C.parpado(t, i * 0.7)
        };
      }
    };
  }
  var IDX = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  plano(10.85, 14.20, 'los hombres', 'gym', {
    figs: IDX.map(function (i) {
      return hombre(i);
    }),
    sala: {
      sinRack: true
    },
    sombra: function () {
      return [0, 0, -0.4, 3.6];
    },
    cam: [[-1.9, 1.45, 3.1], [-0.55, 1.12, -0.3], [1.5, 1.45, 3.3], [0.45, 1.12, -0.3], 52, 3.2]
  });
  plano(14.20, 17.40, 'cuatro de diez', 'gym', {
    figs: IDX.map(function (i) {
      return hombre(i, {
        t0: 1.15,
        t1: 1
      });
    }),
    sala: {
      sinRack: true
    },
    sombra: function () {
      return [0, 0, -0.4, 3.6];
    },
    cam: [[0.2, 1.9, 5.5], [0, 1.05, -0.3], [0.0, 1.55, 4.7], [0, 1.05, -0.3], 52, 5]
  });
  // el girasol: b 1 marchito .. 0 derecho
  function girasol(ob, id, p, b, ab) {
    var m = new C.Malla(),
      pt = [],
      v = C.colorL(0x4E8F3A),
      x = 0,
      y = 0.36,
      i,
      an = 0,
      N = 24,
      L = 1.02;
    for (i = 0; i <= N; i++) {
      pt.push([p[0] + x, p[1] + y, p[2]]);
      an = b * 168 * C.G2R * Math.pow(i / N, 1.6);
      x += Math.sin(an) * L / N;
      y += Math.cos(an) * L / N;
    }
    m.tubo(pt, function (q) {
      return 0.022 - 0.008 * q;
    }, v, 0, 12);
    ob.push({
      id: id + 't',
      geo: m.geo(),
      linea: 0.0011
    });
    pon(ob, id + 'm', function () {
      return C.juntar([P.torno([[0, 0], [0.16, 0], [0.205, 0.30], [0.225, 0.30], [0.225, 0.36], [0.19, 0.36], [0.18, 0.33], [0, 0.33]], 0xC26A48, 0, null, null, 44), P.cil(0.18, 0.18, 0.01, 0x4A3222, 0, [0, 0.335, 0], null, 40)]);
    }, C.Mt(p, 0), {
      linea: 0.0012
    });
    var up = [Math.sin(an), Math.cos(an), 0],
      fr = norma([up[0] * 0.55 + 0.0, up[1] * 0.35 - 0.12 * b, 0.90]),
      X = norma(ve.cruz(up, fr)),
      Y = ve.cruz(fr, X),
      M = C.Me(pt[N], X, Y, fr),
      e = Math.round(clamp(ab, 0, 1) * 8);
    pon(ob, id + 'f' + e, function () {
      var L = [P.cil(0.125, 0.125, 0.045, 0x5A3820, 0, [0, 0, 0.03], [90, 0, 0], 32), P.bola(0.115, 0x6B4526, 0, [0, 0, 0.045], [1, 1, 0.32])],
        w = e / 8;
      for (var i = 0; i < 18; i++) {
        var a = i * 20 * C.G2R,
          r = lerp(0.13, 0.195, w),
          z = lerp(0.10, 0.022, w) + i % 2 * 0.008;
        L.push(P.bola(0.10, i % 2 ? 0xFFC800 : 0xFFB400, 0, [Math.cos(a) * r, Math.sin(a) * r, z], [1.05, 0.36, 0.10], [0, 0, i * 20]));
      }
      return C.juntar(L);
    }, M, {
      linea: 0.0011
    });
    [[0.35, 1], [0.55, -1]].forEach(function (q, j) {
      var o = pt[Math.round(q[0] * N)];
      pon(ob, id + 'h' + j, function () {
        return C.juntar([P.bola(0.15, 0x4E8F3A, 0, [0.14, 0, 0], [1, 0.10, 0.48])]);
      }, C.Mr(o, 0, q[1] > 0 ? -20 : 200, lerp(24, -58, b)), {
        g: 'hoja',
        linea: 0.0010
      });
    });
  }
  plano(17.40, 21.34, 'se levanta', 'azotea', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
          p: [-0.52, 0, 0.0],
          rumbo: 34
        }),
        s = C.sitio([-0.52, 0, 0], 34),
        a = suave(1.55, 2.2, u);
      C.gesto(p, u, 0, 'jarra', 34, {
        kg: 1 - suave(1.1, 1.6, u)
      });
      C.festeja(p, u, a, {
        vel: 7
      });
      p.cabeza[0] += lerp(12, -4, suave(0.6, 1.8, u));
      return p;
    },
    cara: function (t) {
      return t < 18.7 ? SER(t) : FELIZ(t);
    },
    sombra: function () {
      return [0, 0, 0, 2.6];
    },
    obj: function (ob, u) {
      var b = 1 - suave(0.45, 1.75, u) - 0.05 * Math.sin((u - 1.75) * 9) * Math.exp(-(u - 1.75) * 2.5) * (u > 1.75 ? 1 : 0);
      G.pedestal(ob, 'pe', [0.28, 0, 0.12], 0.27, 0.22);
      girasol(ob, 'gi', [0.28, 0.25, 0.12], clamp(b, -0.1, 1), suave(1.1, 2.0, u));
    },
    polvo: function (e, u) {
      if (u > 1.9) C.papelitos(e, u, [0.4, 0.8, 0], {
        n: 130,
        radio: 2.4,
        alto: 3,
        desde: 1.9
      });
    },
    cam: [[0.55, 1.20, 3.6], [0.05, 1.10, 0], [0.25, 1.25, 3.3], [0.02, 1.18, 0], 52]
  });

  /* ---------------- 4 · puente y plancha ---------------- */
  plano(21.34, 23.70, 'puente', 'playa', {
    modelo: AB,
    pose: pte([[0, 0], [1.6, 0.0], [2.4, 0.18]]),
    cara: SER,
    sombraR: 2.3,
    obj: function (ob) {
      colch(ob, 0x2B4FA0);
    },
    cam: [[2.5, 1.55, 2.3], [0, 0.34, 0.24], [2.95, 0.72, 1.4], [0, 0.40, 0.18], 52]
  });
  plano(23.70, 25.95, 'aprieta arriba', 'azotea', {
    modelo: AB,
    pose: pte([[0, 0.05], [0.7, 1], [2.4, 1]]),
    cara: ESF,
    sudor: 0.4,
    sombraR: 2.3,
    obj: function (ob, u) {
      colch(ob);
    },
    cam: [[2.4, 0.36, 1.9], [0, 0.46, 0.20], [2.8, 0.55, 1.1], [0, 0.46, 0.15], 52]
  });
  plano(25.95, 27.19, 'bajando lento', 'azotea', {
    modelo: AB,
    pose: pte([[0, 1], [1.2, 0.12], [1.6, 0.05]]),
    cara: SER,
    sudor: 0.4,
    sombraR: 2.3,
    obj: function (ob, u) {
      colch(ob);
    },
    cam: [[-2.7, 0.95, 1.7], [0, 0.45, 0.20], [-2.6, 0.75, 1.5], [0, 0.38, 0.20], 52]
  });
  function pla(o) {
    return function (u) {
      return C.plancha(u, Object.assign({
        p: [0, 0, 0],
        tiembla: 0.5
      }, o || {}));
    };
  }
  plano(27.19, 29.50, 'plancha', 'deposito', {
    modelo: de({}),
    pose: pla(),
    cara: SER,
    sudor: 0.4,
    sombraR: 2.3,
    obj: function (ob) {
      colch(ob, 0x14905F, [0, 0, -0.1]);
    },
    cam: [[2.9, 0.95, 2.1], [0, 0.44, 0.05], [2.0, 0.45, 2.7], [0, 0.44, 0.15], 52]
  });
  plano(29.50, 32.28, 'treinta segundos', 'tarima', {
    modelo: de({}),
    pose: pla({
      tiembla: 1.4
    }),
    cara: ESF,
    sudor: 0.9,
    sombraR: 2.6,
    obj: function (ob, u) {
      colch(ob, 0xD9362B, [0, 0, -0.1]);
      reloj(ob, 'rj', [-0.70, 0.80, -0.35], 40, Math.min(0.5, u / 1.55 * 0.5), u);
      G.pedestal(ob, 'pe', [-0.72, 0, -0.38], 0.18, 0.34);
    },
    polvo: function (e, u, t, F) {
      C.sudor(e, u, F[0], 6);
    },
    cam: [[1.5, 0.45, 2.6], [-0.12, 0.62, 0.0], [1.2, 0.60, 2.35], [-0.12, 0.62, 0.0], 50]
  });

  /* ---------------- 5 · cardio ---------------- */
  corre(32.28, 34.90, 'corre', 'playa', {
    corr: {
      x: -2.6,
      z: -5.5,
      v: 3.5
    },
    sudor: 0.5,
    cam: function (g, q, t) {
      var m = C.mano(t, 0.03, 5);
      return {
        p: [g[0] + lerp(1.9, 1.3, q) + m[0], g[1] + lerp(0.55, 1.05, q) + m[1], g[2] + lerp(3.6, 2.9, q)],
        m: [g[0], g[1] + 0.92, g[2]],
        fov: 52,
        ap: 0.004,
        foco: 3.4,
        rola: lerp(-4, 3, q),
        libre: true
      };
    }
  });
  corre(34.90, 37.20, 'por semana', 'playa', {
    corr: {
      x: -2.6,
      z: 0,
      v: 3.6,
      f: 1.5
    },
    sudor: 0.7,
    cam: function (g, q, t) {
      var m = C.mano(t, 0.02, 6);
      return {
        p: [g[0] + 4.0 + m[0], g[1] + 1.0 + m[1], g[2] + lerp(-0.5, 0.7, q)],
        m: [g[0], g[1] + 0.68, g[2] + 0.05],
        fov: 50,
        ap: 0.004,
        foco: 4.0,
        libre: true
      };
    }
  });
  corre(37.20, 39.05, 'seis meses', 'deposito', {
    corr: {
      x: 0,
      z: -9.0,
      v: 6.0,
      f: 1.7
    },
    sudor: 0.8,
    obj: function (ob, u) {
      for (var i = 0; i < 6; i++) G.tablero(ob, 'm' + i, 'MES ' + (i + 1), [i % 2 ? 1.15 : -1.15, 1.05, -8.0 + i * 1.95], i % 2 ? -24 : 24, i % 2 ? '#FFD400' : '#F4F1EA', 0.42);
    },
    cam: function (g, q, t) {
      var m = C.mano(t, 0.02, 7);
      return {
        p: [0.25 + m[0], 1.35 + m[1], g[2] + 3.3],
        m: [0, 1.10, g[2]],
        fov: 58,
        ap: 0.003,
        foco: 3.3,
        libre: true
      };
    }
  });
  function barra(ob, id, x, h, c) {
    pon(ob, id, function () {
      return C.juntar([P.caja(0.40, 1, 0.40, c, 12, [0, 0.5, 0])]);
    }, C.Mt([x, 0.10, -0.5], 0, [1, Math.max(0.01, h), 1]), {
      g: 'bar' + c,
      linea: 0.0013
    });
    pon(ob, id + 'b', function () {
      return C.juntar([P.caja(0.50, 0.10, 0.56, 0xF4F1EA, 12, [0, 0.05, 0])]);
    }, C.Mt([x, 0, -0.5], 0), {
      g: 'barB',
      linea: 0.0012
    });
  }
  plano(39.05, 41.30, 'baja', 'tarima', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
          p: [-0.68, 0, 0.35],
          rumbo: 6
        }),
        s = C.sitio([-0.68, 0, 0.35], 6),
        a = suave(-0.25, 0.40, u);
      C.lleva(p, 'L', s.w(0.42, lerp(1.62, 1.05, suave(0.25, 1.0, u)), 0.16), a, {
        polo: s.d(0.5, -1, -0.4),
        dedos: s.d(1, -0.05, 0.25),
        pulgar: s.d(0.1, 0.2, 1)
      });
      p.cabeza[1] += 24 * a;
      return p;
    },
    cara: BIEN,
    sombra: function () {
      return [0, 0, 0, 2.8];
    },
    obj: function (ob, u) {
      [0, 1, 2].forEach(function (i) {
        barra(ob, 'b' + i, 0.0 + i * 0.50, lerp(1.75, [1.35, 0.95, 0.50][i], suave(0.2 + i * 0.12, 0.95 + i * 0.12, u)), [0xD9362B, 0xFFC800, 0x14905F][i]);
      });
    },
    luces: C.reflector([0.4, 3.4, 0.9], 0.9),
    cam: [[0.45, 1.10, 4.3], [0.12, 1.15, 0], [0.25, 1.18, 4.0], [0.12, 1.15, 0], 54]
  });

  /* ---------------- 6 · la pregunta ---------------- */
  habla(41.30, 43.30, 'cual falta', 'gym', {
    gesto: 'explica',
    cam: [[-0.55, 1.40, 2.45], [0, 1.27, 0], [-0.35, 1.42, 2.05], [0, 1.31, 0], 46]
  });
  habla(43.30, 44.85, 'te leo', 'gym', {
    gesto: 'jarra',
    cam: [[0.35, 1.44, 1.65], [0, 1.41, 0], [0.22, 1.45, 1.45], [0, 1.42, 0], 44]
  });
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Delicioso (cine 3D)',
    etapasDe: 5,
    etapaPre: '',
    paso: 'arena',
    accion: 4.2,
    escenas: [{
      nombre: 'gancho',
      dur: 3.49,
      vo: 'Haz estos ejercicios para mejorar en el delicioso.'
    }, {
      nombre: 'kegel',
      dur: 7.36,
      vo: '1. Kegel. Aprieta como si cortaras el pis. 5 segundos y después suéltalo.'
    }, {
      nombre: 'estudio',
      dur: 10.49,
      vo: 'En un estudio del 2004 se encontró que con estos ejercicios el 40 % de los hombres con disfunción eréctil recuperó una erección normal.'
    }, {
      nombre: 'puente',
      dur: 5.85,
      vo: '2. Puente de glúteo. Sube la cadera y aprieta arriba, bajando lento.'
    }, {
      nombre: 'plancha',
      dur: 5.09,
      vo: '3. Plancha. Abdomen firme durante 30 segundos.'
    }, {
      nombre: 'cardio',
      dur: 9.02,
      vo: 'Un estudio de 2018 demostró que 160 minutos de cardio a la semana durante 6 meses reducen los problemas de erección.'
    }, {
      nombre: 'pregunta',
      dur: 3.55,
      vo: '¿Cuál ejercicio crees que falta? Te leo en los comentarios.'
    }],
    rotulos: [[0.05, 2.2, 'HAZ *ESTO*', 1.3], [3.55, 5.15, '1. *KEGEL*', 1.35], [5.3, 7.8, 'COMO CORTAR EL *PIS*', 1.1], [9.9, 10.8, '*SUÉLTALO*', 1.3], [21.4, 23.65, '2. *PUENTE*', 1.35], [27.25, 29.45, '3. *PLANCHA*', 1.35], [32.4, 34.85, '4. *CARDIO*', 1.35], [41.45, 43.25, '¿CUÁL *FALTA*?', 1.25]],
    contadores: [{
      de: 0,
      a: 5,
      unidad: 'S',
      cuando: 7.95,
      corre: [7.95, 9.65],
      hasta: 9.85,
      y: 400,
      px: 180
    }, {
      de: 0,
      a: 40,
      unidad: '%',
      cuando: 15.3,
      corre: [15.35, 16.1],
      hasta: 17.35,
      y: 1240,
      px: 210
    }, {
      de: 0,
      a: 30,
      unidad: 'S',
      cuando: 29.6,
      corre: [29.65, 31.1],
      hasta: 32.2,
      y: 400,
      px: 180
    }, {
      de: 0,
      a: 160,
      unidad: 'MIN',
      cuando: 34.95,
      corre: [34.95, 35.7],
      hasta: 37.15,
      y: 660,
      px: 200
    }],
    fichas: [[11.9, 14.1, 'DOREY · 2004'], [14.3, 15.25, 'DE CADA 10 HOMBRES'], [15.6, 17.3, '4 MEJORARON', 'verde'], [19.0, 21.2, 'A LOS 6 MESES', 'verde'], [24.6, 25.9, 'APRIETA ARRIBA', 'verde'], [26.0, 27.15, 'BAJA LENTO', 'verde'], [28.6, 29.45, 'ABDOMEN FIRME', 'verde'], [35.3, 37.15, 'POR SEMANA'], [37.3, 39.0, 'DURANTE 6 MESES', 'verde'], [39.3, 41.2, 'GERBILD · 2018']],
    claves: {
      kegel: 'amarillo',
      aprieta: 'amarillo',
      suéltalo: 'verde',
      recuperó: 'verde',
      puente: 'amarillo',
      plancha: 'amarillo',
      cardio: 'amarillo',
      reducen: 'verde',
      delicioso: 'rojo'
    },
    suena: [['whoosh', 1.26, 0.4], ['whoosh', 2.2, 0.4], ['publico', 2.4, 0.5], ['pop', 2.7, 0.4], ['whoosh', 3.45, 0.4], ['whoosh', 5.16, 0.35], ['pop', 6.56, 0.7], ['whoosh', 7.86, 0.35], ['pop', 7.95, 0.3], ['pop', 8.3, 0.3], ['pop', 8.65, 0.3], ['pop', 9.0, 0.3], ['pop', 9.35, 0.3], ['whoosh', 9.81, 0.4], ['whoosh', 10.8, 0.4], ['whoosh', 14.16, 0.4], ['campana', 15.5, 0.25], ['publico', 15.6, 0.5], ['whoosh', 17.36, 0.4], ['pop', 19.1, 0.5], ['whoosh', 21.3, 0.4], ['whoosh', 23.66, 0.4], ['jadeo', 24.5, 0.6], ['whoosh', 25.9, 0.3], ['whoosh', 27.15, 0.4], ['whoosh', 29.46, 0.4], ['jadeo', 30.2, 0.8], ['campana', 31.1, 0.25], ['whoosh', 32.24, 0.4], ['whoosh', 34.86, 0.4], ['whoosh', 37.16, 0.4], ['whoosh', 39.0, 0.4], ['pop', 39.8, 0.4], ['whoosh', 41.26, 0.4], ['pop', 41.5, 0.4]]
  });
})(window);
