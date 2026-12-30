/* GENERADO por compilar.js desde cine-octagono.jsx — no editar a mano. */
/* ============================================================
   EL OCTAGONO (diciembre de 2026): la jaula, la arena llena, el pesaje, la esquina y los golpes, para el estilo cine.
     G.octagono(ob, t, o)      la lona, la reja de ocho lados, la gente y las luces (el piso de la lona es y = 0; el de la sala, -1.1)
     G.pesaje(ob, t)           la tarima del pesaje, con su telon; G.basculaP(ob, p) la bascula
     G.escalon(ob, i, ...)     G.banquito, G.sacoBox (el saco de golpear), G.balde
     G.cintoOro(ob, id, F)     el cinturon de campeon puesto en la cintura de F
     C.guardia(t, { p, rumbo, golpes: [[cuando, tipo]], pega: [[cuando]], ... })  tipos: jab, cruz, gancho, patada, rodilla
     C.pelea(t, o), C.cruce(L) la pelea suelta: pies que se mueven, combos de puno y patada, esquives y golpes recibidos (reemplaza a C.guardia en los cruces)
     C.derribado / C.encima    el que defiende de espaldas y el que ataca de rodillas a su lado (control lateral)
     C.hincadoRing(t, { p, rumbo })  hincado en una pierna (el entrenador)
     luces: LUZ.arena, LUZ.pesaje
   Sin logos: la lona y los carteles dicen TOR; el patrocinador va con su nombre en letra propia.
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
    G2R = Math.PI / 180,
    ID = new global.THREE.Matrix4();
  var AM = 0xFFC800,
    NE = 0x17181B,
    RO = 0xE03A2F,
    AZ = 0x2B6FC4,
    BL = 0xF4F1EA,
    AP = 4.5,
    MED = AP * Math.tan(Math.PI / 8),
    PISO = -1.1;
  LUZ.arena = Object.assign({}, LUZ.tarima, {
    sol: [0.34, 0.86, 0.40],
    solC: 0xFFF4E2,
    solK: 1.42,
    amb: 0x8496C4,
    ambK: 0.62,
    hor: 0x9098B4,
    horK: 0.56,
    reb: 0xBDB4A6,
    rebK: 0.56,
    niebla: 0x10152A,
    dens: 0.020,
    cielo: Object.assign({}, LUZ.tarima.cielo, {
      alto: 0x05070F,
      medio: 0x0A0E1C,
      bajo: 0x141A30,
      estrellas: 0,
      nubes: 0
    })
  });
  LUZ.pesaje = Object.assign({}, LUZ.tarima, {
    sol: [0.40, 0.62, 0.68],
    solK: 1.70,
    amb: 0x8C9CC8,
    ambK: 0.62,
    hor: 0x9AA0B8,
    horK: 0.56,
    reb: 0xC0B090,
    rebK: 0.52,
    dens: 0.010,
    cielo: LUZ.arena.cielo
  });
  C.OCTA = {
    AP: AP,
    PISO: PISO,
    lugar: {
      alto: function () {
        return PISO;
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-10, 10],
      ancho: [-10, 10],
      paso: 2,
      lejos: 120,
      arena: 0x23262F,
      arena2: 0x2A2D38,
      ondas: 0,
      vuela: 0,
      suelo: 'pasto'
    }
  };
  function esq(i, r) {
    var a = (i + 0.5) * Math.PI / 4;
    r = (r || AP) / Math.cos(Math.PI / 8);
    return [Math.sin(a) * r, Math.cos(a) * r];
  } // el lado i mira a i*45 grados (0 = +z)
  function poli(m, r, y, c, t) {
    var o = m.v([0, y, 0], U, c, t || 0),
      i,
      V = [];
    for (i = 0; i < 8; i++) {
      var e = esq(i, r);
      V.push(m.v([e[0], y, e[1]], U, c, t || 0));
    }
    for (i = 0; i < 8; i++) m.tri(o, V[i], V[(i + 1) % 8]);
  }
  function aro(m, r0, r1, y, c) {
    for (var i = 0; i < 8; i++) {
      var q = [esq(i, r0), esq(i, r1), esq(i + 1, r1), esq(i + 1, r0)].map(function (e) {
        return m.v([e[0], y, e[1]], U, c, 0);
      });
      m.cuad(q[0], q[1], q[2], q[3]);
    }
  }
  var TOR = null;
  function lona(ob) {
    pon(ob, 'ocLona', function () {
      var m = new C.Malla(),
        i;
      poli(m, AP + 1.25, -0.03, C.colorL(0x202228));
      poli(m, AP, 0, C.colorL(0xD9D6CE));
      aro(m, AP - 0.86, AP - 0.74, 0.003, C.colorL(NE));
      for (i = 0; i < 48; i++) {
        var a = i / 48 * 6.2832,
          b = (i + 1) / 48 * 6.2832,
          q = [[a, 0.98], [a, 1.10], [b, 1.10], [b, 0.98]].map(function (w) {
            return m.v([Math.sin(w[0]) * w[1], 0.003, Math.cos(w[0]) * w[1]], U, C.colorL(NE), 0);
          });
        m.cuad(q[0], q[1], q[2], q[3]);
      }
      [[1, RO], [-1, AZ]].forEach(function (s) {
        m.viga([-0.42, 0.003, s[0] * 1.75], [0.42, 0.003, s[0] * 1.75], 0.055, 0.001, C.colorL(s[1]), 0, U);
      });
      for (i = 0; i < 8; i++) {
        var e0 = esq(i, AP + 1.25),
          e1 = esq(i + 1, AP + 1.25),
          n = [Math.sin((i + 1) * Math.PI / 4), 0, Math.cos((i + 1) * Math.PI / 4)],
          w = [[e0, PISO], [e1, PISO], [e1, -0.03], [e0, -0.03]].map(function (z) {
            return m.v([z[0][0], z[1], z[0][1]], n, C.colorL(0x191B22), 0);
          });
        m.cuad(w[0], w[1], w[2], w[3]);
      }
      return m.geo();
    }, ID, L0);
    TOR = TOR || C.senal('ocTor', [['TOR', 0.50, '#14110F', '', 0.5]], 1.45, 0.72, {
      fondo: '#FFC800',
      borde: '#14110F',
      y: 0,
      postes: false,
      poste: 0xD9D6CE
    });
  }
  // los nombres pintados en la lona: el patrocinador en el centro (con letra propia, no su logo) y TOR a los lados. Se leen desde +x
  var _lo = {};
  function letrero(ob, id, S, geo, p, X, Y) {
    ob.push({
      id: id,
      geo: _lo[id] || (_lo[id] = C.juntar([{
        geo: geo(),
        color: 0xFFFFFF,
        tipo: 8
      }])),
      M: C.Me(p, X, Y, U),
      cartel: S.cartel,
      cartelA: S.cartelA,
      linea: 0,
      sombra: false
    });
  }
  function patrocinio(ob) {
    var T = global.THREE,
      M = C.senal('ocMon', [['MONSTER', 0.205, '#8FE234', '', 0.44], ['ENERGY', 0.125, '#FFFFFF', '', 0.62]], 1.96, 1.96, {
        fondo: '#101114',
        borde: null,
        y: -0.98,
        postes: 0,
        pinta: function (c, W, H) {
          c.strokeStyle = '#8FE234';
          c.lineWidth = 22;
          c.beginPath();
          c.arc(W / 2, H / 2, W * 0.462, 0, 7);
          c.stroke();
          c.fillStyle = '#8FE234';
          [[0.22, 0.30, 0.56, 0.014], [0.22, 0.715, 0.56, 0.014]].forEach(function (q) {
            c.fillRect(W * q[0], H * q[1], W * q[2], H * q[3]);
          });
        }
      });
    letrero(ob, 'ocMonL', M, function () {
      return new T.CircleGeometry(0.975, 72);
    }, [0, 0.004, 0], [0, 0, -1], [-1, 0, 0]);
    var N = C.senal('ocTorL', [['TOR', 0.62, '#14110F', '', 0.52]], 1.5, 0.62, {
      fondo: '#FFC800',
      borde: '#14110F',
      y: -0.31,
      postes: 0
    });
    letrero(ob, 'ocT1', N, function () {
      return new T.PlaneGeometry(1.5, 0.62);
    }, [2.55, 0.004, 0], [0, 0, -1], [-1, 0, 0]);
    letrero(ob, 'ocT2', N, function () {
      return new T.PlaneGeometry(1.5, 0.62);
    }, [-2.55, 0.004, 0], [0, 0, 1], [1, 0, 0]);
  }
  function reja(ob, abierta) {
    pon(ob, 'ocReja', function () {
      var m = new C.Malla(),
        i,
        j,
        H = 1.72,
        c = C.colorL(0x15171C);
      for (i = 0; i < 8; i++) {
        var a = esq(i),
          b = esq(i + 1),
          L = 2 * MED,
          E = function (x, y) {
            return [lerp(a[0], b[0], x / L), y, lerp(a[1], b[1], x / L)];
          },
          pa = 0.135;
        for (j = -Math.ceil(H / pa); j < L / pa; j++) {
          var x0 = j * pa,
            s0 = Math.max(0, -x0),
            s1 = Math.min(H, L - x0);
          if (s1 > s0) {
            m.viga(E(x0 + s0, 0.10 + s0), E(x0 + s1, 0.10 + s1), 0.0075, 0.0075, c, 0, [0.3, 0.2, 1]);
            m.viga(E(L - x0 - s0, 0.10 + s0), E(L - x0 - s1, 0.10 + s1), 0.0075, 0.0075, c, 0, [0.3, 0.2, 1]);
          }
        }
      }
      return m.geo();
    }, ID, L0);
    pon(ob, 'ocPostes', function () {
      var m = new C.Malla(),
        i;
      for (i = 0; i < 8; i++) {
        var a = esq(i),
          b = esq(i + 1),
          cc = C.colorL([NE, NE, NE, RO, NE, NE, NE, AZ][i]);
        m.tubo([[a[0], -0.03, a[1]], [a[0], 1.0, a[1]], [a[0], 1.92, a[1]]], 0.095, cc, 2, 18);
        m.tubo([[a[0], 1.86, a[1]], [mez([a[0], 0, a[1]], [b[0], 0, b[1]], 0.5)[0], 1.86, mez([a[0], 0, a[1]], [b[0], 0, b[1]], 0.5)[2]], [b[0], 1.86, b[1]]], 0.085, C.colorL(i % 2 ? 0x23252C : AM), 2, 16);
        m.tubo([[a[0], 0.08, a[1]], [(a[0] + b[0]) / 2, 0.08, (a[1] + b[1]) / 2], [b[0], 0.08, b[1]]], 0.055, C.colorL(0x23252C), 2, 12);
      }
      return m.geo();
    }, ID, {
      linea: 0.0013
    });
  }
  function gente(ob) {
    pon(ob, 'ocGrada', function () {
      var m = new C.Malla(),
        i,
        j;
      for (i = 0; i < 11; i++) for (j = 0; j < 40; j++) {
        var r = 9.0 + i * 1.05,
          y = PISO + 0.25 + i * 0.68,
          a = j / 40 * 6.2832,
          b = (j + 1) / 40 * 6.2832,
          V = function (w, q, h, n) {
            return m.v([Math.sin(w) * q, h, Math.cos(w) * q], n, C.colorL(0x1D2130), 0);
          },
          ma = (a + b) / 2,
          n = [-Math.sin(ma), 0, -Math.cos(ma)];
        m.cuad(V(a, r, y - 0.68, n), V(b, r, y - 0.68, n), V(b, r, y, n), V(a, r, y, n));
        m.cuad(V(a, r, y, U), V(b, r, y, U), V(b, r + 1.05, y, U), V(a, r + 1.05, y, U));
      }
      return m.geo();
    }, ID, L0);
    [0x54608E, 0x7A4C58, 0x47706E, 0x7C7048].forEach(function (co, k) {
      pon(ob, 'ocGente' + k, function () {
        var L = [],
          i,
          j;
        for (i = 0; i < 10; i++) {
          var r = 9.5 + i * 1.05,
            n = Math.floor(6.2832 * r / 0.80);
          for (j = 0; j < n; j++) {
            var s = i * 131 + j * 1.7;
            if ((i * 7 + j) % 4 !== k || azar(s) < 0.07) continue;
            var a = (j + 0.4 * azar(s + 2) + 0.5 * (i % 2)) / n * 6.2832;
            L.push([Math.sin(a) * r, Math.cos(a) * r, a / G2R + 180, s, PISO + 0.25 + i * 0.68]);
          }
        }
        return C.publico(L, null, {
          color: C.colorL(co),
          sem: k,
          lod: 1,
          festeja: 0.38
        });
      }, ID, L0);
    });
  }
  function techo(ob) {
    pon(ob, 'ocTecho', function () {
      var m = new C.Malla(),
        i,
        R = [[3.4, 7.2], [6.4, 7.9]],
        c = C.colorL(0x2A2D36);
      R.forEach(function (q) {
        for (i = 0; i < 8; i++) {
          var a = esq(i, q[0]),
            b = esq(i + 1, q[0]);
          [0, 0.36].forEach(function (h) {
            m.viga([a[0], q[1] + h, a[1]], [b[0], q[1] + h, b[1]], 0.035, 0.035, c, 0, U);
          });
          for (var j = 0; j < 7; j++) {
            var u = j / 7,
              v = (j + 0.5) / 7;
            m.viga([lerp(a[0], b[0], u), q[1], lerp(a[1], b[1], u)], [lerp(a[0], b[0], v), q[1] + 0.36, lerp(a[1], b[1], v)], 0.016, 0.016, c, 0, U);
          }
        }
      });
      return m.geo();
    }, ID, L0);
    pon(ob, 'ocFocos', function () {
      var m = new C.Malla();
      [[3.4, 7.12, 2], [6.4, 7.82, 3]].forEach(function (q) {
        for (var i = 0; i < 8; i++) for (var j = 0; j < q[2]; j++) {
          var a = esq(i, q[0]),
            b = esq(i + 1, q[0]),
            u = (j + 0.5) / q[2],
            p = [lerp(a[0], b[0], u), q[1], lerp(a[1], b[1], u)];
          C.bulto(m, p, 0.15, i, C.colorL(0xFFF6DE), 7, {
            d: 2,
            ru: 0,
            ey: 0.5
          });
        }
      });
      return m.geo();
    }, ID, L0);
  }
  G.octagono = function (ob, t, o) {
    o = o || {};
    lona(ob);
    patrocinio(ob);
    if (o.reja !== false) reja(ob);
    gente(ob);
    techo(ob);
  };
  // los flashes de la gente y el resplandor de los focos (en polvo)
  C.flashes = function (e, t, k) {
    var i;
    for (i = 0; i < 16; i++) {
      var c = t * 1.3 + i * 0.37,
        n = Math.floor(c),
        f = c - n,
        a = azar(n * 3.1 + i * 7) * 6.2832,
        r = 9.6 + 8 * azar(n + i * 5);
      if (f > 0.22) continue;
      e(Math.sin(a) * r, PISO + 1.75 + (r - 9.5) * 0.64, Math.cos(a) * r, 0.42 * (1 - f / 0.22), 0, 1, 3, i, 0.9, 0.95, 1, 0.85 * (k == null ? 1 : k));
    }
    for (i = 0; i < 8; i++) {
      var q = esq(i, 3.4);
      e(q[0], 7.05, q[1], 1.1, 0, 1, 3, i, 1, 0.93, 0.78, 0.16);
    }
  };

  /* ---------------- el pesaje ---------------- */
  var TEL = null,
    BAS = null,
    ES = {};
  G.pesaje = function (ob, t, o) {
    o = o || {};
    pon(ob, 'peTab', function () {
      var m = new C.Malla(),
        i;
      m.viga([-9, -0.12, 0], [9, -0.12, 0], 4.2, 0.12, C.colorL(0x2B2E38), 0, U);
      m.viga([-9, -0.6, 4.18], [9, -0.6, 4.18], 0.02, 0.5, C.colorL(AM), 0, U);
      m.viga([-9, 2.6, -3.3], [9, 2.6, -3.3], 0.06, 2.75, C.colorL(0x27304C), 0, U);
      for (i = 0; i < 9; i++) {
        m.viga([-8.4 + i * 2.1, 0.0, -3.22], [-8.4 + i * 2.1, 5.3, -3.22], 0.05, 0.03, C.colorL(AM), 7, [0, 0, 1]);
        m.viga([-7.35 + i * 2.1, 0.5, -3.23], [-7.35 + i * 2.1, 4.8, -3.23], 0.72, 0.012, C.colorL(0x36436A), 0, [0, 0, 1]);
      }
      [-1, 1].forEach(function (s) {
        m.viga([s * 3.6, 0, -2.6], [s * 3.6, 5.6, -2.6], 0.09, 0.09, C.colorL(0x4A4F5E), 3, [0, 0, 1]);
      });
      return m.geo();
    }, ID, L0);
    if (o.telon !== false) {
      TEL = TEL || C.senal('peTel', [['PESAJE', 0.56, '#FFC800', '', 0.36], ['TOR · PELEA POR EL TÍTULO', 0.185, '#FFFFFF', '700 ', 0.74]], 3.7, 1.35, {
        fondo: '#14161E',
        borde: '#FFC800',
        y: 2.25,
        postes: false,
        poste: 0x1B1E28
      });
      C.ponSenal(ob, 'peT', TEL, [0, 0, -3.10], 0);
    }
    pon(ob, 'peFoc', function () {
      var m = new C.Malla();
      for (var i = 0; i < 9; i++) C.bulto(m, [-6 + i * 1.5, 5.5, -2.5], 0.12, i, C.colorL(0xFFF2D0), 7, {
        d: 2,
        ru: 0,
        ey: 0.7
      });
      return m.geo();
    }, ID, L0);
  };
  G.basculaP = function (ob, p, ry) {
    pon(ob, 'peBal', function () {
      return C.juntar([P.caja(0.72, 0.10, 0.62, 0x30343E, 12, [0, 0.05, 0]), P.caja(0.64, 0.012, 0.54, 0xB9BEC4, 3, [0, 0.106, 0]), P.cil(0.032, 0.032, 1.10, 0x9BA0A6, 3, [0.0, 0.60, 0.40], null, 18), P.caja(0.44, 0.26, 0.09, 0x15171C, 12, [0, 1.22, 0.42]), P.caja(0.37, 0.17, 0.012, 0xFFC800, 7, [0, 1.22, 0.37])]);
    }, C.Mt(p, ry || 0), {
      linea: 0.0014
    });
    BAS = BAS || C.senal('peBas', [['TOR', 0.20, '#FFC800', '', 0.5]], 0.58, 0.34, {
      fondo: '#14161E',
      borde: '#FFC800',
      y: 1.05,
      postes: false,
      poste: 0x15171C
    });
    C.ponSenal(ob, 'peB', BAS, [p[0], p[1], p[2] + 0.48], ry || 0);
  };
  G.escalon = function (ob, i, x, h, nom, kg, on) {
    pon(ob, 'esc' + i, function () {
      return C.juntar([P.caja(1.16, h, 1.1, 0x30343F, 0, [0, h / 2, 0]), P.caja(1.18, 0.05, 1.12, 0xFFC800, 12, [0, h - 0.02, 0])]);
    }, C.Mt([x, 0, -0.6], 0), {
      linea: 0.0014
    });
    ES[i] = ES[i] || C.senal('escS' + i, [[nom, nom.length > 8 ? 0.115 : 0.15, '#FFFFFF', '', 0.30], [kg + ' KG', 0.19, '#FFC800', '', 0.70]], 1.04, 0.46, {
      fondo: '#14161E',
      borde: '#FFC800',
      y: 0,
      postes: false,
      poste: 0x30343F
    });
    C.ponSenal(ob, 'ess' + i, ES[i], [x, Math.max(0.02, h - 0.52), -0.022], 0);
  };

  /* ---------------- la esquina, el saco y el cinturon ---------------- */
  G.banquito = function (ob, p) {
    pon(ob, 'ocBan', function () {
      var L = [P.cil(0.19, 0.19, 0.06, RO, 12, [0, 0.47, 0], null, 28)];
      [0, 1, 2, 3].forEach(function (i) {
        var a = i * 1.571 + 0.785;
        L.push(P.cil(0.016, 0.016, 0.47, 0xB8BDC2, 3, [Math.sin(a) * 0.14, 0.225, Math.cos(a) * 0.14], null, 10));
      });
      return C.juntar(L);
    }, C.Mt(p, 0), {
      linea: 0.0013
    });
  };
  G.balde = function (ob, p) {
    pon(ob, 'ocBal', function () {
      return C.juntar([P.torno([[0.0, 0.01], [0.12, 0.01], [0.155, 0.28], [0.145, 0.28], [0.115, 0.03]], BL, 12), P.cil(0.135, 0.135, 0.01, 0xBFE4F0, 3, [0, 0.235, 0], null, 24)]);
    }, C.Mt(p, 0), {
      linea: 0.0013
    });
  };
  G.sacoBox = function (ob, p, inc, alto) {
    pon(ob, 'saco', function () {
      var m = new C.Malla();
      m.tubo([[0, -0.62, 0], [0, -0.68, 0], [0, -0.80, 0], [0, -1.7, 0], [0, -1.83, 0], [0, -1.86, 0]], function (u) {
        return u < 0.02 || u > 0.98 ? 0.10 : 0.175;
      }, C.colorL(RO), 12, 36);
      m.tubo([[0, -0.98, 0], [0, -1.02, 0], [0, -1.06, 0]], 0.178, C.colorL(BL), 12, 36);
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (q) {
        m.tubo([[q[0] * 0.14, -0.64, q[1] * 0.14], [q[0] * 0.07, -0.40, q[1] * 0.07], [0, -0.16, 0]], 0.009, C.colorL(0xB8BDC2), 3, 8);
      });
      m.tubo([[0, -0.16, 0], [0, 0.4, 0], [0, 1.1, 0]], 0.012, C.colorL(0xB8BDC2), 3, 8);
      return m.geo();
    }, C.Mr([p[0], alto || 2.45, p[2]], inc[0], 0, inc[1]), {
      linea: 0.0014
    });
  };
  // de coordenadas de Tor en reposo a donde esta ese hueso ahora
  C.enHueso = function (F, h) {
    var o = C.pegado(F, h, [0, 0, 0]),
      q = function (v) {
        return sub(C.pegado(F, h, v), o);
      };
    return C.Me(o, q([1, 0, 0]), q([0, 1, 0]), q([0, 0, 1]));
  };
  G.cintoOro = function (ob, id, F) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        R = [],
        n = 44;
      for (i = 0; i <= n; i++) {
        var a = i / n * 6.2832;
        R.push([Math.sin(a) * 0.173, 1.035, Math.cos(a) * 0.133 - 0.002]);
      }
      for (i = 0; i < n; i++) m.viga(R[i], R[i + 1], 0.048, 0.006, C.colorL(NE), 12, [Math.sin((i + 0.5) / n * 6.2832), 0, Math.cos((i + 0.5) / n * 6.2832)]);
      function placa(x, y, rx, ry, c, dz) {
        var N = 10,
          a0 = Math.asin(clamp(x / 0.173, -1, 1)),
          z = function (u) {
            return Math.cos(Math.asin(clamp(u / 0.173, -0.99, 0.99))) * 0.133 + dz;
          },
          V = [],
          k,
          o = m.v([x, y, z(x) + 0.004], [Math.sin(a0), 0, Math.cos(a0)], C.colorL(c), 3);
        for (k = 0; k < N; k++) {
          var b = k / N * 6.2832 + 0.314,
            px = x + Math.cos(b) * rx,
            py = y + Math.sin(b) * ry;
          V.push([m.v([px, py, z(px)], norma([Math.sin(a0) + 0.3 * Math.cos(b), 0.3 * Math.sin(b), Math.cos(a0)]), C.colorL(c), 3), m.v([px * 1.02, py + Math.sin(b) * 0.004, z(px) - 0.014], norma([Math.cos(b), Math.sin(b), 0.2]), C.colorL(c), 3)]);
        }
        for (k = 0; k < N; k++) {
          var A = V[k],
            B = V[(k + 1) % N];
          m.tri(o, A[0], B[0]);
          m.cuad(A[0], A[1], B[1], B[0]);
        }
      }
      placa(0, 1.040, 0.098, 0.078, 0xE8B021, 0.016);
      placa(0, 1.040, 0.072, 0.056, 0xB97F12, 0.022);
      placa(0, 1.040, 0.058, 0.044, 0xFFD24A, 0.027);
      placa(0.122, 1.036, 0.034, 0.044, 0xE8B021, 0.012);
      placa(-0.122, 1.036, 0.034, 0.044, 0xE8B021, 0.012);
      C.bulto(m, [0, 1.040, 0.165], 0.017, 1, C.colorL(RO), 12, {
        d: 2,
        ru: 0,
        ey: 1
      });
      [0, 1, 2, 3, 4, 5, 6, 7].forEach(function (k) {
        var b = k / 8 * 6.2832;
        C.bulto(m, [Math.cos(b) * 0.083, 1.040 + Math.sin(b) * 0.066, 0.148 - Math.abs(Math.cos(b)) * 0.011], 0.006, k, C.colorL(BL), 12, {
          d: 2,
          ru: 0,
          ey: 1
        });
      });
      return m.geo();
    }, C.enHueso(F, 'pelvis'), {
      linea: 0.0011
    });
  };

  /* ---------------- los golpes ---------------- */
  function env(x, a, b, c) {
    return x < 0 ? 0 : x < a ? 1 - Math.pow(1 - x / a, 2.2) : x < a + b ? 1 : x < a + b + c ? 1 - suave(0, 1, (x - a - b) / c) : 0;
  }
  C.guardia = function (t, o) {
    var s = C.sitio([o.p[0], 0, o.p[2]], o.rumbo),
      y0 = o.p[1] || 0,
      w = function (x, y, z) {
        return add(s.w(x, y, z), [0, y0, 0]);
      },
      d = s.d,
      f = o.f || 1.9,
      b = Math.sin(t * 6.2832 * f),
      v = Math.sin(t * 3.1416 * f),
      E = {
        jab: 0,
        cruz: 0,
        gancho: 0,
        patada: 0,
        rodilla: 0
      },
      rec = 0,
      baja = o.baja || 0;
    (o.golpes || []).forEach(function (g) {
      var q = g[1] === 'patada' ? [0.20, 0.05, 0.30] : g[1] === 'rodilla' ? [0.18, 0.05, 0.26] : g[1] === 'gancho' ? [0.13, 0.04, 0.22] : [0.10, 0.04, 0.19];
      E[g[1]] = Math.max(E[g[1]], env(t - g[0] + q[0], q[0], q[1], q[2]));
    });
    (o.pega || []).forEach(function (g) {
      rec = Math.max(rec, env(t - g[0], 0.06, 0.03, 0.34) * (g[1] || 1));
    });
    var k = E.patada,
      r = E.rodilla,
      gi = -26 + 44 * E.cruz + 22 * E.gancho * 0 - 20 * E.gancho + 60 * k + 26 * r,
      tq = -8 - 10 * E.jab + 26 * E.cruz - 26 * E.gancho + 14 * k;
    var p = {
      o: w(0.03 * v, 0.862 + 0.012 * b - 0.10 * baja + 0.05 * k + 0.05 * r - 0.02 * rec, 0.05 * E.cruz + 0.05 * E.jab + 0.10 * k - 0.07 * rec),
      rumbo: o.rumbo,
      pelvis: [6 - 14 * k - 16 * r, gi, 10 * k],
      abdomen: [7 - 6 * rec - 4 * k, tq * 0.4, 0],
      torax: [8 + 2 * b - 10 * rec - 6 * k, tq * 0.6, 0],
      cuello: [2 - 6 * rec, -gi * 0.35 - tq * 0.4, 0],
      cabeza: [-8 - 14 * rec + 4 * v, -gi * 0.5 - tq * 0.5 + 10 * rec, 3 * v]
    };
    p.pieL = {
      p: w(0.12, 0.088, 0.26),
      gira: 8 + 18 * k,
      polo: d(0.25, 0.2, 1)
    };
    p.pieR = {
      p: w(-0.17, 0.098 + 0.012 * E.cruz, -0.27),
      cab: 14 + 22 * E.cruz,
      gira: -38 + 34 * E.cruz,
      polo: d(-0.45, 0.2, 1)
    };
    if (k > 0) {
      var A = w(-0.17, 0.10, -0.27),
        B = w(-0.52, 0.62, 0.22),
        D = w(0.06, 1.02, 0.80),
        q = k < 0.5 ? mez(A, B, k * 2) : mez(B, D, k * 2 - 1);
      p.pieR = {
        p: add(q, mul(sub(B, mez(A, D, 0.5)), 0.35 * Math.sin(Math.PI * k))),
        cab: lerp(14, 62, k),
        gira: lerp(-38, 40, k),
        polo: d(-0.75, 0.75, 0.5)
      };
    }
    if (r > 0) {
      var A2 = w(-0.17, 0.10, -0.27),
        D2 = w(-0.12, 0.62, 0.10);
      p.pieR = {
        p: mez(A2, D2, r),
        cab: lerp(14, 48, r),
        gira: lerp(-38, 0, r),
        polo: d(-0.1, 0.5, 1)
      };
    }
    var y = -0.10 * baja * 1.0,
      L = w(0.125 + 0.02 * v, 1.385 + 0.012 * b + y, 0.33),
      R = w(-0.115 + 0.02 * v, 1.40 + 0.012 * b + y, 0.235),
      pL = d(0.55, -1, 0.05),
      pR = d(-0.6, -1, 0.0),
      dL = d(-0.10, 0.70, 0.72),
      dR = d(0.10, 0.80, 0.60),
      uL = d(-0.8, 0.3, -0.4),
      uR = d(0.8, 0.3, -0.4),
      e = E.jab;
    if (e) {
      L = mez(L, w(0.015, 1.475, 0.74), e);
      dL = norma(mez(dL, d(0, 0.02, 1), e));
      uL = norma(mez(uL, d(-0.9, -0.3, 0), e));
    }
    e = E.gancho;
    if (e) {
      L = mez(L, w(-0.06, 1.45, 0.50), e);
      pL = norma(mez(pL, d(1, -0.05, 0.1), e));
      dL = norma(mez(dL, d(-1, 0.02, 0.28), e));
      uL = norma(mez(uL, d(-0.1, 0.9, -0.2), e));
    }
    e = E.cruz;
    if (e) {
      R = mez(R, w(-0.01, 1.475, 0.80), e);
      dR = norma(mez(dR, d(0, 0.02, 1), e));
      uR = norma(mez(uR, d(0.9, -0.3, 0), e));
    }
    if (k) {
      R = mez(R, w(-0.10, 1.34, 0.32), k);
      pR = norma(mez(pR, d(-0.2, -1, 0.35), k));
      L = mez(L, w(0.10, 1.44, 0.24), k);
    }
    if (o.cubre) {
      L = mez(L, w(0.105, 1.475, 0.255), o.cubre);
      R = mez(R, w(-0.105, 1.475, 0.255), o.cubre);
      p.cabeza[0] += 10 * o.cubre;
    }
    C.lleva(p, 'L', L, 1, {
      polo: pL,
      dedos: dL,
      pulgar: uL
    });
    C.lleva(p, 'R', R, 1, {
      polo: pR,
      dedos: dR,
      pulgar: uR
    });
    return p;
  };
  /* la pelea suelta: pies que se mueven solos, golpes que se encadenan, esquives y golpes recibidos.
     o: { p, rumbo, mueve(t) -> [lado, adelante] en metros, gira(t) -> grados, golpes: [[cuando, tipo]], pega: [[cuando, fuerza, lado]], esquiva: [[cuando, lado]], cubre: [[cuando, cuanto]], cansa 0..1, fase }
     tipos: jab, cruz, gancho, upper, cuerpo, low, patada, alta, frontal, rodilla, alza (levanta la pierna para bloquear) */
  var TG = {
    //      antes, queda, vuelve, cadera, tronco, adelante, baja, ladea
    jab: [0.13, 0.03, 0.24, -7, -15, 0.075, 0.01, 0],
    cruz: [0.16, 0.03, 0.28, 40, 26, 0.075, 0.025, -4],
    gancho: [0.18, 0.03, 0.30, -36, -30, 0.05, 0.03, 5],
    upper: [0.19, 0.03, 0.30, 26, 18, 0.06, 0.03, -6],
    cuerpo: [0.19, 0.04, 0.30, -30, -26, 0.07, 0.12, 13],
    low: [0.25, 0.04, 0.36, 52, 6, 0.05, 0, 9],
    patada: [0.29, 0.05, 0.40, 62, 10, 0.05, -0.02, 15],
    alta: [0.32, 0.05, 0.44, 70, 12, 0.05, -0.03, 25],
    frontal: [0.26, 0.05, 0.36, -12, 0, 0.05, 0, 0],
    rodilla: [0.23, 0.06, 0.32, 24, 6, 0.09, -0.03, 0],
    alza: [0.16, 0.12, 0.26, 0, 0, -0.02, 0, 0]
  };
  function golpe(x, q) {
    var a = q[0],
      b = q[1],
      c = q[2];
    if (x < -a) return 0;
    if (x < 0) {
      var u = (x + a) / a;
      return u * u * (1.7 - 0.7 * u);
    }
    if (x < b) return 1;
    return x < b + c ? 1 - suave(0, 1, (x - b) / c) : 0;
  }
  function carga(x, q) {
    var u = (x + q[0] + 0.13) / 0.22;
    return u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0;
  }
  function rebote(x) {
    return x < 0 ? 0 : x < 0.05 ? suave(0, 0.05, x) : Math.exp(-(x - 0.05) * 6.5);
  }
  function curvo(A, B, D, u) {
    var v = 1 - u;
    return add(add(mul(A, v * v), mul(B, 2 * u * v)), mul(D, u * u));
  }
  C.pelea = function (t, o) {
    var mv = o.mueve || function () {
        return [0, 0];
      },
      gz = o.gira || function () {
        return 0;
      },
      y0 = o.p ? o.p[1] || 0 : 0,
      fa = o.fase || 0,
      ca = o.cansa || 0,
      S0 = o.en ? null : C.sitio([o.p[0], 0, o.p[2]], o.rumbo);
    function base(T) {
      if (o.en) {
        var g = o.en(T);
        return C.sitio([g[0], 0, g[1]], g[2]);
      }
      var m = mv(T),
        q = S0.w(m[0], 0, m[1]);
      return C.sitio([q[0], 0, q[2]], o.rumbo + gz(T));
    }
    var s = base(t),
      RU = o.en ? o.en(t)[2] : o.rumbo + gz(t),
      d = s.d,
      w = function (x, y, z) {
        return add(s.w(x, y, z), [0, y0, 0]);
      },
      E = {},
      hip = 0,
      tro = 0,
      ade = 0,
      baj = 0,
      lad = 0,
      rec = 0,
      rl = 0,
      rg = 0,
      es = 0,
      cu = 0,
      n;
    for (n in TG) E[n] = 0;
    (o.golpes || []).forEach(function (g) {
      var q = TG[g[1]],
        x = t - g[0],
        v = golpe(x, q),
        c = carga(x, q);
      E[g[1]] = Math.max(E[g[1]], v);
      v = v - 0.24 * c * (1 - v);
      hip += q[3] * v;
      tro += q[4] * v;
      ade += q[5] * Math.max(0, v);
      baj += q[6] * Math.max(0, v) + 0.018 * c;
      lad += q[7] * v;
    });
    (o.pega || []).forEach(function (g) {
      var v = rebote(t - g[0]) * (g[1] == null ? 1 : g[1]);
      rec += v;
      rl += v * (g[2] || 0);
      rg += v * (g[2] ? 0.35 : 1);
    });
    (o.esquiva || []).forEach(function (g) {
      var x = t - g[0];
      es += (g[1] || 1) * suave(-0.20, -0.02, x) * (1 - suave(0.05, 0.34, x));
    });
    (o.cubre || []).forEach(function (g) {
      var x = t - g[0];
      cu = Math.max(cu, (g[1] == null ? 1 : g[1]) * suave(-0.20, -0.04, x) * (1 - suave(0.10, 0.40, x)));
    });
    rec = Math.min(rec, 1.2);
    var K = Math.max(E.low, E.patada, E.alta),
      pat = Math.max(K, E.frontal, E.rodilla, E.alza),
      v1 = Math.sin((t + fa) * 5.1),
      v2 = Math.sin((t + fa) * 3.3 + 1),
      b = Math.abs(Math.sin((t + fa) * 8.4)),
      hy = 0.868 - 0.04 * ca + 0.016 * b * (1 - pat) - baj - 0.05 * Math.abs(es) - 0.035 * rec - 0.02 * cu + 0.055 * K + 0.03 * E.frontal + 0.03 * E.rodilla;
    var p = {
      o: w(0.022 * v2 + 0.085 * es + 0.02 * rl, hy, ade + 0.018 * v1 - 0.085 * rec - 0.04 * E.alta - 0.05 * E.frontal),
      rumbo: RU,
      pelvis: [6 - 12 * E.patada - 16 * E.alta - 14 * E.rodilla - 14 * E.frontal, -26 + hip + 3 * v2 + 5 * rl, 0.40 * lad],
      abdomen: [7 + 5 * ca - 7 * rec - 8 * E.frontal + 5 * Math.abs(es), tro * 0.45 + 2 * v1, 0.3 * lad - 9 * es],
      torax: [8 + 5 * ca + 2 * b - 9 * rec - 6 * E.alta + 6 * cu, tro * 0.55 + 6 * rl, 0.3 * lad - 9 * es],
      cuello: [2 - 7 * rg, 0, 0],
      cabeza: [-7 + 4 * v1 * 0.5 - 17 * rg + 8 * cu, 0, 0]
    };
    // la mirada se queda en el rival aunque el cuerpo gire; el golpe la arranca
    var giro = -26 + hip + tro + 3 * v2 + 2 * v1 + 11 * rl,
      mi = -clamp(giro, -62, 62);
    p.cuello[1] = mi * 0.42 + 12 * rl;
    p.cabeza[1] = mi * 0.55 + 26 * rl;
    p.cuello[2] = -0.35 * lad + 6 * es + 5 * rl;
    p.cabeza[2] = -0.40 * lad + 9 * es + 10 * rl;
    // los pies: cada uno planta y se levanta por turnos para seguir al cuerpo
    var PER = 0.40,
      pie = function (of, x, z, gi, yb) {
        var c = t / PER + of + fa,
          k = Math.floor(c),
          f = c - k,
          tk = function (j) {
            return (j - of - fa + 0.55) * PER;
          },
          A = base(tk(k)),
          B = base(tk(k + 1)),
          e = suave(0.42, 1, f),
          a = A.w(x, yb, z),
          bb = B.w(x, yb, z),
          l = ve.largo(sub(bb, a));
        return add(mez(a, bb, e), [0, y0 + (0.014 + Math.min(0.06, 0.35 * l)) * Math.sin(Math.PI * e), 0]);
      };
    var pL = pie(0, 0.12, 0.27, 8, 0.088),
      pR = pie(0.5, -0.17, -0.28, -38, 0.104 + 0.012 * E.cruz);
    p.pieL = {
      p: pL,
      gira: 8 + 46 * K - 10 * E.gancho,
      cab: 10 * E.gancho,
      polo: d(0.25 + 0.4 * K, 0.2, 1)
    };
    p.pieR = {
      p: pR,
      cab: 16 + 24 * Math.max(E.cruz, E.upper),
      gira: -38 + 34 * Math.max(E.cruz, E.upper),
      polo: d(-0.45, 0.2, 1)
    };
    // las patadas: rodilla arriba, cadera que abre y la tibia que llega
    [['low', [-0.42, 0.46, 0.16], [0.10, 0.52, 0.80], 58, [-0.8, 0.5, 0.6]], ['patada', [-0.52, 0.78, 0.16], [0.10, 1.04, 0.80], 62, [-0.75, 0.75, 0.5]], ['alta', [-0.58, 1.02, 0.06], [0.12, 1.47, 0.66], 64, [-0.9, 0.12, 0.9]]].forEach(function (q) {
      var e = E[q[0]];
      if (e > 0) p.pieR = {
        p: curvo(pR, add(w(q[1][0], q[1][1], q[1][2]), [0, 0.10, 0]), w(q[2][0], q[2][1], q[2][2]), e),
        cab: lerp(16, q[3], suave(0, 0.5, e)),
        gira: lerp(-38, 42, e),
        polo: d(q[4][0], q[4][1], q[4][2])
      };
    });
    if (E.rodilla > 0) p.pieR = {
      p: curvo(pR, w(-0.20, 0.42, -0.24), w(-0.10, 0.64, 0.12), E.rodilla),
      cab: lerp(16, 50, E.rodilla),
      gira: lerp(-38, 0, E.rodilla),
      polo: d(-0.1, 0.5, 1)
    };
    if (E.frontal > 0) p.pieL = {
      p: curvo(pL, w(0.13, 0.98, 0.20), w(0.02, 1.06, 0.80), E.frontal),
      cab: lerp(0, -42, suave(0.2, 1, E.frontal)),
      gira: 4,
      polo: d(0.15, 1, 0.4)
    };
    if (E.alza > 0) p.pieL = {
      p: mez(p.pieL.p, w(0.20, 0.50, 0.24), E.alza),
      cab: 30 * E.alza,
      gira: 24,
      polo: d(0.45, 0.5, 1)
    };
    // las manos: la que no pega vuelve al menton
    var cd = -0.05 * ca,
      L = w(0.125 + 0.025 * v2, 1.395 + 0.018 * v1 - baj + cd, 0.335 + 0.03 * v2),
      R = w(-0.112 + 0.02 * v1, 1.415 + 0.014 * v2 - baj + cd, 0.235 + 0.02 * v1),
      oL = d(0.62, -0.8, 0.5),
      oR = d(-0.66, -0.8, 0.5),
      dL = d(-0.10, 0.70, 0.72),
      dR = d(0.10, 0.80, 0.60),
      uL = d(-0.35, 0.25, -0.9),
      uR = d(0.35, 0.25, -0.9),
      e;
    // la guardia va con la cabeza: si el cansancio o un golpe lo inclinan, las manos siguen delante del menton
    var hc = sub(C.esqueleto(p).cabeza.o, w(0, 0, 0)),
      hx = ve.dot(hc, d(1, 0, 0)),
      hz = ve.dot(hc, d(0, 0, 1)),
      sh = sub(w(0.9 * (hx + 0.06), hc[1] - 1.46 + baj, hz - 0.10), w(0, 0, 0)),
      g = function (x, y, z) {
        return add(w(x, y - baj, z), sh);
      };
    L = add(L, sh);
    R = add(R, sh);
    e = Math.max(E.cruz, E.upper);
    L = mez(L, g(0.10, 1.475, 0.235), 0.85 * e);
    e = Math.max(E.jab, E.gancho, E.cuerpo);
    R = mez(R, g(-0.095, 1.48, 0.215), 0.85 * e);
    e = Math.max(cu, 0.55 * Math.min(1, rec));
    if (e) {
      L = mez(L, g(0.098, 1.50, 0.225), e);
      R = mez(R, g(-0.098, 1.50, 0.225), e);
    }
    // (d() da direcciones de largo 1: un corrimiento se mide con w, no con d)
    e = E.jab;
    if (e) {
      L = curvo(L, w(0.09, 1.44, 0.52), w(0.015, 1.485, 0.80), e);
      dL = norma(mez(dL, d(0, 0.02, 1), e));
      uL = norma(mez(uL, d(-0.9, -0.3, 0), e));
    }
    e = E.gancho;
    if (e) {
      L = curvo(L, w(0.40, 1.42, 0.44), w(-0.07, 1.475, 0.56), e);
      oL = norma(mez(oL, d(1, -0.05, 0.1), e));
      dL = norma(mez(dL, d(-1, 0.02, 0.28), e));
      uL = norma(mez(uL, d(-0.1, 0.9, -0.2), e));
    }
    e = E.cuerpo;
    if (e) {
      L = curvo(L, w(0.42, 1.02, 0.36), w(-0.03, 1.10, 0.60), e);
      oL = norma(mez(oL, d(1, -0.35, 0), e));
      dL = norma(mez(dL, d(-0.8, 0.1, 0.6), e));
      uL = norma(mez(uL, d(-0.1, 0.9, -0.2), e));
    }
    e = E.cruz;
    if (e) {
      R = curvo(R, w(-0.10, 1.45, 0.48), w(-0.01, 1.485, 0.86), e);
      dR = norma(mez(dR, d(0, 0.02, 1), e));
      uR = norma(mez(uR, d(0.9, -0.3, 0), e));
    }
    e = E.upper;
    if (e) {
      R = curvo(R, w(-0.20, 1.02, 0.34), w(-0.01, 1.44, 0.58), e);
      oR = norma(mez(oR, d(-0.35, -1, 0.1), e));
      dR = norma(mez(dR, d(0.05, 0.92, 0.35), e));
      uR = norma(mez(uR, d(0.5, 0.2, -0.8), e));
    }
    if (K) {
      R = curvo(R, w(-0.12, 1.04, 0.34), w(-0.36, 1.02, 0.02), K);
      oR = norma(mez(oR, d(-0.9, -0.3, -0.5), K));
      dR = norma(mez(dR, d(-0.3, -0.7, 0.4), K));
      uR = norma(curvo(uR, d(0.2, 1, 0.2), d(0.6, 0.1, 0.6), K));
      L = mez(L, g(0.10, 1.49, 0.24), K);
    }
    // una mano pegada al hombro da vuelta el codo: nunca a menos de 20 cm
    var F = C.esqueleto(p),
      fz = d(0, 0.15, 1);
    [['L', L], ['R', R]].forEach(function (q) {
      var v = sub(q[1], F['brazo' + q[0]].o),
        a = ve.dot(v, fz),
        pe = ve.largo(sub(v, mul(fz, a))) / 0.24,
        ne = pe < 1 ? 0.21 * Math.sqrt(1 - pe * pe) : 0,
        f = pe < 1 ? add(q[1], mul(fz, Math.log(1 + Math.exp((ne - a) * 32)) / 32 * (1 - suave(0.8, 1, pe)))) : q[1];
      if (q[0] === 'L') L = f;else R = f;
    });
    C.lleva(p, 'L', L, 1, {
      polo: oL,
      dedos: dL,
      pulgar: uL
    });
    C.lleva(p, 'R', R, 1, {
      polo: oR,
      dedos: dR,
      pulgar: uR
    });
    return p;
  };
  /* un cruce entre dos: L: [[cuando, quien 0 | 1, tipo, llega 0..1]] -> { a, b: lo que cada uno le pasa a C.pelea; hits: [[cuando, a quien, fuerza, tipo]] }. El que no recibe esquiva, se cubre o levanta la pierna. */
  C.cruce = function (L) {
    var r = {
      a: {
        golpes: [],
        pega: [],
        esquiva: [],
        cubre: []
      },
      b: {
        golpes: [],
        pega: [],
        esquiva: [],
        cubre: []
      },
      hits: []
    };
    L.forEach(function (x, i) {
      var y = x[1] ? r.b : r.a,
        z = x[1] ? r.a : r.b,
        ti = x[2],
        k = x[3] || 0,
        lado = {
          jab: 0,
          frontal: 0,
          rodilla: 0,
          upper: 0,
          gancho: 1,
          cuerpo: 0.3
        }[ti];
      if (lado == null) lado = -1;
      y.golpes.push([x[0], ti]);
      if (ti === 'alza') return;
      if (k > 0) {
        z.pega.push([x[0] - 0.01, k * (ti === 'low' ? 0.35 : ti === 'jab' ? 0.7 : 1), ti === 'low' ? 0 : lado]);
        r.hits.push([x[0], x[1] ? 0 : 1, k, ti]);
      } else if (ti === 'low') z.golpes.push([x[0], 'alza']);else if (ti === 'patada' || ti === 'alta' || ti === 'cuerpo') {
        z.cubre.push([x[0], 1]);
        r.hits.push([x[0], x[1] ? 0 : 1, 0.25, ti]);
      } else z.esquiva.push([x[0], ti === 'gancho' ? 1 : i % 2 ? 1 : -1]);
    });
    // entran para pegar y salen: la distancia a la mitad, y el giro de los dos en torno al centro
    r.gira = function (o) {
      o = Object.assign({
        c: [0, 0],
        a: 0,
        w: 16,
        cerca: 0.505,
        lejos: 0.62
      }, o || {});
      var en = function (quien) {
        return function (T) {
          var k = 0,
            i;
          for (i = 0; i < L.length; i++) {
            var x = T - L[i][0];
            k = Math.max(k, suave(-0.42, -0.10, x) * (1 - suave(0.16, 0.60, x)));
          }
          var g = (o.a + o.w * T + 5 * Math.sin(T * 1.7)) * G2R + (quien ? Math.PI : 0),
            h = lerp(o.lejos, o.cerca, k) + 0.02 * Math.sin(T * 2.9 + quien * 2);
          return [o.c[0] + Math.sin(g) * h, o.c[1] + Math.cos(g) * h, g / G2R + 180];
        };
      };
      return [en(0), en(1)];
    };
    return r;
  };
  // hincado en una pierna, mirando a rumbo
  C.hincadoRing = function (t, o) {
    var s = C.sitio([o.p[0], 0, o.p[2]], o.rumbo),
      y = o.p[1] || 0,
      w = function (a, b, c) {
        return add(s.w(a, b, c), [0, y, 0]);
      },
      r = Math.sin(t * 1.9);
    return {
      o: w(0, 0.515, 0),
      rumbo: o.rumbo,
      pelvis: [4, 0, 0],
      abdomen: [6, 0, 0],
      torax: [6 - r, 0, 0],
      cuello: [2, 0, 0],
      cabeza: [0 + 2 * r, 0, 0],
      pieL: {
        p: w(0.13, 0.080, 0.42),
        gira: 8,
        polo: s.d(0.15, 0.7, 1)
      },
      pieR: {
        p: w(-0.11, 0.105, -0.40),
        cab: 58,
        gira: 0,
        polo: s.d(-0.05, -0.8, 1)
      },
      brazoL: {
        flex: 24,
        abre: 12,
        codo: 46
      },
      brazoR: {
        flex: 18,
        abre: 12,
        codo: 50
      }
    };
  };
  // de espaldas, con las manos trabadas en el pecho (cabeza hacia rumbo); lucha: 0..1
  C.derribado = function (t, o) {
    var p = C.acostado(t, {
        p: o.p,
        rumbo: o.rumbo,
        k: 1
      }),
      a = o.rumbo * G2R,
      Y = [Math.sin(a), 0, Math.cos(a)],
      X = ve.cruz(Y, U),
      w = function (x, y, z) {
        return add(add(o.p, [0, z, 0]), add(mul(X, x), mul(Y, y)));
      },
      q = Math.sin(t * 5.2) * (o.lucha == null ? 1 : o.lucha),
      sube = Math.max(0, Math.sin(t * 2.6)) * (o.lucha == null ? 1 : o.lucha);
    p.o = add(p.o, [0, 0.01 + 0.04 * sube, 0]);
    p.pelvis = [0, 0, 0];
    p.abdomen = [2, 0, 0];
    p.torax = [6 + 2 * q, 3 * q, 0];
    p.cuello = [12, 0, 0];
    p.cabeza = [10 + 3 * q, 8 * q, 0];
    p.pieL = {
      p: w(0.19, -0.42 + 0.02 * q, 0.088),
      gira: 6,
      polo: [0, 1, 0]
    };
    p.pieR = {
      p: w(-0.17, -0.46 - 0.02 * q, 0.088),
      gira: -6,
      polo: [0, 1, 0]
    };
    var g = w(0.02 + 0.02 * q, 0.34 + 0.015 * q, 0.375 + 0.02 * sube);
    p._g = g;
    ['L', 'R'].forEach(function (S) {
      var s = S === 'L' ? 1 : -1;
      C.lleva(p, S, add(g, mul(X, s * 0.052)), 1, {
        polo: norma(add(mul(X, s), mul(Y, -0.6))),
        dedos: norma(add(mul(X, -s * 0.5), add(mul(Y, 0.75), [0, 0.25, 0]))),
        pulgar: norma(add(U, mul(X, -s * 0.2)))
      });
    });
    return p;
  };
  // de rodillas al costado, con el pecho encima; agarra: el punto que jala con las dos manos
  C.encima = function (t, o) {
    var s = C.sitio([o.p[0], 0, o.p[2]], o.rumbo),
      y = o.p[1] || 0,
      w = function (a, b, c) {
        return add(s.w(a, b, c), [0, y, 0]);
      },
      q = Math.sin(t * 5.2),
      p = {
        o: w(0, 0.44, 0),
        rumbo: o.rumbo,
        pelvis: [50 + 2 * q, 0, 0],
        abdomen: [12, 0, 0],
        torax: [8 + 2 * q, 0, 3 * q],
        cuello: [-18, 0, 0],
        cabeza: [-22, 6 * q, 0],
        pieL: {
          p: w(0.21, 0.10, -0.40),
          cab: 62,
          gira: 8,
          polo: s.d(0.35, -0.5, 1)
        },
        pieR: {
          p: w(-0.21, 0.10, -0.42),
          cab: 62,
          gira: -8,
          polo: s.d(-0.35, -0.5, 1)
        }
      };
    ['L', 'R'].forEach(function (S) {
      var l = S === 'L' ? 1 : -1;
      C.lleva(p, S, add(o.agarra, add(mul(s.d(l, 0, 0), 0.088), [0, 0.060, 0])), 1, {
        polo: s.d(l, 0.35, -0.2),
        dedos: s.d(-l * 0.45, -0.55, 0.7),
        pulgar: s.d(-l * 0.8, 0.3, 0.3)
      });
    });
    return p;
  };
})(window);
