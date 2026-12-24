/* GENERADO por compilar.js desde cine-quilla.jsx — no editar a mano. */
/* ============================================================
   CINE-QUILLA — lo que se corrigio del Malecon con las fotos de Victor (diciembre de 2026). Va despues de cine-malecon.js y cine-mando.js.
     G.puertaOro(ob, id, p, ry, k)          el centro de eventos: la caja negra que vuela, las columnas blancas, la cubierta verde
     G.rompoy(ob, id, p, ry, { noche })     la glorieta de la Aleta: plaza, anillos de cesped y bancas, sectores, jardin y la via
     G.comedor(ob, t)                       el Caiman del Rio por dentro: techo de bambu, lamparas de mimbre, caimanes con alas
     G.sombrillaC(ob, id, p, c)             la sombrilla cerrada     G.banca(...)  G.mesaAlta(...)
     modelos: C.cumbiero(o)  C.marimonda(o)   instrumentos: G.tambora  G.guache  (el tambor alegre y el sombrero: cine-malecon)
   Los nombres de los puestos son genericos: no se copia el de ningun negocio.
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
    G = C.G,
    q0 = K.prim,
    H = K.taller;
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
    VE = 0x14905F;
  var col = function (h) {
      return C.colorL(h);
    },
    tono = function (h, k) {
      return C.tonoL(h, k);
    };
  function T3() {
    return global.THREE;
  }
  function cara(m, a, b, c, d, n, color, tipo, ao) {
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
  function caraXY(m, x0, x1, y0, y1, z, color, tipo) {
    cara(m, [x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z], [0, 0, 1], color, tipo);
  }

  /* ============================================================
     EL CENTRO DE EVENTOS PUERTA DE ORO: el frente mira a +z
     ============================================================ */
  G.puertaOro = function (ob, id, p, ry, k) {
    var W = 32,
      D = 22;
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        j,
        NG = 0x2B2D31,
        GR = 0xEDEAE4,
        LI = 0xB4C22E,
        x,
        y,
        placas = function (f, n, A, B, y0, y1, s) {
          for (i = 0; i * 2 < B - A - 0.01; i++) for (j = 0; y0 + j * 1.1 < y1 - 0.01; j++) {
            var a = A + i * 2 + 0.03,
              b = Math.min(B, A + i * 2 + 2) - 0.03,
              c = y0 + j * 1.1 + 0.03,
              d = Math.min(y1, y0 + (j + 1) * 1.1) - 0.03;
            cara(m, f(a, c), f(b, c), f(b, d), f(a, d), n, tono(NG, 0.86 + 0.30 * azar(i * 3.1 + j * 7.7 + s)), 0);
          }
        };
      // el cuerpo de arriba, que vuela; y el macizo de la derecha, que baja hasta el piso
      m.viga([-W, 9.7, -D + 0.05], [-W, 9.7, -D + 0.1], 0.02, 0.02, col(0x17181B), 0);
      m.viga([0, 9.75, -D], [0, 9.75, D - 0.04], W - 0.04, 3.30, col(0x17181B), 0);
      m.viga([27, 3.3, -D], [27, 3.3, D - 0.04], 4.96, 3.25, col(0x17181B), 0);
      m.viga([0, 3.2, -D], [0, 3.2, D - 5.5], W - 1.5, 3.2, col(0x2A2C30), 0);
      placas(function (x, y) {
        return [x, y, D];
      }, [0, 0, 1], -W, W, 6.5, 13.1, 1);
      placas(function (x, y) {
        return [x, y, D];
      }, [0, 0, 1], 22, W, 0, 6.5, 2);
      placas(function (z, y) {
        return [W, y, z];
      }, [1, 0, 0], -D, D, 0, 13.1, 3);
      placas(function (z, y) {
        return [-W, y, z];
      }, [-1, 0, 0], -D, D, 6.5, 13.1, 4);
      // la cubierta blanca, plana, con su borde
      cara(m, [-W + 0.4, 13.0, -D + 0.4], [W - 0.4, 13.0, -D + 0.4], [W - 0.4, 13.0, D - 0.4], [-W + 0.4, 13.0, D - 0.4], [0, 1, 0], col(0xF6F5F1), 0);
      [[-W, W, D - 0.2, 0], [-W, W, -D + 0.2, 0]].forEach(function (q) {
        m.viga([q[0], 13.15, q[2]], [q[1], 13.15, q[2]], 0.2, 0.15, col(0xDEDCD6), 0, [0, 0, 1]);
      });
      [-W + 0.2, W - 0.2].forEach(function (x) {
        m.viga([x, 13.15, -D], [x, 13.15, D], 0.2, 0.15, col(0xDEDCD6), 0);
      });
      // la franja de vidrio verde limon entre los dos cuerpos, y el vidrio alto de la esquina
      for (i = 0; i < 27; i++) caraXY(m, -W + 0.3 + i * 2, -W + 2.2 + i * 2, 4.9, 6.5, D - 3.2, tono(LI, 0.72 + 0.35 * azar(i * 2.3)), 12);
      for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) caraXY(m, 18.1 + i * 1.3, 19.3 + i * 1.3, 0.1 + j * 1.6, 1.62 + j * 1.6, D - 0.9, tono(LI, 0.70 + 0.4 * azar(i * 3 + j)), 12);
      // el cuerpo de abajo: columnas blancas y grises entre vidrios oscuros, y su terraza
      m.viga([-7, 4.95, D - 3.4], [-7, 4.95, D + 2.2], 25, 0.18, col(GR), 0);
      m.viga([-7, 5.35, D + 2.05], [-7, 5.55, D + 2.05], 25, 0.05, col(0xC9CDD2), 3, [0, 0, 1]);
      m.viga([-7, 2.4, D - 3.4], [-7, 2.4, D + 1.5], 24.8, 2.4, col(0x1C222B), 0);
      x = -31.9;
      i = 0;
      while (x < 17.6) {
        var w = [0.8, 1.5, 0.6, 1.1, 1.9, 0.7][i % 6],
          v = [1.1, 0.8, 1.4, 0.9][i % 4];
        m.viga([x + w / 2, 0, D + 1.72], [x + w / 2, 4.8, D + 1.72], w / 2, 0.24, col([0xF4F2EC, 0xC9CBCB, 0xF4F2EC, 0xE4E3DE, 0xAEB2B4][i % 5]), 0, [0, 0, 1]);
        caraXY(m, x + w + 0.04, x + w + v - 0.04, 0.1, 4.7, D + 1.56, tono(0x2C3E52, 0.8 + 0.5 * azar(i)), 12);
        x += w + v;
        i++;
      }
      m.viga([0, -0.3, -D - 2], [0, -0.3, D + 4], W + 2, 0.33, col(0xD9D5CB), 0);
      return m.geo();
    }, C.Mt(p, ry || 0, k || 1), {
      linea: 0.0012
    });
    var S = C.senal('puertaOro', [['PUERTA DE ORO', 0.62, '#FFFFFF', '', 0.5]], 19, 2.3, {
      y: 0,
      postes: 0,
      fondo: '#26272B',
      borde: null,
      marco: 0
    });
    ob.push({
      id: id + 'l',
      geo: S.geo,
      M: C.Mt(p, ry || 0, k || 1).multiply(C.Mt([19.5, 8.7, D + 0.06], 0)),
      cartel: S.cartel,
      cartelA: S.cartelA,
      linea: 0.0014
    });
  };
  // la cubierta verde que ondea sobre el paseo, al lado
  G.ondaVerde = function (ob, id, p, ry, k) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        f = function (u, v) {
          return [lerp(0, 34, u), 5.6 + 1.5 * Math.sin(u * 9.4) + 0.5 * (v - 0.5), lerp(-5, 5, v)];
        };
      for (i = 0; i < 90; i++) {
        var u = i / 90,
          a = f(u, 0),
          b = f(u, 1),
          a2 = f(u + 0.0085, 0),
          b2 = f(u + 0.0085, 1),
          n = norma([-(a2[1] - a[1]), a2[0] - a[0], 0]);
        cara(m, a, a2, b2, b, n, tono(0x8FD3AE, 0.92 + 0.16 * (i % 2)), 0);
        cara(m, add(a, [0, -0.08, 0]), add(a2, [0, -0.08, 0]), add(b2, [0, -0.08, 0]), add(b, [0, -0.08, 0]), mul(n, -1), tono(0x5FA080, 0.8), 0);
      }
      [0.04, 0.96].forEach(function (v) {
        var L = [];
        for (i = 0; i <= 60; i++) L.push(add(f(i / 60, v), [0, -0.16, 0]));
        m.tubo(L, 0.14, col(BL), 0, 6);
      });
      for (i = 0; i < 8; i++) [0.04, 0.96].forEach(function (v) {
        var q = f((i + 0.5) / 8, v);
        m.tubo([[q[0], 0, q[2]], [q[0], q[1] - 0.1, q[2]]], 0.13, col(BL), 0, 8);
      });
      return m.geo();
    }, C.Mt(p, ry || 0, k || 1), {
      linea: 0.0011
    });
  };

  /* ============================================================
     EL ROMPOY DE LA ALETA: del centro hacia afuera
     ============================================================ */
  function arco(m, r0, r1, a0, a1, y, h, color, tipo) {
    // un pedazo de anillo; h: alto (con sus costados)
    var n = Math.max(1, Math.ceil((a1 - a0) * r1 / 1.3)),
      i;
    for (i = 0; i < n; i++) {
      var a = lerp(a0, a1, i / n),
        b = lerp(a0, a1, (i + 1) / n),
        A = [Math.cos(a), Math.sin(a)],
        B = [Math.cos(b), Math.sin(b)],
        Y = y + h,
        r = typeof r0 === 'function' ? [r0(a), r0(b)] : [r0, r0],
        R = typeof r1 === 'function' ? [r1(a), r1(b)] : [r1, r1],
        me = [Math.cos((a + b) / 2), 0, Math.sin((a + b) / 2)];
      cara(m, [A[0] * r[0], Y, A[1] * r[0]], [B[0] * r[1], Y, B[1] * r[1]], [B[0] * R[1], Y, B[1] * R[1]], [A[0] * R[0], Y, A[1] * R[0]], [0, 1, 0], color, tipo || 0);
      if (h > 0.03) {
        cara(m, [A[0] * R[0], y, A[1] * R[0]], [B[0] * R[1], y, B[1] * R[1]], [B[0] * R[1], Y, B[1] * R[1]], [A[0] * R[0], Y, A[1] * R[0]], me, color, tipo || 0, 0.8);
        cara(m, [A[0] * r[0], y, A[1] * r[0]], [B[0] * r[1], y, B[1] * r[1]], [B[0] * r[1], Y, B[1] * r[1]], [A[0] * r[0], Y, A[1] * r[0]], mul(me, -1), color, tipo || 0, 0.8);
      }
    }
  }
  var PI2 = Math.PI * 2,
    NS = 20; // los sectores
  G.ROMPOY = {
    plaza: 17,
    sectores: [23.6, 34],
    jardin: 39,
    via: [39.6, 48]
  };
  G.rompoy = function (ob, id, p, ry, o) {
    o = o || {};
    var M = C.Mt(p, ry || 0),
      LI = o.libre,
      SA = function (a) {
        return Math.abs(Math.cos(a)) < 0.16 || LI != null && Math.abs(Math.atan2(Math.sin(a - LI), Math.cos(a - LI))) < 0.30;
      },
      gl = LI == null ? '' : 'L' + LI;
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        k,
        r;
      // la via alrededor, con su raya y su sardinel
      arco(m, 39.6, 48, 0, PI2, 0.010, 0, col(0x85837F));
      for (i = 0; i < 46; i++) arco(m, 43.65, 43.95, i / 46 * PI2, (i + 0.5) / 46 * PI2, 0.022, 0, col(0xF4F1EA));
      arco(m, 48, 48.5, 0, PI2, 0, 0.12, col(0xCFCBC2));
      arco(m, 39.1, 39.6, 0, PI2, 0, 0.14, col(0xDAD6CC));
      arco(m, 48.5, 54, 0, PI2, 0.004, 0, col(0xCBC4B4));
      // la plaza del centro: losas grises en anillos
      for (r = 0; r < 17; r += 1.7) {
        var n = Math.max(6, Math.round(r * 2.2 + 6));
        for (i = 0; i < n; i++) arco(m, r + 0.03, r + 1.67, i / n * PI2 + 0.006, (i + 1) / n * PI2 - 0.006, 0.020, 0, tono(0xB7B3AB, 0.90 + 0.16 * azar(i * 3.3 + r)));
      }
      arco(m, 0, 23.6, 0, PI2, 0.012, 0, col(0x9A968E));
      // los anillos: cesped y bancas largas, cada uno con sus pasos corridos; la entrada (hacia -z y +z) queda libre
      [[17.4, 18.5, 0.16, 0x62A838, 7, 0.10], [18.8, 19.5, 0.44, 0xEDEAE2, 6, 0.40], [19.8, 20.9, 0.16, 0x71B53E, 8, 0.22], [21.2, 21.9, 0.44, 0xEDEAE2, 7, 0.05], [22.2, 23.3, 0.16, 0x62A838, 6, 0.30]].forEach(function (q) {
        for (i = 0; i < q[4]; i++) {
          var a = (i + q[5]) / q[4] * PI2,
            b = a + PI2 / q[4] * 0.84,
            s = 14,
            j,
            ini = null;
          for (j = 0; j <= s; j++) {
            var w = lerp(a, b, j / s),
              li = Math.abs(Math.cos(w)) * (q[0] + q[1]) / 2 < 3.4;
            if (!li && j < s) {
              if (ini == null) ini = w;
            } else if (ini != null) {
              arco(m, q[0], q[1], ini, li ? lerp(a, b, (j - 0.5) / s) : w, 0.01, q[2], col(q[3]));
              ini = null;
            }
          }
        }
      });
      // los sectores: blanco y terracota, con franjas azules entre uno y otro
      for (i = 0; i < NS; i++) {
        var a0 = i / NS * PI2,
          a1 = (i + 1) / NS * PI2,
          c = i % 2 ? 0xBC5B4B : 0xEAE7E0;
        for (k = 0; k < 6; k++) for (var h = 0; h < 4; h++) {
          var ra = 23.6 + k * 1.733,
            w0 = lerp(a0 + 0.020, a1 - 0.020, h / 4),
            w1 = lerp(a0 + 0.020, a1 - 0.020, (h + 1) / 4);
          arco(m, ra + 0.03, ra + 1.70, w0 + 0.0012, w1 - 0.0012, 0.020, 0, tono(c, 0.93 + 0.12 * azar(i * 5 + k * 3 + h)));
        }
        arco(m, 23.6, 34, a0 - 0.020, a0 + 0.020, 0.024, 0, col(0x3D5C9E));
      }
      arco(m, 23.6, 34, 0, PI2, 0.012, 0, col(0x8E8A84));
      // las estrellas de las franjas
      for (i = 0; i < NS; i += 2) {
        var an = i / NS * PI2,
          ce = [Math.cos(an) * 28.8, 0.030, Math.sin(an) * 28.8];
        for (k = 0; k < 5; k++) {
          var b0 = k / 5 * PI2 + an;
          C.triN(m, [add(ce, [Math.cos(b0) * 0.52, 0, Math.sin(b0) * 0.52]), add(ce, [Math.cos(b0 + 1.9) * 0.20, 0, Math.sin(b0 + 1.9) * 0.20]), add(ce, [Math.cos(b0 - 1.9) * 0.20, 0, Math.sin(b0 - 1.9) * 0.20])], [0, 1, 0], col(0xF4F1EA));
        }
      }
      // el jardin de afuera: dos medialunas con el borde ondulado, y triangulos de dos verdes
      var on = function (a) {
        return 34 + 2.6 * Math.pow(Math.abs(Math.cos(a)) < 0.12 ? 1 : 0, 1) + 1.3 * (0.5 + 0.5 * Math.sin(a * 6));
      };
      for (i = 0; i < 64; i++) {
        var g0 = i / 64 * PI2,
          g1 = (i + 1) / 64 * PI2,
          gm = (g0 + g1) / 2;
        if (Math.abs(Math.cos(gm)) < 0.13) {
          arco(m, 34, 39.1, g0, g1, 0.016, 0, tono(0xDEDAD0, 0.95 + 0.08 * (i % 2)));
          continue;
        }
        arco(m, 34, on, g0, g1, 0.014, 0, col(0xDEDAD0));
        arco(m, on, 39.1, g0, g1, 0.01, 0.06, tono([0x4E9A30, 0x6DB23E][Math.floor(i / 2) % 2], 0.95 + 0.1 * azar(i)));
      }
      return m.geo();
    }, M, {
      g: 'rompoy',
      linea: 0
    });
    pon(ob, id + 'cu', function () {
      var L = [],
        i,
        a;
      for (i = 0; i < 12; i++) {
        a = (i + 0.5) / 12 * PI2;
        L.push(blando([Math.cos(a) * 15.6, 0.24, Math.sin(a) * 13.0], [0.40, 0.24, 0.40], 0.03, 0x6E6862, 0, 0.05));
      }
      for (i = 0; i < 26; i++) {
        a = (i + 0.5) / 26 * PI2;
        if (SA(a)) continue;
        L.push(caja(1.5, 0.16, 1.5, 0xE4DFD2, 0, [Math.cos(a) * 37.4, 0.12, Math.sin(a) * 37.4], [0, -a * 57.3, 0]), caja(1.2, 0.18, 1.2, 0x6A4A30, 0, [Math.cos(a) * 37.4, 0.13, Math.sin(a) * 37.4], [0, -a * 57.3, 0]), cil(0.045, 0.06, 2.0, 0x7A5A3C, 0, [Math.cos(a) * 37.4, 1.1, Math.sin(a) * 37.4], null, 8));
      }
      return C.juntar(L);
    }, M, {
      g: 'rompoyCu' + gl,
      linea: 0.0010
    });
    pon(ob, id + 'ar', function () {
      var L = [],
        i,
        a;
      for (i = 0; i < 26; i++) {
        a = (i + 0.5) / 26 * PI2;
        if (SA(a)) continue;
        L.push([Math.cos(a) * 37.4, Math.sin(a) * 37.4, 0.95 + 0.3 * azar(i * 3), i]);
      }
      return C.arbustos(L, function () {
        return 2.1;
      }, {
        tonos: [0x5E9A3A, 0x74AC44, 0x4C8632]
      });
    }, M, {
      g: 'rompoyAr' + gl,
      linea: 0.0010
    });
    // los postes altos con su corona de focos
    pon(ob, id + 'po', function () {
      var m = new C.Malla(),
        i,
        j;
      for (i = 0; i < 6; i++) {
        var a = (i + 0.5) / 6 * PI2;
        if (LI != null && Math.cos(a - LI) > 0.3) continue;
        var c = [Math.cos(a) * 51, 0, Math.sin(a) * 51];
        m.tubo([c, add(c, [0, 17, 0])], function (u) {
          return 0.24 - 0.10 * u;
        }, col(0xC9CDD2), 3, 10);
        for (j = 0; j < 6; j++) {
          var b = j / 6 * PI2,
            q = add(c, [Math.cos(b) * 0.95, 16.8, Math.sin(b) * 0.95]);
          m.tubo([add(c, [0, 16.9, 0]), q], 0.05, col(0xC9CDD2), 3, 5);
          m.viga(add(q, [0, -0.10, 0]), add(q, [0, 0.12, 0]), 0.30, 0.30, o.noche ? col(0xF4F8FF) : col(0xE4E6E8), o.noche ? 7 : 3, [Math.cos(b), 0, Math.sin(b)]);
        }
      }
      return m.geo();
    }, M, {
      g: 'rompoyPo' + (o.noche ? 'N' : '') + gl,
      linea: 0.0010
    });
    if (o.noche) pon(ob, id + 'fo', function () {
      var L = [],
        i;
      for (i = 0; i < 12; i++) {
        var a = (i + 0.5) / 12 * PI2;
        L.push(cil(0.16, 0.16, 0.05, 0xFFF0C0, 7, [Math.cos(a) * 15.6, 0.51, Math.sin(a) * 13.0], null, 14));
      }
      for (i = 0; i < 44; i++) {
        var b = i / 44 * PI2;
        if (Math.abs(Math.cos(b)) > 0.17) L.push(caja(0.9, 0.05, 0.05, 0xFFE2A0, 7, [Math.cos(b) * 19.5, 0.10, Math.sin(b) * 19.5], [0, 90 - b * 57.3, 0]));
      }
      return C.juntar(L);
    }, M, {
      g: 'rompoyFo',
      linea: 0,
      sombra: false
    });
  };

  /* ============================================================
     EL CAIMAN POR DENTRO: el pasillo de comidas. Va por -z; los puestos a -x y los ventanales a +x
     ============================================================ */
  G.mesaAlta = function (ob, id, p, ry, w) {
    w = w || 1.5;
    pon(ob, id, function () {
      var L = [caja(w, 0.05, 0.66, 0x7A4426, 12, [0, 1.045, 0]), caja(w - 0.02, 0.03, 0.64, NE, 0, [0, 1.005, 0])];
      [-1, 1].forEach(function (x) {
        [-1, 1].forEach(function (z) {
          L.push(caja(0.045, 1.0, 0.045, NE, 0, [x * (w / 2 - 0.05), 0.5, z * 0.28]));
        });
        L.push(caja(0.04, 0.04, 0.56, NE, 0, [x * (w / 2 - 0.05), 0.16, 0]));
      });
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'mesaAlta' + w,
      linea: 0.0011
    });
  };
  G.HBUTACO = 0.74;
  G.butaco = function (ob, id, p, ry) {
    pon(ob, id, function () {
      var L = [blando([0, 0.715, 0], [0.18, 0.025, 0.18], 0.012, 0x7A4426, 12, 0.02)];
      [-1, 1].forEach(function (x) {
        [-1, 1].forEach(function (z) {
          L.push(caja(0.035, 0.70, 0.035, NE, 0, [x * 0.155, 0.35, z * 0.155]));
        });
        L.push(caja(0.028, 0.028, 0.30, NE, 0, [x * 0.155, 0.26, 0]), caja(0.30, 0.028, 0.028, NE, 0, [0, 0.26, x * 0.155]));
      });
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'butaco',
      linea: 0.0011
    });
  };
  function mimbre(ob, id, M, r, h) {
    pon(ob, id + 'l', function () {
      return C.juntar([cil(r * 0.80, r * 0.88, h * 0.92, 0xFFC464, 7, [0, 0, 0], null, 24)]);
    }, M, {
      g: 'mimL' + r,
      linea: 0,
      sombra: false
    });
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        j,
        c = col(0xD9A25A),
        R = function (u) {
          return r * (0.92 + 0.08 * Math.sin(u * 3.14));
        };
      for (i = 0; i < 20; i++) [-1, 1].forEach(function (s) {
        var L = [];
        for (j = 0; j <= 8; j++) {
          var u = j / 8,
            a = (i / 20 + s * u * 0.17) * PI2;
          L.push([Math.cos(a) * R(u), (u - 0.5) * h, Math.sin(a) * R(u)]);
        }
        m.tubo(L, r * 0.022, c, 0, 4);
      });
      [0, 0.5, 1].forEach(function (u) {
        var L = [];
        for (j = 0; j <= 32; j++) L.push([Math.cos(j / 32 * PI2) * R(u), (u - 0.5) * h, Math.sin(j / 32 * PI2) * R(u)]);
        m.tubo(L, r * 0.040, tono(0xB87E3C, 1), 0, 5);
      });
      for (i = 0; i < 4; i++) m.tubo([[Math.cos(i * 1.57) * r * 0.9, h / 2, Math.sin(i * 1.57) * r * 0.9], [0, h / 2 + 0.25, 0]], 0.008, col(NE), 0, 4);
      m.tubo([[0, h / 2 + 0.25, 0], [0, h / 2 + 1.6, 0]], 0.010, col(NE), 0, 4);
      return m.geo();
    }, M, {
      g: 'mim' + r,
      linea: 0.0009
    });
  }
  // el caiman con alas de mariposa que cuelga del techo: el hocico a +z
  function mariposa(ob, id, M, ab) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        c = col(0xF2B6A0),
        V = 0x5A8A4A;
      C.lamina(m, 30, 9, function (u, v) {
        var w = 0.085 * (1 - 0.55 * suave(0.55, 0.75, u)) * (1 - 0.75 * suave(0.35, 0, u)) * (1 - 0.3 * suave(0.92, 1, u)),
          a = (v - 0.5) * 3.0;
        return [Math.sin(a) * w, 0.05 * Math.cos(a) * (0.6 + w * 4), lerp(-0.62, 0.62, u)];
      }, function (u, v) {
        return Math.floor(u * 15) % 2 ? V : 0x8CB85A;
      }, 0, 0.014);
      for (i = 0; i < 9; i++) [-1, 1].forEach(function (s) {
        var z = 0.24 + i * 0.042;
        C.triN(m, [[s * 0.040, 0, z], [s * 0.040, 0, z + 0.034], [s * 0.050, -0.045, z + 0.017]], [s, 0, 0], col(BL));
      });
      [-1, 1].forEach(function (s) {
        m.viga([s * 0.045, 0.075, 0.17], [s * 0.045, 0.115, 0.17], 0.022, 0.022, col(AM), 0);
      });
      m.tubo([[0, 0.05, 0], [0, 1.4, 0]], 0.004, col(NE), 0, 3);
      return m.geo();
    }, M, {
      g: 'marCu',
      linea: 0.0009
    });
    [-1, 1].forEach(function (s) {
      pon(ob, id + (s < 0 ? 'a' : 'b'), function () {
        var m = new C.Malla();
        C.lamina(m, 30, 12, function (u, v) {
          var a = lerp(-1.15, 1.25, u),
            r = 0.62 * (0.72 + 0.28 * Math.cos((a - 0.55) * 1.5) - 0.24 * Math.exp(-Math.pow((a + 0.22) / 0.20, 2)) + 0.03 * Math.sin(a * 22)) * v;
          return [s * Math.cos(a) * r, 0.02 + 0.10 * v * v, Math.sin(a) * r + 0.02];
        }, function (u, v) {
          return v > 0.90 ? 0x3A1E14 : Math.abs(u * 9 % 1 - 0.5) > 0.43 && v > 0.25 ? 0x5A2A18 : v > 0.62 ? 0xFFB81E : v > 0.35 ? 0xF27A1E : 0xD9402B;
        }, 0, 0.010);
        return m.geo();
      }, M.clone().multiply(C.Mr([0, 0, 0], 0, 0, s * ab)), {
        g: 'marA' + s,
        linea: 0.0009
      });
    });
  }
  var PUESTOS = [['ASADOS', 0xB8402B], ['MARISCOS', 0x2B6FA0], ['AREPAS', 0xD98A1E], ['JUGOS', 0x3E8E3A], ['COCTELES', 0x8E3A7A]];
  G.comedor = function (ob, t, o) {
    o = o || {};
    var Z0 = -19,
      Z1 = 7,
      X0 = -5.4,
      X1 = 5.4,
      HH = 5.0,
      i;
    pon(ob, 'co-sala', function () {
      var m = new C.Malla(),
        i,
        j;
      for (i = 0; i < 9; i++) for (j = 0; j < 22; j++) cara(m, [X0 + i * 1.2 + 0.008, 0, Z1 - (j + 1) * 1.2 + 0.008], [X0 + (i + 1) * 1.2 - 0.008, 0, Z1 - (j + 1) * 1.2 + 0.008], [X0 + (i + 1) * 1.2 - 0.008, 0, Z1 - j * 1.2 - 0.008], [X0 + i * 1.2 + 0.008, 0, Z1 - j * 1.2 - 0.008], [0, 1, 0], tono(0x5E5751, 0.90 + 0.18 * azar(i * 3 + j * 5)), 12);
      cara(m, [X0, -0.01, Z0], [X1, -0.01, Z0], [X1, -0.01, Z1], [X0, -0.01, Z1], [0, 1, 0], col(0x3A3430), 0);
      // el techo oscuro y encima los paños de liston de bambu, en espina
      cara(m, [X0, HH, Z0], [X1, HH, Z0], [X1, HH, Z1], [X0, HH, Z1], [0, -1, 0], col(0x2E2620), 0);
      for (j = 0; j < 6; j++) {
        var za = Z1 - j * 4.4,
          s = j % 2 ? 1 : -1;
        for (i = 0; i < 30; i++) {
          var x = -3.6 + i * 0.25;
          m.viga([x - s * 0.5, HH - 0.14, za], [x + s * 0.5, HH - 0.14, za - 4.0], 0.075, 0.025, tono([0xD9A860, 0xC48E48, 0xE4B872][i % 3], 0.9 + 0.2 * azar(i + j * 7)), 0, [0, 1, 0]);
        }
        m.viga([X0, HH - 0.22, za + 0.2], [X1, HH - 0.22, za + 0.2], 0.09, 0.14, col(0x3E3028), 0, [0, 1, 0]);
      }
      m.tubo([[-3.9, HH - 0.55, Z1], [-3.9, HH - 0.55, Z0]], 0.26, col(0xD9A23A), 3, 14);
      // los ventanales: pilares, marcos y afuera la claridad del rio
      for (j = 0; j < 7; j++) {
        var z = Z1 - j * 3.8;
        m.viga([X1 - 0.15, 0, z], [X1 - 0.15, HH, z], 0.26, 0.22, col(0x5F8F7A), 0, [0, 0, 1]);
        m.viga([X1 - 0.15, 3.3, z - 0.3], [X1 - 0.15, 3.3, z + 0.3], 0.34, 0.12, col(0xC9A860), 0);
        if (j < 6) {
          m.viga([X1 - 0.05, 0.45, z], [X1 - 0.05, 0.45, z - 3.8], 0.10, 0.45, col(0xCFE0D6), 0);
          [0.92, 2.3, 4.55].forEach(function (y) {
            m.viga([X1 - 0.1, y, z], [X1 - 0.1, y, z - 3.8], 0.05, 0.05, col(NE), 0);
          });
          [1.27, 2.53].forEach(function (d) {
            m.viga([X1 - 0.1, 0.9, z - d], [X1 - 0.1, 4.6, z - d], 0.05, 0.04, col(NE), 0, [0, 0, 1]);
          });
          cara(m, [X1 + 0.02, 0.9, z], [X1 + 0.02, 0.9, z - 3.8], [X1 + 0.02, 2.0, z - 3.8], [X1 + 0.02, 2.0, z], [-1, 0, 0], col(0x7FA08E), 7);
          cara(m, [X1 + 0.02, 2.0, z], [X1 + 0.02, 2.0, z - 3.8], [X1 + 0.02, 4.6, z - 3.8], [X1 + 0.02, 4.6, z], [-1, 0, 0], col(0x9DBCCB), 7);
          cara(m, [X1, 4.6, z], [X1, 4.6, z - 3.8], [X1, HH, z - 3.8], [X1, HH, z], [-1, 0, 0], col(0x3E3028), 0);
        }
      }
      // el fondo y la pared de los puestos
      cara(m, [X0, 0, Z0], [X1, 0, Z0], [X1, HH, Z0], [X0, HH, Z0], [0, 0, 1], col(0x4A5E54), 0);
      for (i = 0; i < 4; i++) {
        var xa = -3.5 + i * 2.2;
        caraXY(m, xa + 0.12, xa + 2.08, 1.9, 4.3, Z0 + 0.03, col(0x9DBCCB), 7);
        caraXY(m, xa + 0.12, xa + 2.08, 0.9, 1.9, Z0 + 0.03, col(0x7FA08E), 7);
        m.viga([xa, 0, Z0 + 0.1], [xa, HH, Z0 + 0.1], 0.13, 0.12, col(0x5F8F7A), 0, [0, 0, 1]);
        m.viga([xa + 1.1, 0.9, Z0 + 0.06], [xa + 1.1, 4.3, Z0 + 0.06], 0.04, 0.04, col(NE), 0, [0, 0, 1]);
        [0.9, 2.6, 4.3].forEach(function (y) {
          m.viga([xa, y, Z0 + 0.06], [xa + 2.2, y, Z0 + 0.06], 0.05, 0.04, col(NE), 0, [0, 1, 0]);
        });
      }
      cara(m, [X0, 0, Z0], [X0, 0, Z1], [X0, HH, Z1], [X0, HH, Z0], [1, 0, 0], col(0x6A4630), 0);
      return m.geo();
    }, null, {
      linea: 0.0009
    });
    pon(ob, 'co-puestos', function () {
      var L = [],
        i,
        j;
      for (i = 0; i < 5; i++) {
        var z = 4.4 - i * 4.6,
          c = PUESTOS[i][1];
        L.push(caja(0.6, 1.05, 3.9, 0x6E4228, 12, [X0 + 1.35, 0.525, z]), caja(0.76, 0.06, 4.05, 0x3A2A20, 12, [X0 + 1.33, 1.08, z]), caja(0.16, HH, 0.16, 0x3E2C20, 0, [X0 + 1.5, HH / 2, z + 2.25]), caja(0.10, 0.9, 3.6, 0xFFD890, 7, [X0 + 0.06, 2.55, z]), caja(0.12, 0.12, 3.8, 0x2A211C, 0, [X0 + 0.10, 3.06, z]), caja(0.3, 0.05, 3.6, 0x9A6A40, 0, [X0 + 0.2, 1.72, z]));
        for (j = 0; j < 3; j++) L.push(caja(0.02, 0.62, 0.9, [c, 0x2A211C, c][j], 0, [X0 + 0.13, 2.55, z - 1.15 + j * 1.15]));
        for (j = 0; j < 12; j++) L.push(cil(0.06, 0.065, 0.24, [0xD9362B, 0xFFC800, 0x3E8E3A, 0xF08A3C, 0xEDE4D0][(i + j * 2) % 5], 12, [X0 + 0.22, 1.87, z - 1.6 + j * 0.29], null, 12));
        for (j = 0; j < 5; j++) L.push(cil(0.13, 0.10, 0.07, BL, 12, [X0 + 1.28, 1.145, z - 1.5 + j * 0.62], null, 20), bola(0.085, [0xC07A2C, 0xE8B84A, 0xD9642B, 0x7FA544, 0xF2C84A][(i + j) % 5], 0, [X0 + 1.28, 1.17, z - 1.5 + j * 0.62], [1, 0.6, 1]));
      }
      return C.juntar(L);
    }, null, {
      linea: 0.0011
    });
    PUESTOS.forEach(function (q, i) {
      var S = C.senal('pu' + q[0], [[q[0], 0.52, '#FFF1D0', '', 0.5]], 3.4, 0.74, {
        y: 0,
        postes: 0,
        fondo: '#5A3420',
        borde: '#D9A25A'
      });
      ob.push({
        id: 'co-s' + i,
        geo: S.geo,
        M: C.Mt([X0 + 1.62, 3.22, 4.4 - i * 4.6], 90),
        cartel: S.cartel,
        cartelA: S.cartelA,
        linea: 0.0014
      });
    });
    [[1.7, 3.55, 1.2, 0.62, 0.62], [-1.1, 3.75, -2.2, 0.50, 0.56], [2.6, 3.65, -4.6, 0.50, 0.56], [-0.2, 3.70, -7.6, 0.62, 0.62], [2.4, 3.70, -10.8, 0.50, 0.56], [-1.2, 3.75, -12.8, 0.50, 0.56]].forEach(function (q, i) {
      mimbre(ob, 'co-m' + i, C.Mt([q[0], q[1], q[2]], i * 20), q[3], q[4]);
    });
    [[-0.5, 3.35, 0.7, 25], [0.9, 3.85, -0.9, -40], [3.4, 3.5, -1.6, 150], [-2.2, 3.55, -0.6, 70], [1.2, 3.45, -3.6, 10], [-1.9, 3.8, -4.4, -60], [3.3, 3.8, -6.6, 40], [1.4, 3.75, -6.4, 110], [-1.4, 3.6, -9.2, 20], [2.9, 3.7, -9.0, -20], [0.5, 3.7, -11.4, 80]].forEach(function (q, i) {
      mariposa(ob, 'co-b' + i, C.Mr([q[0], q[1] + 0.05 * Math.sin(t * 1.6 + i), q[2]], 24 + 5 * Math.sin(t * 1.2 + i * 2), q[3] + 7 * Math.sin(t * 0.8 + i), 0).multiply(C.Mt([0, 0, 0], 0, 1.25)), 14 + 9 * Math.sin(t * 4.2 + i * 1.7));
    });
    pon(ob, 'co-ban', function () {
      return C.tiraBanderas([X1 - 0.35, 3.9, Z1], [X1 - 0.35, 3.9, -9], 34, 0.35);
    }, null, {
      linea: 0.0009
    });
    pon(ob, 'co-ban2', function () {
      return C.tiraBanderas([-3.6, 3.7, -13.4], [5.0, 3.8, -13.4], 26, 0.35);
    }, null, {
      linea: 0.0009
    });
  };
  // la gente en las mesas altas: [x, z, rumbo, i]
  C.enButaco = function (u, o) {
    return C.sentadoEn(u, Object.assign({
      piso: 0.275,
      pies: 0.27,
      abre: 0.10,
      recuesta: 2
    }, o, {
      p: [o.p[0], G.HBUTACO, o.p[2]]
    }));
  };
  G.sombrillaC = function (ob, id, p, c) {
    pon(ob, id, function () {
      var m = new C.Malla();
      C.lamina(m, 49, 10, function (u, v) {
        var a = u * PI2,
          r = (0.035 + 0.13 * Math.sin(v * 2.5) * (1 - 0.15 * v)) * (1 + 0.28 * Math.cos(a * 8));
        return [Math.cos(a) * r, 2.75 - 1.45 * v, Math.sin(a) * r];
      }, c, 2, 0.012);
      return C.juntar([{
        geo: m.geo(),
        propio: true
      }, cil(0.022, 0.022, 2.7, BL, 3, [0, 1.38, 0], null, 12), bola(0.04, BL, 0, [0, 2.78, 0]), cil(0.15, 0.15, 0.05, BL, 2, [0, 1.85, 0], null, 18), cil(0.30, 0.34, 0.09, 0x4A4E52, 0, [0, 0.045, 0], null, 28)]);
    }, C.Mt(p, 14), {
      g: 'sombC' + c,
      linea: 0.0011
    });
  };
  // la terraza del Caiman: el piso claro con cuadritos oscuros y las materas de la baranda
  G.terraza = function (ob, id, x0, x1, z0, z1) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        j;
      for (i = x0; i < x1; i++) for (j = z0; j < z1; j++) {
        var k = 0.95 + 0.09 * azar(i * 7.3 + j * 3.1);
        cara(m, [i + 0.012, 0.006, j + 0.012], [i + 0.988, 0.006, j + 0.012], [i + 0.988, 0.006, j + 0.988], [i + 0.012, 0.006, j + 0.988], [0, 1, 0], tono(0xE2DACD, k), 0);
        if ((i + j * 2) % 3 === 0) {
          var a = i + 0.30,
            b = j + 0.36;
          cara(m, [a, 0.010, b], [a + 0.40, 0.010, b], [a + 0.40, 0.010, b + 0.26], [a, 0.010, b + 0.26], [0, 1, 0], tono((i * 5 + j) % 4 ? 0x5E5650 : 0xA8573E, k), 0);
        }
      }
      return m.geo();
    }, null, {
      linea: 0
    });
  };

  /* ============================================================
     LA CUMBIA: la camisa y el pantalon blancos, la pañoleta roja con amarillo y verde, y el sombrero vueltiao
     ============================================================ */
  var CAM = null;
  function sobre(x, y, z) {
    if (!CAM) CAM = H.camiseta();
    return K.campo(CAM, x, y, z);
  }
  function tor(f, k) {
    return [{
      h: 'torax',
      k: k || 0.006,
      caja: [-0.27, 0.96, -0.25, 0.27, 1.54, 0.27],
      f: f
    }];
  }
  function panoP(g, d) {
    return tor(function (x, y, z) {
      var ax = Math.abs(x),
        b = 1.300 + d + 0.95 * ax,
        f = 1.405 + d * 0.8 + 0.30 * ax,
        m = suave(-0.03, 0.05, z);
      return Math.max(sobre(x, y, z) - g, lerp(b, f, m) - y, ax - 0.205);
    }, 0.008);
  }
  function nudoP() {
    return [q0.toro([0, 1.494, 0.000], 0.072, 0.024, [0, 1, 0.30], 'cuello', 0.012), q0.elip([0, 1.440, 0.112], [0.028, 0.026, 0.024], 'torax', 0.010), q0.elip([0.026, 1.350, 0.150], [0.030, 0.095, 0.013], 'torax', 0.010), q0.elip([-0.024, 1.325, 0.153], [0.028, 0.118, 0.013], 'torax', 0.010), q0.elip([0.034, 1.285, 0.160], [0.034, 0.040, 0.010], 'torax', 0.010), q0.elip([-0.030, 1.235, 0.163], [0.034, 0.044, 0.010], 'torax', 0.010)];
  }
  function botonesP() {
    return [1.20, 1.13, 1.06].map(function (y) {
      return q0.esfera([0.0, y, 0.148 - 0.03 * (1.20 - y)], 0.0085, 'torax', 0.002);
    });
  }
  function pliegueP() {
    return tor(function (x, y, z) {
      return Math.max(sobre(x, y, z) - 0.0035, Math.min(Math.abs(Math.abs(x) - 0.066), Math.abs(Math.abs(x) - 0.098)) - 0.0045, 1.03 - y, y - 1.40, 0.02 - z);
    }, 0.003);
  }
  var PAN = null;
  function faldonP() {
    return [{
      h: 'pelvis',
      k: 0.05,
      caja: [-0.23, 0.86, -0.19, 0.23, 1.09, 0.19],
      f: function (x, y, z) {
        if (!PAN) PAN = H.pantalon().filter(function (q) {
          return !q.corta && !q.resta;
        });
        return Math.max(K.campo(PAN, x, y, z) - 0.015, 0.890 - y, y - 1.050);
      }
    }];
  }
  C.cumbiero = function (o) {
    var B = 0xB4CCEC;
    o = o || {};
    return Object.assign({}, {
      gorra: false,
      pelo: 0x2A1C14,
      mochila: false,
      dorsal: false,
      polainas: false,
      mono: B,
      franja: false,
      cumbia: true,
      manoL: 'abierta',
      manoR: 'abierta'
    }, o, {
      colores: Object.assign({
        camiseta: B,
        franja: 0x94AED2,
        zapato: 0xB07A44,
        suela: 0xE8D8B4,
        puntera: 0x7A4A28,
        media: B
      }, o.colores || {})
    });
  };

  /* ============================================================
     LA MARIMONDA: capucha blanca, ojos y boca de aro, la nariz larga, las orejotas, chaleco y guantes de color
     ============================================================ */
  var CAB = null;
  function cabF(x, y, z) {
    if (!CAB) CAB = H.cabeza();
    return K.campo(CAB, x, y, z);
  }
  function capuP() {
    return [{
      h: 'cabeza',
      k: 0.01,
      caja: [-0.19, 1.42, -0.20, 0.19, 1.96, 0.19],
      f: function (x, y, z) {
        var a = cabF(x, y, z) - 0.017,
          u = Math.abs(x) - 0.072,
          v = Math.abs(y - 1.80) - 0.082,
          w = Math.abs(z + 0.008) - 0.070,
          b = Math.sqrt(Math.pow(Math.max(u, 0), 2) + Math.pow(Math.max(v, 0), 2) + Math.pow(Math.max(w, 0), 2)) - 0.030,
          c = H.elip0([0, 1.660, 0.0], [0.118, 0.150, 0.128], x, y, z),
          d = H.elip0([0, 1.520, 0.010], [0.105, 0.085, 0.100], x, y, z),
          s = function (p, q, k) {
            var h = Math.max(k - Math.abs(p - q), 0) / k;
            return Math.min(p, q) - h * h * k * 0.25;
          };
        return Math.max(s(s(s(a, b, 0.03), c, 0.03), d, 0.05), 1.462 - y);
      }
    }];
  }
  function ojosP() {
    return H.dos([q0.toro([0.043, 1.705, 0.128], 0.0290, 0.0125, [0.10, 0, 1], 'cabeza', 0.003)]);
  }
  function pupilaP() {
    return H.dos([q0.elip([0.043, 1.705, 0.124], [0.026, 0.026, 0.010], 'cabeza', 0.003)]).concat([q0.elip([0, 1.612, 0.122], [0.024, 0.017, 0.010], 'cabeza', 0.003)]);
  }
  function bocaP() {
    return [q0.toro([0, 1.612, 0.126], 0.0285, 0.0130, [0, -0.08, 1], 'cabeza', 0.003)];
  }
  function narizP() {
    var B = [[0, 1.835, 0.110], [0, 1.76, 0.150], [0, 1.68, 0.172], [0.002, 1.60, 0.186], [0.008, 1.52, 0.200], [0.020, 1.44, 0.214], [0.038, 1.36, 0.226], [0.062, 1.285, 0.236]],
      L = [],
      i;
    for (i = 0; i < B.length - 1; i++) L.push(q0.cono(B[i], B[i + 1], 0.0165, 0.0165, 'cabeza', 0.006));
    return L;
  }
  function orejaP(g) {
    return H.dos([q0.elip([0.222, 1.712, -0.024], [0.108 - g, 0.130 - g, 0.013 + g * 0.2], 'cabeza', 0.004)]);
  }
  function chalecoP(g, a) {
    return tor(function (x, y, z) {
      var ax = Math.abs(x),
        r = z > 0 ? 0.072 + 0.10 * (1.40 - y) * 0.6 - ax : -1;
      return Math.max(sobre(x, y, z) - g, r + a, ax - 0.172 + 0.9 * Math.max(0, y - 1.36) * 0, 1.075 + a - y, y - 1.450);
    });
  }
  function parcheP() {
    return H.dos([q0.elip([K.REP.cadera[0] + 0.02, 0.70, 0.082], [0.034, 0.038, 0.016], 'musloL', 0.004), q0.elip([K.REP.cadera[0] + 0.052, 0.60, 0.066], [0.026, 0.030, 0.016], 'musloL', 0.004)]);
  }
  C.marimonda = function (o) {
    var B = 0xE2E8F0;
    o = o || {};
    return Object.assign({}, {
      gorra: false,
      mochila: false,
      dorsal: false,
      polainas: false,
      mono: B,
      franja: false,
      marimonda: true,
      manoL: 'abierta',
      manoR: 'abierta'
    }, o, {
      colores: Object.assign({
        camiseta: B,
        franja: 0xE0501E,
        piernas: 0x2A5CC4,
        guantes: 0x9CE82E,
        zapato: 0xC8F03A,
        suela: 0xF4F1EA,
        puntera: 0x9CE82E,
        media: 0x1F8A3C,
        chaleco: 0xF5A81E,
        borde: 0xE0501E,
        oreja: 0x2450C8,
        nariz: 0x1E8F46,
        ojo: 0xEE6A2C,
        boca: 0xF7C21E
      }, o.colores || {})
    });
  };
  K.ropa.push(function (o, c, p) {
    if (o.cumbia && o.faldon !== false) p(faldonP(), c.camiseta, 2, 0.0062, {
      sufijo: 'cfa'
    });
    if (o.cumbia) {
      if (!o.lejos) {
        p(pliegueP(), 0x8FAAD0, 2, 0.0034, {
          sufijo: 'cpl'
        });
        p(botonesP(), 0x6E5A48, 0, 0.0030, {
          sufijo: 'cbo'
        });
      }
      p(panoP(0.0075, -0.055), VE, 2, 0.0056, {
        sufijo: 'cpv'
      });
      p(panoP(0.0125, 0.0), AM, 2, 0.0056, {
        sufijo: 'cpa'
      });
      p(panoP(0.0175, 0.050), RO, 2, 0.0056, {
        sufijo: 'cpr'
      });
      p(nudoP(), RO, 2, 0.0050, {
        sufijo: 'cnu'
      });
    }
    if (o.marimonda) {
      p(capuP(), 0xF0F1F4, 2, 0.0056, {
        sufijo: 'mcap'
      });
      p(orejaP(0), c.oreja, 2, 0.0050, {
        sufijo: 'mor'
      });
      p(orejaP(0.026), 0x4C7AE8, 2, 0.0050, {
        sufijo: 'mor2'
      });
      p(ojosP(), c.ojo, 2, 0.0040, {
        sufijo: 'moj'
      });
      p(pupilaP(), 0x17130F, 12, 0.0036, {
        sufijo: 'mpu'
      });
      p(bocaP(), c.boca, 2, 0.0040, {
        sufijo: 'mbo'
      });
      p(narizP(), c.nariz, 2, 0.0046, {
        sufijo: 'mna'
      });
      p(chalecoP(0.013, 0), c.borde, 2, 0.0056, {
        sufijo: 'mcb'
      });
      p(chalecoP(0.019, 0.017), c.chaleco, 2, 0.0056, {
        sufijo: 'mch'
      });
      p(parcheP(), c.chaleco, 2, 0.0050, {
        sufijo: 'mpa'
      });
    }
  });

  /* ---------------- los instrumentos ---------------- */
  // la tambora: el cilindro ancho con cuero a los dos lados; el eje es X, el centro en el origen
  G.tambora = function (ob, id, M) {
    pon(ob, id, function () {
      var L = [cil(0.205, 0.205, 0.44, 0xC98A4A, 12, [0, 0, 0], [0, 0, 90], 40)],
        m = new C.Malla(),
        i;
      [-1, 1].forEach(function (s) {
        L.push(cil(0.200, 0.200, 0.012, 0xF2E8D0, 0, [s * 0.224, 0, 0], [0, 0, 90], 40), {
          geo: new (T3().TorusGeometry)(0.209, 0.015, 8, 40),
          color: 0x6A3E22,
          tipo: 0,
          p: [s * 0.205, 0, 0],
          r: [0, 90, 0]
        });
      });
      for (i = 0; i < 12; i++) {
        var a = i / 12 * PI2,
          b = (i + 0.5) / 12 * PI2,
          c = (i + 1) / 12 * PI2,
          q = function (x, w) {
            return [x, Math.cos(w) * 0.216, Math.sin(w) * 0.216];
          };
        m.tubo([q(-0.20, a), q(0, (a + b) / 2), q(0.20, b)], 0.0065, col(0xF2DFA0), 0, 5);
        m.tubo([q(0.20, b), q(0, (b + c) / 2), q(-0.20, c)], 0.0065, col(0xF2DFA0), 0, 5);
      }
      L.push({
        geo: m.geo(),
        propio: true
      });
      return C.juntar(L);
    }, M, {
      g: 'tambora',
      linea: 0.0011
    });
  };
  // la baqueta: de la mano hacia adelante (+z)
  G.baqueta = function (ob, id, M) {
    pon(ob, id, function () {
      return C.juntar([cil(0.0095, 0.0115, 0.34, 0xD9B078, 0, [0, 0, 0.09], [90, 0, 0], 12), bola(0.017, 0xC08A50, 0, [0, 0, 0.265])]);
    }, M, {
      g: 'baqueta',
      linea: 0.0010
    });
  };
  // el guache: el tubo de metal con semillas; el eje es X
  G.guache = function (ob, id, M) {
    pon(ob, id, function () {
      var L = [cil(0.050, 0.050, 0.36, 0xD4D9DE, 3, [0, 0, 0], [0, 0, 90], 32)],
        i;
      [-0.18, -0.09, 0, 0.09, 0.18].forEach(function (x) {
        L.push({
          geo: new (T3().TorusGeometry)(0.051, 0.0042, 6, 32),
          color: 0x9AA2AA,
          tipo: 3,
          p: [x, 0, 0],
          r: [0, 90, 0]
        });
      });
      return C.juntar(L);
    }, M, {
      g: 'guache',
      linea: 0.0011
    });
  };
})(window);
