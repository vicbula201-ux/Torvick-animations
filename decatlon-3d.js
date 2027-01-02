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
  // el sol a 52 grados de la camara: se mira donde esta Tor a mitad del plano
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
    return C.solLado(c, q.lado == null ? 52 : q.lado, q.alto == null ? 34 : q.alto);
  }
  function toma(a, b, n, q) {
    var L0z = q.luz || LUZ.estadio,
      lz = Object.assign({}, L0z, {
        ambK: L0z.ambK * (q.amb || 0.52),
        solK: L0z.solK * (q.sol || 1.20)
      }),
      so = q.lado === false || q.luzT ? null : solDe(q, a, b),
      ult = null,
      cv = C.conVida(q.cam, Object.assign({
        mano: 0.008
      }, q.vida)),
      no = q.focos;
    if (so) lz.sol = so;
    k.plano(a, b, n, 'estadio', Object.assign({
      sombraR: 4
    }, q, {
      luz: lz,
      cam: function (x, t, u, F, to) {
        ult = cv(x, t, u, F, to);
        return ult;
      },
      luces: q.luces || function (F) {
        return F[0] && q.filo !== 0 ? [C.contraluz(F[0], ult, {
          k: q.filo || (no ? 9 : 4),
          color: no ? 0x9FC4FF : 0xFFD6A0,
          lado: q.filoL,
          alto: 1.2
        })] : [];
      },
      sinSitio: true,
      lugar: C.lugarEstadio(q.c ? q.c[0] : 0, q.c ? q.c[1] : 50, q.lug),
      obj: function (ob, u, t, F, qq, ac) {
        G.estadio(ob, {
          focos: q.focos
        });
        if (q.obj) q.obj(ob, u, t, F, qq, ac);
      },
      polvo: function (e, u, t, F, v) {
        C.destellos(e, t, q.flash == null ? 0.8 : q.flash);
        if (q.haces && F && F[0]) {
          var g = F[0].torax.o;
          C.rayosSol(e, v, t, {
            de: [g[0] - 3, 9, g[2] - 9],
            a: [g[0], 0, g[2] - 5],
            abre: 7,
            n: 6,
            w: [0.2, 1.6],
            color: no ? [0.6, 0.78, 1] : [1, 0.86, 0.62],
            k: 0.06 * q.haces,
            sem: a
          });
        }
        if (q.polvo) q.polvo(e, u, t, F, v);
      }
    }));
  }
  function cams(a, b, n, q, L) {
    C.camaras(toma, a, b, n, q, L);
  }
  var V4 = C.camViva;
  // camara que va con Tor: la altura es la del lienzo (no la del cuerpo), x y z desde su pelvis
  function tras(p, m, p2, m2, f, o) {
    o = o || {};
    p2 = p2 || p;
    m2 = m2 || m;
    return function (q, t, u, F) {
      var c = F[0] && F[0].pelvis.o || [0, 1, 0],
        e = o.lin ? q : suave(-0.06, 1.06, q),
        a = mez(p, p2, e),
        b = mez(m, m2, e),
        y = o.y ? (c[1] - 1) * o.y : 0;
      return {
        p: add([(o.x != null ? o.x : c[0]) + a[0], a[1] + y, c[2] + a[2]], C.mano(t, o.mano || 0.014, 3)),
        m: [(o.x != null ? o.x : c[0]) + b[0], b[1] + y, c[2] + b[2]],
        fov: Array.isArray(f) ? lerp(f[0], f[1], e) : f,
        libre: true,
        ap: o.ap == null ? 0.004 : o.ap,
        rola: o.r ? lerp(o.r[0], o.r[1], e) : 0
      };
    };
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
  var HA = 1.96,
    SA = C.sitioA([EV[0], 0, EV[1]], 0),
    AA = C.hasta(SA, -0.34, -1.02, {
      v: 6.6,
      f: 1.75,
      d: 0.25,
      alza: 0.42
    });
  var HP = 4.75,
    SP = C.sitioA([EV[0], 0, EV[1]], 0),
    AP = C.hasta(SP, 0, -0.62 - Math.cos(25.2 * Math.PI / 180) * 4.7 - 0.04, {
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
  var SJ = C.sitioA([EV[0], 0, EV[1]], 0),
    JAV = de({
      manoL: 'relajada',
      manoR: 'agarra'
    });
  function dirJ(u) {
    var a = suave(0.66, 0.95, u);
    return norma([lerp(0.10, 0, a), lerp(0.42, 0.60, a), 1]);
  }
  function balaObj(ob, u, F, w0, v) {
    G.circulo(ob, 'ciB', [EV[0], 0, EV[1]], 1.07);
    G.contencion(ob, 'coB', [EV[0], 0, EV[1]]);
    G.sector(ob, 'seB', [EV[0], 0, EV[1]]);
    var te = 1.20,
      x = u - w0 - te;
    G.bala(ob, 'laB', x < 0 ? balaMano(F[0]) : vuela(balaMano(sueltaDe(function (w) {
      return C.lanzaBala(w, SB);
    }, te)), v || [0.1, 4.6, 6.6], x));
  }
  function jabObj(ob, u, F, w0) {
    G.calle(ob, 'caJ', [EV[0], 0, EV[1] - 30], 4, 31.4);
    var w = u - w0,
      te = 0.95,
      x = w - te;
    if (x < 0) G.jabalina(ob, 'laJ', C.enPuno(F[0], 'R').o, dirJ(w));else {
      var p0 = C.enPuno(sueltaDe(function (z) {
        return C.lanzaJabalina(z, SJ);
      }, te), 'R').o;
      G.jabalina(ob, 'laJ', add(p0, [0, 9.5 * x - 4.9 * x * x, 17 * x]), [0, 9.5 - 9.8 * x, 17]);
    }
  }
  function altObj(ob) {
    G.calle(ob, 'caA', [EV[0], 0, EV[1] - 22], 7, 22);
    G.altura(ob, 'al', [EV[0], 0, EV[1]], HA, 0);
  }

  /* ============================================================
     1 · EL GANCHO: ocho planos, uno por prueba
     ============================================================ */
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
  function llegan(u0) {
    return FIN.map(function (r, i) {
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
          return C.locomocion((u0 || 0.3) + u, r.A);
        }
      };
    });
  }
  // 1a: la valla, encima del lente, en camara lenta
  var ZH = ZV + 9.14 * 2;
  toma(0, 0.78, 'loco', {
    c: [CA(3), ZH],
    lado: -56,
    figs: vallan(VA, 1.86),
    tau: C.lento(0, 0.26, 0.40, 0.46, 0.34).tau,
    obj: function (ob) {
      vallas(ob, 0, 5, [2, 3, 4, 5]);
    },
    cam: V4([CA(3) - 0.60, 0.42, ZH + 3.3], [CA(3) + 0.05, 1.45, ZH], [CA(3) - 0.40, 0.34, ZH + 3.1], [CA(3) + 0.05, 1.72, ZH + 0.3], [58, 57], {
      r: [-10, 3]
    })
  });
  // 1b: la bala sale hacia el que mira
  toma(0.78, 1.28, 'bala al lente', {
    c: [EV[0], EV[1] + 3],
    modelo: de({
      manoL: 'relajada',
      manoR: 'abierta'
    }),
    sudor: 0.8,
    cara: CONC,
    lado: 56,
    tau: C.lento(0.78, 1.06, 1.17, 0.30, 0.34).tau,
    pose: function (u) {
      return C.lanzaBala(u, SB);
    },
    obj: function (ob, u, t, F) {
      balaObj(ob, u, F, 0);
    },
    cam: V4([EV[0] + 0.55, 1.05, EV[1] + 2.5], [EV[0] - 0.05, 1.50, EV[1] + 0.1], [EV[0] + 0.45, 1.00, EV[1] + 2.2], [EV[0] - 0.10, 1.68, EV[1] + 0.1], [56, 54], {
      r: [8, -3]
    })
  });
  // 1c: pasa de espaldas la barra, desde abajo
  toma(1.28, 1.92, 'por encima de la barra', {
    c: [EV[0], EV[1]],
    modelo: VEL,
    sudor: 0.8,
    cara: CONC,
    lado: 110,
    filo: 6,
    tau: C.lento(1.28, 0.29, 0.42, 0.34, 0.40).tau,
    pose: function (u) {
      return C.fosbury(u, SA, AA, HA);
    },
    obj: altObj,
    cam: V4([EV[0] - 2.3, 0.95, EV[1] - 1.5], [EV[0] + 0.05, 1.85, EV[1] + 0.05], [EV[0] - 1.9, 0.98, EV[1] - 1.3], [EV[0] + 0.05, 1.95, EV[1] + 0.1], [60, 56], {
      r: [-12, 4]
    })
  });
  // 1d: los tacos, a ras de la pista
  toma(1.92, 2.48, 'sale disparado', {
    c: [CA(3), 2],
    figs: salen(LIS, 0.06, function () {
      return 1;
    }),
    obj: function (ob) {
      tacos(ob, LIS);
    },
    polvo: function (e, u) {
      humito(e, u, 0.06, LIS);
    },
    cam: tras([0.85, 0.22, 2.3], [0, 0.80, 0], [0.65, 0.30, 2.0], [0, 0.98, 0], [60, 56], {
      r: [9, -3]
    })
  });
  // 1e: cabeza abajo en la garrocha
  toma(2.48, 3.20, 'la garrocha', {
    c: [EV[0], EV[1] - 2],
    modelo: GAR,
    sudor: 0.8,
    cara: CONC,
    lado: 112,
    filo: 7,
    pose: function (u) {
      return C.pertiga(0.62 + u * 0.80, SP, AP, HP).pose;
    },
    obj: function (ob, u) {
      pistaP(ob);
      G.garrocha(ob, 'gaP', C.pertiga(0.62 + u * 0.80, SP, AP, HP).V);
    },
    cam: tras([-4.7, 0.9, 1.5], [0, 2.1, 0], [-4.3, 1.1, 0.9], [0, 2.35, 0], [46, 43], {
      r: [-14, 4],
      y: 0.55
    })
  });
  // 1f: la jabalina, por encima de la camara
  toma(3.20, 4.0, 'la jabalina', {
    c: [EV[0], EV[1]],
    modelo: JAV,
    sudor: 0.8,
    cara: CONC,
    lado: -56,
    tau: C.lento(3.20, 0.60, 0.88, 0.40, 0.34).tau,
    pose: function (u) {
      return C.lanzaJabalina(u, SJ);
    },
    obj: function (ob, u, t, F) {
      jabObj(ob, u, F, 0);
    },
    cam: V4([EV[0] + 1.15, 0.62, EV[1] + 2.9], [EV[0], 1.40, EV[1] + 0.1], [EV[0] + 0.85, 0.55, EV[1] + 2.6], [EV[0] - 0.05, 1.58, EV[1] + 0.2], [56, 52], {
      r: [7, -3]
    })
  });
  // 1g: la cara a toda velocidad
  toma(4.0, 4.70, 'a fondo', {
    c: [CA(3), 84],
    figs: llegan(0.3),
    polvo: function (e, u, t, F) {
      sudor(e, u, F[0], 16);
    },
    cam: tras([-0.50, 1.36, 1.75], [0, 1.50, 0], [-0.35, 1.44, 1.45], [0, 1.54, 0], [46, 43], {
      r: [-6, 2]
    })
  });
  // 1h: y le señala al que mira
  function senala(a, b, n, q) {
    toma(a, b, n, Object.assign({
      c: [CA(3), 96],
      modelo: de({
        manoL: 'puno',
        manoR: 'senala'
      }),
      sudor: 0.5,
      cara: function (t) {
        return Object.assign(k.boca(t), {
          cejas: 0.35,
          parpado: 0
        });
      },
      pose: function (u) {
        var p = C.parado(a + u, {
            p: [CA(3), 0, 96],
            rumbo: 4,
            ancho: 0.18,
            suelo: function () {
              return 0;
            }
          }),
          x = suave(-0.05, 0.22, u),
          e = x + 0.08 * Math.sin(Math.PI * suave(0, 0.42, u));
        p.torax[1] += 9 * e;
        p.cabeza[1] -= 9 * e;
        return C.miraA(C.senalaCamara(p, e, [CA(3) - 0.05, 1.42, 98.0], {
          largo: 0.50
        }), [CA(3) + 0.05, 1.45, 98.2], 1);
      }
    }, q));
  }
  senala(4.70, 5.76, 'mira este video', {
    haces: 1,
    cam: V4([CA(3) + 0.55, 1.05, 99.0], [CA(3), 1.25, 96], [CA(3) + 0.22, 1.35, 98.1], [CA(3), 1.42, 96], [54, 50], {
      r: [7, 0]
    })
  });

  /* ============================================================
     2 · QUE ES
     ============================================================ */
  toma(5.76, 7.20, 'el estadio', {
    c: [20, 50],
    lado: false,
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
    cam: V4([104, 58, 206], [42, 0, 74], [70, 44, 184], [42, 0, 64], [54, 50], {
      r: [-9, 1],
      mano: 0.05,
      ap: 0
    })
  });
  // entra a la pista, de espaldas y a contraluz
  var EN = C.actor(C.CAMINA, {
    v: 1.5,
    x: CA(3),
    z: 20
  });
  toma(7.20, 8.30, 'entra al estadio', {
    c: [CA(3), 26],
    luz: LUZ.estadioOro,
    lado: 128,
    alto: 26,
    filo: 6,
    haces: 1.6,
    modelo: de({
      manoL: 'relajada',
      manoR: 'relajada'
    }),
    pose: function (u) {
      return C.locomocion(2 + u, EN);
    },
    cam: tras([0.9, 0.35, -2.9], [-0.1, 1.45, 2], [0.5, 0.50, -2.3], [-0.05, 1.55, 2], [62, 58], {
      r: [-7, 1]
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
  cams(8.30, 11.05, 'diez disciplinas', {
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
    cam: V4([EV[0] - 2.7, 0.42, EV[1] + 2.7], [EV[0] - 0.9, 0.62, EV[1]], [EV[0] - 1.2, 0.38, EV[1] + 2.9], [EV[0] + 0.0, 0.85, EV[1]], [60, 58], {
      r: [-8, 1]
    })
  }, [[9.12, V4([EV[0] + 1.0, 0.20, EV[1] + 2.0], [EV[0] + 0.62, 0.52, EV[1] + 0.2], [EV[0] + 0.5, 0.24, EV[1] + 2.2], [EV[0] + 0.55, 0.95, EV[1] - 0.2], [60, 58], {
    r: [8, -2]
  }), {
    lado: -52
  }], [10.10, V4([EV[0] + 1.2, 1.15, EV[1] + 4.6], [EV[0] + 0.75, 1.55, EV[1]], [EV[0] + 0.5, 1.30, EV[1] + 3.9], [EV[0] + 0.45, 1.50, EV[1]], [60, 56], {
    r: [-4, 1]
  }), {}]]);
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
  cams(11.05, 13.15, 'dos dias', {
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
    cam: V4([CA(3) + 1.3, 0.32, 53.2], [CA(3) + 0.1, 1.30, 50], [CA(3) + 0.2, 0.38, 52.8], [CA(3), 1.38, 50], [60, 56], {
      r: [7, 0]
    })
  }, [[12.10, V4([CA(3) - 1.0, 1.15, 52.1], [CA(3), 1.42, 50], [CA(3) - 0.5, 1.30, 51.8], [CA(3), 1.48, 50], [50, 46], {
    r: [-5, 1]
  }), {}]]);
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
  cams(13.15, 17.43, 'la tabla', {
    haces: 0.8,
    c: [EV[0], EV[1]],
    modelo: de({
      manoL: 'senala',
      manoR: 'relajada'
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
      C.lleva(p, 'L', [EV[0] - 0.64, 1.72, EV[1] + 2.52], e, {
        polo: [0.5, -1, 0.1],
        dedos: norma([0.75, 0.55, -0.35]),
        pulgar: norma([-0.4, 0.8, 0.3])
      });
      return p;
    },
    obj: function (ob, u) {
      tablero(ob, [EV[0] + 0.45, 1.15, EV[1] - 0.8], function (i) {
        return MARC[i] * suave(0.35 + i * 0.27, 0.75 + i * 0.27, u);
      });
    },
    cam: V4([EV[0] + 2.3, 0.7, EV[1] + 9.8], [EV[0] + 0.1, 2.85, EV[1]], [EV[0] + 0.9, 0.9, EV[1] + 9.0], [EV[0] + 0.15, 2.95, EV[1]], [58, 56], {
      r: [-7, 0]
    })
  }, [[14.22, V4([EV[0] + 2.0, 1.5, EV[1] + 5.9], [EV[0] + 0.50, 2.95, EV[1] - 0.8], [EV[0] + 1.1, 1.7, EV[1] + 5.7], [EV[0] + 0.42, 2.95, EV[1] - 0.8], [60, 58], {
    r: [6, -1]
  }), {
    lado: -50
  }], [15.42, V4([EV[0] - 0.35, 1.30, EV[1] + 4.9], [EV[0] - 1.2, 1.52, EV[1] + 2.6], [EV[0] - 0.55, 1.42, EV[1] + 4.5], [EV[0] - 1.2, 1.56, EV[1] + 2.6], [46, 43], {
    r: [-4, 1]
  }), {}], [16.45, V4([EV[0] - 2.0, 1.35, EV[1] + 6.9], [EV[0] + 0.1, 2.75, EV[1] - 0.6], [EV[0] - 1.6, 1.45, EV[1] + 7.6], [EV[0] + 0.15, 2.85, EV[1] - 0.6], [62, 60], {
    r: [4, 0]
  }), {
    lado: -50
  }]]);

  /* ============================================================
     3 · DIA UNO: 100 m, longitud, bala, altura, 400 m
     ============================================================ */
  var LI2 = [corredor(1, 0.60), corredor(2, 0.58, {}, 0.05), corredor(3, 0.62, {}, 0.04), corredor(4, 0.6, {}, 0.07), corredor(5, 0.61, {}, 0.03)];
  cams(17.43, 19.92, 'dia uno', {
    c: [CA(3), 6],
    figs: salen(LI2, 1.66, function (u) {
      return suave(0.55, 1.1, u);
    }),
    obj: function (ob) {
      tacos(ob, LI2);
    },
    polvo: function (e, u) {
      humito(e, u, 1.66, LI2);
    },
    cam: V4([CA(0) + 2.6, 0.30, 1.9], [CA(2), 0.62, -0.2], [CA(0) + 2.0, 0.36, 1.6], [CA(2) + 0.3, 0.72, -0.2], [58, 54], {
      r: [7, 0]
    })
  }, [[18.34, V4([CA(1) - 0.50, 0.30, 1.95], [CA(1), 0.88, 0], [CA(1) - 0.34, 0.26, 1.70], [CA(1), 0.98, 0], [50, 48], {
    r: [-7, 1]
  }), {
    lado: -54
  }], [19.04, function (q, t, u, F) {
    var z = Math.max(0, F[0].pelvis.o[2]);
    return {
      p: add([CA(0) + lerp(2.1, 2.5, q), lerp(0.32, 0.70, q), z + lerp(2.2, 2.6, q)], C.mano(t, 0.02, 3)),
      m: [CA(1) - 0.1, lerp(0.78, 1.12, q), z + 0.1],
      fov: lerp(58, 54, q),
      rola: lerp(8, -2, q),
      libre: true,
      ap: 0.003
    };
  }, {}]]);
  cams(19.92, 21.39, 'cien metros', {
    c: [CA(3), 90],
    figs: llegan(0.3),
    polvo: function (e, u, t, F) {
      sudor(e, u, F[0], 10);
    },
    cam: tras([1.5, 0.45, 3.6], [0, 1.18, 0], [1.0, 0.62, 2.9], [0, 1.28, 0], [54, 50], {
      r: [-7, 1]
    })
  }, [[20.83, tras([2.9, 0.85, 0.9], [-0.1, 1.10, 0.25], [2.7, 0.95, 1.5], [-0.1, 1.15, 0.2], [56, 52], {
    r: [5, -2],
    ap: 0.003
  }), {
    lado: -54
  }]]);
  // la longitud: bate a los 0,42 s de la toma
  var SL = C.sitioA([EV[0], 0, EV[1]], 0),
    AL = C.hasta(SL, 0, 0.30, {
      v: 8.9
    });
  cams(21.39, 22.59, 'longitud', {
    c: [EV[0], EV[1] + 4],
    modelo: VEL,
    sudor: 0.7,
    cara: CONC,
    pose: function (u) {
      return C.largo(u - 0.30, SL, AL);
    },
    obj: function (ob) {
      G.calle(ob, 'caL', [EV[0], 0, EV[1] - 30], 1.3, 31.2);
      G.tablaBatida(ob, 'tbL', [EV[0], 0.006, EV[1] + 0.05]);
      G.fosoSalto(ob, 'foL', [EV[0], 0, EV[1] + 1.4]);
    },
    polvo: function (e, u) {
      C.golpeArena(e, [EV[0], 0.03, EV[1] + 7.0], u - 1.18, {
        n: 420,
        v: 3.8,
        dir: [0, 0.5, 0.7],
        tam: 1.3
      });
    },
    cam: V4([EV[0] + 1.7, 0.22, EV[1] + 2.2], [EV[0], 0.95, EV[1] - 1.4], [EV[0] + 1.8, 0.24, EV[1] + 2.9], [EV[0], 1.50, EV[1] + 0.6], [62, 60], {
      r: [-8, 2]
    })
  }, [[21.79, function (q, t, u, F) {
    var e = suave(0, 1, q),
      h = F[0].pelvis.o;
    return {
      p: add([EV[0] - lerp(1.5, 1.2, e), lerp(0.45, 0.42, e), EV[1] + lerp(9.9, 9.7, e)], C.mano(t, 0.012, 5)),
      m: [EV[0], h[1] + 0.10, h[2]],
      fov: lerp(44, 52, e),
      rola: lerp(7, -2, e),
      libre: true,
      ap: 0.004
    };
  }, {
    lado: -54,
    vida: {
      hits: [1.18],
      fuerza: 1.2
    }
  }]]);
  // la bala: suelta en 1,20
  var LB = C.lento(24.45, 0.94, 1.14, 0.55, 0.30);
  cams(22.59, 26.16, 'bala', {
    c: [EV[0], EV[1] + 3],
    modelo: de({
      manoL: 'relajada',
      manoR: 'abierta'
    }),
    sudor: 0.7,
    cara: function (t) {
      return t < 23.9 ? SER(t) : t < 25.35 ? CONC(t) : FELIZ(t);
    },
    pose: function (u) {
      return C.lanzaBala(u - 0.92, SB);
    },
    obj: function (ob, u, t, F) {
      balaObj(ob, u, F, 0.92);
    },
    polvo: function (e, u, t, F) {
      sudor(e, u, F[0], 8);
    },
    cam: tras([-1.05, 0.75, -1.9], [0.0, 1.22, 0], [-0.75, 0.66, -1.7], [0.0, 1.12, 0], [52, 49], {
      r: [7, -1]
    })
  }, [[23.39, function (q, t, u, F) {
    var e = suave(0, 1, q);
    return {
      p: add([EV[0] - lerp(3.1, 2.5, e), lerp(0.45, 0.70, e), EV[1] + lerp(0.9, 2.4, e)], C.mano(t, 0.014, 3)),
      m: [EV[0], lerp(0.98, 1.15, e), lerp(F[0].pelvis.o[2], EV[1] + 0.2, 0.35)],
      fov: lerp(54, 50, e),
      rola: lerp(-6, 1, e),
      libre: true,
      ap: 0.004
    };
  }, {
    lado: -54
  }],
  // suelta, en camara lenta, hacia el lente
  [24.45, V4([EV[0] - 1.35, 0.72, EV[1] + 2.7], [EV[0], 1.38, EV[1] + 0.1], [EV[0] - 1.05, 0.66, EV[1] + 2.5], [EV[0], 1.56, EV[1] + 0.2], [54, 51], {
    r: [-7, 2]
  }), {
    tau: LB.tau,
    pose: function (u) {
      return C.lanzaBala(u, SB);
    },
    obj: function (ob, u, t, F) {
      balaObj(ob, u, F, 0);
    }
  }], [25.47, V4([EV[0] - 1.0, 1.35, EV[1] + 2.5], [EV[0], 1.50, EV[1] + 0.3], [EV[0] - 0.7, 1.45, EV[1] + 2.2], [EV[0], 1.55, EV[1] + 0.3], [46, 43], {
    r: [-3, 1]
  }), {
    desde: 2.75,
    lado: -50
  }]]);
  // la altura
  cams(26.16, 28.05, 'haces piernas', {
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
    cam: tras([1.6, 0.26, 2.7], [0, 0.98, 0], [1.3, 0.32, 2.4], [0, 1.06, 0], [56, 53], {
      r: [-8, 2]
    })
  }, [[27.09, tras([-1.1, 0.62, 3.0], [0, 1.15, 0], [-0.8, 0.80, 2.4], [0, 1.28, 0], [54, 50], {
    r: [6, -1]
  }), {
    lado: -54
  }]]);
  var LA = C.lento(28.69, 0.02, 0.34, 0.62, 0.40);
  cams(28.05, 29.95, 'altura', {
    c: [EV[0], EV[1]],
    modelo: VEL,
    sudor: 0.8,
    cara: function (t) {
      return t < 29.5 ? CONC(t) : FELIZ(t);
    },
    pose: function (u) {
      return C.fosbury(u - 0.62, SA, AA, HA);
    },
    obj: altObj,
    cam: tras([2.7, 0.50, 1.5], [0.15, 1.18, 0.35], [2.6, 0.55, 0.7], [0.15, 1.30, 0.35], [58, 56], {
      r: [-7, 2]
    })
  }, [
  // la espalda en arco sobre la barra, en camara lenta
  [28.69, V4([EV[0] - 2.9, 1.25, EV[1] - 1.0], [EV[0] + 0.05, 1.75, EV[1] + 0.1], [EV[0] - 2.6, 1.45, EV[1] - 0.6], [EV[0] + 0.05, 1.72, EV[1] + 0.5], [58, 54], {
    r: [8, -2]
  }), {
    lado: 105,
    filo: 6,
    tau: LA.tau,
    pose: function (u) {
      return C.fosbury(u, SA, AA, HA);
    }
  }]]);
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
  // camara que gira con el corredor en la curva: [derecha, altura, adelante]
  function curva(p, m, p2, m2, f, rr) {
    return function (q, t, u, F) {
      var o = F[0].pelvis.o,
        Zm = F[0].mundo ? F[0].mundo.Z : F[0].pelvis.Z,
        r = Math.atan2(Zm[0], Zm[2]),
        s = Math.sin(r),
        c = Math.cos(r),
        w = function (v) {
          return [o[0] + c * v[0] + s * v[2], v[1], o[2] - s * v[0] + c * v[2]];
        },
        e = suave(-0.06, 1.06, q);
      return {
        p: add(w(mez(p, p2, e)), C.mano(t, 0.02, 3)),
        m: w(mez(m, m2, e)),
        fov: lerp(f[0], f[1], e),
        rola: lerp(rr[0], rr[1], e),
        libre: true,
        ap: 0.003
      };
    };
  }
  var CU = [enCurva(3, 62, 8.2, 2.05), enCurva(4, 60.6, 8.15, 2.0, 0.4), enCurva(2, 60.2, 8.2, 2.1, 0.7), enCurva(5, 63.6, 8.0, 2.05, 0.2)];
  cams(29.95, 33.26, 'cuatrocientos', {
    haces: 0.8,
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
    cam: curva([2.0, 0.40, 3.8], [0, 1.12, 0], [1.1, 0.62, 3.1], [0, 1.22, 0], [54, 50], [-9, 2])
  }, [[31.00, curva([2.7, 0.70, 0.6], [-0.1, 1.08, 0.3], [2.6, 0.85, 1.4], [-0.1, 1.12, 0.2], [56, 52], [6, -2]), {
    lado: -54
  }], [32.13, curva([0.55, 1.28, 1.9], [0, 1.45, 0], [0.35, 1.38, 1.5], [0, 1.50, 0], [46, 43], [-5, 2]), {}]]);
  // a descansar
  cams(33.26, 35.26, 'a descansar', {
    lado: false,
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
    amb: 0.34,
    filo: 12,
    haces: 1.6,
    cam: V4([CA(0) + 7.9, 0.34, 58.5], [CA(0) + 5.1, 0.72, 60.2], [CA(0) + 7.5, 0.42, 58.9], [CA(0) + 5.1, 0.80, 60.2], [56, 52], {
      r: [-7, 1]
    })
  }, [[34.34, function (q, t, u, F) {
    var c = F[0].cabeza.o;
    return {
      p: add([c[0] + lerp(0.62, 0.34, q), lerp(1.25, 1.55, q), c[2] - lerp(0.95, 0.70, q)], C.mano(t, 0.008, 3)),
      m: [c[0] + 0.02, 0.14, c[2] - 0.10],
      fov: lerp(46, 50, q),
      rola: lerp(-14, 4, q),
      libre: true,
      ap: 0.004
    };
  }, {}]]);

  /* ============================================================
     4 · DIA DOS: vallas y disco
     ============================================================ */
  var AN = C.actor(C.CAMINA, {
    v: 1.35,
    x: CA(3),
    z: 88
  });
  cams(35.26, 37.72, 'dia dos', {
    haces: 1,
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
    cam: tras([-1.3, 0.28, 3.1], [0, 1.15, 0], [-0.9, 0.40, 2.6], [0, 1.25, 0], [58, 54], {
      r: [-7, 1]
    })
  }, [[36.46, tras([1.05, 1.30, 1.9], [0, 1.42, 0], [0.70, 1.40, 1.6], [0, 1.48, 0], [47, 44], {
    r: [5, 0]
  }), {
    lado: -54
  }]]);
  var VB = [vallista(1, 0), vallista(2, -0.9, 0.05), vallista(3, -1.6, 0.02), vallista(4, -2.2, 0)];
  cams(37.72, 40.86, 'ciento diez vallas', {
    c: [CA(3), 45],
    sombraR: 5,
    figs: vallan(VB, 2.90),
    obj: function (ob, u) {
      vallas(ob, 1, 8, [1, 2, 3, 4], function (c, n) {
        return c === 4 && n === 4 ? 88 * suave(0, 1, clamp((u - 1.72) / 0.35, 0, 1)) : 0;
      });
    },
    cam: tras([3.1, 0.55, 2.6], [-0.1, 1.05, 0.4], [2.4, 0.62, 3.4], [-0.1, 1.12, 0.2], [56, 53], {
      r: [7, -1]
    })
  }, [[38.90, tras([-0.55, 0.50, 4.4], [0, 1.22, 0], [-0.40, 0.66, 3.6], [0, 1.30, 0], [50, 46], {
    r: [-6, 1]
  }), {
    lado: -54
  }], [39.90, tras([3.3, 1.05, -0.2], [0, 1.12, 0.3], [3.0, 1.10, 0.9], [0, 1.22, 0.2], [56, 53], {
    r: [4, -2],
    ap: 0.003
  }), {
    tau: C.lento(39.90, 2.44, 2.66, 0.60, 0.34).tau
  }]]);
  function discoEn(F) {
    var h = F.manoR;
    return {
      p: sub(h.o, mul(h.Y, 0.135)),
      X: h.Y,
      Y: h.X,
      Z: h.Z
    };
  }
  var LD = C.lento(41.92, 1.24, 1.60, 0.52, 0.32);
  cams(40.86, 43.14, 'disco', {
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
    cam: V4([EV[0] + 2.9, 0.50, EV[1] + 2.6], [EV[0], 1.02, EV[1]], [EV[0] + 2.5, 0.62, EV[1] + 2.9], [EV[0], 1.12, EV[1]], [56, 52], {
      r: [8, -1]
    })
  }, [
  // el giro y la suelta, de frente y en camara lenta
  [41.92, V4([EV[0] - 1.1, 0.85, EV[1] + 3.1], [EV[0], 1.18, EV[1]], [EV[0] - 0.7, 0.80, EV[1] + 2.9], [EV[0], 1.30, EV[1]], [56, 52], {
    r: [-7, 2]
  }), {
    lado: -56,
    tau: function (t) {
      return LD.tau(t) - 0.18 + 0.0;
    }
  }]]);
  cams(43.14, 45.59, 'fatiga', {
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
    cam: V4([EV[0] + 1.5, 0.45, EV[1] + 1.9], [EV[0], 0.95, EV[1] + 0.1], [EV[0] + 1.1, 0.50, EV[1] + 1.8], [EV[0], 1.02, EV[1] + 0.15], [56, 52], {
      r: [7, 0]
    })
  }, [[44.36, V4([EV[0] - 0.45, 0.72, EV[1] + 1.75], [EV[0], 1.16, EV[1] + 0.35], [EV[0] - 0.25, 0.80, EV[1] + 1.55], [EV[0], 1.20, EV[1] + 0.35], [46, 43], {
    r: [-5, 1]
  }), {
    lado: -54
  }]]);

  /* ============================================================
     5 · PERTIGA Y JABALINA
     ============================================================ */
  cams(45.59, 47.42, 'pertiga', {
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
    cam: tras([2.9, 0.42, 1.0], [0, 1.45, 0.2], [3.1, 0.40, 0.7], [0, 1.60, 0.3], [62, 62], {
      r: [-8, 0],
      y: 0.75
    })
  }, [
  // arriba: cabeza abajo, pasando la barra
  [46.50, tras([-4.9, 0.9, 1.3], [0, 2.15, 0], [-4.6, 1.1, 0.8], [0, 2.35, 0.1], [45, 43], {
    r: [9, -3],
    y: 0.60
  }), {
    lado: 108,
    filo: 6
  }]]);
  // la jabalina: suelta en 0,95
  cams(47.42, 49.10, 'jabalina', {
    c: [EV[0], EV[1]],
    modelo: JAV,
    sudor: 0.8,
    cara: CONC,
    pose: function (u) {
      return C.lanzaJabalina(u - 0.06, SJ);
    },
    obj: function (ob, u, t, F) {
      jabObj(ob, u, F, 0.06);
    },
    cam: function (q, t, u, F) {
      var o = F[0].pelvis.o;
      return {
        p: add([EV[0] - lerp(3.0, 2.6, q), lerp(0.45, 0.60, q), o[2] + lerp(1.3, 1.9, q)], C.mano(t, 0.015, 3)),
        m: [EV[0], 1.22, o[2] + 0.1],
        fov: lerp(58, 54, q),
        rola: lerp(7, -1, q),
        libre: true,
        ap: 0.003
      };
    }
  }, [[48.20, V4([EV[0] + 2.3, 0.80, EV[1] + 2.0], [EV[0], 1.35, EV[1] + 0.2], [EV[0] + 2.0, 0.72, EV[1] + 2.3], [EV[0], 1.52, EV[1] + 0.3], [56, 52], {
    r: [-7, 2]
  }), {
    lado: -56,
    tau: C.lento(48.20, 0.72, 0.90, 0.50, 0.32).tau,
    pose: function (u) {
      return C.lanzaJabalina(u, SJ);
    },
    obj: function (ob, u, t, F) {
      jabObj(ob, u, F, 0);
    }
  }]]);
  // coordinacion fina: la mirada antes de correr
  cams(49.10, 51.00, 'coordinacion fina', {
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
    cam: V4([EV[0] - 1.1, 1.00, EV[1] - 14.1], [EV[0] - 0.02, 1.46, EV[1] - 15.9], [EV[0] - 0.85, 1.06, EV[1] - 14.2], [EV[0] - 0.02, 1.50, EV[1] - 15.9], [50, 47], {
      r: [7, 0]
    })
  }, [[50.05, V4([EV[0] + 0.55, 1.44, EV[1] - 14.3], [EV[0], 1.56, EV[1] - 15.9], [EV[0] + 0.35, 1.50, EV[1] - 14.6], [EV[0], 1.60, EV[1] - 15.9], [44, 41], {
    r: [-4, 0]
  }), {
    lado: -54
  }]]);
  // el error: se lleva la barra
  function err(u) {
    return u * 0.92 + 0.62;
  }
  cams(51.00, 53.00, 'un error', {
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
    cam: tras([4.9, 0.9, 1.0], [0, 2.0, 0], [4.6, 1.1, 1.2], [0, 2.15, 0], [46, 43], {
      r: [-8, 1],
      y: 0.60
    })
  }, [[51.94, function (q, t, u, F) {
    var y = F[0].pelvis.o[1];
    return {
      p: add([EV[0] - lerp(3.0, 2.7, q), lerp(1.35, 1.05, q), EV[1] + lerp(5.6, 5.9, q)], C.mano(t, 0.02, 3)),
      m: [EV[0], 0.5 + 0.80 * y, EV[1] + 1.2],
      fov: lerp(58, 56, q),
      rola: lerp(8, -2, q),
      libre: true,
      ap: 0.002
    };
  }, {
    lado: -54,
    vida: {
      hits: [1.62],
      fuerza: 1.3
    }
  }]]);
  cams(53.00, 54.61, 'caro', {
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
      ['L', 'R'].forEach(function (S) {
        var h = S === 'L' ? 1 : -1;
        C.lleva(p, S, [EV[0] + 0.155 * h, 0.985, EV[1] + 5.66], 1, {
          polo: [0.9 * h, -0.2, -0.5],
          dedos: norma([-0.12 * h, -0.18, 1]),
          pulgar: norma([-1, 0.15, 0].map(function (v, i) {
            return i ? v : v * h;
          }))
        });
      });
      return p;
    },
    obj: function (ob) {
      G.saltoG(ob, 'sg', [EV[0], 0, EV[1]], HP, 0);
    },
    cam: V4([EV[0] + 1.6, 0.85, EV[1] + 8.3], [EV[0], 1.15, EV[1] + 5.4], [EV[0] + 1.2, 0.95, EV[1] + 7.9], [EV[0], 1.22, EV[1] + 5.4], [54, 51], {
      r: [6, 0]
    })
  }, [[53.94, V4([EV[0] - 0.50, 1.20, EV[1] + 7.2], [EV[0], 1.48, EV[1] + 5.5], [EV[0] - 0.32, 1.26, EV[1] + 6.95], [EV[0], 1.50, EV[1] + 5.5], [45, 42], {
    r: [-4, 0]
  }), {
    lado: -54
  }]]);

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
      incl: 7,
      adentro: 0.10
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
  cams(54.61, 58.20, 'mil quinientos', {
    haces: 1,
    c: [CA(1), 44],
    luz: LUZ.estadioOro,
    sombraR: 5,
    figs: manada([[CA(1), 26], [CA(0), 25.0], [CA(2), 24.6], [CA(1), 23.4], [CA(0) - 0.2, 22.6], [CA(2) - 0.4, 22.2]]),
    polvo: function (e, u, t, F) {
      sudor(e, u, F[0], 12);
    },
    cam: tras([-1.7, 0.35, 4.4], [0, 1.12, -0.2], [-1.2, 0.48, 3.7], [0, 1.18, -0.1], [54, 51], {
      r: [-8, 1],
      x: CA(1)
    })
  }, [[55.86, tras([3.0, 0.75, 0.8], [-0.1, 1.08, 0.1], [2.8, 0.85, 1.5], [-0.1, 1.12, 0.0], [54, 50], {
    r: [5, -1],
    x: CA(1),
    ap: 0.003
  }), {
    lado: -54
  }], [57.00, tras([0.50, 1.28, 1.9], [0, 1.44, 0], [0.32, 1.38, 1.6], [0, 1.50, 0], [46, 43], {
    r: [-5, 1],
    x: CA(1)
  }), {}]]);
  // tres vueltas y tres cuartos, desde arriba: la estela amarilla
  toma(58.20, 59.66, 'tres vueltas y tres cuartos', {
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
      var v = 3.75 * suave(0.02, 1.36, u),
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
        rola: lerp(-18, 4, e),
        libre: true,
        ap: 0
      };
    },
    lado: false
  });
  // la ultima curva, al ras, con el peloton encima
  var CF = [[0, 62, 5.5, 1.58, 0.1], [1, 60.5, 5.45, 1.55, 0.5], [0, 59.4, 5.5, 1.60, 0.8], [1, 57.9, 5.4, 1.52, 0.3]].map(function (r) {
    return C.actor(C.CORRE, {
      v: r[2],
      f: r[3],
      fase: r[4],
      d: 0.31,
      alza: 0.40,
      brazo: 40,
      incl: 7,
      adentro: 0.10,
      ruta: function (s) {
        var q = PI.ruta(r[1] + s, 1.22 * (r[0] + 0.5));
        return [q[0], q[1]];
      }
    });
  });
  toma(59.66, 60.86, 'la ultima curva', {
    c: [PI.CX - 10, 100],
    luz: LUZ.estadioOro,
    haces: 1,
    figs: CF.map(function (A, i) {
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
    }),
    polvo: function (e, u, t, F) {
      sudor(e, u, F[0], 10);
    },
    cam: curva([1.7, 0.30, 4.2], [-0.1, 1.15, 0], [1.1, 0.44, 3.4], [0, 1.24, 0], [56, 52], [9, -2])
  });
  // gana la ultima...
  cams(60.86, 63.56, 'gana la carrera', {
    haces: 1,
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
    cam: tras([1.6, 0.35, 3.9], [0, 1.15, 0], [1.1, 0.50, 3.2], [0, 1.22, 0], [56, 52], {
      r: [8, 0],
      x: CA(1)
    })
  }, [[61.73, tras([-2.7, 0.80, 1.1], [0.1, 1.10, 0.1], [-2.5, 0.90, 1.7], [0.1, 1.15, 0], [54, 50], {
    r: [-5, 1],
    x: CA(1)
  }), {
    lado: -54
  }], [62.55, tras([0.75, 0.60, 2.9], [0, 1.42, 0], [0.45, 0.72, 2.6], [0, 1.50, 0], [58, 55], {
    r: [6, -1],
    x: CA(1)
  }), {}]]);
  // ...y pierde el oro
  var MED = {
    nuca: false,
    medalla: true,
    mochila: false,
    viento: [0, 0, 0]
  };
  cams(63.56, 66.47, 'el oro', {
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
    cam: V4([EV[0] - 1.5, 0.55, EV[1] + 5.0], [EV[0] + 0.15, 1.45, EV[1]], [EV[0] - 0.7, 0.70, EV[1] + 4.6], [EV[0] + 0.25, 1.50, EV[1]], [58, 54], {
      r: [-7, 0]
    })
  }, [[64.37, V4([EV[0] + 2.3, 1.45, EV[1] + 2.7], [EV[0] + 0.62, 1.85, EV[1]], [EV[0] + 1.9, 1.55, EV[1] + 2.6], [EV[0] + 0.66, 1.90, EV[1]], [56, 53], {
    r: [6, 0]
  }), {
    lado: -54
  }], [65.40, V4([EV[0] + 0.75, 1.75, EV[1] + 2.0], [EV[0] + 1.07, 1.84, EV[1]], [EV[0] + 0.88, 1.80, EV[1] + 1.7], [EV[0] + 1.07, 1.88, EV[1]], [46, 43], {
    r: [-4, 0]
  }), {}]]);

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
    lado: 110,
    filo: 7,
    cam: tras([2.7, 1.3, 2.0], [0, 2.0, 0], [2.3, 1.5, 2.1], [0, 2.15, 0], [62, 57], {
      r: [-12, 4],
      y: 0.60
    })
  });
  toma(68.30, 69.12, 'tirado en la pista', {
    c: [CA(3), 60],
    luz: LUZ.estadioOro,
    lado: false,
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
    cam: V4([CA(3) + 0.9, 2.1, 61.0], [CA(3), 0.2, 60.2], [CA(3) - 0.1, 2.7, 60.5], [CA(3), 0.1, 60.1], [54, 54], {
      r: [14, -6]
    })
  });
  // el gesto, en "verdadera locura"
  var PF = [CA(3), 0, 96];
  function final(a, b, n, q) {
    toma(a, b, n, Object.assign({
      c: [PF[0], PF[2]],
      luz: LUZ.estadioOro,
      haces: 1,
      sudor: 0.6,
      modelo: de({
        manoL: 'relajada',
        manoR: 'abierta'
      }),
      cara: function (t) {
        return k.boca(t, q.cej || {
          cejas: 0.3
        });
      },
      pose: function (u) {
        var t = a + u,
          p = C.parado(t, {
            p: PF,
            rumbo: 6,
            ancho: 0.16,
            suelo: function () {
              return 0;
            }
          });
        return C.miraA(C.gesto(p, t, voz(t), q.g || 'explica', 6, {
          gira: -2
        }), q.mira, 1);
      }
    }, q));
  }
  final(69.12, 70.37, 'verdadera locura', {
    modelo: de({
      manoL: 'relajada',
      manoR: 'senala'
    }),
    cara: FELIZ,
    pose: function (u) {
      return C.loco(C.parado(69.12 + u, {
        p: PF,
        rumbo: 4,
        ancho: 0.16,
        suelo: function () {
          return 0;
        }
      }), u, suave(0.15, 0.55, u), {});
    },
    cam: V4([PF[0] - 0.85, 1.20, 98.2], [PF[0], 1.42, 96], [PF[0] - 0.45, 1.36, 97.75], [PF[0], 1.50, 96], [50, 46], {
      r: [-7, 1]
    })
  });
  // y tu: le señala, y pregunta cada vez mas cerca
  senala(70.37, 71.31, 'y tu', {
    luz: LUZ.estadioOro,
    haces: 1,
    cam: V4([PF[0] + 0.55, 1.05, 98.7], [PF[0], 1.25, 96], [PF[0] + 0.22, 1.36, 98.05], [PF[0], 1.42, 96], [54, 50], {
      r: [6, 0]
    })
  });
  final(71.31, 72.19, 'tan loco', {
    mira: [PF[0] - 0.95, 1.48, 97.9],
    cam: V4([PF[0] - 1.25, 1.22, 98.2], [PF[0], 1.30, 96], [PF[0] - 0.90, 1.40, 97.8], [PF[0], 1.42, 96], [52, 48], {
      r: [-5, 0]
    })
  });
  final(72.19, 73.42, 'un decatlon', {
    mira: [PF[0] + 0.28, 1.55, 97.35],
    cej: {
      cejas: 0.2
    },
    cam: V4([PF[0] + 0.42, 1.44, 97.65], [PF[0], 1.50, 96], [PF[0] + 0.28, 1.52, 97.35], [PF[0], 1.55, 96], [47, 44], {
      r: [3, 0]
    })
  });
  final(73.42, 74.60, 'te leo', {
    mira: [PF[0] - 0.10, 1.58, 97.1],
    g: 'mano',
    cej: {
      cejas: 0.05,
      feliz: true
    },
    cam: V4([PF[0] - 0.24, 1.52, 97.25], [PF[0], 1.57, 96], [PF[0] - 0.10, 1.57, 97.05], [PF[0], 1.61, 96], [46, 43], {
      r: [-2, 0]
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
    rotulos: [[0.05, 0.64, '¿ESTÁS *LOCO*?', 1.25], [1.94, 2.46, '¡A *COMPETIR*!', 1.2], [2.52, 3.90, '*10* PRUEBAS', 1.35], [4.02, 4.68, 'EN *DOS* DÍAS', 1.25], [5.84, 8.22, '*DECATLÓN*', 1.4], [8.38, 10.97, '*10* DISCIPLINAS', 1.15], [11.13, 13.07, '*DOS* DÍAS SEGUIDOS', 0.95], [13.23, 17.35, 'GANA EL QUE *SUMA*', 1.0], [20.00, 21.33, '*100* METROS', 1.3], [21.45, 22.52, 'SALTO DE *LONGITUD*', 0.95], [22.70, 26.08, 'LANZAMIENTO DE *BALA*', 0.88], [28.13, 29.88, 'SALTO DE *ALTURA*', 1.05], [30.05, 33.18, '*400* METROS', 1.3], [33.34, 35.18, 'A *DESCANSAR*', 1.2], [37.80, 40.78, '*110* CON VALLAS', 1.15], [40.94, 43.06, 'LANZAMIENTO DE *DISCO*', 0.86], [43.22, 45.51, '*FATIGA*', 1.45], [45.67, 47.34, '*PÉRTIGA*', 1.45], [47.50, 49.02, '*JABALINA*', 1.4], [49.18, 50.92, '*COORDINACIÓN* FINA', 0.95], [51.08, 52.92, 'UN *ERROR*', 1.35], [53.08, 54.53, 'SALE *CARO*', 1.3], [54.69, 58.12, 'LOS *1.500* METROS', 1.05], [58.28, 60.78, '*3* VUELTAS Y *¾*', 1.15], [60.94, 63.48, '¡GANA LA *CARRERA*!', 1.0], [63.64, 66.39, 'PIERDE EL *ORO*', 1.15], [69.20, 70.30, '¡QUÉ *LOCURA*!', 1.2], [71.35, 73.30, '¿TAN *LOCO*?', 1.3], [73.55, 74.55, 'TE LEO *ABAJO*', 1.2]],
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
    suena: C.suenaCortes(Z.TOMAS, [['whoosh', 0.02, 0.45], ['publico', 0.05, 0.5], ['whoosh', 0.78, 0.36], ['jadeo', 0.90, 0.25], ['whoosh', 1.28, 0.34], ['whoosh', 1.92, 0.36], ['bocina', 1.96, 0.35], ['whoosh', 2.48, 0.36], ['whoosh', 3.20, 0.34], ['whoosh', 3.66, 0.40], ['whoosh', 4.0, 0.34], ['jadeo', 4.1, 0.3], ['publico', 4.1, 0.5], ['whoosh', 4.70, 0.34], ['pop', 4.88, 0.35], ['publico', 5.9, 0.6], ['metal', 8.6, 0.25], ['pop', 13.6, 0.3], ['pop', 13.9, 0.3], ['pop', 14.15, 0.3], ['pop', 14.4, 0.3], ['pop', 14.7, 0.3], ['pop', 14.95, 0.3], ['pop', 15.2, 0.3], ['pop', 15.5, 0.3], ['pop', 15.75, 0.3], ['ding', 16.2, 0.4], ['bocina', 19.08, 0.4], ['whoosh', 19.14, 0.35], ['publico', 20.4, 0.5], ['golpe', 21.70, 0.3], ['arena', 22.50, 0.6], ['jadeo', 23.5, 0.35], ['whoosh', 24.95, 0.40], ['publico', 25.4, 0.5], ['jadeo', 26.6, 0.25], ['golpe', 28.67, 0.3], ['publico', 29.3, 0.5], ['golpe', 29.75, 0.4], ['jadeo', 30.6, 0.35], ['jadeo', 32.3, 0.4], ['jadeo', 33.6, 0.35], ['jadeo', 34.5, 0.35], ['madera', 39.5, 0.4], ['whoosh', 42.25, 0.45], ['jadeo', 43.4, 0.4], ['jadeo', 44.5, 0.45], ['golpe', 46.02, 0.35], ['whoosh', 46.6, 0.3], ['whoosh', 48.60, 0.45], ['metal', 51.72, 0.4], ['golpe', 52.5, 0.5], ['error', 53.1, 0.35], ['jadeo', 55.4, 0.3], ['jadeo', 57.1, 0.35], ['whoosh', 58.16, 0.4], ['pop', 58.9, 0.3], ['pop', 59.5, 0.3], ['pop', 60.1, 0.3], ['ding', 60.5, 0.4], ['publico', 62.4, 0.7], ['publico', 63.7, 0.4], ['error', 65.4, 0.3], ['jadeo', 68.5, 0.35], ['bien', 69.9, 0.25], ['pop', 70.55, 0.35], ['pop', 73.55, 0.3]], 0.2)
  });
})(window);
