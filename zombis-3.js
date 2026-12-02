/* GENERADO por compilar.js desde zombis-3.jsx — no editar a mano. */
/* ============================================================
   APOCALIPSIS FIT · Capitulo 3: APUNTA (agilidad y coordinacion)
   Plano secuencia en el gimnasio abandonado (la luz falla). Gancho: un zombi hace
   press de banca ("hasta los zombis vienen mas que tu al gimnasio"). Passa se indigna
   en voz alta ("¡este era nuestro gimnasio!") y los descubren: escapan en zigzag entre
   los zombis (agilidad), Passa se dobla el tobillo (el estudio de Hubscher), agarra
   una ballesta y le da... a la camara (cuarta pared). Tor le ensena: apunta, respira y
   dispara (coordinacion) y el zombi se deshace en polvo verde. Saltan un muro apoyando
   las manos y del otro lado Tor cuenta como entrenarlo (saltos laterales, equilibrio
   en un pie, lanzar y atrapar). Un zombi muerde a Passa por encima del muro: si el
   video pasa de cien likes, hay temporada dos y lo salvan.
   Dos versiones con la misma voz y la misma animacion; solo cambia la tarjeta de
   "en el capitulo anterior": zombis-3 (gano ABRIR: habia comida y una horda) y
   zombis-3b (gano HUIR: escaparon del super).
   Evidencia: Hubscher M, Zech A, Pfeifer K, Hansel F, Vogt L, Banzer W. Neuromuscular
   training for sports injury prevention: a systematic review. Med Sci Sports Exerc.
   2010;42(3):413-421 (7 ensayos controlados de buena calidad; los programas que
   combinan equilibrio, saltos y fuerza bajaron los esguinces de tobillo a la mitad:
   RR 0,50, IC 95 % 0,31-0,79; el equilibrio solo, RR 0,64).
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var M = global.M,
    V = global.V,
    E3 = global.E3,
    PS = global.PS,
    P = global.P,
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
    habla: 'tor',
    dur: 3.4,
    vo: 'Hasta los zombis vienen más que tú al gimnasio.'
  }, {
    nombre: 'Nuestro gimnasio',
    habla: 'passa',
    dur: 2.6,
    vo: '¡Este era nuestro gimnasio, compadre!'
  }, {
    nombre: 'Zigzag',
    habla: 'tor',
    dur: 5.4,
    vo: '¡Corre! Agilidad: cambiar de dirección rápido sin perder el equilibrio.'
  }, {
    nombre: 'Tobillos',
    habla: 'tor',
    dur: 5.6,
    vo: 'Entrenar equilibrio, saltos y fuerza bajó a la mitad los esguinces de tobillo.'
  }, {
    nombre: 'Ballesta',
    habla: 'passa',
    dur: 2.0,
    vo: '¡Déjamelo a mí!'
  }, {
    nombre: 'La cámara',
    habla: 'tor',
    dur: 1.8,
    vo: 'Le diste a la cámara.'
  }, {
    nombre: 'Coordinación',
    habla: 'tor',
    dur: 5.6,
    vo: 'Eso es coordinación: ojo y mano juntos. Apunta, respira... y dispara.'
  }, {
    nombre: 'El muro',
    habla: 'tor',
    dur: 3.0,
    vo: '¡Al muro! Salta apoyando las manos.'
  }, {
    nombre: 'Entrénalo',
    habla: 'tor',
    dur: 5.2,
    vo: 'Entrénalo así: saltos laterales, equilibrio en un pie y lanzar y atrapar una pelota.'
  }, {
    nombre: 'Mordida',
    habla: 'passa',
    dur: 1.8,
    vo: '¡Tor! ¡Me mordió!'
  }, {
    nombre: 'Tú decides',
    habla: 'tor',
    dur: 5.4,
    vo: 'Si este video pasa de cien likes, hay temporada dos... y salvamos al Passa.'
  }];
  function habla(b, T, quien) {
    for (var i = 0; i < ESCENAS.length; i++) if (ESCENAS[i].habla === quien && b.entre(T, [i, 0], [i, 1])) return b.k(T, [i, 0.03], [i, 0.28], Easing.easeInOutSine) * (1 - b.k(T, [i, 0.8], [i, 1], Easing.easeInOutSine));
    return 0;
  }
  function lerp(a, c, k) {
    return a + (c - a) * k;
  }
  function lerp2(a, c, k) {
    return [lerp(a[0], c[0], k), lerp(a[1], c[1], k)];
  }
  function rumbo(d) {
    return Math.atan2(d[0], d[1]) * 180 / Math.PI;
  }
  function mundo(l, ang, x, z) {
    var a = ang * Math.PI / 180,
      c = Math.cos(a),
      s = Math.sin(a);
    return [x + l[0] * c + l[2] * s, l[1], z - l[0] * s + l[2] * c];
  }
  function arco(a, c, u, alto) {
    return [lerp(a[0], c[0], u), lerp(a[1], c[1], u) + alto * 4 * u * (1 - u), lerp(a[2], c[2], u)];
  }
  function campana(T, a, c) {
    var u = clamp((T - a) / (c - a), 0, 1);
    return Math.sin(Math.PI * u);
  }
  function dist2(a, c) {
    return Math.hypot(a[0] - c[0], a[1] - c[1]);
  }

  /* ---------------- el lugar ---------------- */
  var BANCO = [-0.5, -1.9]; // el banco del zombi (a lo largo de x: la cabeza hacia -x)
  var CAJ = [1.2, -1.35]; // los cajones donde se esconden
  var T0 = [1.75, -1.3],
    P0 = [2.3, -1.55]; // escondidos
  var MURO = [-2.6, 0.7],
    MURO_X = -2.45,
    MURO_ALTO = 1.1; // el muro (de z -0,8 a 2,2); su cara de este lado
  var OT = [MURO_X, 1.0],
    OP = [MURO_X, 1.85]; // donde salta cada uno (mirando a -x)
  var BALLESTA0 = [-1.2, 0.05, 1.95]; // la ballesta en el piso
  var GRIETA = [560, 860]; // donde se rompe el vidrio de la camara (en la pantalla)

  /* un camino suave (Catmull-Rom) por puntos [x, z]: en(u) -> { x, z, ang, s } */
  function Camino(pts) {
    var S = [],
      n = pts.length,
      N = 24;
    for (var i = 0; i < n - 1; i++) {
      var p0 = pts[Math.max(0, i - 1)],
        p1 = pts[i],
        p2 = pts[i + 1],
        p3 = pts[Math.min(n - 1, i + 2)];
      for (var k = 0; k < N; k++) {
        var t = k / N,
          t2 = t * t,
          t3 = t2 * t;
        S.push([0, 1].map(function (j) {
          return 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3);
        }));
      }
    }
    S.push(pts[n - 1].slice());
    var L = [0];
    for (var j = 1; j < S.length; j++) L.push(L[j - 1] + dist2(S[j], S[j - 1]));
    var total = L[L.length - 1];
    function en(u) {
      var s = clamp(u, 0, 1) * total,
        j = 1;
      while (j < S.length - 1 && L[j] < s) j++;
      var a = S[j - 1],
        c = S[j],
        w = (s - L[j - 1]) / Math.max(1e-6, L[j] - L[j - 1]);
      return {
        x: lerp(a[0], c[0], w),
        z: lerp(a[1], c[1], w),
        ang: rumbo([c[0] - a[0], c[1] - a[1]]),
        s: s
      };
    }
    // la u del punto del camino mas cercano a q
    function cerca(q) {
      var mejor = 0,
        d = 1e9;
      for (var j = 0; j < S.length; j++) {
        var dd = dist2(S[j], q);
        if (dd < d) {
          d = dd;
          mejor = L[j] / total;
        }
      }
      return mejor;
    }
    return {
      en: en,
      cerca: cerca,
      total: total,
      pts: S
    };
  }
  var CT = Camino([[T0[0], T0[1] + 0.15], [0.2, -0.7], [0.9, 0.3], [-0.7, 0.6], [-1.9, 1.0]]);
  var CP = Camino([[P0[0], P0[1] + 0.1], [0.25, -0.62], [0.95, 0.38], [-0.62, 0.72], [-1.6, 1.85]]);
  var DT = [-1.9, 1.0],
    DP = [-1.6, 1.85];
  // las ventanas de la carrera (escena, fraccion)
  var VT = [[2, 0.08], [2, 0.95]],
    VP = [[2, 0.15], [3, 0.08]];
  function uCarrera(T, b, V) {
    return Easing.easeInOutSine(b.k(T, V[0], V[1]));
  }
  // el momento en que pasa por la u dada (invierte easeInOutSine)
  function tPasa(b, V, u) {
    var x = Math.acos(clamp(1 - 2 * u, -1, 1)) / Math.PI;
    return b.f(V[0][0], V[0][1]) + (b.f(V[1][0], V[1][1]) - b.f(V[0][0], V[0][1])) * x;
  }
  // corre por el camino: se mezcla con estar de pie al arrancar y al llegar
  function corre(T, b, cam, V, u) {
    var q = cam.en(u),
      k = b.k(T, V[0], V[1]);
    var w = clamp(Math.min(k, 1 - k) * 7, 0, 1);
    var p = TOR3D.correr(q.s / 1.15, {
      x: 0,
      z: 0
    });
    var d = PS.depie(T, {
      x: 0,
      z: 0
    });
    return PS.girar(PS.mezclar(d, p, w), q.ang, q.x, q.z);
  }

  /* ---------------- los zombis ---------------- */
  // Z1, Z2 y Z3 esperan donde pasa el zigzag; Zb esta en el banco; H1 y H2 llegan despues
  var Z1 = [0.95, -0.45],
    Z2 = [-0.5, 1.4],
    Z3 = [0.0, 0.15];
  // detras del muro, estirando los brazos (mirando a -x)
  var MZ = {
    zb: [-2.15, -0.05],
    z1: [-2.22, 1.85],
    z3: [-2.12, 0.75],
    h1: [-2.05, -0.55],
    h2: [-2.05, 1.3]
  };
  // mientras Tor y Passa se defienden, los demas se acercan despacio y esperan aca
  var ESPERA = {
    zb: [0.45, -1.25],
    z1: [0.75, -0.45],
    z3: [0.05, -0.85]
  };
  // hacia donde mira un zombi: adonde camina o, quieto, hacia Tor y Passa
  function miraA(a, T, b) {
    if (a.mueve) return a.ang;
    var h = T < b.f(7, 0.5) ? [(DT[0] + DP[0]) / 2, (DT[1] + DP[1]) / 2] : [MURO_X - 0.9, 1.1];
    return rumbo([h[0] - a.p[0], h[1] - a.p[1]]);
  }
  // un zombi en x, z mirando a ang; o: { ataque, lado, embiste (0..1), estira (0..1), agacha (0..1), muerde (0..1) }
  function zp(x, z, ang, fase, o) {
    o = o || {};
    var em = o.embiste || 0,
      es = o.estira || 0,
      ag = o.agacha || 0,
      mu = o.muerde || 0;
    var p = TOR3D.zombi(fase, {
      ataque: Math.max(o.ataque == null ? 0.3 : o.ataque, em),
      lado: o.lado || 1
    });
    if (em > 0) {
      p.tronco = [p.tronco[0] + 26 * em, p.tronco[1], p.tronco[2]];
      p.cadera = [p.cadera[0], p.cadera[1] - 0.06 * em, p.cadera[2] + 0.18 * em];
      p.manoI = [p.manoI[0] + 0.05 * em, p.manoI[1] + 0.06 * em, p.manoI[2] + 0.4 * em];
      p.manoD = [p.manoD[0] - 0.05 * em, p.manoD[1] + 0.06 * em, p.manoD[2] + 0.4 * em];
      p.pieD = [p.pieD[0], 0.115, lerp(p.pieD[2], 0.42, em)];
      p.cabeza = [p.cabeza[0] - 8 * em, p.cabeza[1] * (1 - em), p.cabeza[2]];
    }
    if (es > 0) {
      var bo = 0.1 * Math.sin(fase * 9);
      p.tronco = [lerp(p.tronco[0], 36, es), p.tronco[1] * (1 - es), p.tronco[2] * (1 - es)];
      p.manoI = E3.lerp3(p.manoI, [-0.22, 1.36 + bo, 0.74], es);
      p.manoD = E3.lerp3(p.manoD, [0.22, 1.36 - bo, 0.74], es);
      p.codoI = [0.4, -1, 0];
      p.codoD = [0.4, -1, 0];
      p.pieI = E3.lerp3(p.pieI, [-0.15, 0.115, -0.05], es);
      p.pieD = E3.lerp3(p.pieD, [0.15, 0.115, 0.02], es);
      p.cabeza = [lerp(p.cabeza[0], -24, es), p.cabeza[1] * (1 - es), p.cabeza[2]];
    }
    if (mu > 0) {
      p.tronco = [lerp(p.tronco[0], 60, mu), 0, 0];
      p.cadera = [p.cadera[0], p.cadera[1], p.cadera[2] + 0.12 * mu];
      p.manoI = E3.lerp3(p.manoI, [-0.3, 1.25, 0.85], mu);
      p.manoD = E3.lerp3(p.manoD, [0.3, 1.25, 0.85], mu);
      p.cabeza = [lerp(p.cabeza[0], -30, mu), 0, 0];
    }
    if (ag > 0) {
      p.cadera = [p.cadera[0], p.cadera[1] - 0.36 * ag, p.cadera[2] - 0.08 * ag];
      p.tronco = [p.tronco[0] + 40 * ag, p.tronco[1], p.tronco[2]];
      p.pieI = E3.lerp3(p.pieI, [-0.18, 0.115, -0.22], ag);
      p.pieD = E3.lerp3(p.pieD, [0.18, 0.115, 0.28], ag);
      p.manoI = E3.lerp3(p.manoI, [-0.3, 0.65, 0.45], ag);
      p.manoD = E3.lerp3(p.manoD, [0.3, 0.65, 0.45], ag);
      p.rodillaI = [0.15, 0, 1];
      p.rodillaD = [0.15, 0, 1];
    }
    return PS.girar(p, ang, x, z);
  }
  // la pose del zombi en el banco (press con barra): k 0 abajo .. 1 arriba (local: la cabeza hacia -z)
  function bancaZ(k) {
    var e = Easing.easeInOutSine(clamp(k, 0, 1)),
      y = lerp(0.98, 1.42, e);
    return {
      cadera: [0, 0.64, 0.38],
      tronco: [-90, 0, 0],
      cabeza: [0, 0, 18],
      pieI: [-0.34, 0.115, 0.86],
      pieD: [0.32, 0.115, 0.9],
      manoI: [-0.42, y, -0.16],
      manoD: [0.42, y, -0.16],
      codoI: [0.7, 0, -1],
      codoD: [0.7, 0, -1],
      rodillaI: [0.1, 0, 1],
      rodillaD: [0.1, 0, 1]
    };
  }
  function kBanca(T) {
    return 0.5 - 0.5 * Math.cos(T * Math.PI * 2 / 1.7);
  }
  // un recorrido a pie por puntos: [[x, z], ...] en la ventana [a, c]
  function anda(T, b, pts, a, c) {
    var u = b.k(T, a, c, Easing.easeInOutSine),
      n = pts.length - 1,
      x = u * n,
      i = Math.min(n - 1, Math.floor(x)),
      w = x - i;
    return {
      p: lerp2(pts[i], pts[i + 1], w),
      ang: rumbo([pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]]),
      mueve: u > 0 && u < 1
    };
  }

  /* ---------------- poses de Tor y Passa (locales: la figura mira a +z) ---------------- */
  var AGACHADO = {
    cadera: [0, 0.6, -0.12],
    tronco: [26, 0, 0],
    cabeza: [-18, 0, 0],
    pieI: [-0.2, 0.115, 0.12],
    pieD: [0.2, 0.115, 0.08],
    manoI: [-0.24, 0.68, 0.3],
    manoD: [0.24, 0.68, 0.3],
    codoI: [0.6, -0.5, -0.4],
    codoD: [0.6, -0.5, -0.4],
    rodillaI: [0.2, 0, 1],
    rodillaD: [0.2, 0, 1]
  };
  // apuntando la ballesta hacia +z
  var APUNTA = {
    cadera: [0, 0.99, 0],
    tronco: [3, -12, 0],
    cabeza: [-3, 12, 0],
    pieI: [-0.17, 0.115, -0.1],
    pieD: [0.17, 0.115, 0.16],
    manoD: [0.13, 1.37, 0.3],
    manoI: [0.04, 1.36, 0.6],
    codoD: [0.9, -0.6, -0.4],
    codoI: [0.5, -1, 0],
    rodillaI: [0.1, 0, 1],
    rodillaD: [0.1, 0, 1]
  };
  var BALLESTA_L = {
    de: [0.13, 1.42, 0.1],
    a: [0.07, 1.43, 1.1]
  }; // la ballesta en APUNTA (local)
  var LLEVA_L = {
    de: [0.25, 1.0, 0.18],
    a: [-0.15, 1.05, 0.8]
  }; // llevandola abajo (local)
  // el salto del muro (local: la cara del muro en z 0, el tope a 1,1; cae en z 0,9)
  function salto(v, z0) {
    var K = [{
      cadera: [0, 1.0, z0],
      tronco: [10, 0, 0],
      cabeza: [-4, 0, 0],
      pieI: [-0.16, 0.115, z0],
      pieD: [0.16, 0.115, z0 + 0.05],
      manoI: [-0.3, 1.0, z0 + 0.2],
      manoD: [0.3, 1.0, z0 + 0.2]
    }, {
      cadera: [0, 0.95, -0.32],
      tronco: [36, 0, 0],
      cabeza: [-26, 0, 0],
      pieI: [-0.15, 0.115, -0.4],
      pieD: [0.15, 0.32, -0.26],
      manoI: [-0.22, MURO_ALTO + 0.04, 0.08],
      manoD: [0.22, MURO_ALTO + 0.04, 0.08]
    }, {
      cadera: [0.2, 1.5, 0.12],
      tronco: [44, 0, -28],
      cabeza: [-20, 0, 10],
      pieI: [0.62, 1.28, 0.0],
      pieD: [0.74, 1.34, 0.3],
      manoI: [-0.2, MURO_ALTO + 0.04, 0.15],
      manoD: [0.22, MURO_ALTO + 0.04, 0.15]
    }, {
      cadera: [0, 0.82, 0.85],
      tronco: [18, 0, 0],
      cabeza: [-10, 0, 0],
      pieI: [-0.17, 0.115, 0.85],
      pieD: [0.17, 0.115, 0.95],
      manoI: [-0.3, 0.95, 1.05],
      manoD: [0.3, 0.95, 1.05]
    }, {
      cadera: [0, 1.0, 0.9],
      tronco: [2, 0, 0],
      cabeza: [0, 0, 0],
      pieI: [-0.17, 0.115, 0.92],
      pieD: [0.17, 0.115, 0.92],
      manoI: [-0.3, 0.95, 0.95],
      manoD: [0.3, 0.95, 0.95]
    }].map(function (q) {
      return Object.assign(q, {
        rodillaI: [0.15, 0, 1],
        rodillaD: [0.15, 0, 1],
        codoI: [0.6, -1, 0],
        codoD: [0.6, -1, 0]
      });
    });
    var cortes = [0, 0.3, 0.55, 0.78, 1],
      x = clamp(v, 0, 1),
      i = 0;
    while (i < 3 && x > cortes[i + 1]) i++;
    var u = Easing.easeInOutSine((x - cortes[i]) / (cortes[i + 1] - cortes[i]));
    var p = PS.mezclar(K[i], K[i + 1], u);
    p._libre = true;
    return p;
  }
  // saltos laterales (local x): fase en saltos
  function lateral(T, x0) {
    var ph = T / 0.42,
      n = Math.floor(ph),
      u = ph - n,
      s = n % 2 ? 1 : -1,
      e = Easing.easeInOutSine(u);
    var x = x0 + lerp(s, -s, e) * 0.28,
      h = 0.2 * Math.sin(Math.PI * u),
      baja = 0.12 * (1 - Math.sin(Math.PI * u));
    return {
      cadera: [x, 1.0 - baja + h, 0],
      tronco: [8 + 10 * (1 - Math.sin(Math.PI * u)), 0, -s * 8 * Math.cos(Math.PI * u)],
      cabeza: [-6, 0, 0],
      pieI: [x - 0.13, 0.115 + h, 0.02],
      pieD: [x + 0.13, 0.115 + h, 0.02],
      manoI: [x - 0.34, 1.0, 0.25],
      manoD: [x + 0.34, 1.0, 0.25],
      codoI: [0.6, -1, -0.2],
      codoD: [0.6, -1, -0.2],
      rodillaI: [0.15, 0, 1],
      rodillaD: [0.15, 0, 1]
    };
  }
  // en un pie (el izquierdo), los brazos abiertos para no caerse
  function unPie(T) {
    var w = Math.sin(T * 3.1) * 0.6 + Math.sin(T * 7.3) * 0.4;
    return {
      cadera: [-0.06 + 0.02 * w, 0.99, 0],
      tronco: [2, 0, 6 * w],
      cabeza: [-4, 0, -4 * w],
      pieI: [-0.12, 0.115, 0.02],
      pieD: [0.17, 0.5, 0.18],
      manoI: [-0.68, 1.3 + 0.06 * w, 0.05],
      manoD: [0.68, 1.3 - 0.06 * w, 0.05],
      codoI: [0.2, -1, 0],
      codoD: [0.2, -1, 0],
      rodillaI: [0.1, 0, 1],
      rodillaD: [0.1, 0, 1]
    };
  }
  // saltando en un pie con el tobillo doblado
  function cojea(T) {
    var h = 0.06 * Math.abs(Math.sin(T * 6.5));
    return {
      cadera: [-0.04, 0.97 + h, 0],
      tronco: [6, 0, 5],
      cabeza: [-8, 0, 6],
      pieI: [-0.12, 0.115 + h, 0.02],
      pieD: [0.16, 0.42 + h, -0.28],
      manoI: [-0.6, 1.2, 0.1],
      manoD: [0.6, 1.25, 0.05],
      codoI: [0.2, -1, 0],
      codoD: [0.2, -1, 0],
      rodillaI: [0.1, 0, 1],
      rodillaD: [0.15, 0, 1]
    };
  }

  /* ---------------- Tor ---------------- */
  var ANG_TIRO = rumbo([Z2[0] + 0.2 - DT[0], 1.55 - DT[1]]);
  function z2Pos(T, b) {
    // despues del zigzag, Z2 sale de cuadro y rodea hasta quedar detras de la camara (Passa le apunta a el:
    // por eso la flecha da en la camara); despues del vidrio roto entra desde la camara y va hacia Tor
    var a = anda(T, b, [Z2, [1.4, 2.6], [3.0, 4.2]], [3, 0.05], [3, 0.9]);
    if (T > b.f(5, 0.7)) a = anda(T, b, [[1.3, 2.7], [0.6, 1.9], [Z2[0] + 0.2, 1.55]], [5, 0.7], [6, 0.8]);
    return a;
  }
  function poseTor(T, b, cam, abre) {
    var g = habla(b, T, 'tor'),
      cara = PS.boca(abre),
      mira = 0.85,
      musc = null,
      bal = null,
      t,
      ang;
    if (T < b.f(2, 0.08)) {
      // escondido detras de los cajones: le susurra a la camara; despues se tapa la cara
      t = PS.mezclar(AGACHADO, PS.depie(T, {
        x: 0,
        z: 0,
        gesto: g
      }), 0);
      ang = -95;
      var fp = b.k(T, [1, 0.45], [1, 0.6], Easing.easeOutBack) * (1 - b.k(T, [1, 0.9], [2, 0.05]));
      if (fp > 0) {
        t = Object.assign({}, t);
        t.manoD = E3.lerp3(t.manoD, [0.05, 1.08, 0.12], fp);
        t.codoD = [0.6, -1, 0.3];
        cara.ojos = 'cerrados';
        mira = 0.2;
      }
      if (b.entre(T, [1, 0.0], [1, 0.45])) {
        mira = 0;
        ang = -70;
        cara.cejas = 'alzadas';
        cara.ojos = 'grandes';
      }
      t = PS.girar(t, ang, T0[0], T0[1]);
    } else if (T < b.f(3, 0.0)) {
      t = corre(T, b, CT, VT, uCarrera(T, b, VT));
      cara.cejas = 'enojo';
      mira = b.entre(T, [2, 0.2], [2, 0.75]) ? 0.6 : 0.2;
      musc = {
        gemelos: true,
        cuadriceps: true,
        brillo: 0.3
      };
    } else if (T < b.f(7, 0.12)) {
      // en guardia; despues la ballesta
      ang = lerp(40, ANG_TIRO, b.k(T, [5, 0.9], [6, 0.18]));
      ang = lerp(ang, -90, b.k(T, [6, 0.97], [7, 0.12]));
      t = PS.depie(T, {
        x: 0,
        z: 0,
        gesto: g,
        lado: -1
      });
      var ap = b.k(T, [6, 0.12], [6, 0.32], Easing.easeInOutSine);
      if (ap > 0) {
        var re = campana(T, b.f(6, 0.86), b.f(6, 0.97));
        var Ap = Object.assign({}, APUNTA, {
          manoD: [APUNTA.manoD[0], APUNTA.manoD[1] + 0.03 * re, APUNTA.manoD[2] - 0.08 * re],
          manoI: [APUNTA.manoI[0], APUNTA.manoI[1] + 0.06 * re, APUNTA.manoI[2] - 0.08 * re]
        });
        t = PS.mezclar(t, Ap, ap);
        mira = 0;
        cara.cejas = 'enojo';
        if (b.entre(T, [6, 0.55], [6, 0.8])) cara.ojos = 'cerrados'; // respira
      }
      var baja = b.k(T, [6, 0.97], [7, 0.12]);
      if (baja > 0) t = PS.mezclar(t, PS.depie(T, {
        x: 0,
        z: 0
      }), baja);
      // "le diste a la camara": mira a la camara sin expresion
      if (b.entre(T, [4, 0.85], [5, 1.0])) {
        mira = 1;
        cara.boca = abre > 0.07 ? 'habla' : 'recta';
        if (T < b.f(5, 0.15)) cara.ojos = 'cerrados';
        cara.cejas = 'alzadas';
      }
      t = PS.girar(t, ang, DT[0], DT[1]);
      if (ap > 0 && T < b.f(6, 0.97)) bal = {
        de: E3.lerp3(mundo(LLEVA_L.de, ang, DT[0], DT[1]), mundo(BALLESTA_L.de, ang, DT[0], DT[1]), ap),
        a: E3.lerp3(mundo(LLEVA_L.a, ang, DT[0], DT[1]), mundo(BALLESTA_L.a, ang, DT[0], DT[1]), ap),
        k: ap
      };
      if (b.entre(T, [3, 0.0], [3, 0.4])) musc = {
        gemelos: true,
        brillo: 0.2
      };
    } else if (T < b.f(8, 0.0)) {
      // salta el muro
      var v = b.k(T, [7, 0.18], [7, 0.7]);
      var z0 = -(DT[0] - OT[0]);
      t = salto(v, -Math.abs(z0));
      if (v <= 0) {
        var gi = b.k(T, [7, 0.0], [7, 0.18]);
        t = PS.mezclar(PS.depie(T, {
          x: 0,
          z: -Math.abs(z0)
        }), t, gi);
      }
      t = PS.girar(t, -90, OT[0], OT[1]);
      cara.cejas = 'enojo';
      mira = 0;
      if (v > 0.2 && v < 0.8) musc = {
        triceps: true,
        deltoides: true,
        brillo: 0.4
      };
    } else {
      // del otro lado: saltos laterales, la pelota y mira a la camara
      var x0 = 0;
      t = PS.depie(T, {
        x: 0,
        z: 0.9,
        gesto: g
      });
      var la = b.k(T, [8, 0.12], [8, 0.2]) * (1 - b.k(T, [8, 0.42], [8, 0.5]));
      if (la > 0) {
        var L = lateral(T, x0);
        L.cadera[2] += 0.9;
        L.pieI[2] += 0.9;
        L.pieD[2] += 0.9;
        L.manoI[2] += 0.9;
        L.manoD[2] += 0.9;
        t = PS.mezclar(t, L, la);
        musc = {
          gemelos: true,
          cuadriceps: true,
          brillo: 0.3 * la
        };
      }
      // lanza la pelota a Passa (a su derecha: +x local)
      var tl = b.k(T, [8, 0.62], [8, 0.7], Easing.easeInOutSine) * (1 - b.k(T, [8, 0.76], [8, 0.86]));
      if (tl > 0) {
        t.manoD = E3.lerp3(t.manoD, [0.42, 1.2, 1.25], tl);
        t.codoD = [0.5, -1, 0.2];
        t.tronco = [t.tronco[0], t.tronco[1] + 18 * tl, 0];
      }
      // la mordida: mira a Passa asustado
      var mo = b.k(T, [9, 0.1], [9, 0.25]) * (1 - b.k(T, [10, 0.15], [10, 0.3]));
      if (mo > 0) {
        t.tronco = [t.tronco[0], t.tronco[1] + 35 * mo, 0];
        cara.ojos = 'grandes';
        cara.cejas = 'alzadas';
        mira = 0;
      }
      t = PS.girar(t, -90, OT[0], OT[1]);
    }
    if (cam) PS.mirarCamara(t, cam, mira);
    return {
      pose: t,
      cara: cara,
      musc: musc,
      bal: bal
    };
  }

  /* ---------------- Passa ---------------- */
  var ANG_PASSA = rumbo([-0.4 - DP[0], 1.86 - DP[1]]);
  function posePassa(T, b, cam, abre) {
    var g = habla(b, T, 'passa'),
      cara = PS.boca(abre, 'recta'),
      mira = 0.85,
      musc = null,
      bal = null,
      p,
      ang;
    if (T < b.f(2, 0.15)) {
      // escondido; se para indignado
      var pa = b.k(T, [1, 0.0], [1, 0.16], Easing.easeOutBack) * (1 - b.k(T, [1, 0.9], [2, 0.1]));
      p = PS.mezclar(AGACHADO, PS.depie(T + 1.7, {
        x: 0,
        z: 0,
        gesto: g,
        lado: -1
      }), pa);
      if (pa > 0) {
        var ab = b.k(T, [1, 0.14], [1, 0.3], Easing.easeOutBack);
        p.manoI = E3.lerp3(p.manoI, [-0.6, 1.38, 0.28], ab * pa);
        p.manoD = E3.lerp3(p.manoD, [0.6, 1.38, 0.28], ab * pa);
        p.codoI = [0.6, -1, 0];
        p.codoD = [0.6, -1, 0];
        cara = {
          ojos: 'grandes',
          boca: abre > 0.07 ? 'habla' : 'abierta',
          abre: abre,
          cejas: 'enojo'
        };
        mira = 0.35;
      } else {
        cara.cejas = 'alzadas';
        mira = 0.2;
      }
      // se da cuenta de lo que hizo
      if (b.entre(T, [1, 0.75], [2, 0.15])) {
        cara = {
          ojos: 'grandes',
          boca: 'o',
          cejas: 'alzadas'
        };
        mira = 0;
      }
      ang = lerp(-80, -60, pa);
      p = PS.girar(p, ang, P0[0], P0[1]);
    } else if (T < b.f(3, 0.08)) {
      p = corre(T, b, CP, VP, uCarrera(T, b, VP));
      cara = {
        ojos: 'grandes',
        boca: abre > 0.07 ? 'habla' : 'o',
        abre: abre,
        cejas: 'alzadas'
      };
      mira = 0;
    } else if (T < b.f(7, 0.28)) {
      ang = lerp(25, ANG_PASSA, b.k(T, [4, 0.0], [4, 0.3]));
      ang = lerp(ang, 60, b.k(T, [6, 0.25], [6, 0.4]));
      ang = lerp(ang, -90, b.k(T, [7, 0.05], [7, 0.28]));
      // el tobillo: salta en un pie
      var co = b.k(T, [3, 0.04], [3, 0.12]) * (1 - b.k(T, [3, 0.62], [3, 0.75]));
      p = PS.depie(T + 1.7, {
        x: 0,
        z: 0,
        gesto: g,
        lado: -1
      });
      if (co > 0) {
        p = PS.mezclar(p, cojea(T), co);
        cara = {
          ojos: 'cerrados',
          boca: 'dientes',
          cejas: 'triste'
        };
        mira = 0;
        musc = {
          gemelos: 'rojo',
          brillo: 0.3 * co
        };
      }
      // agarra la ballesta del piso y apunta a Z2 (que viene desde +x)
      var ag = campana(T, b.f(4, 0.0), b.f(4, 0.3)),
        lev = b.k(T, [4, 0.12], [4, 0.3]);
      var ap = b.k(T, [4, 0.28], [4, 0.46], Easing.easeInOutSine) * (1 - b.k(T, [5, 0.3], [5, 0.6]));
      if (ag > 0) p = PS.mezclar(p, AGACHADO, ag * 0.9);
      if (ap > 0) {
        var re = campana(T, b.f(4, 0.68), b.f(4, 0.8));
        var Ap = Object.assign({}, APUNTA, {
          manoD: [APUNTA.manoD[0], APUNTA.manoD[1] + 0.05 * re, APUNTA.manoD[2] - 0.1 * re],
          manoI: [APUNTA.manoI[0], APUNTA.manoI[1] + 0.08 * re, APUNTA.manoI[2] - 0.1 * re]
        });
        p = PS.mezclar(p, Ap, ap);
        mira = 0;
        cara = {
          ojos: re > 0.3 ? 'cerrados' : 'grandes',
          boca: abre > 0.07 ? 'habla' : 'sonrisa',
          abre: abre,
          cejas: 'enojo'
        };
      }
      // despues: avergonzado, le pasa la ballesta a Tor
      if (b.entre(T, [4, 0.92], [5, 1.0])) {
        cara = {
          ojos: 'grandes',
          boca: 'o',
          cejas: 'triste'
        };
        mira = 0;
      }
      var da = campana(T, b.f(5, 0.75), b.f(6, 0.25));
      if (da > 0) {
        p.manoD = E3.lerp3(p.manoD, [-0.1, 1.15, 0.5], da);
        p.manoI = E3.lerp3(p.manoI, [-0.3, 1.15, 0.45], da);
        cara = {
          boca: 'recta',
          cejas: 'triste'
        };
      }
      if (b.entre(T, [6, 0.25], [6, 0.92])) {
        cara = {
          boca: 'o',
          cejas: 'alzadas'
        };
        mira = 0;
      }
      if (T > b.f(6, 0.92)) {
        cara = PS.boca(abre, 'sonrisa');
        cara.cejas = 'alzadas';
        mira = 0.7;
      }
      p = PS.girar(p, ang, DP[0], DP[1]);
      // la ballesta: en el piso, la levanta, apunta, la lleva abajo y se la pasa a Tor
      if (lev > 0 && T < b.f(6, 0.15)) {
        var conB = {
          de: mundo(LLEVA_L.de, ang, DP[0], DP[1]),
          a: mundo(LLEVA_L.a, ang, DP[0], DP[1])
        };
        if (ap > 0) conB = {
          de: E3.lerp3(conB.de, mundo(BALLESTA_L.de, ang, DP[0], DP[1]), ap),
          a: E3.lerp3(conB.a, mundo(BALLESTA_L.a, ang, DP[0], DP[1]), ap)
        };
        bal = {
          de: E3.lerp3([BALLESTA0[0] + 0.3, 0.06, BALLESTA0[2]], conB.de, Easing.easeInOutSine(lev)),
          a: E3.lerp3([BALLESTA0[0] - 0.5, 0.06, BALLESTA0[2] + 0.2], conB.a, Easing.easeInOutSine(lev)),
          k: ap,
          cargada: T < b.f(4, 0.68)
        };
      }
    } else if (T < b.f(8, 0.0)) {
      var v = b.k(T, [7, 0.32], [7, 0.9]);
      var z0 = -Math.abs(DP[0] - OP[0]);
      p = salto(v, z0);
      if (v <= 0) {
        var gi = b.k(T, [7, 0.1], [7, 0.32]);
        p = PS.mezclar(PS.depie(T, {
          x: 0,
          z: z0
        }), p, gi);
      }
      p = PS.girar(p, -90, OP[0], OP[1]);
      cara = {
        ojos: 'grandes',
        boca: abre > 0.07 ? 'habla' : 'dientes',
        abre: abre,
        cejas: 'alzadas'
      };
      mira = 0;
    } else {
      // del otro lado: en un pie, atrapa la pelota (retrocede hasta el muro), lo muerden
      var atras = b.k(T, [8, 0.72], [8, 0.9], Easing.easeInOutSine) * (1 - b.k(T, [9, 0.18], [9, 0.42], Easing.easeOutCubic));
      var zz = 0.9 - 0.42 * atras + 0.25 * b.k(T, [9, 0.18], [9, 0.42], Easing.easeOutCubic);
      p = PS.depie(T + 1.7, {
        x: 0,
        z: zz,
        gesto: g,
        lado: -1
      });
      var up = b.k(T, [8, 0.38], [8, 0.46]) * (1 - b.k(T, [8, 0.6], [8, 0.68]));
      if (up > 0) {
        var U = unPie(T);
        ['cadera', 'pieI', 'pieD', 'manoI', 'manoD'].forEach(function (n) {
          U[n] = [U[n][0], U[n][1], U[n][2] + zz];
        });
        p = PS.mezclar(p, U, up);
        mira = 0.4;
      }
      var at = b.k(T, [8, 0.74], [8, 0.86]) * (1 - b.k(T, [9, 0.1], [9, 0.2]));
      if (at > 0) {
        p.manoI = E3.lerp3(p.manoI, [-0.12, 1.2, zz + 0.3], at);
        p.manoD = E3.lerp3(p.manoD, [0.12, 1.2, zz + 0.3], at);
        p.codoI = [0.5, -1, 0];
        p.codoD = [0.5, -1, 0];
        mira = 0;
        cara.ojos = 'grandes';
      }
      if (b.entre(T, [8, 0.86], [9, 0.1])) cara = PS.boca(abre, 'sonrisa');
      // la mordida: salta, se toma el hombro, se pone verde
      var mo = b.k(T, [9, 0.1], [9, 0.2]);
      if (mo > 0) {
        p.manoI = E3.lerp3(p.manoI, [0.2, 1.42, zz - 0.05], mo);
        p.codoI = [0.6, -0.2, 0.6];
        cara = {
          ojos: 'grandes',
          boca: abre > 0.07 ? 'habla' : 'dientes',
          abre: abre,
          cejas: 'triste'
        };
        mira = 0.3;
      }
      var verde = b.k(T, [9, 0.3], [10, 0.85]);
      if (verde > 0) {
        cara.color = {
          c: 'verde',
          v: 0.15 + 0.55 * verde
        };
        p.cabeza = [p.cabeza[0], p.cabeza[1], p.cabeza[2] + 14 * verde * Math.sin(T * 9) * Math.sin(T * 2.3)];
        if (T > b.f(10, 0.6)) {
          var zb = b.k(T, [10, 0.6], [10, 0.85], Easing.easeOutBack);
          p.manoD = E3.lerp3(p.manoD, [0.22, 1.4, zz + 0.65], zb);
          p.codoD = [0.4, -1, 0];
          cara.ojos = 'espiral';
          cara.boca = 'abierta';
        }
      }
      p = PS.girar(p, -90, OP[0], OP[1]);
    }
    if (cam) PS.mirarCamara(p, cam, mira);
    return {
      pose: p,
      cara: cara,
      musc: musc,
      bal: bal
    };
  }

  /* ---------------- la camara ---------------- */
  var CAMARA = [[[0, 0], {
    az: -42,
    el: 15,
    dist: 4.6,
    y: 0.7,
    dx: -0.25,
    dz: -1.9
  }], [[0, 0.3], {
    az: -34,
    el: 12,
    dist: 4.9,
    y: 0.75,
    dx: -0.05,
    dz: -1.85
  }], [[0, 0.72], {
    az: 8,
    el: 6,
    dist: 4.4,
    y: 0.7,
    dx: 1.6,
    dz: -1.35
  }], [[1, 0.35], {
    az: -6,
    el: 6,
    dist: 7.0,
    y: 0.9,
    dx: 0.9,
    dz: -1.2
  }], [[1, 0.95], {
    az: 0,
    el: 8,
    dist: 7.8,
    y: 0.9,
    dx: 0.6,
    dz: -1.0
  }], [[2, 0.3], {
    az: 12,
    el: 30,
    dist: 9.5,
    y: 0.4,
    dx: 0.3,
    dz: -0.2
  }], [[2, 0.85], {
    az: 15,
    el: 22,
    dist: 8.5,
    y: 0.6,
    dx: -0.6,
    dz: 0.6
  }], [[3, 0.35], {
    az: 24,
    el: 8,
    dist: 6.4,
    y: 0.95,
    dx: -1.6,
    dz: 1.2
  }], [[3, 0.95], {
    az: 40,
    el: 6,
    dist: 6.0,
    y: 1.0,
    dx: -1.5,
    dz: 1.3
  }], [[4, 0.4], {
    az: 80,
    el: 4,
    dist: 4.6,
    y: 1.15,
    dx: -1.7,
    dz: 1.5
  }], [[5, 0.6], {
    az: 78,
    el: 4,
    dist: 4.4,
    y: 1.15,
    dx: -1.75,
    dz: 1.45
  }], [[6, 0.25], {
    az: 12,
    el: 5,
    dist: 7.0,
    y: 1.1,
    dx: -1.15,
    dz: 1.15
  }], [[6, 0.9], {
    az: 18,
    el: 5,
    dist: 6.6,
    y: 1.1,
    dx: -1.2,
    dz: 1.15
  }], [[7, 0.35], {
    az: -30,
    el: 9,
    dist: 7.6,
    y: 1.0,
    dx: -2.6,
    dz: 1.1
  }], [[8, 0.15], {
    az: -82,
    el: 6,
    dist: 7.0,
    y: 1.1,
    dx: -3.2,
    dz: 1.1
  }], [[9, 0.5], {
    az: -86,
    el: 6,
    dist: 6.6,
    y: 1.15,
    dx: -3.2,
    dz: 1.15
  }], [[10, 0.6], {
    az: -80,
    el: 6,
    dist: 6.2,
    y: 1.15,
    dx: -3.2,
    dz: 1.1
  }]];
  function posCam(cam) {
    var az = cam.az * Math.PI / 180,
      el = cam.el * Math.PI / 180,
      d = cam.dist,
      y = cam.y == null ? 0.95 : cam.y;
    return [(cam.dx || 0) + d * Math.sin(az) * Math.cos(el), y + d * Math.sin(el), (cam.dz == null ? -0.05 : cam.dz) + d * Math.cos(az) * Math.cos(el)];
  }

  /* ---------------- la vista ---------------- */
  function vista(T, b, cam, ex) {
    var abreT = ex && ex.abreDe ? ex.abreDe('tor') : 0,
      abreP = ex && ex.abreDe ? ex.abreDe('passa') : 0;
    var figs = [],
      objs = [],
      info = {};
    var tor = poseTor(T, b, cam, abreT),
      pas = posePassa(T, b, cam, abreP);
    figs.push({
      quien: 'tor',
      pose: tor.pose,
      cara: tor.cara,
      musc: tor.musc,
      encuadre: T > b.f(0, 0.5)
    });
    figs.push({
      quien: 'passa',
      pose: pas.pose,
      cara: pas.cara,
      musc: pas.musc,
      encuadre: T > b.f(0, 0.5)
    });

    // Zb: press de banca; se levanta y los persigue hasta el muro
    var tTor = function (q) {
        return tPasa(b, VT, CT.cerca(q));
      },
      tPas = function (q) {
        return tPasa(b, VP, CP.cerca(q));
      };
    var zbP,
      zbLev = b.k(T, [1, 0.7], [2, 0.25], Easing.easeInOutSine);
    var barra;
    if (zbLev < 1) {
      var kb = T < b.f(1, 0.55) ? kBanca(T) : lerp(kBanca(b.f(1, 0.55)), 1, b.k(T, [1, 0.55], [1, 0.62]));
      var bp = PS.girar(bancaZ(kb), 90, BANCO[0], BANCO[1]);
      // suelta la barra al costado
      var cae = b.k(T, [1, 0.62], [1, 0.7], Easing.easeInQuad);
      var bc = mundo([0, lerp(0.98, 1.42, Easing.easeInOutSine(kb)), -0.16], 90, BANCO[0], BANCO[1]);
      barra = {
        c: E3.lerp3(bc, [BANCO[0] + 0.2, 0.225, BANCO[1] + 0.75], cae),
        eje: [0, 0, 1]
      };
      var de = zp(BANCO[0] + 0.55, BANCO[1] + 0.35, 60, T * 0.85, {
        ataque: 0.6
      });
      zbP = zbLev > 0 ? PS.mezclar(bp, de, zbLev) : bp;
      if (zbLev > 0) zbP._libre = zbLev < 0.5;
    } else {
      barra = {
        c: [BANCO[0] + 0.2, 0.225, BANCO[1] + 0.75],
        eje: [0, 0, 1]
      };
      var az = T < b.f(7, 0.0) ? anda(T, b, [[BANCO[0] + 0.55, BANCO[1] + 0.35], ESPERA.zb], [2, 0.25], [6, 0.9]) : anda(T, b, [ESPERA.zb, [-0.9, -0.45], MZ.zb], [7, 0.0], [7, 0.95]);
      var llego = b.k(T, [7, 0.95], [8, 0.15]);
      zbP = zp(az.p[0], az.p[1], lerp(miraA(az, T, b), -90, llego), T * (az.mueve ? 0.9 : 0.5), {
        ataque: 0.5,
        estira: llego
      });
    }
    figs.push({
      quien: 'zombi',
      pose: zbP,
      ropa: ZB.ROPA[0],
      encuadre: false
    });

    // Z1: embiste al pasar Tor y Passa; despues los sigue al muro y muerde a Passa
    var z1 = function () {
      var t1 = tTor(Z1),
        t2 = tPas(Z1);
      var em = Math.max(campana(T, t1 - 0.3, t1 + 0.4), campana(T, t2 - 0.3, t2 + 0.4));
      var blanco = T < (t1 + t2) / 2 ? CT.en(CT.cerca(Z1)) : CP.en(CP.cerca(Z1));
      if (T < b.f(3, 0.2)) {
        var mirando = b.k(T, [1, 0.45], [1, 0.65]);
        var ang = lerp(-120, rumbo([T0[0] - Z1[0], T0[1] - Z1[1]]), mirando);
        if (em > 0.01) ang = rumbo([blanco.x - Z1[0], blanco.z - Z1[1]]);
        return zp(Z1[0], Z1[1], ang, T * 0.6, {
          ataque: 0.2 + 0.3 * mirando,
          embiste: em
        });
      }
      var a = T < b.f(7, 0.05) ? anda(T, b, [Z1, ESPERA.z1], [3, 0.2], [6, 0.9]) : anda(T, b, [ESPERA.z1, [-1.0, 1.1], MZ.z1], [7, 0.05], [8, 0.3]);
      var ll = b.k(T, [8, 0.3], [8, 0.55]),
        mu = campana(T, b.f(9, 0.0), b.f(9, 0.45));
      return zp(a.p[0], a.p[1], lerp(miraA(a, T, b), -90, ll), T * (a.mueve ? 0.9 : 0.5) + 1.1, {
        ataque: 0.5,
        estira: ll * (1 - mu),
        muerde: mu,
        lado: -1
      });
    }();
    figs.push({
      quien: 'zombi',
      pose: z1,
      ropa: ZB.ROPA[2],
      encuadre: false
    });

    // Z2: embiste a Passa; rodea, viene desde +x, se agacha (la flecha de Passa pasa por arriba) y cae con la de Tor
    var hitTor = b.f(6, 0.92);
    var z2 = function () {
      var t2 = tPas(Z2),
        em = campana(T, t2 - 0.3, t2 + 0.4);
      if (T < b.f(3, 0.05)) {
        var blanco = CP.en(CP.cerca(Z2)),
          ang = em > 0.01 ? rumbo([blanco.x - Z2[0], blanco.z - Z2[1]]) : lerp(160, 210, b.k(T, [1, 0.45], [1, 0.65]));
        return zp(Z2[0], Z2[1], ang, T * 0.6 + 2.2, {
          ataque: 0.3,
          embiste: em
        });
      }
      var a = z2Pos(T, b),
        ag = b.k(T, [4, 0.6], [4, 0.68], Easing.easeOutCubic) * (1 - b.k(T, [5, 0.1], [5, 0.4], Easing.easeInOutSine));
      var hacia = T > b.f(5, 0.3) ? DT : DP;
      var angZ = a.mueve ? a.ang : rumbo([hacia[0] - a.p[0], hacia[1] - a.p[1]]);
      return zp(a.p[0], a.p[1], angZ, T * (a.mueve ? 0.9 : 0.5) + 2.2, {
        ataque: 0.6,
        agacha: ag,
        lado: -1
      });
    }();
    figs.push({
      quien: 'zombi',
      pose: z2,
      ropa: ZB.ROPA[1],
      encuadre: false,
      oculto: T > hitTor + 0.03 || b.entre(T, [3, 0.9], [5, 0.7])
    });

    // Z3: embiste a los dos; despues al muro
    var z3 = function () {
      var t1 = tTor(Z3),
        t2 = tPas(Z3),
        em = Math.max(campana(T, t1 - 0.3, t1 + 0.4), campana(T, t2 - 0.3, t2 + 0.4));
      if (T < b.f(3, 0.2)) {
        var blanco = T < (t1 + t2) / 2 ? CT.en(CT.cerca(Z3)) : CP.en(CP.cerca(Z3));
        var ang = em > 0.01 ? rumbo([blanco.x - Z3[0], blanco.z - Z3[1]]) : lerp(100, 40, b.k(T, [1, 0.45], [1, 0.65]));
        return zp(Z3[0], Z3[1], ang, T * 0.6 + 0.6, {
          ataque: 0.3,
          embiste: em,
          lado: -1
        });
      }
      var a = T < b.f(7, 0.0) ? anda(T, b, [Z3, ESPERA.z3], [3, 0.2], [6, 0.9]) : anda(T, b, [ESPERA.z3, [-1.2, 0.3], MZ.z3], [7, 0.0], [7, 0.9]);
      var ll = b.k(T, [7, 0.9], [8, 0.15]);
      return zp(a.p[0], a.p[1], lerp(miraA(a, T, b), -90, ll), T * (a.mueve ? 0.9 : 0.5) + 0.6, {
        ataque: 0.5,
        estira: ll
      });
    }();
    figs.push({
      quien: 'zombi',
      pose: z3,
      ropa: ZB.ROPA[3],
      encuadre: false
    });

    // H1 y H2: la horda que llega al final
    [[[1.6, -3.2], [-0.8, -1.2], MZ.h1], [[1.8, 2.9], [-0.6, 2.4], MZ.h2]].forEach(function (ruta, i) {
      var a = anda(T, b, ruta, [6, 0.5], [7, 0.95]),
        ll = b.k(T, [7, 0.95], [8, 0.2]);
      var hp = zp(a.p[0], a.p[1], lerp(a.ang, -90, ll), T * (a.mueve ? 0.9 : 0.5) + i * 0.7, {
        ataque: 0.6,
        estira: ll,
        lado: i ? -1 : 1
      });
      figs.push({
        quien: 'zombi',
        pose: hp,
        ropa: ZB.ROPA[4 + i],
        encuadre: false,
        oculto: T < b.f(6, 0.45)
      });
    });

    // los objetos: el banco, la barra, los cajones, el muro, la ballesta, la flecha, la pelota
    objs.push({
      tipo: 'banco',
      id: 'bz',
      p: [BANCO[0], 0, BANCO[1]],
      giro: 90,
      largo: 1.25,
      alto: 0.45
    });
    objs.push({
      tipo: 'barra',
      id: 'bb',
      c: barra.c,
      eje: barra.eje,
      encuadre: T < b.f(1, 0.75)
    });
    objs.push({
      tipo: 'cajon',
      id: 'c1',
      p: [CAJ[0], 0, CAJ[1]],
      giro: 80
    });
    objs.push({
      tipo: 'cajon',
      id: 'c2',
      p: [CAJ[0] + 0.02, 0.6, CAJ[1] - 0.04],
      giro: 95
    });
    objs.push({
      tipo: 'cajon',
      id: 'c3',
      p: [CAJ[0] + 0.05, 0, CAJ[1] + 0.62],
      giro: 70
    });
    objs.push({
      tipo: 'muro',
      id: 'mu',
      p: [MURO[0], 0, MURO[1]],
      giro: 90,
      ancho: 3.0,
      alto: MURO_ALTO
    });
    var bal = tor.bal || pas.bal;
    if (tor.bal && pas.bal) bal = tor.bal;
    // se la pasa: de las manos de Passa a las de Tor
    if (b.entre(T, [5, 0.75], [6, 0.12])) {
      var k = b.k(T, [5, 0.85], [6, 0.12], Easing.easeInOutSine),
        angP = ANG_PASSA,
        angT = lerp(40, ANG_TIRO, b.k(T, [5, 0.9], [6, 0.18]));
      var dP = {
          de: mundo(LLEVA_L.de, angP, DP[0], DP[1]),
          a: mundo(LLEVA_L.a, angP, DP[0], DP[1])
        },
        dT = {
          de: mundo(LLEVA_L.de, angT, DT[0], DT[1]),
          a: mundo(LLEVA_L.a, angT, DT[0], DT[1])
        };
      bal = {
        de: E3.lerp3(dP.de, dT.de, k),
        a: E3.lerp3(dP.a, dT.a, k),
        cargada: true
      };
    } else if (!bal && T < b.f(4, 0.12)) bal = {
      de: [BALLESTA0[0] + 0.3, 0.06, BALLESTA0[2]],
      a: [BALLESTA0[0] - 0.5, 0.06, BALLESTA0[2] + 0.2],
      cargada: true
    };else if (!bal && T > b.f(6, 0.9)) {
      // la suelta para saltar: cae al piso
      var angS = lerp(ANG_TIRO, -90, b.k(T, [6, 0.97], [7, 0.12])),
        kc = b.k(T, [7, 0.02], [7, 0.16], Easing.easeInQuad);
      bal = {
        de: E3.lerp3(mundo(LLEVA_L.de, angS, DT[0], DT[1]), [DT[0] + 0.35, 0.06, DT[1] + 0.25], kc),
        a: E3.lerp3(mundo(LLEVA_L.a, angS, DT[0], DT[1]), [DT[0] + 0.55, 0.06, DT[1] - 0.45], kc),
        cargada: false
      };
    }
    if (bal) objs.push({
      tipo: 'ballesta',
      id: 'ba',
      de: bal.de,
      a: bal.a,
      cargada: bal.cargada !== false && !(T > b.f(6, 0.86) && T < b.f(7, 0.3))
    });
    // la flecha de Passa: va derecho a la camara
    var cp = posCam(cam);
    if (b.entre(T, [4, 0.68], [4, 0.9]) && pas.bal) {
      var u = b.k(T, [4, 0.68], [4, 0.9], Easing.easeInQuad),
        d0 = pas.bal.a,
        fin = E3.lerp3(d0, cp, 0.8);
      var dir = [fin[0] - d0[0], fin[1] - d0[1], fin[2] - d0[2]];
      objs.push({
        tipo: 'virote',
        id: 'v1',
        p: E3.lerp3(d0, fin, u),
        dir: dir
      });
    }
    // la flecha de Tor: al zombi
    var blancoZ = [z2Pos(hitTor, b).p[0], 1.55, z2Pos(hitTor, b).p[1]];
    info.blanco = blancoZ;
    if (b.entre(T, [6, 0.86], [6, 0.92]) && tor.bal) {
      var u2 = b.k(T, [6, 0.86], [6, 0.92]),
        a0 = tor.bal.a;
      objs.push({
        tipo: 'virote',
        id: 'v2',
        p: E3.lerp3(a0, blancoZ, u2),
        dir: [blancoZ[0] - a0[0], blancoZ[1] - a0[1], blancoZ[2] - a0[2]]
      });
    }
    info.tiro = tor.bal ? tor.bal.a : null;
    // la pelota: de Tor a Passa, en las manos de Passa, se le cae con la mordida
    if (T > b.f(8, 0.55)) {
      var mT = tor.pose.manoD,
        mP = pas.pose.manoI && pas.pose.manoD ? E3.lerp3(pas.pose.manoI, pas.pose.manoD, 0.5) : pas.pose.manoD;
      var pel;
      if (T < b.f(8, 0.7)) pel = mT;else if (T < b.f(8, 0.86)) pel = arco(mundo([0.42, 1.2, 1.25], -90, OT[0], OT[1]), [mP[0] - 0.12, mP[1], mP[2]], b.k(T, [8, 0.7], [8, 0.86]), 0.5);else if (T < b.f(9, 0.1)) pel = [mP[0] - 0.12, mP[1], mP[2]];else {
        var uc = b.k(T, [9, 0.1], [9, 0.5], Easing.easeOutCubic),
          p0 = [OP[0] - 0.7, 1.2, OP[1]];
        pel = [p0[0] - 0.6 * uc, Math.max(0.115, 1.2 - 1.6 * uc + 0.25 * Math.sin(Math.PI * Math.min(1, uc * 2))), p0[2] - 0.4 * uc];
      }
      objs.push({
        tipo: 'pelota',
        id: 'pe',
        p: pel
      });
    }

    // que se vea lo importante
    var extra = null;
    if (T < b.f(0, 0.55)) extra = [[BANCO[0] + 0.2, 0.9, BANCO[1], 0.6]];
    if (b.entre(T, [1, 0.3], [2, 0.2])) extra = [[Z1[0], 1.0, Z1[1], 0.5], [Z3[0], 1.0, Z3[1], 0.5]];
    if (b.entre(T, [6, 0.2], [6, 0.95])) extra = [[blancoZ[0], 1.2, blancoZ[2], 0.5]];
    info.figuras = figs;
    info.objetos = objs;
    info.escenario = {
      tipo: 'gym',
      abandonado: true
    };
    info.encuadreExtra = extra;
    return info;
  }

  /* ---------------- lo que va encima ---------------- */
  // el vidrio de la camara roto: rayas que salen del golpe y un anillo quebrado
  function Grieta(props) {
    var T = props.T,
      u = T - props.cuando;
    if (u < 0 || !props.c) return null;
    var op = 1 - clamp((T - props.hasta) / 0.4, 0, 1);
    if (op <= 0) return null;
    var x = props.c[0],
      y = props.c[1],
      g = Easing.easeOutExpo(clamp(u / 0.2, 0, 1));
    var rayas = [8, 52, 97, 140, 188, 231, 276, 322].map(function (a, i) {
      var r = (230 + i % 3 * 110) * g,
        ar = a * Math.PI / 180,
        q = [];
      for (var j = 0; j <= 4; j++) {
        var rr = r * j / 4,
          desv = (j % 2 ? 1 : -1) * 14 * (j > 0 && j < 4 ? 1 : 0);
        q.push((x + Math.cos(ar) * rr - Math.sin(ar) * desv).toFixed(1) + ' ' + (y + Math.sin(ar) * rr + Math.cos(ar) * desv).toFixed(1));
      }
      return 'M ' + q.join(' L ');
    });
    var anillo = [];
    for (var k = 0; k <= 16; k++) {
      var a2 = k / 16 * Math.PI * 2,
        r2 = (95 + k % 2 * 22) * g;
      anillo.push((x + Math.cos(a2) * r2).toFixed(1) + ' ' + (y + Math.sin(a2) * r2).toFixed(1));
    }
    var d = rayas.join(' ') + ' M ' + anillo.join(' L ');
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible',
        pointerEvents: 'none',
        opacity: op
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: d,
      fill: "none",
      stroke: C.INK,
      strokeWidth: 11,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      opacity: 0.55
    }), /*#__PURE__*/React.createElement("path", {
      d: d,
      fill: "none",
      stroke: "#ffffff",
      strokeWidth: 5,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: x,
      cy: y,
      r: 20 * g,
      fill: "#ffffff",
      stroke: C.INK,
      strokeWidth: 6
    }));
  }
  // una mira sobre el blanco
  function Mira(props) {
    var e = A.junta(M.pop(props.T, props.cuando, 0.4), A.sale(props.T, props.hasta));
    if (e.opacity < 0.01 || !props.c) return null;
    var x = props.c[0],
      y = props.c[1],
      r = 62 * (1.12 - 0.12 * Math.sin(props.T * 5)),
      s = e.scale;
    return /*#__PURE__*/React.createElement("g", {
      opacity: e.opacity,
      transform: 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + s.toFixed(3) + ')'
    }, /*#__PURE__*/React.createElement("circle", {
      cx: 0,
      cy: 0,
      r: r,
      fill: "none",
      stroke: C.INK,
      strokeWidth: 14
    }), /*#__PURE__*/React.createElement("circle", {
      cx: 0,
      cy: 0,
      r: r,
      fill: "none",
      stroke: C.YEL,
      strokeWidth: 7
    }), [[0, -1], [0, 1], [-1, 0], [1, 0]].map(function (q, i) {
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("path", {
        d: 'M ' + q[0] * (r - 26) + ' ' + q[1] * (r - 26) + ' L ' + q[0] * (r + 26) + ' ' + q[1] * (r + 26),
        stroke: C.INK,
        strokeWidth: 14,
        strokeLinecap: "round"
      }), /*#__PURE__*/React.createElement("path", {
        d: 'M ' + q[0] * (r - 26) + ' ' + q[1] * (r - 26) + ' L ' + q[0] * (r + 26) + ' ' + q[1] * (r + 26),
        stroke: C.YEL,
        strokeWidth: 6,
        strokeLinecap: "round"
      }));
    }));
  }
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
  // las tres pastillas de la coordinacion
  function Pasos(props) {
    var T = props.T,
      out = A.sale(T, props.hasta);
    return /*#__PURE__*/React.createElement("svg", {
      width: 1080,
      height: 1920,
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        overflow: 'visible',
        pointerEvents: 'none'
      }
    }, props.items.map(function (it, i) {
      var e = A.junta(M.pop(T, it.cuando, 0.4), out),
        x = 200 + i * 340,
        dy = M.life(T, 3, 4, i);
      if (e.opacity < 0.01) return null;
      return /*#__PURE__*/React.createElement("g", {
        key: i,
        opacity: e.opacity,
        transform: 'translate(' + x + ' ' + (props.y + dy).toFixed(1) + ') scale(' + e.scale.toFixed(3) + ')'
      }, /*#__PURE__*/React.createElement(ZB.Pastilla, {
        x: 0,
        y: 0,
        text: i + 1 + '. ' + it.text,
        px: 44,
        fondo: it.on ? C.YEL : C.INK,
        color: it.on ? C.INK : '#ffffff'
      }));
    }));
  }
  function definicion(variante) {
    var lineas = variante === 'b' ? [{
      text: 'GANÓ HUIR:'
    }, {
      text: 'ESCAPARON DEL SÚPER',
      color: 'GRN'
    }, {
      text: 'Y LLEGARON AL GIMNASIO'
    }] : [{
      text: 'GANÓ ABRIR:'
    }, {
      text: 'HABÍA COMIDA... Y UNA HORDA',
      color: 'RED'
    }, {
      text: 'HUYERON AL GIMNASIO',
      color: 'GRN'
    }];
    return {
      id: variante === 'b' ? 'zombis-3b' : 'zombis-3',
      voz: 'zombis-3',
      titulo: 'Apocalipsis fit · Cap. 3: Apunta (agilidad y coordinación)' + (variante === 'b' ? ' · final B' : ''),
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
        zombis: 'rojo',
        gimnasio: 'amarillo',
        agilidad: 'amarillo',
        'dirección': 'amarillo',
        equilibrio: 'verde',
        saltos: 'verde',
        fuerza: 'verde',
        mitad: 'amarillo',
        esguinces: 'rojo',
        tobillo: 'rojo',
        'cámara': 'rojo',
        'coordinación': 'amarillo',
        apunta: 'amarillo',
        respira: 'amarillo',
        dispara: 'amarillo',
        muro: 'amarillo',
        manos: 'verde',
        laterales: 'verde',
        pie: 'verde',
        pelota: 'verde',
        'mordió': 'rojo',
        cien: 'amarillo',
        likes: 'amarillo',
        temporada: 'verde'
      },
      camara: CAMARA,
      libre: [[[0, 0], [0, 0.45]]],
      golpes: [[1, 0.68], [4, 0.9], [6, 0.92], [9, 0.1]],
      zona: function (T, b) {
        if (b.entre(T, [3, 0.2], [4, 0.0])) return [70, 680, 1010, 1420];
        if (b.entre(T, [4, 0.1], [5, 1.0])) return [90, 520, 990, 1440];
        if (b.entre(T, [8, 0.0], [9, 0.0])) return [70, 720, 1010, 1420];
        if (T > b.f(10, 0.35)) return [70, 700, 1010, 1420];
        return [70, 560, 1010, 1420];
      },
      vista: vista,
      lienzo: function (T, b, pr, info) {
        var r = [];
        // la luz que falla
        r.push(/*#__PURE__*/React.createElement(ZB.Parpadeo, {
          key: "pa",
          T: T,
          base: 0.08
        }));
        // el zigzag en el piso
        if (b.entre(T, [2, 0.02], [3, 0.4])) {
          var pts = CT.pts.filter(function (q, i) {
            return i % 3 === 0;
          }).map(function (q) {
            return pr([q[0], 0.02, q[1]]);
          });
          var op = 1 - b.k(T, [3, 0.1], [3, 0.4]);
          r.push(/*#__PURE__*/React.createElement("g", {
            key: "zz",
            opacity: op
          }, /*#__PURE__*/React.createElement(B.Puntos, {
            pts: pts,
            color: C.YEL,
            sw: 14,
            p: b.k(T, [2, 0.04], [2, 0.4], Easing.easeInOutSine)
          })));
        }
        // los embistes: lineas de velocidad y su whoosh
        [[Z1, CT], [Z3, CT], [Z1, CP], [Z3, CP], [Z2, CP]].forEach(function (q, i) {
          var t0 = tPasa(b, q[1] === CT ? VT : VP, q[1].cerca(q[0]));
          if (T > t0 - 0.1 && T < t0 + 0.5) {
            A.sonido('whoosh', t0 - 0.1);
            r.push(/*#__PURE__*/React.createElement(V.Lineas, {
              key: 'em' + i,
              T: T,
              c: pr([q[0][0], 1.3, q[0][1]]),
              dir: [1, 0],
              v: campana(T, t0 - 0.1, t0 + 0.5),
              largo: 120
            }));
          }
        });
        // la barra que suelta el zombi
        var tb = b.f(1, 0.7);
        if (b.entre(T, [1, 0.6], [2, 0.3])) {
          if (T > tb) A.sonido('golpe', tb);
          r.push(/*#__PURE__*/React.createElement(V.Polvo, {
            key: "pb",
            T: T,
            c: pr([BANCO[0] + 0.2, 0.2, BANCO[1] + 0.75]),
            cuando: tb,
            n: 18,
            fuerza: 420,
            dura: 1.0,
            color: C.GRY
          }));
        }
        // la mira de Tor y la linea de tiro
        if (b.entre(T, [6, 0.3], [6, 0.88]) && info.tiro && info.blanco) {
          var a = pr(info.tiro),
            c = pr(info.blanco);
          var k = b.k(T, [6, 0.3], [6, 0.45]);
          r.push(/*#__PURE__*/React.createElement("path", {
            key: "lt",
            d: 'M ' + a[0] + ' ' + a[1] + ' L ' + lerp(a[0], c[0], k) + ' ' + lerp(a[1], c[1], k),
            stroke: C.YEL,
            strokeWidth: 8,
            strokeDasharray: "4 22",
            strokeLinecap: "round"
          }));
        }
        if (info.blanco) r.push(/*#__PURE__*/React.createElement(Mira, {
          key: "mi",
          T: T,
          cuando: b.f(6, 0.36),
          hasta: b.f(6, 0.9),
          c: pr(info.blanco)
        }));
        // el disparo de Tor y el zombi que se deshace
        var hit = b.f(6, 0.92);
        if (b.entre(T, [6, 0.84], [7, 0.6])) {
          A.sonido('whoosh', b.f(6, 0.86));
          if (T > hit) A.sonido('golpe', hit);
          if (info.blanco) r.push(/*#__PURE__*/React.createElement(ZB.Deshace, {
            key: "d2",
            T: T,
            cuando: hit + 0.02,
            c: pr([info.blanco[0], 1.1, info.blanco[2]])
          }));
        }
        // los saltos del muro
        [b.f(7, 0.36), b.f(7, 0.52)].forEach(function (t0) {
          if (T > t0) A.sonido('whoosh', t0);
        });
        // la pelota: la atrapa
        if (T > b.f(8, 0.86)) A.sonido('pop', b.f(8, 0.86));
        // la mordida
        var tm = b.f(9, 0.1);
        if (b.entre(T, [9, 0.0], [10, 0.4])) {
          if (T > tm) A.sonido('golpe', tm);
        }
        return /*#__PURE__*/React.createElement("g", null, r);
      },
      encima: function (T, b, pr, info) {
        var r = [];
        r.push(/*#__PURE__*/React.createElement(ZB.Anterior, {
          key: "an",
          T: T,
          cuando: b.f(0, 0) - 0.6,
          hasta: b.f(0, 0.5),
          lineas: lineas,
          y: 280
        }));
        r.push(/*#__PURE__*/React.createElement(ZB.Titulo, {
          key: "ti",
          T: T,
          cuando: b.f(0, 0.86),
          hasta: b.f(1, 0.36),
          cap: "CAP\xCDTULO 3 \xB7 APUNTA",
          y: 300
        }));
        // la barra al piso
        var pb = pr([BANCO[0] + 0.2, 0.9, BANCO[1] + 0.75]);
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "cl",
          T: T,
          cuando: b.f(1, 0.7),
          hasta: b.f(2, 0.05),
          text: "\xA1CLANG!",
          color: "amarillo",
          x: pb[0],
          y: pb[1] - 60,
          px: 90
        }));
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "ag",
          T: T,
          cuando: b.f(2, 0.24),
          hasta: b.f(2, 0.62),
          text: "AGILIDAD",
          color: "amarillo",
          y: 520,
          px: 130
        }));
        // el tobillo de Passa
        var pt = pr('tobilloD', 1);
        r.push(/*#__PURE__*/React.createElement(A.Mal, {
          key: "m1",
          T: T,
          cuando: b.f(3, 0.1),
          hasta: b.f(3, 0.5),
          x: pt[0] + 40,
          y: pt[1] - 90,
          s: 0.42
        }));
        r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
          key: "es",
          T: T,
          cuando: b.f(3, 0.22),
          hasta: b.f(4, 0.02),
          w: 900,
          etiqueta: "EQUILIBRIO + SALTOS + FUERZA",
          autor: "H\xFCbscher y col., 2010",
          detalle: "\u221250 % de esguinces de tobillo (7 ensayos)"
        }));
        // la camara rota
        var tg = b.f(4, 0.9);
        if (b.entre(T, [4, 0.6], [6, 0.5])) {
          if (T > tg) {
            A.sonido('golpe', tg);
            A.sonido('error', tg + 0.05);
          }
          r.push(/*#__PURE__*/React.createElement(Grieta, {
            key: "gr",
            T: T,
            cuando: tg,
            hasta: b.f(6, 0.05),
            c: GRIETA
          }));
        }
        // coordinacion: apunta, respira, dispara
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "co",
          T: T,
          cuando: b.f(6, 0.02),
          hasta: b.f(6, 0.38),
          text: "COORDINACI\xD3N",
          color: "amarillo",
          y: 520,
          px: 104
        }));
        r.push(/*#__PURE__*/React.createElement(Pasos, {
          key: "pa",
          T: T,
          hasta: b.f(7, 0.1),
          y: 560,
          items: [{
            text: 'APUNTA',
            cuando: b.f(6, 0.44),
            on: b.entre(T, [6, 0.44], [6, 0.6])
          }, {
            text: 'RESPIRA',
            cuando: b.f(6, 0.6),
            on: b.entre(T, [6, 0.6], [6, 0.8])
          }, {
            text: 'DISPARA',
            cuando: b.f(6, 0.8),
            on: T > b.f(6, 0.8)
          }]
        }));
        if (info && info.blanco) {
          var pz = pr([info.blanco[0], 1.95, info.blanco[2]]);
          r.push(/*#__PURE__*/React.createElement(PS.Grande, {
            key: "zas",
            T: T,
            cuando: b.f(6, 0.92),
            hasta: b.f(7, 0.2),
            text: "\xA1ZAS!",
            color: "amarillo",
            x: pz[0],
            y: pz[1],
            px: 110
          }));
        }
        // como entrenarlo
        r.push(/*#__PURE__*/React.createElement(Lista, {
          key: "en",
          T: T,
          cuando: b.f(8, 0.04),
          hasta: b.f(9, 0.02),
          titulo: "ENTR\xC9NALO",
          fondo: C.INK,
          colorTitulo: "#ffffff",
          items: [{
            text: 'SALTOS LATERALES',
            cuando: b.f(8, 0.2)
          }, {
            text: 'EQUILIBRIO EN UN PIE',
            cuando: b.f(8, 0.42)
          }, {
            text: 'LANZAR Y ATRAPAR',
            cuando: b.f(8, 0.66)
          }]
        }));
        if (b.entre(T, [8, 0.1], [9, 0.0])) [0.2, 0.42, 0.66].forEach(function (x) {
          A.sonido('tin', b.f(8, x));
        });
        // la mordida
        var ph = pr('cuello', 1) || pr('cabeza', 1);
        r.push(/*#__PURE__*/React.createElement(PS.Grande, {
          key: "nam",
          T: T,
          cuando: b.f(9, 0.1),
          hasta: b.f(9, 0.7),
          text: "\xA1\xD1AM!",
          color: "rojo",
          x: Math.min(860, ph[0] + 150) + M.vibra(T, 30, 4),
          y: ph[1] - 120,
          px: 110
        }));
        // decide el publico
        r.push(/*#__PURE__*/React.createElement(ZB.Decide, {
          key: "dc",
          T: T,
          cuando: b.f(10, 0.36),
          meta: "100",
          si: {
            label: 'MÁS DE 100',
            text: 'TEMPORADA 2: LO SALVAMOS'
          },
          no: {
            label: 'MENOS DE 100',
            text: 'PASSA SE VUELVE ZOMBI'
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
        pregunta: '¿SALVAMOS AL PASSA?',
        habla: 'passa',
        vo: 'Compártelo, que me estoy volviendo zombi.'
      },
      colabora: {
        titulo: ['PASSA', 'TRAINER'],
        arroba: '@passa_trainer',
        redes: ['instagram', 'tiktok']
      },
      cierreVo: 'Síguenos para la temporada dos.'
    };
  }
  PS.video(definicion('a'));
  PS.video(definicion('b'));
})(window);
