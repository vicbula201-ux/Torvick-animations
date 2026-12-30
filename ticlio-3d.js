/* GENERADO por compilar.js desde ticlio-3d.jsx — no editar a mano. */
/* ============================================================
   TICLIO (diciembre de 2026) — id: ticlio-3d
   La subida en bici de Lima al abra de Ticlio, en el estilo cine y con la voz de Victor. Carreteras de cine-via.jsx.
   Dato: el abra de Anticona (Ticlio) esta a 4.818 m. El relieve es un dibujo: las alturas intermedias son aproximadas y
   no se rotulan. El mal de altura suele aparecer en horas (CDC, Yellow Book): por eso la ficha dice "si empeora, baja".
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
    };
  var AM = 0xFFC800,
    NE = 0x17181B,
    RO = 0xE03A2F,
    AZ = 0x2B6FC4,
    VE = 0x16A06A,
    BL = 0xF4F1EA;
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
  var k = C.kit('ticlio-3d', {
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
  function plano(a, b, n, q) {
    k.plano(a, b, n, n, Object.assign({
      sinSitio: true,
      sombraR: 3,
      desde: 1
    }, q));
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
    OTB = [VE, AZ, RO].map(function (c, i) {
      return {
        casco: 'bici',
        lejos: true,
        manoL: 'agarra',
        manoR: 'agarra',
        colores: {
          camiseta: c,
          casco: [BL, AM, NE][i],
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
        cejas: 0.7,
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
        parpado: 0.72
      };
    };

  /* ---------------- las luces ---------------- */
  function luz(b, s, m) {
    return Object.assign({}, b, {
      sol: s
    }, m || {}, {
      cielo: Object.assign({}, b.cielo, (m || {}).cielo || {})
    });
  }
  var PUNA = luz(LUZ.dorada, [-0.58, 0.52, -0.46], {
    dens: 0.0009,
    solC: 0xFFF1D8,
    solK: 1.95,
    amb: 0xA8C6EC,
    ambK: 0.60,
    niebla: 0xC6D6E6,
    nieblaSol: 0xF4EAD6,
    cielo: {
      alto: 0x2C6CB8,
      medio: 0x86B4DC,
      bajo: 0xD8E4EC,
      halo: 0xFFF6E0,
      nubes: 0.38
    }
  });
  var GRIS = luz(PUNA, [-0.40, 0.66, 0.44], {
    solC: 0xEEF1F4,
    solK: 1.10,
    amb: 0xB2C2D0,
    ambK: 0.74,
    dens: 0.0075,
    niebla: 0xC2CED6,
    nieblaSol: 0xE2E8EA,
    cielo: {
      alto: 0x90A6B6,
      medio: 0xB6C4CC,
      bajo: 0xD0D9DC,
      halo: 0xF0F3F2,
      nubes: 1
    }
  });
  var HELADA = luz(PUNA, [0.52, 0.46, 0.50], {
    solC: 0xF2F4F8,
    solK: 1.35,
    amb: 0x9FBADA,
    ambK: 0.72,
    dens: 0.0032,
    niebla: 0xBCCDDC,
    nieblaSol: 0xE6EBEE,
    cielo: {
      alto: 0x5C86B0,
      medio: 0x9DB8CE,
      bajo: 0xCBD8E0,
      nubes: 0.8
    }
  });
  var MARINA = luz(LUZ.tropico, [-0.50, 0.50, 0.42], {
      dens: 0.0014,
      niebla: 0xD6E2E6,
      nieblaSol: 0xFFF0D0
    }),
    SECA = luz(LUZ.calor, [-0.50, 0.56, 0.42], {
      dens: 0.0020,
      solK: 1.95,
      niebla: 0xE2D2B4,
      nieblaSol: 0xFFEAC4
    });

  /* ---------------- las carreteras ---------------- */
  var COS = via('tiC', {
    pen: 0.022,
    cur: [[7, 44, 0.3], [2, 17, 1]],
    sube: 0.95,
    alto: 30,
    cae: 1.3,
    hondo: 15,
    berma: 1.4,
    rug: 1.3,
    ondas: 5,
    siega: -1,
    tierra: 0xC9AE86,
    tierra2: 0xA98A62,
    z: [-60, 180]
  });
  var RIM = via('tiR', {
    pen: 0.08,
    cur: [[15, 31, 0.2], [4, 12, 1]],
    sube: 1.0,
    alto: 52,
    cae: 0.8,
    hondo: 34,
    berma: 1.2,
    rug: 2.0,
    ondas: 18,
    siega: -1,
    tierra: 0xB08A60,
    tierra2: 0x866446,
    z: [-40, 170]
  });
  var CUR = via('tiN', {
    pen: 0.09,
    cur: [[17, 27, 0.5], [4, 11, 2]],
    sube: 0.8,
    alto: 40,
    cae: 0.75,
    hondo: 44,
    berma: 1.1,
    rug: 1.7,
    ondas: 16,
    tierra: 0x7C7848,
    tierra2: 0x8E7A56,
    asfalto: 0x4A4D51,
    z: [-40, 170]
  });
  var PUN = via('tiP', {
    pen: 0.06,
    cur: [[8, 40, 0.3], [2, 16, 0]],
    sube: 0.42,
    alto: 20,
    cae: 0.36,
    hondo: 18,
    berma: 1.6,
    rug: 1.3,
    ondas: 11,
    tierra: 0x9C8C58,
    tierra2: 0xB5A170,
    asfalto: 0x4C4F53,
    z: [-40, 170]
  });
  var ABR = via('tiA', {
    pen: 0.012,
    cur: [[3, 46, 0]],
    sube: 0.12,
    alto: 6,
    cae: 0.10,
    hondo: 8,
    berma: 12,
    rug: 0.7,
    ondas: 7,
    tierra: 0x9A8C64,
    tierra2: 0xB9AB86,
    asfalto: 0x4C4F53,
    z: [-40, 150]
  });
  function nevados(ob) {
    P.pon(ob, 'tiNev', function () {
      return C.nevadosFinos({
        r0: 290,
        r1: 960,
        base: -20,
        sem: 12,
        picos: [[2, 620, 300, 300], [-17, 600, 235, 250], [20, 640, 255, 270], [-42, 620, 255, 280], [47, 600, 230, 270], [-75, 580, 240, 280], [80, 600, 260, 290], [-112, 600, 250, 280], [115, 590, 240, 280], [-150, 620, 270, 290], [152, 610, 250, 280], [180, 600, 260, 280]]
      });
    }, null, L0);
    via.sierra2(ob, 'tiL', [0x74684A, 0xA39468], 40, 6, {
      dist: 270,
      fr: 15
    });
  }
  function ichu(ob, V, z0, z1, n) {
    V.pon(ob, 'ich' + z0, function () {
      return C.matas(n || 7600, 17, V.R((z0 + z1) / 2) - 14, V.R((z0 + z1) / 2) + 14, z0, z1, V.ALTO, {
        h: [0.18, 0.55],
        tonos: [0xC4AC66, 0xD2BC7C, 0xA8924E, 0x9A8A4A],
        abre: 0.16,
        evita: V.libre(0.4)
      });
    }, {
      linea: 0,
      sombra: false
    });
  }
  function rocas(ob, V, z0, z1, n, tonos, tam) {
    V.pon(ob, 'roc' + z0, function () {
      return C.piedras(C.regar(n, 5, V.R((z0 + z1) / 2) - 26, V.R((z0 + z1) / 2) + 26, z0, z1, 0.14, tam || 1.3, V.libre(0.8)), V.ALTO, {
        tonos: tonos || [0x8A7E70, 0x9C9082, 0x6E645A]
      });
    }, {
      linea: 0.0013
    });
  }
  function vCosta(ob) {
    via.pintura(ob, COS);
    via.defensa(ob, COS, -50, 170);
    via.sierra(ob, 'tiS', [0xA68C6C, 0xCDB08A], 170, 30, {
      fr: 13
    });
    rocas(ob, COS, -40, 150, 90, [0xA58C6C, 0xBCA27E, 0x8A7156], 1.6);
    COS.pon(ob, 'mar', function () {
      var m = new C.Malla();
      C.lamina(m, 60, 90, function (a, b) {
        var x = lerp(-14, -900, a * a),
          z = lerp(-500, 900, b);
        return [x, -10.5 + 0.35 * (C.fbm(x * 0.06, z * 0.06, 3) - 0.5), z];
      }, 0x2F8FB0, 12);
      return m.geo();
    }, L0);
    COS.pon(ob, 'esp', function () {
      var m = new C.Malla(),
        i,
        j;
      for (j = 0; j < 4; j++) for (i = 0; i < 90; i++) {
        var z = -60 + i * 3,
          x = -27 - j * 8 - 3.5 * C.fbm(z * 0.05 + j * 9, j, 3) * 2;
        m.viga([x, -10.15, z], [x - 3.5 * (C.fbm((z + 3) * 0.05 + j * 9, j, 3) - C.fbm(z * 0.05 + j * 9, j, 3)) * 2, -10.15, z + 3.1], 0.55 - j * 0.09, 0.04, C.colorL(0xF6FAFA), 0, [0, 1, 0]);
      }
      return m.geo();
    }, L0);
    COS.pon(ob, 'pal', function () {
      var L = [];
      for (var i = 0; i < 26; i++) {
        var z = -40 + i * 7.4;
        L.push([COS.R(z) + 5.0 + 0.6 * azar(i), z, 5.6 + 1.6 * azar(i * 3), i]);
      }
      return C.palmeras(L, COS.ALTO, {
        lod: 1
      });
    }, {
      linea: 0.001
    });
  }
  function vRimac(ob) {
    via.pintura(ob, RIM);
    via.defensa(ob, RIM, -20, 130);
    via.sierra(ob, 'tiS', [0xA68C6C, 0xCDB08A], 170, 30, {
      fr: 13
    });
    via.sierra2(ob, 'tiR2', [0x94714C, 0xBE9A6C], 80, 20, {
      dist: 240,
      fr: 14
    });
    rocas(ob, RIM, -20, 140, 150, [0x9C7A56, 0xB59068, 0x7E6044], 2.0);
    RIM.pon(ob, 'cac', function () {
      return C.arbustos(C.regar(110, 9, RIM.R(60) - 24, RIM.R(60) + 24, -20, 140, 0.3, 0.8, RIM.libre(1)), RIM.ALTO, {
        tonos: [0x7E8A50, 0x96985C, 0x687842]
      });
    }, {
      linea: 0.0011
    });
  }
  function vCurvas(ob) {
    via.pintura(ob, CUR);
    via.defensa(ob, CUR, -20, 130);
    via.sierra2(ob, 'tiN2', [0x6A7058, 0x8E8E6C], 110, 24, {
      dist: 260,
      fr: 14
    });
    rocas(ob, CUR, -20, 140, 140, null, 1.8);
    ichu(ob, CUR, -10, 90, 7000);
  }
  function vPuna(ob) {
    nevados(ob);
    via.pintura(ob, PUN);
    rocas(ob, PUN, -20, 140, 110);
    ichu(ob, PUN, -10, 90);
  }
  // el serpentin: la carretera en zetas por la ladera, vista desde el aire (via propia de cine-andes.jsx)
  var SER = C.serpentin('tiZ', {
    vueltas: 10,
    W: 21,
    r: 7,
    paso: 4.5,
    pen: 0.088,
    rug: 1.9,
    tierra: 0x7A6B4C,
    tierra2: 0x94835F,
    asfalto: 0x46494D
  });
  function vSer(ob) {
    P.pon(ob, 'tiNevS', function () {
      return C.nevadosFinos({
        r0: 330,
        r1: 1000,
        base: 10,
        sem: 31,
        picos: [[0, 640, 330, 320], [-20, 620, 265, 270], [21, 650, 280, 290], [-46, 640, 260, 290], [50, 620, 250, 280], [-80, 600, 230, 280], [84, 620, 240, 290], [-120, 620, 220, 280], [122, 610, 230, 280], [-160, 640, 230, 290], [162, 630, 220, 280]]
      });
    }, null, L0);
    SER.pintura(ob);
    SER.barandas(ob);
    SER.pon(ob, 'roc', function () {
      return C.piedras(C.regar(520, 5, -74, 74, -40, SER.Z1 + 34, 0.2, 2.4, SER.libre(1.5)), SER.ALTO, {
        tonos: [0x8A7E70, 0x9C9082, 0x6E645A]
      });
    }, {
      linea: 0.0011
    });
    SER.pon(ob, 'ich', function () {
      return C.matas(9000, 17, -70, 70, -24, SER.Z1 + 20, SER.ALTO, {
        h: [0.25, 0.75],
        tonos: [0xC4AC66, 0xD2BC7C, 0xA8924E, 0x9A8A4A],
        abre: 0.2,
        evita: SER.libre(0.6)
      });
    }, {
      linea: 0,
      sombra: false
    });
  }
  function camionS(ob, id, s, u) {
    var p = SER.p3(s, -1.7),
      y = SER.ALTO(p[0], p[2]);
    G.camionTi(ob, id, C.Mt([p[0], y, p[2]], SER.rum(s) / C.G2R + 180), u * 800);
  }
  // una toma en el serpentin: s: por donde va; q.cam(S)
  function TS(a, b, n, r, q) {
    var S = SER.rueda(r);
    plano(a, b, n, Object.assign({
      lugar: SER.lugar(q.L),
      pose: S.pose,
      sombraR: q.sombraR || 40,
      modelo: FRIA,
      cara: BIEN
    }, q, {
      obj: function (ob, u, t, F) {
        vSer(ob);
        S.bici(ob, u, 'bk', CUA);
        if (q.mas) q.mas(ob, u, t, F, S);
      },
      cam: q.cam(S)
    }));
  }

  /* ---------------- las llamas y el camion ---------------- */
  G.llama = function (ob, id, M, c, mira) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        a = C.colorL(c),
        b = C.tonoL(c, 0.86),
        n = C.colorL(0x2B2320),
        B = function (p, r, s, col, ey) {
          C.bulto(m, p, r, s, col || a, 2, {
            d: 3,
            ru: 0.16,
            ey: ey || 0.9
          });
        };
      B([0, 0.98, -0.30], 0.30, 1);
      B([0, 1.00, 0], 0.31, 2, a, 0.95);
      B([0, 1.00, 0.27], 0.28, 3);
      B([0, 1.05, -0.52], 0.12, 4);
      [[0.15, 0.30], [-0.15, 0.30], [0.15, -0.34], [-0.15, -0.34]].forEach(function (q, i) {
        m.tubo([[q[0], 0.92, q[1]], [q[0], 0.56, q[1] + (q[1] < 0 ? -0.04 : 0)], [q[0], 0.06, q[1]]], function (u) {
          return lerp(0.105, 0.045, Math.min(1, u * 1.7));
        }, b, 2, 10);
        C.bulto(m, [q[0], 0.035, q[1] + 0.02], 0.055, i, n, 0, {
          d: 2,
          ru: 0.05,
          ey: 0.6
        });
      });
      var g = (mira || 0) * C.G2R,
        h = [0.16 * Math.sin(g), 1.78, 0.50 + 0.10 * Math.cos(g)];
      m.tubo([[0, 1.02, 0.36], [0, 1.36, 0.50], [h[0] * 0.5, 1.60, 0.50], [h[0], 1.80, 0.50]], function (u) {
        return lerp(0.17, 0.095, u);
      }, a, 2, 14);
      B([h[0], 1.83, 0.50 + 0.02], 0.125, 6, a, 0.95);
      m.tubo([h, add(h, [0.10 * Math.sin(g), 0, 0.10 * Math.cos(g)]), add(h, [0.19 * Math.sin(g), -0.02, 0.19 * Math.cos(g)])], function (u) {
        return lerp(0.085, 0.052, u);
      }, b, 2, 12);
      C.bulto(m, add(h, [0.195 * Math.sin(g), -0.01, 0.195 * Math.cos(g)]), 0.034, 7, n, 0, {
        d: 2,
        ru: 0.05,
        ey: 0.7
      });
      [1, -1].forEach(function (s) {
        var X = [Math.cos(g) * s, 0, -Math.sin(g) * s];
        m.tubo([add([h[0], 1.92, 0.50], mul(X, 0.06)), add([h[0], 2.01, 0.50], mul(X, 0.075)), add([h[0], 2.09, 0.51], mul(X, 0.060))], function (u) {
          return lerp(0.030, 0.008, u);
        }, a, 2, 8);
        C.bulto(m, add(add(h, mul(X, 0.105)), [0.06 * Math.sin(g), 0.065, 0.06 * Math.cos(g)]), 0.020, 8, n, 12, {
          d: 2,
          ru: 0,
          ey: 1
        });
        C.bulto(m, add([h[0], 1.95, 0.49], mul(X, 0.088)), 0.028, 9, C.colorL(s > 0 ? RO : 0xE0509A), 2, {
          d: 2,
          ru: 0.4,
          ey: 1.3
        });
      });
      m.viga([-0.20, 1.24, 0], [0.20, 1.24, 0], 0.20, 0.10, C.colorL(RO), 2, [0, 1, 0]);
      m.viga([-0.21, 1.255, 0], [0.21, 1.255, 0], 0.08, 0.10, C.colorL(AM), 2, [0, 1, 0]);
      return m.geo();
    }, M, {
      g: 'llama' + c + (mira || 0),
      linea: 0.0014
    });
  };
  function rebano(ob, V, id, L) {
    L.forEach(function (q, i) {
      var x = V.R(q[1]) + q[0];
      G.llama(ob, id + i, C.Mt([x, V.ALTO(x, q[1]) - 0.02, q[1]], q[2], q[3] || 1), [0xF1E8D8, 0xB98A5E, 0x6E4E38, 0xE2CDAA][i % 4], [0, 35, -30][i % 3]);
    });
  }
  G.camionTi = function (ob, id, M, gira) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        c = C.colorL(AZ),
        n = C.colorL(0x202226),
        v = C.colorL(0x2C3A44),
        V = function (a, b, w, h, col, t) {
          m.viga(a, b, w, h, col, t == null ? 12 : t, [0, 1, 0]);
        };
      V([0, 0.72, -4.4], [0, 0.72, 3.2], 0.50, 0.14, n, 0);
      V([0, 2.25, -4.5], [0, 2.25, 1.0], 1.20, 1.30, C.colorL(BL));
      V([0, 2.25, -4.51], [0, 2.25, 1.01], 1.21, 0.22, C.colorL(RO));
      V([0, 1.72, 1.35], [0, 1.72, 3.05], 1.12, 1.02, c);
      V([0, 1.25, 3.0], [0, 1.25, 3.45], 1.12, 0.55, c);
      V([0, 2.18, 3.02], [0, 2.18, 3.08], 0.98, 0.40, v);
      V([0, 0.70, 3.35], [0, 0.70, 3.55], 1.16, 0.17, C.colorL(0xB8BDC0), 3);
      V([0, 1.22, 3.44], [0, 1.22, 3.48], 0.62, 0.26, n, 0);
      [-1, 1].forEach(function (s) {
        V([s * 1.13, 2.15, 1.75], [s * 1.13, 2.15, 2.75], 0.02, 0.36, v);
        V([s * 0.86, 1.12, 3.45], [s * 0.86, 1.12, 3.50], 0.15, 0.13, C.colorL(0xFFF4D2));
        V([s * 1.34, 2.2, 2.92], [s * 1.34, 2.2, 3.02], 0.12, 0.26, n);
      });
      return m.geo();
    }, M, {
      g: 'camTi',
      linea: 0.0015
    });
    [[1, 2.35], [-1, 2.35], [1, -2.6], [-1, -2.6], [1, -3.7], [-1, -3.7]].forEach(function (w, i) {
      pon(ob, id + 'r' + i, function () {
        return C.juntar(C.llantaReal(0.50, 0.34, {
          aro: 0.62,
          rayos: 8,
          tacos: 32,
          alto: 0.028,
          ancho: 0.42
        }));
      }, new global.THREE.Matrix4().multiplyMatrices(M, C.Mr([w[0] * 0.98, 0.50, w[1]], gira || 0, 0, 0)), {
        g: 'camTir',
        linea: 0.0013
      });
    });
  };
  function camion(ob, V, id, z, d, sen, u) {
    var x = V.R(z) + d;
    G.camionTi(ob, id, C.Mt([x, V.ALTO(x, z), z], (sen < 0 ? 180 : 0) + Math.atan2(V.R(z + 1) - V.R(z - 1), 2) / C.G2R), u * 800);
  }

  // una toma pedaleando: r = de via.rueda; q.vis viste el lugar; q.mas agrega cosas
  function T(a, b, n, V, r, q) {
    var S = via.rueda(V, r),
      O = (q.otros || []).map(function (o, i) {
        return Object.assign({
          S: via.rueda(V, o),
          i: i
        });
      });
    var z0 = r.z + (r.v || 6) * 1.5,
      base = {
        lugar: V.lugar(z0, Object.assign({
          paso: 0.45,
          largo: [-22, 36]
        }, q.L)),
        modelo: q.modelo,
        cara: q.cara || BIEN
      };
    plano(a, b, n, Object.assign(base, {
      pose: S.pose,
      sombraR: q.sombraR || 3,
      figs: O.length ? [{
        pose: S.pose,
        modelo: q.modelo || TOR,
        cara: q.cara || BIEN
      }].concat(O.map(function (o) {
        return {
          pose: o.S.pose,
          modelo: OTB[o.i],
          lejos: true,
          cara: ESF
        };
      })) : undefined
    }, q, {
      modelo: q.modelo,
      obj: function (ob, u, t, F) {
        (q.vis || vPuna)(ob);
        S.bici(ob, u, 'bk', CUA);
        O.forEach(function (o, i) {
          o.S.bici(ob, u, 'bo' + i, CB[i % 2]);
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

  /* ============================================================
     1 · EL GANCHO
     ============================================================ */
  T(0, 2.30, 'estas loco', PUN, {
    z: 20,
    v: 4.2,
    cad: 1.05,
    parado: 1
  }, {
    luz: luz(PUNA, [0.50, 0.46, 0.55]),
    cara: ESF,
    sudor: 1,
    modelo: FRIA,
    polvo: vaho(1.4),
    cam: function (S) {
      return con(S, [0.75, 0.75, 3.1], [0, 1.28, 0.1], [-0.45, 1.10, 2.35], [0, 1.40, 0.2], [50, 46], {
        r: [-6, 3]
      });
    }
  });
  TS(2.30, 4.60, '4800 metros', {
    s: SER.tramo(7) + 12,
    v: 7,
    cad: 1.1
  }, {
    luz: luz(PUNA, [-0.62, 0.42, -0.40]),
    mas: function (ob, u) {
      camionS(ob, 'cs', SER.tramo(11) + 34 - 8 * u, u);
    },
    cam: function (S) {
      return function (q, t, u) {
        var e = suave(-0.10, 1.0, q),
          c = S.o(u);
        return {
          p: add([lerp(c[0] - 4, -15, e), lerp(c[1] + 2.6, 62, e), lerp(c[2] - 9, -42, e)], C.mano(t, 0.06, 3)),
          m: [lerp(c[0], 0, e), lerp(c[1] + 1.8, 38, e), lerp(c[2] + 3, 84, e)],
          fov: lerp(54, 62, e),
          libre: true,
          ap: 0.001,
          rola: lerp(-7, 2, e)
        };
      };
    }
  });
  T(4.60, 6.71, 'andes de peru', PUN, {
    z: 34,
    v: 5,
    cad: 1.1,
    agacha: 0.2
  }, {
    luz: PUNA,
    modelo: FRIA,
    sombraR: 6,
    mas: function (ob) {
      rebano(ob, PUN, 'll', [[5.6, 47, -95], [6.9, 50.5, -120], [5.4, 53.5, -80], [8.2, 45.0, -60], [7.6, 56, -130]]);
    },
    cam: function (S) {
      return con(S, [-3.8, 1.15, 0.9], [0.3, 1.20, 0.2], [-4.1, 1.35, -0.6], [0.4, 1.30, 0.5], [57, 58], {
        r: [-3, 1]
      });
    }
  });

  /* ============================================================
     2 · EL ABRA
     ============================================================ */
  var KMF = 132,
    RU = C.relieve('ti', {
      kms: [[0, 0], [14, 160], [28, 480], [40, 850], [54, 1500], [66, 2050], [78, 2500], [88, 3000], [96, 3250], [106, 3700], [116, 4200], [125, 4550], [132, 4818]],
      HM: 3.7,
      sem: 21,
      tonos: [0xE9D3A4, 0xC99E6C, 0xA98A58, 0x8E8450, 0xB5A070, 0xF4F6F8],
      capas: [0x6B4A30, 0x8A6240, 0xA87E52, 0xC79C68],
      onda: 0.42,
      viste: function (m, R) {
        var i;
        for (i = 0; i < 12; i++) {
          var kk = 0.5 + 9 * azar(i * 3.1),
            x = R.x(kk),
            z = R.zR(kk) + (i % 2 ? 1 : -1) * (0.16 + 0.2 * azar(i * 5)),
            h = 0.07 + 0.14 * azar(i * 7),
            y = R.H(x, z);
          m.viga([x, y - 0.02, z], [x, y + h * 2, z], 0.045, 0.045, C.colorL([0xF6F1E6, 0xD9A07A, 0x9FC4D4, 0xE8C27A][i % 4]), 0, [0, 0, 1]);
        }
      }
    });
  Z.escena(6.71, 9.90, 'carretera central', {
    luz: RU.LUZ,
    lugar: RU.LUGAR,
    figuras: [],
    tau: function (t) {
      return t;
    },
    sombra: function () {
      return [0, 0, 0, 8.5];
    },
    objetos: function (u, t, ob) {
      RU.pon(ob);
      RU.trazo(ob, 'tr', 0, KMF * suave(6.95, 9.3, t), AM, 0.045);
      RU.alfiler(ob, 'a0', RU.en(0), RO, t, 6.76, 0.9);
      RU.alfiler(ob, 'a1', RU.en(KMF), RO, t, 9.05, 1.2);
    },
    cam: function (q, t) {
      var e = suave(-0.03, 1.0, q),
        m = C.mano(t, 0.02, 3);
      return {
        p: [lerp(7.6, -1.6, e) + m[0], lerp(1.8, 5.0, e) + m[1], lerp(-4.6, -13.2, e)],
        m: [lerp(3.8, -1.5, e), lerp(0.7, 2.0, e), 0],
        fov: lerp(50, 56, e),
        ap: 0.003,
        rola: lerp(5, -1, e),
        libre: true
      };
    }
  });
  T(9.90, 13.05, 'paso vial', PUN, {
    z: 40,
    v: 4.6,
    cad: 1.05,
    d: -2.3
  }, {
    luz: PUNA,
    modelo: FRIA,
    sombraR: 8,
    L: {
      largo: [-30, 60]
    },
    mas: function (ob, u) {
      camion(ob, PUN, 'cm', 73 - 8.5 * u, 1.65, -1, u);
    },
    cam: function (S) {
      return con(S, [-1.3, 1.5, -5.4], [0.7, 1.55, 4], [-1.8, 2.4, -6.4], [0.9, 2.3, 6], [54, 52], {
        r: [-2, 1]
      });
    }
  });
  T(13.05, 16.75, 'falta de oxigeno', PUN, {
    z: 60,
    v: 3.6,
    cad: 0.85,
    agacha: 0.3
  }, {
    luz: luz(HELADA, [0.50, 0.42, 0.62]),
    modelo: FRIA,
    cara: CANSA,
    sudor: 1,
    polvo: vaho(2),
    reve: function (t) {
      var a = 0.5 + 0.5 * Math.sin((t - 13) * 5.2);
      return {
        vin: 0.35 + 0.35 * a,
        sat: 0.82
      };
    },
    cam: function (S) {
      return con(S, [-0.75, 1.30, 2.15], [0, 1.42, 0.35], [-0.25, 1.38, 1.65], [0, 1.47, 0.38], [44, 38], {
        r: [-4, 3]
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
        polo: norma(add(mul(F.torax.X, s * 0.75), add([0, -0.9, 0], mul(F.torax.Z, 0.15)))),
        dedos: norma(add(mul(c.Y, 0.75), mul(c.X, -s * 0.6))),
        pulgar: norma(add(mul(c.Z, -1), mul(c.Y, 0.2)))
      });
    });
    return p;
  }
  function quietaBici(ob, id, p, ry, lado, cab) {
    C.ponBici(ob, id, {
      M: C.Mr(p, cab || 0, ry, lado || 0),
      rueda: 0.6,
      pedal: 1.9
    }, CUA);
  }
  // de pie en el abra, con el nevado detras: la mitad de las tomas del final pasan aca
  var AZUL = null,
    ZC = 30,
    XC = ABR.R(30) - 7.2,
    YA = function (x, z) {
      return ABR.ALTO(x, z);
    },
    PA = [XC + 0.1, 0, ZC - 2.9];
  PA[1] = YA(PA[0], PA[2]);
  function abra(ob, cx) {
    AZUL = AZUL || C.senal('tisen', [['TICLIO', 0.34, '#FFFFFF', '', 0.24], ['Abra de Anticona', 0.19, '#FFFFFF', '700 ', 0.53], ['4.818 m.s.n.m.', 0.23, '#FFC800', '', 0.79]], 4.4, 2.0, {
      fondo: '#1C4FA0',
      borde: '#FFFFFF',
      y: 1.75,
      poste: 0xF4F1EA
    });
    nevados(ob);
    via.pintura(ob, ABR);
    rocas(ob, ABR, -20, 110, 90, null, 0.9);
    ichu(ob, ABR, -4, 74, 7000);
    if (cx !== false) C.ponSenal(ob, 'ab', AZUL, [XC + (cx || 0), YA(XC + (cx || 0), ZC), ZC], 180);
  }
  function pie(a, b, n, q) {
    plano(a, b, n, Object.assign({
      lugar: ABR.lugar(ZC, {
        centro: [PA[0], PA[2]],
        largo: [-16, 24],
        ancho: [-14, 14],
        paso: 0.35
      }),
      luz: luz(PUNA, [-0.48, 0.44, -0.70]),
      desde: 0,
      sombraR: 4,
      modelo: de({
        largos: true,
        colores: FC,
        manoL: 'relajada',
        manoR: 'relajada'
      })
    }, q, {
      obj: function (ob, u, t, F) {
        abra(ob, q.cx);
        if (q.bici !== false) quietaBici(ob, 'mia', [PA[0] + 1.75, YA(PA[0] + 1.75, PA[2] + 0.7), PA[2] + 0.7], 100, 7);
        if (q.obj) q.obj(ob, u, t, F);
      }
    }));
  }
  function parado(u, o) {
    return C.parado(u, Object.assign({
      p: PA,
      rumbo: 180,
      ancho: 0.16,
      suelo: YA
    }, o));
  }
  pie(16.75, 18.12, 'frio andino', {
    cx: false,
    luz: luz(HELADA, [-0.48, 0.44, -0.70]),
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
      return soplo(parado(u), u);
    },
    polvo: function (e, u, t, F) {
      C.aliento(e, u, F[0], {
        f: 1.8,
        k: 2
      });
      rayas(e, u, PA, 18, 0.35);
    },
    cam: cam4(add(PA, [0.55, 1.45, -2.5]), add(PA, [0.05, 1.42, 0]), add(PA, [0.25, 1.50, -2.0]), add(PA, [0.02, 1.48, 0]), [45, 41], {
      r: [3, -1]
    })
  });

  /* ============================================================
     3 · ETAPA 1: DESDE EL MAR
     ============================================================ */
  T(18.12, 21.95, 'desde lima', COS, {
    z: 6,
    v: 6.4,
    cad: 1.2
  }, {
    luz: MARINA,
    vis: vCosta,
    sombraR: 6,
    L: {
      largo: [-24, 70],
      ancho: [-30, 30]
    },
    otros: [{
      z: 1.5,
      d: -2.3,
      v: 6.3,
      cad: 1.15
    }, {
      z: -2.6,
      d: -1.2,
      v: 6.4,
      cad: 1.25,
      fase: 0.4
    }],
    cam: function (S) {
      return con(S, [2.0, 1.6, -5.2], [-1.6, 1.35, 5], [3.0, 3.4, -7.4], [-2.6, 1.0, 9], [56, 58], {
        r: [4, 0]
      });
    }
  });
  T(21.95, 24.55, 'nivel del mar', COS, {
    z: 50,
    v: 6,
    cad: 1.15,
    agacha: 0.15
  }, {
    luz: luz(MARINA, [0.55, 0.45, 0.35]),
    vis: vCosta,
    cam: function (S) {
      return con(S, [3.6, 1.35, 1.0], [-0.4, 0.98, 0.0], [3.3, 1.95, 0.1], [-0.6, 0.92, 0.0], [54, 54], {
        r: [-4, 2]
      });
    }
  });
  T(24.55, 27.20, 'dejando la costa', COS, {
    z: 84,
    v: 6,
    cad: 1.15
  }, {
    luz: luz(MARINA, [0.60, 0.42, 0.45]),
    vis: vCosta,
    L: {
      largo: [-70, 20],
      ancho: [-30, 30]
    },
    sombraR: 6,
    cam: function (S) {
      return con(S, [1.4, 1.5, 4.4], [-0.6, 1.25, 0], [2.4, 3.6, 7.2], [-1.6, 0.7, -3], [50, 54], {
        r: [-4, 1]
      });
    }
  });
  TS(27.20, 30.12, 'subida constante', {
    s: SER.tramo(9) + 12,
    v: 6,
    cad: 1.05
  }, {
    luz: luz(PUNA, [0.60, 0.44, -0.30], {
      niebla: 0xE2D6BE,
      nieblaSol: 0xFFEAC8
    }),
    cara: SERIO,
    mas: function (ob, u) {
      camionS(ob, 'cs', SER.tramo(13) + 36 - 8 * u, u);
    },
    cam: function (S) {
      return function (q, t, u) {
        var e = suave(-0.1, 1.05, q),
          c = S.o(u);
        return {
          p: [lerp(c[0] + 3, 9, e), lerp(c[1] + 7, c[1] + 82, e), lerp(c[2] - 8, c[2] - 30, e)],
          m: [lerp(c[0], 0, e), c[1] + lerp(0.5, 4, e), lerp(c[2] + 1, c[2] + 9, e)],
          fov: lerp(48, 56, e),
          libre: true,
          ap: 0.001,
          rola: lerp(-14, 10, e)
        };
      };
    }
  });

  /* ============================================================
     4 · ETAPA 2: LOS 3.500
     ============================================================ */
  var S35 = null;
  function s35(ob) {
    S35 = S35 || C.senal('ti35', [['3.500 M', 0.44, '#FFC800', '', 0.36], ['SOBRE EL NIVEL DEL MAR', 0.17, '#FFFFFF', '700 ', 0.76]], 2.7, 1.15, {
      fondo: '#0E7A4B',
      y: 1.3
    });
    var x = CUR.R(47) + 5.0;
    C.ponSenal(ob, 's35', S35, [x, CUR.ALTO(x, 47), 47], 188);
  }
  T(30.12, 33.70, 'los 3500', CUR, {
    z: 18,
    v: 4.4,
    cad: 1.0
  }, {
    luz: GRIS,
    vis: vCurvas,
    cara: SERIO,
    modelo: FRIA,
    sombraR: 6,
    L: {
      largo: [-24, 60],
      ancho: [-40, 40],
      paso: 0.6
    },
    mas: function (ob) {
      s35(ob);
    },
    polvo: function (e, u, t, F) {
      for (var i = 0; i < 16; i++) {
        var x = CUR.R(40) + (azar(i * 3) - 0.5) * 44 + u * 0.8,
          z = 34 + 40 * azar(i * 7);
        e(x, CUR.ALTO(x, z) + 1.5 + 5 * azar(i), z, 5 + 3 * azar(i * 5), i, 1, 0, i, 0.86, 0.90, 0.92, 0.10);
      }
    },
    cam: function (S) {
      return con(S, [-1.7, 1.45, -4.6], [1.6, 1.6, 4], [-2.3, 1.9, -5.6], [1.9, 1.75, 5], [54, 50], {
        r: [-3, 1]
      });
    }
  });
  T(33.70, 36.95, 'nada igual', CUR, {
    z: 58,
    v: 3.4,
    cad: 0.9,
    parado: 1
  }, {
    luz: luz(GRIS, [0.45, 0.6, 0.5]),
    vis: vCurvas,
    cara: ESF,
    sudor: 1,
    modelo: FRIA,
    polvo: vaho(1.4),
    cam: function (S) {
      return con(S, [0.95, 0.45, 3.3], [0, 1.15, 0.1], [-0.55, 0.60, 2.9], [0, 1.24, 0.1], [52, 48], {
        r: [8, -5]
      });
    }
  });
  // en reposo, y el corazon igual va disparado
  (function () {
    var x0 = CUR.R(74) - 2.2,
      o0 = [x0, CUR.ALTO(x0, 74), 74],
      lat = function (t) {
        var c = (t - 36.95) * 2.1 % 1;
        return Math.exp(-c * 7) + 0.6 * Math.exp(-Math.abs(c - 0.26) * 16);
      };
    plano(36.95, 40.55, 'el corazon', {
      lugar: CUR.lugar(74, {
        largo: [-34, 14],
        paso: 0.4
      }),
      luz: luz(GRIS, [0.42, 0.6, 0.52]),
      desde: 0,
      sudor: 1,
      modelo: de({
        largos: true,
        colores: FC,
        manoL: 'relajada',
        manoR: 'abierta'
      }),
      cara: function (t) {
        var L = lat(t);
        return {
          boca: t > 39.2 ? 'dientes' : 'o',
          abre: 0.42 + 0.34 * L,
          cejas: -0.95,
          alza: 0.9 + 0.5 * L,
          ojos: 1.16 + 0.12 * L,
          parpado: t > 39.2 ? 0.30 + 0.5 * C.parpado(t, 0.4) : 0,
          mira: [0.5 * Math.sin(t * 1.7), t < 38.2 ? -0.9 * suave(37.0, 37.3, t) * (1 - suave(37.9, 38.2, t)) : 0],
          rubor: 0.55 + 0.45 * L
        };
      },
      pose: function (u) {
        var p = C.parado(u, {
            p: o0,
            rumbo: 8,
            ancho: 0.16,
            suelo: CUR.ALTO
          }),
          F,
          pe,
          T = 36.95 + u;
        p.torax[0] += 2 - 2.5 * lat(T);
        p.cabeza[0] += 9 * suave(1.7, 0.8, u);
        F = C.esqueleto(p);
        pe = C.pegado(F, 'torax', [0.055, 1.30, 0.185]);
        return C.lleva(p, 'R', pe, suave(-0.2, 0.35, u), {
          polo: [-0.85, -0.55, 0.1],
          dedos: norma(add(mul(F.torax.X, 0.95), mul(F.torax.Y, 0.25))),
          pulgar: norma(add(mul(F.torax.Y, 1), mul(F.torax.X, -0.25)))
        });
      },
      obj: function (ob) {
        vCurvas(ob);
        quietaBici(ob, 'mia', [x0 + 1.35, CUR.ALTO(x0 + 1.35, 73.2), 73.2], 70, 7);
      },
      polvo: vaho(1.6),
      reve: function (t) {
        return {
          vin: 0.30 + 0.45 * lat(t),
          exp: 1 + 0.10 * lat(t)
        };
      },
      cam: function (q, t) {
        var e = suave(0, 1, q),
          m = C.mano(t, 0.014, 4);
        return {
          p: add(o0, [lerp(0.65, 0.25, e) + m[0], lerp(1.30, 1.36, e) + m[1], lerp(3.0, 2.25, e)]),
          m: add(o0, [0, lerp(1.32, 1.42, e), 0]),
          fov: lerp(46, 42, e) - 1.4 * lat(t),
          libre: true,
          ap: 0.005,
          rola: lerp(-3, 1, e)
        };
      }
    });
  })();

  /* ============================================================
     5 · ETAPA 3: FRIO SECO
     ============================================================ */
  T(40.55, 43.65, 'viento de altura', PUN, {
    z: 26,
    v: 3.8,
    cad: 0.95,
    agacha: 0.7
  }, {
    luz: HELADA,
    modelo: FRIA,
    cara: ESF,
    retoca: null,
    polvo: function (e, u, t, F) {
      rayas(e, u, F[0].pelvis.o, 44, 0.55);
      C.aliento(e, u, F[0], {
        f: 1.4,
        k: 1.6
      });
    },
    cam: function (S) {
      return con(S, [-3.3, 0.8, 1.6], [0.1, 1.08, 0.2], [-2.9, 0.95, 0.4], [0.1, 1.12, 0.3], [48, 46], {
        r: [-7, -3],
        mano: 0.035
      });
    }
  });
  T(43.65, 46.90, 'cerca del paso', PUN, {
    z: 62,
    v: 4.4,
    cad: 1.0
  }, {
    luz: PUNA,
    modelo: FRIA,
    sombraR: 7,
    L: {
      largo: [-24, 60],
      ancho: [-34, 34],
      paso: 0.6
    },
    mas: function (ob) {
      rebano(ob, PUN, 'lm', [[-7.2, 82, 60], [-8.4, 85, 110], [6.2, 88, -100], [7.4, 84, -70]]);
    },
    polvo: function (e, u, t, F) {
      C.brisa(e, u, [F[0].pelvis.o[0], F[0].pelvis.o[2] + 4], PUN.ALTO, {
        n: 30,
        radio: 9,
        alfa: 0.06
      });
    },
    cam: function (S) {
      return con(S, [1.8, 1.0, -5.0], [-0.3, 1.75, 4], [2.4, 2.8, -7.0], [-0.4, 2.8, 7], [56, 54], {
        r: [3, 0]
      });
    }
  });
  T(46.90, 49.38, 'la garganta', PUN, {
    z: 90,
    v: 3.4,
    cad: 0.85,
    agacha: 0.15,
    retoca: function (p, u) {
      var tos = Math.pow(Math.max(0, Math.sin((u - 1) * 7.6)), 3) * suave(1.2, 1.5, u);
      p.torax[0] += 7 * tos;
      p.cabeza[0] += 5 + 9 * tos;
      var F = C.esqueleto(p),
        c = F.cabeza,
        bo = C.pegado(F, 'cabeza', [0, 1.602, 0.118]),
        w = add(bo, add(mul(c.Z, 0.075), add(mul(c.X, -0.055), mul(c.Y, -0.05))));
      return C.lleva(p, 'R', w, suave(0.9, 1.35, u), {
        polo: [-0.8, -0.8, 0.1],
        dedos: norma(add(mul(c.X, 1), mul(c.Z, 0.15))),
        pulgar: norma(add(mul(c.Y, 1), mul(c.Z, -0.2)))
      });
    }
  }, {
    luz: luz(HELADA, [0.46, 0.44, 0.62]),
    modelo: de({
      largos: true,
      colores: FC,
      manoR: 'puno'
    }),
    cara: function (t) {
      return {
        boca: 'abierta',
        abre: 0.30 + 0.25 * Math.max(0, Math.sin((t - 47) * 7.6)),
        cejas: 0.6,
        parpado: 0.75
      };
    },
    polvo: vaho(2.2),
    cam: function (S) {
      return con(S, [0.95, 1.30, 2.15], [0, 1.36, 0.3], [0.60, 1.36, 1.75], [0, 1.42, 0.34], [44, 41], {
        r: [4, -1]
      });
    }
  });

  /* ============================================================
     6 · ETAPA 4: LA CIMA
     ============================================================ */
  T(49.38, 52.45, 'la cima', ABR, {
    z: 7,
    v: 4.6,
    cad: 1.0,
    d: -2.0
  }, {
    luz: PUNA,
    vis: function (ob) {
      abra(ob);
    },
    modelo: FRIA,
    cara: FEL,
    sombraR: 6,
    L: {
      largo: [-20, 44],
      ancho: [-20, 20]
    },
    cam: function (S) {
      return con(S, [1.9, 1.05, -4.4], [-1.5, 1.75, 6], [1.3, 1.35, -4.0], [-2.1, 2.1, 6], [56, 54], {
        r: [3, -1]
      });
    }
  });
  pie(52.45, 56.85, 'el cartel', {
    figs: [],
    bici: false,
    cam: cam4([XC + 2.8, PA[1] + 0.5, ZC - 6.0], [XC + 0.5, PA[1] + 2.9, ZC], [XC - 0.4, PA[1] + 1.1, ZC - 7.6], [XC, PA[1] + 2.35, ZC], [56, 52], {
      r: [6, 0]
    })
  });
  (function () {
    var S = via.corre(ABR, {
      z: 40,
      d: -2.0,
      v: 2.4,
      f: 1.32
    });
    plano(56.85, 58.30, 'trote corto', {
      lugar: ABR.lugar(44, {
        largo: [-24, 24],
        paso: 0.4
      }),
      luz: luz(PUNA, [0.50, 0.46, 0.50]),
      modelo: de({
        largos: true,
        casco: false,
        gorra: true,
        manoL: 'puno',
        manoR: 'puno',
        colores: Object.assign({}, FC, {
          gorra: RO
        })
      }),
      cara: SERIO,
      pose: S.pose,
      obj: function (ob) {
        nevados(ob);
        via.pintura(ob, ABR);
        rocas(ob, ABR, -20, 110, 90, null, 0.9);
        ichu(ob, ABR, -4, 74, 7000);
      },
      polvo: vaho(1.4),
      cam: con(S, [2.9, 0.9, 1.9], [0, 1.12, 0.1], [2.5, 1.0, 1.4], [0, 1.18, 0.1], [48, 46], {
        r: [-3, 1]
      })
    });
  })();
  T(58.30, 59.65, 'la pendiente', CUR, {
    z: 30,
    v: 4.4,
    cad: 1.35,
    parado: 1
  }, {
    luz: luz(PUNA, [0.5, 0.5, 0.5]),
    vis: function (ob) {
      vCurvas(ob);
      nevados(ob);
    },
    modelo: FRIA,
    cara: ESF,
    sudor: 1,
    cam: function (S) {
      return con(S, [-1.4, 0.35, 3.2], [0, 1.28, 0.1], [-1.0, 0.45, 2.9], [0, 1.36, 0.1], [54, 52], {
        r: [9, 4],
        mano: 0.04
      });
    }
  });
  // sin aire: doblado, con las manos en los muslos
  function rendido(u, o0, rum) {
    var r = Math.sin(u * 7),
      p = C.parado(u, {
        p: o0,
        rumbo: rum,
        ancho: 0.19,
        suelo: YA
      }),
      s = C.sitio(o0, rum),
      gi = function (x, y, z) {
        return sub(s.w(x, y, z), o0);
      };
    p.o = add(p.o, gi(0, -0.045, -0.17));
    p.pelvis = [27, 0, 0];
    p.abdomen = [13 + 1.2 * r, 0, 0];
    p.torax = [11 + 2.6 * r, 0, 0];
    p.cuello = [-10, 0, 0];
    p.cabeza = [-20 - 2 * r, 0, 0];
    var F = C.esqueleto(Object.assign({}, p));
    ['L', 'R'].forEach(function (n) {
      var l = n === 'L' ? 1 : -1,
        q = add(mez(F['muslo' + n].o, F['rodilla' + n].o, 0.70), gi(0.030 * l, 0.075, 0.075));
      C.lleva(p, n, q, 1, {
        polo: s.d(l, 0.35, -0.35),
        dedos: s.d(-0.30 * l, -0.55, 0.45),
        pulgar: s.d(-l, 0.3, 0.2)
      });
    });
    return p;
  }
  pie(59.65, 62.73, 'maximo esfuerzo', {
    cx: false,
    luz: luz(PUNA, [0.40, 0.50, -0.72]),
    modelo: de({
      largos: true,
      colores: FC,
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    sudor: 1,
    cara: function (t) {
      return {
        boca: 'abierta',
        abre: 0.42 + 0.26 * Math.sin((t - 59.65) * 7),
        cejas: 0.6,
        parpado: 0.4
      };
    },
    pose: function (u) {
      return rendido(u, PA, 186);
    },
    polvo: function (e, u, t, F) {
      C.aliento(e, u, F[0], {
        f: 2.1,
        k: 2.2
      });
    },
    reve: function (t) {
      return {
        vin: 0.35 + 0.25 * Math.sin((t - 59.65) * 7)
      };
    },
    cam: cam4(add(PA, [-1.1, 0.62, -3.3]), add(PA, [0, 1.12, 0]), add(PA, [-0.45, 0.85, -2.7]), add(PA, [0, 1.18, 0]), [48, 45], {
      r: [-4, 1]
    })
  });

  /* ============================================================
     7 · EL MAL DE ALTURA
     ============================================================ */
  function vaiven(base, kk) {
    return function (q, t, u, F, to) {
      var c = base(q, t, u, F, to);
      c.rola = (c.rola || 0) + kk * 7 * Math.sin((t - 62.7) * 2.3);
      c.p = add(c.p, [0.12 * kk * Math.sin((t - 62.7) * 1.9), 0.05 * kk * Math.sin((t - 62.7) * 2.7), 0]);
      c.fov += 2.5 * kk * Math.sin((t - 62.7) * 1.6);
      return c;
    };
  }
  pie(62.73, 64.95, 'mareo', {
    cx: false,
    cara: MAL,
    pose: function (u) {
      var p = parado(u, {
          ancho: 0.20
        }),
        a = Math.sin(u * 2.4);
      p.o = add(p.o, [0.045 * a, -0.01, 0.02 * Math.cos(u * 2)]);
      p.pelvis[2] -= 3 * a;
      p.torax[2] += 6 * a;
      p.cabeza[2] += 9 * a;
      p.cabeza[0] += 5;
      p.brazoL = {
        flex: 10,
        abre: 30 + 10 * a,
        codo: 22
      };
      p.brazoR = {
        flex: 10,
        abre: 30 - 10 * a,
        codo: 22
      };
      return p;
    },
    reve: function (t) {
      return {
        vin: 0.55,
        sat: 0.72
      };
    },
    cam: vaiven(cam4(add(PA, [0.35, 1.25, -3.6]), add(PA, [0, 1.25, 0]), add(PA, [0.1, 1.35, -3.0]), add(PA, [0, 1.32, 0]), [48, 45]), 1)
  });
  pie(64.95, 67.05, 'dolor de cabeza', {
    cx: false,
    modelo: de({
      largos: true,
      casco: false,
      colores: FC,
      manoL: 'relajada',
      manoR: 'relajada'
    }),
    cara: MAL,
    pose: function (u) {
      var p = parado(u),
        F,
        e = 1;
      p.cabeza[0] += 9;
      p.cabeza[1] += 5 * Math.sin(u * 3);
      p.torax[0] += 5;
      F = C.esqueleto(p);
      [['L', 1], ['R', -1]].forEach(function (q) {
        var s = q[1],
          c = F.cabeza,
          w = C.pegado(F, 'cabeza', [s * 0.128, 1.700, 0.035]);
        C.lleva(p, q[0], w, e, {
          polo: [s * -0.9, -0.45, -0.35],
          dedos: norma(add(mul(c.Y, 0.9), mul(c.X, -s * 0.25))),
          pulgar: norma(add(mul(c.Z, 0.9), mul(c.Y, -0.2)))
        });
      });
      return p;
    },
    reve: function (t) {
      return {
        vin: 0.5 + 0.25 * Math.max(0, Math.sin((t - 65) * 9)),
        sat: 0.72
      };
    },
    cam: vaiven(cam4(add(PA, [-0.55, 1.50, -2.3]), add(PA, [0, 1.48, 0]), add(PA, [-0.30, 1.52, -1.85]), add(PA, [0, 1.53, 0]), [44, 41]), 0.45)
  });
  pie(67.05, 68.91, 'nauseas', {
    cx: false,
    cara: function (t) {
      return {
        boca: 'seria',
        cejas: -0.6,
        alza: 0.2,
        parpado: 0.6
      };
    },
    modelo: de({
      largos: true,
      casco: false,
      colores: FC,
      manoL: 'relajada',
      manoR: 'abierta'
    }),
    pose: function (u) {
      var p = parado(u),
        F,
        w,
        a = Math.sin(u * 4);
      p.abdomen[0] += 9 + 2 * a;
      p.torax[0] += 11 + 2 * a;
      p.cabeza[0] += 4;
      F = C.esqueleto(p);
      w = C.pegado(F, 'abdomen', [-0.02, 1.075, 0.175]);
      return C.lleva(p, 'R', w, suave(-0.1, 0.35, u), {
        polo: [0.9, -0.3, 0.3],
        dedos: norma(add(F.abdomen.X, mul(F.abdomen.Y, -0.1))),
        pulgar: F.abdomen.Y
      });
    },
    reve: function () {
      return {
        vin: 0.55,
        sat: 0.62
      };
    },
    cam: vaiven(cam4(add(PA, [0.9, 1.15, -2.9]), add(PA, [0, 1.22, 0]), add(PA, [0.6, 1.2, -2.5]), add(PA, [0, 1.26, 0]), [46, 44]), 0.8)
  });

  /* ============================================================
     8 · LA FOTO
     ============================================================ */
  function alza(p, u, e) {
    var w = 0.012 * Math.sin(u * 5);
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
  pie(68.91, 71.45, 'llegaste', {
    bici: false,
    modelo: FRIA,
    cara: FEL,
    pose: function (u) {
      return alza(parado(u, {
        ancho: 0.20
      }), u, suave(0.7, 1.5, u));
    },
    obj: function (ob, u) {
      arriba(ob, u, suave(0.7, 1.5, u));
    },
    cam: cam4(add(PA, [1.7, 0.55, -4.6]), add(PA, [0, 1.5, 0]), add(PA, [0.9, 0.75, -5.0]), add(PA, [0, 1.75, 0]), [52, 52], {
      r: [6, 1]
    })
  });
  pie(71.45, 73.70, 'la famosa foto', {
    bici: false,
    modelo: FRIA,
    cara: FEL,
    pose: function (u) {
      return alza(parado(u, {
        ancho: 0.20
      }), u, 1);
    },
    obj: function (ob, u) {
      arriba(ob, u, 1);
    },
    cam: cam4(add(PA, [-1.3, 1.15, -3.2]), add(PA, [0, 1.62, 0]), add(PA, [-0.6, 1.30, -3.6]), add(PA, [0, 1.70, 0]), [48, 48], {
      r: [-5, 0]
    })
  });
  pie(73.70, 76.77, 'el flash', {
    bici: false,
    modelo: FRIA,
    cara: FEL,
    tau: function (t) {
      var a = t - 73.70;
      return a < 1.35 ? a : 1.35 + (a - 1.35) * 0.02;
    },
    pose: function (u) {
      return alza(parado(u, {
        ancho: 0.20
      }), u, 1);
    },
    obj: function (ob, u) {
      arriba(ob, u, 1);
    },
    reve: function (t) {
      return {
        exp: 1 + (t < 75.05 ? 0 : 3.2 * Math.exp(-(t - 75.05) * 7.5))
      };
    },
    cam: cam4(add(PA, [-0.05, 1.35, -5.9]), add(PA, [0, 2.0, 0]), add(PA, [-0.05, 1.35, -5.5]), add(PA, [0, 2.0, 0]), 52, {
      r: [-2, -2],
      mano: 0.004
    })
  });

  /* ============================================================
     9 · EL PREMIO: caldo, mate y choclo con queso
     ============================================================ */
  var MB = [XC + 1.2, 0, ZC - 4.6];
  MB[1] = YA(MB[0], MB[2]);
  var CALDO = [0.02, 0.77, -0.60],
    MATE = [-0.34, 0.77, -0.58],
    CHO = [0.36, 0.77, -0.58];
  function comida(ob) {
    ABR.pon(ob, 'mesa', function () {
      var m = new C.Malla(),
        W = function (q) {
          return add(MB, q);
        },
        V = function (a, b, h, g, c) {
          m.viga(W(a), W(b), h, g, C.colorL(c || 0x7A5638), 0);
        },
        i;
      for (i = 0; i < 4; i++) V([-0.85, 0.745, -0.40 - i * 0.165], [0.85, 0.745, -0.40 - i * 0.165], 0.078, 0.024, i % 2 ? 0x8A6240 : 0x9C7048);
      [-0.7, 0.7].forEach(function (s) {
        V([s, -0.1, -0.44], [s, 0.72, -0.60], 0.05, 0.05);
        V([s, -0.1, -0.88], [s, 0.72, -0.70], 0.05, 0.05);
        V([s, -0.1, 0.02], [s, 0.42, 0.02], 0.11, 0.05);
      });
      [-0.06, 0.10].forEach(function (d) {
        V([-0.85, 0.44, d], [0.85, 0.44, d], 0.074, 0.022, 0x8A6240);
      });
      [[RO, 0.10], [BL, 0.035]].forEach(function (q, i) {
        m.viga(W([0, 0.7705 + 0.0012 * i, -0.36]), W([0, 0.7705 + 0.0012 * i, -0.94]), q[1] * 1.6, 0.001, C.colorL(q[0]), 2, [0, 1, 0]);
      });
      var to = function (c, L, r, col, t) {
          m.tubo(L.map(function (y) {
            return W([c[0], c[1] + y, c[2]]);
          }), r, C.colorL(col), t == null ? 12 : t, 32);
        },
        dis = function (c, y, r, col) {
          m.tubo([W([c[0], c[1] + y - 0.008, c[2]]), W([c[0], c[1] + y - 0.004, c[2]]), W([c[0], c[1] + y, c[2]])], function (u) {
            return u > 0.9 ? 0.001 : r;
          }, C.colorL(col), 12, 32);
        };
      // el caldo de gallina: plato hondo, papa, huevo, presa y cebolla china
      to(CALDO, [0.002, 0.03, 0.06, 0.085], function (u) {
        return lerp(0.075, 0.145, Math.sqrt(u));
      }, 0xF4F1EA);
      dis(CALDO, 0.072, 0.128, 0xE9B64A);
      [[-0.05, 0.03, 0.036, 0xF0D58A], [0.055, -0.04, 0.033, 0xF0D58A], [0.0, 0.065, 0.030, 0xFFFFFF], [0.065, 0.04, 0.040, 0xD9A066], [-0.055, -0.045, 0.036, 0xD9A066]].forEach(function (q, i) {
        C.bulto(m, W([CALDO[0] + q[0], CALDO[1] + 0.076, CALDO[2] + q[1]]), q[2], i, C.colorL(q[3]), 12, {
          d: 3,
          ru: 0.12,
          ey: 0.6
        });
      });
      C.bulto(m, W([CALDO[0], CALDO[1] + 0.094, CALDO[2] + 0.065]), 0.014, 3, C.colorL(0xFFB81C), 12, {
        d: 2,
        ru: 0,
        ey: 0.5
      });
      for (i = 0; i < 26; i++) {
        var an = azar(i * 3) * 6.283,
          ra = 0.11 * Math.sqrt(azar(i * 7));
        C.bulto(m, W([CALDO[0] + Math.cos(an) * ra, CALDO[1] + 0.077 + 0.012 * azar(i), CALDO[2] + Math.sin(an) * ra]), 0.0065, i, C.colorL([0x3E9A3E, 0x6BBF4A][i % 2]), 0, {
          d: 1,
          ru: 0.2,
          ey: 0.5
        });
      }
      // el mate: taza de barro, con sus hojas
      to(MATE, [0.002, 0.03, 0.07, 0.10], function (u) {
        return lerp(0.036, 0.048, u);
      }, 0xB5562E);
      dis(MATE, 0.090, 0.042, 0xB9A83C);
      [[-0.012, 0.010, 30], [0.014, -0.006, 100], [0.002, 0.020, 160]].forEach(function (q) {
        var g = q[2] * C.G2R,
          a = [MATE[0] + q[0], MATE[1] + 0.0935, MATE[2] + q[1]];
        m.viga(W(add(a, [-0.013 * Math.cos(g), 0, -0.013 * Math.sin(g)])), W(add(a, [0.013 * Math.cos(g), 0, 0.013 * Math.sin(g)])), 0.007, 0.0008, C.colorL(0x4E7E2E), 0, [0, 1, 0]);
      });
      m.tubo([W([MATE[0] - 0.045, 0.85, MATE[2]]), W([MATE[0] - 0.078, 0.845, MATE[2]]), W([MATE[0] - 0.074, 0.808, MATE[2]]), W([MATE[0] - 0.040, 0.800, MATE[2]])], 0.007, C.colorL(0xB5562E), 12, 10);
      // el choclo con queso
      to(CHO, [0.002, 0.008, 0.016], function (u) {
        return lerp(0.10, 0.145, u);
      }, 0xF4F1EA);
      [[0, -0.035], [1, 0.045]].forEach(function (q) {
        var z = CHO[2] + q[1];
        for (var a = 0; a < 15; a++) for (var b = 0; b < 12; b++) {
          var g = b / 12 * 6.283 + a * 0.26,
            r = 0.027 * Math.sin(Math.PI * clamp((a + 2.2) / 17.5, 0, 1)) + 0.004;
          C.bulto(m, W([CHO[0] - 0.095 + a * 0.0112, CHO[1] + 0.046 + Math.cos(g) * r, z + Math.sin(g) * r]), 0.0082, a * 12 + b, C.tonoL(0xFBE9A6, 0.92 + 0.12 * azar(a * 7 + b)), 12, {
            d: 1,
            ru: 0,
            ey: 0.95
          });
        }
      });
      m.viga(W([CHO[0] + 0.080, CHO[1] + 0.036, CHO[2] - 0.03]), W([CHO[0] + 0.115, CHO[1] + 0.036, CHO[2] + 0.055]), 0.030, 0.018, C.colorL(0xFFFBEE), 1);
      return m.geo();
    }, {
      linea: 0.0012
    });
  }
  function sentado(u) {
    var B = MB,
      r = Math.sin(u * 1.9),
      pi = function (s) {
        return [B[0] - s * 0.15, YA(B[0] - s * 0.15, B[2] - 0.42) + 0.076, B[2] - 0.42];
      };
    return {
      o: [B[0], B[1] + 0.565, B[2] + 0.02],
      rumbo: 180,
      pelvis: [-4, 0, 0],
      abdomen: [5, 0, 0],
      torax: [5 - 1.2 * r, 0, 0],
      cuello: [4, 0, 0],
      cabeza: [4, 0, 0],
      pieL: {
        p: pi(1),
        gira: 8,
        polo: [-0.15, 0.6, -1]
      },
      pieR: {
        p: pi(-1),
        gira: -8,
        polo: [0.15, 0.6, -1]
      },
      brazoL: {
        p: [B[0] - 0.24, B[1] + 0.812, B[2] - 0.42],
        polo: [-0.9, -0.4, 0.5],
        dedos: norma([0.45, -0.12, -0.85]),
        pulgar: [0.8, 0.25, 0.5]
      },
      brazoR: {
        p: [B[0] + 0.24, B[1] + 0.812, B[2] - 0.42],
        polo: [0.9, -0.4, 0.5],
        dedos: norma([-0.45, -0.12, -0.85]),
        pulgar: [-0.8, 0.25, 0.5]
      }
    };
  }
  function mesaT(a, b, n, c, q) {
    pie(a, b, n, Object.assign({
      modelo: de({
        largos: true,
        casco: false,
        gorra: true,
        colores: Object.assign({}, FC, {
          gorra: RO
        }),
        manoL: 'relajada',
        manoR: 'relajada'
      }),
      luz: luz(PUNA, [-0.50, 0.44, -0.62]),
      cara: function (t) {
        return {
          boca: 'sonrisa',
          feliz: true,
          alza: 0.35,
          parpado: C.parpado(t, 0.4)
        };
      },
      pose: function (u) {
        return sentado(u);
      },
      obj: function (ob) {
        comida(ob);
      },
      polvo: function (e, u) {
        C.vapor(e, u, add(MB, add(CALDO, [0, 0.09, 0])), 1.5);
        C.vapor(e, u + 3, add(MB, add(MATE, [0, 0.10, 0])), 1.0);
      },
      cam: cam4(add(MB, c[0]), add(MB, c[1]), add(MB, c[2]), add(MB, c[3]), c[4], {
        r: c[5],
        mano: c[6] || 0.010
      })
    }, q || {}));
  }
  mesaT(76.77, 78.12, 'el premio', [[1.35, 1.35, -3.3], [0.1, 1.15, 0], [0.8, 1.30, -2.8], [0.05, 1.10, 0], [48, 46], [4, 0]]);
  mesaT(78.12, 79.38, 'caldo de gallina', [[0.30, 1.30, -1.12], [0.02, 0.84, -0.60], [0.12, 1.22, -1.02], [0.02, 0.84, -0.60], [40, 37], [-6, 2], 0.004]);
  mesaT(79.38, 80.50, 'mate de coca', [[-0.62, 1.16, -1.02], [-0.33, 0.86, -0.58], [-0.50, 1.12, -0.95], [-0.33, 0.86, -0.58], [34, 32], [5, 0], 0.004]);
  mesaT(80.50, 82.53, 'choclo con queso', [[0.66, 1.12, -1.06], [0.36, 0.82, -0.58], [0.50, 1.08, -0.98], [0.35, 0.83, -0.58], [38, 34], [-5, 2], 0.004]);

  /* ============================================================
     10 · LA PREGUNTA
     ============================================================ */
  function pregunta(a, b, n, c, f, r, g, cej) {
    pie(a, b, n, {
      cx: false,
      bici: true,
      modelo: de({
        largos: true,
        fino: true,
        colores: FC,
        manoL: g === 'loco' ? 'relajada' : 'abierta',
        manoR: g === 'loco' ? 'senala' : 'abierta'
      }),
      cara: function (t) {
        return k.boca(t, cej);
      },
      pose: function (u) {
        var t = a + u,
          p = C.parado(t, {
            p: PA,
            rumbo: 186,
            ancho: 0.15,
            suelo: YA
          });
        if (g === 'loco') return C.loco(p, t, suave(0.45, 0.95, u), {
          lejos: 0.375
        });
        return C.gesto(p, t, voz(t), g, 186, {
          gira: 2
        });
      },
      polvo: vaho(0.7),
      cam: cam4(add(PA, c[0]), add(PA, c[1]), add(PA, c[2]), add(PA, c[3]), f, {
        r: r,
        mano: 0.012
      })
    });
  }
  pregunta(82.53, 85.46, 'estas tan loco', [[0.55, 1.40, -2.9], [0.05, 1.45, 0], [0.32, 1.48, -2.2], [0.03, 1.50, 0]], [48, 44], [-2, 1], 'loco', {
    cejas: 0.15
  });
  pregunta(85.46, 86.78, 'te leo', [[-0.45, 1.54, -1.95], [0, 1.50, 0], [-0.32, 1.56, -1.65], [0, 1.53, 0]], 43, [1, 0], 'mano', {
    cejas: 0.05,
    feliz: true
  });

  /* ---------------- el pulso en pantalla ---------------- */
  function pulso(t, to, r) {
    if (t < 37.1 || t > 40.5) return;
    var L = [],
      i,
      x,
      onda = function (s) {
        var c = (s * 2.1 % 1 + 1) % 1;
        return 150 * Math.exp(-Math.pow((c - 0.10) / 0.022, 2)) - 60 * Math.exp(-Math.pow((c - 0.155) / 0.022, 2)) + 26 * Math.exp(-Math.pow((c - 0.36) / 0.05, 2));
      };
    for (i = 0; i <= 200; i++) {
      x = 90 + i * 4.5;
      L.push(x.toFixed(1) + ',' + (1250 - onda(t - 36.95 - (200 - i) / 200 * 1.7)).toFixed(1));
    }
    var o = Math.min(1, (t - 37.1) / 0.2, (40.5 - t) / 0.15);
    r.push(/*#__PURE__*/React.createElement("svg", {
      key: "pulso",
      viewBox: "0 0 1080 1920",
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: 1080,
        height: 1920,
        opacity: o
      }
    }, /*#__PURE__*/React.createElement("polyline", {
      points: L.join(' '),
      fill: "none",
      stroke: "#14110F",
      strokeWidth: "26",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: L.join(' '),
      fill: "none",
      stroke: "#E03A2F",
      strokeWidth: "13",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })));
  }
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Ticlio en bicicleta (cine 3D)',
    etapasDe: 4,
    etapaPre: 'ETAPA ',
    paso: 'pasto',
    accion: 2.05,
    escenas: [{
      nombre: 'gancho',
      dur: 6.71,
      vo: 'Si estás loco y algún día quieres subir a más de 4.800 metros en los Andes de Perú, mira este video.'
    }, {
      nombre: 'el abra',
      dur: 11.41,
      vo: 'El abra de Ticlio en la carretera central peruana es uno de los pasos viales más altos de América y un examen de cómo responde el cuerpo a la falta de oxígeno y al frío andino.'
    }, {
      nombre: 'etapa 1',
      dur: 12.00,
      vo: 'Etapa 1. El ascenso progresivo de Lima. Sales prácticamente al mismo nivel del mar y en pocas horas vas dejando atrás la costa para meterte en una subida constante por los Andes.'
    }, {
      nombre: 'etapa 2',
      dur: 10.43,
      vo: 'Etapa dos, la barrera de los 3.500 metros. A partir de aquí ya la cosa no se siente nada igual. El corazón late más rápido, incluso en reposo.'
    }, {
      nombre: 'etapa 3',
      dur: 8.83,
      vo: 'Etapa tres, frío seco y viento de altura. Conforme te acercas al paso, la humedad desaparece y el aire helado te irrita la garganta.'
    }, {
      nombre: 'etapa 4',
      dur: 13.35,
      vo: 'Etapa cuatro. La cima en Ticlio está a 4.818 metros sobre el nivel del mar. Un simple trote corto o apretar en una pendiente se siente como un sprint a máximo esfuerzo.'
    }, {
      nombre: 'mal de altura',
      dur: 6.18,
      vo: 'Llegando a la cima, es normal que tengas mareo, dolor de cabeza y náuseas en cuestión de minutos.'
    }, {
      nombre: 'la foto',
      dur: 7.86,
      vo: 'Una vez llegues a la cima, tienes derecho a tomarte la famosa foto con tu bicicleta en la cabeza, junto al cartel de Ticlio.'
    }, {
      nombre: 'el premio',
      dur: 5.76,
      vo: 'Todo ese esfuerzo merece un caldo de gallina, un mate de coca o un choclo con queso andino.'
    }, {
      nombre: 'pregunta',
      dur: 4.25,
      vo: 'Y tú, ¿estás tan loco para subir Ticlio? Te leo en los comentarios.'
    }],
    etapas: [[18.17, 21.90, 1, 'DESDE EL MAR', 70], [30.17, 33.62, 2, 'LOS 3.500 M', 70], [40.60, 43.58, 3, 'FRÍO SECO', 70], [49.43, 52.38, 4, 'LA CIMA', 76]],
    rotulos: [[0.05, 2.22, '¿ESTÁS *LOCO*?', 1.3], [4.68, 6.63, 'ANDES DE *PERÚ*', 1.15], [6.80, 9.82, 'CARRETERA *CENTRAL*', 0.95], [9.98, 12.97, 'DE LOS MÁS *ALTOS*', 1.0], [13.13, 16.67, 'MENOS *OXÍGENO*', 1.1], [16.83, 18.04, 'FRÍO *ANDINO*', 1.15], [22.03, 24.47, 'NIVEL DEL *MAR*', 1.1], [24.63, 27.12, 'ATRÁS LA *COSTA*', 1.05], [27.28, 30.04, 'SUBIDA *CONSTANTE*', 1.0], [33.78, 36.87, 'NADA ES *IGUAL*', 1.1], [37.03, 40.47, 'MÁS *PULSO*', 1.2], [43.73, 46.82, 'AIRE *SECO*', 1.2], [46.98, 49.30, 'IRRITA LA *GARGANTA*', 0.95], [56.93, 58.22, 'UN *TROTE*', 1.25], [58.38, 59.57, 'UNA *PENDIENTE*', 1.1], [59.73, 62.65, '¡COMO UN *SPRINT*!', 1.05], [62.81, 64.87, '*MAREO*', 1.4], [65.03, 66.97, 'DOLOR DE *CABEZA*', 1.05], [67.13, 68.83, '*NÁUSEAS*', 1.35], [69.0, 71.37, '¡*LLEGASTE*!', 1.3], [71.53, 73.62, 'LA FAMOSA *FOTO*', 1.05], [76.85, 78.04, 'TU *PREMIO*', 1.3], [78.20, 79.30, 'CALDO DE *GALLINA*', 1.0], [79.46, 80.42, 'MATE DE *COCA*', 1.1], [80.58, 82.45, 'CHOCLO CON *QUESO*', 1.0], [82.63, 85.38, '¿ESTÁS TAN *LOCO*?', 1.1]],
    fichas: [[65.2, 68.83, 'SI EMPEORA, BAJA', 'rojo']],
    contadores: [{
      de: 0,
      a: 4800,
      unidad: 'M',
      dec: 0,
      cuando: 2.38,
      corre: [2.40, 3.9],
      hasta: 4.52,
      y: 1240,
      px: 190
    }, {
      de: 3500,
      a: 4818,
      unidad: 'M',
      dec: 0,
      cuando: 52.6,
      corre: [52.7, 54.6],
      hasta: 56.75,
      y: 1240,
      px: 190
    }],
    claves: {
      loco: 'rojo',
      '4.800': 'amarillo',
      andes: 'amarillo',
      'perú': 'amarillo',
      ticlio: 'amarillo',
      central: 'amarillo',
      altos: 'amarillo',
      'oxígeno': 'rojo',
      'frío': 'rojo',
      lima: 'amarillo',
      mar: 'amarillo',
      costa: 'amarillo',
      subida: 'rojo',
      '3.500': 'amarillo',
      'corazón': 'rojo',
      'rápido': 'rojo',
      reposo: 'amarillo',
      viento: 'amarillo',
      humedad: 'amarillo',
      helado: 'rojo',
      garganta: 'rojo',
      cima: 'verde',
      '4.818': 'amarillo',
      trote: 'amarillo',
      sprint: 'rojo',
      esfuerzo: 'rojo',
      mareo: 'rojo',
      dolor: 'rojo',
      'náuseas': 'rojo',
      foto: 'amarillo',
      bicicleta: 'amarillo',
      caldo: 'amarillo',
      mate: 'verde',
      choclo: 'amarillo',
      queso: 'amarillo',
      comentarios: 'amarillo'
    },
    capas: pulso,
    suena: [['whoosh', 0.02, 0.4], ['rueda', 0.1, 0.5], ['jadeo', 0.4, 0.3], ['viento', 0.2, 0.25], ['whoosh', 2.26, 0.42], ['viento', 2.5, 0.25], ['ding', 3.95, 0.3], ['whoosh', 4.56, 0.36], ['rueda', 4.7, 0.5], ['whoosh', 6.67, 0.34], ['pop', 6.95, 0.5], ['pop', 9.25, 0.55], ['whoosh', 9.86, 0.36], ['rueda', 10.0, 0.5], ['bocina', 11.6, 0.2], ['whoosh', 13.01, 0.32], ['jadeo', 13.3, 0.4], ['jadeo', 15.0, 0.4], ['whoosh', 16.71, 0.34], ['viento', 16.8, 0.35], ['whoosh', 18.08, 0.38], ['ola', 18.3, 0.35], ['rueda', 18.4, 0.5], ['whoosh', 21.91, 0.34], ['ola', 22.4, 0.3], ['whoosh', 24.51, 0.34], ['rueda', 24.7, 0.5], ['whoosh', 27.16, 0.36], ['viento', 27.4, 0.2], ['whoosh', 30.08, 0.38], ['viento', 30.2, 0.25], ['rueda', 30.4, 0.4], ['whoosh', 33.66, 0.36], ['jadeo', 33.9, 0.4], ['jadeo', 35.4, 0.4], ['whoosh', 36.91, 0.32], ['whoosh', 40.51, 0.4], ['viento', 40.6, 0.5], ['whoosh', 43.61, 0.36], ['rueda', 43.8, 0.4], ['whoosh', 46.86, 0.34], ['jadeo', 47.6, 0.35], ['whoosh', 49.34, 0.4], ['rueda', 49.5, 0.5], ['whoosh', 52.41, 0.36], ['ding', 54.65, 0.35], ['viento', 52.8, 0.2], ['whoosh', 56.81, 0.36], ['whoosh', 58.26, 0.36], ['rueda', 58.3, 0.5], ['whoosh', 59.61, 0.34], ['jadeo', 59.8, 0.5], ['jadeo', 61.2, 0.5], ['whoosh', 62.69, 0.3], ['viento', 62.8, 0.3], ['whoosh', 64.91, 0.3], ['whoosh', 67.01, 0.3], ['whoosh', 68.87, 0.4], ['bien', 70.3, 0.3], ['whoosh', 71.41, 0.36], ['whoosh', 73.66, 0.32], ['pop', 75.05, 0.7], ['golpe', 75.08, 0.3], ['whoosh', 76.73, 0.34], ['pop', 78.14, 0.45], ['pop', 79.4, 0.45], ['pop', 80.52, 0.45], ['whoosh', 82.49, 0.34], ['pop', 85.48, 0.3]].concat([0, 1, 2, 3, 4, 5, 6].map(function (i) {
      return ['golpe', 37.05 + i / 2.1, 0.42];
    }))
  });
})(window);
