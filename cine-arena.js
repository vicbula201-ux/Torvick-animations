/* GENERADO por compilar.js desde cine-arena.jsx — no editar a mano. */
/* ============================================================
   CINE-ARENA — agrega a window.CINE el desierto de Huacachina y el sandboard
     C.altoHuaca(x, z)           la laguna (agua en y = 0, centro en 0, 0), el anillo de tierra plana y las dunas gigantes.
                                 El filo de la duna de bajar queda en z = -213 y se baja hacia +z, con el oasis al frente.
     C.SITIO.huaca(z, o)         el lugar, con la malla fina en torno a (o.x, z); o.alto: otra altura (peraltes)
     G.oasis(ob)                 palmas, casas, paseo y botes alrededor del agua
     G.puertaEsl(ob, id, p, ry, color, vence)   puerta triangular de eslalon; vence: grados que cede al golpe
     G.arcoInfla(ob, id, p, ry, texto, o)       arco inflado con su letrero
     G.cajonPista / G.baranda / G.rampa(ob, id, M, o)   los modulos del parque
     G.arenero(ob, id, M, o)     el carro tubular de las dunas (frente +z, el piso en y = 0); o.gira: grados de las ruedas
     C.riel(al, f, o)            quien baja en la tabla: f(u) -> { x, z, y, alza, aire, gira, cab, agacha, manos }; da pose, tabla, surco, polvo
   Todo es dibujo propio, sin logos.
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
    P = C.pieza,
    G2R = Math.PI / 180,
    PI2 = Math.PI * 2;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    mez = ve.mez,
    norma = ve.norma,
    cruz = ve.cruz,
    dot = ve.dot,
    caja = P.caja,
    cil = P.cil,
    pon = P.pon,
    U = [0, 1, 0],
    L0 = {
      linea: 0,
      sombra: false
    },
    col = C.colorL;
  var ARE = [0.80, 0.55, 0.30];

  /* ---------------- el terreno ---------------- */
  C.altoHuaca = function (x, z) {
    var r = Math.sqrt(x * x + z * z),
      a = Math.atan2(x, z),
      rc = 212 + 16 * Math.sin(2 * a + 0.6) + 9 * Math.sin(5 * a + 2),
      H = 74 + 13 * Math.sin(a - 1.5708) + 7 * Math.sin(3 * a + 1),
      el = Math.sqrt(x * x / 3136 + z * z / 900);
    var h = el < 1 ? -1.5 * (1 - el * el) : 1.0 * suave(1, 1.3, el),
      t = (r - 74) / (rc - 74),
      d = r - rc;
    if (t > 0) {
      if (d <= 0) h += H * Math.pow(t, 1.12);else h += H - 27 * (1 - Math.exp(-d / 62));
      h += (C.fbm(x / 11, z / 11 + 3, 3) - 0.5) * 0.55 * suave(0, 0.12, t);
    }
    if (d > 6) h += (C.dunas(x, z, {
      L: 120,
      H: 26,
      a: 24,
      sem: 4
    }) - 9) * suave(10, 110, d);
    return h;
  };
  // el filo de la duna grande: la z para una x
  C.filoHuaca = function (x) {
    var z = -213,
      i;
    for (i = 0; i < 6; i++) {
      var a = Math.atan2(x, z),
        rc = 212 + 16 * Math.sin(2 * a + 0.6) + 9 * Math.sin(5 * a + 2);
      z = -Math.sqrt(rc * rc - x * x);
    }
    return z;
  };
  C.SITIO.huaca = function (z, o) {
    o = Object.assign({
      x: 0,
      largo: [-26, 60],
      ancho: [-14, 14],
      paso: 0.42
    }, o || {});
    return Object.assign({
      alto: C.altoHuaca,
      centro: [o.x, z],
      rumbo: 0,
      lejos: 900,
      ondas: 0.55,
      arena: 0xE6B87E,
      arena2: 0xCF9A60,
      mar: {
        y: 0,
        centro: [0, 0],
        largo: [-32, 32],
        ancho: [-58, 58],
        paso: 1.1,
        lejos: 70,
        olas: 0.05,
        color: 0x37805C,
        color2: 0x9ACB88,
        playa: function () {
          return 0;
        }
      }
    }, o);
  };

  /* ---------------- el oasis ---------------- */
  function elipse(a, k) {
    return [Math.sin(a) * 56 * k, Math.cos(a) * 30 * k];
  }
  G.oasis = function (ob, o) {
    o = o || {};
    var al = C.altoHuaca;
    pon(ob, 'oa-palmas', function () {
      var L = [],
        i;
      for (i = 0; i < 64; i++) {
        var a = i / 64 * PI2 + 0.08 * azar(i),
          k = 1.10 + (i % 3 ? 0.10 : 0.42) * azar(i + 9) + (i % 3 ? 0 : 0.12),
          p = elipse(a, k);
        if (p[1] < -29 && p[0] > -7 && p[0] < 11) continue;
        L.push([p[0], p[1], 6.5 + 6 * azar(i * 3.1), i]);
      }
      return C.palmeras(L, al, {
        lod: true
      });
    }, null, L0);
    pon(ob, 'oa-matas', function () {
      var L = [],
        i;
      for (i = 0; i < 150; i++) {
        var a = azar(i * 1.7) * PI2,
          k = 1.05 + 0.75 * azar(i * 2.9),
          p = elipse(a, k);
        if (p[1] < -29 && p[1] > -44 && Math.abs(p[0]) < 14) continue;
        L.push([p[0], p[1], 0.8 + 2.4 * azar(i * 4.1) * azar(i + 3), i]);
      }
      return C.arbustos(L, al, {
        tonos: [0x4C7032, 0x627F3A, 0x3A5C2A]
      });
    }, null, L0);
    // el paseo: una losa con su borde, las juntas y la baranda del lado del agua
    pon(ob, 'oa-paseo', function () {
      var m = new C.Malla(),
        n = 240,
        i,
        j,
        pt = function (a, k, y) {
          var p = elipse(a, k);
          return [p[0], y, p[1]];
        },
        bl = col(0xF4EBD8);
      C.lamina(m, n * 2, 7, function (u, v) {
        return pt(u * PI2, 1.045 + 0.085 * v, 0.64);
      }, function (u, v) {
        var q = Math.floor(u * 160) + Math.floor(v * 2.99);
        return q % 2 ? 0xDCC9A5 : 0xC2A97E;
      }, 0, 0.01);
      [[1.130, -1.2, 0.64], [1.045, -0.6, 0.64]].forEach(function (q) {
        C.lamina(m, n, 1, function (u, v) {
          return pt(u * PI2, q[0], lerp(q[1], q[2], v));
        }, 0xB59B74, 0, 0.02);
      });
      for (i = 0; i < n; i++) {
        var a = i / n * PI2,
          b = (i + 1) / n * PI2;
        m.viga(pt(a, 1.126, 0.68), pt(b, 1.126, 0.68), 0.16, 0.07, col(0xE8DCC2), 0);
        if (i % 2) continue;
        b = (i + 2) / n * PI2;
        m.viga(pt(a, 1.052, 1.44), pt(b, 1.052, 1.44), 0.05, 0.035, bl, 0);
        m.viga(pt(a, 1.052, 0.80), pt(b, 1.052, 0.80), 0.025, 0.022, bl, 0);
        m.viga(pt(a, 1.052, 0.5), pt(a, 1.052, 1.44), 0.055, 0.055, bl, 0, [0, 0, 1]);
        for (j = 1; j < 5; j++) {
          var c = lerp(a, b, j / 5);
          m.viga(pt(c, 1.052, 0.80), pt(c, 1.052, 1.42), 0.014, 0.014, bl, 0, [0, 0, 1]);
        }
      }
      return m.geo();
    }, null, L0);
    pon(ob, 'oa-casas', function () {
      var Q = [],
        T = [0xF0E4CC, 0xE2A86A, 0xD9794A, 0xF4EFE4, 0xCF9A5A, 0xE8C98E],
        i,
        j,
        l;
      for (i = 0; i < 26; i++) {
        var a = i / 26 * PI2 + 0.1 * azar(i * 3),
          k = 1.62 + 0.30 * azar(i * 7),
          p = elipse(a, k);
        if (Math.abs(p[0]) < 13 && p[1] < 0 && !o.todas) continue;
        var pis = 1 + Math.floor(azar(i * 5.3) * 2.99),
          w = 6 + 5 * azar(i * 2.1),
          d = 5 + 3 * azar(i * 2.7),
          h = pis * 3.1,
          ry = Math.atan2(-p[0], -p[1]),
          c = T[i % 6],
          y = al(p[0], p[1]) - 0.4,
          M = new global.THREE.Matrix4().makeRotationY(ry);
        M.setPosition(p[0], y, p[1]);
        var g = [caja(w, h, d, c, 0, [0, h / 2, 0]), caja(w + 0.4, 0.3, d + 0.4, 0xF7F0E2, 0, [0, h + 0.1, 0])];
        for (l = 0; l < pis; l++) for (j = 0; j < 3; j++) {
          g.push(caja(0.95, 1.5, 0.1, 0x3C4A52, 12, [(j - 1) * w * 0.31, l * 3.1 + 1.65, d / 2 + 0.02]));
          if (l) g.push(caja(1.5, 0.75, 0.6, 0xF7F0E2, 0, [(j - 1) * w * 0.31, l * 3.1 + 0.55, d / 2 + 0.3]));
        }
        if (i % 3 === 0) g.push(caja(w * 0.9, 0.12, 2.6, 0xB5503A, 0, [0, 2.75, d / 2 + 1.3]));
        var J = C.juntar(g);
        J.applyMatrix4(M);
        Q.push({
          geo: J,
          propio: true,
          color: 0,
          tipo: 0
        });
      }
      return C.juntar(Q);
    }, null, {
      linea: 0.0009,
      sombra: false
    });
    pon(ob, o.despeja ? 'oa-botesL' : 'oa-botes', function () {
      var m = new C.Malla(),
        T = [0xE03A2F, 0xFFC800, 0x2B6FC4, 0x16A06A, 0xF4F1EA],
        i;
      for (i = 0; i < 11; i++) {
        var a = azar(i * 3.3) * PI2,
          k = 0.25 + 0.6 * azar(i * 4.7),
          p = o.despeja ? [-8 - 34 * azar(i * 4.7), 4 + 15 * azar(i * 3.3)] : elipse(a, k),
          an = azar(i) * 6.28,
          X = [Math.cos(an), 0, Math.sin(an)],
          Zz = [-X[2], 0, X[0]],
          c = T[i % 5];
        C.lamina(m, 12, 8, function (u, v) {
          var x = (u - 0.5) * 3.4,
            b = 0.72 * Math.sqrt(Math.max(0.0001, 1 - Math.pow(Math.abs(u - 0.5) * 2, 2.6))),
            g = (v - 0.5) * Math.PI;
          return add([p[0], 0.42 - 0.55 * Math.cos(g) + 0.14 * Math.pow(Math.abs(u - 0.5) * 2, 3), p[1]], add(mul(X, x), mul(Zz, Math.sin(g) * b)));
        }, c, 12, 0.05);
      }
      return m.geo();
    }, null, {
      linea: 0.0010,
      sombra: false
    });
    if (o.gente !== false) pon(ob, 'oa-gente', function () {
      var L = [],
        i;
      for (i = 0; i < 60; i++) {
        var a = azar(i * 5.7) * PI2,
          p = elipse(a, 1.075);
        L.push([p[0], p[1], azar(i) * 360, i, 0.64]);
      }
      return C.publico(L, null, {
        sem: 21
      });
    }, null, L0);
  };
  // las huellas de los carros en la arena, finas, de lejos: rayas que suben la duna
  G.rodadas = function (ob, id, x0, z0, z1, al) {
    pon(ob, id, function () {
      var m = new C.Malla();
      [-0.8, 0.8].forEach(function (d) {
        C.lamina(m, 60, 1, function (u, v) {
          var z = lerp(z0, z1, u),
            x = x0 + d + 5 * Math.sin(z / 21 + x0) + (v - 0.5) * 0.36;
          return [x, al(x, z) + 0.05, z];
        }, 0xC08E56, 0, 0.01);
      });
      return m.geo();
    }, null, L0);
  };

  /* ---------------- lo de la competencia ---------------- */
  G.puertaEsl = function (ob, id, p, ry, color, vence) {
    var M = C.Mr(p, vence || 0, ry || 0, 0);
    pon(ob, id, function () {
      var m = new C.Malla(),
        c = col(color),
        b = 0xF4F1EA;
      m.tubo([[0, -0.1, 0], [0, 1.55, 0]], 0.026, c, 12, 10);
      m.tubo([[0.92, -0.1, 0], [0.92, 0.62, 0]], 0.026, c, 12, 10);
      C.lamina(m, 12, 10, function (u, v) {
        var x = 0.92 * u,
          y0 = 0.16,
          y1 = lerp(1.46, 0.56, u);
        return [x, lerp(y0, y1, v), 0.035 * Math.sin(u * 5 + v * 3) * Math.sin(u * 3.14)];
      }, function (u, v) {
        return Math.abs(v - 0.5) < 0.10 ? b : color;
      }, 2, 0.012);
      return m.geo();
    }, M, {
      g: 'pe' + color,
      linea: 0.0013
    });
  };
  var _a = {};
  G.arcoInfla = function (ob, id, p, ry, texto, o) {
    o = Object.assign({
      w: 6.4,
      h: 4.2,
      r: 0.42,
      color: 0xFFC800,
      tinta: '#14110F',
      fondo: '#FFC800',
      px: 0.62,
      cw: 4.6,
      ch: 0.95
    }, o || {});
    var M = C.Mt(p, ry || 0);
    pon(ob, id, function () {
      var m = new C.Malla(),
        q = [],
        i,
        w = o.w / 2;
      q.push([-w, -0.2, 0]);
      q.push([-w, o.h * 0.55, 0]);
      for (i = 0; i <= 14; i++) {
        var a = Math.PI * (1 - i / 14);
        q.push([Math.cos(a) * w * 0.98, o.h * 0.62 + Math.pow(Math.sin(a), 0.62) * o.h * 0.38, 0]);
      }
      q.push([w, o.h * 0.55, 0]);
      q.push([w, -0.2, 0]);
      m.tubo(q, o.r, col(o.color), 2, 16);
      [-1, 1].forEach(function (s) {
        m.tubo([[s * w, 0.05, 0], [s * w, 0.55, 0]], o.r * 1.06, col(0x24262B), 2, 16);
        [-1, 1].forEach(function (f) {
          m.tubo([[s * w, o.h * 0.6, 0], [s * (w + 1.2), 0, f * 1.8]], 0.012, col(0x24262B), 0, 5);
        });
      });
      return m.geo();
    }, M, {
      g: 'ar' + o.w + o.h + o.color,
      linea: 0.0014
    });
    var S = _a[id + texto] || (_a[id + texto] = C.senal('arc' + id + texto, texto.split('|').map(function (t, i, L) {
      return [t, L.length > 1 ? i ? 0.26 : 0.40 : o.px, o.tinta, '', L.length > 1 ? i ? 0.78 : 0.34 : 0.54];
    }), o.cw, o.ch, {
      fondo: o.fondo,
      borde: '#14110F',
      y: 0,
      postes: 0
    }));
    C.ponSenal(ob, id + 'S', S, add(p, [Math.sin((ry || 0) * G2R) * (o.r + 0.08), o.h - o.ch * 0.92, Math.cos((ry || 0) * G2R) * (o.r + 0.08)]), ry || 0);
  };
  // los modulos: el largo va por z, la entrada en -z; arriba en y = alto
  G.cajonPista = function (ob, id, M, o) {
    o = Object.assign({
      l: 6,
      w: 0.62,
      h: 0.55
    }, o || {});
    pon(ob, id, function () {
      var Q = [caja(o.w - 0.04, o.h + 1.2, o.l - 0.04, 0xB67B42, 0, [0, (o.h - 1.2) / 2 - 0.02, 0]), caja(o.w - 0.10, 0.03, o.l - 0.02, 0xF4F1EA, 12, [0, o.h - 0.015, 0])],
        i;
      [-1, 1].forEach(function (s) {
        Q.push(caja(0.05, 0.05, o.l, 0x24262B, 3, [s * (o.w / 2 - 0.025), o.h - 0.02, 0]));
        for (i = 0; i < o.l / 0.75; i++) Q.push(caja(0.015, o.h - 0.08, 0.09, 0x8C5A2E, 0, [s * o.w / 2, o.h / 2 - 0.06, -o.l / 2 + 0.35 + i * 0.75]));
      });
      Q.push(caja(o.w + 0.01, 0.20, o.l * 0.42, 0xFFC800, 12, [0, o.h - 0.24, 0]));
      return C.juntar(Q);
    }, M, {
      g: 'cj' + o.l + o.h,
      linea: 0.0014
    });
  };
  G.baranda = function (ob, id, M, o) {
    o = Object.assign({
      l: 7,
      h: 0.70
    }, o || {});
    pon(ob, id, function () {
      var m = new C.Malla(),
        c = col(0xE03A2F),
        b = col(0x24262B),
        i;
      m.tubo([[0, o.h - 0.045, -o.l / 2 - 0.5], [0, o.h - 0.045, -o.l / 2], [0, o.h - 0.045, o.l / 2], [0, o.h - 0.045, o.l / 2 + 0.5]], 0.045, c, 12, 12);
      for (i = 0; i < 4; i++) {
        var z = -o.l / 2 + o.l * i / 3;
        m.tubo([[0, o.h - 0.05, z], [0, -0.7, z]], 0.034, b, 3, 10);
      }
      return m.geo();
    }, M, {
      g: 'ba' + o.l + o.h,
      linea: 0.0014
    });
  };
  // la rampa: pared curva; el labio en z = +l/2 a la altura h
  G.rampa = function (ob, id, M, o) {
    o = Object.assign({
      l: 7,
      w: 3.4,
      h: 2.0,
      e: 1.9
    }, o || {});
    pon(ob, id, function () {
      var m = new C.Malla(),
        y = function (u) {
          return o.h * Math.pow(u, o.e) + 0.05;
        },
        i,
        n = 26,
        w = o.w / 2;
      C.lamina(m, n, 6, function (u, v) {
        return [(v - 0.5) * o.w, y(u), (u - 0.5) * o.l];
      }, function (u) {
        return Math.floor(u * 13) % 2 ? 0xC58A50 : 0xB87C42;
      }, 0, 0.04);
      [-1, 1].forEach(function (s) {
        C.lamina(m, n, 4, function (u, v) {
          return [s * w, lerp(-1.6, y(u) - 0.02, v), (u - 0.5) * o.l];
        }, 0x9A6434, 0, 0.03);
        m.tubo([0, 0.2, 0.4, 0.6, 0.8, 1].map(function (u) {
          return [s * w, y(u), (u - 0.5) * o.l];
        }), 0.05, col(0x24262B), 0, 8);
      });
      for (i = 0; i <= 5; i++) {
        var x = lerp(-w + 0.1, w - 0.1, i / 5);
        m.viga([x, -1.6, o.l / 2 - 0.08], [x, o.h, o.l / 2 - 0.08], 0.06, 0.06, col(0x8C5A2E), 0);
      }
      C.lamina(m, 2, 2, function (u, v) {
        return [(u - 0.5) * o.w, lerp(o.h - 0.55, o.h - 0.02, v), o.l / 2 + 0.01];
      }, 0xFFC800, 12, 0.03);
      return m.geo();
    }, M, {
      g: 'ra' + o.l + o.h + o.e,
      linea: 0.0014
    });
  };
  // el arenero: carro tubular; el piso en y = 0, mira a +z
  G.arenero = function (ob, id, M, o) {
    o = Object.assign({
      gira: 0,
      color: 0xFFC800
    }, o || {});
    pon(ob, id, function () {
      var m = new C.Malla(),
        c = col(o.color),
        n = col(0x24262B),
        t = function (p, r, cc) {
          m.tubo(p, r || 0.034, cc || c, 12, 10);
        },
        Q;
      [-1, 1].forEach(function (s) {
        t([[s * 0.62, 0.52, 1.75], [s * 0.72, 0.48, 1.0], [s * 0.78, 0.46, -1.0], [s * 0.66, 0.62, -1.95]]);
        t([[s * 0.60, 0.70, 1.72], [s * 0.70, 1.02, 0.85], [s * 0.68, 1.92, 0.28], [s * 0.68, 2.00, -0.9], [s * 0.66, 1.25, -1.7], [s * 0.62, 0.70, -1.95]]);
        t([[s * 0.78, 0.48, -0.15], [s * 0.70, 1.94, -0.35]]);
        t([[s * 0.70, 1.02, 0.85], [s * 0.78, 1.0, -0.2], [s * 0.70, 1.2, -1.65]]);
        t([[s * 0.4, 0.5, 1.4], [s * 0.86, 0.46, 1.35]], 0.04, n);
        t([[s * 0.4, 0.55, -1.35], [s * 0.86, 0.52, -1.35]], 0.05, n);
        t([[s * 0.45, 1.0, 1.1], [s * 0.80, 0.52, 1.35]], 0.045, col(0xE03A2F));
        t([[s * 0.55, 1.35, -1.2], [s * 0.82, 0.58, -1.35]], 0.05, col(0xE03A2F));
      });
      [[0.52, 1.75], [0.70, 1.72], [1.02, 0.85], [1.92, 0.28], [2.0, -0.9], [1.25, -1.7]].forEach(function (q) {
        t([[-0.66, q[0], q[1]], [0.66, q[0], q[1]]]);
      });
      t([[-0.66, 2.02, 0.2], [-0.35, 2.10, 0.22], [0.35, 2.10, 0.22], [0.66, 2.02, 0.2]], 0.022, n);
      Q = [{
        geo: m.geo(),
        propio: true,
        color: 0,
        tipo: 0
      }, caja(1.30, 0.05, 2.6, 0x3A3D44, 0, [0, 0.46, 0]), caja(0.95, 0.5, 0.7, 0x4A4D55, 3, [0, 0.82, -1.5])];
      [-0.33, 0.33].forEach(function (x) {
        Q.push(P.blando(0.52, 0.16, 0.52, 0.06, 0x24262B, 0, [x, 0.62, -0.30]), P.blando(0.52, 0.78, 0.15, 0.06, 0x24262B, 0, [x, 1.02, -0.58], [-9, 0, 0]));
      });
      [-0.45, -0.15, 0.15, 0.45].forEach(function (x) {
        Q.push(cil(0.085, 0.085, 0.07, 0xFFF4D0, 7, [x, 2.16, 0.25], [90, 0, 0], 16));
      });
      [-0.32, 0.32].forEach(function (x) {
        Q.push(cil(0.10, 0.10, 0.08, 0xFFF4D0, 12, [x, 0.80, 1.72], [90, 0, 0], 16));
      });
      return C.juntar(Q);
    }, M, {
      g: 'are' + o.color,
      linea: 0.0014
    });
    pon(ob, id + 'v', function () {
      var m = new C.Malla(),
        q = [],
        i;
      for (i = 0; i <= 20; i++) {
        var a = i / 20 * PI2;
        q.push([0.33 + Math.cos(a) * 0.165, 1.09 + Math.sin(a) * 0.150, 0.33 - Math.sin(a) * 0.070]);
      }
      m.tubo(q, 0.015, col(0x24262B), 0, 8);
      m.tubo([[0.33, 1.09, 0.33], [0.33, 0.95, 0.72]], 0.022, col(0x24262B), 0, 8);
      return m.geo();
    }, M, {
      linea: 0.0011
    });
    [[-0.98, 1.35, 0.40, 0.26], [0.98, 1.35, 0.40, 0.26], [-1.00, -1.35, 0.48, 0.40], [1.00, -1.35, 0.48, 0.40]].forEach(function (w, i) {
      var R = new global.THREE.Matrix4().multiplyMatrices(M, C.Mr([w[0], w[2] + 0.02, w[1]], o.gira * 0.45 / w[2], 0, 0));
      pon(ob, id + 'r' + i, function () {
        return C.juntar(C.llantaReal(w[2], w[3], {
          aro: 0.56,
          rayos: 5,
          tacos: w[3] > 0.3 ? 26 : 30,
          alto: 0.055,
          ancho: 0.44,
          color: 0xD9DDE0
        }));
      }, R, {
        g: 'arr' + w[2],
        linea: 0.0013
      });
    });
  };

  /* ---------------- bajar en la tabla ---------------- */
  // f(u) -> { x, z, alza (sobre la arena), y (fija), aire 0..1, gira (sobre la tabla), cab (voltereta hacia adelante), agacha, manos, gc, viento, canto }
  C.riel = function (al, f, o) {
    o = Object.assign({
      lado: 1,
      canto: 0.62,
      h: 0.045,
      rumbo: [0, 0, 1]
    }, o || {});
    var en0 = null,
      q0 = null;
    var pos = function (u) {
      var r = f(u);
      return [r.x, r.y != null ? r.y : al(r.x, r.z) + (r.alza || 0), r.z];
    };
    var nor = function (x, z) {
      var e = 0.35;
      return norma([-(al(x + e, z) - al(x - e, z)) / (2 * e), 1, -(al(x, z + e) - al(x, z - e)) / (2 * e)]);
    };
    var base = function (u) {
      var r = f(u),
        h = o.h,
        a = pos(u - h),
        b = pos(u),
        c = pos(u + h),
        V = mul(sub(c, a), 0.5 / h),
        A = mul(sub(add(a, c), mul(b, 2)), 1 / (h * h)),
        n = norma(mez(nor(r.x, r.z), U, clamp(r.aire || 0, 0, 1) * 0.85)),
        hu = norma([V[0] + o.rumbo[0] * 0.35, 0, V[2] + o.rumbo[2] * 0.35]),
        pl = norma(sub(hu, mul(n, dot(hu, n)))),
        X = norma(add(mul(V, 1 - 0.55 * (r.aire || 0)), mul(pl, 0.5))),
        L,
        Y;
      X = norma(sub(X, mul(n, dot(X, n) * (1 - 0.6 * (r.aire || 0)))));
      L = norma(cruz(X, n));
      Y = norma(cruz(L, X));
      if (dot(Y, U) < 0) Y = mul(Y, -1);
      var Lh = norma([L[0], 0, L[2]]),
        al2 = clamp(A[0] * Lh[0] + A[2] * Lh[2], -16, 16) * (1 - (r.aire || 0)) * (r.modulo ? 0 : 1);
      Y = norma(add(mul(Y, 9.8), mul(L, al2 * (r.canto == null ? o.canto : r.canto))));
      return {
        r: r,
        p: b,
        V: V,
        X: X,
        Y: Y,
        L: L,
        A: al2,
        n: n
      };
    };
    var en = function (u) {
      if (u === en0) return q0;
      var b = base(u),
        r = b.r,
        X = b.X,
        Y = b.Y,
        Zz = norma(cruz(X, Y)),
        g = function (e, k) {
          X = C.giraV(X, e, k * G2R);
          Y = C.giraV(Y, e, k * G2R);
          Zz = C.giraV(Zz, e, k * G2R);
        },
        ag = r.agacha == null ? 0.45 : r.agacha,
        vi = r.viento == null ? 0.8 : r.viento,
        lat = Zz.slice();
      if (r.gira) g(Y.slice(), r.gira);
      if (r.cab) g(lat, r.cab);
      if (r.rola) g(b.X, r.rola);
      var h = 0.775 - 0.24 * ag + 0.012 * vi * Math.sin(u * 5.3 + (o.f || 0)),
        E = o.lado < 0 ? {
          X: mul(X, -1),
          Y: Y,
          Z: mul(Zz, -1)
        } : {
          X: X,
          Y: Y,
          Z: Zz
        },
        H = h + 0.125,
        c0 = r.cab || r.rola ? add(b.p, mul(b.Y, H * 0.62)) : null,
        p = c0 ? add(c0, mul(Y, H * 0.38)) : add(b.p, mul(Y, H));
      var q = C.enTabla(u, {
        p: p,
        E: E,
        agacha: ag,
        frente: o.lado < 0 ? -1 : 1,
        gc: r.gc,
        viento: vi,
        manos: r.manos,
        f: o.f || 0,
        tuerce: r.tuerce == null ? 1 : r.tuerce
      });
      if (r.cara) q.cabeza = [q.cabeza[0] + r.cara, q.cabeza[1], q.cabeza[2]];
      if (o.lado < 0) {
        var m = q.M.elements;
        for (var i = 0; i < 3; i++) {
          m[i] *= -1;
          m[8 + i] *= -1;
        }
      }
      q.suelo = b.p;
      q.base = b;
      en0 = u;
      q0 = q;
      return q;
    };
    return {
      f: f,
      pos: pos,
      base: base,
      pose: en,
      o: function (u) {
        return en(u).o;
      },
      M: function (u) {
        return en(u).M;
      },
      tabla: function (ob, u, id, cs) {
        G.tablaCielo(ob, id || 'tabla', en(u).M, cs || o.cs);
      },
      // el surco que deja: tramos fijos en la arena, solo los ya recorridos
      surco: function (ob, u, id, d) {
        d = d || 0;
        var dt = 0.07,
          j0 = Math.floor((o.desde == null ? -0.8 : o.desde) / dt),
          j1 = Math.floor((u - 0.02) / dt),
          j;
        for (j = j0; j < j1; j++) {
          var r = f(j * dt);
          if ((r.aire || 0) > 0.05 || r.modulo || (f((j + 1) * dt).aire || 0) > 0.05) continue;
          pon(ob, (id || 'su') + j, function (j) {
            return function () {
              var m = new C.Malla(),
                c = 0xB88A58,
                b = 0xE2BA84;
              C.lamina(m, 3, 6, function (a, v) {
                var t = (j + a) * dt,
                  p = pos(t),
                  B = base(t),
                  an = 0.11 + 0.08 * Math.min(1, Math.abs(B.A) / 9),
                  s = (v - 0.5) * 2,
                  x = p[0] + B.L[0] * s * an * 1.35,
                  z = p[2] + B.L[2] * s * an * 1.35;
                return [x, al(x, z) + 0.022 + 0.028 * Math.exp(-Math.pow((Math.abs(s) - 0.82) / 0.16, 2)), z];
              }, function (a, v) {
                return Math.abs(v - 0.5) > 0.36 ? b : c;
              }, 0, 0.004);
              return m.geo();
            };
          }(j), null, L0);
        }
      },
      // la arena que levanta el canto
      polvo: function (e, u, k) {
        k = Object.assign({
          n: 260,
          ritmo: 420,
          vida: 0.75,
          alto: 1,
          tam: 1,
          k: 1
        }, k || {});
        var j0 = Math.floor(u * k.ritmo),
          i;
        for (i = 0; i < k.n; i++) {
          var j = j0 - i,
            t = j / k.ritmo,
            te = u - t;
          if (te < 0 || te > k.vida || t < (o.desde == null ? -0.8 : o.desde)) continue;
          var r = f(t);
          if ((r.aire || 0) > 0.05 || r.modulo) continue;
          var B = i % 6 ? B0 && B0.t === Math.floor(t * 40) ? B0.b : (B0 = {
              t: Math.floor(t * 40),
              b: base(t)
            }).b : base(t),
            s = j * 3.17 + (o.f || 0) * 31,
            fu = 0.30 + Math.min(1.5, Math.abs(B.A) / 8),
            si = B.A >= 0 ? -1 : 1,
            nube = j % 3 === 0,
            a1 = azar(s),
            a2 = azar(s + 1),
            a3 = azar(s + 2),
            v = [0, 0, 0],
            q = 0,
            p = add(B.p, mul(B.X, -0.35 + 0.8 * a3));
          for (q = 0; q < 3; q++) v[q] = B.V[q] * (0.20 + 0.28 * a2) + B.L[q] * si * fu * (1.0 + 2.6 * a1);
          v[1] += fu * k.alto * (0.8 + 2.4 * a2);
          p = add(p, mul(B.L, si * 0.14));
          var x = p[0] + v[0] * te,
            z = p[2] + v[2] * te,
            y = p[1] + v[1] * te - (nube ? 1.6 : 4.9) * te * te;
          if (nube) e(x, y + 0.06, z, (0.08 + 0.72 * Math.pow(te / k.vida, 0.6)) * k.tam * (0.6 + 0.5 * a3), a1 * 6, 1, 0, a2 * 9, ARE[0] * (0.72 + 0.46 * a1), ARE[1] * (0.70 + 0.46 * a1), ARE[2] * (0.66 + 0.5 * a1), 0.66 * k.k * Math.min(1, fu) * Math.pow(1 - te / k.vida, 1.2));else if (y > al(x, z) - 0.05) e(x, y, z, (0.005 + 0.014 * a3 * a1) * k.tam, 0, 1.4, 1, 0, ARE[0] * (0.62 + 0.55 * a2), ARE[1] * (0.60 + 0.52 * a2), ARE[2] * (0.55 + 0.5 * a2), 0.95);
        }
      }
    };
    var B0;
  };
  // el golpe al caer en la arena
  C.golpeArena = function (e, p, te, o) {
    o = Object.assign({
      n: 420,
      nubes: 40,
      v: 4.2,
      sem: 7,
      dir: [0, 0.2, 0.7],
      tam: 1.5,
      vida: 1.3
    }, o || {});
    if (te < 0) return;
    var i, s;
    for (i = 0; i < o.nubes; i++) {
      s = o.sem * 77 + i * 5.1;
      var vi = o.vida * (0.55 + 0.7 * azar(s)),
        w = te / vi;
      if (w >= 1) continue;
      var an = azar(s + 1) * 6.283,
        v = o.v * (0.35 + 0.8 * azar(s + 2)),
        fr = (1 - Math.exp(-te * 2.6)) / 2.6,
        a = azar(s + 6);
      e(p[0] + (Math.cos(an) * v * 0.8 + o.dir[0] * v) * fr, p[1] + 0.05 + (0.35 + 1.15 * azar(s + 3)) * v * fr * (1 + o.dir[1]) - 0.7 * te * te, p[2] + (Math.sin(an) * v * 0.8 + o.dir[2] * v) * fr, (0.10 + 0.52 * Math.pow(w, 0.5) * (0.6 + 0.6 * azar(s + 4))) * o.tam, an, 1, 0, azar(s + 5) * 9, ARE[0] * (0.70 + 0.5 * a), ARE[1] * (0.68 + 0.5 * a), ARE[2] * (0.64 + 0.52 * a), 0.78 * Math.pow(1 - w, 1.3) * suave(0, 0.03, w));
    }
    for (i = 0; i < o.n; i++) {
      s = o.sem * 131 + 9000 + i * 2.7;
      an = azar(s) * 6.283;
      v = o.v * (0.35 + 1.15 * Math.pow(azar(s + 1), 1.3));
      var el = 0.45 + 0.95 * azar(s + 2),
        y = Math.sin(el) * v * (1 + o.dir[1]) * te - 4.6 * te * te;
      if (y < -0.4) continue;
      a = azar(s + 5);
      e(p[0] + (Math.cos(an) * Math.cos(el) * 0.8 + o.dir[0]) * v * te, p[1] + 0.02 + y, p[2] + (Math.sin(an) * Math.cos(el) * 0.8 + o.dir[2]) * v * te, (0.004 + 0.012 * azar(s + 3) * azar(s + 4)) * o.tam, 0, 1.3, 1, 0, ARE[0] * (0.6 + 0.6 * a), ARE[1] * (0.58 + 0.58 * a), ARE[2] * (0.54 + 0.56 * a), 1);
    }
  };

  /* ---------------- las luces ---------------- */
  LUZ.huaca = Object.assign({}, LUZ.dia, {
    sol: [-0.62, 0.50, 0.44],
    solK: 1.95,
    dens: 0.0011,
    niebla: 0xEED3AC,
    blando: 0.012
  });
  LUZ.huacaOro = Object.assign({}, LUZ.dorada, {
    sol: [-0.80, 0.30, 0.42],
    dens: 0.0014,
    solK: 2.2
  });
  LUZ.huacaOcaso = Object.assign({}, LUZ.dorada, {
    sol: [0.60, 0.30, -0.74],
    dens: 0.0016,
    solK: 2.1
  });
})(window);
