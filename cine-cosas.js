/* GENERADO por compilar.js desde cine-cosas.jsx — no editar a mano. */
/* ============================================================
   CINE-COSAS — agrega a window.CINE.G las cosas para vender y para explicar: el celular y el portatil con una pagina
   real en la pantalla, el libro con su portada, las hojas sueltas, la balanza, la cama y la alcoba de noche, el espejo,
   el muslo de pollo y el corbatin. Va despues de cine-mando.js. Las imagenes salen de window.PANTALLAS
   (herramientas/pantallas.js), porque bajo file:// una textura suelta no carga.

     G.celular(ob, id, M, 'movil', v)      1 m de alto; v: 0 arriba de la pagina .. 1 abajo
     G.portatil(ob, id, p, ry, k, 'inicio')
     G.libro(ob, id, M, 'portada')         1 m de alto, la portada mira a +z
     G.hoja(ob, id, M, 'hoja1')
     G.balanza(ob, id, p, ry, k)           k: -1 baja el plato de -x .. 1 baja el de +x -> { L, R } el centro de cada plato
     G.banano(ob, id, M)                   a medio pelar, para el agarre 'mango' (C.enMano)
     G.cama(ob, id, p, ry)                 el colchon a y 0.45, la cabecera a -z
     G.alcoba(ob)  C.SITIO.alcoba  LUZ.alcoba
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
    ve = K.vec,
    clamp = C.clamp,
    lerp = C.lerp,
    azar = C.azar,
    LUZ = C.LUZ,
    G = C.G,
    P = C.pieza,
    G2R = C.G2R;
  var caja = P.caja,
    cil = P.cil,
    bola = P.bola,
    torno = P.torno,
    blando = P.blando,
    pon = P.pon,
    add = ve.add;
  var AM = 0xFFC800,
    RO = 0xD9362B,
    NE = 0x26272B,
    TI = 0x14110F,
    BL = 0xF4F1EA,
    AC = 0xB9BEC4,
    VE = 0x14905F,
    MA = 0x8A5C3A;
  function T3() {
    return global.THREE;
  }

  // el banano a medio pelar: abajo la cascara, arriba la pulpa y cuatro tiras abiertas
  G.banano = function (ob, id, M) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        cu = function (y) {
          return -1.6 * (y - 0.01) * (y - 0.01);
        },
        pt = function (y) {
          return [0, y, cu(y)];
        },
        L = [],
        i,
        k,
        A = C.colorL(0xFFD23A),
        Pu = C.colorL(0xFFF6D8),
        Ti = C.colorL(0x6A4A22),
        DE = C.colorL(0xFFF0B8);
      for (i = 0; i <= 10; i++) L.push(pt(-0.082 + 0.130 * i / 10));
      m.tubo(L, function (u) {
        return 0.0060 + 0.0122 * Math.pow(Math.sin(Math.PI * clamp(0.10 + 0.52 * u, 0, 1)), 0.7);
      }, A, 0, 10);
      m.tubo([pt(-0.100), pt(-0.090), pt(-0.081)], 0.0052, Ti, 0, 8);
      L = [];
      for (i = 0; i <= 10; i++) L.push(pt(0.040 + 0.078 * i / 10));
      m.tubo(L, function (u) {
        return 0.0155 * Math.sqrt(Math.max(0.02, 1 - Math.pow(u, 3.2)));
      }, Pu, 0, 12);
      for (k = 0; k < 4; k++) {
        var an = 0.785 + k * 1.5708,
          d = [Math.cos(an), 0, Math.sin(an)],
          la = [-d[2], 0, d[0]],
          ant = null;
        for (i = 0; i <= 8; i++) {
          var u = i / 8,
            r = 0.0165 + 0.050 * Math.sin(u * 1.45),
            y = 0.046 + 0.012 * Math.sin(u * 2.6) - 0.045 * u * u,
            w = 0.0125 * (1 - 0.75 * u * u),
            c = add([0, y, cu(0.046)], [d[0] * r, 0, d[2] * r]),
            N = ve.norma(add([0, 1, 0], [d[0] * u * 0.9, 0, d[2] * u * 0.9])),
            q = [-1, 1].map(function (s) {
              var p = add(c, [la[0] * w * s, 0, la[2] * w * s]);
              return [m.v(p, N, DE, 0), m.v(add(p, [-N[0] * 0.0016, -N[1] * 0.0016, -N[2] * 0.0016]), [-N[0], -N[1], -N[2]], A, 0)];
            });
          if (ant) {
            m.cuad(ant[1][0], q[1][0], q[0][0], ant[0][0]);
            m.cuad(ant[0][1], q[0][1], q[1][1], ant[1][1]);
            m.cuad(ant[0][0], q[0][0], q[0][1], ant[0][1]);
            m.cuad(ant[1][1], q[1][1], q[1][0], ant[1][0]);
          }
          ant = q;
        }
      }
      return m.geo();
    }, M, {
      linea: 0.0008
    });
  };

  /* ---------------- las imagenes: se decodifican al cargar la pagina y la textura se crea al primer uso ---------------- */
  var _im = {},
    _tx = {};
  Object.keys(global.PANTALLAS || {}).forEach(function (n) {
    var i = new Image();
    i.src = global.PANTALLAS[n].src;
    _im[n] = i;
  });
  C.imagen = function (n) {
    if (_tx[n]) return _tx[n];
    var i = _im[n],
      t = new (T3().Texture)(i);
    t.minFilter = T3().LinearMipmapLinearFilter;
    t.anisotropy = 8;
    if (i.complete && i.naturalWidth) t.needsUpdate = true;else i.addEventListener('load', function () {
      t.needsUpdate = true;
    });
    return _tx[n] = t;
  };
  function forma(w, h, r) {
    var s = new (T3().Shape)(),
      x = w / 2,
      y = h / 2;
    s.moveTo(-x + r, -y);
    s.lineTo(x - r, -y);
    s.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
    s.lineTo(x, y - r);
    s.absarc(x - r, y - r, r, 0, Math.PI / 2);
    s.lineTo(-x + r, y);
    s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
    s.lineTo(-x, -y + r);
    s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
    return s;
  }
  // una placa de esquinas redondas: z de -g/2 a g/2, con el canto apenas matado
  function placa(w, h, r, g, b) {
    b = b == null ? g * 0.22 : b;
    var q = new (T3().ExtrudeGeometry)(forma(w - 2 * b, h - 2 * b, Math.max(0.001, r - b)), {
      depth: g - 2 * b,
      bevelEnabled: b > 0,
      bevelSize: b,
      bevelThickness: b,
      bevelSegments: 3,
      curveSegments: 10
    });
    q.translate(0, 0, -g / 2 + b);
    return q;
  }
  C.placa = placa;
  G.celular = function (ob, id, M, img, v) {
    var W = 0.445,
      H = 0.963,
      q = global.PANTALLAS[img],
      T = W * q.h / q.w,
      y = H / 2 - T + clamp(v || 0, 0, 1) * (T - H);
    pon(ob, id, function () {
      return C.juntar([{
        geo: placa(W + 0.040, H + 0.040, 0.075, 0.050),
        color: NE,
        tipo: 3
      }, {
        geo: new (T3().ShapeGeometry)(forma(W, H, 0.056), 10),
        color: 0xFFFFFF,
        tipo: 8,
        p: [0, 0, 0.0262]
      }, {
        geo: new (T3().ShapeGeometry)(forma(0.120, 0.032, 0.015), 8),
        color: TI,
        tipo: 0,
        p: [0, H / 2 - 0.026, 0.0270]
      }, caja(0.008, 0.10, 0.014, 0x4A4D55, 3, [W / 2 + 0.022, 0.20, 0]), caja(0.008, 0.06, 0.014, 0x4A4D55, 3, [-W / 2 - 0.022, 0.24, 0])]);
    }, M, {
      g: 'celular',
      linea: 0.0013,
      cartel: C.imagen(img),
      cartelA: [-W / 2, y, W, T]
    });
  };
  // el portatil: la base en el piso, la tapa echada hacia atras; 1 de ancho
  G.portatil = function (ob, id, p, ry, k, img) {
    var M = C.Mt(p, ry || 0, k || 1),
      W = 0.93,
      H = 0.93 * 960 / 1536;
    pon(ob, id + 'b', function () {
      var L = [{
          geo: placa(1.0, 0.66, 0.05, 0.034),
          color: 0xC4CAD2,
          tipo: 3,
          p: [0, 0.018, 0.33],
          r: [-90, 0, 0]
        }, caja(0.84, 0.004, 0.30, 0x33363E, 0, [0, 0.036, 0.22]), caja(0.30, 0.003, 0.17, 0xAEB5BF, 3, [0, 0.0365, 0.52])],
        i,
        j;
      for (j = 0; j < 5; j++) for (i = 0; i < 13; i++) L.push(caja(0.054, 0.008, 0.047, NE, 0, [-0.384 + i * 0.064, 0.040, 0.105 + j * 0.057]));
      return C.juntar(L);
    }, M, {
      g: 'porB',
      linea: 0.0012
    });
    pon(ob, id + 't', function () {
      return C.juntar([{
        geo: placa(1.0, H + 0.07, 0.045, 0.024),
        color: 0xC4CAD2,
        tipo: 3,
        p: [0, H / 2 + 0.035, -0.004]
      }, {
        geo: placa(0.985, H + 0.055, 0.040, 0.006),
        color: NE,
        tipo: 0,
        p: [0, H / 2 + 0.035, 0.009]
      }, {
        geo: new (T3().PlaneGeometry)(W, H),
        color: 0xFFFFFF,
        tipo: 8,
        p: [0, H / 2 + 0.035, 0.0128]
      }]);
    }, M.clone().multiply(C.Mr([0, 0.034, 0.02], -13, 0, 0)), {
      g: 'porT',
      linea: 0.0012,
      cartel: C.imagen(img),
      cartelA: [-W / 2, 0.035, W, H]
    });
  };
  // el libro cerrado: 1 de alto, el lomo a -x
  G.libro = function (ob, id, M, img) {
    var W = 520 / 736,
      g = 0.085;
    pon(ob, id, function () {
      return C.juntar([caja(W - 0.02, 0.972, g - 0.016, 0xF7F2E6, 0, [0.002, 0, 0]), caja(W, 1, 0.012, 0xFFFFFF, 8, [0, 0, g / 2 - 0.004]), caja(W, 1, 0.012, AM, 12, [0, 0, -g / 2 + 0.004]), caja(0.014, 1, g + 0.004, NE, 12, [-W / 2 - 0.002, 0, 0])].concat([-3, -2, -1, 0, 1, 2, 3].map(function (i) {
        return caja(0.002, 0.972, 0.0016, 0xD8D0BE, 0, [W / 2 - 0.0075, 0, i * 0.0085]);
      })));
    }, M, {
      g: 'libro',
      linea: 0.0013,
      cartel: C.imagen(img),
      cartelA: [-W / 2, -0.5, W, 1]
    });
  };
  G.hoja = function (ob, id, M, img) {
    var W = 0.697;
    pon(ob, id, function () {
      return C.juntar([caja(W, 1, 0.006, 0xFFFFFF, 8)]);
    }, M, {
      g: 'hoja',
      linea: 0.0011,
      cartel: C.imagen(img),
      cartelA: [-W / 2, -0.5, W, 1]
    });
  };

  /* ---------------- la balanza de dos platos ---------------- */
  G.balanza = function (ob, id, p, ry, k) {
    var B = C.Mt(p, ry || 0),
      L = 0.55,
      a = clamp(k, -1, 1) * 15,
      y = 1.42,
      s = C.sitio(p, ry || 0),
      r = {};
    pon(ob, id, function () {
      return C.juntar([torno([[0, 0], [0.30, 0], [0.30, 0.035], [0.20, 0.07], [0.055, 0.10], [0.034, 0.20], [0.030, 1.38], [0, 1.40]], AM, 12, null, null, 40), bola(0.055, RO, 12, [0, 1.45, 0])]);
    }, B, {
      linea: 0.0013
    });
    pon(ob, id + 'v', function () {
      return C.juntar([caja(2 * L + 0.04, 0.045, 0.045, AM, 12, [0, 0, 0]), cil(0.055, 0.055, 0.075, NE, 3, [0, 0, 0], [90, 0, 0], 26), bola(0.036, NE, 3, [-L, 0, 0]), bola(0.036, NE, 3, [L, 0, 0])]);
    }, C.Mt(s.w(0, y, 0.05), ry || 0).multiply(C.Mr([0, 0, 0], 0, 0, -a)), {
      linea: 0.0012
    });
    [['L', -1], ['R', 1]].forEach(function (q) {
      var o = s.w(q[1] * L * Math.cos(a * G2R), y - q[1] * L * Math.sin(a * G2R), 0.05),
        c = add(o, [0, -0.62, 0]);
      r[q[0]] = add(c, [0, 0.012, 0]);
      pon(ob, id + 'p' + q[0], function () {
        var m = new C.Malla(),
          i;
        for (i = 0; i < 3; i++) {
          var w = i * 2.094 + 0.52;
          m.tubo([[0, 0.62, 0], [Math.cos(w) * 0.232, 0.02, Math.sin(w) * 0.232]], 0.005, C.colorL(0x8E949E), 3, 6);
        }
        return C.juntar([{
          geo: m.geo(),
          propio: true
        }, torno([[0, 0], [0.16, 0.002], [0.245, 0.030], [0.250, 0.030], [0.17, -0.012], [0, -0.014]], AC, 3, null, null, 44)]);
      }, C.Mt(c, ry || 0), {
        g: 'balP',
        linea: 0.0011
      });
    });
    return r;
  };
  // un muslo de pollo asado, acostado a lo largo de x, con su base en y 0
  G.pollo = function (ob, id, M) {
    pon(ob, id, function () {
      var k = K.prim;
      return C.juntar([{
        prims: [k.elip([-0.035, 0.036, 0], [0.062, 0.036, 0.046], 'libre', 0.02), k.cono([0, 0.034, 0], [0.066, 0.026, 0], 0.028, 0.013, 'libre', 0.02)],
        color: function (x, y, z) {
          return (x * 34 + z * 13 + 9) % 1 < 0.16 ? 0x7A3A14 : 0xB8672A;
        },
        tipo: 12,
        res: 0.006
      }, cil(0.0085, 0.0085, 0.05, BL, 0, [0.090, 0.024, 0], [0, 0, 98], 14), bola(0.0125, BL, 0, [0.114, 0.026, 0.008]), bola(0.0125, BL, 0, [0.114, 0.018, -0.007])]);
    }, M, {
      g: 'pollo',
      linea: 0.0009
    });
  };

  /* ---------------- la alcoba de noche: la ventana con la luna, la mesa de noche, la cama ---------------- */
  G.cama = function (ob, id, p, ry, o) {
    o = o || {};
    var c = o.c || 0x2B4FA0;
    pon(ob, id, function () {
      var L = [blando([0, 0.31, 0.02], [0.66, 0.135, 1.02], 0.05, 0xEDE8DC, 2), caja(1.40, 0.16, 2.10, MA, 12, [0, 0.13, 0.02]), blando([0, 0.72, -1.08], [0.74, 0.44, 0.05], 0.04, MA, 12), blando([0, 0.70, -1.02], [0.62, 0.30, 0.02], 0.015, 0xA0704A, 12), blando([0, 0.475, -0.74], [0.38, 0.055, 0.20], 0.05, 0xFBF8F1, 2)];
      [[-0.62, 0.96], [0.62, 0.96], [-0.62, -0.96], [0.62, -0.96]].forEach(function (q) {
        L.push(cil(0.035, 0.028, 0.10, NE, 0, [q[0], 0.03, q[1]], null, 14));
      });
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      linea: 0.0013
    });
    if (!o.sinCobija) pon(ob, id + 'c', function () {
      var k = K.prim,
        L = [k.cajaR([0, 0.43, 0.54], [0.69, 0.045, 0.54], 0.04, 'libre', 0.10)];
      [-1, 1].forEach(function (s) {
        L.push(k.cono([s * 0.090, 0.590, -0.03], [s * 0.098, 0.725, 0.43], 0.160, 0.140, 'libre', 0.10), k.cono([s * 0.098, 0.725, 0.43], [s * 0.080, 0.625, 0.93], 0.140, 0.125, 'libre', 0.10));
      });
      return C.juntar([{
        prims: L,
        color: c,
        tipo: 2,
        res: 0.028
      }, {
        prims: [k.elip([0, 0.585, -0.09], [0.27, 0.165, 0.062], 'libre', 0.10), k.cajaR([0, 0.462, -0.09], [0.69, 0.034, 0.065], 0.03, 'libre', 0.10)],
        color: 0xFBF8F1,
        tipo: 2,
        res: 0.022
      }]);
    }, C.Mt(p, ry || 0), {
      linea: 0.0013
    });
  };
  G.alcoba = function (ob, o) {
    o = o || {};
    var L0 = {
      linea: 0,
      sombra: false
    };
    pon(ob, 'al-piso', function () {
      var L = [];
      for (var i = 0; i < 26; i++) for (var j = 0; j < 4; j++) L.push(caja(0.268, 0.04, 2.38, [0x8A6244, 0x7E583A, 0x946A4A][Math.floor(azar(i * 3 + j * 7) * 3)], 0, [-3.4 + i * 0.274, -0.02, -3.0 + j * 2.4 + i % 2 * 1.1]));
      L.push(caja(2.6, 0.02, 2.3, 0xD9C7A2, 2, [0, 0.008, 0.7]), caja(2.3, 0.024, 2.0, 0xC67A5C, 2, [0, 0.008, 0.7]));
      return C.juntar(L);
    }, null, {
      linea: 0
    });
    pon(ob, 'al-pared', function () {
      var w = 0x6E86B4,
        L = [caja(7.2, 1.05, 0.1, w, 0, [0, 0.52, -1.55]), caja(7.2, 0.55, 0.1, w, 0, [0, 2.93, -1.55]), caja(3.3, 1.7, 0.1, w, 0, [-1.95, 1.85, -1.55]), caja(1.9, 1.7, 0.1, w, 0, [2.65, 1.85, -1.55]), caja(0.1, 3.2, 8, 0x62799F, 0, [-3.6, 1.6, 2]), caja(0.1, 3.2, 8, 0x62799F, 0, [3.6, 1.6, 2]), caja(7.2, 0.13, 0.13, BL, 0, [0, 0.07, -1.51])];
      [[0.70, 1.04, 2.1, 0.09], [0.70, 2.68, 2.1, 0.09]].forEach(function (q) {
        L.push(caja(2.12, q[3], 0.16, BL, 0, [0.70, q[1], -1.50]));
      });
      [-0.30, 0.70, 1.70].forEach(function (x) {
        L.push(caja(0.07, 1.66, 0.14, BL, 0, [x, 1.86, -1.50]));
      });
      L.push(caja(2.0, 0.05, 0.10, BL, 0, [0.70, 1.86, -1.50]));
      [-1, 1].forEach(function (s) {
        for (var i = 0; i < 4; i++) L.push(blando([0.70 + s * (1.14 + i * 0.085), 1.72, -1.40 + 0.02 * (i % 2)], [0.050, 1.06, 0.035], 0.03, i % 2 ? 0xD9A62B : 0xC99420, 2, 0.05));
      });
      L.push(cil(0.022, 0.022, 3.0, AC, 3, [0.70, 2.80, -1.40], [0, 0, 90], 12));
      return C.juntar(L);
    }, null, {
      linea: 0.0011
    });
    var n = Math.round(clamp(o.dia || 0, 0, 1) * 12),
      q = n / 12; // de la noche a la mañana, en 12 pasos
    pon(ob, 'al-cielo', function () {
      var h = function (x) {
          return [x >> 16 & 255, x >> 8 & 255, x & 255];
        },
        A = h(0x101C40),
        B = h(0xE8935A),
        D = h(0x9CCBEE),
        a = q < 0.5 ? A : B,
        b = q < 0.5 ? B : D,
        w = q < 0.5 ? q * 2 : q * 2 - 1,
        c = a.map(function (v, i) {
          return Math.round(lerp(v, b[i], w));
        }),
        L = [caja(9, 5, 0.05, c[0] << 16 | c[1] << 8 | c[2], 7, [0.7, 2.6, -6])];
      if (q < 0.4) for (var i = 0; i < 60; i++) L.push(bola((0.012 + 0.014 * azar(i)) * (1 - q * 2), 0xFFF6DC, 7, [-3.2 + 8 * azar(i * 1.7), 0.8 + 4 * azar(i * 2.9), -5.9]));
      return C.juntar(L);
    }, null, Object.assign({
      g: 'alC' + n,
      brillo: 0.75 + 0.35 * q
    }, L0));
    pon(ob, 'al-luna', function () {
      return C.juntar([bola(0.44, 0xFFF3CF, 7, [1.32, 2.72, -5.6])]);
    }, C.Mt([-1.2 * (o.dia || 0), -4.5 * (o.dia || 0), 0], 0), Object.assign({
      brillo: 1.5
    }, L0));
    pon(ob, 'al-sol', function () {
      return C.juntar([bola(0.50, 0xFFD24A, 7, [1.75, 2.55, -5.4])]);
    }, C.Mt([0, -3.6 * (1 - C.suave(0.45, 1, o.dia || 0)), 0], 0), Object.assign({
      brillo: 1.7
    }, L0));
    pon(ob, 'al-mesa', function () {
      var L = [blando([-1.12, 0.26, -0.98], [0.24, 0.24, 0.21], 0.03, MA, 12), caja(0.40, 0.006, 0.02, TI, 0, [-1.12, 0.26, -0.765]), bola(0.016, AM, 3, [-1.12, 0.36, -0.755]), bola(0.016, AM, 3, [-1.12, 0.15, -0.755]), cil(0.075, 0.09, 0.02, NE, 0, [-1.12, 0.51, -1.02]), cil(0.011, 0.011, 0.22, AC, 3, [-1.12, 0.62, -1.02]), torno([[0.085, 0.24], [0.15, 0]], 0xFFE2A0, o.lampara ? 7 : 12, [-1.12, 0.68, -1.02], null, 32)];
      return C.juntar(L);
    }, null, {
      g: 'alM' + (o.lampara ? 1 : 0),
      linea: 0.0011,
      brillo: 1.4
    });
    pon(ob, 'al-cuadro', function () {
      return C.juntar([caja(0.62, 0.62, 0.04, NE, 0, [-1.95, 1.95, -1.48]), caja(0.52, 0.52, 0.02, AM, 0, [-1.95, 1.95, -1.455]), caja(0.28, 0.07, 0.012, TI, 0, [-1.95, 2.06, -1.445]), caja(0.075, 0.28, 0.012, TI, 0, [-1.95, 1.93, -1.445])]);
    }, null, {
      linea: 0.0011
    });
  };
  C.SITIO.alcoba = function (o) {
    return Object.assign({}, C.PISO0, o || {});
  };
  LUZ.alcoba = Object.assign({}, LUZ.seNoche, {
    sol: [0.40, 0.66, 0.62],
    solC: 0xA9C2F6,
    solK: 0.95,
    amb: 0x4A66A8,
    ambK: 0.78,
    hor: 0x4A5E94,
    horK: 0.52,
    reb: 0x5A4A58,
    rebK: 0.42,
    dens: 0.001
  });

  /* ---------------- el espejo de cuerpo entero (el marco: el reflejo es otra figura detras) y el corbatin ---------------- */
  G.espejo = function (ob, id, p, ry) {
    pon(ob, id, function () {
      var L = [];
      [-1, 1].forEach(function (s) {
        L.push(caja(0.09, 2.2, 0.07, AM, 12, [s * 0.60, 1.14, 0]), caja(1.29, 0.09, 0.07, AM, 12, [0, 1.14 + s * 1.06, 0]));
      });
      L.push(caja(1.5, 0.06, 0.40, NE, 0, [0, 0.03, 0]));
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      linea: 0.0013
    });
  };
  G.corbatin = function (ob, id, M, c) {
    pon(ob, id, function () {
      var k = K.prim;
      return C.juntar([{
        prims: [k.cono([-0.014, 0, 0], [-0.062, 0, 0], 0.010, 0.030, 'libre', 0.005), k.cono([0.014, 0, 0], [0.062, 0, 0], 0.010, 0.030, 'libre', 0.005), k.elip([0, 0, 0.006], [0.017, 0.018, 0.017], 'libre', 0.002)],
        color: c || RO,
        tipo: 2,
        res: 0.006
      }]);
    }, M, {
      g: 'corb' + (c || ''),
      linea: 0.0010
    });
  };
  // chispas doradas que suben: caja [cx, cy, cz, ancho, alto, fondo]
  G.chispas = function (ob, id, u, n, c, o) {
    o = o || {};
    for (var i = 0; i < n; i++) {
      var v = 1.6 + azar(i * 3.1),
        w = (u / v + azar(i * 1.7)) % 1,
        k = Math.sin(Math.PI * w) * (0.55 + 0.75 * azar(i * 2.3));
      if (k > 0.05) pon(ob, id + i, function () {
        return C.juntar([bola(0.011, o.c || 0xFFC93A, 7)]);
      }, C.Mt([c[0] + c[3] * (azar(i * 5.3) - 0.5) + 0.04 * Math.sin(u * 2 + i), c[1] + c[4] * w, c[2] + c[5] * (azar(i * 7.7) - 0.5)], 0, k), {
        g: 'chispa' + (o.c || ''),
        linea: 0,
        sombra: false,
        brillo: 2.2
      });
    }
  };
  // una equis de dos barras (lo que se descarta)
  G.equis = function (ob, id, M, c) {
    pon(ob, id, function () {
      return C.juntar([caja(1.25, 0.20, 0.12, c || RO, 12, [0, 0, 0], [0, 0, 45]), caja(1.25, 0.20, 0.12, c || RO, 12, [0, 0, 0], [0, 0, -45])]);
    }, M, {
      g: 'equis' + (c || ''),
      linea: 0.0014
    });
  };
})(window);
