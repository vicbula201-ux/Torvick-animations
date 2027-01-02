/* GENERADO por compilar.js desde barkley-3d.jsx — no editar a mano. */
/* ============================================================
   BARKLEY MARATHONS (diciembre de 2026) — id: barkley-3d
   Con la voz de Victor. El bosque, el porton amarillo, los libros, la caracola y la maqueta estan en cine-apalaches.jsx.
   Datos (iRunFar, Marathon Handbook): cinco bucles en Frozen Head, Tennessee; limite de 60 horas; la caracola suena una hora antes y el
   cigarrillo es la salida; en cada libro se arranca la pagina del numero del dorsal. Sin nombres ni logos copiados. El cigarrillo no se fuma.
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
    U = [0, 1, 0],
    X0 = [0, 0, 0],
    AL = C.APA.alto,
    AM = 0xFFC800,
    NE = 0x17181B;
  var k = C.kit('barkley-3d', {
      dorsal: true,
      mochila: true,
      polainas: true,
      manoL: 'relajada',
      manoR: 'relajada'
    }, {
      pechera: C.parche({
        arriba: 'TOR',
        num: '80'
      })
    }),
    Z = k.Z,
    TOR = k.TOR,
    voz = k.voz;
  function de(o) {
    return Object.assign({}, TOR, o);
  }
  var NOC = de({
      gorra: false,
      linterna: true
    }),
    PELO = [0x2A1C14, 0x6A4428, 0x17181B, 0xB98A4A, 0x8A8680],
    CAM = [0x2B6FC4, 0x3E8E5A, 0xD9702E, 0x8A5FA8, 0xE03A2F];
  function rival(i, m) {
    return Object.assign({
      gorra: false,
      pelo: PELO[i % 5],
      manoL: 'relajada',
      manoR: 'relajada',
      mochila: true,
      dorsal: false,
      polainas: false,
      colores: {
        camiseta: CAM[i % 5],
        short: 0x2A2C32
      }
    }, m || {});
  }
  var JEFE = {
    gorra: true,
    pelo: 0x8A8680,
    manoL: 'relajada',
    manoR: 'relajada',
    mochila: false,
    dorsal: false,
    polainas: false,
    largos: true,
    colores: {
      camiseta: 0x7A5A34,
      manga: 0x7A5A34,
      short: 0x3A4048,
      pantalon: 0x3A4048,
      gorra: 0x4A5A3A
    }
  };
  var SER = function (t) {
      return {
        boca: 'seria',
        cejas: 0.6,
        parpado: C.parpado(t, 0.4)
      };
    },
    ESF = function (t) {
      return {
        boca: 'dientes',
        cejas: 0.8,
        parpado: Math.max(0.2, C.parpado(t, 0.5))
      };
    },
    CANSA = function (t) {
      return {
        boca: 'abierta',
        abre: 0.28 + 0.14 * Math.sin(t * 8),
        cejas: -0.4,
        alza: 0.3,
        parpado: 0.5
      };
    },
    UY = function (t) {
      return {
        boca: 'abierta',
        abre: 0.4,
        cejas: -0.7,
        alza: 1,
        parpado: 0
      };
    },
    DUDA = function (t) {
      return {
        boca: 'seria',
        cejas: -0.4,
        alza: 0.5,
        parpado: C.parpado(t, 0.3),
        mira: [0.6 * Math.sin(t * 2.4), 0]
      };
    },
    FEL = function (t) {
      return {
        boca: 'abierta',
        abre: 0.5,
        feliz: true,
        alza: 0.4,
        parpado: C.parpado(t, 0.1)
      };
    };
  // las luces del video: el sol bajo entre los troncos, sombra azulada y poco relleno
  function lu(L, m, c) {
    return Object.assign({}, L, m, {
      cielo: Object.assign({}, L.cielo, c || {})
    });
  }
  var DIA = lu(LUZ.apDia, {
      solC: 0xFFD9A0,
      solK: 2.15,
      amb: 0x8FB2DC,
      ambK: 0.58,
      dens: 0.010,
      niebla: 0xA8C4D8,
      nieblaSol: 0xF6DDB4
    }, {
      alto: 0x2A74BE,
      medio: 0x72B0DC,
      bajo: 0xB4D4E8,
      nubes: 0.5,
      nube: 0xFFFFFF
    }),
    ALBA = lu(LUZ.apAlba, {
      solC: 0xFFB46E,
      solK: 2.25,
      amb: 0x7C94D0,
      ambK: 0.58,
      dens: 0.009,
      niebla: 0xE0AC86,
      nieblaSol: 0xFFC67E
    }, {
      alto: 0x3A74B8,
      medio: 0xD6A894,
      bajo: 0xFFC484,
      nubes: 0.6
    }),
    TARDE = lu(LUZ.apTarde, {
      solC: 0xFFB064,
      solK: 2.25,
      amb: 0x8A8CC8,
      ambK: 0.56,
      dens: 0.011,
      niebla: 0xD89C70,
      nieblaSol: 0xFFC070
    }, {
      alto: 0x3A5EA4,
      medio: 0xD08E78,
      bajo: 0xFFB468
    }),
    NOCHE = lu(LUZ.apNoche, {
      ambK: 0.50,
      solK: 1.15,
      dens: 0.014
    });
  function solDe(q, a, b) {
    var T = (a + b) / 2,
      u = q.tau ? q.tau(T) : (q.desde || 0) + (b - a) / 2,
      pf = q.pose || q.figs && q.figs[0] && q.figs[0].pose,
      c = null;
    try {
      c = q.cam(0.5, T, u, pf ? [C.esqueleto(pf(u))] : []);
    } catch (e) {
      return null;
    }
    return C.solLado(c, q.lado == null ? 52 : q.lado, q.alto == null ? 30 : q.alto);
  }
  function toma(a, b, n, s, q) {
    var L = C.APA[s],
      lz = q.luz || DIA,
      no = lz === NOCHE,
      nie = lz === LUZ.apNiebla,
      so = q.lado === false || q.luzT ? null : solDe(q, a, b),
      ult = null,
      cv = C.conVida(q.cam, Object.assign({
        mano: 0.010
      }, q.vida));
    if (so) lz = Object.assign({}, lz, {
      sol: so
    });
    k.plano(a, b, n, 'tarima', Object.assign({
      sinSitio: true,
      lugar: L.lugar,
      sombraR: 3,
      desde: 0
    }, q, {
      luz: lz,
      cam: function (x, t, u, F, to) {
        ult = cv(x, t, u, F, to);
        return ult;
      },
      luces: function (F, to, u, t) {
        var l = q.luces ? q.luces(F, to, u, t) : [];
        return F[0] && q.filo !== 0 ? l.concat([C.contraluz(F[0], ult, {
          k: q.filo || (no ? 9 : nie ? 2.5 : 4.5),
          color: no ? 0x86B0FF : nie ? 0xDCEEFF : 0xFFC078,
          lado: q.filoL,
          alto: 1.2
        })]) : l;
      },
      obj: function (ob, u, t, F, qq) {
        L.obj(ob, t);
        for (var i = ob.length - 1; i >= 0; i--) if (ob[i].id === 'apS') ob.splice(i, 1);
        if (!nie) pon(ob, 'sieB' + (s === 'monte' ? 'M' : ''), function () {
          var m = s === 'monte';
          return C.montanas({
            dist: 300,
            alto: m ? 190 : 52,
            sem: 5,
            desde: -180,
            hasta: 180,
            tonos: [0x5E7686, 0x8A9EA8],
            n: 420,
            hunde: m ? 150 : 12
          });
        }, null, {
          linea: 0
        });
        if (q.obj) q.obj(ob, u, t, F, qq);
      },
      polvo: function (e, u, t, F, v) {
        if (q.hojas !== false) C.hojarascaV(e, t, F && F[0] ? [F[0].pelvis.o[0], F[0].pelvis.o[1], F[0].pelvis.o[2]] : q.centroH || X0, 24);
        var hz = q.haces == null ? no || nie || q.hojas === false ? 0 : 1 : q.haces;
        if (hz && F && F[0]) {
          var g = F[0].torax.o;
          C.rayosSol(e, v, t, {
            de: [g[0] - 3.4, g[1] + 7, g[2] - 7],
            a: [g[0] + 0.6, g[1] - 1.3, g[2] - 3],
            abre: 5,
            n: 7,
            w: [0.10, 1.0],
            color: [1, 0.84, 0.58],
            k: 0.10 * hz,
            sem: a
          });
        }
        if (q.polvo) q.polvo(e, u, t, F, v);
      }
    }));
  }
  function varias(a, b, n, s, q, L) {
    C.camaras(function (x, y, m, z) {
      toma(x, y, m, s, z);
    }, a, b, n, q, L);
  }
  var V4 = C.camViva;
  // camara que va con Tor: desde su pelvis, sin girar con el
  function tras(p, m, p2, m2, f, o) {
    o = o || {};
    p2 = p2 || p;
    m2 = m2 || m;
    return function (q, t, u, F) {
      var c = F[0] ? F[0].pelvis.o : [0, 1, 0],
        e = o.lin ? q : suave(-0.06, 1.06, q),
        y = c[1] - 0.95,
        a = mez(p, p2, e),
        b = mez(m, m2, e);
      return {
        p: add([c[0] + a[0], y + a[1], c[2] + a[2]], C.mano(t, o.mano || 0.016, 3)),
        m: [c[0] + b[0], y + b[1], c[2] + b[2]],
        fov: Array.isArray(f) ? lerp(f[0], f[1], e) : f,
        libre: true,
        ap: o.ap == null ? 0.004 : o.ap,
        rola: o.r ? lerp(o.r[0], o.r[1], e) : 0
      };
    };
  }
  function cam(p, m, p2, m2, f, o) {
    o = o || {};
    return function (q, t, u, F) {
      var e = suave(-0.08, 1.08, q),
        h = C.mano(t, o.mano == null ? 0.016 : o.mano, Math.abs(p[0] * 7 + p[2])),
        b = o.sigue ? o.sigue(u, F) : X0,
        c = add(b, add(mez(p, p2, e), h)),
        d = add(b, mez(m, m2, e)),
        r = o.r || [0, 0];
      return {
        p: c,
        m: d,
        fov: Array.isArray(f) ? lerp(f[0], f[1], e) : f,
        rola: lerp(r[0], r[1], e),
        foco: ve.largo(sub(c, d)),
        ap: o.ap == null ? 0.005 : o.ap,
        libre: true
      };
    };
  }
  function actor(o) {
    return C.actor(o.corre ? C.CORRE : C.CAMINA, Object.assign({
      x: 0,
      fase: 0,
      adentro: 0.10
    }, o));
  }
  function va(A, al) {
    return function (u) {
      var z = A.z + A.v * u,
        x = A.x || 0;
      return [x, 0.34 * al(x, z - 0.4) + 0.33 * al(x, z) + 0.33 * al(x, z + 0.5), z];
    };
  }
  function inclina(p, a) {
    p.pelvis[0] += a * 0.4;
    p.torax[0] += a * 0.6;
    p.cabeza[0] -= a * 0.7;
    return p;
  }
  function sudor(e, u, F, n) {
    var h = F.cabeza,
      i;
    for (i = 0; i < n; i++) {
      var c = u * 1.6 + azar(i * 3.1),
        f = c - Math.floor(c),
        s = azar(i * 7 + Math.floor(c) * 3) * 6.283,
        p = add(h.o, add(mul(h.X, Math.cos(s) * 0.11), add(mul(h.Y, 0.05 + 0.07 * Math.sin(s)), mul(h.Z, 0.09))));
      e(p[0] + 0.12 * f * Math.cos(s), p[1] - 1.1 * f * f, p[2] + 0.06 * f, 0.006, 0, 1.3, 1, i, 0.95, 0.98, 1, 0.75 * (1 - f));
    }
  }
  // las manos adelante apartando las ramas
  function aparta(p, u) {
    var F = C.esqueleto(p),
      T = F.torax,
      v = function (a) {
        return norma(add(mul(T.X, a[0]), add(mul(T.Y, a[1]), mul(T.Z, a[2]))));
      };
    [['L', 1], ['R', -1]].forEach(function (n) {
      var s = n[1],
        w = 0.5 + 0.5 * Math.sin(u * 5.2 + (s > 0 ? 0 : 3.14));
      C.lleva(p, n[0], C.pegado(F, 'torax', [s * lerp(0.20, 0.34, w), 1.34 + 0.05 * w, lerp(0.44, 0.34, w)]), 1, {
        polo: v([s * 1, -0.8, -0.2]),
        dedos: v([-s * lerp(0.35, -0.1, w), 0.75, 0.6]),
        pulgar: v([-s * 0.8, 0.5, 0.1])
      });
    });
    return p;
  }

  // subir la ladera: cs hace la camara (la altura de p sigue la pendiente)
  function ramas(sep, al) {
    return function (ob) {
      pon(ob, 'zx' + sep + al, function () {
        var L = [],
          i;
        for (i = 0; i < 22; i++) L.push([(i % 2 ? 1 : -1) * (sep + 0.30 * azar(i)), -3.4 + i * 0.30, al, i + 40]);
        return C.APA.zarzas(L, AL.monte);
      }, null, {
        linea: 0
      });
    };
  }
  function cs(A, c, co) {
    var p = c[0].slice(),
      p2 = c[2].slice();
    p[1] += 0.52 * p[2];
    p2[1] += 0.52 * p2[2];
    return cam(p, c[1], p2, c[3], c[4], Object.assign({
      sigue: va(A, AL.monte)
    }, co || {}));
  }
  function sube(a, b, n, o, L) {
    var A = actor(Object.assign({
        v: 1.7,
        f: 1.05,
        z: -3,
        suelo: AL.monte,
        alza: 0.2
      }, o.A || {})),
      q = Object.assign({
        modelo: o.m || TOR,
        sudor: 1,
        cara: ESF,
        arma: function (to) {
          to.c = {
            A: A
          };
        },
        paso: 'pasto',
        pose: function (u) {
          var p = inclina(C.locomocion(u, A), o.inc == null ? 20 : o.inc);
          return o.retoca ? o.retoca(p, u) : p;
        },
        cam: cs(A, o.c, o.co)
      }, o.q || {});
    if (L) varias(a, b, n, 'monte', q, L.map(function (x) {
      return [x[0], cs(A, x[1], x[2]), x[3] || {}];
    }));else toma(a, b, n, 'monte', q);
    return A;
  }
  function manada(L, o) {
    return L.map(function (q, i) {
      var A = actor({
        corre: true,
        v: o.v || 3.6,
        f: 1.45,
        x: q[0],
        z: q[1],
        fase: azar(i * 3),
        suelo: AL.campo
      });
      return {
        A: A,
        modelo: q[2] ? TOR : rival(i),
        lejos: i > 0,
        cara: q[2] ? ESF : SER,
        sudor: i ? 0 : 0.6,
        pose: function (u) {
          return C.locomocion(u, A);
        }
      };
    });
  }
  function habla(a, b, n, q) {
    toma(a, b, n, q.s || 'campo', Object.assign({
      luz: ALBA,
      modelo: de({
        manoR: 'abierta'
      }),
      sudor: 0.6,
      cara: function (t) {
        return k.boca(t, q.cej || {
          cejas: 0.35
        });
      },
      pose: function (u) {
        var t = a + u,
          p = C.parado(t, {
            p: [0, 0, 1.6],
            rumbo: 4,
            ancho: 0.15,
            suelo: AL.campo
          });
        return C.gesto(p, t, voz(t), q.g || 'explica', 4, {
          gira: -2
        });
      }
    }, q));
  }
  // le señala al que mira, delante del porton
  function senala(a, b, n, q) {
    toma(a, b, n, 'campo', Object.assign({
      luz: ALBA,
      modelo: de({
        manoL: 'puno',
        manoR: 'senala'
      }),
      sudor: 0.6,
      cara: function (t) {
        return Object.assign(k.boca(t), {
          cejas: 0.35,
          parpado: 0
        });
      },
      pose: function (u) {
        var p = C.parado(a + u, {
            p: [0, 0, 1.6],
            rumbo: 4,
            ancho: 0.18,
            suelo: AL.campo
          }),
          x = suave(-0.05, 0.22, u),
          e = x + 0.08 * Math.sin(Math.PI * suave(0, 0.42, u));
        p.torax[1] += 9 * e;
        p.cabeza[1] -= 9 * e;
        return C.miraA(C.senalaCamara(p, e, [-0.05, 1.42, 3.6], {
          largo: 0.50
        }), [0.05, 1.45, 3.8], 1);
      }
    }, q));
  }

  /* 2 · QUE ES */
  sube(4.46, 6.52, 'resistencia extrema', {
    A: {
      v: 0.95,
      f: 0.82,
      z: -2
    },
    inc: 30,
    c: [[1.0, 0.06, 2.6], [0, 0.98, 0.1], [0.5, 0.22, 2.3], [0, 1.10, 0.1], [56, 52]],
    co: {
      r: [9, 1]
    },
    retoca: function (p, u) {
      var F = C.esqueleto(p);
      [['L', 1], ['R', -1]].forEach(function (n) {
        var s = n[1],
          kn = F['rodilla' + n[0]].o;
        C.lleva(p, n[0], add(kn, [s * 0.050, 0.17, 0.02]), 1, {
          polo: [s, 0.5, -0.6],
          dedos: norma([-s * 0.35, -0.75, 0.5]),
          pulgar: norma([-s * 0.8, 0.1, 0.6])
        });
      });
      return p;
    },
    q: {
      cara: CANSA,
      polvo: function (e, u, t, F) {
        sudor(e, u, F[0], 14);
      }
    }
  }, [[5.52, [[-0.80, 0.10, 1.75], [0, 1.22, 0.25], [-0.55, 0.16, 1.5], [0, 1.28, 0.25], [54, 50]], {
    r: [-6, 1]
  }, {
    lado: -54
  }]]);
  // las montañas de Tennessee al amanecer, con su letrero
  var SEN = null;
  (function () {
    var A = actor({
      corre: true,
      v: 3.1,
      f: 1.45,
      x: 1.30,
      z: -1.6,
      suelo: AL.campo
    });
    varias(6.52, 8.40, 'tennessee', 'campo', {
      luz: ALBA,
      sombraR: 6,
      modelo: TOR,
      cara: SER,
      sudor: 0.6,
      arma: function (to) {
        to.c = {
          A: A
        };
      },
      paso: 'pasto',
      pose: function (u) {
        return C.locomocion(u, A);
      },
      obj: function (ob) {
        SEN = SEN || C.senal('apSen', [['TENNESSEE', 0.36, '#FFC800', '', 0.36], ['ESTADOS UNIDOS', 0.20, '#FFFFFF', '700 ', 0.72]], 2.3, 1.05, {
          fondo: '#4A3222',
          borde: '#E8D8B0',
          y: 1.0,
          poste: 0x5E4230,
          r: 0.07
        });
        C.ponSenal(ob, 'sT', SEN, [-0.3, AL.campo(-0.3, 3.0), 3.0], 8);
      },
      cam: V4([1.5, 0.35, 7.4], [0.15, 1.45, 3.0], [0.7, 0.45, 6.9], [0.25, 1.50, 3.0], [58, 54], {
        r: [-8, 1]
      })
    }, [[7.36, tras([1.5, 0.55, 2.7], [-0.15, 1.22, 0.1], [1.0, 0.75, 2.3], [-0.05, 1.28, 0.1], [55, 50], {
      r: [-7, 1]
    }), {
      lado: -54
    }]]);
  })();
  // los cinco bucles en la maqueta
  varias(8.4, 10.16, 'cinco bucles', 'claro', {
    sombraR: 2,
    figs: [{
      modelo: de({
        manoR: 'senala'
      }),
      cara: function (t) {
        return {
          boca: 'seria',
          cejas: 0.3,
          mira: [0, -0.6],
          parpado: 0.2
        };
      },
      pose: function (u) {
        var p = C.parado(u, {
          p: [0, 0, -1.42],
          rumbo: 0,
          ancho: 0.16,
          suelo: AL.campo
        });
        inclina(p, 14);
        p.cabeza[0] += 22;
        return p;
      }
    }],
    obj: function (ob, u) {
      G.maquetaB(ob, 'mq', [0, 0.80, 0], 5 * suave(0.05, 1.5, u));
      pon(ob, 'mqP', function () {
        return C.juntar([P.cil(0.16, 0.30, 0.95, 0x3A3F4A, 3, [0, 0.18, 0], null, 24)]);
      }, null, {
        linea: 0.0012
      });
    },
    cam: V4([1.5, 2.85, 2.5], [0.05, 1.16, -0.45], [0.6, 2.75, 2.4], [0, 1.20, -0.45], [54, 50], {
      r: [7, 0]
    })
  }, [[9.36, V4([-2.0, 1.75, 1.7], [0, 1.18, -0.5], [-1.45, 1.62, 1.75], [0.02, 1.26, -0.55], [50, 46], {
    r: [-8, 1]
  }), {
    lado: -54
  }]]);
  // solo con el mapa, en medio de los arboles
  function conMapa(p, u, o) {
    var s = C.sitio(p.o, p.rumbo);
    o = o || {};
    p.torax[0] += 6;
    p.cabeza[0] += 16 * (o.mira == null ? 1 : o.mira);
    C.lleva(p, 'L', s.w(0.235, 0.30, 0.355), 1, {
      polo: s.d(0.9, -1, -0.2),
      dedos: s.d(-0.45, 0.10, 0.9),
      pulgar: s.d(0.1, 1, -0.1)
    });
    C.lleva(p, 'R', s.w(-0.235, 0.30, 0.355), 1, {
      polo: s.d(-0.9, -1, -0.2),
      dedos: s.d(0.45, 0.10, 0.9),
      pulgar: s.d(-0.1, 1, -0.1)
    });
    return p;
  }
  function mapaEn(ob, F, k2) {
    var a = F.manoL,
      b = F.manoR,
      c = mul(add(sub(a.o, mul(a.Y, 0.085)), sub(b.o, mul(b.Y, 0.085))), 0.5),
      T = F.mundo,
      Zz = norma(add(mul(T.Z, -0.86), [0, -0.5, 0])),
      X = mul(T.X, 1);
    G.mapa(ob, 'mp', C.Me(add(c, add(mul(Zz, 0.02), [0, 0.012, 0])), mul(X, -0.66), mul(norma(cruz(Zz, mul(X, -1))), 0.66), mul(Zz, 0.66)));
  }
  toma(10.16, 11.36, 'navegacion libre', 'monte', {
    modelo: de({
      manoL: 'agarra',
      manoR: 'agarra'
    }),
    cara: DUDA,
    pose: function (u) {
      var p = conMapa(C.parado(u, {
        p: X0,
        rumbo: 10,
        ancho: 0.17,
        suelo: AL.monte
      }), u, {
        mira: 0.2
      });
      p.cabeza[1] += lerp(-34, 30, suave(0.1, 0.95, u));
      return p;
    },
    obj: function (ob, u, t, F) {
      mapaEn(ob, F[0]);
    },
    cam: V4([1.35, 2.55, 1.9], [0, 1.18, 0.15], [0.45, 2.45, 1.75], [0, 1.24, 0.15], [54, 49], {
      r: [9, -3]
    })
  });
  // las 60 horas
  varias(11.36, 14.0, 'sesenta horas', 'campo', {
    modelo: de({
      manoL: 'puno',
      manoR: 'puno'
    }),
    cara: SER,
    luzT: function (t) {
      var x = (t - 11.55) / 1.9 * 2.5,
        f = 0.5 - 0.5 * Math.cos(clamp(x, 0, 2.5) * 6.283);
      return C.mezclaLuz(DIA, NOCHE, suave(0.25, 0.75, f));
    },
    pose: function (u) {
      var p = C.gesto(C.parado(u, {
        p: [-0.62, 0, 1.3],
        rumbo: 4,
        ancho: 0.16,
        suelo: AL.campo
      }), u, 0, 'jarra', 4);
      p.cabeza[1] += 24 * suave(0.2, 0.7, u);
      p.cabeza[0] -= 8;
      return p;
    },
    obj: function (ob, u) {
      var h = 60 * suave(0.2, 1.95, u);
      G.relojote(ob, 'rj', [0.55, 1.95, 0.9], -8, 0.66, h / 12, h / 6);
      pon(ob, 'rjQ', function () {
        return C.juntar([P.cil(0.05, 0.06, 1.5, 0x3A3F4A, 3, [0, 0.65, 0])]);
      }, C.Mt([0.55, 0, 0.82], 0), {
        linea: 0.0012
      });
    },
    luces: function () {
      return [{
        p: [0.2, 2.2, 3.4],
        alcance: 6,
        color: 0xFFE2B0,
        k: 0.9
      }];
    },
    cam: V4([0.9, 0.55, 5.6], [0.05, 1.50, 1.0], [0.35, 0.70, 5.0], [0.05, 1.55, 1.0], [56, 53], {
      r: [-7, 0]
    })
  }, [[12.56, V4([1.9, 0.75, 4.1], [0.05, 1.62, 1.1], [1.45, 0.95, 3.8], [0.05, 1.70, 1.1], [54, 50], {
    r: [6, -1]
  }), {}]]);

  /* 3 · LA SALIDA: la caracola y el cigarrillo */
  function carpas(ob) {
    G.carpaM(ob, 'ca1', [-6.4, AL.campo(-6.4, -7), -7.0], 28);
    G.carpaM(ob, 'ca2', [6.6, AL.campo(6.6, -8), -8.0], -24);
  }
  varias(14.0, 16.2, 'senal sonora', 'campo', {
    luz: ALBA,
    modelo: Object.assign({}, JEFE, {
      manoL: 'agarra',
      manoR: 'agarra'
    }),
    sudor: 0,
    cara: function (t) {
      return {
        boca: t > 15.2 ? 'o' : 'seria',
        cejas: 0.4,
        parpado: t > 15.2 ? 0.55 : C.parpado(t, 0.2)
      };
    },
    pose: function (u) {
      var p = C.parado(u, {
          p: [0, 0, 1.4],
          rumbo: 26,
          ancho: 0.16,
          suelo: AL.campo
        }),
        e = suave(0.35, 1.05, u);
      p.torax[0] -= 7 * e;
      p.cabeza[0] -= 2 * e;
      var F = C.esqueleto(p),
        b = C.pegado(F, 'cabeza', [0, 1.595, 0.150]),
        s = C.sitio(p.o, 26),
        c = mez(s.w(0, 0.20, 0.34), add(b, mul(F.cabeza.Z, 0.12)), e);
      p._e = e;
      C.lleva(p, 'R', add(c, add(s.d(-0.075, -0.045, 0).map(function (v) {
        return v * 0.09;
      }), X0)), 1, {
        polo: s.d(-1, -0.7, -0.1),
        dedos: s.d(0.55, 0.25, 0.75),
        pulgar: s.d(0.3, 0.9, -0.3)
      });
      C.lleva(p, 'L', add(c, mul(s.d(0.6, -0.3, 0.7), 0.13)), 1, {
        polo: s.d(1, -0.7, -0.1),
        dedos: s.d(-0.6, 0.25, 0.7),
        pulgar: s.d(-0.3, 0.9, -0.3)
      });
      return p;
    },
    obj: function (ob, u, t, F) {
      carpas(ob);
      var H = F[0].cabeza,
        e = suave(0.35, 1.05, u),
        b = C.pegado(F[0], 'cabeza', [0, 1.595, 0.150]),
        s = C.sitio(F[0].pelvis.o, 26),
        o = mez(add(s.w(0, 0.24, 0.24), X0), b, e),
        z = norma(add(H.Z, mul(H.Y, 0.16 * e)));
      G.caracola(ob, 'crc', C.Me(o, H.X, norma(cruz(z, H.X)), z));
    },
    polvo: function (e, u, t, F) {
      if (u < 1.15) return;
      var H = F[0].cabeza,
        z = norma(add(H.Z, mul(H.Y, 0.16))),
        b = add(C.pegado(F[0], 'cabeza', [0, 1.595, 0.150]), mul(z, 0.28)),
        i,
        j;
      for (j = 0; j < 4; j++) {
        var c = ((u - 1.15) * 1.3 + j / 4) % 1;
        for (i = 0; i < 22; i++) {
          var a = i / 22 * 6.283,
            r = 0.08 + 0.34 * c,
            p = add(b, add(mul(z, 0.95 * c), add(mul(H.X, Math.cos(a) * r), mul(norma(cruz(z, H.X)), Math.sin(a) * r))));
          e(p[0], p[1], p[2], 0.016, 0, 1, 3, i, 1, 0.86, 0.35, 0.55 * (1 - c));
        }
      }
    },
    cam: V4([1.15, 0.55, 3.9], [0, 1.28, 1.4], [0.75, 0.70, 3.6], [0, 1.38, 1.4], [54, 50], {
      r: [7, 0]
    })
  }, [[15.30, V4([1.75, 1.35, 2.55], [0.12, 1.55, 1.65], [1.5, 1.45, 2.75], [0.15, 1.58, 1.65], [50, 46], {
    r: [-6, 1]
  }), {
    lado: -54
  }]]);
  (function () {
    var X = [[0, 1.5, TOR], [-0.95, 0.4, 1], [0.90, 0.2, 2], [-0.35, -0.7, 3]];
    toma(16.20, 16.98, 'la oyen', 'campo', {
      luz: ALBA,
      sombraR: 4,
      figs: X.map(function (x, i) {
        return {
          modelo: i ? rival(i) : TOR,
          lejos: i > 1,
          sudor: 0,
          cara: i ? SER : UY,
          pose: function (u) {
            var p = C.parado(u + i, {
                p: [x[0], 0, x[1]],
                rumbo: 6 - i * 5,
                ancho: 0.17,
                suelo: AL.campo
              }),
              e = suave(0.06 + i * 0.07, 0.26 + i * 0.07, u);
            p.cabeza[1] += -38 * (1 - e) + 24 * e;
            p.cabeza[0] += 12 * (1 - e) - 6 * e;
            p.torax[1] += 10 * e;
            return p;
          }
        };
      }),
      obj: function (ob) {
        carpas(ob);
      },
      cam: V4([0.55, 1.10, 3.7], [0, 1.38, 1.5], [0.25, 1.28, 3.0], [0, 1.50, 1.5], [52, 47], {
        r: [-6, 1]
      })
    });
  })();
  // el cigarrillo, en primer plano: se prende y es la salida; como en la vida real: la derecha pellizca el cigarrillo por el filtro y la izquierda acerca el encendedor con el pulgar arriba; la llama toca la punta y se retira
  function prende(u) {
    var p = C.parado(u, {
        p: [0, 0, 0.92],
        rumbo: 0,
        ancho: 0.16,
        suelo: AL.campo
      }),
      ll = suave(0.05, 0.42, u) * (1 - suave(1.22, 1.62, u)),
      gi = suave(1.30, 1.85, u),
      t = 0.0015 * Math.sin(u * 7);
    p.cabeza[0] += 12;
    C.toma3(p, 'R', 'pinza', {
      en: [-0.034 - 0.010 * gi, 1.232 + 0.030 * gi + t, 1.372 + 0.01 * gi],
      eje: [1, 0.10 + 0.22 * gi, 0.06],
      cara: [0, 0.30, -1]
    }, 1, {
      polo: [-1, -0.8, -0.2]
    });
    C.toma3(p, 'L', 'mechero', {
      en: mez([0.118, 1.085, 1.380], [0.056, 1.165, 1.375], ll),
      eje: [lerp(0.20, -0.10, ll), 1, 0],
      cara: [0.2, 0, 1]
    }, 1, {
      polo: [1, -0.8, -0.2]
    });
    return p;
  }
  function cigarro(a, b, n, q, L) {
    var z = Object.assign({
      luz: ALBA,
      sombraR: 1.2,
      hojas: false,
      filo: 2.2,
      modelo: Object.assign({}, JEFE, {
        manoL: 'mechero',
        manoR: 'pinza',
        fino: true
      }),
      cara: function (t) {
        return {
          boca: 'seria',
          cejas: 0.3,
          mira: [0, -0.8],
          parpado: 0.25
        };
      },
      pose: prende,
      obj: function (ob, u, t, F) {
        pon(ob, 'cig', function () {
          return C.juntar([P.cil(0.0044, 0.0044, 0.048, 0xF4EFE4, 0, [0, 0.055, 0], null, 20), P.cil(0.0046, 0.0046, 0.038, 0xB55A16, 0, [0, 0.012, 0], null, 20), P.cil(0.00468, 0.00468, 0.0016, 0xC99A2A, 3, [0, 0.0315, 0], null, 20)]);
        }, C.enMano(F[0], 'R', 'pinza'), {
          linea: 0.0006
        });
        var g = suave(0.62, 0.85, u);
        pon(ob, 'bra' + (g > 0.5 ? 1 : 0), function () {
          return C.juntar([P.cil(0.0040, 0.0044, 0.005, g > 0.5 ? 0xFF5A18 : 0xD8C8A8, g > 0.5 ? 7 : 0, [0, 0.0812, 0], null, 20)]);
        }, C.enMano(F[0], 'R', 'pinza'), {
          linea: 0
        });
        pon(ob, 'enc', function () {
          return C.juntar([P.blando([0, -0.012, 0], [0.0115, 0.031, 0.0066], 0.004, 0xE03A2F, 12), P.caja(0.022, 0.013, 0.0125, 0xC9CED4, 3, [0, 0.0255, 0]), P.cil(0.0045, 0.0045, 0.009, 0x6A6F76, 3, [-0.005, 0.034, 0], [90, 0, 0], 16)]);
        }, C.enMano(F[0], 'L', 'mechero'), {
          linea: 0.0007
        });
      },
      polvo: function (e, u, t, F) {
        var pt = function (S, a, y) {
            var v = new global.THREE.Vector3(0, y, 0).applyMatrix4(C.enMano(F[0], S, a));
            return [v.x, v.y, v.z];
          },
          c = pt('L', 'mechero', 0.034),
          i,
          on = suave(0.30, 0.40, u) * (1 - suave(1.15, 1.28, u)),
          q = pt('R', 'pinza', 0.0835),
          g = suave(0.62, 0.85, u);
        if (on > 0) for (i = 0; i < 18; i++) {
          var f = i / 18;
          e(c[0] + 0.0014 * Math.sin(t * 21 + i) * f, c[1] + 0.034 * f, c[2], 0.0062 * (1 - 0.82 * f) * (0.6 + 1.2 * Math.min(f * 3, 1)) * on, 0, 1.5, 3, i, lerp(0.45, 1, f), lerp(0.5, 0.55, f), lerp(1, 0.12, f), 0.9);
        }
        for (i = 0; i < 4; i++) e(q[0], q[1], q[2], 0.0062 * g * (0.85 + 0.15 * Math.sin(t * 9)), 0, 1, 3, i, 1, 0.42, 0.10, 0.85 * g);
        if (u > 0.62) for (i = 0; i < 90; i++) {
          var w = i / 90,
            s = (t * 0.55 + w) % 1;
          if (s * 1.8 > u - 0.62) continue;
          e(q[0] + 0.018 * Math.sin(s * 9 + t * 2) * s * 1.6, q[1] + 0.006 + 0.32 * s, q[2] - 0.02 * s, 0.0050 + 0.022 * s, i, 1, 0, i, 0.92, 0.92, 0.94, 0.17 * (1 - s));
        }
      },
      luces: function (F, to, u) {
        return [{
          p: [0.03, 1.24, 1.52],
          alcance: 0.7,
          color: 0xFFA850,
          k: 0.8 * suave(0.30, 0.42, u) * (1 - 0.75 * suave(1.15, 1.3, u))
        }];
      }
    }, q);
    if (L) varias(a, b, n, 'campo', z, L);else toma(a, b, n, 'campo', z);
  }
  cigarro(16.98, 18.84, 'el cigarrillo', {
    cam: V4([-0.16, 1.36, 2.02], [0.010, 1.215, 1.37], [-0.04, 1.30, 1.88], [0.012, 1.235, 1.37], [36, 33], {
      r: [-6, 0],
      mano: 0.003,
      ap: 0.008
    }),
    vida: {
      mano: 0.003
    }
  }, [[18.02, V4([0.20, 1.34, 1.74], [-0.030, 1.262, 1.37], [0.13, 1.33, 1.66], [-0.036, 1.285, 1.37], [34, 30], {
    r: [7, 1],
    mano: 0.003,
    ap: 0.010
  }), {
    lado: -50
  }]]);
  // si pestañeas: los demas salen y Tor apenas abre los ojos
  (function () {
    var g = manada([[1.35, 1.0], [2.0, 0.2], [2.4, -1.2], [1.6, -2.2]], {
      v: 3.4
    });
    varias(18.84, 21.88, 'si pestanas', 'campo', {
      luz: ALBA,
      desde: 0,
      sombraR: 4,
      figs: [{
        modelo: TOR,
        cara: function (t) {
          return t < 20.20 ? {
            boca: 'seria',
            cejas: -0.2,
            alza: 0.2,
            parpado: 1
          } : UY(t);
        },
        pose: function (u) {
          var p = C.sentadoEn(u, {
              p: [-0.35, 0.50, 1.2],
              rumbo: 14,
              recuesta: -6,
              pies: 0.42,
              abre: 0.14,
              piso: AL.campo(-0.35, 1.6)
            }),
            e = suave(1.18, 1.36, u);
          p.cabeza[0] += 16 * (1 - e) + 3 * Math.sin(u * 2.4) * (1 - e);
          p.cabeza[1] += 46 * suave(1.55, 1.95, u);
          p.torax[1] += 12 * suave(1.55, 1.95, u);
          return p;
        }
      }].concat(g.map(function (f, i) {
        var o = f.pose;
        f.lejos = true;
        f.pose = function (u) {
          return o(Math.max(-1.2, u - 1.0));
        };
        return f;
      })),
      obj: function (ob) {
        carpas(ob);
        G.tronco(ob, 'tkA', C.Mt([-0.35, 0.265, 1.10], 14, 1.7), 1.0);
      },
      cam: V4([-0.06, 1.08, 2.85], [-0.32, 1.27, 1.2], [-0.16, 1.14, 2.60], [-0.32, 1.30, 1.2], [45, 43], {
        r: [6, 1]
      })
    }, [[19.60, V4([-1.25, 0.85, 3.9], [0.15, 1.05, 1.0], [-1.55, 0.95, 4.0], [0.25, 1.08, 1.0], [56, 56], {
      r: [-6, 0]
    }), {
      lado: -54
    }], [20.20, V4([-0.50, 1.16, 2.80], [-0.32, 1.30, 1.2], [-0.38, 1.20, 2.55], [-0.31, 1.33, 1.2], [44, 41], {
      r: [-4, 1]
    }), {
      vida: {
        hits: [1.40],
        fuerza: 0.7
      }
    }], [21.08, V4([-1.3, 1.75, -0.9], [0.5, 1.0, 2.6], [-1.15, 1.85, -1.2], [0.7, 1.0, 2.8], [60, 58], {
      r: [7, 0]
    }), {
      lado: 120,
      haces: 0
    }]]);
  })();
  (function () {
    var A = actor({
        corre: true,
        v: 4.6,
        f: 1.6,
        x: 2.95,
        z: -2.6,
        suelo: AL.campo
      }),
      g = manada([[3.0, 4.2], [2.7, 5.6], [3.3, 6.4]], {
        v: 3.6
      });
    varias(21.88, 23.56, 'pierdes minutos', 'campo', {
      luz: ALBA,
      sombraR: 5,
      desde: 0.2,
      figs: [{
        modelo: TOR,
        cara: ESF,
        sudor: 0.8,
        pose: function (u) {
          return C.locomocion(u, A);
        }
      }].concat(g.map(function (f) {
        f.lejos = true;
        return f;
      })),
      arma: function (to) {
        to.c = {
          A: A
        };
      },
      paso: 'pasto',
      cam: tras([-0.55, 0.42, 3.1], [0.05, 1.15, 0.1], [-0.35, 0.62, 2.5], [0.02, 1.25, 0.1], [56, 52], {
        r: [8, 0]
      })
    }, [[22.72, tras([1.55, 0.75, 1.9], [-0.05, 1.16, 0.2], [1.25, 0.90, 1.9], [0, 1.22, 0.1], [54, 50], {
      r: [-6, 2]
    }), {
      lado: -54
    }]]);
  })();

  /* 4 · EL MONTE */
  sube(23.56, 25.79, 'nada de cintas', {
    A: {
      v: 1.45,
      f: 1.0,
      z: -1
    },
    inc: 14,
    retoca: aparta,
    c: [[-0.35, 0.80, 2.6], [0, 1.18, 0], [0.10, 0.90, 2.1], [0, 1.26, 0], [52, 49]],
    co: {
      r: [6, -1]
    },
    q: {
      obj: ramas(0.62, 0.55)
    }
  }, [[24.80, [[0.20, 0.34, 1.95], [0, 1.14, 0.1], [0.10, 0.40, 1.80], [0, 1.24, 0.1], [60, 56]], {
    r: [-9, 1]
  }, {
    lado: -54
  }]]);
  sube(25.79, 27.71, 'subes', {
    A: {
      v: 1.25,
      f: 1.0,
      z: -2.5
    },
    inc: 34,
    c: [[2.7, 0.55, 1.1], [0, 0.95, 0.2], [2.4, 0.80, 1.5], [0, 1.02, 0.25], [54, 50]],
    co: {
      r: [14, 9]
    },
    q: {
      polvo: function (e, u, t, F) {
        sudor(e, u, F[0], 12);
      }
    }
  }, [[26.95, [[-0.65, 0.42, 2.35], [0, 1.16, 0.1], [-0.40, 0.46, 2.15], [0, 1.24, 0.1], [56, 52]], {
    r: [-12, -3]
  }, {
    lado: -54
  }]]);
  var baja = null,
    salta = null;
  // la bajada: corre cuesta abajo (hacia -z), brazos abiertos
  (function () {
    var ba = function (x, z) {
        return AL.monte(-x, -z);
      },
      L = Object.assign({}, C.APA.monte.lugar),
      A = actor({
        corre: true,
        v: 4.4,
        f: 1.7,
        x: 0,
        z: -5,
        suelo: ba,
        brazo: 22,
        abre: 40,
        codo: 60,
        incl: 2
      });
    function gira(p) {
      var q = Object.assign({}, p),
        r = function (v) {
          return [-v[0], v[1], -v[2]];
        };
      q.o = r(p.o);
      q.rumbo = (p.rumbo || 0) + 180;
      ['pieL', 'pieR'].forEach(function (n) {
        q[n] = Object.assign({}, p[n], {
          p: r(p[n].p)
        }, {
          polo: [n === 'pieL' ? -0.12 : 0.12, -0.40, -1]
        }, p[n].rumbo == null ? {} : {
          rumbo: p[n].rumbo + 180
        });
      });
      return q;
    }
    baja = function (a, b, n, q) {
      toma(a, b, n, 'monte', Object.assign({
        haces: 0,
        modelo: de({
          manoL: 'abierta',
          manoR: 'abierta'
        }),
        cara: UY,
        sudor: 1,
        sombraR: 3,
        pose: function (u) {
          return gira(C.locomocion(u, A));
        },
        polvo: function (e, u, t, F) {
          [F[0].pieL, F[0].pieR].forEach(function (f, i) {
            C.golpeArena(e, f.o, (u * 1.7 + i * 0.5) % 1 * 0.6, {
              n: 7,
              nubes: 2,
              v: 0.9,
              dir: [0, 0.4, 0.4],
              tam: 0.45
            });
          });
        }
      }, q));
    };
  })();
  function camBaja(p, m, p2, m2, f, r) {
    return function (q, t, u, F) {
      var z = 5 - 4.4 * u,
        y = AL.monte(0, z),
        a = mez(p, p2, q),
        b = mez(m, m2, q);
      return {
        p: add([a[0], y + a[1], z + a[2]], C.mano(t, 0.03, 4)),
        m: [b[0], y + b[1], z + b[2]],
        fov: lerp(f[0], f[1], q),
        rola: lerp(r[0], r[1], q),
        libre: true,
        ap: 0.004
      };
    };
  }
  baja(27.71, 28.55, 'bajas', {
    cam: camBaja([1.0, -1.25, -3.3], [0, 1.05, 0], [0.55, -1.05, -2.7], [0, 1.15, 0], [58, 53], [-9, 2])
  });
  sube(28.55, 29.87, 'laderas empinadas', {
    A: {
      v: 1.0,
      f: 0.95,
      z: -0.5
    },
    inc: 30,
    c: [[4.4, 0.9, -0.6], [0, 0.95, 0.3], [3.6, 1.3, 0.4], [0, 1.02, 0.3], [56, 52]],
    co: {
      r: [20, 14]
    },
    q: {
      cara: CANSA
    }
  });
  sube(29.87, 30.59, 'zarzas', {
    A: {
      v: 1.3,
      f: 1.0,
      z: -1
    },
    inc: 12,
    retoca: aparta,
    c: [[0.14, 0.62, 2.0], [0, 1.24, 0.1], [0.06, 0.68, 1.80], [0, 1.32, 0.1], [54, 50]],
    co: {
      r: [-8, 1]
    },
    q: {
      obj: ramas(0.80, 0.66)
    }
  });
  // el salto del barranco
  (function () {
    var P0 = [0, AL.quebrada(0, -2.1), -2.1],
      P1 = [0, AL.quebrada(0, 2.2), 2.2],
      A = actor({
        corre: true,
        v: 4.2,
        f: 1.5,
        z: -1.9 - 4.2 * 0.30,
        fase: -0.08,
        suelo: AL.quebrada
      }),
      B = actor({
        corre: true,
        v: 3.4,
        f: 1.5,
        z: 1.6,
        fase: 0.05,
        suelo: AL.quebrada
      });
    salta = function (a, b, n, q) {
      toma(a, b, n, 'quebrada', Object.assign({
        haces: 0.6,
        modelo: TOR,
        cara: ESF,
        sudor: 1,
        sombraR: 4,
        pose: function (u) {
          var a = C.locomocion(Math.min(u, 0.30), A),
            b = C.locomocion(Math.max(0, u - 0.98), B),
            k2 = clamp((u - 0.30) / 0.68, 0, 1);
          [a, b].forEach(function (p) {
            p.pieL.polo = [0.1, -0.35, 1];
            p.pieR.polo = [-0.1, -0.35, 1];
          });
          if (k2 <= 0) return a;
          if (k2 >= 1) return b;
          var o = add(mez(a.o, b.o, k2), [0, 0.62 * 4 * k2 * (1 - k2), 0]),
            v = {
              o: o,
              rumbo: 0,
              pelvis: [8, 0, 0],
              abdomen: [6, 0, 0],
              torax: [6, 0, 0],
              cuello: [-4, 0, 0],
              cabeza: [-6, 0, 0],
              pieR: {
                p: add(o, [-0.11, -0.50, 0.50]),
                cab: -8,
                rumbo: 0,
                polo: [-0.1, -0.35, 1]
              },
              pieL: {
                p: add(o, [0.11, -0.54, -0.50]),
                cab: 58,
                rumbo: 0,
                polo: [0.1, -0.35, 1]
              },
              brazoR: {
                flex: 20,
                abre: 62,
                codo: 40,
                adentro: 0.2
              },
              brazoL: {
                flex: 60,
                abre: 56,
                codo: 40,
                adentro: 0.2
              }
            };
          return k2 < 0.5 ? C.mezclaPose(a, v, suave(-0.06, 0.5, k2)) : C.mezclaPose(v, b, suave(0.5, 1.04, k2));
        }
      }, q));
    };
  })();
  function zS(u) {
    return u < 0.30 ? -1.9 + 4.2 * (u - 0.30) : u < 0.98 ? lerp(-1.9, 1.6, (u - 0.30) / 0.68) : 1.6 + 3.4 * (u - 0.98);
  }
  function camS(p, m, p2, m2, f, r) {
    return function (q, t, u) {
      var z = zS(u),
        a = mez(p, p2, q),
        b = mez(m, m2, q);
      return {
        p: add([a[0], a[1], a[2] + z], C.mano(t, 0.02, 4)),
        m: [b[0], b[1], b[2] + z],
        fov: lerp(f[0], f[1], q),
        rola: lerp(r[0], r[1], q),
        libre: true,
        ap: 0.004
      };
    };
  }
  function fondo(p, p2, f, r) {
    return function (q, t, u) {
      var z = zS(u),
        a = mez(p, p2, q);
      return {
        p: add(a, C.mano(t, 0.014, 4)),
        m: [0, lerp(1.45, 1.25, q), z + 0.15],
        fov: lerp(f[0], f[1], q),
        rola: lerp(r[0], r[1], q),
        libre: true,
        ap: 0.004
      };
    };
  }
  salta(30.59, 31.10, 'barrancos', {
    desde: 0,
    cam: camS([2.6, 0.75, 2.6], [0, 1.15, 0.2], [2.5, 0.60, 2.4], [0, 1.25, 0.2], [56, 54], [7, 0])
  });
  // y la caida, desde el fondo del barranco, en camara lenta
  salta(31.10, 31.89, 'el salto', {
    tau: C.lento(31.10, 0.42, 0.47, 0.74, 0.34).tau,
    lado: 110,
    filo: 6,
    cam: fondo([1.75, -0.30, 1.10], [1.60, -0.24, 1.22], [62, 54], [-10, 4])
  });

  /* 5 · LOS LIBROS */
  var PI0 = [0.20, 0, 0.62],
    hB = 0.40;
  function agacha(u, o) {
    var p = C.parado(u, {
        p: [0, 0, 0],
        rumbo: 0,
        ancho: 0.14,
        suelo: AL.campo
      }),
      y0 = AL.campo(0, 0),
      y = function (w) {
        return [w[0], AL.campo(w[0], w[2]) + w[1], w[2]];
      };
    p.o = [0, y0 + 0.555 + 0.006 * Math.sin(u * 2), -0.05];
    p.pelvis = [8, 0, 0];
    p.abdomen = [8, 0, 0];
    p.torax = [12, 0, 0];
    p.cabeza = [16, 0, 0];
    p.pieL = {
      p: y([0.15, 0.076, 0.32]),
      cab: 0,
      gira: 8,
      polo: [0.3, 0.6, 1]
    };
    p.pieR = {
      p: y([-0.14, 0.115, -0.46]),
      cab: 66,
      gira: -4,
      punta: -40,
      polo: [-0.1, -0.4, 1]
    };
    return p;
  }
  function roca(ob) {
    pon(ob, 'rcB', function () {
      return C.piedras([[0.02, 0.60, 0.44, 5], [0.75, 0.75, 0.52, 9], [-0.72, 0.95, 0.40, 14]], function () {
        return 0.02;
      }, {
        tonos: [0x5E6256, 0x54584E],
        plana: 0.62
      });
    }, null, {
      linea: 0.0012
    });
  }
  var BL = [0.02, 0.374, 0.545];
  // encuentra el libro: aparta la piedra de encima y lo abre
  varias(31.89, 34.39, 'libros escondidos', 'claro', {
    modelo: de({
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    cara: function (t) {
      return t < 33.4 ? {
        boca: 'seria',
        cejas: 0.4,
        mira: [0, -0.7],
        parpado: 0.2
      } : FEL(t);
    },
    sudor: 0.7,
    pose: function (u) {
      var p = agacha(u),
        e = suave(0.5, 1.25, u);
      p.torax[1] -= 8 * e;
      C.lleva(p, 'L', [0.215, 0.40, 0.50], 1, {
        polo: [1, -0.3, -0.5],
        dedos: norma([-0.45, -0.25, 0.8]),
        pulgar: norma([-0.7, 0.6, 0.1])
      });
      C.lleva(p, 'R', mez([-0.12, 0.53, 0.50], [-0.42, 0.42, 0.62], e), 1, {
        polo: [-1, -0.2, -0.5],
        dedos: norma([0.35, -0.55, 0.75]),
        pulgar: norma([0.8, 0.5, 0.1])
      });
      return p;
    },
    obj: function (ob, u) {
      roca(ob);
      var e = suave(0.5, 1.25, u);
      G.libroBosque(ob, 'lb', C.Mt(add(BL, [0, 0.005, 0]), 6, 1.15));
      pon(ob, 'pdT', function () {
        return C.juntar([P.blando([0, 0, 0], [0.12, 0.045, 0.10], 0.04, 0x6E7268, 9)]);
      }, C.Mr(mez([0.0, 0.42, 0.60], [-0.40, 0.335, 0.78], e), 0, 30 * e, -28 * Math.sin(Math.PI * e)), {
        linea: 0.0011
      });
    },
    cam: V4([0.70, 0.95, 2.35], [0, 0.95, 0.25], [0.45, 0.95, 2.15], [0, 1.0, 0.30], [50, 46], {
      r: [8, 0]
    })
  }, [[33.03, V4([-0.95, 1.25, 1.95], [0.0, 0.86, 0.36], [-0.65, 1.20, 1.90], [0.0, 0.88, 0.36], [50, 47], {
    r: [-7, 1]
  }), {
    lado: -54,
    sombraR: 1.5
  }]]);
  // arranca la pagina: la izquierda aprieta el libro abierto, la derecha pellizca la punta de arriba, la dobla y la rasga del lomo hacia abajo
  var MBL = C.Mt(add(BL, [0, 0.005, 0]), 6, 1.15),
    AZ = function (u) {
      return suave(0.22, 0.62, u);
    },
    RZ = function (u) {
      return suave(0.66, 1.16, u);
    };
  function manoPag(u) {
    var a = AZ(u),
      r = RZ(u),
      c = [new global.THREE.Vector3(-0.107, 0.0305, 0.040).applyMatrix4(MBL).toArray(), [-0.060, 0.500, 0.625], [-0.130, 0.560, 0.545], [-0.215, 0.660, 0.560]],
      E = [[1, 0.02, 0.10], [0.72, -0.66, 0.16], [0.80, -0.52, 0.22], [0.86, -0.42, 0.10]],
      N = [[0, 1, 0.05], [0.62, 0.74, 0.10], [0.45, 0.72, 0.50], [0.30, 0.42, 0.86]],
      q = function (L) {
        return mez(mez(mez(L[0], L[1], a), L[2], suave(0, 0.75, r)), L[3], suave(0.55, 1, r));
      };
    return {
      en: add(q(c), [0, 0.003 * Math.sin(u * 5) * suave(1.2, 1.5, u), 0]),
      eje: q(E),
      cara: q(N)
    };
  }
  function arranca(a, b, n, q, L) {
    var z = Object.assign({
      sombraR: 1.5,
      hojas: false,
      modelo: de({
        manoL: 'abierta',
        manoR: 'hoja',
        fino: true
      }),
      cara: ESF,
      pose: function (u) {
        var p = agacha(u + 2),
          r = RZ(u),
          ag = 1 - 0.55 * suave(0.2, 1, r);
        p.pelvis[0] += 10 * ag;
        p.abdomen[0] += 13 * ag;
        p.torax[0] += 11 * ag;
        p.cabeza[0] -= 8 * ag;
        p.torax[1] -= 5 * r;
        p.cabeza[1] -= 8 * r;
        C.lleva(p, 'L', [0.150, 0.436, 0.470], 1, {
          polo: [1, -0.3, -0.5],
          dedos: norma([-0.42, -0.07, 0.90]),
          pulgar: norma([-0.82, 0.12, -0.45])
        });
        C.toma3(p, 'R', 'hoja', manoPag(u), 1, {
          polo: [-1, -0.35, -0.5]
        });
        return p;
      },
      obj: function (ob, u, t, F) {
        roca(ob);
        G.libroBosque(ob, 'lb', MBL);
        G.arrancaHoja(ob, 'pgA', MBL, C.enMano(F[0], 'R', 'hoja'), AZ(u), RZ(u));
      },
      polvo: function (e, u) {
        var te = u - 0.72,
          i;
        if (te > 0 && te < 0.8) for (i = 0; i < 14; i++) e(0.02 + 0.03 * (azar(i) - 0.5) + 0.25 * (azar(i * 3) - 0.6) * te, 0.42 + 0.7 * azar(i * 5) * te - 1.6 * te * te, 0.66 - 0.16 * azar(i * 7), 0.004, i + te * 9, 1.4, 2, i, 0.95, 0.92, 0.84, 1 - te / 0.8);
      }
    }, q);
    if (L) varias(a, b, n, 'claro', z, L);else toma(a, b, n, 'claro', z);
  }
  arranca(34.39, 36.46, 'arrancar la pagina', {
    vida: {
      mano: 0.004
    },
    cam: V4([0.38, 1.05, 1.50], [-0.03, 0.47, 0.56], [0.16, 1.02, 1.42], [-0.06, 0.53, 0.55], [43, 41], {
      r: [-7, 0],
      mano: 0.005,
      ap: 0.007
    })
  }, [[35.50, V4([-0.62, 0.62, 1.95], [-0.06, 0.80, 0.42], [-0.48, 0.68, 1.85], [-0.06, 0.86, 0.42], [48, 45], {
    r: [6, 0]
  }), {
    lado: -54
  }]]);
  // la pagina 80 y el dorsal 80
  varias(36.46, 39.08, 'la prueba', 'claro', {
    sombraR: 2,
    modelo: de({
      manoL: 'puno',
      manoR: 'hoja'
    }),
    sudor: 0.6,
    cara: FEL,
    pose: function (u) {
      var p = C.parado(u, {
          p: [0, 0, 1.6],
          rumbo: 0,
          ancho: 0.15,
          suelo: AL.campo
        }),
        e = suave(0.0, 0.42, u);
      C.toma3(p, 'R', 'hoja', {
        en: add(mez([-0.27, 1.06, 1.94], [-0.255, 1.315, 1.985], e), [0, 0.006 * Math.sin(u * 3), 0]),
        eje: [0.75 + 0.04 * Math.sin(u * 2.4), 0.66, 0.02],
        cara: [0.04, 0, -1]
      }, 1, {
        polo: [-1, -0.9, -0.2]
      });
      return p;
    },
    obj: function (ob, u, t, F) {
      var M = C.enMano(F[0], 'R', 'hoja'),
        e = M.elements,
        X = [-e[0], -e[1], -e[2]],
        Y = [e[4], e[5], e[6]],
        Zz = [-e[8], -e[9], -e[10]],
        o = [e[12], e[13], e[14]];
      var Xp = add(mul(Y, 0.75), mul(X, 0.66)),
        Yp = add(mul(Y, 0.66), mul(X, -0.75));
      G.paginaB(ob, 'pg', C.Me(add(o, add(mul(Xp, 0.045), mul(Yp, 0.071))), Xp, Yp, Zz));
    },
    cam: V4([0.65, 1.05, 3.7], [-0.04, 1.34, 1.7], [0.35, 1.18, 3.45], [-0.06, 1.38, 1.7], [48, 45], {
      r: [6, 0]
    })
  }, [[37.55, V4([-0.62, 1.28, 3.40], [-0.10, 1.42, 1.7], [-0.42, 1.32, 3.20], [-0.10, 1.46, 1.7], [44, 41], {
    r: [-4, 0],
    ap: 0.005
  }), {
    lado: -54
  }]]);

  /* 6 · LA BRUJULA Y EL MAPA */
  varias(39.08, 41.42, 'un mal angulo', 'claro', {
    sombraR: 1.5,
    hojas: false,
    modelo: de({
      manoL: 'abierta',
      manoR: 'senala'
    }),
    cara: SER,
    pose: function (u) {
      var p = agacha(u);
      p.pelvis[0] += 10;
      p.abdomen[0] += 13;
      p.torax[0] += 11;
      p.cabeza[0] -= 8;
      C.lleva(p, 'L', [0.235, 0.440, 0.50], 1, {
        polo: [1, -0.2, -0.5],
        dedos: norma([-0.55, -0.15, 0.8]),
        pulgar: norma([-0.7, 0.6, 0.2])
      });
      C.lleva(p, 'R', [-0.18 + 0.05 * Math.sin(u * 2.2), 0.50, 0.50], 1, {
        polo: [-1, -0.2, -0.5],
        dedos: norma([0.45, -0.55, 0.7]),
        pulgar: norma([0.8, 0.5, 0.1])
      });
      return p;
    },
    obj: function (ob, u, t) {
      roca(ob);
      G.mapa(ob, 'mp', C.Mr([0.02, 0.392, 0.62], 2, 0, 0).multiply(C.Mt([0, 0, 0], 0, 0.78)));
      G.brujula(ob, 'br', C.Mt([0.06, 0.402, 0.62], 16, 1.5), 40 + 62 * suave(0.7, 1.5, u) + 7 * Math.sin(t * 7) * Math.exp(-(t * 1.1 % 1.4)));
    },
    cam: V4([0.95, 0.72, 1.75], [0.02, 0.72, 0.42], [0.70, 0.80, 1.70], [0.02, 0.76, 0.42], [52, 48], {
      r: [7, 0]
    })
  }, [[40.19, V4([0.26, 0.98, 1.20], [0.05, 0.42, 0.60], [0.13, 0.86, 1.06], [0.05, 0.41, 0.61], [42, 38], {
    r: [-9, 3],
    mano: 0.005,
    ap: 0.006
  }), {
    lado: -54
  }]]);
  // perdido en la niebla
  varias(41.42, 43.71, 'horas y horas', 'monte', {
    luz: LUZ.apNiebla,
    modelo: de({
      manoL: 'agarra',
      manoR: 'agarra'
    }),
    cara: DUDA,
    sudor: 0.6,
    pose: function (u) {
      var gi = 100 * suave(0.6, 1.4, u) - 150 * suave(1.7, 2.6, u),
        p = conMapa(C.parado(u, {
          p: X0,
          rumbo: gi,
          ancho: 0.15,
          suelo: AL.monte
        }), u, {
          mira: 0.1
        });
      p.cabeza[1] += 30 * Math.sin(u * 2.6);
      return p;
    },
    obj: function (ob, u, t, F) {
      mapaEn(ob, F[0]);
    },
    cam: V4([0.95, 2.35, 2.5], [0, 1.20, 0], [0.55, 2.25, 2.4], [0, 1.24, 0], [52, 49], {
      r: [-6, 1]
    })
  }, [[42.67, V4([2.6, 4.6, 4.6], [0, 0.9, 0], [3.4, 5.6, 5.6], [0, 0.8, 0], [52, 54], {
    r: [10, -6]
  }), {}]]);
  varias(43.71, 46.88, 'desgaste inutil', 'claro', {
    luz: TARDE,
    modelo: TOR,
    cara: CANSA,
    sudor: 1,
    pose: function (u) {
      var p = C.sentadoEn(u, {
        p: [0, 0.50, 1.2],
        rumbo: 8,
        recuesta: -16,
        pies: 0.42,
        abre: 0.15,
        piso: AL.campo(0, 1.6)
      });
      p.cabeza[0] += 18 + 5 * Math.sin(u * 2.6) - 20 * suave(1.95, 2.35, u);
      p.cabeza[1] += 10 * Math.sin(u * 1.9);
      var F = C.esqueleto(p);
      [['L', 1], ['R', -1]].forEach(function (n) {
        var s = n[1],
          kn = F['rodilla' + n[0]].o,
          ca = F['muslo' + n[0]].o,
          d = norma(sub(ca, kn));
        C.lleva(p, n[0], add(add(kn, mul(d, 0.10)), [s * 0.012, 0.085, 0]), 1, {
          polo: [s, -0.2, -0.5],
          dedos: norma(add(mul(d, -1), [-s * 0.15, -0.15, 0])),
          pulgar: norma([-s, 0.1, 0.2])
        });
      });
      return p;
    },
    obj: function (ob) {
      G.tronco(ob, 'tkB', C.Mt([0, 0.265, 1.10], 8, 1.7), 1.1);
      G.mapa(ob, 'mp', C.Mr([0.52, AL.campo(0.5, 1.9) + 0.045, 1.95], 2, 34, 0).multiply(C.Mt([0, 0, 0], 0, 0.8)));
    },
    polvo: function (e, u, t, F) {
      sudor(e, u, F[0], 14);
    },
    cam: V4([1.10, 0.42, 3.5], [0, 1.02, 1.25], [0.80, 0.52, 3.3], [0, 1.08, 1.25], [50, 47], {
      r: [8, 0]
    })
  }, [[44.82, V4([-0.55, 1.00, 3.00], [0, 1.22, 1.3], [-0.38, 1.04, 2.85], [0, 1.26, 1.3], [45, 42], {
    r: [-5, 0]
  }), {
    lado: -54
  }], [45.80, V4([1.9, 0.85, 4.1], [-0.05, 0.95, 1.3], [1.5, 1.35, 5.0], [0, 1.05, 1.3], [54, 54], {
    r: [-5, 1]
  }), {}]]);

  /* 7 · LA NOCHE */
  function frente(F, to, u) {
    return [C.frontal(F[0], 3.6)];
  }
  sube(46.88, 50.0, 'cuarenta horas', {
    m: NOC,
    A: {
      v: 1.0,
      f: 0.84,
      z: -3
    },
    inc: 24,
    c: [[-1.2, 0.18, 2.9], [0, 1.10, 0.2], [-0.7, 0.40, 2.3], [0, 1.20, 0.1], [54, 50]],
    co: {
      r: [8, 0],
      mano: 0.024
    },
    q: {
      luz: NOCHE,
      luces: frente,
      cara: CANSA,
      polvo: function (e, u, t, F) {
        C.aliento(e, t, F[0], {
          k: 1
        });
      }
    }
  }, [[48.13, [[2.3, 0.85, 0.9], [0, 1.02, 0.25], [2.1, 1.05, 1.3], [0, 1.08, 0.25], [52, 48]], {
    r: [13, 8],
    mano: 0.02
  }, {
    lado: -54
  }], [49.10, [[0.42, 0.55, 1.75], [0, 1.28, 0.25], [0.28, 0.62, 1.55], [0, 1.34, 0.25], [50, 46]], {
    r: [-6, 3],
    mano: 0.018
  }, {}]]);
  // la alucinacion: los otros Tor alrededor de una fogata que no existe
  var ALU = {
    haces: 0,
    lado: false,
    luz: NOCHE,
    sombraR: 5,
    figs: [{
      modelo: NOC,
      cara: UY,
      sudor: 0.6,
      pose: function (u) {
        var p = C.parado(u, {
          p: [-0.12, 0, 3.0],
          rumbo: 172,
          ancho: 0.16,
          suelo: AL.campo
        });
        p.pelvis[2] += 3 * Math.sin(u * 2.2);
        var gg = suave(1.05, 1.6, u);
        p.pelvis[1] -= 16 * gg;
        p.torax[1] -= 34 * gg;
        p.cabeza[1] -= 52 * gg;
        return p;
      }
    }].concat([[-0.80, -0.05, 28, 'mano'], [0.42, -0.45, -4, 'mano'], [1.55, 0.30, -40, 'mano']].map(function (q, i) {
      return {
        modelo: de({
          manoR: 'abierta',
          mochila: false
        }),
        lejos: true,
        cara: FEL,
        pose: function (u) {
          var p = C.sentadoEn(u + i, {
              p: [q[0], 0.50, q[1]],
              rumbo: q[2],
              recuesta: -4,
              pies: 0.40,
              abre: 0.14,
              piso: 0.02
            }),
            s = C.sitio([q[0], 0, q[1]], q[2]),
            w = 0.10 * Math.sin(u * 8 + i * 2);
          C.lleva(p, 'R', s.w(-0.36 + w, 1.42, 0.18), 1, {
            polo: s.d(-1, -0.8, 0),
            dedos: s.d(w * 2, 1, 0.1),
            pulgar: s.d(0.9, 0, 0.3)
          });
          return p;
        }
      };
    })),
    obj: function (ob) {
      [[-0.85, -0.14, 28], [0.43, -0.55, -4], [1.62, 0.22, -40]].forEach(function (q, i) {
        G.tronco(ob, 'tkC' + i, C.Mt([q[0], 0.265, q[1]], q[2], 1.7), 0.6);
      });
      var fg = C.fogata;
      if (fg) pon(ob, 'fog', fg, C.Mt([0.35, 0.02, 1.25], 0, 1.2), {
        linea: 0.0012
      });
    },
    polvo: function (e, u, t) {
      C.fuego(e, t, [0.35, 0.12, 1.25], {
        k: 1.3,
        tam: 1.3
      });
    },
    luces: function (F, to, u, t) {
      return [{
        p: [0.35, 0.75, 1.25],
        alcance: 6,
        color: 0xFF9A40,
        k: 2.6 + 0.35 * Math.sin(t * 17)
      }, C.frontal(F[0], 1.4)];
    },
    reve: function (t, q) {
      return {
        calor: 0.5,
        calorY: 0.4,
        sat: 1.25
      };
    }
  };
  function camSue(p, m, p2, m2, f) {
    return function (q, t, u) {
      var w = Math.sin(t * 2.6),
        a = mez(p, p2, q),
        b = mez(m, m2, q);
      return {
        p: [a[0] + 0.14 * w, a[1], a[2]],
        m: b,
        fov: lerp(f[0], f[1], q) + 3 * Math.sin(t * 3.4),
        rola: 6 * w,
        libre: true,
        ap: 0.004
      };
    };
  }
  varias(50.0, 51.60, 'alucinacion', 'claro', Object.assign({}, ALU, {
    cam: camSue([0.95, 1.95, 6.7], [0.02, 1.15, 1.0], [0.85, 1.80, 6.2], [0.02, 1.18, 1.0], [52, 52])
  }), [[50.80, camSue([-0.55, 1.15, 2.95], [0.40, 1.06, -0.3], [-0.25, 1.25, 2.65], [0.44, 1.12, -0.3], [54, 50]), {}]]);
  // parpadea y no hay nadie: ni fuego ni amigos
  toma(51.60, 52.21, 'no hay nadie', 'claro', Object.assign({}, ALU, {
    luz: NOCHE,
    desde: 1.60,
    figs: [Object.assign({}, ALU.figs[0], {
      modelo: NOC
    })],
    obj: function (ob) {
      [[-0.85, -0.14, 28], [0.43, -0.55, -4], [1.62, 0.22, -40]].forEach(function (q, i) {
        G.tronco(ob, 'tkC' + i, C.Mt([q[0], 0.265, q[1]], q[2], 1.7), 0.6);
      });
    },
    polvo: null,
    reve: null,
    luces: function (F) {
      return [C.frontal(F[0], 3.2)];
    },
    cam: V4([0.85, 1.80, 6.2], [0.02, 1.18, 1.0], [0.75, 1.72, 5.7], [0.0, 1.20, 1.2], [52, 50], {
      r: [0, 0]
    })
  }));
  // cada decision
  varias(52.21, 55.1, 'cada decision', 'monte', {
    luz: NOCHE,
    modelo: de({
      gorra: false,
      linterna: true,
      manoL: 'agarra',
      manoR: 'agarra'
    }),
    cara: SER,
    sudor: 0.8,
    luces: function (F) {
      return [C.frontal(F[0], 1.7)];
    },
    pose: function (u) {
      var p = conMapa(C.parado(u, {
        p: X0,
        rumbo: 6,
        ancho: 0.17,
        suelo: AL.monte
      }), u, {
        mira: 0.9 * (1 - suave(1.5, 1.95, u))
      });
      p.cabeza[1] += -30 * suave(1.55, 1.95, u) + 56 * suave(2.2, 2.62, u);
      return p;
    },
    obj: function (ob, u, t, F) {
      mapaEn(ob, F[0]);
    },
    polvo: function (e, u, t, F) {
      C.aliento(e, t, F[0], {
        k: 1
      });
    },
    cam: V4([-1.0, 2.25, 2.25], [0, 1.24, 0.1], [-0.65, 2.20, 2.05], [0, 1.30, 0.1], [52, 48], {
      r: [-7, 0]
    })
  }, [[53.09, V4([0.62, 2.02, -0.80], [0.02, 1.20, 0.42], [0.48, 1.98, -0.66], [0.02, 1.18, 0.42], [54, 49], {
    r: [7, 0]
  }), {
    lado: -54
  }], [54.37, V4([0.30, 1.58, 1.95], [0, 1.58, 0.05], [0.18, 1.62, 1.70], [0, 1.62, 0.05], [44, 41], {
    r: [-4, 1]
  }), {}]]);
  // el porton, antes de las 60 horas: lo toca
  (function () {
    var A = actor({
        corre: true,
        v: 3.0,
        f: 1.4,
        z: -0.62 - 3.0 * 1.35,
        suelo: AL.campo
      }),
      REL = 1.35;
    varias(55.10, 57.73, 'menos de sesenta', 'campo', {
      luz: ALBA,
      modelo: de({
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      sombraR: 4,
      sudor: 1,
      cara: function (t) {
        return t < 56.6 ? ESF(t) : FEL(t);
      },
      arma: function (to) {
        to.c = {
          A: A,
          hasta: REL
        };
      },
      pose: function (u) {
        var a = C.locomocion(Math.min(u, REL), A),
          b = C.parado(u, {
            p: [0, 0, -0.50],
            rumbo: 0,
            ancho: 0.17,
            suelo: AL.campo
          }),
          kk = suave(REL - 0.05, REL + 0.55, u),
          p;
        inclina(b, 26);
        b.o[2] -= 0.06;
        b.cabeza[0] -= 10;
        p = kk <= 0 ? a : kk >= 1 ? b : C.mezclaPose(a, b, kk);
        var e = suave(REL - 0.35, REL + 0.05, u);
        if (e > 0) [['L', 1], ['R', -1]].forEach(function (n) {
          var s = n[1],
            z = Math.max(0, p.o[2] + 0.44) * 0;
          C.lleva(p, n[0], [s * 0.26, 1.075, Math.min(-0.045, p.o[2] + 0.5)], e, {
            polo: [s, -0.4, -0.5],
            dedos: norma([-s * 0.15, 0.10, 1]),
            pulgar: norma([-s, 0.1, 0.1])
          });
        });
        return p;
      },
      obj: function (ob, u) {
        G.relojote(ob, 'rj', [1.22, 2.02, -1.1], -14, 0.55, 59.7 / 12, 0.7 + u / 200);
        pon(ob, 'rjP', function () {
          return C.juntar([P.cil(0.05, 0.06, 1.6, 0x3A3F4A, 3, [0, 0.65, 0])]);
        }, C.Mt([1.22, 0, -1.17], 0), {
          linea: 0.0012
        });
      },
      polvo: function (e, u, t, F) {
        if (u > REL) C.salpica && 0;
        sudor(e, u, F[0], 14);
      },
      cam: V4([-0.70, 1.50, 2.6], [0.12, 1.22, -1.2], [-0.40, 1.56, 2.2], [0.14, 1.28, -0.8], [54, 50], {
        r: [-8, 0]
      })
    }, [[56.17, V4([-1.45, 1.05, 1.15], [0.0, 1.28, -0.55], [-1.20, 1.10, 1.25], [0.0, 1.32, -0.50], [54, 50], {
      r: [6, -1]
    }), {
      lado: -54,
      vida: {
        hits: [1.35],
        fuerza: 1.2
      }
    }], [56.95, V4([0.75, 1.25, 1.75], [0.20, 1.50, -0.5], [0.55, 1.32, 1.50], [0.22, 1.56, -0.5], [54, 50], {
      r: [-5, 0]
    }), {}]]);
  })();

  /* 8 · LA VERDAD Y LA PREGUNTA (la pregunta va en el rotulo) */
  function final(a, b, n, q) {
    habla(a, b, n, Object.assign({
      pose: function (u) {
        var t = a + u,
          p = C.parado(t, {
            p: [0, 0, 1.6],
            rumbo: 5,
            ancho: 0.15,
            suelo: AL.campo
          });
        return C.miraA(C.gesto(p, t, voz(t), q.g || 'explica', 5, {
          gira: -2
        }), q.mira, 1);
      }
    }, q));
  }
  final(57.73, 58.60, 'la verdad', {
    mira: [0.8, 1.45, 4.0],
    cam: V4([1.15, 0.95, 4.2], [0, 1.25, 1.6], [0.80, 1.08, 3.85], [0, 1.33, 1.6], [52, 48], {
      r: [6, 0]
    })
  });
  final(58.60, 59.50, 'esto es', {
    mira: [-0.45, 1.5, 3.2],
    lado: -54,
    cam: V4([-0.70, 1.28, 3.5], [0, 1.42, 1.6], [-0.45, 1.36, 3.2], [0, 1.48, 1.6], [48, 45], {
      r: [-4, 0]
    })
  });
  habla(59.50, 60.62, 'verdadera locura', {
    modelo: de({
      manoL: 'relajada',
      manoR: 'senala'
    }),
    cara: FEL,
    pose: function (u) {
      var p = C.parado(59.50 + u, {
        p: [0, 0, 1.6],
        rumbo: 4,
        ancho: 0.15,
        suelo: AL.campo
      });
      return C.loco(p, u, suave(0.08, 0.46, u), {});
    },
    cam: V4([-0.70, 1.22, 3.7], [0, 1.42, 1.6], [-0.38, 1.40, 3.3], [0, 1.52, 1.6], [48, 44], {
      r: [-6, 1]
    })
  });
  senala(60.62, 61.34, 'te atreves', {
    cam: V4([0.42, 1.38, 3.75], [0, 1.42, 1.6], [0.15, 1.46, 3.35], [0, 1.50, 1.6], [48, 44], {
      r: [4, 0]
    })
  });

  /* 1 · EL GANCHO: ocho planos en cuatro segundos y medio */
  sube(0, 0.62, 'estas loco', {
    A: {
      v: 3.2,
      f: 1.5,
      corre: true,
      z: -4,
      fase: 0.3
    },
    inc: 8,
    retoca: aparta,
    c: [[0.50, 0.55, 2.3], [0, 1.18, 0.1], [0.10, 0.85, 1.7], [0, 1.32, 0.1], [58, 54]],
    co: {
      r: [9, -2],
      mano: 0.03
    }
  });
  salta(0.62, 1.25, 'salta el barranco', {
    tau: C.lento(0.62, 0.42, 0.47, 0.58, 0.46).tau,
    lado: 110,
    filo: 6,
    cam: fondo([1.75, -0.30, 1.05], [1.62, -0.24, 1.15], [60, 54], [-10, 4])
  });
  sube(1.25, 1.97, 'de noche', {
    m: NOC,
    A: {
      v: 1.5,
      f: 1.05,
      z: -3
    },
    inc: 20,
    c: [[-0.55, 0.45, 2.4], [0, 1.18, 0.15], [-0.28, 0.70, 1.9], [0, 1.28, 0.1], [54, 49]],
    co: {
      r: [8, -1],
      mano: 0.024
    },
    q: {
      luz: NOCHE,
      luces: frente,
      cara: ESF,
      polvo: function (e, u, t, F) {
        C.aliento(e, t, F[0], {
          k: 1
        });
      }
    }
  });
  // salen esquivando el porton por el costado (x = 2.9)
  (function () {
    var g = manada([[2.95, -3.2, 1], [3.10, -4.6], [2.80, -5.8], [3.25, -7.0], [2.75, -8.0]], {
      v: 4.0
    });
    toma(1.97, 2.70, 'barkley', 'campo', {
      luz: ALBA,
      figs: g,
      desde: 0.35,
      sombraR: 6,
      arma: function (to) {
        to.c = {
          A: g[0].A
        };
      },
      paso: 'pasto',
      cam: V4([1.9, 0.42, 3.0], [2.55, 1.05, -1.4], [2.1, 0.50, 3.5], [2.65, 1.12, 0.3], [58, 55], {
        r: [-9, 1]
      })
    });
  })();
  cigarro(2.70, 3.06, 'se prende', {
    desde: 0.50,
    vida: {
      mano: 0.003
    },
    cam: V4([-0.12, 1.33, 1.92], [0.010, 1.215, 1.37], [-0.06, 1.31, 1.84], [0.012, 1.230, 1.37], [35, 32], {
      r: [-7, 0],
      mano: 0.003,
      ap: 0.008
    })
  });
  arranca(3.06, 3.50, 'la pagina', {
    desde: 0.82,
    vida: {
      mano: 0.004
    },
    cam: V4([0.30, 1.02, 1.46], [-0.05, 0.52, 0.55], [0.16, 1.00, 1.40], [-0.07, 0.56, 0.55], [42, 40], {
      r: [-6, 1],
      mano: 0.005,
      ap: 0.007
    })
  });
  senala(3.50, 4.46, 'mira este video', {
    cam: V4([0.60, 1.02, 4.4], [0, 1.22, 1.6], [0.22, 1.34, 3.6], [0, 1.42, 1.6], [54, 49], {
      r: [7, 0]
    })
  });
  Z.TOMAS.sort(function (x, y) {
    return x.de - y.de;
  });
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Barkley Marathons (cine 3D)',
    etapaPre: 'ETAPA ',
    paso: 'pasto',
    accion: 2.01,
    escenas: [{
      nombre: 'gancho',
      dur: 4.46,
      vo: 'Si estás loco y algún día quieres hacer un Barkley Marathons, mira este video.'
    }, {
      nombre: 'que es',
      dur: 9.54,
      vo: 'Es una carrera de resistencia extrema en Tennessee, Estados Unidos, con cinco bucles de montaña, navegación libre y un límite estricto de 60 horas.'
    }, {
      nombre: 'salida',
      dur: 9.56,
      vo: 'El arranque depende de una señal sonora tras encender un cigarrillo. Si pestañeas, pierdes minutos valiosos desde el inicio de la carrera.'
    }, {
      nombre: 'monte',
      dur: 8.29,
      vo: 'Nada de cintas ni caminos cómodos. Subes y bajas por laderas empinadas, zarzas y barrancos.'
    }, {
      nombre: 'libros',
      dur: 7.23,
      vo: 'En cada bucle debes encontrar libros escondidos y arrancar la página con tu dorsal para demostrar que pasaste esa etapa.'
    }, {
      nombre: 'brujula',
      dur: 7.80,
      vo: 'Un mal ángulo con la brújula o el mapa te puede costar horas y horas de desgaste inútil para intentar llegar a la meta.'
    }, {
      nombre: 'noche',
      dur: 10.85,
      vo: 'Con más de 40 horas encima, tu cuerpo ya entra en un estado de alucinación breve. Cada decisión que vayas tomando es crucial para terminarlo en menos de 60 horas.'
    }, {
      nombre: 'verdad',
      dur: 3.61,
      vo: 'La verdad, esto es una verdadera locura.'
    }],
    rotulos: [[0.05, 0.60, '¿ESTÁS *LOCO*?', 1.25], [2.02, 3.44, '*BARKLEY* MARATHONS', 0.95], [4.54, 6.44, 'RESISTENCIA *EXTREMA*', 0.9], [6.60, 8.32, 'FROZEN HEAD, *TENNESSEE*', 0.8], [8.48, 10.08, '*5* BUCLES', 1.35], [10.24, 11.28, 'NAVEGACIÓN *LIBRE*', 1.0], [11.44, 13.92, 'LÍMITE: *60* HORAS', 1.05], [14.08, 16.12, 'SUENA LA *CARACOLA*', 0.95], [17.06, 18.76, 'SE PRENDE Y *SALEN*', 0.95], [18.92, 20.60, 'SI *PESTAÑEAS*...', 1.15], [20.72, 21.82, 'PIERDES *MINUTOS*', 1.05], [23.64, 25.70, 'SIN CINTAS NI *CAMINOS*', 0.85], [26.98, 27.66, '*SUBES*', 1.5], [27.78, 28.50, '*BAJAS*', 1.5], [28.62, 29.80, 'LADERAS *EMPINADAS*', 0.95], [29.92, 30.54, '*ZARZAS*', 1.4], [30.66, 31.82, 'Y *BARRANCOS*', 1.2], [31.96, 34.30, 'LIBROS *ESCONDIDOS*', 0.98], [34.46, 36.38, 'ARRANCAS LA *PÁGINA*', 0.9], [36.54, 39.00, 'LA DE TU *DORSAL*', 1.05], [39.16, 41.34, 'UN MAL *ÁNGULO*', 1.1], [41.50, 43.64, '*HORAS* PERDIDAS', 1.1], [43.80, 46.80, 'DESGASTE *INÚTIL*', 1.05], [46.96, 49.92, '*+40* HORAS', 1.35], [50.08, 51.55, '¿ESTO ES *REAL*?', 1.15], [51.62, 52.17, 'NO HAY *NADIE*', 1.15], [52.28, 55.02, 'CADA *DECISIÓN*', 1.15], [55.18, 57.65, '¡ANTES DE LAS *60*!', 1.0], [59.58, 60.56, '¡QUÉ *LOCURA*!', 1.2], [60.68, 61.30, '¿TE *ATREVES*?', 1.25]],
    etapas: [],
    fichas: [[17.2, 18.76, 'ESA ES LA SALIDA', 'amarillo']],
    contadores: [{
      de: 0,
      a: 60,
      unidad: 'HORAS',
      dec: 0,
      cuando: 11.42,
      corre: [11.56, 13.45],
      hasta: 13.95,
      y: 1240,
      px: 150
    }],
    claves: {
      loco: 'rojo',
      barkley: 'amarillo',
      marathons: 'amarillo',
      resistencia: 'amarillo',
      extrema: 'rojo',
      tennessee: 'amarillo',
      cinco: 'amarillo',
      bucles: 'amarillo',
      'montaña': 'verde',
      libre: 'verde',
      'límite': 'rojo',
      '60': 'rojo',
      horas: 'amarillo',
      'señal': 'amarillo',
      cigarrillo: 'amarillo',
      'pestañeas': 'rojo',
      minutos: 'rojo',
      cintas: 'amarillo',
      caminos: 'amarillo',
      subes: 'verde',
      bajas: 'rojo',
      empinadas: 'rojo',
      zarzas: 'rojo',
      barrancos: 'rojo',
      libros: 'amarillo',
      'página': 'amarillo',
      dorsal: 'amarillo',
      'ángulo': 'rojo',
      'brújula': 'amarillo',
      mapa: 'amarillo',
      desgaste: 'rojo',
      meta: 'verde',
      '40': 'rojo',
      'alucinación': 'rojo',
      'decisión': 'amarillo',
      crucial: 'rojo',
      locura: 'rojo'
    },
    suena: C.suenaCortes(Z.TOMAS, [['whoosh', 0.02, 0.45], ['crunch', 0.25, 0.25], ['whoosh', 0.62, 0.40], ['viento', 1.25, 0.3], ['whoosh', 1.25, 0.34], ['jadeo', 1.40, 0.3], ['whoosh', 1.97, 0.38], ['crunch', 2.2, 0.25], ['click', 2.70, 0.5], ['fuego', 2.72, 0.35], ['crunch', 3.08, 0.5], ['whoosh', 3.50, 0.36], ['pop', 3.68, 0.35], ['jadeo', 4.8, 0.35], ['jadeo', 5.7, 0.35], ['viento', 6.6, 0.35], ['pop', 8.7, 0.3], ['pop', 9.0, 0.3], ['pop', 9.3, 0.3], ['pop', 9.6, 0.3], ['ding', 9.85, 0.4], ['campana', 13.45, 0.35], ['bocina', 15.05, 0.35], ['click', 17.1, 0.5], ['fuego', 17.15, 0.35], ['pop', 20.06, 0.4], ['crunch', 22.1, 0.25], ['jadeo', 22.3, 0.3], ['crunch', 24.1, 0.3], ['crunch', 25.1, 0.3], ['jadeo', 26.2, 0.35], ['arena', 28.0, 0.3], ['jadeo', 29.1, 0.35], ['crunch', 30.0, 0.4], ['viento', 31.12, 0.4], ['madera', 33.0, 0.3], ['ding', 33.4, 0.35], ['crunch', 35.08, 0.5], ['bien', 36.9, 0.35], ['click', 40.2, 0.35], ['error', 40.7, 0.3], ['viento', 41.5, 0.4], ['jadeo', 44.0, 0.35], ['jadeo', 45.0, 0.35], ['viento', 47.0, 0.35], ['jadeo', 47.8, 0.35], ['jadeo', 49.2, 0.35], ['fuego', 50.05, 0.45], ['ding', 50.6, 0.25], ['viento', 51.60, 0.5], ['jadeo', 53.2, 0.3], ['jadeo', 55.4, 0.35], ['metal', 56.45, 0.55], ['bien', 56.9, 0.4], ['bien', 59.9, 0.25], ['pop', 60.80, 0.35]], 0.2)
  });
})(window);
