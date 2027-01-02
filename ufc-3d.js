/* GENERADO por compilar.js desde ufc-3d.jsx — no editar a mano. */
/* ============================================================
   PELEAR POR EL TITULO DE LA UFC (diciembre de 2026) — id: ufc-3d
   Del corte de peso a la decision, con la voz de Victor. Escenario y golpes en cine-octagono.jsx. Sin logos: se nombra, no se copia.
   Datos: limites de peso en libras (115 a 265) pasados a kilos; pelea por titulo a 155 lb exactas, 5 asaltos de 5 minutos y 1 de
   descanso (Reglas Unificadas de MMA). El peso paja es solo de mujeres en la UFC. Los golpes se ven: moretones y muy poca sangre (pedido de Victor).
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
    P = C.pieza;
  var AM = 0xFFC800,
    NE = 0x17181B,
    RO = 0xE03A2F,
    AZ = 0x2B6FC4,
    VE = 0x16A06A,
    BL = 0xF4F1EA,
    L = C.OCTA.lugar,
    PIS = C.OCTA.PISO;
  var k = C.kit('ufc-3d', {
      gorra: false,
      descalzo: true,
      colores: {
        camiseta: AM,
        short: NE,
        guantes: NE
      }
    }),
    Z = k.Z,
    TOR = k.TOR,
    voz = k.voz;
  function de(o) {
    return Object.assign({}, TOR, o);
  }
  var RIV = {
    gorra: false,
    pelo: 0x2A211C,
    descalzo: true,
    polainas: false,
    mochila: false,
    dorsal: false,
    manoL: 'puno',
    manoR: 'puno',
    colores: {
      camiseta: AZ,
      short: NE,
      guantes: NE,
      ribete: BL
    }
  };
  var ARB = {
    gorra: false,
    pelo: 0x4A3A2C,
    largos: true,
    polainas: false,
    mochila: false,
    dorsal: false,
    manoL: 'abierta',
    manoR: 'abierta',
    colores: {
      camiseta: 0x25272E,
      manga: 0x25272E,
      ribete: 0x25272E,
      short: 0x1D1F26,
      piernas: 0x1D1F26,
      pantalon: 0x1D1F26,
      guantes: 0x4A9FD8,
      zapato: NE
    }
  };
  var ENT = Object.assign({}, ARB, {
    gorra: true,
    colores: Object.assign({}, ARB.colores, {
      camiseta: AM,
      manga: AM,
      ribete: NE,
      gorra: RO
    })
  });
  var FIJO = function (t) {
      return {
        boca: 'seria',
        cejas: 0.75,
        parpado: C.parpado(t, 0.5)
      };
    },
    ESF = function (t) {
      return {
        boca: 'dientes',
        cejas: 0.9,
        parpado: Math.max(0.2, C.parpado(t, 0.5))
      };
    },
    CANSA = function (t) {
      return {
        boca: 'abierta',
        abre: 0.42 + 0.26 * Math.sin(t * 6.5),
        cejas: 0.5,
        alza: 0.3,
        parpado: 0.42
      };
    },
    FEL = function (t) {
      return {
        boca: 'abierta',
        abre: 0.62,
        feliz: true,
        alza: 0.4,
        parpado: C.parpado(t, 0.1)
      };
    };
  // una toma en la jaula; f: las figuras. La luz se acomoda a la camara: la principal entra de costado (q.lado grados), una azul recorta por detras y otra cae del techo
  function jaula(a, b, n, f, cam, q) {
    q = q || {};
    var ult = null,
      sol = q.sol;
    if (!sol) {
      try {
        var c0 = cam(0.5, (a + b) / 2, (b - a) / 2, null),
          az = Math.atan2(c0.p[0] - c0.m[0], c0.p[2] - c0.m[2]) + (q.lado == null ? 52 : q.lado) * C.G2R,
          el = (q.alto == null ? 46 : q.alto) * C.G2R;
        sol = [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)];
      } catch (e) {
        sol = [0.45, 0.72, 0.53];
      }
    }
    k.plano(a, b, n, 'tarima', Object.assign({
      sinSitio: true,
      lugar: L,
      sombraR: 3.4,
      figs: f
    }, q, {
      luz: Object.assign({}, LUZ.arena, {
        sol: norma(sol)
      }, q.luz),
      cam: function (x, t, u, F, to) {
        ult = cam(x, t, u, F, to);
        return ult;
      },
      luces: function (F) {
        var g = F[0] ? F[0].torax.o : ult.m,
          d = norma(sub([g[0], 0, g[2]], [ult.p[0], 0, ult.p[2]])),
          l = [d[2], 0, -d[0]];
        return [{
          p: [0, 7, 0],
          alcance: 15,
          color: 0xFFF2DC,
          k: 1.3,
          dir: [0, -1, 0],
          cono: 0.80
        }, {
          p: add(g, add(mul(d, 2.3), add(mul(l, q.contra || 1.5), [0, 1.5, 0]))),
          alcance: 7,
          color: 0x5C9CFF,
          k: q.azul == null ? 9 : q.azul
        }];
      },
      polvo: function (e, u, t, F, to, v) {
        C.arenaViva(e, t, v, q.viva);
        C.flashes(e, t);
        if (q.polvo) q.polvo(e, u, t, F, to, v);
      },
      obj: function (ob, u, t, F, qq) {
        G.octagono(ob, t, q.oct);
        if (q.obj) q.obj(ob, u, t, F, qq);
      }
    }));
  }
  // la camara que sigue y tiembla en cada golpe; hits: segundos (u)
  function cam(p, m, p2, m2, f, o) {
    o = o || {};
    return function (q, t, u) {
      var e = o.lin ? q : suave(-0.08, 1.08, q),
        h = C.mano(t, o.mano == null ? 0.016 : o.mano, a7(p)),
        x = 0;
      (o.hits || []).forEach(function (w) {
        var z = u - w;
        if (z >= 0 && z < 0.4) x += Math.exp(-z * 11) * Math.sin(z * 58);
      });
      var A = Array.isArray(f) ? lerp(f[0], f[1], e) : f,
        r = o.r || [0, 0],
        c = add(mez(p, p2, e), add(h, [0.035 * x, 0.045 * x, 0])),
        d = mez(m, m2, e);
      return {
        p: c,
        m: add(d, [0, 0.03 * x, 0]),
        fov: A - 1.6 * Math.abs(x),
        rola: lerp(r[0], r[1], e) + 1.2 * x,
        foco: ve.largo(sub(c, d)),
        ap: o.ap == null ? 0.0055 : o.ap,
        libre: true
      };
    };
  }
  function a7(p) {
    return Math.abs(p[0] * 7 + p[2] * 3) + 1;
  }
  function pol(r, g, y) {
    return [Math.sin(g * C.G2R) * r, y, Math.cos(g * C.G2R) * r];
  }
  function giro(r0, g0, y0, r1, g1, y1, m0, m1, f) {
    return function (q, t) {
      var e = suave(-0.05, 1.05, q),
        c = add(pol(lerp(r0, r1, e), lerp(g0, g1, e), lerp(y0, y1, e)), C.mano(t, 0.02, g0));
      return {
        p: c,
        m: mez(m0, m1, e),
        fov: Array.isArray(f) ? lerp(f[0], f[1], e) : f,
        libre: true,
        ap: 0.004
      };
    };
  }
  // salen chispas de sudor en el golpe
  function chispa(e, u, w, c, n) {
    var x = u - w;
    if (x < 0 || x > 0.45) return;
    for (var i = 0; i < (n || 22); i++) {
      var a = azar(i * 3 + w) * 6.283,
        b = azar(i * 5 + w) * 2 - 1,
        v = 0.8 + 1.9 * azar(i * 7 + w);
      e(c[0] + Math.cos(a) * v * x, c[1] + b * 0.6 * v * x - 2.4 * x * x + 0.3 * x, c[2] + Math.sin(a) * v * x, 0.0065, a, 1.6, 1, i, 0.92, 0.96, 1, 0.9 * (1 - x / 0.45));
    }
  }
  var TP = [0, 0, 0.51],
    RP = [0, 0, -0.51],
    F1 = {
      modelo: TOR,
      cara: ESF,
      sudor: 1
    },
    F2 = {
      modelo: RIV,
      sudor: 1
    };
  function tor(o) {
    return Object.assign({}, F1, {
      pose: function (u) {
        return C.guardia(u, Object.assign({
          p: TP,
          rumbo: 180
        }, typeof o === 'function' ? o(u) : o));
      }
    });
  }
  function riv(o, m) {
    return Object.assign({}, F2, {
      cara: ESF,
      pose: function (u) {
        return C.guardia(u + 0.31, Object.assign({
          p: RP,
          rumbo: 0
        }, typeof o === 'function' ? o(u) : o));
      }
    }, m);
  }
  var mas = function (L) {
    return L.map(function (x) {
      return [x[0] + 0.31, x[1]];
    });
  };
  function arbitro(p, r, o) {
    return Object.assign({
      modelo: ARB,
      pose: function (u) {
        return C.parado(u, {
          p: p,
          rumbo: r,
          ancho: 0.16,
          agacha: 0.03
        });
      }
    }, o);
  }

  // las marcas de la pelea: crecen desde el primer cruce (moretones, una cortada en la ceja y poca sangre)
  function dano(t) {
    return suave(46.2, 53.5, t) * (t < 100 ? 1 : 0);
  }
  function carT(f) {
    return function (t) {
      var m = dano(t),
        c = Object.assign({}, f(t));
      if (m > 0.02) {
        c.golpes = [{
          x: -0.040,
          y: 1.664,
          r: 0.040,
          k: 0.95 * m,
          tono: '74,30,84'
        }, {
          x: -0.052,
          y: 1.650,
          r: 0.030,
          k: 0.55 * m,
          tono: '120,34,70'
        }, {
          x: 0.062,
          y: 1.630,
          r: 0.034,
          k: 0.85 * m,
          tono: '172,38,40'
        }, {
          x: 0.014,
          y: 1.738,
          r: 0.026,
          k: 0.65 * m,
          tono: '140,44,62'
        }];
        if (m > 0.55) c.corte = [{
          x: 0.040,
          y: 1.714,
          l: 0.020,
          a: -0.25,
          baja: 0.030 * suave(0.55, 1, m)
        }];
      }
      return c;
    };
  }
  function carR(f) {
    return function (t) {
      var m = dano(t),
        c = Object.assign({}, f(t));
      if (m > 0.02) {
        c.golpes = [{
          x: 0.040,
          y: 1.668,
          r: 0.044,
          k: 0.95 * m,
          tono: '64,26,78'
        }, {
          x: -0.060,
          y: 1.632,
          r: 0.036,
          k: 0.88 * m,
          tono: '170,36,40'
        }];
        if (m > 0.35) c.corte = [{
          x: -0.052,
          y: 1.660,
          l: 0.022,
          a: 0.35,
          baja: 0.040 * suave(0.35, 1, m)
        }].concat(m > 0.6 ? [{
          x: 0.007,
          y: 1.633,
          l: 0.006,
          a: 0,
          baja: 0.017
        }] : []);
      }
      return c;
    };
  }
  // un cruce de verdad: L: [[segundo, quien (0 Tor, 1 rival), tipo, cuanto llega]]; la camara tiembla, vuela el sudor y suena en cada uno
  var SG = [];
  function cruce(a, b, n, L, c, q) {
    q = q || {};
    var K = C.cruce(L),
      en = K.gira(q.gira),
      hits = K.hits.map(function (h) {
        return h[0];
      }),
      aT = q.aT || function (u) {
        return a - (q.desde || 0) + u;
      };
    K.hits.forEach(function (h) {
      var s = +aT(h[0]).toFixed(2);
      if (s >= a && s < b) SG.push(['golpe', s, +(0.22 + 0.36 * h[2]).toFixed(2)]);
    });
    var f = [{
      modelo: TOR,
      cara: C.dolor(K.a.pega, carT(q.cT || ESF), q.tau),
      sudor: 1,
      pose: function (u) {
        return C.pelea(u, Object.assign({
          en: en[0],
          cansa: q.cansa,
          fase: 0
        }, K.a));
      }
    }, {
      modelo: RIV,
      cara: C.dolor(K.b.pega, carR(q.cR || ESF), q.tau),
      sudor: 1,
      pose: function (u) {
        return C.pelea(u, Object.assign({
          en: en[1],
          cansa: q.cansa,
          fase: 0.37
        }, K.b));
      }
    }].concat(q.otros || []);
    jaula(a, b, n, f, c(hits), Object.assign({
      desde: 0
    }, q, {
      polvo: function (e, u, t, F) {
        K.hits.forEach(function (h) {
          var x = u - h[0];
          if (h[2] < 0.4 || h[3] === 'low' || x < 0 || x > 0.45) return;
          var V = F[h[1]],
            w = h[3] === 'cuerpo' || h[3] === 'patada' ? C.pegado(V, 'torax', [0, 1.18, 0.1]) : C.pegado(V, 'cabeza', [0, 1.64, 0.08]);
          chispa(e, u, h[0], w, Math.round(14 + 20 * h[2]));
          if (dano(t) > 0.4 && h[3] !== 'cuerpo' && h[3] !== 'patada') for (var i = 0; i < 5; i++) {
            var an = azar(i * 5 + h[0]) * 6.283,
              v = 0.7 + 1.0 * azar(i * 3 + h[0]);
            e(w[0] + Math.cos(an) * v * x, w[1] + 0.5 * x - 2.6 * x * x + 0.1 * azar(i) * x, w[2] + Math.sin(an) * v * x, 0.006, an, 1.6, 1, i, 0.62, 0.06, 0.05, 0.9 * (1 - x / 0.45));
          }
        });
        if (q.polvo) q.polvo(e, u, t, F);
      }
    }));
  }
  // la camara de un cruce, medida desde el eje de la pelea (gira con ellos): ang en grados desde Tor, r, y
  function gc(a0, r0, y0, m0, a1, r1, y1, m1, f, o) {
    o = o || {};
    return function (hits) {
      return function (q, t, u) {
        var e = suave(-0.06, 1.06, q),
          x = 0,
          h = C.mano(t, o.mano == null ? 0.024 : o.mano, a0);
        hits.forEach(function (w) {
          var z = u - w;
          if (z >= 0 && z < 0.4) x += Math.exp(-z * 11) * Math.sin(z * 58);
        });
        x = clamp(x, -1.2, 1.2);
        var p = add(pol(lerp(r0, r1, e), lerp(a0, a1, e), lerp(y0, y1, e)), add(h, [0.035 * x, 0.045 * x, 0])),
          m = [(o.c || [0, 0])[0], lerp(m0, m1, e) + 0.03 * x, (o.c || [0, 0])[1]];
        return {
          p: p,
          m: m,
          fov: lerp(f[0], f[1], e) - 1.6 * Math.abs(x),
          rola: lerp((o.r || [0, 0])[0], (o.r || [0, 0])[1], e) + 1.2 * x,
          libre: true,
          ap: o.ap || 0.0065,
          foco: ve.largo(sub(p, m))
        };
      };
    };
  }

  // camara lenta en el golpe: la accion corre normal hasta u1, va a v de velocidad por d segundos de video y sigue; devuelve { tau, aT }
  function lento(a, u0, u1, d, v) {
    var s1 = u1 - u0,
      u2 = u1 + d * v;
    return {
      tau: function (t) {
        var x = t - a;
        return x < s1 ? u0 + x : x < s1 + d ? u1 + (x - s1) * v : u2 + (x - s1 - d);
      },
      aT: function (u) {
        return a + (u < u1 ? u - u0 : u < u2 ? s1 + (u - u1) / v : s1 + d + u - u2);
      }
    };
  }
  // el mismo cruce visto por dos o mas camaras: C2 = [segundo del corte, nombre, camara, opciones]
  function cruces(a, b, n, L, c, q, C2) {
    var t0 = a,
      T = [[a, n, c, {}]].concat(C2);
    T.forEach(function (x, i) {
      cruce(x[0], i < T.length - 1 ? T[i + 1][0] : b, x[1], L, x[2], Object.assign({}, q, x[3], {
        desde: x[0] - t0
      }));
    });
  }
  // caminando por el tunel hacia la camara
  function tunel(a, b, n, c, q) {
    q = q || {};
    var A = C.actor(C.CAMINA, {
      v: 1.35,
      f: 0.98,
      suelo: function () {
        return 0;
      }
    });
    k.plano(a, b, n, 'tarima', Object.assign({
      sinSitio: true,
      lugar: L,
      luz: Object.assign({}, LUZ.arena, {
        sol: norma([0.82, 0.50, 0.42]),
        solK: 2.0,
        ambK: 0.36,
        horK: 0.32,
        dens: 0.018
      }),
      sombraR: 3.2,
      desde: 0.6,
      figs: [{
        modelo: de({
          manoL: 'puno',
          manoR: 'puno'
        }),
        cara: FIJO,
        sudor: 1,
        pose: function (u) {
          var p = C.locomocion(u, A),
            d = [0, 0, -4.2];
          p.o = add(p.o, d);
          ['L', 'R'].forEach(function (S) {
            p['pie' + S].p = add(p['pie' + S].p, d);
          });
          var w = Math.sin(u * 6.2832 * 0.98),
            R = C.sitio([0, 0, p.o[2]], 0);
          C.lleva(p, 'L', R.w(0.17, 1.20 + 0.05 * w, 0.27 + 0.05 * w), 1, {
            polo: [0.75, -0.8, -0.3],
            dedos: norma([-0.45, 0.45, 0.75]),
            pulgar: norma([-0.5, 0.6, -0.5])
          });
          C.lleva(p, 'R', R.w(-0.17, 1.20 - 0.05 * w, 0.27 - 0.05 * w), 1, {
            polo: [-0.75, -0.8, -0.3],
            dedos: norma([0.45, 0.45, 0.75]),
            pulgar: norma([0.5, 0.6, -0.5])
          });
          return p;
        }
      }],
      luces: function (F) {
        var z = F[0].torax.o[2];
        return [{
          p: [-1.5, 2.3, z + 1.9],
          alcance: 4.2,
          color: 0xFFE2B4,
          k: 4.2,
          dir: norma([1.5, -1.0, -1.9]),
          cono: 0.72
        }, {
          p: [1.4, 1.9, z - 1.6],
          alcance: 6,
          color: 0x5C9CFF,
          k: 9
        }];
      },
      polvo: function (e, u, t, F, to, v) {
        C.tunelVivo(e, t, v);
        C.flashes(e, t, 0.5);
      },
      obj: function (ob) {
        G.tunel(ob);
      },
      cam: c
    }, q));
  }

  /* 1 · EL GANCHO: seis mundos en cinco segundos, cada corte cae en una palabra */
  (function () {
    var S = lento(0, 0.04, 0.39, 0.22, 0.12);
    jaula(0, 0.71, 'estas loco', [{
      modelo: TOR,
      cara: ESF,
      sudor: 1,
      pose: function (u) {
        return C.pelea(u, {
          p: [0, 0, 0],
          rumbo: 0,
          dist: function () {
            return 1.13;
          },
          golpes: [[0.40, 'cruz']]
        });
      }
    }], cam([0.20, 1.50, 1.74], [0.0, 1.50, 0.2], [0.13, 1.575, 1.215], [0.02, 1.515, 0.2], [56, 64], {
      r: [6, -3],
      hits: [0.395],
      ap: 0.0025
    }), {
      desde: 0,
      lado: -48,
      tau: S.tau
    });
    SG.push(['golpe', 0.35, 0.6]);
  })();
  tunel(0.71, 1.67, 'algun dia', function (q, t, u, F) {
    var z = F[0].pelvis.o[2],
      m = C.mano(t, 0.03, 4),
      e = suave(-0.1, 1.1, q);
    return {
      p: [lerp(0.95, 0.55, e) + m[0], lerp(0.42, 0.62, e) + m[1], z + lerp(3.0, 2.3, e)],
      m: [0, lerp(1.10, 1.22, e), z],
      fov: 54,
      rola: lerp(-6, 1, e),
      libre: true,
      ap: 0.005
    };
  });
  (function () {
    var S = lento(1.67, 0.78, 0.985, 0.44, 0.16);
    cruce(1.67, 2.31, 'pelear', [[1.0, 0, 'alta', 1]], gc(108, 2.60, 1.12, 1.34, 96, 2.40, 1.16, 1.36, [53, 49], {
      r: [-7, 4],
      mano: 0.03,
      c: [0, -0.04]
    }), {
      gira: {
        a: 0,
        w: 0
      },
      tau: S.tau,
      aT: S.aT,
      lado: -40
    });
  })();
  (function () {
    jaula(2.31, 3.27, 'el titulo', [{
      modelo: TOR,
      cara: FEL,
      sudor: 1,
      pose: function (u) {
        var p = C.parado(u + 1, {
          p: [0, 0, 0],
          ancho: 0.18
        });
        p.cabeza[0] -= 10;
        ['L', 'R'].forEach(function (S) {
          var l = S === 'L' ? 1 : -1;
          C.lleva(p, S, [l * 0.40, 1.93 + 0.025 * Math.sin(u * 11 + l), 0.05], 1, {
            polo: [l, -0.3, -0.15],
            dedos: norma([l * 0.10, 1, 0.05]),
            pulgar: [-l * 0.4, 0, 1]
          });
        });
        return p;
      }
    }], cam([0.16, 0.86, 0.72], [0, 1.03, 0.1], [0.34, 0.72, 2.15], [0, 1.44, 0], [44, 54], {
      r: [8, -2],
      mano: 0.02
    }), {
      desde: 0,
      oct: {
        fiesta: 1
      },
      lado: 38,
      luz: {
        solC: 0xFFE0A0,
        solK: 1.75
      },
      obj: function (ob, u, t, F) {
        G.cintoOro(ob, 'oro', F[0]);
      },
      polvo: function (e, u) {
        C.papelitos(e, u + 1.2, [0, 3.2, 0.4], {
          n: 120,
          radio: 2.6,
          alto: 3.2
        });
        [[0.05, 1.085, 0.3], [-0.06, 1.01, 1.9], [0.115, 1.055, 3.4]].forEach(function (g) {
          var b = Math.pow(Math.max(0, Math.sin(u * 7 + g[2])), 6);
          if (b > 0.03) {
            e(g[0], g[1], 0.170, 0.055 * b, 0.4, 0.10, 3, 1, 1, 0.95, 0.75, 2.2 * b);
            e(g[0], g[1], 0.170, 0.055 * b, 1.97, 0.10, 3, 1, 1, 0.95, 0.75, 2.2 * b);
          }
        });
      }
    });
  })();
  cruce(3.27, 4.10, 'la ufc', [[0.20, 0, 'jab', 1], [0.46, 0, 'patada', 1]], function () {
    return function (q, t) {
      var e = suave(-0.15, 1.1, q),
        g = lerp(28, 52, e) * C.G2R,
        r = lerp(7.0, 2.9, e),
        m = C.mano(t, 0.03, 3);
      return {
        p: [Math.sin(g) * r + m[0], lerp(13.6, 5.9, e) + m[1], Math.cos(g) * r],
        m: [0, 0.4, 0],
        fov: lerp(62, 54, e),
        rola: lerp(-16, 4, e),
        libre: true,
        ap: 0.002
      };
    };
  }, {
    sombraR: 6,
    otros: [arbitro([-1.7, 0, 0.3], 100)],
    oct: {
      fiesta: 1
    },
    viva: {
      k: 1.3
    }
  });
  jaula(4.10, 5.06, 'mira este video', [{
    modelo: de({
      manoR: 'senala',
      manoL: 'puno',
      colores: {
        camiseta: AM,
        short: NE,
        guantes: BL
      }
    }),
    cara: function (t) {
      return k.boca(t, {
        cejas: 0.55,
        parpado: 0
      });
    },
    sudor: 1,
    pose: function (u) {
      var p = C.parado(u + 2, {
          p: [0, 0, 0.10 * suave(0, 0.4, u)],
          ancho: 0.20,
          agacha: 0.03
        }),
        e = suave(-0.06, 0.20, u) + 0.10 * Math.sin(Math.PI * suave(0.02, 0.42, u));
      p.pelvis[1] += 14 * e;
      p.torax[1] += 12 * e;
      p.torax[0] += 7 * e;
      p.cabeza[1] -= 24 * e;
      C.lleva(p, 'L', add(p.o, [0.27, 0.13, 0.20]), 1, {
        polo: [0.7, -0.5, -0.8],
        dedos: norma([-0.35, 0.45, 0.8]),
        pulgar: [-0.5, 0.6, -0.4]
      });
      return C.apunta(p, e, [0.07, 0.03, 0.50], [0.10, 0.04, 1], [0.5, 0.85, 0]);
    }
  }], cam([0.30, 1.42, 2.05], [-0.04, 1.44, 0.1], [0.16, 1.46, 1.66], [-0.04, 1.47, 0.1], [52, 50], {
    r: [-5, 1],
    ap: 0.0045
  }), {
    desde: 0
  });
  /* 2 · QUE ES: lo de pie, lo de cerca, el derribo y el piso: por eso son mixtas */
  cruce(5.06, 5.94, 'los pies', [[0.46, 0, 'low', 1]], gc(72, 2.75, 0.26, 0.86, 92, 2.45, 0.32, 0.86, [56, 54], {
    r: [-5, 3],
    mano: 0.03
  }), {
    gira: {
      a: 0,
      w: 8
    }
  });
  cruce(5.94, 6.98, 'la empresa', [[0.20, 0, 'jab', 1], [0.42, 0, 'cruz', 0], [0.84, 1, 'gancho', 0.8]], function () {
    return giro(11.5, -40, 6.2, 8.0, 6, 3.6, [0, 0.5, 0], [0, 0.8, 0], [56, 48]);
  }, {
    sombraR: 6,
    otros: [arbitro([1.7, 0, 0.1], -90)]
  });
  cruce(6.98, 7.86, 'artes marciales', [[0.16, 0, 'jab', 1], [0.38, 0, 'cruz', 1], [0.68, 0, 'gancho', 1]], gc(90, 2.35, 1.38, 1.36, 102, 2.15, 1.42, 1.38, [50, 48], {
    r: [-5, 4],
    mano: 0.035,
    c: [0, -0.10]
  }), {
    gira: {
      a: 0,
      w: 10
    }
  });
  derribo(7.86, 8.72, 'mixtas', cam([2.9, 0.55, -0.9], [0, 1.06, 0.1], [2.65, 0.50, 0.1], [0, 1.08, 0.2], [55, 53], {
    r: [-6, 4]
  }), function (t) {
    return 0.22 + (t - 7.86) * 0.88;
  });
  piso(8.72, 9.54, 'las mma', cam([-1.3, 0.55, -1.9], [0.12, 0.50, 0.05], [-0.95, 0.62, -1.75], [0.14, 0.53, 0.05], [50, 47], {
    r: [5, -1],
    mano: 0.03
  }), {});
  (function () {
    var S = lento(9.54, 0, 1.33, 0.24, 0.24);
    cruce(9.54, 11.16, 'la mas importante', [[0.26, 0, 'jab', 1], [0.48, 0, 'cruz', 1], [0.80, 1, 'gancho', 0], [1.34, 0, 'patada', 1]], gc(62, 3.3, 0.55, 1.08, 104, 2.75, 0.75, 1.14, [54, 50], {
      r: [5, -4]
    }), {
      gira: {
        a: 0,
        w: 16
      },
      tau: S.tau,
      aT: S.aT,
      oct: {
        fiesta: 1
      },
      lado: -46
    });
  })();

  /* 3 · LOS PESOS: una escalera, cada escalon un peso */
  var KG = [['PAJA', 52], ['MOSCA', 57], ['GALLO', 61], ['PLUMA', 66], ['LIGERO', 70], ['WÉLTER', 77], ['MEDIANO', 84], ['SEMIPESADO', 93], ['PESADO', 120]],
    XE = function (i) {
      return (i - 4) * 1.32;
    },
    HE = function (i) {
      return 0.55 + i * 0.17;
    },
    CP = [RO, VE, AZ, 0x8C4FB0, AM, 0xD97A2B, 0x2F9FA8, 0x9A3A4A, 0x3E4250],
    PL = [0x2A211C, 0x6B4A2E, 0x1B1B1E, 0x8A5A34, 0, 0x2A211C, 0xB8893F, 0x1B1B1E, 0x3A2A20],
    LPE = {
      alto: function () {
        return -1.1;
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-12, 12],
      ancho: [-12, 12],
      paso: 2,
      lejos: 120,
      arena: 0x23262F,
      arena2: 0x2A2D38,
      ondas: 0,
      vuela: 0,
      suelo: 'pasto'
    };
  function luchador(i, cuando, a) {
    return {
      modelo: i === 4 ? TOR : Object.assign({}, RIV, {
        pelo: PL[i],
        lejos: false,
        colores: {
          camiseta: CP[i],
          short: NE,
          guantes: NE,
          ribete: BL
        }
      }),
      cara: function (t) {
        return t > cuando ? {
          boca: 'sonrisa',
          cejas: 0.4,
          parpado: C.parpado(t, i)
        } : FIJO(t);
      },
      pose: function (u, to) {
        var T = a + u,
          e = suave(cuando - 0.1, cuando + 0.22, T),
          p = C.parado(u + i, {
            p: [XE(i), HE(i), -0.6],
            rumbo: 0,
            ancho: 0.17
          }),
          s = C.sitio([XE(i), HE(i), -0.6], 0);
        ['L', 'R'].forEach(function (S) {
          var l = S === 'L' ? 1 : -1;
          C.lleva(p, S, add([XE(i), HE(i), -0.6], i % 2 ? [l * 0.36, 1.66, 0.16] : [l * 0.12, 1.36, 0.36]), e, {
            polo: i % 2 ? [l, -0.25, 0.1] : [l * 0.6, -1, 0],
            dedos: i % 2 ? norma([-l * 0.45, 0.6, -0.1]) : norma([-l * 0.1, 0.75, 0.6]),
            pulgar: i % 2 ? [0, 0, -1] : [-l, 0.3, -0.3]
          });
        });
        return p;
      }
    };
  }
  // la luz de la tarima: un filo amarillo y otro azul por detras de la figura, haces que barren y flashes
  function recortePe(k, al, fijo) {
    return function (F) {
      var z = fijo || (F[0] ? F[0].torax.o : [0, 1.3, 0]),
        at = fijo || z[1] > 1.6 ? -2.3 : z[2] - 1.6;
      return [{
        p: [z[0] - 1.5, z[1] + 1.0, at],
        alcance: al,
        color: 0xFFD27A,
        k: k
      }, {
        p: [z[0] + 1.6, z[1] + 0.8, at],
        alcance: al,
        color: 0x5C9CFF,
        k: 8
      }];
    };
  }
  function hacesPe(e, u, t, F, to, v) {
    if (v && v.der) for (var i = 0; i < 5; i++) {
      var x = -5.2 + i * 2.6;
      C.haz(e, v, [x, 6.2, -2.4], [x + 1.5 * Math.sin(t * 0.8 + i * 1.9), 0.4, 0.6], 0.10, 0.95, i % 2 ? [1.0, 0.82, 0.5] : [0.55, 0.72, 1.0], 0.13);
    }
    C.flashes(e, t, 0.35);
  }
  function escalera(a, b, n, I, W, c) {
    k.plano(a, b, n, 'tarima', {
      sinSitio: true,
      lugar: LPE,
      luz: LUZ.pesaje,
      sombraR: 3.2,
      desde: 0,
      luces: recortePe(9, 4.5),
      polvo: hacesPe,
      figs: I.map(function (i, j) {
        return luchador(i, W[j], a);
      }),
      obj: function (ob, u, t) {
        G.pesaje(ob, t, {
          telon: false
        });
        KG.forEach(function (q, i) {
          G.escalon(ob, i, XE(i), HE(i), q[0], q[1]);
        });
      },
      cam: c
    });
  }
  function todos(a, b, n, c) {
    k.plano(a, b, n, 'tarima', {
      sinSitio: true,
      lugar: LPE,
      luz: LUZ.pesaje,
      sombraR: 6,
      desde: a - 11.16,
      luces: recortePe(12, 9, [0, 2.6, -0.6]),
      polvo: hacesPe,
      figs: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) {
        var f = luchador(i, 99, 11.16);
        if (i !== 4) f.modelo = Object.assign({}, f.modelo, {
          lejos: true
        });
        return f;
      }),
      obj: function (ob, u, t) {
        G.pesaje(ob, t, {
          telon: false
        });
        KG.forEach(function (q, i) {
          G.escalon(ob, i, XE(i), HE(i), q[0], q[1]);
        });
      },
      cam: c
    });
  }
  todos(11.16, 12.42, 'varios pesos', cam([-6.9, 1.25, 1.5], [-3.6, 1.62, -0.6], [-3.9, 1.55, 1.9], [-0.9, 2.05, -0.6], [56, 54], {
    r: [-7, -2]
  }));
  todos(12.42, 13.55, 'los nueve', cam([5.6, 2.15, 1.7], [2.6, 2.62, -0.6], [3.3, 2.05, 2.5], [0.9, 2.45, -0.6], [56, 58], {
    r: [6, 1]
  }));
  function tira(i, j, W) {
    return function (q, t) {
      var x,
        c = 0,
        n,
        s,
        r = 0;
      for (n = 0; n < W.length; n++) {
        s = n ? suave(W[n] - 0.42, W[n] + 0.05, t) : 1;
        if (n) c += s;
        r = lerp(r, clamp((t - W[n] + (n ? 0.05 : 0.40)) / 1.25, 0, 1), s);
      }
      x = i + c;
      var m = C.mano(t, 0.018, i),
        l = Math.cos(x * Math.PI),
        X = XE(x),
        H = HE(x);
      return {
        p: [X + 0.95 * l + m[0], H + 0.62 + 0.20 * r + m[1], 2.55 - 0.30 * r],
        m: [X, H + 1.06 + 0.06 * r, -0.6],
        fov: 52,
        rola: l * (4 - 3 * r),
        libre: true,
        ap: 0.006,
        foco: 3.1
      };
    };
  }
  escalera(13.55, 16.45, 'paja mosca gallo', [0, 1, 2], [13.95, 14.95, 15.85], tira(0, 2, [13.95, 14.95, 15.85]));
  escalera(16.45, 19.45, 'pluma ligero welter', [3, 4, 5], [16.75, 17.75, 18.85], tira(3, 5, [16.75, 17.75, 18.85]));
  escalera(19.45, 22.93, 'mediano a pesado', [6, 7, 8], [19.75, 20.50, 22.25], tira(6, 8, [19.75, 20.50, 22.25]));

  /* 4 · EL PESO LIGERO */
  var SP = [0, 0, -0.95],
    GO = [0.45, 0.80, 1.55, 1.90, 2.25, 2.80];
  function sala(a, b, n, q) {
    k.plano(a, b, n, 'gym', Object.assign({
      desde: 0
    }, q));
  }
  function saco(a, b, n, d, c) {
    sala(a, b, n, {
      desde: d,
      sudor: 1,
      cara: ESF,
      pose: function (u) {
        return C.guardia(u, {
          p: [0, 0, 0],
          rumbo: 180,
          dist: 0.985,
          golpes: [[GO[0], 'jab'], [GO[1], 'cruz'], [GO[2], 'jab'], [GO[3], 'cruz'], [GO[4], 'gancho'], [GO[5], 'cruz']]
        });
      },
      obj: function (ob, u) {
        var x = 0;
        GO.forEach(function (g) {
          var z = u - g;
          if (z > 0) x += Math.exp(-z * 2.6) * Math.sin(z * 5.4) * 4.5;
        });
        G.sacoBox(ob, [0, 0, -1.08], [x, x * 0.25]);
      },
      polvo: function (e, u) {
        GO.forEach(function (g) {
          chispa(e, u, g, [0, 1.45, -0.86], 12);
        });
      },
      cam: c
    });
  }
  saco(22.93, 24.42, 'vas a pelear', 0, cam([2.3, 1.25, 0.9], [0, 1.24, -0.45], [2.0, 1.32, 0.1], [0, 1.28, -0.45], [50, 48], {
    r: [-4, 2],
    hits: GO
  }));
  saco(24.42, 26.00, 'el saco de cerca', 1.49, cam([-2.15, 1.02, -1.35], [0.02, 1.26, -0.42], [-1.85, 1.12, -1.25], [0.02, 1.30, -0.42], [52, 50], {
    r: [6, -2],
    hits: GO
  }));
  sala(26.00, 27.60, 'setenta kilos', {
    modelo: de({
      manoL: 'puno',
      manoR: 'puno'
    }),
    cara: FIJO,
    pose: function (u) {
      var p = C.parado(u, {
        p: [0, 0, 0],
        ancho: 0.17
      });
      ['L', 'R'].forEach(function (S) {
        var l = S === 'L' ? 1 : -1;
        C.lleva(p, S, [l * 0.36, 1.66, 0.14], suave(0.05, 0.4, u), {
          polo: [l, -0.25, 0.1],
          dedos: norma([-l * 0.45, 0.6, -0.1]),
          pulgar: [0, 0, -1]
        });
      });
      return p;
    },
    cam: cam([-0.5, 0.85, 3.5], [0, 1.05, 0], [0.25, 0.95, 3.0], [0, 1.12, 0], [50, 48], {
      r: [4, 0]
    })
  });
  k.corre(27.60, 29.10, 'el corte', 'gym', {
    cara: CANSA,
    sudor: 1,
    corr: {
      v: 0,
      f: 1.45,
      z: -0.4,
      x: 0,
      modelo: de({
        mono: true,
        fino: true,
        gorra: true,
        descalzo: false,
        colores: {
          mono: 0x6E747E,
          camiseta: 0x6E747E,
          manga: 0x6E747E,
          pantalon: 0x6E747E,
          piernas: 0x6E747E,
          gorra: RO,
          guantes: NE,
          zapato: RO
        }
      }),
      parche: C.LISO
    },
    cam: function (g, q, t) {
      var m = C.mano(t, 0.03, 5);
      return {
        p: [1.6 + m[0], 1.25 + m[1], 2.5],
        m: [0, 1.20, -0.4],
        fov: 48,
        libre: true,
        ap: 0.005,
        rola: lerp(-4, 2, q)
      };
    }
  });
  cruce(29.10, 31.42, '25 minutos', [[0.40, 1, 'jab', 0], [0.66, 0, 'cruz', 1], [0.95, 0, 'low', 1], [1.38, 1, 'patada', 0], [1.72, 0, 'upper', 1], [1.98, 0, 'gancho', 0.8]], gc(118, 3.9, 2.0, 0.92, 92, 3.5, 1.5, 0.98, [56, 54], {
    r: [3, -1]
  }), {
    sombraR: 5,
    gira: {
      a: 20,
      w: -12
    },
    otros: [arbitro([-2.0, 0, -0.4], 80)]
  });

  /* 5 · ETAPA 1: LA BASCULA */
  function pesaje(a, b, n, q) {
    k.plano(a, b, n, 'tarima', Object.assign({
      sinSitio: true,
      lugar: LPE,
      luz: LUZ.pesaje,
      sombraR: 3.4,
      desde: 0,
      luces: recortePe(8, 4.5)
    }, q, {
      polvo: function (e, u, t, F, to, v) {
        hacesPe(e, u, t, F, to, v);
        if (q.polvo) q.polvo(e, u);
      },
      obj: function (ob, u, t, F) {
        G.pesaje(ob, t, {
          telon: q.telon
        });
        G.basculaP(ob, [0, 0, 0], 0);
        if (q.obj) q.obj(ob, u, t, F);
      }
    }));
  }
  function oficial(x, r) {
    return {
      modelo: Object.assign({}, ARB, {
        manoL: 'relajada',
        manoR: 'relajada'
      }),
      pose: function (u) {
        return C.parado(u + x, {
          p: [x, 0, -0.5],
          rumbo: r,
          ancho: 0.15
        });
      }
    };
  }
  function sube(u) {
    var A = C.actor(C.CAMINA, {
        v: 1.05,
        f: 0.92,
        suelo: function (x, z) {
          return 0.112 * suave(-0.42, -0.24, z) * (Math.abs(x) < 0.5 ? 1 : 0);
        },
        ruta: null
      }),
      p = C.locomocion(u, A);
    return p;
  }
  pesaje(31.42, 33.20, 'la bascula', {
    figs: [],
    cam: cam([-1.25, 0.50, 2.0], [0.22, 0.62, 0.05], [-0.55, 0.80, 2.5], [0.20, 0.86, 0.05], [50, 48], {
      r: [-6, 0]
    })
  });
  function enBal(u, ma, e) {
    var p = C.parado(u, {
      p: [0, 0.112, -0.04],
      ancho: 0.15
    });
    if (ma) ['L', 'R'].forEach(function (S) {
      var l = S === 'L' ? 1 : -1;
      C.lleva(p, S, ma(l), e, {
        polo: [l, -0.25, 0.1],
        dedos: norma([-l * 0.45, 0.6, -0.1]),
        pulgar: [0, 0, -1]
      });
    });
    return p;
  }
  pesaje(33.20, 35.30, 'tu primer rival', {
    telon: false,
    figs: [{
      modelo: de({
        manoL: 'relajada',
        manoR: 'relajada'
      }),
      cara: FIJO,
      pose: function (u) {
        var p = enBal(u);
        p.cabeza[0] += 18 * suave(0.2, 0.7, u);
        return p;
      }
    }, oficial(1.35, -70), oficial(-1.35, 70)],
    cam: cam([0.9, 1.35, 3.6], [0, 1.15, 0], [0.45, 1.45, 2.7], [0, 1.32, 0], [48, 45], {
      r: [-3, 1]
    })
  });
  function limite(a, b, n, d, c) {
    pesaje(a, b, n, {
      desde: d,
      figs: [{
        modelo: de({
          manoL: 'relajada',
          manoR: 'relajada'
        }),
        cara: function (t) {
          return {
            boca: 'seria',
            cejas: -0.4,
            alza: 0.4,
            parpado: C.parpado(t, 0.4)
          };
        },
        sudor: 1,
        pose: function (u) {
          var p = enBal(u);
          p.cabeza[0] += 20;
          return p;
        }
      }, oficial(1.35, -70)],
      cam: c
    });
  }
  limite(35.30, 37.10, 'el limite', 0, cam([-1.0, 1.75, 1.95], [0, 1.28, 0.15], [-0.75, 1.65, 1.70], [0, 1.34, 0.15], [48, 46], {
    r: [4, 0]
  }));
  limite(37.10, 38.95, 'las 155', 1.8, cam([-2.05, 0.50, 0.95], [0, 1.05, 0], [-1.85, 0.62, 1.15], [0, 1.16, 0], [54, 50], {
    r: [6, 0]
  }));
  pesaje(38.95, 40.72, 'dio el peso', {
    figs: [{
      modelo: TOR,
      cara: FEL,
      pose: function (u) {
        return enBal(u, function (l) {
          return [l * 0.30, 2.02 + 0.02 * Math.sin(u * 9), 0.06];
        }, suave(-0.05, 0.28, u));
      }
    }, oficial(1.35, -70), oficial(-1.35, 70)],
    polvo: function (e, u) {
      C.papelitos(e, u, [0, 3.4, 0], {
        n: 60,
        radio: 2.2,
        alto: 3.4
      });
    },
    cam: cam([0.3, 0.75, 3.7], [0, 1.35, 0], [0, 0.85, 3.3], [0, 1.42, 0], [52, 50], {
      r: [3, -1]
    })
  });

  /* 6 · ETAPA 2: EL OCTAGONO */
  tunel(40.72, 42.06, 'el tunel', function (q, t, u, F) {
    var z = F[0].pelvis.o[2],
      m = C.mano(t, 0.03, 9),
      e = suave(-0.05, 1.05, q);
    return {
      p: [lerp(-1.1, -0.7, e) + m[0], lerp(1.62, 1.50, e) + m[1], z + lerp(2.7, 1.9, e)],
      m: [0, lerp(1.30, 1.42, e), z],
      fov: 50,
      rola: lerp(5, -1, e),
      libre: true,
      ap: 0.0055
    };
  }, {
    desde: 1.2,
    luz: Object.assign({}, LUZ.arena, {
      sol: norma([0.45, 0.84, -0.40]),
      solK: 1.9,
      ambK: 0.42,
      horK: 0.36,
      dens: 0.022
    })
  });
  (function () {
    var A = C.actor(C.CAMINA, {
      v: 1.25,
      f: 0.95,
      suelo: function () {
        return 0;
      }
    });
    jaula(42.06, 43.45, 'entrada', [{
      modelo: de({
        manoL: 'puno',
        manoR: 'puno'
      }),
      cara: FIJO,
      pose: function (u) {
        var p = C.locomocion(u, A),
          d = [0, 0, -3.3];
        p.o = add(p.o, d);
        ['L', 'R'].forEach(function (S) {
          p['pie' + S].p = add(p['pie' + S].p, d);
        });
        return p;
      }
    }], function (q, t, u, F) {
      var z = F[0].pelvis.o[2],
        m = C.mano(t, 0.02, 4),
        e = suave(0, 1, q);
      return {
        p: [lerp(1.0, 0.5, e) + m[0], lerp(0.75, 1.15, e) + m[1], z + lerp(3.4, 2.6, e)],
        m: [0, lerp(1.15, 1.30, e), z],
        fov: 50,
        rola: lerp(-4, 1, e),
        libre: true,
        ap: 0.005
      };
    }, {
      desde: 1.9,
      sombraR: 4
    });
  })();
  function asaltos(a, b, n, d, c) {
    jaula(a, b, n, [tor({
      p: [0, 0, 0.95]
    }), riv({
      p: [0, 0, -0.95]
    }), {
      modelo: ARB,
      pose: function (u) {
        var p = C.parado(u, {
          p: [-1.05, 0, 0],
          rumbo: 90,
          ancho: 0.17
        });
        var e = suave(0.1, 0.5, u) - suave(1.5, 1.72, u);
        return C.lleva(p, 'R', [-0.42, 1.28, 0.02], e, {
          polo: [0, -1, -0.5],
          dedos: [1, 0.05, 0],
          pulgar: [0, 1, 0]
        });
      }
    }], c, {
      desde: d
    });
  }
  asaltos(43.45, 44.66, 'cinco asaltos', 0, cam([3.8, 1.45, 0.4], [-0.3, 1.0, 0], [3.5, 1.5, 0.0], [-0.3, 1.05, 0], [60, 57], {
    r: [-3, 1]
  }));
  asaltos(44.66, 45.70, 'cara a cara', 1.21, cam([0.66, 1.58, -1.95], [0.02, 1.40, 0.6], [0.56, 1.60, -1.80], [0.0, 1.42, 0.6], [44, 40], {
    r: [4, 0],
    ap: 0.006
  }));
  cruce(45.70, 47.55, 'no da tregua', [[0.22, 0, 'jab', 1], [0.42, 0, 'cruz', 1], [0.70, 1, 'gancho', 0], [0.94, 0, 'cuerpo', 1], [1.18, 0, 'upper', 1], [1.42, 1, 'low', 1], [1.68, 0, 'cruz', 1]], gc(38, 2.3, 1.58, 1.34, 66, 2.25, 1.45, 1.32, [52, 50], {
    r: [5, -2],
    mano: 0.035
  }), {
    gira: {
      w: 18
    }
  });
  (function () {
    var tau = function (t) {
      var a = t - 47.55;
      return a < 0.62 ? a : a < 1.27 ? 0.62 + (a - 0.62) * 0.26 : 0.789 + (a - 1.27);
    };
    cruce(47.55, 49.42, 'cruce de golpes', [[0.30, 1, 'jab', 0], [0.74, 0, 'cruz', 1], [0.755, 1, 'cruz', 1], [1.16, 0, 'patada', 1]], gc(82, 2.55, 1.42, 1.34, 100, 2.45, 1.40, 1.30, [48, 47], {
      r: [-4, 3]
    }), {
      gira: {
        w: 6,
        cerca: 0.47
      },
      tau: tau,
      aT: function (u) {
        return 47.55 + (u < 0.62 ? u : u < 0.789 ? 0.62 + (u - 0.62) / 0.26 : 1.27 + u - 0.789);
      }
    });
  })();

  /* 7 · ETAPA 3: DE PIE Y AL PISO */
  cruces(49.42, 52.15, 'cambio de plano', [[0.30, 1, 'low', 0], [1.00, 0, 'frontal', 1], [1.40, 1, 'jab', 1], [1.62, 1, 'cruz', 0], [1.92, 0, 'low', 1], [2.32, 0, 'gancho', 1]], gc(58, 3.3, 0.40, 1.02, 92, 3.0, 0.50, 1.06, [54, 52], {
    r: [-4, 2]
  }), {
    gira: {
      w: 22
    }
  }, [[50.72, 'de mas cerca', gc(-62, 2.45, 1.34, 1.24, -72, 2.35, 1.22, 1.22, [53, 51], {
    r: [5, -2],
    mano: 0.03
  }), {}]]);
  cruce(52.15, 53.85, 'intercambio', [[0.20, 0, 'jab', 1], [0.42, 1, 'cruz', 1], [0.66, 0, 'gancho', 1], [0.90, 1, 'cuerpo', 1], [1.12, 0, 'cruz', 1], [1.48, 0, 'rodilla', 1]], gc(-96, 2.7, 1.25, 1.24, -112, 2.45, 1.30, 1.22, [54, 52], {
    r: [5, -3],
    mano: 0.035,
    c: [0, 0.08]
  }), {
    gira: {
      w: -16
    }
  });
  // el derribo: el rival entra bajo a las piernas y Tor cae de espaldas
  function entra(u) {
    var e = suave(0.25, 0.75, u),
      z = lerp(-0.95, -0.10, e),
      s = C.sitio([0, 0, z], 0),
      p = C.guardia(u, {
        p: [0, 0, z],
        rumbo: 0,
        baja: 0
      });
    p.o = [0, lerp(0.86, 0.56, e), z];
    p.pelvis = [lerp(6, 46, e), lerp(-26, 0, e), 0];
    p.abdomen = [lerp(7, 14, e), 0, 0];
    p.torax = [lerp(8, 10, e), 0, 0];
    p.cuello = [-14 * e, 0, 0];
    p.cabeza = [-24 * e, lerp(20, 24, e), 0];
    p.pieL = {
      p: s.w(0.14, 0.088, lerp(0.26, 0.34, e)),
      gira: 6,
      polo: s.d(0.3, 0.2, 1)
    };
    p.pieR = {
      p: s.w(-0.16, 0.11, lerp(-0.27, -0.46, e)),
      cab: lerp(14, 40, e),
      gira: -10,
      polo: s.d(-0.2, 0, 1)
    };
    ['L', 'R'].forEach(function (S) {
      var l = S === 'L' ? 1 : -1;
      C.lleva(p, S, s.w(l * lerp(0.13, 0.27, e), lerp(1.38, 0.62, e), lerp(0.3, 0.60, e)), 1, {
        polo: s.d(l, -0.3, -0.1),
        dedos: s.d(-l * 0.2 * e, lerp(0.7, 0, e), 1),
        pulgar: s.d(-l * 0.3, 1, 0)
      });
    });
    return p;
  }
  function cae(u) {
    var e = suave(0.62, 1.10, u),
      p = C.guardia(u, {
        p: [0, 0, 0.62],
        rumbo: 180
      }),
      q = C.derribado(u, {
        p: [0, 0, 1.05],
        rumbo: 0,
        lucha: 0
      });
    return e <= 0 ? p : C.mezclaPose(p, q, e);
  }
  function derribo(a, b, n, c, tau) {
    jaula(a, b, n, [{
      modelo: TOR,
      cara: carT(ESF),
      sudor: 1,
      pose: function (u) {
        return C.guardia(u, {
          p: [0, 0, 0.62],
          rumbo: 180,
          baja: 0.8 * suave(0.3, 0.7, u)
        });
      }
    }, {
      modelo: de(Object.assign({}, RIV, {
        manoL: 'abierta',
        manoR: 'abierta'
      })),
      cara: carR(ESF),
      sudor: 1,
      pose: entra
    }], c, {
      tau: tau
    });
  }
  derribo(53.85, 55.55, 'el derribo', cam([3.2, 0.8, -0.3], [0, 1.04, 0.1], [2.8, 0.6, 0.35], [0, 0.98, 0.25], [52, 50], {
    r: [-3, 4]
  }), function (t) {
    return (t - 53.85) * 0.62;
  });
  var DP = [-0.30, 0, 0];
  function piso(a, b, n, c, o) {
    o = o || {};
    var d0 = o.desde || 0;
    jaula(a, b, n, [{
      modelo: de({
        manoL: 'agarra',
        manoR: 'agarra'
      }),
      cara: carT(ESF),
      sudor: 1,
      pose: function (u) {
        return C.derribado(u, {
          p: add(DP, [0, 0.26 * (1 - suave(-0.05, 0.13, o.cae ? u : 1)), 0]),
          rumbo: 90,
          lucha: o.cae ? suave(0.4, 0.9, u) : 1
        });
      }
    }, {
      modelo: de(Object.assign({}, RIV, {
        manoL: 'agarra',
        manoR: 'agarra'
      })),
      cara: ESF,
      sudor: 1,
      pose: function (u) {
        var g = C.derribado(u, {
          p: DP,
          rumbo: 90,
          lucha: o.cae ? suave(0.4, 0.9, u) : 1
        })._g;
        return C.encima(u, {
          p: [0.06, 0.30 * (o.cae ? 1 - suave(-0.05, 0.16, u) : 0), 0.66],
          rumbo: 180,
          agarra: g
        });
      }
    }].concat(o.arb ? [{
      modelo: ARB,
      pose: function (u) {
        return C.hincadoRing(u, {
          p: [1.65, 0, -0.55],
          rumbo: -72
        });
      }
    }] : []), c, {
      desde: d0,
      polvo: function (e, u) {
        if (o.cae) for (var i = 0; i < 24; i++) {
          var an = i / 24 * 6.283,
            x = u - 0.08;
          if (x > 0 && x < 0.7) e(Math.cos(an) * (0.6 + 1.4 * x), 0.06 + 0.25 * x, Math.sin(an) * (0.5 + 1.2 * x), 0.16 + 0.3 * x, an, 1, 0, i, 0.86, 0.85, 0.82, 0.20 * (1 - x / 0.7));
        }
      }
    });
  }
  piso(55.55, 56.95, 'al piso', cam([1.9, 1.0, -2.5], [0.05, 0.35, 0.1], [1.6, 0.8, -2.3], [0.05, 0.38, 0.1], [48, 46], {
    r: [5, 0],
    hits: [0.10]
  }), {
    cae: 1
  });
  piso(56.95, 58.42, 'la sumision', cam([-1.3, 0.66, -2.0], [0.12, 0.50, 0.05], [-1.0, 0.72, -1.95], [0.14, 0.53, 0.05], [48, 46], {
    r: [-4, 1],
    mano: 0.028
  }), {
    arb: 1
  });
  piso(58.42, 59.95, 'defiendete', cam([0.55, 1.95, -0.95], [0.02, 0.40, 0.05], [0.35, 1.65, -0.85], [0.0, 0.42, 0.05], [48, 44], {
    r: [10, -4],
    mano: 0.03
  }), {
    arb: 1,
    desde: 1.47
  });

  /* 8 · ETAPA 4: LA ESQUINA */
  var BA = [0, 0, -3.35];
  function sentado(u, h) {
    var p = C.sentadoEn(u, {
        p: [0, 0.50, -3.35],
        rumbo: 0,
        recuesta: 3,
        pies: 0.42,
        abre: 0.17
      }),
      r = Math.sin(u * (h || 6));
    p.torax[0] += 9 + 3 * r;
    p.abdomen[0] += 3;
    p.cabeza[0] -= 6 + 2 * r;
    ['L', 'R'].forEach(function (S) {
      var l = S === 'L' ? 1 : -1;
      p['brazo' + S] = {
        p: [l * 0.20, 0.735, -3.02],
        polo: [l, -0.2, -0.6],
        dedos: norma([-l * 0.25, -0.3, 1]),
        pulgar: [-l, 0.4, 0]
      };
    });
    return p;
  }
  var BOT = null,
    EJ = norma([-0.80, 0.46, -0.38]);
  // la toalla del ayudante: tela de verdad, agarrada por dos esquinas, que sube, cae y ondea para dar aire
  var TOA = null,
    TX = -0.70,
    TZ = -3.16;
  function toaY(u) {
    return 1.43 + 0.075 * Math.sin(u * 8);
  }
  function toalla(ob, u) {
    var nu = 14,
      nv = 9,
      W = 0.42,
      L = 0.46,
      pts = new Float32Array(nu * nv * 3),
      x,
      y,
      i,
      j;
    TOA = TOA || C.tela(nu, nv, BL, 2, 0.009);
    for (j = 0; j < nv; j++) {
      x = TX - 0.022;
      y = toaY(u) + 0.006;
      var v = j / (nv - 1) - 0.5;
      for (i = 0; i < nu; i++) {
        var s = i / (nu - 1);
        pts.set([x, y - 0.018 * s * Math.cos(v * 9 + u * 3), TZ + v * W * (1 + 0.04 * s)], (j * nu + i) * 3);
        var an = -0.55 - 0.45 * s + (0.18 + 0.85 * s) * Math.sin(u * 8 + 1.35 - 1.9 * s);
        x += Math.cos(an) * L / (nu - 1);
        y += Math.sin(an) * L / (nu - 1);
      }
    }
    ob.push({
      id: 'toalla',
      tela: TOA,
      pts: pts,
      linea: 0.0013
    });
  }
  function esquina(a, b, n, c, q) {
    q = q || {};
    jaula(a, b, n, [{
      modelo: de({
        manoL: q.agua ? 'agarra' : 'relajada',
        manoR: 'relajada'
      }),
      cara: carT(q.cara || CANSA),
      sudor: 1,
      pose: q.pose || function (u) {
        var p = sentado(u, q.agua ? 2.5 : q.h);
        if (q.agua) {
          var F = C.esqueleto(p),
            bo = C.pegado(F, 'cabeza', [0, 1.602, 0.118]);
          p._b = add(bo, mul(EJ, -0.262));
          C.lleva(p, 'L', add(p._b, add(mul(EJ, 0.10), [0.012, -0.012, 0.045])), 1, {
            polo: [1, -0.7, 0.1],
            dedos: norma([-0.42, -0.30, -0.85]),
            pulgar: EJ
          });
          BOT = p._b;
        }
        return p;
      }
    }, {
      modelo: Object.assign({}, ENT, {
        manoR: 'abierta'
      }),
      cara: function (t) {
        return {
          boca: 'abierta',
          abre: 0.15 + 0.35 * Math.abs(Math.sin(t * 9)),
          cejas: 0.5,
          parpado: C.parpado(t, 2)
        };
      },
      pose: function (u) {
        var p = C.hincadoRing(u, {
            p: [0.95, 0, -2.75],
            rumbo: -122
          }),
          a = Math.sin(u * 5);
        C.lleva(p, 'R', [0.52, 1.06 + 0.07 * a, -2.84], 1, {
          polo: [0.3, -1, 0.3],
          dedos: norma([-0.8, 0.25, -0.5]),
          pulgar: [0.2, 1, 0.1]
        });
        return p;
      }
    }].concat(q.solo ? [] : [{
      modelo: Object.assign({}, ENT, {
        manoL: 'hoja',
        manoR: 'hoja',
        gorra: false
      }),
      pose: function (u) {
        var p = C.parado(u, {
          p: [-1.14, 0, -3.18],
          rumbo: 88,
          ancho: 0.16
        });
        p.torax[0] += 10;
        p.cabeza[0] += 10;
        ['L', 'R'].forEach(function (S) {
          var l = S === 'L' ? -1 : 1;
          C.toma3(p, S, 'hoja', {
            en: [TX, toaY(u), TZ + l * 0.165],
            eje: norma([0.90, -0.30, -l * 0.25]),
            cara: [0.30, 0.95, 0]
          }, 1, {
            polo: [-0.2, -1, l * 0.6]
          });
        });
        return p;
      }
    }]), c, {
      desde: q.desde || 0,
      sombraR: 3,
      polvo: function (e, u, t, F) {
        C.sudor(e, u, F[0], 6);
      },
      obj: function (ob, u, t, F) {
        G.banquito(ob, BA);
        G.balde(ob, [0.62, 0, -3.55]);
        if (q.agua) G.botella(ob, 'agua', C.Me(BOT, norma(ve.cruz(EJ, [0, 0, 1])), EJ, norma(ve.cruz(norma(ve.cruz(EJ, [0, 0, 1])), EJ))), AZ);
        if (!q.solo) toalla(ob, u);
      }
    });
  }
  esquina(59.95, 61.85, 'la esquina', cam([1.9, 1.7, 0.6], [0.05, 0.95, -3.1], [1.5, 1.45, -0.1], [0.05, 0.98, -3.1], [48, 46], {
    r: [-3, 1]
  }), {});
  esquina(61.85, 63.36, '60 segundos', cam([-0.9, 1.25, -0.9], [0.02, 1.02, -3.2], [-0.65, 1.22, -1.15], [0.02, 1.06, -3.2], [48, 45], {
    r: [4, 0]
  }), {
    h: 7
  });
  esquina(63.36, 64.90, 'las pulsaciones', cam([0.72, 1.08, -1.75], [0.02, 1.16, -3.15], [0.50, 1.12, -1.95], [0.02, 1.18, -3.15], [42, 38], {
    r: [-5, 0],
    ap: 0.007
  }), {
    h: 7,
    desde: 1.51,
    solo: 1
  });
  esquina(64.90, 67.05, 'rehidratarte', cam([0.75, 1.32, -1.45], [0.06, 1.13, -3.1], [0.55, 1.30, -1.75], [0.06, 1.16, -3.1], [44, 41], {
    r: [-4, 0]
  }), {
    agua: 1,
    solo: 1,
    h: 5,
    cara: function (t) {
      return {
        boca: 'o',
        abre: 0.25,
        cejas: 0,
        parpado: 0.55
      };
    }
  });
  esquina(67.05, 68.85, 'corregir el plan', cam([-0.75, 1.14, -1.05], [0.36, 1.00, -3.0], [-0.60, 1.16, -1.30], [0.36, 1.02, -3.0], [52, 50], {
    r: [3, -1]
  }), {
    solo: 1,
    h: 4,
    cara: FIJO
  });
  cruce(68.85, 70.18, 'volver a la pelea', [[0.26, 0, 'jab', 1], [0.46, 0, 'cruz', 1], [0.72, 1, 'gancho', 0], [1.02, 0, 'alta', 1]], gc(70, 2.7, 1.20, 1.22, 92, 2.6, 1.25, 1.22, [52, 50], {
    r: [-5, 2]
  }), {
    gira: {
      w: 14
    }
  });

  /* 9 · LOS JUECES */
  cruces(70.18, 73.75, 'nadie gana', [[0.55, 1, 'jab', 0.7], [1.05, 0, 'cruz', 1], [1.62, 1, 'low', 1], [2.12, 0, 'jab', 1], [2.42, 1, 'cruz', 1], [2.95, 0, 'gancho', 1]], gc(64, 3.9, 1.85, 0.98, 84, 3.5, 1.60, 1.04, [48, 46], {
    r: [0, 0]
  }), {
    cansa: 1,
    cT: CANSA,
    cR: CANSA,
    gira: {
      w: 10
    },
    polvo: function (e, u, t, F) {
      C.sudor(e, u, F[0], 6);
    }
  }, [[71.40, '25 minutos', gc(106, 2.30, 1.42, 1.38, 94, 2.15, 1.45, 1.40, [49, 46], {
    r: [-4, 2],
    mano: 0.03
  }), {}], [72.52, 'desgaste', gc(-70, 2.7, 0.60, 1.10, -96, 2.45, 0.72, 1.16, [54, 50], {
    r: [5, -3],
    mano: 0.03
  }), {}]]);
  // los jueces escriben de verdad: la punta del lapiz corre por el renglon y va dejando la tinta
  var YH = PIS + 0.784,
    CAJ = [0x2B3550, 0x5A3440, 0x2F4648],
    hojaJ = function (j) {
      return {
        p: [j * 1.05 + 0.005, YH, 7.045],
        X: [1, 0, 0],
        Z: [0, 0, 1],
        N: [0, 1, 0]
      };
    },
    OJ = {
      renglon: 0.10,
      vel: 1.10,
      filas: 5
    };
  function juezP(j) {
    return {
      modelo: Object.assign({}, ARB, {
        fino: true,
        pelo: [0x4A3A2C, 0xB9B4AA, 0x1B1B1E][j + 1],
        manoL: 'relajada',
        manoR: 'lapiz',
        colores: Object.assign({}, ARB.colores, {
          camiseta: CAJ[j + 1],
          manga: CAJ[j + 1],
          ribete: CAJ[j + 1],
          guantes: 0xF6F2EC
        })
      }),
      cara: function (t) {
        return {
          boca: 'seria',
          cejas: 0.35,
          parpado: Math.max(0.35, C.parpado(t, j + 2))
        };
      },
      pose: function (u) {
        var x = j * 1.05,
          p = C.sentadoEn(u + j, {
            p: [x, PIS + 0.475, 7.6],
            rumbo: 180,
            recuesta: -13,
            pies: 0.40,
            piso: PIS
          }),
          m = 1 - 0.75 * suave(0.45, 0.65, Math.sin(u * 1.5 + j * 2.4 - 1.2));
        p.cabeza[0] += lerp(-4, 20, m);
        p.cuello[0] += 10 * m;
        C.lleva(p, 'L', [x - 0.13, PIS + 0.808, 7.20], 1, {
          polo: [-0.9, -0.3, 0.6],
          dedos: norma([0.45, -0.10, -1]),
          pulgar: [1, 0.3, 0]
        });
        return C.escribe(p, 'R', hojaJ(j), u + (j + 1) * 0.7, Object.assign({
          polo: [0.9, -0.5, 0.35]
        }, OJ));
      }
    };
  }
  function juecesP(a, b, n, d, c) {
    k.plano(a, b, n, 'tarima', {
      sinSitio: true,
      lugar: L,
      luz: luzM(),
      sombraR: 3.4,
      desde: d,
      figs: [-1, 0, 1].map(juezP),
      polvo: function (e, u, t) {
        C.flashes(e, t, 0.7);
      },
      obj: function (ob, u, t, F) {
        G.octagono(ob, t);
        P.pon(ob, 'mesaJ', function () {
          var L = [P.caja(3.5, 0.05, 0.72, 0x15171C, 12, [0, PIS + 0.75, 7.08]), P.caja(3.5, 0.72, 0.04, 0x202430, 2, [0, PIS + 0.37, 6.74])];
          [-1, 0, 1].forEach(function (j) {
            var x = j * 1.05;
            L.push(P.caja(0.23, 0.006, 0.30, BL, 0, [x + 0.055, PIS + 0.779, 7.03]), P.caja(0.19, 0.0012, 0.030, 0xE03A2F, 0, [x + 0.055, PIS + 0.7825, 6.905]), P.caja(0.19, 0.0012, 0.003, 0x8E9196, 0, [x + 0.055, PIS + 0.7825, 6.94]), P.cil(0.05, 0.045, 0.13, 0x7FB4D8, 3, [x - 0.36, PIS + 0.84, 7.02], null, 18), P.caja(0.46, 0.05, 0.42, 0x2A2D36, 2, [x, PIS + 0.43, 7.6]), P.caja(0.46, 0.50, 0.05, 0x2A2D36, 2, [x, PIS + 0.78, 7.86]));
            [0, 1, 2, 3, 4].forEach(function (h) {
              L.push(P.caja(0.19, 0.0010, 0.0012, 0xB9C4D4, 0, [x + 0.055, PIS + 0.7825, 7.049 + h * 0.012]));
            });
          });
          return C.juntar(L);
        }, C.Mt([0, 0, 0], 0), {
          linea: 0.0012
        });
        F.forEach(function (f, i) {
          C.lapiz(ob, 'lapJ' + i, f, 'R');
          C.tinta(ob, 'tiJ' + i, hojaJ(i - 1), u + i * 0.7, OJ);
        });
      },
      cam: c
    });
  }
  juecesP(73.75, 75.15, 'los jueces', 0, cam([1.95, 0.45, 4.9], [0.1, 0.02, 7.5], [1.35, 0.35, 5.2], [0.05, 0.02, 7.5], [48, 46], {
    r: [-3, 1]
  }));
  juecesP(75.15, 76.60, 'la tarjeta', 1.4, cam([-0.52, 0.18, 6.35], [0.03, -0.12, 7.12], [-0.34, 0.12, 6.50], [0.03, -0.16, 7.10], [44, 41], {
    r: [3, 0],
    mano: 0.006,
    ap: 0.003
  }));
  function luzM() {
    return Object.assign({}, LUZ.arena, {
      sol: [0.34, 0.72, -0.60],
      dens: 0.018
    });
  }
  function anuncio(a, b, n, e0, c, q) {
    q = q || {};
    jaula(a, b, n, [{
      modelo: e0 ? de({
        manoL: 'senala'
      }) : TOR,
      cara: carT(e0 ? FEL : FIJO),
      sudor: 1,
      pose: function (u) {
        var e = e0 ? 1 : 0,
          p = C.parado(u, {
            p: [0.0, 0, 0],
            ancho: 0.17
          });
        C.lleva(p, 'R', mez([-0.36, 0.86, 0.10], [-0.36, 2.02 + 0.02 * Math.sin(u * 7), 0.06], e), 1, {
          polo: [-1, -0.3, -0.1],
          dedos: norma([0, lerp(-1, 1, e), 0.15]),
          pulgar: [0.2, 0, 1]
        });
        if (e0) {
          var kl = suave(0.35, 0.80, u);
          if (kl < 1) C.lleva(p, 'L', [0.34, 1.90 + 0.04 * Math.sin(u * 9), 0.10], 1 - kl, {
            polo: [1, -0.3, 0],
            dedos: norma([-0.1, 1, 0.1]),
            pulgar: [-0.2, 0, -1]
          });
          if (kl > 0) C.loco(p, u, kl, {
            S: 'L'
          });
        }
        return p;
      }
    }, {
      modelo: Object.assign({}, ARB, {
        manoL: 'agarra',
        manoR: 'agarra'
      }),
      pose: function (u) {
        var e = e0 ? 1 : 0,
          p = C.parado(u + 1, {
            p: [-0.74, 0, -0.06],
            ancho: 0.17
          });
        C.lleva(p, 'L', mez([-0.40, 0.93, 0.10], [-0.395, 1.945 + 0.02 * Math.sin(u * 7), 0.055], e), 1, {
          polo: [0.6, -0.6, -0.4],
          dedos: norma([0.7, 0.1, 0.4]),
          pulgar: [0, e > 0.5 ? 1 : -1, 0.1]
        });
        return p;
      }
    }, Object.assign({}, F2, {
      cara: carR(function () {
        return {
          boca: 'seria',
          cejas: -0.5,
          alza: 0.3,
          parpado: 0.6
        };
      }),
      pose: function (u) {
        var p = C.parado(u + 2, {
          p: [-1.55, 0, 0],
          ancho: 0.17
        });
        if (e0) p.cabeza[0] += 16 * suave(0.1, 0.6, u);
        return p;
      }
    })], c, {
      desde: q.desde || 0,
      sombraR: q.sombraR || 3.4,
      oct: {
        fiesta: e0
      },
      obj: function (ob, u, t, F) {
        if (e0) G.cintoOro(ob, 'oro', F[0]);
      },
      polvo: function (e, u, t) {
        if (e0) C.papelitos(e, u, [0, 3.6, 0.3], {
          n: 130,
          radio: 3.2,
          alto: 3.6
        });
      }
    });
  }
  anuncio(76.60, 77.95, 'la decision', 0, cam([-0.6, 1.10, 4.3], [-0.74, 1.15, 0], [-0.7, 1.15, 3.9], [-0.74, 1.20, 0], [53, 52], {
    r: [-2, 0]
  }));
  anuncio(77.95, 79.16, 'una locura', 1, cam([0.5, 0.95, 3.2], [-0.12, 1.38, 0], [0.30, 1.30, 2.5], [0.0, 1.50, 0], [54, 50], {
    r: [4, -1]
  }));
  anuncio(79.16, 80.37, 'la arena entera', 1, giro(7.6, 30, 5.4, 4.4, -6, 2.3, [-0.3, 0.8, 0], [-0.35, 1.15, 0], [56, 48]), {
    desde: 1.21,
    sombraR: 6
  });

  /* 10 · LA PREGUNTA */
  function pregunta(a, b, n, c, f, g, cej) {
    jaula(a, b, n, [{
      modelo: de({
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      sudor: 1,
      cara: carT(function (t) {
        return k.boca(t, cej);
      }),
      pose: function (u) {
        var t = a + u,
          p = C.parado(t, {
            p: [0, 0, 0.4],
            rumbo: 4,
            ancho: 0.15
          });
        return C.gesto(p, t, voz(t), g, 4, {
          gira: -2
        });
      }
    }], cam(c[0], c[1], c[2], c[3], f, {
      r: c[4],
      mano: 0.012
    }), {
      desde: 0,
      obj: function (ob, u, t, F) {
        G.cintoOro(ob, 'oro', F[0]);
      }
    });
  }
  pregunta(80.37, 83.20, 'te animas', [[-0.55, 1.35, 3.35], [0, 1.36, 0.4], [-0.32, 1.44, 2.75], [0, 1.44, 0.4], [-2, 1]], [48, 45], 'explica', {
    cejas: 0.15
  });
  pregunta(83.20, 84.83, 'te leo', [[0.42, 1.52, 2.4], [0, 1.50, 0.4], [0.30, 1.54, 2.1], [0, 1.52, 0.4], [1, 0]], 43, 'mano', {
    cejas: 0.05,
    feliz: true
  });
  var PES = [[13.62, 14.52], [14.60, 15.42], [15.50, 16.40], [16.52, 17.36], [17.44, 18.42], [18.50, 19.40], [19.52, 20.38], [20.46, 21.72], [21.80, 22.86]];
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.22
    },
    titulo: 'Pelear por el título de la UFC (cine 3D)',
    etapasDe: 4,
    etapaPre: 'ETAPA ',
    paso: 'pasto',
    accion: 2.06,
    escenas: [{
      nombre: 'gancho',
      dur: 5.10,
      vo: 'Si estás loco y algún día quieres pelear por el título mundial de la UFC, mira este video.'
    }, {
      nombre: 'que es',
      dur: 6.06,
      vo: 'La UFC es la empresa promotora de artes marciales mixtas, las MMA, más importante del mundo.'
    }, {
      nombre: 'los pesos',
      dur: 11.77,
      vo: 'Existen varios pesos en la UFC: peso paja, peso mosca, peso gallo, peso pluma, peso ligero, peso wélter, peso mediano, semipesado y peso pesado.'
    }, {
      nombre: 'peso ligero',
      dur: 8.49,
      vo: 'En este video simularemos que vas a pelear por el peso ligero pesando 70 kilos y desde el corte previo hasta los 25 minutos en el octágono.'
    }, {
      nombre: 'etapa 1',
      dur: 9.30,
      vo: 'Etapa 1. La báscula. Tu primer rival es el peso. Tienes que marcar el límite de 155 libras para que te valga el título.'
    }, {
      nombre: 'etapa 2',
      dur: 8.70,
      vo: 'Etapa dos, entrada al octágono. Son cinco asaltos de cinco minutos donde el ritmo no te da tregua desde el primer cruce de golpes.'
    }, {
      nombre: 'etapa 3',
      dur: 10.53,
      vo: 'Etapa 3. Cambio de plano. Arrancas de pie intercambiando golpes. Y en cuestión de segundos puedes terminar en el piso y te toca defenderte de una posible sumisión.'
    }, {
      nombre: 'etapa 4',
      dur: 10.23,
      vo: 'Etapa 4. La esquina. Tienes exactamente 60 segundos para bajar pulsaciones, rehidratarte y corregir tu plan antes de volver a darte golpes.'
    }, {
      nombre: 'jueces',
      dur: 7.77,
      vo: 'Si nadie logra ganar después de 25 minutos de desgaste y de pelea, la decisión final queda en manos de los jueces.'
    }, {
      nombre: 'verdad',
      dur: 2.42,
      vo: 'La verdad, una verdadera locura.'
    }, {
      nombre: 'pregunta',
      dur: 4.46,
      vo: 'Y tú, ¿te animas a pelear algún día en la UFC? Te leo en los comentarios.'
    }],
    etapas: [[31.47, 33.12, 1, 'LA BÁSCULA', 74], [40.77, 43.37, 2, 'EL OCTÁGONO', 72], [49.47, 52.07, 3, 'CAMBIO DE PLANO', 62], [60.0, 61.77, 4, 'LA ESQUINA', 74]],
    rotulos: [[0.03, 1.60, '¿ESTÁS *LOCO*?', 1.3], [2.84, 4.04, 'EL *TÍTULO* MUNDIAL', 1.0], [5.98, 6.94, 'LA MÁS *GRANDE*', 1.1], [7.02, 9.48, 'ARTES MARCIALES *MIXTAS*', 0.84], [11.24, 13.47, '*9* PESOS', 1.4]].concat(PES.map(function (q, i) {
      return [q[0], q[1], KG[i][0] === 'SEMIPESADO' ? '*SEMIPESADO*' : 'PESO *' + KG[i][0] + '*', 1.15];
    }), [[23.01, 25.92, 'PESO *LIGERO*', 1.2], [27.68, 29.02, 'EL *CORTE*', 1.3], [33.28, 35.22, 'TU PRIMER *RIVAL*', 1.05], [39.03, 40.64, '¡DISTE EL *PESO*!', 1.1], [45.78, 47.47, 'SIN *TREGUA*', 1.25], [47.63, 49.34, 'CRUCE DE *GOLPES*', 1.0], [52.23, 53.77, 'DE *PIE*', 1.35], [53.93, 55.47, 'EL *DERRIBO*', 1.2], [55.63, 56.87, '¡AL *PISO*!', 1.3], [57.03, 59.87, 'DEFIÉNDETE *YA*', 1.1], [64.98, 66.97, 'TOMA *AGUA*', 1.25], [67.13, 68.77, 'NUEVO *PLAN*', 1.25], [68.93, 70.10, '¡A *PELEAR*!', 1.3], [73.83, 76.52, 'LOS *JUECES*', 1.25], [76.68, 77.87, 'LA *DECISIÓN*', 1.15], [78.03, 80.29, 'UNA VERDADERA *LOCURA*', 0.9], [80.45, 83.12, '¿TE *ANIMAS*?', 1.25]]),
    fichas: PES.map(function (q, i) {
      return [q[0] + 0.12, q[1], 'HASTA ' + KG[i][1] + ' KG', 'amarillo'];
    }),
    contadores: [{
      de: 50,
      a: 70,
      unidad: 'KG',
      dec: 0,
      cuando: 26.05,
      corre: [26.1, 27.05],
      hasta: 27.52,
      y: 1240,
      px: 200
    }, {
      de: 0,
      a: 25,
      unidad: 'MIN',
      dec: 0,
      cuando: 29.18,
      corre: [29.2, 30.0],
      hasta: 31.34,
      y: 1240,
      px: 200
    }, {
      de: 158,
      a: 155,
      unidad: 'LB',
      dec: 0,
      cuando: 35.4,
      corre: [35.5, 37.3],
      hasta: 38.87,
      y: 1240,
      px: 210
    }, {
      de: 0,
      a: 5,
      unidad: 'ASALTOS',
      dec: 0,
      cuando: 43.53,
      corre: [43.55, 43.95],
      hasta: 45.62,
      y: 1240,
      px: 190
    }, {
      de: 60,
      a: 42,
      unidad: 'S',
      dec: 0,
      cuando: 61.93,
      corre: [63.2, 64.82],
      hasta: 64.82,
      y: 1240,
      px: 220
    }, {
      de: 0,
      a: 25,
      unidad: 'MIN',
      dec: 0,
      cuando: 70.26,
      corre: [70.3, 71.9],
      hasta: 73.67,
      y: 1240,
      px: 200
    }],
    claves: {
      loco: 'rojo',
      'título': 'amarillo',
      ufc: 'amarillo',
      mma: 'amarillo',
      mixtas: 'amarillo',
      mundo: 'amarillo',
      pesos: 'amarillo',
      paja: 'amarillo',
      mosca: 'amarillo',
      gallo: 'amarillo',
      pluma: 'amarillo',
      ligero: 'amarillo',
      'wélter': 'amarillo',
      mediano: 'amarillo',
      semipesado: 'amarillo',
      pesado: 'amarillo',
      kilos: 'amarillo',
      corte: 'rojo',
      'octágono': 'amarillo',
      'báscula': 'amarillo',
      rival: 'rojo',
      peso: 'amarillo',
      155: 'amarillo',
      libras: 'amarillo',
      cinco: 'amarillo',
      tregua: 'rojo',
      golpes: 'rojo',
      piso: 'rojo',
      'sumisión': 'rojo',
      esquina: 'amarillo',
      60: 'amarillo',
      segundos: 'amarillo',
      pulsaciones: 'rojo',
      rehidratarte: 'verde',
      plan: 'verde',
      25: 'amarillo',
      minutos: 'amarillo',
      desgaste: 'rojo',
      'decisión': 'amarillo',
      jueces: 'amarillo',
      locura: 'rojo',
      animas: 'amarillo',
      comentarios: 'amarillo'
    },
    suena: [['publico', 0.0, 0.5], ['whoosh', 0.16, 0.4], ['whoosh', 0.67, 0.4], ['whoosh', 1.63, 0.42], ['bien', 2.33, 0.25], ['whoosh', 2.28, 0.36], ['publico', 2.3, 0.6], ['whoosh', 3.22, 0.44], ['whoosh', 4.06, 0.36], ['whoosh', 5.02, 0.34], ['whoosh', 5.90, 0.34], ['publico', 5.95, 0.5], ['whoosh', 6.94, 0.34], ['whoosh', 7.82, 0.36], ['golpe', 8.66, 0.5], ['whoosh', 8.68, 0.32], ['whoosh', 9.50, 0.36], ['publico', 10.9, 0.6], ['whoosh', 11.12, 0.36], ['whoosh', 12.38, 0.30], ['whoosh', 13.51, 0.32], ['pop', 13.95, 0.45], ['pop', 14.95, 0.45], ['pop', 15.85, 0.45], ['whoosh', 16.41, 0.3], ['pop', 16.75, 0.45], ['ding', 17.75, 0.35], ['pop', 18.85, 0.45], ['whoosh', 19.41, 0.3], ['pop', 19.75, 0.45], ['pop', 20.5, 0.45], ['golpe', 22.25, 0.5], ['whoosh', 22.89, 0.36]].concat(GO.map(function (g) {
      return ['golpe', 22.93 + g, 0.5];
    }), [['whoosh', 24.38, 0.3], ['whoosh', 37.06, 0.3], ['whoosh', 42.02, 0.34], ['whoosh', 44.62, 0.3], ['whoosh', 50.68, 0.32], ['whoosh', 58.38, 0.32], ['whoosh', 63.32, 0.3], ['whoosh', 71.36, 0.3], ['whoosh', 72.48, 0.3], ['whoosh', 79.12, 0.36], ['whoosh', 25.96, 0.34], ['ding', 27.06, 0.3], ['whoosh', 27.56, 0.34], ['jadeo', 27.7, 0.4], ['whoosh', 29.06, 0.36], ['publico', 29.1, 0.5], ['whoosh', 31.38, 0.38], ['whoosh', 33.16, 0.32], ['metal', 33.3, 0.2], ['whoosh', 35.26, 0.32], ['ding', 37.32, 0.4], ['whoosh', 38.91, 0.36], ['bien', 39.0, 0.35], ['publico', 39.0, 0.6], ['whoosh', 40.68, 0.38], ['publico', 40.8, 0.6], ['whoosh', 43.41, 0.34], ['campana', 45.15, 0.35], ['whoosh', 45.66, 0.36], ['whoosh', 47.51, 0.36], ['publico', 48.5, 0.6], ['whoosh', 49.38, 0.38], ['publico', 49.6, 0.4], ['whoosh', 52.11, 0.36], ['whoosh', 53.81, 0.4], ['whoosh', 54.5, 0.35], ['golpe', 55.65, 0.9], ['publico', 55.7, 0.6], ['whoosh', 56.91, 0.32], ['jadeo', 57.2, 0.4], ['jadeo', 58.6, 0.4], ['campana', 59.95, 0.4], ['whoosh', 59.91, 0.36], ['whoosh', 61.81, 0.32], ['jadeo', 62.0, 0.45], ['jadeo', 63.5, 0.4], ['whoosh', 64.86, 0.32], ['agua', 65.3, 0.35], ['whoosh', 67.01, 0.32], ['whoosh', 68.81, 0.38], ['whoosh', 70.14, 0.36], ['jadeo', 70.3, 0.4], ['campana', 73.4, 0.4], ['whoosh', 73.71, 0.34], ['whoosh', 76.56, 0.32], ['whoosh', 77.91, 0.4], ['bien', 78.0, 0.4], ['publico', 78.0, 0.9], ['whoosh', 80.33, 0.34], ['publico', 80.4, 0.3], ['pop', 83.22, 0.3]]).concat(SG).sort(function (a, b) {
      return a[1] - b[1];
    })
  });
})(window);
