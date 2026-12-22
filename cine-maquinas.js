/* GENERADO por compilar.js desde cine-maquinas.jsx — no editar a mano. */
/* ============================================================
   CINE-MAQUINAS — agrega a window.CINE lo que rueda: la bici (medidas de CINE.BICI, las que usa pedalea),
   el monoplaza en cuatro escalones (F4, F3, F2 y F1, sin copiar el auto ni los colores de ningun equipo) y el kart.
   Cada maquina: origen en el suelo, adelante +z, +x es su izquierda. Las ruedas van aparte porque giran.
     C.ponBici(ob, id, R, { cuadro, detalle, acople }, t)        R = lo que devuelve C.pedalea
     C.ponAuto(ob, id, A, M, { giro, dobla, suspende })          A = C.monoplaza('f1', { color, ... }) o C.kart({...})
     C.sentado(t, A, M, o)                                       la pose de quien maneja (usa C.maneja)
   Va despues de cine-deportes.jsx.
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
    G2R = C.G2R,
    PI2 = Math.PI * 2;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    dot = ve.dot,
    cruz = ve.cruz,
    norma = ve.norma,
    largo = ve.largo,
    mez = ve.mez,
    Malla = C.Malla,
    col = C.colorL;
  var NEG = 0x1A1B1E,
    CARB = 0x232529,
    GOMA = 0x1D1D1F,
    PLATA = 0xA9ADB3;

  /* ---------------- superficies ---------------- */
  // una piel: f(u, v) -> [x, y, z], cerrada en u; el color se decide por cuadrito (los bordes de color quedan nitidos)
  function piel(m, f, nu, nv, color, tipo, o) {
    o = o || {};
    var P = [],
      N = [],
      i,
      j,
      cen = [],
      abierta = !!o.abierta,
      mu = abierta ? nu + 1 : nu,
      wrap = function (i) {
        return abierta ? clamp(i, 0, nu) : (i + nu) % nu;
      };
    for (j = 0; j <= nv; j++) {
      var fi = [],
        c = [0, 0, 0];
      for (i = 0; i < mu; i++) {
        var p = f(i / nu, j / nv);
        fi.push(p);
        c = add(c, mul(p, 1 / mu));
      }
      P.push(fi);
      cen.push(c);
    }
    var s = 0;
    for (j = 0; j <= nv; j++) {
      fi = [];
      for (i = 0; i < mu; i++) {
        var a = P[j][wrap(i + 1)],
          b = P[j][wrap(i - 1)],
          c1 = P[Math.min(nv, j + 1)][i],
          d = P[Math.max(0, j - 1)][i],
          n = cruz(sub(a, b), sub(c1, d)),
          l = largo(n);
        if (l < 1e-10) n = sub(P[j][i], cen[j]);
        n = norma(n);
        fi.push(n);
        s += dot(n, o.hacia ? o.hacia : sub(P[j][i], cen[j]));
      }
      N.push(fi);
    }
    var sg = (s < 0 ? -1 : 1) * (o.adentro ? -1 : 1),
      cache = {},
      fc = typeof color === 'function' ? color : null,
      ao = o.ao;
    var v = function (i, j, cc) {
      i = wrap(i);
      var k = i + '_' + j + '_' + cc;
      if (cache[k] != null) return cache[k];
      var p = P[j][i];
      return cache[k] = m.v(p, mul(N[j][i], sg), col(cc), tipo, ao == null ? 1 : typeof ao === 'function' ? ao(p, i / nu, j / nv) : ao);
    };
    for (j = 0; j < nv; j++) for (i = 0; i < nu; i++) {
      var cc = fc ? fc((i + 0.5) / nu, (j + 0.5) / nv, P[j][wrap(i)]) : color;
      if (cc == null) continue;
      if (sg > 0) m.cuad(v(i, j, cc), v(i + 1, j, cc), v(i + 1, j + 1, cc), v(i, j + 1, cc));else m.cuad(v(i, j, cc), v(i, j + 1, cc), v(i + 1, j + 1, cc), v(i + 1, j, cc));
    }
    (o.tapas || []).forEach(function (j0) {
      var j = j0 ? nv : 0,
        dir = norma(sub(cen[j], cen[j ? nv - 1 : 1])),
        cc = o.colorTapa || (fc ? fc(0.5, j0 ? 1 : 0, cen[j]) : color),
        q = m.v(cen[j], dir, col(cc), o.tipoTapa == null ? tipo : o.tipoTapa, 0.7),
        an = P[j].map(function (p) {
          return m.v(p, dir, col(cc), o.tipoTapa == null ? tipo : o.tipoTapa, 0.8);
        }),
        e = cruz(sub(P[j][1], cen[j]), sub(P[j][2], cen[j]));
      for (var i = 0; i < nu; i++) {
        if (dot(e, dir) > 0) m.tri(q, an[i], an[(i + 1) % nu]);else m.tri(q, an[(i + 1) % nu], an[i]);
      }
    });
  }
  // el contorno de una seccion: superelipse con techo y panza distintos. S = { x, y, w, a (hacia arriba), b (hacia abajo), e (2 = ovalo, 5 = caja), eb }
  function seccion(S, u) {
    var t = u * PI2,
      c = Math.cos(t),
      s = Math.sin(t),
      e = s < 0 && S.eb ? S.eb : S.e || 2.4,
      k = Math.pow(Math.pow(Math.abs(c), e) + Math.pow(Math.abs(s), e), -1 / e);
    return [S.x + S.w * c * k, S.y + (s > 0 ? S.a : S.b) * s * k];
  }
  // T: [[z, x, y, w, a, b, e], ...] -> la forma suave que pasa por esas secciones
  function forma(T) {
    var cam = [0, 1, 2, 3, 4, 5].map(function (i) {
      return T.map(function (q) {
        return [q[0], q[i + 1] == null ? 2.6 : q[i + 1]];
      });
    });
    return function (z) {
      return {
        x: curva(cam[0], z),
        y: curva(cam[1], z),
        w: curva(cam[2], z),
        a: curva(cam[3], z),
        b: curva(cam[4], z),
        e: curva(cam[5], z)
      };
    };
  }
  function casco(m, T, nu, nv, color, tipo, o) {
    var F = forma(T),
      z0 = T[0][0],
      z1 = T[T.length - 1][0];
    piel(m, function (u, v) {
      var z = lerp(z0, z1, v),
        p = seccion(F(z), u);
      return [p[0] * (o && o.lado || 1), p[1], z];
    }, nu, nv, color, tipo, o);
  }
  // torno alrededor de X: L = [[x, r], ...]; las esquinas quedan vivas (cada tramo con su normal)
  function torno(m, L, seg, color, tipo, c, ao) {
    c = c || [0, 0, 0];
    for (var k = 0; k < L.length - 1; k++) {
      var a = L[k],
        b = L[k + 1],
        dx = b[0] - a[0],
        dr = b[1] - a[1],
        l = Math.sqrt(dx * dx + dr * dr) || 1,
        nx = -dr / l,
        nr = dx / l,
        cc = col(a[2] || color),
        an = [],
        j,
        t = a[3] == null ? tipo : a[3];
      for (j = 0; j <= seg; j++) {
        var w = j / seg * PI2,
          co = Math.cos(w),
          s = Math.sin(w),
          n = [nx, nr * co, nr * s];
        an.push([m.v([c[0] + a[0], c[1] + a[1] * co, c[2] + a[1] * s], n, cc, t, ao == null ? 1 : ao), m.v([c[0] + b[0], c[1] + b[1] * co, c[2] + b[1] * s], n, cc, t, ao == null ? 1 : ao)]);
      }
      for (j = 0; j < seg; j++) m.cuad(an[j][0], an[j][1], an[j + 1][1], an[j + 1][0]);
    }
  }
  // un perfil de ala: de x0 a x1; P(s) -> { y, z, cu (cuerda), an (grados, la cola hacia arriba), gr (grueso) }; s de 0 a 1
  function ala(m, x0, x1, P, color, tipo, o) {
    var nu = 14;
    piel(m, function (u, v) {
      var x = lerp(x0, x1, v),
        q = P(v),
        a = u * PI2,
        c = (1 - Math.cos(a)) / 2,
        y = Math.sin(a) * (q.gr || 0.09) * Math.pow(1 - c, 0.6) * q.cu * 0.9 - (q.cv == null ? 0.10 : q.cv) * q.cu * 4 * c * (1 - c),
        an = q.an * G2R,
        dz = -c * q.cu,
        dy = y;
      return [x, q.y + dy * Math.cos(an) - dz * Math.sin(an), q.z + dz * Math.cos(an) + dy * Math.sin(an) * 0.5];
    }, nu, o && o.nv || 14, color, tipo, Object.assign({
      tapas: [0, 1]
    }, o || {}));
  }
  function placa(m, pts, x, g, color, tipo) {
    // una chapa vertical: el contorno [[z, y], ...] en x, de grueso g
    [1, -1].forEach(function (s) {
      var c = [0, 0];
      pts.forEach(function (p) {
        c[0] += p[0] / pts.length;
        c[1] += p[1] / pts.length;
      });
      var q = m.v([x + s * g, c[1], c[0]], [s, 0, 0], col(color), tipo, 1),
        a = pts.map(function (p) {
          return m.v([x + s * g, p[1], p[0]], [s, 0, 0], col(color), tipo, 1);
        }),
        e = (pts[0][0] - c[0]) * (pts[1][1] - c[1]) - (pts[0][1] - c[1]) * (pts[1][0] - c[0]);
      for (var i = 0; i < pts.length; i++) {
        var j = (i + 1) % pts.length;
        if (e * s < 0) m.tri(q, a[i], a[j]);else m.tri(q, a[j], a[i]);
      }
    });
    for (var i = 0; i < pts.length; i++) {
      var a = pts[i],
        b = pts[(i + 1) % pts.length];
      m.viga([x, a[1], a[0]], [x, b[1], b[0]], g * 0.99, g * 0.6, col(color), tipo);
    }
  }

  /* ============================================================
     LA BICI
     ============================================================ */
  var _bicis = {};
  function bici(o) {
    o = Object.assign({
      cuadro: 0xFFC800,
      detalle: 0x17181B,
      acople: false
    }, o || {});
    var k = JSON.stringify(o);
    if (_bicis[k]) return _bicis[k];
    var B = C.BICI,
      cj = B.caja,
      rR = B.rueda,
      m = new Malla(),
      c = col(o.cuadro),
      d = col(o.detalle),
      n = col(NEG),
      ZT = -0.415,
      ZD = 0.585;
    var tubo = function (a, b, r0, r1, cc, t, l) {
      var P = [];
      for (var i = 0; i <= 6; i++) P.push(mez(a, b, i / 6));
      m.tubo(P, function (u) {
        return lerp(r0, r1, u);
      }, cc, t == null ? 12 : t, l || 12);
    };
    // los tubos con seccion alta (aerodinamicos): dos radios
    var aero = function (a, b, w, h0, h1, cc) {
      var Z = norma(sub(b, a)),
        X = [1, 0, 0],
        Y = cruz(Z, X);
      piel(m, function (u, v) {
        var p = mez(a, b, v),
          an = u * PI2,
          h = lerp(h0, h1, v);
        return add(p, add(mul(X, Math.cos(an) * w), mul(Y, Math.sin(an) * h)));
      }, 14, 5, typeof cc === 'function' ? cc : o.cuadro, 12, {
        tapas: [0, 1]
      });
    };
    var dir0 = [0, 0.705, 0.424],
      dir1 = [0, 0.868, 0.374],
      asi = [0, 0.80, -0.158];
    aero(cj, dir0, 0.024, 0.036, 0.036);
    aero(cj, asi, 0.017, 0.034, 0.026);
    aero(add(asi, [0, -0.012, 0.004]), add(dir1, [0, -0.028, 0]), 0.016, 0.02, 0.024);
    aero(dir0, dir1, 0.024, 0.030, 0.028);
    [1, -1].forEach(function (s) {
      var h = [s * 0.062, rR, ZT];
      tubo([s * 0.035, cj[1] - 0.004, -0.03], h, 0.012, 0.009, c);
      tubo([s * 0.012, asi[1] - 0.06, asi[2] + 0.012], h, 0.008, 0.007, c);
      m.tubo([[s * 0.022, dir0[1] - 0.012, dir0[2] + 0.006], [s * 0.046, 0.60, 0.462], [s * 0.052, 0.47, 0.515], [s * 0.054, rR, ZD]], function (u) {
        return lerp(0.015, 0.008, u);
      }, d, 12, 10);
      m.tubo([[s * 0.048, rR, ZD], [s * 0.064, rR, ZD]], 0.012, n, 3, 8);
      m.tubo([[s * 0.052, rR, ZT], [s * 0.072, rR, ZT]], 0.012, n, 3, 8);
    });
    piel(m, function (u, v) {
      var a = u * PI2,
        b = (v - 0.5) * Math.PI;
      return [Math.cos(a) * Math.cos(b) * 0.033, dir0[1] - 0.004 + Math.sin(b) * 0.02, dir0[2] + 0.003 + Math.sin(a) * Math.cos(b) * 0.033];
    }, 12, 6, o.detalle, 12);
    m.tubo([[-0.034, cj[1], 0], [0.034, cj[1], 0]], 0.024, n, 3, 12);
    tubo(asi, [0, 0.905, -0.192], 0.0135, 0.0135, n, 3);
    // el asiento: angosto adelante, ancho atras
    piel(m, function (u, v) {
      var a = u * PI2,
        w = curva([[0, 0.004], [0.06, 0.017], [0.45, 0.026], [0.75, 0.058], [0.93, 0.07], [1, 0.05]], v),
        y = Math.sin(a) > 0 ? 0.014 : 0.024;
      return [Math.cos(a) * w, 0.925 + Math.sin(a) * y + 0.010 * Math.pow(v, 3) - 0.006 * Math.sin(v * 3), lerp(-0.075, -0.325, v)];
    }, 14, 16, o.detalle, 0, {
      tapas: [0, 1]
    });
    // el manubrio: recto, los acoples de los frenos y la curva de abajo
    tubo([0, 0.862, 0.376], [0, 0.915, 0.36], 0.017, 0.017, n, 3);
    tubo([0, 0.905, 0.365], [0, 0.935, 0.462], 0.015, 0.016, n, 3);
    var barra = [];
    [-1, 1].forEach(function (s) {
      var L = [[s * 0.0, 0.935, 0.465], [s * 0.10, 0.937, 0.465], [s * 0.175, 0.938, 0.470], [s * 0.202, 0.937, 0.50], [s * 0.205, 0.932, 0.545], [s * 0.206, 0.895, 0.575], [s * 0.206, 0.845, 0.565], [s * 0.207, 0.815, 0.525], [s * 0.209, 0.808, 0.46], [s * 0.21, 0.812, 0.415]];
      var P = [];
      for (var i = 0; i <= 40; i++) {
        var x = i / 40 * (L.length - 1),
          a = Math.min(L.length - 2, Math.floor(x)),
          f = x - a,
          p0 = L[Math.max(0, a - 1)],
          p1 = L[a],
          p2 = L[a + 1],
          p3 = L[Math.min(L.length - 1, a + 2)];
        P.push([0, 1, 2].map(function (q) {
          return 0.5 * (2 * p1[q] + (p2[q] - p0[q]) * f + (2 * p0[q] - 5 * p1[q] + 4 * p2[q] - p3[q]) * f * f + (3 * p1[q] - p0[q] - 3 * p2[q] + p3[q]) * f * f * f);
        }));
      }
      m.tubo(P, 0.0155, d, 0, 10);
      barra.push(P);
      piel(m, function (u, v) {
        var a = u * PI2,
          p = [s * lerp(0.204, 0.196, v), curva([[0, 0.932], [0.6, 0.957], [1, 1.0]], v), lerp(0.535, 0.632, v)],
          w = curva([[0, 0.012], [0.4, 0.0185], [1, 0.013]], v);
        return [p[0] + Math.cos(a) * w, p[1] + Math.sin(a) * w * 1.25, p[2] - Math.sin(a) * w * 0.5];
      }, 10, 8, NEG, 0, {
        tapas: [0, 1]
      });
      m.tubo([[s * 0.2, 0.955, 0.617], [s * 0.205, 0.91, 0.638], [s * 0.209, 0.855, 0.624]], 0.007, n, 3, 6);
      if (o.acople) {
        m.tubo([[s * 0.062, 0.952, 0.44], [s * 0.060, 0.985, 0.60], [s * 0.060, 1.0, 0.72], [s * 0.055, 1.035, 0.80]], 0.013, d, 0, 8);
        piel(m, function (u, v) {
          var a = u * PI2;
          return [s * 0.085 + Math.cos(a) * 0.042, 0.985 + Math.sin(a) * 0.012 + 0.02 * Math.abs(Math.cos(a)), lerp(0.36, 0.50, v)];
        }, 12, 3, o.detalle, 2, {
          tapas: [0, 1]
        });
        m.tubo([[s * 0.08, 0.94, 0.45], [s * 0.085, 0.98, 0.43]], 0.012, n, 3, 6);
      }
    });
    // la caramañola en el tubo de abajo, y los cambios
    var pb = mez(cj, dir0, 0.46),
      Zb = norma(sub(dir0, cj)),
      Yb = norma(cruz(Zb, [1, 0, 0]));
    if (Yb[1] < 0) Yb = mul(Yb, -1);
    pb = add(pb, mul(Yb, 0.075));
    piel(m, function (u, v) {
      var a = u * PI2,
        r = curva([[0, 0.030], [0.05, 0.036], [0.68, 0.036], [0.76, 0.028], [0.82, 0.034], [0.92, 0.034], [0.94, 0.013], [1, 0.012]], v);
      return add(add(pb, mul(Zb, lerp(-0.10, 0.10, v))), add(mul([1, 0, 0], Math.cos(a) * r), mul(Yb, Math.sin(a) * r)));
    }, 14, 26, function (u, v) {
      return v > 0.76 ? 0x17181B : v > 0.3 && v < 0.5 ? 0xD9362B : 0xF4F1EA;
    }, 2, {
      tapas: [0, 1]
    });
    m.tubo([[-0.062, rR - 0.03, ZT + 0.005], [-0.066, rR - 0.085, ZT + 0.03], [-0.062, rR - 0.15, ZT + 0.045]], 0.011, n, 3, 6);
    // la cadena: arriba y abajo
    m.viga([-0.046, cj[1] + 0.093, -0.02], [-0.046, rR + 0.032, ZT], 0.004, 0.005, col(0x3A3B3F), 3);
    m.viga([-0.046, cj[1] - 0.093, -0.02], [-0.058, rR - 0.16, ZT + 0.05], 0.004, 0.005, col(0x3A3B3F), 3);
    var cuadro = m.geo();
    var rueda = function (tras) {
      var m = new Malla(),
        R = rR,
        L = [],
        i,
        seg = 56,
        w = 0.0135;
      for (i = 0; i <= 8; i++) {
        var a = -Math.PI * 0.62 + i / 8 * Math.PI * 1.24;
        L.push([Math.sin(a) * w, R - 0.0135 + Math.cos(a) * w]);
      }
      torno(m, L, seg, GOMA, 0);
      var h = 0.052;
      torno(m, [[-0.010, R - 0.018], [-0.0135, R - 0.036], [-0.010, R - 0.018 - h], [0, R - 0.024 - h], [0.010, R - 0.018 - h], [0.0135, R - 0.036], [0.010, R - 0.018]].map(function (q) {
        return [q[0], q[1]];
      }).reverse().map(function (q) {
        return [q[0], q[1]];
      }), seg, o.detalle, 12);
      torno(m, [[-0.034, 0.0], [-0.034, 0.019], [0.034, 0.019], [0.034, 0.0]], 14, NEG, 3);
      if (tras) torno(m, [[-0.058, 0.0], [-0.058, 0.032], [-0.036, 0.052], [-0.034, 0.0]], 24, 0x6D7177, 3);
      for (i = 0; i < 18; i++) {
        var an = i / 18 * PI2,
          a2 = an + (i % 4 < 2 ? 0.16 : -0.16),
          s = i % 2 ? 1 : -1;
        m.tubo([[s * 0.028, Math.cos(an) * 0.018, Math.sin(an) * 0.018], [s * 0.004, Math.cos(a2) * (R - 0.07), Math.sin(a2) * (R - 0.07)]], 0.0021, col(0x2C2D31), 3, 4);
      }
      // la marca en el perfil: tres tramos de color, para que se vea girar
      for (i = 0; i < 3; i++) for (var j = 0; j < 6; j++) {
        var b0 = i / 3 * PI2 + j * 0.085,
          b1 = b0 + 0.085,
          r0 = R - 0.064,
          r1 = R - 0.040;
        [1, -1].forEach(function (s) {
          var x = s * 0.0142,
            q = [[r0, b0], [r0, b1], [r1, b1], [r1, b0]].map(function (e) {
              return m.v([x, Math.cos(e[1]) * e[0], Math.sin(e[1]) * e[0]], [s, 0, 0], col(o.cuadro), 2, 1);
            });
          if (s < 0) m.cuad(q[0], q[1], q[2], q[3]);else m.cuad(q[3], q[2], q[1], q[0]);
        });
      }
      return m.geo();
    };
    // las bielas y el plato (giran alrededor de la caja del pedal; el origen es su centro). Con ph = 0 la izquierda esta arriba
    m = new Malla();
    torno(m, [[-0.050, 0.055], [-0.050, 0.098], [-0.043, 0.098], [-0.043, 0.055], [-0.050, 0.055]], 40, 0x3A3B3F, 3);
    for (var i = 0; i < 5; i++) {
      var an = i / 5 * PI2;
      m.tubo([[-0.048, 0, 0], [-0.047, Math.cos(an) * 0.075, Math.sin(an) * 0.075]], 0.009, n, 3, 6);
    }
    m.tubo([[0.042, 0, 0], [0.066, B.biela * 0.5, 0], [0.072, B.biela, 0]], 0.012, n, 3, 8);
    m.tubo([[-0.052, 0, 0], [-0.066, -B.biela * 0.5, 0], [-0.072, -B.biela, 0]], 0.012, n, 3, 8);
    m.tubo([[0.066, B.biela, 0], [0.125, B.biela, 0]], 0.007, col(PLATA), 3, 6);
    m.tubo([[-0.066, -B.biela, 0], [-0.125, -B.biela, 0]], 0.007, col(PLATA), 3, 6);
    var biela = m.geo();
    m = new Malla();
    m.viga([0, 0, -0.045], [0, 0, 0.045], 0.036, 0.008, n, 0);
    var pedal = m.geo();
    return _bicis[k] = {
      cuadro: cuadro,
      delante: rueda(0),
      detras: rueda(1),
      biela: biela,
      pedal: pedal,
      ZT: ZT,
      ZD: ZD
    };
  }
  function matriz(M, p, rx, ry, rz) {
    var T = global.THREE,
      a = C.Mr(p || [0, 0, 0], (rx || 0) / G2R, ry || 0, rz || 0);
    return new T.Matrix4().multiplyMatrices(M, a);
  }
  function ponBici(ob, id, R, o, mas) {
    var b = bici(o),
      M = R.M,
      B = C.BICI,
      q = Object.assign({}, mas || {}),
      k = function (n, g, m) {
        ob.push(Object.assign({
          id: id + n,
          geo: g,
          M: m
        }, q));
      };
    k('c', b.cuadro, M);
    k('a', b.detras, matriz(M, [0, B.rueda, b.ZT], R.rueda));
    k('d', b.delante, matriz(M, [0, B.rueda, b.ZD], R.rueda));
    k('b', b.biela, matriz(M, B.caja, R.pedal));
    [1, -1].forEach(function (s, i) {
      var g = R.pedal + (i ? Math.PI : 0),
        c = Math.cos(g),
        e = Math.sin(g),
        inc = 14 + 13 * Math.cos(g + 1.9);
      k('p' + i, b.pedal, matriz(M, [s * 0.112, B.caja[1] + B.biela * c, B.caja[2] + B.biela * e], inc * G2R));
    });
  }
  global.CINE_MAQ = {
    piel: piel,
    casco: casco,
    torno: torno,
    ala: ala,
    placa: placa,
    seccion: seccion,
    forma: forma
  };
  Object.assign(C, {
    bici: bici,
    ponBici: ponBici,
    matrizEn: matriz
  });
})(window);
