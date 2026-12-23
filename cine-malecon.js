/* GENERADO por compilar.js desde cine-malecon.jsx — no editar a mano. */
/* ============================================================
   CINE-MALECON — agrega a window.CINE.G el Gran Malecon del Rio (Barranquilla), hecho mirando las fotos de Victor:
   el paseo con su baranda y la pared de tablestaca, el rio Magdalena, las palmas, y los hitos: las estatuas de Shakira y de
   Sofia Vergara, la rueda Luna del Rio, la Aleta del Tiburon y el Caiman del Rio; tambien la cancha, el parque, los kioscos,
   el centro de eventos, la maqueta del recorrido y el mapa de Colombia. Lo usa malecon-3d. Va despues de cine-sitios.js.

   El paseo va por z; el rio queda en -x (la baranda en x = -6.85) y los jardines en +x (desde x = 7). El piso esta en y = 0.
     G.paseo(ob, z0, z1, { cerca, gente })     el piso, la baranda, los postes, las palmas y lo verde de un tramo
     G.fondo(ob, t, { barco })                 la otra orilla, el puente, la ciudad y una barcaza
     G.shakira(ob, id, p, ry)  G.sofia(...)  G.luna(ob, p, ry, t, { noche })  G.aleta(ob, p, ry)  G.caiman(ob, p, ry)
     C.SITIO.malecon(z)                        el lugar (terreno y rio) centrado en z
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
    G = C.G,
    prim = K.prim;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    norma = ve.norma,
    cruz = ve.cruz,
    mez = ve.mez,
    P = C.pieza,
    caja = P.caja,
    cil = P.cil,
    bola = P.bola,
    pon = P.pon,
    torno = P.torno,
    blando = P.blando;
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
  var col = function (h) {
      return C.colorL(h);
    },
    tono = function (h, k) {
      return C.tonoL(h, k);
    };
  function T3() {
    return global.THREE;
  }
  var una_ = {};

  // una lamina con grosor: f(u, v) -> [x, y, z]; color(u, v) -> 0xRRGGBB. Sirve para faldas, tablas curvas y paneles
  function lamina(m, nu, nv, f, color, tipo, g) {
    var Q = [],
      i,
      j;
    g = (g || 0.01) / 2;
    for (j = 0; j < nv; j++) for (i = 0; i < nu; i++) Q.push(f(i / (nu - 1), j / (nv - 1)));
    var at = function (i, j) {
        return Q[clamp(j, 0, nv - 1) * nu + clamp(i, 0, nu - 1)];
      },
      A = [],
      B = [];
    for (j = 0; j < nv; j++) for (i = 0; i < nu; i++) {
      var n = norma(cruz(sub(at(i + 1, j), at(i - 1, j)), sub(at(i, j + 1), at(i, j - 1)))),
        c = col(typeof color === 'function' ? color(i / (nu - 1), j / (nv - 1)) : color),
        p = at(i, j);
      A.push(m.v(add(p, mul(n, g)), n, c, tipo, 1));
      B.push(m.v(sub(p, mul(n, g)), mul(n, -1), c, tipo, 0.85));
    }
    for (j = 0; j < nv - 1; j++) for (i = 0; i < nu - 1; i++) {
      var a = j * nu + i,
        b = a + 1,
        d = a + nu,
        e = d + 1;
      m.cuad(A[a], A[b], A[e], A[d]);
      m.cuad(B[a], B[d], B[e], B[b]);
    }
    for (i = 0; i < nu - 1; i++) {
      m.cuad(A[i + 1], A[i], B[i], B[i + 1]);
      var z = (nv - 1) * nu + i;
      m.cuad(A[z], A[z + 1], B[z + 1], B[z]);
    }
    for (j = 0; j < nv - 1; j++) {
      var l = j * nu,
        r = l + nu - 1;
      m.cuad(A[l], A[l + nu], B[l + nu], B[l]);
      m.cuad(A[r + nu], A[r], B[r], B[r + nu]);
    }
  }
  function triN(m, v, n, color, tipo) {
    if (ve.dot(cruz(sub(v[1], v[0]), sub(v[2], v[0])), n) < 0) v = [v[0], v[2], v[1]];
    var q = v.map(function (p) {
      return m.v(p, n, color, tipo || 0, 1);
    });
    m.tri(q[0], q[1], q[2]);
  }
  C.lamina = lamina;
  function plano(m, a, b, c, d, n, color, tipo, ao) {
    if (ve.dot(cruz(sub(b, a), sub(c, a)), n) + ve.dot(cruz(sub(c, a), sub(d, a)), n) < 0) {
      var w = b;
      b = d;
      d = w;
    }
    var q = [a, b, c, d].map(function (p) {
      return m.v(p, n, color, tipo || 0, ao == null ? 1 : ao);
    });
    m.cuad(q[0], q[1], q[2], q[3]);
  }

  /* ============================================================
     EL TERRENO Y EL RIO
     ============================================================ */
  var RIO = -2.1;
  function altoM(x, z) {
    if (x < -6.95) return -5;
    if (x < 7.2) return -0.10;
    var u = x - 7.2;
    return -0.02 + suave(0, 5, u) * suave(60, 30, u) * 0.75 * Math.max(0, C.fbm(x * 0.09 + 3, z * 0.09, 3) - 0.34);
  }
  C.SITIO.malecon = function (z, o) {
    return Object.assign({
      alto: altoM,
      centro: [0, z || 0],
      rumbo: 0,
      largo: [-18, 18],
      ancho: [-9, 14],
      paso: 0.4,
      lejos: 1100,
      suelo: 'pasto',
      arena: 0x5C8C34,
      arena2: 0x83A444,
      ondas: 0,
      vuela: 0,
      mar: {
        y: RIO,
        olas: 0.24,
        color: 0x3E5548,
        color2: 0x8E9A76,
        playa: function () {
          return 0;
        },
        centro: [-26, z || 0],
        largo: [-26, 26],
        ancho: [-18, 18.5],
        paso: 0.5,
        lejos: 2600
      }
    }, o || {});
  };
  // plano: para poner una plaza o un edificio encima del pasto
  C.altoMalecon = function (x) {
    return x < -6.95 ? -5 : x < 7.2 ? -0.10 : -0.03;
  };
  // un lugar abierto tierra adentro (la cancha, el parque): el rio empieza en x = -r
  C.SITIO.verde = function (r) {
    return Object.assign(C.SITIO.malecon(0), {
      alto: function (x, z) {
        return x < -r + 0.05 ? -5 : x < -r + 14 ? -0.10 : -0.045;
      },
      largo: [-20, 20],
      ancho: [-18, 18]
    });
  };
  // luces: la manana dorada, el dia del Caribe, la tarde y la noche del malecon
  LUZ.malecon = Object.assign({}, LUZ.dia, {
    sol: [0.52, 0.56, 0.46],
    solC: 0xFFEFD0,
    solK: 1.86,
    amb: 0x9CC4F2,
    ambK: 0.60,
    hor: 0xF0DCC0,
    horK: 0.52,
    reb: 0xD8C8A0,
    rebK: 0.40,
    niebla: 0xCFDDE4,
    nieblaSol: 0xFFF0D0,
    dens: 0.0013,
    cielo: {
      alto: 0x2C7CD2,
      medio: 0x86BCE8,
      bajo: 0xE4EEF0,
      halo: 0xFFF0CC,
      nubes: 0.72,
      nube: 0xFFFFFF,
      tam: 1.7
    }
  });
  LUZ.maleconAlba = Object.assign({}, LUZ.dorada, {
    sol: [0.72, 0.22, 0.55],
    solK: 2.0,
    dens: 0.0022,
    solC: 0xFFD09A,
    amb: 0x9DB4E6,
    ambK: 0.56,
    hor: 0xF6C8A0,
    niebla: 0xF2CBA6,
    cielo: Object.assign({}, LUZ.dorada.cielo, {
      alto: 0x3E74C0,
      medio: 0xBFB4C4,
      bajo: 0xFFCF9A,
      nubes: 0.7
    })
  });
  LUZ.maleconTarde = Object.assign({}, LUZ.ocaso, {
    sol: [-0.80, 0.135, -0.46],
    solC: 0xFFA05A,
    solK: 2.1,
    ambK: 0.58,
    dens: 0.0022,
    cielo: Object.assign({}, LUZ.ocaso.cielo, {
      alto: 0x3A5AA0,
      medio: 0xD08A8A,
      bajo: 0xFFB060,
      nubes: 0.8
    })
  });
  LUZ.maleconNoche = Object.assign({}, LUZ.noche, {
    sol: [0.42, 0.66, 0.40],
    solC: 0xBFD0FF,
    solK: 0.62,
    amb: 0x4A62A8,
    ambK: 0.46,
    hor: 0x6A5A7A,
    horK: 0.40,
    reb: 0x6A5A60,
    rebK: 0.36,
    dens: 0.0028,
    niebla: 0x2A3358,
    cielo: Object.assign({}, LUZ.noche.cielo, {
      alto: 0x0C1430,
      medio: 0x243262,
      bajo: 0x6A5078,
      estrellas: 0.8
    })
  });

  /* ============================================================
     EL PASEO: piso de adoquin, ciclorruta, baranda, tablestaca, postes, palmas
     ============================================================ */
  function tramoPiso(z0, z1) {
    var m = new C.Malla(),
      i,
      j,
      up = [0, 1, 0],
      g = 0.012;
    plano(m, [-7.0, -0.012, z0], [7.0, -0.012, z0], [7.0, -0.012, z1], [-7.0, -0.012, z1], up, col(0x968E82), 0);
    for (j = z0; j < z1; j++) for (i = -7; i < 7; i++) {
      var ci = i >= 4 && i < 6.4,
        d = ((i * 3 + j * 5) % 7 + 7) % 7 === 0,
        b = (j % 8 + 8) % 8 === 0,
        h = ci ? 0xB65A42 : d ? 0xA89F92 : b ? 0xC4B9A8 : 0xD8CFC1,
        k = 0.93 + 0.12 * azar(i * 7.3 + j * 3.1);
      if (i === 6) h = 0xD8CFC1;
      plano(m, [i + g, 0, j + g], [i + 1 - g, 0, j + g], [i + 1 - g, 0, j + 1 - g], [i + g, 0, j + 1 - g], up, tono(h, k), 0);
    }
    [4.0, 6.0].forEach(function (x) {
      plano(m, [x - 0.05, 0.004, z0], [x + 0.05, 0.004, z0], [x + 0.05, 0.004, z1], [x - 0.05, 0.004, z1], up, col(0xF4F1EA), 0);
    });
    for (j = z0; j < z1; j += 3) plano(m, [4.96, 0.004, j], [5.04, 0.004, j], [5.04, 0.004, j + 1.5], [4.96, 0.004, j + 1.5], up, col(0xFFD25A), 0);
    m.viga([7.08, 0.04, z0], [7.08, 0.04, z1], 0.09, 0.07, col(0xE6DFD2), 0);
    m.viga([-6.92, 0.07, z0], [-6.92, 0.07, z1], 0.14, 0.09, col(0xCFC7BA), 0);
    return m.geo();
  }
  function baranda(z0, z1) {
    var m = new C.Malla(),
      a = col(0x9AA0A6),
      i,
      z;
    for (z = z0; z < z1; z += 2) {
      m.viga([-6.90, 0.14, z], [-6.90, 1.08, z], 0.035, 0.012, a, 3, [0, 0, 1]);
    }
    m.tubo([[-6.90, 1.09, z0], [-6.90, 1.09, z1]], 0.032, col(0xC4C9CE), 3, 8);
    for (i = 0; i < 4; i++) m.tubo([[-6.90, 0.30 + i * 0.19, z0], [-6.90, 0.30 + i * 0.19, z1]], 0.011, a, 3, 6);
    // la tablestaca: la pared de acero ondulada que baja al rio
    for (z = z0, i = 0; z < z1; z += 0.6, i++) {
      var x = i % 2 ? -7.30 : -7.08,
        w = tono(0x7A6856, 0.85 + 0.3 * azar(i + z0));
      plano(m, [x, 0, z], [x, 0, z + 0.45], [x, -4, z + 0.45], [x, -4, z], [-1, 0, 0], w, 0, 0.9);
      var x2 = i % 2 ? -7.08 : -7.30;
      plano(m, [x, 0, z + 0.45], [x2, 0, z + 0.6], [x2, -4, z + 0.6], [x, -4, z + 0.45], norma([-0.6, 0, i % 2 ? 0.8 : -0.8]), w, 0, 0.75);
    }
    return m.geo();
  }
  // el poste alto de dos brazos (nocturno: los focos prendidos)
  function farolas(L, noche) {
    var m = new C.Malla(),
      a = col(0xD4D7DA),
      lu = col(noche ? 0xFFF0C8 : 0xF4F1EA);
    L.forEach(function (p) {
      m.tubo([[p[0], 0, p[1]], [p[0], 9, p[1]]], function (u) {
        return 0.10 - 0.045 * u;
      }, a, 3, 10);
      [-1, 1].forEach(function (s) {
        m.tubo([[p[0], 8.7, p[1]], [p[0] + s * 0.9, 9.35, p[1]], [p[0] + s * 1.7, 9.55, p[1]]], 0.035, a, 3, 6);
        m.viga([p[0] + s * 1.55, 9.52, p[1]], [p[0] + s * 2.25, 9.60, p[1]], 0.13, 0.035, noche ? lu : a, noche ? 7 : 3, [0, 1, 0]);
      });
    });
    return m.geo();
  }
  function bancas(L) {
    var r = [];
    L.forEach(function (p) {
      r.push(blando([p[0], 0.24, p[1]], [0.42, 0.24, 0.42], 0.05, 0xB9B2A6, 0, 0.05));
    });
    return C.juntar(r);
  }
  G.paseo = function (ob, z0, z1, o) {
    o = o || {};
    z0 = Math.floor(z0 / 24) * 24;
    z1 = Math.ceil(z1 / 24) * 24;
    var n = o.noche ? 'N' : '',
      X = o.corre ? C.Mt([o.corre, 0, 0], 0) : null;
    for (var z = z0; z < z1; z += 24) (function (z) {
      var pon = function (ob, id, f, M, mas) {
          P.pon(ob, id, f, M || X, mas);
        },
        verde = !o.sinVerde && (o.pelado || []).indexOf(z) < 0;
      pon(ob, 'pa-piso' + z, function () {
        return tramoPiso(z, z + 24);
      }, null, {
        linea: 0
      });
      pon(ob, 'pa-bar' + z, function () {
        return baranda(z, z + 24);
      }, null, {
        linea: 0.0009
      });
      var pp = o.sinFarol ? [] : [[7.6, z + 4]].concat(o.sinPoste ? [] : [[-6.1, z + 16]]);
      if (pp.length) pon(ob, 'pa-far' + n + pp.length + '_' + z, function () {
        return farolas(pp, o.noche);
      }, null, {
        linea: 0.0010
      });
      if (verde) {
        pon(ob, 'pa-pal' + z, function () {
          return C.palmeras([[9.6, z + 3, 7.4, z + 1], [11.8, z + 9.5, 8.6, z + 2], [9.2, z + 15, 6.8, z + 3], [13.4, z + 20, 9.0, z + 5], [18, z + 6, 8.2, z + 7], [22, z + 17, 9.4, z + 9]], altoM, {
            lod: 1
          });
        }, null, {
          linea: 0.0009
        });
        pon(ob, 'pa-ver' + z, function () {
          var L = [],
            i;
          for (i = 0; i < 16; i++) L.push([8.2 + 9 * azar(z + i * 3.3), z + 24 * azar(z + i * 1.7), 0.35 + 0.55 * azar(z + i * 5.1), i]);
          for (i = 0; i < 9; i++) L.push([26 + 22 * azar(z + i * 2.3), z + 24 * azar(z + i * 4.7), 1.6 + 1.9 * azar(z + i * 6.1), i + 40]);
          return C.arbustos(L, altoM);
        }, null, {
          linea: 0.0010
        });
        pon(ob, 'pa-arb' + z, function () {
          return C.arboles([[16, z + 13, 6.5, z + 2], [28, z + 3, 8, z + 4], [34, z + 16, 9, z + 8]], altoM);
        }, null, {
          linea: 0
        });
        pon(ob, 'pa-ban' + z, function () {
          return bancas([[6.6, z + 8], [6.6, z + 9.2], [6.6, z + 20]]);
        }, null, {
          linea: 0.0011
        });
      }
      // la taruya: las matas de lirio que bajan por el rio
      pon(ob, 'pa-tar' + z, function () {
        var m = new C.Malla(),
          i;
        for (i = 0; i < 16; i++) {
          var s = z + i * 2.7,
            x = -8.6 - 9 * azar(s) * azar(s + 4),
            r = 0.35 + 0.75 * azar(s + 1);
          C.bulto(m, [x, RIO + 0.03, z + 24 * azar(s + 2)], r, s, tono(0x5E8A36, 0.85 + 0.3 * azar(s + 3)), 0, {
            d: 2,
            ru: 0.9,
            ey: 0.16
          });
        }
        return m.geo();
      }, null, L0);
    })(z);
    if (o.cerca && !X) pon(ob, 'pa-mat' + z0, function () {
      return C.matas(3600, 5, 7.3, 12.5, z0 + 4, z0 + 30, altoM, {
        h: [0.08, 0.24],
        tonos: [0x5E8E36, 0x7FA544, 0x4C7A2E]
      });
    }, null, L0);
  };
  // lo que se ve lejos: la otra orilla (los manglares), el puente, la ciudad y la barcaza
  G.fondo = function (ob, t, o) {
    o = o || {};
    pon(ob, 'fo-orilla', function () {
      var m = new C.Malla(),
        i;
      for (i = 0; i < 120; i++) {
        var z = -1300 + i * 24;
        C.bulto(m, [-590 - 40 * azar(i * 3.1), RIO + 1, z], 17 + 12 * azar(i * 1.9), i * 2.3, tono([0x4C7440, 0x5E8648, 0x42683C][i % 3], 0.9 + 0.2 * azar(i)), 0, {
          d: 1,
          ru: 0.7,
          ey: 0.42
        });
      }
      return m.geo();
    }, null, L0);
    pon(ob, 'fo-puente', function () {
      var m = new C.Malla(),
        c = col(0xE4E0D8),
        z = -1050,
        i;
      m.viga([-620, 24, z], [90, 24, z], 1.4, 6, c, 0, [0, 0, 1]);
      [-400, -160].forEach(function (x) {
        m.viga([x, -3, z], [x, 96, z], 3.2, 3.2, c, 0, [0, 0, 1]);
        for (i = 1; i < 11; i++) [-1, 1].forEach(function (s) {
          m.tubo([[x, 94 - i * 3.2, z], [x + s * i * 11, 25, z]], 0.5, c, 0, 4);
        });
      });
      return m.geo();
    }, null, L0);
    pon(ob, 'fo-ciudad', function () {
      var m = new C.Malla(),
        i;
      for (i = 0; i < 74; i++) {
        var a = azar(i * 1.7),
          x = 150 + 330 * azar(i * 2.9),
          z = -620 + 1300 * a;
        C.edificio(m, x, z, -2, 14 + 13 * azar(i * 4.1), 14 + 13 * azar(i * 5.1), 14 + 62 * Math.pow(azar(i * 3.9), 1.7), i * 3.7);
      }
      for (i = 0; i < 90; i++) C.bulto(m, [70 + 70 * azar(i * 2.1), 1, -560 + i * 13], 5 + 6 * azar(i * 1.3), i, tono(0x5A8640, 0.85 + 0.3 * azar(i * 7)), 0, {
        d: 1,
        ru: 0.7,
        ey: 0.7
      });
      return m.geo();
    }, null, L0);
    pon(ob, 'fo-paseo', function () {
      var m = new C.Malla(),
        up = [0, 1, 0];
      plano(m, [-7, -0.03, -900], [7, -0.03, -900], [7, -0.03, 900], [-7, -0.03, 900], up, col(0xD2C9BA), 0);
      plano(m, [-7.1, 0, -900], [-7.1, 0, 900], [-7.1, -4, 900], [-7.1, -4, -900], [-1, 0, 0], col(0x45413D), 0);
      return m.geo();
    }, o.corre ? C.Mt([o.corre, 0, 0], 0) : null, L0);
    if (o.barco !== false) {
      var q = o.barco || [-120, 60],
        zz = q[1] + (o.vb == null ? 2.2 : o.vb) * (t || 0);
      G.barcaza(ob, 'fo-bar', [q[0], RIO, zz], 0);
    }
  };
  G.barcaza = function (ob, id, p, ry) {
    pon(ob, id, function () {
      var L = [],
        i;
      [0, 1].forEach(function (i) {
        L.push(caja(9, 1.8, 26, [0x7A3A2E, 0x5A4A40][i], 0, [0, 0.6, 8 + i * 27]));
        L.push(caja(7.4, 1.6, 23, 0x3A3532, 0, [0, 1.9, 8 + i * 27]));
      });
      L.push(caja(8, 2.0, 14, BL, 0, [0, 0.8, -14]), caja(6, 2.6, 7, BL, 0, [0, 3.0, -14.5]), caja(4.4, 2.2, 4, BL, 0, [0, 5.3, -13.6]), caja(4.5, 0.9, 4.1, 0x2C3E52, 12, [0, 5.6, -13.6]), caja(8.1, 0.5, 14.1, RO, 0, [0, 0.4, -14]), cil(0.5, 0.6, 3, AM, 0, [0, 6.2, -17.4], null, 16));
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'barcaza',
      linea: 0.0010
    });
  };

  /* ============================================================
     LAS ESTATUAS (a escala de una persona; la matriz las lleva a su altura de verdad)
     ============================================================ */
  var ORO = 0xC08A34,
    OROC = 0xD6A348,
    OROS = 0x8E5E20;
  var co = function (a, b, r, s, k) {
      return prim.cono(a, b, r, s, 'libre', k == null ? 0.03 : k);
    },
    el = function (c, r, k, e) {
      return prim.elip(c, r, 'libre', k == null ? 0.03 : k, e);
    };
  // una melena: mechones [arranque, puntos...]; cada uno ondula
  function mechones(L, r0, on) {
    var R = [];
    L.forEach(function (q, i) {
      var n = 6,
        a = null;
      for (var j = 0; j <= n; j++) {
        var u = j / n,
          x = u * (q.length - 1),
          k = Math.min(q.length - 2, Math.floor(x)),
          p = mez(q[k], q[k + 1], x - k);
        p = [p[0] + on * Math.sin(u * 11 + i * 1.9), p[1], p[2] + on * 0.8 * Math.cos(u * 10 + i * 2.3)];
        if (a) R.push(co(a, p, r0 * (1 - 0.35 * (j - 1) / n), r0 * (1 - 0.35 * u), 0.012));
        a = p;
      }
    });
    return R;
  }
  // la cara, simple: cejas, ojos cerrados, nariz y labios (no es un retrato)
  function cara(c, k) {
    var w = function (x, y, z) {
      return [c[0] + x * k, c[1] + y * k, c[2] + z * k];
    };
    return [{
      prims: [co(w(0, 0.012, 0.088), w(0, -0.022, 0.103), 0.008 * k, 0.012 * k, 0.01)],
      color: ORO,
      tipo: 3,
      res: 0.006
    }, {
      prims: [co(w(-0.052, 0.012, 0.074), w(-0.020, 0.010, 0.088), 0.0062 * k, 0.0062 * k, 0.004), co(w(0.052, 0.012, 0.074), w(0.020, 0.010, 0.088), 0.0062 * k, 0.0062 * k, 0.004), co(w(-0.054, 0.032, 0.073), w(-0.018, 0.038, 0.086), 0.004 * k, 0.005 * k, 0.004), co(w(0.054, 0.032, 0.073), w(0.018, 0.038, 0.086), 0.004 * k, 0.005 * k, 0.004)],
      color: 0x5E3C14,
      tipo: 3,
      res: 0.005
    }, {
      prims: [el(w(0, -0.050, 0.085), [0.024 * k, 0.009 * k, 0.010 * k], 0.005)],
      color: 0x8E4A2A,
      tipo: 3,
      res: 0.005
    }];
  }
  function pieE(a, b) {
    return [co(a, b, 0.034, 0.021, 0.02), co(add(a, [0, 0.03, 0]), a, 0.033, 0.034, 0.02)];
  }
  G.shakira = function (ob, id, p, ry, k) {
    pon(ob, id, function () {
      var cu = [co([-0.10, 1.02, 0], [-0.09, 0.60, 0.035], 0.098, 0.060), co([-0.09, 0.60, 0.035], [-0.075, 0.09, 0], 0.056, 0.034), el([-0.082, 0.44, -0.004], [0.052, 0.13, 0.055], 0.05), co([0.06, 1.03, -0.02], [0.03, 0.61, 0.055], 0.096, 0.058), co([0.03, 0.61, 0.055], [0.04, 0.09, -0.01], 0.054, 0.033), el([0.033, 0.44, 0.010], [0.050, 0.13, 0.053], 0.05)].concat(pieE([-0.075, 0.05, -0.02], [-0.085, 0.024, 0.14]), pieE([0.04, 0.05, -0.02], [0.155, 0.024, 0.06]), [el([-0.045, 1.09, 0], [0.180, 0.145, 0.130], 0.05), co([-0.01, 1.20, 0], [0.05, 1.36, 0], 0.116, 0.100, 0.05), el([0.062, 1.45, 0], [0.132, 0.145, 0.096], 0.05), el([0.010, 1.475, 0.068], [0.058, 0.058, 0.052], 0.03), el([0.122, 1.480, 0.064], [0.058, 0.058, 0.052], 0.03), co([-0.06, 1.60, 0], [0.185, 1.62, 0], 0.052, 0.052, 0.05), co([0.055, 1.62, 0], [0.045, 1.73, 0.008], 0.043, 0.041, 0.03)]);
      var br = [co([-0.075, 1.61, 0], [-0.175, 1.84, 0.01], 0.046, 0.036), co([-0.175, 1.84, 0.01], [0.012, 2.05, 0.02], 0.036, 0.022), co([0.20, 1.63, 0], [0.235, 1.89, 0.01], 0.046, 0.036), co([0.235, 1.89, 0.01], [0.050, 2.06, 0.02], 0.036, 0.022), el([0.020, 2.12, 0.026], [0.018, 0.080, 0.026], 0.012), el([0.044, 2.13, 0.016], [0.017, 0.075, 0.026], 0.012)];
      var cab = [el([0.04, 1.815, 0.012], [0.078, 0.104, 0.090], 0.02), el([0.04, 1.765, 0.045], [0.050, 0.050, 0.048], 0.03)],
        pe = [el([0.04, 1.845, -0.014], [0.094, 0.098, 0.100], 0.02)].concat(mechones([[[0.00, 1.90, 0.05], [-0.075, 1.80, 0.055], [-0.115, 1.62, 0.085], [-0.130, 1.42, 0.085]], [[-0.02, 1.90, 0.00], [-0.085, 1.78, 0.01], [-0.135, 1.58, 0.045], [-0.150, 1.36, 0.050]], [[-0.02, 1.88, -0.05], [-0.080, 1.74, -0.06], [-0.105, 1.55, -0.08], [-0.120, 1.32, -0.07]], [[0.08, 1.90, 0.05], [0.155, 1.80, 0.055], [0.195, 1.64, 0.085], [0.205, 1.47, 0.090]], [[0.10, 1.90, 0.00], [0.165, 1.78, 0.01], [0.215, 1.60, 0.045], [0.230, 1.42, 0.050]], [[0.10, 1.88, -0.05], [0.160, 1.74, -0.06], [0.190, 1.55, -0.08], [0.200, 1.36, -0.07]], [[0.04, 1.88, -0.08], [0.040, 1.72, -0.10], [0.045, 1.52, -0.12], [0.050, 1.30, -0.11]], [[0.00, 1.88, -0.08], [-0.030, 1.72, -0.10], [-0.040, 1.50, -0.12], [-0.040, 1.28, -0.10]], [[0.08, 1.88, -0.08], [0.110, 1.72, -0.10], [0.125, 1.50, -0.12], [0.130, 1.30, -0.10]]], 0.034, 0.012));
      var top = [el([0.010, 1.474, 0.072], [0.065, 0.058, 0.055], 0.012), el([0.122, 1.479, 0.068], [0.065, 0.058, 0.055], 0.012), prim.corte([0, 1.520, 0], [0, 1, -0.35])],
        ban = [el([0.062, 1.440, 0], [0.139, 0.150, 0.101], 0.01), prim.corte([0, 1.452, 0], [0, 1, 0]), prim.corte([0, 1.420, 0], [0, -1, 0])];
      // la falda: envuelve la cadera, abierta adelante; la cola se va a un lado y termina en olas
      var m = new C.Malla(),
        VI = 0x30223A,
        AG = 0xAEC4D2;
      lamina(m, 74, 44, function (u, v) {
        var a = lerp(96, 292, u) * C.G2R,
          cx = Math.cos(a),
          sz = Math.sin(a),
          ar = [-0.048 + 0.205 * cx, 1.215 - 0.055 * u + 0.03 * Math.sin(u * 3.14), 0.155 * sz],
          w = Math.sin(u * 3.1416),
          ab = [lerp(-0.14, -0.06, u) - 0.50 * Math.pow(w, 0.8), 0.10 + 0.30 * Math.pow(w, 2) * (1 - 0.35 * u), lerp(0.20, -0.22, u)],
          b = suave(0.05, 1, v),
          y = lerp(ar[1], ab[1], Math.pow(v, 0.92)),
          q = [lerp(ar[0], ab[0], b), y, lerp(ar[2], ab[2], b)],
          on = (0.007 + 0.030 * v * v) * Math.sin(u * 44 + v * 3.5) + 0.016 * v * Math.sin(u * 17 + 1),
          ri = suave(0.84, 1, v) * w;
        return [q[0] + on * cx * 0.9 - 0.05 * ri, q[1] + 0.055 * ri * (0.6 + 0.4 * Math.sin(u * 30)) + on * 0.25, q[2] + on * (Math.abs(sz) + 0.3)];
      }, function (u, v) {
        var k = suave(0.42, 0.80, v + 0.10 * Math.sin(u * 44 + 1));
        return new (T3().Color)(VI).lerp(new (T3().Color)(AG), k).getHex();
      }, 12, 0.012);
      lamina(m, 34, 26, function (u, v) {
        var a = lerp(292, 424, u) * C.G2R,
          cx = Math.cos(a),
          sz = Math.sin(a),
          l = lerp(0.62, 0.30, u) * (1 - 0.3 * suave(0.7, 1, u)),
          on = (0.006 + 0.014 * v) * Math.sin(u * 30 + v * 2);
        return [-0.048 + (0.205 + 0.02 * v + on) * cx, 1.160 - 0.02 * u - l * v, (0.155 + 0.02 * v + on) * sz];
      }, VI, 12, 0.012);
      return C.juntar([{
        prims: cu,
        color: ORO,
        tipo: 3,
        res: 0.0155
      }, {
        prims: br,
        color: ORO,
        tipo: 3,
        res: 0.011
      }, {
        prims: cab,
        color: OROC,
        tipo: 3,
        res: 0.0095
      }, {
        prims: pe,
        color: OROS,
        tipo: 3,
        res: 0.0120
      }, {
        prims: top,
        color: VI,
        tipo: 12,
        res: 0.009
      }, {
        prims: ban,
        color: VI,
        tipo: 12,
        res: 0.009
      }].concat(cara([0.04, 1.800, 0.008], 1), [{
        geo: m.geo(),
        propio: true
      }]));
    }, C.Mt(p, ry || 0, k || 6.5 / 2.21), {
      g: 'shakira',
      linea: 0.0010
    });
  };
  function estrella(m, c, r, ry) {
    var L = [],
      i,
      a0 = ry;
    for (i = 0; i <= 8; i++) {
      var a = a0 + i / 8 * 6.2832,
        q = i % 2 ? r * 0.30 : r * (i % 4 ? 0.72 : 1);
      L.push(add(c, [Math.sin(a) * q, Math.cos(a) * q, 0]));
    }
    m.tubo(L, 0.0065, col(0xD8DEE4), 3, 6);
  }
  G.sofia = function (ob, id, p, ry, k) {
    pon(ob, id, function () {
      var AN = 0x16243C,
        br = [co([0.145, 1.455, 0], [0.215, 1.77, 0.01], 0.046, 0.036), co([0.215, 1.77, 0.01], [0.155, 2.05, 0.03], 0.035, 0.021), co([-0.155, 1.445, 0], [-0.245, 1.22, -0.02], 0.045, 0.034), co([-0.245, 1.22, -0.02], [-0.118, 1.125, 0.085], 0.033, 0.022), el([-0.075, 1.110, 0.110], [0.050, 0.022, 0.030], 0.012), el([0.148, 2.095, 0.034], [0.030, 0.042, 0.016], 0.012)];
      [-0.026, -0.010, 0.006, 0.020].forEach(function (x, i) {
        br.push(co([0.148 + x, 2.12, 0.034], [0.146 + x * 1.5, 2.19 - 0.008 * Math.abs(i - 1.5), 0.040], 0.0095, 0.0070, 0.006));
      });
      br.push(co([0.120, 2.075, 0.036], [0.092, 2.125, 0.048], 0.010, 0.0075, 0.008));
      var cu = [co([-0.12, 1.445, 0], [0.12, 1.455, 0], 0.054, 0.054, 0.05), el([-0.02, 1.36, 0], [0.130, 0.120, 0.094], 0.05), co([-0.02, 1.46, 0], [-0.030, 1.57, 0.008], 0.043, 0.041, 0.03), co([0.00, 0.95, 0.05], [0.005, 0.53, 0.125], 0.090, 0.056), co([0.005, 0.53, 0.125], [0.03, 0.10, 0.085], 0.053, 0.032), el([0.018, 0.40, 0.095], [0.047, 0.12, 0.050], 0.05)].concat(pieE([0.03, 0.055, 0.075], [0.035, 0.026, 0.225]));
      var ves = [el([-0.075, 1.375, 0.070], [0.068, 0.062, 0.058], 0.03), el([0.040, 1.378, 0.070], [0.068, 0.062, 0.058], 0.03), el([-0.018, 1.31, 0], [0.137, 0.150, 0.102], 0.04), co([-0.030, 1.18, 0], [-0.015, 1.08, 0], 0.108, 0.118, 0.06), el([0.035, 0.96, -0.006], [0.178, 0.170, 0.142], 0.07), prim.corte([0, 1.415, 0], [0, 1, -0.10])];
      var cab = [el([-0.035, 1.655, 0.012], [0.076, 0.102, 0.088], 0.02), el([-0.035, 1.605, 0.045], [0.048, 0.048, 0.046], 0.03)],
        pe = [el([-0.035, 1.690, -0.014], [0.090, 0.094, 0.096], 0.02)].concat(mechones([[[-0.05, 1.74, 0.05], [-0.115, 1.64, 0.055], [-0.130, 1.47, 0.085], [-0.120, 1.28, 0.100]], [[-0.08, 1.74, 0.0], [-0.125, 1.60, 0.01], [-0.155, 1.44, 0.03], [-0.150, 1.26, 0.050]], [[-0.02, 1.74, 0.05], [0.045, 1.64, 0.055], [0.060, 1.48, 0.085], [0.055, 1.32, 0.105]], [[0.01, 1.74, 0.0], [0.055, 1.60, 0.0], [0.080, 1.46, 0.00], [0.080, 1.30, -0.04]], [[-0.035, 1.72, -0.07], [-0.035, 1.56, -0.095], [-0.035, 1.38, -0.115], [-0.035, 1.20, -0.115]], [[-0.075, 1.72, -0.06], [-0.090, 1.56, -0.085], [-0.095, 1.38, -0.105], [-0.095, 1.20, -0.105]], [[0.005, 1.72, -0.06], [0.020, 1.56, -0.085], [0.030, 1.38, -0.105], [0.030, 1.20, -0.105]]], 0.033, 0.006));
      // la falda larga: abierta adelante sobre la pierna, con la cola en el piso
      var m = new C.Malla();
      lamina(m, 92, 46, function (u, v) {
        var a = lerp(82, 82 + 344, u) * C.G2R,
          cx = Math.cos(a),
          sz = Math.sin(a),
          y = 1.00 - 0.985 * v,
          ab = suave(0.10, 0.9, v),
          r = lerp(0.181, 0.172 + 0.03 * Math.sin(v * 3), v),
          s = Math.min(u, 1 - u),
          ap = suave(0.17, 0, s) * ab,
          on = (0.003 + 0.013 * v) * Math.sin(u * 52 + v * 2),
          co_ = suave(0.62, 1, v) * Math.pow(Math.max(0, Math.sin((u - 0.18) * 3.1416 / 0.52)) * (u > 0.18 && u < 0.70 ? 1 : 0), 1.2);
        return [0.035 + (r + on + 0.03 * ap) * cx - 0.42 * co_, y + 0.010 * co_, -0.006 + (r * 0.80 + on) * sz * (1 - 0.35 * ap) - 0.16 * co_];
      }, AN, 12, 0.012);
      var es = new C.Malla(),
        E = [[0.030, 2.262, 0.05, 0.080], [0.140, 2.345, 0.05, 0.088], [-0.015, 2.385, 0.05, 0.075], [0.085, 2.500, 0.05, 0.085], [0.020, 2.590, 0.05, 0.100]];
      E.forEach(function (q, i) {
        estrella(es, [q[0], q[1], q[2]], q[3], 0.3 * i);
      });
      es.tubo([[0.120, 2.14, 0.045], [0.075, 2.20, 0.05], [0.030, 2.262, 0.05], [0.140, 2.345, 0.05], [-0.015, 2.385, 0.05], [0.085, 2.50, 0.05], [0.020, 2.59, 0.05]], 0.0050, col(0xC4CAD0), 3, 5);
      return C.juntar([{
        prims: cu,
        color: ORO,
        tipo: 3,
        res: 0.0150
      }, {
        prims: br,
        color: ORO,
        tipo: 3,
        res: 0.0095
      }, {
        prims: ves,
        color: AN,
        tipo: 12,
        res: 0.0125
      }, {
        prims: cab,
        color: OROC,
        tipo: 3,
        res: 0.0095
      }, {
        prims: pe,
        color: OROS,
        tipo: 3,
        res: 0.0120
      }].concat(cara([-0.035, 1.640, 0.008], 0.97), [{
        geo: m.geo(),
        propio: true
      }, {
        geo: es.geo(),
        propio: true
      }]));
    }, C.Mt(p, ry || 0, k || 7.5 / 2.69), {
      g: 'sofia',
      linea: 0.0010
    });
  };
  // la plaza redonda de cada estatua: el circulo de color, el escalon y los canones
  G.plazaE = function (ob, id, p, r, c) {
    pon(ob, id, function () {
      var L = [cil(r, r, 0.05, c, 0, [0, 0.012, 0], null, 72), cil(r + 0.5, r + 0.5, 0.04, 0xE8E2D6, 0, [0, 0.004, 0], null, 72)];
      return C.juntar(L);
    }, C.Mt(p, 0), {
      linea: 0
    });
  };

  /* ============================================================
     LA LUNA DEL RIO: 65 m, 44 cabinas
     ============================================================ */
  var RL = 28.2,
    HL = 35.6;
  G.LUNA = {
    r: RL,
    h: HL
  };
  G.luna = function (ob, id, p, ry, t, o) {
    o = o || {};
    var N = 44,
      M0 = C.Mt(p, ry || 0),
      n = o.noche ? 'N' : '',
      B = 0xF6F7F8,
      g = -0.05 * (t || 0) + (o.fase || 0);
    pon(ob, id + 'pie', function () {
      var m = new C.Malla(),
        b = col(B);
      [-1, 1].forEach(function (s) {
        [[-15, 9], [-7.5, 11], [7.5, 11], [15, 9]].forEach(function (q) {
          m.tubo([[q[0], 1.2, s * q[1]], [0, HL, s * 2.6]], function (u) {
            return 0.62 - 0.24 * u;
          }, b, 0, 10);
        });
        m.tubo([[-15, 1.2, s * 9], [-3.4, HL * 0.78, s * 4.0], [3.4, HL * 0.78, s * 4.0], [15, 1.2, s * 9]], 0.18, b, 0, 6);
        [0.32, 0.55].forEach(function (k) {
          m.tubo([[lerp(-15, 0, k), lerp(1.2, HL, k), s * lerp(9, 2.6, k)], [lerp(15, 0, k), lerp(1.2, HL, k), s * lerp(9, 2.6, k)]], 0.16, b, 0, 6);
        });
      });
      m.tubo([[0, HL, -3.2], [0, HL, 3.2]], 1.25, b, 0, 20);
      [-1, 1].forEach(function (s) {
        m.tubo([[0, HL, s * 3.2], [0, HL, s * 3.5]], 1.7, col(s > 0 ? 0xE9ECEF : B), 0, 24);
      });
      m.viga([0, 0.6, -10.5], [0, 0.6, 10.5], 18, 0.6, col(0xE4E2DC), 0);
      m.viga([0, 2.4, -3], [0, 2.4, 3], 8, 1.2, col(B), 0);
      m.viga([0, 2.4, -3.05], [0, 2.4, 3.05], 7.4, 0.7, col(0x35506A), 12);
      return m.geo();
    }, M0, {
      g: 'lunaPie',
      linea: 0.0010
    });
    pon(ob, id + 'rueda', function () {
      var m = new C.Malla(),
        b = col(B),
        i,
        j,
        k = 88,
        aro = function (r, z, w) {
          var q = [];
          for (i = 0; i <= k; i++) {
            var a = i / k * 6.28319;
            q.push([Math.cos(a) * r, Math.sin(a) * r, z]);
          }
          m.tubo(q, w, b, 0, 6);
        };
      [-1.5, 1.5].forEach(function (z) {
        aro(RL, z, 0.17);
        aro(RL - 2.0, z, 0.12);
        aro(RL * 0.52, z * 0.9, 0.08);
      });
      for (i = 0; i < k; i++) {
        var a = i / k * 6.28319,
          c = [Math.cos(a), Math.sin(a)],
          d = (i + 1) / k * 6.28319,
          e = [Math.cos(d), Math.sin(d)];
        [-1.5, 1.5].forEach(function (z) {
          m.tubo(i % 2 ? [[c[0] * RL, c[1] * RL, z], [e[0] * (RL - 2), e[1] * (RL - 2), z]] : [[c[0] * (RL - 2), c[1] * (RL - 2), z], [e[0] * RL, e[1] * RL, z]], 0.07, b, 0, 4);
        });
        if (i % 2 === 0) {
          m.tubo([[c[0] * RL, c[1] * RL, -1.5], [c[0] * RL, c[1] * RL, 1.5]], 0.10, b, 0, 5);
          m.tubo([[c[0] * (RL - 2), c[1] * (RL - 2), -1.5], [c[0] * (RL - 2), c[1] * (RL - 2), 1.5]], 0.07, b, 0, 4);
        }
      }
      for (i = 0; i < 22; i++) {
        a = i / 22 * 6.28319;
        c = [Math.cos(a), Math.sin(a)];
        [-1, 1].forEach(function (s) {
          m.tubo([[c[0] * 1.0, c[1] * 1.0, s * 2.6], [c[0] * (RL - 2), c[1] * (RL - 2), s * 1.5]], 0.10, b, 0, 5);
        });
      }
      return m.geo();
    }, M0.clone().multiply(C.Mr([0, HL, 0], 0, 0, g / C.G2R)), {
      g: 'lunaRueda',
      linea: 0.0010
    });
    if (o.noche) pon(ob, id + 'luz', function () {
      var m = new C.Malla(),
        i,
        j;
      for (i = 0; i < 88; i++) {
        var a = i / 88 * 6.28319;
        [-1.72, 1.72].forEach(function (z) {
          m.tubo([[Math.cos(a) * (RL - 0.1), Math.sin(a) * (RL - 0.1), z], [Math.cos(a + 0.045) * (RL - 0.1), Math.sin(a + 0.045) * (RL - 0.1), z]], 0.16, col([0xFFD400, 0xFF6A5A, 0x59C8FF, 0x5CE0A0][Math.floor(i / 22)]), 7, 5);
          if (i % 4 === 0) for (j = 2; j < 9; j++) m.tubo([[Math.cos(a) * RL * j / 9.6, Math.sin(a) * RL * j / 9.6, z * 1.1], [Math.cos(a) * RL * (j + 0.4) / 9.6, Math.sin(a) * RL * (j + 0.4) / 9.6, z * 1.1]], 0.10, col(0xFFF2D0), 7, 4);
        });
      }
      return m.geo();
    }, M0.clone().multiply(C.Mr([0, HL, 0], 0, 0, g / C.G2R)), {
      g: 'lunaLuz',
      linea: 0,
      sombra: false
    });
    for (var i = 0; i < N; i++) {
      var a = i / N * 6.28319 + g;
      G.cabina(ob, id + 'c' + i, M0.clone().multiply(C.Mt([Math.cos(a) * (RL + 0.1), HL + Math.sin(a) * (RL + 0.1), 0])), i % 11 === 0);
    }
  };
  G.cabina = function (ob, id, M, roja) {
    pon(ob, id, function () {
      return C.juntar([blando([0, -1.15, 0], [0.88, 1.0, 1.0], 0.36, 0x22303E, 13, 0.14), blando([0, -2.0, 0], [0.92, 0.26, 1.04], 0.20, roja ? RO : BL, 0, 0.12), blando([0, -0.28, 0], [0.92, 0.18, 1.04], 0.16, roja ? RO : BL, 0, 0.12), caja(0.10, 1.7, 0.10, BL, 0, [0.88, -1.15, 0]), caja(0.10, 1.7, 0.10, BL, 0, [-0.88, -1.15, 0]), cil(0.12, 0.12, 2.6, 0x8E949A, 3, [0, 0, 0], [90, 0, 0], 10)]);
    }, M, {
      g: 'cabina' + (roja ? 'R' : ''),
      linea: 0.0009
    });
  };

  /* ============================================================
     LA ALETA DEL TIBURON: el arco de vidrio, con los cesped en cuña y los cubos de piedra
     ============================================================ */
  // a: 0..1 a lo largo (sube por la pierna fina, va por arriba y baja por la ancha); b: 0 afuera, 1 adentro
  function aletaXY(a, b) {
    var O = [[-14.2, 0], [-12.4, 22.7], [4.6, 33], [14.3, 0]],
      x = a * 3,
      i = Math.min(2, Math.floor(x)),
      u = x - i,
      af = mez([O[i][0], O[i][1], 0], [O[i + 1][0], O[i + 1][1], 0], u),
      ad;
    if (i === 0) ad = [lerp(-7.9, -9.2, u), 21.6 * u];else {
      var th = i === 1 ? lerp(90, 47, u) : lerp(47, 0, u),
        r = th * C.G2R;
      ad = [-9.2 + 16.9 * Math.cos(r), 21.6 * Math.sin(r)];
    }
    return [lerp(af[0], ad[0], b), lerp(af[1], ad[1], b)];
  }
  G.aleta = function (ob, id, p, ry, o) {
    o = o || {};
    pon(ob, id, function () {
      var m = new C.Malla(),
        Z = 2.3,
        na = 54,
        nb = 5,
        i,
        j,
        vi = [0x3A6C92, 0x336083, 0x4279A0],
        marco = col(0x18242E),
        cara = function (z) {
          for (i = 0; i < na; i++) for (j = 0; j < nb; j++) {
            var a0 = i / na,
              a1 = (i + 1) / na,
              b0 = j / nb,
              b1 = (j + 1) / nb,
              q = [aletaXY(a0, b0), aletaXY(a1, b0), aletaXY(a1, b1), aletaXY(a0, b1)].map(function (c) {
                return [c[0], c[1], z];
              }),
              n = norma([0.035 * (azar(i * 3 + j * 7) - 0.5), 0.035 * (azar(i * 5 + j * 3) - 0.5), z > 0 ? 1 : -1]);
            plano(m, q[0], q[1], q[2], q[3], n, tono(vi[(i * 3 + j * 2) % 3], 0.9 + 0.2 * azar(i + j * 9)), 12);
          }
        };
      cara(Z);
      cara(-Z);
      [0, 1].forEach(function (b) {
        for (i = 0; i < na; i++) for (j = 0; j < 3; j++) {
          var A = aletaXY(i / na, b),
            B = aletaXY((i + 1) / na, b),
            z0 = -Z + j * 2 * Z / 3,
            z1 = z0 + 2 * Z / 3,
            d = norma([B[1] - A[1], A[0] - B[0], 0]);
          if (!b) d = mul(d, -1);
          plano(m, [A[0], A[1], z0], [B[0], B[1], z0], [B[0], B[1], z1], [A[0], A[1], z1], d, tono(vi[(i + j) % 3], 0.85 + 0.2 * azar(i * 7 + j)), 12);
        }
      });
      [-1, 1].forEach(function (s) {
        var z = s * (Z + 0.02);
        for (j = 0; j <= nb; j++) {
          var L = [];
          for (i = 0; i <= na; i++) {
            var c = aletaXY(i / na, j / nb);
            L.push([c[0], c[1], z]);
          }
          m.tubo(L, j === 0 || j === nb ? 0.09 : 0.045, marco, 3, 4);
        }
        for (i = 0; i <= na; i++) {
          var a = aletaXY(i / na, 0),
            b = aletaXY(i / na, 1);
          m.tubo([[a[0], a[1], z], [b[0], b[1], z]], 0.045, marco, 3, 4);
        }
      });
      return m.geo();
    }, C.Mt(p, ry || 0), {
      g: 'aleta',
      linea: 0.0010
    });
    if (!o.solo) pon(ob, id + 'pl', function () {
      var m = new C.Malla(),
        up = [0, 1, 0],
        i,
        r;
      [[17, 21.5, 0x6FA83A], [24, 28.5, 0x7DB542], [31.5, 34, 0x6FA83A]].forEach(function (q, k) {
        for (i = 0; i < 96; i++) {
          var a = i / 96 * 6.2832,
            b = (i + 1) / 96 * 6.2832;
          if (Math.abs((i + k * 9) % 32 - 16) > 13.5) continue;
          var y = 0.02 + 0.01 * k;
          plano(m, [Math.cos(a) * q[0], y, Math.sin(a) * q[0]], [Math.cos(b) * q[0], y, Math.sin(b) * q[0]], [Math.cos(b) * q[1], y, Math.sin(b) * q[1]], [Math.cos(a) * q[1], y, Math.sin(a) * q[1]], up, tono(q[2], 0.92 + 0.12 * azar(i)), 0);
        }
      });
      for (i = 0; i < 9; i++) {
        var an = i * 0.7 + 0.35,
          R = [19, 26, 32.6][i % 3],
          c = [Math.cos(an) * R, 0, Math.sin(an) * R],
          ta = [-Math.sin(an), 0, Math.cos(an)],
          ra = [Math.cos(an), 0, Math.sin(an)],
          w = 2.6,
          d = 1.6,
          h = 1.25,
          A = add(c, add(mul(ta, -w), mul(ra, -d))),
          B = add(c, add(mul(ta, -w), mul(ra, d))),
          D = add(c, add(mul(ta, w * 0.7), add(mul(ra, -d * 0.5), [0, h, 0]))),
          E = add(c, add(mul(ta, w * 0.7), add(mul(ra, d * 0.5), [0, h, 0]))),
          F = add(c, add(mul(ta, w), mul(ra, -d))),
          H = add(c, add(mul(ta, w), mul(ra, d))),
          v = 0x6BA436;
        plano(m, A, B, E, D, norma([ta[0] * -0.4, 1, ta[2] * -0.4]), col(0x7DB542), 0);
        plano(m, A, D, F, F, mul(ra, -1), tono(v, 0.8), 0);
        plano(m, B, H, E, E, ra, tono(v, 0.75), 0);
        plano(m, D, E, H, F, norma([ta[0], 0.4, ta[2]]), tono(v, 0.7), 0);
      }
      return m.geo();
    }, C.Mt(p, ry || 0), {
      g: 'aletaPl',
      linea: 0
    });
    if (!o.solo) pon(ob, id + 'cu', function () {
      var L = [],
        i;
      for (i = 0; i < 11; i++) {
        var a = i * 0.571 + 0.2;
        L.push(blando([Math.cos(a) * 14.2, 0.27, Math.sin(a) * 9.5], [0.34, 0.27, 0.34], 0.03, 0x6E6862, 0, 0.05));
      }
      L.push(caja(0.12, 0.12, 0.12, 0x6E6862, 0, [0, 0.0, 0]));
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'aletaCu',
      linea: 0.0010
    });
  };

  /* ============================================================
     EL CAIMAN DEL RIO: el hocico largo con su mosaico, los dientes y las crestas; adentro estan los restaurantes
     ============================================================ */
  // x: 0 la punta del hocico .. 26 la nuca. arriba(x), abajo(x): el borde del labio de arriba
  function caiA(x) {
    return 7.9 - 0.105 * x + 0.35 * Math.exp(-Math.pow((x - 1.2) / 1.1, 2)) + 1.5 * suave(17, 21, x) * suave(27, 22, x);
  }
  function caiB(x) {
    return caiA(x) - lerp(2.25, 3.1, suave(0, 20, x)) - 1.2 * suave(18, 24, x);
  }
  G.caiman = function (ob, id, p, ry, o) {
    o = o || {};
    var M = C.Mt(p, ry || 0),
      Z = 2.6,
      VO = 0x2C3A35;
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        j,
        n = 96,
        pal = [0xE4572E, 0xF2A03A, 0xF4F1EA, 0xD9362B, 0x1F8A5C, 0xF08A3C, 0x2C3A35, 0x2FA39A],
        mos = function (x, v) {
          var z = v * 6.2 + 0.85 * Math.abs((x * 0.85 + 0.35 * Math.sin(x * 1.7)) % 2 - 1) + 0.35 * C.fbm(x * 0.9, v * 3, 2) - x * 0.02,
            k = Math.floor(z);
          return pal[(k % 8 + 8) % 8];
        };
      [-1, 1].forEach(function (s) {
        lamina(m, 300, 34, function (u, v) {
          var x = 0.55 + u * 25.2;
          return [x, lerp(caiA(x) - 0.30, caiB(x) + 0.22, v), s * (Z - 0.10 + 0.12 * Math.sin(v * 3.14))];
        }, function (u, v) {
          return mos(0.55 + u * 25.2, v);
        }, 0, 0.12);
      });
      // el lomo y el labio: vigas verde oscuro, y la chapa de arriba
      var A = [],
        B = [];
      for (i = 0; i <= n; i++) {
        var x = i / n * 26;
        A.push(x);
      }
      [-1, 1].forEach(function (s) {
        m.tubo(A.map(function (x) {
          return [x, caiA(x), s * Z];
        }), 0.30, col(VO), 0, 8);
        m.tubo(A.map(function (x) {
          return [x, caiB(x), s * Z];
        }), 0.20, col(VO), 0, 8);
        m.tubo([[0.05, caiA(0), s * Z], [-0.30, caiA(0) - 0.8, s * Z], [-0.25, caiB(0) + 0.5, s * Z], [0.05, caiB(0), s * Z]], 0.32, col(VO), 0, 8);
      });
      lamina(m, 120, 5, function (u, v) {
        var x = u * 26;
        return [x, caiA(x) + 0.22, lerp(-Z, Z, v)];
      }, function (u) {
        return Math.floor(u * 26) % 2 ? 0x34463F : 0x3C5048;
      }, 0, 0.10);
      lamina(m, 60, 5, function (u, v) {
        var x = u * 26;
        return [x, caiB(x) - 0.05, lerp(-Z, Z, v)];
      }, 0x7A2E28, 0, 0.10);
      lamina(m, 5, 5, function (u, v) {
        return [-0.32, lerp(caiA(0) - 0.1, caiB(0) + 0.1, u), lerp(-Z, Z, v)];
      }, VO, 0, 0.12);
      [-1, 1].forEach(function (s) {
        var c = [1.35, caiA(1.35) - 0.55, s * (Z + 0.02)],
          q = [];
        for (j = 0; j <= 20; j++) {
          var a = j / 20 * 6.2832;
          q.push([c[0] + Math.cos(a) * 0.46, c[1] + Math.sin(a) * 0.34, c[2] + s * 0.08]);
        }
        m.tubo(q, 0.13, col(VO), 0, 8);
        m.viga([c[0], c[1], c[2] - 0.05], [c[0], c[1], c[2] + s * 0.05], 0.40, 0.28, col(0x14181A), 0);
      });
      // los dientes: blancos y oscuros, y el labio de abajo con los suyos
      [-1, 1].forEach(function (s) {
        for (i = 0; i < 23; i++) {
          var x0 = 0.6 + i * 0.95,
            x1 = x0 + 0.86,
            y0 = caiB(x0) - 0.08,
            y1 = caiB(x1) - 0.08,
            l = (i % 2 ? 0.95 : 1.35) * (1 - 0.25 * suave(14, 22, x0)),
            a1 = [x0, y0, s * Z],
            b1 = [x1, y1, s * Z],
            c1 = [(x0 + x1) / 2, Math.min(y0, y1) - l, s * (Z - 0.05)],
            h = i % 2 ? VO : 0xFBF8F1;
          [0.09, -0.09].forEach(function (d) {
            triN(m, [a1, b1, c1].map(function (q) {
              return [q[0], q[1], q[2] + d];
            }), [0, 0, d > 0 ? 1 : -1], col(h));
          });
          [[a1, c1], [b1, c1]].forEach(function (e, w) {
            plano(m, [e[0][0], e[0][1], e[0][2] - 0.09], [e[1][0], e[1][1], e[1][2] - 0.09], [e[1][0], e[1][1], e[1][2] + 0.09], [e[0][0], e[0][1], e[0][2] + 0.09], norma([w ? 0.8 : -0.8, -0.5, 0]), tono(h, 0.8), 0);
          });
        }
      });
      // las crestas del lomo, triangulares, con el relleno de color
      for (i = 0; i < 5; i++) {
        x = 13.2 + i * 3.0;
        var hh = [1.5, 2.1, 2.6, 2.3, 1.7][i],
          w = 1.45,
          yb = caiA(x) + 0.15;
        [-1, 1].forEach(function (s) {
          var a = [x - w, caiA(x - w) + 0.1, s * Z * 0.75],
            b = [x + w, caiA(x + w) + 0.1, s * Z * 0.75],
            c = [x + 0.25, yb + hh, s * Z * 0.35];
          m.tubo([a, c, b], 0.17, col(VO), 0, 6);
          triN(m, [a, b, c], norma([0, 0.5, s]), col([0x2FA39A, 0xF08A3C, 0x1F8A5C, 0xE4572E, 0x2FA39A][i]));
        });
        m.tubo([[x + 0.25, yb + hh, -Z * 0.35], [x + 0.25, yb + hh, Z * 0.35]], 0.17, col(VO), 0, 6);
      }
      // las patas: pares de columnas en V
      [7, 13, 19, 25].forEach(function (x) {
        [-1, 1].forEach(function (s) {
          m.viga([x - 0.9, 0, s * 1.9], [x, caiB(x) - 0.05, s * 2.3], 0.17, 0.17, col(VO), 0);
          m.viga([x + 0.9, 0, s * 1.9], [x, caiB(x) - 0.05, s * 2.3], 0.17, 0.17, col(VO), 0);
        });
      });
      return m.geo();
    }, M, {
      g: 'caiman',
      linea: 0.0011
    });
    pon(ob, id + 'ojo', function () {
      var L = [];
      [-1, 1].forEach(function (s) {
        var x = 20.4,
          y = caiA(20.4) - 1.0;
        L.push({
          geo: new (T3().SphereGeometry)(0.78, 36, 24),
          color: 0x3C5048,
          tipo: 0,
          p: [x, y, s * (Z - 0.18)],
          s: [1.25, 1.05, 0.62]
        }, {
          geo: new (T3().SphereGeometry)(0.56, 36, 24),
          color: 0xFFC800,
          tipo: 12,
          p: [x, y, s * (Z + 0.06)],
          s: [1, 1, 0.62]
        }, {
          geo: new (T3().SphereGeometry)(0.30, 24, 18),
          color: 0x14110F,
          tipo: 12,
          p: [x, y, s * (Z + 0.30)],
          s: [0.36, 1.35, 0.55]
        });
      });
      return C.juntar(L);
    }, M, {
      g: 'caimanOjo',
      linea: 0.0011
    });
    if (!o.solo) pon(ob, id + 'local', function () {
      var L = [caja(15, 3.3, 7.5, 0x3A3F44, 0, [18, 1.65, -6.6]), caja(14.4, 2.5, 0.12, 0x24323E, 13, [18, 1.6, -2.82]), caja(15.6, 0.25, 8.4, 0x4A4E52, 0, [18, 3.42, -6.6])],
        i;
      for (i = 0; i < 8; i++) L.push(caja(0.10, 2.6, 0.14, 0x5A6068, 3, [10.8 + i * 2.06, 1.6, -2.78]));
      return C.juntar(L);
    }, M, {
      g: 'caimanLocal',
      linea: 0.0011
    });
  };

  /* ============================================================
     LAS TERRAZAS: pergolas de liston, sombrillas, mesas, banderines, kioscos
     ============================================================ */
  G.pergola = function (ob, id, p, ry, w, d, h) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        c = 0x8A3A2C,
        i,
        n = Math.round(w / 0.42);
      for (i = 0; i <= n; i++) {
        var x = -w / 2 + i * w / n;
        m.viga([x, h + 0.12, -d / 2], [x, h + 0.12 + 0.35, d / 2], 0.035, 0.085, tono(c, 0.9 + 0.25 * azar(i)), 0);
      }
      [-0.42, 0, 0.42].forEach(function (k) {
        m.viga([-w / 2, h + 0.17 + k * 0.35, d * k], [w / 2, h + 0.17 + k * 0.35, d * k], 0.08, 0.10, tono(c, 0.8), 0, [0, 1, 0]);
      });
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) {
        var b = [q[0] * w * 0.30, 0, q[1] * d * 0.24];
        [-1, 1].forEach(function (s) {
          m.viga(b, [b[0] + s * w * 0.13, h + 0.10 + q[1] * 0.12, q[1] * d * 0.40], 0.055, 0.055, tono(c, 0.75), 0);
        });
      });
      return m.geo();
    }, C.Mt(p, ry || 0), {
      linea: 0.0011
    });
  };
  G.sombrilla = function (ob, id, p, a, b, k) {
    pon(ob, id, function () {
      var n = 8,
        m = new C.Malla(),
        i,
        j;
      for (i = 0; i < n; i++) {
        var c = i % 2 ? a : b;
        lamina(m, 7, 8, function (u, v) {
          var an = (i + u) / n * 6.2832,
            r = 1.42 * v,
            f = 1 - 0.07 * Math.sin(u * 3.1416) * v;
          return [Math.cos(an) * r * f, 2.62 - 0.52 * Math.pow(v, 1.25) + 0.03 * Math.sin(u * 3.14) * v, Math.sin(an) * r * f];
        }, c, 2, 0.012);
      }
      var L = [{
        geo: m.geo(),
        propio: true
      }, cil(0.022, 0.022, 2.6, BL, 3, [0, 1.35, 0], null, 12), bola(0.04, BL, 0, [0, 2.67, 0]), cil(0.30, 0.34, 0.09, 0x4A4E52, 0, [0, 0.045, 0], null, 28)];
      return C.juntar(L);
    }, C.Mt(p, 14, k || 1), {
      g: 'somb' + a + '-' + b,
      linea: 0.0011
    });
  };
  // la mesa redonda de metal y sus sillas; H es la altura de la tapa
  G.HMESA = 0.735;
  G.mesa = function (ob, id, p, c, sillas) {
    pon(ob, id, function () {
      var L = [cil(0.42, 0.42, 0.025, c || AM, 12, [0, 0.722, 0], null, 48), cil(0.425, 0.425, 0.014, NE, 3, [0, 0.703, 0], null, 48), cil(0.03, 0.03, 0.70, NE, 3, [0, 0.35, 0], null, 14), cil(0.26, 0.28, 0.025, NE, 3, [0, 0.013, 0], null, 36)];
      return C.juntar(L);
    }, C.Mt(p, 0), {
      g: 'mesa' + c,
      linea: 0.0011
    });
    (sillas || []).forEach(function (q, i) {
      G.silla(ob, id + 's' + i, [p[0] + q[0], p[1], p[2] + q[1]], q[2], q[3]);
    });
  };
  // la silla: el asiento a 0.45, el respaldo hacia -z local
  G.silla = function (ob, id, p, ry, c) {
    pon(ob, id, function () {
      var L = [blando([0, 0.435, 0], [0.205, 0.016, 0.205], 0.014, c || RO, 12, 0.014)],
        i;
      [-1, 1].forEach(function (x) {
        [-1, 1].forEach(function (z) {
          L.push(cil(0.012, 0.012, 0.44, NE, 3, [x * 0.19, 0.215, z * 0.185], [z * -4, 0, x * 4], 10));
        });
        L.push(cil(0.012, 0.012, 0.44, NE, 3, [x * 0.185, 0.64, -0.215], [-7, 0, 0], 10));
      });
      for (i = 0; i < 3; i++) L.push(caja(0.37, 0.055, 0.012, c || RO, 12, [0, 0.62 + i * 0.095, -0.207 - i * 0.012], [-7, 0, 0]));
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'silla' + c,
      linea: 0.0011
    });
  };
  // el kiosco: mostrador, techo de liston y el cartel de colores
  G.kiosco = function (ob, id, p, ry, txt, c) {
    pon(ob, id, function () {
      var L = [caja(3.0, 1.05, 0.55, c, 0, [0, 0.525, 0.75]), caja(3.16, 0.06, 0.75, 0xC49360, 0, [0, 1.08, 0.75]), caja(3.0, 2.6, 0.12, 0xE6DCC8, 0, [0, 1.3, -1.0]), caja(0.12, 2.6, 1.8, 0xE6DCC8, 0, [-1.5, 1.3, -0.1]), caja(0.12, 2.6, 1.8, 0xE6DCC8, 0, [1.5, 1.3, -0.1]), caja(3.6, 0.10, 2.9, 0x8A3A2C, 0, [0, 2.68, 0.2], [5, 0, 0])],
        i,
        j;
      for (i = 0; i < 9; i++) L.push(caja(0.36, 0.34, 0.03, i % 2 ? c : BL, 2, [-1.44 + i * 0.36, 2.42, 1.62], [12, 0, 0]));
      for (j = 0; j < 2; j++) {
        L.push(caja(2.6, 0.04, 0.26, 0x9A7044, 0, [0, 1.45 + j * 0.42, -0.82]));
        for (i = 0; i < 9; i++) L.push(cil(0.045, 0.05, 0.22, [0xE07A2B, 0x6BA436, 0xFFC800, 0xD9362B, 0x59A8C8][(i + j * 2) % 5], 12, [-1.1 + i * 0.275, 1.58 + j * 0.42, -0.82], null, 14));
      }
      for (i = 0; i < 5; i++) L.push(P.bola(0.09, [0xE07A2B, 0xFFC800, 0x6BA436][i % 3], 0, [1.02 + 0.14 * (i % 3), 1.19 + 0.10 * Math.floor(i / 3), 0.72 + 0.07 * (i % 2)]));
      L.push(cil(0.10, 0.09, 0.28, 0xDDEBF0, 14, [-0.95, 1.25, 0.75], null, 24), cil(0.085, 0.08, 0.20, 0xF2C84A, 12, [-0.95, 1.22, 0.75], null, 24));
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'kio' + c,
      linea: 0.0012
    });
    var S = C.senal('kio' + txt, [[txt, 0.52, '#FFFFFF', '', 0.5]], 2.5, 0.56, {
        y: 0,
        postes: 0,
        fondo: '#' + ('000000' + c.toString(16)).slice(-6),
        borde: '#FFFFFF'
      }),
      M = C.Mt(p, ry || 0).multiply(C.Mt([0, 2.86, 1.35], 0));
    ob.push({
      id: id + 'l',
      geo: S.geo,
      M: M,
      cartel: S.cartel,
      cartelA: S.cartelA,
      linea: 0.0014
    });
  };

  /* ---------------- lo que se come y se toma (la base en el origen) ---------------- */
  // la limonada de coco: vaso alto, nivel 0..1, con su pitillo y su rodaja
  G.limonada = function (ob, id, M, nivel) {
    nivel = nivel == null ? 1 : nivel;
    if (nivel > 0.03) pon(ob, id + 'l', function () {
      return C.juntar([cil(0.0365, 0.030, 1, 0xF3F6E4, 12, [0, 0.5, 0], null, 32)]);
    }, M.clone().multiply(C.Mt([0, 0.008, 0], 0, [1, 0.140 * nivel, 1])), {
      g: 'limL',
      linea: 0
    });
    pon(ob, id + 'p', function () {
      return C.juntar([cil(0.0048, 0.0048, 0.235, RO, 0, [0.008, 0.130, 0], [0, 0, -7], 12), {
        geo: new (T3().CylinderGeometry)(0.026, 0.026, 0.006, 28),
        color: 0x9CCB4A,
        tipo: 12,
        p: [-0.036, 0.158, 0],
        r: [90, 0, 0]
      }, {
        geo: new (T3().CylinderGeometry)(0.021, 0.021, 0.007, 28),
        color: 0xE4F2B4,
        tipo: 12,
        p: [-0.036, 0.158, 0],
        r: [90, 0, 0]
      }]);
    }, M, {
      g: 'limP',
      linea: 0.0009
    });
    pon(ob, id, function () {
      return C.juntar([torno([[0, 0], [0.033, 0], [0.035, 0.005], [0.043, 0.165], [0.0412, 0.165], [0.0335, 0.010], [0, 0.009]], 0xE4F0F2, 14)]);
    }, M, {
      g: 'limV',
      linea: 0,
      sombra: false
    });
  };
  // la arepa de huevo: el disco dorado, abierto en una mordida (m 0..1) por +x
  G.arepa = function (ob, id, M, m) {
    m = Math.round((m || 0) * 3);
    pon(ob, id, function () {
      var a = new C.Malla(),
        n = 56,
        i,
        j,
        rr = function (an) {
          var r = 0.062 * (1 + 0.02 * Math.sin(an * 5) + 0.015 * Math.sin(an * 9 + 1));
          if (m) {
            var b = Math.abs(Math.atan2(Math.sin(an), Math.cos(an)));
            r *= 1 - (0.20 + 0.16 * m) * suave(0.35 + 0.22 * m, 0.08, b) * (1 + 0.08 * Math.sin(an * 22));
          }
          return r;
        };
      [1, -1].forEach(function (s) {
        var ant = null;
        for (i = 0; i <= 8; i++) {
          var u = i / 8,
            f = [];
          for (j = 0; j < n; j++) {
            var an = j / n * 6.2832,
              r = rr(an) * u,
              y = s * 0.0105 * Math.pow(1 - Math.pow(u, 4), 0.5);
            f.push(a.v([Math.cos(an) * r, y + 0.0016 * C.fbm(Math.cos(an) * u * 9 + 5, Math.sin(an) * u * 9, 2), Math.sin(an) * r], norma([Math.cos(an) * u * u * 0.8, s, Math.sin(an) * u * u * 0.8]), col(u > 0.93 && m && Math.abs(Math.atan2(Math.sin(an), Math.cos(an))) < 0.55 ? 0xFFD860 : [0xE2A23C, 0xD9952F, 0xEBB04E][Math.floor(3 * azar(i * 5 + j * 3))]), 12));
          }
          if (ant) for (j = 0; j < n; j++) s > 0 ? a.cuad(ant[j], ant[(j + 1) % n], f[(j + 1) % n], f[j]) : a.cuad(ant[j], f[j], f[(j + 1) % n], ant[(j + 1) % n]);
          ant = f;
        }
      });
      return a.geo();
    }, M, {
      g: 'arepa' + m,
      linea: 0.0009
    });
  };
  // la mojarra frita con patacones, arroz con coco y ensalada, en su plato ovalado
  G.pescado = function (ob, id, M) {
    pon(ob, id, function () {
      var L = [{
          geo: new (T3().CylinderGeometry)(0.20, 0.17, 0.016, 48),
          color: BL,
          tipo: 12,
          p: [0, 0.008, 0],
          s: [1.15, 1, 0.80]
        }, {
          prims: [prim.elip([-0.02, 0.040, 0.015], [0.125, 0.026, 0.052], 'libre', 0.02), prim.cono([0.09, 0.038, 0.015], [0.155, 0.040, 0.055], 0.016, 0.010, 'libre', 0.02), prim.cono([0.09, 0.038, 0.015], [0.155, 0.040, -0.025], 0.016, 0.010, 'libre', 0.02), prim.cono([-0.03, 0.056, 0.0], [0.03, 0.058, -0.028], 0.010, 0.006, 'libre', 0.01)],
          color: function (x, y, z) {
            return Math.abs((x * 30 + z * 9) % 1) < 0.18 ? 0x7A4418 : 0xC07A2C;
          },
          tipo: 12,
          res: 0.006
        }, bola(0.008, BL, 12, [-0.115, 0.054, 0.032]), bola(0.0042, NE, 12, [-0.119, 0.060, 0.036])],
        i;
      for (i = 0; i < 4; i++) L.push(cil(0.034, 0.034, 0.013, 0xE8B84A, 0, [0.02 + i * 0.045, 0.026 + 0.008 * (i % 2), -0.085 + 0.012 * (i % 2)], [12 * (i % 2 ? 1 : -1), i * 40, 8], 22));
      L.push({
        geo: new (T3().SphereGeometry)(0.045, 24, 14),
        color: 0xC9A070,
        tipo: 0,
        p: [-0.105, 0.018, -0.068],
        s: [1, 0.75, 1]
      });
      for (i = 0; i < 7; i++) L.push(bola(0.016, [0x6BA436, 0xD9362B, 0x8CC04A][i % 3], 12, [-0.03 + 0.04 * azar(i * 3), 0.028 + 0.012 * azar(i), -0.075 - 0.03 * azar(i * 7)], [1, 0.6, 0.8]));
      L.push({
        geo: new (T3().CylinderGeometry)(0.018, 0.018, 0.008, 20),
        color: 0x9CCB4A,
        tipo: 12,
        p: [0.06, 0.066, 0.02],
        r: [20, 0, 10]
      });
      return C.juntar(L);
    }, M, {
      g: 'pescado',
      linea: 0.0009
    });
  };
  G.coctel = function (ob, id, M, c) {
    pon(ob, id, function () {
      return C.juntar([torno([[0, 0], [0.036, 0], [0.034, 0.004], [0.005, 0.010], [0.0045, 0.075], [0.012, 0.085], [0.040, 0.125], [0.043, 0.165], [0.0415, 0.165], [0.0385, 0.127], [0.010, 0.090], [0, 0.088]], 0xE4F0F2, 14), cil(0.0385, 0.008, 0.058, c || 0xF08A3C, 7, [0, 0.119, 0], null, 30), {
        geo: new (T3().CylinderGeometry)(0.022, 0.022, 0.005, 24),
        color: 0xF2A03A,
        tipo: 12,
        p: [0.040, 0.165, 0],
        r: [90, 0, 0]
      }, cil(0.003, 0.003, 0.13, BL, 0, [-0.012, 0.18, 0], [0, 0, 14], 8)]);
    }, M, {
      g: 'coctel' + c,
      linea: 0.0009
    });
  };

  /* ---------------- la cultura: el sombrero vueltiao y el tambor alegre ---------------- */
  // el sombrero, para poner en la cabeza: su origen es el borde de abajo de la copa
  G.vueltiao = function (ob, id, M) {
    pon(ob, id, function () {
      var Q = [[0.108, 0], [0.145, -0.010], [0.190, -0.008], [0.232, 0.014], [0.236, 0.018], [0.232, 0.021], [0.190, 0.000], [0.145, 0.000], [0.113, 0.008], [0.110, 0.05], [0.100, 0.100], [0.082, 0.118], [0.050, 0.114], [0, 0.106]],
        R = [],
        i,
        j;
      for (i = 0; i < Q.length - 1; i++) for (j = 0; j < 9; j++) R.push([lerp(Q[i][0], Q[i + 1][0], j / 9), lerp(Q[i][1], Q[i + 1][1], j / 9)]);
      R.push(Q[Q.length - 1]);
      var f = function (x, y, z) {
        var r = Math.sqrt(x * x + z * z),
          a = Math.atan2(z, x),
          ala = r > 0.116 && y < 0.03,
          s = ala ? (r - 0.116) / 0.0125 : (y - 0.010) / 0.0125,
          k = Math.floor(s),
          n = ala ? 26 : 16,
          w = Math.abs(((a * n / 3.1416 + k) % 2 + 2) % 2 - 1);
        return k % 4 === 1 || k % 4 === 3 && w > 0.62 || k < 0 ? 0x2A211C : 0xF0E3C0;
      };
      return C.juntar([torno(R, f, 2, null, null, 160)]);
    }, M, {
      g: 'vueltiao',
      linea: 0.0011
    });
  };
  C.sombreroEn = function (F, o) {
    o = o || {};
    var p = C.pegado(F, 'cabeza', [0, o.y || 1.765, o.z == null ? -0.012 : o.z]),
      h = F.cabeza;
    return C.Me(p, h.X, h.Y, h.Z).multiply(C.Mr([0, 0, 0], o.cab || -4, 0, o.ladea || 0));
  };
  G.tambor = function (ob, id, M) {
    pon(ob, id, function () {
      var L = [torno([[0.135, 0], [0.150, 0.03], [0.185, 0.50], [0.175, 0.56], [0, 0.56]], RO, 12, null, null, 40), torno([[0.188, 0.548], [0.192, 0.556], [0.182, 0.572], [0, 0.574]], 0xF0E4C8, 0, null, null, 40), torno([[0.182, 0.50], [0.196, 0.505], [0.196, 0.520], [0.184, 0.525]], 0x5A3E2A, 0, null, null, 40)],
        m = new C.Malla(),
        i;
      for (i = 0; i < 12; i++) {
        var a = i / 12 * 6.2832,
          b = a + 0.26;
        m.tubo([[Math.cos(a) * 0.194, 0.512, Math.sin(a) * 0.194], [Math.cos(b) * 0.160, 0.12, Math.sin(b) * 0.160]], 0.006, col(0xF0E4C8), 0, 5);
        m.tubo([[Math.cos(a) * 0.194, 0.512, Math.sin(a) * 0.194], [Math.cos(a - 0.26) * 0.160, 0.12, Math.sin(a - 0.26) * 0.160]], 0.006, col(0xF0E4C8), 0, 5);
      }
      L.push({
        geo: m.geo(),
        propio: true
      }, {
        geo: new (T3().TorusGeometry)(0.160, 0.012, 8, 40),
        color: AM,
        tipo: 0,
        p: [0, 0.12, 0],
        r: [90, 0, 0]
      });
      return C.juntar(L);
    }, M, {
      g: 'tambor',
      linea: 0.0011
    });
  };

  // la iguana, mirando a +x; la panza en y = 0
  G.iguana = function (ob, id, M) {
    pon(ob, id, function () {
      var V1 = 0x6E9A3C,
        f = function (x, y, z) {
          var b = Math.abs((x * 7.5 % 1 + 1) % 1 - 0.5);
          return x < -0.16 && b < 0.20 ? 0x3E4A2A : y < 0.035 ? 0xA8BE6A : C.fbm(x * 30, z * 30 + y * 20, 2) > 0.56 ? 0x86B04C : V1;
        },
        R = [el([0, 0.052, 0], [0.155, 0.048, 0.056], 0.03), co([0.10, 0.062, 0], [0.185, 0.095, 0], 0.040, 0.034, 0.03), el([0.235, 0.112, 0], [0.058, 0.032, 0.031], 0.02), co([0.25, 0.104, 0], [0.292, 0.100, 0], 0.022, 0.013, 0.015), el([0.205, 0.066, 0], [0.026, 0.036, 0.008], 0.012)],
        T = [[-0.12, 0.050, 0], [-0.24, 0.036, 0.02], [-0.38, 0.022, 0.07], [-0.52, 0.014, 0.10], [-0.66, 0.010, 0.08], [-0.78, 0.008, 0.02]],
        i;
      for (i = 0; i < 5; i++) R.push(co(T[i], T[i + 1], [0.040, 0.029, 0.021, 0.014, 0.009][i], [0.029, 0.021, 0.014, 0.009, 0.004][i], 0.01));
      [-1, 1].forEach(function (s) {
        R.push(co([0.095, 0.050, s * 0.035], [0.075, 0.052, s * 0.100], 0.018, 0.013, 0.02), co([0.075, 0.052, s * 0.100], [0.125, 0.010, s * 0.115], 0.012, 0.009, 0.01), co([-0.09, 0.050, s * 0.035], [-0.045, 0.062, s * 0.110], 0.023, 0.016, 0.02), co([-0.045, 0.062, s * 0.110], [-0.115, 0.010, s * 0.125], 0.014, 0.010, 0.01));
        [-0.3, 0, 0.3].forEach(function (d) {
          R.push(co([0.125, 0.008, s * 0.115], [0.160, 0.005, s * 0.115 + d * 0.06], 0.0055, 0.003, 0.004), co([-0.115, 0.008, s * 0.125], [-0.070, 0.005, s * 0.130 + d * 0.06], 0.0055, 0.003, 0.004));
        });
      });
      var m = new C.Malla();
      for (i = 0; i < 30; i++) {
        var x = 0.215 - i * 0.017,
          y = x > 0.10 ? 0.095 + (x - 0.10) * 0.42 : 0.098 - Math.pow((x - 0.03) / 0.33, 2) * 0.045,
          h = 0.034 * Math.pow(Math.sin((i + 2) / 33 * 3.1416), 0.7),
          v = [[x + 0.010, y - 0.008, 0.002], [x - 0.012, y - 0.010, 0.002], [x - 0.016, y + h, 0]];
        [1, -1].forEach(function (s) {
          triN(m, v.map(function (p) {
            return [p[0], p[1], p[2] * s];
          }), norma([0, 0.2, s]), col(0x9AB85A));
        });
      }
      return C.juntar([{
        prims: R,
        color: f,
        tipo: 0,
        res: 0.0065
      }, {
        geo: m.geo(),
        propio: true
      }, bola(0.0085, 0xE8A020, 12, [0.245, 0.126, 0.026]), bola(0.0085, 0xE8A020, 12, [0.245, 0.126, -0.026]), bola(0.0046, 0x14110F, 12, [0.247, 0.127, 0.0318]), bola(0.0046, 0x14110F, 12, [0.247, 0.127, -0.0318]), bola(0.010, 0xB8CC80, 0, [0.200, 0.092, 0.030], [1, 1, 0.4]), bola(0.010, 0xB8CC80, 0, [0.200, 0.092, -0.030], [1, 1, 0.4])]);
    }, M, {
      g: 'iguana',
      linea: 0.0009
    });
  };
  // el coco con su pitillo; el origen es el centro de la base
  G.coco = function (ob, id, M) {
    pon(ob, id, function () {
      return C.juntar([torno([[0, 0], [0.040, 0.002], [0.070, 0.030], [0.078, 0.070], [0.070, 0.110], [0.050, 0.136], [0.036, 0.140], [0.034, 0.128], [0, 0.126]], 0x6FA23C, 0, null, null, 40), cil(0.036, 0.036, 0.004, 0xFBF7EC, 0, [0, 0.139, 0], null, 30), cil(0.020, 0.020, 0.006, 0xE8E2D0, 0, [0, 0.140, 0], null, 24), cil(0.0050, 0.0050, 0.17, RO, 0, [0.012, 0.195, 0], [0, 0, -10], 12)]);
    }, M, {
      g: 'coco',
      linea: 0.0010
    });
  };

  /* ---------------- la cancha y el parque ---------------- */
  G.cancha = function (ob, o) {
    pon(ob, 'ca-piso', function () {
      var L = [caja(24, 0.06, 36, 0x2E8F5E, 0, [0, -0.032, 0]), caja(15, 0.064, 28, 0x2F6FC0, 0, [0, -0.031, 0])],
        b = BL,
        l = function (w, d, x, z) {
          L.push(caja(w, 0.066, d, b, 0, [x, -0.030, z]));
        };
      l(0.08, 28, 7.46, 0);
      l(0.08, 28, -7.46, 0);
      l(15, 0.08, 0, 13.96);
      l(15, 0.08, 0, -13.96);
      l(15, 0.08, 0, 0);
      [-1, 1].forEach(function (s) {
        L.push(caja(4.9, 0.0655, 5.8, 0xE07A2B, 0, [0, -0.0305, s * 11.06]));
        l(0.07, 5.8, 2.45, s * 11.06);
        l(0.07, 5.8, -2.45, s * 11.06);
        l(4.9, 0.07, 0, s * 8.16);
      });
      [[0, 0], [0, 8.16], [0, -8.16]].forEach(function (q) {
        L.push({
          geo: new (T3().TorusGeometry)(1.8, 0.04, 4, 64),
          color: b,
          tipo: 0,
          p: [q[0], 0.0, q[1]],
          r: [90, 0, 0],
          s: [1, 1, 0.1]
        });
      });
      return C.juntar(L);
    }, null, {
      linea: 0
    });
    pon(ob, 'ca-aros', function () {
      var L = [];
      [-1, 1].forEach(function (s) {
        L.push(cil(0.11, 0.13, 3.6, AZ, 0, [0, 1.8, s * 15.0], null, 20), caja(0.14, 0.14, 1.6, AZ, 0, [0, 3.45, s * 14.3]), caja(1.8, 1.05, 0.05, BL, 0, [0, 3.45, s * 13.5]), caja(0.62, 0.46, 0.052, RO, 0, [0, 3.28, s * 13.499]), caja(0.52, 0.36, 0.054, BL, 0, [0, 3.28, s * 13.498]), {
          geo: new (T3().TorusGeometry)(0.23, 0.014, 8, 36),
          color: 0xE4572E,
          tipo: 0,
          p: [0, 3.05, s * 13.20],
          r: [90, 0, 0]
        }, caja(0.08, 0.05, 0.10, 0xE4572E, 0, [0, 3.05, s * 13.44]));
      });
      var m = new C.Malla(),
        i,
        j;
      [-1, 1].forEach(function (s) {
        for (i = 0; i < 12; i++) [-1, 1].forEach(function (d) {
          var q = [];
          for (j = 0; j <= 4; j++) {
            var a = (i + d * j * 0.5) / 12 * 6.2832,
              r = lerp(0.23, 0.135, j / 4);
            q.push([Math.cos(a) * r, 3.05 - j * 0.10, s * 13.20 + Math.sin(a) * r]);
          }
          m.tubo(q, 0.0055, col(BL), 0, 4);
        });
      });
      L.push({
        geo: m.geo(),
        propio: true
      });
      return C.juntar(L);
    }, null, {
      linea: 0.0011
    });
    pon(ob, 'ca-malla', function () {
      var m = new C.Malla(),
        i,
        c = col(0x3A8A5A);
      [-12, 12].forEach(function (x) {
        for (i = 0; i <= 12; i++) m.tubo([[x, 0, -18 + i * 3], [x, 4, -18 + i * 3]], 0.04, c, 0, 6);
        [0.1, 2, 4].forEach(function (y) {
          m.tubo([[x, y, -18], [x, y, 18]], 0.025, c, 0, 5);
        });
        for (i = 0; i < 90; i++) {
          var z = -18 + i * 0.4;
          m.tubo([[x, 0, z], [x, 4, z + 4 > 18 ? 18 : z + 4]], 0.006, c, 0, 3);
          m.tubo([[x, 4, z], [x, 0, z + 4 > 18 ? 18 : z + 4]], 0.006, c, 0, 3);
        }
      });
      for (i = 0; i <= 8; i++) m.tubo([[-12 + i * 3, 0, -18], [-12 + i * 3, 4, -18]], 0.04, c, 0, 6);
      [0.1, 2, 4].forEach(function (y) {
        m.tubo([[-12, y, -18], [12, y, -18]], 0.025, c, 0, 5);
      });
      for (i = 0; i < 60; i++) {
        var x = -12 + i * 0.4;
        m.tubo([[x, 0, -18], [Math.min(12, x + 4), 4, -18]], 0.006, c, 0, 3);
        m.tubo([[x, 4, -18], [Math.min(12, x + 4), 0, -18]], 0.006, c, 0, 3);
      }
      return m.geo();
    }, null, L0);
  };
  G.balon = function (ob, id, M) {
    pon(ob, id, function () {
      var L = [bola(0.12, 0xE07A2B, 0)];
      [[90, 0, 0], [0, 0, 0], [0, 90, 0]].forEach(function (r) {
        L.push({
          geo: new (T3().TorusGeometry)(0.1195, 0.0028, 6, 48),
          color: NE,
          tipo: 0,
          r: r
        });
      });
      return C.juntar(L);
    }, M, {
      g: 'balon',
      linea: 0.0011
    });
  };
  // el tobogan: la chapa va de [0, 2.0, 0] a [0, 0.35, 3.5]; C.TOBO(u) da el punto
  C.TOBO = function (u) {
    var k = clamp(u, 0, 1.4),
      z = 3.6 * Math.min(k, 1),
      y = 2.0 - 1.72 * suave(-0.10, 1.05, Math.min(k, 1)) - 0.0;
    return [0, y, z + (k > 1 ? (k - 1) * 3.6 : 0)];
  };
  G.parque = function (ob) {
    pon(ob, 'pq-piso', function () {
      var L = [cil(9, 9, 0.05, 0xE07A2B, 0, [0, -0.02, 1], null, 72), cil(6.6, 6.6, 0.052, 0xF2B84A, 0, [0, -0.018, 1], null, 72), cil(3.6, 3.6, 0.054, 0x2FA39A, 0, [0, -0.016, 1], null, 72)];
      return C.juntar(L);
    }, null, {
      linea: 0
    });
    pon(ob, 'pq-tobo', function () {
      var m = new C.Malla();
      lamina(m, 12, 40, function (u, v) {
        var q = C.TOBO(v),
          s = (u - 0.5) * 2;
        return [s * 0.36, q[1] + 0.20 * Math.pow(Math.abs(s), 5), q[2]];
      }, AM, 12, 0.03);
      var L = [{
          geo: m.geo(),
          propio: true
        }, caja(1.3, 0.08, 1.3, 0x3F7FA8, 0, [0, 1.93, -0.66]), caja(0.30, 0.30, 0.10, RO, 0, [0, 0.13, 3.42])],
        i;
      [-1, 1].forEach(function (x) {
        [-0.10, -1.25].forEach(function (z) {
          L.push(cil(0.05, 0.05, 3.4, RO, 0, [x * 0.62, 1.7, z], null, 14));
        });
        L.push(caja(0.05, 0.75, 1.1, 0x14905F, 0, [x * 0.62, 2.40, -0.67]));
        L.push(cil(0.02, 0.02, 2.1, BL, 3, [x * 0.30, 0.98, -1.55], [-14, 0, 0], 10));
      });
      for (i = 0; i < 6; i++) L.push(cil(0.018, 0.018, 0.6, BL, 3, [0, 0.28 + i * 0.30, -1.74 + i * 0.078], [0, 0, 90], 10));
      L.push({
        geo: new (T3().ConeGeometry)(1.15, 0.9, 4),
        color: 0xD9362B,
        tipo: 0,
        p: [0, 3.82, -0.67],
        r: [0, 45, 0]
      });
      return C.juntar(L);
    }, null, {
      linea: 0.0012
    });
    pon(ob, 'pq-mas', function () {
      var m = new C.Malla(),
        i,
        c = [0x2B4FA0, 0xD9362B, 0x14905F];
      [[-5.2, -2], [5.6, 0.5]].forEach(function (q, k) {
        [-1.6, 1.6].forEach(function (d) {
          [-1, 1].forEach(function (s) {
            m.tubo([[q[0] + d, 0, q[1] + s * 0.9], [q[0] + d, 2.5, q[1]]], 0.05, col(c[k]), 0, 8);
          });
        });
        m.tubo([[q[0] - 1.7, 2.5, q[1]], [q[0] + 1.7, 2.5, q[1]]], 0.055, col(c[k]), 0, 8);
        [-0.7, 0.7].forEach(function (d) {
          [-0.2, 0.2].forEach(function (e) {
            m.tubo([[q[0] + d + e, 2.5, q[1]], [q[0] + d + e, 0.5, q[1] + 0.25]], 0.012, col(AC), 3, 5);
          });
          m.viga([q[0] + d - 0.24, 0.48, q[1] + 0.25], [q[0] + d + 0.24, 0.48, q[1] + 0.25], 0.11, 0.02, col(AM), 0, [0, 1, 0]);
        });
      });
      for (i = 0; i < 7; i++) {
        var a = i / 7 * 6.2832;
        m.tubo([[2.8 + Math.cos(a) * 1.0, 0.45, -4.2 + Math.sin(a) * 1.0], [2.8, 0.42, -4.2]], 0.03, col(c[i % 3]), 0, 6);
      }
      m.tubo([[2.8, 0, -4.2], [2.8, 0.9, -4.2]], 0.05, col(RO), 0, 8);
      return m.geo();
    }, null, {
      linea: 0.0011
    });
  };

  /* ---------------- el centro de eventos Puerta de Oro: la cubierta plegada y el frente de vidrio ---------------- */
  G.puertaOro = function (ob, id, p, ry, k) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        n = 12,
        W = 62,
        D = 30;
      m.viga([0, 5.2, -D / 2], [0, 5.2, D / 2 - 1], W / 2 - 1.5, 5.2, col(0xE8E4DA), 0);
      m.viga([0, 4.2, D / 2 - 1.2], [0, 4.2, D / 2 - 0.9], W / 2 - 2.5, 4.0, col(0x2C4A60), 13, [0, 1, 0]);
      for (i = 0; i <= 24; i++) {
        var x = -W / 2 + 2.5 + i * (W - 5) / 24;
        m.viga([x, 0.2, D / 2 - 0.85], [x, 8.3, D / 2 - 0.85], 0.07, 0.09, col(0xD8D4CC), 3, [0, 0, 1]);
      }
      for (i = 0; i < n; i++) {
        var x0 = -W / 2 + i * W / n,
          x1 = x0 + W / n / 2,
          x2 = x0 + W / n,
          h = 10.6 + 3.2 * Math.sin(i / (n - 1) * 3.14),
          g = 0xD9A53A;
        [[x0, x1, 9.4, h, -1], [x1, x2, h, 9.4, 1]].forEach(function (q) {
          var no = norma([q[4] * (h - 9.4) / (W / n / 2), 1, 0]);
          plano(m, [q[0], q[2], -D / 2 - 2], [q[1], q[3], -D / 2 - 2], [q[1], q[3] + 0.8, D / 2 + 5], [q[0], q[2] + 0.8, D / 2 + 5], no, tono(g, q[4] < 0 ? 1.0 : 0.82), 12);
          plano(m, [q[0], q[2] - 0.35, -D / 2 - 2], [q[0], q[2] + 0.45, D / 2 + 5], [q[1], q[3] + 0.45, D / 2 + 5], [q[1], q[3] - 0.35, -D / 2 - 2], mul(no, -1), tono(0xB98A3A, 0.7), 0);
          plano(m, [q[0], q[2] + 0.8, D / 2 + 5], [q[1], q[3] + 0.8, D / 2 + 5], [q[1], q[3] + 0.45, D / 2 + 5], [q[0], q[2] + 0.45, D / 2 + 5], [0, 0, 1], col(0xF2D27A), 0);
        });
      }
      for (i = 0; i < 7; i++) {
        x = -W / 2 + 4 + i * (W - 8) / 6;
        m.viga([x - 1.2, 0, D / 2 + 3], [x, 9.6, D / 2 + 3], 0.22, 0.22, col(0xF4F1EA), 0);
        m.viga([x + 1.2, 0, D / 2 + 3], [x, 9.6, D / 2 + 3], 0.22, 0.22, col(0xF4F1EA), 0);
      }
      return m.geo();
    }, C.Mt(p, ry || 0, k || 1), {
      linea: 0.0012
    });
    var S = C.senal('puertaOro', [['PUERTA DE ORO', 0.56, '#FFFFFF', '', 0.5]], 17, 1.9, {
      y: 0,
      postes: 0,
      fondo: '#14110F',
      borde: null
    });
    ob.push({
      id: id + 'l',
      geo: S.geo,
      M: C.Mt(p, ry || 0, k || 1).multiply(C.Mt([0, 5.4, 18.4], 0)),
      cartel: S.cartel,
      cartelA: S.cartelA,
      linea: 0.0014
    });
  };
  // las letras grandes sobre el cesped
  G.letrero = function (ob, id, txt, p, ry, w, h, o) {
    o = Object.assign({
      fondo: '#14110F',
      color: '#FFD400',
      y: 0.45
    }, o || {});
    var S = C.senal(id + txt, [[txt, 0.70, o.color, '', 0.5]], w, h, {
      y: o.y,
      postes: o.postes == null ? 2 : o.postes,
      fondo: o.fondo,
      borde: o.borde || '#FFFFFF',
      r: 0.07
    });
    C.ponSenal(ob, id, S, p, ry, 1);
  };

  /* ============================================================
     LA MAQUETA DEL RECORRIDO: 5,5 km en 44 unidades. z: -22 Puerta de Oro .. +22 la Aleta. vueltas: [0..n] cuanto se corrio
     ============================================================ */
  G.maqueta = function (ob, t, o) {
    o = o || {};
    var E = 0.055;
    pon(ob, 'mq-base', function () {
      var m = new C.Malla(),
        up = [0, 1, 0],
        i,
        j;
      m.viga([3.4, -1.6, -31], [3.4, -1.6, 31], 18.9, 1.0, col(0x8A6A48), 0);
      m.viga([11.8, -0.32, -31], [11.8, -0.32, 31], 10.5, 0.30, col(0x8A6A48), 0);
      m.viga([0, -0.32, -31], [0, -0.32, 31], 1.75, 0.30, col(0x6E6258), 0);
      for (i = 0; i < 17; i++) for (j = 0; j < 31; j++) plano(m, [1.6 + i * 1.26, 0, -31 + j * 2], [1.6 + (i + 1) * 1.26, 0, -31 + j * 2], [1.6 + (i + 1) * 1.26, 0, -29 + j * 2], [1.6 + i * 1.26, 0, -29 + j * 2], up, tono(0x86B050, 0.90 + 0.2 * azar(i * 3 + j * 7)), 0);
      for (j = 0; j < 62; j++) plano(m, [-1.6, 0.01, -31 + j], [1.6, 0.01, -31 + j], [1.6, 0.01, -30 + j], [-1.6, 0.01, -30 + j], up, tono(0xE0D7C8, 0.95 + 0.08 * (j % 2)), 0);
      m.viga([-1.72, 0.05, -31], [-1.72, 0.05, 31], 0.10, 0.12, col(0xF4F1EA), 0);
      plano(m, [6.2, 0.012, -31], [8.2, 0.012, -31], [8.2, 0.012, 31], [6.2, 0.012, 31], up, col(0x5A5C62), 0);
      for (j = 0; j < 31; j++) plano(m, [7.15, 0.02, -31 + j * 2], [7.25, 0.02, -31 + j * 2], [7.25, 0.02, -30 + j * 2], [7.15, 0.02, -30 + j * 2], up, col(0xFFD25A), 0);
      for (i = 0; i < 150; i++) {
        var x = 2.3 + 3.2 * azar(i * 1.3),
          z = -30 + 60 * azar(i * 2.9);
        if (i > 70) x = 9 + 12 * azar(i * 1.3);
        C.bulto(m, [x, 0.12, z], 0.28 + 0.30 * azar(i * 4.1), i, tono([0x4E8A3A, 0x6BA446, 0x3E7432][i % 3], 1), 0, {
          d: 1,
          ru: 0.6,
          ey: 0.9
        });
      }
      for (i = 0; i < 46; i++) {
        x = 10 + 11.5 * azar(i * 5.3);
        z = -29 + 58 * azar(i * 3.7);
        var h = 0.7 + 2.6 * Math.pow(azar(i * 7.1), 1.6),
          w = 0.5 + 0.4 * azar(i * 2.2);
        m.viga([x, h / 2, z - w], [x, h / 2, z + w], w, h / 2, col([0xE6DCC8, 0xD8C8AE, 0xC79878, 0xA9B4C0][i % 4]), 0);
      }
      return m.geo();
    }, null, {
      linea: 0.0010
    });
    pon(ob, 'mq-agua', function () {
      var m = new C.Malla(),
        up = [0, 1, 0],
        i,
        j;
      for (i = 0; i < 11; i++) for (j = 0; j < 31; j++) plano(m, [-15 + i * 1.21, -0.42, -31 + j * 2], [-15 + (i + 1) * 1.21, -0.42, -31 + j * 2], [-15 + (i + 1) * 1.21, -0.42, -29 + j * 2], [-15 + i * 1.21, -0.42, -29 + j * 2], up, tono(0x4C8FA8, 0.92 + 0.16 * azar(i * 7 + j * 3)), 12);
      return m.geo();
    }, null, {
      linea: 0
    });
    if (!una_['aleta']) {
      var nada = [];
      G.aleta(nada, 'x', [0, 0, 0], 0, {
        solo: true
      });
      G.shakira(nada, 'x', [0, 0, 0]);
      G.sofia(nada, 'x', [0, 0, 0]);
      G.luna(nada, 'x', [0, 0, 0], 0, 0);
      G.caiman(nada, 'x', [0, 0, 0], 0, {
        solo: true
      });
      una_.aleta = 1;
    } // las piezas grandes se esculpen una vez y aqui van en chico
    G.puertaOro(ob, 'mq-po', [4.2, 0, -21.4], -90, 0.075);
    ob.pop();
    pon(ob, 'mq-al', null, C.Mt([0.4, 0, 23.4], 0, 0.17), {
      g: 'aleta',
      linea: 0.0010
    });
    if (!o.sinHitos) {
      pon(ob, 'mq-sh', null, C.Mt([2.9, 0, 5.5], -90, 1.05), {
        g: 'shakira',
        linea: 0.0009
      });
      pon(ob, 'mq-so', null, C.Mt([2.9, 0, -1.5], -90, 1.0), {
        g: 'sofia',
        linea: 0.0009
      });
      pon(ob, 'mq-ca', null, C.Mt([4.9, 0, -12.5], 90, 0.16), {
        g: 'caiman',
        linea: 0.0009
      });
    }
    if (!o.sinHitos) {
      var ML = C.Mt([5.0, 0, 13.5], -90, 0.088);
      pon(ob, 'mq-l1', null, ML, {
        g: 'lunaPie',
        linea: 0.0009
      });
      pon(ob, 'mq-l2', null, ML.clone().multiply(C.Mr([0, HL, 0], 0, 0, -6 * t)), {
        g: 'lunaRueda',
        linea: 0.0009
      });
    }
    // las lineas de lo corrido: cada tramo por su carril, amarillo la ida, rojo la vuelta
    var v = o.vueltas || 0,
      n = o.carriles || 1,
      i,
      d = n > 1 ? 2.3 / n : 0;
    for (i = 0; i < n; i++) {
      var k = clamp(v - i, 0, 1);
      if (k <= 0) break;
      var x = n > 1 ? -1.15 + d * (i + 0.5) : 0,
        w = n > 1 ? d * 0.33 : 0.22;
      pon(ob, 'mq-ln' + i, function () {
        return C.juntar([caja(1, 0.05, 1, i % 2 ? RO : AM, 7, [0, 0, 0.5])]);
      }, C.Mt([x, 0.07, i % 2 ? 22 - 44 * k : -22], 0, [w * 2, 1, 44 * k]), {
        g: 'mqLn' + i % 2,
        linea: 0
      });
    }
    if (v > 0) {
      i = Math.min(n - 1, Math.floor(v - 1e-6));
      k = clamp(v - i, 0, 1);
      x = n > 1 ? -1.15 + d * (i + 0.5) : 0;
      var z = i % 2 ? 22 - 44 * k : -22 + 44 * k,
        sa = 0.10 * Math.abs(Math.sin(t * 11));
      if (o.corredor !== false) pon(ob, 'mq-pin', function () {
        return C.juntar([torno([[0, 0], [0.10, 0.22], [0.42, 0.85], [0.47, 1.10], [0.40, 1.36], [0.22, 1.54], [0, 1.60]], RO, 12, null, null, 40), {
          geo: new (T3().SphereGeometry)(0.20, 24, 18),
          color: BL,
          tipo: 12,
          p: [0, 1.12, 0],
          s: [1, 1, 1]
        }, {
          geo: new (T3().TorusGeometry)(0.44, 0.05, 10, 40),
          color: BL,
          tipo: 12,
          p: [0, 1.10, 0],
          r: [90, 0, 0]
        }]);
      }, C.Mt([x, 0.10 + sa, z], 0, o.pin || 1), {
        linea: 0.0013
      });
      return [x, 0.10 + sa, z];
    }
  };
  C.SITIO.maqueta = {
    alto: function () {
      return -2.4;
    },
    centro: [0, 0],
    rumbo: 0,
    largo: [-10, 10],
    ancho: [-10, 10],
    paso: 3,
    lejos: 260,
    arena: 0xD8C8AE,
    arena2: 0xE6DCC8,
    ondas: 0,
    vuela: 0,
    suelo: 'pasto'
  };

  /* ============================================================
     EL MAPA DE COLOMBIA: 1 grado = 1 unidad; el norte hacia -z. Barranquilla en C.BAQ
     ============================================================ */
  var BORDE = [[-77.35, 8.67], [-76.9, 8.05], [-76.75, 8.6], [-76.4, 8.95], [-75.9, 9.45], [-75.6, 9.75], [-75.55, 10.4], [-75.2, 10.8], [-74.85, 11.1], [-74.3, 10.98], [-74.2, 11.32], [-73.5, 11.3], [-72.9, 11.55], [-72.2, 11.95], [-71.65, 12.45], [-71.15, 12.05], [-71.35, 11.72], [-71.95, 11.62], [-72.25, 11.1], [-72.9, 10.5], [-73.0, 9.8], [-73.35, 9.2], [-72.75, 9.1], [-72.4, 8.35], [-72.45, 7.45], [-71.9, 7.0], [-70.7, 7.08], [-70.1, 6.95], [-69.4, 6.1], [-67.5, 6.2], [-67.8, 5.3], [-67.85, 4.5], [-67.6, 3.7], [-67.3, 3.4], [-67.85, 2.8], [-67.2, 2.3], [-66.87, 1.25], [-67.1, 1.15], [-68.2, 1.98], [-69.85, 1.7], [-69.85, 1.08], [-69.2, 0.98], [-69.5, 0.72], [-70.05, 0.55], [-70.05, -0.15], [-69.45, -0.9], [-69.95, -4.2], [-70.35, -3.8], [-70.7, -3.78], [-70.05, -2.7], [-71.4, -2.35], [-72.9, -2.4], [-73.6, -1.35], [-74.3, -1.0], [-75.3, -0.12], [-76.3, 0.42], [-77.4, 0.4], [-78.1, 0.95], [-78.85, 1.4], [-78.6, 2.3], [-77.7, 2.6], [-77.15, 3.7], [-77.45, 4.2], [-77.35, 5.5], [-77.5, 6.5], [-77.9, 7.2], [-77.7, 7.6], [-77.25, 7.95]];
  var MAG = [[-76.6, 1.9], [-75.6, 2.5], [-75.3, 3.0], [-75.0, 4.0], [-74.8, 5.2], [-74.5, 6.1], [-74.0, 7.0], [-73.85, 7.9], [-74.3, 8.8], [-74.7, 9.4], [-74.9, 10.2], [-74.77, 11.02]];
  var mp = function (q) {
    return [q[0] + 73.5, -(q[1] - 5)];
  };
  C.BAQ = [mp([-74.80, 10.97])[0], 0.2, mp([-74.80, 10.97])[1]];
  C.magdalena = function (u) {
    var x = clamp(u, 0, 1) * (MAG.length - 1),
      i = Math.min(MAG.length - 2, Math.floor(x)),
      a = mp(MAG[i]),
      b = mp(MAG[i + 1]);
    return [lerp(a[0], b[0], x - i), 0.235, lerp(a[1], b[1], x - i)];
  };
  G.colombia = function (ob, u) {
    pon(ob, 'co-tierra', function () {
      var S = new (T3().Shape)(BORDE.map(function (q) {
          var p = mp(q);
          return new (T3().Vector2)(p[0], -p[1]);
        })),
        g = new (T3().ExtrudeGeometry)(S, {
          depth: 0.36,
          bevelEnabled: true,
          bevelThickness: 0.03,
          bevelSize: 0.03,
          bevelSegments: 2
        });
      g.rotateX(-Math.PI / 2);
      g.translate(0, -0.18, 0);
      return C.juntar([{
        geo: g,
        color: function (x, y, z) {
          return y < 0.10 ? 0xC9A46F : 0x8DB85A;
        },
        tipo: 0
      }]);
    }, null, {
      linea: 0.0013
    });
    pon(ob, 'co-montes', function () {
      var m = new C.Malla(),
        i,
        L = [[[-77.5, 1.2], [-76.6, 2.6], [-76.2, 4.0], [-75.9, 5.6], [-75.8, 7.2]], [[-76.4, 1.9], [-75.7, 3.2], [-75.4, 4.6], [-75.2, 6.0], [-74.6, 7.4]], [[-75.4, 2.0], [-74.4, 3.6], [-73.6, 5.0], [-72.7, 6.4], [-72.9, 7.6], [-73.1, 9.2]], [[-73.9, 10.7], [-73.5, 10.9]]];
      L.forEach(function (R, k) {
        var n = [26, 24, 34, 9][k];
        for (i = 0; i < n; i++) {
          var x = i / (n - 1) * (R.length - 1),
            j = Math.min(R.length - 2, Math.floor(x)),
            a = mp(R[j]),
            b = mp(R[j + 1]),
            s = k * 40 + i,
            r = 0.20 + 0.14 * azar(s),
            h = 0.26 + 0.42 * azar(s + 5),
            o = [lerp(a[0], b[0], x - j) + 0.16 * (azar(s + 1) - 0.5), 0.17, lerp(a[1], b[1], x - j) + 0.16 * (azar(s + 2) - 0.5)],
            n6 = 7,
            c6 = add(o, [0.05 * (azar(s + 7) - 0.5), h, 0.05 * (azar(s + 8) - 0.5)]),
            nieve = h > 0.54,
            w;
          for (w = 0; w < n6; w++) {
            var a0 = w / n6 * 6.2832 + s,
              a1 = (w + 1) / n6 * 6.2832 + s,
              r0 = r * (0.85 + 0.3 * azar(s + w)),
              r1 = r * (0.85 + 0.3 * azar(s + (w + 1) % n6)),
              p0 = add(o, [Math.cos(a0) * r0, 0, Math.sin(a0) * r0]),
              p1 = add(o, [Math.cos(a1) * r1, 0, Math.sin(a1) * r1]),
              am = (a0 + a1) / 2,
              nn = norma([Math.cos(am) * h, r, Math.sin(am) * h]),
              q0 = mez(p0, c6, 0.45),
              q1 = mez(p1, c6, 0.45),
              z0 = mez(p0, c6, 0.76),
              z1 = mez(p1, c6, 0.76),
              kk = 0.9 + 0.2 * azar(s + w * 3);
            plano(m, p0, p1, q1, q0, nn, tono(0x6E9A4A, kk), 0);
            plano(m, q0, q1, z1, z0, nn, tono(0xA08A66, kk), 0);
            triN(m, [z0, z1, c6], nn, tono(nieve ? 0xF4F1EA : 0xB09A74, nieve ? 1 : kk));
          }
        }
      });
      for (i = 0; i < 190; i++) {
        var q = mp([-75.5 + 7.8 * azar(i * 1.7), -3 + 6.0 * azar(i * 2.3)]),
          lo = q[0] - 73.5,
          la = 5 - q[1];
        if (la < -0.6 && lo < -73.2) continue;
        if (la > 1.2 && lo > -69.9 && la < 2.0) continue;
        if (lo > -70.2 && la < 1.4) continue;
        if (lo > -68.2) continue;
        C.bulto(m, [q[0], 0.23, q[1]], 0.10 + 0.07 * azar(i), i + 300, tono([0x3E7A34, 0x4E8A3C][i % 2], 1), 0, {
          d: 1,
          ru: 0.5,
          ey: 0.8
        });
      }
      return m.geo();
    }, null, {
      linea: 0.0009
    });
    pon(ob, 'co-rio', function () {
      var m = new C.Malla(),
        L = [];
      for (var i = 0; i <= 60; i++) L.push(C.magdalena(i / 60));
      m.tubo(L, function (u) {
        return 0.035 + 0.035 * u;
      }, col(0x2F8FD0), 12, 8);
      return m.geo();
    }, null, {
      linea: 0.0010
    });
  };
  C.SITIO.mapa = {
    alto: function () {
      return -3;
    },
    centro: [0, 0],
    rumbo: 0,
    largo: [-9, 9],
    ancho: [-9, 9],
    paso: 2,
    lejos: 400,
    arena: 0x0A3A50,
    arena2: 0x124E60,
    ondas: 0,
    vuela: 0,
    suelo: 'pasto',
    mar: {
      y: -0.12,
      olas: 0.05,
      color: 0x0E6A94,
      color2: 0x3FB8CE,
      playa: function () {
        return 0;
      },
      centro: [0, 0],
      largo: [-14, 14],
      ancho: [-14, 14],
      paso: 0.25,
      lejos: 900
    }
  };
})(window);
