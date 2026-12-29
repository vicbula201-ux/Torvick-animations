/* GENERADO por compilar.js desde letras-libano-3d.jsx — no editar a mano. */
/* ============================================================
   ALTO DE LETRAS POR EL LIBANO (diciembre de 2026) — id: letras-libano-3d
   PRUEBA con la voz de Victor clonada (hecha con IA, pedida por el): al publicarlo se marca como hecho con IA.
   Las carreteras y la cima son las de alto-de-letras.jsx (C.LETRAS). El relieve es un dibujo: las alturas intermedias son
   aproximadas y no se rotulan. Dato: la cima, 3.679 m (las fuentes dan entre 3.639 y 3.692 m).
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    ve = global.CINET.vec,
    add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    norma = ve.norma,
    mez = ve.mez,
    cruz = ve.cruz,
    lerp = C.lerp,
    clamp = C.clamp,
    suave = C.suave,
    azar = C.azar,
    LUZ = C.LUZ,
    G = C.G,
    P = C.pieza,
    pon = P.pon,
    via = C.via,
    con = via.con,
    cam4 = via.cam4,
    L0 = {
      linea: 0,
      sombra: false
    },
    LE = C.LETRAS,
    LZ = LE.luces,
    MED = 3.4;
  var AM = 0xFFC800,
    NE = 0x17181B,
    RO = 0xE03A2F,
    BL = 0xF4F1EA;
  // el segundo en que arranca cada frase (y el final de la ultima)
  var I = [/*I*/0, 4.28, 8.34, 11.52, 13.9, 17.44, 19.72, 23.73, 28.32, 30.44, 34.77, 39.74, 41.7, 45.03, 49.78, 52.27, 57.23, 62.14, 64.36, 69.95, 76.23, 82.4, 87.94, 90.38 /*F*/];
  function m_(i, f) {
    return lerp(I[i], I[i + 1], f == null ? 0 : f) - (f ? 0 : i ? 0.06 : 0);
  }
  var BC = {
      camiseta: AM,
      casco: BL,
      short: NE,
      guantes: NE,
      zapato: RO
    },
    FC = {
      camiseta: AM,
      manga: NE,
      casco: BL,
      short: NE,
      piernas: NE,
      pantalon: NE,
      guantes: NE,
      zapato: RO
    };
  var k = C.kit('letras-libano-3d', {
      casco: 'bici',
      manoL: 'agarra',
      manoR: 'agarra',
      colores: BC
    }),
    Z = k.Z,
    TOR = k.TOR,
    voz = k.voz;
  function de(o) {
    return Object.assign({}, TOR, o);
  }
  var FRIA = de({
      largos: true,
      colores: FC
    }),
    CUA = {
      cuadro: 0xD9362B,
      detalle: NE,
      acople: false
    },
    OTB = [0x14905F, 0x2B6FC4].map(function (c, i) {
      return {
        casco: 'bici',
        lejos: true,
        manoL: 'agarra',
        manoR: 'agarra',
        colores: {
          camiseta: c,
          casco: [BL, AM][i],
          short: NE,
          zapato: NE
        }
      };
    }),
    CB = [{
      cuadro: 0x14905F,
      detalle: BL,
      acople: false
    }, {
      cuadro: 0x3F7FA8,
      detalle: NE,
      acople: false
    }];
  function plano(a, b, n, q) {
    k.plano(a, b, n, n, Object.assign({
      sinSitio: true,
      sombraR: 3,
      desde: 1
    }, q));
  }
  var ESF = function (t) {
      return {
        boca: 'dientes',
        cejas: 0.9,
        parpado: Math.max(0.25, C.parpado(t, 0.5))
      };
    },
    CANSA = function (t) {
      return {
        boca: 'abierta',
        abre: 0.42 + 0.26 * Math.sin(t * 6.5),
        cejas: 0.5,
        alza: 0.3,
        parpado: 0.46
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
    FEL = function (t) {
      return {
        boca: 'abierta',
        abre: 0.62,
        feliz: true,
        alza: 0.4,
        parpado: C.parpado(t, 0.1)
      };
    },
    SERIO = function (t) {
      return {
        boca: 'seria',
        cejas: 0.45,
        parpado: C.parpado(t, 0.5)
      };
    },
    MAL = function (t) {
      return {
        boca: 'dientes',
        cejas: -0.5,
        alza: 0.3,
        parpado: 0.6
      };
    },
    TIR = function (t) {
      return {
        boca: 'dientes',
        cejas: -0.35,
        alza: 0.55,
        parpado: Math.max(0.15, C.parpado(t, 0.4))
      };
    };
  function luz(b, s, m) {
    return Object.assign({}, b, {
      sol: s
    }, m || {}, {
      cielo: Object.assign({}, b.cielo, (m || {}).cielo || {})
    });
  }
  function T(a, b, n, V, r, q) {
    var S = via.rueda(V, r),
      O = (q.otros || []).map(function (o, i) {
        return {
          S: via.rueda(V, o),
          i: i
        };
      }),
      z0 = r.z + (r.v || 6) * (q.zc == null ? 1.5 : q.zc);
    plano(a, b, n, Object.assign({
      lugar: V.lugar(z0, Object.assign({
        paso: 0.45,
        largo: [-22, 36]
      }, q.L)),
      cara: BIEN,
      pose: S.pose,
      figs: O.length ? [{
        pose: S.pose,
        modelo: q.modelo || TOR,
        cara: q.cara || BIEN,
        sudor: q.sudor
      }].concat(O.map(function (o) {
        return {
          pose: o.S.pose,
          modelo: OTB[o.i],
          lejos: true,
          cara: ESF
        };
      })) : undefined
    }, q, {
      obj: function (ob, u, t, F) {
        if (V.viste) V.viste(ob);
        if (q.vis) q.vis(ob, u);
        S.bici(ob, u, 'bk', CUA);
        O.forEach(function (o, i) {
          o.S.bici(ob, u, 'bo' + i, CB[i]);
        });
        if (q.mas) q.mas(ob, u, t, F, S);
      },
      cam: q.cam(S)
    }));
  }
  function vaho(kk) {
    return function (e, u, t, F) {
      C.aliento(e, u, F[0], {
        f: 1.3,
        k: kk || 1.4
      });
    };
  }
  function rayas(e, u, c, n, kk) {
    for (var i = 0; i < n; i++) {
      var s = i * 7.3,
        x0 = (azar(s) * 10 + u * (9 + 6 * azar(s + 3))) % 10 - 5,
        y = 0.3 + 2.6 * azar(s + 1),
        z = (azar(s + 2) - 0.5) * 6;
      for (var j = 0; j < 14; j++) e(c[0] + x0 - j * 0.055, c[1] + y + 0.05 * Math.sin((x0 - j * 0.055) * 2 + s), c[2] + z, 0.009 * (1 - j / 20), 0, 1, 1, 0, 0.95, 0.97, 0.98, (kk || 0.45) * (1 - j / 14));
    }
  }
  function suda(e, u, F, n) {
    var h = F.cabeza,
      i;
    for (i = 0; i < n; i++) {
      var c = u * 1.5 + azar(i * 3.1),
        f = c - Math.floor(c),
        s = azar(i * 7 + Math.floor(c) * 3) * 6.283,
        p = add(h.o, add(mul(h.X, Math.cos(s) * 0.135), add(mul(h.Y, 0.04 + 0.10 * Math.sin(s)), mul(h.Z, 0.05))));
      e(p[0] + 0.12 * f * Math.cos(s), p[1] - 1.1 * f * f, p[2] + 0.06 * f, 0.0055, 0, 1.4, 1, i, 0.95, 0.98, 1, 0.8 * (1 - f));
    }
  }
  function niebla(V, kk, n) {
    return function (e, u, t, F) {
      var o = F[0].pelvis.o;
      C.bancos(e, u, [o[0], o[1] - 0.9, o[2] + 2], {
        n: n || 26,
        alfa: 0.15 * kk,
        r: [2.4, 5.5],
        radio: 15
      });
    };
  }

  /* ---------------- las piezas ---------------- */
  // un termometro gigante al lado de la via: v = 0 (helado) a 1 (ardiendo)
  G.termoVia = function (ob, id, p, ry, kk, v) {
    var M = C.Mt(p, ry, kk);
    pon(ob, id + 'a', function () {
      var m = new C.Malla(),
        i,
        n = C.colorL(NE);
      m.viga([0, 0.9, -0.03], [0, 3.5, -0.03], 0.36, 0.05, C.colorL(BL), 12, [0, 0, 1]);
      m.viga([0, 0.86, -0.05], [0, 3.54, -0.05], 0.40, 0.045, n, 0, [0, 0, 1]);
      m.viga([0, -0.4, -0.10], [0, 0.95, -0.10], 0.07, 0.07, C.colorL(0x5E4A36), 0, [0, 0, 1]);
      for (i = 0; i < 13; i++) m.viga([0.12, 1.55 + i * 0.14, 0.03], [i % 3 ? 0.20 : 0.28, 1.55 + i * 0.14, 0.03], 0.010, 0.004, n, 0, [0, 1, 0]);
      return m.geo();
    }, M, {
      linea: 0.0014
    });
    pon(ob, id + 'v', function () {
      return C.juntar([P.cil(0.075, 0.075, 1.95, 0xDDE6EA, 12, [0, 2.36, 0.05], null, 24), P.bola(0.16, 0xDDE6EA, 12, [0, 1.25, 0.05])]);
    }, M, {
      linea: 0.0012
    });
    var f = v > 0.5,
      h = 0.06 + 1.78 * clamp(v, 0, 1),
      c = f ? RO : 0x2B8FD9;
    pon(ob, id + (f ? 'c' : 'f'), function () {
      return C.juntar([P.bola(0.172, c, 12, [0, 1.25, 0.05])]);
    }, M, L0);
    var N = new global.THREE.Matrix4().multiplyMatrices(M, new global.THREE.Matrix4().makeTranslation(0, 1.36, 0.05));
    N.multiply(new global.THREE.Matrix4().makeScale(1, h, 1));
    pon(ob, id + (f ? 'd' : 'g'), function () {
      return C.juntar([P.cil(0.082, 0.082, 1, c, 12, [0, 0.5, 0], null, 24)]);
    }, N, L0);
  };
  var SF = null,
    SP = null,
    SA = null;
  function letrero(ob, p, ry) {
    SF = SF || C.senal('llDos', [['ALTO DE LETRAS', 0.19, '#FFC800', '', 0.15], ['POR FRESNO', 0.27, '#FFFFFF', '', 0.44], ['POR LÍBANO', 0.27, '#FFFFFF', '', 0.78]], 2.3, 1.55, {
      fondo: '#0E7A4B',
      y: 1.15
    });
    C.ponSenal(ob, 'llF', SF, p, ry, 0.84);
  }
  // el pueblo del Libano: el mismo armador de Mariquita y Padua, con su letrero de bienvenida
  var LIB = LE.pueblo('lb', {
    pen: 0.045,
    sem: 14,
    pisos: 2,
    sierra: [0x4E7E54, 0x6C9A62],
    sierraA: 380,
    igl: 4
  });

  /* ---------------- el relieve de los tres climas ---------------- */
  var KM = 84,
    RL = C.relieve('lib', {
      kms: [[0, 320], [12, 520], [22, 900], [32, 1400], [38, 1585], [48, 2150], [58, 2800], [64, 2960], [72, 3250], [79, 3520], [84, 3679]],
      HM: 3.5,
      sem: 33,
      tonos: [0xD9B460, 0x9CB04A, 0x5E9A44, 0x4C8A4C, 0x8E9A5C, 0xB4A878],
      capas: [0x6B4A30, 0x8A6240, 0xA87E52, 0xC79C68],
      onda: 0.42,
      viste: function (m, R) {
        var i;
        for (i = 0; i < 90; i++) {
          var kk = KM * azar(i * 3.1),
            p = R.en(kk),
            z = p[2] + (i % 2 ? 1 : -1) * (0.20 + 0.55 * azar(i * 5)),
            y = R.H(p[0], z),
            f = kk / KM,
            h = 0.10 + 0.10 * azar(i * 7);
          if (f < 0.34) {
            m.tubo([[p[0], y - 0.02, z], [p[0] + 0.02, y + h, z], [p[0] + 0.04, y + h * 1.9, z]], 0.012, C.colorL(0x8A6B4A), 0, 5);
            C.bulto(m, [p[0] + 0.04, y + h * 1.95, z], 0.085, i, C.colorL(0x6E9A34), 10, {
              d: 2,
              ru: 0.5,
              ey: 0.35
            });
          } else if (f < 0.72) C.bulto(m, [p[0], y + h * 0.5, z], h * 0.8, i, C.colorL([0x2F7A3A, 0x3E8E44, 0x276A34][i % 3]), 10, {
            d: 2,
            ru: 0.3,
            ey: 1.1
          });else C.bulto(m, [p[0], y + 0.03, z], 0.05, i, C.colorL(0xC9C27A), 10, {
            d: 1,
            ru: 0.6,
            ey: 1.2
          });
        }
      }
    });
  function relieve(a, b, n, f, cm) {
    Z.escena(a, b, n, {
      luz: RL.LUZ,
      lugar: RL.LUGAR,
      figuras: [],
      tau: function (t) {
        return t;
      },
      sombra: function () {
        return [0, 0, 0, 8.5];
      },
      objetos: function (u, t, ob) {
        RL.pon(ob);
        f(ob, t);
      },
      cam: cm
    });
  }

  /* ============================================================
     1 · EL GANCHO
     ============================================================ */
  T(0, m_(0, 0.36), 'si quieres subir', LE.FILO, {
    z: 30,
    v: 5.4,
    cad: 1.1
  }, {
    luz: luz(LZ.DIA, [-0.70, 0.30, 0.34], {
      dens: 0.0009,
      solC: 0xFFDCA4
    }),
    modelo: FRIA,
    sombraR: 10,
    L: {
      largo: [-60, 110],
      ancho: [-50, 40],
      paso: 0.9
    },
    cam: function (S) {
      return con(S, [1.5, 1.05, -3.6], [-0.7, 1.25, 2], [4.6, 4.4, -7.6], [-2.7, 0.9, 4], [54, 57], {
        r: [-5, 2]
      });
    }
  });
  T(m_(0, 0.36), m_(0, 0.70), 'ruta del libano', LE.CAFE, {
    z: 24,
    v: 4.4,
    cad: 1.05,
    parado: 1
  }, {
    luz: luz(LZ.DIA, [0.50, 0.50, 0.55]),
    cara: ESF,
    sudor: 1,
    cam: function (S) {
      return con(S, [-0.85, 0.32, 3.1], [0, 1.18, 0.1], [0.55, 0.48, 2.7], [0, 1.28, 0.1], [52, 48], {
        r: [7, -4],
        mano: 0.03
      });
    }
  });
  T(m_(0, 0.70), m_(1), 'mira este video', LE.PARAMO, {
    z: 30,
    v: 4.6,
    cad: 1.0
  }, {
    luz: luz(LZ.FRIO, [0.50, 0.44, 0.60], {
      solK: 1.4
    }),
    modelo: FRIA,
    cara: FEL,
    polvo: vaho(1.2),
    cam: function (S) {
      return con(S, [-0.70, 1.30, 2.3], [0, 1.42, 0.35], [-0.25, 1.40, 1.75], [0, 1.47, 0.38], [44, 40], {
        r: [-3, 1]
      });
    }
  });

  /* ============================================================
     2 · FRESNO O LIBANO
     ============================================================ */
  var ZB = 40,
    XB = LE.PLANO.R(ZB),
    YP = LE.PLANO.ALTO,
    PB = [XB - 2.5, 0, ZB],
    SB = [XB - 4.15, 0, ZB + 0.7];
  PB[1] = YP(PB[0], ZB);
  SB[1] = YP(SB[0], SB[2]);
  function cruce(a, b, n, q) {
    plano(a, b, n, Object.assign({
      desde: 0,
      sombraR: 5,
      lugar: LE.PLANO.lugar(ZB, {
        centro: [PB[0], PB[2]],
        largo: [-16, 24],
        ancho: [-14, 14],
        paso: 0.35
      }),
      luz: luz(LZ.CALOR, [0.45, 0.52, -0.62]),
      modelo: de({
        manoL: 'senala',
        manoR: 'relajada'
      })
    }, q, {
      obj: function (ob, u, t, F) {
        LE.PLANO.viste(ob);
        letrero(ob, SB, 176);
        C.ponBici(ob, 'mia', {
          M: C.Mr([PB[0] + 1.05, PB[1], PB[2] + 1.3], 0, 100, 7),
          rueda: 0.6,
          pedal: 1.9
        }, CUA);
      }
    }));
  }
  function indica(alto, t0) {
    return function (u) {
      var p = C.parado(u, {
          p: PB,
          rumbo: 180,
          ancho: 0.15,
          suelo: YP
        }),
        s = C.sitio(PB, 180),
        e = suave(t0, t0 + 0.45, u);
      p.cabeza[1] += 0;
      return C.lleva(p, 'L', mez(s.w(0.32, 0.98, 0.10), s.w(0.64, alto, -0.10), e), 1, {
        polo: s.d(0.4, -1, -0.4),
        dedos: norma(mez(s.d(0.15, -1, 0.25), s.d(1, alto > 1.4 ? 0.3 : 0.05, -0.35), e)),
        pulgar: s.d(0, lerp(0.2, 1, e), lerp(1, 0.2, e))
      });
    };
  }
  cruce(m_(1), m_(1, 0.52), 'en el video anterior', {
    cara: function (t) {
      return k.boca(t, {
        cejas: 0.3
      });
    },
    pose: indica(1.46, 0.35),
    cam: cam4(add(PB, [-0.5, 1.35, -6.0]), add(PB, [-1.05, 1.42, 0.3]), add(PB, [-0.9, 1.42, -5.6]), add(PB, [-1.15, 1.48, 0.3]), [56, 54], {
      r: [-3, 0]
    })
  });
  cruce(m_(1, 0.52), m_(2), 'por fresno', {
    figs: [],
    cam: cam4(add(SB, [0.5, 1.45, -4.3]), add(SB, [0.05, 1.65, 0]), add(SB, [0.1, 1.60, -3.7]), add(SB, [0, 1.72, 0]), [52, 50], {
      r: [4, 0]
    })
  });
  cruce(m_(2), m_(2, 0.50), 'esta vez', {
    cara: function (t) {
      return k.boca(t, {
        cejas: 0.35,
        feliz: true
      });
    },
    pose: indica(1.20, 0.10),
    cam: cam4(add(PB, [-0.9, 1.35, -5.6]), add(PB, [-1.0, 1.42, 0.3]), add(PB, [-1.0, 1.42, -5.0]), add(PB, [-1.05, 1.46, 0.4]), [55, 54], {
      r: [3, -1]
    })
  });
  relieve(m_(2, 0.50), m_(3), 'el libano tolima', function (ob, t) {
    var a = m_(2, 0.50);
    RL.trazo(ob, 'tr', 0, KM * suave(a + 0.1, a + 1.7, t), AM, 0.045);
    RL.alfiler(ob, 'a0', RL.en(0), RO, t, a + 0.02, 0.9);
    RL.alfiler(ob, 'a1', RL.en(38), AM, t, a + 0.75, 1.0);
    RL.alfiler(ob, 'a2', RL.en(KM), RO, t, a + 1.55, 1.2);
  }, function (q, t) {
    var e = suave(-0.03, 1.0, q),
      m = C.mano(t, 0.02, 3);
    return {
      p: [lerp(5.6, -1.2, e) + m[0], lerp(2.4, 5.0, e) + m[1], lerp(-8.2, -13.0, e)],
      m: [lerp(2.0, -0.6, e), lerp(1.0, 1.7, e), 0],
      fov: lerp(50, 54, e),
      ap: 0.001,
      libre: true,
      rola: lerp(4, 0, e)
    };
  });

  /* ============================================================
     3 · ETAPA 1: CLIMA CALIENTE
     ============================================================ */
  T(m_(3), m_(4), 'clima caliente', LE.PLANO, {
    z: 6,
    v: 6.6,
    cad: 1.2
  }, {
    luz: LZ.CALOR,
    sombraR: 6,
    L: {
      largo: [-24, 70],
      ancho: [-30, 30]
    },
    otros: [{
      z: 1.6,
      d: -2.3,
      v: 6.5,
      cad: 1.15
    }, {
      z: -2.4,
      d: -1.2,
      v: 6.6,
      cad: 1.25,
      fase: 0.4
    }],
    cam: function (S) {
      return con(S, [1.9, 0.9, 5.2], [-0.4, 1.25, 0], [2.7, 1.7, 6.0], [-0.6, 1.15, -1], [52, 54], {
        r: [-4, 1]
      });
    }
  });
  T(m_(4), m_(4, 0.46), 'la parte baja', LE.PLANO, {
    z: 52,
    v: 6.0,
    cad: 1.15
  }, {
    luz: luz(LZ.CALOR, [0.55, 0.50, 0.40]),
    sombraR: 6,
    L: {
      largo: [-30, 60]
    },
    cam: function (S) {
      return con(S, [3.4, 1.2, 0.6], [-0.3, 1.00, 0.1], [3.1, 1.6, -0.4], [-0.4, 1.0, 0.2], [52, 52], {
        r: [-3, 2]
      });
    }
  });
  T(m_(4, 0.46), m_(5), 'temperatura alta', LE.PLANO, {
    z: 84,
    v: 4.6,
    cad: 1.0,
    agacha: 0.25
  }, {
    luz: luz(LZ.CALOR, [0.50, 0.56, 0.50], {
      solK: 2.3
    }),
    cara: CANSA,
    sudor: 1,
    reve: function () {
      return {
        calor: 0.6,
        calorY: 0.5,
        exp: 1.05
      };
    },
    mas: function (ob, u) {
      var z = 84 + 4.6 * 2.1,
        x = LE.PLANO.R(z + 5) - 5.0;
      G.termoVia(ob, 'te', [x + 1.8, YP(x + 1.8, z - 4.6), z - 4.6], -4, 1.0, lerp(0.55, 0.98, suave(1.1, 2.4, u)));
    },
    polvo: function (e, u, t, F) {
      suda(e, u, F[0], 16);
    },
    zc: 1.8,
    cam: function (S) {
      return con(S, [0.55, 1.20, 2.9], [-0.30, 1.42, 0.3], [0.40, 1.26, 2.5], [-0.28, 1.46, 0.3], [48, 46], {
        r: [-3, 1]
      });
    }
  });

  /* ============================================================
     4 · ETAPA 2: LOS REPECHOS
     ============================================================ */
  T(m_(5), m_(6), 'primer bloque', LE.CAFE, {
    z: 14,
    v: 4.6,
    cad: 1.0,
    parado: 1
  }, {
    luz: luz(LZ.CALOR, [-0.50, 0.56, -0.40]),
    cara: ESF,
    sudor: 1,
    sombraR: 8,
    L: {
      largo: [-30, 80],
      ancho: [-40, 40],
      paso: 0.7
    },
    cam: function (S) {
      return con(S, [-1.7, 1.1, -4.4], [0.5, 1.35, 3], [-2.6, 2.6, -6.6], [0.8, 1.7, 5], [54, 56], {
        r: [6, 1]
      });
    }
  });
  T(m_(6), m_(6, 0.55), 'antes de llegar', LE.CAFE, {
    z: 42,
    v: 4.2,
    cad: 0.95,
    parado: 1
  }, {
    luz: luz(LZ.CALOR, [0.55, 0.52, 0.45]),
    cara: ESF,
    sudor: 1,
    cam: function (S) {
      return con(S, [3.5, 0.55, 0.9], [0, 1.24, 0.2], [3.2, 0.75, 1.6], [0, 1.30, 0.2], [50, 48], {
        r: [11, 8],
        mano: 0.03
      });
    }
  });
  T(m_(6, 0.55), m_(7), 'hacia arriba', LE.CAFE, {
    z: 60,
    v: 4.0,
    cad: 0.95,
    parado: 1
  }, {
    luz: luz(LZ.CALOR, [0.42, 0.56, 0.55]),
    cara: ESF,
    sudor: 1,
    cam: function (S) {
      return con(S, [0.7, 0.22, 2.5], [0, 1.20, 0.2], [-0.55, 0.30, 2.3], [0, 1.26, 0.2], [56, 54], {
        r: [8, -7],
        mano: 0.03
      });
    }
  });
  T(m_(7), m_(7, 0.42), 'sudoracion', LE.CAFE, {
    z: 76,
    v: 3.8,
    cad: 0.95,
    agacha: 0.2
  }, {
    luz: luz(LZ.CALOR, [0.50, 0.52, 0.52]),
    cara: CANSA,
    sudor: 1,
    polvo: function (e, u, t, F) {
      suda(e, u, F[0], 30);
    },
    cam: function (S) {
      return con(S, [-0.62, 1.28, 1.75], [0, 1.44, 0.36], [-0.30, 1.36, 1.45], [0, 1.48, 0.38], [42, 38], {
        r: [-4, 2]
      });
    }
  });
  // el bidon: una mano en el manubrio y la otra lo levanta y toma
  function bebe(p, u) {
    var e = suave(1.15, 1.65, u) * (1 - suave(3.6, 4.0, u)),
      F = C.esqueleto(p);
    p.cabeza[0] -= 15 * e;
    p.torax[0] -= 5 * e;
    F = C.esqueleto(p);
    var c = F.cabeza,
      bo = C.pegado(F, 'cabeza', [0, 1.600, 0.120]),
      ej = norma(add(mul(c.Y, 0.62), mul(c.Z, 0.72))),
      w = add(bo, add(mul(ej, 0.135), mul(c.X, -0.045))),
      p0 = C.pegado(F, 'torax', [-0.20, 1.18, 0.40]);
    C.lleva(p, 'R', mez(p0, w, e), 1, {
      polo: norma(add(mul(F.torax.X, -0.9), mul(F.torax.Y, -0.8))),
      dedos: norma(add(mul(c.X, 0.95), mul(c.Z, 0.25))),
      pulgar: norma(add(mul(ej, -1), mul(c.X, 0.1)))
    });
    return p;
  }
  T(m_(7, 0.42), m_(8), 'los electrolitos', LE.CAFE, {
    z: 94,
    v: 3.4,
    cad: 0.85,
    agacha: 0.0,
    retoca: bebe
  }, {
    luz: luz(LZ.CALOR, [0.50, 0.52, 0.52]),
    cara: function (t) {
      return {
        boca: 'o',
        abre: 0.22,
        cejas: -0.1,
        parpado: 0.55
      };
    },
    sudor: 1,
    mas: function (ob, u, t, F) {
      var h = C.enPuno(F[0], 'R'),
        y = h.eje,
        x = norma(cruz(y, F[0].cabeza.Z));
      G.botella(ob, 'bt', C.Me(add(h.o, mul(y, -0.10)), x, y, cruz(x, y)), 0x2B8FD9);
    },
    cam: function (S) {
      return con(S, [0.95, 1.30, 1.95], [0, 1.38, 0.25], [0.62, 1.34, 1.70], [0, 1.44, 0.28], [44, 42], {
        r: [3, -1]
      });
    }
  });

  /* ============================================================
     5 · ETAPA 3: EL LIBANO
     ============================================================ */
  T(m_(8), m_(9), 'el paso por el libano', LIB, {
    z: 22,
    v: 5.0,
    cad: 1.05
  }, {
    luz: luz(LZ.DIA, [-0.52, 0.56, -0.36]),
    sombraR: 7,
    L: {
      largo: [-24, 60],
      paso: 0.6
    },
    mas: function (ob) {
      SP = SP || C.senal('llP', [['LÍBANO', 0.46, '#FFC800', '', 0.36], ['TOLIMA', 0.22, '#FFFFFF', '700 ', 0.76]], 3.0, 1.25, {
        fondo: '#0E7A4B',
        y: 1.5
      });
      C.ponSenal(ob, 'lbS', SP, [5.0, LIB.ALTO(0, 38), 38], 192);
    },
    cara: BIEN,
    cam: function (S) {
      return con(S, [-1.2, 1.2, -4.2], [1.0, 1.55, 4], [-0.9, 1.7, -5.0], [1.2, 1.75, 5], [55, 52], {
        r: [-3, 1]
      });
    }
  });
  T(m_(9), m_(9, 0.50), 'cultivos calidos', LE.CAFE, {
    z: 30,
    v: 5,
    cad: 1.05
  }, {
    luz: luz(LZ.DIA, [-0.55, 0.55, -0.35]),
    sombraR: 10,
    L: {
      largo: [-40, 90],
      ancho: [-50, 50],
      paso: 0.8
    },
    cam: function (S) {
      return con(S, [-4.2, 3.4, -5.4], [1.0, 1.2, 4], [-5.0, 5.8, -7.4], [1.6, 1.4, 7], [56, 58], {
        r: [5, 0]
      });
    }
  });
  T(m_(9, 0.50), m_(10), 'bosques de niebla', LE.BOSQUE, {
    z: 26,
    v: 4.8,
    cad: 1.05
  }, {
    luz: luz(LZ.NUBE, [0.25, 0.60, 0.62], {
      dens: 0.026,
      solK: 1.3
    }),
    L: {
      largo: [-24, 40]
    },
    polvo: function (e, u, t, F) {
      niebla(LE.BOSQUE, 0.9)(e, u, t, F);
    },
    cam: function (S) {
      return con(S, [1.3, 0.7, 5.6], [0, 1.35, 0], [0.7, 0.95, 3.0], [0, 1.28, 0.2], [50, 47], {
        r: [4, -1]
      });
    }
  });
  T(m_(10), m_(10, 0.46), 'no te va a perdonar', LE.BOSQUE, {
    z: 54,
    v: 3.4,
    cad: 0.85,
    parado: 1
  }, {
    luz: luz(LZ.NUBE, [0.50, 0.60, 0.45], {
      dens: 0.014,
      solK: 1.7
    }),
    cara: ESF,
    sudor: 1,
    polvo: niebla(LE.BOSQUE, 0.5, 18),
    cam: function (S) {
      return con(S, [-3.3, 0.55, 0.9], [0, 1.26, 0.2], [-3.0, 0.75, 1.7], [0, 1.32, 0.2], [50, 48], {
        r: [-12, -8],
        mano: 0.03
      });
    }
  });
  T(m_(10, 0.46), m_(11), 'los cuadriceps', LE.BOSQUE, {
    z: 70,
    v: 3.6,
    cad: 0.95,
    agacha: 0.5
  }, {
    luz: luz(LZ.NUBE, [0.55, 0.55, 0.40], {
      dens: 0.012,
      solK: 1.9
    }),
    cara: ESF,
    sudor: 1,
    reve: function (t) {
      return {
        calor: 0.0,
        vin: 0.35
      };
    },
    cam: function (S) {
      return con(S, [1.95, 0.70, 1.05], [0, 0.62, 0.10], [1.75, 0.80, 0.85], [0, 0.66, 0.12], [34, 32], {
        r: [4, -2],
        ap: 0.006
      });
    }
  });

  /* ============================================================
     6 · ETAPA 4: MITAD DEL CAMINO
     ============================================================ */
  T(m_(11), m_(12), 'mitad del camino', LE.FILO, {
    z: 40,
    v: 5,
    cad: 1.05
  }, {
    luz: luz(LZ.DIA, [-0.66, 0.40, 0.30], {
      dens: 0.0010,
      solC: 0xFFE6BC
    }),
    modelo: TOR,
    sombraR: 12,
    L: {
      largo: [-60, 110],
      ancho: [-50, 40],
      paso: 0.9
    },
    cam: function (S) {
      return con(S, [7.0, 10, -14], [-4, -2, 12], [4.8, 5.4, -9.6], [-2.6, 0.2, 8], [56, 54], {
        r: [-6, 2]
      });
    }
  });
  T(m_(12), m_(13), 'el desgaste', LE.FILO, {
    z: 60,
    v: 3.0,
    cad: 0.75,
    agacha: 0.4,
    retoca: function (p, u) {
      p.cabeza[0] += 14 + 6 * Math.sin(u * 5);
      p.cabeza[2] += 5 * Math.sin(u * 1.9);
      p.torax[2] += 2 * Math.sin(u * 4.7);
      return p;
    }
  }, {
    luz: luz(LZ.DIA, [0.55, 0.44, 0.50], {
      dens: 0.0014
    }),
    cara: CANSA,
    sudor: 1,
    polvo: function (e, u, t, F) {
      suda(e, u, F[0], 12);
    },
    cam: function (S) {
      return con(S, [1.35, 1.05, 2.5], [0, 1.18, 0.2], [0.85, 1.10, 2.1], [0, 1.24, 0.25], [47, 44], {
        r: [5, -2]
      });
    }
  });
  // parado a la orilla: la espalda, el cuello y el estomago
  var VO = LE.PARAMO,
    ZO = 34,
    XO = VO.R(ZO) - 2.2,
    YO = function (x, z) {
      return VO.ALTO(x, z);
    },
    PO = [XO, 0, ZO];
  PO[1] = YO(XO, ZO);
  function orilla(a, b, n, q) {
    plano(a, b, n, Object.assign({
      desde: 0,
      sombraR: 3,
      lugar: VO.lugar(ZO, {
        centro: [PO[0], PO[2]],
        largo: [-14, 24],
        ancho: [-14, 14],
        paso: 0.35
      }),
      luz: luz(LZ.DIA, [0.50, 0.50, -0.62], {
        dens: 0.0022
      }),
      modelo: de({
        manoL: 'relajada',
        manoR: 'relajada'
      }),
      cara: MAL,
      sudor: 0.8
    }, q, {
      obj: function (ob, u, t, F) {
        VO.viste(ob);
        C.ponBici(ob, 'mia', {
          M: C.Mr([PO[0] + 1.35, YO(PO[0] + 1.35, ZO + 0.8), ZO + 0.8], 0, 100, 7),
          rueda: 0.6,
          pedal: 1.9
        }, CUA);
        if (q.obj) q.obj(ob, u, t, F);
      }
    }));
  }
  function pie(u, o) {
    return C.parado(u, Object.assign({
      p: PO,
      rumbo: 184,
      ancho: 0.16,
      suelo: YO
    }, o));
  }
  orilla(m_(13), m_(13, 0.27), 'espalda tensa', {
    modelo: de({
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    pose: function (u) {
      var p = pie(u),
        a = 0.5 + 0.5 * Math.sin(u * 3);
      p.pelvis[0] += 5;
      p.abdomen[0] -= 6 + 4 * a;
      p.torax[0] -= 6 + 3 * a;
      p.cabeza[0] -= 3;
      var F = C.esqueleto(p);
      [['L', 1], ['R', -1]].forEach(function (q) {
        var s = q[1],
          B = F.abdomen;
        C.lleva(p, q[0], C.pegado(F, 'abdomen', [s * 0.170, 1.03, -0.075]), 1, {
          polo: norma(add(mul(B.X, s * 0.9), mul(B.Z, -0.7))),
          dedos: norma(add(mul(B.X, -s * 0.55), add(mul(B.Y, -0.25), mul(B.Z, -0.55)))),
          pulgar: norma(add(mul(B.Y, 0.8), mul(B.Z, 0.7)))
        });
      });
      return p;
    },
    cam: cam4(add(PO, [1.9, 1.35, -2.0]), add(PO, [0, 1.12, 0]), add(PO, [1.6, 1.40, -2.1]), add(PO, [0, 1.18, 0]), [48, 45], {
      r: [4, 0]
    })
  });
  orilla(m_(13, 0.27), m_(13, 0.50), 'cuello cargado', {
    modelo: de({
      manoL: 'relajada',
      manoR: 'abierta'
    }),
    pose: function (u) {
      var p = pie(u);
      p.cabeza[2] += 13 * Math.sin(u * 3.2);
      p.cabeza[0] += 6;
      var F = C.esqueleto(p),
        T = F.torax;
      return C.lleva(p, 'R', C.pegado(F, 'cuello', [-0.075, 1.500, -0.045]), 1, {
        polo: norma(add(mul(T.X, -1), mul(T.Y, 0.05))),
        dedos: norma(add(mul(T.X, 0.55), add(mul(T.Z, -0.8), mul(T.Y, 0.15)))),
        pulgar: norma(add(mul(T.Y, -0.9), mul(T.X, 0.4)))
      });
    },
    cam: cam4(add(PO, [-0.75, 1.50, -1.95]), add(PO, [0, 1.46, 0]), add(PO, [-0.45, 1.52, -1.75]), add(PO, [0, 1.48, 0]), [42, 40], {
      r: [-4, 1]
    })
  });
  orilla(m_(13, 0.50), m_(14), 'comida solida', {
    modelo: de({
      manoL: 'abierta',
      manoR: 'agarra'
    }),
    cara: function (t) {
      return {
        boca: 'seria',
        cejas: -0.6,
        alza: 0.3,
        parpado: 0.35,
        mira: [-0.4, -0.4]
      };
    },
    pose: function (u) {
      var p = pie(u),
        F,
        B,
        e = suave(0.7, 1.15, u);
      p.torax[0] += 7;
      p.abdomen[0] += 5;
      p.cabeza[0] += 4;
      p.cabeza[1] += 15 * Math.sin((u - 0.9) * 8.5) * suave(0.8, 1.0, u) * (1 - suave(1.9, 2.3, u));
      F = C.esqueleto(p);
      B = F.abdomen;
      C.lleva(p, 'L', C.pegado(F, 'abdomen', [0.02, 1.075, 0.178]), 1, {
        polo: norma(add(mul(B.X, 1), mul(B.Y, -0.3))),
        dedos: norma(add(mul(B.X, -1), mul(B.Y, -0.1))),
        pulgar: B.Y
      });
      var s = C.sitio(PO, 184);
      return C.lleva(p, 'R', mez(s.w(-0.17, 1.33, 0.36), s.w(-0.36, 1.20, 0.44), e), 1, {
        polo: s.d(-0.8, -0.9, -0.1),
        dedos: s.d(0.55, 0.35, 0.75),
        pulgar: s.d(0.3, 0.9, -0.3)
      });
    },
    obj: function (ob, u, t, F) {
      var h = C.enPuno(F[0], 'R');
      pon(ob, 'sand', function () {
        return C.juntar([P.blando([0, 0.022, 0], [0.075, 0.017, 0.042], 0.016, 0xD9A05A, 0), P.blando([0, -0.022, 0], [0.075, 0.015, 0.042], 0.014, 0xE3B26E, 0), P.caja(0.146, 0.012, 0.082, 0xE86A6A, 0, [0, 0.003, 0]), P.caja(0.150, 0.008, 0.086, 0xFFD23A, 0, [0, -0.007, 0])]);
      }, C.Me(add(h.o, mul(h.eje, 0.065)), F[0].manoR.X, h.eje, norma(cruz(F[0].manoR.X, h.eje))), {
        linea: 0.0010
      });
    },
    cam: cam4(add(PO, [0.30, 1.32, -2.45]), add(PO, [-0.03, 1.28, 0]), add(PO, [0.15, 1.38, -2.1]), add(PO, [-0.03, 1.33, 0]), [45, 42], {
      r: [3, -1]
    })
  });

  /* ============================================================
     7 · ETAPA 5: EL FRIO Y EL PARAMO
     ============================================================ */
  T(m_(14), m_(15), 'entrada al paramo', LE.PARAMO, {
    z: 16,
    v: 5.4,
    cad: 1.1
  }, {
    luz: luz(LZ.FRIO, [-0.60, 0.44, 0.42], {
      dens: 0.0040,
      solK: 1.35,
      solC: 0xFFEFD0
    }),
    modelo: FRIA,
    sombraR: 7,
    L: {
      largo: [-24, 70],
      ancho: [-24, 24],
      paso: 0.5
    },
    cam: function (S) {
      return con(S, [-2.1, 0.8, 4.6], [0.3, 1.35, 0], [-1.9, 1.9, 6.4], [0.6, 1.30, 0], [54, 52], {
        r: [-3, 2]
      });
    }
  });
  T(m_(15), m_(15, 0.52), 'cae con fuerza', LE.PARAMO, {
    z: 52,
    v: 4.0,
    cad: 0.95,
    agacha: 0.4
  }, {
    luz: luz(LZ.FRIO, [0.48, 0.44, 0.60], {
      dens: 0.0065
    }),
    modelo: FRIA,
    cara: TIR,
    mas: function (ob, u) {
      var z = 52 + 4 * 2.2,
        x = LE.PARAMO.R(z - 4) - 4.2;
      G.termoVia(ob, 'te', [x, LE.PARAMO.ALTO(x, z - 4.4), z - 4.4], -4, 1.0, lerp(0.72, 0.06, suave(1.1, 2.6, u)));
    },
    polvo: vaho(1.8),
    zc: 2,
    cam: function (S) {
      return con(S, [0.55, 1.20, 2.9], [-0.30, 1.42, 0.3], [0.40, 1.26, 2.5], [-0.28, 1.46, 0.3], [48, 46], {
        r: [3, -1]
      });
    }
  });
  T(m_(15, 0.52), m_(16), 'viento de frente', LE.PARAMO, {
    z: 74,
    v: 3.2,
    cad: 0.85,
    agacha: 1.0,
    retoca: function (p, u) {
      p.cabeza[0] -= 6 + 3 * Math.sin(u * 7);
      p.torax[2] += 2 * Math.sin(u * 9);
      return p;
    }
  }, {
    luz: luz(LZ.FRIO, [-0.50, 0.44, 0.40], {
      dens: 0.0080
    }),
    modelo: FRIA,
    cara: ESF,
    polvo: function (e, u, t, F) {
      var o = F[0].pelvis.o;
      for (var i = 0; i < 40; i++) {
        var s = i * 7.3,
          L = (azar(s) * 11 + u * (10 + 6 * azar(s + 3))) % 11 - 5.5,
          x = o[0] + (azar(s + 2) - 0.5) * 5,
          y = o[1] - 0.8 + 2.7 * azar(s + 1);
        for (var j = 0; j < 13; j++) e(x + 0.05 * Math.sin(L * 2 + s), y, o[2] - L + j * 0.06, 0.009 * (1 - j / 18), 0, 1, 1, 0, 0.95, 0.97, 0.98, 0.5 * (1 - j / 13));
      }
      C.aliento(e, u, F[0], {
        f: 1.6,
        k: 1.6,
        viento: [0, 0.05, -1.8]
      });
    },
    cam: function (S) {
      return con(S, [-3.2, 0.95, 1.5], [0, 1.05, 0.2], [-2.8, 1.05, 0.7], [0, 1.10, 0.3], [48, 46], {
        r: [-6, -3],
        mano: 0.035
      });
    }
  });
  T(m_(16), m_(16, 0.42), 'contra la gravedad', LE.DURO, {
    z: 24,
    v: 3.2,
    cad: 0.85,
    parado: 1
  }, {
    luz: luz(LZ.FRIO, [0.45, 0.46, 0.58], {
      dens: 0.0050,
      solK: 1.4
    }),
    modelo: FRIA,
    cara: ESF,
    polvo: vaho(1.5),
    cam: function (S) {
      return con(S, [3.3, 0.50, 1.0], [0, 1.05, 0.2], [3.0, 0.70, 1.7], [0, 1.12, 0.2], [50, 48], {
        r: [13, 9],
        mano: 0.03
      });
    }
  });
  function soplo(p, u) {
    p.torax[0] += 3;
    p.cabeza[0] += 8;
    p.pelvis[1] += 0.8 * Math.sin(u * 60);
    var F = C.esqueleto(p),
      c = F.cabeza,
      bo = C.pegado(F, 'cabeza', [0, 1.602, 0.118]);
    [['L', 1], ['R', -1]].forEach(function (q) {
      var s = q[1],
        w = add(bo, add(mul(c.Z, 0.085), add(mul(c.X, s * 0.062), mul(c.Y, -0.075))));
      C.lleva(p, q[0], w, 1, {
        polo: [s * -0.8, -0.8, -0.1],
        dedos: norma(add(mul(c.Y, 0.75), mul(c.X, -s * 0.6))),
        pulgar: norma(add(mul(c.Z, -1), mul(c.Y, 0.2)))
      });
    });
    return p;
  }
  orilla(m_(16, 0.42), m_(16, 0.76), 'tus manos', {
    luz: luz(LZ.FRIO, [0.48, 0.46, -0.66], {
      dens: 0.0060
    }),
    modelo: de({
      largos: true,
      colores: FC,
      manoL: 'relajada',
      manoR: 'relajada'
    }),
    cara: function () {
      return {
        boca: 'o',
        abre: 0.28,
        cejas: -0.3,
        alza: 0.4,
        parpado: 0.5
      };
    },
    pose: function (u) {
      return soplo(pie(u), u);
    },
    polvo: function (e, u, t, F) {
      C.aliento(e, u, F[0], {
        f: 1.8,
        k: 2
      });
      rayas(e, u, PO, 16, 0.35);
    },
    cam: cam4(add(PO, [0.55, 1.45, -2.3]), add(PO, [0.05, 1.42, 0]), add(PO, [0.25, 1.50, -1.9]), add(PO, [0.02, 1.48, 0]), [44, 40], {
      r: [3, -1]
    })
  });
  T(m_(16, 0.76), m_(17), 'tus pies', LE.PARAMO, {
    z: 90,
    v: 3.6,
    cad: 0.95
  }, {
    luz: luz(LZ.FRIO, [0.55, 0.46, 0.40], {
      dens: 0.0060
    }),
    modelo: FRIA,
    cara: TIR,
    polvo: function (e, u, t, F) {
      rayas(e, u, [F[0].pieR.o[0], F[0].pelvis.o[1] - 0.95, F[0].pelvis.o[2]], 16, 0.3);
    },
    cam: function (S) {
      return con(S, [-1.70, 0.34, 0.85], [0, 0.34, 0.02], [-1.55, 0.40, 0.65], [0, 0.36, 0.02], [44, 42], {
        r: [-4, 2],
        ap: 0.005
      });
    }
  });

  /* ============================================================
     8 · ETAPA 6: LA ALTURA
     ============================================================ */
  T(m_(17), m_(18), 'la hipoxia', LE.DURO, {
    z: 40,
    v: 3.6,
    cad: 0.9
  }, {
    luz: luz(LZ.FRIO, [-0.55, 0.46, 0.35], {
      dens: 0.0032,
      solK: 1.5,
      solC: 0xFFEFD0
    }),
    modelo: FRIA,
    cara: CANSA,
    sombraR: 9,
    L: {
      largo: [-40, 80],
      ancho: [-40, 40],
      paso: 0.7
    },
    cam: function (S) {
      return con(S, [-3.2, 2.0, -5.2], [0.4, 1.5, 4], [-4.2, 4.6, -8.4], [0.6, 1.9, 6], [54, 57], {
        r: [5, -1]
      });
    }
  });
  T(m_(18), m_(18, 0.62), 'los 3679', LE.DURO, {
    z: 62,
    v: 3.8,
    cad: 0.9
  }, {
    luz: luz(LZ.FRIO, [-0.45, 0.50, -0.45], {
      dens: 0.0042,
      solK: 1.4
    }),
    modelo: FRIA,
    cara: SERIO,
    sombraR: 7,
    L: {
      largo: [-24, 50],
      ancho: [-24, 24],
      paso: 0.5
    },
    mas: function (ob) {
      SA = SA || C.senal('llA', [['3.679 M', 0.44, '#FFC800', '', 0.36], ['ALTO DE LETRAS', 0.19, '#FFFFFF', '700 ', 0.76]], 2.8, 1.15, {
        fondo: '#0E7A4B',
        y: 1.3
      });
      var x = LE.DURO.R(82) + 4.9;
      C.ponSenal(ob, 'lla', SA, [x, LE.DURO.ALTO(x, 82), 82], 190);
    },
    polvo: vaho(1.4),
    zc: 2,
    cam: function (S) {
      return con(S, [-1.5, 1.35, -4.6], [2.3, 0.95, 5], [-1.8, 1.7, -5.2], [2.7, 1.0, 6], [54, 48], {
        r: [-3, 1]
      });
    }
  });
  T(m_(18, 0.62), m_(19), 'aire delgado', LE.PARAMO, {
    z: 104,
    v: 3.0,
    cad: 0.75,
    agacha: 0.2
  }, {
    luz: luz(LZ.FRIO, [0.50, 0.44, 0.60], {
      dens: 0.0052
    }),
    modelo: FRIA,
    cara: CANSA,
    sudor: 0.6,
    polvo: vaho(2),
    reve: function (t) {
      return {
        vin: 0.35 + 0.3 * (0.5 + 0.5 * Math.sin(t * 5.2)),
        sat: 0.82
      };
    },
    cam: function (S) {
      return con(S, [-0.75, 1.30, 2.1], [0, 1.42, 0.35], [-0.30, 1.38, 1.65], [0, 1.47, 0.38], [44, 38], {
        r: [-4, 3]
      });
    }
  });
  T(m_(19), m_(19, 0.36), 'cuesta el doble', LE.DURO, {
    z: 86,
    v: 4.8,
    cad: 1.35,
    parado: 1
  }, {
    luz: luz(LZ.FRIO, [0.50, 0.46, 0.50], {
      solK: 1.5
    }),
    modelo: FRIA,
    cara: ESF,
    sudor: 1,
    polvo: vaho(1.8),
    cam: function (S) {
      return con(S, [-1.3, 0.35, 3.1], [0, 1.26, 0.1], [-0.9, 0.45, 2.8], [0, 1.34, 0.1], [54, 52], {
        r: [9, 4],
        mano: 0.04
      });
    }
  });
  T(m_(19, 0.36), m_(19, 0.74), 'respirar con ritmo', LE.PARAMO, {
    z: 116,
    v: 3.4,
    cad: 0.85,
    agacha: 0.1,
    retoca: function (p, u) {
      var r = Math.sin(u * 3.6);
      p.torax[0] -= 4 * r;
      p.hombroL = 8 + 6 * r;
      p.hombroR = 8 + 6 * r;
      return p;
    }
  }, {
    luz: luz(LZ.FRIO, [0.46, 0.46, 0.62], {
      solK: 1.4
    }),
    modelo: FRIA,
    cara: function (t) {
      return {
        boca: 'o',
        abre: 0.20 + 0.12 * Math.sin(t * 3.6),
        cejas: 0.1,
        parpado: 0.55
      };
    },
    polvo: function (e, u, t, F) {
      C.aliento(e, u, F[0], {
        f: 0.57,
        k: 1.5
      });
    },
    cam: function (S) {
      return con(S, [0.80, 1.22, 2.1], [0, 1.34, 0.25], [0.45, 1.30, 1.8], [0, 1.40, 0.3], [44, 41], {
        r: [3, 0]
      });
    }
  });
  T(m_(19, 0.74), m_(20), 'apretar los pedales', LE.DURO, {
    z: 104,
    v: 4.0,
    cad: 1.1,
    parado: 1
  }, {
    luz: luz(LZ.FRIO, [0.55, 0.46, 0.40], {
      solK: 1.5
    }),
    modelo: FRIA,
    cara: ESF,
    cam: function (S) {
      return con(S, [1.95, 0.40, 0.95], [0, 0.44, 0.06], [1.80, 0.50, 0.75], [0, 0.50, 0.08], [36, 33], {
        r: [5, -1],
        ap: 0.005
      });
    }
  });

  /* ============================================================
     9 · LA CIMA Y LA FOTO
     ============================================================ */
  var CV = LE.CIMAV,
    PC = LE.PC,
    YC = LE.yC,
    PA = [PC[0] + 0.2, 0, 37.1];
  PA[1] = YC(PA[0], PA[2]);
  var ORO = luz(LZ.CIMA, [-0.45, 0.42, -0.70]);
  T(m_(20), m_(20, 0.30), 'llegar', CV, {
    z: 12,
    v: 4.8,
    cad: 1.0,
    d: -1.6
  }, {
    luz: luz(LZ.CIMA, [-0.55, 0.42, -0.45]),
    modelo: FRIA,
    cara: FEL,
    sombraR: 7,
    L: {
      largo: [-20, 44],
      ancho: [-20, 16],
      paso: 0.5
    },
    vis: function (ob, u) {
      LE.cima(ob, u, '3.679 M');
      LE.gente(ob);
    },
    cam: function (S) {
      return con(S, [1.8, 1.05, -4.4], [-1.4, 1.75, 6], [1.2, 1.35, -4.0], [-2.0, 2.0, 6], [56, 54], {
        r: [3, -1]
      });
    }
  });
  function cimaT(a, b, n, q) {
    plano(a, b, n, Object.assign({
      desde: 0,
      sombraR: 4,
      lugar: CV.lugar(34, {
        largo: [-14, 20],
        ancho: [-14, 14],
        paso: 0.35
      }),
      luz: ORO,
      modelo: FRIA,
      cara: FEL
    }, q, {
      obj: function (ob, u, t, F) {
        LE.cima(ob, u, '3.679 M');
        if (q.obj) q.obj(ob, u, t, F);
      }
    }));
  }
  function alza(u, e) {
    var p = C.parado(u, {
        p: PA,
        rumbo: 180,
        ancho: 0.20,
        suelo: YC
      }),
      w = 0.012 * Math.sin(u * 5);
    p.torax[0] -= 5 * e;
    p.cabeza[0] -= 6 * e;
    [['L', 1], ['R', -1]].forEach(function (q) {
      var s = q[1];
      C.lleva(p, q[0], [PA[0] - s * 0.45, PA[1] + lerp(1.05, 1.885, e) + w, PA[2] - lerp(0.42, 0.165, e)], 1, {
        polo: [-s * 0.9, -0.3, 0.35],
        dedos: norma([0, lerp(0.35, 0.94, e), -0.33 - 0.5 * (1 - e)]),
        pulgar: [s, 0.1, 0]
      });
    });
    return p;
  }
  function arriba(ob, u, e) {
    var w = 0.012 * Math.sin(u * 5);
    C.ponBici(ob, 'mia', {
      M: C.Mr([PA[0] - 0.09, PA[1] + lerp(1.05, 1.885, e) + w + 0.078 - 0.384, PA[2] - lerp(0.455, 0.20, e)], 0, 90, 0),
      rueda: 0.6,
      pedal: 1.571
    }, CUA);
  }
  cimaT(m_(20, 0.30), m_(20, 0.64), 'la famosa foto', {
    pose: function (u) {
      return alza(u, suave(0.35, 1.15, u));
    },
    obj: function (ob, u) {
      arriba(ob, u, suave(0.35, 1.15, u));
    },
    cam: cam4(add(PA, [1.7, 0.55, -4.4]), add(PA, [0, 1.5, 0]), add(PA, [0.8, 0.80, -4.9]), add(PA, [0, 1.80, 0]), [52, 52], {
      r: [6, 1]
    })
  });
  (function () {
    var a = m_(20, 0.64),
      D = m_(21) - a,
      fl = Math.min(1.1, D * 0.55);
    cimaT(a, m_(21), 'el cartel', {
      tau: function (t) {
        var u = t - a;
        return u < fl ? u : fl + (u - fl) * 0.02;
      },
      pose: function (u) {
        return alza(u, 1);
      },
      obj: function (ob, u) {
        arriba(ob, u, 1);
      },
      reve: function (t) {
        return {
          exp: 1 + (t < a + fl ? 0 : 3.0 * Math.exp(-(t - a - fl) * 7.5))
        };
      },
      cam: cam4(add(PA, [-0.05, 1.35, -5.9]), add(PA, [0, 2.0, 0]), add(PA, [-0.05, 1.35, -5.5]), add(PA, [0, 2.0, 0]), 52, {
        r: [-2, -2],
        mano: 0.004
      })
    });
  })();
  relieve(m_(21), m_(21, 0.62), 'tres climas', function (ob, t) {
    var a = m_(21),
      D = m_(21, 0.62) - a;
    RL.trazo(ob, 'tr', 0, KM * suave(a + 0.1, a + D * 0.92, t), AM, 0.055);
    RL.alfiler(ob, 'c0', RL.en(8), RO, t, a + D * 0.22, 1.0);
    RL.alfiler(ob, 'c1', RL.en(46), 0x16A06A, t, a + D * 0.52, 1.0);
    RL.alfiler(ob, 'c2', RL.en(KM - 3), 0x2B8FD9, t, a + D * 0.82, 1.1);
  }, function (q, t) {
    var e = suave(-0.03, 1.03, q),
      m = C.mano(t, 0.02, 5),
      x = lerp(3.6, -2.4, e);
    return {
      p: [x + m[0], lerp(1.9, 4.4, e) + m[1], lerp(-6.4, -9.6, e)],
      m: [x - 0.7, lerp(0.7, 2.0, e), 0],
      fov: 54,
      ap: 0.0015,
      libre: true,
      rola: lerp(-3, 2, e)
    };
  });
  cimaT(m_(21, 0.62), m_(22), 'esfuerzo continuo', {
    modelo: de({
      largos: true,
      colores: FC,
      manoL: 'puno',
      manoR: 'puno'
    }),
    pose: function (u) {
      return C.festeja(C.parado(u, {
        p: PA,
        rumbo: 180,
        ancho: 0.17,
        suelo: YC
      }), u, suave(0.05, 0.5, u));
    },
    obj: function (ob) {
      C.ponBici(ob, 'mia', {
        M: C.Mr([PA[0] + 1.75, YC(PA[0] + 1.75, PA[2] + 0.7), PA[2] + 0.7], 0, 100, 7),
        rueda: 0.6,
        pedal: 1.9
      }, CUA);
    },
    cam: cam4(add(PA, [-1.2, 0.75, -4.2]), add(PA, [0, 1.40, 0]), add(PA, [-0.5, 0.95, -3.7]), add(PA, [0, 1.52, 0]), [50, 47], {
      r: [-4, 0]
    })
  });

  /* ============================================================
     10 · LA VERDAD (la pregunta va en el rotulo)
     ============================================================ */
  cimaT(m_(22), I[23], 'verdadera locura', {
    modelo: de({
      largos: true,
      colores: FC,
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    cara: function (t) {
      return k.boca(t, {
        cejas: 0.15,
        feliz: true
      });
    },
    pose: function (u) {
      var t = m_(22) + u;
      return C.gesto(C.parado(t, {
        p: PA,
        rumbo: 184,
        ancho: 0.15,
        suelo: YC
      }), t, voz(t), 'explica', 184, {
        gira: 2
      });
    },
    obj: function (ob) {
      C.ponBici(ob, 'mia', {
        M: C.Mr([PA[0] + 1.75, YC(PA[0] + 1.75, PA[2] + 0.7), PA[2] + 0.7], 0, 100, 7),
        rueda: 0.6,
        pedal: 1.9
      }, CUA);
    },
    polvo: vaho(0.7),
    cam: cam4(add(PA, [0.55, 1.42, -2.8]), add(PA, [0.05, 1.45, 0]), add(PA, [0.30, 1.50, -2.0]), add(PA, [0.03, 1.50, 0]), [46, 42], {
      r: [-2, 1],
      mano: 0.012
    })
  });

  /* ---------------- los nombres del relieve ---------------- */
  var w = 0.08,
    R = function (a, b, x, s) {
      return [a + w, b - w, x, s];
    },
    et = function (i, n, x, px) {
      return [I[i], I[i + 1] - 0.08, n, x, px];
    },
    W = function (i, d) {
      return I[i] - 0.04 + (d || 0);
    },
    WH = function (i, f) {
      return ['whoosh', m_(i, f) - 0.02, 0.36];
    };
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Alto de Letras por el Líbano (cine 3D, voz clonada)',
    etapasDe: 6,
    etapaPre: 'ETAPA ',
    paso: 'pasto',
    accion: /*A*/2.12,
    escenas: [/*E*/{
      nombre: 'gancho',
      dur: 4.28,
      vo: 'Si quieres subir el Alto de Letras por la ruta del Líbano, mira este video.'
    }, {
      nombre: 'que',
      dur: 7.24,
      vo: 'En el video anterior hablamos del ascenso al Alto de Letras por Fresno. Esta vez hablaremos del ascenso por el Líbano, Tolima.'
    }, {
      nombre: 'calor',
      dur: 5.92,
      vo: 'Etapa uno. La salida en clima caliente. Arrancas desde la parte baja, con temperatura alta y humedad.'
    }, {
      nombre: 'repechos',
      dur: 10.88,
      vo: 'Etapa dos. Primer bloque de repechos. Antes de llegar al Líbano, el terreno ya empieza a picar hacia arriba. El calor te dispara la sudoración y te obliga a cuidar los electrolitos desde ya.'
    }, {
      nombre: 'libano',
      dur: 11.41,
      vo: 'Etapa tres. El paso por el Líbano. El paisaje cambia de cultivos cálidos a zonas cafeteras y bosques de niebla. La pendiente aquí no te va a perdonar, así que no quemes tus cuádriceps antes de tiempo.'
    }, {
      nombre: 'mitad',
      dur: 10.04,
      vo: 'Etapa cuatro. Mitad del camino. Cuando llevas varias horas subiendo, aparece el desgaste. Espalda tensa, cuello cargado y el estómago menos dispuesto a aceptar comida sólida.'
    }, {
      nombre: 'paramo',
      dur: 12.36,
      vo: 'Etapa cinco. Entrada al frío y al páramo. En el último tercio la temperatura cae con fuerza y el viento empieza a pegar de frente. Tu cuerpo lucha contra la gravedad y contra el enfriamiento de tus manos y de tus pies.'
    }, {
      nombre: 'hipoxia',
      dur: 14.1,
      vo: 'Etapa seis. La hipoxia de la altura. Te vas acercando a los tres mil seiscientos setenta y nueve metros, y el aire se siente más delgado. Cada aceleración cuesta el doble, y respirar con ritmo controlado es igual de importante que apretar los pedales.'
    }, {
      nombre: 'cima',
      dur: 11.71,
      vo: 'Y por último, llegar al Alto de Letras, donde te puedes tomar la famosa foto alzando tu bicicleta en el cartel. Haber llegado hasta acá es haber sobrevivido a tres climas distintos en un mismo esfuerzo continuo.'
    }, {
      nombre: 'verdad',
      dur: 2.44,
      vo: 'La verdad, esto es una verdadera locura.'
    } /*G*/],
    etapas: [et(3, 1, 'CLIMA CALIENTE', 70), et(5, 2, 'LOS REPECHOS', 70), et(8, 3, 'EL LÍBANO', 76), et(11, 4, 'MITAD DEL CAMINO', 62), et(14, 5, 'FRÍO Y PÁRAMO', 70), et(17, 6, 'LA HIPOXIA', 76)],
    rotulos: [R(0, m_(0, 0.36), 'ALTO DE *LETRAS*', 1.15), R(m_(0, 0.36), m_(0, 0.70), 'RUTA DEL *LÍBANO*', 1.05), R(m_(1, 0.52), m_(2), 'POR *FRESNO*', 1.2), R(m_(2), m_(2, 0.5), 'ESTA VEZ...', 1.2), R(m_(2, 0.5), m_(3), 'LÍBANO, *TOLIMA*', 1.05), R(m_(4), m_(4, 0.46), 'PARTE *BAJA*', 1.15), R(m_(4, 0.46), m_(5), 'CALOR Y *HUMEDAD*', 1.0), R(m_(6), m_(6, 0.55), 'YA *PICA*', 1.3), R(m_(6, 0.55), m_(7), '*HACIA ARRIBA*', 1.1), R(m_(7), m_(7, 0.42), 'MÁS *SUDOR*', 1.2), R(m_(7, 0.42), m_(8), '*ELECTROLITOS*', 1.1), R(m_(9), m_(9, 0.5), 'ZONA *CAFETERA*', 1.05), R(m_(9, 0.5), m_(10), 'BOSQUE DE *NIEBLA*', 0.95), R(m_(10), m_(10, 0.46), 'NO *PERDONA*', 1.2), R(m_(10, 0.46), m_(11), 'CUIDA TUS *PIERNAS*', 0.95), R(m_(12), m_(13), 'EL *DESGASTE*', 1.15), R(m_(13), m_(13, 0.27), '*ESPALDA* TENSA', 1.05), R(m_(13, 0.27), m_(13, 0.5), '*CUELLO* CARGADO', 1.0), R(m_(13, 0.5), m_(14), 'NO ENTRA LA *COMIDA*', 0.9), R(m_(15), m_(15, 0.52), 'CAE LA *TEMPERATURA*', 0.88), R(m_(15, 0.52), m_(16), 'VIENTO DE *FRENTE*', 1.0), R(m_(16), m_(16, 0.42), 'CONTRA LA *GRAVEDAD*', 0.88), R(m_(16, 0.42), m_(16, 0.76), '*MANOS* HELADAS', 1.05), R(m_(16, 0.76), m_(17), 'Y *PIES* HELADOS', 1.05), R(m_(18, 0.62), m_(19), 'AIRE *DELGADO*', 1.1), R(m_(19), m_(19, 0.36), 'CUESTA EL *DOBLE*', 1.0), R(m_(19, 0.36), m_(19, 0.74), '*RESPIRA* CON RITMO', 0.92), R(m_(19, 0.74), m_(20), '¡*PEDALEA*!', 1.3), R(m_(20), m_(20, 0.30), '¡*LLEGASTE*!', 1.3), R(m_(20, 0.30), m_(20, 0.64), 'LA FAMOSA *FOTO*', 1.05), R(m_(21), m_(21, 0.62), '*3 CLIMAS*, 1 SUBIDA', 0.9), R(m_(22), I[23], '¿POR *CUÁL* SUBIRÍAS?', 0.88)],
    contadores: [{
      de: 0,
      a: 3679,
      unidad: 'M',
      dec: 0,
      cuando: m_(18) + 0.1,
      corre: [m_(18) + 0.2, m_(18, 0.5)],
      hasta: m_(18, 0.62) - 0.05,
      y: 1440,
      px: 180
    }],
    claves: {
      letras: 'amarillo',
      'líbano': 'amarillo',
      fresno: 'amarillo',
      tolima: 'amarillo',
      caliente: 'rojo',
      alta: 'rojo',
      humedad: 'rojo',
      repechos: 'rojo',
      arriba: 'rojo',
      calor: 'rojo',
      'sudoración': 'rojo',
      electrolitos: 'amarillo',
      cafeteras: 'verde',
      bosques: 'verde',
      niebla: 'verde',
      pendiente: 'rojo',
      perdonar: 'rojo',
      'cuádriceps': 'rojo',
      desgaste: 'rojo',
      tensa: 'rojo',
      cargado: 'rojo',
      'estómago': 'rojo',
      'sólida': 'amarillo',
      'frío': 'rojo',
      'páramo': 'amarillo',
      temperatura: 'rojo',
      viento: 'rojo',
      gravedad: 'rojo',
      enfriamiento: 'rojo',
      manos: 'amarillo',
      pies: 'amarillo',
      hipoxia: 'rojo',
      metros: 'amarillo',
      aire: 'amarillo',
      delgado: 'rojo',
      doble: 'rojo',
      respirar: 'verde',
      pedales: 'amarillo',
      foto: 'amarillo',
      bicicleta: 'amarillo',
      cartel: 'amarillo',
      tres: 'amarillo',
      climas: 'amarillo',
      esfuerzo: 'rojo',
      locura: 'rojo'
    },
    suena: [['whoosh', 0.02, 0.36], ['rueda', 0.1, 0.45], ['viento', 0.2, 0.25], WH(0, 0.36), ['jadeo', m_(0, 0.45), 0.3], WH(0, 0.7), WH(1), WH(1, 0.52), ['pop', m_(1, 0.6), 0.3], WH(2), ['pop', m_(2, 0.15), 0.3], WH(2, 0.5), ['pop', m_(2, 0.5) + 0.75, 0.45], ['pop', m_(2, 0.5) + 1.55, 0.5], WH(3), ['rueda', W(3, 0.2), 0.5], WH(4), WH(4, 0.46), ['jadeo', m_(4, 0.6), 0.3], WH(5), ['rueda', W(5, 0.2), 0.45], WH(6), ['jadeo', m_(6, 0.2), 0.35], WH(6, 0.55), ['jadeo', m_(6, 0.7), 0.35], WH(7), ['jadeo', m_(7, 0.15), 0.35], WH(7, 0.42), ['agua', m_(7, 0.62), 0.3], WH(8), ['campana', W(8, 0.6), 0.25], ['publico', W(8, 0.2), 0.5], WH(9), ['rueda', W(9, 0.2), 0.45], WH(9, 0.5), ['viento', m_(9, 0.55), 0.3], WH(10), ['jadeo', m_(10, 0.15), 0.4], WH(10, 0.46), ['rueda', m_(10, 0.5), 0.45], WH(11), ['viento', W(11, 0.1), 0.3], WH(12), ['jadeo', m_(12, 0.2), 0.4], WH(13), ['crunch', m_(13, 0.08), 0.18], WH(13, 0.27), WH(13, 0.5), ['error', m_(13, 0.62), 0.25], WH(14), ['viento', W(14, 0.1), 0.45], WH(15), ['ding', m_(15, 0.2), 0.2], WH(15, 0.52), ['viento', m_(15, 0.55), 0.6], WH(16), ['jadeo', m_(16, 0.1), 0.4], WH(16, 0.42), ['viento', m_(16, 0.45), 0.4], WH(16, 0.76), WH(17), ['viento', W(17, 0.1), 0.35], WH(18), ['rueda', W(18, 0.2), 0.4], ['ding', m_(18, 0.5), 0.35], WH(18, 0.62), ['jadeo', m_(18, 0.68), 0.45], WH(19), ['jadeo', m_(19, 0.1), 0.45], WH(19, 0.36), WH(19, 0.74), ['rueda', m_(19, 0.76), 0.5], WH(20), ['publico', W(20, 0.1), 0.9], WH(20, 0.3), WH(20, 0.64), ['click', m_(20, 0.64) + 0.95, 0.6], WH(21), ['pop', m_(21, 0.16), 0.45], ['pop', m_(21, 0.34), 0.45], ['pop', m_(21, 0.52), 0.5], WH(21, 0.62), ['publico', m_(21, 0.66), 0.7], WH(22)]
  });
})(window);
