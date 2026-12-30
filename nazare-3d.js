/* GENERADO por compilar.js desde nazare-3d.jsx — no editar a mano. */
/* ============================================================
   NAZARE: SURFEAR UNA OLA GIGANTE (diciembre de 2026) — id: nazare-3d
   En el estilo cine y con la voz de Victor. La ola, la moto, la tabla y el fuerte estan en cine-ola.jsx.
   Datos: record oficial de 26,21 m, Sebastian Steudtner, Praia do Norte, 29 de octubre de 2020
   (guinnessworldrecords.com/news/2022/5/sebastian-steudtner-surfs-giant-wave-and-smashes-world-record-705874);
   cuentan las dos mejores olas y la mejor vale doble, en un evento de un dia, de remolque y por equipos
   (worldsurfleague.com/posts/493982/explained-the-tudor-nazare-tow-surfing-challenge-competition-format). Sin logos.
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
    },
    DOS = [['L', 1], ['R', -1]];
  var AM = 0xFFC800,
    NE = 0x24262B,
    RO = 0xE03A2F,
    AZ = 0x2B6FC4,
    BL = 0xF4F1EA;
  var TS = {
    gorra: false,
    mono: NE,
    chaleco: AM,
    casco: 'cielo',
    manoL: 'abierta',
    manoR: 'abierta',
    mochila: false,
    dorsal: false,
    polainas: false,
    botas: true,
    colores: {
      camiseta: NE,
      manga: AM,
      short: NE,
      casco: RO,
      guantes: 0xF6F2EC,
      franja: AM,
      cascoRaya: BL,
      bota: NE
    }
  };
  var COM = Object.assign({}, TS, {
    mono: 0x1D3F78,
    chaleco: AM,
    colores: {
      camiseta: 0x1D3F78,
      manga: 0x1D3F78,
      short: 0x1D3F78,
      casco: NE,
      guantes: 0xD9A079,
      franja: BL,
      cascoRaya: AM,
      bota: NE
    }
  });
  var GENTE = [{
    gorra: false,
    pelo: 0x3A2A1E,
    largos: true,
    mochila: false,
    dorsal: false,
    polainas: false,
    manoL: 'relajada',
    manoR: 'senala',
    colores: {
      camiseta: 0x1F4E9E,
      ribete: BL,
      pantalon: 0x3A3F48,
      guantes: 0xE0AE88
    }
  }, {
    gorra: false,
    pelo: 0x6A4A2C,
    largos: true,
    mochila: false,
    dorsal: false,
    polainas: false,
    manoL: 'agarra',
    manoR: 'agarra',
    colores: {
      camiseta: 0x16A06A,
      ribete: BL,
      pantalon: 0x4A4238,
      guantes: 0xC98A5E
    }
  }];
  var CB = [0x2F63A8, NE, BL],
    TB = [AM, NE, RO],
    T2 = [BL, NE, AZ];
  var k = C.kit('nazare-3d', TS),
    Z = k.Z,
    TOR = k.TOR,
    plano = k.plano,
    voz = k.voz;
  function de(o) {
    return Object.assign({}, TOR, o);
  }
  var CONC = function (t) {
      return {
        boca: 'dientes',
        cejas: 0.7,
        parpado: 0.15 + 0.6 * C.parpado(t, 0.3)
      };
    },
    FEL = function (t) {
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
    OH = function (t) {
      return {
        boca: 'o',
        cejas: -0.3,
        alza: 0.6,
        parpado: 0.5 * C.parpado(t, 0.4)
      };
    },
    SERIO = function (t) {
      return {
        boca: 'seria',
        cejas: 0.45,
        parpado: C.parpado(t, 0.5)
      };
    };

  /* ---------------- la ola de cada toma ---------------- */
  // v: lo que se corre de lado; c: lo que sube el agua; f(u): lo que cambia (H, zc, xb...)
  function ola(o) {
    o = Object.assign({
      H: 23,
      xb: 11,
      curl: 1,
      v: 10,
      c: 9,
      picada: 0.8
    }, o || {});
    return function (u, t) {
      return Object.assign({}, o, {
        fx: -o.v * u,
        fz: o.c * u,
        tb: u,
        t: t
      }, o.f ? o.f(u) : null);
    };
  }
  function mar(a, b, n, gig, q) {
    var g2 = q.ras ? function (u, t) {
      return Object.assign({}, gig(u, t), {
        rastro: q.ras(u, t)
      });
    } : gig;
    plano(a, b, n, n, Object.assign({
      luz: LUZ.nazare
    }, q, {
      lugar: C.SITIO.ola(g2, q.lugar),
      sinSitio: true,
      sombraR: q.sombraR || 4,
      polvo: function (e, u, t, Fs, to, kk) {
        if (q.ro !== null) C.rociaOla(e, u, gig(u, t), q.ro);
        if (q.polvo) q.polvo(e, u, t, Fs, to, kk);
      }
    }));
  }
  function morro(ob, x, y, z, ry, o) {
    G.nazare(ob, Object.assign({
      M: C.Mt([x, y, z], ry || 0)
    }, o || {}));
  }
  // quien surfea: fn(u) -> { x, s, cae, echa, agacha, manos }; a: el segundo en que empieza la toma
  function surf(a, gig, fn, cs) {
    var u0 = null,
      q = null,
      en = function (u) {
        if (u !== u0) {
          q = C.surfea(a + u, gig(u, a + u), fn(u));
          u0 = u;
        }
        return q;
      };
    return {
      pose: en,
      M: function (u) {
        return en(u).M;
      },
      o: function (u) {
        return en(u).o;
      },
      tabla: function (ob, u, id) {
        G.tablaOla(ob, id || 'tabla', en(u).M, cs || TB);
      },
      ras: function (kk) {
        return function (u, t) {
          var d = gig(u, t),
            A = fn(u),
            B = fn(u + 0.05),
            O = C.olaDe(d),
            r = O.arco(A.x, A.s),
            h = 0.05,
            w = gig(u + h, t + h),
            r2 = C.olaDe(w).arco(B.x, B.s);
          return [A.x, r, -(w.fx - d.fx) / h - (B.x - A.x) / h, -(w.fz - d.fz) / h - (r2 - r) / h, kk == null ? 1 : kk];
        };
      },
      agua: function (e, u, o) {
        o = o || {};
        var d = gig(u, a + u),
          w = gig(u + 0.05, a + u + 0.05),
          f = fn(u),
          O = C.olaDe(d),
          tx = O.tx(f.x, f.s),
          ts = O.ts(f.x, f.s),
          V = add(mul(tx, -(w.fx - d.fx) / 0.05), mul(ts, -(w.fz - d.fz) / 0.05));
        C.rociaTabla(e, u, function (x) {
          var h = fn(Math.max(0, x));
          return C.olaDe(gig(x, a + x)).p(h.x, h.s, 1);
        }, V, o);
      }
    };
  }
  function man(a, b, c) {
    return [[0.64, 0.34 + (a || 0), 0.20 + (c || 0)], [-0.66, 0.46 + (b || 0), 0.14]];
  }
  // camara pegada a alguien: corrimientos desde su cadera
  function con(S, pa, ma, pb, mb, f, o) {
    o = o || {};
    pb = pb || pa;
    mb = mb || ma;
    return function (q, t, u) {
      var e = lerp(q, suave(0, 1, q), 0.6),
        c = S.o(u);
      return Object.assign({
        p: add(c, add(mez(pa, pb, e), C.mano(t, o.mano || 0.03, 3))),
        m: add(c, mez(ma, mb, e)),
        fov: f.length ? lerp(f[0], f[1], e) : f,
        libre: true,
        ap: 0.003
      }, o.r ? {
        rola: lerp(o.r[0], o.r[1], e)
      } : {});
    };
  }
  function cam4(a, m, b, n, f, o) {
    return function (q, t) {
      var e = o && o.lin ? q : lerp(q, suave(0, 1, q), 0.7);
      return Object.assign({
        p: add(mez(a, b, e), C.mano(t, o && o.mano || 0.02, 3)),
        m: mez(m, n, e),
        fov: f.length ? lerp(f[0], f[1], e) : f,
        libre: true,
        ap: o && o.ap != null ? o.ap : 0.002
      }, o && o.r ? {
        rola: lerp(o.r[0], o.r[1], e)
      } : {});
    };
  }

  /* ============================================================
     1 · EL GANCHO
     ============================================================ */
  (function () {
    var g = ola({
        H: 25,
        xb: 10,
        v: 9,
        c: 11
      }),
      S = surf(0, g, function (u) {
        var e = suave(-0.2, 2.1, u);
        return {
          x: lerp(2.0, -0.4, e),
          s: lerp(4.2, 10.5, e),
          cae: 0.66,
          echa: 7,
          agacha: lerp(0.35, 0.62, e),
          manos: man(0.05 * Math.sin(u * 5), 0.04 * Math.sin(u * 4))
        };
      });
    mar(0, 1.90, 'loco', g, {
      cara: CONC,
      pose: S.pose,
      ras: S.ras(1),
      ro: {
        n: 190
      },
      obj: function (ob, u) {
        S.tabla(ob, u);
        morro(ob, 118, 0, -4);
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 170
        });
      },
      cam: cam4([-9.5, 2.6, 47], [1.5, 13.2, 3], [-6.5, 3.2, 39], [1.0, 12.4, 4], [47, 45], {
        mano: 0.05,
        r: [-3, 1]
      })
    });
  })();
  (function () {
    var g = ola({
        H: 24,
        xb: 9,
        v: 12,
        c: 9
      }),
      S = surf(1.90, g, function (u) {
        return {
          x: 0,
          s: 8.2 + 0.7 * Math.sin(u * 2.2),
          cae: 0.26 + 0.14 * Math.sin(u * 2.2 + 0.6),
          echa: 11 + 5 * Math.sin(u * 2.2),
          agacha: 0.58,
          manos: man(-0.04, 0.06)
        };
      });
    mar(1.90, 3.35, 'surfear', g, {
      cara: FEL,
      pose: S.pose,
      ras: S.ras(1),
      ro: {
        n: 170
      },
      obj: function (ob, u) {
        S.tabla(ob, u);
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 260,
          alto: 1.2
        });
      },
      cam: con(S, [-4.4, -0.7, 3.9], [0.5, 0.55, 0], [-2.6, -0.5, 4.1], [0.35, 0.40, 0], [46, 44], {
        r: [-7, -2]
      })
    });
  })();
  // la ola sola: de frente y desde abajo, sin tierra detras; rompe como avalancha (rompe ancho y labio corto, asi no queda una aleta)
  (function () {
    var g = ola({
        H: 31,
        xb: 1,
        v: 9,
        c: 10,
        rompe: 1.25,
        labio: 0.3,
        hombro: 110
      }),
      S = surf(3.35, g, function (u) {
        return {
          x: -5 - 0.6 * u,
          s: lerp(13, 17, suave(0, 1.6, u)),
          cae: 0.5,
          echa: 8,
          agacha: 0.55,
          manos: man(0, 0)
        };
      });
    mar(3.35, 4.91, 'ola gigante', g, {
      cara: CONC,
      pose: S.pose,
      ras: S.ras(1),
      sombraR: 5,
      ro: {
        n: 420,
        desde: -0.95,
        hasta: 1.1,
        tam: 1.15
      },
      obj: function (ob, u) {
        S.tabla(ob, u);
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 120
        });
      },
      cam: cam4([-9, 3.0, 58], [1, 13, 4], [-12, 4.2, 76], [2, 15, 2], [45, 49], {
        mano: 0.05,
        r: [2, -1]
      })
    });
  })();

  /* ============================================================
     2 · EL EVENTO
     ============================================================ */
  // el morro con el faro y la ola detras, de lejos y con lente larga
  (function () {
    var g = ola({
      H: 44,
      malla: 2.2,
      grano: 0.6,
      rompe: 1.5,
      labio: 0.8,
      xb: 92,
      v: 0,
      c: 6,
      cx: 70,
      hombro: 120,
      f: function (u) {
        return {
          zc: -92 + 6 * u
        };
      }
    });
    mar(4.91, 8.42, 'praia do norte', g, {
      figs: [],
      sombraR: 34,
      ro: {
        n: 200,
        tam: 0.8,
        desde: -1.6,
        hasta: 0.5
      },
      obj: function (ob, u) {
        morro(ob, 105, -12, 6);
        G.puebloNazare(ob, C.Mt([105, -12, 6], 0));
      },
      cam: cam4([106, 45, 122], [98, 29, -40], [103, 39, 92], [94, 29, -48], [30, 34], {
        mano: 0.05
      })
    });
  })();
  // la gente en el borde y el cartel del evento; LIBRE: nadie delante, debajo ni detras del cartel, visto desde la camara (en coordenadas del morro)
  function LIBRE(x, z) {
    var q = (51 - z) / 22.5;
    return q < 0.35 || Math.abs(x - (-12 - 3.6 * q)) < 3.5 * q;
  }
  (function () {
    var g = ola({
        H: 40,
        malla: 2.2,
        grano: 0.6,
        rompe: 1.5,
        labio: 0.8,
        xb: 58,
        v: 0,
        c: 6,
        cx: 50,
        hombro: 110,
        f: function (u) {
          return {
            zc: -92 + 6 * u
          };
        }
      }),
      SE = null;
    mar(8.42, 11.20, 'nazare big wave', g, {
      figs: [],
      sombraR: 12,
      ro: {
        n: 200,
        tam: 0.8,
        desde: -1.6,
        hasta: 0.6
      },
      obj: function (ob, u, t) {
        morro(ob, 105, -12, 6, 0, {
          sin: LIBRE
        });
        pon(ob, 'gder', function () {
          var L = [],
            i;
          for (i = 0; i < 16; i++) {
            var z = lerp(20, -6, (i + 0.5 * azar(i)) / 16);
            L.push([-11.5 + 3.2 * azar(i * 2.7 + 1), z, -100 + 50 * (azar(i * 3.3) - 0.5), i]);
          }
          return C.publico(L, C.altoNazare, {
            sem: 3
          });
        }, C.Mt([105, -12, 6], 0), L0);
        SE = SE || C.senal('nzEv', [['NAZARÉ', 0.36, '#14110F', '', 0.32], ['BIG WAVE CHALLENGE', 0.24, '#14110F', '', 0.70]], 5.4, 2.0, {
          fondo: '#FFC800',
          borde: '#14110F',
          y: 2.1,
          r: 0.07
        });
        var y = -12 + C.altoNazare(-15.6, 34.5);
        C.ponSenal(ob, 'ev', SE, [89.4, y - 0.1, 34.5], 14);
        pon(ob, 'ev-pie', function () {
          return C.juntar([-2.05, 2.05].map(function (x) {
            return P.caja(0.62, 0.34, 0.62, 0xB8B4AA, 0, [x, 0.02, 0]);
          }));
        }, C.Mt([89.4, y, 34.5], 14), {
          linea: 0.0012
        });
      },
      cam: cam4([93.1, 26.6, 57], [80.6, 24.4, -6], [92.0, 27.2, 54.5], [81.6, 25.0, -10], [48, 46], {
        mano: 0.05
      })
    });
  })();

  // el techo del fuerte: el piso en y = 0, el mar alla abajo (y = -27), el faro atras a la izquierda
  var Y0 = -27,
    TECHO = function (ob, o) {
      morro(ob, 0, -38.2, 17, 0, Object.assign({
        gente: false
      }, o || {}));
      pon(ob, 'losas', function () {
        var L = [],
          i;
        for (i = -5; i <= 5; i++) L.push(P.caja(0.022, 0.003, 21.4, 0xA8946C, 0, [i * 1.25 + 0.3, 0.002, 0]));
        for (i = -8; i <= 8; i++) L.push(P.caja(14.4, 0.003, 0.022, 0xA8946C, 0, [0, 0.002, i * 1.25]));
        return C.juntar(L);
      }, null, {
        linea: 0,
        sombra: false
      });
    };
  function enTecho(a, b, n, o, q) {
    var g = ola(Object.assign({
      H: 44,
      malla: 2,
      grano: 0.6,
      rompe: 1.5,
      labio: 0.8,
      xb: 34,
      v: 0,
      c: 6,
      y0: Y0,
      cx: 10,
      hombro: 130
    }, o));
    mar(a, b, n, g, Object.assign({
      ro: {
        n: 170,
        tam: 0.8,
        desde: -1.7,
        hasta: 0.9
      },
      sombraR: 3.4
    }, q, {
      obj: function (ob, u, t, F, qq, ac) {
        TECHO(ob);
        if (q.obj) q.obj(ob, u, t, F, qq, ac);
      }
    }));
    return g;
  }
  function deTecho(u, p, r) {
    return C.parado(u, {
      p: p,
      rumbo: r,
      ancho: 0.15,
      suelo: CERO
    });
  }
  // Tor con la tabla parada al lado, mirando el mar
  enTecho(11.20, 14.72, 'el mas extremo', {
    f: function (u) {
      return {
        zc: -96 + 6 * u
      };
    }
  }, {
    modelo: de({
      fino: true,
      manoR: 'borde'
    }),
    cara: function (t) {
      return t < 13.3 ? SERIO(t) : BIEN(t);
    },
    pose: function (u) {
      var p = deTecho(u, [1.5, 0, -2.4], 14),
        e = 1 - suave(1.65, 2.3, u);
      p.torax[1] += 12 * e;
      p.cabeza[1] += 52 * e;
      C.toma3(p, 'R', 'borde', {
        en: [1.5 - 0.400, 1.13, -2.4 + 0.135],
        eje: norma([-1, 0.10, 0.05]),
        cara: [0.05, 0, 1]
      }, 1, {
        polo: [-0.5, -1, -0.5]
      });
      return p;
    },
    obj: function (ob) {
      G.tablaOla(ob, 'tabla', C.Me([1.5 - 0.60, 0.955, -2.4 + 0.12], [0, 1, 0], [0, 0, 1], [1, 0, 0]), TB);
    },
    cam: cam4([1.9, 1.15, 3.4], [0.75, 1.50, -3], [1.35, 1.35, 1.35], [0.95, 1.46, -2.8], [50, 46], {
      r: [-2, 1]
    })
  });
  // la regla: 26,21 metros
  (function () {
    var g = ola({
        H: 27.4,
        xb: 13,
        v: 6,
        c: 9,
        f: function () {
          return {
            hombro: 150
          };
        }
      }),
      S = surf(14.72, g, function (u) {
        return {
          x: -1.2 - 0.3 * u,
          s: lerp(12.5, 17, suave(0, 4.3, u)),
          cae: 0.5,
          echa: 6,
          agacha: 0.45,
          manos: man(0, 0)
        };
      }),
      SX = -8.2,
      SZ = 27,
      num = {};
    mar(14.72, 19.05, 'las mas grandes', g, {
      cara: CONC,
      pose: S.pose,
      ras: S.ras(0.9),
      sombraR: 6,
      ro: {
        n: 200
      },
      obj: function (ob, u) {
        S.tabla(ob, u);
        var h = 26.21 * suave(0.75, 3.55, u),
          i;
        pon(ob, 'regla', function () {
          return P.caja(0.34, 1, 0.10, 0xFFC800, 7, [0, 0.5, 0]).geo ? C.juntar([P.caja(0.34, 1, 0.10, 0xFFC800, 0, [0, 0.5, 0])]) : null;
        }, new T3.Matrix4().compose(new T3.Vector3(SX, 0, SZ), new T3.Quaternion(), new T3.Vector3(1, Math.max(0.01, h), 1)), {
          linea: 0.0014
        });
        for (i = 1; i <= 26; i++) {
          var a = suave(i - 0.6, i + 0.2, h);
          if (a <= 0) continue;
          pon(ob, 'rg' + i, function () {
            return C.juntar([P.caja(1, 0.10, 0.10, NE, 0, [0.5, 0, 0])]);
          }, new T3.Matrix4().compose(new T3.Vector3(SX - 0.17, i, SZ + 0.02), new T3.Quaternion(), new T3.Vector3((i % 5 ? 0.55 : 1.15) * a, 1, 1)), {
            g: 'rg',
            linea: 0.0012
          });
        }
        [5, 10, 15, 20].forEach(function (v) {
          var a = suave(v - 0.4, v + 1.1, h);
          if (a <= 0) return;
          num[v] = num[v] || C.senal('nzR' + v, [[v + ' M', 0.72, '#14110F', '', 0.52]], 2.5, 1.15, {
            fondo: '#FFC800',
            borde: '#14110F',
            y: -0.575,
            postes: 0
          });
          C.ponSenal(ob, 'rn' + v, num[v], [SX + 2.45, v, SZ], 0, C.clamp(a * (1 + 0.35 * Math.sin(Math.PI * a)), 0.01, 1.3));
        });
        var tp = suave(3.40, 3.72, u);
        if (tp > 0) {
          num.r = num.r || C.senal('nzRec', [['26,21 M', 0.56, '#14110F', '', 0.36], ['RÉCORD OFICIAL', 0.24, '#14110F', '', 0.80]], 7.6, 3.5, {
            fondo: '#FFC800',
            borde: '#14110F',
            y: 0,
            postes: 0
          });
          C.ponSenal(ob, 'rnT', num.r, [SX + 3.6, 25.2, SZ + 0.3], 0, C.clamp(tp * (1 + 0.30 * Math.sin(Math.PI * tp)), 0.01, 1.3));
        }
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 110
        });
      },
      cam: cam4([-6.0, 5, 62], [-2.6, 9.0, 6], [-5.6, 11, 74], [-3.4, 16.4, 6], [38, 44], {
        mano: 0.05
      })
    });
  })();
  // el sol cruza el cielo: un solo dia
  (function () {
    var g = ola({
      H: 42,
      malla: 2.2,
      grano: 0.6,
      rompe: 1.5,
      labio: 0.8,
      xb: 88,
      v: 0,
      c: 14,
      cx: 70,
      hombro: 120,
      f: function (u) {
        return {
          zc: -150 + 26 * u
        };
      }
    });
    mar(19.05, 21.34, 'un solo dia', g, {
      figs: [],
      sombraR: 26,
      luzT: function (t) {
        var q = (t - 19.05) / 2.29;
        return q < 0.5 ? C.mezclaLuz(LUZ.nazareAlba, LUZ.nazare, suave(0.08, 0.5, q)) : C.mezclaLuz(LUZ.nazare, LUZ.nazareOro, suave(0.55, 0.95, q));
      },
      ro: {
        n: 160,
        tam: 0.8,
        desde: -1.6,
        hasta: 0.5
      },
      obj: function (ob, u) {
        morro(ob, 105, -12, 6);
      },
      cam: cam4([98, 31, 66], [84, 27, -60], [96, 31.8, 63], [82, 27, -60], 40, {
        mano: 0.02
      })
    });
  })();

  /* ============================================================
     3 · ETAPA 1: EL REMOLQUE
     ============================================================ */
  // la moto adelante, la cuerda y quien va en la tabla, todo hacia la orilla (+z). ZM: donde va la moto
  function remolque(a, gig, o) {
    o = Object.assign({
      z: 14,
      x: 0,
      l: 9.2,
      lado: -1,
      sx: 0.4,
      dx: 0
    }, o || {});
    var mu = null,
      uu = null;
    var M = function (u) {
      if (u !== uu) {
        mu = C.enAgua(gig(u, a + u), o.x, o.z, 0, {
          pica: 5 + 2 * Math.sin(u * 5.1),
          echa: 3 * Math.sin(u * 2.3),
          alza: 0.02 + 0.03 * Math.sin(u * 7),
          salta: 0.5
        });
        uu = u;
      }
      return mu;
    };
    var zc = function (u) {
        return gig(u, a + u).zc || 0;
      },
      S = surf(a, gig, function (u) {
        return {
          x: o.x + o.dx + o.sx * Math.sin(u * 1.3 + 0.4),
          s: o.z - 1.4 - o.l - zc(u),
          cae: 1,
          para: 0.9,
          lado: o.lado,
          echa: 5 * Math.sin(u * 1.7),
          agacha: 0.42,
          viento: 0.5,
          manos: [[0, 0, 0], [0, 0, 0]]
        };
      }, o.cs),
      u1 = null,
      q1 = null;
    var pose = function (u) {
      if (u === u1) return q1;
      var q = S.pose(u),
        l = o.lado,
        H = q.loc(-0.47 * -l, 0.46 + 0.015 * Math.sin(u * 6), 0.17),
        eje = q.dir(0, 0, 1),
        po = M(u).elements,
        B = [po[12] + po[4] * 0.82 + po[8] * -1.36, po[13] + po[5] * 0.82 + po[9] * -1.36, po[14] + po[6] * 0.82 + po[10] * -1.36],
        di = norma(sub(B, H));
      q = Object.assign({}, q);
      DOS.forEach(function (n) {
        var cerca = n[1] === l * -1 ? -1 : 1;
        C.agarraBarra(q, n[0], add(H, mul(eje, cerca * -l * -0.075 * 1)), q.dir(n[1] * 0.5, -1, 0.35), di, mul(eje, -cerca));
      });
      q.H = H;
      q.B = B;
      q.eje = eje;
      u1 = u;
      q1 = q;
      return q;
    };
    return {
      M: M,
      S: S,
      pose: pose,
      o: S.o,
      obj: function (ob, u, cs) {
        var q = pose(u);
        G.motoAgua(ob, 'moto', M(u), CB);
        S.tabla(ob, u);
        G.cuerda(ob, 'cuerda', q.H, q.B, 0.16 + 0.06 * Math.sin(u * 8), AM);
        barra(ob, q.H, q.eje);
      },
      agua: function (e, u, v) {
        C.rociaMoto(e, u, M(u), v || 14, {});
        S.agua(e, u, {
          n: 150,
          alto: 0.8
        });
      },
      ras: S.ras(1)
    };
  }
  function barra(ob, H, eje) {
    var Y = norma(eje),
      X = norma(cruz(Y, [0, 1, 0.01]));
    pon(ob, 'barra', function () {
      return C.juntar([P.cil(0.0165, 0.0165, 0.34, NE, 0, [0, 0, 0], null, 14)]);
    }, C.Me(H, X, Y, cruz(X, Y)), {
      linea: 0.0011
    });
  }
  var LL = {
    curl: 0,
    xb: 300,
    hombro: 700,
    base: 1,
    v: 0,
    c: 14,
    picada: 0.75
  };
  (function () {
    var g = ola(Object.assign({}, LL, {
        f: function (u) {
          return {
            H: 8 + 1.4 * u,
            zc: -30 + 2.6 * u
          };
        }
      })),
      R = remolque(21.34, g, {
        dx: 1.7,
        l: 7.6
      });
    mar(21.34, 23.80, 'la moto', g, {
      figs: [{
        modelo: de({
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: CONC,
        pose: R.pose
      }, {
        modelo: Object.assign({}, COM, {
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: SERIO,
        pose: function (u) {
          return C.enMoto(u, R.M(u), {
            mira: 20 * Math.sin(u * 1.1)
          });
        }
      }],
      ras: R.ras,
      ro: null,
      sombraR: 7,
      obj: R.obj,
      polvo: function (e, u) {
        R.agua(e, u);
      },
      cam: cam4([3.0, 1.35, 22.4], [0.1, 1.55, 10], [-3.0, 1.7, 21.6], [0.1, 1.45, 9.5], [44, 42], {
        mano: 0.05,
        r: [3, -3]
      })
    });
  })();
  (function () {
    var g = ola(Object.assign({}, LL, {
        f: function (u) {
          return {
            H: 6,
            zc: -46 + 2 * u
          };
        }
      })),
      R = remolque(23.80, g, {
        lado: -1,
        l: 7.4
      });
    mar(23.80, 25.72, 'la playa del norte', g, {
      figs: [{
        modelo: de({
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: CONC,
        pose: R.pose
      }, {
        modelo: Object.assign({}, COM, {
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: SERIO,
        pose: function (u) {
          return C.enMoto(u, R.M(u));
        }
      }],
      ras: R.ras,
      ro: null,
      sombraR: 7,
      obj: function (ob, u) {
        R.obj(ob, u);
        morro(ob, 66, -4, -78 - 5 * u, 0);
      },
      polvo: function (e, u) {
        R.agua(e, u);
      },
      cam: cam4([-10.5, 1.9, 21.0], [3.4, 2.5, 7.6], [-11.5, 2.1, 19.0], [3.4, 2.5, 8.0], [50, 49], {
        mano: 0.04
      })
    });
  })();
  // los pies en las correas
  (function () {
    var g = ola(Object.assign({}, LL, {
        v: 0.6,
        c: 1.2,
        picada: 0.45,
        H: 1.5
      })),
      S = surf(25.72, g, function (u) {
        return {
          x: 0,
          s: 30,
          cae: 0,
          para: 0.95,
          lado: -1,
          echa: 2 * Math.sin(u * 2),
          agacha: 0.75,
          viento: 0.3,
          alza: 0.03,
          manos: [[0.60, 0.10, 0.34], [-0.50, 0.20, 0.36]]
        };
      });
    mar(25.72, 27.50, 'las correas', g, {
      cara: SERIO,
      pose: function (u) {
        var q = Object.assign({}, S.pose(u)),
          e = suave(0.30, 0.85, u),
          f = q.loc(0, 0, 0);
        q.pieL = Object.assign({}, q.pieL, {
          p: add(q.pieL.p, add(mul(sub(q.loc(0.05, 0.20, 0.30), f), 1 - e), [0, 0.09 * Math.sin(Math.PI * e), 0])),
          cab: 26 * (1 - e)
        });
        return q;
      },
      ro: null,
      sombraR: 2,
      obj: function (ob, u) {
        S.tabla(ob, u);
      },
      polvo: function (e, u) {
        var p = S.o(u);
        C.salpica(e, [p[0] + 0.35, 0.05, p[2] + 0.25], u - 0.78, {
          n: 70,
          v: 1.3,
          sem: 4,
          bruma: 4,
          tam: 0.45
        });
      },
      cam: con(S, [0.95, -0.42, 1.95], [0.02, -0.70, 0], [0.40, -0.34, 1.75], [0.0, -0.68, 0], [37, 35], {
        mano: 0.012,
        r: [-3, 2]
      })
    });
  })();
  // por encima del hombro, hacia la moto
  (function () {
    var g = ola(Object.assign({}, LL, {
        f: function (u) {
          return {
            H: 9,
            zc: -34 + 2 * u
          };
        }
      })),
      R = remolque(27.50, g, {
        l: 7.0,
        lado: -1
      });
    mar(27.50, 29.85, 'te remolca', g, {
      figs: [{
        modelo: de({
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: CONC,
        pose: R.pose
      }, {
        modelo: Object.assign({}, COM, {
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: SERIO,
        pose: function (u) {
          return C.enMoto(u, R.M(u), {
            mira: 60 * suave(0.5, 0.9, u) * (1 - suave(1.6, 2.0, u))
          });
        }
      }],
      ras: R.ras,
      ro: null,
      sombraR: 6,
      obj: function (ob, u) {
        R.obj(ob, u);
        morro(ob, 60, -4, 150, 180);
      },
      polvo: function (e, u) {
        R.agua(e, u);
      },
      cam: con(R, [1.50, 0.85, -1.35], [-0.10, 0.30, 2.2], [1.15, 1.00, -1.75], [-0.05, 0.28, 2.4], [56, 58], {
        mano: 0.03,
        r: [-5, 3]
      })
    });
  })();
  // la ola se levanta atras
  (function () {
    var g = ola(Object.assign({}, LL, {
        f: function (u) {
          return {
            H: 15 + 3.4 * u,
            zc: -26 + 3.2 * u
          };
        }
      })),
      R = remolque(29.85, g, {
        lado: -1,
        l: 6.0,
        dx: -1.5
      });
    mar(29.85, 31.89, 'la velocidad', g, {
      figs: [{
        modelo: de({
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: CONC,
        pose: R.pose
      }, {
        modelo: Object.assign({}, COM, {
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: CONC,
        pose: function (u) {
          return C.enMoto(u, R.M(u));
        }
      }],
      ras: R.ras,
      ro: null,
      sombraR: 7,
      obj: R.obj,
      polvo: function (e, u) {
        R.agua(e, u);
      },
      cam: cam4([4.0, 1.3, 23.5], [-0.9, 2.3, 7], [5.2, 1.5, 22.0], [-1.1, 2.9, 6], [53, 57], {
        mano: 0.07,
        r: [4, -2]
      })
    });
  })();

  /* ============================================================
     4 · ETAPA 2: LA SUELTA Y LA CAIDA
     ============================================================ */
  (function () {
    var g = ola({
        H: 23,
        xb: 20,
        v: 6,
        c: 9
      }),
      J = 1.75,
      S = surf(31.89, g, function (u) {
        var w = suave(J, J + 1.4, u);
        return {
          x: 0,
          s: lerp(1.6, 4.4, w),
          cae: lerp(0.10, 0.72, w),
          para: 0.7,
          echa: 6 * w,
          agacha: lerp(0.40, 0.66, w),
          manos: [[0.62, 0.34, 0.2], [-0.62, 0.46, 0.16]]
        };
      }),
      mo = function (u) {
        var w = Math.max(0, u - J),
          v = w * w / (w + 0.35),
          x = -7.4 - 7.5 * v - 1.8 * w * w,
          s = 1.6 - 2.8 * v;
        return C.enAgua(g(u, 31.89 + u), x, s, -90 - 14 * suave(0, 0.8, w), {
          pica: 4,
          salta: 0.3
        });
      },
      u1 = null,
      q1 = null;
    var pose = function (u) {
      if (u === u1) return q1;
      var q = Object.assign({}, S.pose(u)),
        w = u - J,
        H0 = q.loc(-0.47, 0.46, 0.17),
        e = mo(u).elements,
        B = [e[12] + e[4] * 0.82 + e[8] * -1.36, e[13] + e[5] * 0.82 + e[9] * -1.36, e[14] + e[6] * 0.82 + e[10] * -1.36],
        eje = q.dir(0, 0, 1),
        ab = suave(0, 0.62, w),
        ab2 = suave(0, 0.95, w);
      q.H = w <= 0 ? H0 : add(mez(H0, B, suave(0, 1.1, w) * 0.55), [-0.6 * w, 0.35 * Math.sin(Math.min(w * 3, 3.1)) - 0.9 * w * w * 0.3, 0.2 * w]);
      q.B = B;
      q.eje = w <= 0 ? eje : norma(add(eje, [Math.sin(w * 9) * w * 2, Math.cos(w * 7) * w * 2, 0]));
      var di = norma(sub(B, H0));
      DOS.forEach(function (n) {
        var l = n[1];
        C.agarraBarra(q, n[0], add(H0, mul(eje, l * 0.075)), q.dir(l * 0.5, -1, 0.35), di, mul(eje, -l));
        if (w <= 0) return;
        var a = q['brazo' + n[0]],
          c = Object.assign({}, q, {
            brazoL: q.brazoL,
            brazoR: q.brazoR
          }),
          b;
        C.lleva(c, n[0], l > 0 ? q.loc(0.64, 0.42, 0.20) : q.loc(-0.62, 0.34, 0.22), 1, {
          polo: q.dir(l * 0.5, -0.9, -0.2),
          dedos: q.dir(l * 0.9, 0.3, 0.3),
          pulgar: q.dir(0, 1, 0.3)
        });
        b = c['brazo' + n[0]];
        q['brazo' + n[0]] = Object.assign({}, a, {
          p: add(mez(a.p, b.p, ab), mul(q.dir(0, 0.35, 1), (l > 0 ? 0.30 : 0.05) * Math.sin(Math.PI * ab))),
          polo: norma(mez(a.polo, b.polo, ab)),
          dedos: norma(add(mez(a.dedos, b.dedos, ab2), mul(q.dir(0, 0.2, 1), 1.1 * Math.sin(Math.PI * ab2)))),
          pulgar: norma(mez(a.pulgar, b.pulgar, ab2))
        });
      });
      u1 = u;
      q1 = q;
      return q;
    };
    mar(31.89, 35.05, 'suelta la cuerda', g, {
      figs: [{
        modelo: de({
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: function (t) {
          return t < 33.6 ? CONC(t) : FEL(t);
        },
        pose: pose
      }, {
        modelo: Object.assign({}, COM, {
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: SERIO,
        pose: function (u) {
          return C.enMoto(u, mo(u), {
            mira: -50 * suave(J - 0.7, J - 0.2, u)
          });
        }
      }],
      ras: S.ras(0.9),
      ro: {
        n: 170
      },
      sombraR: 6,
      obj: function (ob, u) {
        var q = pose(u);
        S.tabla(ob, u);
        G.motoAgua(ob, 'moto', mo(u), CB);
        G.cuerda(ob, 'cuerda', q.H, q.B, 0.12 + 0.8 * suave(0, 0.5, u - J), AM);
        barra(ob, q.H, q.eje);
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 200
        });
        C.rociaMoto(e, u, mo(u), 9, {
          n: 150
        });
        C.salpica(e, S.pose(u).loc(-0.4, 0.4, 0.2), u - J, {
          n: 30,
          v: 1.2,
          sem: 3,
          bruma: 0
        });
      },
      cam: con({
        o: S.o
      }, [-2.9, 0.75, 3.5], [-0.95, 0.10, 0], [-1.5, 0.55, 3.3], [-0.15, 0.10, 0], [50, 44], {
        r: [-4, 2]
      })
    });
  })();
  // solo, en la cima
  (function () {
    var g = ola({
        H: 25,
        xb: 17,
        v: 7,
        c: 9
      }),
      S = surf(35.05, g, function (u) {
        return {
          x: 0,
          s: lerp(3.2, 5.6, suave(0, 3.45, u)),
          cae: 0.42 + 0.1 * Math.sin(u * 1.6),
          echa: 6,
          agacha: 0.5,
          manos: man(0.04 * Math.sin(u * 4), 0)
        };
      }),
      mo = function (u) {
        return C.enAgua(g(u, 35.05 + u), -17 - 7 * u, -5 - 5 * u, -112, {
          pica: 5,
          salta: 0.4
        });
      };
    mar(35.05, 38.50, 'cien por ciento tu', g, {
      figs: [{
        modelo: TOR,
        cara: CONC,
        pose: S.pose
      }, {
        lejos: true,
        modelo: Object.assign({}, COM, {
          lejos: true
        }),
        cara: SERIO,
        pose: function (u) {
          return C.enMoto(u, mo(u));
        }
      }],
      ras: S.ras(1),
      ro: {
        n: 210
      },
      sombraR: 7,
      obj: function (ob, u) {
        S.tabla(ob, u);
        G.motoAgua(ob, 'moto', mo(u), CB);
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 130
        });
        C.rociaMoto(e, u, mo(u), 11, {
          n: 120
        });
      },
      cam: con(S, [-6.6, 3.6, 8.2], [-0.7, 0.9, -1.0], [-4.0, 1.0, 7.4], [0.2, 0.6, -0.4], [48, 44], {
        mano: 0.05,
        r: [6, -3]
      })
    });
  })();
  // mirar hacia abajo
  (function () {
    var g = ola({
        H: 25,
        xb: 15,
        v: 4,
        c: 10,
        malla: 1.5,
        grano: 0.45,
        base: 0.10
      }),
      S = surf(38.50, g, function (u) {
        return {
          x: 0,
          s: lerp(1.5, 2.0, suave(0.4, 2.8, u)),
          cae: 0.90,
          para: 0.62,
          echa: 2 * Math.sin(u * 3),
          agacha: 0.50,
          gc: 0,
          manos: man(0.10, 0.05)
        };
      }),
      mo = function (u) {
        return C.enAgua(g(u, 38.5 + u), -9 - 5 * u, 34 + 3 * u, -60, {
          pica: 5
        });
      };
    mar(38.50, 41.30, 'hacia abajo', g, {
      figs: [{
        modelo: TOR,
        cara: OH,
        pose: function (u) {
          var q = Object.assign({}, S.pose(u));
          q.cabeza = [q.cabeza[0] + 16, q.cabeza[1], q.cabeza[2]];
          return q;
        }
      }],
      ras: S.ras(1),
      ro: {
        n: 200
      },
      sombraR: 5,
      obj: function (ob, u) {
        S.tabla(ob, u);
        G.motoAgua(ob, 'moto', mo(u), CB);
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 130,
          alto: 0.6
        });
        C.rociaMoto(e, u, mo(u), 9, {
          n: 90
        });
      },
      cam: con(S, [1.55, 1.35, -0.75], [-0.75, -0.95, 1.7], [1.35, 1.95, -0.55], [-0.70, -1.25, 2.0], [64, 68], {
        r: [7, -4],
        mano: 0.04
      })
    });
  })();
  // la caida, desde abajo
  (function () {
    var g = ola({
        H: 26,
        xb: 14,
        v: 5,
        c: 12
      }),
      S = surf(41.30, g, function (u) {
        return {
          x: lerp(1.5, -0.6, u / 2.1),
          s: lerp(2.6, 14, Math.pow(suave(-0.3, 2.35, u), 1.25)),
          cae: 0.88,
          echa: 4,
          agacha: 0.62 + 0.1 * Math.sin(u * 3),
          manos: man(0.12 * Math.sin(u * 5), 0.08 * Math.sin(u * 4))
        };
      });
    mar(41.30, 43.43, 'la pared', g, {
      cara: FEL,
      pose: S.pose,
      ras: S.ras(1),
      ro: {
        n: 200
      },
      sombraR: 5,
      obj: function (ob, u) {
        S.tabla(ob, u);
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 260,
          alto: 1.1
        });
      },
      cam: function (q, t, u) {
        var c = S.o(u),
          h = C.mano(t, 0.06, 3);
        return {
          p: add([lerp(-3.4, -2.4, q), 1.7, lerp(27.5, 24.5, q)], h),
          m: add(c, [0.3, 0.7 - 0.6 * q, 0]),
          fov: lerp(24, 33, q),
          libre: true,
          ap: 0.003,
          rola: lerp(-4, 3, q)
        };
      }
    });
  })();

  /* ============================================================
     5 · ETAPA 3: EL RECORRIDO
     ============================================================ */
  (function () {
    var g = ola({
        H: 24,
        xb: 8.5,
        v: 13,
        c: 9
      }),
      S = surf(43.43, g, function (u) {
        return {
          x: 0,
          s: 9.0 - 0.9 * Math.sin(u * 1.5),
          cae: 0.24 + 0.18 * Math.cos(u * 1.5),
          echa: 10 + 7 * Math.sin(u * 1.5),
          agacha: 0.55 + 0.08 * Math.sin(u * 3),
          manos: man(0.05 * Math.sin(u * 3), 0.05)
        };
      });
    mar(43.43, 46.05, 'el recorrido', g, {
      cara: CONC,
      pose: S.pose,
      ras: S.ras(1),
      ro: {
        n: 230
      },
      sombraR: 5,
      obj: function (ob, u) {
        S.tabla(ob, u);
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 260,
          alto: 1.2
        });
      },
      cam: con(S, [-6.0, -1.5, 4.6], [1.5, 1.7, -0.5], [-5.2, -0.6, 5.8], [1.1, 1.2, -0.4], [62, 56], {
        mano: 0.05,
        r: [5, -2]
      })
    });
  })();
  // la linea de descenso, desde el aire
  (function () {
    var g = ola({
        H: 24,
        xb: 11,
        v: 11,
        c: 9
      }),
      li = function (x) {
        return 9.2 - 0.34 * x + 0.9 * Math.sin(x * 0.16);
      },
      S = surf(46.05, g, function (u) {
        return {
          x: 0,
          s: li(0),
          cae: 0.34,
          echa: 8 + 3 * Math.sin(u * 2),
          agacha: 0.55,
          manos: man(0.03 * Math.sin(u * 4), 0)
        };
      });
    mar(46.05, 49.02, 'la linea', g, {
      cara: CONC,
      pose: S.pose,
      ras: S.ras(1),
      ro: {
        n: 200
      },
      sombraR: 9,
      obj: function (ob, u) {
        S.tabla(ob, u);
        var O = C.olaDe(g(u, 0)),
          i,
          paso = 1.15,
          co = 11 * u % paso;
        for (i = -22; i < 10; i++) {
          var x = i * paso + co,
            a = suave(-22 * paso + 24 * suave(0, 0.8, u) * -1 + 1, -22 * paso + 24 * suave(0, 0.8, u) * -1 + 2, x),
            kk = suave(-25, -22, x) * (1 - suave(6, 8.5, x)) * suave(0.0, 0.5, u + (x + 25) * 0.0);
          if (Math.abs(x) < 1.1 || kk <= 0.02) continue;
          var p = O.p(x, li(x), 1),
            q = O.p(x - 0.4, li(x - 0.4), 1),
            n = O.n(x, li(x)),
            X = norma(sub(q, p)),
            Y = norma(sub(n, mul(X, ve.dot(n, X))));
          pon(ob, 'li' + i, function () {
            return C.juntar([P.caja(0.74, 0.05, 0.26, 0xFFC800, 0, [0, 0, 0])]);
          }, C.Me(add(p, mul(n, 0.22)), mul(X, kk), mul(Y, kk), mul(cruz(X, Y), kk)), {
            g: 'li',
            linea: 0.0012,
            sombra: false
          });
        }
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 140
        });
      },
      cam: cam4([-11, 31, 30], [-1.9, 9.6, 7.8], [-8, 27, 32], [-1.0, 9.6, 7.8], [29, 25], {
        mano: 0.05,
        r: [-9, -3]
      })
    });
  })();
  // el control, de cerca
  (function () {
    var g = ola({
        H: 23,
        xb: 7.0,
        v: 13,
        c: 9
      }),
      S = surf(49.02, g, function (u) {
        return {
          x: 0,
          s: 7.6 + 0.5 * Math.sin(u * 2.4),
          cae: 0.20 + 0.14 * Math.cos(u * 2.4),
          echa: 12 + 5 * Math.sin(u * 2.4),
          agacha: 0.80,
          manos: [[0.58, 0.30, 0.16], [-0.60, 0.24, 0.24]]
        };
      });
    mar(49.02, 50.58, 'el control', g, {
      cara: CONC,
      pose: S.pose,
      ras: S.ras(1),
      ro: {
        n: 200
      },
      sombraR: 3,
      obj: function (ob, u) {
        S.tabla(ob, u);
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 300,
          alto: 1.2
        });
      },
      cam: con(S, [-3.3, -0.10, 1.45], [0.50, 0.12, -0.05], [-2.7, 0.10, 2.1], [0.30, 0.05, 0], [52, 48], {
        mano: 0.035,
        r: [-9, -3]
      })
    });
  })();
  // y sale por el hombro de la ola
  (function () {
    var g = ola({
        H: 20,
        xb: 16,
        hombro: 46,
        base: 0.42,
        v: 7,
        c: 7
      }),
      S = surf(50.58, g, function (u) {
        var e = clamp(u / 1.71, 0, 1);
        return {
          x: -5 - 8.5 * e,
          s: lerp(7.5, -2.4, e),
          cae: lerp(-0.10, -0.36, suave(0, 0.6, e)) * (1 - 0.7 * suave(0.55, 1, e)),
          para: 0.5 + 0.5 * suave(0.2, 0.7, e),
          echa: -8 * Math.sin(Math.PI * e),
          agacha: lerp(0.62, 0.20, suave(0.4, 1, e)),
          manos: [[lerp(0.62, 0.42, suave(0.3, 0.95, e)), lerp(0.30, 0.98, suave(0.3, 0.95, e)), 0.14], [lerp(-0.62, -0.42, suave(0.3, 0.95, e)), lerp(0.40, 0.98, suave(0.3, 0.95, e)), 0.14]]
        };
      });
    mar(50.58, 52.29, 'sale por el hombro', g, {
      cara: FEL,
      pose: S.pose,
      ras: S.ras(1),
      ro: {
        n: 200
      },
      sombraR: 6,
      obj: function (ob, u) {
        S.tabla(ob, u);
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 240,
          alto: 1.3
        });
      },
      cam: function (q, t, u) {
        var c = S.o(u);
        return {
          p: add([lerp(-15.5, -17.5, q), lerp(9.6, 11.6, q), lerp(17, 13.5, q)], C.mano(t, 0.05, 3)),
          m: add(c, [1.2, 0.5, 0]),
          fov: 40,
          libre: true,
          ap: 0.003,
          rola: lerp(4, -3, q)
        };
      }
    });
  })();

  /* ============================================================
     6 · ETAPA 4: EL CAMBIO DE ROL
     ============================================================ */
  // la moto lo saca en la camilla, con la espuma atras
  (function () {
    var g = ola({
        H: 8.5,
        xb: -70,
        v: 0,
        c: 13,
        f: function (u) {
          return {
            zc: -12 + 0.8 * u,
            cx: 0
          };
        }
      }),
      M = function (u) {
        return C.enAgua(g(u, 52.29 + u), 0, 10, 0, {
          pica: 0.6 + 1.2 * Math.sin(u * 6),
          echa: 3 * Math.sin(u * 3),
          alza: 0.10 + 0.03 * Math.sin(u * 8),
          salta: 0.35,
          l: 2.2
        });
      };
    mar(52.29, 54.95, 'la camilla', g, {
      figs: [{
        modelo: de({
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: FEL,
        pose: function (u) {
          return C.enCamilla(u, M(u), {
            mira: -26
          });
        }
      }, {
        modelo: Object.assign({}, COM, {
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: CONC,
        pose: function (u) {
          return C.enMoto(u, M(u), {
            mira: -30 * suave(0.8, 1.2, u)
          });
        }
      }],
      ro: {
        n: 210,
        desde: 5.0,
        hasta: 7.2,
        golpe: 2.2,
        tam: 1.0
      },
      sombraR: 5,
      ras: function (u) {
        return [0, 10, 0, -1, 0.8];
      },
      obj: function (ob, u) {
        G.motoAgua(ob, 'moto', M(u), CB, {
          camilla: true
        });
      },
      polvo: function (e, u) {
        C.rociaMoto(e, u, M(u), 13, {
          chorro: 0
        });
        C.rociaOla(e, u, Object.assign({}, g(u, 0), {
          xb: -8
        }), {
          n: 150,
          desde: 0,
          hasta: 1.6,
          tam: 0.7,
          sem: 5
        });
      },
      cam: cam4([5.6, 1.9, 13.2], [0.2, 1.0, 8.0], [4.4, 2.2, 15.0], [0.1, 1.0, 8.4], [56, 50], {
        mano: 0.06,
        r: [-4, 3]
      })
    });
  })();
  // al volante de la moto, con el companero atras
  (function () {
    var g = ola(Object.assign({}, LL, {
        c: 5,
        H: 7,
        picada: 0.55,
        f: function (u) {
          return {
            zc: -48 + 2 * u
          };
        }
      })),
      M = function (u) {
        return C.enAgua(g(u, 54.95 + u), 0, 6, 0, {
          pica: 2 + Math.sin(u * 3),
          echa: 2 * Math.sin(u * 2),
          salta: 0.6
        });
      };
    mar(54.95, 57.35, 'te toca a ti', g, {
      figs: [{
        modelo: de({
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: function (t) {
          return k.boca(t, {
            cejas: 0.1,
            feliz: true
          });
        },
        pose: function (u) {
          return C.enMoto(u, M(u), {
            mira: 12 * Math.sin(u * 1.7)
          });
        }
      }, {
        modelo: Object.assign({}, COM),
        cara: BIEN,
        pose: function (u) {
          return C.enMoto(u + 1, M(u), {
            atras: true,
            mira: 16
          });
        }
      }],
      ro: null,
      sombraR: 3,
      ras: function () {
        return [0, 5.5 + 47, 0, -1, 0.6];
      },
      obj: function (ob, u) {
        G.motoAgua(ob, 'moto', M(u), CB);
        morro(ob, 70, -4, -40, 0);
      },
      polvo: function (e, u) {
        C.rociaMoto(e, u, M(u), 5, {
          n: 110,
          k: 0.7,
          chorro: 0
        });
      },
      cam: cam4([1.7, 1.55, 9.6], [0.05, 1.42, 5.6], [0.75, 1.62, 8.7], [0.0, 1.45, 5.6], [44, 42], {
        mano: 0.03,
        r: [-3, 1]
      })
    });
  })();
  // Tor maneja y el companero surfea
  (function () {
    var g = ola(Object.assign({}, LL, {
        f: function (u) {
          return {
            H: 13 + 2 * u,
            zc: -26 + 3 * u
          };
        }
      })),
      R = remolque(57.35, g, {
        l: 6.2,
        cs: T2
      });
    mar(57.35, 59.05, 'manejar la moto', g, {
      figs: [{
        modelo: de({
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: CONC,
        pose: function (u) {
          return C.enMoto(u, R.M(u), {
            mira: 8
          });
        }
      }, {
        modelo: Object.assign({}, COM, {
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: CONC,
        pose: R.pose
      }],
      ras: R.ras,
      ro: null,
      sombraR: 6,
      obj: R.obj,
      polvo: function (e, u) {
        R.agua(e, u);
      },
      cam: cam4([-3.4, 1.25, 20.0], [0.0, 1.75, 11], [-2.0, 1.5, 19.4], [0.0, 1.75, 11], [44, 42], {
        mano: 0.06,
        r: [-4, 2]
      })
    });
  })();
  (function () {
    var g = ola({
        H: 23,
        xb: 10,
        v: 10,
        c: 9
      }),
      S = surf(59.05, g, function (u) {
        return {
          x: 0.5 - 0.5 * u,
          s: lerp(6, 10, suave(0, 1.76, u)),
          cae: 0.5,
          echa: 7,
          agacha: 0.55,
          manos: man(0, 0)
        };
      }, T2),
      M = function (u) {
        return C.enAgua(g(u, 59.05 + u), -16.2 - 0.4 * u, 34.6, -118, {
          pica: 2,
          salta: 0.7,
          echa: 3 * Math.sin(u * 2)
        });
      };
    mar(59.05, 60.81, 'tu companero surfea', g, {
      figs: [{
        modelo: de({
          manoL: 'agarra',
          manoR: 'puno'
        }),
        cara: FEL,
        pose: function (u) {
          var q = C.enMoto(u, M(u), {
              mira: 74
            }),
            F = C.esqueleto(q),
            e = suave(0.15, 0.55, u);
          C.lleva(q, 'R', add(C.pegado(F, 'torax', [-0.34, lerp(1.62, 1.90, e) + 0.04 * Math.sin(u * 9), 0.16]), [0, 0, 0]), 1, {
            polo: F.torax.X.map(function (v) {
              return -v;
            }),
            dedos: F.torax.Y,
            pulgar: F.torax.Z
          });
          return q;
        }
      }, {
        modelo: COM,
        cara: CONC,
        pose: S.pose
      }],
      ras: S.ras(1),
      ro: {
        n: 200
      },
      sombraR: 9,
      obj: function (ob, u) {
        G.motoAgua(ob, 'moto', M(u), CB);
        S.tabla(ob, u);
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 150
        });
      },
      cam: cam4([-19.6, 1.35, 40.6], [-5.8, 4.6, 9], [-19.0, 1.45, 39.8], [-5.8, 4.9, 9], [50, 48], {
        mano: 0.04
      })
    });
  })();

  /* ============================================================
     7 · EL FORMATO: LOS JUECES Y LA CUENTA
     ============================================================ */
  var LJ = Object.assign({}, LUZ.nazare, {
    sol: [-0.42, 0.46, -0.62]
  });
  (function () {
    var SJ = null,
      gz = [[0.55, -9.35], [1.75, -9.3], [2.95, -9.35]],
      F0 = [null, null, null];
    enTecho(60.81, 62.92, 'los jueces', {
      zc: -160
    }, {
      luz: LJ,
      ro: null,
      sombraR: 3,
      figs: [{
        modelo: Object.assign({}, GENTE[1]),
        cara: SERIO,
        pose: function (u) {
          return C.otea(deTecho(u, [gz[1][0], 0, gz[1][1]], 176));
        }
      }, {
        modelo: GENTE[0],
        cara: BIEN,
        pose: function (u) {
          var p = deTecho(u + 1, [gz[0][0], 0, gz[0][1]], 184),
            s = C.sitio([gz[0][0], 0, gz[0][1]], 184);
          C.lleva(p, 'R', s.w(-0.24, 1.36 + 0.02 * Math.sin(u * 3), 0.52), 1, {
            polo: s.d(-0.8, -0.8, 0),
            dedos: s.d(0.05, 0.05, 1),
            pulgar: s.d(0.2, 1, 0)
          });
          return p;
        }
      }, {
        modelo: Object.assign({}, GENTE[1], {
          manoL: 'relajada',
          manoR: 'pulgar',
          pelo: 0x1E1A18,
          colores: Object.assign({}, GENTE[1].colores, {
            camiseta: 0xE07A2B
          })
        }),
        cara: BIEN,
        pose: function (u) {
          var p = deTecho(u + 2, [gz[2][0], 0, gz[2][1]], 180),
            s = C.sitio([gz[2][0], 0, gz[2][1]], 180);
          C.lleva(p, 'R', s.w(-0.24, 1.30 + 0.02 * Math.sin(u * 4), 0.36), 1, {
            polo: s.d(-0.8, -0.8, 0),
            dedos: s.d(1, 0.05, 0.12),
            pulgar: s.d(0, 1, 0.1)
          });
          return p;
        }
      }],
      obj: function (ob, u, t, F) {
        SJ = SJ || C.senal('nzJu', [['JUECES', 0.62, '#14110F', '', 0.53]], 2.1, 0.46, {
          fondo: '#FFC800',
          borde: '#14110F',
          y: 0,
          postes: 0
        });
        ob.push({
          id: 'juec',
          geo: SJ.geo,
          M: C.Mt([1.75, 0.60, -11.32], 180),
          cartel: SJ.cartel,
          cartelA: SJ.cartelA,
          linea: 0.0014
        });
        if (F && F[0]) G.binocular(ob, 'bino', C.binocularEn(F[0]));
      },
      cam: cam4([3.4, 1.75, -16.4], [1.42, 1.18, -9.3], [2.3, 1.80, -15.6], [1.55, 1.20, -9.3], [47, 45])
    });
  })();
  // el tablero: dos olas, la mejor por dos y el total
  var _c = {};
  function carta(ob, id, tx, w, h, M, fo, co) {
    var kk = tx + fo + w;
    var S = _c[kk] || (_c[kk] = C.senal('nzC' + kk, [[tx, 0.74, co || '#14110F', '', 0.54]], w, h, {
      fondo: fo || '#FFFFFF',
      borde: '#14110F',
      y: -h / 2,
      postes: 0
    }));
    ob.push({
      id: id,
      geo: S.geo,
      M: M,
      cartel: S.cartel,
      cartelA: S.cartelA,
      linea: 0.0014
    });
  }
  var PT = [1.75, 0, -4.8],
    STB = null;
  // voltea: una carta que aparece girando; a: 0..1
  function en(x, y, z, a, kk) {
    a = clamp(a, 0, 1);
    var s = Math.max(0.01, suave(0, 0.35, a)) * (1 + 0.18 * Math.sin(Math.PI * suave(0.3, 1, a))) * (kk || 1);
    return new T3.Matrix4().multiplyMatrices(C.Mr(add(PT, [x, y, z]), -110 * Math.pow(1 - suave(0, 1, a), 2), 0, 0), new T3.Matrix4().makeScale(s, s, s));
  }
  function tablero(ob, T, e) {
    STB = STB || C.senal('nzTb', [['TUS 2 MEJORES OLAS', 0.115, '#FFC800', '', 0.105]], 3.3, 2.62, {
      fondo: '#24262B',
      borde: '#FFC800',
      y: 2.02,
      r: 0.06
    });
    C.ponSenal(ob, 'tablero', STB, PT, 0);
    var f1 = 3.62,
      f2 = 2.92,
      f3 = 2.32,
      z = 0.05;
    if (T > e.o1) carta(ob, 'c-o1', 'OLA 1', 1.05, 0.50, en(-0.98, f1, z, (T - e.o1) / 0.45), '#FFFFFF');
    if (T > e.o2) carta(ob, 'c-o2', 'OLA 2', 1.05, 0.50, en(-0.98, f2, z, (T - e.o2) / 0.45), '#FFFFFF');
    if (T > e.n1) carta(ob, 'c-n1', '8', 0.52, 0.52, en(-0.06, f1, z, (T - e.n1) / 0.4), '#FFFFFF');
    if (T > e.n2) carta(ob, 'c-n2', '6', 0.52, 0.52, en(1.18, f2, z, (T - e.n2) / 0.4), '#FFFFFF');
    if (T > e.x2) carta(ob, 'c-x2', '×2', 0.62, 0.56, en(0.56, f1, z + 0.01, (T - e.x2) / 0.4, 1 + 0.10 * Math.max(0, Math.sin((T - e.x2) * 9)) * (1 - suave(0.4, 1.0, T - e.x2))), '#FFC800');
    if (T > e.r1) carta(ob, 'c-r1', '16', 0.62, 0.52, en(1.18, f1, z, (T - e.r1) / 0.4), '#FFC800');
    if (T > e.to) {
      carta(ob, 'c-to', 'TOTAL', 1.35, 0.50, en(-0.83, f3, z, (T - e.to) / 0.4), '#FFFFFF');
    }
    if (T > e.t2) carta(ob, 'c-t2', '22', 1.0, 0.62, en(1.00, f3, z + 0.02, (T - e.t2) / 0.45, 1 + 0.06 * Math.sin(T * 6)), '#16A06A', '#FFFFFF');
  }
  function cuenta(a, b, n, e, q) {
    enTecho(a, b, n, {
      zc: -110,
      f: function (u) {
        return {
          zc: -112 + 4 * u
        };
      }
    }, Object.assign({
      obj: function (ob, u, t) {
        tablero(ob, a + u, e);
      }
    }, q));
  }
  var NO = 999;
  cuenta(62.92, 64.68, 'dos olas', {
    o1: 63.05,
    o2: 63.55,
    n1: NO,
    n2: NO,
    x2: NO,
    r1: NO,
    to: NO,
    t2: NO
  }, {
    modelo: de({
      manoR: 'senala',
      manoL: 'relajada'
    }),
    cara: function (t) {
      return k.boca(t, {
        cejas: 0.1
      });
    },
    pose: function (u) {
      var p = deTecho(u, [2.35, 0, -2.9], 12),
        s = C.sitio([2.35, 0, -2.9], 12),
        e = suave(0, 0.35, u);
      C.lleva(p, 'R', s.w(-0.36, lerp(1.52, 1.72, e), 0.04), 1, {
        polo: s.d(-1, -0.5, 0),
        dedos: s.d(-0.35, 0.9, -0.2),
        pulgar: s.d(0.9, 0.4, 0)
      });
      p.cabeza[1] += 10 * Math.sin(u * 2);
      return p;
    },
    cam: cam4([1.95, 1.95, 3.3], [1.75, 2.10, -4.8], [1.85, 2.0, 2.9], [1.75, 2.14, -4.8], [49, 48])
  });
  cuenta(64.68, 67.05, 'vale el doble', {
    o1: 0,
    o2: 0,
    n1: NO,
    n2: NO,
    x2: 66.48,
    r1: NO,
    to: NO,
    t2: NO
  }, {
    modelo: de({
      manoR: 'relajada',
      manoL: 'relajada'
    }),
    figs: [],
    cam: cam4([1.95, 2.6, 1.2], [1.75, 3.02, -4.8], [2.45, 3.3, -0.9], [2.08, 3.30, -4.8], [48, 44], {
      r: [3, -1]
    })
  });
  // el ejemplo: una ola de 8 y otra de 6
  (function () {
    var g = ola({
        H: 26,
        xb: 9,
        v: 12,
        c: 10
      }),
      S = surf(67.05, g, function (u) {
        return {
          x: 0.6 - 0.4 * u,
          s: lerp(7, 10.5, suave(0, 1.9, u)),
          cae: 0.48,
          echa: 9,
          agacha: 0.6,
          manos: man(0.04 * Math.sin(u * 5), 0)
        };
      });
    mar(67.05, 68.98, 'ola de ocho', g, {
      cara: FEL,
      pose: S.pose,
      ras: S.ras(1),
      ro: {
        n: 220
      },
      sombraR: 5,
      obj: function (ob, u) {
        S.tabla(ob, u);
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 170
        });
      },
      cam: cam4([-13, 5.0, 28], [0.6, 11.0, 5], [-15, 6.0, 25], [0.4, 9.6, 6], [35, 32], {
        mano: 0.06,
        r: [-3, 2]
      })
    });
  })();
  (function () {
    var g = ola({
        H: 14,
        xb: 9,
        v: 9,
        c: 8,
        hombro: 50
      }),
      S = surf(68.98, g, function (u) {
        return {
          x: 0,
          s: lerp(5.4, 6.6, suave(0, 1.4, u)),
          cae: 0.34,
          echa: 8,
          agacha: 0.5,
          manos: man(0, 0.04 * Math.sin(u * 4))
        };
      });
    mar(68.98, 70.40, 'ola de seis', g, {
      luz: LUZ.nazareOro,
      cara: BIEN,
      pose: S.pose,
      ras: S.ras(1),
      ro: {
        n: 170
      },
      sombraR: 5,
      obj: function (ob, u) {
        S.tabla(ob, u);
      },
      polvo: function (e, u) {
        S.agua(e, u, {
          n: 170
        });
      },
      cam: cam4([-6, 2.6, 19.5], [1.0, 6.6, 3], [-8.4, 3.0, 18], [0.8, 6.3, 3], [44, 42], {
        mano: 0.05,
        r: [3, -2]
      })
    });
  })();
  cuenta(70.40, 73.92, 'suma veintidos', {
    o1: 0,
    o2: 0,
    n1: 0,
    n2: 71.72,
    x2: 0,
    r1: 70.98,
    to: 72.25,
    t2: 73.02
  }, {
    modelo: de({
      manoL: 'puno',
      manoR: 'puno'
    }),
    cara: function (t) {
      return t < 73.0 ? BIEN(t) : FEL(t);
    },
    pose: function (u) {
      var p = deTecho(u, [2.35, 0, -2.9], 8),
        e = suave(2.62, 2.95, u);
      p.o[1] += 0.10 * Math.max(0, Math.sin((u - 2.7) * 9)) * e * (1 - suave(3.1, 3.5, u));
      C.festeja(p, u, e, {
        vel: 8
      });
      p.cabeza[1] += -14 * (1 - e) * suave(0, 0.4, u);
      p.cabeza[0] -= 8 * (1 - e);
      return p;
    },
    polvo: function (e, u) {
      if (C.papelitos) C.papelitos(e, u - 2.66, [1.75, 0, -4.2], {
        n: 110,
        radio: 2.6,
        alto: 5
      });
    },
    cam: cam4([1.85, 2.0, 3.0], [1.75, 2.12, -4.8], [1.78, 2.05, 2.6], [1.75, 2.16, -4.8], [49, 48])
  });

  /* ============================================================
     8 · LA VERDAD Y LA PREGUNTA
     ============================================================ */
  enTecho(73.92, 76.75, 'esas olas gigantes', {
    H: 50,
    f: function (u) {
      return {
        zc: -98 + 9 * u
      };
    }
  }, {
    cara: function (t) {
      return t < 75.2 ? SERIO(t) : OH(t);
    },
    pose: function (u) {
      var p = deTecho(u, [1.9, 0, -4.6], 10),
        e = suave(0.55, 1.25, u);
      p.torax[1] += 24 * e;
      p.abdomen[1] += 14 * e;
      p.cabeza[1] += 58 * e;
      p.cabeza[0] -= 8 * e;
      return p;
    },
    cam: cam4([1.7, 1.35, 0.4], [1.55, 1.75, -5], [1.35, 1.15, 1.7], [1.45, 2.75, -6], [48, 58], {
      r: [2, -1]
    })
  });
  (function () {
    var J = 0.55;
    enTecho(76.75, 79.03, 'una completa locura', {
      H: 50,
      f: function (u) {
        return {
          zc: -58 + 9 * u,
          xb: 16
        };
      }
    }, {
      modelo: de({
        fino: true,
        manoR: 'senala'
      }),
      cara: FEL,
      pose: function (u) {
        return C.loco(deTecho(u, [1.32, 0, -3.6], 6), u, suave(0.25, 0.70, u), {
          lejos: 0.375
        });
      },
      polvo: function (e, u) {
        for (var i = 0; i < 620; i++) {
          var s = i * 3.7,
            te = u - J - 0.35 * azar(s + 9),
            vi = 2.3;
          if (te < 0) continue;
          var x = lerp(-9, 9, azar(s)),
            v = (11 + 13 * azar(s + 1)) * (1 - 0.35 * Math.abs(x) / 9),
            y = -6 + v * te - 4.0 * te * te;
          if (y < -7) continue;
          var br = i % 3;
          e(x + (azar(s + 2) - 0.5) * 5 * te, y, -13.5 - 2 * azar(s + 3) + (0.5 + 2.2 * azar(s + 4)) * te, br ? 0.7 + 1.9 * te * azar(s + 5) : 0.03 + 0.05 * azar(s + 5), i, 1, br ? 0 : 1, i * 1.3, 0.96, 0.985, 1, (br ? 0.62 : 0.95) * (1 - te / vi));
        }
      },
      cam: cam4([1.7, 1.35, 0.9], [0.8, 1.75, -5], [1.30, 1.50, -1.35], [1.10, 1.66, -5], [50, 46], {
        mano: 0.05,
        r: [-2, 2]
      })
    });
  })();
  function pregunta(a, b, n, q) {
    enTecho(a, b, n, {
      f: function (u) {
        return {
          zc: -92 + 5 * (u + (q.u0 || 0))
        };
      }
    }, {
      modelo: de({
        casco: false,
        gorra: true,
        fino: true
      }),
      cara: function (t) {
        return k.boca(t, q.cara || {
          cejas: 0.15
        });
      },
      pose: function (u) {
        var T = a + u,
          p = deTecho(T, [1.45, 0, -3.2], 8);
        return C.gesto(p, T, voz(T), q.g || 'explica', 8, {
          gira: -2
        });
      },
      cam: q.cam
    });
  }
  pregunta(79.03, 82.10, 'y tu', {
    cam: cam4([1.45, 1.42, -0.55], [1.36, 1.46, -3.4], [1.35, 1.50, -1.15], [1.38, 1.53, -3.4], [48, 45], {
      r: [-2, 1]
    })
  });
  pregunta(82.10, 83.47, 'te leo', {
    u0: 3.07,
    g: 'mano',
    cara: {
      cejas: 0.05,
      feliz: true
    },
    cam: cam4([1.75, 1.52, -1.35], [1.36, 1.56, -3.4], [1.65, 1.54, -1.62], [1.38, 1.58, -3.4], 43)
  });

  /* ---------------- los rotulos y el sonido ---------------- */
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Surfear en Nazaré (cine 3D)',
    etapasDe: 4,
    etapaPre: 'ETAPA ',
    paso: 'arena',
    accion: 1.96,
    escenas: [{
      nombre: 'gancho',
      dur: 4.91,
      vo: 'Si estás loco y algún día quieres surfear una ola gigante, mira este video.'
    }, {
      nombre: 'el evento',
      dur: 16.43,
      vo: 'En la playa norte, en Portugal, se disputa el Nazaré Big Wave Challenge. Es uno de los eventos más extremos y prestigiosos del surf mundial, diseñado específicamente para enfrentarse a las olas más grandes del planeta en un formato de un solo día.'
    }, {
      nombre: 'etapa 1',
      dur: 10.55,
      vo: 'Etapa 1. Remolque con moto. En la playa del norte en Portugal. Te subes a la tabla y tu compañero en moto acuática te remolca para alcanzar la velocidad de la ola.'
    }, {
      nombre: 'etapa 2',
      dur: 11.54,
      vo: 'Etapa dos. Suelta de cuerda y caída. Al soltar la cuerda ya dependes 100% de ti. Imagínate mirar hacia abajo y ver toda esa pared de agua por delante.'
    }, {
      nombre: 'etapa 3',
      dur: 8.86,
      vo: 'Etapa tres, recorrido en la ola. Sostienes la línea de descenso y el control durante el tramo activo antes de salir del recorrido.'
    }, {
      nombre: 'etapa 4',
      dur: 8.52,
      vo: 'Etapa 4. Cambio de rol. Terminas el recorrido y ahora te toca a ti manejar la moto acuática para que tu compañero pueda surfear.'
    }, {
      nombre: 'el formato',
      dur: 13.11,
      vo: 'En el formato Nazaré cuentan tus dos mejores olas. Pero la mejor ola vale el doble. Por ejemplo, con una ola de 8 puntos y otra de 6, el doble de 8 más 6 suma 22.'
    }, {
      nombre: 'la verdad',
      dur: 5.11,
      vo: 'Y te lo pones a pensar bien y ver esas olas gigantes. Es una completa locura.'
    }, {
      nombre: 'pregunta',
      dur: 4.44,
      vo: 'Y tú, ¿te animarías a surfear en olas gigantes? Te leo en los comentarios.'
    }],
    etapas: [[21.42, 23.72, 1, 'REMOLQUE CON MOTO', 56], [31.97, 34.95, 2, 'SUELTA Y CAÍDA', 60], [43.51, 45.95, 3, 'EL RECORRIDO', 62], [52.37, 54.85, 4, 'CAMBIO DE ROL', 60]],
    rotulos: [[0.05, 1.82, '¿ESTÁS *LOCO*?', 1.3], [1.98, 3.28, '*SURFEAR*', 1.4], [3.42, 4.86, 'UNA OLA *GIGANTE*', 1.05], [5.0, 8.3, 'PRAIA DO *NORTE*', 1.05], [11.35, 14.6, 'EL MÁS *EXTREMO*', 1.05], [15.0, 17.3, 'LAS MÁS *GRANDES*', 1.0], [19.15, 21.26, 'UN SOLO *DÍA*', 1.25], [23.9, 25.64, 'EN *PORTUGAL*', 1.2], [25.8, 27.42, 'A LA *TABLA*', 1.25], [27.6, 29.75, 'TE *REMOLCA*', 1.2], [29.95, 31.82, 'LA *VELOCIDAD* DE LA OLA', 0.9], [36.3, 38.42, '100 % *TÚ*', 1.4], [38.6, 41.2, 'MIRA *ABAJO*', 1.25], [41.4, 43.36, 'ESA *PARED* DE AGUA', 0.95], [46.15, 48.9, 'LA *LÍNEA*', 1.3], [49.1, 50.5, 'EL *CONTROL*', 1.2], [50.66, 52.22, 'Y *SALES*', 1.35], [56.0, 57.28, 'TE TOCA A *TI*', 1.15], [57.45, 60.74, 'TU COMPAÑERO *SURFEA*', 0.92], [67.15, 68.92, 'OLA 1: *8*', 1.45], [69.06, 70.34, 'OLA 2: *6*', 1.45], [74.1, 76.65, 'OLAS *GIGANTES*', 1.1], [76.9, 78.95, 'UNA *LOCURA*', 1.25], [79.15, 82.0, '¿TE *ANIMARÍAS*?', 1.1]],
    claves: {
      loco: 'rojo',
      surfear: 'amarillo',
      gigante: 'amarillo',
      portugal: 'amarillo',
      'nazaré': 'amarillo',
      extremos: 'rojo',
      prestigiosos: 'amarillo',
      grandes: 'amarillo',
      planeta: 'amarillo',
      solo: 'amarillo',
      'día': 'amarillo',
      remolque: 'amarillo',
      moto: 'amarillo',
      tabla: 'amarillo',
      velocidad: 'verde',
      suelta: 'amarillo',
      'caída': 'rojo',
      '100%': 'rojo',
      abajo: 'amarillo',
      pared: 'rojo',
      recorrido: 'amarillo',
      'línea': 'amarillo',
      control: 'verde',
      rol: 'amarillo',
      manejar: 'amarillo',
      mejores: 'verde',
      doble: 'amarillo',
      '22': 'verde',
      gigantes: 'amarillo',
      locura: 'rojo',
      'animarías': 'amarillo',
      comentarios: 'amarillo'
    },
    suena: [['whoosh', 0.02, 0.35], ['ola', 0.0, 0.8], ['agua', 0.3, 0.4], ['ola', 1.5, 0.6], ['whoosh', 1.86, 0.45], ['agua', 1.95, 0.5], ['whoosh', 3.30, 0.4], ['ola', 3.3, 0.9], ['whoosh', 4.86, 0.34], ['ola', 5.4, 0.55], ['viento', 5.0, 0.22], ['publico', 5.2, 0.4], ['whoosh', 8.38, 0.34], ['publico', 8.5, 0.6], ['ola', 8.9, 0.4], ['whoosh', 11.16, 0.36], ['viento', 11.3, 0.2], ['ola', 12.2, 0.35], ['whoosh', 14.68, 0.4], ['ola', 14.8, 0.7], ['pop', 16.0, 0.3], ['pop', 16.45, 0.3], ['pop', 16.9, 0.3], ['pop', 17.3, 0.3], ['ding', 18.27, 0.5], ['ola', 17.0, 0.5], ['whoosh', 19.01, 0.4], ['viento', 19.1, 0.25], ['ola', 19.6, 0.4], ['whoosh', 21.30, 0.42], ['kart', 21.35, 0.28], ['agua', 21.5, 0.45], ['kart', 22.6, 0.24], ['whoosh', 23.76, 0.36], ['kart', 23.9, 0.18], ['agua', 24.0, 0.35], ['whoosh', 25.68, 0.32], ['agua', 26.5, 0.55], ['click', 26.55, 0.5], ['whoosh', 27.46, 0.36], ['kart', 27.6, 0.24], ['agua', 27.8, 0.4], ['whoosh', 29.81, 0.4], ['acelera', 29.9, 0.22], ['ola', 30.2, 0.6], ['whoosh', 31.85, 0.42], ['agua', 32.0, 0.35], ['pop', 33.64, 0.5], ['whoosh', 33.68, 0.5], ['ola', 33.8, 0.5], ['whoosh', 35.01, 0.36], ['viento', 35.2, 0.3], ['ola', 36.0, 0.5], ['golpe', 38.1, 0.4], ['whoosh', 38.46, 0.4], ['viento', 38.6, 0.35], ['ola', 39.2, 0.5], ['whoosh', 41.26, 0.5], ['ola', 41.4, 0.8], ['agua', 41.9, 0.5], ['whoosh', 43.39, 0.42], ['ola', 43.5, 0.7], ['agua', 44.0, 0.45], ['whoosh', 46.01, 0.38], ['pop', 46.4, 0.35], ['ola', 46.6, 0.45], ['whoosh', 48.98, 0.4], ['agua', 49.1, 0.6], ['whoosh', 50.54, 0.42], ['agua', 50.9, 0.5], ['ola', 51.0, 0.5], ['whoosh', 52.25, 0.42], ['kart', 52.4, 0.26], ['ola', 52.6, 0.7], ['agua', 53.2, 0.4], ['whoosh', 54.91, 0.36], ['kart', 55.0, 0.16], ['agua', 55.4, 0.25], ['whoosh', 57.31, 0.38], ['acelera', 57.4, 0.22], ['agua', 57.7, 0.4], ['whoosh', 59.01, 0.38], ['ola', 59.1, 0.7], ['whoosh', 60.77, 0.34], ['viento', 60.9, 0.2], ['publico', 61.0, 0.3], ['whoosh', 62.88, 0.34], ['pop', 63.08, 0.5], ['pop', 63.58, 0.5], ['whoosh', 64.64, 0.32], ['golpe', 66.52, 0.7], ['ding', 66.60, 0.4], ['whoosh', 67.01, 0.42], ['ola', 67.1, 0.7], ['ding', 68.62, 0.4], ['whoosh', 68.94, 0.4], ['ola', 69.0, 0.45], ['whoosh', 70.36, 0.34], ['pop', 71.0, 0.55], ['pop', 71.75, 0.55], ['pop', 72.28, 0.4], ['ding', 73.05, 0.6], ['bien', 73.1, 0.35], ['whoosh', 73.88, 0.36], ['ola', 74.4, 0.6], ['viento', 74.0, 0.25], ['whoosh', 76.71, 0.4], ['ola', 77.2, 1.0], ['agua', 77.35, 0.8], ['whoosh', 78.99, 0.32], ['ola', 79.6, 0.25], ['viento', 79.2, 0.14], ['pop', 82.12, 0.3]]
  });
})(window);
