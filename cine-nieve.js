/* GENERADO por compilar.js desde cine-nieve.jsx — no editar a mano. */
/* ============================================================
   CINE-NIEVE — agrega a window.CINE la montaña alta: cordilleras nevadas con su roca y su nieve segun la pendiente,
   seracs de hielo, carpas, escaleras de aluminio, piolet, cuerdas con banderas de oracion que se mueven, puente colgante,
   yaks, la avioneta, el helicoptero, el pueblo en la ladera y el humo de nieve de la cumbre.
   Va despues de cine-montana.jsx. Lo usa everest.jsx.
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
    G2R = C.G2R,
    col = C.colorL,
    mx = C.mezclaL,
    tono = C.tonoL;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    dot = ve.dot,
    cruz = ve.cruz,
    norma = ve.norma,
    largo = ve.largo,
    mez = ve.mez;

  // una cara plana (con su propia normal): el hielo y la roca se ven tallados
  function cara(m, ps, c, tipo, ao, ref) {
    var n = norma(cruz(sub(ps[1], ps[0]), sub(ps[2], ps[0])));
    var da = ref && dot(n, ref) < 0;
    if (da) n = mul(n, -1);
    var id = ps.map(function (p, i) {
      return m.v(p, n, Array.isArray(c) ? c[i] : c, tipo || 0, ao == null ? 1 : Array.isArray(ao) ? ao[i] : ao);
    });
    for (var i = 1; i < ps.length - 1; i++) {
      if (da) m.tri(id[0], id[i + 1], id[i]);else m.tri(id[0], id[i], id[i + 1]);
    }
  }

  /* ---------------- una cordillera de verdad, alrededor ----------------
     o: { r0, r1 (de donde a donde), desde, hasta (grados; 0 = +z, 90 = +x), base, alto, sem, n, k,
          picos: [[grados, radio, altura, ancho, (filo)]], nieve (0..1: cuanta), roca: [oscuro, claro], banda (la franja amarilla del Everest: altura) } */
  function cordillera(o) {
    o = Object.assign({
      r0: 260,
      r1: 900,
      desde: -180,
      hasta: 180,
      base: -40,
      alto: 90,
      sem: 1,
      n: 260,
      k: 40,
      picos: [],
      nieve: 0.55,
      roca: [0x57525E, 0x8C848A],
      blanco: 0xF3F6FB,
      sombra: 0xD2DEF2
    }, o || {});
    var m = new C.Malla(),
      P = [],
      N = o.n,
      k,
      i,
      j,
      PK = o.picos.map(function (q) {
        var a = q[0] * G2R;
        return {
          x: Math.sin(a) * q[1],
          z: Math.cos(a) * q[1],
          h: q[2],
          w: q[3],
          f: q[4] == null ? 1 : q[4]
        };
      }),
      dr = col(o.roca[0]),
      cr = col(o.roca[1]),
      bl = col(o.blanco),
      so = col(o.sombra),
      am = col(0xC9A35E),
      ids = [];
    function filo(x, z, s) {
      var v = 0,
        a = 1,
        f = 1;
      for (var q = 0; q < 4; q++) {
        v += a * (1 - Math.abs(2 * C.fbm(x * f + s + q * 7, z * f + s * 1.3, 1) - 1));
        a *= 0.5;
        f *= 2.05;
      }
      return v / 1.875;
    }
    function H(x, z, u) {
      var h = o.alto * Math.pow(filo(x / (o.r1 * 0.30), z / (o.r1 * 0.30), o.sem), 1.8) * 1.35,
        d,
        p,
        t;
      for (var q = 0; q < PK.length; q++) {
        p = PK[q];
        d = Math.sqrt((x - p.x) * (x - p.x) + (z - p.z) * (z - p.z)) / p.w;
        if (d < 1.6) {
          t = Math.atan2(x - p.x, z - p.z);
          d *= 1 + 0.17 * Math.cos(t * 3 + p.h) * p.f + 0.05 * Math.cos(t * 7 + p.x);
          h = Math.max(h, p.h * Math.pow(Math.max(0, 1 - d), 0.92) + (filo(x / 105, z / 105, o.sem + 3) - 0.62) * p.h * 0.34 * suave(0, 0.18, d) * suave(1.2, 0.7, d));
        }
      }
      return o.base + h * suave(0, 0.14, u) - 30 * suave(0.12, 0, u);
    }
    for (j = 0; j <= o.k; j++) for (i = 0; i <= N; i++) {
      var a = lerp(o.desde, o.hasta, i / N) * G2R,
        r = lerp(o.r0, o.r1, Math.pow(j / o.k, 1.15)),
        x = Math.sin(a) * r,
        z = Math.cos(a) * r;
      P.push([x, H(x, z, j / o.k), z]);
    }
    var at = function (i, j) {
      return P[clamp(j, 0, o.k) * (N + 1) + clamp(i, 0, N)];
    };
    // cara por cara: cada una con su normal y su color, para que la roca y la nieve se vean talladas
    var suma = function (n, c) {
      var f = C.fbm(c[0] / 34 + 3, c[2] / 34 + c[1] / 40, 3),
        e = suave(0.78 - o.nieve * 0.62, 0.84 - o.nieve * 0.60, n[1] + (f - 0.5) * 0.42 + 0.10 * suave(0, 1, (c[1] - o.base) / 420)),
        rc = mx(dr, cr, clamp(0.5 + 1.6 * (C.fbm(c[1] / 12 + 2, c[0] / 120, 2) - 0.5), 0, 1));
      if (o.banda) rc = mx(rc, am, 0.8 * suave(o.banda - 14, o.banda - 6, c[1]) * suave(o.banda + 14, o.banda + 6, c[1]));
      return mx(rc, mx(so, bl, clamp(n[1] * 1.1 + (f - 0.5) * 0.6, 0, 1)), e);
    };
    var tri = function (a, b, c) {
      var n = norma(cruz(sub(b, a), sub(c, a)));
      if (n[1] < 0) {
        n = mul(n, -1);
        var tm = b;
        b = c;
        c = tm;
      }
      var ce = mul(add(add(a, b), c), 1 / 3),
        co = suma(n, ce);
      m.tri(m.v(a, n, co, 0, 1), m.v(b, n, co, 0, 1), m.v(c, n, co, 0, 1));
    };
    for (j = 0; j < o.k; j++) for (i = 0; i < N; i++) {
      var a0 = at(i, j),
        a1 = at(i + 1, j),
        b0 = at(i, j + 1),
        b1 = at(i + 1, j + 1);
      if ((i + j) % 2) {
        tri(a0, a1, b1);
        tri(a0, b1, b0);
      } else {
        tri(a0, a1, b0);
        tri(a1, b1, b0);
      }
    }
    return m.geo();
  }
  // la nieve que el viento arranca de una cumbre (p); dir: hacia donde va
  function plumero(e, t, p, o) {
    o = Object.assign({
      n: 46,
      largo: 120,
      r: 14,
      dir: [1, 0.10, 0.1],
      alfa: 0.20,
      vi: 9
    }, o || {});
    for (var i = 0; i < o.n; i++) {
      var s = i * 4.1,
        u = ((t / o.vi + azar(s)) % 1 + 1) % 1,
        L = o.largo * u;
      e(p[0] + o.dir[0] * L, p[1] + o.dir[1] * L + (azar(s + 1) - 0.5) * o.r * u, p[2] + o.dir[2] * L + (azar(s + 2) - 0.5) * o.r * u * 1.4, o.r * (0.25 + 0.95 * u) * (0.7 + 0.6 * azar(s + 3)), azar(s) * 6 + t * 0.05, 1.5, 0, azar(s + 4) * 9, 0.95, 0.97, 1, o.alfa * suave(0, 0.06, u) * Math.pow(1 - u, 1.1));
    }
  }
  // la nieve fina que corre al ras del suelo con el viento
  function ventisca(e, t, c, alto, o) {
    o = Object.assign({
      n: 130,
      radio: 7,
      v: 6.5,
      dir: [1, 0.25],
      r: [0.10, 0.34],
      alfa: 0.13,
      h: 0.55
    }, o || {});
    var R = o.radio;
    for (var i = 0; i < o.n; i++) {
      var s = i * 3.9,
        x = azar(s) * 2 * R + o.dir[0] * o.v * t * (0.7 + 0.6 * azar(s + 3)),
        z = azar(s + 1) * 2 * R + o.dir[1] * o.v * t * (0.7 + 0.6 * azar(s + 3));
      x = (x % (2 * R) + 2 * R) % (2 * R) - R;
      z = (z % (2 * R) + 2 * R) % (2 * R) - R;
      var X = c[0] + x,
        Z = c[2] + z,
        b = suave(R, R * 0.65, Math.max(Math.abs(x), Math.abs(z)));
      e(X, alto(X, Z) + 0.05 + o.h * Math.pow(azar(s + 2), 2.4) + 0.05 * Math.sin(t * 5 + s), Z, lerp(o.r[0], o.r[1], azar(s + 4)), azar(s + 5) * 6 + t, 1.5, 0, azar(s + 6) * 9, 0.95, 0.97, 1, o.alfa * b);
    }
  }

  /* ---------------- hielo ---------------- */
  // un serac: un bloque alto tallado en caras. p: el pie; w, d: medio ancho; h: alto; s: semilla
  function serac(m, p, w, h, d, s, o) {
    o = o || {};
    var n = 7,
      L = 5,
      i,
      j,
      R = [],
      bl = col(0xF4F8FC),
      az = col(o.azul || 0x7FB6DA),
      ho = col(o.hondo || 0x3F7FB4),
      in1 = (azar(s) - 0.5) * 0.34,
      in2 = (azar(s + 1) - 0.5) * 0.34;
    for (j = 0; j <= L; j++) {
      var u = j / L,
        r = [];
      for (i = 0; i < n; i++) {
        var a = (i + 0.55 * (azar(s + i * 3) - 0.5)) / n * 6.2832 + s,
          k = (0.80 + 0.36 * azar(s + i * 5 + 1)) * (1 - 0.16 * u) * (1 + 0.20 * (azar(s + i * 7 + j * 3) - 0.5));
        r.push(add(p, [Math.cos(a) * w * k + in1 * h * u * u, -0.8 + (h + 0.8) * u + (j === L ? h * 0.20 * (azar(s + i * 9) - 0.5) : h * 0.05 * (azar(s + i * 11 + j) - 0.5)), Math.sin(a) * d * k + in2 * h * u * u]));
      }
      R.push(r);
    }
    var ce = mul(R[L].reduce(add, [0, 0, 0]), 1 / n),
      eje = function (q) {
        return add(p, [in1 * h * q * q, h * q, in2 * h * q * q]);
      };
    for (j = 0; j < L; j++) for (i = 0; i < n; i++) {
      var i2 = (i + 1) % n,
        q = [R[j][i], R[j][i2], R[j + 1][i2], R[j + 1][i]],
        u0 = j / L,
        u1 = (j + 1) / L,
        v = azar(s + i * 13 + j * 17),
        c = function (u) {
          return mx(mx(ho, az, suave(0, 0.55, u)), bl, clamp(suave(0.35, 1.05, u) * 0.75 + 0.35 * (v - 0.4), 0, 0.92));
        },
        ref = sub(mez(q[0], q[2], 0.5), eje((u0 + u1) / 2));
      cara(m, [q[0], q[1], q[2]], [c(u0), c(u0), c(u1)], 3, [0.55 + 0.4 * u0, 0.55 + 0.4 * u0, 0.6 + 0.4 * u1], ref);
      var c2 = c;
      v = clamp(v + 0.12, 0, 1);
      cara(m, [q[0], q[2], q[3]], [c2(u0), c2(u1), c2(u1)], 3, [0.55 + 0.4 * u0, 0.6 + 0.4 * u1, 0.6 + 0.4 * u1], ref);
    }
    // la nieve de arriba, un gorro redondo que se asoma
    var g = h * 0.05 + 0.10;
    for (i = 0; i < n; i++) {
      i2 = (i + 1) % n;
      var e = function (x) {
          return add(ce, add(mul(sub(x, ce), 1.05), [0, 0.02, 0]));
        },
        a0 = e(R[L][i]),
        a1 = e(R[L][i2]),
        b0 = add(add(ce, mul(sub(a0, ce), 0.72)), [0, g, 0]),
        b1 = add(add(ce, mul(sub(a1, ce), 0.72)), [0, g, 0]),
        d0 = add(a0, [0, -g * 0.7, 0]),
        d1 = add(a1, [0, -g * 0.7, 0]),
        no = function (x, y) {
          return norma(add(sub(x, ce), [0, y, 0]));
        },
        A = m.v(a0, no(a0, w * 0.6), bl, 0, 1),
        B = m.v(a1, no(a1, w * 0.6), bl, 0, 1),
        D = m.v(b0, [0, 1, 0], bl, 0, 1),
        E = m.v(b1, [0, 1, 0], bl, 0, 1),
        F = m.v(d0, no(d0, -w * 0.4), mx(bl, az, 0.4), 0, 0.8),
        G = m.v(d1, no(d1, -w * 0.4), mx(bl, az, 0.4), 0, 0.8),
        T = m.v(add(ce, [0, g * 1.15, 0]), [0, 1, 0], bl, 0, 1);
      m.cuad(A, B, E, D);
      m.cuad(F, G, B, A);
      m.tri(D, E, T);
    }
  }
  // L: [[x, z, medio ancho, alto, medio fondo, semilla]]
  function seracs(L, alto, o) {
    var m = new C.Malla();
    L.forEach(function (q, i) {
      serac(m, [q[0], alto(q[0], q[1]) - 0.15, q[1]], q[2], q[3], q[4] == null ? q[2] : q[4], (q[5] == null ? i : q[5]) * 2.7 + 1, o);
    });
    return m.geo();
  }
  // carambanos que cuelgan: [[x, y, z, largo]]
  function carambanos(L) {
    var m = new C.Malla();
    L.forEach(function (q) {
      m.tubo([[q[0], q[1], q[2]], [q[0], q[1] - q[3] * 0.5, q[2]], [q[0] + 0.01, q[1] - q[3], q[2]]], function (u) {
        return 0.10 * q[3] * Math.pow(1 - u, 0.8) + 0.002;
      }, col(0xBFE0F2), 3, 7);
    });
    return m.geo();
  }

  /* ---------------- el equipo ---------------- */
  // escalera de aluminio de a hasta b; up: hacia donde mira la cara
  function escalera(a, b, o) {
    o = Object.assign({
      w: 0.21,
      paso: 0.30,
      up: [0, 1, 0]
    }, o || {});
    var m = new C.Malla(),
      d = sub(b, a),
      L = largo(d),
      z = mul(d, 1 / L),
      x = norma(cruz(o.up, z)),
      al = col(0xC9CED4),
      os = col(0x8E959E);
    [-1, 1].forEach(function (l) {
      m.viga(add(a, mul(x, l * o.w)), add(b, mul(x, l * o.w)), 0.014, 0.034, al, 3, o.up);
    });
    for (var s = o.paso * 0.5; s < L; s += o.paso) {
      var c = add(a, mul(z, s));
      m.tubo([add(c, mul(x, -o.w)), add(c, mul(x, o.w))], 0.0155, os, 3, 8);
    }
    return m.geo();
  }
  // piolet: la cabeza en el origen, el mango baja por -y; la pica mira a +z
  function piolet(o) {
    o = o || {};
    var m = new C.Malla(),
      ac = col(0xC4CAD2),
      ma = col(o.mango || 0xD9362B),
      ne = col(0x17130F);
    m.tubo([[0, 0.01, 0], [0, -0.30, 0], [0, -0.60, 0.0]], function () {
      return 0.0125;
    }, ma, 12, 9);
    m.tubo([[0, -0.40, 0], [0, -0.57, 0]], 0.0160, ne, 2, 9);
    m.tubo([[0, -0.60, 0], [0, -0.68, 0]], function (u) {
      return 0.010 * (1 - 0.85 * u);
    }, ac, 3, 7);
    m.tubo([[0, 0.012, -0.02], [0, 0.014, 0.06], [0, -0.002, 0.13], [0, -0.034, 0.195]], function (u) {
      return 0.0125 * (1 - 0.8 * u);
    }, ac, 3, 7);
    m.viga([0, 0.012, -0.012], [0, 0.004, -0.115], 0.0055, 0.012, ac, 3);
    m.viga([-0.030, 0.003, -0.118], [0.030, 0.003, -0.118], 0.018, 0.0045, ac, 3);
    return m.geo();
  }
  // carpa de domo: medio elipsoide con sus varas y la puerta. La puerta mira a +z
  function carpa(o) {
    o = Object.assign({
      w: 1.15,
      h: 1.15,
      d: 1.35,
      color: 0xFFC800,
      falda: 0xE07A2B,
      puerta: 0x3A3533
    }, o || {});
    var m = new C.Malla(),
      nu = 48,
      nv = 14,
      i,
      j,
      ids = [],
      c1 = col(o.color),
      c2 = col(o.falda),
      pu = col(o.puerta),
      P = function (i, j, g) {
        var a = i / nu * 6.2832,
          b = j / nv * 1.5708,
          cu = Math.cos(b),
          e = Math.pow(Math.abs(Math.cos(2 * a)), 3),
          k = 1 + 0.05 * e * Math.sin(b * 2) + (g || 0);
        return [Math.sin(a) * o.w * Math.pow(cu, 0.62) * k, o.h * Math.pow(Math.sin(b), 0.9) * (1 + (g || 0)), Math.cos(a) * o.d * Math.pow(cu, 0.62) * k];
      };
    for (j = 0; j <= nv; j++) for (i = 0; i <= nu; i++) {
      var p = P(i, j),
        n = norma(cruz(sub(P(i + 0.4, j), P(i - 0.4, j)), sub(P(i, Math.min(nv, j + 0.4)), P(i, Math.max(0, j - 0.4)))));
      if (dot(n, [p[0], p[1] * 0.6 + 0.01, p[2]]) < 0) n = mul(n, -1);
      if (j === nv) n = [0, 1, 0];
      var a = (i / nu * 360 + 180) % 360 - 180,
        y = p[1] / o.h,
        pa = Math.pow(Math.abs(a) / 27, 2) + Math.pow(Math.max(0, y - 0.06) / 0.60, 2) < 1 && y > 0.05;
      ids.push(m.v(p, n, pa ? pu : y < 0.17 ? c2 : c1, 2, 0.75 + 0.25 * y));
    }
    for (j = 0; j < nv; j++) for (i = 0; i < nu; i++) {
      var q = j * (nu + 1) + i;
      m.cuad(ids[q], ids[q + 1], ids[q + nu + 2], ids[q + nu + 1]);
    }
    [0, 1].forEach(function (g) {
      var L = [];
      for (var k = -14; k <= 14; k++) {
        var b = Math.abs(k) / 14;
        L.push(P((g ? nu * 3 / 8 : nu / 8) + (k < 0 ? 0 : nu / 2), (1 - b) * nv, 0.012));
      }
      m.tubo(L, 0.014, col(0x17130F), 0, 6);
    });
    return m.geo();
  }
  // las banderas de oracion que se mueven con el viento: de a hasta b
  function oracion(a, b, t, o) {
    o = Object.assign({
      n: 14,
      cae: 0.4,
      alto: 0.24,
      ancho: 0.22,
      sem: 0,
      fuerza: 1
    }, o || {});
    var m = new C.Malla(),
      cs = [0x3F7FA8, 0xF4F1EA, 0xD9362B, 0x14905F, 0xFFC800],
      P = function (u) {
        var p = mez(a, b, u);
        p[1] -= o.cae * 4 * u * (1 - u);
        p[2] += 0.05 * o.fuerza * Math.sin(t * 2.3 + u * 7 + o.sem) * Math.sin(Math.PI * u);
        return p;
      },
      L = [],
      i,
      j,
      k,
      d = norma(sub(b, a)),
      nn = norma(cruz(d, [0, 1, 0]));
    for (i = 0; i <= 30; i++) L.push(P(i / 30));
    m.tubo(L, 0.006, col(0x3A3533), 0, 5);
    for (i = 0; i < o.n; i++) {
      var u = (i + 0.5) / o.n,
        c = col(cs[i % 5]),
        p = P(u),
        id = [],
        w = o.ancho / 2,
        s = i * 1.7 + o.sem;
      for (j = 0; j <= 4; j++) for (k = 0; k <= 3; k++) {
        var v = j / 4,
          x = (k / 3 - 0.5) * 2 * w,
          bat = o.fuerza * (0.10 * v + 0.05 * v * Math.sin(t * 13 + s + v * 3 + k)),
          q = P(clamp(u + x / Math.max(0.01, largo(sub(b, a))), 0, 1)),
          z = add(add(q, [0, -o.alto * v * (1 - 0.22 * o.fuerza * v), 0]), mul(nn, bat));
        id.push(m.v(z, norma(add(nn, [0, 0.3 * Math.cos(t * 13 + s + v * 3 + k), 0])), c, 2, 1));
      }
      for (j = 0; j < 4; j++) for (k = 0; k < 3; k++) {
        var q2 = j * 4 + k;
        m.cuad(id[q2], id[q2 + 1], id[q2 + 5], id[q2 + 4]);
      }
    }
    return m.geo();
  }
  // una bandera en su asta corta, con letras aparte (C.flamea dibuja la de Colombia)
  function monton(p, r, alto) {
    var m = new C.Malla();
    for (var i = 0; i < 26; i++) {
      var a = i * 2.4,
        q = r * Math.sqrt(1 - i / 26),
        y = alto * (i / 26);
      C.bulto(m, add(p, [Math.cos(a) * q * 0.75, y, Math.sin(a) * q * 0.75]), r * 0.30 * (1 - 0.4 * i / 26), i * 3.1, tono(0x8C8580, 0.75 + 0.5 * azar(i)), 9, {
        d: 1,
        ru: 0.5,
        ey: 0.7
      });
    }
    return m.geo();
  }

  /* ---------------- el puente colgante ----------------
     cruza a lo largo de z, de z0 a z1; cubre(z) da la altura de las tablas */
  function puente(o) {
    o = Object.assign({
      z0: -30,
      z1: 30,
      y: 0,
      cae: 2.6,
      w: 0.62
    }, o || {});
    var Y = function (z) {
      var u = clamp((z - o.z0) / (o.z1 - o.z0), 0, 1);
      return o.y - o.cae * 4 * u * (1 - u);
    };
    return {
      Y: Y,
      geo: function () {
        var m = new C.Malla(),
          z,
          i,
          ac = col(0x8E959E),
          md = [0xA9794A, 0x96683C, 0xB98A56];
        for (z = o.z0, i = 0; z < o.z1; z += 0.24, i++) m.viga([-o.w, Y(z) - 0.03, z], [o.w, Y(z) - 0.03, z], 0.105, 0.022, col(md[i % 3]), 0);
        [-1, 1].forEach(function (l) {
          var A = [],
            B = [];
          for (z = o.z0; z <= o.z1 + 0.01; z += 0.5) {
            A.push([l * (o.w + 0.03), Y(z) - 0.07, z]);
            B.push([l * (o.w + 0.10), Y(z) + 1.10 + 0.02, z]);
            m.tubo([[l * (o.w + 0.03), Y(z) - 0.07, z], [l * (o.w + 0.10), Y(z) + 1.12, z]], 0.006, ac, 3, 5);
            if (z + 0.5 <= o.z1) m.tubo([[l * (o.w + 0.03), Y(z) - 0.05, z], [l * (o.w + 0.10), Y(z + 0.5) + 1.10, z + 0.5]], 0.004, ac, 3, 4);
          }
          m.tubo(A, 0.022, ac, 3, 7);
          m.tubo(B, 0.024, ac, 3, 7);
          [o.z0, o.z1].forEach(function (q) {
            m.viga([l * (o.w + 0.2), Y(q) - 2, q], [l * (o.w + 0.2), Y(q) + 2.0, q], 0.16, 0.16, col(0xB9B2A8), 9);
          });
        });
        return m.geo();
      }
    };
  }

  /* ---------------- un yak: el cuerpo lanudo, la carga y las patas que caminan ---------------- */
  var _yk = {};
  function yakCuerpo(s) {
    if (_yk[s]) return _yk[s];
    var m = new C.Malla(),
      ne = col([0x3A2E28, 0x2B2422, 0x5A4636][s % 3]),
      cl = col(0xE8E2D8),
      B = function (p, r, ey, c) {
        C.bulto(m, p, r, s * 3 + p[2] * 5, c || ne, 2, {
          d: 3,
          ru: 0.28,
          esc: 3.2,
          ey: ey
        });
      };
    B([0, 1.02, -0.42], 0.44, 0.98);
    B([0, 1.08, 0.02], 0.47, 0.98);
    B([0, 1.16, 0.42], 0.46, 1.02);
    B([0, 1.12, 0.78], 0.30, 1.0);
    B([0, 0.98, 1.02], 0.215, 1.0);
    B([0, 0.86, 1.18], 0.135, 0.95, col(0x8A7A6C)); // cuerpo, cuello, cabeza, hocico
    // la falda de lana: una masa pareja a cada lado y un fleco corto de mechones gordos (los hilos largos se leian como patas de mas)
    [-1, 1].forEach(function (l) {
      for (var k = 0; k < 6; k++) B([l * 0.23, 0.84 - 0.03 * (k % 2), -0.62 + k * 0.25], 0.235, 0.92);
      for (k = 0; k < 13; k++) {
        var z = -0.76 + 1.44 * k / 12,
          y = 0.72 - 0.03 * azar(s + k * 3 + l);
        m.tubo([[l * 0.33, y + 0.08, z], [l * 0.35, y - 0.05, z + 0.01], [l * 0.32, y - 0.15 - 0.05 * azar(k * 5 + l), z + 0.03]], function (u) {
          return 0.088 * (1 - 0.92 * u * u);
        }, tono([0x3A2E28, 0x2B2422, 0x5A4636][s % 3], 0.85 + 0.25 * azar(k + l * 7)), 2, 7);
      }
    });
    [-1, 1].forEach(function (l) {
      m.tubo([[l * 0.12, 1.12, 1.02], [l * 0.30, 1.16, 1.03], [l * 0.40, 1.32, 1.08], [l * 0.35, 1.48, 1.10]], function (u) {
        return 0.034 * (1 - 0.8 * u);
      }, cl, 3, 8);
      m.tubo([[l * 0.15, 1.04, 0.98], [l * 0.29, 0.99, 0.96]], function (u) {
        return 0.045 * (1 - 0.6 * u);
      }, ne, 2, 6);
      C.bulto(m, [l * 0.115, 1.02, 1.185], 0.018, 1, col(0x0E0B0A), 3, {
        d: 1,
        ru: 0
      });
      C.bulto(m, [l * 0.47, 1.16, -0.05], 0.26, s + l, col(l > 0 ? 0xE07A2B : 0x3F7FA8), 2, {
        d: 2,
        ru: 0.12,
        ey: 1.0
      });
    });
    m.viga([-0.40, 1.52, -0.05], [0.40, 1.52, -0.05], 0.30, 0.05, col(0xD9362B), 2);
    C.bulto(m, [0, 1.62, -0.05], 0.24, 4, col(0xFFC800), 2, {
      d: 2,
      ru: 0.12,
      ey: 0.5
    });
    m.tubo([[0, 0.98, 1.0 - 0.12], [0.0, 0.68, 0.95]], 0.012, col(0xD9362B), 2, 5);
    C.bulto(m, [0, 0.64, 0.95], 0.05, 2, col(0xFFC800), 3, {
      d: 1,
      ru: 0
    });
    m.tubo([[0, 1.10, -0.80], [0, 0.86, -0.92], [0, 0.55, -0.90]], function (u) {
      return 0.05 + 0.05 * u;
    }, ne, 2, 7);
    return _yk[s] = m.geo();
  }
  // la pata en dos tramos: el muslo lanudo y la cana con su casco (un poco mas clara, para que se despegue del cuerpo)
  var YM = 0.42,
    YC = 0.40,
    _yp = {};
  function yakPata(q) {
    if (_yp[q]) return _yp[q];
    var m = new C.Malla();
    if (q === 'm') m.tubo([[0, 0.10, 0], [0, -0.10, 0], [0, -0.28, 0], [0, -YM - 0.02, 0]], function (u) {
      return lerp(0.150, 0.078, Math.pow(u, 0.8));
    }, col(0x33291F), 2, 12);else {
      m.tubo([[0, 0.02, 0], [0, -0.16, 0], [0, -YC + 0.09, 0]], function (u) {
        return 0.076 - 0.018 * Math.sin(Math.PI * Math.min(1, u * 1.1));
      }, col(0x4A3A2C), 2, 11);
      m.tubo([[0, -YC + 0.10, 0.0], [0, -YC + 0.05, 0.012], [0, -YC, 0.022]], function (u) {
        return 0.070 + 0.018 * u;
      }, col(0x17130F), 0, 11);
    }
    return _yp[q] = m.geo();
  }
  // Y: { x, z, rumbo, v, f, sem }; alto(x, z). Cada casco se queda clavado en el suelo mientras apoya (0.68 del paso) y la rodilla sale de la cuenta
  function yak(ob, id, t, Y, alto) {
    var a = (Y.rumbo || 0) * G2R,
      d = [Math.sin(a), 0, Math.cos(a)],
      X = [Math.cos(a), 0, -Math.sin(a)],
      v = Y.v || 0,
      f = Y.f || 0.85,
      c = f * t + (Y.sem || 0) * 0.37,
      AP = 0.68,
      o = add([Y.x, 0, Y.z], mul(d, v * t)),
      en = function (x, z) {
        var p = add(o, add(mul(X, x), mul(d, z)));
        return [p[0], alto(p[0], p[2]), p[2]];
      };
    var y = (en(0, 0.52)[1] + en(0, -0.55)[1]) / 2 + 0.012 * Math.sin(c * 12.566),
      pend = Math.atan2(en(0, 0.52)[1] - en(0, -0.55)[1], 1.07) / G2R,
      M = C.Mr([o[0], y, o[2]], -pend, Y.rumbo || 0, 0.9 * Math.sin(c * 6.283));
    ob.push({
      id: id + 'c',
      geo: yakCuerpo(Y.sem || 0),
      M: M
    });
    [[0.17, 0.50, 0, 1], [-0.17, 0.50, 0.5, 1], [0.17, -0.55, 0.75, -1], [-0.17, -0.55, 0.25, -1]].forEach(function (q, i) {
      var g = c + q[2],
        u = g - Math.floor(g),
        S = v * AP / f,
        z,
        up = 0;
      if (u < AP) z = S * (0.5 - u / AP);else {
        var w = (u - AP) / (1 - AP);
        z = S * (-0.5 + w * w * (3 - 2 * w));
        up = 0.13 * Math.sin(Math.PI * w);
      }
      var pie = en(q[0], q[1] + z),
        ca = add(o, add(mul(X, q[0]), mul(d, q[1])));
      pie[1] += up;
      ca[1] = y + 0.775 + Math.tan(pend * G2R) * q[1];
      var D = sub(pie, ca),
        L = Math.min(YM + YC - 0.004, largo(D)),
        e = norma(D),
        h = (YM * YM - YC * YC + L * L) / (2 * L),
        r = Math.sqrt(Math.max(0, YM * YM - h * h)),
        n = mul(d, q[3]);
      n = norma(sub(n, mul(e, ve.dot(n, e))));
      var ro = add(ca, add(mul(e, h), mul(n, r))),
        fin = add(ca, mul(e, L));
      [['m', ca, ro], ['c', ro, fin]].forEach(function (s) {
        var Yy = norma(sub(s[1], s[2])),
          Zz = norma(cruz(X, Yy));
        ob.push({
          id: id + 'p' + i + s[0],
          geo: yakPata(s[0]),
          M: C.Me(s[1], X, Yy, Zz)
        });
      });
    });
  }

  /* ---------------- por el aire ---------------- */
  var _av = null;
  function avioneta() {
    if (_av) return _av;
    var m = new C.Malla(),
      bl = col(0xF7F5F0),
      ro = col(0xD9362B),
      am = col(0xFFC800),
      vi = col(0x1B2A3A),
      i;
    m.tubo([[0, 0.05, -7.2], [0, 0, -5], [0, -0.1, -2.5], [0, -0.1, 1.8], [0, -0.14, 3.6], [0, -0.28, 5.0], [0, -0.36, 5.7]], function (u) {
      return u < 0.40 ? lerp(0.20, 0.86, suave(0, 0.40, u)) : u < 0.72 ? 0.86 : lerp(0.86, 0.12, Math.pow(suave(0.70, 1.0, u), 1.4));
    }, bl, 12, 20);
    [-1, 1].forEach(function (l) {
      m.viga([l * 0.845, 0.06, -4.2], [l * 0.862, -0.02, 2.8], 0.02, 0.10, ro, 12);
      m.viga([l * 0.80, -0.10, -4.6], [l * 0.85, -0.17, 2.8], 0.02, 0.05, am, 12);
      for (i = 0; i < 6; i++) m.viga([l * 0.835, 0.32, -2.5 + i * 0.85], [l * 0.835, 0.32, -2.1 + i * 0.85], 0.035, 0.16, vi, 3);
      m.viga([l * 0.46, 0.34, 3.15], [l * 0.70, 0.30, 2.95], 0.22, 0.20, vi, 3);
      m.viga([l * 0.2, 0.92, 0.35], [l * 8.6, 1.10, 0.35], 0.82, 0.085, bl, 12);
      m.viga([l * 7.4, 1.09, 0.35], [l * 8.65, 1.115, 0.35], 0.84, 0.092, ro, 12);
      m.viga([l * 0.62, -0.42, 0.4], [l * 3.0, 0.98, 0.4], 0.06, 0.03, bl, 12);
      m.tubo([[l * 2.5, 0.86, -0.7], [l * 2.5, 0.84, 0.6], [l * 2.5, 0.84, 1.6], [l * 2.5, 0.84, 1.95]], function (u) {
        return u < 0.8 ? 0.16 + 0.20 * suave(0, 0.4, u) : lerp(0.36, 0.10, suave(0.8, 1, u));
      }, bl, 12, 14);
      m.viga([l * 0.1, 0.92, -6.6], [l * 2.7, 0.98, -6.6], 0.44, 0.045, bl, 12);
      m.tubo([[l * 0.55, -0.62, -0.1], [l * 1.35, -1.32, -0.1]], 0.06, col(0x8E959E), 3, 7);
      m.tubo([[l * 1.24, -1.42, -0.1], [l * 1.48, -1.42, -0.1]], 0.36, col(0x17130F), 0, 18);
    });
    m.tubo([[-0.10, -1.42, 3.9], [0.10, -1.42, 3.9]], 0.28, col(0x17130F), 0, 16);
    m.tubo([[0, -0.6, 3.8], [0, -1.4, 3.9]], 0.05, col(0x8E959E), 3, 7);
    m.viga([0, 0.2, -6.5], [0, 2.3, -7.15], 0.055, 0.62, ro, 12, [0, 0, 1]);
    m.viga([0, 0.95, 0.35], [0, 0.96, 0.35], 0.8, 0.10, bl, 12);
    return _av = m.geo();
  }
  var _he = null;
  function hoja() {
    if (_he) return _he;
    var m = new C.Malla();
    [0, 1, 2].forEach(function (i) {
      var a = i * 2.0944,
        d = [Math.cos(a), Math.sin(a), 0];
      m.viga(mul(d, 0.05), mul(d, 1.18), 0.06, 0.012, col(0x2B2827), 0, [0, 0, 1]);
      m.viga(mul(d, 1.02), mul(d, 1.18), 0.062, 0.014, col(0xFFC800), 0, [0, 0, 1]);
    });
    return _he = m.geo();
  }
  function ponAvion(ob, id, M, t) {
    ob.push({
      id: id,
      geo: avioneta(),
      M: M,
      linea: 0.0012
    });
    [-1, 1].forEach(function (l) {
      ob.push({
        id: id + 'h' + l,
        geo: hoja(),
        M: C.matrizEn(M, [l * 2.5, 0.84, 2.02], 0, 0, t * 5400 * l),
        linea: 0
      });
    });
  }
  var _hl = {},
    _ro = null;
  function helicoptero(gris) {
    if (_hl[!!gris]) return _hl[!!gris];
    var m = new C.Malla(),
      ro = col(gris ? 0x5C646C : 0xD9362B),
      bl = col(gris ? 0x5C646C : 0xF7F5F0),
      vi = col(0x1B2A3A),
      ne = col(0x2B2827);
    C.bulto(m, [0, 0, 0.3], 1.0, 1, ro, 12, {
      d: 4,
      ru: 0,
      ey: 0.92
    });
    C.bulto(m, [0, 0.02, 1.0], 0.80, 1, vi, 3, {
      d: 4,
      ru: 0,
      ey: 0.90
    });
    C.bulto(m, [0, 0.10, -0.7], 0.86, 1, ro, 12, {
      d: 4,
      ru: 0,
      ey: 0.95
    });
    m.tubo([[0, 0.28, -1.0], [0, 0.36, -3.0], [0, 0.48, -5.0]], function (u) {
      return lerp(0.42, 0.10, u);
    }, bl, 12, 14);
    m.viga([0, 0.4, -4.75], [0, 1.45, -5.35], 0.04, 0.28, ro, 12, [0, 0, 1]);
    m.viga([-0.7, 0.45, -4.5], [0.7, 0.45, -4.5], 0.18, 0.03, ro, 12);
    m.tubo([[0, 0.75, -0.2], [0, 1.28, -0.2]], 0.09, ne, 3, 10);
    C.bulto(m, [0, 0.82, -0.35], 0.5, 1, bl, 12, {
      d: 3,
      ru: 0,
      ey: 0.55
    });
    [-1, 1].forEach(function (l) {
      m.tubo([[l * 0.85, -1.18, -1.5], [l * 0.85, -1.18, 1.3], [l * 0.85, -1.02, 1.65]], 0.045, ne, 3, 8);
      [-0.7, 0.7].forEach(function (z) {
        m.tubo([[l * 0.5, -0.7, z], [l * 0.85, -1.16, z]], 0.035, ne, 3, 7);
      });
      if (gris) return;
      m.viga([l * 0.965, 0.05, -0.35], [l * 0.965, 0.05, 0.05], 0.012, 0.055, bl, 12);
      m.viga([l * 0.965, 0.05, -0.20], [l * 0.965, 0.05, -0.10], 0.012, 0.19, bl, 12);
    });
    return _hl[!!gris] = m.geo();
  }
  function ponHeli(ob, id, M, t, gris) {
    ob.push({
      id: id,
      geo: helicoptero(gris),
      M: M,
      linea: 0.0012
    });
    if (!_ro) {
      var m = new C.Malla();
      for (var i = 0; i < 4; i++) {
        var a = i * 1.5708,
          d = [Math.cos(a), 0, Math.sin(a)];
        m.viga(mul(d, 0.1), mul(d, 4.9), 0.13, 0.014, col(0x2B2827), 0);
      }
      _ro = m.geo();
    }
    ob.push({
      id: id + 'r',
      geo: _ro,
      M: C.matrizEn(M, [0, 1.28, -0.2], 0, t * 2300),
      linea: 0
    });
  }

  /* ---------------- un pueblo de piedra en la ladera: casas con techo de chapa de colores ---------------- */
  function pueblo(L, alto, o) {
    o = o || {};
    var m = new C.Malla(),
      te = [0x3F7FA8, 0x14905F, 0xD9362B, 0x3F7FA8, 0x8E959E],
      pa = [0xF4F1EA, 0xE6DFD2, 0xD8CDBB];
    L.forEach(function (q, i) {
      var x = q[0],
        z = q[1],
        s = q[3] == null ? i : q[3],
        a = q[2] * G2R,
        w = 3.2 + 2.2 * azar(s),
        d = 2.3 + 0.8 * azar(s + 1),
        pi = azar(s + 2) < 0.55 ? 2 : azar(s + 2) < 0.8 ? 3 : 1,
        h = pi * 2.3,
        X = [Math.cos(a), 0, -Math.sin(a)],
        Z = [Math.sin(a), 0, Math.cos(a)],
        y0 = Math.min(alto(x, z), alto(x + Z[0] * d, z + Z[2] * d)),
        p = [x, y0, z],
        T = function (u, y, v) {
          return add(p, add(add(mul(X, u), mul(Z, v)), [0, y, 0]));
        },
        caja = function (u, y, v, a1, b1, c1, co, ti) {
          m.viga(T(u - a1, y, v), T(u + a1, y, v), c1, b1, col(co), ti || 0);
        };
      caja(0, -1.5, 0, w / 2 + 0.05, 1.7, d / 2 + 0.05, 0x8C8580, 9);
      caja(0, h / 2, 0, w / 2, h / 2, d / 2, pa[s % 3]);
      for (var f = 0; f < pi; f++) for (var k = 0; k < 4; k++) {
        var u = -w / 2 + (k + 0.5) * w / 4,
          y = f * 2.3 + 1.25;
        if (f === 0 && k === 1) {
          caja(u, 0.95, d / 2, 0.36, 0.95, 0.04, 0x96683C);
          continue;
        }
        caja(u, y, d / 2, 0.36, 0.48, 0.03, [0x14905F, 0x3F7FA8, 0xD9362B][s % 3]);
        caja(u, y, d / 2 + 0.012, 0.28, 0.40, 0.03, 0x2A3440, 3);
      }
      var c = col(te[Math.floor(azar(s + 5) * 5)]),
        b = w / 2 + 0.35,
        e = d / 2 + 0.45,
        al = 0.95;
      [1, -1].forEach(function (l) {
        cara(m, [T(-b, h - 0.12, l * e), T(b, h - 0.12, l * e), T(b, h + al, 0), T(-b, h + al, 0)], c, 12, 1, [0, 1, 0]);
        cara(m, [T(-b, h - 0.20, l * e), T(b, h - 0.20, l * e), T(b, h - 0.12, l * e), T(-b, h - 0.12, l * e)], c, 12, 0.8, mul(Z, l));
      });
      [1, -1].forEach(function (l) {
        cara(m, [T(l * w / 2, h - 0.02, -d / 2), T(l * w / 2, h - 0.02, d / 2), T(l * w / 2, h + al * 0.86, 0)], col(pa[s % 3]), 0, 1, mul(X, l));
      });
    });
    return m.geo();
  }
  Object.assign(C, {
    caraPlana: cara,
    cordillera: cordillera,
    plumero: plumero,
    ventisca: ventisca,
    serac: serac,
    seracs: seracs,
    carambanos: carambanos,
    escalera: escalera,
    piolet: piolet,
    carpa: carpa,
    oracion: oracion,
    monton: monton,
    puente: puente,
    yak: yak,
    ponAvion: ponAvion,
    ponHeli: ponHeli,
    puebloSherpa: pueblo
  });
})(window);
