/* GENERADO por compilar.js desde marathon-sables.jsx — no editar a mano. */
/* ============================================================
   MARATHON DES SABLES (diciembre de 2026) — id: marathon-sables-3d
   Primer video del motor de cine (cine-tor, cine3d, cine-luz, cine-mundo): la version propia de una
   referencia que trajo el autor ("mejorar la fluidez, la animacion, el realismo, el enganche"), con su voz.
   40 tomas; cada una arma su lugar, su luz y su camara. Todo sale de T (segundos del video).
   Datos: 250 km en 6 etapas con autosuficiencia de comida; el agua se entrega en los controles; las distancias
   cambian segun la edicion (marathondessables.com, reglamento Legendary 2026).
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
    ve = K.vec,
    clamp = C.clamp,
    lerp = C.lerp,
    suave = C.suave,
    curva = C.curva,
    azar = C.azar,
    LUZ = C.LUZ,
    COL = K.COL;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    norma = ve.norma,
    mez = ve.mez;
  var ID = 'marathon-sables-3d';

  /* ---------------- ayudas de camara y de tiempo ---------------- */
  // la camara en mano: un temblor chico y suave, distinto en cada toma
  function mano(t, k, s) {
    s = s || 0;
    return [k * (Math.sin(t * 2.1 + s) * 0.6 + Math.sin(t * 5.3 + s * 2) * 0.28 + Math.sin(t * 9.7 + s) * 0.1), k * (Math.sin(t * 2.7 + 1 + s) * 0.5 + Math.sin(t * 6.1 + s) * 0.3 + Math.sin(t * 11.3) * 0.1), k * (Math.sin(t * 1.7 + 2 + s) * 0.6 + Math.sin(t * 4.9) * 0.2)];
  }
  // [ [segundo del video, segundo de la accion], ... ]: camara lenta y rapida sin saltos
  function ritmo(P) {
    return function (t) {
      return curva(P, t);
    };
  }
  function arribaDe(alto, p, m) {
    var y = alto(p[0], p[2]) + (m == null ? 0.25 : m);
    return p[1] < y ? [p[0], y, p[2]] : p;
  }
  // cuanto abre la boca: la voz casi siempre va llena, asi que se le suma el vaiven de las silabas
  var labios = function (T) {
    var v = voz(T);
    return Math.pow(v, 1.4) * (0.70 + 0.30 * Math.sin(T * 33) * Math.sin(T * 12.3 + 1));
  };
  var voz = function (T) {
    return global.PS && global.VOCES && global.VOCES[ID] ? global.PS.volumen(global.VOCES[ID], T) : 0;
  };

  /* ---------------- los corredores ---------------- */
  var TOR = {
    gorra: true,
    manoL: 'puno',
    manoR: 'puno'
  };
  var OTROS = [{
    lejos: true,
    colores: {
      camiseta: 0x14905F,
      gorra: 0xF4F1EA,
      mochila: 0x7A2B22,
      tapa: 0x9C3A2E,
      bolsillo: 0x9C3A2E,
      rollo: 0xFFC800,
      polaina: 0x14110F,
      short: 0x2B2827
    }
  }, {
    lejos: true,
    colores: {
      camiseta: 0xF4F1EA,
      gorra: 0x2B3550,
      mochila: 0x1E5A48,
      tapa: 0x2A6E59,
      bolsillo: 0x2A6E59,
      rollo: 0x3A3533,
      polaina: 0xFFC800,
      short: 0x3A3F55
    }
  }, {
    lejos: true,
    colores: {
      camiseta: 0xD9362B,
      gorra: 0x2B2827,
      mochila: 0x3A3F55,
      tapa: 0x4A5070,
      bolsillo: 0x4A5070,
      rollo: 0x14905F,
      polaina: 0xF4F1EA,
      short: 0x2B2827
    }
  }, {
    lejos: true,
    colores: {
      camiseta: 0x3F7FA8,
      gorra: 0xFFC800,
      mochila: 0x5A4634,
      tapa: 0x6E573F,
      bolsillo: 0x6E573F,
      rollo: 0xD9362B,
      polaina: 0x3F7FA8,
      short: 0x2B2827
    }
  }, {
    lejos: true,
    colores: {
      camiseta: 0xE07A2B,
      gorra: 0x14905F,
      mochila: 0x2B2827,
      tapa: 0x3A3533,
      bolsillo: 0x3A3533,
      rollo: 0xF4F1EA,
      polaina: 0x2B3550,
      short: 0x4A4442
    }
  }];
  // o: { base, alto, ruta | x, z, rumbo, t0, t1, modelo, viento, retoca(p, t), + lo de actor }
  function corredor(o) {
    var A = C.actor(o.base || C.CORRE, Object.assign({
        suelo: o.alto
      }, o)),
      V = C.vestir(function (t) {
        var p = C.locomocion(t, A);
        return o.retoca ? o.retoca(p, t) : p;
      }, o.t0, o.t1, {
        viento: o.viento || [0.6, 0, 0.2],
        nuca: o.nuca !== false,
        color: o.modelo && o.modelo.colores && o.modelo.colores.gorra || COL.rojo
      });
    return {
      A: A,
      V: V,
      modelo: o.modelo || TOR,
      F: V.F,
      en: function (t, ac, ob, cara, mas) {
        var F = V.F(t);
        ac.push(Object.assign({
          modelo: o.modelo || TOR,
          F: F,
          cara: cara || {},
          caraId: o.caraId,
          sudor: o.sudor || 0
        }, mas || {}));
        V.objetos(t, F).forEach(function (q) {
          ob.push(q);
        });
        return F;
      }
    };
  }
  function huellas(cs, t, atras) {
    var r = [];
    cs.forEach(function (c) {
      C.pisadas(c.A, t - (atras || 14), t).forEach(function (q) {
        r.push({
          p: q.p,
          rumbo: q.rumbo,
          lado: q.lado,
          k: suave(0, 0.09, t - q.t)
        });
      });
    });
    return r;
  }
  // huellas viejas, de los que pasaron antes: x0(z) el camino
  function pisado(n, ruta, s0, s1, ancho, sem) {
    var r = [];
    for (var i = 0; i < n; i++) {
      var s = lerp(s0, s1, azar(sem + i * 1.37)),
        p = ruta(s),
        q = ruta(s + 0.2),
        a = Math.atan2(q[0] - p[0], q[1] - p[1]),
        l = (azar(sem + i * 2.9) + azar(sem + i * 4.3) - 1) * ancho;
      r.push({
        p: [p[0] + Math.cos(a) * l, 0, p[1] - Math.sin(a) * l],
        rumbo: a / C.G2R + (azar(sem + i) - 0.5) * 24,
        lado: i % 2 ? 1 : -1,
        k: 0.35 + 0.4 * azar(sem + i * 5.1)
      });
    }
    return r;
  }
  function sobre(alto, H) {
    H.forEach(function (h) {
      if (!h.p[1]) h.p[1] = alto(h.p[0], h.p[2]);
    });
    return H;
  }
  var TOMAS = [];
  // BAJA: cuanto se corre la foto hacia abajo en cada toma (pixeles), para que la cabeza no quede detras del rotulo
  var BAJA = {
    filo: 90,
    corriendo: 120,
    caminando: 40,
    escalones: 190,
    agua: 60,
    huellas: 200,
    esfuerzo: 90,
    carga: 70,
    'cada cosa': 100,
    comentarios: 70
  };
  function toma(de, a, o) {
    var es = o.estado,
      ba = BAJA[o.nombre] || 0;
    TOMAS.push(Object.assign({
      de: de,
      a: a,
      nombre: o.nombre
    }, o, {
      estado: function (t, to) {
        var E = es(t, to);
        if (E.cam.baja == null) E.cam.baja = ba;
        return E;
      }
    }));
  }

  /* ============================================================
     EL GANCHO
     ============================================================ */
  // 1 — la zapatilla cae al lado del lente, la arena salta a la camara y Tor pasa por encima
  toma(0, 1.2, {
    nombre: 'pisoton',
    luz: Object.assign({}, LUZ.dorada, {
      sol: [0.42, 0.3, -0.86],
      solK: 2.5
    }),
    n: 2.5,
    lugar: {
      alto: function (x, z) {
        return C.manchas(x, z, 7, 0.10, 3) + C.dunas(x + 40, z + 210, {
          L: 60,
          H: 9,
          a: 200,
          sem: 4
        }) * suave(8, 45, -z);
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-7, 3],
      ancho: [-4, 4],
      paso: 0.09,
      vuela: 0.25,
      ondas: 1.15
    },
    prepara: function (to) {
      var al = to.lugar.alto;
      to.c = corredor({
        alto: al,
        v: 4.3,
        f: 1.5,
        d: 0.32,
        t0: -0.6,
        t1: 2,
        modelo: {
          gorra: true,
          fino: true
        },
        viento: [0.4, 0, -0.6],
        x: -0.02
      });
      var p = C.pisadas(to.c.A, 0, 2)[1];
      to.p = p;
      to.tau = ritmo([[-0.1, p.t - 0.105], [0, p.t - 0.088], [0.16, p.t - 0.034], [0.27, p.t + 0.006], [0.55, p.t + 0.07], [0.8, p.t + 0.15], [1.2, p.t + 0.27]]);
      to.viejas = sobre(al, pisado(26, function (s) {
        return [0.5, s];
      }, -7, 2, 1.3, 5));
    },
    estado: function (t, to) {
      var u = to.tau(t),
        ac = [],
        ob = [],
        F = to.c.en(u, ac, ob, {
          boca: 'dientes',
          cejas: 0.7,
          mira: [0, -0.6]
        }),
        p = to.p.p,
        te = u - to.p.t,
        g = 0.03 * Math.exp(-Math.max(0, te) * 14) * (te > 0 ? 1 : 0),
        m = mano(t, 0.008),
        s = Math.sin(te * 110) * g,
        q = suave(0.3, 1.2, t);
      var ojo = [p[0] + 0.27 + m[0], to.lugar.alto(p[0] + 0.27, p[2] + 0.62) + 0.06 + s * 0.4 + 0.03 * q, p[2] + 0.62],
        mira = [p[0] + lerp(-0.02, 0.0, q), ojo[1] + lerp(0.33, 0.6, q) + s, p[2] - 0.06];
      return {
        cam: {
          p: ojo,
          m: mira,
          fov: 84,
          baja: lerp(215, 0, suave(0.02, 0.36, t)),
          foco: 0.62,
          ap: 0.003,
          rola: lerp(-7, -3, q) + s * 70,
          cerca: 0.03
        },
        actores: ac,
        objetos: ob,
        tiempo: u,
        sombra: [p[0], p[1] + 0.7, p[2], 2.3],
        huellas: huellas([to.c], u).concat(to.viejas),
        areaHuellas: [p[0], p[2] - 1, 6],
        hunde: 1,
        polvo: function (e) {
          C.estallido(e, [p[0], p[1], p[2] + 0.05], te, {
            n: 900,
            nubes: 26,
            v: 2.7,
            sem: 3,
            dir: [0.16, 0.15, 0.42],
            tam: 0.55,
            vida: 0.9,
            abre: 0.95
          });
          C.polvoPisadas(e, to.c.A, u, {
            k: 0.8
          });
          C.brisa(e, u, [0, -4], to.lugar.alto, {
            n: 24,
            radio: 7,
            alfa: 0.05
          });
        },
        revelado: {
          bri: 0.42
        }
      };
    }
  });
  // 2 — de costado, a toda velocidad por el filo de la duna
  var filo = function (z) {
    return 2.4 * Math.sin(z / 19) + 0.9 * Math.sin(z / 8.3 + 1);
  };
  toma(1.2, 2.4, {
    nombre: 'filo',
    luz: Object.assign({}, LUZ.dorada, {
      sol: [-0.62, 0.3, -0.72]
    }),
    lugar: {
      alto: function (x, z) {
        return C.cresta(x, z, {
          x0: filo,
          H: 9,
          suave: 17,
          duro: 13
        }) + C.dunas(x, z, {
          L: 75,
          H: 13,
          a: 20,
          sem: 2
        }) * suave(16, 60, Math.abs(x - filo(z))) - 9 * 0 + C.manchas(x, z, 5, 0.05, 1);
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-10, 26],
      ancho: [-9, 9],
      paso: 0.16,
      vuela: 0.5
    },
    prepara: function (to) {
      var al = to.lugar.alto;
      to.c = corredor({
        alto: al,
        v: 4.4,
        f: 1.5,
        d: 0.32,
        t0: 0,
        t1: 3,
        ruta: function (s) {
          return [filo(s - 2) - 0.12, s - 2];
        },
        viento: [1.2, 0, 0.3]
      });
    },
    estado: function (t, to) {
      var u = t - to.de + 0.9,
        ac = [],
        ob = [],
        F = to.c.en(u, ac, ob, {
          boca: 'dientes',
          cejas: 0.6
        }),
        g = F.pelvis.o,
        q = suave(0, 1, (t - to.de) / 1.1),
        m = mano(t, 0.03, 2),
        ojo = arribaDe(to.lugar.alto, [g[0] + 4.3 + m[0], g[1] - 0.35 + m[1], g[2] + 1.9 - 1.6 * q], 0.2);
      return {
        cam: {
          p: ojo,
          m: [g[0], g[1] + 0.02 + m[1] * 0.4, g[2] + 0.25],
          fov: 34,
          rola: -2
        },
        actores: ac,
        objetos: ob,
        tiempo: u,
        sombra: [g[0], g[1], g[2], 2.3],
        huellas: huellas([to.c], u),
        areaHuellas: [g[0], g[2], 12],
        polvo: function (e) {
          C.polvoPisadas(e, to.c.A, u, {
            k: 1.25,
            viento: [1.6, 0, 0.3],
            vida: 1.2
          });
          C.brisa(e, u, [g[0], g[2]], to.lugar.alto, {
            n: 34,
            radio: 9,
            alfa: 0.12,
            dir: [0.98, 0.2],
            vel: 4
          });
        }
      };
    }
  });
  // 3 — desde el aire: Tor chiquito en un mar de dunas, con la sombra larga
  var filo3 = function (z) {
    return 13 * Math.sin(z / 55 + 0.4) + 4 * Math.sin(z / 21);
  };
  var ERG = function (x, z) {
    return C.cresta(x, z, {
      x0: filo3,
      H: 21,
      suave: 38,
      duro: 25,
      lado: 1
    }) + C.dunas(x, z, {
      L: 105,
      H: 24,
      a: 12,
      sem: 6
    }) * suave(22, 75, Math.abs(x - filo3(z))) + C.dunas(x, z, {
      L: 34,
      H: 1.5,
      a: 30,
      sem: 9
    }) * suave(4, 14, Math.abs(x - filo3(z)));
  };
  toma(2.4, 3.7, {
    nombre: 'erg',
    luz: Object.assign({}, LUZ.dorada, {
      sol: [-0.86, 0.27, 0.42],
      dens: 0.0034
    }),
    lugar: {
      alto: ERG,
      centro: [0, 20],
      rumbo: 0,
      largo: [-45, 75],
      ancho: [-50, 50],
      paso: 0.75,
      lejos: 1500,
      vuela: 0.7,
      ondas: 0.9
    },
    prepara: function (to) {
      to.c = corredor({
        alto: ERG,
        v: 3.6,
        f: 1.45,
        d: 0.34,
        t0: 0,
        t1: 3,
        ruta: function (s) {
          return [filo3(s + 12), s + 12];
        },
        viento: [1.2, 0, 0.3]
      });
    },
    estado: function (t, to) {
      var u = t - to.de + 0.8,
        ac = [],
        ob = [],
        F = to.c.en(u, ac, ob, {}, {
          linea: 0.0011
        }),
        g = F.pelvis.o,
        q = (t - to.de) / 1.3,
        a = lerp(-2.35, -2.02, q),
        r = lerp(15.5, 23, q),
        ojo = [g[0] + Math.sin(a) * r * -1, g[1] + lerp(8.5, 13.5, q), g[2] + Math.cos(a) * r];
      return {
        cam: {
          p: arribaDe(ERG, ojo, 2),
          m: [g[0] - 0.6, g[1] + 0.9 + q * 2.6, g[2] + 2.5],
          fov: 47,
          rola: lerp(-4, 1, q)
        },
        actores: ac,
        objetos: ob,
        tiempo: u,
        sombra: [g[0], g[1], g[2], 4.5],
        huellas: huellas([to.c], u, 40),
        areaHuellas: [g[0], g[2] - 9, 26],
        polvo: function (e) {
          C.polvoPisadas(e, to.c.A, u, {
            k: 1.6,
            viento: [2, 0, 0.3],
            vida: 1.6
          });
          for (var i = 0; i < 46; i++) {
            var z = g[2] - 24 + i * 1.7,
              uu = (u * 0.75 + azar(i)) % 1;
            e(filo3(z) + 0.3 + uu * 5.5, ERG(filo3(z), z) + 0.1 + 0.35 * uu, z + uu * 1.2, 0.55 + 1.5 * uu, 0, 2.2, 0, i * 0.7, 0.86, 0.56, 0.31, 0.13 * Math.sin(Math.PI * uu));
          }
        }
      };
    }
  });
  // 4 — de frente: "mira este video", señala a la camara
  toma(3.7, 4.72, {
    nombre: 'mira',
    luz: LUZ.dorada,
    lugar: {
      alto: function (x, z) {
        return C.manchas(x, z, 9, 0.16, 8) + C.dunas(x + 20, z + 60, {
          L: 70,
          H: 12,
          a: 160,
          sem: 3
        }) * suave(10, 46, Math.hypot(x, z));
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-8, 8],
      ancho: [-5, 5],
      paso: 0.16
    },
    prepara: function (to) {
      to.c = corredor({
        alto: to.lugar.alto,
        v: 2.7,
        f: 1.38,
        d: 0.38,
        z: -3,
        t0: 0,
        t1: 2.5,
        modelo: {
          gorra: true,
          fino: true,
          manoL: 'puno',
          manoR: 'senala'
        },
        retoca: function (p, t) {
          var k = suave(0.95, 1.22, t);
          if (k <= 0) return p;
          var F = C.esqueleto(p),
            h = F.brazoR.o,
            m = [h[0] + 0.05, h[1] + 0.02 + 0.012 * Math.sin(t * 17), h[2] + 0.5];
          var b = p.brazoR,
            F2 = F.manoR.o,
            w = mez(F2, m, k + 0.12 * Math.sin(k * Math.PI));
          p.brazoR = {
            p: w,
            polo: mez(norma(sub(F.codoR.o, mez(F.brazoR.o, F.manoR.o, 0.5))), [-0.75, -0.65, -0.1], k),
            dedos: norma(mez(mul(F.manoR.Y, -1), [0.1, 0.03, 1], k)),
            pulgar: norma(mez(F.manoR.Z, [0.5, 0.85, 0], k))
          };
          return p;
        }
      });
    },
    estado: function (t, to) {
      var u = t - to.de + 0.85,
        ac = [],
        ob = [],
        F = to.c.en(u, ac, ob, {
          boca: 'sonrisa',
          feliz: true,
          abre: labios(t) * 1.05,
          cejas: 0.25,
          alza: 0.5 * suave(3.95, 4.15, t),
          parpado: C.parpado(t, 0.2)
        }),
        A = to.c.A,
        s = A.v * u - 3,
        q = (t - to.de) / 1.02,
        m = mano(t, 0.02, 4),
        y = to.lugar.alto(0, s) + 1.32;
      return {
        cam: {
          p: [0.42 + m[0], y + 0.1 + m[1], s + lerp(2.55, 2.0, suave(0, 1, q))],
          m: [-0.03, y + 0.02, s],
          fov: 40,
          foco: 2.0,
          ap: 0.012
        },
        actores: ac,
        objetos: ob,
        tiempo: u,
        sombra: [0, y - 0.4, s, 2.2],
        huellas: huellas([to.c], u),
        areaHuellas: [0, s, 10],
        polvo: function (e) {
          C.polvoPisadas(e, A, u);
          C.brisa(e, u, [0, s - 5], to.lugar.alto, {
            n: 26,
            radio: 8
          });
        }
      };
    }
  });

  /* ---------------- la toma tipica: un corredor (o varios), su pista y su camara ----------------
     o: { luz, lugar, corr: { base, v, ... }, desde (segundo de la accion al empezar), tau(t) , cara(t, u), otros: [corr], cam(g, q, t, F, to, u) -> cam,
          pol: opciones del polvo, bri: opciones de la brisa (false: sin brisa), mas(to, u, t, ac, ob, F), emite(e, to, u, t, F), viejas(to), area, sombraR } */
  function pista(de, a, nombre, o) {
    toma(de, a, Object.assign({}, o, {
      nombre: nombre,
      prepara: function (to) {
        var al = to.lugar.alto,
          d0 = o.desde == null ? 1 : o.desde;
        to.tau = o.tau || function (t) {
          return t - de + d0;
        };
        var t0 = to.tau(de) - 0.05,
          t1 = to.tau(a) + 0.1;
        to.c = corredor(Object.assign({
          alto: al,
          t0: t0,
          t1: t1
        }, o.corr));
        to.otros = (o.otros || []).map(function (q, i) {
          return corredor(Object.assign({
            alto: al,
            t0: t0,
            t1: t1,
            modelo: OTROS[i % 5],
            caraId: 'otro' + i % 3
          }, q));
        });
        to.viejas = o.viejas ? sobre(al, o.viejas(to)) : [];
        if (o.arma) o.arma(to);
      },
      estado: function (t, to) {
        var u = to.tau(t),
          q = clamp((t - de) / (a - de), 0, 1),
          ac = [],
          ob = [],
          F = to.c.en(u, ac, ob, o.cara ? o.cara(t, u) : {
            boca: 'seria',
            cejas: 0.4,
            parpado: C.parpado(t, 0.3)
          }, o.actor),
          g = F.pelvis.o;
        to.otros.forEach(function (c, i) {
          c.en(u, ac, ob, {
            boca: ['seria', 'dientes', 'sonrisa'][i % 3],
            cejas: 0.3,
            parpado: C.parpado(t, i)
          }, o.actorOtros);
        });
        if (o.mas) o.mas(to, u, t, ac, ob, F, q);
        var cam = o.cam(g, q, t, F, to, u);
        if (cam.libre !== true) cam.p = arribaDe(to.lugar.alto, cam.p, cam.piso);
        var R = o.sombraR || 2.4,
          ar = o.area || 12;
        return Object.assign({
          cam: cam,
          actores: ac,
          objetos: ob,
          tiempo: u,
          sombra: [g[0], g[1], g[2], R],
          huellas: huellas([to.c].concat(to.otros), u, o.atras).concat(to.viejas),
          areaHuellas: [g[0], g[2], ar],
          hunde: o.hunde || 0,
          polvo: function (e, k) {
            if (o.pol !== false) {
              C.polvoPisadas(e, to.c.A, u, o.pol);
              to.otros.forEach(function (c) {
                C.polvoPisadas(e, c.A, u, Object.assign({
                  granos: 0
                }, o.pol));
              });
            }
            if (o.bri !== false) C.brisa(e, u, [g[0], g[2]], to.lugar.alto, Object.assign({
              n: 26,
              radio: 9,
              alfa: 0.07
            }, o.bri));
            if (o.emite) o.emite(e, to, u, t, F, k);
          }
        }, o.luces ? {
          focos: o.luces(F, to, u, t)
        } : {}, o.cielo ? {
          cieloT: o.cielo(t)
        } : {}, o.reve ? {
          revelado: o.reve(t, q)
        } : {});
      }
    }));
  }
  var LL = function (extra, o) {
    return Object.assign({
      alto: function (x, z) {
        return C.manchas(x, z, 10, 0.16, 8) + extra(x, z);
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-9, 16],
      ancho: [-7, 7],
      paso: 0.18
    }, o);
  };

  /* ============================================================
     QUE ES: 250 km, corriendo o caminando, seis etapas
     ============================================================ */
  // 5 — tres cuartos de frente entre banderines
  pista(4.72, 7.28, 'corriendo', {
    luz: LUZ.dia,
    corr: {
      v: 3.5,
      f: 1.42,
      z: -4,
      viento: [0.8, 0, -0.2]
    },
    desde: 1,
    lugar: LL(function (x, z) {
      return C.dunas(x + 9, z, {
        L: 58,
        H: 9,
        a: 195,
        sem: 5
      }) * suave(7, 40, Math.abs(x));
    }, {
      largo: [-14, 18]
    }),
    cara: function (t) {
      return {
        boca: 'sonrisa',
        cejas: 0.35,
        parpado: C.parpado(t, 0.7),
        mira: [0.2, 0]
      };
    },
    viejas: function () {
      return pisado(110, function (s) {
        return [0.2, s];
      }, -14, 16, 2.4, 2);
    },
    area: 15,
    mas: function (to, u, t, ac, ob) {
      for (var i = 0; i < 7; i++) {
        var z = -10 + i * 4.6,
          x = i % 2 ? 1.75 : -1.9;
        C.banderin('a' + i, [x, to.lugar.alto(x, z), z], u, {
          color: i % 2 ? 0xFFC800 : 0xD9362B,
          dir: [0.96, 0.28]
        }).forEach(function (q) {
          ob.push(q);
        });
      }
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 1);
      return {
        p: [g[0] + lerp(-2.5, 1.7, suave(0, 1, q)) + m[0], g[1] + lerp(-0.35, 0.2, q) + m[1], g[2] + lerp(3.9, 3.5, q)],
        m: [g[0], g[1] + 0.1, g[2] - 0.2],
        fov: 41,
        foco: 4.1,
        ap: 0.01
      };
    }
  });
  // 6 — caminando cuesta arriba, con el calor encima
  var CUESTA = function (x, z) {
    return 0.27 * z + 0.6 * Math.sin(z / 7) + C.manchas(x, z, 6, 0.12, 4) - 0.02 * Math.pow(Math.max(0, x), 1.6) * 6 * suave(2, 14, x) + C.dunas(x - 30, z, {
      L: 95,
      H: 20,
      a: 5,
      sem: 3
    }) * suave(16, 60, x);
  };
  pista(7.28, 9.95, 'caminando', {
    luz: Object.assign({}, LUZ.dia, {
      sol: [0.5, 0.42, 0.62]
    }),
    corr: {
      base: C.CAMINA,
      v: 1.12,
      f: 0.8,
      z: -1,
      cansa: 0.7,
      incl: 7,
      viento: [-0.9, 0, 0.2]
    },
    desde: 1.2,
    otros: [{
      base: C.CAMINA,
      v: 1.12,
      f: 0.84,
      z: -5.2,
      x: -0.5,
      fase: 0.3,
      cansa: 0.6
    }, {
      base: C.CAMINA,
      v: 1.12,
      f: 0.79,
      z: 3.6,
      x: 0.35,
      fase: 0.62,
      cansa: 0.4
    }],
    lugar: {
      alto: CUESTA,
      centro: [0, 0],
      rumbo: 0,
      largo: [-9, 10],
      ancho: [-6, 8],
      paso: 0.18,
      vuela: 0.45
    },
    sombraR: 4.6,
    cara: function (t) {
      return {
        boca: 'abierta',
        abre: 0.28 + 0.2 * Math.sin(t * 5),
        cejas: -0.15,
        parpado: 0.25 + 0.6 * C.parpado(t, 0.1)
      };
    },
    viejas: function () {
      return pisado(70, function (s) {
        return [0, s];
      }, -10, 9, 0.8, 7);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.025, 3);
      return {
        p: [g[0] + 7.2 + m[0], g[1] - 0.3 + m[1] + 0.35 * q, g[2] + lerp(2.6, 0.9, q)],
        m: [g[0], g[1] + 0.3, g[2] - 0.1],
        fov: 37,
        rola: 1.5
      };
    }
  });
  // 7 — la salida: el peloton pasa bajo el arco
  pista(9.95, 12.2, 'salida', {
    luz: LUZ.amanecer,
    corr: {
      v: 3.2,
      f: 1.42,
      z: -11.2,
      x: 0.05,
      viento: [0.5, 0, -0.5]
    },
    desde: 0.6,
    otros: [{
      v: 3.15,
      f: 1.36,
      z: -12.1,
      x: 1.05,
      fase: 0.35
    }, {
      v: 3.25,
      f: 1.46,
      z: -12.4,
      x: -1.1,
      fase: 0.72
    }, {
      v: 3.05,
      f: 1.4,
      z: -13.7,
      x: 0.5,
      fase: 0.15
    }, {
      v: 3.2,
      f: 1.38,
      z: -14.1,
      x: -0.65,
      fase: 0.5
    }, {
      v: 3.15,
      f: 1.44,
      z: -13.3,
      x: 1.95,
      fase: 0.9
    }],
    lugar: LL(function (x, z) {
      return C.dunas(x, z + 90, {
        L: 70,
        H: 13,
        a: 180,
        sem: 7
      }) * suave(16, 60, -z);
    }, {
      largo: [-18, 7]
    }),
    sombraR: 6.5,
    area: 18,
    viejas: function () {
      return pisado(260, function (s) {
        return [0, s];
      }, -12, 6, 4.6, 3);
    },
    mas: function (to, u, t, ac, ob) {
      var A = C.arco('SALIDA');
      ob.push({
        id: 'salida',
        geo: A.geo,
        cartel: A.cartel,
        cartelA: A.cartelA,
        p: [0, to.lugar.alto(0, -8) - 0.1, -8]
      });
      [[-2.3, -2.5], [2.3, -2.5], [-3.7, -10], [3.7, -10]].forEach(function (p, i) {
        C.banderin('s' + i, [p[0], to.lugar.alto(p[0], p[1]), p[1]], u, {
          alto: 3.1,
          h: 1.7,
          w: 0.62,
          color: i % 2 ? 0xD9362B : 0xFFC800
        }).forEach(function (q) {
          ob.push(q);
        });
      });
    },
    cara: function (t) {
      return {
        boca: 'sonrisa',
        feliz: true,
        abre: 0.25,
        cejas: 0.4,
        parpado: C.parpado(t, 0.5)
      };
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 5);
      return {
        p: [0.75 + m[0], 0.55 + 0.4 * q + m[1], 5.2 - 1.2 * q],
        m: [0.02, 2.0 - 0.45 * q, -5],
        fov: 46,
        baja: lerp(0, 125, suave(0.3, 1, q))
      };
    }
  });
  // 8 — el recorrido desde el aire: seis etapas
  var RUTA6 = [[-16, 0], [11, 26], [-14, 52], [13, 80], [-11, 108], [8, 138]];
  function camino6(u) {
    var k = u * 5;
    return [curva(RUTA6.map(function (p, i) {
      return [i, p[0]];
    }), k), curva(RUTA6.map(function (p, i) {
      return [i, p[1]];
    }), k)];
  }
  var MAPA = function (x, z) {
    return C.dunas(x, z, {
      L: 62,
      H: 11,
      a: 60,
      sem: 12
    }) + C.dunas(x, z, {
      L: 21,
      H: 0.8,
      a: 70,
      sem: 2
    });
  };
  toma(12.2, 14.78, {
    nombre: 'mapa',
    luz: Object.assign({}, LUZ.amanecer, {
      sol: [-0.8, 0.34, 0.5],
      dens: 0.0021
    }),
    lugar: {
      alto: MAPA,
      centro: [0, 60],
      rumbo: 0,
      largo: [-70, 110],
      ancho: [-60, 60],
      paso: 1.05,
      lejos: 1500,
      vuela: 0,
      ondas: 0.8
    },
    prepara: function (to) {
      var T = global.THREE,
        k = K.prim;
      to.pin = C.juntar([{
        prims: [k.esfera([0, 7.4, 0], 2.2, 'libre', 0.1), k.cono([0, 6.4, 0], [0, 0.4, 0], 1.55, 0.12, 'libre', 0.9)],
        color: 0xFFC800,
        tipo: 3,
        res: 0.2
      }, {
        geo: new T.CylinderGeometry(1.5, 1.5, 4.7, 40),
        color: 0x14110F,
        tipo: 3,
        p: [0, 7.45, 0],
        r: [90, 0, 0]
      }]);
      to.punto = C.juntar([{
        geo: new T.SphereGeometry(0.62, 16, 10),
        color: 0xF4F1EA,
        tipo: 0,
        s: [1, 0.55, 1]
      }]);
      to.pts = [];
      for (var i = 0; i <= 74; i++) {
        var p = camino6(i / 74);
        to.pts.push([p[0], MAPA(p[0], p[1]) + 0.15, p[1]]);
      }
      to.pinT = function (i) {
        return 12.3 + i * 0.3;
      };
      to.camEn = function (t) {
        var q = (t - to.de) / (to.a - to.de),
          e = suave(0, 1, q),
          z = lerp(-44, 22, e);
        return {
          p: [lerp(-26, 14, e), lerp(33, 47, e), z],
          m: [lerp(-2, 0, e), 0, z + lerp(58, 66, e)],
          fov: 50,
          rola: lerp(-5, 3, e),
          baja: lerp(20, 150, e)
        };
      };
    },
    estado: function (t, to) {
      var ob = [],
        cam = to.camEn(t);
      to.pts.forEach(function (p, i) {
        var c = 12.25 + i / 74 * 1.55,
          k = C.curva([[0, 0], [0.1, 1.35], [0.2, 0.92], [0.3, 1]], t - c);
        if (t > c) ob.push({
          id: 'pt' + i,
          geo: to.punto,
          p: p,
          escala: k,
          linea: 0.0012
        });
      });
      RUTA6.forEach(function (p, i) {
        var te = t - to.pinT(i);
        if (te < 0) return;
        var y = MAPA(p[0], p[1]),
          cae = te < 0.2 ? 24 * Math.pow(1 - te / 0.2, 2) : 0,
          ap = te < 0.2 ? 1 : 1 + 0.16 * Math.exp(-(te - 0.2) * 9) * Math.cos((te - 0.2) * 34),
          M = new global.THREE.Matrix4().makeRotationY(Math.atan2(cam.p[0] - p[0], cam.p[2] - p[1]));
        M.scale(new global.THREE.Vector3(1 / Math.sqrt(ap), ap, 1 / Math.sqrt(ap)));
        M.setPosition(p[0], y - 0.3 + cae, p[1]);
        ob.push({
          id: 'pin' + i,
          geo: to.pin,
          M: M,
          linea: 0.0021
        });
      });
      return {
        cam: cam,
        actores: [],
        objetos: ob,
        tiempo: t,
        sombra: [cam.m[0], 0, cam.m[2] - 14, 62],
        huellas: [],
        areaHuellas: [0, 0, 4],
        polvo: function (e2) {
          RUTA6.forEach(function (p, i) {
            C.estallido(e2, [p[0], MAPA(p[0], p[1]), p[1]], t - to.pinT(i) - 0.19, {
              n: 0,
              nubes: 26,
              v: 11,
              tam: 6.5,
              sem: i + 2,
              vida: 1.1
            });
          });
        }
      };
    }
  });

  /* ============================================================
     ETAPA 1 — primeras dunas
     ============================================================ */
  // 9 — por detras, subiendo la primera duna: al llegar arriba aparece el mar de arena
  var PRIMERA = function (x, z) {
    var zc = 5.2 + 0.7 * Math.sin(x / 9),
      d = z - zc,
      h = d < 0 ? 4.6 * Math.exp(d / 8.5) : 4.6 * Math.exp(-(Math.sqrt(d * d + 0.03) - 0.17) / 6.5);
    return h + C.dunas(x + 14, z, {
      L: 96,
      H: 13,
      a: 118,
      sem: 33
    }) * suave(14, 80, z) + C.manchas(x, z, 5, 0.06, 2) - 7 * suave(12, 70, z);
  };
  pista(14.78, 17.0, 'primera duna', {
    luz: Object.assign({}, LUZ.amanecer, {
      sol: [0.78, 0.26, 0.57],
      solK: 2.3
    }),
    corr: {
      base: C.CAMINA,
      v: 1.65,
      f: 1.06,
      d: 0.56,
      z: -1.5,
      x: 0,
      alza: 0.17,
      brazo: 28,
      codo: 64,
      incl: 6,
      viento: [0.8, 0, -0.5]
    },
    desde: 1.1,
    lugar: {
      alto: PRIMERA,
      centro: [0, 4],
      rumbo: 0,
      largo: [-9, 10],
      ancho: [-8, 8],
      paso: 0.16,
      vuela: 0.5,
      lejos: 1200
    },
    pol: {
      k: 1.1
    },
    sombraR: 2.6,
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 2),
        e = suave(0, 1, q);
      return {
        p: [g[0] - 1.0 + 0.5 * e + m[0], g[1] + lerp(-0.25, 1.5, e) + m[1], g[2] - lerp(3.3, 4.3, e)],
        m: [g[0] + 0.15 * e, g[1] + lerp(0.35, 0.28, e), g[2] + 1],
        fov: 47
      };
    },
    reve: function () {
      return {
        bri: 0.45
      };
    }
  });
  // 10 — el primer contacto: la zapatilla se hunde (camara lenta, al ras)
  pista(17.0, 18.3, 'contacto', {
    luz: Object.assign({}, LUZ.amanecer, {
      sol: [-0.72, 0.3, -0.62],
      solK: 2.3
    }),
    n: 1.25,
    corr: {
      base: C.CAMINA,
      v: 1.75,
      f: 1.05,
      d: 0.55,
      z: 0,
      x: 0,
      alza: 0.16,
      modelo: {
        gorra: true,
        fino: true
      },
      hunde: 0.03
    },
    hunde: 1.15,
    area: 5,
    sombraR: 1.7,
    lugar: LL(function () {
      return 0;
    }, {
      largo: [-2, 5],
      ancho: [-3, 3],
      paso: 0.045,
      vuela: 0.3,
      ondas: 1.2
    }),
    tau: function (t) {
      return 1.02 + (t - 17.0) * 0.42;
    },
    viejas: function () {
      return pisado(12, function (s) {
        return [0.5, s];
      }, -1, 4, 1.2, 9);
    },
    pol: {
      k: 0.45,
      granos: 5,
      vida: 0.9
    },
    bri: {
      n: 8,
      radio: 4,
      alfa: 0.05
    },
    cara: function () {
      return {};
    },
    cam: function (g, q, t, F, to) {
      var p = to._p || (to._p = C.pisadas(to.c.A, 1.0, 1.7).filter(function (x) {
        return x.lado > 0;
      })[0] || C.pisadas(to.c.A, 1.0, 1.7)[0]);
      return {
        p: [p.p[0] + 0.98, p.p[1] + 0.17 + 0.03 * q, p.p[2] + 0.52 - 0.2 * q],
        m: [p.p[0] - 0.05, p.p[1] + 0.13, p.p[2] + 0.06],
        fov: 40,
        foco: 1.05,
        ap: 0.012,
        piso: 0.05
      };
    }
  });
  // 11 — bajando la cara empinada: la arena se derrumba
  var BAJADA = function (x, z) {
    return -0.56 * z + 0.25 * Math.sin(x / 3 + z / 4) * suave(1.5, 6, Math.abs(x)) + C.manchas(x, z, 4, 0.08, 6) + C.dunas(x, z, {
      L: 90,
      H: 18,
      a: 100,
      sem: 4
    }) * suave(16, 70, Math.abs(z)) + 0.56 * Math.max(0, z - 15) + 0.4 * Math.min(0, z + 13);
  };
  pista(18.3, 20.22, 'bajada', {
    luz: LUZ.dorada,
    corr: {
      v: 3.1,
      f: 1.62,
      d: 0.38,
      z: -4,
      incl: 12,
      hunde: 0.05,
      alza: 0.24,
      bajo: 0.11,
      blando: 1.6,
      retoca: function (p, t) {
        p.brazoL.abre += 34;
        p.brazoR.abre += 30;
        p.brazoL.codo -= 34;
        p.brazoR.codo -= 30;
        p.pelvis[0] -= 9;
        p.torax[0] += 3;
        return p;
      },
      viento: [0.6, 0.6, -0.8]
    },
    desde: 0.7,
    lugar: {
      alto: BAJADA,
      centro: [0, 0],
      rumbo: 0,
      largo: [-9, 12],
      ancho: [-7, 7],
      paso: 0.16,
      vuela: 0.3
    },
    pol: {
      k: 2.6,
      granos: 2.2,
      vida: 1.5
    },
    viejas: function () {
      return pisado(30, function (s) {
        return [0.9, s];
      }, -9, 8, 0.6, 4);
    },
    cara: function () {
      return {
        boca: 'sonrisa',
        feliz: true,
        abre: 0.85,
        cejas: -0.25,
        alza: 0.5
      };
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.045, 8);
      return {
        p: [g[0] + 1.35 + m[0], g[1] - 1.75 + m[1] + 0.35 * q, g[2] + 3.55 - 0.5 * q],
        m: [g[0], g[1] - 0.02, g[2]],
        fov: 47,
        rola: 5
      };
    }
  });

  /* ============================================================
     ETAPA 2 — jebels y llanuras
     ============================================================ */
  var senda = function (z) {
    return 0.8 * Math.sin(z / 5.5) + 0.35 * Math.sin(z / 2.3);
  };
  var JEBEL = function (x, z) {
    var d = x - senda(z),
      base = 0.36 * z,
      iz = d > 0.9 ? C.terrazas((d - 0.9) * 1.25 + C.manchas(x, z, 3.2, 0.9, 2) * suave(0.9, 3, d), 1.25, 3.2) * suave(0.9, 1.7, d) : 0,
      de = d < -0.9 ? -C.terrazas((-0.9 - d) * 0.95 + C.manchas(x, z, 3, 0.7, 5) * suave(0.9, 3, -d), 1.1, 3) : 0;
    var h = base + Math.min(iz, 15 + C.manchas(x, z, 6, 3, 1)) + Math.max(de, -26 - 0.36 * z) + C.manchas(x, z, 1.5, 0.07, 3);
    return Math.max(h, -26 + C.manchas(x, z, 60, 2, 2));
  };
  var L_JEBEL = {
    alto: JEBEL,
    roca: function (x, z, y, ny) {
      return clamp(1.25 - Math.max(0, ny - 0.80) * 4.6 + 0.25, 0, 1) * suave(-24, -20, y) + 0.45 * suave(-24, -20, y);
    },
    centro: [0, 2],
    rumbo: 0,
    largo: [-9, 14],
    ancho: [-9, 11],
    paso: 0.17,
    lejos: 1100,
    vuela: 0.15,
    ondas: 0.35,
    piedra: 1,
    arena: 0xD9A06C,
    arena2: 0xC2834F,
    colRoca: 0x7A4A38,
    colRoca2: 0xB47A55
  };
  function rocas(alto, n, sem, x0, x1, z0, z1, t1, ev) {
    return C.piedras(C.regar(n, sem, x0, x1, z0, z1, 0.05, t1, ev), alto, {});
  }
  function sierra(id, o) {
    var g = null;
    return function () {
      if (!g) g = C.montanas(o);
      return {
        id: 'sierra' + id,
        geo: g,
        linea: 0,
        sombra: false,
        p: [0, o.y || 0, 0]
      };
    };
  }
  var SIERRA = sierra('a', {
      dist: 620,
      alto: 95,
      sem: 3,
      desde: -180,
      hasta: 178,
      tonos: [0x8C5B47, 0xB98262],
      fr: 26,
      hunde: 4,
      y: -26
    }),
    SIERRA2 = sierra('b', {
      dist: 520,
      alto: 80,
      sem: 8,
      desde: -180,
      hasta: 178,
      tonos: [0x8C5B47, 0xB98262],
      fr: 22,
      hunde: 4,
      meseta: 0.62
    });
  // 12 — la subida entre rocas, con la llanura alla abajo
  pista(20.22, 22.78, 'jebel', {
    luz: Object.assign({}, LUZ.dia, {
      sol: [-0.62, 0.5, -0.32],
      dens: 0.0026
    }),
    corr: {
      base: C.CAMINA,
      v: 1.25,
      f: 0.92,
      d: 0.6,
      ruta: function (s) {
        return [senda(s - 3), s - 3];
      },
      alza: 0.24,
      incl: 4,
      cansa: 0.35,
      hunde: 0.004,
      viento: [1.2, 0, 0.3]
    },
    desde: 0.9,
    otros: [{
      base: C.CAMINA,
      v: 1.25,
      f: 0.9,
      d: 0.6,
      ruta: function (s) {
        return [senda(s + 1.6), s + 1.6];
      },
      alza: 0.24,
      incl: 4,
      cansa: 0.35,
      hunde: 0.004,
      fase: 0.4
    }, {
      base: C.CAMINA,
      v: 1.25,
      f: 0.94,
      d: 0.6,
      ruta: function (s) {
        return [senda(s - 6.6), s - 6.6];
      },
      alza: 0.24,
      incl: 4,
      cansa: 0.35,
      hunde: 0.004,
      fase: 0.8
    }],
    lugar: L_JEBEL,
    sombraR: 5,
    area: 6,
    pol: {
      k: 0.35,
      granos: 0.5
    },
    bri: false,
    arma: function (to) {
      to.r = rocas(JEBEL, 80, 11, -7, 7, -9, 15, 0.62, function (x, z) {
        return Math.abs(x - senda(z)) < 0.55;
      });
    },
    mas: function (to, u, t, ac, ob) {
      ob.push({
        id: 'rj',
        geo: to.r
      }, SIERRA());
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 6),
        e = suave(0, 1, q);
      return {
        p: [g[0] + lerp(1.0, -0.6, e) + m[0], g[1] + lerp(1.15, 2.7, e) + m[1], g[2] + lerp(4.2, 6.2, e)],
        m: [g[0] - lerp(0.35, 0.9, e), g[1] + lerp(0.12, 0.28, e), g[2] - 0.5],
        fov: 47,
        piso: 0.4
      };
    }
  });
  // 13 — de cerca: las manos empujan los muslos en cada escalon
  function manosMuslos(p) {
    var F = C.esqueleto(p);
    [['L', 1], ['R', -1]].forEach(function (s) {
      var M = F['muslo' + s[0]],
        a = M.o,
        k = F['rodilla' + s[0]].o,
        q = add(mez(a, k, 0.80), mul(M.Z, 0.088));
      p['brazo' + s[0]] = {
        p: q,
        polo: C.aMundo(F.torax, [s[1] * 0.9, 0.1, -0.6]),
        dedos: norma(add(mul(M.Y, -0.75), C.aMundo(F.torax, [-s[1] * 0.5, 0, 0.1]))),
        pulgar: C.aMundo(F.torax, [-s[1] * 0.5, 0.7, 0.4])
      };
    });
    return p;
  }
  pista(22.78, 24.4, 'escalones', {
    luz: Object.assign({}, LUZ.dia, {
      sol: [-0.5, 0.5, 0.45]
    }),
    corr: {
      base: C.CAMINA,
      v: 0.98,
      f: 0.82,
      d: 0.6,
      ruta: function (s) {
        return [senda(s), s];
      },
      alza: 0.27,
      incl: 16,
      cansa: 0.8,
      hunde: 0.004,
      modelo: {
        gorra: true,
        fino: true,
        manoL: 'relajada',
        manoR: 'relajada'
      },
      retoca: function (p) {
        p.torax[0] += 5;
        p.cuello[0] -= 8;
        p.cabeza[0] -= 6;
        return manosMuslos(p);
      },
      viento: [0.8, 0, -0.2]
    },
    desde: 1.4,
    lugar: L_JEBEL,
    sombraR: 2.2,
    area: 6,
    pol: {
      k: 0.35,
      granos: 0.6
    },
    bri: false,
    arma: function (to) {
      to.r = rocas(JEBEL, 70, 31, -6, 6, -7, 11, 0.5, function (x, z) {
        return Math.abs(x - senda(z)) < 0.5;
      });
    },
    mas: function (to, u, t, ac, ob) {
      ob.push({
        id: 'rk',
        geo: to.r
      }, SIERRA());
    },
    cara: function (t) {
      return {
        boca: 'dientes',
        cejas: 0.95,
        parpado: 0.3
      };
    },
    emite: function (e, to, u, t, F) {
      sudor(e, t, F, 7);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 9);
      return {
        p: [g[0] - 1.15 + m[0], g[1] + 0.25 + m[1], g[2] + 2.75 - 0.35 * q],
        m: [g[0] + 0.05, g[1] + 0.02, g[2] + 0.1],
        fov: 43,
        foco: 2.8,
        ap: 0.012,
        rola: -3
      };
    }
  });
  // gotas de sudor que saltan de la cabeza
  function sudor(e, t, F, n) {
    for (var i = 0; i < (n || 6); i++) {
      var v = 0.75 + 0.35 * azar(i * 3.3),
        k = Math.floor(t / v + azar(i)),
        te = (t / v + azar(i) - k) * v,
        s = i * 7 + k * 13,
        l = azar(s) > 0.5 ? 1 : -1,
        p0 = C.pegado(F, 'cabeza', [l * 0.09, 1.70 - 0.05 * azar(s + 1), 0.05]),
        x = p0[0] + l * (0.3 + 0.5 * azar(s + 2)) * F.cabeza.X[0] * te,
        z = p0[2] + l * (0.3 + 0.5 * azar(s + 2)) * F.cabeza.X[2] * te - 0.3 * te,
        y = p0[1] + (0.6 + 0.7 * azar(s + 3)) * te - 4.9 * te * te;
      e(x, y, z, 0.0065 + 0.004 * azar(s + 4), 0, 0.75, 1, 0, 0.75, 0.93, 1.05, 0.9 * suave(0, 0.05, te));
    }
  }
  // 14 — la llanura: lente largo y aire que tiembla
  var LLANO = function (x, z) {
    return C.manchas(x, z, 30, 0.35, 5) + C.manchas(x, z, 4, 0.04, 2);
  };
  var L_LLANO = {
    alto: LLANO,
    centro: [0, 6],
    rumbo: 0,
    largo: [-18, 34],
    ancho: [-9, 9],
    paso: 0.3,
    lejos: 1400,
    vuela: 0.5,
    ondas: 0.18,
    piedra: 1,
    arena: 0xE0AD78,
    arena2: 0xCB9058
  };
  pista(24.4, 25.6, 'llanura', {
    luz: LUZ.calor,
    corr: {
      v: 2.6,
      f: 1.36,
      d: 0.4,
      z: -6,
      cansa: 0.55,
      viento: [0.6, 0, -0.4]
    },
    desde: 1,
    otros: [{
      v: 2.6,
      f: 1.3,
      d: 0.4,
      z: -13,
      x: -1.4,
      fase: 0.4,
      cansa: 0.4
    }, {
      v: 2.6,
      f: 1.33,
      d: 0.4,
      z: -22,
      x: 1.3,
      fase: 0.1,
      cansa: 0.4
    }],
    lugar: L_LLANO,
    area: 14,
    sombraR: 3,
    arma: function (to) {
      to.r = rocas(LLANO, 120, 5, -8, 8, -30, 24, 0.22, function (x) {
        return Math.abs(x) < 0.9;
      });
    },
    mas: function (to, u, t, ac, ob) {
      ob.push({
        id: 'rl',
        geo: to.r
      }, SIERRA2());
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 2);
      return {
        p: [1.2 + m[0], 0.95 + m[1], 24 - 1.5 * q],
        m: [g[0] + 0.0, g[1] + 0.18, g[2]],
        fov: 10.5
      };
    },
    reve: function () {
      return {
        calor: 1.25,
        calorY: 0.42,
        bri: 0.5,
        umbral: 1.0
      };
    }
  });
  // 15 — toma agua: la cara, el sudor
  pista(25.6, 27.42, 'agua', {
    luz: Object.assign({}, LUZ.calor, {
      sol: [-0.55, 0.62, 0.5],
      dens: 0.007
    }),
    corr: {
      base: C.CAMINA,
      v: 1.1,
      f: 0.85,
      z: 0,
      cansa: 0.5,
      modelo: {
        gorra: true,
        fino: true,
        manoL: 'relajada',
        manoR: 'agarra'
      },
      retoca: function (p, t) {
        var k = suave(1.05, 1.5, t) * (1 - suave(2.5, 2.8, t));
        p.cuello[0] -= 9 * k;
        p.cabeza[0] -= 13 * k;
        var F = C.esqueleto(p),
          b = C.pegado(F, 'cabeza', [-0.075, 1.665, 0.215]),
          F2 = F.manoR.o,
          w = mez(F2, b, k);
        w[1] += 0.03 * Math.sin(k * 3.14);
        if (k > 0) p.brazoR = {
          p: w,
          polo: mez(norma(sub(F.codoR.o, mez(F.brazoR.o, F.manoR.o, 0.5))), C.aMundo(F.torax, [-0.8, -0.55, 0.15]), k),
          dedos: norma(mez(mul(F.manoR.Y, -1), C.aMundo(F.cabeza, [0.75, -0.1, 0.65]), k)),
          pulgar: norma(mez(F.manoR.Z, C.aMundo(F.cabeza, [-0.15, -0.45, -0.88]), k))
        };
        return p;
      },
      viento: [0.7, 0, -0.3],
      sudor: 1
    },
    desde: 0.9,
    lugar: L_LLANO,
    area: 10,
    sombraR: 1.8,
    mas: function (to, u, t, ac, ob, F) {
      ob.push(SIERRA2());
      var h = F.manoR,
        k = suave(1.05, 1.5, u) * (1 - suave(2.5, 2.8, u)),
        o = add(h.o, add(mul(h.Y, -0.075), mul(h.X, 0.05))),
        bo = C.pegado(F, 'cabeza', [0, 1.602, 0.103]),
        ej = norma(mez(h.Z, norma(sub(bo, o)), suave(0.3, 0.9, k))),
        oo = mez(o, sub(bo, mul(ej, 0.163)), suave(0.6, 1, k)),
        X = norma(ve.cruz(ej, [0.2, 0.1, 1])),
        Zz = ve.cruz(X, ej),
        M = new global.THREE.Matrix4();
      M.set(X[0], ej[0], Zz[0], oo[0], X[1], ej[1], Zz[1], oo[1], X[2], ej[2], Zz[2], oo[2], 0, 0, 0, 1);
      ob.push({
        id: 'botella',
        geo: COSAS().agua,
        M: M
      });
    },
    cara: function (t) {
      var k = suave(25.95, 26.2, t) * (1 - suave(27.2, 27.4, t));
      return {
        boca: k > 0.5 ? 'o' : 'abierta',
        abre: k > 0.5 ? 0.25 : 0.4,
        cejas: -0.2,
        parpado: 0.25 + 0.65 * k,
        feliz: true
      };
    },
    emite: function (e, to, u, t, F) {
      sudor(e, t, F, 5);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.012, 4);
      return {
        p: [g[0] + lerp(1.55, 1.30, q) + m[0], g[1] + 0.42 + m[1], g[2] + lerp(1.05, 0.95, q)],
        m: [g[0] - 0.05, g[1] + 0.54, g[2] + 0.17],
        fov: 35,
        foco: 1.7,
        ap: 0.014
      };
    },
    reve: function () {
      return {
        calor: 0.5,
        calorY: 0.3
      };
    }
  });
  var _co = null;
  function COSAS() {
    return _co || (_co = C.cosas());
  }

  // una matriz: origen, giro (grados, sobre y), escala; o los tres ejes
  function Mt(o, ry, k) {
    var T = global.THREE,
      M = new T.Matrix4().makeRotationY((ry || 0) * C.G2R);
    M.scale(new T.Vector3(k || 1, k || 1, k || 1));
    M.setPosition(o[0], o[1], o[2]);
    return M;
  }
  function Me(o, X, Y, Z) {
    var M = new global.THREE.Matrix4();
    M.set(X[0], Y[0], Z[0], o[0], X[1], Y[1], Z[1], o[1], X[2], Y[2], Z[2], o[2], 0, 0, 0, 1);
    return M;
  }
  // los brazos arriba: k 0..1 los sube desde lo que venian haciendo
  function festeja(p, t, k, o) {
    o = o || {};
    var r = function (q, x) {
        return lerp(q, x, k);
      },
      w = Math.sin(t * (o.vel || 9));
    ['L', 'R'].forEach(function (S, i) {
      var b = p['brazo' + S],
        s2 = i ? 1 : -1;
      p['brazo' + S] = {
        flex: r(b.flex, 158 + 6 * w * s2),
        abre: r(b.abre, 24 + 5 * w) + 70 * k * (1 - k),
        codo: r(b.codo, 26 + 12 * w * s2),
        adentro: r(b.adentro || 0, 0),
        giro: b.giro,
        muneca: b.muneca
      };
      p['hombro' + S] = 14 * k;
    });
    p.torax[0] -= 7 * k;
    p.cabeza[0] -= 8 * k;
    return p;
  }

  /* ============================================================
     ETAPA 3 — ergs y arena fina
     ============================================================ */
  // 16 — el erg gigante: la camara gira alrededor de la cresta y el viento le arranca arena
  var filoG = function (z) {
    return 17 * Math.sin(z / 62 + 2.1) + 5 * Math.sin(z / 24 + 0.6);
  };
  var ERGG = function (x, z) {
    return C.cresta(x, z, {
      x0: filoG,
      H: 34,
      suave: 52,
      duro: 37,
      lado: -1
    }) + C.dunas(x, z, {
      L: 128,
      H: 34,
      a: 34,
      sem: 15
    }) * suave(30, 105, Math.abs(x - filoG(z))) + C.dunas(x, z, {
      L: 40,
      H: 1.7,
      a: 48,
      sem: 19
    }) * suave(4, 18, Math.abs(x - filoG(z)));
  };
  pista(27.42, 30.2, 'erg gigante', {
    luz: Object.assign({}, LUZ.amanecer, {
      sol: [-0.24, 0.24, 0.94],
      solK: 2.6,
      dens: 0.0021
    }),
    corr: {
      v: 3.2,
      f: 1.42,
      d: 0.36,
      ruta: function (s) {
        return [filoG(s - 4), s - 4];
      },
      viento: [-1.4, 0, 0.3]
    },
    desde: 0.8,
    actor: {
      linea: 0.0012
    },
    lugar: {
      alto: ERGG,
      centro: [0, 10],
      rumbo: 0,
      largo: [-60, 90],
      ancho: [-60, 60],
      paso: 0.9,
      lejos: 1700,
      vuela: 0.9,
      ondas: 0.9
    },
    area: 14,
    sombraR: 3.2,
    pol: {
      k: 1.4,
      vida: 1.4
    },
    bri: false,
    emite: function (e, to, u) {
      for (var i = 0; i < 150; i++) {
        var z = -34 + azar(i * 1.7) * 78,
          vi = 1.4 + azar(i * 3.1),
          k = Math.floor(u / vi + azar(i)),
          te = (u / vi + azar(i) - k) * vi,
          x = filoG(z),
          y = ERGG(x, z),
          sa = 0.35 + 0.65 * azar(i * 5 + k);
        e(x - te * 3.4 * sa, y + 0.05 + te * 0.75 * sa - te * te * 0.25, z + te * 0.6, 0.35 + te * 0.95, 0.1, 2.1, 0, i, 1.0, 0.80, 0.56, 0.11 * suave(0, 0.2, te) * suave(vi, vi * 0.4, te));
      }
    },
    cam: function (g, q, t) {
      var e = suave(0, 1, q),
        a = lerp(0.62, 2.0, e),
        r = lerp(7.5, 17, e);
      return {
        p: [g[0] - Math.sin(a) * r, g[1] + lerp(0.9, 7.2, e), g[2] + Math.cos(a) * r],
        m: [g[0], g[1] + lerp(0.1, 1.2, e), g[2]],
        fov: lerp(46, 50, e),
        rola: lerp(-3, 2, e)
      };
    }
  });
  // 17 — la brujula en la palma, con el mar de dunas al fondo
  function palma(F, lado) {
    var h = F['mano' + lado];
    return {
      o: add(h.o, mul(h.Y, -0.092)),
      d: mul(h.Y, -1),
      pul: h.Z
    };
  }
  pista(30.2, 31.6, 'brujula', {
    luz: Object.assign({}, LUZ.amanecer, {
      sol: [0.7, 0.42, 0.55],
      solK: 2.0
    }),
    corr: {
      base: C.CAMINA,
      v: 1.0,
      f: 0.82,
      z: 0,
      viento: [-0.8, 0, 0.2],
      nuca: false,
      modelo: {
        gorra: true,
        fino: true,
        manoL: 'abierta',
        manoR: 'puno'
      },
      mira: [-14, 0],
      retoca: function (p, t) {
        var F = C.esqueleto(p);
        p.brazoL = {
          p: C.aMundo(F.torax, [0.075, 0.07 + 0.006 * Math.sin(t * 5), 0.47]).map(function (v, i) {
            return v + F.torax.o[i];
          }),
          polo: C.aMundo(F.torax, [0.8, -0.75, -0.15]),
          dedos: norma([-0.35, 0.10, 1]),
          pulgar: norma([0.9, 0.35, 0.3])
        };
        return p;
      }
    },
    desde: 1.2,
    lugar: {
      alto: function (x, z) {
        return ERGG(x + filoG(0), z) + 0;
      },
      centro: [0, 6],
      rumbo: 0,
      largo: [-20, 60],
      ancho: [-30, 30],
      paso: 0.6,
      lejos: 1500,
      vuela: 0.5
    },
    sombraR: 1.1,
    area: 6,
    bri: false,
    pol: false,
    mas: function (to, u, t, ac, ob, F) {
      var h = palma(F, 'L'),
        Z = norma([h.d[0], 0, h.d[2]]),
        X = ve.cruz([0, 1, 0], Z),
        o = add(h.o, [0, 0.040, 0]),
        gi = 38 * Math.exp(-(t - 30.2) * 2.4) * Math.cos((t - 30.2) * 9) - 24 + 3 * Math.sin(t * 6),
        a = gi * C.G2R,
        Z2 = [Math.sin(a), 0, Math.cos(a)];
      ob.push({
        id: 'bru',
        geo: COSAS().brujula,
        M: Me(o, mul(X, 1.35), [0, 1.35, 0], mul(Z, 1.35)),
        linea: 0.0011
      }, {
        id: 'agu',
        geo: COSAS().aguja,
        M: Me(add(o, [0, 0.003, 0]), mul(ve.cruz([0, 1, 0], Z2), 1.35), [0, 1.35, 0], mul(Z2, 1.35)),
        linea: 0
      });
    },
    cam: function (g, q, t, F) {
      var h = palma(F, 'L'),
        m = mano(t, 0.006, 3);
      return {
        p: [h.o[0] - 0.13 + m[0], h.o[1] + lerp(0.36, 0.30, q) + m[1], h.o[2] - lerp(0.36, 0.31, q)],
        m: [h.o[0] + 0.01, h.o[1] + 0.085, h.o[2] + 0.12],
        fov: 52,
        foco: 0.47,
        ap: 0.0075,
        cerca: 0.03
      };
    }
  });
  // 18 — desde arriba: el hilo de huellas y la sombra larga
  pista(31.6, 33.18, 'huellas', {
    luz: Object.assign({}, LUZ.dorada, {
      sol: [-0.80, 0.24, -0.3],
      solK: 2.5
    }),
    corr: {
      base: C.CAMINA,
      v: 1.75,
      f: 1.05,
      d: 0.56,
      ruta: function (s) {
        return [0.9 * Math.sin(s / 5), s - 8];
      },
      alza: 0.16,
      viento: [0.6, 0, -0.4]
    },
    desde: 5,
    atras: 16,
    lugar: {
      alto: function (x, z) {
        return C.manchas(x, z, 12, 0.35, 8) + C.dunas(x, z, {
          L: 17,
          H: 0.55,
          a: 35,
          sem: 3
        });
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-14, 12],
      ancho: [-8, 8],
      paso: 0.16,
      vuela: 0.35,
      ondas: 1.1
    },
    area: 13,
    sombraR: 4.4,
    bri: {
      n: 20,
      radio: 9,
      alfa: 0.05
    },
    cam: function (g, q) {
      var y = g[1] + lerp(7.0, 9.4, suave(0, 1, q));
      return {
        p: [g[0] + 0.7, y, g[2] - 1.7 + 0.01],
        m: [g[0] + 0.7, g[1] - 1, g[2] - 1.5],
        fov: 42,
        rola: lerp(-16, 6, q),
        baja: lerp(380, 210, suave(0, 1, q))
      };
    }
  });

  /* ============================================================
     ETAPA 4 — la etapa larga: del dia a la noche
     ============================================================ */
  // 19 — lente largo contra el sol: siluetas por la cresta
  var LOMO = function (x, z) {
    return 5.5 * Math.exp(-Math.pow((x + 0.4 * Math.sin(z / 9)) / 9, 2)) + 0.5 * Math.sin(z / 13 + 1) + C.manchas(x, z, 7, 0.10, 4) + C.dunas(x + 200, z, {
      L: 120,
      H: 16,
      a: 95,
      sem: 8
    }) * suave(40, 150, -x);
  };
  pista(33.18, 35.88, 'contraluz', {
    luz: Object.assign({}, LUZ.ocaso, {
      sol: [-0.985, 0.12, 0.085],
      dens: 0.0042
    }),
    corr: {
      v: 2.7,
      f: 1.38,
      d: 0.39,
      z: -4,
      viento: [0.5, 0, -0.9]
    },
    desde: 1.2,
    otros: [{
      v: 2.7,
      f: 1.33,
      d: 0.39,
      z: -9.6,
      x: 0.1,
      fase: 0.4
    }, {
      v: 2.7,
      f: 1.41,
      d: 0.39,
      z: 1.0,
      x: -0.1,
      fase: 0.7
    }],
    lugar: {
      alto: LOMO,
      centro: [0, 0],
      rumbo: 0,
      largo: [-16, 14],
      ancho: [-10, 12],
      paso: 0.24,
      vuela: 0.8,
      lejos: 1500
    },
    area: 14,
    sombraR: 6,
    pol: {
      k: 1.8,
      vida: 1.6,
      viento: [0.3, 0, -1.2]
    },
    bri: {
      n: 34,
      radio: 9,
      alfa: 0.12,
      dir: [0.1, -0.99]
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 5);
      return {
        p: [27, g[1] - 0.9 + m[1], g[2] + lerp(1.7, -0.7, q)],
        m: [0, g[1] + 0.28, g[2] - 0.1],
        fov: 11.5,
        piso: 0.3
      };
    },
    reve: function () {
      return {
        bri: 0.62,
        exp: 1.02,
        umbral: 0.9
      };
    }
  });
  // 20 — corre y el cielo pasa del dia al atardecer y a la noche
  var EL = function (x, z) {
    return C.manchas(x, z, 10, 0.16, 8) + C.dunas(x, z, {
      L: 64,
      H: 10,
      a: 165,
      sem: 14
    }) * suave(8, 50, Math.abs(x) + Math.max(0, -z * 0.2));
  };
  var SOL_D = Object.assign({}, LUZ.dia, {
      sol: [-0.72, 0.42, -0.55]
    }),
    SOL_O = Object.assign({}, LUZ.ocaso, {
      sol: [-0.42, 0.10, -0.9]
    }),
    SOL_N = Object.assign({}, LUZ.noche, {
      sol: [0.36, 0.42, -0.83]
    });
  function diaNoche(t) {
    var k = suave(35.88, 37.35, t),
      n = suave(37.35, 38.75, t);
    return n > 0 ? C.mezclaLuz(SOL_O, SOL_N, n) : C.mezclaLuz(SOL_D, SOL_O, k);
  }
  pista(35.88, 39.4, 'dia y noche', {
    luzT: diaNoche,
    corr: {
      v: 2.75,
      f: 1.38,
      d: 0.39,
      z: -5,
      cansa: 0.35,
      viento: [0.6, 0, -0.5],
      modelo: {
        gorra: true,
        linterna: true
      }
    },
    desde: 1,
    lugar: LL(EL, {
      largo: [-14, 18],
      ancho: [-9, 9]
    }),
    area: 14,
    cielo: function (t) {
      return t * 9 + 260 * suave(35.88, 38.9, t);
    },
    viejas: function () {
      return pisado(90, function (s) {
        return [0.1, s];
      }, -14, 12, 1.6, 6);
    },
    cara: function (t) {
      return {
        boca: 'seria',
        cejas: 0.5,
        parpado: 0.15 + 0.7 * C.parpado(t, 0.4)
      };
    },
    luces: function (F, to, u, t) {
      var k = suave(37.9, 38.15, t),
        c = F.cabeza;
      return [frontal(F, 1.4 * k), {
        p: C.pegado(F, 'cabeza', [0.1, 1.55, 0.75]),
        alcance: 2.6,
        color: 0xFFD7A0,
        k: 0.75 * k
      }];
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 7);
      return {
        p: [g[0] + lerp(1.5, -1.3, suave(0, 1, q)) + m[0], g[1] - 0.45 + m[1], g[2] + lerp(4.6, 3.9, q)],
        m: [g[0], g[1] + 0.42, g[2]],
        fov: 45
      };
    },
    reve: function (t) {
      return {
        exp: 1 + 0.25 * suave(37.6, 38.8, t)
      };
    }
  });
  function frontal(F, k, alc) {
    var c = F.cabeza;
    return {
      p: C.pegado(F, 'cabeza', [0, 1.74, 0.17]),
      dir: norma(add(mul(c.Z, 1), mul(c.Y, -0.36))),
      cono: 0.80,
      alcance: alc || 11,
      color: 0xFFE2A8,
      k: 9 * k
    };
  }
  // 21 — la noche: por detras, el circulo de la linterna y la fila de luces a lo lejos
  var NOCHE = function (x, z) {
    return C.manchas(x, z, 10, 0.16, 8) + C.dunas(x + 6, z, {
      L: 82,
      H: 15,
      a: 96,
      sem: 25
    }) * suave(16, 90, z) + C.dunas(x, z, {
      L: 50,
      H: 7,
      a: 10,
      sem: 3
    }) * suave(9, 40, Math.abs(x));
  };
  pista(39.4, 41.8, 'noche', {
    luz: Object.assign({}, LUZ.noche, {
      sol: [0.30, 0.36, 0.88],
      solK: 0.62,
      ambK: 0.42
    }),
    corr: {
      v: 2.4,
      f: 1.34,
      d: 0.4,
      z: -3,
      cansa: 0.5,
      viento: [0.5, 0, -0.4],
      modelo: {
        gorra: true,
        linterna: true
      }
    },
    desde: 1.1,
    otros: [{
      v: 2.4,
      f: 1.3,
      d: 0.4,
      z: 3.2,
      x: 0.7,
      fase: 0.4,
      modelo: Object.assign({}, OTROS[1], {
        linterna: true
      })
    }],
    lugar: {
      alto: NOCHE,
      centro: [0, 6],
      rumbo: 0,
      largo: [-10, 16],
      ancho: [-8, 8],
      paso: 0.2,
      vuela: 0.2,
      lejos: 1200
    },
    area: 12,
    sombraR: 4,
    viejas: function () {
      return pisado(120, function (s) {
        return [0.3, s];
      }, -8, 16, 1.6, 2);
    },
    luces: function (F, to, u) {
      return [frontal(F, 1.5, 13), frontal(to.otros[0].F(u), 1.2, 12)];
    },
    arma: function (to) {
      to.bol = C.juntar([{
        geo: new global.THREE.SphereGeometry(1, 12, 8),
        color: 0xFFE9BE,
        tipo: 7
      }]);
    },
    mas: function (to, u, t, ac, ob) {
      for (var i = 0; i < 17; i++) {
        var z = 24 + i * 7.5 + 2.4 * u * 0.6,
          x = 3.2 * Math.sin(z / 19) + 1.0 * Math.sin(z / 7),
          y = NOCHE(x, z) + 1.72 + 0.05 * Math.sin(u * 17 + i);
        ob.push({
          id: 'lu' + i,
          geo: to.bol,
          p: [x, y, z],
          escala: 0.045 + 0.0011 * z,
          linea: 0,
          brillo: 2.4 + 0.7 * Math.sin(u * 8 + i * 2),
          sombra: false
        });
      }
    },
    emite: function (e, to, u, t, F) {
      var h = C.pegado(F, 'cabeza', [0, 1.74, 0.17]),
        d = norma(add(F.cabeza.Z, mul(F.cabeza.Y, -0.36)));
      for (var i = 0; i < 90; i++) {
        var r = 0.6 + 4.4 * azar(i * 1.3),
          a = azar(i * 2.7) * 6.28 + u * 0.4,
          k = 0.42 * Math.sqrt(azar(i * 3.9)) * r,
          p = add(h, mul(d, r));
        e(p[0] + Math.cos(a) * k, p[1] + Math.sin(a) * k + 0.1 * Math.sin(u + i), p[2] - (u * 0.8 + azar(i)) % 1, 0.0055, 0, 1, 1, 0, 1, 0.85, 0.6, 0.55);
      }
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.035, 1),
        e = suave(0, 1, q);
      return {
        p: [g[0] - 0.95 + m[0], g[1] + lerp(-0.1, 0.55, e) + m[1], g[2] - lerp(2.7, 3.5, e)],
        m: [g[0] + 0.35, g[1] + 0.32, g[2] + 2],
        fov: 50
      };
    },
    reve: function () {
      return {
        exp: 1.55,
        umbral: 0.75,
        bri: 0.6
      };
    }
  });

  /* ============================================================
     ETAPA 5 — maraton final
     ============================================================ */
  // 22 — amanece y Tor va pasando gente
  pista(41.8, 44.1, 'maraton', {
    luz: Object.assign({}, LUZ.amanecer, {
      sol: [-0.72, 0.21, -0.55],
      solK: 2.35
    }),
    corr: {
      v: 4.3,
      f: 1.52,
      d: 0.32,
      z: -5.5,
      x: 0.1,
      viento: [0.5, 0, -0.7]
    },
    desde: 1,
    otros: [{
      v: 2.9,
      f: 1.38,
      d: 0.38,
      z: -2.3,
      x: -1.15,
      fase: 0.2,
      cansa: 0.4
    }, {
      v: 2.95,
      f: 1.42,
      d: 0.38,
      z: 0.6,
      x: 2.0,
      fase: 0.6,
      cansa: 0.4
    }, {
      v: 2.85,
      f: 1.35,
      d: 0.38,
      z: -3.6,
      x: 1.25,
      fase: 0.1,
      cansa: 0.3
    }, {
      v: 3.0,
      f: 1.4,
      d: 0.38,
      z: -5.0,
      x: -1.3,
      fase: 0.8,
      cansa: 0.3
    }],
    lugar: LL(function (x, z) {
      return C.dunas(x, z + 40, {
        L: 74,
        H: 14,
        a: 172,
        sem: 31
      }) * suave(12, 60, Math.abs(x) + Math.max(0, -z - 10));
    }, {
      largo: [-16, 18],
      ancho: [-9, 9]
    }),
    area: 15,
    sombraR: 4.2,
    viejas: function () {
      return pisado(200, function (s) {
        return [0, s];
      }, -14, 16, 3.4, 13);
    },
    pol: {
      k: 1.2
    },
    cara: function (t) {
      return {
        boca: 'dientes',
        cejas: 0.75,
        parpado: C.parpado(t, 0.2)
      };
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.045, 3);
      return {
        p: [g[0] + lerp(-1.1, 0.9, suave(0, 1, q)) + m[0], g[1] - 0.25 + m[1], g[2] + lerp(4.4, 3.5, q)],
        m: [g[0], g[1] + 0.16, g[2] - 0.3],
        fov: 42,
        foco: lerp(4.5, 3.6, q),
        ap: 0.01
      };
    }
  });
  // 23 — bajo y de lado, el esfuerzo final
  pista(44.1, 46.32, 'esfuerzo', {
    luz: Object.assign({}, LUZ.dia, {
      sol: [0.62, 0.4, 0.5]
    }),
    corr: {
      v: 4.6,
      f: 1.55,
      d: 0.31,
      z: -5,
      viento: [0.2, 0, -1],
      sudor: 1
    },
    desde: 0.9,
    lugar: LL(function (x, z) {
      return C.dunas(x - 30, z, {
        L: 70,
        H: 13,
        a: 20,
        sem: 17
      }) * suave(8, 46, -x) + C.dunas(x, z, {
        L: 60,
        H: 10,
        a: 5,
        sem: 7
      }) * suave(8, 46, x);
    }, {
      largo: [-14, 20]
    }),
    area: 13,
    sombraR: 2.4,
    pol: {
      k: 1.5
    },
    bri: {
      n: 30,
      radio: 9,
      alfa: 0.12
    },
    cara: function () {
      return {
        boca: 'dientes',
        cejas: 0.95,
        parpado: 0.25
      };
    },
    emite: function (e, to, u, t, F) {
      sudor(e, t, F, 8);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.05, 6),
        a = lerp(1.25, 0.35, suave(0, 1, q)),
        r = lerp(3.0, 3.1, q);
      return {
        p: [g[0] + Math.sin(a) * r + m[0], g[1] - 0.52 + m[1], g[2] + Math.cos(a) * r + 0.25],
        m: [g[0], g[1] + 0.10, g[2] + 0.1],
        fov: 46,
        rola: lerp(4, -3, q)
      };
    }
  });

  /* ============================================================
     ETAPA 6 — la meta, la medalla y el abrazo
     ============================================================ */
  var L_META = LL(function (x, z) {
    return C.dunas(x, z - 70, {
      L: 90,
      H: 15,
      a: 78,
      sem: 9
    }) * suave(24, 90, Math.abs(z - 2) + Math.max(0, Math.abs(x) - 8));
  }, {
    largo: [-14, 18],
    ancho: [-9, 9],
    paso: 0.2
  });
  function meta(ob, u) {
    var A = C.arco('META'),
      al = L_META.alto;
    ob.push({
      id: 'meta',
      geo: A.geo,
      cartel: A.cartel,
      cartelA: A.cartelA,
      p: [0, al(0, 6) - 0.1, 6]
    });
    for (var i = 0; i < 8; i++) {
      var s = i % 2 ? 1 : -1,
        z = 4.2 - Math.floor(i / 2) * 3.1,
        x = s * 2.75;
      C.banderin('m' + i, [x, al(x, z), z], u, {
        alto: 2.7,
        h: 1.5,
        w: 0.55,
        color: [0xD9362B, 0xFFC800, 0x14905F, 0xF4F1EA][Math.floor(i / 2)]
      }).forEach(function (q) {
        ob.push(q);
      });
    }
  }
  function publico(ac, ob, u, lista) {
    lista.forEach(function (q, i) {
      var w = Math.abs(Math.sin(u * 6.2 + i * 1.3)),
        p = C.parado(u + i, {
          p: [q[0], 0, q[1]],
          rumbo: q[2],
          suelo: L_META.alto,
          agacha: 0.02 + 0.05 * (1 - w)
        });
      festeja(p, u + i * 0.4, 0.75 + 0.25 * Math.sin(i), {
        vel: 11
      });
      ac.push({
        modelo: Object.assign({}, OTROS[(i + 1) % 5], {
          mochila: false
        }),
        pose: p,
        cara: {
          boca: 'sonrisa',
          feliz: true,
          abre: 0.7
        },
        caraId: 'pub'
      });
    });
  }
  // 24 — por detras: el arco de meta se acerca
  pista(46.32, 48.32, 'llegada', {
    luz: Object.assign({}, LUZ.dorada, {
      sol: [-0.72, 0.3, 0.55]
    }),
    corr: {
      v: 4.0,
      f: 1.48,
      d: 0.33,
      z: -10.5,
      viento: [0.5, 0, -0.6]
    },
    desde: 0.8,
    lugar: L_META,
    area: 15,
    sombraR: 4,
    viejas: function () {
      return pisado(260, function (s) {
        return [0, s];
      }, -12, 10, 3.2, 21);
    },
    mas: function (to, u, t, ac, ob) {
      meta(ob, u);
      publico(ac, ob, u, [[-2.35, 2.6, 110], [2.4, 1.4, -110], [2.45, 4.3, -120], [-2.4, -0.6, 100]]);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.05, 2),
        e = suave(0, 1, q);
      return {
        p: [g[0] + lerp(1.1, 0.35, e) + m[0], g[1] + lerp(-0.35, 0.35, e) + m[1], g[2] - lerp(3.6, 3.0, e)],
        m: [g[0] - 0.05, g[1] + 0.55, g[2] + 3],
        fov: 52
      };
    }
  });
  // 25 — cruza la meta en camara lenta, papelitos y brazos arriba
  pista(48.32, 49.9, 'cruza', {
    luz: Object.assign({}, LUZ.dorada, {
      sol: [-0.6, 0.32, 0.72],
      solK: 2.2
    }),
    corr: {
      v: 3.6,
      f: 1.42,
      d: 0.34,
      z: -1.8,
      viento: [0.5, 0.2, -0.5],
      modelo: {
        gorra: true,
        fino: true
      },
      retoca: function (p, t) {
        return festeja(p, t, suave(1.55, 1.95, t), {
          vel: 6
        });
      }
    },
    tau: function (t) {
      return 1.55 + curva([[0, 0], [0.35, 0.3], [1.6, 0.86]], t - 48.32);
    },
    lugar: L_META,
    area: 14,
    sombraR: 2.8,
    viejas: function () {
      return pisado(200, function (s) {
        return [0, s];
      }, -8, 12, 3.2, 21);
    },
    mas: function (to, u, t, ac, ob) {
      meta(ob, u);
      publico(ac, ob, u, [[-2.3, 4.9, 60], [2.35, 4.6, -60]]);
    },
    cara: function () {
      return {
        boca: 'sonrisa',
        feliz: true,
        abre: 1,
        cejas: -0.3,
        alza: 0.8,
        parpado: 0.2
      };
    },
    emite: function (e, to, u, t) {
      C.papelitos(e, (t - 48.32) * 0.75, [0, L_META.alto(0, 6), 6.2], {
        n: 420,
        radio: 3.4,
        alto: 6,
        desde: 0.05
      });
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 4);
      return {
        p: [g[0] + 0.7 + m[0], g[1] - 0.42 + m[1], g[2] + lerp(3.7, 3.2, q)],
        m: [g[0], g[1] + 0.52, g[2]],
        fov: 49,
        foco: 3.5,
        ap: 0.008,
        rola: -3
      };
    }
  });
  // 26 — la medalla: cae en el pecho, se mece y brilla
  toma(49.9, 50.96, {
    nombre: 'medalla',
    luz: Object.assign({}, LUZ.dorada, {
      sol: [-0.45, 0.42, 0.78],
      solK: 2.1
    }),
    lugar: L_META,
    prepara: function (to) {
      to.V = C.vestir(function (t) {
        var p = C.parado(t, {
            suelo: L_META.alto,
            rumbo: 0
          }),
          k = Math.exp(-Math.max(0, t) * 3.2) * (t > 0 ? 1 : 0);
        p.torax[0] += 6 * k * Math.cos(t * 9);
        p.torax[1] += 9 * k * Math.sin(t * 8);
        var b = suave(0.42, 0.8, t);
        p.cuello[0] += 6 - 8 * b;
        p.cabeza[0] += 12 - 16 * b;
        return p;
      }, -0.3, 1.6, {
        nuca: true,
        mochila: true,
        medalla: true,
        viento: [0.4, 0, 0.2]
      });
    },
    estado: function (t, to) {
      var u = t - to.de + 0.08,
        F = to.V.F(u),
        ob = to.V.objetos(u, F),
        c = C.pegado(F, 'torax', [0, 1.30, 0.13]),
        q = (t - to.de) / 1.06,
        e = suave(0.42, 0.95, q),
        m = mano(t, 0.006, 2);
      meta(ob, u);
      return {
        cam: {
          p: [c[0] + 0.24 - 0.14 * e + m[0], c[1] + lerp(0.02, 0.2, e) + m[1], c[2] + lerp(0.62, 1.12, e)],
          m: [c[0], c[1] + lerp(-0.03, 0.26, e), c[2]],
          fov: 38,
          foco: lerp(0.62, 1.05, e),
          ap: 0.009,
          cerca: 0.05
        },
        actores: [{
          modelo: {
            gorra: true,
            fino: true,
            dorsal: true,
            manoL: 'relajada',
            manoR: 'relajada'
          },
          F: F,
          cara: {
            boca: 'sonrisa',
            feliz: true,
            abre: 0.5,
            mira: [0, lerp(0.7, -0.05, e)],
            cejas: -0.2,
            parpado: C.parpado(t, 0.6)
          }
        }],
        objetos: ob,
        tiempo: u,
        sombra: [c[0], c[1], c[2], 1],
        huellas: [],
        areaHuellas: [0, 0, 4],
        polvo: function (e2) {
          C.papelitos(e2, t - to.de + 2.2, [0, L_META.alto(0, -1), -1.5], {
            n: 200,
            radio: 3.4,
            alto: 6
          });
          chispa(e2, c, t, to.de + 0.12);
        }
      };
    }
  });
  function chispa(e, c, t, t0) {
    var te = t - t0;
    if (te < 0 || te > 0.7) return;
    for (var i = 0; i < 16; i++) {
      var a = azar(i) * 6.28,
        r = 0.05 + te * (0.25 + 0.3 * azar(i * 3));
      e(c[0] + Math.cos(a) * r, c[1] - 0.07 + Math.sin(a) * r, c[2] + 0.05, 0.006 * (1 - te / 0.7), 0, 1, 3, 0, 1, 0.85, 0.4, 1);
    }
  }
  // 27 — la convivencia: los tres abrazados saltan
  toma(50.96, 53.7, {
    nombre: 'convivencia',
    luz: Object.assign({}, LUZ.dorada, {
      sol: [-0.7, 0.3, 0.6]
    }),
    lugar: L_META,
    prepara: function (to) {
      var salto = function (t) {
        var c = t * 1.75,
          u = c - Math.floor(c);
        return u < 0.3 ? -0.075 * Math.sin(u / 0.3 * Math.PI) : 0.22 * 4 * ((u - 0.3) / 0.7) * (1 - (u - 0.3) / 0.7);
      };
      var uno = function (x, z, rum, f, i) {
        return function (t) {
          var h = salto(t + f),
            p = C.parado(t + i, {
              p: [x, 0, z],
              rumbo: rum,
              suelo: L_META.alto,
              agacha: 0.03
            }),
            su = L_META.alto(x, z);
          p.o[1] += h;
          if (h > 0) ['L', 'R'].forEach(function (S, j) {
            var q = p['pie' + S];
            q.p = add(q.p, [0, h * 0.92, 0]);
            q.cab = (q.cab || 0) + 34 * Math.min(1, h / 0.1);
            q.p[2] -= 0.05 * Math.min(1, h / 0.15);
          });
          p.torax[0] += -h * 26;
          p.cabeza[0] -= 5;
          p.torax[2] += 3 * Math.sin(t * 5.5 + i);
          return p;
        };
      };
      var a = uno(0, 0, 0, 0, 0),
        b = uno(0.54, -0.07, -16, 0.03, 1),
        c = uno(-0.54, -0.07, 16, -0.03, 2),
        hombro = function (F, l) {
          return C.pegado(F, 'torax', [l * 0.15, 1.485, -0.03]);
        };
      to.V = [C.vestir(function (t) {
        var p = a(t),
          Fb = C.esqueleto(b(t)),
          Fc = C.esqueleto(c(t));
        p.brazoL = {
          p: add(hombro(Fb, 1), [0.03, 0.03, -0.02]),
          polo: [0.5, -0.1, -1],
          dedos: norma([0.75, -0.55, 0.35]),
          pulgar: [0, 0.3, 1]
        };
        p.brazoR = {
          p: add(hombro(Fc, -1), [-0.03, 0.03, -0.02]),
          polo: [-0.5, -0.1, -1],
          dedos: norma([-0.75, -0.55, 0.35]),
          pulgar: [0, 0.3, 1]
        };
        return p;
      }, 0, 3, {
        medalla: true,
        viento: [0.4, 0, 0.2]
      }), C.vestir(function (t) {
        return arriba1(b(t), t, 'L');
      }, 0, 3, {
        medalla: true,
        color: OTROS[0].colores.gorra
      }), C.vestir(function (t) {
        return arriba1(c(t), t + 0.3, 'R');
      }, 0, 3, {
        medalla: true,
        color: OTROS[2].colores.gorra
      })];
      to.salto = salto;
    },
    estado: function (t, to) {
      var u = t - to.de + 0.1,
        q = (t - to.de) / 2.74,
        ob = [],
        ac = to.V.map(function (V, i) {
          var F = V.F(u);
          V.objetos(u, F).forEach(function (x) {
            ob.push(x);
          });
          return {
            modelo: i === 0 ? {
              gorra: true,
              manoL: 'relajada',
              manoR: 'relajada'
            } : Object.assign({}, OTROS[i === 1 ? 0 : 2], {
              lejos: false,
              manoL: i === 1 ? 'puno' : 'relajada',
              manoR: i === 1 ? 'relajada' : 'puno'
            }),
            F: F,
            cara: {
              boca: 'sonrisa',
              feliz: true,
              abre: 0.9 - 0.3 * i % 2,
              cejas: -0.3,
              alza: 0.6,
              parpado: C.parpado(t, i * 0.37)
            },
            caraId: 'am' + i
          };
        });
      meta(ob, u);
      var a = lerp(0.42, -0.34, suave(0, 1, q)),
        r = lerp(4.2, 3.6, q),
        y = L_META.alto(0, 0),
        m = mano(t, 0.03, 8);
      return {
        cam: {
          p: [Math.sin(a) * r + m[0], y + 0.8 + m[1], Math.cos(a) * r],
          m: [0, y + 1.3, 0],
          fov: 44,
          rola: 2
        },
        actores: ac,
        objetos: ob,
        tiempo: u,
        sombra: [0, y + 0.8, 0, 2.4],
        huellas: [],
        areaHuellas: [0, 0, 6],
        polvo: function (e) {
          C.papelitos(e, t - to.de + 0.2, [0, y, 0.2], {
            n: 420,
            radio: 3.2,
            alto: 5
          });
          [0, 1, 2, 3, 4].forEach(function (k) {
            C.estallido(e, [0, y, 0.1], u - k / 1.75 - 0.01, {
              n: 30,
              nubes: 14,
              v: 1.1,
              sem: k + 4,
              vida: 0.7,
              tam: 0.6
            });
          });
        }
      };
    }
  });
  function arriba1(p, t, S) {
    var w = Math.sin(t * 11);
    p['brazo' + S] = {
      flex: 162 + 8 * w,
      abre: 18,
      codo: 34 - 20 * w,
      adentro: 0,
      giro: 0,
      muneca: [0, 0]
    };
    p['hombro' + S] = 14;
    return p;
  }
  // 28 — se sienta el dia: Tor de espaldas, la medalla y todo lo que cruzo
  var MIRADOR = function (x, z) {
    return 7.5 * Math.exp(-Math.pow((z + 1.5) / (z > -1.5 ? 11 : 16), 2)) * (1 - 0.0009 * x * x) + C.dunas(x, z, {
      L: 88,
      H: 15,
      a: 62,
      sem: 41
    }) * suave(16, 90, z) + C.manchas(x, z, 9, 0.12, 4) - 13 * suave(10, 70, z);
  };
  toma(53.7, 57.72, {
    nombre: 'semana',
    luz: Object.assign({}, LUZ.ocaso, {
      sol: [0.16, 0.085, 0.98],
      dens: 0.0030
    }),
    lugar: {
      alto: MIRADOR,
      centro: [0, 0],
      rumbo: 0,
      largo: [-14, 14],
      ancho: [-10, 10],
      paso: 0.24,
      vuela: 0.8,
      lejos: 1700
    },
    prepara: function (to) {
      to.V = C.vestir(function (t) {
        var p = C.parado(t, {
            suelo: MIRADOR,
            rumbo: 4,
            ancho: 0.15
          }),
          k = suave(1.2, 2.2, t);
        p.brazoR = {
          flex: 6,
          abre: 34,
          codo: 78,
          adentro: 1.15,
          giro: 40,
          muneca: [0, 0]
        };
        p.brazoL = {
          flex: 6,
          abre: 34,
          codo: 78,
          adentro: 1.15,
          giro: 40,
          muneca: [0, 0]
        };
        p.torax[0] -= 4 * k * Math.sin(t * 1.4);
        p.cabeza[1] += lerp(-14, 10, suave(0.4, 3.4, t));
        return p;
      }, 0, 4.4, {
        viento: [1.5, 0.05, -0.5],
        medalla: true
      });
      to.viejas = sobre(MIRADOR, pisado(24, function (s) {
        return [-0.1, s];
      }, -9, -0.3, 0.32, 6));
    },
    estado: function (t, to) {
      var u = t - to.de + 0.2,
        q = (t - to.de) / 4.02,
        e = suave(0, 1, q),
        F = to.V.F(u),
        ob = to.V.objetos(u, F),
        g = F.pelvis.o,
        m = mano(t, 0.02, 2);
      return {
        cam: {
          p: arribaDe(MIRADOR, [g[0] - lerp(0.55, 1.5, e) + m[0], g[1] + lerp(0.12, 1.15, e) + m[1], g[2] - lerp(2.3, 7.6, e)], 0.3),
          m: [g[0] + lerp(0.02, 0.3, e), g[1] + lerp(0.42, 0.62, e), g[2] + 1],
          fov: 46
        },
        actores: [{
          modelo: {
            gorra: true,
            manoL: 'puno',
            manoR: 'puno'
          },
          F: F,
          cara: {}
        }],
        objetos: ob,
        tiempo: u,
        sombra: [g[0], g[1], g[2], 2.6],
        huellas: to.viejas,
        areaHuellas: [0, -3, 9],
        polvo: function (e2) {
          C.brisa(e2, u, [0, 0], MIRADOR, {
            n: 60,
            radio: 11,
            alfa: 0.13,
            vel: 3.6,
            sube: 0.7
          });
        },
        revelado: {
          bri: 0.6,
          umbral: 0.9
        }
      };
    }
  });

  /* ============================================================
     LA MOCHILA: comida, agua y lo que pesa
     ============================================================ */
  var LLA = function (x, z) {
    return C.manchas(x, z, 9, 0.10, 12) + C.dunas(x + 5, z + 60, {
      L: 66,
      H: 11,
      a: 168,
      sem: 22
    }) * suave(10, 52, Math.hypot(x, z));
  };
  var L_BASE = {
    alto: LLA,
    centro: [0, 0],
    rumbo: 0,
    largo: [-9, 6],
    ancho: [-6, 6],
    paso: 0.13,
    vuela: 0.3
  };
  // la mochila suelta: el lado del bolsillo mira a +z; y: cuanto sube, a: aplastada
  function mochilaEn(p, ry, y, a, rx) {
    var T = global.THREE,
      M = new T.Matrix4().makeRotationY((180 + ry) * C.G2R),
      S = new T.Matrix4().makeScale(1 / Math.sqrt(a), a, 1 / Math.sqrt(a)),
      O = new T.Matrix4().makeTranslation(0, -1.065, 0.215),
      R = new T.Matrix4().makeRotationX((rx || 0) * C.G2R);
    return new T.Matrix4().makeTranslation(p[0], p[1] + y, p[2]).multiply(M).multiply(R).multiply(S).multiply(O);
  }
  var ENTRAN = [[58.12, 'saco', -1, 0.5], [58.34, 'cocina', 1, 0.4], [58.56, 'linterna', -1, 0.9], [58.76, 'brujula', 1, 0.95], [58.94, 'comida', -1, 0.3], [59.12, 'comida2', 1, 0.5], [59.28, 'comida3', -1, 0.8], [59.44, 'comida', 1, 0.7], [59.60, 'comida2', -1, 0.45], [59.90, 'agua', 1, 0.4], [60.06, 'agua', -1, 0.5], [60.22, 'agua', 1, 0.8]],
    VUELO = 0.68;
  // 29 — todo entra en la mochila, y Tor lo ve entrar
  toma(57.72, 60.92, {
    nombre: 'mochila',
    luz: Object.assign({}, LUZ.dia, {
      sol: [-0.6, 0.5, 0.55]
    }),
    lugar: L_BASE,
    prepara: function (to) {
      to.V = C.vestir(function (t) {
        var p = C.parado(t, {
            p: [-0.40, 0, -0.22],
            rumbo: 26,
            suelo: LLA,
            ancho: 0.17
          }),
          T = t + 57.62;
        p.brazoR = {
          flex: 6,
          abre: 34,
          codo: 78,
          adentro: 1.15,
          giro: 40,
          muneca: [0, 0]
        };
        p.brazoL = {
          flex: 6,
          abre: 34,
          codo: 78,
          adentro: 1.15,
          giro: 40,
          muneca: [0, 0]
        };
        var g = 0,
          h = 0;
        ENTRAN.forEach(function (e) {
          var k = (T - e[0]) / VUELO;
          if (k > 0 && k < 1) {
            g += e[2] * 9 * Math.sin(k * Math.PI) * (1 - k);
            h += 5 * Math.sin(k * 2 * Math.PI);
          }
        });
        p.cabeza[0] += 15 + h * 0.6;
        p.cabeza[1] += 16 + g;
        p.cuello[1] += 8;
        p.cuello[0] += 9;
        p.torax[0] += 4;
        return p;
      }, 0, 3.4, {
        mochila: false
      });
      to.mesa = C.piedras([[0.40, 0.10, 0.47, 3]], LLA, {
        plana: 0.66,
        hunde: 0.16,
        tonos: [0xB98B6A]
      });
    },
    estado: function (t, to) {
      var u = t - to.de + 0.1,
        q = (t - to.de) / 3.2,
        F = to.V.F(u),
        ob = to.V.objetos(u, F),
        p = [0.40, LLA(0.40, 0.10) + 0.47 * (0.16 + 0.66) - 0.03, 0.12],
        te = t - to.de - 0.02,
        cae = curva([[0, 0.9], [0.17, 0.0], [0.25, 0.07], [0.34, 0]], te),
        a = 1,
        golpe = 0,
        co = COSAS(),
        T = global.THREE;
      ENTRAN.forEach(function (e) {
        var d = t - e[0] - VUELO;
        if (d > 0 && d < 0.4) {
          a -= 0.07 * Math.exp(-d * 11) * Math.cos(d * 30);
          golpe += Math.exp(-d * 12) * 0.006;
        }
      });
      if (te > 0.17) a -= 0.16 * Math.exp(-(te - 0.17) * 9) * Math.cos((te - 0.17) * 24);
      ob.push({
        id: 'mesa',
        geo: to.mesa
      });
      ob.push({
        id: 'mochila',
        geo: C.mochilaSola(),
        M: mochilaEn(p, 14 + 4 * Math.sin(t * 0.8), cae, a)
      });
      ENTRAN.forEach(function (e, i) {
        var k = (t - e[0]) / VUELO;
        if (k < 0 || k > 1) return;
        var x = p[0] + e[2] * lerp(e[2] < 0 ? 1.75 : 1.0, 0, Math.pow(k, 0.85)),
          z = p[2] + lerp(e[3], 0.02, k),
          y = p[1] + lerp(0.15 + 0.5 * azar(i * 3), 0.40, k) + 4 * (e[2] < 0 ? 0.22 : 0.60) * k * (1 - k) + 0.05 * k,
          s = 1.7 * (1 - 0.55 * suave(0.80, 1, k)),
          M = new T.Matrix4().makeRotationFromEuler(new T.Euler((1 - k) * 5 * (azar(i) - 0.3), (1 - k) * 6 * e[2], (1 - k) * 4 * (azar(i + 5) - 0.5)));
        M.scale(new T.Vector3(s, s, s));
        M.setPosition(x, y, z);
        ob.push({
          id: 'en' + i,
          geo: co[e[1]],
          M: M,
          linea: 0.0017
        });
      });
      var m = mano(t, 0.014, 3),
        an = lerp(-0.26, 0.20, suave(0, 1, q)),
        r = lerp(3.95, 3.55, suave(0, 1, q)),
        su = LLA(0, 0);
      return {
        cam: {
          p: [Math.sin(an) * r + m[0], su + 1.30 + m[1] + golpe, Math.cos(an) * r],
          m: [0.02, su + lerp(1.12, 1.08, q) + golpe, 0],
          fov: 44,
          foco: r,
          ap: 0.006
        },
        actores: [{
          modelo: {
            gorra: true,
            fino: true,
            mochila: false,
            manoL: 'puno',
            manoR: 'puno'
          },
          F: F,
          cara: {
            boca: 'sonrisa',
            feliz: t > 59.1 && t < 60.2,
            abre: 0.4,
            alza: 0.4,
            mira: [0.15, 0.8],
            parpado: 0.12 + 0.8 * C.parpado(t, 0.9)
          }
        }],
        objetos: ob,
        tiempo: u,
        sombra: [0, p[1] + 0.7, -0.2, 2.0],
        huellas: [],
        areaHuellas: [0, 0, 5],
        polvo: function (e) {
          C.estallido(e, p, te - 0.17, {
            n: 160,
            nubes: 26,
            v: 1.7,
            sem: 5,
            vida: 1.1,
            tam: 0.6
          });
          C.brisa(e, u, [0, 0], LLA, {
            n: 16,
            radio: 6,
            alfa: 0.05
          });
        }
      };
    }
  });
  // 30 — "todo eso lo cargas tu": la mochila le cae encima
  toma(60.92, 62.75, {
    nombre: 'carga',
    luz: Object.assign({}, LUZ.dia, {
      sol: [-0.6, 0.5, 0.55]
    }),
    lugar: L_BASE,
    prepara: function (to) {
      to.ti = 0.72;
      to.V = C.vestir(function (t) {
        var d = t - to.ti,
          k = d > 0 ? curva([[0, 0], [0.07, 1], [0.22, 0.86], [0.42, 0.55], [0.7, 0.32], [1.2, 0.26]], d) : 0,
          p = C.parado(t, {
            suelo: LLA,
            ancho: 0.15 + 0.03 * k,
            agacha: 0.012 + 0.15 * k
          }),
          w = d > 0 ? Math.exp(-d * 2.2) * Math.sin(d * 13) : 0;
        p.pelvis[0] += 15 * k;
        p.abdomen[0] += 9 * k;
        p.torax[0] += 9 * k;
        p.cuello[0] -= 15 * k;
        p.cabeza[0] -= 11 * k;
        p.torax[2] += 5 * w;
        p.pelvis[2] -= 3 * w;
        var mira = d < 0 ? suave(0.12, 0.42, t) * (1 - suave(0.6, 0.7, t)) : 0;
        p.cabeza[0] -= 20 * mira;
        p.cabeza[1] += 16 * mira;
        ['L', 'R'].forEach(function (S, i) {
          p['brazo' + S] = {
            flex: 4 + 14 * k + 26 * suave(0.35, 0.8, d),
            abre: 13 + 42 * k * Math.exp(-Math.max(0, d) * 2.6),
            codo: 20 + 34 * k + 66 * suave(0.35, 0.8, d),
            adentro: 0.65 * suave(0.35, 0.8, d),
            giro: 12,
            muneca: [0, 0]
          };
        });
        return p;
      }, 0, 2.1, {
        mochila: true
      });
    },
    estado: function (t, to) {
      var u = t - to.de + 0.06,
        d = u - to.ti,
        F = to.V.F(u),
        ob = to.V.objetos(u, F),
        g = F.pelvis.o,
        su = LLA(0, 0),
        q = (t - to.de) / 1.83,
        m = mano(t, 0.012, 5),
        go = d > 0 ? Math.exp(-d * 9) * Math.sin(d * 70) * 0.03 : 0;
      if (d < 0) {
        var b = F.mochila,
          h = -d < 0.42 ? 4.9 * d * d * 2.6 + 0.0 : 9,
          o = sub(b.o, C.aMundo(b, K.BIND.mochila.o));
        ob.push({
          id: 'mochila',
          geo: C.mochilaSola(),
          M: Me(add(o, [0, h, 0]), b.X, b.Y, b.Z)
        });
      }
      return {
        cam: {
          p: [lerp(1.15, 0.85, q) + m[0], su + 1.12 + m[1] + go, lerp(3.0, 2.65, suave(0, 1, q))],
          m: [0, su + lerp(1.14, 1.05, suave(0.3, 0.5, q)) + go, 0],
          fov: 43,
          foco: 3.0,
          ap: 0.006,
          rola: go * 60
        },
        actores: [{
          modelo: {
            gorra: true,
            fino: true,
            mochila: d >= 0,
            manoL: 'puno',
            manoR: 'puno'
          },
          F: F,
          cara: d < 0 ? {
            boca: u > 0.42 ? 'o' : 'sonrisa',
            abre: 0.4,
            alza: u > 0.4 ? 0.9 : 0.1,
            parpado: C.parpado(t, 0.1),
            mira: [0, u > 0.35 ? 0.9 : 0]
          } : {
            boca: 'dientes',
            cejas: 0.6,
            parpado: d < 0.18 ? 0.95 : 0.2
          }
        }],
        objetos: ob,
        tiempo: u,
        sombra: [g[0], su + 1, g[2], 1.9],
        huellas: [],
        areaHuellas: [0, 0, 5],
        hunde: 1,
        polvo: function (e) {
          C.estallido(e, [0, su, 0], d - 0.02, {
            n: 260,
            nubes: 34,
            v: 2.1,
            sem: 8,
            vida: 1.0,
            tam: 0.7
          });
          C.brisa(e, u, [0, 0], LLA, {
            n: 18,
            radio: 6,
            alfa: 0.05
          });
          if (d > 0.1) sudor(e, t, F, 5);
        }
      };
    }
  });
  // 31 — por detras: que lleva cada parte (los carteles los pone el HUD)
  pista(62.75, 64.8, 'cada cosa', {
    luz: Object.assign({}, LUZ.dia, {
      sol: [-0.6, 0.45, -0.5]
    }),
    corr: {
      base: C.CAMINA,
      v: 1.4,
      f: 0.93,
      z: -1,
      viento: [0.7, 0, -0.3],
      modelo: {
        gorra: true,
        fino: true
      }
    },
    desde: 1,
    lugar: LL(function (x, z) {
      return C.dunas(x, z - 40, {
        L: 74,
        H: 14,
        a: 15,
        sem: 31
      }) * suave(12, 60, Math.abs(z));
    }, {
      largo: [-9, 14]
    }),
    sombraR: 2,
    area: 8,
    viejas: function () {
      return pisado(60, function (s) {
        return [0.1, s];
      }, -6, 14, 1.0, 5);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.014, 6),
        a = lerp(0.62, -0.42, suave(0, 1, q));
      return {
        p: [g[0] + Math.sin(a) * 1.95 + m[0], g[1] + 0.62 + m[1], g[2] - Math.cos(a) * 1.95],
        m: [g[0], g[1] + 0.33, g[2] - 0.1],
        fov: 45,
        foco: 1.75,
        ap: 0.007
      };
    }
  });
  // 32 — kilometros: de costado y lejos, la llanura y la sierra
  pista(64.8, 66.88, 'kilometros', {
    luz: Object.assign({}, LUZ.calor, {
      sol: [0.6, 0.5, -0.4],
      dens: 0.0042
    }),
    corr: {
      base: C.CAMINA,
      v: 1.5,
      f: 0.96,
      z: -1.5,
      cansa: 0.4,
      viento: [0.4, 0, -0.9]
    },
    desde: 1,
    otros: [{
      base: C.CAMINA,
      v: 1.5,
      f: 0.92,
      z: -9,
      x: -1.5,
      fase: 0.4,
      cansa: 0.4
    }, {
      base: C.CAMINA,
      v: 1.5,
      f: 0.99,
      z: 6.5,
      x: -2.5,
      fase: 0.8,
      cansa: 0.4
    }],
    lugar: Object.assign({}, L_LLANO, {
      ancho: [-30, 16],
      largo: [-16, 18],
      paso: 0.36
    }),
    sombraR: 7,
    area: 14,
    arma: function (to) {
      to.r = rocas(LLANO, 130, 9, -30, 14, -16, 20, 0.35, function (x) {
        return Math.abs(x) < 0.8 || Math.abs(x + 2) < 1.2;
      });
    },
    mas: function (to, u, t, ac, ob) {
      ob.push({
        id: 'rm',
        geo: to.r
      }, SIERRA2());
    },
    bri: {
      n: 34,
      radio: 14,
      alfa: 0.1,
      dir: [0.1, -0.99]
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.02, 3);
      return {
        p: [17, g[1] + 0.9 + m[1], g[2] + lerp(1.4, -1.2, q)],
        m: [0, g[1] + 0.95, g[2] + lerp(0.5, -0.5, q)],
        fov: 19
      };
    },
    reve: function () {
      return {
        calor: 0.7,
        calorY: 0.40
      };
    }
  });
  // 33 — al ras del piso: arena y despues piedras
  var MIXTO = function (x, z) {
    return C.manchas(x, z, 6, 0.08, 3) + 0.05 * suave(1.6, 3.4, z) * C.manchas(x, z, 0.6, 1.0, 4) + C.dunas(x, z + 40, {
      L: 66,
      H: 11,
      a: 170,
      sem: 12
    }) * suave(10, 50, -z);
  };
  pista(66.88, 69.42, 'arena y piedras', {
    luz: Object.assign({}, LUZ.dia, {
      sol: [0.66, 0.36, -0.52]
    }),
    corr: {
      base: C.CAMINA,
      v: 1.75,
      f: 1.04,
      d: 0.57,
      z: -2.7,
      alza: 0.17,
      modelo: {
        gorra: true,
        fino: true
      },
      viento: [0.5, 0, -0.4]
    },
    desde: 1.1,
    tau: function (t) {
      return 1.1 + (t - 66.88) * 0.95;
    },
    lugar: {
      alto: MIXTO,
      centro: [0, 1],
      rumbo: 0,
      largo: [-9, 7],
      ancho: [-4, 4],
      paso: 0.075,
      vuela: 0.2,
      ondas: 0.9,
      piedra: 0.55
    },
    sombraR: 1.9,
    area: 7,
    hunde: 0.5,
    viejas: function () {
      return pisado(26, function (s) {
        return [0, s];
      }, -7, 1.4, 1.3, 9);
    },
    arma: function (to) {
      to.r = C.piedras(C.regar(340, 17, -2.6, 2.6, 0.9, 6.5, 0.028, 0.15, function (x, z) {
        return x > 0.13 && x < 1.05 || Math.abs(x) < 0.3 && z < 6 && azar(x * 91 + z * 17) < 0.85;
      }), MIXTO, {});
    },
    mas: function (to, u, t, ac, ob) {
      ob.push({
        id: 'rn',
        geo: to.r
      });
    },
    pol: {
      k: 0.9,
      granos: 2
    },
    bri: {
      n: 12,
      radio: 6,
      alfa: 0.05
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.012, 7),
        z = g[2] + lerp(1.75, 1.35, q);
      return {
        p: [0.62 + m[0], MIXTO(0.62, z) + 0.13 + m[1], z],
        m: [0.0, MIXTO(0, g[2]) + 0.19, g[2] + 0.2],
        fov: 46,
        foco: 1.55,
        ap: 0.005,
        piso: 0.09,
        cerca: 0.04
      };
    }
  });

  /* ============================================================
     EL CAMPAMENTO
     ============================================================ */
  var CAMPO = function (x, z) {
    return C.manchas(x, z, 11, 0.12, 6) + C.dunas(x, z - 50, {
      L: 76,
      H: 14,
      a: 80,
      sem: 27
    }) * suave(16, 70, Math.hypot(x, z - 3));
  };
  var L_CAMPO = {
      alto: CAMPO,
      centro: [0, 3],
      rumbo: 0,
      largo: [-9, 16],
      ancho: [-10, 10],
      paso: 0.2,
      lejos: 1200,
      vuela: 0.15
    },
    JAI = [[-3.6, 6.5, 24], [1.2, 8.6, -6], [5.6, 6.2, -34], [-7.8, 9.4, 40], [9.2, 10.2, -40]],
    FUE = [0.1, 3.5];
  var _ja = null;
  function campamento(ob, u, noche) {
    if (!_ja) _ja = {
      j: C.jaima(),
      f: C.fogata()
    };
    JAI.forEach(function (q, i) {
      var M = Mt([q[0], CAMPO(q[0], q[1]) - 0.02, q[1]], q[2] + 180);
      ob.push({
        id: 'jt' + i,
        geo: _ja.j.tela,
        M: M,
        linea: 0.0016
      }, {
        id: 'jp' + i,
        geo: _ja.j.palos,
        M: M,
        linea: 0.0012
      });
    });
    ob.push({
      id: 'fog',
      geo: _ja.f,
      p: [FUE[0], CAMPO(FUE[0], FUE[1]), FUE[1]]
    });
  }
  function luzFuego(t, k) {
    return {
      p: [FUE[0], CAMPO(FUE[0], FUE[1]) + 0.55, FUE[1]],
      alcance: 9,
      color: 0xFF9A3C,
      k: k * (3.4 + 0.5 * Math.sin(t * 13) + 0.35 * Math.sin(t * 23 + 1) + 0.25 * Math.sin(t * 37))
    };
  }
  function fogon(e, t) {
    var p = [FUE[0], CAMPO(FUE[0], FUE[1]) + 0.05, FUE[1]];
    C.fuego(e, t, p, {
      tam: 1.25
    });
    C.chispas(e, t, p, {
      n: 46
    });
  }
  // sentado en la arena, con los pies hacia adelante. o: { p: [x, z], rumbo, abre, lleva: 'rodillas' | 'fuego' }
  function sentado(t, o) {
    var a = o.rumbo * C.G2R,
      X = [Math.cos(a), 0, -Math.sin(a)],
      Z = [Math.sin(a), 0, Math.cos(a)],
      y = CAMPO(o.p[0], o.p[1]),
      r = Math.sin(t * 1.9 + (o.f || 0)),
      P = function (x, h, z) {
        var q = add([o.p[0], 0, o.p[1]], add(mul(X, x), mul(Z, z)));
        q[1] = CAMPO(q[0], q[2]) + h;
        return q;
      };
    var p = {
        o: [o.p[0], y + 0.125, o.p[1]],
        rumbo: o.rumbo,
        pelvis: [-14, 0, 0],
        abdomen: [14, 0, 0],
        torax: [13 - 1.4 * r, 2 * r, 0],
        cuello: [-4, 0, 0],
        cabeza: [-4 + r, o.gira || 0, 0],
        pieL: {
          p: P(0.17, 0.088, 0.50),
          cab: 0,
          gira: 14
        },
        pieR: {
          p: P(-0.17, 0.088, 0.55),
          cab: 0,
          gira: -14
        },
        brazoL: {
          flex: 30,
          abre: 10,
          codo: 40,
          giro: 0
        },
        brazoR: {
          flex: 30,
          abre: 10,
          codo: 40,
          giro: 0
        },
        hombroL: r,
        hombroR: r
      },
      F = C.esqueleto(p);
    ['L', 'R'].forEach(function (S) {
      var s = S === 'L' ? 1 : -1,
        k = F['rodilla' + S].o;
      p['brazo' + S] = o.lleva === 'fuego' ? {
        p: add(add(F.torax.o, C.aMundo(F.torax, [s * 0.10, -0.02, 0.42])), [0, 0.012 * Math.sin(t * 7 + s), 0]),
        polo: C.aMundo(F.torax, [s * 0.8, -0.7, -0.2]),
        dedos: norma(add(Z, mul(X, -s * 0.18))),
        pulgar: norma(add([0, 0.6, 0], mul(X, -s)))
      } : {
        p: add(k, add([0, 0.07, 0], mul(Z, -0.05))),
        polo: C.aMundo(F.torax, [s, -0.4, 0]),
        dedos: norma(add(mul(Z, 0.9), add([0, -0.35, 0], mul(X, -s * 0.5)))),
        pulgar: norma(add([0, 0.4, 0], mul(X, -s)))
      };
    });
    return p;
  }
  function gente(ob, ac, u, L, extra) {
    L.forEach(function (q, i) {
      ac.push({
        modelo: Object.assign({}, OTROS[q.c], {
          mochila: false,
          dorsal: false,
          manoL: 'abierta',
          manoR: 'abierta'
        }),
        pose: sentado(u + i * 1.7, q),
        cara: {
          boca: 'sonrisa',
          feliz: i % 2 === 0,
          abre: 0.3 + 0.3 * Math.sin(u * 7 + i),
          parpado: C.parpado(u, i * 0.41)
        },
        caraId: 'cam' + i
      });
    });
  }
  var CORRO = [{
    c: 0,
    p: [-1.35, 3.6],
    rumbo: 90,
    lleva: 'fuego',
    f: 1
  }, {
    c: 3,
    p: [-0.95, 4.65],
    rumbo: 138,
    lleva: 'rodillas',
    f: 2
  }, {
    c: 4,
    p: [1.55, 3.75],
    rumbo: 262,
    lleva: 'fuego',
    f: 3
  }];
  // 34 — llega al campamento cuando cae la tarde
  pista(69.42, 71.1, 'campamento', {
    luz: Object.assign({}, LUZ.ocaso, {
      sol: [0.62, 0.10, 0.78],
      solK: 1.5
    }),
    corr: {
      base: C.CAMINA,
      v: 1.25,
      f: 0.88,
      z: -4.3,
      x: 0.85,
      cansa: 0.9,
      viento: [0.5, 0, -0.3]
    },
    desde: 1,
    lugar: L_CAMPO,
    sombraR: 3.4,
    area: 10,
    viejas: function () {
      return pisado(120, function (s) {
        return [0.3, s];
      }, -7, 9, 3.4, 15);
    },
    mas: function (to, u, t, ac, ob) {
      campamento(ob, u);
      gente(ob, ac, u, CORRO);
    },
    luces: function (F, to, u, t) {
      return [luzFuego(t, 0.8)];
    },
    emite: function (e, to, u, t) {
      fogon(e, t);
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.03, 4);
      return {
        p: [g[0] + lerp(0.75, 0.35, q) + m[0], g[1] + lerp(0.35, 0.62, q) + m[1], g[2] - lerp(2.5, 2.8, q)],
        m: [g[0] - 0.55, g[1] + 0.34, g[2] + 2.4],
        fov: 53
      };
    },
    reve: function () {
      return {
        exp: 1.12
      };
    }
  });
  // 35 — la fogata: los pies descansan, las estrellas
  toma(71.1, 72.3, {
    nombre: 'fogata',
    luz: Object.assign({}, LUZ.noche, {
      sol: [-0.42, 0.62, 0.62]
    }),
    lugar: L_CAMPO,
    prepara: function (to) {
      to.V = C.vestir(function (t) {
        return sentado(t, {
          p: [0.42, 5.0],
          rumbo: 188,
          lleva: 'fuego',
          gira: -5
        });
      }, 0, 1.6, {
        mochila: false,
        viento: [0.3, 0, 0.2]
      });
    },
    estado: function (t, to) {
      var u = t - to.de + 0.2,
        q = (t - to.de) / 1.2,
        F = to.V.F(u),
        ob = to.V.objetos(u, F),
        ac = [{
          modelo: {
            gorra: true,
            fino: true,
            mochila: false,
            dorsal: false,
            manoL: 'abierta',
            manoR: 'abierta'
          },
          F: F,
          cara: {
            boca: 'sonrisa',
            feliz: true,
            abre: 0.25,
            cejas: -0.2,
            parpado: 0.2 + 0.7 * C.parpado(t, 0.77)
          }
        }],
        m = mano(t, 0.012, 2),
        y = CAMPO(0, 2);
      campamento(ob, u);
      gente(ob, ac, u, CORRO);
      return {
        cam: {
          p: [lerp(0.55, 0.30, q) + m[0], y + lerp(0.62, 0.72, q) + m[1], lerp(1.15, 0.85, q)],
          m: [0.28, y + 0.80, 4.4],
          fov: 40
        },
        actores: ac,
        objetos: ob,
        tiempo: u,
        sombra: [0.3, y + 0.4, 3.6, 2.6],
        huellas: [],
        areaHuellas: [0, 3, 6],
        focos: [luzFuego(t, 0.42)],
        polvo: function (e) {
          fogon(e, t);
        },
        revelado: {
          exp: 1.25,
          umbral: 1.0,
          bri: 0.38
        }
      };
    }
  });
  // 36 — amanece y vuelve a salir
  pista(72.3, 73.42, 'otra vez', {
    luz: Object.assign({}, LUZ.amanecer, {
      sol: [-0.5, 0.16, 0.85],
      solK: 2.3
    }),
    corr: {
      v: 3.5,
      f: 1.45,
      d: 0.35,
      ruta: function (s) {
        return [0.9 - 0.02 * s, 1.6 - s];
      },
      viento: [0.5, 0, 0.6]
    },
    desde: 0.6,
    lugar: L_CAMPO,
    sombraR: 3.2,
    area: 10,
    otros: [{
      v: 3.4,
      f: 1.4,
      d: 0.36,
      ruta: function (s) {
        return [-0.7, 3.6 - s];
      },
      fase: 0.4
    }],
    viejas: function () {
      return pisado(120, function (s) {
        return [0.3, s];
      }, -7, 9, 3.4, 15);
    },
    mas: function (to, u, t, ac, ob) {
      campamento(ob, u);
    },
    cara: function (t) {
      return {
        boca: 'dientes',
        cejas: 0.6
      };
    },
    cam: function (g, q, t) {
      var m = mano(t, 0.04, 4);
      return {
        p: [g[0] - 0.8 + m[0], g[1] - 0.45 + m[1], g[2] - lerp(3.6, 3.0, q)],
        m: [g[0] - 0.12, g[1] + 0.34, g[2]],
        fov: 48,
        rola: 3
      };
    }
  });

  /* ============================================================
     EL CIERRE: una completa locura, ¿y tu?
     ============================================================ */
  // 37 — el salto desde la cresta, en camara lenta, por encima del lente
  var SALTO = function (x, z) {
    var b = 0.55 * Math.sin(x / 4) * 0.3,
      d = z - b;
    return (d < 0 ? -0.05 * d * 0 + 0.10 * Math.sin(d / 6) : -0.62 * d) + C.manchas(x, z, 4, 0.05, 5) + 0.62 * Math.max(0, z - 22) + C.dunas(x, z, {
      L: 95,
      H: 17,
      a: 60,
      sem: 35
    }) * suave(24, 90, Math.abs(z));
  };
  toma(73.42, 76.0, {
    nombre: 'salto',
    luz: Object.assign({}, LUZ.dorada, {
      sol: [-0.52, 0.42, -0.74],
      solK: 2.5,
      ambK: (LUZ.dorada.ambK || 0.4) * 1.7,
      rebK: (LUZ.dorada.rebK || 0.3) * 2.2
    }),
    n: 1.15,
    lugar: {
      alto: SALTO,
      centro: [0, 2],
      rumbo: 0,
      largo: [-6, 13],
      ancho: [-7, 7],
      paso: 0.13,
      vuela: 0.6,
      lejos: 1300
    },
    prepara: function (to) {
      var A = C.actor(C.CORRE, {
          suelo: SALTO,
          v: 4.4,
          f: 1.5,
          d: 0.32,
          x: 0,
          z: -4.4
        }),
        ps = C.pisadas(A, 0.4, 1.4).filter(function (p) {
          return p.p[2] < 0.05;
        }),
        pp = ps[ps.length - 1],
        td = pp.t1 - 0.01,
        p0 = C.locomocion(td, A);
      to.td = td;
      to.lado = pp.lado;
      var vy = 3.5,
        vz = 4.4,
        vy0 = (C.locomocion(td, A).o[1] - C.locomocion(td - 0.004, A).o[1]) / 0.004;
      to.pose = function (t) {
        var pr = C.locomocion(Math.min(t, td), A);
        if (t < td) {
          var x = clamp((t - td + 0.2) / 0.2, 0, 1);
          pr.o[1] += (x * x * x - x * x) * 0.2 * (vy - vy0);
          pr.o[2] += (x * x * x - x * x) * 0.2 * (vz - 4.4);
          return pr;
        }
        var a = t - td,
          k = suave(0, 0.24, a),
          o = [p0.o[0], p0.o[1] + vy * a - 4.9 * a * a, p0.o[2] + vz * a],
          w = a * 5.2 + (to.lado > 0 ? Math.PI : 0),
          cae = suave(0.75, 1.15, a);
        var pie = function (s, f) {
            var c = Math.cos(w + f),
              se = Math.sin(w + f),
              z = lerp(0.47 * c, 0.34, cae),
              y = lerp(-0.62 + 0.20 * Math.max(0, se) + 0.10 * Math.abs(c), -0.78, cae);
            return {
              p: add(o, [s * 0.11, y, z]),
              cab: lerp(26 - 30 * c, -8, cae),
              gira: s * 6,
              punta: 0
            };
          },
          br = Math.sin(a * 6.2);
        var q = {
          o: o,
          rumbo: 0,
          pelvis: [6 - 16 * k * (1 - cae), 0, 3 * br],
          abdomen: [2, 0, 0],
          torax: [-8 * (1 - cae) + 12 * cae, 6 * br, -4 * br],
          cuello: [-4, 0, 0],
          cabeza: [6, 0, 0],
          pieL: pie(1, 0),
          pieR: pie(-1, Math.PI),
          brazoL: {
            flex: 118 + 50 * br,
            abre: 52,
            codo: 26,
            giro: 0,
            adentro: 0,
            muneca: [0, 0]
          },
          brazoR: {
            flex: 118 - 50 * br,
            abre: 52,
            codo: 26,
            giro: 0,
            adentro: 0,
            muneca: [0, 0]
          },
          hombroL: 8,
          hombroR: 8
        };
        var me = C.mezclaPose(pr, q, k);
        me.o = o;
        return me;
      };
      to.V = C.vestir(to.pose, 0.2, td + 1.3, {
        viento: [0.4, 1.4, -1.8]
      });
      to.tau = ritmo([[73.3, td - 0.5], [73.42, td - 0.38], [73.72, td - 0.04], [74.05, td + 0.16], [75.2, td + 0.56], [75.7, td + 0.86], [76.0, td + 1.1]]);
      to.A = A;
    },
    estado: function (t, to) {
      var u = to.tau(t),
        F = to.V.F(u),
        ob = to.V.objetos(u, F),
        g = F.pelvis.o,
        a = u - to.td,
        q = (t - to.de) / 2.58,
        m = mano(t, 0.02, 1),
        z0 = lerp(3.7, 4.6, q),
        ojo = [lerp(1.75, 1.35, q) + m[0], SALTO(1.6, z0) + lerp(0.45, 0.8, q) + m[1], z0];
      return {
        cam: {
          p: ojo,
          m: [g[0], g[1] + lerp(-0.05, 0.12, q), g[2]],
          fov: lerp(46, 62, suave(0.3, 0.9, q)),
          rola: lerp(-6, 7, q)
        },
        actores: [{
          modelo: {
            gorra: true,
            fino: true
          },
          F: F,
          cara: {
            boca: 'abierta',
            abre: 1,
            feliz: true,
            alza: 0.7,
            cejas: -0.3
          }
        }],
        objetos: ob,
        tiempo: u,
        sombra: [g[0], g[1] - 0.7, g[2] + 0.4, 2.7],
        huellas: huellas([{
          A: to.A
        }], Math.min(u, to.td)).filter(function (h) {
          return h.p[2] < 0.1;
        }),
        areaHuellas: [0, -1, 9],
        hunde: 0.4,
        polvo: function (e) {
          C.polvoPisadas(e, to.A, Math.min(u, to.td + 0.02), {
            k: 1.2,
            granos: 0
          });
          C.estallido(e, [0, SALTO(0, 0.05), 0.05], a + 0.03, {
            n: 420,
            nubes: 34,
            v: 2.6,
            sem: 6,
            vida: 1.5,
            tam: 0.8,
            dir: [0, 0.2, 0.3]
          });
          C.brisa(e, u, [0, 1], SALTO, {
            n: 24,
            radio: 8,
            alfa: 0.08
          });
        },
        revelado: {
          bri: 0.45
        }
      };
    }
  });
  // 38 a 40 — le habla a la camara
  var L_HABLA = {
      alto: function (x, z) {
        return C.manchas(x, z, 9, 0.14, 18) + C.dunas(x - 12, z + 70, {
          L: 72,
          H: 14,
          a: 165,
          sem: 44
        }) * suave(10, 50, Math.hypot(x, z));
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-14, 5],
      ancho: [-7, 7],
      paso: 0.17,
      vuela: 0.3
    },
    LUZH = Object.assign({}, LUZ.dia, {
      sol: [0.72, 0.42, 0.45]
    });
  function apunta(p, k, adonde, dedos, pulgar, polo) {
    if (k <= 0) return p;
    var F = C.esqueleto(p),
      w = mez(F.manoR.o, add(F.brazoR.o, adonde), k);
    p.brazoR = {
      p: w,
      polo: mez(norma(sub(F.codoR.o, mez(F.brazoR.o, F.manoR.o, 0.5))), polo || [-0.8, -0.6, -0.1], k),
      dedos: norma(mez(mul(F.manoR.Y, -1), dedos, k)),
      pulgar: norma(mez(F.manoR.Z, pulgar, k))
    };
    return p;
  }
  function habla(de, a, nombre, o) {
    toma(de, a, {
      nombre: nombre,
      luz: LUZH,
      lugar: L_HABLA,
      prepara: function (to) {
        var g = de - 76.0;
        to.V = C.vestir(function (t) {
          var T = t + 76.0,
            v = voz(T),
            p = C.parado(t, {
              suelo: L_HABLA.alto,
              ancho: 0.14
            });
          return o.pose(p, T, v);
        }, g - 0.05, a - 76.0 + 0.05, {
          viento: [0.8, 0, 0.1]
        });
        to.r = o.gente ? o.gente.map(function (q, i) {
          return corredor(Object.assign({
            alto: L_HABLA.alto,
            t0: 0,
            t1: a - de + 1,
            modelo: OTROS[q.c],
            caraId: 'otro' + i
          }, q));
        }) : [];
      },
      estado: function (T, to) {
        var u = T - 76.0,
          F = to.V.F(u),
          ob = to.V.objetos(u, F),
          v = voz(T),
          ac = [{
            modelo: {
              gorra: true,
              fino: true,
              manoL: 'puno',
              manoR: o.mano || 'senala'
            },
            F: F,
            cara: Object.assign({
              boca: v > 0.06 ? 'abierta' : 'sonrisa',
              abre: 0.10 + labios(T) * 1.05,
              feliz: false,
              parpado: C.parpado(T, 0.35),
              cejas: 0.1
            }, o.cara ? o.cara(T, v) : {})
          }],
          y = L_HABLA.alto(0, 0),
          q = (T - de) / (a - de),
          cam = o.cam(q, T, y);
        to.r.forEach(function (c, i) {
          c.en(T - de + 0.5, ac, ob, {
            boca: 'sonrisa'
          });
        });
        return {
          cam: cam,
          actores: ac,
          objetos: ob,
          tiempo: u,
          sombra: [0, y + 0.9, 0, 2.0],
          huellas: sobre(L_HABLA.alto, to.h || (to.h = pisado(60, function (s) {
            return [-1.6, s];
          }, -8, 3, 2.4, 8))),
          areaHuellas: [0, -2, 9],
          polvo: function (e) {
            to.r.forEach(function (c) {
              C.polvoPisadas(e, c.A, T - de + 0.5, {});
            });
            C.brisa(e, u, [0, -3], L_HABLA.alto, {
              n: 26,
              radio: 8,
              alfa: 0.07
            });
          }
        };
      }
    });
  }
  // 38 — "¿y tu?": gira de golpe y señala
  habla(76.0, 77.3, 'y tu', {
    pose: function (p, T) {
      var g = suave(76.02, 76.2, T),
        k = suave(76.05, 76.27, T) + 0.10 * Math.sin(clamp((T - 76.16) / 0.3, 0, 1) * Math.PI);
      p.rumbo = lerp(-62, 0, g);
      p.torax[1] += lerp(-12, 6, g);
      p.cabeza[1] += lerp(-26, 0, suave(76.0, 76.15, T));
      p.cabeza[2] += 5 * suave(76.4, 76.7, T);
      return apunta(p, k, [0.12, 0.03 + 0.01 * Math.sin(T * 9), 0.51], [0.12, 0.03, 1], [0.5, 0.85, 0]);
    },
    cara: function (T) {
      return {
        alza: 0.75 * suave(76.1, 76.3, T),
        cejas: 0.15
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 2),
        k = suave(76.0, 76.32, T);
      return {
        p: [lerp(0.35, 0.12, k) + m[0], y + 1.52 + m[1], lerp(2.7, 1.72, k) - 0.12 * q],
        m: [-0.02, y + lerp(1.36, 1.46, k), 0],
        fov: 42,
        foco: 1.75,
        ap: 0.012,
        rola: lerp(0, -3, k)
      };
    }
  });
  // 39 — "¿estas tan loco...?"
  habla(77.3, 79.68, 'tan loco', {
    gente: [{
      c: 0,
      v: 2.8,
      f: 1.36,
      d: 0.39,
      ruta: function (s) {
        return [-3.4 + s, -3.8];
      }
    }, {
      c: 2,
      v: 2.8,
      f: 1.41,
      d: 0.39,
      ruta: function (s) {
        return [-5.0 + s, -4.6];
      },
      fase: 0.4
    }, {
      c: 3,
      v: 2.8,
      f: 1.33,
      d: 0.39,
      ruta: function (s) {
        return [-8.5 + s, -3.9];
      },
      fase: 0.7
    }],
    pose: function (p, T, v) {
      var w = Math.sin((T - 77.3) * 4.4),
        k = suave(77.25, 77.6, T),
        loco = suave(77.75, 77.95, T) * (1 - suave(78.35, 78.55, T));
      p.torax[0] += 2 * v;
      p.cabeza[0] += 3 * v - 2;
      p.cabeza[2] += 3 * w;
      p.cabeza[1] += 4 * Math.sin((T - 77.3) * 2.6);
      p.torax[1] += 4 * w;
      p.brazoL = {
        flex: 26 + 9 * w,
        abre: 20,
        codo: 74 + 12 * w,
        adentro: 0.1,
        giro: -20,
        muneca: [0, 0]
      };
      var F = C.esqueleto(p),
        c = C.pegado(F, 'cabeza', [-0.285, 1.60, 0.10]),
        an = T * 15;
      p.brazoR = {
        flex: 26 - 9 * w,
        abre: 20,
        codo: 74 - 12 * w,
        adentro: 0.1,
        giro: -20,
        muneca: [0, 0]
      };
      if (loco > 0) {
        var FF = C.esqueleto(p),
          h = FF.manoR;
        p.brazoR = {
          p: mez(h.o, add(c, [-0.02, 0.022 * Math.sin(an), 0.03 * Math.cos(an)]), loco),
          polo: mez(norma(sub(FF.codoR.o, mez(FF.brazoR.o, h.o, 0.5))), [-0.65, -1, 0.15], loco),
          dedos: norma(mez(mul(h.Y, -1), [0.78, 0.6, -0.2], loco)),
          pulgar: norma(mez(h.Z, [-0.6, 0.75, 0], loco))
        };
      }
      return p;
    },
    cara: function (T) {
      return {
        alza: 0.5 + 0.4 * Math.sin(T * 5),
        feliz: T > 78.6 && T < 79.3
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.014, 5);
      return {
        p: [lerp(-0.55, 0.3, suave(0, 1, q)) + m[0], y + 1.34 + m[1], lerp(2.55, 2.25, q)],
        m: [0, y + 1.30, 0],
        fov: 43,
        foco: 2.4,
        ap: 0.011
      };
    }
  });
  // 40 — "te leo en los comentarios": señala para abajo
  habla(79.68, 81.04, 'comentarios', {
    pose: function (p, T, v) {
      var k = suave(79.68, 79.95, T),
        b = 0.05 * Math.abs(Math.sin((T - 79.9) * 7.5)) * suave(79.9, 80, T);
      p.cabeza[0] += 5 + 3 * v;
      p.cabeza[2] -= 4;
      p.torax[0] += 5;
      p.brazoL = {
        flex: 8,
        abre: 32,
        codo: 80,
        adentro: 1.1,
        giro: 40,
        muneca: [0, 0]
      };
      return apunta(p, k, [0.10, -0.24 - b, 0.40], [0.02, -1, 0.22], [0.75, 0.1, 0.55], [-1, -0.2, -0.1]);
    },
    cara: function () {
      return {
        feliz: true,
        alza: 0.4
      };
    },
    cam: function (q, T, y) {
      var m = mano(T, 0.012, 9);
      return {
        p: [0.18 + m[0], y + 1.42 + m[1], lerp(2.15, 1.9, q)],
        m: [0, y + 1.28, 0],
        fov: 44,
        foco: 1.9,
        ap: 0.011,
        rola: 2
      };
    }
  });

  /* ============================================================
     EL VIDEO: escenas (el guion), rotulos, subtitulos y sonido
     Las tomas estan escritas en los segundos de la voz de Victor (la duracion de cada escena de abajo). Si
     una escena se alarga o se acorta, reloj() estira sus tomas, rotulos y sonidos con ella.
     ============================================================ */
  var ESCENAS = [{
    nombre: 'Gancho',
    dur: 4.72,
    vo: 'Si estás loco y algún día quieres hacer el Marathon des Sables, mira este video.'
  }, {
    nombre: 'Qué es',
    dur: 5.23,
    vo: 'Son 250 kilómetros corriendo o caminando en el desierto.'
  }, {
    nombre: 'Legendary',
    dur: 4.83,
    vo: 'En la modalidad Legendary atraviesas el desierto del Sáhara marroquí en seis etapas.'
  }, {
    nombre: 'Etapa 1',
    dur: 5.44,
    vo: 'Etapa uno. Primeras dunas. Es el primer contacto que tendrás con la arena del Sáhara.'
  }, {
    nombre: 'Etapa 2',
    dur: 7.2,
    vo: 'Etapa dos. Jebels y llanuras. Son ascensos rocosos y calor extremo que te encontrarás en esta etapa.'
  }, {
    nombre: 'Etapa 3',
    dur: 5.76,
    vo: 'Etapa tres. Ergs y arena fina. Es pura navegación entre dunas de arena.'
  }, {
    nombre: 'Etapa 4',
    dur: 8.62,
    vo: 'Etapa cuatro. La etapa larga. Entre 80 y 90 kilómetros aproximadamente. Día y noche sin parar.'
  }, {
    nombre: 'Etapa 5',
    dur: 4.52,
    vo: 'Etapa cinco. Maratón final. 42,2 kilómetros.'
  }, {
    nombre: 'Etapa 6',
    dur: 11.4,
    vo: 'Y por último la etapa seis. Es el tramo final en donde te entregan tu medalla y es un cierre simbólico y de convivencia tras una semana extrema en el desierto del Sáhara.'
  }, {
    nombre: 'Comida y agua',
    dur: 5.03,
    vo: 'Un detalle importante es la comida y el agua. Todo eso lo cargas tú.'
  }, {
    nombre: 'La mochila',
    dur: 6.67,
    vo: 'Cada cosa que metes en la mochila te acompañará durante kilómetros, días de pura arena y piedras.'
  }, {
    nombre: 'Campamento',
    dur: 6.58,
    vo: 'Y cuando llegues al campamento te toca descansar para volver a salir. La verdad, una completa locura.'
  }, {
    nombre: '¿Y tú?',
    dur: 5.06,
    vo: '¿Y tú? ¿Estás tan loco para hacer un Marathon des Sables? Te leo en los comentarios.'
  }];
  var INICIO = [],
    _s = 0;
  ESCENAS.forEach(function (e) {
    INICIO.push(_s);
    _s += e.dur;
  });
  // del segundo del reel al segundo en que estan escritas las tomas, y al reves
  function reloj(lim, durs) {
    var n = ESCENAS.length;
    return {
      ida: function (T) {
        var i = 0;
        while (i < n - 1 && T >= lim[i + 1]) i++;
        return INICIO[i] + (T - lim[i]) / (T > lim[i] + durs[i] ? 1 : durs[i] / ESCENAS[i].dur);
      },
      vuelta: function (t) {
        var i = 0;
        while (i < n - 1 && t >= INICIO[i + 1]) i++;
        return lim[i] + (t - INICIO[i]) * durs[i] / ESCENAS[i].dur;
      }
    };
  }

  /* ---------------- los rotulos ---------------- */
  var ETAPAS = [[14.80, 20.22, 1, 'PRIMERAS DUNAS'], [20.24, 27.42, 2, 'JEBELS Y LLANURAS'], [27.44, 33.18, 3, 'ERGS Y ARENA FINA'], [33.20, 41.80, 4, 'LA ETAPA LARGA'], [41.82, 46.32, 5, 'MARATÓN FINAL'], [46.36, 53.70, 6, 'LA ÚLTIMA: A LA META']];
  var ROTS = [[-0.45, 2.30, '¿ESTÁS *LOCO*?', 1.25], [2.40, 4.68, 'MARATHON *DES SABLES*', 1.05], [7.30, 9.92, 'CORRIENDO O *CAMINANDO*', 1], [10.0, 12.2, 'MDS *LEGENDARY*', 1.1], [12.26, 14.76, 'EL SÁHARA EN *6 ETAPAS*', 1], [53.74, 57.70, 'UNA *SEMANA* EXTREMA', 1.05], [57.78, 60.88, 'COMIDA Y *AGUA*', 1.1], [60.96, 62.72, 'TODO LO *CARGAS TÚ*', 1.05], [62.80, 69.38, 'CADA GRAMO *CUENTA*', 1.05], [69.46, 73.40, 'EL *CAMPAMENTO*', 1.05], [73.50, 75.98, '¡UNA *LOCURA*!', 1.25], [76.06, 79.64, '¿TE *ATREVERÍAS*?', 1.15], [79.72, null, '¡TE LEO *ABAJO*!', 1.15]];
  // peso (6,5 a 15 kg sin el agua) y agua en los controles: reglamento del MDS Legendary 2027, articulos 16 y 21
  var FICHAS = [[10.35, 12.2, 'SÁHARA MARROQUÍ', null, 384], [21.4, 24.36, 'JEBEL = MONTAÑA'], [24.44, 27.38, 'CALOR EXTREMO', 'rojo'], [28.1, 30.18, 'ERG = MAR DE DUNAS'], [30.24, 33.14, 'PURA NAVEGACIÓN'], [35.92, 39.42, '80 A 90 KM, SEGÚN LA EDICIÓN'], [39.5, 41.76, 'DÍA Y NOCHE', 'tinta'], [44.16, 46.28, '42,2 KM'], [48.36, 50.92, '¡TU MEDALLA!', 'verde'], [59.0, 60.88, 'EL AGUA SE RECARGA EN LOS CONTROLES', null, 388], [64.86, 69.38, 'DE 6,5 A 15 KG, SIN EL AGUA', null, 384]];
  var LLAMADAS = [[62.98, 'SACO DE DORMIR', [0.02, 1.56, -0.22], [270, 500]], [63.32, 'COMIDA', [0.02, 1.36, -0.30], [850, 700]], [63.66, 'EQUIPO OBLIGATORIO', [0.02, 1.17, -0.37], [770, 1290]]];
  function Rotulos(p) {
    var t = p.t,
      H = C.HUD,
      r = [],
      to = C.tomaDe(global.MDS, t);
    ROTS.forEach(function (q, i) {
      if (t >= q[0] && (q[1] == null || t < q[1])) r.push(/*#__PURE__*/React.createElement(H.Rot, {
        key: 'r' + i,
        T: t,
        text: q[2],
        s: q[3],
        cuando: q[0],
        hasta: q[1]
      }));
    });
    ETAPAS.forEach(function (e, i) {
      if (t >= e[0] && t < e[1]) r.push(/*#__PURE__*/React.createElement(H.Etapa, {
        key: 'e' + i,
        T: t,
        num: e[2],
        nombre: e[3],
        k: (t - e[0]) / (e[1] - e[0]),
        cuando: e[0],
        hasta: e[1]
      }));
    });
    FICHAS.forEach(function (q, i) {
      if (t >= q[0] && t < q[1]) r.push(/*#__PURE__*/React.createElement(H.Ficha, {
        key: 'f' + i,
        T: t,
        text: q[2],
        color: q[3],
        y: q[4] || 418,
        cuando: q[0],
        hasta: q[1]
      }));
    });
    if (t >= 4.74 && t < 7.26) r.push(/*#__PURE__*/React.createElement(H.Contador, {
      key: "c",
      T: t,
      a: 250,
      cuando: 4.76,
      corre: [4.86, 5.92],
      hasta: 7.24,
      y: 480
    }));
    if (to.nombre === 'mapa') {
      var cam = to.camEn(t);
      r.push(/*#__PURE__*/React.createElement("svg", {
        key: "pin",
        width: 1080,
        height: 1920,
        style: {
          position: 'absolute',
          left: 0,
          top: 0,
          overflow: 'visible'
        }
      }, RUTA6.map(function (q, i) {
        var y = C.proyectar(cam, [q[0], MAPA(q[0], q[1]) + 7.1, q[1]]);
        return y[2] > 0 && t > to.pinT(i) + 0.1 ? /*#__PURE__*/React.createElement(H.Pin, {
          key: i,
          T: t,
          cuando: to.pinT(i) + 0.1,
          n: i + 1,
          x: y[0],
          y: y[1],
          s: y[3] * 1.62 / 46
        }) : null;
      }).reverse()));
    }
    if (to.nombre === 'cada cosa') {
      var E = to.estado(t, to),
        F = E.actores[0].F;
      LLAMADAS.forEach(function (q, i) {
        if (t < q[0]) return;
        var w = C.proyectar(E.cam, C.pegado(F, 'mochila', q[2]));
        r.push(/*#__PURE__*/React.createElement(H.Llamada, {
          key: 'l' + i,
          T: t,
          cuando: q[0],
          hasta: 64.78,
          text: q[1],
          de: [w[0], w[1]],
          a: q[3]
        }));
      });
    }
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0
      }
    }, r);
  }

  /* ---------------- el sonido: sin musica; pasos en la arena, viento, golpes, fuego (los sintetiza audio.py) ---------------- */
  var SUENA = [['golpe', 0.30, 0.9], ['whoosh', 1.16, 0.5], ['whoosh', 3.70, 0.45], ['whoosh', 4.70, 0.4], ['golpe', 5.92, 0.5], ['whoosh', 12.18, 0.4], ['whoosh', 20.2, 0.4], ['whoosh', 27.4, 0.4], ['whoosh', 41.78, 0.4], ['publico', 48.2, 0.32], ['campana', 50.02, 0.35], ['publico', 51.0, 0.2], ['golpe', 57.89, 0.7], ['golpe', 61.55, 1], ['whoosh', 73.75, 0.6], ['whoosh', 76.02, 0.5], ['fuego', 69.6, 0.35], ['fuego', 71.1, 1]];
  for (var _i = 0; _i < 6; _i++) SUENA.push(['pop', 12.48 + _i * 0.3, 0.45]);
  ENTRAN.forEach(function (e) {
    SUENA.push(['arena', e[0] + VUELO, 0.5]);
  });
  // el viento en cada escena abierta (g), mas fuerte en las crestas y en las tomas lejanas
  [[0, 0.7], [2.3, 1], [7.2, 0.6], [9.9, 0.5], [12.2, 0.8], [15.6, 0.8], [18.3, 0.7], [20.3, 0.7], [24.4, 0.7], [27.4, 1], [30.3, 0.7], [33.2, 0.9], [36.2, 0.8], [39.4, 0.9], [42, 0.7], [44.6, 0.7], [53.7, 1], [57.7, 0.5], [62.75, 0.6], [64.9, 0.9], [67.4, 0.7], [72.2, 0.6], [73.5, 1], [76.4, 0.5], [79, 0.5]].forEach(function (q) {
    SUENA.push(['viento', q[0], q[1]]);
  });
  // las pisadas de una toma: el instante del video en que apoya cada pie, mas suaves cuanto mas lejos esta la camara
  function pasosDe(to) {
    if (to._pasos) return to._pasos;
    var r = to._pasos = [],
      A = to.c && to.c.A;
    if (!A || to.sinPasos) return r;
    if (!to.tau) return r;
    var P = C.pisadas(A, to.tau(to.de), to.tau(to.a)),
      dt = 1 / 120,
      u0 = to.tau(to.de);
    for (var t = to.de + dt; t < to.a; t += dt) {
      var u1 = to.tau(t);
      P.forEach(function (p) {
        if (p.t > u0 && p.t <= u1) {
          var cam = to.estado(t, to).cam,
            d = ve.largo ? ve.largo(sub(cam.p, p.p)) : Math.hypot(cam.p[0] - p.p[0], cam.p[1] - p.p[1], cam.p[2] - p.p[2]);
          r.push(['arena', t, clamp(2.6 / Math.max(1.6, d), 0.05, 1) * (A.v > 2 ? 1 : 0.75)]);
        }
      });
      u0 = u1;
    }
    return r;
  }
  function suena(t, rel) {
    var S = global.REELS && global.REELS.ayudas.sonido,
      to = C.tomaDe(global.MDS, t);
    if (!S || !/\/render/.test(global.location.hash)) return;
    SUENA.concat(pasosDe(to)).forEach(function (q) {
      if (q[1] >= to.de - 0.6 && q[1] < to.a) S(q[0], Math.max(0, rel.vuelta(q[1])), q[2]);
    });
  }
  function Escena(p) {
    var rel = reloj(p.limites, p.durs),
      t = Math.max(0, rel.ida(p.T)),
      voz = global.VOCES && global.VOCES[ID];
    suena(t, rel);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: '#14110F'
      }
    }, /*#__PURE__*/React.createElement(C.Lienzo, {
      video: global.MDS,
      T: t
    }), global.CAPAS_FUERA ? null : /*#__PURE__*/React.createElement(Rotulos, {
      t: t
    }), /*#__PURE__*/React.createElement(global.PS.Subtitulos, {
      T: t,
      voz: voz,
      claves: CLAVES,
      y: 1460
    }));
  }
  var CLAVES = {
    calor: 'rojo',
    extremo: 'rojo',
    medalla: 'verde'
  };
  global.MDS = {
    id: ID,
    tomas: TOMAS,
    toma: toma,
    revelado: {}
  };
  global.MDS_AYUDAS = {
    mano: mano,
    ritmo: ritmo,
    arribaDe: arribaDe,
    voz: voz,
    TOR: TOR,
    OTROS: OTROS,
    corredor: corredor,
    huellas: huellas,
    pisado: pisado,
    sobre: sobre,
    toma: toma
  };
  if (global.REELS && global.CINE.HUD) global.REELS.registrar({
    id: ID,
    titulo: '¿Te atreves al Marathon des Sables? (cine 3D)',
    estilo: 2,
    escenas: ESCENAS.map(function (e, i) {
      var v = global.VOCES && global.VOCES[ID];
      return {
        nombre: e.nombre,
        vo: e.vo,
        dur: v && v.durs ? v.durs[i] : e.dur,
        C: Escena,
        continua: true
      };
    }),
    accion: {
      dur: 2.16,
      pregunta: '¿QUIERES VER MÁS?',
      vo: '¿Quieres ver más videos similares?'
    },
    cierreVo: 'Sígueme para más contenido.'
  });
})(window);
