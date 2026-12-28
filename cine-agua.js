/* GENERADO por compilar.js desde cine-agua.jsx — no editar a mano. */
/* ============================================================
   CINE-AGUA — el buceo (se suma a CINET.ropa, window.CINE y CINE.G). Va despues de cine-aire.js.
     ropa: { scuba: color (el chaleco inflable), tanque: color, regu: true (el regulador en la boca) } con buceo, neo y aletas de cine-mando
     poses: C.flota(t, { p, rumbo, cab, brazos }) horizontal, quieto a media agua · C.buda(t, { p, rumbo }) flotando con las piernas cruzadas
            C.hincado(t, { p, rumbo }) de rodillas en el fondo con aletas · C.pasoGigante(t, { p, rumbo, k }) la entrada desde el bote
     cosas: G.piscinaHonda(ob) · G.arrecife(ob, id, L, alto) · G.cardumen(ob, id, u, o) · G.tortuga(ob, id, M, u) · G.tiburon(ob, id, M, u, o)
            G.boya · G.boteBuceo · G.equipoBuceo · G.globoPres · G.carne
     burbujas: C.exhala(e, u, F, o) el aire que sale del regulador · C.burbujea(e, u, p, o) · C.plancton(e, u, c)
     luces: LUZ.piscina, LUZ.arrecife, LUZ.azulHondo, LUZ.lago (con causticas y rayos: ver cine-luz.jsx)
   Sin marcas ni escudos de ninguna agencia.
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
    ve = K.vec,
    clamp = C.clamp,
    lerp = C.lerp,
    suave = C.suave,
    azar = C.azar,
    LUZ = C.LUZ,
    G = C.G,
    P = C.pieza,
    q0 = K.prim,
    H = K.taller,
    G2R = C.G2R,
    PI2 = Math.PI * 2;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    mez = ve.mez,
    norma = ve.norma,
    cruz = ve.cruz,
    caja = P.caja,
    cil = P.cil,
    bola = P.bola,
    torno = P.torno,
    blando = P.blando,
    pon = P.pon,
    U = [0, 1, 0],
    L0 = {
      linea: 0,
      sombra: false
    },
    DOS = [['L', 1], ['R', -1]];
  var cono = q0.cono,
    elip = q0.elip,
    cajaR = q0.cajaR,
    toro = q0.toro,
    dos = H.dos,
    campo = K.campo,
    TI = 0x17130F,
    NE = 0x24262B,
    AM = 0xFFC800,
    col = C.colorL;

  /* ---------------- la ropa: el chaleco, el tanque y el regulador ---------------- */
  var CAM = null;
  function sobre(x, y, z) {
    if (!CAM) CAM = H.camiseta();
    return campo(CAM, x, y, z);
  }
  function tor(f, k) {
    return [{
      h: 'torax',
      k: k || 0.008,
      caja: [-0.26, 0.98, -0.26, 0.26, 1.52, 0.28],
      f: f
    }];
  }
  function chalP() {
    return tor(function (x, y, z) {
      var a = Math.abs(x),
        cue = 0.058 + 0.10 * Math.max(0, 1.36 - y) * 0.2 + 0.25 * Math.max(0, y - 1.34);
      return Math.max(sobre(x, y, z) - 0.030 - 0.012 * clamp((1.34 - y) / 0.2, 0, 1), z > 0 ? cue - a : -1, a - 0.205, y - 1.455 + 0.5 * Math.max(0, a - 0.12), 1.055 - y);
    }).concat(dos([cajaR([0.112, 1.120, 0.176], [0.046, 0.044, 0.018], 0.014, 'torax', 0.006)]));
  }
  function chalCintaP() {
    return tor(function (x, y, z) {
      return Math.max(sobre(x, y, z) - 0.036, Math.min(Math.abs(y - 1.235) - 0.013, Math.abs(y - 1.075) - 0.018), Math.abs(x) - 0.21);
    }, 0.004).concat([cajaR([0, 1.235, 0.190], [0.026, 0.019, 0.009], 0.005, 'torax', 0.003), cajaR([0, 1.075, 0.180], [0.034, 0.024, 0.010], 0.006, 'torax', 0.003)]);
  }
  var ZT = -0.268;
  function tanqueP() {
    return [cono([0, 0.965, ZT], [0, 1.385, ZT], 0.086, 0.086, 'torax', 0.003), elip([0, 1.392, ZT], [0.086, 0.062, 0.086], 'torax', 0.012)];
  }
  function valvulaP() {
    return [cono([0, 1.43, ZT], [0, 1.492, ZT], 0.022, 0.020, 'torax', 0.004), cono([-0.050, 1.476, ZT], [0.062, 1.476, ZT], 0.017, 0.017, 'torax', 0.004), cono([0, 1.478, ZT], [0, 1.478, ZT + 0.058], 0.026, 0.028, 'torax', 0.004), cono([0, 0.935, ZT], [0, 0.985, ZT], 0.090, 0.090, 'torax', 0.003)];
  }
  function cintaTanqueP() {
    return [toro([0, 1.290, ZT], 0.088, 0.010, [0, 1, 0], 'torax', 0.004), toro([0, 1.120, ZT], 0.088, 0.010, [0, 1, 0], 'torax', 0.004), cajaR([0, 1.20, -0.178], [0.075, 0.16, 0.012], 0.010, 'torax', 0.006)];
  }
  function mangaP(L, r) {
    var R = [],
      i;
    for (i = 0; i < L.length - 1; i++) R.push(cono(L[i].slice(0, 3), L[i + 1].slice(0, 3), r, r, L[i][3] || 'torax', 0.004));
    return R;
  }
  // la manguera del regulador: sale del tanque, pasa sobre el hombro derecho y llega a la boca
  var M1 = [[-0.02, 1.480, ZT + 0.05], [-0.085, 1.500, -0.165], [-0.140, 1.500, -0.080], [-0.168, 1.500, 0.010], [-0.160, 1.530, 0.085, 'cuello'], [-0.115, 1.572, 0.138, 'cabeza'], [-0.045, 1.592, 0.150, 'cabeza'], [0, 1.592, 0.148, 'cabeza']];
  function reguP() {
    return [cono([0, 1.592, 0.130], [0, 1.592, 0.168], 0.034, 0.036, 'cabeza', 0.004), cono([-0.028, 1.572, 0.140], [0.028, 1.572, 0.140], 0.016, 0.016, 'cabeza', 0.008), elip([0, 1.594, 0.112], [0.030, 0.014, 0.022], 'cabeza', 0.004)];
  }
  function reguTapaP() {
    return [cono([0, 1.592, 0.166], [0, 1.592, 0.174], 0.025, 0.023, 'cabeza', 0.002)];
  }
  // el segundo regulador (amarillo) y el inflador, colgando adelante
  var M2 = [[-0.03, 1.470, ZT + 0.05], [-0.150, 1.400, -0.180], [-0.215, 1.260, -0.075], [-0.215, 1.150, 0.060], [-0.150, 1.120, 0.175], [-0.095, 1.170, 0.205]],
    M3 = [[0.03, 1.480, ZT + 0.05], [0.085, 1.490, -0.150], [0.118, 1.478, -0.010], [0.118, 1.400, 0.140], [0.110, 1.300, 0.192], [0.104, 1.240, 0.200]];
  function pulpoP() {
    return [cono([-0.090, 1.190, 0.192], [-0.090, 1.190, 0.224], 0.031, 0.033, 'torax', 0.004)];
  }
  function infladorP() {
    return [cono([0.104, 1.255, 0.198], [0.100, 1.180, 0.200], 0.016, 0.014, 'torax', 0.004)];
  }
  K.ropa.push(function (o, c, p) {
    if (o.scuba) {
      p(chalP(), o.scuba, 2, 0.0068, {
        sufijo: 'scu'
      });
      p(chalCintaP(), TI, 0, 0.0040, {
        sufijo: 'scuc'
      });
    }
    if (o.tanque) {
      p(tanqueP(), o.tanque, 12, 0.0066, {
        sufijo: 'tan'
      });
      p(valvulaP(), 0xB9BEC4, 3, 0.0046, {
        sufijo: 'tanv'
      });
      p(cintaTanqueP(), TI, 0, 0.0050, {
        sufijo: 'tanc'
      });
      if (!o.lejos) {
        p(mangaP(M2, 0.0072), AM, 0, 0.0038, {
          sufijo: 'tanm'
        });
        p(pulpoP(), AM, 12, 0.0036, {
          sufijo: 'tanp'
        });
        p(mangaP(M3, 0.0105), TI, 0, 0.0040, {
          sufijo: 'tani'
        });
        p(infladorP(), 0xE03A2F, 0, 0.0036, {
          sufijo: 'tanb'
        });
      }
    }
    if (o.regu) {
      p(mangaP(M1, 0.0078), TI, 0, 0.0038, {
        sufijo: 'reg'
      });
      p(reguP(), NE, 0, 0.0036, {
        sufijo: 'regb'
      });
      p(reguTapaP(), c.regu || AM, 12, 0.0030, {
        sufijo: 'regt'
      });
    }
  });

  /* ---------------- las poses ---------------- */
  // horizontal y quieto: rodillas dobladas, aletas atras, manos juntas adelante; brazos: 'juntos' | 'abre' | 'ok' (la derecha hace la seña)
  C.flota = function (t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      cab: 0,
      rola: 0,
      brazos: 'juntos',
      fase: 0,
      resp: 1,
      patea: 0.5,
      gira: 0
    }, o || {});
    var f = o.fase,
      a = o.rumbo * G2R,
      A = [Math.sin(a), 0, Math.cos(a)],
      R = norma(cruz(U, A)),
      c = (o.cab + 1.6 * Math.sin(t * 1.5 + f)) * G2R,
      Y = C.giraV(A, R, c),
      Z = C.giraV([0, -1, 0], R, c);
    Z = C.giraV(Z, Y, (o.rola + 2.4 * Math.sin(t * 0.9 + f * 2)) * G2R);
    var X = norma(cruz(Y, Z)),
      oo = add(o.p, [0, 0.035 * o.resp * Math.sin(t * 1.5 + f), 0]);
    var loc = function (x, y, z) {
        return add(oo, add(add(mul(X, x), mul(Y, y)), mul(Z, z)));
      },
      dd = function (x, y, z) {
        return norma(add(add(mul(X, x), mul(Y, y)), mul(Z, z)));
      },
      q = {
        o: oo,
        ejes: {
          X: X,
          Y: Y,
          Z: Z
        },
        pelvis: [0, 0, 0],
        abdomen: [-7, 0, 0],
        torax: [-7 - 1.5 * Math.sin(t * 1.5 + f), 0, 0],
        cuello: [-24, 0, 0],
        cabeza: [-30, o.gira, 0],
        hombroL: 8,
        hombroR: 8,
        choca: false
      };
    DOS.forEach(function (n) {
      var s = n[1],
        w = Math.sin(t * 2.6 + f + (s > 0 ? 0 : 2.1)) * o.patea;
      q['pie' + n[0]] = {
        p: loc(s * (0.165 + 0.02 * w), -0.47 + 0.05 * w, -0.33 + 0.03 * w),
        cab: 84 - 14 * w,
        gira: s * 10,
        punta: -10 - 10 * w,
        polo: dd(s * 0.30, -0.25, 1)
      };
      if (o.brazos === 'juntos') C.lleva(q, n[0], loc(s * 0.052, 0.40, 0.335 + (s > 0 ? 0.03 : 0)), 1, {
        polo: dd(s, -0.35, 0.5),
        dedos: dd(-s * 0.92, 0.35, 0.05),
        pulgar: dd(0.02 * s, 0.9, -0.35)
      });else C.lleva(q, n[0], loc(s * 0.47, 0.42 + 0.03 * w, 0.20), 1, {
        polo: dd(s, -0.7, 0.1),
        dedos: dd(s * 0.35, 1, 0.1),
        pulgar: dd(-s, 0.2, 0.1)
      });
    });
    q.loc = loc;
    q.dir = dd;
    return q;
  };
  // flotando con las piernas cruzadas: la prueba de flotabilidad
  C.buda = function (t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      fase: 0
    }, o || {});
    var y = 0.045 * Math.sin(t * 1.5 + o.fase),
      s0 = C.sitio(add(o.p, [0, y, 0]), o.rumbo + 4 * Math.sin(t * 0.6)),
      q = {
        o: s0.w(0, 0, 0),
        rumbo: o.rumbo + 4 * Math.sin(t * 0.6),
        pelvis: [-8, 0, 0],
        abdomen: [6, 0, 0],
        torax: [4, 0, 0],
        cuello: [2, 0, 0],
        cabeza: [2, 0, 2 * Math.sin(t)],
        choca: false
      };
    q.pieL = {
      p: s0.w(-0.150, -0.185, 0.335),
      cab: 18,
      gira: -70,
      ladea: 20,
      polo: s0.d(1, 0.18, 0.55)
    };
    q.pieR = {
      p: s0.w(0.150, -0.255, 0.400),
      cab: 18,
      gira: 70,
      ladea: -20,
      polo: s0.d(-1, 0.18, 0.55)
    };
    DOS.forEach(function (n) {
      var s = n[1];
      C.lleva(q, n[0], s0.w(s * 0.335, 0.02 + 0.01 * Math.sin(t * 1.5), 0.330), 1, {
        polo: s0.d(s, -0.4, -0.5),
        dedos: s0.d(s * 0.25, -0.12, 1),
        pulgar: s0.d(s * 0.7, 0.7, 0)
      });
    });
    return q;
  };
  C.hincado = function (t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      fase: 0
    }, o || {});
    var s = C.sitio(o.p, o.rumbo),
      w = Math.sin(t * 1.4 + o.fase),
      q = {
        o: s.w(0, 0.560 + 0.010 * w, -0.04),
        rumbo: o.rumbo,
        pelvis: [5, 0, 0],
        abdomen: [3, 0, 0],
        torax: [3 - w, 0, 0],
        cuello: [0, 0, 0],
        cabeza: [0, 0, 0],
        choca: false
      };
    DOS.forEach(function (n) {
      var l = n[1];
      q['pie' + n[0]] = {
        p: s.w(l * 0.155, 0.115, -0.455),
        cab: 78,
        gira: l * 8,
        punta: -14,
        polo: s.d(l * 0.22, -0.35, 1)
      };
      q['brazo' + n[0]] = {
        flex: 14 + 3 * w,
        abre: 20,
        codo: 34
      };
    });
    q.s = s;
    return q;
  };
  // el paso de gigante: k 0 parado en el borde .. 1 en el aire; una mano en el regulador, la otra en el cinturon
  C.pasoGigante = function (t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      k: 0
    }, o || {});
    var s = C.sitio(o.p, o.rumbo),
      k = o.k,
      q = C.parado(t, {
        p: o.p,
        rumbo: o.rumbo,
        ancho: 0.12,
        suelo: function () {
          return o.p[1];
        }
      });
    q.o = s.w(0, 0.900, 0.05 * k);
    q.pelvis = [-4 * k, 0, 0];
    q.torax[0] -= 2;
    q.cabeza[0] -= 2;
    q.choca = false;
    q.pieL = {
      p: s.w(0.12, lerp(0.10, 0.21, k), lerp(0.02, 0.56, k)),
      cab: lerp(0, 14, k),
      polo: s.d(0.15, 0.3, 1)
    };
    q.pieR = {
      p: s.w(-0.12, lerp(0.10, 0.17, k), lerp(0.0, -0.42, k)),
      cab: lerp(0, 44, k),
      polo: s.d(-0.12, 0.2, 1)
    };
    var F = C.esqueleto(q),
      T = F.torax;
    C.lleva(q, 'R', C.pegado(F, 'cabeza', [-0.045, 1.625, 0.205]), 1, {
      polo: norma(add(mul(T.X, -0.9), mul(T.Y, -0.8))),
      dedos: norma(add(mul(T.X, 0.45), mul(T.Y, 0.85))),
      pulgar: norma(add(mul(T.X, 0.85), mul(T.Y, -0.45)))
    });
    C.lleva(q, 'L', C.pegado(F, 'torax', [0.060, 1.110, 0.235]), 1, {
      polo: norma(add(mul(T.X, 1), mul(T.Y, -0.2))),
      dedos: norma(add(mul(T.X, -1), mul(T.Y, 0.15))),
      pulgar: T.Y
    });
    return q;
  };

  /* ---------------- burbujas y plancton ---------------- */
  function burb(e, x, y, z, r, a) {
    e(x, y, z, r * 1.12, 0, 1, 4, 0, 0.92, 0.99, 1, Math.min(1, a * 1.15));
  }
  // cada tanto suelta el aire: una nube que sube, crece y se abre
  C.exhala = function (e, u, F, o) {
    o = Object.assign({
      per: 3.2,
      fase: 0,
      n: 46,
      largo: 1.35,
      sube: 1.15,
      tope: 0
    }, o || {});
    var c = F.cabeza,
      i,
      boca = C.pegado(F, 'cabeza', [0, 1.572, 0.165]);
    for (i = 0; i < o.n * 2; i++) {
      var g = i >= o.n ? 1 : 0,
        j = i % o.n,
        s = j * 3.7 + g * 91,
        u0 = (Math.floor((u + o.fase) / o.per) - g) * o.per - o.fase + o.largo * azar(s),
        te = u - u0;
      if (te < 0 || te > 3.4) continue;
      var l = j % 2 ? 1 : -1,
        ab = 0.05 + 0.20 * (1 - Math.exp(-te * 1.3)),
        y = o.sube * te + 0.10 * te * te * 0.4,
        r = (0.006 + 0.019 * Math.pow(azar(s + 1), 2)) * (1 + 0.55 * te);
      var x = boca[0] + c.X[0] * l * ab * (0.5 + azar(s + 2)) + 0.045 * Math.sin(te * 6 + s),
        z = boca[2] + c.X[2] * l * ab * (0.5 + azar(s + 2)) + 0.12 * (azar(s + 3) - 0.5) * (1 + te) - c.Z[2] * 0.10 * te;
      if (boca[1] + y > o.tope) continue;
      burb(e, x, boca[1] + y, z, r, 0.80 * clamp(te * 6, 0, 1) * (1 - te / 3.4));
    }
  };
  // una columna o una nube continua de burbujas alrededor de p
  C.burbujea = function (e, u, p, o) {
    o = Object.assign({
      n: 60,
      r: 0.4,
      v: 1.2,
      alto: 1.6,
      tam: 1,
      k: 1,
      sem: 0,
      tope: 1e3
    }, o || {});
    for (var i = 0; i < o.n; i++) {
      var s = i * 2.9 + o.sem,
        vi = o.v * (0.6 + 0.8 * azar(s)),
        T = o.alto / vi,
        te = (u / T + azar(s + 1)) % 1,
        a = azar(s + 2) * PI2,
        d = o.r * Math.sqrt(azar(s + 3)),
        y = p[1] + te * o.alto;
      if (y > o.tope) continue;
      burb(e, p[0] + Math.cos(a) * d + 0.04 * Math.sin(u * 5 + s), y, p[2] + Math.sin(a) * d, (0.005 + 0.020 * Math.pow(azar(s + 4), 2.4)) * o.tam * (1 + 0.4 * te), 0.72 * o.k * Math.sin(Math.PI * clamp(te * 1.1, 0, 1)));
    }
  };
  // la entrada al agua: la nube que se abre y sube
  C.zambulle = function (e, p, te, o) {
    if (te < 0) return;
    o = Object.assign({
      n: 240,
      r: 0.75,
      baja: 1.9,
      sem: 3,
      vida: 2.4
    }, o || {});
    for (var i = 0; i < o.n; i++) {
      var s = i * 3.3 + o.sem,
        a = azar(s) * PI2,
        d = o.r * Math.pow(azar(s + 1), 0.7) * (0.35 + 0.8 * (1 - Math.exp(-te * 3))),
        h = o.baja * azar(s + 2) * (1 - Math.exp(-te * 5)),
        su = 0.9 * (0.4 + azar(s + 3)) * Math.max(0, te - 0.25),
        y = p[1] - h + su;
      if (y > p[1]) continue;
      burb(e, p[0] + Math.cos(a) * d + 0.05 * Math.sin(te * 7 + s), y, p[2] + Math.sin(a) * d, (0.008 + 0.045 * Math.pow(azar(s + 4), 2.2)) * (1 + 0.3 * te), 0.85 * clamp(1 - te / o.vida, 0, 1));
    }
  };
  C.plancton = function (e, u, c, o) {
    o = Object.assign({
      n: 150,
      r: 8,
      k: 0.32
    }, o || {});
    for (var i = 0; i < o.n; i++) {
      var x = ((azar(i * 1.1) + 0.006 * u) % 1 - 0.5) * o.r * 1.4;
      e(c[0] + x, c[1] + (azar(i * 2.3) - 0.5) * o.r + 0.12 * Math.sin(u * 0.8 + i), c[2] + (azar(i * 3.7) - 0.5) * o.r * 1.2, 0.0035 + 0.003 * azar(i), 0, 1, 1, 0, 0.80, 0.94, 0.96, o.k);
    }
  };

  /* ---------------- la piscina, vista por dentro: el fondo en y = -3, el agua en y = 0 ---------------- */
  G.piscinaHonda = function (ob, o) {
    o = Object.assign({
      w: 9,
      l: 18,
      h: 3
    }, o || {});
    var W = o.w / 2,
      L = o.l / 2,
      Hh = o.h;
    pon(ob, 'ph-caja', function () {
      var m = new C.Malla(),
        s = 0.30,
        i,
        j,
        c1 = 0x9FDCE6,
        c2 = 0x8CD0DE,
        nx = Math.round(o.w / s),
        nz = Math.round(o.l / s),
        ny = Math.round((Hh + 0.3) / s),
        cc = function (i, j, f) {
          return C.tonoL((i * 7 + j * 13) % 5 < 2 ? c1 : c2, f * (0.96 + 0.09 * azar(i * 3.3 + j * 7.7)));
        },
        g = 0.007,
        T = function (a, b, d, e, c, n) {
          C.cara4(m, a, b, d, e, c, 12, n);
        };
      C.cara4(m, [-W, -Hh - 0.004, -L], [-W, -Hh - 0.004, L], [W, -Hh - 0.004, L], [W, -Hh - 0.004, -L], col(0xE4F4F4), 0, U);
      for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) {
        var x = -W + i * s,
          z = -L + j * s,
          raya = Math.abs(Math.abs(x + s / 2) - 1.95) < s * 0.55 && Math.abs(z + s / 2) < L - 1.4 || Math.abs(Math.abs(z + s / 2) - (L - 1.55)) < s * 0.55 && Math.abs(Math.abs(x + s / 2) - 1.95) < s * 2.2;
        T([x + g, -Hh, z + g], [x + g, -Hh, z + s - g], [x + s - g, -Hh, z + s - g], [x + s - g, -Hh, z + g], raya ? C.tonoL(0x1E3E7E, 0.95 + 0.1 * azar(i + j)) : cc(i, j, 1), U);
      }
      [-1, 1].forEach(function (l) {
        var n = [-l, 0, 0];
        C.cara4(m, [l * (W + 0.004), -Hh, -L], [l * (W + 0.004), -Hh, L], [l * (W + 0.004), 0.3, L], [l * (W + 0.004), 0.3, -L], col(0xE4F4F4), 0, n);
        for (i = 0; i < nz; i++) for (j = 0; j < ny; j++) {
          var z = -L + i * s,
            y = -Hh + j * s;
          T([l * W, y + g, z + g], [l * W, y + g, z + s - g], [l * W, y + s - g, z + s - g], [l * W, y + s - g, z + g], j >= ny - 2 ? C.tonoL(0x2B5FA8, 0.92 + 0.16 * azar(i * 3 + j)) : cc(i, j + 9, 0.97), n);
        }
        n = [0, 0, -l];
        C.cara4(m, [-W, -Hh, l * (L + 0.004)], [W, -Hh, l * (L + 0.004)], [W, 0.3, l * (L + 0.004)], [-W, 0.3, l * (L + 0.004)], col(0xE4F4F4), 0, n);
        for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) {
          var x = -W + i * s,
            y2 = -Hh + j * s,
            cruzT = Math.abs(Math.abs(x + s / 2) - 1.95) < s * 0.55 && j > 2 && j < ny - 2;
          T([x + g, y2 + g, l * L], [x + s - g, y2 + g, l * L], [x + s - g, y2 + s - g, l * L], [x + g, y2 + s - g, l * L], j >= ny - 2 ? C.tonoL(0x2B5FA8, 0.92 + 0.16 * azar(i * 3 + j)) : cruzT ? col(0x1E3E7E) : cc(i, j + 21, 0.97), n);
        }
      });
      return m.geo();
    }, null, L0);
    pon(ob, 'ph-mas', function () {
      var Q = [],
        i,
        y;
      [-1, 1].forEach(function (l) {
        [-5.6, -1.4, 2.8, 6.8].forEach(function (z) {
          Q.push(cil(0.16, 0.16, 0.05, 0xE8EEF0, 3, [l * (W - 0.02), -1.15, z], [0, 0, 90], 28), cil(0.118, 0.118, 0.06, 0xFFF4D0, 7, [l * (W - 0.025), -1.15, z], [0, 0, 90], 28));
        });
      });
      [-0.24, 0.24].forEach(function (x) {
        Q.push(cil(0.022, 0.022, 2.1, 0xD8DEE2, 3, [x + 3.0, -0.75, -L + 0.14], null, 14));
      });
      for (i = 0; i < 4; i++) Q.push(caja(0.46, 0.03, 0.09, 0xD8DEE2, 3, [3.0, -0.35 - i * 0.38, -L + 0.16]));
      [-1.95, 1.95].forEach(function (x) {
        for (i = 0; i < 58; i++) Q.push(cil(0.062, 0.062, 0.22, i % 6 < 3 ? 0xE03A2F : 0xF4F1EA, 12, [x * 0, 0, 0].map(function (v, a) {
          return a === 0 ? x > 0 ? 0 : 3.9 : a === 1 ? -0.02 : -L + 0.6 + i * 0.29;
        }), [90, 0, 0], 10));
      });
      return C.juntar(Q);
    }, null, {
      linea: 0.0011,
      sombra: false
    });
  };

  /* ---------------- el arrecife ---------------- */
  var CO = {
    coral: [0xF0785A, 0xE8604C],
    rosa: [0xE87CA8, 0xD25A8E],
    lila: [0x9A6CC8, 0x7C50AE],
    sol: [0xF2B83A, 0xE09A24],
    teal: [0x3FB6A8, 0x2A9488],
    crema: [0xE2CFA2, 0xC9B07C],
    vino: [0xA83A4E, 0x8A2A3E],
    naran: [0xF29038, 0xDA7420]
  };
  // L: [[x, z, tipo, tamaño, color, semilla]]; tipos: cerebro, ramas, abanico, tubos, mesa, roca, anemona
  G.arrecife = function (ob, id, L, alto) {
    pon(ob, id, function () {
      var m = new C.Malla();
      L.forEach(function (q, k) {
        var x = q[0],
          z = q[1],
          y = (q[6] == null ? alto(x, z) : q[6]) - 0.04,
          s = q[3],
          c = CO[q[4]] || CO.crema,
          se = q[5] == null ? k * 7.3 : q[5],
          p = [x, y, z],
          i,
          j;
        if (q[2] === 'roca') C.bulto(m, [x, y + s * 0.25, z], s, se, function (n) {
          return C.tonoL(n[1] > 0.45 ? [0x8E9A6E, 0xA08A78, 0x7E8E7A][Math.floor(azar(se + n[0] * 2) * 3)] : 0x6E6C66, 0.82 + 0.3 * azar(se + n[0] * 9 + n[2] * 5));
        }, 0, {
          d: 4,
          ru: 0.45,
          esc: 1.7,
          ey: 0.72
        });
        if (q[2] === 'cerebro') {
          var A = [];
          for (j = 0; j <= 22; j++) for (i = 0; i <= 44; i++) {
            var a = i / 44 * PI2,
              b = j / 22 * 1.62,
              n = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)],
              w = Math.sin(6.5 * n[0] + 2.6 * Math.sin(5.2 * n[2] + se) + se) * Math.cos(5.8 * n[2] + 2.2 * Math.sin(4.6 * n[0] + se)),
              r = s * (1 + 0.045 * w);
            A.push(m.v([x + n[0] * r, y + n[1] * r * 0.72, z + n[2] * r], n, C.tonoL(w > 0 ? c[0] : c[1], 0.92 + 0.16 * n[1]), 0, w > 0 ? 1 : 0.62));
          }
          for (j = 0; j < 22; j++) for (i = 0; i < 44; i++) {
            var e = j * 45 + i;
            m.cuad(A[e], A[e + 1], A[e + 46], A[e + 45]);
          }
        }
        if (q[2] === 'ramas') (function rama(p0, d, l, r, niv, h) {
          var p1 = add(p0, mul(d, l)),
            pm = add(mez(p0, p1, 0.5), mul([azar(h) - 0.5, 0.15, azar(h + 1) - 0.5], l * 0.22));
          m.tubo([p0, pm, p1], function (u) {
            return r * (1 - 0.28 * u);
          }, C.tonoL(c[niv > 1 ? 0 : 1], 0.85 + 0.12 * niv), 0, 7);
          if (niv >= 3) {
            C.bulto(m, p1, r * 0.95, h, C.tonoL(0xFFF2DC, 1), 0, {
              d: 1,
              ru: 0
            });
            return;
          }
          var nn = niv ? 2 + (azar(h + 7) > 0.5 ? 1 : 0) : 6;
          for (var g = 0; g < nn; g++) {
            var an = g / nn * PI2 + h,
              ab = niv ? 0.62 : 0.85;
            rama(niv ? p1 : p0, norma([d[0] + Math.cos(an) * ab, d[1] + 0.25, d[2] + Math.sin(an) * ab]), l * (niv ? 0.72 : 0.95), r * 0.74, niv + 1, h * 1.7 + g * 3.1 + 1);
          }
        })(p, U, s * 0.34, s * 0.062, 0, se);
        if (q[2] === 'abanico') {
          var ry = se,
            dx = [Math.cos(ry), 0, Math.sin(ry)];
          (function v(p0, an, l, r, niv, h) {
            var d = add(mul(dx, Math.sin(an)), [0, Math.cos(an), 0]),
              p1 = add(p0, mul(d, l));
            m.tubo([p0, p1], function (u) {
              return r * (1 - 0.3 * u);
            }, C.tonoL(c[niv % 2], 0.9 + 0.05 * niv), 0, 5);
            if (niv > 4) return;
            var nn = niv ? 2 : 5;
            for (var g = 0; g < nn; g++) v(p1, an + ((g + 0.5) / nn - 0.5) * (niv ? 0.75 : 1.9) + (azar(h + g) - 0.5) * 0.25, l * (niv ? 0.78 : 0.9), r * 0.70, niv + 1, h * 1.3 + g * 5 + 1);
          })(p, 0, s * 0.24, s * 0.035, 0, se);
        }
        if (q[2] === 'tubos') for (i = 0; i < 6; i++) {
          var an2 = i / 6 * PI2 + se,
            h2 = s * (0.45 + 0.6 * azar(se + i)),
            bx = x + Math.cos(an2) * s * 0.17,
            bz = z + Math.sin(an2) * s * 0.17,
            tx = bx + Math.cos(an2) * h2 * 0.18,
            tz = bz + Math.sin(an2) * h2 * 0.18,
            r0 = s * (0.075 + 0.03 * azar(se + i * 3));
          m.tubo([[bx, y, bz], [mez([bx], [tx], 0.5)[0], y + h2 * 0.55, mez([bz], [tz], 0.5)[0]], [tx, y + h2, tz]], function (u) {
            return r0 * (0.82 + 0.35 * u);
          }, C.tonoL(c[0], 0.9 + 0.2 * azar(i)), 0, 12);
          C.cara4(m, [tx - r0 * 0.7, y + h2 + 0.004, tz - r0 * 0.7], [tx - r0 * 0.7, y + h2 + 0.004, tz + r0 * 0.7], [tx + r0 * 0.7, y + h2 + 0.004, tz + r0 * 0.7], [tx + r0 * 0.7, y + h2 + 0.004, tz - r0 * 0.7], col(0x3A2430), 0, U);
        }
        if (q[2] === 'mesa') {
          m.tubo([[x, y, z], [x, y + s * 0.42, z]], function (u) {
            return s * (0.13 + 0.10 * u);
          }, C.tonoL(c[1], 0.8), 0, 10);
          var B = [];
          for (j = 0; j <= 6; j++) for (i = 0; i <= 40; i++) {
            var a3 = i / 40 * PI2,
              rr = j / 6 * s * (0.88 + 0.13 * Math.sin(a3 * 5 + se) + 0.06 * Math.sin(a3 * 11)),
              yy = y + s * 0.44 + 0.05 * s * Math.sin(rr * 9 / s + a3 * 3) + 0.10 * s * Math.pow(j / 6, 2);
            B.push(m.v([x + Math.cos(a3) * rr, yy, z + Math.sin(a3) * rr], U, C.tonoL(j > 4 ? 0xF6E6C8 : c[0], 0.86 + 0.2 * azar(i * 3 + j)), 0, 1));
          }
          for (j = 0; j < 6; j++) for (i = 0; i < 40; i++) {
            var e3 = j * 41 + i;
            m.cuad(B[e3], B[e3 + 1], B[e3 + 42], B[e3 + 41]);
            m.cuad(B[e3 + 41], B[e3 + 42], B[e3 + 1], B[e3]);
          }
        }
        if (q[2] === 'anemona') {
          C.bulto(m, [x, y + s * 0.10, z], s * 0.42, se, C.tonoL(c[1], 0.9), 0, {
            d: 2,
            ru: 0.15,
            ey: 0.5
          });
          for (i = 0; i < 46; i++) {
            var a4 = azar(se + i) * PI2,
              r4 = s * 0.40 * Math.sqrt(azar(se + i * 3)),
              q4 = [x + Math.cos(a4) * r4, y + s * 0.26, z + Math.sin(a4) * r4],
              d4 = norma([Math.cos(a4) * r4 * 1.6 / s, 0.8, Math.sin(a4) * r4 * 1.6 / s]),
              h4 = s * (0.34 + 0.2 * azar(i));
            m.tubo([q4, add(q4, mul(d4, h4 * 0.5)), add(add(q4, mul(d4, h4)), [0.06 * s * Math.sin(i), 0, 0.06 * s * Math.cos(i * 2)])], function (u) {
              return s * 0.034 * (1 - 0.35 * u);
            }, C.tonoL(c[0], 0.95 + 0.1 * azar(i)), 0, 5);
          }
        }
      });
      return m.geo();
    }, null, {
      linea: 0.0010
    });
  };
  // un jardin entero: n corales sembrados fuera de evita(x, z)
  C.siembraCoral = function (n, sem, x0, x1, z0, z1, evita, k) {
    var T = ['cerebro', 'ramas', 'abanico', 'tubos', 'mesa', 'ramas', 'anemona', 'cerebro'],
      Q = ['coral', 'rosa', 'lila', 'sol', 'teal', 'crema', 'vino', 'naran'],
      R = [];
    for (var i = 0; R.length < n && i < n * 5; i++) {
      var s = sem + i * 1.37,
        x = lerp(x0, x1, azar(s)),
        z = lerp(z0, z1, azar(s + 11));
      if (evita && evita(x, z)) continue;
      var t = T[Math.floor(azar(s + 23) * 8)];
      R.push([x, z, t, (k || 1) * lerp(0.38, 1.0, Math.pow(azar(s + 31), 1.4)) * (t === 'ramas' || t === 'abanico' ? 1.25 : t === 'cerebro' ? 0.75 : 1), Q[Math.floor(azar(s + 41) * 8)], azar(s + 51) * 20]);
    }
    return R;
  };

  /* ---------------- los peces ---------------- */
  // el pez mira a +z y mide 1; c: [lomo, panza, franja]
  function pez(m, c, alto) {
    var n = 14,
      k = 14,
      i,
      j,
      A = [],
      per = function (u) {
        return Math.pow(Math.sin(Math.PI * Math.pow(clamp(u, 0, 1), 0.72)), 0.8) * (u > 0.82 ? 1 : 1);
      };
    for (i = 0; i <= n; i++) {
      var u = i / n,
        z = 0.42 - 0.74 * u,
        h = alto * 0.5 * Math.max(0.10 * u, per(u * 0.93 + 0.02)),
        w = 0.36 * h + 0.012;
      for (j = 0; j <= k; j++) {
        var a = j / k * PI2,
          nn = norma([Math.cos(a) / w, Math.sin(a) / h, 0]),
          fr = c[2] && (Math.abs(u - 0.30) < 0.055 || Math.abs(u - 0.62) < 0.055);
        A.push(m.v([Math.cos(a) * w, Math.sin(a) * h, z], nn, fr ? col(c[2]) : C.tonoL(Math.sin(a) > -0.15 ? c[0] : c[1], 1), 12, 1));
      }
    }
    for (i = 0; i < n; i++) for (j = 0; j < k; j++) {
      var e = i * (k + 1) + j;
      m.cuad(A[e], A[e + k + 1], A[e + k + 2], A[e + 1]);
    }
    var ale = function (P2, cc) {
      var N = [1, 0, 0];
      C.cara4(m, P2[0], P2[1], P2[2], P2[3], col(cc), 0, N);
      C.cara4(m, P2[3], P2[2], P2[1], P2[0], col(cc), 0, [-1, 0, 0]);
    };
    ale([[0, 0.02, -0.29], [0, alto * 0.42, -0.52], [0, 0, -0.44], [0, -0.02, -0.29]], c[1]);
    ale([[0, 0.02, -0.29], [0, 0, -0.44], [0, -alto * 0.42, -0.52], [0, -0.02, -0.29]], c[1]);
    ale([[0, alto * 0.40, 0.14], [0, alto * 0.72, -0.08], [0, alto * 0.50, -0.24], [0, alto * 0.22, -0.18]], c[0]);
    ale([[0, -alto * 0.40, 0.05], [0, -alto * 0.62, -0.12], [0, -alto * 0.42, -0.22], [0, -alto * 0.20, -0.16]], c[0]);
    [-1, 1].forEach(function (s) {
      C.bulto(m, [s * alto * 0.125, alto * 0.08, 0.29], 0.030, 1, col(TI), 12, {
        d: 1,
        ru: 0
      });
    });
  }
  var PZ = {
    payaso: [0xF27A24, 0xF08838, 0xFFFFFF, 0.46],
    cirujano: [0x2458C8, 0x1E48A8, null, 0.52],
    amarillo: [0xFFC800, 0xFFDC5A, null, 0.58],
    sargento: [0xBFD8E0, 0xE8F2F4, 0x24262B, 0.56],
    plata: [0x9FC0CE, 0xE6F0F4, null, 0.30],
    rosa: [0xE8708E, 0xF4B0B8, null, 0.40]
  };
  // o: { c: centro, n, r: [rx, ry, rz], tipo, tam, v: vueltas por segundo (o dir: que pasan de largo), sem }
  G.cardumen = function (ob, id, u, o) {
    o = Object.assign({
      c: [0, 0, 0],
      n: 22,
      r: [2.4, 0.7, 2.4],
      tipo: 'plata',
      tam: 0.20,
      v: 0.05,
      sem: 0,
      linea: 0.0009
    }, o || {});
    var t = PZ[o.tipo];
    for (var i = 0; i < o.n; i++) {
      var s = o.sem + i * 3.1,
        p,
        d;
      if (o.dir) {
        var l = o.r[2] * 2,
          zz = (azar(s) * l + u * (o.vel || 0.7) * (0.9 + 0.2 * azar(s + 5))) % l - l / 2,
          D = norma(o.dir),
          R = norma(cruz(U, D));
        p = add(o.c, add(add(mul(D, zz), mul(R, (azar(s + 1) - 0.5) * 2 * o.r[0])), [0, (azar(s + 2) - 0.5) * 2 * o.r[1] + 0.05 * Math.sin(u * 2 + s), 0]));
        d = norma(add(D, [0.10 * Math.sin(u * 1.3 + s), 0.08 * Math.cos(u * 1.7 + s), 0]));
      } else {
        var a = (o.v * u + i / o.n + 0.05 * azar(s)) * PI2,
          k = 0.62 + 0.42 * azar(s + 1);
        p = add(o.c, [Math.cos(a) * o.r[0] * k, (azar(s + 2) - 0.5) * 2 * o.r[1] + 0.08 * Math.sin(u * 1.5 + s), Math.sin(a) * o.r[2] * k]);
        var sg = o.v < 0 ? -1 : 1;
        d = norma([-Math.sin(a) * o.r[0] * sg, 0.12 * Math.cos(u * 1.5 + s), Math.cos(a) * o.r[2] * sg]);
      }
      var X = norma(cruz(U, d)),
        Y = cruz(d, X),
        e = o.tam * (0.8 + 0.45 * azar(s + 3));
      pon(ob, id + i, function () {
        var m = new C.Malla();
        pez(m, t, t[3]);
        return m.geo();
      }, C.Me(p, mul(X, e), mul(Y, e), mul(d, e)), {
        g: 'pez-' + o.tipo,
        linea: o.linea,
        sombra: false,
        nada: [0.10, 0.9, u * (13 + 5 * azar(s)) + s, 0.42]
      });
    }
  };
  // la tortuga: mira a +z, 1 m de caparazon; las aletas de adelante aletean
  G.tortuga = function (ob, id, M, u) {
    var MM = function (N) {
      return new global.THREE.Matrix4().multiplyMatrices(M, N);
    };
    pon(ob, id + 'c', function () {
      var m = new C.Malla(),
        n = 26,
        k = 44,
        i,
        j,
        A = [],
        F = function (a, b) {
          var r = Math.sin(b),
            l = 0.52 * (1 + 0.05 * Math.cos(a * 2)),
            w = 0.42 * (1 - 0.16 * Math.cos(a) * 0);
          return [Math.sin(a) * r * w * (1 - 0.18 * Math.max(0, -Math.cos(a))), 0.20 * Math.pow(Math.max(0, Math.cos(b)), 0.8), Math.cos(a) * r * l];
        };
      for (j = 0; j <= n; j++) for (i = 0; i <= k; i++) {
        var a = i / k * PI2,
          b = j / n * Math.PI / 2,
          p = F(a, b),
          g1 = Math.min(Math.abs(Math.abs(p[0]) - 0.15 - 0.03 * Math.cos(p[2] * 18)), 9),
          g2 = Math.abs((p[2] + 0.02 * (p[0] > 0 ? 1 : -1) + 5) % 0.21 - 0.105),
          g3 = Math.abs(0.86 - j / n),
          lin = Math.min(g1, g2 * 0.9, g3 * 0.6) < 0.013;
        A.push(m.v([p[0], p[1] * (lin ? 0.965 : 1), p[2]], norma([p[0] / 0.17, p[1] / 0.05 + 0.02, p[2] / 0.27]), lin ? col(0xD8C084) : C.tonoL([0x6E7A3E, 0x7E6A36, 0x5E6E3A][Math.floor(azar(Math.floor((p[2] + 3) / 0.21) * 3 + (Math.abs(p[0]) > 0.15 ? p[0] > 0 ? 1 : 2 : 0)) * 3)], 0.85 + 0.3 * azar(i * 3 + j * 7)), 12, 1));
      }
      for (j = 0; j < n; j++) for (i = 0; i < k; i++) {
        var e = j * (k + 1) + i;
        m.cuad(A[e], A[e + k + 1], A[e + k + 2], A[e + 1]);
      }
      var c0 = m.v([0, -0.09, 0], [0, -1, 0], col(0xE6D8A8), 0, 1),
        R = [];
      for (i = 0; i <= k; i++) {
        var q = F(i / k * PI2, Math.PI / 2);
        R.push([m.v([q[0], 0, q[2]], [q[0], -1, q[2]], col(0xD8C890), 0, 1), m.v([q[0] * 0.8, -0.08, q[2] * 0.8], [0, -1, 0], col(0xE6D8A8), 0, 1)]);
      }
      for (i = 0; i < k; i++) {
        m.cuad(R[i][0], R[i][1], R[i + 1][1], R[i + 1][0]);
        m.tri(R[i][1], c0, R[i + 1][1]);
      }
      return m.geo();
    }, M, {
      linea: 0.0013
    });
    var piel = function (n) {
      return C.tonoL(n[1] > -0.1 ? 0x7E8A4A : 0xD8CC98, 0.8 + 0.35 * azar(n[0] * 13 + n[2] * 7));
    };
    pon(ob, id + 'h', function () {
      var m = new C.Malla();
      m.tubo([[0, 0.02, -0.06], [0, 0.04, 0.10], [0, 0.06, 0.20]], function (u) {
        return 0.085 - 0.01 * u;
      }, C.tonoL(0x8A9450, 0.95), 0, 14);
      C.bulto(m, [0, 0.075, 0.26], 0.105, 3, piel, 0, {
        d: 3,
        ru: 0.04,
        ey: 0.86
      });
      C.bulto(m, [0, 0.055, 0.345], 0.058, 4, C.tonoL(0xC9BE84, 1), 0, {
        d: 2,
        ru: 0.02,
        ey: 0.85
      });
      [-1, 1].forEach(function (s) {
        C.bulto(m, [s * 0.082, 0.095, 0.300], 0.024, 1, col(0x14110F), 12, {
          d: 2,
          ru: 0
        });
        C.bulto(m, [s * 0.100, 0.103, 0.308], 0.0065, 1, col(0xFFFFFF), 7, {
          d: 1,
          ru: 0
        });
      });
      return m.geo();
    }, MM(C.Mr([0, 0.02, 0.50], 5 * Math.sin(u * 1.2) - 6, 7 * Math.sin(u * 0.8), 0)), {
      linea: 0.0013
    });
    var al = function (L, W) {
        return function () {
          var m = new C.Malla();
          C.lamina(m, 15, 7, function (a, b) {
            var w = W * Math.pow(Math.sin(Math.PI * clamp(0.16 + 0.82 * a, 0, 1)), 0.7),
              x = a * L;
            return [x, 0.03 * Math.sin(a * 3), (b - 0.5) * w - 0.30 * L * a * a];
          }, function (a, b) {
            return azar(Math.floor(a * 9) * 3 + Math.floor(b * 5) * 11) > 0.35 ? 0x6E7A3E : 0xC9BE84;
          }, 0, 0.032);
          return m.geo();
        };
      },
      w = Math.sin(u * 2.1),
      w2 = Math.sin(u * 2.1 - 0.9);
    [1, -1].forEach(function (s) {
      var E = new global.THREE.Matrix4().makeScale(s, 1, 1);
      pon(ob, id + 'a' + s, al(0.62, 0.24), MM(C.Mt([s * 0.30, 0.00, 0.32], 0)).multiply(E).multiply(C.Mr([0, 0, 0], 16 * w2, 8 + 12 * w2, 34 * w - 6)), {
        g: id + 'alaG' + s,
        linea: 0.0012
      });
      pon(ob, id + 'b' + s, al(0.30, 0.18), MM(C.Mt([s * 0.24, -0.01, -0.40], 0)).multiply(E).multiply(C.Mr([0, 0, 0], 0, 42 + 8 * w2, 9 * Math.sin(u * 2.1 + 1))), {
        g: id + 'alaT' + s,
        linea: 0.0012
      });
    });
  };
  // el tiburon de arrecife: mira a +z, 1 de largo (con M se agranda); lomo gris, panza clara, puntas negras
  G.tiburon = function (ob, id, M, u, o) {
    o = o || {};
    pon(ob, id, function () {
      var m = new C.Malla(),
        n = 44,
        k = 26,
        i,
        j,
        A = [],
        G1 = 0x6E7E88,
        G2 = 0xE6ECEC;
      var an = function (z) {
          var t = clamp((0.5 - z) / 1.0, 0, 1);
          return t < 0.40 ? 0.078 * Math.pow(Math.sin(Math.PI / 2 * Math.pow(t / 0.40, 0.62)), 0.85) + 0.004 : 0.082 * Math.pow(1 - (t - 0.40) / 0.62, 1.05) + 0.009;
        },
        al = function (z) {
          return an(z) * (z > 0.36 ? 0.86 : 1.06);
        };
      for (i = 0; i <= n; i++) {
        var z = 0.5 - 0.92 * i / n,
          w = an(z),
          h = al(z),
          cy = z > 0.34 ? 0.012 * (z - 0.34) / 0.16 : 0;
        for (j = 0; j <= k; j++) {
          var a = j / k * PI2,
            s = Math.sin(a),
            p = [Math.cos(a) * w, cy + s * h * (s < 0 ? 0.88 : 1), z];
          A.push(m.v(p, norma([Math.cos(a) / w, s / h, 0.18]), C.tonoL(s > -0.18 + 0.06 * Math.sin(z * 30) ? G1 : G2, s > 0.6 ? 0.88 : 1), 12, 1));
        }
      }
      for (i = 0; i < n; i++) for (j = 0; j < k; j++) {
        var e = i * (k + 1) + j;
        m.cuad(A[e], A[e + k + 1], A[e + k + 2], A[e + 1]);
      }
      // las agallas, la boca y los ojos
      [-1, 1].forEach(function (s) {
        for (var g = 0; g < 5; g++) {
          var zg = 0.243 - g * 0.0165,
            L = [];
          for (var h = 0; h <= 6; h++) {
            var ag = lerp(-0.62, 0.52, h / 6) * (1 - 0.05 * g),
              zz = zg - 0.010 * Math.cos((h / 6 - 0.5) * 3),
              wa = an(zz),
              ha = al(zz),
              sn = Math.sin(ag);
            L.push([s * Math.cos(ag) * (wa + 0.0004), sn * ha * (sn < 0 ? 0.88 : 1), zz]);
          }
          m.tubo(L, function (u) {
            return 0.0023 * Math.sin(Math.PI * (0.12 + 0.76 * u));
          }, col(0x2A3238), 0, 5);
        }
      });
      m.tubo([[-0.036, -0.030, 0.405], [-0.026, -0.040, 0.436], [0, -0.043, 0.450], [0.026, -0.040, 0.436], [0.036, -0.030, 0.405]], 0.0034, col(0x2A2F34), 0, 6);
      [-1, 1].forEach(function (s) {
        C.bulto(m, [s * 0.055, 0.016, 0.398], 0.0105, 1, col(0x14110F), 12, {
          d: 2,
          ru: 0
        });
        C.bulto(m, [s * 0.0635, 0.0195, 0.401], 0.0026, 1, col(0xFFFFFF), 7, {
          d: 1,
          ru: 0
        });
      });
      // aletas: f(a, b) a lo largo y a lo ancho, con la punta negra
      var ale = function (base, dir, cuerda, L, W, fl, pn) {
        var D = norma(dir),
          Cc = norma(cuerda),
          nn = norma(cruz(D, Cc));
        C.lamina(m, 12, 9, function (a, b) {
          var w = W * (1 - 0.80 * Math.pow(a, 1.15));
          return add(add(base, mul(D, L * a)), add(mul(Cc, (0.5 - b) * w - fl * a * a), mul(nn, 0)));
        }, function (a) {
          return a > 0.74 && pn !== false ? 0x24282C : 0x64747E;
        }, 12, 0.011);
      };
      ale([0, 0.060, 0.115], [0, 1, -0.28], [0, 0, 1], 0.150, 0.135, 0.050);
      ale([0, 0.030, -0.235], [0, 1, -0.4], [0, 0, 1], 0.050, 0.055, 0.02);
      ale([0, -0.022, -0.225], [0, -1, -0.4], [0, 0, 1], 0.045, 0.05, 0.02);
      [-1, 1].forEach(function (s) {
        ale([s * 0.058, -0.034, 0.165], [s, -0.36, -0.42], [0, 0, 1], 0.225, 0.115, 0.045);
        ale([s * 0.026, -0.030, -0.085], [s, -0.55, -0.5], [0, 0, 1], 0.085, 0.065, 0.02);
      });
      ale([0, 0.004, -0.400], [0, 1, -0.92], [0, 0.35, 1], 0.215, 0.085, 0.010);
      ale([0, -0.004, -0.400], [0, -1, -0.62], [0, -0.35, 1], 0.110, 0.070, 0.008);
      return m.geo();
    }, M, {
      g: 'tiburon',
      linea: 0.0013,
      nada: [0.075, 0.95, u * (o.f || 4.6) + (o.fase || 0), 0.44]
    });
  };
  // la ruta de un tiburon: una vuelta alrededor de c; devuelve la matriz
  C.rondaTiburon = function (u, o) {
    o = Object.assign({
      c: [0, 0, 0],
      r: 4,
      y: 0,
      v: 0.35,
      a: 0,
      k: 2.4
    }, o || {});
    var a = o.a * G2R + o.v * u,
      s = o.v < 0 ? -1 : 1,
      p = add(o.c, [Math.cos(a) * o.r, o.y + 0.12 * Math.sin(u * 0.7 + o.a), Math.sin(a) * o.r]),
      d = norma([-Math.sin(a) * s, 0.05 * Math.cos(u * 0.7 + o.a), Math.cos(a) * s]),
      R = norma(cruz(U, d)),
      Y = C.giraV(cruz(d, R), d, -s * 14 * G2R),
      X = cruz(Y, d);
    return C.Me(p, mul(X, o.k), mul(Y, o.k), mul(d, o.k));
  };

  /* ---------------- la boya, el bote y lo del curso ---------------- */
  // la boya en la superficie y el cabo que baja hasta el fondo
  G.boya = function (ob, id, p, fondo) {
    pon(ob, id, function () {
      var Q = [torno([[0, -0.34], [0.22, -0.28], [0.36, -0.08], [0.38, 0.10], [0.26, 0.32], [0.10, 0.44], [0, 0.45]], AM, 12, null, null, 36), cil(0.385, 0.385, 0.07, 0xE03A2F, 12, [0, 0.06, 0], null, 36), cil(0.05, 0.05, 0.10, NE, 3, [0, -0.38, 0], null, 14)];
      return C.juntar(Q);
    }, C.Mt(p, 0), {
      linea: 0.0013
    });
    pon(ob, id + 'c', function () {
      var m = new C.Malla(),
        L = [],
        i;
      for (i = 0; i <= 14; i++) L.push([0.06 * Math.sin(i * 0.6), -0.4 - i / 14 * (p[1] - fondo - 0.4), 0.05 * Math.cos(i * 0.5) - 0.05]);
      m.tubo(L, 0.017, col(0xF4F1EA), 0, 8);
      for (i = 1; i < 7; i++) {
        var y = -0.4 - i * 1.0;
        if (p[1] + y > fondo) m.viga([-0.05, y, 0], [0.05, y, 0], 0.05, 0.035, col(0xE03A2F), 0);
      }
      return m.geo();
    }, C.Mt(p, 0), {
      linea: 0.0010
    });
  };
  // el bote de buceo: la cubierta en y = 0 (el agua en y = -0.75), la popa abierta hacia +z con su plataforma
  G.boteBuceo = function (ob, id, M) {
    pon(ob, id, function () {
      var Q = [caja(3.3, 0.10, 6.4, 0xC9A470, 12, [0, -0.05, -2.6]), caja(3.3, 0.07, 1.0, 0xD8D4CA, 12, [0, -0.42, 1.05]), caja(3.3, 0.40, 0.06, 0xF4F1EA, 12, [0, -0.25, 0.58])],
        i,
        z;
      for (i = 0; i < 11; i++) Q.push(caja(0.014, 0.012, 6.38, 0x9A7848, 0, [-1.5 + i * 0.3, 0.001, -2.6]));
      [-1, 1].forEach(function (s) {
        Q.push(blando([s * 1.72, 0.02, -2.6], [0.10, 0.62, 3.25], 0.06, 0xF4F1EA, 12, 0.04), caja(0.03, 0.14, 6.45, 0x2B5FA8, 12, [s * 1.825, 0.22, -2.6]), blando([s * 1.30, 0.40, -2.9], [0.26, 0.045, 2.3], 0.03, 0x2B5FA8, 2, 0.03), caja(0.50, 0.36, 4.5, 0xE8E4DA, 0, [s * 1.30, 0.18, -2.9]), cil(0.028, 0.028, 2.25, 0xD8DEE2, 3, [s * 1.62, 1.38, -1.80], null, 14), cil(0.028, 0.028, 2.25, 0xD8DEE2, 3, [s * 1.62, 1.35, -4.4], null, 14));
      });
      Q.push(blando([0, 2.55, -3.25], [1.85, 0.05, 1.55], 0.04, 0xFFFFFF, 2, 0.04), caja(3.72, 0.10, 0.03, AM, 12, [0, 2.50, -1.70]), caja(1.9, 1.0, 0.7, 0xF4F1EA, 12, [0, 0.5, -5.1]), caja(1.7, 0.62, 0.03, 0x3A6484, 13, [0, 1.42, -5.0], [-14, 0, 0]));
      return C.juntar(Q);
    }, M, {
      linea: 0.0013
    });
    pon(ob, id + 't', function () {
      var Q = [];
      [-1, 1].forEach(function (s) {
        for (var i = 0; i < 6; i++) {
          var z = -1.0 - i * 0.66,
            c = [AM, 0xC9CED4, 0x2B5FA8][(i + (s > 0 ? 1 : 0)) % 3];
          Q.push(cil(0.088, 0.088, 0.46, c, 12, [s * 1.50, 0.70, z], null, 28), bola(0.088, c, 12, [s * 1.50, 0.93, z], [1, 0.62, 1]), cil(0.022, 0.022, 0.09, 0xB9BEC4, 3, [s * 1.50, 1.01, z], null, 12), cil(0.016, 0.016, 0.11, 0x24262B, 3, [s * 1.50, 1.04, z], [0, 0, 90], 12));
        }
        Q.push(caja(0.04, 0.05, 4.1, 0xD8DEE2, 3, [s * 1.385, 0.80, -2.65]));
      });
      return C.juntar(Q);
    }, M, {
      linea: 0.0012
    });
  };
  // tanque, chaleco y regulador armados, parados sobre la mesa (y = 0 es la mesa)
  function sua(L, n) {
    var R = [],
      i,
      j;
    n = n || 6;
    for (i = 0; i < L.length - 1; i++) for (j = 0; j < n; j++) {
      var a = L[Math.max(0, i - 1)],
        b = L[i],
        c = L[i + 1],
        d = L[Math.min(L.length - 1, i + 2)],
        t = j / n;
      R.push([0, 1, 2].map(function (k) {
        return 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
      }));
    }
    R.push(L[L.length - 1]);
    return R;
  }
  G.equipoBuceo = function (ob, id, M) {
    pon(ob, id, function () {
      return C.juntar([cil(0.095, 0.095, 0.56, AM, 12, [0, 0.31, -0.10], null, 34), bola(0.095, AM, 12, [0, 0.59, -0.10], [1, 0.62, 1]), cil(0.024, 0.024, 0.09, 0xB9BEC4, 3, [0, 0.68, -0.10], null, 14), cil(0.030, 0.030, 0.08, 0xB9BEC4, 3, [0, 0.70, -0.05], [90, 0, 0], 16), cil(0.022, 0.022, 0.12, 0x24262B, 3, [0.05, 0.70, -0.10], [0, 0, 90], 14), blando([0, 0.36, 0.02], [0.20, 0.23, 0.045], 0.04, 0x2B2E35, 2, 0.014), blando([-0.135, 0.30, 0.10], [0.075, 0.18, 0.055], 0.045, 0x33373F, 2, 0.014), blando([0.135, 0.30, 0.10], [0.075, 0.18, 0.055], 0.045, 0x33373F, 2, 0.014), caja(0.34, 0.030, 0.02, 0x17130F, 0, [0, 0.33, 0.165]), caja(0.06, 0.045, 0.02, 0xE03A2F, 0, [0, 0.33, 0.175]), cil(0.036, 0.036, 0.035, 0x24262B, 0, [-0.10, 0.30, 0.285], [90, 0, 0], 26), cil(0.027, 0.027, 0.01, AM, 12, [-0.10, 0.30, 0.306], [90, 0, 0], 26), cil(0.036, 0.036, 0.035, AM, 12, [0.36, 0.036, 0.31], [40, 0, 0], 26)]);
    }, M, {
      linea: 0.0013
    });
    pon(ob, id + 'm', function () {
      var m = new C.Malla(),
        hg = function (L, r, c) {
          m.tubo(sua(L), r, col(c), 0, 10);
        };
      hg([[0.0, 0.70, -0.02], [-0.12, 0.83, 0.02], [-0.26, 0.72, 0.10], [-0.28, 0.48, 0.20], [-0.19, 0.31, 0.27], [-0.11, 0.30, 0.275]], 0.011, 0x24262B);
      hg([[0.0, 0.70, -0.02], [0.14, 0.82, 0.02], [0.28, 0.66, 0.08], [0.33, 0.36, 0.17], [0.33, 0.10, 0.26], [0.36, 0.04, 0.30]], 0.011, AM);
      hg([[0.02, 0.70, -0.02], [0.07, 0.75, 0.10], [0.10, 0.62, 0.19], [0.10, 0.44, 0.20]], 0.016, 0x24262B);
      return m.geo();
    }, M, {
      linea: 0.0011
    });
  };
  // el globo que muestra la presion: k es el volumen que le queda (1 en la superficie, 1/2 a 10 m, 1/3 a 20 m)
  G.globoPres = function (ob, id, p, k, r) {
    var e = (r || 0.20) * Math.pow(k, 1 / 3);
    pon(ob, id, function () {
      return C.juntar([bola(1, 0xE03A2F, 12, [0, 0, 0], [1, 1.12, 1]), cil(0.02, 0.09, 0.14, 0xB92C22, 12, [0, -1.15, 0], null, 14)]);
    }, C.Mt(p, 0, e), {
      g: 'globoPres',
      linea: 0.0014
    });
  };
  // el carne: la foto de Tor, sin escudos; 0.30 x 0.19, mira a +z
  G.carne = function (ob, id, M) {
    var S = C.senal('carneBuceo', [['OPEN WATER DIVER', 0.12, '#FFFFFF', '', 0.145]], 3.0, 1.9, {
      y: 0,
      postes: 0,
      fondo: '#F6F2EA',
      borde: null,
      pinta: function (c, w, h) {
        c.fillStyle = '#1F6FB2';
        c.fillRect(0, 0, w, h * 0.27);
        c.fillStyle = '#FFD400';
        c.fillRect(0, h * 0.27, w, h * 0.035);
        c.fillStyle = '#BFE3EE';
        c.fillRect(w * 0.06, h * 0.38, w * 0.30, h * 0.52);
        c.fillStyle = '#F6E9DC';
        c.beginPath();
        c.ellipse(w * 0.21, h * 0.68, w * 0.085, h * 0.155, 0, 0, 7);
        c.fill();
        c.fillStyle = '#D9362B';
        c.beginPath();
        c.ellipse(w * 0.21, h * 0.60, w * 0.095, h * 0.125, 0, Math.PI, 0);
        c.fill();
        c.fillRect(w * 0.115, h * 0.585, w * 0.22, h * 0.03);
        c.fillStyle = '#14110F';
        [0.185, 0.235].forEach(function (x) {
          c.beginPath();
          c.arc(w * x, h * 0.67, h * 0.017, 0, 7);
          c.fill();
        });
        c.fillStyle = '#FFD400';
        c.beginPath();
        c.ellipse(w * 0.21, h * 0.92, w * 0.13, h * 0.10, 0, Math.PI, 0);
        c.fill();
        c.fillStyle = '#14110F';
        c.textAlign = 'left';
        c.textBaseline = 'middle';
        [['BUZO: TOR', 0.115, 0.46], ['HASTA 18 M', 0.095, 0.64], ['4 INMERSIONES', 0.080, 0.80]].forEach(function (q) {
          c.font = q[1] * h + 'px "Archivo Black", Arial Black, Arial';
          c.fillText(q[0], w * 0.42, h * q[2]);
        });
      }
    });
    ob.push({
      id: id,
      geo: S.geo,
      M: new global.THREE.Matrix4().multiplyMatrices(M, new global.THREE.Matrix4().makeScale(0.066, 0.066, 0.066)),
      cartel: S.cartel,
      cartelA: S.cartelA,
      linea: 0.0014
    });
  };

  /* ---------------- las luces de abajo del agua ---------------- */
  LUZ.piscina = {
    sol: [-0.22, 0.90, 0.36],
    solC: 0xF4FFF8,
    solK: 1.30,
    amb: 0xA6E0EA,
    ambK: 0.62,
    hor: 0x86CEDC,
    horK: 0.62,
    reb: 0x8ED6E0,
    rebK: 0.55,
    niebla: 0x4FB4CC,
    nieblaSol: 0x9FE6EE,
    dens: 0.034,
    rayos: 0.15,
    causticas: {
      k: 0.80,
      e: 0.50,
      y: 0
    },
    cielo: {
      alto: 0xBFEFF4,
      medio: 0x5FC0D4,
      bajo: 0x3FA4BE,
      halo: 0xE8FFFF,
      haloK: 0.6,
      nubes: 0,
      nube: 0xffffff,
      tam: 1
    }
  };
  LUZ.arrecife = {
    sol: [-0.34, 0.86, 0.38],
    solC: 0xF0FFF4,
    solK: 1.35,
    amb: 0x86CCE2,
    ambK: 0.72,
    hor: 0x6CB8D0,
    horK: 0.72,
    reb: 0x7AB0B4,
    rebK: 0.55,
    niebla: 0x1C86B2,
    nieblaSol: 0x5CC4D8,
    dens: 0.034,
    rayos: 0.85,
    causticas: {
      k: 0.75,
      e: 0.36,
      y: 0
    },
    cielo: {
      alto: 0x8FDCEA,
      medio: 0x2792BC,
      bajo: 0x2792BC,
      halo: 0xD4FAFA,
      haloK: 0.7,
      nubes: 0,
      nube: 0xffffff,
      tam: 1
    }
  };
  LUZ.azulHondo = Object.assign({}, LUZ.arrecife, {
    solK: 1.30,
    amb: 0x74BCE0,
    hor: 0x5CA6D0,
    reb: 0x3A86B4,
    niebla: 0x0F6CA4,
    nieblaSol: 0x4EB8DC,
    dens: 0.040,
    rayos: 1.0,
    causticas: {
      k: 0.55,
      e: 0.34,
      y: 0
    },
    cielo: Object.assign({}, LUZ.arrecife.cielo, {
      bajo: 0x1E7BB2,
      medio: 0x1E7BB2
    })
  });
  LUZ.lago = Object.assign({}, LUZ.arrecife, {
    solC: 0xF8F4C8,
    amb: 0x7AAE8E,
    hor: 0x5A9674,
    reb: 0x46705A,
    niebla: 0x3E7E62,
    nieblaSol: 0xB4D48A,
    dens: 0.085,
    rayos: 0.50,
    causticas: {
      k: 0.55,
      e: 0.36,
      y: 0
    },
    cielo: {
      alto: 0xC4E4A8,
      medio: 0x3E7E62,
      bajo: 0x3E7E62,
      halo: 0xF4FAC8,
      haloK: 0.7,
      nubes: 0,
      nube: 0xffffff,
      tam: 1
    }
  });
  // el lugar: el agua en y = 0 vista desde abajo y un fondo de arena alto(x, z)
  C.SITIO.bajoAgua = function (alto, o, z) {
    o = o || {};
    return Object.assign({
      alto: alto,
      centro: [0, z || 0],
      rumbo: 0,
      largo: [-22, 22],
      ancho: [-22, 22],
      paso: 0.45,
      lejos: 700,
      arena: 0xE2D2A4,
      arena2: 0xC8B888,
      ondas: 0.8,
      vuela: 0,
      mar: {
        y: 0,
        olas: 0.5,
        color: 0x1A7AA0,
        color2: 0x7FE0E8,
        abajo: true,
        centro: [0, z || 0],
        largo: [-22, 22],
        ancho: [-22, 22],
        paso: 0.35,
        lejos: 900
      }
    }, o);
  };
})(window);
