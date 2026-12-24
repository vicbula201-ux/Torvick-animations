/* GENERADO por compilar.js desde navy-seals-3d.jsx — no editar a mano. */
/* ============================================================
   ASI ENTRENA UN NAVY SEAL (diciembre de 2026) — id: navy-seals-3d
   En el estilo cine y con la voz de Victor. El equipo, las poses y los lugares de la base estan en cine-mando.jsx.
   Datos: "la principal fuerza de operaciones especiales de la Marina" y su especialidad maritima (nsw.navy.mil); la Semana del
   Infierno: cinco dias y medio, unas cuatro horas de sueño EN TOTAL, mas de 200 millas (320 km) corridas (nsw.navy.mil) y mas de
   20 horas de actividad por dia (Wikipedia, BUD/S). Correr hasta 10 millas (16 km) por dia es de la formacion (SOFREP).
   Sin escudos, insignias ni caras reales. El aire que se reutiliza (rebreather) casi no suelta burbujas.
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
    DOS = [['L', 1], ['R', -1]];
  var VERDE = 0x6E7350,
    ARENA = 0xB59C70,
    NEGRO = 0x2A2D33,
    AM = 0xFFC800,
    CERO = function () {
      return 0;
    };
  // Tor en ropa de entrenar: su gorra y su camiseta de siempre, pantalon camuflado y botas
  var PTC = {
    largos: true,
    camo: true,
    botas: true,
    colores: {
      pantalon: VERDE,
      bota: 0x4A3A2A,
      zapato: 0x4A3A2A
    }
  };
  var k = C.kit('navy-seals-3d', PTC),
    Z = k.Z,
    TOR = k.TOR,
    plano = k.plano,
    voz = k.voz;
  function de(o) {
    return Object.assign({}, TOR, o);
  }
  var PELO = [0x2A1C14, 0x4A3322, 0x17110E, 0x3A2A20, 0x6A4A2C],
    CAM = [0x7A8060, 0x3F5470, 0x9A7A52, 0x5E6A4A, 0x4A5A6C];
  // sus compañeros: camiseta oliva, azul o cafe (la blanca se confunde con la piel)
  function otro(i, mas) {
    return Object.assign({
      gorra: false,
      pelo: PELO[i % 5],
      largos: true,
      camo: true,
      botas: true,
      manoL: 'relajada',
      manoR: 'relajada',
      mochila: false,
      dorsal: false,
      polainas: false,
      colores: {
        camiseta: CAM[i % 5],
        pantalon: VERDE,
        bota: 0x4A3A2A
      }
    }, mas || {});
  }
  // con todo el equipo: de tierra (arena o verde) y de agua
  function comando(o) {
    o = o || {};
    var t = o.tela || ARENA;
    return Object.assign({
      gorra: false,
      mono: t,
      camo: true,
      franja: false,
      botas: true,
      rodilleras: true,
      chaleco: o.cha || 0x8A7750,
      casco: 'mando',
      auris: true,
      manoL: 'agarra',
      manoR: 'agarra',
      mochila: false,
      dorsal: false,
      polainas: false,
      colores: {
        camiseta: t,
        manga: t,
        short: t,
        casco: o.cas || 0xB99E70,
        bota: 0x5A452E,
        guantes: 0x4A4436
      }
    }, o.tor ? {
      panuelo: AM
    } : {}, o.mas || {});
  }
  function buzo(o) {
    o = o || {};
    return Object.assign({
      gorra: false,
      mono: NEGRO,
      franja: false,
      neo: 0x23262B,
      buceo: true,
      rebreather: true,
      aletas: true,
      manoL: 'agarra',
      manoR: 'agarra',
      mochila: false,
      dorsal: false,
      polainas: false,
      colores: {
        camiseta: NEGRO,
        manga: NEGRO,
        short: NEGRO,
        guantes: 0x24262B
      }
    }, o.tor ? {
      brazalete: AM
    } : {}, o.mas || {});
  }
  function anfibio(o) {
    return comando(Object.assign({
      tela: VERDE,
      cha: 0x4E5440
    }, o, {
      mas: Object.assign({
        auris: false,
        buceo: true,
        rebreather: true
      }, (o || {}).mas || {})
    }));
  }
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
        parpado: 0.25 + 0.2 * Math.sin(t * 9)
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
    FRIO = function (t) {
      return {
        boca: 'dientes',
        cejas: -0.5,
        alza: 0.4,
        parpado: 0.45 + 0.12 * Math.sin(t * 5)
      };
    },
    CANSA = function (t) {
      return {
        boca: 'abierta',
        abre: 0.45 + 0.35 * Math.sin(t * 7),
        cejas: -0.6,
        alza: 0.5,
        parpado: 0.45
      };
    },
    OJO = function (t) {
      return {
        boca: 'seria',
        cejas: 0.9,
        parpado: 0.18 + 0.8 * C.parpado(t, 0.1)
      };
    };
  function parado(u, o) {
    return C.parado(u, Object.assign({
      ancho: 0.14,
      peso: 0,
      suelo: CERO
    }, o || {}));
  }
  function plaza(a) {
    return function (x, z) {
      return a(x, z);
    };
  }
  // de rodillas sobre una: la otra pierna adelante
  function rodilla(u, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      suelo: CERO
    }, o || {});
    var p = parado(u, o),
      s = C.sitio(o.p, o.rumbo),
      y = function (w) {
        return [w[0], o.suelo(w[0], w[2]) + (w[1] - o.p[1]), w[2]];
      };
    p.o = s.w(0, 0.545 + 0.006 * Math.sin(u * 2), -0.05);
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
  function fusil(ob, id, F, kk, mira) {
    var q = C.fusilEn(F, kk, mira);
    G.fusil(ob, id, q.M);
    return q;
  }
  // el fogonazo del disparo: una chispa corta en la boca del cañon
  function humito(e, p, te, d, s) {
    C.humo(e, p, te, {
      n: 7,
      v: 0.5,
      sem: s,
      dir: mul(d, 0.8),
      tam: 0.5,
      vida: 0.7,
      alfa: 0.28
    });
  }

  /* ---------------- un grupo que va junto: mismo paso, cada uno en su lugar ---------------- */
  function grupo(L, o) {
    o = o || {};
    var al = o.alto || CERO;
    return L.map(function (q, i) {
      var A = C.actor(o.camina ? C.CAMINA : C.CORRE, Object.assign({
        v: o.camina ? 1.35 : 3.1,
        f: o.camina ? 0.90 : 1.42,
        suelo: al,
        ruta: function (s) {
          if (!o.en) return [q[0], q[1] + s];
          var w = C.sitio([o.en[0], 0, o.en[1]], o.rumbo || 0).w(q[0], 0, q[1] + s);
          return [w[0], w[2]];
        },
        fase: o.sueltos ? i * 0.23 : 0
      }, o.A || {}));
      return {
        A: A,
        modelo: q[2],
        lejos: !!q[3],
        sudor: o.sudor,
        cara: q[4] || (i ? undefined : o.cara),
        pose: function (u) {
          var p = C.locomocion(u, A);
          return o.retoca ? o.retoca(p, u, i, A) : p;
        }
      };
    });
  }
  function pasos(figs) {
    return function (to) {
      to.c = {
        A: figs[0].A
      };
    };
  }
  function polvos(figs, o) {
    return function (e, u) {
      figs.forEach(function (f, i) {
        C.polvoPisadas(e, f.A, u, Object.assign({}, o || {}, i ? {
          granos: 1
        } : {}));
      });
    };
  }
  // el bote sobre las cabezas: cada uno pone una mano en la cuerda de afuera y otra debajo del tubo
  function cargaBote(p, l, a) {
    var F = C.esqueleto(p),
      T = C.pegado(F, 'cabeza', [0, 1.868, -0.012]),
      s = C.sitio(T, a),
      n = l > 0 ? 'L' : 'R',
      m = l > 0 ? 'R' : 'L';
    C.lleva(p, n, s.w(l * 0.335, 0.165, 0.03), 1, {
      polo: s.d(l * 0.9, -0.5, 0.25),
      dedos: s.d(-l * 0.10, 0.95, 0.1),
      pulgar: s.d(-l * 0.1, 0, 1).map(function (v) {
        return -v;
      })
    });
    C.lleva(p, m, s.w(-l * 0.245, -0.045, 0.07), 1, {
      polo: s.d(-l * 0.9, -0.4, 0.3),
      dedos: s.d(-l * 0.35, 0.25, -0.9),
      pulgar: s.d(l * 0.9, 0.1, -0.35)
    });
    return p;
  }
  function pontBote(ob, id, Fs, L) {
    var a = [0, 0, 0],
      b = [0, 0, 0],
      na = 0,
      nb = 0,
      c = [0, 0, 0];
    Fs.forEach(function (F, i) {
      var q = C.pegado(F, 'cabeza', [0, 1.868, -0.012]);
      c = add(c, q);
      if (L[i] > 0) {
        a = add(a, q);
        na++;
      } else {
        b = add(b, q);
        nb++;
      }
    });
    c = mul(c, 1 / Fs.length);
    var X = norma(sub(mul(a, 1 / na), mul(b, 1 / nb))),
      Zz = norma(cruz(X, U)),
      Y = cruz(Zz, X);
    G.bote(ob, id, C.Me(add(c, mul(Y, 0.004)), X, Y, Zz));
    return {
      o: c,
      X: X,
      Y: Y,
      Z: Zz
    };
  }

  /* ---------------- los lugares ---------------- */
  function MAR(z, abajo, o) {
    o = o || {};
    return {
      alto: function () {
        return abajo ? -9 : -9;
      },
      centro: [0, z],
      rumbo: 0,
      largo: [-12, 12],
      ancho: [-12, 12],
      paso: 3,
      lejos: 1500,
      suelo: 'pasto',
      arena: 0x0A3A50,
      arena2: 0x124E60,
      propia: false,
      mar: Object.assign({
        y: 0,
        olas: 0.45,
        color: 0x0A3E58,
        color2: 0x2A8EA4,
        abajo: !!abajo,
        centro: [0, z],
        largo: [-18, 18],
        ancho: [-16, 16],
        paso: 0.3,
        lejos: 2600
      }, o)
    };
  }
  function altoD(x, z) {
    var d = Math.max(0, Math.abs(x) - 5);
    return 0.05 * (C.fbm(x / 3 + 4, z / 3, 3) - 0.5) + Math.min(5, 0.05 * d + 0.0016 * d * d) * (0.35 + 1.0 * C.fbm(x / 15 + 9, z / 15, 3));
  }
  function altoB(x, z) {
    var d = Math.max(0, Math.abs(x) - 1.6);
    return 0.10 * (C.fbm(x / 2.4 + 2, z / 2.4, 3) - 0.5) + 0.10 * d * (0.3 + 1.1 * C.fbm(x / 9, z / 9 + 5, 2));
  }
  function desierto(ob, o) {
    o = o || {};
    pon(ob, 'ds-sierra', function () {
      return C.montanas({
        dist: 620,
        alto: 170,
        sem: 21,
        desde: -180,
        hasta: 180,
        tonos: [0xA98A66, 0xCBAE84],
        n: 420,
        hunde: 6
      });
    }, null, L0);
    pon(ob, 'ds-sierra2', function () {
      return C.montanas({
        dist: 330,
        alto: 52,
        sem: 5,
        desde: -180,
        hasta: 180,
        tonos: [0x9A7A56, 0xBE9C70],
        n: 360,
        hunde: 5
      });
    }, null, L0);
    pon(ob, 'ds-piedras', function () {
      return C.piedras(C.regar(150, 7, -26, 26, -40, 46, 0.05, 0.42, function (x) {
        return Math.abs(x) < 3.4;
      }), altoD, {
        tonos: [0xA98C66, 0x8E7352, 0xC0A47C]
      });
    }, null, {
      linea: 0.0010
    });
    pon(ob, 'ds-matas', function () {
      return C.arbustos(C.regar(46, 31, -30, 30, -44, 50, 0.25, 0.65, function (x) {
        return Math.abs(x) < 4.2;
      }), altoD, {
        tonos: [0x8A8450, 0x9C9058, 0x767A48]
      });
    }, null, L0);
    if (o.base) {
      G.carpaM(ob, 'ds-c1', [-8.2, altoD(-8.2, -10), -10], 14);
      G.carpaM(ob, 'ds-c2', [8.6, altoD(8.6, -13), -13], -10);
      G.gaviones(ob, 'ds-g2', [0, 0.1, -21], 0, 16);
      G.cofre(ob, 'ds-k1', [-3.4, 0.0, -4.6], 20);
      G.cofre(ob, 'ds-k2', [-3.5, 0.4, -4.6], 12);
      G.cofre(ob, 'ds-k3', [-4.4, 0, -5.4], -14);
      pon(ob, 'ds-ant', function () {
        return C.juntar([P.cil(0.05, 0.07, 9, 0x6E7680, 3, [0, 4.5, 0], null, 10), P.caja(1.6, 0.04, 0.04, 0x6E7680, 3, [0, 7.6, 0]), P.caja(1.1, 0.04, 0.04, 0x6E7680, 3, [0, 8.4, 0]), P.torno([[0, 0], [0.35, 0.07], [0.6, 0.22], [0.58, 0.24], [0.33, 0.09], [0, 0.02]], 0xE8E4DA, 0, [0.25, 6.2, 0.1], [70, 0, 0], 28)]);
      }, C.Mt([4.6, 0, -16], 0), {
        linea: 0.0012
      });
    }
  }
  function bosque(ob) {
    pon(ob, 'bq-pinos', function () {
      var L = [];
      for (var i = 0; i < 210; i++) {
        var l = azar(i * 1.7) < 0.5 ? -1 : 1,
          x = l * (3.6 + 34 * Math.pow(azar(i * 2.3), 1.4)),
          z = lerp(-60, 34, azar(i * 3.1));
        L.push([x, z, 7 + 8 * azar(i * 5.7), i]);
      }
      return C.bosque(L, altoB);
    }, null, {
      linea: 0.0011
    });
    pon(ob, 'bq-matas', function () {
      return C.matas(4200, 9, -9, 9, -22, 10, altoB, {
        h: [0.10, 0.36],
        tonos: [0x5C7A34, 0x6E8A3E, 0x4A6A30, 0x8A8A4A],
        abre: 0.10,
        evita: function (x) {
          return Math.abs(x) < 0.85;
        }
      });
    }, null, L0);
    pon(ob, 'bq-piedras', function () {
      return C.piedras(C.regar(70, 17, -10, 10, -26, 10, 0.06, 0.55, function (x) {
        return Math.abs(x) < 1.5;
      }), altoB, {
        tonos: [0x7E7C72, 0x94907F, 0x66685E]
      });
    }, null, {
      linea: 0.0010
    });
    pon(ob, 'bq-ramas', function () {
      return C.arbustos(C.regar(60, 23, -14, 14, -34, 12, 0.3, 0.9, function (x) {
        return Math.abs(x) < 2.2;
      }), altoB, {
        tonos: [0x3E6430, 0x54803A, 0x47703A]
      });
    }, null, L0);
  }
  function barraca(ob, o) {
    o = o || {};
    G.cuarto(ob, {
      id: 'ba',
      w: 7.4,
      d: 13,
      h: 3.2,
      muro: 0xC4C9BC,
      zoca: 0x5E6B56,
      piso: 0x9A9C92,
      noche: o.noche,
      apagado: o.apagado
    });
    for (var i = 0; i < 4; i++) {
      G.litera(ob, 'ba-l' + i, [-2.75, 0, 3.0 - i * 2.5], 90, i === 0 && o.vacia);
      G.litera(ob, 'ba-r' + i, [2.75, 0, 3.0 - i * 2.5], -90);
    }
    G.casillero(ob, 'ba-c', [0, 0, -6.2], 0, 6);
  }
  var S = {
    costa: {
      luz: LUZ.seGris,
      lugar: function (q) {
        return C.SITIO.costa(q.z || 0, q.lug);
      },
      obj: function (ob, q) {
        G.costa(ob, q.z || 0, q.co);
      }
    },
    patio: {
      luz: LUZ.sePatio,
      lugar: C.PISO0,
      obj: function (ob, q) {
        G.patio(ob, Object.assign({
          noche: true
        }, q.pa));
      }
    },
    desierto: {
      luz: LUZ.seDesierto,
      lugar: {
        alto: altoD,
        centro: [0, 0],
        rumbo: 0,
        largo: [-16, 16],
        ancho: [-14, 14],
        paso: 0.35,
        lejos: 900,
        arena: 0xD9BC8E,
        arena2: 0xC4A476,
        ondas: 0.12,
        vuela: 0.3
      },
      obj: function (ob, q) {
        desierto(ob, q.ds);
      }
    },
    bosque: {
      luz: LUZ.dorada,
      lugar: {
        alto: altoB,
        centro: [0, -4],
        rumbo: 0,
        largo: [-18, 18],
        ancho: [-14, 14],
        paso: 0.35,
        lejos: 700,
        suelo: 'pasto',
        arena: 0x7A6E48,
        arena2: 0x5E6A38
      },
      obj: function (ob) {
        bosque(ob);
      }
    },
    barraca: {
      luz: LUZ.seCuarto,
      lugar: C.PISO0,
      obj: function (ob, q) {
        barraca(ob, q.ba);
      }
    },
    mar: {
      luz: LUZ.seGris,
      lugar: function (q) {
        return MAR(q.z || 0, false, q.lug);
      },
      obj: function (ob, q, t) {
        if (q.costa !== false) pon(ob, 'mr-sierra', function () {
          return C.montanas({
            dist: 900,
            alto: 120,
            sem: 13,
            desde: 20,
            hasta: 160,
            tonos: [0x6E7F7A, 0x94A098],
            n: 300,
            hunde: 8
          });
        }, null, L0);
      }
    },
    fondo: {
      luz: LUZ.seFondo,
      lugar: function (q) {
        return Object.assign(MAR(q.z || 0, true, Object.assign({
          olas: 0.5,
          color: 0x0A5470,
          color2: 0x4FD0D8
        }, q.lug)), q.alto ? {
          alto: q.alto,
          largo: [-14, 14],
          ancho: [-14, 14],
          paso: 0.5
        } : {});
      },
      obj: function () {}
    },
    nada: {
      luz: LUZ.seCuarto,
      lugar: C.PISO0,
      obj: function () {}
    }
  };
  function toma(a, b, n, s, q) {
    var L = S[s];
    plano(a, b, n, s, Object.assign({
      luz: L.luz
    }, q, {
      lugar: typeof L.lugar === 'function' ? L.lugar(q) : L.lugar,
      sinSitio: true,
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
      lugar: typeof L.lugar === 'function' ? L.lugar(q) : L.lugar,
      sinSitio: true,
      obj: function (ob, u, t, F, qq, ac) {
        L.obj(ob, q, t, u);
        if (q.obj) q.obj(ob, u, t, F, qq, ac);
      }
    }));
  }
  var ola = function (x, z, t, h) {
    return C.ola(x, z, t, h == null ? 0.45 : h);
  };
  // el agua que chorrea de quien acaba de salir
  function chorrea(e, F, u, n, w, k0) {
    for (var i = 0; i < n; i++) {
      var v = 0.55 + 0.5 * azar(i * 3.1),
        c = u / v + azar(i * 1.7),
        kk = Math.floor(c),
        te = (c - kk) * v,
        s = kk * 7.7 + i * 3.3,
        h = ['cabeza', 'torax', 'torax', 'manoL', 'manoR'][Math.floor(azar(s) * 5)],
        q;
      if (h === 'cabeza') q = C.pegado(F, 'cabeza', [(azar(s + 1) - 0.5) * 0.26, 1.60 + 0.12 * azar(s + 2), 0.13 * (azar(s + 3) * 1.6 - 0.6)]);else if (h === 'torax') q = C.pegado(F, 'torax', [(azar(s + 1) - 0.5) * 0.42, 1.02 + 0.25 * azar(s + 2), 0.18]);else q = F[h].o;
      var y = q[1] - 4.9 * te * te;
      if (y > w) e(q[0], y, q[2], 0.0052, 0, 1.6, 1, 0, 0.82, 0.92, 0.98, 0.75 * (k0 == null ? 1 : k0));
    }
  }

  /* ============================================================
     1 · EL GANCHO
     ============================================================ */
  // la cabeza que sale despacio del agua oscura, con el fusil
  (function () {
    var OL = 0.26,
      LG = {
        olas: OL,
        color: 0x0B2C40,
        color2: 0x1F6E84,
        paso: 0.16,
        largo: [-9, 9],
        ancho: [-9, 9]
      };
    function sale(x, z, d, r) {
      return function (u) {
        var p = parado(u, {
          p: [x, lerp(-1.66, -1.27, suave(d, d + 1.75, u)) + 0.5 * ola(x, z, u, OL), z],
          rumbo: r,
          suelo: function () {
            return lerp(-1.66, -1.27, suave(d, d + 1.75, u)) + 0.5 * ola(x, z, u, OL);
          }
        });
        p.pelvis[0] += 8;
        p.torax[0] += 8;
        p.cabeza[0] -= 13;
        return C.conFusil(p, 0.86, norma([Math.sin(r * C.G2R) + 0.16, 0.05, Math.cos(r * C.G2R)]));
      };
    }
    toma(0, 1.98, 'emerge', 'mar', {
      luz: LUZ.seAlba,
      lug: LG,
      figs: [{
        modelo: anfibio({
          tor: true
        }),
        pose: sale(0, 0, -0.55, 6),
        cara: OJO
      }, {
        modelo: anfibio({
          mas: {
            lejos: true
          }
        }),
        lejos: true,
        pose: sale(-1.55, -2.3, 0.15, 10),
        cara: OJO
      }, {
        modelo: anfibio({
          mas: {
            lejos: true
          }
        }),
        lejos: true,
        pose: sale(1.75, -3.2, 0.45, -4),
        cara: OJO
      }],
      obj: function (ob, u, t, F) {
        F.forEach(function (f, i) {
          var r = [6, 10, -4][i] * C.G2R;
          fusil(ob, 'fu' + i, f, 0.86, norma([Math.sin(r) + 0.16, 0.05, Math.cos(r)]));
        });
      },
      polvo: function (e, u, t, F) {
        F.forEach(function (f, i) {
          chorrea(e, f, u, i ? 10 : 26, ola(f.pelvis.o[0], f.pelvis.o[2], u, OL));
        });
      },
      cam: [[0.50, 0.26, 2.75], [0.02, 0.26, 0], [0.22, 0.34, 1.95], [0.03, 0.34, 0], [44, 42], null, null, 0.010]
    });
  })();
  // el bote sobre la cabeza, por la orilla
  var RC = [[0.46, 1.35], [-0.46, 1.35], [0.46, 0], [-0.46, 0], [0.46, -1.35], [-0.46, -1.35]],
    LADO = [1, -1, 1, -1, 1, -1];
  function conBote(x, z, o) {
    o = o || {};
    return grupo(RC.slice(0, o.n || 6).map(function (q, i) {
      return [x + q[0], z + q[1], i ? otro(i, {
        lejos: true,
        manoL: 'abierta',
        manoR: 'abierta'
      }) : de({
        manoL: 'abierta',
        manoR: 'abierta'
      }), i > 0, i ? undefined : o.cara || ESF];
    }), Object.assign({
      alto: C.altoCosta,
      retoca: function (p, u, i) {
        return cargaBote(p, LADO[i], o.rumbo || 0);
      }
    }, o));
  }
  (function () {
    var g = conBote(-9.7, -2, {
      A: {
        v: 3.0,
        f: 1.40
      }
    });
    toma(1.98, 3.88, 'el bote', 'costa', {
      luz: LUZ.seAlba,
      figs: g,
      desde: 1,
      arma: pasos(g),
      paso: 'agua',
      obj: function (ob, u, t, F) {
        pontBote(ob, 'bt', F, LADO);
      },
      polvo: function (e, u, t, F) {
        F.slice(0, 4).forEach(function (f, i) {
          C.pisaAgua(e, f, u + i * 0.1, u, i < 2 ? 34 : 16);
        });
      },
      cam: function (q, t, u, F) {
        var g0 = F[0].pelvis.o;
        return {
          p: [g0[0] + lerp(1.7, 0.5, q), lerp(0.05, 0.28, q), g0[2] + lerp(3.5, 2.75, q)],
          m: [g0[0] - 0.40, 1.02, g0[2] - 0.4],
          fov: 58,
          rola: lerp(-5, 2, q),
          libre: true,
          ap: 0.003,
          foco: 3
        };
      }
    });
  })();
  habla(3.88, 5.64, 'mira este video', 'desierto', {
    ds: {
      base: true
    },
    p: [0, 0, 0],
    modelo: comando({
      tor: true,
      mas: {
        fino: true,
        visor: 'arriba'
      }
    }),
    cara: function () {
      return {
        cejas: 0.45
      };
    },
    retoca: function (p, T, v) {
      p.cabeza[0] += 2;
      p.torax[1] += 3 * Math.sin(T * 1.7);
      return C.conFusil(p, 0);
    },
    obj: function (ob, u, t, F) {
      fusil(ob, 'fu', F[0], 0);
    },
    polvo: function (e, u) {
      C.brisa(e, u, [0, -1], altoD);
    },
    cam: [[0.55, 1.42, 2.55], [0, 1.52, 0], [0.20, 1.50, 2.05], [0, 1.56, 0], 42]
  });

  /* ============================================================
     2 · QUIENES SON
     ============================================================ */
  (function () {
    var L = [[0, 0, comando({
        tor: true,
        mas: {
          visor: 'arriba'
        }
      })], [-1.45, -1.3, comando({
        mas: {
          lejos: true
        }
      }), 1], [1.5, -1.6, comando({
        mas: {
          lejos: true,
          visor: 'arriba'
        }
      }), 1], [-2.9, -3.1, comando({
        mas: {
          lejos: true
        }
      }), 1], [2.95, -3.5, comando({
        mas: {
          lejos: true
        }
      }), 1], [0.15, -4.1, comando({
        mas: {
          lejos: true,
          visor: 'arriba'
        }
      }), 1]],
      g = grupo(L, {
        alto: altoD,
        camina: true,
        sueltos: true,
        cara: OJO,
        retoca: function (p, u, i) {
          return C.conFusil(p, i === 2 ? 0.25 : 0);
        }
      });
    toma(5.64, 8.50, 'la fuerza', 'desierto', {
      ds: {
        base: false
      },
      figs: g,
      desde: 1.2,
      arma: pasos(g),
      sombraR: 5,
      obj: function (ob, u, t, F) {
        F.forEach(function (f, i) {
          fusil(ob, 'fu' + i, f, i === 2 ? 0.25 : 0);
        });
        var q = (t - 5.64) / 2.86;
        C.ponHeli(ob, 'heli', C.Mr([lerp(7.5, -5.5, q), lerp(9.5, 7.6, q), lerp(-34, -7, q)], 10, lerp(-16, -26, q), lerp(9, -7, q)), t, true);
      },
      polvo: function (e, u, t, F) {
        polvos(g, {
          k: 0.9
        })(e, u);
        C.brisa(e, u, [0, 0], altoD);
        for (var i = 0; i < 9; i++) C.humo(e, [lerp(-7, 7, azar(i * 3)), 0.1, -6 - 6 * azar(i * 5)], (u * 0.8 + azar(i)) % 1.6, {
          n: 6,
          v: 2.2,
          sem: i,
          dir: [azar(i) * 3 - 1.5, 0.5, 1.5],
          tam: 5,
          vida: 1.6,
          alfa: 0.22,
          tono: [0.85, 0.72, 0.53]
        });
      },
      cam: function (q, t, u, F) {
        var g0 = F[0].pelvis.o;
        return {
          p: [g0[0] + lerp(-0.95, 0.65, q), lerp(0.34, 0.50, q), g0[2] + lerp(3.6, 3.15, q)],
          m: [g0[0] + 0.05, lerp(1.75, 1.62, q), g0[2]],
          fov: 56,
          rola: lerp(3, -2, q),
          ap: 0.0025
        };
      }
    });
  })();
  // su equipo, sobre la mesa
  toma(8.50, 11.32, 'el equipo', 'desierto', {
    ds: {
      base: true
    },
    luz: Object.assign({}, LUZ.seOcaso, {
      ambK: 0.7
    }),
    figs: [{
      modelo: comando({
        tor: true,
        mas: {
          fino: true
        }
      }),
      cara: function (t) {
        return {
          boca: 'seria',
          cejas: 0.4,
          mira: [0.1, -0.7 + 0.7 * suave(10.2, 10.8, t)],
          parpado: C.parpado(t, 0.3)
        };
      },
      pose: function (u) {
        var kk = suave(1.7, 2.3, u),
          p = parado(u, {
            p: [0, 0, -0.72],
            suelo: altoD
          }),
          s = C.sitio([0, 0, -0.72], 0);
        p.pelvis[0] += 9 * (1 - kk);
        p.torax[0] += 9 * (1 - kk);
        p.cabeza[0] += 12 * (1 - kk) - 4 * kk;
        DOS.forEach(function (n) {
          C.lleva(p, n[0], s.w(n[1] * 0.42, 0.905, 0.40), 1, {
            polo: s.d(n[1], 0.2, -0.6),
            dedos: s.d(n[1] * 0.25, -0.08, 1),
            pulgar: s.d(-n[1], 0, 0.2)
          });
        });
        return p;
      }
    }],
    obj: function (ob, u, t) {
      var y = 0.862;
      pon(ob, 'mesa', function () {
        var L = [P.caja(2.9, 0.045, 0.92, 0x6A4A2C, 0, [0, 0.838, 0]), P.caja(2.7, 0.006, 0.80, 0x4E5440, 2, [0, 0.8635, 0])];
        [-1.3, 1.3].forEach(function (x) {
          [-0.36, 0.36].forEach(function (z) {
            L.push(P.caja(0.07, 0.86, 0.07, 0x5A3E24, 0, [x, 0.42, z]));
          });
        });
        return C.juntar(L);
      }, null, {
        linea: 0.0012
      });
      var H = global.THREE;
      function acosta(p, ry) {
        return new H.Matrix4().makeTranslation(p[0], p[1], p[2]).multiply(new H.Matrix4().makeRotationY(ry * C.G2R)).multiply(new H.Matrix4().makeRotationZ(Math.PI / 2));
      }
      G.fusil(ob, 'fa', acosta([-0.62, y + 0.030, 0.20], 84));
      G.fusil(ob, 'fb', acosta([-0.62, y + 0.030, -0.06], 84));
      G.radio(ob, 'ra', C.Mr([0.50, y + 0.022, 0.18], -90, 12, 0));
      G.radio(ob, 'rb', C.Mr([0.64, y + 0.022, 0.18], -90, 8, 0));
      G.brujula(ob, 'br', C.Mt([0.86, y + 0.002, 0.20], 20, 1.25), 30 + 12 * Math.sin(t * 5));
      G.mapa(ob, 'mp', C.Mt([0.98, y + 0.003, -0.13], -14, 0.72));
      pon(ob, 'cuch', function () {
        return C.juntar([P.caja(0.024, 0.012, 0.115, 0x17130F, 0, [0, 0, -0.06]), P.caja(0.052, 0.014, 0.010, 0x3A3D44, 3, [0, 0, 0]), P.caja(0.026, 0.005, 0.135, 0x9AA3AD, 3, [0, 0, 0.07]), P.cono ? P.cono(0.013, 0.04, 0x9AA3AD, 3, [0, 0, 0.155], [90, 0, 0]) : P.caja(0.014, 0.005, 0.03, 0x9AA3AD, 3, [0, 0, 0.15])]);
      }, C.Mt([0.36, y + 0.010, 0.20], 24, 1.15), {
        linea: 0.0009
      });
    },
    cam: function (q, t) {
      var e = suave(0, 0.62, q),
        f = suave(0.55, 1, q);
      return {
        p: [lerp(lerp(-1.25, 0.75, e), 0.15, f), lerp(lerp(1.50, 1.42, e), 1.42, f), lerp(lerp(1.15, 1.05, e), 2.15, f)],
        m: [lerp(lerp(-0.62, 0.62, e), 0, f), lerp(0.88, 1.36, f), lerp(0.10, -0.55, f)],
        fov: lerp(50, 48, f),
        libre: true,
        ap: 0.006
      };
    }
  });

  /* ============================================================
     3 · MAR, AIRE, TIERRA Y BAJO EL AGUA
     ============================================================ */
  (function () {
    var L = [[0, 0, comando({
        tor: true,
        tela: VERDE,
        cha: 0x4E5440,
        cas: 0x6E7350,
        mas: {
          visor: 'abajo'
        }
      })], [0.75, -1.25, comando({
        tela: VERDE,
        cha: 0x4E5440,
        cas: 0x6E7350,
        mas: {
          visor: 'abajo',
          lejos: true
        }
      }), 1], [-0.55, -2.5, comando({
        tela: VERDE,
        cha: 0x4E5440,
        cas: 0x6E7350,
        mas: {
          visor: 'abajo',
          lejos: true
        }
      }), 1], [0.55, -3.8, comando({
        tela: VERDE,
        cha: 0x4E5440,
        cas: 0x6E7350,
        mas: {
          visor: 'abajo',
          lejos: true
        }
      }), 1]],
      g = grupo(L, {
        alto: altoB,
        camina: true,
        sueltos: true,
        cara: SER,
        A: {
          v: 1.1,
          f: 0.78
        },
        retoca: function (p, u, i) {
          p.torax[0] += 6;
          p.cabeza[0] -= 4;
          return C.conFusil(p, 0.8, [0.05 * (i % 2 ? 1 : -1), -0.12, 1]);
        }
      });
    toma(11.32, 12.80, 'de noche', 'bosque', {
      luz: Object.assign({}, LUZ.seNoche, {
        solK: 1.0,
        dens: 0.02
      }),
      figs: g,
      desde: 2,
      arma: pasos(g),
      paso: 'pasto',
      obj: function (ob, u, t, F) {
        F.forEach(function (f, i) {
          fusil(ob, 'fu' + i, f, 0.8, [0.05 * (i % 2 ? 1 : -1), -0.12, 1]);
        });
      },
      luces: function (F) {
        return F.slice(0, 2).map(function (f) {
          return {
            p: C.pegado(f, 'cabeza', [0, 1.69, 0.34]),
            alcance: 0.9,
            color: 0x7CFFB0,
            k: 0.9
          };
        });
      },
      cam: function (q, t, u, F) {
        var g0 = F[0].pelvis.o;
        return {
          p: [g0[0] - lerp(0.75, 0.45, q), 1.18, g0[2] + lerp(2.7, 2.15, q)],
          m: [g0[0] + 0.08, 1.48, g0[2] - 0.2],
          fov: 48,
          ap: 0.005
        };
      }
    });
  })();
  // la lancha que salta la ola
  function enLancha(ob, id, z, t, v, o) {
    var o2 = o || {},
      zz = z + v * t,
      y = 0.22 + 0.30 * Math.sin(t * 4.1 + (o2.fa || 0)),
      x = o2.x || 0,
      M = C.Mr([x, y, zz], -5 - 7 * Math.cos(t * 4.1 + (o2.fa || 0)), 0, 3 * Math.sin(t * 2.3));
    G.lancha(ob, id, M);
    return M;
  }
  function MxP(M, p) {
    var e = M.elements;
    return [e[0] * p[0] + e[4] * p[1] + e[8] * p[2] + e[12], e[1] * p[0] + e[5] * p[1] + e[9] * p[2] + e[13], e[2] * p[0] + e[6] * p[1] + e[10] * p[2] + e[14]];
  }
  function estela(e, u, z, v, x) {
    for (var i = 0; i < 26; i++) {
      var te = (u * 3 + i / 26) % 1 * 0.8,
        s = Math.floor(u * 3 + i / 26) * 31 + i,
        l = i % 2 ? 1 : -1,
        zz = z + v * (u - te);
      C.salpica(e, [x + l * (0.95 + 0.25 * azar(s)), 0.18, zz + 2.6 - 3.4 * azar(s + 1)], te, {
        sem: s,
        n: 9,
        v: 3.0,
        dir: [l * 1.0, 0.75, 0.35],
        bruma: 2,
        tam: 1.4
      });
    }
  }
  (function () {
    var V = 11,
      base = function (u) {
        return C.Mr([0, 0.22 + 0.30 * Math.sin(u * 4.1), V * u], -5 - 7 * Math.cos(u * 4.1), 0, 3 * Math.sin(u * 2.3));
      },
      PU = [[0.42, 0.13, 1.35], [-0.45, 0.13, 1.20], [0.0, 0.13, -0.10], [0.62, 0.13, -1.55], [-0.62, 0.13, -1.75]];
    toma(12.80, 13.94, 'mar', 'mar', {
      luz: LUZ.seOcaso,
      z: 8,
      lug: {
        olas: 0.6
      },
      figs: PU.map(function (q, i) {
        return {
          modelo: comando({
            tor: !i,
            tela: VERDE,
            cha: 0x4E5440,
            cas: 0x6E7350,
            mas: i ? {
              lejos: true
            } : {}
          }),
          lejos: i > 0,
          cara: OJO,
          pose: function (u) {
            var w = MxP(base(u), q),
              p = parado(u, {
                p: w,
                suelo: function () {
                  return w[1];
                },
                ancho: 0.22
              });
            p.o[1] -= 0.14;
            p.pelvis[0] += 12;
            p.torax[0] += 8;
            p.cabeza[0] -= 14;
            if (i === 2) {
              DOS.forEach(function (n) {
                C.lleva(p, n[0], MxP(base(u), [n[1] * 0.17, 1.42, 0.38]), 1, {
                  polo: [n[1] * 0.7, -1, -0.2],
                  dedos: [0, 0.2, 1],
                  pulgar: [-n[1], 0.3, 0]
                });
              });
              return p;
            }
            return C.conFusil(p, i < 2 ? 0.72 : 0.1, [i ? -0.25 : 0.12, 0.02, 1]);
          }
        };
      }),
      obj: function (ob, u, t, F) {
        G.lancha(ob, 'la', base(u));
        F.forEach(function (f, i) {
          if (i !== 2) fusil(ob, 'fu' + i, f, i < 2 ? 0.72 : 0.1, [i ? -0.25 : 0.12, 0.02, 1]);
        });
        enLancha(ob, 'lb', -13, u, V, {
          x: -7.5,
          fa: 1.2
        });
      },
      polvo: function (e, u) {
        estela(e, u, 0, V, 0);
        estela(e, u, -13, V, -7.5);
      },
      cam: function (q, t, u) {
        return {
          p: [lerp(5.6, 4.7, q), lerp(2.3, 1.7, q), V * u + lerp(6.6, 5.6, q)],
          m: [-0.1, 1.12, V * u + 0.55],
          fov: 50,
          rola: lerp(-6, 3, q),
          ap: 0.002,
          libre: true
        };
      },
      sombra: function (F) {
        return [0, 0, F[0].pelvis.o[2], 5];
      }
    });
  })();
  // el paracaidas
  (function () {
    var PP = [[0, 0, 0, 1], [-9, 4.5, -13, 0], [10, 7, -19, 0]],
      pos = function (q, u) {
        return [q[0] + 0.5 * Math.sin(u * 1.1 + q[2]), 60 + q[1] - 3.2 * u, q[2] + 5.5 * u];
      };
    toma(13.94, 14.64, 'aire', 'mar', {
      luz: Object.assign({}, LUZ.dia, {
        dens: 0.0012
      }),
      figs: PP.map(function (q, i) {
        return {
          modelo: comando({
            tor: !i,
            mas: i ? {
              lejos: true
            } : {
              visor: 'arriba'
            }
          }),
          lejos: i > 0,
          cara: function (t) {
            return {
              boca: 'dientes',
              cejas: 0.5,
              parpado: 0
            };
          },
          pose: function (u) {
            var o = pos(q, u),
              s = C.sitio(o, 0),
              w = 4 * Math.sin(u * 2.4 + i),
              p = {
                o: o,
                rumbo: 0,
                pelvis: [-14, w, 0],
                abdomen: [6, 0, 0],
                torax: [6, 0, w * 0.4],
                cuello: [4, 0, 0],
                cabeza: [10, 0, 0],
                hombroL: 18,
                hombroR: 18
              };
            DOS.forEach(function (n) {
              var l = n[1];
              p['pie' + n[0]] = {
                p: s.w(l * 0.15, -0.70 + (l > 0 ? 0.06 : 0), 0.30 + 0.05 * Math.sin(u * 3 + l)),
                cab: 24,
                polo: s.d(l * 0.2, 0.3, 1)
              };
              C.agarraBarra(p, n[0], s.w(l * 0.235, 1.02, 0.04), s.d(l, -0.5, 0.1), s.d(-l * 0.2, 0.2, 1), s.d(-l, 0, 0.2));
            });
            return p;
          }
        };
      }),
      obj: function (ob, u, t, F) {
        F.forEach(function (f, i) {
          G.paracaidas(ob, 'pc' + i, C.Mr(C.pegado(f, 'torax', [0, 1.40, 0.0]), -6, 0, 3 * Math.sin(u * 2.4 + i)));
        });
      },
      cam: function (q, t, u) {
        var o = pos(PP[0], u);
        return {
          p: [o[0] + lerp(1.7, 1.0, q), o[1] - lerp(1.6, 1.1, q), o[2] + lerp(4.6, 4.0, q)],
          m: [o[0] - 0.1, o[1] + 1.7, o[2]],
          fov: 66,
          rola: lerp(8, 2, q),
          libre: true,
          ap: 0.0015
        };
      },
      sombra: function (F) {
        var o = F[0].pelvis.o;
        return [o[0], o[1] - 1, o[2], 4];
      }
    });
  })();
  (function () {
    var L = [[0, 0, comando({
        tor: true
      })], [-1.3, -1.7, comando({
        mas: {
          lejos: true
        }
      }), 1], [1.4, -2.3, comando({
        mas: {
          lejos: true
        }
      }), 1]],
      g = grupo(L, {
        alto: altoD,
        sueltos: true,
        cara: ESF,
        A: {
          v: 3.4,
          f: 1.42
        },
        retoca: function (p, u, i) {
          return C.conFusil(p, 0.12);
        }
      });
    toma(14.64, 15.48, 'tierra', 'desierto', {
      figs: g,
      desde: 1,
      arma: pasos(g),
      luz: Object.assign({}, LUZ.dorada),
      obj: function (ob, u, t, F) {
        F.forEach(function (f, i) {
          fusil(ob, 'fu' + i, f, 0.12);
        });
      },
      polvo: polvos(g, {
        k: 1.8
      }),
      cam: function (q, t, u, F) {
        var g0 = F[0].pelvis.o;
        return {
          p: [g0[0] + lerp(1.5, 1.0, q), 0.42, g0[2] + lerp(3.3, 2.6, q)],
          m: [g0[0], 1.15, g0[2]],
          fov: 56,
          rola: -4,
          ap: 0.003
        };
      }
    });
  })();
  // de espaldas al agua
  (function () {
    var OL = 0.30,
      by = function (u) {
        return 0.5 * ola(0, 0, u, OL) - 0.05;
      },
      B = function (x, u) {
        return C.Mt([x, by(u), 0], 90);
      };
    function cae(z, d, i) {
      return function (u) {
        var y = by(u) + 0.49,
          ex = Math.max(0, (u - d) / 0.62),
          e = ex < 0.8 ? ex : 1 - 0.2 * Math.exp(-(ex - 0.8) / 0.2),
          a = lerp(0, 128, e * e) + 5 * suave(d - 0.35, d - 0.05, u),
          aa = a * C.G2R,
          X = [0, 0, -1],
          Y = [-Math.sin(aa), Math.cos(aa), 0],
          Zz = cruz(X, Y),
          c = [0.30 - 0.42 * suave(0, 0.5, e) - 0.55 * e * e, y + 0.13 - 1.55 * e * e * e, z],
          w = function (x, yy, zz) {
            return add(c, add(add(mul(X, x), mul(Y, yy)), mul(Zz, zz)));
          },
          p = {
            choca: false,
            o: c,
            ejes: {
              X: X,
              Y: Y,
              Z: Zz
            },
            pelvis: [0, 0, 0],
            abdomen: [6, 0, 0],
            torax: [6, 0, 0],
            cuello: [6, 0, 0],
            cabeza: [8, 0, 0]
          };
        DOS.forEach(function (n) {
          var s = n[1];
          p['pie' + n[0]] = {
            p: w(s * 0.13, -0.36 + 0.10 * e, 0.42),
            cab: -2,
            polo: norma(add(mul(Zz, 1), mul(Y, 0.6)))
          };
        });
        var F = C.esqueleto(p),
          T = F.torax;
        C.lleva(p, 'R', C.pegado(F, 'cabeza', [-0.052, 1.676, 0.196]), 1, {
          polo: norma(add(mul(T.X, -0.8), mul(T.Y, -0.8))),
          dedos: norma(add(mul(T.X, 0.5), mul(T.Y, 0.85))),
          pulgar: norma(add(mul(T.X, -0.85), mul(T.Y, 0.5)))
        });
        C.lleva(p, 'L', C.pegado(F, 'torax', [0.030, 1.290, 0.262]), 1, {
          polo: norma(add(mul(T.X, 1), add(mul(T.Y, 0.05), mul(T.Z, 0.15)))),
          dedos: norma(add(mul(T.X, -1), mul(T.Y, 0.2))),
          pulgar: T.Y
        });
        return p;
      };
    }
    var QU = [[0.80, 1.75, 0], [-0.32, 2.12, 1], [-1.36, 2.42, 2]];
    toma(15.48, 18.40, 'de espaldas', 'mar', {
      luz: Object.assign({}, LUZ.dia, {
        sol: [0.62, 0.50, 0.60],
        dens: 0.0014
      }),
      lug: {
        olas: OL,
        color: 0x0B3A54,
        color2: 0x2A8CA0,
        paso: 0.2
      },
      figs: QU.map(function (q, i) {
        return {
          modelo: buzo({
            tor: !i,
            mas: Object.assign({
              manoL: 'abierta',
              manoR: 'abierta'
            }, i ? {
              lejos: true
            } : {})
          }),
          lejos: i > 0,
          cara: OJO,
          pose: cae(q[0], q[1], i)
        };
      }),
      obj: function (ob, u) {
        G.bote(ob, 'bt', C.Mt([0.98, by(u), 0], 0));
      },
      polvo: function (e, u) {
        QU.forEach(function (q, i) {
          C.salpica(e, [-0.85, 0.05, q[0]], u - q[1] - 0.52, {
            sem: i * 5 + 3,
            n: 150,
            v: 3.9,
            dir: [-0.25, 0.8, 0],
            bruma: 14,
            tam: 1.3,
            vida: 1.0
          });
        });
      },
      luces: function () {
        return [{
          p: [1.7, 1.9, 2.5],
          alcance: 4.5,
          color: 0xFFE2B8,
          k: 1.15
        }];
      },
      cam: [[2.60, 1.62, 4.05], [0.02, 1.00, 0.30], [1.35, 1.45, 4.55], [-0.62, 0.62, 0.40], 47, null, null, 0.014],
      sombra: function () {
        return [0, 0, 0, 2.6];
      }
    });
  })();
  var FON = function (x, z) {
    return -6.2 + 1.5 * C.fbm(x / 6 + 3, z / 6, 3) + 0.03 * x * x * 0.2;
  };
  function peces(ob, u, o) {
    o = o || [0, -2.6, 6];
    pon(ob, 'pez', function () {
      return C.juntar([{
        geo: new global.THREE.SphereGeometry(1, 12, 8),
        color: 0xC9D6DC,
        tipo: 12,
        s: [0.018, 0.045, 0.11]
      }, P.caja(0.006, 0.07, 0.05, 0x8FA6B0, 0, [0, 0, -0.12])]);
    }, C.Mt([0, -50, 0], 0), L0);
    for (var i = 0; i < 26; i++) {
      var a = u * 0.35 + i * 0.24,
        r = 2.4 + 1.1 * azar(i);
      pon(ob, 'pz' + i, function () {}, C.Mt([o[0] + r * Math.cos(a), o[1] + 0.7 * (azar(i * 3) - 0.5) + 0.15 * Math.sin(u * 2 + i), o[2] + r * Math.sin(a)], -a / C.G2R), {
        g: 'pez',
        linea: 0,
        sombra: false
      });
    }
  }
  function burbujas(e, u, p, n, k0) {
    for (var i = 0; i < n; i++) {
      var v = 1.0 + 0.8 * azar(i * 3),
        c = u / v + azar(i * 1.3),
        q = Math.floor(c),
        te = (c - q) * v,
        s = q * 9 + i;
      e(p[0] + (azar(s) - 0.5) * 0.9 + 0.05 * Math.sin(u * 5 + i), p[1] + 1.3 * te + (azar(s + 2) - 0.5) * 0.6, p[2] + (azar(s + 1) - 0.5) * 0.9, 0.007 + 0.012 * azar(s + 3), 0, 1, 0.4, 0, 0.85, 0.97, 1, 0.55 * (k0 == null ? 1 : k0) * (1 - te / v));
    }
  }
  function particulas(e, u, c) {
    for (var i = 0; i < 150; i++) e(c[0] + (azar(i * 1.1) - 0.5) * 9, c[1] + (azar(i * 2.3) - 0.5) * 5 + 0.1 * Math.sin(u + i), c[2] + (azar(i * 3.7) - 0.5) * 9, 0.004, 0, 1, 0.3, 0, 0.75, 0.92, 0.95, 0.32);
  }
  (function () {
    var PZ = function (u) {
      return [0, -2.1 - 0.25 * u, 1.0 * u];
    };
    toma(18.40, 19.86, 'bajo el agua', 'fondo', {
      alto: FON,
      figs: [{
        modelo: buzo({
          tor: true,
          mas: {
            fino: true
          }
        }),
        cara: OJO,
        pose: function (u) {
          return C.buzo(u, {
            p: PZ(u),
            dir: norma([0.05, lerp(-0.45, -0.12, suave(0, 1.2, u)), 1]),
            f: 0.8,
            rol: lerp(24, 4, suave(0, 1.3, u))
          });
        }
      }],
      obj: function (ob, u, t, F) {
        tablilla(ob, 'tb', F[0]);
        G.algas(ob, 'al', [[-2.6, 3.5, 3.4, 0], [-3.1, 4.6, 4.2, 1], [2.9, 5.2, 3.8, 2], [3.5, 3.0, 3.0, 3], [-1.9, 7.5, 3.6, 4], [2.1, 8.5, 4.2, 5], [-4.2, 7.0, 4.4, 6]], FON);
        peces(ob, u, [1.4, -2.2, -3.2]);
      },
      polvo: function (e, u, t, F) {
        particulas(e, u, PZ(u));
        burbujas(e, u, add(PZ(u), [0, 0.5, -0.5]), 60, 1 - suave(0.3, 1.2, u));
      },
      cam: function (q, t, u) {
        var o = PZ(u);
        return {
          p: [o[0] + lerp(1.55, 0.85, q), o[1] + lerp(0.10, -0.25, q), o[2] + lerp(2.35, 2.55, q)],
          m: [o[0], o[1] + 0.05, o[2] + 0.40],
          fov: 54,
          rola: lerp(-8, 0, q),
          libre: true,
          ap: 0.004
        };
      },
      sombra: function (F) {
        return add(PZ(0.7), [0, 0, 0]).concat([2.6]);
      }
    });
    var TR = [[0, 0, 0, 0], [-1.35, 0.35, -1.5, 0.3], [1.45, 0.15, -1.9, 0.6]],
      P3 = function (q, u) {
        return [q[0], -4.1 + q[1], q[2] + 0.95 * u];
      };
    toma(19.86, 21.69, 'debajo del barco', 'fondo', {
      alto: function (x, z) {
        return FON(x, z) - 2.6;
      },
      lug: {
        olas: 0.35
      },
      figs: TR.map(function (q, i) {
        return {
          modelo: buzo({
            tor: !i,
            mas: i ? {
              lejos: true
            } : {}
          }),
          lejos: i > 0,
          cara: OJO,
          pose: function (u) {
            return C.buzo(u + q[3], {
              p: P3(q, u),
              dir: [0, 0.10, 1],
              f: 0.75,
              fase: q[3]
            });
          }
        };
      }),
      obj: function (ob, u, t, F) {
        F.forEach(function (f, i) {
          tablilla(ob, 'tb' + i, f);
        });
        G.barco(ob, 'bar', [1.6, 0.15, 14], 8);
        peces(ob, u, [-3.4, -5.4, 5]);
      },
      polvo: function (e, u) {
        particulas(e, u, [0, -4, 1.5]);
      },
      cam: function (q, t, u) {
        return {
          p: [lerp(-2.9, -2.2, q), lerp(-5.0, -4.7, q), lerp(4.6, 5.0, q)],
          m: [lerp(0.35, 0.45, q), lerp(-3.55, -3.45, q), lerp(0.6, 1.2, q)],
          fov: 58,
          rola: lerp(6, -2, q),
          libre: true,
          ap: 0.002
        };
      },
      luces: function (F) {
        var o = F[0].pelvis.o;
        return [{
          p: [o[0] - 1.6, o[1] - 0.5, o[2] + 2.0],
          alcance: 4.2,
          color: 0x9FE4EE,
          k: 1.7
        }];
      },
      sombra: function () {
        return [0, -4, 0.6, 3.6];
      }
    });
  })();
  // la tablilla con la brujula que lleva el buzo entre las manos
  function tablilla(ob, id, F) {
    var a = C.enPuno(F, 'L').o,
      b = C.enPuno(F, 'R').o,
      X = norma(sub(a, b)),
      Zz = norma(sub(F.torax.Y, mul(X, ve.dot(F.torax.Y, X)))),
      Y = cruz(Zz, X),
      o = add(mul(add(a, b), 0.5), mul(Zz, 0.0));
    pon(ob, id, function () {
      return C.juntar([P.blando([0, 0, 0.02], [0.165, 0.011, 0.085], 0.012, 0x24262B, 0), P.cil(0.044, 0.044, 0.022, 0x3A3D44, 0, [0, 0.018, 0.03], null, 28), P.cil(0.038, 0.038, 0.004, 0x8FFFC0, 7, [0, 0.030, 0.03], null, 28), P.caja(0.005, 0.003, 0.06, 0xD9362B, 7, [0, 0.0335, 0.03]), P.caja(0.05, 0.004, 0.03, 0xFFC800, 7, [0.085, 0.014, 0.03])]);
    }, C.Me(o, X, Y, Zz), {
      g: 'tablilla',
      linea: 0.0010
    });
  }

  /* ============================================================
     4 · UN DIA NORMAL
     ============================================================ */
  function sala(ob, o) {
    o = o || {};
    G.cuarto(ob, {
      id: 'sa',
      w: 8.4,
      d: 10,
      h: 3.3,
      muro: 0xAEB9BE,
      zoca: 0x3E5566,
      piso: 0x86898C,
      noche: o.noche
    });
    G.casillero(ob, 'sa-c', [-3.0, 0, -4.68], 0, 4);
    G.cofre(ob, 'sa-k', [3.3, 0, -4.3], 0);
    G.cofre(ob, 'sa-k2', [3.3, 0.41, -4.3], 6);
  }
  S.sala = {
    luz: LUZ.seCuarto,
    lugar: C.PISO0,
    obj: function (ob, q) {
      sala(ob, q.sa);
    }
  };
  var DIA = ['ENTRENAR', 'DESAYUNO', 'CORRER', 'PLAYA', 'TÁCTICA', 'PLANIFICAR'];
  // la pizarra: el titulo y los renglones que van entrando de a uno
  function pizarra(ob, t, cuando, paso, p, ry, K) {
    K = K || 1;
    var T = C.senal('ps-t', [['UN DÍA NORMAL', 0.62, '#FFD400', '', 0.52]], 1.62, 0.26, {
      y: 0,
      postes: 0,
      fondo: '#14110F',
      borde: null
    });
    pon(ob, 'ps-f', function () {
      return C.juntar([P.caja(1.86, 1.86, 0.05, 0x2B3550, 0, [0, 0, -0.045]), P.caja(1.94, 0.06, 0.09, 0x9A7044, 0, [0, 0.95, -0.03]), P.caja(1.94, 0.06, 0.09, 0x9A7044, 0, [0, -0.95, -0.03]), P.caja(0.06, 1.94, 0.09, 0x9A7044, 0, [0.95, 0, -0.03]), P.caja(0.06, 1.94, 0.09, 0x9A7044, 0, [-0.95, 0, -0.03])]);
    }, C.Mt(p, ry, K), {
      linea: 0.0012
    });
    var s = C.sitio(p, ry);
    C.ponSenal(ob, 'ps-t', T, s.w(0, 0.60 * K, 0), ry, K);
    DIA.forEach(function (n, i) {
      var e = clamp((t - cuando - i * paso) / 0.26, 0, 1);
      if (e <= 0) return;
      var kk = 1 + 0.14 * Math.sin(Math.PI * e) - (1 - e),
        Se = C.senal('ps' + i, [[i + 1 + '  ' + n, 0.66, '#14110F', '', 0.52]], 1.62, 0.205, {
          y: -0.1025,
          postes: 0,
          fondo: '#FBF8F1',
          borde: null
        });
      C.ponSenal(ob, 'ps' + i, Se, s.w(lerp(0.16, 0, e) * K, (0.425 - i * 0.238) * K, 0.004), ry, Math.max(0.02, kk) * K);
    });
  }
  habla(21.69, 24.55, 'un dia', 'sala', {
    p: [-0.34, 0, 0.55],
    rumbo: 6,
    modelo: {
      fino: true
    },
    gesto: 'explica',
    obj: function (ob, u, t) {
      pizarra(ob, t, 99, 0.3, [0.40, 1.92, -1.25], -6, 0.74);
    },
    cam: [[0.05, 1.46, 4.05], [0.02, 1.46, 0], [0.02, 1.50, 3.55], [0.02, 1.52, 0], 46]
  });
  toma(24.55, 26.87, 'la lista', 'sala', {
    figs: [],
    obj: function (ob, u, t) {
      pizarra(ob, t, 24.68, 0.26, [0.40, 1.92, -1.25], -6, 0.74);
    },
    sombra: function () {
      return [0.4, 1, -1.2, 2.5];
    },
    cam: [[-0.35, 1.52, 2.35], [0.36, 1.72, -1.25], [0.45, 1.68, 1.75], [0.40, 1.74, -1.25], 44]
  });

  /* ============================================================
     5 · LAS CUATRO Y MEDIA
     ============================================================ */
  var LIT = [2.62, 1.36, 0.5];
  function despertador(ob, t) {
    var on = t >= 28.24,
      te = on ? 0.010 * Math.sin(t * 95) * (1 - suave(29.1, 29.5, t)) : 0,
      S1 = C.senal(on ? 'dsp1' : 'dsp0', [[on ? '04:30' : '04:29', 0.62, '#FF4A3A', '', 0.54]], 0.30, 0.125, {
        y: 0,
        postes: 0,
        fondo: '#1A0B0A',
        borde: null,
        marco: 0
      }),
      p = [1.05 + te, 1.03 + 0.4 * Math.abs(te), 2.05],
      ry = -26;
    pon(ob, 'mesita', function () {
      return C.juntar([P.caja(0.55, 1.0, 0.45, 0x5E7288, 0, [0, 0.5, 0]), P.caja(0.59, 0.03, 0.49, 0x6C829A, 0, [0, 1.0, 0]), P.caja(0.46, 0.38, 0.02, 0x6C829A, 0, [0, 0.72, 0.23]), P.caja(0.10, 0.03, 0.04, 0xB9BEC6, 3, [0, 0.80, 0.25])]);
    }, C.Mt([1.05, 0, 2.0], ry), {
      linea: 0.0012
    });
    pon(ob, 'despF', function () {
      return C.juntar([P.blando([0, 0.085, 0], [0.185, 0.085, 0.075], 0.03, 0x24262B, 12), P.caja(0.12, 0.022, 0.05, 0xFFC800, 0, [0, 0.178, 0])]);
    }, C.Mt(p, ry), {
      linea: 0.0012
    });
    C.ponSenal(ob, 'despS', S1, C.sitio(p, ry).w(0, 0.025, 0.082), ry, 1);
  }
  function duerme(i, l, z, alza) {
    var alto = l[1];
    return function (u, to) {
      var q = alza ? alza(u) : 0,
        s = C.sitio([l[0], alto, z], l[0] > 0 ? -90 : 90),
        a = C.rodando(u, {
          p: s.w(0, 0.155, 0.03),
          rumbo: l[0] > 0 ? 90 : -90,
          giro: 0
        });
      a.o[1] += 0.006 * Math.sin(u * 1.6 + i);
      a.cuello[0] = 12;
      a.cabeza[0] = 10;
      if (q <= 0) return a;
      var b = C.abdominal(u, {
        p: s.w(0, 0.165, 0.03),
        rumbo: l[0] > 0 ? -90 : 90,
        k: 1
      });
      b.pieL.p = a.pieL.p.slice();
      b.pieR.p = a.pieR.p.slice();
      b.pieL.cab = b.pieR.cab = -70;
      return C.mezclaPose(a, b, q);
    };
  }
  function cama(alza) {
    return [[LIT, 0.5, 0], [[-LIT[0], 0.40, 0], 0.5, 1], [[-LIT[0], 1.36, 0], -2.0, 2], [[LIT[0], 0.40, 0], -2.0, 3]].map(function (q, i) {
      return {
        modelo: i ? otro(i, {
          lejos: true,
          manoL: 'abierta',
          manoR: 'abierta'
        }) : de({
          manoL: 'abierta',
          manoR: 'abierta'
        }),
        lejos: i > 0,
        cara: function (t) {
          return t < 28.42 + i * 0.05 ? {
            boca: 'seria',
            cejas: 0,
            parpado: 1
          } : {
            boca: 'o',
            abre: 0.6,
            cejas: -0.5,
            alza: 0.9,
            parpado: 0
          };
        },
        pose: duerme(i, q[0], q[1], alza ? function (u) {
          return suave(0.24 + i * 0.05, 0.62 + i * 0.05, u);
        } : null)
      };
    });
  }
  toma(26.87, 28.20, 'duermen', 'barraca', {
    luz: Object.assign({}, LUZ.seNoche, {
      sol: [-0.55, 0.62, 0.30],
      solK: 1.05,
      ambK: 0.95
    }),
    ba: {
      noche: true,
      apagado: true
    },
    figs: cama(),
    obj: function (ob, u, t) {
      despertador(ob, t);
    },
    luces: function () {
      return [{
        p: [1.0, 1.25, 2.55],
        alcance: 1.6,
        color: 0xFF4A3A,
        k: 0.45
      }];
    },
    cam: [[0.10, 1.60, 3.95], [1.50, 1.06, 0.8], [0.25, 1.58, 3.55], [1.55, 1.10, 0.8], 50]
  });
  toma(28.20, 29.62, 'las cuatro y media', 'barraca', {
    ba: {
      noche: true
    },
    figs: cama(true),
    obj: function (ob, u, t) {
      despertador(ob, t);
    },
    cam: function (q, t) {
      var e = suave(0.30, 0.75, q),
        m = C.mano(t, 0.012 + 0.03 * (1 - e), 3);
      return {
        p: add([lerp(0.52, 0.30, e), lerp(1.22, 1.72, e), lerp(3.72, 3.35, e)], m),
        m: [lerp(1.05, 2.28, e), lerp(1.16, 1.70, e), lerp(2.0, 0.55, e)],
        fov: lerp(34, 48, e),
        foco: lerp(1.75, 3.1, e),
        ap: 0.012,
        libre: true
      };
    }
  });
  // el patio, con todo el grupo
  function fila(nx, nz, dx, dz, z0) {
    var L = [];
    for (var j = 0; j < nz; j++) for (var i = 0; i < nx; i++) {
      var l = i % 2 ? -1 : 1,
        x = Math.ceil(i / 2) * l * dx;
      L.push([x, z0 - j * dz, i + j * nx]);
    }
    return L;
  }
  (function () {
    var L = fila(3, 3, 1.25, 1.6, 0).map(function (q) {
        return [q[0], q[1], q[2] ? otro(q[2], {
          lejos: true
        }) : de({}), q[2] > 0];
      }),
      g = grupo(L, {
        cara: ESF,
        A: {
          v: 3.6,
          f: 1.46
        },
        sueltos: true
      });
    toma(29.62, 30.74, 'todo el grupo', 'patio', {
      figs: g,
      desde: 1,
      arma: pasos(g),
      paso: 'paso',
      sombraR: 5,
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o;
        return {
          p: [o[0] + lerp(1.4, 0.7, q), lerp(0.45, 0.62, q), o[2] + lerp(4.3, 3.5, q)],
          m: [o[0], 1.30, o[2] - 0.6],
          fov: 54,
          rola: lerp(-4, 1, q),
          ap: 0.003
        };
      },
      luces: function (F) {
        var o = F[0].pelvis.o;
        return [{
          p: [o[0] + 1.5, 3.4, o[2] + 3.4],
          alcance: 9,
          color: 0xFFF1CC,
          k: 1.5
        }];
      }
    });
  })();
  function luzPatio(x, z, y) {
    return function () {
      return [{
        p: [x + 1.8, y || 3.4, z + 3.2],
        alcance: 9,
        color: 0xFFF1CC,
        k: 1.7
      }, {
        p: [x - 3.4, 3.8, z - 1.5],
        alcance: 8,
        color: 0xFFE2A8,
        k: 1.0
      }];
    };
  }
  var cic = function (u, f, i) {
    return 0.5 + 0.5 * Math.cos(6.283 * (u * f + (i || 0) * 0.02));
  };
  toma(30.74, 31.82, 'flexiones', 'patio', {
    pa: {
      barras: false
    },
    sombraR: 5,
    figs: fila(5, 3, 1.35, 2.5, 0).map(function (q, i) {
      return {
        modelo: i ? otro(i, {
          lejos: true,
          manoL: 'abierta',
          manoR: 'abierta'
        }) : de({
          manoL: 'abierta',
          manoR: 'abierta'
        }),
        lejos: i > 0,
        cara: ESF,
        sudor: i ? 0 : 0.5,
        pose: function (u) {
          return C.flexion(u, {
            p: [q[0], 0, q[1]],
            k: cic(u + 0.08, 1.35, i % 4)
          });
        }
      };
    }),
    luces: luzPatio(0, 0),
    cam: [[1.35, 0.30, 2.55], [-0.12, 0.36, 0.1], [0.55, 0.38, 2.75], [-0.16, 0.40, 0.1], 52]
  });
  toma(31.82, 32.88, 'dominadas', 'patio', {
    sombraR: 5,
    figs: [0.75, -0.75, 2.25, -2.25, 3.75, -3.75].map(function (x, i) {
      return {
        modelo: i ? otro(i, {
          lejos: true,
          manoL: 'agarra',
          manoR: 'agarra'
        }) : de({
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        lejos: i > 0,
        cara: ESF,
        sudor: i ? 0 : 0.6,
        pose: function (u) {
          var c = (u + 0.15) * 0.95 + i % 3 * 0.03;
          return C.dominada(u, {
            p: [x, 2.42, -9.5],
            k: suave(0, 1, 0.5 - 0.5 * Math.cos(6.283 * c))
          });
        }
      };
    }),
    luces: luzPatio(0.75, -9.5),
    sombra: function () {
      return [0, 0, -9.5, 5];
    },
    cam: [[2.1, 1.15, -6.0], [0.55, 1.72, -9.5], [1.45, 1.42, -6.1], [0.60, 1.82, -9.5], 52]
  });
  toma(32.88, 35.41, 'abdominales', 'patio', {
    pa: {
      barras: false
    },
    luz: C.mezclaLuz(LUZ.sePatio, LUZ.seAlba, 0.45),
    sombraR: 8,
    figs: fila(5, 4, 1.35, 2.15, 0).map(function (q, i) {
      return {
        modelo: i ? otro(i, {
          lejos: true,
          manoL: 'abierta',
          manoR: 'abierta'
        }) : de({
          manoL: 'abierta',
          manoR: 'abierta'
        }),
        lejos: i > 0,
        cara: ESF,
        sudor: i ? 0 : 0.6,
        pose: function (u) {
          return C.abdominal(u, {
            p: [q[0], 0, q[1]],
            k: suave(0, 1, 1 - cic(u, 0.95, i % 4))
          });
        }
      };
    }),
    luces: luzPatio(0, 0),
    cam: function (q, t) {
      var e = suave(0.12, 1, q);
      return {
        p: [lerp(0.95, 4.6, e), lerp(1.70, 5.2, e), lerp(2.55, 4.4, e)],
        m: [lerp(0, 0.1, e), lerp(0.36, 0.2, e), lerp(-0.15, -2.3, e)],
        fov: lerp(46, 56, e),
        ap: 0.003,
        libre: true,
        rola: lerp(-3, 0, e)
      };
    }
  });

  /* ============================================================
     6 · EL DESAYUNO
     ============================================================ */
  S.comedor = {
    luz: Object.assign({}, LUZ.seCuarto, {
      solC: 0xFFE2B4
    }),
    lugar: C.PISO0,
    obj: function (ob, q) {
      G.cuarto(ob, {
        id: 'co',
        w: 12,
        d: 15,
        h: 3.6,
        muro: 0xE2D6B8,
        zoca: 0x8A5C3A,
        piso: 0xB7AE9A
      });
      [[0, 0], [0, -3.4], [3.4, -0.2], [3.4, -3.6], [-3.4, -0.2], [-3.4, -3.6]].forEach(function (p, i) {
        G.mesaLarga(ob, 'co-m' + i, [p[0], 0, p[1]], 0, 2.9);
      });
      pon(ob, 'co-barra', function () {
        var L = [P.caja(7.5, 1.0, 0.8, 0x9AA3AD, 3, [0, 0.5, -6.6]), P.caja(7.7, 0.05, 0.95, 0xC4CBD3, 3, [0, 1.02, -6.55]), P.caja(7.5, 0.05, 0.5, 0xC4CBD3, 3, [0, 1.65, -6.65])];
        for (var i = 0; i < 6; i++) L.push(P.caja(0.95, 0.06, 0.5, [0xC98242, 0xFBF6E8, 0xFFB61E, 0x6E9A3A, 0xC98242, 0xE8DCC0][i], 0, [-3.0 + i * 1.2, 1.06, -6.55]));
        return C.juntar(L);
      }, null, {
        linea: 0.0012
      });
    }
  };
  function comensal(i, x, z, ry) {
    return {
      modelo: otro(i, {
        lejos: true,
        manoL: 'abierta',
        manoR: 'agarra'
      }),
      lejos: true,
      cara: function (t) {
        return {
          boca: Math.sin(t * 9 + i) > 0 ? 'abierta' : 'seria',
          abre: 0.22,
          cejas: 0.1,
          parpado: C.parpado(t, i)
        };
      },
      pose: function (u) {
        return come(u + i * 0.7, x, z, ry, i);
      }
    };
  }
  // sentado a la mesa: la cuchara va de la bandeja a la boca
  function come(u, x, z, ry, i) {
    var p = C.sentadoEn(u, {
        p: [x, 0.47, z],
        rumbo: ry,
        recuesta: -9,
        pies: 0.30,
        abre: 0.12
      }),
      s = C.sitio([x, 0, z], ry),
      c = (u * 0.42 + (i || 0) * 0.21) % 1,
      kk = suave(0.10, 0.42, c) * (1 - suave(0.56, 0.86, c));
    p.cabeza[0] += 9 - 12 * kk;
    C.lleva(p, 'L', s.w(0.24, 0.800, 0.345), 1, {
      polo: s.d(1, 0.1, -0.5),
      dedos: s.d(-0.4, -0.12, 1),
      pulgar: s.d(-1, 0.1, -0.3)
    });
    var F = C.esqueleto(p),
      b = C.pegado(F, 'cabeza', [-0.075, 1.560, 0.235]);
    C.lleva(p, 'R', mez(s.w(-0.10, 0.905, 0.36), add(b, [0, -0.05, 0]), kk), 1, {
      polo: s.d(-0.75, -0.85 + 0.25 * kk, -0.3),
      dedos: norma(mez(s.d(0.55, -0.45, 0.8), s.d(0.95, 0.25, -0.10), kk)),
      pulgar: norma(mez(s.d(0.3, 0.85, 0.5), s.d(0.1, 0.9, 0.3), kk))
    });
    return p;
  }
  function cubierto(ob, id, F) {
    var g = C.enPuno(F, 'R'),
      h = F.manoR,
      d = mul(h.Y, -1);
    pon(ob, id, function () {
      return C.juntar([P.caja(0.009, 0.006, 0.15, 0xC4CBD3, 3, [0, 0, 0.02]), P.blando([0, 0, 0.115], [0.017, 0.005, 0.026], 0.004, 0xC4CBD3, 3)]);
    }, C.Me(g.o, cruz(h.Z, d), h.Z, d), {
      g: 'cuchara',
      linea: 0.0009
    });
  }
  (function () {
    var BA = function (u, F) {
        return null;
      },
      V = 1.25,
      A = C.actor(C.CAMINA, {
        v: V,
        f: 0.92,
        suelo: CERO,
        ruta: function (s) {
          return [1.72, -4.4 + s];
        }
      });
    function lleva2(p) {
      var s = C.sitio([p.o[0], 0, p.o[2]], 0);
      DOS.forEach(function (n) {
        var l = n[1];
        C.lleva(p, n[0], s.w(l * 0.262, 1.045, 0.36), 1, {
          polo: s.d(l * 0.8, -0.8, -0.5),
          dedos: s.d(-l * 0.18, 0.02, 1),
          pulgar: s.d(-l * 0.6, 0.8, 0.1)
        });
      });
      return p;
    }
    toma(35.41, 37.30, 'el comedor', 'comedor', {
      desde: 1,
      figs: [{
        modelo: de({
          fino: true,
          manoL: 'agarra',
          manoR: 'agarra'
        }),
        sudor: 0.3,
        cara: BIEN,
        pose: function (u) {
          var p = C.locomocion(u, A);
          return lleva2(p);
        }
      }, comensal(1, 0.55, -0.66, 0), comensal(2, -0.55, -0.66, 0), comensal(3, 0.6, 0.66, 180), comensal(4, 3.0, -0.86, 0), comensal(5, 3.9, 0.46, 180), comensal(6, -0.4, -4.06, 0)],
      arma: function (to) {
        to.c = {
          A: A
        };
      },
      paso: 'paso',
      pasoK: 0.6,
      obj: function (ob, u, t, F) {
        var o = F[0].pelvis.o;
        G.bandeja(ob, 'bd0', C.Mt([o[0], 1.055, o[2] + 0.42], 0));
        [[0.55, -0.22, 0], [-0.55, -0.22, 0], [0.6, 0.22, 180], [3.0, -0.42, 0], [3.9, 0.02, 180], [-0.4, -3.62, 0]].forEach(function (q, i) {
          G.bandeja(ob, 'bd' + (i + 1), C.Mt([q[0], 0.757, q[1]], q[2]));
          cubierto(ob, 'cu' + i, F[i + 1]);
        });
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o;
        return {
          p: [o[0] + lerp(1.0, 0.45, q), lerp(1.35, 1.50, q), o[2] + lerp(3.1, 2.35, q)],
          m: [o[0] - 0.20, lerp(1.25, 1.32, q), o[2]],
          fov: 50,
          ap: 0.005,
          libre: true
        };
      }
    });
  })();
  toma(37.30, 39.62, 'proteinas y carbohidratos', 'comedor', {
    figs: [{
      modelo: de({
        fino: true,
        manoL: 'abierta',
        manoR: 'agarra'
      }),
      cara: BIEN,
      pose: function (u) {
        var p = come(0, 0, -0.66, 0, 0);
        return p;
      }
    }],
    obj: function (ob, u, t, F) {
      G.bandeja(ob, 'bd', C.Mt([0, 0.757, -0.10], 0));
      cubierto(ob, 'cu', F[0]);
      C.hilo;
    },
    polvo: function (e, u) {
      C.hilo(e, [-0.10, 0.81, -0.14], u, {
        n: 40,
        alto: 0.34,
        tam: 0.022,
        a: 0.13
      });
      C.hilo(e, [0.08, 0.83, -0.16], u + 3, {
        n: 40,
        alto: 0.34,
        tam: 0.022,
        a: 0.13
      });
    },
    cam: function (q, t) {
      var e = suave(38.45, 38.80, t);
      return {
        p: [lerp(lerp(-0.62, -0.52, q), lerp(0.42, 0.52, q), e), lerp(1.34, 1.28, q), 0.86],
        m: [lerp(-0.11, 0.09, e), 0.785, -0.10],
        fov: 30,
        ap: 0.010,
        foco: 1.25,
        libre: true
      };
    }
  });
  toma(39.62, 43.16, 'comen juntos', 'comedor', {
    desde: 0.25,
    sombraR: 4,
    figs: [{
      modelo: de({
        fino: true,
        manoL: 'abierta',
        manoR: 'agarra'
      }),
      sudor: 0.2,
      cara: function (t) {
        var c = (t - 39.62 + 0.25) * 0.42 % 1,
          m = c > 0.36 && c < 0.60;
        return m ? {
          boca: 'abierta',
          abre: 0.55,
          cejas: 0,
          parpado: 0
        } : {
          boca: Math.sin(t * 13) > 0 ? 'sonrisa' : 'seria',
          feliz: true,
          cejas: 0,
          parpado: C.parpado(t, 0.2)
        };
      },
      pose: function (u) {
        return come(u, 0, -0.66, 0, 0);
      }
    }, comensal(1, 0.95, -0.66, 0), comensal(2, -0.95, -0.66, 0), comensal(3, 3.0, -0.86, 0), comensal(4, -3.1, -0.86, 0), comensal(5, 0.4, -4.06, 0), comensal(6, -0.7, -4.06, 0), comensal(7, 2.9, -4.26, 0)],
    obj: function (ob, u, t, F) {
      [[0, -0.22], [0.95, -0.22], [-0.95, -0.22], [3.0, -0.42], [-3.1, -0.42], [0.4, -3.62], [-0.7, -3.62], [2.9, -3.82]].forEach(function (q, i) {
        G.bandeja(ob, 'bd' + i, C.Mt([q[0], 0.757, q[1]], 0));
        cubierto(ob, 'cu' + i, F[i]);
      });
    },
    cam: [[-0.75, 1.32, 1.95], [0.02, 1.08, -0.5], [0.85, 1.42, 2.15], [0.02, 1.12, -0.6], 48]
  });

  /* ============================================================
     7 · CORRER
     ============================================================ */
  (function () {
    var L = [[0, 0], [-0.95, -0.3], [0.95, -1.4], [0, -1.6], [-0.95, -1.9], [0.95, -3.0], [0, -3.2], [-0.95, -3.5]].map(function (q, i) {
        return [q[0], q[1], i ? otro(i, {
          lejos: true,
          manoL: 'puno',
          manoR: 'puno'
        }) : de({}), i > 0];
      }),
      g = grupo(L, {
        en: [-1.2, -8],
        alto: C.altoCosta,
        sudor: 0.4,
        cara: ESF,
        A: {
          v: 3.5,
          f: 1.44
        }
      });
    toma(43.16, 46.90, 'seis kilometros', 'costa', {
      luz: Object.assign({}, LUZ.seGris, {
        sol: [-0.55, 0.40, 0.60],
        solK: 1.5
      }),
      co: {
        torre: [7.5, 14]
      },
      figs: g,
      desde: 1,
      arma: pasos(g),
      sombraR: 5,
      polvo: polvos(g, {
        k: 0.8
      }),
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o,
          e = suave(0, 1, q);
        return {
          p: [o[0] + lerp(-1.5, 2.5, e), lerp(0.55, 1.35, e), o[2] + lerp(3.9, 3.1, e)],
          m: [o[0] + lerp(0, 0.05, e), 1.36, o[2] - 0.6],
          fov: 54,
          ap: 0.003
        };
      }
    });
    var g2 = grupo(L.map(function (q) {
      return [q[0] * 0.85, q[1], q[2], q[3]];
    }), {
      en: [0, -30],
      alto: altoB,
      sudor: 0.9,
      cara: CANSA,
      A: {
        v: 3.6,
        f: 1.44
      }
    });
    toma(46.90, 51.01, 'hasta dieciseis', 'bosque', {
      z: -20,
      luz: Object.assign({}, LUZ.dorada, {
        dens: 0.012
      }),
      figs: g2,
      desde: 1,
      arma: pasos(g2),
      paso: 'pasto',
      sombraR: 5,
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o,
          e = suave(0, 1, q);
        return {
          p: [o[0] + lerp(-1.3, 0.9, e), lerp(2.6, 0.75, e), o[2] + lerp(5.6, 3.2, e)],
          m: [o[0], lerp(1.0, 1.34, e), o[2] - 0.6],
          fov: 52,
          ap: 0.003
        };
      }
    });
  })();

  /* ============================================================
     8 · ENTRAR Y SALIR DEL MAR
     ============================================================ */
  (function () {
    var g = conBote2();
    toma(51.01, 53.45, 'a la playa', 'costa', {
      figs: g,
      desde: 0.6,
      arma: pasos(g),
      paso: 'agua',
      luz: LUZ.seGris,
      sombraR: 5,
      obj: function (ob, u, t, F) {
        pontBote(ob, 'bt', F, LADO);
      },
      polvo: function (e, u, t, F) {
        F.forEach(function (f, i) {
          C.pisaAgua(e, f, u + i * 0.13, u, 30);
        });
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o;
        return {
          p: [o[0] - lerp(3.5, 2.7, q), lerp(1.15, 0.62, q), lerp(3.6, 2.7, q)],
          m: [o[0] + 0.55, lerp(1.35, 1.05, q), 0],
          fov: 54,
          rola: lerp(3, -2, q),
          libre: true,
          ap: 0.003,
          foco: 3.4
        };
      }
    });
  })();
  function conBote2() {
    return grupo(RC.map(function (q, i) {
      return [q[0], q[1], i ? otro(i, {
        lejos: true,
        manoL: 'abierta',
        manoR: 'abierta'
      }) : de({
        manoL: 'abierta',
        manoR: 'abierta'
      }), i > 0];
    }), {
      en: [-3.4, 0],
      rumbo: -90,
      cara: ESF,
      alto: C.altoCosta,
      A: {
        v: 3.2,
        f: 1.42
      },
      retoca: function (p, u, i) {
        return cargaBote(p, LADO[i], -90);
      }
    });
  }
  // remando contra la ola
  function mareja(H, z0, v) {
    var Y = function (x, z, u) {
      return ola(x, z, u, H);
    };
    return function (u) {
      var z = z0 + v * u,
        a = Y(0, z + 1.7, u),
        b = Y(0, z - 1.7, u),
        c = Y(0.7, z, u),
        d = Y(-0.7, z, u),
        y = (a + b) / 2 - 0.10,
        Zz = norma([0, a - b, 3.4]),
        X = norma([1.4, c - d, 0]),
        Yy = norma(cruz(Zz, X));
      X = cruz(Yy, Zz);
      return C.Me([0, y, z], X, Yy, Zz);
    };
  }
  function ejesDe(M) {
    var e = M.elements;
    return {
      X: [e[0], e[1], e[2]],
      Y: [e[4], e[5], e[6]],
      Z: [e[8], e[9], e[10]]
    };
  }
  // una pose hecha en el suelo del bote (rumbo 0) llevada al bote que cabecea
  function enBote(M, p) {
    var E = ejesDe(M),
      d = function (v) {
        return add(add(mul(E.X, v[0]), mul(E.Y, v[1])), mul(E.Z, v[2]));
      },
      w = function (v) {
        return MxP(M, v);
      };
    p.o = w(p.o);
    p.ejes = E;
    delete p.rumbo;
    ['pieL', 'pieR', 'brazoL', 'brazoR'].forEach(function (n) {
      var q = p[n];
      if (!q) return;
      if (q.p) q.p = w(q.p);
      ['polo', 'dedos', 'pulgar'].forEach(function (h) {
        if (q[h]) q[h] = d(q[h]);
      });
    });
    return p;
  }
  var REM = [[0.70, 0.95, 1], [-0.70, 0.95, -1], [0.70, -0.15, 1], [-0.70, -0.15, -1], [0.70, -1.25, 1], [-0.70, -1.25, -1]];
  function remeros(MB, mod, f) {
    return REM.map(function (q, i) {
      return {
        modelo: mod(i),
        lejos: i > 0,
        cara: i ? undefined : ESF,
        pose: function (u) {
          return enBote(MB(u), C.rema(u, {
            p: [q[0], 0.47, q[1]],
            lado: q[2],
            f: f || 0.85,
            fase: i > 1 ? 0.03 * i : 0
          }).pose);
        }
      };
    });
  }
  function remos(ob, MB, u, f) {
    var H = global.THREE;
    REM.forEach(function (q, i) {
      var r = C.rema(u, {
        p: [q[0], 0.47, q[1]],
        lado: q[2],
        f: f || 0.85,
        fase: i > 1 ? 0.03 * i : 0
      });
      G.pala(ob, 'pl' + i, new H.Matrix4().multiplyMatrices(MB(u), r.pala));
    });
  }
  function rocioProa(e, u, MB, n) {
    for (var i = 0; i < 3; i++) {
      var c = u * 0.9 + i / 3,
        k0 = Math.floor(c),
        te = (c - k0) / 0.9;
      C.salpica(e, MxP(MB(u - te), [0, 0.25, 2.3]), te, {
        sem: k0 * 3 + i,
        n: n || 90,
        v: 3.4,
        dir: [0, 0.7, 0.2],
        bruma: 10,
        tam: 1.3
      });
    }
  }
  (function () {
    var MB = mareja(1.05, 0, 1.6);
    toma(53.45, 55.98, 'contra la ola', 'mar', {
      z: 2,
      lug: {
        olas: 1.05,
        color: 0x0C4660,
        color2: 0x3AA3B0
      },
      sombraR: 4,
      figs: remeros(MB, function (i) {
        return i ? otro(i, {
          lejos: true,
          manoL: 'agarra',
          manoR: 'agarra'
        }) : de({
          manoL: 'agarra',
          manoR: 'agarra'
        });
      }),
      obj: function (ob, u) {
        G.bote(ob, 'bt', MB(u));
        remos(ob, MB, u);
      },
      polvo: function (e, u) {
        rocioProa(e, u, MB, 110);
      },
      cam: function (q, t, u) {
        var o = MxP(MB(u), [0, 0, 0]);
        return {
          p: [lerp(2.6, 1.3, q), o[1] * 0.4 + lerp(0.95, 1.05, q), o[2] + lerp(5.6, 5.0, q)],
          m: [0, o[1] * 0.6 + 0.85, o[2] + 0.2],
          fov: 50,
          rola: lerp(-7, 5, q),
          libre: true,
          ap: 0.003
        };
      }
    });
  })();
  (function () {
    var L = [[0, 0], [1.5, -1.5], [-1.55, -1.9], [0.3, -3.3]].map(function (q, i) {
        return [q[0], q[1], comando({
          tor: !i,
          tela: VERDE,
          cha: 0x4E5440,
          cas: 0x6E7350,
          mas: i ? {
            lejos: true
          } : {}
        }), i > 0];
      }),
      g = grupo(L, {
        en: [-9.6, 0],
        rumbo: 78,
        camina: true,
        sueltos: true,
        alto: C.altoCosta,
        cara: OJO,
        A: {
          v: 1.5,
          f: 0.95
        },
        retoca: function (p, u, i) {
          p.torax[0] += 9;
          p.cabeza[0] -= 7;
          return C.conFusil(p, 0.85, dirR(78 + [0, 14, -16, 6][i], -0.02));
        }
      });
    toma(55.98, 57.97, 'una mision', 'costa', {
      luz: LUZ.seOcaso,
      figs: g,
      desde: 1.4,
      arma: pasos(g),
      paso: 'agua',
      sombraR: 4,
      obj: function (ob, u, t, F) {
        F.forEach(function (f, i) {
          fusil(ob, 'fu' + i, f, 0.85, dirR(78 + [0, 14, -16, 6][i], -0.02));
        });
      },
      luces: function (F) {
        var o = F[0].pelvis.o;
        return [{
          p: [o[0] + 3.0, 1.6, o[2] + 1.8],
          alcance: 8,
          color: 0xA8BCE8,
          k: 1.0
        }];
      },
      polvo: function (e, u, t, F) {
        F.forEach(function (f, i) {
          C.pisaAgua(e, f, u * 0.6 + i * 0.2, u, 24);
          chorrea(e, f, u + i, i ? 12 : 34, C.nivelCosta);
        });
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o;
        return {
          p: [o[0] + lerp(3.4, 2.7, q), 0.28, lerp(1.7, 0.9, q)],
          m: [o[0], lerp(0.95, 1.05, q), 0],
          fov: 50,
          rola: 2,
          libre: true,
          ap: 0.004
        };
      }
    });
  })();
  function dirR(a, y) {
    return norma([Math.sin(a * C.G2R), y || 0, Math.cos(a * C.G2R)]);
  }

  /* ============================================================
     9 · EL BLOQUE TECNICO
     ============================================================ */
  toma(57.97, 61.26, 'el bloque tecnico', 'desierto', {
    ds: {
      base: true
    },
    sombraR: 4.5,
    figs: [{
      modelo: comando({
        tor: true,
        mas: {
          fino: true,
          visor: 'arriba',
          manoL: 'abierta',
          manoR: 'abierta'
        }
      }),
      cara: SER,
      pose: function (u) {
        var p = parado(u, {
            p: [0, 0, 0],
            suelo: altoD
          }),
          F = C.esqueleto(p),
          b = suave(1.45, 2.15, u),
          S0 = C.sitio([0, 0, 0], 0);
        DOS.forEach(function (n) {
          var l = n[1];
          C.lleva(p, n[0], C.pegado(F, 'cabeza', [l * 0.178, 1.735 + 0.012 * Math.sin(u * 7), 0.028]), 1, {
            polo: [l, -0.5, 0.35],
            dedos: norma([-l * 0.30, 1, 0.05]),
            pulgar: norma([-l * 0.1, 0.1, -1])
          });
          C.lleva(p, n[0], S0.w(l * 0.205, 1.02 + altoD(0, 0), 0.045), b, {
            polo: S0.d(l, 0.05, -0.45),
            dedos: S0.d(-l * 0.35, -0.45, 1),
            pulgar: S0.d(-l * 0.3, 0.9, 0.35)
          });
        });
        p.cabeza[0] += 5 * (1 - b);
        return p;
      }
    }, {
      modelo: comando({
        mas: {
          lejos: true
        }
      }),
      lejos: true,
      cara: SER,
      pose: function (u) {
        return C.conFusil(parado(u, {
          p: [-1.45, 0, -2.1],
          rumbo: 22,
          suelo: altoD
        }), 0);
      }
    }, {
      modelo: comando({
        mas: {
          lejos: true,
          visor: 'arriba'
        }
      }),
      lejos: true,
      cara: SER,
      pose: function (u) {
        return C.conFusil(parado(u + 1, {
          p: [1.55, 0, -2.4],
          rumbo: -24,
          suelo: altoD
        }), 0);
      }
    }, {
      modelo: comando({
        mas: {
          lejos: true
        }
      }),
      lejos: true,
      cara: SER,
      pose: function (u) {
        return C.conFusil(rodilla(u, {
          p: [-3.0, 0, -3.4],
          rumbo: 30,
          suelo: altoD
        }), 0);
      }
    }],
    obj: function (ob, u, t, F) {
      [1, 2, 3].forEach(function (i) {
        fusil(ob, 'fu' + i, F[i], 0);
      });
      C.ponHeli(ob, 'heli', C.Mr([lerp(6, -4, (t - 57.97) / 3.3), lerp(8.4, 9.4, (t - 57.97) / 3.3), -20], 8, -70, -8), t, true);
    },
    polvo: function (e, u) {
      C.brisa(e, u, [0, -1], altoD);
    },
    cam: [[0.95, 0.75, 3.0], [0.02, 1.25, 0], [-0.35, 1.45, 2.55], [0, 1.42, 0], 48]
  });
  // el tiro: el disparo es una chispa de dos cuadros, un poco de humo y el casquillo que salta
  var TIROS = [0.42, 0.78, 1.14, 1.50],
    MIRA = norma([0.05, -0.012, 1]);
  function patea(u) {
    var r = 0;
    TIROS.forEach(function (q) {
      var d = u - q;
      if (d > 0) r += Math.exp(-d * 16) * suave(0, 0.02, d);
    });
    return r;
  }
  toma(61.26, 62.62, 'practica de tiro', 'desierto', {
    ds: {
      base: true
    },
    sombraR: 4,
    figs: [{
      modelo: comando({
        tor: true,
        mas: {
          fino: true
        }
      }),
      cara: OJO,
      pose: function (u) {
        var r = patea(u),
          p = parado(u, {
            p: [0, 0, 0],
            suelo: altoD,
            ancho: 0.17,
            adelanta: 0.16,
            rumbo: 14
          });
        p.o[1] -= 0.03;
        p.pelvis[0] += 6;
        p.torax[0] += 9 - 4 * r;
        p.cabeza = [-10 + 2 * r, -10, 7];
        return C.conFusil(p, 1, norma([0.05, -0.012 + 0.03 * r, 1]));
      }
    }, {
      modelo: comando({
        mas: {
          lejos: true
        }
      }),
      lejos: true,
      cara: OJO,
      pose: function (u) {
        var p = parado(u, {
          p: [2.5, 0, -1.5],
          suelo: altoD,
          ancho: 0.17,
          adelanta: 0.16,
          rumbo: 14
        });
        p.torax[0] += 9;
        p.cabeza = [-10, -10, 7];
        return C.conFusil(p, 1, MIRA);
      }
    }],
    obj: function (ob, u, t, F) {
      var r = patea(u),
        q = fusil(ob, 'fu', F[0], 1, norma([0.05, -0.012 + 0.03 * r, 1]));
      fusil(ob, 'fu1', F[1], 1, MIRA);
      TIROS.forEach(function (h, i) {
        var d = u - h;
        if (d >= 0 && d < 0.034) pon(ob, 'fog', function () {
          return C.juntar([{
            geo: new global.THREE.ConeGeometry(0.055, 0.26, 10),
            color: 0xFFE08A,
            tipo: 7,
            p: [0, 0, 0.13],
            r: [90, 0, 0]
          }, {
            geo: new global.THREE.ConeGeometry(0.030, 0.20, 8),
            color: 0xFFC040,
            tipo: 7,
            p: [0.07, 0.03, 0.02],
            r: [0, 0, -70]
          }, {
            geo: new global.THREE.ConeGeometry(0.030, 0.20, 8),
            color: 0xFFC040,
            tipo: 7,
            p: [-0.07, 0.03, 0.02],
            r: [0, 0, 70]
          }]);
        }, C.Me(q.boca, q.X, q.up, q.d), L0);
        if (d > 0 && d < 0.7) {
          var o = add(q.g, add(mul(q.d, 0.10), mul(q.up, 0.08)));
          pon(ob, 'cas' + i, function () {
            return C.juntar([P.cil(0.0055, 0.0055, 0.030, 0xD8A23A, 3)]);
          }, C.Mr([o[0] - 1.5 * d, o[1] + 1.7 * d - 4.9 * d * d, o[2] - 0.2 * d], d * 1400, 40, d * 900), {
            g: 'casq',
            linea: 0.0008
          });
        }
      });
    },
    polvo: function (e, u, t, F) {
      var q = C.fusilEn(F[0], 1, MIRA);
      TIROS.forEach(function (h, i) {
        humito(e, q.boca, u - h, q.d, i * 3 + 1);
      });
    },
    luces: function (F, to, u) {
      var on = TIROS.some(function (h) {
          return u >= h && u < h + 0.05;
        }),
        q = C.fusilEn(F[0], 1, MIRA);
      return on ? [{
        p: add(q.boca, [0, 0.05, 0.1]),
        alcance: 2.6,
        color: 0xFFD080,
        k: 1.6
      }] : [];
    },
    cam: [[-1.55, 1.42, 2.55], [0.16, 1.45, 0.35], [-1.30, 1.44, 2.35], [0.17, 1.46, 0.35], 47]
  });
  toma(62.62, 63.14, 'el blanco', 'desierto', {
    ds: {},
    figs: [],
    obj: function (ob, u) {
      var n = u > 0.30 ? 7 : u > 0.12 ? 6 : 5;
      G.blanco(ob, 'bl', [0, 0, 0], 4, n);
      G.blanco(ob, 'bl2', [1.6, 0, -0.2], 0, 3);
      G.blanco(ob, 'bl3', [-1.6, 0, -0.2], 0, 4);
      pon(ob, 'berma', function () {
        return C.piedras([[0, -2.2, 1.5, 3], [2.5, -2.4, 1.6, 5], [-2.6, -2.3, 1.7, 9], [5, -2.6, 1.5, 12], [-5, -2.6, 1.5, 15]], CERO, {
          tonos: [0xC0A274, 0xB19365]
        });
      }, null, {
        linea: 0.0011
      });
    },
    polvo: function (e, u) {
      [0.12, 0.30].forEach(function (h, i) {
        C.humo(e, [0.05 * (i ? 1 : -1), 1.36, 0.05], u - h, {
          n: 8,
          v: 0.7,
          sem: i + 2,
          dir: [0, 0.2, 1],
          tam: 0.6,
          vida: 0.4,
          alfa: 0.4,
          tono: [0.9, 0.86, 0.78]
        });
      });
    },
    sombra: function () {
      return [0, 0, 0, 2.6];
    },
    cam: [[-0.35, 1.45, 2.7], [0, 1.36, 0], [-0.22, 1.42, 2.2], [0, 1.35, 0], 44]
  });
  toma(63.14, 64.52, 'navegacion terrestre', 'bosque', {
    figs: [{
      modelo: comando({
        tor: true,
        tela: VERDE,
        cha: 0x4E5440,
        cas: 0x6E7350,
        mas: {
          fino: true
        }
      }),
      cara: function (t) {
        return {
          boca: 'seria',
          cejas: 0.4,
          mira: [0.2, -0.8],
          parpado: 0.25
        };
      },
      pose: function (u) {
        var p = rodilla(u, {
            p: [0, 0, 0],
            suelo: altoB
          }),
          s = C.sitio([0, p.o[1] - 0.545, 0], 0);
        p.torax[0] += 16;
        p.abdomen[0] += 8;
        p.cabeza[0] += 3;
        C.lleva(p, 'L', s.w(0.17, 0.80, 0.50), 1, {
          polo: s.d(0.45, -1, -0.3),
          dedos: s.d(-0.75, 0.05, 0.7),
          pulgar: s.d(0.6, 0.25, 0.7)
        });
        C.lleva(p, 'R', s.w(-0.21 + 0.02 * Math.sin(u * 4), 0.735, 0.46), 1, {
          polo: s.d(-1, -0.3, -0.3),
          dedos: s.d(0.25, -0.35, 1),
          pulgar: s.d(0.8, 0.5, 0.1)
        });
        return p;
      }
    }, {
      modelo: comando({
        tela: VERDE,
        cha: 0x4E5440,
        cas: 0x6E7350,
        mas: {
          lejos: true
        }
      }),
      lejos: true,
      cara: OJO,
      pose: function (u) {
        return C.conFusil(parado(u, {
          p: [1.35, 0, -1.7],
          rumbo: 30,
          suelo: altoB
        }), 0.3);
      }
    }, {
      modelo: comando({
        tela: VERDE,
        cha: 0x4E5440,
        cas: 0x6E7350,
        mas: {
          lejos: true
        }
      }),
      lejos: true,
      cara: OJO,
      pose: function (u) {
        return C.conFusil(rodilla(u, {
          p: [-1.5, 0, -2.0],
          rumbo: -30,
          suelo: altoB
        }), 0.5);
      }
    }],
    obj: function (ob, u, t, F) {
      var y = altoB(0, 0.6);
      G.mapa(ob, 'mp', C.Mr([0.02, F[0].pelvis.o[1] + 0.135, 0.60], 24, 0, 0));
      var h = F[0].manoL,
        c = sub(h.o, mul(h.Y, 0.095));
      G.brujula(ob, 'br', C.Mr(add(c, [-0.02, 0.040, 0.0]), 18, 180, 0), 24 * Math.sin(u * 5) * Math.exp(-u * 1.2) + 20);
      fusil(ob, 'fu1', F[1], 0.3);
      fusil(ob, 'fu2', F[2], 0.5);
    },
    cam: [[0.75, 1.15, 2.05], [0.0, 0.86, 0.25], [0.35, 1.20, 1.85], [0.0, 0.88, 0.25], 46]
  });
  (function () {
    var MB = mareja(0.42, -2, 1.9);
    toma(64.52, 65.50, 'navegacion acuatica', 'mar', {
      luz: Object.assign({}, LUZ.seAlba, {
        sol: [-0.70, 0.42, 0.45],
        solK: 1.7,
        ambK: 0.85
      }),
      z: 0,
      lug: {
        olas: 0.42
      },
      sombraR: 5,
      figs: remeros(MB, function (i) {
        return comando({
          tor: !i,
          tela: VERDE,
          cha: 0x4E5440,
          cas: 0x6E7350,
          mas: i ? {
            lejos: true
          } : {}
        });
      }),
      obj: function (ob, u) {
        G.bote(ob, 'bt', MB(u));
        remos(ob, MB, u);
      },
      polvo: function (e, u) {
        rocioProa(e, u, MB, 40);
      },
      cam: function (q, t, u) {
        var o = MxP(MB(u), [0, 0, 0]);
        return {
          p: [lerp(3.0, 2.0, q), lerp(3.7, 3.0, q), o[2] + lerp(4.9, 4.5, q)],
          m: [0, 0.55, o[2] + 0.2],
          fov: 48,
          rola: lerp(-8, -2, q),
          libre: true,
          ap: 0.002
        };
      }
    });
  })();
  toma(65.50, 66.76, 'comunicaciones', 'desierto', {
    ds: {
      base: true
    },
    luz: Object.assign({}, LUZ.dorada, {
      dens: 0.004
    }),
    figs: [{
      modelo: comando({
        tor: true,
        mas: {
          fino: true,
          manoR: 'agarra',
          manoL: 'relajada'
        }
      }),
      cara: function (t) {
        return {
          boca: Math.sin(t * 21) > -0.2 ? 'abierta' : 'seria',
          abre: 0.25 + 0.3 * Math.abs(Math.sin(t * 15)),
          cejas: 0.6,
          mira: [0.6, 0.1],
          parpado: C.parpado(t, 0.3)
        };
      },
      pose: function (u) {
        var p = rodilla(u, {
            p: [0, 0, 0],
            rumbo: 12,
            suelo: altoD
          }),
          F;
        p.cabeza[1] = 12;
        F = C.esqueleto(p);
        C.lleva(p, 'R', C.pegado(F, 'cabeza', [-0.185, 1.520, 0.150]), 1, {
          polo: [-0.9, -0.8, 0.1],
          dedos: norma([0.42, 0.50, 0.55]),
          pulgar: norma([0.15, 0.85, -0.35])
        });
        C.lleva(p, 'L', C.sitio([0, p.o[1] - 0.545, 0], 12).w(0.15, 0.70, 0.24), 1, {
          polo: [0.9, -0.2, -0.4],
          dedos: norma([-0.2, -0.25, 1]),
          pulgar: [-1, 0.2, 0]
        });
        return p;
      }
    }, {
      modelo: comando({
        mas: {
          lejos: true
        }
      }),
      lejos: true,
      cara: OJO,
      pose: function (u) {
        return C.conFusil(rodilla(u, {
          p: [1.5, 0, -1.5],
          rumbo: 40,
          suelo: altoD
        }), 0.8, dirR(40, 0));
      }
    }],
    obj: function (ob, u, t, F) {
      var g = C.enPuno(F[0], 'R'),
        h = F[0].manoR;
      G.radio(ob, 'ra', C.Me(add(g.o, mul(h.Z, 0.035)), cruz(h.Z, mul(h.Y, -1)), h.Z, mul(h.Y, -1)));
      fusil(ob, 'fu', F[1], 0.8, dirR(40, 0));
      C.ponHeli(ob, 'heli', C.Mr([lerp(9, 3, u / 1.26), 6.8, lerp(-22, -17, u / 1.26)], 8, -58, -8), t, true);
    },
    polvo: function (e, u) {
      C.brisa(e, u, [0, -1], altoD);
    },
    cam: [[1.05, 0.95, 2.45], [0.06, 1.10, 0], [0.80, 1.05, 2.10], [0.04, 1.14, 0], 46]
  });
  // el asalto: la puerta que se abre y entran uno detras del otro
  function casa(ob, u, ab) {
    G.tabique(ob, 'tb0', [0, 0, 0], 0, 6.2, {
      puerta: true
    });
    G.tabique(ob, 'tb1', [-3.1, 0, 3.0], 90, 6.1);
    G.tabique(ob, 'tb2', [3.1, 0, 3.0], 90, 6.1);
    pon(ob, 'hoja', function () {
      return C.juntar([P.caja(0.90, 2.05, 0.045, 0x5E7288, 0, [0.45, 1.03, 0]), P.caja(0.70, 0.70, 0.01, 0x6C829A, 0, [0.45, 1.55, 0.026]), P.caja(0.70, 0.70, 0.01, 0x6C829A, 0, [0.45, 0.60, 0.026]), P.bola(0.035, 0xD8A23A, 3, [0.83, 1.02, 0.05])]);
    }, C.Mt([-0.455, 0, 0.02], -96 * suave(0, 1, ab) + 6 * Math.sin(Math.max(0, u - 0.4) * 20) * Math.exp(-Math.max(0, u - 0.4) * 6) * (ab >= 1 ? 1 : 0)), {
      linea: 0.0012
    });
    pon(ob, 'llanta', function () {
      var L = [];
      for (var i = 0; i < 3; i++) L.push({
        geo: new global.THREE.TorusGeometry(0.30, 0.12, 12, 30),
        color: 0x24262B,
        tipo: 0,
        p: [0, 0.12 + i * 0.23, 0],
        r: [90, 0, 0]
      });
      return C.juntar(L);
    }, C.Mt([-2.2, 0, 1.2], 0), {
      linea: 0.0012
    });
  }
  (function () {
    var L = [[0, -1.95], [0, -3.05], [0, -4.15], [0, -5.25]].map(function (q, i) {
        return [q[0], q[1], comando({
          tor: !i,
          tela: VERDE,
          cha: 0x4E5440,
          cas: 0x6E7350,
          mas: i ? {
            lejos: true
          } : {
            fino: true
          }
        }), i > 0];
      }),
      g = grupo(L, {
        camina: true,
        cara: OJO,
        A: {
          v: 2.05,
          f: 1.12,
          d: 0.56
        },
        retoca: function (p, u, i) {
          p.torax[0] += 9;
          p.cabeza[0] -= 7;
          return C.conFusil(p, 0.93, [0, -0.02, 1]);
        }
      });
    toma(66.76, 68.44, 'asalto', 'nada', {
      luz: Object.assign({}, LUZ.seCuarto, {
        solK: 0.9,
        ambK: 0.55
      }),
      figs: g,
      arma: pasos(g),
      paso: 'madera',
      sombraR: 4,
      obj: function (ob, u, t, F) {
        casa(ob, u, clamp((u - 0.12) / 0.22, 0, 1));
        F.forEach(function (f, i) {
          fusil(ob, 'fu' + i, f, 0.93, [0, -0.02, 1]);
        });
      },
      polvo: function (e, u) {
        C.humo(e, [0, 1.0, 0.2], u - 0.16, {
          n: 26,
          v: 2.0,
          sem: 5,
          dir: [0, 0.2, 1.4],
          tam: 2.4,
          vida: 1.1,
          alfa: 0.22,
          tono: [0.86, 0.80, 0.70]
        });
      },
      luces: function (F) {
        var q = C.fusilEn(F[0], 0.93, [0, -0.02, 1]);
        return [{
          p: [0, 2.3, 3.4],
          alcance: 7,
          color: 0xFFE8C0,
          k: 0.9
        }];
      },
      cam: function (q, t) {
        var m = C.mano(t, 0.03, 3);
        return {
          p: add([lerp(0.95, 1.15, q), lerp(1.25, 1.35, q), lerp(4.5, 5.0, q)], m),
          m: [0, 1.32, lerp(0.2, 2.0, q)],
          fov: 52,
          rola: lerp(-3, 2, q),
          libre: true,
          ap: 0.004
        };
      }
    });
  })();
  (function () {
    var PZ = function (i, u) {
        return [[0, 0.75][0] + (i ? -1.15 : 0.15), -3.2 + (i ? 0.45 : 0) + 0.12 * u, (i ? -1.5 : 0) + 0.95 * u];
      },
      FO = function (x, z) {
        return -5.3 + 1.1 * C.fbm(x / 5 + 7, z / 5, 3) + 0.02 * x * x;
      },
      AL = [];
    for (var i = 0; i < 26; i++) {
      var l = i % 2 ? 1 : -1;
      AL.push([l * (2.0 + 3.4 * azar(i * 3)), -4 + 11 * azar(i * 5), 2.8 + 2.2 * azar(i * 7), i]);
    }
    toma(68.44, 70.60, 'buceo', 'fondo', {
      alto: FO,
      sombraR: 4,
      figs: [0, 1].map(function (i) {
        return {
          modelo: buzo({
            tor: !i,
            mas: i ? {
              lejos: true
            } : {
              fino: true
            }
          }),
          lejos: i > 0,
          cara: OJO,
          pose: function (u) {
            return C.buzo(u + i * 0.4, {
              p: PZ(i, u),
              dir: [0.02, 0.12, 1],
              f: 0.72,
              rol: i ? 8 : -5,
              fase: i * 0.3
            });
          }
        };
      }),
      obj: function (ob, u, t, F) {
        F.forEach(function (f, i) {
          tablilla(ob, 'tb' + i, f);
        });
        G.algas(ob, 'al2', AL, FO);
        peces(ob, u, [1.2, -2.2, -3.4]);
        pon(ob, 'pied2', function () {
          return C.piedras(C.regar(40, 5, -6, 6, -5, 8, 0.12, 0.7, function (x) {
            return Math.abs(x) < 0.8;
          }), FO, {
            tonos: [0x5E7A78, 0x6E8A84, 0x4A6464]
          });
        }, null, {
          linea: 0.0010
        });
      },
      polvo: function (e, u) {
        particulas(e, u, [0, -3, 1.5]);
      },
      luces: function (F) {
        var o = F[0].cabeza.o;
        return [{
          p: [o[0] + 0.5, o[1] + 0.3, o[2] + 1.6],
          alcance: 3.4,
          color: 0xBFF0F0,
          k: 0.9
        }];
      },
      cam: function (q, t, u) {
        var o = PZ(0, u);
        return {
          p: [o[0] + lerp(-1.0, 0.7, q), o[1] + lerp(-0.55, -0.35, q), o[2] + lerp(3.3, 2.7, q)],
          m: [o[0] - 0.12, o[1] + 0.08, o[2] + 0.3],
          fov: 52,
          rola: lerp(7, -3, q),
          libre: true,
          ap: 0.004
        };
      }
    });
  })();

  /* ============================================================
     10 · LA PLANIFICACION
     ============================================================ */
  function apoyado(i, x, z, ry, o) {
    o = o || {};
    return function (u) {
      var p = parado(u + i, {
          p: [x, 0, z],
          rumbo: ry,
          ancho: 0.15
        }),
        s = C.sitio([x, 0, z], ry);
      p.o = add(p.o, s.d(0, 0, -1).map(function (v) {
        return v * 0.05;
      }));
      p.pelvis[0] += 14;
      p.abdomen[0] += 5;
      p.torax[0] += 5;
      p.cabeza[0] += 4;
      DOS.forEach(function (n) {
        if (o.libre === n[0]) return;
        C.lleva(p, n[0], s.w(n[1] * 0.25, 0.905, 0.42), 1, {
          polo: s.d(n[1], 0.1, -0.7),
          dedos: s.d(n[1] * 0.2, -0.10, 1),
          pulgar: s.d(-n[1], 0, 0.2)
        });
      });
      return p;
    };
  }
  toma(70.60, 73.76, 'el analisis', 'sala', {
    sa: {
      noche: true
    },
    sombraR: 3.4,
    figs: [{
      modelo: de({
        fino: true,
        manoL: 'abierta',
        manoR: 'senala'
      }),
      cara: function (t) {
        return {
          boca: Math.sin(t * 17) > 0 ? 'abierta' : 'seria',
          abre: 0.35,
          cejas: 0.4,
          mira: [-0.1, -0.7],
          parpado: C.parpado(t, 0.3)
        };
      },
      pose: function (u) {
        var p = apoyado(0, 0, -1.10, 0, {
            libre: 'R'
          })(u),
          q = suave(0.2, 2.6, u);
        return C.lleva(p, 'R', [lerp(-0.34, 0.12, q), 1.02 + 0.03 * Math.sin(u * 5), -0.36], 1, {
          polo: [-0.9, 0.1, -0.6],
          dedos: norma([lerp(-0.35, 0.25, q), -0.62, 0.75]),
          pulgar: norma([0.9, 0.3, 0.1])
        });
      }
    }].concat([[1.50, -0.25, -90], [-1.50, -0.20, 90], [0.98, -1.12, -8], [-0.98, -1.12, 8]].map(function (q, i) {
      return {
        modelo: otro(i, {
          lejos: true,
          manoL: 'abierta',
          manoR: 'abierta'
        }),
        lejos: true,
        cara: function (t) {
          return {
            boca: 'seria',
            cejas: 0.4,
            mira: [0, -0.7],
            parpado: C.parpado(t, i)
          };
        },
        pose: apoyado(i + 1, q[0], q[1], q[2])
      };
    })),
    obj: function (ob, u) {
      G.relieve(ob, 'rl', [0, 0, 0], 0, u + 0.2);
    },
    luces: function () {
      return [{
        p: [0, 2.5, 0.2],
        alcance: 4.5,
        color: 0xFFEBC4,
        k: 1.1
      }];
    },
    cam: function (q, t) {
      var e = suave(0, 1, q);
      return {
        p: [lerp(-1.5, 1.1, e), lerp(2.45, 1.95, e), lerp(2.35, 2.45, e)],
        m: [lerp(-0.05, 0.02, e), lerp(0.98, 1.12, e), lerp(-0.25, -0.5, e)],
        fov: 48,
        ap: 0.005,
        libre: true
      };
    }
  });
  (function () {
    var CI = [[-2.2, 3.2, 2.2, 3.2], [-2.2, -2.4, -2.2, 3.2], [2.2, -2.4, 2.2, 3.2], [-2.2, -2.4, -0.6, -2.4], [0.6, -2.4, 2.2, -2.4], [-2.2, 0.6, -0.2, 0.6], [0.9, 0.6, 2.2, 0.6]],
      L = [[0, -4.0], [0, -5.1], [0, -6.2], [0, -7.3]].map(function (q, i) {
        return [q[0], q[1], comando({
          tor: !i,
          mas: i ? {
            lejos: true
          } : {}
        }), i > 0];
      }),
      g = grupo(L, {
        camina: true,
        cara: SER,
        A: {
          v: 1.75,
          f: 1.02
        },
        retoca: function (p, u, i) {
          p.torax[0] += 7;
          return C.conFusil(p, 0.8, dirR([0, 20, -20, 0][i] * suave(1, 1.6, u), -0.1));
        }
      });
    toma(73.76, 75.12, 'ensayo en seco', 'patio', {
      luz: LUZ.seDesierto,
      pa: {
        noche: false,
        barras: false
      },
      figs: g,
      desde: 0.6,
      arma: pasos(g),
      paso: 'paso',
      sombraR: 5,
      obj: function (ob, u, t, F) {
        pon(ob, 'cinta', function () {
          return C.juntar(CI.map(function (c) {
            return P.caja(Math.abs(c[2] - c[0]) + 0.09, 0.008, Math.abs(c[3] - c[1]) + 0.09, 0xFFC800, 0, [(c[0] + c[2]) / 2, 0.006, (c[1] + c[3]) / 2]);
          }));
        }, null, L0);
        [[-2.2, 3.2], [2.2, 3.2], [-2.2, -2.4], [2.2, -2.4]].forEach(function (q, i) {
          pon(ob, 'cono' + i, function () {
            return C.juntar([P.torno([[0, 0.46], [0.03, 0.46], [0.13, 0.03], [0.17, 0.03], [0.17, 0], [0, 0]], 0xE0622A, 0, null, null, 24), P.torno([[0.075, 0.27], [0.080, 0.27], [0.106, 0.15], [0.100, 0.15]], 0xF4F1EA, 0, null, null, 24)]);
          }, C.Mt([q[0], 0, q[1]], 0), {
            g: 'conoN',
            linea: 0.0011
          });
        });
        F.forEach(function (f, i) {
          fusil(ob, 'fu' + i, f, 0.8, dirR([0, 20, -20, 0][i] * suave(1, 1.6, u), -0.1));
        });
      },
      cam: function (q, t, u) {
        return {
          p: [lerp(3.0, 2.0, q), lerp(4.9, 4.1, q), lerp(4.0, 3.9, q)],
          m: [0.1, 0.7, lerp(-1.9, -1.0, q)],
          fov: 50,
          rola: lerp(-8, -3, q),
          libre: true,
          ap: 0.002
        };
      }
    });
  })();
  toma(75.12, 76.87, 'el equipo unido', 'costa', {
    luz: LUZ.seAlba,
    sombraR: 3,
    figs: [0, 1, 2, 3, 4, 5].map(function (i) {
      var a = -8 + i * 60,
        r = 0.92,
        x = -r * Math.sin(a * C.G2R),
        z = -r * Math.cos(a * C.G2R);
      return {
        modelo: i ? otro(i, {
          lejos: true,
          manoL: 'relajada',
          manoR: 'abierta'
        }) : de({
          manoL: 'relajada',
          manoR: 'abierta'
        }),
        lejos: i > 0,
        cara: function (t) {
          return t > 76.05 ? {
            boca: 'abierta',
            abre: 0.7,
            cejas: 0.7,
            parpado: 0
          } : {
            boca: 'seria',
            cejas: 0.6,
            parpado: C.parpado(t, i)
          };
        },
        pose: function (u) {
          var p = parado(u + i, {
              p: [x, C.altoCosta(x, z), z],
              rumbo: a,
              suelo: C.altoCosta
            }),
            s = C.sitio([x, 0, z], a),
            e = suave(0.05 + i * 0.05, 0.42 + i * 0.05, u),
            up = suave(0.98, 1.20, u);
          p.torax[0] += 7 * e * (1 - up);
          p.cabeza[0] += 7 * e * (1 - up) - 9 * up;
          C.lleva(p, 'R', s.w(lerp(-0.04, -0.40, up), lerp(1.16 + i * 0.020, 1.90, up), lerp(r - 0.18, 0.30, up)), e, {
            polo: s.d(-1, -0.6, 0),
            dedos: norma(mez(s.d(0.06, 0.02, 1), s.d(0.1, 0.9, 0.5), up)),
            pulgar: norma(mez(s.d(1, 0.1, 0), s.d(1, -0.2, 0.2), up))
          });
          return p;
        }
      };
    }),
    cam: function (q, t) {
      var e = suave(0, 1, q),
        a = lerp(-0.35, 0.5, e);
      return {
        p: [2.6 * Math.sin(a), lerp(3.7, 3.05, e), 2.9 * Math.cos(a)],
        m: [0, lerp(1.1, 1.32, e), 0],
        fov: 52,
        rola: lerp(-6, 2, e),
        libre: true,
        ap: 0.003
      };
    }
  });

  /* ============================================================
     11 · LA SEMANA DEL INFIERNO
     ============================================================ */
  function vaho(e, F, u, k) {
    var b = C.pegado(F, 'cabeza', [0, 1.585, 0.17]),
      z = F.cabeza.Z;
    for (var i = 0; i < 3; i++) {
      var c = u * 0.85 + i / 3,
        k0 = Math.floor(c);
      C.humo(e, b, (c - k0) / 0.85, {
        n: 5,
        v: 0.45,
        sem: k0 * 3 + i,
        dir: [z[0] * 0.7, 0.12, z[2] * 0.7],
        tam: 0.34,
        vida: 1.1,
        alfa: 0.20 * (k || 1),
        tono: [0.86, 0.92, 1]
      });
    }
  }
  function luzMar(x, z) {
    return function () {
      return [{
        p: [x + 3.0, 1.05, z + 1.6],
        alcance: 8,
        color: 0xFFF1CC,
        k: 1.45
      }, {
        p: [x + 2.6, 2.4, z - 3.2],
        alcance: 8,
        color: 0xFFE2A8,
        k: 0.9
      }];
    };
  }
  var NOCHE = Object.assign({}, LUZ.seNoche, {
    solK: 1.05,
    ambK: 0.70
  });
  (function () {
    var L = fila(3, 4, 0.98, 1.25, 0);
    toma(76.87, 79.42, 'el programa', 'patio', {
      pa: {
        barras: false
      },
      sombraR: 5,
      figs: L.map(function (q, i) {
        return {
          modelo: i ? otro(i, {
            lejos: true,
            manoL: 'puno',
            manoR: 'puno'
          }) : de({
            manoL: 'puno',
            manoR: 'puno'
          }),
          lejos: i > 0,
          cara: SER,
          sudor: i ? 0 : 0.4,
          pose: function (u) {
            return parado(u + i * 0.4, {
              p: [q[0], 0, q[1]]
            });
          }
        };
      }).concat([{
        modelo: otro(2, {
          lejos: true,
          manoL: 'relajada',
          manoR: 'agarra',
          gorra: false
        }),
        lejos: true,
        cara: function (t) {
          return {
            boca: Math.sin(t * 19) > -0.3 ? 'abierta' : 'dientes',
            abre: 0.8,
            cejas: 1,
            parpado: 0.1
          };
        },
        pose: function (u) {
          var p = parado(u, {
              p: [-0.62, 0, 2.05],
              rumbo: 128
            }),
            F = C.esqueleto(p);
          C.lleva(p, 'R', C.pegado(F, 'cabeza', [-0.055, 1.485, 0.255 + 0.01 * Math.sin(u * 8)]), 1, {
            polo: C.sitio([0, 0, 0], 128).d(-0.9, -0.8, 0),
            dedos: norma(add(F.cabeza.Y, mul(F.cabeza.X, 0.5))),
            pulgar: F.cabeza.Z
          });
          C.gesto(p, u, 0, null, 128);
          return p;
        }
      }]),
      obj: function (ob, u, t, F) {
        var f = F[F.length - 1],
          b = C.pegado(f, 'cabeza', [0, 1.590, 0.175]),
          h = f.cabeza;
        G.megafono(ob, 'meg', C.Me(b, h.X, h.Y, h.Z));
        G.campana(ob, 'cam', [1.42, 0, 1.2], 180, 9 * Math.sin(u * 3.2) * Math.exp(-u * 0.3));
      },
      luces: luzPatio(0, 0.6),
      cam: [[0.62, 1.05, 6.6], [0.02, 1.22, 0], [0.20, 1.40, 5.8], [0.02, 1.27, 0], 48]
    });
  })();
  // la fila sentada en la orilla, con los brazos trabados: la ola les llega por la espalda
  (function () {
    var X = -8.35,
      zs = [0, 0.66, -0.66, 1.32, -1.32],
      OO = function (u) {
        return {
          x: lerp(-15.5, X - 0.35, suave(0, 1.55, u)),
          z0: -5.5,
          z1: 5.5,
          h: 1.35,
          cae: suave(0.75, 1.85, u),
          y: C.nivelCosta,
          t: u,
          sem: 3
        };
      },
      golpe = function (u) {
        return suave(1.38, 1.62, u) * (1 - 0.75 * suave(1.7, 2.4, u));
      };
    toma(79.42, 81.92, 'la semana del infierno', 'costa', {
      luz: NOCHE,
      co: {
        focos: [[6, -7], [6, 8]]
      },
      sombraR: 4,
      figs: zs.map(function (z, i) {
        return {
          modelo: i ? otro(i, {
            lejos: true,
            manoL: 'puno',
            manoR: 'puno'
          }) : de({
            manoL: 'puno',
            manoR: 'puno'
          }),
          lejos: i > 0,
          cara: function (t) {
            return golpe(t - 79.42) > 0.25 ? {
              boca: 'dientes',
              cejas: 0.8,
              parpado: 1
            } : FRIO(t + i);
          },
          sudor: i ? 0 : 1,
          pose: function (u) {
            var g = golpe(u),
              p = C.enOla(u + i, {
                p: [X, C.altoCosta(X, z), z],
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
        G.rompe(ob, 'ola', OO(u));
      },
      polvo: function (e, u, t, F) {
        C.espuma(e, OO(u), u, 1.4);
        F.forEach(function (f, i) {
          C.salpica(e, add(f.torax.o, [-0.15, 0.28, 0]), u - 1.45 - 0.05 * azar(i), {
            sem: i * 5,
            n: i ? 90 : 160,
            v: 3.4,
            dir: [0.8, 0.8, 0],
            bruma: 8,
            tam: 1.3
          });
          chorrea(e, f, u, i ? 8 : 24, C.nivelCosta);
        });
      },
      luces: luzMar(X, 0),
      cam: function (q, t, u) {
        var m = C.mano(t, 0.012 + 0.03 * golpe(u), 4);
        return {
          p: add([X + lerp(3.9, 3.2, q), lerp(0.62, 0.42, q), lerp(0.85, 0.25, q)], m),
          m: [X, lerp(0.55, 0.40, q), 0],
          fov: 50,
          rola: lerp(-3, 2, q),
          libre: true,
          ap: 0.003,
          foco: 3.3
        };
      }
    });
  })();
  // los dias que pasan con el tronco arriba
  function losDias(f) {
    var A = [LUZ.seAlba, LUZ.seGris, LUZ.seOcaso, NOCHE],
      c = f % 1 * 4,
      i = Math.floor(c),
      k = suave(0.25, 0.95, c - i);
    return C.mezclaLuz(A[i % 4], A[(i + 1) % 4], k);
  }
  function conTronco(xs, z0, kk, bb, cara) {
    return xs.map(function (x, i) {
      return {
        modelo: i ? otro(i, {
          lejos: true,
          manoL: 'abierta',
          manoR: 'abierta'
        }) : de({
          manoL: 'abierta',
          manoR: 'abierta'
        }),
        lejos: i > 0,
        cara: i ? CANSA : cara || ESF,
        sudor: i ? 0 : 1,
        pose: function (u) {
          return C.troncoAlza(u + i * 0.3, {
            p: [x, C.altoCosta(x, z0), z0],
            k: kk(u),
            baja: bb ? bb(u) : 0
          }).pose;
        }
      };
    });
  }
  function elTronco(ob, xs, z0, kk, bb, u) {
    var c = C.troncoAlza(u, {
      p: [0, 0, z0],
      k: kk(u),
      baja: bb ? bb(u) : 0
    }).c;
    G.tronco(ob, 'tr', C.Mt([(xs[1] + xs[2]) / 2 * 0, c[1], c[2]], 0), 5);
  }
  (function () {
    var xs = [0, -0.95, 0.95, -1.9, 1.9],
      kk = function (u) {
        return 0.94 + 0.03 * Math.sin(u * 9);
      };
    toma(81.92, 83.72, 'cinco dias y medio', 'costa', {
      luz: LUZ.seAlba,
      luzT: function (t) {
        return losDias((t - 81.92) / 1.8 * 1.95);
      },
      sombraR: 4,
      figs: conTronco(xs, 0, kk, null, CANSA),
      obj: function (ob, u) {
        elTronco(ob, xs, 0, kk, null, u);
      },
      polvo: function (e, u) {
        C.brisa(e, u, [0, 0], C.altoCosta);
      },
      cam: [[1.6, 0.42, 3.7], [0.05, 1.42, 0], [-0.9, 0.55, 3.8], [0, 1.45, 0], 54]
    });
  })();
  // cuatro horas en total: el catre
  (function () {
    var CT = [];
    [-2.1, 0, 2.1].forEach(function (x, i) {
      [0, -2.75, 2.75].forEach(function (z, j) {
        CT.push([x, z, i * 3 + j]);
      });
    });
    CT.sort(function (a, b) {
      return Math.abs(a[0]) + Math.abs(a[1]) - (Math.abs(b[0]) + Math.abs(b[1]));
    });
    toma(83.72, 87.16, 'cuatro horas', 'nada', {
      luz: Object.assign({}, LUZ.seNoche, {
        sol: [0.5, 0.75, 0.3],
        solK: 1.0,
        ambK: 0.95
      }),
      sombraR: 4,
      figs: CT.map(function (c, i) {
        return {
          modelo: i ? otro(i, {
            lejos: true,
            manoL: 'abierta',
            manoR: 'abierta'
          }) : de({
            manoL: 'abierta',
            manoR: 'abierta'
          }),
          lejos: i > 0,
          cara: function (t) {
            return {
              boca: Math.sin(t * 1.9 + i) > 0 ? 'o' : 'seria',
              abre: 0.25,
              cejas: -0.2,
              parpado: 1
            };
          },
          pose: function (u) {
            var p = C.rodando(u, {
              p: [c[0], 0.452, c[1]],
              rumbo: 180
            });
            p.o[1] += 0.008 * Math.sin(u * 1.9 + i);
            p.cuello[0] += 10;
            p.cabeza[0] += 6;
            p.cabeza[1] += i ? 0 : 10;
            return p;
          }
        };
      }),
      obj: function (ob, u) {
        pon(ob, 'loneta', function () {
          return C.juntar([P.caja(9, 0.03, 12, 0x5E6248, 0, [0, -0.018, 0])]);
        }, null, L0);
        CT.forEach(function (c, i) {
          G.catre(ob, 'ct' + i, [c[0], 0, c[1]], 0);
        });
        pon(ob, 'farol', function () {
          return C.juntar([P.cil(0.075, 0.085, 0.05, 0x3A3D44, 3, [0, 0.025, 0]), P.cil(0.055, 0.055, 0.14, 0xFFE2A0, 7, [0, 0.12, 0]), P.cil(0.08, 0.06, 0.05, 0x3A3D44, 3, [0, 0.215, 0])]);
        }, C.Mt([0.68, 0, -0.55], 0), {
          linea: 0.0011
        });
      },
      luces: function () {
        return [{
          p: [0.62, 0.42, -0.50],
          alcance: 2.6,
          color: 0xFFC070,
          k: 1.2
        }];
      },
      cam: function (q, t) {
        var e = suave(0.12, 0.95, q);
        return {
          p: [lerp(0.55, 0.9, e), lerp(1.75, 4.9, e), lerp(-0.55, 2.9, e)],
          m: [lerp(0.02, 0.0, e), lerp(0.62, 0.2, e), lerp(-0.62, -0.15, e)],
          fov: lerp(40, 54, e),
          libre: true,
          ap: 0.006,
          rola: lerp(-8, 0, e)
        };
      }
    });
  })();

  /* ============================================================
     12 · LOS NUMEROS
     ============================================================ */
  // dos botes sobre las cabezas, desde el aire
  (function () {
    var a = conBote(0, 0, {
        en: [-1.6, -10],
        A: {
          v: 3.1,
          f: 1.42
        }
      }),
      b = grupo(RC.map(function (q, i) {
        return [q[0], q[1], otro(i + 1, {
          lejos: true,
          manoL: 'abierta',
          manoR: 'abierta'
        }), 1];
      }), {
        en: [1.5, -13.2],
        alto: C.altoCosta,
        A: {
          v: 3.1,
          f: 1.42,
          fase: 0.4
        },
        retoca: function (p, u, i) {
          return cargaBote(p, LADO[i], 0);
        }
      }),
      g = a.concat(b);
    toma(87.16, 91.62, 'trescientos veinte', 'costa', {
      luz: Object.assign({}, LUZ.dorada, {
        dens: 0.004
      }),
      z: -2,
      figs: g,
      desde: 0.8,
      arma: pasos(a),
      sombraR: 7,
      obj: function (ob, u, t, F) {
        pontBote(ob, 'bt', F.slice(0, 6), LADO);
        pontBote(ob, 'bt2', F.slice(6), LADO);
      },
      polvo: polvos(a, {
        k: 0.8
      }),
      cam: function (q, t, u, F) {
        var o = F[2].pelvis.o,
          e = suave(0.05, 0.95, q);
        return {
          p: [o[0] + lerp(-3.4, 2.1, e), lerp(7.4, 0.85, e), o[2] + lerp(4.6, 5.2, e)],
          m: [o[0] + lerp(1.1, -0.15, e), lerp(0.7, 1.25, e), o[2] - lerp(1.6, 0, e)],
          fov: lerp(52, 50, e),
          rola: lerp(-10, 0, e),
          libre: true,
          ap: 0.0025
        };
      }
    });
  })();
  // el tronco: arriba, al pecho y sentadilla
  (function () {
    var xs = [0, -0.95, 0.95, -1.9, 1.9],
      c = function (u) {
        return (u * 0.62 + 0.05) % 1;
      },
      kk = function (u) {
        var q = c(u);
        return suave(0.28, 0.52, q) * (1 - suave(0.74, 0.96, q));
      },
      bb = function (u) {
        var q = c(u);
        return 0.62 * suave(0.0, 0.14, q) * (1 - suave(0.16, 0.34, q));
      };
    toma(91.62, 94.52, 'veinte horas', 'costa', {
      luz: LUZ.seOcaso,
      sombraR: 4,
      figs: conTronco(xs, 0, kk, bb),
      obj: function (ob, u) {
        elTronco(ob, xs, 0, kk, bb, u);
      },
      polvo: function (e, u) {
        C.brisa(e, u, [0, 0], C.altoCosta);
      },
      cam: function (q, t) {
        var a = lerp(0.62, -0.22, suave(0, 1, q));
        return {
          p: [4.0 * Math.sin(a), lerp(0.55, 0.95, q), 4.0 * Math.cos(a)],
          m: [0, 1.30, 0],
          fov: 50,
          rola: lerp(4, 0, q),
          libre: true,
          ap: 0.003
        };
      }
    });
  })();
  (function () {
    var X = -7.95,
      zs = [0, 0.66, -0.66];
    toma(94.52, 96.92, 'frio', 'costa', {
      luz: NOCHE,
      co: {
        focos: [[6, -7], [6, 8]]
      },
      figs: zs.map(function (z, i) {
        return {
          modelo: i ? otro(i, {
            lejos: true,
            manoL: 'puno',
            manoR: 'puno'
          }) : de({
            manoL: 'puno',
            manoR: 'puno'
          }),
          lejos: i > 0,
          cara: FRIO,
          sudor: i ? 0 : 1,
          pose: function (u) {
            return C.enOla(u + i, {
              p: [X, C.altoCosta(X, z), z],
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
          vaho(e, f, u + i * 0.4, i ? 0.6 : 1);
          chorrea(e, f, u, i ? 8 : 30, C.nivelCosta);
        });
      },
      luces: luzMar(X, 0),
      cam: [[X + 2.35, 0.48, 0.85], [X, 0.42, 0.02], [X + 1.95, 0.44, 0.45], [X, 0.44, 0.02], 40]
    });
    var X2 = -9.4,
      O2 = function (u) {
        return {
          x: X2 - 2.3 + 2.4 * u,
          z0: -5.5,
          z1: 5.5,
          h: 1.75,
          cae: 0.55 * suave(0.30, 0.74, u),
          y: C.nivelCosta,
          t: u + 3,
          sem: 8
        };
      };
    toma(96.92, 97.66, 'agua', 'costa', {
      luz: LUZ.seGris,
      figs: [0, 1.15, -1.2].map(function (z, i) {
        return {
          modelo: i ? otro(i, {
            lejos: true,
            manoL: 'puno',
            manoR: 'puno'
          }) : de({
            manoL: 'puno',
            manoR: 'puno'
          }),
          lejos: i > 0,
          cara: function (t) {
            return {
              boca: 'dientes',
              cejas: 0.8,
              parpado: t > 97.24 ? 1 : 0.4
            };
          },
          sudor: i ? 0 : 1,
          pose: function (u) {
            var g = suave(0.30, 0.52, u),
              p = parado(u + i, {
                p: [X2 + 0.25 * g - (i ? 0.5 : 0), 0, z],
                rumbo: 90,
                ancho: 0.20,
                adelanta: 0.16,
                suelo: C.altoCosta
              });
            p.o[1] -= 0.05 + 0.05 * g;
            p.pelvis[0] += 8 + 8 * g;
            p.torax[0] += 8 + 8 * g;
            p.cabeza[0] += 6;
            p.cabeza[1] = -10;
            return C.alPecho(p, 1);
          }
        };
      }),
      obj: function (ob, u) {
        G.rompe(ob, 'ola', O2(u));
      },
      polvo: function (e, u, t, F) {
        C.espuma(e, O2(u), u + 2, 1.5);
        F.forEach(function (f, i) {
          C.salpica(e, add(f.torax.o, [-0.1, 0.12, 0]), u - 0.34 - 0.06 * azar(i), {
            sem: i * 9 + 2,
            n: i ? 120 : 240,
            v: 4.0,
            dir: [0.9, 0.7, 0],
            bruma: 10,
            tam: 1.4
          });
        });
      },
      cam: [[X2 + 3.0, 0.75, 0.75], [X2, 0.85, 0], [X2 + 2.7, 0.70, 0.45], [X2, 0.85, 0], 48]
    });
    toma(97.66, 98.48, 'arena', 'costa', {
      luz: LUZ.seOcaso,
      sombraR: 3,
      figs: [[0, 0], [0.4, -1.35], [-0.3, -2.7]].map(function (q, i) {
        return {
          modelo: i ? otro(i, {
            lejos: true,
            manoL: 'abierta',
            manoR: 'abierta'
          }) : de({
            manoL: 'abierta',
            manoR: 'abierta'
          }),
          lejos: i > 0,
          cara: function () {
            return {
              boca: 'dientes',
              cejas: 0.6,
              parpado: 1
            };
          },
          pose: function (u) {
            var a = 78 * Math.sin(-1.2 + 3.1 * u + i * 0.5),
              x = q[0] - 0.24 * Math.sin(-1.2 + 3.1 * u + i * 0.5);
            return C.rodando(u, {
              p: [x, 0, q[1] - 0.1],
              rumbo: 180,
              giro: a
            });
          }
        };
      }),
      polvo: function (e, u, t, F) {
        F.forEach(function (f, i) {
          for (var j = 0; j < 5; j++) {
            var c = u * 3.2 + j / 5,
              k0 = Math.floor(c);
            C.humo(e, [f.pelvis.o[0] - 0.1, 0.05, f.pelvis.o[2] + (azar(k0 + j * 3) - 0.5) * 1.4], (c - k0) / 3.2, {
              n: 9,
              v: 1.3,
              sem: k0 * 5 + j + i * 11,
              dir: [0.4, 0.8, 0],
              tam: 0.6,
              vida: 0.4,
              alfa: 0.20,
              tono: [0.88, 0.76, 0.58]
            });
          }
        });
      },
      cam: [[-0.35, 2.95, 1.65], [-0.05, 0.12, -0.35], [0.30, 2.65, 1.50], [0.02, 0.12, -0.35], 44]
    });
  })();
  (function () {
    var L = [[0, 0], [-0.95, -1.5], [0.95, -1.9]].map(function (q, i) {
      return C.gateador({
        suelo: C.altoCosta,
        x: q[0],
        z: q[1],
        v: 0.30,
        f: 0.55,
        fase: i * 0.3,
        cansa: 1,
        mira: -14
      });
    });
    toma(98.48, 100.60, 'agotamiento', 'costa', {
      luz: LUZ.seOcaso,
      figs: L.map(function (g, i) {
        return {
          modelo: i ? otro(i, {
            lejos: true,
            manoL: 'abierta',
            manoR: 'abierta'
          }) : de({
            manoL: 'abierta',
            manoR: 'abierta'
          }),
          lejos: i > 0,
          cara: CANSA,
          sudor: i ? 0 : 1,
          pose: function (u) {
            var p = C.gatea(u, g),
              c = suave(1.25, 1.75, u);
            if (!i) {
              p.cabeza[0] += 34 * c;
              p.cuello[0] += 14 * c;
              p.o[1] -= 0.05 * c;
            }
            return p;
          }
        };
      }),
      polvo: function (e, u, t, F) {
        C.brisa(e, u, [0, 0], C.altoCosta);
        chorrea(e, F[0], u, 14, 0);
      },
      cam: [[0.75, 0.32, 3.35], [0, 0.56, 0.2], [0.35, 0.36, 3.05], [0, 0.68, 0.4], 44]
    });
  })();

  /* ============================================================
     13 · EL OBJETIVO
     ============================================================ */
  habla(100.60, 105.12, 'el objetivo', 'costa', {
    luz: LUZ.seAlba,
    p: [0, 0, 0],
    rumbo: 6,
    modelo: de({
      fino: true
    }),
    gesto: 'explica',
    sudor: 0.7,
    obj: function (ob) {
      G.bote(ob, 'bt', C.Mt([1.35, 0.01, -2.3], -38));
      for (var i = 0; i < 3; i++) G.pala(ob, 'pl' + i, C.Mr([1.15 + i * 0.28, 0.62, -1.35 - i * 0.42], -62, 24 + i * 7, 0));
      G.tronco(ob, 'tr', C.Mt([-1.7, 0.148, -2.7], 24), 5);
    },
    polvo: function (e, u) {
      C.brisa(e, u, [0, -1], C.altoCosta);
    },
    cam: [[0.75, 1.42, 2.95], [0, 1.42, 0], [0.15, 1.52, 2.35], [0, 1.50, 0], 44]
  });
  toma(105.12, 105.86, 'pensar', 'bosque', {
    luz: NOCHE,
    figs: [{
      modelo: de({
        fino: true,
        manoL: 'agarra',
        manoR: 'senala'
      }),
      cara: function (t) {
        return {
          boca: 'seria',
          cejas: 0.7,
          mira: [0.35 * Math.sin((t - 105) * 9), -0.8],
          parpado: 0.2
        };
      },
      sudor: 0.8,
      pose: function (u) {
        var p = rodilla(u, {
            p: [0, 0, 0],
            suelo: altoB
          }),
          s = C.sitio([0, p.o[1] - 0.545, 0], 0);
        p.torax[0] += 16;
        p.abdomen[0] += 8;
        p.cabeza[0] -= 4;
        C.lleva(p, 'L', s.w(0.47, 0.700, 0.52), 1, {
          polo: s.d(1, -0.3, -0.5),
          dedos: s.d(-0.55, -0.05, 0.75),
          pulgar: s.d(-0.4, 0.8, 0.2)
        });
        C.lleva(p, 'R', s.w(lerp(-0.18, -0.06, u / 0.74), 0.80, 0.46), 1, {
          polo: s.d(-1, -0.3, -0.3),
          dedos: s.d(0.35, -0.55, 0.8),
          pulgar: s.d(0.8, 0.5, 0.1)
        });
        return p;
      }
    }],
    obj: function (ob, u, t, F) {
      G.mapa(ob, 'mp', C.Mr([0.02, F[0].pelvis.o[1] + 0.135, 0.60], 24, 0, 0));
    },
    luces: function (F) {
      return [{
        p: add(F[0].cabeza.o, [0.35, 0.30, 0.75]),
        alcance: 2.2,
        color: 0xFFE8B8,
        k: 1.3
      }];
    },
    cam: [[0.55, 1.35, 1.95], [0.0, 0.90, 0.22], [0.35, 1.36, 1.80], [0.0, 0.92, 0.22], 42]
  });
  (function () {
    var A = C.senal('se-izq', [['COSTA', 0.52, '#14110F', '', 0.52]], 0.78, 0.26, {
        y: 1.62,
        postes: 1,
        fondo: '#FFD400',
        borde: '#14110F',
        r: 0.035
      }),
      B = C.senal('se-der', [['CIMA', 0.52, '#14110F', '', 0.52]], 0.78, 0.26, {
        y: 1.62,
        postes: 1,
        fondo: '#FBF8F1',
        borde: '#14110F',
        r: 0.035
      });
    toma(105.86, 107.05, 'decidir', 'bosque', {
      luz: LUZ.seAlba,
      figs: [{
        modelo: de({
          fino: true,
          manoL: 'senala'
        }),
        sudor: 0.7,
        cara: function (t) {
          return t > 106.42 ? {
            boca: 'dientes',
            cejas: 0.8,
            mira: [0.5, 0],
            parpado: 0.1
          } : {
            boca: 'o',
            abre: 0.3,
            cejas: -0.3,
            alza: 0.3,
            mira: [t > 106.14 ? 0.8 : -0.8, 0],
            parpado: 0
          };
        },
        pose: function (u) {
          var g = suave(0.24, 0.38, u),
            h = suave(0.54, 0.76, u),
            p = parado(u, {
              p: [0, 0, 0],
              suelo: altoB
            });
          p.cabeza[1] = lerp(-38, 36, g) * (1 - 0.35 * h);
          p.torax[1] = lerp(-9, 9, g);
          return C.lleva(p, 'L', [0.62, 1.42, 0.24], h, {
            polo: [0.3, -1, -0.1],
            dedos: norma([1, 0.05, 0.30]),
            pulgar: [0, 1, 0]
          });
        }
      }],
      obj: function (ob) {
        C.ponSenal(ob, 'si', A, [-0.66, altoB(-0.66, -0.9), -0.9], 14, 0.86);
        C.ponSenal(ob, 'sd', B, [0.68, altoB(0.68, -0.9), -0.9], -14, 0.86);
      },
      cam: [[-0.10, 1.38, 3.55], [0, 1.42, 0], [0.05, 1.44, 3.15], [0, 1.46, 0], 46]
    });
  })();
  // el bote contra el amanecer
  (function () {
    var g = conBote(-5.4, -3.5, {
      A: {
        v: 2.9,
        f: 1.38
      }
    });
    toma(107.05, 108.32, 'en equipo', 'costa', {
      luz: Object.assign({}, LUZ.seOcaso, {
        sol: [-0.93, 0.14, 0.10],
        solK: 1.9,
        ambK: 0.40
      }),
      figs: g,
      desde: 0.6,
      arma: pasos(g),
      sombraR: 5,
      obj: function (ob, u, t, F) {
        pontBote(ob, 'bt', F, LADO);
      },
      polvo: polvos(g, {
        k: 0.7
      }),
      cam: function (q, t, u, F) {
        var o = F[2].pelvis.o;
        return {
          p: [o[0] + lerp(6.6, 6.0, q), 0.62, o[2] + lerp(1.7, 0.4, q)],
          m: [o[0], 1.32, o[2] + 0.2],
          fov: 46,
          rola: lerp(2, -1, q),
          libre: true,
          ap: 0.002
        };
      }
    });
  })();
  // por debajo de la red
  (function () {
    var AL = function (x, z) {
        return 0.98 - 0.10 * Math.pow(Math.sin((x + 3) * 1.9) * Math.sin(z * 1.6), 2);
      },
      L = [[0, 0], [-1.05, -1.3], [1.05, -1.8]].map(function (q, i) {
        return C.gateador({
          suelo: C.altoCosta,
          x: q[0],
          z: q[1],
          v: 0.85,
          f: 1.15,
          alto: 0.50,
          tronco: -14,
          fase: i * 0.33,
          cansa: 0.5,
          mira: -10
        });
      });
    toma(108.32, 109.86, 'responder', 'costa', {
      luz: LUZ.seGris,
      desde: 0.3,
      figs: L.map(function (g, i) {
        return {
          modelo: i ? otro(i, {
            lejos: true,
            manoL: 'abierta',
            manoR: 'abierta'
          }) : de({
            manoL: 'abierta',
            manoR: 'abierta'
          }),
          lejos: i > 0,
          cara: ESF,
          sudor: i ? 0 : 0.9,
          pose: function (u) {
            return C.gatea(u, g);
          }
        };
      }),
      obj: function (ob) {
        pon(ob, 'red', function () {
          return C.red(AL, -2.3, 2.3, -5.5, 2.4, {
            celda: 0.42,
            color: 0x3A3630
          });
        }, null, L0);
        pon(ob, 'redP', function () {
          var L = [];
          [-2.3, 0, 2.3].forEach(function (x) {
            [2.4, -5.5].forEach(function (z) {
              if (x || z < 0) L.push(P.cil(0.05, 0.06, 1.12, 0x7A5634, 0, [x, 0.55, z], null, 14));
            });
          });
          L.push(P.cil(0.030, 0.030, 4.7, 0x7A5634, 0, [0, 1.06, 2.4], [0, 0, 90], 12));
          return C.juntar(L);
        }, null, {
          linea: 0.0012
        });
      },
      polvo: function (e, u, t, F) {
        F.forEach(function (f, i) {
          ['manoL', 'manoR'].forEach(function (h, j) {
            var c = u * 1.15 + j * 0.5 + i * 0.33,
              k0 = Math.floor(c);
            C.humo(e, [f[h].o[0], 0.04, f[h].o[2]], (c - k0) / 1.15, {
              n: 7,
              v: 0.8,
              sem: k0 * 3 + j + i * 7,
              dir: [0, 0.6, 0.5],
              tam: 0.6,
              vida: 0.4,
              alfa: 0.4,
              tono: [0.88, 0.78, 0.60]
            });
          });
        });
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o;
        return {
          p: [lerp(0.55, 0.25, q), 0.36, o[2] + lerp(3.4, 2.75, q)],
          m: [0, 0.52, o[2] + 0.3],
          fov: 46,
          rola: lerp(-4, 1, q),
          libre: true,
          ap: 0.003
        };
      }
    });
  })();
  // se cae y el equipo lo levanta
  (function () {
    var sube = function (u) {
        return suave(0.75, 1.55, u);
      },
      M = function (u) {
        return [0.40, lerp(0.98, 1.16, sube(u)), 0.20];
      };
    toma(109.86, 112.41, 'lo levantan', 'costa', {
      luz: LUZ.seAlba,
      figs: [{
        modelo: de({
          manoL: 'agarra',
          manoR: 'puno'
        }),
        sudor: 1,
        cara: function (t) {
          return t < 110.7 ? CANSA(t) : ESF(t);
        },
        pose: function (u) {
          var a = rodilla(u, {
              p: [0, 0, 0]
            }),
            b = parado(u, {
              p: [0, 0, 0.12]
            }),
            k = sube(u),
            p;
          a.torax[0] += 14 * (1 - suave(0.3, 0.7, u));
          a.cabeza[0] += 18 * (1 - suave(0.3, 0.7, u));
          p = C.mezclaPose(a, b, k);
          return C.lleva(p, 'L', M(u), suave(0.15, 0.50, u), {
            polo: [0.6, -0.9, 0.2],
            dedos: norma([0.75, 0.35, 0.35]),
            pulgar: norma([-0.1, 0.9, -0.3])
          });
        }
      }, {
        modelo: otro(1, {
          lejos: true,
          manoL: 'abierta',
          manoR: 'agarra'
        }),
        lejos: true,
        cara: function (t) {
          return {
            boca: Math.sin(t * 17) > 0 ? 'abierta' : 'dientes',
            abre: 0.6,
            cejas: 0.5,
            parpado: C.parpado(t, 0.6)
          };
        },
        pose: function (u) {
          var k = sube(u),
            s = C.sitio([0.92, 0, 0.0], -52),
            p = parado(u, {
              p: [0.92, 0, 0.0],
              rumbo: -52,
              adelanta: 0.12
            });
          p.pelvis[0] += lerp(14, 2, k);
          p.torax[0] += lerp(12, 0, k);
          p.cabeza[0] -= 6;
          return C.lleva(p, 'R', add(M(u), [0.05, 0.02, -0.005]), suave(0.05, 0.45, u), {
            polo: s.d(-0.8, -0.8, -0.1),
            dedos: norma([-0.75, 0.30, 0.30]),
            pulgar: norma([0.1, 0.9, 0.3])
          });
        }
      }, {
        modelo: otro(3, {
          lejos: true
        }),
        lejos: true,
        pose: function (u) {
          return parado(u, {
            p: [-1.15, 0, -1.5],
            rumbo: 26
          });
        }
      }, {
        modelo: otro(4, {
          lejos: true
        }),
        lejos: true,
        pose: function (u) {
          return parado(u + 2, {
            p: [0.35, 0, -2.0],
            rumbo: -4
          });
        }
      }],
      polvo: function (e, u) {
        C.brisa(e, u, [0, -1], C.altoCosta);
      },
      cam: [[-0.75, 0.85, 3.4], [0.28, 0.98, 0], [-0.25, 1.25, 3.2], [0.30, 1.25, 0], 46]
    });
  })();

  /* ============================================================
     14 · UNIFORME Y BOTAS
     ============================================================ */
  (function () {
    var L = [];
    for (var i = 0; i < 9; i++) L.push([(i % 2 ? 0.55 : 0) + 0.1 * azar(i), -i * 1.25, i ? otro(i, {
      lejos: true,
      manoL: 'puno',
      manoR: 'puno',
      mochila: true
    }) : de({
      mochila: true
    }), i > 0]);
    var g = grupo(L, {
      en: [4.2, -10],
      alto: C.altoCosta,
      cara: CANSA,
      sudor: 0.9,
      A: {
        v: 2.7,
        f: 1.36
      }
    });
    toma(112.41, 115.98, 'sobre la arena', 'costa', {
      luz: LUZ.seOcaso,
      z: -2,
      figs: g,
      desde: 1,
      arma: pasos(g),
      sombraR: 8,
      polvo: polvos(g, {
        k: 1
      }),
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o,
          e = suave(0, 1, q);
        return {
          p: [o[0] + lerp(3.6, -2.0, e), lerp(4.2, 0.75, e), o[2] + lerp(6.8, 4.3, e)],
          m: [o[0], lerp(0.6, 1.25, e), o[2] - lerp(3.4, 0.9, e)],
          fov: 50,
          rola: lerp(5, 0, e),
          libre: true,
          ap: 0.0025
        };
      }
    });
    var g2 = grupo(L.slice(0, 5).map(function (q) {
      return [q[0] * 1.3 - 0.3, q[1], q[2], q[3]];
    }), {
      en: [0, 0],
      alto: altoD,
      cara: CANSA,
      sudor: 0.9,
      A: {
        v: 2.6,
        f: 1.34
      }
    });
    toma(115.98, 117.92, 'las botas', 'desierto', {
      luz: LUZ.seDesierto,
      figs: g2,
      desde: 0.6,
      arma: pasos(g2),
      polvo: polvos(g2, {
        k: 1.4
      }),
      sombraR: 4,
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o;
        return {
          p: [o[0] + lerp(-1.6, -0.9, q), 0.22, o[2] + lerp(3.2, 2.9, q)],
          m: [o[0], lerp(0.36, 0.44, q), o[2] + 0.1],
          fov: 30,
          rola: lerp(-6, -2, q),
          libre: true,
          ap: 0.006
        };
      }
    });
  })();
  (function () {
    var AZ = function (i) {
        return [0, -24, 26, 0][i];
      },
      L = [[0, 0], [-1.1, -1.6], [1.1, -2.1], [0, -3.5]].map(function (q, i) {
        return [q[0], q[1], comando({
          tor: !i,
          mas: i ? {
            lejos: true,
            mochila: true
          } : {
            mochila: true
          }
        }), i > 0];
      }),
      g = grupo(L, {
        alto: altoD,
        camina: true,
        sueltos: true,
        cara: OJO,
        A: {
          v: 1.5,
          f: 0.95
        },
        retoca: function (p, u, i) {
          p.torax[0] += 8;
          p.cabeza[0] -= 6;
          return C.conFusil(p, 0.7, dirR(AZ(i), -0.05));
        }
      });
    toma(117.92, 119.42, 'como una mision', 'desierto', {
      luz: Object.assign({}, LUZ.seOcaso, {
        dens: 0.012
      }),
      figs: g,
      desde: 1,
      arma: pasos(g),
      sombraR: 5,
      obj: function (ob, u, t, F) {
        F.forEach(function (f, i) {
          fusil(ob, 'fu' + i, f, 0.7, dirR(AZ(i), -0.05));
        });
      },
      polvo: function (e, u, t, F) {
        polvos(g, {
          k: 1
        })(e, u);
        C.brisa(e, u, [0, 0], altoD);
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o;
        return {
          p: [o[0] + lerp(1.9, 1.2, q), 0.30, o[2] + lerp(4.0, 3.5, q)],
          m: [o[0], 1.22, o[2] - 0.6],
          fov: 50,
          rola: lerp(3, -1, q),
          libre: true,
          ap: 0.0025
        };
      }
    });
  })();
  (function () {
    var L = [[0, 0], [1.05, -0.7], [-1.05, -0.9], [0.5, -2.1], [-0.6, -2.4]].map(function (q, i) {
        return [q[0], q[1], i ? otro(i, {
          lejos: true,
          manoL: 'puno',
          manoR: 'puno'
        }) : de({
          manoL: 'puno',
          manoR: 'puno'
        }), i > 0];
      }),
      g = grupo(L, {
        en: [-10.6, 0],
        rumbo: 90,
        camina: true,
        sueltos: true,
        alto: C.altoCosta,
        cara: CANSA,
        sudor: 1,
        A: {
          v: 1.15,
          f: 0.80
        },
        retoca: function (p, u) {
          p.torax[0] += 7;
          p.cabeza[0] += 3;
          return p;
        }
      }),
      OL = function (u) {
        return {
          x: -13.6 + 0.5 * u,
          z0: -7,
          z1: 7,
          h: 0.9,
          cae: 0.35 + 0.2 * Math.sin(u),
          y: C.nivelCosta,
          t: u + 5,
          sem: 12
        };
      };
    toma(119.42, 122.22, 'empapados', 'costa', {
      luz: Object.assign({}, LUZ.seGris, {
        solK: 0.95,
        ambK: 0.62,
        dens: 0.014
      }),
      figs: g,
      desde: 0.5,
      arma: pasos(g),
      paso: 'agua',
      sombraR: 4,
      obj: function (ob, u) {
        G.rompe(ob, 'ola', OL(u));
      },
      polvo: function (e, u, t, F) {
        C.espuma(e, OL(u), u, 0.8);
        F.forEach(function (f, i) {
          C.pisaAgua(e, f, u * 0.5 + i * 0.2, u, 22);
          chorrea(e, f, u + i, i ? 14 : 46, C.nivelCosta);
        });
        C.lluvia(e, u, [F[0].pelvis.o[0] + 1.2, 0, 0], C.altoCosta, {
          n: 340,
          radio: 4,
          h: 4.2,
          alfa: 0.42
        });
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o;
        return {
          p: [o[0] + lerp(3.9, 2.9, q), lerp(0.35, 0.62, q), lerp(1.3, 0.5, q)],
          m: [o[0], lerp(0.95, 1.12, q), 0],
          fov: 46,
          rola: lerp(-3, 1, q),
          libre: true,
          ap: 0.0035
        };
      }
    });
  })();

  /* ============================================================
     15 · SIN SABER CUANDO
     ============================================================ */
  // la columna con el tronco al hombro, de noche y con lluvia
  (function () {
    var L = [0, 1, 2, 3, 4].map(function (i) {
        return [0, -i * 0.98, i ? otro(i, {
          lejos: true,
          manoL: 'abierta',
          manoR: 'abierta'
        }) : de({
          manoL: 'abierta',
          manoR: 'abierta'
        }), i > 0];
      }),
      hom = function (F) {
        return C.pegado(F, 'torax', [-0.315, 1.475, 0.0]);
      },
      g = grupo(L, {
        camina: true,
        cara: CANSA,
        sudor: 1,
        alto: C.altoCosta,
        A: {
          v: 1.25,
          f: 0.86
        },
        retoca: function (p, u) {
          p.torax[0] += 5;
          p.torax[2] += 3;
          p.cabeza[2] -= 5;
          var F = C.esqueleto(p),
            h = hom(F),
            T = F.torax;
          C.lleva(p, 'R', add(h, [-0.045, 0.085, 0.245]), 1, {
            polo: [-1, -0.5, 0.2],
            dedos: norma([0.45, 0.9, -0.1]),
            pulgar: norma([0, 0.1, -1])
          });
          return p;
        }
      }),
      ins = grupo([[1.25, -0.9, otro(2, {
        lejos: true,
        manoR: 'agarra'
      }), 1, function (t) {
        return {
          boca: Math.sin(t * 17) > -0.2 ? 'abierta' : 'dientes',
          abre: 0.8,
          cejas: 1,
          parpado: 0.1
        };
      }]], {
        camina: true,
        alto: C.altoCosta,
        A: {
          v: 1.25,
          f: 0.86,
          fase: 0.5
        },
        retoca: function (p, u) {
          p.cabeza[1] -= 34;
          p.torax[1] -= 12;
          var F = C.esqueleto(p);
          return C.lleva(p, 'R', C.pegado(F, 'cabeza', [-0.055, 1.485, 0.255]), 1, {
            polo: [-0.8, -0.9, 0.2],
            dedos: norma(add(F.cabeza.Y, mul(F.cabeza.X, 0.5))),
            pulgar: F.cabeza.Z
          });
        }
      }),
      figs = g.concat(ins);
    toma(122.22, 125.52, 'lo peor', 'costa', {
      luz: NOCHE,
      co: {
        focos: [[5.5, -14], [-3.5, -15]]
      },
      figs: figs,
      desde: 1,
      arma: pasos(g),
      sombraR: 5,
      obj: function (ob, u, t, F) {
        var c = [0, 0, 0],
          i;
        for (i = 0; i < 5; i++) c = add(c, hom(F[i]));
        c = mul(c, 0.2);
        G.tronco(ob, 'tr', C.Mt([c[0] - 0.02, c[1] + 0.150, c[2]], 90), 5);
        var h = F[5].cabeza;
        G.megafono(ob, 'meg', C.Me(C.pegado(F[5], 'cabeza', [0, 1.590, 0.175]), h.X, h.Y, h.Z));
      },
      polvo: function (e, u, t, F) {
        F.slice(0, 2).forEach(function (f, i) {
          vaho(e, f, u + i * 0.5, 0.8);
          chorrea(e, f, u, 20, 0);
        });
        C.lluvia(e, u, [0, 0, F[0].pelvis.o[2] + 0.8], C.altoCosta, {
          n: 340,
          radio: 4,
          h: 4.4,
          alfa: 0.45
        });
      },
      luces: function (F) {
        var o = F[0].pelvis.o;
        return [{
          p: [o[0] + 2.2, 2.9, o[2] + 3.0],
          alcance: 8,
          color: 0xFFF1CC,
          k: 1.5
        }];
      },
      cam: function (q, t, u, F) {
        var o = F[0].pelvis.o;
        return {
          p: [o[0] + lerp(0.55, 1.75, suave(0, 1, q)), lerp(0.7, 1.15, q), o[2] + lerp(4.3, 3.4, q)],
          m: [o[0] + 0.12, 1.25, o[2] - 0.5],
          fov: 48,
          rola: lerp(-3, 1, q),
          libre: true,
          ap: 0.003
        };
      }
    });
  })();
  // el reloj que no para
  toma(125.52, 129.31, 'sin saber cuando', 'patio', {
    pa: {
      barras: false
    },
    luzT: function (t) {
      return losDias(0.72 + Math.pow((t - 125.52) / 3.79, 1.25) * 2.6);
    },
    sombraR: 4.5,
    figs: [[0, 0], [-1.25, -1.0], [1.25, -1.0]].map(function (q, i) {
      return {
        modelo: i ? otro(i, {
          lejos: true,
          manoL: 'abierta',
          manoR: 'abierta'
        }) : de({
          manoL: 'abierta',
          manoR: 'abierta'
        }),
        lejos: i > 0,
        cara: i ? CANSA : function (t) {
          return CANSA(t);
        },
        sudor: i ? 0 : 1,
        pose: function (u) {
          return C.flexion(u, {
            p: [q[0], 0, q[1]],
            k: cic(u, 0.72, i)
          });
        }
      };
    }),
    obj: function (ob, u, t) {
      var h = 0.2 + 1.2 * u + 1.35 * u * u;
      G.relojote(ob, 'rj', [0, 1.86, -3.6], 0, 1.15, h / 12 * 3, h);
      pon(ob, 'rjp', function () {
        return C.juntar([P.cil(0.09, 0.12, 0.8, 0x3A3D44, 3, [0, 0.4, -3.62], null, 16), P.caja(1.3, 0.10, 0.5, 0x3A3D44, 0, [0, 0.05, -3.62])]);
      }, null, {
        linea: 0.0012
      });
    },
    cam: [[0.65, 0.66, 3.9], [0, 0.80, -0.6], [-0.35, 0.85, 3.5], [0, 0.80, -0.8], 52]
  });

  /* ============================================================
     16 · LA PREGUNTA
     ============================================================ */
  habla(129.31, 131.42, 'y tu', 'costa', {
    luz: LUZ.seOcaso,
    p: [0, 0, 0],
    modelo: de({
      fino: true,
      manoR: 'senala'
    }),
    cara: function () {
      return {
        cejas: 0.35
      };
    },
    retoca: function (p, T, v) {
      var k = 1 - suave(130.30, 130.70, T);
      C.gesto(p, T, v, 'explica', 0, {
        kg: suave(130.30, 130.75, T)
      });
      return C.lleva(p, 'R', [-0.20, 1.36 + 0.015 * v, 0.50], k, {
        polo: [-0.8, -0.9, -0.1],
        dedos: norma([0.12, 0.04, 1]),
        pulgar: [0, 1, 0]
      });
    },
    obj: function (ob) {
      G.bote(ob, 'bt', C.Mt([-1.5, 0.01, -3.0], 30));
    },
    polvo: function (e, u) {
      C.brisa(e, u, [0, -1], C.altoCosta);
    },
    cam: [[0.35, 1.50, 2.45], [0, 1.52, 0], [0.15, 1.52, 2.10], [0, 1.54, 0], 42]
  });
  habla(131.42, 134.01, 'navy seal', 'costa', {
    luz: LUZ.seOcaso,
    p: [0, 0, 0],
    modelo: comando({
      tor: true,
      mas: {
        fino: true,
        visor: 'arriba',
        manoR: 'senala'
      }
    }),
    cara: function () {
      return {
        cejas: 0.3
      };
    },
    retoca: function (p, T, v) {
      var k = suave(132.85, 133.15, T);
      C.gesto(p, T, v, 'jarra', 0, {
        kg: 1 - k
      });
      return C.lleva(p, 'R', [-0.27, 1.12 + 0.05 * Math.sin(T * 9), 0.40], k, {
        polo: [-0.9, 0.1, -0.2],
        dedos: norma([0.08, -1, 0.15]),
        pulgar: [0.6, 0, 1]
      });
    },
    obj: function (ob) {
      G.bote(ob, 'bt', C.Mt([-1.5, 0.01, -3.0], 30));
    },
    polvo: function (e, u) {
      C.brisa(e, u, [0, -1], C.altoCosta);
    },
    cam: [[-0.45, 1.36, 2.75], [0, 1.42, 0], [-0.10, 1.46, 2.35], [0, 1.48, 0], 44]
  });

  /* ---------------- los rotulos y el sonido ---------------- */
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Así entrena un Navy SEAL (cine 3D)',
    etapasDe: 0,
    etapaPre: '',
    paso: 'arena',
    accion: 2.1,
    escenas: [{
      nombre: 'gancho',
      dur: 5.64,
      vo: 'Si estás loco y algún día quieres entrenar como un Navy SEAL, mira este video.'
    }, {
      nombre: 'quienes son',
      dur: 5.68,
      vo: 'Los Navy SEALs son la principal fuerza de operaciones especiales de la Armada de los Estados Unidos.'
    }, {
      nombre: 'mar aire y tierra',
      dur: 10.37,
      vo: 'Están entrenados para operar en el mar, aire y tierra, pero su especialidad y diferenciador de otras unidades especiales es llevar a cabo operaciones bajo el agua.'
    }, {
      nombre: 'un dia',
      dur: 5.18,
      vo: 'El día habitual de un Navy SEAL puede variar, pero normalmente se ve así.'
    }, {
      nombre: 'cuatro y media',
      dur: 8.54,
      vo: 'Arrancan temprano, a las 4 y media de la mañana, con todo el grupo para hacer flexiones, dominadas y abdominales antes de desayunar.'
    }, {
      nombre: 'desayuno',
      dur: 7.75,
      vo: 'Luego toman el desayuno con alta ingesta de proteínas y carbohidratos para contrarrestar el gasto energético durante el día.'
    }, {
      nombre: 'correr',
      dur: 7.85,
      vo: 'Salen a correr como mínimo 6 kilómetros al día y pueden llegar hasta hacer 16 kilómetros por día.'
    }, {
      nombre: 'la playa',
      dur: 6.96,
      vo: 'También hacen ejercicios en playa, entrando y saliendo del mar en grupo, simulando una misión.'
    }, {
      nombre: 'bloque tecnico',
      dur: 12.63,
      vo: 'También tienen su bloque técnico y operativo, donde hacen prácticas de tiro, navegación terrestre, acuática, comunicaciones y procedimientos de asalto y buceo con el equipo.'
    }, {
      nombre: 'planificacion',
      dur: 6.27,
      vo: 'También hacen planificación, haciendo análisis de las misiones, ensayos en seco y coordinación de equipo.'
    }, {
      nombre: 'semana del infierno',
      dur: 10.29,
      vo: 'Los Navy SEALs tienen un programa que se llama la Semana del Infierno. Dura en total cinco días y medio. Tienen aproximadamente cuatro horas de sueño en total,'
    }, {
      nombre: 'los numeros',
      dur: 13.44,
      vo: 'más de 320 kilómetros acumulados en carreras, más de 20 horas diarias de actividad física y exposición constante al frío, agua, arena y agotamiento acumulado.'
    }, {
      nombre: 'el objetivo',
      dur: 11.81,
      vo: 'El objetivo de esta semana es determinar si los aspirantes conservan la capacidad de pensar, tomar decisiones, trabajar en equipo y responder físicamente bajo condiciones de agotamiento extremo.'
    }, {
      nombre: 'uniforme y botas',
      dur: 9.81,
      vo: 'Los aspirantes recorren largas distancias sobre la arena vestidos con uniforme y botas, como si fuera una misión, muchas veces completamente empapados.'
    }, {
      nombre: 'sin saber cuando',
      dur: 7.09,
      vo: 'Y lo peor de todo es que hacen todas estas actividades sin saber exactamente cuándo van a terminar.'
    }, {
      nombre: 'pregunta',
      dur: 4.70,
      vo: '¿Y tú? ¿Estás tan loco para convertirte en un Navy SEAL? Te leo en los comentarios.'
    }],
    rotulos: [[0.05, 1.95, '¿ESTÁS *LOCO*?', 1.35], [2.2, 3.85, '*NAVY SEAL*', 1.3], [6.1, 8.45, 'FUERZA DE *ÉLITE*', 1.2], [8.7, 10.38, 'ARMADA DE *EE. UU.*', 1.1], [13.05, 13.92, '*MAR*', 1.6], [14, 14.62, '*AIRE*', 1.6], [14.7, 15.46, '*TIERRA*', 1.5], [16, 18.35, 'SU *ESPECIALIDAD*', 1.15], [18.6, 21.6, 'BAJO EL *AGUA*', 1.25], [22, 24.5, '¿CÓMO ES SU *DÍA*?', 1.15], [28.3, 29.6, '¡*ARRIBA*!', 1.4], [29.72, 30.72, 'TODO EL *GRUPO*', 1.2], [30.85, 31.8, '*FLEXIONES*', 1.3], [31.88, 32.86, '*DOMINADAS*', 1.3], [32.95, 35.35, '*ABDOMINALES*', 1.2], [35.6, 37.25, 'EL *DESAYUNO*', 1.25], [37.45, 38.55, '*PROTEÍNAS*', 1.3], [38.75, 39.58, '*CARBOHIDRATOS*', 1.1], [40.1, 43.1, 'ENERGÍA PARA EL *DÍA*', 1.05], [43.45, 46.85, 'CORRER *CADA DÍA*', 1.2], [47.1, 50.95, 'HASTA *16 KM* AL DÍA', 1.1], [51.3, 53.4, '*ENTRAN* AL MAR', 1.2], [53.6, 55.9, 'CONTRA LA *OLA*', 1.2], [56.1, 57.9, 'COMO UNA *MISIÓN*', 1.1], [58.3, 61.2, 'BLOQUE *TÉCNICO*', 1.2], [61.35, 63.1, 'PRÁCTICA DE *TIRO*', 1.1], [63.22, 64.48, 'NAVEGACIÓN *TERRESTRE*', 0.98], [64.58, 65.46, 'Y *ACUÁTICA*', 1.3], [65.56, 66.72, '*COMUNICACIONES*', 1.08], [66.84, 68.4, '*ASALTO*', 1.4], [68.52, 70.55, '*BUCEO*', 1.45], [70.8, 73.7, '*ANÁLISIS* DE LA MISIÓN', 1], [73.84, 75.08, '*ENSAYO* EN SECO', 1.15], [75.2, 76.82, '*COORDINACIÓN*', 1.15], [77.1, 79.38, 'EL *PROGRAMA*', 1.2], [79.5, 81.88, 'SEMANA DEL *INFIERNO*', 1.05], [82, 83.68, '5 DÍAS Y *MEDIO*', 1.2], [84, 87.1, 'SUEÑO EN *TOTAL*', 1.15], [87.4, 91.55, '*CORRIENDO*', 1.3], [91.8, 94.48, 'ACTIVIDAD *CADA DÍA*', 1.05], [95, 96.88, '*FRÍO*', 1.6], [96.96, 97.63, '*AGUA*', 1.6], [97.7, 98.45, '*ARENA*', 1.6], [98.55, 100.55, '*AGOTAMIENTO*', 1.2], [101, 105.05, 'EL *OBJETIVO*', 1.25], [105.16, 105.84, '*PENSAR*', 1.5], [105.92, 107, '*DECIDIR*', 1.45], [107.1, 108.28, 'EN *EQUIPO*', 1.4], [108.4, 109.82, '*RESPONDER*', 1.25], [110, 112.35, 'AL *LÍMITE*', 1.35], [112.7, 115.9, '*SOBRE* LA ARENA', 1.2], [116.1, 117.88, 'UNIFORME Y *BOTAS*', 1.1], [118, 119.38, 'COMO UNA *MISIÓN*', 1.1], [119.7, 122.15, '*EMPAPADOS*', 1.3], [122.5, 125.45, 'LO *PEOR*', 1.4], [125.8, 129.25, '¿CUÁNDO *TERMINA*?', 1.15], [129.4, 131.38, '¿Y *TÚ*?', 1.6], [131.6, 134, '¿ESTÁS TAN *LOCO*?', 1.1]],
    contadores: [{
      de: 0,
      a: 6,
      cuando: 44.6,
      corre: [44.65, 45.6],
      hasta: 46.9,
      y: 1240,
      px: 190
    }, {
      de: 6,
      a: 16,
      cuando: 47.3,
      corre: [47.5, 49.4],
      hasta: 51.01,
      y: 1240,
      px: 190
    }, {
      de: 0,
      a: 4,
      unidad: 'HORAS',
      cuando: 84.7,
      corre: [84.75, 85.5],
      hasta: 87.16,
      y: 1240,
      px: 190
    }, {
      de: 0,
      a: 320,
      cuando: 87.7,
      corre: [87.75, 89.6],
      hasta: 91.62,
      y: 1240,
      px: 190
    }, {
      de: 0,
      a: 20,
      unidad: 'HORAS',
      cuando: 91.95,
      corre: [92.0, 92.9],
      hasta: 94.52,
      y: 1240,
      px: 190
    }],
    fichas: [[28.35, 29.6, '4:30 A. M.', 'rojo'], [83.0, 83.7, '132 HORAS', 'rojo']],
    claves: {
      loco: 'rojo',
      navy: 'amarillo',
      seal: 'amarillo',
      seals: 'amarillo',
      mar: 'amarillo',
      aire: 'amarillo',
      tierra: 'amarillo',
      agua: 'verde',
      especialidad: 'amarillo',
      flexiones: 'amarillo',
      dominadas: 'amarillo',
      abdominales: 'amarillo',
      'proteínas': 'verde',
      carbohidratos: 'verde',
      grupo: 'verde',
      'misión': 'amarillo',
      tiro: 'amarillo',
      asalto: 'amarillo',
      buceo: 'amarillo',
      infierno: 'rojo',
      'sueño': 'amarillo',
      'frío': 'verde',
      arena: 'amarillo',
      agotamiento: 'rojo',
      pensar: 'amarillo',
      decisiones: 'amarillo',
      equipo: 'verde',
      uniforme: 'amarillo',
      botas: 'amarillo',
      empapados: 'verde',
      peor: 'rojo',
      terminar: 'rojo',
      comentarios: 'amarillo'
    },
    suena: [['brazada', 0.15, 0.3], ['brazada', 1.1, 0.22], ['whoosh', 1.98, 0.42], ['ola', 2.1, 0.5], ['jadeo', 2.6, 0.4], ['whoosh', 3.88, 0.36], ['viento', 4.2, 0.25], ['whoosh', 5.64, 0.36], ['viento', 6, 0.35], ['whoosh', 8.5, 0.42], ['metal', 9, 0.25], ['pop', 9.7, 0.25], ['pop', 10.3, 0.22], ['whoosh', 11.32, 0.36], ['pasto', 11.6, 0.35], ['pasto', 12.2, 0.3], ['whoosh', 12.8, 0.36], ['ola', 12.9, 0.6], ['whoosh', 13.94, 0.42], ['viento', 13.96, 0.5], ['whoosh', 14.64, 0.36], ['arena', 14.7, 0.4], ['arena', 15.05, 0.35], ['whoosh', 15.48, 0.36], ['brazada', 17.75, 0.55], ['brazada', 18.15, 0.4], ['whoosh', 18.4, 0.42], ['brazada', 18.5, 0.3], ['whoosh', 19.86, 0.36], ['brazada', 20, 0.25], ['whoosh', 21.69, 0.36], ['whoosh', 24.55, 0.42], ['pop', 24.72, 0.3], ['pop', 24.98, 0.3], ['pop', 25.24, 0.3], ['pop', 25.5, 0.3], ['pop', 25.76, 0.3], ['pop', 26.02, 0.3], ['whoosh', 26.87, 0.36], ['bocina', 28.24, 0.18], ['crunch', 28.75, 0.25], ['whoosh', 29.62, 0.36], ['golpe', 29.7, 0.15], ['whoosh', 30.74, 0.42], ['jadeo', 31, 0.45], ['jadeo', 31.7, 0.4], ['whoosh', 31.82, 0.36], ['metal', 32, 0.2], ['whoosh', 32.88, 0.36], ['jadeo', 33.3, 0.45], ['jadeo', 34.3, 0.4], ['whoosh', 35.41, 0.42], ['whoosh', 37.3, 0.36], ['metal', 37.5, 0.15], ['whoosh', 39.62, 0.36], ['metal', 39.9, 0.12], ['whoosh', 43.16, 0.42], ['jadeo', 44.5, 0.4], ['whoosh', 46.9, 0.36], ['jadeo', 48.2, 0.45], ['whoosh', 51.01, 0.36], ['ola', 51.4, 0.45], ['brazada', 52.6, 0.45], ['whoosh', 53.45, 0.42], ['ola', 53.6, 0.65], ['brazada', 54, 0.4], ['brazada', 55.1, 0.4], ['whoosh', 55.98, 0.36], ['brazada', 56.3, 0.35], ['whoosh', 57.97, 0.36], ['viento', 58.1, 0.35], ['whoosh', 61.26, 0.42], ['golpe', 61.68, 0.35], ['golpe', 62.04, 0.35], ['golpe', 62.4, 0.35], ['pop', 62.74, 0.3], ['pop', 62.92, 0.3], ['whoosh', 63.14, 0.36], ['pasto', 63.3, 0.3], ['whoosh', 64.52, 0.42], ['brazada', 64.7, 0.35], ['whoosh', 65.5, 0.36], ['viento', 65.6, 0.3], ['whoosh', 66.76, 0.36], ['madera', 66.95, 0.5], ['whoosh', 68.44, 0.42], ['brazada', 68.6, 0.3], ['whoosh', 70.6, 0.36], ['pop', 70.9, 0.25], ['pop', 71.7, 0.2], ['pop', 72.6, 0.2], ['whoosh', 73.76, 0.36], ['whoosh', 75.12, 0.42], ['pop', 75.95, 0.25], ['whoosh', 76.87, 0.36], ['campana', 77, 0.3], ['viento', 77.5, 0.25], ['whoosh', 79.42, 0.36], ['ola', 80.4, 0.8], ['brazada', 80.95, 0.6], ['whoosh', 81.92, 0.42], ['viento', 82.1, 0.4], ['whoosh', 83.72, 0.36], ['viento', 84.2, 0.15], ['whoosh', 87.16, 0.36], ['arena', 87.6, 0.35], ['jadeo', 89, 0.4], ['whoosh', 91.62, 0.42], ['jadeo', 92, 0.45], ['madera', 93, 0.3], ['jadeo', 93.6, 0.45], ['whoosh', 94.52, 0.36], ['viento', 94.7, 0.4], ['brazada', 95.6, 0.25], ['whoosh', 96.92, 0.36], ['ola', 96.95, 0.8], ['arena', 97.75, 0.6], ['arena', 98.1, 0.5], ['whoosh', 98.48, 0.36], ['jadeo', 98.8, 0.6], ['jadeo', 99.7, 0.6], ['whoosh', 100.6, 0.36], ['viento', 101, 0.2], ['whoosh', 105.12, 0.42], ['pop', 105.3, 0.25], ['whoosh', 105.86, 0.36], ['pop', 106.45, 0.3], ['whoosh', 107.05, 0.36], ['arena', 107.3, 0.35], ['whoosh', 108.32, 0.42], ['arena', 108.6, 0.45], ['arena', 109.2, 0.4], ['whoosh', 109.86, 0.36], ['jadeo', 110, 0.55], ['golpe', 110.95, 0.2], ['whoosh', 112.41, 0.36], ['jadeo', 113, 0.4], ['whoosh', 115.98, 0.42], ['arena', 116.2, 0.5], ['arena', 116.7, 0.5], ['arena', 117.2, 0.5], ['whoosh', 117.92, 0.36], ['viento', 118.1, 0.35], ['whoosh', 119.42, 0.36], ['ola', 119.6, 0.45], ['brazada', 120.4, 0.4], ['brazada', 121.5, 0.35], ['whoosh', 122.22, 0.42], ['ola', 122.4, 0.2], ['brazada', 123.2, 0.3], ['jadeo', 124.2, 0.4], ['whoosh', 125.52, 0.36], ['jadeo', 126.3, 0.4], ['jadeo', 127.7, 0.4], ['whoosh', 129.31, 0.36], ['ola', 129.5, 0.25], ['whoosh', 131.42, 0.35], ['pop', 133, 0.3]]
  });
})(window);
