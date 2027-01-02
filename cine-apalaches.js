/* GENERADO por compilar.js desde cine-apalaches.jsx — no editar a mano. */
/* ============================================================
   EL BOSQUE DE TENNESSEE (diciembre de 2026): arboles pelados de marzo, hojarasca, zarzas y un porton amarillo, para el estilo cine.
     C.APA.monte | campo (con el porton) | claro | quebrada  ->  { luz, lugar, obj(ob, t) }      alto en C.APA.alto.<lugar>
     piezas: G.porton(ob, id, p)   G.libroBosque(ob, id, M, abre, pag)   G.paginaB(ob, id, M)   G.arrancaHoja(ob, id, MB, MH, alza, rompe) la hoja que se rasga del lomo   G.caracola(ob, id, M)   G.maquetaB(ob, id, p, v)
     C.frontal(F, k)   la luz de la linterna de la cabeza (para luces)     C.hojarascaV(e, t, c)   hojas secas que caen
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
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
    ID = null,
    L0 = {
      linea: 0,
      sombra: false
    },
    col = function (h) {
      return C.colorL(h);
    };
  var AM = 0xFFC800,
    NE = 0x17181B,
    MAR = [0x9A6A3E, 0xB07C46, 0x7E5230, 0xC09258, 0x8C5A34, 0xA8703A];
  var A = {
    // la ladera sube hacia +z
    monte: function (x, z) {
      return 0.52 * z + 0.30 * (C.fbm(x / 3.2 + 4, z / 3.2, 3) - 0.5) + 0.06 * (C.fbm(x / 0.8, z / 0.8 + 3, 2) - 0.5) - 0.05 * x;
    },
    campo: function (x, z) {
      var d = Math.max(0, Math.abs(x) - 2.0),
        a = Math.max(0, Math.sqrt(x * x + z * z) - 15);
      return 0.10 * (C.fbm(x / 2.6 + 9, z / 2.6, 3) - 0.5) * Math.min(1, d) + 0.03 * (C.fbm(x / 0.9, z / 0.9 + 2, 2) - 0.5) + 0.006 * a * a / (1 + a * a / 900);
    },
    quebrada: function (x, z) {
      var d = Math.abs(z);
      return -0.9 + 1.25 * suave(0.75, 2.0, d) + 0.42 * Math.max(0, d - 1.9) + 0.14 * (C.fbm(x / 1.4 + 1, z / 1.4 + 6, 3) - 0.5) * suave(0.5, 1.5, d);
    }
  };

  /* ---------------- la vegetacion ---------------- */
  function pelados(L, alto) {
    var m = new C.Malla();
    L.forEach(function (q, i) {
      var s = q[3] * 5.3 + 1,
        h = q[2],
        r = 0.05 + 0.013 * h + 0.05 * azar(s),
        x = q[0],
        z = q[1],
        y = alto(x, z) - 0.3,
        dx = 0.9 * (azar(s + 1) - 0.5),
        dz = 0.9 * (azar(s + 2) - 0.5),
        T = function (u) {
          return [x + dx * u * u + 0.10 * Math.sin(u * 5 + s), y + h * u, z + dz * u * u + 0.10 * Math.cos(u * 4 + s)];
        },
        c = C.tonoL([0x6E6258, 0x5C5048, 0x80756A, 0x4E443C][i % 4], 0.85 + 0.3 * azar(s + 3)),
        j,
        n = q[4] ? 5 : 10;
      m.tubo([T(0), T(0.12), T(0.3), T(0.5), T(0.72), T(1)], function (u) {
        return r * (1.6 * Math.pow(1 - u, 14) + 1.0 - 0.82 * u);
      }, c, 9, q[4] ? 6 : 9);
      for (j = 0; j < n; j++) {
        var u0 = 0.30 + 0.62 * j / n,
          a = j * 2.4 + s,
          l = h * (0.34 - 0.22 * u0) * (0.7 + 0.6 * azar(s + j)),
          a0 = T(u0),
          d = [Math.cos(a), 0.55 + 0.5 * azar(s + j * 3), Math.sin(a)],
          p1 = add(a0, mul(d, l * 0.5)),
          p2 = add(add(a0, mul(d, l)), [0, l * 0.22, 0]),
          rr = r * (0.42 - 0.26 * u0);
        m.tubo([a0, p1, p2], function (v) {
          return rr * (1 - 0.85 * v);
        }, c, 9, 5);
        if (!q[4]) for (var k = 0; k < 3; k++) {
          var b = a + (k - 1) * 1.0,
            q0 = mez(p1, p2, k * 0.4),
            dd = [Math.cos(b), 0.7, Math.sin(b)];
          m.tubo([q0, add(q0, mul(dd, l * 0.18)), add(q0, add(mul(dd, l * 0.40), [0, l * 0.06, 0]))], function (v) {
            return rr * 0.42 * (1 - 0.9 * v);
          }, c, 9, 3);
        }
      }
    });
    return m.geo();
  }
  // las zarzas: varas que salen del piso, se arquean y vuelven a caer, con espinas y alguna hoja
  function zarzas(L, alto) {
    var m = new C.Malla();
    L.forEach(function (q, i) {
      var n = 8,
        j,
        k;
      for (j = 0; j < n; j++) {
        var s = q[3] * 7.7 + j * 3.1,
          a = azar(s) * 6.283,
          l = q[2] * (0.8 + 0.9 * azar(s + 1)),
          h = q[2] * (0.55 + 0.6 * azar(s + 2)),
          x = q[0] + 0.25 * (azar(s + 3) - 0.5),
          z = q[1] + 0.25 * (azar(s + 4) - 0.5),
          y = alto(x, z) - 0.03,
          V = [],
          c = C.tonoL([0x7A3A30, 0x6A4A30, 0x8A4A38][j % 3], 0.8 + 0.4 * azar(s + 5));
        for (k = 0; k <= 7; k++) {
          var u = k / 7,
            X = x + Math.cos(a + 0.5 * u) * l * u,
            Z = z + Math.sin(a + 0.5 * u) * l * u;
          V.push([X, Math.max(alto(X, Z) + 0.02, y + h * 2.6 * u * (1.12 - u) * (1.1 - 0.35 * u)), Z]);
        }
        m.tubo(V, function (v) {
          return 0.0075 * (1 - 0.6 * v);
        }, c, 9, 4);
        for (k = 0; k < 14; k++) {
          var g = k / 14 * 6.8,
            e = Math.floor(g),
            w = mez(V[e], V[e + 1], g - e),
            an = k * 2.4 + s,
            d = [Math.cos(an) * 0.022, 0.012 * Math.sin(k * 1.9), Math.sin(an) * 0.022],
            N = norma(d),
            t = [0, 0.006, 0];
          m.tri(m.v(add(w, t), N, c, 9), m.v(sub(w, t), N, c, 9), m.v(add(w, d), N, c, 9));
          m.tri(m.v(sub(w, t), N, c, 9), m.v(add(w, t), N, c, 9), m.v(add(w, d), N, c, 9));
          if (k % 3 === 1) hoja(m, add(w, mul(d, 1.4)), 0.040 + 0.02 * azar(an), an, col([0x6E7A34, 0x8A6A30, 0x566A2C][k % 3]), 0.6);
        }
      }
    });
    return m.geo();
  }
  function hoja(m, p, s, a, c, inc) {
    var x = [Math.cos(a) * s, 0.3 * s * inc, Math.sin(a) * s],
      z = [-Math.sin(a) * s * 0.55, inc * s * 0.55, Math.cos(a) * s * 0.55],
      N = norma([inc * 0.4 * Math.sin(a), 1, inc * 0.4 * Math.cos(a)]),
      v = function (i, j) {
        return m.v(add(p, add(mul(x, i), mul(z, j))), N, c, 10, 1);
      },
      b = v(-1, 0),
      d = v(1, 0),
      e = v(0.1, 1),
      f = v(0.1, -1);
    m.tri(b, e, d);
    m.tri(b, d, f);
    m.tri(b, d, e);
    m.tri(b, f, d);
  }
  function hojarasca(n, sem, x0, x1, z0, z1, alto) {
    var m = new C.Malla();
    for (var i = 0; i < n; i++) {
      var x = lerp(x0, x1, azar(sem + i * 1.31)),
        z = lerp(z0, z1, azar(sem + i * 2.17)),
        s = 0.030 + 0.040 * azar(i * 3.7),
        c = C.tonoL(MAR[Math.floor(azar(i * 5.1) * 6)], 0.75 + 0.5 * azar(i * 7.3));
      hoja(m, [x, alto(x, z) + 0.010 + 0.014 * azar(i), z], s, azar(i * 9.1) * 6.283, c, 0.5 * azar(i * 4.3));
    }
    return m.geo();
  }
  function lado(i, s, lib, an, l0, l1) {
    var k = azar(i * 1.7 + s) < 0.5 ? -1 : 1;
    return [k * (lib + an * Math.pow(azar(i * 2.3 + s), 1.25)), lerp(l0, l1, azar(i * 3.1 + s))];
  }
  function bosqueA(ob, id, alto, o) {
    o = Object.assign({
      libre: 1.5,
      l0: -16,
      l1: 26,
      zarza: 1,
      eje: 'z'
    }, o || {});
    var pt = function (i, s, lib, an, a, b) {
      var q = lado(i, s, lib, an, a, b);
      return o.eje === 'x' ? [q[1], q[0]] : q;
    };
    pon(ob, id + 'ar', function () {
      var L = [],
        i,
        q;
      for (i = 0; i < 62; i++) {
        q = pt(i, 3, o.libre + 0.4, 15, o.l0, o.l1);
        L.push([q[0], q[1], 9 + 6 * azar(i * 5), i, 0]);
      }
      for (i = 0; i < 90; i++) {
        q = pt(i, 13, 9, 34, o.l0 - 14, o.l1 + 26);
        L.push([q[0], q[1], 10 + 7 * azar(i * 5), i + 90, 1]);
      }
      return pelados(L, alto);
    }, ID, {
      linea: 0.0010
    });
    pon(ob, id + 'pi', function () {
      var L = [],
        i,
        q;
      for (i = 0; i < 26; i++) {
        q = pt(i, 23, o.libre + 5, 26, o.l0 - 6, o.l1 + 16);
        L.push([q[0], q[1], 6 + 5 * azar(i * 5), i]);
      }
      return C.bosque(L, alto, {
        lod: 0
      });
    }, ID, {
      linea: 0.0010
    });
    pon(ob, id + 'ho', function () {
      return hojarasca(o.hojas || 9000, 7, -9, 9, Math.max(-10, o.l0), Math.min(14, o.l1), alto);
    }, ID, L0);
    pon(ob, id + 'pd', function () {
      return C.piedras(C.regar(60, 11, -9, 9, -12, 16, 0.10, 0.55, function (x, z) {
        return Math.abs(o.eje === 'x' ? z : x) < 1.1;
      }), alto, {
        tonos: [0x6E7268, 0x868A7C, 0x5A5E54]
      });
    }, ID, {
      linea: 0.0010
    });
    if (o.zarza) pon(ob, id + 'za', function () {
      var L = [],
        i,
        q;
      for (i = 0; i < 70 * o.zarza; i++) {
        q = pt(i, 31, o.zL || o.libre * 0.55, 5, -9, 13);
        L.push([q[0], q[1], 0.6 + 0.5 * azar(i * 5), i]);
      }
      return zarzas(L, alto);
    }, ID, {
      linea: 0
    });
    pon(ob, id + 'he', function () {
      var L = [],
        i,
        q;
      for (i = 0; i < 26; i++) {
        q = pt(i, 41, o.libre * 0.8, 6, -10, 14);
        L.push([q[0], q[1], 0.45 + 0.3 * azar(i * 5), i]);
      }
      return C.helechos(L, alto);
    }, ID, L0);
  }
  function sierra(ob, id, d, al, t) {
    pon(ob, id, function () {
      return C.montanas({
        dist: d || 420,
        alto: al || 95,
        sem: 5,
        desde: -180,
        hasta: 180,
        tonos: t || [0x5E6A5C, 0x8A9484],
        n: 420,
        hunde: 8
      });
    }, null, L0);
  }

  /* ---------------- las piezas ---------------- */
  // el porton amarillo: un tubo largo con su poste; se sale y se llega tocandolo. Va a lo largo de x en p
  G.porton = function (ob, id, p) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        a = col(AM),
        i;
      m.tubo([[-1.9, 0.98, 0], [0, 0.98, 0], [1.9, 0.98, 0]], 0.055, a, 12, 16);
      m.tubo([[-1.9, 0.42, 0], [0, 0.42, 0], [1.9, 0.42, 0]], 0.042, a, 12, 14);
      [-1.9, -0.95, 0, 0.95, 1.9].forEach(function (x) {
        m.tubo([[x, 0.42, 0], [x, 0.7, 0], [x, 0.98, 0]], 0.040, a, 12, 12);
      });
      [-2.12, 2.12].forEach(function (x) {
        m.tubo([[x, -0.3, 0], [x, 0.5, 0], [x, 1.22, 0]], 0.085, a, 12, 16);
        m.tubo([[x, 1.20, 0], [x, 1.23, 0], [x, 1.245, 0]], function (u) {
          return 0.085 * (1 - u) + 0.002;
        }, a, 12, 16);
      });
      [-0.12, 0.12].forEach(function (x) {
        m.tubo([[x - 1.9, 0.98, 0], [x - 2.0, 0.98, 0], [x - 2.1, 0.98, 0]], 0.03, col(NE), 3, 8);
      });
      return m.geo();
    }, C.Mt(p, 0), {
      linea: 0.0013
    });
  };
  // un libro de bolsillo abierto boca arriba (el lomo en z); abre 0..1; M: el centro
  // la pagina que se arranca de verdad: una malla que va de pegada en el libro (B) a colgada de la mano (H); se suelta del lomo de arriba hacia abajo, con el borde rasgado
  //   MB: la matriz del libro   MH: C.enMano(F, 'R', 'hoja')   alza: 0..1 se dobla la punta   rompe: 0..1 lo rasgado
  var HOJA = {},
    TIN = null;
  function tinta80() {
    if (TIN) return TIN;
    var n = 84,
      m = 122,
      c = global.document.createElement('canvas'),
      g;
    c.width = 192;
    c.height = 280;
    g = c.getContext('2d');
    g.fillStyle = '#F6F0E0';
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = '#A39C8E';
    for (var i = 0; i < 11; i++) g.fillRect(c.width * 0.10, c.height * (0.07 + i * 0.048), c.width * (0.80 - 0.18 * azar(i * 3)), 5);
    g.fillStyle = '#17181B';
    g.font = '92px "Archivo Black", Arial';
    g.textAlign = 'center';
    g.save();
    g.translate(c.width / 2, c.height * 0.80);
    g.rotate(Math.PI);
    g.fillText('80', 0, 33);
    g.restore();
    var d = g.getImageData(0, 0, c.width, c.height).data;
    TIN = {
      n: n,
      m: m,
      c: function (i, j) {
        var x = Math.min(c.width - 1, Math.round(i / n * c.width)),
          y = Math.min(c.height - 1, Math.round(j / m * c.height)),
          k = (y * c.width + x) * 4,
          l = function (v) {
            v /= 255;
            return v * v;
          };
        return {
          r: l(d[k]),
          g: l(d[k + 1]),
          b: l(d[k + 2])
        };
      }
    };
    return TIN;
  }
  G.arrancaHoja = function (ob, id, MB, MH, alza, rompe) {
    var T = tinta80(),
      n = T.n,
      m = T.m,
      W = 0.126 * 1.15,
      H = 0.184 * 1.15,
      V = global.THREE.Vector3,
      v = new V(),
      i,
      j,
      L = [],
      ma = new C.Malla(),
      fz = function (u) {
        return 0.007 + 0.020 * Math.sin(Math.PI * Math.pow(u, 0.6)) * (1 - 0.35 * u);
      };
    for (j = 0; j <= m; j++) for (i = 0; i <= n; i++) {
      var s = i / n,
        q = j / m,
        b = v.set(-s * 0.126, fz(s) + 0.0036, (0.5 - q) * 0.184).applyMatrix4(MB).toArray(),
        ds = (1 - s) * W - 0.022,
        dq = (0.28 - q) * H,
        r2 = ds * ds + dq * dq,
        h = v.set(dq, ds, -1.5 * r2 + (s < 0.02 ? 0 : 0)).applyMatrix4(MH).toArray();
      var kA = alza * suave(0.05, 1, s * 1.12) * (1 - 0.72 * suave(0.05, 1, q)),
        kR = suave(0, 0.42, rompe * 1.45 - q + 0.10 * s),
        w = clamp(kA + (1 - kA) * kR, 0, 1),
        p = mez(b, h, w);
      if (i === 0) p = add(p, mul(norma(sub(h, b)), 0.0024 * (azar(j * 3.1) - 0.5) * kR));
      L.push(p);
    }
    var at = function (i, j) {
        return L[clamp(j, 0, m) * (n + 1) + clamp(i, 0, n)];
      },
      N1 = (n + 1) * (m + 1);
    if (!HOJA[id]) {
      [1, -1].forEach(function (la) {
        var o = ma.P.length / 3;
        for (j = 0; j <= m; j++) for (i = 0; i <= n; i++) ma.v(at(i, j), U, la > 0 ? T.c(i, j) : col(0xEFE8D6), 0, 1);
        for (j = 0; j < m; j++) for (i = 0; i < n; i++) {
          var a = o + j * (n + 1) + i,
            b = a + 1,
            c = a + n + 2,
            d = a + n + 1;
          if (la > 0) ma.cuad(d, c, b, a);else ma.cuad(a, b, c, d);
        }
      });
      var g = ma.geo();
      g.attributes.position.setUsage(global.THREE.DynamicDrawUsage);
      g.attributes.normal.setUsage(global.THREE.DynamicDrawUsage);
      HOJA[id] = {
        geo: g,
        poner: function (q) {
          var P = g.attributes.position,
            Q = g.attributes.normal;
          for (var k = 0; k < N1 * 2; k++) {
            P.array[k * 3] = q.p[k * 3];
            P.array[k * 3 + 1] = q.p[k * 3 + 1];
            P.array[k * 3 + 2] = q.p[k * 3 + 2];
            Q.array[k * 3] = q.n[k * 3];
            Q.array[k * 3 + 1] = q.n[k * 3 + 1];
            Q.array[k * 3 + 2] = q.n[k * 3 + 2];
          }
          P.needsUpdate = Q.needsUpdate = true;
        }
      };
    }
    var pp = [],
      nn = [];
    [1, -1].forEach(function (la) {
      for (j = 0; j <= m; j++) for (i = 0; i <= n; i++) {
        var N = mul(norma(ve.cruz(sub(at(i, j + 1), at(i, j - 1)), sub(at(i - 1, j), at(i + 1, j)))), -la),
          p = add(at(i, j), mul(N, 0.0003));
        pp.push(p[0], p[1], p[2]);
        nn.push(N[0], N[1], N[2]);
      }
    });
    ob.push({
      id: id,
      tela: HOJA[id],
      pts: {
        p: pp,
        n: nn
      },
      linea: 0
    });
  };
  G.libroBosque = function (ob, id, M, c) {
    pon(ob, id + 't', function () {
      return P.caja && C.juntar([P.caja(0.268, 0.004, 0.196, c || 0x8A2A24, 12, [0, 0.002, 0])]);
    }, M, {
      linea: 0.0010
    });
    pon(ob, id, function () {
      var L = [],
        m = new C.Malla(),
        i,
        j;
      [-1, 1].forEach(function (s) {
        for (i = 0; i < 8; i++) {
          var f = function (u) {
              return 0.006 + 0.020 * Math.sin(Math.PI * Math.pow(u, 0.6)) * (1 - 0.35 * u);
            },
            a = i / 8,
            b = (i + 1) / 8,
            cc = col(0xF3ECDA),
            N = U;
          var q = [m.v([s * a * 0.126, f(a), -0.092], N, cc, 0), m.v([s * b * 0.126, f(b), -0.092], N, cc, 0), m.v([s * b * 0.126, f(b), 0.092], N, cc, 0), m.v([s * a * 0.126, f(a), 0.092], N, cc, 0)];
          if (s > 0) m.cuad(q[3], q[2], q[1], q[0]);else m.cuad(q[0], q[1], q[2], q[3]);
          [-0.092, 0.092].forEach(function (z) {
            var w = [m.v([s * a * 0.126, 0.003, z], [0, 0, z > 0 ? 1 : -1], cc, 0, 0.8), m.v([s * b * 0.126, 0.003, z], [0, 0, z > 0 ? 1 : -1], cc, 0, 0.8), m.v([s * b * 0.126, f(b), z], [0, 0, z > 0 ? 1 : -1], cc, 0), m.v([s * a * 0.126, f(a), z], [0, 0, z > 0 ? 1 : -1], cc, 0)];
            if (s * z > 0) m.cuad(w[0], w[1], w[2], w[3]);else m.cuad(w[3], w[2], w[1], w[0]);
          });
        }
        for (j = 0; j < 9; j++) m.viga([s * 0.022, 0.0285, -0.074 + j * 0.018], [s * (0.108 - 0.03 * azar(j + s)), 0.0245, -0.074 + j * 0.018], 0.0016, 0.0006, col(0x8A8478), 0, U);
      });
      return m.geo();
    }, M, {
      linea: 0.0008
    });
  };
  var PAG = null;
  G.paginaB = function (ob, id, M) {
    PAG = PAG || C.senal('bkPag', [['80', 0.30, '#17181B', '', 0.80]], 0.118, 0.172, {
      fondo: '#F6F0E0',
      borde: null,
      y: -0.086,
      postes: 0,
      marco: 0.0,
      pinta: function (c, W, H) {
        c.fillStyle = '#9A9486';
        for (var i = 0; i < 13; i++) c.fillRect(W * 0.10, H * (0.07 + i * 0.043), W * (0.80 - 0.18 * azar(i * 3)), H * 0.012);
      }
    });
    ob.push({
      id: id,
      geo: PAG.geo,
      M: M,
      cartel: PAG.cartel,
      cartelA: PAG.cartelA,
      linea: 0.0009
    });
  };
  // la caracola: una espiral que se abre en una boca rosada; la boca mira a +z y se sopla por el origen
  G.caracola = function (ob, id, M) {
    pon(ob, id, function () {
      var m = new C.Malla(),
        i,
        j,
        c1 = col(0xF0DDB8),
        c2 = col(0xD9A870),
        R = function (z) {
          return z < 0.12 ? 0.012 + 0.070 * Math.pow(z / 0.12, 0.9) + 0.006 * Math.abs(Math.sin(z * 105)) : 0.082 * Math.pow(Math.max(0, 1 - (z - 0.12) / 0.20), 0.62) + 0.010;
        },
        V = [],
        n = 40;
      for (i = 0; i <= n; i++) {
        var z = 0.32 * i / n;
        V.push([]);
        for (j = 0; j <= 28; j++) {
          var a = j / 28 * 6.2832,
            r = R(z),
            q = i % 6 < 3,
            e = 0.004,
            d = (R(z - e) - R(z + e)) / (2 * e);
          V[i].push(m.v([Math.cos(a) * r, Math.sin(a) * r, z], norma([Math.cos(a), Math.sin(a), d]), q ? c1 : c2, 12));
        }
      }
      for (i = 0; i < n; i++) for (j = 0; j < 28; j++) m.cuad(V[i][j], V[i][j + 1], V[i + 1][j + 1], V[i + 1][j]);
      for (i = 0; i < 9; i++) {
        var b = i / 9 * 5.0 + 0.9,
          u = [Math.cos(b), Math.sin(b), -0.25];
        m.tubo([mul(u, 0.070), mul(u, 0.095), mul(u, 0.122)].map(function (p) {
          return add(p, [0, 0, 0.125]);
        }), function (w) {
          return 0.017 * (1 - 0.92 * w);
        }, c1, 12, 8);
      }
      var L = [],
        k;
      for (k = 0; k <= 26; k++) {
        var g = k / 26 * 6.2832;
        L.push([0.050 + 0.030 * Math.cos(g) + 0.018 * Math.sin(g), -0.030 + 0.030 * Math.cos(g) * 0.5 - 0.02, 0.185 + 0.095 * Math.sin(g)]);
      }
      m.tubo(L, 0.013, c1, 12, 8);
      var ce = m.v([0.052, -0.048, 0.185], norma([0.7, -0.7, 0]), col(0xE0705E), 12),
        P0 = L.map(function (p) {
          return m.v(p, norma([0.7, -0.7, 0]), col(0xF2A090), 12);
        });
      for (k = 0; k < 26; k++) {
        m.tri(ce, P0[k], P0[k + 1]);
        m.tri(ce, P0[k + 1], P0[k]);
      }
      return m.geo();
    }, M, {
      linea: 0.0011
    });
  };
  // la maqueta: un cerro con arbolitos sobre una mesa y el bucle amarillo; v: vueltas dadas (0..5)
  function cerroM(x, z) {
    var r = Math.sqrt(x * x + z * z);
    return 0.05 + 0.62 * Math.exp(-(Math.pow(x + 0.28, 2) + Math.pow(z + 0.10, 2)) * 5.0) + 0.46 * Math.exp(-(Math.pow(x - 0.38, 2) + Math.pow(z + 0.22, 2)) * 7) + 0.26 * Math.exp(-(Math.pow(x - 0.10, 2) + Math.pow(z - 0.42, 2)) * 9) + 0.07 * (C.fbm(x * 4 + 3, z * 4, 3) - 0.5) * suave(1.0, 0.7, r);
  }
  C.bucleM = function (s) {
    var a = s * 6.2832 + 1.9,
      r = 0.60 + 0.12 * Math.sin(a * 2 + 0.6) + 0.06 * Math.sin(a * 5),
      x = Math.cos(a) * r,
      z = Math.sin(a) * r * 0.92;
    return [x, cerroM(x, z) + 0.022, z];
  };
  G.maquetaB = function (ob, id, p, v) {
    pon(ob, id + 'c', function () {
      var m = new C.Malla(),
        n = 46,
        R = 0.98,
        i,
        j,
        I = [],
        t = [col(0x6A7A3A), col(0x8A7A44), col(0xA08A5A)];
      for (i = 0; i <= n; i++) {
        I.push([]);
        for (j = 0; j <= 72; j++) {
          var r = R * i / n,
            a = j / 72 * 6.2832,
            x = Math.cos(a) * r,
            z = Math.sin(a) * r,
            y = cerroM(x, z),
            e = 0.01,
            N = norma([cerroM(x - e, z) - cerroM(x + e, z), 2 * e, cerroM(x, z - e) - cerroM(x, z + e)]),
            k = clamp(y * 1.7, 0, 1.99),
            c = Math.floor(k),
            f = k - c,
            o = t[c],
            q = t[Math.min(2, c + 1)];
          I[i].push(m.v([x, y, z], N, {
            r: lerp(o.r, q.r, f),
            g: lerp(o.g, q.g, f),
            b: lerp(o.b, q.b, f)
          }, 0, 1));
        }
      }
      for (i = 0; i < n; i++) for (j = 0; j < 72; j++) m.cuad(I[i][j], I[i][j + 1], I[i + 1][j + 1], I[i + 1][j]);
      return m.geo();
    }, C.Mt(p, 0), {
      linea: 0.0012
    });
    pon(ob, id + 'd', function () {
      return C.juntar([P.cil(1.0, 1.0, 0.16, 0x5E4230, 12, [0, -0.02, 0], null, 72), P.cil(1.04, 1.04, 0.05, NE, 12, [0, -0.11, 0], null, 72)]);
    }, C.Mt(p, 0), {
      linea: 0.0012
    });
    pon(ob, id + 'a', function () {
      var L = [],
        i;
      for (i = 0; i < 90; i++) {
        var a = azar(i * 3) * 6.283,
          r = 0.94 * Math.sqrt(azar(i * 7)),
          x = Math.cos(a) * r,
          z = Math.sin(a) * r,
          ok = true;
        for (var j = 0; j < 40; j++) {
          var b = C.bucleM(j / 40);
          if (Math.hypot(b[0] - x, b[2] - z) < 0.075) ok = false;
        }
        if (ok) L.push([x * 8, z * 8, 0.55 + 0.35 * azar(i * 5), i]);
      }
      return C.bosque(L, function (x, z) {
        return cerroM(x / 8, z / 8) * 8 + 0.28;
      }, {
        lod: 0
      });
    }, C.Mt(p, 0, 0.125), {
      linea: 0.0008
    });
    var n = Math.round(clamp(v, 0, 1) * 90);
    if (n > 1) pon(ob, id + 'b' + n, function () {
      var V = [],
        m = new C.Malla();
      for (var i = 0; i <= n; i++) V.push(C.bucleM(i / 90));
      m.tubo(V, 0.017, col(AM), 7, 8);
      return m.geo();
    }, C.Mt(p, 0), {
      linea: 0.0010
    });
    pon(ob, id + 'p', function () {
      return C.juntar([P.bola(0.042, 0xE03A2F, 12)]);
    }, C.Mt(add(p, add(C.bucleM(v), [0, 0.035, 0])), 0), {
      linea: 0.0012
    });
  };
  C.frontal = function (F, k) {
    var h = F.cabeza,
      p = C.pegado(F, 'cabeza', [0, 1.775, 0.17]);
    return {
      p: p,
      dir: norma(add(h.Z, mul(h.Y, -0.30))),
      cono: 0.80,
      alcance: 11,
      color: 0xFFF2D4,
      k: k == null ? 3.4 : k
    };
  };
  C.hojarascaV = function (e, t, c, n) {
    for (var i = 0; i < (n || 26); i++) {
      var v = 3.2 + 2 * azar(i),
        u = (t + azar(i * 3) * 9) % v / v,
        s = i + Math.floor((t + azar(i * 3) * 9) / v) * 31,
        h = [[0.70, 0.45, 0.18], [0.55, 0.32, 0.14], [0.78, 0.58, 0.24]][i % 3];
      e(c[0] + 7 * (azar(s) - 0.5) + 0.4 * Math.sin(t * 2 + i), c[1] + 4.6 * (1 - u) - 0.6, c[2] + 7 * (azar(s + 5) - 0.5), 0.017, t * 3 + i, 1.5, 2, s, h[0], h[1], h[2], Math.min(1, 6 * u, 6 * (1 - u)));
    }
  };

  /* ---------------- las luces y los lugares ---------------- */
  function luz(b, s, m) {
    return Object.assign({}, b, {
      sol: s
    }, m || {}, {
      cielo: Object.assign({}, b.cielo, (m || {}).cielo || {})
    });
  }
  LUZ.apDia = luz(LUZ.dia, [-0.45, 0.58, 0.55], {
    solC: 0xFFEBCB,
    solK: 2.0,
    amb: 0xB6C6D8,
    ambK: 0.92,
    dens: 0.014,
    niebla: 0xC2C8C6,
    nieblaSol: 0xECE2CC,
    cielo: {
      alto: 0x8FAEC6,
      medio: 0xB8C8CE,
      bajo: 0xD6D8CE,
      nubes: 0.75
    }
  });
  LUZ.apNiebla = luz(LUZ.dia, [0.35, 0.62, 0.45], {
    solC: 0xE6EAEA,
    solK: 0.85,
    amb: 0xAEBCC6,
    ambK: 0.88,
    dens: 0.060,
    niebla: 0xB4BEC2,
    nieblaSol: 0xCCD2D0,
    cielo: {
      alto: 0x9CAAB2,
      medio: 0xB0BCC0,
      bajo: 0xBCC6C6,
      nubes: 1
    }
  });
  LUZ.apAlba = luz(LUZ.seAlba, [-0.62, 0.30, 0.62], {
    solC: 0xFFC48C,
    solK: 2.1,
    amb: 0xA8B0D0,
    ambK: 0.95,
    dens: 0.011,
    niebla: 0xDDBBA8,
    nieblaSol: 0xFFD4A6,
    cielo: {
      alto: 0x6C8AB4,
      medio: 0xC2B4BE,
      bajo: 0xF6C8A0
    }
  });
  LUZ.apTarde = luz(LUZ.dorada, [0.62, 0.24, 0.60], {
    solC: 0xFFBE7C,
    solK: 1.9,
    amb: 0xC0A8B4,
    ambK: 0.85,
    dens: 0.014,
    niebla: 0xD8B698,
    nieblaSol: 0xFFD09A
  });
  LUZ.apNoche = luz(LUZ.seNoche, [-0.40, 0.55, 0.55], {
    solK: 0.95,
    ambK: 0.66,
    dens: 0.018
  });
  function base(alto, m) {
    return Object.assign({
      alto: alto,
      centro: [0, 2],
      rumbo: 0,
      largo: [-16, 18],
      ancho: [-13, 13],
      paso: 0.32,
      lejos: 400,
      suelo: 'pasto',
      arena: 0x86603A,
      arena2: 0x6A5232,
      ondas: 0,
      vuela: 0
    }, m || {});
  }
  C.APA = {
    alto: A,
    sierra: sierra,
    bosque: bosqueA,
    zarzas: zarzas,
    monte: {
      luz: LUZ.apDia,
      lugar: base(A.monte),
      obj: function (ob) {
        bosqueA(ob, 'am', A.monte, {
          libre: 1.9,
          zL: 2.3
        });
      }
    },
    campo: {
      luz: LUZ.apDia,
      lugar: base(A.campo, {
        arena: 0x8A7048,
        arena2: 0x74683C
      }),
      obj: function (ob) {
        sierra(ob, 'apS', 380, 80);
        bosqueA(ob, 'ac', A.campo, {
          libre: 3.4,
          zarza: 0.4,
          hojas: 5200,
          l0: -26,
          l1: 16
        });
        G.porton(ob, 'apP', [0, 0, 0]);
      }
    },
    claro: {
      luz: LUZ.apDia,
      lugar: base(A.campo, {
        arena: 0x86603A,
        arena2: 0x6A5232
      }),
      obj: function (ob) {
        sierra(ob, 'apS', 380, 80);
        bosqueA(ob, 'al', A.campo, {
          libre: 2.3,
          zarza: 0.8,
          l0: -18,
          l1: 14
        });
      }
    },
    quebrada: {
      luz: LUZ.apDia,
      lugar: base(A.quebrada, {
        mar: {
          y: -0.72,
          olas: 0.025,
          color: 0x34443C,
          color2: 0x7E9488,
          abajo: false,
          centro: [0, 0],
          largo: [-14, 14],
          ancho: [-3, 3],
          paso: 0.25,
          lejos: 40
        }
      }),
      obj: function (ob) {
        bosqueA(ob, 'aq', A.quebrada, {
          libre: 2.6,
          eje: 'x',
          zarza: 0.6
        });
      }
    }
  };
})(window);
