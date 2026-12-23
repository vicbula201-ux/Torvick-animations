/* GENERADO por compilar.js desde que-es-peor-3d.jsx — no editar a mano. */
/* ============================================================
   ¿QUE ES PEOR? (diciembre de 2026) — id: que-es-peor-3d
   No entrenar y tener buenos habitos, o entrenar y tener malos habitos. En el estilo cine, con la voz de Victor.
   Fuentes: Blair 1996 (JAMA: mas de 30.000 personas; los que estaban en forma morian menos aunque fumaran), Momma 2022
   (Br J Sports Med: entrenar fuerza se asocio con 10-17 % menos riesgo de morir).
   Nadie fuma en pantalla: el cigarrillo es un objeto (docs/temas.md).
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
  var k = C.kit('que-es-peor-3d', {}),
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
    UNO = de({
      gorra: false,
      pelo: 0x3A2A20,
      manoL: 'abierta',
      manoR: 'abierta',
      colores: {
        camiseta: 0xF4F1EA,
        short: 0x2B4FA0
      }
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
    },
    SUSTO = function (t) {
      return {
        boca: 'o',
        abre: 0.5,
        cejas: -0.5,
        alza: 0.9,
        parpado: 0
      };
    };
  function parado(u, o) {
    return C.parado(u, Object.assign({
      ancho: 0.14,
      peso: 0
    }, o || {}));
  }
  function sent(Q, o) {
    var f = function (u) {
      return C.sentadilla(u, Object.assign({
        k: curva(Q, u),
        tiembla: 0.6
      }, o || {}));
    };
    return {
      pose: function (u) {
        return f(u).pose;
      },
      barra: function (ob, u, j) {
        G.barra(ob, 'b', f(u).barra, (o || {}).rumbo || 0, {
          juego: j || 'pesada'
        });
      }
    };
  }
  function muerto(Q, o) {
    var f = function (u) {
      return C.pesoMuerto(u, Object.assign({
        k: curva(Q, u),
        tiembla: 0.6
      }, o || {}));
    };
    return {
      pose: function (u) {
        return f(u).pose;
      },
      barra: function (ob, u, j) {
        G.barra(ob, 'b', f(u).barra, 0, {
          juego: j || 'pesada'
        });
      }
    };
  }
  // sentado en el sofa, con las manos en las rodillas o el bol en las manos
  function sofa(p, ry, mas) {
    return function (u) {
      var s = C.sitio(p, ry),
        a = s.w(0, 0, 0.02),
        q = C.sentadoEn(u, {
          p: [a[0], p[1] + 0.435, a[2]],
          rumbo: ry,
          recuesta: 13,
          piso: p[1]
        });
      return mas ? mas(q, u) : q;
    };
  }

  /* ---------------- 1 · el gancho ---------------- */
  var H0 = sent([[0, 0.9], [0.6, 0.1], [1.2, 0.9], [2, 0.1]], {
    p: [0.62, 0, 0.1]
  });
  var SOFT = [-0.95, 0, -0.2];
  plano(0, 1.42, 'que es peor', 'tarima', {
    figs: [{
      pose: H0.pose,
      cara: ESF,
      sudor: 0.5
    }, {
      modelo: UNO,
      pose: sofa([-0.72, 0, 0.0], 14),
      cara: SER
    }],
    sombra: function () {
      return [0, 0, 0, 3.0];
    },
    obj: function (ob, u) {
      H0.barra(ob, u, 'corta');
      G.sofaChico(ob, 'so', [-0.72, 0, 0.0], 14);
    },
    luces: C.reflector([-0.72, 3.4, 0.7], 0.9),
    cam: [[0.0, 1.0, 5.2], [0, 1.0, 0], [0.0, 1.05, 4.6], [0, 1.0, 0], 50]
  });
  function conBol(q, u) {
    var c = q.o;
    return q;
  }
  plano(1.42, 3.55, 'buenos habitos', 'casa', {
    modelo: UNO,
    pose: sofa([-0.45, 0, -0.57], 0),
    cara: BIEN,
    sombraR: 2.4,
    obj: function (ob, u) {
      G.bol(ob, 'bo', C.Mt([-0.12, 0.383, 0.72], 0));
      G.manzana(ob, 'm1', C.Mt([0.12, 0.383, 0.80], 0));
      G.manzana(ob, 'm2', C.Mt([0.21, 0.383, 0.72], 60));
      G.vaso(ob, 'va', C.Mt([-0.33, 0.383, 0.80], 0), 0, 0);
    },
    cam: [[0.95, 1.05, 2.6], [-0.22, 0.72, -0.1], [0.45, 0.98, 2.25], [-0.25, 0.72, -0.1], 48]
  });
  function malos(ob, u, t) {
    G.cajon(ob, 'cj', [0.0, 0, 0.0], 8, 0.6);
    G.hamburguesa(ob, 'ha', C.Mt([-0.13, 0.60, 0.06], 0, 1.25));
    G.gaseosa(ob, 'ga', C.Mt([0.02, 0.60, -0.10], 0, 1.2));
    G.cenicero(ob, 'ce', C.Mt([0.15, 0.60, 0.08], 0, 1.15));
    G.cigarro(ob, 'ci', C.Mr([0.135, 0.637, 0.10], 0, 38, 8).multiply(C.Mt([0, 0, 0], 0, 0.105)), 0.8);
  }
  plano(3.55, 6.22, 'malos habitos', 'gym', {
    pose: function (u) {
      var a = u * 3.4;
      return C.curl(u, {
        p: [-0.10, 0, -1.25],
        rumbo: 6,
        kL: 0.5 - 0.5 * Math.cos(a),
        kR: 0.5 + 0.5 * Math.cos(a)
      });
    },
    cara: ESF,
    sudor: 0.5,
    sala: {
      sinRack: true
    },
    sombra: function () {
      return [0, 0, -0.6, 2.6];
    },
    obj: function (ob, u, t, F) {
      G.mancuerna(ob, 'ml', C.enPuno(F[0], 'L').M);
      G.mancuerna(ob, 'mr', C.enPuno(F[0], 'R').M);
      malos(ob, u, t);
    },
    polvo: function (e, u, t) {
      C.hilo(e, [0.205, 0.665, 0.045], t, {
        alto: 0.55,
        tam: 0.013,
        n: 90
      });
    },
    cam: [[0.45, 1.20, 2.35], [0.0, 1.10, -0.5], [0.25, 1.15, 2.0], [0.02, 1.10, -0.5], 54, 2.1]
  });

  /* ---------------- 2 · es peor lo primero ---------------- */
  habla(6.22, 8.10, 'increible', 'azotea', {
    gesto: 'explica',
    rumbo: 8,
    cam: [[0.65, 1.42, 2.3], [0, 1.28, 0], [0.45, 1.44, 1.95], [0, 1.32, 0], 46]
  });
  plano(8.10, 10.04, 'lo primero', 'tarima', {
    figs: [{
      modelo: UNO,
      pose: sofa([0, 0, 0], 0, function (q, u) {
        q.cabeza[1] += 22 * Math.sin(u * 5) * suave(0.7, 1.0, u);
        return q;
      }),
      cara: function (t) {
        return t < 8.85 ? SER(t) : SUSTO(t);
      }
    }],
    sombra: function () {
      return [0, 0, 0, 2.4];
    },
    obj: function (ob, u) {
      G.sofaChico(ob, 'so', [0, 0, 0], 0);
      var c = suave(0.62, 0.90, u),
        y = lerp(4.6, 1.95, c * c) + 0.05 * Math.sin((u - 0.9) * 40) * Math.exp(-(u - 0.9) * 7) * (u > 0.9 ? 1 : 0);
      pon(ob, 'eq', function () {
        return C.juntar([P.caja(1.25, 0.20, 0.12, 0xD9362B, 12, [0, 0, 0], [0, 0, 45]), P.caja(1.25, 0.20, 0.12, 0xD9362B, 12, [0, 0, 0], [0, 0, -45])]);
      }, C.Mt([0, y, -0.65], 0), {
        linea: 0.0014
      });
    },
    luces: function (F, to, u) {
      return [{
        p: [0, 3.4, 0.7],
        alcance: 5,
        color: u > 0.88 ? 0xFF7A66 : 0xFFE2A0,
        k: 1.1,
        dir: [0, -1, 0],
        cono: -1
      }];
    },
    cam: function (q, t, u) {
      var g = u > 0.9 ? 0.04 * Math.exp(-(u - 0.9) * 8) * Math.sin((u - 0.9) * 75) : 0;
      return {
        p: [lerp(0.55, 0.2, q), 1.0 + g, lerp(4.3, 3.7, q)],
        m: [0, 1.22 + g, 0],
        fov: 50,
        foco: 3.8,
        ap: 0.005,
        libre: true
      };
    }
  });

  /* ---------------- 3 · el estudio de 1996 ---------------- */
  var TRO = C.trota([0, 0.182, -0.05], {
    v: 3.2,
    f: 1.45
  });
  plano(10.04, 12.30, 'la trotadora', 'gym', {
    pose: TRO,
    cara: SER,
    sudor: 0.6,
    sala: {
      sinRack: true
    },
    sombraR: 2.4,
    obj: function (ob, u, t) {
      G.trotadora(ob, 'tr', [0, 0, 0], 0, 3.2, u);
    },
    polvo: function (e, u, t, F) {
      C.sudor(e, u, F[0], 5);
    },
    cam: [[2.9, 1.15, 1.9], [0, 1.10, 0.05], [2.5, 1.10, 2.6], [0, 1.12, 0.05], 50]
  });
  Z.escena(12.30, 14.40, 'treinta mil', {
    luz: LUZ.verano,
    lugar: C.SITIO.deposito,
    figuras: [],
    desde: 0,
    sombra: function () {
      return [0, 0, 6, 7];
    },
    objetos: function (u, t, ob) {
      for (var b = 0; b < 5; b++) (function (b) {
        pon(ob, 'ge' + b, function () {
          var L = [];
          for (var i = 0; i < 26; i++) for (var j = 0; j < 40; j++) L.push([-30 + b * 12 + i * 0.46 + 0.16 * azar(i * 3 + j * 7 + b), -26 + j * 1.15 + 0.4 * azar(i * 5 + j + b), 0, i * 41 + j + b * 900, 0]);
          return C.publico(L, null, {
            sem: b + 2
          });
        }, null, {
          linea: 0,
          sombra: false
        });
      })(b);
    },
    cam: function (q, t) {
      var e = suave(-0.15, 1.05, q);
      return {
        p: [lerp(7, -4, e), lerp(8.5, 5.5, e), lerp(27, 25.5, e)],
        m: [lerp(3, -1, e), -0.5, 8],
        fov: 54,
        foco: 18,
        ap: 0.005,
        rola: lerp(5, -4, e),
        libre: true
      };
    }
  });
  var FU = sent([[0, 0.1], [0.55, 0.95], [1.35, 0.05], [1.8, 0], [2.6, 0]]);
  plano(14.40, 16.85, 'en forma', 'playa', {
    pose: FU.pose,
    cara: ESF,
    sudor: 0.6,
    obj: function (ob, u) {
      FU.barra(ob, u);
    },
    cam: [[2.5, 0.85, 2.6], [0, 1.02, 0], [1.7, 0.95, 3.1], [0, 1.08, 0], 50]
  });
  // el cigarrillo, un objeto grande en la tarima, con su humo
  function cig(ob, u, q, y, ry) {
    G.pedestal(ob, 'pe', [0, 0, 0], 0.62, 0.30);
    var L = G.cigarro(ob, 'cg', C.Mr([-0.62, y || 0.42, 0.10], 0, ry == null ? 8 : ry, 4).multiply(C.Mt([0, 0, 0], 0, 1.18)), q);
    return add([-0.62, y || 0.42, 0.10], [L * 1.18 * 0.99, L * 1.18 * 0.07 + 0.05, -L * 1.18 * 0.14]);
  }
  plano(16.85, 18.15, 'aunque fumaran', 'gym', {
    figuras: [],
    sala: {
      sinRack: true
    },
    sombra: function () {
      return [0, 0.6, 0, 0.8];
    },
    obj: function (ob, u, t) {
      malos(ob, u, t);
    },
    polvo: function (e, u, t) {
      C.hilo(e, [0.205, 0.665, 0.045], t, {
        alto: 0.42,
        tam: 0.011,
        a: 0.16,
        n: 110
      });
    },
    cam: [[0.42, 0.92, 0.80], [0.06, 0.70, 0.03], [0.30, 0.86, 0.68], [0.08, 0.70, 0.03], 40, 0.7]
  });
  var RELO = function (ob, u, a, b, ka, kb) {
    G.pedestal(ob, 'p1', [-0.40, 0, 0.10], 0.33, 0.16);
    G.pedestal(ob, 'p2', [0.40, 0, 0.10], 0.33, 0.16);
    G.arena(ob, 'a1', [-0.40, 0.18, 0.10], 1.05, ka, u);
    G.arena(ob, 'a2', [0.40, 0.18, 0.10], 1.05, kb, u);
  };
  var DOSR = function (u0) {
    return {
      figs: [{
        modelo: AB,
        pose: function (u) {
          var p = parado(u, {
            p: [1.06, 0, -0.20],
            rumbo: -14
          });
          C.gesto(p, u, 0, 'jarra', -14, {});
          p.cabeza[1] -= 6;
          return p;
        },
        cara: BIEN
      }, {
        modelo: UNO,
        pose: function (u) {
          var p = parado(u, {
              p: [-1.06, 0, -0.20],
              rumbo: 14
            }),
            s = C.sitio([-1.06, 0, -0.20], 14);
          p.cabeza[1] += 18;
          p.cabeza[0] += 8;
          p.torax[0] += 4;
          return p;
        },
        cara: SUSTO
      }],
      sombra: function () {
        return [0, 0, 0, 3.0];
      },
      obj: function (ob, u) {
        var w = u + u0;
        RELO(ob, u, 0, 0, lerp(0.75, 0.05, suave(0, 3.9, w)), lerp(0.85, 0.62, suave(0, 3.9, w)));
      },
      luces: C.reflector([0, 3.4, 0.8], 1.0)
    };
  };
  plano(18.15, 20.30, 'los relojes', 'tarima', Object.assign(DOSR(0), {
    cam: [[0.0, 1.05, 6.0], [0, 1.10, 0], [0.0, 1.05, 5.7], [0, 1.08, 0], 52]
  }));
  plano(20.30, 22.37, 'se le acaba', 'tarima', Object.assign(DOSR(2.15), {
    cam: [[0.35, 1.10, 3.1], [-0.70, 1.05, -0.05], [0.05, 1.10, 2.8], [-0.72, 1.05, -0.05], 50, 2.9]
  }));

  /* ---------------- 4 · la fuerza ---------------- */
  var M1 = muerto([[0, 0], [0.4, 0], [1.4, 1], [2.4, 1]]);
  plano(22.37, 24.75, 'fuerza', 'deposito', {
    pose: M1.pose,
    cara: ESF,
    sudor: 0.6,
    obj: function (ob, u) {
      M1.barra(ob, u);
    },
    cam: [[2.4, 0.55, 2.9], [0, 0.85, 0], [1.6, 0.85, 3.2], [0, 1.05, 0], 50]
  });
  var PR = function (u) {
    return C.press(u, {
      k: curva([[0, 0.05], [0.7, 1], [1.2, 1], [1.9, 0.1]], u),
      tiembla: 0.6
    });
  };
  plano(24.75, 26.50, 'fuerza 2', 'gym', {
    sala: {
      sinRack: true
    },
    pose: function (u) {
      return PR(u).pose;
    },
    cara: ESF,
    sudor: 0.5,
    obj: function (ob, u) {
      G.barra(ob, 'b', PR(u).barra, 0, {
        juego: 'media'
      });
    },
    cam: [[-1.9, 0.75, 3.2], [0, 1.32, 0], [-1.4, 0.65, 3.4], [0, 1.38, 0], 56]
  });
  function columna(ob, id, x, h, c) {
    pon(ob, id, function () {
      return C.juntar([P.caja(0.50, 1, 0.50, c, 12, [0, 0.5, 0])]);
    }, C.Mt([x, 0.10, -0.55], 0, [1, Math.max(0.01, h), 1]), {
      g: 'col' + c,
      linea: 0.0013
    });
    pon(ob, id + 'b', function () {
      return C.juntar([P.caja(0.62, 0.10, 0.62, 0xF4F1EA, 12, [0, 0.05, 0])]);
    }, C.Mt([x, 0, -0.55], 0), {
      g: 'colB',
      linea: 0.0012
    });
  }
  plano(26.50, 28.75, 'diecisiete', 'azotea', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
          p: [-0.62, 0, 0.35],
          rumbo: 6
        }),
        s = C.sitio([-0.62, 0, 0.35], 6),
        a = suave(-0.25, 0.35, u);
      C.lleva(p, 'L', s.w(0.42, lerp(1.50, 1.30, suave(0.4, 1.2, u)), 0.16), a, {
        polo: s.d(0.5, -1, -0.4),
        dedos: s.d(1, 0.05, 0.25),
        pulgar: s.d(0.1, 0.8, 0.6)
      });
      p.cabeza[1] += 24 * a;
      return p;
    },
    cara: BIEN,
    sombra: function () {
      return [0, 0, 0, 2.8];
    },
    obj: function (ob, u) {
      columna(ob, 'c1', 0.12, 1.6, 0x9AA2AE);
      columna(ob, 'c2', 0.80, lerp(1.6, 1.6 * 0.83, suave(0.45, 1.3, u)), 0x14905F);
    },
    cam: [[0.4, 1.10, 4.7], [0.10, 1.28, 0], [0.2, 1.18, 4.4], [0.10, 1.30, 0], 52]
  });
  plano(28.75, 30.63, 'menos riesgo', 'playa', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
        p: [-0.42, 0, 0.2],
        rumbo: 12
      });
      C.festeja(p, u, suave(-0.2, 0.4, u), {
        vel: 7
      });
      return p;
    },
    cara: FELIZ,
    sombra: function () {
      return [0, 0, 0, 2.6];
    },
    obj: function (ob, u) {
      G.corazon(ob, 'co', C.Mr([0.48, 1.35 + 0.03 * Math.sin(u * 2), -0.35], 0, -14 + 8 * Math.sin(u * 1.2), 0).multiply(C.Mt([0, 0, 0], 0, 0.38 * C.late(u * 1.2))));
    },
    cam: [[0.75, 1.15, 3.8], [0.0, 1.28, 0], [0.25, 1.25, 3.4], [0.0, 1.30, 0], 50]
  });

  /* ---------------- 5 · ojo ---------------- */
  habla(30.63, 32.35, 'ojo', 'gym', {
    gesto: 'mano',
    cara: function () {
      return {
        cejas: 0.6
      };
    },
    cam: [[-0.30, 1.44, 1.85], [0, 1.38, 0], [-0.20, 1.45, 1.55], [0, 1.41, 0], 44]
  });
  plano(32.35, 34.75, 'no es permiso', 'tarima', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
          p: [0, 0, 0.95]
        }),
        s = C.sitio([0, 0, 0.95], 0),
        a = suave(-0.2, 0.35, u);
      ['L', 'R'].forEach(function (n, i) {
        var q = i ? -1 : 1;
        C.lleva(p, n, s.w(q * lerp(0.26, 0.20, Math.abs(Math.sin(u * 5))), 1.30, 0.36), a, {
          polo: s.d(q, -0.8, -0.2),
          dedos: s.d(-q * 0.15, 1, 0.12),
          pulgar: s.d(-q, -0.1, 0.1)
        });
      });
      p.cabeza[1] += 14 * Math.sin(u * 6.5) * suave(0.1, 0.4, u);
      return p;
    },
    cara: SER,
    sombra: function () {
      return [0, 0, 0, 2.8];
    },
    obj: function (ob, u) {
      cig(ob, u, 0.95, 2.20, 0);
    },
    polvo: function (e, u, t) {
      C.hilo(e, [0.60, 2.34, 0.06], t, {
        alto: 0.9,
        tam: 0.04,
        a: 0.14,
        n: 110
      });
    },
    luces: C.reflector([0, 3.4, 1.2], 0.9),
    cam: [[0.35, 1.15, 4.9], [0, 1.42, 0], [0.15, 1.2, 4.5], [0, 1.45, 0], 50]
  });
  plano(34.75, 37.86, 'te quita anos', 'tarima', {
    figuras: [],
    sombra: function () {
      return [0, 0, 0, 2.2];
    },
    obj: function (ob, u) {
      cig(ob, u, lerp(0.95, 0.12, suave(0.3, 2.9, u)), 0.44, 0);
      G.arena(ob, 'a1', [0, 0.90, -1.25], 1.2, lerp(0.7, 0.1, suave(0.3, 2.9, u)), u);
      G.pedestal(ob, 'p1', [0, 0, -1.25], 0.42, 0.86);
    },
    polvo: function (e, u, t) {
      var L = 0.27 + 0.73 * lerp(0.95, 0.12, suave(0.3, 2.9, u));
      C.hilo(e, [-0.62 + L * 1.18 + 0.05, 0.44 + L * 1.18 * 0.07 + 0.07, 0.10], t, {
        alto: 0.9,
        tam: 0.04,
        a: 0.14,
        n: 110
      });
    },
    luces: C.reflector([0, 3.6, 0.8], 1.2),
    cam: [[0.55, 1.05, 3.7], [0.0, 1.05, -0.3], [0.1, 1.12, 3.2], [0.0, 1.08, -0.3], 50, 3.3]
  });

  /* ---------------- 6 · lo ideal ---------------- */
  corre(37.86, 40.35, 'longevidad', 'playa', {
    corr: {
      x: -2.6,
      z: -5.5,
      v: 3.4
    },
    sudor: 0.3,
    cam: function (g, q, t) {
      var m = C.mano(t, 0.03, 5);
      return {
        p: [g[0] + lerp(2.6, 1.6, q) + m[0], g[1] + lerp(0.6, 1.05, q) + m[1], g[2] + lerp(2.9, 3.2, q)],
        m: [g[0], g[1] + 1.0, g[2]],
        fov: 52,
        ap: 0.004,
        foco: 3.7,
        rola: lerp(-4, 3, q),
        libre: true
      };
    }
  });
  plano(40.35, 41.95, 'entrenar', 'gym', {
    pose: function (u) {
      return C.lsit(u, {
        p: [0, 0, 0],
        hb: 1.15,
        L: [lerp(112, 90, suave(0.1, 0.8, u)), lerp(118, 0, suave(0.1, 0.8, u))],
        R: [lerp(112, 90, suave(0.1, 0.8, u)), lerp(118, 0, suave(0.1, 0.8, u))],
        tiembla: 0.6
      });
    },
    cara: ESF,
    sudor: 0.5,
    sala: {
      sinRack: true
    },
    obj: function (ob) {
      G.paralelas(ob, 'pa', [0, 0, 0], 0, 1.15, {
        c: 0xFFC800
      });
    },
    cam: [[2.5, 1.0, 2.5], [0, 1.45, 0.3], [3.1, 1.15, 1.6], [0, 1.45, 0.3], 50]
  });
  // tira los malos habitos al tacho
  var TIRA = [[0.20, 0], [0.65, 1], [1.10, 2]];
  plano(41.95, 44.43, 'dejar', 'azotea', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
          p: [-0.50, 0, 0],
          rumbo: 42
        }),
        s = C.sitio([-0.50, 0, 0], 42),
        a = 0,
        i;
      for (i = 0; i < 3; i++) {
        var w = u - TIRA[i][0];
        a = Math.max(a, suave(-0.02, 0.10, w) * (1 - suave(0.16, 0.42, w)));
      }
      var b = suave(1.50, 2.15, u),
        m = function (x, y) {
          return [0, 1, 2].map(function (i) {
            return lerp(x[i], y[i], b);
          });
        },
        z = 0.03 * Math.sin(u * 14) * b;
      C.lleva(p, 'R', s.w(lerp(lerp(-0.22, -0.06, a), -0.36, b), lerp(lerp(1.18, 1.42, a), 1.86 + z, b), lerp(lerp(0.20, 0.44, a), 0.14, b)), 1, {
        polo: norma(m(s.d(-1, -0.7, 0), s.d(-1, 0.1, -0.1))),
        dedos: norma(m(s.d(0.1, lerp(0.9, 0.05, a), lerp(0.4, 1, a)), s.d(-0.15, 1, 0.1))),
        pulgar: norma(m(s.d(0.6, 0.4, lerp(-0.6, 0.2, a)), s.d(1, 0.1, 0.1)))
      });
      C.lleva(p, 'L', s.w(0.36, 1.86 - z, 0.14), b, {
        polo: s.d(1, 0.1, -0.1),
        dedos: s.d(0.15, 1, 0.1),
        pulgar: s.d(-1, 0.1, 0.1)
      });
      p.torax[1] += 10 * a;
      p.torax[0] += 5 * a;
      return p;
    },
    cara: function (t) {
      return t > 43.7 ? FELIZ(t) : BIEN(t);
    },
    sombra: function () {
      return [0, 0, 0.2, 2.6];
    },
    obj: function (ob, u, t, F) {
      G.tacho(ob, 'ta', [0.52, 0, 0.75], 1.0);
      TIRA.forEach(function (q) {
        var w = clamp((u - q[0] - 0.10) / 0.42, 0, 1);
        if (w <= 0 || w >= 1) return;
        var A = [-0.20, 1.45, 0.38],
          B = [0.52, 0.40, 0.75],
          p = [lerp(A[0], B[0], w), lerp(A[1], B[1], w) + 0.42 * 4 * w * (1 - w), lerp(A[2], B[2], w)],
          M = C.Mr(p, w * 300, q[1] * 60, w * 160).multiply(C.Mt([0, 0, 0], 0, q[1] === 1 ? 0.22 : 1.35));
        if (q[1] === 0) G.hamburguesa(ob, 'x0', M);else if (q[1] === 1) G.cigarro(ob, 'x1', M, 0.9);else G.gaseosa(ob, 'x2', M);
      });
    },
    cam: [[0.55, 1.20, 3.7], [0.05, 1.05, 0.1], [0.25, 1.20, 3.4], [0.05, 1.08, 0.1], 52]
  });

  /* ---------------- 7 · la pregunta ---------------- */
  habla(44.43, 45.95, 'y tu', 'azotea', {
    gesto: 'mano',
    rumbo: 8,
    cam: [[0.50, 1.42, 2.2], [0, 1.30, 0], [0.35, 1.44, 1.9], [0, 1.33, 0], 46]
  });
  var H1 = sent([[0, 0.05], [0.7, 0.9], [1.5, 0.05], [2.4, 0.9]], {
    p: [0.62, 0, 0.1]
  });
  plano(45.95, 47.65, 'cual eres', 'tarima', {
    figs: [{
      pose: H1.pose,
      cara: ESF,
      sudor: 0.5
    }, {
      modelo: UNO,
      pose: sofa([-0.72, 0, 0.0], 14),
      cara: SER
    }],
    sombra: function () {
      return [0, 0, 0, 3.0];
    },
    obj: function (ob, u) {
      H1.barra(ob, u, 'corta');
      G.sofaChico(ob, 'so', [-0.72, 0, 0.0], 14);
    },
    luces: C.reflector([0, 3.4, 0.9], 0.9),
    cam: [[-0.7, 1.0, 4.9], [0, 1.02, 0], [0.6, 1.05, 4.7], [0, 1.02, 0], 50]
  });
  habla(47.65, 49.23, 'te leo', 'azotea', {
    gesto: 'jarra',
    rumbo: 8,
    cam: [[0.40, 1.44, 1.65], [0, 1.41, 0], [0.27, 1.45, 1.45], [0, 1.42, 0], 44]
  });
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: '¿Qué es peor? (cine 3D)',
    etapasDe: 4,
    etapaPre: '',
    paso: 'arena',
    accion: 3.8,
    escenas: [{
      nombre: 'gancho',
      dur: 6.22,
      vo: '¿Qué es peor? ¿No entrenar y tener buenos hábitos, o entrenar y tener malos hábitos?'
    }, {
      nombre: 'lo primero',
      dur: 3.82,
      vo: 'Por increíble que parezca, la ciencia dice que es peor lo primero.'
    }, {
      nombre: 'estudio 1996',
      dur: 12.33,
      vo: 'Un estudio en 1996 con más de 30.000 personas demostró que aquellas personas que estaban en forma, aunque fumaran, morían menos que los sedentarios sin ningún mal hábito.'
    }, {
      nombre: 'fuerza',
      dur: 8.26,
      vo: 'Y es que otro estudio en 2022 halló que entrenar fuerza se asocia con hasta un 17 % menos riesgo de morir.'
    }, {
      nombre: 'ojo',
      dur: 7.23,
      vo: 'Y ojo, esto no significa que tienes permiso para fumar. Obviamente fumar te quita años de vida.'
    }, {
      nombre: 'lo ideal',
      dur: 6.57,
      vo: 'Si lo que buscas es una buena longevidad, lo ideal es entrenar y dejar los malos hábitos.'
    }, {
      nombre: 'pregunta',
      dur: 4.80,
      vo: 'Y tú, ¿cuál de las dos personas eres tú? Te leo en los comentarios.'
    }],
    rotulos: [[0.05, 1.38, '¿QUÉ ES *PEOR*?', 1.35], [1.5, 3.5, '1. *NO* ENTRENA', 1.25], [3.65, 6.15, '2. *SÍ* ENTRENA', 1.25], [9.0, 10.0, '*LO PRIMERO*', 1.35], [30.75, 32.3, '*OJO*', 1.5], [32.45, 34.7, 'NO ES *PERMISO*', 1.2], [35.4, 37.8, 'TE QUITA *AÑOS*', 1.2], [44.55, 47.6, '¿CUÁL ERES *TÚ*?', 1.2]],
    contadores: [{
      de: 0,
      a: 30000,
      unidad: '+',
      cuando: 12.4,
      corre: [12.45, 13.5],
      hasta: 14.36,
      y: 1240,
      px: 200
    }, {
      de: 0,
      a: 17,
      unidad: '%',
      cuando: 26.6,
      corre: [27.0, 27.8],
      hasta: 28.7,
      y: 400,
      px: 190
    }],
    fichas: [[2.7, 3.5, 'BUENOS HÁBITOS', 'verde'], [4.9, 6.15, 'MALOS HÁBITOS', 'rojo'], [10.9, 12.25, 'BLAIR · JAMA 1996'], [15.2, 16.8, 'EN FORMA', 'verde'], [17.2, 18.1, 'AUNQUE FUMARAN', 'rojo'], [18.4, 20.25, 'SEDENTARIO  |  EN FORMA', undefined, 330, 40], [20.4, 22.3, 'SE LE ACABA ANTES', 'rojo'], [23.5, 24.7, 'MOMMA · 2022'], [29.0, 30.55, 'MENOS RIESGO', 'verde'], [40.45, 41.9, 'ENTRENAR', 'verde'], [42.1, 44.35, 'Y DEJAR LO MALO', 'verde']],
    claves: {
      peor: 'rojo',
      entrenar: 'amarillo',
      'malos': 'rojo',
      buenos: 'verde',
      fumar: 'rojo',
      fumaran: 'rojo',
      fuerza: 'amarillo',
      longevidad: 'verde',
      ideal: 'verde',
      permiso: 'rojo'
    },
    suena: [['publico', 0.1, 0.5], ['whoosh', 1.38, 0.4], ['pop', 1.6, 0.4], ['whoosh', 3.51, 0.4], ['pop', 3.75, 0.4], ['whoosh', 6.18, 0.4], ['whoosh', 8.06, 0.4], ['golpe', 8.98, 0.9], ['whoosh', 10.0, 0.4], ['jadeo', 11.0, 0.5], ['whoosh', 12.26, 0.4], ['publico', 12.6, 0.8], ['whoosh', 14.36, 0.4], ['whoosh', 16.81, 0.35], ['whoosh', 18.11, 0.4], ['whoosh', 20.26, 0.35], ['whoosh', 22.33, 0.4], ['golpe', 23.0, 0.3], ['whoosh', 24.71, 0.4], ['jadeo', 25.2, 0.6], ['whoosh', 26.46, 0.4], ['campana', 27.8, 0.25], ['whoosh', 28.71, 0.4], ['whoosh', 30.59, 0.4], ['golpe', 30.9, 0.4], ['whoosh', 32.31, 0.4], ['whoosh', 34.71, 0.4], ['whoosh', 37.82, 0.4], ['whoosh', 40.31, 0.4], ['whoosh', 41.91, 0.4], ['pop', 42.65, 0.6], ['pop', 43.1, 0.6], ['pop', 43.55, 0.6], ['whoosh', 44.39, 0.4], ['whoosh', 45.91, 0.4], ['whoosh', 47.61, 0.35]]
  });
})(window);
