/* GENERADO por compilar.js desde cine-selva.jsx — no editar a mano. */
/* ============================================================
   LANCEROS (diciembre de 2026): la escuela con su pista de obstaculos, el paramo, la selva con su rio de barro y el cañon, para el estilo cine. SIN ARMAS.
     C.LANCE.escuela | paramo | selva | trocha | rio  ->  { luz, lugar, obj(ob, t) }      (alto en C.LANCE.alto.<lugar>)
     C.instructor(o) camiseta negra y boina; G.machete(ob, id, F, 'R') en el agarre 'mango'; G.rama(ob, id, M, largo, sem) la rama con hojas
     C.lancero({ tor, moch, mas })   el uniforme pixelado, boina con su parche y botas; tor: con su pañuelo amarillo; moch: con la mochila
     poses: C.pasamanos(u, { v, h, z0, x, cable })   C.rapel(u, { p, sal })   C.arrastre(u, { p, v })   C.caida(u, { p, rumbo })
     piezas: G.pasamanos, G.torreRapel, G.alambres, G.portalSel, G.vallas, G.cableRio, G.insignia
     agua: C.vadea(e, F, u, y)   las gotas de quien camina metido en el agua
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
    ve = K.vec,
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
    U = [0, 1, 0],
    L0 = {
      linea: 0,
      sombra: false
    },
    DOS = [['L', 1], ['R', -1]],
    ID = new global.THREE.Matrix4();
  var VERDE = 0x66704A,
    AM = 0xFFC800,
    NE = 0x17181B,
    MAD = 0x8A6238,
    col = function (h) {
      return C.colorL(h);
    };
  C.lancero = function (o) {
    o = o || {};
    return Object.assign({
      gorra: false,
      mono: VERDE,
      camo: 'pixel',
      franja: false,
      botas: true,
      boina: true,
      parcheM: true,
      pelo: 0x1B1714,
      manoL: 'relajada',
      manoR: 'relajada',
      mochila: !!o.moch,
      dorsal: false,
      polainas: false,
      colores: {
        camiseta: VERDE,
        manga: VERDE,
        short: VERDE,
        casco: 0x5E6844,
        velcro: 0x4E5638,
        bota: 0x2A2522,
        mochila: 0x4A5236,
        tapa: 0x3E462E,
        bolsillo: 0x566040,
        rollo: 0x6E6A48,
        hebilla: 0x2A2D28
      }
    }, o.tor ? {
      panuelo: AM,
      fino: true,
      pelo: null
    } : {
      lejos: true
    }, o.mas || {});
  };

  // el instructor: camiseta negra, pantalon camuflado y boina (como en las fotos de la escuela)
  C.instructor = function (o) {
    o = o || {};
    return Object.assign({
      gorra: false,
      camo: 'pixel',
      largos: true,
      botas: true,
      boina: true,
      pelo: 0x1B1714,
      manoL: 'puno',
      manoR: 'puno',
      mochila: false,
      dorsal: false,
      polainas: false,
      lejos: true,
      colores: {
        camiseta: NE,
        short: VERDE,
        pantalon: VERDE,
        bota: 0x2A2522,
        ribete: NE
      }
    }, o);
  };
  // el machete en la mano derecha (agarre 'mango'): el filo mira hacia donde van los nudillos
  G.machete = function (ob, id, F, S) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        pf = [[0.075, -0.016, 0.017], [0.20, -0.018, 0.022], [0.36, -0.018, 0.030], [0.47, -0.016, 0.036], [0.53, -0.004, 0.030], [0.565, 0.014, 0.018]],
        i,
        h = 0.0014,
        a = C.colorL(0xC6CBD0),
        f = C.colorL(0xF2F4F5);
      [1, -1].forEach(function (s) {
        var n = [s, 0, 0];
        for (i = 0; i < pf.length - 1; i++) {
          var A = pf[i],
            B = pf[i + 1],
            q = [[A[0], A[1], a], [B[0], B[1], a], [B[0], B[2] - 0.007, a], [A[0], A[2] - 0.007, a]].map(function (v) {
              return m.v([s * h, v[0], v[1]], n, v[2], 3);
            }),
            r = [[A[0], A[2] - 0.007, h], [B[0], B[2] - 0.007, h], [B[0], B[2], 0.0002], [A[0], A[2], 0.0002]].map(function (v) {
              return m.v([s * v[2], v[0], v[1]], norma([s, 0, 0.35]), f, 3);
            });
          if (s > 0) {
            m.cuad(q[0], q[1], q[2], q[3]);
            m.cuad(r[0], r[1], r[2], r[3]);
          } else {
            m.cuad(q[3], q[2], q[1], q[0]);
            m.cuad(r[3], r[2], r[1], r[0]);
          }
        }
      });
      return C.juntar([{
        geo: m.geo(),
        color: 0xFFFFFF
      }, P.blando([0, 0.0, 0.0], [0.0095, 0.072, 0.0155], 0.009, 0x2A2320, 12), P.blando([0, -0.068, 0.006], [0.0100, 0.012, 0.0195], 0.009, 0x2A2320, 12), P.cil(0.004, 0.004, 0.021, 0xC9A23A, 3, [0, 0.035, 0], [0, 0, 90], 12), P.cil(0.004, 0.004, 0.021, 0xC9A23A, 3, [0, -0.025, 0], [0, 0, 90], 12)]);
    }, C.enMano(F, S || 'R', 'mango'), {
      linea: 0.0009
    });
  };
  // una rama con hojas que sale hacia +x; largo en metros
  G.rama = function (ob, id, M, l, sem, desde) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        n = 9,
        i,
        c = C.colorL(0x4C6A2A),
        y = function (u) {
          return 0.10 * Math.sin(u * 2.2) * l;
        };
      m.tubo([0, 0.25, 0.5, 0.75, 1].map(function (u) {
        return [u * l, y(u), 0.03 * Math.sin(u * 5 + sem)];
      }), function (u) {
        return lerp(0.013, 0.004, u) * (desde ? 0.8 : 1);
      }, C.colorL(0x6A5A30), 0, 8);
      for (i = 0; i < n; i++) {
        var u = 0.12 + 0.86 * i / (n - 1),
          s = i % 2 ? 1 : -1,
          L = 0.24 + 0.12 * azar(sem + i),
          W = 0.050 + 0.018 * azar(sem + i * 3),
          o = [u * l, y(u), 0],
          d = norma([0.62, 0.35 * (azar(sem + i * 5) - 0.3), s * 0.8]),
          lado = norma(ve.cruz(d, [0, 1, 0])),
          N = norma(ve.cruz(lado, d)),
          co = C.colorL([0x4E9240, 0x3A7A34, 0x68A84A][i % 3]),
          k,
          ant = null;
        for (k = 0; k <= 5; k++) {
          var w = k / 5,
            an = W * Math.sin(Math.PI * Math.pow(w, 0.8)) + 0.002,
            ce = add(add(o, mul(d, L * w)), [0, -0.10 * L * w * w * 3, 0]),
            q = [m.v(add(ce, mul(lado, -an)), N, co, 0), m.v(add(ce, mul(N, -0.006)), N, C.colorL(0x2E6229), 0), m.v(add(ce, mul(lado, an)), N, co, 0)];
          if (ant) {
            m.cuad(ant[0], ant[1], q[1], q[0]);
            m.cuad(ant[1], ant[2], q[2], q[1]);
          }
          ant = q;
        }
      }
      return m.geo();
    }, M, {
      g: 'rama' + sem + (desde ? 'd' : ''),
      linea: 0
    });
  };

  /* ---------------- los terrenos ---------------- */
  var A = {
    escuela: function (x, z) {
      var r = Math.max(0, Math.sqrt(x * x + z * z) - 24);
      return 0.05 * (C.fbm(x / 4, z / 4, 3) - 0.5) + 0.010 * r * r * (0.4 + C.fbm(x / 20 + 3, z / 20, 2));
    },
    paramo: function (x, z) {
      var d = Math.max(0, Math.abs(x) - 0.9);
      return 0.26 * z + 0.16 * (C.fbm(x / 1.6 + 4, z / 1.6, 3) - 0.5) * Math.min(1, d) + 0.05 * (C.fbm(x / 0.7, z / 0.7 + 7, 2) - 0.5) + (x > 0 ? -0.22 : 0.20) * d * (0.6 + 0.8 * C.fbm(x / 9, z / 9 + 5, 2));
    },
    selva: function (x, z) {
      var x0 = x - 0.5 * Math.sin(z * 0.16),
        d = Math.abs(x0);
      return -0.50 + 0.95 * suave(1.7, 3.4, d) + 0.09 * Math.max(0, d - 3.4) + 0.10 * (C.fbm(x / 1.7 + 2, z / 1.7, 3) - 0.5);
    },
    trocha: function (x, z) {
      var d = Math.abs(x - 0.4 * Math.sin(z * 0.2));
      return 0.10 * (C.fbm(x / 1.1 + 6, z / 1.1, 3) - 0.5) + 0.42 * suave(0.8, 2.4, d) + 0.07 * Math.max(0, d - 2.4);
    },
    rio: function (x, z) {
      var b = Math.abs(z) + 0.8 * (C.fbm(x / 5, z / 9 + 3, 2) - 0.5);
      return -1.7 + 4.4 * suave(6.6, 9.2, b) + 0.10 * Math.max(0, b - 9.2) + 0.12 * (C.fbm(x / 1.8, z / 1.8, 3) - 0.5);
    }
  };
  function agua(o) {
    return Object.assign({
      y: 0,
      olas: 0.035,
      color: 0x4A3820,
      color2: 0x8C6E42,
      abajo: false,
      centro: [0, 0],
      largo: [-14, 14],
      ancho: [-10, 10],
      paso: 0.3,
      lejos: 60
    }, o);
  }

  /* ---------------- la vegetacion ---------------- */
  function lianas(L, alto) {
    var m = new C.Malla();
    L.forEach(function (q, i) {
      var h = q[2],
        P0 = [],
        j,
        a = azar(i * 3) * 6.28;
      for (j = 0; j <= 10; j++) {
        var u = j / 10;
        P0.push([q[0] + 0.5 * Math.cos(a) * Math.sin(u * 3), h - u * (h - q[3]), q[1] + 0.5 * Math.sin(a) * Math.sin(u * 2.4 + 1)]);
      }
      m.tubo(P0, 0.018 + 0.014 * azar(i), col(0x5E5A34), 2, 6);
    });
    return m.geo();
  }
  function troncos(L, alto) {
    var m = new C.Malla();
    L.forEach(function (q, i) {
      var y = alto(q[0], q[1]) - 0.4,
        r = q[3],
        h = q[2],
        d = 0.8 * (azar(i * 5) - 0.5),
        j;
      m.tubo([[q[0], y, q[1]], [q[0] + d * 0.4, y + h * 0.5, q[1]], [q[0] + d, y + h, q[1] + d * 0.5]], function (u) {
        return r * (1 + 1.1 * Math.pow(1 - u, 9));
      }, col([0x6B5A44, 0x57503E, 0x7A6A50][i % 3]), 0, 14);
      for (j = 0; j < 5; j++) {
        var a = j * 1.257 + i,
          c = [Math.cos(a), 0, Math.sin(a)];
        m.tubo([add([q[0], y + 1.5, q[1]], mul(c, r * 0.8)), add([q[0], y + 0.75, q[1]], mul(c, r * 1.7)), add([q[0], y + 0.25, q[1]], mul(c, r * 3.0))], function (u) {
          return r * lerp(0.28, 0.12, u);
        }, col([0x6B5A44, 0x57503E, 0x7A6A50][i % 3]), 0, 8);
      }
    });
    return m.geo();
  }
  function verde(ob, id, alto, o) {
    // o.libre: medio ancho sin matas; o.eje: 'z' (el camino va en z) o 'x'
    var pt = function (i, s, a, b, l) {
        var k = azar(i * 1.7 + s) < 0.5 ? -1 : 1,
          d = k * (o.libre + a + b * Math.pow(azar(i * 2.3 + s), 1.3)),
          z = lerp(-l, l * 0.7, azar(i * 3.1 + s));
        return o.eje === 'x' ? [z, d] : [d, z];
      },
      L = [],
      i,
      q;
    pon(ob, id + 'arb', function () {
      L = [];
      for (i = 0; i < 34; i++) {
        q = pt(i, 3, 2.6, 16, 34);
        L.push([q[0], q[1], 7 + 6 * azar(i * 5), i]);
      }
      return C.arboles(L, alto, {
        tonos: [0x2F6A34, 0x3E7E38, 0x24582E, 0x568E3C]
      });
    }, ID, {
      linea: 0.0011
    });
    pon(ob, id + 'tro', function () {
      L = [];
      for (i = 0; i < 16; i++) {
        q = pt(i, 11, 0.9, 6, 20);
        L.push([q[0], q[1], 12, 0.20 + 0.20 * azar(i * 7)]);
      }
      return troncos(L, alto);
    }, ID, {
      linea: 0.0012
    });
    pon(ob, id + 'pla', function () {
      L = [];
      for (i = 0; i < 20; i++) {
        q = pt(i, 21, 0.7, 5, 14);
        L.push([q[0], q[1], 2.2 + 1.5 * azar(i * 5), i]);
      }
      return C.platanos(L, alto, {
        racimo: 0.1
      });
    }, ID, {
      linea: 0.0010
    });
    pon(ob, id + 'hel', function () {
      L = [];
      for (i = 0; i < 70; i++) {
        q = pt(i, 31, 0.1, 4.5, 14);
        L.push([q[0], q[1], 0.8 + 0.7 * azar(i * 5), i]);
      }
      return C.helechos(L, alto);
    }, ID, L0);
    pon(ob, id + 'mat', function () {
      L = [];
      for (i = 0; i < 40; i++) {
        q = pt(i, 41, 1.4, 9, 24);
        L.push([q[0], q[1], 0.7 + 0.8 * azar(i * 5), i]);
      }
      return C.matorral(L, alto, {
        tonos: [0x3A7A34, 0x4E9240, 0x2C642E]
      });
    }, ID, L0);
    if (o.lianas !== false) pon(ob, id + 'lia', function () {
      L = [];
      for (i = 0; i < 26; i++) {
        q = pt(i, 51, -0.2, 4, 13);
        L.push([q[0], q[1], 9, 2.2 + 2.4 * azar(i * 5)]);
      }
      return lianas(L, alto);
    }, ID, L0);
  }
  function sierra(ob, id, t, d, al) {
    pon(ob, id, function () {
      return C.montanas({
        dist: d || 420,
        alto: al || 110,
        sem: 9,
        desde: -180,
        hasta: 180,
        tonos: t || [0x4E7050, 0x7A9670],
        n: 420,
        hunde: 8
      });
    }, null, L0);
  }

  /* ---------------- las piezas ---------------- */
  function raya(L, a, b, r) {
    var n = Math.max(2, Math.round(ve.largo(sub(b, a)) / 0.42)),
      i,
      M;
    for (i = 0; i < n; i++) L.push([mez(a, b, i / n), mez(a, b, (i + 1) / n), r, i % 2 ? AM : NE]);
  }
  function palos(L) {
    var m = new C.Malla();
    L.forEach(function (q) {
      m.tubo([q[0], mez(q[0], q[1], 0.5), q[1]], q[2], col(q[3]), 0, 12);
      m.tubo([add(q[1], mul(norma(sub(q[0], q[1])), 0.004)), q[1]], function (u) {
        return q[2] * (1 - u) + 0.001;
      }, col(q[3]), 0, 12);
    });
    return m.geo();
  }
  G.vallas = function (ob, id, p, n, w) {
    pon(ob, id, function () {
      var L = [],
        i;
      for (i = 0; i < n; i++) {
        var z = i * 2.1,
          h = 0.42 + 0.14 * (i % 3);
        L.push([[-w / 2 + 0.1, 0, z], [-w / 2 + 0.1, h, z], 0.055, MAD], [[w / 2 - 0.1, 0, z], [w / 2 - 0.1, h, z], 0.055, MAD]);
        raya(L, [-w / 2, h, z], [w / 2, h, z], 0.062);
      }
      return palos(L);
    }, C.Mt(p, 0), {
      linea: 0.0013
    });
  };
  G.pasamanos = function (ob, id, p, lar, h) {
    pon(ob, id, function () {
      var L = [],
        i,
        n = Math.round(lar / 0.38);
      [-0.55, 0.55].forEach(function (x) {
        for (i = 0; i <= 2; i++) L.push([[x, -0.1, i * lar / 2], [x, h, i * lar / 2], 0.062, MAD]);
        raya(L, [x, h + 0.03, -0.25], [x, h + 0.03, lar + 0.25], 0.055);
      });
      for (i = 0; i <= n; i++) L.push([[-0.55, h, i * 0.38], [0.55, h, i * 0.38], 0.0165, 0x6E7680]);
      return palos(L);
    }, C.Mt(p, 0), {
      linea: 0.0013
    });
  };
  G.torreRapel = function (ob, id, p, H) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        n = Math.round(H / 0.30);
      for (i = 0; i < n; i++) {
        var y = (i + 0.5) * H / n;
        m.viga([0, y, -0.10], [0, y, 0], 2.3, H / n / 2 - 0.008, C.tonoL([0x9A7044, 0x8A6238, 0xA67C4E][i % 3], 0.92 + 0.12 * azar(i)), 0, U);
      }
      [-2.2, 0, 2.2].forEach(function (x) {
        m.viga([x, H / 2, -0.35], [x, H / 2, -0.10], 0.11, H / 2, col(0x6A4A2C), 0, U);
      });
      m.viga([0, H + 0.06, -1.6], [0, H + 0.06, 0.16], 2.5, 0.07, col(0x6A4A2C), 0, U);
      [-2.3, 2.3].forEach(function (x) {
        m.viga([x, H / 2, -1.6], [x, H / 2, -1.45], 0.09, H / 2, col(0x6A4A2C), 0, U);
        m.viga([x, H + 0.6, -1.55], [x, H + 0.6, 0.05], 0.04, 0.05, col(AM), 0, U);
        m.viga([x, H + 0.35, -0.02], [x, H + 0.35, 0.05], 0.045, 0.32, col(0x6A4A2C), 0, U);
      });
      return m.geo();
    }, C.Mt(p, 0), {
      linea: 0.0013
    });
  };
  G.alambres = function (ob, id, p, lar, w, h) {
    pon(ob, id, function () {
      var L = [],
        i,
        j,
        n = Math.round(lar / 1.1);
      for (i = 0; i <= n; i++) {
        [-1, 1].forEach(function (s) {
          L.push([[s * w / 2, -0.1, i * lar / n], [s * w / 2, h + 0.10, i * lar / n], 0.040, MAD]);
        });
        L.push([[-w / 2, h, i * lar / n], [w / 2, h, i * lar / n], 0.0075, 0xD8D2C0]);
        if (i < n) [[0, 1], [1, 0]].forEach(function (q) {
          L.push([[lerp(-w / 2, w / 2, q[0]), h, i * lar / n], [lerp(-w / 2, w / 2, q[1]), h, (i + 1) * lar / n], 0.0065, 0xD8D2C0]);
        });
      }
      return palos(L);
    }, C.Mt(p, 0), {
      linea: 0.0011
    });
  };
  var SEN = null;
  G.portalSel = function (ob, id, p) {
    SEN = SEN || C.senal('ptLan', [['LANCEROS', 0.52, '#FFC800', '', 0.5]], 5.4, 0.95, {
      fondo: '#2E3622',
      borde: '#FFC800',
      y: 0,
      postes: false,
      poste: 0x2E3622
    });
    pon(ob, id, function () {
      var m = new C.Malla();
      [-3.1, 3.1].forEach(function (x) {
        m.viga([x, 2.1, -0.35], [x, 2.1, 0.35], 0.38, 2.1, col(0xCFC6AE), 0, U);
        m.viga([x, 0.35, -0.42], [x, 0.35, 0.42], 0.46, 0.36, col(0x5A6440), 0, U);
        m.viga([x, 4.28, -0.42], [x, 4.28, 0.42], 0.46, 0.09, col(0x5A6440), 0, U);
      });
      m.viga([0, 4.9, -0.16], [0, 4.9, 0.16], 3.6, 0.62, col(0x46502F), 0, U);
      return m.geo();
    }, C.Mt(p, 0), {
      linea: 0.0013
    });
    C.ponSenal(ob, id + 's', SEN, add(p, [0, 4.42, 0.20]), 0);
  };
  G.cableRio = function (ob, id, a, b) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        L = [],
        i;
      for (i = 0; i <= 20; i++) {
        var u = i / 20;
        L.push(add(mez(a, b, u), [0, -0.5 * 4 * u * (1 - u), 0]));
      }
      m.tubo(L, 0.021, col(0x3A3533), 3, 8);
      m.tubo(L.map(function (q) {
        return add(q, [0.55, 0.42, 0]);
      }), 0.014, col(0x3A3533), 3, 6);
      [a, b].forEach(function (q, k) {
        var s = k ? 1 : -1;
        [-0.75, 1.1].forEach(function (x) {
          m.tubo([[q[0] + x, q[1] - 4.2, q[2]], [q[0] + x, q[1] - 1.5, q[2]], [q[0] + x, q[1] + 0.7, q[2]]], 0.14, col(0x6B4E30), 0, 12);
        });
        m.tubo([[q[0] - 1.0, q[1] + 0.05, q[2]], [q[0], q[1] + 0.05, q[2]], [q[0] + 1.35, q[1] + 0.05, q[2]]], 0.10, col(0x6B4E30), 0, 12);
        m.tubo([q, add(q, [0, -1.6, s * 1.9]), add(q, [0, -3.4, s * 3.9])], 0.018, col(0x3A3533), 3, 6);
      });
      return m.geo();
    }, ID, {
      linea: 0.0012
    });
  };
  C.enCable = function (a, b, u) {
    return add(mez(a, b, u), [0, -2 * u * (1 - u), 0]);
  };
  // la insignia (inventada: un escudo dorado con una lanza no; un rombo con estrella) prendida del pecho
  G.insignia = function (ob, id, M) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        c = col(0xF2B807),
        z = 0.012;
      for (i = 0; i < 10; i++) {
        var a = i * 0.6283,
          b = a + 0.6283,
          r = i % 2 ? 0.017 : 0.040,
          s = i % 2 ? 0.040 : 0.017,
          n = norma([Math.sin(a + 0.314) * 0.5, Math.cos(a + 0.314) * 0.5, 1]);
        m.tri(m.v([0, 0, z], n, c, 12), m.v([Math.sin(b) * s, Math.cos(b) * s, 0.003], n, c, 12), m.v([Math.sin(a) * r, Math.cos(a) * r, 0.003], n, c, 12));
      }
      m.viga([0, 0, -0.002], [0, 0, 0.002], 0.052, 0.018, col(0x1E3A2A), 12, U);
      return m.geo();
    }, M, {
      linea: 0.0007
    });
  };

  /* ---------------- las poses ---------------- */
  // colgado de las manos, avanzando: una mano suelta, pasa y agarra. h: altura de la barra (numero o f(z)); cable: la cuerda va en z
  C.pasamanos = function (u, o) {
    o = Object.assign({
      v: 0.8,
      paso: 0.38,
      h: 2.6,
      z0: 0,
      x: 0,
      cable: false,
      fase: 0
    }, o || {});
    var f = o.v * u / o.paso + o.fase,
      z = o.z0 + f * o.paso,
      hy = typeof o.h === 'function' ? o.h : function () {
        return o.h;
      },
      b = Math.sin(f * Math.PI),
      S = C.sitio([o.x, hy(z), z], 0),
      v = 0.5 + 0.5 * Math.cos(f * 2 * Math.PI);
    var q = {
      o: S.w(0.035 * b, -1.035 - 0.03 * v, -0.05),
      rumbo: 0,
      pelvis: [4, 9 * b, 4 * b],
      abdomen: [-1, -4 * b, -2 * b],
      torax: [-5, -9 * b, -4 * b],
      cuello: [-5, 0, 0],
      cabeza: [-9, 0, 0],
      hombroL: 22,
      hombroR: 22
    };
    DOS.forEach(function (n, i) {
      var s = n[1],
        k = Math.sin(f * Math.PI + (i ? Math.PI : 0));
      q['pie' + n[0]] = {
        p: S.w(s * 0.085 + 0.02 * b, -1.80 + 0.07 * Math.max(0, k), 0.02 + 0.20 * k),
        cab: 34 - 10 * k,
        polo: S.d(s * 0.1, 0.1, 1)
      };
      var g = (f + i) / 2,
        e = Math.floor(g),
        r = g - e,
        m = suave(0.52, 0.98, r),
        hz = o.z0 + (2 * (e + m) - i + 1) * o.paso,
        al = Math.sin(Math.PI * m);
      C.agarraBarra(q, n[0], [o.x + (o.cable ? 0 : s * 0.20) + s * 0.10 * al, hy(hz) + (o.cable ? 0.0 : 0) - 0.10 * al, hz], S.d(s * 0.85, -1, 0.10), S.d(0, 1, 0.12), o.cable ? S.d(0, 0.05, -1) : S.d(-s, 0, 0));
    });
    q._z = z;
    return q;
  };
  // bajando de espaldas por la pared (la pared mira a +z en p); sal: cuanto se despega (0..1)
  C.rapel = function (u, o) {
    o = Object.assign({
      p: [0, 4, 0],
      sal: 0
    }, o || {});
    var S = C.sitio([o.p[0], o.p[1], o.p[2]], 180),
      k = o.sal,
      q = {
        o: S.w(0, 0, -0.66 - 0.55 * k),
        rumbo: 180,
        pelvis: [-34 + 8 * k, 0, 0],
        abdomen: [6, 0, 0],
        torax: [8, 0, 0],
        cuello: [6, 0, 0],
        cabeza: [4, o.mira || 0, 0],
        hombroL: 14,
        hombroR: 0
      };
    DOS.forEach(function (n) {
      var s = n[1];
      q['pie' + n[0]] = {
        p: S.w(s * 0.17, -0.10 + (s > 0 ? 0.05 : -0.05), -0.100 - 0.42 * k),
        cab: -78 + 20 * k,
        gira: s * 5,
        polo: S.d(s * 0.25, 1, 0.2)
      };
    });
    var a = S.w(0.02, 0.86, -0.50 - 0.42 * k),
      b = S.w(-0.27, -0.12, -0.72 - 0.50 * k),
      ej = norma(sub(S.w(0, 4, -0.14), a));
    C.agarraBarra(q, 'L', a, S.d(0.8, -0.8, -0.3), norma(add(S.d(-0.25, 0.1, 1), mul(ej, -0.1))), ej);
    C.agarraBarra(q, 'R', b, S.d(-0.8, 0.1, -0.8), S.d(0.2, -0.45, 1), S.d(0.1, 1, 0.3));
    q._a = a;
    q._b = b;
    return q;
  };
  // pecho a tierra: codo y rodilla cruzados
  C.arrastre = function (u, o) {
    o = Object.assign({
      p: [0, 0, 0],
      v: 0.45,
      f: 0.62,
      fase: 0,
      alto: function () {
        return 0;
      }
    }, o || {});
    var w = 6.2832 * (o.f * u + o.fase),
      c = Math.sin(w),
      z = o.p[2] + o.v * u + 0.03 * Math.sin(2 * w),
      y = o.alto(o.p[0], z),
      S = C.sitio([o.p[0], y, z], 0),
      a = 7 * C.G2R,
      Y = norma(add(S.d(0.10 * c, 0, 1), [0, Math.sin(a), 0])),
      Zz = norma(add([0, -1, 0], S.d(0, 0, Math.sin(a)))),
      X = norma(cruz(Y, Zz));
    Zz = cruz(X, Y);
    var q = {
      o: S.w(0.03 * c, 0.150, 0),
      ejes: {
        X: X,
        Y: Y,
        Z: Zz
      },
      pelvis: [0, 8 * c, 0],
      abdomen: [-4, -6 * c, 0],
      torax: [-9, -6 * c, 0],
      cuello: [-20, 0, 0],
      cabeza: [-24, 0, 0],
      hombroL: 10,
      hombroR: 10,
      choca: false
    };
    DOS.forEach(function (n) {
      var s = n[1],
        k = s * c;
      q['pie' + n[0]] = {
        p: S.w(s * (0.17 + 0.13 * Math.max(0, k)), 0.075, -0.80 + 0.26 * Math.max(0, k)),
        cab: 62,
        punta: 0,
        polo: S.d(s * 1, -0.05, 0.25)
      };
      q['brazo' + n[0]] = {
        p: S.w(s * 0.155, 0.065 + 0.05 * Math.max(0, Math.cos(w) * s), 0.80 + 0.13 * -k),
        polo: S.d(s * 0.9, -0.75, 0.1),
        dedos: S.d(-s * 0.25, -0.05, 1),
        pulgar: S.d(-s * 0.8, 0.6, 0.2)
      };
    });
    return q;
  };
  // cayendo al agua: brazos cruzados al pecho y las piernas juntas
  C.caida = function (u, o) {
    var S = C.sitio(o.p, o.rumbo || 0),
      q = {
        o: S.w(0, 0, 0),
        rumbo: o.rumbo || 0,
        pelvis: [4, 0, 0],
        abdomen: [2, 0, 0],
        torax: [0, 0, 0],
        cuello: [2, 0, 0],
        cabeza: [6, 0, 0],
        hombroL: 8,
        hombroR: 8
      };
    DOS.forEach(function (n) {
      var s = n[1];
      q['pie' + n[0]] = {
        p: S.w(s * 0.07, -0.80, 0.05 + s * 0.04),
        cab: 30,
        polo: S.d(s * 0.1, 0.1, 1)
      };
    });
    return C.alPecho ? C.alPecho(q) : q;
  };
  C.vadea = function (e, F, u, y, k) {
    DOS.forEach(function (n, i) {
      var a = F['pierna' + n[0]].o,
        b = F['pie' + n[0]].o,
        v = clamp((a[1] - y) / Math.max(0.05, a[1] - b[1]), 0, 1),
        p = mez(a, b, v),
        j;
      for (j = 0; j < 9; j++) {
        var s = j * 3.1 + i * 7,
          c = u * 1.7 + azar(s),
          f = c - Math.floor(c),
          g = azar(s + Math.floor(c) * 5) * 6.283;
        e(p[0] + Math.sin(g) * (0.08 + 0.34 * f), y + 0.012 + (0.55 * f - 0.72 * f * f) * (0.4 + 0.6 * azar(s + 2)) * (k || 1), p[2] + Math.cos(g) * (0.08 + 0.34 * f), 0.0065, 0, 1.3, 1, s, 0.86, 0.76, 0.58, 0.8);
      }
      for (j = 0; j < 3; j++) {
        var h = (u * 0.9 + j / 3 + i * 0.5) % 1;
        e(p[0], y + 0.02, p[2], 0.10 + 0.22 * h, j, 1, 0, j, 0.80, 0.70, 0.52, 0.16 * (1 - h));
      }
    });
  };

  /* ---------------- las luces y los lugares ---------------- */
  function luz(b, s, m) {
    return Object.assign({}, b, {
      sol: s
    }, m || {}, {
      cielo: Object.assign({}, b.cielo, (m || {}).cielo || {})
    });
  }
  LUZ.laEscuela = luz(LUZ.dia, [-0.52, 0.60, 0.58], {
    solC: 0xFFF2D8,
    solK: 2.35,
    amb: 0xB4CEEA,
    ambK: 0.92,
    dens: 0.0022,
    niebla: 0xC6D8DC,
    nieblaSol: 0xF4ECD6,
    cielo: {
      nubes: 0.55
    }
  });
  LUZ.laParamo = luz(LUZ.dia, [-0.40, 0.55, 0.45], {
    solC: 0xE8EEF4,
    solK: 1.05,
    amb: 0xB4C4D2,
    ambK: 0.88,
    dens: 0.030,
    niebla: 0xB9C6CC,
    nieblaSol: 0xD6DEE0,
    cielo: {
      alto: 0x9FB2BE,
      medio: 0xB6C5CC,
      bajo: 0xC4D0D4,
      nubes: 0.95
    }
  });
  LUZ.laSelva = luz(LUZ.dia, [0.36, 0.80, 0.40], {
    solC: 0xFFF0C4,
    solK: 2.05,
    amb: 0xA8CCA6,
    ambK: 0.95,
    dens: 0.022,
    niebla: 0xA9C6A4,
    nieblaSol: 0xE8EFC4,
    cielo: {
      alto: 0x86B0B4,
      medio: 0xAECBB8,
      bajo: 0xC2D6B4,
      nubes: 0.7
    }
  });
  LUZ.laLluvia = luz(LUZ.laSelva, [0.20, 0.85, 0.35], {
    solC: 0xD6E4E4,
    solK: 0.95,
    amb: 0x92B0A6,
    ambK: 0.82,
    dens: 0.034,
    niebla: 0x8FA99C,
    nieblaSol: 0xB4C6B4,
    cielo: {
      alto: 0x72868A,
      medio: 0x8A9E9A,
      bajo: 0x9AAEA0,
      nubes: 1
    }
  });
  LUZ.laOro = luz(LUZ.dorada, [0.55, 0.30, 0.62], {
    solC: 0xFFD6A0,
    solK: 2.0,
    amb: 0xD8C4B4,
    ambK: 1.05,
    dens: 0.0030,
    niebla: 0xE0CDB0,
    nieblaSol: 0xFFDCA4
  });
  function base(alto, m) {
    return Object.assign({
      alto: alto,
      centro: [0, 0],
      rumbo: 0,
      largo: [-16, 16],
      ancho: [-12, 12],
      paso: 0.32,
      lejos: 700,
      suelo: 'pasto',
      arena: 0x6E8A44,
      arena2: 0x55743A,
      ondas: 0,
      vuela: 0
    }, m || {});
  }
  C.LANCE = {
    alto: A,
    agua: agua,
    verde: verde,
    sierra: sierra,
    escuela: {
      luz: LUZ.laEscuela,
      lugar: base(A.escuela, {
        arena: 0xB6CE78,
        arena2: 0x93BA5C
      }),
      obj: function (ob, t) {
        sierra(ob, 'laS', [0x86AE7C, 0xB2CEA0], 760, 105);
        G.portalSel(ob, 'laP', [0, 0, -13]);
        G.vallas(ob, 'laV', [-4.6, 0, -9.5], 7, 3.0);
        G.pasamanos(ob, 'laB', [4.4, 0, -8], 6.08, 2.6);
        G.torreRapel(ob, 'laT', [10.5, 0, -13], 8.5);
        pon(ob, 'laL', function () {
          var L = [],
            i;
          for (i = 0; i < 9; i++) L.push([[-8.6, 0.1, -9 + i * 1.7], [-8.6, 0.42, -9 + i * 1.7], 0.40, 0x26282C]);
          return palos(L);
        }, ID, {
          linea: 0.0012
        });
        pon(ob, 'laM', function () {
          var m = new C.Malla();
          [[-16, -20, 20], [15, -24, 16]].forEach(function (q) {
            m.viga([q[0], 1.6, q[1] - 3], [q[0], 1.6, q[1] + 3], q[2] / 2, 1.7, col(0xD6CCB4), 0, U);
            m.viga([q[0], 0.45, q[1] - 3.05], [q[0], 0.45, q[1] + 3.05], q[2] / 2 + 0.05, 0.5, col(0x5A6440), 0, U);
            m.viga([q[0], 3.5, q[1] - 3.9], [q[0], 3.5, q[1] + 3.9], q[2] / 2 + 0.7, 0.16, col(0x7A4A34), 0, U);
            for (var i = 0; i < 6; i++) {
              var x = q[0] + (i - 2.5) * q[2] / 6.4;
              m.viga([x, 1.9, q[1] + 3], [x, 1.9, q[1] + 3.04], 0.55, 0.55, col(0x2E4450), 12, U);
            }
          });
          return m.geo();
        }, ID, {
          linea: 0.0012
        });
        C.flamea(ob, 'laF', t, {
          p: [-3.9, 0, -13.6],
          alto: 7.6,
          w: 2.7,
          h: 1.8,
          dir: [0.9, 0.35],
          fuerza: 0.8
        });
        pon(ob, 'laA', function () {
          var L = [],
            i;
          for (i = 0; i < 46; i++) {
            var a = lerp(-3.3, 3.3, i / 45),
              r = 27 + 13 * azar(i * 3);
            L.push([Math.sin(a + Math.PI) * r, Math.cos(a + Math.PI) * r, 6 + 5 * azar(i * 7), i]);
          }
          return C.arboles(L, A.escuela, {
            tonos: [0x3F7A34, 0x5A943E, 0x2F6630, 0x78A246]
          });
        }, ID, {
          linea: 0.0011
        });
        pon(ob, 'laH', function () {
          return C.matas(2600, 5, -11, 11, -14, 9, A.escuela, {
            h: [0.05, 0.14],
            tonos: [0x86B04E, 0x9CC45C, 0x6E9C40],
            abre: 0.10,
            evita: function (x) {
              return Math.abs(x) < 0.5;
            }
          });
        }, null, L0);
      }
    },
    paramo: {
      luz: LUZ.laParamo,
      lugar: base(A.paramo, {
        largo: [-16, 26],
        arena: 0x7E8258,
        arena2: 0x9A9464
      }),
      obj: function (ob) {
        pon(ob, 'paF', function () {
          var L = [],
            i;
          for (i = 0; i < 120; i++) {
            var s = azar(i * 1.7) < 0.5 ? -1 : 1;
            var fx = s * (1.5 + 13 * Math.pow(azar(i * 2.3), 1.2)),
              fz = lerp(-13, 24, azar(i * 3.1));
            if (fx > 1.4 && fx < 5.0 && fz > -0.5 && fz < 11) continue;
            L.push([fx, fz, 0.5 + 1.7 * azar(i * 5.7), i]);
          }
          return C.frailejones(L, A.paramo, {
            hojas: 34
          });
        }, ID, {
          linea: 0
        }); // sin contorno: en hojas de una cara sale negro; el hueco es por donde pasa la camara
        pon(ob, 'paM', function () {
          return C.matas(5200, 9, -10, 10, -14, 24, A.paramo, {
            h: [0.12, 0.38],
            tonos: [0xA79A56, 0x8E8A4C, 0xBFAF6A, 0x7C8044],
            abre: 0.16,
            evita: function (x) {
              return Math.abs(x) < 0.55;
            }
          });
        }, null, L0);
        pon(ob, 'paP', function () {
          return C.piedras(C.regar(80, 17, -10, 10, -14, 24, 0.06, 0.5, function (x) {
            return Math.abs(x) < 1.0;
          }), A.paramo, {
            tonos: [0x7E8078, 0x989A90, 0x686A62]
          });
        }, null, {
          linea: 0.0010
        });
      }
    },
    selva: {
      luz: LUZ.laSelva,
      lugar: base(A.selva, {
        arena: 0x5E5232,
        arena2: 0x4A5A30,
        mar: agua()
      }),
      obj: function (ob) {
        verde(ob, 'se', A.selva, {
          libre: 2.9
        });
        pon(ob, 'seR', function () {
          return C.piedras(C.regar(40, 7, -4, 4, -14, 10, 0.10, 0.45, function (x) {
            return Math.abs(x) < 2.1;
          }), A.selva, {
            tonos: [0x5E6450, 0x767A60, 0x4C523E]
          });
        }, null, {
          linea: 0.0010
        });
      }
    },
    trocha: {
      luz: LUZ.laSelva,
      lugar: base(A.trocha, {
        arena: 0x6A5030,
        arena2: 0x4E5A30
      }),
      obj: function (ob) {
        verde(ob, 'tr', A.trocha, {
          libre: 1.1
        });
      }
    },
    rio: {
      luz: LUZ.laSelva,
      lugar: base(A.rio, {
        arena: 0x6E6A44,
        arena2: 0x4E6A36,
        largo: [-15, 15],
        ancho: [-15, 15],
        mar: agua({
          olas: 0.07,
          color: 0x2E4A38,
          color2: 0x7A9468,
          ancho: [-14, 14]
        })
      }),
      obj: function (ob) {
        sierra(ob, 'laS2', [0x7EA67A, 0xA6C69A], 620, 100);
        verde(ob, 'ri', A.rio, {
          libre: 9.6,
          eje: 'x',
          lianas: false
        });
        pon(ob, 'riP', function () {
          return C.piedras(C.regar(70, 27, -16, 16, -8.4, 8.4, 0.25, 1.1, function (x, z) {
            return Math.abs(z) < 5.6;
          }), A.rio, {
            tonos: [0x7E8078, 0x989A90, 0x686A62]
          });
        }, null, {
          linea: 0.0011
        });
      }
    }
  };
})(window);
