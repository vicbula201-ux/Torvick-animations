/* GENERADO por compilar.js desde sandboard-3d.jsx — no editar a mano. */
/* ============================================================
   SANDBOARDING EN HUACACHINA (diciembre de 2026) — id: sandboard-3d
   En el estilo cine y con la voz de Victor. El desierto, el oasis, la tabla y los modulos estan en cine-arena.jsx.
   Dato: la Copa del Mundo de Sandboard se corrio en Huacachina (Ica, Peru) en junio de 2017 (slipfacesandboards.com).
   Las cuatro modalidades son las que nombra Victor. Sin logos.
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
    DOS = [['L', 1], ['R', -1]],
    H = C.altoHuaca;
  var AM = 0xFFC800,
    NE = 0x24262B,
    RO = 0xE03A2F,
    AZ = 0x2B6FC4,
    VE = 0x16A06A,
    BL = 0xF4F1EA,
    NA = 0xE07A2B;
  var TS = {
    gorra: false,
    casco: 'cielo',
    gafas: 'frente',
    largos: true,
    botas: true,
    manoL: 'abierta',
    manoR: 'abierta',
    mochila: false,
    dorsal: false,
    polainas: false,
    colores: {
      camiseta: AM,
      manga: AM,
      ribete: NE,
      pantalon: 0x33363D,
      casco: NE,
      cascoRaya: AM,
      guantes: 0xF6F2EC,
      bota: NE
    }
  };
  function rival(c, cc) {
    return Object.assign({}, TS, {
      colores: {
        camiseta: c,
        manga: c,
        ribete: BL,
        pantalon: 0x4A4238,
        casco: cc || BL,
        cascoRaya: c,
        guantes: 0xC98A5E,
        bota: NE
      }
    });
  }
  var R1 = rival(AZ),
    R2 = rival(VE, NE),
    R3 = rival(NA, BL),
    TB = [AM, NE, RO],
    T1 = [AZ, NE, BL],
    T2 = [VE, NE, AM],
    T4 = [NA, NE, BL];
  var k = C.kit('sandboard-3d', TS),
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
    SERIO = function (t) {
      return {
        boca: 'seria',
        cejas: 0.45,
        parpado: C.parpado(t, 0.5)
      };
    },
    DURO = function (t) {
      return {
        boca: 'dientes',
        cejas: 0.8,
        parpado: 0.55
      };
    };

  /* ---------------- ayudas ---------------- */
  // sol bajo y de costado: las ondas de la arena tienen sombra, el cielo es azul de verdad y a Tor lo recorta la luz
  LUZ.arenaC = Object.assign({}, LUZ.huaca, {
    solC: 0xFFDDB2,
    solK: 2.40,
    amb: 0x6C9CE0,
    ambK: 0.46,
    hor: 0xEFC090,
    horK: 0.40,
    reb: 0xD08C54,
    rebK: 0.36,
    niebla: 0xF0CC9C,
    nieblaSol: 0xFFDCA0,
    dens: 0.0011,
    blando: 0.010,
    cielo: {
      alto: 0x1A62C4,
      medio: 0x5E9EDC,
      bajo: 0xF6D09A,
      halo: 0xFFDFA4,
      nubes: 0.20,
      nube: 0xFFFFFF,
      tam: 1.6
    }
  });
  // de donde viene el sol: a tantos grados de la camara, sin que la cuesta quede a oscuras
  function solDe(cam, z, l, al) {
    var n = norma([-(H(0.6, z) - H(-0.6, z)) / 1.2, 1, -(H(0, z + 0.6) - H(0, z - 0.6)) / 1.2]),
      r = null;
    [[l, al], [-l, al], [l, al + 10], [-l, al + 10], [l, al + 20], [-l, al + 20], [l, al + 32]].some(function (q) {
      r = C.solLado(cam, q[0], q[1]);
      return ve.dot(r, n) > 0.34;
    });
    return r;
  }
  function duna(a, b, n, z, q) {
    var lz = q.luz || LUZ.arenaC,
      ult = null,
      cv = C.conVida(q.cam, q.vida);
    if (q.lado !== false) lz = Object.assign({}, lz, {
      sol: solDe(q.cam, z, q.lado == null ? 52 : q.lado, q.alto == null ? 24 : q.alto)
    });
    plano(a, b, n, n, Object.assign({}, q, {
      luz: lz,
      cam: function (x, t, u, F, to) {
        ult = cv(x, t, u, F, to);
        return ult;
      },
      lugar: q.lugar || C.SITIO.huaca(z, q.L),
      sinSitio: true,
      sombraR: q.sombraR || 3.4,
      luces: q.luces || function (F) {
        return F[0] && q.filo !== 0 ? [C.contraluz(F[0], ult, {
          k: q.filo || 4.5,
          color: 0xFFC178,
          lado: q.filoL,
          alto: 1.2
        })] : [];
      },
      obj: function (ob, u, t, F, qq, ac) {
        if (q.oasis !== false) G.oasis(ob, q.oas);
        if (q.obj) q.obj(ob, u, t, F, qq, ac);
      }
    }));
  }
  // la misma accion desde varias camaras
  function cams(a, b, n, z, q, L) {
    C.camaras(function (x, y, m, o) {
      duna(x, y, m, z, o);
    }, a, b, n, q, L);
  }
  // quien baja: z0, v; fx(u) -> x; mas(u): lo demas
  function baja(z0, v, fx, mas, o) {
    return C.riel(o && o.al || H, function (u) {
      return Object.assign({
        x: fx ? fx(u) : 0,
        z: z0 + v * u,
        agacha: 0.45,
        manos: man(0.04 * Math.sin(u * 5), 0.04 * Math.sin(u * 4 + 1))
      }, mas ? mas(u) : null);
    }, o);
  }
  function mm(a, b, k) {
    return a.map(function (p, i) {
      return mez(p, b[i], k);
    });
  }
  function man(a, b, c) {
    return [[0.66, 0.34 + (a || 0), 0.18 + (c || 0)], [-0.66, 0.42 + (b || 0), 0.12]];
  }
  function con(S, pa, ma, pb, mb, f, o) {
    o = o || {};
    pb = pb || pa;
    mb = mb || ma;
    return function (q, t, u) {
      var e = lerp(q, suave(0, 1, q), 0.6),
        c = o.de ? o.de(u) : S.o(u);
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
        ap: 0.002
      }, o && o.r ? {
        rola: lerp(o.r[0], o.r[1], e)
      } : {});
    };
  }
  // camara quieta que sigue a quien baja
  function sigue(S, p, d, f, o) {
    o = o || {};
    return function (q, t, u) {
      return {
        p: add(p, C.mano(t, o.mano || 0.03, 3)),
        m: add(S.o(clamp(u, o.min == null ? -9 : o.min, o.max == null ? 99 : o.max)), d || [0, 0, 0]),
        fov: f.length ? lerp(f[0], f[1], q) : f,
        libre: true,
        ap: 0.003,
        rola: o.r ? lerp(o.r[0], o.r[1], q) : 0
      };
    };
  }
  // camara a ras de la arena, adelante de quien baja: [dx, dz, alto]
  function ras(S, a, m, b, n, f, o) {
    o = o || {};
    b = b || a;
    n = n || m;
    var al = o.al || H;
    return function (q, t, u) {
      var e = lerp(q, suave(0, 1, q), 0.6),
        c = S.o(u),
        d = mez(a, b, e),
        x = c[0] + d[0],
        z = c[2] + d[1],
        y = al(x, z);
      for (var i = 1; i < 4; i++) y = Math.max(y, al(lerp(x, c[0], i * 0.2), lerp(z, c[2], i * 0.2)) - i * 0.12);
      return {
        p: add([x, y + d[2], z], C.mano(t, o.mano || 0.025, 3)),
        m: add(c, mez(m, n, e)),
        fov: f.length ? lerp(f[0], f[1], e) : f,
        libre: true,
        ap: o.ap || 0.003,
        rola: o.r ? lerp(o.r[0], o.r[1], e) : 0
      };
    };
  }
  function sue(x, z, y) {
    return [x, H(x, z) + (y || 0), z];
  }
  // la base de un modulo apoyado en la cuesta: X a lo ancho, Y afuera de la arena, Z cuesta abajo
  function cuesta(al, x, z) {
    var e = 0.6,
      n = norma([-(al(x + e, z) - al(x - e, z)) / (2 * e), 1, -(al(x, z + e) - al(x, z - e)) / (2 * e)]),
      Zz = norma(sub([0, 0, 1], mul(n, n[2]))),
      X = norma(cruz(n, Zz));
    return {
      n: n,
      Z: Zz,
      X: X,
      o: [x, al(x, z), z],
      M: C.Me([x, al(x, z), z], X, n, Zz),
      cos: Zz[2]
    };
  }
  function gente(ob, id, L, ry) {
    pon(ob, id, function () {
      return C.publico(L.map(function (p, i) {
        return [p[0], p[1], ry + 40 * (azar(i * 3.3) - 0.5), i];
      }), H, {
        sem: 13
      });
    }, null, L0);
  }
  function lados(z0, z1, x0, x1, n) {
    var L = [],
      i;
    for (i = 0; i < n; i++) L.push([(i % 2 ? 1 : -1) * lerp(x0, x1, Math.pow(azar(i * 2.7), 1.4)), lerp(z0, z1, azar(i * 4.9))]);
    return L;
  }

  /* ============================================================
     1 · EL GANCHO
     ============================================================ */
  var ZA = C.filoHuaca(0) + 0.1,
    TA = sue(0, ZA),
    LV = {
      largo: [-14, 175],
      ancho: [-44, 44],
      paso: 0.8
    };
  // la vuelta atras en el aire: k, cuanto dura
  function vuelta(d) {
    return C.riel(H, function (u) {
      var e = clamp(u / d, 0, 1);
      return {
        x: 0,
        z: -140 + 4.2 * u,
        y: 62 + 1.0 * u - 1.0 * u * u,
        aire: 1,
        cab: 372 * suave(-0.12, 1.10, e) - 6,
        agacha: 1.75,
        manos: [[lerp(0.52, 0.60, e), 0.62, 0.02], [-0.06, -0.40, 0.20]],
        gc: -10
      };
    }, {
      canto: 0
    });
  }
  function arenaVuela(R) {
    return function (e, u) {
      for (var i = 0; i < 130; i++) {
        var s = i * 3.3,
          c = R.o(u),
          a = azar(s) * 6.283,
          r = 0.4 + 1.5 * azar(s + 1);
        e(c[0] + Math.cos(a) * r, c[1] - 1.2 + 2.2 * azar(s + 2) - 0.6 * u, c[2] - 0.4 - 2.2 * azar(s + 3) + Math.sin(a) * 0.4, 0.004 + 0.008 * azar(s + 4), 0, 1.3, 1, 0, 0.8, 0.52, 0.27, 0.9);
      }
    };
  }
  // 1a: le pasa volando por encima al que mira
  (function () {
    var Y = H(0, -213) + 0.02,
      S1 = C.lento(0, 0.10, 0.34, 0.34, 0.30),
      R = baja(-213 + 1.5, 9.4, function (u) {
        return -0.4 + 0.3 * u;
      }, function (u) {
        var w = u + 0.16;
        return Object.assign({
          gira: lerp(26, -30, suave(0, 1.5, w)),
          agacha: lerp(0.35, 0.95, suave(0, 0.5, w)),
          manos: man(0.25 * suave(0, 0.4, w), 0.35 * suave(0, 0.4, w)),
          viento: 1
        }, w > 0 ? {
          y: Y + 3.0 * w - 4.1 * w * w,
          aire: suave(0, 0.18, w)
        } : {});
      }, {
        desde: -1
      });
    duna(0, 0.78, 'loco', -206, {
      oasis: false,
      tau: S1.tau,
      lado: -62,
      cara: FEL,
      pose: R.pose,
      obj: function (ob, u) {
        R.tabla(ob, u);
      },
      polvo: function (e, u) {
        C.golpeArena(e, sue(-0.5, -212.7, 0.05), u + 0.18, {
          n: 620,
          nubes: 46,
          v: 4.6,
          dir: [0.05, 0.35, 0.85],
          vida: 1.5,
          tam: 1.7
        });
        arenaVuela(R)(e, u);
      },
      cam: sigue(R, sue(-1.5, -205.6, 0.45), [0, -0.05, 0], [58, 64], {
        mano: 0.05,
        r: [-12, 5]
      })
    });
  })();
  // 1b: la cara, en plena curva   1c: la tabla abre la arena pegada al lente
  (function () {
    var RR = baja(-188, 12.5, function (u) {
      return 1.15 * Math.sin(u * 2.3 - 0.5);
    }, function (u) {
      return {
        agacha: 0.66 + 0.10 * Math.sin(u * 4.6),
        manos: man(-0.18, 0.12)
      };
    });
    cams(0.78, 2.14, 'algun dia', -180, {
      oasis: false,
      desde: 0.25,
      L: {
        largo: [-22, 26]
      },
      cara: CONC,
      pose: RR.pose,
      obj: function (ob, u) {
        RR.tabla(ob, u);
        RR.surco(ob, u);
      },
      polvo: function (e, u) {
        RR.polvo(e, u, {
          n: 460,
          ritmo: 700,
          alto: 1.3,
          tam: 1.3
        });
      },
      cam: ras(RR, [-0.95, 2.3, 0.95], [-0.05, 0.16, 0.05], [-0.75, 2.05, 0.95], [-0.30, 0.20, 0.05], [52, 49], {
        r: [-9, 2]
      })
    }, [[1.50, con(RR, [-2.9, -0.55, 0.9], [0.1, -0.30, 0.1], [-2.3, -0.60, 1.5], [0.05, -0.22, 0.1], [56, 50], {
      r: [9, -5],
      mano: 0.03
    }), {
      lado: -56
    }]]);
  })();
  // 1d: la vuelta atras, a contraluz y en camara lenta
  (function () {
    var R = vuelta(1.75),
      S1 = C.lento(2.14, 0.42, 0.56, 0.40, 0.35);
    duna(2.14, 2.86, 'sandboarding', -120, {
      oasis: false,
      tau: S1.tau,
      L: {
        largo: [-40, 60],
        ancho: [-60, 60],
        paso: 1.1
      },
      cara: FEL,
      modelo: de({
        manoR: 'agarra'
      }),
      pose: R.pose,
      obj: function (ob, u) {
        R.tabla(ob, u);
      },
      polvo: arenaVuela(R),
      lado: 112,
      alto: 30,
      filo: 4,
      cam: con(R, [-3.0, -1.35, 2.1], [0, 0.0, -0.25], [-2.6, -1.05, 2.2], [0, 0.05, -0.15], [54, 50], {
        r: [-14, 6],
        mano: 0.02
      })
    });
  })();
  // 1e: las dunas enteras, con el oasis abajo   1f: desde arriba, la sombra larga y el rastro
  (function () {
    var R = baja(-199, 11, function (u) {
      return 1.6 * Math.sin(u * 2.0 + 0.4);
    }, function (u) {
      return {
        agacha: 0.5,
        manos: man(0.1, 0.1)
      };
    });
    cams(2.86, 4.15, 'las dunas de peru', -188, {
      L: {
        largo: [-22, 165],
        ancho: [-40, 40],
        paso: 0.8
      },
      cara: FEL,
      pose: R.pose,
      obj: function (ob, u) {
        R.tabla(ob, u);
        R.surco(ob, u);
        G.rodadas(ob, 'ro1', 24, -205, -80, H);
      },
      polvo: function (e, u) {
        R.polvo(e, u, {
          n: 320,
          vida: 0.42,
          alto: 1.2
        });
      },
      cam: con(R, [2.2, 2.6, -3.6], [-1.9, -2.0, 5], [1.6, 3.3, -4.2], [-1.2, -2.3, 6], [60, 57], {
        r: [-7, 2]
      })
    }, [[3.66, con(R, [0.4, 8.6, -0.6], [0.3, 0, 1.4], [-0.3, 7.4, 0.2], [0.2, 0, 1.6], [50, 46], {
      r: [18, 4]
    }), {
      alto: 22
    }]]);
  })();
  // 1g: clava la tabla y le señala al que mira
  duna(4.15, 5.27, 'mira este video', -211, {
    L: LV,
    modelo: de({
      fino: true,
      manoL: 'puno',
      manoR: 'senala'
    }),
    cara: function (t) {
      return {
        boca: 'sonrisa',
        cejas: 0.3,
        parpado: 0
      };
    },
    lado: 50,
    alto: 28,
    pose: function (u) {
      var p = C.parado(u, {
          p: TA,
          rumbo: 178,
          ancho: 0.20,
          suelo: H
        }),
        x = suave(-0.05, 0.22, u),
        e = x + 0.08 * Math.sin(Math.PI * suave(0.0, 0.42, u));
      p.torax[0] += 6;
      p.torax[1] += 10 * e;
      p.cabeza[1] -= 10 * e;
      p.cabeza[0] -= 5;
      return C.senalaCamara(p, e, add(TA, [-0.32, 1.42, -1.9]), {
        largo: 0.50
      });
    },
    obj: function (ob, u) {
      var s = C.sitio(TA, 178),
        q = s.w(0.66, 0, -0.05);
      q[1] = H(q[0], q[2]) + 0.60;
      G.tablaCielo(ob, 'tabla', C.Me(q, norma([0.10, 1, 0.06]), s.d(0.2, 0, 1), s.d(1, 0.1, -0.2)), TB);
    },
    polvo: function (e, u) {
      C.golpeArena(e, add(TA, [0, 0.02, -0.5]), u + 0.10, {
        n: 260,
        nubes: 8,
        v: 2.6,
        tam: 0.55,
        dir: [0.9, 0.3, 0.2]
      });
      C.brisa(e, u, [0, -212], H, {
        n: 34,
        radio: 7,
        dir: [0.8, 0.6],
        vel: 4,
        alfa: 0.10
      });
    },
    cam: cam4(add(TA, [-0.62, 0.95, -2.9]), add(TA, [0.0, 1.20, 0]), add(TA, [-0.34, 1.32, -2.05]), add(TA, [0.02, 1.36, 0]), [56, 50], {
      r: [-7, 1]
    })
  });

  /* ============================================================
     2 · EL MUNDIAL
     ============================================================ */
  var LAGO = {
    x: 0,
    largo: [-76, 76],
    ancho: [-84, 84],
    paso: 1.0
  };
  (function () {
    var zf = C.filoHuaca(4) + 0.12,
      O = sue(4, zf);
    cams(5.27, 7.55, 'huacachina', -206, {
      L: {
        x: 4,
        largo: [-16, 180],
        ancho: [-46, 46],
        paso: 0.8
      },
      sombraR: 5,
      desde: 0.4,
      modelo: de({
        manoL: 'relajada',
        manoR: 'relajada'
      }),
      cara: BIEN,
      pose: function (u) {
        var p = C.parado(u, {
          p: O,
          rumbo: 4,
          ancho: 0.17,
          suelo: function () {
            return O[1];
          }
        });
        p.cabeza[1] += 14 * Math.sin(u * 1.1 - 0.9);
        return p;
      },
      obj: function (ob) {
        var q = sue(4.80, zf + 0.1, 0.62);
        G.tablaCielo(ob, 'tabla', C.Me(q, norma([0.12, 1, 0.05]), [0, -0.05, 1], [1, -0.12, 0]), TB);
        G.rodadas(ob, 'ro2', 26, -204, -84, H);
        G.rodadas(ob, 'ro3', -17, -206, -90, H);
      },
      polvo: function (e, u) {
        C.brisa(e, u, [4, zf], H, {
          n: 34,
          radio: 8,
          dir: [0.9, 0.3],
          vel: 4,
          alfa: 0.10
        });
      },
      cam: cam4(add(O, [-0.80, 1.15, -2.8]), add(O, [0.2, 0.75, 4]), add(O, [-0.8, 2.7, -4.0]), add(O, [0.25, -0.6, 6]), [60, 56], {
        mano: 0.03,
        r: [-7, 1]
      })
    }, [[6.50, cam4(sue(2.55, zf + 2.9, 0.42), add(O, [0.15, 1.15, 0]), sue(2.95, zf + 2.3, 0.62), add(O, [0.12, 1.30, 0]), [54, 48], {
      r: [6, -1]
    }), {
      lado: -52
    }]]);
  })();
  // el arco del mundial, con los que compiten
  (function () {
    var xs = [[-0.85, TOR, TB], [0.85, R1, T1], [-2.55, R2, T2], [2.55, R3, T4]],
      ZF = -65.4;
    cams(7.55, 10.35, 'un mundial', -62, {
      lado: 48,
      alto: 34,
      oasis: false,
      L: {
        largo: [-14, 16],
        paso: 0.5
      },
      sombraR: 6,
      figs: xs.map(function (q, i) {
        return {
          modelo: Object.assign({}, q[1], {
            manoL: 'puno',
            manoR: 'abierta'
          }),
          cara: i ? BIEN : FEL,
          pose: function (u) {
            var p = C.parado(u + i * 1.7, {
                p: sue(q[0], ZF),
                rumbo: 0,
                ancho: 0.15,
                suelo: H
              }),
              e = suave(0.45 + i * 0.12, 0.95 + i * 0.12, u),
              y = H(q[0], ZF),
              a = [q[0] + 0.40, y + 1.05, ZF + 0.12],
              b = [q[0] + 0.30, y + 1.86 + 0.05 * Math.sin(u * 8 + i), ZF + 0.10];
            C.lleva(p, 'L', mez(a, b, e), 1, {
              polo: [1, -0.4, -0.2],
              dedos: norma([lerp(0.5, 0, e), lerp(-0.6, 1, e), 0.2]),
              pulgar: [-0.6, 0, 1]
            });
            C.lleva(p, 'R', [q[0] - 0.36, y + 1.18, ZF + 0.16], 1, {
              polo: [-1, -0.7, 0],
              dedos: norma([-0.55, 0.75, 0.15]),
              pulgar: norma([0.3, 0.4, 0.9])
            });
            p.cabeza[1] += i ? 0 : 8 * Math.sin(u * 2);
            return p;
          }
        };
      }),
      obj: function (ob, u, t) {
        xs.forEach(function (q, i) {
          G.tablaCielo(ob, 'tab' + i, C.Me([q[0] - 0.52, H(q[0], ZF) + 0.76, ZF + 0.14], [0, 1, 0], [0, 0, 1], [1, 0, 0]), q[2]);
        });
        G.arcoInfla(ob, 'arco', sue(0, -69.5), 0, 'MUNDIAL DE SANDBOARD|HUACACHINA · PERÚ', {
          w: 7.6,
          h: 5.9,
          r: 0.50,
          cw: 6.0,
          ch: 1.35
        });
        gente(ob, 'pu1', lados(-71, -60, 5.0, 11, 46), 0);
        [-5.2, 5.2].forEach(function (x, i) {
          C.flamea(ob, 'ba' + i, t, {
            p: sue(x, -67.5),
            alto: 5.0,
            w: 2.2,
            h: 1.5,
            franjas: [[1, [RO]], [1, [BL]], [1, [RO]]].map(function (f) {
              return [f[0], f[1][0]];
            }),
            dir: [0.9, 0.44],
            r: 0.05
          });
        });
      },
      polvo: function (e, u) {
        C.papelitos(e, u - 0.5, sue(0, -66.2), {
          n: 200,
          radio: 5,
          alto: 6
        });
      },
      cam: cam4([3.4, 1.7, -53.4], [0, 3.8, -67], [1.2, 1.8, -56.0], [0, 3.8, -67], [54, 52], {
        mano: 0.03,
        r: [-5, 0]
      })
    }, [[8.67, cam4(sue(-2.3, -62.3, 0.95), sue(-0.45, -65.4, 1.35), sue(-1.5, -62.7, 1.25), sue(-0.55, -65.4, 1.50), [52, 46], {
      r: [5, -1]
    }), {
      lado: -50
    }], [9.55, cam4(sue(1.9, -61.6, 0.35), sue(0.1, -66.4, 2.5), sue(0.9, -61.2, 0.40), sue(0.05, -66.4, 2.7), [66, 62], {
      r: [-10, 2]
    }), {}]]);
  })();
  // las cuatro modalidades
  (function () {
    var S = null,
      NM = [['ESLALON', '#FFC800'], ['BOARDERCROSS', '#FFFFFF'], ['SLOPESTYLE', '#FFC800'], ['BIG JUMP', '#FFFFFF']],
      ZP = -64.4,
      PX = 0.1;
    cams(10.35, 12.75, 'cuatro modalidades', -62, {
      alto: 34,
      oasis: false,
      L: {
        largo: [-14, 16],
        paso: 0.5
      },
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
        var o0 = sue(0.62, -62.6),
          p = C.parado(u, {
            p: o0,
            rumbo: 6,
            ancho: 0.15,
            suelo: H
          }),
          s = C.sitio(o0, 6),
          e = suave(0, 0.3, u);
        C.lleva(p, 'R', s.w(-0.34, lerp(1.5, 1.74, e) + 0.02 * Math.sin(u * 6), 0.06), 1, {
          polo: s.d(-1, -0.5, 0),
          dedos: s.d(-0.30, 0.92, -0.2),
          pulgar: s.d(0.9, 0.4, 0)
        });
        p.cabeza[1] += 8 * Math.sin(u * 2.3);
        return p;
      },
      obj: function (ob, u, t) {
        S = S || NM.map(function (q, i) {
          return C.senal('sbM' + i, [[i + 1 + '  ' + q[0], 0.56, '#14110F', '', 0.54]], 3.0, 0.60, {
            fondo: q[1],
            borde: '#14110F',
            y: -0.30,
            postes: 0
          });
        });
        pon(ob, 'poste', function () {
          return C.juntar([P.cil(0.075, 0.085, 5.2, 0x8C5A2E, 0, [0, 2.4, 0], null, 14), P.bola(0.12, 0xFFC800, 12, [0, 5.05, 0])]);
        }, C.Mt(sue(PX, ZP - 0.12), 0), {
          linea: 0.0013
        });
        S.forEach(function (s, i) {
          var w = (u - 0.12 - i * 0.34) / 0.34,
            a = clamp(w, 0, 1);
          if (w <= 0) return;
          ob.push({
            id: 'md' + i,
            geo: s.geo,
            M: new T3.Matrix4().multiplyMatrices(C.Mr(sue(PX, ZP, 4.55 - i * 0.72), 0, (i % 2 ? 5 : -5) + 80 * Math.pow(1 - a, 2), i % 2 ? -2 : 2), new T3.Matrix4().makeScale(0.05 + 0.95 * suave(0, 0.8, a) + 0.10 * Math.sin(Math.PI * a), 1, 1)),
            cartel: s.cartel,
            cartelA: s.cartelA,
            linea: 0.0014
          });
        });
        gente(ob, 'pu1', lados(-71, -60, 5.0, 11, 46), 0);
      },
      cam: cam4([-1.5, 1.35, -58.9], [0.42, 3.30, -64.2], [-0.9, 1.45, -58.7], [0.38, 3.25, -64.2], [62, 58], {
        r: [-7, -1]
      })
    }, [[11.47, cam4([1.5, 1.9, -57.0], [0.2, 3.60, -64], [0.6, 2.1, -57.6], [0.18, 3.50, -64], [54, 52], {
      r: [4, 0]
    }), {
      lado: -50
    }]]);
  })();
  // por el paseo, junto al agua
  (function () {
    var ZW = -32.2,
      A = C.actor(C.CAMINA, {
        v: 1.35,
        f: 0.92,
        suelo: function () {
          return 0.64;
        },
        ruta: function (s) {
          return [-5 + s, ZW];
        }
      });
    cams(12.75, 14.93, 'junto al oasis', -28, {
      lado: false,
      L: {
        largo: [-14, 40],
        ancho: [-30, 30],
        paso: 0.6
      },
      luz: Object.assign({}, LUZ.huaca, {
        sol: [-0.45, 0.50, -0.74]
      }),
      modelo: de({
        manoL: 'agarra',
        manoR: 'relajada'
      }),
      cara: BIEN,
      pose: function (u) {
        var p = C.locomocion(u + 3, A),
          o = p.o;
        p = Object.assign({}, p);
        C.lleva(p, 'L', [o[0] + 0.03, o[1] + 0.02, o[2] - 0.31], 1, {
          polo: [-0.6, -0.3, -1],
          dedos: norma([0.1, 0.55, 0.8]),
          pulgar: [1, 0.1, 0]
        });
        p.cabeza = [p.cabeza[0], p.cabeza[1] + 22, p.cabeza[2]];
        return p;
      },
      obj: function (ob, u, t, F) {
        var o = F[0].pelvis.o;
        G.tablaCielo(ob, 'tabla', C.Me([o[0] + 0.05, o[1] + 0.16, o[2] - 0.285], [1, 0.05, 0], [0, 0, -1], [0, 1, 0]), TB);
      },
      cam: function (q, t, u) {
        var x = -5 + 1.35 * (u + 3);
        return {
          p: add([x + lerp(3.6, 2.7, q), lerp(1.15, 1.45, q), lerp(-35.6, -34.9, q)], C.mano(t, 0.02, 3)),
          m: [x - 0.25, lerp(1.75, 1.85, q), -31.6],
          fov: lerp(52, 48, q),
          libre: true,
          ap: 0.003,
          rola: lerp(5, -1, q)
        };
      }
    }, [[13.69, function (q, t, u) {
      var x = -5 + 1.35 * (u + 3);
      return {
        p: add([x + lerp(2.3, 1.75, q), lerp(1.55, 1.95, q), lerp(-33.5, -33.2, q)], C.mano(t, 0.02, 3)),
        m: [x + 0.02, lerp(1.95, 2.08, q), -32.25],
        fov: lerp(50, 46, q),
        libre: true,
        ap: 0.004,
        rola: lerp(-5, 1, q)
      };
    }, {}]]);
  })();

  /* ============================================================
     3 · ETAPA 1: EL ESLALON PARALELO
     ============================================================ */
  var CA = 3.2,
    zig = function (z) {
      return 1.7 * Math.cos(Math.PI * (z + 184) / 15);
    };
  function corredorEs(z0, v, lane, o) {
    return baja(z0, v, function (u) {
      return lane + zig(z0 + v * u);
    }, function (u) {
      return Object.assign({
        agacha: 0.62,
        manos: man(-0.05 + 0.08 * Math.sin(u * 5), 0.05)
      }, o && o.mas ? o.mas(u) : null);
    }, Object.assign({
      canto: 0.55
    }, o));
  }
  function puertas(ob, golpe) {
    for (var i = 0; i < 7; i++) {
      var z = -184 + 15 * i,
        s = i % 2 ? -1 : 1;
      [[-CA, RO], [CA, AZ]].forEach(function (c, j) {
        G.puertaEsl(ob, 'pt' + i + j, sue(c[0] + s * 0.05, z), s > 0 ? 0 : 180, c[1], golpe && golpe[0] === i && !j ? (s > 0 ? 1 : -1) * golpe[1] : 0);
      });
    }
  }
  // la salida
  (function () {
    var J = 1.22,
      f = function (x) {
        return function () {
          return x;
        };
      },
      ar = function (u, d) {
        var w = Math.max(0, u - J - d);
        return -207.5 + 2.7 * w * w / (1 + 0.15 * w);
      };
    var A = C.riel(H, function (u) {
        var w = u - J;
        return {
          x: -1.25,
          z: ar(u, 0),
          agacha: lerp(0.55, 0.75, suave(-0.5, -0.1, w)) - 0.25 * suave(0.2, 0.7, w),
          manos: man(-0.2 + 0.3 * suave(0, 0.5, w), -0.1 + 0.3 * suave(0, 0.4, w)),
          viento: 0.3 + 0.6 * suave(0, 0.5, w)
        };
      }),
      B = C.riel(H, function (u) {
        var w = u - J;
        return {
          x: 1.25,
          z: ar(u, 0.06),
          agacha: lerp(0.5, 0.75, suave(-0.6, -0.1, w)) - 0.25 * suave(0.2, 0.7, w),
          manos: man(-0.1 + 0.2 * suave(0, 0.5, w), -0.1 + 0.3 * suave(0, 0.4, w)),
          viento: 0.3 + 0.6 * suave(0, 0.5, w)
        };
      }, {
        f: 2
      });
    cams(14.93, 17.60, 'la salida', -202, {
      oasis: false,
      L: {
        largo: [-16, 14],
        paso: 0.36
      },
      sombraR: 5,
      figs: [{
        modelo: TOR,
        cara: CONC,
        pose: A.pose
      }, {
        modelo: R1,
        cara: CONC,
        pose: B.pose
      }],
      obj: function (ob, u) {
        A.tabla(ob, u);
        B.tabla(ob, u, 'tb', T1);
        A.surco(ob, u, 'sa');
        B.surco(ob, u, 'sb');
        G.arcoInfla(ob, 'salida', sue(0, -209.6), 0, 'SALIDA', {
          w: 6.6,
          h: 4.3,
          r: 0.42,
          cw: 3.4,
          ch: 0.9,
          color: RO,
          fondo: '#E03A2F',
          tinta: '#FFFFFF'
        });
        [-1.25, 1.25].forEach(function (x, i) {
          var v = 88 * suave(0, 0.16, u - J);
          [-1, 1].forEach(function (s) {
            pon(ob, 'tr' + i + s, function () {
              return C.juntar([P.cil(0.03, 0.03, 0.95, i ? AZ : RO, 12, [0, 0.45, 0], null, 10), P.caja(0.62, 0.10, 0.03, i ? AZ : RO, 12, [0, 0.78, 0])]);
            }, new T3.Matrix4().multiplyMatrices(C.Mt(sue(x + s * 0.72, -206.5), 0), new T3.Matrix4().makeRotationY(s * v * 0.0175 + (s > 0 ? Math.PI : 0))), {
              linea: 0.0012
            });
          });
        });
        gente(ob, 'pu2', lados(-212.6, -207, 4.6, 9, 26), 0);
      },
      polvo: function (e, u) {
        A.polvo(e, u, {
          n: 200,
          ritmo: 300
        });
        B.polvo(e, u, {
          n: 200,
          ritmo: 300
        });
        C.golpeArena(e, sue(-1.55, -207.6), u - J - 0.05, {
          n: 140,
          nubes: 14,
          v: 2.4,
          tam: 0.9,
          dir: [0, 0.1, -0.5],
          sem: 2
        });
        C.golpeArena(e, sue(1.55, -207.6), u - J - 0.10, {
          n: 140,
          nubes: 14,
          v: 2.4,
          tam: 0.9,
          dir: [0, 0.1, -0.5],
          sem: 5
        });
      },
      cam: cam4(sue(0.9, -197.2, 0.9), sue(0, -207.4, 1.75), sue(-0.7, -196.2, 0.8), sue(0, -206.6, 1.6), [52, 48], {
        mano: 0.03,
        r: [6, -1]
      })
    }, [[15.98, cam4(sue(-4.9, -206.6, 0.70), sue(-1.2, -207.4, 1.05), sue(-4.7, -204.9, 0.60), sue(-1.1, -206.3, 0.95), [50, 46], {
      r: [-6, 2]
    }), {
      lado: -54
    }], [16.86, cam4(sue(0.5, -211.3, 2.1), sue(0, -203.5, 0.9), sue(0.1, -210.4, 2.2), sue(0, -201.5, 0.3), [62, 56], {
      r: [5, -2]
    }), {
      oasis: true,
      L: {
        largo: [-16, 165],
        ancho: [-36, 36],
        paso: 0.75
      }
    }]]);
  })();
  (function () {
    var A = corredorEs(-190, 12, -CA),
      B = corredorEs(-191.6, 12.1, CA, {
        f: 2
      });
    cams(17.60, 19.55, 'dos a la vez', -178, {
      oasis: false,
      L: {
        largo: [-16, 36],
        paso: 0.42
      },
      sombraR: 6,
      figs: [{
        modelo: TOR,
        cara: CONC,
        pose: A.pose
      }, {
        modelo: R1,
        cara: CONC,
        pose: B.pose
      }],
      obj: function (ob, u) {
        A.tabla(ob, u);
        B.tabla(ob, u, 'tb', T1);
        A.surco(ob, u, 'sa');
        B.surco(ob, u, 'sb');
        puertas(ob);
      },
      polvo: function (e, u) {
        A.polvo(e, u, {
          n: 300
        });
        B.polvo(e, u, {
          n: 260
        });
      },
      cam: ras(A, [3.0, 17.5, 1.1], [3.2, 0.4, 0], [3.3, 15.5, 0.9], [3.2, 0.3, 0], [49, 48], {
        mano: 0.04,
        r: [-6, 3]
      })
    }, [[18.68, con(A, [-3.9, 0.35, 2.6], [0.5, 0.0, 0.1], [-3.4, 0.45, 3.4], [0.3, 0.0, 0.1], [48, 44], {
      mano: 0.04,
      r: [6, -3]
    }), {
      lado: -52
    }]]);
  })();
  // las dos lineas, desde el aire
  (function () {
    var A = corredorEs(-176, 12, -CA),
      B = corredorEs(-177.2, 12.2, CA, {
        f: 2
      });
    duna(19.55, 21.20, 'lineas separadas', -166, {
      oasis: false,
      L: {
        largo: [-24, 44],
        paso: 0.5
      },
      sombraR: 9,
      figs: [{
        modelo: TOR,
        cara: CONC,
        pose: A.pose
      }, {
        modelo: R1,
        cara: CONC,
        pose: B.pose
      }],
      obj: function (ob, u) {
        A.tabla(ob, u);
        B.tabla(ob, u, 'tb', T1);
        A.surco(ob, u, 'sa');
        B.surco(ob, u, 'sb');
        puertas(ob);
        [[-CA, RO, A], [CA, AZ, B]].forEach(function (c, j) {
          var z1 = c[2].pos(u)[2];
          for (var i = 0; i < 44; i++) {
            var z = -184 + i * 1.5,
              kk = suave(0, 1, (z1 + 30 * suave(0, 0.8, u + 0.1) - z) / 2) * suave(1.0, 2.0, z - z1);
            if (kk <= 0.02) continue;
            var x = c[0] + zig(z),
              x2 = c[0] + zig(z + 0.3),
              a = sue(x, z, 0.14),
              d = norma(sub(sue(x2, z + 0.3, 0.14), a)),
              n = cuesta(H, x, z).n;
            pon(ob, 'ln' + j + i, function () {
              return C.juntar([P.caja(0.30, 0.06, 0.85, c[1], 0, [0, 0, 0])]);
            }, C.Me(a, mul(norma(cruz(n, d)), kk), mul(n, kk), mul(d, kk)), {
              g: 'ln' + j,
              linea: 0.0012,
              sombra: false
            });
          }
        });
      },
      polvo: function (e, u) {
        A.polvo(e, u, {
          n: 200
        });
        B.polvo(e, u, {
          n: 200
        });
      },
      cam: function (q, t, u) {
        var z = -176 + 12 * u;
        return {
          p: add([lerp(-3, 1, q), H(0, z) + 21, z - 9], C.mano(t, 0.05, 3)),
          m: [0, H(0, z + 5) + 0.5, z + 5.5],
          fov: 42,
          libre: true,
          ap: 0.002,
          rola: lerp(-5, 4, q)
        };
      }
    });
  })();
  // la puerta, pegada al lente
  (function () {
    var A = corredorEs(-137.4, 12.6, -CA, {
      mas: function () {
        return {
          agacha: 0.8,
          manos: [[0.62, 0.02, 0.30], [-0.62, 0.48, 0.10]]
        };
      }
    });
    cams(21.20, 23.00, 'las puertas', -124, {
      oasis: false,
      L: {
        largo: [-20, 18],
        paso: 0.36
      },
      cara: CONC,
      pose: A.pose,
      obj: function (ob, u) {
        var w = u - 1.05;
        A.tabla(ob, u);
        A.surco(ob, u, 'sa');
        puertas(ob, [4, w < 0 ? 0 : 46 * Math.sin(Math.min(1, w / 0.10) * 1.57) * Math.exp(-w * 2.2) * Math.cos(w * 9)]);
      },
      polvo: function (e, u) {
        A.polvo(e, u, {
          n: 460,
          ritmo: 700,
          alto: 1.2,
          tam: 1.2
        });
      },
      cam: function (q, t, u) {
        var c = A.o(u),
          z = c[2] + lerp(4.4, 2.9, q),
          x = c[0] + lerp(1.5, 2.1, q),
          y = H(x, z) + lerp(0.5, 0.85, q);
        return {
          p: add([x, y, z], C.mano(t, 0.04, 3)),
          m: add(c, [-0.1, -0.12, 0]),
          fov: lerp(52, 46, q),
          libre: true,
          ap: 0.003,
          rola: lerp(-9, 4, q)
        };
      }
    }, [
    // el toque con la puerta, en camara lenta
    [22.16, function (q, t, u) {
      var c = A.o(u);
      return {
        p: add(sue(lerp(-0.1, 0.3, q), lerp(-119.4, -119.0, q), 0.55), C.mano(t, 0.03, 3)),
        m: add(c, [0.05, -0.05, 0.1]),
        fov: lerp(54, 50, q),
        libre: true,
        ap: 0.003,
        rola: lerp(8, -3, q)
      };
    }, {
      lado: -50,
      tau: C.lento(22.16, 0.88, 1.00, 0.72, 0.28).tau,
      vida: {
        hits: [1.05],
        fuerza: 1.2
      }
    }]]);
  })();
  // la meta
  (function () {
    var A = baja(-94.5, 12, function (u) {
        return -0.9;
      }, function (u) {
        var e = suave(0.05, 0.4, u);
        return {
          agacha: lerp(0.4, 0.12, e),
          manos: [[lerp(0.6, 0.36, e), lerp(0.3, 0.98, e), 0.1], [lerp(-0.6, -0.36, e), lerp(0.4, 0.98, e), 0.1]]
        };
      }),
      B = baja(-98.2, 12, function () {
        return 1.9;
      }, null, {
        f: 2
      });
    duna(23.00, 23.79, 'la meta', -90, {
      oasis: false,
      L: {
        largo: [-24, 16],
        paso: 0.42
      },
      sombraR: 6,
      figs: [{
        modelo: de({
          manoL: 'puno',
          manoR: 'puno'
        }),
        cara: FEL,
        pose: A.pose
      }, {
        modelo: R1,
        cara: CONC,
        pose: B.pose
      }],
      obj: function (ob, u) {
        A.tabla(ob, u);
        B.tabla(ob, u, 'tb', T1);
        A.surco(ob, u, 'sa');
        G.arcoInfla(ob, 'meta', sue(0, -89.5), 0, 'META', {
          w: 7.4,
          h: 4.9,
          r: 0.44,
          cw: 3.2,
          ch: 1.0
        });
        gente(ob, 'pu3', lados(-97, -82, 4.9, 10, 44), 0);
      },
      polvo: function (e, u) {
        A.polvo(e, u, {
          n: 260
        });
        B.polvo(e, u, {
          n: 200
        });
        C.papelitos(e, u + 0.25, sue(0, -88.5), {
          n: 160,
          radio: 4,
          alto: 5
        });
      },
      cam: cam4(sue(-1.2, -77.6, 1.0), sue(-0.2, -89, 1.9), sue(-1.0, -76.8, 0.9), sue(-0.4, -88, 1.8), [46, 48], {
        mano: 0.05,
        r: [-3, 1]
      })
    });
  })();

  /* ============================================================
     4 · ETAPA 2: BOARDERCROSS
     ============================================================ */
  var ese = function (z) {
      return Math.sin((z + 200) / 12.5);
    },
    xr = function (z) {
      return 4.4 * ese(z);
    };
  var HX = function (x, z) {
    var s = ese(z),
      d = (x - xr(z)) * (s < 0 ? -1 : 1),
      a = Math.pow(Math.abs(s), 1.5);
    return H(x, z) + 1.7 * a * suave(0.6, 4.0, d) * (1 - suave(4.4, 7.6, d)) * (1 - suave(-136, -126, z));
  };
  function cross(z0, v, dx, o) {
    return baja(z0, v, function (u) {
      var z = z0 + v * u;
      return xr(z) + 1.0 * ese(z) + (typeof dx === 'function' ? dx(u) : dx);
    }, function (u) {
      return Object.assign({
        agacha: 0.6,
        manos: man(-0.06 + 0.08 * Math.sin(u * 6 + dx), 0.05)
      }, o && o.mas ? o.mas(u) : null);
    }, Object.assign({
      al: HX,
      canto: 0.8
    }, o));
  }
  function sitioX(z, L) {
    return C.SITIO.huaca(z, Object.assign({
      alto: HX
    }, L));
  }
  // cuatro a la vez
  (function () {
    var J = 0.62,
      xs = [-0.85, 0.85, -2.55, 2.55],
      RR = xs.map(function (x, i) {
        return C.riel(H, function (u) {
          var w = Math.max(0, u - J - [0, 0.05, 0.10, 0.03][i]);
          return {
            x: x * (1 - 0.10 * suave(0.4, 1.4, w)),
            z: -207.5 + 3.4 * w * w / (1 + 0.12 * w),
            agacha: 0.72 - 0.2 * suave(0.1, 0.6, w),
            manos: man(-0.15 + 0.2 * suave(0, 0.4, w), 0.05 + 0.1 * Math.sin(u * 7 + i)),
            viento: 0.4 + 0.5 * suave(0, 0.5, w)
          };
        }, {
          f: i * 1.3
        });
      }),
      MO = [TOR, R1, R2, R3],
      TT = [TB, T1, T2, T4];
    cams(23.79, 25.85, 'boardercross', -202, {
      oasis: false,
      L: {
        largo: [-16, 16],
        paso: 0.36
      },
      sombraR: 6,
      figs: RR.map(function (r, i) {
        return {
          modelo: MO[i],
          cara: CONC,
          pose: r.pose
        };
      }),
      obj: function (ob, u) {
        RR.forEach(function (r, i) {
          r.tabla(ob, u, 'tb' + i, TT[i]);
          r.surco(ob, u, 'su' + i + '-');
        });
        G.arcoInfla(ob, 'salidaB', sue(0, -209.6), 0, 'SALIDA', {
          w: 7.6,
          h: 4.5,
          r: 0.42,
          cw: 3.4,
          ch: 0.9,
          color: 0x2B6FC4,
          fondo: '#2B6FC4',
          tinta: '#FFFFFF'
        });
        gente(ob, 'pu2', lados(-212.6, -207, 5.0, 9, 26), 0);
      },
      polvo: function (e, u) {
        RR.forEach(function (r, i) {
          r.polvo(e, u, {
            n: 170,
            ritmo: 260
          });
          C.golpeArena(e, sue(xs[i], -207.7), u - J - 0.06, {
            n: 110,
            nubes: 12,
            v: 2.4,
            tam: 0.9,
            dir: [0, 0.1, -0.5],
            sem: 2 + i
          });
        });
      },
      cam: cam4(sue(-1.4, -198.6, 0.75), sue(0, -207.2, 1.1), sue(-0.2, -197.0, 0.6), sue(0, -206.4, 1.0), [56, 52], {
        mano: 0.05,
        r: [-7, 2]
      })
    }, [[24.78, con(RR[0], [-3.1, 0.25, 2.3], [0.55, -0.02, 0.1], [-3.5, 0.15, 1.5], [0.6, -0.05, 0.3], [54, 50], {
      mano: 0.04,
      r: [6, -3]
    }), {
      lado: -52
    }]]);
  })();
  // en grupo, con el oasis abajo
  (function () {
    var L = [[-187, 13.6, 0.3, TOR, TB], [-183.4, 13.4, -1.3, R1, T1], [-181.5, 13.3, 1.1, R2, T2], [-189.6, 13.7, 1.8, R3, T4]],
      RR = L.map(function (q, i) {
        return cross(q[0], q[1], q[2], {
          f: i * 1.3
        });
      });
    cams(25.85, 28.70, 'con otros riders', -170, {
      lugar: sitioX(-176, {
        largo: [-24, 160],
        ancho: [-32, 32],
        paso: 0.75
      }),
      sombraR: 6,
      figs: RR.map(function (r, i) {
        return {
          modelo: L[i][3],
          cara: CONC,
          pose: r.pose
        };
      }),
      obj: function (ob, u) {
        RR.forEach(function (r, i) {
          r.tabla(ob, u, 'tb' + i, L[i][4]);
          r.surco(ob, u, 'su' + i + '-');
        });
      },
      polvo: function (e, u) {
        RR.forEach(function (r, i) {
          r.polvo(e, u, {
            n: 200,
            vida: i === 3 ? 0.16 : i ? 0.6 : 0.30
          });
        });
      },
      cam: con(RR[0], [-1.6, 7.0, -7.4], [-0.2, -3.0, 4], [-0.6, 6.2, -6.6], [-0.1, -3.2, 5], [56, 54], {
        mano: 0.05,
        r: [7, -5]
      })
    }, [[26.86, ras(RR[0], [0.2, 12.4, 1.5], [0.1, 0.0, 2.0], [-0.3, 11.2, 1.3], [0, 0.0, 2.0], [56, 52], {
      al: HX,
      mano: 0.04,
      r: [-8, 3]
    }), {
      oasis: false,
      lado: -50
    }], [27.74, con(RR[0], [-2.9, 0.5, 2.0], [0.1, 0.1, 0.2], [-2.5, 0.35, 2.5], [0.0, 0.15, 0.1], [50, 46], {
      mano: 0.04,
      r: [5, -4]
    }), {
      oasis: false
    }]]);
  })();
  // el peralte
  (function () {
    var L = [[0, 0.1, TOR, TB], [-2.5, -0.9, R1, T1], [2.6, -0.7, R3, T4]],
      RR = L.map(function (q, i) {
        return cross(-152.5 + q[0], 14, q[1], {
          f: i * 1.3,
          mas: function (u) {
            return {
              agacha: 0.78,
              manos: i ? man(-0.1, 0.1) : [[0.60, 0.20, 0.24], [-0.52, -0.16, 0.34]]
            };
          }
        });
      });
    duna(28.70, 30.05, 'los peraltes', -141, {
      oasis: false,
      lugar: sitioX(-141, {
        x: -5,
        largo: [-18, 18],
        ancho: [-12, 14],
        paso: 0.36
      }),
      sombraR: 5,
      figs: RR.map(function (r, i) {
        return {
          modelo: L[i][2],
          cara: CONC,
          pose: r.pose
        };
      }),
      obj: function (ob, u) {
        RR.forEach(function (r, i) {
          r.tabla(ob, u, 'tb' + i, L[i][3]);
          r.surco(ob, u, 'su' + i + '-');
        });
      },
      polvo: function (e, u) {
        RR.forEach(function (r, i) {
          r.polvo(e, u, {
            n: i ? 200 : 420,
            ritmo: i ? 420 : 680,
            alto: 1.2,
            tam: 1.15
          });
        });
      },
      cam: ras(RR[0], [2.4, 5.6, 0.75], [-0.35, 0.05, 0.2], [1.9, 4.2, 0.80], [-0.30, 0.10, 0.1], [56, 50], {
        al: HX,
        mano: 0.05,
        r: [8, -4]
      })
    });
  })();
  // el rebufo
  (function () {
    var V = 13.5,
      z0 = -188,
      ad = function (u) {
        return lerp(-1.95, 1.7, suave(0.60, 1.60, u));
      },
      A = C.riel(H, function (u) {
        return {
          x: 1.3 * suave(0.10, 1.45, u) * -1,
          z: z0 + V * u + ad(u),
          agacha: 0.92 - 0.12 * suave(1, 1.5, u),
          manos: [[0.52, 0.02, 0.32], [-0.50, 0.04, 0.30]],
          viento: 0.5
        };
      }),
      B = baja(z0, V, function (u) {
        return 0.15 * Math.sin(u * 3);
      }, function (u) {
        return {
          agacha: 0.55
        };
      }, {
        f: 2
      }),
      D = baja(z0 + 3.6, V, function (u) {
        return 1.5 + 0.2 * Math.sin(u * 2.4);
      }, null, {
        f: 3
      });
    cams(30.05, 31.86, 'el rebufo', -176, {
      oasis: false,
      L: {
        largo: [-22, 34],
        paso: 0.42
      },
      sombraR: 5,
      figs: [{
        modelo: TOR,
        cara: CONC,
        pose: A.pose
      }, {
        modelo: R1,
        cara: CONC,
        pose: B.pose
      }, {
        modelo: R2,
        cara: CONC,
        pose: D.pose
      }],
      obj: function (ob, u) {
        A.tabla(ob, u);
        B.tabla(ob, u, 'tb', T1);
        D.tabla(ob, u, 'td', T2);
        A.surco(ob, u, 'sa');
        B.surco(ob, u, 'sb');
        D.surco(ob, u, 'sd');
      },
      polvo: function (e, u) {
        A.polvo(e, u, {
          n: 200
        });
        B.polvo(e, u, {
          n: 200
        });
        D.polvo(e, u, {
          n: 160
        });
        C.vientoDe(e, u, add(B.o(u), [0, 0.2, -1.2]), {
          dir: [0, 0.52, -0.85],
          n: 44,
          radio: 1.5,
          alto: 7,
          v: 20,
          jirones: 0,
          largo: 26,
          alfa: 0.55
        });
      },
      cam: con(null, [-7.9, 1.0, 0.6], [0.0, -0.3, -0.65], [-7.0, 1.0, 2.2], [-0.2, -0.3, 0.05], [48, 46], {
        de: function (u) {
          return add(B.o(u), [0, 0, -0.6]);
        },
        mano: 0.05,
        r: [-6, 3]
      })
    }, [[31.10, ras(B, [-0.7, 6.4, 0.60], [-0.55, 0.05, 0.3], [-0.5, 6.2, 0.55], [-1.00, 0.0, 0.9], [54, 54], {
      mano: 0.04,
      r: [7, -3]
    }), {
      lado: -52
    }]]);
  })();

  /* ============================================================
     5 · ETAPA 3: SLOPESTYLE
     ============================================================ */
  var ZK = -186,
    ZC = -160,
    ZB = -136,
    LC = 7,
    LB = 8,
    LK = 5,
    HK = 1.25;
  function modulos(ob, B) {
    G.rampa(ob, 'mo-ra', cuesta(H, 0, ZK).M, {
      l: LK,
      w: 3.2,
      h: HK
    });
    G.cajonPista(ob, 'mo-ca', cuesta(H, 0, ZC).M, {
      l: LC,
      w: 0.7,
      h: 0.60
    });
    G.baranda(ob, 'mo-ba', cuesta(H, 0, ZB).M, {
      l: LB,
      h: 0.74
    });
  }
  // una rampa y su vuelo: zr centro, l, h, e; v; lip: el segundo en que sale; g: la gravedad (menos = camara lenta)
  function salto(o) {
    o = Object.assign({
      x: 0,
      e: 1.9,
      g: 9.8,
      kv: 1
    }, o);
    var B = cuesta(H, o.x, o.zr),
      pt = function (s) {
        var h = o.h * Math.pow(clamp(s / o.l + 0.5, 0, 1), o.e) + 0.05;
        return add(B.o, add(mul(B.Z, s), mul(B.n, h)));
      },
      zi = pt(-o.l / 2)[2],
      lp = pt(o.l / 2),
      a = pt(o.l / 2 - 0.05),
      d = norma(sub(lp, a)),
      vz = o.v,
      vy = vz * d[1] / d[2] * o.kv + (o.up || 0),
      tl = 0;
    for (tl = 0.1; tl < 4; tl += 0.01) if (lp[1] + vy * tl - o.g / 2 * tl * tl < H(o.x, lp[2] + vz * tl) + 0.02) break;
    var sDe = function (z) {
      var s0 = -o.l / 2,
        s1 = o.l / 2,
        i;
      for (i = 0; i < 24; i++) {
        var m = (s0 + s1) / 2;
        if (pt(m)[2] < z) s0 = m;else s1 = m;
      }
      return (s0 + s1) / 2;
    };
    return {
      tl: tl,
      lip: o.lip,
      cae: o.lip + tl,
      zl: lp[2] + vz * tl,
      en: function (u) {
        var w = u - o.lip,
          z = lp[2] + vz * w;
        if (w >= tl) return {
          x: o.x,
          z: z,
          w: w
        };
        if (w >= 0) return {
          x: o.x,
          z: z,
          y: lp[1] + vy * w - o.g / 2 * w * w,
          aire: suave(0, 0.12, w) * (1 - suave(tl - 0.12, tl, w)) || 0.06,
          w: w
        };
        if (z > zi) return {
          x: o.x,
          z: z,
          y: pt(sDe(z))[1],
          modulo: true,
          w: w
        };
        return {
          x: o.x,
          z: z,
          w: w
        };
      }
    };
  }
  // deslizar sobre un modulo: entra con un saltito, cruza la tabla y sale
  function desliza(o) {
    var B = cuesta(H, 0, o.zc),
      c = B.cos,
      za = o.zc - o.l / 2 * c,
      zb = o.zc + o.l / 2 * c,
      hh = (o.h + 0.01) / c;
    return function (u) {
      var z = o.z0 + o.v * u,
        sube = suave(za - 2.1, za - 0.1, z),
        sale = suave(zb + 0.1, zb + 2.6, z),
        al = hh * sube * (1 - sale) + 0.30 * Math.sin(Math.PI * clamp((z - za + 2.1) / 2.3, 0, 1)) + 0.34 * Math.sin(Math.PI * clamp((z - zb) / 2.6, 0, 1)),
        en = z > za && z < zb;
      return {
        x: 0,
        z: z,
        alza: al,
        aire: en ? 0 : Math.max(Math.sin(Math.PI * clamp((z - za + 2.1) / 2.1, 0, 1)), Math.sin(Math.PI * clamp((z - zb) / 2.6, 0, 1))) * 0.6,
        modulo: en,
        gira: o.g * suave(za - 1.9, za + 0.2, z) * (1 - suave(zb - 0.2, zb + 2.3, z)),
        agacha: 0.55 + 0.25 * suave(zb + 1.6, zb + 2.7, z) * (1 - suave(zb + 3.2, zb + 5, z)) + (en ? 0.05 * Math.sin(u * 16) : 0),
        manos: [[0.68, 0.46 + 0.07 * Math.sin(u * 9), 0.10], [-0.68, 0.46 - 0.07 * Math.sin(u * 9), 0.10]]
      };
    };
  }
  // la bajada con todos los modulos
  (function () {
    var R = C.riel(H, function (u) {
      var w = Math.max(0, u + 0.25);
      return {
        x: 0,
        z: -209 + 1.5 * w * w + 1.2 * w,
        agacha: 0.45,
        manos: man(0.1, 0.1)
      };
    });
    cams(31.86, 33.75, 'slopestyle', -198, {
      L: {
        largo: [-18, 172],
        ancho: [-34, 34],
        paso: 0.8
      },
      cara: CONC,
      pose: R.pose,
      obj: function (ob, u) {
        R.tabla(ob, u);
        R.surco(ob, u);
        modulos(ob);
        gente(ob, 'pu4', lados(-190, -130, 5.5, 11, 60), 0);
      },
      polvo: function (e, u) {
        R.polvo(e, u, {
          n: 160
        });
      },
      cam: con(R, [1.4, 3.4, -4.4], [0.0, -4.0, 6], [-1.6, 6.6, -4.8], [0.0, -5.4, 9], [58, 54], {
        r: [6, -2]
      })
    }, [[32.70, ras(R, [-1.5, 2.9, 0.55], [0, 0.18, 0], [-1.1, 2.4, 0.65], [0, 0.26, 0], [52, 47], {
      r: [-7, 2]
    }), {
      oasis: false,
      lado: -52
    }]]);
  })();
  // el primer truco: 360 en la rampa
  (function () {
    var S = salto({
        zr: ZK,
        l: LK,
        h: HK,
        v: 9.6,
        lip: 0.62,
        g: 8.0,
        up: 0.8
      }),
      R = C.riel(H, function (u) {
        var r = S.en(u),
          w = r.w / S.tl;
        return Object.assign(r, {
          gira: -360 * suave(0.02, 0.96, w),
          agacha: 0.55 + 0.25 * suave(0, 0.3, w) * (1 - suave(0.7, 0.95, w)) + 0.42 * suave(0.97, 1.08, w) * (1 - suave(1.12, 1.5, w)),
          manos: mm(man(0.05, 0.05), [[0.40, 0.30, 0.34], [-0.40, 0.26, 0.32]], suave(-0.12, 0.22, w) * (1 - suave(0.80, 1.10, w)))
        });
      });
    cams(33.75, 36.10, 'encadenando trucos', -178, {
      vida: {
        hits: [S.cae]
      },
      oasis: false,
      L: {
        largo: [-18, 30],
        paso: 0.42
      },
      sombraR: 6,
      cara: FEL,
      pose: R.pose,
      obj: function (ob, u) {
        R.tabla(ob, u);
        R.surco(ob, u);
        modulos(ob);
        gente(ob, 'pu4', lados(-190, -130, 5.5, 11, 60), 0);
      },
      polvo: function (e, u) {
        R.polvo(e, u, {
          n: 240
        });
        C.golpeArena(e, sue(0, S.zl), u - S.cae, {
          n: 320,
          nubes: 30,
          v: 3.2
        });
      },
      cam: function (q, t, u) {
        var c = R.o(u),
          x = lerp(-3.9, -3.0, q),
          z = c[2] + lerp(4.6, 3.4, q),
          y = Math.max(H(x, z), H(x, z - 1), H(x * 0.5, z - 2)) + lerp(0.75, 1.15, q);
        return {
          p: add([x, y, z], C.mano(t, 0.04, 3)),
          m: add(c, [0.1, -0.15, 0]),
          fov: lerp(52, 46, q),
          libre: true,
          ap: 0.003,
          rola: lerp(-8, 3, q)
        };
      }
    }, [[34.94, ras(R, [-1.9, 2.7, 0.35], [0, 0.0, 0], [-1.6, 3.1, 0.5], [0, 0.0, 0], [60, 50], {
      r: [10, -3]
    }), {
      lado: -56,
      vida: {
        hits: [S.cae]
      }
    }]]);
  })();
  // el cajon, de costado
  (function () {
    var R = C.riel(H, desliza({
      zc: ZC,
      l: LC,
      h: 0.60,
      z0: ZC - 9.0,
      v: 8.0,
      g: 86
    }));
    cams(36.10, 38.40, 'los obstaculos', -156, {
      oasis: false,
      L: {
        largo: [-18, 22],
        paso: 0.36
      },
      cara: CONC,
      pose: R.pose,
      obj: function (ob, u) {
        R.tabla(ob, u);
        R.surco(ob, u);
        modulos(ob);
      },
      polvo: function (e, u) {
        R.polvo(e, u, {
          n: 260
        });
      },
      cam: con(R, [-4.4, 0.1, 3.2], [0.0, -0.25, 0.4], [-3.6, 0.2, 4.0], [0, -0.25, 0.2], [50, 46], {
        mano: 0.04,
        r: [-7, 3]
      })
    }, [[37.26, ras(R, [-1.15, 3.1, 0.55], [0, -0.1, 0], [-0.95, 2.6, 0.65], [0, 0.02, 0], [54, 48], {
      r: [7, -3]
    }), {
      lado: -52
    }]]);
  })();
  // los giros
  (function () {
    var Y = H(0, -150) + 7.5,
      R = C.riel(H, function (u) {
        return {
          x: 0,
          z: -152 + 7 * u,
          y: Y + 1.6 * u - 3.2 * u * u,
          aire: 1,
          gira: lerp(215, -235, clamp(u / 0.75, 0, 1)),
          rola: 14,
          agacha: 0.95,
          manos: [[0.34, 0.24, 0.36], [-0.36, 0.20, 0.36]]
        };
      });
    duna(38.40, 39.15, 'los giros', -150, {
      oasis: false,
      L: {
        largo: [-10, 20],
        paso: 0.5
      },
      cara: FEL,
      pose: R.pose,
      obj: function (ob, u) {
        R.tabla(ob, u);
      },
      polvo: function (e, u) {
        for (var i = 0; i < 90; i++) {
          var s = i * 3.3,
            a = azar(s) * 6.283 + u * 9,
            r = 0.7 + 1.1 * azar(s + 1) + u * 1.2,
            c = R.o(u);
          e(c[0] + Math.cos(a) * r, c[1] - 0.5 - 0.8 * u * azar(s + 2) + 0.3 * azar(s + 3), c[2] + Math.sin(a) * r, 0.006 + 0.008 * azar(s + 4), 0, 1.6, 1, 0, 0.8, 0.52, 0.27, 0.9);
        }
      },
      cam: con(R, [-1.6, -2.7, 3.8], [0, 0.05, 0], [-2.4, -2.2, 3.4], [0, 0, 0], [40, 38], {
        r: [-10, 8]
      })
    });
  })();
  // la baranda
  (function () {
    var R = C.riel(H, desliza({
      zc: ZB,
      l: LB,
      h: 0.74,
      z0: ZB - 10.2,
      v: 7.6,
      g: 88
    }));
    cams(39.15, 41.76, 'los apoyos', -132, {
      oasis: false,
      L: {
        largo: [-18, 24],
        paso: 0.36
      },
      cara: CONC,
      pose: R.pose,
      obj: function (ob, u) {
        R.tabla(ob, u);
        R.surco(ob, u);
        modulos(ob);
      },
      polvo: function (e, u) {
        R.polvo(e, u, {
          n: 260
        });
        var p = R.pos(u),
          r = R.f(u);
        if (r.modulo) for (var i = 0; i < 60; i++) {
          var s = Math.floor(u * 90 - i * 0.5) * 3.1 + i,
            te = i * 0.0055;
          e(p[0] + (azar(s) - 0.5) * 0.5 * te * 6, p[1] + 1.2 * azar(s + 1) * te * 3 - 4.9 * te * te, p[2] - te * 5 * azar(s + 2), 0.006, 0, 2, 1, 0, 1, 0.75, 0.3, 0.9);
        }
      },
      cam: con(R, [-2.2, -0.2, 5.4], [0.1, -0.2, 0.0], [-3.0, 0.3, 3.9], [0, -0.2, 0.2], [50, 46], {
        mano: 0.04,
        r: [7, -3]
      })
    }, [[40.26, ras(R, [1.45, 2.6, 0.30], [0, -0.08, 0], [1.25, 3.0, 0.35], [0, -0.05, 0], [60, 56], {
      r: [-10, 4]
    }), {
      lado: -54
    }]]);
  })();

  /* ============================================================
     6 · ETAPA 4: BIG JUMP
     ============================================================ */
  var RG = {
      l: 9,
      w: 4.2,
      h: 3.0,
      e: 2.0
    },
    ZR = -158;
  var LONA = null;
  function granRampa(ob, t) {
    var MR = cuesta(H, 0, ZR).M;
    G.rampa(ob, 'gr', MR, RG);
    LONA = LONA || C.senal('sbBJ', [['BIG JUMP', 0.92, '#14110F', '', 0.40], ['HUACACHINA', 0.40, '#14110F', '', 0.74]], RG.w + 0.1, 2.7, {
      fondo: '#FFC800',
      borde: '#14110F',
      y: -1.35,
      postes: 0
    });
    ob.push({
      id: 'lona',
      geo: LONA.geo,
      M: new T3.Matrix4().multiplyMatrices(MR, C.Mt([0, RG.h - 1.42, RG.l / 2 + 0.05], 0)),
      cartel: LONA.cartel,
      cartelA: LONA.cartelA,
      linea: 0.0013
    });
    gente(ob, 'pu5', lados(-172, -118, 6.5, 13, 90), 0);
    [-4.6, 4.6].forEach(function (x, i) {
      C.flamea(ob, 'bj' + i, t, {
        p: sue(x, -163),
        alto: 5.0,
        w: 2.2,
        h: 1.4,
        franjas: [[1, i ? RO : AM], [1, BL], [1, i ? RO : AM]],
        dir: [0.86, 0.5],
        r: 0.05
      });
    });
  }
  (function () {
    var J = 1.15,
      R = C.riel(H, function (u) {
        var w = Math.max(0, u - J),
          e = suave(-0.5, 0, u - J);
        return {
          x: 0,
          z: -210.5 + 2.6 * w * w,
          agacha: lerp(0.18, 0.7, e),
          manos: [[lerp(0.42, 0.6, e), lerp(-0.12, 0.3, e), 0.18], [lerp(-0.42, -0.6, e), lerp(-0.12, 0.36, e), 0.14]],
          viento: 0.4,
          cara: 8
        };
      });
    cams(41.76, 43.65, 'big jump', -200, {
      L: {
        largo: [-18, 172],
        ancho: [-34, 34],
        paso: 0.8
      },
      cara: SERIO,
      pose: R.pose,
      obj: function (ob, u, t) {
        R.tabla(ob, u);
        R.surco(ob, u);
        granRampa(ob, t);
      },
      polvo: function (e, u) {
        R.polvo(e, u, {
          n: 160
        });
        C.brisa(e, u, [0, -210], H, {
          n: 26,
          radio: 7,
          dir: [0.6, 0.8],
          vel: 4,
          alfa: 0.08
        });
      },
      cam: con(R, [-1.5, 2.9, -3.4], [0.35, -1.6, 5], [-1.1, 3.3, -3.6], [0.30, -2.0, 6], [56, 52], {
        r: [-6, 1],
        de: function (u) {
          return R.o(Math.min(u, J + 0.45));
        }
      })
    }, [[42.75, ras(R, [-1.20, 2.2, 1.10], [-0.10, 0.36, 0], [-0.95, 1.95, 1.20], [-0.14, 0.42, 0], [48, 44], {
      r: [5, -1]
    }), {
      oasis: false,
      lado: -54
    }]]);
  })();
  (function () {
    var S = salto({
        zr: ZR,
        l: RG.l,
        h: RG.h,
        e: RG.e,
        v: 12.5,
        lip: 1.27,
        g: 8.2,
        up: 0.6
      }),
      R = C.riel(H, function (u) {
        var r = S.en(u),
          w = r.w;
        return Object.assign(r, {
          agacha: lerp(0.75, 0.32, suave(-0.35, 0.02, w)) + 0.6 * suave(0.1, 0.5, w),
          manos: man(0.35 * suave(-0.2, 0.2, w), 0.40 * suave(-0.2, 0.2, w)),
          gira: -40 * suave(0.05, 0.85, w)
        });
      });
    cams(43.65, 45.75, 'la rampa', -156, {
      oasis: false,
      L: {
        largo: [-22, 24],
        paso: 0.42
      },
      sombraR: 6,
      cara: CONC,
      pose: R.pose,
      obj: function (ob, u, t) {
        R.tabla(ob, u);
        R.surco(ob, u);
        granRampa(ob, t);
      },
      polvo: function (e, u) {
        R.polvo(e, u, {
          n: 260
        });
        C.golpeArena(e, add(cuesta(H, 0, ZR).o, [0, 3.6, 3.0]), u - S.lip, {
          n: 260,
          nubes: 18,
          v: 3.0,
          tam: 1.1,
          dir: [0, 0.2, 0.9]
        });
      },
      cam: function () {
        var c1 = sue(-4.6, -144.6, 0.75),
          c0 = add(cuesta(H, 0, ZR).o, [0.15, 1.7, 4.4]);
        return function (q, t, u) {
          return {
            p: add(c1, C.mano(t, 0.04, 3)),
            m: mez(c0, add(R.o(u), [0.1, 0.1, 0]), suave(0.95, 1.40, u)),
            fov: lerp(56, 50, q),
            libre: true,
            ap: 0.003,
            rola: lerp(-7, 2, q)
          };
        };
      }()
    }, [
    // el despegue, desde abajo del borde y en camara lenta
    [44.88, function () {
      var c0 = add(cuesta(H, 0, ZR).o, [-1.9, 0, 9.6]),
        c1 = sue(c0[0], c0[2], 0.55);
      return function (q, t, u) {
        return {
          p: add(c1, C.mano(t, 0.04, 3)),
          m: add(R.o(u), [0, -0.1, 0]),
          fov: lerp(50, 42, q),
          libre: true,
          ap: 0.002,
          rola: lerp(12, -4, q)
        };
      };
    }(), {
      lado: -58,
      tau: C.lento(44.88, 1.21, 1.34, 0.46, 0.30).tau
    }]]);
  })();
  // en el aire, en camara lenta
  (function () {
    var R = vuelta(1.75);
    cams(45.75, 47.50, 'en el aire', -120, {
      L: {
        largo: [-40, 150],
        ancho: [-60, 60],
        paso: 1.1
      },
      cara: FEL,
      modelo: de({
        manoR: 'agarra'
      }),
      pose: R.pose,
      obj: function (ob, u) {
        R.tabla(ob, u);
      },
      polvo: arenaVuela(R),
      lado: 70,
      alto: 26,
      filo: 8,
      cam: con(R, [-3.3, 1.3, -2.5], [0.1, -0.35, 0.4], [-3.5, 0.9, -1.2], [0.1, -0.25, 0.2], [52, 48], {
        r: [-12, 2],
        mano: 0.02
      })
    }, [[46.88, con(R, [-2.3, -0.9, 1.9], [0, -0.1, 0], [-2.1, -0.6, 1.9], [0, 0.14, 0], [50, 46], {
      r: [9, -6],
      mano: 0.02
    }), {
      oasis: false
    }]]);
  })();
  // se clava en la arena
  (function () {
    var J = 0.72,
      zl = -103.5,
      v = 11.5,
      y0 = H(0, zl),
      vy = -10.6,
      R = C.riel(H, function (u) {
        var w = u - J,
          z = zl + v * w;
        if (w < 0) return {
          x: 0,
          z: z,
          y: y0 + vy * w - 3.2 * w * w,
          aire: 1 - suave(-0.12, 0, w),
          gira: 14 * (1 - suave(-0.4, 0, w)),
          agacha: 0.45 - 0.12 * suave(-0.7, -0.2, w) * (1 - suave(-0.15, 0, w)),
          manos: man(0.35, 0.4)
        };
        return {
          x: -0.9 * w * w,
          z: zl + v * w - 1.6 * w * w,
          agacha: 0.45 + 0.75 * suave(0, 0.13, w) * (1 - suave(0.25, 0.8, w)),
          manos: mm(man(0.35, 0.4), [[0.62, 0.30 - 0.3 * suave(0.05, 0.25, w) * (1 - suave(0.4, 0.9, w)), 0.2], [-0.62, 0.36, 0.16]], suave(0, 0.26, w))
        };
      }, {
        desde: 0.72
      });
    cams(47.50, 49.72, 'clavarte en la arena', -98, {
      oasis: false,
      L: {
        largo: [-24, 20],
        paso: 0.36
      },
      sombraR: 5,
      cara: function (t) {
        return t < 48.25 ? CONC(t) : FEL(t);
      },
      pose: R.pose,
      obj: function (ob, u, t) {
        R.tabla(ob, u);
        R.surco(ob, u);
        gente(ob, 'pu6', lados(-120, -92, 6.0, 12, 60), 0);
      },
      polvo: function (e, u) {
        R.polvo(e, u, {
          n: 420,
          ritmo: 640,
          alto: 1.15,
          tam: 1.2
        });
        C.golpeArena(e, sue(0, zl + 0.3), u - J, {
          n: 900,
          nubes: 60,
          v: 5.2,
          tam: 1.9,
          vida: 1.6,
          dir: [0, 0.25, 0.75]
        });
      },
      cam: sigue(R, sue(-2.6, -96.4, 0.50), [0, 0.0, 0], [40, 36], {
        max: 9,
        mano: 0.04,
        r: [-12, 2]
      })
    }, [
    // la caida, pegada al suelo y en camara lenta
    [48.10, sigue(R, sue(-3.1, -98.4, 0.42), [0, 0.20, 0], [54, 52], {
      max: 9,
      mano: 0.04,
      r: [8, -2]
    }), {
      lado: -56,
      tau: C.lento(48.10, 0.60, 0.76, 0.46, 0.28).tau,
      vida: {
        hits: [0.73],
        fuerza: 1.4
      }
    }], [49.04, ras(R, [-1.5, 2.7, 0.75], [0, 0.12, 0], [-1.2, 2.3, 0.85], [0, 0.2, 0], [50, 45], {
      r: [-5, 1]
    }), {
      desde: 1.24
    }]]);
  })();

  /* ============================================================
     7 · LA LAGUNA Y EL DESIERTO
     ============================================================ */
  duna(49.72, 51.31, 'la laguna natural', 0, {
    L: LAGO,
    lado: false,
    oas: {
      despeja: true
    },
    figs: [],
    sombraR: 60,
    luz: Object.assign({}, LUZ.huacaOro, {
      solK: 1.6
    }),
    cam: function (q, t) {
      var e = suave(-0.1, 1.1, q);
      return {
        p: add([lerp(40, 22, e), lerp(1.3, 5.5, e * e), lerp(-10, -16, e)], C.mano(t, 0.05, 3)),
        m: [lerp(-30, -18, e), lerp(9, 7, e), lerp(12, 24, e)],
        fov: lerp(64, 58, e),
        libre: true,
        ap: 0.001,
        rola: lerp(-10, 1, e)
      };
    }
  });
  // Tor la mira desde el filo
  duna(51.31, 52.92, 'desde el filo', -206, {
    L: LV,
    luz: LUZ.huacaOro,
    lado: 104,
    alto: 24,
    filo: 7,
    sombraR: 5,
    modelo: de({
      manoL: 'relajada',
      manoR: 'relajada'
    }),
    cara: BIEN,
    pose: function (u) {
      var p = C.parado(u, {
        p: TA,
        rumbo: 8,
        ancho: 0.18,
        suelo: H
      });
      p.cabeza[1] += 16 * Math.sin(u * 1.2 - 0.9);
      return p;
    },
    obj: function (ob) {
      var q = sue(0.72, ZA + 0.05, 0.60);
      G.tablaCielo(ob, 'tabla', C.Me(q, norma([0.10, 1, 0.06]), [0, -0.05, 1], [1, -0.12, 0]), TB);
    },
    polvo: function (e, u) {
      C.brisa(e, u, [0, -212], H, {
        n: 50,
        radio: 8,
        dir: [0.9, 0.3],
        vel: 5,
        alfa: 0.14
      });
    },
    cam: C.girando([2.9, 214, TA[1] + 1.55], [3.5, 168, TA[1] + 2.25], add(TA, [0.1, 0.95, 1.2]), add(TA, [0.1, 0.55, 2.6]), [60, 56], {
      c: [TA[0], 0, TA[2]],
      r: [-8, 2]
    })
  });
  // el arenero salta el filo
  (function () {
    var J = 0.42,
      zf = C.filoHuaca(0),
      Y = H(0, zf),
      v = 9.5,
      pt = function (u) {
        var w = u - J,
          z = zf + v * w,
          y = w < 0 ? H(0, z) : Math.max(H(0, z), Y + 3.0 * w - 4.9 * w * w);
        return [0.6 * w, y, z];
      },
      M = function (u) {
        var a = pt(u - 0.06),
          b = pt(u + 0.06),
          Zz = norma(sub(b, a)),
          X = norma(cruz(U, Zz)),
          Y1 = cruz(Zz, X);
        return C.Me(pt(u), X, Y1, Zz);
      },
      ab = null;
    for (ab = J + 0.1; ab < 3; ab += 0.01) if (pt(ab)[1] <= H(0.6 * (ab - J), pt(ab)[2]) + 0.01) break;
    function piloto(s, mane) {
      return function (u) {
        var e = M(u).elements,
          X = [e[0], e[1], e[2]],
          Y1 = [e[4], e[5], e[6]],
          Zz = [e[8], e[9], e[10]],
          o0 = [e[12], e[13], e[14]],
          w = function (x, y, z) {
            return add(o0, add(add(mul(X, x), mul(Y1, y)), mul(Zz, z)));
          },
          d = function (x, y, z) {
            return norma(add(add(mul(X, x), mul(Y1, y)), mul(Zz, z)));
          },
          q = {
            o: w(s, 0.80, -0.30),
            ejes: {
              X: X,
              Y: Y1,
              Z: Zz
            },
            pelvis: [-14, 0, 0],
            abdomen: [4, 0, 0],
            torax: [4, 0, 0],
            cuello: [4, 0, 0],
            cabeza: [2, mane ? 0 : -14, 0],
            choca: false
          };
        DOS.forEach(function (n) {
          var l = n[1];
          q['pie' + n[0]] = {
            p: w(s + l * 0.13, 0.62, 0.62),
            cab: -14,
            gira: l * 6,
            polo: d(l * 0.35, 1, 0.3)
          };
          if (mane) C.lleva(q, n[0], w(s + l * 0.165, 1.12, 0.30), 1, {
            polo: d(l, -0.8, -0.2),
            dedos: d(-l * 0.3, 0.3, 1),
            pulgar: d(-l * 0.5, 0.8, 0)
          });else C.lleva(q, n[0], w(s + l * 0.26, 1.62 + 0.06 * Math.sin(u * 9 + l), 0.12), 1, {
            polo: d(l, -0.6, 0),
            dedos: d(0, 1, 0.1),
            pulgar: d(-l, 0, 0.3)
          });
        });
        return q;
      };
    }
    cams(52.92, 55.12, 'pleno desierto', -206, {
      desde: 0.20,
      oasis: false,
      vida: {
        hits: [ab],
        fuerza: 1.3
      },
      sombraR: 6,
      L: {
        largo: [-16, 18],
        paso: 0.36
      },
      figs: [{
        modelo: de({
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        cara: FEL,
        pose: piloto(0.33, true)
      }, {
        modelo: Object.assign({}, R1, {
          manoL: 'puno',
          manoR: 'puno'
        }),
        cara: FEL,
        pose: piloto(-0.33, false)
      }],
      obj: function (ob, u) {
        G.arenero(ob, 'carro', M(u), {
          gira: 9.5 * u * 57.3
        });
      },
      polvo: function (e, u) {
        C.golpeArena(e, sue(0, zf + 0.2), u - J + 0.10, {
          n: 520,
          nubes: 50,
          v: 4.4,
          tam: 1.8,
          vida: 1.5,
          dir: [0, 0.3, 0.8]
        });
        C.golpeArena(e, sue(0.5, pt(ab)[2]), u - ab, {
          n: 520,
          nubes: 46,
          v: 4.2,
          tam: 1.8,
          vida: 1.4,
          dir: [0, 0.2, 0.7],
          sem: 3
        });
        for (var i = 0; i < 70; i++) {
          var te = i * 0.014,
            w = u - te;
          if (w > J && w < ab) continue;
          var p = pt(w),
            s = Math.floor(w * 70) * 2.3;
          e(p[0] + (i % 2 ? 1 : -1) * (0.95 + 0.7 * te * azar(s)), p[1] + 0.12 + 0.9 * te * azar(s + 1), p[2] - 1.5 - 0.6 * te, 0.14 + 0.8 * te, azar(s) * 6, 1, 0, azar(s + 3) * 9, 0.80, 0.55, 0.30, 0.42 * (1 - te));
        }
      },
      cam: function (q, t, u) {
        return {
          p: add(sue(-4.6, -198.6, 0.8), C.mano(t, 0.05, 3)),
          m: add(pt(J - 0.05 + Math.log(1 + Math.exp((u - J) * 14)) / 14), [0, 1.0, 0]),
          fov: lerp(44, 52, q),
          libre: true,
          ap: 0.003,
          rola: lerp(-9, 4, q)
        };
      }
    }, [[54.0, function (q, t, u) {
      var c = pt(u),
        x = c[0] + lerp(3.3, 2.9, q),
        z = c[2] + lerp(4.2, 4.6, q);
      return {
        p: add([x, Math.max(H(x, z) + 0.6, c[1] + 0.6), z], C.mano(t, 0.04, 3)),
        m: add(c, [0.0, 0.85, 0.1]),
        fov: lerp(56, 50, q),
        libre: true,
        ap: 0.003,
        rola: lerp(8, -3, q)
      };
    }, {
      lado: -52,
      vida: {
        hits: [ab],
        fuerza: 1.5
      }
    }]]);
  })();
  // contra el viento por el filo
  (function () {
    var A = C.actor(C.CAMINA, {
      v: 1.0,
      f: 0.74,
      suelo: H,
      ruta: function (s) {
        var x = 9 - s;
        return [x, C.filoHuaca(x) - 0.25];
      }
    });
    cams(55.12, 57.24, 'el calor y la arena', -211, {
      L: {
        x: 4,
        largo: [-14, 165],
        ancho: [-40, 40],
        paso: 0.75
      },
      luz: Object.assign({}, LUZ.calor, {
        dens: 0.0046,
        solK: 2.3,
        ambK: 0.40
      }),
      alto: 30,
      modelo: de({
        manoL: 'relajada',
        manoR: 'agarra'
      }),
      sudor: 1,
      cara: DURO,
      pose: function (u) {
        var p = Object.assign({}, C.locomocion(u + 4, A)),
          F = C.esqueleto(p),
          a = C.pegado(F, 'cabeza', [0.02, 1.74, 0.27]);
        p.torax = [p.torax[0] + 9, p.torax[1], p.torax[2]];
        F = C.esqueleto(p);
        a = C.pegado(F, 'cabeza', [-0.02, 1.76, 0.26 + 0.01 * Math.sin(u * 9)]);
        C.lleva(p, 'L', a, 1, {
          polo: F.torax.X,
          dedos: mul(F.torax.X, -1),
          pulgar: mul(F.torax.Y, -1)
        });
        var o = p.o;
        C.lleva(p, 'R', C.pegado(F, 'pelvis', [-0.33, 0.99, 0.05]), 1, {
          polo: add(mul(F.torax.X, -1), mul(F.torax.Z, -0.8)),
          dedos: norma(add(F.torax.Y, mul(F.torax.X, 0.8))),
          pulgar: F.torax.Z
        });
        return p;
      },
      obj: function (ob, u, t, F) {
        var f = F[0].pelvis,
          c = C.pegado(F[0], 'pelvis', [-0.30, 1.14, 0.04]);
        G.tablaCielo(ob, 'tabla', C.Me(c, f.Z, mul(f.X, -1), norma(cruz(f.Z, mul(f.X, -1)))), TB);
      },
      polvo: function (e, u) {
        var c = [4.6 - u, -212];
        C.brisa(e, u, c, H, {
          n: 90,
          radio: 8,
          dir: [0.96, 0.28],
          vel: 9,
          alfa: 0.20,
          sube: 2.2,
          tam: 1.3
        });
        for (var i = 0; i < 260; i++) {
          var s = i * 3.7,
            f = (azar(s) + u * (0.8 + 0.5 * azar(s + 1))) % 1,
            x = c[0] - 6 + 12 * f,
            z = c[1] - 2.2 + 4.4 * azar(s + 2),
            y = H(x, z) + 2.4 * azar(s + 3);
          e(x, y, z, 0.006, 0.05, 6, 1, 0, 0.92, 0.66, 0.38, 0.55 * Math.sin(f * 3.14));
        }
      },
      cam: function (q, t, u) {
        var x = 9 - (u + 4),
          z = C.filoHuaca(x);
        return {
          p: add([x - lerp(3.3, 2.7, q), H(x, z) + 1.55, z - lerp(0.9, 1.3, q)], C.mano(t, 0.045, 3)),
          m: [x + 0.2, H(x, z) + 1.22, z + 0.1],
          fov: lerp(54, 50, q),
          libre: true,
          ap: 0.003,
          rola: lerp(-6, 2, q)
        };
      }
    }, [[56.04, function (q, t, u) {
      var x = 9 - (u + 4),
        z = C.filoHuaca(x);
      return {
        p: add([x - lerp(1.55, 1.25, q), H(x, z) + lerp(1.05, 1.30, q), z - 0.75], C.mano(t, 0.03, 3)),
        m: [x + 0.05, H(x, z) + lerp(1.42, 1.50, q), z - 0.15],
        fov: lerp(54, 48, q),
        libre: true,
        ap: 0.004,
        rola: lerp(7, -2, q)
      };
    }, {
      lado: -54
    }]]);
  })();

  /* ============================================================
     8 · LA VERDAD Y LA PREGUNTA
     ============================================================ */
  cams(57.24, 59.66, 'una verdadera locura', -211, {
    L: LV,
    luz: LUZ.huacaOcaso,
    modelo: de({
      casco: false,
      gafas: false,
      gorra: true,
      fino: true,
      manoL: 'relajada',
      manoR: 'senala'
    }),
    cara: function (t) {
      return t < 58.2 ? BIEN(t) : FEL(t);
    },
    pose: function (u) {
      return C.loco(C.parado(u, {
        p: TA,
        rumbo: 176,
        ancho: 0.17,
        suelo: H
      }), u, suave(0.55, 1.0, u));
    },
    obj: function (ob, u) {
      var s = C.sitio(TA, 176),
        q = s.w(0.72, 0, 0.10);
      q[1] = H(q[0], q[2]) + 0.62;
      G.tablaCielo(ob, 'tabla', C.Me(q, norma([0.10, 1, 0.06]), s.d(0.2, 0, 1), s.d(1, 0.1, -0.2)), TB);
    },
    polvo: function (e, u) {
      C.brisa(e, u, [0, -212], H, {
        n: 34,
        radio: 7,
        dir: [0.8, 0.6],
        vel: 3,
        alfa: 0.08
      });
    },
    cam: cam4(add(TA, [-0.75, 1.25, -3.3]), add(TA, [-0.02, 1.42, 0]), add(TA, [-0.45, 1.42, -2.45]), add(TA, [0.03, 1.48, 0]), [54, 50], {
      r: [6, 0]
    }),
    lado: false
  }, [[58.29, cam4(add(TA, [0.55, 1.52, -1.75]), add(TA, [0.05, 1.60, 0]), add(TA, [0.32, 1.60, -1.30]), add(TA, [0.06, 1.64, 0]), [50, 45], {
    r: [-5, 1]
  }), {}]]);
  function pregunta(a, b, n, q) {
    duna(a, b, n, -211, {
      L: LV,
      lado: false,
      luz: LUZ.huacaOcaso,
      modelo: de(Object.assign({
        casco: false,
        gafas: false,
        gorra: true,
        fino: true,
        colores: Object.assign({}, TOR.colores, {
          gorra: RO
        })
      }, q.modelo || {})),
      cara: function (t) {
        return k.boca(t, q.cara || {
          cejas: 0.15
        });
      },
      pose: function (u) {
        var T = a + u,
          p = C.parado(T, {
            p: TA,
            rumbo: 186,
            ancho: 0.15,
            suelo: H
          });
        return C.miraA(q.pose ? q.pose(p, u) : C.gesto(p, T, voz(T), q.g || 'explica', 186, {
          gira: 2
        }), q.mira, 1);
      },
      cam: q.cam
    });
  }
  // y tu: le señala al que mira, y despues pregunta cada vez mas cerca
  pregunta(59.66, 60.73, 'y tu', {
    mira: add(TA, [-0.30, 1.55, -1.9]),
    modelo: {
      manoR: 'senala',
      manoL: 'relajada'
    },
    cara: {
      cejas: 0.3,
      parpado: 0
    },
    pose: function (p, u) {
      var x = suave(-0.05, 0.22, u),
        e = x + 0.08 * Math.sin(Math.PI * suave(0, 0.42, u));
      p.torax[1] += 9 * e;
      return C.senalaCamara(p, e, add(TA, [-0.28, 1.45, -1.8]), {
        largo: 0.50
      });
    },
    cam: cam4(add(TA, [-0.55, 1.15, -2.5]), add(TA, [0.02, 1.25, 0]), add(TA, [-0.32, 1.38, -1.9]), add(TA, [0.02, 1.38, 0]), [54, 50], {
      r: [-6, 1]
    })
  });
  pregunta(60.73, 61.93, 'te animas', {
    mira: add(TA, [0.85, 1.55, -1.8]),
    cam: cam4(add(TA, [1.25, 1.30, -2.1]), add(TA, [0.05, 1.25, 0]), add(TA, [0.85, 1.45, -1.75]), add(TA, [0.04, 1.36, 0]), [52, 48], {
      r: [5, 0]
    })
  });
  pregunta(61.93, 62.90, 'en el desierto', {
    mira: add(TA, [-0.28, 1.58, -1.2]),
    cara: {
      cejas: 0.2
    },
    cam: cam4(add(TA, [-0.42, 1.48, -1.55]), add(TA, [0.0, 1.50, 0]), add(TA, [-0.28, 1.55, -1.25]), add(TA, [0.0, 1.54, 0]), [47, 44], {
      r: [-3, 1]
    })
  });
  pregunta(62.90, 64.47, 'te leo', {
    mira: add(TA, [0.10, 1.58, -1.0]),
    g: 'mano',
    cara: {
      cejas: 0.05,
      feliz: true
    },
    cam: cam4(add(TA, [0.24, 1.52, -1.20]), add(TA, [0.0, 1.60, 0]), add(TA, [0.10, 1.58, -0.98]), add(TA, [0.0, 1.64, 0]), [46, 43], {
      r: [2, 0]
    })
  });

  /* ---------------- los rotulos y el sonido ---------------- */
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Sandboarding en Huacachina (cine 3D)',
    etapasDe: 4,
    etapaPre: 'ETAPA ',
    paso: 'arena',
    accion: 1.95,
    escenas: [{
      nombre: 'gancho',
      dur: 5.27,
      vo: 'Si estás loco y algún día quieres hacer sandboarding en las dunas de Perú, mira este video.'
    }, {
      nombre: 'el mundial',
      dur: 9.66,
      vo: 'En las dunas de Huacachina, en Perú, se celebró un mundial de sandboarding con cuatro modalidades profesionales junto al oasis de Huacachina.'
    }, {
      nombre: 'etapa 1',
      dur: 8.86,
      vo: 'Etapa 1. Eslalón paralelo. Dos competidores salen a la vez por líneas separadas y van esquivando puertas hasta la meta.'
    }, {
      nombre: 'etapa 2',
      dur: 8.07,
      vo: 'Etapa 2. Boardercross. Aquí compartes la bajada con otros riders, peleando curvas, peraltes y rebufos en grupo.'
    }, {
      nombre: 'etapa 3',
      dur: 9.90,
      vo: 'Etapa 3, Slopestyle. A lo largo de la bajada vas encadenando trucos en los obstáculos que te vas encontrando: giros y apoyos a lo largo de la pendiente.'
    }, {
      nombre: 'etapa 4',
      dur: 7.96,
      vo: 'Etapa 4, Big jump. Tomas una rampa para lanzar altura y hacer maniobras en el aire antes de clavarte en la arena.'
    }, {
      nombre: 'la laguna',
      dur: 7.52,
      vo: 'Todo esto ocurre rodeando la laguna natural de Huacachina en pleno desierto donde el calor y la arena pegan fuerte.'
    }, {
      nombre: 'la verdad',
      dur: 2.42,
      vo: 'La verdad, una verdadera locura.'
    }, {
      nombre: 'pregunta',
      dur: 4.81,
      vo: 'Y tú, ¿te animas a hacer sandboarding en el desierto? Te leo en los comentarios.'
    }],
    etapas: [[15.02, 17.5, 1, 'ESLALON PARALELO', 60], [23.87, 25.78, 2, 'BOARDERCROSS', 64], [31.95, 33.68, 3, 'SLOPESTYLE', 66], [41.85, 43.58, 4, 'BIG JUMP', 70]],
    rotulos: [[0.05, 0.75, '¿ESTÁS *LOCO*?', 1.3], [2.16, 2.84, '*SANDBOARDING*', 1.2], [2.92, 4.12, 'LAS DUNAS DE *PERÚ*', 1.0], [5.36, 7.45, '*HUACACHINA*', 1.25], [7.66, 9.2, 'UN *MUNDIAL*', 1.2], [12.85, 14.85, 'JUNTO AL *OASIS*', 1.1], [17.7, 19.45, '*DOS* A LA VEZ', 1.2], [19.65, 21.1, 'LÍNEAS *SEPARADAS*', 1.0], [21.3, 22.9, '*PUERTAS*', 1.35], [25.95, 28.6, 'EN *GRUPO*', 1.3], [28.78, 29.97, '*PERALTES*', 1.3], [30.13, 31.78, 'EL *REBUFO*', 1.25], [33.85, 36.0, '*TRUCOS*', 1.35], [36.2, 38.3, '*OBSTÁCULOS*', 1.2], [38.45, 39.1, '*GIROS*', 1.4], [39.23, 41.68, 'Y *APOYOS*', 1.3], [43.75, 45.65, '*ALTURA*', 1.4], [45.85, 47.42, 'EN EL *AIRE*', 1.3], [47.6, 49.62, 'A LA *ARENA*', 1.25], [49.85, 52.8, 'LA *LAGUNA*', 1.25], [53.0, 55.02, 'PLENO *DESIERTO*', 1.1], [55.2, 57.14, 'CALOR Y *ARENA*', 1.1], [57.4, 59.56, 'UNA *LOCURA*', 1.25], [60.0, 62.8, '¿TE *ANIMAS*?', 1.3], [63.05, 64.4, 'TE LEO *ABAJO*', 1.2]],
    fichas: [[7.75, 10.25, 'COPA DEL MUNDO · JUNIO DE 2017', 'amarillo']],
    claves: {
      loco: 'rojo',
      sandboarding: 'amarillo',
      dunas: 'amarillo',
      'perú': 'amarillo',
      huacachina: 'amarillo',
      mundial: 'amarillo',
      cuatro: 'amarillo',
      oasis: 'verde',
      'eslalón': 'amarillo',
      dos: 'amarillo',
      separadas: 'amarillo',
      puertas: 'rojo',
      meta: 'verde',
      boardercross: 'amarillo',
      curvas: 'amarillo',
      peraltes: 'amarillo',
      rebufos: 'rojo',
      slopestyle: 'amarillo',
      trucos: 'amarillo',
      'obstáculos': 'rojo',
      giros: 'amarillo',
      apoyos: 'amarillo',
      big: 'amarillo',
      jump: 'amarillo',
      rampa: 'amarillo',
      altura: 'amarillo',
      aire: 'amarillo',
      clavarte: 'rojo',
      arena: 'amarillo',
      laguna: 'verde',
      desierto: 'rojo',
      calor: 'rojo',
      locura: 'rojo',
      animas: 'amarillo',
      comentarios: 'amarillo'
    },
    suena: C.suenaCortes(Z.TOMAS, [['whoosh', 0.02, 0.5], ['arena', 0.04, 0.6], ['viento', 0.1, 0.25], ['whoosh', 0.78, 0.38], ['arena', 0.82, 0.6], ['whoosh', 1.50, 0.34], ['arena', 1.52, 0.7], ['whoosh', 2.14, 0.45], ['viento', 2.2, 0.3], ['whoosh', 2.86, 0.38], ['arena', 2.95, 0.45], ['whoosh', 3.66, 0.3], ['arena', 3.7, 0.3], ['whoosh', 4.15, 0.36], ['arena', 4.17, 0.7], ['pop', 4.32, 0.35], ['whoosh', 5.23, 0.36], ['viento', 5.4, 0.16], ['whoosh', 7.51, 0.36], ['publico', 7.6, 0.7], ['bien', 8.6, 0.25], ['whoosh', 10.31, 0.34], ['pop', 10.47, 0.5], ['pop', 10.81, 0.5], ['pop', 11.15, 0.5], ['pop', 11.49, 0.5], ['whoosh', 12.71, 0.32], ['agua', 13.0, 0.14], ['whoosh', 14.89, 0.38], ['publico', 15.0, 0.35], ['ding', 15.55, 0.3], ['bocina', 16.14, 0.25], ['arena', 16.2, 0.5], ['whoosh', 17.56, 0.4], ['arena', 17.7, 0.5], ['arena', 18.7, 0.45], ['whoosh', 19.51, 0.36], ['arena', 19.7, 0.35], ['whoosh', 21.16, 0.4], ['arena', 21.6, 0.5], ['golpe', 22.32, 0.6], ['arena', 22.36, 0.6], ['whoosh', 22.96, 0.4], ['publico', 23.0, 0.6], ['whoosh', 23.75, 0.42], ['bocina', 24.39, 0.25], ['arena', 24.45, 0.6], ['whoosh', 25.81, 0.4], ['arena', 26.0, 0.5], ['arena', 27.1, 0.45], ['whoosh', 28.66, 0.42], ['arena', 28.9, 0.7], ['whoosh', 30.01, 0.4], ['viento', 30.1, 0.4], ['arena', 30.4, 0.4], ['whoosh', 31.0, 0.35], ['whoosh', 31.82, 0.38], ['arena', 32.2, 0.3], ['whoosh', 33.71, 0.4], ['madera', 34.2, 0.5], ['whoosh', 34.4, 0.45], ['arena', 35.5, 0.6], ['whoosh', 36.06, 0.36], ['madera', 36.8, 0.6], ['madera', 37.3, 0.3], ['arena', 38.0, 0.45], ['whoosh', 38.36, 0.5], ['whoosh', 38.75, 0.4], ['whoosh', 39.11, 0.36], ['metal', 40.0, 0.4], ['chirrido', 40.1, 0.10], ['arena', 41.3, 0.45], ['whoosh', 41.72, 0.38], ['viento', 41.8, 0.3], ['arena', 43.0, 0.4], ['whoosh', 43.61, 0.4], ['madera', 44.4, 0.5], ['whoosh', 44.9, 0.6], ['publico', 45.0, 0.5], ['whoosh', 45.71, 0.35], ['viento', 45.8, 0.35], ['whoosh', 47.46, 0.4], ['golpe', 48.23, 0.9], ['arena', 48.25, 0.9], ['publico', 48.5, 0.6], ['whoosh', 49.68, 0.34], ['viento', 49.9, 0.14], ['whoosh', 52.88, 0.4], ['kart', 52.95, 0.32], ['arena', 53.3, 0.6], ['golpe', 54.25, 0.5], ['arena', 54.3, 0.6], ['whoosh', 55.08, 0.4], ['viento', 55.1, 0.55], ['arena', 55.6, 0.35], ['viento', 56.2, 0.45], ['whoosh', 57.2, 0.36], ['whoosh', 57.95, 0.35], ['bien', 58.4, 0.3], ['whoosh', 59.62, 0.32], ['pop', 59.80, 0.35], ['viento', 60.0, 0.12], ['pop', 63.05, 0.3]], 0.2)
  });
})(window);
