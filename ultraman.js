/* GENERADO por compilar.js desde ultraman.jsx — no editar a mano. */
/* ============================================================
   ULTRAMAN (diciembre de 2026) — id: ultraman-3d
   La version propia de una referencia que trajo el autor, en el estilo cine (cine-tomas.jsx), con su voz.
   Tres dias y 515 km en Hawai: el mar, la ruta de la costa, el camino del volcan, la llegada y la isla en relieve.
   Datos: dia 1, 10 km a nado de Kailua a Keauhou y 145 km de bici hasta el Parque Nacional de los Volcanes; dia 2, 276 km
   de bici hasta el norte (Hawi / Kapaau); dia 3, 84 km a pie de Hawi a Kona; doce horas de tope por dia
   (en.wikipedia.org/wiki/Ultraman_(endurance_challenge), active.com, edicion 40). La llegada es en el Old Airport Park de
   Kailua-Kona: la voz dice "el muelle" y la ficha de pantalla lo precisa. La carrera se nombra; no se usa su logo.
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
    LUZ = C.LUZ,
    G2R = C.G2R;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    norma = ve.norma,
    mez = ve.mez,
    cruz = ve.cruz,
    mano = C.mano,
    ritmo = C.ritmo;

  /* ---------------- la ropa ---------------- */
  var DORSAL = C.parche({
    arriba: 'HAWÁI',
    num: '515'
  });
  var BASE = {
    mochila: false,
    gorra: false,
    polainas: false,
    manoL: 'puno',
    manoR: 'puno'
  };
  var CORRE = Object.assign({}, BASE, {
    gorra: true,
    colores: {
      gorra: 0xFFC800
    }
  });
  var BICI = Object.assign({}, BASE, {
    casco: 'bici',
    manoL: 'agarra',
    manoR: 'agarra',
    colores: {
      camiseta: 0xD9362B,
      casco: 0xD9362B,
      short: 0x17181B,
      guantes: 0x17181B,
      zapato: 0xF4F1EA
    }
  });
  var NADO = Object.assign({}, BASE, {
    gorro: true,
    antiparras: true,
    dorsal: false,
    manoL: 'abierta',
    manoR: 'abierta',
    colores: {
      gorro: 0xFFC800,
      camiseta: 0x17181B,
      short: 0x17181B
    }
  });
  var de = function (b, o) {
    return Object.assign({}, b, o);
  };
  var TONOS = [[0x14905F, 0x2B3550, 0xF4F1EA], [0x3F7FA8, 0x2B2827, 0xD9362B], [0xE07A2B, 0x3A3F55, 0x2B3550], [0xF4F1EA, 0x2B3550, 0x14905F]];
  var OTROS = TONOS.map(function (c) {
    return {
      mochila: false,
      gorra: true,
      polainas: false,
      lejos: true,
      colores: {
        camiseta: c[0],
        short: c[1],
        gorra: c[2],
        zapato: c[1]
      }
    };
  });
  var OTROB = TONOS.map(function (c) {
    return {
      mochila: false,
      gorra: false,
      polainas: false,
      lejos: true,
      casco: 'bici',
      manoL: 'agarra',
      manoR: 'agarra',
      colores: {
        camiseta: c[0],
        short: 0x17181B,
        casco: c[2],
        zapato: c[1]
      }
    };
  });
  var Z = C.taller('ultraman-3d', {
    tor: CORRE,
    otros: OTROS,
    baja: {},
    parche: DORSAL,
    parches: [12, 27, 34].map(function (n) {
      return C.parche({
        arriba: 'HAWÁI',
        num: String(n)
      });
    })
  });
  var luz = function (l, sol, mas) {
    return Object.assign({}, l, sol ? {
      sol: sol
    } : {}, mas || {});
  };

  /* ============================================================
     LA COSTA: la ruta va por z; el mar queda a la derecha (-x), el volcan a la izquierda (+x)
     ============================================================ */
  var MAR = -2.7;
  function RX(z) {
    return 5.5 * Math.sin(z / 63) + 2.2 * Math.sin(z / 27 + 1);
  }
  function EJE(x, z) {
    var dx = RX(z + 0.5) - RX(z - 0.5);
    return [(x - RX(z)) / Math.sqrt(1 + dx * dx), z];
  }
  function ALTO(x, z) {
    var d = EJE(x, z)[0],
      a = Math.abs(d);
    if (a < 4.3) return -0.012 * a;
    var y = -0.05 - 0.10 * suave(4.3, 5.6, a);
    if (d < 0) {
      var u = a - 5.4;
      if (u > 0) {
        y -= 2.0 * suave(0, 8.5, u) + 0.105 * Math.max(0, u - 7);
        y += 0.55 * (C.fbm(x * 0.33 + 4, z * 0.33, 4) - 0.45) * suave(0.2, 2.5, u) * suave(12, 6, u);
        y = Math.max(y, -9);
      }
    } else {
      var w = a - 5.6;
      if (w > 0) y += 0.75 * (C.fbm(x * 0.17 + 9, z * 0.17, 4) - 0.36) * suave(0, 5, w) + 0.05 * w * suave(0, 30, w) + 14 * Math.pow(suave(40, 330, w), 1.4) + 9 * (C.fbm(x * 0.011, z * 0.011 + 3, 4) - 0.4) * suave(30, 120, w);
    }
    return y;
  }
  function orilla(x, z) {
    return clamp(1 - (MAR - ALTO(x, z)) / 1.7, 0, 1);
  }
  function costa(z, o) {
    return Object.assign({
      alto: ALTO,
      eje: EJE,
      centro: [RX(z), z],
      rumbo: 0,
      largo: [-16, 16],
      ancho: [-9, 9],
      paso: 0.3,
      lejos: 1500,
      suelo: 'pista',
      medio: 4.1,
      pianoL: false,
      pianoR: false,
      asfalto: 0x55565A,
      arena: 0x4A5426,
      arena2: 0x8C8F48,
      orilla: [MAR + 1.05, MAR + 0.12],
      playaC: 0xE6CF9C,
      mar: {
        y: MAR,
        olas: 0.62,
        color: 0x075070,
        color2: 0x25B3B4,
        playa: orilla,
        centro: [RX(z) - 20, z],
        largo: [-22, 22],
        ancho: [-12, 9],
        paso: 0.5,
        lejos: 2600
      }
    }, o || {});
  }
  var _c = {};
  function una(id, f) {
    return _c[id] || (_c[id] = f());
  }
  function pone(ob, id, f, mas) {
    ob.push(Object.assign({
      id: id,
      geo: una(id, f)
    }, mas || {}));
  }
  function tramo(z) {
    return Math.floor(z / 120);
  }
  // lo que hay a los costados en un tramo de ruta de z0 a z1
  function ruta(ob, z0, z1, o) {
    o = o || {};
    var k = [z0, z1, o.cerca ? 1 : 0].join();
    pone(ob, 'doble' + k, function () {
      var L = [];
      [-0.13, 0.13].forEach(function (d) {
        var p = [];
        for (var z = z0 - 60; z <= z1 + 160; z += 2) p.push([RX(z) + d, z]);
        L.push({
          geo: C.cinta(ALTO, p, 0.11, 0xF2B705, {
            paso: 1.2,
            y: 0.03
          }),
          color: 0xF2B705
        });
      });
      return C.juntar(L);
    }, {
      linea: 0,
      sombra: false
    });
    pone(ob, 'palmas' + k, function () {
      var L = [];
      for (var z = z0 - 40, i = 0; z < z1 + 150; z += 11, i++) {
        if (azar(i + z0) < 0.86) L.push([RX(z) - 7.2 - 2.4 * azar(i * 3 + 1), z + 5 * azar(i * 7), 6.6 + 3.2 * azar(i * 5 + 2), i + 3]);
        if (azar(i * 9 + 4) < 0.55) L.push([RX(z) + 8.5 + 9 * azar(i * 3 + 8), z + 5 * azar(i * 7 + 2), 6.2 + 3.4 * azar(i * 5 + 7), i + 53]);
        if (azar(i * 13 + 4) < 0.4) L.push([RX(z) - 11.5 - 3 * azar(i * 3 + 2), z + 7 * azar(i * 5 + 2), 6 + 3 * azar(i * 5 + 9), i + 93]);
      }
      return C.palmeras(L, ALTO, {
        lod: 1
      });
    }, {
      linea: 0.0009
    });
    pone(ob, 'lava' + k, function () {
      var ev = function (x, z) {
        var d = x - RX(z);
        return d > -5.6 && d < 6 || d < -13;
      };
      return C.piedras(C.regar(90, 3 + z0, RX(z0) - 16, RX(z0) + 26, z0 - 25, z1 + 60, 0.16, 1.15, ev), ALTO, {
        tonos: [0x3A2F2B, 0x4A3B33, 0x2F2826]
      });
    }, {
      linea: 0.0014
    });
    pone(ob, 'verde' + k, function () {
      var ev = function (x, z) {
        var d = x - RX(z);
        return d > -5.9 && d < 6.4 || d < -11;
      };
      return C.arbustos(C.regar(70, 41 + z0, RX(z0) - 13, RX(z0) + 32, z0 - 25, z1 + 80, 0.35, 1.5, ev), ALTO);
    }, {
      linea: 0.0011
    });
    pone(ob, 'mata' + k, function () {
      return C.matas(o.cerca ? 5200 : 2600, 7 + z0, RX(z0) - 9.5, RX(z0) + 12, z0 - 8, z1 + 26, ALTO, {
        h: [0.10, 0.34],
        tonos: [0x8C8A3E, 0xA79B4E, 0x6B7A34, 0x5C7A30],
        abre: 0.10,
        evita: function (x, z) {
          var d = x - RX(z);
          return d > -4.7 && d < 4.7;
        }
      });
    }, {
      linea: 0,
      sombra: false
    });
  }
  // la sierra verde de la costa y el volcan
  function lejos(ob, o) {
    o = o || {};
    pone(ob, 'sierra', function () {
      return C.montanas({
        dist: 1150,
        alto: 230,
        sem: 7,
        desde: 8,
        hasta: 172,
        tonos: [0x4E7A5C, 0x6F9468],
        n: 340,
        hunde: 40
      });
    }, {
      linea: 0,
      sombra: false
    });
    ob.push({
      id: 'volcan',
      geo: una('volcan', function () {
        return C.volcan({
          h: 0.30,
          tonos: [0x55745A, 0x7C6A5E, 0x4F413D]
        });
      }),
      M: C.Mt(o.volcan || [1700, -30, 900], 40, 1500),
      linea: 0,
      sombra: false
    });
  }
  function todo(ob, z0, z1, o) {
    ruta(ob, z0, z1, o);
    lejos(ob, o);
  }

  /* ---------------- pedalear por la ruta ---------------- */
  function rueda(o, f) {
    // alguien en bici: figura + su bici (se dibuja en objetos con ponRuedas)
    var B = C.ciclista(Object.assign({
      suelo: ALTO,
      ruta: function (s) {
        var z = o.z + s;
        return [RX(z) + (o.d || 0), z];
      }
    }, o));
    f = f || {};
    return Object.assign({
      modelo: BICI,
      B: B,
      bici: {
        cuadro: 0xFFC800,
        detalle: 0x17181B,
        acople: !!o.acople
      },
      pose: function (t) {
        var R = C.pedalea(t, B);
        return f.retoca ? f.retoca(R.pose, t, R) : R.pose;
      }
    }, f);
  }
  function ponRuedas(ob, to, u) {
    to.figs.forEach(function (g, i) {
      if (g.f.B) C.ponBici(ob, 'bk' + i, C.pedalea(u, g.f.B), g.f.bici);
    });
  }
  var CB = [{
    cuadro: 0x3F7FA8,
    detalle: 0x17181B,
    acople: true
  }, {
    cuadro: 0xD9362B,
    detalle: 0xF4F1EA,
    acople: false
  }, {
    cuadro: 0xF4F1EA,
    detalle: 0x17181B,
    acople: true
  }];
  function OTRO(i, o, f) {
    return rueda(Object.assign({
      v: 9,
      cad: 1.4
    }, o), Object.assign({
      modelo: OTROB[i % 4],
      bici: CB[i % 3],
      caraId: 'otro' + i % 3,
      cara: function (t) {
        return {
          boca: ['seria', 'dientes'][i % 2],
          cejas: 0.4,
          parpado: C.parpado(t, i)
        };
      }
    }, f || {}));
  }

  /* ---------------- el mar abierto ---------------- */
  var OLAJE = 0.55;
  var FONDO = {
    sol: [-0.35, 0.80, 0.35],
    solC: 0xD8F4F0,
    solK: 1.15,
    amb: 0x5AB4C8,
    ambK: 0.75,
    hor: 0x2E8CA6,
    horK: 0.7,
    reb: 0x0E4A60,
    rebK: 0.5,
    niebla: 0x0F6A86,
    nieblaSol: 0x2FA0B4,
    dens: 0.075,
    blando: 0.05,
    cielo: {
      alto: 0x7FD0DC,
      medio: 0x1C86A0,
      bajo: 0x07384E,
      halo: 0xBFF4F4,
      haloK: 0.6,
      nubes: 0,
      nube: 0xffffff,
      tam: 1
    }
  };
  function mar(z, abajo) {
    return {
      alto: function () {
        return abajo ? -14 : -9;
      },
      centro: [0, z],
      rumbo: 0,
      largo: [-12, 12],
      ancho: [-12, 12],
      paso: 3,
      lejos: 1500,
      suelo: 'pasto',
      arena: 0x0A3A50,
      arena2: 0x124E60,
      propia: false,
      mar: {
        y: 0,
        olas: OLAJE,
        color: abajo ? 0x0A5A78 : 0x085574,
        color2: abajo ? 0x3FC4D0 : 0x2BB8BE,
        abajo: !!abajo,
        centro: [0, z],
        largo: [-16, 16],
        ancho: [-14, 14],
        paso: 0.28,
        lejos: 2600
      }
    };
  }
  function nada(o, f) {
    var N = C.nadador(Object.assign({
      nivel: function (x, z, t) {
        return C.ola(x, z, t, OLAJE);
      }
    }, o));
    return Object.assign({
      modelo: NADO,
      N: N,
      pose: function (t) {
        return C.nada(t, N);
      },
      cara: function () {
        return {
          boca: 'o',
          abre: 0.5,
          cejas: 0.2
        };
      }
    }, f || {});
  }
  // cada mano que entra levanta su corona de agua, y los pies su burbujeo
  function chapoteo(e, N, u) {
    C.brazadas(N, u - 1.1, u).forEach(function (b) {
      C.salpica(e, b.p, u - b.t, {
        sem: b.sem + 1,
        n: 46,
        v: 1.9,
        dir: [0, 0.1, 0.35],
        bruma: 4
      });
    });
    for (var k = Math.floor(u * 9) - 7; k <= u * 9; k++) {
      var t0 = k / 9,
        z = N.z + N.v * t0 - 0.95;
      C.salpica(e, [N.x + (azar(k) - 0.5) * 0.25, C.ola(N.x, z, t0, OLAJE), z], u - t0, {
        sem: k * 3 + 7,
        n: 14,
        v: 1.5,
        bruma: 2,
        dir: [0, 0.2, -0.3]
      });
    }
  }
  // la costa vista desde el agua (queda a la izquierda, +x)
  function orillaLejos(ob) {
    pone(ob, 'sierraMar', function () {
      return C.montanas({
        dist: 900,
        alto: 150,
        sem: 11,
        desde: 10,
        hasta: 175,
        tonos: [0x3E6B4C, 0x6F9468],
        n: 340,
        hunde: 8
      });
    }, {
      linea: 0,
      sombra: false
    });
    ob.push({
      id: 'volcan',
      geo: una('volcan', function () {
        return C.volcan({
          h: 0.30,
          tonos: [0x55745A, 0x7C6A5E, 0x4F413D]
        });
      }),
      M: C.Mt([1500, -30, 900], 40, 1500),
      linea: 0,
      sombra: false
    });
  }

  /* ============================================================
     LA ISLA EN RELIEVE: 1 unidad = 10 km. El contorno y las rutas salen de longitudes y latitudes reales
     ============================================================ */
  function MAPA(lo, la) {
    return [-(lo + 155.52) * 10.45, (la - 19.58) * 11.07];
  } // norte = +z, oeste = +x (se mira desde el sur hacia el norte con el oeste a la izquierda)
  var COSTAS = [[-155.87, 20.27], [-155.78, 20.24], [-155.70, 20.16], [-155.59, 20.12], [-155.47, 20.08], [-155.33, 20.03], [-155.22, 19.97], [-155.12, 19.88], [-155.08, 19.80], [-155.08, 19.73], [-155.00, 19.74], [-154.96, 19.64], [-154.81, 19.52], [-154.88, 19.42], [-154.98, 19.35], [-155.10, 19.28], [-155.26, 19.27], [-155.38, 19.21], [-155.50, 19.13], [-155.55, 19.05], [-155.62, 18.96], [-155.68, 18.91], [-155.77, 18.98], [-155.88, 19.03], [-155.91, 19.15], [-155.89, 19.30], [-155.92, 19.42], [-155.95, 19.50], [-155.97, 19.58], [-156.00, 19.64], [-156.06, 19.73], [-155.99, 19.80], [-155.90, 19.88], [-155.84, 19.95], [-155.83, 20.03], [-155.88, 20.12], [-155.90, 20.20]].map(function (q) {
    return MAPA(q[0], q[1]);
  });
  var PICOS = [[-155.60, 19.475, 1.55, 2.6], [-155.47, 19.82, 1.62, 1.9], [-155.76, 20.10, 0.62, 1.1], [-155.87, 19.69, 0.92, 0.95], [-155.27, 19.41, 0.40, 1.1]].map(function (q) {
    var p = MAPA(q[0], q[1]);
    return [p[0], p[1], q[2], q[3]];
  });
  var aCosta = function (x, z) {
    var d = 1e9,
      den = false,
      n = COSTAS.length;
    for (var i = 0; i < n; i++) {
      var a = COSTAS[i],
        b = COSTAS[(i + 1) % n],
        ux = b[0] - a[0],
        uz = b[1] - a[1],
        t = clamp(((x - a[0]) * ux + (z - a[1]) * uz) / (ux * ux + uz * uz), 0, 1);
      d = Math.min(d, Math.hypot(x - a[0] - ux * t, z - a[1] - uz * t));
      if (a[1] > z !== b[1] > z && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) den = !den;
    }
    return den ? d : -d;
  };
  // medidas una vez en una tabla (son muchas cuentas por punto)
  function tabla(f) {
    var N = 460,
      a = -10.5,
      p = 21 / N,
      T = null;
    return function (x, z) {
      if (!T) {
        T = new Float32Array((N + 1) * (N + 1));
        for (var j = 0; j <= N; j++) for (var i = 0; i <= N; i++) T[j * (N + 1) + i] = f(a + i * p, a + j * p);
      }
      var u = clamp((x - a) / p, 0, N - 1e-3),
        v = clamp((z - a) / p, 0, N - 1e-3),
        i0 = Math.floor(u),
        j0 = Math.floor(v),
        fu = u - i0,
        fv = v - j0,
        g = function (i, j) {
          return T[clamp(j, 0, N) * (N + 1) + clamp(i, 0, N)];
        },
        cu = function (a, b, c, d, f) {
          return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
        },
        fila = function (j) {
          return cu(g(i0 - 1, j), g(i0, j), g(i0 + 1, j), g(i0 + 2, j), fu);
        };
      return cu(fila(j0 - 1), fila(j0), fila(j0 + 1), fila(j0 + 2), fv);
    };
  }
  aCosta = tabla(aCosta);
  var ALTOISLA = tabla(function (x, z) {
    var d = aCosta(x, z) + 0.10 * (C.fbm(x * 2.2 + 5, z * 2.2, 3) - 0.5);
    if (d < 0) return Math.max(-0.6, d * 0.55);
    var h = Math.min(0.05, d * 0.4) + 0.16 * suave(0.05, 0.5, d);
    PICOS.forEach(function (p) {
      var r = Math.hypot(x - p[0], z - p[1]) / p[3];
      h += p[2] * Math.pow(Math.max(0, 1 - r * 0.62), 2.1) * suave(0, 1.1, d);
    });
    return h + 0.16 * (C.fbm(x * 1.7, z * 1.7 + 8, 4) - 0.45) * suave(0, 0.7, d);
  });
  var RUTA1N = [[-156.00, 19.64], [-156.02, 19.61], [-155.99, 19.565], [-155.965, 19.56]],
    RUTA1 = [[-155.965, 19.56], [-155.92, 19.50], [-155.89, 19.40], [-155.865, 19.28], [-155.845, 19.15], [-155.79, 19.07], [-155.68, 19.05], [-155.58, 19.07], [-155.50, 19.17], [-155.42, 19.27], [-155.33, 19.38], [-155.25, 19.43]],
    RUTA2 = [[-155.25, 19.43], [-155.12, 19.55], [-155.02, 19.60], [-154.93, 19.50], [-155.0, 19.62], [-155.09, 19.71], [-155.11, 19.82], [-155.20, 19.93], [-155.33, 20.0], [-155.47, 20.06], [-155.58, 20.06], [-155.68, 20.02], [-155.76, 20.10], [-155.82, 20.22]],
    RUTA3 = [[-155.82, 20.22], [-155.875, 20.20], [-155.87, 20.12], [-155.82, 20.03], [-155.82, 19.96], [-155.88, 19.87], [-155.96, 19.80], [-156.02, 19.74], [-155.99, 19.66]];
  // la linea que se va dibujando: una cinta gruesa pegada al relieve, hasta la fraccion k
  function linea(P, agua) {
    var L = [],
      q = P.map(function (p) {
        return MAPA(p[0], p[1]);
      }),
      i,
      j,
      s = [0];
    for (i = 0; i < q.length - 1; i++) for (j = 0; j < 12; j++) {
      var f = j / 12,
        p0 = q[Math.max(0, i - 1)],
        p1 = q[i],
        p2 = q[i + 1],
        p3 = q[Math.min(q.length - 1, i + 2)],
        cr = function (n) {
          return 0.5 * (2 * p1[n] + (p2[n] - p0[n]) * f + (2 * p0[n] - 5 * p1[n] + 4 * p2[n] - p3[n]) * f * f + (3 * p1[n] - p0[n] - 3 * p2[n] + p3[n]) * f * f * f);
        };
      L.push([cr(0), cr(1)]);
    }
    L.push(q[q.length - 1]);
    for (i = 1; i < L.length; i++) s.push(s[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]));
    return {
      P: L.map(function (p) {
        return [p[0], Math.max(0.02, agua ? 0.03 : ALTOISLA(p[0], p[1])) + 0.035, p[1]];
      }),
      s: s,
      total: s[s.length - 1]
    };
  }
  function enLinea(R, k) {
    var d = clamp(k, 0, 1) * R.total,
      i = 1;
    while (i < R.s.length - 1 && R.s[i] < d) i++;
    return mez(R.P[i - 1], R.P[i], clamp((d - R.s[i - 1]) / Math.max(1e-6, R.s[i] - R.s[i - 1]), 0, 1));
  }
  var _r = {};
  function camino(id) {
    return _r[id] || (_r[id] = linea({
      n: RUTA1N,
      a: RUTA1,
      b: RUTA2,
      c: RUTA3
    }[id], id === 'n'));
  }
  function trazo(ob, id, k, color, r) {
    if (k <= 0) return;
    var R = camino(id),
      d = clamp(k, 0, 1) * R.total,
      L = [],
      i;
    for (i = 0; i < R.P.length && R.s[i] < d; i++) L.push(R.P[i]);
    L.push(enLinea(R, k));
    if (L.length < 2) return;
    var m = new C.Malla();
    m.tubo(L, r || 0.05, C.colorL(color), 7, 8);
    ob.push({
      id: 'tz' + id,
      geo: m.geo(),
      linea: 0.0016,
      suelta: true
    });
  }
  function ficha3(ob, id, p, color, t, cuando) {
    // un alfiler que cae y rebota
    var u = t - cuando;
    if (u < 0) return;
    var y = u < 0.22 ? 1.6 * (1 - Math.pow(u / 0.22, 2)) : 0.16 * Math.exp(-(u - 0.22) * 7) * Math.abs(Math.sin((u - 0.22) * 15)),
      g = una('alf' + color, function () {
        var T = global.THREE;
        return C.juntar([{
          geo: new T.SphereGeometry(0.17, 24, 16),
          color: color,
          tipo: 12,
          p: [0, 0.62, 0]
        }, {
          geo: new T.SphereGeometry(0.075, 16, 12),
          color: 0xF8F6F0,
          tipo: 12,
          p: [0, 0.63, -0.115]
        }, {
          geo: new T.ConeGeometry(0.145, 0.52, 24),
          color: color,
          tipo: 12,
          p: [0, 0.27, 0],
          r: [180, 0, 0]
        }]);
      });
    ob.push({
      id: id,
      geo: g,
      M: C.Mt([p[0], p[1] + y, p[2]], 0, 1),
      linea: 0.0016
    });
  }
  // el relieve con sus colores: arena, selva al este, lava y pasto seco al oeste, roca arriba y nieve en la cumbre del Mauna Kea
  function RELIEVE() {
    var m = new C.Malla(),
      p = 0.058,
      x0 = -8.6,
      z0 = -8.9,
      nx = Math.round(15.6 / p),
      nz = Math.round(17.2 / p),
      ids = {},
      H = C.colorL,
      mx = function (a, b, k) {
        return {
          r: lerp(a.r, b.r, k),
          g: lerp(a.g, b.g, k),
          b: lerp(a.b, b.b, k)
        };
      };
    var selva = H(0x2E7D32),
      selva2 = H(0x4FA23A),
      seco = H(0xA39A4A),
      lava = H(0x3A302D),
      roca = H(0x7C6654),
      cima = H(0x9C8E82),
      nieve = H(0xF4F6F8),
      arena = H(0xEBD7A4);
    var pt = function (i, j) {
      var k = j * (nx + 1) + i;
      if (ids[k] != null) return ids[k];
      var x = x0 + i * p,
        z = z0 + j * p,
        d = aCosta(x, z);
      if (d < -0.20) return ids[k] = -1;
      var fo = suave(-0.02, -0.12, d),
        h = ALTOISLA(x, z) - 0.22 * fo * fo,
        e = 0.05,
        n = norma([ALTOISLA(x - e, z) - ALTOISLA(x + e, z), 2 * e, ALTOISLA(x, z - e) - ALTOISLA(x, z + e)]);
      var f1 = C.fbm(x * 0.9 + 3, z * 0.9, 4),
        f2 = C.fbm(x * 3.1, z * 3.1 + 7, 3),
        oeste = suave(-0.5, 2.6, x + (f1 - 0.5) * 4 - 0.12 * z),
        c = mx(mx(selva, selva2, suave(0.3, 0.7, f2)), seco, oeste * 0.85);
      c = mx(c, lava, suave(0.52, 0.60, C.fbm(x * 0.75 + 20, z * 0.42 + 3, 4)) * suave(0.10, 0.25, h) * (0.35 + 0.65 * Math.max(oeste, suave(-2, -5, z))) * 0.85);
      c = mx(c, roca, suave(0.62, 1.02, h + (f2 - 0.5) * 0.3));
      c = mx(c, cima, suave(1.05, 1.45, h));
      c = mx(c, nieve, suave(1.50, 1.60, h + (f2 - 0.5) * 0.08) * suave(1.0, 2.0, z));
      c = mx(arena, c, suave(0.045, 0.10, d + (f2 - 0.5) * 0.10));
      c = mx(c, H(0x0A5E86), fo);
      n = norma(mez(n, [0, 1, 0], fo));
      return ids[k] = m.v([x, h, z], n, c, 0, 0.72 + 0.28 * suave(0.75, 0.98, n[1]));
    };
    for (var j = 0; j < nz; j++) for (var i = 0; i < nx; i++) {
      var a = pt(i, j),
        b = pt(i, j + 1),
        c = pt(i + 1, j + 1),
        d = pt(i + 1, j);
      if (a < 0 || b < 0 || c < 0 || d < 0) continue;
      m.cuad(a, b, c, d);
    }
    return m.geo();
  }
  var LISLA = {
    alto: function () {
      return -4;
    },
    centro: [0, 0],
    rumbo: 0,
    largo: [-9, 9],
    ancho: [-9, 9],
    paso: 3,
    lejos: 400,
    suelo: 'pasto',
    arena: 0x0A5E86,
    arena2: 0x0E7296,
    mar: {
      y: 0,
      olas: 0.02,
      color: 0x085C92,
      color2: 0x35C8C8,
      playa: function (x, z) {
        return clamp(1 - Math.abs(Math.min(0, aCosta(x, z))) / 0.55, 0, 0.97);
      },
      centro: [0, 0],
      largo: [-9, 9],
      ancho: [-9, 9],
      paso: 0.16,
      lejos: 900
    }
  };
  // la isla de siempre, con lo que se le pida encima
  function isla(o) {
    var f = o.objetos;
    o.objetos = function (u, t, ob) {
      pone(ob, 'relieve', RELIEVE, {
        linea: 0
      });
      f(u, t, ob);
    };
    return Object.assign({
      luz: luz(LUZ.tropico, [0.74, 0.52, 0.26], {
        dens: 0.004
      }),
      lugar: LISLA,
      figuras: [],
      sombra: function () {
        return [0, 0, 0, 11];
      }
    }, o);
  }

  /* ============================================================
     EL CAMINO DEL VOLCAN: ruta que sube entre la lava
     ============================================================ */
  var PEN = 0.085;
  function RV(z) {
    return 4 * Math.sin(z / 38);
  }
  function EJEV(x, z) {
    var dx = RV(z + 0.5) - RV(z - 0.5);
    return [(x - RV(z)) / Math.sqrt(1 + dx * dx), z];
  }
  function ALTOV(x, z) {
    var d = Math.abs(EJEV(x, z)[0]),
      y = PEN * clamp(z, -400, 700);
    if (d < 4.3) return y - 0.012 * d;
    var w = d - 4.6;
    return y - 0.05 - 0.12 * suave(4.3, 5.4, d) + 1.5 * (C.fbm(x * 0.13 + 2, z * 0.13 + 7, 5) - 0.40) * suave(0, 6, w) + 7 * (C.fbm(x * 0.013 + 5, z * 0.013, 4) - 0.42) * suave(20, 120, w);
  }
  function cuesta(z, o) {
    return Object.assign({
      alto: ALTOV,
      eje: EJEV,
      centro: [RV(z), z],
      rumbo: 0,
      largo: [-16, 18],
      ancho: [-10, 10],
      paso: 0.3,
      lejos: 1500,
      suelo: 'pista',
      medio: 4.1,
      pianoL: false,
      pianoR: false,
      asfalto: 0x5A5757,
      arena: 0x231D1C,
      arena2: 0x4A3E38
    }, o || {});
  }
  var OCASO = luz(LUZ.tarde, [-0.62, 0.20, 0.62], {
    dens: 0.00042
  });
  function volcanes(ob, z0, z1) {
    var k = 'v' + z0;
    pone(ob, k + 'raya', function () {
      var L = [];
      [-0.13, 0.13].forEach(function (d) {
        var p = [];
        for (var z = z0 - 60; z <= z1 + 160; z += 2) p.push([RV(z) + d, z]);
        L.push({
          geo: C.cinta(ALTOV, p, 0.11, 0xF2B705, {
            paso: 1.2,
            y: 0.03
          }),
          color: 0xF2B705
        });
      });
      return C.juntar(L);
    }, {
      linea: 0,
      sombra: false
    });
    var ev = function (x, z) {
      var d = x - RV(z);
      return d > -5.4 && d < 5.4;
    };
    pone(ob, k + 'lava', function () {
      return C.piedras(C.regar(210, 5 + z0, RV(z0) - 24, RV(z0) + 24, z0 - 20, z1 + 70, 0.14, 1.3, ev), ALTOV, {
        tonos: [0x2A2322, 0x3A2F2C, 0x1F1A1A]
      });
    }, {
      linea: 0.0013
    });
    pone(ob, k + 'mata', function () {
      return C.matas(1500, 9 + z0, RV(z0) - 12, RV(z0) + 12, z0 - 8, z1 + 26, ALTOV, {
        h: [0.12, 0.40],
        tonos: [0x9C8A3E, 0xB79B4E, 0x7B7A34],
        abre: 0.10,
        evita: function (x, z) {
          return ev(x, z) || C.fbm(x * 0.4, z * 0.4, 3) < 0.5;
        }
      });
    }, {
      linea: 0,
      sombra: false
    });
    pone(ob, k + 'ohia', function () {
      return C.arbustos(C.regar(16, 71 + z0, RV(z0) - 30, RV(z0) + 30, z0, z1 + 90, 0.5, 1.7, ev), ALTOV, {
        tonos: [0x4E6B34, 0x5F7A3A]
      });
    }, {
      linea: 0.0011
    });
    ob.push({
      id: 'elvolcan',
      geo: una('elvolcan', function () {
        return C.volcan({
          h: 0.44,
          sem: 8,
          tonos: [0x3E3533, 0x5A4840, 0x2E2625],
          lava: [[284, 0.46, 0.0075], [262, 0.34, 0.006], [304, 0.27, 0.005], [240, 0.22, 0.004]]
        });
      }),
      M: C.Mt([-60, 30, 1250], 20, 760),
      linea: 0,
      sombra: false
    });
    if (0) ob.push({
      id: 'fragua',
      geo: una('fragua', function () {
        return C.juntar([{
          geo: new global.THREE.SphereGeometry(1, 24, 12),
          color: 0xFF6A1E,
          tipo: 7,
          s: [58, 9, 58]
        }]);
      }),
      M: C.Mt([-60, 30 + 0.375 * 760, 1250], 0, 1),
      linea: 0,
      sombra: false
    });
  }
  // la columna de humo del crater (grande y lenta)
  function pluma(e, t) {
    for (var i = 0; i < 26; i++) {
      var u = (t * 0.035 + i / 26) % 1,
        y = 335 + 300 * Math.pow(u, 0.8),
        r = 34 + 130 * u,
        x = -60 + 170 * u * u + 26 * Math.sin(i * 2.3 + u * 5),
        k = Math.pow(1 - u, 1.1) * suave(0, 0.08, u);
      e(x, y, 1240 + 20 * Math.sin(i * 5.1), r, i * 1.3 + u * 0.8, 1, 0, i * 3.7, 0.78 - 0.1 * u, 0.62, 0.56, 0.52 * k);
    }
  }

  /* ============================================================
     LA LLEGADA: el parque junto al mar, la alfombra, la gente y el arco
     ============================================================ */
  function ALTOM(x, z) {
    var y = 0;
    if (x < -11) y -= 0.16 * (-11 - x) * suave(0, 5, -11 - x);
    if (x > 12) y += 0.03 * (x - 12) + 0.6 * (C.fbm(x * 0.1, z * 0.1, 3) - 0.4) * suave(12, 22, x);
    return Math.max(y, -6);
  }
  var MARM = -1.4;
  function meta(z, o) {
    return Object.assign({
      alto: ALTOM,
      centro: [0, z],
      rumbo: 0,
      largo: [-18, 18],
      ancho: [-9, 9],
      paso: 0.5,
      lejos: 1400,
      suelo: 'pasto',
      arena: 0x4E7A2A,
      arena2: 0x86A544,
      orilla: [MARM + 1.0, MARM + 0.1],
      playaC: 0xE6CF9C,
      mar: {
        y: MARM,
        olas: 0.5,
        color: 0x0A5470,
        color2: 0x2BA6A8,
        playa: function (x, z) {
          return clamp(1 - (MARM - ALTOM(x, z)) / 1.5, 0, 1);
        },
        centro: [-24, z],
        largo: [-24, 24],
        ancho: [-12, 8],
        paso: 0.5,
        lejos: 2600
      }
    }, o || {});
  }
  var TARDE = luz(LUZ.tarde, [-0.70, 0.24, 0.42]);
  function llegada(ob, u, sinCinta) {
    pone(ob, 'alfombra', function () {
      return C.juntar([{
        geo: C.cinta(ALTOM, [[0, -46], [0, 16]], 4.4, 0x2A6FB0, {
          paso: 1.1,
          y: 0.03
        }),
        color: 0x2A6FB0
      }, {
        geo: C.cinta(ALTOM, [[-2.1, -46], [-2.1, 16]], 0.16, 0xFFC800, {
          paso: 2,
          y: 0.045
        }),
        color: 0xFFC800
      }, {
        geo: C.cinta(ALTOM, [[2.1, -46], [2.1, 16]], 0.16, 0xFFC800, {
          paso: 2,
          y: 0.045
        }),
        color: 0xFFC800
      }]);
    }, {
      linea: 0,
      sombra: false
    });
    [-1, 1].forEach(function (l) {
      pone(ob, 'vm' + l, function () {
        return C.valla(ALTOM, function (s) {
          return [l * 2.75, s];
        }, -46, 1.5, {
          tramo: 3,
          h: 0.98,
          colores: [0x14110F, 0xFFC800]
        });
      }, {
        linea: 0.0014
      });
    });
    pone(ob, 'gm', function () {
      return C.publico(C.fila(3.35, -44, 1, 0.62, 1, 3, 3).concat(C.fila(-3.35, -44, 1, 0.62, -1, 51, 2)), ALTOM, {
        lod: 0
      });
    }, {
      linea: 0.0011
    });
    pone(ob, 'gm2', function () {
      var L = [];
      for (var i = 0; i < 46; i++) {
        var a = -1.75 + 3.5 * azar(i * 3.1),
          r = 5.0 + 3.5 * azar(i * 5.3);
        L.push([Math.sin(a) * r, 8 + Math.cos(a) * r * 0.75, 180 + a * 57, i * 1.7]);
      }
      return C.publico(L, ALTOM, {
        lod: 0,
        sem: 4
      });
    }, {
      linea: 0.0011
    });
    pone(ob, 'pm', function () {
      var L = [];
      for (var i = 0; i < 26; i++) L.push([i % 3 === 0 ? 7 + 9 * azar(i * 3) : -7.4 - 2.4 * azar(i * 3), -52 + i * 3.6 + 2 * azar(i), 6.5 + 3 * azar(i * 5), i + 11]);
      return C.palmeras(L, ALTOM, {
        lod: 1
      });
    }, {
      linea: 0.0009
    });
    var P = C.portal('META', {
      w: 3.2,
      h: 3.5
    });
    ob.push({
      id: 'meta',
      geo: P.geo,
      cartel: P.cartel,
      cartelA: P.cartelA,
      M: C.Mt([0, 0, 0], 180, 1)
    });
    [-1, 1].forEach(function (l) {
      [-30, -22, -14, -6].forEach(function (z, i) {
        C.banderin('m' + l + i, [l * 3.1, 0, z], u, {
          alto: 3.3,
          w: 0.6,
          h: 1.5,
          color: i % 2 ? 0xFFC800 : 0xD9362B,
          dir: [0.4, 0.9]
        }).forEach(function (b) {
          ob.push(b);
        });
      });
    });
    lejos(ob, {
      volcan: [1700, -30, 700]
    });
  }
  // el reloj de la carrera: numeros de luces, sobre un tripode al lado de la alfombra
  // la cinta de llegada: dos mitades que ceden cuando el pecho la corta (k: segundos desde el corte)
  function cinta(ob, k) {
    [-1, 1].forEach(function (l) {
      var u = Math.max(0, k),
        a = 78 * (1 - Math.exp(-u * 7)),
        c = 62 * (1 - Math.exp(-u * u * 9)) + (u > 0 ? 6 * Math.sin(u * 22) * Math.exp(-u * 4) : 0);
      ob.push({
        id: 'cinta' + l,
        geo: una('cintaM' + l, function () {
          var T = global.THREE;
          return C.juntar([{
            geo: new T.BoxGeometry(1.5, 0.11, 0.006, 24, 1, 1),
            color: function (x) {
              return Math.floor((x + 9) / 0.125) % 2 ? 0xFFC800 : 0x17181B;
            },
            tipo: 2,
            p: [-l * 0.75, 0, 0]
          }]);
        }),
        M: C.Mr([l * 1.5, 1.14, 0], 0, l * a, l * c),
        linea: 0.0014
      });
    });
  }
  function digito(n) {
    return una('dig' + n, function () {
      var S = {
          0: 'abcdef',
          1: 'bc',
          2: 'abged',
          3: 'abgcd',
          4: 'fgbc',
          5: 'afgcd',
          6: 'afgedc',
          7: 'abc',
          8: 'abcdefg',
          9: 'abcdfg',
          p: ''
        }[n],
        m = new C.Malla(),
        c = C.colorL(0xFFB400),
        W = 0.085,
        H = 0.105,
        g = 0.017,
        P = {
          a: [[-W, 2 * H], [W, 2 * H]],
          g: [[-W, H], [W, H]],
          d: [[-W, 0], [W, 0]],
          f: [[-W, H], [-W, 2 * H]],
          b: [[W, H], [W, 2 * H]],
          e: [[-W, 0], [-W, H]],
          c: [[W, 0], [W, H]]
        };
      S.split('').forEach(function (s) {
        var q = P[s],
          h = q[0][1] === q[1][1],
          a = h ? [q[0][0] + g * 1.2, q[0][1]] : [q[0][0], q[0][1] + g * 1.2],
          b = h ? [q[1][0] - g * 1.2, q[1][1]] : [q[1][0], q[1][1] - g * 1.2];
        m.viga([a[0], a[1], 0], [b[0], b[1], 0], g, g * 0.5, c, 7, h ? [0, 1, 0] : [0, 0, 1]);
      });
      if (n === 'p') [0.5, 1.5].forEach(function (k) {
        m.viga([-g, H * k, 0], [g, H * k, 0], g, g * 0.5, c, 7);
      });
      return m.geo();
    });
  }
  function relojazo(ob, p, seg, ry) {
    var s = Math.max(0, Math.floor(seg)),
      tx = [Math.floor(s / 36000), Math.floor(s / 3600) % 10, 'p', Math.floor(s / 600) % 6, Math.floor(s / 60) % 10, 'p', Math.floor(s / 10) % 6, s % 10],
      x = -0.80,
      M0 = C.Mt(p, ry || 0, 0.72);
    ob.push({
      id: 'caja',
      geo: una('cajaReloj', function () {
        var T = global.THREE;
        return C.juntar([{
          prims: [K.prim.cajaR([0, 1.62, -0.06], [0.98, 0.26, 0.07], 0.03, 'libre')],
          color: 0x17181B,
          tipo: 12,
          res: 0.02
        }, {
          geo: new T.BoxGeometry(1.86, 0.42, 0.01),
          color: 0x0B0B0C,
          tipo: 0,
          p: [0, 1.62, 0.013]
        }, {
          geo: new T.BoxGeometry(1.98, 0.05, 0.16),
          color: 0xFFC800,
          tipo: 12,
          p: [0, 1.90, -0.06]
        }, {
          geo: new T.CylinderGeometry(0.022, 0.022, 1.45, 12),
          color: 0x2B2827,
          tipo: 3,
          p: [-0.55, 0.68, -0.10],
          r: [8, 0, -10]
        }, {
          geo: new T.CylinderGeometry(0.022, 0.022, 1.45, 12),
          color: 0x2B2827,
          tipo: 3,
          p: [0.55, 0.68, -0.10],
          r: [8, 0, 10]
        }, {
          geo: new T.CylinderGeometry(0.022, 0.022, 1.45, 12),
          color: 0x2B2827,
          tipo: 3,
          p: [0, 0.68, -0.28],
          r: [-14, 0, 0]
        }]);
      }),
      M: M0,
      linea: 0.0015
    });
    tx.forEach(function (n, i) {
      var w = n === 'p' ? 0.09 : 0.255;
      ob.push({
        id: 'dg' + i,
        geo: digito(n),
        M: new global.THREE.Matrix4().multiplyMatrices(M0, C.Mt([x + w / 2, 1.515, 0.03], 0, 1)),
        linea: 0,
        sombra: false
      });
      x += w;
    });
  }

  /* ============================================================
     PIEZAS DEL MAR: el kayak de apoyo y la tortuga
     ============================================================ */
  function kayak(ob, p, u, rum) {
    var y = C.ola(p[0], p[2], u, OLAJE),
      r = 3 * Math.sin(u * 1.7);
    ob.push({
      id: 'kayak',
      geo: una('kayak', function () {
        var m = new C.Malla(),
          Q = global.CINE_MAQ;
        Q.casco(m, [[-2.35, 0, 0.30, 0.01, 0.02, 0.03, 2], [-1.9, 0, 0.18, 0.13, 0.09, 0.18, 2.2], [-0.9, 0, 0.13, 0.30, 0.14, 0.24, 2.6], [0, 0, 0.12, 0.34, 0.14, 0.25, 2.8], [0.9, 0, 0.13, 0.30, 0.14, 0.24, 2.6], [1.9, 0, 0.18, 0.13, 0.09, 0.18, 2.2], [2.35, 0, 0.30, 0.01, 0.02, 0.03, 2]], 28, 40, function (uu, v) {
          return uu < 0.5 ? v > 0.42 && v < 0.62 && uu > 0.12 && uu < 0.38 ? 0x17181B : 0xE0702A : 0xF4F1EA;
        }, 12, {
          tapas: [0, 1]
        });
        return m.geo();
      }),
      M: C.Mr([p[0], y, p[2]], 0, rum || 0, r),
      linea: 0.0018
    });
    return y;
  }
  // quien va en el kayak: sentado, con la pala que entra a un lado y al otro
  function palista(x, dz, N) {
    var A = function (u) {
      var z = N.z + N.v * u + dz;
      return [x, C.ola(x, z, u, OLAJE), z];
    };
    var pala = function (u) {
      var o = A(u),
        a = Math.sin(u * 3.6),
        c = Math.cos(u * 3.6),
        eje = norma([Math.cos(a * 0.62), Math.sin(a * 0.62), 0.42 * c]),
        m = add(o, [0, 0.66, 0.36 - 0.04 * c]);
      return {
        m: m,
        eje: eje
      };
    };
    return {
      modelo: {
        mochila: false,
        gorra: true,
        polainas: false,
        lejos: true,
        manoL: 'agarra',
        manoR: 'agarra',
        colores: {
          camiseta: 0x14905F,
          short: 0x2B3550,
          gorra: 0xF4F1EA
        }
      },
      caraId: 'otro1',
      K: {
        x: x,
        dz: dz,
        en: A,
        pala: pala
      },
      cara: function (t) {
        return {
          boca: 'sonrisa',
          parpado: C.parpado(t, 3),
          mira: [-0.5, 0]
        };
      },
      pose: function (u) {
        var o = A(u),
          P = pala(u),
          s = Math.sin(u * 3.6),
          X = P.eje;
        return {
          o: add(o, [0, 0.27, -0.12]),
          rumbo: 0,
          pelvis: [-6, 0, 0],
          abdomen: [4, 6 * s, 0],
          torax: [8, 12 * s, 0],
          cuello: [0, -10 * s - 14, 0],
          cabeza: [0, -8 * s - 16, 0],
          pieL: {
            p: add(o, [0.13, 0.20, 0.62]),
            cab: -62,
            gira: 6,
            polo: [0.4, 1, 0]
          },
          pieR: {
            p: add(o, [-0.13, 0.20, 0.62]),
            cab: -62,
            gira: -6,
            polo: [-0.4, 1, 0]
          },
          brazoL: {
            p: add(P.m, mul(X, 0.36)),
            polo: [0.7, -0.7, -0.3],
            dedos: [0, -0.35, 1],
            pulgar: mul(X, -1)
          },
          brazoR: {
            p: add(P.m, mul(X, -0.36)),
            polo: [-0.7, -0.7, -0.3],
            dedos: [0, -0.35, 1],
            pulgar: X
          }
        };
      }
    };
  }
  function ponPala(ob, f, u) {
    var P = f.K.pala(u),
      Zp = norma(cruz(P.eje, [0, 1, 0])),
      Y = cruz(Zp, P.eje);
    ob.push({
      id: 'pala',
      geo: una('pala', function () {
        var k = K.prim;
        return C.juntar([{
          prims: [k.cono([-1.0, 0, 0], [1.0, 0, 0], 0.015, 0.015, 'libre')],
          color: 0x2B2827,
          tipo: 3,
          res: 0.012
        }, {
          prims: [k.elip([-1.12, 0, 0], [0.22, 0.09, 0.014], 'libre'), k.elip([1.12, 0, 0], [0.22, 0.09, 0.014], 'libre')],
          color: 0xFFC800,
          tipo: 12,
          res: 0.010
        }]);
      }),
      M: C.Me(P.m, P.eje, Y, Zp),
      linea: 0.0014
    });
  }
  function tortuga(ob, id, p, ry, u, e) {
    var g = una('tort', function () {
      var k = K.prim,
        esc = function (x, y, z) {
          var a = Math.abs(Math.sin(x * 15)) * Math.abs(Math.sin(z * 13 + 0.6));
          return a < 0.16 ? 0x3A2F1E : 0x7A6A34;
        };
      return C.juntar([{
        prims: [k.elip([0, 0.05, 0], [0.33, 0.15, 0.42], 'libre', 0.03), k.corte([0, 0.02, 0], [0, -1, 0], 0.03)],
        color: esc,
        tipo: 0,
        res: 0.017
      }, {
        prims: [k.elip([0, 0.02, 0], [0.30, 0.055, 0.39], 'libre', 0.03)],
        color: 0xD9CC96,
        tipo: 1,
        res: 0.02
      }, {
        prims: [k.elip([0, 0.05, 0.53], [0.075, 0.07, 0.10], 'libre', 0.05), k.cono([0, 0.03, 0.34], [0, 0.045, 0.48], 0.07, 0.055, 'libre', 0.05)],
        color: 0x8E9560,
        tipo: 1,
        res: 0.012
      }, {
        prims: [k.esfera([0.062, 0.075, 0.555], 0.014, 'libre'), k.esfera([-0.062, 0.075, 0.555], 0.014, 'libre')],
        color: 0x14110F,
        tipo: 3,
        res: 0.005
      }]);
    });
    var al = una('aleta', function () {
      var k = K.prim;
      return C.juntar([{
        prims: [k.elip([0.26, 0, -0.05], [0.28, 0.018, 0.085], 'libre', 0.03, K.prim.inclina(0, 0, 18, 0)), k.cono([0, 0, 0], [0.12, 0, 0], 0.045, 0.05, 'libre', 0.04)],
        color: 0x7E8A55,
        tipo: 1,
        res: 0.010
      }]);
    });
    var T = global.THREE,
      M = C.Mr(p, 8 * Math.sin(u * 2.1), ry, 6 * Math.sin(u * 1.3));
    M.scale(new T.Vector3(e, e, e));
    ob.push({
      id: id,
      geo: g,
      M: M,
      linea: 0.0018
    });
    var w = 38 * Math.sin(u * 2.6);
    [[1, 0.24, 1], [-1, 0.24, 1], [1, -0.30, 0.55], [-1, -0.30, 0.55]].forEach(function (q, i) {
      var L = C.Mr([q[0] * 0.24, 0.03, q[1]], 0, (q[0] > 0 ? 0 : 180) + (i > 1 ? q[0] * 35 : -q[0] * 6), i > 1 ? 8 * Math.sin(u * 2.6 + 1) : w);
      L.scale(new T.Vector3(q[2], q[2], q[2]));
      ob.push({
        id: id + 'a' + i,
        geo: al,
        M: new T.Matrix4().multiplyMatrices(M, L),
        linea: 0.0018
      });
    });
  }

  /* ---------------- poses y ayudas de camara ---------------- */
  // los brazos en jarra
  function jarra(p, k) {
    var F = C.esqueleto(p);
    ['L', 'R'].forEach(function (S, i) {
      var s = i ? -1 : 1,
        o = add(F.pelvis.o, add(add(mul(F.pelvis.X, s * 0.185), mul(F.pelvis.Y, 0.10)), mul(F.pelvis.Z, 0.045)));
      C.lleva(p, S, o, k == null ? 1 : k, {
        polo: add(mul(F.pelvis.X, s), mul(F.pelvis.Z, -0.55)),
        dedos: add(mul(F.pelvis.X, -s * 0.9), add(mul(F.pelvis.Z, 0.55), [0, -0.35, 0])),
        pulgar: add(mul(F.pelvis.Z, -0.8), [0, 0.5, 0])
      });
    });
    return p;
  }
  // un punto dicho en los ejes de la bici i: [al costado, arriba, adelante] sin ladearse con ella
  function junto(to, u, i, v) {
    var R = C.pedalea(u, to.figs[i || 0].f.B),
      a = R.rum;
    return [R.o[0] + Math.cos(a) * v[0] + Math.sin(a) * v[2], R.o[1] + v[1], R.o[2] - Math.sin(a) * v[0] + Math.cos(a) * v[2]];
  }
  function conBici(z0, z1, mas) {
    return function (u, t, ob, Fs, to, q) {
      todo(ob, z0, z1);
      ponRuedas(ob, to, u);
      if (mas) mas(u, t, ob, Fs, to, q);
    };
  }
  var ESF = function (t) {
    return {
      boca: 'dientes',
      cejas: 0.75,
      parpado: C.parpado(t, 0.4)
    };
  };
  var conf = function (u, t) {
    return {
      boca: 'seria',
      cejas: 0.4,
      parpado: C.parpado(t, 0.3)
    };
  };
  var XR = 3.3,
    CARRIL = -2.1; // el tramo recto (z 88 a 110) para los que corren
  var DIA = LUZ.tropico,
    ALBA = luz(LUZ.tarde, [0.66, 0.20, 0.60]);
  var estela = function (Fs, u, to) {
    var N = to.figs[0].f.N;
    return [N.x, N.z + N.v * u - 0.15, 2.6, 1];
  };
  // el aire que pasa: gotitas y polvo fino que cruzan el cuadro cuando va rapido
  function viento(e, u, c, n, v) {
    for (var i = 0; i < n; i++) {
      var s = i * 7.3,
        L = 9,
        x = c[0] + (azar(s) - 0.5) * 5,
        y = c[1] + (azar(s + 1) - 0.35) * 2.6,
        z = c[2] + L / 2 - (azar(s + 2) * L + u * v * (0.8 + 0.4 * azar(s + 3))) % L;
      e(x, y, z, 0.006 + 0.006 * azar(s + 4), 0, 1, 1, 0, 0.95, 0.93, 0.86, 0.5);
    }
  }

  /* ============================================================
     EL GANCHO
     ============================================================ */
  // 1 — Tor viene nadando derecho al lente y lo salpica
  Z.escena(0, 1.02, 'agua', {
    luz: luz(DIA, [0.5, 0.42, 0.55]),
    n: 1.4,
    lugar: mar(2),
    figuras: [nada({
      z: -1.9,
      x: 0.05,
      v: 2.0,
      f: 0.98,
      respira: 0,
      fase: 0.30
    })],
    desde: 0.5,
    estela: estela,
    objetos: function (u, t, ob) {
      orillaLejos(ob);
    },
    cam: function (q, t, u) {
      var m = mano(t, 0.02, 1),
        z = 2.55 + 0.25 * q;
      return {
        p: [0.42 + m[0], C.ola(0.4, z, u, OLAJE) * 0.7 + lerp(0.34, 0.24, q) + m[1], z],
        m: [lerp(0.1, 0.16, q), 0.12, -1.9 + 2.0 * u + 0.6],
        fov: 58,
        foco: 1.1,
        ap: 0.005,
        rola: lerp(-7, 4, q),
        cerca: 0.05,
        libre: true
      };
    },
    polvo: function (e, u, t, Fs, to) {
      chapoteo(e, to.figs[0].f.N, u, 1.5);
    },
    sombraR: 2.6
  });
  // 2 — la bici pasa rozando el lente
  Z.escena(1.02, 2.12, 'rueda', {
    luz: luz(DIA, [0.6, 0.45, 0.45]),
    n: 1.7,
    lugar: costa(18),
    figuras: [rueda({
      z: 6.4,
      d: CARRIL,
      v: 12,
      cad: 1.6,
      agacha: 1
    }, {
      cara: ESF,
      sudor: 0.5
    }), OTRO(0, {
      z: 1.4,
      d: -1.2,
      v: 12.2,
      fase: 0.3
    }), OTRO(1, {
      z: -1.6,
      d: -2.7,
      v: 12.3,
      fase: 0.6
    })],
    tau: ritmo([[1.0, 0.08], [1.55, 0.62], [2.2, 1.02]]),
    objetos: conBici(0, 60),
    cam: function (q, t, u, Fs) {
      var m = mano(t, 0.02, 2),
        z = 16.6;
      return {
        p: [RX(z) - 1.52 + m[0], 0.30 + m[1], z],
        m: [RX(z - 3) - 1.95, 0.72, Math.min(z - 1.0, Fs[0].cabeza.o[2] + 0.4)],
        fov: 58,
        foco: Math.max(0.9, z - Fs[0].cabeza.o[2]),
        ap: 0.006,
        rola: lerp(5, -4, q),
        cerca: 0.05
      };
    },
    sombraR: 4
  });
  // 3 — corre: la zapatilla cae al lado de la camara y detras viene la cara
  Z.pista(2.12, 3.12, 'locura', {
    luz: luz(DIA, [0.55, 0.42, 0.55]),
    n: 1.4,
    lugar: costa(99),
    corr: {
      alto: ALTO,
      v: 4.6,
      f: 1.55,
      d: 0.32,
      z: 91,
      x: XR + CARRIL,
      modelo: de(CORRE, {
        fino: true
      }),
      sudor: 0.9
    },
    tau: ritmo([[2.1, 1.15], [2.7, 1.72], [3.2, 1.98]]),
    objetos: function (u, t, ob) {
      todo(ob, 60, 140);
    },
    cara: ESF,
    emite: function (e, to, u, t, F) {
      C.sudor(e, u, F, 7);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.016, 3),
        e = suave(0, 1, q);
      return {
        p: [XR + CARRIL + 0.62 + m[0], lerp(0.20, 0.55, e) + m[1], 101.9],
        m: [XR + CARRIL, lerp(0.95, 1.25, e), g[2]],
        fov: 54,
        foco: Math.max(1.2, 101.9 - g[2]),
        ap: 0.006,
        rola: lerp(-6, 2, e),
        cerca: 0.05
      };
    },
    sombraR: 2.4
  });
  // 4 — la isla entera y los tres dias de un tiron
  Z.escena(3.12, 4.74, 'isla', isla({
    desde: 0,
    objetos: function (u, t, ob) {
      trazo(ob, 'n', (t - 3.15) / 0.18, 0x3FD0FF);
      trazo(ob, 'a', (t - 3.3) / 0.4, 0xFFC800);
      trazo(ob, 'b', (t - 3.65) / 0.45, 0xE03A2F);
      trazo(ob, 'c', (t - 4.05) / 0.4, 0x16A06A);
    },
    cam: function (q, t) {
      var e = suave(-0.15, 1.1, q),
        a = lerp(-0.75, 0.10, e),
        r = lerp(13.5, 17.5, e);
      return {
        p: [0.5 + Math.sin(a) * r, lerp(6.5, 16.5, e), -0.4 - Math.cos(a) * r * lerp(1, 0.72, e)],
        m: [0.3, lerp(0.6, 0, e), lerp(0.4, -0.9, e)],
        fov: lerp(52, 50, e),
        rola: lerp(-8, 0, e),
        libre: true
      };
    }
  }));
  // 5 — el heroe contra el sol: "el Ultraman"
  Z.escena(4.74, 5.92, 'heroe', {
    luz: luz(LUZ.tarde, [-0.45, 0.20, 0.72]),
    lugar: costa(99),
    tau: function (t) {
      return t;
    },
    figuras: [{
      modelo: de(CORRE, {
        fino: true,
        manoL: 'relajada',
        manoR: 'relajada'
      }),
      sudor: 0.7,
      pose: function (T) {
        var p = C.parado(T, {
            p: [XR - 1.6, ALTO(XR - 1.6, 99), 99],
            ancho: 0.17
          }),
          g = suave(4.74, 5.12, T);
        p.cabeza[1] += lerp(38, 0, g);
        p.cabeza[0] += lerp(8, -5, g);
        p.torax[1] += lerp(12, 0, g);
        p.torax[0] -= 4;
        return jarra(p);
      },
      cara: function (T) {
        return {
          boca: Z.voz(T) > 0.06 ? 'abierta' : 'sonrisa',
          abre: 0.1 + Z.labios(T),
          feliz: false,
          cejas: 0.35,
          parpado: C.parpado(T, 0.35)
        };
      }
    }],
    objetos: function (u, t, ob) {
      todo(ob, 60, 140);
    },
    cam: function (q, t) {
      var e = suave(0, 1, q),
        m = mano(t, 0.012, 4);
      return {
        p: [XR - 1.6 + lerp(-0.7, -0.35, e) + m[0], 0.72 + m[1], 99 + lerp(2.7, 2.15, e)],
        m: [XR - 1.62, lerp(1.28, 1.36, e), 99],
        fov: 47,
        foco: 2.3,
        ap: 0.007,
        rola: lerp(-4, 0, e)
      };
    },
    reve: function () {
      return {
        bri: 0.12
      };
    }
  });

  /* ============================================================
     QUE ES
     ============================================================ */
  // 6, 7 y 8 — tres deportes, el mismo encuadre: nada, pedalea, corre
  Z.escena(5.92, 6.62, 'uno', {
    luz: luz(DIA, [0.6, 0.45, 0.2]),
    lugar: mar(4),
    figuras: [nada({
      z: 0,
      x: 0,
      v: 1.7,
      f: 0.9,
      fase: 0.05
    })],
    desde: 1.6,
    estela: estela,
    objetos: function (u, t, ob) {
      orillaLejos(ob);
    },
    cam: function (q, t, u) {
      var z = 1.7 * u + 0.35,
        m = mano(t, 0.014, 1);
      return {
        p: [2.55 + m[0], 0.62 + m[1], z + 0.2 - 0.3 * q],
        m: [0, 0.0, z],
        fov: 50,
        foco: 2.6,
        ap: 0.007,
        libre: true
      };
    },
    polvo: function (e, u, t, Fs, to) {
      chapoteo(e, to.figs[0].f.N, u);
    }
  });
  Z.escena(6.62, 7.30, 'dos', {
    luz: luz(DIA, [0.6, 0.45, 0.2]),
    n: 1.4,
    lugar: costa(30),
    figuras: [rueda({
      z: 14,
      d: CARRIL,
      v: 11,
      cad: 1.6,
      acople: true,
      agacha: 1
    }, {
      cara: conf
    })],
    desde: 1.2,
    objetos: conBici(0, 60),
    cam: function (q, t, u, Fs, to) {
      var m = mano(t, 0.014, 2),
        a = junto(to, u, 0, [2.75, 0.78, 0.25 - 0.3 * q]),
        b = junto(to, u, 0, [0, 0.86, 0.08]);
      return {
        p: add(a, m),
        m: b,
        fov: 50,
        foco: 2.7,
        ap: 0.007
      };
    }
  });
  Z.pista(7.30, 7.98, 'tres', {
    luz: luz(DIA, [0.6, 0.45, 0.2]),
    lugar: costa(99),
    corr: {
      alto: ALTO,
      v: 4.2,
      f: 1.52,
      d: 0.33,
      z: 90,
      x: XR + CARRIL
    },
    desde: 2,
    objetos: function (u, t, ob) {
      todo(ob, 60, 140);
    },
    cara: conf,
    cam: function (g, q, t) {
      var m = mano(t, 0.014, 3);
      return {
        p: [g[0] + 2.95 + m[0], 1.05 + m[1], g[2] + 0.25 - 0.3 * q],
        m: [g[0], 1.0, g[2] + 0.05],
        fov: 50,
        foco: 2.9,
        ap: 0.007
      };
    }
  });
  // 9 — los tres dias dibujados en la isla: 515 km
  Z.escena(7.98, 10.35, 'tres dias', isla({
    desde: 0,
    objetos: function (u, t, ob) {
      trazo(ob, 'n', (t - 8.0) / 0.12, 0x3FD0FF);
      trazo(ob, 'a', (t - 8.1) / 0.55, 0xFFC800);
      trazo(ob, 'b', (t - 8.55) / 0.6, 0xE03A2F);
      trazo(ob, 'c', (t - 9.05) / 0.5, 0x16A06A);
    },
    cam: function (q, t) {
      var e = suave(-0.1, 1.1, q),
        a = lerp(0.40, -0.12, e);
      return {
        p: [0.4 + Math.sin(a) * 15, lerp(13.5, 15.5, e), -3.2 - Math.cos(a) * 13],
        m: [0.3, 0, lerp(1.0, 1.6, e)],
        fov: 50,
        libre: true
      };
    }
  }));
  // 10 — desde el aire: la ruta, el mar y los que van
  Z.escena(10.35, 12.38, 'costa', {
    luz: luz(DIA, [-0.5, 0.42, 0.55], {
      dens: 0.0011
    }),
    lugar: costa(110, {
      largo: [-46, 60],
      ancho: [-26, 26],
      paso: 0.7
    }),
    figuras: [rueda({
      z: 74,
      d: CARRIL,
      v: 11,
      acople: true,
      agacha: 1
    }), OTRO(0, {
      z: 70.5,
      d: -2.6,
      v: 11,
      fase: 0.3
    }), OTRO(1, {
      z: 66,
      d: -1.8,
      v: 11.1,
      fase: 0.6
    }), OTRO(2, {
      z: 80,
      d: -2.3,
      v: 10.9,
      fase: 0.2
    })],
    desde: 0.6,
    objetos: conBici(60, 140),
    cam: function (q, t, u, Fs, to) {
      var e = suave(-0.1, 1.1, q),
        g = junto(to, u, 0, [0, 0, 0]);
      return {
        p: [g[0] + lerp(4.5, 13, e), lerp(3.4, 11.5, e), g[2] - lerp(5.5, 12, e)],
        m: [g[0] - lerp(0.6, 5.0, e), lerp(0.9, 0.2, e), g[2] + lerp(2.5, 13, e)],
        fov: 56,
        rola: lerp(6, -2, e),
        libre: true
      };
    },
    sombra: function (Fs) {
      var g = Fs[0].pelvis.o;
      return [g[0], g[1], g[2] + 6, 22];
    }
  });

  /* ============================================================
     DIA 1: A NADO
     ============================================================ */
  // 11 — se ajusta las antiparras
  Z.escena(12.38, 13.50, 'antiparras', {
    luz: luz(DIA, [-0.55, 0.40, 0.55]),
    lugar: costa(99),
    tau: function (t) {
      return t;
    },
    figuras: [{
      modelo: de(NADO, {
        fino: true,
        manoL: 'relajada',
        manoR: 'relajada'
      }),
      sudor: 0.5,
      pose: function (T) {
        var p = C.parado(T, {
            p: [XR - 1.2, ALTO(XR - 1.2, 99), 99],
            ancho: 0.14
          }),
          k = 1 - suave(12.95, 13.28, T),
          F = C.esqueleto(p),
          c = F.cabeza;
        p.cabeza[0] += 5 * k;
        ['L', 'R'].forEach(function (S, i) {
          var s = i ? -1 : 1;
          C.lleva(p, S, add(c.o, add(add(mul(c.X, s * (0.165 + 0.004 * Math.sin(T * 20))), mul(c.Y, -0.005)), mul(c.Z, 0.075))), k, {
            polo: [s * 1, -0.45, 0.1],
            dedos: add(mul(c.X, -s * 0.55), add(mul(c.Y, 0.75), mul(c.Z, 0.15))),
            pulgar: add(mul(c.Y, 0.2), mul(c.Z, -1))
          });
        });
        return p;
      },
      cara: function (T) {
        return {
          boca: 'seria',
          cejas: 0.55,
          parpado: C.parpado(T, 0.7)
        };
      }
    }],
    objetos: function (u, t, ob) {
      todo(ob, 60, 140);
    },
    cam: function (q, t) {
      var e = suave(0, 1, q),
        m = mano(t, 0.008, 5);
      return {
        p: [XR - 1.2 + lerp(0.46, 0.22, e) + m[0], 1.52 + m[1], 99 + lerp(1.55, 1.15, e)],
        m: [XR - 1.2, 1.545, 99],
        fov: 40,
        foco: lerp(1.5, 1.08, e),
        ap: 0.012,
        rola: lerp(3, -1, e)
      };
    }
  });
  // 12 — se zambulle desde el muelle
  function clavado(u) {
    var o = [0, 1.62 + 2.1 * u - 4.9 * u * u, 0.1 + 3.1 * u],
      a = curva([[0, 0.72], [0.25, 0.30], [0.5, -0.32], [0.75, -0.78], [1.1, -1.0]], u),
      Y = [0, Math.sin(a), Math.cos(a)],
      X = [1, 0, 0],
      Zc = cruz(X, Y),
      w = function (x, y, z) {
        return add(o, add(add(mul(X, x), mul(Y, y)), mul(Zc, z)));
      },
      j = 1 - suave(0, 0.28, u);
    return {
      o: o,
      ejes: {
        X: X,
        Y: Y,
        Z: Zc
      },
      pelvis: [6 * j, 0, 0],
      abdomen: [-3, 0, 0],
      torax: [-7, 0, 0],
      cuello: [8, 0, 0],
      cabeza: [10, 0, 0],
      pieL: {
        p: w(0.07, -0.835, 0.02 - 0.05 * j),
        cab: 66,
        gira: 0,
        polo: Zc
      },
      pieR: {
        p: w(-0.07, -0.80, 0.02 + 0.18 * j),
        cab: 66,
        gira: 0,
        polo: Zc
      },
      brazoL: {
        flex: lerp(172, 120, j),
        abre: 5,
        codo: 4,
        adentro: 0.4
      },
      brazoR: {
        flex: lerp(172, 128, j),
        abre: 5,
        codo: 4,
        adentro: 0.4
      },
      hombroL: 24,
      hombroR: 24
    };
  }
  Z.escena(13.50, 14.86, 'clavado', {
    luz: luz(DIA, [0.55, 0.42, 0.45]),
    n: 1.3,
    lugar: mar(2),
    figuras: [{
      modelo: de(NADO, {
        fino: true
      }),
      pose: function (u) {
        return clavado(u);
      },
      cara: function () {
        return {
          boca: 'o',
          abre: 0.3,
          cejas: 0.5
        };
      }
    }],
    tau: ritmo([[13.45, 0.0], [13.85, 0.27], [14.3, 0.47], [14.55, 0.72], [14.9, 1.05]]),
    objetos: function (u, t, ob) {
      orillaLejos(ob);
      pone(ob, 'muelle', function () {
        var m = new C.Malla(),
          c = C.colorL,
          tt = [0xB98A56, 0xA87A48, 0xC79A64, 0xB08050];
        for (var i = 0; i < 30; i++) m.viga([-1.5, 0.82, -0.16 - i * 0.2], [1.5, 0.82, -0.16 - i * 0.2], 0.092, 0.035, c(tt[i % 4]), 0);
        [-1.3, 1.3].forEach(function (x) {
          m.viga([x, 0.70, 0], [x, 0.70, -6], 0.07, 0.10, c(0x7A5230), 0);
          [-0.2, -2.4, -4.6].forEach(function (z) {
            m.viga([x, -3, z], [x, 1.25, z], 0.10, 0.10, c(0x6E4A2C), 0, [0, 0, 1]);
            m.viga([x, 1.24, z], [x, 1.30, z], 0.115, 0.115, c(0xF4F1EA), 0, [0, 0, 1]);
          });
        });
        return m.geo();
      }, {
        linea: 0.0015
      });
    },
    cam: function (q, t, u, Fs) {
      var e = suave(0, 1, q),
        m = mano(t, 0.02, 6),
        g = Fs[0].torax.o;
      return {
        p: [4.7 + m[0], lerp(0.65, 0.45, e) + m[1], lerp(2.2, 2.9, e)],
        m: [0, clamp(g[1] * 0.75, 0.25, 1.5), lerp(1.5, 2.6, e)],
        fov: 47,
        foco: 4.7,
        ap: 0.006,
        rola: 3,
        libre: true
      };
    },
    polvo: function (e, u) {
      C.salpica(e, [0, 0.02, 2.75], u - 0.655, {
        sem: 3,
        n: 260,
        v: 4.4,
        dir: [0, 0.35, 0.25],
        abre: 0.62,
        bruma: 16,
        tam: 1.7,
        vida: 1.1
      });
      C.salpica(e, [0, 0.02, 2.45], u - 0.78, {
        sem: 9,
        n: 200,
        v: 3.6,
        dir: [0, 0.3, 0.1],
        abre: 0.7,
        bruma: 12,
        tam: 1.5
      });
    },
    sombraR: 3.4
  });
  // 13 — mar abierto, con el kayak que acompaña
  (function () {
    var F0 = nada({
        z: 0,
        x: 0,
        v: 1.5,
        f: 0.80,
        fase: 0.1
      }),
      KA = palista(-2.5, -0.35, F0.N);
    Z.escena(14.86, 16.50, 'kayak', {
      luz: luz(DIA, [0.62, 0.40, 0.35]),
      lugar: mar(5),
      figuras: [F0, KA],
      desde: 1.6,
      estela: estela,
      objetos: function (u, t, ob) {
        orillaLejos(ob);
        var p = KA.K.en(u);
        kayak(ob, p, u, 0);
        ponPala(ob, KA, u);
      },
      cam: function (q, t, u) {
        var e = suave(0, 1, q),
          z = 1.5 * u,
          m = mano(t, 0.02, 7);
        return {
          p: [lerp(3.2, 2.2, e) + m[0], lerp(0.85, 1.15, e) + m[1], z + lerp(2.9, 3.9, e)],
          m: [-0.75, 0.70, z + 0.2],
          fov: 52,
          foco: 3.8,
          ap: 0.006,
          rola: 2 * Math.sin(t * 1.7),
          libre: true
        };
      },
      polvo: function (e, u, t, Fs, to) {
        chapoteo(e, to.figs[0].f.N, u);
      },
      sombraR: 4.2
    });
  })();
  // 14 — desde abajo: el nadador, la luz y una tortuga
  Z.escena(16.50, 18.12, 'oceano', {
    luz: FONDO,
    lugar: mar(5, true),
    figuras: [nada({
      z: 0,
      x: 0.1,
      v: 1.4,
      f: 0.74,
      hundido: 0.30,
      frente: 0.20
    })],
    desde: 1.5,
    objetos: function (u, t, ob) {
      tortuga(ob, 'tor1', [-0.95 + 0.10 * u, -1.75 + 0.1 * Math.sin(u * 2.1), 1.1 + 1.05 * u], 8, u, 1.0);
      tortuga(ob, 'tor2', [-2.9, -3.2, 5.4 + 0.7 * u], -22, u + 1, 0.8);
    },
    cam: function (q, t, u) {
      var e = suave(0, 1, q),
        z = 1.4 * u;
      return {
        p: [lerp(1.5, 0.9, e), lerp(-2.7, -3.0, e), z + lerp(2.9, 2.2, e)],
        m: [lerp(-0.3, -0.25, e), -0.55, z + lerp(0.35, 0.5, e)],
        fov: 56,
        foco: 3,
        ap: 0.004,
        rola: lerp(-6, 3, e),
        libre: true
      };
    },
    polvo: function (e, u) {
      for (var i = 0; i < 70; i++) {
        var s = i * 3.7,
          v = 1.3,
          te = (u + azar(s) * v) % v,
          z0 = 1.4 * (u - te) + (i % 3 ? 0.98 : -0.75);
        e(0.1 + (i % 2 ? 0.2 : -0.2) + 0.12 * (azar(s + 1) - 0.5) + 0.03 * Math.sin(te * 14 + i), -0.42 - 0.35 * azar(s + 2) + 0.36 * te, z0 + 0.12 * (azar(s + 4) - 0.5), 0.006 + 0.013 * azar(s + 3), 0, 1, 1, 0, 0.86, 0.97, 1, 0.75 * (1 - te / v));
      }
      for (i = 0; i < 60; i++) {
        s = i * 5.9 + 300;
        e((azar(s) - 0.5) * 6, -4 * azar(s + 1), 1.4 * u + (azar(s + 2) - 0.4) * 6, 0.006, 0, 1, 1, 0, 0.6, 0.9, 0.95, 0.35);
      }
    },
    sombraR: 3
  });
  // 15 — de la bahia de Kailua a la de Keauhou
  Z.escena(18.12, 21.12, 'bahias', isla({
    desde: 0,
    objetos: function (u, t, ob) {
      trazo(ob, 'n', suave(18.7, 20.45, t), 0x3FD0FF, 0.030);
      ficha3(ob, 'k1', camino('n').P[0], 0xFFC800, t, 18.18);
      ficha3(ob, 'k2', enLinea(camino('n'), 1), 0x16A06A, t, 20.22);
    },
    cam: function (q, t) {
      var e = suave(-0.1, 1.05, q),
        c = mez(camino('n').P[0], enLinea(camino('n'), 1), 0.5),
        a = lerp(0.95, 0.55, e);
      return {
        p: [c[0] + Math.sin(a) * lerp(4.4, 2.9, e), lerp(3.4, 2.35, e), c[2] - Math.cos(a) * lerp(4.4, 2.9, e)],
        m: [c[0] - 0.05, lerp(0.55, 0.62, e), c[2]],
        fov: 48,
        rola: lerp(-5, 0, e),
        libre: true
      };
    },
    sombra: function () {
      return [4.6, 0, 0.3, 4];
    }
  }));

  /* ============================================================
     DIA 1: LA BICI, HASTA EL VOLCAN
     ============================================================ */
  // 16 — el pedal y la cadena
  Z.escena(21.12, 22.46, 'pedal', {
    luz: luz(DIA, [0.62, 0.42, 0.35]),
    n: 1.6,
    lugar: costa(30),
    figuras: [rueda({
      z: 12,
      d: CARRIL,
      v: 9,
      cad: 1.35
    }, {
      cara: conf
    })],
    desde: 1.1,
    objetos: conBici(0, 60),
    cam: function (q, t, u, Fs, to) {
      var e = suave(0, 1, q),
        m = mano(t, 0.008, 8),
        a = junto(to, u, 0, [lerp(-1.25, -1.05, e), lerp(0.30, 0.42, e), lerp(-0.75, 0.55, e)]),
        b = junto(to, u, 0, [0, lerp(0.34, 0.46, e), lerp(-0.18, 0.05, e)]);
      return {
        p: add(a, m),
        m: b,
        fov: 44,
        foco: 1.2,
        ap: 0.008,
        rola: lerp(-6, 4, e),
        cerca: 0.04
      };
    }
  });
  // 17 — de frente, largo: viene por la costa
  Z.escena(22.46, 24.42, 'frente', {
    luz: luz(DIA, [0.45, 0.42, 0.6]),
    n: 1.3,
    lugar: costa(60, {
      largo: [-24, 10]
    }),
    figuras: [rueda({
      z: 34,
      d: CARRIL,
      v: 10.5,
      cad: 1.45,
      acople: true,
      agacha: 1
    }, {
      cara: ESF,
      sudor: 0.5
    }), OTRO(0, {
      z: 29.6,
      d: -0.7,
      v: 10.3,
      fase: 0.4
    }), OTRO(1, {
      z: 25.4,
      d: -2.6,
      v: 10.4,
      fase: 0.7
    })],
    desde: 0.4,
    objetos: conBici(0, 60),
    cam: function (q, t, u, Fs, to) {
      var g = junto(to, u, 0, [0, 0, 0]),
        m = mano(t, 0.02, 9),
        a = junto(to, u, 0, [lerp(0.75, -0.55, suave(0, 1, q)), 0.55, lerp(4.6, 3.5, q)]);
      return {
        p: add(a, m),
        m: add(g, [0, 0.88, 0]),
        fov: 41,
        foco: lerp(4.4, 3.3, q),
        ap: 0.012
      };
    },
    sombraR: 3.4
  });
  // 18 — a ras del asfalto, detras de la rueda
  Z.escena(24.42, 25.72, 'a ras', {
    luz: luz(DIA, [-0.5, 0.40, 0.6]),
    n: 1.7,
    lugar: costa(30),
    figuras: [rueda({
      z: 10,
      d: CARRIL,
      v: 12,
      cad: 1.6,
      agacha: 1
    }, {
      cara: conf
    })],
    desde: 0.8,
    objetos: conBici(0, 60),
    cam: function (q, t, u, Fs, to) {
      var e = suave(0, 1, q),
        m = mano(t, 0.02, 3),
        a = junto(to, u, 0, [lerp(0.75, 0.45, e), lerp(0.24, 0.34, e), lerp(-1.45, -1.9, e)]),
        b = junto(to, u, 0, [-0.05, 0.44, 0.6]);
      return {
        p: add(a, m),
        m: b,
        fov: 62,
        foco: 1.6,
        ap: 0.005,
        rola: lerp(8, -3, e),
        cerca: 0.04
      };
    }
  });
  // 19 — la subida, parado en los pedales
  function sube(o, f) {
    var R = rueda(Object.assign({}, o, {}), f),
      B = R.B;
    B.suelo = ALTOV;
    B.ruta = function (s) {
      var z = o.z + s;
      return [RV(z) + (o.d || 0), z];
    };
    return R;
  }
  Z.escena(25.72, 27.12, 'ascenso', {
    luz: OCASO,
    lugar: cuesta(30),
    figuras: [sube({
      z: 24,
      d: CARRIL,
      v: 4.6,
      cad: 1.05,
      parado: 1,
      agacha: 0.4
    }, {
      cara: ESF,
      sudor: 1
    }), sube({
      z: 17.5,
      d: -1.2,
      v: 4.4,
      cad: 1.1,
      agacha: 0.5,
      fase: 0.4
    }, {
      modelo: OTROB[1],
      bici: CB[1],
      caraId: 'otro1'
    })],
    desde: 1,
    objetos: function (u, t, ob, Fs, to) {
      volcanes(ob, 0, 80);
      ponRuedas(ob, to, u);
    },
    cam: function (q, t, u, Fs, to) {
      var e = suave(0, 1, q),
        m = mano(t, 0.018, 4),
        a = junto(to, u, 0, [lerp(2.0, 1.5, e), lerp(0.42, 0.6, e), lerp(2.7, 2.1, e)]),
        b = junto(to, u, 0, [0, 1.32, 0.1]);
      return {
        p: add(a, m),
        m: b,
        fov: 54,
        foco: 2.9,
        ap: 0.007,
        rola: lerp(-7, -4, e)
      };
    },
    polvo: function (e, u, t, Fs) {
      C.sudor(e, u, Fs[0], 9);
    },
    sombraR: 3
  });
  // 20 — del sur de la isla al parque
  Z.escena(27.12, 28.92, 'sur', isla({
    desde: 0,
    objetos: function (u, t, ob) {
      trazo(ob, 'n', 1, 0x3FD0FF, 0.04);
      trazo(ob, 'a', suave(27.05, 28.75, t), 0xFFC800);
      ficha3(ob, 'k2', camino('a').P[0], 0x16A06A, t, 20.22);
      ficha3(ob, 'k3', enLinea(camino('a'), 1), 0xE03A2F, t, 28.50);
    },
    cam: function (q, t) {
      var e = suave(-0.05, 1.05, q),
        a = lerp(0.42, -0.22, e);
      return {
        p: [lerp(1.7, 0.2, e) + Math.sin(a) * 11, lerp(9.2, 9.8, e), -3.2 - Math.cos(a) * 9.2],
        m: [lerp(1.6, 0.5, e), 0, -3.1],
        fov: 48,
        libre: true
      };
    }
  }));
  // 21 — el volcan al fondo, humeando
  Z.escena(28.92, 30.41, 'volcan', {
    luz: OCASO,
    lugar: cuesta(40, {
      largo: [-20, 40]
    }),
    figuras: [sube({
      z: 30,
      d: CARRIL,
      v: 6,
      cad: 1.2,
      agacha: 0.6
    }, {
      cara: conf
    })],
    desde: 1,
    objetos: function (u, t, ob, Fs, to) {
      volcanes(ob, 0, 80);
      ponRuedas(ob, to, u);
    },
    cam: function (q, t, u, Fs, to) {
      var e = suave(-0.05, 1.05, q),
        m = mano(t, 0.02, 5),
        a = junto(to, u, 0, [lerp(0.9, 1.6, e), lerp(0.85, 2.5, e), lerp(-3.4, -5.2, e)]),
        b = junto(to, u, 0, [0.15, lerp(1.35, 1.9, e), 6]);
      return {
        p: add(a, m),
        m: b,
        fov: 50,
        rola: lerp(3, 0, e)
      };
    },
    polvo: function (e, u, t) {
      pluma(e, t);
    },
    sombraR: 5
  });

  /* ============================================================
     DIA 2: 276 KM
     ============================================================ */
  // 22 — amanece: arranca otra vez
  Z.escena(30.41, 32.20, 'amanece', {
    luz: luz(ALBA, [0.30, 0.13, 0.80]),
    lugar: costa(250),
    figuras: [rueda({
      z: 244,
      d: CARRIL,
      v: 5.5,
      cad: 1.0,
      parado: 1
    }, {
      cara: conf
    })],
    tau: ritmo([[30.4, 0.6], [31.3, 1.6], [32.3, 3.1]]),
    objetos: conBici(200, 280),
    cam: function (q, t, u, Fs, to) {
      var e = suave(-0.05, 1.05, q),
        m = mano(t, 0.018, 6),
        g = junto(to, 1.7, 0, [0, 0, 0]);
      return {
        p: [g[0] + lerp(-1.5, -0.9, e) + m[0], lerp(0.55, 0.75, e) + m[1], g[2] - lerp(3.3, 2.4, e)],
        m: add(junto(to, u, 0, [0, 1.0, 0.4]), [0, lerp(0, 0.1, e), 0]),
        fov: 50,
        foco: 3,
        ap: 0.006,
        rola: lerp(4, -2, e)
      };
    },
    sombraR: 3.4
  });
  // 23 — las manos en el manubrio
  Z.escena(32.20, 34.02, 'manos', {
    luz: luz(ALBA, [0.62, 0.24, 0.42]),
    n: 1.6,
    lugar: costa(250),
    figuras: [rueda({
      z: 238,
      d: CARRIL,
      v: 10,
      cad: 1.4,
      agacha: 1
    }, {
      modelo: de(BICI, {
        fino: true
      }),
      cara: conf
    })],
    desde: 0.8,
    objetos: conBici(200, 280),
    cam: function (q, t, u, Fs, to) {
      var e = suave(0, 1, q),
        m = mano(t, 0.008, 7),
        a = junto(to, u, 0, [lerp(1.0, 0.55, e), lerp(1.02, 1.0, e), lerp(1.05, 1.5, e)]),
        b = junto(to, u, 0, [lerp(0.12, 0, e), lerp(0.84, 0.90, e), 0.50]);
      return {
        p: add(a, m),
        m: b,
        fov: 45,
        foco: lerp(0.85, 1.25, e),
        ap: 0.010,
        rola: lerp(7, 0, e),
        cerca: 0.04
      };
    }
  });
  // 24 — "escucha bien": le habla a la camara sin dejar de pedalear
  Z.escena(34.02, 35.52, 'escucha', {
    luz: luz(DIA, [0.42, 0.42, 0.62]),
    n: 1.3,
    lugar: costa(250),
    tau: function (t) {
      return t - 33.2;
    },
    figuras: [rueda({
      z: 238,
      d: CARRIL,
      v: 9,
      cad: 1.3,
      agacha: 0.3
    }, {
      modelo: de(BICI, {
        fino: true,
        manoR: 'senala'
      }),
      sudor: 0.6,
      retoca: function (p, u, R) {
        var T = u + 33.2,
          k = suave(34.12, 34.38, T) * (1 - suave(35.2, 35.45, T)),
          F = C.esqueleto(p);
        p.cabeza[0] -= 4;
        p.cabeza[2] += 4 * Math.sin(T * 3);
        return C.lleva(p, 'R', add(F.cabeza.o, add(add(mul(F.cabeza.X, -0.20), [0, 0.02 + 0.015 * Math.sin(T * 11), 0]), mul(F.cabeza.Z, 0.10))), k, {
          polo: [-1, -0.7, 0.2],
          dedos: [0.15, 1, 0.1],
          pulgar: [0.7, 0.2, -0.5]
        });
      },
      cara: function (T) {
        return {
          boca: Z.voz(T) > 0.06 ? 'abierta' : 'sonrisa',
          abre: 0.1 + Z.labios(T),
          cejas: 0.3,
          alza: 0.7 * suave(34.2, 34.4, T),
          parpado: C.parpado(T, 0.6)
        };
      }
    })],
    objetos: conBici(200, 280),
    cam: function (q, t, u, Fs, to) {
      var m = mano(t, 0.012, 8),
        a = junto(to, u, 0, [lerp(0.28, 0.1, q), 1.26, lerp(1.45, 1.30, q)]),
        b = Fs[0].cabeza.o;
      return {
        p: add(a, m),
        m: add(b, [0, 0.01, 0]),
        fov: 46,
        foco: 1.05,
        ap: 0.012,
        rola: 2 * Math.sin(t * 2.1),
        cerca: 0.04
      };
    }
  });
  // 25 — 276: en grupo, a fondo
  Z.escena(35.52, 38.05, 'grupo', {
    luz: luz(DIA, [0.6, 0.42, 0.25]),
    n: 1.3,
    lugar: costa(250, {
      largo: [-14, 26]
    }),
    figuras: [rueda({
      z: 226,
      d: CARRIL,
      v: 12.4,
      cad: 1.6,
      acople: true,
      agacha: 1
    }, {
      cara: ESF,
      sudor: 0.6
    }), OTRO(0, {
      z: 230.4,
      d: -2.9,
      v: 11.4,
      fase: 0.3
    }), OTRO(1, {
      z: 234.2,
      d: -2.4,
      v: 11.2,
      fase: 0.65
    }), OTRO(2, {
      z: 238.4,
      d: -2.9,
      v: 11.1,
      fase: 0.1
    })],
    desde: 0.4,
    objetos: conBici(200, 280),
    cam: function (q, t, u, Fs, to) {
      var e = suave(-0.05, 1.05, q),
        m = mano(t, 0.018, 1),
        a = junto(to, u, 0, [lerp(3.2, 2.4, e), lerp(0.55, 1.25, e), lerp(2.4, -1.7, e)]),
        b = junto(to, u, 0, [0, 0.80, lerp(0.0, 1.0, e)]);
      return {
        p: add(a, m),
        m: b,
        fov: 50,
        foco: 3.3,
        ap: 0.006,
        rola: lerp(-3, 3, e)
      };
    },
    polvo: function (e, u, t, Fs) {
      viento(e, u, Fs[0].pelvis.o, 34, 9);
    },
    sombraR: 6
  });
  // 26 — desde arriba, con la sombra larga
  Z.escena(38.05, 39.86, 'desde arriba', {
    luz: luz(ALBA, [0.75, 0.26, 0.2]),
    n: 1.2,
    lugar: costa(250, {
      largo: [-20, 26],
      ancho: [-12, 12]
    }),
    figuras: [rueda({
      z: 238,
      d: CARRIL,
      v: 10.5,
      cad: 1.45,
      agacha: 1
    }, {
      cara: conf
    })],
    desde: 0.4,
    objetos: conBici(200, 280),
    cam: function (q, t, u, Fs, to) {
      var e = suave(-0.05, 1.05, q),
        g = junto(to, u, 0, [lerp(-0.4, -1.4, e), 0, lerp(0.2, 0.9, e)]);
      return {
        p: [g[0] - 0.2, lerp(5.2, 9.0, e), g[2] - lerp(1.2, 1.8, e)],
        m: g,
        fov: 48,
        rola: lerp(18, -6, e),
        libre: true
      };
    },
    sombraR: 7
  });
  // 27 — la vuelta a toda la isla
  Z.escena(39.86, 42.90, 'toda la isla', isla({
    desde: 0,
    objetos: function (u, t, ob) {
      trazo(ob, 'n', 1, 0x3FD0FF);
      trazo(ob, 'a', 1, 0xFFC800);
      trazo(ob, 'b', suave(39.95, 42.35, t), 0xE03A2F);
      ficha3(ob, 'k3', camino('b').P[0], 0xE03A2F, t, 28.5);
      ficha3(ob, 'k4', enLinea(camino('b'), 1), 0x16A06A, t, 42.2);
    },
    cam: function (q, t) {
      var e = suave(-0.05, 1.05, q),
        a = lerp(-0.95, 0.28, e);
      return {
        p: [Math.sin(a) * 13.5, lerp(9.5, 14.5, e), lerp(0.2, -1.2, e) - Math.cos(a) * 11.5],
        m: [lerp(-1.4, 0.3, e), 0, lerp(0.6, 0.9, e)],
        fov: 50,
        libre: true
      };
    }
  }));

  /* ============================================================
     DIA 3: DOS MARATONES
     ============================================================ */
  // 28 — las zapatillas
  Z.pista(42.90, 44.40, 'zapatillas', {
    luz: luz(ALBA, [0.5, 0.17, 0.66]),
    n: 1.6,
    lugar: costa(99),
    corr: {
      alto: ALTO,
      v: 3.5,
      f: 1.45,
      d: 0.36,
      z: 90,
      x: XR + CARRIL,
      modelo: de(CORRE, {
        fino: true
      })
    },
    desde: 1.6,
    objetos: function (u, t, ob) {
      todo(ob, 60, 140);
    },
    cam: function (g, q, t) {
      var e = suave(0, 1, q),
        m = mano(t, 0.010, 2);
      return {
        p: [g[0] + lerp(0.70, 1.0, e) + m[0], lerp(0.17, 0.24, e) + m[1], g[2] - lerp(1.45, 1.2, e)],
        m: [g[0], lerp(0.20, 0.24, e), g[2] + 0.25],
        fov: 42,
        foco: 1.6,
        ap: 0.006,
        rola: lerp(-6, 0, e),
        cerca: 0.04
      };
    },
    emite: function (e, to, u, t) {
      C.pisadas(to.c.A, u - 0.7, u).forEach(function (p) {
        C.humo(e, p.p, u - p.t, {
          sem: p.k + 2,
          n: 9,
          v: 0.9,
          tam: 0.22,
          vida: 0.6,
          alfa: 0.30,
          tono: [0.92, 0.82, 0.66]
        });
      });
    },
    sombraR: 2
  });
  // 29 — "no haces una maraton": dice que no con el dedo, sin parar
  Z.pista(44.40, 46.22, 'no una', {
    luz: luz(DIA, [0.5, 0.42, 0.55]),
    lugar: costa(99),
    corr: {
      alto: ALTO,
      v: 3.1,
      f: 1.42,
      d: 0.37,
      z: 89,
      x: XR + CARRIL,
      sudor: 0.4,
      modelo: de(CORRE, {
        fino: true,
        manoR: 'senala'
      }),
      retoca: function (p, u) {
        var T = u + 43.4,
          k = suave(44.7, 44.95, T) * (1 - suave(45.95, 46.2, T)),
          F = C.esqueleto(p),
          w = Math.sin((T - 44.7) * 13);
        p.cabeza[1] += 7 * w * k;
        return C.lleva(p, 'R', add(F.torax.o, [-0.27 + 0.05 * w, 0.26, 0.36]), k, {
          polo: [-0.8, -0.8, -0.1],
          dedos: [0.45 * w, 1, 0.12],
          pulgar: [0.85, 0.1, 0.35]
        });
      }
    },
    desde: 1.0,
    objetos: function (u, t, ob) {
      todo(ob, 60, 140);
    },
    cara: function (t) {
      return {
        boca: Z.voz(t) > 0.06 ? 'abierta' : 'seria',
        abre: 0.1 + Z.labios(t),
        cejas: 0.2,
        alza: 0.5,
        parpado: C.parpado(t, 0.2)
      };
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 4);
      return {
        p: [g[0] + lerp(-0.5, 0.35, suave(0, 1, q)) + m[0], 1.22 + m[1], g[2] + lerp(2.8, 2.15, q)],
        m: [g[0], 1.33, g[2]],
        fov: 45,
        foco: 2.3,
        ap: 0.010
      };
    }
  });
  // 30 — pasa por debajo del cartel de los 42,2 y sigue de largo
  Z.pista(46.22, 48.30, 'dos maratones', {
    luz: luz(DIA, [-0.55, 0.42, 0.5]),
    lugar: costa(99, {
      largo: [-14, 26]
    }),
    corr: {
      alto: ALTO,
      v: 3.9,
      f: 1.5,
      d: 0.34,
      z: 89.5,
      x: XR + CARRIL
    },
    desde: 1.0,
    otros: [{
      v: 3.5,
      f: 1.45,
      z: 97.5,
      x: XR + 1.4,
      fase: 0.4
    }],
    objetos: function (u, t, ob) {
      todo(ob, 60, 140);
      var P = C.portal('42,2 KM', {
        w: 3.4,
        h: 3.3
      });
      ob.push({
        id: 'p42',
        geo: P.geo,
        cartel: P.cartel,
        cartelA: P.cartelA,
        M: C.Mt([XR - 1.75, 0, 101.2], 180, 1)
      });
    },
    cara: conf,
    cam: function (g, q, t) {
      var e = suave(-0.05, 1.05, q),
        m = mano(t, 0.02, 5);
      return {
        p: [g[0] + lerp(1.2, 0.5, e) + m[0], lerp(0.6, 1.0, e) + m[1], g[2] - lerp(3.4, 2.9, e)],
        m: [g[0] + 0.15, lerp(1.75, 1.45, e), g[2] + 2.4],
        fov: 54,
        rola: lerp(-4, 2, e)
      };
    },
    sombraR: 5
  });
  // 31 — de costado, sin aflojar
  Z.pista(48.30, 50.20, 'continua', {
    luz: luz(LUZ.tarde, [0.62, 0.24, 0.35]),
    lugar: costa(99),
    corr: {
      alto: ALTO,
      v: 3.9,
      f: 1.5,
      d: 0.34,
      z: 86.5,
      x: XR + CARRIL,
      sudor: 0.8
    },
    desde: 1.2,
    objetos: function (u, t, ob) {
      todo(ob, 60, 140);
    },
    cara: ESF,
    emite: function (e, to, u, t, F) {
      C.sudor(e, u, F, 7);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.018, 6);
      return {
        p: [g[0] + 3.5 + m[0], 0.75 + m[1], g[2] + lerp(1.5, -0.4, suave(0, 1, q))],
        m: [g[0], 1.02, g[2] + 0.1],
        fov: 46,
        foco: 3.5,
        ap: 0.008,
        rola: -2
      };
    }
  });
  // 32 — 84,4 km: la ruta que no se acaba
  Z.pista(50.20, 52.15, 'la recta', {
    luz: luz(LUZ.tarde, [-0.35, 0.17, 0.75]),
    lugar: costa(99, {
      largo: [-14, 40]
    }),
    corr: {
      alto: ALTO,
      v: 3.4,
      f: 1.42,
      d: 0.36,
      z: 92,
      x: XR + CARRIL
    },
    desde: 1.0,
    objetos: function (u, t, ob) {
      todo(ob, 60, 140);
    },
    cam: function (g, q, t) {
      var e = suave(-0.05, 1.05, q),
        m = mano(t, 0.02, 7);
      return {
        p: [g[0] - lerp(0.8, 1.6, e) + m[0], lerp(0.45, 1.9, e) + m[1], g[2] - lerp(2.6, 4.6, e)],
        m: [g[0] + 0.3, lerp(1.35, 0.95, e), g[2] + 3],
        fov: 52,
        rola: lerp(4, 0, e)
      };
    },
    sombraR: 4.5
  });
  // 33 — la cara
  Z.pista(52.15, 53.99, 'la cara', {
    luz: luz(LUZ.tarde, [0.6, 0.26, 0.5]),
    lugar: costa(99),
    corr: {
      alto: ALTO,
      v: 2.9,
      f: 1.38,
      d: 0.40,
      z: 91,
      x: XR + CARRIL,
      sudor: 1,
      modelo: de(CORRE, {
        fino: true
      }),
      retoca: function (p, t) {
        p.cabeza[2] += 6 * Math.sin(t * 2.2);
        p.cabeza[0] += 4;
        return p;
      }
    },
    desde: 1.0,
    objetos: function (u, t, ob) {
      todo(ob, 60, 140);
    },
    cara: function (t) {
      return {
        boca: 'dientes',
        cejas: 0.95,
        parpado: 0.5 + 0.3 * Math.sin(t * 5) * Math.sin(t * 2.3)
      };
    },
    emite: function (e, to, u, t, F) {
      C.sudor(e, u, F, 14);
    },
    cam: function (g, q, t, F) {
      var m = mano(t, 0.012, 8),
        c = F.cabeza.o;
      return {
        p: [c[0] - lerp(0.75, 0.45, q) + m[0], c[1] - 0.08 + m[1], c[2] + lerp(1.15, 1.0, q)],
        m: [c[0], c[1] + 0.05, c[2]],
        fov: 34,
        foco: 1.2,
        ap: 0.014,
        rola: 4,
        cerca: 0.04
      };
    }
  });

  /* ============================================================
     DE HAWI A KONA
     ============================================================ */
  // 34 — el ultimo tramo en la isla
  Z.escena(53.99, 56.55, 'hawi', isla({
    desde: 0,
    objetos: function (u, t, ob) {
      trazo(ob, 'n', 1, 0x3FD0FF);
      trazo(ob, 'a', 1, 0xFFC800);
      trazo(ob, 'b', 1, 0xE03A2F);
      trazo(ob, 'c', suave(54.65, 56.4, t), 0x16A06A, 0.06);
      ficha3(ob, 'k4', camino('c').P[0], 0x16A06A, t, 54.45);
      ficha3(ob, 'k5', enLinea(camino('c'), 1), 0xFFC800, t, 56.2);
    },
    cam: function (q, t) {
      var e = suave(-0.05, 1.05, q),
        a = lerp(0.95, 0.62, e);
      return {
        p: [3.6 + Math.sin(a) * 7.6, lerp(5.6, 6.6, e), 3.7 - Math.cos(a) * 7.6],
        m: [3.7, 0.1, 3.75],
        fov: 50,
        rola: lerp(-4, 0, e),
        libre: true
      };
    }
  }));
  // 35 — la entrada a la meta, desde atras
  var LLEGA = function (o) {
    return Object.assign({
      alto: ALTOM,
      v: 3.6,
      f: 1.46,
      d: 0.35,
      x: 0,
      sudor: 0.8,
      modelo: de(CORRE, {
        fino: true
      })
    }, o);
  };
  Z.pista(56.55, 58.24, 'el muelle', {
    luz: TARDE,
    lugar: meta(-16),
    corr: LLEGA({
      z: -23.5
    }),
    desde: 1.0,
    objetos: function (u, t, ob) {
      llegada(ob, u);
    },
    cam: function (g, q, t) {
      var e = suave(-0.05, 1.05, q),
        m = mano(t, 0.02, 9);
      return {
        p: [lerp(-1.6, -0.9, e) + m[0], lerp(2.7, 0.85, e) + m[1], g[2] - lerp(4.4, 2.8, e)],
        m: [0.1, lerp(1.2, 1.55, e), g[2] + 3],
        fov: 54,
        rola: lerp(-3, 2, e)
      };
    },
    emite: function (e, to, u, t) {
      C.papelitos(e, 1 + u * 0.7, [0, 0, -4], {
        n: 200,
        radio: 4
      });
    },
    sombraR: 6
  });
  // 36 — la gente que espera
  Z.pista(58.24, 60.12, 'la gente', {
    luz: luz(TARDE, [-0.6, 0.27, -0.42]),
    lugar: meta(-12),
    corr: LLEGA({
      z: -21,
      v: 3.2,
      manoL: 'abierta'
    }),
    desde: 1.0,
    objetos: function (u, t, ob) {
      llegada(ob, u);
    },
    cara: function (t) {
      return {
        boca: 'abierta',
        abre: 0.6,
        feliz: true,
        cejas: -0.2,
        parpado: C.parpado(t, 0.2)
      };
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 1);
      return {
        p: [lerp(-1.95, -1.4, q) + m[0], 1.15 + m[1], g[2] + lerp(2.7, 2.0, suave(0, 1, q))],
        m: [lerp(0.4, 0.2, q), 1.18, g[2] - 0.3],
        fov: 52,
        foco: 2.7,
        ap: 0.006,
        rola: 2
      };
    },
    sombraR: 5
  });
  // 37 — corta la cinta
  Z.pista(60.12, 61.24, 'la cinta', {
    luz: luz(TARDE, [-0.5, 0.27, -0.6]),
    n: 1.2,
    lugar: meta(0),
    corr: LLEGA({
      z: -5.35,
      v: 3.4,
      retoca: function (p, t) {
        return C.festeja(p, t, suave(1.15, 1.45, t), {
          vel: 7
        });
      }
    }),
    tau: ritmo([[60.1, 0.98], [60.5, 1.38], [61.3, 1.92]]),
    objetos: function (u, t, ob) {
      llegada(ob, u);
      cinta(ob, u - 1.53);
    },
    cara: function () {
      return {
        boca: 'abierta',
        abre: 0.95,
        feliz: true,
        cejas: -0.2,
        alza: 0.5
      };
    },
    emite: function (e, to, u, t) {
      C.papelitos(e, (t - 60.2) * 0.9, [0, 0, 0.5], {
        n: 420,
        radio: 3.4
      });
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 2),
        e = suave(0, 1, q);
      return {
        p: [lerp(0.9, 0.35, e) + m[0], 0.92 + m[1], lerp(5.0, 4.4, e)],
        m: [0, lerp(1.35, 1.5, e), g[2]],
        fov: 47,
        foco: Math.max(2, 4.6 - g[2]),
        ap: 0.006
      };
    },
    sombraR: 4
  });
  // 38 — el abrazo
  function abraza(lado) {
    return function (u) {
      var s = lado,
        z = 1.8,
        d = lerp(0.36, 0.165, suave(0.0, 0.35, u)),
        p = C.parado(u + (s > 0 ? 0 : 1.3), {
          p: [0.02 * s, 0, z - s * d],
          rumbo: s > 0 ? 0 : 180,
          ancho: 0.15
        }),
        v = 0.03 * Math.sin(u * 9 + s);
      p.torax[0] += 9;
      p.abdomen[0] += 4;
      p.cuello[0] += 4;
      p.cabeza[0] += 2;
      p.cabeza[2] += 12;
      p.cabeza[1] += 14;
      p.torax[2] += 2 * Math.sin(u * 4);
      var F = C.esqueleto(p),
        en = function (x, y, zz) {
          return add(F.torax.o, add(add(mul(F.pelvis.X, x), [0, y, 0]), mul(F.pelvis.Z, zz)));
        },
        k = suave(0.0, 0.30, u);
      C.lleva(p, 'L', mez(en(0.42, 0.12, 0.34), en(0.195, 0.15 + v, 0.35), k), 1, {
        polo: add(mul(F.pelvis.X, 0.8), [0, -0.9, 0]),
        dedos: add(add(mul(F.pelvis.X, -0.9), mul(F.pelvis.Z, 0.27)), [0, 0.2, 0]),
        pulgar: [0, 1, 0]
      });
      C.lleva(p, 'R', mez(en(-0.44, 0.02, 0.34), en(-0.20, -0.02 - v, 0.385), k), 1, {
        polo: add(mul(F.pelvis.X, -0.8), [0, -0.9, 0]),
        dedos: add(add(mul(F.pelvis.X, 0.85), mul(F.pelvis.Z, 0.42)), [0, 0.1, 0]),
        pulgar: [0, 1, 0]
      });
      return p;
    };
  }
  Z.escena(61.24, 62.98, 'el abrazo', {
    luz: luz(TARDE, [-0.62, 0.27, -0.25]),
    lugar: meta(2),
    desde: 0.05,
    figuras: [{
      modelo: de(CORRE, {
        fino: true,
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      sudor: 0.8,
      pose: abraza(-1),
      cara: function (t) {
        return {
          boca: 'sonrisa',
          feliz: true,
          cejas: -0.5,
          parpado: 1
        };
      }
    }, {
      modelo: {
        mochila: false,
        gorra: false,
        polainas: false,
        dorsal: false,
        fino: true,
        manoL: 'abierta',
        manoR: 'abierta',
        colores: {
          camiseta: 0x3F7FA8,
          short: 0x2B2827,
          zapato: 0xF4F1EA
        }
      },
      caraId: 'amigo',
      pose: abraza(1),
      cara: function () {
        return {
          boca: 'sonrisa',
          feliz: true,
          parpado: 1,
          cejas: -0.3
        };
      }
    }],
    objetos: function (u, t, ob) {
      llegada(ob, u);
    },
    cam: function (q, t) {
      var e = suave(-0.1, 1.05, q),
        a = lerp(2.05, 1.25, e),
        m = mano(t, 0.012, 3);
      return {
        p: [Math.sin(a) * -2.35 + m[0], 1.38 + m[1], 1.8 + Math.cos(a) * -2.35],
        m: [0, 1.28, 1.8],
        fov: 46,
        foco: 2.2,
        ap: 0.008
      };
    },
    polvo: function (e, u) {
      C.papelitos(e, 1.2 + u * 0.8, [0, 0, 1.8], {
        n: 220,
        radio: 3.2
      });
    },
    sombraR: 2.4
  });
  // 39 — la hazaña
  Z.escena(62.98, 65.14, 'hazana', {
    luz: luz(TARDE, [0.55, 0.26, 0.55]),
    lugar: meta(4),
    desde: 0.2,
    figuras: [{
      modelo: de(CORRE, {
        manoL: 'puno',
        manoR: 'puno',
        fino: true
      }),
      ropa: {
        medalla: true
      },
      sudor: 0.6,
      cara: function (t) {
        return {
          boca: 'abierta',
          abre: 0.85,
          feliz: true,
          alza: 0.4
        };
      },
      pose: function (u) {
        var b = 0.07 * Math.abs(Math.sin(u * 6)),
          p = C.parado(u, {
            p: [0, 0, 2.6],
            ancho: 0.18
          });
        p.o[1] -= b;
        return C.festeja(p, u, 1, {
          vel: 6
        });
      }
    }],
    objetos: function (u, t, ob) {
      llegada(ob, u);
    },
    cam: function (q, t) {
      var e = suave(-0.1, 1.05, q),
        a = lerp(-0.75, 0.45, e),
        r = lerp(2.9, 4.0, e);
      return {
        p: [Math.sin(a) * r, lerp(0.65, 1.35, e), 2.6 + Math.cos(a) * r],
        m: [0, lerp(1.35, 1.22, e), 2.6],
        fov: 52,
        rola: lerp(-5, 0, e)
      };
    },
    polvo: function (e, u) {
      C.papelitos(e, 0.5 + u, [0, 0, 2.4], {
        n: 380,
        radio: 3.6
      });
    },
    sombraR: 3
  });

  /* ============================================================
     EL TOPE, LA LOCURA Y LA PREGUNTA
     ============================================================ */
  var habla = function (a, b, n, o) {
    Z.habla(a, b, n, Object.assign({
      luz: luz(LUZ.tarde, [0.50, 0.28, 0.62]),
      lugar: meta(6, {
        largo: [-14, 12]
      }),
      modelo: CORRE,
      objetos: function (u, t, ob) {
        llegada(ob, u);
      },
      p: [0, 0, 4.5],
      sombraR: 2.4
    }, o));
  };
  // 40 — mira el reloj: cada etapa
  habla(65.14, 67.72, 'cada etapa', {
    pose: function (p, T, v) {
      var k = suave(65.2, 65.5, T) * (1 - suave(67.45, 67.72, T) * 0),
        F,
        w = Math.sin((T - 66.4) * 12) * suave(66.45, 66.55, T) * (1 - suave(66.9, 67.0, T));
      p.cabeza[0] += 7 * k * (1 - suave(65.95, 66.2, T)) + 2 * v;
      p.cabeza[1] += 12 * k * (1 - suave(65.95, 66.2, T));
      p.torax[1] += 5;
      F = C.esqueleto(p);
      C.lleva(p, 'L', add(F.torax.o, [0.02, 0.05, 0.34]), k, {
        polo: [0.9, -0.55, 0],
        dedos: [-1, 0.12, 0.1],
        pulgar: [0, 0.4, 0.9]
      });
      F = C.esqueleto(p);
      return C.lleva(p, 'R', add(F.manoL.o, [-0.02 + 0.0 * w, 0.10 + 0.025 * w, 0.06]), k, {
        polo: [-0.9, -0.5, 0.1],
        dedos: [0.85, -0.55, -0.1],
        pulgar: [0.3, 0.5, 0.6]
      });
    },
    cara: function (T) {
      return {
        mira: T < 66.0 ? [0.1, -0.6] : [0, 0],
        alza: 0.4
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 3),
        e = suave(0, 1, q);
      return {
        p: [lerp(0.35, 0.1, e) + m[0], y + 1.42 + m[1], 4.5 + lerp(1.75, 2.05, e)],
        m: [0.02, y + 1.38, 4.5],
        fov: 45,
        foco: 1.8,
        ap: 0.009
      };
    }
  });
  // 41 — el reloj de la carrera llega a las doce horas
  Z.pista(67.72, 69.70, 'doce horas', {
    luz: luz(TARDE, [-0.5, 0.27, -0.6]),
    n: 1.2,
    lugar: meta(0),
    corr: LLEGA({
      z: -9.3,
      x: -0.55,
      v: 4.6,
      f: 1.6,
      d: 0.3,
      incl: 9
    }),
    desde: 1.0,
    objetos: function (u, t, ob) {
      llegada(ob, u);
      relojazo(ob, [0.62, 0, 0.6], 43196.2 + (t - 67.72) * 1.55, -4);
    },
    cara: ESF,
    emite: function (e, to, u, t, F) {
      C.sudor(e, u, F, 9);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.018, 4),
        e = suave(0, 1, q);
      return {
        p: [lerp(0.5, 0.28, e) + m[0], 0.95 + m[1], lerp(6.5, 5.7, e)],
        m: [lerp(0.30, 0.36, e), 1.28, 0],
        fov: 46,
        foco: 5,
        ap: 0.004
      };
    },
    sombraR: 5
  });
  // 42 — tirado en la alfombra
  Z.escena(69.70, 71.62, 'la verdad', {
    luz: luz(TARDE, [-0.42, 0.72, 0.3], {
      solK: 1.9
    }),
    lugar: meta(4),
    desde: 0,
    figuras: [{
      modelo: de(CORRE, {
        manoL: 'abierta',
        manoR: 'relajada',
        fino: true
      }),
      sudor: 1,
      cara: function (t) {
        return {
          boca: 'abierta',
          abre: 0.45 + 0.25 * Math.sin(t * 7.4),
          cejas: -0.3,
          parpado: t < 70.6 ? 0.95 : 0.25
        };
      },
      pose: function (u) {
        return C.acostado(u, {
          p: [0, 0.05, 6.2],
          rumbo: 180,
          resp: 1.15
        });
      }
    }],
    objetos: function (u, t, ob) {
      llegada(ob, u);
    },
    cam: function (q, t) {
      var e = suave(-0.1, 1.1, q),
        m = mano(t, 0.012, 3);
      return {
        p: [0.3 + m[0], lerp(3.3, 2.5, e), 5.9 + m[1]],
        m: [0.02, 0, 5.95],
        fov: 46,
        rola: lerp(238, 268, e),
        libre: true
      };
    },
    polvo: function (e, u) {
      C.papelitos(e, 2.4 + u * 0.6, [0, 0, 6], {
        n: 220,
        radio: 2.8
      });
    },
    sombraR: 2.4
  });
  // 43 — "una verdadera locura"
  habla(71.62, 73.66, 'locura de verdad', {
    pose: function (p, T, v) {
      var w = T * 11,
        k = suave(71.45, 72.0, T);
      p.brazoR = {
        flex: 38,
        abre: 40,
        codo: 112,
        adentro: 0.1,
        giro: 0,
        muneca: [0, 0]
      };
      p.cabeza[2] += 5 * Math.sin(T * 3);
      p.torax[0] += 2 * v;
      p.brazoL = {
        flex: 18,
        abre: 26,
        codo: 70 + 8 * Math.sin(T * 4),
        adentro: 0.4,
        giro: 0,
        muneca: [0, 0]
      };
      var F = C.esqueleto(p),
        c = F.cabeza;
      return C.lleva(p, 'R', add(c.o, add(add(mul(c.X, lerp(-0.42, -0.298, k)), mul(c.Y, lerp(-0.12, 0.045, k) + 0.034 * Math.sin(w))), mul(c.Z, 0.05 + 0.034 * Math.cos(w)))), 1, {
        polo: [-1, -0.55, -0.1],
        dedos: [0.92, 0.32, 0.12],
        pulgar: [-0.1, -0.25, -0.9]
      });
    },
    cara: function (T) {
      return {
        alza: 0.6,
        ojos: 1.08,
        mira: [0.15 * Math.sin(T * 5), 0.1]
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 5);
      return {
        p: [lerp(-0.4, -0.1, suave(0, 1, q)) + m[0], y + 1.5 + m[1], 4.5 + lerp(1.75, 1.35, suave(0, 1, q))],
        m: [-0.05, y + 1.53, 4.5],
        fov: 44,
        foco: 1.5,
        ap: 0.010,
        rola: 3 * Math.sin(T * 2)
      };
    }
  });
  // 44 y 45 — ¿y tu?
  habla(73.66, 75.72, 'y tu', {
    pose: function (p, T) {
      var g = suave(73.66, 73.88, T),
        k = suave(73.70, 73.95, T) + 0.10 * Math.sin(clamp((T - 73.85) / 0.3, 0, 1) * Math.PI);
      p.rumbo = lerp(-62, 0, g);
      p.torax[1] += lerp(-12, 6, g);
      p.cabeza[1] += lerp(-26, 0, g);
      p.cabeza[2] += 6 * suave(74.5, 74.9, T);
      return C.apunta(p, k, [0.10, -0.13 + 0.01 * Math.sin(T * 9), 0.50], [0.12, 0.03, 1], [0.5, 0.85, 0]);
    },
    cara: function (T) {
      return {
        alza: 0.75 * suave(73.8, 74, T),
        cejas: 0.15
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 2),
        k = suave(73.66, 74.0, T);
      return {
        p: [lerp(0.35, 0.12, k) + m[0], y + 1.22 + m[1], 4.5 + lerp(2.7, 1.78, k) - 0.14 * q],
        m: [-0.02, y + lerp(1.46, 1.56, k), 4.5],
        fov: 46,
        foco: 1.8,
        ap: 0.008,
        rola: lerp(0, -3, k)
      };
    }
  });
  Z.escena(75.72, 77.00, 'algun dia', {
    luz: luz(LUZ.tarde, [-0.30, 0.15, 0.78]),
    lugar: costa(250, {
      largo: [-14, 40]
    }),
    figuras: [rueda({
      z: 238,
      d: CARRIL,
      v: 8.5,
      cad: 1.25,
      agacha: 0.7
    }, {
      cara: conf
    })],
    desde: 0.7,
    objetos: conBici(200, 280),
    cam: function (q, t, u, Fs, to) {
      var e = suave(-0.05, 1.05, q),
        m = mano(t, 0.02, 5),
        a = junto(to, u, 0, [lerp(-1.2, -1.9, e), lerp(0.5, 1.9, e), lerp(-2.6, -4.4, e)]),
        b = junto(to, u, 0, [lerp(0.75, 1.15, e), lerp(1.25, 1.1, e), 5]);
      return {
        p: add(a, m),
        m: b,
        fov: 50,
        rola: lerp(4, 0, e)
      };
    },
    sombraR: 4
  });
  habla(77.00, 78.24, 'comentarios', {
    pose: function (p, T, v) {
      var k = suave(76.95, 77.2, T),
        b = 0.05 * Math.abs(Math.sin((T - 77.1) * 7.5)) * suave(77.1, 77.2, T);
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
        p: [0.18 + m[0], y + 1.30 + m[1], 4.5 + lerp(2.2, 1.95, q)],
        m: [0, y + 1.34, 4.5],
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
  // los nombres sobre la isla: siguen al punto del relieve
  function nombres(t, to, r, H) {
    if (to.lugar !== LISLA) return;
    var E = to.estado(t, to),
      pin = function (p, dy) {
        return C.proyectar(E.cam, add(p, [0, dy == null ? 1.02 : dy, 0]));
      };
    var pon = function (k, text, p, dx, dy, cuando, hasta, px) {
      if (t < cuando || t >= hasta) return;
      var a = pin(p),
        b = [clamp(a[0] + dx, 190, 890), Math.max(a[1] + dy, 470)];
      r.push(/*#__PURE__*/React.createElement(H.Llamada, {
        key: k,
        T: t,
        text: text,
        de: a,
        a: b,
        cuando: cuando,
        hasta: hasta,
        px: px || 46
      }));
    };
    if (to.nombre === 'bahias') {
      pon('n1', 'KAILUA', camino('n').P[0], 0, -120, 18.4, 21.12);
      pon('n2', 'KEAUHOU', enLinea(camino('n'), 1), 60, -120, 20.4, 21.12);
    }
    if (to.nombre === 'sur') {
      pon('n3', 'KEAUHOU', camino('a').P[0], 40, -120, 27.2, 28.92);
      pon('n4', 'VOLCANES', enLinea(camino('a'), 1), -70, -120, 28.55, 28.92);
    }
    if (to.nombre === 'toda la isla') {
      pon('n5', 'VOLCANES', camino('b').P[0], 0, -120, 40.05, 42.9);
      pon('n6', 'HAWI', enLinea(camino('b'), 1), 40, -120, 42.3, 42.9);
    }
    if (to.nombre === 'hawi') {
      pon('n7', 'HAWI', camino('c').P[0], 0, -120, 54.65, 56.55);
      pon('n8', 'KONA', enLinea(camino('c'), 1), 30, -120, 56.3, 56.55);
    }
  }
  Z.registrar({
    nivel: {
      '*': 0.7,
      publico: 0.2
    },
    titulo: '¿Te atreves a un Ultraman? (cine 3D)',
    etapasDe: 3,
    etapaPre: 'DÍA ',
    paso: 'paso',
    escenas: ESCENAS(),
    rotulos: [[-0.45, 2.70, '¿IRONMAN *ES LOCURA*?', 1.1], [2.86, 4.72, 'HAWÁI, *3 DÍAS*', 1.15], [4.80, 5.88, 'ULTRA*MAN*', 1.35], [5.98, 7.94, 'NADA, PEDALEA *Y CORRE*', 1.0], [10.42, 12.32, '¡*EN TRES DÍAS*!', 1.15], [61.3, 65.0, '¡*LO LOGRASTE*!', 1.2], [65.2, 67.66, 'CADA *ETAPA*', 1.15], [71.7, 73.6, 'UNA *LOCURA*', 1.25], [73.72, 76.94, '¿TE *ATREVERÍAS*?', 1.15], [77.02, null, '¡TE LEO *ABAJO*!', 1.15]],
    etapas: [[12.44, 21.08, 1, 'A NADO'], [21.16, 30.37, 1, 'EN BICI'], [30.45, 42.86, 2, 'EN BICI'], [42.94, 53.95, 3, 'A PIE'], [54.03, 61.2, 3, 'DE HAWI A KONA']],
    fichas: [[16.55, 18.08, 'EN MAR ABIERTO'], [25.76, 28.9, 'TODO EN SUBIDA', 'rojo'], [39.95, 42.82, 'LA VUELTA A MEDIA ISLA'], [44.5, 46.16, '¿UNA MARATÓN?', 'rojo'], [46.35, 48.26, '¡DOS SEGUIDAS!', 'rojo'], [56.62, 60.0, 'LA META: OLD AIRPORT PARK'], [67.8, 69.62, 'TOPE: 12 HORAS POR DÍA', 'rojo']],
    contadores: [{
      a: 515,
      cuando: 8.7,
      corre: [8.86, 9.9],
      hasta: 10.3,
      y: 480,
      px: 215
    }, {
      a: 10,
      cuando: 14.9,
      corre: [14.96, 15.5],
      hasta: 16.45,
      y: 575,
      px: 215
    }, {
      a: 145,
      cuando: 21.9,
      corre: [22.0, 23.1],
      hasta: 24.3,
      y: 1210,
      px: 215
    }, {
      a: 276,
      cuando: 35.5,
      corre: [35.6, 37.2],
      hasta: 38.0,
      y: 1210,
      px: 230
    }, {
      a: 84.4,
      dec: 1,
      cuando: 50.2,
      corre: [50.3, 51.6],
      hasta: 52.12,
      y: 1210,
      px: 200
    }],
    claves: {
      ultraman: 'amarillo',
      locura: 'rojo',
      ascenso: 'rojo',
      hazaña: 'verde',
      doce: 'rojo'
    },
    capas: nombres,
    suena: [['ola', 0.0, 0.7], ['golpe', 0.05, 0.6], ['whoosh', 1.02, 0.6], ['rueda', 1.05, 1], ['whoosh', 1.5, 0.8], ['whoosh', 2.1, 0.4], ['whoosh', 3.1, 0.5], ['golpe', 4.76, 0.8], ['whoosh', 5.9, 0.3], ['rueda', 6.62, 0.8], ['whoosh', 7.95, 0.4], ['golpe', 9.9, 0.45], ['ola', 10.4, 0.6], ['ola', 12.4, 0.4], ['whoosh', 13.5, 0.3], ['madera', 13.82, 0.6], ['brazada', 14.42, 1.6], ['ola', 14.45, 0.9], ['ola', 15.2, 0.5], ['ola', 16.5, 0.35], ['pop', 18.4, 0.5], ['pop', 20.4, 0.5], ['whoosh', 21.1, 0.4], ['rueda', 21.15, 1], ['rueda', 22.5, 0.7], ['whoosh', 24.4, 0.5], ['rueda', 24.45, 1], ['pop', 28.68, 0.5], ['golpe', 28.94, 0.5], ['whoosh', 30.4, 0.4], ['rueda', 30.9, 0.7], ['rueda', 32.25, 0.9], ['rueda', 34.05, 0.5], ['golpe', 37.2, 0.5], ['rueda', 35.55, 0.9], ['rueda', 36.9, 0.9], ['rueda', 38.1, 0.7], ['whoosh', 39.85, 0.4], ['pop', 42.4, 0.5], ['whoosh', 42.88, 0.4], ['pop', 44.75, 0.4], ['whoosh', 47.1, 0.6], ['golpe', 51.6, 0.5], ['whoosh', 53.95, 0.4], ['pop', 54.65, 0.5], ['pop', 56.4, 0.5], ['publico', 56.6, 0.5], ['publico', 58.3, 0.8], ['campana', 60.42, 0.35], ['publico', 60.3, 0.9], ['publico', 62.0, 0.5], ['publico', 63.6, 0.6], ['whoosh', 65.1, 0.4], ['whoosh', 67.7, 0.4], ['publico', 67.8, 0.3], ['golpe', 69.72, 0.5], ['whoosh', 71.6, 0.3], ['whoosh', 73.68, 0.5], ['rueda', 75.75, 0.8]].concat([0.75, 2.4, 14.9, 26.0, 26.7, 43.3, 48.6, 49.6, 52.3, 53.1, 57.0, 69.9, 70.7, 71.3].map(function (t, i) {
      return ['jadeo', t, i > 10 ? 1 : 0.7];
    })).concat([[3.2, 0.5], [8.0, 0.5], [10.4, 0.6], [18.1, 0.4], [27.1, 0.5], [29.0, 0.8], [38.0, 0.7], [39.9, 0.5], [50.2, 0.6], [54.0, 0.5]].map(function (q) {
      return ['viento', q[0], q[1]];
    }))
  });
  function ESCENAS() {
    return [{
      nombre: 'gancho',
      dur: 5.92,
      vo: 'Si pensabas que el Ironman era una locura, entonces tienes que conocer el Ultraman.'
    }, {
      nombre: 'que-es',
      dur: 6.46,
      vo: 'Es una carrera multideportiva de tres días y 515 kilómetros de distancia en total.'
    }, {
      nombre: 'nado',
      dur: 8.74,
      vo: 'La primera es de natación, nadando 10 kilómetros en el océano desde la bahía de Kailua hasta la bahía de Keauhou.'
    }, {
      nombre: 'bici-1',
      dur: 9.29,
      vo: 'Luego vienen 145 kilómetros en bicicleta. Un ascenso continuo desde el sur de la isla hasta el Parque Nacional de los Volcanes.'
    }, {
      nombre: 'bici-2',
      dur: 12.49,
      vo: 'En el segundo día vuelves a coger la bicicleta y esta vez son, escucha bien, 276 kilómetros pedaleando en bicicleta, atravesando toda la isla de Hawái.'
    }, {
      nombre: 'doble',
      dur: 11.09,
      vo: 'En el tercer y último día no haces una maratón. ¡Haces dos maratones de manera continua! 84,4 kilómetros en total.'
    }, {
      nombre: 'kona',
      dur: 11.15,
      vo: 'Comienzas en Hawi y terminas en el muelle de Kailua-Kona. Allí te espera toda la gente para felicitarte y abrazarte por semejante hazaña que acabas de conseguir.'
    }, {
      nombre: 'tope',
      dur: 4.56,
      vo: 'Cabe resaltar que cada etapa debe completarse en doce horas o menos.'
    }, {
      nombre: 'locura',
      dur: 3.96,
      vo: 'La verdad, esto sí es una verdadera locura.'
    }, {
      nombre: 'pregunta',
      dur: 4.58,
      vo: 'Y tú, ¿estás tan loco para hacer un Ultraman algún día? Te leo en los comentarios.'
    }];
  }
})(window);
