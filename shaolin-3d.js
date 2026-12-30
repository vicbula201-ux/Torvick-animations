/* GENERADO por compilar.js desde shaolin-3d.jsx — no editar a mano. */
/* ============================================================
   ENTRENAR COMO UN MONJE SHAOLIN (diciembre de 2026) — id: shaolin-3d
   Una clase en Dengfeng (China), con la voz de Victor. El patio, la tunica y las posturas estan en cine-templo.jsx.
   Las cinco posturas son las de la forma Wu Bu Quan: arco, caballo, descanso, rasante y vacia (aca, la version para aprender).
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
  var NAR = 0xF2A21C,
    GRI = 0x9CA3A8,
    GRP = 0x7E868C,
    NE = 0x17181B,
    RO = 0xE03A2F,
    OC = 0xC96F24;
  var k = C.kit('shaolin-3d', C.monje(NAR, 0xE08E14, RO)),
    Z = k.Z,
    TOR = k.TOR,
    voz = k.voz;
  function de(o) {
    return Object.assign({}, TOR, o);
  }
  var MON = [C.monje(GRI, GRP, NE), C.monje(OC, 0xB05F1C, NE), C.monje(GRI, OC, NE)].map(function (m) {
      return Object.assign(m, {
        lejos: true
      });
    }),
    MAE = C.monje(0x7A3A22, 0x5C2C1C, 0xD9A93A, {
      manoL: 'relajada',
      manoR: 'relajada'
    });
  var FIJO = function (t) {
      return {
        boca: 'seria',
        cejas: 0.55,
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
    CALMA = function (t) {
      return {
        boca: 'seria',
        cejas: 0,
        parpado: 0.94
      };
    },
    FEL = function (t) {
      return {
        boca: 'sonrisa',
        feliz: true,
        alza: 0.4,
        parpado: C.parpado(t, 0.1)
      };
    },
    SOPLA = function (t) {
      return {
        boca: 'o',
        abre: 0.22,
        cejas: 0,
        parpado: 0.9
      };
    },
    SUSTO = function (t) {
      return {
        boca: 'abierta',
        abre: 0.75,
        alza: 0.9,
        cejas: -0.2,
        parpado: 0
      };
    };
  function toma(a, b, n, q) {
    k.plano(a, b, n, 'tarima', Object.assign({
      sinSitio: true,
      lugar: C.TEMPLO.lugar(),
      luz: LUZ.templo,
      sombraR: 3,
      desde: 0
    }, q, {
      obj: function (ob, u, t, F, qq) {
        G.patioTemplo(ob, t, q.patio);
        if (q.obj) q.obj(ob, u, t, F, qq);
      },
      polvo: function (e, u, t, F) {
        C.humoInc(e, t);
        C.hojas(e, t, q.hojas || [0, 0, -4.5], 22);
        if (q.polvo) q.polvo(e, u, t, F);
      }
    }));
  }
  function cam(p, m, p2, m2, f, o) {
    o = o || {};
    return function (q, t) {
      var e = suave(-0.08, 1.08, q),
        h = C.mano(t, o.mano == null ? 0.012 : o.mano, Math.abs(p[0] * 7 + p[2])),
        c = add(mez(p, p2, e), h),
        d = mez(m, m2, e),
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
  function giro(r0, g0, y0, r1, g1, y1, m0, m1, f, c) {
    c = c || [0, 0, 0];
    return function (q, t) {
      var e = suave(-0.05, 1.05, q),
        g = lerp(g0, g1, e) * C.G2R,
        r = lerp(r0, r1, e),
        p = add(c, [Math.sin(g) * r, lerp(y0, y1, e), Math.cos(g) * r]);
      return {
        p: add(p, C.mano(t, 0.012, g0)),
        m: add(c, mez(m0, m1, e)),
        fov: Array.isArray(f) ? lerp(f[0], f[1], e) : f,
        libre: true,
        ap: 0.0045
      };
    };
  }
  // la fila de monjes detras; pose(u, i) la misma para todos, con un pelo de atraso
  function coro(L, pose, cara) {
    return L.map(function (p, i) {
      return {
        modelo: MON[i % 3],
        lejos: true,
        cara: cara || FIJO,
        pose: function (u) {
          return pose(u - 0.05 * (i % 3), p, i);
        }
      };
    });
  }
  var F5 = [[-1.75, 0, -1.9], [1.75, 0, -1.9], [-3.4, 0, -3.7], [0, 0, -3.9], [3.4, 0, -3.7]];
  function cad(L, o) {
    return function (u, p, i) {
      return C.cadena(u, L, Object.assign({
        p: Array.isArray(p) ? p : [0, 0, 0],
        rumbo: 0
      }, o));
    };
  }

  /* 1 · EL GANCHO */
  toma(0, 2.28, 'estas loco', {
    cara: ESF,
    pose: cad([[0, 'base'], [0.25, 'rodilla', 0.42], [0.67, 'patada', 0.34], [1.75, 'rodilla', 0.4]]),
    polvo: function (e, u) {
      for (var i = 0; i < 16; i++) {
        var x = u - 0.72;
        if (x > 0 && x < 0.7) e(-0.09 + (azar(i) - 0.5) * 0.9 * (0.4 + x), 0.04 + 0.3 * x * azar(i * 3), (azar(i * 5) - 0.5) * 0.9 * (0.4 + x), 0.10 + 0.2 * x, i, 1, 0, i, 0.80, 0.74, 0.64, 0.24 * (1 - x / 0.7));
      }
    },
    cam: cam([2.6, 0.55, 2.3], [0, 1.15, 0.15], [2.2, 0.42, 2.6], [0, 1.22, 0.2], [52, 50], {
      r: [-5, 2]
    })
  });
  toma(2.28, 3.62, 'como un monje', {
    figs: [{
      modelo: TOR,
      cara: ESF,
      pose: cad([[0, 'caballo'], [0.28, 'golpe', 0.22]])
    }].concat(coro(F5, cad([[0, 'caballo'], [0.28, 'golpe', 0.22]]))),
    sombraR: 6,
    cam: cam([-2.4, 1.3, 4.0], [0, 0.95, -0.8], [-1.7, 1.15, 3.6], [0, 1.0, -0.8], [54, 52], {
      r: [3, -1]
    })
  });
  toma(3.62, 5.45, 'mira este video', {
    modelo: de({
      manoL: 'abierta'
    }),
    cara: function (t) {
      return {
        boca: 'sonrisa',
        cejas: 0.3,
        parpado: C.parpado(t, 0.5)
      };
    },
    pose: function (u) {
      return C.cadena(u, [[0, 'saludo']], {
        p: [0, 0, 0],
        rumbo: 0,
        cab: 9 * suave(0.3, 0.7, u) - 9 * suave(1.0, 1.4, u),
        dobla: 8 * suave(0.3, 0.7, u) - 8 * suave(1.0, 1.4, u)
      });
    },
    cam: cam([0.6, 1.42, 2.3], [0, 1.32, 0], [0.3, 1.46, 1.95], [0, 1.38, 0], [46, 43], {
      r: [-2, 1]
    })
  });

  /* 2 · DENGFENG */
  var PG = [[-7, 26, 5, 1.0], [-3.2, 29.5, 6, 1.15], [1.4, 26.5, 4, 0.9], [5.2, 30, 6, 1.2], [9, 26.5, 5, 1.0], [-10.5, 31, 4, 1.0], [-0.8, 34, 6, 1.25], [12.5, 32, 5, 1.05], [-6.5, 36, 5, 1.1], [6, 37, 4, 1.0]];
  toma(5.45, 7.35, 'dengfeng china', {
    figs: [],
    luz: LUZ.temploAlba,
    sombraR: 12,
    sombra: function () {
      return [2, 0, 30, 12];
    },
    hojas: [0, 0, 28],
    obj: function (ob) {
      PG.forEach(function (q, i) {
        G.pagoda(ob, 'pg' + i, [q[0], C.TEMPLO.alto(q[0], q[1]), q[1]], q[2], q[3]);
      });
    },
    cam: cam([9, C.TEMPLO.alto(9, 46) + 2.6, 46], [0, 7.2, 10], [4, 12.5, 48], [0, 5.0, 0], [54, 56], {
      r: [-3, 0],
      ap: 0.002
    })
  });
  toma(7.35, 9.74, 'aprender kung fu', {
    figs: [{
      modelo: TOR,
      cara: FIJO,
      pose: cad([[0, 'caballo'], [0.45, 'palmas', 0.5], [1.5, 'golpe', 0.3]])
    }].concat(coro(F5, cad([[0, 'caballo'], [0.45, 'palmas', 0.5], [1.5, 'golpe', 0.3]]))),
    sombraR: 7,
    cam: giro(9.5, 34, 5.2, 7.6, 8, 3.2, [0, 0.8, -1.5], [0, 0.95, -1.5], [52, 50])
  });

  /* 3 · ETAPA 1: RESPIRAR */
  var CH = function (a) {
      return function (u, p) {
        return C.chi(a + u, {
          p: Array.isArray(p) ? p : [0, 0, 0],
          rumbo: 0
        });
      };
    },
    ABI = de({
      manoL: 'abierta',
      manoR: 'abierta'
    });
  function vaho(e, u, t, F) {
    C.aliento(e, u, F[0], {
      f: 0.40,
      k: 1.3
    });
  }
  toma(9.74, 12.45, 'respiracion', {
    figs: [{
      modelo: ABI,
      cara: CALMA,
      pose: CH(0.2)
    }].concat(coro(F5, CH(0.2), CALMA)),
    luz: LUZ.temploAlba,
    sombraR: 6,
    cam: cam([-3.4, 1.4, 4.4], [0.1, 1.05, -0.9], [-2.2, 1.6, 4.9], [0, 1.15, -0.9], [52, 52], {
      r: [-2, 0]
    })
  });
  toma(12.45, 15.15, 'aire consciente', {
    modelo: ABI,
    luz: LUZ.temploAlba,
    cara: function (t) {
      return Math.sin((t - 9.54) / 5.2 * 6.2832) < 0 ? SOPLA(t) : CALMA(t);
    },
    pose: CH(2.91),
    polvo: vaho,
    cam: cam([0.75, 1.38, 2.5], [0, 1.28, 0.05], [0.40, 1.44, 2.1], [0, 1.36, 0.05], [46, 43], {
      r: [2, 0]
    })
  });
  toma(15.15, 17.40, 'movimientos lentos', {
    modelo: ABI,
    luz: LUZ.temploAlba,
    cara: CALMA,
    pose: CH(5.61),
    polvo: vaho,
    cam: giro(3.3, 62, 0.7, 3.3, 24, 1.1, [0, 1.05, 0], [0, 1.10, 0], [50, 48])
  });
  toma(17.40, 19.09, 'cuerpo y control', {
    modelo: ABI,
    luz: LUZ.temploAlba,
    cara: CALMA,
    pose: CH(7.86),
    cam: cam([-1.35, 1.15, 2.45], [0, 1.26, 0.15], [-1.0, 1.25, 2.3], [0, 1.32, 0.12], [46, 44], {
      r: [-4, 0]
    })
  });

  /* 4 · ETAPA 2: EL CABALLO */
  toma(19.09, 21.85, 'baja al caballo', {
    cara: FIJO,
    pose: cad([[0, 'base'], [0.75, 'caballo', 0.95]]),
    cam: cam([0.2, 1.05, 4.0], [0, 1.0, 0], [0, 0.70, 3.6], [0, 0.85, 0], [48, 46])
  });
  toma(21.85, 26.10, 'la mas conocida', {
    figs: [{
      modelo: TOR,
      cara: FIJO,
      pose: cad([[0, 'caballo'], [1.6, 'palmas', 0.8]])
    }].concat(coro(F5.slice(0, 4), cad([[0, 'caballo'], [1.6, 'palmas', 0.8]]))),
    sombraR: 6,
    cam: giro(4.1, -52, 1.5, 3.5, -8, 0.8, [0, 0.85, -0.4], [0, 0.90, -0.2], [52, 50])
  });
  // montado: la pelvis sobre la manta; despues el caballo se va y el queda ahi
  var MONT = {
    o: [0, 1.545, 0],
    pe: [4, 0, 0],
    ab: [2, 0, 0],
    to: [-2, 0, 0],
    ca: [-2, 0, 0],
    L: [0.44, 0.10, 16, 0, 0.93],
    kL: [0.6, 0.25, 1],
    R: [-0.44, 0.10, -16, 0, 0.93],
    kR: [-0.6, 0.25, 1],
    mL: [[0.09, 1.66, 0.36], [0.6, -0.9, -0.2], [-0.12, 0.05, 1], [-0.2, 1, 0]],
    mR: [[-0.09, 1.66, 0.36], [-0.6, -0.9, -0.2], [0.12, 0.05, 1], [0.2, 1, 0]]
  };
  function troto(u) {
    return 0.022 * Math.sin(u * 5.2);
  }
  function sube(A, y) {
    return Object.assign({}, A, {
      o: add(A.o, [0, y, 0]),
      L: [A.L[0], A.L[1], A.L[2], A.L[3], (A.L[4] == null ? 0.088 : A.L[4]) + y],
      R: [A.R[0], A.R[1], A.R[2], A.R[3], (A.R[4] == null ? 0.088 : A.R[4]) + y],
      mL: [add(A.mL[0], [0, y, 0])].concat(A.mL.slice(1)),
      mR: [add(A.mR[0], [0, y, 0])].concat(A.mR.slice(1))
    });
  }
  toma(26.10, 29.18, 'montado', {
    cara: FEL,
    pose: function (u) {
      return C.postura(u, sube(MONT, troto(u)), {
        p: [0, 0, 0],
        rumbo: 0
      });
    },
    sombraR: 4,
    obj: function (ob, u) {
      G.caballo(ob, 'cab', C.Mr([0, troto(u) * 0.6, 0], 0.6 * Math.sin(u * 5.2 + 0.6), 0, 0));
    },
    cam: giro(5.2, 62, 1.1, 4.8, 34, 1.4, [0, 1.35, 0.25], [0, 1.42, 0.25], [52, 50])
  });
  toma(29.18, 31.45, 'sin caballo', {
    cara: function (t) {
      var u = t - 29.18;
      return u < 0.62 ? FEL(t) : u < 1.25 ? SUSTO(t) : ESF(t);
    },
    sombraR: 4,
    pose: function (u) {
      var e = suave(0.98, 1.24, u),
        A = sube(C.KUNG.caballo, 0);
      return C.postura(u, C.entre(sube(MONT, troto(Math.min(u, 0.6))), A, e), {
        p: [0, 0, 0],
        rumbo: 0,
        hunde: 0.05 * Math.max(0, suave(1.18, 1.28, u) - suave(1.30, 1.62, u))
      });
    },
    obj: function (ob, u) {
      var s = 1 - suave(0.56, 0.76, u);
      if (s > 0.03) G.caballo(ob, 'cab', new global.THREE.Matrix4().multiplyMatrices(C.Mr([0, 1.1 * (1 - s), 0], 0, 0, 0), new global.THREE.Matrix4().makeScale(s, s, s)));
    },
    polvo: function (e, u) {
      var i,
        x = u - 0.62,
        y = u - 1.22;
      if (x > 0 && x < 0.6) for (i = 0; i < 34; i++) {
        var a = azar(i) * 6.283,
          r = (0.3 + 1.1 * azar(i * 3)) * (0.5 + x);
        e(Math.sin(a) * r * 0.6, 0.5 + 1.1 * azar(i * 5) + 0.3 * x, Math.cos(a) * r, 0.22 + 0.3 * x, i, 1, 0, i, 0.95, 0.93, 0.88, 0.42 * (1 - x / 0.6));
      }
      if (y > 0 && y < 0.7) for (i = 0; i < 26; i++) {
        var b = i / 26 * 6.283;
        e(Math.sin(b) * (0.5 + 1.2 * y), 0.06 + 0.25 * y, Math.cos(b) * (0.3 + 1.2 * y), 0.12 + 0.24 * y, i, 1, 0, i, 0.80, 0.74, 0.64, 0.30 * (1 - y / 0.7));
      }
    },
    cam: cam([3.0, 1.25, 3.7], [0, 1.30, 0.1], [2.6, 0.85, 3.5], [0, 0.90, 0.1], [52, 48], {
      r: [0, -2]
    })
  });
  toma(31.45, 34.68, 'tension', {
    cara: ESF,
    sudor: 1,
    pose: function (u) {
      return C.cadena(u, [[0, 'caballo']], {
        p: [0, 0, 0],
        rumbo: 0,
        tiembla: 0.7 * suave(0.6, 2.4, u)
      });
    },
    cam: cam([-1.35, 0.55, 2.55], [0, 0.78, 0.05], [-0.75, 0.62, 2.35], [0, 0.88, 0.05], [50, 46], {
      r: [4, -1]
    })
  });

  /* 5 · ETAPA 3: PIERNAS Y PATADAS */
  toma(34.68, 37.85, 'trabajo de piernas', {
    figs: [{
      modelo: TOR,
      cara: FIJO,
      pose: cad([[0, 'base'], [0.55, 'arco', 0.6], [1.75, 'base', 0.5], [2.25, 'rodilla', 0.35], [2.6, 'patada', 0.3]])
    }].concat(coro(F5.slice(0, 2), cad([[0, 'base'], [0.55, 'arco', 0.6], [1.75, 'base', 0.5], [2.25, 'rodilla', 0.35], [2.6, 'patada', 0.3]]))),
    sombraR: 5,
    cam: cam([3.6, 1.1, 2.6], [0, 0.95, -0.1], [3.1, 0.9, 3.1], [0, 1.08, -0.1], [52, 52], {
      r: [-3, 1]
    })
  });
  function esp(A) {
    var f = function (v) {
        return [-v[0]].concat(v.slice(1));
      },
      g = function (v) {
        return [v[0], -v[1], -v[2]];
      },
      pi = function (v) {
        return [-v[0], v[1], -v[2]].concat(v.slice(3));
      };
    return {
      o: f(A.o),
      pe: g(A.pe),
      ab: g(A.ab),
      to: g(A.to),
      ca: g(A.ca),
      L: pi(A.R),
      kL: f(A.kR),
      R: pi(A.L),
      kR: f(A.kL),
      mL: A.mR.map(f),
      mR: A.mL.map(f)
    };
  }
  C.KUNG.rasanteD = C.KUNG.rasanteD || esp(C.KUNG.rasante);
  C.KUNG.rodillaD = C.KUNG.rodillaD || esp(C.KUNG.rodilla);
  C.KUNG.patadaD = C.KUNG.patadaD || esp(C.KUNG.patada);
  toma(37.85, 41.65, 'de un lado a otro', {
    modelo: de({
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    cara: FIJO,
    pose: cad([[0, 'caballo'], [0.45, 'rasante', 0.7], [1.55, 'caballo', 0.45], [2.0, 'rasanteD', 0.7], [3.2, 'caballo', 0.6]]),
    sudor: 1,
    cam: cam([0.5, 0.75, 4.1], [0, 0.78, 0], [-0.4, 0.60, 3.8], [0, 0.80, 0], [52, 50], {
      r: [3, -3]
    })
  });
  toma(41.65, 44.18, 'patadas', {
    modelo: de({
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    cara: ESF,
    pose: cad([[0, 'rodilla'], [0.12, 'patada', 0.32], [0.80, 'rodilla', 0.28], [1.08, 'base', 0.24], [1.32, 'rodillaD', 0.24], [1.56, 'patadaD', 0.30]]),
    cam: cam([-2.7, 0.60, 2.7], [0, 1.05, 0.15], [-2.4, 0.50, 2.9], [0, 1.15, 0.15], [54, 52], {
      r: [-4, 2]
    })
  });

  /* 6 · ETAPA 4: LAS CINCO POSTURAS (una sola forma, vista desde tres lados) */
  var WU = [[44.0, 'base'], [45.25, 'arco', 0.62], [46.90, 'caballo', 0.70], [48.55, 'descanso', 0.70], [50.20, 'rasante', 0.70], [51.85, 'vacia', 0.75]];
  function wu(a, b, n, L, c) {
    toma(a, b, n, {
      luz: LUZ.temploTarde,
      sombraR: L.length ? 6 : 3,
      figs: [{
        modelo: de({
          manoL: 'abierta',
          manoR: 'abierta'
        }),
        cara: FIJO,
        sudor: 1,
        pose: function (u) {
          return C.cadena(a + u, WU, {
            p: [0, 0, 0],
            rumbo: 0
          });
        }
      }].concat(coro(L, function (u, p) {
        return C.cadena(a + u, WU, {
          p: p,
          rumbo: 0
        });
      })),
      cam: c
    });
  }
  wu(44.18, 46.90, 'cinco posturas', F5, cam([-3.6, 1.7, 4.4], [0, 1.0, -0.7], [-3.0, 1.3, 3.7], [0, 0.98, -0.4], [54, 50], {
    r: [-3, 1]
  }));
  wu(46.90, 50.20, 'encadenas', [], giro(3.9, 42, 1.0, 3.6, -14, 0.9, [0, 0.85, 0], [0, 0.82, 0], [52, 50]));
  wu(50.20, 53.42, 'de manera fluida', F5.slice(0, 2), giro(4.2, -34, 0.65, 3.8, 14, 1.0, [0, 0.72, -0.1], [0, 0.95, 0], [54, 50]));

  /* 7 · Y OTRA VEZ */
  var PM = [-1.02, 0, 0.30];
  function maestro(o) {
    return {
      modelo: MAE,
      cara: function (t) {
        return {
          boca: 'seria',
          cejas: 0.7,
          parpado: 0.25 + 0.75 * C.parpado(t, 3)
        };
      },
      pose: function (u) {
        var p = C.parado(u + 2, {
            p: PM,
            rumbo: 62,
            ancho: 0.13
          }),
          s = C.sitio(PM, 62),
          e = o ? suave(o, o + 0.35, u) : 0,
          b = 0.03 * Math.sin(u * 7);
        C.lleva(p, 'R', mez(s.w(-0.20, 0.90, 0.14), s.w(-0.16, 1.16 + b, 0.52), e), 1, {
          polo: s.d(-0.6, -1, -0.4),
          dedos: s.d(0, lerp(-1, -0.45, e), lerp(0.2, 0.9, e)),
          pulgar: s.d(lerp(0.3, 1, e), 0.2, lerp(1, 0, e))
        });
        return p;
      }
    };
  }
  toma(53.42, 56.15, 'crees que terminaste', {
    luz: LUZ.temploTarde,
    figs: [{
      modelo: de({
        manoL: 'abierta'
      }),
      cara: FEL,
      sudor: 1,
      pose: cad([[0, 'vacia'], [0.35, 'saludo', 0.7]])
    }, maestro(0)],
    sombraR: 4,
    cam: cam([0.7, 1.40, 4.3], [-0.48, 1.10, 0.1], [0.35, 1.42, 3.9], [-0.48, 1.14, 0.1], [50, 48], {
      r: [2, 0]
    })
  });
  toma(56.15, 59.45, 'volver a la primera', {
    luz: LUZ.temploTarde,
    figs: [{
      modelo: TOR,
      sudor: 1,
      cara: function (t) {
        return t < 57.4 ? SUSTO(t) : {
          boca: 'dientes',
          cejas: -0.5,
          alza: 0.4,
          parpado: 0.3
        };
      },
      pose: cad([[0, 'saludo'], [1.15, 'caballo', 0.95]])
    }, maestro(0.15)],
    sombraR: 4,
    cam: cam([0.9, 1.2, 4.2], [-0.46, 1.06, 0.1], [0.6, 0.95, 4.0], [-0.46, 0.98, 0.1], [52, 50], {
      r: [-2, 1]
    })
  });
  toma(59.45, 62.20, 'temblando', {
    luz: LUZ.temploTarde,
    sudor: 1,
    cara: ESF,
    pose: function (u) {
      return C.cadena(u, [[0, 'caballo']], {
        p: [0, 0, 0],
        rumbo: 0,
        tiembla: 1.5,
        dobla: 4
      });
    },
    cam: cam([1.25, 0.42, 2.45], [0, 0.66, 0.1], [0.85, 0.55, 2.3], [0, 0.84, 0.05], [52, 48], {
      r: [5, -2],
      mano: 0.022
    })
  });
  toma(62.20, 63.55, 'la verdad', {
    luz: LUZ.temploTarde,
    sombraR: 7,
    figs: [{
      modelo: TOR,
      cara: ESF,
      sudor: 1,
      pose: function (u) {
        return C.cadena(u, [[0, 'caballo'], [0.6, 'palmas', 0.7]], {
          p: [0, 0, 0],
          rumbo: 0,
          tiembla: 1.0
        });
      }
    }].concat(coro(F5, cad([[0, 'caballo'], [0.6, 'palmas', 0.7]]))),
    cam: giro(4.6, 24, 1.1, 6.6, 34, 3.0, [0, 0.9, -0.8], [0, 1.05, -1.6], [52, 54])
  });
  // sin levantarse del caballo, le da vueltas al dedo al lado de la sien: estas loco (pedido de Victor, para todos los videos)
  toma(63.55, 64.99, 'completa locura', {
    luz: LUZ.temploTarde,
    modelo: de({
      manoR: 'senala'
    }),
    sudor: 1,
    cara: function (t) {
      return {
        boca: 'dientes',
        cejas: 0.1,
        alza: 0.45,
        parpado: C.parpado(t, 0.4)
      };
    },
    pose: function (u) {
      return C.loco(C.cadena(u, [[0, 'caballo']], {
        p: [0, 0, 0],
        rumbo: 0,
        tiembla: 0.8
      }), u, suave(-0.15, 0.32, u), {});
    },
    cam: cam([-0.55, 1.02, 2.75], [0, 0.98, 0], [-0.35, 1.08, 2.35], [0, 1.04, 0], [48, 45], {
      r: [-2, 1]
    })
  });

  /* 8 · LA PREGUNTA */
  function pregunta(a, b, n, c, f, g, cej) {
    toma(a, b, n, {
      luz: LUZ.temploTarde,
      modelo: de({
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      sudor: 1,
      cara: function (t) {
        return k.boca(t, cej);
      },
      pose: function (u) {
        var t = a + u,
          p = C.parado(t, {
            p: [0, 0, 0],
            rumbo: 4,
            ancho: 0.15
          });
        return C.gesto(p, t, voz(t), g, 4, {
          gira: -2
        });
      },
      cam: cam(c[0], c[1], c[2], c[3], f, {
        r: c[4],
        mano: 0.012
      })
    });
  }
  pregunta(64.99, 68.62, 'aguantarias', [[-0.55, 1.35, 2.95], [0, 1.36, 0], [-0.32, 1.44, 2.35], [0, 1.44, 0], [-2, 1]], [48, 45], 'explica', {
    cejas: 0.15
  });
  pregunta(68.62, 69.90, 'te leo', [[0.42, 1.52, 2.0], [0, 1.50, 0], [0.30, 1.54, 1.75], [0, 1.52, 0], [1, 0]], 43, 'mano', {
    cejas: 0.05,
    feliz: true
  });
  var N5 = ['ARCO', 'CABALLO', 'DESCANSO', 'RASANTE', 'VACÍA'];
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Entrenar como un monje Shaolin (cine 3D)',
    etapasDe: 4,
    etapaPre: 'ETAPA ',
    paso: 'arena',
    accion: 2.03,
    escenas: [{
      nombre: 'gancho',
      dur: 4.75,
      vo: 'Si estás loco y algún día quieres entrenar como un monje Shaolin, mira este video.'
    }, {
      nombre: 'dengfeng',
      dur: 4.99,
      vo: 'En Dengfeng, China, hay escuelas donde puedes aprender este estilo de Kung Fu.'
    }, {
      nombre: 'etapa 1',
      dur: 9.35,
      vo: 'Primera etapa, respiración y chi kung. Empiezas con trabajo de respiración consciente y movimientos lentos para activar el cuerpo y el control.'
    }, {
      nombre: 'etapa 2',
      dur: 15.59,
      vo: 'Etapa 2, postura del caballo. Esta es una de las posiciones más conocidas de los monjes Shaolin, la del caballo. Imagínate que estás montado en un caballo. Ahora quita el caballo y quédate ahí sosteniendo la tensión estática con los muslos.'
    }, {
      nombre: 'etapa 3',
      dur: 9.50,
      vo: 'Etapa tres. Trabajo de piernas y patadas. Aquí realizas desplazamientos, cambios de peso de un lado a otro y patadas sin perder el equilibrio.'
    }, {
      nombre: 'etapa 4',
      dur: 9.24,
      vo: 'Etapa 4. Secuencia de cinco posturas. Aquí encadenas cinco posturas básicas coordinando tus piernas y tus brazos de manera fluida.'
    }, {
      nombre: 'otra vez',
      dur: 11.57,
      vo: 'Cuando crees que ya terminaste, lo que tienes que hacer es volver a la primera postura cuando ya tienes las piernas cansadas y temblando, la verdad, una completa locura.'
    }, {
      nombre: 'pregunta',
      dur: 4.91,
      vo: 'Y tú, ¿crees que aguantarías un entrenamiento de los monjes Shaolin? Te leo en los comentarios.'
    }],
    etapas: [[9.79, 12.37, 1, 'CHI KUNG', 78], [19.14, 21.77, 2, 'EL CABALLO', 74], [34.73, 37.77, 3, 'PIERNAS', 78], [44.23, 45.35, 4, '5 POSTURAS', 72]],
    rotulos: [[0.05, 2.20, '¿ESTÁS *LOCO*?', 1.3], [2.36, 3.54, 'MONJE *SHAOLIN*', 1.15], [5.53, 7.27, '*DENGFENG*, CHINA', 1.05], [7.43, 9.66, 'APRENDE *KUNG FU*', 1.0], [12.53, 15.07, '*RESPIRA*', 1.35], [15.23, 17.32, 'MUY *LENTO*', 1.25], [17.48, 19.01, 'CUERPO Y *CONTROL*', 1.0], [21.93, 26.02, 'LA MÁS *CONOCIDA*', 1.0], [26.18, 29.10, 'ESTÁS *MONTADO*', 1.05], [29.26, 31.37, '¡SIN *CABALLO*!', 1.15], [31.53, 34.60, 'QUÉDATE *AHÍ*', 1.2], [37.93, 41.57, 'CAMBIA EL *PESO*', 1.05], [41.73, 44.10, 'SIN PERDER EL *EQUILIBRIO*', 0.82]].concat(N5.map(function (n, i) {
      var a = 45.43 + i * 1.65;
      return [a, i === 4 ? 53.34 : a + 1.57, i + 1 + ' · *' + n + '*', 1.2];
    }), [[53.50, 56.07, '¿YA *TERMINASTE*?', 1.05], [56.23, 59.37, '¡OTRA *VEZ*!', 1.35], [59.53, 62.12, 'PIERNAS *TEMBLANDO*', 0.95], [62.28, 64.91, 'COMPLETA *LOCURA*', 1.05], [65.07, 68.54, '¿*AGUANTARÍAS*?', 1.15]]),
    claves: {
      loco: 'rojo',
      shaolin: 'amarillo',
      dengfeng: 'amarillo',
      china: 'amarillo',
      kung: 'amarillo',
      fu: 'amarillo',
      'respiración': 'verde',
      chi: 'amarillo',
      lentos: 'verde',
      cuerpo: 'amarillo',
      control: 'verde',
      caballo: 'amarillo',
      'tensión': 'rojo',
      muslos: 'rojo',
      piernas: 'amarillo',
      patadas: 'rojo',
      peso: 'amarillo',
      equilibrio: 'verde',
      cinco: 'amarillo',
      posturas: 'amarillo',
      brazos: 'amarillo',
      fluida: 'verde',
      terminaste: 'amarillo',
      volver: 'rojo',
      cansadas: 'rojo',
      temblando: 'rojo',
      locura: 'rojo',
      'aguantarías': 'amarillo',
      monjes: 'amarillo',
      comentarios: 'amarillo'
    },
    contadores: [{
      de: 0,
      a: 60,
      unidad: 'S',
      dec: 0,
      cuando: 31.7,
      corre: [31.8, 34.3],
      hasta: 34.6,
      y: 1240,
      px: 190
    }],
    suena: [['whoosh', 0.02, 0.4], ['viento', 0.1, 0.18], ['whoosh', 0.66, 0.5], ['golpe', 0.98, 0.45], ['whoosh', 2.24, 0.36], ['golpe', 2.72, 0.5], ['whoosh', 3.58, 0.34], ['pop', 3.95, 0.35], ['whoosh', 5.41, 0.36], ['campana', 5.55, 0.35], ['whoosh', 7.31, 0.34], ['golpe', 9.1, 0.4], ['whoosh', 9.70, 0.34], ['campana', 9.8, 0.3], ['viento', 9.9, 0.22], ['whoosh', 12.41, 0.26], ['jadeo', 13.6, 0.18], ['whoosh', 15.11, 0.26], ['viento', 15.2, 0.2], ['whoosh', 17.36, 0.26], ['whoosh', 19.05, 0.36], ['golpe', 20.7, 0.4], ['whoosh', 21.81, 0.34], ['whoosh', 26.06, 0.34], ['pasto', 26.4, 0.25], ['pasto', 27.6, 0.25], ['whoosh', 29.14, 0.3], ['pop', 29.76, 0.75], ['golpe', 30.41, 0.7], ['whoosh', 31.41, 0.34], ['jadeo', 32.4, 0.35], ['ding', 34.3, 0.3], ['whoosh', 34.64, 0.36], ['golpe', 35.8, 0.35], ['whoosh', 37.3, 0.45], ['whoosh', 37.81, 0.34], ['arena', 38.4, 0.35], ['arena', 40.0, 0.35], ['whoosh', 41.61, 0.36], ['golpe', 42.05, 0.45], ['whoosh', 43.2, 0.4], ['golpe', 43.5, 0.45], ['whoosh', 44.14, 0.36]].concat([45.7, 47.4, 49.05, 50.7, 52.35].map(function (t) {
      return ['golpe', t, 0.4];
    }), [45.25, 46.86, 48.55, 50.16, 51.85].map(function (t) {
      return ['whoosh', t, 0.36];
    }), [['whoosh', 53.38, 0.34], ['bien', 54.2, 0.25], ['whoosh', 56.11, 0.36], ['error', 56.4, 0.25], ['golpe', 58.2, 0.4], ['whoosh', 59.41, 0.34], ['jadeo', 59.6, 0.45], ['jadeo', 61.0, 0.45], ['whoosh', 62.16, 0.38], ['campana', 62.3, 0.3], ['whoosh', 64.95, 0.34], ['pop', 68.66, 0.3]])
  });
})(window);
