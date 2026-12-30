/* GENERADO por compilar.js desde badwater-3d.jsx — no editar a mano. */
/* ============================================================
   BADWATER 135 (diciembre de 2026) — id: badwater-3d
   En el estilo cine y con la voz de Victor. La carretera, el salar, el relieve y la utileria estan en cine-via.jsx.
   Datos: 135 millas (217 km), de 85-86 m bajo el nivel del mar a Whitney Portal (2.548 m), tres cadenas montanosas,
   Lone Pine en la milla 122 (unos 197 km), la subida a Towne: 4.956 pies (1.510 m) en 16,7 millas; limite de 45 horas en la
   edicion 2027 (badwater.com/event/badwater-135/); hasta 54 grados en Badwater Basin (en.wikipedia.org/wiki/Badwater_Ultramarathon).
   Las alturas intermedias del relieve son aproximadas: solo se rotulan las verificadas. Sin logos.
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    ve = global.CINET.vec,
    add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    norma = ve.norma,
    mez = ve.mez,
    lerp = C.lerp,
    clamp = C.clamp,
    suave = C.suave,
    azar = C.azar,
    LUZ = C.LUZ,
    G = C.G,
    P = C.pieza,
    pon = P.pon,
    via = C.via,
    con = via.con,
    cam4 = via.cam4,
    sigue = via.sigue,
    L0 = {
      linea: 0,
      sombra: false
    };
  var AM = 0xFFC800,
    NE = 0x24262B,
    RO = 0xE03A2F,
    AZ = 0x2B6FC4,
    VE = 0x16A06A,
    BL = 0xF4F1EA,
    NA = 0xE07A2B;
  var k = C.kit('badwater-3d', {
      gorra: true,
      dorsal: true
    }, {
      pechera: C.parche({
        arriba: 'TOR',
        num: '135'
      })
    }),
    Z = k.Z,
    TOR = k.TOR,
    voz = k.voz;
  function de(o) {
    return Object.assign({}, TOR, o);
  }
  function plano(a, b, n, q) {
    k.plano(a, b, n, n, Object.assign({
      sinSitio: true,
      sombraR: 3
    }, q));
  }
  function otro(c, g, s) {
    return {
      gorra: true,
      lejos: true,
      manoL: 'puno',
      manoR: 'puno',
      polainas: false,
      mochila: false,
      dorsal: false,
      colores: {
        camiseta: c,
        manga: c,
        ribete: BL,
        short: s || 0x2B2827,
        gorra: g
      }
    };
  }
  var OT = [otro(VE, BL), otro(AZ, AM), otro(NA, 0x2B3550), otro(0x8A4FA8, BL), otro(RO, 0x2B2827, 0x3A3F55), otro(0x2F9AA8, NA)];
  function noche(m) {
    return Object.assign({}, m, {
      gorra: false,
      linterna: true
    });
  }
  var NUCA = {
    nuca: true,
    color: BL,
    viento: [0.8, 0, -0.9]
  };
  var CONC = function (t) {
      return {
        boca: 'dientes',
        cejas: 0.6,
        parpado: 0.2 + 0.6 * C.parpado(t, 0.3)
      };
    },
    DURO = function (t) {
      return {
        boca: 'dientes',
        cejas: 0.85,
        parpado: 0.5 + 0.08 * Math.sin(t * 3)
      };
    },
    SERIO = function (t) {
      return {
        boca: 'seria',
        cejas: 0.45,
        parpado: C.parpado(t, 0.5)
      };
    },
    BIEN = function (t) {
      return {
        boca: 'sonrisa',
        cejas: 0.1,
        feliz: true,
        parpado: C.parpado(t, 0.2)
      };
    },
    FEL = function (t) {
      return {
        boca: 'abierta',
        abre: 0.5 + 0.12 * Math.sin(t * 5),
        feliz: true,
        cejas: -0.1,
        alza: 0.35,
        parpado: C.parpado(t, 0.1)
      };
    },
    SOPLA = function (t) {
      return {
        boca: 'abierta',
        abre: 0.30 + 0.16 * Math.sin(t * 6.5),
        cejas: 0.75,
        parpado: 0.45
      };
    };

  /* ---------------- las luces ---------------- */
  function luz(b, s, m) {
    return Object.assign({}, b, {
      sol: s
    }, m || {}, {
      cielo: Object.assign({}, b.cielo, (m || {}).cielo || {})
    });
  }
  var SOLAZO = luz(LUZ.calor, [-0.42, 0.74, -0.52], {
    solK: 2.15,
    amb: 0xA9C4E6,
    ambK: 0.56,
    hor: 0xF3D2A2,
    reb: 0xD89A62,
    niebla: 0xE9CFA6,
    nieblaSol: 0xFFEAC2,
    dens: 0.0026,
    cielo: {
      alto: 0x3F86C8,
      medio: 0x9CC6DE,
      bajo: 0xF0D9AE,
      halo: 0xFFF0CC,
      nubes: 0.12
    }
  });
  var NOCHE = luz(LUZ.seNoche, [0.62, 0.42, -0.50], {
    solK: 0.95,
    ambK: 0.62,
    dens: 0.0032,
    niebla: 0x22335C,
    cielo: {
      nubes: 0.10
    }
  });
  var ALBA = luz(LUZ.amanecer, [-0.80, 0.20, -0.40], {
      dens: 0.0030,
      solK: 2.2
    }),
    ATARD = luz(LUZ.dorada, [0.78, 0.20, 0.50], {
      dens: 0.0028
    }),
    TARDE = luz(LUZ.dorada, [-0.70, 0.36, -0.52], {
      dens: 0.0016,
      niebla: 0xE8C9A2,
      cielo: {
        alto: 0x4A86C6,
        medio: 0xB9CBD6,
        bajo: 0xF6D3A2,
        nubes: 0.25
      }
    });

  /* ---------------- los lugares ---------------- */
  var SECO = {
    siega: -1,
    tierra: 0xDDC4A0,
    tierra2: 0xC6A67E
  };
  var SAL = via('bwS', {
    pen: 0,
    cur: [[7, 62, 0.4], [1.5, 23, 0]],
    sube: 0.02,
    alto: 0.4,
    cae: 0.02,
    hondo: 0.4,
    rug: 0.22,
    ondas: 0,
    tierra: 0xE9E1D3,
    tierra2: 0xCDBFA9,
    asfalto: 0x4A4B4F,
    siega: -2,
    z: [-40, 200]
  });
  var VAL = via('bwV', Object.assign({
    pen: 0,
    cur: [[1.6, 110, 0]],
    sube: 0.03,
    alto: 2,
    cae: 0.03,
    hondo: 1.4,
    rug: 0.5,
    ondas: 3,
    asfalto: 0x5C5953,
    espejo: 1,
    z: [-80, 420]
  }, SECO));
  var TOW = via('bwT', Object.assign({
    pen: 0.085,
    cur: [[17, 33, 0.3], [4, 13, 1]],
    sube: 0.72,
    alto: 30,
    cae: 0.66,
    hondo: 34,
    berma: 1.2,
    rug: 1.5,
    ondas: 16,
    asfalto: 0x565350,
    z: [-40, 170]
  }, SECO, {
    tierra: 0xB07C52,
    tierra2: 0x8C5D3E
  }));
  var PAN = via('bwN', Object.assign({
    pen: -0.10,
    cur: [[11, 36, 1.2], [3, 14, 0]],
    sube: 0.62,
    alto: 24,
    cae: 0.62,
    hondo: 40,
    berma: 1.0,
    rug: 1.4,
    ondas: 12,
    asfalto: 0x565350,
    z: [-40, 170]
  }, SECO, {
    tierra: 0xB98860,
    tierra2: 0x966746
  }));
  var SIE = via('bwI', Object.assign({
    pen: 0.012,
    cur: [[3, 80, 0.5]],
    sube: 0.05,
    alto: 3,
    cae: 0.05,
    hondo: 2,
    rug: 0.7,
    ondas: 4,
    asfalto: 0x575552,
    z: [-60, 260]
  }, SECO, {
    tierra: 0xB99C6C,
    tierra2: 0x9C8A58
  }));
  var POR = via('bwP', Object.assign({
    pen: 0.105,
    cur: [[16, 29, 0.2], [4, 12, 2]],
    sube: 0.6,
    alto: 26,
    cae: 0.62,
    hondo: 34,
    berma: 1.4,
    rug: 1.5,
    ondas: 14,
    asfalto: 0x5A5856,
    z: [-40, 150]
  }, SECO, {
    tierra: 0xA89A78,
    tierra2: 0x86825A
  }));
  var MTS = [0x7A5648, 0xC09470],
    MT2 = [0x8E6650, 0xD0A680];
  function lomas(ob, k0) {
    via.sierra(ob, 'bwA', MTS, 230, 34, {
      fr: 13
    });
    if (k0 !== 0) via.sierra2(ob, 'bwB', MT2, 92, 26, {
      fr: 15
    });
  }
  // la Sierra Nevada: granito claro, dientes y muy poca nieve. Se ve hacia +z y de costado
  function granito(ob) {
    P.pon(ob, 'bwW', function () {
      return C.cordillera({
        r0: 250,
        r1: 900,
        desde: -128,
        hasta: 128,
        base: -26,
        alto: 46,
        sem: 6,
        n: 420,
        k: 46,
        nieve: -0.35,
        roca: [0x77706C, 0xC4BAAE],
        blanco: 0xF6F6F4,
        sombra: 0xCBD6E4,
        picos: [[3, 610, 390, 175, 1.5], [-9, 590, 300, 120, 1.4], [13, 600, 310, 130, 1.4], [-21, 620, 285, 150], [26, 640, 300, 160], [-40, 600, 250, 170], [44, 620, 260, 180], [-66, 560, 235, 180], [70, 580, 240, 190], [-95, 560, 220, 190], [98, 560, 225, 190]]
      });
    }, null, L0);
    via.sierra2(ob, 'bwL', [0x8A6B4C, 0xC9A273], 44, 6, {
      dist: 225,
      fr: 16
    });
  }
  function chamizos(ob, V, id, z0, z1, n, s) {
    V.pon(ob, 'cha' + id, function () {
      var L = [],
        i;
      for (i = 0; i < n; i++) {
        var z = lerp(z0, z1, azar(i * 2.3 + (s || 0))),
          l = azar(i * 5.1) < 0.5 ? -1 : 1,
          x = V.R(z) + l * (via.MED + 1.6 + 34 * Math.pow(azar(i * 3.7), 1.6));
        L.push([x, z, 0.22 + 0.42 * azar(i * 7.7)]);
      }
      return C.arbustos(L, V.ALTO, {
        tonos: [0x8C8F5C, 0xA09A62, 0x767F50]
      });
    }, {
      linea: 0.0011
    });
  }
  function piedras(ob, V, id, z0, z1, n, t, tam) {
    V.pon(ob, 'pi' + id, function () {
      var L = [];
      for (var i = 0; i < n; i++) {
        var z = lerp(z0, z1, azar(i * 2.9 + 4)),
          l = azar(i * 4.3) < 0.5 ? -1 : 1,
          x = V.R(z) + l * (via.MED + 1.8 + 22 * Math.pow(azar(i * 6.1), 1.5)),
          r = tam * (0.35 + azar(i * 8.3));
        L.push([x, z, r]);
      }
      var m = new C.Malla();
      L.forEach(function (q, i) {
        C.bulto(m, [q[0], V.ALTO(q[0], q[1]) + q[2] * 0.25, q[1]], q[2], i * 3 + 1, C.tonoL(t, 0.8 + 0.4 * azar(i)), 9, {
          d: 2,
          ru: 0.55,
          ey: 0.72
        });
      });
      return m.geo();
    }, {
      linea: 0.0012
    });
  }
  function pinos(ob, V, id, z0, z1, n) {
    V.pon(ob, 'pn' + id, function () {
      var L = [],
        li = V.libre(2.4, 2.4);
      for (var i = 0; i < n * 3 && L.length < n; i++) {
        var z = lerp(z0, z1, azar(i * 2.1 + 3)),
          x = V.R(z) + (azar(i * 3.9) - 0.5) * 78;
        if (li(x, z)) continue;
        L.push([x, z, 5.5 + 6 * azar(i * 5.3), i]);
      }
      return C.bosque(L, V.ALTO);
    }, {
      linea: 0.0012
    });
  }
  function sig(id, a, b, o) {
    o = o || {};
    return C.senal('bw' + id, [[a, b ? 0.38 : 0.52, '#FFFFFF', '', b ? 0.37 : 0.52]].concat(b ? [[b, 0.20, '#FFC800', '700 ', 0.75]] : []), o.w || 2.7, o.h || 1.05, Object.assign({
      fondo: '#6B4226',
      y: 1.35,
      poste: 0x6B4A30,
      r: 0.06
    }, o));
  }
  function hito(ob, id, V, z, s, ry, S, d) {
    var x = V.R(z) + s * (via.MED + (d || 2.0));
    C.ponSenal(ob, id, S, [x, V.ALTO(x, z), z], ry);
  }
  function tran(V, q) {
    return Object.assign({
      lugar: V.lugar(q.z || 0, Object.assign({
        paso: 0.4
      }, q.L))
    }, q);
  }
  // el foco de la linterna de la cabeza, y su brillo
  function frontal(F, a, kk) {
    var p = C.pegado(F, 'cabeza', [0, 1.765, 0.17]),
      q = C.pegado(F, 'cabeza', [0, 1.52, 1.17]);
    return {
      p: p,
      alcance: a || 15,
      color: 0xFFF1CE,
      k: kk || 9,
      dir: norma(sub(q, p)),
      cono: 0.80
    };
  }
  function brillo(e, Fs) {
    Fs.forEach(function (F, i) {
      var p = C.pegado(F, 'cabeza', [0, 1.768, 0.155]);
      e(p[0], p[1], p[2], 0.085, 0, 1, 3, i, 1, 0.93, 0.74, 0.95);
      e(p[0], p[1], p[2], 0.22, 0, 1, 3, i + 9, 1, 0.85, 0.55, 0.09);
    });
  }
  function sudor(e, u, F, n, kk) {
    for (var i = 0; i < n; i++) {
      var c = (u * 1.4 + azar(i * 3.1)) % 1,
        a = azar(i * 5 + Math.floor(u * 1.4 + azar(i * 3.1))),
        p = C.pegado(F, 'cabeza', [(a - 0.5) * 0.17, 1.60 - 0.02 * a, 0.10]);
      e(p[0] + (a - 0.5) * 0.10 * c, p[1] - 1.3 * c * c + 0.16 * c, p[2] + 0.12 * c, 0.0048 * (kk || 1), 0, 1.6, 1, i, 0.92, 0.97, 1, 0.85 * (1 - c));
    }
  }
  // la mano que lleva algo: el agua que cae sobre la gorra
  function chorro(e, u, a, y1, n) {
    for (var i = 0; i < n; i++) {
      var c = (u * 2.2 + azar(i * 1.7)) % 1,
        an = azar(i * 3.3) * 6.283,
        r = 0.012 + 0.10 * suave(0.30, 1, c),
        y = a[1] - (a[1] - y1) * Math.min(1, c * 2.0);
      if (c > 0.5) {
        var w = (c - 0.5) * 2;
        r = 0.10 + 0.24 * w;
        y = y1 + 0.16 * w - 0.62 * w * w;
      }
      e(a[0] + Math.cos(an) * r, y, a[2] + Math.sin(an) * r, 0.0055 + 0.005 * azar(i), 0, 2.0, 1, i, 0.86, 0.95, 1, 0.75 * (1 - 0.7 * c));
    }
  }

  /* ============================================================
     1 · EL GANCHO
     ============================================================ */
  // de frente, con el espejismo del calor detras
  (function () {
    var S = via.corre(VAL, {
      z: 30,
      d: -0.4,
      v: 3.7,
      f: 1.5
    });
    plano(0, 1.70, 'una maraton', tran(VAL, {
      z: 34,
      L: {
        largo: [-60, 26],
        paso: 0.5
      },
      luz: SOLAZO,
      sudor: 1,
      ropa: NUCA,
      cara: CONC,
      pose: S.pose,
      desde: 1,
      obj: function (ob) {
        lomas(ob);
        via.pintura(ob, VAL);
        chamizos(ob, VAL, 'a', -60, 260, 170);
      },
      polvo: function (e, u) {
        C.polvoPisadas(e, S.A, u, {
          k: 0.35
        });
      },
      reve: function () {
        return {
          calor: 1.1,
          calorY: 0.36
        };
      },
      cam: function (q, t, u) {
        var p = S.o(u);
        return {
          p: add([VAL.R(62) - 0.3, 0.62, 62.5], C.mano(t, 0.02, 2)),
          m: [p[0], p[1] + 1.12, p[2]],
          fov: lerp(7.6, 8.4, q),
          libre: true,
          ap: 0.012
        };
      }
    }));
  })();
  // la cara, a contraluz
  (function () {
    var S = via.corre(VAL, {
      z: 80,
      d: -0.4,
      v: 3.6,
      f: 1.5
    });
    plano(1.70, 3.60, 'una locura', tran(VAL, {
      z: 84,
      L: {
        largo: [-40, 14],
        paso: 0.5
      },
      luz: luz(ATARD, [0.10, 0.16, -0.98], {
        solK: 2.4
      }),
      sudor: 1,
      ropa: NUCA,
      cara: function (t) {
        return t < 2.6 ? DURO(t) : {
          boca: 'abierta',
          abre: 0.42,
          cejas: 0.9,
          parpado: 0.1
        };
      },
      pose: S.pose,
      desde: 1,
      obj: function (ob) {
        lomas(ob);
        via.pintura(ob, VAL);
        chamizos(ob, VAL, 'a', -60, 260, 170);
      },
      polvo: function (e, u, t, F) {
        sudor(e, u, F[0], 16);
        C.brisa(e, u, [S.o(u)[0], S.o(u)[2] - 3], VAL.ALTO, {
          n: 22,
          radio: 6,
          alfa: 0.05
        });
      },
      cam: con(S, [0.95, 1.46, 2.5], [0.02, 1.52, 0], [0.55, 1.50, 1.75], [0.02, 1.56, 0], [38, 33], {
        r: [-5, 2]
      })
    }));
  })();
  // y desde el aire: la carretera que no se termina
  (function () {
    var S = via.corre(VAL, {
      z: 110,
      d: -0.4,
      v: 3.4,
      f: 1.46
    });
    plano(3.60, 6.47, 'badwater', tran(VAL, {
      z: 118,
      L: {
        largo: [-30, 120],
        ancho: [-60, 60],
        paso: 0.9
      },
      luz: TARDE,
      ropa: NUCA,
      cara: CONC,
      pose: S.pose,
      desde: 1,
      sombraR: 6,
      obj: function (ob) {
        lomas(ob);
        via.pintura(ob, VAL);
        chamizos(ob, VAL, 'a', -60, 260, 170);
        chamizos(ob, VAL, 'b', 120, 420, 260, 9);
        via.postes(ob, VAL, 60, 420, 30);
      },
      cam: function (q, t, u) {
        var e = suave(0, 1, q),
          o = S.o(u);
        return {
          p: add(o, add(mez([2.7, 1.3, 3.0], [3.6, 7.4, -9.5], e), C.mano(t, 0.02, 3))),
          m: add(o, mez([0, 1.5, 0], [0.5, 2.2, 15], e * e * e)),
          fov: lerp(48, 56, e),
          libre: true,
          ap: 0.003
        };
      }
    }));
  })();

  /* ============================================================
     2 · QUE ES
     ============================================================ */
  // la zapatilla contra el asfalto
  (function () {
    var S = via.corre(VAL, {
        z: 20,
        d: -0.4,
        v: 3.1,
        f: 1.44
      }),
      x0 = VAL.R(26) - 0.4;
    plano(6.47, 8.72, 'de asfalto', tran(VAL, {
      z: 26,
      L: {
        largo: [-14, 14],
        ancho: [-8, 8],
        paso: 0.25
      },
      luz: SOLAZO,
      ropa: NUCA,
      cara: CONC,
      pose: S.pose,
      desde: 0.35,
      obj: function (ob) {
        lomas(ob);
        via.pintura(ob, VAL);
        chamizos(ob, VAL, 'a', -60, 260, 170);
      },
      polvo: function (e, u) {
        C.polvoPisadas(e, S.A, u, {
          k: 0.5
        });
      },
      reve: function () {
        return {
          calor: 0.8,
          calorY: 0.42
        };
      },
      cam: sigue(S, [x0 + 1.25, 0.16, 27.4], [0, 0.62, 0], [52, 60], {
        r: [-6, 3],
        max: 2.0
      })
    }));
  })();
  // sin paradas: el dia se vuelve noche y la noche se vuelve dia
  (function () {
    var S = via.corre(VAL, {
        z: 40,
        d: -0.4,
        v: 3.5,
        f: 1.48
      }),
      LL = [[8.72, SOLAZO], [9.55, luz(ATARD, [-0.55, 0.16, -0.80])], [10.35, luz(NOCHE, [-0.62, 0.42, -0.5])], [11.25, luz(NOCHE, [-0.62, 0.42, -0.5])], [12.10, luz(ALBA, [-0.66, 0.24, -0.66])]];
    plano(8.72, 12.12, 'sin paradas', tran(VAL, {
      z: 46,
      L: {
        largo: [-24, 30],
        paso: 0.5
      },
      ropa: NUCA,
      luz: SOLAZO,
      luzT: function (t) {
        for (var i = 0; i < LL.length - 1; i++) if (t < LL[i + 1][0]) return C.mezclaLuz(LL[i][1], LL[i + 1][1], suave(LL[i][0], LL[i + 1][0], t));
        return LL[4][1];
      },
      cara: CONC,
      pose: S.pose,
      desde: 1,
      obj: function (ob) {
        lomas(ob);
        via.pintura(ob, VAL);
        chamizos(ob, VAL, 'a', -60, 260, 170);
        via.postes(ob, VAL, -30, 90, 7);
      },
      cam: con(S, [4.7, 1.25, 2.2], [0, 1.28, 0.1], [4.1, 1.05, 0.4], [0, 1.30, 0.2], [38, 40])
    }));
  })();
  // el cartel del valle
  (function () {
    var S = via.corre(VAL, {
        z: 150,
        d: -0.4,
        v: 3.3,
        f: 1.46
      }),
      SG = null;
    plano(12.12, 14.35, 'california', tran(VAL, {
      z: 158,
      L: {
        largo: [-20, 40],
        paso: 0.5
      },
      luz: TARDE,
      ropa: NUCA,
      cara: BIEN,
      pose: S.pose,
      desde: 1,
      obj: function (ob) {
        SG = SG || sig('val', 'VALLE DE LA MUERTE', 'CALIFORNIA · ESTADOS UNIDOS', {
          w: 3.7,
          h: 1.25,
          y: 1.15
        });
        lomas(ob);
        via.pintura(ob, VAL);
        chamizos(ob, VAL, 'a', -60, 260, 170);
        piedras(ob, VAL, 'a', 120, 230, 60, 0xB98A62, 0.9);
        hito(ob, 'cv', VAL, 163.5, 1, 196, SG, 2.6);
      },
      cam: cam4([VAL.R(155) - 3.4, 1.35, 156.0], [VAL.R(162) + 2.6, 2.05, 162], [VAL.R(155) - 2.8, 1.45, 156.8], [VAL.R(162) + 3.2, 2.05, 162.6], [52, 48], {
        r: [-2, 1]
      })
    }));
  })();

  /* ============================================================
     3 · DE DONDE A DONDE
     ============================================================ */
  var SALAR = {
    alto: function (x, z) {
      return 0.05 * (C.fbm(x * 0.5, z * 0.5, 3) - 0.5);
    },
    centro: [0, 0],
    rumbo: 0,
    largo: [-30, 60],
    ancho: [-30, 30],
    paso: 0.5,
    lejos: 1300,
    suelo: 'pasto',
    siega: -2,
    arena: 0xEDE6DA,
    arena2: 0xD3C7B4
  };
  (function () {
    var SG = null,
      O = [0.62, 0, 0];
    plano(14.35, 17.45, 'bajo el nivel del mar', {
      lugar: SALAR,
      luz: ALBA,
      ropa: {
        nuca: true,
        color: BL,
        viento: [0.9, 0, 0.3]
      },
      modelo: de({
        manoL: 'relajada',
        manoR: 'puno'
      }),
      cara: SERIO,
      pose: function (u) {
        var p = C.parado(u, {
            p: O,
            rumbo: -8,
            ancho: 0.15,
            suelo: SALAR.alto
          }),
          s = C.sitio(O, -8);
        p.brazoR = undefined;
        p.brazoR = {
          flex: 6,
          abre: 14,
          codo: 24,
          giro: 10
        };
        C.lleva(p, 'L', s.w(0.235, 1.035, 0.075), 1, {
          polo: s.d(1, 0.05, -0.55),
          dedos: s.d(-0.75, -0.35, 0.55),
          pulgar: s.d(-0.2, 0.2, -1)
        });
        p.cabeza[1] += lerp(24, -6, suave(0.7, 1.5, u));
        return p;
      },
      obj: function (ob) {
        SG = SG || C.senal('bwbasin', [['BADWATER BASIN', 0.23, '#FFFFFF', '', 0.21], ['−86 M', 0.34, '#FFC800', '', 0.53], ['BAJO EL NIVEL DEL MAR', 0.17, '#FFFFFF', '700 ', 0.84]], 1.72, 1.06, {
          fondo: '#5A3A24',
          borde: '#F4F1EA',
          y: 0.62,
          poste: 0x6B4A30,
          r: 0.05
        });
        lomas(ob, 0);
        C.ponSenal(ob, 'sb', SG, [-0.78, 0, -0.35], 7);
      },
      cam: cam4([0.15, 0.34, 4.3], [-0.22, 1.42, -0.3], [-0.25, 0.72, 5.0], [-0.22, 1.46, -0.3], [58, 50], {
        r: [3, 0]
      })
    });
  })();
  (function () {
    var A = C.actor(C.CORRE, {
        v: 3.2,
        f: 1.44,
        suelo: SALAR.alto,
        ruta: function (s) {
          return [-3 + s * 0.35, -2 + s];
        }
      }),
      S = {
        o: function (u) {
          return [-3 + 3.2 * u * 0.35, 0, -2 + 3.2 * u];
        }
      };
    plano(17.45, 19.85, 'el salar', {
      lugar: Object.assign({}, SALAR, {
        largo: [-60, 90],
        ancho: [-60, 60],
        paso: 0.7
      }),
      luz: ALBA,
      ropa: NUCA,
      cara: CONC,
      pose: function (u) {
        return C.locomocion(u, A);
      },
      sombraR: 7,
      obj: function (ob) {
        lomas(ob, 0);
      },
      cam: con(S, [5.4, 7.2, -5.2], [-0.3, 0.3, 2.0], [8.4, 14.5, -9.5], [-0.8, 0, 6.5], [50, 54], {
        r: [-4, 3]
      })
    });
  })();
  // el relieve: la ruta entera de un vistazo
  var RU = C.relieve('bw', {
    kms: [[0, -86], [18, -80], [28, -58], [50, -30], [68, 0], [80, 520], [95, 1510], [104, 1200], [117, 520], [128, 1180], [145, 1540], [160, 1480], [180, 1180], [197, 1130], [206, 1620], [217, 2548]],
    HM: 3.5,
    sem: 12,
    tonos: [0xF1E9DC, 0xDDB989, 0xB9804F, 0x94644A, 0x8E857E, 0xD9D4CC],
    capas: [0x7A4E34, 0x9E6A46, 0xC08A5C, 0xD9AE7E],
    onda: 0.38,
    viste: function (m, R) {
      var i,
        n = 0;
      for (i = 0; i < 700 && n < 130; i++) {
        var kk = lerp(199, 216, azar(i * 1.7)),
          x = R.x(kk),
          z = lerp(-1.2, 1.6, azar(i * 2.9 + 1));
        if (Math.abs(z - R.zR(kk)) < 0.16) continue;
        n++;
        var h = R.H(x, z),
          a = 0.10 + 0.06 * azar(i * 5);
        m.tubo([[x, h - 0.03, z], [x, h + a, z], [x, h + a * 2.4, z]], function (u) {
          return 0.052 * (1 - u) + 0.004;
        }, C.colorL([0x2F5B2C, 0x3A6B33][i % 2]), 0, 7);
      }
      [[28, 4], [68, 4], [197, 9]].forEach(function (q, a) {
        for (var j = 0; j < q[1]; j++) {
          var kk = q[0] + (azar(a * 9 + j) - 0.5) * 6,
            x = R.x(kk),
            z = R.zR(kk) + (j % 2 ? 1 : -1) * (0.15 + 0.15 * azar(a * 5 + j * 3)),
            y = R.H(x, z);
          m.viga([x - 0.05, y + 0.03, z], [x + 0.05, y + 0.03, z], 0.042, 0.05, C.colorL([0xF6F1E6, 0xE8C27A, 0xD9A07A][j % 3]), 0);
          m.viga([x - 0.06, y + 0.09, z], [x + 0.06, y + 0.09, z], 0.05, 0.012, C.colorL(0xA8482E), 0);
        }
      });
    }
  });
  function mapa(a, b, n, o) {
    Z.escena(a, b, n, Object.assign({
      luz: RU.LUZ,
      lugar: RU.LUGAR,
      figuras: [],
      tau: function (t) {
        return t;
      },
      sombra: function () {
        return [0, 0, 0, 8.5];
      }
    }, o, {
      objetos: function (u, t, ob, Fs, to, q) {
        RU.pon(ob);
        o.obj(ob, t, q);
      }
    }));
  }
  mapa(19.85, 24.35, 'la ruta', {
    obj: function (ob, t) {
      RU.trazo(ob, 'tr', 0, 217 * suave(20.35, 23.6, t), AM, 0.045);
      RU.alfiler(ob, 'a0', RU.en(0), RO, t, 19.95, 1.0);
      RU.alfiler(ob, 'a1', RU.en(217), RO, t, 23.35, 1.25);
    },
    cam: function (q, t) {
      var e = suave(-0.03, 1.0, q),
        m = C.mano(t, 0.02, 3);
      return {
        p: [lerp(7.9, -2.4, e) + m[0], lerp(1.5, 5.0, e) + m[1], lerp(-3.6, -7.6, e)],
        m: [lerp(3.9, -3.2, e), lerp(0.75, 2.5, e), 0],
        fov: lerp(48, 50, e),
        ap: 0.004,
        rola: lerp(5, -2, e),
        libre: true
      };
    }
  });
  // el muro de granito
  (function () {
    var S = via.corre(SIE, {
      z: 60,
      d: -1.2,
      v: 3.0,
      f: 1.42
    });
    plano(24.35, 27.00, 'monte whitney', tran(SIE, {
      z: 70,
      L: {
        largo: [-20, 70],
        ancho: [-34, 34],
        paso: 0.7
      },
      luz: luz(ALBA, [-0.62, 0.30, -0.72], {
        dens: 0.0009,
        niebla: 0xE6CDB8
      }),
      ropa: NUCA,
      cara: CONC,
      pose: S.pose,
      desde: 1,
      obj: function (ob) {
        granito(ob);
        via.pintura(ob, SIE);
        chamizos(ob, SIE, 'a', 30, 230, 240);
      },
      cam: con(S, [3.4, 0.55, -6.6], [0.4, 3.1, 4], [2.4, 0.9, -8.2], [0.7, 4.4, 4], [54, 46])
    }));
  })();

  /* ============================================================
     4 · ETAPA 1: LA SALIDA, DE NOCHE
     ============================================================ */
  var FN = [[0, 0, 0], [-1.15, -0.9, 0.7], [1.10, -1.3, 1.4], [-0.35, -2.5, 2.2], [1.7, -3.1, 0.4], [-1.9, -3.3, 1.1]];
  function tropa(V, z, v, n) {
    return FN.slice(0, n).map(function (q, i) {
      var S = via.corre(V, {
        z: z + q[1],
        d: -0.5 + q[0],
        v: v,
        f: 1.42 + 0.03 * (i % 3),
        fase: q[2] * 0.31
      });
      return {
        S: S,
        pose: S.pose,
        modelo: noche(i ? OT[i - 1] : TOR),
        cara: i % 2 ? SERIO : CONC,
        lejos: i > 0
      };
    });
  }
  (function () {
    var T = tropa(SAL, 12, 3.0, 6),
      S = T[0].S;
    plano(27.00, 29.25, 'la salida', tran(SAL, {
      z: 16,
      L: {
        largo: [-16, 40],
        paso: 0.4
      },
      luz: NOCHE,
      figs: T,
      desde: 0.5,
      sombraR: 5,
      luces: function (F, to, u) {
        return [{
          p: add(S.o(u), [1.6, 2.6, 6.0]),
          alcance: 13,
          color: 0xFFE2B4,
          k: 5,
          dir: norma([-0.2, -0.22, -1]),
          cono: 0.72
        }, frontal(F[0], 13, 8)];
      },
      obj: function (ob, u, t) {
        lomas(ob, 0);
        via.pintura(ob, SAL);
        G.arcoInfla(ob, 'as', [SAL.R(12), 0, 12.2], 0, 'SALIDA|BADWATER 135', {
          w: 7.6,
          h: 5.0,
          r: 0.42,
          cw: 5.6,
          ch: 1.15
        });
        pon(ob, 'pus', function () {
          var L = [];
          for (var i = 0; i < 40; i++) {
            var s = i % 2 ? 1 : -1;
            L.push([SAL.R(16) + s * (4.5 + 2.4 * azar(i * 2.7)), 9 + 15 * azar(i * 4.9), s > 0 ? -90 : 90, i]);
          }
          return C.publico(L.map(function (q) {
            return [q[0], q[1], q[2], q[3]];
          }), SAL.ALTO, {
            sem: 5
          });
        }, null, L0);
        G.relojote;
      },
      polvo: function (e, u, t, F) {
        brillo(e, F);
      },
      cam: con(S, [1.5, 0.75, 8.2], [0, 1.95, -1], [0.6, 1.05, 5.8], [0, 1.62, -0.6], [50, 48], {
        r: [-3, 1]
      })
    }));
  })();
  (function () {
    var T = tropa(SAL, 60, 3.1, 5),
      S = T[0].S;
    plano(29.25, 32.90, 'bajo el mar, de noche', tran(SAL, {
      z: 68,
      L: {
        largo: [-22, 34],
        paso: 0.4
      },
      luz: NOCHE,
      figs: T,
      desde: 0.5,
      sombraR: 4.6,
      luces: function (F, to, u) {
        return [{
          p: add(S.o(u), [1.8, 1.5, 6.5]),
          alcance: 14,
          color: 0xFFE2B4,
          k: 5,
          dir: norma([-0.25, -0.05, -1]),
          cono: 0.72
        }, frontal(F[0], 16, 10)];
      },
      obj: function (ob) {
        lomas(ob, 0);
        via.pintura(ob, SAL);
        via.postes(ob, SAL, 20, 140, 12, true);
      },
      polvo: function (e, u, t, F) {
        brillo(e, F);
        F.slice(0, 3).forEach(function (f, i) {
          C.polvoPisadas(e, T[i].S.A, u, {
            k: 0.3
          });
        });
      },
      cam: con(S, [-1.7, 0.35, 4.6], [0.15, 1.30, 0], [1.1, 0.62, 3.7], [0.05, 1.36, 0], [46, 42], {
        r: [3, -2]
      })
    }));
  })();
  (function () {
    var T = tropa(SAL, 96, 3.0, 6),
      S = T[0].S;
    plano(32.90, 36.15, 'pleno verano', tran(SAL, {
      z: 108,
      L: {
        largo: [-30, 130],
        ancho: [-50, 50],
        paso: 0.8
      },
      luz: luz(NOCHE, [-0.40, 0.34, 0.85], {
        solK: 1.05
      }),
      figs: T.map(function (f) {
        return Object.assign({}, f, {
          lejos: true
        });
      }),
      desde: 0.5,
      sombraR: 8,
      luces: function (F) {
        return [frontal(F[0], 20, 10), frontal(F[3], 18, 1.6)];
      },
      obj: function (ob) {
        lomas(ob, 0);
        via.pintura(ob, SAL);
        via.postes(ob, SAL, 20, 230, 12, true);
      },
      polvo: function (e, u, t, F) {
        brillo(e, F);
        for (var i = 0; i < 46; i++) {
          var z = 118 + i * 3.4 + 5 * azar(i * 3.1) + 2.9 * u,
            x = SAL.R(z) - 1.4 + 1.8 * azar(i * 7.1),
            y = 1.72 + 0.05 * Math.sin(u * 9 + i);
          e(x, y, z, 0.20, 0, 1, 3, i, 1, 0.92, 0.70, 0.9);
          e(x, y, z, 0.75, 0, 1, 3, i + 60, 1, 0.80, 0.45, 0.15);
        }
      },
      cam: con(S, [-3.6, 2.5, -7.0], [0.2, 1.7, 3], [-3.4, 4.6, -9.5], [0.4, 2.9, 7], [54, 54], {
        lin: true
      })
    }));
  })();
  (function () {
    var S = via.corre(SAL, {
      z: 60,
      d: -0.5,
      v: 3.0,
      f: 1.44
    });
    plano(36.15, 38.20, 'ganarle horas', tran(SAL, {
      z: 66,
      L: {
        largo: [-24, 14],
        paso: 0.4
      },
      luz: NOCHE,
      modelo: noche(TOR),
      sudor: 1,
      cara: function (t) {
        return {
          boca: 'seria',
          cejas: 0.6,
          parpado: 0.15 + 0.7 * C.parpado(t, 0.3)
        };
      },
      pose: S.pose,
      desde: 1,
      luces: function (F, to, u) {
        var o = S.o(u);
        return [{
          p: add(o, [1.1, 1.9, 1.7]),
          alcance: 5,
          color: 0xFFDDA0,
          k: 2.6,
          dir: [0, -1, 0],
          cono: -1
        }, frontal(F[0], 14, 7)];
      },
      obj: function (ob) {
        lomas(ob, 0);
        via.pintura(ob, SAL);
        via.postes(ob, SAL, 20, 140, 12, true);
      },
      polvo: function (e, u, t, F) {
        brillo(e, F);
        sudor(e, u, F[0], 12);
      },
      cam: con(S, [0.85, 1.50, 2.05], [0.0, 1.50, 0], [-0.45, 1.52, 1.75], [0.02, 1.54, 0], [40, 36], {
        r: [2, -2]
      })
    }));
  })();

  /* ============================================================
     5 · ETAPA 2: EL PRIMER BLOQUE
     ============================================================ */
  (function () {
    var S = via.corre(VAL, {
        z: 200,
        d: -0.6,
        v: 3.3,
        f: 1.46
      }),
      SG = null;
    plano(38.20, 41.55, 'furnace creek', tran(VAL, {
      z: 212,
      L: {
        largo: [-24, 60],
        paso: 0.5,
        espejo: 0
      },
      luz: luz(ALBA, [0.80, 0.24, -0.50]),
      ropa: NUCA,
      cara: BIEN,
      pose: S.pose,
      desde: 1,
      sombraR: 4,
      obj: function (ob) {
        SG = SG || sig('fur', 'FURNACE CREEK', 'VALLE DE LA MUERTE', {
          w: 3.0,
          h: 1.05
        });
        lomas(ob);
        via.pintura(ob, VAL);
        VAL.pon(ob, 'dat', function () {
          var L = [];
          for (var i = 0; i < 60; i++) {
            var s = i % 2 ? 1 : -1,
              z = 152 + Math.floor(i / 2) * 4.6 + 1.6 * azar(i);
            L.push([VAL.R(z) + s * (5.4 + 3.4 * Math.floor(azar(i * 3) * 3)), z, 6.2 + 2.4 * azar(i * 5), i]);
          }
          return C.palmeras(L, VAL.ALTO, {
            lod: 1
          });
        }, {
          linea: 0.0012
        });
        chamizos(ob, VAL, 'fc', 190, 290, 90, 5);
        hito(ob, 'cf', VAL, 217.5, -1, 170, SG, 1.8);
      },
      cam: con(S, [1.7, 0.55, 5.6], [-0.1, 2.15, 0], [0.9, 0.85, 4.6], [0, 1.85, 0], [58, 54], {
        r: [-3, 1]
      })
    }));
  })();
  (function () {
    var S = via.corre(VAL, {
      z: 260,
      d: -0.9,
      v: 3.2,
      f: 1.44,
      retoca: function (p, u, me) {
        var F0 = C.esqueleto(p),
          h = F0.cabeza.o,
          e = 1,
          a = me.rum(u),
          m = me.junto(u, [0, 0, 0]);
        C.lleva(p, 'R', add(h, [-0.235, 0.315, 0.10]), 1, {
          polo: [-1, -0.1, 0.35],
          dedos: norma([0.70, 0.30, 0.55]),
          pulgar: norma([0.1, -0.9, 0.3])
        });
        p.cabeza = [p.cabeza[0] - 9, 0, 0];
        return p;
      }
    });
    function bot(F) {
      var h = F.cabeza.o;
      return C.Me(add(h, [-0.225, 0.345, 0.115]), norma([0.25, 0.1, -1]), norma([0.86, -0.50, 0.12]), null);
    }
    plano(41.55, 43.95, 'stovepipe wells', tran(VAL, {
      z: 268,
      L: {
        largo: [-24, 60],
        paso: 0.5,
        espejo: 0.6
      },
      luz: SOLAZO,
      modelo: de({
        manoR: 'agarra'
      }),
      sudor: 1,
      cara: function (t) {
        return {
          boca: 'abierta',
          abre: 0.30,
          feliz: true,
          cejas: 0.1,
          parpado: 0.85
        };
      },
      pose: S.pose,
      desde: 1,
      sombraR: 4.5,
      obj: function (ob, u, t, F) {
        lomas(ob);
        via.pintura(ob, VAL);
        chamizos(ob, VAL, 'st', 230, 380, 120, 3);
        VAL.pon(ob, 'med', function () {
          var al = function (x, z) {
            return VAL.ALTO(x, z) - 2.2 + C.dunas(x, z, {
              L: 42,
              H: 13,
              a: 60,
              sem: 4
            }) * suave(-26, -62, x) * suave(-190, -120, x);
          };
          return C.lamina ? function () {
            var m = new C.Malla();
            C.lamina(m, 90, 70, function (a, b) {
              var x = lerp(-20, -190, a),
                z = lerp(170, 360, b);
              return [x, al(x, z), z];
            }, 0xE6C28C, 0);
            return m.geo();
          }() : null;
        }, {
          linea: 0,
          sombra: false
        });
        var z = 247.5 + 3.2 * u;
        via.camioneta(ob, 'cam', C.Mt([VAL.R(z) + 1.3, VAL.ALTO(VAL.R(z) + 1.3, z), z], 0), {
          gira: u * 500
        });
        var h = F[0].cabeza.o,
          a = add(h, [-0.225, 0.345, 0.115]),
          Y = norma([0.80, -0.55, 0.20]),
          X = norma(ve.cruz(Y, [0, 0, 1])),
          Zz = ve.cruz(X, Y);
        G.botella(ob, 'bo', C.Me(sub(a, mul(Y, 0.10)), X, Y, Zz), 0x7FC4E8);
      },
      polvo: function (e, u, t, F) {
        var h = F[0].cabeza.o;
        chorro(e, u, add(h, [-0.225 + 0.80 * 0.14, 0.345 - 0.55 * 0.14, 0.115 + 0.03]), h[1] + 0.20, 170);
      },
      cam: con(S, [-1.5, 1.35, 3.6], [0.25, 1.55, 0], [-0.7, 1.45, 2.9], [0.12, 1.62, 0], [44, 40], {
        r: [2, -1]
      })
    }));
  })();
  (function () {
    var S = via.corre(TOW, {
        z: 20,
        d: -0.6,
        v: 2.6,
        f: 1.40
      }),
      S2 = via.corre(TOW, {
        z: 33,
        d: -1.2,
        v: 2.4,
        f: 1.38
      }),
      S3 = via.corre(TOW, {
        z: 46,
        d: -0.4,
        v: 2.5,
        f: 1.36,
        fase: 0.4
      });
    plano(43.95, 45.65, 'el paso de towne', tran(TOW, {
      z: 40,
      L: {
        largo: [-40, 90],
        ancho: [-55, 55],
        paso: 0.8
      },
      luz: TARDE,
      sombraR: 10,
      figs: [{
        pose: S.pose,
        ropa: NUCA,
        cara: CONC
      }, {
        pose: S2.pose,
        modelo: OT[1],
        lejos: true
      }, {
        pose: S3.pose,
        modelo: OT[2],
        lejos: true
      }],
      desde: 1,
      obj: function (ob, u) {
        lomas(ob);
        via.pintura(ob, TOW);
        via.defensa(ob, TOW, 0, 120);
        chamizos(ob, TOW, 'a', -10, 130, 190);
        piedras(ob, TOW, 'a', -10, 130, 120, 0x9A6A48, 1.2);
        var z = 58 - 6 * u;
      },
      cam: con(S, [-4.6, 5.0, -7.0], [0.6, 1.2, 4.0], [-6.6, 8.0, -8.0], [1.2, 1.9, 6.0], [56, 56], {
        r: [4, 0]
      })
    }));
    var Q = via.corre(TOW, {
      z: 60,
      d: -0.6,
      v: 2.5,
      f: 1.42
    });
    plano(45.65, 47.15, 'subiendo', tran(TOW, {
      z: 66,
      L: {
        largo: [-30, 20],
        paso: 0.4
      },
      luz: SOLAZO,
      ropa: NUCA,
      sudor: 1,
      cara: SOPLA,
      pose: Q.pose,
      desde: 1,
      obj: function (ob) {
        lomas(ob);
        via.pintura(ob, TOW);
        via.defensa(ob, TOW, 0, 120);
        chamizos(ob, TOW, 'a', -10, 130, 190);
        piedras(ob, TOW, 'a', -10, 130, 120, 0x9A6A48, 1.2);
      },
      polvo: function (e, u, t, F) {
        sudor(e, u, F[0], 10);
      },
      cam: con(Q, [0.9, 0.55, 3.9], [0, 1.30, 0], [0.4, 0.75, 3.1], [0, 1.36, 0], [48, 44], {
        r: [-5, -2]
      })
    }));
  })();
  (function () {
    var S = via.corre(PAN, {
      z: 10,
      d: -0.6,
      v: 3.9,
      f: 1.52
    });
    plano(47.15, 48.70, 'hacia panamint', tran(PAN, {
      z: 30,
      L: {
        largo: [-24, 120],
        ancho: [-70, 60],
        paso: 0.9
      },
      luz: TARDE,
      ropa: NUCA,
      cara: BIEN,
      pose: S.pose,
      desde: 1,
      sombraR: 6,
      obj: function (ob) {
        lomas(ob);
        via.pintura(ob, PAN);
        via.defensa(ob, PAN, -10, 130);
        chamizos(ob, PAN, 'a', -10, 150, 200);
        piedras(ob, PAN, 'a', -10, 150, 120, 0xA2714E, 1.1);
      },
      cam: con(S, [3.4, 3.4, -6.2], [-1.4, 0.4, 6], [5.0, 6.4, -8.4], [-2.4, -0.4, 10], [56, 56], {
        r: [-4, 2]
      })
    }));
    var Q = via.corre(PAN, {
      z: 60,
      d: -0.6,
      v: 4.2,
      f: 1.54
    });
    plano(48.70, 50.20, 'cuesta abajo', tran(PAN, {
      z: 66,
      L: {
        largo: [-30, 20],
        paso: 0.4
      },
      luz: SOLAZO,
      ropa: NUCA,
      cara: CONC,
      pose: Q.pose,
      desde: 1,
      obj: function (ob) {
        lomas(ob);
        via.pintura(ob, PAN);
        via.defensa(ob, PAN, -10, 130);
        chamizos(ob, PAN, 'a', -10, 150, 200);
        piedras(ob, PAN, 'a', -10, 150, 120, 0xA2714E, 1.1);
      },
      polvo: function (e, u) {
        C.polvoPisadas(e, Q.A, u, {
          k: 0.5
        });
      },
      cam: con(Q, [-2.3, 0.35, 3.3], [0.1, 1.24, 0.1], [-1.8, 0.45, 2.7], [0.05, 1.30, 0.1], [50, 48], {
        r: [6, 2],
        mano: 0.035
      })
    }));
  })();

  /* ============================================================
     6 · ETAPA 3: EL DESGASTE
     ============================================================ */
  // doblado, con las manos en los muslos
  function rendido(u, V, o0, rum) {
    var r = Math.sin(u * 5.2),
      p = C.parado(u, {
        p: o0,
        rumbo: rum,
        ancho: 0.19,
        suelo: V.ALTO,
        peso: 0.12 * Math.sin(u * 1.4)
      }),
      s = C.sitio(o0, rum),
      gi = function (x, y, z) {
        return sub(s.w(x, y, z), o0);
      };
    p.o = add(p.o, gi(0, -0.045, -0.17));
    p.pelvis = [27, 0, 0];
    p.abdomen = [13 + 0.8 * r, 0, 0];
    p.torax = [11 + 1.8 * r, 0, 0];
    p.cuello = [-6, 0, 0];
    p.cabeza = [-15 - 1.5 * r, 0, 0];
    var F = C.esqueleto(Object.assign({}, p));
    ['L', 'R'].forEach(function (n) {
      var l = n === 'L' ? 1 : -1,
        a = F['muslo' + n].o,
        b = F['rodilla' + n].o,
        q = add(mez(a, b, 0.70), gi(0.030 * l, 0.075, 0.075));
      C.lleva(p, n, q, 1, {
        polo: s.d(l, 0.35, -0.35),
        dedos: s.d(-0.30 * l, -0.55, 0.45),
        pulgar: s.d(-l, 0.3, 0.2)
      });
    });
    return p;
  }
  (function () {
    var o0 = [SIE.R(30) - 1.2, SIE.ALTO(SIE.R(30) - 1.2, 30), 30];
    plano(50.20, 53.35, 'el desgaste', tran(SIE, {
      z: 30,
      L: {
        largo: [-40, 14],
        paso: 0.4,
        espejo: 0.8
      },
      luz: luz(SOLAZO, [-0.52, 0.66, 0.30]),
      modelo: de({
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      ropa: {
        nuca: true,
        color: BL,
        viento: [0.7, 0, -0.2]
      },
      sudor: 1,
      cara: function (t) {
        return {
          boca: 'abierta',
          abre: 0.34 + 0.20 * Math.sin(t * 5.2),
          cejas: 0.8,
          parpado: 0.55
        };
      },
      pose: function (u) {
        return rendido(u, SIE, o0, 14);
      },
      obj: function (ob) {
        lomas(ob);
        via.pintura(ob, SIE);
        chamizos(ob, SIE, 'a', 30, 230, 240);
        chamizos(ob, SIE, 'z', -60, 30, 130, 7);
      },
      polvo: function (e, u, t, F) {
        sudor(e, u, F[0], 26, 1.25);
        C.brisa(e, u, [o0[0], o0[2] - 3], SIE.ALTO, {
          n: 26,
          radio: 7,
          alfa: 0.07
        });
      },
      reve: function () {
        return {
          calor: 0.9,
          calorY: 0.42
        };
      },
      cam: cam4(add(o0, [1.25, 0.62, 3.5]), add(o0, [0.05, 1.18, 0]), add(o0, [0.55, 0.78, 2.75]), add(o0, [0.05, 1.24, 0.05]), [48, 45], {
        r: [-3, 1]
      })
    }));
  })();
  // las horas que pasan: el sol cruza el cielo y las sombras giran
  (function () {
    var S = via.corre(TOW, {
        z: 84,
        d: -0.6,
        v: 1.55,
        f: 0.95,
        paso: C.CAMINA
      }),
      xc = TOW.R(92) + 2.7,
      yc = TOW.ALTO(TOW.R(92) + 2.7, 92);
    plano(53.35, 55.60, 'pasan las horas', tran(TOW, {
      z: 88,
      L: {
        largo: [-40, 26],
        ancho: [-40, 40],
        paso: 0.6
      },
      luz: SOLAZO,
      luzT: function (t) {
        var a = suave(53.3, 55.65, t),
          an = lerp(-1.15, 1.15, a),
          y = Math.cos(an) * 0.80 + 0.10;
        return C.mezclaLuz(luz(SOLAZO, [Math.sin(an), y, -0.36]), luz(ATARD, [Math.sin(an), y, -0.36]), suave(0.55, 1, a));
      },
      ropa: NUCA,
      sudor: 1,
      cara: DURO,
      pose: S.pose,
      desde: 1,
      sombraR: 6,
      obj: function (ob) {
        lomas(ob);
        via.pintura(ob, TOW);
        via.defensa(ob, TOW, 0, 120);
        chamizos(ob, TOW, 'a', -10, 130, 190);
        piedras(ob, TOW, 'a', -10, 130, 120, 0x9A6A48, 1.2);
      },
      cam: cam4([xc, yc + 0.75, 92.8], [TOW.R(86) - 0.6, TOW.ALTO(TOW.R(86) - 0.6, 86) + 1.45, 86], [xc - 0.3, yc + 0.85, 93.2], [TOW.R(87) - 0.6, TOW.ALTO(TOW.R(87) - 0.6, 87) + 1.45, 87], [48, 46])
    }));
  })();
  // el control
  (function () {
    var S = via.corre(SIE, {
        z: 96,
        d: -1.0,
        v: 2.9,
        f: 1.42
      }),
      SG = null,
      zc = 103,
      xt = SIE.R(zc) - 5.9;
    plano(55.60, 57.15, 'control de darwin', tran(SIE, {
      z: 102,
      L: {
        largo: [-24, 40],
        paso: 0.5
      },
      luz: TARDE,
      figs: [{
        pose: S.pose,
        ropa: NUCA,
        cara: CONC
      }, {
        modelo: Object.assign({}, OT[0], {
          manoL: 'abierta',
          manoR: 'abierta'
        }),
        lejos: true,
        cara: FEL,
        pose: function (u) {
          var o = [xt + 1.55, SIE.ALTO(xt + 1.55, zc + 1.2), zc + 1.2],
            p = C.parado(u, {
              p: o,
              rumbo: 110,
              ancho: 0.15,
              suelo: SIE.ALTO
            });
          return C.festeja(p, u, 1, {
            vel: 8
          });
        }
      }],
      desde: 0.8,
      sombraR: 6,
      obj: function (ob, u, t) {
        SG = SG || sig('dar', 'DARWIN', 'PUNTO DE CONTROL', {
          w: 2.4,
          h: 1.0,
          fondo: '#14110F'
        });
        lomas(ob);
        via.pintura(ob, SIE);
        chamizos(ob, SIE, 'a', 30, 230, 240);
        G.toldo(ob, 'to', [xt, SIE.ALTO(xt, zc), zc], 90, {
          color: AM
        });
        C.ponSenal(ob, 'cd', SG, [xt + 1.0, SIE.ALTO(xt + 1, zc + 3.4), zc + 3.6], 152);
        [96, 99, 102, 105, 108].forEach(function (z, i) {
          var x = SIE.R(z) - 3.05;
          G.cono(ob, 'co' + i, [x, SIE.ALTO(x, z), z]);
        });
      },
      cam: cam4([SIE.R(110) + 1.6, SIE.ALTO(SIE.R(110) + 1.6, 110) + 1.25, 111.5], [SIE.R(103) - 2.0, 2.6, 102], [SIE.R(110) + 1.3, SIE.ALTO(SIE.R(110) + 1.3, 110) + 1.35, 111.0], [SIE.R(103) - 1.9, 2.6, 103], [58, 57], {
        r: [-2, 0]
      })
    }));
  })();
  // el pueblo, con la sierra detras
  (function () {
    var S = via.corre(SIE, {
        z: 150,
        d: -1.0,
        v: 2.8,
        f: 1.40
      }),
      SG = null;
    plano(57.15, 59.05, 'lone pine', tran(SIE, {
      z: 162,
      L: {
        largo: [-24, 60],
        paso: 0.5
      },
      luz: luz(TARDE, [-0.66, 0.44, -0.60]),
      ropa: NUCA,
      cara: SERIO,
      pose: S.pose,
      desde: 1,
      sombraR: 6,
      obj: function (ob) {
        SG = SG || sig('lon', 'LONE PINE', 'CALIFORNIA', {
          w: 2.5,
          h: 1.05
        });
        granito(ob);
        via.pintura(ob, SIE);
        SIE.pon(ob, 'pue', function () {
          var m = new C.Malla(),
            col = [0xD9A66A, 0xB9503E, 0xEDE4D2, 0x7FA59A, 0xC98A5E, 0xE8C27A];
          for (var i = 0; i < 14; i++) {
            var s = i % 2 ? 1 : -1,
              z = 158 + Math.floor(i / 2) * 9.2,
              x = SIE.R(z) + s * 12.2,
              y = SIE.ALTO(x, z) - 0.05,
              w = 7.6,
              h = 3.7 + 1.5 * azar(i * 3.1),
              c = C.colorL(col[(i * 5 + (s > 0 ? 2 : 0)) % 6]),
              f = s * -4;
            m.viga([x, y + h / 2, z - w / 2], [x, y + h / 2, z + w / 2], 4, h / 2, c, 0, [0, 1, 0]);
            m.viga([x + f * 1.01, y + h + 0.28, z - w / 2], [x + f * 1.01, y + h + 0.28, z + w / 2], 0.12, 0.55, C.tonoL(col[(i * 5 + (s > 0 ? 2 : 0)) % 6], 0.86), 0, [0, 1, 0]);
            m.viga([x + f * 1.18, y + 2.75, z - w / 2], [x + f * 1.18, y + 2.75, z + w / 2], 0.85, 0.06, C.colorL(0x6B4A30), 0, [0, 1, 0]);
            [-w / 2 + 0.3, 0, w / 2 - 0.3].forEach(function (d) {
              m.viga([x + f * 1.36, y, z + d], [x + f * 1.36, y + 2.72, z + d], 0.07, 0.07, C.colorL(0x7A5638), 0, [0, 0, 1]);
            });
            [-2.2, 2.2].forEach(function (d) {
              m.viga([x + f * 1.005, y + 1.45, z + d - 0.95], [x + f * 1.005, y + 1.45, z + d + 0.95], 0.03, 0.72, C.colorL(0x2C3A44), 12, [0, 1, 0]);
            });
            m.viga([x + f * 1.005, y + 1.1, z - 0.5], [x + f * 1.005, y + 1.1, z + 0.5], 0.04, 1.1, C.colorL(0x5A3A24), 0, [0, 1, 0]);
          }
          return m.geo();
        }, {
          linea: 0.0013
        });
        chamizos(ob, SIE, 'a', 30, 230, 0);
        hito(ob, 'cl', SIE, 161.5, 1, 188, SG, 0.9);
      },
      cam: con(S, [2.0, 1.15, -5.6], [0.6, 2.75, 5], [1.5, 1.45, -6.6], [0.7, 3.3, 5], [58, 54])
    }));
  })();
  // puro calor: el agua no alcanza
  (function () {
    var o0 = [VAL.R(300) - 1.0, VAL.ALTO(VAL.R(300) - 1.0, 300), 300],
      SR = 20,
      hh = null;
    plano(59.05, 62.05, 'puro calor', tran(VAL, {
      z: 300,
      L: {
        largo: [-60, 14],
        paso: 0.5,
        espejo: 1
      },
      luz: luz(SOLAZO, [-0.50, 0.72, 0.30], {
        solK: 2.3
      }),
      modelo: de({
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      ropa: {
        nuca: true,
        color: BL,
        viento: [0.6, 0, -0.3]
      },
      sudor: 1,
      figs: null,
      cara: function (t) {
        return {
          boca: 'abierta',
          abre: 0.30 + 0.12 * Math.sin(t * 4.5),
          cejas: 0.7,
          parpado: 0.62
        };
      },
      pose: function (u) {
        var p = C.parado(u, {
            p: o0,
            rumbo: 8,
            ancho: 0.17,
            suelo: VAL.ALTO
          }),
          s = C.sitio(o0, 8),
          e = suave(0.35, 1.0, u) * suave(3.4, 2.6, u),
          w = 0.05 * Math.sin(u * 3.2);
        p.torax[0] += 5;
        p.cuello[0] += 4;
        p.cabeza[0] += lerp(6, -8, suave(1.4, 2.2, u));
        C.lleva(p, 'R', s.w(lerp(-0.27, -0.10 + w, e), lerp(0.99, 1.600, e), lerp(0.05, 0.215, e)), 1, {
          polo: s.d(-1, -0.55, 0.15),
          dedos: norma(add(mul(s.d(-0.05, -0.95, 0.30), 1 - e), mul(s.d(0.85, 0.52, -0.05), e))),
          pulgar: norma(add(mul(s.d(0.6, 0, 1), 1 - e), mul(s.d(0.1, 0.85, 0.3), e)))
        });
        C.lleva(p, 'L', s.w(0.235, 1.030, 0.07), 1, {
          polo: s.d(1, 0.05, -0.55),
          dedos: s.d(-0.75, -0.35, 0.55),
          pulgar: s.d(-0.2, 0.2, -1)
        });
        return p;
      },
      obj: function (ob) {
        lomas(ob);
        via.pintura(ob, VAL);
        chamizos(ob, VAL, 'st', 230, 380, 120, 3);
      },
      polvo: function (e, u, t, F) {
        sudor(e, u, F[0], 22, 1.2);
        C.brisa(e, u, [o0[0], o0[2] - 4], VAL.ALTO, {
          n: 26,
          radio: 8,
          alfa: 0.07
        });
      },
      reve: function () {
        return {
          calor: 1.5,
          calorY: 0.40
        };
      },
      cam: cam4(add(o0, [0.62, 1.12, 3.1]), add(o0, [0, 1.44, 0]), add(o0, [0.30, 1.30, 2.25]), add(o0, [0, 1.50, 0]), [44, 41], {
        r: [-3, 1]
      })
    }));
  })();
  // los 196
  (function () {
    var S = via.corre(SIE, {
      z: 190,
      d: -1.0,
      v: 2.5,
      f: 1.34
    });
    plano(62.05, 65.20, '196 kilometros', tran(SIE, {
      z: 198,
      L: {
        largo: [-34, 34],
        ancho: [-30, 40],
        paso: 0.5
      },
      luz: luz(ATARD, [-0.30, 0.22, -0.90]),
      ropa: NUCA,
      sudor: 1,
      cara: DURO,
      pose: S.pose,
      desde: 1,
      sombraR: 4,
      obj: function (ob) {
        granito(ob);
        via.pintura(ob, SIE);
        chamizos(ob, SIE, 'a', 30, 230, 240);
        via.postes(ob, SIE, 150, 250, 9);
        via.cerca(ob, SIE, -1, 4.6, 150, 240);
      },
      polvo: function (e, u) {
        C.polvoPisadas(e, S.A, u, {
          k: 0.4
        });
      },
      cam: con(S, [4.6, 0.85, -0.9], [0, 1.42, 0.5], [4.1, 0.95, 1.1], [0, 1.44, 0.3], [44, 42])
    }));
  })();
  // las piernas que ya no dan
  (function () {
    var o0 = [SIE.R(214) - 1.2, SIE.ALTO(SIE.R(214) - 1.2, 214), 214];
    plano(65.20, 67.80, 'las piernas', tran(SIE, {
      z: 214,
      L: {
        largo: [-30, 10],
        paso: 0.3
      },
      luz: luz(ATARD, [-0.55, 0.30, 0.60]),
      modelo: de({
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      sudor: 1,
      cara: DURO,
      pose: function (u) {
        var p = rendido(u, SIE, o0, 6),
          tb = 0.007 * Math.sin(u * 46) * (0.5 + 0.5 * Math.sin(u * 3));
        p.o = add(p.o, [tb, -0.35 * Math.abs(tb), 0]);
        return p;
      },
      obj: function (ob) {
        lomas(ob);
        via.pintura(ob, SIE);
        chamizos(ob, SIE, 'a', 30, 230, 240);
      },
      polvo: function (e, u, t, F) {
        sudor(e, u, F[0], 26, 1.2);
        C.brisa(e, u, [o0[0], o0[2] - 2], SIE.ALTO, {
          n: 20,
          radio: 5,
          alfa: 0.06
        });
      },
      cam: cam4(add(o0, [0.95, 0.46, 3.0]), add(o0, [0.02, 1.04, 0]), add(o0, [0.62, 0.62, 3.2]), add(o0, [0.03, 1.24, 0.05]), [46, 47], {
        r: [4, 0]
      })
    }));
  })();

  /* ============================================================
     7 · ETAPA 4: EL REMATE
     ============================================================ */
  (function () {
    var o0 = [SIE.R(232) - 1.2, SIE.ALTO(SIE.R(232) - 1.2, 232), 232];
    plano(67.80, 69.75, 'el remate', tran(SIE, {
      z: 238,
      L: {
        largo: [-20, 70],
        ancho: [-34, 34],
        paso: 0.7
      },
      luz: luz(ALBA, [-0.62, 0.30, -0.72], {
        dens: 0.0009,
        niebla: 0xE6CDB8
      }),
      ropa: {
        nuca: true,
        color: BL,
        viento: [0.9, 0, -0.2]
      },
      modelo: de({
        manoL: 'puno',
        manoR: 'puno'
      }),
      cara: SERIO,
      pose: function (u) {
        var p = C.parado(u, {
          p: o0,
          rumbo: -12,
          ancho: 0.17,
          suelo: SIE.ALTO
        });
        p.cabeza[0] -= 17 * suave(0.2, 0.9, u);
        p.cuello[0] -= 6 * suave(0.2, 0.9, u);
        return p;
      },
      obj: function (ob) {
        granito(ob);
        via.pintura(ob, SIE);
        chamizos(ob, SIE, 'r', 225, 330, 160, 2);
      },
      cam: cam4(add(o0, [0.75, 1.35, -2.5]), add(o0, [0.30, 1.90, 2]), add(o0, [0.62, 1.15, -2.9]), add(o0, [0.34, 2.45, 2]), [58, 54], {
        r: [-2, 1]
      })
    }));
  })();
  (function () {
    var S = via.corre(POR, {
        z: 6,
        d: -0.8,
        v: 2.7,
        f: 1.42
      }),
      SG = null;
    plano(69.75, 72.60, 'media maraton', tran(POR, {
      z: 14,
      L: {
        largo: [-24, 34],
        paso: 0.45
      },
      luz: luz(TARDE, [-0.60, 0.42, 0.52]),
      ropa: NUCA,
      sudor: 1,
      cara: CONC,
      pose: S.pose,
      desde: 1,
      sombraR: 4.5,
      obj: function (ob) {
        SG = SG || C.senal('bwpor', [['WHITNEY PORTAL', 0.36, '#FFFFFF', '', 0.36], ['21 KM', 0.30, '#FFC800', '', 0.74]], 2.7, 1.1, {
          fondo: '#0E7A4B',
          y: 1.3
        });
        granito(ob);
        via.pintura(ob, POR);
        via.defensa(ob, POR, -10, 110);
        piedras(ob, POR, 'a', -20, 130, 130, 0xB8AFA2, 1.5);
        chamizos(ob, POR, 'a', -20, 60, 120);
        pinos(ob, POR, 'a', 10, 150, 110);
        hito(ob, 'cp', POR, 9.2, 1, 12, SG, 1.3);
      },
      cam: con(S, [-1.6, 0.75, 5.0], [0.45, 1.62, 0], [-0.9, 0.95, 3.9], [0.22, 1.52, 0], [50, 46], {
        r: [3, -1]
      })
    }));
  })();
  (function () {
    var S = via.corre(POR, {
        z: 44,
        d: -0.8,
        v: 2.4,
        f: 1.38
      }),
      S2 = via.corre(POR, {
        z: 60,
        d: -1.2,
        v: 2.2,
        f: 1.36
      });
    plano(72.60, 74.60, 'las curvas', tran(POR, {
      z: 60,
      L: {
        largo: [-40, 80],
        ancho: [-55, 55],
        paso: 0.8
      },
      luz: luz(TARDE, [-0.62, 0.40, -0.58]),
      sombraR: 10,
      figs: [{
        pose: S.pose,
        ropa: NUCA,
        cara: CONC
      }, {
        pose: S2.pose,
        modelo: OT[2],
        lejos: true
      }],
      desde: 1,
      obj: function (ob) {
        granito(ob);
        via.pintura(ob, POR);
        via.defensa(ob, POR, -10, 110);
        piedras(ob, POR, 'a', -20, 130, 130, 0xB8AFA2, 1.5);
        pinos(ob, POR, 'a', 10, 150, 110);
      },
      cam: con(S, [-3.2, 2.6, -6.4], [0.5, 2.9, 5], [-4.4, 4.6, -8.2], [0.8, 4.0, 7], [58, 57], {
        r: [3, 0]
      })
    }));
    var Q = via.corre(POR, {
      z: 84,
      d: -0.8,
      v: 1.7,
      f: 1.02,
      paso: C.CAMINA,
      mas: {
        incl: 13,
        brazo: 26
      }
    });
    plano(74.60, 76.25, 'la ultima subida', tran(POR, {
      z: 88,
      L: {
        largo: [-30, 16],
        paso: 0.35
      },
      luz: luz(ATARD, [-0.62, 0.30, 0.48]),
      ropa: NUCA,
      sudor: 1,
      cara: DURO,
      pose: Q.pose,
      desde: 1,
      obj: function (ob) {
        via.sierra(ob, 'bwA', MTS, 230, 34, {
          fr: 13
        });
        via.pintura(ob, POR);
        via.defensa(ob, POR, -10, 110);
        piedras(ob, POR, 'a', -20, 130, 130, 0xB8AFA2, 1.5);
        pinos(ob, POR, 'a', 10, 150, 110);
      },
      polvo: function (e, u, t, F) {
        sudor(e, u, F[0], 16);
      },
      cam: con(Q, [0.9, 0.45, 3.4], [0, 1.24, 0], [0.5, 0.6, 2.8], [0, 1.30, 0], [48, 45], {
        r: [-6, -3]
      })
    }));
  })();
  // la meta
  var ZM = 124;
  function meta(ob, t, cinta) {
    granito(ob);
    via.pintura(ob, POR);
    piedras(ob, POR, 'a', -20, 130, 130, 0xB8AFA2, 1.5);
    pinos(ob, POR, 'a', 10, 150, 110);
    pinos(ob, POR, 'm', 128, 190, 60);
    var x = POR.R(ZM),
      y = POR.ALTO(x, ZM);
    G.arcoInfla(ob, 'am', [x, y - 0.1, ZM], 180, 'META|WHITNEY PORTAL · 2.548 M', {
      w: 7.8,
      h: 5.2,
      r: 0.44,
      cw: 5.9,
      ch: 1.25
    });
    pon(ob, 'pum', function () {
      var L = [];
      for (var i = 0; i < 54; i++) {
        var s = i % 2 ? 1 : -1,
          z = ZM - 10 + 16 * azar(i * 4.9);
        L.push([POR.R(z) + s * (4.7 + 2.2 * azar(i * 2.7)), z, s > 0 ? -100 : 100, i]);
      }
      return C.publico(L, POR.ALTO, {
        sem: 9
      });
    }, null, L0);
  }
  (function () {
    var S = via.corre(POR, {
      z: ZM - 5.2,
      d: 0,
      v: 3.0,
      f: 1.42,
      retoca: function (p, u) {
        return C.festeja(p, u, suave(1.0, 1.6, u), {
          vel: 7
        });
      }
    });
    plano(76.25, 78.06, 'la meta', tran(POR, {
      z: ZM,
      L: {
        largo: [-20, 26],
        paso: 0.4
      },
      luz: luz(ATARD, [0.45, 0.34, 0.80]),
      ropa: NUCA,
      sudor: 1,
      cara: function (t) {
        return t < 76.6 ? DURO(t) : FEL(t);
      },
      pose: S.pose,
      desde: 0.6,
      sombraR: 5,
      obj: function (ob, u, t) {
        var x = POR.R(ZM),
          y = POR.ALTO(x, ZM);
        granito(ob);
        via.pintura(ob, POR);
        pinos(ob, POR, 'a', 10, 150, 110);
        piedras(ob, POR, 'a', -20, 130, 130, 0xB8AFA2, 1.5);
        G.arcoInfla(ob, 'am', [x, y - 0.1, ZM], 0, 'META|WHITNEY PORTAL · 2.548 M', {
          w: 7.8,
          h: 5.2,
          r: 0.44,
          cw: 5.9,
          ch: 1.25
        });
        pon(ob, 'pum', function () {
          var L = [];
          for (var i = 0; i < 54; i++) {
            var s = i % 2 ? 1 : -1,
              z = ZM - 12 + 16 * azar(i * 4.9);
            L.push([POR.R(z) + s * (4.7 + 2.2 * azar(i * 2.7)), z, s > 0 ? -70 : 70, i]);
          }
          return C.publico(L, POR.ALTO, {
            sem: 9
          });
        }, null, L0);
      },
      polvo: function (e, u, t) {
        C.papelitos(e, t - 76.75, [POR.R(ZM), POR.ALTO(POR.R(ZM), ZM), ZM + 0.5], {
          n: 260,
          radio: 4.5,
          alto: 6
        });
      },
      cam: function (q, t, u) {
        var x = POR.R(ZM + 7),
          y = POR.ALTO(x, ZM + 7),
          s = S.o(u);
        return {
          p: add([x + lerp(0.9, 0.3, q), y + lerp(1.0, 1.25, q), ZM + 6.0], C.mano(t, 0.025, 3)),
          m: [lerp(s[0], POR.R(ZM), 0.2), s[1] + lerp(2.35, 1.75, q), s[2]],
          fov: lerp(56, 50, q),
          libre: true,
          ap: 0.003,
          rola: lerp(-3, 1, q)
        };
      }
    }));
  })();

  /* ============================================================
     8 · LAS TRES CADENAS
     ============================================================ */
  mapa(78.06, 81.40, 'tres cadenas', {
    obj: function (ob, t) {
      RU.trazo(ob, 'tr', 0, 217, AM, 0.045);
      [[95, 78.95], [145, 79.45], [217, 79.95]].forEach(function (q, i) {
        RU.alfiler(ob, 'p' + i, RU.en(q[0]), RO, t, q[1], 1.55);
      });
    },
    cam: function (q, t) {
      var e = suave(-0.03, 1.03, q),
        m = C.mano(t, 0.02, 6);
      return {
        p: [lerp(1.6, -2.7, e) + m[0], lerp(2.6, 5.0, e) + m[1], lerp(-9.5, -14.8, e)],
        m: [lerp(0.4, -2.7, e), lerp(1.9, 2.35, e), 0],
        fov: lerp(52, 56, e),
        ap: 0.003,
        rola: lerp(-4, 0, e),
        libre: true
      };
    }
  });
  G.hebillaBw = function (ob, id, M) {
    pon(ob, id, function () {
      var T = global.THREE;
      return C.juntar([{
        geo: new T.CylinderGeometry(0.062, 0.066, 0.012, 48),
        color: 0xE8B62A,
        tipo: 3,
        r: [90, 0, 0],
        s: [1.42, 1, 1]
      }, {
        geo: new T.TorusGeometry(0.060, 0.0055, 12, 60),
        color: 0xFFD75A,
        tipo: 3,
        p: [0, 0, 0.007],
        s: [1.42, 1, 1]
      }, {
        geo: new T.ConeGeometry(0.030, 0.040, 4),
        color: 0x7A4E1E,
        tipo: 3,
        p: [-0.018, 0.0, 0.009],
        s: [1, 1, 0.25]
      }, {
        geo: new T.ConeGeometry(0.024, 0.030, 4),
        color: 0x9A6A2A,
        tipo: 3,
        p: [0.018, -0.005, 0.011],
        s: [1, 1, 0.25]
      }]);
    }, M, {
      g: 'hebbw',
      linea: 0.0009
    });
  };
  (function () {
    var x0 = POR.R(ZM - 1.6),
      o0 = [x0, POR.ALTO(x0, ZM - 1.6), ZM - 1.6];
    plano(81.40, 83.49, 'una locura completa', tran(POR, {
      z: ZM,
      L: {
        largo: [-24, 30],
        paso: 0.4
      },
      luz: luz(ATARD, [-0.62, 0.34, -0.60], {
        dens: 0.0010,
        solK: 1.55
      }),
      ropa: {
        nuca: true,
        color: BL,
        viento: [0.8, 0, 0.4]
      },
      modelo: de({
        manoR: 'agarra',
        manoL: 'senala'
      }),
      sudor: 1,
      cara: FEL,
      pose: function (u) {
        var p = C.parado(u, {
            p: o0,
            rumbo: 180,
            ancho: 0.17,
            suelo: POR.ALTO
          }),
          s = C.sitio(o0, 180),
          e = suave(0.1, 0.6, u);
        C.lleva(p, 'R', s.w(lerp(-0.30, -0.34, e), lerp(1.12, 1.90, e) + 0.02 * Math.sin(u * 7) * e, lerp(0.26, 0.20, e)), 1, {
          polo: s.d(-1, -0.5, 0.1),
          dedos: s.d(0.12, 0.96, 0.22),
          pulgar: s.d(0.95, 0.1, 0.25)
        });
        C.lleva(p, 'L', s.w(0.235, 1.035, 0.075), 1, {
          polo: s.d(1, 0.05, -0.55),
          dedos: s.d(-0.75, -0.35, 0.55),
          pulgar: s.d(-0.2, 0.2, -1)
        });
        p.cabeza[1] -= 7;
        return C.loco(p, u, suave(0.35, 0.85, u), {
          S: 'L'
        });
      },
      obj: function (ob, u, t, F) {
        meta(ob, t);
        var s = C.sitio(o0, 180),
          e = suave(0.1, 0.6, u),
          w = s.w(lerp(-0.30, -0.34, e) + 0.01, lerp(1.12, 1.90, e) + 0.02 * Math.sin(u * 7) * e + 0.115, lerp(0.26, 0.20, e) + 0.045);
        G.hebillaBw(ob, 'heb', C.Me(w, s.d(1, 0, 0), [0, 1, 0], s.d(0, 0, 1)));
      },
      polvo: function (e, u) {
        C.papelitos(e, u + 0.8, add(o0, [0, 0, 0.8]), {
          n: 220,
          radio: 4.5,
          alto: 6
        });
      },
      cam: cam4(add(o0, [0.75, 1.25, -3.3]), add(o0, [0.0, 1.66, 0]), add(o0, [0.45, 1.30, -2.75]), add(o0, [0.03, 1.64, 0]), [47, 45], {
        r: [2, -1]
      })
    }));
  })();

  /* ============================================================
     9 · LA PREGUNTA
     ============================================================ */
  function pregunta(a, b, n, q) {
    var x0 = POR.R(ZM - 1.6),
      o0 = [x0, POR.ALTO(x0, ZM - 1.6), ZM - 1.6];
    plano(a, b, n, tran(POR, {
      z: ZM,
      L: {
        largo: [-24, 30],
        paso: 0.4
      },
      luz: luz(ATARD, [-0.62, 0.34, -0.60], {
        dens: 0.0010,
        solK: 1.55
      }),
      modelo: de({
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      ropa: {
        nuca: true,
        color: BL,
        viento: [0.8, 0, 0.4]
      },
      cara: function (t) {
        return k.boca(t, q.cara || {
          cejas: 0.15
        });
      },
      pose: function (u) {
        var T = a + u,
          p = C.parado(T, {
            p: o0,
            rumbo: 186,
            ancho: 0.15,
            suelo: POR.ALTO
          });
        return C.gesto(p, T, voz(T), q.g || 'explica', 186, {
          gira: 2
        });
      },
      obj: function (ob, u, t) {
        meta(ob, t);
      },
      cam: cam4(add(o0, q.c[0]), add(o0, q.c[1]), add(o0, q.c[2]), add(o0, q.c[3]), q.f, {
        r: q.r,
        mano: 0.012
      })
    }));
  }
  pregunta(83.49, 87.12, 'estas tan loco', {
    c: [[0.50, 1.46, -2.85], [0.05, 1.42, 0], [0.30, 1.52, -2.15], [0.03, 1.48, 0]],
    f: [46, 43],
    r: [-2, 1]
  });
  pregunta(87.12, 88.71, 'te leo', {
    g: 'mano',
    cara: {
      cejas: 0.05,
      feliz: true
    },
    c: [[-0.45, 1.56, -1.95], [0, 1.50, 0], [-0.32, 1.58, -1.65], [0, 1.53, 0]],
    f: 42,
    r: [1, 0]
  });

  /* ---------------- los rotulos y el sonido ---------------- */
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Badwater 135 (cine 3D)',
    etapasDe: 4,
    etapaPre: 'ETAPA ',
    paso: 'pasto',
    accion: 1.91,
    escenas: [{
      nombre: 'gancho',
      dur: 6.47,
      vo: 'Si pensabas que correr una maratón era una locura, entonces tienes que conocer la Badwater 135.'
    }, {
      nombre: 'que es',
      dur: 7.88,
      vo: 'Es una ultramaratón de asfalto de 217 kilómetros sin paradas en California, Estados Unidos.'
    }, {
      nombre: 'la ruta',
      dur: 12.65,
      vo: 'Arranca desde bajo el nivel del mar en Badwater Basin, el Valle de la Muerte, hasta Whitney Portal en el Monte Whitney, a más de 2.548 metros sobre el nivel del mar.'
    }, {
      nombre: 'etapa 1',
      dur: 11.20,
      vo: 'Etapa 1. Salida nocturna. Arrancas menos 86 metros sobre el nivel del mar. Es de noche en el Valle de la Muerte en pleno verano para ganarle horas al asfalto.'
    }, {
      nombre: 'etapa 2',
      dur: 12.00,
      vo: 'Etapa 2, primer bloque. Pasas por Furnace Creek, luego llegas a Stovepipe Wells y empieza el ascenso al paso de Towne. Luego vuelves a bajar hacia el valle de Panamint.'
    }, {
      nombre: 'etapa 3',
      dur: 17.60,
      vo: 'Etapa 3. El desgaste acumulado. Pasan las horas y vuelves a subir y pasas por el control de Darwin y llegas al pueblo de Lone Pine. Aquí son puras horas de calor y subidas hasta rozar los 196 kilómetros con las piernas totalmente desgastadas.'
    }, {
      nombre: 'etapa 4',
      dur: 10.26,
      vo: 'Etapa cuatro, el remate. Aquí ya te falta una media maratón, pero subiendo a más de 1.500 metros hasta la meta en Whitney Portal.'
    }, {
      nombre: 'tres cadenas',
      dur: 5.43,
      vo: 'En total subiste tres cadenas montañosas. Una completa locura.'
    }, {
      nombre: 'pregunta',
      dur: 5.22,
      vo: 'Y tú, ¿estás tan loco para hacer una Badwater 135? Te leo en los comentarios.'
    }],
    etapas: [[27.05, 29.2, 1, 'SALIDA NOCTURNA', 64], [38.25, 40.35, 2, 'PRIMER BLOQUE', 66], [50.25, 53.2, 3, 'EL DESGASTE', 70], [67.85, 69.7, 4, 'EL REMATE', 70]],
    rotulos: [[0.05, 1.62, '¿UNA *MARATÓN*?', 1.2], [1.78, 3.52, 'UNA *LOCURA*', 1.3], [4.30, 6.40, 'BADWATER *135*', 1.25], [7.88, 8.66, '*ASFALTO*', 1.35], [10.95, 12.05, 'SIN *PARADAS*', 1.2], [12.2, 14.28, '*CALIFORNIA*, EE. UU.', 1.0], [15.2, 17.38, 'BAJO EL *MAR*', 1.2], [17.53, 19.78, 'VALLE DE LA *MUERTE*', 1.0], [21.2, 24.28, 'HASTA *WHITNEY PORTAL*', 0.95], [29.33, 32.82, 'BAJO EL *NIVEL DEL MAR*', 0.9], [32.98, 36.07, 'PLENO *VERANO*', 1.2], [36.23, 38.12, 'GANARLE *HORAS*', 1.15], [40.5, 41.47, '*FURNACE CREEK*', 1.05], [41.7, 43.88, '*STOVEPIPE WELLS*', 0.95], [44.05, 47.07, 'PASO DE *TOWNE*', 1.1], [47.25, 50.12, 'VALLE DE *PANAMINT*', 0.95], [53.43, 55.52, 'PASAN LAS *HORAS*', 1.05], [55.68, 57.07, '*DARWIN*', 1.35], [57.25, 58.97, '*LONE PINE*', 1.3], [59.15, 61.97, 'PURO *CALOR*', 1.25], [65.3, 67.72, 'PIERNAS *DESGASTADAS*', 0.95], [69.85, 72.52, 'MEDIA *MARATÓN*', 1.15], [72.7, 74.52, 'PERO *SUBIENDO*', 1.1], [76.35, 78.0, 'LA *META*', 1.35], [78.6, 81.3, '*TRES* CADENAS', 1.25], [81.5, 83.4, 'UNA *LOCURA*', 1.3], [83.6, 87.0, '¿ESTÁS TAN *LOCO*?', 1.1]],
    fichas: [[43.95, 47.07, '+1.510 M EN 27 KM', 'rojo'], [59.35, 61.97, 'HASTA 54 °C EN EL VALLE', 'rojo'], [81.6, 83.4, 'LÍMITE EN 2027: 45 HORAS', 'amarillo']],
    contadores: [{
      de: 0,
      a: 217,
      unidad: 'KM',
      dec: 0,
      cuando: 8.80,
      corre: [8.85, 10.7],
      hasta: 12.05,
      y: 1240,
      px: 190
    }, {
      de: -86,
      a: 2548,
      unidad: 'M',
      dec: 0,
      cuando: 24.45,
      corre: [24.5, 25.9],
      hasta: 26.92,
      y: 1240,
      px: 180
    }, {
      de: 150,
      a: 196,
      unidad: 'KM',
      dec: 0,
      cuando: 62.15,
      corre: [62.2, 64.4],
      hasta: 65.12,
      y: 1240,
      px: 190
    }, {
      de: 1500,
      a: 2548,
      unidad: 'M',
      dec: 0,
      cuando: 74.65,
      corre: [74.65, 76.0],
      hasta: 76.2,
      y: 1240,
      px: 180
    }],
    claves: {
      'maratón': 'amarillo',
      locura: 'rojo',
      badwater: 'amarillo',
      '135': 'amarillo',
      'ultramaratón': 'amarillo',
      asfalto: 'amarillo',
      '217': 'rojo',
      paradas: 'rojo',
      california: 'amarillo',
      bajo: 'rojo',
      mar: 'amarillo',
      muerte: 'rojo',
      whitney: 'amarillo',
      '2.548': 'amarillo',
      nocturna: 'amarillo',
      '86': 'rojo',
      noche: 'amarillo',
      verano: 'rojo',
      horas: 'amarillo',
      furnace: 'amarillo',
      stovepipe: 'amarillo',
      ascenso: 'rojo',
      towne: 'amarillo',
      bajar: 'verde',
      panamint: 'amarillo',
      desgaste: 'rojo',
      subir: 'rojo',
      darwin: 'amarillo',
      lone: 'amarillo',
      pine: 'amarillo',
      calor: 'rojo',
      '196': 'rojo',
      piernas: 'rojo',
      desgastadas: 'rojo',
      remate: 'rojo',
      media: 'amarillo',
      '1.500': 'rojo',
      meta: 'verde',
      tres: 'amarillo',
      cadenas: 'amarillo',
      loco: 'rojo',
      comentarios: 'amarillo'
    },
    suena: [['whoosh', 0.02, 0.4], ['viento', 0.1, 0.18], ['jadeo', 0.5, 0.2], ['whoosh', 1.66, 0.42], ['jadeo', 1.9, 0.3], ['whoosh', 3.56, 0.42], ['viento', 3.8, 0.22], ['whoosh', 6.43, 0.4], ['whoosh', 8.68, 0.38], ['acelera', 9.0, 0.10], ['ding', 10.75, 0.3], ['whoosh', 12.08, 0.36], ['whoosh', 14.31, 0.34], ['viento', 14.5, 0.18], ['whoosh', 17.41, 0.34], ['viento', 17.6, 0.2], ['whoosh', 19.81, 0.36], ['pop', 20.15, 0.5], ['acelera', 20.4, 0.10], ['pop', 23.55, 0.55], ['whoosh', 24.31, 0.38], ['ding', 25.95, 0.3], ['whoosh', 26.96, 0.38], ['publico', 27.1, 0.6], ['bocina', 27.3, 0.18], ['whoosh', 29.21, 0.36], ['jadeo', 30.2, 0.2], ['whoosh', 32.86, 0.32], ['viento', 33.0, 0.14], ['whoosh', 36.11, 0.36], ['jadeo', 36.5, 0.28], ['whoosh', 38.16, 0.36], ['whoosh', 41.51, 0.36], ['agua', 41.7, 0.35], ['monoplaza', 41.6, 0.04], ['agua', 42.8, 0.3], ['whoosh', 43.91, 0.38], ['viento', 44.1, 0.2], ['whoosh', 45.61, 0.36], ['jadeo', 45.8, 0.32], ['whoosh', 47.11, 0.38], ['viento', 47.3, 0.24], ['whoosh', 48.66, 0.38], ['whoosh', 50.16, 0.34], ['jadeo', 50.5, 0.38], ['jadeo', 52.0, 0.34], ['whoosh', 53.31, 0.36], ['viento', 53.6, 0.2], ['whoosh', 55.56, 0.36], ['publico', 55.7, 0.45], ['ding', 56.4, 0.25], ['whoosh', 57.11, 0.36], ['whoosh', 59.01, 0.34], ['jadeo', 59.4, 0.36], ['fuego', 59.2, 0.10], ['jadeo', 60.9, 0.32], ['whoosh', 62.01, 0.36], ['ding', 64.45, 0.3], ['whoosh', 65.16, 0.34], ['jadeo', 65.5, 0.36], ['golpe', 66.3, 0.3], ['whoosh', 67.76, 0.36], ['viento', 67.9, 0.24], ['whoosh', 69.71, 0.36], ['whoosh', 72.56, 0.38], ['viento', 72.7, 0.2], ['whoosh', 74.56, 0.36], ['jadeo', 74.8, 0.34], ['whoosh', 76.21, 0.4], ['publico', 76.3, 0.8], ['bien', 77.0, 0.3], ['whoosh', 78.02, 0.36], ['pop', 79.15, 0.55], ['pop', 79.65, 0.55], ['pop', 80.15, 0.6], ['whoosh', 81.36, 0.38], ['publico', 81.5, 0.6], ['ding', 81.95, 0.3], ['whoosh', 83.45, 0.32], ['pop', 87.14, 0.3]]
  });
  C.BADW = {
    VAL: VAL,
    SIE: SIE,
    lomas: lomas,
    chamizos: chamizos,
    granito: granito,
    tran: tran,
    SOLAZO: SOLAZO,
    ATARD: ATARD,
    TARDE: TARDE,
    ALBA: ALBA,
    NOCHE: NOCHE,
    NUCA: NUCA,
    sudor: sudor,
    luz: luz
  }; // lo que usan otros videos (goggins-3d.jsx)
})(window);
