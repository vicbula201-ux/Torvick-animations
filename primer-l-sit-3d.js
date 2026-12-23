/* GENERADO por compilar.js desde primer-l-sit-3d.jsx — no editar a mano. */
/* ============================================================
   TU PRIMER L-SIT (diciembre de 2026) — id: primer-l-sit-3d
   Los cuatro pasos hasta el L-sit, en el estilo cine (C.lsit y G.paralelas en cine-gym.jsx), con la voz de Victor.
   Escenarios: la tarima, la playa, la azotea, el deposito y el gimnasio.
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    ve = global.CINET.vec,
    add = ve.add,
    mul = ve.mul,
    norma = ve.norma,
    lerp = C.lerp,
    clamp = C.clamp,
    suave = C.suave,
    curva = C.curva,
    G = C.G;
  var k = C.kit('primer-l-sit-3d', {}),
    Z = k.Z,
    TOR = k.TOR,
    plano = k.plano,
    habla = k.habla;
  var de = function (o) {
      return Object.assign({}, TOR, o);
    },
    AB = de({
      manoL: 'abierta',
      manoR: 'abierta'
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
    };
  var CU = [16, 26],
    EN = [112, 118],
    RE = [90, 0]; // colgando, encogido, recta
  var mz = function (a, b, q) {
    return [lerp(a[0], b[0], q), lerp(a[1], b[1], q)];
  };
  // una serie en las paralelas. o: hb, L(u), R(u), mas
  function sostiene(o) {
    return function (u) {
      var L = (o.L || function () {
          return CU;
        })(u),
        R = (o.R || o.L || function () {
          return CU;
        })(u),
        m = o.mas ? o.mas(u) : {};
      return C.lsit(u, Object.assign({
        p: [0, 0, 0],
        hb: o.hb,
        L: L,
        R: R,
        tiembla: 0.4
      }, m));
    };
  }
  function barras(ob, hb, c) {
    G.paralelas(ob, 'pa', [0, 0, 0], 0, hb, {
      c: c
    });
  }
  function colch(ob, c) {
    G.colchoneta(ob, 'co', [0, 0, 0.25], 0, c || 0x2B4FA0, 1.9);
  }
  function sud(n) {
    return function (e, u, t, F) {
      C.sudor(e, u, F[0], n || 6);
    };
  }
  function reloj(ob, p, ry, kk) {
    var P = C.pieza;
    P.pon(ob, 'rj', function () {
      var L = [P.cil(0.42, 0.42, 0.08, 0xD9362B, 12, [0, 0, 0], [90, 0, 0], 56), P.cil(0.37, 0.37, 0.02, 0xFBF8F1, 12, [0, 0, 0.045], [90, 0, 0], 56), P.cil(0.05, 0.05, 0.10, 0x26272B, 3, [0, 0.47, 0], null, 20), P.cil(0.085, 0.085, 0.05, 0xD9362B, 3, [0, 0.54, 0], null, 24)];
      for (var i = 0; i < 12; i++) {
        var a = i * 30 * C.G2R;
        L.push(P.caja(0.022, i % 3 ? 0.045 : 0.075, 0.01, 0x14110F, 0, [Math.sin(a) * 0.315, Math.cos(a) * 0.315, 0.058], [0, 0, -i * 30]));
      }
      return C.juntar(L);
    }, C.Mt(p, ry), {
      linea: 0.0013
    });
    P.pon(ob, 'rja', function () {
      return C.juntar([P.caja(0.026, 0.31, 0.014, 0xD9362B, 0, [0, 0.11, 0.072]), P.cil(0.036, 0.036, 0.03, 0x26272B, 3, [0, 0, 0.07], [90, 0, 0], 20)]);
    }, C.Mt(p, ry).multiply(C.Mr([0, 0, 0], 0, 0, -360 * kk)), {
      linea: 0.0009
    });
  }
  var LL = {
      hb: 1.15,
      L: function () {
        return RE;
      }
    },
    BJ = 0.30;

  /* ---------------- 1 · el gancho ---------------- */
  var SUBE = function (a, b) {
    return function (u) {
      return mz(EN, RE, suave(a, b, u));
    };
  };
  plano(0, 1.40, 'el l-sit', 'tarima', {
    pose: sostiene({
      hb: 1.15,
      L: SUBE(-0.15, 0.55)
    }),
    cara: ESF,
    sudor: 0.6,
    sombraR: 2.4,
    obj: function (ob) {
      barras(ob, 1.15, 0xFFC800);
    },
    polvo: sud(),
    cam: [[2.6, 0.95, 2.6], [0, 1.45, 0.32], [3.2, 1.10, 1.6], [0, 1.45, 0.32], 50]
  });
  plano(1.40, 2.45, 'el l-sit 2', 'playa', {
    pose: sostiene({
      hb: BJ,
      L: function () {
        return RE;
      }
    }),
    cara: ESF,
    sudor: 0.4,
    sombraR: 2.0,
    obj: function (ob) {
      barras(ob, BJ);
      colch(ob);
    },
    cam: [[-2.4, 0.55, 2.1], [0, 0.68, 0.28], [-2.6, 0.75, 1.5], [0, 0.68, 0.28], 46]
  });
  habla(2.45, 3.48, 'mira', 'gym', {
    gesto: 'mano',
    cam: [[0.30, 1.42, 1.85], [0, 1.38, 0], [0.22, 1.44, 1.6], [0, 1.40, 0], 44]
  });

  /* ---------------- 2 · soporte ---------------- */
  plano(3.48, 5.65, 'soporte', 'azotea', {
    pose: sostiene({
      hb: 1.15,
      mas: function (u) {
        return {
          encoge: 0.5 * (1 - suave(0.3, 0.9, u))
        };
      }
    }),
    cara: SER,
    sombraR: 2.4,
    obj: function (ob) {
      barras(ob, 1.15);
    },
    cam: [[-2.2, 1.0, 3.0], [0, 1.30, 0], [-1.2, 1.15, 3.2], [0, 1.32, 0], 50]
  });
  plano(5.65, 7.35, 'brazos', 'azotea', {
    pose: sostiene({
      hb: 1.15
    }),
    cara: SER,
    sombraR: 2.4,
    obj: function (ob) {
      barras(ob, 1.15);
    },
    cam: [[1.65, 1.40, 1.9], [0, 1.68, 0], [1.95, 1.50, 1.4], [0, 1.68, 0], 48]
  });
  plano(7.35, 9.28, 'hombros', 'azotea', {
    pose: sostiene({
      hb: 1.15,
      mas: function (u) {
        return {
          encoge: 1 - suave(0.35, 1.05, u)
        };
      }
    }),
    cara: SER,
    sombraR: 2.4,
    obj: function (ob, u, t, F) {
      barras(ob, 1.15);
      var g = suave(0.25, 0.5, u),
        y = 0.05 * Math.sin(u * 8);
      if (g > 0.02) ['L', 'R'].forEach(function (n, i) {
        var s = i ? -1 : 1,
          b = F[0]['brazo' + n].o,
          l = 0.17 * g;
        G.flecha(ob, 'fl' + n, C.Me([b[0] + s * 0.20, b[1] + 0.21 + y, b[2]], [l, 0, 0], [0, 0, l], [0, -l, 0]), 0x14905F);
      });
    },
    cam: [[0.0, 1.45, 2.55], [0, 1.72, 0], [0.0, 1.50, 2.35], [0, 1.72, 0], 48]
  });

  /* ---------------- 3 · rodillas al pecho ---------------- */
  var ROD = function (u) {
    return mz(CU, EN, suave(0.75, 1.55, u));
  };
  plano(9.28, 11.35, 'rodillas', 'playa', {
    pose: sostiene({
      hb: 1.15,
      L: ROD
    }),
    cara: ESF,
    sudor: 0.3,
    sombraR: 2.4,
    obj: function (ob) {
      barras(ob, 1.15);
    },
    cam: [[2.9, 1.15, 1.5], [0, 1.25, 0.1], [2.6, 1.20, 1.9], [0, 1.40, 0.1], 50]
  });
  plano(11.35, 13.09, 'aguanta', 'playa', {
    pose: sostiene({
      hb: 1.15,
      L: function () {
        return EN;
      },
      mas: function () {
        return {
          tiembla: 1.4
        };
      }
    }),
    cara: ESF,
    sudor: 0.8,
    sombraR: 2.4,
    obj: function (ob) {
      barras(ob, 1.15);
    },
    polvo: sud(),
    cam: [[-2.2, 1.65, 1.7], [0, 1.65, 0.10], [-2.0, 1.60, 1.35], [0, 1.65, 0.10], 46]
  });

  /* ---------------- 4 · una pierna y la otra ---------------- */
  plano(13.09, 15.45, 'una pierna', 'deposito', {
    pose: sostiene({
      hb: 1.15,
      L: function (u) {
        return mz(EN, RE, suave(0.75, 1.65, u));
      },
      R: function () {
        return EN;
      }
    }),
    cara: ESF,
    sudor: 0.5,
    sombraR: 2.4,
    obj: function (ob) {
      barras(ob, 1.15, 0xFFC800);
    },
    cam: [[2.3, 1.35, 2.5], [0, 1.45, 0.20], [2.8, 1.20, 1.9], [0, 1.45, 0.24], 48]
  });
  plano(15.45, 17.11, 'la otra', 'deposito', {
    pose: sostiene({
      hb: 1.15,
      L: function (u) {
        return mz(RE, EN, suave(0.15, 1.0, u));
      },
      R: function (u) {
        return mz(EN, RE, suave(0.45, 1.3, u));
      }
    }),
    cara: ESF,
    sudor: 0.6,
    sombraR: 2.4,
    obj: function (ob) {
      barras(ob, 1.15, 0xFFC800);
    },
    polvo: sud(),
    cam: [[-2.4, 1.25, 2.3], [0, 1.45, 0.20], [-2.8, 1.20, 1.7], [0, 1.45, 0.24], 48]
  });

  /* ---------------- 5 · las dos ---------------- */
  plano(17.11, 19.30, 'las dos', 'gym', {
    pose: sostiene({
      hb: BJ,
      L: function (u) {
        return mz(EN, RE, suave(1.05, 2.0, u));
      }
    }),
    cara: ESF,
    sudor: 0.6,
    sombraR: 2.0,
    sala: {
      sinRack: true
    },
    obj: function (ob) {
      barras(ob, BJ, 0xFFC800);
      colch(ob, 0xD9362B);
    },
    cam: [[2.6, 0.85, 1.9], [0, 0.62, 0.22], [2.9, 0.62, 1.2], [0, 0.64, 0.26], 48]
  });
  plano(19.30, 22.13, 'l-sit', 'tarima', {
    pose: sostiene(LL),
    cara: function (t) {
      return t > 21.2 ? BIEN(t) : ESF(t);
    },
    sudor: 0.7,
    sombraR: 2.4,
    obj: function (ob) {
      barras(ob, 1.15, 0xFFC800);
    },
    polvo: function (e, u, t, F) {
      C.sudor(e, u, F[0], 5);
      if (u > 1.6) C.papelitos(e, u, [0, 0.4, 0], {
        n: 240,
        radio: 4,
        alto: 5,
        desde: 1.6
      });
    },
    cam: function (q, t) {
      var e = suave(-0.05, 1.05, q),
        a = lerp(96, 42, e) * C.G2R,
        m = C.mano(t, 0.012, 3);
      return {
        p: [Math.sin(a) * 3.1 + m[0], lerp(0.85, 1.25, e) + m[1], 0.2 + Math.cos(a) * 3.1],
        m: [0, 1.45, 0.2],
        fov: 50,
        foco: 3.1,
        ap: 0.005,
        libre: true
      };
    }
  });

  /* ---------------- 6 · si no te suben ---------------- */
  plano(22.13, 24.00, 'no suben', 'gym', {
    pose: sostiene({
      hb: 1.15,
      L: function (u) {
        var a = curva([[0, 0], [0.55, 0.42], [0.95, 0.36], [1.3, 0.50], [1.75, 0.05], [2.2, 0]], u);
        return [lerp(16, 78, a), lerp(26, 48, a)];
      },
      mas: function () {
        return {
          tiembla: 2.2
        };
      }
    }),
    cara: function () {
      return {
        boca: 'dientes',
        cejas: -0.5,
        alza: 0.7,
        parpado: 0.6
      };
    },
    sudor: 1,
    sala: {
      sinRack: true
    },
    sombraR: 2.4,
    obj: function (ob) {
      barras(ob, 1.15);
    },
    polvo: sud(8),
    cam: [[1.9, 1.10, 2.7], [0, 1.36, 0], [1.6, 1.20, 2.5], [0, 1.38, 0], 50]
  });
  var PI = function (u) {
    return curva([[0, 0], [0.55, 0], [1.05, 1], [1.45, 1], [1.8, 0.05], [2.25, 0.05], [2.65, 1], [3.4, 1]], u);
  };
  function piso(u) {
    var a = clamp(PI(u), 0, 1);
    return C.lsit(u, {
      p: [0, 0, 0],
      suelo: true,
      L: [lerp(86.5, 98, a), 0],
      R: [lerp(86.5, 98, a), 0],
      alza: 0,
      echa: 3 * a,
      tiembla: 0.8 * a
    });
  }
  plano(24.00, 25.75, 'en el piso', 'azotea', {
    modelo: AB,
    pose: piso,
    cara: SER,
    sombraR: 2.0,
    obj: function (ob) {
      colch(ob, 0xD9362B);
    },
    cam: [[2.2, 1.25, 2.2], [0, 0.42, 0.28], [2.6, 0.75, 1.6], [0, 0.44, 0.30], 48]
  });
  plano(25.75, 27.13, 'levanta los pies', 'azotea', {
    modelo: AB,
    pose: piso,
    desde: 1.75,
    cara: ESF,
    sudor: 0.4,
    sombraR: 2.0,
    obj: function (ob) {
      colch(ob, 0xD9362B);
    },
    cam: [[1.6, 0.28, 2.5], [0, 0.42, 0.35], [1.9, 0.32, 2.2], [0, 0.42, 0.35], 46]
  });

  /* ---------------- 7 · treinta segundos ---------------- */
  plano(27.13, 29.20, 'treinta', 'azotea', {
    pose: sostiene({
      hb: BJ,
      L: function () {
        return RE;
      }
    }),
    cara: ESF,
    sudor: 0.6,
    sombraR: 2.4,
    obj: function (ob, u) {
      barras(ob, BJ);
      colch(ob, 0x14905F);
      reloj(ob, [-0.80, 0.80, -0.35], 40, Math.min(0.5, u / 1.6 * 0.5));
      G.pedestal(ob, 'pe', [-0.82, 0, -0.38], 0.18, 0.34);
    },
    cam: [[2.2, 0.75, 2.4], [-0.15, 0.68, 0.05], [1.8, 0.70, 2.6], [-0.15, 0.68, 0.05], 50]
  });
  var SER4 = [['5', 0.10], ['8', 0.42], ['7', 0.74], ['10', 1.06]];
  plano(29.20, 31.34, 'series cortas', 'tarima', {
    modelo: AB,
    pose: function (u) {
      var p = C.parado(u, {
          p: [-0.52, 0, 0.45],
          rumbo: 10,
          ancho: 0.14,
          peso: 0
        }),
        s = C.sitio([-0.52, 0, 0.45], 10);
      C.lleva(p, 'L', s.w(0.40, 1.36, 0.22), suave(-0.25, 0.35, u), {
        polo: s.d(0.4, -1, -0.4),
        dedos: s.d(1, 0.25, 0.25),
        pulgar: s.d(0, 1, -0.2)
      });
      p.cabeza[1] += 22 * suave(0, 0.4, u);
      return p;
    },
    cara: BIEN,
    sombra: function () {
      return [0, 0, 0, 2.8];
    },
    obj: function (ob, u) {
      SER4.forEach(function (q, i) {
        var a = suave(q[1], q[1] + 0.22, u);
        if (a < 0.02) return;
        G.tablero(ob, 'sr' + i, q[0] + ' s', [0.55, 2.10 - i * 0.50, -0.55], -6, ['#F4F1EA', '#FFD400', '#F4F1EA', '#FFD400'][i], 0.37 * (a + 0.12 * Math.sin(Math.PI * a)));
      });
    },
    luces: C.reflector([0.3, 3.4, 0.9], 0.8),
    cam: [[0.35, 1.15, 4.0], [0.03, 1.28, 0], [0.15, 1.20, 3.6], [0.03, 1.30, 0], 50]
  });

  /* ---------------- 8 · la pregunta ---------------- */
  habla(31.34, 33.95, 'y tu', 'playa', {
    gesto: 'mano',
    rumbo: -8,
    cam: [[-0.60, 1.40, 2.45], [0, 1.27, 0], [-0.40, 1.42, 2.05], [0, 1.31, 0], 46]
  });
  plano(33.95, 35.60, 'cuantos segundos', 'deposito', {
    pose: sostiene(LL),
    cara: ESF,
    sudor: 0.9,
    sombraR: 2.4,
    obj: function (ob) {
      barras(ob, 1.15);
    },
    polvo: sud(8),
    cam: [[1.4, 0.75, 3.0], [0, 1.42, 0.15], [1.0, 0.85, 2.8], [0, 1.42, 0.15], 50]
  });
  habla(35.60, 37.00, 'te leo', 'playa', {
    gesto: 'jarra',
    rumbo: -8,
    cam: [[0.35, 1.44, 1.65], [0, 1.41, 0], [0.22, 1.45, 1.45], [0, 1.42, 0], 44]
  });
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Tu primer L-sit (cine 3D)',
    etapasDe: 4,
    etapaPre: '',
    paso: 'paso',
    accion: 3.8,
    escenas: [{
      nombre: 'gancho',
      dur: 3.48,
      vo: '¿Quieres lograr tu primer L-sit? Mira este video.'
    }, {
      nombre: 'soporte',
      dur: 5.80,
      vo: 'Paso 1. Soporte en paralelas. Los brazos estirados y los hombros hacia abajo.'
    }, {
      nombre: 'rodillas',
      dur: 3.81,
      vo: 'Paso 2. Sube las rodillas al pecho y aguanta.'
    }, {
      nombre: 'una pierna',
      dur: 4.02,
      vo: 'Paso 3. Estira una pierna y después la otra.'
    }, {
      nombre: 'las dos',
      dur: 5.02,
      vo: 'Paso 4. Estira ambas piernas y tendrás tu L-sit.'
    }, {
      nombre: 'en el piso',
      dur: 5.00,
      vo: 'Si todavía no te suben las piernas, practica sentado en el piso levantando los pies.'
    }, {
      nombre: 'treinta',
      dur: 4.21,
      vo: 'Suma 30 segundos en series cortas de 5 a 10.'
    }, {
      nombre: 'pregunta',
      dur: 5.66,
      vo: '¿Y tú? ¿Ya logras tu primer L-sit? ¿Cuántos segundos aguantas? Te leo en los comentarios.'
    }],
    rotulos: [[0.05, 2.4, 'TU PRIMER *L-SIT*', 1.25], [3.6, 5.6, '1. *SOPORTE*', 1.35], [9.4, 13.0, '2. *RODILLAS*', 1.3], [13.2, 17.05, '3. *UNA PIERNA*', 1.25], [17.25, 19.25, '4. *LAS DOS*', 1.35], [20.9, 22.1, 'TU *L-SIT*', 1.4], [22.25, 23.95, '¿NO *SUBEN*?', 1.25], [24.1, 27.05, 'EN EL *PISO*', 1.3], [29.3, 31.3, '*SERIES* CORTAS', 1.2], [31.5, 33.9, '¿YA LO *LOGRAS*?', 1.2], [34.05, 35.55, '¿CUÁNTOS *SEGUNDOS*?', 1.05]],
    contadores: [{
      de: 0,
      a: 30,
      unidad: 'S',
      cuando: 27.2,
      corre: [27.25, 28.75],
      hasta: 29.18,
      y: 400,
      px: 180
    }],
    fichas: [[6.0, 7.3, 'BRAZOS ESTIRADOS', 'verde'], [7.6, 9.2, 'HOMBROS ABAJO', 'verde'], [12.0, 13.0, 'AGUANTA'], [16.2, 17.05, 'Y LA OTRA', 'verde'], [26.3, 27.05, 'LEVANTA LOS PIES', 'verde']],
    claves: {
      'l-sit': 'amarillo',
      soporte: 'amarillo',
      rodillas: 'amarillo',
      pierna: 'amarillo',
      piernas: 'amarillo',
      piso: 'amarillo',
      aguanta: 'rojo'
    },
    suena: [['publico', 0.1, 0.6], ['jadeo', 0.5, 0.6], ['whoosh', 1.36, 0.4], ['whoosh', 2.41, 0.35], ['whoosh', 3.44, 0.4], ['pop', 3.65, 0.4], ['whoosh', 5.61, 0.35], ['whoosh', 7.31, 0.35], ['pop', 8.3, 0.4], ['whoosh', 9.24, 0.4], ['pop', 9.45, 0.4], ['whoosh', 10.3, 0.4], ['whoosh', 11.31, 0.35], ['jadeo', 12.0, 0.8], ['whoosh', 13.05, 0.4], ['pop', 13.25, 0.4], ['whoosh', 14.1, 0.4], ['whoosh', 15.41, 0.35], ['whoosh', 16.1, 0.35], ['whoosh', 17.07, 0.4], ['pop', 17.3, 0.4], ['whoosh', 18.4, 0.4], ['whoosh', 19.26, 0.4], ['publico', 20.8, 1], ['whoosh', 22.09, 0.4], ['jadeo', 22.8, 0.9], ['whoosh', 23.96, 0.4], ['whoosh', 25.71, 0.35], ['whoosh', 27.09, 0.4], ['campana', 28.75, 0.25], ['whoosh', 29.16, 0.4], ['pop', 29.4, 0.4], ['pop', 29.72, 0.4], ['pop', 30.04, 0.4], ['pop', 30.36, 0.4], ['whoosh', 31.3, 0.4], ['whoosh', 33.91, 0.4], ['jadeo', 34.4, 0.8], ['whoosh', 35.56, 0.35]]
  });
})(window);
