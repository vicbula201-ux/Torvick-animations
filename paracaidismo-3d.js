/* GENERADO por compilar.js desde paracaidismo-3d.jsx — no editar a mano. */
/* ============================================================
   PARACAIDISMO EN FORMACION, DE A CUATRO (diciembre de 2026) — id: paracaidismo-3d
   En el estilo cine y con la voz de Victor. El cielo, los trajes, el avion y los paracaidas estan en cine-aire.jsx.
   Datos: 35 segundos de trabajo para el equipo de cuatro, un punto por figura completa y la repeticion de la secuencia
   (Wikipedia, "Formation skydiving"; las figuras "estrella", "dona" y "acordeon" son del sorteo de figuras al azar de 4 personas).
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
    curva = C.curva,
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
    CERO = function () {
      return 0;
    };
  var T3 = global.THREE,
    NE = 0x26282E,
    AM = 0xFFC800,
    RO = 0xD9362B,
    AZ = 0x2B6FC4,
    VE = 0x16A06A,
    GR = 0xDDD9CE;
  function traje(c, mas) {
    return Object.assign({
      gorra: false,
      mono: NE,
      arnes: c,
      asas: c,
      casco: 'cielo',
      visera: true,
      altimetro: true,
      manoL: 'abierta',
      manoR: 'abierta',
      mochila: false,
      dorsal: false,
      polainas: false,
      colores: {
        camiseta: c,
        casco: c,
        guantes: 0x33363D,
        franja: c,
        cascoRaya: c === GR ? 0xE07A2B : 0x17130F
      }
    }, mas || {});
  }
  var k = C.kit('paracaidismo-3d', traje(AM)),
    Z = k.Z,
    TOR = k.TOR,
    plano = k.plano,
    voz = k.voz;
  function de(o) {
    return Object.assign({}, TOR, o);
  }
  var EQ = [TOR, traje(RO), traje(AZ), traje(VE)],
    CAM = traje(GR, {
      camara: true
    });
  var SER = function (t) {
      return {
        boca: 'seria',
        cejas: 0.6,
        parpado: C.parpado(t, 0.4)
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
    CONC = function (t) {
      return {
        boca: 'dientes',
        cejas: 0.7,
        parpado: 0.2 + 0.5 * C.parpado(t, 0.3)
      };
    };

  /* ---------------- las figuras: donde va cada uno (0 Tor, 1 rojo, 2 azul, 3 verde), hacia donde mira y a quien agarra ---------------- */
  var FIG = {
    estrella: {
      p: [0, 1, 2, 3].map(function (i) {
        var a = 45 + 90 * i,
          r = 1.17;
        return [r * Math.sin(a * C.G2R), r * Math.cos(a * C.G2R), a + 180];
      })
    },
    dona: {
      p: [[0.76, 0.34, 180], [0.34, -0.76, 270], [-0.76, -0.34, 360], [-0.34, 0.76, 450]],
      a: [0, 1, 2, 3].reduce(function (L, i) {
        L.push([i, 'L', (i + 1) % 4, 'musloL'], [i, 'R', (i + 1) % 4, 'piernaL']);
        return L;
      }, [])
    },
    acordeon: {
      p: [[1.42, 0.15, 180], [0.47, -0.15, 360], [-1.42, -0.15, 360], [-0.47, 0.15, 540]],
      a: [[2, 'L', 3, 'musloL'], [3, 'L', 2, 'musloL'], [3, 'R', 1, 'musloR'], [1, 'R', 3, 'musloR'], [1, 'L', 0, 'musloL'], [0, 'L', 1, 'musloL']]
    },
    lejos: {
      p: [0, 1, 2, 3].map(function (i) {
        var a = 45 + 90 * i + 12,
          r = 2.1;
        return [r * Math.sin(a * C.G2R), r * Math.cos(a * C.G2R), a + 180];
      })
    },
    abierto: {
      p: [[1.0, 1.7, 214, 0.75], [1.8, -1.0, 292, -0.95], [-1.1, -1.7, 412, 1.55], [-1.7, 0.9, 478, -0.25]]
    } // recien saltaron: cada uno por su lado
  };
  function suelta(n) {
    return n === 'lejos' || n === 'abierto';
  }
  function giroCerca(a, b, e) {
    var d = ((b - a) % 360 + 540) % 360 - 180;
    return a + d * e;
  }
  // seq: [[figura, llega, suelta]...]; o.y: a que altura; o.gira: grados por segundo; o.viento
  function equipo(seq, o) {
    o = Object.assign({
      gira: 0,
      a0: 0,
      viento: 1,
      c: [0, 0, 0]
    }, o || {});
    var ult = null,
      U0 = null;
    function calc(u) {
      if (U0 === u) return ult;
      var i = 0;
      while (i < seq.length - 1 && u >= seq[i][2]) i++;
      var B = seq[i],
        A = i ? seq[i - 1] : B,
        e = i ? suave(A[2], B[1], u) : 1,
        bul = Math.sin(Math.PI * e) * (i ? 1 : 0),
        fb = FIG[B[0]],
        fa = FIG[A[0]],
        kB = suelta(B[0]) ? 0 : suave(B[1] - 0.22, B[1] + 0.10, u) * (B[2] < 900 ? 1 - suave(B[2], B[2] + 0.18, u) : 1),
        kA = i && !suelta(A[0]) ? 1 - suave(A[2], A[2] + 0.20, u) : 0;
      var g = (o.a0 + o.gira * u) * C.G2R,
        cg = Math.cos(g),
        sg = Math.sin(g),
        q = [0, 1, 2, 3].map(function (n) {
          var a = fa.p[n],
            b = fb.p[n],
            x = lerp(a[0], b[0], e) * (1 + 0.34 * bul),
            z = lerp(a[1], b[1], e) * (1 + 0.34 * bul),
            r = giroCerca(a[2], b[2], e),
            y = 0.10 * bul * (n % 2 ? 1 : -1);
          return C.caja(u, {
            p: add(o.c, [cg * x + sg * z, y + lerp(a[3] || 0, b[3] || 0, e), -sg * x + cg * z]),
            rumbo: r + g / C.G2R,
            fase: n * 1.3,
            viento: (kA + kB > 0.4 ? 0.42 : 0.8) * o.viento,
            rola: (n % 2 ? 1 : -1) * 13 * bul * (suelta(B[0]) ? 0 : 1),
            cab: suelta(B[0]) || suelta(A[0]) ? -7 * bul : 0,
            mira: -30
          });
        });
      var agarra = function (f, w) {
        if (w <= 0.001) return;
        if (FIG[f].a) {
          var F = q.map(C.esqueleto);
          FIG[f].a.forEach(function (m) {
            C.agarraA(q[m[0]], m[1], C.asa(F[m[2]], m[3]), w);
          });
          return;
        }
        [0, 1, 2, 3].forEach(function (n) {
          var m = (n + 3) % 4,
            a = q[n],
            b = q[m],
            M = mul(add(add(a.loc(0.67, 0.50, 0), b.loc(-0.67, 0.50, 0)), [0, 0, 0]), 0.5),
            d = norma(sub(b.o, a.o));
          C.agarraA(a, 'L', add(M, add(mul(d, 0.055), [0, 0.028, 0])), w);
          C.agarraA(b, 'R', add(M, add(mul(d, -0.055), [0, -0.028, 0])), w);
        });
      };
      if (!suelta(A[0])) agarra(A[0], i ? kA : 0);
      if (!suelta(B[0])) agarra(B[0], kB);
      U0 = u;
      return ult = q;
    }
    return {
      en: calc,
      figs: function (o2) {
        return [0, 1, 2, 3].map(function (n) {
          return Object.assign({
            modelo: EQ[n],
            lejos: n > 0,
            cara: n ? n % 2 ? BIEN : CONC : FEL,
            pose: function (u) {
              var p = calc(u)[n];
              return o2 && o2.pasa ? o2.pasa(p, u, n) : p;
            }
          }, o2 && o2.mas ? o2.mas[n] || {} : {});
        });
      }
    };
  }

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
      nubes: c.nubes + s
    }));
  }
  var S = {
    cielo: {
      luz: LUZ.altura,
      lugar: VACIO,
      obj: cielo
    },
    hangar: {
      luz: LUZ.hangar,
      lugar: C.PISO0,
      obj: function (ob, q) {
        G.hangar(ob, q.ha || {});
      }
    },
    jueces: {
      luz: LUZ.gym,
      lugar: C.PISO0,
      obj: function (ob, q) {
        G.cuarto(ob, {
          id: 'ju',
          w: 7,
          d: 7,
          h: 3.2,
          muro: 0xB8C4CE,
          zoca: 0x2B4FA0,
          piso: 0x8E9196,
          vent: false
        });
        if (q.fondo) pon(ob, 'ju-fondo', function () {
          var L = [P.caja(7.4, 3.4, 0.08, 0xB8C4CE, 0, [0, 1.7, 3.3]), P.caja(7.4, 1.0, 0.03, 0x2B4FA0, 0, [0, 0.5, 3.24]), P.caja(7.4, 0.05, 0.05, 0xF4F1EA, 0, [0, 1.02, 3.23])];
          [[-1.35, 1.95, AM], [0.05, 2.05, RO], [1.45, 1.95, VE]].forEach(function (c) {
            L.push(P.caja(0.98, 0.74, 0.03, 0x24262B, 12, [c[0], c[1], 3.24]), P.caja(0.90, 0.66, 0.02, 0x7FB2DE, 0, [c[0], c[1], 3.225]), P.bola(0.30, c[2], 0, [c[0], c[1] + 0.06, 3.22], [1, 0.42, 0.03]), P.caja(0.012, 0.24, 0.006, 0x24262B, 0, [c[0] - 0.13, c[1] - 0.10, 3.21], [0, 0, 26]), P.caja(0.012, 0.24, 0.006, 0x24262B, 0, [c[0] + 0.13, c[1] - 0.10, 3.21], [0, 0, -26]), P.bola(0.04, 0x24262B, 0, [c[0], c[1] - 0.22, 3.21], [1, 1.3, 0.2]));
          });
          return C.juntar(L);
        }, null, {
          linea: 0.0011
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
  function habla(a, b, n, s, q) {
    var L = S[s];
    k.habla(a, b, n, s, Object.assign({
      luz: L.luz
    }, q, {
      lugar: L.lugar,
      sinSitio: true,
      obj: function (ob, u, t, F, qq, ac) {
        L.obj(ob, q, t, u);
        if (q.obj) q.obj(ob, u, t, F, qq, ac);
      }
    }));
  }
  function aire(o) {
    return function (e, u) {
      C.vientoDe(e, u, (o || {}).c || [0, 0, 0], o || {});
    };
  }
  // la camara que da vueltas alrededor: a en grados, d metros, y altura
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

  /* ---------------- el avion ---------------- */
  var EA = 1.3;
  function mAv(p, ry, rz) {
    return new T3.Matrix4().multiplyMatrices(C.Mr(p || [0, 0, 0], 0, ry || 0, rz || 0), new T3.Matrix4().makeScale(EA, EA, EA));
  }
  var PX = 0.90 * EA,
    PY = -0.49 * EA,
    PZ = -1.30 * EA; // el umbral de la puerta
  // la puerta corrediza: k 0 cerrada, 1 arriba
  function puerta(ob, k) {
    if (k >= 1) return;
    pon(ob, 'puerta', function () {
      var L = [],
        i;
      for (i = 0; i < 6; i++) L.push(P.caja(0.05, 0.255, 1.86, i % 2 ? 0xEDE9DF : 0xF6F3EC, 12, [0, 0.13 + i * 0.26, 0]));
      L.push(P.caja(0.06, 0.05, 1.86, 0x24262B, 0, [0, 0.03, 0]), P.caja(0.055, 0.30, 0.40, 0x1B2A3A, 13, [0.004, 1.10, 0]));
      return C.juntar(L);
    }, C.Mt([PX + 0.02 - 0.10 * suave(0.5, 1, k), PY + 1.62 * k, PZ], 0), {
      linea: 0.0012
    });
  }
  // agachado en la puerta, con las manos en el marco o en el de al lado
  function enPuerta(u, o) {
    var p = C.parado(u, {
        p: o.p,
        rumbo: o.rumbo,
        ancho: 0.17,
        suelo: function () {
          return o.p[1];
        }
      }),
      s = C.sitio(o.p, o.rumbo);
    p.o = s.w(0, 0.74 - 0.02 * Math.sin(u * 3 + (o.f || 0)) - 0.10 * (o.carga || 0), -0.10);
    p.pelvis = [30, 0, 0];
    p.abdomen = [10, 0, 0];
    p.torax = [8, 0, 0];
    p.cuello = [-14, 0, 0];
    p.cabeza = [-18, (o.mira || 0) + 4 * Math.sin(u * 1.3 + (o.f || 0)), 0];
    if (o.manos) o.manos(p, s);
    return p;
  }

  /* ============================================================
     1 · EL GANCHO
     ============================================================ */
  // en la puerta, con el vacio abajo: mira la camara y se tira
  (function () {
    var J = 1.86; // el segundo en que salta
    function tor(u) {
      var s = suave(J, J + 0.55, u),
        a = enPuerta(u, {
          p: [PX - 0.10, PY, PZ + 0.05],
          rumbo: 90,
          carga: suave(J - 0.5, J - 0.06, u) * (1 - suave(J - 0.04, J + 0.1, u)),
          manos: function (p, S0) {
            C.lleva(p, 'L', S0.w(0.60, 1.30, 0.10), 1, {
              polo: S0.d(1, -0.3, -0.5),
              dedos: S0.d(0.2, 0.7, -0.6),
              pulgar: S0.d(-0.2, 0.6, 0.7)
            });
            C.lleva(p, 'R', S0.w(-0.66, 1.25, 0.10), 1, {
              polo: S0.d(-1, -0.3, -0.5),
              dedos: S0.d(-0.2, 0.7, -0.6),
              pulgar: S0.d(0.2, 0.6, 0.7)
            });
          }
        });
      if (u < J - 0.02) return a;
      var w = u - J,
        b = C.caja(u, {
          p: [PX + 0.25 + 1.5 * w, PY + 0.9 + 0.75 * w - 3.9 * w * w, PZ - 1.5 * w * w],
          rumbo: 90,
          cab: lerp(20, -16, suave(0, 0.9, w)),
          rola: 6 * w
        });
      return C.mezclaPose(a, b, suave(J - 0.02, J + 0.42, u));
    }
    toma(0, 2.86, 'en la puerta', 'cielo', {
      luz: LUZ.alturaPuerta,
      ci: {
        v: 0
      },
      modelo: TOR,
      pose: tor,
      cara: function (t) {
        return t < 1.5 ? {
          boca: 'sonrisa',
          cejas: 0.5,
          feliz: false,
          parpado: C.parpado(t, 0.1)
        } : FEL(t);
      },
      figs: undefined,
      sombraR: 4,
      obj: function (ob, u, t) {
        G.avionSalto(ob, 'av', mAv(), t);
      },
      polvo: function (e, u, t, F) {
        C.vientoDe(e, u, [PX + 1.2, 0.2, PZ], {
          dir: [0.05, 0.1, -1],
          v: 34,
          radio: 2.6,
          alto: 9,
          n: 40,
          jirones: 2
        });
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o,
          s = suave(1.7, 2.7, t),
          e = q;
        return {
          p: add([lerp(4.1, 6.0, s) - 0.35 * suave(0, 1.7, t), lerp(0.05, 0.3, s), PZ + lerp(1.15, 0.5, s)], C.mano(t, 0.02, 1)),
          m: mez([PX - 0.1, PY + 1.02, PZ], add(o, [0, 0.05, 0]), s),
          fov: lerp(46, 58, s),
          rola: lerp(-3, 7, s),
          libre: true,
          ap: 0.003
        };
      }
    });
  })();
  // y atras los tres amigos
  (function () {
    var E = equipo([['abierto', -9, 2.2], ['lejos', 4.5, 999]], {
      gira: 12,
      a0: 8
    });
    toma(2.86, 3.90, 'tres amigos', 'cielo', {
      ci: {
        t0: 2.86,
        v: 40
      },
      figs: E.figs(),
      desde: 2.86,
      polvo: aire({
        n: 60,
        v: 38
      }),
      cam: orbita({
        a: [10, 32],
        d: [7.4, 6.4],
        y: [3.4, 2.6],
        fov: [60, 54],
        rola: [-8, 3]
      })
    });
  })();
  // mira este video: Tor señala a la camara en plena caida
  toma(3.90, 4.98, 'mira este video', 'cielo', {
    ci: {
      t0: 3.9,
      v: 40
    },
    modelo: de({
      fino: true,
      manoR: 'senala'
    }),
    cara: function (t) {
      return k.boca(t, {
        cejas: 0.1
      });
    },
    pose: function (u) {
      var p = C.caja(u, {
        p: [0, 0, 0],
        rumbo: 0,
        viento: 0.7,
        cab: 4,
        mira: -34
      });
      return C.lleva(p, 'R', [-0.20, 0.02 + 0.02 * Math.sin(u * 9), 1.02], suave(-0.12, 0.30, u), {
        polo: [-0.8, -0.5, 0],
        dedos: [0.10, 0.05, 1],
        pulgar: [0, 1, 0]
      });
    },
    polvo: aire({
      n: 60,
      radio: 3,
      v: 34
    }),
    cam: function (q, t) {
      return {
        p: add([0.30 - 0.12 * q, 0.02, lerp(2.72, 2.35, suave(0, 1, q))], C.mano(t, 0.03, 2)),
        m: [0, 0.12, 0.62],
        fov: 52,
        rola: lerp(6, -3, q),
        libre: true,
        ap: 0.004
      };
    }
  });

  /* ============================================================
     2 · LA REGLA: CUATRO, 35 SEGUNDOS
     ============================================================ */
  (function () {
    var E = equipo([['estrella', -9, 999]], {
      gira: 9
    });
    toma(4.98, 7.62, 'en esta modalidad', 'cielo', {
      ci: {
        t0: 5,
        v: 22
      },
      figs: E.figs(),
      polvo: aire({
        n: 50
      }),
      cam: orbita({
        a: [-6, 26],
        d: [6.8, 4.6],
        y: [1.5, 0.5],
        fov: 48,
        rola: [5, -3]
      })
    });
  })();
  // desde abajo: las caras y el cielo
  (function () {
    var E = equipo([['estrella', -9, 999]], {
      gira: -22,
      a0: 20
    });
    toma(7.62, 9.88, 'treinta y cinco segundos', 'cielo', {
      ci: {
        t0: 5,
        v: 22
      },
      figs: E.figs(),
      polvo: aire({
        n: 46
      }),
      cam: orbita({
        a: [0, 26],
        d: [1.6, 1.2],
        y: [-5.0, -4.4],
        fov: 56,
        rola: [0, 14],
        m: [0, 0.2, 0]
      })
    });
  })();
  // la mayor cantidad de figuras: tres en tres segundos
  (function () {
    var E = equipo([['estrella', -9, 0.25], ['dona', 0.98, 1.22], ['acordeon', 1.92, 9]], {
      gira: 6
    });
    toma(9.88, 12.30, 'mas figuras', 'cielo', {
      ci: {
        t0: 5,
        v: 22
      },
      figs: E.figs(),
      polvo: aire({
        n: 40
      }),
      cam: orbita({
        a: [0, 16],
        d: [1.6, 1.2],
        y: [8.0, 7.4],
        fov: 54,
        rola: [-6, 6]
      })
    });
  })();
  // caida libre: Tor pasa de largo contra el suelo
  toma(12.30, 13.68, 'caida libre', 'cielo', {
    ci: {
      t0: 5,
      v: 60
    },
    modelo: de({
      fino: true
    }),
    cara: FEL,
    pose: function (u) {
      return C.caja(u, {
        p: [0, lerp(0.75, -0.55, u / 1.4), 0],
        rumbo: 24,
        cab: -20 + 10 * u,
        rola: -10 + 16 * u,
        viento: 1.2
      });
    },
    polvo: aire({
      n: 80,
      radio: 3.4,
      v: 46,
      alfa: 0.5
    }),
    cam: function (q, t) {
      return {
        p: add([1.0, lerp(1.05, 0.35, q), 2.35], C.mano(t, 0.05, 4)),
        m: [0, lerp(0.45, -0.42, q), 0.15],
        fov: 62,
        rola: lerp(-10, 6, q),
        libre: true,
        ap: 0.003
      };
    }
  });

  /* ============================================================
     3 · ETAPA 1: SORTEO Y ENSAYO EN TIERRA
     ============================================================ */
  var DIB = {
    ESTRELLA: FIG.estrella.p,
    DONA: FIG.dona.p,
    'ACORDEÓN': FIG.acordeon.p
  };
  function dib(n) {
    return DIB[n].map(function (q) {
      return [q[0], q[1], -q[2]];
    });
  }
  // el tablero de pie, con las tres figuras una debajo de la otra (la pantalla es vertical)
  function atril(ob, id, p, ry, cuantos, t) {
    var M = C.Mt(p, ry);
    pon(ob, id, function () {
      return C.juntar([P.caja(0.86, 1.92, 0.05, 0x2B4FA0, 12, [0, 1.29, -0.035]), P.caja(0.94, 0.05, 0.08, 0xC9CED4, 3, [0, 2.27, -0.03]), P.caja(0.94, 0.05, 0.08, 0xC9CED4, 3, [0, 0.31, -0.03]), P.caja(0.05, 2.0, 0.08, 0xC9CED4, 3, [-0.455, 1.29, -0.03]), P.caja(0.05, 2.0, 0.08, 0xC9CED4, 3, [0.455, 1.29, -0.03]), P.caja(0.05, 0.34, 0.06, 0x6E7680, 3, [-0.40, 0.16, -0.03]), P.caja(0.05, 0.34, 0.06, 0x6E7680, 3, [0.40, 0.16, -0.03]), P.caja(0.07, 0.05, 0.70, 0x3A3F48, 3, [-0.40, 0.025, -0.03]), P.caja(0.07, 0.05, 0.70, 0x3A3F48, 3, [0.40, 0.025, -0.03])]);
    }, M, {
      linea: 0.0012
    });
    ['ESTRELLA', 'DONA', 'ACORDEÓN'].forEach(function (n, i) {
      if (cuantos > i) {
        var e = clamp(cuantos - i, 0, 1);
        G.cartonFigura(ob, id + n, C.matrizEn(M, [0.5 * (1 - e) * (i % 2 ? -1 : 1), 1.90 - i * 0.61 + 0.10 * Math.sin(Math.PI * e), 0.012 + 0.6 * (1 - e)], 0, 0, 16 * (1 - e)), dib(n));
      }
    });
  }
  function sinCasco(m) {
    return Object.assign({}, m, {
      casco: false,
      visera: false,
      gorra: false,
      pelo: m === TOR ? undefined : 0x3A2A20
    });
  }
  var TIERRA = [de({
    casco: false,
    visera: false,
    gorra: true
  }), Object.assign(sinCasco(EQ[1]), {
    pelo: 0x2A1C14
  }), Object.assign(sinCasco(EQ[2]), {
    pelo: 0x6A4A2C
  }), Object.assign(sinCasco(EQ[3]), {
    pelo: 0x17110E
  })];
  // el sorteo: Tor saca un carton del casco que le tienden
  (function () {
    var LU = [[0.62, -0.10, -58], [-0.62, 0.0, 62], [-0.15, -1.15, 12], [0.75, -1.25, -20]];
    toma(13.68, 16.50, 'el sorteo', 'hangar', {
      sombraR: 3.4,
      figs: LU.map(function (q, i) {
        return {
          modelo: Object.assign({}, TIERRA[i], {
            manoL: 'agarra',
            manoR: 'agarra'
          }),
          lejos: i > 1,
          cara: i ? BIEN : function (t) {
            return t < 15.4 ? {
              boca: 'o',
              cejas: 0.2,
              parpado: C.parpado(t, 0.1),
              mira: [0, -0.4]
            } : BIEN(t);
          },
          pose: function (u) {
            var p = C.parado(u, {
                p: [q[0], 0, q[1]],
                rumbo: q[2],
                ancho: 0.13,
                suelo: CERO
              }),
              s = C.sitio([q[0], 0, q[1]], q[2]);
            p.cabeza[0] += 14 - (i ? 0 : 12 * suave(1.6, 2.0, u));
            p.cabeza[1] += i > 1 ? i === 2 ? 6 : 12 : 0;
            if (i === 0) {
              var m = suave(0.45, 0.95, u) * (1 - suave(1.10, 1.65, u)),
                y = lerp(1.30, 1.02, suave(0.75, 1.0, u) * (1 - suave(1.10, 1.45, u)));
              C.lleva(p, 'R', mez(s.w(-0.20, 1.20 + 0.24 * suave(1.15, 1.7, u), 0.36), [0.0, y, 0.02], m), 1, {
                polo: s.d(-0.8, -0.7, -0.2),
                dedos: s.d(0.3, lerp(0.45, -1, m), 0.7),
                pulgar: s.d(0.5, 0.6, 0.2)
              });
            }
            if (i === 1) {
              C.lleva(p, 'L', s.w(0.10, 1.02, 0.46), 1, {
                polo: s.d(0.9, -0.6, 0),
                dedos: s.d(-0.4, 0.2, 1),
                pulgar: s.d(0.2, 1, 0)
              });
              C.lleva(p, 'R', s.w(-0.12, 1.02, 0.46), 1, {
                polo: s.d(-0.9, -0.6, 0),
                dedos: s.d(0.4, 0.2, 1),
                pulgar: s.d(-0.2, 1, 0)
              });
            }
            return p;
          }
        };
      }),
      obj: function (ob, u, t, F) {
        pon(ob, 'casco-sorteo', function () {
          return C.juntar([P.torno([[0.0, -0.125], [0.06, -0.115], [0.105, -0.075], [0.125, 0.0], [0.122, 0.055], [0.108, 0.055], [0.110, 0.0], [0.092, -0.065], [0, -0.10]], AM, 12, null, null, 40), P.torno([[0.118, 0.046], [0.128, 0.050], [0.126, 0.062], [0.108, 0.062], [0.106, 0.050]], 0x17130F, 0, null, null, 40)]);
        }, C.Mt([0.0, 1.06, 0.02], 20), {
          linea: 0.0013
        });
        var h = F[0].manoR,
          sale = suave(1.02, 1.08, u);
        if (sale > 0) G.cartonFigura(ob, 'sorteado', new T3.Matrix4().multiplyMatrices(C.Me(add(h.o, add(mul(h.Y, -0.09), [0, 0.13, 0])), norma([0.86, 0, -0.51]), U, norma([0.51, 0, 0.86])), new T3.Matrix4().makeScale(0.5, 0.5, 0.5)), dib('ESTRELLA'));
        [0, 1, 2, 3, 4].forEach(function (i) {
          pon(ob, 'pap' + i, function () {
            return C.juntar([P.caja(0.07, 0.003, 0.07, 0xFBF8F1, 0)]);
          }, C.Mr([0.03 * Math.sin(i * 2.1), 1.075 + 0.006 * i, 0.02 + 0.03 * Math.cos(i * 1.7)], 14 * Math.sin(i), i * 50, 10 * Math.cos(i * 2)), {
            g: 'papelito',
            linea: 0.0008
          });
        });
      },
      cam: [[1.75, 1.76, 3.15], [0.16, 1.18, -0.1], [1.10, 1.66, 2.45], [0.20, 1.28, 0], 48]
    });
    // las tres figuras en el tablero
    toma(16.50, 19.55, 'las figuras sorteadas', 'hangar', {
      sombraR: 3.4,
      figs: [[-0.60, 0.42, 160], [0.62, 0.50, 200], [-0.98, -0.45, 128], [1.02, -0.40, 230]].map(function (q, i) {
        return {
          modelo: Object.assign({}, TIERRA[i], {
            manoL: 'abierta',
            manoR: 'abierta'
          }),
          lejos: i > 0,
          cara: BIEN,
          pose: function (u) {
            var p = C.parado(u, {
              p: [q[0], 0, q[1]],
              rumbo: q[2],
              ancho: 0.14,
              suelo: CERO
            });
            p.cabeza[1] += 8 * Math.sin(u * 1.4 + i);
            if (!i) {
              var x = suave(1.6, 2.9, u);
              C.lleva(p, 'R', [-0.26, lerp(1.60, 1.10, x), -0.10], suave(0.6, 1.1, u), {
                polo: [0.6, -0.8, 0.2],
                dedos: norma([0.45, 0.25 - 0.35 * x, -1]),
                pulgar: [0, 1, 0]
              });
            } else C.enPecho(p, 'R', [-0.10, 1.12, 0.20], i === 1 ? 1 : 0, {
              polo: [-1, -0.6, 0],
              dedos: [1, 0.2, 0.1],
              pulgar: [0, 1, 0]
            });
            return p;
          }
        };
      }),
      obj: function (ob, u, t) {
        atril(ob, 'atril', [0, 0, -1.15], 0, clamp((t - 17.95) / 0.30, 0, 1) + clamp((t - 18.45) / 0.30, 0, 1) + clamp((t - 18.95) / 0.30, 0, 1), t);
      },
      cam: [[0.40, 1.78, 3.6], [0, 1.60, -0.9], [0.10, 1.70, 2.85], [0, 1.66, -1.0], 46]
    });
    // el ensayo acostados en los carritos: el mismo dibujo, rodando
    function carritos(q0, seq, gira) {
      var E = equipo(seq, {
        gira: gira,
        viento: 0.12,
        c: [0, 0.27, 0]
      });
      return {
        figs: E.figs({
          mas: [{
            modelo: TIERRA[0],
            cara: BIEN
          }, {
            modelo: TIERRA[1]
          }, {
            modelo: TIERRA[2]
          }, {
            modelo: TIERRA[3]
          }]
        }),
        obj: function (ob, u) {
          E.en(u).forEach(function (p, i) {
            var r = Math.atan2(p.ejes.Y[0], p.ejes.Y[2]) / C.G2R;
            G.carrito(ob, 'cr' + i, C.Mt([p.o[0] + 0.14 * p.ejes.Y[0], 0, p.o[2] + 0.14 * p.ejes.Y[2]], r));
          });
        }
      };
    }
    var A = carritos(0, [['lejos', -9, -0.15], ['estrella', 0.95, 99]], 7);
    toma(19.55, 21.45, 'ensayo en tierra', 'hangar', Object.assign(A, {
      sombraR: 4,
      cam: orbita({
        a: [24, 48],
        d: [5.0, 4.2],
        y: [2.0, 1.5],
        c: [0, 0.25, 0],
        fov: 50,
        rola: [-2, 1]
      })
    }));
    var B = carritos(0, [['estrella', -9, -0.5], ['dona', 0.42, 99]], 5);
    toma(21.45, 22.85, 'agarres', 'hangar', Object.assign(B, {
      sombraR: 3,
      cam: orbita({
        a: [62, 44],
        d: [1.5, 1.25],
        y: [2.2, 1.85],
        c: [0.55, 0.30, -0.28],
        m: [0.22, 0.1, 0.12],
        fov: 52
      })
    }));
    var D = carritos(0, [['dona', -9, 0.10], ['acordeon', 1.02, 99]], 0);
    toma(22.85, 24.23, 'rutas y tiempos', 'hangar', Object.assign(D, {
      sombraR: 4,
      obj0: D.obj,
      cam: orbita({
        a: [0, 10],
        d: [0.9, 0.7],
        y: [5.9, 5.5],
        c: [0, 0.2, 0],
        fov: 60,
        rola: [-4, 3]
      })
    }));
  })();

  /* ============================================================
     4 · ETAPA 2: EL SALTO
     ============================================================ */
  toma(24.23, 26.10, 'el avion', 'cielo', {
    luz: LUZ.alturaPuerta,
    ci: {
      v: 0,
      manto: false,
      nubes: -300,
      y: -1000
    },
    figs: [],
    sombra: function () {
      return [0, -1, 0, 8];
    },
    obj: function (ob, u, t) {
      var M = mAv([0, 0.12 * Math.sin(u * 1.3), 0], 0, 3 * Math.sin(u * 0.9));
      G.avionSalto(ob, 'av', M, t);
      for (var i = 0; i < 5; i++) pon(ob, 'nb' + i, function () {
        return C.cumulos({
          n: 2,
          r0: 0,
          r1: 6,
          tam: [9, 16],
          sem: 3 + i
        });
      }, C.Mt([(i % 2 ? 1 : -1) * (16 + 6 * azar(i)), -9 - 5 * azar(i + 3), 40 - (u * 30 + i * 26) % 130], 0), {
        linea: 0,
        sombra: false
      });
    },
    cam: function (q, t) {
      var a = lerp(62, 34, q) * C.G2R;
      return {
        p: add([Math.sin(a) * lerp(22, 17, q), lerp(1.2, 3.4, q), Math.cos(a) * lerp(22, 17, q)], C.mano(t, 0.05, 1)),
        m: [0, 0.2, -0.6],
        fov: 44,
        rola: lerp(-6, 2, q),
        libre: true,
        ap: 0.001
      };
    }
  });
  // el cronometro en alto, con el avion pasando por el cielo
  toma(26.10, 28.05, 'el cronometro', 'pista', {
    luz: LUZ.dia,
    modelo: {
      gorra: true,
      largos: true,
      manoL: 'agarra',
      manoR: 'agarra',
      mochila: false,
      dorsal: false,
      polainas: false,
      colores: {
        pantalon: 0x3A3F48
      }
    },
    pose: function (u) {
      var p = C.parado(u, {
        p: [0, 0, 0],
        ancho: 0.14,
        suelo: CERO
      });
      C.lleva(p, 'R', [-0.46, 1.70 + 0.008 * Math.sin(u * 2.3), 0.34], 1, {
        polo: [-0.9, -0.9, 0],
        dedos: norma([0.45, 0.75, 0.35]),
        pulgar: norma([0.75, 0.3, 0.3])
      });
      return p;
    },
    cara: SER,
    obj: function (ob, u, t, F) {
      var h = F[0].manoR,
        p = add(h.o, add(mul(h.Y, -0.085), [0, 0.02, 0.055]));
      G.crono(ob, 'cr', C.Me(p, norma([1, 0, 0.12]), U, norma([-0.12, 0, 1])), Math.max(0, (t - 27.05) * 1.0));
      G.avionSalto(ob, 'av', mAv([lerp(-15, -4.5, u / 1.95), 27, -62], 96, -6), t);
    },
    cam: [[-0.36, 1.46, 1.28], [-0.43, 1.79, 0.36], [-0.40, 1.52, 1.02], [-0.43, 1.79, 0.36], 38, null, null, 0.004, 0.006]
  });
  // se abre la puerta
  function cuatro(u, i, carga) {
    var L = [[0.56, 0.44, 76, -14], [0.58, -0.42, 104, 12], [-0.10, 0.36, 86, 0], [-0.06, -0.30, 96, 0]][i],
      mk = L[1] > 0 ? 1 : -1;
    return enPuerta(u, {
      p: [PX - 1.02 + L[0], PY, PZ + L[1]],
      rumbo: L[2],
      mira: L[3],
      f: i,
      carga: carga,
      manos: function (p, s) {
        var cen = mk > 0 ? 'L' : 'R',
          den = mk > 0 ? 'R' : 'L';
        if (i < 2) {
          C.lleva(p, den, [PX - 0.09, PY + 1.34, PZ + mk * 0.86], 1, {
            polo: [-0.4, -0.5, mk],
            dedos: norma([0.5, 0.7, 0]),
            pulgar: norma([0, 0.3, -mk])
          });
          C.lleva(p, cen, [PX - 0.16, PY + 0.96 + 0.05 * mk, PZ + mk * 0.05], 1, {
            polo: [-0.2, -0.9, -0.4 * mk],
            dedos: norma([0.35, 0, -mk]),
            pulgar: U
          });
        } else {
          C.lleva(p, 'L', s.w(0.17, 1.02, 0.42), 1, {
            polo: s.d(1, -0.6, 0),
            dedos: s.d(-0.1, 0.2, 1),
            pulgar: s.d(-1, 0.3, 0)
          });
          C.lleva(p, 'R', s.w(-0.17, 1.02, 0.42), 1, {
            polo: s.d(-1, -0.6, 0),
            dedos: s.d(0.1, 0.2, 1),
            pulgar: s.d(1, 0.3, 0)
          });
        }
      }
    });
  }
  toma(28.05, 29.85, 'se abre la puerta', 'cielo', {
    luz: LUZ.alturaPuerta,
    ci: {
      v: 0
    },
    sombraR: 4,
    figs: [0, 1, 2, 3].map(function (i) {
      return {
        modelo: EQ[i],
        lejos: i > 1,
        cara: i ? CONC : BIEN,
        pose: function (u) {
          return cuatro(u, i, suave(1.35, 1.75, u));
        }
      };
    }),
    obj: function (ob, u, t) {
      G.avionSalto(ob, 'av', mAv(), t);
      puerta(ob, suave(0.08, 0.72, u));
    },
    polvo: function (e, u) {
      C.vientoDe(e, u, [PX + 1.0, 0.1, PZ], {
        dir: [0.03, 0.06, -1],
        v: 34,
        radio: 2.2,
        alto: 8,
        n: 34,
        jirones: 1,
        sem: 5
      });
    },
    cam: [[5.2, 0.55, PZ + 0.55], [PX, 0.30, PZ], [4.3, 0.45, PZ + 0.30], [PX - 0.1, 0.28, PZ], 44, null, null, 0.02, 0.002]
  });
  // los cuatro en bloque
  (function () {
    // salen uno detras del otro, casi pegados, y cada uno cae por su lado: la figura se arma despues, ya en el aire
    var SA = [0.10, 0.40, 0.72, 1.02],
      DX = [[2.5, 0.2], [2.3, 1.5], [1.9, -1.1], [1.7, 0.6]];
    function salta(u, n) {
      var J = SA[n],
        w = u - J,
        a = cuatro(Math.min(u, J) + 1.8, n < 2 ? n : n, suave(J - 0.34, J - 0.05, u)),
        ade = n < 2 ? 0 : suave(J - 0.52, J - 0.04, u);
      if (ade) {
        a.o = add(a.o, [0.52 * ade, 0, 0]);
        ['pieL', 'pieR', 'brazoL', 'brazoR'].forEach(function (m) {
          if (a[m] && a[m].p) a[m] = Object.assign({}, a[m], {
            p: add(a[m].p, [0.52 * ade, 0, 0])
          });
        });
      }
      if (w <= 0) return a;
      var e = suave(0, 0.75, w),
        p0 = add(a.o, [0.35, 0.10, 0]);
      var b = C.caja(u, {
        p: add(p0, [DX[n][0] * w - 0.35 * w * w, 0.95 * w - 3.7 * w * w, DX[n][1] * w - 2.2 * w * w]),
        rumbo: 90 + [8, -14, 16, -6][n] * w,
        cab: lerp(26, -20, e),
        rola: [10, -16, 14, -8][n] * Math.sin(Math.min(1, w) * Math.PI),
        fase: n * 1.3,
        viento: 1.1,
        abre: 0.6
      });
      return C.mezclaPose(a, b, suave(0, 0.42, w));
    }
    toma(29.85, 31.75, 'saltan los cuatro', 'cielo', {
      luz: LUZ.alturaPuerta,
      ci: {
        v: 0
      },
      sombraR: 5,
      figs: [0, 1, 2, 3].map(function (n) {
        return {
          modelo: EQ[n],
          lejos: n > 0,
          cara: n ? CONC : FEL,
          pose: function (u) {
            return salta(u, n);
          }
        };
      }),
      obj: function (ob, u, t) {
        G.avionSalto(ob, 'av', mAv(), t);
      },
      polvo: function (e, u) {
        C.vientoDe(e, u, [PX + 1.6, 0, PZ - 0.6], {
          dir: [0.02, 0.3, -1],
          v: 36,
          radio: 3.6,
          alto: 9,
          n: 60,
          jirones: 3,
          sem: 6
        });
      },
      cam: function (q, t, u, F) {
        var c = mez(F[0].pelvis.o, F[1].pelvis.o, 0.45),
          s = suave(0.35, 1.7, u);
        return {
          p: add([lerp(5.4, 8.4, s), lerp(0.5, 0.9, s), PZ + lerp(-1.6, -3.2, s)], C.mano(t, 0.04, 2)),
          m: mez([PX + 0.2, 0.15, PZ], c, s * 0.62),
          fov: lerp(50, 62, s),
          rola: lerp(-4, 7, s),
          libre: true,
          ap: 0.002
        };
      }
    });
  })();
  // ya en el aire, cada uno por su lado: se buscan con la mirada y empiezan a acercarse
  (function () {
    var E = equipo([['abierto', -9, 0.35], ['lejos', 3.3, 999]], {
      gira: 9,
      a0: 30
    });
    toma(31.75, 34.61, 'arranca la cuenta', 'cielo', {
      ci: {
        t0: 31.75,
        v: 45
      },
      figs: E.figs(),
      obj: function (ob, u, t) {
        G.avionSalto(ob, 'av', mAv([-7 - 3 * u, 11 + 9 * u, 4 + 16 * u], -8), t);
      },
      polvo: aire({
        n: 70,
        v: 40
      }),
      cam: orbita({
        a: [118, 160],
        d: [7.2, 6.4],
        y: [-1.9, 0.2],
        fov: 56,
        rola: [10, -4],
        m: [0, 0.2, 0]
      })
    });
  })();

  /* ============================================================
     5 · ETAPA 3: LA PRIMERA FIGURA
     ============================================================ */
  (function () {
    var E = equipo([['lejos', -9, 0.5], ['estrella', 5.1, 999]], {
      gira: 5,
      a0: -10
    });
    toma(34.61, 37.45, 'se acercan', 'cielo', {
      ci: {
        t0: 34.6,
        v: 24
      },
      figs: E.figs(),
      polvo: aire({
        n: 50
      }),
      cam: orbita({
        a: [174, 202],
        d: [6.6, 5.4],
        y: [3.0, 3.6],
        fov: 52,
        rola: [-5, 3]
      })
    });
    toma(37.45, 40.25, 'la formacion inicial', 'cielo', {
      ci: {
        t0: 34.6,
        v: 24
      },
      figs: E.figs(),
      desde: 2.84,
      polvo: aire({
        n: 44
      }),
      cam: orbita({
        a: [0, 22],
        d: [1.6, 1.2],
        y: [7.4, 5.9],
        fov: 54,
        rola: [8, -4]
      })
    });
  })();
  var GAR = [0, 1, 2, 3].map(function (n) {
    return {
      modelo: Object.assign({}, EQ[n], {
        fino: true,
        manoL: 'agarra',
        manoR: 'agarra'
      })
    };
  });
  // las manos: el agarre del brazo y el de la pierna, de cerca
  (function () {
    var E = equipo([['lejos', -9, -1.5], ['estrella', 0.55, 999]], {
      gira: 0,
      a0: 0,
      viento: 0.7
    });
    toma(40.25, 41.35, 'de los brazos', 'cielo', {
      ci: {
        t0: 34.6,
        v: 24
      },
      figs: E.figs({
        mas: GAR
      }),
      polvo: aire({
        n: 40,
        radio: 3
      }),
      cam: orbita({
        c: [0.0, 0.17, 0.92],
        m: [0, 0.15, 0],
        a: [18, 34],
        d: [1.62, 1.35],
        y: [0.85, 0.62],
        fov: 46,
        rola: [-6, 4],
        ap: 0.007
      })
    });
    var E2 = equipo([['estrella', -9, -0.9], ['dona', 0.36, 999]], {
      gira: 0,
      a0: 0,
      viento: 0.7
    });
    toma(41.35, 42.45, 'o de las piernas', 'cielo', {
      ci: {
        t0: 34.6,
        v: 24
      },
      figs: E2.figs({
        mas: GAR
      }),
      polvo: aire({
        n: 40,
        radio: 3
      }),
      cam: orbita({
        c: [0.60, 0.26, -0.32],
        m: [-0.32, 0, -0.26],
        a: [64, 46],
        d: [1.55, 1.25],
        y: [2.1, 1.7],
        fov: 46,
        rola: [5, -3],
        ap: 0.006
      })
    });
  })();
  (function () {
    var E = equipo([['lejos', -9, -1.0], ['estrella', 2.62, 999]], {
      gira: 7,
      a0: 12
    });
    toma(42.45, 46.94, 'un punto', 'cielo', {
      ci: {
        t0: 34.6,
        v: 24
      },
      figs: E.figs(),
      polvo: aire({
        n: 50
      }),
      cam: orbita({
        a: [2, 42],
        d: [4.6, 3.9],
        y: [3.6, 2.5],
        fov: 52,
        rola: [-6, 4]
      })
    });
  })();

  /* ============================================================
     6 · ETAPA 4: ROTACION Y CICLO
     ============================================================ */
  (function () {
    var t0 = 46.94,
      S4 = [['estrella', -9, 50.30 - t0], ['dona', 53.05 - t0, 54.05 - t0], ['acordeon', 55.05 - t0, 56.45 - t0], ['estrella', 57.75 - t0, 999]],
      E = equipo(S4, {
        gira: 8,
        a0: 0
      }),
      ci = {
        t0: 46.94,
        v: 22,
        sem: 2
      };
    toma(46.94, 50.02, 'la rotacion', 'cielo', {
      ci: ci,
      figs: E.figs(),
      polvo: aire({
        n: 46
      }),
      cam: orbita({
        a: [86, 120],
        d: [4.6, 4.1],
        y: [0.35, 1.5],
        fov: 50,
        rola: [6, -4]
      })
    });
    toma(50.02, 52.62, 'se sueltan', 'cielo', {
      ci: ci,
      desde: 50.02 - t0,
      figs: E.figs(),
      polvo: aire({
        n: 60,
        v: 36
      }),
      cam: orbita({
        a: [30, 66],
        d: [3.5, 4.0],
        y: [2.3, 2.9],
        fov: 58,
        rola: [-8, 5]
      })
    });
    toma(52.62, 55.42, 'segunda y tercera', 'cielo', {
      ci: ci,
      desde: 52.62 - t0,
      figs: E.figs(),
      polvo: aire({
        n: 44
      }),
      cam: orbita({
        a: [0, 14],
        d: [1.6, 1.3],
        y: [7.7, 7.3],
        fov: 54,
        rola: [4, -5]
      })
    });
    toma(55.42, 58.84, 'de vuelta a la primera', 'cielo', {
      ci: ci,
      desde: 55.42 - t0,
      figs: E.figs(),
      polvo: aire({
        n: 50
      }),
      cam: orbita({
        a: [-46, 8],
        d: [5.4, 4.2],
        y: [2.5, 1.0],
        fov: 52,
        rola: [6, -3]
      })
    });
  })();

  /* ============================================================
     7 · ETAPA 5: EL QUINTO PARACAIDISTA Y LOS JUECES
     ============================================================ */
  function camarografo(u, o) {
    return C.caja(u, Object.assign({
      fase: 7,
      viento: 0.8,
      mira: -20
    }, o));
  }
  // aparece el quinto: la camara en el casco
  toma(58.84, 61.80, 'el quinto', 'cielo', {
    ci: {
      t0: 58.8,
      v: 24,
      sem: 3
    },
    modelo: Object.assign({}, CAM, {
      fino: true
    }),
    cara: function (t) {
      return {
        boca: 'sonrisa',
        cejas: 0.4,
        parpado: C.parpado(t, 0.2)
      };
    },
    pose: function (u) {
      return camarografo(u, {
        p: [0.05 * Math.sin(u), 0.05, 0],
        rumbo: lerp(-34, 12, suave(0.2, 1.5, u)),
        rola: lerp(-22, 0, suave(0.2, 1.4, u)),
        cab: 8,
        mira: -36
      });
    },
    polvo: aire({
      n: 60,
      radio: 3.4
    }),
    cam: function (q, t) {
      var e = suave(0, 1, q);
      return {
        p: add([lerp(-1.0, 0.46, e), lerp(0.10, -0.22, e), lerp(3.1, 2.55, e)], C.mano(t, 0.03, 2)),
        m: [0.02, 0.10, lerp(0.4, 0.62, e)],
        fov: 46,
        rola: lerp(8, -2, e),
        libre: true,
        ap: 0.005
      };
    }
  });
  (function () {
    var t0 = 61.8,
      E = equipo([['estrella', -9, 2.5], ['dona', 3.6, 999]], {
        gira: 5,
        a0: 20
      }),
      quinto = function (u) {
        var s = suave(-0.2, 1.7, u);
        return camarografo(u, {
          p: [lerp(-3.4, -1.9, s), lerp(4.6, 1.35, s), lerp(-1.2, -1.9, s)],
          rumbo: 45,
          cab: lerp(-52, -10, s),
          rola: 10 * Math.sin(Math.PI * s),
          mira: lerp(-30, -2, s)
        });
      };
    // salta hacia el grupo
    toma(61.80, 63.95, 'salta al grupo', 'cielo', {
      ci: {
        t0: 58.8,
        v: 24,
        sem: 3
      },
      figs: E.figs().concat([{
        modelo: CAM,
        cara: CONC,
        pose: quinto
      }]),
      sombraR: 4,
      polvo: aire({
        n: 60,
        radio: 5.5,
        v: 36
      }),
      cam: orbita({
        a: [28, 58],
        d: [6.6, 5.6],
        y: [0.7, 1.7],
        fov: 56,
        rola: [-5, 4],
        m: [-0.7, 0.75, -0.5]
      })
    });
    // por encima del hombro del camarografo
    toma(63.95, 65.95, 'graba cada transicion', 'cielo', {
      ci: {
        t0: 58.8,
        v: 24,
        sem: 3
      },
      desde: 63.95 - t0,
      figs: E.figs().concat([{
        modelo: Object.assign({}, CAM, {
          fino: true
        }),
        cara: CONC,
        pose: quinto
      }]),
      sombraR: 4,
      polvo: aire({
        n: 50,
        radio: 5
      }),
      cam: function (q, t) {
        return {
          p: add([lerp(-1.42, -1.30, q), lerp(3.05, 2.85, q), lerp(-3.10, -2.90, q)], C.mano(t, 0.03, 3)),
          m: [lerp(-0.45, -0.25, q), 0.30, lerp(-0.45, -0.25, q)],
          fov: 60,
          rola: lerp(3, -3, q),
          foco: 3.2,
          libre: true,
          ap: 0.004
        };
      }
    });
  })();
  // lo que ve su camara
  (function () {
    var E = equipo([['dona', -9, 0.15], ['acordeon', 1.12, 999]], {
      gira: 0,
      a0: 8
    });
    toma(65.95, 67.92, 'desde el aire', 'cielo', {
      ci: {
        t0: 58.8,
        v: 24,
        sem: 3
      },
      figs: E.figs(),
      polvo: aire({
        n: 50
      }),
      cam: function (q, t) {
        var m = C.mano(t, 0.07, 6);
        return {
          p: add([0.5, lerp(4.2, 3.5, q), -2.6], m),
          m: [0.05, 0, 0.15],
          fov: lerp(56, 50, q),
          rola: 3 * Math.sin(t * 2),
          libre: true,
          ap: 0.002
        };
      }
    });
  })();
  // los jueces frente a la pantalla
  var PAN = {
      w: 2.9,
      h: 1.65,
      k: 0.235
    },
    SEQ = [['estrella', -9, 1.1], ['dona', 1.8, 2.7], ['acordeon', 3.4, 4.3], ['estrella', 5.0, 5.9], ['dona', 6.6, 99]],
    EP = equipo(SEQ, {
      gira: 6,
      viento: 0
    });
  function enPantalla(u) {
    return EP.en(u).map(function (p, i) {
      return [p.o[0], p.o[2], -Math.atan2(p.ejes.Y[0], p.ejes.Y[2]) / C.G2R, [AM, RO, AZ, VE][i], [AM, RO, AZ, VE][i]];
    });
  }
  function mesa(ob) {
    pon(ob, 'ju-mesa', function () {
      var L = [P.caja(3.5, 0.05, 0.85, 0x9A7A52, 12, [0, 0.74, 0]), P.caja(3.4, 0.62, 0.04, 0x7E6242, 0, [0, 0.42, -0.36])];
      [-1.6, 1.6].forEach(function (x) {
        L.push(P.caja(0.07, 0.72, 0.75, 0x3A3F48, 3, [x, 0.36, 0]));
      });
      [-1.05, 0, 1.05].forEach(function (x, i) {
        L.push(P.caja(0.22, 0.006, 0.30, 0xFBF8F1, 0, [x + 0.07, 0.768, 0.25]));
        for (var j = 0; j < 4; j++) L.push(P.caja(0.13 + 0.03 * (j % 2), 0.002, 0.004, 0x8E9196, 0, [x + 0.055, 0.7715, 0.14 + j * 0.022]));
      });
      return C.juntar(L);
    }, C.Mt([0, 0, -0.35], 0), {
      linea: 0.0012
    });
    [-1.05, 0, 1.05].forEach(function (x, i) {
      pon(ob, 'ju-silla' + i, function () {
        return C.juntar([P.blando([0, 0.44, 0], [0.23, 0.035, 0.22], 0.03, 0x2B2E35, 2), P.blando([0, 0.80, 0.24], [0.21, 0.22, 0.03], 0.03, 0x2B2E35, 2), P.cil(0.025, 0.025, 0.42, 0x8E959E, 3, [0, 0.22, 0], null, 12), P.cil(0.24, 0.26, 0.03, 0x3A3F48, 3, [0, 0.03, 0], null, 24)]);
      }, C.Mt([x, 0, 0.44], 0), {
        g: 'ju-silla',
        linea: 0.0012
      });
    });
  }
  var JUEZ = [[0x3F5470, 0x3A2A20], [0x5E6A4A, 0x8E8880], [0x7A3B3B, 0x17110E]].map(function (c) {
    return {
      gorra: false,
      pelo: c[1],
      largos: true,
      auris: true,
      fino: true,
      manoL: 'abierta',
      manoR: 'lapiz',
      mochila: false,
      dorsal: false,
      polainas: false,
      colores: {
        camiseta: c[0],
        pantalon: 0x33363D
      }
    };
  });
  function juez(i, o) {
    return {
      modelo: JUEZ[i],
      cara: SER,
      pose: function (u) {
        var x = (i - 1) * 1.05,
          es = (o || {}).escribe && i === 1,
          p = C.sentadoEn(u + i, {
            p: [x, 0.475, 0.44],
            rumbo: 180,
            recuesta: es ? -13 : -8,
            pies: 0.40,
            piso: 0
          }),
          mir = es ? 1 - 0.8 * suave(1.25, 1.5, u - 3.63) * (1 - suave(1.85, 2.0, u - 3.63)) : 0.25 + 0.75 * suave(0.55, 0.8, Math.sin(u * 0.8 + i * 2.2));
        p.cabeza[1] += 5 * Math.sin(u * 0.9 + i * 2) * (1 - mir) + (i - 1) * 8 * (1 - mir);
        p.cabeza[0] += lerp(-4, 20, mir);
        p.cuello[0] += 10 * mir;
        C.lleva(p, 'L', [x - 0.13, 0.795, 0.04], 1, {
          polo: [-0.9, -0.3, 0.6],
          dedos: norma([0.45, -0.10, -1]),
          pulgar: [1, 0.3, 0]
        });
        return C.escribe(p, 'R', {
          p: [x + 0.005, 0.7705, -0.115],
          X: [1, 0, 0],
          Z: [0, 0, 1],
          N: U
        }, u + i * 0.7, {
          renglon: 0.10,
          vel: es ? 1.15 : 0.9,
          filas: 4,
          polo: [0.9, -0.5, 0.35]
        });
      }
    };
  }
  function lapiz(ob, F) {
    F.forEach(function (f, i) {
      C.lapiz(ob, 'lap' + i, f, 'R');
    });
  }
  function tinta(ob, u) {
    C.tinta(ob, 'ti', {
      p: [0.005, 0.7705, -0.115],
      X: [1, 0, 0],
      Z: [0, 0, 1],
      N: U
    }, u + 0.7, {
      renglon: 0.10,
      vel: 1.15,
      filas: 4
    });
  }
  toma(67.92, 71.55, 'los jueces', 'jueces', {
    figs: [juez(0), juez(1), juez(2)],
    sombraR: 3.4,
    obj: function (ob, u, t, F) {
      mesa(ob);
      lapiz(ob, F);
      G.pantallaSalto(ob, 'pan', C.Mt([0, 1.86, -3.05], 0), enPantalla(u), PAN);
    },
    luces: function () {
      return [{
        p: [0, 1.9, -1.9],
        alcance: 4,
        color: 0x9CC8F4,
        k: 0.35
      }];
    },
    cam: [[1.05, 1.95, 2.95], [0, 1.45, -1.4], [0.25, 1.72, 2.05], [0, 1.62, -2.0], 52]
  });
  toma(71.55, 73.62, 'validan', 'jueces', {
    fondo: true,
    figs: [juez(0), juez(1, {
      escribe: true
    }), juez(2)],
    desde: 3.63,
    sombraR: 3,
    obj: function (ob, u, t, F) {
      mesa(ob);
      lapiz(ob, F);
      tinta(ob, u);
      G.pantallaSalto(ob, 'pan', C.Mt([0, 1.86, -3.05], 0), enPantalla(u), PAN);
    },
    luces: function () {
      return [{
        p: [0.3, 2.0, -1.2],
        alcance: 6,
        color: 0xDCE8F6,
        k: 1.3
      }];
    },
    cam: [[-0.75, 1.20, -1.55], [0.12, 1.10, 0.55], [-0.45, 1.28, -1.25], [0.05, 1.13, 0.55], 46]
  });
  // el puntaje final
  (function () {
    var L = [[-0.55, 0.05, 6], [0.55, 0, -6], [-1.45, -0.55, 14], [1.45, -0.6, -14]];
    toma(73.62, 75.03, 'el puntaje', 'hangar', {
      sombraR: 4,
      figs: L.map(function (q, i) {
        return {
          modelo: Object.assign({}, TIERRA[i], {
            manoL: 'puno',
            manoR: 'puno'
          }),
          lejos: i > 0,
          cara: FEL,
          pose: function (u) {
            var y = 0.16 * Math.abs(Math.sin(u * 5.4 + i * 0.7)),
              p = C.parado(u, {
                p: [q[0], y, q[1]],
                rumbo: q[2],
                ancho: 0.15,
                suelo: function () {
                  return y;
                }
              });
            return C.festeja(p, u + i * 0.3, 1, {
              vel: 8
            });
          }
        };
      }),
      obj: function (ob, u, t) {
        atril(ob, 'atril', [0, 0.25, -1.6], 0, 3, t);
      },
      polvo: function (e, u, t) {
        C.papelitos(e, u, [0, 2.6, -0.4]);
      },
      cam: [[0.5, 0.75, 3.9], [0, 1.45, -0.6], [0.2, 0.85, 3.3], [0, 1.50, -0.6], 50]
    });
  })();

  /* ============================================================
     8 · UNA VERDADERA LOCURA: LOS CUATRO PARACAIDAS
     ============================================================ */
  (function () {
    var L = [[0, 0, 0], [-6.5, 2.4, -7], [6.8, 3.6, -10], [-1.5, 6.4, -17]],
      cs = [[AM, 0x24262B, RO], [RO, 0x24262B, 0xF4F1EA], [AZ, 0x24262B, AM], [VE, 0x24262B, 0xF4F1EA]];
    toma(75.03, 78.55, 'locura', 'cielo', {
      luz: LUZ.alturaOro,
      ci: {
        v: 0,
        manto: true,
        tierra: false,
        nubes: -120,
        sem: 4
      },
      sombraR: 4,
      figs: L.map(function (q, i) {
        return {
          modelo: Object.assign({}, EQ[i], {
            fino: !i,
            manoL: 'mango',
            manoR: i ? 'mango' : 'senala'
          }),
          lejos: i > 0,
          cara: i ? BIEN : function (t) {
            return Object.assign(FEL(t), k.boca(t, {
              feliz: true,
              cejas: -0.1
            }));
          },
          pose: function (u) {
            return C.loco(C.colgado(u, {
              p: [q[0] + 0.25 * Math.sin(u * 0.8 + i), q[1] - 0.35 * u, q[2] + 1.6 * u],
              rumbo: 6 * Math.sin(u * 0.7 + i),
              fase: i,
              frena: 0.10 * Math.sin(u + i) * (i ? 1 : 0)
            }), u, i ? 0 : suave(1.0, 1.5, u), {
              lejos: 0.375
            });
          }
        };
      }),
      obj: function (ob, u, t, F) {
        F.forEach(function (f, i) {
          var M = C.Mr(C.pegado(f, 'torax', [0, 1.38, -0.05]), -4, 6 * Math.sin(u * 0.7 + i), 4 * Math.sin(u * 0.8 + i));
          G.ala(ob, 'ala' + i, M, cs[i], u + i);
          C.manijas(ob, 'mj' + i, f, M, {
            suelta: i ? null : 'R'
          });
        });
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o,
          e = 1 - suave(0.05, 0.66, q);
        return {
          p: add(add(o, [lerp(-0.55, 3.4, e), lerp(0.42, -0.5, e), lerp(2.0, 9.6, e)]), C.mano(t, 0.03, 5)),
          m: add(o, [lerp(-0.02, 0.3, e), lerp(0.62, 2.5, e), 0]),
          fov: lerp(50, 60, e),
          rola: lerp(-3, 3, e),
          libre: true,
          ap: 0.0025
        };
      }
    });
  })();

  /* ============================================================
     9 · LA PREGUNTA, EN LA PISTA
     ============================================================ */
  // el paracaidas recogido en los brazos
  function tela(ob, F, t) {
    pon(ob, 'tela', function () {
      var m = new C.Malla(),
        i,
        c = [0xFFC800, 0xFFC800, 0x24262B, 0xE03A2F, 0xF0B800];
      for (i = 0; i < 15; i++) C.bulto(m, [(azar(i * 3) - 0.5) * 0.50, (azar(i * 5) - 0.5) * 0.17, (azar(i * 7) - 0.5) * 0.18], 0.10 + 0.05 * azar(i), i * 3, C.colorL(c[i % 5]), 2, {
        d: 4,
        ru: 0.6,
        esc: 3.4,
        ey: 0.75
      });
      return m.geo();
    }, C.Me(C.pegado(F, 'torax', [0.02, 1.015, 0.235]), F.torax.X, F.torax.Y, F.torax.Z), {
      linea: 0.0013
    });
  }
  var PM = de({
    fino: true,
    casco: false,
    visera: false,
    gorra: true,
    manoL: 'relajada',
    manoR: 'relajada'
  });
  function amigos(d) {
    return [[-1.15, -2.3, 20], [1.25, -2.6, -24], [0.35, -3.4, 0]].map(function (q, i) {
      return {
        modelo: Object.assign({}, TIERRA[i + 1], {
          manoL: 'puno',
          manoR: 'puno'
        }),
        lejos: true,
        cara: BIEN,
        pose: function (u) {
          var p = C.parado(u + i, {
            p: [q[0], 0, q[1]],
            rumbo: q[2],
            ancho: 0.14,
            suelo: CERO
          });
          return i === d ? C.festeja(p, u, 1, {
            vel: 6
          }) : C.gesto(p, u + i * 2, 0.3, 'jarra', q[2], {});
        }
      };
    });
  }
  function pregunta(a, b, n, q) {
    var s = Object.assign({}, S.pista);
    toma(a, b, n, 'pista', {
      tau0: 1,
      figs: [{
        modelo: PM,
        cara: function (t) {
          return k.boca(t, q.cara ? q.cara(t) : null);
        },
        pose: function (u) {
          var T = a + u,
            v = voz(T),
            p = C.parado(T, {
              p: [0, 0, 0],
              ancho: 0.14,
              suelo: CERO
            }),
            x = suave(q.g[0], q.g[0] + 0.3, T) * (1 - suave(q.g[1], q.g[1] + 0.3, T));
          p.cabeza[1] += 5 * Math.sin(T * 1.7 + 1);
          p.cabeza[0] += 3 * Math.sin(T * 2.3) * v;
          C.enPecho(p, 'L', [0.13, 0.955, 0.36], 1, {
            polo: [1, -0.6, -0.1],
            dedos: [-1, 0.15, 0.25],
            pulgar: [0, 1, 0.1]
          });
          C.enPecho(p, 'R', [-0.13, 0.955, 0.36], 1, {
            polo: [-1, -0.6, -0.1],
            dedos: [1, 0.15, 0.25],
            pulgar: [0, 1, 0.1]
          });
          if (x > 0) C.lleva(p, 'R', [-0.27, 1.26 + 0.04 * v, 0.42], x, {
            polo: [-0.9, -0.8, -0.1],
            dedos: norma([0.05, 0.45, 1]),
            pulgar: norma([-0.9, 0.4, 0])
          });
          return p;
        }
      }].concat(amigos(q.d)),
      obj: function (ob, u, t, F) {
        tela(ob, F[0], t);
        if (t < 81.95) G.avionSalto(ob, 'av', mAv([lerp(-34, 12, (t - 78.5) / 3.5), 34, -96], 92, -8), t);
      },
      sombraR: 3.4,
      polvo: function (e, u) {
        C.brisa(e, u, [0, -1], CERO);
      },
      cam: q.cam
    });
  }
  pregunta(78.55, 81.95, 'y tu', {
    g: [79.0, 81.6],
    d: 0,
    cara: function () {
      return {
        cejas: 0.2
      };
    },
    cam: [[0.52, 1.46, 2.35], [0, 1.36, 0], [0.30, 1.48, 1.85], [0, 1.42, 0], 45]
  });
  pregunta(81.95, 83.78, 'te leo', {
    g: [82.2, 83.5],
    d: 1,
    cam: [[-0.28, 1.52, 1.62], [0, 1.50, 0], [-0.14, 1.53, 1.30], [0, 1.53, 0], 42]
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
    titulo: 'Paracaidismo en formación (cine 3D)',
    etapasDe: 5,
    etapaPre: 'ETAPA ',
    paso: 'arena',
    accion: 2.06,
    escenas: [{
      nombre: 'gancho',
      dur: 4.98,
      vo: 'Si estás loco y algún día quieres saltar de un avión con tres amigos, mira este video.'
    }, {
      nombre: 'la regla',
      dur: 8.70,
      vo: 'En esta modalidad de paracaidismo, los cuatro tienen 35 segundos para armar la mayor cantidad de figuras posibles en caída libre.'
    }, {
      nombre: 'etapa 1',
      dur: 10.55,
      vo: 'Etapa uno. Sorteo y ensayo en tierra. Antes de subir al avión, el equipo recibe las figuras sorteadas y las ensaya en tierra. Para sincronizar agarres, rutas y tiempos.'
    }, {
      nombre: 'etapa 2',
      dur: 10.38,
      vo: 'Etapa 2. Salto y cronómetro de 35 segundos. Se abre la puerta del avión, los cuatro saltan en bloque y arrancan la cuenta de treinta y cinco segundos.'
    }, {
      nombre: 'etapa 3',
      dur: 12.33,
      vo: 'Etapa 3, primera figura y agarres. Aquí construyen la formación inicial tomándose de brazos o piernas según el dibujo asignado. Si logran cerrarla limpia, suman un punto.'
    }, {
      nombre: 'etapa 4',
      dur: 11.90,
      vo: 'Etapa 4, rotación y ciclo de regreso. Se sueltan y cambian de posición en el aire para armar la segunda figura y después la tercera. Después de terminarla, regresan a la primera figura.'
    }, {
      nombre: 'etapa 5',
      dur: 16.19,
      vo: 'Etapa cinco, el quinto paracaidista. Un quinto integrante salta al grupo para grabar cada transición y cada agarre desde el aire. Al final los jueces revisan la grabación del quinto paracaidista para validar formaciones y asignar el puntaje final.'
    }, {
      nombre: 'verdad',
      dur: 3.52,
      vo: 'La verdad, esto sí es una verdadera locura.'
    }, {
      nombre: 'pregunta',
      dur: 5.23,
      vo: 'Y tú, ¿a qué amigos te llevarías para tirarte en paracaídas? Te leo en los comentarios.'
    }],
    etapas: [[13.72, 16.42, 1, 'SORTEO Y ENSAYO'], [24.28, 28.0, 2, 'SALTO Y CRONÓMETRO', 50], [34.66, 37.4, 3, 'PRIMERA FIGURA'], [46.98, 49.95, 4, 'ROTACIÓN Y CICLO'], [58.88, 61.75, 5, 'EL QUINTO', 56]],
    rotulos: [[0.05, 1.75, '¿ESTÁS *LOCO*?', 1.35], [2.0, 2.84, '¡A *SALTAR*!', 1.4], [2.92, 3.86, '*3 AMIGOS*', 1.45], [5.2, 7.5, 'PARACAIDISMO EN *FORMACIÓN*', 0.98], [9.95, 12.2, 'MÁS *FIGURAS*', 1.3], [12.36, 13.62, '*CAÍDA LIBRE*', 1.3], [16.6, 19.45, 'LAS *FIGURAS*', 1.25], [19.65, 21.4, 'ENSAYO EN *TIERRA*', 1.1], [21.5, 22.8, '*AGARRES*', 1.4], [22.9, 24.15, '*RUTAS* Y TIEMPOS', 1.15], [28.15, 29.75, 'SE ABRE LA *PUERTA*', 1.05], [29.95, 31.7, '¡SALTAN LOS *4*!', 1.35], [37.55, 40.15, 'A SU *LUGAR*', 1.25], [40.3, 41.3, 'DE LOS *BRAZOS*', 1.15], [41.4, 42.4, 'O LAS *PIERNAS*', 1.15], [45.55, 46.88, '*+1 PUNTO*', 1.5], [50.1, 52.55, 'SE *SUELTAN*', 1.3], [53.0, 54.4, '*2.ª* FIGURA', 1.35], [54.5, 55.38, '*3.ª* FIGURA', 1.35], [57.0, 58.78, 'OTRA VEZ LA *1.ª*', 1.15], [61.9, 63.9, 'SALTA CON *ELLOS*', 1.1], [68.1, 71.5, 'LOS *JUECES*', 1.25], [71.6, 73.55, '¿FIGURA *VÁLIDA*?', 1.1], [73.68, 74.98, '*PUNTAJE FINAL*', 1.15], [76.3, 78.5, 'UNA *LOCURA*', 1.3], [79.1, 81.8, '¿A *QUIÉN* LLEVARÍAS?', 1.0], [82.05, 83.7, 'TE LEO *ABAJO*', 1.2]],
    contadores: [{
      de: 0,
      a: 35,
      unidad: 'SEGUNDOS',
      cuando: 8.0,
      corre: [8.1, 9.0],
      hasta: 9.8,
      y: 1235,
      px: 150
    }, {
      de: 35,
      a: 30,
      unidad: 'SEGUNDOS',
      cuando: 32.3,
      corre: [32.4, 34.5],
      hasta: 34.55,
      y: 1235,
      px: 150
    }],
    fichas: [[17.9, 19.45, 'ESTRELLA · DONA · ACORDEÓN', 'amarillo'], [45.7, 46.88, 'FIGURA LIMPIA', 'verde'], [53.05, 54.4, 'LA DONA', 'amarillo'], [54.55, 55.38, 'EL ACORDEÓN', 'amarillo'], [57.4, 58.78, 'LA ESTRELLA', 'amarillo']],
    claves: {
      loco: 'rojo',
      saltar: 'amarillo',
      'avión': 'amarillo',
      tres: 'amarillo',
      amigos: 'verde',
      cuatro: 'amarillo',
      '35': 'rojo',
      segundos: 'rojo',
      figuras: 'amarillo',
      'caída': 'amarillo',
      libre: 'amarillo',
      sorteo: 'amarillo',
      ensayo: 'amarillo',
      tierra: 'verde',
      agarres: 'amarillo',
      rutas: 'amarillo',
      tiempos: 'amarillo',
      'cronómetro': 'rojo',
      puerta: 'amarillo',
      bloque: 'amarillo',
      brazos: 'amarillo',
      piernas: 'amarillo',
      limpia: 'verde',
      punto: 'verde',
      sueltan: 'amarillo',
      segunda: 'amarillo',
      tercera: 'amarillo',
      primera: 'amarillo',
      quinto: 'amarillo',
      grabar: 'rojo',
      jueces: 'amarillo',
      puntaje: 'verde',
      final: 'verde',
      locura: 'rojo',
      comentarios: 'amarillo'
    },
    capas: function (t, to, r) {
      if (t >= 65.95 && t < 67.92) r.push(/*#__PURE__*/React.createElement(Visor, {
        key: "visor",
        t: t,
        a: 65.95,
        b: 67.92
      }));
    },
    suena: [['viento', 0.05, 0.55], ['viento', 1.4, 0.5], ['whoosh', 1.9, 0.6], ['viento', 2.86, 0.5], ['pop', 3.62, 0.35], ['whoosh', 3.90, 0.4], ['whoosh', 4.98, 0.36], ['viento', 5.2, 0.35], ['whoosh', 7.62, 0.36], ['whoosh', 9.88, 0.36], ['pop', 10.86, 0.35], ['pop', 11.80, 0.35], ['whoosh', 12.30, 0.5], ['viento', 12.4, 0.5], ['whoosh', 13.68, 0.4], ['pop', 14.8, 0.3], ['whoosh', 16.5, 0.36], ['pop', 18.2, 0.4], ['pop', 18.7, 0.4], ['pop', 19.2, 0.4], ['whoosh', 19.55, 0.36], ['rueda', 19.7, 0.4], ['pop', 20.5, 0.3], ['whoosh', 21.45, 0.32], ['pop', 21.85, 0.35], ['whoosh', 22.85, 0.32], ['rueda', 22.95, 0.4], ['whoosh', 24.23, 0.42], ['viento', 24.3, 0.5], ['whoosh', 26.1, 0.36], ['click', 27.05, 0.5], ['whoosh', 28.05, 0.4], ['metal', 28.12, 0.35], ['viento', 28.5, 0.5], ['whoosh', 29.95, 0.7], ['viento', 30.1, 0.6], ['whoosh', 31.75, 0.4], ['click', 32.4, 0.5], ['viento', 32.5, 0.4], ['whoosh', 34.61, 0.42], ['viento', 35, 0.35], ['whoosh', 37.45, 0.36], ['pop', 39.8, 0.4], ['whoosh', 40.25, 0.36], ['pop', 40.68, 0.45], ['whoosh', 41.35, 0.36], ['pop', 41.72, 0.45], ['whoosh', 42.45, 0.36], ['pop', 45.08, 0.4], ['bien', 45.6, 0.5], ['whoosh', 46.94, 0.42], ['viento', 47.2, 0.35], ['whoosh', 50.02, 0.36], ['pop', 50.35, 0.35], ['whoosh', 52.62, 0.36], ['pop', 53.05, 0.45], ['pop', 55.05, 0.45], ['whoosh', 55.42, 0.36], ['pop', 57.75, 0.45], ['whoosh', 58.84, 0.42], ['viento', 59, 0.35], ['whoosh', 61.8, 0.5], ['whoosh', 63.95, 0.36], ['click', 65.95, 0.5], ['pop', 67.07, 0.35], ['whoosh', 67.92, 0.42], ['whoosh', 71.55, 0.36], ['pop', 72.6, 0.3], ['whoosh', 73.62, 0.36], ['bien', 73.75, 0.45], ['publico', 73.8, 0.5], ['whoosh', 75.03, 0.42], ['viento', 75.1, 0.35], ['whoosh', 78.55, 0.36], ['viento', 79, 0.15], ['whoosh', 81.95, 0.32]]
  });
})(window);
