/* GENERADO por compilar.js desde everest.jsx — no editar a mano. */
/* ============================================================
   MONTE EVEREST (diciembre de 2026) — id: everest-3d
   La subida por la cara sur, en el estilo cine (cine-tomas.jsx), con la voz de Victor recortada de 2:32 a 1:40
   (se sacaron frases enteras: las alturas que la pantalla muestra en el contador y lo que se repetia; nada se acelero).
   Escenarios: Lukla, el puente colgante, Namche Bazaar, el campo base, la cascada de hielo de Khumbu, el Valle del Silencio,
   la pared del Lhotse, el Collado Sur, la arista de noche y la cumbre. Son versiones propias, no mapas exactos.
   Datos: campo base 5.364 m, Balcon cerca de 8.400, cumbre sur cerca de 8.750, cumbre 8.849 m (Nepal y China, 2020).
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
    fbm = C.fbm;

  /* ---------------- la ropa ---------------- */
  var de = function (b, o) {
    return Object.assign({}, b, o);
  };
  var ALTA = {
    plumas: 0xFFC800,
    gorra: false,
    mochila: true,
    manoL: 'puno',
    manoR: 'puno',
    capucha: true,
    gafas: 'ojos',
    mascara: true,
    colores: {
      pantalon: 0x2B2827,
      guantes: 0x17181B,
      bota: 0xE03A2F,
      arnes: 0xD9362B,
      mochila: 0xD9362B,
      tapa: 0x2B2827,
      bolsillo: 0xB02A20,
      rollo: 0x3F7FA8,
      borde: 0x17181B
    }
  };
  var NOCHE = de(ALTA, {
    gafas: false,
    lampara: true
  });
  var HIELO = de(ALTA, {
    capucha: false,
    gafas: false,
    mascara: false,
    casco: 'alpino',
    lampara: true
  });
  var SOL_ = de(ALTA, {
    capucha: false,
    mascara: false,
    lana: true,
    gafas: false
  });
  var CARA = de(ALTA, {
    gafas: 'frente',
    mascara: false,
    fino: true
  });
  var TREK = {
    plumas: 0xFFC800,
    arnes: false,
    crampones: false,
    gorra: false,
    lana: true,
    mochila: true,
    manoL: 'puno',
    manoR: 'puno',
    colores: {
      pantalon: 0x3A3F55,
      guantes: 0x17181B,
      bota: 0x7A4A2C,
      mochila: 0xD9362B,
      tapa: 0x2B2827,
      bolsillo: 0xB02A20,
      rollo: 0x3F7FA8
    }
  };
  var TONOS = [[0xD9362B, 0x17181B, 0xFFC800], [0x3F7FA8, 0x17181B, 0xE07A2B], [0xE07A2B, 0x2B3550, 0x3F7FA8]];
  var otros = function (b) {
    return TONOS.map(function (c) {
      return de(b, {
        plumas: c[0],
        lejos: true,
        colores: {
          pantalon: c[1],
          guantes: 0x17181B,
          bota: c[2],
          arnes: 0xF4F1EA,
          mochila: 0x2B2827,
          tapa: c[2],
          bolsillo: 0x3A3533,
          rollo: c[0],
          borde: 0x17181B,
          casco: c[2],
          lana: c[2],
          vuelta: 0xF4F1EA
        }
      });
    });
  };
  var OA = otros(ALTA),
    ON = otros(NOCHE),
    OH = otros(HIELO),
    OT = otros(TREK);
  var Z = C.taller('everest-3d', {
    tor: ALTA,
    otros: OA,
    baja: {}
  });
  var luz = function (l, sol, mas) {
    return Object.assign({}, l, sol ? {
      sol: sol
    } : {}, mas || {});
  };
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
  var LEJOS = {
      linea: 0,
      sombra: false
    },
    FINA = {
      linea: 0.0010
    };

  /* ---------------- las luces ---------------- */
  var AIRE = {
    solC: 0xFFF3E0,
    solK: 1.55,
    amb: 0x86A8E0,
    ambK: 0.50,
    hor: 0xBCD2F0,
    horK: 0.42,
    reb: 0xC8D8F0,
    rebK: 0.40,
    niebla: 0xBCD0EA,
    nieblaSol: 0xF4F0EA,
    dens: 0.0010,
    blando: 0.012,
    cielo: {
      alto: 0x1E4E96,
      medio: 0x5E96D2,
      bajo: 0xC4DCF0,
      halo: 0xFFF4DC,
      haloK: 0.8,
      nubes: 0.25,
      nube: 0xFFFFFF,
      tam: 1.3
    }
  };
  var DIA = luz(AIRE, [-0.55, 0.50, 0.45]);
  var VALLEL = luz(AIRE, [-0.55, 0.50, 0.45], {
    solC: 0xFFE8C4,
    solK: 1.75,
    reb: 0xB8A888,
    dens: 0.0018,
    cielo: Object.assign({}, AIRE.cielo, {
      alto: 0x3478C2,
      medio: 0x84B4DE,
      nubes: 0.55
    })
  });
  var ALBA = luz(LUZ.amanecer, [0.55, 0.13, 0.62], {
    solC: 0xFFB890,
    solK: 1.55,
    amb: 0x7E98DA,
    ambK: 0.46,
    reb: 0xA8A4CC,
    hor: 0xE8B0A0,
    niebla: 0xD8B4BC,
    dens: 0.0012,
    cielo: Object.assign({}, LUZ.amanecer.cielo, {
      alto: 0x34569E,
      medio: 0xC49CB0,
      nubes: 0.35
    })
  });
  var AZUL = luz(LUZ.noche, [0.50, 0.34, 0.30], {
    solC: 0xB4C6FF,
    solK: 0.93,
    amb: 0x4A66A8,
    ambK: 0.44,
    hor: 0x6A7CB4,
    horK: 0.58,
    reb: 0x5468A0,
    rebK: 0.57,
    niebla: 0x3A4C7C,
    nieblaSol: 0xC08A7C,
    nieblaSolK: 1.0,
    dens: 0.0042,
    cielo: {
      alto: 0x101E48,
      medio: 0x3A4C84,
      bajo: 0xD08A74,
      halo: 0xE8A07A,
      haloK: 0.7,
      nubes: 0.2,
      nube: 0x7A7AA0,
      tam: 1.6,
      disco: 0xF4F1E6,
      discoK: 0,
      estrellas: 0.6
    }
  });
  var NEGRA = luz(LUZ.noche, [0.45, 0.50, -0.45], {
    solC: 0xB4CAFF,
    solK: 0.83,
    amb: 0x34508E,
    ambK: 0.57,
    hor: 0x3A4E86,
    horK: 0.51,
    reb: 0x3A4C80,
    rebK: 0.53,
    dens: 0.0020,
    niebla: 0x16223F
  });
  var GRISL = luz(AIRE, [-0.45, 0.45, 0.50], {
    solC: 0xE8ECF4,
    solK: 0.85,
    amb: 0x9FB2CC,
    ambK: 0.60,
    hor: 0xC8D4E2,
    horK: 0.50,
    niebla: 0xC4D0DE,
    dens: 0.016,
    cielo: {
      alto: 0x8CA4C2,
      medio: 0xB4C6DA,
      bajo: 0xD4DEE8,
      halo: 0xF4F4F0,
      haloK: 0.5,
      nubes: 0.9,
      nube: 0xE4EAF2,
      tam: 2
    }
  });
  var frontal = function (F, k, al) {
    return {
      p: C.pegado(F, 'cabeza', [0, 1.78, 0.30]),
      alcance: al || 11,
      color: 0xFFF2D0,
      k: 2.6 * (k || 1),
      dir: norma(add(F.cabeza.Z, mul(F.cabeza.Y, -0.28))),
      cono: 0.80
    };
  };

  /* ============================================================
     LOS LUGARES
     ============================================================ */
  var NIEVE = {
    arena: 0xF2F6FC,
    arena2: 0xDDE7F5,
    colRoca: 0x3E3A42,
    colRoca2: 0x6E6468,
    ondas: 0.16,
    vuela: 0.25
  };
  function lug(V, pos, o) {
    var k = V.id + pos + JSON.stringify(o || {});
    return _c[k] || (_c[k] = Object.assign({
      alto: V.alto,
      centro: [V.eje ? V.eje(pos) : 0, pos],
      rumbo: 0,
      largo: [-14, 22],
      ancho: [-11, 11],
      paso: 0.30,
      lejos: 700
    }, V.piso, o || {}));
  }

  // la arista de la cumbre: un filo angosto con el vacio a los dos lados; la cumbre esta en z = 60
  var SER = function (z) {
    return 1.3 * Math.sin(z / 8.5) * suave(60, 48, z) + 0.5 * Math.sin(z / 3.7 + 1) * suave(60, 50, z);
  };
  var PF = [[-200, -70], [-20, -9], [0, 0], [14, 6.0], [26, 9.6], [36, 15.6], [48, 20.0], [56, 23.0], [59, 23.7], [61.5, 23.75], [64, 23.2], [80, 15], [300, -120]];
  function perfilA(z) {
    var a = curva(PF, z - 0.8),
      b = curva(PF, z + 0.8),
      c = curva(PF, z);
    return (a + b + 2 * c) / 4;
  }
  function altoA(x, z) {
    var d = x - SER(z),
      w = 0.55 + 0.75 * suave(56, 60, z) * suave(66, 62, z),
      a = Math.max(0, Math.abs(d) - w),
      y = perfilA(z),
      n = fbm(x / 5 + 9, z / 5, 4) - 0.5;
    y -= (d > 0 ? 1.30 : 0.92) * a * a / (a + 1.1);
    y += n * (0.10 + 3.6 * suave(1, 12, a));
    return Math.max(y, -260 + 30 * fbm(x / 60, z / 60, 3));
  }
  var ARISTA = {
    id: 'ar',
    alto: altoA,
    eje: SER,
    piso: de(NIEVE, {
      propia: true,
      roca: function (x, z, y, ny) {
        var a = Math.abs(x - SER(z));
        return suave(0.80, 0.62, ny + 0.35 * (fbm(x / 3, z / 3 + 4, 3) - 0.5)) * suave(1.2, 3.0, a);
      }
    })
  };
  function techo(ob, noche) {
    // lo que se ve desde arriba: las cumbres vecinas asoman del mar de nubes
    pone(ob, 'techo', function () {
      return C.cordillera({
        r0: 300,
        r1: 950,
        base: -330,
        alto: 190,
        sem: 4,
        n: 300,
        k: 40,
        nieve: 0.62,
        picos: [[28, 520, 330, 210], [-40, 600, 300, 260], [118, 480, 265, 200], [-130, 560, 290, 230], [178, 620, 270, 240], [70, 700, 280, 220], [-82, 720, 250, 220]]
      });
    }, LEJOS);
    pone(ob, 'mar' + (noche ? 'n' : ''), function () {
      return C.nubes({
        y: -150,
        n: 260,
        x: [-820, 820],
        z: [-820, 820],
        r: [40, 110],
        sem: 3,
        ey: 0.26,
        tonos: noche ? [0x5A6A9A, 0x34406A] : [0xFFFFFF, 0xC8D6EC]
      });
    }, LEJOS);
  }
  var CUMBRE = [SER(60), altoA(SER(60), 60), 60];
  function banderitas(ob, u, f) {
    // las banderas de oracion de la cumbre
    var p = CUMBRE,
      m = [p[0] - 0.75, altoA(p[0] - 0.75, 60.9) + 1.15, 60.9];
    pone(ob, 'mastil', function () {
      var g = new C.Malla();
      g.tubo([[m[0], m[1] - 1.9, m[2]], [m[0], m[1] + 0.05, m[2]]], 0.022, C.colorL(0xC9CED4), 3, 8);
      return g.geo();
    }, FINA);
    [[-1.9, 59.3], [-1.6, 62.4], [0.55, 62.6]].forEach(function (q, i) {
      var e = [p[0] + q[0], altoA(p[0] + q[0], q[1]) + 0.05, q[1]];
      ob.push({
        id: 'or' + i,
        geo: C.oracion(m, e, u, {
          n: 7,
          cae: 0.06,
          sem: i * 2,
          fuerza: f == null ? 1 : f,
          alto: 0.20,
          ancho: 0.17
        }),
        linea: 0.0007
      });
    });
  }

  // el camino del valle: la ladera a la izquierda (+x), el rio abajo a la derecha
  var SEN = function (z) {
    return 2.2 * Math.sin(z / 17);
  };
  function altoV(x, z) {
    var d = x - SEN(z),
      a = Math.abs(d) - 0.9,
      y = 1.4 * Math.sin(z / 30) + 0.02 * z,
      n = fbm(x / 9 + 2, z / 9, 4) - 0.5;
    if (a > 0) y += d > 0 ? 0.62 * a * a / (a + 2) + n * 3 * suave(0, 6, a) : -0.70 * a * a / (a + 2.5) + n * 3 * suave(0, 8, a);
    return clamp(y, -46 + 3 * n, 130);
  }
  var VALLE = {
    id: 'va',
    alto: altoV,
    eje: SEN,
    piso: {
      arena: 0x9A8650,
      arena2: 0xB49E68,
      colRoca: 0x6E665E,
      colRoca2: 0x948A7E,
      ondas: 0.1,
      vuela: 0,
      piedra: 0.7,
      roca: function (x, z, y, ny) {
        return suave(0.80, 0.66, ny + 0.3 * (fbm(x / 4, z / 4, 3) - 0.5));
      }
    }
  };
  function cordV(ob) {
    pone(ob, 'v-cord', function () {
      return C.cordillera({
        r0: 210,
        r1: 860,
        base: -30,
        alto: 150,
        sem: 7,
        nieve: 0.50,
        picos: [[-12, 560, 430, 210, 1.2], [22, 640, 360, 240], [-48, 600, 330, 230], [70, 520, 260, 220], [150, 600, 300, 260], [-120, 560, 290, 240]]
      });
    }, LEJOS);
  }
  function verdes(ob) {
    cordV(ob);
    pone(ob, 'v-matas', function () {
      var L = [];
      for (var i = 0; i < 240; i++) {
        var z = lerp(-20, 90, azar(i * 2.1)),
          l = azar(i * 3.3) < 0.5 ? -1 : 1,
          x = SEN(z) + l * (1.5 + 12 * Math.pow(azar(i * 5.1), 1.4));
        L.push([x, z, 0.20 + 0.28 * azar(i * 7.7), i]);
      }
      return C.matorral(L, altoV, {
        n: 18,
        tonos: [0x7A7A3A, 0x96803C, 0x5E6E38, 0xA85A34]
      });
    }, {
      linea: 0,
      sombra: true
    });
    pone(ob, 'v-pied', function () {
      var L = [];
      for (var i = 0; i < 150; i++) {
        var z = lerp(-20, 90, azar(i * 4.3)),
          l = azar(i * 1.3) < 0.5 ? -1 : 1;
        L.push([SEN(z) + l * (1.25 + 9 * Math.pow(azar(i * 2.9), 2)), z, 0.10 + 0.5 * Math.pow(azar(i * 6.1), 3), i]);
      }
      return C.piedras(L, altoV);
    }, {
      linea: 0.0012
    });
  }

  // el puente colgante, sobre el rio
  var PU = C.puente({
    z0: -34,
    z1: 34,
    y: 0,
    cae: 2.3
  });
  function altoP(x, z) {
    var a = Math.abs(z),
      n = fbm(x / 12 + 5, z / 12, 4) - 0.5,
      y = a < 34.2 ? -0.05 : 0;
    if (a < 34) y = -58 * suave(34, 9, a) - 0.4;else y = (a - 34) * 0.10 * suave(34, 44, a) + 0.45 * Math.max(0, a - 48);
    y += n * 9 * suave(2, 9, Math.max(34 - a, (Math.abs(x) - 3) * (a > 34 ? 1 : 0)));
    return y + 0.30 * Math.max(0, Math.abs(x) - 60);
  }
  var PUENTE = {
    id: 'pu',
    alto: altoP,
    piso: de(VALLE.piso, {
      arena: 0x5E7A3C,
      arena2: 0x88904E
    })
  };
  var enPu = function (x, z) {
    return Math.abs(z) < 34 ? PU.Y(z) : altoP(x, z);
  };
  function cruce(ob, u) {
    pone(ob, 'puente', PU.geo, FINA);
    cordV(ob);
    pone(ob, 'p-pinos', function () {
      var L = [];
      for (var i = 0; i < 330; i++) {
        var l = azar(i * 1.9) < 0.5 ? -1 : 1,
          z = l * lerp(20, 95, azar(i * 2.7)),
          x = lerp(-85, 85, azar(i * 3.9));
        if (Math.abs(x) < 4 && Math.abs(z) > 30) continue;
        L.push([x, z, 5 + 7 * azar(i * 4.1), i]);
      }
      return C.bosque(L, altoP);
    }, {
      linea: 0.0009
    });
    pone(ob, 'p-rio', function () {
      var m = new C.Malla(),
        a = C.colorL(0x9FD6DE),
        b = C.colorL(0xF4FAFA);
      for (var i = 0; i < 60; i++) {
        var x0 = -150 + i * 5,
          x1 = x0 + 5.05,
          w = 5;
        for (var j = 0; j < 6; j++) {
          var z0 = -w + j * w / 3,
            z1 = z0 + w / 3;
          var c = C.mezclaL(a, b, suave(0.45, 0.62, fbm(i * 0.9, j * 1.7, 3)));
          C.caraPlana(m, [[x0, -57.2, z0], [x1, -57.2, z0], [x1, -57.2, z1], [x0, -57.2, z1]], c, 3, 1, [0, 1, 0]);
        }
      }
      return m.geo();
    }, LEJOS);
    [-1, 1].forEach(function (l) {
      for (var i = 0; i < 4; i++) {
        var a = -26 + i * 13,
          y = function (z) {
            return PU.Y(z) + 1.12;
          };
        ob.push({
          id: 'po' + l + i,
          geo: C.oracion([l * 0.74, y(a), a], [l * 0.74, y(a + 13), a + 13], u + i, {
            n: 26,
            cae: 0.05,
            sem: i + l,
            fuerza: 1,
            alto: 0.34,
            ancho: 0.30
          }),
          linea: 0.0007
        });
      }
    });
  }

  // Namche Bazaar: un anfiteatro de casas; se abre hacia -z
  function altoN(x, z) {
    var r = Math.sqrt(x * x + z * z * 1.1),
      a = Math.atan2(x, z),
      ab = suave(2.75, 1.9, Math.abs(a)),
      h = Math.max(0, r - 24),
      y = 0.52 * h * ab,
      es = 3.0,
      k = Math.floor(y / es),
      f = y / es - k;
    y = lerp(y, (k + suave(0.55, 1, f)) * es, 0.82 * suave(0, 3, h) * suave(120, 90, r));
    return y - 0.5 * Math.max(0, -z - 26) * suave(1.8, 2.7, Math.abs(a)) + 2.2 * (fbm(x / 14, z / 14, 3) - 0.5) * suave(20, 60, r) + 0.45 * Math.max(0, r - 105) * ab;
  }
  var NAMCHE = {
    id: 'na',
    alto: altoN,
    piso: de(VALLE.piso, {
      arena: 0x8C8A4C,
      arena2: 0xA8985C,
      piedra: 0.4
    })
  };
  function casas(ob) {
    cordV(ob);
    pone(ob, 'n-casas', function () {
      var L = [],
        i,
        k = 0;
      for (var f = 0; f < 9; f++) {
        var r = 29 + f * 6.6,
          n = 7 + f * 2;
        for (i = 0; i < n; i++) {
          var a = lerp(-108, 108, (i + 0.5) / n) + 5 * (azar(k * 3.1) - 0.5);
          if (azar(k * 5.3) < 0.14) {
            k++;
            continue;
          }
          L.push([Math.sin(a * G2R) * r, Math.cos(a * G2R) * r / 1.05, a + 180, k++]);
        }
      }
      return C.puebloSherpa(L, altoN);
    }, {
      linea: 0.0009
    });
    pone(ob, 'n-pinos', function () {
      var L = [];
      for (var i = 0; i < 260; i++) {
        var a = lerp(-120, 120, azar(i * 2.3)) * G2R,
          r = lerp(92, 150, azar(i * 3.7));
        L.push([Math.sin(a) * r, Math.cos(a) * r, 5 + 6 * azar(i * 1.7), i]);
      }
      return C.bosque(L, altoN);
    }, {
      linea: 0.0008
    });
  }

  // Lukla: la pista cuesta arriba, colgada del barranco
  function altoL(x, z) {
    var n = fbm(x / 16 + 1, z / 16, 4) - 0.5,
      y = z < 0 ? -1.15 * -z : 0.117 * Math.min(z, 95) + 0.9 * Math.max(0, z - 100);
    var d = Math.max(0, Math.abs(x) - 11);
    y += (x > 0 ? 0.55 : -0.16) * d * suave(0, 8, d) + n * 7 * suave(2, 16, Math.max(d, -z));
    return Math.max(y, -240 + 20 * n);
  }
  var LUKLA = {
    id: 'lu',
    alto: altoL,
    piso: de(VALLE.piso, {
      arena: 0x6E7A40,
      arena2: 0x96904E
    })
  };
  function pista(ob) {
    cordV(ob);
    pone(ob, 'l-pista', function () {
      var L = [{
        geo: C.cinta(altoL, [[0, 0.8], [0, 92]], 17, 0x4A4A4E, {
          paso: 1,
          y: 0.05
        }),
        color: 0x4A4A4E
      }];
      for (var i = 0; i < 9; i++) L.push({
        geo: C.cinta(altoL, [[0, 14 + i * 8], [0, 18 + i * 8]], 0.5, 0xF4F1EA, {
          paso: 1,
          y: 0.09
        }),
        color: 0xF4F1EA
      });
      for (i = -4; i <= 4; i++) if (i) L.push({
        geo: C.cinta(altoL, [[i * 1.6, 2.4], [i * 1.6, 9]], 0.75, 0xF4F1EA, {
          paso: 1,
          y: 0.09
        }),
        color: 0xF4F1EA
      });
      [-1, 1].forEach(function (l) {
        L.push({
          geo: C.cinta(altoL, [[l * 8, 1], [l * 8, 92]], 0.28, 0xF4F1EA, {
            paso: 1,
            y: 0.09
          }),
          color: 0xF4F1EA
        });
      });
      return C.juntar(L);
    }, LEJOS);
    pone(ob, 'l-casas', function () {
      var L = [];
      for (var i = 0; i < 26; i++) {
        var l = i % 3 ? 1 : -1,
          z = lerp(34, 112, azar(i * 2.9)),
          x = l * (17 + 22 * azar(i * 4.7));
        L.push([x, z, l > 0 ? -90 : 90, i + 50]);
      }
      return C.puebloSherpa(L, altoL);
    }, {
      linea: 0.0009
    });
    pone(ob, 'l-pinos', function () {
      var L = [];
      for (var i = 0; i < 240; i++) {
        var l = azar(i * 1.3) < 0.6 ? 1 : -1,
          z = lerp(-60, 150, azar(i * 3.1)),
          x = l * (20 + 80 * azar(i * 2.1));
        L.push([x, z, 5 + 6 * azar(i * 5.1), i]);
      }
      return C.bosque(L, altoL);
    }, {
      linea: 0.0008
    });
  }

  // el campo base: la morrena gris con hielo, las carpas y la cascada de hielo al fondo
  function altoB(x, z) {
    return 1.0 * (fbm(x / 7 + 3, z / 7, 4) - 0.5) * suave(1.2, 5, Math.abs(x)) + 0.16 * (fbm(x * 1.1, z * 1.1, 3) - 0.5) + 0.02 * z + 0.05 * Math.max(0, Math.abs(x) - 26) * 6 * suave(26, 60, Math.abs(x));
  }
  var CAMPO = {
    id: 'cb',
    alto: altoB,
    piso: {
      arena: 0x8E8A88,
      arena2: 0xC9CED6,
      colRoca: 0x5E5A5C,
      colRoca2: 0x8A8688,
      ondas: 0.0,
      vuela: 0,
      piedra: 1.0
    }
  };
  var CARPAS = [[2.9, 4.5, -70, 0], [-3.1, 7.5, 60, 1], [3.6, 10.5, -100, 2], [-3.4, 13.5, 100, 0], [3.2, 17, -60, 1], [-4.0, 20, 70, 2], [7.4, 7.6, -80, 2], [-7.6, 11, 85, 0], [7.8, 14.6, -95, 0], [-8.2, 17.6, 60, 1], [4.0, 24, -80, 0], [-3.6, 27, 100, 2], [8.2, 21.5, -70, 1], [-8.4, 25, 90, 0], [5.0, 31, -90, 2], [-6.0, 33, 90, 1], [0.8, 38, 180, 0], [11.5, 28, -80, 0], [-12, 31, 80, 2]];
  var TC = [0xFFC800, 0xE07A2B, 0x3F7FA8];
  function carpas(ob, L, alto, pre, k) {
    L.forEach(function (q, i) {
      var c = q[3];
      ob.push({
        id: pre + i,
        geo: una('carpa' + c, function () {
          return C.carpa({
            color: TC[c],
            falda: [0xE07A2B, 0xD9362B, 0xF4F1EA][c]
          });
        }),
        M: C.Mt([q[0], alto(q[0], q[1]) - 0.06, q[1]], q[2], k || 1),
        linea: 0.0012
      });
    });
  }
  function cordB(ob) {
    pone(ob, 'b-cord', function () {
      return C.cordillera({
        r0: 190,
        r1: 900,
        base: -8,
        alto: 130,
        sem: 11,
        nieve: 0.60,
        banda: 330,
        picos: [[4, 620, 430, 300, 1.2], [38, 420, 330, 210], [-34, 440, 310, 210], [80, 380, 230, 190], [-88, 380, 240, 190], [150, 520, 260, 240], [-150, 520, 280, 240]]
      });
    }, LEJOS);
  }
  function campamento(ob, u) {
    cordB(ob);
    carpas(ob, CARPAS, altoB, 'cp');
    pone(ob, 'b-pied', function () {
      var L = [];
      for (var i = 0; i < 330; i++) {
        var x = lerp(-17, 17, azar(i * 3.3)),
          z = lerp(-10, 44, azar(i * 2.1)),
          t = 0.07 + 0.34 * Math.pow(azar(i * 6.1), 3);
        if (Math.abs(x) < 1.0 + t) continue;
        L.push([x, z, t, i]);
      }
      return C.piedras(L, altoB);
    }, {
      linea: 0.0012
    });
    pone(ob, 'b-hielo', function () {
      var L = [];
      for (var i = 0; i < 90; i++) {
        var a = lerp(-50, 50, azar(i * 2.7)),
          z = lerp(46, 120, Math.pow(azar(i * 1.9), 0.8));
        L.push([a * (z / 60), z, 1.6 + 2.4 * azar(i * 3.1), 3 + 8 * azar(i * 5.3) * (z / 80), 1.6 + 2.2 * azar(i * 7.1), i]);
      }
      return C.seracs(L, altoB);
    }, {
      linea: 0.0011
    });
    pone(ob, 'b-mojon', function () {
      var m = C.monton([1.75, altoB(1.75, 12.6) - 0.1, 12.6], 0.75, 1.0);
      return m;
    }, {
      linea: 0.0012
    });
    var t0 = [1.75, altoB(1.75, 12.6) + 2.9, 12.6];
    pone(ob, 'b-palo', function () {
      var g = new C.Malla();
      g.tubo([[t0[0], t0[1] - 2.6, t0[2]], [t0[0], t0[1] + 0.1, t0[2]]], 0.03, C.colorL(0x96683C), 0, 8);
      return g.geo();
    }, FINA);
    [[-6.5, 16.5], [6.4, 20], [-5.5, 3.5], [7.5, 3.2]].forEach(function (q, i) {
      ob.push({
        id: 'bo' + i,
        geo: C.oracion(t0, [q[0], altoB(q[0], q[1]) + 0.35, q[1]], u, {
          n: 22,
          cae: 0.16,
          sem: i * 3,
          fuerza: 0.8,
          alto: 0.25,
          ancho: 0.22
        }),
        linea: 0.0007
      });
    });
  }

  // la cascada de hielo: grietas a lo ancho, seracs a los lados y un sendero que serpentea
  var CUL = function (z) {
    return 1.9 * Math.sin(z / 6.2) + 0.7 * Math.sin(z / 2.9 + 2);
  };
  var GRIETAS = [[9.0, 0.85, 0.16], [21.0, 1.75, -0.10], [33.5, 0.95, 0.12], [47, 1.3, -0.14]];
  function altoH(x, z) {
    var y = 0.15 * z,
      n = fbm(x / 6 + 7, z / 6, 4) - 0.5,
      d = Math.abs(x - CUL(z));
    y += n * 2.6 * suave(0.9, 6, d) + 0.10 * Math.max(0, d - 3);
    for (var i = 0; i < GRIETAS.length; i++) {
      var g = GRIETAS[i],
        e = Math.abs(z - g[0] - g[2] * x - 0.35 * Math.sin(x * 0.9 + i)) - g[1] * (0.85 + 0.25 * Math.sin(x * 0.45 + i * 2));
      y -= 15 * suave(0.10, -0.24, e) * suave(16, 9, Math.abs(x));
    }
    return y;
  }
  var KHUMBU = {
    id: 'kh',
    alto: altoH,
    eje: function () {
      return 0;
    },
    piso: de(NIEVE, {
      colRoca: 0x2F78B4,
      colRoca2: 0x9CD2EE,
      vuela: 0.1,
      roca: function (x, z, y, ny) {
        return suave(0.72, 0.45, ny);
      }
    })
  };
  var enSen = function (x, z) {
    for (var i = 0; i < GRIETAS.length; i++) {
      var g = GRIETAS[i],
        c = g[0] + g[2] * x;
      if (Math.abs(z - c) < 2.4) return lerp(altoH(x, c - 2.6), altoH(x, c + 2.6), clamp((z - c + 2.6) / 5.2, 0, 1));
    }
    return altoH(x, z);
  };
  function cascada(ob, u) {
    pone(ob, 'h-cord', function () {
      return C.cordillera({
        r0: 120,
        r1: 700,
        base: 0,
        alto: 120,
        sem: 15,
        nieve: 0.66,
        picos: [[60, 340, 330, 220], [-62, 340, 350, 220], [6, 560, 330, 250], [180, 560, 300, 260], [-120, 480, 260, 220], [120, 480, 250, 220]]
      });
    }, LEJOS);
    pone(ob, 'h-seracs', function () {
      var L = [];
      for (var i = 0; i < 210; i++) {
        var z = lerp(-22, 95, azar(i * 2.3)),
          l = azar(i * 3.7) < 0.5 ? -1 : 1,
          q = azar(i * 5.9),
          w = 0.55 + 1.9 * Math.pow(azar(i * 7.3), 1.3),
          x = CUL(z) + l * (1.05 + w * 1.45 + 34 * Math.pow(q, 1.6)),
          ok = true;
        GRIETAS.forEach(function (g) {
          if (Math.abs(z - g[0] - g[2] * x) < g[1] + w * 1.25 && Math.abs(x) < 15) ok = false;
        });
        if (!ok) continue;
        L.push([x, z, w, 1.5 + w * (1.4 + 2.6 * azar(i * 8.1)), w * (0.7 + 0.5 * azar(i * 9.7)), i]);
      }
      return C.seracs(L, altoH);
    }, {
      linea: 0.0013
    });
  }
  var ESC = function () {
    var g = GRIETAS[1],
      x = CUL(g[0]),
      c = g[0] + g[2] * x;
    return {
      x: x,
      a: [x, altoH(x, c - 2.7) + 0.06, c - 2.7],
      b: [x, altoH(x, c + 2.7) + 0.06, c + 2.7]
    };
  }();
  // la escalera va de labio a labio de la grieta; Tor pisa los peldanos (el suelo de esas tomas es la escalera, no la nieve)
  var LARG = ESC.b[2] - ESC.a[2],
    PEL = 0.30 * LARG / Math.hypot(LARG, ESC.b[1] - ESC.a[1]); // cada cuanto hay un peldano, medido en z
  var enEsc = function (x, z) {
    var k = (z - ESC.a[2]) / LARG,
      y = lerp(ESC.a[1], ESC.b[1], clamp(k, 0, 1)) + 0.036;
    return lerp(y, enSen(ESC.x, z), suave(ESC.a[2] + 0.05, ESC.a[2] - 0.35, z) + suave(ESC.b[2] - 0.05, ESC.b[2] + 0.35, z));
  };
  // las dos cuerdas de pasamanos, a la altura de la mano, atadas a cuatro estacas clavadas en la nieve
  var PASA = 0.50,
    pasamano = function (l, z) {
      var z0 = ESC.a[2] - 0.75,
        z1 = ESC.b[2] + 0.75,
        k = clamp((z - z0) / (z1 - z0), 0, 1);
      return [ESC.x + l * PASA, lerp(ESC.a[1], ESC.b[1], (z - ESC.a[2]) / LARG) + 0.98 - 0.10 * Math.sin(Math.PI * k), z];
    };
  // el paso cae en un peldano: dos peldanos por paso; z es donde arranca (peldano n) y v la velocidad
  var CRUZA = function (n, v) {
    return {
      x: ESC.x,
      z: ESC.a[2] + PEL * (n + 0.5) - 0.045 + C.CAMINA.adelanta * -1,
      v: v,
      f: v / (4 * PEL),
      fase: 0.33,
      ancho: 0.085,
      talon: 3,
      despega: 22,
      alza: 0.10,
      hunde: 0,
      incl: 6,
      ruta: null,
      retoca: function (p, t, A) {
        C.agarrado(p, t, A, {
          manos: 'dos',
          d: 0.66,
          adel: 0.26,
          alza: 0.03,
          linea: pasamano,
          polo: function (l) {
            return [l * 0.9, -0.35, -0.45];
          },
          dedos: function (l) {
            return [l * 0.55, -0.75, 0.2];
          }
        });
        p.cabeza[0] += 7;
        return p;
      }
    };
  };
  function escalon(ob) {
    pone(ob, 'h-esc', function () {
      return C.escalera(ESC.a, ESC.b, {
        paso: 0.30
      });
    }, {
      linea: 0.0012
    });
    [-1, 1].forEach(function (l) {
      pone(ob, 'h-pasa' + l, function () {
        var L = [],
          z0 = ESC.a[2] - 0.75,
          z1 = ESC.b[2] + 0.75;
        for (var i = 0; i <= 16; i++) L.push(pasamano(l, lerp(z0, z1, i / 16)));
        return C.soga(L, 0.011, l > 0 ? 0xD9362B : 0x3F7FA8);
      }, FINA);
    });
    pone(ob, 'h-estacas', function () {
      var g = new C.Malla();
      [-1, 1].forEach(function (l) {
        [[ESC.a[2] - 0.75, -1], [ESC.b[2] + 0.75, 1]].forEach(function (q) {
          var p = pasamano(l, q[0]),
            y = altoH(p[0], q[0]);
          g.tubo([[p[0], y - 0.5, q[0] - q[1] * 0.10], [p[0], p[1] + 0.07, q[0] + q[1] * 0.04]], 0.020, C.colorL(0xC9CED4), 3, 8);
        });
      });
      return g.geo();
    }, FINA);
  }

  // el Valle del Silencio: una U blanca enorme
  function altoW(x, z) {
    var a = Math.max(0, Math.abs(x) - 26);
    return 0.035 * z + 0.010 * a * a * suave(200, 40, a) + 1.0 * (fbm(x / 26 + 4, z / 26, 3) - 0.5) + 0.05 * (fbm(x / 2, z / 2, 2) - 0.5);
  }
  var CWM = {
    id: 'cw',
    alto: altoW,
    piso: de(NIEVE, {
      ondas: 0.2
    })
  };
  function silencio(ob) {
    pone(ob, 'w-cord', function () {
      return C.cordillera({
        r0: 95,
        r1: 760,
        base: -4,
        alto: 80,
        sem: 21,
        nieve: 0.68,
        picos: [[2, 640, 400, 330, 0.8], [46, 380, 330, 230, 1.2], [-44, 400, 380, 240, 1.2], [84, 300, 260, 190], [-84, 310, 300, 200], [140, 420, 260, 220], [-140, 420, 270, 220]]
      });
    }, LEJOS);
  }
  var CAMP1 = [[3.0, 5.5, -105, 0], [-3.4, 8.0, 95, 1], [3.8, 10.5, -80, 1], [-3.2, 13.5, 100, 0], [4.2, 16, -95, 2], [-4.6, 19, 80, 2]];

  // la pared del Lhotse: hielo azul muy empinado
  var PENL = 0.80;
  function altoS(x, z) {
    return PENL * z + 1.7 * (fbm(x / 10 + 2, z / 14, 4) - 0.5) * suave(0.8, 5, Math.abs(x)) + 0.10 * (fbm(x * 0.9, z * 0.9, 3) - 0.5);
  }
  var PARED = {
    id: 'pa',
    alto: altoS,
    piso: de(NIEVE, {
      arena: 0xDCEBF8,
      arena2: 0x9CC8E6,
      colRoca: 0x4E92C4,
      colRoca2: 0xBFE2F4,
      ondas: 0.15,
      vuela: 0.3,
      roca: function (x, z) {
        return 0.75 * suave(0.50, 0.62, fbm(x / 5 + 11, z / 7, 4)) * suave(0.3, 1.6, Math.abs(x));
      }
    })
  };
  function pared(ob) {
    pone(ob, 'p-cord', function () {
      return C.cordillera({
        r0: 280,
        r1: 900,
        base: -190,
        alto: 180,
        sem: 25,
        nieve: 0.62,
        picos: [[180, 620, 330, 260], [140, 560, 300, 230], [-140, 600, 320, 250], [92, 520, 330, 240], [-92, 540, 350, 240]]
      });
    }, LEJOS);
    pone(ob, 's-bloq', function () {
      var L = [];
      for (var i = 0; i < 46; i++) {
        var z = lerp(-20, 70, azar(i * 2.7)),
          l = azar(i * 1.7) < 0.5 ? -1 : 1,
          w = 0.4 + 1.1 * azar(i * 4.3);
        L.push([l * (3.2 + w + 22 * azar(i * 3.1)), z, w, 0.8 + 1.8 * azar(i * 5.1), w, i]);
      }
      return C.seracs(L, altoS);
    }, {
      linea: 0.0012
    });
  }
  var LINEA = function (alto, x, h) {
    return function (l, z) {
      return [x(z), alto(x(z), z) + h, z];
    };
  };
  function fija(ob, id, alto, x, z0, z1, h, color) {
    pone(ob, id, function () {
      var L = [],
        m = new C.Malla();
      for (var z = z0; z <= z1; z += 0.6) L.push([x(z), alto(x(z), z) + h, z]);
      m.tubo(L, 0.011, C.colorL(color || 0xD9362B), 2, 6);
      for (z = z0; z <= z1; z += 9) m.tubo([[x(z), alto(x(z), z) - 0.3, z], [x(z), alto(x(z), z) + h + 0.02, z]], 0.016, C.colorL(0xC9CED4), 3, 6);
      return m.geo();
    }, FINA);
  }

  // el Collado Sur: piedra y nieve barridas por el viento
  function altoC(x, z) {
    return 0.8 * (fbm(x / 12 + 8, z / 12, 4) - 0.5) * suave(1, 6, Math.abs(x)) + 0.12 * (fbm(x, z, 3) - 0.5) + 0.012 * z - 1.0 * Math.max(0, Math.abs(x) - 32) * suave(32, 44, Math.abs(x));
  }
  var COLLADO = {
    id: 'co',
    alto: altoC,
    piso: de(NIEVE, {
      arena: 0xE6EDF6,
      arena2: 0x9A969A,
      piedra: 0.9,
      vuela: 0.6,
      ondas: 0.3
    })
  };
  function collado(ob) {
    pone(ob, 'c-cord', function () {
      return C.cordillera({
        r0: 70,
        r1: 760,
        base: -160,
        alto: 170,
        sem: 31,
        nieve: 0.52,
        banda: 110,
        desde: -180,
        hasta: 180,
        picos: [[-6, 330, 400, 260, 1.1], [172, 380, 330, 230], [100, 640, 250, 220], [-98, 620, 260, 230]]
      });
    }, LEJOS);
    pone(ob, 'c-nub', function () {
      return C.nubes({
        y: -120,
        n: 170,
        x: [-820, 820],
        z: [-820, 820],
        r: [40, 100],
        sem: 8,
        ey: 0.26
      });
    }, LEJOS);
    pone(ob, 'c-pied', function () {
      var L = [];
      for (var i = 0; i < 260; i++) {
        var x = lerp(-16, 16, azar(i * 3.1)),
          z = lerp(-14, 34, azar(i * 2.3)),
          t = 0.06 + 0.36 * Math.pow(azar(i * 5.1), 3);
        if (Math.abs(x) < 0.9 + t) continue;
        L.push([x, z, t, i]);
      }
      return C.piedras(L, altoC);
    }, {
      linea: 0.0012
    });
    carpas(ob, TCO, altoC, 'tc', 0.95);
  }
  var TCO = [[2.7, 4.6, -112, 0], [-3.0, 7.4, 100, 1], [3.6, 10.4, -90, 1], [-3.8, 14, 85, 0], [2.8, 17.6, -100, 2]];

  /* ============================================================
     LAS CARAS Y LOS MOVIMIENTOS
     ============================================================ */
  var ESF = function (t) {
    return {
      boca: 'dientes',
      cejas: 0.9,
      parpado: Math.max(0.25, C.parpado(t, 0.5))
    };
  };
  var SERIO = function (t) {
    return {
      boca: 'seria',
      cejas: 0.5,
      parpado: C.parpado(t, 0.3)
    };
  };
  var FELIZ = function (t) {
    return {
      boca: 'abierta',
      abre: 0.85,
      feliz: true,
      alza: 0.5
    };
  };
  var SONRIE = function (t) {
    return {
      boca: 'sonrisa',
      cejas: -0.1,
      alza: 0.4,
      parpado: C.parpado(t, 0.3)
    };
  };
  var LENTO = {
    base: C.CAMINA,
    v: 0.62,
    f: 0.62,
    d: 0.66,
    incl: 9,
    alza: 0.15,
    cansa: 0.55,
    brazo: 10,
    codo: 34,
    ancho: 0.10
  };
  var PASEO = {
    base: C.CAMINA,
    v: 1.15,
    f: 0.84,
    d: 0.61,
    incl: 5,
    alza: 0.13,
    brazo: 18,
    codo: 50,
    ancho: 0.09
  };
  // la mano que va por la cuerda fija (derecha) y el piolet de baston (izquierda)
  var XR = -0.42,
    XL = 0.36;
  function conCuerda(V, x0, h, o) {
    o = o || {};
    return function (p, t, A) {
      var al = A.suelo || V.alto;
      if (o.cuerda !== false) C.agarrado(p, t, A, {
        manos: 'R',
        d: 0.60,
        adel: 0.34,
        alza: 0.03,
        polo: function (l) {
          return [l * 0.9, 0.05, -0.50];
        },
        dedos: function (l) {
          return o.pared ? [l * 0.90, -0.10, 0.45] : [l * 0.40, -0.80, 0.25];
        },
        linea: function (l, z) {
          return [x0(z) + XR, al(x0(z) + XR, z) + h, z];
        }
      });
      if (o.piolet !== false) C.agarrado(p, t, A, {
        manos: 'L',
        d: 0.64,
        adel: 0.26,
        alza: 0.13,
        polo: function (l) {
          return [l * 0.9, -0.30, -0.50];
        },
        linea: function (l, z) {
          return [x0(z) + XL, al(x0(z) + XL, z) + 0.665, z];
        }
      });
      if (o.mira) {
        p.cabeza[0] += o.mira;
      }
      return p;
    };
  }
  // el piolet como baston: la cabeza en el puno, el mango derecho al suelo
  function baston(ob, id, F, S, color) {
    var h = F['mano' + S],
      s = S === 'L' ? 1 : -1,
      q = sub(sub(h.o, mul(h.Y, 0.080)), mul(h.X, s * 0.030)),
      Zz = norma([h.Z[0], 0, h.Z[2]]),
      Y = norma([0.04 * s, 1, 0.05]),
      X = norma(cruz(Y, Zz));
    ob.push({
      id: id,
      geo: una('piolet' + (color || ''), function () {
        return C.piolet({
          mango: color
        });
      }),
      M: C.Me(q, X, Y, cruz(X, Y)),
      linea: 0.0010
    });
  }
  function empunado(ob, id, F, S, color, giro) {
    var h = F['mano' + S],
      s = S === 'L' ? 1 : -1,
      q = sub(sub(h.o, mul(h.Y, 0.080)), mul(h.X, s * 0.030)),
      Y = h.Z,
      Zz = mul(h.Y, -1),
      X = cruz(Y, Zz);
    ob.push({
      id: id,
      geo: una('piolet' + (color || ''), function () {
        return C.piolet({
          mango: color
        });
      }),
      M: C.Me(add(q, mul(Y, 0.46)), X, Y, Zz),
      linea: 0.0010
    });
  }
  function quien(V, al, c, br) {
    var r = Object.assign({}, LENTO, {
        viento: [1.0, 0, 0.3],
        modelo: ALTA,
        alto: al
      }, c),
      e = V.eje,
      z0 = r.z,
      x = r.x || 0;
    if (e && c.ruta === undefined) r.ruta = function (s) {
      return [e(z0 + s) + x, z0 + s];
    };
    if (br !== false && !c.retoca) r.retoca = conCuerda(V, function (z) {
      return (e ? e(z) : 0) + x;
    }, 0.86, br || {
      cuerda: false
    });
    return r;
  }
  // alguien que camina en un lugar V con la camara en sus ejes: p y m son [desde, hasta] respecto de donde pisa
  function anda(a, b, n, V, c, o) {
    var al = o.camino || V.alto;
    Z.pista(a, b, n, Object.assign({
      lugar: lug(V, o.pos == null ? c.z + 1 : o.pos, o.lug),
      desde: 0.8,
      sombraR: 2.6
    }, o, {
      corr: quien(V, al, c, o.brazos),
      otros: (o.otros || []).map(function (q) {
        return Object.assign(quien(V, al, q, q.brazos || o.brazos), {
          modelo: q.modelo || OA[q.n || 0]
        });
      }),
      objetos: function (u, t, ob, F, to, q, ac) {
        if (o.objetos) o.objetos(ob, u, t, F, to, q, ac);
      },
      cam: o.cam || function (g, q, t, F, to, u) {
        var e = o.lineal ? q : suave(-0.05, 1.05, q),
          m = mano(t, o.pulso == null ? 0.014 : o.pulso, o.sem || 3),
          z = g[2],
          x = g[0],
          w = o.quieta != null ? [V.eje ? V.eje(o.quieta) : 0, al(V.eje ? V.eje(o.quieta) : 0, o.quieta), o.quieta] : [x, al(x, z), z],
          f = [x, al(x, z), z],
          P = mez(o.p[0], o.p[1], e),
          M = mez(o.m[0], o.m[1], e),
          fo = o.fov || [50, 50],
          ro = o.rola || [0, 0];
        return {
          p: add(add(w, P), m),
          m: add(o.mira === false ? w : f, M),
          fov: lerp(fo[0], fo[1], e),
          foco: o.foco,
          ap: o.ap == null ? 0.004 : o.ap,
          rola: lerp(ro[0], ro[1], e),
          libre: o.libre
        };
      }
    }));
  }
  function fotoLibre(a, b, n, V, pos, o) {
    // toma sin nadie, o con figuras propias; la camara en el mundo
    Z.escena(a, b, n, Object.assign({
      lugar: lug(V, pos, o.lug),
      figuras: [],
      tau: function (t) {
        return t;
      },
      sombra: function () {
        var c = o.som || [0, V.alto(0, pos), pos, 9];
        return c;
      }
    }, o, {
      objetos: function (u, t, ob, Fs, to, q, ac) {
        o.objetos(ob, u, t, Fs, to, q, ac);
      },
      cam: typeof o.cam === 'function' ? o.cam : function (q, t) {
        var e = o.lineal ? q : suave(-0.05, 1.05, q),
          m = mano(t, o.pulso == null ? 0.02 : o.pulso, 4),
          fo = o.fov || [50, 50],
          ro = o.rola || [0, 0];
        return {
          p: add(mez(o.p[0], o.p[1], e), m),
          m: mez(o.m[0], o.m[1], e),
          fov: lerp(fo[0], fo[1], e),
          ap: o.ap == null ? 0.002 : o.ap,
          foco: o.foco,
          rola: lerp(ro[0], ro[1], e),
          libre: o.libre !== false
        };
      }
    }));
  }
  var recta = function () {
    return 0;
  };
  var hum = function (V, k, mas) {
    return function (e, to, u, t, F) {
      var g = F.pelvis.o,
        c = [g[0], 0, g[2]];
      C.ventisca(e, u, c, V.alto, {
        n: Math.round(150 * k),
        radio: 6,
        alfa: 0.12
      });
      C.nevada(e, u, [g[0], V.alto(g[0], g[2]) - 0.4, g[2]], {
        n: Math.round(170 * k),
        radio: 5,
        h: 4,
        viento: [5.5, 1.2]
      });
      if (mas) mas(e, to, u, t, F);
    };
  };
  var vaho = function (e, to, u, t, F) {
    C.aliento(e, u, F, {
      f: 0.75,
      k: 1.1
    });
  };

  /* ============================================================
     EL GANCHO
     ============================================================ */
  // 1 — en el filo de la cumbre, con el vacio a los dos lados
  anda(0, 1.55, 'filo', ARISTA, {
    z: 43,
    v: 0.72,
    f: 0.70
  }, {
    luz: luz(DIA, [-0.62, 0.42, 0.30]),
    lug: {
      largo: [-20, 26],
      paso: 0.28
    },
    desde: 0.6,
    objetos: function (ob, u, t, F) {
      techo(ob);
      banderitas(ob, u);
      baston(ob, 'pio', F, 'L');
    },
    emite: hum(ARISTA, 1),
    p: [[-3.0, 1.2, 3.0], [-5.6, 4.2, -2.6]],
    m: [[0, 1.15, 0], [0.3, 0.7, 2]],
    fov: [48, 62],
    rola: [-6, 4],
    ap: 0.003,
    libre: true,
    sombraR: 4
  });
  // 2 — trepa por el hielo azul: las manos y los piolets, a un palmo del lente
  var trepa = function (G, m, o) {
    var g = C.gateador(Object.assign({
      suelo: altoS,
      v: 0.34,
      f: 0.62,
      d: 0.66,
      alto: 0.62,
      tronco: 4,
      adel: 0.66,
      atras: -0.24,
      alzaM: 0.20,
      anchoM: 0.30
    }, G));
    return Object.assign({
      G: g,
      modelo: m || HIELO,
      pose: function (u) {
        return C.gatea(u, g);
      },
      cara: ESF
    }, o || {});
  };
  function picos_(ob, id, F, G, u, color) {
    // un piolet en cada mano, clavado en la pared mientras la mano apoya
    [['L', 1], ['R', -1]].forEach(function (q) {
      var h = F['mano' + q[0]],
        N = norma([0, 1, -PENL]),
        S = norma([0, PENL, 1]),
        p0 = sub(h.o, mul(h.Y, 0.080)),
        Zz = norma(add(mul(N, -0.75), mul(S, 0.65))),
        Y = norma(add(mul(S, 0.75), mul(N, 0.65))),
        X = cruz(Y, Zz);
      ob.push({
        id: id + q[0],
        geo: una('piolet' + (color || ''), function () {
          return C.piolet({
            mango: color
          });
        }),
        M: C.Me(add(p0, mul(Y, 0.26)), X, Y, Zz),
        linea: 0.0010
      });
    });
  }
  Z.escena(1.55, 2.95, 'hielo', {
    luz: luz(DIA, [-0.55, 0.55, -0.35]),
    lugar: lug(PARED, 10, {
      paso: 0.22
    }),
    desde: 0.4,
    n: 1.2,
    sombraR: 2.4,
    figuras: [trepa({
      z: 9.4
    }, de(HIELO, {
      fino: true
    }))],
    objetos: function (u, t, ob, Fs, to) {
      pared(ob);
      picos_(ob, 'pi', Fs[0], null, u);
    },
    polvo: function (e, u, t, Fs) {
      C.aliento(e, u, Fs[0], {
        f: 1.1,
        k: 1.2
      });
      C.nevada(e, u, [Fs[0].pelvis.o[0], Fs[0].pelvis.o[1] - 1, Fs[0].pelvis.o[2]], {
        n: 130,
        radio: 3,
        h: 3.4
      });
    },
    cam: function (q, t, u, Fs) {
      var g = Fs[0].cabeza.o,
        e = suave(-0.05, 1.05, q),
        m = mano(t, 0.016, 3);
      return {
        p: add(add(g, mez([1.25, 0.55, 1.35], [0.62, 0.95, 1.30], e)), m),
        m: add(g, [0, -0.10, 0.05]),
        fov: lerp(52, 47, e),
        ap: 0.007,
        rola: lerp(9, -4, e)
      };
    }
  });
  // 3 — la montaña: la camara vuela hacia la piramide y su plumero de nieve
  fotoLibre(2.95, 3.88, 'everest', CWM, 0, {
    luz: luz(DIA, [-0.62, 0.50, -0.55]),
    lug: {
      paso: 1.2,
      largo: [-40, 60],
      ancho: [-40, 40]
    },
    objetos: function (ob) {
      gigante(ob);
    },
    polvo: function (e, u) {
      C.plumero(e, u, PICO, {
        largo: 190,
        r: 26,
        dir: [1, 0.12, 0.05],
        n: 60,
        alfa: 0.26
      });
    },
    p: [[-46, 150, -60], [-18, 176, 60]],
    m: [[0, 232, 520], [10, 292, 520]],
    fov: [54, 44],
    rola: [8, 0],
    lineal: true
  });
  // 4 — se lo dice al lente, en el campo base
  var enCara = function (F) {
    return F;
  };
  function habla(a, b, n, V, p, o) {
    Z.habla(a, b, n, Object.assign({
      modelo: CARA,
      ancho: 0.16,
      luz: DIA,
      lugar: lug(V, p[2], o.lug),
      p: p,
      sombraR: 3
    }, o));
  }
  habla(3.88, 4.8, 'mira', CAMPO, [0, 0, 2.2], {
    vuelta: 180,
    luz: luz(DIA, [-0.50, 0.48, -0.42], {
      reb: 0xD8D0C8,
      rebK: 0.6
    }),
    objetos: function (u, t, ob) {
      campamento(ob, u);
    },
    polvo: function (e, u, t, Fs) {
      C.aliento(e, u, Fs[0], {
        f: 0.7
      });
    },
    pose: function (p, T, v) {
      var k = suave(3.80, 4.06, T);
      p.rumbo = 180;
      p.torax[1] += 4;
      p.cabeza[0] += 3 * v;
      return C.apunta(p, k, [-0.06, -0.10 + 0.012 * Math.sin(T * 9), -0.50], [0.05, 0.02, -1], [-0.5, 0.85, 0], [0.8, -0.6, 0.1]);
    },
    cara: function () {
      return {
        alza: 0.5
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 2);
      return {
        p: [lerp(-0.55, -0.20, q) + m[0], y + 1.36 + m[1], 2.2 - lerp(2.45, 1.90, q)],
        m: [0.02, y + 1.50, 2.2],
        fov: 46,
        foco: 2.0,
        ap: 0.008,
        rola: lerp(-4, 2, q)
      };
    }
  });
  var PICO = [12, 404, 640];
  function gigante(ob) {
    pone(ob, 'g-cord', function () {
      return C.cordillera({
        r0: 210,
        r1: 1000,
        base: -30,
        alto: 150,
        sem: 5,
        n: 420,
        k: 70,
        nieve: 0.52,
        banda: 335,
        desde: -75,
        hasta: 75,
        picos: [[1, 640, 440, 370, 1.0], [32, 560, 330, 250, 1.2], [-31, 560, 350, 250, 1.2], [58, 480, 270, 240], [-58, 480, 280, 240], [14, 800, 330, 260]]
      });
    }, LEJOS);
    pone(ob, 'g-nub', function () {
      return C.nubes({
        y: 96,
        n: 170,
        x: [-460, 460],
        z: [120, 560],
        r: [34, 84],
        sem: 6,
        ey: 0.30
      });
    }, LEJOS);
  }

  /* ============================================================
     ANTES DE SUBIR: permiso, entrenamiento, visa, rescate y la avioneta
     ============================================================ */
  // 5 — con la mochila puesta, mira la montaña desde el valle
  anda(4.8, 6.4, 'preparacion', VALLE, de(PASEO, {
    z: 8,
    modelo: TREK
  }), {
    luz: VALLEL,
    desde: 0.6,
    objetos: function (ob) {
      verdes(ob);
    },
    brazos: false,
    p: [[1.9, 0.7, 3.6], [1.2, 1.5, 3.0]],
    m: [[0, 1.05, 0], [0, 1.20, 0]],
    fov: [50, 46],
    rola: [5, -2],
    cara: SONRIE
  });
  // 6 — el permiso y el sello; 8 — la visa
  var MESA = {
    alto: function () {
      return 0;
    },
    centro: [0, 0],
    largo: [-3, 3],
    ancho: [-3, 3],
    paso: 0.4,
    lejos: 60,
    propia: false,
    arena: 0x8A5C38,
    arena2: 0xA87448,
    ondas: 0,
    vuela: 0
  };
  var PLATO = luz(AIRE, [-0.45, 0.75, -0.35], {
    solC: 0xFFE2B4,
    reb: 0xC8A078,
    dens: 0.004
  });
  function hoja(ob, id, S, p, ry) {
    var M = C.Mr(p, -90, ry, 0);
    ob.push({
      id: id,
      geo: S.geo,
      M: M,
      cartel: S.cartel,
      cartelA: S.cartelA,
      linea: 0.0012
    });
  }
  function papel(id, L, w, h, o) {
    return C.senal(id, L, w, h, Object.assign({
      postes: 0,
      y: -h / 2,
      fondo: '#FBF8F1',
      borde: '#14110F',
      marco: 0
    }, o || {}));
  }
  function selloG() {
    var m = new C.Malla(),
      n = C.colorL(0x2B2827),
      r = C.colorL(0xD9362B);
    m.tubo([[0, 0.10, 0], [0, 0.22, 0], [0, 0.34, 0], [0, 0.44, 0]], function (u) {
      return u < 0.6 ? 0.045 : 0.045 + 0.05 * Math.sin((u - 0.6) / 0.4 * 3.0);
    }, r, 12, 18);
    m.viga([-0.24, 0.05, 0], [0.24, 0.05, 0], 0.13, 0.05, n, 0);
    return m.geo();
  }
  function sellando(ob, t, tg, p) {
    var d = t - tg,
      y = d < 0 ? 1.1 * Math.pow(clamp(-d / 0.30, 0, 1), 1.6) : 0.9 * suave(0.16, 0.55, d);
    ob.push({
      id: 'sello',
      geo: una('sello', selloG),
      M: C.Mr([p[0] + 0.5 * suave(0.2, 0.6, d), p[1] + y, p[2]], 0, 8, 0),
      linea: 0.0012
    });
  }
  function documento(a, b, n, tg, S1, S2, ps, o) {
    fotoLibre(a, b, n, {
      id: 'mesa',
      alto: MESA.alto,
      piso: MESA
    }, 0, Object.assign({
      luz: PLATO,
      lugar: MESA,
      som: [0, 0, 0, 2.2],
      pulso: 0.006,
      objetos: function (ob, u, t) {
        hoja(ob, n + 'h', S1(), [0, 0.02, 0], 180);
        if (t >= tg) hoja(ob, n + 's', S2(), [ps[0], 0.042, ps[2]], 170);
        sellando(ob, t, tg, [ps[0], 0.045, ps[2]]);
        ob.push({
          id: 'pio',
          geo: una('piolet', function () {
            return C.piolet({});
          }),
          M: C.Mr([-1.02, 0.06, -0.5], 90, 200, 0),
          linea: 0.0012
        });
        if (o.mas) o.mas(ob, t);
      }
    }, o));
  }
  documento(6.40, 8.40, 'permiso', 7.62, function () {
    return papel('perm', [['PERMISO', 0.13, '#14110F', '', 0.17], ['MONTE EVEREST', 0.075, '#D9362B', '', 0.31], ['8.849 m', 0.075, '#14110F', '700 ', 0.42], ['Nombre: TOR', 0.055, '#14110F', '600 ', 0.55]], 1.3, 1.7);
  }, function () {
    return papel('apro', [['APROBADO', 0.42, '#14905F', '', 0.52]], 0.62, 0.22, {
      borde: '#14905F'
    });
  }, [0, 0, -0.38], {
    p: [[0.3, 1.5, -2.6], [0.1, 2.0, -1.9]],
    m: [[0, 0.05, -0.1], [0, 0.05, 0.05]],
    fov: [46, 46],
    rola: [-6, 0],
    ap: 0.006
  });
  // 7 — el entrenamiento: sube corriendo la cuesta
  Z.pista(8.4, 9.63, 'entreno', {
    luz: luz(VALLEL, [0.60, 0.42, 0.45]),
    lugar: lug(VALLE, 30),
    desde: 0.8,
    sombraR: 2.6,
    corr: {
      alto: altoV,
      v: 3.0,
      f: 1.42,
      z: 26,
      ruta: function (s) {
        return [SEN(26 + s), 26 + s];
      },
      modelo: {
        mochila: true,
        gorra: true,
        manoL: 'puno',
        manoR: 'puno'
      }
    },
    cara: ESF,
    objetos: function (u, t, ob) {
      verdes(ob);
    },
    pol: {
      k: 0.6
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 5),
        y = altoV(g[0], g[2]);
      return {
        p: [g[0] - 1.9 + m[0], y + lerp(0.45, 0.9, q) + m[1], g[2] + lerp(3.4, 2.4, q)],
        m: [g[0], y + 1.12, g[2]],
        fov: 52,
        ap: 0.004,
        rola: lerp(-7, 3, q)
      };
    }
  });
  documento(9.63, 10.55, 'visa', 10.02, function () {
    return papel('visa', [['VISA', 0.24, '#14110F', '', 0.22], ['NEPAL', 0.15, '#3F7FA8', '', 0.45], ['TOR', 0.10, '#14110F', '700 ', 0.62]], 1.1, 1.3, {
      borde: '#3F7FA8'
    });
  }, function () {
    return papel('vale', [['SÍ', 0.80, '#D9362B', '', 0.52]], 0.34, 0.24, {
      borde: '#D9362B'
    });
  }, [0.12, 0, -0.41], {
    p: [[-0.5, 1.7, -1.7], [-0.2, 1.5, -1.5]],
    m: [[0, 0.03, 0], [0.05, 0.03, 0.1]],
    fov: [44, 42],
    rola: [7, 2],
    ap: 0.006
  });
  // 9 — el helicoptero de rescate
  fotoLibre(10.8167, 12.1667, 'rescate', CWM, 0, {
    luz: luz(DIA, [-0.60, 0.50, -0.45]),
    lug: {
      paso: 1,
      largo: [-20, 50],
      ancho: [-30, 30]
    },
    som: [0, 9, 14, 9],
    objetos: function (ob, u, t) {
      silencio(ob);
      var q = (t - 10.8167) / 1.35;
      C.ponHeli(ob, 'heli', C.Mr([lerp(7, -3.5, q), lerp(9, 8.2, q), lerp(24, 12, q)], 9, 205, lerp(-14, 5, q)), t);
    },
    p: [[-1.5, 5.6, -1], [-2.2, 5.9, 0]],
    m: [[3.0, 8.8, 16], [-2.4, 8.2, 12]],
    fov: [54, 54],
    rola: [-5, 3],
    lineal: true,
    polvo: function (e, u) {
      C.nevada(e, u, [-2, 5.5, 6], {
        n: 200,
        radio: 7,
        h: 6,
        viento: [-7, -3]
      });
    }
  });
  // 10 — la avioneta entra a la pista de Lukla, colgada del barranco
  function vuelo(q) {
    var z = curva([[0, -46], [0.42, 6], [0.7, 27], [1, 40]], q),
      y = altoL(0, 1 + Math.log(1 + Math.exp((z - 1) * 0.7)) / 0.7) + 1.80 + 9 * Math.pow(clamp((6 - z) / 52, 0, 1), 1.3);
    return {
      p: [0, y, z],
      rx: lerp(-3, -6.7, suave(-10, 12, z))
    };
  }
  fotoLibre(12.1667, 14.1567, 'lukla', LUKLA, 20, {
    luz: luz(VALLEL, [0.55, 0.50, 0.40]),
    lug: {
      paso: 0.9,
      largo: [-60, 90],
      ancho: [-40, 40]
    },
    som: [0, altoL(0, 14), 14, 14],
    objetos: function (ob, u, t) {
      pista(ob);
      var v = vuelo((t - 12.1667) / 1.94);
      C.ponAvion(ob, 'av', C.Mr(v.p, v.rx, 0, 0), t);
    },
    polvo: function (e, u, t) {
      var q = (t - 12.1667) / 1.94,
        d = q - 0.42;
      if (d > 0 && d < 0.4) for (var i = 0; i < 24; i++) e((i % 2 ? 1.4 : -1.4) + (azar(i) - 0.5) * 2 * d, altoL(0, 6) + 0.3 + 3 * d * azar(i + 9), 6 - 3 * azar(i + 4) + 6 * d, 0.3 + 2.4 * d, i, 1.5, 0, azar(i) * 9, 0.85, 0.85, 0.85, 0.3 * (1 - d / 0.4));
    },
    cam: function (q, t) {
      var v = vuelo(q),
        m = mano(t, 0.05, 4);
      return {
        p: [lerp(9, 7.4, q) + m[0], altoL(9, 34) + lerp(4.4, 2.4, q) + m[1], lerp(37, 52, suave(0.3, 1, q))],
        m: [v.p[0], v.p[1] + 0.3, v.p[2]],
        fov: lerp(34, 50, suave(0.1, 0.9, q)),
        ap: 0.001,
        rola: lerp(5, -2, q),
        libre: true
      };
    }
  });

  /* ============================================================
     ETAPA 2: el trekking al campo base
     ============================================================ */
  // 11 — el camino con los yaks
  anda(14.1567, 16.3667, 'trekking', VALLE, de(PASEO, {
    z: 44,
    modelo: TREK
  }), {
    luz: luz(VALLEL, [0.55, 0.46, 0.55]),
    lug: {
      largo: [-16, 34]
    },
    desde: 0.5,
    brazos: false,
    cara: SONRIE,
    objetos: function (ob, u, t) {
      verdes(ob);
      [-3.2, -6.4].forEach(function (d, i) {
        var z = 44 + d + 1.15 * u,
          w = altoV;
        C.yak(ob, 'yk' + i, u, {
          x: SEN(z),
          z: z - 1.15 * u,
          v: 1.15,
          f: 1.05,
          sem: i + (i ? 1 : 0),
          rumbo: 0
        }, function (x, zz) {
          return w(SEN(zz), zz);
        });
      });
    },
    p: [[-2.2, 1.0, 4.6], [-2.8, 1.9, 3.6]],
    m: [[0, 0.95, -0.6], [0.2, 1.05, -1.0]],
    fov: [52, 54],
    rola: [-3, 3],
    sombraR: 5
  });
  // 12 — la camara sube y aparece el campo base entero
  fotoLibre(16.3667, 18.8667, 'campo base', CAMPO, 10, {
    luz: luz(DIA, [-0.60, 0.48, -0.42], {
      reb: 0xD8D0C8
    }),
    lug: {
      largo: [-16, 40],
      ancho: [-18, 18]
    },
    som: [0, 0.5, 12, 13],
    figuras: gente([[-1.6, 6.0, 40], [1.4, 15.0, 200], [-1.0, 21, 120]]),
    objetos: function (ob, u) {
      campamento(ob, u);
    },
    p: [[-0.9, 0.55, -3.2], [0.3, 6.6, -8.5]],
    m: [[0.2, 1.5, 10], [0.4, 5.6, 22]],
    fov: [54, 60],
    rola: [-5, 1]
  });
  function gente(L, m) {
    return L.map(function (q, i) {
      return {
        modelo: (m || OT)[i % 3],
        caraId: 'g' + i % 3,
        pose: function (u) {
          return C.parado(u + i * 3, {
            p: [q[0], 0, q[1]],
            rumbo: q[2],
            suelo: q[3] || altoB,
            ancho: 0.13
          });
        },
        cara: SONRIE
      };
    });
  }
  // 13 — llega: 5.364 metros
  anda(18.8667, 23.3667, 'llegada', CAMPO, de(PASEO, {
    z: -1.6,
    modelo: TREK
  }), {
    luz: luz(DIA, [-0.60, 0.48, -0.42], {
      reb: 0xD8D0C8
    }),
    desde: 0.4,
    brazos: false,
    cara: FELIZ,
    objetos: function (ob, u) {
      campamento(ob, u);
    },
    emite: vaho,
    p: [[1.5, 0.75, -3.4], [-1.75, 1.35, -2.6]],
    m: [[0, 1.10, 0.5], [0.25, 1.35, 0.6]],
    fov: [52, 52],
    rola: [4, -3],
    sombraR: 4
  });
  // 14 — el puente colgante lleno de banderas
  anda(23.3667, 26.1667, 'puente', PUENTE, de(PASEO, {
    z: -10,
    v: 0.95,
    f: 0.76,
    modelo: TREK,
    ancho: 0.08
  }), {
    camino: enPu,
    luz: luz(VALLEL, [-0.55, 0.55, 0.35]),
    lug: {
      largo: [-40, 60],
      ancho: [-30, 30],
      paso: 0.9
    },
    desde: 0.3,
    brazos: false,
    cara: SONRIE,
    objetos: function (ob, u) {
      cruce(ob, u);
    },
    p: [[-3.6, 0.9, 3.6], [-7.6, 4.6, 7.4]],
    m: [[0, 0.95, 0], [0, 0.3, -1]],
    fov: [50, 58],
    rola: [5, -5],
    libre: true,
    sombraR: 4
  });
  // 15 — Namche Bazaar
  fotoLibre(26.1667, 27.9667, 'namche', NAMCHE, 0, {
    luz: luz(VALLEL, [-0.60, 0.55, -0.35]),
    lug: {
      paso: 1.1,
      largo: [-50, 110],
      ancho: [-90, 90]
    },
    som: [0, 6, 45, 34],
    objetos: function (ob) {
      casas(ob);
    },
    p: [[-26, 10, -34], [10, 27, -46]],
    m: [[0, 10, 40], [0, 17, 50]],
    fov: [58, 58],
    rola: [6, -2]
  });
  // 16 — se aclimata: respira hondo
  habla(27.9667, 29.28, 'aclimatarte', CAMPO, [0.4, 0, -2.2], {
    vuelta: 188,
    modelo: de(TREK, {
      mochila: false
    }),
    mano: 'puno',
    luz: luz(DIA, [0.55, 0.48, -0.50], {
      reb: 0xD8D0C8
    }),
    objetos: function (u, t, ob) {
      campamento(ob, u);
    },
    polvo: function (e, u, t, Fs) {
      C.aliento(e, u, Fs[0], {
        f: 0.85,
        k: 1.8
      });
    },
    pose: function (p, T) {
      p.rumbo = 188;
      var r = Math.sin((T - 27.9667) * 4.2);
      p.torax[0] -= 5 * r;
      p.hombroL = p.hombroR = 6 * r;
      p.cabeza[0] -= 5 + 4 * r;
      return p;
    },
    cara: function (T) {
      return {
        boca: 'o',
        abre: 0.3 + 0.3 * Math.sin((T - 27.9667) * 4.2),
        parpado: 0.85,
        cejas: -0.2
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.01, 6);
      return {
        p: [0.4 - 0.95 + m[0], y + 1.42 + m[1], -2.2 - lerp(1.75, 1.45, q)],
        m: [0.4, y + 1.50, -2.2],
        fov: 46,
        ap: 0.009,
        rola: 3
      };
    }
  });

  /* ============================================================
     ETAPA 3: la cascada de hielo de Khumbu
     ============================================================ */
  var faros = function (F, to, u) {
    return [frontal(F, 1.5, 13), to.otros[0] ? frontal(to.otros[0].F(u), 1.2, 12) : {
      p: [0, 0, 0],
      alcance: 0.01,
      color: 0xffffff,
      k: 0
    }];
  };
  var EQ = function (z, d) {
    return de(LENTO, {
      z: z - d,
      modelo: OH[0],
      caraId: 'otro0',
      fase: 0.35
    });
  };
  // 17 — entran a la cascada con las linternas
  anda(29.28, 30.95, 'entrada', KHUMBU, {
    z: -7,
    modelo: HIELO
  }, {
    luz: AZUL,
    lug: {
      largo: [-16, 34],
      paso: 0.24
    },
    desde: 0.5,
    cara: ESF,
    otros: [de(EQ(-7, 2.6), {
      modelo: OH[0]
    })],
    objetos: function (ob, u, t, F) {
      cascada(ob);
      baston(ob, 'pio', F, 'L');
    },
    luces: faros,
    emite: vaho,
    p: [[1.0, 0.5, 4.0], [0.6, 1.1, 3.1]],
    m: [[0, 1.2, 0], [0, 1.3, 0]],
    fov: [54, 50],
    rola: [-5, 3],
    sombraR: 4
  });
  // 18 — desde el aire: un rio de hielo
  fotoLibre(30.95, 33.1, 'cascada', KHUMBU, 18, {
    luz: ALBA,
    lug: {
      largo: [-34, 60],
      ancho: [-26, 26],
      paso: 0.24
    },
    som: [0, 5, 26, 20],
    objetos: function (ob) {
      cascada(ob);
    },
    p: [[-7, 9, -20], [5, 17, -9]],
    m: [[0, 4, 14], [0, 5, 24]],
    fov: [58, 60],
    rola: [-8, 4]
  });
  // 19 — el laberinto de bloques
  anda(33.1, 36.0667, 'laberinto', KHUMBU, {
    z: 11.4,
    v: 0.75,
    f: 0.72,
    modelo: HIELO
  }, {
    camino: enSen,
    luz: ALBA,
    lug: {
      paso: 0.24,
      largo: [-16, 30]
    },
    desde: 0.5,
    cara: SERIO,
    objetos: function (ob, u, t, F) {
      cascada(ob);
      baston(ob, 'pio', F, 'L');
    },
    emite: vaho,
    luces: function (F) {
      return [frontal(F, 1.0, 9)];
    },
    p: [[0.3, 3.9, 4.6], [-0.35, 1.25, 3.0]],
    m: [[0, 0.7, 0], [0, 1.28, 0]],
    fov: [56, 50],
    rola: [8, -3],
    sombraR: 4
  });
  // 20 — la grieta: pasa por encima del lente
  anda(36.0667, 37.4667, 'grieta', KHUMBU, de(CRUZA(1, 0.62), {
    modelo: HIELO
  }), {
    camino: enEsc,
    luz: ALBA,
    lug: {
      paso: 0.20,
      largo: [-10, 14]
    },
    pos: 21,
    desde: 0.6,
    cara: SERIO,
    objetos: function (ob) {
      cascada(ob);
      escalon(ob);
    },
    cam: camGrieta,
    sombraR: 4
  });
  function camGrieta(g, q, t) {
    var m = mano(t, 0.012, 3),
      e = suave(-0.05, 1.05, q),
      c = 21 - 0.1 * ESC.x;
    return {
      p: [ESC.x + lerp(-0.7, -0.35, e) + m[0], altoH(ESC.x, c - 2.8) - lerp(4.6, 3.3, e) + m[1], c + lerp(1.0, 0.5, e)],
      m: [ESC.x, altoH(ESC.x, c - 2.8) + 0.5, c - 0.6],
      fov: lerp(62, 56, e),
      ap: 0.002,
      rola: lerp(-10, 6, e),
      libre: true
    };
  }
  // 21 — la escalera de aluminio, con el vacio abajo
  anda(37.4667, 39.4367, 'escalera', KHUMBU, de(CRUZA(2, 0.62), {
    modelo: de(HIELO, {
      fino: true
    })
  }), {
    camino: enEsc,
    luz: ALBA,
    lug: {
      paso: 0.20,
      largo: [-10, 14]
    },
    pos: 21,
    desde: 1.0,
    cara: SERIO,
    objetos: function (ob) {
      cascada(ob);
      escalon(ob);
    },
    emite: vaho,
    p: [[1.15, 2.35, 3.3], [0.55, 2.65, 2.7]],
    m: [[0, 1.02, 0.1], [0, 1.06, 0.1]],
    fov: [57, 57],
    rola: [-6, 5],
    libre: true,
    sombraR: 4
  });
  // 22 — antes del amanecer: las siluetas contra el cielo
  anda(39.4367, 41.0067, 'alba', KHUMBU, {
    z: 38,
    modelo: HIELO
  }, {
    camino: enSen,
    luz: luz(AZUL, [0.35, 0.16, 0.85], {
      solC: 0xFFB08A,
      solK: 0.9
    }),
    lug: {
      largo: [-16, 30]
    },
    desde: 0.5,
    cara: SERIO,
    otros: [EQ(38, 2.4)],
    objetos: function (ob, u, t, F) {
      cascada(ob);
      baston(ob, 'pio', F, 'L');
    },
    luces: faros,
    emite: vaho,
    p: [[-2.6, 0.45, -1.6], [-3.4, 0.9, -0.2]],
    m: [[0, 1.25, 0.2], [0, 1.3, 0]],
    fov: [54, 52],
    rola: [4, -2],
    sombraR: 4
  });

  /* ============================================================
     ETAPA 4: el Valle del Silencio
     ============================================================ */
  // 23 — tres hormigas en un valle enorme
  anda(41.0067, 43.5333, 'silencio', CWM, {
    z: -8,
    modelo: SOL_
  }, {
    luz: luz(DIA, [-0.60, 0.55, -0.40]),
    lug: {
      largo: [-40, 70],
      ancho: [-34, 34],
      paso: 0.6
    },
    desde: 0.5,
    otros: [EQ(-8, 3.4), de(EQ(-8, 6.8), {
      modelo: otros(SOL_)[1],
      fase: 0.7
    })],
    objetos: function (ob, u, t, F) {
      silencio(ob);
      baston(ob, 'pio', F, 'L');
    },
    p: [[4.5, 1.7, -13], [9.5, 8.5, -20]],
    m: [[0, 2.6, 3], [0, 5.0, 14]],
    fov: [52, 58],
    rola: [-3, 2],
    libre: true,
    sombraR: 9
  });
  // 24 — el paso y el aliento, de cerca
  anda(43.5333, 46.1333, 'aclimatando', CWM, {
    z: 2,
    modelo: de(SOL_, {
      fino: true
    })
  }, {
    luz: luz(DIA, [0.55, 0.50, 0.45]),
    lug: {
      paso: 0.3
    },
    desde: 0.6,
    cara: function (t) {
      return {
        boca: 'o',
        abre: 0.35 + 0.25 * Math.sin(t * 5),
        cejas: 0.5,
        parpado: Math.max(0.3, C.parpado(t, 0.4))
      };
    },
    sudor: 0.4,
    objetos: function (ob, u, t, F) {
      silencio(ob);
      baston(ob, 'pio', F, 'L');
    },
    emite: function (e, to, u, t, F) {
      C.aliento(e, u, F, {
        f: 0.9,
        k: 1.7
      });
    },
    p: [[-1.5, 1.05, 2.9], [-0.8, 1.45, 2.0]],
    m: [[0, 1.2, 0], [0, 1.42, 0.05]],
    fov: [50, 46],
    rola: [-4, 3],
    ap: 0.006
  });
  // 25 — el campamento: llega entre las carpas
  anda(46.1333, 49.2233, 'campamento 1', CWM, {
    z: 1.0,
    v: 0.8,
    f: 0.74,
    modelo: SOL_
  }, {
    luz: luz(DIA, [-0.60, 0.42, -0.42], {
      solC: 0xFFE6C4
    }),
    lug: {
      largo: [-16, 34]
    },
    pos: 8,
    desde: 0.4,
    cara: SONRIE,
    objetos: function (ob, u, t, F) {
      silencio(ob);
      carpas(ob, CAMP1, altoW, 'c1');
      baston(ob, 'pio', F, 'L');
      var a = [2.6, altoW(2.6, 12.5) + 2.3, 12.5];
      pone(ob, 'c1palo', function () {
        var g = new C.Malla();
        g.tubo([[a[0], a[1] - 2.5, a[2]], [a[0], a[1] + 0.1, a[2]]], 0.025, C.colorL(0xC9CED4), 3, 8);
        return g.geo();
      }, FINA);
      [[-3.0, 11], [5.6, 14]].forEach(function (q, i) {
        ob.push({
          id: 'c1o' + i,
          geo: C.oracion(a, [q[0], altoW(q[0], q[1]) + 1.2, q[1]], u, {
            n: 14,
            cae: 0.10,
            sem: i * 3,
            alto: 0.24,
            ancho: 0.21
          }),
          linea: 0.0007
        });
      });
    },
    p: [[-1.3, 0.55, -3.2], [1.2, 2.3, -4.2]],
    m: [[0, 1.2, 1.2], [0.2, 1.5, 4]],
    fov: [54, 56],
    rola: [5, -2],
    sombraR: 6
  });

  /* ============================================================
     ETAPA 5: la pared del Lhotse
     ============================================================ */
  var CUE = {
    cuerda: true,
    piolet: true,
    pared: true
  };
  function enPared(ob, F) {
    pared(ob);
    fija(ob, 'fijaP', altoS, function () {
      return XR;
    }, -18, 46, 0.86);
  }
  // 26 — la pared entera, y ellos colgados de una cuerda
  anda(49.2233, 51.4833, 'pared', PARED, {
    z: 6,
    v: 0.42,
    f: 0.52,
    incl: 20,
    modelo: HIELO
  }, {
    luz: luz(DIA, [-0.60, 0.55, -0.30]),
    lug: {
      largo: [-24, 50],
      ancho: [-20, 20],
      paso: 0.36
    },
    desde: 0.6,
    brazos: CUE,
    otros: [de(EQ(6, 4.0), {
      v: 0.42,
      f: 0.52,
      incl: 20
    }), de(EQ(6, -4.0), {
      v: 0.42,
      f: 0.52,
      incl: 20,
      modelo: OH[1]
    })],
    objetos: function (ob, u, t, F, to) {
      enPared(ob, F);
      baston(ob, 'pio', F, 'L');
    },
    emite: hum(PARED, 0.7),
    p: [[-5.2, 1.6, -4.6], [-8.6, 5.2, -6.6]],
    m: [[0, 1.6, 0.8], [0, 3.0, 2.0]],
    fov: [52, 58],
    rola: [-8, 3],
    libre: true,
    sombraR: 7
  });
  // 27 — de costado: 7.100 metros
  anda(51.4833, 56.25, 'altura', PARED, {
    z: 14,
    v: 0.42,
    f: 0.52,
    incl: 20,
    modelo: HIELO
  }, {
    luz: luz(DIA, [-0.62, 0.42, 0.42]),
    lug: {
      paso: 0.24
    },
    desde: 0.5,
    brazos: CUE,
    cara: ESF,
    objetos: function (ob, u, t, F) {
      enPared(ob, F);
      baston(ob, 'pio', F, 'L');
    },
    emite: function (e, to, u, t, F) {
      vaho(e, to, u, t, F);
      hum(PARED, 0.6)(e, to, u, t, F);
    },
    p: [[3.5, 1.5, -1.3], [3.0, 2.5, 1.0]],
    m: [[0, 1.12, 0], [0, 1.2, 0.1]],
    fov: [50, 50],
    rola: [10, 2],
    libre: true,
    sombraR: 3.4
  });
  // 28 — el piolet entra en el hielo azul
  Z.escena(56.25, 58.6667, 'hielo azul', {
    luz: luz(DIA, [0.50, 0.55, -0.40]),
    lugar: lug(PARED, 26, {
      paso: 0.20
    }),
    desde: 0.3,
    n: 1.3,
    sombraR: 2.2,
    figuras: [trepa({
      z: 25.2,
      v: 0.36,
      f: 0.66
    }, de(HIELO, {
      fino: true
    }))],
    objetos: function (u, t, ob, Fs) {
      pared(ob);
      picos_(ob, 'pi', Fs[0], null, u);
    },
    polvo: function (e, u, t, Fs, to) {
      C.aliento(e, u, Fs[0], {
        f: 1.1,
        k: 1.2
      });
      C.apoyosDe(to.figs[0].f.G, u - 0.9, u).forEach(function (a) {
        if (!a.mano) return;
        var d = u - a.t;
        for (var i = 0; i < 22; i++) {
          var s = a.sem * 9 + i,
            v = [(azar(s) - 0.5) * 2.2, 1.0 + 1.8 * azar(s + 1), -1.6 * azar(s + 2)];
          e(a.p[0] + v[0] * d, a.p[1] + 0.05 + v[1] * d - 4.9 * d * d, a.p[2] + 0.1 + v[2] * d, 0.012 + 0.016 * azar(s + 3), 0, 1, 1, 0, 0.80, 0.93, 1, 0.95 * (1 - d / 0.9));
        }
      });
    },
    cam: function (q, t, u, Fs) {
      var g = Fs[0].cabeza.o,
        e = suave(-0.05, 1.05, q),
        m = mano(t, 0.012, 3);
      return {
        p: add(add(g, mez([-1.0, 0.15, 1.55], [-1.35, 0.95, 1.15], e)), m),
        m: add(g, mez([0.05, -0.02, 0.20], [0, 0.10, 0], e)),
        fov: lerp(46, 50, e),
        ap: 0.007,
        rola: lerp(-10, 4, e)
      };
    }
  });

  /* ============================================================
     ETAPA 6: el Collado Sur
     ============================================================ */
  // 29 — llega con el viento de frente
  anda(58.6667, 61.6333, 'collado', COLLADO, {
    z: -3,
    incl: 15,
    modelo: ALTA
  }, {
    luz: luz(DIA, [-0.60, 0.40, -0.42]),
    lug: {
      largo: [-18, 40],
      ancho: [-16, 16]
    },
    desde: 0.5,
    objetos: function (ob, u, t, F) {
      collado(ob);
      baston(ob, 'pio', F, 'L');
    },
    emite: hum(COLLADO, 1.5),
    p: [[1.4, 0.6, -3.2], [-1.6, 1.9, -4.4]],
    m: [[0, 1.3, 1.5], [0, 2.0, 4.5]],
    fov: [54, 60],
    rola: [-6, 3],
    sombraR: 5
  });
  // 30 — 7.950: el viento lo empuja
  anda(61.6333, 65.6, 'viento', COLLADO, {
    z: 2,
    incl: 17,
    modelo: de(ALTA, {
      fino: true
    })
  }, {
    luz: luz(DIA, [0.55, 0.42, 0.50]),
    desde: 0.5,
    objetos: function (ob, u, t, F) {
      collado(ob);
      baston(ob, 'pio', F, 'L');
    },
    emite: hum(COLLADO, 2.0),
    p: [[1.0, 0.8, 3.3], [0.3, 1.25, 2.3]],
    m: [[0, 1.15, 0], [0, 1.36, 0.1]],
    fov: [50, 46],
    rola: [7, -3],
    ap: 0.005
  });
  // 31 — el ultimo descanso: sentado en la puerta de la carpa
  var PSIT = [0.75, altoC(0.75, 4.2), 4.2];
  function sentado(p, T) {
    // sentado en un bloque, con los codos en las rodillas
    var P = PSIT,
      r = Math.sin(T * 1.9);
    return {
      o: [P[0], P[1] + 0.52, P[2]],
      rumbo: 180,
      pelvis: [6, 0, 0],
      abdomen: [12, 0, 0],
      torax: [14 + 2 * r, 0, 0],
      cuello: [-8, 0, 0],
      cabeza: [-10 + 3 * r, 8 * Math.sin(T * 0.8), 0],
      pieL: {
        p: [P[0] - 0.17, P[1] + 0.088, P[2] - 0.47],
        gira: -10
      },
      pieR: {
        p: [P[0] + 0.17, P[1] + 0.088, P[2] - 0.47],
        gira: 10
      },
      hombroL: 2 * r,
      hombroR: 2 * r,
      brazoL: {
        p: [P[0] - 0.13, P[1] + 0.70, P[2] - 0.42],
        polo: [-0.9, -0.2, 0.2],
        dedos: [0.5, -0.5, -0.7],
        pulgar: [0.3, 0.8, -0.3]
      },
      brazoR: {
        p: [P[0] + 0.13, P[1] + 0.70, P[2] - 0.42],
        polo: [0.9, -0.2, 0.2],
        dedos: [-0.5, -0.5, -0.7],
        pulgar: [-0.3, 0.8, -0.3]
      }
    };
  }
  Z.escena(65.6, 68.4267, 'descanso', {
    luz: luz(DIA, [-0.55, 0.26, -0.55], {
      solC: 0xFFD0A0
    }),
    lugar: lug(COLLADO, 3),
    tau: function (t) {
      return t;
    },
    sombraR: 3,
    figuras: [{
      modelo: de(ALTA, {
        mochila: false,
        gafas: 'frente',
        fino: true
      }),
      pose: function (T) {
        return sentado(null, T);
      },
      cara: function (t) {
        return {
          boca: 'seria',
          cejas: 0.1,
          parpado: Math.max(0.55 + 0.25 * Math.sin(t * 1.3), C.parpado(t, 0.3))
        };
      }
    }],
    objetos: function (u, t, ob) {
      collado(ob);
      pone(ob, 'asiento', function () {
        return C.piedras([[PSIT[0], PSIT[2] + 0.02, 0.44, 5]], altoC, {
          plana: 0.78
        });
      }, {
        linea: 0.0012
      });
    },
    polvo: function (e, u, t, Fs) {
      C.ventisca(e, u, [PSIT[0], 0, PSIT[2]], altoC, {
        n: 170,
        radio: 6
      });
    },
    cam: function (q, t) {
      var e = suave(-0.05, 1.05, q),
        m = mano(t, 0.012, 3);
      return {
        p: [PSIT[0] + lerp(-1.7, -0.75, e) + m[0], PSIT[1] + lerp(0.85, 1.05, e) + m[1], PSIT[2] - lerp(2.9, 2.2, e)],
        m: [PSIT[0], PSIT[1] + lerp(0.80, 0.95, e), PSIT[2]],
        fov: lerp(48, 45, e),
        ap: 0.006,
        rola: lerp(-4, 1, e)
      };
    }
  });

  /* ============================================================
     ETAPA 7: el ataque a la cumbre
     ============================================================ */
  // la fila de escaladores: solo se ven sus linternas
  function filaLuces(ob, u, z0, n) {
    var g = una('linterna', function () {
      var m = new C.Malla();
      m.tubo([[0, -0.05, 0], [0, -0.03, 0], [0, 0.03, 0], [0, 0.05, 0]], function (k) {
        return 0.004 + 0.05 * Math.sin(Math.PI * k);
      }, C.colorL(0xFFF0C0), 7, 12);
      return m.geo();
    });
    for (var i = 0; i < n; i++) {
      var z = z0 + i * 1.9 + 0.25 * u,
        x = SER(z);
      ob.push({
        id: 'lin' + i,
        geo: g,
        M: C.Mt([x + 0.1 * Math.sin(u * 2 + i * 2), altoA(x, z) + 1.6 + 0.03 * Math.sin(u * 4 + i), z], 0, 1 + i * 0.09),
        linea: 0,
        sombra: false
      });
    }
  }
  var OSC = {
    cuerda: true,
    piolet: true
  };
  function noche(ob, F, id) {
    techo(ob, true);
    fija(ob, 'fijaA', altoA, function (z) {
      return SER(z) + XR;
    }, -6, 55, 0.86);
    baston(ob, 'pio', F, 'L');
  }
  // 32 — sale de noche
  anda(68.4267, 70.6167, 'ataque', ARISTA, {
    z: 2,
    incl: 13,
    modelo: NOCHE
  }, {
    luz: NEGRA,
    desde: 0.5,
    brazos: OSC,
    otros: [de(EQ(2, 3.0), {
      modelo: ON[0],
      incl: 13
    })],
    objetos: function (ob, u, t, F) {
      noche(ob, F);
    },
    luces: faros,
    emite: hum(ARISTA, 0.7),
    p: [[0.9, 0.55, 3.9], [0.5, 1.2, 2.9]],
    m: [[0, 1.15, 0], [0, 1.35, 0]],
    fov: [54, 48],
    rola: [-5, 2],
    sombraR: 4
  });
  // 33 — la fila de luces en la cresta sureste
  anda(70.6167, 73.5167, 'cresta', ARISTA, {
    z: 9,
    incl: 13,
    modelo: NOCHE
  }, {
    luz: NEGRA,
    lug: {
      largo: [-20, 50],
      ancho: [-16, 16],
      paso: 0.4
    },
    desde: 0.5,
    brazos: OSC,
    objetos: function (ob, u, t, F) {
      noche(ob, F);
      filaLuces(ob, u, 14, 15);
    },
    luces: function (F) {
      return [frontal(F, 1.6, 14)];
    },
    emite: function (e, to, u, t, F) {
      hum(ARISTA, 0.5)(e, to, u, t, F);
    },
    p: [[2.6, 2.0, -3.8], [3.6, 4.0, -6.0]],
    m: [[0.35, 1.7, 1.2], [0.6, 2.4, 3.0]],
    fov: [54, 58],
    rola: [-4, 4],
    libre: true,
    sombraR: 5
  });
  // 34 — el Balcon: rompe el sol
  anda(73.5167, 75.12, 'balcon', ARISTA, {
    z: 22,
    incl: 11,
    modelo: de(NOCHE, {
      fino: true
    })
  }, {
    luz: luz(ALBA, [0.80, 0.14, 0.35]),
    desde: 0.5,
    brazos: OSC,
    objetos: function (ob, u, t, F) {
      noche(ob, F);
    },
    emite: hum(ARISTA, 0.8),
    p: [[1.5, 1.15, 2.6], [1.0, 1.45, 1.9]],
    m: [[0, 1.3, 0], [0, 1.45, 0.1]],
    fov: [48, 46],
    rola: [6, -2],
    ap: 0.006,
    libre: true
  });
  // 35 — la cumbre sur
  anda(75.12, 76.5167, 'cumbre sur', ARISTA, {
    z: 33,
    incl: 13,
    modelo: ALTA
  }, {
    luz: luz(ALBA, [0.75, 0.24, -0.20], {
      solC: 0xFFD0A0
    }),
    lug: {
      largo: [-20, 34]
    },
    desde: 0.5,
    brazos: OSC,
    objetos: function (ob, u, t, F) {
      noche(ob, F);
      banderitas(ob, u);
    },
    emite: hum(ARISTA, 0.8),
    p: [[1.5, 2.3, -4.0], [2.2, 4.0, -5.8]],
    m: [[0.1, 1.4, 1.0], [0.2, 1.9, 2.6]],
    fov: [54, 58],
    rola: [5, -4],
    libre: true,
    sombraR: 5
  });
  // 36 — la arista final
  anda(76.5167, 79.0767, 'arista final', ARISTA, {
    z: 51.2,
    v: 0.72,
    f: 0.68,
    modelo: ALTA
  }, {
    luz: luz(DIA, [-0.60, 0.40, 0.40]),
    lug: {
      largo: [-22, 26]
    },
    desde: 0.5,
    objetos: function (ob, u, t, F) {
      techo(ob);
      banderitas(ob, u);
      baston(ob, 'pio', F, 'L');
    },
    emite: hum(ARISTA, 1.2),
    p: [[-2.0, 0.55, -3.0], [-6.4, 3.4, 0.5]],
    m: [[0, 1.3, 0.5], [-0.1, 0.95, 0.4]],
    fov: [52, 58],
    rola: [-9, 4],
    libre: true,
    sombraR: 5
  });

  /* ============================================================
     LA CUMBRE
     ============================================================ */
  var PU2 = [CUMBRE[0] + 0.05, 0, 60.2];
  function enCima(a, b, n, o) {
    Z.escena(a, b, n, Object.assign({
      luz: luz(DIA, [-0.58, 0.46, -0.45]),
      lugar: lug(ARISTA, 58, {
        largo: [-18, 20],
        paso: 0.26
      }),
      tau: function (t) {
        return t;
      },
      sombraR: 4,
      objetos: function (u, t, ob, Fs) {
        techo(ob);
        banderitas(ob, u);
        if (o.mas) o.mas(ob, u, t, Fs);
      },
      polvo: function (e, u) {
        C.nevada(e, u, [CUMBRE[0], CUMBRE[1] - 0.3, 60], {
          n: 120,
          radio: 5,
          h: 4,
          viento: [4.5, 1]
        });
      }
    }, o));
  }
  // 37 — los brazos arriba, el mundo abajo
  enCima(79.0767, 82.32, 'cumbre', {
    figuras: [{
      modelo: de(CARA, {
        fino: false,
        mochila: false
      }),
      pose: function (T) {
        var p = C.parado(T, {
          p: PU2,
          rumbo: 180,
          suelo: altoA,
          ancho: 0.17
        });
        p.torax[0] -= 5;
        p.cabeza[0] -= 6;
        return C.festeja(p, T, suave(79.1667, 79.7167, T), {
          vel: 6
        });
      },
      cara: FELIZ
    }],
    cam: function (q, t) {
      var e = suave(-0.05, 1.05, q),
        a = lerp(150, 232, e) * G2R,
        r = lerp(2.7, 9.0, e),
        m = mano(t, 0.02, 4);
      return {
        p: [PU2[0] + Math.sin(a) * r + m[0], CUMBRE[1] + lerp(0.8, 3.8, e) + m[1], PU2[2] + Math.cos(a) * r],
        m: [PU2[0], CUMBRE[1] + lerp(1.30, 0.8, e), PU2[2]],
        fov: lerp(54, 60, e),
        ap: 0.002,
        rola: lerp(-6, 3, e),
        libre: true
      };
    }
  });

  /* ============================================================
     EL REGRESO
     ============================================================ */
  // 38 — que no se acaba ahi
  Z.habla(82.32, 84.35, 'no creas', {
    vuelta: 180,
    modelo: de(CARA, {
      mochila: false
    }),
    mano: 'senala',
    luz: luz(DIA, [-0.55, 0.48, -0.50]),
    lugar: lug(ARISTA, 58, {
      largo: [-18, 20],
      paso: 0.26
    }),
    p: PU2,
    sombraR: 3,
    objetos: function (u, t, ob) {
      techo(ob);
      banderitas(ob, u);
    },
    pose: function (p, T, v) {
      p.rumbo = 180;
      p.cabeza[1] += 14 * Math.sin((T - 82.3) * 8) * suave(82.35, 82.6, T) * suave(84, 83.6, T);
      p.cabeza[0] += 3 * v;
      var F = C.esqueleto(p),
        k = suave(82.2, 82.55, T),
        s = 0.05 * Math.sin(T * 12);
      return C.lleva(p, 'R', add(F.brazoR.o, [0.02 + s, 0.02, -0.40]), k, {
        dedos: [s * 2, 1, -0.15],
        pulgar: [0.8, 0.1, 0.3],
        polo: [0.7, -0.9, 0]
      });
    },
    cam: function (q, T) {
      var m = mano(T, 0.014, 2);
      return {
        p: [PU2[0] + lerp(-0.5, -0.15, q) + m[0], CUMBRE[1] + 1.38 + m[1], PU2[2] - lerp(2.3, 1.8, q)],
        m: [PU2[0] + 0.03, CUMBRE[1] + 1.45, PU2[2]],
        fov: 46,
        ap: 0.007,
        rola: lerp(-5, 2, q),
        libre: true
      };
    }
  });
  // 39 — baja por el filo, con la montaña debajo de los pies. El lugar de bajada es la misma arista al reves
  var BAJA = {
    id: 'ba',
    alto: function (x, z) {
      return altoA(-x, 58 - z);
    },
    eje: function (z) {
      return -SER(58 - z);
    },
    piso: ARISTA.piso
  };
  BAJA.piso = de(ARISTA.piso, {
    roca: function (x, z, y, ny) {
      return ARISTA.piso.roca(-x, 58 - z, y, ny);
    }
  });
  var DESC = {
    v: 0.62,
    f: 0.70,
    incl: -3,
    talon: 12,
    cansa: 0.5
  };
  anda(84.35, 87.2, 'bajada', BAJA, de(DESC, {
    z: 4,
    modelo: ALTA
  }), {
    luz: luz(DIA, [-0.60, 0.42, 0.35]),
    lug: {
      largo: [-22, 40]
    },
    desde: 0.5,
    objetos: function (ob, u, t, F) {
      techo(ob);
      baston(ob, 'pio', F, 'L');
    },
    emite: hum(BAJA, 1),
    p: [[1.1, 0.6, 3.6], [2.8, 3.0, 4.2]],
    m: [[0, 1.0, 0], [0, 0.6, -0.6]],
    fov: [52, 58],
    rola: [7, -4],
    libre: true,
    sombraR: 5
  });
  // 40 — la tormenta: casi no se ve
  anda(87.2, 90.72, 'tormenta', BAJA, de(DESC, {
    z: 24,
    incl: 12,
    modelo: de(ALTA, {
      lampara: true,
      gafas: 'ojos'
    })
  }), {
    luz: GRISL,
    desde: 0.5,
    otros: [de(EQ(24, 2.8), DESC, {})],
    objetos: function (ob, u, t, F) {
      baston(ob, 'pio', F, 'L');
    },
    luces: function (F) {
      return [frontal(F, 1.2, 9)];
    },
    emite: function (e, to, u, t, F) {
      var g = F.pelvis.o;
      hum(BAJA, 1.6)(e, to, u, t, F);
      C.nevada(e, u, [g[0], g[1] - 1.6, g[2] + 0.5], {
        n: 900,
        tam: 1.5,
        radio: 4,
        h: 4.6,
        viento: [9, 2.4],
        cae: 1.4
      });
      C.bancos(e, u, [g[0], g[1] - 0.8, g[2]], {
        n: 12,
        radio: 9,
        dir: [1, 0.2],
        vel: 5,
        alfa: 0.13,
        tono: [0.88, 0.92, 0.96]
      });
    },
    p: [[-1.6, 0.8, 4.2], [-0.7, 1.2, 2.9]],
    m: [[0, 1.05, 0], [0, 1.25, 0]],
    fov: [50, 48],
    rola: [-8, 5],
    libre: true,
    sombraR: 4
  });
  // 41 — la foto; 42 — presume
  function bandera(ob, u, Fs) {
    var h = Fs[0].manoL,
      q = sub(h.o, mul(h.Y, 0.08));
    C.flamea(ob, 'tor', u, {
      p: [q[0], q[1] - 0.35, q[2]],
      alto: 1.35,
      w: 0.95,
      h: 0.60,
      dir: [0.97, 0.2],
      fuerza: 0.9,
      r: 0.013,
      franjas: [[0.32, 0xFFC800], [0.68, 0x17130F], [1.01, 0xFFC800]]
    });
  }
  function conBandera(T, k, r) {
    var p = C.parado(T, {
        p: PU2,
        rumbo: 180 + (r || 0),
        suelo: altoA,
        ancho: 0.17
      }),
      F = C.esqueleto(p);
    C.lleva(p, 'L', add(F.brazoL.o, [-0.24, 0.20, -0.22]), 1, {
      dedos: [0.75, 0.25, -0.55],
      pulgar: [0.05, 1, 0],
      polo: [-0.8, -0.8, 0.1]
    });
    p.torax[0] -= 4;
    return p;
  }
  enCima(90.72, 91.76, 'foto', {
    figuras: [{
      modelo: de(CARA, {
        fino: true,
        mochila: false,
        manoL: 'puno',
        manoR: 'abierta'
      }),
      pose: function (T) {
        var p = conBandera(T),
          F = C.esqueleto(p);
        return C.lleva(p, 'R', add(F.brazoR.o, [0.16, 0.26 + 0.03 * Math.sin(T * 12), -0.24]), 1, {
          dedos: [0.1, 1, -0.1],
          pulgar: [-0.9, 0.1, 0],
          polo: [0.8, -0.8, 0]
        });
      },
      cara: FELIZ
    }],
    mas: function (ob, u, t, Fs) {
      bandera(ob, u, Fs);
    },
    cam: function (q, t) {
      var m = mano(t, 0.012, 4);
      return {
        p: [PU2[0] - 0.3 + m[0], CUMBRE[1] + 1.15 + m[1], PU2[2] - lerp(3.6, 3.1, q)],
        m: [PU2[0], CUMBRE[1] + 1.22, PU2[2]],
        fov: 50,
        ap: 0.003,
        rola: lerp(3, 0, q),
        libre: true
      };
    }
  });
  enCima(91.76, 92.74, 'presume', {
    figuras: [{
      modelo: de(CARA, {
        fino: true,
        mochila: false
      }),
      pose: function (T) {
        var p = conBandera(T, 1, 26),
          k = 6 * Math.sin(T * 6);
        p.cabeza[0] -= 9;
        p.cabeza[1] -= 10;
        p.torax[0] -= 5;
        p.brazoR = {
          flex: -14,
          abre: 46 + k * 0.3,
          codo: 96,
          adentro: 0.95,
          giro: 0,
          muneca: [0, 0]
        };
        return p;
      },
      cara: function () {
        return {
          boca: 'sonrisa',
          cejas: 0.2,
          alza: 0.9,
          parpado: 0.35
        };
      }
    }],
    mas: function (ob, u, t, Fs) {
      bandera(ob, u, Fs);
    },
    cam: function (q, t) {
      var m = mano(t, 0.012, 5);
      return {
        p: [PU2[0] + lerp(1.4, 0.9, q) + m[0], CUMBRE[1] + 0.85 + m[1], PU2[2] - lerp(2.6, 2.2, q)],
        m: [PU2[0], CUMBRE[1] + 1.35, PU2[2]],
        fov: 48,
        ap: 0.005,
        rola: lerp(-9, -3, q),
        libre: true
      };
    }
  });
  // 43 — y baja lento y con cuidado
  anda(92.74, 95.72, 'lento', PARED_(), de(DESC, {
    z: 6,
    v: 0.44,
    f: 0.56,
    modelo: SOL_
  }), {
    luz: luz(DIA, [-0.55, 0.34, 0.50], {
      solC: 0xFFD8AC
    }),
    desde: 0.5,
    cara: SERIO,
    objetos: function (ob, u, t, F) {
      silencio(ob);
      baston(ob, 'pio', F, 'L');
    },
    emite: vaho,
    p: [[1.3, 0.35, 3.2], [2.3, 1.3, 2.7]],
    m: [[0, 1.15, 0], [0, 1.30, 0]],
    fov: [50, 50],
    rola: [-5, 3],
    libre: true,
    sombraR: 3.4
  });
  function PARED_() {
    return {
      id: 'sua',
      alto: function (x, z) {
        return 6 - 0.34 * z + 1.2 * (fbm(x / 10 + 5, z / 12, 4) - 0.5) * suave(0.8, 5, Math.abs(x));
      },
      piso: NIEVE
    };
  }

  /* ============================================================
     LA PREGUNTA, LA ACCION Y EL CIERRE
     ============================================================ */
  habla(95.72, 99.02, 'pregunta', CAMPO, [0, 0, -1.2], {
    vuelta: 180,
    mano: 'abierta',
    luz: luz(DIA, [-0.50, 0.44, -0.50], {
      solC: 0xFFE0B8,
      reb: 0xD8D0C8,
      rebK: 0.6
    }),
    objetos: function (u, t, ob) {
      campamento(ob, u);
    },
    polvo: function (e, u, t, Fs) {
      C.aliento(e, u, Fs[0], {
        f: 0.6
      });
    },
    pose: function (p, T, v) {
      var k = suave(95.65, 96, T) * (1 - suave(97, 97.4, T)),
        s = suave(97.6, 97.9, T);
      p.rumbo = 180;
      p.torax[1] += 4 * Math.sin(T * 1.7);
      p.cabeza[0] += 3 * v;
      p.cabeza[2] += 5 * Math.sin(T * 1.3);
      if (k > 0.001) C.apunta(p, k, [-0.06, -0.10 + 0.012 * Math.sin(T * 9), -0.50], [0.05, 0.02, -1], [-0.5, 0.85, 0], [0.8, -0.6, 0.1]);else if (s > 0.001) {
        var F = C.esqueleto(p);
        C.lleva(p, 'R', add(F.brazoR.o, [0.12, 0.06, -0.38]), s, {
          dedos: [0.15, 1, -0.1],
          pulgar: [-0.9, 0.1, 0.1],
          polo: [0.8, -0.8, 0]
        });
      }
      return p;
    },
    cara: function () {
      return {
        alza: 0.4
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 2);
      return {
        p: [lerp(0.55, -0.15, q) + m[0], y + 1.38 + m[1], -1.2 - lerp(2.35, 1.80, q)],
        m: [0.02, y + 1.50, -1.2],
        fov: 46,
        ap: 0.008,
        rola: lerp(4, -2, q)
      };
    }
  });
  habla(99.02, 100.42, 'te leo', CAMPO, [0, 0, -1.2], {
    vuelta: 180,
    modelo: CARA,
    mano: 'senala',
    luz: luz(DIA, [-0.50, 0.44, -0.50], {
      solC: 0xFFE0B8,
      reb: 0xD8D0C8,
      rebK: 0.6
    }),
    objetos: function (u, t, ob) {
      campamento(ob, u);
    },
    pose: function (p, T) {
      p.rumbo = 180;
      var k = suave(98.95, 99.25, T),
        y = 0.03 * Math.sin(T * 9);
      return C.apunta(p, k, [-0.02, -0.34 + y, -0.32], [0.0, -1, -0.12], [-0.6, 0, -0.8], [0.9, -0.3, 0.3]);
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 7);
      return {
        p: [-0.35 + m[0], y + 1.15 + m[1], -1.2 - lerp(2.5, 2.2, q)],
        m: [0.05, y + 1.33, -1.2],
        fov: 48,
        ap: 0.006,
        rola: lerp(-3, 1, q)
      };
    }
  });
  Z.registrar({
    nivel: {
      '*': 0.55,
      publico: 0.18
    },
    titulo: 'Monte Everest (cine 3D)',
    etapasDe: 7,
    etapaPre: 'ETAPA ',
    paso: 'paso',
    escenas: ESCENAS(),
    rotulos: [[-0.45, 1.5, '¿ESTÁS *LOCO*?', 1.35], [2.98, 4.7, 'MONTE *EVEREST*', 1.15], [79.1667, 82.1167, '¡LA *CUMBRE*!', 1.35], [84.4, 87.1, '¡FALTA *BAJAR*!', 1.2], [90.8, 92.7, '¡TU *FOTO*!', 1.3], [95.8, 98.9, '¿TE *ATREVES*?', 1.25], [99.05, null, '¡TE LEO *ABAJO*!', 1.15]],
    etapas: [[4.9, 14.0567, 1, 'PREPARACIÓN'], [14.2167, 29.0667, 2, 'CAMPO BASE'], [29.35, 40.9167, 3, 'CASCADA DE HIELO'], [41.0767, 49.1333, 4, 'VALLE DEL SILENCIO', 46], [49.3033, 58.45, 5, 'PARED DEL LHOTSE', 48], [58.7467, 68.3, 6, 'COLLADO SUR'], [68.4967, 79.0167, 7, 'A LA CUMBRE']],
    fichas: [[6.5, 8.35, 'PERMISO', 'verde'], [8.45, 9.6, 'ENTRENAMIENTO'], [9.68, 10.7667, 'VISA', 'verde'], [10.8667, 12.1167, 'SEGURO DE RESCATE', 'rojo'], [12.2167, 14.0667, 'VUELO A LUKLA'], [26.3667, 27.8667, 'NAMCHE BAZAAR'], [28.0167, 29.0667, 'ACLIMATARTE', 'verde'], [34.7167, 36.0167, 'BLOQUES DE HIELO'], [36.1667, 37.4167, 'GRIETAS', 'rojo'], [37.5667, 39.3667, 'ESCALERAS', 'rojo'], [46.2833, 49.0833, 'CAMPAMENTOS 1 Y 2', 'verde'], [57.05, 58.45, 'HIELO AZUL'], [65.8, 68.3, 'ÚLTIMO DESCANSO', 'verde'], [73.5667, 75.05, 'EL BALCÓN · 8.400 M'], [75.15, 76.4667, 'CUMBRE SUR · 8.750 M'], [77.2167, 79.0167, 'ARISTA FINAL', 'rojo'], [92.9, 95.6, 'LENTO Y CON CUIDADO', 'verde']],
    contadores: [{
      de: 2860,
      a: 5364,
      unidad: 'M',
      cuando: 18.9667,
      corre: [19.0667, 20.9167],
      hasta: 22.0167,
      y: 1240,
      px: 210
    }, {
      de: 5364,
      a: 6400,
      unidad: 'M',
      cuando: 43.6833,
      corre: [43.7833, 44.9833],
      hasta: 46.0333,
      y: 1240,
      px: 200
    }, {
      de: 6400,
      a: 7100,
      unidad: 'M',
      cuando: 52.4833,
      corre: [52.5833, 53.7833],
      hasta: 56.2,
      y: 1240,
      px: 210
    }, {
      de: 7100,
      a: 7950,
      unidad: 'M',
      cuando: 61.6833,
      corre: [61.7833, 63.2833],
      hasta: 65.5,
      y: 1240,
      px: 210
    }, {
      de: 7950,
      a: 8849,
      unidad: 'M',
      cuando: 79.9167,
      corre: [80.0167, 81.1167],
      hasta: 82.25,
      y: 1240,
      px: 220
    }],
    claves: {
      loco: 'amarillo',
      everest: 'amarillo',
      permiso: 'verde',
      grietas: 'rojo',
      silencio: 'amarillo',
      cumbre: 'amarillo',
      peligroso: 'rojo',
      cuidado: 'verde'
    },
    suena: [['whoosh', 1.5, 0.5], ['golpe', 1.9, 0.35], ['whoosh', 2.9, 0.6], ['golpe', 7.62, 0.8], ['pop', 8, 0.4], ['whoosh', 8.38, 0.4], ['golpe', 10.2867, 0.7], ['whoosh', 10.7667, 0.5], ['whoosh', 12.1667, 0.6], ['rueda', 13.0167, 0.8], ['campana', 14.5167, 0.20], ['campana', 15.6167, 0.16], ['whoosh', 16.3167, 0.4], ['publico', 17.7167, 0.4], ['pop', 20.9167, 0.5], ['whoosh', 26.1167, 0.4], ['whoosh', 30.9, 0.5], ['golpe', 34.1167, 0.2], ['whoosh', 36.0167, 0.4], ['pop', 44.9833, 0.4], ['pop', 53.7833, 0.5], ['golpe', 56.85, 0.5], ['golpe', 57.75, 0.5], ['pop', 63.2833, 0.5], ['whoosh', 68.3667, 0.4], ['whoosh', 73.4667, 0.5], ['campana', 79.2167, 0.3], ['publico', 79.2167, 0.5], ['pop', 81.1167, 0.6], ['whoosh', 84.25, 0.4], ['pop', 90.75, 0.6], ['whoosh', 100.3, 0.5]].concat([28.0667, 44.2833, 45.3833, 53.0833, 62.4833, 66.5, 71.5167, 77.6167].map(function (t) {
      return ['jadeo', t, 0.7];
    })).concat([[0, 0.7], [3, 0.5], [16.4167, 0.4], [23.4667, 0.5], [31, 0.5], [41.0167, 0.5], [49.2833, 0.6], [51.4833, 0.6], [58.6667, 0.9], [61.5833, 1.0], [68.4167, 0.6], [70.7167, 0.6], [76.5167, 0.7], [80.2167, 0.5], [87.2, 1.1], [88.9, 1.1], [92.8, 0.3]].map(function (q) {
      return ['viento', q[0], q[1]];
    }))
  });
  function ESCENAS() {
    return [{
      nombre: 'gancho',
      dur: 4.8,
      vo: 'Si estás loco y algún día quieres subir el monte Everest, mira este video.'
    }, {
      nombre: 'permiso',
      dur: 9.3567,
      vo: 'Antes de subir necesitas la preparación y el permiso, entrenamiento previo, la visa, seguro de rescate y vuelo en avioneta a Lukla.'
    }, {
      nombre: 'base',
      dur: 15.1233,
      vo: 'En la segunda etapa está el trekking al campo base. Aquí te encuentras a 5.364 metros sobre el nivel del mar. Aquí realizas la caminata por el valle Khumbu, pasando por Namche Bazaar para aclimatarte.'
    }, {
      nombre: 'cascada',
      dur: 11.7267,
      vo: 'En la siguiente etapa ya estás en la cascada de hielo de Khumbu. Aquí cruzas el laberinto de bloques de hielo, grietas y escaleras de aluminio antes del amanecer.'
    }, {
      nombre: 'silencio',
      dur: 8.2167,
      vo: 'Luego pasas al Valle del Silencio. En esta etapa te estás aclimatando, estableciéndote en el campamento 1 o 2.'
    }, {
      nombre: 'lhotse',
      dur: 9.4433,
      vo: 'Luego viene la pared del Lhotse. Aquí te encuentras a 7.100 metros sobre el nivel del mar, escalando sobre hielo azul.'
    }, {
      nombre: 'collado',
      dur: 9.76,
      vo: 'Luego pasas a la etapa de Collado Sur, a más de 7.950 metros sobre el nivel del mar. Es el último descanso que vas a tener.'
    }, {
      nombre: 'ataque',
      dur: 10.65,
      vo: 'Pasas al ataque a la cumbre. Aquí es el ascenso nocturno por la cresta sureste, superando el balcón y la cumbre sur para finalmente llegar a la arista final.'
    }, {
      nombre: 'cumbre',
      dur: 3.2433,
      vo: 'Y aquí estás tú, llegando a la cumbre.'
    }, {
      nombre: 'regreso',
      dur: 13.4,
      vo: 'Pero no creas que acaba ahí, porque el regreso es igual de peligroso que la subida, incluso mucho más que la subida. Tómate fotos, presume y luego vuelve lento y con cuidado.'
    }, {
      nombre: 'pregunta',
      dur: 4.7,
      vo: '¿Y tú? ¿Estás tan loco para subir el monte Everest? Te leo en los comentarios.'
    }];
  }
})(window);
