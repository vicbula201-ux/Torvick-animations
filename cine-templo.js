/* GENERADO por compilar.js desde cine-templo.jsx — no editar a mano. */
/* ============================================================
   EL TEMPLO (diciembre de 2026): el patio del monasterio en la montaña, la tunica y las posturas de kung fu, para el estilo cine.
     modelo { mono: PANTALON, tunica: COLOR, faja: COLOR } con C.monje(tunica, pantalon, faja) -> opciones listas
     G.patioTemplo(ob, t, o)      piso de lajas, el templo grande atras, dos alas, faroles, incensario, arboles y montañas
     G.templo(ob, id, p, ry, { w, d, h })   G.incensario   G.pagoda(ob, id, p, niveles)   G.caballo(ob, id, M)
     C.postura(t, S, { p, rumbo })   una postura de C.KUNG: base, caballo, arco, descanso, rasante, vacia, patada, saludo, palmas, reposo
     C.cadena(t, [[segundo, postura]...], { p, rumbo, pasa })   pasa de una a otra sin saltos
     C.chi(t, { p, rumbo })   los movimientos lentos de respiracion
     luces: LUZ.templo, LUZ.temploAlba, LUZ.temploTarde
   ============================================================ */
(function (global) {
  'use strict';

  var K = global.CINET,
    H = K.taller,
    PR = K.prim,
    C = global.CINE,
    ve = K.vec,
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
    ID = new global.THREE.Matrix4();
  var AM = 0xFFC800,
    NE = 0x17181B,
    RO = 0xE03A2F,
    BL = 0xF4F1EA,
    ROJO = 0x9C2F26,
    TEJA = 0x5A6168,
    cono = PR.cono,
    elip = PR.elip,
    esfera = PR.esfera,
    toro = PR.toro,
    corte = PR.corte,
    dos = H.dos;

  /* ---------------- la ropa ---------------- */
  var REPO = {
    hombro: [0.183, 1.425, -0.012]
  };
  function faldonP() {
    return [elip([0, 0.965, -0.002], [0.166, 0.09, 0.122], 'pelvis', 0.05), cono([0, 0.90, -0.002], [0, 0.80, -0.002], 0.122, 0.130, 'pelvis', 0.05)].concat(dos([elip([0.075, 0.865, 0.0], [0.112, 0.125, 0.128], 'caderaL', 0.05)]), [corte([0, 0.845, 0], [0, -1, 0]), corte([0, 1.02, 0], U)]);
  }
  function mangaP() {
    return dos([cono(H.enBrazo(0.05, 0.002, 0), H.enBrazo(0.18, 0.002, 0), 0.0765, 0.0755, 'brazoL', 0.03), cono(H.enBrazo(0.18, 0.002, 0), H.enBrazo(0.28, 0.002, 0), 0.0755, 0.070, 'brazoL', 0.03), elip(H.enBrazo(0.288, 0, -0.004), [0.069, 0.075, 0.069], 'codoL', 0.04, H.EJB), cono(H.enBrazo(0.30, 0, 0), H.enBrazo(0.46, 0, 0), 0.066, 0.071, 'anteL', 0.03)]).concat([{
      corta: true,
      f: function (x, y) {
        return (Math.abs(x) - REPO.hombro[0]) * H.DB[0] + (y - REPO.hombro[1]) * H.DB[1] - 0.435;
      }
    }]);
  }
  function bombachoP() {
    return dos([cono([0.104, 0.85, 0], [0.100, 0.56, 0.006], 0.103, 0.086, 'musloL', 0.012), esfera([0.099, 0.505, 0.006], 0.084, 'rodillaL', 0.02), cono([0.098, 0.47, 0.002], [0.096, 0.37, -0.004], 0.083, 0.073, 'piernaL', 0.012)]).concat([corte([0, 0.345, 0], [0, -1, 0])]);
  }
  function vendaP() {
    return dos([cono([0.092, 0.36, -0.004], [0.092, 0.12, -0.012], 0.060, 0.0505, 'piernaL', 0.02)]).concat([corte([0, 0.105, 0], [0, -1, 0])]);
  }
  function cintaVP() {
    return dos([0.32, 0.25, 0.18].reduce(function (L, y, i) {
      return L.concat([toro([0.092, y, -0.006], 0.0595 - i * 0.0030, 0.0048, norma([0.34, 1, 0.24]), 'piernaL', 0.002), toro([0.092, y, -0.006], 0.0595 - i * 0.0030, 0.0048, norma([-0.34, 1, 0.24]), 'piernaL', 0.002)]);
    }, []));
  }
  function fajaTP() {
    return [{
      h: 'pelvis',
      k: 0.006,
      caja: [-0.21, 0.96, -0.17, 0.21, 1.06, 0.17],
      f: function (x, y, z) {
        var q = Math.sqrt(x * x / (0.169 * 0.169) + z * z / (0.126 * 0.126));
        return Math.max(Math.abs((q - 1) * 0.14) - 0.009, Math.abs(y - 1.008) - 0.030);
      }
    }, elip([0.045, 1.008, 0.134], [0.030, 0.026, 0.020], 'pelvis', 0.006), cono([0.045, 0.995, 0.138], [0.060, 0.82, 0.140], 0.017, 0.021, 'pelvis', 0.006), cono([0.038, 0.995, 0.138], [0.018, 0.85, 0.142], 0.015, 0.019, 'pelvis', 0.006)];
  }
  // la solapa cruzada y el cuello: siguen la tela de la tunica
  function sobreTela(x, y, z) {
    var a = H.elip0([0, 1.09, 0], [0.144, 0.13, 0.106], x, y, z),
      b = H.elip0([0, 1.275, -0.01], [0.176, 0.17, 0.123], x, y, z),
      c = H.elip0([0.077, 1.342, 0.064], [0.101, 0.066, 0.054], Math.abs(x), y, z),
      d = H.elip0([0, 1.392, -0.018], [0.169, 0.075, 0.101], x, y, z),
      k = 0.045,
      m = function (p, q) {
        var h = clamp(0.5 + 0.5 * (q - p) / k, 0, 1);
        return q + (p - q) * h - k * h * (1 - h);
      };
    return m(m(m(a, b), c), d);
  }
  function solapaP() {
    var L = function (x, y) {
        var t = (1.50 - y) / 0.44;
        return x - lerp(0.080, -0.105, t);
      },
      M = function (x, y) {
        var t = (1.50 - y) / 0.44;
        return x + lerp(0.080, -0.105, t);
      };
    return [{
      h: 'torax',
      k: 0.006,
      caja: [-0.17, 1.03, 0.02, 0.17, 1.50, 0.19],
      f: function (x, y, z) {
        var s = Math.max(sobreTela(x, y, z) - 0.012, 0.02 - z),
          a = Math.max(Math.abs(L(x, y)) * 0.92 - 0.017, 1.035 - y),
          b = Math.max(Math.abs(M(x, y)) * 0.92 - 0.017, 1.305 - y);
        return Math.max(s, Math.min(a, b), y - 1.485);
      }
    }, toro([0, 1.488, -0.014], 0.080, 0.0165, [0, 1, 0.22], 'cuello', 0.012)];
  }
  K.ropa.push(function (o, c, p) {
    if (!o.tunica) return;
    var osc = new global.THREE.Color(o.tunica).multiplyScalar(0.72).getHex();
    p(bombachoP(), o.mono, 2, 0.0085, {
      sufijo: 'tbo'
    });
    p(faldonP(), o.tunica, 2, 0.0085, {
      sufijo: 'tfa'
    });
    p(mangaP(), o.tunica, 2, 0.0078, {
      sufijo: 'tma'
    });
    p(vendaP(), BL, 2, 0.0066, {
      sufijo: 'tve'
    });
    p(fajaTP(), o.faja || NE, 2, 0.0050, {
      sufijo: 'tci'
    });
    p(solapaP(), c.solapa || osc, 2, 0.0048, {
      sufijo: 'tso'
    });
    if (!o.lejos) p(cintaVP(), NE, 2, 0.0034, {
      sufijo: 'tcv'
    });
  });
  C.monje = function (tu, pa, fa, mas) {
    return Object.assign({
      gorra: false,
      mono: pa,
      tunica: tu,
      faja: fa,
      franja: false,
      polainas: false,
      mochila: false,
      dorsal: false,
      manoL: 'puno',
      manoR: 'puno',
      colores: {
        camiseta: tu,
        manga: tu,
        piernas: pa,
        franja: fa,
        zapato: 0x2A2C32,
        media: BL
      }
    }, mas || {});
  };

  /* ---------------- las posturas: ejes del cuerpo (x a la izquierda de Tor, y arriba, z adelante) ----------------
     o: pelvis · pe/ab/to/ca: giros · L/R: pie [x, z, gira, talon, y] y rodilla · mL/mR: mano [x, y, z], polo, dedos, pulgar */
  var CIN = {
    m: [0.205, 0.075, 0.10],
    po: [0.8, -0.15, -1],
    de: [0.05, 0.1, 1],
    pu: [0.3, 0.9, 0]
  }; // el puño en la cintura (relativo a la pelvis)
  function cin(s, y) {
    return [[s * 0.200, y + 0.095, 0.095], [s * 0.7, 0.1, -1], [-s * 0.06, 0.05, 1], [s * 0.5, 0.85, 0]];
  }
  function S(o, pe, ab, to, ca, L, kL, R, kR, mL, mR) {
    return {
      o: o,
      pe: pe,
      ab: ab,
      to: to,
      ca: ca,
      L: L,
      kL: kL,
      R: R,
      kR: kR,
      mL: mL,
      mR: mR
    };
  }
  var FR = [0, 0, 1],
    AR = [0, 1, 0.12];
  C.KUNG = {
    base: S([0, 0.925, 0], [2, 0, 0], [0, 0, 0], [-2, 0, 0], [0, 0, 0], [0.12, 0, 6, 0], [0.1, 0.3, 1], [-0.12, 0, -6, 0], [-0.1, 0.3, 1], cin(1, 0.925), cin(-1, 0.925)),
    reposo: S([0, 0.925, 0], [2, 0, 0], [0, 0, 0], [-1, 0, 0], [0, 0, 0], [0.12, 0, 6, 0], [0.1, 0.3, 1], [-0.12, 0, -6, 0], [-0.1, 0.3, 1], [[0.27, 0.86, 0.06], [0.6, 0, -1], [0, -1, 0.15], [-0.2, 0, 1]], [[-0.27, 0.86, 0.06], [-0.6, 0, -1], [0, -1, 0.15], [0.2, 0, 1]]),
    caballo: S([0, 0.610, -0.03], [7, 0, 0], [2, 0, 0], [-3, 0, 0], [-3, 0, 0], [0.45, 0.02, 24, 0], [0.55, 0.15, 1], [-0.45, 0.02, -24, 0], [-0.55, 0.15, 1], cin(1, 0.62), cin(-1, 0.62)),
    palmas: S([0, 0.610, -0.03], [7, 0, 0], [2, 0, 0], [-3, 0, 0], [-3, 0, 0], [0.45, 0.02, 24, 0], [0.55, 0.15, 1], [-0.45, 0.02, -24, 0], [-0.55, 0.15, 1], [[0.13, 1.06, 0.50], [0.6, -1, 0], [0, 1, 0.25], [-1, 0.15, 0]], [[-0.13, 1.06, 0.50], [-0.6, -1, 0], [0, 1, 0.25], [1, 0.15, 0]]),
    golpe: S([0, 0.610, -0.03], [7, 0, 0], [2, 12, 0], [-3, 16, 0], [-3, -24, 0], [0.45, 0.02, 24, 0], [0.55, 0.15, 1], [-0.45, 0.02, -24, 0], [-0.55, 0.15, 1], cin(1, 0.62), [[-0.03, 1.02, 0.60], [-0.4, -1, 0], [0, 0.02, 1], [1, 0.1, 0]]),
    arco: S([0, 0.690, 0.08], [4, -6, 0], [2, 14, 0], [0, 20, 0], [-2, -24, 0], [0.15, 0.48, 4, 0], [0.12, 0.2, 1], [-0.15, -0.50, -38, 0], [-0.4, 0.2, 1], cin(1, 0.70), [[-0.02, 1.15, 0.70], [-0.4, -1, 0], [0, 0.02, 1], [1, 0.1, 0]]),
    descanso: S([0, 0.545, -0.02], [12, 24, 0], [4, 8, 0], [0, -8, 0], [-4, -20, 0], [0.10, 0.20, 42, 0], [0.55, 0.3, 1], [0.00, -0.26, 12, 46, 0.13], [-0.1, -0.15, 1], [[0.05, 0.97, 0.56], [0.5, -1, 0], [0, 0.05, 1], [-1, 0.1, 0]], cin(-1, 0.56)),
    rasante: S([-0.26, 0.440, -0.03], [10, 10, 0], [6, 10, 0], [4, 14, 0], [-10, 26, 0], [0.50, 0.02, 14, 0], [0.2, 1, 0.45], [-0.42, 0.04, -40, 0], [-0.75, 0.2, 1], [[0.30, 0.56, 0.32], [0.3, -0.4, -1], [0.85, 0.10, 0.45], [0, 1, 0]], [[-0.62, 1.05, 0.06], [-0.4, -0.8, -0.6], [-0.35, 0.92, 0.1], [0, 0.1, 1]]),
    vacia: S([-0.02, 0.710, -0.10], [6, 0, 0], [2, 0, 0], [-2, 6, 0], [-2, -4, 0], [0.07, 0.26, 4, 38, 0.115], [0.08, 0.25, 1], [-0.13, -0.10, -40, 0], [-0.55, 0.2, 1], [[0.10, 1.07, 0.50], [0.4, -1, -0.1], [0, 1, 0.2], [-1, 0.1, 0]], [[-0.24, 1.04, 0.30], [-0.8, -0.8, -0.2], [0.10, 1, 0.15], [0.9, 0, 0.3]]),
    rodilla: S([-0.05, 0.905, 0], [-6, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0], [0.08, 0.20, 0, 42, 0.60], [0.1, 0.5, 1], [-0.09, 0, -16, 0], [-0.2, 0.2, 1], cin(1, 0.92), cin(-1, 0.92)),
    patada: S([-0.05, 0.905, -0.05], [-22, 0, 0], [-4, 0, 0], [8, 0, 0], [16, 0, 0], [0.05, 0.66, 0, -52, 1.36], [0, 1, 0.3], [-0.09, 0, -20, 0], [-0.2, 0.2, 1], [[0.50, 1.18, 0.06], [0.2, -1, -0.5], [1, 0.25, 0.1], [0, 0.2, 1]], [[-0.55, 1.18, 0.02], [-0.2, -1, -0.5], [-1, 0.25, 0.1], [0, 0.2, 1]]),
    saludo: S([0, 0.925, 0], [3, 0, 0], [2, 0, 0], [2, 0, 0], [6, 0, 0], [0.09, 0, 6, 0], [0.1, 0.3, 1], [-0.09, 0, -6, 0], [-0.1, 0.3, 1], [[0.075, 1.22, 0.335], [0.9, -0.55, -0.1], [-0.55, 0.80, 0.18], [-0.35, -0.1, -0.9]], [[-0.075, 1.205, 0.325], [-0.9, -0.55, -0.1], [0.85, 0.15, 0.50], [0, 1, -0.2]])
  };
  // de una postura a otra, numero por numero
  C.entre = function (A, B, k) {
    function f(a, b) {
      if (Array.isArray(a)) return a.map(function (v, i) {
        return f(v, b[i] == null ? i === 4 ? 0.088 : 0 : b[i]);
      });
      return lerp(a, b, k);
    }
    var r = {},
      n;
    for (n in A) {
      if (n[0] === '_') continue;
      var a = A[n],
        b = B[n];
      if (n === 'L' || n === 'R') {
        a = a.concat(a[4] == null ? [0.088] : []);
        b = b.concat(b[4] == null ? [0.088] : []);
      }
      r[n] = f(a, b);
      if (n === 'mL' || n === 'mR') {
        var q = giroM(a[2], a[3]).slerp(giroM(b[2], b[3]), clamp(k, 0, 1)),
          T = global.THREE,
          x = new T.Vector3(1, 0, 0).applyQuaternion(q),
          y = new T.Vector3(0, 1, 0).applyQuaternion(q);
        r[n][2] = [x.x, x.y, x.z];
        r[n][3] = [y.x, y.y, y.z];
      }
    }
    r._de = A;
    r._a = B;
    r._k = clamp(k, 0, 1);
    return r;
  };
  function giroM(d, p) {
    var T = global.THREE,
      x = norma(d),
      z = norma(ve.cruz(x, p)),
      y = ve.cruz(z, x);
    return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(x[0], x[1], x[2]), new T.Vector3(y[0], y[1], y[2]), new T.Vector3(z[0], z[1], z[2])));
  } // la mano gira por el camino corto
  C.postura = function (t, A, o) {
    var s = C.sitio([o.p[0], 0, o.p[2]], o.rumbo || 0),
      y = o.p[1] || 0,
      w = function (v) {
        return add(s.w(v[0], v[1], v[2]), [0, y, 0]);
      },
      d = function (v) {
        return norma(s.d(v[0], v[1], v[2]));
      },
      r = Math.sin(t * 1.9),
      T = o.tiembla || 0,
      q = T * Math.sin(t * 47),
      q2 = T * Math.sin(t * 39 + 1);
    var p = {
      o: w([A.o[0] + 0.004 * q, A.o[1] - (o.hunde || 0) + 0.003 * r + 0.006 * q2, A.o[2]]),
      rumbo: o.rumbo || 0,
      pelvis: A.pe,
      abdomen: A.ab,
      torax: [A.to[0] - 1.2 * r + (o.dobla || 0), A.to[1], A.to[2] + 0.7 * q],
      cuello: [2, 0, 0],
      cabeza: [A.ca[0] + (o.cab || 0), A.ca[1] + (o.gira || 0), A.ca[2]]
    };
    [['L', A.L, A.kL], ['R', A.R, A.kR]].forEach(function (n) {
      var f = n[1];
      p['pie' + n[0]] = {
        p: w([f[0], f[4] == null ? 0.088 : f[4], f[1]]),
        cab: f[3],
        gira: f[2],
        polo: d(n[2])
      };
    });
    [['L', A.mL], ['R', A.mR]].forEach(function (n) {
      var m = n[1];
      C.lleva(p, n[0], w([m[0][0], m[0][1] - (o.hunde || 0) + 0.004 * r + 0.004 * q, m[0][2]]), 1, {
        polo: d(m[1]),
        dedos: d(m[2]),
        pulgar: d(m[3])
      });
    });
    if (A._de) muneca(p, A);
    return p;
  };
  // la mano respecto del antebrazo: cuanto gira (sin dar nunca la vuelta) y hacia donde se dobla. Asi el antebrazo no pega saltos al pasar de una postura a otra
  function qM(m) {
    var T = global.THREE;
    return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(m.X[0], m.X[1], m.X[2]), new T.Vector3(m.Y[0], m.Y[1], m.Y[2]), new T.Vector3(m.Z[0], m.Z[1], m.Z[2])));
  }
  function local(A) {
    if (A._loc) return A._loc;
    var F = C.esqueleto(C.postura(0, A, {
        p: [0, 0, 0],
        rumbo: 0
      })),
      L = {},
      T = global.THREE;
    ['L', 'R'].forEach(function (n) {
      var q = qM(F['ante' + n]).invert().multiply(qM(F['mano' + n])),
        g = 2 * Math.atan2(q.y, q.w);
      if (g > Math.PI) g -= 2 * Math.PI;
      if (g < -Math.PI) g += 2 * Math.PI;
      L[n] = {
        g: g,
        s: q.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), -g))
      };
    });
    Object.defineProperty(A, '_loc', {
      value: L
    });
    return L;
  }
  function muneca(p, A) {
    var a = local(A._de),
      b = local(A._a),
      F = C.esqueleto(p),
      T = global.THREE;
    ['L', 'R'].forEach(function (n) {
      var q = qM(F['ante' + n]).multiply(a[n].s.clone().slerp(b[n].s, A._k)).multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), lerp(a[n].g, b[n].g, A._k))),
        y = new T.Vector3(0, -1, 0).applyQuaternion(q),
        z = new T.Vector3(0, 0, 1).applyQuaternion(q);
      p['brazo' + n].dedos = [y.x, y.y, y.z];
      p['brazo' + n].pulgar = [z.x, z.y, z.z];
    });
  }
  C.enCadena = function (t, L, pasa) {
    var i = 0;
    while (i < L.length - 1 && t >= L[i + 1][0]) i++;
    var A = C.KUNG[L[i][1]];
    if (i === 0) return A;
    var k = suave(0, 1, (t - L[i][0]) / (L[i][2] || pasa || 0.6));
    return k >= 1 ? A : C.entre(C.enCadena(L[i][0] - 0.001, L.slice(0, i), pasa), A, k);
  };
  C.cadena = function (t, L, o) {
    return C.postura(t, C.enCadena(t, L, o.pasa), o);
  };
  // respirar: las manos suben con el aire y bajan al soltarlo; c: segundos de una vuelta
  C.chi = function (t, o) {
    var f = (t + (o.fase || 0)) / (o.c || 5.2) * 6.2832,
      a = 0.5 - 0.5 * Math.cos(f),
      v = Math.sin(f),
      ab = Math.max(0, -v) * 0.26,
      y = lerp(0.88, 1.36, a),
      A = {
        o: [0, lerp(0.84, 0.905, a), 0],
        pe: [3, 0, 0],
        ab: [1, 0, 0],
        to: [lerp(2, -5, a), 0, 0],
        ca: [lerp(3, -5, a), 0, 0],
        L: [0.21, 0, 10, 0],
        kL: [0.3, 0.2, 1],
        R: [-0.21, 0, -10, 0],
        kR: [-0.3, 0.2, 1]
      };
    ['L', 'R'].forEach(function (n) {
      var s = n === 'L' ? 1 : -1;
      A['m' + n] = [[s * (0.13 + ab), y, 0.34 - ab * 0.45], [s * 0.9, -0.7, -0.2], [-s * (0.55 - 0.8 * Math.max(0, -v)), 0.18 + 0.25 * v, 0.62], [s * 0.2 * v - s * 0.1, 0.35 * a + 0.2, -0.75]];
    });
    return C.postura(t, A, o);
  };

  /* ---------------- el templo ---------------- */
  function techo(m, W, D, H0, R, rx, c) {
    // cuatro aguas con las puntas hacia arriba
    var F = function (lado, a, b) {
        var hx = rx + (W / 2 - rx) * b,
          y = H0 + R * Math.pow(1 - b, 1.55) + 0.85 * Math.pow(Math.abs(a), 5) * b * b;
        return lado === 0 ? [a * hx, y, b * D] : lado === 1 ? [-a * hx, y, -b * D] : lado === 2 ? [hx, y, -a * b * D] : [-hx, y, a * b * D];
      },
      l,
      i,
      j;
    for (l = 0; l < 4; l++) {
      (function (l) {
        C.lamina(m, 30, 12, function (a, b) {
          return F(l, a * 2 - 1, b);
        }, c, 0);
        C.lamina(m, 30, 12, function (a, b) {
          return F(l, 1 - a * 2, b);
        }, c, 0);
        C.lamina(m, 24, 6, function (a, b) {
          return add(F(l, a * 2 - 1, b), [0, -0.16, 0]);
        }, 0x5C241E, 0);
        C.lamina(m, 24, 6, function (a, b) {
          return add(F(l, 1 - a * 2, b), [0, -0.16, 0]);
        }, 0x5C241E, 0);
      })(l);
      var n = Math.round((l < 2 ? W : 2 * D) / 0.42),
        ct = C.tonoL(c, 0.80);
      for (i = 0; i <= n; i++) {
        var a = i / n * 2 - 1,
          L = [];
        for (j = 0; j <= 8; j++) L.push(add(F(l, a, j / 8), [0, 0.035, 0]));
        m.tubo(L, 0.058, ct, 0, 6);
      }
      var E = [];
      for (i = 0; i <= 28; i++) E.push(add(F(l, i / 14 - 1, 1), [0, -0.05, 0]));
      m.tubo(E, 0.085, C.tonoL(c, 0.62), 0, 8);
    }
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (s) {
      var L = [];
      for (j = 0; j <= 10; j++) {
        var b = j / 10,
          q = F(0, 1, b);
        L.push([q[0] * s[0], q[1] + 0.10, q[2] * s[1]]);
      }
      m.tubo(L, 0.115, C.tonoL(c, 0.70), 0, 10);
    });
    m.tubo([[-rx - 0.1, H0 + R + 0.12, 0], [0, H0 + R + 0.10, 0], [rx + 0.1, H0 + R + 0.12, 0]], 0.19, C.tonoL(c, 0.70), 0, 12);
    [-1, 1].forEach(function (s) {
      m.tubo([[s * rx, H0 + R + 0.1, 0], [s * (rx + 0.12), H0 + R + 0.5, 0], [s * (rx - 0.14), H0 + R + 0.82, 0]], function (u) {
        return lerp(0.17, 0.05, u);
      }, C.tonoL(c, 0.70), 0, 10);
    });
  }
  G.templo = function (ob, id, p, ry, o) {
    o = Object.assign({
      w: 17,
      d: 7.4,
      h: 4.3,
      base: 1.05,
      gradas: 5.2,
      dos: true
    }, o || {});
    var M = C.Mt(p, ry),
      g = 'tem' + [o.w, o.d, o.h, o.base, o.dos].join('_');
    pon(ob, id + 'c', function () {
      var m = new C.Malla(),
        W = o.w,
        D = o.d,
        B = o.base,
        Hh = o.h,
        V = function (a, b, h, e, c, t) {
          m.viga(a, b, h, e, typeof c === 'number' ? C.colorL(c) : c, t || 0, U);
        },
        i,
        n = Math.round(W / 2.9),
        z1 = D / 2 - 0.55;
      V([0, B / 2, -D / 2 - 0.5], [0, B / 2, D / 2 + 0.9], W / 2 + 0.7, B / 2, 0xA8A294);
      V([0, B - 0.05, -D / 2 - 0.55], [0, B - 0.05, D / 2 + 0.96], W / 2 + 0.78, 0.07, 0xC4BEAE);
      var ng = Math.round(B / 0.175);
      for (i = 0; i < ng; i++) V([0, B - (i + 0.5) * B / ng, D / 2 + 0.9 + i * 0.34], [0, B - (i + 0.5) * B / ng, D / 2 + 1.24 + i * 0.34], o.gradas / 2, B / ng / 2, i % 2 ? 0xB8B2A2 : 0xACA696);
      [-1, 1].forEach(function (s) {
        m.viga([s * (o.gradas / 2 + 0.24), B + 0.02, D / 2 + 0.85], [s * (o.gradas / 2 + 0.24), 0.06, D / 2 + 1.05 + ng * 0.34], 0.24, 0.14, C.colorL(0xC4BEAE), 0, U);
      });
      V([0, B + Hh / 2, -D / 2 + 0.4], [0, B + Hh / 2, z1 - 1.5], W / 2 - 0.4, Hh / 2, ROJO);
      for (i = 0; i <= n; i++) {
        var x = lerp(-W / 2 + 0.45, W / 2 - 0.45, i / n);
        m.tubo([[x, B, z1], [x, B + Hh / 2, z1], [x, B + Hh, z1]], 0.20, C.colorL(0xB23428), 0, 16);
        m.tubo([[x, B, z1], [x, B + 0.12, z1], [x, B + 0.22, z1]], 0.29, C.colorL(0xC4BEAE), 0, 14);
        V([x, B + Hh - 0.25, z1 - 0.05], [x, B + Hh - 0.25, z1 + 0.42], 0.13, 0.13, 0x2D6E8A);
      }
      for (i = 0; i < n; i++) {
        var a = lerp(-W / 2 + 0.45, W / 2 - 0.45, i / n),
          b = lerp(-W / 2 + 0.45, W / 2 - 0.45, (i + 1) / n),
          xm = (a + b) / 2,
          hw = (b - a) / 2 - 0.30,
          zz = z1 - 1.46,
          j,
          k2;
        V([xm, B + 1.55, zz], [xm, B + 1.55, zz + 0.05], hw, 1.45, 0x6E1F1A);
        for (j = 0; j < 2; j++) {
          var xc = xm + (j - 0.5) * hw;
          V([xc, B + 0.62, zz + 0.05], [xc, B + 0.62, zz + 0.09], hw * 0.44, 0.45, 0x8E2B22);
          V([xc, B + 2.05, zz + 0.05], [xc, B + 2.05, zz + 0.07], hw * 0.44, 0.84, 0x2A1714);
          for (k2 = 0; k2 < 4; k2++) V([xc + (k2 - 1.5) * hw * 0.22, B + 2.05, zz + 0.07], [xc + (k2 - 1.5) * hw * 0.22, B + 2.05, zz + 0.10], 0.022, 0.84, 0xB23428);
          for (k2 = 0; k2 < 6; k2++) V([xc, B + 1.32 + k2 * 0.29, zz + 0.07], [xc, B + 1.32 + k2 * 0.29, zz + 0.10], hw * 0.44, 0.020, 0xB23428);
        }
      }
      V([0, B + Hh - 0.18, z1 - 0.12], [0, B + Hh - 0.18, z1 + 0.12], W / 2 - 0.25, 0.20, 0x2D6E8A);
      V([0, B + Hh + 0.09, z1 - 0.16], [0, B + Hh + 0.09, z1 + 0.18], W / 2 - 0.15, 0.08, 0xD9A93A);
      for (i = 0; i < n * 3; i++) {
        var xb = lerp(-W / 2 + 0.6, W / 2 - 0.6, (i + 0.5) / (n * 3));
        V([xb, B + Hh - 0.18, z1 + 0.12], [xb, B + Hh - 0.18, z1 + 0.15], 0.22, 0.11, i % 2 ? 0xD9A93A : 0x3E8E62);
      }
      V([0, B + Hh - 0.62, z1 + 0.13], [0, B + Hh - 0.62, z1 + 0.20], 1.25, 0.34, 0x17181B);
      V([0, B + Hh - 0.62, z1 + 0.12], [0, B + Hh - 0.62, z1 + 0.18], 1.33, 0.42, 0xD9A93A);
      if (o.dos) V([0, B + Hh + 1.55, -1.5], [0, B + Hh + 1.55, 1.5], W * 0.36, 0.75, ROJO);
      return m.geo();
    }, M, {
      g: g + 'c',
      linea: 0.0013
    });
    pon(ob, id + 't', function () {
      var m = new C.Malla();
      techo(m, o.w + 3.0, o.d / 2 + 1.7, o.base + o.h + 0.12, o.dos ? 1.35 : 2.1, o.w * (o.dos ? 0.36 : 0.30), TEJA);
      if (o.dos) techo(m, o.w * 0.86 + 1.6, 3.4, o.base + o.h + 2.35, 2.0, o.w * 0.28, TEJA);
      return m.geo();
    }, M, {
      g: g + 't',
      linea: 0.0012
    });
    var S0 = o.cartel;
    if (S0) C.ponSenal(ob, id + 's', S0, add(p, [Math.sin(ry * C.G2R) * (o.d / 2 - 0.33), o.base + o.h - 1.0, Math.cos(ry * C.G2R) * (o.d / 2 - 0.33)]), ry);
  };
  G.incensario = function (ob, id, p) {
    pon(ob, id, function () {
      var L = [P.torno([[0.0, 0.60], [0.40, 0.62], [0.56, 0.82], [0.58, 1.02], [0.50, 1.16], [0.56, 1.24], [0.50, 1.25], [0.42, 1.12], [0.0, 1.10]], 0x6E5A34, 3)];
      [0, 1, 2].forEach(function (i) {
        var a = i * 2.094;
        L.push(P.cil(0.075, 0.055, 0.62, 0x6E5A34, 3, [Math.sin(a) * 0.36, 0.31, Math.cos(a) * 0.36], null, 14));
      });
      [-1, 1].forEach(function (s) {
        L.push(P.caja(0.07, 0.34, 0.16, 0x6E5A34, 3, [s * 0.56, 1.34, 0]));
      });
      [-0.16, -0.05, 0.06, 0.17].forEach(function (x, i) {
        L.push(P.cil(0.010, 0.010, 0.42, 0xB23428, 0, [x, 1.32, 0.05 * (i % 2)], null, 8));
        L.push(P.bola ? P.cil(0.014, 0.014, 0.03, 0xFF9A3A, 7, [x, 1.54, 0.05 * (i % 2)], null, 8) : null);
      });
      return C.juntar(L.filter(Boolean));
    }, C.Mt(p, 0), {
      linea: 0.0014,
      g: 'incen'
    });
  };
  G.pagoda = function (ob, id, p, n, k) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        y = 0,
        c = C.colorL(0xA89A84),
        o8 = function (r, h0, h1, r2, co) {
          for (var j = 0; j < 8; j++) {
            var a = (j + 0.5) * 0.7854,
              b = a + 0.7854,
              q = [[a, r, h0], [b, r, h0], [b, r2, h1], [a, r2, h1]].map(function (v) {
                return m.v([Math.sin(v[0]) * v[1], v[2], Math.cos(v[0]) * v[1]], norma([Math.sin((a + b) / 2), (r - r2) * 0.8, Math.cos((a + b) / 2)]), co, 0);
              });
            m.cuad(q[0], q[1], q[2], q[3]);
          }
        };
      o8(1.35, 0, 0.7, 1.30, C.colorL(0x8C8272));
      y = 0.7;
      for (i = 0; i < n; i++) {
        var r = 1.08 - i * 0.085,
          h = 1.25 - i * 0.10;
        o8(r, y, y + h, r * 0.97, c);
        o8(r, y + h - 0.02, y + h + 0.14, r + 0.34, C.tonoL(0xA89A84, 0.8));
        o8(r + 0.34, y + h + 0.14, y + h + 0.32, r * 0.85, C.colorL(0x6E6A62));
        y += h + 0.30;
      }
      o8(0.42, y, y + 0.35, 0.30, c);
      m.tubo([[0, y + 0.3, 0], [0, y + 0.8, 0], [0, y + 1.3, 0]], function (u) {
        return lerp(0.22, 0.03, u);
      }, C.colorL(0x8C8272), 0, 10);
      return m.geo();
    }, C.Mt(p, p[0] * 37 % 45, k || 1), {
      g: 'pagoda' + n,
      linea: 0.0012
    });
  };
  // el caballo, quieto, con su manta (el lomo a 1,42 m; mira a +z)
  G.caballo = function (ob, id, M) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        a = C.colorL(0x8A5532),
        b = C.tonoL(0x8A5532, 0.82),
        n = C.colorL(0x241A16),
        B = function (p, r, s, col, ey, ru) {
          C.bulto(m, p, r, s, col, 2, {
            d: 3,
            ru: ru == null ? 0.03 : ru,
            ey: ey || 0.9
          });
        };
      m.tubo([[0, 1.10, -0.78], [0, 1.14, -0.60], [0, 1.12, -0.2], [0, 1.10, 0.2], [0, 1.14, 0.52], [0, 1.18, 0.70]], function (u) {
        return 0.30 - 0.16 * Math.pow(Math.abs(u - 0.5) * 2, 5) + 0.02 * Math.cos(u * 6.28);
      }, a, 2, 28);
      B([0, 1.16, -0.56], 0.315, 1, a, 0.98);
      B([0, 1.12, 0.50], 0.29, 2, a, 1.02);
      m.tubo([[0, 1.18, 0.55], [0, 1.46, 0.80], [0, 1.76, 1.02], [0, 1.90, 1.12]], function (u) {
        return lerp(0.24, 0.115, u);
      }, a, 2, 20);
      m.tubo([[0, 1.92, 1.06], [0, 1.86, 1.22], [0, 1.72, 1.42], [0, 1.62, 1.55]], function (u) {
        return lerp(0.130, 0.072, u) + 0.012 * Math.sin(u * 3.14);
      }, a, 2, 18);
      B([0, 1.615, 1.555], 0.078, 5, b, 0.95);
      m.tubo([[0, 1.965, 1.12], [0, 1.88, 1.28], [0, 1.76, 1.44]], function (u) {
        return 0.030;
      }, C.colorL(BL), 2, 10);
      [1, -1].forEach(function (s) {
        m.tubo([[s * 0.06, 1.98, 1.02], [s * 0.075, 2.08, 1.02], [s * 0.065, 2.16, 1.04]], function (u) {
          return lerp(0.036, 0.008, u);
        }, a, 2, 8);
        C.bulto(m, [s * 0.108, 1.86, 1.20], 0.021, 7, n, 12, {
          d: 2,
          ru: 0,
          ey: 1
        });
        C.bulto(m, [s * 0.042, 1.625, 1.615], 0.012, 8, n, 0, {
          d: 2,
          ru: 0,
          ey: 1
        });
      });
      [[0.17, 0.50, 0], [-0.17, 0.52, 0], [0.18, -0.58, 1], [-0.18, -0.60, 1]].forEach(function (q, i) {
        var tr = q[2];
        m.tubo([[q[0], 1.05, q[1]], [q[0], 0.62, q[1] + (tr ? 0.05 : 0.01)], [q[0], 0.50, q[1] + (tr ? -0.05 : 0.0)], [q[0], 0.16, q[1] + (tr ? -0.04 : 0)], [q[0], 0.07, q[1] + 0.02]], function (u) {
          return u < 0.3 ? lerp(0.135, 0.072, u / 0.3) : lerp(0.066, 0.046, (u - 0.3) / 0.7);
        }, a, 2, 14);
        m.tubo([[q[0], 0.09, q[1] + 0.02], [q[0], 0.045, q[1] + 0.03], [q[0], 0.0, q[1] + 0.045]], function (u) {
          return lerp(0.052, 0.070, u);
        }, n, 0, 14);
      });
      for (var i = 0; i < 26; i++) {
        var u = i / 25,
          c = [0.02 * Math.sin(i * 2.4), lerp(1.40, 1.99, u) + 0.05, lerp(0.56, 1.03, u) - 0.07];
        m.tubo([c, add(c, [0.05 * (i % 2 ? 1 : -1), -0.06, -0.10]), add(c, [0.10 * (i % 2 ? 1 : -1), -0.22, -0.09])], function (v) {
          return lerp(0.036, 0.010, v);
        }, n, 2, 7);
      }
      for (i = 0; i < 9; i++) {
        var h = (i - 4) * 0.014;
        m.tubo([[0, 1.26, -0.86], [h, 1.18, -1.04], [h * 2.4, 0.86, -1.10 - 0.01 * (i % 3)], [h * 2, 0.52, -1.04]], function (v) {
          return lerp(0.034, 0.012, v);
        }, n, 2, 7);
      }
      m.tubo([[0, 1.13, -0.34], [0, 1.125, 0], [0, 1.13, 0.30]], function () {
        return 0.318;
      }, C.colorL(RO), 2, 30);
      [-0.33, 0.29].forEach(function (z) {
        m.tubo([[0, 1.13, z - 0.018], [0, 1.13, z], [0, 1.13, z + 0.018]], function () {
          return 0.323;
        }, C.colorL(AM), 2, 30);
      });
      return m.geo();
    }, M, {
      g: 'caballoTem',
      linea: 0.0015
    });
  };

  /* ---------------- el patio ---------------- */
  var ALT = function (x, z) {
      var r = Math.max(Math.abs(x) - 17, z - 15, -z - 27);
      return r <= 0 ? -0.06 : -0.06 + 0.05 * Math.pow(r, 1.4) * (0.7 + 0.6 * C.fbm(x * 0.03, z * 0.03, 3));
    },
    CAR = null;
  C.TEMPLO = {
    alto: ALT,
    lugar: function (o) {
      return Object.assign({
        alto: ALT,
        centro: [0, 0],
        rumbo: 0,
        largo: [-12, 12],
        ancho: [-12, 12],
        paso: 0.8,
        lejos: 900,
        arena: 0x7E8A54,
        arena2: 0x9A9468,
        ondas: 0,
        vuela: 0,
        suelo: 'pasto'
      }, o || {});
    }
  };
  G.montes = function (ob) {
    pon(ob, 'teCor', function () {
      return C.cordillera({
        r0: 190,
        r1: 760,
        desde: -180,
        hasta: 180,
        base: -22,
        alto: 80,
        sem: 5,
        n: 420,
        k: 40,
        nieve: -1,
        roca: [0x56684A, 0x9A9C84],
        picos: [[176, 430, 230, 120, 1.4], [150, 460, 190, 120, 1.2], [205, 450, 210, 130, 1.3], [232, 430, 160, 120], [120, 420, 170, 120], [0, 480, 190, 150], [40, 460, 170, 140], [-45, 470, 180, 150], [90, 440, 170, 130], [-90, 450, 190, 130]]
      });
    }, null, L0);
  };
  G.patioTemplo = function (ob, t, o) {
    o = o || {};
    CAR = CAR || C.senal('teCar', [['TOR', 0.42, '#D9A93A', '', 0.5]], 2.2, 0.56, {
      fondo: '#17181B',
      borde: '#D9A93A',
      y: 0,
      postes: false,
      poste: 0x17181B
    });
    pon(ob, 'teLajas', function () {
      var m = new C.Malla(),
        i,
        j;
      m.viga([0, -0.03, -9 * 1.28], [0, -0.03, 11 * 1.28], 13 * 1.28, 0.012, C.colorL(0x6E6656), 0, U);
      for (i = -13; i < 13; i++) for (j = -9; j < 11; j++) {
        var s = i * 17 + j * 31,
          k = 0.88 + 0.20 * azar(s),
          h = 0.008 * azar(s + 3);
        m.viga([(i + 0.5) * 1.28, -0.03 + h / 2, j * 1.28 + 0.012], [(i + 0.5) * 1.28, -0.03 + h / 2, (j + 1) * 1.28 - 0.012], 0.628, 0.03 + h / 2, C.tonoL(azar(s + 7) < 0.25 ? 0xB9AC94 : 0xA9A696, k), 0, U);
      }
      return m.geo();
    }, ID, {
      linea: 0,
      sombra: false
    });
    G.templo(ob, 'teA', [0, 0, -16.5], 0, {
      cartel: CAR
    });
    G.templo(ob, 'teB', [-17.5, 0, -2], 90, {
      w: 13,
      d: 5.4,
      h: 3.3,
      base: 0.55,
      gradas: 3.2,
      dos: false
    });
    G.templo(ob, 'teC', [17.5, 0, -2], -90, {
      w: 13,
      d: 5.4,
      h: 3.3,
      base: 0.55,
      gradas: 3.2,
      dos: false
    });
    G.incensario(ob, 'teI', [0, 0, -7.6]);
    pon(ob, 'teFar', function () {
      var m = new C.Malla();
      for (var i = 0; i < 6; i++) {
        var x = [-5.9, -3.2, 3.2, 5.9, -8.0, 8.0][i],
          y = 3.55,
          z = -13.0;
        C.bulto(m, [x, y, z], 0.33, i, C.colorL(0xE2352A), 7, {
          d: 3,
          ru: 0,
          ey: 0.86
        });
        m.tubo([[x, y + 0.27, z], [x, y + 0.31, z], [x, y + 0.35, z]], 0.15, C.colorL(0xD9A93A), 12, 12);
        m.tubo([[x, y - 0.35, z], [x, y - 0.31, z], [x, y - 0.27, z]], 0.15, C.colorL(0xD9A93A), 12, 12);
        m.tubo([[x, y - 0.35, z], [x, y - 0.5, z], [x, y - 0.75, z]], 0.035, C.colorL(0xD9A93A), 2, 8);
        m.tubo([[x, y + 0.3, z], [x, y + 0.7, z], [x, y + 1.6, z]], 0.012, C.colorL(NE), 0, 6);
      }
      return m.geo();
    }, ID, {
      linea: 0.0012
    });
    pon(ob, 'teMur', function () {
      var m = new C.Malla(),
        T = [[[-17, 15], [-3, 15]], [[3, 15], [17, 15]], [[-17, 8], [-17, 15]], [[17, 8], [17, 15]], [[-17, -25], [-17, -12]], [[17, -25], [17, -12]]];
      T.forEach(function (q) {
        var a = q[0],
          b = q[1];
        m.viga([a[0], 1.2, a[1]], [b[0], 1.2, b[1]], 0.18, 1.2, C.colorL(0xA5372C), 0, U);
        m.viga([a[0], 2.46, a[1]], [b[0], 2.46, b[1]], 0.36, 0.08, C.colorL(TEJA), 0, U);
        m.viga([a[0], 0.18, a[1]], [b[0], 0.18, b[1]], 0.24, 0.24, C.colorL(0xA8A294), 0, U);
      });
      return m.geo();
    }, ID, {
      linea: 0.0013
    });
    pon(ob, 'teArb', function () {
      return C.arboles([[-10.8, -10.4, 6.8, 1], [10.8, -10.6, 7.2, 2], [-22, 11, 7.5, 3], [22, 10, 8, 4], [-21, -21, 9, 5], [21, -22, 9.4, 6], [-13, -27, 10, 7], [13, -27, 9.8, 8], [-26, -9, 9, 9], [27, -10, 9, 10], [-9, 20, 8, 11], [10, 21, 8.6, 12], [-28, 2, 9, 13], [28, 3, 9, 14]], ALT, {
        tonos: [0x4E8038, 0x6A9A42, 0x3C6E34, 0x86A648]
      });
    }, ID, {
      linea: 0.0011
    });
    if (o.montes !== false) G.montes(ob);
  };
  C.humoInc = function (e, t, p, k) {
    C.hilo(e, add(p || [0, 0, -7.6], [0, 1.5, 0]), t, {
      n: 60,
      alto: 3.2,
      tam: 0.07,
      a: 0.20 * (k || 1)
    });
  };
  // las hojas que caen
  C.hojas = function (e, t, p, n) {
    for (var i = 0; i < (n || 26); i++) {
      var v = 0.42 + 0.2 * azar(i),
        c = t * v / 4.2 + azar(i * 3),
        k = Math.floor(c),
        f = c - k,
        x = p[0] + (azar(k * 7 + i) - 0.5) * 11 + 0.6 * Math.sin(t * 1.3 + i),
        z = p[2] + (azar(k * 11 + i * 2) - 0.5) * 11;
      e(x + f * 1.4, p[1] + 4.2 * (1 - f), z, 0.030 + 0.014 * azar(i * 5), t * 2 + i, 1.5, 2, i, i % 3 ? 0.80 : 0.86, i % 3 ? 0.62 : 0.40, 0.20, 0.95 * Math.min(1, f * 8, (1 - f) * 8));
    }
  };
  function luz(b, s, m) {
    return Object.assign({}, b, {
      sol: s
    }, m || {}, {
      cielo: Object.assign({}, b.cielo, (m || {}).cielo || {})
    });
  }
  LUZ.templo = luz(LUZ.dia, [-0.50, 0.58, 0.60], {
    solC: 0xFFF0D4,
    solK: 1.90,
    amb: 0xA6C2E4,
    ambK: 0.60,
    dens: 0.0020,
    niebla: 0xCBD9DE,
    nieblaSol: 0xF6ECD6,
    cielo: {
      alto: 0x4C8AC2,
      medio: 0x9CC2DA,
      bajo: 0xDDE7E6,
      nubes: 0.45
    }
  });
  LUZ.temploAlba = luz(LUZ.dorada, [0.66, 0.24, 0.58], {
    solC: 0xFFC890,
    solK: 2.05,
    dens: 0.0042,
    niebla: 0xE4CDB6,
    nieblaSol: 0xFFDCA8
  });
  LUZ.temploTarde = luz(LUZ.dorada, [-0.74, 0.30, 0.50], {
    solC: 0xFFC27E,
    solK: 2.1,
    dens: 0.0032,
    niebla: 0xDFC4AC,
    nieblaSol: 0xFFD698
  });
})(window);
