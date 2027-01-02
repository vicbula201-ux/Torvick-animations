/* GENERADO por compilar.js desde buceo-3d.jsx — no editar a mano. */
/* ============================================================
   LA CERTIFICACION DE BUCEO (diciembre de 2026) — id: buceo-3d
   En el estilo cine y con la voz de Victor. El equipo, la piscina, el arrecife, los tiburones y la luz del agua estan en cine-agua.jsx.
   Datos (padi.com, Open Water Diver): teoria, 5 sesiones en aguas confinadas y 4 inmersiones en aguas abiertas; hasta 18 m.
   A 10 m la presion es el doble que en la superficie y el aire ocupa la mitad (ley de Boyle). Sin escudos de ninguna agencia.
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
    T3 = global.THREE,
    U = [0, 1, 0],
    L0 = {
      linea: 0,
      sombra: false
    },
    CERO = function () {
      return 0;
    },
    DOS = [['L', 1], ['R', -1]];
  var AM = 0xFFC800,
    NE = 0x24262B,
    TR = 0x20242C,
    RO = 0xD9362B,
    AZ = 0x2B6FC4;
  function buzo(o) {
    o = o || {};
    return Object.assign({
      gorra: false,
      mono: TR,
      neo: RO,
      buceo: true,
      aletas: true,
      scuba: 0x343842,
      tanque: AM,
      regu: true,
      manoL: 'relajada',
      manoR: 'relajada',
      mochila: false,
      dorsal: false,
      polainas: false,
      colores: {
        camiseta: TR,
        manga: AM,
        short: TR,
        guantes: 0xF6F2EC,
        franja: AM,
        aleta: AM,
        regu: AM
      }
    }, o);
  }
  var TB = buzo(),
    INS = buzo({
      neo: 0x1F2A44,
      tanque: 0xC9CED4,
      scuba: 0x1F4E9E,
      colores: {
        camiseta: 0x1F2A44,
        manga: 0x1F4E9E,
        short: 0x1F2A44,
        guantes: 0xE8B48C,
        franja: 0xF4F1EA,
        aleta: AZ,
        regu: AZ
      }
    }),
    BUD = buzo({
      neo: 0x2A3A34,
      tanque: 0xE07A2B,
      scuba: 0x33383A,
      colores: {
        camiseta: 0x2A3A34,
        manga: 0x16A06A,
        short: 0x2A3A34,
        guantes: 0xC98A5E,
        franja: 0x16A06A,
        aleta: 0x16A06A,
        regu: 0x16A06A
      }
    });
  // en seco: el traje sin el equipo y con su gorra
  var SECO = buzo({
      gorra: true,
      neo: false,
      buceo: false,
      aletas: false,
      scuba: false,
      tanque: false,
      regu: false,
      fino: true
    }),
    PROFE = {
      gorra: false,
      pelo: 0x3A2A1E,
      largos: true,
      mochila: false,
      dorsal: false,
      polainas: false,
      manoL: 'senala',
      manoR: 'relajada',
      colores: {
        camiseta: 0x1F4E9E,
        ribete: 0xF4F1EA,
        pantalon: 0x3A3F48
      }
    },
    ALUM = {
      gorra: true,
      largos: true,
      mochila: false,
      dorsal: false,
      polainas: false,
      manoL: 'relajada',
      manoR: 'relajada',
      colores: {
        pantalon: 0x3A4F78
      }
    };
  var k = C.kit('buceo-3d', TB),
    Z = k.Z,
    plano = k.plano,
    voz = k.voz;
  function de(m, o) {
    return Object.assign({}, m, o);
  }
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
    OH = function (t) {
      return {
        boca: 'o',
        cejas: -0.3,
        alza: 0.8,
        parpado: 0
      };
    },
    OJO = function (t) {
      return {
        boca: 'seria',
        cejas: -0.1,
        alza: 0.35,
        parpado: 0.8 * C.parpado(t, 0.1)
      };
    };

  /* ---------------- los lugares ---------------- */
  function altoR(x, z) {
    var d = Math.max(0, Math.abs(x + 0.5 * Math.sin(z * 0.22)) - 2.1);
    return -7.6 + 0.35 * C.fbm(x / 3 + 2, z / 3, 2) + 3.6 * suave(0, 5.5, d) * (0.55 + 0.7 * C.fbm(x / 6 + 5, z / 6 + 3, 2)) - 0.02 * Math.max(0, -z - 14) * 6;
  }
  function altoL(x, z) {
    return -5.0 + 0.6 * C.fbm(x / 4 + 8, z / 4, 3) + 0.02 * x * x * 0.6;
  }
  var EVI = function (x) {
    return Math.abs(x) < 1.25;
  };
  function jardin(ob) {
    G.arrecife(ob, 'ar1', C.siembraCoral(96, 11, -6.5, 6.5, -13, 6, EVI, 1.2), altoR);
    G.arrecife(ob, 'ar2', [[-3.6, -2.5, 'roca', 1.5, 'crema', 2], [4.2, -5.5, 'roca', 1.9, 'crema', 8], [-5.4, -9, 'roca', 2.3, 'crema', 5], [3.4, 1.8, 'roca', 1.0, 'crema', 9], [-3.0, 2.8, 'mesa', 1.0, 'teal', 3], [3.0, -2.0, 'mesa', 1.2, 'lila', 4], [-2.5, 0.2, 'cerebro', 0.75, 'sol', 6], [2.5, 3.6, 'ramas', 1.2, 'coral', 7], [-2.6, 4.6, 'abanico', 1.4, 'vino', 1], [5.5, 1.0, 'tubos', 1.5, 'sol', 3]], altoR);
  }
  var MARS = {
    alto: function () {
      return -12;
    },
    centro: [0, 0],
    rumbo: 0,
    largo: [-14, 14],
    ancho: [-14, 14],
    paso: 3,
    lejos: 1500,
    suelo: 'pasto',
    arena: 0x1A6A84,
    arena2: 0x1E7A90,
    propia: false,
    mar: {
      y: -0.75,
      olas: 0.32,
      color: 0x0E5E86,
      color2: 0x36B4C0,
      centro: [0, 0],
      largo: [-20, 20],
      ancho: [-20, 20],
      paso: 0.3,
      lejos: 2600
    }
  };
  // la luz del estilo nuevo: sol bajo de manana en el bote, aula en penumbra con la ventana encendida y agua con sombra y rayos
  LUZ.boteSol = Object.assign({}, LUZ.dia, {
    sol: [0.62, 0.36, 0.50],
    solC: 0xFFDDA6,
    solK: 1.72,
    amb: 0x86ACE4,
    ambK: 0.46,
    hor: 0xE8C8A4,
    horK: 0.46,
    reb: 0x7FA8B4,
    rebK: 0.42,
    niebla: 0xE6CFB4,
    nieblaSol: 0xFFE2AE,
    dens: 0.0014,
    cielo: {
      alto: 0x2A6FBE,
      medio: 0x7FB2DC,
      bajo: 0xF6D3A4,
      halo: 0xFFE9BE,
      nubes: 0.55,
      nube: 0xFFF1DC,
      tam: 1.5
    }
  });
  LUZ.pisC = Object.assign({}, LUZ.piscina, {
    solK: 2.05,
    amb: 0x6CC0DC,
    ambK: 0.40,
    hor: 0x3E9CBC,
    horK: 0.36,
    reb: 0x66BCCC,
    rebK: 0.36,
    niebla: 0x1F87A8,
    nieblaSol: 0x8FE6F0,
    dens: 0.058,
    rayos: 0.55,
    causticas: {
      k: 1.15,
      e: 0.46,
      y: 0
    }
  });
  LUZ.marC = Object.assign({}, LUZ.arrecife, {
    solK: 2.0,
    amb: 0x5CB4DC,
    ambK: 0.46,
    hor: 0x3A8CB8,
    horK: 0.42,
    reb: 0x5A9AA4,
    rebK: 0.40,
    niebla: 0x0F6C9C,
    nieblaSol: 0x62D0E0,
    dens: 0.044,
    rayos: 1.15,
    causticas: {
      k: 1.05,
      e: 0.36,
      y: 0
    }
  });
  LUZ.azulC = Object.assign({}, LUZ.azulHondo, {
    solK: 1.95,
    amb: 0x4E9CD4,
    ambK: 0.44,
    hor: 0x2C78B0,
    horK: 0.38,
    reb: 0x205E90,
    rebK: 0.34,
    niebla: 0x0A4E82,
    nieblaSol: 0x52BCE2,
    dens: 0.046,
    rayos: 1.5,
    causticas: {
      k: 0.85,
      e: 0.34,
      y: 0
    },
    cielo: Object.assign({}, LUZ.azulHondo.cielo, {
      bajo: 0x115E94,
      medio: 0x115E94
    })
  });
  LUZ.lagoC = Object.assign({}, LUZ.lago, {
    solK: 1.9,
    ambK: 0.46,
    horK: 0.42,
    rebK: 0.36,
    niebla: 0x2C6850,
    dens: 0.10,
    rayos: 0.95,
    causticas: {
      k: 0.85,
      e: 0.36,
      y: 0
    }
  });
  LUZ.aulaC = Object.assign({}, LUZ.casa, {
    solC: 0xFFE2B4,
    solK: 2.3,
    amb: 0xB4C8DE,
    ambK: 0.82,
    hor: 0xEADCC6,
    horK: 0.80,
    reb: 0xD8BE98,
    rebK: 0.62
  });
  LUZ.aulaAgua = Object.assign({}, LUZ.casa, {
    sol: [-0.25, 0.90, 0.36],
    solC: 0xE8FFF8,
    solK: 1.7,
    amb: 0x6CB8D8,
    ambK: 0.50,
    hor: 0x4C9CBC,
    horK: 0.45,
    reb: 0x5CB4C4,
    niebla: 0x1F7EA4,
    nieblaSol: 0x86DCE6,
    dens: 0.060,
    rayos: 0.6,
    causticas: {
      k: 0.9,
      e: 0.55,
      y: 3.4
    }
  });
  function aula(ob, u) {
    G.cuarto(ob, {
      id: 'au',
      w: 8,
      d: 7.6,
      h: 3.1,
      muro: 0xEDF3F1,
      zoca: 0x3E93C6,
      piso: 0xD6BE98,
      vent: false
    });
    pon(ob, 'au-piz', function () {
      return C.juntar([P.caja(2.9, 1.42, 0.04, 0xFAFAF6, 12, [0, 1.72, -3.70]), P.caja(3.0, 0.06, 0.07, 0xA9B0B6, 3, [0, 2.45, -3.69]), P.caja(3.0, 0.06, 0.12, 0xA9B0B6, 3, [0, 0.99, -3.67]), P.caja(0.06, 1.50, 0.07, 0xA9B0B6, 3, [-1.48, 1.72, -3.69]), P.caja(0.06, 1.50, 0.07, 0xA9B0B6, 3, [1.48, 1.72, -3.69]), P.caja(0.12, 0.03, 0.03, RO, 0, [0.4, 1.035, -3.62]), P.caja(0.12, 0.03, 0.03, AZ, 0, [0.62, 1.035, -3.62])]);
    }, null, {
      linea: 0.0012
    });
    // el dibujo: el mismo globo a 0, 10 y 20 metros
    pon(ob, 'au-dib', function () {
      var Q = [P.caja(2.6, 0.022, 0.006, AZ, 0, [0, 2.10, -3.677])],
        X = [-0.86, 0, 0.86],
        R = [0.235, 0.187, 0.163],
        Y = [1.80, 1.62, 1.44];
      X.forEach(function (x, i) {
        Q.push(P.cil(R[i], R[i], 0.010, RO, 0, [x, Y[i], -3.675], [90, 0, 0], 40), P.caja(0.018, 2.10 - Y[i] - R[i], 0.006, 0x14110F, 0, [x, (2.10 + Y[i] + R[i]) / 2, -3.676]));
      });
      return C.juntar(Q);
    }, null, L0);
    [['0 m', -0.86], ['10 m', 0], ['20 m', 0.86]].forEach(function (q, i) {
      C.ponSenal(ob, 'au-t' + i, C.senal('bz' + i, [[q[0], 0.62, '#14110F', '', 0.5]], 1.9, 0.72, {
        y: 0,
        postes: 0,
        fondo: '#FAFAF6',
        borde: '#FAFAF6'
      }), [q[1], 1.145, -3.672], 0, 0.27);
    });
    pon(ob, 'au-mesa', function () {
      return C.juntar([P.caja(1.9, 0.05, 0.80, 0xC89A62, 12, [-1.75, 0.76, -1.9]), P.caja(0.06, 0.74, 0.70, 0x6E4A2C, 0, [-2.62, 0.37, -1.9]), P.caja(0.06, 0.74, 0.70, 0x6E4A2C, 0, [-0.88, 0.37, -1.9]), P.caja(1.15, 0.045, 0.62, 0xD8AC72, 12, [1.10, 0.735, -0.42]), P.cil(0.022, 0.022, 0.72, NE, 3, [0.60, 0.36, -0.66], null, 12), P.cil(0.022, 0.022, 0.72, NE, 3, [1.60, 0.36, -0.66], null, 12), P.cil(0.022, 0.022, 0.72, NE, 3, [0.60, 0.36, -0.18], null, 12), P.cil(0.022, 0.022, 0.72, NE, 3, [1.60, 0.36, -0.18], null, 12)]);
    }, null, {
      linea: 0.0012
    });
    pon(ob, 'au-fondo', function () {
      var Q = [P.caja(8, 3.2, 0.10, 0xEDF3F1, 0, [0, 1.6, 3.85]), P.caja(8, 0.95, 0.03, 0x3E93C6, 0, [0, 0.475, 3.79]), P.caja(8, 0.05, 0.04, 0xF4F1EA, 0, [0, 0.97, 3.78]), P.caja(1.0, 2.15, 0.05, 0xC89A62, 12, [-2.6, 1.075, 3.77]), P.bola(0.035, 0xC9CED4, 3, [-2.2, 1.05, 3.72]), P.caja(2.5, 0.05, 0.34, 0xC89A62, 12, [1.5, 1.35, 3.62]), P.caja(2.5, 0.05, 0.34, 0xC89A62, 12, [1.5, 1.95, 3.62])],
        i,
        c = [0x2B6FC4, RO, AM, 0x16A06A, 0xF4F1EA];
      for (i = 0; i < 17; i++) Q.push(P.caja(0.05 + 0.03 * azar(i), 0.28 + 0.10 * azar(i * 3), 0.22, c[i % 5], 0, [0.42 + i * 0.105, 1.52 + 0.05 * azar(i * 3), 3.62]));
      [0.55, 0.95, 1.35].forEach(function (x, j) {
        Q.push(P.cil(0.085, 0.085, 0.42, c[j], 12, [x, 2.19, 3.62], null, 24), P.bola(0.085, c[j], 12, [x, 2.40, 3.62], [1, 0.6, 1]));
      });
      Q.push(P.caja(0.46, 0.05, 0.18, AZ, 12, [2.25, 2.02, 3.60]), P.caja(0.46, 0.05, 0.18, AM, 12, [2.25, 2.08, 3.62]));
      return C.juntar(Q);
    }, null, {
      linea: 0.0011
    });
    G.silla(ob, 'au-s', [1.10, 0, 0.32], 180, RO);
    G.equipoBuceo(ob, 'au-eq', C.Mt([-1.95, 0.785, -1.86], 24));
    pon(ob, 'au-lib', function () {
      return C.juntar([P.caja(0.215, 0.012, 0.29, 0xFBF8EE, 0, [-0.110, 0.006, 0], [0, 0, 3]), P.caja(0.215, 0.012, 0.29, 0xFBF8EE, 0, [0.110, 0.006, 0], [0, 0, -3]), P.caja(0.45, 0.006, 0.31, AZ, 0, [0, -0.004, 0])].concat([0, 1, 2, 3, 4, 5, 6].map(function (i) {
        return P.caja(0.15, 0.002, 0.007, 0x8A94A0, 0, [-0.110, 0.016, -0.10 + i * 0.030], [0, 0, 3]);
      }), [P.caja(0.14, 0.002, 0.11, 0x5CB8D8, 0, [0.110, 0.016, -0.06], [0, 0, -3])]));
    }, C.Mt([1.10, 0.762, -0.44], 180), {
      linea: 0.0011
    });
    pon(ob, 'au-afi', function () {
      return C.juntar([P.caja(0.04, 1.25, 0.90, 0x1A6AA0, 12, [3.96, 1.75, -1.6]), P.caja(0.03, 0.30, 0.90, 0xE2CFA2, 0, [3.945, 1.27, -1.6]), P.caja(0.04, 1.0, 0.72, AM, 12, [-3.96, 1.75, -0.9])]);
    }, null, {
      linea: 0.0012
    });
  }
  var S = {
    bote: {
      luz: LUZ.boteSol,
      lugar: MARS,
      obj: function (ob) {
        G.boteBuceo(ob, 'bo', C.Mt([0, 0, 0], 0));
        pon(ob, 'bo-isla', function () {
          return C.montanas({
            dist: 420,
            alto: 46,
            sem: 4,
            desde: 120,
            hasta: 250,
            tonos: [0x4E8A54, 0x86B478],
            n: 300,
            hunde: 5
          });
        }, null, L0);
        pon(ob, 'bo-isla2', function () {
          return C.montanas({
            dist: 700,
            alto: 70,
            sem: 9,
            desde: -80,
            hasta: 80,
            tonos: [0x6E9A8A, 0x9CC0B0],
            n: 300,
            hunde: 5
          });
        }, null, L0);
      }
    },
    mar: {
      luz: LUZ.marC,
      lugar: C.SITIO.bajoAgua(altoR),
      obj: jardin
    },
    azul: {
      luz: LUZ.azulC,
      lugar: C.SITIO.bajoAgua(function (x, z) {
        return altoR(x, z) - 6;
      }, {
        arena: 0xB8C8B4
      }),
      obj: function () {}
    },
    piscina: {
      luz: LUZ.pisC,
      lugar: C.SITIO.bajoAgua(function () {
        return -3.4;
      }, {
        suelo: 'pasto',
        arena: 0x9FDCE6,
        arena2: 0x9FDCE6,
        propia: false
      }),
      obj: function (ob) {
        G.piscinaHonda(ob);
      }
    },
    lago: {
      luz: LUZ.lagoC,
      lugar: C.SITIO.bajoAgua(altoL, {
        arena: 0x8A8452,
        arena2: 0x6E6C42,
        ondas: 0.2
      }),
      obj: function (ob) {
        var L = [],
          i;
        for (i = 0; i < 40; i++) {
          var l = i % 2 ? 1 : -1;
          L.push([l * (1.7 + 6 * azar(i * 1.7)), -10 + 14 * azar(i * 2.9), 1.2 + 2.2 * azar(i * 3.3), i]);
        }
        G.algas(ob, 'la-al', L, altoL);
        pon(ob, 'la-tr', function () {
          var m = new C.Malla();
          m.tubo([[-3.4, altoL(-3.4, -2.4) + 0.25, -2.4], [-1.6, altoL(-1.6, -1.6) + 0.45, -1.6], [0.6, altoL(0.6, -1.2) + 0.35, -1.0], [2.9, altoL(2.9, -0.4) + 0.75, -0.2]], function (u) {
            return 0.30 - 0.12 * u;
          }, C.colorL(0x6A5032), 0, 14);
          m.tubo([[0.2, altoL(0.2, -1.1) + 0.4, -1.1], [0.7, altoL(0.7, -1.6) + 1.3, -1.7]], function (u) {
            return 0.10 - 0.05 * u;
          }, C.colorL(0x6A5032), 0, 9);
          return m.geo();
        }, null, {
          linea: 0.0011
        });
        pon(ob, 'la-pi', function () {
          return C.piedras(C.regar(46, 7, -7, 7, -11, 5, 0.14, 0.8, function (x) {
            return Math.abs(x) < 0.7;
          }), altoL, {
            tonos: [0x6E7A5A, 0x7E8662, 0x5A644A]
          });
        }, null, {
          linea: 0.0010
        });
      }
    },
    aula: {
      luz: LUZ.aulaC,
      lugar: C.PISO0,
      obj: aula
    }
  };
  // una toma: la luz se acomoda a la camara (52 grados de costado), un contraluz despega a Tor del fondo y caen rayos
  function toma(a, b, n, s, q) {
    var L = S[s],
      agua = s !== 'bote' && s !== 'aula',
      lz = q.luz || L.luz,
      ult = null;
    if (q.lado !== false && !(s === 'aula' && q.lado == null)) lz = Object.assign({}, lz, {
      sol: q.sol ? norma(q.sol) : C.solLado(q.cam, q.lado == null ? 52 : q.lado, q.alto == null ? agua ? 58 : s === 'bote' ? 26 : 40 : q.alto)
    });
    plano(a, b, n, s, Object.assign({}, q, {
      luz: lz,
      lugar: L.lugar,
      sinSitio: true,
      sombraR: q.sombraR || (agua ? 4.5 : 3.2),
      cam: function (x, t, u, F, to) {
        ult = q.cam(x, t, u, F, to);
        return ult;
      },
      obj: function (ob, u, t, F, qq, ac) {
        L.obj(ob, u);
        if (q.obj) q.obj(ob, u, t, F, qq, ac);
      },
      luces: q.luces || function (F) {
        if (!F[0]) return [];
        if (s === 'aula' && !agua && !q.luz) return [{
          p: add(F[0].torax.o, [1.5, 1.1, 2.0]),
          alcance: 6.5,
          color: 0xFFD9A8,
          k: 5.5,
          dir: [0, -1, 0],
          cono: -1
        }, C.contraluz(F[0], ult, {
          k: 1.6,
          color: 0xBFD8FF,
          alto: 1.1
        })];
        var r = [C.contraluz(F[0], ult, {
          k: q.filo == null ? agua ? 7 : 2.6 : q.filo,
          color: agua ? 0x9FE8FF : s === 'bote' ? 0xFFD9A0 : 0xBFD8FF,
          lado: q.filoL,
          alto: 1.3
        })];
        if (s === 'azul' || s === 'mar') r.push({
          p: add(F[0].torax.o, [0.5, 0.7, 2.3]),
          alcance: 6,
          color: 0xE4F8FF,
          k: 0.75,
          dir: [0, -1, 0],
          cono: -1
        });
        return r;
      },
      polvo: function (e, u, t, F, to, v) {
        var c = ult ? ult.m : [0, 0, 0];
        if (agua && q.aire !== false) F.forEach(function (f, i) {
          C.exhala(e, u, f, {
            per: 2.9 + 0.5 * i,
            fase: q.fase != null ? q.fase + i * 1.1 : 0.4 + i * 1.3,
            n: i ? 30 : 46
          });
        });
        if (agua && s !== 'piscina') C.plancton(e, u, q.pl || [0, F[0] ? F[0].pelvis.o[1] : -3, 1]);
        if (agua && q.haces !== 0) C.rayosSol(e, v, t, {
          de: [c[0] - 1.6, -0.15, c[2] - 2.6],
          a: [c[0] + 0.5, s === 'piscina' ? -3.3 : c[1] - 3.4, c[2] - 1.4],
          abre: 3.1,
          n: 6,
          w: [0.10, 0.62],
          color: s === 'lago' ? [0.86, 0.95, 0.55] : [0.62, 0.95, 1.0],
          k: (q.haces || 1) * (s === 'piscina' ? 0.13 : 0.16),
          sem: a
        });
        if (s === 'aula' && !agua && q.haces !== 0 && !q.luz) {
          C.rayosSol(e, v, t, {
            de: [3.7, 2.9, -1.2],
            a: [0.2, 0.1, -1.6],
            abre: 1.5,
            n: 4,
            w: [0.16, 0.46],
            color: [1, 0.86, 0.60],
            k: 0.10,
            sem: 2
          });
          for (var i = 0; i < 60; i++) {
            var z = i * 2.7;
            e(((azar(z) + 0.01 * t) % 1 - 0.5) * 5, 0.4 + 2.2 * ((azar(z + 1) + 0.012 * t) % 1), (azar(z + 2) - 0.5) * 6 - 0.6, 0.0035, 0, 1, 1, 5, 1, 0.92, 0.74, 0.5);
          }
        }
        if (q.polvo) q.polvo(e, u, t, F, to, v);
      }
    }));
  }
  // la misma accion desde varias camaras
  function cams(a, b, n, s, q, L) {
    C.camaras(function (x, y, m, o) {
      toma(x, y, m, s, o);
    }, a, b, n, q, L);
  }
  var V4 = C.camViva,
    GI = C.girando;
  function cam4(a, m, b, n, f, o) {
    return function (q, t) {
      var e = o && o.lin ? q : lerp(q, suave(0, 1, q), 0.7);
      return Object.assign({
        p: add(mez(a, b, e), C.mano(t, o && o.mano || 0.02, 3)),
        m: mez(m, n, e),
        fov: f.length ? lerp(f[0], f[1], e) : f,
        libre: true,
        ap: 0.003
      }, o && o.r ? {
        rola: lerp(o.r[0], o.r[1], e)
      } : {}, o && o.x || {});
    };
  }
  function nada(o) {
    return function (u) {
      return C.buzo(u + (o.des || 0), Object.assign({
        f: 0.62,
        brazos: 'atras'
      }, o, {
        p: typeof o.p === 'function' ? o.p(u) : o.p,
        dir: typeof o.dir === 'function' ? o.dir(u) : o.dir
      }));
    };
  }
  // la mano que hace una seña adelante del pecho
  function senia(p, F0, x, n, o) {
    o = o || {};
    var F = C.esqueleto(p),
      T = F.torax,
      s = n === 'L' ? 1 : -1,
      W = function (a, b, c) {
        return norma(add(add(mul(T.X, a), mul(T.Y, b)), mul(T.Z, c)));
      },
      h = o.h || [s * 0.27, 1.42, 0.40];
    C.lleva(p, n, C.pegado(F, 'torax', h), x, {
      polo: W(s, -0.9, -0.1),
      dedos: o.dedos ? W.apply(null, o.dedos) : W(-s * 0.10, 1, 0.12),
      pulgar: o.pulgar ? W.apply(null, o.pulgar) : W(-s, 0.05, 0.1)
    });
    return p;
  }

  /* ============================================================
     1 · EL GANCHO: seis mundos en cinco segundos, cada corte en una palabra
     ============================================================ */
  // la matriz de un tiburon que va de a hacia b
  function tibM(p, d, kk, rol) {
    d = norma(d);
    var R = norma(cruz(U, d)),
      Y = C.giraV(cruz(d, R), d, (rol || 0) * C.G2R),
      X = cruz(Y, d);
    return C.Me(p, mul(X, kk), mul(Y, kk), mul(d, kk));
  }
  var SG = [];
  // 1a: el tiburon pasa pegado al lente y detras aparece Tor
  toma(0, 0.87, 'loco', 'azul', {
    modelo: de(TB, {
      fino: true,
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    cara: OH,
    fase: 2.55,
    lado: -58,
    pl: [0, -7.5, 1],
    pose: function (u) {
      var p = C.hincado(u, {
        p: [0.42, -8.55, -0.95],
        rumbo: -6
      });
      DOS.forEach(function (n) {
        p['pie' + n[0]].p = add(p['pie' + n[0]].p, [0, 0.10 + 0.05 * Math.sin(u * 3 + n[1]), 0.03]);
        p['pie' + n[0]].cab = 60;
        C.lleva(p, n[0], add(p.o, [n[1] * 0.40, 0.16 + 0.03 * Math.sin(u * 5 + n[1]), 0.24]), 1, {
          polo: [n[1], -0.6, -0.2],
          dedos: norma([n[1] * 0.35, 0.9, 0.35]),
          pulgar: norma([-n[1], 0.2, 0.2])
        });
      });
      p.o[2] -= 0.22 * suave(0, 0.5, u);
      p.torax[0] -= 6;
      p.cabeza[1] -= 16 * (1 - suave(0.25, 0.7, u));
      return p;
    },
    obj: function (ob, u) {
      G.tiburon(ob, 'tibA', tibM([-0.34 - 0.62 * u, -7.44 - 0.02 * u, 0.02 + 3.1 * u], [-0.16, -0.01, 1], 2.5, -10), u, {
        f: 7
      });
      G.tiburon(ob, 'tibB', tibM([2.6 - 0.8 * u, -6.5, -4.6], [-1, 0.02, 0.15], 2.4, 6), u, {
        fase: 2
      });
    },
    cam: V4([0.22, -7.58, 2.85], [-0.02, -7.42, 0], [0.30, -7.46, 1.75], [0.36, -7.34, -1], [60, 54], {
      r: [-7, 3],
      mano: 0.035,
      ap: 0.0022
    })
  });
  // 1b: el paso de gigante, visto desde el agua
  (function () {
    var V = function (u) {
      return [0, 0.10 + 0.95 * u - 3.9 * u * u, 1.45 + 1.7 * u];
    };
    toma(0.87, 1.59, 'el paso de gigante', 'bote', {
      modelo: TB,
      cara: OJO,
      lado: -40,
      alto: 20,
      filo: 4,
      pose: function (u) {
        return C.pasoGigante(u, {
          p: V(u),
          k: suave(-0.30, 0.16, u)
        });
      },
      polvo: function (e, u) {
        for (var i = 0; i < 26; i++) C.gotas(e, u + 0.06, 0.0 + 0.012 * i, [0.25 * (azar(i) - 0.5), 0.05, 1.5], {
          n: 3,
          v: 1.2,
          sube: 1.0,
          tam: 0.008
        });
      },
      cam: V4([2.35, -0.34, 4.35], [0.0, 0.92, 1.7], [1.95, -0.48, 4.45], [0, 0.34, 2.3], [56, 60], {
        r: [9, -4],
        mano: 0.035,
        ap: 0.0015
      })
    });
  })();
  // 1c: rompe la superficie, en camara lenta
  (function () {
    var S1 = C.lento(1.59, 0.0, 0.30, 0.46, 0.22),
      V = function (u) {
        return [0, -0.62 - 1.75 * (1 - Math.exp(-2.3 * u)) + 0.10 * u, 0];
      };
    toma(1.59, 2.55, 'entra al agua', 'azul', {
      tau: S1.tau,
      modelo: TB,
      cara: OJO,
      aire: false,
      lado: 130,
      alto: 62,
      pose: function (u) {
        var p = C.pasoGigante(u, {
          p: V(u + 0.05),
          k: lerp(0.95, 0.45, suave(0, 1.0, u))
        });
        p.cabeza[0] += 12 * suave(0.3, 0.8, u);
        return p;
      },
      obj: function (ob, u) {
        pon(ob, 'casco', function () {
          var m = new C.Malla();
          C.bulto(m, [0, 0.1, 0], 1, 3, C.colorL(0xE8E4DA), 12, {
            d: 4,
            ru: 0,
            ey: 1
          });
          var g = m.geo();
          g.scale(1.05, 0.42, 3.3);
          return g;
        }, C.Mt([-1.6, 0.05, -5.6], 28), {
          linea: 0.0012
        });
      },
      polvo: function (e, u) {
        C.zambulle(e, [0, -0.04, 0], u + 0.10, {
          n: 460,
          r: 0.95,
          baja: 2.3
        });
      },
      cam: V4([0.75, -2.75, 2.15], [0, -0.62, 0], [0.55, -2.25, 2.05], [0, -0.98, 0], [60, 56], {
        r: [12, -4],
        mano: 0.03,
        ap: 0.002
      })
    });
  })();
  // 1d: la cara, nadando hacia el lente entre los peces
  toma(2.55, 3.03, 'la cara', 'mar', {
    modelo: de(TB, {
      fino: true
    }),
    cara: function () {
      return {
        boca: 'seria',
        cejas: 0.55,
        parpado: 0
      };
    },
    fase: 2.5,
    lado: -50,
    pose: function (u) {
      var p = C.hincado(u, {
        p: [0.02, -5.72, 0.55 * u],
        rumbo: 10
      });
      p.torax[0] += 8;
      p.cabeza[0] -= 8;
      p.cabeza[1] -= 10 - 8 * suave(0, 0.4, u);
      return p;
    },
    obj: function (ob, u) {
      G.cardumen(ob, 'c1', u, {
        c: [0.9, -4.55, 0.1],
        n: 22,
        r: [1.3, 0.7, 1.3],
        tipo: 'amarillo',
        tam: 0.20,
        dir: [-1, 0.05, 0.3],
        vel: 3.0
      });
      G.cardumen(ob, 'c2', u, {
        c: [-1.2, -4.9, -2.6],
        n: 16,
        r: [1.6, 0.6, 1.2],
        tipo: 'cirujano',
        tam: 0.28,
        dir: [1, 0, 0.1],
        vel: 1.6
      });
    },
    cam: V4([0.34, -4.72, 1.22], [0.0, -4.54, 0.05], [0.22, -4.66, 1.10], [0.0, -4.53, 0.25], [48, 52], {
      r: [-6, 4],
      mano: 0.03,
      ap: 0.005
    })
  });
  // 1e: desde el fondo, a contraluz, con los tiburones dando vueltas
  toma(3.03, 3.64, 'a contraluz', 'azul', {
    modelo: TB,
    cara: OJO,
    lado: false,
    luz: Object.assign({}, LUZ.azulC, {
      sol: norma([0.06, 1, 0.05]),
      solK: 0.9,
      ambK: 0.10,
      horK: 0.08,
      rebK: 0.02,
      rayos: 1.5,
      niebla: 0x06385F,
      nieblaSol: 0x2E90B8,
      dens: 0.020
    }),
    filo: 0.01,
    haces: 1.3,
    sombraR: 7,
    reve: function () {
      return {
        contr: 0.5,
        vin: 0.75
      };
    },
    pose: function (u) {
      return C.flota(u * 1.4, {
        p: [0.05, -4.3, 0],
        rumbo: 20 + 16 * u,
        cab: 4,
        brazos: 'abre',
        patea: 1.2
      });
    },
    obj: function (ob, u) {
      G.tiburon(ob, 'k1', C.rondaTiburon(u, {
        c: [0, -4.1, 0],
        r: 1.75,
        v: 0.95,
        a: 40,
        k: 2.2
      }), u, {});
      G.tiburon(ob, 'k2', C.rondaTiburon(u, {
        c: [0, -3.9, 0],
        r: 1.9,
        v: 0.85,
        a: 165,
        k: 2.4
      }), u, {
        fase: 2
      });
      G.tiburon(ob, 'k3', C.rondaTiburon(u, {
        c: [0, -3.0, 0],
        r: 2.1,
        v: 0.75,
        a: 285,
        k: 2.3
      }), u, {
        fase: 4
      });
    },
    cam: V4([0.4, -9.3, 0.75], [0, -4.0, 0], [0.15, -8.2, 0.45], [0, -4.0, 0], [60, 58], {
      r: [-22, 8],
      mano: 0.03,
      ap: 0.001
    })
  });
  // 1f: le señala al que mira
  toma(3.64, 4.71, 'mira este video', 'mar', {
    modelo: de(TB, {
      fino: true,
      manoR: 'senala'
    }),
    cara: function (t) {
      return {
        boca: 'seria',
        cejas: 0.35,
        parpado: 0
      };
    },
    fase: 2.2,
    pose: function (u) {
      var p = C.hincado(u, {
          p: [0.0, -5.65, 0.16 * suave(0, 0.4, u)],
          rumbo: 8
        }),
        x = suave(-0.05, 0.24, u),
        e = x + 0.08 * Math.sin(Math.PI * suave(0.02, 0.46, u));
      DOS.forEach(function (n) {
        p['pie' + n[0]].p = add(p['pie' + n[0]].p, [0, 0.10, 0.03]);
        p['pie' + n[0]].cab = 60;
      });
      p.torax[1] += 10 * e;
      p.pelvis[1] += 8 * e;
      p.cabeza[1] -= 20 * e;
      C.lleva(p, 'L', add(p.o, [0.36, 0.10, 0.20]), 1, {
        polo: [0.9, -0.5, -0.4],
        dedos: norma([0.2, 0.1, 1]),
        pulgar: [-0.6, 0.7, 0]
      });
      return C.senalaCamara(p, e, [0.20, -4.42, 2.2], {
        largo: 0.50
      });
    },
    obj: function (ob, u) {
      G.cardumen(ob, 'm1', u, {
        c: [-1.5, -4.5, -2.4],
        n: 34,
        r: [1.6, 1.2, 1.4],
        tipo: 'plata',
        tam: 0.24,
        v: 0.14
      });
      G.cardumen(ob, 'm2', u, {
        c: [1.7, -5.3, -1.6],
        n: 14,
        r: [1.0, 0.6, 1.2],
        tipo: 'sargento',
        tam: 0.24,
        dir: [-0.6, 0, 1],
        vel: 0.9
      });
    },
    cam: V4([0.34, -4.62, 2.25], [0, -4.62, 0.1], [0.20, -4.56, 1.80], [-0.02, -4.60, 0.1], [54, 50], {
      r: [-5, 2]
    })
  });

  /* ============================================================
     2 · LA CERTIFICACION Y SUS TRES FASES
     ============================================================ */
  var CARNE = 0.002; // del pellizco al centro de la tarjeta
  cams(4.71, 7.91, 'la certificacion', 'bote', {
    modelo: de(SECO, {
      manoR: 'hoja'
    }),
    cara: function (t) {
      return k.boca(t, {
        cejas: -0.05,
        alza: 0.2,
        feliz: true
      });
    },
    pose: function (u) {
      var p = C.parado(u, {
          p: [0, 0, -0.55],
          rumbo: 0,
          ancho: 0.14,
          suelo: CERO
        }),
        x = suave(0.30, 0.95, u);
      C.toma3(p, 'R', 'hoja', {
        en: [lerp(-0.28, -0.31, x), lerp(1.02, 1.40, x) + 0.010 * Math.sin(u * 2.2), lerp(-0.30, -0.27, x)],
        eje: norma([0.14, 1, -0.04]),
        cara: norma([0.10, 0.06, 1])
      }, 1, {
        polo: [-0.45, -1, -0.2]
      });
      p.cabeza[1] += 5 * Math.sin(u * 1.6) - 9 * suave(2.2, 2.6, u);
      p.cabeza[0] += 5 * suave(2.2, 2.6, u);
      return p;
    },
    obj: function (ob, u, t, F) {
      G.carne(ob, 'carne', C.matrizEn(C.enMano(F[0], 'R', 'hoja'), [0.045, CARNE, 0.0012], 0, 0, 10));
    },
    cam: V4([1.95, 0.25, 2.9], [0, 1.02, -0.6], [1.05, 0.95, 2.05], [-0.05, 1.18, -0.6], [54, 50], {
      r: [7, -1]
    })
  }, [[5.91, V4([0.52, 1.36, 1.25], [-0.06, 1.42, -0.5], [0.10, 1.47, 0.92], [-0.08, 1.46, -0.5], 46, {
    r: [-4, 1]
  }), {}], [7.04, V4([-0.62, 1.44, 0.42], [-0.27, 1.445, -0.27], [-0.48, 1.47, 0.26], [-0.265, 1.45, -0.27], [40, 36], {
    r: [5, 0],
    ap: 0.006,
    mano: 0.010
  }), {
    lado: 70
  }]]);
  toma(7.91, 9.32, 'open water', 'bote', {
    figs: [{
      modelo: de(TB, {
        manoR: 'ok'
      }),
      cara: BIEN,
      pose: function (u) {
        var p = C.parado(u, {
          p: [0, 0.02, -0.4],
          rumbo: 6,
          ancho: 0.17,
          abre: 14,
          suelo: function () {
            return 0.02;
          }
        });
        return senia(p, null, suave(0.15, 0.6, u), 'R', {
          h: [-0.30, 1.40, 0.36]
        });
      }
    }, {
      modelo: de(INS, {
        lejos: true,
        regu: false
      }),
      cara: BIEN,
      pose: function (u) {
        return C.parado(u + 1, {
          p: [0.98, 0.02, -2.5],
          rumbo: -10,
          ancho: 0.16,
          suelo: function () {
            return 0.02;
          }
        });
      }
    }],
    cam: V4([1.35, 0.35, 2.55], [0, 1.05, -0.4], [0.45, 0.85, 2.05], [-0.04, 1.28, -0.4], [56, 50], {
      r: [-8, 2]
    })
  });
  cams(9.32, 11.02, 'tres fases', 'piscina', {
    modelo: de(TB, {
      manoR: 'tres',
      fino: true
    }),
    cara: BIEN,
    fase: 1.6,
    pose: function (u) {
      var p = C.hincado(u, {
        p: [0, -3, 0],
        rumbo: 0
      });
      return senia(p, null, suave(0.35, 0.80, u), 'R', {
        h: [-0.25, 1.46, 0.42]
      });
    },
    cam: V4([2.1, -2.75, 2.9], [0, -2.15, 0], [1.3, -2.55, 2.5], [-0.02, -2.0, 0], [58, 54], {
      r: [8, 0]
    })
  }, [[10.10, V4([-0.10, -1.72, 1.55], [-0.10, -1.72, 0], [-0.24, -1.72, 1.28], [-0.12, -1.70, 0], [46, 44], {
    r: [-3, 2]
  }), {}]]);

  /* ============================================================
     3 · ETAPA 1: TEORIA
     ============================================================ */
  function alumno(u, o) {
    o = o || {};
    var p = C.sentadoEn(u, {
      p: [1.10, 0.45, 0.32],
      rumbo: 180,
      pies: 0.40,
      abre: 0.12,
      recuesta: 0
    });
    p.torax[0] += 8;
    p.cabeza[0] += o.lee == null ? 20 : o.lee;
    C.lleva(p, 'L', [0.93, 0.80, -0.20], 1, {
      polo: [-1, -0.2, 0.5],
      dedos: norma([0.25, -0.1, -1]),
      pulgar: [1, 0.2, 0.1]
    });
    C.lleva(p, 'R', [1.32, 0.80, -0.22], 1, {
      polo: [1, -0.2, 0.5],
      dedos: norma([-0.25, -0.1, -1]),
      pulgar: [-1, 0.2, 0.1]
    });
    return p;
  }
  // de pie a la izquierda del dibujo: el brazo izquierdo estirado hacia el globo de 10 m, y la cabeza va del tablero al alumno
  function profe(T, x) {
    var p = C.parado(T, {
        p: [-1.42, 0, -3.10],
        rumbo: 40,
        ancho: 0.15,
        suelo: CERO
      }),
      w = 0.5 + 0.5 * Math.sin(T * 1.3),
      F,
      h,
      d;
    p.torax[1] += 6;
    p.cabeza[1] += lerp(-8, 26, w);
    F = C.esqueleto(p);
    h = F.brazoL.o;
    d = norma(sub([lerp(-0.86, 0.05, x), 1.70 + 0.03 * Math.sin(T * 2.4), -3.50], h));
    C.lleva(p, 'L', add(h, mul(d, 0.47)), 1, {
      polo: [0.2, -1, 0.35],
      dedos: d,
      pulgar: norma([-0.2, 0.9, 0.5])
    });
    C.lleva(p, 'R', add(p.o, [-0.16, 0.16, 0.36]), 1, {
      polo: [-1, -0.5, -0.4],
      dedos: norma([0.45, 0.25, 0.85]),
      pulgar: [0.3, 0.9, 0]
    });
    return p;
  }
  cams(11.02, 13.71, 'la teoria', 'aula', {
    sombraR: 4.6,
    sombra: function () {
      return [0, 0, -1.4, 4.6];
    },
    figs: [{
      modelo: ALUM,
      cara: SER,
      pose: function (u) {
        return alumno(u, {
          lee: lerp(18, -6, suave(0.9, 1.5, u))
        });
      }
    }, {
      modelo: de(PROFE, {}),
      cara: function (t) {
        return {
          boca: 'abierta',
          abre: 0.2 + 0.18 * Math.sin(t * 9),
          cejas: 0.1,
          parpado: C.parpado(t, 0.4)
        };
      },
      pose: function (u) {
        return profe(u, suave(1.0, 1.9, u));
      }
    }],
    cam: V4([3.0, 2.35, 2.55], [0.25, 1.10, -2.0], [2.35, 1.75, 1.85], [0.20, 1.24, -2.2], [60, 54], {
      r: [-5, 0]
    })
  }, [[12.11, V4([0.55, 1.28, -1.20], [-0.85, 1.50, -3.3], [0.25, 1.40, -1.35], [-0.90, 1.52, -3.3], [56, 50], {
    r: [4, -1]
  }), {}]]);
  toma(13.71, 14.59, 'el equipo', 'aula', {
    figs: [{
      modelo: de(PROFE, {
        manoL: 'relajada',
        manoR: 'senala'
      }),
      cara: BIEN,
      pose: function (u) {
        var p = C.parado(u, {
            p: [-1.28, 0, -2.62],
            rumbo: -8,
            ancho: 0.15,
            suelo: CERO
          }),
          x = suave(-0.1, 0.4, u);
        p.torax[0] += 10;
        p.cabeza[0] += 14;
        p.cabeza[1] -= 16;
        var h = C.esqueleto(p).brazoR.o,
          d = norma(sub([-1.93, 1.18 + 0.02 * Math.sin(u * 5), -1.80], h));
        C.lleva(p, 'R', add(h, mul(d, 0.40)), x, {
          polo: [-0.9, -0.7, -0.3],
          dedos: d,
          pulgar: norma([0.3, 0.9, 0.2])
        });
        return p;
      }
    }],
    cam: V4([-0.55, 1.05, 0.55], [-1.60, 1.26, -2.0], [-0.95, 1.20, 0.10], [-1.66, 1.24, -2.0], [54, 48], {
      r: [6, -1]
    })
  });
  toma(14.59, 15.64, 'con el equipo puesto', 'aula', {
    figs: [{
      modelo: de(TB, {
        aletas: false,
        botas: true,
        fino: true,
        manoR: 'agarra',
        colores: Object.assign({}, TB.colores, {
          bota: 0x24262B
        })
      }),
      cara: function () {
        return {
          boca: 'sonrisa',
          cejas: 0.1,
          parpado: 0
        };
      },
      pose: function (u) {
        var p = C.parado(u, {
            p: [-0.55, 0, -1.55],
            rumbo: 12,
            ancho: 0.16,
            suelo: CERO
          }),
          x = suave(-0.2, 0.25, u),
          F,
          T;
        p.torax[1] -= 10 * suave(0.1, 0.9, u);
        p.cabeza[1] += 8;
        F = C.esqueleto(p);
        T = F.torax;
        C.lleva(p, 'R', C.pegado(F, 'cabeza', [-0.105, 1.535, 0.205]), x, {
          polo: norma(add(mul(T.X, -1), [0, -1.1, 0])),
          dedos: norma(add(mul(T.X, 0.90), add([0, 0.20, 0], mul(T.Z, 0.20)))),
          pulgar: norma(add(mul(T.X, -0.2), [0, 1, 0]))
        });
        return p;
      }
    }],
    cam: V4([0.45, 1.02, 0.35], [-0.55, 1.26, -1.55], [0.05, 1.34, -0.25], [-0.56, 1.44, -1.55], [52, 48], {
      r: [-6, 2]
    })
  });
  // el globo que se encoge al bajar
  (function () {
    var prof = function (u) {
        return 20 * suave(0.15, 2.1, u);
      },
      vol = function (u) {
        return 1 / (1 + prof(u) / 10);
      };
    cams(15.64, 18.02, 'la presion', 'azul', {
      modelo: de(TB, {
        manoR: 'abierta',
        manoL: 'relajada'
      }),
      cara: OJO,
      fase: 1.2,
      pl: [0, -5, 0],
      pose: function (u) {
        var p = C.hincado(u, {
          p: [-0.42, -5.6, 0],
          rumbo: 14
        });
        DOS.forEach(function (n) {
          p['pie' + n[0]].p = add(p['pie' + n[0]].p, [0, 0.12, 0.02]);
          p['pie' + n[0]].cab = 60;
        });
        C.lleva(p, 'R', [-0.40, -4.86 + 0.02 * Math.sin(u * 2), 0.42], 1, {
          polo: [-1, -0.7, 0],
          dedos: norma([0.75, 0.12, 0.45]),
          pulgar: norma([-0.45, 0.35, 0.8])
        });
        C.lleva(p, 'L', [0.40, -4.86 + 0.02 * Math.sin(u * 2), 0.42], 1, {
          polo: [1, -0.7, 0],
          dedos: norma([-0.75, 0.12, 0.45]),
          pulgar: norma([0.45, 0.35, 0.8])
        });
        p.cabeza[0] += 10;
        return p;
      },
      obj: function (ob, u) {
        var pg = [0.20, -4.40 + 0.02 * Math.sin(u * 2), 0.46];
        G.globoPres(ob, 'gl', pg, vol(u), 0.29);
        pon(ob, 'gl-marca', function () {
          var m = new C.Malla(),
            i,
            r = 0.315;
          for (i = 0; i < 24; i++) {
            var a = i / 24 * Math.PI * 2,
              b = a + 0.16;
            m.tubo([[Math.cos(a) * r, Math.sin(a) * r * 1.12, 0], [Math.cos((a + b) / 2) * r, Math.sin((a + b) / 2) * r * 1.12, 0], [Math.cos(b) * r, Math.sin(b) * r * 1.12, 0]], 0.0065, C.tonoL(0xFFFFFF, 0.7), 7, 6);
          }
          return m.geo();
        }, C.Mt(pg, 8), L0);
      },
      polvo: function (e, u) {
        for (var i = 0; i < 70; i++) {
          var s = i * 2.3,
            y = (azar(s) * 6 + u * 4.4 * (0.6 + 0.6 * suave(0, 0.4, u))) % 6 - 3;
          e((azar(s + 1) - 0.5) * 5, -5 + y, (azar(s + 2) - 0.5) * 3, 0.0055, 0, 1, 1, 5, 0.85, 0.97, 1, 0.5);
        }
      },
      cam: V4([0.95, -4.95, 2.95], [-0.02, -4.66, 0.1], [0.45, -4.72, 2.55], [-0.02, -4.60, 0.2], [52, 48], {
        r: [7, -2]
      })
    }, [[16.99, V4([-1.25, -5.25, 2.55], [-0.14, -4.52, 0.2], [-0.95, -5.05, 2.45], [-0.14, -4.54, 0.2], [54, 51], {
      r: [-8, 2]
    }), {
      lado: -50
    }]]);
  })();
  cams(18.02, 20.48, 'las senas', 'piscina', {
    fase: 2.0,
    figs: [{
      modelo: de(TB, {
        manoR: 'ok',
        fino: true
      }),
      cara: BIEN,
      pose: function (u) {
        var p = C.hincado(u, {
          p: [-0.42, -3, 0.10],
          rumbo: 34
        });
        return senia(p, null, suave(0.85, 1.25, u), 'R', {
          h: [-0.27, 1.44, 0.42]
        });
      }
    }, {
      modelo: de(INS, {
        manoR: 'ok'
      }),
      cara: BIEN,
      pose: function (u) {
        var p = C.hincado(u, {
          p: [0.72, -3, -0.30],
          rumbo: -32,
          fase: 1
        });
        return senia(p, null, suave(-0.1, 0.35, u), 'R', {
          h: [-0.27, 1.44, 0.42]
        });
      }
    }],
    cam: V4([0.55, -2.55, 3.5], [0.14, -2.0, 0], [0.25, -2.25, 2.9], [0.10, -1.92, 0], [54, 50], {
      r: [-6, 2]
    })
  }, [[19.16, V4([0.62, -1.62, 1.20], [-0.42, -1.64, 0.12], [0.42, -1.58, 1.02], [-0.44, -1.62, 0.14], [46, 42], {
    r: [4, -2]
  }), {
    lado: -52
  }]]);

  /* ============================================================
     4 · ETAPA 2: LA PISCINA
     ============================================================ */
  function clase(o) {
    return [{
      modelo: de(TB, o && o.tor || {}),
      cara: SER,
      pose: o && o.pt || function (u) {
        return C.hincado(u, {
          p: [-0.05, -3, 0.0],
          rumbo: 180
        });
      }
    }, {
      modelo: de(INS, o && o.ins || {}),
      cara: SER,
      pose: o && o.pi || function (u) {
        return C.hincado(u, {
          p: [0, -3, -2.1],
          rumbo: 0,
          fase: 1
        });
      }
    }, {
      modelo: de(BUD, {
        lejos: true
      }),
      cara: SER,
      pose: function (u) {
        return C.hincado(u, {
          p: [1.15, -3, -0.55],
          rumbo: 208,
          fase: 2
        });
      }
    }];
  }
  cams(20.48, 23.96, 'la piscina', 'piscina', {
    fase: 1.4,
    sombraR: 5.5,
    figs: [{
      modelo: TB,
      cara: SER,
      pose: function (u) {
        return C.hincado(u, {
          p: [-1.05, -3, -0.4],
          rumbo: 48
        });
      }
    }, {
      modelo: de(INS, {
        manoR: 'ok'
      }),
      cara: SER,
      pose: function (u) {
        var p = C.hincado(u, {
          p: [0.10, -3, -1.5],
          rumbo: 4,
          fase: 1
        });
        return senia(p, null, suave(1.3, 1.8, u), 'R', {
          h: [-0.27, 1.44, 0.42]
        });
      }
    }, {
      modelo: de(BUD, {
        lejos: true
      }),
      cara: SER,
      pose: function (u) {
        return C.hincado(u, {
          p: [1.20, -3, -0.35],
          rumbo: -46,
          fase: 2
        });
      }
    }],
    cam: V4([0.75, -0.22, 2.35], [0.05, -2.35, -0.95], [-0.35, -0.28, 2.05], [0.05, -2.3, -0.95], [74, 70], {
      r: [-9, 4]
    })
  }, [[21.50, V4([2.7, -2.70, 3.6], [0, -2.05, -0.6], [1.4, -2.55, 3.3], [0, -2.0, -0.6], [56, 54], {
    r: [7, 0]
  }), {}], [22.94, V4([-1.9, -1.55, 0.95], [0.10, -1.85, -1.3], [-1.55, -1.60, 0.55], [0.12, -1.80, -1.4], [50, 46], {
    r: [-4, 2]
  }), {
    lado: -50
  }]]);
  cams(23.96, 26.18, 'cinco sesiones', 'piscina', {
    fase: 0.8,
    figs: [{
      modelo: TB,
      cara: SER,
      pose: function (u) {
        return C.flota(u, {
          p: [-0.55, -1.75, 0.35],
          rumbo: 62,
          cab: -2
        });
      }
    }, {
      modelo: de(INS, {
        manoR: 'abierta'
      }),
      cara: BIEN,
      pose: function (u) {
        var p = C.flota(u, {
          p: [0.85, -1.55, -0.55],
          rumbo: -52,
          cab: 16,
          fase: 1.4,
          brazos: 'juntos'
        });
        return p;
      }
    }],
    cam: V4([2.3, -2.75, 2.5], [0.1, -1.80, 0], [1.2, -2.45, 3.1], [0.12, -1.74, 0], [56, 52], {
      r: [-9, 3]
    })
  }, [[25.01, V4([1.15, -2.05, 1.85], [-0.34, -1.52, 0.45], [0.70, -1.88, 1.80], [-0.28, -1.50, 0.45], [48, 46], {
    r: [5, -2]
  }), {
    lado: -50
  }]]);
  // compartir el aire: el segundo regulador va de una mano a la boca del otro
  cams(26.18, 28.62, 'compartir aire', 'piscina', {
    fase: 2.1,
    figs: [{
      modelo: de(TB, {
        manoR: 'agarra'
      }),
      cara: SER,
      pose: function (u) {
        var p = C.hincado(u, {
            p: [-0.50, -3, 0],
            rumbo: 78
          }),
          x = suave(0.05, 0.85, u);
        C.lleva(p, 'R', mez([-0.26, -2.05, 0.30], [0.135, -1.770, 0.075], x), 1, {
          polo: [-0.2, -1, 0.7],
          dedos: norma([0.95, 0.15, -0.15]),
          pulgar: norma([-0.1, 0.95, 0.25])
        });
        return p;
      }
    }, {
      modelo: de(BUD, {
        regu: false,
        manoL: 'abierta'
      }),
      cara: function (t) {
        return {
          boca: 'seria',
          cejas: -0.4,
          alza: 0.5,
          parpado: C.parpado(t, 0.2)
        };
      },
      pose: function (u) {
        var p = C.hincado(u, {
            p: [0.50, -3, 0],
            rumbo: -78,
            fase: 1
          }),
          x = suave(0.5, 1.1, u);
        C.lleva(p, 'L', [0.225, -1.90, 0.150], x, {
          polo: [0.6, -1, 0.5],
          dedos: norma([-0.75, 0.60, -0.15]),
          pulgar: norma([0.5, 0.6, -0.6])
        });
        return p;
      }
    }],
    obj: function (ob, u, t, F) {
      var h = F[0].manoR,
        q = add(h.o, add(mul(h.Y, -0.085), [0.055, 0.018, 0])),
        a = C.pegado(F[0], 'torax', [-0.19, 1.20, 0.06]),
        d = sub(q, a),
        l = ve.largo ? ve.largo(d) : Math.sqrt(ve.dot(d, d));
      pon(ob, 'pulpo', function () {
        return C.juntar([P.cil(0.034, 0.036, 0.034, AM, 12, [0, 0, 0], [0, 0, 90], 26), P.cil(0.014, 0.014, 0.05, NE, 0, [0.035, 0, 0], [0, 0, 90], 14)]);
      }, C.Mt(q, 0), {
        linea: 0.0012
      });
      var Y = mul(d, 1 / l),
        X = norma(cruz(Y, [0, 0, 1])),
        M = C.Me(a, X, mul(Y, l), cruz(X, Y));
      pon(ob, 'mang', function () {
        var m = new C.Malla();
        m.tubo([[0, 0, 0], [0.05, 0.25, -0.03], [0.07, 0.55, -0.04], [0.04, 0.85, -0.02], [0, 1, 0]], 0.0095, C.colorL(AM), 0, 9);
        return m.geo();
      }, M, {
        linea: 0.0010,
        sombra: false
      });
    },
    cam: V4([0.95, -2.30, 2.9], [0, -1.92, 0], [0.45, -2.0, 2.5], [0, -1.84, 0], [52, 47], {
      r: [7, -1]
    })
  }, [[27.41, V4([-0.30, -1.62, 1.30], [0.10, -1.74, 0.05], [0.0, -1.66, 1.12], [0.14, -1.74, 0.05], [44, 40], {
    r: [-4, 2]
  }), {
    lado: -56
  }]]);
  // el agua adentro de la mascara, y como se saca
  function aguaMascara(ob, F, h) {
    if (h < 0.03) return;
    var c = F.cabeza;
    pon(ob, 'agmas', function () {
      var m = new C.Malla(),
        n = 22,
        i,
        j,
        A = [],
        w = 0.069,
        H1 = 0.068,
        f = function (x, y) {
          return 0.139 * Math.sqrt(Math.max(0, 1 - Math.pow(x / 0.110, 2) - Math.pow((y + 0.042 - 0.0) / 0.150 - 0.28, 2) * 0.6)) - 0.010;
        };
      for (j = 0; j <= 8; j++) for (i = 0; i <= n; i++) {
        var x = -w + 2 * w * i / n,
          y = H1 * j / 8,
          y2 = y + (j ? 0 : 0.010 * Math.pow(Math.abs(x) / w, 3));
        A.push(m.v([x, y2, f(x, y)], norma([x * 8, 0, 1]), C.colorL(j > 6 ? 0xA8ECF6 : 0x3FA8D8), 13, 1));
      }
      for (j = 0; j < 8; j++) for (i = 0; i < n; i++) {
        var e = j * (n + 1) + i;
        m.cuad(A[e], A[e + 1], A[e + n + 2], A[e + n + 1]);
      }
      return m.geo();
    }, C.Me(C.pegado(F, 'cabeza', [0, 1.6495, 0]), c.X, mul(c.Y, h), c.Z), L0);
  }
  (function () {
    var MC = de(TB, {
        fino: true,
        neo: RO
      }),
      ojos = function (t) {
        return {
          boca: 'seria',
          cejas: -0.7,
          alza: 0.9,
          parpado: t > 29.9 ? 0.5 * Math.abs(Math.sin(t * 9)) : 0.1
        };
      };
    toma(28.62, 30.34, 'agua en la mascara', 'piscina', {
      modelo: MC,
      cara: ojos,
      fase: 2.6,
      pose: function (u) {
        var p = C.hincado(u, {
          p: [0, -3, 0],
          rumbo: 8
        });
        p.cabeza[0] += 5;
        p.cabeza[1] += 5 * Math.sin(u * 5);
        return p;
      },
      obj: function (ob, u, t, F) {
        aguaMascara(ob, F[0], 0.86 * suave(0.35, 1.55, u) + 0.02 * Math.sin(u * 9));
      },
      cam: V4([0.62, -1.80, 1.55], [0, -1.68, 0], [0.16, -1.68, 0.98], [0, -1.655, 0], [46, 42], {
        r: [-7, 2]
      })
    });
    toma(30.34, 32.08, 'vaciarla', 'piscina', {
      modelo: de(MC, {
        manoR: 'abierta'
      }),
      cara: function (t) {
        return t < 31.35 ? {
          boca: 'seria',
          cejas: 0.4,
          parpado: 0.9
        } : BIEN(t);
      },
      aire: false,
      pose: function (u) {
        var p = C.hincado(u, {
            p: [0, -3, 0],
            rumbo: 16
          }),
          x = suave(-0.05, 0.38, u) * (1 - suave(1.15, 1.72, u));
        p.cabeza[0] -= 24 * suave(0.2, 0.7, u) * (1 - suave(1.1, 1.6, u));
        var F = C.esqueleto(p),
          c = F.cabeza;
        C.lleva(p, 'R', C.pegado(F, 'cabeza', mez([-0.250, 1.560, 0.300], [-0.060, 1.775, 0.185], x)), 1, {
          polo: [-1, -0.8, 0.2],
          dedos: norma(add(mul(c.X, 0.95), mul(c.Y, 0.25))),
          pulgar: norma(add(mul(c.Y, -0.9), mul(c.Z, 0.35)))
        });
        return p;
      },
      obj: function (ob, u, t, F) {
        aguaMascara(ob, F[0], 0.86 * (1 - suave(0.45, 1.25, u)));
      },
      polvo: function (e, u, t, F) {
        var b = C.pegado(F[0], 'cabeza', [0, 1.650, 0.125]),
          on = suave(0.40, 0.55, u) * (1 - suave(1.15, 1.5, u));
        if (on > 0) {
          C.burbujea(e, u, add(b, [0.07, 0, 0]), {
            n: 46,
            r: 0.05,
            v: 1.0,
            alto: 0.95,
            k: on,
            tam: 0.75
          });
          C.burbujea(e, u, add(b, [-0.07, 0, 0]), {
            n: 46,
            r: 0.05,
            v: 1.0,
            alto: 0.95,
            k: on,
            tam: 0.75,
            sem: 50
          });
        }
      },
      cam: V4([1.05, -2.10, 1.70], [0, -1.56, 0], [0.70, -1.95, 1.45], [0, -1.52, 0], [50, 46], {
        r: [7, -2]
      })
    });
  })();

  /* ============================================================
     5 · ETAPA 3: LA FLOTABILIDAD
     ============================================================ */
  cams(32.08, 35.17, 'control de flotabilidad', 'piscina', {
    fase: 0.9,
    modelo: TB,
    cara: SER,
    pose: function (u) {
      return C.flota(u, {
        p: [0, -1.72, 0],
        rumbo: 58,
        cab: 1,
        resp: 1.6
      });
    },
    cam: V4([-2.3, -2.85, 2.2], [0.1, -1.72, 0], [-0.9, -2.70, 2.7], [0.05, -1.72, 0], [58, 54], {
      r: [-9, 2]
    })
  }, [[33.61, V4([1.75, -1.62, 1.30], [0.32, -1.70, 0.22], [1.30, -1.70, 1.45], [0.28, -1.72, 0.20], [46, 44], {
    r: [4, -2]
  }), {
    lado: -50
  }]]);
  cams(35.17, 39.02, 'quieto', 'piscina', {
    fase: 2.3,
    modelo: de(TB, {
      fino: true,
      manoL: 'ok',
      manoR: 'ok',
      aletas: false,
      botas: true,
      colores: Object.assign({}, TB.colores, {
        bota: 0x24262B
      })
    }),
    cara: function (t) {
      return {
        boca: 'sonrisa',
        cejas: 0,
        feliz: t > 37.0,
        parpado: t > 37.0 ? 0.95 : C.parpado(t, 0.2)
      };
    },
    pose: function (u) {
      return C.buda(u, {
        p: [0, -1.72, 0],
        rumbo: 0
      });
    },
    cam: GI([3.6, -48, -2.85], [2.7, -18, -2.35], [0, -1.66, 0.05], [0, -1.58, 0.05], [54, 50], {
      r: [-8, 0]
    })
  }, [[36.49, GI([1.75, 24, -0.50], [1.55, 52, -0.42], [0, -1.50, 0.05], [0, -1.44, 0.05], [60, 57], {
    r: [-12, 8]
  }), {
    haces: 0
  }], [37.69, V4([0.42, -1.42, 1.85], [0, -1.24, 0], [0.12, -1.34, 1.45], [0, -1.12, 0], [48, 45], {
    r: [4, -1]
  }), {
    lado: -52
  }]]);
  // ni subir ni tocar el fondo: uno se va para arriba, el otro cae, y Tor sigue en el medio
  cams(39.02, 41.61, 'ni subir ni caer', 'piscina', {
    fase: 0.6,
    sombraR: 5,
    figs: [{
      modelo: TB,
      cara: BIEN,
      pose: function (u) {
        return C.flota(u, {
          p: [0, -1.62, 0],
          rumbo: 40,
          cab: 1,
          fase: 0.4
        });
      }
    }, {
      modelo: de(BUD, {
        lejos: true,
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      cara: OH,
      pose: function (u) {
        var e = suave(-0.2, 1.1, u);
        return C.flota(u * 1.8, {
          p: [-0.98, lerp(-1.9, -0.42, e * e), -0.95],
          rumbo: 16,
          cab: lerp(10, 34, e),
          brazos: 'abre',
          fase: 1,
          patea: 1.6
        });
      }
    }, {
      modelo: de(INS, {
        neo: 0x4A3A2A,
        tanque: 0x9AA2AA,
        scuba: 0x6A4A34,
        lejos: true,
        colores: {
          camiseta: 0x4A3A2A,
          manga: 0xE07A2B,
          short: 0x4A3A2A,
          guantes: 0xF0C8A0,
          franja: 0xE07A2B,
          aleta: 0xE07A2B,
          regu: 0xE07A2B
        },
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      cara: OH,
      pose: function (u) {
        var w = Math.max(0, u - 0.75),
          y = Math.max(-2.62, -1.8 - 0.9 * Math.pow(Math.max(0, w + 0.3), 1.7));
        return C.flota(u, {
          p: [1.00, y, -0.35],
          rumbo: -14,
          cab: lerp(4, -4, suave(0.6, 1.6, u)),
          brazos: 'abre',
          fase: 2,
          patea: 1.0,
          resp: y > -2.6 ? 1 : 0.1
        });
      }
    }],
    polvo: function (e, u) {
      C.burbujea(e, u, [1.0, -3, -0.35], {
        n: 40,
        r: 0.6,
        v: 0.6,
        alto: 0.6,
        k: suave(1.45, 1.6, u) * (1 - suave(1.9, 2.5, u)),
        tam: 0.8
      });
    },
    cam: V4([-0.9, -2.70, 4.4], [0, -1.55, -0.3], [-0.5, -2.45, 3.9], [0, -1.55, -0.3], [60, 56], {
      r: [-7, 2]
    })
  }, [[40.20, V4([2.1, -2.76, 2.35], [0.36, -1.84, -0.25], [1.75, -2.70, 2.55], [0.30, -1.80, -0.2], [60, 56], {
    r: [6, -2],
    hits: [1.70],
    mano: 0.025
  }), {
    lado: -50
  }]]);

  /* ============================================================
     6 · EL MAR: CUATRO INMERSIONES
     ============================================================ */
  (function () {
    var B = function (q, u) {
        return [q[0], q[1] - 0.42 * u, q[2]];
      },
      L = [[-0.42, -2.15, 0.10, 70], [0.55, -1.15, -0.20, -60], [-0.62, -3.75, -0.35, 60]];
    cams(41.61, 44.56, 'por el cabo', 'azul', {
      sombraR: 5,
      fase: 0.5,
      figs: [TB, INS, BUD].map(function (m, i) {
        return {
          modelo: de(m, {
            lejos: i > 0,
            manoR: i === 1 ? 'relajada' : 'agarra',
            manoL: i === 1 ? 'agarra' : 'relajada'
          }),
          cara: OJO,
          pose: function (u) {
            var q = L[i],
              c = B(q, u),
              p = C.hincado(u, {
                p: [c[0], c[1] - 0.5, c[2]],
                rumbo: q[3],
                fase: i * 1.3
              }),
              s = q[0] < 0 ? 1 : -1,
              n = i === 1 ? 'L' : 'R',
              w = Math.sin(u * 2.2 + i);
            DOS.forEach(function (d) {
              p['pie' + d[0]].p = add(C.sitio(c, q[3]).w(d[1] * 0.12, -0.56 + 0.05 * w * d[1], -0.36 - 0.06 * w * d[1]), [0, 0, 0]);
              p['pie' + d[0]].cab = 66;
            });
            C.lleva(p, n, [s * 0.045 + 0.02, c[1] + 0.62, -0.03], 1, {
              polo: [q[0] < 0 ? -0.5 : 0.5, -1, 0.5],
              dedos: norma([s * 0.75, 0.15, i === 1 ? 0.6 : 0.6]),
              pulgar: [0, 1, 0]
            });
            return p;
          }
        };
      }),
      obj: function (ob, u) {
        G.boya(ob, 'boya', [0, 0.05 + 0.04 * Math.sin(u * 2), 0], -13);
        G.cardumen(ob, 'cb', u, {
          c: [1.6, -5.4, -4.5],
          n: 26,
          r: [3.4, 1.0, 2.0],
          tipo: 'plata',
          tam: 0.28,
          v: 0.05
        });
      },
      cam: GI([3.9, -34, -6.1], [3.5, 4, -5.5], [0, -2.0, 0], [0, -2.6, 0], [60, 58], {
        r: [-12, 4],
        ap: 0.002
      })
    }, [[43.02, GI([1.95, 62, -2.45], [1.75, 34, -2.85], [-0.22, -2.25, 0.05], [-0.22, -2.75, 0.05], [50, 46], {
      r: [5, -2]
    }), {}]]);
  })();
  cams(44.56, 46.78, 'cuatro inmersiones', 'mar', {
    fase: 1.0,
    figs: [{
      modelo: TB,
      cara: BIEN,
      pose: nada({
        p: function (u) {
          return [-0.35, -4.7, -0.6 + 0.7 * u];
        },
        dir: [0.10, 0.02, 1],
        rol: 6
      })
    }, {
      modelo: de(INS, {
        lejos: true
      }),
      cara: OJO,
      pose: nada({
        p: function (u) {
          return [0.92, -4.15, -2.7 + 0.75 * u];
        },
        dir: [-0.05, 0, 1],
        rol: -8,
        fase: 0.4
      })
    }],
    obj: function (ob, u) {
      G.cardumen(ob, 'd1', u, {
        c: [0.3, -5.6, 0.6],
        n: 26,
        r: [1.7, 0.4, 3.4],
        tipo: 'amarillo',
        tam: 0.20,
        dir: [-0.8, 0, -1],
        vel: 1.1
      });
      G.cardumen(ob, 'd2', u, {
        c: [-2.2, -4.4, -3.4],
        n: 14,
        r: [1.4, 0.7, 1.6],
        tipo: 'rosa',
        tam: 0.22,
        v: 0.07
      });
    },
    cam: V4([1.9, -5.75, 2.5], [-0.1, -4.65, -0.4], [0.6, -5.45, 3.1], [0.0, -4.55, 0.2], [60, 56], {
      r: [11, -3]
    })
  }, [[45.60, V4([-1.55, -3.35, 2.1], [-0.1, -4.75, 0.3], [-1.15, -3.75, 2.55], [-0.05, -4.70, 0.7], [56, 52], {
    r: [-7, 2]
  }), {
    lado: -50
  }]]);
  toma(46.78, 48.46, 'o en un lago', 'lago', {
    fase: 1.7,
    modelo: TB,
    cara: SER,
    pose: nada({
      p: function (u) {
        return [0.9 - 0.75 * u, -3.0 - 0.08 * u, 0.0];
      },
      dir: [-1, -0.04, 0.42],
      rol: 10
    }),
    obj: function (ob, u) {
      G.cardumen(ob, 'l1', u, {
        c: [0.6, -3.6, -1.8],
        n: 12,
        r: [1.6, 0.4, 1.0],
        tipo: 'plata',
        tam: 0.24,
        v: 0.06,
        sem: 3
      });
    },
    cam: V4([-1.9, -3.75, 2.3], [0.35, -3.0, 0], [-1.35, -3.35, 2.2], [-0.15, -3.05, 0], [58, 54], {
      r: [-9, 3]
    })
  });
  cams(48.46, 50.63, 'el entorno real', 'mar', {
    fase: 2.2,
    figs: [{
      modelo: de(TB, {
        fino: true
      }),
      cara: function (t) {
        return {
          boca: 'sonrisa',
          feliz: false,
          cejas: -0.2,
          alza: 0.5,
          parpado: 0
        };
      },
      pose: function (u) {
        return C.flota(u, {
          p: [-0.42, -5.08, -0.10],
          rumbo: 40,
          cab: 14,
          gira: 4
        });
      }
    }],
    obj: function (ob, u) {
      G.tortuga(ob, 'tor', C.Mr([0.72 - 0.30 * u, -4.26 + 0.07 * Math.sin(u * 2), -0.75 + 0.12 * u], 10, -52, 16 + 6 * Math.sin(u * 2.1)), u);
      G.cardumen(ob, 't1', u, {
        c: [-0.4, -5.8, -2.2],
        n: 14,
        r: [1.8, 0.4, 1.4],
        tipo: 'cirujano',
        tam: 0.22,
        v: 0.06
      });
    },
    cam: V4([1.5, -5.45, 3.1], [0.15, -4.66, 0], [0.9, -5.15, 2.8], [0.10, -4.62, 0], [56, 52], {
      r: [8, -1]
    })
  }, [[49.62, V4([-1.30, -5.55, 1.75], [0.05, -4.52, -0.35], [-1.02, -5.40, 1.62], [0.02, -4.52, -0.35], [58, 54], {
    r: [-8, 2]
  }), {
    lado: -50
  }]]);

  /* ============================================================
     7 · DEL ESCRITORIO A LOS TIBURONES
     ============================================================ */
  var SUENIA = function (t) {
    return {
      boca: 'sonrisa',
      cejas: -0.2,
      alza: 0.4,
      parpado: 0.15
    };
  };
  toma(50.63, 51.74, 'el escritorio', 'aula', {
    modelo: de(ALUM, {
      fino: true
    }),
    cara: SUENIA,
    pose: function (u) {
      return alumno(u, {
        lee: lerp(10, -10, suave(0, 0.8, u))
      });
    },
    lado: -56,
    cam: V4([2.15, 1.05, -2.15], [1.10, 1.08, 0.15], [1.65, 1.22, -1.70], [1.10, 1.12, 0.15], [50, 46], {
      r: [5, 0]
    })
  });
  toma(51.74, 52.66, 'el aula se llena de mar', 'aula', {
    luz: LUZ.aulaAgua,
    desde: 1.11,
    modelo: de(ALUM, {
      fino: true
    }),
    cara: OH,
    pose: function (u) {
      return alumno(u, {
        lee: -10
      });
    },
    obj: function (ob, u) {
      G.cardumen(ob, 'a1', u, {
        c: [1.2, 1.55, -0.3],
        n: 16,
        r: [1.8, 0.35, 0.9],
        tipo: 'amarillo',
        tam: 0.20,
        dir: [1, 0, 0.1],
        vel: 1.6
      });
      G.cardumen(ob, 'a2', u, {
        c: [1.4, 1.2, 1.4],
        n: 14,
        r: [1.5, 0.6, 2.2],
        tipo: 'cirujano',
        tam: 0.26,
        dir: [-1, 0, 0.2],
        vel: 1.3,
        sem: 4
      });
    },
    polvo: function (e, u) {
      C.burbujea(e, u, [1.1, 0.3, -0.6], {
        n: 170,
        r: 1.5,
        v: 2.6,
        alto: 2.7,
        tam: 1.5,
        k: 1 - suave(1.6, 2.0, u)
      });
      C.plancton(e, u, [1, 1.4, 0], {
        r: 5
      });
    },
    lado: -56,
    cam: V4([1.65, 1.22, -1.70], [1.10, 1.12, 0.15], [1.20, 1.30, -1.25], [1.10, 1.16, 0.15], [46, 54], {
      r: [0, -7],
      entra: 0
    })
  });
  (function () {
    // cuatro tiburones que se cruzan: uno pasa por delante, otro por detras, uno arriba y el grande viene hacia la camara
    function tib(ob, i, u, a, b, k, f) {
      var p = mez(a, b, u / 3.0),
        d = norma(sub(b, a)),
        g = 0.10 * Math.sin(u * 0.9 + i),
        dd = norma([d[0] * Math.cos(g) + d[2] * Math.sin(g), d[1], d[2] * Math.cos(g) - d[0] * Math.sin(g)]),
        R = norma(cruz(U, dd)),
        Y = cruz(dd, R);
      G.tiburon(ob, 'tib' + i, C.Me(p, mul(R, k), mul(Y, k), mul(dd, k)), u, {
        fase: i * 2
      });
    }
    cams(52.66, 55.42, 'junto a tiburones', 'azul', {
      fase: 1.2,
      filo: 0.4,
      sombraR: 6,
      modelo: TB,
      cara: OJO,
      pl: [0, -7.5, 0],
      pose: function (u) {
        return C.flota(u, {
          p: [0, -7.75, 0],
          rumbo: 34 + 10 * u,
          cab: 2,
          gira: 14 * Math.sin(u * 1.4)
        });
      },
      obj: function (ob, u) {
        tib(ob, 0, u, [-2.9, -8.35, 1.25], [2.3, -8.10, 1.75], 2.0);
        tib(ob, 1, u, [2.6, -6.75, -1.5], [-2.0, -6.95, -1.3], 2.5);
        tib(ob, 2, u, [-1.7, -5.75, -4.6], [-0.55, -5.95, 1.0], 2.3);
        tib(ob, 3, u, [3.6, -8.6, -4.0], [-3.2, -8.3, -4.6], 2.6);
        G.cardumen(ob, 'pt', u, {
          c: [-1, -9.4, -5],
          n: 26,
          r: [5, 0.8, 2.5],
          tipo: 'plata',
          tam: 0.28,
          v: 0.04
        });
      },
      cam: GI([4.6, -36, -9.0], [4.0, -6, -8.5], [0, -7.3, 0], [0, -7.45, 0], [60, 56], {
        r: [-11, 3],
        ap: 0.002
      })
    }, [[53.66, GI([2.3, 48, -8.35], [2.0, 30, -7.95], [0.0, -7.62, 0.1], [0, -7.60, 0.1], [56, 52], {
      r: [8, -2],
      mano: 0.03,
      ap: 0.003
    }), {
      lado: -56
    }], [54.50, GI([0.9, 10, -3.55], [0.8, 52, -3.9], [0, -7.6, 0], [0, -7.6, 0], [62, 58], {
      r: [14, -10],
      ap: 0.001
    }), {
      haces: 0
    }]]);
    cams(55.42, 57.91, 'una completa locura', 'azul', {
      fase: 2.7,
      sombraR: 5,
      modelo: de(TB, {
        fino: true,
        manoR: 'senala'
      }),
      cara: function (t) {
        return t < 56.6 ? OH(t) : BIEN(t);
      },
      pl: [0, -7.5, 0],
      pose: function (u) {
        var p = C.hincado(u, {
          p: [0, -8.5, 0],
          rumbo: 6
        });
        DOS.forEach(function (n) {
          p['pie' + n[0]].p = add(p['pie' + n[0]].p, [0, 0.10 + 0.04 * Math.sin(u * 2.4 + n[1]), 0.03]);
          p['pie' + n[0]].cab = 62;
        });
        p.o[1] += 0.03 * Math.sin(u * 1.5);
        p.cabeza[1] += 26 * suave(0.1, 0.5, u) * (1 - suave(1.0, 1.4, u));
        return C.loco(p, u, suave(0.95, 1.4, u), {
          lejos: 0.350,
          alto: 0.085
        });
      },
      obj: function (ob, u) {
        G.tiburon(ob, 'tibA', C.Me([2.4 - 1.75 * u, -7.05 + 0.06 * Math.sin(u), -1.75], [0, 0, 2.8], [0, 2.8, 0], [-2.8, 0, 0]), u, {});
        G.tiburon(ob, 'tibB', C.rondaTiburon(u, {
          c: [0, -7.4, -4],
          r: 4.5,
          v: 0.3,
          a: 200,
          k: 2.4
        }), u, {
          fase: 2
        });
      },
      cam: V4([0.75, -7.85, 2.35], [0.05, -7.38, 0], [0.40, -7.60, 1.95], [0.0, -7.32, 0], [54, 50], {
        r: [-7, 2]
      })
    }, [[56.31, V4([-0.10, -7.22, 1.55], [-0.06, -7.22, 0], [-0.16, -7.20, 1.22], [-0.08, -7.20, 0], [46, 43], {
      r: [3, -2]
    }), {
      lado: -50
    }]]);
  })();

  /* ============================================================
     8 · LA PREGUNTA, EN EL BOTE
     ============================================================ */
  function habla(T, o) {
    o = o || {};
    var v = voz(T),
      p = C.parado(T, {
        p: [0, 0, -0.55],
        rumbo: 0,
        ancho: 0.15,
        suelo: CERO
      }),
      x = o.w == null ? 1 : o.w;
    p.cabeza[1] += 5 * Math.sin(T * 1.7 + 1);
    p.cabeza[0] += 3 * Math.sin(T * 2.3) * v;
    C.lleva(p, 'R', [-0.31 + 0.05 * Math.sin(T * 2.6) * v, 1.18 + 0.07 * v + 0.03 * Math.sin(T * 5.1) * v, -0.17], x, {
      polo: [-0.9, -0.8, -0.1],
      dedos: norma([0.1, 0.55, 1]),
      pulgar: [-0.9, 0.4, 0]
    });
    C.lleva(p, 'L', [0.30 + 0.03 * Math.sin(T * 2.1) * v, 1.10 + 0.05 * v + 0.02 * Math.sin(T * 4.3) * v, -0.17], x, {
      polo: [0.9, -0.8, -0.1],
      dedos: norma([-0.1, 0.45, 1]),
      pulgar: [0.9, 0.4, 0]
    });
    return p;
  }
  function otro(u) {
    var p = C.parado(u + 2, {
      p: [-1.0, 0.02, -3.3],
      rumbo: 26,
      ancho: 0.14,
      suelo: function () {
        return 0.02;
      }
    });
    return senia(p, null, suave(0.3, 0.8, u), 'R', {
      h: [-0.30, 1.44, 0.36]
    });
  }
  function pregunta(a, b, n, q) {
    toma(a, b, n, 'bote', {
      figs: [{
        modelo: de(SECO, {
          manoL: 'abierta',
          manoR: 'abierta'
        }),
        cara: function (t) {
          return k.boca(t, q.cara || null);
        },
        pose: function (u) {
          var T = a + u,
            p = habla(T, {
              w: suave(q.g[0], q.g[0] + 0.3, T) * (1 - suave(q.g[1], q.g[1] + 0.3, T))
            });
          return C.miraA(p, q.mira, 1);
        }
      }, {
        modelo: de(INS, {
          lejos: true,
          aletas: false,
          botas: true,
          regu: false,
          manoR: 'ok'
        }),
        cara: BIEN,
        pose: otro
      }],
      sombraR: 3.6,
      cam: q.cam
    });
  }
  // y tu: le señala al que mira y despues pregunta, cada vez mas cerca
  toma(57.91, 58.67, 'y tu', 'bote', {
    modelo: de(SECO, {
      manoR: 'senala'
    }),
    cara: function (t) {
      return k.boca(t, {
        cejas: 0.35,
        parpado: 0
      });
    },
    lado: -50,
    pose: function (u) {
      var p = C.parado(u, {
          p: [0, 0, -0.55],
          rumbo: 0,
          ancho: 0.17,
          suelo: CERO
        }),
        x = suave(-0.05, 0.22, u),
        e = x + 0.08 * Math.sin(Math.PI * suave(0.0, 0.42, u));
      p.torax[1] += 11 * e;
      p.cabeza[1] -= 11 * e;
      return C.senalaCamara(p, e, [0.30, 1.42, 1.45], {
        largo: 0.50
      });
    },
    cam: V4([0.50, 1.20, 1.75], [-0.03, 1.32, -0.55], [0.32, 1.34, 1.35], [-0.03, 1.38, -0.55], [54, 50], {
      r: [-6, 1]
    })
  });
  pregunta(58.67, 60.43, 'en que lugar', {
    mira: [0.95, 1.30, 1.45],
    g: [58.75, 60.35],
    cara: {
      cejas: 0.15
    },
    cam: V4([1.35, 1.10, 1.70], [0.04, 1.22, -0.55], [0.85, 1.25, 1.35], [0.02, 1.34, -0.55], [52, 48], {
      r: [5, 0]
    })
  });
  pregunta(60.43, 61.41, 'tu primera inmersion', {
    mira: [-0.26, 1.50, 0.85],
    g: [60.2, 61.3],
    cara: {
      cejas: 0.2
    },
    cam: V4([-0.34, 1.44, 0.95], [0.0, 1.46, -0.55], [-0.22, 1.48, 0.70], [0.0, 1.50, -0.55], [46, 43], {
      r: [-3, 1]
    })
  });
  pregunta(61.41, 62.82, 'te leo', {
    mira: [0.10, 1.54, 0.50],
    g: [61.5, 62.5],
    cara: {
      feliz: true
    },
    cam: V4([0.20, 1.50, 0.62], [0.0, 1.60, -0.55], [0.08, 1.56, 0.42], [0.0, 1.64, -0.55], [46, 43], {
      r: [2, 0]
    })
  });

  /* ---------------- los rotulos y el sonido ---------------- */
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Certificación de buceo (cine 3D)',
    etapasDe: 3,
    etapaPre: 'ETAPA ',
    paso: 'arena',
    accion: 2.04,
    escenas: [{
      nombre: 'gancho',
      dur: 4.71,
      vo: 'Si estás loco y algún día quieres bucear en mar abierto, mira este video.'
    }, {
      nombre: 'la certificación',
      dur: 6.31,
      vo: 'Para conseguir primero la certificación Open Water Diver de PADI tienes que pasar por tres fases.'
    }, {
      nombre: 'etapa 1',
      dur: 9.46,
      vo: 'Etapa uno. Teoría y fundamentos. Aprendes cómo funciona tu equipo, qué pasa con la presión al bajar y cómo comunicarte bajo el agua.'
    }, {
      nombre: 'etapa 2',
      dur: 11.60,
      vo: 'Etapa 2. Aguas confinadas en piscina. Cinco sesiones prácticas con tu instructor para dominar habilidades base. Sobre todo, qué hacer si te entra agua en la máscara.'
    }, {
      nombre: 'etapa 3',
      dur: 9.53,
      vo: 'Etapa 3, control de flotabilidad. Esta es la práctica clave para quedarte quieto a mitad de la piscina, sin subir ni tocar el fondo.'
    }, {
      nombre: 'el mar',
      dur: 9.02,
      vo: 'Una vez completas estas tres fases, ya estás listo para hacer cuatro inmersiones en mar o en lago, aplicando lo aprendido en un entorno real.'
    }, {
      nombre: 'tiburones',
      dur: 4.79,
      vo: 'Pasando de un escritorio a quedar suspendido junto a tiburones.'
    }, {
      nombre: 'la verdad',
      dur: 2.49,
      vo: 'La verdad, una completa locura.'
    }, {
      nombre: 'pregunta',
      dur: 4.91,
      vo: 'Y tú, ¿en qué lugar del mundo harías tu primera inmersión? Te leo en los comentarios.'
    }],
    etapas: [[11.07, 14.06, 1, 'TEORÍA', 60], [20.53, 23.9, 2, 'AGUAS CONFINADAS', 54], [32.13, 35.1, 3, 'FLOTABILIDAD', 58]],
    rotulos: [[0.05, 0.84, '¿ESTÁS *LOCO*?', 1.3], [1.62, 2.52, 'QUIERES *BUCEAR*', 1.15], [3.06, 3.62, 'MAR *ABIERTO*', 1.25], [5.95, 7.0, 'LA *CERTIFICACIÓN*', 1.05], [7.95, 9.28, 'OPEN WATER *DIVER*', 1.0], [9.9, 10.98, '*3* FASES', 1.5], [14.2, 15.6, 'TU *EQUIPO*', 1.35], [16.3, 17.98, 'LA *PRESIÓN*', 1.3], [18.3, 20.44, 'HABLAR CON *SEÑAS*', 1.0], [24.05, 26.12, '*5* SESIONES', 1.4], [27.4, 28.58, 'HABILIDADES *BASE*', 1.0], [29.0, 30.3, '¿*AGUA* EN LA MÁSCARA?', 0.88], [30.4, 32.04, 'MIRA ARRIBA Y *SOPLA*', 0.9], [35.4, 36.96, 'LA PRÁCTICA *CLAVE*', 0.98], [37.05, 38.98, 'QUIETO EN EL *MEDIO*', 0.95], [39.1, 41.56, 'NI *SUBIR* NI CAER', 1.0], [42.8, 44.5, 'YA ESTÁS *LISTO*', 1.15], [45.0, 46.74, '*4* INMERSIONES', 1.25], [46.95, 48.42, 'MAR O *LAGO*', 1.35], [49.3, 50.58, 'EL ENTORNO *REAL*', 1.05], [51.2, 52.62, 'DEL *ESCRITORIO*...', 1.1], [53.6, 55.38, 'A LOS *TIBURONES*', 1.1], [56.3, 57.86, 'UNA *LOCURA*', 1.3], [58.9, 61.36, '¿TU PRIMERA *INMERSIÓN*?', 0.88], [61.5, 62.76, 'TE LEO *ABAJO*', 1.2]],
    fichas: [[17.05, 17.98, 'A 10 M, LA MITAD DEL AIRE', 'amarillo'], [54.3, 55.38, 'MÁXIMO 18 M CON ESTE NIVEL', 'amarillo']],
    contadores: [{
      de: 0,
      a: 20,
      unidad: 'M',
      cuando: 15.75,
      corre: [15.79, 17.74],
      hasta: 17.98,
      y: 1240,
      px: 190
    }],
    claves: {
      loco: 'rojo',
      bucear: 'amarillo',
      mar: 'amarillo',
      abierto: 'amarillo',
      'certificación': 'amarillo',
      padi: 'amarillo',
      tres: 'amarillo',
      fases: 'amarillo',
      'teoría': 'amarillo',
      equipo: 'amarillo',
      'presión': 'rojo',
      comunicarte: 'amarillo',
      agua: 'verde',
      piscina: 'amarillo',
      cinco: 'amarillo',
      instructor: 'amarillo',
      habilidades: 'amarillo',
      'máscara': 'rojo',
      control: 'verde',
      flotabilidad: 'amarillo',
      clave: 'amarillo',
      quieto: 'verde',
      subir: 'rojo',
      fondo: 'rojo',
      cuatro: 'amarillo',
      inmersiones: 'amarillo',
      lago: 'verde',
      real: 'amarillo',
      escritorio: 'amarillo',
      tiburones: 'rojo',
      locura: 'rojo',
      mundo: 'amarillo',
      'inmersión': 'amarillo',
      comentarios: 'amarillo'
    },
    suena: C.suenaCortes(Z.TOMAS, [['whoosh', 0.02, 0.45], ['agua', 0.15, 0.5], ['whoosh', 0.87, 0.4], ['ola', 0.9, 0.3], ['whoosh', 1.59, 0.4], ['agua', 1.60, 0.95], ['ola', 1.62, 0.5], ['whoosh', 2.55, 0.36], ['agua', 2.7, 0.3], ['whoosh', 3.03, 0.4], ['agua', 3.1, 0.3], ['whoosh', 3.64, 0.36], ['pop', 3.80, 0.35], ['whoosh', 4.71, 0.36], ['ola', 4.8, 0.14], ['pop', 5.3, 0.35], ['whoosh', 7.55, 0.32], ['ola', 7.6, 0.14], ['whoosh', 9.32, 0.36], ['agua', 9.8, 0.35], ['pop', 10.0, 0.35], ['whoosh', 11.02, 0.42], ['whoosh', 14.12, 0.32], ['click', 14.5, 0.35], ['whoosh', 15.64, 0.42], ['agua', 15.9, 0.35], ['pop', 17.05, 0.4], ['whoosh', 18.02, 0.34], ['pop', 18.4, 0.35], ['pop', 19.2, 0.35], ['agua', 19.5, 0.28], ['whoosh', 20.48, 0.42], ['agua', 20.6, 0.5], ['whoosh', 23.96, 0.34], ['pop', 24.05, 0.35], ['agua', 25.0, 0.3], ['whoosh', 26.18, 0.34], ['agua', 27.2, 0.32], ['click', 27.05, 0.35], ['whoosh', 28.62, 0.4], ['agua', 29.0, 0.6], ['whoosh', 30.34, 0.34], ['agua', 30.8, 0.7], ['bien', 31.5, 0.4], ['whoosh', 32.08, 0.42], ['agua', 33.2, 0.3], ['whoosh', 35.17, 0.34], ['agua', 36.0, 0.25], ['ding', 37.05, 0.35], ['whoosh', 39.02, 0.36], ['whoosh', 39.7, 0.4], ['golpe', 40.7, 0.4], ['agua', 40.75, 0.4], ['whoosh', 41.61, 0.42], ['agua', 42.0, 0.4], ['whoosh', 44.56, 0.34], ['pop', 45.0, 0.35], ['agua', 45.4, 0.3], ['whoosh', 46.78, 0.34], ['agua', 47.3, 0.3], ['whoosh', 48.46, 0.34], ['bien', 49.3, 0.35], ['agua', 49.8, 0.28], ['whoosh', 50.63, 0.36], ['agua', 51.74, 0.9], ['whoosh', 51.76, 0.5], ['whoosh', 52.66, 0.42], ['agua', 53.2, 0.3], ['whoosh', 53.9, 0.3], ['whoosh', 55.42, 0.42], ['whoosh', 56.1, 0.4], ['agua', 57.0, 0.28], ['whoosh', 57.91, 0.36], ['ola', 58.0, 0.14], ['pop', 58.05, 0.35], ['whoosh', 61.41, 0.3], ['ola', 61.5, 0.12]], 0.22)
  });
})(window);
