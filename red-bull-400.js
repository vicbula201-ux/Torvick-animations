/* GENERADO por compilar.js desde red-bull-400.jsx — no editar a mano. */
/* ============================================================
   RED BULL 400 (diciembre de 2026) — id: red-bull-400-3d
   La version propia de una referencia que trajo el autor, en el estilo cine (cine-tomas.jsx), con su voz.
   400 metros cuesta arriba por un trampolin de saltos de esqui. Una sola colina para todo el video: PERFIL.
   Datos: 400 m, hasta 37 grados (75 %); la primera fue en Kulm, Austria, en 2011 (en.wikipedia.org/wiki/Red_Bull_400).
   Las ocho etapas son la forma de contarlo del autor, no una division oficial. La marca se nombra; no se usa su logo.
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
    ve = K.vec,
    clamp = C.clamp,
    lerp = C.lerp,
    suave = C.suave,
    curva = C.curva,
    azar = C.azar,
    LUZ = C.LUZ;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    norma = ve.norma,
    mez = ve.mez,
    mano = C.mano,
    ritmo = C.ritmo;
  var DORSAL = C.parche({
    arriba: 'CUESTA ARRIBA',
    num: '400',
    pxA: 44
  });
  var TOR = {
    mochila: false,
    gorra: false,
    vincha: true,
    polainas: false,
    manoL: 'puno',
    manoR: 'puno',
    colores: {
      vincha: 0xD9362B
    }
  };
  var tor = function (o) {
    return Object.assign({}, TOR, o);
  };
  var OTROS = [[0x14905F, 0x2B3550, 0xFFC800], [0xD9362B, 0x2B2827, 0xF4F1EA], [0x3F7FA8, 0x2B2827, 0xD9362B], [0xE07A2B, 0x3A3F55, 0x2B3550], [0xF4F1EA, 0x2B3550, 0x14905F]].map(function (c) {
    return {
      mochila: false,
      gorra: false,
      vincha: true,
      polainas: false,
      lejos: true,
      colores: {
        camiseta: c[0],
        short: c[1],
        vincha: c[2],
        zapato: c[1]
      }
    };
  });
  var Z = C.taller('red-bull-400-3d', {
    tor: TOR,
    otros: OTROS,
    baja: {},
    parche: DORSAL,
    parches: [117, 308, 256].map(function (n) {
      return C.parche({
        arriba: 'CUESTA ARRIBA',
        num: String(n),
        pxA: 44
      });
    })
  });

  /* ============================================================
     LA COLINA: hacia +z se sube. z = 0 empieza la ladera; 150 el nudillo; 203 la mesa; 222 a 275 la torre
     ============================================================ */
  var PENDS = [[-400, 0], [2, 0], [30, 0.40], [52, 0.62], [150, 0.67], [157, 0.40], [164, 0.17], [198, 0.15], [202, 0.18], [205, 0.52], [214, 0.62], [224, 0.7536], [275, 0.7536], [276, 0], [400, 0]];
  function pend(z) {
    for (var i = 1; i < PENDS.length; i++) if (z < PENDS[i][0]) {
      var a = PENDS[i - 1],
        b = PENDS[i],
        u = (z - a[0]) / (b[0] - a[0]);
      return lerp(a[1], b[1], u * u * (3 - 2 * u));
    }
    return 0;
  }
  var TAB = [],
    PASO = 0.25;
  (function () {
    var y = 0;
    for (var z = -20; z <= 420; z += PASO) {
      TAB.push(y);
      y += pend(z + PASO / 2) * PASO;
    }
  })();
  function PERFIL(z) {
    var x = clamp((z + 20) / PASO, 0, TAB.length - 1.001),
      i = Math.floor(x);
    return TAB[i] + (TAB[i + 1] - TAB[i]) * (x - i);
  }
  var ANCHO = 13,
    RAMPA0 = 201.5;
  // el terreno de verdad: la pista de pasto hasta la mesa; de ahi en mas la montaña sigue por debajo de la rampa
  function ALTO(x, z) {
    var y = z < RAMPA0 ? PERFIL(z) : PERFIL(RAMPA0) - 1.6 * suave(RAMPA0, RAMPA0 + 2, z) + 0.34 * (z - RAMPA0) * suave(RAMPA0, 240, z),
      d = Math.abs(x) - ANCHO;
    if (z > 300) y = PERFIL(RAMPA0) - 1.6 + 0.34 * (300 - RAMPA0) + 0.12 * (z - 300);
    var s = suave(0, 26, z);
    if (d > 0) {
      var m = (C.fbm(x / 34 + 3, z / 34, 4) - 0.45) * 2,
        hu = x > 0 ? suave(134, 148, z) * (1 - suave(186, 200, z)) : 0;
      m = m * (1 - hu) - 0.7 * hu * suave(2, 20, d);
      y += s * (1.5 * suave(0, 3, d) * (z < 160 ? -1 : 0.4) + suave(4, 60, d) * (m * 11 - 9 * suave(20, 150, d))) + (1 - s) * suave(20, 90, d) * m * 3;
    }
    return y;
  }
  // por donde se pisa, rampa incluida
  function CAMINO(x, z) {
    return z < RAMPA0 ? ALTO(x, z) : PERFIL(z);
  }
  var VERDES = {
    suelo: 'pasto',
    arena: 0x4F7A26,
    arena2: 0x79A13A
  };
  function colina(z0, o) {
    return Object.assign({
      alto: ALTO,
      centro: [0, z0],
      rumbo: 0,
      largo: [-14, 16],
      ancho: [-9, 9],
      paso: 0.45,
      lejos: 1500,
      propia: false,
      siega: 3.2
    }, VERDES, o || {});
  }

  /* ---------------- lo que hay en la colina (se arma una vez) ---------------- */
  var COSAS = {};
  function una(id, f) {
    return COSAS[id] || (COSAS[id] = f());
  }
  function pone(ob, id, f, o) {
    if (!f && !COSAS[id]) return;
    ob.push(Object.assign({
      id: id,
      geo: una(id, f)
    }, o || (f ? {} : {
      linea: 0,
      sombra: false
    })));
  }
  function arboles(ob, lejos) {
    pone(ob, 'bosque', function () {
      var L = [];
      for (var i = 0; i < 520; i++) {
        var l = azar(i * 1.7) < 0.5 ? -1 : 1,
          x = l * (19 + 95 * Math.pow(azar(i * 2.3), 1.5)),
          z = lerp(4, 330, azar(i * 3.1));
        if (x > 0 && x < 48 && z > 138 && z < 198) continue;
        L.push([x, z, 8 + 9 * azar(i * 5.7), i]);
      }
      for (i = 0; i < 120; i++) L.push([lerp(-150, 150, azar(i * 7.1)), -70 - 60 * azar(i * 3.9), 8 + 7 * azar(i * 2.7), i + 700]);
      return C.bosque(L, ALTO);
    }, {
      linea: 0.0012
    });
    if (lejos !== false) pone(ob, 'sierra', function () {
      return C.montanas({
        dist: 900,
        alto: 210,
        sem: 4,
        desde: -180,
        hasta: 180,
        tonos: [0x5F7F8F, 0x86A3A8],
        n: 300,
        hunde: 60
      });
    }, {
      linea: 0,
      sombra: false
    });
  }
  function hierba(ob, z0, z1, x0, x1, n, h) {
    pone(ob, 'h' + [z0, z1, x0, x1], function () {
      return C.matas(n || 2600, z0 * 1.3 + x0, x0, x1, z0, z1, ALTO, {
        h: h || [0.04, 0.10]
      });
    }, {
      linea: 0,
      sombra: false
    });
  }
  function vallas(ob, z0, z1, uno) {
    [-1, 1].forEach(function (l) {
      if (uno && l !== uno) return;
      pone(ob, 'valla' + l + z0 + z1, function () {
        return C.valla(ALTO, function (s) {
          return [l * 7.2, s];
        }, z0, z1, {
          tramo: 4,
          h: 0.9,
          colores: [0x2B3550, 0x2B3550, 0xFFC800]
        });
      }, {
        linea: 0.0014
      });
    });
  }
  // las lineas blancas de los carriles y las marcas del trampolin (rojo y verde)
  function lineas(ob) {
    pone(ob, 'lineas', function () {
      var L = [-3.6, 0, 3.6].map(function (x) {
        return {
          geo: C.cinta(ALTO, [[x, 6], [x, 200]], 0.13, 0xF4F1EA, {
            paso: 1,
            y: 0.03
          }),
          color: 0xF4F1EA
        };
      });
      L.push({
        geo: C.cinta(ALTO, [[-7, 96], [7, 96]], 0.5, 0xD9362B, {
          paso: 1,
          y: 0.035
        }),
        color: 0xD9362B
      }, {
        geo: C.cinta(ALTO, [[-7, 124], [7, 124]], 0.5, 0x14905F, {
          paso: 1,
          y: 0.035
        }),
        color: 0x14905F
      });
      return C.juntar(L);
    }, {
      linea: 0,
      sombra: false
    });
  }
  // la rampa de madera (la mesa de despegue) y la torre de acero con su escalera
  function rampa(ob) {
    pone(ob, 'rampa', function () {
      var m = new C.Malla(),
        c = C.colorL,
        z,
        i,
        p = function (x, z, d) {
          return [x, PERFIL(z) + (d || 0), z];
        },
        W = 3.1,
        mad = [0xB98A56, 0xA87A48, 0xC79A64, 0xB08050];
      for (z = RAMPA0, i = 0; z < 222; z += 0.3, i++) m.viga(p(-W, z + 0.145, -0.05), p(W, z + 0.145, -0.05), 0.142, 0.045, c(mad[i % 4]), 0, norma([0, 1, -pend(z)]), 0.95); // las tablas
      for (z = RAMPA0 + 0.9, i = 0; z < 222; z += 0.62, i++) m.viga(p(-W + 0.12, z, 0.025), p(W - 0.12, z, 0.025), 0.035, 0.03, c(0x7A5230), 0, norma([0, 1, -pend(z)])); // los travesaños
      [-1, 1].forEach(function (l) {
        for (z = RAMPA0; z < 222; z += 1.5) {
          m.viga(p(l * W, z), p(l * W, z, 0.95), 0.045, 0.045, c(0x7A5230), 0, [0, 0, 1]);
          m.viga(p(l * W, z), p(l * W, Math.min(222, z + 1.5)), 0.05, 0.09, c(0x8A6038), 0);
          m.viga(p(l * W, z, 0.93), p(l * W, Math.min(222, z + 1.5), 0.93), 0.045, 0.045, c(0xD8B27C), 0);
          m.viga(p(l * W, z, 0.5), p(l * W, Math.min(222, z + 1.5), 0.5), 0.02, 0.05, c(0xD8B27C), 0);
        }
      });
      for (z = RAMPA0 + 1; z < 222; z += 3.2) {
        [-2.6, 0, 2.6].forEach(function (x) {
          m.viga([x, ALTO(x, z) - 0.5, z], p(x, z, -0.12), 0.1, 0.1, c(0x6E4A2C), 0, [0, 0, 1]);
        });
        m.viga(p(-2.9, z, -0.22), p(2.9, z, -0.22), 0.08, 0.12, c(0x6E4A2C), 0);
      }
      m.viga([-W, PERFIL(RAMPA0) - 0.8, RAMPA0 - 0.02], [W, PERFIL(RAMPA0) - 0.8, RAMPA0 - 0.02], 0.06, 0.82, c(0x5E7F9A), 2);
      return m.geo();
    });
    pone(ob, 'sogas', function () {
      var L = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map(function (x) {
        var pt = [];
        for (var z = RAMPA0 + 0.4; z <= 222.5; z += 0.5) pt.push(SOGA(x, z));
        return {
          geo: C.soga(pt, 0.021, 0xFFC800),
          color: 0xFFC800,
          tipo: 2
        };
      });
      return C.juntar(L);
    });
  }
  function SOGA(x, z) {
    return [x, PERFIL(z) + 0.74 + 0.03 * Math.sin(z * 1.7 + x), z];
  }
  var TX = 1.5,
    BAR = 0.96; // la escalera de la torre: media calle y alto de la baranda
  function BARANDA(l, z) {
    return [l * 0.56, PERFIL(z) + BAR, z];
  }
  function torre(ob) {
    pone(ob, 'peldanos', function () {
      // sin contorno: de lejos, tantas rayas juntas se vuelven una mancha negra
      var m = new C.Malla(),
        c = C.colorL,
        z,
        i,
        W = 2.9,
        Zf = 275;
      // los escalones de rejilla: cada uno una bandeja con su frente
      for (z = 222, i = 0; z < Zf; z += 0.27, i++) {
        var y = PERFIL(z + 0.135);
        for (var s = 0; s < 3; s++) m.viga([-W, y - 0.01, z + 0.03 + s * 0.09], [W, y - 0.01, z + 0.03 + s * 0.09], 0.033, 0.014, s === 0 ? c(0xE4D9C4) : c(0xC4B9A5), 0);
        m.viga([-W, y - 0.09, z], [W, y - 0.09, z], 0.008, 0.075, c(0x8F8676), 0);
      }
      return m.geo();
    }, {
      linea: 0
    });
    pone(ob, 'torre', function () {
      var m = new C.Malla(),
        c = C.colorL,
        z,
        i,
        p = function (x, z, d) {
          return [x, PERFIL(z) + (d || 0), z];
        },
        g = c(0x9AA0A8),
        g2 = c(0x6F757E),
        r = c(0xC9CDD2),
        W = 2.9,
        Zf = 275;
      // las vigas de los costados y las barandas
      [-W, -0.56, 0.56, W].forEach(function (x) {
        for (z = 222; z < Zf; z += 1.55) {
          var z1 = Math.min(Zf, z + 1.55),
            am = Math.abs(x) < 1;
          m.viga(p(x, z), p(x, z, BAR), 0.022, 0.022, am ? c(0xFFC800) : g2, 3, [0, 0, 1]);
          m.tubo([p(x, z, BAR), p(x, z1, BAR)], 0.027, am ? c(0xFFC800) : r, 3, 8);
          if (am) m.tubo([p(x, z, BAR * 0.52), p(x, z1, BAR * 0.52)], 0.014, g, 3, 6);else m.viga(p(x, z, -0.22), p(x, z1, -0.22), 0.08, 0.16, c(0x5E7F9A), 0);
        }
      });
      // las patas y su celosia
      for (z = 226; z < 277; z += 7.2) {
        var yt = PERFIL(Math.min(z, 275)) - 0.5,
          yb = ALTO(0, z) - 1;
        [-W, W].forEach(function (x) {
          m.viga([x * 1.25, yb, z], [x, yt, z], 0.16, 0.16, g2, 3, [0, 0, 1]);
        });
        for (var y0 = yb + 1; y0 < yt - 1; y0 += 4.2) {
          var y1 = Math.min(yt, y0 + 4.2);
          m.viga([-W * 1.2, y0, z], [W * 1.2, y0, z], 0.07, 0.07, g, 3);
          m.viga([-W * 1.2, y0, z], [W * 1.05, y1, z], 0.05, 0.05, g, 3, [0, 0, 1]);
          if (z + 7.2 < 277) [-1, 1].forEach(function (l) {
            m.viga([l * W * 1.2, y0, z], [l * W * 1.1, y1, z + 7.2], 0.05, 0.05, g, 3);
            m.viga([l * W * 1.2, y0, z], [l * W * 1.2, y0, z + 7.2], 0.05, 0.05, g, 3);
          });
        }
      }
      return m.geo();
    });
  }
  // la plataforma de la cima, con alfombra roja, su techo atras y banderas
  function cima(ob, u) {
    pone(ob, 'cima', function () {
      var y = PERFIL(276),
        T = global.THREE,
        L = [{
          geo: new T.BoxGeometry(9.4, 0.3, 13),
          color: 0x6F757E,
          tipo: 3,
          p: [0, y - 0.17, 281.4]
        }, {
          geo: new T.BoxGeometry(3.6, 0.03, 12.6),
          color: 0xC9281E,
          tipo: 2,
          p: [0, y, 281.4]
        }, {
          geo: new T.BoxGeometry(5.6, 3.2, 3),
          color: 0xF4F1EA,
          tipo: 0,
          p: [0, y + 1.6, 289.6]
        }, {
          geo: new T.BoxGeometry(6.4, 0.2, 3.8),
          color: 0xFFC800,
          tipo: 0,
          p: [0, y + 3.3, 289.6]
        }, {
          geo: new T.BoxGeometry(9, 70, 6),
          color: 0x8A9098,
          tipo: 0,
          p: [0, y - 35.4, 288]
        }],
        m = new C.Malla(),
        g = C.colorL(0xC9CDD2);
      [-4.6, 4.6].forEach(function (x) {
        for (var z = 275.2; z < 287.8; z += 1.55) {
          m.viga([x, y, z], [x, y + 1.05, z], 0.025, 0.025, g, 3, [0, 0, 1]);
        }
        [0.52, 1.05].forEach(function (h) {
          m.tubo([[x, y + h, 275.2], [x, y + h, 287.8]], 0.025, g, 3, 8);
        });
      });
      L.push({
        geo: m.geo(),
        color: 0xC9CDD2,
        tipo: 3
      });
      return C.juntar(L);
    });
    for (var i = 0; i < 6; i++) {
      var l = i % 2 ? 1 : -1,
        z = 276.4 + Math.floor(i / 2) * 5;
      C.banderin('ci' + i, [l * 4.75, PERFIL(276), z], u, {
        alto: 3.4,
        w: 0.8,
        h: 1.7,
        color: [0xFFC800, 0xD9362B, 0x14905F][Math.floor(i / 2)],
        dir: [0.96, 0.28]
      }).forEach(function (q) {
        ob.push(q);
      });
    }
  }
  function estadio(ob, cerca) {
    // el llano de abajo: gente a los lados y portal de salida en z = -26
    pone(ob, 'gente0', function () {
      return C.publico(C.fila(-7.9, -34, 14, 0.52, -1, 3, 4).concat(C.fila(7.9, -34, 14, 0.52, 1, 8, 4)), ALTO, {
        lod: 1,
        bandera: 0.06
      });
    }, {
      linea: 0.0011
    });
    pone(ob, 'gente1', function () {
      var L = [];
      for (var f = 0; f < 4; f++) for (var x = -8; x <= 8; x += 0.55) L.push([x + 0.2 * azar(x * 3 + f), -36 - f * 0.8, 0, x * 7 + f * 31, 0.28 * f]);
      return C.publico(L, null, {
        lod: 1,
        bandera: 0.12
      });
    }, {
      linea: 0.0011
    });
    pone(ob, 'v2', function () {
      return C.valla(ALTO, function (s) {
        return [s, -35.2];
      }, -8, 8, {
        tramo: 4,
        h: 0.95,
        colores: [0x2B3550, 0xFFC800]
      });
    });
    [-1, 1].forEach(function (l) {
      pone(ob, 'v0' + l, function () {
        return C.valla(ALTO, function (s) {
          return [l * 7.2, s];
        }, -34, 14, {
          tramo: 4,
          h: 0.95,
          colores: [0xFFC800, 0x2B3550, 0xD9362B, 0x2B3550]
        });
      });
    });
    pone(ob, 'v1', function () {
      return C.tiraBanderas([-7.2, 5.6, -8], [7.2, 5.6, -8], 26, 0.7);
    }, {
      linea: 0
    });
    var P = C.portal('SALIDA', {
      w: 6.4,
      h: 3.7
    });
    ob.push({
      id: 'salida',
      geo: P.geo,
      cartel: P.cartel,
      cartelA: P.cartelA,
      p: [0, 0, -22]
    });
  }
  function todo(ob, u) {
    arboles(ob);
    lineas(ob);
    rampa(ob);
    torre(ob);
    cima(ob, u);
  }

  /* ---------------- correr y trepar en la colina ---------------- */
  // uno que sube en cuatro patas: { figura para Z.escena }
  function trepa(G, o) {
    var g = C.gateador(Object.assign({
      suelo: CAMINO
    }, G));
    return Object.assign({
      G: g,
      pose: function (u) {
        var p = C.gatea(u, g);
        return o && o.retoca ? o.retoca(p, u) : p;
      },
      modelo: tor({
        manoL: 'abierta',
        manoR: 'abierta'
      })
    }, o || {});
  }
  function brizna(e, G, u, o) {
    C.apoyosDe(G, u - 1.2, u).forEach(function (q) {
      C.briznas(e, q.p, u - (q.mano ? q.t : q.t1 - 0.05), Object.assign({
        sem: q.sem,
        n: q.mano ? 14 : 20,
        v: q.mano ? 1.3 : 1.9,
        dir: q.mano ? [0, 0.1, 0.1] : [0, 0.1, -0.8]
      }, o || {}));
    });
  }
  var ESF = function (t, s) {
    return {
      boca: 'dientes',
      cejas: 0.9,
      parpado: 0.22 + 0.7 * C.parpado(t, s || 0.2)
    };
  };

  // las luces: la mañana en el llano, la tarde en la ladera, el sol bajo en la torre
  var DIA = Object.assign({}, LUZ.verano, {
      solK: 1.95
    }),
    TARDE = LUZ.tarde;
  var luz = function (base, sol, o) {
    return Object.assign({}, base, {
      sol: sol
    }, o || {});
  };
  var N_ = function (z) {
    var th = Math.atan(pend(z));
    return {
      th: th,
      S: [0, Math.sin(th), Math.cos(th)],
      N: [0, Math.cos(th), -Math.sin(th)]
    };
  };
  // un punto respecto de la ladera en z: x al costado, s ladera arriba, n separado de ella
  function lad(z, x, s, n, alto) {
    var q = N_(z),
      y = (alto || CAMINO)(0, z);
    return add([x, y, z], add(mul(q.S, s), mul(q.N, n)));
  }
  var OTRO = function (i, G) {
    return trepa(G, {
      modelo: OTROS[i % 5],
      caraId: 'otro' + i % 3
    });
  };
  var ABI = {
    manoL: 'abierta',
    manoR: 'abierta'
  };
  function manosMuslos(p) {
    var F = C.esqueleto(p);
    [['L', 1], ['R', -1]].forEach(function (s) {
      var M = F['muslo' + s[0]],
        k = F['rodilla' + s[0]].o,
        q = add(mez(M.o, k, 0.80), add(mul(M.Z, 0.082), mul(M.X, s[1] * 0.012)));
      p['brazo' + s[0]] = {
        p: q,
        polo: norma(add(mul(F.torax.X, s[1] * 0.9), [0, 0.25, -0.25])),
        dedos: norma(add(mul(M.Y, -0.75), mul(M.X, -s[1] * 0.65))),
        pulgar: norma(add(mul(M.X, -s[1] * 0.6), mul(M.Y, 0.7)))
      };
    });
    return p;
  }

  /* ============================================================
     EL GANCHO
     ============================================================ */
  // 1 — la mano se clava en el pasto al lado del lente; Tor trepa hacia la camara y detras se ve todo lo que subio
  Z.escena(0, 1.25, 'manotazo', {
    luz: luz(DIA, [0.62, 0.5, -0.35]),
    n: 1.7,
    lugar: colina(132, {
      largo: [-10, 6],
      ancho: [-6, 6],
      paso: 0.3
    }),
    figuras: [trepa({
      z: 128.2,
      v: 0.85,
      f: 1.15,
      cansa: 0.6,
      mira: -10,
      x: 0.05
    }, {
      modelo: tor({
        manoL: 'abierta',
        manoR: 'abierta',
        fino: true
      }),
      sudor: 0.8,
      cara: function (t) {
        return ESF(t);
      }
    }), OTRO(0, {
      z: 124.4,
      v: 0.75,
      f: 1.05,
      x: -2.3,
      fase: 0.3
    }), OTRO(1, {
      z: 122.1,
      v: 0.75,
      f: 1.1,
      x: 2.0,
      fase: 0.7
    }), OTRO(2, {
      z: 117.1,
      v: 0.75,
      f: 1.1,
      x: -0.6,
      fase: 0.1
    })],
    desde: 0.9,
    objetos: function (u, t, ob) {
      todo(ob, u);
      estadio(ob);
      vallas(ob, 20, 196);
      pone(ob, 'm1', function () {
        return C.matas(2600, 3, -1.5, 1.5, 127.5, 131.2, ALTO, {
          h: [0.05, 0.13]
        });
      }, {
        linea: 0,
        sombra: false
      });
    },
    cam: function (q, t, u, Fs) {
      var g = Fs[0].cabeza.o,
        m = mano(t, 0.012, 1),
        e = suave(0.35, 1, q),
        y = CAMINO(0, g[2] + 1.05);
      return {
        p: [0.36 + m[0], y + lerp(0.30, 1.25, e) + m[1], g[2] + lerp(1.05, 1.25, e)],
        m: [-0.02, g[1] - lerp(0.02, 0.25, e), g[2] - 0.1],
        fov: lerp(66, 72, e),
        foco: 1.05,
        ap: 0.005,
        rola: lerp(-9, -4, q),
        cerca: 0.04
      };
    },
    polvo: function (e, u, t, Fs, to) {
      brizna(e, to.figs[0].f.G, u, {
        n: 26
      });
      C.sudor(e, u, Fs[0], 6);
    },
    sombraR: 2.6
  });
  // 2 — de costado: la pared que es esa ladera
  Z.escena(1.25, 2.32, 'pared', {
    luz: luz(DIA, [0.75, 0.55, 0.25]),
    lugar: colina(112),
    figuras: [trepa({
      z: 111.4,
      v: 0.95,
      f: 1.3,
      x: 0.4
    }, {
      cara: function (t) {
        return ESF(t);
      }
    }), OTRO(3, {
      z: 113.9,
      v: 0.8,
      x: -1.4,
      fase: 0.4
    }), OTRO(4, {
      z: 108.7,
      v: 0.85,
      x: -0.9,
      fase: 0.8
    }), OTRO(0, {
      z: 116.2,
      v: 0.8,
      x: 0.9,
      fase: 0.2
    })],
    desde: 1,
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 20, 196);
      hierba(ob, 108.5, 114.5, 0, 5.2, 3400);
    },
    cam: function (q, t, u, Fs) {
      var g = Fs[0].pelvis.o,
        m = mano(t, 0.02, 3);
      return {
        p: [6.4 - 0.5 * q + m[0], g[1] - 0.15 + m[1], g[2] + lerp(-0.7, 0.4, q)],
        m: [0, g[1] + 0.25, g[2] + 0.35],
        fov: 42,
        foco: 6,
        ap: 0.008,
        rola: -3
      };
    },
    polvo: function (e, u, t, Fs, to) {
      to.figs.forEach(function (f) {
        brizna(e, f.f.G, u);
      });
    },
    sombraR: 5.5
  });
  // 3 — la colina entera desde el aire, con la torre
  Z.escena(2.32, 3.72, 'colina', {
    luz: luz(DIA, [-0.5, 0.5, -0.45]),
    lugar: colina(110, {
      largo: [-120, 170],
      ancho: [-30, 30],
      paso: 2.4
    }),
    figuras: [0, 1, 2, 3, 4, 5, 6].map(function (i) {
      return OTRO(i, {
        z: 40 + i * 21 + 6 * azar(i),
        x: (i % 3 - 1) * 2.4,
        v: 0.8,
        fase: azar(i * 3)
      });
    }),
    desde: 1,
    objetos: function (u, t, ob) {
      todo(ob, u);
      estadio(ob);
      vallas(ob, 14, 200);
    },
    cam: function (q, t) {
      var e = suave(-0.2, 1.1, q),
        a = lerp(-0.62, -0.22, e),
        r = lerp(222, 186, e);
      return {
        p: [Math.sin(a) * r, lerp(46, 92, e), 150 - Math.cos(a) * r],
        m: [0, lerp(74, 66, e), 150],
        fov: 58,
        rola: lerp(-6, 0, e),
        libre: true
      };
    },
    sombra: function () {
      return [0, 70, 130, 150];
    },
    reve: function () {
      return {
        bri: 0.25
      };
    }
  });
  // 4 — "mira este video": corre hacia la camara y la señala
  Z.pista(3.72, 4.8, 'mira', {
    luz: luz(DIA, [0.6, 0.5, 0.55]),
    lugar: colina(14, {
      siega: 2.4
    }),
    corr: {
      alto: CAMINO,
      v: 2.7,
      f: 1.4,
      d: 0.37,
      z: 7,
      modelo: tor({
        fino: true,
        manoR: 'senala'
      }),
      parche: DORSAL,
      retoca: function (p, t) {
        return C.apunta(p, suave(0.95, 1.22, t) + 0.1 * Math.sin(suave(0.95, 1.4, t) * Math.PI), [0.05, 0.04, 0.5], [0.1, 0.05, 1], [0.5, 0.85, 0]);
      }
    },
    desde: 0.85,
    objetos: function (u, t, ob) {
      arboles(ob);
      estadio(ob);
      lineas(ob);
      vallas(ob, 14, 60);
      hierba(ob, 7.5, 13, -1.6, 1.6, 2400);
    },
    cara: function (t) {
      return {
        boca: 'sonrisa',
        feliz: true,
        abre: Z.labios(t) * 1.05,
        cejas: 0.25,
        alza: 0.5 * suave(3.95, 4.15, t),
        parpado: C.parpado(t, 0.2)
      };
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 4);
      return {
        p: [0.5 + m[0], g[1] + 0.95 + m[1], g[2] + lerp(2.6, 2.05, suave(0, 1, q))],
        m: [-0.02, g[1] + 0.36, g[2]],
        fov: 42,
        foco: 2.1,
        ap: 0.012
      };
    }
  });

  /* ============================================================
     QUE ES
     ============================================================ */
  // 5 — 400 metros: el llano, a fondo entre la gente
  Z.pista(4.8, 7.0, 'cuatrocientos', {
    luz: luz(DIA, [-0.6, 0.5, 0.45]),
    lugar: colina(-14, {
      siega: 2.4
    }),
    corr: {
      alto: CAMINO,
      v: 5.6,
      f: 1.72,
      d: 0.29,
      alza: 0.4,
      brazo: 46,
      z: -30,
      parche: DORSAL
    },
    desde: 0.7,
    otros: [{
      v: 5.5,
      f: 1.68,
      d: 0.3,
      z: -31.6,
      x: -1.5,
      fase: 0.3
    }, {
      v: 5.4,
      f: 1.66,
      d: 0.3,
      z: -31.0,
      x: 1.7,
      fase: 0.65
    }],
    objetos: function (u, t, ob) {
      arboles(ob);
      estadio(ob);
    },
    cara: function (t) {
      return {
        boca: 'dientes',
        cejas: 0.7,
        parpado: C.parpado(t, 0.4)
      };
    },
    emite: function (e, to, u) {
      C.briznasPisadas(e, to.c.A, u);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 2);
      return {
        p: [lerp(-1.4, 1.1, suave(0, 1, q)) + m[0], g[1] - 0.45 + m[1], g[2] + lerp(4.1, 3.0, q)],
        m: [g[0], g[1] + 0.42, g[2]],
        fov: 45,
        foco: 3.6,
        ap: 0.012
      };
    },
    sombraR: 3.4
  });
  // 6 — la cara: la carrera mas dura
  Z.escena(7.0, 8.12, 'dura', {
    luz: luz(DIA, [0.7, 0.45, 0.4]),
    lugar: colina(104, {
      largo: [-8, 8],
      ancho: [-6, 6],
      paso: 0.3
    }),
    figuras: [trepa({
      z: 103,
      v: 0.5,
      f: 1.0,
      cansa: 1,
      mira: -4
    }, {
      modelo: tor({
        manoL: 'abierta',
        manoR: 'abierta',
        fino: true
      }),
      sudor: 1,
      cara: function (t) {
        return {
          boca: 'dientes',
          cejas: 1,
          parpado: 0.55 + 0.3 * Math.sin(t * 9) * Math.sin(t * 4)
        };
      }
    })],
    desde: 1,
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 20, 196);
    },
    cam: function (q, t, u, Fs) {
      var g = Fs[0].cabeza.o,
        m = mano(t, 0.012, 7);
      return {
        p: [g[0] - lerp(1.0, 0.7, q) + m[0], g[1] - 0.10 + m[1], g[2] + lerp(1.05, 1.2, q)],
        m: [g[0] + 0.02, g[1] + 0.06, g[2] - 0.02],
        fov: 33,
        foco: 1.35,
        ap: 0.014,
        rola: 6,
        cerca: 0.04
      };
    },
    polvo: function (e, u, t, Fs) {
      C.sudor(e, u, Fs[0], 12);
    },
    sombraR: 1.6
  });
  // 7 — "un ascenso vertical": la camara levanta la vista por la ladera hasta la torre
  Z.pista(8.12, 9.76, 'muro', {
    luz: luz(DIA, [-0.62, 0.5, -0.3]),
    lugar: colina(14, {
      largo: [-12, 40]
    }),
    corr: {
      alto: CAMINO,
      v: 2.2,
      f: 1.3,
      d: 0.4,
      z: 4,
      parche: DORSAL
    },
    desde: 1,
    otros: [{
      v: 2.0,
      f: 1.28,
      d: 0.42,
      z: 12,
      x: 2.2,
      fase: 0.4
    }, {
      v: 1.9,
      f: 1.22,
      d: 0.42,
      z: 17,
      x: -2.0,
      fase: 0.1
    }],
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 14, 200);
    },
    cara: ESF,
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 5),
        e = suave(0.05, 0.9, q);
      return {
        p: [-0.75 + m[0], g[1] - 0.45 + m[1], g[2] - 2.6],
        m: [0.1, g[1] + lerp(0.35, 2.5, e), g[2] + lerp(0.6, 1.9, e)],
        fov: lerp(56, 62, e)
      };
    },
    sombraR: 7
  });
  // 8 — contra el reloj: el cronometro en la mano
  var _cr = null;
  function crono() {
    if (_cr) return _cr;
    var T = global.THREE;
    var g = C.juntar([{
      geo: new T.CylinderGeometry(0.052, 0.052, 0.022, 56),
      color: 0xFFC800,
      tipo: 12,
      r: [90, 0, 0]
    }, {
      geo: new T.TorusGeometry(0.051, 0.0055, 12, 56),
      color: 0x2B2827,
      tipo: 12,
      p: [0, 0, 0.011]
    }, {
      geo: new T.CircleGeometry(0.0475, 56),
      color: 0xffffff,
      tipo: 8,
      p: [0, 0, 0.0118]
    }, {
      geo: new T.CylinderGeometry(0.009, 0.009, 0.016, 20),
      color: 0x2B2827,
      tipo: 12,
      p: [0, 0.061, 0]
    }, {
      geo: new T.CylinderGeometry(0.014, 0.014, 0.012, 24),
      color: 0xD9362B,
      tipo: 12,
      p: [0, 0.073, 0]
    }, {
      geo: new T.TorusGeometry(0.017, 0.003, 8, 24),
      color: 0xC9CDD2,
      tipo: 3,
      p: [0, 0.092, 0]
    }, {
      geo: new T.CylinderGeometry(0.007, 0.008, 0.014, 16),
      color: 0x2B2827,
      tipo: 12,
      p: [0.043, 0.044, 0],
      r: [0, 0, -45]
    }]);
    var tx = C.cartel(512, 512, function (c, W, H) {
      c.fillStyle = '#FBF8F1';
      c.fillRect(0, 0, W, H);
      c.translate(W / 2, H / 2);
      c.strokeStyle = '#14110F';
      c.fillStyle = '#14110F';
      for (var i = 0; i < 60; i++) {
        c.save();
        c.rotate(i * Math.PI / 30);
        c.lineWidth = i % 5 ? 4 : 11;
        c.beginPath();
        c.moveTo(0, -236);
        c.lineTo(0, i % 5 ? -214 : -194);
        c.stroke();
        c.restore();
      }
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = '58px "Archivo Black", Arial Black, Arial';
      for (i = 1; i <= 12; i++) {
        var a = i * Math.PI / 6;
        c.fillText(String(i * 5), Math.sin(a) * 158, -Math.cos(a) * 158 + 3);
      }
      c.font = '700 40px "Barlow Semi Condensed", Arial';
      c.fillStyle = '#D9362B';
      c.fillText('400 M', 0, 70);
      c.setTransform(1, 0, 0, 1, 0, 0);
    });
    var ag = C.juntar([{
      geo: new T.BoxGeometry(0.0022, 0.046, 0.0016),
      color: 0xD9362B,
      tipo: 12,
      p: [0, 0.017, 0.0145]
    }, {
      geo: new T.CylinderGeometry(0.004, 0.004, 0.003, 20),
      color: 0x2B2827,
      tipo: 12,
      p: [0, 0, 0.0145],
      r: [90, 0, 0]
    }]);
    return _cr = {
      g: g,
      tx: tx,
      ag: ag
    };
  }
  Z.escena(9.76, 11.5, 'reloj', {
    luz: luz(DIA, [0.55, 0.55, 0.5]),
    lugar: colina(-24, {
      siega: 2.4
    }),
    figuras: [{
      modelo: tor({
        fino: true,
        manoR: 'agarra'
      }),
      parche: DORSAL,
      cara: function (t) {
        return {
          boca: 'sonrisa',
          cejas: 0.55,
          mira: [0.35, -0.3],
          parpado: C.parpado(t, 0.7)
        };
      },
      pose: function (u) {
        var p = C.parado(u, {
            p: [0, 0, -26],
            suelo: CAMINO,
            ancho: 0.15
          }),
          F = C.esqueleto(p),
          h = F.brazoR.o;
        p.cabeza[1] -= 10;
        p.cabeza[0] += 6;
        return C.lleva(p, 'R', add(h, [-0.02 + 0.004 * Math.sin(u * 5), 0.03, 0.42]), 1, {
          polo: [-0.75, -0.65, 0],
          dedos: [0.25, 0.9, 0.25],
          pulgar: [0.75, 0.3, 0.6]
        });
      }
    }],
    desde: 1,
    objetos: function (u, t, ob, Fs) {
      arboles(ob);
      estadio(ob);
      var h = Fs[0].manoR.o,
        cr = crono(),
        o = add(h, [0.055, 0.115, 0.055]),
        Zr = norma([0.10, 0.10, 1]),
        X = norma(ve.cruz([0, 1, 0], Zr)),
        Y = ve.cruz(Zr, X),
        a = -u * 5.2,
        X2 = add(mul(X, Math.cos(a)), mul(Y, Math.sin(a))),
        Y2 = ve.cruz(Zr, X2);
      ob.push({
        id: 'crono',
        geo: cr.g,
        M: C.Me(o, X, Y, Zr),
        cartel: cr.tx,
        cartelA: [-0.0475, -0.0475, 0.095, 0.095],
        linea: 0.0012
      }, {
        id: 'aguja',
        geo: cr.ag,
        M: C.Me(o, X2, Y2, Zr),
        linea: 0
      });
    },
    cam: function (q, t, u, Fs) {
      var h = Fs[0].manoR.o,
        m = mano(t, 0.004, 2),
        e = suave(0, 1, q);
      return {
        p: [h[0] + lerp(0.10, 0.02, e) + m[0], h[1] + 0.16 + m[1], h[2] + lerp(0.62, 0.50, e)],
        m: [h[0] + lerp(0.12, 0.09, e), h[1] + 0.165, h[2]],
        fov: 42,
        foco: lerp(0.60, 0.50, e),
        ap: 0.0036,
        rola: lerp(5, -2, e),
        cerca: 0.03
      };
    },
    sombraR: 1.8
  });
  // 9 — por aqui saltan los esquiadores: uno pasa por encima de Tor
  var _sk = null;
  function esqui() {
    if (_sk) return _sk;
    var m = new C.Malla(),
      c = C.colorL(0xFFC800),
      c2 = C.colorL(0x14110F),
      i;
    for (i = 0; i < 24; i++) {
      var z0 = lerp(-1.0, 1.5, i / 24),
        z1 = lerp(-1.0, 1.5, (i + 1) / 24),
        y = function (z) {
          return z > 1.2 ? (z - 1.2) * (z - 1.2) * 1.3 : 0;
        };
      m.viga([0, y(z0), z0], [0, y(z1), z1], 0.055, 0.008, i % 8 === 3 ? c2 : c, 12);
    }
    return _sk = m.geo();
  }
  var SALT = {
    z0: 203,
    vz: -24,
    vy: 0,
    g: 4.5
  };
  function saltador(u) {
    var z = SALT.z0 + SALT.vz * u,
      y = PERFIL(203) + 2.2 + SALT.vy * u - SALT.g / 2 * u * u,
      vy = SALT.vy - SALT.g * u,
      a = Math.atan2(vy, 23) * 0.55 + 0.33,
      Y = [0, Math.sin(a), -Math.cos(a)],
      Zf = [0, -Math.cos(a), -Math.sin(a)],
      X = ve.cruz(Y, Zf),
      o = [1.1, y, z],
      w = function (x, yy, zz) {
        return add(o, add(add(mul(X, x), mul(Y, yy)), mul(Zf, zz)));
      },
      tm = 0.02 * Math.sin(u * 23);
    return {
      o: o,
      ejes: {
        X: X,
        Y: Y,
        Z: Zf
      },
      pelvis: [10, 0, 0],
      abdomen: [4, 0, 0],
      torax: [6, 0, 0],
      cuello: [-24, 0, 0],
      cabeza: [-26, 0, 0],
      pieL: {
        p: w(0.13, -0.79 + tm, 0.13),
        cab: -60,
        gira: 9,
        polo: Zf
      },
      pieR: {
        p: w(-0.13, -0.79 - tm, 0.13),
        cab: -60,
        gira: -9,
        polo: Zf
      },
      brazoL: {
        flex: -14,
        abre: 17 + 40 * tm,
        codo: 6,
        adentro: 0.6
      },
      brazoR: {
        flex: -14,
        abre: 17 - 40 * tm,
        codo: 6,
        adentro: 0.6
      }
    };
  }
  Z.escena(11.5, 14.02, 'saltador', {
    luz: luz(DIA, [-0.6, 0.55, 0.35]),
    lugar: colina(148, {
      largo: [-12, 30]
    }),
    desde: 0,
    tau: ritmo([[11.45, 1.0], [12.0, 1.45], [12.8, 1.86], [13.5, 2.16], [14.1, 2.42]]),
    figuras: [{
      modelo: tor(ABI),
      parche: DORSAL,
      cara: function (t) {
        return {
          boca: t > 12.4 ? 'o' : 'abierta',
          abre: 0.7,
          cejas: -0.7,
          alza: 0.8,
          mira: [0, 0.8]
        };
      },
      pose: function (u) {
        var p = C.gatea(u * 0.5, C.gateador({
          suelo: CAMINO,
          z: 147,
          v: 0.5,
          f: 0.9,
          mira: -16
        }));
        p.cabeza[1] += lerp(0, 46, suave(1.55, 2.0, u));
        p.cuello[1] += lerp(0, 22, suave(1.55, 2.0, u));
        return p;
      }
    }, {
      modelo: {
        mochila: false,
        gorra: false,
        polainas: false,
        mono: 0x2B4FA0,
        casco: 'bici',
        antiparras: true,
        manoL: 'abierta',
        manoR: 'abierta',
        colores: {
          casco: 0xF4F1EA,
          franja: 0xFFFFFF,
          zapato: 0xD9362B,
          guantes: 0x2B2827
        }
      },
      caraId: 'salta',
      cara: function () {
        return {
          boca: 'dientes',
          cejas: 0.4
        };
      },
      pose: function (u) {
        return saltador(u);
      }
    }],
    objetos: function (u, t, ob, Fs) {
      todo(ob, u);
      vallas(ob, 20, 196);
      hierba(ob, 144.8, 149.6, -2.4, 2.4, 3000);
      ['L', 'R'].forEach(function (S, i) {
        var F = Fs[1]['pie' + S],
          o = add(F.o, mul(F.Y, -0.10));
        ob.push({
          id: 'esqui' + S,
          geo: esqui(),
          M: C.Me(o, F.X, F.Y, F.Z)
        });
      });
    },
    cam: function (q, t, u, Fs) {
      var g = Fs[0].pelvis.o,
        j = Fs[1].pelvis.o,
        m = mano(t, 0.02, 1),
        k = suave(1.45, 2.1, u),
        P = [g[0] - 1.25 + m[0], g[1] + 0.30 + m[1], g[2] - 2.5],
        d = norma(sub(j, P)),
        a = norma([0.32, 0.42, 1]);
      d = norma([d[0], Math.min(d[1], 0.86), Math.max(d[2], 0.42)]);
      return {
        p: P,
        m: add(P, mul(norma(mez(a, d, 0.82 * k)), 5)),
        fov: lerp(54, 68, k),
        rola: lerp(-2, 9, k)
      };
    },
    sombra: function (Fs) {
      var g = Fs[0].pelvis.o;
      return [g[0], g[1] + 1, g[2] + 1, 6];
    }
  });

  /* ============================================================
     1 — LA SALIDA
     ============================================================ */
  function largada(u, x, i) {
    var k = suave(-0.2, 0.7, u),
      v = 0.012 * Math.sin(u * 7 + i * 2),
      p = C.parado(u + i, {
        p: [x, 0, -21.2],
        suelo: CAMINO,
        ancho: 0.11,
        adelanta: (i % 2 ? -1 : 1) * 0.2,
        agacha: 0.05 + 0.10 * k + v
      });
    p.pelvis[0] += 26 * k;
    p.abdomen[0] += 8 * k;
    p.torax[0] += 8 * k;
    p.cuello[0] -= 18 * k;
    p.cabeza[0] -= 16 * k;
    var s = i % 2 ? 1 : -1;
    p.brazoL = {
      flex: (s > 0 ? 44 : -34) * k,
      abre: 12,
      codo: 30 + 58 * k,
      adentro: 0.3,
      giro: 8
    };
    p.brazoR = {
      flex: (s > 0 ? -34 : 44) * k,
      abre: 12,
      codo: 30 + 58 * k,
      adentro: 0.3,
      giro: 8
    };
    return p;
  }
  Z.escena(14.02, 16.02, 'linea', {
    luz: luz(DIA, [0.62, 0.45, 0.5]),
    lugar: colina(-18, {
      siega: 2.4
    }),
    sombraR: 4.6,
    desde: 0,
    figuras: [0, 1, 2, 3, 4].map(function (i) {
      return {
        modelo: i === 2 ? tor({
          fino: true
        }) : OTROS[i],
        parche: i === 2 ? DORSAL : null,
        caraId: 'otro' + i,
        cara: function (t) {
          return {
            boca: 'seria',
            cejas: 0.8,
            parpado: C.parpado(t, i * 0.31)
          };
        },
        pose: function (u) {
          return largada(u, (i - 2) * 1.15, i);
        }
      };
    }),
    objetos: function (u, t, ob) {
      arboles(ob);
      estadio(ob);
      pone(ob, 'raya', function () {
        return C.cinta(ALTO, [[-6.4, -20.7], [6.4, -20.7]], 0.14, 0xF4F1EA, {
          y: 0.02
        });
      }, {
        linea: 0,
        sombra: false
      });
    },
    cam: function (q, t, u) {
      var m = mano(t, 0.012, 3),
        e = suave(0, 1, q);
      return {
        p: [lerp(2.5, 0.35, e) + m[0], lerp(0.45, 0.85, e) + m[1], lerp(-17.7, -17.3, e)],
        m: [lerp(0.55, 0, e), lerp(1.12, 1.2, e), -21.1],
        fov: lerp(50, 44, e),
        foco: lerp(3.4, 3.5, e),
        ap: 0.012
      };
    }
  });
  // largan: la estampida se viene encima
  Z.pista(16.02, 18.45, 'estampida', {
    luz: luz(DIA, [0.5, 0.5, 0.6]),
    lugar: colina(-12, {
      siega: 2.4
    }),
    corr: {
      alto: CAMINO,
      v: 5.4,
      f: 1.75,
      d: 0.29,
      alza: 0.4,
      brazo: 48,
      incl: 14,
      z: -25.3,
      parche: DORSAL
    },
    tau: ritmo([[16.02, 0.35], [16.5, 0.8], [17.3, 1.35], [18.45, 2.0]]),
    otros: [{
      v: 5.2,
      f: 1.7,
      d: 0.3,
      z: -25.6,
      x: -1.3,
      fase: 0.3,
      incl: 13
    }, {
      v: 5.3,
      f: 1.72,
      d: 0.3,
      z: -25.5,
      x: 1.35,
      fase: 0.62,
      incl: 14
    }, {
      v: 5.0,
      f: 1.66,
      d: 0.3,
      z: -25.4,
      x: -2.7,
      fase: 0.8,
      incl: 13
    }, {
      v: 5.05,
      f: 1.68,
      d: 0.3,
      z: -25.8,
      x: 2.8,
      fase: 0.12,
      incl: 13
    }],
    objetos: function (u, t, ob) {
      arboles(ob);
      estadio(ob);
      pone(ob, 'raya', null);
      hierba(ob, -23, -13, -2.2, 2.2, 3600);
    },
    cara: ESF,
    emite: function (e, to, u) {
      [to.c].concat(to.otros).forEach(function (c, i) {
        C.briznasPisadas(e, c.A, u, {
          n: i ? 12 : 26,
          sem: i * 50
        });
      });
    },
    sombraR: 4.4,
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 6);
      return {
        p: [0.42 + m[0], 0.38 + m[1], g[2] + lerp(6.4, 3.0, suave(0, 1, q))],
        m: [0, lerp(1.25, 1.2, q), g[2]],
        fov: 50,
        rola: lerp(-3, 3, q)
      };
    }
  });
  // 12 — el sprint de costado, con la tribuna corrida
  Z.pista(18.45, 21.04, 'sprint', {
    luz: luz(DIA, [0.6, 0.5, -0.25]),
    n: 1.35,
    lugar: colina(-12, {
      siega: 2.4
    }),
    corr: {
      alto: CAMINO,
      v: 6.3,
      f: 1.82,
      d: 0.27,
      alza: 0.44,
      brazo: 52,
      incl: 12,
      z: -31,
      x: 1.2,
      parche: DORSAL
    },
    desde: 0.5,
    otros: [{
      v: 6.15,
      f: 1.78,
      d: 0.28,
      z: -31.8,
      x: -0.6,
      fase: 0.45
    }, {
      v: 6.0,
      f: 1.74,
      d: 0.28,
      z: -30.2,
      x: -2.0,
      fase: 0.2
    }],
    objetos: function (u, t, ob) {
      arboles(ob);
      estadio(ob);
    },
    cara: ESF,
    emite: function (e, to, u) {
      C.briznasPisadas(e, to.c.A, u, {
        n: 34,
        v: 2.6
      });
    },
    sombraR: 3.4,
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 9),
        e = suave(0, 1, q);
      return {
        p: [g[0] + lerp(4.3, 3.6, e) + m[0], 0.62 + m[1], g[2] + lerp(1.9, -0.5, e)],
        m: [g[0] - 0.1, 1.12, g[2] + 0.12],
        fov: 41,
        foco: 4,
        ap: 0.01,
        rola: -2
      };
    }
  });

  /* ============================================================
     2 — ZONA DE CAIDA
     ============================================================ */
  Z.pista(21.04, 23.1, 'el pie', {
    luz: luz(DIA, [-0.62, 0.52, 0.1]),
    lugar: colina(22, {
      largo: [-14, 40]
    }),
    corr: {
      alto: CAMINO,
      v: 3.1,
      f: 1.5,
      d: 0.36,
      z: 12,
      parche: DORSAL
    },
    desde: 0.6,
    otros: [{
      v: 2.6,
      f: 1.44,
      d: 0.38,
      z: 21,
      x: -2.1,
      fase: 0.3
    }, {
      v: 2.4,
      f: 1.4,
      d: 0.4,
      z: 27,
      x: 1.7,
      fase: 0.7
    }, {
      v: 2.2,
      f: 1.4,
      d: 0.4,
      z: 34,
      x: -0.4,
      fase: 0.5
    }],
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 14, 200);
      hierba(ob, 9.5, 17, -1.6, 1.8, 2600);
    },
    cara: ESF,
    emite: function (e, to, u) {
      C.briznasPisadas(e, to.c.A, u);
    },
    sombraR: 9,
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 4),
        e = suave(0, 1, q);
      return {
        p: [1.15 + m[0], g[1] + lerp(0.1, 1.2, e) + m[1], g[2] - lerp(3.0, 4.2, e)],
        m: [0.1, g[1] + lerp(1.0, 2.3, e), g[2] + 2.6],
        fov: 56,
        rola: lerp(3, 0, e)
      };
    }
  });
  // 14 — mas de 30 grados: de costado, con el angulo dibujado
  Z.pista(23.1, 25.95, 'grados', {
    luz: luz(DIA, [0.6, 0.55, 0.3]),
    lugar: colina(80, {
      largo: [-18, 18],
      ancho: [-9, 14]
    }),
    corr: {
      base: C.CAMINA,
      alto: CAMINO,
      v: 0.86,
      f: 0.95,
      d: 0.6,
      z: 78.4,
      incl: 14,
      cansa: 0.3,
      parche: DORSAL,
      retoca: manosMuslos,
      modelo: tor(ABI)
    },
    desde: 0.6,
    otros: [{
      base: C.CAMINA,
      v: 0.8,
      f: 0.9,
      d: 0.6,
      z: 82.3,
      x: -1.8,
      fase: 0.4,
      incl: 14,
      retoca: manosMuslos
    }, {
      base: C.CAMINA,
      v: 0.8,
      f: 0.93,
      d: 0.6,
      z: 75.3,
      x: -1.2,
      fase: 0.8,
      incl: 14,
      retoca: manosMuslos
    }],
    angulo: {
      vivo: true,
      x: 0.9,
      L: 2.9,
      t0: 23.75,
      texto: '+30°'
    },
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 20, 196, -1);
      hierba(ob, 76, 83, -0.5, 3, 3000);
    },
    cara: ESF,
    sombraR: 6,
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 8);
      return {
        p: [9.8 - 0.8 * q + m[0], g[1] + 0.1 + m[1], g[2] + 0.05],
        m: [0, g[1] - 0.55, g[2] + 0.0],
        fov: 40
      };
    }
  });
  // 15 — la zona donde caen los saltadores, desde arriba
  Z.escena(25.95, 27.45, 'aterrizaje', {
    luz: luz(DIA, [-0.7, 0.5, -0.1]),
    lugar: colina(100, {
      largo: [-40, 60],
      ancho: [-14, 14],
      paso: 0.9
    }),
    figuras: [0, 1, 2, 3, 4, 5].map(function (i) {
      return i === 2 ? trepa({
        z: 101,
        x: 0.3,
        v: 0.9
      }, {
        parche: DORSAL
      }) : OTRO(i, {
        z: 84 + i * 7.5,
        x: [-3, 2.4, 0, -2.2, 3.2, 0.6][i],
        v: 0.85,
        fase: azar(i * 3)
      });
    }),
    desde: 1,
    objetos: function (u, t, ob) {
      todo(ob, u);
      estadio(ob);
      vallas(ob, 14, 200);
    },
    cam: function (q, t) {
      var e = suave(-0.1, 1.1, q);
      return {
        p: [lerp(-7, 5, e), PERFIL(146) + lerp(10, 16, e), lerp(139, 131, e)],
        m: [0.5, PERFIL(92), 92],
        fov: 50,
        rola: lerp(-8, 3, e),
        libre: true
      };
    },
    sombra: function () {
      return [0, PERFIL(100), 100, 26];
    }
  });
  // 16 — te ves obligado a inclinarte
  Z.pista(27.45, 29.9, 'inclinarte', {
    luz: luz(DIA, [0.66, 0.45, 0.4]),
    lugar: colina(84),
    corr: {
      base: C.CAMINA,
      alto: CAMINO,
      v: 0.95,
      f: 1.05,
      d: 0.58,
      z: 82.6,
      incl: 8,
      cansa: 0.35,
      parche: DORSAL,
      modelo: tor({
        manoL: 'abierta',
        manoR: 'abierta',
        fino: true
      }),
      retoca: function (p, t) {
        var k = suave(0.7, 2.7, t);
        p.pelvis[0] += 26 * k;
        p.abdomen[0] += 8 * k;
        p.torax[0] += 9 * k;
        p.cuello[0] -= 14 * k;
        p.cabeza[0] -= 12 * k;
        ['L', 'R'].forEach(function (S) {
          var b = p['brazo' + S];
          b.flex += 46 * k;
          b.codo -= 14 * k;
        });
        return p;
      }
    },
    desde: 0.6,
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 20, 196);
      hierba(ob, 82.4, 88, -0.8, 3.2, 3000);
    },
    cara: function (t) {
      return {
        boca: 'abierta',
        abre: 0.35 + 0.2 * Math.sin(t * 6),
        cejas: -0.2,
        parpado: 0.2
      };
    },
    emite: function (e, to, u, t, F) {
      C.sudor(e, u, F, 6);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.025, 1),
        e = suave(0, 1, q);
      return {
        p: [g[0] + lerp(3.2, 2.5, e) + m[0], g[1] + lerp(0.35, 0.8, e) + m[1], g[2] + lerp(1.6, 2.5, e)],
        m: [g[0], g[1] + 0.12, g[2] + 0.18],
        fov: 44,
        foco: 3.5,
        ap: 0.012
      };
    }
  });
  // 17 — las manos en la hierba
  Z.escena(29.9, 31.75, 'manos', {
    luz: luz(DIA, [-0.6, 0.42, 0.5]),
    n: 1.25,
    lugar: colina(110, {
      largo: [-5, 5],
      ancho: [-5, 5],
      paso: 0.2
    }),
    desde: 0.55,
    tau: function (t) {
      return 0.62 + (t - 29.9) * 0.62;
    },
    figuras: [trepa({
      z: 108.4,
      v: 0.7,
      f: 1.0,
      cansa: 0.4
    }, {
      modelo: tor({
        manoL: 'abierta',
        manoR: 'abierta',
        fino: true
      }),
      cara: function (t) {
        return ESF(t);
      }
    })],
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 20, 196);
      pone(ob, 'm17', function () {
        return C.matas(4200, 9, -0.95, 0.95, 108.4, 110.6, ALTO, {
          h: [0.05, 0.12]
        });
      }, {
        linea: 0,
        sombra: false
      });
    },
    cam: function (q, t, u, Fs) {
      var m = mano(t, 0.006, 2),
        z = 109.75 + 0.2 * q;
      var p = lad(z, 0.62 - 0.1 * q + m[0], 0.62, 0.20 + m[1]);
      return {
        p: p,
        m: lad(109.35 + 0.25 * q, 0.10, 0, 0.13),
        fov: 44,
        foco: 0.95,
        ap: 0.012,
        rola: -4,
        cerca: 0.03,
        piso: 0.05
      };
    },
    polvo: function (e, u, t, Fs, to) {
      brizna(e, to.figs[0].f.G, u, {
        n: 34,
        v: 1.5
      });
    },
    sombraR: 1.7
  });
  // 18 — a cuatro patas, todos
  Z.escena(31.75, 33.98, 'cuatro patas', {
    luz: luz(DIA, [0.55, 0.5, 0.5]),
    lugar: colina(116),
    desde: 1,
    figuras: [trepa({
      z: 113.2,
      v: 0.95,
      f: 1.3
    }, {
      parche: DORSAL,
      sudor: 0.6,
      modelo: tor({
        manoL: 'abierta',
        manoR: 'abierta',
        fino: true
      }),
      cara: function (t) {
        return ESF(t);
      }
    }), OTRO(0, {
      z: 112.2,
      v: 0.9,
      f: 1.2,
      x: -1.35,
      fase: 0.3
    }), OTRO(1, {
      z: 111.4,
      v: 0.92,
      f: 1.25,
      x: 1.4,
      fase: 0.7
    }), OTRO(3, {
      z: 109.6,
      v: 0.9,
      f: 1.2,
      x: -0.4,
      fase: 0.5
    }), OTRO(4, {
      z: 108.6,
      v: 0.9,
      f: 1.2,
      x: 2.4,
      fase: 0.15
    })],
    objetos: function (u, t, ob) {
      todo(ob, u);
      estadio(ob);
      vallas(ob, 20, 196);
      hierba(ob, 112, 118, -1.7, 1.7, 3600);
    },
    cam: function (q, t, u, Fs) {
      var g = Fs[0].pelvis.o,
        m = mano(t, 0.03, 5),
        e = suave(0, 1, q);
      return {
        p: lad(g[2], lerp(-1.4, 1.0, e) + m[0], lerp(2.5, 2.9, e), lerp(0.75, 1.55, e) + m[1]),
        m: [0.1, g[1] + 0.12, g[2] + 0.1],
        fov: 52,
        foco: 2.7,
        ap: 0.008
      };
    },
    polvo: function (e, u, t, Fs, to) {
      to.figs.forEach(function (f, i) {
        if (i < 3) brizna(e, f.f.G, u);
      });
      C.sudor(e, u, Fs[0], 5);
    },
    sombraR: 4.6
  });

  /* ============================================================
     3 — REDES DE AGARRE
     ============================================================ */
  var RED = [-4.2, 4.2, 126, 146],
    PEGA = C.redPunto(ALTO, RED[0], RED[1], RED[2], RED[3], 0.34);
  function malla(ob) {
    pone(ob, 'red', function () {
      return C.red(ALTO, RED[0], RED[1], RED[2], RED[3], {
        celda: 0.34,
        r: 0.0155
      });
    }, {
      linea: 0.0009
    });
    pone(ob, 'estacas', function () {
      var m = new C.Malla(),
        c = C.colorL(0xFFC800);
      for (var i = 0; i <= 8; i++) [RED[2], RED[3]].forEach(function (z) {
        var x = lerp(RED[0], RED[1], i / 8),
          y = ALTO(x, z);
        m.tubo([[x, y - 0.2, z], [x, y + 0.22, z]], 0.028, c, 12, 8);
      });
      return m.geo();
    });
  }
  var AGA = {
      manoL: 'agarra',
      manoR: 'agarra'
    },
    enRed = function (G) {
      return Object.assign({
        pega: PEGA,
        v: 0.62,
        f: 0.92,
        d: 0.66,
        alto: 0.56,
        tronco: -6,
        alzaM: 0.20,
        adel: 0.60,
        cansa: 0.6
      }, G);
    };
  function REDDER(i, G) {
    var o = OTRO(i, enRed(G));
    o.modelo = Object.assign({}, OTROS[i % 5], AGA);
    return o;
  }
  Z.escena(33.98, 36.1, 'red', {
    luz: luz(TARDE, [-0.72, 0.42, 0.2], {
      solK: 2.0
    }),
    lugar: colina(130),
    desde: 0.6,
    figuras: [trepa(enRed({
      z: 125.6,
      x: 0.2
    }), {
      modelo: tor(AGA)
    }), REDDER(1, {
      z: 130.4,
      x: -2.2,
      fase: 0.4
    }), REDDER(4, {
      z: 133.6,
      x: 1.9,
      fase: 0.8
    }), REDDER(2, {
      z: 138.2,
      x: -0.7,
      fase: 0.2
    })],
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 20, 196);
      malla(ob);
      hierba(ob, 123, 128.4, -2, 2, 3000);
    },
    cam: function (q, t, u, Fs) {
      var g = Fs[0].pelvis.o,
        m = mano(t, 0.02, 7),
        e = suave(0, 1, q);
      return {
        p: lad(g[2], lerp(-1.9, -0.9, e) + m[0], -2.5, lerp(0.35, 0.95, e) + m[1]),
        m: lad(g[2], 0.35, 2.4, 0.85),
        fov: 52,
        rola: lerp(-5, 0, e),
        piso: 0.2
      };
    },
    sombraR: 7
  });
  Z.escena(36.1, 38.95, 'trepar', {
    luz: luz(TARDE, [0.55, 0.45, 0.5], {
      solK: 2.0
    }),
    lugar: colina(134),
    desde: 1,
    figuras: [trepa(enRed({
      z: 131.2,
      x: 0,
      mira: -6
    }), {
      modelo: tor({
        manoL: 'agarra',
        manoR: 'agarra',
        fino: true
      }),
      parche: DORSAL,
      sudor: 0.9,
      cara: function (t) {
        return ESF(t);
      }
    }), REDDER(0, {
      z: 128.6,
      x: 1.6,
      fase: 0.4
    }), REDDER(3, {
      z: 127.6,
      x: -1.5,
      fase: 0.8
    })],
    objetos: function (u, t, ob) {
      todo(ob, u);
      estadio(ob);
      vallas(ob, 20, 196);
      malla(ob);
      hierba(ob, 131, 135.4, -1.7, 1.7, 3000, [0.03, 0.08]);
    },
    cam: function (q, t, u, Fs) {
      var g = Fs[0].pelvis.o,
        m = mano(t, 0.018, 3),
        e = suave(0, 1, q);
      return {
        p: lad(g[2], lerp(0.95, -0.75, e) + m[0], lerp(2.35, 2.05, e), lerp(0.62, 1.05, e) + m[1]),
        m: add(Fs[0].cabeza.o, [0, -0.13, -0.1]),
        fov: 50,
        foco: 1.8,
        ap: 0.009,
        rola: lerp(4, -3, e)
      };
    },
    polvo: function (e, u, t, Fs) {
      C.sudor(e, u, Fs[0], 7);
    },
    sombraR: 3.4
  });
  Z.escena(38.95, 41.15, 'cenital', {
    luz: luz(TARDE, [-0.75, 0.42, 0.1], {
      solK: 2.0
    }),
    lugar: colina(136, {
      largo: [-16, 16],
      ancho: [-10, 10]
    }),
    desde: 1.4,
    figuras: [trepa(enRed({
      z: 134.4,
      x: 0.35
    }), {
      modelo: tor(AGA)
    }), REDDER(0, {
      z: 137.2,
      x: -2.1,
      fase: 0.4
    }), REDDER(1, {
      z: 131.6,
      x: 2.4,
      fase: 0.8
    }), REDDER(2, {
      z: 139.2,
      x: 1.8,
      fase: 0.1
    }), REDDER(4, {
      z: 130.4,
      x: -1.4,
      fase: 0.6
    })],
    objetos: function (u, t, ob) {
      vallas(ob, 20, 196);
      lineas(ob);
      malla(ob);
      arboles(ob, false);
    },
    cam: function (q, t, u, Fs) {
      var e = suave(-0.1, 1.1, q),
        g = Fs[0].pelvis.o,
        z = g[2] - 0.1;
      return {
        p: lad(z, g[0] + 0.1, -1.4, lerp(5.6, 7.4, e)),
        m: lad(z, g[0], 0.25, 0),
        fov: 44,
        rola: lerp(-14, 6, e),
        libre: true
      };
    },
    sombra: function () {
      return [0, PERFIL(135), 135, 8.5];
    }
  });
  // la mano cierra sobre la cuerda; el pie busca la malla
  Z.escena(41.15, 42.7, 'puño', {
    luz: luz(TARDE, [0.6, 0.4, 0.55], {
      solK: 2.0
    }),
    n: 1.25,
    lugar: colina(134, {
      largo: [-5, 6],
      ancho: [-5, 5],
      paso: 0.2
    }),
    tau: function (t) {
      return 1.05 + (t - 41.15) * 0.7;
    },
    figuras: [trepa(enRed({
      z: 132.4,
      x: 0.0,
      f: 0.8
    }), {
      modelo: tor({
        manoL: 'agarra',
        manoR: 'agarra',
        fino: true
      }),
      sudor: 0.9,
      cara: function (t) {
        return ESF(t);
      }
    })],
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 20, 196);
      malla(ob);
      pone(ob, 'm20', function () {
        return C.matas(2600, 5, -1.1, 1.1, 132.2, 135, ALTO, {
          h: [0.04, 0.09]
        });
      }, {
        linea: 0,
        sombra: false
      });
    },
    cam: function (q, t, u, Fs) {
      var m = mano(t, 0.006, 1),
        z = Fs[0].pelvis.o[2] + 1.12;
      return {
        p: lad(z, 0.72 - 0.14 * q + m[0], 0.42, 0.34 + m[1]),
        m: lad(z, 0.0, -0.58, 0.12),
        fov: 47,
        foco: 1.3,
        ap: 0.006,
        cerca: 0.04,
        piso: 0.08,
        rola: -3
      };
    },
    sombraR: 1.7
  });
  Z.escena(42.7, 44.22, 'pies', {
    luz: luz(TARDE, [0.7, 0.42, -0.2], {
      solK: 2.0
    }),
    n: 1.25,
    lugar: colina(133, {
      largo: [-5, 6],
      ancho: [-5, 5],
      paso: 0.2
    }),
    tau: function (t) {
      return 0.8 + (t - 42.7) * 0.75;
    },
    figuras: [trepa(enRed({
      z: 132.4,
      x: 0.0,
      f: 0.85
    }), {
      modelo: tor({
        manoL: 'agarra',
        manoR: 'agarra',
        fino: true
      }),
      cara: function (t) {
        return ESF(t);
      }
    })],
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 20, 196);
      malla(ob);
      pone(ob, 'm20', null);
    },
    cam: function (q, t, u, Fs) {
      var g = Fs[0].pelvis.o,
        m = mano(t, 0.008, 5);
      return {
        p: lad(g[2], 0.72 - 0.1 * q + m[0], -1.05, 0.26 + m[1]),
        m: lad(g[2], 0.02, 0.05, 0.28),
        fov: 50,
        foco: 1.1,
        ap: 0.010,
        rola: 5,
        cerca: 0.04,
        piso: 0.1
      };
    },
    sombraR: 1.8
  });

  /* ============================================================
     4 — EL NUDILLO
     ============================================================ */
  Z.escena(44.22, 46.28, 'asoma', {
    luz: luz(TARDE, [-0.6, 0.35, -0.55]),
    lugar: colina(159),
    desde: 0.9,
    figuras: [trepa({
      z: 150.6,
      v: 1.25,
      f: 1.35,
      x: 0.2,
      mira: -14
    }, {
      parche: DORSAL,
      sudor: 0.8,
      cara: function (t) {
        return {
          boca: 'abierta',
          abre: 0.5,
          cejas: -0.3,
          parpado: 0.3
        };
      }
    }), OTRO(1, {
      z: 148.4,
      v: 1.2,
      f: 1.3,
      x: -1.5,
      fase: 0.4
    })],
    objetos: function (u, t, ob) {
      arboles(ob);
      estadio(ob);
      lineas(ob);
      vallas(ob, 20, 196);
      pone(ob, 'm23', function () {
        return C.matas(3000, 23, -1.6, 1.6, 153.4, 157, ALTO, {
          h: [0.05, 0.13]
        });
      }, {
        linea: 0,
        sombra: false
      });
    },
    cam: function (q, t, u) {
      var m = mano(t, 0.015, 2),
        e = suave(0, 1, q),
        z = 157.4;
      return {
        p: [lerp(0.65, 0.35, e) + m[0], CAMINO(0, z) + lerp(0.34, 0.62, e) + m[1], z],
        m: [0.12, CAMINO(0, 153.8) + 0.45, 153.6],
        fov: 48,
        foco: 3.6,
        ap: 0.012
      };
    },
    polvo: function (e, u, t, Fs, to) {
      brizna(e, to.figs[0].f.G, u);
      C.sudor(e, u, Fs[0], 5);
    },
    sombraR: 3.6
  });
  Z.pista(46.28, 48.52, 'transicion', {
    luz: luz(TARDE, [0.72, 0.36, 0.3]),
    lugar: colina(176),
    corr: {
      base: C.CAMINA,
      alto: CAMINO,
      v: 0.8,
      f: 0.82,
      d: 0.62,
      z: 173.4,
      incl: 40,
      cansa: 0.9,
      parche: DORSAL,
      modelo: tor({
        manoL: 'abierta',
        manoR: 'abierta',
        fino: true
      }),
      sudor: 1,
      retoca: function (p, t) {
        p.torax[0] += 4 * Math.sin(t * 7.5);
        return manosMuslos(p);
      }
    },
    desde: 0.8,
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 20, 196);
      hierba(ob, 173, 178.4, -1.6, 1.8, 2600);
    },
    cara: function (t) {
      return {
        boca: 'abierta',
        abre: 0.45 + 0.25 * Math.sin(t * 7.5),
        cejas: -0.3,
        parpado: 0.35 + 0.5 * C.parpado(t, 0.2)
      };
    },
    emite: function (e, to, u, t, F) {
      C.sudor(e, u, F, 7);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 3);
      return {
        p: [g[0] + lerp(1.9, 1.35, q) + m[0], g[1] + 0.12 + m[1], g[2] + lerp(2.3, 2.4, q)],
        m: [g[0], g[1] + 0.22, g[2] + 0.12],
        fov: 42,
        foco: 2.8,
        ap: 0.012
      };
    }
  });
  // 25 — la pendiente afloja: el angulo va debajo de sus pies y baja en vivo
  Z.pista(48.52, 51.75, 'perfil', {
    luz: luz(TARDE, [0.62, 0.42, 0.2], {
      solK: 2.0
    }),
    lugar: colina(157, {
      largo: [-18, 18],
      ancho: [-10, 13]
    }),
    corr: {
      alto: CAMINO,
      v: 2.35,
      f: 1.28,
      d: 0.42,
      z: 152.4,
      incl: 14,
      cansa: 0.3,
      parche: DORSAL
    },
    desde: 0.5,
    otros: [{
      v: 1.9,
      f: 1.24,
      d: 0.44,
      z: 149.4,
      x: -1.6,
      incl: 14,
      fase: 0.4
    }, {
      v: 2.0,
      f: 1.2,
      d: 0.42,
      z: 158.4,
      x: -1.8,
      fase: 0.2
    }],
    angulo: {
      vivo: true,
      x: 0.9,
      L: 2.7,
      t0: 48.75
    },
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 20, 196, -1);
      hierba(ob, 151, 163, -0.4, 2.6, 4200);
    },
    cara: function (t) {
      return {
        boca: 'abierta',
        abre: 0.3,
        cejas: -0.2
      };
    },
    sombraR: 6,
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 4);
      return {
        p: [9.8 - 0.7 * q + m[0], g[1] + 0.7 + m[1], g[2] - 0.05],
        m: [0, g[1] - 0.30, g[2] - 0.05],
        fov: 40
      };
    }
  });
  // 26 — el falso descanso: sonrie, levanta la vista y ahi esta lo que falta
  Z.pista(51.75, 54.48, 'falso', {
    luz: luz(TARDE, [-0.6, 0.34, -0.4]),
    lugar: colina(190, {
      largo: [-14, 14]
    }),
    corr: {
      base: C.CAMINA,
      alto: CAMINO,
      v: 0.75,
      f: 0.82,
      d: 0.62,
      z: 187.4,
      incl: 6,
      cansa: 0.3,
      parche: DORSAL,
      sudor: 0.8,
      modelo: tor({
        manoL: 'relajada',
        manoR: 'relajada',
        fino: true
      }),
      retoca: function (p, t) {
        var k = suave(1.5, 1.9, t);
        p.cabeza[0] -= 14 * k;
        p.cuello[0] -= 12 * k;
        return p;
      }
    },
    desde: 0.6,
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 20, 196);
      hierba(ob, 186.5, 194, -1.8, 1.8, 3000);
    },
    cara: function (t) {
      var k = t > 52.75;
      return k ? {
        boca: t > 53.0 ? 'o' : 'seria',
        cejas: -0.9,
        alza: 0.9,
        mira: [0, 0.8]
      } : {
        boca: 'sonrisa',
        feliz: t < 52.55,
        cejas: -0.3,
        parpado: 0.1
      };
    },
    sombraR: 3,
    cam: function (g, q, t, F) {
      var m = mano(t, 0.015, 6),
        e = suave(52.95, 53.9, t),
        a = lerp(0.35, 2.65, e),
        r = lerp(1.9, 2.5, e),
        b = suave(53.0, 54.2, t);
      return {
        p: [g[0] + Math.sin(a) * r + m[0], g[1] + lerp(0.55, 0.05, e) + m[1], g[2] + Math.cos(a) * r],
        m: [g[0] - 0.12 * b, g[1] + lerp(0.55, 1.35, b), g[2] + lerp(0, 1.6, b)],
        fov: lerp(38, 62, e),
        foco: lerp(1.9, 6, e),
        ap: 0.010 * (1 - e)
      };
    }
  });

  /* ============================================================
     5 — MESA DE DESPEGUE
     ============================================================ */
  var ENRAMPA = {
    base: C.CAMINA,
    alto: CAMINO,
    v: 0.72,
    f: 0.92,
    d: 0.62,
    incl: 17,
    cansa: 0.3
  };
  function conSoga(lane) {
    return function (p, t, A) {
      return C.agarrado(p, t, A, {
        linea: function (l, z) {
          return add(SOGA((lane || 0) + l * 0.5, z), [0, 0.012, 0]);
        },
        adel: 0.46,
        alza: 0.10,
        d: 0.64,
        dedos: function (l, d) {
          return [-l * 0.35, -0.85, 0.35];
        },
        pulgar: function (l, d) {
          return add(d, [-l * 0.4, 0.2, 0]);
        },
        polo: function (l) {
          return [l * 0.8, -0.55, -0.6];
        }
      });
    };
  }
  var escala = function (i, z, lane, fase) {
    return Object.assign({}, ENRAMPA, {
      z: z,
      x: lane,
      fase: fase,
      retoca: conSoga(lane),
      modelo: Object.assign({}, OTROS[i], AGA),
      caraId: 'otro' + i % 3
    });
  };
  Z.pista(54.48, 56.94, 'mesa', {
    paso: 'madera',
    luz: luz(TARDE, [-0.7, 0.3, 0.1]),
    lugar: colina(200, {
      largo: [-14, 12]
    }),
    corr: Object.assign({}, ENRAMPA, {
      z: 202.4,
      retoca: conSoga(0),
      modelo: tor(AGA)
    }),
    desde: 0.4,
    otros: [escala(1, 206.2, -2, 0.4), escala(3, 209.4, 2, 0.7), escala(0, 213.5, 0, 0.2)],
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 20, 196);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 1),
        e = suave(0, 1, q);
      return {
        p: [lerp(-3.0, -1.0, e) + m[0], PERFIL(199) + lerp(0.9, 1.5, e) + m[1], 198.2 + 0.5 * e],
        m: [0.2, PERFIL(207) + 0.2 + 0.8 * e, 207],
        fov: 56,
        rola: lerp(-3, 0, e)
      };
    },
    sombraR: 8
  });
  Z.pista(56.94, 59.35, 'rampa', {
    paso: 'madera',
    luz: luz(TARDE, [0.75, 0.32, 0.15]),
    lugar: colina(208, {
      largo: [-14, 14]
    }),
    corr: Object.assign({}, ENRAMPA, {
      z: 207.6,
      retoca: conSoga(0),
      modelo: tor({
        manoL: 'agarra',
        manoR: 'agarra',
        fino: true
      }),
      parche: DORSAL
    }),
    desde: 0.6,
    otros: [escala(2, 211.5, -2, 0.4), escala(4, 203.9, -2, 0.7)],
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 20, 196);
    },
    cara: ESF,
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 4),
        e = suave(0, 1, q);
      return {
        p: lad(g[2], lerp(2.2, 1.9, e) + m[0], lerp(2.9, 2.2, e), lerp(1.1, 1.6, e) + m[1]),
        m: [0.05, g[1] + 0.2, g[2] + 0.15],
        fov: 47,
        foco: 3.4,
        ap: 0.010,
        rola: lerp(-7, -2, e),
        libre: true
      };
    },
    sombraR: 5
  });
  Z.pista(59.35, 61.0, 'vacio', {
    paso: 'madera',
    luz: luz(TARDE, [0.6, 0.36, 0.45]),
    lugar: colina(205, {
      largo: [-20, 14]
    }),
    corr: Object.assign({}, ENRAMPA, {
      z: 214.6,
      v: 0.7,
      retoca: conSoga(0),
      modelo: tor({
        manoL: 'agarra',
        manoR: 'agarra',
        fino: true
      }),
      parche: DORSAL,
      sudor: 0.9
    }),
    desde: 0.6,
    otros: [escala(1, 211.2, 2, 0.4), escala(3, 208.4, -2, 0.7)],
    objetos: function (u, t, ob) {
      todo(ob, u);
      estadio(ob);
      vallas(ob, 20, 196);
    },
    cara: ESF,
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 8),
        e = suave(0, 1, q);
      return {
        p: [g[0] + lerp(0.75, 0.3, e) + m[0], g[1] + lerp(1.75, 1.95, e) + m[1], g[2] + 1.95],
        m: [g[0], g[1] + 0.15, g[2] + 0.1],
        fov: 58,
        foco: 2.3,
        ap: 0.008,
        rola: lerp(-6, 2, e),
        libre: true
      };
    },
    sombraR: 4
  });
  Z.pista(61.0, 62.94, 'cuerdas', {
    paso: 'madera',
    luz: luz(TARDE, [0.55, 0.36, 0.5]),
    n: 1.2,
    lugar: colina(210, {
      largo: [-14, 14]
    }),
    corr: Object.assign({}, ENRAMPA, {
      z: 210.4,
      v: 0.72,
      f: 0.95,
      retoca: conSoga(0),
      modelo: tor({
        manoL: 'agarra',
        manoR: 'agarra',
        fino: true
      }),
      parche: DORSAL,
      sudor: 0.9
    }),
    desde: 0.75,
    tau: function (t) {
      return 0.8 + (t - 61.0) * 0.8;
    },
    objetos: function (u, t, ob) {
      todo(ob, u);
      vallas(ob, 20, 196);
    },
    cara: ESF,
    cam: function (g, q, t, F) {
      var m = mano(t, 0.008, 2),
        h = F.manoL.o,
        y = PERFIL(g[2] + 0.55) + 0.74;
      return {
        p: [lerp(1.55, 1.35, q) + m[0], y + 0.62 + m[1], g[2] + 1.75],
        m: [0.10, y + 0.34, g[2] + 0.22],
        fov: 44,
        foco: 1.95,
        ap: 0.012,
        cerca: 0.04,
        libre: true
      };
    },
    sombraR: 2.4
  });

  /* ============================================================
     6 — TORRE DE IMPULSO
     ============================================================ */
  function ESCALON(x, z) {
    return PERFIL(222 + (Math.floor((z + 0.06 - 222) / 0.27) + 0.5) * 0.27);
  }
  var ENTORRE = {
    base: C.CAMINA,
    alto: CAMINO,
    sueloPie: ESCALON,
    v: 0.92,
    f: 0.852,
    d: 0.62,
    incl: 16,
    alza: 0.17,
    cansa: 0.3,
    talon: 0,
    despega: 34
  };
  function conBaranda(x0) {
    return function (p, t, A) {
      return C.agarrado(p, t, A, {
        linea: function (l, z) {
          return [x0 + l * 0.56, PERFIL(z) + BAR + 0.03, z];
        },
        adel: 0.40,
        alza: 0.09,
        d: 0.66,
        dedos: function (l) {
          return [l * 0.55, -0.35, 0.75];
        },
        pulgar: function (l, d) {
          return add(d, [-l * 0.7, 0, 0]);
        },
        polo: function (l) {
          return [l * 0.65, -0.7, -0.6];
        }
      });
    };
  }
  var sube = function (i, z, fase) {
    return Object.assign({}, ENTORRE, {
      z: z,
      fase: fase,
      retoca: conBaranda(0),
      modelo: Object.assign({}, OTROS[i], AGA),
      caraId: 'otro' + i % 3
    });
  };
  Z.pista(62.94, 65.24, 'torre', {
    paso: 'metal',
    luz: luz(TARDE, [-0.62, 0.32, -0.35]),
    lugar: colina(214, {
      largo: [-14, 14]
    }),
    corr: Object.assign({}, ENTORRE, {
      z: 223.6,
      retoca: conBaranda(0),
      modelo: tor(AGA)
    }),
    desde: 0.4,
    otros: [sube(1, 229.5, 0.4), sube(3, 237.8, 0.7), sube(0, 249, 0.2)],
    objetos: function (u, t, ob) {
      todo(ob, u);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 1),
        e = suave(0, 1, q);
      return {
        p: [lerp(-0.95, -0.4, e) + m[0], g[1] - 0.55 + m[1], g[2] - lerp(2.6, 3.2, e)],
        m: [0.05, g[1] + lerp(0.6, 2.7, e), g[2] + lerp(1.0, 2.6, e)],
        fov: lerp(56, 66, e),
        rola: lerp(4, -2, e),
        libre: true
      };
    },
    sombraR: 9
  });
  Z.pista(65.24, 67.0, 'acero', {
    paso: 'metal',
    luz: luz(TARDE, [0.78, 0.30, 0.1]),
    n: 1.2,
    lugar: colina(236, {
      paso: 0.8
    }),
    corr: Object.assign({}, ENTORRE, {
      z: 237.4,
      retoca: conBaranda(0),
      modelo: tor(AGA),
      parche: DORSAL
    }),
    desde: 0.4,
    otros: [sube(4, 241.4, 0.4), sube(2, 233.6, 0.7)],
    objetos: function (u, t, ob) {
      todo(ob, u);
    },
    cara: ESF,
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 1),
        e = suave(-0.1, 1.1, q);
      return {
        p: [lerp(12.5, 10.5, e), g[1] + lerp(-3.4, 2.6, e), g[2] - lerp(6.0, 2.0, e)],
        m: [0, g[1] + lerp(-0.6, 0, e), g[2] + 0.3],
        fov: 40,
        rola: -3,
        libre: true
      };
    },
    sombraR: 7
  });
  Z.pista(67.0, 69.68, '37 grados', {
    paso: 'metal',
    luz: luz(TARDE, [0.8, 0.34, 0.0]),
    lugar: colina(248, {
      paso: 0.8
    }),
    corr: Object.assign({}, ENTORRE, {
      z: 247.0,
      retoca: conBaranda(0),
      modelo: tor(AGA),
      parche: DORSAL
    }),
    desde: 0.3,
    otros: [sube(0, 251.6, 0.4)],
    angulo: {
      vivo: true,
      x: 2.95,
      L: 2.9,
      t0: 67.35,
      texto: '37°'
    },
    objetos: function (u, t, ob) {
      todo(ob, u);
    },
    cara: ESF,
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 2);
      return {
        p: [12.2 - 0.8 * q + m[0], g[1] + 2.4 + m[1], g[2] + 0.1],
        m: [0, g[1] - 0.95, g[2] + 0.0],
        fov: 38,
        libre: true
      };
    },
    sombraR: 6
  });
  Z.pista(69.68, 71.96, 'barandas', {
    paso: 'metal',
    luz: luz(TARDE, [0.55, 0.32, 0.55]),
    lugar: colina(200, {
      largo: [-30, 20],
      paso: 0.8
    }),
    corr: Object.assign({}, ENTORRE, {
      z: 262.4,
      retoca: conBaranda(0),
      modelo: tor({
        manoL: 'agarra',
        manoR: 'agarra',
        fino: true
      }),
      parche: DORSAL,
      sudor: 1
    }),
    desde: 0.5,
    otros: [sube(1, 256.2, 0.4), sube(4, 249.4, 0.8)],
    objetos: function (u, t, ob) {
      todo(ob, u);
      estadio(ob);
      vallas(ob, 20, 196);
    },
    cara: ESF,
    emite: function (e, to, u, t, F) {
      C.sudor(e, u, F, 7);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 8),
        e = suave(0, 1, q);
      return {
        p: [g[0] + lerp(-0.5, 0.45, e) + m[0], g[1] + lerp(1.65, 1.85, e) + m[1], g[2] + lerp(1.75, 1.95, e)],
        m: [g[0], g[1] + 0.12, g[2] + 0.15],
        fov: 60,
        foco: 2.2,
        ap: 0.006,
        rola: lerp(5, -4, e),
        libre: true
      };
    },
    sombraR: 4
  });

  /* ============================================================
     7 y 8 — LA CIMA
     ============================================================ */
  var TOPE = PERFIL(278);
  function gentecima(ob) {
    pone(ob, 'gente7', function () {
      var L = [];
      for (var i = 0; i < 26; i++) {
        var l = i % 2 ? 1 : -1;
        L.push([l * (2.6 + 1.5 * azar(i * 3)), 277.6 + Math.floor(i / 2) * 0.72, -90 * l, i + 4, TOPE]);
      }
      return C.publico(L, null, {
        lod: 0,
        festeja: 0.85,
        bandera: 0.2
      });
    }, {
      linea: 0.0014
    });
    var P = C.portal('META', {
      w: 3.6,
      h: 3.3
    });
    ob.push({
      id: 'meta',
      geo: P.geo,
      cartel: P.cartel,
      cartelA: P.cartelA,
      p: [0, TOPE, 279.6]
    });
  }
  var ORO = Object.assign({}, TARDE, {
    solK: 2.35
  });
  Z.pista(71.96, 74.5, 'a la vista', {
    paso: 'metal',
    luz: luz(ORO, [0.55, 0.28, 0.4]),
    lugar: colina(200, {
      largo: [-30, 20],
      paso: 0.8
    }),
    corr: Object.assign({}, ENTORRE, {
      v: 1.62,
      f: 1.2,
      d: 0.52,
      z: 266.6,
      incl: 14,
      alza: 0.2,
      retoca: conBaranda(0),
      modelo: tor(AGA),
      parche: DORSAL,
      sudor: 0.9
    }),
    desde: 0.5,
    otros: [sube(3, 258.5, 0.4)],
    objetos: function (u, t, ob) {
      todo(ob, u);
      estadio(ob);
      vallas(ob, 20, 196);
      gentecima(ob);
    },
    cara: ESF,
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 3),
        e = suave(0, 1, q);
      return {
        p: [lerp(0.42, 0.1, e) + m[0], TOPE + lerp(1.75, 1.25, e) + m[1], lerp(276.1, 275.7, e)],
        m: [0, g[1] + 0.35, g[2]],
        fov: lerp(34, 40, e),
        libre: true
      };
    },
    sombraR: 7
  });
  Z.pista(74.5, 76.72, 'agonia', {
    paso: 'metal',
    luz: luz(ORO, [0.65, 0.3, 0.45]),
    lugar: colina(200, {
      largo: [-30, 20],
      paso: 0.8
    }),
    corr: Object.assign({}, ENTORRE, {
      v: 1.35,
      f: 1.25,
      z: 266.5,
      incl: 22,
      retoca: conBaranda(0),
      modelo: tor({
        manoL: 'agarra',
        manoR: 'agarra',
        fino: true
      }),
      sudor: 1
    }),
    desde: 0.6,
    objetos: function (u, t, ob) {
      todo(ob, u);
      estadio(ob);
    },
    cara: function (t) {
      return {
        boca: 'dientes',
        cejas: 1,
        parpado: 0.6 + 0.35 * Math.sin(t * 8) * Math.sin(t * 3.1),
        arruga: 1
      };
    },
    emite: function (e, to, u, t, F) {
      C.sudor(e, u, F, 16);
    },
    cam: function (g, q, t, F) {
      var h = F.cabeza.o,
        m = mano(t, 0.02, 5),
        e = suave(0, 1, q);
      return {
        p: [h[0] + lerp(0.34, -0.16, e) + m[0], h[1] + 0.26 + m[1], h[2] + lerp(1.34, 1.08, e)],
        m: [h[0], h[1] + 0.08, h[2]],
        fov: 37,
        foco: 1.35,
        ap: 0.012,
        rola: lerp(-5, 5, e),
        libre: true,
        cerca: 0.04
      };
    },
    sombraR: 2.2
  });
  var FINAL = function (o) {
    return Object.assign({
      alto: function (x, z) {
        return PERFIL(z);
      },
      v: 3.4,
      f: 1.62,
      d: 0.36,
      incl: 15,
      alza: 0.36,
      brazo: 46,
      abre: 24,
      parche: DORSAL
    }, o);
  };
  Z.pista(76.72, 79.75, 'final', {
    paso: 'metal',
    luz: luz(ORO, [-0.7, 0.28, 0.35]),
    lugar: colina(200, {
      largo: [-30, 20],
      paso: 0.8
    }),
    corr: FINAL({
      z: 266.9,
      v: 3.1
    }),
    tau: ritmo([[76.7, 0.4], [77.6, 1.3], [78.6, 2.35], [79.8, 3.35]]),
    objetos: function (u, t, ob) {
      todo(ob, u);
      estadio(ob);
      gentecima(ob);
    },
    cara: ESF,
    emite: function (e, to, u, t, F) {
      C.sudor(e, u, F, 6);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 7),
        e = suave(0, 1, q),
        y = 0.95;
      for (var i = -4; i <= 4; i++) y += PERFIL(g[2] + i * 0.35) / 9;
      g = [g[0], y, g[2]];
      return {
        p: [lerp(-1.15, -1.0, e) + m[0], g[1] + lerp(0.7, 0.15, e) + m[1], g[2] - lerp(2.6, 2.4, e)],
        m: [0.05, g[1] + 0.42, g[2] + 0.7],
        fov: 52,
        rola: lerp(-4, 3, e),
        libre: true
      };
    },
    sombraR: 4
  });
  Z.pista(79.75, 81.72, 'llega', {
    luz: luz(ORO, [0.6, 0.32, 0.5]),
    n: 1.2,
    lugar: colina(200, {
      largo: [-30, 20],
      paso: 0.8
    }),
    corr: FINAL({
      z: 274.4,
      v: 3.0,
      f: 1.45,
      incl: 4,
      medalla: false,
      modelo: tor({
        manoL: 'puno',
        manoR: 'puno',
        fino: true
      }),
      sudor: 0.9,
      retoca: function (p, t) {
        return C.festeja(p, t, suave(1.15, 1.5, t), {
          vel: 7
        });
      }
    }),
    tau: ritmo([[79.7, 0.9], [80.4, 1.42], [81.75, 2.02]]),
    objetos: function (u, t, ob) {
      todo(ob, u);
      gentecima(ob);
      pone(ob, 'liston', null);
    },
    cara: function (t) {
      return {
        boca: 'abierta',
        abre: 0.95,
        feliz: true,
        cejas: -0.2,
        alza: 0.5
      };
    },
    emite: function (e, to, u, t) {
      C.papelitos(e, (t - 80.0) * 0.8, [0, TOPE, 280], {
        n: 420,
        radio: 3.6
      });
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 2),
        e = suave(0, 1, q);
      return {
        p: [lerp(-0.9, -0.35, e) + m[0], TOPE + 0.95 + m[1], lerp(284.6, 283.9, e)],
        m: [0, TOPE + lerp(1.35, 1.5, e), g[2]],
        fov: 47,
        foco: Math.max(2, 284 - g[2]),
        ap: 0.006,
        libre: true
      };
    },
    sombraR: 3.4
  });
  // 39 — tirado en la alfombra
  Z.escena(81.72, 83.78, 'tirado', {
    luz: luz(ORO, [-0.42, 0.85, 0.3], {
      solK: 1.9
    }),
    lugar: colina(200, {
      largo: [-30, 20],
      paso: 0.8
    }),
    desde: 0,
    figuras: [{
      modelo: tor({
        manoL: 'abierta',
        manoR: 'relajada',
        fino: true
      }),
      sudor: 1,
      parche: DORSAL,
      cara: function (t) {
        return {
          boca: 'abierta',
          abre: 0.55 + 0.25 * Math.sin(t * 7.8),
          cejas: -0.3,
          parpado: t < 82.9 ? 0.9 : 0.2,
          feliz: false
        };
      },
      pose: function (u) {
        return C.acostado(u, {
          p: [0, TOPE + 0.02, 281.9],
          rumbo: 180,
          resp: 1.2
        });
      }
    }],
    objetos: function (u, t, ob) {
      todo(ob, u);
      gentecima(ob);
    },
    cam: function (q, t) {
      var e = suave(-0.1, 1.1, q),
        m = mano(t, 0.012, 3);
      return {
        p: [0.35 + m[0], TOPE + lerp(3.1, 2.4, e), 281.5 + m[1]],
        m: [0.02, TOPE, 281.55],
        fov: 46,
        rola: lerp(206, 170, e),
        libre: true
      };
    },
    polvo: function (e, u, t) {
      C.papelitos(e, 2.5 + u * 0.6, [0, TOPE, 281.6], {
        n: 220,
        radio: 2.6,
        alto: 1.9
      });
    },
    sombraR: 2.4
  });
  // 40 — arriba de todo: los brazos en alto y el valle abajo
  Z.escena(83.78, 85.66, 'gloria', {
    luz: luz(ORO, [0.62, 0.34, 0.42]),
    lugar: colina(180, {
      largo: [-60, 40],
      ancho: [-20, 20],
      paso: 1.2
    }),
    desde: 0,
    figuras: [{
      modelo: tor({
        manoL: 'puno',
        manoR: 'puno'
      }),
      parche: DORSAL,
      cara: function () {
        return {
          boca: 'abierta',
          abre: 0.9,
          feliz: true,
          alza: 0.4
        };
      },
      pose: function (u) {
        var b = 0.05 * Math.abs(Math.sin(u * 7)),
          p = C.parado(u, {
            p: [0, TOPE, 276.5],
            ancho: 0.17
          });
        p.o[1] -= b;
        return C.festeja(p, u, suave(-0.3, 0.25, u), {
          vel: 7
        });
      }
    }],
    objetos: function (u, t, ob) {
      todo(ob, u);
      estadio(ob);
      vallas(ob, 14, 200);
      var P = C.portal('META', {
        w: 3.6,
        h: 3.3
      });
      ob.push({
        id: 'meta',
        geo: P.geo,
        cartel: P.cartel,
        cartelA: P.cartelA,
        p: [0, TOPE, 279.6]
      });
    },
    cam: function (q, t) {
      var e = suave(-0.1, 1.05, q),
        a = lerp(2.75, 3.75, e),
        r = lerp(2.9, 4.6, e);
      return {
        p: [Math.sin(a) * -r, TOPE + lerp(1.0, 2.5, e), 276.5 - Math.cos(a) * r],
        m: [0, TOPE + lerp(1.35, 1.0, e), 276.3],
        fov: 56,
        libre: true
      };
    },
    polvo: function (e, u) {
      C.papelitos(e, 0.9 + u, [0, TOPE, 277], {
        n: 240,
        radio: 3
      });
    },
    sombraR: 4
  });

  /* ============================================================
     ¿Y TU? — al pie de la colina, con todo lo que falta detras
     ============================================================ */
  var C0 = -7,
    ALREVES = function (x, z) {
      return ALTO(-x, C0 - z);
    },
    L_HABLA = Object.assign(colina(0, {
      largo: [-40, 6],
      ancho: [-10, 10]
    }), {
      alto: ALREVES
    }),
    LUZH = luz(DIA, [0.7, 0.45, 0.5]);
  function deVuelta(ob, f) {
    var L = [];
    f(L);
    L.forEach(function (o) {
      if (o.pts || o.M) return;
      var p = o.p || [0, 0, 0];
      ob.push(Object.assign({}, o, {
        p: [-p[0], p[1], C0 - p[2]],
        rumbo: 180
      }));
    });
  }
  function habla(de, a, nombre, o) {
    Z.habla(de, a, nombre, Object.assign({
      luz: LUZH,
      lugar: L_HABLA,
      parche: DORSAL,
      sudor: 0.4,
      objetos: function (u, t, ob) {
        deVuelta(ob, function (L) {
          todo(L, u);
          vallas(L, 14, 200);
        });
        pone(ob, 'hhabla', function () {
          return C.matas(3000, 77, -2, 2, -3, 1.6, ALREVES, {
            h: [0.04, 0.10]
          });
        }, {
          linea: 0,
          sombra: false
        });
      }
    }, o));
  }
  habla(85.66, 87.0, 'y tu', {
    pose: function (p, T) {
      var g = suave(85.68, 85.88, T),
        k = suave(85.72, 85.96, T) + 0.10 * Math.sin(clamp((T - 85.85) / 0.3, 0, 1) * Math.PI);
      p.rumbo = lerp(-62, 0, g);
      p.torax[1] += lerp(-12, 6, g);
      p.cabeza[1] += lerp(-26, 0, g);
      p.cabeza[2] += 5 * suave(86.1, 86.4, T);
      return C.apunta(p, k, [0.10, -0.13 + 0.01 * Math.sin(T * 9), 0.50], [0.12, 0.03, 1], [0.5, 0.85, 0]);
    },
    cara: function (T) {
      return {
        alza: 0.75 * suave(85.8, 86, T),
        cejas: 0.15
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 2),
        k = suave(85.66, 86.0, T);
      return {
        p: [lerp(0.35, 0.12, k) + m[0], y + 1.22 + m[1], lerp(2.7, 1.78, k) - 0.12 * q],
        m: [-0.02, y + lerp(1.46, 1.56, k), 0],
        fov: 46,
        foco: 1.8,
        ap: 0.008,
        rola: lerp(0, -3, k)
      };
    }
  });
  habla(87.0, 89.3, 'tan loco', {
    pose: function (p, T, v) {
      var w = Math.sin((T - 87.0) * 4.4),
        pu = suave(87.45, 87.75, T);
      p.torax[0] += 2 * v;
      p.cabeza[0] += 3 * v - 2;
      p.cabeza[2] += 3 * w;
      p.cabeza[1] += 4 * Math.sin((T - 87) * 2.6);
      p.torax[1] += 4 * w;
      p.brazoL = {
        flex: 26 + 9 * w,
        abre: 20,
        codo: 74 + 12 * w,
        adentro: 0.1,
        giro: -20,
        muneca: [0, 0]
      };
      p.brazoR = {
        flex: 34,
        abre: 30,
        codo: 100,
        adentro: 0,
        giro: -20
      };
      var F = C.esqueleto(p);
      return C.lleva(p, 'R', add(F.brazoR.o, [-0.34, 0.36 + 0.02 * w, -0.16]), pu, {
        polo: [-0.8, -0.5, 0.2],
        dedos: [-0.35, 0.6, -0.9],
        pulgar: [0.7, 0.6, 0]
      });
    },
    cara: function (T) {
      return {
        alza: 0.5 + 0.4 * Math.sin(T * 5)
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.014, 5);
      return {
        p: [lerp(-0.6, 0.25, suave(0, 1, q)) + m[0], y + 1.02 + m[1], lerp(2.7, 2.4, q)],
        m: [0, y + 1.44, 0],
        fov: 50,
        foco: 2.5,
        ap: 0.006
      };
    }
  });
  habla(89.3, 90.65, 'comentarios', {
    pose: function (p, T, v) {
      var k = suave(89.3, 89.57, T),
        b = 0.05 * Math.abs(Math.sin((T - 89.5) * 7.5)) * suave(89.5, 89.6, T);
      p.cabeza[0] += 5 + 3 * v;
      p.cabeza[2] -= 4;
      p.torax[0] += 5;
      p.brazoL = {
        flex: 8,
        abre: 32,
        codo: 80,
        adentro: 1.1,
        giro: 40,
        muneca: [0, 0]
      };
      return C.apunta(p, k, [0.10, -0.24 - b, 0.40], [0.02, -1, 0.22], [0.75, 0.1, 0.55], [-1, -0.2, -0.1]);
    },
    cara: function () {
      return {
        feliz: true,
        alza: 0.4
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 9);
      return {
        p: [0.18 + m[0], y + 1.30 + m[1], lerp(2.2, 1.95, q)],
        m: [0, y + 1.34, 0],
        fov: 45,
        foco: 2.0,
        ap: 0.009,
        rola: 2
      };
    }
  });

  /* ============================================================
     LOS ROTULOS Y EL SONIDO
     ============================================================ */
  // un angulo dibujado sobre la foto: la horizontal, la ladera y su arco
  function Angulo(p) {
    var T = p.T,
      k = suave(0, 0.35, T - p.a.t0),
      s = suave(0.1, 0.5, T - p.a.t0),
      pr = function (v) {
        return C.proyectar(p.cam, v);
      },
      z0 = p.a.vivo ? p.cam.m[2] - p.a.L * 0.55 : p.a.p[2],
      A = [p.a.vivo ? p.a.x : p.a.p[0], PERFIL(z0), z0],
      th = Math.atan((PERFIL(z0 + p.a.L * 0.8) - PERFIL(z0)) / (p.a.L * 0.8)),
      gr = Math.round(Math.atan(pend(z0 + p.a.L * 0.5)) / C.G2R),
      tono = p.a.vivo ? gr > 22 ? 'rojo' : gr > 14 ? 'amarillo' : 'verde' : p.a.tono,
      L = p.a.L,
      P0 = pr(A),
      P1 = pr(add(A, [0, 0, L * k])),
      P2 = pr(add(A, [0, Math.sin(th) * L * k, Math.cos(th) * L * k])),
      arc = [],
      c = global.P.C,
      col = tono === 'rojo' ? c.RED : tono === 'verde' ? c.GRN : c.YEL;
    if (T < p.a.t0) return null;
    for (var i = 0; i <= 14; i++) {
      var w = th * i / 14 * s,
        q = pr(add(A, [0, Math.sin(w) * L * 0.62, Math.cos(w) * L * 0.62]));
      arc.push(q[0].toFixed(1) + ' ' + q[1].toFixed(1));
    }
    var me = pr(add(A, [0, Math.sin(th * 0.46) * L * 0.98, Math.cos(th * 0.46) * L * 0.98])),
      e = global.Easing.easeOutBack(clamp((T - p.a.t0 - 0.25) / 0.35, 0, 1)),
      lin = function (a, b, w, col2, key) {
        return /*#__PURE__*/React.createElement("line", {
          key: key,
          x1: a[0],
          y1: a[1],
          x2: b[0],
          y2: b[1],
          stroke: col2,
          strokeWidth: w,
          strokeLinecap: "round"
        });
      };
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: 'M ' + P0[0] + ' ' + P0[1] + ' L ' + arc.join(' L ') + ' Z',
      fill: col,
      opacity: 0.55 * s
    }), lin(P0, P1, 17, c.INK, 'a'), lin(P0, P2, 17, c.INK, 'b'), lin(P0, P1, 9, '#ffffff', 'c'), lin(P0, P2, 9, col, 'd'), /*#__PURE__*/React.createElement("polyline", {
      points: arc.map(function (q) {
        return q.replace(' ', ',');
      }).join(' '),
      fill: "none",
      stroke: c.INK,
      strokeWidth: 8,
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("g", {
      transform: 'translate(' + me[0].toFixed(1) + ' ' + (me[1] + global.M.life(T, 3, 4)).toFixed(1) + ') scale(' + e.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 34,
      textAnchor: "middle",
      fontFamily: "'Archivo Black', sans-serif",
      fontSize: 104,
      fill: tono && tono !== 'amarillo' ? '#ffffff' : c.YEL,
      stroke: c.INK,
      strokeWidth: 20,
      strokeLinejoin: "round",
      paintOrder: "stroke"
    }, p.a.texto || gr + '°')));
  }
  Z.registrar({
    nivel: {
      '*': 0.7,
      publico: 0.3
    },
    titulo: '¿Te atreves al Red Bull 400? (cine 3D)',
    etapasDe: 8,
    paso: 'pasto',
    escenas: ESCENAS(),
    rotulos: [[-0.45, 2.26, '¿ESTÁS *LOCO*?', 1.25], [2.34, 4.76, 'RED BULL *400*', 1.25], [8.2, 11.4, '¿*VERTICAL*?', 1.25], [11.56, 13.98, 'UN TRAMPOLÍN *DE ESQUÍ*', 1], [27.5, 33.94, 'TOCA USAR *LAS MANOS*', 1.05], [85.7, 89.26, '¿TE *ATREVERÍAS*?', 1.15], [89.34, null, '¡TE LEO *ABAJO*!', 1.15]],
    etapas: [[14.06, 21.0, 1, 'LA SALIDA'], [21.06, 27.4, 2, 'ZONA DE CAÍDA'], [34.0, 44.18, 3, 'REDES DE AGARRE'], [44.24, 54.44, 4, 'EL NUDILLO'], [54.5, 62.9, 5, 'MESA DE DESPEGUE'], [62.96, 71.92, 6, 'TORRE DE IMPULSO'], [71.98, 81.68, 7, 'META EN LA CIMA'], [81.74, 85.62, 8, 'A CELEBRAR']],
    fichas: [[8.5, 9.74, 'HASTA 37° DE PENDIENTE', 'rojo'], [9.86, 11.4, 'CONTRARRELOJ'], [49.6, 51.7, 'LA PENDIENTE AFLOJA', 'verde'], [53.05, 54.44, '¡FALSO DESCANSO!', 'rojo'], [59.5, 62.86, 'CON CUERDAS FIJAS'], [69.8, 71.9, 'AGÁRRATE DE LA BARANDA'], [76.8, 79.7, '¡TODO LO QUE TE QUEDE!', 'rojo']],
    contadores: [{
      a: 400,
      cuando: 4.86,
      corre: [4.98, 6.1],
      hasta: 7.0,
      y: 470,
      px: 215,
      unidad: 'M'
    }],
    claves: {
      vertical: 'rojo',
      grados: 'rojo',
      éxito: 'verde',
      falso: 'rojo'
    },
    capas: function (t, to, r) {
      if (to.angulo) {
        var cam = to.estado(t, to).cam;
        [].concat(to.angulo).forEach(function (a, i) {
          r.push(/*#__PURE__*/React.createElement(Angulo, {
            key: 'an' + i,
            T: t,
            a: a,
            cam: cam
          }));
        });
      }
    },
    suena: [['golpe', 0.12, 0.8], ['whoosh', 1.22, 0.45], ['whoosh', 2.3, 0.5], ['whoosh', 3.7, 0.45], ['golpe', 6.1, 0.5], ['publico', 4.9, 0.3], ['whoosh', 8.1, 0.4], ['whoosh', 12.35, 1], ['publico', 14.3, 0.25], ['bocina', 16.0, 0.8], ['publico', 16.3, 0.5], ['whoosh', 21.0, 0.4], ['pop', 24.0, 0.5], ['whoosh', 27.4, 0.3], ['whoosh', 33.95, 0.4], ['whoosh', 44.2, 0.4], ['pop', 48.95, 0.5], ['pop', 49.7, 0.4], ['whoosh', 53.0, 0.5], ['golpe', 53.6, 0.7], ['whoosh', 54.45, 0.4], ['whoosh', 62.9, 0.4], ['pop', 67.6, 0.5], ['whoosh', 71.95, 0.4], ['publico', 73.0, 0.4], ['publico', 79.6, 0.8], ['campana', 80.35, 0.35], ['golpe', 81.75, 0.6], ['publico', 83.8, 0.5], ['whoosh', 85.68, 0.5]].concat([0.35, 7.15, 24.2, 28.6, 36.4, 38.0, 47.0, 48.1, 60.0, 70.3, 71.4, 74.7, 75.7, 81.9, 82.9].map(function (t, i) {
      return ['jadeo', t, i > 11 ? 1 : 0.7];
    })).concat([[2.3, 0.6], [13, 0.5], [25.9, 0.6], [38.9, 0.6], [44.3, 0.5], [51.8, 0.6], [57, 0.6], [59.4, 0.8], [63, 0.8], [66.6, 0.9], [69.8, 1], [83.8, 0.9]].map(function (q) {
      return ['viento', q[0], q[1]];
    }))
  });
  function ESCENAS() {
    return [{
      nombre: 'Gancho',
      dur: 4.8,
      vo: 'Si estás loco y algún día quieres hacer el Red Bull 400, mira este video.'
    }, {
      nombre: 'Qué es',
      dur: 9.22,
      vo: 'Es la carrera de 400 metros más dura del mundo, con un ascenso vertical. Es a contrarreloj por la rampa de un trampolín de saltos de esquí.'
    }, {
      nombre: 'La salida',
      dur: 7.02,
      vo: 'Primera estación, la salida. Los corredores salen en terreno llano haciendo un sprint explosivo.'
    }, {
      nombre: 'Zona de caída',
      dur: 12.94,
      vo: 'Etapa dos, zona de caída. La pendiente se dispara a más de 30 grados en la zona de aterrizaje. Te ves obligado a inclinarte hacia adelante, poner las manos en la hierba y avanzar a cuatro patas.'
    }, {
      nombre: 'Redes',
      dur: 10.24,
      vo: 'Etapa tres, redes de agarre. Comienzas a trepar sobre redes de cuerda de carga extendidas sobre la ladera, tirando de la malla con tus pies y tus manos.'
    }, {
      nombre: 'El nudillo',
      dur: 10.26,
      vo: 'Etapa cuatro, el nudillo. Esta etapa es de pura transición. La pendiente se reduce ligeramente por unos metros, haciéndote pensar que es un falso descanso.'
    }, {
      nombre: 'Mesa de despegue',
      dur: 8.46,
      vo: 'Etapa cinco, mesa de despegue. Es el acceso directo por la rampa empinada de salida del trampolín, apoyándose en cuerdas fijas.'
    }, {
      nombre: 'Torre de impulso',
      dur: 9.02,
      vo: 'Etapa seis, torre de impulso. Subes la estructura metálica a unos 37 grados de inclinación, apoyándose en las barandillas.'
    }, {
      nombre: 'Meta',
      dur: 9.74,
      vo: 'Etapa siete, meta en la cima. Son los últimos metros agónicos haciendo un sprint final con todas tus fuerzas hacia la plataforma de salida.'
    }, {
      nombre: 'Celebrar',
      dur: 3.96,
      vo: 'Y la última etapa sería descansar y celebrar el éxito.'
    }, {
      nombre: '¿Y tú?',
      dur: 4.99,
      vo: 'Y tú, ¿estás tan loco para hacer un Red Bull 400? Te leo en los comentarios.'
    }];
  }
})(window);
