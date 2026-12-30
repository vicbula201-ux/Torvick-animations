/* GENERADO por compilar.js desde decatlon-3d.jsx — no editar a mano. */
/* ============================================================
   DECATLON OLIMPICO (diciembre de 2026) — id: decatlon-3d
   En el estilo cine y con la voz de Victor. El estadio y los gestos de las diez pruebas salen de cine-estadio.jsx.
   Datos (World Athletics): dia 1: 100 m, longitud, bala (7,26 kg), altura y 400 m; dia 2: 110 m vallas, disco (2 kg), pertiga, jabalina y 1.500 m
   (tres vueltas y tres cuartos). Cada marca se pasa a puntos con una tabla y gana el que mas suma.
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
    U = [0, 1, 0],
    L0 = {
      linea: 0,
      sombra: false
    },
    PI = C.PISTA,
    CA = PI.carril;
  var AM = 0xFFC800,
    NE = 0x17181B,
    RO = 0xE03A2F,
    BL = 0xF4F1EA,
    AZ = 0x2B6FC4;
  var k = C.kit('decatlon-3d', {}, {
      pechera: C.parche({
        arriba: 'TOR',
        num: '10'
      })
    }),
    Z = k.Z,
    TOR = k.TOR,
    voz = k.voz;
  function de(o) {
    return Object.assign({}, TOR, o);
  }
  var PELO = [0x2A1C14, 0x6A4428, 0x17181B, 0xB98A4A, 0x3A2A20],
    CAM = [0x2B6FC4, 0xE03A2F, 0x3E8E5A, 0x8A5FA8, 0xD9702E],
    SHO = [0x1C2B52, 0x2A2C32, 0x17301F, 0x2A2C32, 0x1C2B52];
  function rival(i, m) {
    return Object.assign({
      gorra: false,
      pelo: PELO[i % 5],
      manoL: 'relajada',
      manoR: 'relajada',
      mochila: false,
      dorsal: false,
      polainas: false,
      colores: {
        camiseta: CAM[i % 5],
        short: SHO[i % 5]
      }
    }, m || {});
  }
  var CONC = function (t) {
      return {
        boca: 'dientes',
        cejas: 0.7,
        parpado: 0.2 + 0.5 * C.parpado(t, 0.3)
      };
    },
    SER = function (t) {
      return {
        boca: 'seria',
        cejas: 0.5,
        parpado: C.parpado(t, 0.5)
      };
    },
    SOPLA = function (t) {
      return {
        boca: 'abierta',
        abre: 0.32 + 0.18 * Math.sin(t * 7),
        cejas: -0.5,
        alza: 0.4,
        parpado: 0.5
      };
    },
    FELIZ = function (t) {
      return {
        boca: 'abierta',
        abre: 0.55,
        feliz: true,
        cejas: 0.2,
        alza: 0.4,
        parpado: C.parpado(t, 0.2)
      };
    },
    UY = function (t) {
      return {
        boca: 'dientes',
        cejas: -0.8,
        alza: 0.8,
        parpado: 0
      };
    },
    TRISTE = function (t) {
      return {
        boca: 'seria',
        cejas: -0.8,
        alza: 0.5,
        parpado: 0.3 + 0.6 * C.parpado(t, 0.3)
      };
    };
  function cam(p, m, p2, m2, f, o) {
    o = o || {};
    return function (q, t, u, F) {
      var e = o.lin ? q : suave(-0.08, 1.08, q),
        h = C.mano(t, o.mano == null ? 0.013 : o.mano, Math.abs(p[0] * 7 + p[2])),
        b = o.sigue ? o.sigue(u, F) : [0, 0, 0],
        c = add(b, add(mez(p, p2, e), h)),
        d = add(b, mez(m, m2, e)),
        r = o.r || [0, 0];
      return {
        p: c,
        m: d,
        fov: Array.isArray(f) ? lerp(f[0], f[1], e) : f,
        rola: lerp(r[0], r[1], e),
        foco: ve.largo(sub(c, d)),
        ap: o.ap == null ? 0.004 : o.ap,
        libre: true
      };
    };
  }
  // una toma en el estadio: q.c = [x, z] centro del pasto fino
  function toma(a, b, n, q) {
    k.plano(a, b, n, 'estadio', Object.assign({
      luz: LUZ.estadio,
      sombraR: 4
    }, q, {
      sinSitio: true,
      lugar: C.lugarEstadio(q.c ? q.c[0] : 0, q.c ? q.c[1] : 50, q.lug),
      obj: function (ob, u, t, F, qq, ac) {
        G.estadio(ob, {
          focos: q.focos
        });
        if (q.obj) q.obj(ob, u, t, F, qq, ac);
      },
      polvo: function (e, u, t, F) {
        C.destellos(e, t, q.flash == null ? 0.8 : q.flash);
        if (q.polvo) q.polvo(e, u, t, F);
      }
    }));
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
  var EV = [16, 40],
    T9 = 9; // donde se hacen los saltos y los lanzamientos
  function st(u, m) {
    return C.parado(u, Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      ancho: 0.15,
      suelo: function () {
        return 0;
      }
    }, m || {}));
  }
  function habla(a, b, n, q) {
    toma(a, b, n, Object.assign({
      c: [q.p[0], q.p[2]],
      modelo: de({
        manoL: 'relajada',
        manoR: q.loco ? 'senala' : 'abierta'
      }),
      sudor: 0.6,
      cara: function (t) {
        return k.boca(t, q.cej || {
          cejas: 0.4
        });
      },
      pose: function (u) {
        var t = a + u,
          p = C.parado(t, {
            p: q.p,
            rumbo: q.rumbo || 0,
            ancho: 0.15,
            suelo: function () {
              return q.p[1];
            }
          });
        if (q.loco) return C.loco(p, u, q.loco[1] ? suave(q.loco[0], q.loco[0] + 0.4, u) * (1 - suave(q.loco[1], q.loco[1] + 0.5, u)) : suave(q.loco[0], q.loco[0] + 0.4, u), {});
        return C.gesto(p, t, voz(t), q.g || 'explica', q.rumbo || 0, {
          gira: -2
        });
      }
    }, q));
  }

  /* ---------------- la carrera de 100: los tacos y la salida ---------------- */
  var VEL = de({
    manoL: 'abierta',
    manoR: 'abierta'
  });
  function corredor(c, f, m, dt) {
    return {
      x: CA(c),
      A: C.actor(C.CORRE, Object.assign({}, C.VELOZ, {
        x: CA(c),
        z: -0.42,
        fase: f,
        f: 2.1 + 0.05 * azar(c * 3)
      }, m || {})),
      dt: dt || 0
    };
  }
  function salen(lista, ti, k0) {
    return lista.map(function (r, i) {
      return {
        modelo: i ? rival(i, {
          manoL: 'abierta',
          manoR: 'abierta',
          lejos: i > 2
        }) : VEL,
        lejos: i > 0,
        cara: i ? SER : CONC,
        sudor: i ? 0 : 0.7,
        pose: function (u) {
          var te = u - ti - r.dt;
          return te <= 0 && k0 ? C.enTacos(u + i, {
            p: [r.x, 0, 0],
            k: k0(u)
          }) : C.salida(te, {
            p: [r.x, 0, 0]
          }, r.A);
        }
      };
    });
  }
  function tacos(ob, L) {
    L.forEach(function (r, i) {
      G.tacos(ob, 'ta' + i, [r.x, 0, 0], 0);
    });
  }
  var LIS = [corredor(3, 0.60), corredor(4, 0.58, {}, 0.05), corredor(2, 0.62, {}, 0.04), corredor(5, 0.6, {}, 0.07), corredor(1, 0.61, {}, 0.03)];
  function humito(e, u, te, L) {
    L.forEach(function (r, i) {
      C.salpica(e, [r.x, 0.03, -0.75], u - te - r.dt, {
        sem: i,
        n: 14,
        v: 1.6,
        dir: [0, 0.5, -0.9],
        bruma: 5,
        tam: 0.6
      });
    });
  }
  toma(0, 1.62, 'en los tacos', {
    c: [CA(3), 0],
    figs: salen(LIS, 9, function (u) {
      return suave(0.35, 0.85, u);
    }),
    obj: function (ob) {
      tacos(ob, LIS);
    },
    cam: cam([CA(3) + 0.95, 0.42, 2.7], [CA(3), 0.62, 0], [CA(3) + 0.45, 0.34, 2.05], [CA(3), 0.70, 0], [46, 42], {
      r: [5, 0]
    })
  });
  toma(1.62, 2.92, 'sale disparado', {
    c: [CA(3), 4],
    figs: salen(LIS, 0.10, function () {
      return 1;
    }),
    obj: function (ob) {
      tacos(ob, LIS);
    },
    polvo: function (e, u) {
      humito(e, u, 0.10, LIS);
    },
    cam: function (q, t, u, F) {
      var z = F[0].pelvis.o[2];
      return {
        p: add([CA(3) + lerp(2.3, 1.5, q), lerp(0.40, 0.75, q), z + lerp(3.3, 3.0, q)], C.mano(t, 0.02, 3)),
        m: [CA(3), lerp(0.75, 1.10, q), z + 0.1],
        fov: 50,
        rola: lerp(-6, 1, q),
        libre: true,
        ap: 0.003
      };
    }
  });

  /* ---------------- las vallas ---------------- */
  function vallista(c, z, fa, m) {
    var A = C.actor(C.CORRE, Object.assign({}, C.VELOZ, {
      v: 9.14,
      f: 2.0,
      d: 0.20,
      alza: 0.46,
      brazo: 50,
      x: CA(c),
      z: z,
      fase: fa || 0,
      valla: 4.57 * 0.36 + 0.75
    }, m || {}));
    return {
      A: A,
      c: c
    };
  }
  var VA = [vallista(3, 0), vallista(4, -1.4, 0.02), vallista(2, -0.7, 0.05), vallista(5, -2.2, 0)],
    ZV = 4.57 * 0.36 + 0.75;
  function vallas(ob, n0, n1, cs, caen) {
    for (var n = n0; n <= n1; n++) cs.forEach(function (c) {
      G.vallaA(ob, 'va' + c + '_' + n, [CA(c), 0, ZV + 9.14 * n], caen ? caen(c, n) : 0);
    });
  }
  // el reloj de las vallas va un poco mas lento en el aire
  function relojV(u, a) {
    var T = a + u,
      f = 2 * T - 2 * Math.floor(T);
    return T;
  }
  function vallan(L, a) {
    return L.map(function (r, i) {
      return {
        modelo: i ? rival(i, {
          manoL: 'abierta',
          manoR: 'abierta',
          lejos: i > 1
        }) : VEL,
        lejos: i > 0,
        cara: i ? SER : CONC,
        sudor: i ? 0 : 0.8,
        pose: function (u) {
          return C.pasaValla(a + u * 0.86, r.A);
        }
      };
    });
  }
  toma(2.92, 4.62, 'diez pruebas', {
    c: [CA(3), 26],
    figs: vallan(VA, 1.86),
    obj: function (ob) {
      vallas(ob, 0, 5, [2, 3, 4, 5]);
    },
    cam: function (q, t, u, F) {
      var z = F[0].pelvis.o[2];
      return {
        p: add([CA(3) + lerp(1.2, 2.2, q), lerp(0.75, 1.0, q), z + lerp(5.0, 4.0, q)], C.mano(t, 0.02, 3)),
        m: [CA(3), 1.22, z],
        fov: 46,
        rola: lerp(4, -1, q),
        libre: true,
        ap: 0.003
      };
    }
  });
  habla(4.62, 5.76, 'mira este video', {
    p: [CA(3), 0, 96],
    rumbo: 6,
    g: 'mano',
    cam: cam([CA(3) + 0.6, 1.40, 98.7], [CA(3), 1.40, 96], [CA(3) + 0.35, 1.48, 98.1], [CA(3), 1.46, 96], [46, 42], {
      r: [2, 0]
    })
  });

  /* ============================================================
     2 · QUE ES
     ============================================================ */
  toma(5.76, 8.30, 'el estadio', {
    c: [20, 50],
    lug: {
      alto: function () {
        return -0.45;
      },
      largo: [-70, 70],
      ancho: [-62, 62],
      paso: 2.4
    },
    figs: [],
    sombraR: 40,
    cam: cam([112, 74, 212], [42, 0, 70], [66, 58, 196], [42, 0, 64], [50, 48], {
      r: [-6, 0],
      mano: 0.05,
      ap: 0
    })
  });
  // los implementos en el pasto
  function implementos(ob, x, z) {
    G.tacos(ob, 'iT', [x - 2.5, 0, z + 1.2], 0);
    G.vallaA(ob, 'iV', [x - 1.55, -0.02, z + 0.1], 0);
    [[-0.55, 0.75], [-0.35, 0.95], [-0.25, 0.66]].forEach(function (q, i) {
      G.bala(ob, 'iB' + i, [x + q[0], 0.04, z + q[1]]);
    });
    [[0.35, 0.85], [0.62, 1.0]].forEach(function (q, i) {
      G.disco(ob, 'iD' + i, [x + q[0], 0.02, z + q[1]]);
    });
    pon(ob, 'iR', function () {
      return C.juntar([P.caja(1.7, 0.05, 0.05, 0x3A3F4A, 3, [0, 1.0, 0]), P.caja(1.7, 0.05, 0.05, 0x3A3F4A, 3, [0, 0.35, 0]), P.caja(0.05, 1.05, 0.05, 0x3A3F4A, 3, [-0.83, 0.5, 0]), P.caja(0.05, 1.05, 0.05, 0x3A3F4A, 3, [0.83, 0.5, 0])]);
    }, C.Mt([x + 2.1, 0, z + 0.2], 0), {
      linea: 0.0012
    });
    [0, 1, 2].forEach(function (i) {
      G.jabalina(ob, 'iJ' + i, [x + 1.55 + i * 0.28, 1.52, z + 0.27], [0.03 * i, 1, -0.10]);
    });
    G.garrocha(ob, 'iG', C.garrocha([x + 2.62, 0.0, z + 0.42], [x + 2.55, 4.7, z - 0.25], [0, 0, 1]));
    G.garrocha(ob, 'iG2', C.garrocha([x + 2.86, 0.0, z + 0.42], [x + 2.86, 4.7, z - 0.25], [0, 0, 1]));
  }
  toma(8.30, 11.05, 'diez disciplinas', {
    c: [EV[0], EV[1]],
    modelo: de({
      manoL: 'puno',
      manoR: 'puno'
    }),
    cara: SER,
    pose: function (u) {
      var p = C.gesto(st(u, {
        p: [EV[0], 0, EV[1] - 1.0],
        rumbo: 0
      }), u, 0, 'jarra', 0);
      p.cabeza[1] += lerp(-26, 26, suave(0.2, 2.4, u));
      p.cabeza[0] += 10;
      return p;
    },
    obj: function (ob) {
      implementos(ob, EV[0], EV[1]);
    },
    cam: cam([EV[0] - 2.4, 0.80, EV[1] + 4.2], [EV[0] - 1.2, 0.82, EV[1]], [EV[0] + 1.5, 1.35, EV[1] + 4.9], [EV[0] + 0.7, 1.20, EV[1]], [54, 54], {
      r: [-3, 1]
    })
  });
  // dos dias: el sol cruza, cae la noche y vuelve a salir
  function dias(x) {
    var L = [[0, LUZ.estadio], [0.22, LUZ.estadioTarde], [0.42, LUZ.estadioNoche], [0.62, LUZ.estadioNoche], [0.82, LUZ.estadioAlba], [1, LUZ.estadio]],
      i = 0;
    x = clamp(x, 0, 1);
    while (i < L.length - 2 && x > L[i + 1][0]) i++;
    var l = C.mezclaLuz(L[i][1], L[i + 1][1], (x - L[i][0]) / (L[i + 1][0] - L[i][0])),
      a = (x < 0.5 ? lerp(-10, 80, x / 0.42) : lerp(-80, 10, (x - 0.58) / 0.42)) * Math.PI / 180;
    return l;
  }
  toma(11.05, 13.15, 'dos dias', {
    c: [CA(3), 50],
    focos: true,
    luzT: function (t) {
      return dias((t - 11.15) / 1.85);
    },
    modelo: de({
      manoL: 'puno',
      manoR: 'puno'
    }),
    cara: SER,
    pose: function (u) {
      return C.gesto(st(u, {
        p: [CA(3), 0, 50],
        rumbo: 0
      }), u, 0, 'jarra', 0);
    },
    cam: cam([CA(3) + 0.9, 0.42, 53.6], [CA(3) + 0.1, 1.30, 50], [CA(3) - 0.7, 0.55, 53.2], [CA(3), 1.35, 50], [56, 54], {
      r: [3, -1]
    })
  });
  // el tablero: las diez pruebas suman
  var NOM = ['100 M', 'LONGITUD', 'BALA', 'ALTURA', '400 M', '110 VALLAS', 'DISCO', 'PÉRTIGA', 'JABALINA', '1.500 M'],
    TAB = null;
  function tablero(ob, p, f) {
    TAB = TAB || C.senal('decTab', [['PUNTOS', 0.095, '#FFC800', '', 0.075]].concat(NOM.map(function (n, i) {
      return [n, 0.066, '#FFFFFF', '700 ', 0.185 + i * 0.083];
    })), 2.3, 3.6, {
      fondo: '#14161E',
      borde: '#14161E',
      y: 0,
      postes: false,
      poste: 0x15171C
    });
    pon(ob, 'tabF', function () {
      return C.juntar([P.caja(4.9, 3.9, 0.16, 0x14161E, 12, [0, 1.8, -0.10]), P.caja(5.02, 0.07, 0.2, AM, 12, [0, 3.76, -0.09]), P.caja(5.02, 0.07, 0.2, AM, 12, [0, -0.16, -0.09]), P.caja(0.07, 3.9, 0.2, AM, 12, [-2.48, 1.8, -0.09]), P.caja(0.07, 3.9, 0.2, AM, 12, [2.48, 1.8, -0.09]), P.caja(0.16, 2.4, 0.16, 0x3A3F4A, 3, [-1.7, -1.3, -0.15]), P.caja(0.16, 2.4, 0.16, 0x3A3F4A, 3, [1.7, -1.3, -0.15])]);
    }, C.Mt(p, 0), {
      linea: 0.0014
    });
    C.ponSenal(ob, 'tabN', TAB, [p[0] - 1.18, p[1], p[2] + 0.03], 0);
    NOM.forEach(function (n, i) {
      var v = f(i);
      if (v < 0.01) return;
      pon(ob, 'tb' + i, function () {
        return C.juntar([P.caja(1, 0.17, 0.05, i % 2 ? 0x16A06A : AM, 12, [0.5, 0, 0])]);
      }, C.Me([p[0] + 0.12, p[1] + 3.6 * (1 - 0.185 - i * 0.083), p[2] + 0.04], [2.1 * v, 0, 0], U, [0, 0, 1]), {
        g: 'tb' + i % 2,
        linea: 0.0009
      });
    });
  }
  var MARC = [0.82, 0.90, 0.70, 0.78, 0.86, 0.92, 0.66, 0.84, 0.72, 0.62];
  toma(13.15, 17.43, 'la tabla', {
    c: [EV[0], EV[1]],
    modelo: de({
      manoL: 'puno',
      manoR: 'senala'
    }),
    cara: function (t) {
      return t < 16 ? SER(t) : FELIZ(t);
    },
    pose: function (u) {
      var p = st(u, {
          p: [EV[0] - 1.25, 0, EV[1] + 2.6],
          rumbo: 18
        }),
        e = suave(0.3, 0.8, u);
      p.cabeza[1] += 40 * e;
      p.cabeza[0] += -14 * e;
      C.lleva(p, 'R', [EV[0] - 1.17, 1.62, EV[1] + 3.02], e, {
        polo: [-0.6, -1, 0],
        dedos: norma([0.8, 0.55, -0.1]),
        pulgar: norma([-0.4, 0.8, 0.3])
      });
      return p;
    },
    obj: function (ob, u) {
      tablero(ob, [EV[0] + 0.45, 1.15, EV[1] - 0.8], function (i) {
        return MARC[i] * suave(0.35 + i * 0.27, 0.75 + i * 0.27, u);
      });
    },
    cam: cam([EV[0] + 0.9, 1.0, EV[1] + 11.4], [EV[0] - 0.1, 2.60, EV[1]], [EV[0] - 0.4, 1.35, EV[1] + 10.4], [EV[0], 2.75, EV[1]], [54, 52], {
      r: [-3, 0]
    })
  });

  /* ============================================================
     3 · DIA UNO: 100 m, longitud, bala, altura, 400 m
     ============================================================ */
  var LI2 = [corredor(1, 0.60), corredor(2, 0.58, {}, 0.05), corredor(3, 0.62, {}, 0.04), corredor(4, 0.6, {}, 0.07), corredor(5, 0.61, {}, 0.03)];
  toma(17.43, 19.92, 'dia uno', {
    c: [CA(3), 6],
    figs: salen(LI2, 0.62, function (u) {
      return suave(0.0, 0.4, u);
    }),
    obj: function (ob) {
      tacos(ob, LI2);
    },
    polvo: function (e, u) {
      humito(e, u, 0.62, LI2);
    },
    cam: function (q, t, u, F) {
      var z = Math.max(0, F[0].pelvis.o[2]);
      return {
        p: add([CA(0) + lerp(2.9, 3.2, q), lerp(0.55, 0.95, q), z * 0.96 + lerp(1.6, 2.6, q)], C.mano(t, 0.015, 3)),
        m: [CA(1) - 0.2, lerp(0.75, 1.10, q), z + 0.1],
        fov: 50,
        rola: lerp(3, -1, q),
        libre: true,
        ap: 0.003
      };
    }
  });
  var FIN = [corredor(3, 0.1, {
    z: 78
  }), corredor(4, 0.4, {
    z: 76.9
  }), corredor(2, 0.7, {
    z: 77.3
  }), corredor(5, 0.2, {
    z: 75.9
  }), corredor(1, 0.55, {
    z: 76.3
  })];
  toma(19.92, 21.68, 'cien metros', {
    c: [CA(3), 90],
    figs: FIN.map(function (r, i) {
      return {
        modelo: i ? rival(i, {
          manoL: 'abierta',
          manoR: 'abierta',
          lejos: i > 2
        }) : VEL,
        lejos: i > 0,
        cara: CONC,
        sudor: i ? 0 : 1,
        pose: function (u) {
          return C.locomocion(0.3 + u, r.A);
        }
      };
    }),
    cam: function (q, t, u, F) {
      var z = F[0].pelvis.o[2];
      return {
        p: add([CA(3) + lerp(1.4, 0.7, q), lerp(1.0, 1.25, q), z + lerp(4.2, 3.0, q)], C.mano(t, 0.02, 3)),
        m: [CA(3), 1.25, z],
        fov: 44,
        rola: lerp(-3, 1, q),
        libre: true,
        ap: 0.004
      };
    }
  });
  // la longitud: bate a los 0,42 s de la toma
  var SL = C.sitioA([EV[0], 0, EV[1]], 0),
    AL = C.hasta(SL, 0, 0.30, {
      v: 8.9
    });
  toma(21.68, 23.16, 'longitud', {
    c: [EV[0], EV[1] + 4],
    modelo: VEL,
    sudor: 0.7,
    cara: CONC,
    pose: function (u) {
      return C.largo(u - 0.26, SL, AL);
    },
    obj: function (ob) {
      G.calle(ob, 'caL', [EV[0], 0, EV[1] - 30], 1.3, 31.2);
      G.tablaBatida(ob, 'tbL', [EV[0], 0.006, EV[1] + 0.05]);
      G.fosoSalto(ob, 'foL', [EV[0], 0, EV[1] + 1.4]);
    },
    polvo: function (e, u) {
      C.golpeArena(e, [EV[0], 0.03, EV[1] + 7.0], u - 1.14, {
        n: 320,
        v: 3.4,
        dir: [0, 0.5, 0.7],
        tam: 1.2
      });
    },
    cam: function (q, t, u, F) {
      var z = clamp(F[0].pelvis.o[2], EV[1] - 1, EV[1] + 6.2);
      return {
        p: add([EV[0] + lerp(3.6, 3.0, q), lerp(0.55, 0.9, q), z + lerp(3.4, 2.7, q)], C.mano(t, 0.015, 3)),
        m: [EV[0], lerp(1.2, 1.05, suave(0.5, 1, q)), z + 0.2],
        fov: 52,
        rola: lerp(-4, 1, q),
        libre: true,
        ap: 0.003
      };
    }
  });
  // la bala: suelta en 1,20
  var SB = C.sitioA([EV[0], 0, EV[1]], 0);
  function vuela(p, v, x) {
    return [p[0] + v[0] * x, Math.max(0.05, p[1] + v[1] * x - 4.9 * x * x), p[2] + v[2] * x];
  }
  function sueltaDe(f, u) {
    return C.esqueleto(f(u));
  }
  function balaMano(F) {
    var h = F.manoR;
    return add(sub(h.o, mul(h.Y, 0.120)), mul(h.X, -0.008));
  }
  toma(23.16, 26.16, 'bala', {
    c: [EV[0], EV[1] + 3],
    modelo: de({
      manoL: 'relajada',
      manoR: 'abierta'
    }),
    sudor: 0.7,
    cara: function (t) {
      return t < 23.9 ? SER(t) : t < 25.0 ? CONC(t) : FELIZ(t);
    },
    pose: function (u) {
      return C.lanzaBala(u - 0.35, SB);
    },
    obj: function (ob, u, t, F) {
      G.circulo(ob, 'ciB', [EV[0], 0, EV[1]], 1.07);
      G.contencion(ob, 'coB', [EV[0], 0, EV[1]]);
      G.sector(ob, 'seB', [EV[0], 0, EV[1]]);
      var te = 1.20,
        x = u - 0.35 - te,
        p = x < 0 ? balaMano(F[0]) : vuela(balaMano(sueltaDe(function (w) {
          return C.lanzaBala(w, SB);
        }, te)), [0.1, 4.6, 6.6], x);
      G.bala(ob, 'laB', p);
    },
    polvo: function (e, u, t, F) {
      if (u > 1.2) sudor(e, u, F[0], 8);
    },
    cam: function (q, t, u, F) {
      var e = suave(0, 1, q);
      return {
        p: add([EV[0] - lerp(3.5, 2.6, e), lerp(0.80, 1.15, e), EV[1] + lerp(0.7, 3.2, e)], C.mano(t, 0.014, 3)),
        m: [EV[0], lerp(0.98, 1.22, e), lerp(F[0].pelvis.o[2], EV[1] + 0.2, 0.35)],
        fov: lerp(50, 46, e),
        rola: lerp(4, 0, e),
        libre: true,
        ap: 0.004
      };
    }
  });
  // la altura
  var HA = 1.96,
    SA = C.sitioA([EV[0], 0, EV[1]], 0),
    AA = C.hasta(SA, -0.34, -1.02, {
      v: 6.6,
      f: 1.75,
      d: 0.25,
      alza: 0.42
    });
  toma(26.16, 28.05, 'haces piernas', {
    c: [EV[0], EV[1] - 8],
    modelo: VEL,
    sudor: 0.8,
    cara: CONC,
    pose: function (u) {
      return C.locomocion(9 + u - 2.05, AA);
    },
    obj: function (ob) {
      G.calle(ob, 'caA', [EV[0], 0, EV[1] - 22], 7, 22);
      G.altura(ob, 'al', [EV[0], 0, EV[1]], HA, 0);
    },
    cam: function (q, t, u, F) {
      var o = F[0].pelvis.o;
      return {
        p: add([o[0] + lerp(1.9, 1.3, q), lerp(0.34, 0.55, q), o[2] + lerp(2.9, 2.5, q)], C.mano(t, 0.018, 3)),
        m: [o[0], lerp(0.72, 1.0, q), o[2]],
        fov: 50,
        rola: lerp(-5, 1, q),
        libre: true,
        ap: 0.004
      };
    }
  });
  toma(28.05, 30.72, 'altura', {
    c: [EV[0], EV[1]],
    modelo: VEL,
    sudor: 0.8,
    cara: function (t) {
      return t < 29.7 ? CONC(t) : FELIZ(t);
    },
    tau: function (t) {
      var x = t - 28.05;
      return x < 0.95 ? x : 0.95 + (x - 0.95) * 0.80;
    },
    pose: function (u) {
      return C.fosbury(u - 0.62, SA, AA, HA);
    },
    obj: function (ob) {
      G.calle(ob, 'caA', [EV[0], 0, EV[1] - 22], 7, 22);
      G.altura(ob, 'al', [EV[0], 0, EV[1]], HA, 0);
    },
    cam: cam([EV[0] + 3.1, 1.0, EV[1] - 3.9], [EV[0] - 0.1, 1.35, EV[1] - 0.6], [EV[0] + 3.5, 2.0, EV[1] - 3.1], [EV[0], 1.60, EV[1] + 0.5], [54, 52], {
      r: [-3, 1]
    })
  });
  // los 400: la curva a toda
  function enCurva(c, s0, v, f, fa) {
    return C.actor(C.CORRE, Object.assign({}, C.VELOZ, {
      v: v,
      f: f,
      fase: fa || 0,
      incl: 8,
      ruta: function (s) {
        var q = PI.ruta(s0 + s, 1.22 * (c + 0.5));
        return [q[0], q[1]];
      }
    }));
  }
  var CU = [enCurva(3, 62, 8.2, 2.05), enCurva(4, 60.6, 8.15, 2.0, 0.4), enCurva(2, 60.2, 8.2, 2.1, 0.7), enCurva(5, 63.6, 8.0, 2.05, 0.2)];
  toma(30.72, 33.26, 'cuatrocientos', {
    c: [PI.CX, 130],
    luz: LUZ.estadioTarde,
    lug: {
      largo: [-30, 30],
      ancho: [-40, 40],
      paso: 1.2
    },
    figs: CU.map(function (A, i) {
      return {
        modelo: i ? rival(i, {
          manoL: 'abierta',
          manoR: 'abierta',
          lejos: i > 1
        }) : VEL,
        lejos: i > 0,
        cara: CONC,
        sudor: i ? 0 : 1,
        pose: function (u) {
          var p = C.locomocion(u, A);
          p.pelvis = [p.pelvis[0], p.pelvis[1], p.pelvis[2] + 5];
          return p;
        }
      };
    }),
    polvo: function (e, u, t, F) {
      sudor(e, u, F[0], 10);
    },
    cam: function (q, t, u, F) {
      var o = F[0].pelvis.o,
        r = F[0].mundo ? Math.atan2(F[0].mundo.Z[0], F[0].mundo.Z[2]) : 0,
        s = Math.sin(r),
        c = Math.cos(r),
        w = function (x, y, z) {
          return [o[0] + c * x + s * z, y, o[2] - s * x + c * z];
        };
      return {
        p: add(w(lerp(2.0, 0.9, q), lerp(0.55, 1.15, q), lerp(3.6, 3.1, q)), C.mano(t, 0.02, 3)),
        m: w(0, 1.18, 0),
        fov: 48,
        rola: lerp(-5, 2, q),
        libre: true,
        ap: 0.003
      };
    }
  });
  // a descansar
  toma(33.26, 35.26, 'a descansar', {
    c: [CA(0) + 5, 60],
    luz: LUZ.estadioNoche,
    focos: true,
    modelo: de({
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    sudor: 1,
    cara: SOPLA,
    pose: function (u) {
      return C.acostado(u, {
        p: [CA(0) + 5, 0, 60],
        rumbo: 0
      });
    },
    cam: cam([CA(0) + 6.2, 2.5, 61.2], [CA(0) + 5, 0.2, 60.2], [CA(0) + 5.5, 3.3, 60.6], [CA(0) + 5, 0.1, 60.1], [48, 50], {
      r: [-12, 8]
    })
  });

  /* ============================================================
     4 · DIA DOS: vallas y disco
     ============================================================ */
  var AN = C.actor(C.CAMINA, {
    v: 1.35,
    x: CA(3),
    z: 88
  });
  toma(35.26, 37.72, 'dia dos', {
    c: [CA(3), 90],
    luz: LUZ.estadioAlba,
    modelo: de({
      manoL: 'relajada',
      manoR: 'relajada'
    }),
    cara: SER,
    pose: function (u) {
      return C.locomocion(u, AN);
    },
    cam: function (q, t, u, F) {
      var z = F[0].pelvis.o[2];
      return {
        p: add([CA(3) + lerp(-1.5, -0.7, q), lerp(0.42, 0.95, q), z + lerp(4.0, 3.3, q)], C.mano(t, 0.014, 3)),
        m: [CA(3), 1.20, z],
        fov: 48,
        rola: lerp(-3, 0, q),
        libre: true,
        ap: 0.003
      };
    }
  });
  var VB = [vallista(1, 0), vallista(2, -0.9, 0.05), vallista(3, -1.6, 0.02), vallista(4, -2.2, 0)];
  toma(37.72, 40.86, 'ciento diez vallas', {
    c: [CA(3), 45],
    sombraR: 5,
    figs: vallan(VB, 2.90),
    obj: function (ob, u) {
      vallas(ob, 1, 8, [1, 2, 3, 4], function (c, n) {
        return c === 4 && n === 4 ? 88 * suave(0, 1, clamp((u - 1.72) / 0.35, 0, 1)) : 0;
      });
    },
    cam: function (q, t, u, F) {
      var z = F[0].pelvis.o[2];
      return {
        p: add([CA(1) + lerp(3.6, 2.0, q), lerp(0.85, 1.05, q), z + lerp(3.0, 5.0, suave(0.1, 0.9, q))], C.mano(t, 0.02, 3)),
        m: [CA(1) - 0.1, 1.18, z + lerp(0.5, 0, q)],
        fov: 50,
        rola: lerp(3, -1, q),
        libre: true,
        ap: 0.003
      };
    }
  });
  function discoEn(F) {
    var h = F.manoR;
    return {
      p: sub(h.o, mul(h.Y, 0.135)),
      X: h.Y,
      Y: h.X,
      Z: h.Z
    };
  }
  toma(40.86, 43.14, 'disco', {
    c: [EV[0], EV[1]],
    modelo: de({
      manoL: 'relajada',
      manoR: 'relajada'
    }),
    sudor: 0.8,
    cara: function (t) {
      return t < 42.6 ? CONC(t) : SER(t);
    },
    pose: function (u) {
      return C.lanzaDisco(u + 0.18, SB);
    },
    obj: function (ob, u, t, F) {
      G.circulo(ob, 'ciD', [EV[0], 0, EV[1]], 1.25);
      G.jaula(ob, 'jaD', [EV[0], 0, EV[1]]);
      G.sector(ob, 'seB', [EV[0], 0, EV[1]]);
      var x = u + 0.18 - 1.66,
        d = discoEn(F[0]);
      if (x < 0) G.disco(ob, 'elD', d.p, d.X, d.Y, d.Z);else {
        var d0 = discoEn(sueltaDe(function (w) {
            return C.lanzaDisco(w, SB);
          }, 1.66)),
          a = x * 22;
        G.disco(ob, 'elD', vuela(d0.p, [0.3, 5.5, 15], x), [Math.cos(a), 0, -Math.sin(a)], norma([0.1, 1, -0.25]), [Math.sin(a), 0, Math.cos(a)]);
      }
    },
    cam: cam([EV[0] + 3.1, 0.85, EV[1] + 3.3], [EV[0], 1.10, EV[1]], [EV[0] + 3.2, 1.25, EV[1] + 3.4], [EV[0], 1.20, EV[1] + 0.2], [48, 46], {
      r: [4, 0]
    })
  });
  toma(43.14, 45.59, 'fatiga', {
    c: [EV[0], EV[1]],
    modelo: de({
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    sudor: 1,
    cara: SOPLA,
    pose: function (u) {
      var p = st(u, {
          p: [EV[0], 0, EV[1]],
          ancho: 0.2
        }),
        r = 2.6 * Math.sin(u * 7),
        S1;
      p.o[1] -= 0.13;
      p.o[2] -= 0.10;
      p.pelvis[0] += 34 + r * 0.5;
      p.abdomen[0] += 14;
      p.torax[0] += 8 + r;
      p.cabeza[0] += -26 + 12 * Math.sin(u * 1.7);
      p.cuello[0] += -10;
      var F = C.esqueleto(p);
      [['L', 1], ['R', -1]].forEach(function (n) {
        var s = n[1],
          kn = F['rodilla' + n[0]].o;
        C.lleva(p, n[0], add(kn, [s * 0.055, 0.135, 0.045]), 1, {
          polo: [s, 0.3, -0.5],
          dedos: norma([-s * 0.45, -0.8, 0.35]),
          pulgar: norma([-s * 0.7, 0.2, 0.7])
        });
      });
      return p;
    },
    polvo: function (e, u, t, F) {
      sudor(e, u, F[0], 22);
    },
    cam: cam([EV[0] + 0.7, 0.85, EV[1] + 2.5], [EV[0], 1.05, EV[1] + 0.15], [EV[0] + 0.3, 0.98, EV[1] + 2.05], [EV[0], 1.10, EV[1] + 0.2], [46, 42], {
      r: [4, -1]
    })
  });

  /* ============================================================
     5 · PERTIGA Y JABALINA
     ============================================================ */
  var HP = 4.75,
    SP = C.sitioA([EV[0], 0, EV[1]], 0),
    AP = C.hasta(SP, 0, -0.62 - Math.cos(27 * Math.PI / 180) * 4.7 - 0.04, {
      v: 7.6,
      f: 1.9,
      d: 0.24,
      alza: 0.42
    }),
    GAR = de({
      manoL: 'agarra',
      manoR: 'agarra'
    });
  function pistaP(ob, cae) {
    G.calle(ob, 'caP', [EV[0], 0, EV[1] - 40], 1.3, 39.7);
    G.saltoG(ob, 'sg', [EV[0], 0, EV[1]], HP, cae || 0);
  }
  toma(45.59, 47.42, 'pertiga', {
    c: [EV[0], EV[1] - 2],
    modelo: GAR,
    sudor: 0.8,
    cara: CONC,
    pose: function (u) {
      return C.pertiga(u * 1.06 - 0.45, SP, AP, HP).pose;
    },
    obj: function (ob, u, t, F) {
      pistaP(ob);
      G.garrocha(ob, 'gaP', C.pertiga(u * 1.06 - 0.45, SP, AP, HP).V);
    },
    cam: function (q, t, u, F) {
      var o = F[0].pelvis.o,
        y = o[1];
      return {
        p: add([EV[0] + lerp(4.4, 5.0, q), lerp(1.0, 2.6, suave(0.2, 1, q)), EV[1] + lerp(-3.4, -3.6, q)], C.mano(t, 0.015, 3)),
        m: [EV[0], lerp(1.35, 1.2 + 0.72 * y, suave(0.2, 0.7, q)), lerp(o[2] + 0.35, EV[1] - 0.3, suave(0.45, 1, q))],
        fov: lerp(54, 62, q),
        rola: lerp(-3, 1, q),
        libre: true,
        ap: 0.002
      };
    }
  });
  // la jabalina: suelta en 0,95
  var SJ = C.sitioA([EV[0], 0, EV[1]], 0),
    JAV = de({
      manoL: 'relajada',
      manoR: 'agarra'
    });
  function dirJ(u) {
    var a = suave(0.66, 0.95, u);
    return norma([lerp(0.10, 0, a), lerp(0.42, 0.60, a), 1]);
  }
  toma(47.42, 49.10, 'jabalina', {
    c: [EV[0], EV[1]],
    modelo: JAV,
    sudor: 0.8,
    cara: CONC,
    pose: function (u) {
      return C.lanzaJabalina(u - 0.10, SJ);
    },
    obj: function (ob, u, t, F) {
      G.calle(ob, 'caJ', [EV[0], 0, EV[1] - 30], 4, 31.4);
      var w = u - 0.10,
        te = 0.95,
        x = w - te;
      if (x < 0) G.jabalina(ob, 'laJ', C.enPuno(F[0], 'R').o, dirJ(w));else {
        var p0 = C.enPuno(sueltaDe(function (z) {
          return C.lanzaJabalina(z, SJ);
        }, te), 'R').o;
        G.jabalina(ob, 'laJ', add(p0, [0, 9.5 * x - 4.9 * x * x, 17 * x]), [0, 9.5 - 9.8 * x, 17]);
      }
    },
    cam: function (q, t, u, F) {
      var o = F[0].pelvis.o,
        e = suave(0, 1, q);
      return {
        p: add([EV[0] - lerp(3.4, 2.4, e), lerp(0.65, 0.95, e), EV[1] + lerp(2.6, 4.2, e)], C.mano(t, 0.015, 3)),
        m: [EV[0], 1.28, lerp(o[2], EV[1] + 0.35, 0.5)],
        fov: 50,
        rola: lerp(4, -1, e),
        libre: true,
        ap: 0.003
      };
    }
  });
  // coordinacion fina: la mirada antes de correr
  toma(49.10, 51.00, 'coordinacion fina', {
    c: [EV[0], EV[1] - 16],
    modelo: GAR,
    sudor: 0.8,
    cara: function (t) {
      return {
        boca: 'seria',
        cejas: 0.9,
        parpado: 0.12 + 0.8 * C.parpado(t, 0.2)
      };
    },
    pose: function (u) {
      var p = st(u, {
          p: [EV[0], 0, EV[1] - 16],
          ancho: 0.13
        }),
        b = 0.02 * Math.sin(u * 3),
        mR = [EV[0] - 0.27, 1.06 + b, EV[1] - 16.12],
        mL = [EV[0] + 0.02, 1.26 + b, EV[1] - 15.70],
        d = norma(sub(mL, mR));
      p.torax[1] -= 10;
      p.cabeza[1] += 8;
      C.agarraBarra(p, 'R', mR, [-0.8, -0.3, -0.7], [-0.4, -0.5, 0.6], d);
      C.agarraBarra(p, 'L', mL, [0.9, -0.7, -0.1], [-0.6, 0.5, 0.4], d);
      return p;
    },
    obj: function (ob, u, t, F) {
      var a = C.enPuno(F[0], 'R').o,
        b = C.enPuno(F[0], 'L').o,
        d = norma(sub(b, a));
      pistaP(ob);
      G.garrocha(ob, 'gaP', C.garrocha(add(a, mul(d, 4.2)), sub(a, mul(d, 0.5)), U));
    },
    cam: cam([EV[0] - 0.95, 1.25, EV[1] - 13.6], [EV[0], 1.42, EV[1] - 15.9], [EV[0] - 0.65, 1.42, EV[1] - 14.0], [EV[0], 1.52, EV[1] - 15.9], [42, 38], {
      r: [-3, 0]
    })
  });
  // el error: se lleva la barra
  function err(u) {
    return u * 0.92 + 0.62;
  }
  toma(51.00, 53.00, 'un error', {
    c: [EV[0], EV[1]],
    modelo: GAR,
    sudor: 0.8,
    cara: UY,
    pose: function (u) {
      return C.pertiga(err(u), SP, AP, HP - 0.42).pose;
    },
    obj: function (ob, u, t, F) {
      var w = err(u),
        x = w - 1.24;
      pistaP(ob, x < 0 ? 0 : clamp(1.18 * x, 0, 1.02));
      G.garrocha(ob, 'gaP', C.pertiga(w, SP, AP, HP - 0.42).V);
    },
    cam: function (q, t, u, F) {
      var y = F[0].pelvis.o[1];
      return {
        p: add([EV[0] - 3.6, lerp(2.4, 1.7, q), EV[1] + lerp(7.2, 7.6, q)], C.mano(t, 0.02, 3)),
        m: [EV[0], 0.8 + 0.72 * y, EV[1] + 1.0],
        fov: 54,
        rola: lerp(4, -1, q),
        libre: true,
        ap: 0.002
      };
    }
  });
  toma(53.00, 54.61, 'caro', {
    c: [EV[0], EV[1] + 3],
    modelo: de({
      manoL: 'relajada',
      manoR: 'relajada'
    }),
    sudor: 0.8,
    cara: TRISTE,
    pose: function (u) {
      var p = C.sentadoEn(u, {
        p: [EV[0], 0.84, EV[1] + 5.35],
        rumbo: 0,
        recuesta: -10,
        pies: 0.40,
        abre: 0.14,
        piso: 0
      });
      p.torax[0] += 12;
      p.cabeza[0] += 16 + 4 * Math.sin(u * 2);
      p.cabeza[1] += 14 * Math.sin(u * 3.2);
      return p;
    },
    obj: function (ob) {
      G.saltoG(ob, 'sg', [EV[0], 0, EV[1]], HP, 0);
    },
    cam: cam([EV[0] + 0.8, 1.45, EV[1] + 8.4], [EV[0], 1.30, EV[1] + 5.4], [EV[0] + 0.5, 1.50, EV[1] + 7.8], [EV[0], 1.36, EV[1] + 5.4], [44, 42], {
      r: [3, 0]
    })
  });

  /* ============================================================
     6 · LOS 1.500
     ============================================================ */
  function fondista(x, z, v, f, fa) {
    return C.actor(C.CORRE, {
      x: x,
      z: z,
      v: v,
      f: f,
      fase: fa || 0,
      d: 0.31,
      alza: 0.40,
      brazo: 40,
      incl: 7
    });
  }
  function manada(L, m) {
    return L.map(function (q, i) {
      var A = fondista(q[0], q[1], q[2] || 5.4, q[3] || 1.55, q[4] == null ? azar(i * 3) : q[4]);
      return {
        modelo: i ? rival(i, {
          lejos: i > 2
        }) : de({
          manoL: 'puno',
          manoR: 'puno'
        }),
        lejos: i > 0,
        cara: i ? SER : CONC,
        sudor: i ? 0 : 1,
        pose: function (u) {
          return C.locomocion(1 + u, A);
        }
      };
    });
  }
  toma(54.61, 58.20, 'mil quinientos', {
    c: [CA(1), 44],
    luz: LUZ.estadioOro,
    sombraR: 5,
    figs: manada([[CA(1), 26], [CA(0), 25.0], [CA(2), 24.6], [CA(1), 23.4], [CA(0) - 0.2, 22.6], [CA(2) - 0.4, 22.2]]),
    polvo: function (e, u, t, F) {
      sudor(e, u, F[0], 12);
    },
    cam: function (q, t, u, F) {
      var z = F[0].pelvis.o[2];
      return {
        p: add([CA(1) + lerp(-2.0, 0.9, suave(0, 1, q)), lerp(0.6, 1.15, q), z + lerp(4.6, 3.4, q)], C.mano(t, 0.018, 3)),
        m: [CA(1), 1.20, z - 0.1],
        fov: 48,
        rola: lerp(-4, 1, q),
        libre: true,
        ap: 0.003
      };
    }
  });
  // tres vueltas y tres cuartos, desde arriba: la estela amarilla
  toma(58.20, 60.86, 'tres vueltas y tres cuartos', {
    c: [PI.CX, 57.8],
    luz: LUZ.estadioOro,
    lug: {
      alto: function () {
        return -0.45;
      },
      largo: [-90, 90],
      ancho: [-60, 60],
      paso: 2.4
    },
    figs: [],
    sombraR: 60,
    obj: function (ob, u) {
      var v = 3.75 * suave(0.05, 2.35, u),
        i,
        s0 = PI.LARGO * 0.25;
      var n = Math.floor(v * 40),
        g = Math.max(0, n - 150);
      pon(ob, 'est' + n, function () {
        var m = new C.Malla(),
          a = null,
          j,
          c = C.colorL(AM);
        for (j = Math.max(0, n - 40); j <= n; j++) {
          var q = PI.ruta(s0 + j / 40 * PI.LARGO, 0.6),
            w = lerp(0.3, 1.9, (j - n + 40) / 40),
            l = m.v([q[0] - q[2][0] * w, 0.12, q[1] - q[2][2] * w], U, c, 7),
            r = m.v([q[0] + q[2][0] * w, 0.12, q[1] + q[2][2] * w], U, c, 7);
          if (a) m.cuad(a[0], a[1], r, l);
          a = [l, r];
        }
        return m.geo();
      }, null, L0);
      var h = PI.ruta(s0 + v * PI.LARGO, 0.6);
      pon(ob, 'esP', function () {
        return C.juntar([P.bola(2.3, RO, 7)]);
      }, C.Mt([h[0], 1.5, h[1]], 0), {
        linea: 0.0016
      });
    },
    cam: function (q, t) {
      var e = suave(0, 1, q);
      return {
        p: [PI.CX + lerp(-14, 0, e), lerp(118, 142, e), 57.8 + lerp(64, 34, e)],
        m: [PI.CX, 0, 57.8 + 2],
        fov: 68,
        rola: lerp(-8, 0, e),
        libre: true,
        ap: 0
      };
    }
  });
  // gana la ultima...
  toma(60.86, 63.56, 'gana la carrera', {
    c: [CA(1), 96],
    luz: LUZ.estadioOro,
    sombraR: 5,
    figs: manada([[CA(1), 82.4, 6.2, 1.7], [CA(2), 81.2, 6.0, 1.7], [CA(0), 80.4, 5.9, 1.65], [CA(1), 78.6, 5.8, 1.65]]).map(function (f, i) {
      if (i) return f;
      var o = f.pose;
      f.pose = function (u) {
        return C.festeja(o(u), u, suave(1.72, 2.05, u), {
          vel: 7
        });
      };
      f.cara = function (t) {
        return t < 62.6 ? CONC(t) : FELIZ(t);
      };
      return f;
    }),
    polvo: function (e, u, t, F) {
      sudor(e, u, F[0], 12);
      C.papelitos && 0;
    },
    cam: function (q, t, u, F) {
      var z = F[0].pelvis.o[2];
      return {
        p: add([CA(1) + lerp(1.7, 0.6, q), lerp(0.7, 1.15, q), z + lerp(4.4, 3.5, q)], C.mano(t, 0.02, 3)),
        m: [CA(1), lerp(1.2, 1.42, q), z],
        fov: 47,
        rola: lerp(4, -1, q),
        libre: true,
        ap: 0.003
      };
    }
  });
  // ...y pierde el oro
  var MED = {
    nuca: false,
    medalla: true,
    mochila: false,
    viento: [0, 0, 0]
  };
  toma(63.56, 66.47, 'el oro', {
    c: [EV[0], EV[1]],
    luz: LUZ.estadioOro,
    figs: [{
      modelo: de({
        manoL: 'relajada',
        manoR: 'relajada'
      }),
      ropa: MED,
      sudor: 0.4,
      cara: function (t) {
        return t < 65.2 ? {
          boca: 'seria',
          cejas: -0.2,
          alza: 0.7,
          parpado: 0
        } : TRISTE(t);
      },
      pose: function (u) {
        var p = st(u, {
            p: [EV[0] + 1.07, 0.42, EV[1]],
            suelo: function () {
              return 0.42;
            }
          }),
          e = suave(0.5, 0.95, u) * (1 - suave(1.7, 2.2, u));
        p.cabeza[1] += -52 * e;
        p.cabeza[0] += -8 * e + 14 * suave(1.8, 2.3, u);
        p.torax[1] += -8 * e;
        return p;
      }
    }, {
      modelo: rival(0, {
        manoL: 'puno',
        manoR: 'puno'
      }),
      ropa: MED,
      cara: FELIZ,
      pose: function (u) {
        return C.festeja(st(u + 1, {
          p: [EV[0], 0.64, EV[1]],
          suelo: function () {
            return 0.64;
          }
        }), u, 1, {
          vel: 5
        });
      }
    }, {
      modelo: rival(1),
      ropa: MED,
      cara: SER,
      pose: function (u) {
        return st(u + 2, {
          p: [EV[0] - 1.07, 0.28, EV[1]],
          suelo: function () {
            return 0.28;
          }
        });
      }
    }],
    obj: function (ob) {
      G.podio(ob, 'po', [EV[0], 0, EV[1]]);
    },
    polvo: function (e, u) {
      for (var i = 0; i < 90; i++) {
        var c = (u * 0.35 + azar(i * 3)) % 1;
        e(EV[0] - 2.6 + 5.2 * azar(i) + 0.2 * Math.sin(u * 3 + i), 4.6 - 4.6 * c, EV[1] - 1.2 + 2.4 * azar(i * 7), 0.028, i + u * 5, 1, 2, i, [1, 0.88, 0.09][i % 3], [0.78, 0.23, 0.63][i % 3], [0, 0.18, 0.42][i % 3], 1);
      }
    },
    cam: cam([EV[0] - 0.6, 1.15, EV[1] + 5.4], [EV[0] + 0.15, 1.42, EV[1]], [EV[0] + 1.0, 1.65, EV[1] + 4.2], [EV[0] + 0.62, 1.50, EV[1]], [50, 46], {
      r: [-2, 1]
    })
  });

  /* ============================================================
     7 · LA VERDAD, LA PREGUNTA
     ============================================================ */
  toma(66.47, 68.30, 'todo esto', {
    c: [EV[0], EV[1]],
    luz: LUZ.estadioOro,
    modelo: GAR,
    sudor: 0.8,
    cara: CONC,
    pose: function (u) {
      return C.pertiga(0.50 + u * 0.46, SP, AP, HP).pose;
    },
    obj: function (ob, u) {
      pistaP(ob);
      G.garrocha(ob, 'gaP', C.pertiga(0.50 + u * 0.46, SP, AP, HP).V);
    },
    cam: function (q, t, u, F) {
      var y = F[0].pelvis.o[1];
      return {
        p: add([EV[0] + lerp(2.6, 3.6, q), lerp(3.0, 3.9, q), EV[1] + lerp(3.6, 3.9, q)], C.mano(t, 0.02, 3)),
        m: [EV[0], y + lerp(0.1, -0.1, q), EV[1] - 1.0],
        fov: 54,
        rola: lerp(-6, 3, q),
        libre: true,
        ap: 0.003
      };
    }
  });
  toma(68.30, 70.32, 'verdadera locura', {
    c: [CA(3), 60],
    luz: LUZ.estadioOro,
    modelo: de({
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    sudor: 1,
    cara: SOPLA,
    pose: function (u) {
      return C.acostado(u, {
        p: [CA(3), 0, 60],
        rumbo: 0
      });
    },
    polvo: function (e, u, t, F) {
      sudor(e, u, F[0], 8);
    },
    cam: cam([CA(3) + 1.0, 2.0, 61.0], [CA(3), 0.2, 60.2], [CA(3) - 0.2, 3.1, 60.5], [CA(3), 0.1, 60.1], [48, 50], {
      r: [10, -8]
    })
  });
  habla(70.32, 73.36, 'tan loco', {
    p: [CA(3), 0, 96],
    rumbo: 6,
    loco: [0.15, 2.2],
    cam: cam([CA(3) + 0.75, 1.36, 99.0], [CA(3), 1.36, 96], [CA(3) + 0.42, 1.47, 98.3], [CA(3), 1.45, 96], [47, 43], {
      r: [-2, 1]
    })
  });
  habla(73.36, 74.60, 'te leo', {
    p: [CA(3), 0, 96],
    rumbo: 6,
    g: 'mano',
    cej: {
      cejas: 0.05,
      feliz: true
    },
    cam: cam([CA(3) - 0.42, 1.52, 98.0], [CA(3), 1.50, 96], [CA(3) - 0.30, 1.55, 97.75], [CA(3), 1.52, 96], [43, 41], {
      r: [1, 0]
    })
  });
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Decatlón olímpico (cine 3D)',
    etapaPre: 'DÍA ',
    paso: 'paso',
    accion: 2.03,
    escenas: [{
      nombre: 'gancho',
      dur: 5.76,
      vo: 'Si estás loco y algún día quieres competir en 10 pruebas de atletismo en dos días, mira este video.'
    }, {
      nombre: 'que es',
      dur: 11.67,
      vo: 'Es una prueba combinada de atletismo que reúne 10 disciplinas disputadas en dos días consecutivos. Gana quien acumule más puntos según la tabla oficial de puntuación.'
    }, {
      nombre: 'dia 1',
      dur: 8.73,
      vo: 'En el día uno arrancas explosivo. 100 metros planos, salto de longitud y lanzamiento de bala de 7,26 kilos.'
    }, {
      nombre: 'dia 1 b',
      dur: 9.10,
      vo: 'Luego en ese mismo día haces piernas, salto de altura y 400 metros a toda velocidad antes de ir a descansar ese día.'
    }, {
      nombre: 'dia 2',
      dur: 10.33,
      vo: 'En el día dos haces ritmo y técnica. Haces 110 metros con vallas y lanzamiento de disco de 2 kilos cuando tu cuerpo ya tiene fatiga.'
    }, {
      nombre: 'pertiga',
      dur: 9.02,
      vo: 'Después viene la pértiga y la jabalina. Dos pruebas de coordinación fina donde un error técnico te puede costar muy caro el puntaje.'
    }, {
      nombre: 'mil quinientos',
      dur: 11.86,
      vo: 'Y por último los 1.500 metros finales. Tres vueltas y tres cuartos en pista. Puede ganar la última carrera y aún así perder el oro por los puntos acumulados.'
    }, {
      nombre: 'verdad',
      dur: 3.85,
      vo: 'La verdad, todo esto suena a una verdadera locura.'
    }, {
      nombre: 'pregunta',
      dur: 4.28,
      vo: 'Y tú, ¿estás tan loco para hacer un decatlón olímpico? Te leo en los comentarios.'
    }],
    rotulos: [[0.05, 1.54, '¿ESTÁS *LOCO*?', 1.25], [1.70, 2.84, '¡A *COMPETIR*!', 1.2], [3.00, 4.54, '*10* PRUEBAS', 1.35], [4.70, 5.68, 'EN *DOS* DÍAS', 1.25], [5.84, 8.22, '*DECATLÓN*', 1.4], [8.38, 10.97, '*10* DISCIPLINAS', 1.15], [11.13, 13.07, '*DOS* DÍAS SEGUIDOS', 0.95], [13.23, 17.35, 'GANA EL QUE *SUMA*', 1.0], [20.00, 21.60, '*100* METROS', 1.3], [21.76, 22.5, 'SALTO DE *LONGITUD*', 0.95], [23.24, 26.08, 'LANZAMIENTO DE *BALA*', 0.88], [28.13, 30.64, 'SALTO DE *ALTURA*', 1.05], [30.80, 33.18, '*400* METROS', 1.3], [33.34, 35.18, 'A *DESCANSAR*', 1.2], [37.80, 40.78, '*110* CON VALLAS', 1.15], [40.94, 43.06, 'LANZAMIENTO DE *DISCO*', 0.86], [43.22, 45.51, '*FATIGA*', 1.45], [45.67, 47.34, '*PÉRTIGA*', 1.45], [47.50, 49.02, '*JABALINA*', 1.4], [49.18, 50.92, '*COORDINACIÓN* FINA', 0.95], [51.08, 52.92, 'UN *ERROR*', 1.35], [53.08, 54.53, 'SALE *CARO*', 1.3], [54.69, 58.12, 'LOS *1.500* METROS', 1.05], [58.28, 60.78, '*3* VUELTAS Y *¾*', 1.15], [60.94, 63.48, '¡GANA LA *CARRERA*!', 1.0], [63.64, 66.39, 'PIERDE EL *ORO*', 1.15], [68.38, 70.24, '¡QUÉ *LOCURA*!', 1.2], [70.40, 73.28, '¿TAN *LOCO*?', 1.3]],
    etapas: [[17.51, 19.84, 1, 'EXPLOSIVO'], [35.34, 37.64, 2, 'RITMO Y TÉCNICA']],
    fichas: [[25.0, 26.08, '7,26 KG', 'amarillo'], [42.0, 43.06, '2 KG', 'amarillo'], [64.9, 66.39, 'MANDAN LOS PUNTOS', 'rojo']],
    contadores: [],
    claves: {
      loco: 'rojo',
      'día': 'amarillo',
      dos: 'amarillo',
      '10': 'amarillo',
      pruebas: 'amarillo',
      atletismo: 'amarillo',
      disciplinas: 'amarillo',
      puntos: 'verde',
      gana: 'verde',
      explosivo: 'rojo',
      '100': 'amarillo',
      longitud: 'amarillo',
      bala: 'amarillo',
      '7,26': 'rojo',
      piernas: 'amarillo',
      altura: 'amarillo',
      '400': 'amarillo',
      velocidad: 'rojo',
      descansar: 'verde',
      ritmo: 'verde',
      'técnica': 'verde',
      '110': 'amarillo',
      vallas: 'amarillo',
      disco: 'amarillo',
      fatiga: 'rojo',
      'pértiga': 'amarillo',
      jabalina: 'amarillo',
      'coordinación': 'verde',
      error: 'rojo',
      caro: 'rojo',
      puntaje: 'verde',
      '1.500': 'amarillo',
      tres: 'amarillo',
      ganar: 'verde',
      perder: 'rojo',
      oro: 'amarillo',
      acumulados: 'verde',
      locura: 'rojo',
      'decatlón': 'amarillo',
      'olímpico': 'amarillo',
      comentarios: 'amarillo'
    },
    suena: [['publico', 0.1, 0.4], ['ding', 0.5, 0.3], ['bocina', 1.68, 0.4], ['whoosh', 1.75, 0.35], ['whoosh', 2.88, 0.36], ['whoosh', 3.35, 0.25], ['whoosh', 4.4, 0.25], ['whoosh', 4.58, 0.32], ['whoosh', 5.72, 0.4], ['publico', 5.9, 0.6], ['whoosh', 8.26, 0.34], ['metal', 8.6, 0.25], ['whoosh', 11.01, 0.4], ['whoosh', 13.11, 0.34], ['pop', 13.6, 0.3], ['pop', 13.9, 0.3], ['pop', 14.15, 0.3], ['pop', 14.4, 0.3], ['pop', 14.7, 0.3], ['pop', 14.95, 0.3], ['pop', 15.2, 0.3], ['pop', 15.5, 0.3], ['pop', 15.75, 0.3], ['ding', 16.2, 0.4], ['whoosh', 17.39, 0.36], ['bocina', 18.05, 0.4], ['whoosh', 18.2, 0.3], ['whoosh', 19.88, 0.36], ['publico', 20.4, 0.5], ['whoosh', 21.64, 0.34], ['golpe', 21.94, 0.3], ['arena', 22.82, 0.6], ['whoosh', 23.12, 0.32], ['jadeo', 24.5, 0.4], ['whoosh', 24.7, 0.3], ['publico', 25.2, 0.4], ['whoosh', 26.12, 0.34], ['jadeo', 26.6, 0.25], ['whoosh', 28.01, 0.34], ['golpe', 28.67, 0.3], ['golpe', 29.75, 0.4], ['publico', 29.8, 0.5], ['whoosh', 30.68, 0.36], ['jadeo', 31.4, 0.35], ['jadeo', 32.4, 0.35], ['whoosh', 33.22, 0.3], ['jadeo', 33.6, 0.35], ['jadeo', 34.5, 0.3], ['whoosh', 35.22, 0.36], ['whoosh', 37.68, 0.36], ['whoosh', 38.3, 0.22], ['whoosh', 39.5, 0.22], ['madera', 39.5, 0.4], ['whoosh', 40.82, 0.34], ['whoosh', 41.6, 0.4], ['whoosh', 42.3, 0.35], ['whoosh', 43.10, 0.3], ['jadeo', 43.4, 0.4], ['jadeo', 44.3, 0.4], ['whoosh', 45.55, 0.36], ['golpe', 46.02, 0.35], ['whoosh', 46.6, 0.3], ['whoosh', 47.38, 0.34], ['whoosh', 48.45, 0.45], ['whoosh', 49.06, 0.3], ['whoosh', 50.96, 0.36], ['metal', 51.72, 0.4], ['golpe', 52.5, 0.4], ['error', 53.1, 0.35], ['whoosh', 54.57, 0.36], ['jadeo', 55.4, 0.3], ['whoosh', 58.16, 0.4], ['pop', 58.9, 0.3], ['pop', 59.5, 0.3], ['pop', 60.1, 0.3], ['ding', 60.5, 0.4], ['whoosh', 60.82, 0.36], ['publico', 62.4, 0.7], ['whoosh', 63.52, 0.34], ['publico', 63.7, 0.4], ['error', 65.2, 0.3], ['whoosh', 66.43, 0.4], ['whoosh', 68.26, 0.34], ['jadeo', 68.6, 0.35], ['whoosh', 70.28, 0.36], ['pop', 73.40, 0.3]]
  });
})(window);
