/* GENERADO por compilar.js desde skysurf-3d.jsx — no editar a mano. */
/* ============================================================
   SKYSURF: SURFEAR EL CIELO (diciembre de 2026) — id: skysurf-3d
   En el estilo cine y con la voz de Victor. La tabla, los giros, el cielo y las piramides estan en cine-aire.jsx.
   Datos: 190 giros de helicoptero de Keith "Kebe" Snyder sobre Giza, el 8 de noviembre de 2022
   (guinnessworldrecords.com/world-records/73103-helicopter-skysurfing); fue deporte de los X Games en los años 90.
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
    cruz = ve.cruz,
    lerp = C.lerp,
    clamp = C.clamp,
    suave = C.suave,
    azar = C.azar,
    LUZ = C.LUZ,
    G = C.G,
    P = C.pieza,
    pon = P.pon,
    T3 = global.THREE,
    U = [0, 1, 0],
    L0 = {
      linea: 0,
      sombra: false
    },
    CERO = function () {
      return 0;
    };
  var AM = 0xFFC800,
    NE = 0x24262B,
    MA = 0x1F3A78,
    GR = 0xDDD9CE;
  var TS = {
    gorra: false,
    mono: MA,
    arnes: NE,
    casco: 'cielo',
    visera: true,
    altimetro: true,
    manoL: 'abierta',
    manoR: 'abierta',
    mochila: false,
    dorsal: false,
    polainas: false,
    botas: true,
    colores: {
      camiseta: AM,
      casco: AM,
      guantes: NE,
      franja: AM,
      cascoRaya: MA,
      bota: NE
    }
  };
  var CAM = {
    gorra: false,
    mono: NE,
    arnes: GR,
    asas: GR,
    casco: 'cielo',
    visera: true,
    camara: true,
    altimetro: true,
    manoL: 'abierta',
    manoR: 'abierta',
    mochila: false,
    dorsal: false,
    polainas: false,
    colores: {
      camiseta: GR,
      casco: GR,
      guantes: 0x33363D,
      franja: GR,
      cascoRaya: 0xE07A2B
    }
  };
  var REC = Object.assign({}, TS, {
    mono: NE,
    colores: {
      camiseta: 0x16A06A,
      casco: 0xF1ECDF,
      guantes: NE,
      franja: 0x16A06A,
      cascoRaya: 0x16A06A,
      bota: 0x33363D
    }
  });
  var k = C.kit('skysurf-3d', TS),
    Z = k.Z,
    TOR = k.TOR,
    plano = k.plano,
    voz = k.voz;
  function de(o) {
    return Object.assign({}, TOR, o);
  }
  var FEL = function (t) {
      return {
        boca: 'abierta',
        abre: 0.45 + 0.12 * Math.sin(t * 5),
        feliz: true,
        cejas: -0.1,
        alza: 0.35,
        parpado: C.parpado(t, 0.1)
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
    CONC = function (t) {
      return {
        boca: 'dientes',
        cejas: 0.7,
        parpado: 0.2 + 0.5 * C.parpado(t, 0.3)
      };
    },
    OH = function (t) {
      return {
        boca: 'o',
        cejas: -0.2,
        alza: 0.7,
        parpado: C.parpado(t, 0.1)
      };
    };

  /* ---------------- los lugares ---------------- */
  var VACIO = {
    alto: function () {
      return -2600;
    },
    centro: [0, 0],
    rumbo: 0,
    largo: [-20, 20],
    ancho: [-20, 20],
    paso: 10,
    lejos: 9000,
    arena: 0x9CB070,
    arena2: 0x7E9A58,
    suelo: 'pasto',
    propia: false
  };
  var EGIPTO = Object.assign({}, VACIO, {
    alto: function () {
      return -2400;
    },
    arena: 0xD9BC86,
    arena2: 0xC9A56C,
    suelo: undefined,
    ondas: 0,
    vuela: 0
  });
  LUZ.egipto = Object.assign({}, LUZ.alturaOro, {
    niebla: 0xE8CDA2,
    nieblaSol: 0xFFE0AC,
    dens: 0.00030,
    hor: 0xF0D6AC,
    reb: 0xE8CFA0,
    cielo: {
      alto: 0x3C74B8,
      medio: 0x9CBCD8,
      bajo: 0xF6DDB0,
      halo: 0xFFDC98,
      haloK: 1.3,
      nubes: 0,
      nube: 0xFFF0DC,
      tam: 1.8
    }
  });
  function cielo(ob, q, t) {
    var c = Object.assign({
        v: 26,
        y: -2100,
        nubes: -640,
        sem: 1
      }, q.ci || {}),
      s = c.v * (t - (c.t0 || 0));
    C.cieloAbierto(ob, Object.assign({}, c, {
      y: c.y + s,
      nubes: c.nubes + s,
      de: [0, -(c.pasa || 0) * (t - (c.t0 || 0))]
    }));
  }
  function giza(ob, q, t) {
    var g = q.gz || {};
    pon(ob, 'gizaS', function () {
      return C.piramides({
        suelo: true
      });
    }, C.Mt([g.x == null ? 150 : g.x, (g.y == null ? -560 : g.y) + (g.v || 0) * (t - (g.t0 || 0)), g.z == null ? -760 : g.z], g.ry || 0), L0);
  }
  // la ladera nevada
  function altoN(x, z) {
    return -0.34 * z + 0.5 * (C.fbm(x / 9 + 3, z / 13, 2) - 0.5) * 2.0;
  }
  var NIEVE = {
    alto: altoN,
    centro: [0, 14],
    rumbo: 0,
    largo: [-26, 52],
    ancho: [-20, 20],
    paso: 0.42,
    lejos: 900,
    arena: 0xEEF3FA,
    arena2: 0xD6E2F2,
    ondas: 0.05,
    vuela: 0,
    propia: false
  };
  LUZ.pista = Object.assign({}, LUZ.altura, {
    sol: [0.55, 0.42, 0.30],
    solK: 1.45,
    amb: 0x9CC0F0,
    ambK: 0.50,
    hor: 0xE6EEF8,
    niebla: 0xD6E4F4,
    dens: 0.0009
  });
  var S = {
    cielo: {
      luz: LUZ.altura,
      lugar: VACIO,
      obj: cielo
    },
    egipto: {
      luz: LUZ.egipto,
      lugar: EGIPTO,
      obj: giza
    },
    nieve: {
      luz: LUZ.pista,
      lugar: NIEVE,
      obj: function (ob) {
        pon(ob, 'nv-cord', function () {
          return C.cordillera({
            r0: 260,
            r1: 900,
            base: -330,
            alto: 190,
            sem: 5,
            nieve: 0.72,
            picos: [[-20, 620, 330, 260, 1.1], [35, 700, 300, 260], [170, 560, 420, 240, 1.2], [205, 640, 380, 260], [140, 620, 330, 240]]
          });
        }, null, L0);
        pon(ob, 'nv-pinos', function () {
          var L = [];
          for (var i = 0; i < 190; i++) {
            var l = i % 2 ? 1 : -1,
              x = l * (6.5 + 34 * Math.pow(azar(i * 3.1), 1.2)),
              z = lerp(-40, 120, azar(i * 5.7));
            L.push([x, z, lerp(3.4, 8.5, azar(i * 7.9)), i]);
          }
          return C.bosque(L, altoN, {
            lod: 1
          });
        }, null, {
          linea: 0.0010
        });
      }
    },
    pista: {
      luz: LUZ.dorada,
      lugar: {
        alto: CERO,
        centro: [0, 0],
        rumbo: 0,
        largo: [-16, 16],
        ancho: [-14, 14],
        paso: 0.4,
        lejos: 1400,
        suelo: 'pasto',
        arena: 0x86A24E,
        arena2: 0x6E8E40
      },
      obj: function (ob) {
        pon(ob, 'pi-sierra', function () {
          return C.montanas({
            dist: 900,
            alto: 90,
            sem: 8,
            desde: -180,
            hasta: 180,
            tonos: [0x7E9A8A, 0xA8BCA8],
            n: 360,
            hunde: 6
          });
        }, null, L0);
        pon(ob, 'pi-pasto', function () {
          return C.matas(5200, 9, -11, 11, -20, 7, CERO, {
            h: [0.05, 0.16],
            tonos: [0x7C9A44, 0x94AE54, 0x6A8A3A],
            abre: 0.10
          });
        }, null, L0);
      }
    },
    losa: {
      luz: LUZ.dorada,
      lugar: C.PISO0,
      obj: function (ob) {
        pon(ob, 'lo-piso', function () {
          var L = [P.caja(60, 0.04, 40, 0x9A9CA0, 0, [0, -0.022, -8])],
            i;
          for (i = -4; i <= 4; i++) L.push(P.caja(0.03, 0.004, 40, 0x7E8086, 0, [i * 5, 0.001, -8]));
          for (i = -3; i <= 2; i++) L.push(P.caja(60, 0.004, 0.03, 0x7E8086, 0, [0, 0.001, i * 5]));
          L.push(P.caja(0.16, 0.005, 30, AM, 0, [-5.2, 0.003, -10]));
          return C.juntar(L);
        }, null, {
          linea: 0
        });
        pon(ob, 'lo-lejos', function () {
          return C.juntar([P.caja(900, 0.02, 700, 0x86A24E, 0, [0, -0.06, -250])]);
        }, null, L0);
        pon(ob, 'lo-sierra', function () {
          return C.montanas({
            dist: 900,
            alto: 90,
            sem: 8,
            desde: -180,
            hasta: 180,
            tonos: [0x7E9A8A, 0xA8BCA8],
            n: 360,
            hunde: 6
          });
        }, null, L0);
        G.avionSalto(ob, 'av', C.Mt([2.9, 1.50, -6.6], -62), 0);
      }
    },
    duna: {
      luz: LUZ.egipto,
      lugar: {
        alto: function (x, z) {
          return z > -8 ? 0.10 * (C.fbm(x / 3 + 1, z / 3, 2) - 0.5) : -0.02 * (-z - 8);
        },
        centro: [0, -4],
        rumbo: 0,
        largo: [-24, 12],
        ancho: [-16, 16],
        paso: 0.34,
        lejos: 1500,
        arena: 0xD9BC86,
        arena2: 0xC9A56C,
        ondas: 0.6,
        vuela: 0.4
      },
      obj: function (ob) {
        pon(ob, 'giza', function () {
          return C.piramides({});
        }, C.Mt([60, -6, -430], 8), L0);
      }
    },
    sala: {
      luz: LUZ.casa,
      lugar: C.PISO0,
      obj: function (ob, q, t) {
        G.cuarto(ob, {
          id: 'sa',
          w: 7,
          d: 7,
          h: 3.0,
          muro: 0xD9A25E,
          zoca: 0x8E5A34,
          piso: 0x9A6A42,
          vent: false,
          apagado: true
        });
        teleVieja(ob, 'tv', C.Mt([0, 0, -2.55], 0), t);
        lampara(ob, [1.55, 0, -2.6]);
      }
    }
  };
  function toma(a, b, n, s, q) {
    var L = S[s];
    plano(a, b, n, s, Object.assign({
      luz: L.luz
    }, q, {
      lugar: L.lugar,
      sinSitio: true,
      sombraR: q.sombraR || 3.2,
      obj: function (ob, u, t, F, qq, ac) {
        L.obj(ob, q, t, u);
        if (q.obj) q.obj(ob, u, t, F, qq, ac);
      }
    }));
  }
  function orbita(o) {
    o = Object.assign({
      c: [0, 0, 0],
      a: [0, 40],
      d: [5, 4.4],
      y: [1, 1],
      fov: 48,
      rola: [0, 0],
      mano: 0.03
    }, o);
    return function (q, t) {
      var e = o.lin ? q : lerp(q, suave(0, 1, q), 0.6),
        a = lerp(o.a[0], o.a[1], e) * C.G2R,
        d = lerp(o.d[0], o.d[1], e),
        m = C.mano(t, o.mano, 3);
      return {
        p: add(add(o.c, [Math.sin(a) * d, lerp(o.y[0], o.y[1], e), Math.cos(a) * d]), m),
        m: add(o.c, o.m || [0, 0, 0]),
        fov: o.fov.length ? lerp(o.fov[0], o.fov[1], e) : o.fov,
        rola: lerp(o.rola[0], o.rola[1], e),
        foco: o.foco,
        libre: true,
        ap: o.ap == null ? 0.004 : o.ap
      };
    };
  }
  function aire(o) {
    return function (e, u) {
      C.vientoDe(e, u, (o || {}).c || [0, 0, 0], o || {});
    };
  }

  // alguien sobre la tabla: fn(u) -> la pose; guarda la ultima para no calcularla dos veces
  function surf(fn, cs) {
    var u0 = null,
      q = null;
    function en(u) {
      if (u !== u0) {
        q = fn(u);
        u0 = u;
      }
      return q;
    }
    return {
      en: en,
      pose: function (u) {
        return en(u);
      },
      tabla: function (ob, u, id) {
        G.tablaCielo(ob, id || 'tabla', en(u).M, cs);
      },
      puntas: function (u) {
        var e = fn(u).M.elements,
          v = function (s) {
            return [e[12] + s * 0.73 * e[0], e[13] + s * 0.73 * e[1], e[14] + s * 0.73 * e[2]];
          };
        return [v(1), v(-1)];
      }
    };
  }
  var CR = [0x16A06A, 0xF4F1EA, 0x24262B];
  // la base cuando va hacia una direccion: punta de la tabla hacia dir, con el canto echado
  function hacia(dir, arriba, echa) {
    var X = norma(dir),
      Y = norma(sub(arriba || U, mul(X, ve.dot(arriba || U, X)))),
      Z = cruz(X, Y);
    Y = C.giraV(Y, X, (echa || 0) * C.G2R);
    Z = C.giraV(Z, X, (echa || 0) * C.G2R);
    return {
      X: X,
      Y: Y,
      Z: Z
    };
  }
  function abiertos(s, a, b) {
    return [[0.70, 0.46 + a, 0.12], [-0.70, 0.46 + b, 0.12]];
  }

  /* ---------------- el avion ---------------- */
  var EA = 1.3;
  function mAv(p, ry, rz) {
    return new T3.Matrix4().multiplyMatrices(C.Mr(p || [0, 0, 0], 0, ry || 0, rz || 0), new T3.Matrix4().makeScale(EA, EA, EA));
  }
  var PX = 0.90 * EA,
    PY = -0.49 * EA,
    PZ = -1.30 * EA;
  // el salto del avion con la tabla puesta: J el segundo en que se tira
  function salto(J, o) {
    o = o || {};
    return function (u) {
      var w = Math.max(0, u - J),
        z = suave(-0.10, 0.42, u - J),
        c = suave(J - 0.5, J - 0.05, u) * (1 - suave(J, J + 0.16, u));
      return C.enTabla(u, {
        p: [PX - 0.16 + 2.5 * w, PY + 0.80 + 0.9 * w - 4.2 * w * w - 0.16 * c, PZ - 1.5 * w * w],
        gira: 90 - 26 * w + (o.gira || 0) * w * w,
        echa: -8 * suave(0, 0.4, w) - 16 * w,
        punta: 10 * Math.sin(Math.min(w * 3, 3.1)),
        agacha: 0.42 + 0.55 * c - 0.15 * suave(0, 0.5, w),
        frente: 1,
        gc: 10,
        viento: 0.4 + 0.8 * z,
        manos: [[0.62 + 0.08 * z, 0.36 + (0.10 + 0.10 * Math.sin(w * 7)) * z, 0.24 - 0.12 * z], [-0.62 - 0.08 * z, 0.36 + 0.26 * z, 0.24 - 0.12 * z]]
      });
    };
  }

  /* ============================================================
     1 · EL GANCHO
     ============================================================ */
  // cae del cielo dando la vuelta y pasa rozando la camara
  (function () {
    var R = surf(function (u) {
      var e = suave(-0.25, 1.05, u);
      return C.enTabla(u, {
        p: [lerp(0.7, -0.10, e), lerp(3.3, -0.05, e), lerp(-5.2, 0.4, e)],
        gira: lerp(-250, -52, e),
        cab: lerp(-300, 0, e),
        rumbo: 20,
        echa: 10 * e,
        agacha: lerp(0.7, 0.32, e),
        manos: abiertos(1, 0.12, 0.10)
      });
    });
    toma(0, 1.42, 'cae del cielo', 'cielo', {
      ci: {
        v: 0,
        manto: true,
        tierra: false,
        nubes: -190,
        fino: 100,
        pasa: 40,
        sem: 4
      },
      modelo: TOR,
      pose: R.pose,
      cara: FEL,
      obj: function (ob, u) {
        R.tabla(ob, u);
      },
      polvo: function (e, u) {
        C.vientoDe(e, u, [0, 0, 0], {
          n: 60,
          v: 36,
          dir: [0, 0.8, -0.6]
        });
        C.estela(e, u, R.puntas, {
          n: 26,
          alfa: 0.4,
          desde: -0.4
        });
      },
      cam: function (q, t) {
        return {
          p: add([0.55, lerp(-0.55, -0.15, q), 3.6], C.mano(t, 0.04, 1)),
          m: [0.05, lerp(0.9, -0.05, suave(0, 0.8, q)), 0],
          fov: 60,
          rola: lerp(-12, 4, q),
          libre: true,
          ap: 0.003
        };
      }
    });
  })();
  // el salto del avion con la tabla en los pies
  (function () {
    var R = surf(salto(0.42, {
      gira: -30
    }));
    toma(1.42, 2.95, 'saltar de un avion', 'cielo', {
      luz: LUZ.alturaPuerta,
      ci: {
        v: 0
      },
      sombraR: 4,
      modelo: TOR,
      pose: R.pose,
      cara: FEL,
      obj: function (ob, u, t) {
        G.avionSalto(ob, 'av', mAv([0, 0.4 * u * u, u * u]), t);
        R.tabla(ob, u);
      },
      polvo: function (e, u) {
        C.vientoDe(e, u, [PX + 1.4, 0, PZ], {
          dir: [0.03, 0.12, -1],
          v: 36,
          radio: 3,
          alto: 9,
          n: 50,
          jirones: 2
        });
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o,
          s = suave(0.3, 1.3, u);
        return {
          p: add([lerp(5.0, 7.0, s), lerp(-0.4, -0.9, s), PZ + lerp(1.6, 0.6, s)], C.mano(t, 0.04, 2)),
          m: mez([PX + 0.2, 0.35, PZ], o, s * 0.9),
          fov: lerp(48, 52, s),
          rola: lerp(4, -7, s),
          libre: true,
          ap: 0.002
        };
      }
    });
  })();
  // surfeando las nubes hacia la camara
  function carva(u, o) {
    o = o || {};
    var w = 1.9,
      s = Math.sin(u * w + (o.f || 0)),
      c = Math.cos(u * w + (o.f || 0)),
      a = o.amp || 1.2;
    return C.enTabla(u, {
      p: [a * s, 0.22 * Math.abs(c) + (o.y || 0), 0],
      E: hacia([a * w * c * 0.16, 0.10, o.d || 1], U, 26 * s * (o.d || 1)),
      agacha: 0.42 + 0.22 * Math.abs(s),
      frente: 1,
      gc: 18,
      manos: abiertos(1, -0.12 * s, 0.14 * s)
    });
  }
  function rocio(R) {
    return function (e, u) {
      for (var i = 1; i < 30; i++) {
        var v = u - i * 0.022,
          p = R.puntas(v)[1],
          k0 = i / 30;
        e(p[0] + (azar(i * 3.1) - 0.5) * 0.7 * k0, p[1] - 0.10 + 0.5 * k0 * azar(i * 5.3), p[2] - i * 0.022 * 13, 0.16 + 0.55 * k0, i, 1.2, 0, i * 1.7, 1, 1, 1, 0.34 * (1 - k0));
      }
    };
  }
  (function () {
    var R = surf(function (u) {
      return carva(u);
    });
    toma(2.95, 5.92, 'el skysurf', 'cielo', {
      ci: {
        v: 0,
        manto: true,
        tierra: false,
        nubes: -170,
        fino: 105,
        pasa: 50,
        sem: 4
      },
      modelo: TOR,
      pose: R.pose,
      cara: BIEN,
      obj: function (ob, u) {
        R.tabla(ob, u);
      },
      polvo: function (e, u) {
        rocio(R)(e, u);
        C.vientoDe(e, u, [0, 0.3, 0], {
          n: 50,
          v: 34,
          dir: [0, 0.25, -1],
          radio: 3.6
        });
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o,
          e = suave(0, 1, q);
        return {
          p: add([lerp(1.5, -1.2, e), lerp(-1.5, 0.55, e), lerp(3.3, 3.9, e)], C.mano(t, 0.03, 3)),
          m: [o[0] * 0.75, o[1] - 0.05, 0],
          fov: lerp(56, 52, e),
          rola: lerp(10, -5, e),
          libre: true,
          ap: 0.003
        };
      }
    });
  })();

  /* ============================================================
     2 · COMO EL SNOWBOARD, PERO SIN NIEVE
     ============================================================ */
  var NV = Object.assign({}, TS, {
    mono: false,
    arnes: false,
    casco: false,
    visera: false,
    altimetro: false,
    plumas: AM,
    lana: true,
    gafas: 'ojos',
    manoL: 'puno',
    manoR: 'puno',
    colores: {
      pantalon: MA,
      guantes: NE,
      bota: NE,
      lana: 0xD9362B,
      vuelta: 0xF4F1EA
    }
  });
  function baja(u) {
    var V = 8.6,
      z = V * u - 4,
      w = 1.75,
      x = 2.1 * Math.sin(u * w),
      vx = 2.1 * w * Math.cos(u * w),
      h = 0.12,
      y = altoN(x, z),
      n = norma([altoN(x - h, z) - altoN(x + h, z), 2 * h, altoN(x, z - h) - altoN(x, z + h)]),
      d = norma([vx, (altoN(x + vx * 0.02, z + V * 0.02) - y) / 0.02, V]),
      ax = -34 * Math.sin(u * w),
      E = hacia(d, n, -ax * 0.8),
      ag = 0.52 + 0.22 * Math.abs(Math.sin(u * w)),
      al = 0.775 - 0.24 * ag + 0.076 + 0.030 + 0.03;
    return C.enTabla(u, {
      p: add([x, y, z], mul(E.Y, al)),
      E: E,
      agacha: ag,
      frente: 1,
      gc: 14,
      viento: 0.6,
      manos: abiertos(1, -0.16 * Math.sin(u * w), 0.10 * Math.sin(u * w) - 0.06)
    });
  }
  function polvoN(R, g) {
    return function (e, u) {
      for (var i = 0; i < 120; i++) {
        var s = i * 2.7,
          d = i / 120 * 0.75,
          v = u - d,
          q = R.en ? baja(v) : null,
          M = q.M.elements,
          l = -Math.sign(Math.sin(v * 1.75)) || 1,
          f = Math.abs(Math.sin(v * 1.75)),
          a = lerp(-0.7, 0.35, azar(s)),
          p = [M[12] + a * M[0], M[13] + a * M[1], M[14] + a * M[2]];
        e(p[0] - l * d * (2.2 + 2.6 * azar(s + 1)) * (0.4 + f), p[1] + d * (3.2 * azar(s + 2) + 0.8) * (0.4 + f) - 2.6 * d * d, p[2] - d * 1.2 * azar(s + 3), 0.08 + 0.62 * d * (0.6 + azar(s + 4)), i, 1.1, 0, i * 1.3, 0.97, 0.985, 1, 1.5 * (g || 0.5) * (1 - d / 0.75) * (0.35 + 0.65 * f));
      }
    };
  }
  (function () {
    var R = surf(baja, [0xE03A2F, 0x24262B, 0xFFC800]);
    toma(5.92, 8.70, 'el snowboard', 'nieve', {
      modelo: NV,
      pose: R.pose,
      cara: BIEN,
      sombraR: 4,
      sombra: function (F) {
        var o = F[0].pelvis.o;
        return [o[0], o[1], o[2], 5];
      },
      obj: function (ob, u) {
        R.tabla(ob, u);
      },
      polvo: polvoN(R, 0.55),
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o,
          z = o[2] + lerp(4.2, 3.3, q),
          x = lerp(-1.6, 1.5, suave(0, 1, q));
        return {
          p: add([x, altoN(x, z) + lerp(0.75, 0.95, q), z], C.mano(t, 0.04, 2)),
          m: [o[0] * 0.8, o[1] + 0.12, o[2]],
          fov: 56,
          rola: lerp(-7, 6, q),
          ap: 0.003
        };
      }
    });
    toma(8.70, 10.62, 'una pequeña diferencia', 'nieve', {
      modelo: Object.assign({}, NV, {
        fino: true
      }),
      desde: 2.78,
      pose: R.pose,
      cara: OH,
      sombraR: 4,
      sombra: function (F) {
        var o = F[0].pelvis.o;
        return [o[0], o[1], o[2], 5];
      },
      obj: function (ob, u) {
        R.tabla(ob, u);
      },
      polvo: polvoN(R, 0.6),
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o,
          e = suave(0, 1, q);
        return {
          p: add(add(o, [lerp(-1.9, -2.3, e), lerp(-0.55, 0.05, e), lerp(1.1, 2.3, e)]), C.mano(t, 0.04, 2)),
          m: add(o, [0, lerp(-0.42, 0.42, e), 0]),
          fov: 54,
          rola: lerp(8, -3, e),
          ap: 0.004
        };
      }
    });
  })();
  // la misma pose, pero abajo no hay nada
  (function () {
    var R = surf(function (u) {
      return carva(u + 0.9, {
        amp: 0.5
      });
    });
    toma(10.62, 13.20, 'debajo de la tabla', 'cielo', {
      ci: {
        v: 10,
        sem: 1,
        t0: 10.6
      },
      modelo: TOR,
      pose: R.pose,
      cara: OH,
      obj: function (ob, u) {
        R.tabla(ob, u);
      },
      polvo: aire({
        n: 54,
        v: 34,
        radio: 3.8
      }),
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o,
          e = suave(0, 1, q);
        return {
          p: add([lerp(-2.4, -1.5, e), lerp(-1.7, -2.6, e), lerp(2.3, 1.7, e)], C.mano(t, 0.03, 3)),
          m: [o[0], o[1] - 0.45, o[2]],
          fov: 54,
          rola: lerp(-8, 6, e),
          libre: true,
          ap: 0.003
        };
      }
    });
    var R2 = surf(function (u) {
      return C.enTabla(u, {
        p: [0.2 * Math.sin(u * 1.3), -0.5 * u, 0],
        gira: -60 + 26 * u,
        echa: 10 * Math.sin(u * 1.7),
        punta: 8 * Math.sin(u * 1.2),
        agacha: 0.4,
        manos: abiertos(1, 0.05, 0.05),
        gc: 0
      });
    });
    toma(13.20, 15.31, 'nubes y vacio', 'cielo', {
      ci: {
        v: 55,
        t0: 13.2,
        nubes: -420,
        sem: 1
      },
      modelo: TOR,
      pose: R2.pose,
      cara: OH,
      obj: function (ob, u) {
        R2.tabla(ob, u);
      },
      polvo: aire({
        n: 60,
        v: 40,
        radio: 4
      }),
      cam: function (q, t) {
        var e = suave(0, 1, q);
        return {
          p: add([lerp(1.3, 0.9, e), lerp(2.3, 3.7, e), lerp(1.8, 1.3, e)], C.mano(t, 0.03, 3)),
          m: [0.05, lerp(-0.1, -0.7, e), 0],
          fov: lerp(52, 60, e),
          rola: lerp(-6, 9, e),
          libre: true,
          ap: 0.002
        };
      }
    });
  })();

  /* ============================================================
     3 · ETAPA 1: LA SALIDA DEL AVION
     ============================================================ */
  function dentro(u, f, o) {
    o = o || {};
    var p0 = [PX - 0.86, PY, PZ + (o.z || 0.62)],
      p = C.parado(u, {
        p: p0,
        rumbo: 78,
        ancho: 0.17,
        suelo: function () {
          return PY;
        }
      }),
      s = C.sitio(p0, 78);
    p.o = s.w(0, 0.76 - 0.10 * (o.carga || 0), -0.08);
    p.pelvis = [28, 0, 0];
    p.abdomen = [10, 0, 0];
    p.torax = [8, 0, 0];
    p.cuello = [-12, 0, 0];
    p.cabeza = [-16, 6 * Math.sin(u * 1.2 + f), 0];
    C.lleva(p, 'L', s.w(0.22, 1.02, 0.42), 1, {
      polo: s.d(1, -0.6, 0),
      dedos: s.d(-0.1, 0.3, 1),
      pulgar: s.d(-1, 0.3, 0)
    });
    C.lleva(p, 'R', s.w(-0.22, 1.02, 0.42), 1, {
      polo: s.d(-1, -0.6, 0),
      dedos: s.d(0.1, 0.3, 1),
      pulgar: s.d(1, 0.3, 0)
    });
    return p;
  }
  (function () {
    var R = surf(salto(99));
    toma(15.31, 17.95, 'en la puerta', 'cielo', {
      luz: LUZ.alturaPuerta,
      ci: {
        v: 0,
        nubes: -330
      },
      sombraR: 5,
      figs: [{
        modelo: TOR,
        pose: R.pose,
        cara: BIEN
      }, {
        modelo: CAM,
        lejos: true,
        cara: CONC,
        pose: function (u) {
          return dentro(u, 1);
        }
      }],
      obj: function (ob, u, t) {
        G.avionSalto(ob, 'av', mAv(), t);
        R.tabla(ob, u);
        for (var i = 0; i < 4; i++) pon(ob, 'nb' + i, function () {
          return C.cumulos({
            n: 2,
            r0: 0,
            r1: 6,
            tam: [9, 16],
            sem: 3 + i
          });
        }, C.Mt([14 + 8 * azar(i), -13 - 5 * azar(i + 3), 40 - (u * 34 + i * 30) % 120], 0), L0);
      },
      polvo: function (e, u) {
        C.vientoDe(e, u, [PX + 1.6, 0.2, PZ], {
          dir: [0.03, 0.06, -1],
          v: 36,
          radio: 3,
          alto: 9,
          n: 40,
          jirones: 2
        });
      },
      cam: function (q, t) {
        var e = suave(0, 1, q);
        return {
          p: add([lerp(12.5, 5.4, e), lerp(2.6, 0.55, e), PZ + lerp(8.5, 1.5, e)], C.mano(t, 0.04, 1)),
          m: [lerp(0, PX - 0.1, e), lerp(0.4, 0.42, e), PZ + lerp(1.4, 0.05, e)],
          fov: lerp(46, 44, e),
          rola: lerp(-7, 1, e),
          libre: true,
          ap: 0.002
        };
      }
    });
  })();
  (function () {
    var R = surf(salto(0.50, {
        gira: 20
      })),
      J2 = 0.76,
      cam2 = function (u) {
        var a = dentro(u, 1, {
          carga: suave(J2 - 0.4, J2 - 0.05, u)
        });
        if (u < J2) return a;
        var w = u - J2,
          b = C.caja(u, {
            p: [PX - 0.55 + 3.4 * w, PY + 0.95 + 0.7 * w - 5.4 * w * w, PZ + 0.55 - 1.2 * w * w],
            rumbo: 96,
            cab: lerp(18, -30, suave(0, 0.9, w)),
            fase: 3
          });
        return C.mezclaPose(a, b, suave(J2, J2 + 0.42, u));
      };
    toma(17.95, 20.68, 'salen dos', 'cielo', {
      luz: LUZ.alturaPuerta,
      ci: {
        v: 0,
        nubes: -330
      },
      sombraR: 6,
      figs: [{
        modelo: TOR,
        pose: R.pose,
        cara: FEL
      }, {
        modelo: CAM,
        lejos: true,
        cara: CONC,
        pose: cam2
      }],
      obj: function (ob, u, t) {
        G.avionSalto(ob, 'av', mAv([0, 0.35 * u * u, 1.0 * u * u]), t);
        R.tabla(ob, u);
      },
      polvo: function (e, u) {
        C.vientoDe(e, u, [PX + 2.2, -1.4 * u, PZ - 0.6], {
          dir: [0.02, 0.35, -1],
          v: 36,
          radio: 4,
          alto: 9,
          n: 60,
          jirones: 3,
          sem: 6
        });
      },
      cam: function (q, t, u, F) {
        var c = mez(F[0].pelvis.o, F[1].pelvis.o, 0.4),
          s = suave(0.3, 1.6, u);
        return {
          p: add([lerp(6.4, 10.5, s), lerp(0.1, -2.2, s), PZ + lerp(2.6, 1.4, s)], C.mano(t, 0.04, 2)),
          m: mez([PX + 0.2, 0.3, PZ], c, s),
          fov: lerp(46, 54, s),
          rola: lerp(-3, 8, s),
          libre: true,
          ap: 0.002
        };
      }
    });
  })();
  // la tabla sujeta a los pies
  (function () {
    var R = surf(function (u) {
      return C.enTabla(u, {
        p: [0, 0, 0],
        gira: 10 + 14 * u,
        echa: 10 * Math.sin(u * 1.6),
        punta: 7 * Math.sin(u * 2.1),
        agacha: 0.55,
        frente: 1,
        manos: [[0.62, 0.30, 0.30], [-0.62, 0.36, 0.20]]
      });
    });
    toma(20.68, 22.98, 'sujeta a los pies', 'cielo', {
      ci: {
        t0: 20,
        v: 24,
        sem: 2
      },
      modelo: Object.assign({}, TOR, {
        fino: true
      }),
      pose: R.pose,
      cara: BIEN,
      obj: function (ob, u) {
        R.tabla(ob, u);
      },
      polvo: aire({
        n: 60,
        v: 36,
        radio: 3
      }),
      cam: function (q, t) {
        var e = suave(0.35, 1, q);
        return {
          p: add([lerp(1.15, 0.65, q), lerp(-0.42, 0.25, e), lerp(1.75, 2.85, e)], C.mano(t, 0.02, 3)),
          m: [lerp(0.05, 0, e), lerp(-0.78, 0.20, e), 0.02],
          fov: lerp(29, 50, e),
          rola: lerp(-9, 3, q),
          libre: true,
          ap: 0.006
        };
      }
    });
  })();
  toma(22.98, 24.90, 'el de la camara', 'cielo', {
    ci: {
      t0: 20,
      v: 24,
      sem: 2
    },
    modelo: Object.assign({}, CAM, {
      fino: true,
      manoR: 'senala'
    }),
    cara: BIEN,
    pose: function (u) {
      var p = C.caja(u, {
          p: [0, 0.03, 0],
          rumbo: 8 - 8 * u,
          viento: 0.8,
          cab: 6,
          mira: -36,
          rola: 6 * Math.sin(u * 2)
        }),
        x = suave(0.55, 0.95, u);
      var F = C.esqueleto(p),
        y = C.pegado(F, 'cabeza', [-0.105, 1.935, 0.075 + 0.006 * Math.sin(u * 9)]),
        d = norma([0.80, 0.42, 0.42]);
      return C.lleva(p, 'R', sub(y, mul(d, 0.158)), x, {
        polo: [-1, -0.35, 0.1],
        dedos: d,
        pulgar: norma([-0.45, 0.88, 0])
      });
    },
    polvo: aire({
      n: 60,
      radio: 3.2,
      v: 36
    }),
    cam: function (q, t) {
      var e = suave(0, 1, q);
      return {
        p: add([lerp(-0.75, 0.42, e), lerp(-0.25, 0.05, e), lerp(2.85, 2.40, e)], C.mano(t, 0.03, 2)),
        m: [0, 0.18, 0.6],
        fov: 48,
        rola: lerp(-8, 3, e),
        libre: true,
        ap: 0.004
      };
    }
  });

  /* ============================================================
     4 · ETAPA 2: SOBRE UN MANTO BLANCO
     ============================================================ */
  (function () {
    var ci = {
        v: 0,
        manto: true,
        tierra: false,
        nubes: -170,
        fino: 112,
        pasa: 44,
        sem: 5,
        t0: 24.9
      },
      R = surf(function (u) {
        return carva(u + 0.4, {
          amp: 1.7
        });
      });
    toma(24.90, 27.65, 'sobre las nubes', 'cielo', {
      luz: LUZ.alturaOro,
      ci: ci,
      modelo: TOR,
      pose: R.pose,
      cara: FEL,
      obj: function (ob, u) {
        R.tabla(ob, u);
      },
      polvo: function (e, u) {
        rocio(R)(e, u);
        C.vientoDe(e, u, [0, 0.3, 0], {
          n: 40,
          v: 34,
          dir: [0, 0.2, -1],
          radio: 3.6
        });
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o,
          e = suave(0, 1, q);
        return {
          p: add([lerp(-5.0, -1.7, e), lerp(1.5, 0.35, e), lerp(3.8, 4.4, e)], C.mano(t, 0.03, 3)),
          m: [o[0] * 0.7, o[1] - 0.05, 0],
          fov: 50,
          rola: lerp(-6, 5, e),
          libre: true,
          ap: 0.003
        };
      }
    });
    toma(27.65, 30.42, 'el manto blanco', 'cielo', {
      luz: LUZ.alturaOro,
      ci: ci,
      desde: 2.75,
      modelo: TOR,
      pose: R.pose,
      cara: BIEN,
      obj: function (ob, u) {
        R.tabla(ob, u);
      },
      polvo: function (e, u) {
        rocio(R)(e, u);
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o,
          e = suave(0, 1, q);
        return {
          p: add([lerp(-5.4, -7.6, e), lerp(3.6, 6.4, e), lerp(7.0, 10.0, e)], C.mano(t, 0.04, 3)),
          m: [o[0] * 0.5, lerp(-0.6, -1.4, e), -1],
          fov: 50,
          rola: lerp(4, -3, e),
          libre: true,
          ap: 0.002
        };
      }
    });
    // arriba o abajo: el horizonte da la vuelta
    var R3 = surf(function (u) {
      return C.enTabla(u, {
        p: [0, 0, 0],
        gira: -66 + 8 * Math.sin(u),
        echa: 8 * Math.sin(u * 1.5),
        punta: 7 * Math.sin(u * 1.1),
        agacha: 0.40,
        gc: 26 * Math.sin(u * 1.9),
        manos: abiertos(1, 0.08 * Math.sin(u * 3), -0.08 * Math.sin(u * 3))
      });
    });
    toma(30.42, 34.15, 'arriba o abajo', 'cielo', {
      luz: LUZ.alturaOro,
      ci: Object.assign({}, ci, {
        nubes: -200,
        pasa: 24
      }),
      modelo: TOR,
      pose: R3.pose,
      cara: OH,
      obj: function (ob, u) {
        R3.tabla(ob, u);
      },
      polvo: aire({
        n: 60,
        v: 32,
        radio: 3.8
      }),
      cam: function (q, t) {
        var e = suave(0.05, 0.92, q);
        return {
          p: add([lerp(1.2, -0.9, q), lerp(0.2, 0.6, q), lerp(4.5, 4.0, q)], C.mano(t, 0.03, 3)),
          m: [0, -0.05, 0],
          fov: 54,
          rola: 360 * e,
          libre: true,
          ap: 0.002
        };
      }
    });
  })();

  /* ============================================================
     5 · ETAPA 3: GIROS Y VUELTAS
     ============================================================ */
  // la vuelta de helicoptero: de cabeza, con la tabla arriba, girando
  function helicoptero(u, o) {
    o = Object.assign({
      v: 520,
      a0: 0,
      cab: 180,
      tumba: 24,
      p: [0, 0, 0]
    }, o || {});
    return C.enTabla(u, {
      p: add(o.p, [0.05 * Math.sin(u * 3), 0.05 * Math.sin(u * 2.2), 0]),
      gira: o.a0 + o.v * u,
      cab: o.cab - o.tumba,
      rumbo: o.a0 + o.v * u,
      agacha: 0.34,
      frente: 1,
      gc: -10,
      manos: [[0.60, 0.62, 0.20], [-0.60, 0.62, 0.20]]
    });
  }
  (function () {
    var ci = {
        t0: 34.1,
        v: 30,
        sem: 2,
        y: -2300
      },
      R = surf(function (u) {
        return helicoptero(u, {
          v: 470,
          a0: 30
        });
      });
    toma(34.15, 36.68, 'giros', 'cielo', {
      ci: ci,
      modelo: TOR,
      pose: R.pose,
      cara: CONC,
      obj: function (ob, u) {
        R.tabla(ob, u);
      },
      polvo: function (e, u) {
        C.vientoDe(e, u, [0, 0, 0], {
          n: 44,
          v: 34,
          radio: 4
        });
        C.estela(e, u, R.puntas, {
          n: 40,
          alfa: 0.5,
          desde: -1,
          sube: 3
        });
      },
      cam: orbita({
        a: [-20, 16],
        d: [4.9, 4.2],
        y: [1.2, 0.2],
        fov: 52,
        rola: [-6, 4]
      })
    });
    var R2 = surf(function (u) {
      return C.enTabla(u, {
        p: [0.4 * Math.sin(u * 1.2), 0, 0],
        gira: 34 + 20 * Math.sin(u * 0.9),
        echa: 14 * Math.sin(u * 1.5),
        punta: 10 * Math.sin(u * 1.9),
        agacha: 0.45,
        frente: -1,
        manos: abiertos(1, 0.10, 0.02)
      });
    });
    toma(36.68, 39.38, 'en plena caida', 'cielo', {
      ci: Object.assign({}, ci, {
        v: 95,
        t0: 34.1,
        nubes: -760
      }),
      modelo: TOR,
      pose: R2.pose,
      cara: FEL,
      obj: function (ob, u) {
        R2.tabla(ob, u);
      },
      polvo: aire({
        n: 90,
        v: 48,
        radio: 4.4,
        alfa: 0.45
      }),
      cam: orbita({
        a: [44, -14],
        d: [4.4, 3.8],
        y: [2.6, 1.9],
        fov: [58, 64],
        rola: [8, -8],
        m: [0, -0.15, 0]
      })
    });
    var R3 = surf(function (u) {
      return C.enTabla(u, {
        p: [0, 0, 0],
        gira: -70 + 640 * u - 40 * u * u,
        echa: 9,
        punta: 6,
        agacha: 0.30,
        frente: 1,
        manos: [[0.50, 0.52, 0.22], [-0.50, 0.52, 0.22]]
      });
    });
    toma(39.38, 41.22, 'rotaciones', 'cielo', {
      ci: ci,
      modelo: TOR,
      pose: R3.pose,
      cara: CONC,
      obj: function (ob, u) {
        R3.tabla(ob, u);
      },
      polvo: function (e, u) {
        C.vientoDe(e, u, [0, 0, 0], {
          n: 40,
          v: 34,
          radio: 4
        });
        C.estela(e, u, R3.puntas, {
          n: 34,
          alfa: 0.55,
          desde: -1,
          sube: 3
        });
      },
      cam: orbita({
        a: [12, -8],
        d: [4.2, 3.7],
        y: [-0.7, 0.4],
        fov: 52,
        rola: [5, -4]
      })
    });
    var R4 = surf(function (u) {
      var e = suave(0.05, 1.45, u);
      return C.enTabla(u, {
        p: [0, 0.35 * Math.sin(Math.PI * e), 0],
        gira: -62 + 20 * u,
        cab: 360 * e,
        rumbo: 0,
        echa: 6,
        agacha: 0.35 + 0.45 * Math.sin(Math.PI * e),
        frente: 1,
        manos: [[0.62 - 0.12 * Math.sin(Math.PI * e), 0.44, 0.24], [-0.62 + 0.12 * Math.sin(Math.PI * e), 0.44, 0.24]]
      });
    });
    toma(41.22, 42.78, 'inversiones', 'cielo', {
      ci: ci,
      modelo: TOR,
      pose: R4.pose,
      cara: CONC,
      obj: function (ob, u) {
        R4.tabla(ob, u);
      },
      polvo: function (e, u) {
        C.vientoDe(e, u, [0, 0, 0], {
          n: 44,
          v: 34,
          radio: 4
        });
        C.estela(e, u, R4.puntas, {
          n: 30,
          alfa: 0.45,
          desde: -0.3
        });
      },
      cam: orbita({
        a: [22, 52],
        d: [4.7, 4.3],
        y: [0.5, 0.1],
        fov: 52,
        rola: [-4, 3]
      })
    });
    var R5 = surf(function (u) {
      var e = suave(-0.1, 0.9, u);
      return C.enTabla(u, {
        p: [0, 0, 0],
        gira: lerp(-210, -48, e) + 5 * Math.sin(u * 2),
        echa: lerp(26, 0, e) + 5 * Math.sin(u * 2.6),
        punta: 5 * Math.sin(u * 1.7),
        agacha: 0.42,
        frente: 1,
        gc: 14,
        manos: abiertos(1, 0.07 * Math.sin(u * 4), -0.07 * Math.sin(u * 4))
      });
    });
    toma(42.78, 45.02, 'el control', 'cielo', {
      ci: ci,
      modelo: Object.assign({}, TOR, {
        fino: true
      }),
      pose: R5.pose,
      cara: BIEN,
      obj: function (ob, u) {
        R5.tabla(ob, u);
      },
      polvo: aire({
        n: 56,
        v: 34,
        radio: 3.6
      }),
      cam: orbita({
        a: [8, 24],
        d: [4.2, 2.5],
        y: [0.1, 0.45],
        fov: 50,
        rola: [-5, 2],
        m: [0.05, 0.14, 0]
      })
    });
  })();

  /* ============================================================
     6 · ETAPA 4: EL SEGUIMIENTO CON CAMARA
     ============================================================ */
  (function () {
    var ci = {
        t0: 45,
        v: 26,
        sem: 3
      },
      ROT = function (v, a0) {
        return surf(function (u) {
          return helicoptero(u, {
            v: v,
            a0: a0
          });
        });
      },
      R = surf(function (u) {
        return helicoptero(u, {
          v: 430,
          a0: 0,
          p: [-0.62, 0.35, -2.9]
        });
      }),
      cad = function (R) {
        return function (e, u) {
          C.estela(e, u, R.puntas, {
            n: 36,
            alfa: 0.45,
            desde: -1,
            sube: 3
          });
          C.vientoDe(e, u, [0, 0, -1], {
            n: 60,
            v: 34,
            radio: 4.6
          });
        };
      };
    // el casco con la camara, y el que gira al fondo
    toma(45.02, 47.55, 'el seguimiento', 'cielo', {
      ci: ci,
      figs: [{
        modelo: TOR,
        pose: R.pose,
        cara: CONC
      }, {
        modelo: Object.assign({}, CAM, {
          fino: true,
          lejos: false
        }),
        cara: SERIO,
        pose: function (u) {
          return C.caja(u, {
            p: [0.98, -0.42, -0.55],
            rumbo: -96 + 5 * Math.sin(u),
            cab: 6,
            viento: 0.8,
            mira: -30,
            gira: 8,
            rola: 5 * Math.sin(u * 1.4)
          });
        }
      }],
      obj: function (ob, u) {
        R.tabla(ob, u);
      },
      sombraR: 5,
      polvo: cad(R),
      cam: function (q, t) {
        var e = suave(0, 1, q);
        return {
          p: add([lerp(-0.55, 0.05, e), lerp(-0.10, 0.05, e), lerp(3.2, 2.8, e)], C.mano(t, 0.03, 3)),
          m: [lerp(0.15, 0.05, e), 0.02, -0.9],
          fov: 56,
          rola: lerp(-4, 3, e),
          foco: 2.9,
          libre: true,
          ap: 0.004
        };
      }
    });
    // maniobra alrededor
    var Ra = ROT(360, 20),
      vuelta = function (u) {
        var a = lerp(250, 118, suave(-0.1, 2.5, u)) * C.G2R,
          d = 2.7;
        return C.caja(u, {
          p: [Math.sin(a) * d, -0.75 + 0.20 * Math.sin(u * 1.5), Math.cos(a) * d],
          rumbo: a / C.G2R + 180,
          rola: -16 * Math.sin(Math.PI * suave(0, 2.4, u)),
          cab: 4,
          mira: -34,
          viento: 0.9,
          fase: 2
        });
      };
    toma(47.55, 50.02, 'maniobra en el aire', 'cielo', {
      ci: ci,
      figs: [{
        modelo: TOR,
        pose: Ra.pose,
        cara: CONC
      }, {
        modelo: CAM,
        cara: SERIO,
        pose: vuelta
      }],
      obj: function (ob, u) {
        Ra.tabla(ob, u);
      },
      sombraR: 5,
      polvo: cad(Ra),
      cam: orbita({
        a: [-8, 10],
        d: [7.8, 7.0],
        y: [0.8, 0.5],
        fov: 50,
        rola: [4, -4],
        m: [0, -0.1, 0.6]
      })
    });
    // lo que ve su camara
    var Rb = ROT(560, 0);
    toma(50.02, 52.34, 'encuadra cada giro', 'cielo', {
      ci: ci,
      modelo: TOR,
      pose: Rb.pose,
      cara: CONC,
      obj: function (ob, u) {
        Rb.tabla(ob, u);
      },
      polvo: cad(Rb),
      cam: function (q, t) {
        var m = C.mano(t, 0.08, 6);
        return {
          p: add([0.5 * Math.sin(t * 1.3), 0.15, lerp(4.3, 3.6, q)], m),
          m: [0.05 * Math.sin(t * 2.1), 0.02, 0],
          fov: 52,
          rola: 4 * Math.sin(t * 1.7),
          libre: true,
          ap: 0.002
        };
      }
    });
    // siempre a la misma distancia
    var Rc = surf(function (u) {
      return helicoptero(u, {
        v: 400,
        a0: 60,
        p: [-0.82, -0.05, 0]
      });
    });
    toma(52.34, 54.61, 'sin perder distancia', 'cielo', {
      ci: Object.assign({}, ci, {
        v: 60,
        t0: 48
      }),
      figs: [{
        modelo: TOR,
        pose: Rc.pose,
        cara: CONC
      }, {
        modelo: CAM,
        cara: SERIO,
        pose: function (u) {
          return C.caja(u, {
            p: [1.32, -0.15 + 0.06 * Math.sin(u * 2), 0.1],
            rumbo: -92,
            cab: 2,
            mira: -32,
            viento: 0.8,
            fase: 4
          });
        }
      }],
      obj: function (ob, u) {
        Rc.tabla(ob, u);
        var k0 = suave(0.35, 0.8, u);
        for (var i = 0; i < 9; i++) if (i / 9 < k0) pon(ob, 'pt' + i, function () {
          return C.juntar([P.caja(0.085, 0.022, 0.022, AM, 7, [0, 0, 0])]);
        }, C.Mt([lerp(-0.76, 0.66, i / 8), 1.10, 0.1], 0), {
          g: 'puntito',
          linea: 0.0011,
          sombra: false
        });
      },
      sombraR: 5,
      polvo: cad(Rc),
      cam: orbita({
        a: [-6, 8],
        d: [7.0, 6.4],
        y: [0.3, 0.7],
        fov: 46,
        rola: [-3, 3],
        c: [0.10, 0.12, 0]
      })
    });
  })();

  /* ============================================================
     7 · ETAPA 5: APERTURA Y DESCENSO
     ============================================================ */
  var A1 = [AM, NE, 0x2B6FC4],
    A2 = [0xE07A2B, NE, 0xF4F1EA];
  function MANG(m) {
    return Object.assign({}, m, {
      manoL: 'mango',
      manoR: 'mango'
    });
  }
  function vela(ob, id, F, M, c, t, o) {
    G.ala(ob, id, M, c, t, o);
    C.manijas(ob, id + 'mj', F, M);
  }
  function bajo(u, o) {
    o = Object.assign({
      p: [0, 0, 0],
      r: 0,
      f: 0,
      frena: 0,
      gira: 90
    }, o || {});
    var y = lerp(0.90, 0.40, o.frena);
    var q = C.enTabla(u, {
      p: o.p,
      gira: o.gira,
      echa: 5 * Math.sin(u * 1.8 + o.f),
      punta: 4 * Math.sin(u * 1.4 + o.f),
      agacha: 0.12 + 0.2 * o.frena,
      frente: 1,
      tuerce: 0.2,
      gc: 0,
      viento: 0.5,
      f: o.f,
      manos: [[lerp(0.24, 0.31, o.frena), y, 0.08], [-lerp(0.24, 0.31, o.frena), y, 0.08]]
    });
    return C.mandos(q, q.loc, q.dir, {
      frena: o.frena
    });
  }
  (function () {
    var J = 1.42,
      R = surf(function (u) {
        var s = suave(J, J + 0.7, u),
          jala = suave(0.55, 0.95, u) * (1 - suave(J - 0.12, J + 0.1, u)),
          y = 2.3 * suave(J, J + 1.0, u),
          a = C.enTabla(u, {
            p: [0, y, 0],
            gira: lerp(-40, 0, suave(0, 0.9, u)),
            echa: 8 * (1 - s) * Math.sin(u * 2.2) + 16 * s * Math.exp(-(u - J) * 3) * Math.sin((u - J) * 9),
            agacha: 0.40 - 0.28 * s,
            frente: 1,
            tuerce: 1 - 0.8 * s,
            gc: -10 * (1 - s),
            manos: [[lerp(0.70, 0.24, s), lerp(0.46, 0.90, s), 0.10], [lerp(lerp(-0.70, -0.24, s), -0.34, jala), lerp(lerp(0.46, 0.90, s), 0.06, jala), lerp(0.10, 0.27, jala)]]
          });
        return C.mandos(a, a.loc, a.dir, {
          kL: suave(J + 0.30, J + 0.95, u),
          kR: suave(J + 0.38, J + 1.05, u)
        });
      });
    toma(54.61, 57.42, 'abre el paracaidas', 'cielo', {
      ci: {
        t0: 54.6,
        v: 40,
        sem: 1
      },
      modelo: MANG(TOR),
      pose: R.pose,
      cara: function (t) {
        return t < 56.1 ? CONC(t) : FEL(t);
      },
      sombraR: 4,
      obj: function (ob, u, t, F) {
        R.tabla(ob, u);
        if (u > J - 0.05) {
          var a = suave(J, J + 0.55, u),
            M = C.Mr(C.pegado(F[0], 'torax', [0, 1.38, -0.05]), -4 - 26 * (1 - a), 0, 5 * Math.sin(u * 3) * (1 - a));
          G.ala(ob, 'ala0', M, A1, t, {
            k: 0.05 + 0.95 * a + 0.06 * Math.sin(u * 20) * (1 - a)
          });
          if (u > J + 0.95) C.manijas(ob, 'mj', F[0], M);
        }
      },
      polvo: function (e, u) {
        var s = suave(J, J + 0.6, u);
        if (s < 1) C.vientoDe(e, u, [0, 0.5, 0], {
          n: 56,
          v: 36,
          radio: 4,
          alfa: 0.36 * (1 - s)
        });
      },
      cam: function (q, t, u, F) {
        var s = suave(J - 0.1, J + 0.75, u),
          o = F[0].pelvis.o;
        return {
          p: add([lerp(1.1, 3.0, s), lerp(-0.2, 0.9, s), lerp(3.9, 9.6, s)], C.mano(t, 0.03, 4)),
          m: [0, lerp(0.05, o[1] + 2.0, s), 0],
          fov: lerp(48, 58, s),
          rola: lerp(-5, 3, s),
          libre: true,
          ap: 0.002
        };
      }
    });
    // cada uno abre el suyo
    var R2 = surf(function (u) {
      return bajo(u, {
        p: [-1.7 + 0.3 * Math.sin(u * 0.8), -0.5 * u, 0.5 * u],
        gira: 8
      });
    });
    toma(57.42, 60.92, 'cada uno el suyo', 'cielo', {
      ci: {
        v: -6,
        t0: 57.4,
        y: -900,
        nubes: null,
        sem: 3
      },
      figs: [{
        modelo: MANG(TOR),
        pose: R2.pose,
        cara: FEL
      }, {
        modelo: MANG(CAM),
        lejos: true,
        cara: BIEN,
        pose: function (u) {
          return C.colgado(u, {
            p: [3.6, 2.2 - 0.45 * u, -6 + 0.8 * u],
            rumbo: -10,
            fase: 2
          });
        }
      }],
      sombraR: 5,
      obj: function (ob, u, t, F) {
        R2.tabla(ob, u);
        vela(ob, 'ala0', F[0], C.Mr(C.pegado(F[0], 'torax', [0, 1.38, -0.05]), -4, 8, 4 * Math.sin(u * 0.9)), A1, u);
        vela(ob, 'ala1', F[1], C.Mr(C.pegado(F[1], 'torax', [0, 1.38, -0.05]), -4, -10, 4 * Math.sin(u * 0.8 + 2)), A2, u + 3);
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o,
          e = suave(0, 1, q);
        return {
          p: add([lerp(0.6, 1.8, e), o[1] + lerp(1.4, 3.0, e), lerp(6.0, 13.5, e)], C.mano(t, 0.03, 5)),
          m: [lerp(-1.3, 0.7, e), o[1] + lerp(1.2, 2.3, e), -1.5],
          fov: lerp(54, 58, e),
          rola: lerp(4, -3, e),
          libre: true,
          ap: 0.002
        };
      }
    });
    // en tierra, cada uno por su lado
    var L = 1.35,
      R3 = surf(function (u) {
        var w = Math.min(u, L),
          v = 4.4,
          z = -8 + v * w - 0.9 * w * w + (u > L ? (v - 1.8 * L) * (1 - Math.exp(-(u - L) * 2.2)) / 2.2 : 0),
          fr = suave(L - 0.6, L, u),
          yS = 0.775 - 0.24 * (0.12 + 0.2 * fr) + 0.106 + 0.035,
          y = u < L ? yS + 2.6 * Math.pow(1 - u / L, 1.35) : yS - 0.05 * Math.sin(Math.min(1, (u - L) / 0.35) * Math.PI),
          q = bajo(u, {
            p: [0, y, z],
            gira: 0,
            frena: fr
          });
        return q;
      });
    toma(60.92, 63.70, 'en tierra', 'pista', {
      figs: [{
        modelo: MANG(TOR),
        pose: R3.pose,
        cara: FEL
      }, {
        modelo: MANG(CAM),
        lejos: true,
        cara: BIEN,
        pose: function (u) {
          return C.colgado(u, {
            p: [7.5 - 0.3 * u, 8.6 - 1.5 * u, -26 + 2.0 * u],
            rumbo: -14,
            fase: 2
          });
        }
      }],
      sombraR: 6,
      sombra: function (F) {
        var o = F[0].pelvis.o;
        return [o[0], 0, o[2], 6];
      },
      obj: function (ob, u, t, F) {
        R3.tabla(ob, u);
        var c = suave(L + 0.25, L + 1.5, u);
        vela(ob, 'ala0', F[0], C.Mr(C.pegado(F[0], 'torax', [0, 1.38, -0.05]), -4 - 42 * c, 0, 3 * Math.sin(u * 2)), A1, u, {
          k: 1 - 0.35 * c
        });
        vela(ob, 'ala1', F[1], C.Mr(C.pegado(F[1], 'torax', [0, 1.38, -0.05]), -4, -14, 4 * Math.sin(u + 2)), A2, u + 3);
      },
      polvo: function (e, u, t, F) {
        if (u > L) for (var i = 0; i < 40; i++) {
          var d = u - L - azar(i) * 0.5;
          if (d > 0 && d < 0.9) {
            var x = (azar(i * 3) - 0.5) * 1.4;
            e(x * (1 + d), 0.05 + d * (0.9 * azar(i * 5)) - 0.6 * d * d, F[0].pelvis.o[2] - d * 2.4 * azar(i * 7), 0.05 + 0.18 * d, i, 1, 0, i, 0.86, 0.80, 0.62, 0.30 * (1 - d / 0.9));
          }
        }
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o,
          e = suave(0, 1, q);
        return {
          p: add([lerp(2.6, 1.9, e), lerp(0.55, 1.05, e), lerp(3.4, 3.0, e)], C.mano(t, 0.03, 5)),
          m: [lerp(0.2, 0.1, e), lerp(o[1] + 0.9, o[1] + 0.55, e), o[2]],
          fov: lerp(56, 52, e),
          rola: lerp(-3, 1, e),
          ap: 0.002
        };
      }
    });
  })();

  /* ============================================================
     8 · EL RECORD
     ============================================================ */
  // Tor con la tabla parada al lado
  function tablaParada(ob, p, ry) {
    G.tablaCielo(ob, 'tabla', new T3.Matrix4().multiplyMatrices(C.Mr(p, 0, ry || 0, 0), new T3.Matrix4().makeRotationZ(Math.PI / 2)), null);
  }
  function conTabla(T, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      g: 'explica'
    }, o || {});
    var v = voz(T),
      p = C.parado(T, {
        p: o.p,
        rumbo: o.rumbo,
        ancho: 0.15,
        suelo: o.suelo || CERO
      }),
      s = C.sitio(o.p, o.rumbo);
    p.cabeza[1] += 5 * Math.sin(T * 1.7 + 1);
    p.cabeza[0] += 3 * Math.sin(T * 2.3) * v;
    var x = o.w == null ? 1 : o.w;
    C.lleva(p, 'R', add(s.w(-0.30 + 0.05 * Math.sin(T * 2.6) * v, 1.20 + 0.07 * v + 0.03 * Math.sin(T * 5.1) * v, 0.40), [0, 0, 0]), x, {
      polo: s.d(-0.9, -0.8, -0.1),
      dedos: s.d(0.1, 0.55, 1),
      pulgar: s.d(-0.9, 0.4, 0)
    });
    C.lleva(p, 'L', s.w(0.50, 1.26, 0.20), 1, {
      polo: s.d(0.8, -0.8, -0.2),
      dedos: s.d(0.25, 0.5, 1),
      pulgar: s.d(-0.4, 0.9, 0)
    });
    return p;
  }
  var CARA = Object.assign({}, TOR, {
    fino: true,
    casco: false,
    visera: false,
    gorra: true,
    manoL: 'relajada',
    manoR: 'relajada',
    colores: Object.assign({}, TOR.colores, {
      guantes: null
    })
  });
  toma(63.70, 66.42, 'asi se competia', 'pista', {
    modelo: CARA,
    cara: function (t) {
      return k.boca(t, {
        cejas: 0.15
      });
    },
    pose: function (u) {
      return conTabla(63.7 + u);
    },
    obj: function (ob, u, t) {
      tablaParada(ob, [0.60, 0.76, 0.10], -16);
      pon(ob, 'tela', function () {
        var m = new C.Malla(),
          c = [AM, AM, NE, 0x2B6FC4, AM],
          i;
        for (i = 0; i < 46; i++) C.bulto(m, [-0.6 + (azar(i * 3) - 0.5) * 5.4, 0.05, -3.4 + (azar(i * 5) - 0.5) * 1.8], 0.22 + 0.26 * azar(i), i * 3, C.colorL(c[i % 5]), 2, {
          d: 3,
          ru: 0.6,
          esc: 2.6,
          ey: 0.55
        });
        return m.geo();
      }, null, {
        linea: 0.0012
      });
    },
    cam: [[0.75, 1.42, 2.95], [0.16, 1.20, 0], [0.40, 1.46, 2.25], [0.14, 1.30, 0], 46]
  });
  // los años 90, en la tele de esa epoca
  function teleVieja(ob, id, M, t) {
    pon(ob, id + 'mu', function () {
      return C.juntar([P.caja(1.75, 0.55, 0.60, 0x7A4A2C, 12, [0, 0.36, 0]), P.caja(1.85, 0.05, 0.68, 0x8E5A34, 12, [0, 0.66, 0]), P.caja(0.80, 0.44, 0.02, 0x6B3F24, 0, [-0.42, 0.36, 0.31]), P.caja(0.80, 0.44, 0.02, 0x6B3F24, 0, [0.42, 0.36, 0.31]), P.bola(0.022, 0xC9A35E, 3, [-0.08, 0.38, 0.33]), P.bola(0.022, 0xC9A35E, 3, [0.08, 0.38, 0.33]), P.cil(0.03, 0.02, 0.10, 0x5B3620, 0, [-0.78, 0.05, 0.22], null, 12), P.cil(0.03, 0.02, 0.10, 0x5B3620, 0, [0.78, 0.05, 0.22], null, 12)]);
    }, M, {
      linea: 0.0012
    });
    pon(ob, id, function () {
      var L = [P.blando([0, 1.24, 0.02], [0.72, 0.54, 0.26], 0.06, 0x33363D, 0), P.blando([0, 1.24, -0.24], [0.52, 0.40, 0.16], 0.08, 0x2B2E35, 0), P.blando([0, 1.31, 0.285], [0.64, 0.415, 0.012], 0.02, 0x17181B, 3), P.cil(0.034, 0.034, 0.03, 0xC9CED4, 3, [0.40, 0.79, 0.295], [90, 0, 0], 24), P.cil(0.034, 0.034, 0.03, 0xC9CED4, 3, [0.53, 0.79, 0.295], [90, 0, 0], 24), P.caja(0.05, 0.02, 0.012, 0xE03A2F, 7, [-0.56, 0.79, 0.29]), P.bola(0.04, 0x24262B, 0, [0, 1.80, 0]), P.cil(0.006, 0.006, 0.72, 0xC9CED4, 3, [-0.22, 2.08, 0], [0, 0, 32], 8), P.cil(0.006, 0.006, 0.72, 0xC9CED4, 3, [0.22, 2.08, 0], [0, 0, -32], 8)];
      for (var i = 0; i < 9; i++) L.push(P.caja(0.60, 0.006, 0.006, 0x17181B, 0, [-0.20, 0.74 + i * 0.0145, 0.287]));
      return C.juntar(L);
    }, M, {
      linea: 0.0013
    });
    var pan = function (p) {
      return C.matrizEn(M, p, 0, 0, 0);
    };
    pon(ob, id + 'c', function () {
      var m = new C.Malla(),
        i,
        a = new T3.Color(0x2F6FB4).convertSRGBToLinear().multiplyScalar(0.40),
        b = new T3.Color(0xBFDCF2).convertSRGBToLinear().multiplyScalar(0.40);
      for (i = 0; i < 26; i++) {
        var y0 = -0.36 + i / 26 * 0.72,
          y1 = -0.36 + (i + 0.72) / 26 * 0.72;
        C.cara4(m, [-0.58, y0, 0], [0.58, y0, 0], [0.58, y1, 0], [-0.58, y1, 0], b.clone().lerp(a, i / 25), 7, [0, 0, 1]);
        C.cara4(m, [-0.58, y1, 0], [0.58, y1, 0], [0.58, y0 + 0.72 / 26, 0], [-0.58, y0 + 0.72 / 26, 0], b.clone().lerp(a, i / 25).multiplyScalar(0.72), 7, [0, 0, 1]);
      }
      return m.geo();
    }, pan([0, 1.31, 0.300]), L0);
    for (var i = 0; i < 5; i++) {
      var y = (t * 0.42 + i * 0.37) % 1.0 - 0.5,
        x = -0.42 + 0.84 * azar(i * 3.7 + Math.floor(t * 0.42 + i * 0.37));
      if (Math.abs(y) < 0.33) pon(ob, id + 'n' + i, function () {
        var m = new C.Malla();
        for (var j = 0; j < 5; j++) C.bulto(m, [(j - 2) * 0.042, 0.012 * Math.sin(j * 2), 0], 0.034 + 0.016 * azar(i * 5 + j), j, new T3.Color(0xF4F8FC).convertSRGBToLinear().multiplyScalar(0.40), 7, {
          d: 2,
          ru: 0.3,
          ey: 0.6
        });
        var g = m.geo();
        g.scale(1, 1, 0.05);
        return g;
      }, pan([x, 1.31 + y, 0.304]), L0);
    }
    var g = t * 330,
      c = Math.cos(g * C.G2R),
      MS = new T3.Matrix4().multiplyMatrices(pan([0.02 + 0.05 * Math.sin(t * 2), 1.29, 0.312]), new T3.Matrix4().makeRotationZ((168 + 14 * Math.sin(t * 3)) * C.G2R).multiply(new T3.Matrix4().makeScale(0.36 * (Math.abs(c) < 0.18 ? 0.18 * (c < 0 ? -1 : 1) : c), 0.36, 0.05)));
    pon(ob, id + 's', function () {
      var m = new C.Malla(),
        os = function (h) {
          return new T3.Color(h).convertSRGBToLinear().multiplyScalar(0.5);
        },
        a = os(0xFFC800),
        n = os(0x1F3A78),
        r = os(0xE03A2F),
        v = function (L, w, cc) {
          m.tubo(L, w, cc, 7, 10);
        };
      v([[0, -0.05, 0], [0, 0.18, 0], [0, 0.36, 0]], 0.115, a);
      v([[-0.10, 0.34, 0], [-0.34, 0.42, 0], [-0.56, 0.60, 0]], 0.052, n);
      v([[0.10, 0.34, 0], [0.34, 0.42, 0], [0.56, 0.60, 0]], 0.052, n);
      v([[-0.07, -0.05, 0], [-0.24, -0.34, 0], [-0.26, -0.70, 0]], 0.072, n);
      v([[0.07, -0.05, 0], [0.24, -0.34, 0], [0.26, -0.70, 0]], 0.072, n);
      C.bulto(m, [0, 0.58, 0], 0.13, 1, a, 7, {
        d: 2,
        ru: 0
      });
      m.viga([-0.74, -0.80, 0], [0.74, -0.80, 0], 0.045, 0.05, r, 7);
      return m.geo();
    }, MS, L0);
  }
  function lampara(ob, p) {
    pon(ob, 'lamp', function () {
      return C.juntar([P.cil(0.16, 0.18, 0.03, 0x24262B, 3, [0, 0.015, 0], null, 28), P.cil(0.014, 0.014, 1.35, 0x24262B, 3, [0, 0.69, 0], null, 12), P.torno([[0.13, 1.62], [0.21, 1.32], [0.205, 1.32], [0.125, 1.62]], 0xFFE2A8, 7, null, null, 32)]);
    }, C.Mt(p, 0), {
      linea: 0.0011
    });
  }
  toma(66.42, 68.68, 'los años 90', 'sala', {
    figs: [],
    sombra: function () {
      return [0, 0, -1.8, 3.4];
    },
    luces: function () {
      return [{
        p: [0, 1.4, -1.6],
        alcance: 3,
        color: 0x9CC8F4,
        k: 0.5
      }, {
        p: [1.55, 1.5, -2.2],
        alcance: 4,
        color: 0xFFD59A,
        k: 0.9
      }];
    },
    cam: [[0.75, 1.50, 1.30], [0.04, 1.34, -2.3], [0.20, 1.40, -0.10], [0.02, 1.34, -2.3], 48]
  });

  // Egipto, 2022
  (function () {
    var gz = {
        t0: 68.7,
        v: 42
      },
      R = surf(function (u) {
        return helicoptero(u, {
          v: 500,
          a0: 10
        });
      }, CR),
      f = function (c) {
        return {
          modelo: REC,
          caraId: 'otro7',
          cara: c
        };
      },
      cola = function (n) {
        return function (e, u) {
          C.vientoDe(e, u, [0, 0, 0], {
            n: 44,
            v: 34,
            radio: 4
          });
          C.estela(e, u, R.puntas, {
            n: n,
            alfa: 0.55,
            desde: -2,
            sube: 4
          });
        };
      };
    toma(68.68, 71.42, 'Keith Snyder', 'egipto', {
      gz: gz,
      figs: [Object.assign(f(CONC), {
        pose: R.pose
      })],
      obj: function (ob, u) {
        R.tabla(ob, u, 'tablaR');
      },
      polvo: cola(40),
      cam: orbita({
        a: [-22, 6],
        d: [6.6, 5.2],
        y: [3.4, 2.4],
        fov: 56,
        rola: [-6, 4],
        m: [0, -0.5, 0]
      })
    });
    toma(71.42, 74.05, '190 giros', 'egipto', {
      gz: gz,
      desde: 2.74,
      figs: [Object.assign(f(CONC), {
        pose: R.pose
      })],
      obj: function (ob, u) {
        R.tabla(ob, u, 'tablaR');
      },
      polvo: cola(56),
      cam: orbita({
        a: [-4, 24],
        d: [4.6, 4.2],
        y: [2.0, 1.4],
        fov: [54, 60],
        rola: [6, -5],
        m: [0, -0.45, 0]
      })
    });
    // de lejos, por delante de la gran piramide
    var R2 = surf(function (u) {
      return helicoptero(u, {
        v: 500,
        a0: 40,
        p: [0.6, 1.9 - 1.5 * u, 0]
      });
    }, CR);
    toma(74.05, 77.00, 'record absoluto', 'egipto', {
      gz: {
        x: -40,
        y: -150,
        z: -330
      },
      figs: [Object.assign(f(CONC), {
        pose: R2.pose
      })],
      obj: function (ob, u) {
        R2.tabla(ob, u, 'tablaR');
      },
      polvo: function (e, u) {
        C.vientoDe(e, u, [0, 0, 0], {
          n: 30,
          v: 34,
          radio: 5
        });
        C.estela(e, u, R2.puntas, {
          n: 60,
          alfa: 0.55,
          desde: -2,
          sube: 5
        });
      },
      cam: function (q, t, u) {
        return {
          p: add([lerp(-1.6, 1.4, q), lerp(0.2, -0.6, q), 8.2], C.mano(t, 0.04, 3)),
          m: [0.2, lerp(0.9, -0.5, q), 0],
          fov: 52,
          rola: lerp(-3, 3, q),
          libre: true,
          ap: 0.0015
        };
      }
    });
  })();
  // Tor frente a las piramides
  toma(77.00, 79.36, 'una completa locura', 'duna', {
    modelo: Object.assign({}, CARA, {
      manoR: 'senala'
    }),
    cara: function (t) {
      return k.boca(t, {
        cejas: -0.1,
        alza: 0.4,
        feliz: t > 78.0
      });
    },
    pose: function (u) {
      var T = 77 + u,
        su = function (x, z) {
          return S.duna.lugar.alto(x, z);
        };
      return C.loco(conTabla(T, {
        suelo: su,
        w: 1 - suave(77.35, 77.7, T)
      }), T, suave(77.45, 77.85, T));
    },
    obj: function (ob) {
      tablaParada(ob, [0.60, 0.75, 0.10], -16);
    },
    polvo: function (e, u) {
      C.brisa(e, u, [0, -1], S.duna.lugar.alto);
    },
    cam: [[-0.55, 1.36, 2.75], [0.10, 1.34, 0], [-0.30, 1.42, 2.05], [0.10, 1.42, 0], 46]
  });

  /* ============================================================
     9 · LA PREGUNTA, AL LADO DEL AVION
     ============================================================ */
  function amigo(u) {
    var p = C.parado(u + 2, {
      p: [-1.55, 0, -2.7],
      rumbo: 22,
      ancho: 0.14,
      suelo: CERO
    });
    C.lleva(p, 'R', [-2.02, 1.72 + 0.03 * Math.sin(u * 9), -2.52 + 0.10 * Math.sin(u * 9)], suave(0.2, 0.7, u), {
      polo: [-1, -0.4, 0],
      dedos: norma([-0.1, 1, 0.2]),
      pulgar: [0.8, 0.2, 0.5]
    });
    return p;
  }
  function pregunta(a, b, n, q) {
    toma(a, b, n, 'losa', {
      figs: [{
        modelo: Object.assign({}, CARA, {
          manoR: 'senala'
        }),
        cara: function (t) {
          return k.boca(t, q.cara ? q.cara(t) : null);
        },
        pose: function (u) {
          var T = a + u;
          var p = conTabla(T, {
              w: 0
            }),
            v = voz(T);
          p.torax = add(p.torax, [2 * v, 8, 0]);
          return C.miraA(C.senalaCamara(p, suave(q.g[0], q.g[0] + 0.35, T) * (1 - suave(q.g[1], q.g[1] + 0.3, T)), add(q.ojo, [0, 0.03 * v, 0]), {}), q.ojo);
        }
      }, {
        modelo: Object.assign({}, CAM, {
          lejos: true
        }),
        cara: BIEN,
        pose: amigo
      }],
      obj: function (ob) {
        tablaParada(ob, [0.60, 0.76, 0.10], -16);
      },
      sombraR: 3.4,
      cam: q.cam
    });
  }
  pregunta(79.36, 82.42, 'y tu', {
    ojo: [0.45, 1.49, 2.1],
    g: [79.36, 82.6],
    cara: function () {
      return {
        cejas: 0.15
      };
    },
    cam: [[0.60, 1.46, 2.50], [0.12, 1.30, 0], [0.34, 1.50, 1.85], [0.08, 1.42, 0], 45]
  });
  pregunta(82.42, 83.76, 'te leo', {
    ojo: [-0.16, 1.55, 1.45],
    g: [82.0, 82.75],
    cam: [[-0.22, 1.54, 1.60], [0.02, 1.51, 0], [-0.10, 1.55, 1.30], [0.0, 1.54, 0], 42]
  });

  /* ---------------- el visor de la camara ---------------- */
  function Visor(p) {
    var a = 1 - suave(p.b - 0.12, p.b, p.t),
      e = suave(p.a, p.a + 0.14, p.t) * a,
      r = Math.sin(p.t * 7) > -0.2 ? 1 : 0.15,
      x0 = 90,
      x1 = 990,
      y0 = 440,
      y1 = 1330,
      L = 96,
      esq = [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]];
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: {
        position: 'absolute',
        inset: 0,
        opacity: e
      }
    }, esq.map(function (q, i) {
      return /*#__PURE__*/React.createElement("path", {
        key: i,
        d: 'M ' + (q[0] + q[2] * L) + ' ' + q[1] + ' H ' + q[0] + ' V ' + (q[1] + q[3] * L),
        fill: "none",
        stroke: "#14110F",
        strokeWidth: 17,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      });
    }), esq.map(function (q, i) {
      return /*#__PURE__*/React.createElement("path", {
        key: 'b' + i,
        d: 'M ' + (q[0] + q[2] * L) + ' ' + q[1] + ' H ' + q[0] + ' V ' + (q[1] + q[3] * L),
        fill: "none",
        stroke: "#ffffff",
        strokeWidth: 8,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      });
    }), /*#__PURE__*/React.createElement("circle", {
      cx: 150,
      cy: 506,
      r: 19,
      fill: "#E03A2F",
      stroke: "#14110F",
      strokeWidth: 5,
      opacity: r
    }), /*#__PURE__*/React.createElement("text", {
      x: 186,
      y: 522,
      fontFamily: "'Barlow Semi Condensed', Arial",
      fontWeight: 700,
      fontSize: 46,
      fill: "#ffffff",
      stroke: "#14110F",
      strokeWidth: 8,
      paintOrder: "stroke"
    }, "REC"));
  }

  /* ---------------- los rotulos y el sonido ---------------- */
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Skysurf (cine 3D)',
    etapasDe: 5,
    etapaPre: 'ETAPA ',
    paso: 'arena',
    accion: 2.08,
    escenas: [{
      nombre: 'gancho',
      dur: 5.92,
      vo: 'Si pensabas que saltarte de un avión era una locura, entonces tienes que conocer el skysurfing.'
    }, {
      nombre: 'la idea',
      dur: 9.39,
      vo: 'Imagínate hacer algo parecido al snowboard, pero con una pequeña diferencia. Aquí debajo de la tabla no hay nieve, hay puras nubes y vacío.'
    }, {
      nombre: 'etapa 1',
      dur: 9.59,
      vo: 'Etapa 1, salida del avión. Salen dos personas del avión de forma coordinada. El atleta con la tabla sujeta a los pies y su compañero con la cámara.'
    }, {
      nombre: 'etapa 2',
      dur: 9.25,
      vo: 'Etapa 2. Caída sobre nubes. Se establece la caída libre sobre un manto blanco donde la referencia visual es el cielo y las nubes.'
    }, {
      nombre: 'etapa 3',
      dur: 10.87,
      vo: 'Etapa 3, giros y vueltas. En plena caída libre, el surfista encadena rotaciones, inversiones y cambios de orientación manteniendo el control sobre la tabla.'
    }, {
      nombre: 'etapa 4',
      dur: 9.59,
      vo: 'Etapa 4. Seguimiento con cámara. El segundo paracaidista maniobra en el aire para encuadrar cada giro sin perder distancia ni estabilidad.'
    }, {
      nombre: 'etapa 5',
      dur: 9.09,
      vo: 'Etapa 5, apertura y descenso. Al final de la ronda aérea, cada uno abre su paracaídas para frenar y aterriza por separado en tierra.'
    }, {
      nombre: 'el récord',
      dur: 15.66,
      vo: 'Esto que te estoy comentando, así se competían en los X Games en los años 90. En 2022, Keith Snyder sumó 190 giros de helicóptero en Egipto, un récord absoluto. La verdad, una completa locura.'
    }, {
      nombre: 'pregunta',
      dur: 4.40,
      vo: 'Y tú, ¿te animas a hacer sky surf en el cielo? Te leo en los comentarios.'
    }],
    etapas: [[15.36, 17.9, 1, 'SALIDA DEL AVIÓN', 56], [24.95, 27.6, 2, 'CAÍDA SOBRE NUBES', 52], [34.2, 36.62, 3, 'GIROS Y VUELTAS', 58], [45.07, 47.5, 4, 'SEGUIMIENTO', 58], [54.66, 57.36, 5, 'APERTURA Y DESCENSO', 50]],
    rotulos: [[0.05, 1.38, '¿ESTO ES *LOCURA*?', 1.15], [1.5, 2.9, '¡CON UNA *TABLA*!', 1.15], [4.55, 5.88, '*SKYSURF*', 1.6], [7.7, 8.66, '*SNOWBOARD*', 1.3], [9.5, 10.58, 'PERO...', 1.4], [11.9, 13.15, 'SIN *NIEVE*', 1.4], [14.0, 15.28, 'PURO *VACÍO*', 1.35], [18.1, 20.6, 'SALEN *DOS*', 1.35], [21.4, 22.94, 'TABLA EN LOS *PIES*', 1.0], [23.4, 24.86, 'Y LA *CÁMARA*', 1.25], [28.6, 30.38, 'UN MANTO *BLANCO*', 1.05], [30.9, 34.1, '¿ARRIBA O *ABAJO*?', 1.1], [37.2, 39.3, 'CAÍDA *LIBRE*', 1.3], [39.44, 41.18, '*ROTACIONES*', 1.3], [41.28, 42.74, '*INVERSIONES*', 1.3], [43.4, 44.98, 'TODO BAJO *CONTROL*', 0.98], [48.2, 49.98, '*MANIOBRA*', 1.4], [52.5, 54.55, 'MISMA *DISTANCIA*', 1.1], [58.9, 60.86, 'CADA UNO EL *SUYO*', 1.05], [62.1, 63.64, 'EN *TIERRA*', 1.35], [64.4, 66.36, 'ASÍ SE *COMPETÍA*', 1.1], [66.5, 68.62, 'X GAMES · *AÑOS 90*', 1.0], [68.8, 71.36, 'KEITH SNYDER · *2022*', 0.98], [71.5, 74.0, 'GIROS DE *HELICÓPTERO*', 0.95], [74.95, 76.95, 'RÉCORD *ABSOLUTO*', 1.1], [77.9, 79.3, 'UNA *LOCURA*', 1.3], [79.9, 82.36, '¿TE *ANIMAS*?', 1.3], [82.48, 83.7, 'TE LEO *ABAJO*', 1.2]],
    contadores: [{
      de: 0,
      a: 190,
      unidad: 'GIROS',
      cuando: 71.55,
      corre: [71.6, 73.2],
      hasta: 74.0,
      y: 1240,
      px: 200
    }],
    fichas: [[74.95, 76.95, 'GIZA, EGIPTO', 'amarillo']],
    claves: {
      'avión': 'amarillo',
      locura: 'rojo',
      skysurfing: 'amarillo',
      snowboard: 'amarillo',
      diferencia: 'amarillo',
      nieve: 'amarillo',
      nubes: 'amarillo',
      'vacío': 'rojo',
      dos: 'amarillo',
      tabla: 'amarillo',
      pies: 'amarillo',
      'cámara': 'amarillo',
      'caída': 'amarillo',
      libre: 'amarillo',
      blanco: 'amarillo',
      cielo: 'amarillo',
      giros: 'amarillo',
      vueltas: 'amarillo',
      rotaciones: 'amarillo',
      inversiones: 'amarillo',
      control: 'verde',
      giro: 'amarillo',
      distancia: 'amarillo',
      estabilidad: 'verde',
      apertura: 'amarillo',
      descenso: 'amarillo',
      'paracaídas': 'verde',
      tierra: 'verde',
      games: 'amarillo',
      '90': 'amarillo',
      '190': 'rojo',
      'helicóptero': 'amarillo',
      egipto: 'amarillo',
      'récord': 'verde',
      animas: 'amarillo',
      comentarios: 'amarillo'
    },
    capas: function (t, to, r) {
      if (t >= 50.02 && t < 52.34) r.push(/*#__PURE__*/React.createElement(Visor, {
        key: "visor",
        t: t,
        a: 50.02,
        b: 52.34
      }));
    },
    suena: [['viento', 0.02, 0.6], ['whoosh', 0.35, 0.6], ['whoosh', 1.42, 0.45], ['viento', 1.6, 0.6], ['whoosh', 1.9, 0.5], ['whoosh', 2.95, 0.42], ['viento', 3.2, 0.5], ['whoosh', 4.3, 0.3], ['whoosh', 5.92, 0.4], ['arena', 6.1, 0.55], ['arena', 7.0, 0.5], ['arena', 7.9, 0.5], ['whoosh', 8.70, 0.36], ['arena', 8.8, 0.6], ['arena', 9.7, 0.5], ['whoosh', 10.62, 0.5], ['viento', 10.7, 0.5], ['whoosh', 13.2, 0.4], ['viento', 13.4, 0.5], ['whoosh', 15.31, 0.42], ['viento', 15.4, 0.5], ['whoosh', 17.95, 0.36], ['whoosh', 18.5, 0.6], ['whoosh', 18.95, 0.5], ['viento', 19.0, 0.5], ['whoosh', 20.68, 0.36], ['click', 21.8, 0.45], ['whoosh', 22.98, 0.36], ['click', 23.95, 0.4], ['whoosh', 24.9, 0.42], ['viento', 25, 0.4], ['whoosh', 26.4, 0.3], ['whoosh', 27.65, 0.36], ['whoosh', 30.42, 0.36], ['whoosh', 32.1, 0.5], ['whoosh', 34.15, 0.42], ['whoosh', 34.9, 0.35], ['whoosh', 35.7, 0.35], ['whoosh', 36.68, 0.36], ['viento', 36.8, 0.55], ['whoosh', 39.38, 0.42], ['whoosh', 39.95, 0.35], ['whoosh', 40.5, 0.35], ['whoosh', 41.22, 0.5], ['whoosh', 42.78, 0.36], ['bien', 43.4, 0.35], ['whoosh', 45.02, 0.42], ['viento', 45.2, 0.35], ['whoosh', 47.55, 0.36], ['click', 50.02, 0.5], ['whoosh', 50.6, 0.32], ['whoosh', 51.3, 0.32], ['whoosh', 52.34, 0.36], ['pop', 52.75, 0.35], ['whoosh', 54.61, 0.42], ['viento', 54.7, 0.5], ['click', 55.55, 0.45], ['golpe', 56.1, 0.5], ['whoosh', 56.05, 0.6], ['whoosh', 57.42, 0.36], ['viento', 57.6, 0.22], ['whoosh', 60.92, 0.36], ['pasto', 62.28, 0.6], ['pasto', 62.6, 0.4], ['whoosh', 63.7, 0.36], ['viento', 63.8, 0.12], ['click', 66.42, 0.5], ['whoosh', 68.68, 0.45], ['viento', 68.8, 0.45], ['whoosh', 69.6, 0.32], ['whoosh', 71.42, 0.42], ['whoosh', 72.1, 0.32], ['whoosh', 72.7, 0.32], ['bien', 73.25, 0.5], ['whoosh', 74.05, 0.42], ['campana', 74.95, 0.4], ['whoosh', 77.0, 0.36], ['viento', 77.1, 0.2], ['whoosh', 79.36, 0.36], ['viento', 79.5, 0.12], ['whoosh', 82.42, 0.32]]
  });
  function SERIO(t) {
    return {
      boca: 'seria',
      cejas: 0.6,
      parpado: C.parpado(t, 0.4)
    };
  }
})(window);
