/* GENERADO por compilar.js desde zombis-2.jsx — no editar a mano. */
/* ============================================================
   APOCALIPSIS FIT · Capitulo 2: LEVANTA (la fuerza y la comida)
   Plano secuencia en un supermercado abandonado. Gancho: Passa levanta una
   estanteria con la espalda redonda y la tumba encima de dos zombis ("¿para que
   sirve el peso muerto? ¡para esto!"). Tor le muestra como se levanta sin
   romperse la espalda (bisagra de cadera) con un bidon, y despues lo lanza contra
   otro zombi; Passa tira una lata de atun. Llega la horda: trepan una estanteria
   (el agarre: el estudio de Leong), Tor sube a Passa de la mano. Arriba, la comida
   del fin del mundo (lo que dura y alimenta), el chiste de los BCAA y un golpe
   detras de la puerta del almacen: el publico decide en los comentarios.
   Dos versiones con la misma voz y la misma animacion; solo cambia la tarjeta de
   "en el capitulo anterior": zombis-2 (el capitulo 1 llego a 50 likes: Tor volvio
   por Passa) y zombis-2b (no llego: Passa escapo solo y Tor lo encontro aca).
   Evidencia: Leong DP, Teo KK, Rangarajan S y col. Prognostic value of grip
   strength: findings from the Prospective Urban Rural Epidemiology (PURE) study.
   Lancet. 2015;386(9990):266-273 (139 691 personas de 17 paises; por cada 5 kg
   menos de fuerza de agarre, el riesgo de muerte por cualquier causa fue 1,16
   veces mayor; es una asociacion, no prueba que el agarre sea la causa). La
   bisagra de cadera (cadera atras, espalda neutra, empuje de piernas) es la tecnica
   de levantar del piso de las guias de manejo manual de cargas. La comida: conservas
   de pescado, legumbres secas, arroz, avena y mani duran meses o anos sin heladera.
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var M = global.M,
    V = global.V,
    E3 = global.E3,
    PS = global.PS,
    P = global.P,
    N = global.N,
    B = global.B,
    A = global.REELS.ayudas,
    ZB = global.ZB,
    TOR3D = global.TOR3D;
  var Easing = global.Easing,
    clamp = global.clamp;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif";
  var ESCENAS = [{
    nombre: 'Gancho',
    habla: 'passa',
    dur: 3.8,
    vo: '¿Para qué sirve el peso muerto? ¡Para esto!'
  }, {
    nombre: 'La espalda',
    habla: 'tor',
    dur: 5.6,
    vo: 'Así te rompes la espalda. Cadera atrás, espalda recta y empuja con las piernas.'
  }, {
    nombre: 'Lanzar',
    habla: 'tor',
    dur: 3.0,
    vo: 'Y la fuerza también sirve para lanzar.'
  }, {
    nombre: 'Atún',
    habla: 'passa',
    dur: 1.8,
    vo: '¡Toma, atún!'
  }, {
    nombre: 'Agarre',
    habla: 'tor',
    dur: 6.2,
    vo: 'Y para trepar, agarre: cada cinco kilos menos, dieciséis por ciento más riesgo de morir.'
  }, {
    nombre: 'Entrénalo',
    habla: 'tor',
    dur: 4.2,
    vo: 'Entrénalo con peso muerto, dominadas y cargando peso al caminar.'
  }, {
    nombre: 'La comida',
    habla: 'passa',
    dur: 2.6,
    vo: '¿Y qué comemos en el fin del mundo?'
  }, {
    nombre: 'Qué agarrar',
    habla: 'tor',
    dur: 5.6,
    vo: 'Atún, legumbres, arroz, avena y maní: duran meses y te dan proteína y energía.'
  }, {
    nombre: 'BCAA',
    habla: 'passa',
    dur: 1.8,
    vo: '¡Mira, Tor! ¡BCAA!'
  }, {
    nombre: 'Otra vez',
    habla: 'tor',
    dur: 1.8,
    vo: '¿Otra vez con eso?'
  }, {
    nombre: 'Tú decides',
    habla: 'tor',
    dur: 5.6,
    vo: '¿Escuchaste eso? Ahí hay comida... o una horda. Comenta ABRIR o HUIR.'
  }];
  function habla(b, T, quien) {
    for (var i = 0; i < ESCENAS.length; i++) if (ESCENAS[i].habla === quien && b.entre(T, [i, 0], [i, 1])) return b.k(T, [i, 0.03], [i, 0.28], Easing.easeInOutSine) * (1 - b.k(T, [i, 0.8], [i, 1], Easing.easeInOutSine));
    return 0;
  }

  /* ---------------- el lugar ---------------- */
  var E1 = [-0.65, -0.4]; // la estanteria que tumba Passa (cae hacia -x)
  var E2 = [1.25, -1.6]; // la que trepan (de frente a la camara)
  var ALTO = 2.13,
    BORDE = -1.04; // la tapa de E2 y su borde de adelante
  var P0 = [-0.2, -0.4],
    T0 = [1.57, 0.55],
    BID0 = [1.07, 0.55],
    BS = 0.6; // el bidon, a escala 0,6
  var TB = [0.85, -0.69],
    PB = [1.7, -0.69]; // donde trepan Tor y Passa
  var TA = [0.85, -1.3],
    PA = [1.7, -1.3]; // arriba
  var ZG = [[-2.75, -0.95], [-3.3, 0.12]]; // los dos del gancho (caminan hacia +x)
  var Z2a = [-3.6, -3.4],
    Z2b = [-1.05, -2.25]; // el del bidon
  var Z3a = [4.0, 1.7],
    Z3b = [2.4, 1.05]; // el de la lata
  var HORDA = [[[-3.6, -2.6], [0.5, -0.22]], [[-3.8, 1.6], [1.3, 0.02]], [[3.8, -2.6], [2.15, -0.24]]];
  var PUERTA = [0, 1.15, -5.05];
  function lerp(a, c, k) {
    return a + (c - a) * k;
  }
  function lerp2(a, c, k) {
    return [lerp(a[0], c[0], k), lerp(a[1], c[1], k)];
  }
  function rumbo(d) {
    return Math.atan2(d[0], d[1]) * 180 / Math.PI;
  }
  function arriba(p, h) {
    ['cadera', 'pieI', 'pieD', 'manoI', 'manoD'].forEach(function (n) {
      if (p[n]) p[n] = [p[n][0], p[n][1] + h, p[n][2]];
    });
    return p;
  }
  // un punto local (la figura mira a +z) de una figura en x, z que mira hacia ang -> el mundo (igual que PS.girar)
  function mundo(l, ang, x, z) {
    var a = ang * Math.PI / 180,
      c = Math.cos(a),
      s = Math.sin(a);
    return [x + l[0] * c + l[2] * s, l[1], z - l[0] * s + l[2] * c];
  }
  function medio(a, c) {
    return [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2];
  }
  function arco(a, c, u, alto) {
    return [lerp(a[0], c[0], u), lerp(a[1], c[1], u) + alto * 4 * u * (1 - u), lerp(a[2], c[2], u)];
  }

  /* ---------------- poses (locales: la figura mira a +z) ---------------- */
  // levantar del piso: k 0 abajo .. 1 de pie; curva 1 = la espalda redonda (el error); mz: a que distancia agarra
  function levanta(k, curva, mz, my0, my1, hx) {
    var e = Easing.easeInOutSine(clamp(k, 0, 1)),
      cu = curva || 0,
      ax = hx || 0.3;
    var inc = 50 * (1 - e) + 22 * cu * (1 - 0.5 * e);
    var mano = function (s) {
      return E3.lerp3([s * ax, my0, mz], [s * ax, my1, mz - 0.06], e);
    };
    return {
      cadera: E3.lerp3([0, 0.7, -0.27], [0, 1.0, -0.02], e),
      tronco: [inc, 0, 0],
      cabeza: [-inc * 0.35 + 12 - 30 * cu, 0, 0],
      hombros: {
        sube: 0.3 * cu
      },
      pieI: [-0.16, 0.115, 0.03],
      pieD: [0.16, 0.115, 0.03],
      rodillaI: [0.15, 0, 1],
      rodillaD: [0.15, 0, 1],
      manoI: mano(-1),
      manoD: mano(1),
      codoI: [0.6, -0.4, -1],
      codoD: [0.6, -0.4, -1]
    };
  }
  // trepar una pared de alto h con el borde a d adelante: su 0 (de pie, manos arriba) .. 1 (de pie arriba)
  var PIERNAS = {
    rodillaI: [0.1, 0, 1],
    rodillaD: [0.1, 0, 1]
  };
  function trepa(su, h, d) {
    var K = [{
      cadera: [0, 1.0, 0],
      tronco: [-4, 0, 0],
      cabeza: [-24, 0, 0],
      manoI: [-0.25, h + 0.03, d],
      manoD: [0.25, h + 0.03, d],
      pieI: [-0.15, 0.115, 0.02],
      pieD: [0.15, 0.115, 0.02],
      codoI: [0.6, 0, -0.3],
      codoD: [0.6, 0, -0.3]
    }, {
      cadera: [0, h - 0.62, d - 0.24],
      tronco: [4, 0, 0],
      cabeza: [-14, 0, 0],
      manoI: [-0.25, h + 0.03, d],
      manoD: [0.25, h + 0.03, d],
      pieI: [-0.15, h - 1.4, d - 0.12],
      pieD: [0.15, h - 1.32, d - 0.1],
      codoI: [0.6, -1, -0.2],
      codoD: [0.6, -1, -0.2]
    }, {
      cadera: [0, h + 0.3, d + 0.02],
      tronco: [72, 0, 0],
      cabeza: [-34, 0, 0],
      manoI: [-0.27, h + 0.03, d + 0.36],
      manoD: [0.27, h + 0.03, d + 0.36],
      pieI: [-0.15, h - 0.55, d - 0.12],
      pieD: [0.15, h + 0.14, d + 0.2],
      codoI: [0.6, -1, 0],
      codoD: [0.6, -1, 0]
    }, {
      cadera: [0, h + 1.0, d + 0.26],
      tronco: [0, 0, 0],
      cabeza: [0, 0, 0],
      manoI: [-0.3, h + 0.84, d + 0.3],
      manoD: [0.3, h + 0.84, d + 0.3],
      pieI: [-0.15, h + 0.115, d + 0.28],
      pieD: [0.15, h + 0.115, d + 0.28],
      codoI: [0.6, -1, 0],
      codoD: [0.6, -1, 0]
    }].map(function (q) {
      return Object.assign(q, PIERNAS);
    });
    var x = clamp(su, 0, 1) * 3,
      i = Math.min(2, Math.floor(x)),
      u = Easing.easeInOutSine(x - i);
    var p = PS.mezclar(K[i], K[i + 1], u);
    p._libre = true;
    return p;
  }
  // de pie arriba de la estanteria
  function enLoAlto(T, x, z, ang, gesto, lado, fase) {
    return arriba(PS.girar(PS.depie(T + (fase || 0), {
      x: 0,
      z: 0,
      gesto: gesto,
      lado: lado
    }), ang, x, z), ALTO);
  }
  function depieEn(T, x, z, ang, gesto, lado, fase) {
    return PS.girar(PS.depie(T + (fase || 0), {
      x: 0,
      z: 0,
      gesto: gesto,
      lado: lado
    }), ang, x, z);
  }

  /* ---------------- los zombis ---------------- */
  // los dos del gancho caminan hacia +x hasta que les cae la estanteria
  function posGancho(i, T) {
    return [ZG[i][0] + 0.2 * T, ZG[i][1]];
  }
  function posZ2(T, b) {
    return lerp2(Z2a, Z2b, b.k(T, [1, 0.55], [2, 0.7], Easing.easeOutSine));
  }
  function posZ3(T, b) {
    return lerp2(Z3a, Z3b, b.k(T, [2, 0.0], [3, 0.42], Easing.easeOutSine));
  }
  function posHorda(i, T, b) {
    return lerp2(HORDA[i][0], HORDA[i][1], b.k(T, [3, 0.35], [5, 0.25], Easing.easeOutSine));
  }

  /* ---------------- el bidon, la lata y la estanteria ---------------- */
  var ANG_TIRO = rumbo([Z2b[0] - T0[0], Z2b[1] - T0[1]]),
    ANG_LATA = rumbo([Z3b[0] - P0[0], Z3b[1] - P0[1]]);
  var SUELTA_B = mundo([0, 1.6, 0.62], ANG_TIRO, T0[0], T0[1]),
    BLANCO_B = [Z2b[0], 1.25, Z2b[1]];
  var SUELTA_L = mundo([0.18, 1.45, 0.6], ANG_LATA, P0[0], P0[1]),
    BLANCO_L = [Z3b[0], 1.62, Z3b[1]];
  function caeE1(T, b) {
    return 0.35 * b.k(T, [0, 0.04], [0, 0.46]) + 0.65 * b.k(T, [0, 0.52], [0, 0.78], Easing.easeInQuad);
  }

  /* ---------------- Tor ---------------- */
  function poseTor(T, b, cam, abre) {
    var g = habla(b, T, 'tor'),
      cara = PS.boca(abre),
      mira = 0.85,
      musc = null,
      bid = null,
      t;
    if (T < b.f(4, 0.0)) {
      // abajo: mira a Passa, ensena la bisagra con el bidon y lo lanza
      var angD = lerp(-70, -90, b.k(T, [1, 0.12], [1, 0.26]));
      t = PS.depie(T, {
        x: 0,
        z: 0,
        gesto: g,
        lado: 1
      });
      var baja = b.k(T, [1, 0.3], [1, 0.48]),
        sube = b.k(T, [1, 0.68], [1, 0.9]),
        kLev = sube > 0 ? sube : 1 - baja;
      var dem = b.k(T, [1, 0.22], [1, 0.3]) * (1 - b.k(T, [2, 0.62], [2, 0.82]));
      if (dem > 0) {
        var lev = levanta(kLev, 0, 0.5, 0.28, 0.78, 0.21);
        // con el bidon arriba de la cabeza y el lanzamiento
        var o = b.k(T, [2, 0.08], [2, 0.36], Easing.easeInOutSine),
          l = b.k(T, [2, 0.4], [2, 0.48], Easing.easeInQuad);
        if (o > 0) {
          var O = {
            cadera: [0, 1.0, 0.02],
            tronco: [-8, 0, 0],
            cabeza: [-10, 0, 0],
            manoI: [-0.2, 2.1, -0.08],
            manoD: [0.2, 2.1, -0.08],
            pieI: [-0.16, 0.115, 0.0],
            pieD: [0.16, 0.115, 0.05],
            codoI: [1, 0, 0.3],
            codoD: [1, 0, 0.3],
            rodillaI: [0.1, 0, 1],
            rodillaD: [0.1, 0, 1]
          };
          lev = PS.mezclar(lev, O, o);
        }
        if (l > 0) {
          var L = {
            cadera: [0, 0.98, 0.14],
            tronco: [24, 0, 0],
            cabeza: [-6, 0, 0],
            manoI: [-0.2, 1.6, 0.62],
            manoD: [0.2, 1.6, 0.62],
            pieI: [-0.16, 0.115, -0.05],
            pieD: [0.16, 0.115, 0.4],
            codoI: [0.6, -0.5, -0.2],
            codoD: [0.6, -0.5, -0.2],
            rodillaI: [0.1, 0, 1],
            rodillaD: [0.1, 0, 1]
          };
          lev = PS.mezclar(lev, L, l);
        }
        t = PS.mezclar(t, lev, dem);
        if (baja > 0.3 && T < b.f(2, 0.0)) {
          mira = 0;
        }
      }
      var ang = lerp(angD, ANG_TIRO, b.k(T, [2, 0.0], [2, 0.16]));
      ang = lerp(ang, -20, b.k(T, [2, 0.85], [3, 0.3]));
      t = PS.girar(t, ang, T0[0], T0[1]);
      // el bidon: en el piso, en las manos, en el aire, en el piso otra vez
      if (sube <= 0) bid = {
        p: [BID0[0], 0.43 * BS, BID0[1]]
      };else if (T < b.f(2, 0.48)) bid = {
        p: medio(t.manoI, t.manoD)
      };
      if (b.entre(T, [1, 0.0], [1, 0.3])) {
        cara.cejas = 'enojo';
      }
      if (b.entre(T, [2, 0.3], [2, 0.5])) {
        cara.cejas = 'enojo';
        cara.boca = 'dientes';
        mira = 0;
      }
      if (dem > 0.5 && T < b.f(2, 0.6)) musc = {
        gluteos: true,
        isquios: true,
        brillo: 0.3 * dem
      };
    } else {
      // camina a la estanteria, trepa y se da vuelta arriba
      var w = b.k(T, [4, 0.0], [4, 0.2]),
        su = b.k(T, [4, 0.24], [4, 0.66]),
        vu = b.k(T, [4, 0.68], [4, 0.82], Easing.easeInOutSine);
      if (su <= 0) {
        t = PS.caminar(T, T0, TB, Easing.easeInOutSine(w));
        var ti = b.k(T, [4, 0.18], [4, 0.24]);
        if (ti > 0) t = PS.mezclar(t, PS.girar(trepa(0, ALTO, 0.35), 180, TB[0], TB[1]), ti);
      } else if (vu <= 0) {
        t = PS.girar(trepa(su, ALTO, 0.35), 180, TB[0], TB[1]);
        cara.cejas = 'enojo';
        mira = 0;
        musc = {
          antebrazo: true,
          dorsal: true,
          biceps: true,
          brillo: 0.4
        };
      } else {
        t = enLoAlto(T, TA[0], TA[1], lerp(180, 360 + 8, vu), g, 1);
        // tira a Passa de la mano
        var ti2 = b.k(T, [5, 0.04], [5, 0.16]) * (1 - b.k(T, [5, 0.5], [5, 0.62]));
        if (ti2 > 0) {
          var angP = rumbo([PB[0] - 0.25 - TA[0], BORDE + 0.05 - TA[1]]);
          var tira = {
            cadera: [0, 0.86, -0.24],
            tronco: [52, 0, 0],
            cabeza: [-24, 0, 0],
            manoI: [-0.24, 0.6, 0.4],
            manoD: [0.16, 0.25, 0.56],
            pieI: [-0.17, 0.115, -0.02],
            pieD: [0.17, 0.115, 0.04],
            codoI: [0.7, -0.6, -0.2],
            codoD: [0.4, -1, 0],
            rodillaI: [0.15, 0, 1],
            rodillaD: [0.15, 0, 1]
          };
          tira = arriba(PS.girar(tira, angP, TA[0], TA[1]), ALTO);
          tira.manoD = manoPassa(T, b, 'manoD');
          t = PS.mezclar(t, tira, ti2);
          cara.cejas = 'enojo';
          mira = 0;
          musc = {
            antebrazo: true,
            dorsal: true,
            brillo: 0.4 * ti2
          };
        }
        // "¿otra vez con eso?": la mano a la cara
        var fp = b.k(T, [9, 0.05], [9, 0.25], Easing.easeOutBack) * (1 - b.k(T, [9, 0.8], [10, 0.0]));
        if (fp > 0) {
          t.manoD = E3.lerp3(t.manoD, mundo([0.05, ALTO + 1.6, 0.2], 8, TA[0], TA[1]), fp);
          t.codoD = [0.6, -1, 0.3];
          cara.ojos = 'cerrados';
          mira = 0.3;
        }
        // el golpe en la puerta: mira atras
        var at = b.k(T, [9, 0.82], [9, 0.95]) * (1 - b.k(T, [10, 0.34], [10, 0.46]));
        if (at > 0) {
          t.tronco = [t.tronco[0], t.tronco[1] + 55 * at, 0];
          t.cabeza = [0, 70 * at, 0];
          cara.ojos = 'grandes';
          cara.cejas = 'alzadas';
          mira = 0;
        }
        // "ahi hay comida... o una horda": senala la puerta con el pulgar
        var se = b.k(T, [10, 0.3], [10, 0.38], Easing.easeOutBack) * (1 - b.k(T, [10, 0.6], [10, 0.7]));
        if (se > 0) {
          t.manoI = E3.lerp3(t.manoI, mundo([-0.42, ALTO + 1.5, -0.32], 8, TA[0], TA[1]), se);
          t.codoI = [0.8, -0.3, -0.4];
          cara.cejas = 'alzadas';
        }
      }
    }
    if (cam) PS.mirarCamara(t, cam, mira);
    return {
      pose: t,
      cara: cara,
      musc: musc,
      bid: bid
    };
  }

  /* ---------------- Passa ---------------- */
  var CACHE_P = {};
  function manoPassa(T, b, n) {
    var p = posePassaBase(T, b);
    return p[n];
  }
  function posePassaBase(T, b) {
    var k = T.toFixed(4) + '|' + b.durs.join(',');
    if (CACHE_P.k === k) return CACHE_P.p;
    var p = posePassa(T, b, null, 0).pose;
    CACHE_P = {
      k: k,
      p: p
    };
    return p;
  }
  function posePassa(T, b, cam, abre) {
    var g = habla(b, T, 'passa'),
      cara = PS.boca(abre, 'recta'),
      mira = 0.85,
      musc = null,
      lata = null,
      p;
    if (T < b.f(4, 0.18)) {
      // el gancho: levanta la estanteria con la espalda redonda y la tumba
      var kL = b.k(T, [0, 0.04], [0, 0.46]);
      p = levanta(kL, 1, 0.48, 0.22, 0.62);
      p.cadera = [p.cadera[0] + M.vibra(T, 30, 0.012), p.cadera[1], p.cadera[2]];
      var s = b.k(T, [0, 0.52], [0, 0.6], Easing.easeOutCubic);
      if (s > 0) {
        var S = {
          cadera: [0, 1.0, 0.12],
          tronco: [16, 0, 0],
          cabeza: [-6, 0, 0],
          manoI: [-0.26, 1.32, 0.6],
          manoD: [0.26, 1.32, 0.6],
          pieI: [-0.16, 0.115, 0.0],
          pieD: [0.16, 0.115, 0.38],
          codoI: [0.5, -0.7, -0.2],
          codoD: [0.5, -0.7, -0.2],
          rodillaI: [0.1, 0, 1],
          rodillaD: [0.1, 0, 1]
        };
        p = PS.mezclar(p, S, s);
      }
      var vuelve = b.k(T, [0, 0.66], [0, 0.8]);
      if (vuelve > 0) p = PS.mezclar(p, PS.depie(T + 1.7, {
        x: 0,
        z: 0,
        gesto: g,
        lado: -1
      }), vuelve);
      // orgulloso: saca biceps
      var fl = b.k(T, [0, 0.8], [0, 0.92], Easing.easeOutBack) * (1 - b.k(T, [0, 0.98], [1, 0.1]));
      if (fl > 0) {
        p = PS.mezclar(p, E3.poseFlex(fl, {
          cadera: [0, 1.0, 0],
          pieI: [-0.2, 0.115, 0.02],
          pieD: [0.2, 0.115, 0.02]
        }), Math.min(1, fl * 1.5));
        musc = {
          biceps: true,
          brillo: 0.4 * fl
        };
        cara = PS.boca(abre, 'sonrisa');
      }
      // y se le rompe la espalda
      var du = b.k(T, [1, 0.02], [1, 0.14]) * (1 - b.k(T, [2, 0.1], [2, 0.4]));
      if (du > 0) {
        var D = {
          cadera: [0, 0.96, -0.02],
          tronco: [16, 0, 4],
          cabeza: [-6, 0, 10],
          manoI: [-0.17, 0.98, -0.18],
          manoD: [0.17, 0.98, -0.18],
          pieI: [-0.17, 0.115, 0.02],
          pieD: [0.17, 0.115, 0.04],
          codoI: [0.9, -0.3, -0.5],
          codoD: [0.9, -0.3, -0.5],
          rodillaI: [0.15, 0, 1],
          rodillaD: [0.15, 0, 1]
        };
        p = PS.mezclar(p, D, du);
        musc = {
          lumbar: 'rojo',
          brillo: 0.3 * du
        };
        cara = {
          ojos: 'cerrados',
          boca: 'dientes',
          cejas: 'triste'
        };
        mira = 0;
      }
      if (b.entre(T, [0, 0.04], [0, 0.5])) {
        cara = {
          ojos: 'cerrados',
          boca: 'dientes',
          cejas: 'enojo'
        };
        mira = 0;
        musc = {
          lumbar: 'rojo',
          brillo: 0.3
        };
      }
      // la lata: la saca, la tira
      var w = b.k(T, [2, 0.85], [3, 0.12], Easing.easeInOutSine) * (1 - b.k(T, [3, 0.45], [3, 0.7]));
      if (w > 0) {
        var W = {
          cadera: [0, 1.0, -0.05],
          tronco: [-6, -20, 0],
          cabeza: [-4, 20, 0],
          manoI: [-0.3, 1.25, 0.38],
          manoD: [0.32, 1.72, -0.32],
          pieI: [-0.16, 0.115, 0.1],
          pieD: [0.16, 0.115, -0.12],
          codoI: [0.6, -0.6, -0.2],
          codoD: [0.8, 0.2, -0.4],
          rodillaI: [0.1, 0, 1],
          rodillaD: [0.1, 0, 1]
        };
        var tl = b.k(T, [3, 0.12], [3, 0.24], Easing.easeInQuad);
        if (tl > 0) {
          var L2 = {
            cadera: [0, 0.98, 0.1],
            tronco: [18, 15, 0],
            cabeza: [-6, -10, 0],
            manoI: [-0.32, 1.1, -0.1],
            manoD: [0.18, 1.45, 0.6],
            pieI: [-0.16, 0.115, -0.05],
            pieD: [0.16, 0.115, 0.36],
            codoI: [0.6, -0.6, -0.2],
            codoD: [0.5, -0.6, -0.2],
            rodillaI: [0.1, 0, 1],
            rodillaD: [0.1, 0, 1]
          };
          W = PS.mezclar(W, L2, tl);
        }
        p = PS.mezclar(p, W, w);
        cara = {
          ojos: 'grandes',
          boca: abre > 0.07 ? 'habla' : 'abierta',
          abre: abre,
          cejas: 'enojo'
        };
        mira = 0;
      }
      var ang = lerp(-90, -35, b.k(T, [0, 0.66], [0, 0.82]));
      ang = lerp(ang, ANG_LATA, b.k(T, [2, 0.72], [2, 0.95]));
      ang = lerp(ang, 20, b.k(T, [3, 0.55], [3, 0.9]));
      p = PS.girar(p, ang, P0[0], P0[1]);
      if (b.entre(T, [2, 0.8], [3, 0.22])) lata = {
        p: p.manoD,
        s: 1.7 * Easing.easeOutBack(b.k(T, [2, 0.8], [2, 0.92]))
      };
    } else {
      // corre a la estanteria, se cuelga (no le da el agarre) y Tor lo sube
      var c = b.k(T, [4, 0.18], [4, 0.52]),
        su = b.k(T, [4, 0.56], [4, 0.7]) * 0.34 + b.k(T, [5, 0.14], [5, 0.58]) * 0.66;
      var vu = b.k(T, [5, 0.6], [5, 0.76], Easing.easeInOutSine);
      if (su <= 0) {
        p = PS.caminar(T * 1.4, P0, PB, Easing.easeInOutSine(c));
        var ti = b.k(T, [4, 0.5], [4, 0.56]);
        if (ti > 0) p = PS.mezclar(p, PS.girar(trepa(0, ALTO, 0.35), 180, PB[0], PB[1]), ti);
        cara = {
          ojos: 'grandes',
          boca: 'o',
          cejas: 'alzadas'
        };
        mira = 0.2;
      } else if (vu <= 0) {
        var q = trepa(su, ALTO, 0.35);
        if (b.entre(T, [4, 0.68], [5, 0.16])) {
          // colgado: patalea y se resbala
          var pt = Math.sin(T * 11);
          q.pieI = [q.pieI[0], q.pieI[1] + 0.12 * pt, q.pieI[2] - 0.05];
          q.pieD = [q.pieD[0], q.pieD[1] - 0.12 * pt, q.pieD[2] - 0.05];
          q.cadera = [q.cadera[0] + M.vibra(T, 24, 0.015), q.cadera[1] - 0.04 * Math.max(0, Math.sin(T * 3)), q.cadera[2]];
          musc = {
            antebrazo: 'rojo',
            brillo: 0.3
          };
        }
        p = PS.girar(q, 180, PB[0], PB[1]);
        cara = {
          ojos: 'cerrados',
          boca: abre > 0.07 ? 'habla' : 'dientes',
          abre: abre,
          cejas: 'triste'
        };
        mira = 0;
      } else {
        p = enLoAlto(T, PA[0], PA[1], lerp(180, 360 - 8, vu), g, -1, 1.7);
        cara = PS.boca(abre, 'recta');
        if (T < b.f(6, 0.2)) cara.cejas = 'triste';
        // "¡mira, Tor! ¡BCAA!": lo levanta orgulloso; despues lo tira
        var bc = b.k(T, [8, 0.0], [8, 0.18], Easing.easeOutBack) * (1 - b.k(T, [9, 0.4], [9, 0.55]));
        if (bc > 0) {
          p.manoD = E3.lerp3(p.manoD, mundo([0.24, ALTO + 1.82, 0.28], -8, PA[0], PA[1]), bc);
          p.codoD = [0.8, -0.4, 0];
          cara = PS.boca(abre, 'sonrisa');
          cara.cejas = 'alzadas';
        }
        var ti3 = b.k(T, [9, 0.42], [9, 0.55], Easing.easeInQuad) * (1 - b.k(T, [9, 0.6], [9, 0.8]));
        if (ti3 > 0) {
          p.manoD = E3.lerp3(p.manoD, mundo([0.45, ALTO + 1.5, -0.2], -8, PA[0], PA[1]), ti3);
        }
        if (b.entre(T, [9, 0.3], [9, 0.9])) {
          cara.cejas = 'triste';
        }
        // el golpe en la puerta: mira atras, con miedo
        var at = b.k(T, [9, 0.82], [9, 0.95]);
        if (at > 0) {
          p.tronco = [p.tronco[0], p.tronco[1] - 55 * at, 0];
          p.cabeza = [0, -70 * at, 0];
          cara = {
            ojos: 'grandes',
            boca: 'o',
            cejas: 'alzadas'
          };
          mira = 0;
          var tm = 0.01 * Math.sin(T * 50);
          p.manoI = [p.manoI[0], p.manoI[1] + tm, p.manoI[2]];
          p.manoD = [p.manoD[0], p.manoD[1] - tm, p.manoD[2]];
        }
      }
    }
    if (cam) PS.mirarCamara(p, cam, mira);
    return {
      pose: p,
      cara: cara,
      musc: musc,
      lata: lata
    };
  }

  /* ---------------- la camara ---------------- */
  var CAMARA = [[[0, 0], {
    az: -5,
    el: 5,
    dist: 5.0,
    y: 0.95,
    dx: -0.5,
    dz: -0.3
  }], [[0, 0.3], {
    az: -6,
    el: 5,
    dist: 6.4,
    y: 1.0,
    dx: -0.9,
    dz: -0.35
  }], [[0, 0.62], {
    az: -8,
    el: 6,
    dist: 9.0,
    y: 1.0,
    dx: -1.3,
    dz: -0.4
  }], [[0, 0.95], {
    az: -2,
    el: 6,
    dist: 8.6,
    y: 1.0,
    dx: -0.2,
    dz: -0.1
  }], [[1, 0.3], {
    az: 6,
    el: 6,
    dist: 8.0,
    y: 0.95,
    dx: 0.75,
    dz: 0.1
  }], [[1, 0.95], {
    az: -10,
    el: 6,
    dist: 7.8,
    y: 0.95,
    dx: 0.8,
    dz: 0.1
  }], [[2, 0.3], {
    az: 30,
    el: 8,
    dist: 8.5,
    y: 1.25,
    dx: 0.25,
    dz: -0.8
  }], [[2, 0.85], {
    az: 22,
    el: 8,
    dist: 8.5,
    y: 1.2,
    dx: 0.2,
    dz: -0.7
  }], [[3, 0.3], {
    az: 0,
    el: 7,
    dist: 11.5,
    y: 1.1,
    dx: 1.15,
    dz: 0.4
  }], [[4, 0.2], {
    az: 24,
    el: 8,
    dist: 8.0,
    y: 1.4,
    dx: 1.2,
    dz: -0.6
  }], [[4, 0.6], {
    az: 36,
    el: 9,
    dist: 7.6,
    y: 2.0,
    dx: 1.3,
    dz: -0.9
  }], [[5, 0.5], {
    az: 26,
    el: 8,
    dist: 8.4,
    y: 2.5,
    dx: 1.3,
    dz: -0.9
  }], [[6, 0.3], {
    az: 14,
    el: 6,
    dist: 8.6,
    y: 2.8,
    dx: 1.3,
    dz: -1.0
  }], [[9, 0.7], {
    az: 8,
    el: 6,
    dist: 8.6,
    y: 2.8,
    dx: 1.3,
    dz: -1.0
  }], [[10, 0.1], {
    az: 4,
    el: 8,
    dist: 11.5,
    y: 2.5,
    dx: 0.9,
    dz: -2.4
  }], [[10, 0.55], {
    az: 8,
    el: 6,
    dist: 8.8,
    y: 2.8,
    dx: 1.3,
    dz: -1.1
  }]];
  function vista(T, b, cam, ex) {
    var abreT = ex && ex.abreDe ? ex.abreDe('tor') : 0,
      abreP = ex && ex.abreDe ? ex.abreDe('passa') : 0;
    var figs = [],
      objs = [];
    var tor = poseTor(T, b, cam, abreT),
      pas = posePassa(T, b, cam, abreP);
    figs.push({
      quien: 'tor',
      pose: tor.pose,
      cara: tor.cara,
      musc: tor.musc,
      encuadre: T > b.f(0, 0.8)
    });
    figs.push({
      quien: 'passa',
      pose: pas.pose,
      cara: pas.cara,
      musc: pas.musc
    });

    // los dos del gancho (la estanteria les cae encima a [0, 0.78])
    var tCae = b.f(0, 0.78);
    ZG.forEach(function (z0, i) {
      var c = posGancho(i, Math.min(T, tCae));
      var zp = ZB.zombi(c[0], c[1], 90, T * 0.85 + i * 0.5, {
        ataque: 0.5,
        lado: i ? -1 : 1
      });
      figs.push({
        quien: 'zombi',
        pose: zp,
        ropa: ZB.ROPA[i * 3],
        encuadre: false,
        oculto: T > tCae + 0.03
      });
    });
    // el del bidon
    var c2 = posZ2(T, b),
      hit2 = b.f(2, 0.72);
    var z2 = ZB.zombi(c2[0], c2[1], rumbo([T0[0] - c2[0], T0[1] - c2[1]]), T * 0.85 + 1.1, {
      ataque: 0.4
    });
    figs.push({
      quien: 'zombi',
      pose: z2,
      ropa: ZB.ROPA[1],
      encuadre: false,
      oculto: T > hit2 + 0.03
    });
    // el de la lata
    var c3 = posZ3(T, b),
      hit3 = b.f(3, 0.5);
    var z3 = ZB.zombi(c3[0], c3[1], rumbo([P0[0] - c3[0], P0[1] - c3[1]]), T * 0.85 + 2.3, {
      ataque: 0.4,
      lado: -1
    });
    figs.push({
      quien: 'zombi',
      pose: z3,
      ropa: ZB.ROPA[2],
      encuadre: false,
      oculto: T > hit3 + 0.03
    });
    // la horda: llegan abajo de la estanteria y estiran los brazos hacia arriba
    HORDA.forEach(function (h, i) {
      var c = posHorda(i, T, b),
        llego = b.k(T, [5, 0.1], [5, 0.4]);
      var ang = lerp(rumbo([h[1][0] - h[0][0], h[1][1] - h[0][1]]), 180, llego);
      var zp = ZB.zombi(c[0], c[1], ang, T * (0.85 - 0.5 * llego) + i * 0.7, {
        ataque: 0.6,
        lado: i % 2 ? -1 : 1
      });
      if (llego > 0) {
        var bo = 0.12 * Math.sin(T * 5 + i * 2);
        zp.manoI = E3.lerp3(zp.manoI, [c[0] - 0.2, 1.95 + bo, c[1] - 0.42], llego);
        zp.manoD = E3.lerp3(zp.manoD, [c[0] + 0.2, 1.95 - bo, c[1] - 0.42], llego);
        zp.codoI = [0.4, -1, 0];
        zp.codoD = [0.4, -1, 0];
        zp.cabeza = [-30 * llego, 0, 0];
      }
      figs.push({
        quien: 'zombi',
        pose: zp,
        ropa: ZB.ROPA[(i + 3) % ZB.ROPA.length],
        encuadre: false,
        oculto: T < b.f(3, 0.3)
      });
    });

    // las estanterias
    objs.push({
      tipo: 'estanteria',
      id: 'e1',
      p: [E1[0], 0, E1[1]],
      giro: -90,
      cae: caeE1(T, b)
    });
    objs.push({
      tipo: 'estanteria',
      id: 'e2',
      p: [E2[0], 0, E2[1]],
      giro: 0
    });
    // lo que se cae de la estanteria al tumbarse: latas que ruedan
    if (T > tCae - 0.05) {
      [[-1.6, 0.3, 0.6, 'rojo'], [-2.4, -0.9, 0.9, 'amarillo'], [-1.9, 0.65, 0.4, 'verde'], [-2.9, 0.1, 0.7, 'rojo']].forEach(function (q, i) {
        var u = clamp((T - tCae) / 0.5, 0, 1),
          y0 = 1.0 + 0.3 * i;
        var x = lerp(-1.3 - 0.4 * i, q[0], u),
          z = lerp(-0.4, q[1], u),
          y = Math.max(0.05, y0 * (1 - u) + 0.5 * Math.sin(Math.PI * u) * q[2]);
        objs.push({
          tipo: 'lata',
          id: 'cae' + i,
          p: [x, y, z],
          tipo2: i % 2 ? 'alta' : 'chata',
          color: q[3],
          s: 1.5,
          inclina: 90 * u,
          giro: 40 * i + 200 * u
        });
      });
    }
    // el bidon
    var bid = tor.bid;
    if (!bid) {
      var u = b.k(T, [2, 0.48], [2, 0.72]);
      if (u < 1) bid = {
        p: arco(SUELTA_B, BLANCO_B, u, 0.9),
        inclina: 540 * u
      };else {
        var cae = b.k(T, [2, 0.72], [2, 0.9], Easing.easeInQuad),
          fin = [Z2b[0] - 0.25, 0.28 * BS, Z2b[1] + 0.5];
        bid = {
          p: E3.lerp3(BLANCO_B, fin, cae),
          inclina: lerp(540, 450, cae)
        };
      }
    }
    objs.push({
      tipo: 'bidon',
      id: 'bid',
      p: bid.p,
      color: 'amarillo',
      inclina: bid.inclina || 0,
      giro: 30,
      s: BS
    });
    // la lata de atun de Passa
    var lata = pas.lata;
    if (!lata && T > b.f(3, 0.2)) {
      var ul = b.k(T, [3, 0.22], [3, 0.5]);
      if (ul < 1) lata = {
        p: arco(SUELTA_L, BLANCO_L, ul, 0.5),
        s: 1.7,
        inclina: 720 * ul
      };else {
        var cl = b.k(T, [3, 0.5], [3, 0.7], Easing.easeInQuad);
        lata = {
          p: E3.lerp3(BLANCO_L, [Z3b[0] + 0.3, 0.05, Z3b[1] + 0.35], cl),
          s: 1.7,
          inclina: lerp(720, 810, cl)
        };
      }
    }
    if (lata && lata.s > 0.01) objs.push({
      tipo: 'lata',
      id: 'atun',
      p: lata.p,
      tipo2: 'chata',
      color: 'amarillo',
      s: lata.s,
      inclina: lata.inclina || 0
    });

    // en el gancho, que se vean los zombis que vienen
    var extra = T > b.f(0, 0.3) && T < tCae ? ZG.map(function (z0, i) {
      var c = posGancho(i, T);
      return [c[0], 1.0, c[1], 0.5];
    }) : null;
    // en el tiro del bidon y en el de la lata, que se vea el blanco
    if (b.entre(T, [2, 0.05], [2, 0.75])) extra = [[c2[0], 1.0, c2[1], 0.5]];
    if (b.entre(T, [3, 0.0], [3, 0.5])) extra = [[c3[0], 1.0, c3[1], 0.5]];
    return {
      figuras: figs,
      objetos: objs,
      escenario: {
        tipo: 'super',
        abandonado: true
      },
      encuadreExtra: extra
    };
  }

  /* ---------------- encima: la espalda (curva o recta) ---------------- */
  function espalda(pr, J, ang, color, bulto) {
    var a = J.cadera,
      d = J.cuello.clone().sub(a),
      du = d.clone().normalize();
    var r = ang * Math.PI / 180,
      atras = TOR3D.v(-Math.sin(r), 0, -Math.cos(r));
    var n = atras.clone().sub(du.clone().multiplyScalar(atras.dot(du))).normalize();
    var pts = [];
    for (var i = 0; i <= 8; i++) {
      var u = i / 8,
        q = a.clone().add(d.clone().multiplyScalar(u)).add(n.clone().multiplyScalar(0.2 + bulto * Math.sin(Math.PI * u)));
      pts.push(pr([q.x, q.y, q.z]));
    }
    return /*#__PURE__*/React.createElement(B.Puntos, {
      pts: pts,
      color: color,
      sw: 16,
      p: 1
    });
  }
  function Linea(props) {
    var e = M.pop(props.T, props.cuando, 0.35);
    return /*#__PURE__*/React.createElement("g", {
      opacity: e.opacity,
      transform: 'translate(' + props.x + ' ' + props.y + ')'
    }, /*#__PURE__*/React.createElement("text", {
      x: 0,
      y: 0,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: props.px || 46,
      fill: props.color || C.INK
    }, props.text));
  }
  // una lista con vistos: items [{ text, cuando }]
  function Lista(props) {
    var T = props.T,
      items = props.items,
      h = 100 + items.length * 72;
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: T,
      cuando: props.cuando,
      hasta: props.hasta,
      y: props.y || 280,
      w: props.w || 820,
      h: h,
      sombra: props.sombra || 'verde'
    }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 58,
      text: props.titulo,
      fondo: props.fondo,
      color: props.colorTitulo
    }), items.map(function (it, i) {
      var e = M.pop(T, it.cuando, 0.4),
        y = 132 + i * 72;
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        opacity: e.opacity
      }, /*#__PURE__*/React.createElement("g", {
        transform: 'translate(56 ' + (y - 16) + ') scale(' + e.scale.toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement("circle", {
        cx: 0,
        cy: 0,
        r: 24,
        fill: C.GRN,
        stroke: C.INK,
        strokeWidth: 5
      }), /*#__PURE__*/React.createElement("path", {
        d: "M -11 1 L -3 9 L 12 -8",
        fill: "none",
        stroke: "#ffffff",
        strokeWidth: 7,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })), /*#__PURE__*/React.createElement("text", {
        x: 100,
        y: y,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 46,
        fill: C.INK
      }, it.text));
    }));
  }
  // la comida del fin del mundo: lo que dura (con su nombre) y lo que se deja
  function Despensa(props) {
    var T = props.T,
      f = props.f;
    var buenas = [['pescado', 'ATÚN', 0.04], ['legumbres', 'LEGUMBRES', 0.14], ['arroz', 'ARROZ', 0.24], ['cereal', 'AVENA', 0.33], ['frutosSecos', 'MANÍ', 0.43]];
    var malas = [['gaseosa', 0.72], ['dona', 0.78]];
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: T,
      cuando: props.cuando,
      hasta: props.hasta,
      y: 270,
      w: 960,
      h: 520,
      sombra: "verde"
    }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 58,
      text: "DURAN MESES",
      fondo: C.GRN,
      color: "#ffffff"
    }), buenas.map(function (q, i) {
      var Comp = N.COMIDA[q[0]],
        e = M.pop(T, f(q[2]), 0.42),
        x = 22 + i * 186,
        dy = M.life(T, 3, 4, i);
      return /*#__PURE__*/React.createElement("g", {
        key: q[0],
        opacity: e.opacity,
        transform: 'translate(' + (x + 93) + ' ' + (190 + dy) + ') scale(' + e.scale.toFixed(3) + ') translate(-93 -90)'
      }, /*#__PURE__*/React.createElement("g", {
        transform: "translate(12 0)"
      }, /*#__PURE__*/React.createElement(Comp, {
        s: 0.66
      })), /*#__PURE__*/React.createElement("text", {
        x: 93,
        y: 196,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 36,
        fill: C.INK
      }, q[1]));
    }), /*#__PURE__*/React.createElement("g", {
      opacity: M.pop(T, f(0.68), 0.4).opacity
    }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 412,
      text: "D\xC9JALOS",
      fondo: C.RED,
      color: "#ffffff"
    })), malas.map(function (q, i) {
      var Comp = N.COMIDA[q[0]],
        e = M.pop(T, f(q[1]), 0.42),
        x = 250 + i * 170;
      return /*#__PURE__*/React.createElement("g", {
        key: q[0],
        opacity: e.opacity,
        transform: 'translate(' + (x + 60) + ' 420) scale(' + e.scale.toFixed(3) + ') translate(-60 -60)'
      }, /*#__PURE__*/React.createElement(Comp, {
        s: 0.5
      }), /*#__PURE__*/React.createElement("path", {
        d: "M 10 10 L 110 110 M 110 10 L 10 110",
        stroke: C.RED,
        strokeWidth: 14,
        strokeLinecap: "round"
      }));
    }), /*#__PURE__*/React.createElement("text", {
      x: 600,
      y: 428,
      fontFamily: FUENTE,
      fontWeight: 800,
      fontSize: 40,
      fill: "#5a534b",
      opacity: M.pop(T, f(0.82), 0.4).opacity
    }, "SE ACABAN R\xC1PIDO"));
  }
  // el bote de BCAA (2D) en la mano de Passa
  function BoteBCAA(props) {
    var T = props.T,
      e = M.pop(T, props.cuando, 0.4),
      x = props.x,
      y = props.y;
    if (e.opacity < 0.01) return null;
    var Bote = N.ICONOS.bote;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: x - 60,
        top: y - 150,
        transform: 'scale(' + e.scale.toFixed(3) + ') rotate(' + (props.rot || 0).toFixed(1) + 'deg)',
        transformOrigin: '50% 100%',
        opacity: e.opacity * (props.op == null ? 1 : props.op),
        textAlign: 'center',
        width: 120
      }
    }, /*#__PURE__*/React.createElement(Bote, {
      s: 0.5,
      color: C.RED
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'inline-block',
        marginTop: -8,
        background: C.INK,
        color: '#ffffff',
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 28,
        padding: '2px 12px',
        borderRadius: 20
      }
    }, "BCAA"));
  }
  function definicion(variante) {
    var lineas = variante === 'b' ? [{
      text: 'NO LLEGAMOS A 50 LIKES:'
    }, {
      text: 'PASSA ESCAPÓ SOLO',
      color: 'RED'
    }, {
      text: 'Y TOR LO ENCONTRÓ AQUÍ',
      color: 'GRN'
    }] : [{
      text: 'LLEGAMOS A 50 LIKES:'
    }, {
      text: 'TOR VOLVIÓ POR PASSA',
      color: 'GRN'
    }];
    return {
      id: variante === 'b' ? 'zombis-2b' : 'zombis-2',
      voz: 'zombis-2',
      titulo: 'Apocalipsis fit · Cap. 2: Levanta (fuerza y comida)' + (variante === 'b' ? ' · final B' : ''),
      escenas: ESCENAS,
      hablantes: {
        tor: {
          nombre: 'TOR',
          color: 'amarillo'
        },
        passa: {
          nombre: 'PASSA',
          color: 'verde'
        }
      },
      claves: {
        muerto: 'amarillo',
        espalda: 'rojo',
        cadera: 'amarillo',
        recta: 'verde',
        piernas: 'verde',
        lanzar: 'amarillo',
        'atún': 'amarillo',
        agarre: 'amarillo',
        morir: 'rojo',
        dominadas: 'verde',
        caminar: 'verde',
        'proteína': 'amarillo',
        'energía': 'verde',
        bcaa: 'rojo',
        horda: 'rojo',
        abrir: 'verde',
        huir: 'rojo'
      },
      camara: CAMARA,
      golpes: [[0, 0.78], [2, 0.72], [9, 0.82], [10, 0.12]],
      zona: function (T, b) {
        if (T < b.f(4, 0.2)) return [70, 640, 1010, 1380];
        if (T < b.f(6, 0.0)) return [70, 620, 1010, 1400];
        if (T < b.f(7, 0.0)) return [70, 460, 1010, 1400];
        if (T < b.f(8, 0.0)) return [70, 820, 1010, 1400];
        if (T < b.f(10, 0.4)) return [70, 460, 1010, 1400];
        return [70, 640, 1010, 1400];
      },
      vista: vista,
      lienzo: function (T, b, pr, info) {
        var r = [],
          J;
        // la espalda redonda de Passa (rojo) y la recta de Tor (verde)
        if (b.entre(T, [0, 0.04], [0, 0.5])) {
          J = TOR3D.esqueleto(posePassa(T, b, null, 0).pose, 'passa');
          r.push(/*#__PURE__*/React.createElement("g", {
            key: "ep"
          }, espalda(pr, J, -90, C.RED, 0.12)));
        }
        if (b.entre(T, [1, 0.34], [1, 0.95])) {
          J = TOR3D.esqueleto(poseTor(T, b, null, 0).pose, 'tor');
          r.push(/*#__PURE__*/React.createElement("g", {
            key: "et"
          }, espalda(pr, J, -90, C.GRN, 0)));
        }
        if (b.entre(T, [0, 0.12], [0, 0.55]) || b.entre(T, [1, 0.0], [1, 0.5]) || b.entre(T, [4, 0.66], [5, 0.3])) r.push(/*#__PURE__*/React.createElement(V.Gotas, {
          key: "go",
          T: T,
          c: pr('cabeza', 1),
          v: 1
        }));
        // la estanteria cae: polvo y los dos zombis se deshacen
        var tCae = b.f(0, 0.78);
        if (b.entre(T, [0, 0.7], [1, 0.6])) {
          if (T > tCae) A.sonido('golpe', tCae);
          r.push(/*#__PURE__*/React.createElement(V.Polvo, {
            key: "pc",
            T: T,
            c: pr([-2.2, 0.25, -0.4]),
            cuando: tCae,
            n: 30,
            fuerza: 700,
            dura: 1.4,
            color: C.GRY
          }));
          ZG.forEach(function (z0, i) {
            var c = posGancho(i, tCae);
            r.push(/*#__PURE__*/React.createElement(ZB.Deshace, {
              key: 'dg' + i,
              T: T,
              cuando: tCae + 0.02,
              c: pr([c[0], 1.0, c[1]])
            }));
          });
        }
        // el bidon en el aire y el zombi que recibe
        var hit2 = b.f(2, 0.72);
        if (b.entre(T, [2, 0.48], [2, 0.72])) {
          var u = b.k(T, [2, 0.48], [2, 0.72]),
            p1 = arco(SUELTA_B, BLANCO_B, u, 0.9),
            p0 = arco(SUELTA_B, BLANCO_B, Math.max(0, u - 0.08), 0.9);
          var s1 = pr(p1),
            s0 = pr(p0);
          r.push(/*#__PURE__*/React.createElement(V.Lineas, {
            key: "lb",
            T: T,
            c: s1,
            dir: [s0[0] - s1[0], s0[1] - s1[1]],
            v: 0.9,
            largo: 180
          }));
          A.sonido('whoosh', b.f(2, 0.48));
        }
        if (b.entre(T, [2, 0.66], [3, 0.6])) {
          if (T > hit2) A.sonido('golpe', hit2);
          r.push(/*#__PURE__*/React.createElement(ZB.Deshace, {
            key: "d2",
            T: T,
            cuando: hit2 + 0.02,
            c: pr([Z2b[0], 1.1, Z2b[1]])
          }));
        }
        // la lata
        var hit3 = b.f(3, 0.5);
        if (b.entre(T, [3, 0.22], [3, 0.5])) {
          var ul = b.k(T, [3, 0.22], [3, 0.5]),
            q1 = pr(arco(SUELTA_L, BLANCO_L, ul, 0.5)),
            q0 = pr(arco(SUELTA_L, BLANCO_L, Math.max(0, ul - 0.1), 0.5));
          r.push(/*#__PURE__*/React.createElement(V.Lineas, {
            key: "ll",
            T: T,
            c: q1,
            dir: [q0[0] - q1[0], q0[1] - q1[1]],
            v: 0.8,
            largo: 140
          }));
          A.sonido('whoosh', b.f(3, 0.22));
        }
        if (b.entre(T, [3, 0.45], [4, 0.4])) {
          if (T > hit3) A.sonido('pop', hit3);
          r.push(/*#__PURE__*/React.createElement(ZB.Deshace, {
            key: "d3",
            T: T,
            cuando: hit3 + 0.02,
            c: pr([Z3b[0], 1.2, Z3b[1]])
          }));
        }
        // el golpe en la puerta del almacen
        var pu = [b.f(9, 0.82), b.f(10, 0.12)];
        if (T > pu[0] - 0.1 && T < b.f(10, 0.7)) {
          var vo = Math.max(Math.exp(-Math.pow((T - pu[0]) / 0.25, 2)), Math.exp(-Math.pow((T - pu[1]) / 0.25, 2)));
          r.push(/*#__PURE__*/React.createElement(V.Ondas, {
            key: "op",
            T: T,
            c: pr(PUERTA),
            v: vo,
            r: 110
          }));
          pu.forEach(function (t0) {
            if (T > t0) A.sonido('golpe', t0);
          });
        }
        return /*#__PURE__*/React.createElement("g", null, r);
      },
      encima: function (T, b, pr) {
        var r = [],
          f = function (j) {
            return function (x) {
              return b.f(j, x);
            };
          };
        r.push(/*#__PURE__*/React.createElement(ZB.Anterior, {
          key: "an",
          T: T,
          cuando: b.f(0, 0) - 0.6,
          hasta: b.f(0, 0.56),
          lineas: lineas,
          y: 280
        }));
        r.push(/*#__PURE__*/React.createElement(ZB.Titulo, {
          key: "ti",
          T: T,
          cuando: b.f(0, 0.9),
          hasta: b.f(1, 0.28),
          cap: "CAP\xCDTULO 2 \xB7 LEVANTA",
          y: 380
        }));
        // "asi te rompes la espalda"
        var pl = pr('m:lumbar', 1) || pr('cadera', 1);
        r.push(/*#__PURE__*/React.createElement(A.Mal, {
          key: "m1",
          T: T,
          cuando: b.f(1, 0.06),
          hasta: b.f(1, 0.4),
          x: pl[0] - 20,
          y: pl[1] - 70,
          s: 0.45
        }));
        r.push(/*#__PURE__*/React.createElement(Lista, {
          key: "bi",
          T: T,
          cuando: b.f(1, 0.3),
          hasta: b.f(2, 0.04),
          titulo: "BISAGRA DE CADERA",
          fondo: C.YEL,
          colorTitulo: C.INK,
          items: [{
            text: 'CADERA ATRÁS',
            cuando: b.f(1, 0.36)
          }, {
            text: 'ESPALDA RECTA',
            cuando: b.f(1, 0.56)
          }, {
            text: 'EMPUJA CON LAS PIERNAS',
            cuando: b.f(1, 0.76)
          }]
        }));
        if (b.entre(T, [1, 0.3], [2, 0.0])) [0.36, 0.56, 0.76].forEach(function (x) {
          A.sonido('tin', b.f(1, x));
        });
        // los impactos
        var z2 = pr([Z2b[0], 1.9, Z2b[1]]),
          z3 = pr([Z3b[0], 2.0, Z3b[1]]);
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "pum1",
          T: T,
          cuando: b.f(0, 0.78),
          hasta: b.f(0, 0.97),
          text: "\xA1CRASH!",
          color: "rojo",
          x: 430 + M.vibra(T, 26, 4),
          y: 700,
          px: 130
        }));
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "pum2",
          T: T,
          cuando: b.f(2, 0.72),
          hasta: b.f(2, 0.98),
          text: "\xA1PUM!",
          color: "amarillo",
          x: z2[0],
          y: z2[1],
          px: 110
        }));
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "toc",
          T: T,
          cuando: b.f(3, 0.5),
          hasta: b.f(3, 0.85),
          text: "\xA1TOC!",
          color: "amarillo",
          x: z3[0],
          y: z3[1],
          px: 90
        }));
        // el agarre y el estudio
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "ag",
          T: T,
          cuando: b.f(4, 0.04),
          hasta: b.f(4, 0.3),
          text: "AGARRE",
          color: "amarillo",
          y: 560,
          px: 140
        }));
        r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
          key: "es",
          T: T,
          cuando: b.f(4, 0.32),
          hasta: b.f(5, 0.03),
          w: 900,
          etiqueta: "ESTUDIO \xB7 140.000 PERSONAS",
          autor: "Leong y col., 2015",
          detalle: "\u22125 kg de agarre: +16 % de riesgo de muerte"
        }));
        // como entrenarlo
        r.push(/*#__PURE__*/React.createElement(Lista, {
          key: "en",
          T: T,
          cuando: b.f(5, 0.06),
          hasta: b.f(6, 0.03),
          titulo: "ENTR\xC9NALO",
          fondo: C.INK,
          colorTitulo: "#ffffff",
          items: [{
            text: 'PESO MUERTO',
            cuando: b.f(5, 0.3)
          }, {
            text: 'DOMINADAS',
            cuando: b.f(5, 0.5)
          }, {
            text: 'CARGAR PESO CAMINANDO',
            cuando: b.f(5, 0.7)
          }]
        }));
        if (b.entre(T, [5, 0.2], [6, 0.0])) [0.3, 0.5, 0.7].forEach(function (x) {
          A.sonido('tin', b.f(5, x));
        });
        // la comida
        r.push(/*#__PURE__*/React.createElement(Despensa, {
          key: "de",
          T: T,
          f: f(7),
          cuando: b.f(7, 0.0),
          hasta: b.f(8, 0.02)
        }));
        // el BCAA: en la mano de Passa, despues vuela
        if (b.entre(T, [8, 0.0], [9, 0.95])) {
          var mp = pr('manoD', 1),
            vu = b.k(T, [9, 0.5], [9, 0.9], Easing.easeInQuad);
          r.push(/*#__PURE__*/React.createElement(BoteBCAA, {
            key: "bc",
            T: T,
            cuando: b.f(8, 0.05),
            x: mp[0] + 520 * vu,
            y: mp[1] - 260 * Math.sin(Math.PI * vu) + 600 * vu * vu,
            rot: 420 * vu,
            op: 1 - b.k(T, [9, 0.8], [9, 0.95])
          }));
        }
        // el golpe en la puerta
        var pp = pr([PUERTA[0], 2.5, PUERTA[2]]);
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "pu1",
          T: T,
          cuando: b.f(9, 0.82),
          hasta: b.f(10, 0.08),
          text: "\xA1PUM!",
          color: "rojo",
          x: pp[0] + M.vibra(T, 30, 5),
          y: pp[1],
          px: 100
        }));
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "pu2",
          T: T,
          cuando: b.f(10, 0.12),
          hasta: b.f(10, 0.4),
          text: "\xA1PUM!",
          color: "rojo",
          x: pp[0] + M.vibra(T, 30, 5),
          y: pp[1] - 30,
          px: 120
        }));
        // decide el publico
        r.push(/*#__PURE__*/React.createElement(ZB.Decide, {
          key: "dc",
          T: T,
          cuando: b.f(10, 0.42),
          comenta: true,
          si: {
            label: 'ABRIR',
            text: 'ENTRAN AL ALMACÉN'
          },
          no: {
            label: 'HUIR',
            text: 'ESCAPAN DEL SÚPER'
          }
        }));
        return /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            inset: 0
          }
        }, r);
      },
      accion: {
        dur: 4.4,
        pregunta: '¿ABRIR O HUIR?',
        habla: 'passa',
        vo: 'Compártelo con tu compañero de supervivencia.'
      },
      colabora: {
        titulo: ['PASSA', 'TRAINER'],
        arroba: '@passa_trainer',
        redes: ['instagram', 'tiktok']
      },
      cierreVo: 'Síguenos para ver el capítulo tres.'
    };
  }
  PS.video(definicion('a'));
  PS.video(definicion('b'));
})(window);
