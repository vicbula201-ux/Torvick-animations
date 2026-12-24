/* GENERADO por compilar.js desde malecon-3d.jsx — no editar a mano. */
/* ============================================================
   EL GRAN MALECON DEL RIO, BARRANQUILLA (diciembre de 2026) — id: malecon-3d
   Un lugar para correr, en el estilo cine y con la voz de Victor. El escenario esta en cine-malecon.jsx, hecho mirando sus fotos.
   Datos: 5,5 km de Puerta de Oro a la Aleta del Tiburon (El Heraldo y Publimetro, julio de 2024; El Tiempo); dos idas y
   vueltas son 22 km (la media maraton, 21,1) y cuatro son 44 (la maraton, 42,2): por eso en pantalla va "≈". La estatua de Shakira
   mide 6,5 m (2023) y la de Sofia Vergara 7,5 m (2025, Yino Marquez); la Luna del Rio, 65 m y 44 cabinas (diciembre de 2025).
   La altura de la Aleta no se pone: las fuentes no coinciden.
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
    curva = C.curva,
    azar = C.azar,
    LUZ = C.LUZ,
    G = C.G,
    P = C.pieza,
    pon = P.pon;
  var k = C.kit('malecon-3d', {}),
    Z = k.Z,
    TOR = k.TOR,
    plano = k.plano;
  var de = function (o) {
      return Object.assign({}, TOR, o);
    },
    AB = de({
      manoL: 'abierta',
      manoR: 'abierta'
    });
  var SER = function (t) {
      return {
        boca: 'seria',
        cejas: 0.5,
        parpado: C.parpado(t, 0.4)
      };
    },
    ESF = function (t) {
      return {
        boca: 'dientes',
        cejas: 0.9,
        parpado: 0.25 + 0.2 * Math.sin(t * 9)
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
    FELIZ = function () {
      return {
        boca: 'abierta',
        abre: 0.7,
        feliz: true,
        cejas: 0.1,
        parpado: 0
      };
    },
    GUAU = function (t) {
      return {
        boca: 'o',
        abre: 0.45,
        cejas: -0.4,
        alza: 0.8,
        parpado: 0
      };
    };
  var CERO = function () {
    return 0;
  };
  function parado(u, o) {
    return C.parado(u, Object.assign({
      ancho: 0.14,
      peso: 0,
      suelo: CERO
    }, o || {}));
  }
  // la gente del malecon
  var ROPA = [{
      camiseta: 0x3F7FA8,
      short: 0xE8DCC0,
      zapato: 0xF4F1EA
    }, {
      camiseta: 0xE07A2B,
      short: 0x2B4FA0,
      zapato: 0xD9362B
    }, {
      camiseta: 0xD9362B,
      short: 0x26272B,
      zapato: 0xF4F1EA
    }, {
      camiseta: 0x14905F,
      short: 0xC9A46F,
      zapato: 0x26272B
    }, {
      camiseta: 0xE07A2B,
      short: 0x2B3550,
      zapato: 0xF4F1EA
    }],
    PELO = [0x2A1C14, 0x3A2A20, 0x17110E, 0x4A3322, 0x2A1C14];
  function otro(i, mas) {
    return Object.assign({
      gorra: false,
      pelo: PELO[i % 5],
      manoL: 'relajada',
      manoR: 'relajada',
      mochila: false,
      dorsal: false,
      polainas: false,
      colores: ROPA[i % 5]
    }, mas || {});
  }
  // alguien que camina de z0 hacia +z (va = 1) o -z (va = -1)
  function anda(i, x, z0, va, v) {
    var A = C.actor(C.CAMINA, {
      v: v || 1.3,
      f: 0.88,
      suelo: CERO,
      ruta: function (s) {
        return [x, z0 + va * s];
      },
      fase: i * 0.31
    });
    return {
      modelo: otro(i),
      lejos: true,
      pose: function (u) {
        return C.locomocion(u + 3 + i, A);
      }
    };
  }

  /* ---------------- el malecon alrededor de z ---------------- */
  function lug(q) {
    return C.SITIO.malecon(q.z || 0, Object.assign(q.plaza ? {
      alto: C.altoMalecon
    } : {}, q.lug));
  }
  function decorado(q, ob, u, t, F, qq, ac) {
    var z = q.z || 0,
      T = q.tramo || [-48, 72];
    G.paseo(ob, z + T[0], z + T[1], q.pa);
    G.fondo(ob, t, q.fo);
    if (q.obj) q.obj(ob, u, t, F, qq, ac);
  }
  function toma(a, b, n, q) {
    plano(a, b, n, 'malecon', Object.assign({
      luz: LUZ.malecon
    }, q, {
      lugar: lug(q),
      sinSitio: true,
      obj: function (ob, u, t, F, qq, ac) {
        decorado(q, ob, u, t, F, qq, ac);
      }
    }));
  }
  function habla(a, b, n, q) {
    k.habla(a, b, n, 'malecon', Object.assign({
      luz: LUZ.malecon
    }, q, {
      lugar: lug(q),
      sinSitio: true,
      obj: function (ob, u, t, F, qq, ac) {
        decorado(q, ob, u, t, F, qq, ac);
      }
    }));
  }
  function corre(a, b, n, q) {
    Z.pista(a, b, n, Object.assign({
      luz: LUZ.malecon,
      sombraR: 2.8,
      cara: function (t) {
        return {
          boca: 'sonrisa',
          cejas: 0.2,
          parpado: C.parpado(t, 0.3)
        };
      }
    }, q, {
      lugar: lug(q),
      corr: Object.assign({
        alto: CERO,
        v: 3.3,
        f: 1.44,
        z: q.z || 0,
        x: 1.5,
        modelo: Object.assign({}, TOR, {
          fino: true
        }),
        parche: C.LISO
      }, q.corr || {}),
      otros: (q.otros || []).map(function (o, i) {
        return Object.assign({
          alto: CERO,
          v: 3.2,
          f: 1.4 + 0.03 * i,
          modelo: otro(i, {
            lejos: true,
            manoL: 'puno',
            manoR: 'puno'
          }),
          parche: C.LISO
        }, o);
      }),
      objetos: function (u, t, ob, F, to, qq, ac) {
        decorado(q, ob, u, t, F, qq, ac);
      },
      cam: function (g, qq, t, F, to, u) {
        var c = q.cam([g[0], 0, g[2]], qq, t, u),
          m = C.mano(t, c.mano == null ? 0.022 : c.mano, 5);
        return Object.assign({
          fov: 52,
          ap: 0.004,
          foco: ve.largo(sub(c.p, [g[0], 1, g[2]])),
          libre: true
        }, c, {
          p: add(c.p, m)
        });
      }
    }));
  }
  var TARDE = Object.assign({}, LUZ.maleconTarde, {
    sol: [-0.62, 0.26, 0.60],
    ambK: 0.70
  });
  var LUNA = [54, 0, 118],
    ALETA = [30, 0, 236];

  /* ============================================================
     1 · EL GANCHO
     ============================================================ */
  corre(0, 1.50, 'gancho', {
    z: 60,
    luz: LUZ.maleconAlba,
    tramo: [-120, 24],
    corr: {
      x: 0.4
    },
    otros: [{
      x: -1.5,
      z: 57.4
    }, {
      x: 2.3,
      z: 56.2
    }],
    fo: {
      barco: false
    },
    obj: function (ob, u, t) {
      G.luna(ob, 'lu', [34, 0, -36], 0, t);
    },
    cam: function (g, q) {
      return {
        p: [g[0] + lerp(-1.15, 0.55, q), lerp(0.40, 0.75, q), g[2] + lerp(3.3, 2.5, q)],
        m: [g[0] + 0.15, 1.22, g[2]],
        fov: 56,
        rola: lerp(-5, 2, q)
      };
    }
  });
  corre(1.50, 4.04, 'el lugar', {
    z: 0,
    luz: LUZ.maleconAlba,
    tramo: [-24, 216],
    corr: {
      x: 0.6,
      v: 3.4
    },
    otros: [{
      x: -1.8,
      z: -4
    }, {
      x: 2.9,
      z: 3
    }],
    fo: {
      barco: [-60, 60]
    },
    obj: function (ob, u, t) {
      G.luna(ob, 'lu', LUNA, 0, t);
      G.aleta(ob, 'al', ALETA, 0, {
        solo: true
      });
      G.caiman(ob, 'ca', [14, 0, 66], -24, {
        solo: true
      });
    },
    cam: function (g, q) {
      var e = suave(0, 1, q);
      return {
        p: [lerp(-0.6, -21, e), lerp(1.5, 17, e), g[2] + lerp(-4.0, -25, e)],
        m: [lerp(1.6, 9, e), lerp(2.0, 4.5, e), g[2] + lerp(9, 42, e)],
        fov: lerp(56, 62, e),
        ap: 0.002
      };
    }
  });

  /* ============================================================
     2 · DONDE QUEDA
     ============================================================ */
  habla(4.04, 6.23, 'el nombre', {
    z: 0,
    p: [-0.30, 0, 0.5],
    rumbo: 6,
    tramo: [-96, 24],
    pa: {
      sinPoste: true
    },
    retoca: function (p, T, v) {
      var s = C.sitio([-0.30, 0, 0.5], 6),
        a = suave(4.0, 4.5, T);
      return C.lleva(p, 'L', s.w(0.40, 1.70 + 0.02 * v, 0.16), a, {
        polo: s.d(0.8, -0.8, -0.3),
        dedos: s.d(0.45, 0.9, -0.05),
        pulgar: s.d(-0.6, 0.35, 0.4)
      });
    },
    obj: function (ob, u, t) {
      var S = C.senal('gm', [['GRAN', 0.34, '#FFFFFF', '', 0.20], ['MALECÓN', 0.34, '#FFD400', '', 0.52], ['DEL RÍO', 0.24, '#FFFFFF', '', 0.83]], 2.3, 1.45, {
        y: 2.12,
        postes: 2,
        fondo: '#0E5A78',
        borde: '#FFFFFF',
        r: 0.06
      });
      C.ponSenal(ob, 'gm', S, [0.12, 0, -0.75], 0, 1);
      G.luna(ob, 'lu', [40, 0, -82], 0, t);
    },
    cam: [[0.65, 1.25, 5.4], [0.05, 1.92, 0], [0.15, 1.35, 4.7], [0.05, 1.98, 0], 50]
  });
  Z.escena(6.23, 8.72, 'el mapa', {
    luz: Object.assign({}, LUZ.tropico || LUZ.malecon, {
      dens: 0.0006
    }),
    lugar: C.SITIO.mapa,
    figuras: [],
    sombra: function () {
      return [C.BAQ[0] * 0.5, 0, C.BAQ[2] * 0.5, 9];
    },
    objetos: function (u, t, ob) {
      G.colombia(ob, u);
      var e = clamp((t - 6.95) / 0.32, 0, 1),
        y = 0.20 + 5 * (1 - e) * (1 - e) + 0.10 * Math.abs(Math.sin((t - 7.27) * 9)) * Math.exp(-(t - 7.27) * 5) * (t > 7.27 ? 1 : 0);
      if (t > 6.95) pon(ob, 'pin', function () {
        return C.juntar([P.torno([[0, 0], [0.10, 0.22], [0.42, 0.85], [0.47, 1.10], [0.40, 1.36], [0.22, 1.54], [0, 1.60]], 0xD9362B, 12, null, null, 40), P.bola(0.22, 0xF4F1EA, 12, [0, 1.12, 0.30])]);
      }, C.Mt([C.BAQ[0], y, C.BAQ[2]], 0, 0.62), {
        linea: 0.0013
      });
      var r = (t - 7.27) * 1.6;
      if (r > 0) [0, 0.55].forEach(function (d, i) {
        var w = (r - d) % 1.1;
        if (w > 0) pon(ob, 'on' + i, function () {
          return C.juntar([{
            geo: new global.THREE.TorusGeometry(1, 0.045, 6, 60),
            color: 0xFFC800,
            tipo: 7,
            r: [90, 0, 0]
          }]);
        }, C.Mt([C.BAQ[0], 0.27, C.BAQ[2]], 0, [0.15 + 0.75 * w, 1.2 * (1.1 - w), 0.15 + 0.75 * w]), {
          g: 'onda',
          linea: 0,
          sombra: false
        });
      });
    },
    cam: function (q) {
      var e = suave(-0.05, 0.85, q);
      return {
        p: [lerp(-1.5, C.BAQ[0] + 0.7, e), lerp(23, 4.0, e), lerp(9.5, C.BAQ[2] + 5.6, e)],
        m: [lerp(-0.6, C.BAQ[0], e), 0.2, lerp(-0.8, C.BAQ[2] - 0.35, e)],
        fov: 44,
        ap: 0.0025,
        libre: true
      };
    }
  });
  corre(8.72, 11.18, 'el rio', {
    z: 10,
    tramo: [-24, 48],
    corr: {
      x: -4.6,
      z: 10,
      v: 3.2
    },
    otros: [{
      x: -2.6,
      z: 5.5
    }],
    luz: Object.assign({}, LUZ.malecon, {
      sol: [-0.55, 0.46, 0.52]
    }),
    fo: {
      barco: [-46, -44],
      vb: 4
    },
    cam: function (g, q) {
      return {
        p: [lerp(-13.5, -11.2, q), lerp(2.6, 1.7, q), g[2] + lerp(10.5, 7.6, q)],
        m: [lerp(-6.6, -5.9, q), lerp(0.35, 0.55, q), g[2] - 1.5],
        fov: 52,
        ap: 0.003
      };
    }
  });

  /* ============================================================
     3 · CINCO KILOMETROS Y MEDIO
     ============================================================ */
  corre(11.18, 14.96, 'cinco y medio', {
    z: 100,
    tramo: [-24, 96],
    corr: {
      x: 1.4,
      v: 3.6
    },
    sudor: 0.3,
    otros: [{
      x: 3.1,
      z: 97.2
    }, {
      x: 3.0,
      z: 108,
      v: 2.6
    }],
    fo: {
      barco: false
    },
    cam: function (g, q) {
      return {
        p: [g[0] - lerp(3.9, 3.4, q), lerp(0.85, 1.2, q), g[2] + lerp(1.9, 0.3, q)],
        m: [g[0], 1.42, g[2] + 0.25],
        fov: 52
      };
    }
  });
  toma(14.96, 17.50, 'puerta de oro', {
    z: 0,
    plaza: true,
    tramo: [-24, 24],
    pa: {
      pelado: [-24],
      sinFarol: true
    },
    cara: SER,
    pose: function (u) {
      var p = parado(u, {
          p: [0.35, 0, 0],
          rumbo: -22
        }),
        s = C.sitio([0.35, 0, 0], -22),
        b = 0.5 + 0.5 * Math.sin(u * 9);
      p.pelvis[0] += 10;
      p.torax[0] += 8;
      p.cabeza[0] -= 14;
      C.lleva(p, 'L', s.w(0.24, 1.18 + 0.03 * b, 0.30), 1, {
        polo: s.d(0.8, -0.4, -0.8),
        dedos: s.d(-0.35, 0.6, 0.7),
        pulgar: s.d(-0.4, 0.7, -0.5)
      });
      C.lleva(p, 'R', s.w(-0.30, 0.98 - 0.03 * b, -0.12), 1, {
        polo: s.d(-0.5, 0.1, -1),
        dedos: s.d(-0.05, -0.75, 0.65),
        pulgar: s.d(0.5, 0.4, 0.5)
      });
      return p;
    },
    obj: function (ob, u, t) {
      G.puertaOro(ob, 'po', [21.5, 0, -37], -25, 0.50);
      G.ondaVerde(ob, 'ov', [0, 0, -24], 90, 1);
      pon(ob, 'pop', function () {
        return C.palmeras([[9.2, -21, 5.6, 2], [13.5, -23.5, 5.2, 4], [32, -12, 6.6, 7], [36, -16, 6.6, 9], [19, -10, 4.6, 12]], CERO, {
          lod: 1
        });
      }, null, {
        linea: 0.0009
      });
      pon(ob, 'pob', function () {
        var L = [],
          i;
        for (i = 0; i < 26; i++) {
          var bx = 8.5 + 25 * azar(i * 1.9);
          L.push([bx, -26 + 0.47 * (bx - 8.5) - 0.3 + 3.2 * azar(i * 3.1), 0.45 + 0.55 * azar(i * 4.3), i]);
        }
        return C.arbustos(L, CERO);
      }, null, {
        linea: 0.0010
      });
      pon(ob, 'linea', function () {
        var L = [],
          i;
        for (i = 0; i < 28; i++) [0, 1].forEach(function (j) {
          L.push(P.caja(0.5, 0.012, 0.5, (i + j) % 2 ? 0x26272B : 0xF4F1EA, 0, [-6.75 + i * 0.5, 0.004, 0.9 + j * 0.5]));
        });
        return C.juntar(L);
      }, null, {
        linea: 0
      });
    },
    cam: [[-6.2, 5.2, 7.6], [14.5, 3.6, -20], [-2.9, 1.1, 3.9], [15.5, 4.9, -20], [56, 58], 6,, 0.02, 0.003]
  });
  // la glorieta de la Aleta: el rio queda a la izquierda y Tor corre por los sectores
  var ROMPOY = [32.5, 0, 6],
    LUGR = function () {
      var v = C.SITIO.verde(36);
      return {
        alto: v.alto,
        largo: v.largo,
        ancho: v.ancho
      };
    };
  function afuera(ob) {
    pon(ob, 'afu-pal', function () {
      var L = [],
        i;
      for (i = 0; i < 26; i++) {
        var a = i / 26 * 6.2832,
          r = 60 + 16 * azar(i * 3.1),
          x = ROMPOY[0] + Math.cos(a) * r,
          z = ROMPOY[2] + Math.sin(a) * r;
        if (x < -17) continue;
        L.push([x, z, 6.4 + 3 * azar(i * 1.7), i + 4]);
      }
      return C.palmeras(L, CERO, {
        lod: 1
      });
    }, null, {
      linea: 0.0009
    });
    pon(ob, 'afu-arb', function () {
      var L = [],
        i;
      for (i = 0; i < 34; i++) {
        var a = i / 34 * 6.2832 + 0.1,
          r = 64 + 34 * azar(i * 2.3),
          x = ROMPOY[0] + Math.cos(a) * r,
          z = ROMPOY[2] + Math.sin(a) * r;
        if (x < -16) continue;
        L.push([x, z, 6 + 4 * azar(i * 5.1), i * 2 + 3]);
      }
      return C.arboles(L, CERO);
    }, null, {
      linea: 0
    });
  }
  corre(17.50, 20.10, 'la aleta', {
    z: -2,
    plaza: true,
    lug: LUGR(),
    tramo: [-96, 120],
    pa: {
      corre: -29,
      sinVerde: true,
      sinFarol: true
    },
    corr: {
      x: 0.6,
      v: 3.6
    },
    luz: Object.assign({}, LUZ.malecon, {
      sol: [-0.55, 0.58, -0.40]
    }),
    fo: {
      corre: -29,
      barco: [-96, 30]
    },
    obj: function (ob) {
      G.aleta(ob, 'al', ROMPOY, -90, {
        libre: 3.1416
      });
      afuera(ob);
    },
    cam: function (g, q) {
      var e = suave(-0.02, 0.92, q);
      return {
        p: [g[0] + lerp(-36, -5.6, e), lerp(38, 1.9, Math.pow(e, 0.8)), g[2] + lerp(-36, -0.9, e)],
        m: [lerp(28, 26, e), lerp(3, 11.5, e), lerp(6, 6.2, e)],
        fov: lerp(56, 70, e),
        ap: 0.0014,
        foco: lerp(60, 6, e)
      };
    }
  });

  /* ============================================================
     4 · MEDIA MARATON Y MARATON
     ============================================================ */
  habla(20.10, 22.98, 'media', {
    z: 40,
    p: [0.3, 0, 40],
    rumbo: -10,
    tramo: [-96, 24],
    pa: {
      sinPoste: true
    },
    sudor: 0.3,
    fo: {
      barco: [-46, 2]
    },
    retoca: function (p, T, v) {
      var s = C.sitio([0.3, 0, 40], -10);
      C.lleva(p, 'L', s.w(0.10, 1.26 + 0.01 * v, 0.30), 1, {
        polo: s.d(0.7, -1, -0.2),
        dedos: s.d(-1, 0.10, 0.25),
        pulgar: s.d(0.1, 1, 0)
      });
      C.lleva(p, 'R', s.w(-0.33, 1.17 + 0.05 * v, 0.33), 1, {
        polo: s.d(-0.8, -1, -0.3),
        dedos: s.d(-0.10, 0.30, 1),
        pulgar: s.d(-1, 0.45, 0)
      });
      p.cabeza[1] += 2;
      return p;
    },
    cam: [[-1.7, 1.42, 42.7], [0.25, 1.36, 40], [-0.9, 1.45, 42.45], [0.25, 1.38, 40], 48]
  });
  function maqueta(a, b, n, carriles, t0, t1, luz, cam) {
    Z.escena(a, b, n, {
      luz: luz,
      lugar: C.SITIO.maqueta,
      figuras: [],
      sombra: function () {
        return [0, 0, 0, 34];
      },
      objetos: function (u, t, ob) {
        G.maqueta(ob, t, {
          vueltas: carriles * suave(0, 1, clamp((t - t0) / (t1 - t0), 0, 1)) + 0.001,
          carriles: carriles,
          pin: 1.5
        });
      },
      cam: function (q, t) {
        var e = suave(-0.05, 1.05, q);
        return {
          p: mez(cam[0], cam[2], e),
          m: mez(cam[1], cam[3], e),
          fov: cam[4],
          ap: 0.0012,
          libre: true
        };
      }
    });
  }
  var LMQ = Object.assign({}, LUZ.malecon, {
    dens: 0.0004,
    sol: [0.45, 0.72, -0.40]
  });
  maqueta(22.98, 25.50, 'dos idas', 4, 23.35, 25.25, LMQ, [[-13, 27, -48], [0.6, 0, -3], [-7, 31, -46], [0.6, 0, -2], 46]);
  corre(25.50, 27.50, 'maraton', {
    z: 80,
    luz: LUZ.maleconTarde,
    tramo: [-24, 96],
    corr: {
      x: 0.6,
      v: 3.3
    },
    sudor: 1,
    cara: ESF,
    otros: [{
      x: 2.3,
      z: 77.5
    }, {
      x: -1.3,
      z: 76.4
    }],
    fo: {
      barco: [-90, -40]
    },
    cam: function (g, q) {
      return {
        p: [g[0] + lerp(1.5, 0.7, q), lerp(1.55, 1.35, q), g[2] + lerp(2.1, 2.5, q)],
        m: [g[0] - 0.05, 1.40, g[2]],
        fov: 50,
        rola: lerp(3, -3, q)
      };
    }
  });
  maqueta(27.50, 30.23, 'cuatro idas', 8, 27.70, 29.95, Object.assign({}, LMQ, {
    sol: [0.6, 0.55, 0.45],
    solC: 0xFFE2B8
  }), [[14, 25, -47], [0.8, 0, -3], [9, 31, -45], [0.6, 0, -2], 46]);

  /* ============================================================
     5 · LAS ESTATUAS, LA LUNA Y LA ALETA
     ============================================================ */
  corre(30.23, 32.40, 'el recorrido', {
    z: 200,
    tramo: [-24, 144],
    corr: {
      x: 2.2,
      v: 3.7
    },
    otros: [{
      x: 0.2,
      z: 209,
      v: 2.7
    }, {
      x: 3.4,
      z: 213,
      v: 2.8
    }, {
      x: -2.2,
      z: 196,
      v: 3.9
    }],
    obj: function (ob, u, t) {
      G.luna(ob, 'lu', [52, 0, 292], 0, t);
    },
    cam: function (g, q) {
      var e = suave(0, 1, q);
      return {
        p: [g[0] + lerp(4.4, -2.9, e), lerp(3.6, 1.5, e), g[2] + lerp(-5.5, -4.3, e)],
        m: [g[0] + lerp(-0.4, 0.75, e), lerp(1.2, 1.7, e), g[2] + lerp(4, 3.4, e)],
        fov: 58,
        rola: lerp(5, -2, e),
        ap: 0.003
      };
    }
  });
  // Tor al pie de la estatua, mirando hacia arriba: da la escala
  function mira(p, ry, al) {
    return function (u) {
      var q = parado(u, {
          p: p,
          rumbo: ry
        }),
        s = C.sitio(p, ry),
        a = suave(-0.4, 0.25, u);
      q.cabeza[0] -= 22;
      q.cuello[0] -= 14;
      q.torax[0] -= 6;
      if (al) C.lleva(q, al, s.w((al === 'L' ? 1 : -1) * 0.36, 1.62, 0.34), a, {
        polo: s.d(al === 'L' ? 0.7 : -0.7, -0.9, -0.1),
        dedos: s.d(al === 'L' ? 0.25 : -0.25, 0.8, 0.6),
        pulgar: s.d(al === 'L' ? -0.8 : 0.8, 0.3, -0.2)
      });
      return q;
    };
  }
  toma(32.40, 33.90, 'shakira', {
    z: 0,
    plaza: true,
    tramo: [-72, 48],
    pa: {
      pelado: [-24, 0],
      sinPoste: true
    },
    modelo: AB,
    cara: GUAU,
    pose: mira([3.0, 0, 2.0], 205, 'R'),
    sombra: function () {
      return [2.0, 0, 0, 6];
    },
    obj: function (ob, u, t) {
      G.plazaE(ob, 'pl', [1.0, 0, -1.2], 5.0, 0xD9DCDD);
      G.shakira(ob, 'sh', [0.7, 0.03, -1.2], 0);
    },
    cam: [[-2.3, 0.9, 8.2], [0.9, 3.0, -1], [-0.6, 1.5, 9.2], [1.0, 3.35, -1], [54, 52], 9.4,, 0.02, 0.003]
  });
  toma(33.90, 35.02, 'sofia', {
    z: 0,
    plaza: true,
    tramo: [-72, 48],
    pa: {
      pelado: [-24, 0],
      sinPoste: true
    },
    modelo: AB,
    cara: BIEN,
    pose: mira([-1.9, 0, 2.0], 150, 'L'),
    sombra: function () {
      return [0, 0, 0, 6];
    },
    luz: Object.assign({}, LUZ.malecon, {
      sol: [-0.35, 0.62, 0.62]
    }),
    obj: function (ob, u, t) {
      G.plazaE(ob, 'pr', [0.7, 0, -1.2], 5.2, 0xD9566A);
      G.sofia(ob, 'so', [0.7, 0.03, -1.2], 0);
      G.sombrilla(ob, 's1', [8.6, 0, -9], 0xF4F1EA, 0xF4F1EA, 1.3);
      G.sombrilla(ob, 's2', [11.6, 0, -11], 0xF4F1EA, 0xF4F1EA, 1.3);
    },
    cam: [[2.9, 1.0, 8.6], [0.7, 3.5, -1], [1.5, 1.7, 9.4], [0.7, 3.75, -1], [54, 54], 9.8,, 0.02, 0.003]
  });
  toma(35.02, 37.38, 'luna', {
    z: 0,
    plaza: true,
    tramo: [-24, 72],
    pa: {
      pelado: [0, 24, 48]
    },
    figs: [{
      modelo: AB,
      pose: mira([-1.6, 0, 1.0], 20, 'L'),
      cara: GUAU
    }],
    sombra: function () {
      return [0, 0, 0, 5];
    },
    obj: function (ob, u, t) {
      G.luna(ob, 'lu', [16, 0, 58], 180, t, {
        fase: 0.05
      });
    },
    cam: [[-3.6, 0.7, -5.2], [6.5, 15, 40], [-2.2, 1.0, -4.2], [7.5, 20, 40], [66, 70], 6.5,, 0.02, 0.0018]
  });
  var CONF = C.papelitos;
  // de noche, con la bandera de Colombia encendida en la Aleta: entra por el paso de la glorieta y levanta los brazos
  corre(37.38, 40.69, 'al final', {
    z: -47,
    plaza: true,
    luz: LUZ.maleconNoche,
    lug: function () {
      var v = C.SITIO.verde(58);
      return {
        alto: v.alto,
        largo: [-20, 26],
        ancho: v.ancho
      };
    }(),
    tramo: [-96, 96],
    pa: {
      corre: -51,
      sinVerde: true,
      noche: true,
      sinFarol: true
    },
    corr: {
      x: 0.2,
      v: 3.0,
      retoca: function (p, u) {
        return C.festeja(p, u, suave(1.5, 2.1, u), {
          vel: 7
        });
      }
    },
    cara: function (t) {
      return t > 38.4 ? FELIZ(t) : BIEN(t);
    },
    fo: {
      corre: -51,
      barco: [-130, 30]
    },
    obj: function (ob) {
      G.aleta(ob, 'al', [0, 0, 0], 180, {
        bandera: true,
        noche: true
      });
      pon(ob, 'cam-n', function () {
        var L = [],
          i;
        for (i = 0; i < 40; i++) L.push([(i % 2 ? 1 : -1) * (56 + 30 * azar(i * 2.1)), -40 + 120 * azar(i * 3.7), 6 + 3 * azar(i * 1.3), i]);
        return C.palmeras(L.filter(function (q) {
          return q[0] > -40;
        }), CERO, {
          lod: 1
        });
      }, null, {
        linea: 0.0009
      });
    },
    luces: function (F) {
      var o = (F[0] || F).pelvis.o;
      return [{
        p: [o[0] - 1.6, o[1] + 2.0, o[2] - 2.2],
        alcance: 6,
        color: 0xFFE0B0,
        k: 1.7,
        dir: [0, -1, 0],
        cono: -1
      }, {
        p: [o[0] + 1.5, o[1] + 1.8, o[2] + 3.0],
        alcance: 7,
        color: 0xFFD860,
        k: 1.5,
        dir: [0, -1, 0],
        cono: -1
      }];
    },
    cam: function (g, q) {
      var e = suave(0, 1, q);
      return {
        p: [g[0] + lerp(-0.9, 0.6, e), lerp(1.2, 2.0, e), g[2] + lerp(-3.8, -5.6, e)],
        m: [g[0] + lerp(0.1, 0.0, e), lerp(7.0, 12.6, e), g[2] + lerp(24, 34, e)],
        fov: lerp(66, 74, e),
        ap: 0.0018,
        foco: 4.6
      };
    }
  });

  /* ============================================================
     6 · PARQUES, ZONAS VERDES, CANCHAS, SENDEROS
     ============================================================ */
  // un lugar abierto: el paseo y el rio quedan al fondo, corridos r metros
  function verde(a, b, n, r, q) {
    plano(a, b, n, 'malecon', Object.assign({
      luz: LUZ.malecon
    }, q, {
      lugar: Object.assign(C.SITIO.verde(r), q.lug),
      sinSitio: true,
      obj: function (ob, u, t, F, qq, ac) {
        if (q.paseo !== false) G.paseo(ob, -72, 72, {
          corre: -r + 7,
          sinVerde: true
        });
        G.fondo(ob, t, {
          corre: -r + 7,
          barco: [-r - 60, -30]
        });
        pon(ob, 'vd-pal' + r, function () {
          var L = [],
            i;
          for (i = 0; i < 16; i++) L.push([-r + 17 + 4 * azar(i * 3.1), -70 + i * 9.3, 6.6 + 3 * azar(i * 1.7), i + 4]);
          for (i = 0; i < 10; i++) L.push([17 + 12 * azar(i * 2.1), -46 + i * 9.5, 6.4 + 3 * azar(i * 2.7), i + 44]);
          return C.palmeras(L, CERO, {
            lod: 1
          });
        }, null, {
          linea: 0.0009
        });
        pon(ob, 'vd-arb' + r, function () {
          return C.arboles([[19, -14, 8, 3], [24, 6, 9, 5], [-r + 21, -27, 7.5, 7], [20, 26, 8, 9], [30, -30, 9, 11], [10, -32, 8.5, 13], [-6, -36, 9, 15], [2, 38, 8, 17]], CERO);
        }, null, {
          linea: 0
        });
        pon(ob, 'vd-bus' + r, function () {
          var L = [],
            i;
          for (i = 0; i < 46; i++) L.push([(i % 2 ? 15 : -r + 16) + 5 * azar(i * 3.3), -40 + 80 * azar(i * 1.9), 0.4 + 0.7 * azar(i * 5.1), i]);
          return C.arbustos(L, CERO);
        }, null, {
          linea: 0.0010
        });
        if (q.obj) q.obj(ob, u, t, F, qq, ac);
      }
    }));
  }
  // el tobogan: 0 arriba .. 1 abajo
  var TB = function (u) {
    return 0.02 + 1.07 * suave(-0.15, 2.05, u) - 0.005;
  };
  function baja(u) {
    var w = TB(u),
      c = C.TOBO(w),
      f = C.TOBO(Math.min(w + 0.23, 1.4)),
      d = C.TOBO(w + 0.02),
      an = Math.atan2(c[1] - d[1], d[2] - c[2]) / C.G2R,
      al = 0.10 * suave(0.80, 1.08, w),
      q = {
        o: [0, c[1] + 0.150 + al, c[2]],
        rumbo: 0,
        pelvis: [an * 0.55 - 10, 0, 0],
        abdomen: [3, 0, 0],
        torax: [5, 0, 0],
        cuello: [2, 0, 0],
        cabeza: [-an * 0.3, 0, 0]
      };
    [['L', 1], ['R', -1]].forEach(function (n) {
      var s = n[1];
      q['pie' + n[0]] = {
        p: [s * 0.13, f[1] + 0.135 + al, f[2] - 0.02],
        cab: an * 0.6 - 24,
        gira: s * 4,
        polo: [s * 0.15, 1, 0.35]
      };
      q['brazo' + n[0]] = {
        flex: 158 + 8 * Math.sin(u * 13 + s),
        abre: 26,
        codo: 22,
        adentro: 0.2,
        giro: 0,
        muneca: [0, 0]
      };
    });
    return q;
  }
  verde(40.69, 43.02, 'parque', 26, {
    figs: [{
      modelo: AB,
      pose: baja,
      cara: FELIZ
    }, {
      modelo: otro(3),
      lejos: true,
      pose: function (u) {
        var p = parado(u, {
          p: [-2.3, 0, 2.9],
          rumbo: 120
        });
        return C.festeja(p, u, 1, {
          vel: 8
        });
      },
      cara: FELIZ
    }],
    sombra: function () {
      return [0, 0, 1.4, 4];
    },
    obj: function (ob) {
      G.parque(ob);
    },
    desde: 0.12,
    cam: function (q, t) {
      var w = C.TOBO(TB(t - 40.69 + 0.12)),
        e = suave(0, 1, q),
        m = C.mano(t, 0.014, 3);
      return {
        p: add([lerp(3.2, 2.5, e), lerp(1.25, 0.95, e), lerp(5.6, 7.0, e)], m),
        m: [0.15, w[1] * 0.62 + 0.62, w[2] * 0.9],
        fov: 52,
        ap: 0.004,
        foco: lerp(5.4, 4.4, e),
        libre: true
      };
    }
  });
  verde(43.02, 43.90, 'zonas verdes', 22, {
    paseo: true,
    modelo: de({
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    cara: BIEN,
    pose: function (u) {
      var r = Math.sin(u * 2),
        q = {
          o: [0, 0.118, 0],
          rumbo: 0,
          pelvis: [6, 0, 0],
          abdomen: [10, 0, 0],
          torax: [14 + 2 * r, 0, 0],
          cuello: [-8, 0, 0],
          cabeza: [-12, 0, 0]
        };
      [['L', 1], ['R', -1]].forEach(function (n) {
        var s = n[1];
        q['pie' + n[0]] = {
          p: [s * 0.36, 0.085, 0.76],
          cab: -6,
          gira: s * 14,
          polo: [s * 0.2, 1, 0.1]
        };
        q['brazo' + n[0]] = {
          p: [s * 0.31, 0.29 - 0.01 * r, 0.60],
          polo: [s, -0.1, -0.6],
          dedos: norma([-s * 0.1, -0.3, 1]),
          pulgar: norma([-s, 0.4, 0])
        };
      });
      return q;
    },
    sombraR: 2.6,
    obj: function (ob) {
      pon(ob, 'manta', function () {
        return C.juntar([P.caja(1.5, 0.012, 1.9, 0xE07A2B, 2, [0, 0.0, 0.35]), P.caja(1.3, 0.013, 1.7, 0xF2B84A, 2, [0, 0.001, 0.35])]);
      }, null, {
        linea: 0.0012
      });
      pon(ob, 'pastito', function () {
        return C.matas(3400, 9, -4.5, 5, -6, 3.2, CERO, {
          h: [0.05, 0.13],
          tonos: [0x5E9636, 0x7FAF44, 0x4C842E],
          evita: function (x, z) {
            return Math.abs(x) < 0.95 && z > -0.9 && z < 1.6;
          }
        });
      }, null, {
        linea: 0,
        sombra: false
      });
    },
    cam: [[1.9, 0.75, 3.3], [0, 0.70, 0.1], [1.5, 0.75, 3.2], [0, 0.70, 0.1], 50]
  });
  // el tiro: la pelota sale de las manos y entra en el aro (z 13,2, y 3,05)
  var TI = 0.50,
    VU = 0.62,
    PB = [0.35, 0, 8.7];
  function bola(u) {
    var s = [PB[0], lerp(1.30, 2.28, suave(0.18, TI, u)), PB[2] + lerp(0.36, 0.26, suave(0.18, TI, u))];
    if (u <= TI) return s;
    var w = (u - TI) / VU;
    if (w < 1) {
      var A = [PB[0], 2.28, PB[2] + 0.26],
        B = [0, 3.10, 13.20];
      return [lerp(A[0], B[0], w), lerp(A[1], B[1], w) + 1.15 * 4 * w * (1 - w), lerp(A[2], B[2], w)];
    }
    var c = u - TI - VU;
    return [0, Math.max(0.12, 3.10 - 3.6 * c - 2.5 * c * c), 13.20];
  }
  verde(43.90, 45.12, 'cancha', 30, {
    figs: [{
      modelo: de({
        manoL: 'abierta',
        manoR: 'abierta',
        colores: {
          gorra: 0xFFC800,
          camiseta: 0xD9362B
        }
      }),
      cara: SER,
      pose: function (u) {
        var sa = 0.30 * Math.max(0, Math.sin(clamp((u - 0.30) / 0.50, 0, 1) * Math.PI)),
          ag = suave(0.02, 0.22, u) * (1 - suave(0.24, 0.36, u)),
          p = parado(u, {
            p: [PB[0], 0, PB[2]],
            ancho: 0.15
          });
        p.o[1] += sa - 0.16 * ag;
        p.pelvis[0] += 14 * ag;
        ['L', 'R'].forEach(function (n) {
          p['pie' + n].p[1] += sa;
          p['pie' + n].cab = (p['pie' + n].cab || 0) + 32 * Math.min(1, sa * 6);
        });
        var b = bola(Math.min(u, TI));
        b[1] += u <= TI ? 0 : sa * 0.2 - 0.02;
        C.lleva(p, 'R', [b[0] - 0.055, b[1] - 0.085, b[2] - 0.075], 1, {
          polo: [-0.8, 0.1, 0.5],
          dedos: norma([0.12, lerp(0.8, 0.4, suave(TI, TI + 0.1, u)), lerp(0.1, 0.9, suave(TI, TI + 0.1, u))]),
          pulgar: [0.95, 0.1, 0.1]
        });
        C.lleva(p, 'L', [b[0] + lerp(0.135, 0.20, suave(TI, TI + 0.1, u)), b[1] - 0.05, b[2] - 0.02], 1, {
          polo: [0.9, 0, 0.4],
          dedos: norma([0, 1, 0.2]),
          pulgar: norma([-0.2, 0.2, -1])
        });
        p.cabeza[0] -= 18;
        return p;
      }
    }, {
      modelo: otro(0),
      lejos: true,
      pose: function (u) {
        return C.festeja(parado(u, {
          p: [-2.6, 0, 7.6],
          rumbo: 25
        }), u, 1, {});
      },
      cara: FELIZ
    }],
    sombra: function () {
      return [0, 0, 10, 5];
    },
    obj: function (ob, u) {
      G.cancha(ob);
      G.balon(ob, 'ba', C.Mr(bola(u), u * -520, 0, 0));
    },
    desde: 0.20,
    cam: [[2.1, 0.75, 4.6], [0.05, 2.05, 11], [1.5, 0.80, 4.9], [0.0, 2.35, 11], 58, 5.2,, 0.02, 0.003]
  });
  toma(45.12, 47.03, 'senderos', {
    z: 0,
    tramo: [-24, 72],
    figs: [{
      modelo: AB,
      pose: function () {
        var A = C.actor(C.CAMINA, {
          v: 1.35,
          f: 0.90,
          suelo: CERO,
          ruta: function (s) {
            return [10.6 + 0.5 * Math.sin(s * 0.3), s - 2];
          }
        });
        return function (u) {
          var p = C.locomocion(u + 1, A),
            o = p.o,
            w = 0.05 * Math.sin(u * 15);
          return C.lleva(p, 'R', [o[0] - 0.40 + w, 1.74, o[2] + 0.20], suave(0.15, 0.55, u), {
            polo: [-1, -0.3, 0],
            dedos: norma([w * 3, 1, 0.1]),
            pulgar: [1, 0.1, 0.1]
          });
        };
      }(),
      cara: FELIZ
    }, {
      modelo: otro(1),
      lejos: true,
      pose: function (u) {
        return anda(1, 9.3, -4.6, 1, 1.3).pose(u - 3);
      }
    }, {
      modelo: otro(4),
      lejos: true,
      pose: function (u) {
        return anda(4, 11.9, 14, -1, 1.3).pose(u - 6);
      }
    }, {
      modelo: otro(2),
      lejos: true,
      pose: function (u) {
        return anda(2, 11.3, 18, -1, 1.2).pose(u - 4);
      }
    }],
    pa: {
      pelado: [-24, 0, 24, 48],
      sinPoste: true
    },
    lug: {
      alto: C.altoMalecon
    },
    sombra: function (F) {
      return [10.6, 0, 1, 4];
    },
    obj: function (ob) {
      pon(ob, 'sendero', function () {
        var p = [];
        for (var z = -30; z < 74; z += 1.5) p.push([10.6 + 0.5 * Math.sin((z + 2) * 0.3), z]);
        return C.cinta(CERO, p, 3.4, 0xE2C79C, {
          y: 0.004,
          paso: 1
        });
      }, null, {
        linea: 0,
        sombra: false
      });
      pon(ob, 'sen-pal', function () {
        var L = [],
          i;
        for (i = 0; i < 12; i++) {
          L.push([7.9 - 0.3 * azar(i), -22 + i * 7.6, 6.6 + 2.6 * azar(i * 3), i + 21]);
          L.push([13.8 + 0.8 * azar(i * 5), -18 + i * 7.6, 6.8 + 2.4 * azar(i * 7), i + 61]);
        }
        return C.palmeras(L, CERO, {
          lod: 1
        });
      }, null, {
        linea: 0.0009
      });
      pon(ob, 'sen-bus', function () {
        var L = [],
          i;
        for (i = 0; i < 90; i++) L.push([(i % 2 ? 13.4 : 8.0) + (i % 2 ? 1 : -1) * 0.7 * azar(i * 3), -24 + 90 * azar(i * 1.7), 0.30 + 0.45 * azar(i * 5), i]);
        for (i = 0; i < 40; i++) L.push([17 + 14 * azar(i * 2.1), -24 + 96 * azar(i * 4.7), 1.2 + 1.6 * azar(i * 6.1), i + 40]);
        return C.arbustos(L, CERO, {
          tonos: [0x5E9636, 0x7FAF44, 0x4C842E]
        });
      }, null, {
        linea: 0.0010
      });
      pon(ob, 'sen-flor', function () {
        var L = [],
          i;
        for (i = 0; i < 260; i++) {
          var s = i % 2 ? 1 : -1;
          L.push(P.bola(0.045, [0xD9566A, 0xFFC800, 0xF4F1EA][i % 3], 0, [10.6 + s * (2.15 + 0.5 * azar(i * 3.3)), 0.20 + 0.16 * azar(i * 2.1), -10 + 34 * azar(i * 1.3)], [1, 0.7, 1]));
        }
        return C.juntar(L);
      }, null, {
        linea: 0,
        sombra: false
      });
    },
    cam: function (q, t) {
      var e = suave(-0.05, 1.05, q),
        m = C.mano(t, 0.015, 4);
      return {
        p: add([lerp(9.1, 10.2, e), lerp(1.15, 1.35, e), lerp(5.6, 6.3, e)], m),
        m: [10.7, 1.30, lerp(-0.5, 1.2, e)],
        fov: 52,
        foco: lerp(5.2, 4.2, e),
        ap: 0.0045,
        libre: true
      };
    }
  });

  /* ============================================================
     7 · RECUPERAR FUERZAS
     ============================================================ */
  var MESAS = function (ob, L) {
    L.forEach(function (q, i) {
      G.mesa(ob, 'me' + i, [q[0], 0, q[1]], q[2], [[0, -0.78, 0, q[3]], [0, 0.78, 180, q[4]]].concat(q[5] ? [[-0.78, 0, 90, q[3]]] : []));
      if (q[6] !== false) G.sombrilla(ob, 'sm' + i, [q[0], 0, q[1]], q[2], 0xF4F1EA, 1);
    });
  };
  var KIOS = function (ob, z) {
    G.kiosco(ob, 'k1', [11.2, 0, z], -90, 'AREPAS', 0xE07A2B);
    G.kiosco(ob, 'k2', [11.2, 0, z + 5.2], -90, 'LIMONADAS', 0x14905F);
    G.kiosco(ob, 'k3', [11.2, 0, z - 5.2], -90, 'PESCADO', 0x2B6FA8);
  };
  toma(47.03, 49.22, 'despues de trotar', {
    z: 0,
    plaza: true,
    tramo: [-72, 24],
    pa: {
      pelado: [-48, -24, 0],
      sinFarol: true
    },
    sudor: 1,
    modelo: AB,
    cara: function (t) {
      return t > 48.35 ? {
        boca: 'sonrisa',
        feliz: true,
        cejas: -0.2,
        alza: 0.5,
        parpado: 0
      } : {
        boca: 'abierta',
        abre: 0.35 + 0.25 * Math.sin(t * 9),
        cejas: 0.3,
        parpado: 0.3
      };
    },
    pose: function (u) {
      var O = [1.2, 0, 0],
        ry = -40,
        a = 1 - suave(0.95, 1.50, u),
        h = suave(1.25, 1.65, u),
        r = Math.sin(u * 7) * a,
        s = C.sitio(O, ry),
        p = parado(u, {
          p: O,
          rumbo: ry,
          ancho: 0.20
        }),
        z = s.d(0, 0, 1);
      p.o[1] -= 0.10 * a;
      p.o[0] -= z[0] * 0.10 * a;
      p.o[2] -= z[2] * 0.10 * a;
      p.pelvis[0] += 34 * a;
      p.abdomen[0] += (8 + r) * a;
      p.torax[0] += (8 + 3 * r) * a;
      p.cabeza[0] -= 34 * a - 6 * h;
      C.lleva(p, 'L', s.w(0.235, 0.60, 0.20), a, {
        polo: s.d(0.9, 0.1, -0.5),
        dedos: s.d(-0.2, -0.75, 0.6),
        pulgar: s.d(-0.9, 0, 0.3)
      });
      C.lleva(p, 'R', s.w(-0.235, 0.60, 0.20), a, {
        polo: s.d(-0.9, 0.1, -0.5),
        dedos: s.d(0.2, -0.75, 0.6),
        pulgar: s.d(0.9, 0, 0.3)
      });
      C.lleva(p, 'R', s.w(-0.10 + 0.035 * Math.cos(u * 8), 1.12 + 0.03 * Math.sin(u * 8), 0.205), h, {
        polo: s.d(-1, -0.3, 0),
        dedos: s.d(1, 0.05, 0.12),
        pulgar: s.d(0, 1, 0.1)
      });
      return p;
    },
    sombra: function () {
      return [1.4, 0, 0, 3.4];
    },
    obj: function (ob) {
      KIOS(ob, -8.6);
      MESAS(ob, [[7.6, -5.2, 0xFFC800, 0xD9362B, 0x14905F], [7.4, -10.4, 0xD9362B, 0x14905F, 0xFFC800]]);
    },
    cam: [[-1.5, 0.95, 2.9], [1.35, 1.05, 0], [-1.0, 1.25, 2.6], [1.40, 1.18, 0], 52, 3.6]
  });
  // sentado a la mesa: toma la limonada y muerde la arepa
  var MP = [0, 0, 0.86],
    TOMA = [0, 0.04, 1.27]; // la mesa y el asiento (borde de atras)
  function come(u, o) {
    var q = C.sentadoEn(u, {
        p: [0, 0.452, 0],
        rumbo: 0,
        recuesta: 4,
        pies: 0.40,
        abre: 0.15
      }),
      F,
      d = suave(0.05, 0.40, u) * (1 - suave(0.72, 1.02, u)),
      m = suave(1.15, 1.55, u) * (1 - suave(1.95, 2.3, u));
    q.cabeza[0] += 5 * d + 4 * m;
    q.torax[0] += 5 * d + 4 * m;
    F = C.esqueleto(q);
    var bo = C.pegado(F, 'cabeza', [0, 1.632, 0.112]),
      R0 = [-0.17, 0.90, 0.66],
      R1 = add(bo, [-0.020, -0.178, 0.030]),
      L0 = [0.24, 0.87, 0.60],
      L1 = add(bo, [0.105, -0.030, 0.105]);
    agarraEn(q, 'R', add(mez(R0, R1, d), [-0.03 * Math.sin(d * 3.1416), 0, 0.05 * Math.sin(d * 3.1416)]), 1, {
      polo: [-0.8, -0.7, -0.1],
      dedos: norma([0.75, lerp(0.05, 0.10, d), 0.65]),
      pulgar: norma([-0.05, 1, 0.05])
    });
    C.lleva(q, 'L', add(mez(L0, L1, m), [0.03 * Math.sin(m * 3.1416), 0, 0.03 * Math.sin(m * 3.1416)]), 1, {
      polo: [0.9, -0.6, 0],
      dedos: norma([-0.9, 0.12, lerp(0.42, 0.1, m)]),
      pulgar: norma([-0.1, 1, lerp(0.1, -0.2, m)])
    });
    return q;
  }
  // lleva la mano de modo que lo que agarra (el centro del puño) quede en w
  function agarraEn(q, n, w, kk, o) {
    var g = w.slice(),
      i;
    for (i = 0; i < 3; i++) {
      C.lleva(q, n, g, 1, o);
      if (i < 2) {
        var e = enMano(C.esqueleto(q), n).o;
        g = add(g, mul(sub(w, e), kk));
      }
    }
    return q;
  }
  function enMano(F, n) {
    var h = F['mano' + n],
      s = n === 'L' ? 1 : -1;
    return {
      h: h,
      o: add(h.o, add(mul(h.Y, -0.085), mul(h.X, -s * 0.045)))
    };
  }
  toma(49.22, 51.75, 'tomar y comer', {
    z: 0,
    plaza: true,
    tramo: [-72, 24],
    pa: {
      pelado: [-24, 0]
    },
    modelo: de({
      manoL: 'agarra',
      manoR: 'agarra'
    }),
    cara: function (t) {
      var u = t - 49.22;
      return u > 1.5 && u < 1.75 ? {
        boca: 'abierta',
        abre: 0.7,
        feliz: true,
        cejas: 0,
        parpado: 0
      } : u > 1.75 ? {
        boca: 'sonrisa',
        feliz: true,
        cejas: -0.1,
        parpado: 0.6
      } : u < 0.95 && u > 0.3 ? {
        boca: 'o',
        abre: 0.12,
        cejas: 0,
        parpado: 0.7
      } : BIEN(t);
    },
    pose: come,
    sombra: function () {
      return [0, 0, 0.5, 2.8];
    },
    obj: function (ob, u, t, F) {
      G.mesa(ob, 'm0', MP, 0xFFC800, []);
      G.silla(ob, 'si', [0, 0, 0.19], 0, 0xD9362B);
      G.plato(ob, 'pl', C.Mt([0.14, 0.735, 0.80], 0, 0.95));
      G.arepa(ob, 'a0', C.Mt([0.12, 0.765, 0.81], 30), 0);
      G.arepa(ob, 'a1', C.Mt([0.17, 0.782, 0.79], 80), 0);
      MESAS(ob, [[2.6, -3.2, 0x14905F, 0xFFC800, 0xD9362B], [-2.2, -4.6, 0xE07A2B, 0x14905F, 0xFFC800]]);
      var R = enMano(F[0], 'R'),
        L = enMano(F[0], 'L'),
        d = suave(0.05, 0.40, u) * (1 - suave(0.72, 1.02, u)),
        nv = lerp(1, 0.62, suave(0.42, 0.75, u));
      G.limonada(ob, 'li', C.Mr(add(R.o, [0, -0.075, 0]), 0, 0, 0), nv);
      G.arepa(ob, 'ar', C.Me(L.o, norma(sub([0, 0, 0], [0.6, -0.1, 0.55])), [0, 0, 0], [0, 0, 0]), 0);
      ob.pop();
      var X = norma([-0.80, 0.05, -0.60]),
        Yv = norma(ve.cruz([0, 0, 1], X)),
        Zv = ve.cruz(X, Yv);
      G.arepa(ob, 'ar', C.Me(add(L.o, mul(X, 0.012)), X, Yv, Zv), u > 1.72 ? 1 : 0);
    },
    cam: [[-0.95, 1.22, 2.55], [0.03, 1.03, 0.35], [-0.45, 1.25, 2.30], [0.03, 1.06, 0.35], 46, 2.2]
  });
  // en el mostrador: le sirven
  toma(51.75, 54.45, 'negocios locales', {
    z: 0,
    plaza: true,
    tramo: [-24, 48],
    pa: {
      pelado: [-24, 0, 24]
    },
    figs: [{
      modelo: AB,
      cara: FELIZ,
      pose: function (u) {
        var p = parado(u, {
            p: [9.70, 0, 0.32],
            rumbo: 84
          }),
          s = C.sitio([9.70, 0, 0.32], 84),
          a = suave(0.55, 1.05, u);
        C.lleva(p, 'R', s.w(-0.16, 1.24, 0.43), a, {
          polo: s.d(-0.8, -0.8, -0.2),
          dedos: s.d(0.2, 0.05, 1),
          pulgar: s.d(-0.95, 0.35, 0)
        });
        C.lleva(p, 'L', s.w(0.16, 1.24, 0.43), a, {
          polo: s.d(0.8, -0.8, -0.2),
          dedos: s.d(-0.2, 0.05, 1),
          pulgar: s.d(0.95, 0.35, 0)
        });
        p.cabeza[1] -= 8;
        return p;
      }
    }, {
      modelo: otro(4, {
        gorra: true,
        manoL: 'abierta',
        manoR: 'abierta',
        colores: {
          camiseta: 0x14905F,
          short: 0x26272B,
          gorra: 0xE07A2B,
          zapato: 0x26272B
        }
      }),
      cara: BIEN,
      pose: function (u) {
        var p = parado(u, {
            p: [11.12, 0, 0.25],
            rumbo: -90
          }),
          s = C.sitio([11.12, 0, 0.25], -90),
          a = suave(0.05, 0.6, u),
          z = lerp(0.36, 0.56, a);
        C.lleva(p, 'R', s.w(-0.17, 1.25, z), 1, {
          polo: s.d(-0.8, -0.8, -0.2),
          dedos: s.d(0.25, 0.05, 1),
          pulgar: s.d(-0.95, 0.35, 0)
        });
        C.lleva(p, 'L', s.w(0.17, 1.25, z), 1, {
          polo: s.d(0.8, -0.8, -0.2),
          dedos: s.d(-0.25, 0.05, 1),
          pulgar: s.d(0.95, 0.35, 0)
        });
        p.torax[0] += 6 * a;
        return p;
      }
    }],
    sombra: function () {
      return [9.5, 0, 0.5, 3.4];
    },
    obj: function (ob, u) {
      KIOS(ob, 0.25);
      MESAS(ob, [[7.2, 5.4, 0xFFC800, 0xD9362B, 0x14905F]]);
      var x = lerp(10.62, 10.36, suave(0.05, 0.6, u)) - 0.05 * suave(1.0, 1.5, u);
      G.pescado(ob, 'pe', C.Mt([x, 1.255, 0.28], 90, 0.95));
    },
    luces: function () {
      return [{
        p: [11.0, 2.05, -0.75],
        alcance: 3.6,
        color: 0xFFF0D0,
        k: 1.3
      }];
    },
    cam: [[11.98, 1.84, -0.98], [10.30, 1.36, 0.33], [11.80, 1.76, -1.02], [10.24, 1.38, 0.30], 54, 2.5]
  });
  toma(54.45, 57.22, 'en el malecon', {
    z: 0,
    plaza: true,
    tramo: [-24, 72],
    pa: {
      pelado: [-24, 0, 24]
    },
    figs: [{
      modelo: AB,
      pose: function () {
        var A = C.actor(C.CAMINA, {
          v: 1.3,
          f: 0.88,
          suelo: CERO,
          ruta: function (s) {
            return [3.4, s - 3];
          }
        });
        return function (u) {
          var p = C.locomocion(u + 1, A);
          p.cabeza[1] += 24;
          return p;
        };
      }(),
      cara: BIEN
    }, anda(1, 1.3, 9, -1), anda(3, -0.6, 2, 1), {
      modelo: otro(2),
      lejos: true,
      pose: function (u) {
        return C.sentadoEn(u, {
          p: [6.8, 0.452, 1.03],
          rumbo: 0,
          pies: 0.42,
          abre: 0.15
        });
      },
      cara: BIEN
    }, {
      modelo: otro(0),
      lejos: true,
      pose: function (u) {
        return C.sentadoEn(u, {
          p: [6.8, 0.452, 2.97],
          rumbo: 180,
          pies: 0.42,
          abre: 0.15
        });
      },
      cara: BIEN
    }],
    sombra: function () {
      return [4.5, 0, 1, 5];
    },
    obj: function (ob, u, t) {
      KIOS(ob, 6.4);
      MESAS(ob, [[6.8, 2.0, 0xFFC800, 0xD9362B, 0x14905F], [6.9, 6.6, 0x2B6FA8, 0xFFC800, 0xE07A2B], [6.8, 11.2, 0xD9362B, 0x14905F, 0xFFC800]]);
      C.tiraBanderas && pon(ob, 'ban', function () {
        return C.tiraBanderas([6.2, 3.6, -4], [6.2, 3.7, 16], 34, 0.5);
      }, null, {
        linea: 0.0010
      });
      G.luna(ob, 'lu', [58, 0, 96], 0, t);
    },
    cam: [[-0.4, 1.0, -7.8], [5.2, 1.6, 4], [0.6, 1.5, -6.2], [5.0, 1.6, 4], 56, 6.0]
  });

  /* ============================================================
     8 · EL CAIMAN DEL RIO
     ============================================================ */
  toma(57.22, 60.05, 'el caiman', {
    z: 0,
    plaza: true,
    tramo: [-24, 72],
    pa: {
      pelado: [-24, 0, 24, 48],
      sinFarol: true
    },
    modelo: AB,
    cara: GUAU,
    pose: mira([4.9, 0, -0.6], 40, 'R'),
    sombra: function () {
      return [6, 0, 3, 9];
    },
    obj: function (ob, u, t) {
      G.caiman(ob, 'ca', [5.6, 0, 7.2], -26);
      G.luna(ob, 'lu', [66, 0, 120], 0, t);
      G.terraza(ob, 'te', -7, 34, -14, 30);
      G.pergola(ob, 'pg', [0.6, 0, 15], 0, 10, 7, 4.2);
      G.pergola(ob, 'pg2', [0.6, 0, 25], 0, 10, 7, 4.4);
      MESAS(ob, [[2.4, 2.6, 0xE4572E, 0xFFC800, 0x14905F, 0, false], [1.0, 6.4, 0xFFC800, 0xD9362B, 0xE07A2B, 1, false], [8.6, 0.2, 0x14905F, 0xD9362B, 0xFFC800, 0, false], [11.2, 1.6, 0xD9362B, 0x14905F, 0xFFC800, 1, false], [-1.4, 9.6, 0x14905F, 0xFFC800, 0xD9362B, 0, false]]);
      [[3.4, 4.0], [0.0, 8.2], [9.9, 1.2]].forEach(function (q, i) {
        G.sombrillaC(ob, 'sc' + i, [q[0], 0, q[1]], 0xC92E26);
      });
      pon(ob, 'bnc', function () {
        return C.tiraBanderas([-6.0, 4.4, 10.2], [8.4, 4.6, 8.8], 34, 0.40);
      }, null, {
        linea: 0.0009
      });
      pon(ob, 'mat', function () {
        var L = [],
          i;
        for (i = 0; i < 8; i++) L.push([-6.45, 2.0 + i * 3.2, 0.42, i]);
        return C.arbustos(L, function () {
          return 0.45;
        });
      }, null, {
        linea: 0.0010
      });
      pon(ob, 'mac', function () {
        var L = [],
          i;
        for (i = 0; i < 8; i++) L.push(P.caja(0.45, 0.45, 1.5, 0x8E8A82, 0, [-6.45, 0.225, 2.0 + i * 3.2]));
        return C.juntar(L);
      }, null, {
        linea: 0.0010
      });
    },
    luz: Object.assign({}, LUZ.malecon, {
      sol: [-0.50, 0.58, -0.52]
    }),
    cam: [[-3.0, 1.2, -9.4], [7.6, 4.2, 6], [1.2, 2.3, -11.4], [9.6, 4.2, 6], [58, 60], 9,, 0.02, 0.0022]
  });
  // por dentro: el pasillo de comidas, con el techo de bambu, las lamparas de mimbre y los caimanes con alas
  var LCOM = Object.assign({}, LUZ.casa || LUZ.malecon, {
    sol: [0.30, 0.62, 0.72],
    solC: 0xFFE8C4,
    solK: 1.35,
    ambK: 0.80,
    horK: 0.78
  });
  function comensal(i, x, z, ry, mas) {
    return {
      modelo: otro(i, Object.assign({
        manoL: 'relajada',
        manoR: 'relajada',
        lejos: true
      }, mas || {})),
      lejos: true,
      cara: FELIZ,
      pose: function (u) {
        var q = C.enButaco(u + i, {
            p: [x, 0, z],
            rumbo: ry
          }),
          s = C.sitio([x, 0, z], ry),
          w = Math.sin(u * 2 + i);
        C.lleva(q, 'L', s.w(0.20, 1.125, 0.40), 1, {
          polo: s.d(0.9, -0.6, -0.2),
          dedos: s.d(-0.5, 0, 0.9),
          pulgar: s.d(-0.4, 0.8, 0)
        });
        C.lleva(q, 'R', s.w(-0.20, 1.125 + 0.10 * Math.max(0, w), 0.40), 1, {
          polo: s.d(-0.9, -0.6, -0.2),
          dedos: s.d(0.5, 0.2, 0.9),
          pulgar: s.d(0.4, 0.8, 0)
        });
        q.cabeza[1] += 10 * w;
        return q;
      }
    };
  }
  plano(60.05, 61.50, 'restaurantes', 'malecon', {
    lugar: C.PISO0,
    sinSitio: true,
    luz: LCOM,
    figs: [{
      modelo: AB,
      cara: FELIZ,
      pose: function (u) {
        var q = C.enButaco(u, {
            p: [0, 0, 0],
            rumbo: 0
          }),
          a = Math.sin(u * 9) * 0.02,
          h = 1.07;
        C.lleva(q, 'L', [0.27, h + 0.055, 0.40], 1, {
          polo: [0.9, -0.5, -0.3],
          dedos: norma([-0.5, -0.05, 0.9]),
          pulgar: norma([-0.6, 0.6, 0])
        });
        C.lleva(q, 'R', [-0.33, 1.46 + a, 0.36], 1, {
          polo: [-0.9, -0.6, -0.2],
          dedos: norma([0.05, 0.98, 0.2]),
          pulgar: norma([0.8, 0.1, -0.5])
        });
        q.cabeza[0] += 6;
        return q;
      }
    }, comensal(4, 1.75, -3.4, 0), comensal(1, 1.75, -5.0, 180), comensal(3, -1.9, -4.9, 0), comensal(2, -1.9, -6.5, 180), comensal(0, 2.6, -8.0, 0)].concat([{
      modelo: otro(0),
      lejos: true,
      pose: anda(0, 0.35, -10.6, 1, 1.1).pose
    }]),
    sombra: function () {
      return [0, 0, -0.6, 4.5];
    },
    obj: function (ob, u, t) {
      G.comedor(ob, t);
      G.mesaAlta(ob, 'm0', [0, 0, 0.52], 0, 1.5);
      G.butaco(ob, 'b0', [0, 0, 0], 0);
      G.pescado(ob, 'pe', C.Mt([-0.02, 1.07, 0.58], 0, 0.95));
      G.limonada(ob, 'li', C.Mt([0.46, 1.07, 0.62], 40), 1);
      [[1.75, -4.2], [-1.9, -5.7], [2.6, -8.8], [-1.7, -10.4]].forEach(function (p, i) {
        G.mesaAlta(ob, 'ma' + i, [p[0], 0, p[1]], 0, 1.5);
        [-0.8, 0.8].forEach(function (d, j) {
          G.butaco(ob, 'bu' + i + j, [p[0], 0, p[1] + d], 0);
          G.plato(ob, 'pt' + i + j, C.Mt([p[0], 1.07, p[1] + d * 0.24], 0, 0.8));
        });
      });
    },
    luces: function () {
      return [{
        p: [0.8, 2.7, 2.2],
        alcance: 6,
        color: 0xFFE0B8,
        k: 2.4,
        dir: [0, -1, 0],
        cono: -1
      }, {
        p: [-1.1, 3.3, -2.4],
        alcance: 6,
        color: 0xFFB860,
        k: 1.5,
        dir: [0, -1, 0],
        cono: -1
      }, {
        p: [0.4, 3.2, -7.4],
        alcance: 8,
        color: 0xFFB860,
        k: 1.5,
        dir: [0, -1, 0],
        cono: -1
      }];
    },
    cam: [[-0.75, 1.80, 3.5], [0.18, 1.92, -0.6], [-0.30, 1.66, 2.95], [0.12, 1.86, -0.6], [62, 60], 2.8]
  });
  // la barra de noche: un brindis sin alcohol, con la rueda encendida atras
  toma(61.50, 63.75, 'bares', {
    z: 0,
    plaza: true,
    luz: LUZ.maleconNoche,
    tramo: [-72, 24],
    pa: {
      pelado: [-48, -24, 0],
      noche: true
    },
    figs: [{
      modelo: de({
        manoL: 'abierta',
        manoR: 'agarra',
        colores: {
          camiseta: 0x2FA39A,
          short: 0x2B3550
        }
      }),
      cara: FELIZ,
      pose: function (u) {
        var p = parado(u, {
            p: [-0.42, 0, 0.0],
            rumbo: 26
          }),
          s = C.sitio([-0.42, 0, 0], 26),
          a = suave(0.25, 0.75, u);
        C.lleva(p, 'R', add(mez(s.w(-0.20, 1.18, 0.34), [-0.155, 1.44, 0.46], a), [0, 0.02 * Math.sin(u * 3), 0]), 1, {
          polo: s.d(-0.9, -0.8, 0),
          dedos: s.d(0.85, 0.05, 0.5),
          pulgar: s.d(0, 1, 0)
        });
        return p;
      }
    }, {
      modelo: otro(1, {
        manoL: 'agarra',
        manoR: 'abierta',
        colores: {
          camiseta: 0xE07A2B,
          short: 0x26272B
        }
      }),
      cara: FELIZ,
      pose: function (u) {
        var p = parado(u, {
            p: [0.62, 0, 0.0],
            rumbo: -26
          }),
          s = C.sitio([0.62, 0, 0], -26),
          a = suave(0.25, 0.75, u);
        C.lleva(p, 'L', add(mez(s.w(0.20, 1.18, 0.34), [0.315, 1.44, 0.46], a), [0, 0.02 * Math.sin(u * 3 + 1), 0]), 1, {
          polo: s.d(0.9, -0.8, 0),
          dedos: s.d(-0.85, 0.05, 0.5),
          pulgar: s.d(0, 1, 0)
        });
        return p;
      }
    }],
    sombra: function () {
      return [0, 0, 0, 3];
    },
    obj: function (ob, u, t, F) {
      var A = enMano(F[0], 'R'),
        B = enMano(F[1], 'L');
      G.coctel(ob, 'c1', C.Mt(add(A.o, [0, -0.055, 0]), 0), 0xF08A3C);
      G.coctel(ob, 'c2', C.Mt(add(B.o, [0, -0.055, 0]), 180), 0x5CC08A);
      G.luna(ob, 'lu', [22, 0, -78], 0, t, {
        noche: true
      });
      G.pergola(ob, 'pg', [3.6, 0, -5.4], 0, 7, 5, 3.0);
      MESAS(ob, [[2.6, -5.0, 0xFFC800, 0xD9362B, 0x14905F, 0, false], [5.0, -5.6, 0xE07A2B, 0x14905F, 0xFFC800, 0, false]]);
      pon(ob, 'foquitos', function () {
        var L = [],
          i,
          j;
        for (j = 0; j < 3; j++) for (i = 0; i <= 22; i++) {
          var x = i / 22;
          L.push(P.bola(0.055, [0xFFE2A0, 0xFFD070][i % 2], 7, [lerp(-6, 8, x), 3.7 - 0.55 * 4 * x * (1 - x) + j * 0.25, -1.8 - j * 2.2]));
        }
        return C.juntar(L);
      }, null, {
        linea: 0,
        sombra: false
      });
    },
    luces: function () {
      return [{
        p: [0.4, 3.0, 2.0],
        alcance: 6,
        color: 0xFFC890,
        k: 1.5,
        dir: [0, -1, 0],
        cono: -1
      }, {
        p: [3.6, 2.7, -4.6],
        alcance: 7,
        color: 0xFFB870,
        k: 1.6,
        dir: [0, -1, 0],
        cono: -1
      }];
    },
    cam: [[-0.55, 1.42, 3.2], [0.10, 1.36, 0], [0.45, 1.42, 2.7], [0.10, 1.37, 0], 50]
  });

  /* ============================================================
     9 · LA COMBINACION PERFECTA
     ============================================================ */
  habla(63.75, 66.36, 'la combinacion', {
    z: 0,
    p: [-4.6, 0, 0],
    rumbo: -8,
    tramo: [-144, 24],
    pa: {
      sinPoste: true
    },
    gesto: 'explica',
    fo: {
      barco: [-70, -90]
    },
    obj: function (ob, u, t) {
      G.luna(ob, 'lu', [36, 0, -118], 0, t);
      G.aleta(ob, 'al', [13, 0, -205], 0, {
        solo: true
      });
    },
    cam: [[-6.1, 1.50, 4.2], [-4.30, 1.36, 0], [-5.6, 1.46, 3.3], [-4.32, 1.40, 0], 52]
  });
  corre(66.36, 67.22, 'deporte', {
    z: 30,
    tramo: [-72, 24],
    corr: {
      x: 5.2,
      v: 5.6,
      f: 1.68
    },
    sudor: 0.7,
    cara: ESF,
    fo: {
      barco: false
    },
    cam: function (g, q) {
      return {
        p: [g[0] - lerp(1.5, 0.9, q), 0.42, g[2] + lerp(3.4, 2.5, q)],
        m: [g[0], 1.18, g[2]],
        fov: 58,
        rola: lerp(-7, -2, q)
      };
    }
  });
  toma(67.22, 68.12, 'naturaleza', {
    z: 0,
    plaza: true,
    tramo: [-72, 24],
    pa: {
      cerca: true
    },
    modelo: AB,
    cara: GUAU,
    pose: function (u) {
      var p = parado(u, {
        p: [-0.55, 0, -0.85],
        rumbo: 26
      });
      p.o[1] -= 0.34;
      p.pelvis[0] += 26;
      p.torax[0] += 14;
      p.cabeza[0] -= 6;
      var s = C.sitio([-0.55, 0, -0.85], 26);
      ['L', 'R'].forEach(function (n, i) {
        var q = i ? -1 : 1;
        p['pie' + n].polo = s.d(q * 0.35, 0.3, 1);
        C.lleva(p, n, s.w(q * 0.25, 0.60, 0.36), 1, {
          polo: s.d(q, 0.1, -0.5),
          dedos: s.d(-q * 0.35, -0.55, 0.75),
          pulgar: s.d(-q * 0.9, 0.1, 0.2)
        });
      });
      return p;
    },
    sombraR: 2.4,
    obj: function (ob, u) {
      pon(ob, 'tronco', function () {
        return C.juntar([P.blando([0, 0.26, 0], [0.62, 0.26, 0.30], 0.07, 0x9A958C, 0, 0.05)]);
      }, C.Mt([0.12, 0, 0.35], -8), {
        linea: 0.0013
      });
      G.iguana(ob, 'ig', C.Mr([0.02, 0.525, 0.42], 0, 158, 2 * Math.sin(u * 3)).multiply(C.Mt([0, 0, 0], 0, 1.05)));
    },
    cam: [[0.75, 0.86, 2.25], [-0.12, 0.86, 0], [0.45, 0.84, 2.1], [-0.12, 0.86, 0], 46, 1.75,, 0.01, 0.007]
  });
  toma(68.12, 69.16, 'gastronomia', {
    z: 0,
    plaza: true,
    tramo: [-24, 48],
    pa: {
      pelado: [-24, 0, 24]
    },
    figuras: [],
    figs: [],
    sombra: function () {
      return [0, 0, 0.8, 1.6];
    },
    obj: function (ob, u) {
      G.mesa(ob, 'm0', MP, 0x14905F, []);
      G.pescado(ob, 'pe', C.Mt([-0.03, 0.735, 0.84], 14, 0.95));
      G.limonada(ob, 'li', C.Mt([0.25, 0.735, 0.70], 30), 1);
      G.plato(ob, 'pl', C.Mt([0.20, 0.735, 1.04], 0, 0.75));
      G.arepa(ob, 'a0', C.Mt([0.19, 0.762, 1.05], 10), 0);
      G.arepa(ob, 'a1', C.Mt([0.22, 0.780, 1.02], 90), 1);
      G.coco(ob, 'co', C.Mt([-0.26, 0.735, 0.62], 0, 1));
      MESAS(ob, [[2.2, -2.2, 0xFFC800, 0xD9362B, 0x14905F]]);
    },
    polvo: function (e, u, t) {
      C.hilo(e, [-0.05, 0.80, 0.84], t, {
        alto: 0.30,
        tam: 0.022,
        a: 0.10,
        n: 60
      });
    },
    cam: [[0.62, 1.52, 2.05], [0.0, 0.80, 0.83], [0.18, 1.45, 1.98], [0.0, 0.80, 0.83], 40, 1.35,, 0.006, 0.006]
  });
  var CARIBE = de({
    gorra: false,
    pelo: 0x2A1C14,
    manoL: 'abierta',
    manoR: 'abierta',
    colores: {
      camiseta: 0x2FA39A,
      short: 0xD8BE90,
      zapato: 0xA8703A
    }
  });
  function fiesta(ob, u, t) {
    G.pergola(ob, 'pg', [4.2, 0, -4.4], 0, 8, 5, 3.1);
    pon(ob, 'ban1', function () {
      return C.tiraBanderas([-5, 3.5, -1.2], [6, 3.6, -1.6], 26, 0.55);
    }, null, {
      linea: 0.0010
    });
    pon(ob, 'ban2', function () {
      return C.tiraBanderas([-5, 3.7, -3.6], [6, 3.9, -3.9], 26, 0.55);
    }, null, {
      linea: 0.0010
    });
  }
  // el conjunto de cumbia: el tambor alegre al centro, la tambora y el guache a los lados
  var CARA2 = function (t) {
    return {
      boca: 'sonrisa',
      feliz: true,
      cejas: 0.1,
      parpado: C.parpado(t, 0.7)
    };
  };
  function deCumbia(o) {
    return C.cumbiero(Object.assign({
      pelo: PELO[o && o.i || 0]
    }, o || {}));
  }
  toma(69.16, 70.44, 'cultura', {
    z: 0,
    plaza: true,
    tramo: [-72, 24],
    pa: {
      pelado: [-48, -24, 0],
      sinPoste: true
    },
    figs: [{
      modelo: deCumbia({
        fino: true,
        faldon: false
      }),
      cara: FELIZ,
      pose: function (u) {
        var q = C.sentadoEn(u, {
            p: [0, 0.54, 0],
            rumbo: 0,
            recuesta: -3,
            pies: 0.42,
            abre: 0.33
          }),
          w = u * 5.2,
          a = Math.max(0, Math.sin(w * 3.1416)),
          b = Math.max(0, -Math.sin(w * 3.1416));
        q.cabeza[0] += 5 * Math.sin(w * 1.57);
        q.torax[1] += 4 * Math.sin(w * 1.57);
        C.lleva(q, 'L', [0.095, 0.690 + 0.17 * a, 0.475], 1, {
          polo: [0.95, -0.2, -0.4],
          dedos: norma([-0.25, -0.12 + 0.45 * a, 1]),
          pulgar: norma([-0.9, 0.2, -0.1])
        });
        C.lleva(q, 'R', [-0.095, 0.690 + 0.17 * b, 0.475], 1, {
          polo: [-0.95, -0.2, -0.4],
          dedos: norma([0.25, -0.12 + 0.45 * b, 1]),
          pulgar: norma([0.9, 0.2, -0.1])
        });
        return q;
      }
    }, {
      modelo: deCumbia({
        i: 1,
        manoL: 'agarra',
        manoR: 'agarra'
      }),
      cara: CARA2,
      pose: function (u) {
        var P0 = [-0.86, 0, -0.95],
          ry = 16,
          p = parado(u, {
            p: P0,
            rumbo: ry
          }),
          s = C.sitio(P0, ry),
          w = u * 5.2 * 3.1416,
          a = Math.max(0, Math.sin(w)),
          b = Math.max(0, -Math.sin(w));
        p.cabeza[2] = (p.cabeza[2] || 0) + 5 * Math.sin(w / 2);
        C.lleva(p, 'L', s.w(0.40, 1.10 + 0.11 * a, 0.30), 1, {
          polo: s.d(1, -0.3, -0.5),
          dedos: s.d(-0.10, 1, 0.1),
          pulgar: s.d(-0.60, -0.80 + 0.9 * a, 0.25)
        });
        C.lleva(p, 'R', s.w(-0.40, 1.10 + 0.11 * b, 0.30), 1, {
          polo: s.d(-1, -0.3, -0.5),
          dedos: s.d(0.10, 1, 0.1),
          pulgar: s.d(0.60, -0.80 + 0.9 * b, 0.25)
        });
        return p;
      }
    }, {
      modelo: deCumbia({
        i: 3,
        manoL: 'agarra',
        manoR: 'agarra'
      }),
      cara: FELIZ,
      pose: function (u) {
        var P0 = [0.86, 0, -0.80],
          ry = -16,
          p = parado(u, {
            p: P0,
            rumbo: ry
          }),
          s = C.sitio(P0, ry),
          w = Math.sin(u * 5.2 * 3.1416),
          y = 1.20 + 0.035 * w;
        p.cabeza[2] = (p.cabeza[2] || 0) - 5 * w;
        C.lleva(p, 'L', s.w(0.235, y, 0.36), 1, {
          polo: s.d(1, -0.6, -0.2),
          dedos: s.d(0, 1, 0.2),
          pulgar: s.d(-1, 0, 0)
        });
        C.lleva(p, 'R', s.w(-0.235, y, 0.36), 1, {
          polo: s.d(-1, -0.6, -0.2),
          dedos: s.d(0, 1, 0.2),
          pulgar: s.d(1, 0, 0)
        });
        return p;
      }
    }],
    sombraR: 3.2,
    obj: function (ob, u, t, F) {
      fiesta(ob, u, t);
      pon(ob, 'cubo', function () {
        return C.juntar([P.blando([0, 0.27, 0], [0.26, 0.27, 0.22], 0.04, 0x9A958C, 0, 0.04)]);
      }, C.Mt([0, 0, 0.10], 0), {
        linea: 0.0013
      });
      G.tambor(ob, 'ta', C.Mr([0, 0.055, 0.60], -3, 0, 0));
      F.forEach(function (f, i) {
        G.vueltiao(ob, 'vu' + i, C.sombreroEn(f));
      });
      var s = C.sitio([-0.86, 0, -0.95], 16);
      G.tambora(ob, 'tb', C.Me(s.w(0, 0.86, 0.40), s.d(1, 0, 0), [0, 1, 0], s.d(0, 0, 1)));
      ['L', 'R'].forEach(function (n) {
        var h = enMano(F[1], n),
          z = h.h.X,
          k = n === 'L' ? -1 : 1,
          d = mul(z, k);
        G.baqueta(ob, 'bq' + n, C.Me(h.o, norma(ve.cruz(h.h.Y, d)), h.h.Y, d));
      });
      var a = enMano(F[2], 'L').o,
        b = enMano(F[2], 'R').o,
        X = norma(sub(a, b));
      G.guache(ob, 'gu', C.Me(mul(add(a, b), 0.5), X, norma(ve.cruz(ve.cruz(X, [0, 1, 0]), X)), norma(ve.cruz(X, [0, 1, 0]))));
    },
    cam: [[-1.35, 1.14, 4.5], [0, 1.08, 0], [-0.35, 1.08, 4.1], [0, 1.10, 0], 50]
  });
  function baila(p, ry, f, o) {
    return function (u) {
      var w = (u + f) * 5.6,
        s = Math.sin(w),
        c = Math.cos(w),
        q = parado(0, {
          p: p,
          rumbo: ry
        }),
        S = C.sitio(p, ry);
      q.o = add(q.o, add(mul(S.d(1, 0, 0), 0.055 * s), [0, -0.035 - 0.018 * Math.cos(w * 2), 0]));
      q.pelvis[2] = (q.pelvis[2] || 0) + 6 * s;
      q.torax[2] = (q.torax[2] || 0) - 6 * s;
      q.torax[1] += 8 * c;
      q.cabeza[2] = (q.cabeza[2] || 0) + 4 * s;
      ['L', 'R'].forEach(function (n, i) {
        var k = i ? -1 : 1,
          up = Math.max(0, k * s);
        q['pie' + n].p = add(q['pie' + n].p, [0, 0.055 * up, 0]);
        q['pie' + n].cab = 22 * up;
      });
      if (o && o.sombrero) {
        C.lleva(q, 'R', S.w(-0.33 + 0.03 * s, 1.86 + 0.05 * c, 0.14), 1, {
          polo: S.d(-1, 0.1, 0),
          dedos: S.d(0, 1, 0.1),
          pulgar: S.d(1, 0, 0.1)
        });
        C.lleva(q, 'L', S.w(0.36, 1.10 + 0.03 * c, 0.20), 1, {
          polo: S.d(0.9, -0.2, -0.6),
          dedos: S.d(-0.2, -0.1, 1),
          pulgar: S.d(-0.2, 1, 0)
        });
      } else if (o && o.brazos) {
        ['L', 'R'].forEach(function (n, i) {
          var k = i ? -1 : 1,
            v = 0.5 + 0.5 * k * s;
          C.lleva(q, n, S.w(k * (0.40 + 0.03 * c), 1.22 + 0.34 * v, 0.26), 1, {
            polo: S.d(k * 0.6, -1, -0.3),
            dedos: S.d(k * 0.35, 1, 0.1),
            pulgar: S.d(-k * 0.9, 0.35, 0.1)
          });
        });
      } else {
        var pa = Math.pow(Math.abs(s), 0.6),
          d = 0.035 + 0.11 * pa;
        C.lleva(q, 'L', S.w(d, 1.26, 0.36), 1, {
          polo: S.d(0.9, -0.8, 0),
          dedos: S.d(-0.1, 0.9, 0.35),
          pulgar: S.d(0, 0.35, -0.9)
        });
        C.lleva(q, 'R', S.w(-d, 1.26, 0.36), 1, {
          polo: S.d(-0.9, -0.8, 0),
          dedos: S.d(0.1, 0.9, 0.35),
          pulgar: S.d(0, 0.35, -0.9)
        });
      }
      return q;
    };
  }
  toma(70.44, 72.60, 'caribe', {
    z: 0,
    plaza: true,
    luz: Object.assign({}, LUZ.maleconAlba, {
      sol: [0.62, 0.36, 0.60]
    }),
    tramo: [-72, 24],
    pa: {
      pelado: [-48, -24, 0],
      sinPoste: true
    },
    figs: [{
      modelo: deCumbia({
        fino: true
      }),
      pose: baila([0, 0, 0.35], 0, 0, {
        sombrero: 1
      }),
      cara: FELIZ
    }, {
      modelo: C.marimonda(),
      pose: baila([-1.24, 0, -0.95], 14, 0.1, {
        brazos: 1
      }),
      cara: null
    }, {
      modelo: C.marimonda({
        colores: {
          piernas: 0x1F8A5C,
          chaleco: 0xFFC800,
          borde: 0xD9362B,
          nariz: 0xD9362B,
          oreja: 0xE4572E
        }
      }),
      pose: baila([1.24, 0, -0.90], -14, 0.05, {
        brazos: 1
      }),
      cara: null
    }],
    sombraR: 3.4,
    obj: function (ob, u, t, F) {
      fiesta(ob, u, t);
      G.vueltiao(ob, 'vu', C.sombreroEn(F[0]));
    },
    polvo: C.papelitos ? function (e, u, t) {
      for (var i = 0; i < 90; i++) {
        var w = (azar(i * 3.7) + t * 0.16) % 1,
          c = [[1, 0.8, 0.05], [0.85, 0.2, 0.15], [0.1, 0.6, 0.4], [0.95, 0.95, 0.9]][i % 4];
        e(-3.4 + 6.8 * azar(i * 1.3) + 0.12 * Math.sin(t * 3 + i), 4.2 * (1 - w), -2.4 + 3.2 * azar(i * 2.9), 0.020 + 0.012 * azar(i), 0, 1, 0, i % 5, c[0], c[1], c[2], 0.95);
      }
    } : undefined,
    cam: [[1.1, 0.95, 5.7], [0.05, 1.18, 0], [-0.40, 1.12, 5.3], [0, 1.22, 0], 52]
  });
  // el clima: sol, palmas y un coco frio
  toma(72.60, 75.47, 'clima', {
    z: 0,
    tramo: [-24, 72],
    sudor: 0.7,
    modelo: de({
      manoL: 'abierta',
      manoR: 'agarra'
    }),
    cara: function (t) {
      var u = t - 72.6;
      return u > 0.5 && u < 1.75 ? {
        boca: 'o',
        abre: 0.10,
        cejas: 0,
        parpado: 0.75
      } : {
        boca: 'sonrisa',
        feliz: true,
        cejas: -0.1,
        parpado: C.parpado(t, 0.2)
      };
    },
    pose: function (u) {
      var p = parado(u, {
          p: [2.2, 0, 0],
          rumbo: 188
        }),
        s = C.sitio([2.2, 0, 0], 188),
        d = suave(0.10, 0.55, u) * (1 - suave(1.75, 2.2, u));
      p.cabeza[0] -= 3;
      var F = C.esqueleto(p),
        bo = C.pegado(F, 'cabeza', [0, 1.632, 0.112]);
      agarraEn(p, 'R', add(mez(s.w(-0.20, 1.16, 0.40), add(bo, add(mul(s.d(0, 0, 1), 0.035), add(mul(s.d(1, 0, 0), -0.055), [0, -0.225, 0]))), d), mul(s.d(-0.5, 0, 1), 0.06 * Math.sin(d * 3.1416))), 1, {
        polo: s.d(-0.9, -0.8, 0),
        dedos: s.d(0.55, 0.0, 0.85),
        pulgar: s.d(-0.1, 1, 0)
      });
      C.lleva(p, 'L', s.w(0.205, 1.02, 0.045), 1, {
        polo: s.d(1, 0.05, -0.45),
        dedos: s.d(-0.35, -0.45, 1),
        pulgar: s.d(-0.3, 0.9, 0.35)
      });
      return p;
    },
    sombraR: 2.8,
    obj: function (ob, u, t, F) {
      var A = enMano(F[0], 'R');
      G.coco(ob, 'co', C.Mt(add(A.o, [-0.0545, -0.055, 0.0076]), 188 + 90));
    },
    cam: [[1.2, 1.15, -3.9], [2.35, 1.42, 0], [2.6, 1.25, -3.2], [2.25, 1.44, 0], 50]
  });

  /* ============================================================
     10 · LA PREGUNTA
     ============================================================ */
  // toda la pregunta en primer plano, con la Luna del Rio detras (pedido del autor)
  habla(75.47, 78.84, 'la pregunta', {
    z: 0,
    p: [-3.2, 0, 0],
    rumbo: 4,
    luz: TARDE,
    tramo: [-144, 24],
    pa: {
      sinPoste: true
    },
    gesto: 'mano',
    fo: {
      barco: false
    },
    obj: function (ob, u, t) {
      G.luna(ob, 'lu', [44, 0, -118], 0, t);
    },
    cam: [[-3.75, 1.50, 1.62], [-3.17, 1.545, 0], [-3.62, 1.52, 1.40], [-3.17, 1.56, 0], 46]
  });
  habla(78.84, 80.73, 'te leo', {
    z: 0,
    p: [-3.2, 0, 0],
    rumbo: -4,
    luz: TARDE,
    tramo: [-144, 24],
    pa: {
      sinPoste: true
    },
    gesto: 'jarra',
    fo: {
      barco: false
    },
    obj: function (ob, u, t) {
      G.luna(ob, 'lu', [38, 0, -118], 0, t);
    },
    cam: [[-4.05, 1.45, 2.3], [-3.14, 1.41, 0], [-3.85, 1.46, 1.95], [-3.14, 1.43, 0], 46]
  });
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'El Gran Malecón del Río (cine 3D)',
    etapasDe: 0,
    etapaPre: '',
    paso: 'arena',
    accion: 2.1,
    escenas: [{
      nombre: 'gancho',
      dur: 4.04,
      vo: 'Si te gusta el running, este lugar te va a gustar.'
    }, {
      nombre: 'donde queda',
      dur: 7.14,
      vo: 'Se llama el Gran Malecón del Río y está situado en Barranquilla, Colombia, a las orillas del río Magdalena.'
    }, {
      nombre: 'cinco y medio',
      dur: 8.92,
      vo: 'Tiene en total 5,5 kilómetros de extensión, desde el centro de eventos Puerta de Oro hasta la famosa Aleta del Tiburón.'
    }, {
      nombre: 'media y maraton',
      dur: 10.13,
      vo: 'Si quieres hacer lo equivalente a una media maratón serían dos tramos de ida y vuelta, y hacer una maratón completa serían cuatro idas y vueltas.'
    }, {
      nombre: 'las estatuas',
      dur: 10.46,
      vo: 'Durante el recorrido te encontrarás las estatuas de Shakira, Sofía Vergara, la rueda panorámica Luna del Río y la famosa Aleta del Tiburón al final.'
    }, {
      nombre: 'parques',
      dur: 6.34,
      vo: 'También te vas a encontrar con parques, zonas verdes, canchas deportivas y senderos peatonales.'
    }, {
      nombre: 'comer algo',
      dur: 10.19,
      vo: 'Si después de la trotada te dan ganas de tomar y comer algo para recuperar fuerzas, puedes hacerlo perfectamente en cualquiera de los negocios locales que hay en el Malecón.'
    }, {
      nombre: 'el caiman',
      dur: 6.53,
      vo: 'O también puedes ir al Caimán del Río, donde hay varios restaurantes y bares de alto nivel.'
    }, {
      nombre: 'la combinacion',
      dur: 11.72,
      vo: 'El Malecón del Río es la combinación perfecta entre deporte, naturaleza, gastronomía, cultura, con el encanto del Caribe colombiano y el clima tropical de Barranquilla.'
    }, {
      nombre: 'pregunta',
      dur: 5.26,
      vo: 'Y tú, ¿te gustaría venir al Malecón del Río en Barranquilla? Te leo en los comentarios.'
    }],
    rotulos: [[0.05, 1.46, '¿TE GUSTA *CORRER*?', 1.2], [1.95, 4.0, 'ESTE *LUGAR*', 1.35], [6.85, 8.68, '*BARRANQUILLA*', 1.2], [9.1, 11.12, 'RÍO *MAGDALENA*', 1.2], [15.5, 17.46, '*PUERTA* DE ORO', 1.2], [17.75, 20.06, '*ALETA* DEL TIBURÓN', 1.1], [21.4, 22.94, 'MEDIA *MARATÓN*', 1.2], [23.2, 25.46, '2 IDAS Y *VUELTAS*', 1.15], [25.65, 27.46, '*MARATÓN* COMPLETA', 1.1], [27.8, 30.19, '4 IDAS Y *VUELTAS*', 1.15], [32.55, 33.87, '*SHAKIRA*', 1.4], [33.98, 35.0, '*SOFÍA* VERGARA', 1.2], [35.4, 37.34, '*LUNA* DEL RÍO', 1.3], [37.95, 40.65, 'LA *ALETA*, AL FINAL', 1.1], [42.0, 43.0, '*PARQUES*', 1.35], [43.06, 43.88, 'ZONAS *VERDES*', 1.2], [43.95, 45.1, '*CANCHAS*', 1.35], [45.25, 47.0, '*SENDEROS*', 1.35], [50.3, 51.7, 'RECUPERA *FUERZAS*', 1.1], [53.0, 54.42, 'NEGOCIOS *LOCALES*', 1.1], [58.4, 60.0, '*CAIMÁN* DEL RÍO', 1.2], [60.35, 61.47, '*RESTAURANTES*', 1.15], [61.6, 63.7, 'Y *BARES*', 1.35], [65.2, 66.32, 'LA MEZCLA *PERFECTA*', 1.05], [66.45, 67.2, '*DEPORTE*', 1.35], [67.28, 68.1, '*NATURALEZA*', 1.2], [68.18, 69.13, '*GASTRONOMÍA*', 1.1], [69.22, 70.4, '*CULTURA*', 1.35], [71.0, 72.55, 'EL *CARIBE*', 1.35], [72.9, 75.43, 'CLIMA *TROPICAL*', 1.2], [76.0, 78.8, '¿TE GUSTARÍA *VENIR*?', 1.05]],
    contadores: [{
      de: 0,
      a: 5.5,
      dec: 1,
      cuando: 12.85,
      corre: [12.9, 13.75],
      hasta: 14.92,
      y: 470,
      px: 190
    }, {
      de: 0,
      a: 22,
      cuando: 23.45,
      corre: [23.5, 25.2],
      hasta: 25.46,
      y: 1240,
      px: 170
    }, {
      de: 0,
      a: 44,
      cuando: 27.85,
      corre: [27.9, 29.9],
      hasta: 30.19,
      y: 1240,
      px: 170
    }],
    fichas: [[7.9, 8.68, 'COLOMBIA', 'verde'], [16.3, 17.46, 'KM 0', 'verde'], [18.9, 20.06, 'KM 5,5', 'verde'], [22.0, 22.94, '21,1 KM'], [26.4, 27.46, '42,2 KM'], [32.9, 33.87, '6,5 METROS'], [34.2, 35.0, '7,5 METROS'], [36.1, 37.34, '65 METROS']],
    claves: {
      running: 'amarillo',
      'malecón': 'amarillo',
      barranquilla: 'amarillo',
      magdalena: 'verde',
      shakira: 'amarillo',
      'sofía': 'amarillo',
      vergara: 'amarillo',
      luna: 'amarillo',
      aleta: 'amarillo',
      'tiburón': 'amarillo',
      'caimán': 'verde',
      'maratón': 'rojo',
      fuerzas: 'verde',
      deporte: 'amarillo',
      naturaleza: 'verde',
      'gastronomía': 'amarillo',
      cultura: 'rojo',
      caribe: 'amarillo',
      tropical: 'verde'
    },
    suena: [['whoosh', 1.46, 0.35], ['publico', 0.1, 0.35], ['viento', 1.8, 0.4], ['whoosh', 4.0, 0.35], ['pop', 4.5, 0.3], ['whoosh', 6.19, 0.4], ['pop', 7.25, 0.6], ['whoosh', 8.68, 0.35], ['ola', 9.0, 0.6], ['whoosh', 11.14, 0.35], ['campana', 13.72, 0.2], ['whoosh', 14.92, 0.35], ['pop', 16.3, 0.35], ['whoosh', 17.46, 0.35], ['pop', 18.9, 0.35], ['whoosh', 20.06, 0.3], ['whoosh', 22.94, 0.4], ['pop', 23.55, 0.3], ['pop', 24.1, 0.3], ['pop', 24.55, 0.3], ['pop', 25.1, 0.35], ['whoosh', 25.46, 0.4], ['jadeo', 26.0, 0.5], ['whoosh', 27.46, 0.4], ['campana', 29.9, 0.2], ['whoosh', 30.19, 0.4], ['whoosh', 32.36, 0.4], ['pop', 32.6, 0.4], ['whoosh', 33.86, 0.4], ['pop', 34.0, 0.4], ['whoosh', 34.98, 0.4], ['whoosh', 37.34, 0.4], ['publico', 39.0, 0.7], ['whoosh', 40.65, 0.4], ['siu', 41.2, 0.25], ['whoosh', 42.98, 0.35], ['pasto', 43.2, 0.5], ['whoosh', 43.86, 0.35], ['golpe', 44.4, 0.15], ['whoosh', 45.02, 0.3], ['pasto', 45.6, 0.5], ['pasto', 46.3, 0.5], ['jadeo', 47.2, 0.7], ['jadeo', 47.9, 0.5], ['whoosh', 46.99, 0.35], ['whoosh', 49.18, 0.35], ['agua', 49.75, 0.25], ['crunch', 50.95, 0.35], ['whoosh', 51.71, 0.35], ['pop', 52.4, 0.35], ['whoosh', 54.41, 0.35], ['publico', 54.8, 0.35], ['whoosh', 57.18, 0.4], ['golpe', 58.45, 0.3], ['whoosh', 60.01, 0.35], ['pop', 60.4, 0.3], ['whoosh', 61.46, 0.35], ['campana', 62.25, 0.3], ['publico', 62.0, 0.35], ['whoosh', 63.71, 0.35], ['whoosh', 66.32, 0.4], ['whoosh', 67.18, 0.35], ['pasto', 67.4, 0.4], ['whoosh', 68.08, 0.35], ['pop', 68.25, 0.3], ['whoosh', 69.12, 0.35], ['golpe', 69.26, 0.30], ['golpe', 69.45, 0.22], ['golpe', 69.64, 0.30], ['golpe', 69.83, 0.22], ['golpe', 70.02, 0.30], ['golpe', 70.21, 0.22], ['whoosh', 70.4, 0.35], ['publico', 70.7, 0.6], ['whoosh', 72.56, 0.35], ['agua', 73.4, 0.2], ['whoosh', 75.43, 0.35], ['ola', 76.2, 0.4], ['whoosh', 78.8, 0.3]]
  });
})(window);
