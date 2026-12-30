/* GENERADO por compilar.js desde lanceros-3d.jsx — no editar a mano. */
/* ============================================================
   ENTRENAR COMO UN LANCERO DE COLOMBIA (diciembre de 2026) — id: lanceros-3d
   Con la voz de Victor. La escuela, el paramo, la selva, el rio y las poses estan en cine-selva.jsx.
   SIN ARMAS (ni imagen, ni sonido, ni rotulo), sin escudos ni insignias reales. Datos: cuatro fases y 10 semanas (ejercito.mil.co, El Tiempo).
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
    AL = C.LANCE.alto,
    X0 = [0, 0, 0];
  var k = C.kit('lanceros-3d', C.lancero({
      tor: true
    })),
    Z = k.Z,
    TOR = k.TOR,
    voz = k.voz;
  function de(o) {
    return Object.assign({}, TOR, o);
  }
  var CONC = function (t) {
    return {
      boca: 'seria',
      cejas: 0.7,
      parpado: C.parpado(t, 0.2)
    };
  };
  var TM = C.lancero({
      tor: true,
      moch: true
    }),
    OT = C.lancero({}),
    OM = C.lancero({
      moch: true
    });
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
        cejas: 0.9,
        parpado: Math.max(0.2, C.parpado(t, 0.5))
      };
    },
    CANSA = function (t) {
      return {
        boca: 'abierta',
        abre: 0.28 + 0.14 * Math.sin(t * 8),
        cejas: -0.3,
        parpado: 0.45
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
    FRIO = function (t) {
      return {
        boca: 'dientes',
        cejas: -0.5,
        alza: 0.4,
        parpado: 0.45
      };
    };
  function pinta(f) {
    return function (t) {
      return Object.assign({
        pintura: 0.9
      }, f.apply(null, arguments));
    };
  }
  function toma(a, b, n, s, q) {
    var L = C.LANCE[s];
    if (q.cara) q.cara = pinta(q.cara);
    if (q.figs) q.figs = q.figs.map(function (f) {
      return Object.assign({}, f, {
        cara: pinta(f.cara || SER)
      });
    });
    k.plano(a, b, n, 'tarima', Object.assign({
      sinSitio: true,
      lugar: L.lugar,
      luz: L.luz,
      sombraR: 3,
      desde: 0
    }, q, {
      obj: function (ob, u, t, F, qq) {
        L.obj(ob, t);
        if (q.obj) q.obj(ob, u, t, F, qq);
      },
      polvo: function (e, u, t, F) {
        if (q.llueve) C.lluvia(e, t, q.centro ? q.centro(u) : X0, function () {
          return 0;
        }, {
          n: 380,
          radio: 5,
          h: 5
        });
        if (q.polvo) q.polvo(e, u, t, F);
      }
    }));
  }
  function cam(p, m, p2, m2, f, o) {
    o = o || {};
    return function (q, t, u, F) {
      var e = suave(-0.08, 1.08, q),
        h = C.mano(t, o.mano == null ? 0.014 : o.mano, Math.abs(p[0] * 7 + p[2])),
        b = o.sigue ? o.sigue(u) : X0,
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
  // un grupo en marcha: L [[x, z, modelo, cara]]; el primero es Tor
  function grupo(L, o) {
    return L.map(function (q, i) {
      var A = C.actor(o.corre ? C.CORRE : C.CAMINA, {
        v: o.v,
        f: o.f,
        suelo: o.alto,
        ruta: function (s) {
          return [q[0], q[1] + s];
        },
        fase: o.igual ? 0 : i * 0.23
      });
      return {
        A: A,
        modelo: q[2],
        lejos: i > 0,
        sudor: i ? 0 : o.sudor || 0,
        cara: q[3] || (i ? SER : o.cara || SER),
        pose: function (u) {
          var p = C.locomocion(u, A);
          return o.retoca ? o.retoca(p, u, i) || p : p;
        }
      };
    });
  }
  function va(v, z, alto) {
    return function (u) {
      var a = z + v * u;
      return [0, alto ? 0.5 * (alto(0, a - 0.5) + alto(0, a + 0.5)) : 0, a];
    };
  }
  function pasos(g) {
    return function (to) {
      to.c = {
        A: g[0].A
      };
    };
  }
  function fila(mT, mO, n, d) {
    var L = [[0, 0, mT]],
      i;
    for (i = 1; i < n; i++) L.push([0.16 * (i % 2 ? 1 : -1), -i * d, mO]);
    return L;
  }
  function inclina(p, a) {
    p.pelvis[0] += a * 0.4;
    p.torax[0] += a * 0.6;
    p.cabeza[0] -= a * 0.7;
    return p;
  }

  /* 1 · EL GANCHO: colgado sobre el rio */
  var CA = [0, 6.1, -9.6],
    CB = [0, 5.7, 9.6];
  function enC(z) {
    return C.enCable(CA, CB, (z - CA[2]) / (CB[2] - CA[2]));
  }
  function cable(a, b, n, z0, v, c, q) {
    q = q || {};
    toma(a, b, n, 'rio', Object.assign({
      modelo: de({
        manoL: 'agarra',
        manoR: 'agarra'
      }),
      cara: ESF,
      sudor: 1,
      pose: function (u) {
        return C.pasamanos(u, {
          v: v,
          paso: 0.42,
          h: function (z) {
            return enC(z)[1];
          },
          z0: z0,
          cable: true
        });
      },
      sombraR: 4,
      obj: function (ob, u, t, F) {
        G.cableRio(ob, 'cab', CA, CB);
        var h = F[0].pelvis.o,
          w = enC(h[2] + 0.05);
        pon(ob, 'linV', function () {
          var m = new C.Malla();
          m.tubo([[0, 0, 0], [0, 0.5, 0], [0, 1, 0]], 0.009, C.colorL(0xFFC800), 2, 6);
          return m.geo();
        }, C.Me(add(h, [0, 0.06, 0.13]), [1, 0, 0], sub(w, add(h, [0, 0.06, 0.13])), [0, 0, 1]), {
          linea: 0.0006
        });
      },
      cam: c
    }, q));
  }
  cable(0, 2.36, 'estas loco', -2.6, 1.25, cam([2.9, 3.1, 3.4], [0, 4.55, -1.8], [2.3, 3.5, 3.9], [0, 4.75, 0.2], [58, 54], {
    r: [-6, 3]
  }));
  (function () {
    var g = grupo([[0, 0, TOR], [-1.25, -1.2, OT], [1.3, -1.4, OT], [-0.5, -2.8, OT], [0.85, -3.1, OT], [2.3, -3.4, OT]], {
      corre: true,
      v: 3.3,
      f: 1.42,
      alto: AL.escuela,
      igual: true,
      cara: ESF,
      sudor: 1
    });
    toma(2.36, 4.86, 'como un lancero', 'escuela', {
      figs: g,
      arma: pasos(g),
      paso: 'pasto',
      sombraR: 5,
      polvo: function (e, u) {
        g.slice(0, 3).forEach(function (f) {
          C.polvoPisadas(e, f.A, u, {
            granos: 1
          });
        });
      },
      cam: cam([0.9, 0.55, 3.9], [0.05, 1.10, 0], [-0.5, 0.85, 3.3], [0, 1.15, 0], [54, 52], {
        r: [4, -2],
        sigue: va(3.3, 0),
        mano: 0.03
      })
    });
  })();
  function habla(a, b, n, s, q) {
    toma(a, b, n, s, Object.assign({
      modelo: de({
        manoL: 'relajada',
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
            p: [0, 0, 0],
            rumbo: 4,
            ancho: 0.15,
            suelo: q.suelo || function () {
              return 0;
            }
          });
        return C.gesto(p, t, voz(t), q.g || 'explica', 4, {
          gira: -2
        });
      }
    }, q));
  }
  habla(4.86, 6.03, 'mira este video', 'escuela', {
    g: 'mano',
    cam: cam([0.6, 1.48, 2.5], [0, 1.46, 0], [0.35, 1.52, 2.1], [0, 1.50, 0], [44, 42], {
      r: [-2, 1]
    })
  });

  /* 2 · QUE ES UN LANCERO */
  function firme(u, x, z, i) {
    return C.parado(u + i, {
      p: [x, 0, z],
      rumbo: 0,
      ancho: 0.11,
      suelo: AL.escuela
    });
  }
  function formados(cT, sal) {
    var L = [];
    for (var j = 0; j < 3; j++) for (var i = -2; i <= 2; i++) L.push([i * 1.05, -j * 1.35]);
    L.sort(function (a, b) {
      return Math.abs(a[0]) + Math.abs(a[1]) * 9 - Math.abs(b[0]) - Math.abs(b[1]) * 9;
    });
    return L.map(function (q, i) {
      return {
        modelo: i ? OT : de({
          manoR: 'abierta',
          manoL: 'relajada'
        }),
        lejos: i > 0,
        cara: i ? SER : cT || SER,
        pose: function (u) {
          var p = firme(u, q[0], q[1], i);
          if (!i && sal != null) {
            var F = C.esqueleto(p),
              e = suave(sal, sal + 0.34, u),
              h = suave(sal + 0.16, sal + 0.62, u);
            C.lleva(p, 'R', mez([-0.27, 1.20, 0.34], C.pegado(F, 'cabeza', [-0.150, 1.755, 0.125]), h), e, {
              polo: mez([-0.5, -1, -0.3], [-1, -0.25, 0.1], h),
              dedos: norma(mez([0.15, 0.45, 1], [0.80, 0.42, -0.1], h)),
              pulgar: norma(mez([0.05, 1, -0.45], [0.3, -0.55, -0.7], h))
            });
          }
          return p;
        }
      };
    });
  }
  toma(6.03, 9.86, 'un militar', 'escuela', {
    figs: formados(SER, 1.1),
    sombraR: 5,
    cam: cam([-2.6, 1.0, 4.4], [0, 1.15, -0.6], [0.7, 1.45, 3.2], [0, 1.42, -0.1], [54, 48], {
      r: [-3, 0]
    })
  });
  (function () {
    var BN = C.senal('laBan', [['LANCEROS', 0.30, '#14110F', '', 0.36], ['COLOMBIA', 0.20, '#14110F', '', 0.70]], 0.66, 0.46, {
        fondo: '#FFC800',
        borde: '#14110F',
        y: 0,
        postes: 0
      }),
      IN = C.instructor({
        lejos: false
      }),
      IA = C.instructor({
        lejos: false,
        manoR: 'mango'
      }),
      L = [[0, -15.5, TOR], [-1.25, -14.7, IN, CONC], [1.25, -14.8, IA, CONC]],
      f,
      c;
    for (f = 0; f < 4; f++) for (c = 0; c < 4; c++) L.push([-1.5 + c * 1.0, -17.0 - f * 1.15, OT]);
    var g = grupo(L, {
      corre: true,
      v: 2.9,
      f: 1.38,
      alto: AL.escuela,
      igual: true,
      retoca: function (p, u, i) {
        var s = C.sitio([p.o[0], p.o[1] - 0.92, p.o[2]], 0),
          b = 0.05 * Math.sin(u * 1.38 * 6.2832);
        if (i === 2) return C.toma3(p, 'R', 'mango', {
          en: s.w(-0.20, 1.16, 0.36),
          eje: s.d(-0.06, 1, 0.05),
          cara: s.d(0.2, 0, 1)
        }, 1);
        if (i < 3) return p;
        ['L', 'R'].forEach(function (S) {
          var l = S === 'L' ? 1 : -1;
          C.lleva(p, S, s.w(l * 0.115, 1.27 + l * b * 0.4, 0.30 + l * b), 1, {
            polo: s.d(l * 0.9, -1, -0.2),
            dedos: s.d(-l * 0.35, 0.85, 0.35),
            pulgar: s.d(-l * 0.6, 0.2, -0.75)
          });
        });
        return p;
      }
    });
    toma(9.86, 13.98, 'escuela de lanceros', 'escuela', {
      figs: g,
      arma: pasos(g),
      paso: 'pasto',
      sombraR: 7,
      sombra: function (F) {
        var p = F[0].pelvis.o;
        return [p[0], 0, p[2], 8];
      },
      obj: function (ob, u, t, F) {
        var M = C.enMano(F[2], 'R', 'mango'),
          e = new global.THREE.Vector3().setFromMatrixPosition(M),
          o = [e.x, e.y, e.z],
          on = 0.03 * Math.sin(u * 9);
        pon(ob, 'asta', function () {
          return C.juntar([P.cil(0.012, 0.012, 1.55, 0x8A6238, 0, [0, 0.42, 0], null, 12), P.cono ? P.bola(0.022, 0xC9A23A, 3, [0, 1.21, 0]) : P.bola(0.022, 0xC9A23A, 3, [0, 1.21, 0])]);
        }, M, {
          linea: 0.0010
        });
        var y = norma([M.elements[4], M.elements[5], M.elements[6]]),
          c2 = add(add(o, mul(y, 0.72)), [0.36, 0, on]);
        C.ponSenal(ob, 'ban', BN, c2, 4 * Math.sin(u * 8));
      },
      cam: cam([3.0, 0.9, -5.4], [0, 1.75, -13], [1.9, 1.35, 1.9], [0, 1.45, -8.5], [54, 52], {
        r: [-3, 1]
      })
    });
  })();
  (function () {
    var L = [[0, 0], [-1.15, -0.5], [1.15, -0.6], [-2.3, -1.1], [2.3, -1.2]],
      K = function (u, i) {
        return 0.5 + 0.5 * Math.cos((u * 0.95 + 0.04 * i) * 6.2832);
      };
    toma(13.98, 16.98, 'exigencia fisica', 'escuela', {
      figs: L.map(function (q, i) {
        return {
          modelo: i ? OT : de({
            manoL: 'abierta',
            manoR: 'abierta'
          }),
          lejos: i > 0,
          cara: ESF,
          sudor: i ? 0 : 1,
          pose: function (u) {
            return C.flexion(u, {
              p: [q[0], AL.escuela(q[0], q[1]), q[1]],
              rumbo: 0,
              k: K(u, i)
            });
          }
        };
      }),
      sombraR: 4,
      cam: cam([1.9, 0.55, 3.0], [0, 0.30, 0.1], [1.0, 0.80, 3.1], [0, 0.34, 0.1], [50, 48], {
        r: [4, 0]
      })
    });
  })();
  function rodilla(u, o) {
    var p = C.parado(u, {
        p: o.p,
        rumbo: o.rumbo,
        ancho: 0.14,
        suelo: o.suelo
      }),
      s = C.sitio([o.p[0], 0, o.p[2]], o.rumbo),
      y0 = o.suelo(o.p[0], o.p[2]),
      y = function (w) {
        return [w[0], o.suelo(w[0], w[2]) + w[1], w[2]];
      };
    p.o = add(s.w(0, 0.545 + 0.006 * Math.sin(u * 2), -0.05), [0, y0, 0]);
    p.pelvis = [6, 0, 0];
    p.abdomen = [5, 0, 0];
    p.torax = [5, 0, 0];
    p.pieL = {
      p: y(s.w(0.13, 0.076, 0.34)),
      cab: 0,
      gira: 6,
      polo: s.d(0.12, 0.6, 1)
    };
    p.pieR = {
      p: y(s.w(-0.13, 0.115, -0.46)),
      cab: 66,
      gira: -4,
      punta: -40,
      polo: s.d(-0.1, -0.4, 1)
    };
    return p;
  }
  // el mapa (0.26 x 0.186 de medio lado): la izquierda pellizca el borde y la yema de la derecha recorre la ruta por encima, sin tocarlo
  var MK = 0.62,
    RUM = [[-0.20, 0.22], [-0.10, 0.12], [-0.02, 0.15], [0.10, 0.03], [0.20, -0.02], [0.28, -0.18]];
  function mapaM(y0) {
    var a = -10 * C.G2R,
      X = [1, 0, 0],
      Y = [0, Math.cos(a), Math.sin(a)],
      Zz = [0, -Math.sin(a), Math.cos(a)],
      o = [-0.03, y0 + 0.93, 0.50];
    return {
      o: o,
      X: X,
      Y: Y,
      Z: Zz,
      w: function (x, y, z) {
        return add(o, add(mul(X, x * MK), add(mul(Y, y), mul(Zz, z * MK))));
      }
    };
  }
  function mapa(a, b, n, q) {
    toma(a, b, n, 'trocha', Object.assign({
      sombraR: 3,
      figs: [{
        modelo: de({
          manoL: 'hoja',
          manoR: 'senala'
        }),
        sudor: 0.6,
        cara: function (t) {
          return {
            boca: 'seria',
            cejas: 0.5,
            mira: [-0.1, -0.8],
            parpado: 0.25
          };
        },
        pose: function (u) {
          var p = rodilla(u, {
              p: X0,
              rumbo: 0,
              suelo: AL.trocha
            }),
            y0 = p.o[1] - 0.545,
            m = mapaM(y0);
          p.torax[0] += 8;
          p.abdomen[0] += 4;
          p.cabeza[0] += 12;
          p.cabeza[1] -= 6;
          C.toma3(p, 'L', 'hoja', {
            en: m.w(0.42 - 0.030, 0, 0.02),
            eje: mul(m.X, -1),
            cara: m.Y
          }, 1, {
            polo: [0.8, -0.9, -0.3]
          });
          var v = clamp(u * 0.9, 0, RUM.length - 1.001),
            i = Math.floor(v),
            f = suave(0, 1, v - i),
            x = lerp(RUM[i][0], RUM[i + 1][0], f),
            z = lerp(RUM[i][1], RUM[i + 1][1], f),
            d = norma(add(add(mul(m.X, 0.42), mul(m.Y, -0.62)), mul(m.Z, 0.55)));
          C.lleva(p, 'R', add(m.w(x, 0.016, z), mul(d, -0.186)), 1, {
            polo: [-0.9, -0.5, -0.4],
            dedos: d,
            pulgar: norma(add(m.X, mul(m.Y, 0.5)))
          });
          return p;
        }
      }],
      obj: function (ob, u, t, F) {
        var m = mapaM(F[0].pelvis.o[1] - 0.545);
        G.mapa(ob, 'mp', C.Me(m.o, mul(m.X, MK), mul(m.Y, MK), mul(m.Z, MK)));
        G.brujula(ob, 'br', C.Me(m.w(0.24, 0.006, 0.20), m.X, m.Y, m.Z), 30 + 14 * Math.sin(t * 4));
      },
      cam: cam([-0.75, 1.62, 1.75], [0.02, 0.98, 0.25], [-0.40, 1.68, 1.55], [0.0, 0.98, 0.30], [46, 43], {
        r: [-3, 1]
      })
    }, q || {}));
  }
  mapa(16.98, 18.34, 'tactica', {
    cam: cam([0.75, 1.75, 1.80], [0.04, 0.90, 0.42], [0.55, 1.62, 1.72], [0.04, 0.94, 0.42], [48, 47], {
      r: [4, 0]
    })
  });
  toma(18.34, 20.10, 'psicologica', 'trocha', {
    luz: LUZ.laLluvia,
    llueve: true,
    modelo: TOR,
    sudor: 1,
    cara: FRIO,
    pose: function (u) {
      var p = C.parado(u, {
        p: X0,
        rumbo: 0,
        ancho: 0.15,
        suelo: AL.trocha
      });
      p.cabeza[0] += 6 - 8 * suave(0.7, 1.2, u);
      return inclina(p, 6);
    },
    cam: cam([0.55, 1.42, 1.95], [0, 1.52, 0], [0.30, 1.48, 1.62], [0, 1.55, 0], [42, 40], {
      r: [3, 0],
      mano: 0.018
    })
  });
  // en fila por la selva, el puño arriba: alto
  (function () {
    var g = grupo(fila(de({
      manoR: 'abierta'
    }), OT, 5, 1.55), {
      v: 1.15,
      f: 0.84,
      alto: AL.trocha,
      retoca: function (p, u, i) {
        inclina(p, 9);
        return i ? p : C.sena(p, 'avancen', suave(0.9, 1.3, u) * (1 - suave(2.4, 2.8, u)));
      }
    });
    toma(20.10, 23.36, 'terreno irregular', 'trocha', {
      figs: g,
      arma: pasos(g),
      paso: 'pasto',
      sombraR: 4,
      cam: cam([1.05, 1.25, 3.7], [0, 1.02, -0.6], [0.75, 1.35, 3.1], [0, 1.12, -0.4], [52, 50], {
        r: [-3, 1],
        sigue: va(1.15, 0, AL.trocha)
      })
    });
  })();
  (function () {
    var g = grupo(fila(TM, OM, 6, 1.6), {
      v: 1.05,
      f: 0.82,
      alto: AL.paramo,
      retoca: function (p) {
        return inclina(p, 15);
      }
    });
    toma(23.36, 25.08, 'terrenos extremos', 'paramo', {
      figs: g,
      arma: pasos(g),
      paso: 'arena',
      sombraR: 6,
      luz: Object.assign({}, LUZ.laParamo, {
        dens: 0.016
      }),
      cam: cam([5.6, 1.1, 1.6], [0, 0.7, -1.5], [5.2, 1.7, 2.6], [0, 0.9, -1.0], [56, 56], {
        r: [-4, 0],
        sigue: va(1.05, 0, AL.paramo)
      })
    });
  })();

  /* 3 · LAS ETAPAS */
  var TB = C.senal('laTab', [['4 ETAPAS', 0.26, '#FFC800', '', 0.17], ['1  ADAPTACIÓN', 0.17, '#FFFFFF', '', 0.38], ['2  TÁCTICA', 0.17, '#FFFFFF', '', 0.54], ['3  MONTAÑA', 0.17, '#FFFFFF', '', 0.70], ['4  SELVA', 0.17, '#FFFFFF', '', 0.86]], 2.1, 1.75, {
    fondo: '#2E3622',
    borde: '#FFC800',
    y: 0.85,
    poste: 0x6A4A2C
  });
  toma(25.08, 28.68, 'varias etapas', 'escuela', {
    modelo: de({
      manoR: 'senala',
      manoL: 'relajada'
    }),
    cara: function (t) {
      return k.boca(t, {
        cejas: 0.3
      });
    },
    pose: function (u) {
      var p = C.parado(u, {
          p: [-0.98, 0, 0.55],
          rumbo: 16,
          ancho: 0.14,
          suelo: AL.escuela
        }),
        e = suave(0.6, 1.0, u);
      C.lleva(p, 'L', [-0.47, lerp(1.62, 1.18, suave(1.2, 3.0, u)), 0.80], e, {
        polo: [0.4, -1, 0.1],
        dedos: [0.92, 0.1, -0.38],
        pulgar: [0.1, 0.9, 0.2]
      });
      p.cabeza[1] += 16 * e;
      return p;
    },
    obj: function (ob) {
      C.ponSenal(ob, 'tab', TB, [0.42, 0, 0], -4);
    },
    sombraR: 3.4,
    cam: cam([0.45, 1.50, 6.0], [0.10, 1.55, 0], [0.10, 1.55, 5.3], [0.10, 1.57, 0], [50, 48], {
      r: [2, 0]
    })
  });

  /* 4 · ETAPA 1: ADAPTACION */
  toma(28.68, 31.62, 'pasamanos', 'escuela', {
    figs: [{
      modelo: de({
        manoL: 'agarra',
        manoR: 'agarra'
      }),
      cara: ESF,
      sudor: 1,
      pose: function (u) {
        return C.pasamanos(u, {
          v: 0.95,
          h: 2.6,
          z0: -5.72,
          x: 4.4
        });
      }
    }, {
      modelo: C.lancero({
        mas: {
          manoL: 'agarra',
          manoR: 'agarra'
        }
      }),
      lejos: true,
      cara: ESF,
      pose: function (u) {
        return C.pasamanos(u, {
          v: 0.76,
          h: 2.6,
          z0: -7.62,
          x: 4.4,
          fase: 0.0
        });
      }
    }],
    sombraR: 5,
    cam: cam([2.1, 0.75, -1.4], [4.35, 1.75, -5.2], [2.6, 0.9, -0.75], [4.25, 1.80, -3.4], [56, 54], {
      r: [-5, 2]
    })
  });
  toma(31.62, 34.44, 'choque fisico', 'escuela', {
    figs: [{
      modelo: de({
        manoL: 'puno',
        manoR: 'puno'
      }),
      cara: ESF,
      sudor: 1,
      pose: function (u) {
        return C.arrastre(u, {
          p: [0, 0, 0],
          v: 0.62,
          alto: AL.escuela
        });
      }
    }].concat([[-1.5, -0.8], [1.55, -1.2]].map(function (q, i) {
      return {
        modelo: C.lancero({
          mas: {
            manoL: 'puno',
            manoR: 'puno'
          }
        }),
        lejos: true,
        cara: ESF,
        pose: function (u) {
          return C.arrastre(u, {
            p: [q[0], 0, q[1]],
            v: 0.55,
            fase: 0.3 + i * 0.3,
            alto: AL.escuela
          });
        }
      };
    })),
    sombraR: 4,
    obj: function (ob) {
      G.alambres(ob, 'ala', [0, 0, -3.3], 6.6, 5.2, 0.62);
    },
    polvo: function (e, u, t, F) {
      F.forEach(function (f, j) {
        for (var i = 0; i < 7; i++) {
          var c = u * 1.1 + i / 7,
            h = c - Math.floor(c),
            b = i % 2 ? f.manoL.o : f.manoR.o;
          e(b[0] + (azar(i + j) - 0.5) * 0.4, 0.05 + 0.18 * h, b[2] - 0.2, 0.08 + 0.16 * h, i, 1, 0, i, 0.62, 0.52, 0.36, 0.20 * (1 - h));
        }
      });
    },
    cam: cam([0.65, 0.34, 3.3], [0, 0.30, 0.6], [0.35, 0.42, 3.55], [0, 0.32, 1.7], [50, 48], {
      r: [3, -2]
    })
  });
  var XS = [0.0, -1.0, 1.0, -2.0, 2.0],
    kT = function (u) {
      return 0.5 - 0.5 * Math.cos(clamp((u + 0.10) / 1.42, 0, 2) * 6.2832);
    };
  toma(34.44, 37.27, 'trabajo en grupo', 'escuela', {
    figs: XS.map(function (x, i) {
      return {
        modelo: i ? C.lancero({
          mas: {
            manoL: 'abierta',
            manoR: 'abierta'
          }
        }) : de({
          manoL: 'abierta',
          manoR: 'abierta'
        }),
        lejos: i > 0,
        cara: ESF,
        sudor: i ? 0 : 1,
        pose: function (u) {
          return C.troncoAlza(u, {
            p: [x, AL.escuela(x, 0), 0],
            k: kT(u)
          }).pose;
        }
      };
    }),
    sombraR: 4,
    obj: function (ob, u) {
      var c = C.troncoAlza(u, {
        p: X0,
        k: kT(u)
      }).c;
      G.tronco(ob, 'tr', C.Mt([0, c[1], c[2]], 0), 5.4);
    },
    cam: cam([1.6, 1.95, 4.6], [0, 1.32, 0], [0.7, 1.80, 4.3], [0, 1.36, 0], [54, 52], {
      r: [-3, 1]
    })
  });

  /* 5 · ETAPA 2: TACTICA */
  mapa(37.27, 39.94, 'fundamentacion');
  (function () {
    var g = grupo(fila(de({
      manoR: 'puno'
    }), OT, 5, 1.45), {
      v: 1.2,
      f: 0.86,
      alto: AL.trocha,
      retoca: function (p, u, i) {
        inclina(p, 10);
        return i ? p : C.sena(p, 'alto', suave(1.5, 1.95, u));
      }
    });
    toma(39.94, 42.92, 'patrullaje', 'trocha', {
      figs: g,
      arma: pasos(g),
      paso: 'pasto',
      sombraR: 4,
      cam: cam([-1.25, 0.95, 3.4], [0, 1.10, -0.6], [-0.7, 1.15, 3.0], [0, 1.22, -0.4], [54, 50], {
        r: [4, -1],
        sigue: va(1.2, 0, AL.trocha)
      })
    });
  })();
  (function () {
    var MN = de({
        manoR: 'agarra'
      }),
      g = grupo(fila(MN, OT, 4, 1.25), {
        v: 0.82,
        f: 0.74,
        alto: AL.trocha,
        cara: CANSA,
        sudor: 1,
        retoca: function (p, u, i) {
          inclina(p, 13 + 3 * Math.sin(u * 2 + i));
          return i ? p : C.linternaEnMano ? C.linternaEnMano(p) : p;
        }
      });
    toma(42.92, 46.98, 'cansados', 'trocha', {
      figs: g,
      arma: pasos(g),
      paso: 'pasto',
      sombraR: 4,
      luz: LUZ.seNoche,
      luces: function (F) {
        return [{
          p: add(F[0].cabeza.o, [0.7, 0.5, 1.5]),
          alcance: 6,
          color: 0xFFE2B0,
          k: 1.7
        }, {
          p: add(F[0].cabeza.o, [-1.2, 1.0, -2.0]),
          alcance: 6,
          color: 0x8FB4FF,
          k: 1.0
        }];
      },
      obj: function (ob, u, t, F) {},
      cam: cam([0.85, 1.35, 3.0], [0, 1.22, -0.2], [0.45, 1.45, 2.4], [0, 1.34, 0], [48, 45], {
        r: [-3, 2],
        sigue: va(0.82, 0, AL.trocha),
        mano: 0.02
      })
    });
  })();

  /* 6 · ETAPA 3: ALTA MONTAÑA */
  function monte(a, b, n, v, c, q) {
    q = q || {};
    var g = grupo(fila(TM, OM, q.n || 6, 1.55), {
      v: v,
      f: 0.80,
      alto: AL.paramo,
      cara: q.cara,
      sudor: 0.5,
      retoca: function (p) {
        return inclina(p, 16);
      }
    });
    toma(a, b, n, 'paramo', Object.assign({
      figs: g,
      arma: pasos(g),
      paso: 'arena',
      sombraR: 5,
      polvo: function (e, u, t, F) {
        C.aliento(e, u, F[0], {
          f: 0.7,
          k: 1.4
        });
        for (var i = 0; i < 16; i++) {
          var x = (azar(i) * 24 + u * (0.8 + 0.6 * azar(i * 3))) % 24 - 12,
            z = v * u - 6 + 14 * azar(i * 5);
          e(x, AL.paramo(x, z) + 0.7 + 0.8 * azar(i * 7), z, 2.0, i, 1, 0, i, 0.86, 0.90, 0.92, 0.075);
        }
      },
      cam: c(v)
    }, q));
  }
  monte(46.98, 50.34, 'alta montaña', 1.0, function (v) {
    return cam([3.9, 1.7, 5.2], [0, 0.75, -1.2], [3.0, 1.6, 4.3], [0, 0.95, -0.8], [54, 52], {
      r: [-3, 0],
      sigue: va(v, 0, AL.paramo)
    });
  });
  monte(50.34, 52.20, 'el frio', 0.9, function (v) {
    return cam([0.65, 1.30, 2.5], [0, 1.34, 0.1], [0.40, 1.40, 2.1], [0, 1.42, 0.1], [44, 42], {
      r: [3, 0],
      sigue: va(v, 0, AL.paramo)
    });
  }, {
    cara: FRIO,
    n: 4
  });
  monte(52.20, 55.25, 'los paramos', 1.0, function (v) {
    return cam([-4.4, 1.9, 1.6], [0, 0.85, -0.6], [-4.0, 3.2, 3.6], [0, 0.8, -1.2], [54, 56], {
      r: [2, 0],
      sigue: va(v, 0, AL.paramo)
    });
  }, {
    cara: CANSA
  });

  /* 7 · ETAPA 4: LA SELVA */
  function moja(e, u, t, F) {
    F.slice(0, 4).forEach(function (f, i) {
      C.vadea(e, f, u + i * 0.3, 0.0, 1);
    });
  }
  function rioB(a, b, n, m, o, v, c, q) {
    q = q || {};
    var g = grupo(fila(m, o, q.n || 5, 1.55), {
      v: v,
      f: 0.70,
      alto: AL.selva,
      cara: q.cara || ESF,
      sudor: 1,
      retoca: function (p, u, i) {
        p.brazoL.abre = (p.brazoL.abre || 0) + 14;
        p.brazoR.abre = (p.brazoR.abre || 0) + 14;
        return inclina(p, 10);
      }
    });
    toma(a, b, n, 'selva', Object.assign({
      figs: g,
      arma: pasos(g),
      paso: 'agua',
      sombraR: 4,
      polvo: moja,
      centro: function (u) {
        return [0, 0, v * u];
      },
      cam: c(v)
    }, q));
  }
  function sR(v) {
    return function (u) {
      return [0, 0, v * u];
    };
  }
  rioB(55.25, 57.24, 'la selva', TM, OM, 0.8, function (v) {
    return cam([1.5, 0.30, 4.6], [0, 0.85, -0.5], [0.9, 0.55, 3.9], [0, 0.95, -0.3], [56, 52], {
      r: [4, -1],
      sigue: sR(v)
    });
  });
  (function () {
    var g = grupo(fila(TM, OM, 5, 1.5), {
      v: 0.95,
      f: 0.78,
      alto: AL.trocha,
      cara: ESF,
      sudor: 1,
      retoca: function (p) {
        return inclina(p, 13);
      }
    });
    toma(57.24, 60.92, 'barro', 'trocha', {
      figs: g,
      arma: pasos(g),
      paso: 'agua',
      sombraR: 4,
      polvo: function (e, u, t, F) {
        F.slice(0, 2).forEach(function (f, j) {
          ['L', 'R'].forEach(function (n, i) {
            var p = f['pie' + n].o,
              y = AL.trocha(p[0], p[2]);
            for (var h = 0; h < 7; h++) {
              var c = u * 1.6 + azar(h + i * 9),
                r = c - Math.floor(c),
                a = azar(h * 3 + i) * 6.28;
              e(p[0] + Math.sin(a) * 0.30 * r, y + 0.02 + (0.7 * r - 0.85 * r * r) * 0.6, p[2] + Math.cos(a) * 0.30 * r, 0.013, r * 4, 1.2, 1, h, 0.34, 0.24, 0.13, 0.95);
            }
          });
        });
      },
      cam: cam([1.0, 0.42, 3.7], [0, 0.98, -0.1], [0.8, 1.0, 3.5], [0, 1.15, -0.1], [52, 50], {
        r: [-4, 1],
        sigue: va(0.95, 0, AL.trocha)
      })
    });
  })();
  // abriendose paso a machete: dos tajos en diagonal; la rama se parte en el momento del corte y la punta cae
  (function () {
    var V = 0.62,
      TJ = [0.62, 1.52],
      RA = [{
        x: 1.30,
        y: 1.20,
        z: 1.18,
        l: 2.05,
        c: 1.41,
        s: 3
      }, {
        x: 1.30,
        y: 1.12,
        z: 1.74,
        l: 2.00,
        c: 1.41,
        s: 8
      }];
    // el tajo: 0 arriba (atras del hombro) .. 1 abajo (cruzado a la izquierda)
    var POS = [[-0.36, 1.60, 0.12], [-0.27, 1.50, 0.40], [-0.10, 1.24, 0.52], [0.06, 1.02, 0.44]],
      EJ = [[-0.18, 0.92, -0.42], [-0.20, 0.72, 0.62], [0.10, 0.10, 1.0], [0.62, -0.42, 0.66]],
      CR = [[0.20, 0.45, 0.88], [0.35, -0.60, 0.72], [0.62, -0.78, 0.0], [0.66, -0.55, -0.55]];
    function en(L, k) {
      var v = clamp(k, 0, 1) * (L.length - 1),
        i = Math.min(L.length - 2, Math.floor(v)),
        f = v - i,
        a = L[Math.max(0, i - 1)],
        b = L[i],
        c = L[i + 1],
        d = L[Math.min(L.length - 1, i + 2)];
      return [0, 1, 2].map(function (j) {
        return 0.5 * (2 * b[j] + (c[j] - a[j]) * f + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * f * f + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * f * f * f);
      });
    }
    function tajo(u) {
      var k = 0;
      TJ.forEach(function (w) {
        var x = u - w;
        if (x > -0.17 && x < 0.13) k = suave(-0.17, 0.13, x);else if (x >= 0.13) k = 1 - suave(0.20, 0.52, x);
      });
      return k;
    }
    var g = grupo(fila(de(Object.assign({}, TM, {
      manoL: 'abierta',
      manoR: 'mango'
    })), OM, 3, 1.5), {
      v: V,
      f: 0.66,
      alto: AL.trocha,
      cara: ESF,
      sudor: 1,
      retoca: function (p, u, i) {
        inclina(p, 10);
        if (i) return p;
        var k = tajo(u),
          s = C.sitio([p.o[0], p.o[1] - 0.90, p.o[2]], 0),
          e,
          c;
        p.torax[1] += lerp(-16, 20, k);
        p.cabeza[1] -= lerp(-12, 14, k);
        e = en(EJ, k);
        c = en(CR, k);
        C.toma3(p, 'R', 'mango', {
          en: s.w.apply(null, en(POS, k)),
          eje: s.d(e[0], e[1], e[2]),
          cara: s.d(c[0], c[1], c[2])
        }, 1, {
          polo: s.d(-0.9, lerp(-0.5, -0.8, k), -0.3)
        });
        C.lleva(p, 'L', s.w(0.25, 1.26 + 0.03 * Math.sin(u * 4), 0.40), 1, {
          polo: s.d(0.9, -0.9, -0.1),
          dedos: s.d(-0.25, 0.85, 0.45),
          pulgar: s.d(-0.5, 0.3, -0.8)
        });
        return p;
      }
    });
    toma(60.92, 63.16, 'vegetacion cerrada', 'trocha', {
      figs: g,
      arma: pasos(g),
      paso: 'pasto',
      sombraR: 3.4,
      obj: function (ob, u, t, F) {
        G.machete(ob, 'mch', F[0], 'R');
        [[1.05, 3.0, 1.8, 9], [1.15, 1.9, 1.6, 12], [1.10, 0.45, 1.5, 15], [-0.95, -1.5, 1.4, 18]].forEach(function (q, i) {
          pon(ob, 'hj' + i, function () {
            return C.helechos([[0, 0, q[2], q[3]]], function () {
              return 0;
            }, {
              frondas: 13
            });
          }, C.Mr([q[0], AL.trocha(q[0], q[1]) - 0.02, q[1]], 0, 0, (q[0] > 0 ? -1 : 1) * (6 * Math.sin(u * 4.4 + i) + 6)), {
            g: 'hj' + i,
            linea: 0,
            sombra: true
          });
        });
        RA.forEach(function (r, i) {
          var x = u - TJ[i],
            y = AL.trocha(0, r.z) + r.y,
            d = r.x < 0 ? 0 : 180,
            vib = x > 0 ? 9 * Math.exp(-4 * x) * Math.sin(x * 26) : 1.5 * Math.sin(u * 3 + i),
            c = Math.cos(d * C.G2R),
            pc = [r.x + c * r.c, y + 0.05, r.z];
          G.rama(ob, 'ra' + i, C.Mr([r.x, y, r.z], 0, d, vib), r.c, r.s);
          var z = Math.max(0, x),
            yy = Math.max(AL.trocha(pc[0] + c * 0.4 * z, r.z) + 0.05, pc[1] + 0.35 * z - 4.9 * z * z),
            ca = suave(0, 0.42, z);
          G.rama(ob, 'rb' + i, C.Mr([pc[0] + c * 0.45 * Math.min(z, 0.5), yy, r.z + 0.35 * Math.min(z, 0.5)], 40 * ca, d + 30 * ca, x > 0 ? -34 * ca : vib), 0.62, r.s, true);
        });
      },
      polvo: function (e, u) {
        TJ.forEach(function (w, i) {
          var x = u - w;
          if (x < 0 || x > 0.7) return;
          var r = RA[i],
            c = r.x < 0 ? 1 : -1;
          for (var h = 0; h < 26; h++) {
            var a = azar(h * 3 + i) * 6.283,
              v = 0.6 + 1.6 * azar(h * 7);
            e(r.x + c * r.c + Math.cos(a) * v * x, AL.trocha(0, r.z) + r.y + 0.05 + (0.9 * azar(h * 5) + 0.2) * x * 1.5 - 4.4 * x * x, r.z + Math.sin(a) * v * x * 0.7, 0.014, h + x * 9, 1.4, 2, h, 0.30, 0.58, 0.22, 1 - x / 0.7);
          }
        });
      },
      cam: cam([-1.55, 1.22, 2.75], [0.02, 1.10, 0.45], [-1.85, 1.36, 2.15], [0.02, 1.16, 0.50], [52, 49], {
        r: [3, -2],
        sigue: va(V, 0, AL.trocha),
        ap: 0.005
      })
    });
  })();
  rioB(63.16, 65.43, 'cargando el equipo', TM, OM, 0.72, function (v) {
    return cam([-1.9, 1.15, 3.6], [0, 0.90, -0.6], [-1.3, 1.25, 3.1], [0, 1.05, -0.3], [52, 48], {
      r: [-3, 1],
      sigue: sR(v)
    });
  }, {
    luz: LUZ.laLluvia,
    llueve: true,
    cara: CANSA
  });

  /* 8 · LAS PRUEBAS DE CONFIANZA */
  cable(65.43, 68.08, 'pruebas de confianza', -0.6, 1.10, cam([-5.4, 2.6, 2.2], [0, 4.35, 0.6], [-4.6, 3.4, 3.8], [0, 4.45, 1.7], [54, 52], {
    r: [4, -1]
  }));
  (function () {
    function Y(u) {
      return 7.1 - 1.25 * u - 0.35 * suave(0.25, 0.95, u) - 0.35 * suave(1.25, 1.95, u);
    }
    function sl(u) {
      return Math.sin(Math.PI * clamp((u - 0.2) / 0.8, 0, 1)) + Math.sin(Math.PI * clamp((u - 1.2) / 0.8, 0, 1));
    }
    toma(68.08, 70.42, 'rapel', 'escuela', {
      modelo: de({
        manoL: 'agarra',
        manoR: 'agarra'
      }),
      cara: ESF,
      sudor: 1,
      pose: function (u) {
        return C.rapel(u, {
          p: [10.5, Y(u), -13],
          sal: sl(u),
          mira: 24
        });
      },
      sombraR: 4,
      obj: function (ob, u, t, F) {
        var a = F[0].manoL.o,
          b = F[0].manoR.o,
          h = add(F[0].pelvis.o, [0, 0.08, -0.12]);
        C.lazos = C.lazos || 0;
        [[[10.5, 8.5, -12.84], a], [a, h], [h, b], [b, [b[0] - 0.1, 0.2, -12.2]]].forEach(function (q, i) {
          pon(ob, 'cu' + i, function () {
            var m = new C.Malla();
            m.tubo([[0, 0, 0], [0, 0.5, 0], [0, 1, 0]], 0.013, C.colorL(0xFFC800), 2, 7);
            return m.geo();
          }, C.Me(q[0], [1, 0, 0], sub(q[1], q[0]), [0, 0, 1]), {
            g: 'cuerR',
            linea: 0.0007
          });
        });
      },
      cam: cam([8.2, 2.6, -8.4], [10.5, 6.6, -12.4], [8.6, 1.7, -8.2], [10.5, 4.4, -12.4], [56, 54], {
        r: [-5, 1]
      })
    });
  })();
  // el salto al rio
  (function () {
    var T0 = 0.42,
      Y0 = 4.4;
    function y(u) {
      var x = Math.max(0, u - T0);
      return Math.max(-7, Y0 + 0.9 * x - 4.9 * x * x);
    }
    function z(u) {
      return 5.9 - 1.9 * Math.max(0, Math.min(1.1, u - T0));
    }
    var TG = T0 + 1.02;
    toma(70.42, 72.84, 'pruebas finales', 'rio', {
      modelo: de({
        manoL: 'puno',
        manoR: 'puno'
      }),
      cara: function (t) {
        return t < 70.42 + T0 ? SER(t) : ESF(t);
      },
      sombraR: 4,
      pose: function (u) {
        var e = suave(T0 - 0.05, T0 + 0.35, u),
          A = C.caida(u, {
            p: [0, y(u) + (u < T0 ? 0 : 0), z(u)],
            rumbo: 180
          });
        var w = 1 - suave(T0 - 0.02, T0 + 0.26, u),
          q = Y0 - 0.90 + 0.088 + Math.max(0, y(u) - Y0);
        ['pieL', 'pieR'].forEach(function (n) {
          A[n].p[1] = lerp(A[n].p[1], q, w);
          A[n].cab = lerp(A[n].cab, 0, w);
        });
        return A;
      },
      obj: function (ob) {
        pon(ob, 'plat', function () {
          var m = new C.Malla(),
            i;
          for (i = 0; i < 9; i++) m.viga([0, Y0 - 0.96, 5.55 + i * 0.27], [0, Y0 - 0.96, 5.79 + i * 0.27], 0.85, 0.045, C.tonoL(0x9A7044, 0.9 + 0.2 * azar(i)), 0, U);
          [[-0.72, 5.75], [0.72, 5.75], [-0.72, 7.8], [0.72, 7.8]].forEach(function (q) {
            m.tubo([[q[0], -1.9, q[1]], [q[0], 1.2, q[1]], [q[0], Y0 - 0.95, q[1]]], 0.09, C.colorL(0x6B4E30), 0, 12);
          });
          return m.geo();
        }, null, {
          linea: 0.0013
        });
      },
      polvo: function (e, u) {
        var x = u - TG;
        if (x > 0) {
          C.salpica(e, [0, 0.05, z(TG)], x, {
            n: 420,
            v: 6.2,
            sem: 3,
            abre: 0.75,
            bruma: 34,
            tam: 2.4,
            vida: 1.5
          });
        }
      },
      cam: cam([-3.6, 1.2, -1.6], [0, 3.4, 5.6], [-3.2, 1.0, -1.2], [0, 1.1, 4.4], [56, 52], {
        r: [4, -1]
      })
    });
  })();
  // el distintivo
  (function () {
    var OF = C.lancero({
      mas: {
        lejos: false,
        manoL: 'relajada',
        manoR: 'agarra',
        colores: Object.assign({}, OT.colores, {
          gorra: 0x5E6844
        })
      }
    });
    toma(72.84, 74.96, 'el distintivo', 'escuela', {
      luz: LUZ.laOro,
      sombraR: 4,
      figs: [{
        modelo: de({
          manoL: 'relajada',
          manoR: 'relajada'
        }),
        cara: function (t) {
          return t < 74.1 ? SER(t) : FEL(t);
        },
        pose: function (u) {
          return C.parado(u, {
            p: X0,
            rumbo: 0,
            ancho: 0.11,
            suelo: AL.escuela
          });
        }
      }, {
        modelo: OF,
        cara: SER,
        pose: function (u) {
          var p = C.parado(u + 3, {
              p: [-0.50, 0, 0.56],
              rumbo: 138,
              ancho: 0.13,
              suelo: AL.escuela
            }),
            e = 1 - suave(1.05, 1.5, u);
          return C.lleva(p, 'R', [0.045, 1.335, 0.245], e, {
            polo: [0.2, -1, 0.5],
            dedos: [0.25, 0.15, -1],
            pulgar: [0.1, 1, 0.1]
          });
        }
      }].concat([[1.1, -1.2], [-1.2, -1.5], [2.2, -1.6], [0, -2.0]].map(function (q, i) {
        return {
          modelo: OT,
          lejos: true,
          cara: SER,
          pose: function (u) {
            return firme(u, q[0], q[1], i);
          }
        };
      })),
      obj: function (ob, u, t, F) {
        var p = C.pegado(F[0], 'torax', [0.078, 1.345, 0.128]),
          T = F[0].torax;
        G.insignia(ob, 'ins', C.Me(p, T.X, T.Y, T.Z));
      },
      polvo: function (e, u) {
        var x = u - 1.15,
          i;
        if (x > 0 && x < 0.7) for (i = 0; i < 8; i++) {
          var a = i * 0.785;
          e(0.08 + Math.sin(a) * 0.16 * x, 1.35 + Math.cos(a) * 0.16 * x, 0.17, 0.020, a, 1, 9, i, 1, 0.85, 0.35, 0.8 * (1 - x / 0.7));
        }
      },
      cam: cam([1.0, 1.40, 2.45], [-0.12, 1.36, 0.15], [0.62, 1.45, 1.75], [0.02, 1.42, 0.1], [46, 42], {
        r: [2, 0]
      })
    });
  })();

  /* 9 · LA VERDAD Y LA PREGUNTA */
  toma(74.96, 78.37, 'verdadera locura', 'escuela', {
    luz: LUZ.laOro,
    sombraR: 6,
    figs: [[0, 0], [-1.05, -0.5], [1.05, -0.5], [-2.05, -1.0], [2.05, -1.0]].map(function (q, i) {
      return {
        modelo: i ? C.lancero({
          mas: {
            manoL: 'puno',
            manoR: 'puno'
          }
        }) : de({
          manoL: 'puno',
          manoR: 'senala'
        }),
        lejos: i > 0,
        sudor: i ? 0 : 0.6,
        cara: FEL,
        pose: function (u) {
          var p = C.parado(u + i, {
              p: [q[0], 0, q[1]],
              rumbo: 0,
              ancho: 0.17,
              suelo: AL.escuela
            }),
            s = C.sitio([q[0], 0, q[1]], 0),
            e = suave(1.2 + 0.06 * i, 1.65 + 0.06 * i, u),
            b = 0.05 * Math.sin(u * 7 + i);
          if (!i) return C.loco(p, u, suave(0.9, 1.4, u), {});
          return C.lleva(p, 'R', s.w(-0.30, 1.98 + b, 0.10), e, {
            polo: s.d(-1, -0.2, 0.2),
            dedos: s.d(0.05, 1, 0),
            pulgar: s.d(0.8, 0, 0.5)
          });
        }
      };
    }),
    cam: cam([-1.2, 1.0, 3.7], [0, 1.28, -0.2], [-0.35, 1.38, 2.7], [-0.02, 1.46, 0], [54, 48], {
      r: [-3, 1]
    })
  });
  habla(78.37, 82.20, 'te animas', 'escuela', {
    luz: LUZ.laOro,
    g: 'explica',
    cej: {
      cejas: 0.15
    },
    cam: cam([-0.55, 1.40, 2.95], [0, 1.38, 0], [-0.30, 1.48, 2.3], [0, 1.46, 0], [48, 44], {
      r: [-2, 1]
    })
  });
  habla(82.20, 83.19, 'te leo', 'escuela', {
    luz: LUZ.laOro,
    g: 'mano',
    cej: {
      cejas: 0.05,
      feliz: true
    },
    cam: cam([0.42, 1.54, 2.0], [0, 1.50, 0], [0.30, 1.56, 1.8], [0, 1.52, 0], [44, 42], {
      r: [1, 0]
    })
  });
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Entrenar como un lancero de Colombia (cine 3D)',
    etapasDe: 4,
    etapaPre: 'ETAPA ',
    paso: 'pasto',
    accion: 1.98,
    escenas: [{
      nombre: 'gancho',
      dur: 6.03,
      vo: 'Si estás loco y algún día quieres entrenar como un lancero del Ejército de Colombia, mira este video.'
    }, {
      nombre: 'que es',
      dur: 19.05,
      vo: 'Un lancero en Colombia es un militar del Ejército Nacional que ha aprobado el curso de Lancero en la Escuela de Lanceros. Un entrenamiento de alta exigencia física, táctica y psicológica enfocado en combate irregular contra la guerrilla y operaciones en terrenos extremos.'
    }, {
      nombre: 'etapas',
      dur: 3.60,
      vo: 'Para ser un lancero, primero debes pasar por varias etapas.'
    }, {
      nombre: 'etapa 1',
      dur: 8.59,
      vo: 'Etapa 1. Adaptación. Te acostumbras al ritmo de la Escuela de Lanceros, al choque físico y al trabajo en grupo tras pasar la selección.'
    }, {
      nombre: 'etapa 2',
      dur: 9.71,
      vo: 'Etapa 2, fundamentación táctica. Aquí coordinas el patrullaje y movimientos con tus compañeros cuando todos ya están cansados y fatigados.'
    }, {
      nombre: 'etapa 3',
      dur: 8.27,
      vo: 'Etapa tres. Alta montaña. Avanzas cuesta arriba con tu equipo con el frío y la altura de los páramos de Colombia.'
    }, {
      nombre: 'etapa 4',
      dur: 10.18,
      vo: 'Etapa 4. La selva. Aquí cambias la pendiente de la montaña por barro, vegetación cerrada y humedad, cargando siempre con el mismo equipo militar.'
    }, {
      nombre: 'confianza',
      dur: 9.53,
      vo: 'Y por último vienen las pruebas de confianza, cerrando el recorrido de 10 semanas, enfrentando las pruebas finales antes del distintivo y el reconocimiento.'
    }, {
      nombre: 'verdad',
      dur: 3.41,
      vo: 'La verdad, esto es una verdadera locura.'
    }, {
      nombre: 'pregunta',
      dur: 4.82,
      vo: 'Y tú, ¿te animas a entrenar como un lancero en Colombia? Te leo en los comentarios.'
    }],
    etapas: [[28.73, 31.54, 1, 'ADAPTACIÓN', 70], [37.32, 39.86, 2, 'TÁCTICA', 78], [47.03, 50.26, 3, 'MONTAÑA', 76], [55.30, 57.16, 4, 'LA SELVA', 76]],
    rotulos: [[0.05, 2.28, '¿ESTÁS *LOCO*?', 1.3], [2.44, 4.78, 'COMO UN *LANCERO*', 1.05], [6.11, 9.78, '¿QUÉ ES UN *LANCERO*?', 0.95], [9.94, 13.90, 'LA *ESCUELA*', 1.15], [14.06, 16.90, 'EXIGENCIA *FÍSICA*', 1.0], [17.06, 18.26, 'EXIGENCIA *TÁCTICA*', 0.95], [18.42, 20.02, 'Y *PSICOLÓGICA*', 1.05], [20.18, 23.28, 'TERRENO *IRREGULAR*', 0.95], [23.44, 25.0, 'TERRENOS *EXTREMOS*', 0.95], [31.70, 34.36, 'CHOQUE *FÍSICO*', 1.1], [34.52, 37.19, 'EN *GRUPO*', 1.25], [40.02, 42.84, '*PATRULLAJE*', 1.2], [43.0, 46.90, 'TODOS *CANSADOS*', 1.05], [50.42, 52.12, '*FRÍO* Y ALTURA', 1.1], [52.28, 55.17, 'LOS *PÁRAMOS*', 1.15], [57.32, 60.84, 'PURO *BARRO*', 1.2], [61.0, 63.08, 'VEGETACIÓN *CERRADA*', 0.9], [63.24, 65.35, 'CON TODO EL *EQUIPO*', 0.95], [65.51, 68.0, 'PRUEBAS DE *CONFIANZA*', 0.88], [70.50, 72.76, 'PRUEBAS *FINALES*', 1.0], [72.92, 74.88, 'EL *DISTINTIVO*', 1.1], [75.04, 78.29, 'UNA VERDADERA *LOCURA*', 0.88], [78.45, 82.12, '¿TE *ANIMAS*?', 1.3]],
    claves: {
      loco: 'rojo',
      lancero: 'amarillo',
      lanceros: 'amarillo',
      colombia: 'amarillo',
      'ejército': 'verde',
      militar: 'verde',
      'física': 'rojo',
      'táctica': 'amarillo',
      'psicológica': 'rojo',
      extremos: 'rojo',
      etapas: 'amarillo',
      'adaptación': 'amarillo',
      choque: 'rojo',
      grupo: 'verde',
      'selección': 'amarillo',
      patrullaje: 'amarillo',
      cansados: 'rojo',
      fatigados: 'rojo',
      'montaña': 'amarillo',
      arriba: 'rojo',
      'frío': 'rojo',
      altura: 'rojo',
      'páramos': 'verde',
      selva: 'verde',
      barro: 'rojo',
      'vegetación': 'verde',
      humedad: 'rojo',
      equipo: 'amarillo',
      confianza: 'amarillo',
      semanas: 'amarillo',
      finales: 'rojo',
      distintivo: 'amarillo',
      reconocimiento: 'verde',
      locura: 'rojo',
      animas: 'amarillo',
      comentarios: 'amarillo'
    },
    contadores: [{
      de: 1,
      a: 10,
      unidad: ' SEMANAS',
      dec: 0,
      cuando: 68.2,
      corre: [68.3, 69.8],
      hasta: 70.34,
      y: 1240,
      px: 150
    }],
    suena: [['viento', 0.05, 0.4], ['whoosh', 0.03, 0.4], ['whoosh', 2.32, 0.38], ['whoosh', 4.82, 0.32], ['pop', 4.95, 0.3], ['whoosh', 5.99, 0.34], ['pasto', 7.2, 0.3], ['whoosh', 9.82, 0.34], ['whoosh', 13.94, 0.34], ['jadeo', 14.6, 0.3], ['whoosh', 16.94, 0.32], ['whoosh', 18.30, 0.32], ['agua', 18.5, 0.4], ['whoosh', 20.06, 0.32], ['whoosh', 23.32, 0.34], ['viento', 23.4, 0.45], ['whoosh', 25.04, 0.34], ['madera', 25.8, 0.3], ['whoosh', 28.64, 0.36], ['metal', 29.1, 0.2], ['metal', 29.95, 0.2], ['metal', 30.8, 0.2], ['whoosh', 31.58, 0.34], ['arena', 32.0, 0.35], ['arena', 33.4, 0.35], ['whoosh', 34.40, 0.34], ['jadeo', 35.0, 0.35], ['madera', 35.9, 0.3], ['whoosh', 37.23, 0.36], ['whoosh', 39.90, 0.32], ['whoosh', 42.88, 0.34], ['jadeo', 43.4, 0.3], ['jadeo', 45.4, 0.3], ['whoosh', 46.94, 0.36], ['viento', 47.0, 0.6], ['whoosh', 50.30, 0.3], ['viento', 50.4, 0.6], ['jadeo', 50.9, 0.3], ['whoosh', 52.16, 0.32], ['viento', 52.3, 0.55], ['whoosh', 55.21, 0.36], ['agua', 55.4, 0.4], ['whoosh', 57.20, 0.32], ['whoosh', 60.88, 0.32], ['pasto', 61.0, 0.5], ['pasto', 62.1, 0.5], ['whoosh', 63.12, 0.32], ['agua', 63.2, 0.5], ['whoosh', 65.39, 0.38], ['viento', 65.5, 0.4], ['whoosh', 68.04, 0.34], ['golpe', 69.05, 0.3], ['golpe', 70.0, 0.3], ['whoosh', 70.38, 0.36], ['whoosh', 70.9, 0.4], ['ola', 71.86, 0.75], ['whoosh', 72.80, 0.32], ['ding', 74.0, 0.4], ['whoosh', 74.92, 0.36], ['bien', 76.2, 0.4], ['whoosh', 78.33, 0.34], ['pop', 82.24, 0.3]]
  });
})(window);
