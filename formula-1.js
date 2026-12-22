/* GENERADO por compilar.js desde formula-1.jsx — no editar a mano. */
/* ============================================================
   FORMULA 1 (diciembre de 2026) — id: formula-1-3d
   La version propia de una referencia que trajo el autor, en el estilo cine (cine-tomas.jsx), con su voz.
   El camino a la Fórmula 1: kart, F4, F3, F2, la superlicencia, los 40 puntos y el asiento.
   Datos: superlicencia desde los 18 años (17 en casos excepcionales); 40 puntos o mas sumando las tres temporadas
   anteriores; el campeon de F2 suma 40, el de F3 30 y el de F4 12 (en.wikipedia.org/wiki/FIA_Super_Licence; formula1.com).
   Los autos, los colores y los pilotos son inventados: ningun logo ni decoracion de equipos, de la FIA ni de la F1.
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
    mano = C.mano;

  /* ---------------- quien es quien ---------------- */
  var MONO = {
    mochila: false,
    gorra: false,
    polainas: false,
    dorsal: false,
    mono: 0xFFC800,
    colores: {
      zapato: 0x17181B
    }
  };
  var TOR = Object.assign({}, MONO, {
    manoL: 'relajada',
    manoR: 'relajada',
    fino: true
  }); // de pie, sin casco
  var guan = {
    guantes: 0x17181B,
    zapato: 0x17181B
  };
  var PIL = Object.assign({}, MONO, {
    casco: 'piloto',
    manoL: 'agarra',
    manoR: 'agarra',
    colores: guan
  }); // al volante
  var PILA = Object.assign({}, PIL, {
    visera: 62,
    fino: true
  }); // con la visera arriba
  function rival(mono, casco, lado) {
    return Object.assign({}, MONO, {
      casco: 'piloto',
      manoL: 'agarra',
      manoR: 'agarra',
      mono: mono,
      lejos: true,
      colores: {
        guantes: 0x17181B,
        zapato: 0x17181B,
        casco: casco,
        cascoLado: lado || 0xF4F1EA
      }
    });
  }
  var RIV = [rival(0xD9362B, 0xD9362B), rival(0xC9CED6, 0x1FA6A0), rival(0x2F6FC0, 0xF4F1EA, 0x2F6FC0), rival(0x14905F, 0x14905F), rival(0xE8762B, 0x2B3550, 0xE8762B)];
  var EQUIPO = [[0x2B3550, 0x2B2827, 0xFFC800], [0x2B3550, 0x2B2827, 0xFFC800], [0x2B3550, 0x2B2827, 0xFFC800]].map(function (c) {
    return {
      mochila: false,
      gorra: true,
      polainas: false,
      dorsal: false,
      manoL: 'relajada',
      manoR: 'relajada',
      colores: {
        camiseta: c[0],
        short: c[1],
        gorra: c[2],
        ribete: c[2],
        zapato: c[1]
      }
    };
  });
  var Z = C.taller('formula-1-3d', {
    tor: TOR,
    otros: EQUIPO
  });

  // minimo y maximo sin esquina: el paneo frena suave
  function menor(a, b, d) {
    d = d || 0.8;
    return -d * Math.log(Math.exp(-a / d) + Math.exp(-b / d));
  }
  function mayor(a, b, d) {
    return -menor(-a, -b, d);
  }
  var _c = {};
  function una(id, f) {
    return _c[id] || (_c[id] = f());
  }
  // los autos: el color dice la categoria; el F1 de Tor es amarillo y negro
  var NG = 0x17181B,
    BL = 0xF4F1EA;
  var AUTO = {
    tor: function () {
      return C.monoplaza('f1', {
        color: 0xFFC800,
        detalle: NG,
        acento: BL,
        franja: 0xFFC800
      });
    },
    rojo: function () {
      return C.monoplaza('f1', {
        color: 0xC4241B,
        detalle: NG,
        acento: BL,
        franja: 0xF4F1EA
      });
    },
    plata: function () {
      return C.monoplaza('f1', {
        color: 0xBFC5CE,
        detalle: NG,
        acento: 0x1FA6A0,
        franja: 0xF4F1EA
      });
    },
    verde: function () {
      return C.monoplaza('f1', {
        color: 0x146B4C,
        detalle: NG,
        acento: 0xE0C050,
        franja: 0xF4F1EA
      });
    },
    azul: function () {
      return C.monoplaza('f1', {
        color: 0x24489A,
        detalle: NG,
        acento: 0xE8762B,
        franja: 0xF4F1EA
      });
    },
    f2: function () {
      return C.monoplaza('f2', {
        color: 0x6B3FA0,
        detalle: NG,
        acento: BL,
        franja: BL
      });
    },
    f2b: function () {
      return C.monoplaza('f2', {
        color: 0xD8D4CC,
        detalle: NG,
        acento: 0xD9362B,
        franja: BL
      });
    },
    f3: function () {
      return C.monoplaza('f3', {
        color: 0x1FA6A0,
        detalle: NG,
        acento: BL,
        franja: BL
      });
    },
    f3b: function () {
      return C.monoplaza('f3', {
        color: 0xE8762B,
        detalle: NG,
        acento: BL,
        franja: BL
      });
    },
    f4: function () {
      return C.monoplaza('f4', {
        color: 0x2F6FC0,
        detalle: NG,
        acento: BL,
        franja: BL
      });
    },
    f4b: function () {
      return C.monoplaza('f4', {
        color: 0xD9362B,
        detalle: NG,
        acento: BL,
        franja: BL
      });
    },
    f4c: function () {
      return C.monoplaza('f4', {
        color: 0xD8D4CC,
        detalle: NG,
        acento: 0x14905F,
        franja: BL
      });
    },
    k: function () {
      return C.kart({
        color: 0xE8762B,
        detalle: NG,
        acento: BL
      });
    },
    k2: function () {
      return C.kart({
        color: 0xD9362B,
        detalle: NG,
        acento: BL
      });
    },
    k3: function () {
      return C.kart({
        color: 0x2F6FC0,
        detalle: NG,
        acento: BL
      });
    },
    k4: function () {
      return C.kart({
        color: 0x14905F,
        detalle: NG,
        acento: BL
      });
    }
  };
  function auto(n) {
    return una('auto' + n, AUTO[n]);
  }

  /* ============================================================
     LA PISTA. Recta: el auto casi no se mueve y corre el suelo (corre). Curva: un arco de verdad, de radio R
     ============================================================ */
  function CERO() {
    return 0;
  }
  function recta(o) {
    return Object.assign({
      alto: CERO,
      eje: function (x, z) {
        return [x, z];
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-14, 14],
      ancho: [-13, 13],
      paso: 0.5,
      lejos: 1500,
      suelo: 'pista',
      medio: 6,
      anchoPiano: 1.1,
      piano: 0xD9362B,
      piano2: 0xF4F1EA,
      asfalto: 0x46474C,
      goma: [1.2, -1.2],
      arena: 0x4F7A26,
      arena2: 0x79A13A
    }, o || {});
  }
  var RECTA = recta(),
    QUIETA = recta({
      goma: [0, 0]
    });
  var BOXES = recta({
    medio: 40,
    asfalto: 0x5A5C62,
    anchoPiano: 0,
    pianoL: false,
    pianoR: false,
    goma: [2.2, -2.2]
  });
  function arcoDe(R, o) {
    return recta(Object.assign({
      eje: function (x, z) {
        return [Math.sqrt(x * x + z * z) - R, Math.atan2(z, x) * R];
      },
      centro: [R, 0],
      largo: [-46, 46],
      ancho: [-26, 26],
      paso: 0.6,
      medio: 4.6,
      goma: [-1.6, 0.4]
    }, o || {}));
  }
  var CK = 21,
    CF = 62,
    CURVAK = arcoDe(CK, {
      medio: 4.2,
      anchoPiano: 0.9
    }),
    CURVAF = arcoDe(CF, {
      largo: [-60, 60],
      paso: 0.8,
      medio: 6
    });
  // un punto de la curva: th en grados, d hacia afuera, h alto
  function pc(R, th, d, h) {
    var a = th * G2R;
    return [(R + d) * Math.cos(a), h || 0, (R + d) * Math.sin(a)];
  }

  // los carteles de la orilla y la tribuna
  function letrero(id, texto, fondo, tinta) {
    return una('let' + id, function () {
      return C.cartel(1024, 192, function (c, W, H) {
        c.fillStyle = fondo;
        c.fillRect(0, 0, W, H);
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        var px = H * 0.8;
        do {
          px -= 2;
          c.font = px + 'px "Archivo Black", Arial Black, Arial';
        } while (c.measureText(texto).width > W * 0.86);
        c.fillStyle = tinta;
        c.fillText(texto, W / 2, H / 2 + px * 0.05);
      });
    });
  }
  function LETS() {
    return [letrero('a', 'TORVICK', '#14110F', '#FFC800'), letrero('b', 'ENTRENA CON TOR', '#FFC800', '#14110F'), letrero('c', 'TORVICK', '#F4F1EA', '#14110F')];
  }
  function tabla() {
    return una('tabla', function () {
      var T = global.THREE;
      return C.juntar([{
        geo: new T.BoxGeometry(5.6, 1.05, 0.08),
        color: 0xFFFFFF,
        tipo: 8,
        p: [0, 0.78, 0]
      }]);
    });
  }
  function letra(ob, id, p, ry, i) {
    ob.push({
      id: id,
      geo: tabla(),
      M: C.Mt(p, ry),
      cartel: LETS()[i % 3],
      cartelA: [-2.8, 0.255, 5.6, 1.05],
      linea: 0.001,
      sombra: false
    });
  }
  function muro() {
    return una('muro', function () {
      var m = new C.Malla(),
        g = C.colorL(0xB9B7B0),
        r = C.colorL(0x8C8F96),
        i;
      m.viga([0, 0.14, -24], [0, 0.14, 24], 0.18, 0.14, g, 0);
      for (i = -24; i < 24; i += 3) m.viga([0.12, 0, i], [0.12, 3.0, i], 0.035, 0.035, r, 3, [0, 0, 1]);
      [1.5, 2.2, 2.95].forEach(function (y) {
        m.viga([0.12, y, -24], [0.12, y, 24], 0.012, 0.012, r, 3);
      });
      return m.geo();
    });
  }
  function tribu(sem) {
    return una('tribu' + sem, function () {
      return C.tribuna(0, -19, 19, 1, {
        filas: 9,
        sem: sem,
        paso: 0.74,
        techo: sem % 2 === 1,
        banderas: 0.09,
        alto0: 1.9
      });
    });
  }
  function arboles(sem) {
    return una('arb' + sem, function () {
      var L = [];
      for (var i = 0; i < 16; i++) L.push([azar(sem + i) * 14, -23 + i * 3 + azar(sem + i * 3) * 2, 5 + 4 * azar(sem + i * 7), sem * 9 + i]);
      return C.bosque(L, CERO, {
        lod: 1
      });
    });
  }
  function puente() {
    return una('puente', function () {
      var m = new C.Malla(),
        n = C.colorL(NG),
        y = C.colorL(0xFFC800);
      [1, -1].forEach(function (s) {
        m.viga([s * 9.6, 0, 0], [s * 9.6, 6.6, 0], 0.28, 0.28, n, 12, [0, 0, 1]);
      });
      m.viga([-9.9, 6.2, 0], [9.9, 6.2, 0], 0.32, 0.75, n, 12);
      m.viga([-9.9, 5.4, 0], [9.9, 5.4, 0], 0.34, 0.06, y, 12);
      m.viga([-9.9, 7.0, 0], [9.9, 7.0, 0], 0.34, 0.06, y, 12);
      return m.geo();
    });
  }
  // torres de luz para la noche
  function torre() {
    return una('torre', function () {
      var m = new C.Malla(),
        g = C.colorL(0x6D7177),
        l = C.colorL(0xFFFBEA),
        i,
        j;
      m.viga([0, 0, 0], [0, 15, 0], 0.16, 0.16, g, 3, [0, 0, 1]);
      m.viga([-0.4, 15.4, -1.7], [-0.4, 15.4, 1.7], 0.10, 0.9, C.colorL(0x2B2C30), 3);
      for (i = 0; i < 5; i++) for (j = 0; j < 2; j++) m.viga([-0.52, 15.0 + j * 0.8, -1.35 + i * 0.67 - 0.24], [-0.52, 15.0 + j * 0.8, -1.35 + i * 0.67 + 0.24], 0.03, 0.27, l, 7);
      return m.geo();
    });
  }
  // todo lo que pasa al costado de la recta: se repite cada 48 metros
  function orillas(ob, s, o) {
    o = o || {};
    var L = 48,
      r = (s % L + L) % L,
      n0 = Math.floor(s / L),
      k,
      x = o.x || 10.2;
    for (k = o.de == null ? -2 : o.de; k <= (o.a == null ? 4 : o.a); k++) {
      var z = k * L - r,
        q = n0 + k,
        par = (q % 2 + 2) % 2;
      [1, -1].forEach(function (l) {
        var i = l > 0 ? 'l' : 'r';
        ob.push({
          id: 'mu' + i + (q % 8 + 8) % 8,
          geo: muro(),
          M: C.Mt([l * x, 0, z], l > 0 ? 0 : 180),
          sombra: false,
          linea: 0.0008
        });
        if (!o.pelado) for (var j = 0; j < 4; j++) letra(ob, 'le' + i + (q % 8 + 8) % 8 + j, [l * (x - 0.24), 0, z - 18 + j * 12], l > 0 ? -90 : 90, q + j + 9);
        if (par === 0 === l > 0 || o.lleno) ob.push({
          id: 'tr' + i + (q % 8 + 8) % 8,
          geo: tribu(1 + par),
          M: l > 0 ? C.Mt([x + 2.4, 0, z], 0) : C.Mt([-x - 2.4, 0, z], 180),
          sombra: false,
          linea: 0.0009
        });else ob.push({
          id: 'ar' + i + (q % 8 + 8) % 8,
          geo: arboles(2 + par),
          M: C.Mt([l * (x + 4) - (l < 0 ? 14 : 0), 0, z]),
          sombra: false,
          linea: 0.001
        });
        if (o.noche && par === 0) ob.push({
          id: 'to' + i + (q % 8 + 8) % 8,
          geo: torre(),
          M: C.Mt([l * (x + 1.2), 0, z + 12], l > 0 ? 0 : 180),
          sombra: false,
          linea: 0.0008
        });
      });
      if ((q % 3 + 3) % 3 === 1 && o.puentes !== false) {
        ob.push({
          id: 'pu' + (q % 6 + 6) % 6,
          geo: puente(),
          M: C.Mt([0, 0, z + 20]),
          sombra: false
        });
        ob.push({
          id: 'pl' + (q % 6 + 6) % 6,
          geo: tabla(),
          M: C.Mt([0, 4.55, z + 19.6], 180, [2.1, 2.1, 1]),
          cartel: LETS()[0],
          cartelA: [-2.8, 0.255, 5.6, 1.05],
          linea: 0,
          sombra: false
        });
      }
    }
  }
  // lo que rodea a la curva: carteles, muro y tribunas afuera
  function orillasCurva(ob, R, o) {
    o = o || {};
    var d = o.d || 9,
      n = o.n || 9,
      a0 = o.a0 == null ? -60 : o.a0,
      a1 = o.a1 == null ? 80 : o.a1,
      i;
    for (i = 0; i <= n; i++) {
      var th = lerp(a0, a1, i / n),
        p = pc(R, th, d, 0);
      letra(ob, 'lc' + i, p, -th - 90, i);
    }
    var nt = o.tribunas == null ? 3 : o.tribunas;
    for (i = 0; i < nt; i++) {
      var t2 = lerp(a0 + 14, a1 - 14, nt > 1 ? i / (nt - 1) : 0.5);
      ob.push({
        id: 'tc' + i,
        geo: tribu(1 + i % 2),
        M: C.Mt(pc(R, t2, d + (o.dt || 7), 0), -t2),
        sombra: false,
        linea: 0.0009
      });
    }
    if (o.dentro !== false) ob.push({
      id: 'arc',
      geo: arboles(5),
      M: C.Mt([-6, 0, 0]),
      sombra: false,
      linea: 0.001
    });
  }

  /* ---------------- los autos en una toma: [{ A, quien, en(u, t) -> { p, rumbo, rola, cabecea, s, dobla, volante, mira, fuerza }, cara, ve }] ---------------- */
  function vibra(e, u, k) {
    k = k == null ? 1 : k;
    e.p = [e.p[0], (e.p[1] || 0) + 0.004 * k * Math.sin(u * 71), e.p[2]];
    e.cabecea = (e.cabecea || 0) + 0.10 * k * Math.sin(u * 47);
    e.rola = (e.rola || 0) + 0.14 * k * Math.sin(u * 39 + 1);
    return e;
  }
  function carrera(de, a, nombre, o) {
    var conQ = o.autos.filter(function (q) {
      return q.quien !== null;
    });
    Z.escena(de, a, nombre, Object.assign({
      desde: 0,
      sombraR: 6
    }, o, {
      figuras: conQ.map(function (q, i) {
        return {
          modelo: q.quien || (q === o.autos[0] ? PIL : RIV[i % RIV.length]),
          caraId: q === o.autos[0] ? undefined : 'riv' + i,
          ve: q.ve,
          linea: q === o.autos[0] ? undefined : 0.0012,
          cara: q.cara || function (t) {
            return {
              boca: 'seria',
              cejas: 0.5,
              parpado: C.parpado(t, i)
            };
          },
          pose: function (u) {
            var e = q.en(u);
            return Object.assign(C.maneja(q.A.S, C.plantaAuto(e), {
              gira: e.volante,
              mira: e.mira,
              fuerza: e.fuerza
            }), {});
          }
        };
      }).concat(o.gente || []),
      objetos: function (u, t, ob, Fs, to, k, ac) {
        o.autos.forEach(function (q, i) {
          var e = q.en(u);
          C.ponAuto(ob, 'au' + i, q.A, C.plantaAuto(e), {
            s: e.s,
            dobla: e.dobla,
            volante: e.volante,
            traba: e.traba
          }, q.mas);
        });
        if (o.mas) o.mas(u, t, ob, Fs, to, k, ac);
      },
      cam: function (k, t, u, Fs, to) {
        return Object.assign({
          libre: true
        }, o.cam(k, t, u, o.autos[0].en(u), Fs, to));
      },
      sombra: o.sombra || function (Fs, to, u) {
        var p = o.autos[0].en(u).p;
        return [p[0], 0, p[2] + 0.3, o.sombraR || 6];
      }
    }));
  }
  // en la recta: va casi quieto en el cuadro; v solo hace girar las ruedas
  function firme(x, z, v, o) {
    o = o || {};
    return function (u) {
      var X = typeof x === 'function' ? x(u) : x,
        zz = typeof z === 'function' ? z(u) : z,
        dx = typeof x === 'function' ? (x(u + 0.02) - x(u - 0.02)) / 0.04 : 0,
        r = Math.atan2(dx, v) / G2R;
      return vibra({
        p: [X, 0, zz],
        rumbo: r * 1.4 + (o.rumbo || 0),
        rola: -dx * 0.25,
        s: v * u,
        dobla: r * 1.2,
        volante: -r * 5 + 1.5 * Math.sin(u * 9 + (o.fase || 0)),
        mira: o.mira || [0, 0],
        fuerza: [clamp(dx * 0.1, -1, 1), o.freno || 0]
      }, u + (o.fase || 0), o.k);
    };
  }
  // en la curva: th0 grados en u = 0, v en m/s, d(u) hacia afuera; derrape: grados de cola afuera
  function girando(R, th0, v, d, o) {
    o = o || {};
    return function (u) {
      var D = typeof d === 'function' ? d(u) : d,
        sv = typeof v === 'function' ? v(u) : v * u,
        th = th0 + sv / (R + D) / G2R,
        D1 = typeof d === 'function' ? (d(u + 0.02) - d(u - 0.02)) / 0.04 : 0,
        der = o.derrape ? typeof o.derrape === 'function' ? o.derrape(u) : o.derrape : 0;
      return vibra({
        p: pc(R, th, D, 0),
        th: th,
        d: D,
        rumbo: -th + Math.atan2(D1, typeof v === 'function' ? 14 : v) / G2R - der,
        rola: o.rola == null ? 1.6 : o.rola,
        s: sv,
        dobla: (o.dobla == null ? -7 : o.dobla) + der * 1.3,
        volante: (o.volante == null ? 42 : o.volante) - der * 3.2 + 3 * Math.sin(u * 11),
        mira: [0, -26],
        fuerza: [1, 0],
        traba: o.traba
      }, u + (o.fase || 0), o.k);
    };
  }

  /* ---------------- chispas del piso, humo de goma y aire caliente ---------------- */
  function chispero(e, u, p, v, o) {
    o = Object.assign({
      n: 60,
      vida: 0.34,
      k: 1,
      x: 0.5,
      sem: 1,
      dir: -1
    }, o || {});
    for (var i = 0; i < o.n; i++) {
      var f = (u / o.vida + i / o.n + azar(i * 1.7)) % 1,
        s = i * 3.1 + o.sem + Math.floor(u / o.vida + i / o.n + azar(i * 1.7)) * 17,
        te = f * o.vida,
        x = p[0] + (azar(s) - 0.5) * o.x + (azar(s + 1) - 0.5) * 2.2 * te,
        y = p[1] + 0.03 + (0.6 + 2.6 * azar(s + 2)) * te - 5 * te * te,
        z = p[2] + o.dir * v * (0.35 + 0.5 * azar(s + 3)) * te;
      if (y < 0.005) y = 0.01;
      e(x, y, z, 0.010 + 0.012 * azar(s + 4), 0, 1, 3, 0, 9 * o.k, 4.2 * o.k, 1.0 * o.k, 1 - f);
    }
  }
  function goma(e, u, donde, o) {
    o = Object.assign({
      cada: 0.045,
      vida: 0.9,
      n: 3,
      tam: 0.8,
      alfa: 0.34,
      v: 0.9,
      desde: 0,
      hasta: 99,
      dir: [0, 0, 0],
      corre: null
    }, o || {});
    var k1 = Math.floor(Math.min(u, o.hasta) / o.cada),
      k;
    for (k = k1; k > k1 - o.vida * 1.4 / o.cada && k * o.cada >= o.desde; k--) {
      var t0 = k * o.cada,
        P = donde(t0),
        te = u - t0;
      P.forEach(function (p, j) {
        var q = o.corre ? [p[0], p[1], p[2] - o.corre * te] : p;
        C.humo(e, q, te, {
          n: o.n,
          v: o.v,
          sem: k * 2 + j + 3,
          vida: o.vida,
          tam: o.tam,
          alfa: o.alfa,
          dir: o.dir,
          tono: [0.93, 0.93, 0.95]
        });
      });
    }
  }
  function deAuto(e, v) {
    var P = C.plantaAuto(e);
    return add(P.o, add(add(mul(P.X, v[0]), mul(P.Y, v[1])), mul(P.Z, v[2])));
  }

  /* ============================================================
     EL GARAJE Y SUS COSAS
     ============================================================ */
  var GARAJE = {
    sol: [-0.36, 0.66, 0.66],
    solC: 0xF6F4EE,
    solK: 1.45,
    amb: 0x7E8AA4,
    ambK: 0.52,
    hor: 0x8C929E,
    horK: 0.50,
    reb: 0x5C5E64,
    rebK: 0.30,
    niebla: 0x16181D,
    nieblaSol: 0x2A2F3A,
    nieblaSolK: 1,
    dens: 0.004,
    blando: 0.05,
    cielo: {
      alto: 0x0B0C10,
      medio: 0x101218,
      bajo: 0x181A20,
      halo: 0x20242C,
      haloK: 0.1,
      nubes: 0,
      tam: 1,
      discoK: 0
    }
  };
  var TALLER = recta({
    medio: 40,
    asfalto: 0x4E5157,
    anchoPiano: 0,
    pianoL: false,
    pianoR: false,
    goma: [30, -30],
    lejos: 60
  });
  function garaje() {
    return una('garaje', function () {
      var m = new C.Malla(),
        a = C.colorL(0x22252B),
        b = C.colorL(0x474B54),
        y = C.colorL(0xFFC800),
        l = C.colorL(0xFFFFFF),
        g = C.colorL(0x3A3E46),
        W = 7.4,
        D = -5.2,
        i,
        j;
      m.viga([-W, 2, D], [W, 2, D], 0.1, 2.0, b, 0);
      m.viga([-W, 0.55, D + 0.12], [W, 0.55, D + 0.12], 0.04, 0.55, a, 0);
      m.viga([-W, 1.13, D + 0.13], [W, 1.13, D + 0.13], 0.05, 0.03, y, 12);
      m.viga([-W, 4.05, D], [-W, 4.05, 9], 0.2, 0.05, a, 0);
      [1, -1].forEach(function (s) {
        m.viga([s * W, 2, D], [s * W, 2, 8], 0.1, 2.0, b, 0);
        m.viga([s * (W - 0.12), 0.55, D], [s * (W - 0.12), 0.55, 8], 0.04, 0.55, a, 0);
        m.viga([s * (W - 0.13), 1.13, D], [s * (W - 0.13), 1.13, 8], 0.05, 0.03, y, 12);
        // muebles, gomas apiladas
        m.viga([s * 5.4, 0.45, D + 0.55], [s * 3.2, 0.45, D + 0.55], 0.32, 0.45, g, 12);
        for (i = 0; i < 4; i++) m.viga([s * (3.45 + i * 0.56), 0.2, D + 0.89], [s * (3.45 + i * 0.56), 0.74, D + 0.89], 0.24, 0.006, C.colorL(i % 2 ? 0xC4241B : 0x55585F), 12, [0, 0, 1]);
        m.viga([s * 5.45, 0.93, D + 0.55], [s * 3.15, 0.93, D + 0.55], 0.36, 0.03, C.colorL(0x9AA0A8), 3);
      });
      for (i = 0; i < 4; i++) m.viga([-5.6, 3.9, D + 1.6 + i * 2.2], [5.6, 3.9, D + 1.6 + i * 2.2], 0.09, 0.03, l, 7);
      return m.geo();
    });
  }
  function gomas() {
    return una('gomas', function () {
      var T = global.THREE,
        L = [];
      [0, 1, 2].forEach(function (i) {
        L.push({
          geo: new T.TorusGeometry(0.255, 0.125, 14, 30),
          color: 0x1D1D1F,
          tipo: 0,
          r: [90, 0, 0],
          p: [0, 0.16 + i * 0.30, 0]
        }, {
          geo: new T.TorusGeometry(0.27, 0.012, 6, 30),
          color: [0xD9362B, 0xFFC800, 0xF4F1EA][i],
          tipo: 0,
          r: [90, 0, 0],
          p: [0, 0.284 + i * 0.30, 0]
        });
      });
      return C.juntar(L);
    });
  }
  function pared() {
    return una('pared', function () {
      return C.cartel(1024, 256, function (c, W, H) {
        c.fillStyle = '#22252B';
        c.fillRect(0, 0, W, H);
        c.fillStyle = '#FFC800';
        c.font = '190px "Archivo Black", Arial Black, Arial';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('TORVICK', W / 2, H / 2 + 8);
      });
    });
  }
  function enGaraje(ob, o) {
    ob.push({
      id: 'gar',
      geo: garaje(),
      M: C.Mt([0, 0, 0]),
      sombra: false,
      linea: 0.0009
    });
    ob.push({
      id: 'garT',
      geo: tabla(),
      M: C.Mt([0, 2.05, -5.08], 0, [0.62, 0.72, 1]),
      cartel: pared(),
      cartelA: [-2.8, 0.255, 5.6, 1.05],
      linea: 0,
      sombra: false
    });
    [[-2.4, -4.3], [2.4, -4.3], [-6.4, -2.6], [6.4, -2.6], [6.5, 0.4]].forEach(function (p, i) {
      ob.push({
        id: 'gom' + i,
        geo: gomas(),
        M: C.Mt([p[0], 0, p[1]])
      });
    });
  }
  // la tarjeta de la superlicencia (inventada: sin escudos)
  function tarjeta() {
    return una('tarj', function () {
      return C.cartel(1024, 640, function (c, W, H) {
        c.fillStyle = '#DDD8CC';
        c.fillRect(0, 0, W, H);
        c.fillStyle = '#14110F';
        c.fillRect(0, 0, W, 150);
        c.fillStyle = '#FFC800';
        c.fillRect(0, 150, W, 16);
        c.textBaseline = 'middle';
        c.textAlign = 'left';
        c.fillStyle = '#FFC800';
        c.font = '86px "Archivo Black", Arial Black, Arial';
        c.fillText('SUPERLICENCIA', 48, 82);
        c.fillStyle = '#C9C3B8';
        c.fillRect(48, 214, 270, 340);
        c.save();
        c.beginPath();
        c.rect(48, 214, 270, 340);
        c.clip();
        c.fillStyle = '#FFC800';
        c.beginPath();
        c.ellipse(183, 590, 150, 120, 0, 0, 7);
        c.fill();
        c.fillStyle = '#F4F1EA';
        c.strokeStyle = '#14110F';
        c.lineWidth = 9;
        c.beginPath();
        c.ellipse(183, 368, 82, 102, 0, 0, 7);
        c.fill();
        c.stroke();
        c.fillStyle = '#14110F';
        [[152, 360], [214, 360]].forEach(function (p) {
          c.beginPath();
          c.ellipse(p[0], p[1], 11, 16, 0, 0, 7);
          c.fill();
        });
        c.beginPath();
        c.arc(183, 396, 34, 0.25, 2.9);
        c.stroke();
        c.restore();
        c.lineWidth = 8;
        c.strokeRect(48, 214, 270, 340);
        var L = [['PILOTO', 'TOR'], ['EDAD', '18 O MÁS'], ['PUNTOS', '40']];
        L.forEach(function (q, i) {
          var y = 250 + i * 108;
          c.fillStyle = '#6B655C';
          c.font = '700 40px "Barlow Semi Condensed", Arial';
          c.fillText(q[0], 368, y);
          c.fillStyle = '#14110F';
          c.font = '62px "Archivo Black", Arial Black, Arial';
          c.fillText(q[1], 368, y + 50);
        });
        c.fillStyle = '#16A06A';
        c.beginPath();
        c.arc(894, 470, 74, 0, 7);
        c.fill();
        c.strokeStyle = '#FFFFFF';
        c.lineWidth = 20;
        c.lineCap = 'round';
        c.lineJoin = 'round';
        c.beginPath();
        c.moveTo(858, 472);
        c.lineTo(884, 498);
        c.lineTo(932, 444);
        c.stroke();
      });
    });
  }
  function tarjetaGeo() {
    return una('tarjG', function () {
      var T = global.THREE;
      return C.juntar([{
        geo: new T.BoxGeometry(0.256, 0.16, 0.004),
        color: 0xFFFFFF,
        tipo: 8
      }, {
        geo: new T.BoxGeometry(0.264, 0.168, 0.003),
        color: 0x14110F,
        tipo: 12,
        p: [0, 0, -0.002]
      }]);
    });
  }
  function ponTarjeta(ob, M) {
    ob.push({
      id: 'tarjeta',
      geo: tarjetaGeo(),
      M: M,
      cartel: tarjeta(),
      cartelA: [-0.128, -0.08, 0.256, 0.16],
      linea: 0.0011
    });
  }
  // la barrera de la salida: poste, brazo rojo y blanco y luz
  function posteB() {
    return una('posteB', function () {
      var m = new C.Malla(),
        n = C.colorL(NG),
        y = C.colorL(0xFFC800);
      m.viga([0, 0, 0], [0, 1.05, 0], 0.19, 0.24, y, 12, [0, 0, 1]);
      m.viga([0, 1.05, 0], [0, 1.12, 0], 0.21, 0.26, n, 12, [0, 0, 1]);
      m.viga([0, 0.45, 0.20], [0, 0.95, 0.20], 0.13, 0.06, n, 12, [0, 0, 1]);
      m.viga([0, 1.1, 0], [0, 2.0, 0], 0.03, 0.03, n, 12, [0, 0, 1]);
      m.viga([0, 1.98, 0.02], [0, 2.62, 0.02], 0.15, 0.10, n, 12, [0, 0, 1]);
      return m.geo();
    });
  }
  function brazoB() {
    return una('brazoB', function () {
      var T = global.THREE,
        L = [];
      for (var i = 0; i < 9; i++) L.push({
        geo: new T.BoxGeometry(0.5, 0.13, 0.045),
        color: i % 2 ? 0xF4F1EA : 0xD9362B,
        tipo: 12,
        p: [0.25 + i * 0.5, 0, 0]
      });
      L.push({
        geo: new T.BoxGeometry(0.5, 0.26, 0.09),
        color: NG,
        tipo: 12,
        p: [-0.25, 0, 0]
      });
      return C.juntar(L);
    });
  }
  function foquito(rojo) {
    return una('foq' + rojo, function () {
      var T = global.THREE;
      return C.juntar([{
        geo: new T.CylinderGeometry(0.095, 0.095, 0.03, 24),
        color: rojo === 1 ? 0xFF2A1E : rojo === 2 ? 0x2BFF7E : 0x26282D,
        tipo: rojo ? 7 : 0,
        r: [90, 0, 0]
      }]);
    });
  }
  function barrera(ob, x, z, ang, verde) {
    ob.push({
      id: 'bPoste',
      geo: posteB(),
      M: C.Mt([x, 0, z])
    });
    ob.push({
      id: 'bBrazo',
      geo: brazoB(),
      M: C.Mr([x, 0.95, z + 0.06], 0, 180, -ang)
    });
    [[2.48, verde ? 0 : 1], [2.16, verde ? 2 : 0]].forEach(function (q, i) {
      ob.push({
        id: 'bL' + i + q[1],
        geo: foquito(q[1]),
        M: C.Mt([x, q[0], z + 0.135]),
        linea: 0,
        sombra: false
      });
    });
  }
  // el trofeo, el podio, la moneda y la bandera a cuadros
  function copa(k) {
    return una('copa' + (k || 0), function () {
      var T = global.THREE,
        V = function (x, y) {
          return new T.Vector2(x, y);
        },
        oro = [0xF0B93A, 0xD5DAE0, 0xC98A4E][k || 0];
      return C.juntar([{
        geo: new T.LatheGeometry([V(0, 0.20), V(0.016, 0.20), V(0.022, 0.16), V(0.034, 0.145), V(0.030, 0.17), V(0.022, 0.22), V(0.055, 0.25), V(0.098, 0.30), V(0.118, 0.37), V(0.124, 0.45), V(0.130, 0.465), V(0.118, 0.465), V(0.108, 0.40), V(0.07, 0.32), V(0, 0.30)], 40),
        color: oro,
        tipo: 12
      }, {
        geo: new T.LatheGeometry([V(0, 0.15), V(0.05, 0.15), V(0.072, 0.13), V(0.072, 0.12), V(0, 0.12)].reverse(), 32),
        color: oro,
        tipo: 12
      }, {
        geo: new T.CylinderGeometry(0.078, 0.092, 0.12, 32),
        color: NG,
        tipo: 12,
        p: [0, 0.06, 0]
      }, {
        geo: new T.BoxGeometry(0.09, 0.045, 0.012),
        color: oro,
        tipo: 12,
        p: [0, 0.06, 0.085]
      }, {
        geo: new T.TorusGeometry(0.055, 0.011, 10, 24, 3.6),
        color: oro,
        tipo: 12,
        p: [0.135, 0.375, 0],
        r: [0, 0, -100]
      }, {
        geo: new T.TorusGeometry(0.055, 0.011, 10, 24, 3.6),
        color: oro,
        tipo: 12,
        p: [-0.135, 0.375, 0],
        r: [0, 0, 78]
      }]);
    });
  }
  function numeral(n, fondo, tinta) {
    return una('num' + n + fondo, function () {
      return C.cartel(512, 512, function (c, W, H) {
        c.fillStyle = fondo || '#14110F';
        c.fillRect(0, 0, W, H);
        c.fillStyle = tinta || '#FFC800';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = (String(n).length > 1 ? 330 : 430) + 'px "Archivo Black", Arial Black, Arial';
        c.fillText(n, W / 2, H / 2 + 20);
      });
    });
  }
  function cajon() {
    return una('cajon', function () {
      var T = global.THREE;
      return C.juntar([{
        geo: new T.BoxGeometry(1.3, 1, 1.1),
        color: 0x1B1D22,
        tipo: 12,
        p: [0, 0.5, 0]
      }, {
        geo: new T.BoxGeometry(1.34, 0.05, 1.14),
        color: 0xFFC800,
        tipo: 12,
        p: [0, 0.985, 0]
      }]);
    });
  }
  function cuadro1() {
    return una('cuadro1', function () {
      var T = global.THREE;
      return C.juntar([{
        geo: new T.BoxGeometry(1, 1, 0.02),
        color: 0xFFFFFF,
        tipo: 8
      }]);
    });
  }
  function numero(ob, id, n, p, k, ry, fondo, tinta) {
    ob.push({
      id: id,
      geo: cuadro1(),
      M: C.Mt(p, ry || 0, k),
      cartel: numeral(n, fondo, tinta),
      cartelA: [-0.5, -0.5, 1, 1],
      linea: 0,
      sombra: false
    });
  }
  function podio(ob) {
    [[0, 0.92, 1], [1.32, 0.62, 2], [-1.32, 0.46, 3]].forEach(function (q, i) {
      ob.push({
        id: 'caj' + i,
        geo: cajon(),
        M: C.Mt([q[0], 0, 0], 0, [1, q[1], 1])
      });
      numero(ob, 'cajN' + i, q[2], [q[0], q[1] * 0.47, 0.556], [0.36, 0.36, 1], 0, '#1B1D22', '#FFC800');
    });
  }
  function moneda() {
    return una('moneda', function () {
      var T = global.THREE;
      return C.juntar([{
        geo: new T.CylinderGeometry(0.030, 0.030, 0.0045, 40),
        color: 0xF0B93A,
        tipo: 12
      }, {
        geo: new T.TorusGeometry(0.029, 0.0026, 8, 40),
        color: 0xC98F20,
        tipo: 12,
        r: [90, 0, 0]
      }, {
        geo: new T.BoxGeometry(0.026, 0.0062, 0.0065),
        color: 0x9A6A10,
        tipo: 12,
        p: [0, 0, -0.011]
      }, {
        geo: new T.BoxGeometry(0.0065, 0.0062, 0.026),
        color: 0x9A6A10,
        tipo: 12,
        p: [0, 0, 0.002]
      }]);
    });
  }
  function bandera(ob, id, o, ang, t, k) {
    // o: el puño; el asta sale hacia arriba inclinada ang grados
    var B = una('band' + id, function () {
        return C.tela(22, 16, 0xFFFFFF, 2, 0.004, function (u, v) {
          return (Math.floor(u * 7.99) + Math.floor(v * 5.99)) % 2 ? 0xF4F1EA : 0x17181B;
        });
      }),
      a = ang * G2R,
      D = [Math.sin(a), Math.cos(a), 0],
      E = [Math.cos(a), -Math.sin(a), 0],
      P = new Float32Array(22 * 16 * 3),
      i,
      j;
    k = k || 1;
    for (j = 0; j < 16; j++) for (i = 0; i < 22; i++) {
      var u = i / 21,
        v = j / 15,
        w = Math.sin(u * 7 - t * 15 + v * 1.2) * 0.11 * u,
        w2 = Math.cos(u * 5 - t * 13 + v * 2) * 0.05 * u,
        q = add(o, add(add(mul(D, (0.45 + 0.62 * v + w2) * k), mul(E, 0.92 * u * k)), [0, -0.10 * u * u * k, w * k]));
      P[(j * 22 + i) * 3] = q[0];
      P[(j * 22 + i) * 3 + 1] = q[1];
      P[(j * 22 + i) * 3 + 2] = q[2];
    }
    B.poner(P);
    ob.push({
      id: 'bd' + id,
      geo: B.geo,
      M: C.Mt([0, 0, 0]),
      linea: 0.0012
    });
    ob.push({
      id: 'ba' + id,
      geo: una('asta', function () {
        var m = new C.Malla();
        m.tubo([[0, -0.12, 0], [0, 1.12, 0]], 0.013, C.colorL(0xD8D4CC), 3, 8);
        return m.geo();
      }),
      M: C.Mr(o, 0, 0, -ang)
    });
  }
  // el semaforo de la largada: cinco columnas
  function semaforo(ob, z, n) {
    ob.push({
      id: 'semP',
      geo: una('semP', function () {
        var m = new C.Malla(),
          k = C.colorL(NG),
          i;
        m.viga([-7, 0, 0], [-7, 5.4, 0], 0.16, 0.16, k, 12, [0, 0, 1]);
        m.viga([7, 0, 0], [7, 5.4, 0], 0.16, 0.16, k, 12, [0, 0, 1]);
        m.viga([-7.2, 5.4, 0], [7.2, 5.4, 0], 0.16, 0.16, k, 12);
        for (i = 0; i < 5; i++) m.viga([-1.8 + i * 0.9, 4.0, 0], [-1.8 + i * 0.9, 5.2, 0], 0.36, 0.12, k, 12, [0, 0, 1]);
        return m.geo();
      }),
      M: C.Mt([0, 0, z]),
      sombra: false
    });
    for (var i = 0; i < 5; i++) [4.32, 4.86].forEach(function (y, j) {
      var on = i < n ? 1 : 0;
      ob.push({
        id: 'sem' + i + j + on,
        geo: foquito(on),
        M: C.Mt([-1.8 + (4 - i) * 0.9, y, z - 0.13], 180, 2.5),
        linea: 0,
        sombra: false
      });
    });
  }
  function luz(base, sol, mas) {
    return Object.assign({}, base, sol ? {
      sol: sol
    } : {}, mas || {});
  }
  var DIA = luz(LUZ.verano, [-0.60, 0.50, -0.44], {
      solK: 2.0
    }),
    CIRC = LUZ.circuito,
    TARDE = LUZ.tarde,
    OCASO = LUZ.ocaso,
    NOCHE = LUZ.nocturno;
  function loco(t) {
    return {
      boca: 'dientes',
      cejas: 0.55,
      ojos: 1.34,
      alza: 0.75,
      parpado: 0,
      mira: [0.10 * Math.sin(t * 23), 0.08 * Math.sin(t * 31)]
    };
  }
  function contento() {
    return {
      boca: 'dientes',
      cejas: 0.2,
      feliz: true,
      parpado: 0
    };
  }
  function confi(t) {
    return {
      boca: 'sonrisa',
      cejas: 0.35,
      parpado: C.parpado(t, 0.3)
    };
  }
  function parada(o) {
    return C.parado(o.t || 0, Object.assign({
      suelo: function () {
        return o.y || 0;
      },
      ancho: 0.15
    }, o));
  }

  /* ============================================================
     1 · EL GANCHO (0 a 4.78)
     ============================================================ */
  // 1 — pasa a fondo pegado a la camara, con otro encima: el paneo lo sigue
  function Z1(u) {
    return curva([[-0.1, -10.2], [0, -9.5], [0.3, -5.6], [0.5, -0.8], [0.66, 4.6], [0.84, 10], [1.1, 16.5]], u);
  }
  carrera(0, 1.04, 'a fondo', {
    luz: DIA,
    lugar: QUIETA,
    obt: 260,
    n: 1.7,
    autos: [{
      A: auto('tor'),
      en: function (u) {
        return vibra({
          p: [0.35, 0, Z1(u)],
          rumbo: 0,
          s: 58 * u,
          volante: 4 * Math.sin(u * 9)
        }, u, 1.6);
      }
    }, {
      A: auto('rojo'),
      en: function (u) {
        return vibra({
          p: [-2.0 + 0.5 * u, 0, Z1(u) - 7.2 + 1.2 * u],
          rumbo: 1,
          s: 58 * u
        }, u + 2, 1.6);
      }
    }],
    mas: function (u, t, ob) {
      orillas(ob, 6, {
        de: -3,
        a: 2,
        puentes: false
      });
    },
    polvo: function (e, u) {
      chispero(e, u, [0.35, 0, Z1(u) - 2.1], 30, {
        n: 110,
        vida: 0.30,
        x: 0.8
      });
    },
    cam: function (k, t, u, e) {
      var g = Math.exp(-Math.pow((u - 0.60) / 0.09, 2)),
        m = mano(t, 0.02 + 0.09 * g, 2),
        z = Z1(u);
      return {
        p: [1.95 + m[0], 0.34 + m[1], 2.9],
        m: [lerp(0.35, -0.2, suave(0.6, 0.9, u)), lerp(0.62, 0.55, k), z + 1.4 * (1 - suave(0.4, 0.7, u))],
        fov: lerp(38, 58, suave(0.25, 0.6, u)),
        rola: lerp(-3, 6, suave(0.3, 0.7, u))
      };
    },
    sombraR: 6
  });
  // 2 — la cara de loco dentro del casco
  carrera(1.04, 2.24, 'loco', {
    luz: luz(DIA, [0.55, 0.52, 0.62]),
    lugar: RECTA,
    obt: 260,
    corre: function (u) {
      return 47 * u;
    },
    autos: [{
      A: auto('tor'),
      quien: PILA,
      cara: loco,
      en: function (u) {
        var e = firme(function (u) {
          return 1.2 * Math.sin(u * 2.2);
        }, 0, 47, {
          k: 2
        })(u);
        e.mira = [4, 10];
        return e;
      }
    }, {
      A: auto('plata'),
      en: firme(-3.1, function (u) {
        return -9 + 3 * u;
      }, 47, {
        fase: 1
      })
    }],
    mas: function (u, t, ob) {
      orillas(ob, 47 * u + 8, {
        de: -4,
        a: 0
      });
    },
    cam: function (k, t, u, e) {
      var m = mano(t * 1.6, 0.022, 4),
        a = deAuto(e, [lerp(0.50, 0.40, k), lerp(1.06, 0.98, k), lerp(1.62, 1.30, k)]);
      return {
        p: add(a, m),
        m: deAuto(e, [0.03, 0.765, 0.15]),
        fov: 52,
        foco: 1.5,
        ap: 0.006,
        rola: -4 + 3 * Math.sin(u * 5)
      };
    }
  });
  // 3 — rueda a rueda
  carrera(2.24, 3.80, 'rueda a rueda', {
    luz: DIA,
    lugar: RECTA,
    obt: 260,
    n: 1.3,
    corre: function (u) {
      return 47 * u;
    },
    autos: [{
      A: auto('tor'),
      en: firme(function (u) {
        return 1.6 - 0.35 * Math.sin(u * 3);
      }, function (u) {
        return -0.8 + 2.4 * suave(0.1, 1.5, u);
      }, 47)
    }, {
      A: auto('rojo'),
      en: firme(function (u) {
        return -0.75 + 0.18 * Math.sin(u * 4 + 1);
      }, function (u) {
        return 0.9 - 1.7 * suave(0.1, 1.5, u);
      }, 47, {
        fase: 1
      })
    }, {
      A: auto('azul'),
      en: firme(0.5, function (u) {
        return -9.5 + u;
      }, 47, {
        fase: 3
      })
    }],
    mas: function (u, t, ob) {
      orillas(ob, 47 * u + 30, {
        de: -3,
        a: 1
      });
    },
    polvo: function (e, u, t, Fs, to) {
      chispero(e, u, [1.5, 0, -2.4 + 2.4 * suave(0.1, 1.5, u)], 47, {
        n: 80,
        x: 0.9
      });
      chispero(e, u + 3, [-0.7, 0, -0.8 - 1.7 * suave(0.1, 1.5, u)], 47, {
        n: 40,
        x: 0.9,
        sem: 5
      });
    },
    cam: function (k, t, u) {
      var q = suave(0, 1, k),
        m = mano(t * 1.4, 0.03, 3);
      return {
        p: [lerp(5.0, 1.7, q) + m[0], lerp(0.45, 1.05, q) + m[1], lerp(3.6, 7.4, q)],
        m: [lerp(0.8, 0.45, q), 0.52, lerp(0.6, 0.2, q)],
        fov: lerp(56, 44, q),
        rola: lerp(7, -3, q)
      };
    },
    sombraR: 8
  });
  // 4 — se saca el casco y te apunta: mira esto
  var CASCO = function () {
    return una('cascoS', function () {
      return C.juntar(K.piezasCasco());
    });
  };
  function cascoEn(ob, F, S) {
    var h = F['mano' + S],
      s = S === 'L' ? 1 : -1,
      t = F.torax,
      X = t.X,
      Y = t.Y,
      Zt = t.Z,
      c = add(t.o, add(add(mul(X, s * 0.245), mul(Y, -0.12)), mul(Zt, 0.06)));
    var M = C.Me(c, Zt, norma(add(Y, mul(X, s * 0.35))), mul(X, -s));
    M.multiply(new global.THREE.Matrix4().makeTranslation(0, -1.675, 0));
    ob.push({
      id: 'cascoS',
      geo: CASCO(),
      M: M
    });
  }
  function abrazaCasco(p) {
    // el casco bajo el brazo: la palma se apoya en su costado, no queda un puno en el aire
    p.brazoL = {
      flex: 14,
      abre: 38,
      codo: 82,
      adentro: 0.55,
      giro: 20,
      muneca: [0, 0]
    };
    var t = C.esqueleto(p).torax,
      d = function (a, b, c) {
        return add(add(mul(t.X, a), mul(t.Y, b)), mul(t.Z, c));
      };
    return C.lleva(p, 'L', add(t.o, d(0.355, -0.135, 0.205)), 1, {
      polo: d(0.95, -0.25, -0.35),
      dedos: d(-0.9, -0.28, 0.12),
      pulgar: d(-0.25, 0.95, 0.1)
    });
  }
  function deFondo(ob, t, o) {
    o = o || {};
    C.ponAuto(ob, 'fo', auto(o.auto || 'tor'), C.plantaAuto({
      p: o.p || [-1.5, 0, -3.6],
      rumbo: o.rumbo == null ? 38 : o.rumbo
    }), {
      s: 0.7,
      dobla: 0
    });
    orillas(ob, o.s || 20, {
      de: -2,
      a: 1,
      puentes: false
    });
  }
  Z.habla(3.80, 4.78, 'mira', {
    manoL: 'abierta',
    luz: luz(DIA, [-0.5, 0.55, 0.62]),
    lugar: QUIETA,
    p: [0, 0, 0],
    sombraR: 4,
    objetos: function (u, t, ob, Fs) {
      deFondo(ob, t);
      cascoEn(ob, Fs[0], 'L');
    },
    pose: function (p, T) {
      var k = suave(3.70, 3.95, T);
      p.torax[1] += 8;
      abrazaCasco(p);
      return C.apunta(p, k, [0.10, -0.12 + 0.01 * Math.sin(T * 9), 0.50], [0.10, 0.03, 1], [0.5, 0.85, 0]);
    },
    cara: function () {
      return {
        alza: 0.7,
        cejas: 0.1
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 2);
      return {
        p: [0.22 + m[0], 1.28 + m[1], lerp(2.35, 1.85, suave(0, 0.6, q))],
        m: [0.02, 1.52, 0],
        fov: 46,
        foco: 1.9,
        ap: 0.008,
        rola: -3
      };
    }
  });

  /* ============================================================
     2 · ANTES DEL SUEÑO, UN KART (4.78 a 14.38)
     ============================================================ */
  // 5 y 6 — los autos que todos quieren: uno rojo y uno plateado (sin escudos)
  carrera(4.78, 6.30, 'el rojo', {
    luz: GARAJE,
    lugar: TALLER,
    autos: [{
      A: auto('rojo'),
      quien: null,
      en: function () {
        return {
          p: [0, 0, -0.6],
          rumbo: 0,
          s: 0
        };
      }
    }],
    mas: function (u, t, ob) {
      enGaraje(ob);
    },
    reve: function (t) {
      return {
        bri: 0.45,
        umbral: 0.9,
        exp: lerp(0.15, 1.12, suave(4.78, 5.15, t) * (t < 4.9 ? 1 : 1))
      };
    },
    cam: function (k, t) {
      var q = suave(-0.1, 1.1, k),
        m = mano(t, 0.01, 1);
      return {
        p: [lerp(2.6, -1.5, q) + m[0], lerp(0.34, 0.85, q) + m[1], lerp(3.9, 4.6, q)],
        m: [lerp(0.5, 0, q), lerp(0.42, 0.50, q), 0.6],
        fov: 44,
        foco: 3.2,
        ap: 0.012,
        rola: lerp(5, 0, q)
      };
    }
  });
  Z.escena(6.30, 7.68, 'el plateado', {
    luz: GARAJE,
    lugar: TALLER,
    sombraR: 5,
    reve: function () {
      return {
        bri: 0.45,
        umbral: 0.9,
        exp: 1.12
      };
    },
    figuras: [{
      modelo: Object.assign({}, TOR, {
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      cara: function () {
        return {
          boca: 'o',
          abre: 0.7,
          cejas: -0.4,
          ojos: 1.16,
          alza: 0.8,
          mira: [0.35, -0.25],
          parpado: 0
        };
      },
      pose: function (u) {
        var p = parada({
            t: u,
            p: [-0.30, 0, 1.45],
            rumbo: 30
          }),
          k = 1;
        p.cabeza[1] += 14 * suave(0.1, 0.5, u);
        p.torax[0] -= 5 * suave(0, 0.3, u);
        p.cabeza[0] += 5;
        var F = C.esqueleto(p),
          c = F.cabeza;
        ['L', 'R'].forEach(function (S) {
          var s = S === 'L' ? 1 : -1;
          C.lleva(p, S, add(c.o, add(add(mul(c.X, s * 0.125), mul(c.Y, 0.035)), mul(c.Z, 0.055))), k, {
            polo: [s * 1, -0.35, 0.1],
            dedos: [-s * 0.1, 1, -0.15],
            pulgar: [0, 0.1, -1]
          });
        });
        return p;
      }
    }],
    objetos: function (u, t, ob) {
      enGaraje(ob);
      C.ponAuto(ob, 'pl', auto('plata'), C.plantaAuto({
        p: [0.95, 0, -1.5],
        rumbo: -14
      }), {
        s: 0.4
      });
    },
    cam: function (k, t) {
      var q = suave(-0.1, 1.1, k),
        m = mano(t, 0.012, 3);
      return {
        p: [lerp(0.95, 0.30, q) + m[0], lerp(0.55, 0.95, q) + m[1], lerp(4.9, 5.0, q)],
        m: [lerp(0.12, 0.05, q), lerp(0.92, 1.0, q), 0.6],
        fov: 48,
        foco: 3.4,
        ap: 0.008,
        rola: lerp(-4, 0, q),
        libre: true
      };
    }
  });
  // 7 — primero, un kart: de la cara de piloto al auto chiquito
  carrera(7.68, 9.22, 'primero un kart', {
    luz: luz(DIA, [0.55, 0.55, 0.60]),
    lugar: QUIETA,
    autos: [{
      A: auto('k'),
      quien: PILA,
      cara: function (t) {
        return t < 8.55 ? {
          boca: 'seria',
          cejas: 0.9,
          parpado: 0.25
        } : {
          boca: 'dientes',
          cejas: -0.3,
          parpado: 0,
          mira: [0, -0.35],
          alza: 0.5
        };
      },
      en: function (u) {
        return {
          p: [0, 0.002 * Math.sin(u * 90), 0],
          rumbo: 0,
          s: 0.3,
          volante: 7 * Math.sin(u * 7),
          mira: [10 * suave(0.85, 1.0, u) * (1 - suave(1.2, 1.4, u)), 0]
        };
      }
    }],
    sombraR: 3,
    mas: function (u, t, ob) {
      orillas(ob, 30, {
        de: -2,
        a: 1,
        puentes: false
      });
    },
    polvo: function (e, u) {
      goma(e, u, function () {
        return [[-0.5, 0.2, -0.75]];
      }, {
        cada: 0.09,
        vida: 0.7,
        tam: 0.22,
        alfa: 0.22,
        v: 0.35,
        n: 3
      });
    },
    cam: function (k, t, u) {
      var q = suave(0.40, 1.12, u),
        m = mano(t, 0.012, 5);
      return {
        p: [lerp(0.30, 1.75, q) + m[0], lerp(0.98, 1.15, q) + m[1], lerp(1.55, 4.1, q)],
        m: [0, lerp(0.93, 0.50, q), lerp(-0.12, 0.05, q)],
        fov: lerp(40, 44, q),
        foco: lerp(1.6, 4.2, q),
        ap: 0.008,
        rola: lerp(-2, 0, q)
      };
    }
  });
  // 8 — sale quemando goma
  carrera(9.22, 9.94, 'sale', {
    luz: DIA,
    lugar: QUIETA,
    obt: 240,
    autos: [{
      A: auto('k'),
      en: function (u) {
        var z = 9.5 * Math.pow(Math.max(0, u - 0.10), 1.7),
          w = Math.exp(-u * 2.2) * Math.sin(u * 15);
        return vibra({
          p: [0.10 * w, 0, z - 0.6],
          rumbo: 7 * w,
          s: 2 + 9 * u,
          volante: -20 * w,
          dobla: -6 * w,
          fuerza: [0, -1]
        }, u, 1.5);
      }
    }],
    sombraR: 4,
    mas: function (u, t, ob) {
      orillas(ob, 30, {
        de: -1,
        a: 2
      });
    },
    polvo: function (e, u) {
      goma(e, u, function (t0) {
        var z = 9.5 * Math.pow(Math.max(0, t0 - 0.10), 1.7) - 1.2;
        return [[0.54, 0.02, z], [-0.54, 0.02, z]];
      }, {
        cada: 0.03,
        vida: 0.85,
        tam: 0.8,
        alfa: 0.42,
        v: 1.2,
        hasta: 0.4
      });
    },
    cam: function (k, t, u, e) {
      var m = mano(t * 1.5, 0.025, 6);
      return {
        p: [-1.45 + m[0], 0.34 + m[1], 3.7],
        m: [e.p[0], 0.58, menor(e.p[2], 3.6, 0.5)],
        fov: lerp(44, 60, suave(0.3, 0.7, u)),
        rola: lerp(4, -5, k)
      };
    }
  });
  // 9 — frenar: la cola se le va
  var FRENA = girando(CK, -30, function (u) {
    return 15.5 * u - 2.4 * u * u;
  }, function (u) {
    return 1.9 - 2.6 * suave(0.2, 1.4, u);
  }, {
    derrape: function (u) {
      return 17 * suave(0.15, 0.55, u) * (1 - 0.5 * suave(0.95, 1.4, u));
    }
  });
  carrera(9.94, 11.34, 'frenar', {
    luz: CIRC,
    lugar: CURVAK,
    obt: 240,
    autos: [{
      A: auto('k'),
      en: FRENA
    }, {
      A: auto('k3'),
      en: girando(CK, -42, 14.2, 1.6, {
        fase: 2
      })
    }],
    sombraR: 5,
    mas: function (u, t, ob) {
      orillasCurva(ob, CK, {
        d: 8
      });
    },
    polvo: function (e, u) {
      goma(e, u, function (t0) {
        var q = FRENA(t0);
        return [deAuto(q, [0.54, 0.02, -0.55]), deAuto(q, [-0.54, 0.02, -0.55])];
      }, {
        desde: 0.15,
        cada: 0.035,
        vida: 0.95,
        tam: 0.8,
        alfa: 0.42,
        v: 0.8
      });
    },
    cam: function (k, t, u, e) {
      var q = suave(-0.1, 1.1, k),
        m = mano(t * 1.3, 0.025, 3),
        a = pc(CK, e.th + lerp(13, 9.5, q), lerp(-0.4, 1.0, q), lerp(0.30, 0.62, q));
      return {
        p: add(a, m),
        m: add(e.p, [0, 0.52, 0]),
        fov: 46,
        rola: lerp(-7, 3, q)
      };
    }
  });
  // 10 — adelantar por adentro, pegado al piano, desde arriba
  carrera(11.34, 12.52, 'adelantar', {
    luz: CIRC,
    lugar: CURVAK,
    obt: 220,
    autos: [{
      A: auto('k'),
      en: girando(CK, -23.5, 16.6, function (u) {
        return -1.6 - 1.7 * suave(0.02, 0.45, u) + 0.5 * suave(0.8, 1.2, u);
      }, {
        derrape: 4
      })
    }, {
      A: auto('k2'),
      en: girando(CK, -16, 12.4, function (u) {
        return -1.5 + 0.35 * suave(0.2, 0.6, u);
      }, {
        fase: 1
      })
    }, {
      A: auto('k4'),
      en: girando(CK, -42, 14.4, -1.2, {
        fase: 3
      })
    }],
    sombraR: 6,
    mas: function (u, t, ob) {
      orillasCurva(ob, CK, {
        d: 8
      });
    },
    cam: function (k, t, u, e) {
      var q = suave(-0.1, 1.1, k),
        m = mano(t, 0.03, 1),
        th = -18.5 + 43.5 * u,
        c = pc(CK, th, -2.35, 0),
        a = pc(CK, th - lerp(9, 12, q), -2.2, lerp(6.4, 4.6, q));
      return {
        p: add(a, m),
        m: add(c, [0, 0.2, 0]),
        fov: 50,
        rola: lerp(7, -4, q)
      };
    }
  });
  // 11 — competir: el peloton entero en la curva, con teleobjetivo
  carrera(12.52, 14.38, 'competir', {
    luz: CIRC,
    lugar: CURVAK,
    obt: 220,
    n: 1.2,
    autos: [{
      A: auto('k'),
      en: girando(CK, -40, 13.6, function (u) {
        return -1.3 + 0.7 * Math.sin(u * 2);
      }, {
        derrape: 5
      })
    }, {
      A: auto('k2'),
      en: girando(CK, -44.5, 13.2, function (u) {
        return 1.0 - 0.3 * Math.sin(u * 3);
      }, {
        fase: 1,
        derrape: 3
      })
    }, {
      A: auto('k3'),
      en: girando(CK, -49, 13.6, -0.9, {
        fase: 2,
        derrape: 5
      })
    }, {
      A: auto('k4'),
      en: girando(CK, -52.5, 13.0, 1.5, {
        fase: 3,
        derrape: 2
      })
    }, {
      A: auto('k'),
      en: girando(CK, -58, 13.4, 0.1, {
        fase: 4,
        derrape: 4
      })
    }],
    sombraR: 7,
    mas: function (u, t, ob) {
      orillasCurva(ob, CK, {
        d: 8,
        tribunas: 3
      });
    },
    polvo: function (e, u) {
      var E = girando(CK, -40, 13.6, function (u) {
        return -1.3 + 0.7 * Math.sin(u * 2);
      }, {
        derrape: 5
      });
      goma(e, u, function (t0) {
        return [deAuto(E(t0), [0.54, 0.02, -0.55])];
      }, {
        cada: 0.06,
        vida: 0.7,
        tam: 0.6,
        alfa: 0.22
      });
    },
    cam: function (k, t, u, e) {
      var q = suave(-0.1, 1.1, k),
        m = mano(t, 0.02, 7),
        a = pc(CK, lerp(37, 48, q), lerp(3.6, 2.4, q), lerp(0.7, 0.42, q));
      return {
        p: add(a, m),
        m: add(pc(CK, e.th - lerp(5, 1, q), 0.1, 0), [0, 0.6, 0]),
        fov: lerp(17, 23, q),
        foco: 9,
        ap: 0.02,
        rola: lerp(4, -2, q)
      };
    },
    sombra: function (Fs, to, u) {
      var p = pc(CK, -46 + 37 * u, 0, 0);
      return [p[0], 0, p[2], 7];
    }
  });

  /* ============================================================
     3 · LA ESCALERA (14.38 a 22.7)
     ============================================================ */
  // 12 — la fila: del kart al F1, cada uno con su nombre
  var FILA = [['k', 5.3, 'KART'], ['f4', 2.75, 'F4'], ['f3', 0, 'F3'], ['f2', -2.95, 'F2'], ['tor', -6.1, 'F1']];
  function nombre(txt, oro) {
    return una('nom' + txt, function () {
      return C.cartel(512, 256, function (c, W, H) {
        c.fillStyle = oro ? '#FFC800' : '#14110F';
        c.fillRect(0, 0, W, H);
        c.fillStyle = oro ? '#14110F' : '#FFC800';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = (txt.length > 2 ? 150 : 200) + 'px "Archivo Black", Arial Black, Arial';
        c.fillText(txt, W / 2, H / 2 + 12);
      });
    });
  }
  Z.escena(14.38, 17.12, 'la ruta', {
    luz: luz(TARDE, [-0.42, 0.42, 0.75]),
    lugar: QUIETA,
    figuras: [{
      modelo: Object.assign({}, TOR, {
        manoR: 'senala'
      }),
      cara: confi,
      pose: function (u) {
        var p = parada({
          t: u,
          p: [4.22, 0, 0.25],
          rumbo: -14
        });
        p.cabeza[1] -= 16 * suave(0.7, 1.1, u);
        return C.apunta(p, suave(0.1, 0.4, u), [-0.42, -0.02, 0.24], [-1, 0.02, 0.2], [0, 0.95, 0.2]);
      }
    }],
    objetos: function (u, t, ob) {
      FILA.forEach(function (q, i) {
        var x = xRuta(t),
          k = suave(3.4, 1.5, Math.abs(x - q[1]));
        C.ponAuto(ob, 'fi' + i, auto(q[0]), C.plantaAuto({
          p: [q[1], 0, i ? -0.7 : 0.4]
        }), {
          s: 0.5 + i,
          dobla: 0
        });
        if (k > 0.02) ob.push({
          id: 'fn' + i,
          geo: cuadro1(),
          M: C.Mt([q[1], 1.62 + 0.03 * Math.sin(t * 4 + i) + (i ? 0.1 : 0.22), i ? -0.3 : 0.2], 0, [1.05 * k, 0.525 * k, 1]),
          cartel: nombre(q[2], i === 4),
          cartelA: [-0.5, -0.5, 1, 1],
          linea: 0.0011
        });
      });
      orillas(ob, 24, {
        de: -3,
        a: 0,
        puentes: false,
        lleno: true
      });
    },
    cam: function (k, t) {
      var x = xRuta(t),
        q = suave(14.9, 17.0, t),
        m = mano(t, 0.012, 2);
      return {
        p: [x + 0.5 + m[0], lerp(1.05, 0.95, q) + m[1], lerp(5.3, 6.3, q)],
        m: [x, lerp(0.98, 0.88, q), -0.4],
        fov: 46,
        rola: lerp(-3, 2, q),
        libre: true
      };
    },
    sombra: function (Fs, to, u) {
      return [xRuta(14.38 + u), 0, -0.4, 5.5];
    }
  });
  function xRuta(t) {
    return curva([[14.38, 4.95], [15.05, 4.75], [15.60, 2.6], [16.05, 0.05], [16.50, -2.9], [16.95, -6.0], [17.12, -6.1]], t);
  }
  // 13 — se baja la visera: ahora un monoplaza
  (function () {
    var P0 = {
        p: [0, 0, 0],
        rumbo: 0,
        s: 0
      },
      A = function () {
        return auto('f4');
      },
      cae = 17.62,
      pose = function (u) {
        var t = 17.12 + u,
          p = C.maneja(A().S, C.plantaAuto(P0), {
            gira: 0,
            mira: [0, 0]
          }),
          F = C.esqueleto(p),
          c = F.cabeza,
          k = 1 - suave(17.80, 18.15, t),
          b = suave(17.40, cae + 0.06, t);
        return C.lleva(p, 'R', add(c.o, add(add(mul(c.X, -0.10), mul(c.Y, lerp(0.225, 0.085, b))), mul(c.Z, lerp(0.10, 0.185, b)))), k, {
          polo: [-1, -0.45, 0],
          dedos: [0.55, 0.35, -0.45],
          pulgar: [0.6, -0.5, 0.3]
        });
      };
    Z.escena(17.12, 18.52, 'la visera', {
      luz: luz(TARDE, [0.42, 0.42, 0.75]),
      lugar: QUIETA,
      desde: 0,
      sombraR: 2.6,
      figuras: [{
        modelo: Object.assign({}, PILA, {
          manoR: 'relajada'
        }),
        pose: pose,
        ve: function (t) {
          return t < cae;
        },
        cara: function (t) {
          return {
            boca: 'seria',
            cejas: 0.9,
            parpado: 0.2
          };
        }
      }, {
        modelo: Object.assign({}, PIL, {
          manoR: 'relajada',
          fino: true
        }),
        pose: pose,
        ve: function (t) {
          return t >= cae;
        }
      }],
      objetos: function (u, t, ob) {
        C.ponAuto(ob, 'f4', A(), C.plantaAuto(P0), {
          s: 0
        });
        orillas(ob, 20, {
          de: -2,
          a: 1,
          puentes: false
        });
      },
      cam: function (k, t) {
        var q = suave(-0.1, 1.1, k),
          m = mano(t, 0.007, 3),
          g = 0.02 * Math.exp(-Math.max(0, t - cae) * 14) * (t > cae ? 1 : 0);
        return {
          p: [lerp(-0.62, 0.46, q) + m[0], lerp(1.02, 0.93, q) + m[1] - g, lerp(1.42, 1.25, q)],
          m: [0, 0.775, 0.18],
          fov: 38,
          foco: 1.12,
          ap: 0.007,
          rola: lerp(5, -3, q),
          libre: true
        };
      }
    });
  })();
  // 14 — Formula 4: de costado, con el peloton detras
  carrera(18.52, 20.30, 'f4', {
    luz: DIA,
    lugar: RECTA,
    obt: 260,
    corre: function (u) {
      return 44 * u;
    },
    autos: [{
      A: auto('f4'),
      en: firme(1.0, function (u) {
        return 0.6 + 0.9 * u;
      }, 44)
    }, {
      A: auto('f4b'),
      en: firme(-1.4, function (u) {
        return -3.2 + 0.4 * u;
      }, 44, {
        fase: 1
      })
    }, {
      A: auto('f4c'),
      en: firme(1.7, function (u) {
        return -7.4 + 0.9 * u;
      }, 44, {
        fase: 2
      })
    }],
    sombraR: 8,
    mas: function (u, t, ob) {
      orillas(ob, 44 * u + 10, {
        de: -3,
        a: 1
      });
    },
    cam: function (k, t, u, e) {
      var q = suave(-0.1, 1.1, k),
        m = mano(t * 1.4, 0.028, 2);
      return {
        p: [lerp(5.7, 4.3, q) + m[0], lerp(1.9, 0.5, q) + m[1], lerp(-2.6, 5.2, q)],
        m: [0.7, 0.5, e.p[2] - lerp(0.6, 0.9, q)],
        fov: lerp(54, 48, q),
        rola: lerp(-6, 5, q)
      };
    }
  });
  // 15 — Formula 3: pegado atras, en la curva larga
  var E3 = girando(CF, -28, 40, function (u) {
    return 1.4 - 3.0 * suave(0.1, 1.5, u);
  }, {
    derrape: 2.5,
    volante: 60,
    dobla: -6
  });
  carrera(20.30, 22.06, 'f3', {
    luz: TARDE,
    lugar: CURVAF,
    obt: 260,
    autos: [{
      A: auto('f3'),
      en: E3
    }, {
      A: auto('f3b'),
      en: girando(CF, -22.5, 36.2, 1.7, {
        fase: 1,
        volante: 60
      })
    }],
    sombraR: 7,
    mas: function (u, t, ob) {
      orillasCurva(ob, CF, {
        d: 11,
        a0: -34,
        a1: 62,
        n: 14,
        tribunas: 5,
        dt: 5,
        dentro: false
      });
    },
    polvo: function (e, u) {
      var q = E3(u),
        z = C.plantaAuto(q);
      for (var i = 0; i < 46; i++) {
        var vi = 0.3,
          f = (u / vi + azar(i * 1.7)) % 1,
          s = i * 3 + Math.floor(u / vi + azar(i * 1.7)) * 17,
          te = f * vi,
          a = E3(u - te),
          o = deAuto(a, [(azar(s) - 0.5) * 0.8, 0.02, -1.9]),
          P = C.plantaAuto(a),
          w = 40 * (0.3 + 0.3 * azar(s + 1)) * te;
        e(o[0] + P.Z[0] * w, 0.03 + (0.6 + 2.2 * azar(s + 2)) * te - 5 * te * te, o[2] + P.Z[2] * w, 0.010 + 0.01 * azar(s + 4), 0, 1, 3, 0, 9, 4.2, 1, 1 - f);
      }
    },
    cam: function (k, t, u, e) {
      var q = suave(-0.1, 1.1, k),
        m = mano(t * 1.4, 0.03, 5),
        a = deAuto(Object.assign({}, e, {
          rola: 0,
          cabecea: 0
        }), [lerp(1.2, -1.0, q), lerp(0.55, 1.35, q), lerp(-5.2, -4.4, q)]);
      return {
        p: add(a, m),
        m: deAuto(e, [-0.5, 0.62, 2.4]),
        fov: 56,
        rola: lerp(9, 4, q)
      };
    }
  });
  // 16 — Formula 2: te pasa por encima
  function Z16(u) {
    return -8 + 6.5 * u + 3.4 * Math.pow(u, 3.6);
  }
  carrera(22.06, 23.50, 'f2', {
    luz: DIA,
    lugar: RECTA,
    obt: 260,
    n: 1.3,
    corre: function (u) {
      return 30 * u;
    },
    autos: [{
      A: auto('f2'),
      en: firme(function (u) {
        return 0.2 - 0.5 * suave(0, 1, u);
      }, Z16, 47)
    }, {
      A: auto('f2b'),
      en: firme(function (u) {
        return -2.4 - 0.4 * u;
      }, function (u) {
        return Z16(u) - 3 - 3 * u;
      }, 47, {
        fase: 1
      })
    }],
    sombraR: 7,
    mas: function (u, t, ob) {
      orillas(ob, 30 * u + 34, {
        de: -4,
        a: 0
      });
    },
    polvo: function (e, u) {
      chispero(e, u, [0, 0, Z16(u) - 2.4], 47, {
        n: 80,
        x: 0.9
      });
    },
    cam: function (k, t, u, e) {
      var m = mano(t * 1.5, 0.025, 8),
        q = suave(0.5, 1.4, u);
      return {
        p: [lerp(1.35, 1.75, q) + m[0], lerp(0.22, 0.32, q) + m[1], 8.2],
        m: [lerp(-0.4, 0.1, q), lerp(0.75, 0.62, q), menor(e.p[2] + 1.0, 7.4, 1.1)],
        fov: lerp(36, 58, q),
        rola: lerp(-2, -8, q)
      };
    }
  });

  /* ============================================================
     4 · EXITO Y SUERTE (22.7 a 28.1)
     ============================================================ */
  function sube(p, F, S, y, k) {
    var s = S === 'L' ? 1 : -1,
      t = F.torax;
    return C.lleva(p, S, add(F.cabeza.o, [s * 0.112, y, 0.10]), k, {
      polo: [s * 1, -0.15, 0.25],
      dedos: [0, 1, 0.05],
      pulgar: [-s * 0.2, 0.1, -1]
    });
  }
  // 17 — el podio
  Z.escena(23.50, 25.42, 'exito', {
    luz: luz(CIRC, [-0.45, 0.50, 0.66]),
    lugar: BOXES,
    desde: 0,
    sombraR: 3.4,
    figuras: [{
      modelo: Object.assign({}, TOR, {
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      cara: contento,
      sudor: 0.5,
      pose: function (u) {
        var y = 0.92 + 0.05 * Math.abs(Math.sin(u * 7)) * 0,
          p = parada({
            t: u,
            p: [0, y, 0],
            y: y
          }),
          F;
        p.torax[0] -= 6;
        p.cabeza[0] -= 9;
        F = C.esqueleto(p);
        var k = suave(0.0, 0.42, u);
        sube(p, F, 'L', lerp(-0.2, 0.40 + 0.03 * Math.sin(u * 8), k), 1);
        return sube(p, F, 'R', lerp(-0.2, 0.40 + 0.03 * Math.sin(u * 8), k), 1);
      }
    }, {
      modelo: Object.assign({}, RIV[2], {
        casco: null,
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      caraId: 'r1',
      cara: contento,
      pose: function (u) {
        return parada({
          t: u + 1,
          p: [1.32, 0.62, 0],
          y: 0.62,
          rumbo: -12
        });
      }
    }, {
      modelo: Object.assign({}, RIV[0], {
        casco: null,
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      caraId: 'r2',
      cara: confi,
      pose: function (u) {
        var p = parada({
          t: u + 2,
          p: [-1.32, 0.46, 0],
          y: 0.46,
          rumbo: 14
        });
        return C.festeja(p, u, 0.6, {
          vel: 8
        });
      }
    }],
    objetos: function (u, t, ob, Fs) {
      podio(ob);
      var a = Fs[0].manoL.o,
        b = Fs[0].manoR.o,
        c = mez(a, b, 0.5);
      ob.push({
        id: 'copa',
        geo: copa(0),
        M: C.Mt([c[0], c[1] - 0.26, c[2] - 0.01], 12 * Math.sin(u * 2.4), 1.15)
      });
      orillas(ob, 24, {
        de: -1,
        a: 0,
        puentes: false,
        lleno: true
      });
      ob.push({
        id: 'telon',
        geo: una('telon', function () {
          var m = new C.Malla();
          m.viga([-3.4, 2.1, -1.9], [3.4, 2.1, -1.9], 0.06, 2.1, C.colorL(0x1B1D22), 12);
          m.viga([-3.4, 4.2, -1.9], [3.4, 4.2, -1.9], 0.09, 0.06, C.colorL(0xFFC800), 12);
          return m.geo();
        }),
        M: C.Mt([0, 0, 0])
      });
      [0, 1, 2, 3].forEach(function (i) {
        ob.push({
          id: 'tel' + i,
          geo: tabla(),
          M: C.Mt([i % 2 ? 1.6 : -1.6, [2.95, 2.95, 1.5, 1.5][i], -1.80], 0, [0.52, 0.52, 1]),
          cartel: LETS()[0],
          cartelA: [-2.8, 0.255, 5.6, 1.05],
          linea: 0,
          sombra: false
        });
      });
    },
    cam: function (k, t, u) {
      var q = suave(-0.1, 1.1, k),
        m = mano(t, 0.02, 4);
      return {
        p: [lerp(-1.5, 0.9, q) + m[0], lerp(0.65, 1.15, q) + m[1], lerp(4.6, 4.0, q)],
        m: [0, lerp(1.95, 2.12, q), 0],
        fov: lerp(56, 50, q),
        rola: lerp(-6, 3, q),
        libre: true
      };
    },
    polvo: function (e, u) {
      C.papelitos(e, 0.25 + u, [0, 0.4, 0.4], {
        n: 330,
        radio: 3.0
      });
    }
  });
  // 18 — la suerte: una moneda al aire
  Z.escena(25.42, 26.42, 'suerte', {
    luz: luz(CIRC, [-0.45, 0.50, 0.66]),
    lugar: BOXES,
    desde: 0,
    sombraR: 2.2,
    figuras: [{
      modelo: Object.assign({}, TOR, {
        manoR: 'puno'
      }),
      cara: function (t) {
        return {
          boca: 'o',
          abre: 0.35,
          cejas: 0.1,
          alza: 0.9,
          ojos: 1.08,
          mira: [0, lerp(-0.4, 0.8, suave(0.1, 0.35, t - 25.42)) - 1.0 * suave(0.7, 1.0, t - 25.42)],
          parpado: 0
        };
      },
      pose: function (u) {
        var p = parada({
            t: u,
            p: [0, 0, 0]
          }),
          F = C.esqueleto(p),
          b = 0.06 * Math.exp(-Math.pow((u - 0.10) / 0.06, 2));
        p.cabeza[0] += -8 * suave(0.1, 0.35, u) * (1 - suave(0.7, 1.0, u));
        return C.lleva(p, 'R', add(F.torax.o, [-0.09, 0.10 + b, 0.34]), 1, {
          polo: [-0.9, -0.6, 0],
          dedos: [0.25, 0.05, 1],
          pulgar: [0.2, 0.95, 0.1]
        });
      }
    }],
    objetos: function (u, t, ob, Fs) {
      var h = Fs[0].manoR.o,
        w = Math.max(0, u - 0.10),
        y = Math.max(0, 1.95 * w - 2.35 * w * w),
        M = C.Mr([h[0] + 0.02, h[1] + 0.075 + y, h[2] + 0.055], u < 0.1 ? 0 : 24 + w * 1500, 25, 0);
      ob.push({
        id: 'moneda',
        geo: moneda(),
        M: M,
        linea: 0.0011
      });
      orillas(ob, 24, {
        de: -1,
        a: 0,
        puentes: false,
        lleno: true
      });
    },
    cam: function (k, t, u) {
      var q = suave(0, 1, k),
        m = mano(t, 0.008, 4);
      return {
        p: [lerp(-0.30, -0.16, q) + m[0], 1.34 + m[1], lerp(1.42, 1.28, q)],
        m: [-0.03, 1.52, 0.1],
        fov: 46,
        foco: lerp(1.02, 1.08, q),
        ap: 0.012,
        rola: 4,
        libre: true
      };
    },
    polvo: function (e, u) {
      C.papelitos(e, 2.2 + u, [0, 0.4, -0.6], {
        n: 120,
        radio: 3.0
      });
    }
  });
  // 19 — ya esta sentado en el F1...
  var SALE = function (u) {
    var z = -3.4 + 2.35 * suave(0.35, 1.75, u) - 0.12 * Math.exp(-Math.max(0, u - 1.72) * 9) * Math.sin(Math.max(0, u - 1.72) * 30);
    return vibra({
      p: [0, 0, z],
      rumbo: 0,
      cabecea: 1.3 * suave(1.6, 1.75, u) * Math.exp(-Math.max(0, u - 1.75) * 5),
      s: z * 0.9,
      mira: [-3, 0],
      fuerza: [0, 2 * suave(1.6, 1.75, u) * Math.exp(-Math.max(0, u - 1.75) * 4)]
    }, u, 0.8);
  };
  function salida(ob, ang, verde) {
    barrera(ob, 1.75, 1.9, ang, verde);
    orillas(ob, 12, {
      de: 0,
      a: 3
    });
    boxes(ob);
  }
  function boxes(ob) {
    ob.push({
      id: 'boxE',
      geo: una('boxE', function () {
        var m = new C.Malla(),
          g = C.colorL(0xD6D3CB),
          n = C.colorL(NG),
          y = C.colorL(0xFFC800),
          v = C.colorL(0x33505E),
          i;
        m.viga([0, 6.0, -26], [0, 6.0, 0], 4, 1.4, g, 0);
        m.viga([-3.96, 5.9, -26], [-3.96, 5.9, 0], 0.08, 0.55, v, 13);
        m.viga([-4.1, 4.62, -26], [-4.1, 4.62, 0], 0.25, 0.12, y, 12);
        m.viga([-4.1, 7.35, -26], [-4.1, 7.35, 0], 0.35, 0.08, n, 12);
        for (i = 0; i <= 5; i++) m.viga([-1.6, 2.3, -26 + i * 5.2], [2, 2.3, -26 + i * 5.2], 0.35, 2.3, g, 0);
        m.viga([1.5, 2.3, -26], [1.5, 2.3, 0], 0.1, 2.3, C.colorL(0x24262B), 0);
        return m.geo();
      }),
      M: C.Mt([8.6, 0, -1.5]),
      sombra: false
    });
    [0, 1, 2].forEach(function (i) {
      letra(ob, 'boL' + i, [4.35, 3.1, -5 - i * 8], -90, i);
    });
  }
  carrera(26.42, 28.12, 'ya estas', {
    luz: luz(CIRC, [-0.50, 0.46, 0.68]),
    lugar: BOXES,
    autos: [{
      A: auto('tor'),
      quien: PILA,
      cara: contento,
      en: SALE
    }],
    sombraR: 6,
    mas: function (u, t, ob) {
      salida(ob, 78 - 78 * suave(1.52, 1.74, u) + 4 * Math.exp(-Math.max(0, u - 1.74) * 8) * Math.sin(Math.max(0, u - 1.74) * 26) * (u > 1.74 ? 1 : 0), false);
    },
    cam: function (k, t, u, e) {
      var q = suave(-0.1, 1.1, k),
        m = mano(t, 0.018, 2);
      return {
        p: [lerp(-2.7, -1.5, q) + m[0], lerp(0.75, 1.05, q) + m[1], lerp(2.4, 4.2, q)],
        m: [lerp(-0.1, 0.15, q), lerp(0.62, 0.72, q), lerp(-1.6, -0.4, q)],
        fov: 50,
        rola: lerp(4, -2, q)
      };
    }
  });

  /* ============================================================
     5 · LA SUPERLICENCIA (28.1 a 35.76)
     ============================================================ */
  // 20 — pues no: la barrera
  carrera(28.12, 29.62, 'pues no', {
    luz: luz(CIRC, [-0.50, 0.46, 0.68]),
    lugar: BOXES,
    autos: [{
      A: auto('tor'),
      quien: PILA,
      cara: function (t) {
        return t < 28.45 ? {
          boca: 'o',
          abre: 0.8,
          cejas: -0.5,
          ojos: 1.14,
          alza: 0.9,
          parpado: 0
        } : {
          boca: 'dientes',
          cejas: 0.9,
          mira: [0.5 * Math.sin((t - 28.5) * 9), 0.1],
          parpado: C.parpado(t, 0.5)
        };
      },
      en: function (u) {
        var e = SALE(1.75 + u);
        e.mira = [-6, 14 * Math.sin(Math.max(0, u - 0.5) * 9) * suave(0.45, 0.6, u) * (1 - suave(1.2, 1.45, u))];
        return e;
      }
    }],
    sombraR: 6,
    mas: function (u, t, ob) {
      salida(ob, 2.2 * Math.exp(-u * 5) * Math.sin(u * 30), false);
    },
    cam: function (k, t, u, e) {
      var q = suave(0, 0.5, k),
        m = mano(t, 0.012, 3),
        g = 0.04 * Math.exp(-u * 9) * Math.sin(u * 60);
      return {
        p: [lerp(-0.85, -0.42, q) + m[0], lerp(1.30, 1.22, q) + m[1] + g, lerp(3.6, 2.55, q)],
        m: [0.03, lerp(0.86, 0.88, q), -0.9],
        fov: lerp(44, 38, q),
        foco: lerp(4.4, 3.4, q),
        ap: 0.010,
        rola: 3
      };
    }
  });
  // 21 — esto es lo que hace falta: la tarjeta en la mano
  function conTarjeta(p, k, w, dy) {
    var F = C.esqueleto(p);
    return C.lleva(p, 'R', add(F.torax.o, w || [-0.12, 0.30 + (dy || 0), 0.46]), k, {
      polo: [-0.9, -0.65, 0],
      dedos: [0.10, 1, 0.12],
      pulgar: [0.9, 0.1, -0.35]
    });
  }
  function tarjetaEnMano(ob, F, S, o) {
    o = o || {};
    var h = F['mano' + S],
      c = add(h.o, [o.x || 0.03, o.y == null ? 0.152 : o.y, o.z || 0.03]);
    ponTarjeta(ob, C.Mr(c, o.rx || -4, o.ry || 0, o.rz || 3));
  }
  Z.escena(29.62, 32.06, 'superlicencia', {
    luz: luz(DIA, [-0.5, 0.55, 0.62]),
    lugar: QUIETA,
    desde: 0,
    sombraR: 3,
    figuras: [{
      modelo: Object.assign({}, TOR, {
        manoR: 'agarra'
      }),
      cara: function (t) {
        return {
          boca: 'sonrisa',
          cejas: 0.1,
          alza: 0.5,
          mira: [-0.15, -0.1],
          parpado: C.parpado(t, 0.1)
        };
      },
      pose: function (u) {
        var p = parada({
          t: u,
          p: [0, 0, 0]
        });
        p.torax[1] += 10;
        return conTarjeta(p, suave(0.05, 0.62, u), [-0.07, 0.115 + 0.006 * Math.sin(u * 5), 0.46]);
      }
    }],
    objetos: function (u, t, ob, Fs) {
      deFondo(ob, t, {
        p: [1.7, 0, -4.2],
        rumbo: -40
      });
      tarjetaEnMano(ob, Fs[0], 'R', {
        ry: 55 * (1 - suave(0.1, 0.75, u)) + 3 * Math.sin(u * 3)
      });
    },
    cam: function (k, t, u) {
      var q = suave(0.45, 1.5, u),
        m = mano(t, 0.008, 3);
      return {
        p: [lerp(0.35, -0.04, q) + m[0], lerp(1.50, 1.55, q) + m[1], lerp(2.35, 1.62, q)],
        m: [lerp(0, -0.02, q), lerp(1.47, 1.505, q), 0.1],
        fov: lerp(44, 41, q),
        foco: lerp(2.2, 1.22, suave(0.3, 0.9, u)),
        ap: 0.010,
        rola: lerp(-3, 0, q),
        libre: true
      };
    }
  });
  // 22 — la pasa por el lector: luz verde
  carrera(32.06, 33.96, 'fia', {
    luz: luz(CIRC, [-0.50, 0.46, 0.68]),
    lugar: BOXES,
    autos: [{
      A: auto('tor'),
      quien: null,
      en: function (u) {
        return vibra({
          p: [0, 0, 0.95 + 0],
          rumbo: 0,
          s: 0
        }, u, 0.5);
      }
    }],
    sombraR: 6,
    gente: [{
      modelo: Object.assign({}, PILA, {
        manoL: 'agarra'
      }),
      cara: confi,
      pose: function (u) {
        var P = C.plantaAuto(vibra({
            p: [0, 0, 0.95],
            rumbo: 0
          }, u, 0.5)),
          p = C.maneja(auto('tor').S, P, {
            gira: 0,
            mira: [-2, 22 * suave(0.1, 0.5, u)]
          });
        return C.lleva(p, 'L', [0.66 + 0.10 * suave(0.75, 0.95, u), 0.98, 1.72], suave(0.10, 0.75, u), {
          polo: [0.7, -0.7, -0.3],
          dedos: [0.75, 0.35, 0.6],
          pulgar: [-0.2, 0.9, 0.2]
        });
      }
    }],
    mas: function (u, t, ob, Fs) {
      var v = t > 33.08,
        a = 78 * suave(33.2, 33.8, t);
      salidaCon(ob, a, v);
      tarjetaEnMano(ob, Fs[0], 'L', {
        ry: -14,
        rx: 0,
        rz: -8,
        x: 0.10,
        y: 0.045,
        z: 0.05
      });
    },
    cam: function (k, t, u) {
      var q = suave(-0.1, 1.1, k),
        m = mano(t, 0.012, 5);
      return {
        p: [lerp(1.75, 2.15, q) + m[0], lerp(1.72, 1.85, q) + m[1], lerp(4.7, 5.6, q)],
        m: [lerp(0.55, 0.62, q), lerp(1.12, 1.30, q), 1.5],
        fov: lerp(40, 45, q),
        rola: lerp(2, -2, q)
      };
    }
  });
  function salidaCon(ob, ang, verde) {
    ob.push({
      id: 'bPoste',
      geo: posteB(),
      M: C.Mt([1.35, 0, 2.05])
    });
    ob.push({
      id: 'bBrazo',
      geo: brazoB(),
      M: C.Mr([1.35, 0.95, 2.75], 0, 180, -ang)
    });
    ob.push({
      id: 'bBase',
      geo: una('bBase', function () {
        var m = new C.Malla();
        m.viga([0, 0, 0], [0, 0.95, 0], 0.12, 0.12, C.colorL(NG), 12, [0, 0, 1]);
        return m.geo();
      }),
      M: C.Mt([1.35, 0, 2.75])
    });
    [[2.48, verde ? 0 : 1], [2.16, verde ? 2 : 0]].forEach(function (q, i) {
      ob.push({
        id: 'bL' + i + q[1],
        geo: foquito(q[1]),
        M: C.Mt([1.35, q[0], 2.05 + 0.135]),
        linea: 0,
        sombra: false
      });
    });
    orillas(ob, 12, {
      de: -2,
      a: 1
    });
    boxes(ob);
  }
  // 23 — para poder competir: la largada, de noche
  (function () {
    var va = 34.62,
      Vz = function (u) {
        var w = Math.max(0, u - (va - 33.96));
        return 13 * Math.pow(w, 1.8);
      };
    var largada = {
      luz: luz(NOCHE, null, {
        ambK: 0.6,
        horK: 0.55
      }),
      lugar: recta({
        goma: [2.2, -2.2],
        grilla: [3.4, 6, 2.6]
      }),
      obt: 220,
      autos: [{
        A: auto('tor'),
        en: function (u) {
          var w = Math.exp(-u) * Math.sin(Math.max(0, u - 0.66) * 16);
          return vibra({
            p: [2.6 + 0.06 * w, 0, Vz(u)],
            rumbo: 2 * w,
            s: Vz(u) * 1.5,
            cabecea: -0.8 * suave(0.66, 0.8, u),
            fuerza: [0, -2 * suave(0.66, 0.8, u)]
          }, u, 1.2);
        }
      }, {
        A: auto('rojo'),
        en: function (u) {
          return vibra({
            p: [-2.6, 0, -8 + Vz(u - 0.05) * 0.96],
            rumbo: 0,
            s: Vz(u) * 1.5
          }, u + 1, 1.2);
        }
      }, {
        A: auto('plata'),
        en: function (u) {
          return vibra({
            p: [2.6, 0, -16 + Vz(u - 0.02) * 0.95],
            rumbo: 0,
            s: Vz(u) * 1.5
          }, u + 2, 1.2);
        }
      }, {
        A: auto('azul'),
        en: function (u) {
          return vibra({
            p: [-2.6, 0, -24 + Vz(u) * 0.97],
            rumbo: 0,
            s: Vz(u) * 1.5
          }, u + 3, 1.2);
        }
      }],
      sombraR: 9,
      mas: function (u, t, ob) {
        semaforo(ob, 9.5, t < va ? Math.min(5, 2 + Math.floor((t - 33.96) / 0.15)) : 0);
        orillas(ob, 24, {
          de: -2,
          a: 1,
          noche: true,
          lleno: true,
          puentes: false
        });
      },
      polvo: function (e, u) {
        [[2.6, 0], [-2.6, -8], [2.6, -16]].forEach(function (q, i) {
          goma(e, u, function (t0) {
            var z = q[1] + Vz(t0) - 1.9;
            return [[q[0] + 0.75, 0.02, z], [q[0] - 0.75, 0.02, z]];
          }, {
            desde: va - 33.96,
            cada: 0.04,
            vida: 0.9,
            tam: 1.0,
            alfa: 0.4,
            v: 1.3,
            n: 2
          });
        });
      },
      luces: function (Fs, to, u, t) {
        return t < va ? [{
          p: [0.6, 4.2, 7.5],
          color: 0xFF3020,
          k: 7,
          alcance: 14
        }, {
          p: [4.5, 7, 3],
          color: 0xFFF4DC,
          k: 6,
          alcance: 16
        }] : [{
          p: [3.5, 7, 7],
          color: 0xFFF4DC,
          k: 8,
          alcance: 18
        }];
      },
      reve: function () {
        return {
          bri: 0.5,
          umbral: 0.95,
          exp: 1.3
        };
      }
    };
    carrera(33.96, va, 'las luces', Object.assign({}, largada, {
      cam: function (k, t, u, e) {
        var m = mano(t * 1.3, 0.012, 3);
        return {
          p: [2.15 + m[0], 1.50 + m[1], lerp(-2.6, -2.2, k)],
          m: [lerp(1.35, 1.25, k), 2.15, 7],
          fov: 50,
          rola: lerp(-3, 0, k)
        };
      }
    }));
    carrera(va, 35.78, 'competir en f1', Object.assign({}, largada, {
      desde: va - 33.96,
      cam: function (k, t, u, e) {
        var q = suave(-0.1, 1.1, k),
          m = mano(t * 1.3, 0.025, 3);
        return {
          p: [lerp(1.35, 0.95, q) + m[0], lerp(0.36, 0.5, q) + m[1], lerp(10.2, 13.2, q)],
          m: [lerp(2.35, -0.6, suave(0.74, 1.0, k)), lerp(0.56, 0.46, q), lerp(1, 6.4, q)],
          fov: lerp(38, 54, q),
          rola: lerp(-2, -7, q)
        };
      }
    }));
  })();

  /* ============================================================
     6 · LOS 40 PUNTOS (35.76 a 44.86)
     ============================================================ */
  function panel() {
    return una('panel', function () {
      var m = new C.Malla(),
        n = C.colorL(0x101114),
        y = C.colorL(0xFFC800),
        g = C.colorL(0x6D7177);
      m.viga([-2.7, 4.35, -0.12], [2.7, 4.35, -0.12], 0.10, 1.95, n, 12);
      [[-2.7, 6.32, 2.7, 6.32], [-2.7, 2.38, 2.7, 2.38]].forEach(function (q) {
        m.viga([q[0], q[1], 0], [q[2], q[3], 0], 0.06, 0.05, y, 12);
      });
      [1, -1].forEach(function (s) {
        m.viga([s * 1.9, 0, -0.2], [s * 1.9, 2.5, -0.2], 0.12, 0.12, g, 3, [0, 0, 1]);
        m.viga([s * 2.72, 2.36, 0], [s * 2.72, 6.34, 0], 0.05, 0.06, y, 12, [0, 0, 1]);
      });
      return m.geo();
    });
  }
  function palabra(txt) {
    return una('pal' + txt, function () {
      return C.cartel(1024, 192, function (c, W, H) {
        c.fillStyle = '#101114';
        c.fillRect(0, 0, W, H);
        c.fillStyle = '#F4F1EA';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.font = '150px "Archivo Black", Arial Black, Arial';
        c.fillText(txt, W / 2, H / 2 + 8);
      });
    });
  }
  // 24 — el tablero cuenta hasta cuarenta
  Z.escena(35.78, 38.62, 'cuarenta', {
    luz: luz(NOCHE, [-0.35, 0.75, 0.55], {
      solK: 1.35
    }),
    lugar: BOXES,
    desde: 0,
    sombraR: 4,
    luces: function () {
      return [{
        p: [0, 4.2, 1.6],
        color: 0xFFC860,
        k: 4.5,
        alcance: 11
      }];
    },
    reve: function () {
      return {
        bri: 0.5,
        umbral: 0.95,
        exp: 1.12
      };
    },
    figuras: [{
      modelo: Object.assign({}, TOR, {
        manoL: 'relajada',
        manoR: 'relajada'
      }),
      cara: function (t) {
        return {
          boca: t > 37.3 ? 'o' : 'seria',
          abre: 0.6,
          cejas: -0.3,
          alza: 0.7,
          mira: [0.1, 0.5],
          parpado: C.parpado(t, 0.4)
        };
      },
      pose: function (u) {
        var p = parada({
            t: u,
            p: [-0.75, 0, 2.5],
            rumbo: 152
          }),
          k = suave(1.45, 1.75, u);
        p.cabeza[0] -= 20;
        p.cuello[0] -= 8;
        p.torax[0] -= 4;
        p.cabeza[1] -= 8 * Math.sin(u);
        return k > 0 ? C.festeja(p, u, k * 0.0) : p;
      }
    }],
    objetos: function (u, t, ob, Fs) {
      ob.push({
        id: 'panel',
        geo: panel(),
        M: C.Mt([0, 0, 0])
      });
      var n = Math.round(40 * suave(36.0, 37.45, t)),
        g = 1 + 0.10 * Math.exp(-Math.max(0, t - 37.45) * 8) * (t > 37.45 ? 1 : 0),
        a = Math.floor(n / 10),
        b = n % 10;
      numero(ob, 'dA', a, [-0.98, 4.85, 0.04], [2.0 * g, 2.0 * g, 1], 0, '#101114');
      numero(ob, 'dB', b, [0.98, 4.85, 0.04], [2.0 * g, 2.0 * g, 1], 0, '#101114');
      ob.push({
        id: 'pts',
        geo: tabla(),
        M: C.Mt([0, 2.45, 0.05], 0, [0.78, 0.98, 1]),
        cartel: palabra('PUNTOS'),
        cartelA: [-2.8, 0.255, 5.6, 1.05],
        linea: 0,
        sombra: false
      });
      orillas(ob, 24, {
        de: -2,
        a: 0,
        noche: true,
        puentes: false,
        lleno: true
      });
      cascoEn(ob, Fs[0], 'L');
    },
    cam: function (k, t, u) {
      var q = suave(-0.1, 1.1, k),
        m = mano(t, 0.014, 2),
        g = 0.05 * Math.exp(-Math.max(0, t - 37.45) * 9) * Math.sin((t - 37.45) * 50) * (t > 37.45 ? 1 : 0);
      return {
        p: [lerp(-1.9, 0.75, q) + m[0], lerp(0.75, 1.05, q) + m[1] + g, lerp(7.6, 6.6, q)],
        m: [lerp(-0.25, 0.0, q), lerp(3.15, 3.42, q), 0.6],
        fov: lerp(58, 62, q),
        rola: lerp(-5, 2, q),
        libre: true
      };
    },
    polvo: function (e, u) {}
  });
  // 25 — los resultados: la bandera a cuadros
  carrera(38.62, 40.72, 'resultados', {
    luz: DIA,
    lugar: recta({
      meta: 0
    }),
    obt: 240,
    autos: [{
      A: auto('f2'),
      en: function (u) {
        var z = curva([[0, -26], [0.62, -7], [1.35, 2.6], [2.1, 22]], u);
        return vibra({
          p: [-0.7, 0, z],
          rumbo: 0,
          s: 40 * u
        }, u);
      }
    }, {
      A: auto('f2b'),
      en: function (u) {
        var z = curva([[0, -34], [0.62, -13.5], [1.35, -3.0], [2.1, 15]], u);
        return vibra({
          p: [1.5, 0, z],
          rumbo: 0,
          s: 40 * u
        }, u + 1);
      }
    }],
    sombraR: 8,
    gente: [{
      modelo: Object.assign({}, EQUIPO[0], {
        manoR: 'agarra',
        manoL: 'agarra'
      }),
      caraId: 'juez',
      cara: contento,
      pose: function (u) {
        var p = parada({
            t: u,
            p: [3.0, 0.9, 1.4],
            y: 0.9,
            rumbo: -150
          }),
          w = Math.sin(u * 11),
          F = C.esqueleto(p);
        return C.lleva(p, 'R', add(F.torax.o, [-0.52 + 0.08 * w, 0.42 + 0.06 * Math.cos(u * 11), -0.22]), 1, {
          polo: [-0.6, -0.8, 0.2],
          dedos: [-0.4, 0.5, 0.4],
          pulgar: [0, 1, 0]
        });
      }
    }],
    mas: function (u, t, ob, Fs) {
      orillas(ob, 24, {
        de: -3,
        a: 1
      });
      var F = Fs[Fs.length - 1],
        w = Math.sin(u * 11);
      ob.push({
        id: 'tarima',
        geo: cajon(),
        M: C.Mt([3.0, 0, 1.4], 0, [0.9, 0.9, 0.9])
      });
      bandera(ob, 'c', F.manoR.o, -38 + 34 * w, u, 1.15);
    },
    cam: function (k, t, u, e) {
      var q = suave(-0.05, 1.05, k),
        m = mano(t, 0.02, 4);
      return {
        p: [lerp(3.9, 2.9, q) + m[0], lerp(1.55, 1.9, q) + m[1], lerp(6.4, 6.0, q)],
        m: [lerp(1.1, 0.6, q), lerp(1.45, 1.30, q), lerp(-2, 0.4, q)],
        fov: 56,
        rola: lerp(-4, 4, q)
      };
    },
    polvo: function (e, u) {
      if (u > 0.95) C.papelitos(e, u - 0.95, [0, 0, 1], {
        n: 220,
        radio: 4
      });
    }
  });
  // 26 — los campeonatos: tres copas y tres autos, cada uno con lo que suma
  Z.escena(40.72, 42.10, 'campeonatos', {
    luz: GARAJE,
    lugar: TALLER,
    desde: 0,
    sombraR: 2.4,
    reve: function () {
      return {
        bri: 0.45,
        umbral: 0.9,
        exp: 1.15
      };
    },
    figuras: [{
      modelo: Object.assign({}, TOR, {
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      cara: function (t) {
        return {
          boca: 'dientes',
          feliz: false,
          cejas: -0.2,
          alza: 0.6,
          mira: [0.6 * Math.sin((t - 40.7) * 4), -0.4],
          parpado: 0
        };
      },
      pose: function (u) {
        var p = parada({
            t: u,
            p: [0, 0, -0.62]
          }),
          k = suave(0.0, 0.35, u);
        p.cabeza[0] += 10;
        p.cabeza[1] += 14 * Math.sin(u * 4);
        p.torax[0] += 8;
        ['L', 'R'].forEach(function (S) {
          var s = S === 'L' ? 1 : -1,
            F = C.esqueleto(p);
          C.lleva(p, S, [s * 0.46, 1.30 + 0.04 * Math.sin(u * 8 + s), -0.20], k, {
            polo: [s, -0.5, -0.1],
            dedos: [0, 0.75, 0.6],
            pulgar: [-s, 0.2, 0]
          });
        });
        return p;
      }
    }],
    objetos: function (u, t, ob) {
      enGaraje(ob);
      ob.push({
        id: 'mesa',
        geo: una('mesa', function () {
          var m = new C.Malla();
          m.viga([-0.85, 0.46, 0], [0.85, 0.46, 0], 0.26, 0.46, C.colorL(0x1B1D22), 12);
          m.viga([-0.9, 0.94, 0], [0.9, 0.94, 0], 0.30, 0.02, C.colorL(0xFFC800), 12);
          return m.geo();
        }),
        M: C.Mt([0, 0, 0])
      });
      [[0.40, 2], [0, 0], [-0.40, 1]].forEach(function (q, i) {
        var y = 0.5 * Math.pow(1 - suave(0.05 + i * 0.16, 0.32 + i * 0.16, u), 2);
        ob.push({
          id: 'cp' + i,
          geo: copa(q[1]),
          M: C.Mt([q[0], 0.96 + y, 0.02], 20 * Math.sin(u * 2 + i), 0.78)
        });
      });
    },
    cam: function (k, t) {
      var q = suave(-0.1, 1.1, k),
        m = mano(t, 0.01, 2);
      return {
        p: [lerp(0.8, -0.5, q) + m[0], lerp(1.38, 1.46, q) + m[1], lerp(2.15, 1.95, q)],
        m: [lerp(0.10, -0.05, q), 1.33, -0.2],
        fov: 46,
        foco: 2.1,
        ap: 0.012,
        rola: lerp(4, -2, q),
        libre: true
      };
    },
    polvo: function (e, u) {
      C.papelitos(e, 1.2 + u, [0, 0.6, -0.4], {
        n: 150,
        radio: 2.2
      });
    }
  });
  var SUMA = [['f4', 4.3, 12, 42.18], ['f3', 0, 30, 43.24], ['f2', -4.3, 40, 44.36]];
  Z.escena(42.10, 45.02, 'lo que suma', {
    luz: luz(GARAJE, null, {
      ambK: 0.24,
      horK: 0.22
    }),
    lugar: TALLER,
    desde: 0,
    reve: function () {
      return {
        bri: 0.5,
        umbral: 0.9,
        exp: 1.15
      };
    },
    figuras: SUMA.map(function (q, i) {
      return {
        modelo: Object.assign({}, TOR, {
          casco: 'piloto',
          manoL: 'puno',
          manoR: 'puno',
          colores: guan
        }),
        pose: function (u) {
          var t = 42.10 + u,
            p = parada({
              t: u + i,
              p: [q[1] + 0.02, 0, 0.0],
              rumbo: 0,
              agacha: 0.02
            });
          p.o[1] += 0;
          return C.festeja(p, u + i, suave(q[3] + 0.05, q[3] + 0.35, t), {
            vel: 8
          });
        },
        ve: function (t) {
          return Math.abs(xCam(t) - q[1]) < 5.2;
        }
      };
    }),
    objetos: function (u, t, ob) {
      enGaraje(ob);
      SUMA.forEach(function (q, i) {
        C.ponAuto(ob, 'su' + i, auto(q[0]), C.plantaAuto({
          p: [q[1], 0, -2.25],
          rumbo: 24
        }), {
          s: 0.3 + i,
          dobla: 14
        });
        var k = suave(q[3], q[3] + 0.22, t),
          g = k * (1 + 0.25 * Math.sin(clamp((t - q[3]) / 0.34, 0, 1) * Math.PI));
        if (k > 0) ob.push({
          id: 'sn' + i,
          geo: cuadro1(),
          M: C.Mt([q[1], 2.60, -0.35], 0, [1.36 * g, 1.02 * g, 1]),
          cartel: suma(q[0].toUpperCase(), q[2]),
          cartelA: [-0.5, -0.5, 1, 1],
          linea: 0.0013
        });
      });
    },
    luces: function (Fs, to, u, t) {
      var x = xCam(t);
      return [{
        p: [x, 3.6, 2.4],
        color: 0xFFF2D8,
        k: 7,
        alcance: 9,
        dir: [0, -0.8, -0.62],
        cono: 0.72
      }];
    },
    sombra: function (Fs, to, u) {
      return [xCam(42.10 + u), 0, -1, 4.2];
    },
    cam: function (k, t) {
      var x = xCam(t),
        m = mano(t, 0.012, 6);
      return {
        p: [x + 0.25 + m[0], 1.12 + m[1], 4.35],
        m: [x, 1.62, -0.6],
        fov: 54,
        rola: 0,
        libre: true
      };
    }
  });
  function suma(cat, n) {
    return una('suma' + cat, function () {
      return C.cartel(768, 576, function (c, W, H) {
        c.fillStyle = '#FFC800';
        c.fillRect(0, 0, W, H);
        c.fillStyle = '#14110F';
        c.fillRect(18, 18, W - 36, H - 36);
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillStyle = '#F4F1EA';
        c.font = '700 92px "Barlow Semi Condensed", Arial';
        c.fillText('CAMPEÓN DE ' + cat, W / 2, 104);
        c.fillStyle = '#FFC800';
        c.font = '330px "Archivo Black", Arial Black, Arial';
        c.fillText('+' + n, W / 2, 352);
      });
    });
  }
  function xCam(t) {
    return curva([[42.10, 4.5], [43.04, 4.2], [43.34, 0.2], [44.16, -0.1], [44.46, -4.1], [45.02, -4.4]], t);
  }

  /* ============================================================
     7 · EL ASIENTO (44.86 a 54.84)
     ============================================================ */
  // 27 — ya tengo la licencia y el puntaje
  Z.habla(45.02, 47.94, 'ya tengo', {
    luz: luz(DIA, [-0.5, 0.55, 0.62]),
    lugar: QUIETA,
    sombraR: 4,
    mano: 'agarra',
    manoL: 'abierta',
    objetos: function (u, t, ob, Fs) {
      deFondo(ob, t, {
        p: [1.8, 0, -4.0],
        rumbo: -36
      });
      tarjetaEnMano(ob, Fs[0], 'R', {
        ry: 8,
        rz: 5
      });
    },
    pose: function (p, T, v) {
      var k = suave(44.9, 45.25, T),
        b = 0.02 * Math.sin(T * 7) * (v > 0.05 ? 1 : 0.3),
        c = suave(47.05, 47.3, T);
      conTarjeta(p, k, [-0.25, 0.02 + b, 0.36]);
      p.cabeza[2] += 3 * Math.sin(T * 2);
      p.torax[1] -= 5;
      var F = C.esqueleto(p);
      return C.lleva(p, 'L', add(F.torax.o, [0.33 + 0.04 * Math.sin(T * 5), lerp(-0.10, 0.12, c), 0.32]), k, {
        polo: [0.9, -0.6, 0],
        dedos: mez([0.3, 0.1, 0.9], [0.15, 0.95, 0.2], c),
        pulgar: [-0.5, 0.8, 0.1]
      });
    },
    cara: function () {
      return {
        alza: 0.3
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 4),
        e = suave(0, 1, q);
      return {
        p: [lerp(-0.35, 0.22, e) + m[0], 1.40 + m[1], lerp(2.35, 2.05, e)],
        m: [-0.02, 1.44, 0],
        fov: 45,
        foco: 2.05,
        ap: 0.009,
        rola: lerp(-2, 2, e)
      };
    }
  });
  function escala(M, k) {
    return M.scale(new global.THREE.Vector3(k, k, k));
  }
  // 28 — falta lo mas importante: el asiento vacio
  carrera(47.94, 50.52, 'el asiento vacio', {
    luz: luz(GARAJE, null, {
      ambK: 0.34,
      horK: 0.32,
      solK: 0.9
    }),
    lugar: TALLER,
    autos: [{
      A: auto('tor'),
      quien: null,
      en: function () {
        return {
          p: [0, 0, 0],
          rumbo: 0,
          s: 0
        };
      }
    }],
    mas: function (u, t, ob) {
      enGaraje(ob);
      var v = u - 1.72,
        g = suave(0, 0.18, v) * (1 + 0.3 * Math.sin(clamp(v / 0.34, 0, 1) * Math.PI));
      if (g > 0.01) ob.push({
        id: 'duda',
        geo: cuadro1(),
        M: escala(C.Mr([0, 0.84 + 0.012 * Math.sin(t * 5), 0.40], -36, 5 * Math.sin(t * 3), 0), 0.31 * g),
        cartel: numeral('?', '#14110F', '#FFC800'),
        cartelA: [-0.5, -0.5, 1, 1],
        linea: 0.0014
      });
    },
    luces: function () {
      return [{
        p: [0.2, 3.9, 0.6],
        color: 0xFFF0D0,
        k: 12,
        alcance: 9,
        dir: [-0.03, -1, -0.03],
        cono: 0.80
      }];
    },
    reve: function () {
      return {
        bri: 0.55,
        umbral: 0.85,
        exp: 1.12
      };
    },
    cam: function (k, t, u) {
      var q = suave(-0.05, 1.05, k),
        m = mano(t, 0.008, 2),
        a = lerp(62, 6, q) * G2R,
        r = lerp(4.3, 1.55, q);
      return {
        p: [Math.sin(a) * r + m[0], lerp(1.15, 1.62, q) + m[1], 0.35 + Math.cos(a) * r],
        m: [0, lerp(0.55, 0.47, q), lerp(0.2, 0.42, q)],
        fov: lerp(44, 46, q),
        foco: lerp(4.2, 1.7, q),
        ap: 0.008,
        rola: lerp(5, 0, q)
      };
    }
  });
  // 29 — un equipo que te de la oportunidad
  function cruza(p, u) {
    var F = C.esqueleto(p),
      t = F.torax,
      w = function (x, y, z) {
        return add(t.o, add(add(mul(t.X, x), mul(t.Y, y)), mul(t.Z, z)));
      },
      d = function (x, y, z) {
        return add(add(mul(t.X, x), mul(t.Y, y)), mul(t.Z, z));
      };
    p.brazoL = {
      p: w(-0.135, 0.075, 0.185),
      polo: d(0.95, -0.6, 0.15),
      dedos: d(-0.95, 0.12, -0.12),
      pulgar: d(0.1, 0.9, 0.3)
    };
    p.brazoR = {
      p: w(0.13, 0.015, 0.235),
      polo: d(-0.95, -0.6, 0.15),
      dedos: d(0.95, 0.10, -0.15),
      pulgar: d(-0.1, 0.9, 0.3)
    };
    return p;
  }
  Z.escena(50.52, 52.90, 'un equipo', {
    luz: GARAJE,
    lugar: TALLER,
    desde: 0,
    sombraR: 4,
    reve: function () {
      return {
        bri: 0.45,
        umbral: 0.9,
        exp: 1.15
      };
    },
    figuras: [{
      modelo: Object.assign({}, EQUIPO[0], {
        manoL: 'abierta',
        manoR: 'abierta',
        fino: true
      }),
      caraId: 'jefe',
      cara: function (t) {
        return t < 51.6 ? {
          boca: 'seria',
          cejas: 0.8,
          parpado: C.parpado(t, 0.2)
        } : {
          boca: 'sonrisa',
          cejas: 0.1,
          alza: 0.5,
          feliz: t > 52.2,
          parpado: C.parpado(t, 0.2)
        };
      },
      pose: function (u) {
        var p = parada({
            t: u,
            p: [0, 0, 1.35 + 0.0],
            rumbo: 0
          }),
          k = suave(1.15, 1.6, u);
        if (k < 0.02) return cruza(p, u);
        var a = cruza(parada({
            t: u,
            p: [0, 0, 1.35]
          }), u),
          F = C.esqueleto(p);
        C.lleva(p, 'R', add(F.torax.o, [-0.10, 0.0, 0.56]), 1, {
          polo: [-0.8, -0.75, 0],
          dedos: [0.12, 0.05, 1],
          pulgar: [0.1, 0.98, 0.1]
        });
        p.brazoL = {
          flex: 5,
          abre: 14,
          codo: 24,
          giro: 10
        };
        var FA = C.esqueleto(a),
          FB = C.esqueleto(p);
        ['L', 'R'].forEach(function (S) {
          var s = S === 'L' ? 1 : -1;
          p['brazo' + S] = {
            p: add(mez(FA['mano' + S].o, FB['mano' + S].o, k), [0, 0, 0.10 * Math.sin(k * Math.PI)]),
            polo: [s * 0.9, -0.65, 0.05],
            dedos: norma(mez(mul(FA['mano' + S].Y, -1), mul(FB['mano' + S].Y, -1), k)),
            pulgar: norma(mez(FA['mano' + S].Z, FB['mano' + S].Z, k))
          };
        });
        return p;
      }
    }, {
      modelo: EQUIPO[1],
      caraId: 'eq1',
      cara: function (t) {
        return {
          boca: 'seria',
          cejas: 0.5,
          parpado: C.parpado(t, 0.6)
        };
      },
      pose: function (u) {
        return cruza(parada({
          t: u + 1,
          p: [0.98, 0, 0.72],
          rumbo: -14
        }), u);
      }
    }, {
      modelo: EQUIPO[2],
      caraId: 'eq2',
      cara: function (t) {
        return {
          boca: 'seria',
          cejas: 0.4,
          parpado: C.parpado(t, 0.9)
        };
      },
      pose: function (u) {
        return cruza(parada({
          t: u + 2,
          p: [-0.98, 0, 0.72],
          rumbo: 14
        }), u);
      }
    }],
    objetos: function (u, t, ob) {
      enGaraje(ob);
      C.ponAuto(ob, 'eqA', auto('tor'), C.plantaAuto({
        p: [0, 0, -2.3],
        rumbo: 0
      }), {
        s: 0
      });
    },
    cam: function (k, t, u) {
      var q = suave(-0.1, 1.1, k),
        m = mano(t, 0.012, 3);
      return {
        p: [lerp(-0.55, 0.12, q) + m[0], lerp(1.02, 1.42, q) + m[1], lerp(5.4, 3.75, q)],
        m: [0, lerp(1.18, 1.34, q), 1.0],
        fov: 48,
        foco: lerp(4.2, 2.5, q),
        ap: 0.010,
        rola: lerp(-3, 0, q),
        libre: true
      };
    }
  });
  // 30 — sale del garaje a correr
  carrera(52.90, 54.86, 'la oportunidad', {
    luz: luz(CIRC, [-0.45, 0.55, 0.62]),
    lugar: BOXES,
    obt: 220,
    autos: [{
      A: auto('tor'),
      quien: PILA,
      cara: loco,
      en: function (u) {
        var a = 9.5 * Math.pow(Math.max(0, u - 0.15), 1.55);
        return vibra({
          p: [0, 0, -4 + a],
          rumbo: -5 * suave(1.0, 1.8, u),
          s: a * 1.3 + 3 * u,
          dobla: -5 * suave(0.8, 1.4, u),
          volante: 25 * suave(0.8, 1.4, u),
          cabecea: -0.5,
          fuerza: [0, -1]
        }, u, 1.2);
      }
    }],
    sombraR: 7,
    gente: [[-1.9, 1.6, 78], [1.95, 0.6, -80], [2.1, 2.9, -100]].map(function (q, i) {
      return {
        modelo: EQUIPO[i],
        caraId: 'eq' + i,
        cara: contento,
        pose: function (u) {
          return C.festeja(parada({
            t: u + i,
            p: [q[0], 0, q[1]],
            rumbo: q[2]
          }), u + i * 0.3, 1, {
            vel: 8 + i
          });
        }
      };
    }),
    mas: function (u, t, ob) {
      orillas(ob, 12, {
        de: -2,
        a: 1
      });
      boxes(ob);
    },
    polvo: function (e, u) {
      goma(e, u, function (t0) {
        var z = -4 + 9.5 * Math.pow(Math.max(0, t0 - 0.15), 1.55) - 1.8;
        return [[0.76, 0.02, z], [-0.76, 0.02, z]];
      }, {
        cada: 0.035,
        vida: 1.0,
        tam: 0.95,
        alfa: 0.42,
        v: 1.3,
        hasta: 0.75
      });
    },
    cam: function (k, t, u, e) {
      var q = suave(-0.05, 1.05, k),
        m = mano(t * 1.3, 0.022, 2);
      return {
        p: [lerp(1.0, -0.9, q) + m[0], lerp(0.75, 0.34, q) + m[1], mayor(4.2, e.p[2] + lerp(5.8, 4.2, q), 0.7)],
        m: [e.p[0] * 0.8, 0.66, e.p[2] + 0.4],
        fov: lerp(46, 58, q),
        rola: lerp(3, -6, q)
      };
    }
  });

  /* ============================================================
     8 · ¿Y TU? (54.84 a 60.2)
     ============================================================ */
  Z.habla(54.86, 57.12, 'y tu', {
    manoL: 'abierta',
    luz: luz(TARDE, [-0.42, 0.42, 0.75]),
    lugar: QUIETA,
    sombraR: 4,
    objetos: function (u, t, ob, Fs) {
      deFondo(ob, t);
      cascoEn(ob, Fs[0], 'L');
    },
    pose: function (p, T) {
      var g = suave(54.86, 55.05, T),
        k = suave(54.88, 55.12, T);
      p.torax[1] += lerp(-10, 8, g);
      p.cabeza[1] += lerp(-24, 0, g);
      p.cabeza[2] += 6 * suave(55.4, 55.8, T);
      abrazaCasco(p);
      var b = 0.02 * Math.sin(T * 7);
      return C.apunta(p, k, [0.10, -0.13 + b, 0.50], [0.12, 0.03, 1], [0.5, 0.85, 0]);
    },
    cara: function (T) {
      return {
        alza: 0.75,
        cejas: 0.15
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 2),
        k = suave(54.86, 55.2, T);
      return {
        p: [lerp(0.4, 0.14, k) + m[0], 1.24 + m[1], lerp(2.7, 1.86, k) - 0.14 * q],
        m: [0.02, lerp(1.46, 1.54, k), 0],
        fov: 46,
        foco: 1.85,
        ap: 0.008,
        rola: lerp(0, -3, k)
      };
    }
  });
  // 32 — la parrilla entera contra el sol
  carrera(57.12, 58.74, 'todos', {
    luz: luz(OCASO, [0.10, 0.13, -0.98]),
    lugar: RECTA,
    obt: 240,
    corre: function (u) {
      return 44 * u;
    },
    autos: [{
      A: auto('tor'),
      en: firme(function (u) {
        return 0.3 + 0.7 * suave(0, 1.5, u);
      }, function (u) {
        return 0.4 + 1.2 * u;
      }, 44)
    }, {
      A: auto('rojo'),
      en: firme(-2.3, function (u) {
        return -2.6 + 0.6 * u;
      }, 44, {
        fase: 1
      })
    }, {
      A: auto('plata'),
      en: firme(2.9, function (u) {
        return -5.2 + 0.8 * u;
      }, 44, {
        fase: 2
      })
    }, {
      A: auto('azul'),
      en: firme(-0.4, function (u) {
        return -9 + 0.6 * u;
      }, 44, {
        fase: 3
      })
    }, {
      A: auto('verde'),
      en: firme(-3.0, function (u) {
        return -12.5 + 0.6 * u;
      }, 44, {
        fase: 4
      })
    }],
    sombraR: 11,
    mas: function (u, t, ob) {
      orillas(ob, 44 * u + 14, {
        de: -4,
        a: 0,
        lleno: true
      });
    },
    polvo: function (e, u) {
      chispero(e, u, [0.6, 0, -1.6 + 1.2 * u], 44, {
        n: 90,
        x: 0.9,
        k: 1.2
      });
      chispero(e, u + 2, [-2.3, 0, -4.6 + 0.6 * u], 44, {
        n: 50,
        x: 0.9,
        sem: 7
      });
    },
    reve: function () {
      return {
        bri: 0.42
      };
    },
    cam: function (k, t, u) {
      var q = suave(-0.1, 1.1, k),
        m = mano(t * 1.2, 0.03, 9);
      return {
        p: [lerp(-1.6, 1.6, q) + m[0], lerp(0.38, 2.5, q) + m[1], lerp(6.2, 8.4, q)],
        m: [lerp(0, 0.1, q), lerp(0.75, 0.4, q), lerp(0, -2.5, q)],
        fov: lerp(54, 50, q),
        rola: lerp(-6, 3, q)
      };
    },
    sombra: function () {
      return [0, 0, -4, 11];
    }
  });
  Z.habla(58.74, 60.20, 'te leo', {
    manoL: 'abierta',
    luz: luz(TARDE, [-0.42, 0.42, 0.75]),
    lugar: QUIETA,
    sombraR: 4,
    objetos: function (u, t, ob, Fs) {
      deFondo(ob, t);
      cascoEn(ob, Fs[0], 'L');
    },
    pose: function (p, T, v) {
      var k = suave(58.70, 58.95, T),
        b = 0.05 * Math.abs(Math.sin((T - 58.9) * 7.5)) * suave(58.9, 59.0, T);
      p.cabeza[0] += 5 + 3 * v;
      p.cabeza[2] -= 4;
      p.torax[0] += 5;
      abrazaCasco(p);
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
        p: [0.20 + m[0], 1.30 + m[1], lerp(2.25, 1.98, q)],
        m: [0, 1.34, 0],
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
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.2,
      monoplaza: 0.4,
      acelera: 0.4
    },
    titulo: '¿Quieres ser piloto de Fórmula 1? (cine 3D)',
    etapasDe: 5,
    paso: 'paso',
    escenas: ESCENAS(),
    rotulos: [[-0.45, 3.76, '¿PILOTO DE *FÓRMULA 1*?', 1.1], [7.74, 9.90, 'TODO EMPIEZA EN *KART*', 1.05], [14.46, 18.44, 'LA *ESCALERA*', 1.2], [23.58, 25.38, '¡*CAMPEÓN*!', 1.25], [26.48, 28.10, '¿YA ESTÁS *EN F1*?', 1.15], [28.14, 29.58, '¡*TODAVÍA NO*!', 1.25], [30.46, 33.92, 'LA *SUPERLICENCIA*', 1.15], [35.84, 38.58, 'TE PIDEN *40 PUNTOS*', 1.1], [38.70, 42.06, 'CADA *RESULTADO* SUMA', 1.05], [48.02, 50.48, 'FALTA LO *MÁS IMPORTANTE*', 1.0], [51.20, 54.82, 'UN *ASIENTO* EN F1', 1.15], [55.30, 58.70, '¿CON QUÉ *EQUIPO*?', 1.15], [58.78, null, '¡TE LEO *ABAJO*!', 1.15]],
    etapas: [[9.98, 14.34, 1, 'KART'], [18.56, 20.26, 2, 'FÓRMULA 4'], [20.34, 22.02, 3, 'FÓRMULA 3'], [22.10, 23.46, 4, 'FÓRMULA 2']],
    fichas: [[11.0, 11.32, 'FRENAR'], [32.10, 33.92, 'DESDE LOS 18 AÑOS'], [37.55, 38.58, 'EN 3 TEMPORADAS'], [45.4, 47.88, 'LICENCIA Y PUNTOS', 'verde']].slice(1),
    claves: {
      superlicencia: 'amarillo',
      no: 'rojo',
      suerte: 'verde',
      éxito: 'verde'
    },
    suena: [['monoplaza', 0.86, 1.2], ['whoosh', 0.82, 0.8], ['acelera', 1.05, 0.8], ['monoplaza', 2.7, 0.7], ['whoosh', 2.24, 0.5], ['whoosh', 3.78, 0.5], ['golpe', 4.80, 0.7], ['click', 4.92, 0.6], ['whoosh', 6.3, 0.4], ['kartmotor', 7.7, 0.7], ['whoosh', 8.3, 0.4], ['pop', 8.75, 0.6], ['chirrido', 9.24, 0.9], ['kartmotor', 9.3, 1], ['chirrido', 10.1, 1], ['kart', 10.9, 0.8], ['whoosh', 11.34, 0.5], ['kart', 11.8, 0.9], ['kart', 12.9, 0.7], ['kart', 13.7, 1], ['whoosh', 14.38, 0.4], ['publico', 14.5, 0.35], ['whoosh', 16.3, 0.6], ['madera', 17.62, 0.8], ['acelera', 17.9, 0.8], ['monoplaza', 19.1, 0.7], ['whoosh', 18.52, 0.5], ['monoplaza', 21.0, 0.8], ['whoosh', 20.3, 0.5], ['monoplaza', 23.2, 1.2], ['whoosh', 23.1, 0.7], ['publico', 23.5, 1], ['metal', 25.52, 0.8], ['whoosh', 25.4, 0.3], ['acelera', 26.6, 0.7], ['golpe', 28.12, 1], ['metal', 28.14, 0.8], ['error', 28.55, 0.7], ['whoosh', 29.7, 0.5], ['marca', 30.5, 0.6], ['click', 33.04, 0.6], ['bien', 33.1, 0.8], ['whoosh', 33.3, 0.4], ['ding', 34.0, 0.4], ['ding', 34.16, 0.4], ['ding', 34.32, 0.4], ['acelera', 34.5, 1], ['chirrido', 34.66, 0.6], ['monoplaza', 35.4, 1], ['subida', 36.0, 0.6], ['golpe', 37.45, 0.9], ['campana', 37.5, 0.5], ['monoplaza', 39.7, 1], ['publico', 39.8, 1], ['marca', 40.95, 0.5], ['marca', 41.1, 0.5], ['marca', 41.27, 0.5], ['golpe', 42.2, 0.6], ['whoosh', 43.1, 0.5], ['golpe', 43.26, 0.7], ['whoosh', 44.2, 0.5], ['golpe', 44.38, 0.9], ['bien', 47.0, 0.6], ['whoosh', 47.94, 0.5], ['golpe', 48.6, 0.5], ['whoosh', 50.5, 0.4], ['acelera', 52.9, 0.9], ['chirrido', 53.0, 0.9], ['publico', 53.0, 0.8], ['monoplaza', 54.3, 1], ['whoosh', 54.86, 0.5], ['monoplaza', 57.6, 0.9], ['monoplaza', 58.3, 0.8], ['whoosh', 58.74, 0.4], ['pop', 59.0, 0.5]]
  });
  function ESCENAS() {
    return [{
      nombre: 'gancho',
      dur: 4.78,
      vo: 'Si estás loco y algún día quieres ser piloto de Fórmula 1, mira este video.'
    }, {
      nombre: 'kart',
      dur: 5.12,
      vo: 'Antes de llegar a manejar un Ferrari o un Mercedes-Benz, primero debes empezar en un kart.'
    }, {
      nombre: 'aprendes',
      dur: 4.48,
      vo: 'Ahí aprendes a frenar, a adelantarte y competir con otros corredores.'
    }, {
      nombre: 'escalera',
      dur: 8.32,
      vo: 'La ruta habitual después de los karts es pasar a los monoplazas de Fórmula 4, después a Fórmula 3 y luego a Fórmula 2.'
    }, {
      nombre: 'suerte',
      dur: 5.4,
      vo: 'Si logras tener éxito en todas estas etapas y tienes algo de suerte, ¿ya estás en Fórmula 1?'
    }, {
      nombre: 'superlicencia',
      dur: 7.66,
      vo: 'Pues no. Antes de eso necesitas la superlicencia de la FIA para poder competir en la Fórmula 1.'
    }, {
      nombre: 'puntos',
      dur: 9.1,
      vo: 'Además de eso te piden 40 puntos, que consigues según tus resultados en los campeonatos de Fórmula 4, de Fórmula 3 y de Fórmula 2.'
    }, {
      nombre: 'asiento',
      dur: 9.98,
      vo: 'Una vez ya tengas la licencia y el puntaje necesario, te falta lo más importante: que un equipo de Fórmula 1 te dé la oportunidad de correr.'
    }, {
      nombre: 'pregunta',
      dur: 5.36,
      vo: 'Y tú, ¿con qué equipo te gustaría competir en la Fórmula 1? Te leo en los comentarios.'
    }];
  }
})(window);
