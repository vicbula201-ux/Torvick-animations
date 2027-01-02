/* GENERADO por compilar.js desde cine-estadio.jsx — no editar a mano. */
/* ============================================================
   EL ESTADIO DE ATLETISMO (diciembre de 2026): la pista de 400 m, las tribunas, los implementos y los gestos de las diez pruebas, para el estilo cine.
     G.estadio(ob, o)        el ovalo de ocho carriles, las tribunas llenas, el techo y las torres. La recta va por +z: carril i en x = C.PISTA.carril(i); meta en z = 100
     C.PISTA                 { carril(i), META, ruta(s, lado) -> [x, z] (s = metros desde la meta, por el borde de adentro), lugar }
     G.tacos, G.vallaA(ob, id, p, cae), G.fosoSalto, G.altura(ob, id, p, h, cae), G.garrocha, G.saltoG(ob, id, p, h, cae), G.circulo, G.jaula, G.bala, G.disco, G.jabalina, G.podio
     C.clave(t, [[segundo, pose]...])   los cuadros clave pasan por una curva (Catmull-Rom con tiempos): nada frena entre pose y pose
     C.cuerpoEn(t, S, K)     de un cuadro clave a la pose del esqueleto. pose: { o: [x, y, z] (pelvis, en el sitio S), g: [gira, cabecea, gira sobre si], pe, ab, to, cu, ca,
                               L, R: [x, y, z, talon] del tobillo desde la pelvis (en los ejes del cuerpo), bL, bR: [flex, abre, codo, giro], h }
     C.enTacos, C.salida, C.pasaValla (el paso de vallas), C.largo, C.fosbury, C.pertiga, C.lanzaBala, C.lanzaDisco, C.lanzaJabalina
     luces: LUZ.estadio, estadioTarde, estadioAlba, estadioOro, estadioNoche
   Sin logos: los carteles dicen TOR.
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    T3 = global.THREE,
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
    U = [0, 1, 0],
    L0 = {
      linea: 0,
      sombra: false
    },
    ID = new T3.Matrix4(),
    G2R = Math.PI / 180;
  var AM = 0xFFC800,
    NE = 0x17181B,
    RO = 0xE03A2F,
    BL = 0xF4F1EA,
    AZ = 0x2B6FC4,
    TAR = 0x9A3F2B,
    TAR2 = 0xA23E28,
    AC = 0xB8BDC2;
  function luz(b, s, m) {
    return Object.assign({}, b, {
      sol: s
    }, m || {}, {
      cielo: Object.assign({}, b.cielo, (m || {}).cielo || {})
    });
  }
  LUZ.estadio = luz(LUZ.dia, [0.50, 0.66, 0.52], {
    solC: 0xFFF3DC,
    solK: 2.1,
    amb: 0xB4CEEE,
    ambK: 0.85,
    dens: 0.0016,
    niebla: 0xC4D8E8,
    nieblaSol: 0xF4ECD8,
    cielo: {
      nubes: 0.5
    }
  });
  LUZ.estadioAlba = luz(LUZ.dorada, [0.62, 0.32, 0.55], {
    solC: 0xFFDDB0,
    solK: 2.1,
    amb: 0xC4C8E0,
    ambK: 1.0,
    dens: 0.0022,
    niebla: 0xE4D4C8,
    nieblaSol: 0xFFE0B4
  });
  LUZ.estadioTarde = luz(LUZ.dorada, [-0.50, 0.30, 0.62], {
    solC: 0xFFC890,
    solK: 2.2,
    amb: 0xC8B4C4,
    ambK: 0.95,
    dens: 0.0018,
    niebla: 0xE4C0A4,
    nieblaSol: 0xFFD098
  });
  LUZ.estadioOro = luz(LUZ.dorada, [0.45, 0.34, 0.66], {
    solC: 0xFFD49A,
    solK: 2.35,
    amb: 0xD0C0C4,
    ambK: 0.98,
    dens: 0.0016,
    niebla: 0xEACCA8,
    nieblaSol: 0xFFDCA0
  });
  LUZ.estadioNoche = luz(LUZ.dia, [0.35, 0.85, 0.40], {
    solC: 0xDCE8FF,
    solK: 1.15,
    amb: 0x5A72AC,
    ambK: 0.62,
    hor: 0x7088B8,
    horK: 0.42,
    dens: 0.0030,
    niebla: 0x18223E,
    nieblaSol: 0x2C3A60,
    cielo: {
      alto: 0x070C1C,
      medio: 0x101A34,
      bajo: 0x1E2C50,
      nubes: 0.1,
      estrellas: 0.8
    }
  });

  /* ---------------- la geometria del ovalo: el borde de adentro, y cuanto se aleja ---------------- */
  var RE = 84.39,
    RA = 36.5,
    XI = 4.88,
    CX = XI + RA,
    META = 100,
    Z1 = META,
    Z0 = META - RE,
    LARGO = 2 * RE + 2 * Math.PI * RA,
    W = 1.22;
  // s metros desde la meta (sigue en +z, dobla a la izquierda: +x); lado = cuanto hacia afuera
  function ruta(s, d) {
    d = d || 0;
    s = (s % LARGO + LARGO) % LARGO;
    var r = RA + d,
      a;
    if (s < Math.PI * RA) {
      a = s / RA;
      return [CX - Math.cos(a) * r, Z1 + Math.sin(a) * r, [-Math.cos(a), 0, Math.sin(a)]];
    }
    s -= Math.PI * RA;
    if (s < RE) return [CX + r, Z1 - s, [1, 0, 0]];
    s -= RE;
    if (s < Math.PI * RA) {
      a = s / RA;
      return [CX + Math.cos(a) * r, Z0 - Math.sin(a) * r, [Math.cos(a), 0, -Math.sin(a)]];
    }
    return [CX - r, Z0 + s - Math.PI * RA, [-1, 0, 0]];
  }
  var PASOS = function () {
    var L = [],
      i;
    for (i = 0; i <= 36; i++) L.push(Math.PI * RA * i / 36);
    for (i = 1; i <= 6; i++) L.push(Math.PI * RA + RE * i / 6);
    for (i = 1; i <= 36; i++) L.push(Math.PI * RA + RE + Math.PI * RA * i / 36);
    for (i = 1; i <= 6; i++) L.push(2 * Math.PI * RA + RE + RE * i / 6 - (i === 6 ? 1e-4 : 0));
    return L;
  }();
  function banda(m, d0, d1, y0, y1, c, tipo, n) {
    var a = null,
      col = C.colorL(c);
    PASOS.forEach(function (s) {
      var p = ruta(s, d0),
        q = ruta(s, d1),
        N = n === 'cara' ? mul(p[2], -1) : U,
        A = m.v([p[0], y0, p[1]], N, col, tipo || 0),
        B = m.v([q[0], y1, q[1]], N, col, tipo || 0);
      if (a) m.cuad(a[0], a[1], B, A);
      a = [A, B];
    });
  }
  C.PISTA = {
    META: META,
    LARGO: LARGO,
    RA: RA,
    CX: CX,
    ruta: ruta,
    carril: function (i) {
      return XI - W * (i + 0.5);
    },
    lugar: {
      alto: function () {
        return -0.03;
      },
      centro: [10, 50],
      rumbo: 0,
      largo: [-70, 70],
      ancho: [-60, 60],
      paso: 2.4,
      lejos: 420,
      arena: 0x6A9446,
      arena2: 0x56803A,
      ondas: 0,
      vuela: 0,
      suelo: 'pasto',
      siega: 5.5
    }
  };
  C.lugarEstadio = function (x, z, m) {
    return Object.assign({}, C.PISTA.lugar, {
      centro: [x, z],
      largo: [-18, 18],
      ancho: [-14, 14],
      paso: 0.6
    }, m || {});
  };

  /* ---------------- la gente de lejos: un torso, una cabeza y a veces los brazos arriba ---------------- */
  var ROPA = [0xF4F1EA, 0xFFC800, 0x2B6FC4, 0xE03A2F, 0x6E7680, 0x3E8E5A, 0xD98A3A, 0x8A5FA8, 0xE8D8B8, 0x27304C].map(function (h) {
      return C.colorL(h);
    }),
    PIEL = [0xF0D2B4, 0xD9A67E, 0x9C6A48, 0x6A4630].map(function (h) {
      return C.colorL(h);
    });
  function carton(m, p, n, s) {
    var t = [n[2], 0, -n[0]],
      q = function (a, b, c, d, co, k) {
        var N = norma([n[0], 0.35, n[2]]),
          V = function (x, y) {
            return m.v([p[0] + t[0] * x + n[0] * k, p[1] + y, p[2] + t[2] * x + n[2] * k], N, co, 0);
          },
          o = [V(a, c), V(b, c), V(b * 0.9, d), V(a * 0.9, d)];
        m.cuad(o[0], o[1], o[2], o[3]);
        m.cuad(o[3], o[2], o[1], o[0]);
      },
      co = ROPA[Math.floor(azar(s) * 10)],
      pi = PIEL[Math.floor(azar(s + 3) * 4)];
    q(-0.21, 0.21, 0, 0.58, co, 0);
    q(-0.10, 0.10, 0.60, 0.86, pi, 0.03);
    if (azar(s + 5) < 0.28) {
      q(-0.27, -0.19, 0.42, 1.05, co, 0.05);
      q(0.19, 0.27, 0.42, 1.05, co, 0.05);
    }
  }
  var DT = 9.76 + 6.5,
    TOR = null;
  function tribunas(ob, o) {
    pon(ob, 'esTri', function () {
      var m = new C.Malla(),
        i;
      banda(m, DT - 0.1, DT - 0.1, -0.03, 1.15, 0x27304C, 0, 'cara');
      banda(m, DT - 0.13, DT - 0.13, 0.92, 1.15, AM, 0, 'cara');
      for (i = 0; i < 16; i++) {
        var d = DT + i * 0.86,
          y = 1.05 + i * 0.52;
        banda(m, d, d, y - 0.52, y, 0x5A6478, 0, 'cara');
        banda(m, d, d + 0.86, y, y, i % 2 ? 0x79849A : 0x707B92);
      }
      banda(m, DT + 13.8, DT + 13.8, 8.8, 13.5, 0x3A4460, 0, 'cara');
      banda(m, DT + 5, DT + 16, 14.6, 12.9, 0xF0F0EC);
      banda(m, DT + 16, DT + 5, 12.7, 14.4, 0xB8C0CC);
      banda(m, DT + 5, DT + 5, 14.3, 14.8, AM, 0, 'cara');
      return m.geo();
    }, ID, L0);
    pon(ob, 'esGen', function () {
      var m = new C.Malla(),
        i,
        s;
      for (i = 0; i < 15; i++) for (s = 0.5; s < LARGO; s += 0.70) {
        var h = i * 977 + s * 3.3,
          d = DT + i * 0.86 + 0.42,
          k = s * 1;
        if (azar(h) < 0.10 || Math.floor(s / 0.7) % 26 === 0) continue;
        var q = ruta(k, d);
        carton(m, [q[0], 1.10 + i * 0.52, q[1]], mul(q[2], -1), h);
      }
      return m.geo();
    }, ID, L0);
    pon(ob, 'esCol', function () {
      var m = new C.Malla(),
        i;
      for (i = 0; i < 44; i++) {
        var s = i / 44 * LARGO,
          a = ruta(s, DT + 14.5),
          b = ruta(s, DT + 6);
        m.viga([a[0], 0, a[1]], [a[0], 13.2, a[1]], 0.22, 0.22, C.colorL(0xDDE0E4), 0, [a[2][0], 0, a[2][2]]);
        m.viga([a[0], 12.8, a[1]], [b[0], 14.4, b[1]], 0.12, 0.2, C.colorL(0xDDE0E4), 0, U);
      }
      return m.geo();
    }, ID, L0);
    TOR = TOR || C.senal('esTor', [['TOR', 0.62, '#14110F', '', 0.5]], 3.6, 0.86, {
      fondo: '#FFC800',
      borde: '#14110F',
      y: 0,
      postes: false,
      poste: 0xD9D6CE
    });
    for (var i = 0; i < 16; i++) {
      var s = (i + 0.5) / 16 * LARGO,
        q = ruta(s, DT - 0.22);
      C.ponSenal(ob, 'esT' + i, TOR, [q[0], 0.06, q[1]], Math.atan2(-q[2][0], -q[2][2]) / G2R);
    }
    if (o.focos) pon(ob, 'esFoc', function () {
      var m = new C.Malla(),
        i;
      for (i = 0; i < 120; i++) {
        var q = ruta(i / 120 * LARGO, DT + 4.9);
        C.bulto(m, [q[0], 14.1, q[1]], 0.34, i, C.colorL(0xFFF8E6), 7, {
          d: 1,
          ru: 0,
          ey: 0.6
        });
      }
      return m.geo();
    }, ID, L0);
  }
  G.estadio = function (ob, o) {
    o = o || {};
    pon(ob, 'esPista', function () {
      var m = new C.Malla(),
        i,
        c = C.colorL(TAR),
        q;
      banda(m, -0.02, 9.80, 0, 0, TAR);
      [[Z0 - 14, Z0], [Z1, Z1 + 16]].forEach(function (z) {
        m.viga([XI - 4.88, -0.020, z[0]], [XI - 4.88, -0.020, z[1]], 4.88, 0.018, c, 0, U);
      });
      return m.geo();
    }, ID, L0);
    pon(ob, 'esRaya', function () {
      var m = new C.Malla(),
        i;
      for (i = 0; i <= 8; i++) {
        banda(m, i * W - 0.028, i * W + 0.028, 0.006, 0.006, BL);
        m.viga([XI - i * W, 0.005, Z0 - 14], [XI - i * W, 0.005, Z0], 0.028, 0.001, C.colorL(BL), 0, U);
      }
      m.viga([XI - 9.76, 0.006, META], [XI, 0.006, META], 0.045, 0.001, C.colorL(BL), 0, U);
      m.viga([XI - 9.76, 0.006, 0], [XI, 0.006, 0], 0.03, 0.001, C.colorL(BL), 0, U);
      m.viga([XI - 9.76, 0.006, -10], [XI, 0.006, -10], 0.03, 0.001, C.colorL(BL), 0, U);
      return m.geo();
    }, ID, L0);
    tribunas(ob, o);
  };
  C.destellos = function (e, t, k) {
    for (var i = 0; i < 22; i++) {
      var c = t * 1.2 + i * 0.37,
        n = Math.floor(c),
        f = c - n;
      if (f > 0.2) continue;
      var j = Math.floor(azar(n * 7 + i) * 14),
        q = ruta(azar(n * 3.1 + i * 7) * LARGO, DT + j * 0.86);
      e(q[0], 1.9 + j * 0.52, q[1], 0.75 * (1 - f / 0.2), 0, 1, 3, i, 0.95, 0.97, 1, 0.9 * (k == null ? 1 : k));
    }
  };

  /* ---------------- los implementos ---------------- */
  // la calle de carrera para los saltos y la jabalina (en el pasto)
  G.calle = function (ob, id, p, w, l) {
    pon(ob, id, function () {
      return C.juntar([P.caja(w, 0.02, l, TAR, 0, [0, -0.012, l / 2]), P.caja(0.05, 0.004, l, BL, 0, [-w / 2 + 0.03, 0.002, l / 2]), P.caja(0.05, 0.004, l, BL, 0, [w / 2 - 0.03, 0.002, l / 2])]);
    }, C.Mt(p, 0), L0);
  };
  G.tacos = function (ob, id, p, ry) {
    pon(ob, id, function () {
      return C.juntar([P.caja(0.055, 0.03, 0.78, 0x3A3F4A, 3, [0, 0.018, -0.62]), P.caja(0.13, 0.13, 0.035, AM, 12, [0.095, 0.085, -0.52], [-38, 0, 0]), P.caja(0.13, 0.13, 0.035, AM, 12, [-0.095, 0.085, -0.80], [-38, 0, 0]), P.caja(0.05, 0.05, 0.12, 0x3A3F4A, 3, [0.095, 0.045, -0.57]), P.caja(0.05, 0.05, 0.12, 0x3A3F4A, 3, [-0.095, 0.045, -0.85])]);
    }, C.Mt(p, ry || 0), {
      g: 'tacos',
      linea: 0.0011
    });
  };
  // la valla de 1,067 m; cae: grados que se va de frente
  G.vallaA = function (ob, id, p, cae) {
    pon(ob, id, function () {
      var L = [P.caja(1.18, 0.07, 0.022, BL, 12, [0, 1.032, 0]), P.caja(0.045, 1.0, 0.03, 0xD8DCE0, 3, [-0.53, 0.5, 0.005]), P.caja(0.045, 1.0, 0.03, 0xD8DCE0, 3, [0.53, 0.5, 0.005]), P.caja(0.05, 0.035, 0.70, 0xD8DCE0, 3, [-0.53, 0.018, -0.34]), P.caja(0.05, 0.035, 0.70, 0xD8DCE0, 3, [0.53, 0.018, -0.34]), P.caja(1.06, 0.03, 0.03, 0xD8DCE0, 3, [0, 0.52, 0.005])];
      [-0.45, 0, 0.45].forEach(function (x) {
        L.push(P.caja(0.17, 0.072, 0.025, NE, 12, [x, 1.032, 0]));
      });
      return C.juntar(L);
    }, C.Mr(p, cae || 0, 0, 0), {
      g: 'vallaA',
      linea: 0.0011
    });
  };
  G.fosoSalto = function (ob, id, p) {
    pon(ob, id, function () {
      return C.juntar([P.caja(3.1, 0.05, 0.14, BL, 0, [0, 0.0, 0]), P.caja(3.1, 0.05, 0.14, BL, 0, [0, 0, 8.6]), P.caja(0.14, 0.05, 8.7, BL, 0, [-1.5, 0, 4.3]), P.caja(0.14, 0.05, 8.7, BL, 0, [1.5, 0, 4.3])]);
    }, C.Mt(p, 0), {
      linea: 0.0012
    });
    pon(ob, id + 'a', function () {
      var m = new C.Malla(),
        n = 26,
        i,
        j,
        a = [];
      for (i = 0; i <= n; i++) {
        var f = [];
        for (j = 0; j <= n * 2; j++) {
          var x = -1.44 + 2.88 * i / n,
            z = 0.06 + 8.48 * j / n / 2,
            h = 0.018 * Math.sin(x * 9 + z * 3) * Math.sin(z * 5) + 0.014 * azar(i * 31 + j * 7);
          f.push(m.v([x, h - 0.004, z], norma([-0.4 * Math.cos(x * 9 + z * 3) * Math.sin(z * 5), 1, 0.3 * azar(i + j * 3) - 0.15]), C.colorL(0xE6CE9A), 0));
        }
        if (i) for (j = 0; j < n * 2; j++) m.cuad(a[j], a[j + 1], f[j + 1], f[j]);
        a = f;
      }
      return m.geo();
    }, C.Mt(p, 0), L0);
  };
  G.tablaBatida = function (ob, id, p) {
    pon(ob, id, function () {
      return C.juntar([P.caja(1.22, 0.02, 0.20, BL, 12, [0, 0.0, 0]), P.caja(1.22, 0.022, 0.10, RO, 12, [0, 0.0, 0.15])]);
    }, C.Mt(p, 0), {
      linea: 0.0010
    });
  };
  function colchon(w, h, l, c) {
    var L = [],
      i;
    for (i = 0; i < 2; i++) L.push(P.blando([(i - 0.5) * w / 2, h / 2, 0], [w / 4 - 0.01, h / 2, l / 2], 0.09, c, 2));
    L.push(P.blando([0, h * 0.97, 0], [w / 2 - 0.06, 0.035, l / 2 - 0.06], 0.03, AM, 2));
    return L;
  }
  // el salto de altura: p = debajo del centro de la barra; h alto; cae 0..1 la barra se va
  function barraS(ob, id, p, h, w, cae, u) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        i;
      for (i = 0; i < 8; i++) m.tubo([[-w / 2 + w * i / 8, 0, 0], [-w / 2 + w * (i + 0.5) / 8, 0, 0], [-w / 2 + w * (i + 1) / 8, 0, 0]], 0.016, C.colorL(i % 2 ? BL : RO), 12, 10);
      return m.geo();
    }, C.Mr([p[0], p[1] + Math.max(0.1, h - 3.2 * cae * cae), p[2] + 0.9 * cae], 40 * cae, 14 * cae, -32 * cae), {
      g: 'barraS' + w,
      linea: 0.0010
    });
  }
  G.altura = function (ob, id, p, h, cae) {
    pon(ob, id, function () {
      var L = colchon(5.0, 0.72, 3.0, AZ);
      L.forEach(function (q) {
        q.prims = q.prims;
      });
      return C.juntar(L);
    }, C.Mt([p[0], p[1], p[2] + 1.72], 0), {
      linea: 0.0014
    });
    pon(ob, id + 'p', function () {
      return C.juntar([-1, 1].reduce(function (L, s) {
        return L.concat([P.cil(0.028, 0.028, 2.5, 0xE8EAEC, 3, [s * 2.05, 1.25, 0], null, 14), P.caja(0.5, 0.05, 0.42, 0x3A3F4A, 3, [s * 2.05, 0.03, -0.05]), P.caja(0.09, 0.05, 0.06, NE, 12, [s * 2.02, h - 0.045, 0])]);
      }, []));
    }, C.Mt(p, 0), {
      linea: 0.0012
    });
    barraS(ob, id + 'b', p, h, 4.0, cae || 0);
  };
  G.saltoG = function (ob, id, p, h, cae) {
    pon(ob, id, function () {
      return C.juntar(colchon(5.6, 0.82, 5.0, AZ).concat([P.blando([-1.75, 0.32, -3.0], [1.05, 0.32, 0.62], 0.09, AZ, 2), P.blando([1.75, 0.32, -3.0], [1.05, 0.32, 0.62], 0.09, AZ, 2)]));
    }, C.Mt([p[0], p[1], p[2] + 3.0], 0), {
      linea: 0.0014
    });
    pon(ob, id + 'p', function () {
      return C.juntar([-1, 1].reduce(function (L, s) {
        return L.concat([P.cil(0.045, 0.045, h + 0.5, 0xE8EAEC, 3, [s * 2.35, (h + 0.5) / 2, 0.3], null, 16), P.caja(0.6, 0.10, 0.9, 0x3A3F4A, 3, [s * 2.55, 0.05, 0.3]), P.caja(0.12, 0.06, 0.34, NE, 12, [s * 2.25, h - 0.05, 0.15])]);
      }, []).concat([P.caja(0.6, 0.03, 0.75, 0x9BA0A6, 3, [0, 0.0, -0.35])]));
    }, C.Mt(p, 0), {
      linea: 0.0013
    });
    barraS(ob, id + 'b', p, h, 4.5, cae || 0);
  };
  // la garrocha: de A (abajo) a B (la mano de arriba), doblada hacia "hacia". Devuelve punto(f) desde A
  var LP = 4.7;
  C.garrocha = function (A, B, hacia, sobra) {
    var d = sub(B, A),
      c = Math.min(ve.largo(d), LP * 0.9995),
      Y = norma(d),
      Zb = norma(sub(hacia, mul(Y, ve.dot(hacia, Y)))),
      lo = 0.001,
      hi = 3.4,
      i,
      f;
    for (i = 0; i < 26; i++) {
      f = (lo + hi) / 2;
      if (2 / f * Math.sin(f / 2) > c / LP) lo = f;else hi = f;
    }
    var R = LP / f,
      n = Math.round(f / 0.06);
    return {
      f: f,
      n: n,
      A: A,
      Y: Y,
      Z: Zb,
      sobra: sobra || 0.12,
      punto: function (q) {
        var a = f * (q - 0.5),
          y = R * Math.sin(a) + c / 2,
          z = R * (Math.cos(a) - Math.cos(f / 2));
        return add(A, add(mul(Y, y), mul(Zb, z)));
      },
      dir: function (q) {
        var a = f * (q - 0.5);
        return norma(add(mul(Y, Math.cos(a)), mul(Zb, -Math.sin(a))));
      }
    };
  };
  G.garrocha = function (ob, id, V) {
    var n = V.n;
    pon(ob, id, function () {
      var m = new C.Malla(),
        f = Math.max(0.002, n * 0.06),
        R = LP / f,
        L = [],
        i,
        q = function (u) {
          var a = f * (u - 0.5);
          return [0, R * Math.sin(a) + R * Math.sin(f / 2), R * (Math.cos(a) - Math.cos(f / 2))];
        };
      for (i = 0; i <= 26; i++) L.push(q(i / 26 * (1 + V.sobra / LP)));
      m.tubo(L, 0.0185, C.colorL(AM), 12, 14);
      m.tubo([q(0.80), q(0.90), q(1.0)], 0.0205, C.colorL(NE), 2, 14);
      m.tubo([q(0), q(0.012), q(0.024)], 0.027, C.colorL(NE), 2, 12);
      return m.geo();
    }, C.Me(V.A, cruz(V.Y, V.Z), V.Y, V.Z), {
      g: 'gar' + n,
      linea: 0.0010
    });
  };
  G.circulo = function (ob, id, p, r) {
    pon(ob, id, function () {
      var L = [P.cil(r, r, 0.04, 0xC9C6BE, 0, [0, -0.012, 0], null, 56), {
        geo: new T3.TorusGeometry(r, 0.022, 8, 64),
        color: BL,
        tipo: 3,
        p: [0, 0.008, 0],
        r: [90, 0, 0]
      }];
      return C.juntar(L);
    }, C.Mt(p, 0), {
      linea: 0.0009
    });
  };
  G.contencion = function (ob, id, p) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        A = null;
      for (i = 0; i < 14; i++) {
        var a = (-33 + 66 * i / 14) * G2R,
          b = (-33 + 66 * (i + 1) / 14) * G2R;
        m.viga([Math.sin(a) * 1.13, 0.045, Math.cos(a) * 1.13], [Math.sin(b) * 1.13, 0.045, Math.cos(b) * 1.13], 0.05, 0.055, C.colorL(BL), 12, U);
      }
      return m.geo();
    }, C.Mt(p, 0), {
      linea: 0.0011
    });
  };
  G.sector = function (ob, id, p) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        a = 17.5 * G2R;
      [-1, 1].forEach(function (s) {
        m.viga([0, 0.004, 0], [s * Math.sin(a) * 60, 0.004, Math.cos(a) * 60], 0.03, 0.001, C.colorL(BL), 0, U);
      });
      [10, 15, 20, 30, 40, 50].forEach(function (r) {
        for (i = 0; i < 14; i++) {
          var b = -a + 2 * a * i / 14,
            c = -a + 2 * a * (i + 1) / 14;
          m.viga([Math.sin(b) * r, 0.004, Math.cos(b) * r], [Math.sin(c) * r, 0.004, Math.cos(c) * r], 0.03, 0.001, C.colorL(BL), 0, U);
        }
      });
      return m.geo();
    }, C.Mt(p, 0), L0);
  };
  G.jaula = function (ob, id, p) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        j,
        k,
        H = 4.0,
        N = 7,
        q = function (i) {
          var a = (52 + 256 * i / N) * G2R;
          return [Math.sin(a) * 3.3, Math.cos(a) * 3.3];
        },
        red = C.colorL(0xE4E8EC);
      for (i = 0; i <= N; i++) {
        var a = q(i);
        m.tubo([[a[0], 0, a[1]], [a[0], H / 2, a[1]], [a[0], H + 0.1, a[1]]], 0.035, C.colorL(0x3E8E5A), 3, 10);
        if (i < N) {
          var b = q(i + 1);
          for (j = 0; j <= 16; j++) m.viga([a[0], H * j / 16, a[1]], [b[0], H * j / 16, b[1]], 0.005, 0.005, red, 0, U);
          for (k = 1; k < 12; k++) {
            var x = lerp(a[0], b[0], k / 12),
              z = lerp(a[1], b[1], k / 12);
            m.viga([x, 0, z], [x, H, z], 0.005, 0.005, red, 0, [1, 0, 0.3]);
          }
        }
      }
      return m.geo();
    }, C.Mt(p, 0), L0);
  };
  G.bala = function (ob, id, p) {
    pon(ob, id, function () {
      return C.juntar([P.bola(0.060, 0x5A6068, 3)]);
    }, C.Mt(p, 0), {
      g: 'balaA',
      linea: 0.0010
    });
  };
  G.disco = function (ob, id, p, X, Y, Z) {
    pon(ob, id, function () {
      return C.juntar([P.torno([[0, -0.022], [0.055, -0.021], [0.10, -0.010], [0.110, 0], [0.10, 0.010], [0.055, 0.021], [0, 0.022]], AM, 12, [0, 0, 0], null, 44), P.cil(0.030, 0.030, 0.047, AC, 3, [0, 0, 0], null, 24), {
        geo: new T3.TorusGeometry(0.106, 0.0065, 8, 48),
        color: AC,
        tipo: 3,
        p: [0, 0, 0],
        r: [90, 0, 0]
      }]);
    }, X ? C.Me(p, X, Y, Z) : C.Mt(p, 0), {
      g: 'discoA',
      linea: 0.0010
    });
  };
  // p = el agarre; d = hacia donde apunta
  G.jabalina = function (ob, id, p, d) {
    d = norma(d);
    var X = norma(cruz(Math.abs(d[1]) > 0.95 ? [1, 0, 0] : U, d));
    pon(ob, id, function () {
      var m = new C.Malla();
      m.tubo([[0, 0, -1.55], [0, 0, -0.8], [0, 0, 0], [0, 0, 0.6], [0, 0, 1.0]], function (u) {
        return 0.006 + 0.0085 * Math.sin(Math.PI * clamp(0.08 + 0.84 * u, 0, 1));
      }, C.colorL(AM), 12, 12);
      m.tubo([[0, 0, 0.8], [0, 0, 0.95], [0, 0, 1.08]], function (u) {
        return 0.0115 * (1 - u * 0.95) + 0.001;
      }, C.colorL(AC), 3, 12);
      m.tubo([[0, 0, -0.08], [0, 0, 0], [0, 0, 0.08]], 0.0175, C.colorL(NE), 2, 14);
      m.tubo([[0, 0, -0.75], [0, 0, -0.7], [0, 0, -0.65]], 0.0150, C.colorL(RO), 12, 12);
      return m.geo();
    }, C.Me(p, X, cruz(d, X), d), {
      g: 'jabA',
      linea: 0.0010
    });
  };
  var NUMS = {};
  G.podio = function (ob, id, p) {
    pon(ob, id, function () {
      return C.juntar([P.caja(1.05, 0.62, 0.9, BL, 12, [0, 0.31, 0]), P.caja(1.05, 0.40, 0.9, BL, 12, [1.07, 0.20, 0]), P.caja(1.05, 0.26, 0.9, BL, 12, [-1.07, 0.13, 0]), P.caja(1.07, 0.04, 0.92, AM, 12, [0, 0.61, 0]), P.caja(1.07, 0.04, 0.92, 0xC4C9CE, 12, [1.07, 0.39, 0]), P.caja(1.07, 0.04, 0.92, 0xB8763A, 12, [-1.07, 0.25, 0])]);
    }, C.Mt(p, 0), {
      linea: 0.0014
    });
    [[1, 0, 0.12, 0.40], [2, 1.07, 0.04, 0.28], [3, -1.07, 0.02, 0.19]].forEach(function (q) {
      NUMS[q[0]] = NUMS[q[0]] || C.senal('podN' + q[0], [[String(q[0]), q[3] * 0.92, '#14110F', '', 0.5]], q[3], q[3], {
        fondo: '#F4F1EA',
        borde: '#F4F1EA',
        y: 0,
        postes: false,
        poste: BL
      });
      C.ponSenal(ob, id + q[0], NUMS[q[0]], [p[0] + q[1], p[1] + q[2], p[2] + 0.462], 0);
    });
  };

  /* ---------------- los cuadros clave ---------------- */
  var BASE = {
    o: [0, 0.955, 0],
    g: [0, 0, 0],
    pe: [0, 0, 0],
    ab: [0, 0, 0],
    to: [0, 0, 0],
    cu: [0, 0, 0],
    ca: [0, 0, 0],
    L: [0.09, -0.867, 0, 0, 0],
    R: [-0.09, -0.867, 0, 0, 0],
    bL: [10, 12, 30, 0],
    bR: [10, 12, 30, 0],
    h: [0, 0]
  };
  C.clave = function (t, L) {
    var n = L.length,
      i = 0,
      r = {},
      k;
    t = clamp(t, L[0][0], L[n - 1][0]);
    while (i < n - 2 && t >= L[i + 1][0]) i++;
    var A = L[i],
      B = L[Math.min(n - 1, i + 1)],
      a = L[Math.max(0, i - 1)],
      b = L[Math.min(n - 1, i + 2)],
      h = Math.max(1e-4, B[0] - A[0]),
      u = clamp((t - A[0]) / h, 0, 1),
      u2 = u * u,
      u3 = u2 * u,
      da = Math.max(1e-4, B[0] - a[0]),
      db = Math.max(1e-4, b[0] - A[0]);
    for (k in BASE) r[k] = BASE[k].map(function (v, j) {
      var q = function (e) {
          return e[1][k] && e[1][k][j] != null ? e[1][k][j] : v;
        },
        y0 = q(A),
        y1 = q(B),
        m0 = i === 0 ? 0 : (y1 - q(a)) / da * h,
        m1 = i >= n - 2 ? 0 : (q(b) - y0) / db * h,
        d = y1 - y0;
      if (i > 0 && (y0 - q(a)) * d <= 0) m0 = 0;
      if (i < n - 2 && (q(b) - y1) * d <= 0) m1 = 0;
      return (2 * u3 - 3 * u2 + 1) * y0 + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * y1 + (u3 - u2) * m1;
    });
    return r;
  };
  function eje(g, ry) {
    var q = new T3.Quaternion().setFromEuler(new T3.Euler(g[1] * G2R, (g[0] + (ry || 0)) * G2R, 0, 'YXZ')).multiply(new T3.Quaternion().setFromAxisAngle(new T3.Vector3(0, 1, 0), g[2] * G2R)),
      f = function (a) {
        var v = new T3.Vector3(a[0], a[1], a[2]).applyQuaternion(q);
        return [v.x, v.y, v.z];
      };
    return {
      X: f([1, 0, 0]),
      Y: f([0, 1, 0]),
      Z: f([0, 0, 1])
    };
  }
  C.cuerpoEn = function (S, K, o) {
    o = o || {};
    var E = eje(K.g, S.rumbo || 0),
      w = S.w(K.o[0], K.o[1], K.o[2]),
      q = {
        o: w,
        rumbo: K.g[0] + (S.rumbo || 0),
        ejes: E,
        pelvis: K.pe,
        abdomen: K.ab,
        torax: K.to,
        cuello: K.cu,
        cabeza: K.ca,
        hombroL: K.h[0],
        hombroR: K.h[1]
      };
    ['L', 'R'].forEach(function (n) {
      var f = K[n],
        b = K['b' + n],
        p = add(w, add(mul(E.X, f[0]), add(mul(E.Y, f[1]), mul(E.Z, f[2]))));
      if (o.piso != null) p[1] = Math.max(p[1], o.piso + 0.088 + 0.0016 * Math.max(0, f[3]));
      q['pie' + n] = {
        p: p,
        cab: f[3],
        gira: n === 'L' ? 6 : -6,
        punta: Math.max(0, f[3] * 0.4),
        polo: f[4] ? add(mul(E.X, (n === 'L' ? 1 : -1) * f[4]), E.Z) : E.Z
      };
      q['brazo' + n] = {
        flex: b[0],
        abre: b[1],
        codo: b[2],
        giro: b[3],
        adentro: 0.3,
        muneca: [0, 0]
      };
    });
    return q;
  };
  C.sitioA = function (p, rumbo) {
    var s = C.sitio(p, rumbo || 0);
    return {
      w: s.w,
      d: s.d,
      rumbo: rumbo || 0,
      p: p
    };
  };

  // el actor que corre y llega con el pie izquierdo a la batida en el punto z (del sitio S) cuando su reloj marca 9 s
  C.hasta = function (S, x, z, b) {
    var A = C.actor(C.CORRE, Object.assign({}, C.VELOZ, b || {})),
      w = S.w(x, 0, z),
      d = S.d(0, 0, 1);
    A.fase = A.d - A.f * 9;
    A.fase -= Math.floor(A.fase);
    A.rumbo = S.rumbo;
    A.x = w[0] - d[0] * A.v * 9;
    A.z = w[2] - d[2] * A.v * 9;
    return A;
  };

  /* ---------------- la salida ---------------- */
  // k 0 "a sus puestos" .. 1 "listos" (la cadera arriba)
  C.enTacos = function (t, o) {
    var S = C.sitioA(o.p, o.rumbo),
      k = o.k || 0,
      r = 0.006 * Math.sin(t * 3),
      q = {
        o: S.w(0, lerp(0.56, 0.90, k) + r, lerp(-0.50, -0.38, k)),
        rumbo: S.rumbo,
        pelvis: [lerp(58, 92, k), 0, 0],
        abdomen: [lerp(14, 6, k), 0, 0],
        torax: [lerp(10, 2, k), 0, 0],
        cuello: [-22, 0, 0],
        cabeza: [lerp(-14, -26, k) - (o.mira || 0), 0, 0],
        hombroL: 3,
        hombroR: 3
      };
    q.pieL = {
      p: S.w(0.10, 0.165, -0.60),
      cab: 52,
      punta: 26,
      polo: S.d(0.12, -0.2, 1)
    };
    q.pieR = {
      p: S.w(-0.10, 0.175, -0.90),
      cab: 62,
      punta: 30,
      polo: S.d(-0.12, -0.3, 1)
    };
    [['L', 1], ['R', -1]].forEach(function (n) {
      var s = n[1];
      C.lleva(q, n[0], S.w(s * 0.245, 0.105, -0.03), 1, {
        polo: S.d(s * 0.6, 0.1, -1),
        dedos: S.d(s * 0.10, -0.90, 0.42),
        pulgar: S.d(-s, 0, 0.1)
      });
    });
    return q;
  };
  // de los tacos a correr: te = segundos desde el disparo; A = el actor (su z arranca en la linea)
  // los dos brazos de una pose escritos como mano + codo, para mezclarlos sin que el antebrazo salte
  C.brazosP = function (q) {
    var F = C.esqueleto(q),
      r = Object.assign({}, q);
    ['L', 'R'].forEach(function (n) {
      var m = F['mano' + n],
        h = F['brazo' + n].o,
        c = F['ante' + n].o;
      r['brazo' + n] = {
        p: m.o,
        polo: norma(sub(c, mul(add(h, m.o), 0.5))),
        dedos: mul(m.Y, -1),
        pulgar: m.Z
      };
    });
    return r;
  };
  C.salida = function (te, o, A) {
    if (te <= 0) return C.enTacos(te + 9, Object.assign({}, o, {
      k: o.k == null ? 1 : o.k
    }));
    var S = C.sitioA(o.p, o.rumbo),
      x = te < 1.4 ? 2.9 * te * te : 2.9 * 1.96 + 8.12 * (te - 1.4),
      T = Math.max(0, x) / A.v,
      p = C.locomocion(T, A),
      ech = 1 - suave(0.1, 1.7, te);
    p.pelvis = [p.pelvis[0] + 34 * ech, p.pelvis[1], p.pelvis[2]];
    p.torax = [p.torax[0] + 6 * ech, p.torax[1], p.torax[2]];
    p.cabeza = [p.cabeza[0] - 12 * ech, p.cabeza[1], p.cabeza[2]];
    p.o = add(p.o, [0, -0.10 * ech, 0]);
    p.brazoL.abre += 10 * ech;
    p.brazoR.abre += 10 * ech;
    var kk = suave(0, 0.42, te);
    return kk >= 1 ? p : C.mezclaPose(C.brazosP(C.enTacos(9, Object.assign({}, o, {
      k: 1
    }))), C.brazosP(p), kk);
  };
  C.VELOZ = {
    v: 8.6,
    f: 2.1,
    d: 0.23,
    alza: 0.50,
    incl: 9,
    brazo: 56,
    codo: 86,
    osc: 0.040,
    abre: 21,
    ancho: 0.04,
    giroP: 11,
    giroT: 11,
    adentro: 0.02
  };

  /* ---------------- las vallas: cada dos ciclos, una valla (9,14 m) ---------------- */
  // la pierna de ataque (R) sube con la rodilla y se estira hacia adelante; la de paso (L) sale abierta de lado, con la rodilla doblada, y vuelve por delante del pecho.
  // Entre valla y valla van los tres pasos de siempre (sin patinar): el vuelo dura FV del ciclo y el resto es carrera. A.valla = la z de la primera valla
  var FV = 0.32,
    KV = [[0, {
      o: [0, 1.08, 0],
      pe: [12, 0, 0],
      ab: [6, 0, 0],
      to: [8, 0, 0],
      ca: [-18, 0, 0],
      L: [0.08, -0.84, -0.44, 62],
      R: [-0.10, -0.40, 0.34, 4],
      bL: [70, 24, 62, 0],
      bR: [-34, 26, 84, 0]
    }], [0.28, {
      o: [0, 1.30, 0],
      pe: [24, 0, 0],
      ab: [16, -3, 0],
      to: [16, -4, 0],
      cu: [-14, 0, 0],
      ca: [-26, 0, 0],
      L: [0.16, -0.70, -0.62, 66, 0.3],
      R: [-0.10, -0.06, 0.70, -12],
      bL: [104, 14, 20, 0],
      bR: [-34, 34, 88, 0]
    }], [0.52, {
      o: [0, 1.39, 0],
      pe: [28, 0, 0],
      ab: [20, -4, 0],
      to: [20, -5, 0],
      cu: [-16, 0, 0],
      ca: [-32, 0, 0],
      L: [0.42, -0.30, -0.50, 34, 0.9],
      R: [-0.10, -0.16, 0.82, -10],
      bL: [92, 24, 24, 0],
      bR: [-24, 42, 88, 0]
    }], [0.74, {
      o: [0, 1.30, 0],
      pe: [20, 0, 0],
      ab: [12, 2, 0],
      to: [12, 4, 0],
      cu: [-10, 0, 0],
      ca: [-22, 0, 0],
      L: [0.46, -0.16, -0.16, 18, 1.1],
      R: [-0.10, -0.62, 0.62, 2],
      bL: [34, 56, 52, 0],
      bR: [6, 34, 90, 0]
    }], [1, {
      o: [0, 1.09, 0],
      pe: [10, 0, 0],
      ab: [5, 3, 0],
      to: [6, 5, 0],
      ca: [-14, 0, 0],
      L: [0.22, -0.34, 0.24, 8, 0.5],
      R: [-0.09, -0.97, 0.10, 26],
      bL: [-24, 34, 84, 0],
      bR: [44, 20, 90, 0]
    }]];
  C.pasaValla = function (T, A) {
    var v = A.v,
      P = 9.14 / v,
      z = A.z + v * T,
      w = (z - (A.valla == null ? A.z + 2.4 : A.valla)) / 9.14 + 0.60 * FV,
      n = Math.floor(w),
      t0 = T - (w - n) * P,
      tv = FV * P,
      d = T - t0,
      f = 1.70 / (P - tv),
      baja = t0 + tv;
    var B = Object.assign({}, A, {
        f: f
      }),
      carrera = function (t, land) {
        return C.locomocion(t, Object.assign(B, {
          fase: 0.5 - f * land
        }));
      },
      corre = function (p, dz) {
        if (!dz) return p;
        var q = Object.assign({}, p, {
          o: add(p.o, [0, 0, dz])
        });
        ['L', 'R'].forEach(function (S) {
          q['pie' + S] = Object.assign({}, p['pie' + S], {
            p: add(p['pie' + S].p, [0, 0, dz])
          });
        });
        return q;
      };
    if (d >= tv) {
      var r = carrera(T, baja),
        x = (d - tv) / (P - tv);
      r.o = add(r.o, [0, 0.03 * (1 - suave(0, 0.12, x)) + 0.07 * suave(0.88, 1, x), 0]);
      return r;
    }
    var u = d / tv,
      K = C.clave(u, KV),
      q = C.cuerpoEn(C.sitioA([A.x, 0, z], 0), K, {}),
      ab = suave(0.24, 0.52, u) * (1 - suave(0.80, 1, u));
    q.pieL.ladea = 34 * ab;
    q.pieL.gira = 6 + 46 * ab;
    if (u < 0.30) {
      var a = carrera(t0, baja - P);
      a.o = add(a.o, [0, 0.07, 0]);
      q = C.mezclaPose(corre(a, v * d), q, suave(0, 0.30, u));
    } else if (u > 0.72) {
      var b = carrera(baja, baja);
      b.o = add(b.o, [0, 0.03, 0]);
      q = C.mezclaPose(q, corre(b, v * (T - baja)), suave(0.72, 1, u));
    }
    return q;
  };
  C.vallaEn = function (n, A) {
    return (A.z || 0) + A.v / A.f * (2 * n + 0.36 - (A.fase || 0)) + 0.18;
  }; // donde va la valla n para ese actor

  /* ---------------- los saltos ---------------- */
  // el largo: u = segundos desde la batida (con la carrera antes); S = la tabla. Vuela 0,95 s y cae a unos 6,9 m
  var LG = [[0, {
    o: [0, 1.02, 0.30],
    pe: [2, 0, 0],
    L: [0.08, -0.80, -0.42, 58],
    R: [-0.10, -0.42, 0.44, 0],
    bL: [96, 14, 70, 0],
    bR: [-44, 18, 74, 0],
    h: [6, 0]
  }], [0.16, {
    o: [0, 1.42, 1.65],
    g: [0, -8, 0],
    L: [0.09, -0.70, -0.44, 60],
    R: [-0.10, -0.50, 0.44, 8],
    bL: [140, 24, 30, 0],
    bR: [70, 40, 30, 0],
    h: [12, 8]
  }], [0.40, {
    o: [0, 1.86, 3.65],
    g: [0, -14, 0],
    ab: [-8, 0, 0],
    to: [-10, 0, 0],
    L: [0.10, -0.66, -0.36, 50],
    R: [-0.10, -0.68, -0.26, 46],
    bL: [176, 26, 22, 0],
    bR: [172, 26, 22, 0],
    h: [16, 16]
  }], [0.64, {
    o: [0, 1.66, 5.10],
    g: [0, 4, 0],
    ab: [20, 0, 0],
    to: [18, 0, 0],
    ca: [-14, 0, 0],
    L: [0.11, -0.34, 0.58, -10],
    R: [-0.11, -0.34, 0.58, -10],
    bL: [128, 18, 12, 0],
    bR: [128, 18, 12, 0],
    h: [8, 8]
  }], [0.90, {
    o: [0, 0.74, 6.30],
    g: [0, -8, 0],
    ab: [34, 0, 0],
    to: [28, 0, 0],
    ca: [-22, 0, 0],
    L: [0.12, -0.26, 0.74, -24],
    R: [-0.12, -0.26, 0.74, -24],
    bL: [74, 16, 8, 0],
    bR: [74, 16, 8, 0],
    h: [0, 0]
  }], [1.10, {
    o: [0, 0.34, 6.78],
    g: [0, 4, 0],
    ab: [28, 0, 0],
    to: [22, 0, 0],
    ca: [-18, 0, 0],
    L: [0.15, -0.20, 0.42, 0],
    R: [-0.15, -0.20, 0.42, 0],
    bL: [84, 22, 14, 0],
    bR: [84, 22, 14, 0]
  }], [1.50, {
    o: [0, 0.42, 7.02],
    g: [0, 14, 0],
    ab: [16, 0, 0],
    to: [10, 0, 0],
    ca: [-22, 0, 0],
    L: [0.15, -0.30, 0.20, 6],
    R: [-0.15, -0.30, 0.20, 6],
    bL: [70, 24, 24, 0],
    bR: [70, 24, 24, 0]
  }]];
  C.largo = function (u, S, A) {
    if (u < -0.02) return C.locomocion(u + 9, A);
    var q = C.cuerpoEn(S, C.clave(Math.max(0, u), LG), {
      piso: 0
    });
    return u < 0.12 ? C.mezclaPose(C.locomocion(9 + u, A), q, suave(-0.02, 0.12, u)) : q;
  };
  // el fosbury: u desde la batida; S = debajo de la barra (corre por +z). La cadera pasa a h
  C.fosbury = function (u, S, A, h, o) {
    var a = h - 0.02,
      F = [[0, {
        o: [-0.34, 1.02, -1.02],
        g: [10, -10, 0],
        L: [0.08, -0.86, 0.20, 10],
        R: [-0.10, -0.46, 0.40, 0],
        bL: [40, 20, 80, 0],
        bR: [40, 20, 80, 0]
      }], [0.16, {
        o: [-0.28, 1.42, -0.74],
        g: [62, -8, 0],
        L: [0.09, -0.80, -0.14, 52],
        R: [-0.10, -0.36, 0.42, 6],
        bL: [120, 20, 60, 0],
        bR: [150, 18, 40, 0],
        h: [10, 14],
        ca: [0, 30, 0]
      }], [0.36, {
        o: [-0.16, a - 0.16, -0.40],
        g: [142, -42, 0],
        pe: [-6, 0, 0],
        ab: [-10, 0, 0],
        to: [-12, 0, 0],
        L: [0.11, -0.62, -0.28, 50],
        R: [-0.11, -0.52, 0.10, 40],
        bL: [40, 24, 30, 0],
        bR: [120, 26, 30, 0],
        h: [6, 10],
        ca: [6, 40, 0]
      }], [0.54, {
        o: [-0.06, a + 0.20, -0.02],
        g: [180, -94, 0],
        pe: [-10, 0, 0],
        ab: [-20, 0, 0],
        to: [-20, 0, 0],
        cu: [-10, 0, 0],
        ca: [-14, 0, 0],
        L: [0.15, -0.52, -0.34, 46],
        R: [-0.15, -0.52, -0.34, 46],
        bL: [6, 26, 24, 0],
        bR: [6, 26, 24, 0]
      }], [0.72, {
        o: [0, a - 0.02, 0.50],
        g: [180, -112, 0],
        pe: [10, 0, 0],
        ab: [16, 0, 0],
        to: [16, 0, 0],
        cu: [16, 0, 0],
        ca: [18, 0, 0],
        L: [0.13, -0.58, 0.44, 10],
        R: [-0.13, -0.58, 0.44, 10],
        bL: [30, 44, 30, 0],
        bR: [30, 44, 30, 0]
      }], [0.98, {
        o: [0, 1.10, 1.10],
        g: [180, -118, 0],
        pe: [14, 0, 0],
        ab: [20, 0, 0],
        to: [18, 0, 0],
        cu: [24, 0, 0],
        ca: [22, 0, 0],
        L: [0.13, -0.50, 0.58, 0],
        R: [-0.13, -0.50, 0.58, 0],
        bL: [40, 70, 20, 0],
        bR: [40, 70, 20, 0]
      }], [1.22, {
        o: [0, 0.94, 1.30],
        g: [180, -104, 0],
        pe: [10, 0, 0],
        ab: [14, 0, 0],
        to: [10, 0, 0],
        cu: [22, 0, 0],
        ca: [20, 0, 0],
        L: [0.14, -0.44, 0.56, 0],
        R: [-0.14, -0.52, 0.50, 0],
        bL: [30, 78, 14, 0],
        bR: [30, 78, 14, 0]
      }], [1.8, {
        o: [0, 0.92, 1.34],
        g: [180, -84, 0],
        pe: [6, 0, 0],
        ab: [14, 0, 0],
        to: [12, 0, 0],
        cu: [24, 0, 0],
        ca: [22, 0, 0],
        L: [0.14, -0.60, 0.32, 0],
        R: [-0.14, -0.66, 0.24, 0],
        bL: [34, 70, 20, 0],
        bR: [34, 70, 20, 0]
      }]];
    if (u < 0) return C.locomocion(9 + u, A);
    var q = C.cuerpoEn(S, C.clave(u, F), {
      piso: u < 0.3 ? 0 : 0.72 * suave(0.4, 0.8, u)
    });
    return u < 0.10 ? C.mezclaPose(C.locomocion(9 + u, A), q, suave(-0.02, 0.10, u)) : q;
  };
  // la pertiga: u desde que clava la garrocha; S = debajo de la barra (corre por +z); h = alto de la barra. Devuelve { pose, V }
  // la mano en la garrocha: los dedos siguen al antebrazo (asi la muneca no da la vuelta cuando el brazo sube)
  function toma(q, n, p, polo, dir, sesgo) {
    q['brazo' + n] = {
      p: p,
      polo: polo
    };
    var F = C.esqueleto(q),
      a = norma(sub(p, F['ante' + n].o));
    C.agarraBarra(q, n, p, polo, norma(add(a, mul(sesgo, 0.35))), dir);
  }
  C.pertiga = function (u, S, A, h, o) {
    o = o || {};
    var cor = u < 0,
      caja = S.w(0, 0.02, -0.62),
      an = u / 0.98,
      th = lerp(25.2, 87, Math.pow(clamp(an, 0, 1), 1.25)) * G2R,
      ch = LP * (1 - 0.30 * Math.pow(Math.sin(Math.PI * clamp(an, 0, 1)), 1.3)),
      mano = add(caja, mul(S.d(0, Math.sin(th), -Math.cos(th)), ch)),
      f1 = Math.min(1, (h + 0.35) / LP),
      H = mano[1],
      sf = 1.14,
      q,
      V;
    if (u > sf) V = C.garrocha(caja, add(caja, mul(S.d(0, Math.sin(1.52 - 0.9 * (u - sf)), -Math.cos(1.52 - 0.9 * (u - sf))), LP)), S.d(0, 0, 1));else if (!cor) V = C.garrocha(caja, mano, S.d(0, -0.35, 1));
    var y0 = mano[1],
      z0 = -0.62 - Math.cos(th) * ch,
      K = [[0, {
        o: [0, 0.99, z0 - 0.04],
        pe: [2, 0, 0],
        L: [0.08, -0.84, -0.16, 40],
        R: [-0.10, -0.44, 0.42, 0]
      }], [0.22, {
        o: [0, y0 - 0.90, z0 + 0.14],
        g: [0, -14, 0],
        ab: [-6, 0, 0],
        to: [-8, 0, 0],
        L: [0.08, -0.72, -0.44, 56],
        R: [-0.10, -0.46, 0.44, 10]
      }], [0.48, {
        o: [0, y0 - 0.84, z0 + 0.36],
        g: [0, -62, 0],
        ab: [10, 0, 0],
        to: [8, 0, 0],
        L: [0.09, -0.74, 0.36, 40],
        R: [-0.10, -0.40, 0.52, 20]
      }], [0.76, {
        o: [0, y0 - 0.34, z0 + 0.22],
        g: [0, -138, 0],
        ab: [16, 0, 0],
        to: [10, 0, 0],
        L: [0.09, -0.66, 0.42, 50],
        R: [-0.10, -0.56, 0.52, 50]
      }], [0.98, {
        o: [0, y0 + 0.34, z0 + 0.14],
        g: [0, -176, 70],
        ab: [0, 0, 0],
        L: [0.08, -0.85, 0.06, 60],
        R: [-0.08, -0.85, 0.02, 60]
      }], [1.16, {
        o: [0, h + 0.42, -0.10],
        g: [0, -146, 176],
        pe: [10, 0, 0],
        ab: [16, 0, 0],
        L: [0.08, -0.82, 0.16, 60],
        R: [-0.08, -0.82, 0.16, 60],
        bL: [60, 20, 20, 0],
        bR: [60, 20, 20, 0]
      }], [1.40, {
        o: [0, h + 0.34, 0.40],
        g: [0, -72, 180],
        pe: [16, 0, 0],
        ab: [28, 0, 0],
        to: [20, 0, 0],
        ca: [-20, 0, 0],
        L: [0.09, -0.80, 0.10, 50],
        R: [-0.09, -0.80, 0.10, 50],
        bL: [120, 34, 20, 0],
        bR: [120, 34, 20, 0]
      }], [1.72, {
        o: [0, h - 1.05, 1.15],
        g: [0, 24, 180],
        pe: [0, 0, 0],
        ab: [6, 0, 0],
        L: [0.12, -0.70, 0.30, 20],
        R: [-0.12, -0.70, 0.24, 20],
        bL: [80, 74, 24, 0],
        bR: [80, 74, 24, 0]
      }], [2.06, {
        o: [0, 1.16, 1.90],
        g: [0, 74, 180],
        ab: [18, 0, 0],
        to: [10, 0, 0],
        cu: [16, 0, 0],
        ca: [14, 0, 0],
        L: [0.13, -0.60, 0.44, 0],
        R: [-0.13, -0.60, 0.44, 0],
        bL: [50, 84, 16, 0],
        bR: [50, 84, 16, 0]
      }], [2.40, {
        o: [0, 1.02, 2.10],
        g: [0, 86, 180],
        ab: [12, 0, 0],
        to: [8, 0, 0],
        cu: [22, 0, 0],
        ca: [18, 0, 0],
        L: [0.14, -0.62, 0.36, 0],
        R: [-0.14, -0.68, 0.24, 0],
        bL: [40, 80, 20, 0],
        bR: [40, 80, 20, 0]
      }]];
    // la mano se mueve: las claves de antes de soltar van pegadas a la mano de cada instante
    if (cor) {
      q = C.locomocion(9 + u, A);
      var pl = suave(-1.0, -0.06, u),
        oo = q.o,
        md = add(oo, add([0, lerp(0.22, 1.08, pl), 0], S.d(0, 0, 0.02))),
        s = C.sitio(oo, S.rumbo),
        mR = mez(s.w(-0.27, 0.16, -0.30), s.w(-0.06, 1.06, 0.02), pl),
        mL = mez(s.w(0.10, 0.36, 0.33), s.w(0.05, 0.92, 0.40), pl),
        dir = norma(mez(norma(sub(mL, mR)), norma(sub(caja, mR)), suave(-0.80, -0.03, u)));
      mL = add(mR, mul(dir, 0.42));
      toma(q, 'R', mR, S.d(-0.75, -0.4, -0.3), dir, S.d(-0.2, 0.3, 0.8));
      toma(q, 'L', mL, S.d(0.75, -0.4, -0.3), dir, S.d(-0.3, 0.6, 0.3));
      q.torax[1] += -8 * (1 - pl);
      return {
        pose: q,
        V: C.garrocha(add(mR, mul(dir, LP)), mR, U)
      };
    }
    q = C.cuerpoEn(S, C.clave(u, K), {
      piso: u < 0.1 ? 0 : 0.9 * suave(1.5, 1.9, u)
    });
    if (u < 0.12) {
      var r = C.pertiga(-0.001, S, A, h).pose;
      r.brazoL = q.brazoL;
      r.brazoR = q.brazoR;
      q = C.mezclaPose(r, q, suave(0, 0.12, u));
    }
    var su = 1 - suave(1.02, sf, u);
    if (su > 0) {
      var a = V.punto(1),
        b = V.punto(1 - 0.42 / LP),
        d = V.dir(0.95),
        F = C.esqueleto(q);
      // si la mano de arriba no alcanza, el cuerpo entero cuelga de la garrocha (nunca se separan)
      var hR = F.brazoR.o,
        vR = sub(a, hR),
        lR = ve.largo(vR),
        ce = lR > 0.52 ? mul(vR, (1 - 0.52 / lR) * (1 - suave(0.84, 1.05, u))) : null;
      if (ce) {
        q = Object.assign({}, q, {
          o: add(q.o, ce),
          pieL: Object.assign({}, q.pieL, {
            p: add(q.pieL.p, ce)
          }),
          pieR: Object.assign({}, q.pieR, {
            p: add(q.pieR.p, ce)
          })
        });
        F = C.esqueleto(q);
      }
      var hm = function (n, p) {
        var h0 = F['brazo' + n].o,
          v = sub(p, h0),
          l = ve.largo(v);
        return l > 0.53 ? add(h0, mul(v, 0.53 / l)) : p;
      };
      var X = F.torax,
        w = suave(0.30, 0.60, u),
        po = function (n) {
          var k = n === 'L' ? 1 : -1;
          return norma(mez(S.d(0.75 * k, -0.4, -0.3), norma(add(mul(X.X, k), mul(X.Z, -0.35))), w));
        },
        li,
        hold = Object.assign({}, q);
      q.brazoL = Object.assign({}, q.brazoL, {
        flex: lerp(70, q.brazoL.flex, suave(0.9, 1.16, u)),
        abre: lerp(36, q.brazoL.abre, suave(0.9, 1.16, u)),
        codo: lerp(70, q.brazoL.codo, suave(0.9, 1.16, u))
      });
      li = C.brazosP(q);
      toma(hold, 'R', a, po('R'), mul(d, -1), S.d(-0.2, 0.3, 0.8));
      toma(hold, 'L', b, po('L'), mul(d, -1), S.d(-0.3, 0.6, 0.3));
      ['L', 'R'].forEach(function (n) {
        q['brazo' + n] = C.mezclaPose({
          x: hold['brazo' + n]
        }, {
          x: li['brazo' + n]
        }, n === 'L' ? suave(0.52, 0.88, u) : suave(0.84, 1.13, u)).x;
      });
    }
    return {
      pose: q,
      V: V
    };
  };

  /* ---------------- los lanzamientos ---------------- */
  // la bala: u; suelta en 1,20 s. La mano la lleva pegada al cuello y despues la empuja
  // diestro, de espaldas: se agacha, se desliza hacia el tope, queda de lado con el hombro izquierdo adelante y gira por la izquierda (la cadera va antes que el pecho)
  var BA = function () {
    var pie = function (o, g, x, y, z) {
        var a = g * G2R,
          dx = x - o[0],
          dz = z - o[2];
        return [Math.cos(a) * dx - Math.sin(a) * dz, y + 0.09 - o[1], Math.sin(a) * dx + Math.cos(a) * dz];
      },
      K = function (o, g, L, R, m) {
        return Object.assign({
          o: o,
          g: [g, 0, 0],
          L: pie(o, g, L[0], L[1], L[2]).concat(L[3]),
          R: pie(o, g, R[0], R[1], R[2]).concat(R[3])
        }, m);
      };
    return [[0, K([0, 0.80, -0.70], -180, [-0.12, 0.05, -0.36, 34], [0.08, 0, -0.78, 0], {
      pe: [30, 0, 0],
      ab: [14, 0, 0],
      to: [10, 0, 0],
      ca: [-12, 0, 0],
      bL: [64, 14, 26, 0]
    })], [0.42, K([0, 0.66, -0.66], -180, [-0.08, 0.07, -0.56, 40], [0.08, 0, -0.78, 0], {
      pe: [44, 0, 0],
      ab: [18, 0, 0],
      to: [12, 0, 0],
      ca: [-14, 0, 0],
      bL: [54, 12, 34, 0]
    })], [0.62, K([0, 0.74, -0.36], -172, [0.02, 0.16, 0.22, 30], [0.07, 0.01, -0.62, 24], {
      pe: [36, 0, 0],
      ab: [14, 0, 0],
      to: [10, -4, 0],
      ca: [-10, 0, 0],
      bL: [70, 18, 26, 0]
    })], [0.80, K([0, 0.76, -0.02], -122, [0.10, 0, 0.62, 0], [0.02, 0, -0.24, 16], {
      pe: [18, 0, -8],
      ab: [8, -18, 0],
      to: [6, -22, 0],
      ca: [0, -14, 0],
      bL: [78, 40, 24, 0]
    })], [0.96, K([0, 0.84, 0.14], -74, [0.10, 0, 0.62, 0], [0.02, 0, -0.20, 34], {
      pe: [2, 0, -6],
      ab: [-2, -20, 0],
      to: [-4, -26, 0],
      ca: [-6, 0, 0],
      bL: [78, 70, 20, 0]
    })], [1.10, K([0.01, 0.95, 0.30], -22, [0.10, 0, 0.62, 0], [0.0, 0, -0.14, 52], {
      pe: [-6, 0, 0],
      ab: [-6, -8, 0],
      to: [-8, -10, 0],
      ca: [-10, 6, 0],
      bL: [50, 66, 50, 0],
      h: [0, 6]
    })], [1.20, K([0.02, 1.01, 0.42], 8, [0.10, 0, 0.62, 14], [0.0, 0.02, -0.04, 62], {
      pe: [4, 0, 0],
      ab: [0, 8, 0],
      to: [0, 12, 0],
      ca: [-14, -10, 0],
      bL: [6, 40, 92, 0],
      h: [0, 14]
    })], [1.50, K([0.02, 0.88, 0.50], 46, [0.22, 0.16, 0.06, 50], [0.02, 0, 0.62, 0], {
      pe: [20, 0, 0],
      ab: [8, 8, 0],
      to: [6, 10, 0],
      ca: [-18, -34, 0],
      bL: [-40, 44, 44, 0]
    })], [1.90, K([0.02, 0.90, 0.46], 40, [0.26, 0.05, -0.02, 34], [0.02, 0, 0.62, 0], {
      pe: [14, 0, 0],
      ab: [4, 0, 0],
      to: [2, 0, 0],
      ca: [-12, -32, 0],
      bL: [-10, 40, 40, 0]
    })], [2.6, K([0.04, 0.945, 0.46], 24, [0.24, 0, 0.30, 6], [-0.04, 0, 0.58, 0], {
      pe: [5, 0, 0],
      ca: [-6, -20, 0],
      bL: [6, 22, 34, 0]
    })]];
  }();
  C.lanzaBala = function (u, S) {
    var q = C.cuerpoEn(S, C.clave(u, BA), {
        piso: 0
      }),
      F = C.esqueleto(q),
      T = F.torax,
      k = suave(0.98, 1.20, u),
      v = 1 - suave(1.30, 1.9, u),
      cue = C.pegado(F, 'torax', [-0.20, 1.47, 0.115]),
      lan = add(F.hombroR.o, mul(S.d(0.02, 0.62, 0.78), 0.53)),
      baja = C.pegado(F, 'torax', [-0.34, 1.10, 0.22]),
      m = mez(mez(baja, lan, v), cue, 1 - k),
      dd = norma(mez(T.Y, S.d(0, 0.5, 0.86), k));
    q.brazoR = {
      p: m,
      polo: norma(add(mul(T.X, -1), add(mul(T.Y, 0.25 - 0.8 * k), mul(T.Z, -0.3)))),
      dedos: norma(add(dd, mul(T.X, 0.25 * (1 - k)))),
      pulgar: norma(add(mul(T.Z, 0.5 * (1 - k)), T.X))
    };
    if (u < 1.24) q.choca = false;
    return q;
  };
  C.balaEn = function (u, F, S, te) {
    if (u < te) {
      var h = F.manoR;
      return add(sub(h.o, mul(h.Y, 0.115)), mul(h.X, 0.0));
    }
    var x = u - te;
    return null;
  };
  // el disco: suelta en 1,66 s, despues de vuelta y media
  var DI = [[0, {
    o: [0, 0.86, -0.45],
    g: [168, 0, 0],
    pe: [10, 0, 0],
    ab: [2, -14, 0],
    to: [2, -18, 0],
    L: [0.24, -0.77, 0, 0],
    R: [-0.24, -0.77, 0, 0],
    bL: [60, 60, 40, 0],
    bR: [-10, 70, 8, 0]
  }], [0.50, {
    o: [-0.04, 0.80, -0.48],
    g: [140, 0, 0],
    pe: [14, 0, 0],
    ab: [4, -26, 0],
    to: [4, -32, 0],
    ca: [0, 20, 0],
    L: [0.26, -0.71, 0.02, 12],
    R: [-0.24, -0.712, 0, 0],
    bL: [84, 20, 50, 0],
    bR: [-26, 74, 6, 0]
  }], [0.86, {
    o: [0.06, 0.78, -0.30],
    g: [290, 0, 0],
    pe: [12, 0, 0],
    ab: [0, -20, 0],
    to: [0, -26, 0],
    L: [0.10, -0.692, 0, 20],
    R: [-0.44, -0.42, 0.14, 10],
    bL: [70, 74, 20, 0],
    bR: [-30, 76, 6, 0]
  }], [1.14, {
    o: [0, 0.80, 0.0],
    g: [470, 0, 0],
    pe: [12, 0, 0],
    ab: [2, -24, 0],
    to: [2, -30, 0],
    L: [0.20, -0.48, -0.20, 30],
    R: [-0.08, -0.71, 0.02, 22],
    bL: [76, 50, 40, 0],
    bR: [-34, 76, 6, 0]
  }], [1.42, {
    o: [0, 0.84, 0.24],
    g: [622, 0, 0],
    pe: [4, 0, 0],
    ab: [-2, -26, 0],
    to: [-4, -34, 0],
    L: [0.34, -0.75, 0.20, 0],
    R: [-0.24, -0.72, -0.10, 40],
    bL: [70, 70, 40, 0],
    bR: [-30, 78, 6, 0]
  }], [1.66, {
    o: [0, 0.97, 0.44],
    g: [712, 0, 0],
    pe: [-4, 0, 0],
    ab: [-4, 8, 0],
    to: [-8, 14, 0],
    ca: [-6, 0, 0],
    L: [0.18, -0.86, 0.12, 14],
    R: [-0.18, -0.83, -0.28, 52],
    bL: [20, 50, 90, 0],
    bR: [58, 82, 4, 0],
    h: [0, 8]
  }], [2.0, {
    o: [0, 0.93, 0.52],
    g: [782, 0, 0],
    pe: [8, 0, 0],
    ab: [2, 12, 0],
    to: [2, 16, 0],
    ca: [-6, -36, 0],
    L: [0.12, -0.66, -0.40, 40],
    R: [-0.10, -0.842, 0.04, 6],
    bL: [-20, 50, 50, 0],
    bR: [100, 40, 40, 0]
  }], [2.8, {
    o: [0, 0.94, 0.50],
    g: [772, 0, 0],
    pe: [4, 0, 0],
    to: [0, 4, 0],
    ca: [-6, -40, 0],
    L: [0.16, -0.82, -0.18, 14],
    R: [-0.12, -0.852, 0.04, 0],
    bL: [-4, 30, 40, 0],
    bR: [40, 30, 40, 0]
  }]];
  C.lanzaDisco = function (u, S) {
    return C.cuerpoEn(S, C.clave(u, DI), {
      piso: 0
    });
  };
  // la jabalina: u; suelta en 0,95 s (antes, los pasos cruzados)
  var JA = [[0, {
    o: [0, 0.93, -2.6],
    g: [-58, 0, 0],
    pe: [-4, 0, 0],
    ab: [0, -4, 0],
    to: [-2, -10, 0],
    ca: [0, 58, 0],
    L: [0.36, -0.80, 0.10, 0],
    R: [-0.30, -0.78, -0.10, 30],
    bL: [60, 70, 50, 0]
  }], [0.28, {
    o: [0, 1.00, -1.55],
    g: [-66, 0, 0],
    pe: [-8, 0, 0],
    ab: [0, -6, 0],
    to: [-4, -10, 0],
    ca: [0, 64, 0],
    L: [-0.22, -0.74, -0.18, 40],
    R: [0.34, -0.56, 0.24, 10],
    bL: [70, 74, 40, 0]
  }], [0.58, {
    o: [0, 0.90, -0.62],
    g: [-60, 0, 0],
    pe: [-10, 0, 0],
    ab: [0, -4, 0],
    to: [-6, -8, 0],
    ca: [0, 58, 0],
    L: [0.56, -0.58, 0.16, -14],
    R: [-0.04, -0.80, -0.04, 6],
    bL: [76, 76, 30, 0]
  }], [0.80, {
    o: [0, 0.90, -0.04],
    g: [-26, 0, 0],
    pe: [-8, 0, 0],
    ab: [-8, 0, 0],
    to: [-14, -4, 0],
    ca: [4, 30, 0],
    L: [0.24, -0.72, 0.46, -10],
    R: [-0.24, -0.72, -0.34, 46],
    bL: [60, 60, 70, 0]
  }], [0.95, {
    o: [0, 0.96, 0.20],
    g: [6, 0, 0],
    pe: [6, 0, 0],
    ab: [6, 0, 0],
    to: [4, 8, 0],
    ca: [-6, -4, 0],
    L: [0.10, -0.83, 0.30, 0],
    R: [-0.14, -0.76, -0.48, 60],
    bL: [10, 40, 90, 0],
    h: [0, 14]
  }], [1.28, {
    o: [0, 0.80, 0.66],
    g: [34, 0, 0],
    pe: [34, 0, 0],
    ab: [16, 6, 0],
    to: [12, 14, 0],
    ca: [-34, -30, 0],
    L: [0.06, -0.44, -0.70, 60],
    R: [-0.10, -0.70, 0.20, 0],
    bL: [-50, 40, 40, 0]
  }], [2.0, {
    o: [0, 0.88, 0.84],
    g: [20, 0, 0],
    pe: [16, 0, 0],
    ab: [8, 0, 0],
    to: [6, 4, 0],
    ca: [-22, -18, 0],
    L: [0.12, -0.72, -0.40, 40],
    R: [-0.10, -0.79, 0.14, 0],
    bL: [-10, 34, 40, 0]
  }]];
  C.lanzaJabalina = function (u, S) {
    var q = C.cuerpoEn(S, C.clave(Math.max(0, u), JA), {
        piso: 0
      }),
      F = C.esqueleto(q),
      h = F.hombroR.o,
      a = suave(0.66, 0.96, u),
      b = suave(0.98, 1.34, u),
      atr = add(h, S.d(-0.20, 0.30, -0.92).map(function (v) {
        return v * 0.51;
      })),
      arr = add(h, S.d(-0.05, 0.80, 0.60).map(function (v) {
        return v * 0.52;
      })),
      aba = add(h, S.d(0.55, -0.62, 0.56).map(function (v) {
        return v * 0.48;
      })),
      medio = add(h, S.d(-0.30, 0.62, -0.10).map(function (v) {
        return v * 0.40;
      })),
      m = a < 0.5 ? mez(atr, medio, a * 2) : mez(medio, arr, a * 2 - 1);
    m = mez(m, aba, b);
    q.brazoR = {
      p: m,
      polo: S.d(-0.9, lerp(-0.35, 0.3, a) - 0.5 * b, lerp(-0.2, 0.5, a)),
      dedos: norma(mez(S.d(-0.1, 0.55, -0.4), S.d(0.1, 0.1 - b, 1), Math.max(a, b))),
      pulgar: norma(mez(S.d(0.3, -0.1, -1), S.d(0.7, 0.2, -0.3), Math.max(a, b)))
    };
    return q;
  };
})(window);
