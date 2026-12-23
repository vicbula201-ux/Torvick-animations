/* GENERADO por compilar.js desde alto-de-letras.jsx — no editar a mano. */
/* ============================================================
   ALTO DE LETRAS (diciembre de 2026) — id: alto-de-letras-3d
   La subida en bici de Mariquita al Alto de Letras, en el estilo cine (cine-tomas.jsx), con la voz de Victor recortada de
   1:57 a 1:38 (se sacaron frases enteras que la pantalla muestra; nada se acelero).
   Cada etapa tiene su tierra: el pueblo caliente, los cafetales, Padua, el bosque de niebla, el filo sobre las nubes,
   el paramo y la cima. La maqueta en relieve muestra el perfil (es un dibujo: las alturas intermedias son aproximadas).
   Datos: unos 80 km, de 495 m a cerca de 3.680 m (fastestknowntime.com/route/alto-de-letras-colombia, colombia.travel,
   climbfinder.com; las fuentes dan entre 3.639 y 3.692 m para la cima).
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

  /* ---------------- la ropa y las bicis ---------------- */
  var DORSAL = C.parche({
    arriba: 'LETRAS',
    num: '80'
  });
  var BICI = {
    mochila: false,
    gorra: false,
    polainas: false,
    casco: 'bici',
    manoL: 'agarra',
    manoR: 'agarra',
    colores: {
      camiseta: 0xFFC800,
      casco: 0xF4F1EA,
      short: 0x17181B,
      guantes: 0x17181B,
      zapato: 0xE03A2F
    }
  };
  var de = function (b, o) {
    return Object.assign({}, b, o);
  };
  var FINO = de(BICI, {
    fino: true
  });
  var TONOS = [[0x14905F, 0xF4F1EA, 0x17181B], [0xD9362B, 0x17181B, 0x17181B], [0x3F7FA8, 0xFFC800, 0xE03A2F]];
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
        casco: c[1],
        zapato: c[2]
      }
    };
  });
  var CUADRO = {
      cuadro: 0xD9362B,
      detalle: 0x17181B,
      acople: false
    },
    CB = [{
      cuadro: 0xF4F1EA,
      detalle: 0x17181B,
      acople: false
    }, {
      cuadro: 0x14905F,
      detalle: 0xF4F1EA,
      acople: false
    }, {
      cuadro: 0x3F7FA8,
      detalle: 0x17181B,
      acople: false
    }];
  var Z = C.taller('alto-de-letras-3d', {
    tor: BICI,
    otros: OTROB,
    baja: {},
    parche: DORSAL,
    parches: [12, 27, 34].map(function (n) {
      return C.parche({
        arriba: 'LETRAS',
        num: String(n)
      });
    })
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

  /* ---------------- las luces de cada altura ---------------- */
  var ALBA = luz(LUZ.amanecer, [0.30, 0.16, 0.90], {
    dens: 0.0030,
    blando: 0.02
  });
  var CALOR = luz(LUZ.tropico, [-0.50, 0.52, 0.40], {
    dens: 0.0022,
    solC: 0xFFDCA0,
    solK: 2.0,
    niebla: 0xE6E2C4,
    nieblaSol: 0xFFEAB8
  });
  var DIA = luz(LUZ.tropico, [-0.55, 0.55, 0.40], {
    dens: 0.0013
  });
  var NUBE = {
    sol: [-0.35, 0.72, 0.45],
    solC: 0xF2F2E6,
    solK: 1.05,
    amb: 0xB4C4CC,
    ambK: 0.72,
    hor: 0xC6D0CE,
    horK: 0.55,
    reb: 0x6E7C58,
    rebK: 0.32,
    niebla: 0xC4D0CE,
    nieblaSol: 0xE8EEE8,
    dens: 0.0100,
    blando: 0.05,
    cielo: {
      alto: 0x9DB0BA,
      medio: 0xC0CCCC,
      bajo: 0xD4DCD8,
      halo: 0xF4F4EA,
      haloK: 0.7,
      nubes: 1,
      nube: 0xE8ECEA,
      tam: 2.2
    }
  };
  var FRIO = Object.assign({}, NUBE, {
    sol: [-0.5, 0.55, 0.42],
    solC: 0xEFF2F4,
    solK: 0.98,
    amb: 0x9FB4C6,
    ambK: 0.72,
    reb: 0x8A8058,
    rebK: 0.32,
    niebla: 0xB4C2CA,
    nieblaSol: 0xDCE4E6,
    dens: 0.0072,
    cielo: {
      alto: 0x7F98AA,
      medio: 0xAEBEC6,
      bajo: 0xC8D2D4,
      halo: 0xEEF2F2,
      haloK: 0.6,
      nubes: 1,
      nube: 0xDCE2E4,
      tam: 2.6
    }
  });
  var CIMA = luz(LUZ.dorada, [-0.62, 0.30, 0.55], {
    dens: 0.0008,
    niebla: 0xDCC8B4,
    nieblaSol: 0xFFDDA4
  });

  /* ============================================================
     LAS CARRETERAS: van por z; el barranco queda a la derecha (-x) y la banca de la montaña a la izquierda (+x)
     ============================================================ */
  var MED = 3.4,
    CARRIL = -1.75;
  function via(id, o) {
    o = Object.assign({
      pen: 0.07,
      cur: [[5, 40, 0], [2, 17, 1]],
      sube: 0.8,
      alto: 26,
      cae: 0.7,
      hondo: 40,
      berma: 1.3,
      rug: 1,
      ondas: 9,
      tierra: 0x47682A,
      tierra2: 0x7E8E42,
      asfalto: 0x4E4F52,
      z: [0, 90]
    }, o);
    var R = function (z) {
      var x = 0;
      for (var i = 0; i < o.cur.length; i++) x += o.cur[i][0] * Math.sin(z / o.cur[i][1] + o.cur[i][2]);
      return x;
    };
    var EJE = function (x, z) {
      var dx = R(z + 0.5) - R(z - 0.5);
      return [(x - R(z)) / Math.sqrt(1 + dx * dx), z];
    };
    var ALTO = function (x, z) {
      var d = EJE(x, z)[0],
        a = Math.abs(d),
        y = o.pen * clamp(z, -260, 460);
      if (a < MED) return y - 0.012 * a;
      y -= 0.04 + 0.10 * suave(MED, MED + 1, a);
      var w = a - MED - 0.7;
      if (w <= 0) return y;
      if (d > 0) y += o.alto * (1 - Math.exp(-w * o.sube / Math.max(0.1, o.alto))) * suave(0, 2.2, w);else {
        var v = Math.max(0, w - o.berma);
        y -= o.hondo * (1 - Math.exp(-v * o.cae / Math.max(0.1, o.hondo))) * suave(0, 2, v);
      }
      return y + o.rug * 0.9 * (C.fbm(x * 0.21 + 9, z * 0.21, 4) - 0.42) * suave(0, 4, w) + o.ondas * (C.fbm(x * 0.022 + 4, z * 0.022 + 2, 4) - 0.45) * suave(10, 60, w);
    };
    var V = Object.assign({
      id: id,
      R: R,
      EJE: EJE,
      ALTO: ALTO
    }, o);
    V.lugar = function (z, m) {
      return Object.assign({
        alto: ALTO,
        eje: EJE,
        centro: [R(z), z],
        rumbo: 0,
        largo: [-16, 22],
        ancho: [-10, 10],
        paso: 0.32,
        lejos: 1300,
        suelo: 'pista',
        medio: MED,
        pianoL: false,
        pianoR: false,
        asfalto: o.asfalto,
        arena: o.tierra,
        arena2: o.tierra2
      }, m || {});
    };
    // la distancia al eje (para no sembrar en el asfalto)
    V.libre = function (a, b) {
      return function (x, z) {
        var d = EJE(x, z)[0];
        return d > -(MED + (b == null ? a : b)) && d < MED + a;
      };
    };
    V.pon = function (ob, n, f, m) {
      pone(ob, id + n, f, m);
    };
    return V;
  }
  // la doble linea amarilla y las blancas del borde
  function pintura(ob, V) {
    V.pon(ob, 'raya', function () {
      var L = [],
        z0 = V.z[0] - 50,
        z1 = V.z[1] + 130;
      [[-0.12, 0xF2B705, 0.10], [0.12, 0xF2B705, 0.10], [-3.12, 0xECE8DE, 0.10], [3.12, 0xECE8DE, 0.10]].forEach(function (q) {
        var p = [];
        for (var z = z0; z <= z1; z += 2) p.push([V.R(z) + q[0], z]);
        L.push({
          geo: C.cinta(V.ALTO, p, q[2], q[1], {
            paso: 1.2,
            y: 0.028
          }),
          color: q[1]
        });
      });
      return C.juntar(L);
    }, {
      linea: 0,
      sombra: false
    });
  }
  // la defensa de metal del lado del barranco, con sus postes y sus reflectores
  function defensa(ob, V, z0, z1) {
    V.pon(ob, 'def' + z0, function () {
      var m = new C.Malla(),
        c = C.colorL(0xB8BDC0),
        z,
        x = function (z) {
          return V.R(z) - MED - 0.85;
        },
        y = function (z) {
          return V.ALTO(x(z), z);
        };
      for (z = z0; z < z1; z += 2) {
        var a = [x(z), y(z), z],
          b = [x(z + 2), y(z + 2), z + 2];
        [0.52, 0.68].forEach(function (h) {
          m.viga(add(a, [0, h, 0]), add(b, [0, h, 0]), 0.055, 0.028, c, 3, [0, 1, 0]);
        });
        m.viga(add(a, [0, 0.60, 0]), add(b, [0, 0.60, 0]), 0.05, 0.012, C.colorL(0x8E9296), 3, [0, 1, 0]);
        m.viga(add(a, [-0.07, -0.5, 0]), add(a, [-0.07, 0.72, 0]), 0.05, 0.04, C.colorL(0x7C8084), 3, [0, 0, 1]);
        if (Math.round((z - z0) / 2) % 3 === 0) m.viga(add(a, [0.045, 0.60, -0.06]), add(a, [0.045, 0.60, 0.06]), 0.008, 0.045, C.colorL(0xFFC800), 7, [0, 1, 0]);
      }
      return m.geo();
    }, {
      linea: 0.0012
    });
  }
  // la cerca de los potreros: postes y alambre
  function cerca(ob, V, lado, d, z0, z1) {
    V.pon(ob, 'cer' + lado + z0, function () {
      var m = new C.Malla(),
        P = [];
      for (var z = z0, i = 0; z <= z1; z += 2.6, i++) {
        var x = V.R(z) + lado * (MED + d),
          y = V.ALTO(x, z),
          k = 0.06 * (azar(i * 3) - 0.5);
        m.viga([x, y - 0.3, z], [x + k, y + 1.12, z + k], 0.045, 0.045, C.tonoL(0x7A6248, 0.8 + 0.4 * azar(i)), 0, [0, 0, 1]);
        P.push([x + k, y, z + k]);
      }
      [0.35, 0.68, 1.0].forEach(function (h) {
        for (var i = 0; i < P.length - 1; i++) m.tubo([add(P[i], [0, h, 0]), add(mez(P[i], P[i + 1], 0.5), [0, h - 0.03, 0]), add(P[i + 1], [0, h, 0])], 0.006, C.colorL(0x4A4642), 3, 4);
      });
      return m.geo();
    }, {
      linea: 0.001
    });
  }
  function sierra(ob, id, tonos, alto, hunde, mas) {
    pone(ob, 'si' + id, function () {
      return C.montanas(Object.assign({
        dist: 1050,
        alto: alto,
        sem: 7,
        desde: -178,
        hasta: 178,
        tonos: tonos,
        n: 640,
        hunde: hunde,
        fr: 17
      }, mas || {}));
    }, {
      linea: 0,
      sombra: false
    });
  }
  function sierra2(ob, id, tonos, alto, hunde, mas) {
    pone(ob, 'sj' + id, function () {
      return C.montanas(Object.assign({
        dist: 620,
        alto: alto,
        sem: 23,
        desde: -178,
        hasta: 178,
        tonos: tonos,
        n: 640,
        hunde: hunde,
        fr: 21
      }, mas || {}));
    }, {
      linea: 0,
      sombra: false
    });
  }

  // 1 — la salida de Mariquita: plano, caliente, palmas, platanos y potreros
  var PLANO = via('pl', {
    pen: 0.012,
    cur: [[4, 46, 0.4]],
    sube: 0.10,
    alto: 5,
    cae: 0.10,
    hondo: 4,
    berma: 5,
    ondas: 3,
    rug: 0.5,
    tierra: 0x5E7A2C,
    tierra2: 0x9A9A48
  });
  PLANO.viste = function (ob) {
    pintura(ob, PLANO);
    cerca(ob, PLANO, 1, 3.6, -20, 130);
    cerca(ob, PLANO, -1, 3.6, -20, 130);
    sierra(ob, 'pl', [0x5C7E78, 0x7E9A86], 250, 30);
    var R = PLANO.R,
      A = PLANO.ALTO;
    PLANO.pon(ob, 'pal', function () {
      var L = [];
      for (var z = -20, i = 0; z < 200; z += 9, i++) {
        if (azar(i) < 0.75) L.push([R(z) + 9 + 6 * azar(i * 3), z + 4 * azar(i * 7), 7 + 4 * azar(i * 5), i + 3]);
        if (azar(i + 40) < 0.75) L.push([R(z) - 9 - 7 * azar(i * 4), z + 4 * azar(i * 9), 7 + 4 * azar(i * 6), i + 53]);
      }
      return C.palmeras(L, A, {
        lod: 1
      });
    }, {
      linea: 0.0009
    });
    PLANO.pon(ob, 'pla', function () {
      var L = [];
      for (var i = 0; i < 46; i++) {
        var z = -10 + i * 3.1,
          s = i % 2 ? 1 : -1;
        L.push([R(z) + s * (8.2 + 5 * azar(i * 3)), z + 2 * azar(i), 2.8 + 1.4 * azar(i * 5), i]);
      }
      return C.platanos(L, A, {
        hojas: 8
      });
    }, {
      linea: 0
    });
    PLANO.pon(ob, 'arb', function () {
      return C.arboles(C.regar(16, 5, -55, 60, 10, 210, 7, 13, PLANO.libre(16)).map(function (q) {
        return [q[0], q[1], q[2], q[3]];
      }), A, {
        copa: 6,
        tronco: 0x7A6650
      });
    }, {
      linea: 0.001
    });
    PLANO.pon(ob, 'mat', function () {
      return C.matas(5200, 7, R(20) - 11, R(20) + 11, -6, 78, A, {
        h: [0.10, 0.36],
        tonos: [0x6E8A34, 0x8C9A44, 0x557A2C],
        abre: 0.10,
        evita: PLANO.libre(0.5)
      });
    }, {
      linea: 0,
      sombra: false
    });
  };
  // 2 — la zona cafetera: la banca con hileras de cafe y platano, casas en la ladera
  var CAFE = via('ca', {
    pen: 0.075,
    cur: [[7, 34, 0.2], [2.5, 15, 1]],
    sube: 0.62,
    alto: 34,
    cae: 0.62,
    hondo: 60,
    berma: 1.2,
    ondas: 12,
    tierra: 0x4C6A28,
    tierra2: 0x7A5A36
  });
  CAFE.viste = function (ob) {
    pintura(ob, CAFE);
    defensa(ob, CAFE, -20, 60);
    sierra(ob, 'ca', [0x4E7E54, 0x6C9A62], 330, 60);
    sierra2(ob, 'ca', [0x3F6E3E, 0x5F8E4A], 150, 70);
    var R = CAFE.R,
      A = CAFE.ALTO;
    CAFE.pon(ob, 'caf', function () {
      var L = [];
      for (var h = 0; h < 8; h++) for (var z = -10, i = 0; z < 104; z += 1.30, i++) {
        var k = h * 91 + i,
          x = R(z) + MED + 2.3 + h * 1.95;
        L.push([x + (azar(k * 1.3) - 0.5) * 0.25, z + (azar(k * 1.7) - 0.5) * 0.3, k, h < 2 ? 1 : 0]);
      }
      return C.cafetos(L, A);
    }, {
      linea: 0
    });
    CAFE.pon(ob, 'pla', function () {
      var L = [];
      for (var i = 0; i < 34; i++) {
        var z = -12 + i * 4.3;
        L.push([R(z) + (i % 3 ? MED + 4.6 + 12 * azar(i * 3) : -MED - 3.6 - 5 * azar(i)), z, 3.0 + 1.6 * azar(i * 5), i]);
      }
      return C.platanos(L, A, {
        hojas: 8
      });
    }, {
      linea: 0
    });
    CAFE.pon(ob, 'arb', function () {
      return C.arboles(C.regar(30, 15, -60, 60, 6, 190, 6, 12, CAFE.libre(9, 6)), A, {
        copa: 6
      });
    }, {
      linea: 0.001
    });
    CAFE.pon(ob, 'cas', function () {
      var m = new C.Malla();
      [[30, 78, -115, 0], [27, 36, -100, 1], [-20, 64, 60, 2], [-30, 104, 75, 3], [24, 128, -140, 4], [-36, 40, 70, 5]].forEach(function (q) {
        var x = R(q[1]) + q[0];
        C.casaEn(m, [x, A(x, q[1]) + 0.3, q[1]], q[2], {
          w: 7,
          d: 5.5,
          pisos: q[3] % 2 ? 2 : 1,
          color: [0xF4F1EA, 0xF2C84B, 0xF4F1EA, 0x9CCB8C, 0xF4F1EA, 0xEE8F6A][q[3]],
          borde: [0xC4392E, 0x14905F, 0x2F6FA8, 0xC4392E, 0x14905F, 0x2F6FA8][q[3]],
          sem: q[3] + 2
        });
      });
      return m.geo();
    }, {
      linea: 0.0012
    });
    CAFE.pon(ob, 'mat', function () {
      return C.matas(4600, 9, R(20) - 9, R(20) + 9, -6, 76, A, {
        h: [0.10, 0.34],
        tonos: [0x5E8A34, 0x7C9A3E, 0x4B7A2C],
        abre: 0.10,
        evita: CAFE.libre(0.4)
      });
    }, {
      linea: 0,
      sombra: false
    });
  };
  // 3 — el bosque andino: troncos altos pegados a la ruta, helechos y niebla
  var BOSQUE = via('bo', {
    pen: 0.07,
    cur: [[6, 30, 1.2], [2, 13, 0]],
    sube: 0.75,
    alto: 30,
    cae: 0.55,
    hondo: 36,
    berma: 1.6,
    ondas: 8,
    tierra: 0x3A5426,
    tierra2: 0x5C5230,
    asfalto: 0x3E4144
  });
  BOSQUE.viste = function (ob) {
    pintura(ob, BOSQUE);
    sierra2(ob, 'bo', [0x4C6E54, 0x64866A], 150, 60);
    var R = BOSQUE.R,
      A = BOSQUE.ALTO;
    BOSQUE.pon(ob, 'arb', function () {
      var L = [];
      for (var i = 0; i < 132; i++) {
        var z = -14 + i * 1.06,
          s = i % 2 ? 1 : -1,
          l = Math.floor(i / 2) % 3;
        L.push([R(z) + s * (MED + 2.4 + l * 4.2 + 2.6 * azar(i * 3)), z + 1.2 * azar(i), 9 + 6 * azar(i * 5), i]);
      }
      return C.arboles(L, A, {
        tonos: [0x35602E, 0x48783A, 0x2A5230, 0x5F8A3E, 0x6E8E48],
        copa: 8,
        tronco: 0x5A4A3A
      });
    }, {
      linea: 0.001
    });
    BOSQUE.pon(ob, 'hel', function () {
      return C.helechos(C.regar(620, 31, R(30) - 13, R(30) + 13, -8, 96, 0.55, 1.15, BOSQUE.libre(0.6)), A);
    }, {
      linea: 0
    });
    BOSQUE.pon(ob, 'mto', function () {
      return C.matorral(C.regar(260, 37, R(30) - 17, R(30) + 17, -10, 100, 0.5, 1.5, BOSQUE.libre(1.3)), A, {
        tonos: [0x3E7A34, 0x5A9440, 0x2F6636, 0x7FA84A],
        n: 54
      });
    }, {
      linea: 0
    });
    BOSQUE.pon(ob, 'hea', function () {
      return C.helechos(C.regar(26, 77, R(30) - 12, R(30) + 12, -4, 90, 1.5, 2.1, BOSQUE.libre(2.2)).map(function (q, i) {
        return [q[0], q[1], q[2], q[3], 2.0 + 1.6 * azar(i * 3)];
      }), A, {
        frondas: 13
      });
    }, {
      linea: 0
    });
    BOSQUE.pon(ob, 'pla', function () {
      var L = [];
      for (var i = 0; i < 40; i++) {
        var z = -8 + i * 2.7,
          s = i % 2 ? 1 : -1;
        L.push([R(z) + s * (MED + 1.5 + 1.6 * azar(i * 3)), z, 0.95 + 0.6 * azar(i * 5), i + 9]);
      }
      return C.platanos(L, A, {
        hojas: 10,
        racimo: 0
      });
    }, {
      linea: 0
    });
    BOSQUE.pon(ob, 'mat', function () {
      return C.matas(4600, 11, R(20) - 8, R(20) + 8, -6, 76, A, {
        h: [0.10, 0.36],
        tonos: [0x4B7030, 0x5E8238, 0x38602A],
        abre: 0.10,
        evita: BOSQUE.libre(0.3)
      });
    }, {
      linea: 0,
      sombra: false
    });
  };
  // 4 — el filo: roca de un lado, el vacio y el mar de nubes del otro
  var FILO = via('fi', {
    pen: 0.065,
    cur: [[9, 38, 0.6], [2.5, 16, 0]],
    sube: 1.7,
    alto: 46,
    cae: 1.5,
    hondo: 95,
    berma: 1.0,
    rug: 2.2,
    ondas: 20,
    tierra: 0x5B6638,
    tierra2: 0x7C6E54,
    asfalto: 0x4A4C50
  });
  FILO.viste = function (ob) {
    pintura(ob, FILO);
    defensa(ob, FILO, -24, 110);
    sierra(ob, 'fi', [0x5E7A74, 0x7C948A], 420, 90);
    var R = FILO.R,
      A = FILO.ALTO;
    pone(ob, 'fi-nubes', function () {
      return C.nubes({
        y: -17,
        n: 230,
        x: [-520, -30],
        z: [-120, 560],
        r: [16, 52],
        sem: 3
      });
    }, {
      linea: 0,
      sombra: false
    });
    pone(ob, 'fi-nubes2', function () {
      return C.nubes({
        y: -26,
        n: 90,
        x: [-900, 500],
        z: [330, 1000],
        r: [40, 90],
        sem: 9
      });
    }, {
      linea: 0,
      sombra: false
    });
    FILO.pon(ob, 'pie', function () {
      return C.piedras(C.regar(170, 5, R(30) - 24, R(30) + 26, -16, 130, 0.14, 1.7, FILO.libre(0.6, 0.4)), A, {
        tonos: [0x7A7064, 0x8E8272, 0x635A50]
      });
    }, {
      linea: 0.0013
    });
    FILO.pon(ob, 'arb', function () {
      return C.matorral(C.regar(420, 41, R(30) - 34, R(30) + 34, -24, 150, 0.45, 1.5, FILO.libre(0.9, 1.0)), A, {
        tonos: [0x5E8A3E, 0x7A9E4A, 0x4A7238, 0x8E9A50],
        n: 40
      });
    }, {
      linea: 0
    });
    FILO.pon(ob, 'mat', function () {
      return C.matas(9000, 13, R(24) - 13, R(24) + 14, -10, 96, A, {
        h: [0.14, 0.46],
        tonos: [0x8A8A42, 0x9C9A50, 0x6E7E38],
        abre: 0.10,
        evita: FILO.libre(0.3)
      });
    }, {
      linea: 0,
      sombra: false
    });
  };
  // 5 y 6 — el paramo: lomas de paja dorada con frailejones; la version de los ultimos kilometros es mas parada
  function paramo(id, o) {
    var V = via(id, Object.assign({
      pen: 0.05,
      cur: [[6, 42, 0.3], [2, 17, 0]],
      sube: 0.42,
      alto: 24,
      cae: 0.36,
      hondo: 22,
      berma: 1.5,
      rug: 1.4,
      ondas: 12,
      tierra: 0x7C7440,
      tierra2: 0xA8935A,
      asfalto: 0x44474A
    }, o));
    V.viste = function (ob) {
      pintura(ob, V);
      sierra2(ob, 'pa', [0x6E7258, 0x8A8668], 170, 60);
      sierra(ob, 'pa', [0x7A8684, 0x93A09C], 300, 60);
      var R = V.R,
        A = V.ALTO;
      V.pon(ob, 'fra', function () {
        var L = [];
        for (var i = 0; i < 270; i++) {
          var z = -10 + 118 * azar(i * 2.1 + o.sem),
            s = azar(i * 5 + o.sem) < 0.5 ? 1 : -1,
            d = MED + 1.5 + 19 * Math.pow(azar(i * 3 + o.sem), 1.5);
          L.push([R(z) + s * d, z, 0.30 + 1.6 * Math.pow(azar(i * 7 + o.sem), 1.7), i + o.sem]);
        }
        return C.frailejones(L, A, {
          hojas: 34
        });
      }, {
        linea: 0
      });
      V.pon(ob, 'pie', function () {
        return C.piedras(C.regar(70, 5, R(30) - 20, R(30) + 20, -16, 110, 0.14, 0.9, V.libre(0.8)), A, {
          tonos: [0x7E7A6E, 0x928C7C, 0x6A665C]
        });
      }, {
        linea: 0.0013
      });
      V.pon(ob, 'mat', function () {
        return C.matas(7600, 17, R(24) - 11, R(24) + 11, -8, 84, A, {
          h: [0.20, 0.62],
          tonos: [0xB39A54, 0xC4AC66, 0x96863E, 0x8C8A48],
          abre: 0.16,
          evita: V.libre(0.3)
        });
      }, {
        linea: 0,
        sombra: false
      });
    };
    return V;
  }
  var PARAMO = paramo('pa', {
      sem: 1
    }),
    DURO = paramo('du', {
      sem: 40,
      pen: 0.13,
      cur: [[9, 27, 0.9], [2, 13, 0]],
      sube: 0.7,
      alto: 30,
      cae: 0.75,
      hondo: 40
    });

  /* ---------------- los pueblos: Mariquita y Padua ---------------- */
  function pueblo(id, o) {
    var V = via(id, Object.assign({
        cur: [[0.01, 40, 0]],
        sube: 0.0,
        alto: 0.1,
        cae: 0,
        hondo: 0.1,
        berma: 30,
        rug: 0,
        ondas: 0,
        tierra: 0xA39C8E,
        tierra2: 0x8E887C,
        asfalto: 0x55565A
      }, o)),
      A = V.ALTO,
      F = MED + 1.75;
    V.viste = function (ob) {
      V.pon(ob, 'cas', function () {
        var m = new C.Malla();
        C.cuadra(m, function () {
          return F;
        }, -30, 96, 1, A, {
          sem: o.sem,
          pisos: o.pisos
        });
        C.cuadra(m, function () {
          return -F;
        }, -30, 96, -1, A, {
          sem: o.sem + 7,
          pisos: o.pisos
        });
        [-1, 1].forEach(function (l) {
          for (var z = -30; z < 96; z += 3) m.viga([l * (MED + 0.9), A(0, z) + 0.02, z], [l * (MED + 0.9), A(0, z + 3) + 0.02, z + 3], 0.92, 0.11, C.tonoL(0xB4AC9C, 0.92 + 0.12 * azar(z)), 0);
        });
        return m.geo();
      }, {
        linea: 0.0012
      });
      V.pon(ob, 'igl', function () {
        return C.iglesia([o.igl || 0, A(0, 104), 106], 180);
      }, {
        linea: 0.0011
      });
      V.pon(ob, 'gen', function () {
        var L = [];
        for (var i = 0; i < 26; i++) {
          var s = i % 2 ? 1 : -1,
            z = 2 + i * 3.1 + 2 * azar(i);
          L.push([s * (MED + 0.75 + 0.4 * azar(i * 3)), z, -90 * s + 60 * (azar(i * 7) - 0.5), i * 3.3 + o.sem]);
        }
        return C.publico(L, function (x, z) {
          return A(x, z) + 0.12;
        }, {
          lod: 0,
          festeja: 0.45,
          sem: o.sem
        });
      }, {
        linea: 0.0011
      });
      V.pon(ob, 'mac', function () {
        var L = [];
        for (var i = 0; i < 9; i++) L.push([(i % 2 ? 1 : -1) * (11.5 + 4 * azar(i)), 6 + i * 11, 8 + 3 * azar(i * 3), i + 2]);
        return C.palmeras(L, A, {
          lod: 1
        });
      }, {
        linea: 0.0009
      });
      V.pon(ob, 'luz', function () {
        var m = new C.Malla();
        [-1, 1].forEach(function (s) {
          for (var z = -24; z < 96; z += 15) {
            m.viga([s * (MED + 1.5), A(0, z), z], [s * (MED + 1.5), A(0, z) + 6.8, z], 0.075, 0.075, C.colorL(0x8E887C), 0, [0, 0, 1]);
            m.viga([s * (MED + 1.0), A(0, z) + 6.4, z], [s * (MED + 2.0), A(0, z) + 6.4, z], 0.04, 0.04, C.colorL(0x6E4A2C), 0);
            if (z + 15 < 96) [0.9, 1.9].forEach(function (d) {
              m.tubo([[s * (MED + d), A(0, z) + 6.45, z], [s * (MED + d), A(0, z + 7) + 6.0, z + 7.5], [s * (MED + d), A(0, z + 15) + 6.45, z + 15]], 0.012, C.colorL(0x2B2827), 0, 4);
            });
          }
        });
        return m.geo();
      }, {
        linea: 0.0009
      });
      pintura(ob, V);
      sierra(ob, id, o.sierra || [0x5C7E78, 0x7E9A86], o.sierraA || 250, 30);
    };
    return V;
  }
  var MARIQ = pueblo('mq', {
      pen: 0.010,
      sem: 2
    }),
    PADUA = pueblo('pd', {
      pen: 0.055,
      sem: 9,
      pisos: 2,
      sierra: [0x4E7E54, 0x6C9A62],
      sierraA: 380,
      igl: -4
    });

  /* ============================================================
     PEDALEAR
     ============================================================ */
  function rueda(V, o, f) {
    var B = C.ciclista(Object.assign({
      suelo: V.ALTO,
      v: 6,
      cad: 1.15,
      agacha: 0.4,
      ruta: function (s) {
        var z = o.z + s;
        return [V.R(z) + (o.d == null ? CARRIL : o.d), z];
      }
    }, o));
    f = f || {};
    return Object.assign({
      modelo: BICI,
      B: B,
      bici: CUADRO,
      pose: function (t) {
        var R = C.pedalea(t, B);
        return f.retoca ? f.retoca(R.pose, t, R) : R.pose;
      }
    }, f);
  }
  function OTRO(V, i, o, f) {
    return rueda(V, Object.assign({
      v: 6,
      cad: 1.2
    }, o), Object.assign({
      modelo: OTROB[i % 3],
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
  function ponRuedas(ob, to, u) {
    to.figs.forEach(function (g, i) {
      if (g.f.B) C.ponBici(ob, 'bk' + i, C.pedalea(u, g.f.B), g.f.bici);
    });
  }
  function junto(to, u, i, v) {
    var R = C.pedalea(u, to.figs[i || 0].f.B),
      a = R.rum;
    return [R.o[0] + Math.cos(a) * v[0] + Math.sin(a) * v[2], R.o[1] + v[1], R.o[2] - Math.sin(a) * v[0] + Math.cos(a) * v[2]];
  }
  var conf = function (t) {
    return {
      boca: 'sonrisa',
      cejas: 0.35,
      parpado: C.parpado(t, 0.3)
    };
  };
  var ESF = function (t) {
    return {
      boca: 'dientes',
      cejas: 0.9,
      parpado: Math.max(0.25, C.parpado(t, 0.5))
    };
  };
  var CANSA = function (t) {
    return {
      boca: 'abierta',
      abre: 0.45 + 0.35 * Math.sin(t * 7.5) + 0.12,
      cejas: 0.7,
      alza: 0.35,
      parpado: Math.max(0.42, C.parpado(t, 0.5))
    };
  };
  var BROMA = function (t) {
    return {
      boca: 'abierta',
      abre: 0.75 + 0.2 * Math.sin(t * 21),
      feliz: false,
      cejas: -0.2,
      alza: 0.8,
      ojos: 1.10,
      parpado: 0
    };
  };
  // una toma de ruta: p y m son [antes, despues] en los ejes de la bici (x a la izquierda, y arriba, z adelante)
  function R(a, b, n, V, r, o) {
    var pos = o.pos || r.z + (r.v || 6) * (o.desde == null ? 0.8 : o.desde);
    Z.escena(a, b, n, Object.assign({
      lugar: V.lugar(pos, o.lug),
      desde: 0.8,
      n: o.n,
      sombraR: 2.6
    }, o, {
      figuras: [rueda(V, r, {
        modelo: o.modelo || BICI,
        cara: o.cara || conf,
        sudor: o.sudor,
        retoca: o.retoca
      })].concat(o.otros || []),
      objetos: function (u, t, ob, Fs, to, q) {
        V.viste(ob);
        ponRuedas(ob, to, u);
        if (o.mas) o.mas(u, t, ob, Fs, to, q);
      },
      cam: function (q, t, u, Fs, to) {
        var e = o.lineal ? q : suave(-0.06, 1.06, q),
          m = mano(t, o.pulso == null ? 0.014 : o.pulso, a),
          F = o.fija != null ? o.fija : u,
          p = add(junto(to, o.fija != null ? F : u, 0, mez(o.p[0], o.p[1], e)), m),
          w = junto(to, u, 0, mez(o.m[0], o.m[1], e)),
          f = o.fov || [48, 48];
        return {
          p: p,
          m: w,
          fov: lerp(f[0], f[1], e),
          foco: o.foco ? lerp(o.foco[0], o.foco[1], e) : ve.largo(sub(w, p)),
          ap: o.ap == null ? 0.006 : o.ap,
          rola: o.rola ? lerp(o.rola[0], o.rola[1], e) : 0,
          cerca: o.cerca || 0.05,
          libre: o.libre,
          piso: o.piso
        };
      }
    }));
  }
  // una bici quieta: apoyada en su pie, con el rumbo y el ladeo que se le pida
  function quieta(ob, id, p, ry, lado, o, cab) {
    C.ponBici(ob, id, {
      M: C.Mr(p, cab || 0, ry, lado || 0),
      rueda: 0.6,
      pedal: 1.9
    }, o || CUADRO);
  }
  // la mano toma algo: lleva la mano S y devuelve la pose
  function salpicaR(e, u, to, k) {
    var B = to.figs[0].f.B;
    [-0.415, 0.585].forEach(function (dz, j) {
      for (var i = 0; i < 26 * k; i++) {
        var vi = 0.38,
          n = Math.floor(u / vi + azar(i * 3 + j)),
          te = (u / vi + azar(i * 3 + j) - n) * vi,
          s = i * 5.1 + n * 7.7 + j * 31,
          t0 = u - te,
          o = junto(to, t0, 0, [0, 0.10, dz - 0.33]);
        if (te < 0) continue;
        e(o[0] + (azar(s) - 0.5) * 0.7 * te, o[1] + (1.5 + 1.3 * azar(s + 1)) * te - 4.9 * te * te, o[2] - (azar(s + 2) * 1.4 - 0.2 - B.v * 0.6) * te, 0.005 + 0.004 * azar(s + 3), 0, 1, 1, 0, 0.82, 0.88, 0.92, 0.8 * (1 - te / vi));
      }
    });
  }
  // las rayas del viento
  function rafaga(e, u, c, n, dir, k) {
    for (var i = 0; i < n; i++) {
      var s = i * 7.3,
        L = 9,
        x0 = (azar(s) * L + u * (9 + 6 * azar(s + 3))) % L - L / 2,
        y = (azar(s + 1) - 0.25) * 3,
        z = (azar(s + 2) - 0.5) * 7;
      for (var j = 0; j < 16; j++) e(c[0] + dir[0] * (x0 - j * 0.05) + dir[2] * z, c[1] + y + 0.05 * Math.sin((x0 - j * 0.05) * 2 + s), c[2] + dir[2] * (x0 - j * 0.05) - dir[0] * z, 0.011 * (1 - j / 22), 0, 1, 1, 0, 0.95, 0.97, 0.98, (k || 0.5) * (1 - j / 16));
    }
  }

  /* ============================================================
     LA MAQUETA: un corte de la cordillera con el perfil de la subida (1 unidad = 6,7 km de ruta)
     ============================================================ */
  var KMS = [[0, 495], [5, 560], [10, 860], [16, 1250], [21, 1470], [25, 1380], [30, 1600], [36, 1900], [40, 2030], [44, 1960], [49, 2160], [54, 2350], [60, 2640], [66, 3010], [71, 3420], [74, 3380], [77, 3540], [80.6, 3680]],
    LM = 12,
    HM = 3.7;
  function altoKm(k) {
    return (curva(KMS, clamp(k, 0, 80.6)) - 300) / 3380 * HM;
  }
  function kmX(x) {
    return (LM / 2 - x) / LM * 80.6;
  }
  function zR(k) {
    return -0.10 + 0.34 * Math.sin(k * 0.46) * suave(0, 12, k) + 0.16 * Math.sin(k * 1.1);
  }
  function altoM(x, z) {
    var k = kmX(x),
      h = altoKm(k),
      d = z - zR(k),
      a = Math.abs(d),
      v = suave(0.10, 0.9, a),
      at = d > 0 ? 1 : 0;
    return Math.max(0.05, h + v * ((at ? 0.55 : -0.42) * a * (0.35 + 0.65 * h / HM) + 0.62 * (C.fbm(x * 1.1 + 3, z * 1.1 + 5, 4) - 0.46) * (0.35 + h / HM)) + 0.10 * (C.fbm(x * 4, z * 4, 3) - 0.5) * v);
  }
  function MAQUETA() {
    var m = new C.Malla(),
      nx = 300,
      nz = 74,
      z0 = -1.35,
      z1 = 1.75,
      H = C.colorL,
      mx = C.mezclaL,
      ids = [],
      i,
      j,
      T = [H(0x86A83E), H(0x3F7E36), H(0x2C6A3A), H(0xB79E56), H(0x9A8E7A)];
    var tono = function (h, f) {
      var u = clamp(h / HM + (f - 0.5) * 0.10, 0, 1) * 4,
        a = Math.min(3, Math.floor(u));
      return mx(T[a], T[a + 1], suave(0.2, 0.8, u - a));
    };
    for (j = 0; j <= nz; j++) for (i = 0; i <= nx; i++) {
      var x = lerp(-LM / 2, LM / 2, i / nx),
        z = lerp(z0, z1, j / nz),
        h = altoM(x, z),
        e = 0.03,
        n = norma([altoM(x - e, z) - altoM(x + e, z), 2 * e, altoM(x, z - e) - altoM(x, z + e)]),
        f = C.fbm(x * 2.3, z * 2.3 + 7, 3),
        c = tono(h, f),
        os = 0.78 + 0.4 * f;
      ids.push(m.v([x, h, z], n, {
        r: c.r * os,
        g: c.g * os,
        b: c.b * os
      }, 0, 0.7 + 0.3 * n[1]));
    }
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      var q = j * (nx + 1) + i;
      m.cuad(ids[q], ids[q + nx + 1], ids[q + nx + 2], ids[q + 1]);
    }
    // el corte de adelante y los costados: capas de tierra
    var capa = [0x6B4A30, 0x8A6240, 0xA87E52, 0xC79C68],
      corte = function (P, n) {
        for (var s = 0; s < 8; s++) {
          var ant = null;
          P.forEach(function (p) {
            var h = altoM(p[0], p[1]),
              y0 = -0.45 + (h + 0.45) * s / 8,
              y1 = -0.45 + (h + 0.45) * (s + 1) / 8,
              w = 0.03 * Math.sin(p[0] * 3 + s),
              c = H(capa[(s * 3 + 1) % 4]),
              a = m.v([p[0], y0 + (s ? w : 0), p[1]], n, c, 0, 0.9),
              b = m.v([p[0], y1 + (s < 7 ? 0.03 * Math.sin(p[0] * 3 + s + 1) : 0), p[1]], n, c, 0, 0.95);
            if (ant) m.cuad(ant[0], a, b, ant[1]);
            ant = [a, b];
          });
        }
      };
    var fr = [];
    for (i = 0; i <= nx; i++) fr.push([lerp(-LM / 2, LM / 2, i / nx), z0]);
    corte(fr.reverse(), [0, 0, -1]);
    [-1, 1].forEach(function (s) {
      var L = [];
      for (j = 0; j <= nz; j++) L.push([s * LM / 2, lerp(z0, z1, j / nz)]);
      corte(s > 0 ? L.reverse() : L, [s, 0, 0]);
    });
    m.viga([-LM / 2 - 0.12, -0.55, (z0 + z1) / 2], [LM / 2 + 0.12, -0.55, (z0 + z1) / 2], (z1 - z0) / 2 + 0.12, 0.12, H(0x17181B), 12);
    return m.geo();
  }
  // lo que lleva la maqueta encima: arbolitos segun la altura, las casitas de cada pueblo, el hielo de la cima y jirones de nube
  function ADORNOS() {
    var m = new C.Malla(),
      i,
      n = 0;
    for (i = 0; i < 1400 && n < 420; i++) {
      var x = lerp(-LM / 2 + 0.1, LM / 2 - 0.1, azar(i * 1.7)),
        z = lerp(-1.28, 1.68, azar(i * 2.9 + 1)),
        k = kmX(x),
        d = Math.abs(z - zR(k)),
        h = altoM(x, z) / HM;
      if (d < 0.20 || h > 0.86 || azar(i * 3.3) > 1.25 - h * 1.1) continue;
      n++;
      var r = 0.045 + 0.045 * azar(i * 5),
        t = C.colorL(h < 0.25 ? [0x5E9A34, 0x7DB23E][n % 2] : h < 0.62 ? [0x2F7038, 0x3E8440][n % 2] : 0x8C9A50);
      m.tubo([[x, altoM(x, z) - 0.02, z], [x, altoM(x, z) + r * 1.2, z]], 0.012, C.colorL(0x6B5643), 0, 5);
      C.bulto(m, [x, altoM(x, z) + r * 1.9, z], r, i, t, 10, {
        d: 1,
        ru: 0.5,
        ey: h < 0.25 ? 0.9 : 1.35,
        mece: 0.1
      });
    }
    [[0.9, 9], [21.5, 7], [40.2, 8], [50, 5], [80, 3]].forEach(function (q, a) {
      for (var j = 0; j < q[1]; j++) {
        var k = clamp(q[0] + (azar(a * 9 + j) - 0.45) * 4.2, 0.5, 80),
          x = LM / 2 - k / 80.6 * LM,
          z = zR(k) + (j % 2 ? 1 : -1) * (0.17 + 0.16 * azar(a * 5 + j * 3)),
          y = altoM(x, z),
          w = 0.055;
        m.viga([x - w, y + 0.03, z], [x + w, y + 0.03, z], 0.045, 0.055, C.colorL([0xF6F1E6, 0xF2C84B, 0xF6F1E6, 0x8CC4C0][j % 4]), 0);
        [-1, 1].forEach(function (l) {
          m.viga([x - w * 1.2, y + 0.108, z + l * 0.026], [x + w * 1.2, y + 0.108, z + l * 0.026], 0.036, 0.007, C.colorL(0xC4502E), 0, [0, 0.8, l * 0.6]);
        });
      }
    });
    for (i = 0; i < 26; i++) {
      var kn = 47 + 14 * azar(i * 3.1),
        xn = LM / 2 - kn / 80.6 * LM,
        zn = lerp(-1.0, 1.6, azar(i * 7));
      C.bulto(m, [xn, altoKm(kn) + 0.62 + 0.28 * azar(i * 5), zn], 0.13 + 0.15 * azar(i * 9), i * 3, C.colorL(0xFFFFFF), 0, {
        d: 2,
        ru: 0.35,
        ey: 0.48
      });
    }
    return m.geo();
  }
  // la mesa de madera del taller
  function TABLON() {
    var m = new C.Malla();
    for (var i = 0; i < 15; i++) m.viga([-13, -0.76, -6.6 + i * 1.0], [13, -0.76, -6.6 + i * 1.0], 0.492, 0.05, C.tonoL(0xA8815A, 0.82 + 0.34 * azar(i * 3)), 0);
    return m.geo();
  }
  function enRuta(k) {
    var x = LM / 2 - k / 80.6 * LM,
      z = zR(k);
    return [x, altoM(x, z) + 0.035, z];
  }
  function trazo(ob, id, k0, k1, color, r) {
    if (k1 - k0 < 0.3) return;
    var L = [],
      n = Math.max(3, Math.round((k1 - k0) * 3.5));
    for (var i = 0; i <= n; i++) L.push(enRuta(lerp(k0, k1, i / n)));
    var m = new C.Malla();
    m.tubo(L, r, C.colorL(color), 7, 8);
    ob.push({
      id: id,
      geo: m.geo(),
      linea: 0.0016,
      suelta: true
    });
  }
  function alfiler(ob, id, p, color, t, cuando, k) {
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
      M: C.Mt([p[0], p[1] + y, p[2]], 0, k || 1),
      linea: 0.0016
    });
  }
  var MESA = {
      alto: function () {
        return -0.95;
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-10, 10],
      ancho: [-10, 10],
      paso: 2,
      lejos: 300,
      suelo: 'pasto',
      arena: 0xE8C98A,
      arena2: 0xE8C98A
    },
    PLATO = {
      sol: [0.42, 0.62, -0.55],
      solC: 0xFFF0D2,
      solK: 1.75,
      amb: 0xD8E4F0,
      ambK: 0.62,
      hor: 0xF0E2C4,
      horK: 0.55,
      reb: 0xE8C98A,
      rebK: 0.35,
      niebla: 0xF2D9A4,
      nieblaSol: 0xFFE9BC,
      dens: 0.030,
      blando: 0.03,
      cielo: {
        alto: 0xF2D9A4,
        medio: 0xF2D9A4,
        bajo: 0xF2D9A4,
        halo: 0xFFF2D0,
        haloK: 0.6,
        nubes: 0,
        nube: 0xffffff,
        tam: 1
      }
    };
  function maqueta(a, b, n, o) {
    Z.escena(a, b, n, Object.assign({
      luz: PLATO,
      lugar: MESA,
      figuras: [],
      tau: function (t) {
        return t;
      },
      sombra: function () {
        return [0, 0, 0, 8.5];
      }
    }, o, {
      objetos: function (u, t, ob, Fs, to, q) {
        pone(ob, 'maqueta', MAQUETA, {
          linea: 0.0012
        });
        pone(ob, 'adornos', ADORNOS, {
          linea: 0.0009
        });
        pone(ob, 'tablon', TABLON, {
          linea: 0.0009
        });
        o.objetos(u, t, ob, q);
      }
    }));
  }

  /* ============================================================
     LOS CARTELES DE LA RUTA
     ============================================================ */
  var VERDE = '#0E7A4B';
  function pueblito(id, a, b) {
    return C.senal(id, [[a, 0.40, '#FFFFFF', '', b ? 0.36 : 0.5]].concat(b ? [[b, 0.22, '#FFC800', '700 ', 0.74]] : []), 2.5, 1.0, {
      fondo: VERDE,
      y: 1.9
    });
  }
  function pendiente() {
    return C.senal('pen', [], 0.95, 0.95, {
      fondo: '#FFC800',
      borde: '#14110F',
      y: 1.75,
      postes: 1,
      pinta: function (c, W, H) {
        c.fillStyle = '#14110F';
        c.beginPath();
        c.moveTo(150, 800);
        c.lineTo(880, 800);
        c.lineTo(880, 330);
        c.closePath();
        c.fill();
        c.lineWidth = 34;
        c.strokeStyle = '#14110F';
        [[330, 560], [560, 415]].forEach(function (p) {
          c.beginPath();
          c.arc(p[0], p[1], 78, 0, 7);
          c.stroke();
        });
        c.lineWidth = 26;
        c.beginPath();
        c.moveTo(330, 560);
        c.lineTo(400, 400);
        c.lineTo(560, 415);
        c.moveTo(400, 400);
        c.lineTo(520, 300);
        c.stroke();
      }
    });
  }
  // el cartel de la cima: tabla grande sobre dos troncos y un muro de piedra
  var CS = null;
  function cartelCima() {
    if (CS) return CS;
    var m = new C.Malla(),
      W = 5.6,
      H = 1.75,
      y = 1.62;
    [-1, 1].forEach(function (s) {
      m.tubo([[s * 2.35, -0.4, -0.12], [s * 2.35, 2, -0.12], [s * 2.35, 3.75, -0.12]], 0.13, C.colorL(0x6E4A2C), 0, 10);
    });
    m.viga([-W / 2 - 0.09, y + H / 2, -0.03], [W / 2 + 0.09, y + H / 2, -0.03], 0.05, H / 2 + 0.09, C.colorL(0x5A3A22), 0);
    for (var i = 0; i < 26; i++) {
      var a = i % 13,
        f = Math.floor(i / 13);
      C.bulto(m, [-3 + a * 0.5 + 0.25 * f, 0.22 + 0.34 * f, -0.05 + 0.10 * (azar(i) - 0.5)], 0.29 + 0.05 * azar(i * 3), i * 2.3, C.colorL([0x8E887C, 0x7A7468, 0xA29A8A][i % 3]), 0, {
        d: 2,
        ru: 0.4,
        ey: 0.75
      });
    }
    var g = m.geo(),
      T = global.THREE,
      L = C.juntar([{
        geo: new T.BoxGeometry(W, H, 0.03),
        color: 0xFFFFFF,
        tipo: 8,
        p: [0, y + H / 2, 0.045]
      }]);
    var tx = C.cartel(2048, 640, function (c, w, h) {
      c.fillStyle = '#0E7A4B';
      c.fillRect(0, 0, w, h);
      c.strokeStyle = '#FFFFFF';
      c.lineWidth = 16;
      c.strokeRect(26, 26, w - 52, h - 52);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillStyle = '#FFFFFF';
      c.font = '232px "Archivo Black", Arial Black, Arial';
      c.fillText('ALTO DE LETRAS', w / 2, 240, w * 0.92);
      c.fillStyle = '#FFC800';
      c.font = '150px "Archivo Black", Arial Black, Arial';
      c.fillText('3.680 M', w / 2 - 440, 470);
      c.fillStyle = '#FFFFFF';
      c.font = '700 92px "Barlow Semi Condensed", Arial';
      c.fillText('SOBRE EL NIVEL DEL MAR', w / 2 + 400, 474, 900);
    });
    return CS = {
      palos: g,
      tabla: L,
      cartel: tx,
      cartelA: [-W / 2, y, W, H]
    };
  }

  /* ---------------- la cima ---------------- */
  var CIMAV = via('ci', {
    pen: 0.03,
    cur: [[3, 40, 0]],
    sube: 0.10,
    alto: 5,
    cae: 0.12,
    hondo: 14,
    berma: 11,
    rug: 0.8,
    ondas: 7,
    tierra: 0x86794A,
    tierra2: 0xB09A60,
    asfalto: 0x4A4C50
  });
  var PC = [CIMAV.R(40) - 8.2, 40]; // donde esta el cartel (del lado del filo; mira a -z y a la ruta)
  function yC(x, z) {
    return CIMAV.ALTO(x, z);
  }
  function cima(ob, u) {
    var V = CIMAV,
      A = V.ALTO;
    pintura(ob, V);
    sierra(ob, 'ci', [0x7E8E96, 0x9AA6A8], 260, 60);
    var S = cartelCima(),
      M = C.Mt([PC[0], A(PC[0], PC[1]) - 0.05, PC[1]], 180, 1);
    ob.push({
      id: 'cspalos',
      geo: S.palos,
      M: M,
      linea: 0.0014
    });
    ob.push({
      id: 'cstabla',
      geo: S.tabla,
      M: M,
      cartel: S.cartel,
      cartelA: S.cartelA,
      linea: 0.0014
    });
    ob.push({
      id: 'ruiz',
      geo: una('ruiz', NEVADO),
      M: C.Mt([-260, -60, 760], 0, 1),
      linea: 0,
      sombra: false
    });
    pone(ob, 'ci-nubes', function () {
      return C.nubes({
        y: -34,
        n: 150,
        x: [-760, -60],
        z: [40, 760],
        r: [22, 66],
        sem: 5,
        tonos: [0xFFEBD2, 0xC9C6D8]
      });
    }, {
      linea: 0,
      sombra: false
    });
    C.flamea(ob, 'col', u, {
      p: [PC[0] + 3.75, A(PC[0] + 3.75, 40.4), 40.4],
      alto: 5.6,
      w: 2.0,
      h: 1.34,
      dir: [0.80, -0.60],
      fuerza: 0.9
    });
    C.flamea(ob, 'tol', u + 3, {
      p: [PC[0] - 3.75, A(PC[0] - 3.75, 40.4), 40.4],
      alto: 5.0,
      w: 1.7,
      h: 1.14,
      franjas: [[0.333, 0xF4F1EA], [0.667, 0x2F8A4E], [1.01, 0xF4F1EA]],
      dir: [0.80, -0.60],
      fuerza: 0.9
    });
    V.pon(ob, 'fra', function () {
      var L = [];
      for (var i = 0; i < 90; i++) {
        var z = 4 + 74 * azar(i * 2.1),
          s = azar(i * 5) < 0.35 ? 1 : -1,
          x = V.R(z) + s * (MED + 2 + 20 * azar(i * 3));
        if (Math.abs(x - PC[0]) < 5.2 && z > 26 && z < 42 || Math.abs(x - MB[0]) < 3.2 && z > 45.5 && z < 55) continue;
        L.push([x, z, 0.5 + 1.5 * Math.pow(azar(i * 7), 1.3), i]);
      }
      return C.frailejones(L, A, {
        hojas: 34
      });
    }, {
      linea: 0
    });
    V.pon(ob, 'mat', function () {
      return C.matas(6400, 17, V.R(30) - 20, V.R(30) + 9, 14, 64, A, {
        h: [0.14, 0.46],
        tonos: [0xB39A54, 0xC4AC66, 0x96863E],
        abre: 0.16,
        evita: function (x, z) {
          return V.libre(0.3)(x, z) || Math.abs(x - PC[0]) < 3.6 && z > 30 && z < 40.4 || Math.abs(x - MB[0]) < 1.5 && z > 49 && z < 52;
        }
      });
    }, {
      linea: 0,
      sombra: false
    });
    V.pon(ob, 'cas', function () {
      var m = new C.Malla(),
        x = V.R(62) + 12.5;
      C.casaEn(m, [x, A(x, 62) + 0.2, 62], -110, {
        w: 9,
        d: 6,
        pisos: 1,
        color: 0xF4F1EA,
        borde: 0xC4392E,
        sem: 3
      });
      return m.geo();
    }, {
      linea: 0.0012
    });
  }
  // el Nevado del Ruiz: ancho, con el casquete de hielo y su fumarola
  function NEVADO() {
    var m = new C.Malla(),
      n = 130,
      k = 34,
      ids = [],
      roca = C.colorL(0x7E7272),
      roca2 = C.colorL(0x9A8A80),
      hielo = C.colorL(0xF6F8FA),
      i,
      j,
      P = function (i, j) {
        var a = i / n * 6.2832,
          u = j / k,
          r = lerp(520, 20, Math.pow(u, 0.82)),
          ca = Math.cos(a),
          sa = Math.sin(a),
          h = 225 * (0.30 * u + 0.70 * suave(0, 1.05, u)) * (1 + 0.05 * Math.sin(a * 3 + 1) * (1 - u)) + 34 * (C.fbm(ca * 3 + u * 3 + 5, sa * 3 + u * 2, 4) - 0.5) * suave(0, 0.3, u) * suave(1.1, 0.7, u);
        return [ca * r, h, sa * r * 0.8];
      };
    for (j = 0; j <= k; j++) for (i = 0; i <= n; i++) {
      var p = P(i, j),
        nn = norma(cruz(sub(P(i, Math.min(k, j + 0.5)), P(i, Math.max(0, j - 0.5))), sub(P(i + 0.5, j), P(i - 0.5, j))));
      if (nn[1] < 0) nn = mul(nn, -1);
      var f = C.fbm(i * 0.23, j * 0.4, 3),
        e = suave(0.52, 0.60, j / k + (f - 0.5) * 0.30),
        c = C.mezclaL(C.mezclaL(roca, roca2, f), hielo, e);
      ids.push(m.v(p, nn, c, 0, 1));
    }
    for (j = 0; j < k; j++) for (i = 0; i < n; i++) {
      var q = j * (n + 1) + i;
      m.cuad(ids[q], ids[q + n + 1], ids[q + n + 2], ids[q + 1]);
    }
    return m.geo();
  }
  function fumarola(e, t) {
    for (var i = 0; i < 18; i++) {
      var u = (t * 0.05 + i / 18) % 1;
      e(-262 + 120 * u * u, 184 + 130 * Math.pow(u, 0.8), 755, 14 + 60 * u, i * 1.3 + u, 1, 0, i * 3.7, 0.92, 0.86, 0.84, 0.42 * (1 - u) * suave(0, 0.1, u));
    }
  }

  /* ---------------- objetos de mano ---------------- */
  function obj(id, f) {
    return una('ob-' + id, f);
  }
  function BIDON() {
    return obj('bidon', function () {
      var k = K.prim,
        T = global.THREE;
      return C.juntar([{
        prims: [k.cono([0, -0.095, 0], [0, 0.03, 0], 0.036, 0.036, 'libre', 0.01), k.cono([0, 0.045, 0], [0, 0.075, 0], 0.032, 0.036, 'libre', 0.01)],
        color: 0xF4F1EA,
        tipo: 3,
        res: 0.007
      }, {
        geo: new T.CylinderGeometry(0.0366, 0.0366, 0.05, 24, 1, true),
        color: 0xD9362B,
        tipo: 3,
        p: [0, -0.045, 0]
      }, {
        geo: new T.CylinderGeometry(0.030, 0.037, 0.022, 24),
        color: 0xD9362B,
        tipo: 3,
        p: [0, 0.092, 0]
      }, {
        geo: new T.CylinderGeometry(0.011, 0.013, 0.03, 14),
        color: 0x17181B,
        tipo: 3,
        p: [0, 0.115, 0]
      }]);
    });
  }
  function BANANO() {
    return obj('ban', function () {
      var m = new C.Malla(),
        P = [],
        i;
      for (i = 0; i <= 14; i++) {
        var a = lerp(-0.62, 0.62, i / 14);
        P.push([0.20 * (1 - Math.cos(a)) - 0.01, 0.20 * Math.sin(a), 0]);
      }
      m.tubo(P, function (u) {
        return 0.0205 * (0.55 + 0.45 * Math.sin(Math.PI * clamp(u * 0.92 + 0.10, 0, 1)));
      }, C.colorL(0xF2E3B0), 1, 12);
      m.tubo(P.slice(0, 8), function (u) {
        return 0.0240 * (0.45 + 0.55 * Math.sin(Math.PI * clamp(u * 0.7 + 0.08, 0, 1)));
      }, C.colorL(0xF2C12E), 1, 12);
      for (i = 0; i < 4; i++) {
        var b = i / 4 * 6.283 + 0.4,
          o = P[7],
          d = [Math.cos(b), 0, Math.sin(b)];
        m.tubo([add(o, mul(d, 0.017)), add(o, add(mul(d, 0.050), [0, 0.010, 0])), add(o, add(mul(d, 0.066), [0, -0.055, 0]))], function (u) {
          return 0.019 * (1 - 0.6 * u);
        }, C.colorL(i % 2 ? 0xF2C12E : 0xF4E6B8), 1, 6);
      }
      return m.geo();
    });
  }
  function TAZA() {
    return obj('taza', function () {
      var m = new C.Malla(),
        c = C.colorL(0xF4F1EA),
        r = C.colorL(0xD9362B);
      m.tubo([[0, 0, 0], [0, 0.002, 0], [0, 0.03, 0], [0, 0.074, 0], [0, 0.080, 0]], function (u) {
        return u < 0.1 ? 0.034 : lerp(0.037, 0.043, u);
      }, c, 12, 28);
      m.tubo([[0, 0.066, 0], [0, 0.074, 0]], 0.0436, r, 12, 28);
      disco(m, [0, 0.0735, 0], 0.0415, 0x4A2A16);
      var P = [];
      for (var i = 0; i <= 12; i++) {
        var a = lerp(-1.4, 1.4, i / 12);
        P.push([0.038 + 0.028 * Math.cos(a), 0.042 + 0.025 * Math.sin(a), 0]);
      }
      m.tubo(P, 0.0062, c, 12, 8);
      return m.geo();
    });
  }
  function disco(m, c, rad, color) {
    var o = m.v(c, [0, 1, 0], C.colorL(color), 3, 1),
      a = null;
    for (var i = 0; i <= 28; i++) {
      var g = i / 28 * 6.2832,
        b = m.v(add(c, [Math.cos(g) * rad, 0, Math.sin(g) * rad]), [0, 1, 0], C.colorL(color), 3, 1);
      if (a != null) m.tri(o, b, a);
      a = b;
    }
  }
  // algo que va en el puño de la mano S: o = la palma (cerrada), con el eje del objeto a lo largo del pulgar
  function enPuno(ob, id, geo, F, S, sube, gira) {
    var h = F['mano' + S],
      Y = h.Z,
      X0 = h.X,
      Z0 = cruz(X0, Y),
      a = (gira || 0) * G2R,
      X = add(mul(X0, Math.cos(a)), mul(Z0, Math.sin(a))),
      W = cruz(X, Y),
      o = add(h.o, add(mul(h.Y, -0.082), add(mul(h.X, (S === 'L' ? 1 : -1) * -0.034), mul(Y, sube || 0))));
    ob.push({
      id: id,
      geo: geo,
      M: C.Me(o, X, Y, W),
      linea: 0.0018
    });
    return {
      o: o,
      Y: Y
    };
  }

  /* ============================================================
     EL GANCHO
     ============================================================ */
  // 1 — la cara, a un palmo: sube parado en la lluvia y se rie como un loco
  R(0, 1.12, 'loco', DURO, {
    z: 16,
    v: 4.2,
    cad: 1.35,
    parado: 1
  }, {
    luz: luz(FRIO, [0.55, 0.42, 0.62]),
    n: 1.3,
    modelo: FINO,
    cara: function (t) {
      return t > 0.42 ? BROMA(t) : ESF(t);
    },
    sudor: 1,
    p: [[0.55, 1.30, 1.75], [0.08, 1.42, 1.28]],
    m: [[-0.02, 1.52, 0.42], [-0.15, 1.58, 0.42]],
    fov: [52, 47],
    rola: [-9, 3],
    ap: 0.010,
    polvo: function (e, u, t, Fs, to) {
      C.lluvia(e, u, junto(to, u, 0, [0, 0, 1]), DURO.ALTO, {
        n: 420,
        radio: 3.4,
        h: 4,
        alfa: 0.7
      });
      C.aliento(e, u, Fs[0], {
        f: 1.4,
        k: 1.2
      });
    }
  });
  // 2 — desde el aire: la carretera cuelga sobre el mar de nubes
  R(1.12, 2.62, 'filo', FILO, {
    z: 24,
    v: 7,
    cad: 1.2
  }, {
    luz: luz(DIA, [-0.62, 0.40, 0.45], {
      dens: 0.0009
    }),
    lug: {
      largo: [-50, 90],
      ancho: [-40, 30],
      paso: 0.8
    },
    otros: [OTRO(FILO, 0, {
      z: 19.5,
      v: 7,
      fase: 0.4
    })],
    p: [[3.6, 2.6, -6.5], [5.2, 5.6, -10.5]],
    m: [[-1.6, 0.9, 6], [-3.4, 0.2, 10]],
    fov: [54, 56],
    rola: [6, -3],
    ap: 0.002,
    sombraR: 9,
    libre: true
  });
  // 3 — la rueda pasa rozando el lente en plena rampa
  R(2.62, 4.62, 'rampa', DURO, {
    z: 22,
    v: 4.4,
    cad: 1.15,
    parado: 1
  }, {
    luz: luz(CIMA, [-0.55, 0.34, 0.60]),
    n: 1.7,
    cara: ESF,
    sudor: 0.8,
    p: [[1.0, 0.26, 3.1], [2.0, 0.55, 0.2]],
    m: [[0, 1.24, 0.2], [-0.05, 1.22, 0.2]],
    fov: [57, 55],
    rola: [9, -6],
    ap: 0.006
  });
  // 4 — se lo dice al lente, con la bici al lado
  var YP = function (V, x, z) {
    return V.ALTO(x, z);
  };
  function conSuBici(V, p, o) {
    return function (u, t, ob) {
      V.viste(ob, u);
      quieta(ob, 'mia', [p[0] + o[0], YP(V, p[0] + o[0], p[2] + o[1]), p[2] + o[1]], o[2], o[3] || 0);
    };
  }
  var BASE = de(BICI, {
    casco: 'bici'
  });
  Z.habla(4.62, 5.66, 'mira', {
    modelo: BASE,
    luz: luz(DIA, [-0.45, 0.50, 0.62]),
    lugar: CAFE.lugar(22),
    p: [CAFE.R(22) - 0.6, 0, 22],
    objetos: conSuBici(CAFE, [CAFE.R(22) - 0.6, 0, 22], [0.62, -0.75, 100, 5]),
    sombraR: 3,
    pose: function (p, T, v) {
      var k = suave(4.60, 4.86, T);
      p.rumbo = 0;
      p.torax[1] += 5;
      p.cabeza[0] += 3 * v;
      p.brazoL = {
        flex: 6,
        abre: 26,
        codo: 62,
        adentro: 1.0,
        giro: 30,
        muneca: [0, 0]
      };
      return C.apunta(p, k, [0.08, -0.10 + 0.012 * Math.sin(T * 9), 0.50], [0.10, 0.02, 1], [0.5, 0.85, 0]);
    },
    cara: function () {
      return {
        alza: 0.5
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 2);
      return {
        p: [CAFE.R(22) - 0.6 + lerp(0.42, 0.16, q) + m[0], CAFE.ALTO(CAFE.R(22), 22) + 1.34 + m[1], 22 + lerp(2.35, 1.85, q)],
        m: [CAFE.R(22) - 0.6, CAFE.ALTO(CAFE.R(22), 22) + 1.50, 22],
        fov: 46,
        foco: 1.9,
        ap: 0.009,
        rola: lerp(4, -2, q)
      };
    }
  });

  /* ============================================================
     QUE ES: la maqueta
     ============================================================ */
  maqueta(5.66, 7.62, 'perfil', {
    objetos: function (u, t, ob) {
      trazo(ob, 'tr0', 0, 80.6 * suave(5.85, 7.5, t), 0xFFC800, 0.045);
      alfiler(ob, 'a0', enRuta(0), 0xD9362B, t, 5.75, 1.0);
    },
    cam: function (q, t) {
      var e = suave(-0.05, 1.05, q),
        m = mano(t, 0.02, 3);
      return {
        p: [lerp(8.4, 6.6, e) + m[0], lerp(1.5, 4.2, e) + m[1], lerp(-3.4, -7.4, e)],
        m: [lerp(3.6, 0.7, e), lerp(0.55, 1.45, e), lerp(0, -0.1, e)],
        fov: lerp(46, 52, e),
        ap: 0.004,
        rola: lerp(6, -1, e),
        libre: true
      };
    }
  });
  maqueta(7.62, 9.83, 'caldas', {
    objetos: function (u, t, ob) {
      trazo(ob, 'tr0', 0, 80.6, 0xFFC800, 0.045);
      alfiler(ob, 'a0', enRuta(0), 0xD9362B, t, 5.75, 1.0);
      alfiler(ob, 'a1', enRuta(80.6), 0xD9362B, t, 7.95, 1.25);
      C.flamea(ob, 'mini', u, {
        p: add(enRuta(77.6), [0, -0.05, 0.5]),
        alto: 1.5,
        w: 0.95,
        h: 0.64,
        dir: [-0.92, -0.38],
        fuerza: 0.8,
        r: 0.018
      });
    },
    cam: function (q, t) {
      var e = suave(-0.05, 1.05, q),
        m = mano(t, 0.02, 5);
      return {
        p: [lerp(1.2, -2.6, e) + m[0], lerp(4.9, 5.4, e) + m[1], lerp(-7.4, -6.2, e)],
        m: [lerp(-3.4, -5.5, e), lerp(2.8, 3.55, e), 0.1],
        fov: 46,
        ap: 0.005,
        rola: lerp(-4, 2, e),
        libre: true
      };
    }
  });

  /* ============================================================
     ETAPA 1: MARIQUITA
     ============================================================ */
  // 7 — arranca por la calle del pueblo, con el sol bajo entre las casas
  R(9.83, 11.55, 'calle', MARIQ, {
    z: 30,
    v: 6,
    cad: 1.15,
    d: -0.7
  }, {
    luz: ALBA,
    n: 1.2,
    lug: {
      largo: [-24, 40]
    },
    desde: 0.5,
    otros: [OTRO(MARIQ, 1, {
      z: 26.4,
      d: 1.0,
      v: 6,
      fase: 0.4
    })],
    p: [[1.7, 0.85, 5.2], [0.9, 1.15, 3.1]],
    m: [[0, 1.15, 0.2], [0, 1.30, 0.2]],
    fov: [46, 44],
    rola: [-4, 2],
    ap: 0.006,
    sombraR: 4
  });
  // 8 — el letrero del pueblo
  R(11.55, 13.15, 'letrero', MARIQ, {
    z: 14,
    v: 6.5,
    cad: 1.2
  }, {
    luz: ALBA,
    lug: {
      largo: [-14, 50]
    },
    desde: 0.3,
    pos: 24,
    p: [[1.0, 1.45, -4.4], [0.7, 1.75, -3.7]],
    m: [[-0.75, 1.75, 5], [-1.05, 1.85, 5]],
    fov: [50, 48],
    rola: [3, -2],
    ap: 0.002,
    mas: function (u, t, ob) {
      C.ponSenal(ob, 'smq', pueblito('mq', 'MARIQUITA', 'TOLIMA'), [-4.05, MARIQ.ALTO(-4, 34) + 0.1, 34], 176, 1.0);
    },
    sombraR: 5
  });
  // 9 — de costado, las casas de colores pasan volando
  R(13.15, 15.20, 'casas', MARIQ, {
    z: 22,
    v: 8.5,
    cad: 1.35
  }, {
    luz: luz(ALBA, [0.62, 0.30, -0.60]),
    n: 1.7,
    lug: {
      largo: [-12, 34]
    },
    p: [[2.75, 0.95, 0.9], [2.55, 1.05, -0.5]],
    m: [[0, 1.05, 0.15], [0, 1.0, 0.15]],
    fov: [50, 50],
    ap: 0.007,
    sombraR: 3
  });
  // 10 — amanece: a contraluz entre las palmas
  R(15.20, 16.72, 'amanece', PLANO, {
    z: 20,
    v: 6,
    cad: 1.1
  }, {
    luz: luz(ALBA, [0.10, 0.115, 0.98]),
    lug: {
      largo: [-10, 60]
    },
    desde: 0.4,
    p: [[2.0, 0.85, -4.6], [1.5, 1.15, -4.0]],
    m: [[-0.1, 1.15, 1.0], [-0.1, 1.3, 1.2]],
    fov: [44, 44],
    rola: [3, -2],
    ap: 0.005
  });
  // 11 — el calor: la cara que chorrea
  R(16.72, 19.28, 'calor', PLANO, {
    z: 26,
    v: 5.5,
    cad: 1.05
  }, {
    luz: luz(CALOR, [0.45, 0.62, 0.55]),
    n: 1.2,
    modelo: FINO,
    sudor: 1,
    cara: function (t) {
      return {
        boca: 'o',
        abre: 0.4 + 0.25 * Math.sin(t * 6),
        cejas: 0.2,
        alza: 0.3,
        parpado: Math.max(0.35, C.parpado(t, 0.5))
      };
    },
    retoca: function (p, u) {
      p.cabeza[1] += 5 * Math.sin(u * 2.2);
      return p;
    },
    p: [[0.95, 1.20, 1.45], [0.55, 1.32, 1.20]],
    m: [[0.02, 1.42, 0.36], [0.02, 1.48, 0.38]],
    fov: [46, 42],
    rola: [5, -3],
    ap: 0.010,
    polvo: function (e, u, t, Fs, to) {
      C.sudor(e, u, Fs[0], 14);
    }
  });
  // 12 — ritmo suave: manos arriba del manubrio, entre los platanos
  R(19.28, 21.10, 'suave', PLANO, {
    z: 40,
    v: 5,
    cad: 0.95,
    agacha: 0.05
  }, {
    luz: luz(CALOR, [-0.5, 0.5, 0.5]),
    n: 1.2,
    desde: 0.6,
    cara: function (t) {
      return {
        boca: 'o',
        abre: 0.16,
        feliz: true,
        alza: 0.5,
        parpado: C.parpado(t, 0.3)
      };
    },
    retoca: function (p, u) {
      p.cabeza[2] += 6 * Math.sin(u * 3.4);
      return p;
    },
    p: [[-2.9, 0.75, 2.6], [-3.3, 0.95, 0.9]],
    m: [[0, 0.98, 0.1], [0, 1.02, 0.1]],
    fov: [48, 48],
    rola: [-3, 2],
    ap: 0.005
  });
  // 13 — un trago sin parar
  R(21.10, 22.55, 'trago', PLANO, {
    z: 24,
    v: 5.5,
    cad: 1.0,
    agacha: 0.1
  }, {
    luz: luz(CALOR, [0.55, 0.55, 0.50]),
    n: 1.2,
    desde: 0,
    tau: function (t) {
      return t - 20.6;
    },
    modelo: de(FINO, {
      manoR: 'agarra'
    }),
    cara: function (t) {
      return {
        boca: 'o',
        abre: 0.35,
        parpado: 0.75,
        alza: 0.3
      };
    },
    retoca: function (p, u) {
      var F = C.esqueleto(p),
        c = F.cabeza,
        k = 1,
        y = 0.004 * Math.sin(u * 14);
      p.cabeza[0] -= 16;
      p.cuello[0] -= 6;
      F = C.esqueleto(p);
      c = F.cabeza;
      var bo = add(c.o, add(mul(c.Y, -0.02), mul(c.Z, 0.115)));
      bo = C.pegado(F, 'cabeza', [0, 1.602, 0.105]);
      var ej = norma(add(mul(c.Z, 0.85), mul(c.Y, 0.62))),
        w = add(bo, add(mul(ej, 0.125 + y), mul(c.X, 0))); /* el bidon: del pico hacia afuera y arriba */
      var pul = mul(ej, -1),
        ded = norma(add(mul(c.X, 0.95), mul(c.Z, 0.25)));
      return C.lleva(p, 'R', add(w, add(mul(ded, -0.082), mul(norma(cruz(mul(ded, -1), pul)), -0.034))), k, {
        polo: [-0.9, -0.7, 0.2],
        dedos: ded,
        pulgar: pul
      });
    },
    mas: function (u, t, ob, Fs) {
      enPuno(ob, 'bid', BIDON(), Fs[0], 'R', 0.0, 0);
    },
    p: [[1.25, 1.16, 1.45], [0.95, 1.26, 1.35]],
    m: [[-0.02, 1.38, 0.36], [-0.02, 1.44, 0.38]],
    fov: [46, 44],
    rola: [5, -2],
    ap: 0.009
  });
  // 14 — el protector solar, a la sombra de las palmas
  var PS1 = [PLANO.R(34) - 1.2, 0, 34];
  Z.habla(22.55, 23.94, 'protector', {
    modelo: BASE,
    manoL: 'relajada',
    mano: 'abierta',
    luz: luz(CALOR, [-0.45, 0.60, 0.60]),
    lugar: PLANO.lugar(34),
    p: PS1,
    sombraR: 3,
    pose: function (p, T) {
      var F = C.esqueleto(p),
        c = F.cabeza,
        w = Math.sin((T - 22.55) * 11),
        a = 0.022 * w;
      p.cabeza[2] += 5 + 2 * w;
      p.cabeza[1] += 8;
      F = C.esqueleto(p);
      c = F.cabeza;
      var ch = C.pegado(F, 'cabeza', [-0.098, 1.612 + a, 0.075 + 0.5 * a]);
      p.brazoL = {
        flex: 24,
        abre: 14,
        codo: 84,
        adentro: 0.5,
        giro: 0,
        muneca: [0, 0]
      };
      return C.lleva(p, 'R', add(ch, add(mul(c.X, -0.012), add(mul(c.Y, -0.085), mul(c.Z, 0.012)))), suave(22.50, 22.68, T), {
        polo: [-0.75, -0.75, 0.25],
        dedos: add(mul(c.Y, 1), add(mul(c.Z, 0.12), mul(c.X, 0.10))),
        pulgar: add(mul(c.Z, 1), mul(c.X, -0.2))
      });
    },
    cara: function (T) {
      return {
        boca: 'sonrisa',
        feliz: T > 23.2,
        alza: 0.4
      };
    },
    objetos: function (u, t, ob, Fs) {
      conSuBici(PLANO, PS1, [0.75, -0.9, 60, 5])(u, t, ob);
      var F = Fs[0];
      pone(ob, 'cre0', function () {
        return obj('crema', CREMA);
      });
      ob.pop();
      ['L'].forEach(function () {
        var c = F.cabeza,
          o = C.pegado(F, 'cabeza', [0.062, 1.622, 0.094]);
        ob.push({
          id: 'crema',
          geo: obj('crema', CREMA),
          M: C.Me(o, norma(add(mul(c.X, 0.50), mul(c.Z, 0.866))), c.Y, norma(sub(mul(c.Z, 0.50), mul(c.X, 0.866)))),
          linea: 0.0012
        });
      });
      enPuno(ob, 'tubo', TUBO(), F, 'L', 0.02, 90);
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.010, 4),
        x = PS1[0];
      return {
        p: [x + lerp(0.55, 0.30, q) + m[0], y + 1.40 + m[1], 34 + lerp(1.75, 1.45, q)],
        m: [x - 0.02, y + 1.50, 34],
        fov: 45,
        foco: 1.5,
        ap: 0.010,
        rola: lerp(-4, 2, q)
      };
    }
  });
  function CREMA() {
    var k = K.prim;
    return C.juntar([{
      prims: [k.elip([0, 0.012, 0], [0.006, 0.010, 0.026], 'libre', 0.004), k.elip([0, -0.012, 0.002], [0.006, 0.010, 0.024], 'libre', 0.004)],
      color: 0xFFFFFF,
      tipo: 0,
      res: 0.003
    }]);
  }
  function TUBO() {
    return obj('tubo', function () {
      var k = K.prim,
        T = global.THREE;
      return C.juntar([{
        prims: [k.cono([0, -0.05, 0], [0, 0.045, 0], 0.026, 0.024, 'libre', 0.01), k.elip([0, 0.075, 0], [0.030, 0.012, 0.006], 'libre', 0.02)],
        color: 0xFFC800,
        tipo: 3,
        res: 0.006
      }, {
        geo: new T.CylinderGeometry(0.017, 0.017, 0.03, 18),
        color: 0xF4F1EA,
        tipo: 3,
        p: [0, -0.075, 0]
      }, {
        geo: new T.CylinderGeometry(0.0268, 0.0275, 0.03, 24, 1, true),
        color: 0xF4F1EA,
        tipo: 3,
        p: [0, -0.01, 0]
      }]);
    });
  }

  /* ============================================================
     ETAPA 2: FRESNO
     ============================================================ */
  // 15 — la chiva baja cargada y Tor sube
  R(23.94, 25.72, 'chiva', CAFE, {
    z: 14,
    v: 5,
    cad: 1.15
  }, {
    luz: DIA,
    n: 1.2,
    lug: {
      largo: [-14, 44],
      ancho: [-14, 16],
      paso: 0.4
    },
    desde: 0.4,
    p: [[-1.2, 0.80, -3.8], [-1.0, 1.35, -3.3]],
    m: [[0.5, 1.3, 4], [0.7, 1.3, 4.5]],
    fov: [54, 52],
    rola: [-4, 2],
    ap: 0.003,
    mas: function (u, t, ob) {
      var z = 44 - 9 * u,
        x = CAFE.R(z) + 1.7,
        a = Math.atan2(CAFE.R(z - 1) - CAFE.R(z + 1), -2) / G2R;
      C.ponChiva(ob, 'chiva', [x, CAFE.ALTO(x, z), z], a, -Math.atan(CAFE.pen) / G2R, 9 * u);
    },
    sombraR: 9
  });
  // 16 — la ladera de cafe desde el aire
  R(25.72, 27.20, 'cafetal', CAFE, {
    z: 34,
    v: 6,
    cad: 1.15
  }, {
    luz: luz(DIA, [-0.62, 0.45, 0.30]),
    lug: {
      largo: [-30, 70],
      ancho: [-30, 34],
      paso: 0.6
    },
    p: [[-3.4, 2.2, -6.0], [-4.6, 3.6, -6.6]],
    m: [[0.6, 1.3, 3], [1.1, 1.2, 4]],
    fov: [54, 54],
    rola: [4, -2],
    ap: 0.002,
    sombraR: 12,
    libre: true,
    mas: function (u, t, ob) {
      var z = 54;
      C.ponSenal(ob, 'sfr', pueblito('fr', 'FRESNO', 'TOLIMA'), [CAFE.R(z) + MED + 1.0, CAFE.ALTO(CAFE.R(z) + MED + 1.0, z), z], 196, 1);
    }
  });
  // 17 — de lado: se ve cuanto inclina
  R(27.20, 28.92, 'inclina', CAFE, {
    z: 20,
    v: 4.6,
    cad: 1.05,
    agacha: 0.5
  }, {
    luz: luz(DIA, [-0.70, 0.45, 0.10]),
    n: 1.3,
    cara: ESF,
    sudor: 0.6,
    p: [[-2.1, 0.55, 0.9], [-2.35, 0.70, -0.4]],
    m: [[0, 0.90, 0.1], [0, 0.92, 0.1]],
    fov: [52, 52],
    rola: [-9, -11],
    ap: 0.005,
    cerca: 0.05,
    mas: function (u, t, ob) {
      var z = 31.2,
        x = CAFE.R(z) + MED + 0.75;
      C.ponSenal(ob, 'spe', pendiente(), [x, CAFE.ALTO(x, z), z], 200, 1);
    }
  });
  // 18 — rampas sostenidas: parado en los pedales, a ras del piso
  R(28.92, 30.66, 'rampas', CAFE, {
    z: 40,
    v: 4.6,
    cad: 1.15,
    parado: 1
  }, {
    luz: luz(DIA, [0.50, 0.50, 0.55]),
    n: 1.6,
    cara: ESF,
    sudor: 0.9,
    p: [[-1.15, 0.24, 2.5], [-0.75, 0.34, 2.9]],
    m: [[0, 1.26, 0.1], [0, 1.30, 0.15]],
    fov: [57, 55],
    rola: [-8, 4],
    ap: 0.005,
    cerca: 0.04
  });

  /* ============================================================
     ETAPA 3: PADUA
     ============================================================ */
  R(30.66, 33.10, 'padua', PADUA, {
    z: 18,
    v: 5.5,
    cad: 1.15,
    d: -0.6,
    agacha: 0.2
  }, {
    luz: luz(DIA, [-0.35, 0.62, -0.50]),
    lug: {
      largo: [-20, 60]
    },
    desde: 0.3,
    otros: [OTRO(PADUA, 0, {
      z: 13.6,
      d: 0.9,
      v: 5.6,
      fase: 0.3
    }), OTRO(PADUA, 2, {
      z: 10.4,
      d: -1.4,
      v: 5.5,
      fase: 0.7
    })],
    retoca: function (p, u) {
      var k = suave(1.1, 1.4, u) * (1 - suave(2.5, 2.8, u));
      p.cabeza[1] += 18 * k;
      return C.lleva(p, 'L', add(C.esqueleto(p).brazoL.o, [0.42, 0.34, 0.16]), k, {
        polo: [0.8, -0.6, 0],
        dedos: [0.10 + 0.35 * Math.sin(u * 13), 1, 0],
        pulgar: [-1, 0, 0.2]
      });
    },
    modelo: de(BICI, {
      manoL: 'abierta'
    }),
    p: [[1.9, 1.9, 7.2], [1.0, 1.35, 4.2]],
    m: [[0, 1.4, -0.5], [0, 1.25, -0.2]],
    fov: [50, 46],
    rola: [-3, 2],
    ap: 0.004,
    sombraR: 7,
    mas: function (u, t, ob) {
      [28, 40, 52].forEach(function (z, i) {
        tira(ob, PADUA, z, u, i);
      });
    }
  });
  function tira(ob, V, z, u, i) {
    var L = [],
      n = 16;
    V.pon(ob, 'tira' + z, function () {
      var m = new C.Malla(),
        P = [];
      for (var j = 0; j <= n; j++) {
        var f = j / n,
          x = lerp(-MED - 1.4, MED + 1.4, f),
          y = V.ALTO(0, z) + 5.6 - 0.7 * Math.sin(Math.PI * f);
        P.push([x, y, z]);
      }
      m.tubo(P, 0.012, C.colorL(0xF4F1EA), 0, 4);
      for (j = 0; j < n; j++) {
        var a = P[j],
          b = P[j + 1],
          c = add(mez(a, b, 0.5), [0, -0.42, 0.06 * Math.sin(j * 2)]),
          k = C.colorL([0xFFC800, 0x2F6FA8, 0xD9362B, 0xF4F1EA, 0x14905F][(j + i) % 5]);
        m.tri(m.v(a, [0, 0, -1], k, 2, 1), m.v(b, [0, 0, -1], k, 2, 1), m.v(c, [0, 0, -1], k, 2, 1));
        m.tri(m.v(b, [0, 0, 1], k, 2, 1), m.v(a, [0, 0, 1], k, 2, 1), m.v(c, [0, 0, 1], k, 2, 1));
      }
      return m.geo();
    }, {
      linea: 0.0011
    });
  }
  // 20 — la mitad del camino, en la maqueta
  maqueta(33.10, 35.32, 'mitad', {
    objetos: function (u, t, ob) {
      var k = lerp(16, 40.3, suave(33.15, 34.75, t));
      trazo(ob, 'tr1', 0, 80.6, 0xF4F1EA, 0.030);
      trazo(ob, 'tr0', 0, k, 0xFFC800, 0.055);
      alfiler(ob, 'a0', enRuta(k), 0xD9362B, t, 33.0, 1.15);
    },
    cam: function (q, t) {
      var e = suave(-0.05, 1.05, q),
        m = mano(t, 0.02, 9);
      return {
        p: [lerp(6.4, 3.2, e) + m[0], lerp(2.6, 4.4, e) + m[1], lerp(-3.6, -7.0, e)],
        m: [lerp(3.4, -0.1, e), lerp(1.0, 1.65, e), 0],
        fov: 48,
        ap: 0.005,
        rola: lerp(5, -1, e),
        libre: true
      };
    }
  });
  // 21 — la tienda del pueblo: el mostrador con fruta y agua
  var PT = [-MED - 1.15, 0, 46];
  function tienda(ob) {
    PADUA.pon(ob, 'tienda', function () {
      var m = new C.Malla(),
        y = PADUA.ALTO(0, 46) + 0.12,
        x = -MED - 0.62,
        V = function (a, b, w, h, c, t) {
          m.viga(a, b, w, h, C.colorL(c), t || 0);
        },
        i,
        j;
      V([x, y + 0.42, 46.65], [x, y + 0.42, 48.55], 0.34, 0.42, 0x2F6FA8);
      V([x, y + 0.88, 46.55], [x, y + 0.88, 48.65], 0.42, 0.035, 0x9A6A3C);
      V([x - 0.0, y + 0.40, 46.60], [x - 0.0, y + 0.40, 46.66], 0.36, 0.30, 0xF4F1EA);
      for (i = 0; i < 7; i++) V([x + 0.345, y + 0.42, 46.75 + i * 0.29], [x + 0.35, y + 0.42, 46.82 + i * 0.29], 0.005, 0.36, 0xF4F1EA);
      // naranjas, mangos, una mano de platanos y las botellas de agua
      for (i = 0; i < 16; i++) C.bulto(m, [x + 0.14 - 0.10 * (i % 4), y + 0.965 + 0.075 * Math.floor(i / 12), 47.0 + 0.105 * Math.floor(i % 12 / 4) + 0.03 * (i % 2)], 0.052, i, C.colorL(i % 5 ? 0xF08A24 : 0xE8B030), 1, {
        d: 2,
        ru: 0.08,
        ey: 0.95
      });
      V([x - 0.24, y + 0.935, 47.12], [x + 0.24, y + 0.935, 47.12], 0.24, 0.02, 0xC79C68);
      for (i = 0; i < 8; i++) {
        var a = -0.5 + i * 0.14;
        m.tubo([[x - 0.02, y + 1.10, 47.62], [x + 0.09 + 0.03 * Math.cos(a), y + 1.075, 47.62 + 0.08 * Math.sin(a * 1.6)], [x + 0.17 + 0.03 * Math.cos(a), y + 1.01, 47.62 + 0.15 * Math.sin(a * 1.6)], [x + 0.17 + 0.02 * Math.cos(a), y + 0.94, 47.62 + 0.19 * Math.sin(a * 1.6)]], function (u) {
          return 0.022 * (0.5 + 0.5 * Math.sin(Math.PI * clamp(u * 0.9 + 0.1, 0, 1)));
        }, C.colorL(0xF2C12E), 1, 8);
      }
      for (i = 0; i < 5; i++) {
        var z = 48.0 + 0.12 * i,
          bx = x + 0.12 * (i % 2 ? 1 : -1);
        m.tubo([[bx, y + 0.915, z], [bx, y + 1.08, z], [bx, y + 1.13, z], [bx, y + 1.17, z]], function (u) {
          return u < 0.6 ? 0.038 : lerp(0.038, 0.013, (u - 0.6) / 0.4);
        }, C.colorL(0x9AD4E4), 3, 14);
        m.tubo([[bx, y + 1.17, z], [bx, y + 1.195, z]], 0.015, C.colorL(0x2F6FA8), 3, 12);
        m.tubo([[bx, y + 0.98, z], [bx, y + 1.04, z]], 0.0388, C.colorL(0xF4F1EA), 3, 14);
      }
      // el toldo de rayas
      for (i = 0; i < 10; i++) {
        var z0 = 45.9 + i * 0.31;
        for (j = 0; j < 1; j++) m.viga([-MED - 1.72, y + 2.62, z0 + 0.155], [-MED + 0.05, y + 2.20, z0 + 0.155], 0.155, 0.012, C.colorL(i % 2 ? 0xF4F1EA : 0xD9362B), 2, [0, 1, 0]);
        m.viga([-MED + 0.05, y + 2.10, z0 + 0.155], [-MED + 0.05, y + 2.20, z0 + 0.155], 0.155, 0.008, C.colorL(i % 2 ? 0xF4F1EA : 0xD9362B), 2, [1, 0, 0]);
      }
      return m.geo();
    }, {
      linea: 0.0014
    });
  }
  Z.habla(35.32, 37.30, 'provisiones', {
    modelo: BASE,
    manoL: 'agarra',
    mano: 'abierta',
    luz: luz(DIA, [0.62, 0.55, 0.40]),
    lugar: PADUA.lugar(46),
    p: [PT[0] + 1.55, 0, 47.35],
    sombraR: 3.4,
    pose: function (p, T, v) {
      p.rumbo = lerp(-34, -52, suave(35.4, 36.6, T));
      p.torax[1] += 10;
      p.cabeza[1] += lerp(28, 44, suave(35.4, 36.6, T)) * 0.7;
      p.cabeza[0] += 3 * v;
      p.brazoL = {
        flex: 26,
        abre: 16,
        codo: 82,
        adentro: 0.5,
        giro: 0,
        muneca: [0, 0]
      };
      var k = suave(35.45, 35.8, T),
        F = C.esqueleto(p);
      return C.lleva(p, 'R', add(F.brazoR.o, [-0.40, -0.16 + 0.03 * Math.sin(T * 6), 0.10]), k, {
        polo: [0.1, -1, -0.5],
        dedos: [-1, 0.15, 0.1],
        pulgar: [0.1, 0.55, 0.9]
      });
    },
    cara: function (T) {
      return {
        feliz: false,
        alza: 0.5,
        mira: [-0.2, -0.1]
      };
    },
    objetos: function (u, t, ob, Fs) {
      PADUA.viste(ob);
      tienda(ob);
      [28, 40, 52].forEach(function (z, i) {
        tira(ob, PADUA, z, u, i);
      });
      enPuno(ob, 'bid', BIDON(), Fs[0], 'L', 0.0, 0);
      quieta(ob, 'mia', [-0.9, PADUA.ALTO(-0.9, 49.2), 49.2], 8, 6, null, -Math.atan(PADUA.pen) / G2R);
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 6),
        e = suave(-0.05, 1.05, q);
      return {
        p: [lerp(-0.9, -1.35, e) + m[0], y + lerp(1.55, 1.42, e) + m[1], lerp(50.2, 49.6, e)],
        m: [lerp(-3.15, -3.35, e), y + lerp(1.25, 1.22, e), 47.2],
        fov: 50,
        foco: 2.9,
        ap: 0.006,
        rola: lerp(3, -2, e)
      };
    }
  });
  // 22 — el agua entra en el bidon
  Z.escena(37.30, 38.42, 'agua', {
    luz: luz(DIA, [0.55, 0.60, -0.45]),
    lugar: PADUA.lugar(46),
    figuras: [],
    tau: function (t) {
      return t - 37.3;
    },
    sombra: function () {
      return [-MED - 0.6, PADUA.ALTO(0, 47) + 1, 47.4, 1.6];
    },
    objetos: function (u, t, ob) {
      PADUA.viste(ob);
      tienda(ob);
      var y = PADUA.ALTO(0, 46) + 0.12,
        x = -MED - 0.40;
      ob.push({
        id: 'bid',
        geo: obj('vaso', function () {
          var m = new C.Malla();
          m.tubo([[0, 0, 0], [0, 0.004, 0], [0, 0.10, 0], [0, 0.125, 0], [0, 0.135, 0], [0, 0.165, 0], [0, 0.170, 0]], function (u) {
            return curva([[0, 0.034], [0.05, 0.037], [0.55, 0.037], [0.7, 0.032], [0.82, 0.037], [1, 0.035]], u);
          }, C.colorL(0xF4F1EA), 3, 28);
          m.tubo([[0, 0.03, 0], [0, 0.085, 0]], 0.0374, C.colorL(0xD9362B), 3, 28);
          return m.geo();
        }),
        M: C.Mt([x, y + 0.915, 47.84], 0, 1.25),
        linea: 0.0018
      });
      ob.push({
        id: 'jarra',
        geo: obj('bot', function () {
          var m = new C.Malla();
          m.tubo([[0, 0, 0], [0, 0.005, 0], [0, 0.19, 0], [0, 0.24, 0], [0, 0.29, 0]], function (u) {
            return curva([[0, 0.04], [0.04, 0.045], [0.62, 0.045], [0.84, 0.026], [1, 0.015]], u);
          }, C.colorL(0x8CCDE0), 3, 24);
          m.tubo([[0, 0.07, 0], [0, 0.15, 0]], 0.0456, C.colorL(0xF4F1EA), 3, 24);
          return m.geo();
        }),
        M: C.Mr([x, y + 1.385 + 0.006 * Math.sin(u * 5), 48.10], 0, 0, 0).multiply(C.Mr([0, 0, 0], -124 - 4 * suave(0, 1, u), 0, 0)),
        linea: 0.0018
      });
      var g = new C.Malla(),
        P = [];
      for (var i = 0; i <= 8; i++) {
        var f = i / 8;
        P.push([x + 0.002 * Math.sin(u * 30 + i), y + 1.215 - 0.02 * f - 0.115 * f * f, 47.862 - 0.022 * f]);
      }
      g.tubo(P, function (k) {
        return 0.0085 * (1.1 - 0.35 * k) * (1 + 0.12 * Math.sin(k * 16 - u * 40));
      }, C.colorL(0xA8DFF0), 3, 10);
      if (u > 0.06) ob.push({
        id: 'chorro',
        geo: g.geo(),
        linea: 0.0012,
        suelta: true
      });
    },
    cam: function (q, t) {
      var y = PADUA.ALTO(0, 46) + 0.12,
        e = suave(-0.05, 1.05, q),
        m = mano(t, 0.005, 3);
      return {
        p: [-MED + lerp(0.42, 0.24, e) + m[0], y + lerp(1.28, 1.20, e) + m[1], lerp(48.25, 47.9, e)],
        m: [-MED - 0.40, y + lerp(1.13, 1.12, e), 47.85],
        fov: 40,
        foco: 0.72,
        ap: 0.012,
        rola: lerp(-4, 2, e),
        cerca: 0.03,
        libre: true
      };
    },
    polvo: function (e, u, t) {
      var y = PADUA.ALTO(0, 46) + 0.12,
        o = [-MED - 0.40, y + 1.125, 47.84];
      for (var i = 0; i < 26; i++) {
        var vi = 0.30,
          n = Math.floor(u / vi + azar(i)),
          te = (u / vi + azar(i) - n) * vi,
          s = i * 3 + n * 7,
          a = azar(s) * 6.28;
        e(o[0] + Math.cos(a) * 0.30 * te, o[1] + (0.7 + 0.4 * azar(s + 1)) * te - 4.9 * te * te, o[2] + Math.sin(a) * 0.30 * te, 0.003, 0, 1, 1, 0, 0.85, 0.95, 1, 0.9 * (1 - te / vi));
      }
    }
  });
  // 23 — y un banano
  Z.habla(38.42, 39.09, 'banano', {
    modelo: BASE,
    manoL: 'relajada',
    mano: 'agarra',
    luz: luz(DIA, [0.50, 0.55, 0.60]),
    lugar: PADUA.lugar(46),
    p: [-1.6, 0, 45.5],
    sombraR: 3,
    objetos: function (u, t, ob, Fs) {
      PADUA.viste(ob);
      tienda(ob);
      enPuno(ob, 'ban', BANANO(), Fs[0], 'R', 0.085, 200);
    },
    pose: function (p, T) {
      p.torax[1] += 6;
      p.cabeza[1] -= 10;
      p.cabeza[0] += 2 * Math.sin(T * 16);
      var F = C.esqueleto(p),
        c = F.cabeza,
        bo = C.pegado(F, 'cabeza', [0, 1.602, 0.118]),
        pul = norma(add(mul(c.Y, 0.80), mul(c.Z, -0.45))),
        ded = norma(add(mul(c.X, 0.9), mul(c.Z, -0.15))),
        o = add(bo, add(mul(pul, -0.235), mul(c.X, 0.012)));
      return C.lleva(p, 'R', add(o, add(mul(ded, -0.082), mul(norma(cruz(mul(ded, -1), pul)), -0.034))), 1, {
        polo: [-0.85, -0.75, 0],
        dedos: ded,
        pulgar: pul
      });
    },
    cara: function (T) {
      return {
        boca: 'abierta',
        abre: 0.45 + 0.35 * Math.sin(T * 16),
        feliz: true,
        alza: 0.5
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.010, 8);
      return {
        p: [-1.6 - 0.35 + m[0], y + 1.44 + m[1], 45.5 + lerp(1.45, 1.25, q)],
        m: [-1.62, y + 1.50, 45.5],
        fov: 44,
        foco: 1.3,
        ap: 0.011,
        rola: 4
      };
    }
  });

  /* ============================================================
     ETAPA 4: HERVEO
     ============================================================ */
  function neblina(V, k, o) {
    return function (e, u, t, Fs, to) {
      var c = junto(to, u, 0, [0, 0, 2]);
      C.bancos(e, u, c, Object.assign({
        n: 26,
        alfa: 0.15 * k,
        r: [2.4, 5.5],
        radio: 15
      }, o || {}));
    };
  }
  R(39.09, 41.45, 'herveo', BOSQUE, {
    z: 20,
    v: 5.5,
    cad: 1.15
  }, {
    luz: luz(NUBE, [-0.55, 0.62, 0.35], {
      dens: 0.0060,
      solK: 2.0,
      solC: 0xFFF0C4,
      ambK: 1.25
    }),
    n: 1.3,
    lug: {
      largo: [-14, 40]
    },
    desde: 0.3,
    p: [[-1.15, 1.0, 5.0], [-1.35, 1.2, 3.3]],
    m: [[0.30, 1.35, 0], [0.22, 1.25, 0.1]],
    fov: [54, 52],
    rola: [-3, 2],
    ap: 0.006,
    mas: function (u, t, ob) {
      var z = 19,
        x = BOSQUE.R(z) + MED + 1.0;
      C.ponSenal(ob, 'she', pueblito('he', 'HERVEO', 'TOLIMA'), [x, BOSQUE.ALTO(x, z), z], -28, 0.95);
    },
    polvo: neblina(BOSQUE, 0.4),
    sombraR: 4
  });
  R(41.45, 43.62, 'adentro', BOSQUE, {
    z: 34,
    v: 5.5,
    cad: 1.15
  }, {
    luz: luz(NUBE, [0.30, 0.62, 0.62], {
      dens: 0.0105,
      solK: 1.6,
      ambK: 1.1
    }),
    n: 1.2,
    lug: {
      largo: [-30, 30]
    },
    p: [[1.4, 0.45, 6.4], [0.7, 0.75, 3.2]],
    m: [[0, 1.5, 0], [0, 1.25, 0.2]],
    fov: [52, 48],
    rola: [4, -2],
    ap: 0.005,
    polvo: neblina(BOSQUE, 0.7),
    sombraR: 4,
    otros: [OTRO(BOSQUE, 1, {
      z: 27,
      d: -1.2,
      v: 5.4,
      fase: 0.5
    })]
  });
  // 26 — la niebla se lo traga: solo la luz de la bici
  function FAROL(ob, to, u) {
    var R0 = C.pedalea(u, to.figs[0].f.B);
    ob.push({
      id: 'farol',
      geo: obj('farol', function () {
        var T = global.THREE;
        return C.juntar([{
          geo: new T.CylinderGeometry(0.021, 0.018, 0.05, 18),
          color: 0x17181B,
          tipo: 3,
          r: [90, 0, 0]
        }, {
          geo: new T.CylinderGeometry(0.018, 0.018, 0.006, 18),
          color: 0xFFF6D8,
          tipo: 7,
          p: [0, 0, 0.027],
          r: [90, 0, 0]
        }]);
      }),
      M: C.Me(R0.w([0, 0.985, 0.50]), R0.X, R0.Y, R0.Z),
      linea: 0.0012
    });
  }
  R(43.62, 46.19, 'niebla', BOSQUE, {
    z: 18,
    v: 5.2,
    cad: 1.1,
    agacha: 0.5
  }, {
    luz: luz(NUBE, [0.15, 0.55, 0.80], {
      dens: 0.052,
      solK: 0.7
    }),
    lug: {
      largo: [-20, 40]
    },
    desde: 0.2,
    fija: 2.75,
    lineal: true,
    cara: ESF,
    p: [[1.1, 0.70, 3.0], [1.0, 0.95, 2.6]],
    m: [[0, 1.0, 0.2], [0, 1.15, 0.2]],
    fov: [44, 44],
    rola: [-2, 2],
    ap: 0.003,
    mas: function (u, t, ob, Fs, to) {
      FAROL(ob, to, u);
    },
    luces: function (Fs, to, u) {
      var R0 = C.pedalea(u, to.figs[0].f.B),
        z = R0.d([0, -0.12, 1]);
      return [{
        p: R0.w([0, 0.985, 0.56]),
        alcance: 12,
        color: 0xFFF0C8,
        k: 9,
        dir: norma(z),
        cono: 0.86
      }];
    },
    polvo: function (e, u, t, Fs, to) {
      neblina(BOSQUE, 1.5, {
        n: 34,
        alto: 2.8
      })(e, u, t, Fs, to);
      var R0 = C.pedalea(u, to.figs[0].f.B),
        p = R0.w([0, 0.985, 0.54]);
      for (var i = 0; i < 9; i++) {
        var f = 0.12 + i * 0.34,
          d = R0.d([0, -0.10, 1]);
        e(p[0] + d[0] * f, p[1] + d[1] * f, p[2] + d[2] * f, 0.10 + 0.17 * f, i * 1.7, 1, 0, i * 3, 1, 0.94, 0.76, 0.16 * (1 - i / 9));
      }
      e(p[0], p[1], p[2] + 0.05, 0.42, 0, 1, 0, 2, 1, 0.95, 0.80, 0.70);
      e(p[0], p[1], p[2] + 0.06, 0.12, 0, 1, 1, 2, 1, 0.98, 0.90, 0.95);
      C.aliento(e, u, Fs[0], {
        f: 0.9
      });
    }
  });

  /* ============================================================
     ETAPA 5: ALTO DE DELGADITAS
     ============================================================ */
  R(46.19, 48.55, 'delgaditas', FILO, {
    z: 34,
    v: 6,
    cad: 1.15
  }, {
    luz: luz(DIA, [-0.70, 0.34, 0.30], {
      dens: 0.0008,
      solC: 0xFFE0B0
    }),
    lug: {
      largo: [-60, 110],
      ancho: [-50, 40],
      paso: 0.9
    },
    p: [[8.5, 13, -17], [4.6, 5.2, -9.5]],
    m: [[-5, -2.5, 14], [-2.6, 0.4, 8]],
    fov: [56, 54],
    rola: [-6, 2],
    ap: 0.001,
    sombraR: 12,
    libre: true
  });
  R(48.55, 50.92, 'tres mil', FILO, {
    z: 52,
    v: 5.4,
    cad: 1.1
  }, {
    luz: luz(DIA, [-0.45, 0.42, 0.62], {
      dens: 0.0009
    }),
    n: 1.2,
    lug: {
      largo: [-24, 60],
      ancho: [-14, 16],
      paso: 0.4
    },
    sudor: 0.5,
    cara: ESF,
    p: [[2.9, 1.25, 3.4], [2.5, 1.65, 2.2]],
    m: [[-0.6, 1.0, 0], [-0.9, 0.95, 0]],
    fov: [54, 54],
    rola: [3, -2],
    ap: 0.003,
    sombraR: 4
  });
  // 29 — le falta el aire: el pecho que sube y baja, el vaho y la cabeza colgando
  var AHOGO = function (p, u) {
    var r = Math.sin(u * 7.6),
      k = 0.5 + 0.5 * r;
    p.torax[0] += -4 * r + 4;
    p.abdomen[0] += 3;
    p.hombroL = 8 + 9 * k;
    p.hombroR = 8 + 9 * k;
    p.cabeza[0] += 12 - 7 * r;
    p.cabeza[2] += 5 * Math.sin(u * 1.9);
    return p;
  };
  R(50.92, 53.84, 'aire', FILO, {
    z: 30,
    v: 3.4,
    cad: 0.8,
    agacha: 0.3
  }, {
    luz: luz(DIA, [0.55, 0.40, 0.50], {
      dens: 0.0016
    }),
    n: 1.1,
    modelo: FINO,
    sudor: 1,
    cara: CANSA,
    retoca: AHOGO,
    p: [[1.25, 1.15, 1.75], [0.62, 1.12, 1.35]],
    m: [[0, 1.28, 0.25], [0, 1.36, 0.34]],
    fov: [46, 42],
    rola: [6, -4],
    ap: 0.009,
    polvo: function (e, u, t, Fs) {
      C.aliento(e, u, Fs[0], {
        f: 1.21,
        k: 1.6
      });
      C.sudor(e, u, Fs[0], 6);
    }
  });

  /* ============================================================
     ETAPA 6: EL PARAMO
     ============================================================ */
  R(53.84, 56.30, 'paramo', PARAMO, {
    z: 20,
    v: 6,
    cad: 1.15
  }, {
    luz: luz(FRIO, [-0.60, 0.42, 0.45], {
      dens: 0.0034,
      solK: 1.35,
      solC: 0xFFEFD0
    }),
    lug: {
      largo: [-24, 70],
      ancho: [-22, 22],
      paso: 0.5
    },
    desde: 0.3,
    p: [[-4.6, 0.9, 3.4], [-4.4, 2.2, 5.6]],
    m: [[0.2, 1.25, 0], [0.5, 1.25, 0]],
    fov: [54, 52],
    rola: [-3, 2],
    ap: 0.003,
    sombraR: 8,
    polvo: neblina(PARAMO, 0.35, {
      radio: 26,
      r: [4, 9]
    })
  });
  // 31 — el frailejon en primer plano y Tor que pasa atras
  var FJ = [PARAMO.R(37) - MED - 2.3, 37];
  R(56.30, 58.95, 'frailejones', PARAMO, {
    z: 28,
    v: 3.9,
    cad: 1.0
  }, {
    luz: luz(FRIO, [-0.50, 0.50, -0.40], {
      dens: 0.0045,
      solK: 1.25
    }),
    pos: 37,
    desde: 0.2,
    pulso: 0.006,
    mas: function (u, t, ob) {
      PARAMO.pon(ob, 'fj', function () {
        return C.frailejones([[FJ[0], FJ[1], 0.95, 5], [FJ[0] - 0.9, FJ[1] + 1.2, 1.35, 8], [FJ[0] + 0.55, FJ[1] - 1.25, 0.5, 14]], PARAMO.ALTO, {
          hojas: 78,
          varas: 6
        });
      }, {
        linea: 0
      });
    },
    p: [[0, 0, 0], [0, 0, 0]],
    m: [[0, 0, 0], [0, 0, 0]],
    sombra: function () {
      return [FJ[0] + 1.3, PARAMO.ALTO(FJ[0], FJ[1]) + 0.6, FJ[1] + 0.3, 2.9];
    }
  });
  Z.TOMAS[Z.TOMAS.length - 1].estado = function (es) {
    return function (t, to) {
      var E = es(t, to),
        q = clamp((t - to.de) / (to.a - to.de), 0, 1),
        e = suave(-0.05, 1.05, q),
        y = PARAMO.ALTO(FJ[0], FJ[1]),
        m = mano(t, 0.008, 3);
      E.cam = {
        p: [FJ[0] - lerp(1.35, 1.10, e) + m[0], y + lerp(1.15, 1.42, e) + m[1], FJ[1] - lerp(1.05, 0.55, e)],
        m: [FJ[0] + lerp(0.2, 1.6, e), y + lerp(1.12, 1.16, e), FJ[1] + lerp(0.15, 0.6, e)],
        fov: 50,
        foco: lerp(1.45, 4.2, suave(0.45, 0.75, q)),
        ap: 0.010,
        rola: lerp(-3, 1, e),
        baja: 0,
        cerca: 0.04
      };
      return E;
    };
  }(Z.TOMAS[Z.TOMAS.length - 1].estado);
  // 32 — el frio: castañetea y sopla
  var TIRITA = function (p, u) {
    var v = Math.sin(u * 46),
      k = 1;
    p.hombroL = 15;
    p.hombroR = 15;
    p.torax[2] += 0.9 * v * k;
    p.cabeza[1] += 1.6 * v;
    p.cabeza[0] += 6;
    return p;
  };
  R(58.95, 62.62, 'frio', PARAMO, {
    z: 40,
    v: 5,
    cad: 1.05,
    agacha: 0.45
  }, {
    luz: luz(FRIO, [0.50, 0.42, 0.60], {
      dens: 0.0075
    }),
    n: 1.1,
    modelo: FINO,
    retoca: TIRITA,
    cara: function (t) {
      return {
        boca: 'dientes',
        cejas: -0.35,
        alza: 0.55,
        parpado: Math.max(0.15, C.parpado(t, 0.4))
      };
    },
    p: [[-1.7, 0.95, 2.7], [-0.70, 1.22, 1.45]],
    m: [[0, 1.12, 0.2], [0, 1.44, 0.36]],
    fov: [48, 42],
    rola: [-5, 2],
    ap: 0.008,
    polvo: function (e, u, t, Fs, to) {
      neblina(PARAMO, 0.6, {
        radio: 20
      })(e, u, t, Fs, to);
      C.aliento(e, u, Fs[0], {
        f: 1.0,
        k: 1.7
      });
    }
  });
  // 33 — la lluvia ligera: las ruedas levantan el agua
  R(62.62, 63.92, 'lluvia', PARAMO, {
    z: 50,
    v: 5.6,
    cad: 1.15,
    agacha: 0.6
  }, {
    luz: luz(FRIO, [0.62, 0.36, -0.55], {
      dens: 0.0095
    }),
    n: 1.4,
    cara: ESF,
    p: [[1.6, 0.30, 2.4], [2.2, 0.50, 1.2]],
    m: [[0, 0.98, 0.1], [0, 1.0, 0.1]],
    fov: [54, 52],
    rola: [6, -2],
    ap: 0.005,
    cerca: 0.04,
    polvo: function (e, u, t, Fs, to) {
      C.lluvia(e, u, junto(to, u, 0, [0.4, 0, 0.9]), PARAMO.ALTO, {
        n: 620,
        radio: 3.4,
        h: 4,
        alfa: 0.75
      });
      salpicaR(e, u, to, 1.6);
    }
  });
  // 34 — el viento lo empuja de costado
  R(63.92, 65.03, 'viento', PARAMO, {
    z: 60,
    v: 4.6,
    cad: 1.05,
    agacha: 0.9
  }, {
    luz: luz(FRIO, [-0.55, 0.45, 0.35], {
      dens: 0.0085
    }),
    n: 1.3,
    cara: ESF,
    retoca: function (p, u) {
      p.torax[2] += 7 + 3 * Math.sin(u * 8);
      p.pelvis[2] += 3;
      p.cabeza[2] += 9;
      p.cabeza[1] -= 14;
      return p;
    },
    p: [[-0.6, 1.1, 4.6], [-1.3, 1.25, 4.0]],
    m: [[0, 1.0, 0.2], [0, 1.0, 0.2]],
    fov: [46, 46],
    rola: [7, 10],
    ap: 0.004,
    sombraR: 5,
    polvo: function (e, u, t, Fs, to) {
      var c = junto(to, u, 0, [0, 0.8, 1]);
      rafaga(e, u, c, 80, [0.96, 0, 0.28], 0.95);
      C.lluvia(e, u, junto(to, u, 0, [0, 0, 1.5]), PARAMO.ALTO, {
        n: 360,
        radio: 4,
        h: 4,
        viento: [7, 1.2]
      });
    }
  });

  /* ============================================================
     ETAPA 7: LOS ULTIMOS KILOMETROS
     ============================================================ */
  R(65.03, 67.70, 'ultimos', DURO, {
    z: 26,
    v: 4.2,
    cad: 1.05,
    parado: 1
  }, {
    luz: luz(FRIO, [-0.30, 0.45, -0.70], {
      dens: 0.0062
    }),
    n: 1.1,
    lug: {
      largo: [-30, 50],
      ancho: [-14, 14],
      paso: 0.4
    },
    desde: 0.3,
    cara: ESF,
    sudor: 0.6,
    otros: [OTRO(DURO, 0, {
      z: 21,
      d: -2.2,
      v: 4.1,
      parado: 1,
      fase: 0.4
    }), OTRO(DURO, 1, {
      z: 17.4,
      d: -1.0,
      v: 4.15,
      agacha: 0.5,
      fase: 0.7
    })],
    p: [[0.7, 0.9, 12.5], [0.4, 1.2, 10.5]],
    m: [[0, 1.0, -0.4], [0, 1.05, 0]],
    fov: [22, 22],
    rola: [2, -1],
    ap: 0.0016,
    sombraR: 7,
    polvo: neblina(DURO, 0.5, {
      radio: 22,
      r: [3, 7]
    })
  });
  // 36 — serpentea: la rueda de adelante busca los costados
  R(67.70, 69.92, 'serpentea', DURO, {
    z: 36,
    v: 3.4,
    cad: 0.95,
    parado: 1,
    ruta: function (s) {
      var z = 36 + s;
      return [DURO.R(z) + CARRIL + 0.85 * Math.sin(s * 1.05), z];
    }
  }, {
    luz: luz(FRIO, [0.50, 0.42, 0.50]),
    n: 1.4,
    cara: ESF,
    sudor: 0.8,
    p: [[0.75, 0.26, 2.7], [-0.75, 0.36, 2.9]],
    m: [[0, 1.10, 0.1], [0, 1.14, 0.1]],
    fov: [58, 56],
    rola: [10, -9],
    ap: 0.005,
    cerca: 0.04,
    polvo: function (e, u, t, Fs, to) {
      C.aliento(e, u, Fs[0], {
        f: 1.2,
        k: 1.3
      });
    }
  });
  // 37 — la altura: desde muy arriba, chiquito en la montaña
  R(69.92, 71.22, 'altura', FILO, {
    z: 60,
    v: 5,
    cad: 1.1
  }, {
    luz: luz(DIA, [-0.72, 0.34, 0.30], {
      dens: 0.0009,
      solC: 0xFFE4C0
    }),
    lug: {
      largo: [-60, 110],
      ancho: [-50, 40],
      paso: 0.9
    },
    p: [[3.8, 7, -9], [6.5, 17, -17]],
    m: [[-2.6, 0.2, 7], [-5.5, -2, 12]],
    fov: [52, 56],
    rola: [-10, 4],
    ap: 0.001,
    sombraR: 14,
    libre: true
  });
  // 38 — se sopla la mano helada
  R(71.22, 72.92, 'manos', DURO, {
    z: 30,
    v: 3.6,
    cad: 0.9,
    agacha: 0.1
  }, {
    luz: luz(FRIO, [0.42, 0.45, 0.62], {
      dens: 0.0085
    }),
    n: 1.1,
    modelo: de(FINO, {
      manoR: 'puno'
    }),
    tau: function (t) {
      return t - 70.6;
    },
    cara: function (t) {
      return {
        boca: 'o',
        abre: 0.30,
        cejas: -0.3,
        alza: 0.5,
        parpado: Math.max(0.3, C.parpado(t, 0.4))
      };
    },
    retoca: function (p, u) {
      p = TIRITA(p, u);
      p.cabeza[0] += 4;
      var F = C.esqueleto(p),
        c = F.cabeza,
        bo = C.pegado(F, 'cabeza', [0, 1.602, 0.118]),
        w = add(bo, add(mul(c.Z, 0.062), add(mul(c.X, -0.075), mul(c.Y, -0.03))));
      return C.lleva(p, 'R', w, 1, {
        polo: [-0.8, -0.8, 0.1],
        dedos: add(mul(c.X, 1), mul(c.Z, 0.15)),
        pulgar: add(mul(c.Y, 1), mul(c.Z, -0.2))
      });
    },
    p: [[-0.95, 1.22, 1.55], [-0.62, 1.34, 1.32]],
    m: [[-0.03, 1.42, 0.38], [-0.03, 1.46, 0.40]],
    fov: [44, 41],
    rola: [-5, 3],
    ap: 0.010,
    polvo: function (e, u, t, Fs, to) {
      neblina(DURO, 0.6, {
        radio: 18
      })(e, u, t, Fs, to);
      C.aliento(e, u, Fs[0], {
        f: 1.7,
        k: 2.0
      });
    }
  });
  // 39 — la fatiga
  R(72.92, 73.72, 'fatiga', DURO, {
    z: 22,
    v: 3.0,
    cad: 0.75,
    agacha: 0.9
  }, {
    luz: luz(FRIO, [-0.55, 0.45, 0.50]),
    n: 1.1,
    modelo: FINO,
    cara: CANSA,
    sudor: 1,
    retoca: function (p, u) {
      p.cabeza[0] += 26 + 5 * Math.sin(u * 7);
      p.cabeza[2] += 8;
      p.cuello[0] += 8;
      return p;
    },
    p: [[-1.35, 0.72, 1.05], [-1.15, 0.80, 0.95]],
    m: [[0, 1.24, 0.28], [0, 1.27, 0.30]],
    fov: [54, 52],
    rola: [-9, -5],
    ap: 0.008,
    polvo: function (e, u, t, Fs) {
      C.sudor(e, u, Fs[0], 12);
    }
  });
  // 40 — grandes pendientes
  R(73.72, 74.98, 'pendientes', DURO, {
    z: 44,
    v: 3.8,
    cad: 1.05,
    parado: 1
  }, {
    luz: luz(FRIO, [-0.62, 0.42, 0.20], {
      dens: 0.005
    }),
    n: 1.3,
    lug: {
      largo: [-20, 40],
      ancho: [-14, 14]
    },
    cara: ESF,
    sudor: 0.8,
    p: [[-3.4, 0.7, 0.6], [-3.9, 0.9, 1.4]],
    m: [[0, 1.0, 0.3], [0, 1.05, 0.5]],
    fov: [48, 48],
    rola: [-11, -15],
    ap: 0.004,
    sombraR: 4
  });

  /* ============================================================
     LA CIMA
     ============================================================ */
  var PA = [PC[0] + 0.2, 0, 37.1]; // donde posa: delante del cartel, de cara a -z
  function gente(ob) {
    CIMAV.pon(ob, 'gen', function () {
      var L = [],
        V = CIMAV;
      for (var i = 0; i < 26; i++) {
        var z = 7 + i * 1.15,
          l = i % 2 ? 1 : -1;
        if (l < 0 && z > 26) continue;
        L.push([V.R(z) + l * (MED + 0.8 + 0.7 * azar(i * 3)), z, l * -90 + 40 * (azar(i) - 0.5), i * 2.7 + 5]);
      }
      return C.publico(L, V.ALTO, {
        lod: 0,
        festeja: 0.8,
        sem: 6
      });
    }, {
      linea: 0.0011
    });
  }
  var FELIZ = function (t) {
    return {
      boca: 'abierta',
      abre: 0.85,
      feliz: true,
      alza: 0.5
    };
  };
  // 41 — los ultimos metros, con un brazo arriba
  Z.escena(74.98, 77.42, 'llegada', {
    luz: CIMA,
    n: 1.2,
    lugar: CIMAV.lugar(28, {
      largo: [-20, 34],
      ancho: [-18, 14],
      paso: 0.4
    }),
    desde: 0.2,
    sombraR: 6,
    figuras: [rueda(CIMAV, {
      z: 14,
      v: 5.2,
      cad: 1.0,
      agacha: 0.0,
      d: -1.2
    }, {
      modelo: de(BICI, {
        manoL: 'puno'
      }),
      cara: FELIZ,
      sudor: 0.5,
      retoca: function (p, u) {
        var k = suave(0.7, 1.1, u);
        p.cabeza[0] -= 8 * k;
        p.torax[0] -= 6 * k;
        return C.lleva(p, 'L', add(C.esqueleto(p).brazoL.o, [0.20, 0.50 + 0.03 * Math.sin(u * 12), 0.10]), k, {
          polo: [1, -0.2, 0.2],
          dedos: [0, 1, 0.1],
          pulgar: [-1, 0, 0.2]
        });
      }
    }), OTRO(CIMAV, 0, {
      z: 9.5,
      d: -2.2,
      v: 5.1,
      fase: 0.3
    })],
    objetos: function (u, t, ob, Fs, to) {
      cima(ob, u);
      gente(ob);
      ponRuedas(ob, to, u);
    },
    cam: function (q, t, u, Fs, to) {
      var e = suave(-0.05, 1.05, q),
        m = mano(t, 0.016, 2),
        x = CIMAV.R(28);
      return {
        p: [x + lerp(1.6, 0.4, e) + m[0], CIMAV.ALTO(x, 28) + lerp(0.6, 1.5, e) + m[1], lerp(29.5, 30.6, e)],
        m: add(junto(to, u, 0, [0, 1.25, 0.1]), [0, 0, 0]),
        fov: lerp(40, 46, e),
        rola: lerp(-4, 3, e),
        ap: 0.003
      };
    },
    polvo: function (e, u, t) {
      fumarola(e, t);
      C.papelitos && 0;
    }
  });
  // 42 — llega caminando con la bici y levanta la vista: el cartel
  Z.pista(77.42, 79.46, 'camina', {
    luz: luz(CIMA, [-0.62, 0.40, -0.45]),
    lugar: CIMAV.lugar(34, {
      largo: [-12, 20],
      ancho: [-14, 14]
    }),
    corr: {
      v: 1.15,
      f: 0.82,
      d: 0.62,
      x: PC[0] + 0.6,
      z: 31.2,
      modelo: de(BICI, {
        manoL: 'relajada'
      }),
      retoca: function (p, u, A) {
        var o = [PC[0] + 0.6 - 0.52, CIMAV.ALTO(PC[0], 31.2 + 1.15 * u), 31.2 + 1.15 * u];
        p.cabeza[0] -= 14;
        p.cabeza[1] -= 4;
        return C.lleva(p, 'R', [o[0] + 0.115, o[1] + 1.03, o[2] + 0.36], 1, {
          polo: [-0.7, -0.7, -0.4],
          dedos: [-0.35, -0.55, 0.75],
          pulgar: [0.9, 0.3, 0.2]
        });
      }
    },
    desde: 0.6,
    sombraR: 5,
    cara: function (t) {
      return {
        boca: 'o',
        abre: 0.5,
        alza: 0.9,
        ojos: 1.06,
        cejas: -0.1
      };
    },
    objetos: function (u, t, ob, F) {
      cima(ob, u);
      var z = 31.2 + 1.15 * u,
        x = PC[0] + 0.6 - 0.52;
      C.ponBici(ob, 'mia', {
        M: C.Mr([x, CIMAV.ALTO(x, z), z], -1.7, 0, 0),
        rueda: 1.15 * u / 0.335,
        pedal: 1.9
      }, CUADRO);
    },
    cam: function (g, q, t) {
      var e = suave(-0.05, 1.05, q),
        m = mano(t, 0.014, 3);
      var y0 = CIMAV.ALTO(PC[0], 30);
      return {
        p: [PC[0] + lerp(0.9, 0.35, e) + m[0], y0 + lerp(2.9, 2.35, e) + m[1], lerp(26.6, 28.2, e)],
        m: [PC[0] + lerp(0.35, 0.10, e), y0 + lerp(1.45, 1.75, e), 38],
        fov: 54,
        foco: 6,
        ap: 0.0025,
        rola: lerp(3, -1, e)
      };
    },
    emite: function (e, to, u, t) {
      fumarola(e, t);
    }
  });
  // 43 — el cartel, desde abajo hasta la bandera
  Z.escena(79.46, 81.62, 'cartel', {
    luz: luz(CIMA, [-0.55, 0.42, -0.60]),
    lugar: CIMAV.lugar(34, {
      largo: [-12, 20],
      ancho: [-14, 14]
    }),
    figuras: [],
    tau: function (t) {
      return t;
    },
    sombra: function () {
      return [PC[0], yC(PC[0], 39), 39, 5];
    },
    objetos: function (u, t, ob) {
      cima(ob, u);
    },
    cam: function (q, t) {
      var e = suave(-0.05, 1.05, q),
        m = mano(t, 0.012, 4),
        y = yC(PC[0], 40);
      return {
        p: [PC[0] + lerp(-3.4, 0.5, e) + m[0], y + lerp(0.7, 0.55, e) + m[1], lerp(33.4, 27.4, e)],
        m: [PC[0] + lerp(-0.9, 0, e), y + lerp(2.35, 1.85, e), 40],
        fov: lerp(50, 52, e),
        ap: 0.002,
        foco: lerp(7, 12, e),
        rola: lerp(-7, 0, e)
      };
    },
    polvo: function (e, u, t) {
      fumarola(e, t);
    }
  });
  // 44 — la foto: la bici arriba de la cabeza
  function alza(p, T, k) {
    var F,
      y = p.o[1] + 0.943 - 0.943,
      w = 0.012 * Math.sin(T * 5);
    p.torax[0] -= 5 * k;
    p.cabeza[0] -= 6 * k;
    ['L', 'R'].forEach(function (S, i) {
      var s = i ? -1 : 1;
      C.lleva(p, S, [PA[0] - s * 0.45, yC(PA[0], PA[2]) + 1.885 + w, PA[2] - 0.165], k, {
        polo: [-s * 0.9, -0.3, 0.35],
        dedos: [0, 0.94, -0.33],
        pulgar: [s, 0.1, 0]
      });
    });
    return p;
  }
  function arribaBici(ob, T, k) {
    var w = 0.012 * Math.sin(T * 5),
      y = yC(PA[0], PA[2]) + 1.885 + w;
    C.ponBici(ob, 'mia', {
      M: C.Mr([PA[0] - 0.09, y + 0.078 - 0.384, PA[2] - 0.20], 0, 90, 0),
      rueda: 0.6,
      pedal: 1.571
    }, CUADRO);
  }
  function posa(a, b, n, cam, o) {
    Z.escena(a, b, n, Object.assign({
      luz: luz(CIMA, [-0.45, 0.42, -0.70]),
      lugar: CIMAV.lugar(34, {
        largo: [-12, 20],
        ancho: [-14, 14]
      }),
      tau: function (t) {
        return t;
      },
      sombraR: 4,
      figuras: [{
        modelo: de(BICI, {
          manoL: 'agarra',
          manoR: 'agarra',
          fino: true
        }),
        pose: function (T) {
          return alza(C.parado(T, {
            suelo: yC,
            ancho: 0.20,
            p: PA,
            rumbo: 180
          }), T, 1);
        },
        cara: FELIZ
      }],
      objetos: function (u, t, ob) {
        cima(ob, u);
        arribaBici(ob, u, 1);
      },
      cam: cam,
      polvo: function (e, u, t) {
        fumarola(e, t);
      }
    }, o || {}));
  }
  posa(81.62, 83.42, 'foto', function (q, t) {
    var e = suave(-0.05, 1.05, q),
      m = mano(t, 0.012, 5),
      y = yC(PA[0], PA[2]);
    return {
      p: [PA[0] + lerp(2.0, 0.5, e) + m[0], y + lerp(0.45, 1.05, e) + m[1], PA[2] - lerp(3.2, 4.3, e)],
      m: [PA[0], y + lerp(1.48, 1.60, e), PA[2]],
      fov: 52,
      foco: lerp(3.6, 4.3, e),
      ap: 0.004,
      rola: lerp(7, -1, e)
    };
  });
  posa(83.42, 85.34, 'flash', function (q, t) {
    var e = suave(-0.05, 1.05, q),
      m = mano(t, 0.004, 5),
      y = yC(PA[0], PA[2]);
    return {
      p: [PA[0] - 0.05 + m[0], y + 1.45 + m[1], PA[2] - lerp(4.9, 4.55, e)],
      m: [PA[0], y + 1.78, PA[2]],
      fov: 48,
      foco: 4.6,
      ap: 0.002,
      rola: lerp(-3, -3, e)
    };
  }, {
    tau: function (t) {
      return t < 84.35 ? t : 84.35 + (t - 84.35) * 0.02;
    },
    reve: function (t) {
      var k = t < 84.35 ? 0 : Math.exp(-(t - 84.35) * 7.5);
      return {
        exp: 1 + 3.2 * k
      };
    }
  });

  /* ============================================================
     EL PREMIO
     ============================================================ */
  var MB = [CIMAV.R(50) - 9.5, 50],
    YB = function () {
      return yC(MB[0], MB[1]);
    }; // la banca de madera mira al nevado
  function mesa(ob) {
    CIMAV.pon(ob, 'mesa', function () {
      var m = new C.Malla(),
        y = YB(),
        x = MB[0],
        z = MB[1],
        w = 0x6E655A,
        V = function (a, b, h, g, c) {
          m.viga(add([x, y, z], a), add([x, y, z], b), h, g, C.tonoL(c || w, 1), 0);
        };
      for (var i = 0; i < 4; i++) V([-0.95, 0.745, 0.42 + i * 0.165], [0.95, 0.745, 0.42 + i * 0.165], 0.078, 0.024, i % 2 ? 0x6E655A : 0x7E7466);
      [-0.8, 0.8].forEach(function (s) {
        V([s, -0.1, 0.45], [s, 0.72, 0.62], 0.05, 0.05);
        V([s, -0.1, 0.90], [s, 0.72, 0.74], 0.05, 0.05);
      });
      [-0.10, 0.06].forEach(function (d, i) {
        V([-0.95, 0.44, d], [0.95, 0.44, d], 0.074, 0.022, i ? 0x6E655A : 0x7E7466);
      });
      [-0.75, 0.75].forEach(function (s) {
        V([s, -0.1, -0.02], [s, 0.42, -0.02], 0.11, 0.05);
      });
      // el queso y el pan sobre un plato
      m.tubo([[x + 0.17, y + 0.770, z + 0.74], [x + 0.17, y + 0.772, z + 0.74], [x + 0.17, y + 0.80, z + 0.74], [x + 0.17, y + 0.838, z + 0.74]], function (u) {
        return lerp(0.036, 0.050, u);
      }, C.colorL(0xF4F1EA), 12, 28);
      disco(m, [x + 0.17, y + 0.830, z + 0.74], 0.0475, 0xC27A28);
      m.tubo([[x + 0.17, y + 0.812, z + 0.74], [x + 0.17, y + 0.820, z + 0.74]], 0.0475, C.colorL(0x2F6FA8), 12, 28);
      m.tubo([[x - 0.25, y + 0.770, z + 0.70], [x - 0.25, y + 0.776, z + 0.70], [x - 0.25, y + 0.784, z + 0.70]], function (u) {
        return lerp(0.085, 0.115, u);
      }, C.colorL(0xF4F1EA), 12, 28);
      m.viga([x - 0.30, y + 0.80, z + 0.68], [x - 0.24, y + 0.80, z + 0.74], 0.042, 0.018, C.colorL(0xFBF3DC), 1);
      C.bulto(m, [x - 0.21, y + 0.812, z + 0.67], 0.048, 3, C.colorL(0xD39A4E), 1, {
        d: 3,
        ru: 0.12,
        ey: 0.62
      });
      return m.geo();
    }, {
      linea: 0.0016
    });
  }
  function sentado(T) {
    var y = YB(),
      P = [MB[0], y, MB[1]],
      r = Math.sin(T * 1.9);
    return {
      o: [P[0], y + 0.565, P[2] - 0.02],
      rumbo: 0,
      pelvis: [-4, 0, 0],
      abdomen: [5, 0, 0],
      torax: [5 - 1.2 * r, 0, 0],
      cuello: [2, 0, 0],
      cabeza: [-2, 0, 0],
      pieL: {
        p: [P[0] + 0.15, yC(P[0] + 0.15, P[2] + 0.42) + 0.076, P[2] + 0.42],
        gira: 8,
        polo: [0.15, 0.6, 1]
      },
      pieR: {
        p: [P[0] - 0.15, yC(P[0] - 0.15, P[2] + 0.42) + 0.076, P[2] + 0.42],
        gira: -8,
        polo: [-0.15, 0.6, 1]
      },
      brazoL: {
        p: [P[0] + 0.20, y + 0.812, P[2] + 0.44],
        polo: [0.9, -0.4, -0.5],
        dedos: [-0.55, -0.12, 0.8],
        pulgar: [-0.8, 0.25, -0.5]
      },
      brazoR: {
        p: [P[0] - 0.20, y + 0.812, P[2] + 0.44],
        polo: [-0.9, -0.4, -0.5],
        dedos: [0.55, -0.12, 0.8],
        pulgar: [0.8, 0.25, -0.5]
      }
    };
  }
  var SINCA = de(BICI, {
      casco: false,
      gorra: true,
      manoL: 'relajada',
      manoR: 'agarra',
      fino: true,
      colores: Object.assign({}, BICI.colores, {
        gorra: 0x17181B
      })
    }),
    ORO = luz(LUZ.dorada, [-0.62, 0.34, -0.50], {
      dens: 0.0006,
      niebla: 0xDCC8B4,
      nieblaSol: 0xFFDDA4
    });
  var ORO2 = luz(ORO, [-0.62, 0.42, 0.52]);
  function trago(p, k) {
    if (k <= 0) return {
      w: [MB[0] - 0.02, YB() + 0.812, MB[1] + 0.55],
      ej: [0, 1, 0],
      p: p
    };
    p.cabeza[0] -= 5 * k;
    var F = C.esqueleto(p),
      c = F.cabeza,
      y = YB(),
      bo = C.pegado(F, 'cabeza', [0, 1.600, 0.112]),
      ej = norma(add(mul([0, 1, 0], 1 - 0.30 * k), mul(c.Z, -0.30 * k))),
      w0 = [MB[0] - 0.02, y + 0.812, MB[1] + 0.55],
      w1 = add(bo, add(mul(ej, -0.040), mul(c.Z, 0.040))),
      w = mez(w0, w1, k);
    w[2] += 0.05 * Math.sin(Math.PI * k);
    return {
      w: w,
      ej: ej,
      p: C.lleva(p, 'R', add(w, [-0.088, -0.004, -0.034]), 1, {
        polo: [-0.9, -0.55, -0.1],
        dedos: [0.72, 0.0, 0.70],
        pulgar: ej
      })
    };
  }
  function KT(T) {
    return suave(88.35, 88.85, T);
  }
  function premio(a, b, n, cam, o) {
    Z.escena(a, b, n, Object.assign({
      luz: ORO,
      lugar: CIMAV.lugar(50, {
        largo: [-14, 24],
        ancho: [-14, 14]
      }),
      tau: function (t) {
        return t;
      },
      sombraR: 3.4,
      figuras: [{
        modelo: SINCA,
        pose: function (T) {
          return trago(sentado(T), KT(T)).p;
        },
        cara: function (T) {
          return KT(T) > 0.6 ? {
            boca: 'o',
            abre: 0.12,
            feliz: true,
            alza: 0.3
          } : {
            boca: 'sonrisa',
            feliz: T > 86.4,
            alza: 0.4,
            parpado: C.parpado(T, 0.4)
          };
        }
      }],
      objetos: function (u, t, ob, Fs) {
        cima(ob, u);
        mesa(ob);
        var q = trago(sentado(u), KT(u)),
          X = [1, 0, 0],
          Y = q.ej;
        ob.push({
          id: 'taza',
          geo: TAZA(),
          M: C.Me(add(q.w, mul(Y, -0.042)), norma(sub([-0.92, 0, -0.39], mul(Y, ve.dot([-0.92, 0, -0.39], Y)))), Y, norma(cruz(norma(sub([-0.92, 0, -0.39], mul(Y, ve.dot([-0.92, 0, -0.39], Y)))), Y))),
          linea: 0.0018
        });
        quieta(ob, 'mia', [MB[0] + 1.75, yC(MB[0] + 1.75, 50.9), 50.9], 118, 6);
      },
      cam: cam,
      polvo: function (e, u, t) {
        fumarola(e, t);
        C.vapor(e, u, add(trago(sentado(u), KT(u)).w, [0, 0.03, 0]), 1.3);
        C.vapor(e, u + 3, [MB[0] + 0.17, YB() + 0.84, MB[1] + 0.74], 1.2);
      }
    }, o || {}));
  }
  premio(85.34, 87.10, 'nevado', function (q, t) {
    var e = suave(-0.05, 1.05, q),
      m = mano(t, 0.014, 2),
      y = YB();
    return {
      p: [MB[0] + lerp(2.6, 1.7, e) + m[0], y + lerp(1.9, 1.45, e) + m[1], MB[1] - lerp(3.4, 2.7, e)],
      m: [MB[0] - lerp(0.9, 0.5, e), y + lerp(1.25, 1.15, e), MB[1] + 2.5],
      fov: 52,
      foco: 3.2,
      ap: 0.003,
      rola: lerp(3, -1, e)
    };
  });
  premio(87.10, 88.35, 'cafe', function (q, t) {
    var e = suave(-0.05, 1.05, q),
      m = mano(t, 0.005, 3),
      y = YB();
    return {
      p: [MB[0] + lerp(0.52, 0.22, e) + m[0], y + lerp(1.14, 1.08, e) + m[1], MB[1] + lerp(1.62, 1.48, e)],
      m: [MB[0] - lerp(0.04, 0.02, e), y + 0.87, MB[1] + 0.60],
      fov: 40,
      foco: lerp(1.22, 1.0, e),
      ap: 0.009,
      rola: lerp(-5, 2, e),
      cerca: 0.03
    };
  }, {
    luz: ORO2
  });
  premio(88.35, 89.50, 'sorbo', function (q, t) {
    var e = suave(-0.05, 1.05, q),
      m = mano(t, 0.008, 6),
      y = YB();
    return {
      p: [MB[0] + lerp(1.15, 0.95, e) + m[0], y + lerp(1.20, 1.24, e) + m[1], MB[1] + lerp(1.50, 1.35, e)],
      m: [MB[0] - 0.02, y + lerp(1.12, 1.18, e), MB[1] + 0.10],
      fov: 44,
      foco: 1.75,
      ap: 0.008,
      rola: lerp(4, -2, e)
    };
  }, {
    luz: ORO2
  });

  /* ============================================================
     ¿Y TU?
     ============================================================ */
  var PH = [PC[0] + 0.5, 0, 35.2];
  function habla(a, b, n, o) {
    Z.habla(a, b, n, Object.assign({
      modelo: BASE,
      manoL: 'puno',
      luz: luz(CIMA, [-0.45, 0.42, -0.70]),
      lugar: CIMAV.lugar(34, {
        largo: [-14, 20],
        ancho: [-14, 14]
      }),
      p: PH,
      sombraR: 4,
      objetos: function (u, t, ob) {
        cima(ob, u);
        quieta(ob, 'mia', [PC[0] + 2.0, yC(PC[0] + 2.0, 38.4), 38.4], -78, 7);
      },
      polvo: function (e, u, t) {
        fumarola(e, t);
      }
    }, o));
  }
  habla(89.50, 92.62, 'y tu', {
    pose: function (p, T, v) {
      var g = suave(89.50, 89.78, T),
        k = suave(89.56, 89.84, T) + 0.08 * Math.sin(clamp((T - 89.72) / 0.3, 0, 1) * Math.PI);
      p = C.parado(T, {
        suelo: yC,
        ancho: 0.15,
        p: PH,
        rumbo: 180
      });
      p.torax[1] += 6;
      p.cabeza[2] += 5 * suave(90.4, 90.8, T);
      p.cabeza[0] += 3 * v;
      p.brazoL = {
        flex: 6,
        abre: 26,
        codo: 62,
        adentro: 1.0,
        giro: 30,
        muneca: [0, 0]
      };
      return C.apunta(p, k, [-0.10, -0.12 + 0.012 * Math.sin(T * 9), -0.50], [-0.10, 0.03, -1], [-0.5, 0.85, 0], [0.8, -0.6, 0.1]);
    },
    cara: function (T) {
      return {
        alza: 0.7 * suave(89.8, 90.1, T),
        cejas: 0.1
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 2),
        e = suave(-0.05, 1.05, q);
      return {
        p: [PH[0] + lerp(-1.5, -0.25, e) + m[0], y + lerp(1.05, 1.30, e) + m[1], PH[2] - lerp(5.2, 2.1, suave(0, 0.9, q))],
        m: [PH[0] + lerp(-0.25, 0.02, e), y + lerp(1.75, 1.58, e), PH[2]],
        fov: 47,
        foco: lerp(5.0, 2.1, suave(0, 0.9, q)),
        ap: 0.004,
        rola: lerp(5, -2, e)
      };
    }
  });
  habla(92.62, 94.18, 'comentarios', {
    pose: function (p, T, v) {
      p = C.parado(T, {
        suelo: yC,
        ancho: 0.15,
        p: PH,
        rumbo: 180
      });
      var k = suave(92.56, 92.82, T),
        b = 0.05 * Math.abs(Math.sin((T - 92.75) * 7.5)) * suave(92.75, 92.85, T);
      p.cabeza[0] += 5 + 3 * v;
      p.cabeza[2] -= 4;
      p.torax[0] += 4;
      p.brazoL = {
        flex: 8,
        abre: 30,
        codo: 78,
        adentro: 1.1,
        giro: 40,
        muneca: [0, 0]
      };
      return C.apunta(p, k, [-0.10, -0.24 - b, -0.40], [-0.02, -1, -0.22], [-0.75, 0.1, -0.55], [1, -0.2, 0.1]);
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
        p: [PH[0] - 0.22 + m[0], y + 1.32 + m[1], PH[2] - lerp(2.25, 1.95, q)],
        m: [PH[0], y + 1.38, PH[2]],
        fov: 45,
        foco: 2.0,
        ap: 0.007,
        rola: 2
      };
    }
  });

  /* ============================================================
     LOS ROTULOS Y EL SONIDO
     ============================================================ */
  function nombres(t, to, r, H) {
    if (to.lugar !== MESA) return;
    var E = to.estado(t, to),
      pon = function (k, text, km, dx, dy, cuando, hasta, px) {
        if (t < cuando || t >= hasta) return;
        var a = C.proyectar(E.cam, add(enRuta(km), [0, 0.82, 0])),
          b = [clamp(a[0] + dx, 210, 870), clamp(a[1] + dy, 470, 1300)];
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
    if (to.nombre === 'perfil') pon('n0', 'MARIQUITA', 0, 60, -190, 6.0, 7.62);
    if (to.nombre === 'caldas') pon('n1', 'ALTO DE LETRAS', 80.6, 60, -190, 8.2, 9.83);
    if (to.nombre === 'mitad') pon('n2', 'MITAD DEL CAMINO', 40.3, 0, -240, 34.35, 35.32);
  }
  Z.registrar({
    nivel: {
      '*': 0.55,
      publico: 0.18
    },
    titulo: 'Alto de Letras en bicicleta (cine 3D)',
    etapasDe: 7,
    etapaPre: 'ETAPA ',
    paso: 'paso',
    escenas: ESCENAS(),
    rotulos: [[-0.45, 2.55, '¿ESTÁS *LOCO*?', 1.35], [2.66, 4.56, 'ALTO DE *LETRAS*', 1.15], [5.80, 9.70, 'CALDAS, *COLOMBIA*', 1.05], [75.2, 79.4, '¡LA *META*!', 1.4], [82.9, 85.3, '¡TU *FOTO*!', 1.35], [87.2, 89.4, 'UN BUEN *CAFÉ*', 1.2], [89.7, 92.6, '¿TE LE *MIDES*?', 1.25], [92.66, null, '¡TE LEO *ABAJO*!', 1.15]],
    etapas: [[9.95, 23.86, 1, 'MARIQUITA'], [23.98, 30.60, 2, 'FRESNO'], [30.72, 39.02, 3, 'PADUA'], [39.12, 46.12, 4, 'HERVEO'], [46.24, 53.78, 5, 'DELGADITAS'], [53.90, 64.96, 6, 'EL PÁRAMO'], [65.08, 74.92, 7, 'LO MÁS DURO']],
    fichas: [[16.85, 19.2, 'DE 28 A 32 °C', 'rojo'], [19.8, 21.05, 'RITMO SUAVE'], [21.35, 22.5, 'HIDRATACIÓN', 'verde'], [22.7, 23.86, 'PROTECTOR SOLAR', 'verde'], [28.05, 30.55, 'RAMPAS SOSTENIDAS', 'rojo'], [36.6, 39.0, 'AGUA Y COMIDA', 'verde'], [43.9, 46.1, 'NIEBLA'], [52.1, 53.78, 'MENOS OXÍGENO', 'rojo'], [57.1, 58.9, 'FRAILEJONES'], [60.7, 62.6, 'MENOS DE 10 °C', 'rojo'], [62.9, 64.96, 'LLUVIA Y VIENTO'], [70.6, 72.9, 'ALTURA Y FRÍO', 'rojo'], [73.0, 74.92, 'FATIGA Y PENDIENTE', 'rojo']],
    contadores: [{
      a: 495,
      unidad: 'M',
      cuando: 13.2,
      corre: [13.3, 14.4],
      hasta: 15.15,
      y: 1240,
      px: 220
    }, {
      de: 495,
      a: 1450,
      unidad: 'M',
      cuando: 25.75,
      corre: [25.8, 26.7],
      hasta: 27.6,
      y: 1260,
      px: 200
    }, {
      de: 2600,
      a: 3000,
      unidad: 'M',
      cuando: 49.4,
      corre: [49.5, 50.45],
      hasta: 51.4,
      y: 1250,
      px: 210
    }, {
      de: 3000,
      a: 3680,
      unidad: 'M',
      cuando: 79.6,
      corre: [79.7, 80.9],
      hasta: 81.6,
      y: 1240,
      px: 200
    }, {
      a: 80,
      unidad: 'KM',
      cuando: 85.5,
      corre: [85.55, 86.4],
      hasta: 87.05,
      y: 1240,
      px: 230
    }],
    claves: {
      loco: 'amarillo',
      letras: 'amarillo',
      oxigeno: 'rojo',
      frailejones: 'verde',
      exigente: 'rojo',
      meta: 'verde',
      foto: 'amarillo',
      cafe: 'amarillo',
      niebla: 'amarillo'
    },
    capas: nombres,
    suena: [['trueno', 0.0, 0.0], ['viento', 0.0, 0.7], ['whoosh', 1.05, 0.5], ['whoosh', 2.55, 0.6], ['rueda', 2.62, 0.9], ['golpe', 0.46, 0.4], ['pop', 5.95, 0.5], ['pop', 8.15, 0.6], ['whoosh', 5.6, 0.3], ['whoosh', 9.75, 0.4], ['rueda', 9.85, 0.7], ['campana', 10.1, 0.22], ['rueda', 13.15, 0.9], ['golpe', 14.4, 0.35], ['rueda', 15.25, 0.6], ['rueda', 19.3, 0.7], ['whoosh', 23.88, 0.5], ['rueda', 24.0, 0.8], ['rueda', 27.2, 0.7], ['rueda', 28.92, 0.9], ['golpe', 26.7, 0.35], ['publico', 30.7, 0.5], ['rueda', 30.7, 0.5], ['pop', 34.4, 0.5], ['agua', 37.32, 0.0], ['ola', 37.35, 0.35], ['pop', 38.45, 0.4], ['rueda', 39.1, 0.8], ['whoosh', 41.4, 0.3], ['rueda', 41.5, 0.6], ['rueda', 43.7, 0.5], ['whoosh', 46.1, 0.4], ['golpe', 50.6, 0.4], ['rueda', 48.6, 0.6], ['whoosh', 53.8, 0.3], ['rueda', 53.9, 0.6], ['rueda', 56.9, 0.5], ['whoosh', 63.85, 0.7], ['rueda', 65.1, 0.4], ['rueda', 67.75, 0.7], ['rueda', 73.75, 0.8], ['publico', 75.0, 0.9], ['publico', 76.4, 0.6], ['golpe', 81.0, 0.45], ['whoosh', 81.55, 0.4], ['foto', 84.33, 0.0], ['pop', 84.33, 0.9], ['golpe', 84.36, 0.4], ['pop', 87.15, 0.4], ['whoosh', 89.45, 0.4]].concat([3.0, 18.0, 28.3, 29.6, 51.1, 51.95, 52.8, 65.8, 68.2, 69.0, 72.95, 73.9].map(function (t, i) {
      return ['jadeo', t, i > 3 ? 0.9 : 0.6];
    })).concat([[1.1, 0.5], [16.7, 0.3], [25.7, 0.4], [46.2, 0.7], [48.6, 0.5], [54.0, 0.6], [56.5, 0.5], [59.2, 0.6], [62.6, 0.8], [63.9, 1.1], [65.2, 0.7], [69.9, 0.7], [71.2, 0.6], [77.4, 0.5], [79.5, 0.5], [85.4, 0.4]].map(function (q) {
      return ['viento', q[0], q[1]];
    })).filter(function (q) {
      return q[2] > 0;
    })
  });
  function ESCENAS() {
    return [{
      nombre: 'gancho',
      dur: 5.66,
      vo: 'Si estás loco y algún día quieres subir el Alto de Letras en bicicleta, mira este video.'
    }, {
      nombre: 'que-es',
      dur: 4.17,
      vo: 'El Alto de Letras es un puerto de montaña situado en Caldas, Colombia.'
    }, {
      nombre: 'mariquita',
      dur: 14.11,
      vo: 'Primera etapa, salida en Mariquita, Tolima, a 495 metros, al amanecer, entre 28 y 32 grados centígrados. Aquí arrancas con un ritmo suave, buena hidratación y una protección solar.'
    }, {
      nombre: 'fresno',
      dur: 6.72,
      vo: 'Etapa dos, ascenso a Fresno. Te encuentras con un terreno inclinado y con rampas sostenidas.'
    }, {
      nombre: 'padua',
      dur: 8.43,
      vo: 'Etapa tres, el paso por Padua. Aquí te encuentras a la mitad del recorrido, y es ideal para que recargues tus provisiones de agua y comida.'
    }, {
      nombre: 'herveo',
      dur: 7.10,
      vo: 'Etapa cuatro, cruce de Herveo. Aquí te adentras al bosque andino, y la niebla empieza a ser recurrente.'
    }, {
      nombre: 'delgaditas',
      dur: 7.65,
      vo: 'Etapa cinco, Alto de Delgaditas. En esta etapa superas los 3.000 metros y vas sintiendo la falta de oxígeno en tu respiración.'
    }, {
      nombre: 'paramo',
      dur: 11.19,
      vo: 'Etapa seis, entrada al páramo. Te encuentras con frailejones en el paisaje y la temperatura comienza a ser menos de 10 grados centígrados, con lluvias ligeras y vientos.'
    }, {
      nombre: 'ultimos',
      dur: 9.95,
      vo: 'Etapa siete, los últimos kilómetros. Esta es la etapa más exigente debido a su altura y las bajas temperaturas, fatiga y grandes pendientes.'
    }, {
      nombre: 'meta',
      dur: 10.36,
      vo: 'Y por último, la llegada a la meta, donde te encuentras con el famoso cartel del Alto de Letras, donde te puedes tomar tu foto cargando tu bicicleta.'
    }, {
      nombre: 'cafe',
      dur: 4.16,
      vo: 'Todo este recorrido merece un buen café caliente y una aguapanela.'
    }, {
      nombre: 'pregunta',
      dur: 4.68,
      vo: 'Y tú, ¿estás loco para subir el Alto de Letras? Te leo en los comentarios.'
    }];
  }
})(window);
