/* GENERADO por compilar.js desde cinturon-3d.jsx — no editar a mano. */
/* ============================================================
   EL CINTURON (diciembre de 2026) — id: cinturon-3d
   Para que sirve el cinturon de fuerza, en el estilo cine (cine-gym.jsx, cine-sitios.jsx), con la voz de Victor.
   Fuentes: Harman 1989 (mas presion intraabdominal con cinturon), Zink 2001 (la barra sube mas rapido con cinturon a
   90 % de 1RM), Wassell 2000 (JAMA: las fajas de trabajo no bajaron las lesiones de espalda).
   Escenarios: la tarima de noche, el gimnasio, el deposito, la azotea y la playa.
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
    G = C.G;
  var k = C.kit('cinturon-3d', {
      cinto: true
    }),
    Z = k.Z,
    TOR = k.TOR,
    plano = k.plano,
    habla = k.habla,
    AJ = k.AJ;
  var de = function (o) {
      return Object.assign({}, TOR, o);
    },
    SIN = de({
      cinto: false
    }),
    AB = de({
      manoL: 'abierta',
      manoR: 'abierta'
    });
  var OTRO = [de({
    lejos: true,
    gorra: false,
    cinto: 0x26272B,
    colores: {
      camiseta: 0xF4F1EA,
      short: 0x2B4FA0
    }
  }), de({
    lejos: true,
    gorra: false,
    cinto: 0xD9362B,
    colores: {
      camiseta: 0x14905F,
      short: 0x26272B
    }
  })];
  var ESF = function (t) {
      return {
        boca: 'dientes',
        cejas: 1,
        parpado: 0.25 + 0.2 * Math.sin(t * 9)
      };
    },
    SER = function (t) {
      return {
        boca: 'seria',
        cejas: 0.6,
        parpado: C.parpado(t, 0.4)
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
  // una serie de sentadillas: P [[u, k]...] y la barra en su espalda
  function sent(P, o) {
    var f = function (u) {
      return C.sentadilla(u, Object.assign({
        k: curva(P, u),
        tiembla: 0.6
      }, o || {}));
    };
    return {
      pose: function (u) {
        return f(u).pose;
      },
      barra: function (ob, u, id, j) {
        G.barra(ob, id || 'b', f(u).barra, (o || {}).rumbo || 0, {
          juego: j || 'pesada'
        });
      }
    };
  }
  function muerto(P, o) {
    var f = function (u) {
      return C.pesoMuerto(u, Object.assign({
        k: curva(P, u),
        tiembla: 0.6
      }, o || {}));
    };
    return {
      f: f,
      pose: function (u) {
        return f(u).pose;
      },
      barra: function (ob, u, id, j) {
        G.barra(ob, id || 'b', f(u).barra, (o || {}).rumbo || 0, {
          juego: j || 'pesada'
        });
      }
    };
  }
  var tiza = function (e, u, n, p, s) {
    for (var i = 0; i < n; i++) {
      var v = 1.6,
        w = (u + i * v / n) % v / v,
        r = s * w;
      e(p[0] + (azar(i * 3.1) - 0.5) * r * 2, p[1] + 0.05 + 0.35 * w * azar(i * 1.7) + 0.06, p[2] + (azar(i * 5.7) - 0.5) * r * 2, 0.10 + 0.22 * w, 0, 1, 0, i, 0.95, 0.93, 0.90, 0.16 * (1 - w) * Math.min(1, w * 8));
    }
  };

  /* ---------------- 1 · el gancho ---------------- */
  var S1 = sent([[0, 0.55], [0.75, 1], [1.35, 0.72], [2.6, 0.02]]);
  plano(0, 1.38, 'abajo', 'tarima', {
    pose: S1.pose,
    cara: ESF,
    sudor: 0.7,
    obj: function (ob, u) {
      S1.barra(ob, u);
    },
    cam: [[0.95, 0.42, 2.9], [0.02, 0.86, 0], [0.62, 0.55, 2.35], [0.0, 0.80, 0], [54, 50]],
    polvo: function (e, u, t, Fs) {
      C.sudor(e, u, Fs[0], 6);
      tiza(e, u, 14, [0, 0, 0.1], 1.6);
    }
  });
  plano(1.38, 2.62, 'el cinto', 'tarima', {
    pose: S1.pose,
    desde: 1.38,
    cara: ESF,
    sudor: 0.7,
    obj: function (ob, u) {
      S1.barra(ob, u);
    },
    cam: function (q, t, u, Fs) {
      var a = lerp(38, 4, suave(-0.05, 1.05, q)) * C.G2R,
        c = add(Fs[0].abdomen.o, [0, 0.03, 0]),
        m = C.mano(t, 0.006, 2);
      return {
        p: add(add(c, [Math.sin(a) * 1.30, 0.10, Math.cos(a) * 1.30]), m),
        m: add(c, [0, 0.07, 0]),
        fov: 40,
        foco: 1.18,
        ap: 0.008,
        libre: true
      };
    }
  });
  var FILA = [sent([[0, 0.9], [0.7, 0.05], [1.4, 0.95], [2.1, 0.05]], {
    p: [0, 0, 0]
  }), sent([[0, 0.1], [0.6, 0.9], [1.3, 0.08], [2, 0.9]], {
    p: [-0.3, 0, -2.5]
  }), muerto([[0, 0], [0.8, 1], [1.4, 1], [2, 0.1]], {
    p: [0.55, 0, -4.9]
  })];
  plano(2.62, 4.35, 'la gente', 'gym', {
    figs: [{
      pose: FILA[0].pose,
      cara: ESF
    }, {
      modelo: OTRO[0],
      lejos: true,
      pose: FILA[1].pose
    }, {
      modelo: OTRO[1],
      lejos: true,
      pose: FILA[2].pose
    }],
    sala: {
      sinRack: true
    },
    sombra: function () {
      return [0, 0, -1.6, 4];
    },
    obj: function (ob, u) {
      FILA.forEach(function (f, i) {
        f.barra(ob, u, 'f' + i, i ? 'media' : 'pesada');
      });
    },
    cam: [[2.5, 1.25, 3.4], [0.0, 1.0, -0.9], [1.5, 1.45, 3.7], [0.05, 1.05, -0.9], 50, 3.9]
  });

  /* ---------------- 2 · no es una faja ---------------- */
  habla(4.35, 5.78, 'para empezar', 'gym', {
    gesto: 'mano',
    cara: function () {
      return {
        cejas: 0.4
      };
    },
    cam: [[0.45, 1.42, 2.15], [0, 1.33, 0], [0.30, 1.45, 1.85], [0, 1.36, 0], 44]
  });
  plano(5.78, 7.35, 'barriga', 'gym', {
    modelo: AB,
    pose: function (u, to) {
      var p = C.parado(u, {
          ancho: 0.13,
          rumbo: 62
        }),
        s = C.sitio(p.o, 62),
        w = 0.012 * Math.sin(u * 9),
        a = suave(0, 0.35, u);
      ['L', 'R'].forEach(function (n, i) {
        var q = i ? -1 : 1;
        C.lleva(p, n, s.w(q * 0.10, 0.125 + w * q, 0.195), a, {
          polo: s.d(q, -0.35, -0.2),
          dedos: s.d(-q, -0.1, 0.12),
          pulgar: s.d(0, 1, 0.1)
        });
      });
      p.cabeza[1] += 12 * Math.sin(u * 7) * suave(0.1, 0.4, u);
      p.cabeza[0] += 6;
      return p;
    },
    cara: function (t) {
      return {
        boca: 'seria',
        cejas: 0.7,
        parpado: C.parpado(t, 0.6),
        mira: [0, -0.4]
      };
    },
    cam: [[0.25, 1.22, 2.6], [0.08, 1.28, 0], [0.12, 1.20, 2.25], [0.08, 1.30, 0], 46]
  });
  var MAL = muerto([[0, 0.05], [0.7, 0.18], [2.2, 0.55]], {
    tiembla: 1.6
  });
  plano(7.35, 9.45, 'espalda redonda', 'deposito', {
    pose: function (u) {
      var f = MAL.f(u),
        p = f.pose;
      p.pelvis[0] -= 10;
      p.abdomen[0] += 13;
      p.torax[0] += 15;
      p.cabeza[0] += 14;
      return p;
    },
    cara: function (t) {
      return {
        boca: 'dientes',
        cejas: -0.6,
        alza: 0.8,
        parpado: 0.5
      };
    },
    sudor: 0.9,
    obj: function (ob, u) {
      MAL.barra(ob, u);
    },
    cam: [[3.1, 1.0, 0.75], [0, 0.82, -0.05], [2.65, 1.15, 0.45], [0, 0.88, -0.05], 48],
    polvo: function (e, u, t, F) {
      C.sudor(e, u, F[0], 7);
    }
  });
  plano(9.45, 11.21, 'me dolio', 'deposito', {
    modelo: AB,
    pose: function (u) {
      var a = suave(0.05, 0.6, u),
        p = C.parado(u, {
          ancho: 0.15,
          rumbo: 118,
          agacha: 0.02 + 0.03 * a
        }),
        s = C.sitio(p.o, 118);
      p.pelvis[0] += 14 * a;
      p.torax[0] += 6 * a;
      p.cabeza[0] -= 16 * a;
      C.lleva(p, 'R', s.w(-0.09, 0.135, -0.200), a, {
        polo: s.d(-1, 0.1, -0.5),
        dedos: s.d(0.75, -0.75, 0.05),
        pulgar: s.d(-0.7, -0.7, -0.1)
      });
      C.lleva(p, 'L', s.w(0.19, -0.13, 0.20), a, {
        polo: s.d(1, 0, 0.1),
        dedos: s.d(-0.25, -0.8, 0.45),
        pulgar: s.d(-0.9, 0.1, 0.2)
      });
      return p;
    },
    cara: function () {
      return {
        boca: 'dientes',
        cejas: -0.8,
        alza: 1,
        parpado: 0.92
      };
    },
    obj: function (ob) {
      G.barra(ob, 'b', [0.15, 0.225, -1.15], 20, {
        juego: 'pesada'
      });
    },
    cam: [[-0.55, 1.35, 2.95], [0.05, 1.16, 0], [-0.25, 1.30, 2.6], [0.05, 1.20, 0], 48]
  });

  /* ---------------- 3 · como funciona ---------------- */
  function firme(u, o) {
    var p = C.parado(u, {
        ancho: 0.19,
        peso: 0
      }),
      s = C.sitio(p.o, 0),
      g = (o || {}).infla || 0;
    p.torax[0] -= 5 * g;
    ['L', 'R'].forEach(function (n, i) {
      var q = i ? -1 : 1;
      p['hombro' + n] = 9 * g;
      C.lleva(p, n, s.w(q * 0.31, -0.06, 0.06), 1, {
        polo: s.d(q * 0.8, 0.1, -1),
        dedos: s.d(-q * 0.1, -1, 0.1),
        pulgar: s.d(-q * 0.5, 0, 1)
      });
      if (o && o.manos) C.lleva(p, n, s.w(q * lerp(0.17, 0.115, o.tira || 0), 0.108, 0.165), o.manos, {
        polo: s.d(q, -0.25, -0.35),
        dedos: s.d(-q, 0, 0.25),
        pulgar: s.d(0, 1, 0.1)
      });
    });
    return p;
  }
  plano(11.21, 13.10, 'ajusta', 'tarima', {
    pose: function (u) {
      var p = firme(u, {
        manos: suave(0.05, 0.75, u),
        tira: suave(0.8, 1.05, u) - suave(1.05, 1.25, u) + suave(1.25, 1.5, u),
        infla: 0.3
      });
      p.cabeza[0] += lerp(24, 4, suave(1.2, 1.7, u));
      return p;
    },
    cara: SER,
    cam: [[0.75, 1.15, 2.2], [0, 1.12, 0], [0.30, 1.35, 1.75], [0, 1.28, 0], 46]
  });
  var aire = function (e, t, F, k0) {
    var b = C.pegado(F, 'cabeza', [0, 1.603, 0.12]),
      z = F.cabeza.Z,
      x = F.cabeza.X;
    for (var i = 0; i < 34; i++) {
      var v = 0.62,
        w = (t + azar(i * 3.7) * v) % v / v,
        r = 1 - w,
        a = azar(i * 1.9) * 6.283,
        d = 0.40 * r * r,
        R = 0.20 * r * (0.3 + azar(i * 7.3));
      var p = add(add(b, mul(z, d + 0.01)), add(mul(x, Math.cos(a) * R), [0, Math.sin(a) * R, 0]));
      e(p[0], p[1], p[2], 0.0042 + 0.002 * azar(i), 0, 3.4, 1, 0, 0.86, 0.95, 1.0, k0 * Math.min(1, w * 5) * (1 - suave(0.86, 1, w)));
    }
  };
  plano(13.10, 14.30, 'aire', 'tarima', {
    pose: function (u) {
      var g = suave(0.25, 1.1, u),
        p = firme(u, {
          infla: g
        });
      p.cabeza[0] -= 9 * g;
      p.torax[0] -= 3 * g;
      return p;
    },
    cara: function (t) {
      return {
        boca: 'o',
        abre: 0.5 + 0.2 * Math.sin(t * 6),
        cejas: 0.2,
        alza: 0.5,
        parpado: 0.1
      };
    },
    polvo: function (e, u, t, F) {
      aire(e, t, F[0], 0.8 * suave(0.1, 0.4, u));
    },
    cam: [[1.05, 1.50, 1.35], [0.02, 1.52, 0.10], [1.10, 1.46, 1.15], [0.02, 1.53, 0.10], 42]
  });
  plano(14.30, 16.68, 'empuja', 'tarima', {
    pose: function (u) {
      return firme(u, {
        infla: 1
      });
    },
    cara: ESF,
    obj: function (ob, u, t, F) {
      var f = F[0].abdomen,
        c = C.pegado(F[0], 'abdomen', [0, 1.062, 0]);
      [0, 180].forEach(function (a, i) {
        var an = a * C.G2R,
          d = add(mul(f.X, Math.sin(an)), mul(f.Z, Math.cos(an))),
          g = suave(0.12 + i * 0.35, 0.5 + i * 0.35, u),
          l = 0.24 * g * (0.92 + 0.08 * Math.sin(u * 9));
        if (g < 0.02) return;
        var o = add(c, mul(d, 0.175 + 0.022 * Math.sin(u * 9)));
        G.flecha(ob, 'fl' + i, C.Me(o, mul(norma(ve.cruz([0, 1, 0], d)), l), [0, l, 0], mul(d, l)), 0xFFC800);
      });
    },
    cam: [[1.95, 1.18, 1.10], [0, 1.27, 0.02], [2.2, 1.16, 0.42], [0, 1.27, 0.02], 44]
  });
  var SUBE = function (u) {
    return clamp(suave(0.15, 1.9, u) * 0.9 + 0.012 * Math.sin(u * 21) * suave(0.4, 1.2, u), 0, 1);
  };
  plano(16.68, 19.54, 'presion', 'tarima', {
    pose: function (u) {
      return firme(u, {
        infla: 1
      });
    },
    cara: ESF,
    sudor: 0.5,
    obj: function (ob, u) {
      G.manometro(ob, 'mm', C.Mt([0.62, 1.86, -1.35], 0, 0.80), SUBE(u));
    },
    cam: [[0.30, 1.05, 3.55], [0.30, 1.40, -0.3], [0.42, 1.15, 3.15], [0.34, 1.45, -0.3], [54, 52], 3.6]
  });

  /* ---------------- 4 · el resultado ---------------- */
  var ML = [0.0, 0.60, 0.0];
  plano(19.54, 21.75, 'dos latas', 'gym', {
    figuras: [],
    luz: LUZ.gym,
    sombra: function () {
      return [0, 0.7, 0, 0.7];
    },
    obj: function (ob, u, t) {
      G.cajon(ob, 'cj', [0, 0, 0], 0, 0.6);
      var kv = suave(1.35, 1.72, u),
        hb = G.lata(ob, 'lv', [-0.105, 0.60, 0], kv, 0x8E949E),
        hl = G.lata(ob, 'll', [0.105, 0.60, 0], 0, 0xD9362B),
        y0 = 0.60 + 0.122 + 0.030,
        c1 = suave(0.25, 0.95, u),
        baja = lerp(0.16, 0, c1 * c1);
      [[-0.105, y0 - 0.122 + hb + baja], [0.105, y0 + baja]].forEach(function (q, i) {
        C.pieza.pon(ob, 'ds' + i, function () {
          return C.juntar(C.pieza.disco(0, 0.098, 0.052, i ? 0xFFC800 : 0xFFC800));
        }, C.Mr([q[0], q[1] - 0.002, 0], 0, 0, 90 + (i ? 0 : 7 * Math.sin(Math.PI * kv))), {
          linea: 0.0010
        });
      });
    },
    polvo: function (e, u) {
      if (u > 1.4) C.estallido && tiza(e, u - 1.4, 10, [-0.105, 0.60, 0], 0.12);
    },
    cam: [[0.16, 0.86, 1.05], [0, 0.70, 0], [0.05, 0.80, 0.86], [0, 0.685, 0], 38]
  });
  var T1 = sent([[0, 0], [0.25, 0], [1.5, 1], [1.75, 1], [2.9, 0.05]], {
    tiembla: 0.2
  });
  plano(21.75, 23.42, 'rigido', 'azotea', {
    pose: T1.pose,
    desde: 0.55,
    cara: SER,
    sudor: 0.3,
    obj: function (ob, u) {
      T1.barra(ob, u);
    },
    cam: [[-3.4, 1.0, 0.9], [0, 0.98, -0.05], [-2.9, 0.85, 1.6], [0, 0.92, -0.05], 50]
  });
  var T2 = sent([[0, 0], [0.4, 0], [1.7, 1], [2.0, 1], [3.1, 0], [3.5, 0]], {
    tiembla: 0.2
  });
  plano(23.42, 25.62, 'laboratorio', 'gym', {
    pose: T2.pose,
    cara: SER,
    sala: {
      sinRack: true
    },
    obj: function (ob, u, t, F) {
      T2.barra(ob, u, 'b', 'media');
      C.pieza.pon(ob, 'placa', function () {
        var c = C.pieza.caja;
        return C.juntar([c(0.9, 0.02, 0.62, 0xC9CED4, 3, [0, -0.008, 0.03]), c(0.92, 0.012, 0.64, 0xFFC800, 0, [0, -0.012, 0.03])]);
      }, null, {
        linea: 0.0011
      });
      pantalla(ob, u);
    },
    cam: [[2.9, 1.25, 2.6], [-0.35, 1.05, 0], [2.4, 1.15, 3.0], [-0.35, 1.05, 0], 54, 3.6]
  });
  // la pantalla del laboratorio: la barra sube y dibuja su recorrido
  function pantalla(ob, u) {
    var c = C.pieza;
    c.pon(ob, 'pt', function () {
      return C.juntar([c.caja(1.5, 0.95, 0.05, 0x17181B, 12, [0, 1.62, 0]), c.caja(1.38, 0.83, 0.01, 0x24324A, 0, [0, 1.62, 0.028]), c.cil(0.03, 0.03, 1.2, 0x33353B, 3, [0, 0.6, -0.03]), c.caja(0.6, 0.04, 0.4, 0x33353B, 3, [0, 0.02, -0.03])].concat([0, 1, 2, 3].map(function (i) {
        return c.caja(1.38, 0.004, 0.004, 0x4A5E80, 0, [0, 1.35 + i * 0.18, 0.035]);
      })));
    }, C.Mt([-2.35, 0, -1.0], 40), {
      linea: 0.0012
    });
    for (var i = 0; i < 34; i++) {
      if (i / 34 > u / 3.4) break;
      var x = -0.62 + i * 0.0375,
        y = 1.36 + 0.46 * (1 - curva([[0, 0], [0.4, 0], [1.7, 1], [2.0, 1], [3.1, 0], [3.5, 0]], i / 34 * 3.4));
      c.pon(ob, 'pp' + i, function () {
        return C.juntar([c.caja(0.030, 0.030, 0.012, 0xFFC800, 7)]);
      }, C.Mt([-2.35, 0, -1.0], 40).multiply(C.Mt([x, y, 0.04])), {
        g: 'punto',
        linea: 0,
        sombra: false
      });
    }
  }
  plano(25.62, 26.75, 'laboratorio 2', 'gym', {
    pose: T2.pose,
    desde: 2.05,
    cara: ESF,
    sala: {
      sinRack: true
    },
    obj: function (ob, u) {
      T2.barra(ob, u, 'b', 'media');
      pantalla(ob, u);
    },
    cam: [[-0.9, 0.42, 2.6], [0, 1.0, 0], [-1.25, 0.62, 2.9], [0, 1.15, 0], 52]
  });
  var CO = sent([[0, 0], [0.35, 0], [1.6, 1], [1.95, 1], [2.75, 0], [3.6, 0]], {
      p: [0.90, 0, 0],
      tiembla: 0.1
    }),
    SN = sent([[0, 0], [0.35, 0], [1.6, 1], [2.1, 1], [2.7, 0.78], [3.4, 0.62], [4.2, 0.12], [5, 0]], {
      p: [-0.90, 0, 0],
      tiembla: 1.8
    });
  var dosT = function (id) {
    return {
      figs: [{
        pose: CO.pose,
        cara: SER
      }, {
        modelo: Object.assign({}, SIN, {
          colores: {
            camiseta: 0xF4F1EA,
            gorra: 0x2B4FA0
          }
        }),
        pose: SN.pose,
        cara: ESF,
        sudor: 0.9
      }],
      sombra: function () {
        return [0, 0, 0, 3.4];
      },
      obj: function (ob, u) {
        CO.barra(ob, u, 'b1', 'corta');
        SN.barra(ob, u, 'b2', 'corta');
      }
    };
  };
  plano(26.75, 30.0, 'con y sin', 'tarima', Object.assign(dosT(), {
    cam: [[0.0, 1.2, 5.1], [0, 1.12, 0], [0.0, 1.05, 4.75], [0, 1.10, 0], 52],
    polvo: function (e, u, t, F) {
      C.sudor(e, u, F[1], 7);
    }
  }));
  plano(30.0, 31.70, 'gana', 'tarima', Object.assign(dosT(), {
    desde: 3.25,
    cam: [[2.15, 0.75, 3.2], [0.55, 1.15, 0], [2.65, 1.0, 2.9], [0.45, 1.15, 0], 52, 3.3],
    polvo: function (e, u, t, F) {
      C.sudor(e, u, F[1], 7);
    }
  }));

  /* ---------------- 5 · cuando si ---------------- */
  var RK = sent([[0, 0.0], [1.0, 0.0], [1.6, 0.05], [2.4, 0.0]], {
      tiembla: 0.2
    }),
    SACA = function (u) {
      return 0.30 * suave(1.35, 2.2, u);
    };
  plano(31.70, 34.05, 'del rack', 'gym', {
    pose: function (u) {
      var f = C.sentadilla(u, {
        k: lerp(0.09, 0.0, suave(1.0, 1.35, u)),
        p: [0, 0, 0]
      });
      return f.pose;
    },
    cara: SER,
    sala: {
      sinRack: true
    },
    obj: function (ob, u) {
      var f = C.sentadilla(u, {
        k: lerp(0.09, 0.0, suave(1.0, 1.35, u))
      });
      G.barra(ob, 'b', f.barra, 0, {
        juego: 'pesada'
      });
      G.rack(ob, 'rk', [0, 0, f.barra[2] * 0 + 0.055], 0, 1.40);
    },
    cam: [[1.9, 1.75, 2.6], [0.05, 1.32, 0], [0.55, 1.45, 2.7], [0, 1.28, 0], 46]
  });
  var SQ = sent([[0, 0.35], [0.5, 1], [1.0, 0.5]]);
  plano(34.05, 34.98, 'sentadilla', 'playa', {
    pose: SQ.pose,
    cara: ESF,
    sudor: 0.5,
    obj: function (ob, u) {
      SQ.barra(ob, u);
    },
    cam: [[2.6, 0.75, 2.6], [0, 0.88, 0], [2.2, 0.70, 2.8], [0, 0.84, 0], 50]
  });
  var PM = muerto([[0, 0.05], [0.75, 0.95], [1.1, 1]]);
  plano(34.98, 35.98, 'peso muerto', 'deposito', {
    pose: PM.pose,
    cara: ESF,
    sudor: 0.5,
    obj: function (ob, u) {
      PM.barra(ob, u);
    },
    cam: [[-2.1, 0.55, 2.9], [0, 0.80, 0], [-1.7, 0.75, 3.1], [0, 0.95, 0], 50]
  });
  plano(35.98, 37.0, 'press', 'azotea', {
    pose: function (u) {
      return C.press(u, {
        k: curva([[0, 0.05], [0.7, 1], [1.2, 1]], u),
        tiembla: 0.6
      }).pose;
    },
    cara: ESF,
    sudor: 0.5,
    obj: function (ob, u) {
      G.barra(ob, 'b', C.press(u, {
        k: curva([[0, 0.05], [0.7, 1], [1.2, 1]], u),
        tiembla: 0.6
      }).barra, 0, {
        juego: 'media'
      });
    },
    cam: [[1.9, 0.65, 3.3], [0, 1.28, 0], [1.4, 0.55, 3.5], [0, 1.36, 0], 56]
  });
  var GR = muerto([[0, 0], [0.35, 0], [1.25, 1], [2.0, 1], [2.38, 0], [3.5, 0]]);
  plano(37.0, 40.11, 'pocas', 'tarima', {
    pose: GR.pose,
    cara: ESF,
    sudor: 0.8,
    obj: function (ob, u) {
      GR.barra(ob, u);
    },
    polvo: function (e, u, t, F) {
      C.sudor(e, u, F[0], 5);
      if (u > 2.36) {
        var w = u - 2.36;
        [-0.8, 0.8].forEach(function (x, j) {
          for (var i = 0; i < 26; i++) {
            var a = azar(i * 3.3 + j) * 6.283,
              r = (0.35 + 0.9 * azar(i * 1.7 + j)) * (1 - Math.exp(-w * 4));
            e(x + Math.cos(a) * r, 0.05 + 0.30 * azar(i * 5.1) * (1 - Math.exp(-w * 3)), Math.sin(a) * r, 0.16 + 0.3 * w, 0, 1, 0, i, 0.95, 0.93, 0.90, 0.22 * Math.exp(-w * 2.4));
          }
        });
      }
    },
    cam: function (q, t, u) {
      var e = suave(-0.05, 1.05, q),
        g = u > 2.38 ? 0.05 * Math.exp(-(u - 2.38) * 7) * Math.sin((u - 2.38) * 70) : 0,
        m = C.mano(t, 0.012, 3);
      return {
        p: add([lerp(2.4, 0.5, e), lerp(0.40, 0.62, e) + g, lerp(2.7, 3.9, e)], m),
        m: [0, 0.90 + g, 0],
        fov: 52,
        foco: 3.7,
        ap: 0.005,
        libre: true
      };
    }
  });

  /* ---------------- 6 · cuando no ---------------- */
  function mancs(ob, F, id) {
    G.mancuerna(ob, id + 'l', C.enPuno(F, 'L').M);
    G.mancuerna(ob, id + 'r', C.enPuno(F, 'R').M);
  }
  plano(40.11, 41.12, 'curl', 'gym', {
    pose: function (u) {
      return C.curl(u, {
        kL: suave(0.05, 0.8, u),
        kR: 1 - suave(0.05, 0.8, u)
      });
    },
    cara: SER,
    obj: function (ob, u, t, F) {
      mancs(ob, F[0], 'm');
    },
    cam: [[-1.2, 1.25, 2.6], [0, 1.30, 0], [-0.8, 1.27, 2.5], [0, 1.32, 0], 48]
  });
  plano(41.12, 41.98, 'maquina', 'gym', {
    sala: {},
    sombra: function () {
      return [2.9, 0, -5.4, 2.6];
    },
    pose: function (u) {
      var p = C.parado(u, {
          p: [2.9, 0, -5.45],
          rumbo: 180,
          ancho: 0.13,
          peso: 0,
          agacha: 0.03
        }),
        y = lerp(1.17, 0.86, suave(0.05, 0.65, u)),
        z = -5.45 - lerp(0.33, 0.24, suave(0.05, 0.65, u));
      p.torax[0] += 8;
      ['L', 'R'].forEach(function (n, i) {
        var s = i ? 1 : -1;
        C.agarraBarra(p, n, [2.9 + s * 0.17, y, z], [s * 0.15, -0.2, 1], [0, -0.35, -1], [-s, 0, 0]);
      });
      return p;
    },
    cara: SER,
    obj: function (ob, u) {
      var y = lerp(1.17, 0.86, suave(0.05, 0.65, u)),
        z = -5.45 - lerp(0.33, 0.24, suave(0.05, 0.65, u)),
        m = new C.Malla();
      m.tubo([[2.9 - 0.25, y, z], [2.9 + 0.25, y, z]], 0.014, C.colorL(0xB9BEC4), 3, 12);
      m.tubo([[2.9, y, z], [2.9, 2.14, -6.02]], 0.005, C.colorL(0x17181B), 0, 6);
      ob.push({
        id: 'cable',
        geo: m.geo(),
        linea: 0.0009
      });
    },
    cam: [[4.95, 1.35, -5.15], [2.9, 1.32, -5.65], [4.85, 1.40, -4.7], [2.9, 1.32, -5.65], 54]
  });
  plano(41.98, 43.32, 'calentamiento', 'playa', {
    pose: function (u) {
      var a = 0.5 - 0.5 * Math.cos(u * 6.283 * 1.35),
        sa = Math.abs(Math.sin(u * 6.283 * 1.35)) * 0.07,
        p = C.parado(u, {
          ancho: lerp(0.10, 0.36, a),
          peso: 0,
          agacha: 0.03 + 0.045 * a - sa
        });
      p.pieL.p[1] += sa;
      p.pieR.p[1] += sa;
      p.pieL.cab = p.pieR.cab = 160 * sa;
      ['L', 'R'].forEach(function (n) {
        p['brazo' + n] = {
          flex: 8,
          abre: lerp(16, 158, a),
          codo: 22,
          adentro: 0.3,
          giro: 0
        };
        p['hombro' + n] = 16 * a;
      });
      return p;
    },
    cara: BIEN,
    cam: [[1.0, 0.75, 3.9], [0, 1.05, 0], [0.5, 0.85, 3.7], [0, 1.05, 0], 52]
  });
  plano(43.32, 45.66, 'afuera', 'gym', {
    modelo: SIN,
    pose: function (u) {
      var a = u * 1.5;
      return C.curl(u, {
        p: [-0.12, 0, -1.35],
        rumbo: 10,
        kL: 0.5 - 0.5 * Math.cos(a * 2.6),
        kR: 0.5 + 0.5 * Math.cos(a * 2.6)
      });
    },
    cara: BIEN,
    obj: function (ob, u, t, F) {
      mancs(ob, F[0], 'm');
      G.banco(ob, 'bb', [0.30, 0, 0.05], 78);
      G.cinto(ob, 'ci', C.Mr([0.24, 0.512, 0.06], 0, 28, 0));
    },
    sombra: function () {
      return [0, 0, -0.6, 2.8];
    },
    cam: [[0.55, 1.00, 1.95], [0.05, 0.86, -0.6], [0.75, 0.98, 1.65], [0.10, 0.82, -0.6], 50, 1.75]
  });

  /* ---------------- 7 · no es magico ---------------- */
  plano(45.66, 48.30, 'magico', 'tarima', {
    figuras: [],
    sombra: function () {
      return [0, 0.6, 0, 1.6];
    },
    obj: function (ob, u) {
      G.cajon(ob, 'cj', [0, 0, 0], 12, 0.6);
      var c = suave(1.78, 2.06, u),
        y = lerp(1.02 + 0.03 * Math.sin(u * 3), 0.652, c * c);
      G.cinto(ob, 'ci', C.Mr([0, y, 0], 6 * (1 - c), u * 70 * (1 - c) + c * 20, 0));
    },
    luces: function (F, to, u) {
      return [{
        p: [0, 1.5, 0.35],
        alcance: 3,
        color: 0xFFD870,
        k: 2.4 * (1 - suave(1.7, 1.85, u)),
        dir: [0, -1, 0],
        cono: -1
      }];
    },
    polvo: function (e, u) {
      var a = 1 - suave(1.62, 1.86, u);
      if (a > 0) for (var i = 0; i < 70; i++) {
        var v = 1.2,
          w = (u + azar(i) * v) % v / v,
          an = i * 2.4 + u * 2.2,
          r = 0.24 + 0.16 * azar(i * 3.3);
        e(Math.cos(an) * r, 0.82 + 0.5 * w, Math.sin(an) * r, 0.008 + 0.007 * azar(i * 7), 0, 1, 1, 0, 1, 0.86, 0.35, a * Math.sin(w * 3.14));
      }
      if (u > 2.02) tiza(e, u - 2.02, 14, [0, 0.60, 0], 0.4);
    },
    cam: [[0.35, 1.18, 2.1], [0, 0.88, 0], [0.12, 1.02, 1.7], [0, 0.80, 0], 42]
  });
  // los trabajadores del deposito, con chaleco y faja: levantan una caja del suelo y la llevan
  var CHAL = function (c, g) {
      return de({
        cinto: 0x17181B,
        gorra: true,
        colores: {
          camiseta: c,
          short: 0x2B3550,
          gorra: g,
          hebilla: 0x17181B
        }
      });
    },
    TRAB = [CHAL(0xE07A2B, 0xF4F1EA), CHAL(0xE07A2B, 0x2B4FA0), CHAL(0xE07A2B, 0x14905F)];
  function carga(u, o) {
    // k 0 agachado .. 1 parado con la caja contra el pecho; o.p, o.rumbo
    var g = o.k,
      S = C.sitio(o.p, o.rumbo),
      f = C.pesoMuerto(u, {
        p: o.p,
        rumbo: o.rumbo,
        k: lerp(0.10, 1, g),
        ancho: 0.19,
        tiembla: 0
      }),
      p = f.pose,
      c = S.w(0, lerp(0.17, 1.06, g), lerp(0.44, 0.335, g));
    if (g > 0.5) p.torax[0] -= 5 * (g - 0.5) * 2;
    ['L', 'R'].forEach(function (n, i) {
      var s = i ? -1 : 1;
      p['brazo' + n] = {
        p: add(c, sub(S.w(s * 0.232, -0.035, -0.075), S.w(0, 0, 0))),
        polo: S.d(s * 0.8, -0.5, -0.8),
        dedos: S.d(-s * 0.10, -0.12, 1),
        pulgar: S.d(0, 1, 0.1)
      };
    });
    return {
      pose: p,
      caja: c
    };
  }
  function trabajador(i, o) {
    return {
      modelo: Object.assign({}, TRAB[i], {
        manoL: 'abierta',
        manoR: 'abierta'
      }, o.lejos ? {
        lejos: true
      } : {}),
      lejos: o.lejos,
      cara: SER,
      pose: function (u) {
        return carga(u, Object.assign({}, o, {
          k: curva(o.K, u)
        })).pose;
      }
    };
  }
  var QA = [{
    p: [0, 0, 0.3],
    rumbo: -30,
    K: [[0, 0], [0.4, 0], [1.4, 1], [3, 1]]
  }, {
    p: [-1.5, 0, -2.2],
    rumbo: 40,
    K: [[0, 1], [0.8, 1], [1.9, 0], [3, 0]],
    lejos: true
  }, {
    p: [1.6, 0, -3.2],
    rumbo: -70,
    K: [[0, 0], [0.9, 0], [2, 1], [3, 1]],
    lejos: true
  }];
  function cajas(ob, u) {
    QA.forEach(function (o, i) {
      var c = carga(u, Object.assign({}, o, {
        k: curva(o.K, u)
      })).caja;
      G.bulto(ob, 'bu' + i, C.Mt(c, o.rumbo));
    });
  }
  plano(48.30, 50.95, 'deposito', 'deposito', {
    figs: QA.map(function (o, i) {
      return trabajador(i, o);
    }),
    sombra: function () {
      return [0, 0, -1.2, 4.2];
    },
    obj: cajas,
    cam: [[3.6, 3.1, 5.2], [0, 0.9, -1.0], [1.9, 1.9, 4.6], [0, 0.95, -1.0], 50, 4.9]
  });
  var QB = {
    p: [0, 0, 0],
    rumbo: 55,
    K: [[0, 0], [0.3, 0], [1.3, 1], [2.6, 1]]
  };
  plano(50.95, 53.42, 'todo el dia', 'deposito', {
    figs: [trabajador(1, QB), trabajador(0, Object.assign({}, QA[1], {
      p: [-2.0, 0, -3.0]
    }))],
    sombra: function () {
      return [0, 0, -0.8, 3.4];
    },
    obj: function (ob, u) {
      G.bulto(ob, 'b1', C.Mt(carga(u, Object.assign({}, QB, {
        k: curva(QB.K, u)
      })).caja, 55));
      var q = Object.assign({}, QA[1], {
        p: [-2.0, 0, -3.0]
      });
      G.bulto(ob, 'b2', C.Mt(carga(u, Object.assign({}, q, {
        k: curva(q.K, u)
      })).caja, q.rumbo));
    },
    cam: [[1.1, 0.75, 3.1], [0.05, 1.05, 0], [0.55, 1.15, 3.0], [0.08, 1.24, 0], 50]
  });
  plano(53.42, 55.65, 'igual les duele', 'deposito', {
    modelo: Object.assign({}, TRAB[1], {
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    pose: function (u) {
      var a = suave(0.1, 0.7, u),
        p = C.parado(u, {
          ancho: 0.15,
          rumbo: -28,
          agacha: 0.02 + 0.02 * a
        }),
        s = C.sitio(p.o, -28);
      p.pelvis[0] += 10 * a;
      p.torax[0] += 7 * a;
      p.cabeza[0] -= 10 * a;
      C.lleva(p, 'L', s.w(0.09, 0.06, -0.205), a, {
        polo: s.d(1, 0.1, -0.5),
        dedos: s.d(-0.75, -0.75, 0.05),
        pulgar: s.d(0.7, -0.7, -0.1)
      });
      C.lleva(p, 'R', s.w(-0.19, -0.12, 0.20), a, {
        polo: s.d(-1, 0, 0.1),
        dedos: s.d(0.25, -0.8, 0.45),
        pulgar: s.d(0.9, 0.1, 0.2)
      });
      return p;
    },
    cara: function () {
      return {
        boca: 'dientes',
        cejas: -0.7,
        alza: 0.9,
        parpado: 0.9
      };
    },
    obj: function (ob) {
      G.bulto(ob, 'b1', C.Mt([0.62, 0.15, 0.32], 30));
    },
    cam: [[0.95, 1.30, 2.95], [0.03, 1.22, 0], [0.65, 1.25, 2.7], [0.03, 1.26, 0], 50]
  });

  /* ---------------- 8 · la recomendacion ---------------- */
  habla(55.65, 57.32, 'recomiendo', 'azotea', {
    rumbo: 14,
    modelo: {
      cinto: false
    },
    gesto: 'explica',
    cam: [[0.75, 1.45, 2.35], [0.03, 1.28, 0], [0.60, 1.45, 2.0], [0.03, 1.32, 0], 46]
  });
  plano(57.32, 59.92, 'primero', 'playa', {
    modelo: SIN,
    pose: function (u) {
      return C.plancha(u, {
        tiembla: 0.6,
        rumbo: 0,
        p: [0, 0, 0]
      });
    },
    cara: ESF,
    sudor: 0.5,
    obj: function (ob) {
      G.colchoneta(ob, 'co', [0, 0.0, -0.10], 0, 0xD9362B, 2.0);
    },
    sombraR: 2.2,
    cam: [[1.35, 0.32, 2.5], [0, 0.42, 0.25], [1.9, 0.40, 2.2], [0, 0.40, 0.2], 48],
    polvo: function (e, u, t, F) {
      C.sudor(e, u, F[0], 4);
    }
  });
  plano(59.92, 61.25, 'despues', 'tarima', {
    pose: function (u) {
      return firme(u, {
        manos: suave(-0.3, 0.45, u),
        tira: suave(0.55, 0.85, u),
        infla: 0.5
      });
    },
    cara: SER,
    cam: [[-0.62, 1.12, 1.35], [0, 1.08, 0.03], [-0.40, 1.16, 1.18], [0, 1.09, 0.03], 40]
  });
  var FIN = sent([[0, 0.9], [0.18, 1], [1.05, 0.1], [1.35, 0], [4, 0]], {
    tiembla: 0.3
  });
  plano(61.25, 63.92, 'mas fuerte', 'tarima', {
    pose: FIN.pose,
    cara: function (t) {
      return t > 62.7 ? BIEN(t) : ESF(t);
    },
    sudor: 0.6,
    obj: function (ob, u) {
      FIN.barra(ob, u);
    },
    cam: [[2.2, 0.95, -3.5], [0, 1.10, 0], [0.9, 1.45, -4.3], [0, 1.15, 0], 54],
    polvo: function (e, u, t) {
      if (u > 1.4) C.papelitos(e, u, [0, 0.2, 2.6], {
        n: 240,
        radio: 4.5,
        alto: 5,
        desde: 1.4
      });
    }
  });

  /* ---------------- 9 · la pregunta ---------------- */
  habla(63.92, 66.55, 'y tu', 'gym', {
    rumbo: -8,
    gesto: 'mano',
    cam: [[-0.55, 1.40, 2.5], [0, 1.22, 0], [-0.35, 1.42, 2.05], [0, 1.28, 0], 46]
  });
  habla(66.55, 68.07, 'te leo', 'gym', {
    rumbo: -8,
    gesto: 'jarra',
    cara: function () {
      return {
        feliz: false,
        cejas: 0
      };
    },
    cam: [[0.35, 1.42, 1.65], [0, 1.40, 0], [0.22, 1.44, 1.45], [0, 1.42, 0], 44]
  });
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'El cinturón (cine 3D)',
    etapasDe: 5,
    etapaPre: '',
    paso: 'paso',
    accion: 4.2,
    escenas: [{
      nombre: 'gancho',
      dur: 4.35,
      vo: '¿Para qué sirve realmente el cinturón que se pone la gente en el gimnasio?'
    }, {
      nombre: 'no es una faja',
      dur: 6.86,
      vo: 'Para empezar, no es una faja para la barriga y ponértelo no te va a proteger la espalda solo por llevarlo.'
    }, {
      nombre: 'como funciona',
      dur: 8.33,
      vo: 'Funciona de la siguiente manera. Tomas aire, empujas el abdomen contra el cinturón y sube la presión dentro de tu abdomen.'
    }, {
      nombre: 'resultado',
      dur: 12.16,
      vo: 'Esa presión hace que tu tronco sea más rígido. En estudios de 1989 y 2001 se demostró que con el cinturón la sentadilla salió más rápida y más firme.'
    }, {
      nombre: 'cuando',
      dur: 8.41,
      vo: 'Úsalo en tus series más pesadas de sentadilla, peso muerto o press militar, cuando ya mueves mucho peso a pocas repeticiones.'
    }, {
      nombre: 'cuando no',
      dur: 5.55,
      vo: 'En un curl, en máquinas o en el calentamiento, el cinturón no te va a aportar nada.'
    }, {
      nombre: 'no es magico',
      dur: 9.99,
      vo: 'Y no creas que esto es mágico. En un estudio del año 2000 se encontró que los trabajadores que utilizaban faja todo el día no bajaron sus lesiones de espalda.'
    }, {
      nombre: 'recomendacion',
      dur: 8.27,
      vo: 'Mi recomendación, primero aprende a apretar el abdomen sin cinturón y después el cinturón te va a dar más valor agregado.'
    }, {
      nombre: 'pregunta',
      dur: 4.15,
      vo: '¿Y tú ya has utilizado cinturón? Te leo en los comentarios.'
    }],
    rotulos: [[0.05, 2.5, '¿PARA QUÉ *SIRVE*?', 1.2], [5.35, 7.25, 'NO ES UNA *FAJA*', 1.2], [13.1, 14.25, '1. *AIRE*', 1.35], [14.35, 16.6, '2. *EMPUJA*', 1.35], [16.75, 19.45, '3. *PRESIÓN*', 1.35], [31.8, 34.0, '*SÍ* ÚSALO', 1.3], [40.2, 43.25, '*NO* HACE FALTA', 1.2], [45.95, 48.2, 'NO ES *MÁGICO*', 1.25], [55.9, 57.25, 'MI *CONSEJO*', 1.25], [64.0, 66.5, '¿YA LO *USASTE*?', 1.2]],
    fichas: [[8.5, 9.4, 'ESPALDA REDONDA', 'rojo'], [9.5, 11.1, 'NO TE PROTEGE SOLO', 'rojo'], [19.65, 20.85, 'UNA VACÍA · UNA LLENA'], [20.95, 21.7, 'LA PRESIÓN AGUANTA', 'verde'], [22.1, 23.35, 'TRONCO RÍGIDO', 'verde'], [24.1, 25.6, 'HARMAN · 1989'], [25.66, 26.7, 'ZINK · 2001'], [27.7, 29.9, 'SIN CINTURÓN  |  CON CINTURÓN', undefined, 330, 38], [30.1, 31.6, 'MÁS RÁPIDA Y MÁS FIRME', 'verde'], [34.1, 34.95, 'SENTADILLA', 'verde'], [35.02, 35.95, 'PESO MUERTO', 'verde', 330], [36.02, 36.98, 'PRESS MILITAR', 'verde'], [38.0, 40.0, 'MUCHO PESO, POCAS REPS', 'verde', 330], [40.45, 41.08, 'CURL', 'rojo'], [41.16, 41.95, 'MÁQUINAS', 'rojo'], [42.02, 43.28, 'CALENTAMIENTO', 'rojo'], [49.2, 50.9, 'WASSELL · JAMA 2000'], [52.2, 53.35, 'FAJA TODO EL DÍA'], [53.7, 55.55, 'MISMAS LESIONES', 'rojo'], [57.5, 59.85, '1. ABDOMEN FIRME', 'verde'], [60.2, 62.0, '2. EL CINTURÓN', 'verde']],
    claves: {
      cinturón: 'amarillo',
      faja: 'rojo',
      aire: 'amarillo',
      presión: 'amarillo',
      rígido: 'verde',
      rápida: 'verde',
      firme: 'verde',
      nada: 'rojo',
      mágico: 'rojo',
      lesiones: 'rojo'
    },
    suena: [['publico', 0.1, 0.6], ['jadeo', 0.7, 0.6], ['whoosh', 1.34, 0.4], ['whoosh', 2.58, 0.4], ['golpe', 3.7, 0.3], ['whoosh', 4.3, 0.4], ['pop', 5.4, 0.4], ['whoosh', 7.3, 0.4], ['golpe', 9.5, 0.4], ['whoosh', 11.17, 0.4], ['jadeo', 13.4, 0.9], ['pop', 14.45, 0.4], ['whoosh', 16.64, 0.4], ['golpe', 20.4, 0.25], ['golpe', 21.05, 0.7], ['whoosh', 21.7, 0.4], ['whoosh', 23.38, 0.4], ['pop', 24.1, 0.3], ['pop', 25.7, 0.3], ['whoosh', 26.7, 0.4], ['publico', 29.6, 0.5], ['whoosh', 31.66, 0.4], ['golpe', 32.8, 0.4], ['whoosh', 34.0, 0.35], ['whoosh', 34.94, 0.35], ['whoosh', 35.94, 0.35], ['whoosh', 36.96, 0.35], ['golpe', 39.38, 1], ['publico', 38.3, 0.5], ['whoosh', 40.07, 0.4], ['whoosh', 41.08, 0.3], ['whoosh', 41.94, 0.3], ['whoosh', 43.28, 0.3], ['campana', 45.9, 0.25], ['golpe', 47.7, 0.6], ['whoosh', 48.26, 0.4], ['golpe', 53.45, 0.3], ['whoosh', 55.6, 0.4], ['whoosh', 57.28, 0.4], ['whoosh', 59.88, 0.4], ['publico', 62.3, 0.8], ['whoosh', 63.88, 0.4], ['pop', 64.1, 0.4]]
  });
})(window);
