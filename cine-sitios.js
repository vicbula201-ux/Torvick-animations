/* GENERADO por compilar.js desde cine-sitios.jsx — no editar a mano. */
/* ============================================================
   CINE-SITIOS — agrega a window.CINE.G los lugares donde se entrena y se cuenta: la tarima de competencia de noche,
   la azotea sobre la ciudad, la playa con palmeras y el deposito de cargas. En todos, el suelo de Tor esta en y = 0 y el
   centro en [0, 0]. Cada uno es una funcion que pone sus objetos (G.tarima(ob, t)) y trae su lugar y su luz (C.SITIO.tarima).
   Va despues de cine-gym.js.
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
    ve = K.vec,
    clamp = C.clamp,
    lerp = C.lerp,
    suave = C.suave,
    azar = C.azar,
    LUZ = C.LUZ,
    G = C.G;
  var add = ve.add,
    mul = ve.mul,
    norma = ve.norma,
    P = C.pieza,
    caja = P.caja,
    cil = P.cil,
    bola = P.bola,
    pon = P.pon,
    torno = P.torno;
  var L0 = {
      linea: 0,
      sombra: false
    },
    AM = 0xFFC800,
    RO = 0xD9362B,
    NE = 0x26272B,
    BL = 0xF4F1EA,
    AC = 0xB9BEC4,
    VE = 0x14905F,
    AZ = 0x2B4FA0;
  function T3() {
    return global.THREE;
  }

  /* ---------------- la tarima de competencia: el publico a oscuras adelante (+z), la pantalla con TOR atras ---------------- */
  G.tarima = function (ob, t, o) {
    o = o || {};
    pon(ob, 'ta-piso', function () {
      var L = [caja(24, 0.9, 13, 0x23252C, 0, [0, -0.50, -1.5]), caja(24, 0.05, 0.05, AM, 7, [0, -0.08, 5.02])],
        i;
      for (i = 0; i < 9; i++) L.push(caja(0.272, 0.05, 2.6, [0xC49360, 0xB98450, 0xCF9F6C][i % 3], 12, [-1.10 + i * 0.275, -0.025, 0]));
      [-1, 1].forEach(function (s) {
        L.push(caja(0.9, 0.05, 2.6, 0x33363E, 0, [s * 1.69, -0.025, 0]), caja(4.6, 0.052, 0.10, RO, 0, [0, -0.025, s * 1.35]), caja(0.10, 0.052, 2.8, RO, 0, [s * 2.19, -0.025, 0]));
      });
      return C.juntar(L);
    }, null, {
      linea: 0
    });
    pon(ob, 'ta-fondo', function () {
      var L = [caja(24, 9, 0.2, 0x15171D, 0, [0, 4, -7.6])],
        i,
        j;
      for (i = 0; i < 7; i++) if (i !== 3) for (j = 0; j < 3; j++) L.push(caja(2.5, 1.7, 0.1, [0x2A2E3A, 0x323748][(i + j) % 2], 0, [-8.1 + i * 2.7, 1.3 + j * 1.9, -7.45]));
      [-1, 1].forEach(function (s) {
        for (i = 0; i < 3; i++) L.push(caja(0.10, 5.6, 0.10, [AM, RO, AM][i], 7, [s * (3.4 + i * 1.7), 2.8, -7.3]));
        L.push(caja(1.3, 0.6, 1.0, NE, 0, [s * 6.4, 0.25, -4.6]), caja(1.1, 0.6, 0.9, 0x33363E, 0, [s * 6.4, 0.85, -4.6]), caja(1.1, 0.6, 0.9, NE, 0, [s * 6.4, 1.46, -4.6]));
      });
      return C.juntar(L);
    }, null, L0);
    var S = C.senal('tarimaTor', [['TOR', 0.80, '#FFD400', '', 0.5]], 5.2, 2.3, {
      y: 0,
      postes: 0,
      fondo: '#14110F',
      borde: '#FFD400'
    });
    if (!o.sinCartel) C.ponSenal(ob, 'ta-cartel', S, [0, 2.3, -7.35], 0, 1);
    pon(ob, 'ta-truss', function () {
      var m = new C.Malla(),
        c = C.colorL(0x8E949E),
        z,
        x,
        k;
      [-4.6, 3.6].forEach(function (z) {
        [[0, 0], [0.3, 0], [0, 0.3], [0.3, 0.3]].forEach(function (q) {
          m.tubo([[-8, 6 + q[0], z + q[1]], [8, 6 + q[0], z + q[1]]], 0.028, c, 3, 6);
        });
        for (k = 0; k < 32; k++) {
          x = -8 + k * 0.5;
          m.tubo([[x, 6, z], [x + 0.25, 6.3, z], [x + 0.5, 6, z]], 0.014, c, 3, 5);
        }
      });
      [-8, 8].forEach(function (x) {
        [-4.6, 3.6].forEach(function (z) {
          m.viga([x, -1, z + 0.15], [x, 6.2, z + 0.15], 0.17, 0.17, C.colorL(0x4A4E58), 3);
        });
      });
      return m.geo();
    }, null, L0);
    pon(ob, 'ta-focos', function () {
      var L = [];
      [-4.6, 3.6].forEach(function (z, f) {
        for (var i = 0; i < 7; i++) {
          var x = -6 + i * 2;
          L.push(cil(0.17, 0.13, 0.34, NE, 0, [x, 5.72, z + 0.15], [f ? 24 : -24, 0, 0], 16), cil(0.145, 0.145, 0.012, [0xFFF2D6, 0xFFE08A, 0xFFF2D6][i % 3], 7, [x, 5.56, z + 0.15 + (f ? -0.07 : 0.07)], [f ? 24 : -24, 0, 0], 20));
        }
      });
      return C.juntar(L);
    }, null, L0);
    if (!o.sinPublico) {
      pon(ob, 'ta-gente', function () {
        var L = [];
        for (var f = 0; f < 9; f++) for (var i = 0; i < 34; i++) L.push([-11 + i * 0.66 + f % 2 * 0.33 + 0.12 * azar(f * 7 + i), 7.4 + f * 0.95, 180, f * 40 + i, -1.0 + f * 0.24]);
        return C.publico(L, null, {
          sem: 3
        });
      }, null, L0);
      pon(ob, 'ta-gradas', function () {
        return C.juntar([0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (f) {
          return caja(26, 1, 0.97, 0x2A2D36, 0, [0, -1.5 + f * 0.24, 7.4 + f * 0.95]);
        }).concat([caja(26, 7, 0.2, 0x1B1D24, 0, [0, 2, 16.4]), caja(0.2, 9, 24, 0x1B1D24, 0, [-13, 3, 4]), caja(0.2, 9, 24, 0x1B1D24, 0, [13, 3, 4])]));
      }, null, L0);
    }
  };
  LUZ.tarima = Object.assign({}, LUZ.nocturno, {
    sol: [0.42, 0.74, 0.52],
    solC: 0xFFF0D8,
    solK: 1.35,
    amb: 0x5A6C9C,
    ambK: 0.50,
    hor: 0x7A7A92,
    horK: 0.44,
    reb: 0xA08468,
    rebK: 0.40,
    niebla: 0x1C2233,
    dens: 0.010
  });

  /* ---------------- la azotea: el piso de losa, la baranda, el tanque de agua y la ciudad abajo ---------------- */
  function edificio(m, x, z, y0, w, d, h, s) {
    var c = [0xD8C8AE, 0xC79878, 0xA9B4C0, 0xE6DCC8, 0xB98A70, 0x8FA0AE][Math.floor(azar(s) * 6)],
      k = 0.86 + 0.24 * azar(s + 1),
      v = C.colorL(0x3C5068),
      lu = C.colorL(0xFFD98A),
      n = Math.min(13, Math.floor(h / 3.4));
    m.viga([x, y0 + h / 2, z - d / 2], [x, y0 + h / 2, z + d / 2], w / 2, h / 2, C.tonoL(c, k), 0);
    m.viga([x, y0 + h + 0.25, z - d / 2 - 0.2], [x, y0 + h + 0.25, z + d / 2 + 0.2], w / 2 + 0.2, 0.3, C.tonoL(c, k * 0.82), 0);
    for (var i = 0; i < n; i++) {
      var y = y0 + h - 2.4 - i * 3.4;
      m.viga([x, y, z - d / 2 - 0.05], [x, y, z + d / 2 + 0.05], w * 0.42, 0.75, v, 12);
      m.viga([x - w / 2 - 0.05, y, z], [x + w / 2 + 0.05, y, z], d * 0.42, 0.75, v, 12);
      var q = Math.floor(w / 2.4);
      for (var j = 1; j < q; j++) {
        var xx = x - w * 0.42 + w * 0.84 * j / q;
        m.viga([xx, y, z - d / 2 - 0.09], [xx, y, z + d / 2 + 0.09], 0.16, 0.8, C.tonoL(c, k), 0);
        if (azar(s + i * 7 + j * 3) > 0.86) m.viga([xx - 0.8, y, z - d / 2 - 0.07], [xx - 0.8, y, z + d / 2 + 0.07], 0.5, 0.62, lu, 7);
      }
    }
  }
  C.edificio = edificio;
  G.azotea = function (ob, o) {
    o = o || {};
    pon(ob, 'az-piso', function () {
      var L = [];
      for (var i = 0; i < 12; i++) for (var j = 0; j < 12; j++) L.push(caja(1.19, 0.06, 1.19, new (T3().Color)(0xB9AC98).multiplyScalar(0.92 + 0.14 * azar(i * 5 + j * 3.3)).getHex(), 0, [-6.6 + i * 1.2, -0.03, -6.6 + j * 1.2]));
      L.push(caja(14.5, 14, 14.5, 0x8F7A66, 0, [0, -7.06, 0]));
      return C.juntar(L);
    }, null, {
      linea: 0
    });
    pon(ob, 'az-borde', function () {
      var L = [];
      [-1, 1].forEach(function (s) {
        L.push(caja(14.4, 0.62, 0.24, 0xC67A5C, 0, [0, 0.31, s * 7.1]), caja(14.6, 0.07, 0.34, 0xE6DCC8, 0, [0, 0.65, s * 7.1]), caja(0.24, 0.62, 14.4, 0xC67A5C, 0, [s * 7.1, 0.31, 0]), caja(0.34, 0.07, 14.6, 0xE6DCC8, 0, [s * 7.1, 0.65, 0]));
        L.push(cil(0.022, 0.022, 14.2, AC, 3, [0, 1.05, s * 7.1], [0, 0, 90], 10), cil(0.022, 0.022, 14.2, AC, 3, [s * 7.1, 1.05, 0], [90, 0, 0], 10));
        for (var i = 0; i < 8; i++) L.push(cil(0.022, 0.022, 0.4, AC, 3, [-7 + i * 2, 0.86, s * 7.1], null, 10), cil(0.022, 0.022, 0.4, AC, 3, [s * 7.1, 0.86, -7 + i * 2], null, 10));
      });
      return C.juntar(L);
    }, null, {
      linea: 0.0012
    });
    pon(ob, 'az-cosas', function () {
      var L = [caja(2.6, 2.5, 2.0, 0xD8C8AE, 0, [-5.2, 1.25, -5.4]), caja(2.8, 0.12, 2.2, 0xC67A5C, 0, [-5.2, 2.55, -5.4]), caja(0.85, 1.95, 0.05, RO, 0, [-5.2, 0.98, -4.39]), cil(1.05, 1.05, 1.7, 0x8A5C3A, 0, [5.1, 2.65, -5.2], null, 26), cil(0.02, 1.2, 0.7, 0x5A3E2A, 0, [5.1, 3.85, -5.2], null, 26)];
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (q) {
        L.push(caja(0.10, 1.85, 0.10, 0x4A4E58, 3, [5.1 + q[0] * 0.7, 0.92, -5.2 + q[1] * 0.7]));
      });
      [0, 1, 2].forEach(function (i) {
        L.push(cil(1.065, 1.065, 0.05, 0x3A3D44, 3, [5.1, 2.05 + i * 0.6, -5.2], null, 26));
      });
      [[5.8, 3.4], [6.0, 4.6], [-6.1, 2.2]].forEach(function (q, i) {
        L.push(caja(0.7, 0.42, 0.7, 0xA0603E, 0, [q[0], 0.21, q[1]]));
        for (var j = 0; j < 9; j++) L.push(bola(0.20 + 0.07 * azar(i * 9 + j), [0x4E7F34, 0x6B9A40, 0x3E6E32][j % 3], 0, [q[0] + 0.34 * (azar(j * 3 + i) - 0.5) * 1.6, 0.52 + 0.30 * azar(j * 5 + i), q[1] + 0.34 * (azar(j * 7 + i) - 0.5) * 1.6]));
      });
      return C.juntar(L);
    }, null, {
      linea: 0.0013
    });
    pon(ob, 'az-ciudad', function () {
      var m = new C.Malla();
      for (var i = 0; i < 120; i++) {
        var a = azar(i * 1.7) * 6.283,
          r = 19 + 190 * Math.pow(azar(i * 2.9), 0.8),
          h = 14 + 30 * azar(i * 3.9) + r * 0.06;
        edificio(m, Math.cos(a) * r, Math.sin(a) * r, -46, 9 + 9 * azar(i * 4.1), 9 + 9 * azar(i * 5.1), Math.min(r < 40 ? 44 : 78, h + 12), i * 3.7);
      }
      return m.geo();
    }, null, L0);
  };
  LUZ.azotea = Object.assign({}, LUZ.dorada, {
    sol: [0.62, 0.30, 0.52],
    solK: 1.62,
    dens: 0.0012,
    solC: 0xFFDCB4,
    reb: 0xC09A84,
    amb: 0x9DB6E4,
    ambK: 0.60,
    hor: 0xF2D0B0,
    niebla: 0xEBCDB4,
    cielo: Object.assign({}, LUZ.dorada.cielo, {
      alto: 0x3F78C4,
      medio: 0xA8BCD8,
      bajo: 0xFFD2A0,
      nubes: 0.6
    })
  });

  /* ---------------- la playa: arena, palmeras atras, el mar a -x ---------------- */
  var MAR = -0.62;
  function altoP(x, z) {
    var a = suave(3.2, 9, Math.sqrt(x * x + z * z)),
      y = a * 0.35 * (C.fbm(x / 6 + 3, z / 6, 3) - 0.45);
    if (x < -4.5) {
      var u = -4.5 - x;
      y -= 0.10 * u + 0.006 * u * u;
    }
    if (x > 9) y += 0.10 * (x - 9);
    return clamp(y, -9, 12);
  }
  G.playa = function (ob) {
    pon(ob, 'pl-palmas', function () {
      var L = [];
      for (var i = 0; i < 34; i++) L.push([8 + 12 * azar(i * 1.9), -46 + i * 2.8 + 2 * azar(i * 3.1), 6.5 + 3 * azar(i * 2.3), i]);
      return C.palmeras(L, altoP, {
        lod: 1
      });
    }, null, {
      linea: 0
    });
    pon(ob, 'pl-verde', function () {
      var L = [];
      for (var i = 0; i < 60; i++) L.push([11 + 14 * azar(i * 1.3), -50 + i * 1.75, 0.6 + 0.9 * azar(i * 2.7), i]);
      return C.arbustos(L, altoP);
    }, null, L0);
    pon(ob, 'pl-cosas', function () {
      var L = [];
      for (var i = 0; i < 26; i++) {
        var x = -4 + 11 * azar(i * 3.3),
          z = -12 + 26 * azar(i * 1.9);
        if (x * x + z * z < 6) continue;
        L.push([x, z, 0.03 + 0.07 * azar(i * 5.1), i]);
      }
      return C.piedras(L, altoP);
    }, null, {
      linea: 0.0009
    });
    pon(ob, 'pl-isla', function () {
      return C.arbustos([[-190, -120, 22, 1], [-210, -90, 30, 2], [-215, -60, 24, 3], [-240, 40, 26, 4], [-250, 70, 34, 5]], function () {
        return -9;
      });
    }, null, L0);
  };

  /* ---------------- el deposito: contenedores de colores, tarimas con cajas, el piso de cemento ---------------- */
  G.contenedor = function (ob, id, p, ry, c) {
    pon(ob, id, function () {
      var L = [caja(2.44, 2.5, 6.1, c, 0, [0, 1.25, 0])],
        i;
      for (i = 0; i < 20; i++) [-1, 1].forEach(function (s) {
        L.push(caja(0.05, 2.2, 0.14, c, 0, [s * 1.235, 1.25, -2.85 + i * 0.3]));
      });
      for (i = 0; i < 7; i++) L.push(caja(0.16, 2.2, 0.05, c, 0, [-1.02 + i * 0.34, 1.25, 3.06]));
      [-0.35, 0.35].forEach(function (x) {
        L.push(cil(0.022, 0.022, 2.3, AC, 3, [x, 1.25, 3.11], null, 8));
      });
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'cont' + c,
      linea: 0.0012
    });
  };
  G.bulto = function (ob, id, M, o) {
    o = o || {};
    pon(ob, id, function () {
      var a = 0.21,
        b = 0.15;
      return C.juntar([caja(2 * a, 2 * b, 0.30, 0xC79A62, 0), caja(2 * a + 0.004, 0.004, 0.05, 0xE8D8B0, 0, [0, b, 0]), caja(0.004, 0.10, 0.05, 0xE8D8B0, 0, [a, b - 0.05, 0]), caja(0.004, 0.10, 0.05, 0xE8D8B0, 0, [-a, b - 0.05, 0]), caja(0.10, 0.07, 0.004, RO, 0, [0.12, -0.06, 0.151])]);
    }, M, {
      g: 'bulto',
      linea: 0.0011
    });
  };
  G.pila = function (ob, id, p, ry, nx, ny, nz) {
    pon(ob, id, function () {
      var L = [];
      for (var i = 0; i < 6; i++) L.push(caja(0.14, 0.022, 1.0, 0x9A7044, 0, [-0.5 + i * 0.2, 0.13, 0]));
      [-0.45, 0, 0.45].forEach(function (z) {
        L.push(caja(1.2, 0.10, 0.10, 0x8A6038, 0, [0, 0.06, z]));
      });
      for (var y = 0; y < ny; y++) for (var x = 0; x < nx; x++) for (var z = 0; z < nz; z++) {
        var s = y * 9 + x * 3 + z,
          w = 1.14 / nx,
          d = 0.94 / nz;
        L.push(caja(w * 0.97, 0.29, d * 0.97, [0xC79A62, 0xBB8C54, 0xD0A66E][s % 3], 0, [-0.57 + (x + 0.5) * w, 0.29 + y * 0.30, -0.47 + (z + 0.5) * d], [0, (azar(s + p[0]) - 0.5) * 3, 0]), caja(w * 0.98, 0.003, 0.04, 0xE8D8B0, 0, [-0.57 + (x + 0.5) * w, 0.437 + y * 0.30, -0.47 + (z + 0.5) * d]));
      }
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      linea: 0.0012
    });
  };
  G.deposito = function (ob) {
    pon(ob, 'de-piso', function () {
      var L = [];
      for (var i = 0; i < 10; i++) for (var j = 0; j < 10; j++) L.push(caja(2.98, 0.05, 2.98, new (T3().Color)(0x9A9890).multiplyScalar(0.93 + 0.12 * azar(i * 7 + j * 3.1)).getHex(), 0, [-13.5 + i * 3, -0.025, -13.5 + j * 3]));
      [-1, 1].forEach(function (s) {
        L.push(caja(0.12, 0.052, 30, AM, 0, [s * 2.4, -0.025, 0]));
      });
      return C.juntar(L);
    }, null, {
      linea: 0
    });
    [[-6.6, 0, -7, 0, RO], [-6.6, 2.52, -7, 0, AZ], [-6.6, 0, 0, 0, AZ], [-6.6, 0, 7, 0, AM], [-6.6, 2.52, 7, 0, VE], [6.8, 0, -8, 0, VE], [6.8, 2.52, -8, 0, RO], [6.8, 5.04, -8, 0, AM], [6.8, 0, 6.6, 0, RO], [-2.2, 0, -12.4, 90, AM], [4.2, 0, -12.6, 90, AZ], [-2.2, 2.52, -12.4, 90, RO], [4.2, 2.52, -12.6, 90, BL], [0.5, 0, 13, 90, AZ], [0.5, 2.52, 13, 90, AM]].forEach(function (q, i) {
      G.contenedor(ob, 'co' + i, [q[0], q[1], q[2]], q[3], q[4]);
    });
    G.pila(ob, 'pi1', [-3.6, 0, -4.6], 8, 3, 4, 3);
    G.pila(ob, 'pi2', [3.7, 0, -4.8], -6, 3, 3, 3);
    G.pila(ob, 'pi3', [4.2, 0, 1.2], 4, 3, 5, 3);
    G.pila(ob, 'pi4', [-3.9, 0, 3.6], -5, 3, 3, 3);
    pon(ob, 'de-grua', function () {
      var m = new C.Malla(),
        c = C.colorL(AM),
        d = C.colorL(0xC79400),
        g = function (x, z, h) {
          m.viga([x, 0, z], [x, h, z], 0.7, 0.7, c, 0, [0, 0, 1]);
          m.viga([x - 10, h, z], [x + 30, h, z], 0.7, 0.8, c, 0);
          m.viga([x, h + 7, z], [x + 28, h + 0.8, z], 0.1, 0.1, d, 0);
          m.viga([x, h, z], [x, h + 7, z], 0.45, 0.45, c, 0, [0, 0, 1]);
          m.viga([x + 18, h, z], [x + 18, h - 9, z], 0.06, 0.06, d, 0, [0, 0, 1]);
          m.viga([x + 16.8, h - 10.2, z - 3], [x + 16.8, h - 10.2, z + 3], 1.2, 1.2, C.colorL(RO), 0);
        };
      g(-44, -58, 27);
      g(20, -78, 32);
      g(-60, 40, 28);
      return m.geo();
    }, null, L0);
  };

  /* ---------------- para contar en cualquier lugar: el pedestal, el tablero, el corazon, el foco ---------------- */
  G.pedestal = function (ob, id, p, r, h) {
    pon(ob, id, function () {
      return C.juntar([cil(r, r * 1.06, h, BL, 12, [0, h / 2, 0], null, 48), cil(r * 1.09, r * 1.09, 0.05, AM, 12, [0, h, 0], null, 48), cil(r * 1.12, r * 1.12, 0.05, AM, 12, [0, 0.025, 0], null, 48)]);
    }, C.Mt(p, 0), {
      linea: 0.0013
    });
  };
  G.tablero = function (ob, id, txt, p, ry, c, k) {
    var S = C.senal('pt' + txt + (c || ''), [[txt, 0.62, c || '#FFD400', '', 0.52]], 2.5, 1.25, {
      y: 0,
      postes: 0,
      fondo: '#14110F',
      borde: c || '#FFD400'
    });
    C.ponSenal(ob, id, S, p, ry || 0, k || 1);
  };
  G.corazon = function (ob, id, M, c) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        n = 56,
        H = 14,
        i,
        j,
        ant = null,
        col = C.colorL(c || RO),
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
            n1 = norma(ve.cruz(ve.sub(q(a, b + 0.01), q(a, b - 0.01)), ve.sub(q(a + 0.012, b), q(a - 0.012, b))));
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
  };
  C.late = function (u) {
    var x = u * 1.25 % 1;
    return 1 + 0.10 * Math.exp(-Math.pow((x - 0.12) / 0.06, 2)) + 0.06 * Math.exp(-Math.pow((x - 0.32) / 0.06, 2));
  };
  C.reflector = function (p, k, c) {
    return function () {
      return [{
        p: p,
        alcance: 5,
        color: c || 0xFFE2A0,
        k: k,
        dir: [0, -1, 0],
        cono: -1
      }];
    };
  };

  /* ---------------- la sala de una casa: el sofa atras (el asiento a 0,45), la mesita, la tele de costado ---------------- */
  G.sofa = function (ob, id, p, ry, c) {
    pon(ob, id, function () {
      var b = P.blando,
        k = c || 0x2F6B57,
        L = [b([0, 0.20, 0], [1.02, 0.13, 0.42], 0.05, k, 2), b([0, 0.62, -0.36], [1.02, 0.36, 0.13], 0.10, k, 2), b([-1.02, 0.40, 0.02], [0.13, 0.26, 0.44], 0.09, k, 2), b([1.02, 0.40, 0.02], [0.13, 0.26, 0.44], 0.09, k, 2)];
      [-0.45, 0.45].forEach(function (x) {
        L.push(b([x, 0.375, 0.05], [0.435, 0.075, 0.37], 0.05, c ? k : 0x357A63, 2), b([x, 0.66, -0.23], [0.42, 0.25, 0.075], 0.06, c ? k : 0x357A63, 2));
      });
      [[-0.9, 0.3], [0.9, 0.3], [-0.9, -0.3], [0.9, -0.3]].forEach(function (q) {
        L.push(cil(0.03, 0.022, 0.10, 0x8A6038, 0, [q[0], 0.05, q[1]]));
      });
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'sofa' + (c || ''),
      linea: 0.0014
    });
  };
  // un sillon de un cuerpo (el asiento a 0,435)
  G.sofaChico = function (ob, id, p, ry, c) {
    pon(ob, id, function () {
      var b = P.blando,
        k = 0x2F6B57,
        L = [b([0, 0.20, 0], [0.42, 0.13, 0.42], 0.05, k, 2), b([0, 0.62, -0.36], [0.42, 0.38, 0.13], 0.10, k, 2), b([-0.46, 0.38, 0.02], [0.10, 0.25, 0.42], 0.08, k, 2), b([0.46, 0.38, 0.02], [0.10, 0.25, 0.42], 0.08, k, 2), b([0, 0.375, 0.05], [0.35, 0.070, 0.37], 0.05, 0x357A63, 2)];
      [[-0.36, 0.3], [0.36, 0.3], [-0.36, -0.3], [0.36, -0.3]].forEach(function (q) {
        L.push(cil(0.03, 0.022, 0.10, 0x8A6038, 0, [q[0], 0.05, q[1]]));
      });
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'sofa1',
      linea: 0.0014
    });
  };
  G.casa = function (ob, o) {
    pon(ob, 'ca-piso', function () {
      var L = [];
      for (var i = 0; i < 28; i++) for (var j = 0; j < 4; j++) L.push(caja(0.268, 0.04, 2.38, [0xB07C4C, 0xA57142, 0xBC8858][Math.floor(azar(i * 3 + j * 7) * 3)], 0, [-3.7 + i * 0.274, -0.02, -3.0 + j * 2.4 + i % 2 * 1.1]));
      return C.juntar(L);
    }, null, {
      linea: 0
    });
    pon(ob, 'ca-alf', function () {
      return C.juntar([cil(1.45, 1.45, 0.014, 0xD9C7A2, 2, [0, 0.007, 0.55], null, 60), cil(1.28, 1.28, 0.016, 0xC67A5C, 2, [0, 0.008, 0.55], null, 60), cil(1.16, 1.16, 0.018, 0xE6D8B8, 2, [0, 0.009, 0.55], null, 60)]);
    }, null, {
      linea: 0
    });
    pon(ob, 'ca-pared', function () {
      var w = 0xDCCBA6,
        L = [caja(7.6, 3, 0.1, w, 0, [0, 1.5, -1.6]), caja(7.6, 0.14, 0.13, 0xF6EEDC, 0, [0, 0.07, -1.56]), caja(0.1, 3, 8, 0xCDBB95, 0, [-3.8, 1.5, 2]), caja(0.1, 0.9, 8, 0xCDBB95, 0, [3.8, 0.45, 2]), caja(0.1, 0.5, 8, 0xCDBB95, 0, [3.8, 2.75, 2]), caja(7.6, 0.08, 1.4, 0xF6EEDC, 0, [0, 3.0, -0.9])];
      [-1.3, 0, 1.3].forEach(function (x, i) {
        L.push(caja(0.72, 0.92, 0.04, NE, 0, [x, 1.85, -1.53]), caja(0.62, 0.82, 0.02, [0xF4F1EA, 0xFFC800, 0xF4F1EA][i], 0, [x, 1.85, -1.505]), cil(0.17, 0.17, 0.01, [RO, NE, VE][i], 0, [x, 1.90, -1.492], [90, 0, 0], 32), caja(0.42, 0.10, 0.01, [AZ, RO, AM][i], 0, [x, 1.60, -1.492]));
      });
      return C.juntar(L);
    }, null, {
      linea: 0.0012
    });
    pon(ob, 'ca-cosas', function () {
      var L = [cil(0.17, 0.19, 0.03, NE, 3, [-1.62, 0.015, -0.7]), cil(0.014, 0.014, 1.5, AC, 3, [-1.62, 0.76, -0.7]), cil(0.15, 0.24, 0.30, 0xFFE9B8, 7, [-1.62, 1.58, -0.7], null, 32), cil(0.19, 0.15, 0.34, 0xF4F1EA, 12, [1.72, 0.17, -0.8], null, 32), cil(0.02, 0.025, 0.7, 0x6B4A2E, 0, [1.72, 0.66, -0.8])];
      for (var i = 0; i < 26; i++) {
        var a = i * 2.4,
          r = 0.12 + 0.20 * azar(i * 3);
        L.push(P.bola(0.15, [0x4E7F34, 0x6B9A40, 0x3E6E32][i % 3], 0, [1.72 + Math.cos(a) * r, 0.95 + 0.62 * azar(i * 7), -0.8 + Math.sin(a) * r], [1, 0.45, 0.6], [30 * azar(i), i * 47, 0]));
      }
      return C.juntar(L);
    }, null, {
      linea: 0.0011
    });
    G.sofa(ob, 'ca-sofa', [0, 0, -0.62], 0);
    if (!(o && o.sinMesita)) pon(ob, 'ca-mesita', function () {
      var L = [caja(1.0, 0.045, 0.52, 0x8A5C3A, 12, [0, 0.36, 0])];
      [[-0.44, -0.2], [0.44, -0.2], [-0.44, 0.2], [0.44, 0.2]].forEach(function (q) {
        L.push(cil(0.02, 0.014, 0.34, 0x26272B, 0, [q[0], 0.17, q[1]]));
      });
      return C.juntar(L);
    }, C.Mt([0, 0, 0.72], 0), {
      linea: 0.0012
    });
  };
  // la comida y lo que hace mal, para apoyar en una mesa o en un banco; todo con la base en el origen
  G.bol = function (ob, id, M) {
    pon(ob, id, function () {
      var L = [torno([[0, 0], [0.05, 0], [0.115, 0.065], [0.120, 0.085], [0.110, 0.083], [0.045, 0.012], [0, 0.010]], BL, 12, null, null, 44)];
      for (var i = 0; i < 30; i++) {
        var a = i * 2.4,
          r = 0.088 * Math.sqrt(i / 30);
        L.push(P.bola(0.030, [0x6B9A40, 0x4E8F3A, 0x86B34C, RO, 0xFFC800][i % 7 > 4 ? 3 + i % 2 : i % 3], 0, [Math.cos(a) * r, 0.080 + 0.014 * azar(i * 3), Math.sin(a) * r], [1, 0.55, 0.8], [40 * azar(i), i * 40, 0]));
      }
      return C.juntar(L);
    }, M, {
      g: 'bol',
      linea: 0.0009
    });
  };
  G.manzana = function (ob, id, M) {
    pon(ob, id, function () {
      return C.juntar([torno([[0, 0.006], [0.016, 0], [0.034, 0.014], [0.041, 0.040], [0.034, 0.066], [0.014, 0.070], [0, 0.060]], RO, 12, null, null, 36), cil(0.003, 0.002, 0.026, 0x5A3E2A, 0, [0, 0.076, 0], [0, 0, 12]), P.bola(0.016, 0x4E8F3A, 0, [0.016, 0.084, 0], [1, 0.2, 0.5])]);
    }, M, {
      g: 'manz',
      linea: 0.0009
    });
  };
  G.hamburguesa = function (ob, id, M) {
    pon(ob, id, function () {
      var L = [torno([[0, 0], [0.056, 0], [0.062, 0.010], [0.060, 0.022], [0, 0.022]], 0xD9953F, 0, null, null, 40), cil(0.062, 0.062, 0.018, 0x5A3420, 0, [0, 0.036, 0], null, 40), caja(0.105, 0.005, 0.105, AM, 12, [0, 0.047, 0], [0, 20, 0]), cil(0.057, 0.057, 0.010, RO, 0, [0, 0.055, 0], null, 40), torno([[0, 0.066], [0.061, 0.066], [0.064, 0.076], [0.056, 0.098], [0.034, 0.112], [0, 0.117]], 0xE0A04A, 0, null, null, 40)],
        i;
      for (i = 0; i < 18; i++) L.push(P.bola(0.016, 0x6B9A40, 0, [Math.cos(i * 0.349) * 0.060, 0.029 + 0.003 * (i % 2), Math.sin(i * 0.349) * 0.060], [1, 0.4, 1]));
      for (i = 0; i < 16; i++) {
        var a = i * 2.4,
          r = 0.040 * Math.sqrt(i / 16);
        L.push(P.bola(0.004, 0xFBF3DC, 0, [Math.cos(a) * r, 0.114 - 6.5 * r * r, Math.sin(a) * r], [1, 0.6, 1]));
      }
      return C.juntar(L);
    }, M, {
      g: 'burger',
      linea: 0.0009
    });
  };
  G.gaseosa = function (ob, id, M) {
    pon(ob, id, function () {
      return C.juntar([torno([[0, 0], [0.032, 0], [0.043, 0.13], [0, 0.13]], RO, 12, null, null, 36), cil(0.0405, 0.0375, 0.030, BL, 12, [0, 0.070, 0], null, 36), cil(0.046, 0.046, 0.010, BL, 12, [0, 0.133, 0], null, 36), cil(0.0045, 0.0045, 0.11, AM, 0, [0.008, 0.18, 0], [0, 0, -8], 10)]);
    }, M, {
      g: 'gaseosa',
      linea: 0.0009
    });
  };
  // un cigarrillo acostado a lo largo de +x (el filtro en el origen); k: lo que queda de blanco. Devuelve la punta
  G.cigarro = function (ob, id, M, k) {
    var L = 0.27 + 0.73 * k,
      q = function (g, f, m) {
        pon(ob, id + g, f, m, {
          g: 'cig' + g,
          linea: 0.0011
        });
      };
    q('f', function () {
      return C.juntar([cil(0.075, 0.075, 0.27, 0xD9953F, 0, [0.135, 0, 0], [0, 0, 90], 32), cil(0.0765, 0.0765, 0.012, AM, 3, [0.265, 0, 0], [0, 0, 90], 32)]);
    }, M);
    q('b', function () {
      return C.juntar([cil(0.074, 0.074, 1, 0xFBF8F1, 0, [0.5, 0, 0], [0, 0, 90], 32)]);
    }, M.clone().multiply(C.Mt([0.27, 0, 0], 0, [Math.max(0.01, 0.73 * k), 1, 1])));
    q('c', function () {
      return C.juntar([cil(0.076, 0.072, 0.035, 0xFF6A2A, 7, [0.012, 0, 0], [0, 0, 90], 32), P.bola(0.070, 0x8E8A84, 0, [0.040, 0, 0], [0.9, 1, 1])]);
    }, M.clone().multiply(C.Mt([L, 0, 0], 0)));
    return L;
  };
  G.cenicero = function (ob, id, M) {
    pon(ob, id, function () {
      return C.juntar([torno([[0, 0], [0.066, 0], [0.074, 0.030], [0.066, 0.030], [0.056, 0.010], [0, 0.010]], 0x4A6E8C, 12, null, null, 40), cil(0.050, 0.050, 0.004, 0x6E6A64, 0, [0, 0.012, 0], null, 30)]);
    }, M, {
      g: 'cenic',
      linea: 0.0009
    });
  };
  // el humo que sube en hilo desde p: u segundos
  C.hilo = function (e, p, t, o) {
    o = Object.assign({
      n: 46,
      alto: 0.6,
      tam: 0.02,
      a: 0.20
    }, o || {});
    for (var i = 0; i < o.n; i++) {
      var w = (t * 0.42 + i / o.n) % 1,
        h = w * o.alto;
      e(p[0] + o.alto * 0.10 * w * Math.sin(h / o.alto * 9 - t * 2.4), p[1] + h, p[2] + o.alto * 0.06 * w * Math.cos(h / o.alto * 7 - t * 2), o.tam * (0.6 + 3.2 * w), 0, 1, 0, i % 5, 0.92, 0.92, 0.94, o.a * (1 - w) * Math.min(1, w * 12));
    }
  };
  // un reloj de arena de alto h: k lo que queda arriba (0..1)
  G.arena = function (ob, id, p, h, k, u) {
    var M = C.Mt(p, 0, h),
      n = 28,
      q = Math.round(clamp(k, 0, 1) * 40) / 40,
      r = function (y) {
        var v = Math.abs(y - 0.5) / 0.42;
        return 0.018 + 0.232 * Math.pow(clamp(Math.sin(Math.min(1, v * 1.12) * Math.PI / 2), 0, 1), 1.5) * (v > 0.9 ? 1 - 0.9 * Math.pow((v - 0.9) / 0.1, 2) * 0.35 : 1);
      };
    pon(ob, id + 'm', function () {
      var L = [cil(0.30, 0.30, 0.05, 0x8A5C3A, 12, [0, 0.025, 0], null, 44), cil(0.30, 0.30, 0.05, 0x8A5C3A, 12, [0, 0.975, 0], null, 44), cil(0.27, 0.27, 0.02, AM, 3, [0, 0.06, 0], null, 44), cil(0.27, 0.27, 0.02, AM, 3, [0, 0.94, 0], null, 44)];
      [0, 1, 2].forEach(function (i) {
        var a = i * 2.094 + 0.52;
        L.push(cil(0.018, 0.018, 0.92, 0x8A5C3A, 12, [Math.cos(a) * 0.265, 0.5, Math.sin(a) * 0.265], null, 14));
      });
      return C.juntar(L);
    }, M, {
      g: 'arM',
      linea: 0.0013
    });
    pon(ob, id + 's', function () {
      var a = [],
        b = [],
        i,
        y,
        t0 = 0.5 + 0.36 * Math.pow(q, 0.5),
        b1 = 0.08 + 0.36 * (1 - Math.pow(q, 0.62)) * 0.94,
        L = [];
      if (q > 0.02) {
        a.push([0, 0.502]);
        for (i = 0; i <= n; i++) {
          y = lerp(0.502, t0, i / n);
          a.push([Math.max(0.001, r(y) * 0.93), y]);
        }
        a.push([0, t0 - 0.03]);
        L.push(torno(a, 0xFFC247, 0, null, null, 36));
      }
      if (q < 0.98) {
        b.push([0, 0.075]);
        for (i = 0; i <= n; i++) {
          y = lerp(0.075, Math.max(0.085, b1 - 0.05), i / n);
          b.push([r(y) * 0.93, y]);
        }
        b.push([0.02, b1 + 0.02]);
        b.push([0, b1 + 0.022]);
        L.push(torno(b, 0xFFC247, 0, null, null, 36));
        if (q > 0.02) L.push(cil(0.007, 0.009, 0.5 - b1, 0xFFD06A, 0, [0, (0.5 + b1) / 2, 0], null, 8));
      }
      return C.juntar(L);
    }, M, {
      g: 'arS' + q,
      linea: 0
    });
    pon(ob, id + 'v', function () {
      var P0 = [],
        i;
      for (i = 0; i <= 44; i++) {
        var y = lerp(0.07, 0.93, i / 44);
        P0.push([r(y), y]);
      }
      return C.juntar([torno(P0, 0xDDEBF0, 14, null, null, 44)]);
    }, M, {
      g: 'arV',
      linea: 0,
      sombra: false
    });
  };
  // la trotadora: la cinta a y = 0,18 va de z -0,85 a 0,75; v: velocidad, u: segundos
  G.trotadora = function (ob, id, p, ry, v, u) {
    var M = C.Mt(p, ry || 0);
    pon(ob, id, function () {
      var L = [P.blando([0, 0.10, -0.03], [0.42, 0.065, 0.92], 0.04, 0x33363E, 0), caja(0.56, 0.02, 1.62, 0x17181B, 0, [0, 0.171, -0.05])];
      [-1, 1].forEach(function (s) {
        L.push(caja(0.10, 0.03, 1.66, AC, 3, [s * 0.345, 0.178, -0.05]), cil(0.028, 0.028, 1.18, 0x33363E, 3, [s * 0.36, 0.74, 0.80], [8, 0, 0]), cil(0.020, 0.020, 0.50, NE, 0, [s * 0.36, 1.06, 0.62], [80, 0, 0]));
      });
      L.push(P.blando([0, 1.34, 0.90], [0.40, 0.13, 0.035], 0.03, NE, 0), caja(0.44, 0.15, 0.012, 0x1E4A6A, 7, [0, 1.35, 0.862]), caja(0.30, 0.03, 0.014, AM, 7, [0, 1.35, 0.858]), caja(0.80, 0.24, 0.30, RO, 12, [0, 0.21, 0.86]));
      return C.juntar(L);
    }, M, {
      g: 'trota',
      linea: 0.0013
    });
    for (var i = 0; i < 6; i++) {
      var z = 0.70 - (u * v + i * 0.26) % 1.56;
      pon(ob, id + 'r' + i, function () {
        return C.juntar([caja(0.50, 0.003, 0.028, 0x5A5E66, 0)]);
      }, M.clone().multiply(C.Mt([0, 0.1825, z], 0)), {
        g: 'raya',
        linea: 0,
        sombra: false
      });
    }
  };
  // correr sin avanzar: la zancada de C.locomocion llevada a [x, y, z]
  C.trota = function (p, o) {
    o = Object.assign({
      v: 3.0,
      f: 1.42,
      x: 0,
      z: 0
    }, o || {});
    var A = C.actor(C.CORRE, Object.assign({
      suelo: function () {
        return 0;
      }
    }, o));
    return function (t) {
      var q = C.locomocion(t, A),
        d = [p[0], p[1], p[2] - o.v * t];
      q.o = add(q.o, d);
      ['L', 'R'].forEach(function (n) {
        q['pie' + n].p = add(q['pie' + n].p, d);
      });
      return q;
    };
  };
  // el tacho de basura
  G.tacho = function (ob, id, p, k) {
    pon(ob, id, function () {
      var L = [torno([[0, 0], [0.22, 0], [0.27, 0.62], [0.285, 0.62], [0.285, 0.65], [0.255, 0.65], [0.205, 0.03], [0, 0.03]], 0x5E646E, 3, null, null, 40)];
      for (var i = 0; i < 14; i++) {
        var a = i / 14 * 6.2832;
        L.push(caja(0.018, 0.52, 0.012, 0x4A4F58, 0, [Math.cos(a) * 0.248, 0.32, Math.sin(a) * 0.248], [Math.sin(a) * 4.6, -a / C.G2R + 90, 0]));
      }
      return C.juntar(L);
    }, C.Mt(p, 0, k || 1), {
      linea: 0.0013
    });
  };
  LUZ.casa = Object.assign({}, LUZ.cocina, {
    sol: [0.42, 0.52, 0.74],
    solK: 1.45,
    ambK: 0.62,
    horK: 0.60
  });
  C.SITIO = {
    casa: function (o) {
      return Object.assign({}, C.PISO0, o || {});
    },
    gym: function (o) {
      return Object.assign({}, C.PISO0, o || {});
    },
    cocina: function (o) {
      return Object.assign({}, C.LCOCINA, o || {});
    },
    tarima: {
      alto: function () {
        return -1;
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-10, 10],
      ancho: [-10, 10],
      paso: 2,
      lejos: 300,
      arena: 0x2A2D36,
      arena2: 0x2A2D36,
      ondas: 0,
      vuela: 0,
      suelo: 'pasto'
    },
    azotea: {
      alto: function () {
        return -46;
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-10, 10],
      ancho: [-10, 10],
      paso: 3,
      lejos: 900,
      arena: 0x7A8450,
      arena2: 0x96966A,
      ondas: 0,
      vuela: 0,
      suelo: 'pasto'
    },
    playa: {
      alto: altoP,
      centro: [0, 0],
      rumbo: 0,
      largo: [-14, 14],
      ancho: [-14, 14],
      paso: 0.3,
      lejos: 900,
      arena: 0xE8CFA0,
      arena2: 0xDDBE88,
      ondas: 0.25,
      vuela: 0.1,
      mar: {
        y: MAR,
        olas: 0.45,
        color: 0x0A5E80,
        color2: 0x2FBFBE,
        playa: function (x, z) {
          return clamp(1 - (MAR - altoP(x, z)) / 1.3, 0, 1);
        },
        centro: [-22, 0],
        largo: [-26, 26],
        ancho: [-14, 14],
        paso: 0.5,
        lejos: 2400
      }
    },
    deposito: {
      alto: function () {
        return -0.06;
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-16, 16],
      ancho: [-16, 16],
      paso: 2,
      lejos: 700,
      arena: 0x96948A,
      arena2: 0xA6A498,
      ondas: 0,
      vuela: 0,
      suelo: 'pasto'
    }
  };
})(window);

/* ============================================================
   EL ATAJO: C.kit(id, modelo, opciones) -> { Z, T (tomas), ... }: una toma en una linea.
     k.plano(de, a, 'nombre', 'tarima', { pose(u, t), cara, modelo, cam: [desde, mira, hasta, mira2, fov, foco], obj(ob, u, t, Fs, q), figs, ... })
     k.habla(de, a, 'nombre', 'gym', { p, rumbo, gesto: 'explica' | 'mano' | 'jarra' | 'brazos', cam })
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
    ve = K.vec,
    clamp = C.clamp,
    lerp = C.lerp,
    suave = C.suave,
    LUZ = C.LUZ,
    G = C.G,
    add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    mez = ve.mez,
    norma = ve.norma;
  var LUCES = {
    casa: 'casa',
    gym: 'gym',
    cocina: 'cocina',
    tarima: 'tarima',
    azotea: 'azotea',
    playa: 'tropico',
    deposito: 'verano'
  };
  var AJ = {
    boca: 'dientes',
    cejas: 0.9,
    parpado: 0.15
  };
  // los gestos de quien habla: v es la voz (0..1)
  function gesto(p, T, v, g, rumbo, o) {
    var s = C.sitio(p.o, rumbo || 0),
      w = function (x, y, z) {
        return s.w(x, y - 0.93, z);
      },
      a = Math.sin(T * 2.3),
      b = Math.sin(T * 1.7 + 1),
      k = o && o.kg != null ? o.kg : 1;
    if (g === 'explica') {
      C.lleva(p, 'L', w(0.27 + 0.03 * a, 1.13 + 0.035 * b + 0.04 * v, 0.35), k, {
        polo: s.d(0.7, -1, -0.3),
        dedos: s.d(-0.15, 0.25, 1),
        pulgar: s.d(1, 0.35, 0)
      });
      C.lleva(p, 'R', w(-0.27 + 0.03 * b, 1.13 + 0.035 * a + 0.04 * v, 0.35), k, {
        polo: s.d(-0.7, -1, -0.3),
        dedos: s.d(0.15, 0.25, 1),
        pulgar: s.d(-1, 0.35, 0)
      });
    } else if (g === 'mano') C.lleva(p, 'R', w(-0.25 + 0.02 * a, 1.17 + 0.03 * b + 0.05 * v, 0.40), k, {
      polo: s.d(-0.7, -1, -0.3),
      dedos: s.d(0.10, 0.30, 1),
      pulgar: s.d(-1, 0.45, 0)
    });else if (g === 'jarra') ['L', 'R'].forEach(function (n, i) {
      var q = i ? -1 : 1;
      C.lleva(p, n, w(q * 0.205, 1.02, 0.045), k, {
        polo: s.d(q, 0.05, -0.45),
        dedos: s.d(-q * 0.35, -0.45, 1),
        pulgar: s.d(-q * 0.3, 0.9, 0.35)
      });
    });else if (g === 'brazos') C.festeja(p, T, k, {
      vel: 7
    });
    p.cabeza[1] += 5 * b + (o && o.gira || 0);
    p.cabeza[0] += 3 * a * v;
    p.torax[1] += 3 * a;
    return p;
  }
  C.kit = function (id, TOR, o) {
    o = o || {};
    TOR = Object.assign({
      gorra: true,
      manoL: 'puno',
      manoR: 'puno',
      polainas: false,
      mochila: false,
      dorsal: false
    }, TOR || {});
    var Z = C.taller(id, Object.assign({
      tor: TOR,
      parche: C.LISO
    }, o));
    var voz = function (T) {
        return global.PS && global.VOCES && global.VOCES[id] ? global.PS.volumen(global.VOCES[id], T) : 0;
      },
      labios = function (T) {
        return Math.pow(voz(T), 1.4) * (0.70 + 0.30 * Math.sin(T * 33) * Math.sin(T * 12.3 + 1));
      };
    function boca(T, mas) {
      var v = voz(T);
      return Object.assign({
        boca: v > 0.06 ? 'abierta' : 'sonrisa',
        abre: 0.10 + labios(T) * 1.05,
        parpado: C.parpado(T, 0.35),
        cejas: 0.1
      }, mas || {});
    }
    function camara(c, sem) {
      return function (q, t) {
        var e = c[6] === 'lin' ? q : suave(-0.08, 1.08, q),
          m = C.mano(t, c[7] == null ? 0.012 : c[7], sem),
          p = c[2] ? mez(c[0], c[2], e) : c[0],
          a = c[3] ? mez(c[1], c[3], e) : c[1],
          f = c[4] || 46;
        return {
          p: add(p, m),
          m: a,
          fov: f.length ? lerp(f[0], f[1], e) : f,
          foco: c[5] || ve.largo(sub(p, a)),
          ap: c[8] == null ? 0.0055 : c[8],
          libre: true
        };
      };
    }
    function plano(de, a, n, sitio, q) {
      var figs = (q.figs || (q.pose ? [q] : [])).map(function (f, i) {
        return Object.assign({
          modelo: Object.assign({}, f.lejos ? {} : {
            fino: true
          }, f.modelo || TOR),
          pose: function (u, to) {
            return f.pose(u, to);
          },
          parche: f.parche || !i && o.pechera || C.LISO,
          cara: f.cara || (i ? function (t) {
            return {
              boca: 'seria',
              cejas: 0.3,
              parpado: C.parpado(t, i)
            };
          } : undefined),
          caraId: i ? 'otro' + i : undefined,
          sudor: f.sudor || 0,
          ropa: f.ropa,
          ve: f.ve
        }, {});
      });
      Z.escena(de, a, n, Object.assign({
        luz: LUZ[LUCES[sitio]],
        lugar: C.SITIO[sitio] && typeof C.SITIO[sitio] === 'function' ? C.PISO0 : C.SITIO[sitio],
        sombraR: 2.7
      }, q, {
        figuras: figs,
        desde: q.desde || 0,
        objetos: function (u, t, ob, F, to, qq, ac) {
          if (G[sitio] && !q.sinSitio) sitio === 'tarima' ? G.tarima(ob, t, q.sala) : G[sitio](ob, q.sala || {
            t: t
          });else if (sitio === 'gym') G.sala(ob, Object.assign({
            t: t
          }, q.sala || {}));
          if (q.obj) q.obj(ob, u, t, F, qq, ac);
        },
        cam: typeof q.cam === 'function' ? q.cam : camara(q.cam, de)
      }));
    }
    function habla(de, a, n, sitio, q) {
      var p0 = q.p || [0, 0, 0];
      plano(de, a, n, sitio, Object.assign({
        tau: function (t) {
          return t;
        }
      }, q, {
        modelo: Object.assign({}, TOR, {
          manoL: 'abierta',
          manoR: 'abierta'
        }, q.modelo || {}),
        cara: function (t) {
          return boca(t, q.cara ? q.cara(t) : null);
        },
        pose: function (T) {
          var v = voz(T),
            p = C.parado(T, {
              p: p0,
              rumbo: q.rumbo || 0,
              ancho: 0.14,
              suelo: function () {
                return p0[1];
              },
              peso: q.peso
            });
          gesto(p, T, v, q.gesto, q.rumbo, q);
          return q.retoca ? q.retoca(p, T, v) : p;
        }
      }));
    }
    // corriendo por un lugar plano: va por x a la velocidad v; cam(g, q, t) recibe donde esta [x, y, z]
    function corre(de, a, n, sitio, q) {
      var L = C.SITIO[sitio],
        al = sitio === 'playa' ? L.alto : function () {
          return 0;
        };
      Z.pista(de, a, n, Object.assign({
        luz: LUZ[LUCES[sitio]],
        lugar: typeof L === 'function' ? C.PISO0 : L,
        sombraR: 2.8,
        cara: function (t) {
          return {
            boca: 'sonrisa',
            cejas: 0.2,
            parpado: C.parpado(t, 0.3)
          };
        }
      }, q, {
        corr: Object.assign({
          alto: al,
          v: 3.4,
          f: 1.45,
          z: -3,
          x: 0,
          modelo: Object.assign({}, TOR, {
            fino: true
          }),
          parche: C.LISO
        }, q.corr || {}),
        otros: q.otros,
        objetos: function (u, t, ob, F, to, qq, ac) {
          if (sitio === 'gym') G.sala(ob, {
            t: t
          });else if (sitio === 'tarima') G.tarima(ob, t, q.sala);else G[sitio](ob, {
            t: t
          });
          if (q.obj) q.obj(ob, u, t, F, qq, ac);
        }
      }));
    }
    return {
      Z: Z,
      TOR: TOR,
      corre: corre,
      plano: plano,
      habla: habla,
      voz: voz,
      boca: boca,
      camara: camara,
      AJ: AJ
    };
  };
  C.gesto = gesto;
})(window);
