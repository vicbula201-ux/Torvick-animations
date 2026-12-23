/* GENERADO por compilar.js desde review-huevo-3d.jsx — no editar a mano. */
/* ============================================================
   REVIEW DEL HUEVO (diciembre de 2026) — id: review-huevo-3d
   En el estilo cine (cine-gym.jsx, cine-sitios.jsx), con la voz de Victor.
   Fuentes: Evenepoel 1998 (digestion real de la proteina: 90,9 % cocido y 51,3 % crudo), Drouin-Chartier 2020 (BMJ:
   hasta un huevo al dia no se asocio con enfermedad cardiovascular; 215.618 personas).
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
    pon = P.pon,
    R = G.R;
  var k = C.kit('review-huevo-3d', {}),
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
    }),
    RE = de({
      manoL: 'relajada',
      manoR: 'relajada'
    });
  var SER = function (t) {
      return {
        boca: 'seria',
        cejas: 0.5,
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
    },
    FELIZ = function (t) {
      return {
        boca: 'abierta',
        abre: 0.7,
        feliz: true,
        cejas: 0.1,
        parpado: 0
      };
    };
  var ZM = -0.16,
    YM = 0.92; // donde se para detras de la mesada, y su alto
  function dedos(F, S) {
    return mul(F['mano' + S].Y, -1);
  }
  // un huevo apoyado en la palma hacia arriba
  function enPalma(ob, id, F, S, r) {
    var h = F['mano' + S],
      p = add(add(h.o, mul(dedos(F, S), 0.070)), [0, 0.018 + r * 1.0, 0]);
    G.huevo(ob, id, C.Mr(p, 62, 25, 0).multiply(C.Mt([0, 0, 0], 0, r)));
    return p;
  }
  // la luz de un reflector de la tarima
  function foco(p, kk, c) {
    return [{
      p: p,
      alcance: 5,
      color: c || 0xFFE2A0,
      k: kk,
      dir: [0, -1, 0],
      cono: -1
    }];
  }
  function parado(u, o) {
    return C.parado(u, Object.assign({
      ancho: 0.14,
      peso: 0
    }, o || {}));
  }

  /* ---------------- 1 · el gancho ---------------- */
  habla(0, 1.22, 'hola', 'tarima', {
    gesto: 'explica',
    modelo: {},
    cam: [[0.55, 1.35, 2.5], [0, 1.28, 0], [0.35, 1.38, 2.05], [0, 1.32, 0], 46]
  });
  var CAE = function (u) {
    var c = clamp(u / 0.34, 0, 1),
      y = 5 * (1 - c * c),
      r = u > 0.34 ? Math.abs(Math.sin((u - 0.34) * 11)) * 0.20 * Math.exp(-(u - 0.34) * 5) : 0;
    return y + r;
  };
  function pedestal(ob, id, p, r, h) {
    pon(ob, id, function () {
      return C.juntar([P.cil(r, r * 1.06, h, 0xF4F1EA, 12, [0, h / 2, 0], null, 48), P.cil(r * 1.09, r * 1.09, 0.05, 0xFFC800, 12, [0, h, 0], null, 48), P.cil(r * 1.12, r * 1.12, 0.05, 0xFFC800, 12, [0, 0.025, 0], null, 48)]);
    }, C.Mt(p, 0), {
      linea: 0.0013
    });
  }
  plano(1.22, 2.26, 'el huevo', 'tarima', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
        p: [-0.72, 0, 0.45],
        rumbo: 50
      });
      C.festeja(p, u, suave(0.3, 0.6, u), {
        vel: 9
      });
      p.cabeza[0] -= 14;
      return p;
    },
    cara: FELIZ,
    sombra: function () {
      return [0, 0, 0, 3.2];
    },
    obj: function (ob, u) {
      pedestal(ob, 'pe', [0.42, 0, -0.75], 0.72, 0.30);
      var y = CAE(u),
        a = u > 0.34 ? 7 * Math.sin((u - 0.34) * 13) * Math.exp(-(u - 0.34) * 3.5) : 0;
      G.huevo(ob, 'eg', C.Mr([0.42, 0.33 + y + 0.62 * 1.16, -0.75], 0, 30, a).multiply(C.Mt([0, 0, 0], 0, 0.62)));
    },
    polvo: function (e, u) {
      if (u > 0.36) C.papelitos(e, u, [0.35, 0.3, -0.5], {
        n: 200,
        radio: 3,
        alto: 4,
        desde: 0.36
      });
    },
    luces: function () {
      return foco([0.35, 3.4, 0.6], 1.6);
    },
    cam: function (q, t, u) {
      var g = u > 0.34 ? 0.06 * Math.exp(-(u - 0.34) * 8) * Math.sin((u - 0.34) * 75) : 0;
      return {
        p: [lerp(0.5, 0.1, q), 0.75 + g, lerp(5.0, 4.6, q)],
        m: [0, 1.22 + g, 0],
        fov: 50,
        foco: 4.9,
        ap: 0.004,
        libre: true
      };
    }
  });

  /* ---------------- 2 · la proteina ---------------- */
  function muestra(u) {
    var p = parado(u, {
        p: [0, 0, ZM]
      }),
      s = C.sitio([0, 0, ZM], 0);
    C.lleva(p, 'R', s.w(-0.13, 1.33 + 0.01 * Math.sin(u * 2), 0.40), 1, {
      polo: s.d(-0.7, -1, -0.1),
      dedos: s.d(0.15, 0.12, 1),
      pulgar: s.d(-1, 0.0, 0.1)
    });
    C.lleva(p, 'L', s.w(0.30, 0.955, 0.50), 1, {
      polo: s.d(1, 0.2, -0.6),
      dedos: s.d(-0.2, -0.05, 1),
      pulgar: s.d(-1, 0, 0)
    });
    p.cabeza[0] += 6;
    p.cabeza[1] -= 8;
    return p;
  }
  plano(2.26, 5.25, 'seis gramos', 'cocina', {
    modelo: AB,
    pose: muestra,
    cara: BIEN,
    obj: function (ob, u, t, F) {
      enPalma(ob, 'e1', F[0], 'R', 0.030);
      G.carton(ob, 'ca', C.Mt([0.05, YM, 0.72], 12), 1);
    },
    cam: [[0.35, 1.42, 2.35], [-0.03, 1.30, 0.1], [0.02, 1.42, 1.75], [-0.05, 1.33, 0.1], 46, 1.5]
  });
  // el huevo duro partido, en la mesada: las dos mitades se abren
  plano(5.25, 8.10, 'la yema', 'cocina', {
    figuras: [],
    sombra: function () {
      return [0, YM, 0.7, 0.6];
    },
    obj: function (ob, u) {
      var a = suave(0.15, 0.75, u),
        s = 0.052;
      G.plato(ob, 'pl', C.Mt([0, YM, 0.70], 0, 1.35));
      [-1, 1].forEach(function (q) {
        G.medio(ob, 'm' + q, C.Mr([q * lerp(0.0, 0.072, a), YM + 0.058 + 0.02 * Math.sin(Math.PI * a), 0.70], lerp(0, 16, a), q * -14 * a, q * lerp(90, 0, a) * -1).multiply(C.Mt([0, 0, 0], 0, s)));
      });
    },
    cam: [[0.12, 1.36, 1.34], [0, 0.965, 0.70], [-0.05, 1.32, 1.20], [0, 0.965, 0.70], 40]
  });
  function tablero(ob, id, txt, p, ry, c) {
    var S = C.senal('pt' + txt, [[txt, 0.62, c || '#FFD400', '', 0.52]], 2.5, 1.25, {
      y: 0,
      postes: 0,
      fondo: '#14110F',
      borde: c || '#FFD400'
    });
    C.ponSenal(ob, id, S, p, ry || 0, 1);
  }
  plano(8.10, 9.70, 'ocho', 'tarima', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
          p: [0, 0, 0.2]
        }),
        s = C.sitio([0, 0, 0.2], 0),
        a = suave(0.0, 0.35, u);
      C.lleva(p, 'R', s.w(-0.38, 1.52, 0.18), a, {
        polo: s.d(-1, -0.7, 0),
        dedos: s.d(-0.35, 1, 0.1),
        pulgar: s.d(1, 0.3, 0.1)
      });
      return p;
    },
    cara: BIEN,
    obj: function (ob, u) {
      var c = suave(0.05, 0.4, u);
      tablero(ob, 'tb', '8/10', [0, lerp(5.4, 1.80, 1 - Math.pow(1 - c, 3)), -1.5], 0);
    },
    luces: function () {
      return foco([0, 3.4, 1.0], 0.8);
    },
    cam: [[0.3, 1.15, 4.1], [0, 1.45, 0], [0.1, 1.2, 3.7], [0, 1.45, 0], 50]
  });

  /* ---------------- 3 · crudo o cocido ---------------- */
  // el vaso en la mano derecha: el eje sube con el pulgar
  function vasoMano(ob, F, nv) {
    var h = F.manoR,
      d = dedos(F, 'R'),
      t = norma(h.Z),
      x = norma(ve.cruz(t, d));
    if (ve.dot(x, F.torax.X) > 0) x = mul(x, 1);
    var c = add(add(h.o, mul(d, 0.066)), mul(x, 0.0)),
      n = palma(F),
      o = add(add(c, mul(n, 0.036)), mul(t, -0.068));
    G.vaso(ob, 'va', C.Me(o, norma(ve.cruz(t, d)), t, norma(ve.cruz(norma(ve.cruz(t, d)), t))), nv, 3);
  }
  function palma(F) {
    var h = F.manoR,
      n = norma(ve.cruz(h.Z, dedos(F, 'R'))),
      a = F.torax.o;
    return ve.dot(n, sub(a, h.o)) > 0 ? n : mul(n, -1);
  }
  plano(9.70, 11.15, 'al vaso', 'cocina', {
    figuras: [],
    sombra: function () {
      return [0, YM, 0.7, 0.6];
    },
    obj: function (ob, u) {
      var T = [0.12, 0.45, 0.80],
        n = T.filter(function (x) {
          return u > x + 0.20;
        }).length;
      G.vaso(ob, 'v', C.Mt([0, YM, 0.70], 0, 1.25), [0, 0.30, 0.55, 0.80][n], n);
      T.forEach(function (x, i) {
        var w = u - x;
        if (w > 0 && w < 0.20) G.yema(ob, 'ca' + i, [0.004 * i, lerp(1.42, YM + 0.06 + 0.03 * i, w * w / 0.04), 0.70], 0.021);
      });
      G.carton(ob, 'c', C.Mt([-0.20, YM, 0.52], 20), 3);
      [0, 1, 2].forEach(function (i) {
        G.huevo(ob, 'cs' + i, C.Mr([0.16 + 0.055 * i, YM + 0.024, 0.60 + 0.03 * i], 80, 40 * i, 0).multiply(C.Mt([0, 0, 0], 0, R)));
      });
    },
    cam: [[0.12, 1.12, 1.30], [0, 1.02, 0.70], [0.04, 1.09, 1.18], [0, 1.02, 0.70], 40]
  });
  function bebe(u) {
    var s = C.sitio([0, 0, 0], 20),
      a = suave(0.1, 0.65, u),
      p = parado(u, {
        rumbo: 20
      });
    C.lleva(p, 'R', s.w(lerp(-0.13, -0.062, a), lerp(1.17, 1.462, a), lerp(0.32, 0.205, a)), 1, {
      polo: s.d(-1, lerp(-0.9, -0.35, a), 0.05),
      dedos: norma(s.d(0.38, lerp(0.02, 0.75, a), lerp(1, 0.5, a))),
      pulgar: norma(s.d(0, lerp(1, 0.5, a), lerp(0.05, -0.85, a)))
    });
    C.lleva(p, 'L', s.w(0.205, 1.02, 0.045), 1, {
      polo: s.d(1, 0.05, -0.45),
      dedos: s.d(-0.35, -0.45, 1),
      pulgar: s.d(-0.3, 0.9, 0.35)
    });
    p.cabeza[0] -= 13 * a;
    p.torax[0] -= 4 * a;
    return p;
  }
  plano(11.15, 13.15, 'como en las peliculas', 'azotea', {
    modelo: RE,
    pose: bebe,
    cara: function () {
      return {
        boca: 'o',
        abre: 0.35,
        cejas: 0.4,
        parpado: 0.5
      };
    },
    obj: function (ob, u, t, F) {
      vasoMano(ob, F[0], 0.8 - 0.45 * suave(0.8, 2, u));
    },
    cam: [[1.75, 1.25, 1.75], [0.03, 1.42, 0.05], [1.55, 1.32, 1.45], [0.03, 1.46, 0.05], 42]
  });
  plano(13.15, 15.40, 'que asco', 'azotea', {
    modelo: RE,
    desde: 0,
    pose: function (u) {
      var p = bebe(0.0),
        s = C.sitio([0, 0, 0], 20);
      p.cabeza[1] += 15 * Math.sin(u * 8) * suave(0.2, 0.5, u) * (1 - suave(1.4, 1.9, u));
      p.cabeza[0] += 7;
      p.torax[0] += 2;
      return p;
    },
    cara: function (t) {
      return {
        boca: 'dientes',
        cejas: -0.6,
        alza: 0.7,
        parpado: 0.55,
        mira: [-0.3, -0.5]
      };
    },
    obj: function (ob, u, t, F) {
      vasoMano(ob, F[0], 0.35);
    },
    cam: [[0.95, 1.35, 1.95], [0, 1.42, 0.05], [0.80, 1.38, 1.65], [0, 1.44, 0.05], 46]
  });
  function come(u, o) {
    var s = C.sitio([0, 0, ZM], 0),
      a = curva([[0, 0], [0.75, 1], [1.05, 1], [1.7, 0.45], [2.2, 0.45]], u),
      p = parado(u, {
        p: [0, 0, ZM]
      });
    C.lleva(p, 'R', s.w(lerp(-0.20, -0.055, a), lerp(1.13, 1.495, a), lerp(0.42, 0.215, a)), 1, {
      polo: s.d(-1, -0.7, 0.1),
      dedos: norma(s.d(lerp(0.3, 0.75, a), lerp(0.3, 0.45, a), lerp(1, -0.15, a))),
      pulgar: norma(s.d(-0.4, 0.8, -0.5))
    });
    C.lleva(p, 'L', s.w(0.28, 0.955, 0.50), 1, {
      polo: s.d(1, 0.2, -0.6),
      dedos: s.d(-0.2, -0.05, 1),
      pulgar: s.d(-1, 0, 0)
    });
    p.cabeza[0] += 5 * a;
    return p;
  }
  plano(15.40, 17.00, 'cocido', 'cocina', {
    modelo: RE,
    pose: come,
    cara: function (t) {
      var u = t - 15.4;
      return u < 1.0 ? {
        boca: 'abierta',
        abre: 0.8 * suave(0.3, 0.7, u) * (1 - suave(0.85, 1.0, u)) + 0.05,
        cejas: 0.1,
        parpado: 0.1
      } : {
        boca: 'sonrisa',
        feliz: true,
        cejas: 0.1
      };
    },
    obj: function (ob, u, t, F) {
      var h = F[0].manoR,
        c = add(add(h.o, mul(dedos(F[0], 'R'), 0.115)), mul(norma(h.Z), 0.012));
      if (u < 0.90) G.medio(ob, 'mm', C.Me(c, F[0].torax.X, mul(F[0].torax.Z, 0.9), mul([0, 1, 0], -1)).multiply(C.Mt([0, 0, 0], 0, 0.019)));
      G.plato(ob, 'pl', C.Mt([0.02, YM, 0.68], 0, 1.1));
      [[-0.04, 0.66], [0.05, 0.71], [0.02, 0.62]].forEach(function (q, i) {
        G.medio(ob, 'pm' + i, C.Mr([q[0], YM + 0.032, q[1]], 6, 60 * i, 0).multiply(C.Mt([0, 0, 0], 0, R)));
      });
    },
    cam: [[0.55, 1.38, 1.95], [0, 1.32, 0], [0.40, 1.42, 1.6], [0, 1.36, 0], 44]
  });
  // dos tubos de vidrio que se llenan: lo que aprovechas
  function tubo(ob, id, x, z, kk, c) {
    var h = 1.9,
      r = 0.27,
      n = Math.max(0.004, kk * h);
    pedestal(ob, id + 'b', [x, 0, z], 0.33, 0.16);
    pon(ob, id + 'l', function () {
      return C.juntar([P.cil(1, 1, 1, c, 12, [0, 0.5, 0], null, 44)]);
    }, C.Mt([x, 0.19, z], 0, [r * 0.93, n, r * 0.93]), {
      g: 'liq' + c,
      linea: 0
    });
    pon(ob, id + 'v', function () {
      return C.juntar([P.torno([[r, 0], [r, h], [r * 0.95, h], [r * 0.95, 0]], 0xDDEBF0, 14)]);
    }, C.Mt([x, 0.19, z], 0), {
      g: 'tuboV',
      linea: 0,
      sombra: false
    });
    pon(ob, id + 't', function () {
      return C.juntar([P.cil(r * 1.12, r * 1.12, 0.07, 0x26272B, 3, [0, h, 0], null, 44)].concat([0.25, 0.5, 0.75].map(function (q) {
        return {
          geo: new global.THREE.TorusGeometry(r * 1.01, 0.006, 6, 44),
          color: 0x26272B,
          tipo: 0,
          p: [0, h * q, 0],
          r: [90, 0, 0]
        };
      })));
    }, C.Mt([x, 0.19, z], 0), {
      g: 'tuboT',
      linea: 0.0011
    });
  }
  function apunta(u, rumbo, p0, lado, y) {
    var p = parado(u, {
        p: p0,
        rumbo: rumbo
      }),
      s = C.sitio(p0, rumbo),
      q = lado === 'L' ? 1 : -1,
      a = suave(0.05, 0.5, u);
    C.lleva(p, lado, s.w(q * 0.50, y || 1.34, 0.16), a, {
      polo: s.d(q * 0.3, -1, -0.4),
      dedos: s.d(q, 0.10, 0.25),
      pulgar: s.d(0, 1, -0.2)
    });
    p.cabeza[1] += q * 24 * a;
    return p;
  }
  plano(17.00, 19.75, 'noventa y uno', 'tarima', {
    modelo: AB,
    pose: function (u) {
      return apunta(u, 0, [-0.55, 0, 0.1], 'L');
    },
    cara: BIEN,
    sombra: function () {
      return [0, 0, 0, 2.8];
    },
    obj: function (ob, u) {
      tubo(ob, 'a', 0.55, -0.15, 0.91 * suave(0.05, 1.0, u), 0xFFB20A);
    },
    luces: function () {
      return foco([0.5, 3.2, 1.0], 1.0);
    },
    cam: [[0.3, 0.95, 4.1], [0, 1.22, 0], [0.12, 1.12, 3.7], [0, 1.24, 0], 48]
  });
  plano(19.75, 21.40, 'crudo', 'cocina', {
    figuras: [],
    sombra: function () {
      return [0, YM, 0.7, 0.6];
    },
    obj: function (ob, u) {
      var w = u;
      G.plato(ob, 'pl', C.Mt([0, YM, 0.70], 0, 1.3));
      var c = suave(0.35, 0.62, w),
        y = lerp(1.17, YM + 0.024, c * c);
      if (w < 0.60) {
        G.yema(ob, 'y', [0, y, 0.70], 0.020);
        [-1, 1].forEach(function (q) {
          G.huevo(ob, 'h' + q, C.Mr([q * 0.032 * suave(0.1, 0.3, w), 1.20 + 0.012 * suave(0.1, 0.3, w), 0.70], 0, 0, 90 + q * 22 * suave(0.1, 0.3, w)).multiply(C.Mt([0, 0, 0], 0, w < 0.12 ? q > 0 ? 0.026 : 0.0259 : 0.001)));
        });
      } else {
        var s = 1 + 0.12 * Math.sin((w - 0.6) * 26) * Math.exp(-(w - 0.6) * 5);
        pon(ob, 'cl', function () {
          return C.juntar([P.torno([[0, 0.010], [0.05, 0.009], [0.085, 0.006], [0.098, 0.0]], 0xF7E9B8, 12, null, null, 44)]);
        }, C.Mt([0, YM + 0.006, 0.70], 0, [0.95 * s, 1, 0.88 * s]), {
          g: 'clara',
          linea: 0.0008
        });
        G.yema(ob, 'y', [0.012, YM + 0.026, 0.705], 0.024 * (2 - s));
      }
    },
    cam: [[0.20, 1.30, 1.26], [0, 1.02, 0.70], [0.10, 1.24, 1.10], [0, 0.985, 0.70], 42]
  });
  plano(21.40, 23.85, 'cincuenta y uno', 'tarima', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
        p: [0, 0, 0.35]
      });
      C.gesto(p, u, 0.3, 'explica', 0, {
        kg: suave(0.1, 0.6, u)
      });
      p.cabeza[1] += lerp(-26, 24, suave(0.5, 1.4, u));
      return p;
    },
    cara: SER,
    sombra: function () {
      return [0, 0, 0, 3];
    },
    obj: function (ob, u) {
      tubo(ob, 'a', 0.92, -0.25, 0.91, 0xFFB20A);
      tubo(ob, 'b', -0.92, -0.25, 0.51 * suave(0.05, 0.9, u), 0xE8D48A);
    },
    luces: function () {
      return foco([0, 3.2, 1.0], 0.9);
    },
    cam: [[0.0, 1.05, 5.3], [0, 1.25, 0], [0.0, 1.15, 4.8], [0, 1.25, 0], 50]
  });

  /* ---------------- 4 · el colesterol ---------------- */
  habla(23.85, 25.70, 'colesterol', 'playa', {
    gesto: 'explica',
    rumbo: -10,
    cam: [[-0.75, 1.40, 2.4], [0, 1.27, 0], [-0.55, 1.42, 2.0], [0, 1.31, 0], 46]
  });
  var AGU = function (u) {
    return clamp(curva([[0, 0.2], [0.5, 0.85], [1.0, 0.45], [1.5, 0.75], [2.0, 0.55], [2.6, 0.62]], u), 0, 1);
  };
  plano(25.70, 28.20, 'es cierto', 'gym', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
          p: [-0.55, 0, 0.1],
          rumbo: 26
        }),
        s = C.sitio([-0.55, 0, 0.1], 26);
      C.lleva(p, 'R', s.w(-0.035, 1.435, 0.150), suave(0, 0.5, u), {
        polo: s.d(-0.6, -1, 0.2),
        dedos: s.d(0.45, 0.65, -0.05),
        pulgar: s.d(0.2, 0.5, -0.8)
      });
      C.lleva(p, 'L', s.w(0.02, 1.13, 0.215), suave(0, 0.5, u), {
        polo: s.d(1, -0.5, 0),
        dedos: s.d(-1, 0.05, 0.1),
        pulgar: s.d(0, 1, 0.1)
      });
      p.cabeza[1] += 16;
      p.cabeza[0] -= 5;
      return p;
    },
    cara: function (t) {
      return {
        boca: 'seria',
        cejas: 0.5,
        alza: 0.4,
        mira: [0.6, 0.3],
        parpado: C.parpado(t, 0.4)
      };
    },
    sombra: function () {
      return [0, 0, 0, 2.6];
    },
    obj: function (ob, u) {
      G.manometro(ob, 'mm', C.Mt([0.52, 1.42, -0.55], -8, 0.62), AGU(u));
      pedestal(ob, 'pe', [0.52, 0, -0.62], 0.30, 0.42);
    },
    cam: [[0.35, 1.25, 3.5], [0.02, 1.28, 0], [0.15, 1.30, 3.05], [0.02, 1.30, 0], 48]
  });
  // la multitud: 200.000 personas, la camara vuela por encima
  Z.escena(28.20, 32.0, 'doscientas mil', {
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
      G.deposito && 0;
    },
    cam: function (q, t) {
      var e = suave(-0.15, 1.05, q);
      return {
        p: [lerp(-2, 1.5, e), lerp(1.9, 9.5, e), lerp(23.5, 27, e)],
        m: [0, lerp(1.4, -1.0, e), lerp(12, 6, e)],
        fov: 54,
        foco: lerp(6, 20, e),
        ap: 0.005,
        libre: true
      };
    }
  });
  plano(32.0, 34.25, 'uno al dia', 'cocina', {
    figuras: [],
    sombra: function () {
      return [0, YM, 0.7, 1.0];
    },
    obj: function (ob, u) {
      for (var i = 0; i < 7; i++) {
        var x = -0.66 + i * 0.22,
          c = u - 0.12 - i * 0.17,
          y = c < 0 ? null : c < 0.16 ? lerp(0.30, 0, c * c / 0.0256) : 0.028 * Math.abs(Math.sin((c - 0.16) * 14)) * Math.exp(-(c - 0.16) * 6);
        pon(ob, 'hu' + i, function () {
          return C.juntar([P.torno([[0, 0], [0.026, 0], [0.024, 0.006], [0.010, 0.014], [0.010, 0.030], [0.022, 0.044], [0.027, 0.058], [0.0245, 0.058], [0.018, 0.046], [0, 0.040]], [0xD9362B, 0xFFC800, 0xF4F1EA][i % 3], 12)]);
        }, C.Mt([x, YM, 0.70], 0, 1.35), {
          g: 'huevera' + i % 3,
          linea: 0.0010
        });
        if (y != null) G.huevo(ob, 'e' + i, C.Mt([x, YM + 0.092 + y, 0.70], 0, 0.028));
      }
    },
    cam: [[-0.75, 1.17, 1.36], [-0.32, 1.00, 0.70], [0.60, 1.15, 1.42], [0.20, 1.00, 0.70], 46, 0.75, 'lin']
  });
  // un corazon que late
  function corazon(ob, id, M, c) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        n = 56,
        H = 14,
        i,
        j,
        ant = null,
        col = C.colorL(c || 0xD9362B),
        q = function (a, b) {
          var s = Math.sin(b),
            x = 16 * Math.pow(Math.sin(a), 3),
            y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a);
          return [x * s / 17, (y * s + 2.5 * (1 - s)) / 17, Math.cos(b) * 0.46];
        };
      for (i = 0; i <= H; i++) {
        var b = lerp(0.02, Math.PI - 0.02, i / H),
          f = [];
        for (j = 0; j < n; j++) {
          var a = j / n * 6.2832,
            p = q(a, b),
            n1 = norma(ve.cruz(sub(q(a, b + 0.01), q(a, b - 0.01)), sub(q(a + 0.012, b), q(a - 0.012, b))));
          if (ve.dot(n1, [p[0], p[1] - 0.15, p[2] * 1.5]) < 0) n1 = mul(n1, -1);
          f.push(m.v(p, n1, col, 12));
        }
        if (ant) for (j = 0; j < n; j++) m.cuad(ant[j], ant[(j + 1) % n], f[(j + 1) % n], f[j]);
        ant = f;
      }
      return m.geo();
    }, M, {
      g: 'coraz' + (c || ''),
      linea: 0.0014
    });
  }
  var LATE = function (u) {
    var x = u * 1.25 % 1;
    return 1 + 0.10 * Math.exp(-Math.pow((x - 0.12) / 0.06, 2)) + 0.06 * Math.exp(-Math.pow((x - 0.32) / 0.06, 2));
  };
  plano(34.25, 37.41, 'el corazon', 'playa', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
          p: [-0.42, 0, 0.2],
          rumbo: 14
        }),
        s = C.sitio([-0.42, 0, 0.2], 14);
      C.lleva(p, 'R', s.w(0.055, 1.315, 0.155), suave(0.05, 0.6, u), {
        polo: s.d(-0.8, -1, 0.2),
        dedos: s.d(1, 0.18, 0.05),
        pulgar: s.d(0, 1, 0.1)
      });
      p.cabeza[1] += 12 * suave(0.6, 1.2, u);
      return p;
    },
    cara: BIEN,
    sombra: function () {
      return [0, 0, 0, 2.6];
    },
    obj: function (ob, u) {
      corazon(ob, 'co', C.Mr([0.46, 1.42 + 0.03 * Math.sin(u * 2), -0.25], 0, -14 + 8 * Math.sin(u * 1.2), 0).multiply(C.Mt([0, 0, 0], 0, 0.38 * LATE(u))));
    },
    cam: [[0.75, 1.15, 3.6], [0.0, 1.22, 0], [0.25, 1.25, 3.2], [0.0, 1.25, 0], 48]
  });

  /* ---------------- 5 · versatil ---------------- */
  // malabares: tres huevos en cascada, cada mano lanza y ataja
  var PER = 0.92;
  function mal(u, i) {
    var f = (u / PER + i * 2 / 3) / 2,
      h = Math.floor(f * 2),
      x = f * 2 - h,
      d = h % 2 ? 1 : -1,
      vu = 0.72;
    return x < vu ? {
      v: 1,
      x: lerp(d * 0.13, -d * 0.215, x / vu),
      y: 1.20 + 0.33 * 4 * (x / vu) * (1 - x / vu),
      h: h
    } : {
      v: 0,
      mano: d > 0 ? 'R' : 'L',
      q: (x - vu) / (1 - vu)
    };
  }
  function manoM(u, S) {
    var d = S === 'L' ? 1 : -1;
    for (var i = 0; i < 3; i++) {
      var m = mal(u, i);
      if (!m.v && m.mano === S) return [d * lerp(0.215, 0.13, m.q), 1.20 - 0.075 * Math.sin(Math.PI * m.q)];
    }
    return null;
  }
  function manoS(u, S) {
    var d = S === 'L' ? 1 : -1,
      a = manoM(u, S);
    if (a) return a;
    var i,
      x0 = null,
      t0 = 0,
      t1 = 0;
    for (i = 1; i < 90; i++) if (manoM(u - i * 0.01, S)) {
      t0 = i * 0.01;
      break;
    }
    for (i = 1; i < 90; i++) if (manoM(u + i * 0.01, S)) {
      t1 = i * 0.01;
      break;
    }
    var q = t0 / Math.max(0.01, t0 + t1);
    return [d * lerp(0.13, 0.215, suave(0, 1, q)), 1.20 + 0.012 * Math.sin(Math.PI * q)];
  }
  plano(37.41, 40.40, 'malabares', 'cocina', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
          p: [0, 0, ZM]
        }),
        s = C.sitio([0, 0, ZM], 0);
      ['L', 'R'].forEach(function (n) {
        var q = n === 'L' ? 1 : -1,
          m = manoS(u + 1, n);
        C.lleva(p, n, s.w(m[0], m[1] - 0.045, 0.30), 1, {
          polo: s.d(q * 0.7, -1, -0.4),
          dedos: s.d(-q * 0.18, 0.12, 1),
          pulgar: s.d(q, 0, 0)
        });
      });
      p.cabeza[0] -= 7;
      p.cabeza[1] += 5 * Math.sin(u * 3.4);
      return p;
    },
    cara: function (t) {
      return {
        boca: 'sonrisa',
        cejas: 0.2,
        alza: 0.4,
        mira: [0.3 * Math.sin(t * 6.8), 0.5]
      };
    },
    obj: function (ob, u) {
      for (var i = 0; i < 3; i++) {
        var m = mal(u + 1, i),
          a = u * 260 + i * 120,
          p;
        if (m.v) p = [m.x, m.y + 0.012, 0.375];else {
          var h = manoS(u + 1, m.mano);
          p = [h[0], h[1] + 0.012, 0.375];
        }
        G.huevo(ob, 'e' + i, C.Mr(add(p, [0, 0, ZM]), a, 20, a * 0.3).multiply(C.Mt([0, 0, 0], 0, 0.028)), {
          c: i === 1 ? 0xF4E3CC : 0
        });
      }
      G.carton(ob, 'c', C.Mt([0.35, YM, 0.72], -14), 3);
      G.sarten(ob, 's', C.Mt([-0.36, YM + 0.008, 0.70], 14));
    },
    cam: [[0.45, 1.35, 2.55], [0, 1.34, 0], [0.15, 1.38, 2.2], [0, 1.38, 0], 46]
  });
  function macro(de0, a, n, f, c) {
    plano(de0, a, n, 'cocina', {
      figuras: [],
      sombra: function () {
        return [0, YM, 0.7, 0.6];
      },
      obj: f,
      polvo: function (e, u) {
        for (var i = 0; i < 12; i++) {
          var v = 1.3,
            w = (u + 5 + i * v / 12) % v / v;
          e((azar(i * 3) - 0.5) * 0.16 + 0.02 * Math.sin(w * 6 + i), YM + 0.06 + 0.30 * w, 0.70 + (azar(i * 5) - 0.5) * 0.14, 0.03 + 0.08 * w, 0, 1, 0, i, 1, 0.98, 0.94, 0.10 * Math.sin(w * 3.14));
        }
      },
      cam: c || [[0.16, 1.34, 1.18], [0, 0.96, 0.70], [0.06, 1.27, 1.07], [0, 0.96, 0.70], 40]
    });
  }
  macro(40.40, 41.25, 'frito', function (ob, u) {
    G.sarten(ob, 's', C.Mt([0, YM + 0.008, 0.70], 24));
    G.frito(ob, 'f', C.Mr([0, YM + 0.012, 0.70], 0, 30 + 10 * u, 0).multiply(C.Mt([0, 0, 0], 0, 1.35 + 0.03 * Math.sin(u * 20) * Math.exp(-u * 4))));
  });
  macro(41.25, 41.90, 'duro', function (ob, u) {
    G.plato(ob, 'pl', C.Mt([0, YM, 0.70], 0, 1.25));
    [[-0.050, 0.025], [0.050, 0.018], [0.0, -0.058]].forEach(function (q, i) {
      G.medio(ob, 'm' + i, C.Mr([q[0], YM + 0.044, 0.70 + q[1]], 8, 40 * i - 30 + 12 * u, 0).multiply(C.Mt([0, 0, 0], 0, 0.030)));
    });
  }, [[-0.14, 1.32, 1.14], [0, 0.96, 0.70], [-0.05, 1.25, 1.05], [0, 0.96, 0.70], 40]);
  macro(41.90, 42.65, 'revuelto', function (ob, u) {
    G.sarten(ob, 's', C.Mr([0, YM + 0.008, 0.70], 0, 24, 0));
    pon(ob, 'rv', function () {
      var L = [];
      for (var i = 0; i < 46; i++) {
        var a = i * 2.4,
          r = 0.098 * Math.sqrt(i / 46);
        L.push(P.bola(0.017 + 0.011 * azar(i * 3), [0xFFD24A, 0xFFC426, 0xFFDF7A][i % 3], 12, [Math.cos(a) * r, 0.012 + 0.014 * azar(i * 5), Math.sin(a) * r], [1.25, 0.62, 1]));
      }
      return C.juntar(L);
    }, C.Mt([0.004 * Math.sin(u * 24), YM + 0.012, 0.70 + 0.004 * Math.cos(u * 21)], 6 * Math.sin(u * 9)), {
      linea: 0.0008
    });
  });
  // la tortilla que se da vuelta en el aire
  function sarM(u) {
    var a = curva([[0, 0], [0.22, -0.3], [0.38, 1], [0.6, 0.15], [0.9, 0.1], [1.4, 0]], u);
    return [-0.12, 1.12 + 0.085 * a, 0.62, -14 * a];
  }
  plano(42.65, 43.95, 'tortilla', 'cocina', {
    modelo: de({
      manoL: 'abierta'
    }),
    pose: function (u) {
      var p = parado(u, {
          p: [0, 0, ZM]
        }),
        s = C.sitio([0, 0, ZM], 0),
        m = sarM(u),
        a = m[3] * C.G2R;
      C.agarraBarra(p, 'R', [m[0], m[1] + 0.040 * Math.cos(a) + 0.245 * Math.sin(a), m[2] - 0.255 * Math.cos(a)], s.d(-1, -0.6, -0.3), s.d(1, 0, 0.1), s.d(0, 0.1, 1));
      C.lleva(p, 'L', s.w(0.30, 1.05, 0.30), 1, {
        polo: s.d(1, -0.3, -0.6),
        dedos: s.d(0.2, 0.3, 1),
        pulgar: s.d(-0.4, 1, 0)
      });
      p.cabeza[0] -= 6 * suave(0.35, 0.6, u) * (1 - suave(0.8, 1.05, u));
      return p;
    },
    cara: function (t) {
      return {
        boca: 'o',
        abre: 0.4,
        cejas: 0.1,
        alza: 0.8
      };
    },
    obj: function (ob, u) {
      var m = sarM(u);
      G.sarten(ob, 's', C.Mr([m[0], m[1], m[2]], -m[3] * 1, 180, 0));
      var w = clamp((u - 0.38) / 0.56, 0, 1),
        y = w > 0 && w < 1 ? 0.45 * 4 * w * (1 - w) : 0;
      pon(ob, 'to', function () {
        return C.juntar([P.torno([[0, 0], [0.095, 0], [0.108, 0.010], [0.108, 0.022], [0.095, 0.032], [0, 0.032]], 0xF0B43C, 0, null, null, 44), P.cil(0.088, 0.088, 0.002, 0xC98528, 0, [0, 0.0325, 0], null, 40), P.cil(0.088, 0.088, 0.002, 0xD9962F, 0, [0, -0.0005, 0], null, 40)]);
      }, C.Mr([m[0], m[1] + 0.026 + y, m[2]], m[3] + 180 * suave(0, 1, w), 0, 0).multiply(C.Mt([0, -0.016, 0])), {
        linea: 0.0011
      });
    },
    cam: [[0.55, 1.30, 2.4], [-0.09, 1.40, 0.1], [0.35, 1.35, 2.2], [-0.09, 1.40, 0.1], 48]
  });
  function podio(ob) {
    [[0, 0.62, 0xFFC800], [-0.96, 0.40, 0xC9CED4], [0.96, 0.28, 0xC98A5A]].forEach(function (q, i) {
      pon(ob, 'po' + i, function () {
        return C.juntar([P.caja(0.94, q[1], 0.80, 0xF4F1EA, 12, [0, q[1] / 2, 0]), P.caja(0.96, 0.05, 0.82, q[2], 12, [0, q[1] - 0.02, 0])]);
      }, C.Mt([q[0] + 0.42, 0, -0.9], 0), {
        linea: 0.0013
      });
    });
  }
  plano(43.95, 45.86, 'diez', 'tarima', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
        p: [-0.66, 0, 0.45],
        rumbo: 18
      });
      C.festeja(p, u, suave(0.0, 0.4, u), {
        vel: 8
      });
      return p;
    },
    cara: FELIZ,
    sombra: function () {
      return [0, 0, 0, 3];
    },
    obj: function (ob, u) {
      podio(ob);
      G.huevo(ob, 'eg', C.Mt([0.42, 0.63 + 0.34 * 1.16 + 0.05 * Math.abs(Math.sin(u * 7)), -0.9], 40 * u, 0.34));
      tablero(ob, 'tb', '10/10', [0.1, 2.72, -2.2], 0, '#FFD400');
    },
    polvo: function (e, u) {
      C.papelitos(e, u, [0, 0.4, -0.6], {
        n: 260,
        radio: 4,
        alto: 5,
        desde: 0.15
      });
    },
    luces: function () {
      return foco([0, 3.4, 1.0], 1.2);
    },
    cam: [[0.55, 0.95, 5.2], [0, 1.55, 0], [0.25, 1.05, 4.8], [0, 1.55, 0], 52]
  });

  /* ---------------- 6 · mentiras, 9 de 10 ---------------- */
  habla(45.86, 46.95, 'mentiras', 'tarima', {
    gesto: 'mano',
    retoca: function (p, T) {
      p.cabeza[1] += 14 * Math.sin((T - 45.9) * 11) * suave(46.0, 46.2, T);
      return p;
    },
    cam: [[0.25, 1.45, 1.75], [0, 1.42, 0], [0.18, 1.46, 1.5], [0, 1.43, 0], 42]
  });
  plano(46.95, 49.20, 'nueve', 'tarima', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
        p: [-0.66, 0, 0.45],
        rumbo: 0
      });
      C.gesto(p, u, 0.2, 'jarra', 0, {});
      var a = suave(0.2, 0.5, u) * (1 - suave(1.5, 1.9, u));
      p.cabeza[1] += 38 * a;
      p.torax[1] += 12 * a;
      p.cabeza[0] -= 14 * a;
      return p;
    },
    cara: SER,
    sombra: function () {
      return [0, 0, 0, 3];
    },
    obj: function (ob, u) {
      podio(ob);
      G.huevo(ob, 'eg', C.Mr([0.42, 0.63 + 0.34 * 1.12, -0.9], 0, 30, 9 * Math.sin(u * 6) * suave(0.4, 0.8, u)).multiply(C.Mt([0, 0, 0], 0, 0.34)));
      var c = clamp((u - 0.10) / 0.55, 0, 1),
        a = 180 * suave(0, 1, c),
        v = a < 90 ? '10/10' : '9/10';
      tablero(ob, 'tb' + v, v, [0.1, 2.72 - 0.05 * Math.sin(u * 40) * Math.exp(-Math.max(0, u - 0.65) * 7) * (u > 0.65 ? 1 : 0), -2.2], a > 90 ? a - 180 : a, a < 90 ? '#FFD400' : '#FF6A5A');
    },
    cam: [[-0.4, 1.0, 5.1], [0, 1.55, 0], [-0.15, 1.1, 4.7], [0, 1.55, 0], 52]
  });
  // mira al huevo y espera a que se pele solo
  plano(49.20, 51.15, 'pelate', 'cocina', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
          p: [0, 0, ZM - 0.04],
          agacha: 0.10
        }),
        s = C.sitio([0, 0, ZM - 0.04], 0);
      p.pelvis[0] += 26;
      p.torax[0] += 8;
      p.cabeza[0] -= 12;
      ['L', 'R'].forEach(function (n, i) {
        var q = i ? -1 : 1;
        C.lleva(p, n, s.w(q * 0.30, 0.957, 0.56), 1, {
          polo: s.d(q, 0.3, -0.5),
          dedos: s.d(-q * 0.55, -0.04, 1),
          pulgar: s.d(-q, 0, -0.4)
        });
      });
      p.cabeza[2] += 8 * Math.sin(u * 2.2);
      return p;
    },
    cara: function (t) {
      return {
        boca: 'seria',
        cejas: 0.9,
        parpado: 0.35,
        mira: [0, -0.5]
      };
    },
    obj: function (ob, u) {
      G.huevo(ob, 'e', C.Mt([0, YM + 0.036, 0.78], 0, 0.031));
    },
    cam: [[0.42, 1.10, 1.95], [0, 1.22, 0.35], [0.18, 1.08, 1.76], [0, 1.22, 0.35], 42, 1.25]
  });
  plano(51.15, 52.37, 'no se pela', 'cocina', {
    figuras: [],
    sombra: function () {
      return [0, YM, 0.75, 0.6];
    },
    obj: function (ob, u) {
      var a = 7 * Math.sin(u * 34) * suave(0.1, 0.25, u) * (1 - suave(0.55, 0.62, u)),
        c = suave(0.80, 1.02, u);
      G.huevo(ob, 'e', C.Mr([0.03 * c, YM + lerp(0.052, 0.046, c), 0.75], 0, 0, a - 86 * c * c).multiply(C.Mt([0, 0, 0], 0, 0.045)));
    },
    cam: [[0.10, 1.06, 1.42], [0.03, 1.0, 0.75], [0.06, 1.05, 1.34], [0.03, 0.995, 0.75], 38]
  });

  /* ---------------- 7 · la pregunta ---------------- */
  habla(52.37, 54.95, 'y a ti', 'cocina', {
    p: [0, 0, ZM],
    gesto: 'explica',
    kg: 1,
    obj: function (ob) {
      G.carton(ob, 'c', C.Mt([0.30, YM, 0.74], -14), 3);
      G.plato(ob, 'pl', C.Mt([-0.30, YM, 0.72], 0, 1.1));
      G.frito(ob, 'f', C.Mt([-0.30, YM + 0.008, 0.72], 40, 1.2));
    },
    cam: [[-0.45, 1.42, 2.4], [0, 1.30, 0], [-0.25, 1.44, 2.0], [0, 1.33, 0], 46]
  });
  habla(54.95, 56.41, 'te leo', 'cocina', {
    p: [0, 0, ZM],
    gesto: 'mano',
    cam: [[0.35, 1.45, 1.55], [0, 1.42, 0], [0.24, 1.46, 1.35], [0, 1.43, 0], 44]
  });
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Review del huevo (cine 3D)',
    etapasDe: 5,
    etapaPre: '',
    paso: 'paso',
    accion: 4.2,
    escenas: [{
      nombre: 'gancho',
      dur: 2.26,
      vo: 'En este video voy a hablar sobre el huevo.'
    }, {
      nombre: 'proteina',
      dur: 7.44,
      vo: 'Aporta unos 6 gramos de proteína por huevo, y casi la mitad está en la yema. 8 de 10.'
    }, {
      nombre: 'crudo o cocido',
      dur: 14.15,
      vo: '¿Qué pasa si te comes el huevo crudo, como en las películas? Pues que desaprovechas toda su proteína. Si te lo comes cocido, aprovechas el 91 % de su proteína. Si te lo comes crudo, apenas el 51 %.'
    }, {
      nombre: 'colesterol',
      dur: 13.56,
      vo: '¿Y qué hay del colesterol? ¿Es cierto que el huevo sube el colesterol? En un estudio de 2020, en más de 200.000 personas, se encontró que un huevo al día no se asoció con enfermedad al corazón.'
    }, {
      nombre: 'versatil',
      dur: 8.45,
      vo: 'El huevo es un alimento muy versátil. Te lo puedes comer frito, cocido, revuelto, en tortilla. Yo le doy un sólido 10 de 10.'
    }, {
      nombre: 'nueve',
      dur: 6.51,
      vo: 'Bueno, mentiras. Le voy a dar un 9 de 10. Y le quito un punto por la simple razón de que no se puede pelar solo.'
    }, {
      nombre: 'pregunta',
      dur: 4.04,
      vo: '¿Y a ti cómo te gusta comer huevo? Te leo en los comentarios.'
    }],
    rotulos: [[0.05, 1.18, 'REVIEW DEL *HUEVO*', 1.2], [9.8, 13.0, '¿Y *CRUDO*?', 1.3], [23.95, 28.0, '¿EL *COLESTEROL*?', 1.2], [37.5, 40.3, 'MUY *VERSÁTIL*', 1.2], [46.0, 46.9, '*MENTIRAS*', 1.3], [48.4, 49.15, 'MENOS *UN PUNTO*', 1.15], [49.3, 51.1, 'NO SE PELA *SOLO*', 1.2], [52.6, 54.9, '¿CÓMO TE *GUSTA*?', 1.2]],
    contadores: [{
      de: 0,
      a: 6,
      unidad: 'G',
      cuando: 2.7,
      corre: [2.8, 3.6],
      hasta: 5.2,
      y: 1240,
      px: 210
    }, {
      de: 0,
      a: 91,
      unidad: '%',
      cuando: 17.1,
      corre: [17.1, 17.95],
      hasta: 19.7,
      y: 1240,
      px: 210
    }, {
      de: 0,
      a: 200000,
      unidad: '+',
      cuando: 28.4,
      corre: [28.5, 30.4],
      hasta: 31.95,
      y: 1240,
      px: 190
    }],
    fichas: [[5.9, 8.0, 'CASI LA MITAD, EN LA YEMA', 'verde'], [13.4, 15.3, 'LA DESAPROVECHAS', 'rojo'], [17.9, 19.65, 'EVENEPOEL · 1998'], [21.9, 23.8, 'CRUDO 51 %  |  COCIDO 91 %', undefined, 330, 38], [28.9, 31.9, 'DROUIN-CHARTIER · BMJ 2020'], [32.6, 34.2, 'UN HUEVO AL DÍA', 'verde'], [35.0, 37.35, 'SIN MÁS RIESGO AL CORAZÓN', 'verde'], [40.5, 41.22, 'FRITO', 'verde'], [41.28, 41.88, 'COCIDO', 'verde'], [41.94, 42.62, 'REVUELTO', 'verde'], [42.7, 43.9, 'TORTILLA', 'verde']],
    claves: {
      huevo: 'amarillo',
      proteína: 'amarillo',
      yema: 'amarillo',
      crudo: 'rojo',
      cocido: 'verde',
      colesterol: 'rojo',
      corazón: 'verde',
      mentiras: 'rojo'
    },
    suena: [['whoosh', 1.2, 0.4], ['golpe', 1.56, 0.9], ['publico', 1.6, 0.6], ['whoosh', 2.22, 0.4], ['pop', 3.2, 0.4], ['whoosh', 5.2, 0.35], ['pop', 5.6, 0.4], ['whoosh', 8.06, 0.4], ['golpe', 8.42, 0.5], ['whoosh', 9.66, 0.4], ['pop', 10.02, 0.6], ['pop', 10.35, 0.6], ['pop', 10.7, 0.6], ['whoosh', 11.1, 0.4], ['whoosh', 13.1, 0.4], ['whoosh', 15.36, 0.4], ['whoosh', 16.96, 0.4], ['campana', 18.0, 0.25], ['whoosh', 19.7, 0.35], ['pop', 20.36, 0.6], ['whoosh', 21.36, 0.4], ['whoosh', 23.8, 0.4], ['whoosh', 25.66, 0.35], ['whoosh', 28.16, 0.4], ['publico', 28.6, 0.9], ['whoosh', 31.96, 0.35], ['pop', 32.28, 0.4], ['pop', 32.45, 0.4], ['pop', 32.62, 0.4], ['pop', 32.79, 0.4], ['pop', 32.96, 0.4], ['pop', 33.13, 0.4], ['pop', 33.3, 0.4], ['whoosh', 34.2, 0.4], ['whoosh', 37.37, 0.4], ['whoosh', 40.36, 0.35], ['pop', 41.27, 0.4], ['pop', 41.92, 0.4], ['whoosh', 42.95, 0.5], ['pop', 43.6, 0.5], ['whoosh', 43.9, 0.4], ['publico', 44.1, 0.9], ['golpe', 45.0, 0.4], ['whoosh', 46.9, 0.4], ['golpe', 47.6, 0.8], ['whoosh', 49.16, 0.35], ['golpe', 52.17, 0.4], ['whoosh', 52.33, 0.4], ['pop', 52.7, 0.4]]
  });
})(window);
