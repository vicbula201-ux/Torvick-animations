/* GENERADO por compilar.js desde goggins-3d.jsx — no editar a mano. */
/* ============================================================
   LA HISTORIA DE DAVID GOGGINS (diciembre de 2026) — id: goggins-3d
   En el estilo cine y con la voz de Victor. Tor vive la historia: no se imita la cara de nadie.
   La costa y el equipo de los SEAL salen de navy-seals-3d.jsx (C.SEAL) y la carretera de badwater-3d.jsx (C.BADW). SIN ARMAS.
   Datos: 4.030 dominadas en 17 horas, 19 de enero de 2013, en su tercer intento; Badwater 135: 5.o en 2006 y 3.o en 2007.
   El peso y las tres semanas del infierno son lo que el cuenta en su libro. La regla del 40 % es una idea suya, no un dato cientifico (se dice en pantalla).
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    KT = global.CINET,
    H = KT.taller,
    PR = KT.prim,
    ve = KT.vec,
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
    SE = C.SEAL,
    BW = C.BADW,
    VAL = BW.VAL,
    U = [0, 1, 0],
    L0 = {
      linea: 0,
      sombra: false
    },
    DOS = [['L', 1], ['R', -1]];
  var AM = 0xFFC800,
    NE = 0x17181B,
    RO = 0xE03A2F,
    BL = 0xF4F1EA,
    GR = 0x6E7680;

  /* ---------------- el cuerpo de mas de 130 kilos: o.panza (sobre la camiseta y el pantalon de siempre) ---------------- */
  (function () {
    var cono = PR.cono,
      elip = PR.elip,
      corte = PR.corte,
      dos = H.dos,
      b = H.enBrazo;
    function camisa() {
      return [elip([0, 1.045, 0.050], [0.232, 0.180, 0.205], 'abdomen', 0.07), elip([0, 0.965, 0.018], [0.222, 0.120, 0.175], 'pelvis', 0.07), elip([0, 1.285, 0.006], [0.208, 0.170, 0.150], 'torax', 0.08), elip([0, 1.40, -0.018], [0.185, 0.080, 0.110], 'torax', 0.06)].concat(dos([elip([0.090, 1.285, 0.092], [0.098, 0.080, 0.075], 'torax', 0.05), elip([0.172, 1.075, -0.004], [0.075, 0.110, 0.120], 'abdomen', 0.07), cono([0.03, 1.488, -0.03], [0.17, 1.445, -0.02], 0.060, 0.056, 'clavL', 0.045), elip(b(0.02, 0.004, 0), [0.092, 0.096, 0.090], 'hombroL', 0.04, H.EJB), cono(b(0.05, 0, 0), b(0.19, 0.002, 0), 0.088, 0.086, 'brazoL', 0.03)]), [corte([0, 0.905, 0], [0, -1, 0]), {
        corta: true,
        f: function (x, y) {
          return Math.min((Math.abs(x) - 0.183) * H.DB[0] + (y - 1.425) * H.DB[1] - 0.185, Math.abs(x) - 0.235);
        }
      }, PR.resta(elip([0, 1.545, 0.014], [0.092, 0.062, 0.096], 'cuello', 0.012))]);
    }
    function piel() {
      return [].concat(dos([cono(b(0.17, 0, 0), b(0.28, 0, 0), 0.072, 0.063, 'brazoL', 0.03), elip(b(0.287, 0, -0.002), [0.060, 0.070, 0.058], 'codoL', 0.045, H.EJB), cono(b(0.30, 0, 0), b(0.50, 0, 0), 0.060, 0.036, 'anteL', 0.04)]));
    }
    function pant() {
      return [elip([0, 0.925, 0.0], [0.212, 0.110, 0.158], 'pelvis', 0.05)].concat(dos([elip([0.085, 0.90, -0.040], [0.118, 0.110, 0.108], 'caderaL', 0.05), cono([0.108, 0.86, 0], [0.098, 0.53, 0.004], 0.132, 0.094, 'musloL', 0.04), PR.esfera([0.097, 0.503, 0.004], 0.090, 'rodillaL', 0.035), cono([0.096, 0.47, 0.002], [0.093, 0.13, -0.012], 0.085, 0.062, 'piernaL', 0.035)]), [corte([0, 0.985, 0], U), corte([0, 0.098, 0], [0, -1, 0])]);
    }
    KT.ropa.push(function (o, c, p) {
      if (!o.panza) return;
      p(camisa(), c.camiseta, 2, 0.0088, {
        sufijo: 'gor'
      });
      p(piel(), KT.COL.piel, 1, 0.0062, {
        sufijo: 'gorp'
      });
      p(pant(), c.pantalon || c.short, 2, 0.0092, {
        sufijo: 'gort'
      });
    });
  })();
  var k = C.kit('goggins-3d', {}),
    Z = k.Z,
    TOR = k.TOR,
    voz = k.voz;
  function de(o) {
    return Object.assign({}, TOR, o);
  }
  var GORDO = de({
    panza: true,
    largos: true,
    gorra: false,
    manoL: 'relajada',
    manoR: 'relajada',
    colores: {
      camiseta: 0xFFC800,
      pantalon: 0x3A3F55,
      zapato: 0x2B2827
    }
  });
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
        cejas: 0.9,
        parpado: 0.45 + 0.08 * Math.sin(t * 3)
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
    TRISTE = function (t) {
      return {
        boca: 'seria',
        cejas: -0.7,
        alza: 0.5,
        parpado: 0.35 + 0.6 * C.parpado(t, 0.3)
      };
    },
    DECIDE = function (t) {
      return {
        boca: 'seria',
        cejas: 0.9,
        parpado: 0.12 + 0.8 * C.parpado(t, 0.2)
      };
    };
  function cam(p, m, p2, m2, f, o) {
    o = o || {};
    return function (q, t, u, F) {
      var e = suave(-0.08, 1.08, q),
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
        ap: o.ap == null ? 0.005 : o.ap,
        libre: true
      };
    };
  }

  /* ---------------- los lugares ---------------- */
  // el gimnasio de madrugada: casi a oscuras, con dos lamparas
  var OSC = Object.assign({}, LUZ.gym, {
    sol: [0.55, 0.70, 0.40],
    solC: 0x9CB4E6,
    solK: 0.85,
    amb: 0x6E84B4,
    ambK: 0.62,
    hor: 0x8A98B8,
    horK: 0.35,
    rebK: 0.25,
    niebla: 0x2A3040,
    nieblaSol: 0x4A5470,
    dens: 0.030,
    cielo: {
      alto: 0x141B30,
      medio: 0x26304E,
      bajo: 0x3C4664,
      nubes: 0
    }
  });
  function lampara(p, kk) {
    return function (F) {
      var o = p || add(F[0].pelvis.o, [0.6, 0, 0.6]);
      return [{
        p: [o[0] + 0.9, 3.6, o[2] + 1.5],
        alcance: 8,
        color: 0xFFD79A,
        k: 3.9 * (kk || 1)
      }, {
        p: [o[0] - 2.4, 2.4, o[2] - 2.2],
        alcance: 7,
        color: 0x7FA8FF,
        k: 1.6
      }];
    };
  }
  function gym(a, b, n, q) {
    k.plano(a, b, n, 'gym', Object.assign({
      luz: OSC,
      luces: lampara([0, 0, 0]),
      sombraR: 3,
      desde: 0
    }, q, {
      polvo: function (e, u, t, F) {
        for (var i = 0; i < 26; i++) e(-2.5 + 5 * azar(i * 3) + 0.15 * Math.sin(t * 0.5 + i), 0.5 + 2.4 * ((azar(i * 7) + t * 0.02) % 1), -1.5 + 3 * azar(i * 5), 0.006, 0, 1, 3, i, 1, 0.85, 0.6, 0.28);
        if (q.polvo) q.polvo(e, u, t, F);
      }
    }));
  }
  function habla(a, b, n, q) {
    gym(a, b, n, Object.assign({
      modelo: de({
        manoL: 'relajada',
        manoR: 'abierta'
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
            p: [0, 0, 0],
            rumbo: q.rumbo || 4,
            ancho: 0.15,
            suelo: function () {
              return 0;
            }
          });
        return C.gesto(p, t, voz(t), q.g || 'explica', q.rumbo || 4, {
          gira: -2
        });
      }
    }, q));
  }
  function costa(a, b, n, q) {
    var L = SE.S.costa;
    k.plano(a, b, n, 'costa', Object.assign({
      luz: L.luz
    }, q, {
      lugar: L.lugar(q),
      sinSitio: true,
      obj: function (ob, u, t, F, qq, ac) {
        L.obj(ob, q, t, u);
        if (q.obj) q.obj(ob, u, t, F, qq, ac);
      }
    }));
  }
  function ruta(a, b, n, V, z, o, q) {
    var R = via.corre(V, {
      z: z,
      d: -0.4,
      v: o.v || 3.3,
      f: o.f || 1.46
    });
    k.plano(a, b, n, n, BW.tran(V, Object.assign({
      sinSitio: true,
      z: z + 6,
      sombraR: 3.2,
      desde: 1,
      ropa: BW.NUCA,
      cara: CONC,
      pose: function (u) {
        var p = R.pose(u);
        return o.retoca ? o.retoca(p, u) || p : p;
      },
      cam: con(R, o.c[0], o.c[1], o.c[2], o.c[3], o.c[4], {
        r: o.r
      })
    }, q, {
      obj: function (ob, u, t, F) {
        BW.lomas(ob);
        via.pintura(ob, V);
        BW.chamizos(ob, V, 'a', -60, 260, 170);
        if (q.obj) q.obj(ob, u, t, F);
      },
      polvo: function (e, u, t, F) {
        C.polvoPisadas(e, R.A, u, {
          k: 0.4
        });
        if (q.polvo) q.polvo(e, u, t, F);
      }
    })));
    return R;
  }

  /* ============================================================
     1 · EL GANCHO: dejarlo a la mitad
     ============================================================ */
  function kF(u) {
    return u < 1.0 ? 0.5 + 0.5 * Math.cos(u * 6.283 / 1.0) : lerp(1, 0.42, suave(1.0, 1.5, u)) + 0.05 * Math.sin(u * 46) * suave(1.1, 1.4, u) * (1 - suave(1.6, 1.8, u)) - 0.42 * suave(1.62, 1.85, u);
  }
  gym(0, 2.10, 'a la mitad', {
    modelo: de({
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    sudor: 1,
    cara: function (t) {
      return t < 1.0 ? CONC(t) : t < 1.7 ? DURO(t) : SOPLA(t);
    },
    pose: function (u) {
      var p = C.flexion(u, {
        p: [0, 0, 0],
        rumbo: 0,
        k: Math.max(0, kF(u))
      });
      p.cabeza[0] += 12 * suave(1.6, 1.9, u);
      return p;
    },
    polvo: function (e, u, t, F) {
      BW.sudor(e, u, F[0], 14);
    },
    cam: cam([0.95, 0.42, 2.35], [0.02, 0.42, 0.35], [0.45, 0.32, 1.95], [0.02, 0.32, 0.4], [48, 44], {
      r: [5, 0]
    })
  });
  gym(2.10, 4.50, 'cansado', {
    modelo: de({
      manoL: 'relajada',
      manoR: 'relajada'
    }),
    sudor: 1,
    cara: function (t) {
      return t < 3.9 ? SOPLA(t) : DECIDE(t);
    },
    pose: function (u) {
      var p = C.sentadoEn(u, {
          p: [0, 0.46, 0],
          rumbo: 0,
          recuesta: -8,
          abre: 0.17,
          pies: 0.42
        }),
        e = suave(1.55, 2.0, u),
        r = 2.5 * Math.sin(u * 7);
      p.torax[0] += 26 + r - 10 * e;
      p.abdomen[0] += 10;
      p.cabeza[0] += 14 - 34 * e;
      var F = C.esqueleto(p);
      DOS.forEach(function (n) {
        var s = n[1];
        C.lleva(p, n[0], [s * 0.155, 0.625, 0.40], 1, {
          polo: [s, 0.1, -0.1],
          dedos: norma([-s * 0.55, -0.7, 0.45]),
          pulgar: norma([-s * 0.3, 0.5, 0.8])
        });
      });
      return p;
    },
    obj: function (ob) {
      G.banco(ob, 'bn', [0, 0, 0], 90);
    },
    polvo: function (e, u, t, F) {
      BW.sudor(e, u, F[0], 12);
    },
    cam: cam([-1.0, 0.95, 2.5], [0, 0.88, 0.1], [-0.35, 1.0, 1.95], [0, 1.0, 0.15], [46, 42], {
      r: [-4, 0]
    })
  });
  habla(4.50, 6.80, 'su historia', {
    g: 'mano',
    cam: cam([0.6, 1.36, 2.7], [0, 1.38, 0], [0.32, 1.47, 2.05], [0, 1.47, 0], [46, 42], {
      r: [2, 0]
    })
  });

  /* ============================================================
     2 · QUIEN ES
     ============================================================ */
  // la balanza de plataforma, con su aguja
  function balanza(ob, kk) {
    pon(ob, 'bal', function () {
      return C.juntar([P.caja(0.74, 0.10, 0.62, 0x2B3550, 3, [0, 0.05, 0]), P.caja(0.66, 0.02, 0.54, NE, 2, [0, 0.11, 0]), P.caja(0.10, 1.32, 0.07, 0x2B3550, 3, [0.56, 0.66, -0.20]), P.caja(0.22, 0.08, 0.30, 0x2B3550, 3, [0.44, 0.05, -0.16]), P.cil(0.27, 0.27, 0.09, 0x2B3550, 12, [0.56, 1.52, -0.20], [90, 0, 0], 40), P.cil(0.235, 0.235, 0.012, BL, 0, [0.56, 1.52, -0.150], [90, 0, 0], 40)].concat([0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) {
        var a = (-120 + i * 30) * C.G2R;
        return P.caja(0.012, 0.045, 0.006, i > 6 ? RO : NE, 0, [0.56 + Math.sin(a) * 0.195, 1.52 + Math.cos(a) * 0.195, -0.141], [0, 0, 120 - i * 30]);
      })));
    }, null, {
      linea: 0.0013
    });
    pon(ob, 'agu', function () {
      return C.juntar([P.caja(0.014, 0.17, 0.008, RO, 0, [0, 0.07, 0]), P.cil(0.022, 0.022, 0.014, NE, 0, [0, 0, 0], [90, 0, 0], 16)]);
    }, C.Mr([0.56, 1.52, -0.132], 0, 0, 120 - 240 * kk), {
      linea: 0.0008
    });
  }
  function suelto(p, ab) {
    DOS.forEach(function (n) {
      p['brazo' + n[0]] = {
        flex: 4,
        abre: ab || 27,
        codo: 16,
        giro: 4
      };
    });
    return p;
  }
  gym(6.80, 10.62, 'ciento treinta', {
    modelo: GORDO,
    luz: C.mezclaLuz(OSC, LUZ.gym, 0.35),
    cara: function (t) {
      return t < 9.2 ? SER(t) : TRISTE(t);
    },
    pose: function (u) {
      var p = suelto(C.parado(u, {
        p: [0, 0.12, 0],
        rumbo: 0,
        ancho: 0.17,
        suelo: function () {
          return 0.12;
        }
      }));
      p.cabeza[0] += 16 * suave(0.6, 1.1, u) * (1 - suave(2.3, 2.8, u)) + 7 * suave(2.6, 3.0, u);
      p.cabeza[1] += 24 * suave(1.0, 1.5, u) * (1 - suave(2.2, 2.7, u));
      return p;
    },
    obj: function (ob, u) {
      var e = suave(0.3, 2.2, u);
      balanza(ob, 0.92 * e + 0.05 * Math.sin(u * 13) * Math.exp(-2.4 * Math.max(0, u - 1.7)) * suave(0.3, 0.8, u));
    },
    cam: cam([1.1, 0.75, 3.7], [0.12, 1.12, 0], [0.35, 1.22, 3.2], [0.14, 1.20, 0], [48, 46], {
      r: [-4, 0]
    })
  });
  // fumigando
  function rociador(ob, F) {
    var T = F[0].torax,
      m = F[0].manoR,
      a = C.enPuno(F[0], 'R').o,
      d = norma([0.10, -0.20, 1]);
    pon(ob, 'tqF', function () {
      return C.juntar([P.cil(0.135, 0.135, 0.40, 0x16A06A, 12, [0, 0, 0], null, 30), P.torno([[0.135, 0], [0.11, 0.05], [0.05, 0.07], [0, 0.07]], 0x16A06A, 12, [0, 0.20, 0], null, 30), P.cil(0.05, 0.05, 0.05, NE, 0, [0, 0.29, 0], null, 20), P.cil(0.140, 0.140, 0.03, NE, 0, [0, -0.13, 0], null, 30), P.cil(0.140, 0.140, 0.03, NE, 0, [0, 0.13, 0], null, 30)]);
    }, C.Me(C.pegado(F[0], 'torax', [0, 1.24, -0.325]), T.X, T.Y, T.Z), {
      linea: 0.0013
    });
    pon(ob, 'vaF', function () {
      var m2 = new C.Malla();
      m2.tubo([[0, -0.10, 0], [0, 0.35, 0], [0, 0.72, 0]], 0.011, C.colorL(0xC9CED4), 3, 9);
      m2.tubo([[0, -0.08, 0], [0, 0.0, 0], [0, 0.09, 0]], 0.021, C.colorL(NE), 2, 12);
      m2.tubo([[0, 0.72, 0], [0, 0.75, 0], [0, 0.78, 0]], 0.024, C.colorL(RO), 0, 12);
      return m2.geo();
    }, C.Me(a, [1, 0, 0], d, [0, 0, 1]), {
      linea: 0.0009
    });
    return {
      a: a,
      d: d
    };
  }
  k.plano(10.62, 12.72, 'fumigando', 'cocina', {
    modelo: Object.assign({}, GORDO, {
      gorra: true,
      manoR: 'agarra',
      colores: Object.assign({}, GORDO.colores, {
        camiseta: 0x3F7FA8,
        gorra: 0x2B3550
      })
    }),
    cara: SER,
    sudor: 0.7,
    sombraR: 3,
    pose: function (u) {
      var p = suelto(C.parado(u, {
          p: [0, 0, 0],
          rumbo: 0,
          ancho: 0.17,
          suelo: function () {
            return 0;
          }
        }), 26),
        w = 0.22 * Math.sin(u * 2.9);
      p.torax[1] += -20 * w;
      p.cabeza[0] += 12;
      C.lleva(p, 'R', [-0.26 + 0.35 * w, 1.21, 0.42], 1, {
        polo: [-1, -0.7, -0.2],
        dedos: norma([0.95, 0.15, 0.25]),
        pulgar: norma([0.10, 0.20, 1])
      });
      return p;
    },
    obj: function (ob, u, t, F) {
      rociador(ob, F);
      for (var i = 0; i < 8; i++) {
        var cae = i % 2 === 0 ? 0.75 + 0.32 * i / 2 : 9,
          w2 = Math.min(u, cae),
          x0 = lerp(-0.62, 0.62, azar(i * 3.1 + 2)),
          s2 = azar(i * 7) < 0.5 ? -1 : 1,
          v = s2 * (0.10 + 0.11 * azar(i * 5)),
          x = x0 + v * w2 + 0.012 * Math.sin(w2 * 6 + i),
          z = 1.02 + 0.30 * azar(i * 9) + 0.02 * Math.sin(w2 * 4 + i),
          vu = suave(cae, cae + 0.22, u),
          alto = 0.07 * Math.sin(Math.PI * vu),
          pat = u < cae + 0.9 ? Math.sin(u * 34 + i) * 14 * (u < cae ? 1 : 0.7) : 0;
        pon(ob, 'bi' + i, function () {
          return C.juntar([P.blando([0, 0.016, 0], [0.034, 0.013, 0.019], 0.012, 0x5A2E1C, 12), P.bola(0.013, 0x3A1C12, 12, [0.036, 0.015, 0])].concat([-1, 0, 1].reduce(function (L, j) {
            return L.concat([P.caja(0.004, 0.004, 0.062, 0x2A1610, 0, [j * 0.018, 0.008, 0])]);
          }, []), [-1, 1].map(function (j) {
            return P.caja(0.040, 0.0022, 0.0022, 0x2A1610, 0, [0.062, 0.020, j * 0.010], [0, j * -14, 12]);
          })));
        }, C.Mr([x, (G.ISLA || 0.95) + alto + 0.032 * vu, z], 180 * vu, (v > 0 ? 0 : 180) + 10 * Math.sin(w2 * 3 + i) + pat * 0.25, 0), {
          g: 'bicho',
          linea: 0.0007
        });
      }
    },
    polvo: function (e, u, t, F) {
      var a = C.enPuno(F[0], 'R').o,
        d = norma([0.10, -0.20, 1]),
        b = add(a, mul(d, 0.78));
      for (var i = 0; i < 60; i++) {
        var c = (u * 1.5 + azar(i * 1.7)) % 1,
          s = 0.05 + 0.42 * c,
          g = azar(i * 3.3) * 6.283,
          r = Math.sqrt(azar(i * 5.1)) * s;
        e(b[0] + d[0] * c * 1.1 + Math.cos(g) * r, b[1] + d[1] * c * 1.1 + Math.sin(g) * r * 0.7, b[2] + d[2] * c * 1.1, 0.03 + 0.16 * c, i, 1, 0, i, 0.93, 0.97, 0.98, 0.20 * (1 - c));
      }
    },
    cam: cam([-1.4, 1.15, 3.6], [0.02, 1.08, 0.3], [-0.9, 1.25, 3.2], [0, 1.15, 0.3], [48, 46], {
      r: [3, 0]
    })
  });
  // Navy SEAL: el pelotón por la orilla
  (function () {
    var g = SE.grupo([[0, 0, SE.de({
      manoL: 'puno',
      manoR: 'puno'
    }), false, CONC], [-1.15, -1.0, SE.otro(0), true], [1.2, -1.2, SE.otro(1), true], [-0.4, -2.4, SE.otro(3), true], [1.0, -2.8, SE.otro(4), true]], {
      alto: C.altoCosta
    });
    costa(12.72, 14.58, 'navy seal', {
      luz: LUZ.seAlba,
      figs: g,
      desde: 1,
      arma: SE.pasos(g),
      paso: 'agua',
      sombraR: 5,
      polvo: SE.polvos(g, {
        k: 1
      }),
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o;
        return {
          p: [o[0] + lerp(1.4, 0.7, q), lerp(0.45, 0.8, q), o[2] + lerp(4.0, 3.2, q)],
          m: [o[0], 1.18, o[2] - 0.4],
          fov: 50,
          rola: lerp(4, -1, q),
          libre: true,
          ap: 0.003
        };
      }
    });
  })();
  ruta(14.58, 16.80, 'badwater', VAL, 30, {
    v: 3.6,
    c: [[2.6, 0.6, 3.0], [0, 1.15, 0], [1.7, 0.9, 3.0], [0, 1.25, 0], [48, 45]],
    r: [-3, 1]
  }, {
    luz: BW.SOLAZO,
    modelo: de({
      manoL: 'puno',
      manoR: 'puno'
    }),
    sudor: 1
  });
  // las dominadas: una barra negra en el gimnasio a oscuras. La camara va a la altura de la barra: desde abajo, la barra tapa la cara y no se ve que la barbilla pasa
  var HB = 2.42,
    TOPE = -0.015,
    DM = de({
      manoL: 'agarra',
      manoR: 'agarra'
    });
  function sube(f, a) {
    var c = f - Math.floor(f);
    return c < 0.45 ? suave(0, 0.42, c) : 1 - suave(0.52, 0.98, c);
  }
  function barras(ob) {
    G.barrasFijas(ob, 'bf', [0, 0, 0], 0, 1);
  }
  gym(16.80, 19.00, 'records', {
    modelo: DM,
    sudor: 1,
    cara: DURO,
    pose: function (u) {
      return C.dominada(u, {
        p: [0, HB, 0],
        rumbo: 0,
        k: sube(u * 0.95),
        tope: TOPE
      });
    },
    obj: barras,
    polvo: function (e, u, t, F) {
      BW.sudor(e, u, F[0], 12);
    },
    cam: cam([0.9, 2.36, 3.0], [0, 1.98, 0], [0.45, 2.54, 2.7], [0, 2.04, 0], [52, 50], {
      r: [4, 0]
    })
  });
  gym(19.00, 21.96, 'dolor y disciplina', {
    modelo: de({
      manoL: 'puno',
      manoR: 'puno'
    }),
    sudor: 1,
    cara: function (t) {
      return t < 20.3 ? SOPLA(t) : DECIDE(t);
    },
    pose: function (u) {
      var p = C.parado(u, {
          p: [0, 0, 0],
          rumbo: 0,
          ancho: 0.15,
          suelo: function () {
            return 0;
          }
        }),
        e = suave(1.1, 1.75, u);
      p.cabeza[0] += 24 * (1 - e);
      p.torax[0] += 9 * (1 - e) + 2.4 * Math.sin(u * 6) * (1 - e);
      return p;
    },
    luces: function () {
      return [{
        p: [0.9, 2.3, 1.3],
        alcance: 5,
        color: 0xFFD79A,
        k: 2.6
      }, {
        p: [-1.3, 1.9, -1.2],
        alcance: 5,
        color: 0x7FA8FF,
        k: 2.4
      }];
    },
    polvo: function (e, u, t, F) {
      BW.sudor(e, u, F[0], 18);
    },
    cam: cam([0.35, 1.40, 1.95], [0, 1.52, 0], [0.12, 1.46, 1.6], [0, 1.56, 0], [40, 36], {
      r: [-2, 0]
    })
  });

  /* ============================================================
     3 · TRES SEMANAS DEL INFIERNO
     ============================================================ */
  var XM = -8.35,
    ZS = [0, 0.66, -0.66, 1.32, -1.32],
    PM = SE.de({
      manoL: 'puno',
      manoR: 'puno'
    }),
    OP = function (i) {
      return SE.otro(i, {
        lejos: true,
        manoL: 'puno',
        manoR: 'puno'
      });
    },
    FRIO = function (t) {
      return {
        boca: 'dientes',
        cejas: -0.5,
        alza: 0.4,
        parpado: 0.45 + 0.12 * Math.sin(t * 5)
      };
    };
  (function () {
    var T1 = 1.75,
      OO = function (u) {
        return {
          x: lerp(-15.5, XM - 0.35, suave(0, T1, u)),
          z0: -5.5,
          z1: 5.5,
          h: 1.35,
          cae: suave(T1 - 0.8, T1 + 0.3, u),
          y: C.nivelCosta,
          t: u,
          sem: 7
        };
      },
      golpe = function (u) {
        return suave(T1 - 0.17, T1 + 0.07, u) * (1 - 0.85 * suave(T1 + 0.2, T1 + 1.0, u));
      };
    costa(21.96, 26.02, 'la semana del infierno', {
      luz: SE.NOCHE,
      co: {
        focos: [[6, -7], [6, 8]]
      },
      sombraR: 4,
      figs: ZS.map(function (z, i) {
        return {
          modelo: i ? OP(i) : PM,
          lejos: i > 0,
          cara: function (t) {
            return golpe(t - 21.96) > 0.25 ? {
              boca: 'dientes',
              cejas: 0.8,
              parpado: 1
            } : FRIO(t + i);
          },
          sudor: i ? 0 : 1,
          pose: function (u) {
            var g = golpe(u),
              p = C.enOla(u + i, {
                p: [XM, C.altoCosta(XM, z), z],
                rumbo: 90,
                echa: 20 - 13 * g,
                tiembla: 0.7
              });
            p.cabeza[0] += 16 * g;
            return p;
          }
        };
      }),
      obj: function (ob, u) {
        if (u < T1 + 1.6) G.rompe(ob, 'ola', OO(u));
      },
      polvo: function (e, u, t, F) {
        if (u < T1 + 1.6) C.espuma(e, OO(u), u, 1.4);
        F.forEach(function (f, i) {
          C.salpica(e, add(f.torax.o, [-0.15, 0.28, 0]), u - T1 - 0.05 * azar(i), {
            sem: i * 5,
            n: i ? 90 : 170,
            v: 3.4,
            dir: [0.8, 0.8, 0],
            bruma: 8,
            tam: 1.3
          });
          SE.chorrea(e, f, u, i ? 8 : 24, C.nivelCosta);
        });
      },
      luces: SE.luzMar(XM, 0),
      cam: function (q, t, u) {
        var m = C.mano(t, 0.012 + 0.03 * golpe(u), 4),
          e = suave(0, 1, q);
        return {
          p: add([XM + lerp(4.1, 2.5, e), lerp(0.70, 0.46, e), lerp(0.95, 0.15, e)], m),
          m: [XM, lerp(0.55, 0.44, e), 0],
          fov: lerp(50, 46, e),
          rola: lerp(-4, 1, e),
          libre: true,
          ap: 0.003,
          foco: 3.0
        };
      }
    });
  })();
  // la primera y la segunda: no termina
  function caido(a, b, n, l, d) {
    costa(a, b, n, {
      luz: l,
      co: {
        focos: [[6, -7], [6, 8]]
      },
      sombraR: 3,
      figs: [{
        modelo: SE.de({
          manoL: 'abierta',
          manoR: 'abierta'
        }),
        cara: function (t) {
          return t < a + 0.6 ? DURO(t) : {
            boca: 'seria',
            cejas: -0.6,
            alza: 0.5,
            parpado: 0.7
          };
        },
        sudor: 1,
        pose: function (u) {
          var e = suave(0.05, 0.55, u),
            p = SE.rodilla(u, {
              p: [0, C.altoCosta(0, 0), 0],
              rumbo: d,
              suelo: C.altoCosta
            }),
            s = C.sitio([0, C.altoCosta(0, 0), 0], d),
            r = 2.5 * Math.sin(u * 6.5);
          p.o[1] += 0.05 * (1 - e);
          p.torax[0] += 20 * e + r;
          p.abdomen[0] += 8 * e;
          p.cabeza[0] += 18 * e;
          C.lleva(p, 'L', s.w(0.15, 0.60, 0.36), 1, {
            polo: s.d(1, 0, -0.4),
            dedos: s.d(-0.5, -0.25, 0.8),
            pulgar: s.d(-0.8, 0.3, -0.3)
          });
          C.lleva(p, 'R', s.w(-0.29, 0.40, 0.26), 1, {
            polo: s.d(-0.8, 0, -0.9),
            dedos: s.d(0.1, -0.9, 0.35),
            pulgar: s.d(0.7, 0.1, 0.5)
          });
          return p;
        }
      }],
      luces: function () {
        return [{
          p: [1.8, 2.3, 2.3],
          alcance: 7,
          color: 0xFFF1CC,
          k: 1.4
        }, {
          p: [-2.2, 1.8, -1.6],
          alcance: 6,
          color: 0x8FB4FF,
          k: 0.9
        }];
      },
      polvo: function (e, u, t, F) {
        SE.chorrea(e, F[0], u, 26, C.altoCosta(0, 0));
        SE.vaho(e, F[0], u, 0.8);
        C.lluvia(e, u, [0, 0, 0], C.altoCosta, {
          n: 260,
          radio: 3.6,
          h: 4,
          alfa: 0.4
        });
      },
      cam: d > 0 ? cam([-1.2, 0.8, 2.9], [0.03, 0.85, 0.1], [-0.7, 0.9, 2.5], [0.03, 0.82, 0.12], [48, 45], {
        r: [-4, -1]
      }) : cam([1.3, 0.55, 2.7], [0, 0.85, 0.1], [0.9, 0.7, 2.3], [0, 0.84, 0.12], [48, 45], {
        r: [4, 1]
      })
    });
  }
  caido(26.02, 27.42, 'la primera', SE.NOCHE, 14);
  caido(27.42, 28.72, 'la segunda', LUZ.seGris, -12);
  // lesiones: la rodilla vendada
  function venda(ob, F) {
    var M = F.piernaL,
      m = F.musloL;
    pon(ob, 'ven', function () {
      var v = new C.Malla(),
        i;
      for (i = 0; i < 7; i++) {
        var y = 0.135 - i * 0.025;
        v.tubo(Array.apply(null, Array(25)).map(function (_, j) {
          var a = j / 24 * 6.2832,
            r = 0.0725 - 0.0006 * i;
          return [Math.cos(a) * r, y + 0.010 * Math.sin(a + i * 1.6), Math.sin(a) * r + 0.004];
        }), 0.0155, C.tonoL(BL, 0.90 + 0.08 * (i % 2)), 2, 8);
      }
      return v.geo();
    }, C.Me(add(F.rodillaL ? F.rodillaL.o : M.o, [0, 0, 0]), M.X, M.Y, M.Z), {
      linea: 0.0009
    });
  }
  k.plano(28.72, 30.82, 'lesiones', 'barraca', {
    sinSitio: true,
    lugar: C.PISO0,
    luz: LUZ.seCuarto,
    sombraR: 3,
    modelo: SE.de({
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    cara: function (t) {
      return t < 29.9 ? DURO(t) : FRIO(t);
    },
    sudor: 1,
    pose: function (u) {
      var p = C.sentadoEn(u, {
          p: [0, 0.46, 0],
          rumbo: 0,
          recuesta: 0,
          abre: 0.17,
          pies: 0.44
        }),
        r = 2 * Math.sin(u * 6);
      p.pieL.p = [0.19, 0.080, 0.62];
      p.torax[0] += 20 + r;
      p.abdomen[0] += 8;
      p.cabeza[0] += 8 - 14 * suave(1.0, 1.5, u);
      var F = C.esqueleto(p),
        kn = F.piernaL.o;
      C.lleva(p, 'L', add(kn, [0.105, 0.045, 0.015]), 1, {
        polo: [1, 0.2, -0.4],
        dedos: norma([-0.15, -0.45, 1]),
        pulgar: norma([-0.8, 0.6, 0.1])
      });
      C.lleva(p, 'R', add(kn, [-0.110, 0.055, 0.005]), 1, {
        polo: [-1, 0.1, -0.2],
        dedos: norma([0.45, -0.35, 1]),
        pulgar: norma([0.4, 0.9, 0.1])
      });
      return p;
    },
    obj: function (ob, u, t, F) {
      SE.S.barraca.obj(ob, {
        ba: {}
      });
      G.cofre(ob, 'cof', [0, -0.03, 0], 0, 1.02);
      venda(ob, F[0]);
    },
    cam: cam([1.15, 1.0, 2.5], [0.05, 0.90, 0.25], [0.7, 1.05, 2.15], [0.04, 0.94, 0.25], [48, 46], {
      r: [3, 0]
    })
  });
  costa(30.82, 32.70, 'frio extremo', {
    luz: SE.NOCHE,
    co: {
      focos: [[6, -7], [6, 8]]
    },
    sombraR: 3,
    figs: [0, 0.66, -0.66].map(function (z, i) {
      return {
        modelo: i ? OP(i) : PM,
        lejos: i > 0,
        cara: FRIO,
        sudor: i ? 0 : 1,
        pose: function (u) {
          return C.enOla(u + i, {
            p: [XM + 0.4, C.altoCosta(XM + 0.4, z), z],
            rumbo: 90,
            echa: 8,
            tiembla: 1.6,
            gira: i ? 0 : 6 * Math.sin(u * 1.4),
            alza: 12
          });
        }
      };
    }),
    polvo: function (e, u, t, F) {
      F.forEach(function (f, i) {
        SE.vaho(e, f, u + i * 0.4, i ? 0.6 : 1);
        SE.chorrea(e, f, u, i ? 8 : 30, C.nivelCosta);
      });
    },
    luces: SE.luzMar(XM + 0.4, 0),
    cam: function (q, t) {
      var m = C.mano(t, 0.010, 4),
        X = XM + 0.4;
      return {
        p: add([X + lerp(2.2, 1.8, q), 0.48, lerp(0.6, 0.25, q)], m),
        m: [X, 0.44, 0.02],
        fov: 40,
        rola: lerp(2, 0, q),
        libre: true,
        ap: 0.005,
        foco: 2.0
      };
    }
  });
  // una vez mas: el tronco
  (function () {
    var xs = [0, -0.95, 0.95, -1.9, 1.9],
      kk = function (u) {
        return 0.5 - 0.5 * Math.cos(clamp((u + 0.2) / 1.5, 0, 3) * 6.2832);
      };
    costa(32.70, 35.32, 'una vez mas', {
      luz: LUZ.seGris,
      luzT: function (t) {
        return SE.losDias(0.02 + (t - 32.70) / 2.62 * 0.60);
      },
      sombraR: 4,
      figs: SE.conTronco(xs, 0, kk, null, DURO),
      obj: function (ob, u) {
        SE.elTronco(ob, xs, 0, kk, null, u);
      },
      polvo: function (e, u) {
        C.lluvia(e, u, [0, 0, 0], C.altoCosta, {
          n: 260,
          radio: 4,
          h: 4.4,
          alfa: 0.36
        });
      },
      cam: cam([-1.5, 2.05, 4.3], [0, 1.32, 0], [0.8, 1.95, 3.9], [0, 1.40, 0], [54, 52], {
        r: [4, -1]
      })
    });
  })();
  // y lo logra
  costa(35.32, 38.88, 'lo logra', {
    luz: LUZ.seAlba,
    sombraR: 5,
    figs: [[0, 0], [-1.05, -0.55], [1.05, -0.55], [-2.05, -1.1], [2.05, -1.1]].map(function (q, i) {
      return {
        modelo: i ? OP(i) : PM,
        lejos: i > 0,
        sudor: i ? 0 : 0.5,
        cara: function (t) {
          return t < 36.4 ? SOPLA(t) : {
            boca: 'abierta',
            abre: 0.55,
            feliz: true,
            cejas: 0.2,
            alza: 0.3,
            parpado: C.parpado(t, i)
          };
        },
        pose: function (u) {
          var p = C.parado(u + i, {
              p: [q[0], C.altoCosta(q[0], q[1]), q[1]],
              rumbo: 0,
              ancho: 0.17,
              suelo: C.altoCosta
            }),
            s = C.sitio([q[0], C.altoCosta(q[0], q[1]), q[1]], 0),
            e = suave(1.0 + 0.07 * i, 1.5 + 0.07 * i, u),
            b = 0.05 * Math.sin(u * 7 + i);
          p.cabeza[0] += 16 * (1 - e) - 8 * e;
          p.torax[0] += 8 * (1 - e);
          (i ? ['R'] : ['L', 'R']).forEach(function (n) {
            var l = n === 'L' ? 1 : -1;
            C.lleva(p, n, s.w(l * 0.33, 1.95 + b, 0.10), e, {
              polo: s.d(l, -0.2, 0.2),
              dedos: s.d(-l * 0.05, 1, 0),
              pulgar: s.d(-l * 0.8, 0, 0.5)
            });
          });
          return p;
        }
      };
    }),
    polvo: function (e, u, t, F) {
      C.brisa(e, u, [0, 0], C.altoCosta);
    },
    cam: cam([-1.0, 0.55, 3.0], [0, 1.30, 0], [0.7, 0.75, 4.6], [0, 1.45, 0], [50, 52], {
      r: [-4, 1]
    })
  });

  /* ============================================================
     4 · LAS ULTRAMARATONES
     ============================================================ */
  var CORR = de({
    manoL: 'puno',
    manoR: 'puno'
  });
  ruta(38.88, 42.34, 'ultramaratones', BW.SIE, 60, {
    v: 3.2,
    c: [[3.0, 0.7, 3.6], [0.1, 1.35, 0], [1.6, 1.0, 3.3], [0, 1.30, 0], [50, 46]],
    r: [-3, 1]
  }, {
    luz: BW.luz(BW.ALBA, [-0.62, 0.30, 0.55], {
      dens: 0.0012
    }),
    modelo: CORR,
    sudor: 0.8,
    obj: function (ob) {
      BW.granito(ob);
    }
  });
  ruta(42.34, 45.72, 'bajo el calor', VAL, 80, {
    v: 3.2,
    c: [[-1.3, 1.30, 2.7], [0, 1.42, 0], [-0.5, 1.46, 1.95], [0, 1.52, 0], [42, 38]],
    r: [3, 0]
  }, {
    luz: BW.SOLAZO,
    modelo: CORR,
    sudor: 1,
    cara: DURO,
    polvo: function (e, u, t, F) {
      BW.sudor(e, u, F[0], 18);
    },
    reve: function () {
      return {
        calor: 0.8,
        calorY: 0.40
      };
    }
  });
  ruta(45.72, 47.54, 'valle de la muerte', VAL, 118, {
    v: 3.2,
    c: [[3.2, 2.0, -5.0], [0.2, 1.6, 3], [4.4, 3.6, -7.4], [0.4, 1.6, 6], [54, 56]],
    r: [-3, 1]
  }, {
    luz: BW.TARDE,
    L: {
      largo: [-30, 120],
      ancho: [-60, 60],
      paso: 0.9
    },
    modelo: CORR,
    obj: function (ob) {
      BW.chamizos(ob, VAL, 'b', 120, 420, 260, 9);
      via.postes(ob, VAL, 60, 420, 30);
    }
  });

  /* ============================================================
     5 · LA REGLA DEL 40 %: el tanque
     ============================================================ */
  var XT = 0.74,
    RT = 0.36,
    HT = 1.95;
  function tanque(ob, f, u) {
    pon(ob, 'taB', function () {
      var L = [P.cil(RT + 0.06, RT + 0.08, 0.14, NE, 12, [0, 0.07, 0], null, 48), P.cil(RT + 0.05, RT + 0.05, 0.09, NE, 12, [0, HT + 0.18, 0], null, 48), P.cil(0.10, 0.10, 0.07, 0x4A4D55, 3, [0, HT + 0.26, 0], null, 24)];
      [45, 135, 225, 315].forEach(function (a) {
        L.push(P.cil(0.016, 0.016, HT, 0x4A4D55, 3, [Math.cos(a * C.G2R) * (RT + 0.03), HT / 2 + 0.14, Math.sin(a * C.G2R) * (RT + 0.03)], null, 10));
      });
      for (var i = 1; i < 10; i++) L.push(P.caja(i === 5 ? 0.13 : 0.075, 0.012, 0.008, BL, 0, [-0.10, 0.14 + HT * i / 10, RT + 0.012]));
      return C.juntar(L);
    }, C.Mt([XT, 0, 0], 0), {
      linea: 0.0013
    });
    var h = Math.max(0.002, HT * f);
    pon(ob, 'taL', function () {
      return C.juntar([P.cil(RT - 0.02, RT - 0.02, 1, AM, 12, [0, 0.5, 0], null, 48)]);
    }, C.Me([XT, 0.14, 0], [1, 0, 0], [0, h, 0], [0, 0, 1]), {
      linea: 0.0010
    });
    pon(ob, 'taV', function () {
      return C.juntar([P.cil(RT, RT, HT, 0xBFD6E2, 14, [0, HT / 2 + 0.14, 0], null, 48)]);
    }, C.Mt([XT, 0, 0], 0), {
      linea: 0,
      sombra: false
    });
    pon(ob, 'taF', function () {
      return C.juntar([P.torno([[0, 0], [0.055, 0.028], [0.055, -0.028], [0, 0]], RO, 0, [0, 0, 0], [0, 0, 90], 3)]);
    }, C.Mt([XT - RT - 0.13, 0.14 + h, 0.20], 0), {
      linea: 0.0010
    });
  }
  function burbujas(e, u, f) {
    for (var i = 0; i < 26; i++) {
      var c = (u * (0.35 + 0.3 * azar(i)) + azar(i * 3)) % 1,
        a = azar(i * 5) * 6.283,
        r = 0.27 * Math.sqrt(azar(i * 7));
      e(XT + Math.cos(a) * r, 0.16 + HT * f * c, RT - 0.02 + 0.01, 0.010 + 0.008 * azar(i), 0, 1, 1, i, 1, 0.95, 0.65, 0.55);
    }
  }
  var luzT = function () {
    return [{
      p: [0.3, 2.9, 2.4],
      alcance: 7,
      color: 0xFFD79A,
      k: 2.8
    }, {
      p: [-1.9, 2.0, -1.3],
      alcance: 6,
      color: 0x7FA8FF,
      k: 2.0
    }];
  };
  function conTanque(a, b, n, f, q) {
    gym(a, b, n, Object.assign({
      modelo: de({
        manoL: 'relajada',
        manoR: 'relajada'
      }),
      sudor: 0.6,
      luces: luzT,
      cara: function (t) {
        return k.boca(t, {
          cejas: 0.4
        });
      }
    }, q, {
      obj: function (ob, u) {
        tanque(ob, f(u));
      },
      polvo: function (e, u) {
        burbujas(e, u, f(u));
      }
    }));
  }
  function senalaT(u, e, y) {
    var p = C.parado(u, {
      p: [-0.42, 0, 0.12],
      rumbo: 6,
      ancho: 0.15,
      suelo: function () {
        return 0;
      }
    });
    C.lleva(p, 'L', [0.10, y, 0.40], e, {
      polo: [0.5, -1, 0],
      dedos: norma([0.92, 0.12, -0.12]),
      pulgar: norma([-0.1, 1, 0.15])
    });
    p.cabeza[1] += 18 * e;
    p.torax[1] += 6 * e;
    return p;
  }
  conTanque(47.54, 51.78, 'la regla', function (u) {
    return 0.40 * suave(2.1, 3.5, u) + 0.004 * Math.sin(u * 6);
  }, {
    modelo: de({
      manoL: 'senala',
      manoR: 'relajada'
    }),
    pose: function (u) {
      return senalaT(u, suave(1.7, 2.2, u), lerp(0.88, 1.06, suave(2.1, 3.5, u)));
    },
    cam: cam([0.5, 1.25, 4.7], [0.18, 1.18, 0], [0.12, 1.30, 4.0], [0.16, 1.22, 0], [48, 46], {
      r: [-3, 0]
    })
  });
  // el cerebro dice basta
  ruta(51.78, 53.62, 'destruido', VAL, 60, {
    v: 1.9,
    f: 1.22,
    retoca: function (p, u) {
      p.torax[0] += 12;
      p.torax[2] += 7 * Math.sin(u * 3.4);
      p.cabeza[0] += 10;
      p.cabeza[2] += 9 * Math.sin(u * 3.4 + 0.6);
    },
    c: [[1.1, 0.9, 3.1], [0, 1.18, 0], [0.7, 1.15, 2.5], [0, 1.28, 0], [46, 43]],
    r: [5, -4]
  }, {
    luz: BW.SOLAZO,
    modelo: de({
      manoL: 'relajada',
      manoR: 'relajada'
    }),
    sudor: 1,
    cara: SOPLA,
    reve: function () {
      return {
        calor: 1.2,
        calorY: 0.40
      };
    },
    polvo: function (e, u, t, F) {
      BW.sudor(e, u, F[0], 18);
    }
  });
  (function () {
    var z = 84,
      x = VAL.R(z) - 0.4,
      y = VAL.ALTO(x, z),
      al = VAL.ALTO;
    k.plano(53.62, 55.42, 'no puedes mas', 'no puedes mas', BW.tran(VAL, {
      sinSitio: true,
      z: z,
      sombraR: 3,
      luz: BW.SOLAZO,
      ropa: BW.NUCA,
      modelo: de({
        manoL: 'abierta',
        manoR: 'abierta'
      }),
      sudor: 1,
      cara: function (t) {
        return t < 54.9 ? SOPLA(t) : DECIDE(t);
      },
      pose: function (u) {
        var p = SE.rodilla(u, {
            p: [x, y, z],
            rumbo: 0,
            suelo: al
          }),
          s = C.sitio([x, y, z], 0),
          e = suave(1.15, 1.6, u),
          r = 3 * Math.sin(u * 7) * (1 - e);
        p.torax[0] += lerp(24, 10, e) + r;
        p.abdomen[0] += 8;
        p.cabeza[0] += lerp(22, -8, e);
        C.lleva(p, 'L', s.w(0.15, 0.60, 0.36), 1, {
          polo: s.d(1, 0, -0.4),
          dedos: s.d(-0.5, -0.25, 0.8),
          pulgar: s.d(-0.8, 0.3, -0.3)
        });
        C.lleva(p, 'R', s.w(-0.27, 0.42, 0.27), 1, {
          polo: s.d(-0.8, 0, -0.9),
          dedos: s.d(0.1, -0.9, 0.35),
          pulgar: s.d(0.7, 0.1, 0.5)
        });
        return p;
      },
      obj: function (ob) {
        BW.lomas(ob);
        via.pintura(ob, VAL);
        BW.chamizos(ob, VAL, 'a', -60, 260, 170);
      },
      polvo: function (e, u, t, F) {
        BW.sudor(e, u, F[0], 18);
      },
      cam: cam([x + 0.95, y + 0.62, z + 2.6], [x, y + 0.84, z + 0.1], [x + 0.55, y + 0.85, z + 2.05], [x, y + 0.92, z + 0.1], [46, 42], {
        r: [-3, 0]
      })
    }));
  })();
  conTanque(55.42, 58.12, 'cerca del cuarenta', function (u) {
    return 0.40 + 0.004 * Math.sin(u * 6);
  }, {
    cara: DECIDE,
    pose: function (u) {
      var p = C.parado(u, {
        p: [-0.42, 0, 0.12],
        rumbo: 10,
        ancho: 0.15,
        suelo: function () {
          return 0;
        }
      });
      p.cabeza[1] += 34 * suave(0.2, 0.7, u);
      p.cabeza[0] += 6;
      return p;
    },
    cam: cam([-0.5, 0.75, 4.1], [0.20, 1.10, 0], [0.15, 0.95, 3.7], [0.18, 1.14, 0], [50, 48], {
      r: [3, 0]
    })
  });
  conTanque(58.12, 61.34, 'capacidad real', function (u) {
    return 0.40 + 0.60 * suave(1.2, 2.7, u) + 0.004 * Math.sin(u * 6);
  }, {
    modelo: de({
      manoL: 'senala',
      manoR: 'relajada'
    }),
    pose: function (u) {
      return senalaT(u, 1, lerp(1.0, 1.72, suave(1.2, 2.7, u)));
    },
    cam: cam([0.35, 1.10, 3.9], [0.18, 1.12, 0], [0.05, 1.35, 4.3], [0.16, 1.28, 0], [48, 48], {
      r: [-2, 0]
    })
  });

  /* ============================================================
     6 · LAS DOMINADAS
     ============================================================ */
  // las manos se cierran sobre la barra
  gym(61.34, 63.42, 'decidio', {
    modelo: DM,
    cara: DECIDE,
    pose: function (u) {
      var e = suave(0.25, 0.80, u),
        p = C.dominada(u, {
          p: [0, HB, 0],
          rumbo: 0,
          k: 0.55 * suave(1.0, 2.0, u)
        }),
        y = 0.05 * (1 - e);
      p.o[1] -= y;
      return p;
    },
    obj: barras,
    luces: function () {
      return [{
        p: [0.8, 3.0, 1.5],
        alcance: 5,
        color: 0xFFD79A,
        k: 2.8
      }, {
        p: [-1.4, 2.6, -1.2],
        alcance: 5,
        color: 0x7FA8FF,
        k: 2.2
      }];
    },
    polvo: function (e, u) {
      for (var i = 0; i < 40; i++) {
        var s = i % 2 ? 1 : -1,
          c = clamp((u - 0.05 - 0.2 * azar(i)) / 1.4, 0, 1);
        if (c > 0 && c < 1) e(s * 0.29 + (azar(i * 3) - 0.5) * (0.10 + 0.35 * c), HB + 0.02 - 0.55 * c * azar(i * 5) + 0.05, 0.04 + 0.22 * c * azar(i * 7), 0.03 + 0.09 * c, i, 1, 0, i, 0.97, 0.97, 0.98, 0.30 * (1 - c));
      }
    },
    cam: cam([0.75, 2.15, 1.95], [0.02, 2.12, 0], [0.35, 2.02, 2.15], [0, 2.05, 0], [44, 44], {
      r: [-6, 0]
    })
  });
  // el reloj de 24 horas da vueltas
  gym(63.42, 66.04, 'veinticuatro horas', {
    modelo: DM,
    sudor: 1,
    cara: DURO,
    pose: function (u) {
      return C.dominada(u, {
        p: [0, HB, 0],
        rumbo: 0,
        k: sube(u * 1.15),
        tope: TOPE
      });
    },
    obj: function (ob, u) {
      barras(ob);
      G.relojote(ob, 'rj', [1.95, 2.45, -1.9], -18, 0.74, 24 + 8.4 * u * 30, 360 * u * 2.6);
    },
    luces: function () {
      return [{
        p: [0.9, 3.3, 1.7],
        alcance: 8,
        color: 0xFFD79A,
        k: 2.8
      }, {
        p: [1.0, 2.6, -0.3],
        alcance: 5,
        color: 0xFFE8C8,
        k: 1.8
      }];
    },
    cam: cam([-0.9, 2.36, 3.9], [0.42, 1.94, 0], [-0.55, 2.54, 3.7], [0.44, 1.98, 0], [54, 53], {
      r: [-3, 1]
    })
  });
  // las manos destrozadas: palmas arriba, con callos en la base de los dedos y la piel pelada (enrojecida, sin sangre)
  function callos(ob, F, l) {
    var M = F['mano' + l],
      s = l === 'L' ? 1 : -1,
      q = function (y, n, z) {
        return [-s * n, -y, z];
      };
    pon(ob, 'ca' + l, function () {
      var v = [],
        zs = [0.0285, 0.0098, -0.0088, -0.0262],
        pone = function (y, z, a, b, c, n) {
          v.push(P.blando(q(y, n || 0.0146, z), [0.0034, a, b], 0.0032, c, 1, 0.012));
        };
      zs.forEach(function (z, i) {
        pone(0.0850, z, 0.0098, 0.0082, 0xE9A48E);
        pone(0.0850, z, 0.0066, 0.0056, 0xF3DDA6, 0.0156);
        pone(0.0815, z + 0.001, 0.0034, 0.0044, i === 1 || i === 2 ? 0xC93A34 : 0xDB6A58, 0.0166);
      });
      pone(0.052, 0.006, 0.0150, 0.0105, 0xE99C88);
      pone(0.051, 0.005, 0.0090, 0.0056, 0xCE4840, 0.0156);
      pone(0.058, -0.021, 0.0095, 0.0075, 0xE99C88);
      pone(0.058, -0.021, 0.0052, 0.0040, 0xD8574C, 0.0156);
      return C.juntar(v);
    }, C.Me(M.o, M.X, M.Y, M.Z), {
      linea: 0
    });
  }
  gym(66.04, 69.54, 'manos destrozadas', {
    modelo: de({
      fino: true,
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    sudor: 1,
    cara: function (t) {
      return {
        boca: t < 68.4 ? 'dientes' : 'seria',
        cejas: t < 68.4 ? -0.4 : 0.8,
        alza: 0.3,
        parpado: 0.30,
        mira: [0, -0.7]
      };
    },
    pose: function (u) {
      var p = C.parado(u, {
          p: [0, 0, 0],
          rumbo: 0,
          ancho: 0.15,
          suelo: function () {
            return 0;
          }
        }),
        c = suave(2.35, 2.75, u),
        tb = 0.004 * Math.sin(u * 41);
      p.cabeza[0] += 20 - 14 * c;
      p.torax[0] += 5;
      DOS.forEach(function (n) {
        var s = n[1];
        C.lleva(p, n[0], [s * 0.098 + tb, 1.215 + tb * 0.7, 0.31], 1, {
          polo: [s * 0.8, -1, -0.1],
          dedos: norma([s * 0.10, 0.95, 0.06]),
          pulgar: norma([-s, 0.10, 0.22])
        });
      });
      return p;
    },
    obj: function (ob, u, t, F) {
      callos(ob, F[0], 'L');
      callos(ob, F[0], 'R');
    },
    luces: function () {
      return [{
        p: [0.7, 2.5, 1.3],
        alcance: 5,
        color: 0xFFD79A,
        k: 2.6
      }, {
        p: [-1.3, 1.9, -1.0],
        alcance: 5,
        color: 0x7FA8FF,
        k: 2.0
      }];
    },
    cam: function (q, t, u) {
      var e = suave(1.35, 2.5, u),
        m = C.mano(t, 0.008, 6);
      return {
        p: add([lerp(-0.10 + 0.05 * u, 0.08, e), lerp(1.27, 1.48, e), lerp(1.10, 1.95, e)], m),
        m: [0, lerp(1.255, 1.42, e), lerp(0.34, 0.2, e)],
        fov: lerp(37, 43, e),
        libre: true,
        ap: 0.004,
        rola: lerp(5, 0, e)
      };
    }
  });
  gym(69.54, 73.27, 'cuatro mil', {
    modelo: DM,
    sudor: 1,
    cara: DURO,
    pose: function (u) {
      return C.dominada(u, {
        p: [0, HB, 0],
        rumbo: 0,
        k: u < 2.6 ? sube(u * 1.35) : 1,
        tope: TOPE
      });
    },
    obj: function (ob) {
      barras(ob);
    },
    polvo: function (e, u, t, F) {
      BW.sudor(e, u, F[0], 14);
      var x = u - 2.65;
      if (x > 0) for (var i = 0; i < 70; i++) {
        var a = azar(i) * 6.283,
          v = 1.2 + 2.0 * azar(i * 3);
        e(Math.cos(a) * v * x * 0.6, 2.2 + v * x * 0.9 - 2.6 * x * x, -0.5 + Math.sin(a) * v * x * 0.5, 0.020, i + x * 5, 1, 2, i, [1, 0.88, 0.09][i % 3], [0.78, 0.23, 0.63][i % 3], [0, 0.18, 0.42][i % 3], 1);
      }
    },
    cam: cam([-0.7, 2.40, 3.4], [0, 1.94, 0], [0.3, 2.56, 2.9], [0, 2.00, 0], [52, 50], {
      r: [-4, 0]
    })
  });

  /* ============================================================
     7 · EL MARGEN MENTAL Y LA PREGUNTA
     ============================================================ */
  // los dos: el de antes y el de ahora
  gym(73.27, 77.72, 'su historia, otra vez', {
    luces: function () {
      return [{
        p: [0.3, 3.2, 2.3],
        alcance: 7,
        color: 0xFFD79A,
        k: 3.0
      }, {
        p: [-2.0, 2.2, -1.6],
        alcance: 7,
        color: 0x7FA8FF,
        k: 1.9
      }];
    },
    figs: [{
      modelo: de({
        manoL: 'puno',
        manoR: 'puno'
      }),
      sudor: 0.5,
      cara: DECIDE,
      pose: function (u) {
        var p = C.parado(u, {
          p: [0.46, 0, 0.12],
          rumbo: -4,
          ancho: 0.15,
          suelo: function () {
            return 0;
          }
        });
        p.cabeza[1] += -30 * suave(1.6, 2.1, u) * (1 - suave(3.3, 3.8, u));
        return p;
      }
    }, {
      modelo: GORDO,
      cara: function (t) {
        return t < 75.6 ? TRISTE(t) : SER(t);
      },
      pose: function (u) {
        var p = suelto(C.parado(u + 2, {
            p: [-0.48, 0, -0.10],
            rumbo: 6,
            ancho: 0.17,
            suelo: function () {
              return 0;
            }
          }), 22),
          e = suave(1.9, 2.5, u);
        p.cabeza[0] += 12 * (1 - e);
        p.cabeza[1] += 26 * e;
        return p;
      }
    }],
    cam: cam([0.6, 0.95, 4.2], [0, 1.18, 0], [-0.2, 1.25, 3.5], [0, 1.24, 0], [48, 46], {
      r: [3, 0]
    })
  });
  ruta(77.72, 81.75, 'margen mental', VAL, 130, {
    v: 3.3,
    c: [[0.7, 1.40, 2.4], [0, 1.48, 0], [1.9, 0.75, 3.6], [0, 1.35, 0], [40, 46]],
    r: [-3, 1]
  }, {
    luz: BW.luz(BW.ATARD, [-0.62, 0.20, 0.45], {
      solK: 2.2
    }),
    modelo: CORR,
    sudor: 1,
    cara: function (t) {
      return t < 79.6 ? SOPLA(t) : DECIDE(t);
    },
    polvo: function (e, u, t, F) {
      BW.sudor(e, u, F[0], 14);
    }
  });
  habla(81.75, 85.80, 'estas tan loco', {
    modelo: de({
      manoL: 'relajada',
      manoR: 'senala'
    }),
    pose: function (u) {
      return C.loco(C.parado(81.75 + u, {
        p: [0, 0, 0],
        rumbo: 4,
        ancho: 0.15,
        suelo: function () {
          return 0;
        }
      }), u, suave(0.35, 0.85, u), {});
    },
    cej: {
      cejas: 0.35
    },
    luz: C.mezclaLuz(OSC, LUZ.gym, 0.4),
    obj: function (ob) {
      G.barrasFijas(ob, 'bf', [0, 0, -2.4], 0, 2);
    },
    cam: cam([-0.6, 1.38, 3.0], [0, 1.38, 0], [-0.32, 1.47, 2.3], [0, 1.46, 0], [47, 44], {
      r: [-2, 1]
    })
  });
  habla(85.80, 87.14, 'te leo', {
    g: 'mano',
    cej: {
      cejas: 0.05,
      feliz: true
    },
    luz: C.mezclaLuz(OSC, LUZ.gym, 0.4),
    obj: function (ob) {
      G.barrasFijas(ob, 'bf', [0, 0, -2.4], 0, 2);
    },
    cam: cam([0.42, 1.52, 2.05], [0, 1.50, 0], [0.30, 1.55, 1.8], [0, 1.52, 0], [44, 42], {
      r: [1, 0]
    })
  });
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'La historia de David Goggins (cine 3D)',
    paso: 'paso',
    accion: 1.90,
    escenas: [{
      nombre: 'gancho',
      dur: 6.80,
      vo: 'Si alguna vez dejaste un entrenamiento a la mitad porque estabas cansado, entonces tienes que conocer la historia de David Goggins.'
    }, {
      nombre: 'quien es',
      dur: 15.16,
      vo: 'David Goggins pasó de pesar más de 130 kilos y trabajar fumigando plagas a convertirse en Navy SEAL, completar la Badwater 135 y batir récords de dominadas a base de dolor y disciplina extrema.'
    }, {
      nombre: 'infierno',
      dur: 16.92,
      vo: 'David Goggins hizo la semana del infierno tres veces. No pasó la primera, no pasó la segunda, entre lesiones, fracturas, estrés y frío extremo, repitió el proceso una vez más hasta lograr terminarla y convertirse en un Navy SEAL.'
    }, {
      nombre: 'ultras',
      dur: 8.66,
      vo: 'David Goggins se inscribió en varias ultramaratones y terminó corriendo la Badwater 135, bajo el calor del Valle de la Muerte.'
    }, {
      nombre: 'regla',
      dur: 13.80,
      vo: 'David Goggins promulga una idea que se llama la regla del 40%. Cuando tu cerebro te dice que está destruido y ya no puedes más, en realidad, apenas has utilizado cerca del 40% de tu capacidad real.'
    }, {
      nombre: 'dominadas',
      dur: 11.93,
      vo: 'David Goggins decidió romper el récord mundial de dominadas en veinticuatro horas. Le tomó varios intentos y manos destrozadas hasta superar las 4.000 repeticiones.'
    }, {
      nombre: 'margen',
      dur: 8.48,
      vo: 'Más allá de los números extremos, su historia demuestra cuánto margen mental tenemos escondido cuando la incomodidad nos pide rendirnos.'
    }, {
      nombre: 'pregunta',
      dur: 5.39,
      vo: 'Y tú, ¿estás tan loco para igualar lo que David Goggins ha logrado hacer? Te leo en los comentarios.'
    }],
    rotulos: [[0.05, 2.02, '¿A LA *MITAD*?', 1.3], [2.18, 4.42, 'ESTABAS *CANSADO*', 1.05], [4.58, 6.72, 'DAVID *GOGGINS*', 1.15], [6.88, 10.54, 'PASÓ DE *130 KG*', 1.1], [10.70, 12.64, 'FUMIGABA *PLAGAS*', 1.0], [12.80, 14.50, 'NAVY *SEAL*', 1.25], [14.66, 16.72, '*BADWATER* 135', 1.15], [16.88, 18.92, '*RÉCORDS*', 1.35], [19.08, 21.88, 'DOLOR Y *DISCIPLINA*', 0.95], [22.04, 25.94, 'SEMANA DEL *INFIERNO*', 0.92], [26.10, 27.34, 'NO PASÓ LA *1.ª*', 1.15], [27.50, 28.64, 'NO PASÓ LA *2.ª*', 1.15], [28.80, 30.74, '*LESIONES*', 1.35], [30.90, 32.62, 'FRÍO *EXTREMO*', 1.15], [32.78, 35.24, 'UNA VEZ *MÁS*', 1.2], [35.40, 38.80, '¡LO *LOGRÓ*!', 1.35], [38.96, 42.26, '*ULTRAMARATONES*', 1.0], [42.42, 45.64, '*BADWATER* 135', 1.15], [45.80, 47.46, 'VALLE DE LA *MUERTE*', 0.95], [47.62, 51.70, 'LA REGLA DEL *40 %*', 1.0], [51.86, 53.54, '“ESTOY *DESTRUIDO*”', 1.0], [53.70, 55.34, '“NO PUEDO *MÁS*”', 1.05], [55.50, 58.04, 'APENAS EL *40 %*', 1.1], [58.20, 61.26, 'TU CAPACIDAD *REAL*', 0.95], [61.42, 63.34, 'EL *RÉCORD*', 1.25], [63.50, 65.96, 'EN *24 HORAS*', 1.2], [66.12, 67.42, 'VARIOS *INTENTOS*', 1.05], [69.62, 73.19, '+4.000 *DOMINADAS*', 1.0], [73.35, 77.64, 'SU *HISTORIA*', 1.2], [77.80, 81.67, 'MARGEN *MENTAL*', 1.1], [81.83, 85.72, '¿TAN *LOCO*?', 1.3]],
    fichas: [[42.6, 45.5, '5.º EN 2006 · 3.º EN 2007', 'amarillo'], [49.6, 51.7, 'ES SU IDEA, NO UN DATO CIENTÍFICO', 'verde', 418, 34], [58.3, 61.2, 'ES SU IDEA, NO UN DATO CIENTÍFICO', 'verde', 418, 34], [71.6, 73.19, '19 DE ENERO DE 2013', 'amarillo', 1286, 38]],
    contadores: [{
      de: 60,
      a: 130,
      unidad: ' KG',
      dec: 0,
      cuando: 7.1,
      corre: [7.1, 9.0],
      hasta: 10.54,
      y: 1240,
      px: 170
    }, {
      de: 0,
      a: 3,
      unidad: ' VECES',
      dec: 0,
      cuando: 24.6,
      corre: [24.65, 25.2],
      hasta: 25.94,
      y: 1240,
      px: 170
    }, {
      de: 0,
      a: 4030,
      unidad: ' VECES',
      dec: 0,
      cuando: 69.7,
      corre: [69.75, 72.2],
      hasta: 73.19,
      y: 1240,
      px: 150
    }],
    claves: {
      cansado: 'rojo',
      mitad: 'rojo',
      david: 'amarillo',
      goggins: 'amarillo',
      kilos: 'rojo',
      plagas: 'rojo',
      navy: 'amarillo',
      seal: 'amarillo',
      badwater: 'amarillo',
      'récords': 'amarillo',
      dolor: 'rojo',
      disciplina: 'verde',
      infierno: 'rojo',
      tres: 'amarillo',
      primera: 'rojo',
      segunda: 'rojo',
      lesiones: 'rojo',
      fracturas: 'rojo',
      'estrés': 'rojo',
      'frío': 'rojo',
      terminarla: 'verde',
      calor: 'rojo',
      muerte: 'rojo',
      regla: 'amarillo',
      '40%': 'amarillo',
      cerebro: 'amarillo',
      destruido: 'rojo',
      real: 'verde',
      'récord': 'amarillo',
      dominadas: 'amarillo',
      manos: 'rojo',
      destrozadas: 'rojo',
      intentos: 'amarillo',
      repeticiones: 'verde',
      mental: 'verde',
      escondido: 'amarillo',
      rendirnos: 'rojo',
      loco: 'rojo',
      comentarios: 'amarillo'
    },
    suena: [['jadeo', 0.1, 0.4], ['jadeo', 1.1, 0.4], ['golpe', 1.8, 0.35], ['whoosh', 2.06, 0.34], ['jadeo', 2.4, 0.4], ['jadeo', 3.3, 0.35], ['whoosh', 4.46, 0.34], ['whoosh', 6.76, 0.36], ['metal', 7.0, 0.35], ['metal', 8.6, 0.2], ['whoosh', 10.58, 0.34], ['agua', 10.9, 0.25], ['agua', 11.8, 0.25], ['whoosh', 12.68, 0.38], ['ola', 12.8, 0.4], ['whoosh', 14.54, 0.34], ['whoosh', 16.76, 0.34], ['metal', 17.0, 0.25], ['jadeo', 18.0, 0.3], ['whoosh', 18.96, 0.3], ['jadeo', 19.2, 0.4], ['jadeo', 20.0, 0.35], ['whoosh', 21.92, 0.4], ['ola', 23.3, 0.85], ['pop', 24.65, 0.35], ['pop', 24.9, 0.35], ['pop', 25.15, 0.35], ['whoosh', 25.98, 0.34], ['error', 26.75, 0.35], ['whoosh', 27.38, 0.34], ['error', 28.15, 0.35], ['whoosh', 28.68, 0.32], ['whoosh', 30.78, 0.32], ['agua', 30.9, 0.35], ['viento', 31.0, 0.4], ['whoosh', 32.66, 0.36], ['jadeo', 33.2, 0.35], ['madera', 34.0, 0.3], ['whoosh', 35.28, 0.36], ['publico', 36.4, 0.4], ['bien', 36.5, 0.4], ['whoosh', 38.84, 0.36], ['whoosh', 42.30, 0.32], ['viento', 42.5, 0.3], ['whoosh', 45.68, 0.34], ['whoosh', 47.50, 0.36], ['agua', 49.7, 0.35], ['whoosh', 51.74, 0.34], ['jadeo', 52.0, 0.4], ['whoosh', 53.58, 0.32], ['golpe', 53.7, 0.3], ['jadeo', 54.0, 0.4], ['whoosh', 55.38, 0.34], ['whoosh', 58.08, 0.32], ['agua', 59.4, 0.4], ['ding', 60.8, 0.4], ['whoosh', 61.30, 0.38], ['metal', 61.8, 0.35], ['whoosh', 63.38, 0.34], ['jadeo', 64.2, 0.3], ['jadeo', 65.1, 0.3], ['whoosh', 66.0, 0.34], ['jadeo', 67.0, 0.35], ['whoosh', 69.50, 0.36], ['jadeo', 70.2, 0.3], ['jadeo', 71.0, 0.3], ['ding', 72.2, 0.5], ['publico', 72.2, 0.4], ['whoosh', 73.23, 0.34], ['whoosh', 77.68, 0.36], ['jadeo', 78.0, 0.3], ['whoosh', 81.71, 0.36], ['pop', 85.84, 0.3]]
  });
})(window);
