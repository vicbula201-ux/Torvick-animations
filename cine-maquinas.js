/* GENERADO por compilar.js desde cine-maquinas.jsx — no editar a mano. */
/* ============================================================
   CINE-MAQUINAS — agrega a window.CINE lo que rueda: la bici (medidas de CINE.BICI, las que usa pedalea),
   el monoplaza en cuatro escalones (F4, F3, F2 y F1, sin copiar el auto ni los colores de ningun equipo) y el kart.
   Cada maquina: origen en el suelo, adelante +z, +x es su izquierda. Las ruedas van aparte porque giran.
     C.ponBici(ob, id, R, { cuadro, detalle, acople }, t)        R = lo que devuelve C.pedalea
     C.ponAuto(ob, id, A, P, { s, dobla, volante })              A = C.monoplaza('f1', { color, ... }) o C.kart({...}); P = C.plantaAuto({ p, rumbo, rola, cabecea })
     C.maneja(A.S, P, { gira, mira, fuerza })                    la pose de quien maneja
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

  /* ============================================================
     EL MONOPLAZA: F4, F3, F2 y F1. Una sola forma con medidas distintas (largo, ruedas, alas, aro)
     ============================================================ */
  var NIV = {
    f4: {
      eje: 1.42,
      via: 0.70,
      rd: [0.285, 0.21],
      rt: [0.285, 0.26],
      ala: 0.72,
      flaps: 1,
      alaT: 0.44,
      altoT: 0.86,
      pod: 0.50,
      narizL: 2.12,
      k: 0.90,
      aleta: 0
    },
    f3: {
      eje: 1.50,
      via: 0.74,
      rd: [0.29, 0.23],
      rt: [0.30, 0.30],
      ala: 0.80,
      flaps: 1,
      alaT: 0.46,
      altoT: 0.88,
      pod: 0.54,
      narizL: 2.24,
      k: 0.94,
      aleta: 0
    },
    f2: {
      eje: 1.62,
      via: 0.78,
      rd: [0.33, 0.27],
      rt: [0.34, 0.36],
      ala: 0.88,
      flaps: 2,
      alaT: 0.48,
      altoT: 0.92,
      pod: 0.58,
      narizL: 2.42,
      k: 0.97,
      aleta: 1
    },
    f1: {
      eje: 1.76,
      via: 0.80,
      rd: [0.36, 0.305],
      rt: [0.36, 0.40],
      ala: 0.98,
      flaps: 3,
      alaT: 0.50,
      altoT: 0.94,
      pod: 0.62,
      narizL: 2.66,
      k: 1.0,
      aleta: 1
    }
  };
  // donde va sentado quien maneja (en los ejes del auto)
  var PUESTO = {
    asiento: [0, 0.225, 0.56],
    recuesta: 40,
    volante: {
      c: [0, 0.535, 0.735],
      incl: 16,
      r: 0.135
    },
    pies: [0.085, 0.27, 1.37],
    pieCab: -62,
    polo: [0.3, 1, 0.1]
  };
  var _autos = {};
  function llanta(r, w, lado, o) {
    // goma lisa, franja de color en el costado y tapa con rayos (para que se vea girar)
    var m = new Malla(),
      h = w / 2,
      rl = r * 0.64,
      L = [[-h * 0.70, rl], [-h * 0.98, rl + (r - rl) * 0.30], [-h, rl + (r - rl) * 0.62], [-h * 0.90, r * 0.975], [-h * 0.74, r], [h * 0.74, r], [h * 0.90, r * 0.975], [h, rl + (r - rl) * 0.62], [h * 0.98, rl + (r - rl) * 0.30], [h * 0.70, rl]],
      i,
      s = lado;
    for (i = 0; i < L.length - 1; i++) torno(m, [L[i], L[i + 1]], 56, i === 1 || i === 7 ? o.franja : GOMA, 0);
    var x = s * h * 0.66,
      tapa = [[x, 0.0], [x, rl * 0.98], [x + s * 0.012, rl * 1.0], [s * h * 0.70, rl]];
    torno(m, s > 0 ? tapa.slice().reverse().map(function (q) {
      return q;
    }) : tapa, 48, 0x2A2C31, 3);
    torno(m, [[-s * h * 0.62, rl], [-s * h * 0.60, 0]].map(function (q) {
      return q;
    }), 32, 0x17181B, 0);
    torno(m, [[-s * h * 0.60, 0], [-s * h * 0.62, rl]], 32, 0x17181B, 0);
    for (i = 0; i < 9; i++) {
      var a = i / 9 * PI2,
        c = Math.cos(a),
        e = Math.sin(a),
        a2 = a + 0.16;
      m.viga([x + s * 0.004, c * rl * 0.20, e * rl * 0.20], [x + s * 0.004, Math.cos(a2) * rl * 0.93, Math.sin(a2) * rl * 0.93], rl * 0.045, 0.012, col(i % 3 ? 0x8B9098 : o.color), 3, [1, 0, 0]);
    }
    torno(m, s > 0 ? [[x + 0.034, 0], [x + 0.034, rl * 0.13], [x, rl * 0.16]].reverse() : [[x - 0.034, 0], [x - 0.034, rl * 0.13], [x, rl * 0.16]], 16, o.franja, 3);
    return m.geo();
  }
  function monoplaza(niv, o) {
    o = Object.assign({
      color: 0xFFC800,
      detalle: 0x17181B,
      acento: 0xF4F1EA,
      franja: 0xFFC800,
      num: 0
    }, o || {});
    var key = 'm' + niv + JSON.stringify(o);
    if (_autos[key]) return _autos[key];
    var N = NIV[niv],
      k = N.k,
      E = N.eje,
      m = new Malla(),
      c = o.color,
      d = o.detalle,
      ac = o.acento,
      i,
      zN = N.narizL,
      zT = -E,
      NG = col(CARB);
    var tub = function (P, r, cc, l) {
      m.tubo(P, r, col(cc), 3, l || 8);
    };
    // la nariz y el puesto de adelante (cerrado): del borde del habitaculo a la punta
    var pinta = function (u, v) {
      var s = Math.sin(u * PI2),
        cc = Math.cos(u * PI2);
      return s < -0.55 ? d : v > 0.86 ? ac : s > 0.80 && Math.abs(cc) < 0.36 && v < 0.80 ? d : c;
    };
    casco(m, [[0.88, 0, 0.42, 0.315, 0.20, 0.27, 3.6], [1.15, 0, 0.415, 0.275, 0.185, 0.24, 3.4], [E, 0, 0.385, 0.205, 0.150, 0.165, 3.2], [lerp(E, zN, 0.55), 0, 0.300, 0.135, 0.090, 0.085, 2.8], [zN - 0.06, 0, 0.225, 0.105, 0.045, 0.045, 2.6], [zN, 0, 0.215, 0.070, 0.022, 0.026, 2.4]], 40, 40, pinta, 12, {
      tapas: [1]
    });
    // el habitaculo: afuera, borde acolchado y adentro
    var S0 = forma([[-0.16, 0, 0.40, 0.355, 0.24, 0.32, 3.8], [0.35, 0, 0.41, 0.360, 0.215, 0.32, 4.0], [0.89, 0, 0.42, 0.315, 0.20, 0.27, 3.6]]),
      mb = 0.34;
    var uu = function (u) {
        return 0.5 - mb / 2 + u * (0.5 + mb);
      },
      pare = function (z, u, f) {
        var F = S0(z),
          p = seccion(F, uu(u));
        return [F.x + (p[0] - F.x) * f, F.y + (p[1] - F.y) * f, z];
      };
    piel(m, function (u, v) {
      return pare(lerp(-0.16, 0.89, v), u, 1);
    }, 40, 16, function (u, v) {
      return u < 0.10 || u > 0.90 ? d : Math.abs(u - 0.5) < 0.30 ? d : c;
    }, 12, {
      abierta: true,
      hacia: [0, -1, 0]
    });
    piel(m, function (u, v) {
      var p = pare(lerp(-0.16, 0.89, v), u, 0.80);
      p[1] = Math.max(p[1], 0.13);
      return p;
    }, 40, 12, 0x131416, 0, {
      abierta: true,
      hacia: [0, 1, 0],
      ao: 0.7
    });
    [0, 1].forEach(function (q) {
      var P = [];
      for (i = 0; i <= 14; i++) {
        var z = lerp(-0.14, 0.89, i / 14),
          a = pare(z, q, 1),
          b = pare(z, q, 0.80);
        P.push(mez(a, b, 0.5));
      }
      m.tubo(P, function (f) {
        return f > 0.94 ? 0.026 : 0.036;
      }, col(0x141517), 0, 10);
    });
    var arco = [];
    for (i = 0; i <= 14; i++) {
      var an = lerp(Math.PI * (1 - 0.0), 0, i / 14),
        pA = pare(0.89, 1, 0.9),
        pB = pare(0.89, 0, 0.9);
      arco.push([lerp(pB[0], pA[0], i / 14), lerp(pB[1], pA[1], i / 14) + 0.052 * Math.sin(i / 14 * Math.PI), 0.89 + 0.02 * Math.sin(i / 14 * Math.PI)]);
    }
    m.tubo(arco, 0.028, col(d), 12, 10);
    // el respaldo del casco
    piel(m, function (u, v) {
      var a = u * PI2;
      return [Math.cos(a) * 0.205 * lerp(0.92, 1.02, v), 0.66 + Math.sin(a) * 0.115, lerp(0.035, -0.20, v)];
    }, 24, 4, 0x1B1C1F, 0, {
      tapas: [0]
    });
    // la toma de aire y la tapa del motor
    casco(m, [[-E - 0.42, 0, 0.40, 0.050, 0.055, 0.055, 2.4], [-E + 0.1, 0, 0.43, 0.105, 0.115, 0.13, 2.6], [-1.05, 0, 0.50, 0.175, 0.205, 0.24, 2.6], [-0.55, 0, 0.60, 0.190, 0.265, 0.34, 2.5], [-0.20, 0, 0.72, 0.165, 0.235, 0.42, 2.4], [-0.03, 0, 0.80, 0.130, 0.165, 0.20, 2.3]], 36, 44, function (u, v) {
      var s = Math.sin(u * PI2),
        z = lerp(-E - 0.42, -0.03, v);
      return z > -0.09 ? d : s > 0.35 && z < -0.55 && z > -0.72 ? ac : s < -0.2 ? d : c;
    }, 12, {
      tapas: [1],
      colorTapa: 0x050506,
      tipoTapa: 0
    });
    // el cuerpo ancho de atras y los pontones
    casco(m, [[-E - 0.30, 0, 0.33, 0.09, 0.09, 0.11, 2.6], [-E + 0.25, 0, 0.33, 0.17, 0.13, 0.16, 3], [-0.75, 0, 0.36, 0.33, 0.20, 0.25, 3.4], [-0.10, 0, 0.40, 0.355, 0.23, 0.31, 3.8]], 32, 24, function (u) {
      return Math.sin(u * PI2) < 0.1 ? d : c;
    }, 12, {
      tapas: [1]
    });
    [1, -1].forEach(function (s) {
      var X = N.pod;
      casco(m, [[-E + 0.36, s * 0.27, 0.29, 0.09, 0.07, 0.09, 2.6], [-0.92, s * X * 0.72, 0.32, 0.18, 0.125, 0.17, 2.9], [-0.28, s * X * 0.95, 0.35, 0.265 * k, 0.165, 0.205, 3.4], [0.30, s * X, 0.385, 0.275 * k, 0.165, 0.185, 3.8], [0.56, s * X * 1.02, 0.40, 0.255 * k, 0.140, 0.150, 4]], 32, 30, function (u, v) {
        var a = Math.sin(u * PI2),
          z = lerp(-E + 0.36, 0.56, v);
        return a < -0.45 ? d : a < 0.10 && z > -0.62 && z < 0.34 ? ac : v > 0.965 ? d : c;
      }, 12, {
        tapas: [1],
        colorTapa: 0x060607,
        tipoTapa: 0
      });
      // el piso, con su borde levantado y las paletas
      m.viga([s * X * 0.60, 0.062, 0.98], [s * X * 0.60, 0.050, zT + 0.22], X * 0.62, 0.012, NG, 0);
      m.viga([s * X * 1.22, 0.082, 0.55], [s * X * 1.18, 0.070, zT + 0.44], 0.045, 0.008, NG, 0);
      [0, 1, 2].forEach(function (j) {
        placa(m, [[0.98 - j * 0.09, 0.07], [0.92 - j * 0.09, 0.30 - j * 0.03], [0.80 - j * 0.09, 0.30 - j * 0.03], [0.74 - j * 0.09, 0.07]], s * (X * 0.80 + j * 0.055), 0.004, j ? CARB : c, 3);
      });
      // el espejo
      m.tubo([[s * 0.31, 0.60, 0.80], [s * 0.45, 0.665, 0.795]], 0.008, NG, 3, 6);
      casco(m, [[0.735, s * 0.50, 0.675, 0.075, 0.032, 0.030, 3.4], [0.80, s * 0.50, 0.675, 0.080, 0.034, 0.032, 3], [0.845, s * 0.50, 0.675, 0.050, 0.020, 0.020, 2.4]], 16, 5, c, 12, {
        tapas: [0, 1],
        colorTapa: 0x9FB4C4,
        tipoTapa: 3
      });
      // la suspension: dos triangulos, el tirante y el semieje; el porta-masa con su toma de freno
      [[E, 0.20, N.rd, 1], [-E, 0.16, N.rt, -1]].forEach(function (q) {
        var z = q[0],
          xi = s * q[1],
          xo = s * (N.via - q[2][1] * 0.42),
          y = q[2][0],
          ade = q[3];
        [[0.10, 0.075], [-0.10, -0.085]].forEach(function (h, j) {
          var yo = y + h[0],
            yi = 0.40 + h[1] * (ade > 0 ? 0.9 : 1.1);
          tub([[xi, yi, z + 0.20], [xo, yo, z]], j ? 0.012 : 0.010, CARB, 6);
          tub([[xi, yi, z - 0.20], [xo, yo, z]], j ? 0.012 : 0.010, CARB, 6);
        });
        tub([[xi, 0.50, z - 0.03], [xo, y - 0.09, z]], 0.009, CARB, 6);
        tub([[xi, 0.38, z + (ade > 0 ? 0.09 : 0)], [xo, y, z + (ade > 0 ? 0.09 : 0)]], ade > 0 ? 0.008 : 0.017, CARB, 6);
        casco(m, [[z - 0.12, xo, y, 0.030, 0.11, 0.11, 3], [z + 0.13, xo - s * 0.012, y, 0.036, 0.125, 0.12, 3]], 12, 3, CARB, 0, {
          tapas: [0, 1]
        });
      });
      // el ala de adelante: planos y su placa del costado
      var W = N.ala,
        base = function (j, sm) {
          var a = suave(0.18, 1, sm);
          return {
            y: 0.075 + j * (0.034 + 0.030 * a) + 0.030 * a * (j ? 1 : 0.6) + (j ? 0 : 0.012 * Math.cos(sm * 3)),
            z: zN - 0.02 - j * 0.105 - 0.16 * sm * (j ? 0.75 : 0.9),
            cu: (j ? 0.125 : 0.21) * (j ? lerp(0.85, 1.12, sm) : 1),
            an: 5 + j * 13 + 6 * a,
            gr: 0.10
          };
        };
      for (i = 0; i <= N.flaps; i++) (function (j) {
        ala(m, s * (j ? 0.15 : 0.0), s * W, function (v) {
          return base(j, j ? lerp(0.15, 1, v) : v);
        }, j === 0 ? d : j === N.flaps ? ac : c, 12, {
          nv: 12
        });
      })(i);
      var ze = zN - 0.02 - 0.15;
      placa(m, [[ze + 0.05, 0.05], [ze + 0.02, 0.17], [ze - 0.16 - N.flaps * 0.07, 0.17 + N.flaps * 0.045], [ze - 0.26 - N.flaps * 0.08, 0.16 + N.flaps * 0.04], [ze - 0.26 - N.flaps * 0.08, 0.05]], s * W, 0.007, c, 12);
      m.viga([s * 0.075, 0.20, zN - 0.13], [s * 0.075, 0.10, zN - 0.13], 0.006, 0.06, NG, 12, [0, 0, 1]);
      // la placa del ala de atras
      var a0 = N.altoT,
        wz = -E - 0.38;
      placa(m, [[wz + 0.18, a0 - 0.10], [wz + 0.13, a0 + 0.10], [wz - 0.02, a0 + 0.145], [wz - 0.27, a0 + 0.145], [wz - 0.29, a0 - 0.12], [wz - 0.20, 0.30], [wz - 0.02, 0.28]], s * N.alaT, 0.009, c, 12);
      m.viga([s * 0.055, 0.44, -E - 0.30], [s * 0.055, a0 - 0.03, wz + 0.03], 0.008, 0.045, NG, 12, [0, 0, 1]);
    });
    var wz = -E - 0.38,
      a0 = N.altoT;
    ala(m, -N.alaT, N.alaT, function (v) {
      return {
        y: a0 + 0.012 * Math.cos((v - 0.5) * 3),
        z: wz + 0.11,
        cu: 0.25,
        an: 14,
        gr: 0.09
      };
    }, d, 12);
    ala(m, -N.alaT, N.alaT, function () {
      return {
        y: a0 + 0.075,
        z: wz - 0.135,
        cu: 0.14,
        an: 40,
        gr: 0.09
      };
    }, ac, 12);
    ala(m, -N.alaT, N.alaT, function () {
      return {
        y: 0.43,
        z: wz + 0.06,
        cu: 0.16,
        an: 20,
        gr: 0.09
      };
    }, d, 12);
    // el difusor, la luz de atras y el escape
    m.viga([0, 0.06, zT + 0.30], [0, 0.20, zT - 0.46], 0.44, 0.010, NG, 0);
    [-0.30, -0.10, 0.10, 0.30].forEach(function (x) {
      m.viga([x, 0.07, zT + 0.10], [x, 0.17, zT - 0.45], 0.005, 0.055, NG, 0);
    });
    m.viga([0, 0.27, wz - 0.13], [0, 0.35, wz - 0.13], 0.022, 0.014, col(0xFF2A1E), 7, [0, 0, 1]);
    torno(m, [[-0.03, 0.03], [0.03, 0.03]], 12, 0x2B2C30, 3, [0, 0.42, wz + 0.02]);
    m.tubo([[0, 0.44, -E - 0.2], [0, 0.455, wz + 0.02]], 0.046, col(0x54565C), 3, 14);
    if (N.aleta) placa(m, [[-0.62, 0.80], [-0.95, 0.86], [-E - 0.12, 0.80], [-E - 0.10, 0.50], [-0.62, 0.62]], 0, 0.006, c, 12);
    m.viga([0, 1.005, -0.13], [0, 1.005, -0.045], 0.042, 0.016, col(0x17181B), 12);
    m.viga([0, 0.95, -0.085], [0, 1.0, -0.085], 0.010, 0.025, NG, 12, [0, 0, 1]);
    // el aro de proteccion: un pilar adelante y el aro alrededor del casco
    var HA = 0.845;
    m.tubo([[0, 0.615, 1.02], [0, 0.72, 0.955], [0, HA - 0.012, 0.86]], function (u) {
      return lerp(0.026, 0.020, u);
    }, col(d), 12, 12);
    [1, -1].forEach(function (s) {
      var P = [[0, HA, 0.865], [s * 0.10, HA + 0.008, 0.845], [s * 0.20, HA + 0.010, 0.74], [s * 0.255, HA + 0.004, 0.55], [s * 0.275, HA - 0.012, 0.32], [s * 0.285, HA - 0.055, 0.12], [s * 0.300, 0.70, -0.04], [s * 0.300, 0.60, -0.13]],
        Q = [];
      for (i = 0; i <= 36; i++) {
        var x = i / 36 * (P.length - 1),
          a = Math.min(P.length - 2, Math.floor(x)),
          f = x - a,
          p0 = P[Math.max(0, a - 1)],
          p1 = P[a],
          p2 = P[a + 1],
          p3 = P[Math.min(P.length - 1, a + 2)];
        Q.push([0, 1, 2].map(function (n) {
          return 0.5 * (2 * p1[n] + (p2[n] - p0[n]) * f + (2 * p0[n] - 5 * p1[n] + 4 * p2[n] - p3[n]) * f * f + (3 * p1[n] - p0[n] - 3 * p2[n] + p3[n]) * f * f * f);
        }));
      }
      m.tubo(Q, 0.027, col(d), 12, 12);
    });
    var geo = m.geo();
    // el volante (aparte: gira). El origen es su centro, de cara a +z
    m = new Malla();
    m.viga([-0.085, 0, 0], [0.085, 0, 0], 0.050, 0.014, col(0x1D1E22), 12, [0, 0, 1]);
    [1, -1].forEach(function (s) {
      m.tubo([[s * 0.075, 0.066, 0], [s * 0.118, 0.070, 0], [s * 0.136, 0.035, 0], [s * 0.132, -0.045, 0], [s * 0.080, -0.060, 0]], 0.0145, col(0x101113), 0, 10);
    });
    m.viga([-0.045, 0.012, -0.016], [0.045, 0.012, -0.016], 0.026, 0.002, col(0x9BE3FF), 7, [0, 0, 1]);
    [[-0.062, 0.035, 0xE03A2F], [0.062, 0.035, 0x16A06A], [-0.066, -0.010, 0xFFC800], [0.066, -0.010, 0x3F7FA8], [-0.03, -0.036, 0xF4F1EA], [0.03, -0.036, 0xE07A2B]].forEach(function (b) {
      m.tubo([[b[0], b[1], -0.012], [b[0], b[1], -0.023]], 0.0075, col(b[2]), 12, 8);
    });
    m.tubo([[0, 0, 0.01], [0, -0.02, 0.30]], 0.02, NG, 3, 8);
    var vol = m.geo();
    var R = {};
    [1, -1].forEach(function (s) {
      R['d' + s] = llanta(N.rd[0], N.rd[1], s, o);
      R['t' + s] = llanta(N.rt[0], N.rt[1], s, o);
    });
    return _autos[key] = {
      tipo: niv,
      geo: geo,
      volante: vol,
      ruedas: [[1, E, N.via, N.rd, R.d1, 1], [-1, E, N.via, N.rd, R['d-1'], 1], [1, -E, N.via - (N.rt[1] - N.rd[1]) * 0.35, N.rt, R.t1, 0], [-1, -E, N.via - (N.rt[1] - N.rd[1]) * 0.35, N.rt, R['t-1'], 0]],
      S: PUESTO,
      largo: zN + E + 0.7,
      zN: zN,
      eje: E
    };
  }

  /* ============================================================
     EL KART
     ============================================================ */
  var PUESTOK = {
    asiento: [0, 0.165, -0.13],
    recuesta: 20,
    volante: {
      c: [0, 0.500, 0.335],
      incl: 38,
      r: 0.150
    },
    pies: [0.135, 0.165, 0.60],
    pieCab: -52,
    polo: [0.55, 1, 0.1]
  };
  function kart(o) {
    o = Object.assign({
      color: 0xFFC800,
      detalle: 0x17181B,
      acento: 0xF4F1EA,
      franja: 0xF4F1EA
    }, o || {});
    var key = 'k' + JSON.stringify(o);
    if (_autos[key]) return _autos[key];
    var m = new Malla(),
      c = o.color,
      d = o.detalle,
      ac = o.acento,
      i,
      ch = col(0xB9BEC6),
      y0 = 0.065;
    var tb = function (P, r, cc) {
      m.tubo(P, r || 0.016, cc || ch, 3, 10);
    };
    [1, -1].forEach(function (s) {
      tb([[s * 0.30, y0 + 0.02, -0.66], [s * 0.31, y0, -0.35], [s * 0.33, y0, 0.05], [s * 0.24, y0, 0.45], [s * 0.20, y0, 0.74]]);
      tb([[s * 0.20, y0, 0.56], [s * 0.42, y0 + 0.05, 0.55]]);
      tb([[s * 0.33, y0, 0.24], [s * 0.60, y0 + 0.04, 0.22], [s * 0.62, y0 + 0.04, -0.24], [s * 0.32, y0, -0.26]], 0.011);
    });
    tb([[-0.32, y0, -0.10], [0.32, y0, -0.10]]);
    tb([[-0.20, y0, 0.70], [0.20, y0, 0.70]]);
    tb([[-0.62, 0.14, -0.52], [0.62, 0.14, -0.52]], 0.021, col(0x8B9098));
    m.viga([0, y0 - 0.004, 0.02], [0, y0 - 0.004, 0.74], 0.225, 0.004, col(0x9AA0A8), 3);
    // los pontones, la nariz y el paragolpes de atras
    [1, -1].forEach(function (s) {
      casco(m, [[-0.34, s * 0.585, 0.155, 0.085, 0.060, 0.075, 3], [-0.20, s * 0.585, 0.170, 0.110, 0.085, 0.090, 3.4], [0.15, s * 0.575, 0.175, 0.115, 0.085, 0.095, 3.4], [0.36, s * 0.545, 0.160, 0.085, 0.055, 0.075, 3]], 24, 18, function (u, v) {
        var a = Math.cos(u * PI2) * s;
        return Math.sin(u * PI2) < -0.6 ? d : a > 0.5 && v > 0.2 && v < 0.8 ? ac : c;
      }, 12, {
        tapas: [0, 1]
      });
    });
    piel(m, function (u, v) {
      var a = u * PI2,
        x = lerp(-0.54, 0.54, v),
        t = Math.abs(v - 0.5) * 2,
        z = 0.88 - 0.20 * t * t * t,
        h = lerp(0.085, 0.055, t),
        g = lerp(0.115, 0.075, t * t);
      return [x, 0.125 + Math.sin(a) * h + (Math.sin(a) > 0 ? 0.030 * (1 - t) : 0), z + Math.cos(a) * g - 0.02 * Math.sin(a)];
    }, 24, 28, function (u, v) {
      return Math.abs(v - 0.5) < 0.13 ? ac : Math.abs(v - 0.5) > 0.40 ? d : c;
    }, 12, {
      tapas: [0, 1]
    });
    piel(m, function (u, v) {
      var a = u * PI2,
        x = lerp(-0.60, 0.60, v),
        t = Math.abs(v - 0.5) * 2;
      return [x, 0.165 + Math.sin(a) * 0.075, -0.76 + 0.05 * t * t + Math.cos(a) * 0.045];
    }, 18, 20, function (u, v) {
      return Math.floor(v * 10) % 2 ? d : c;
    }, 12, {
      tapas: [0, 1]
    });
    // el panel del frente
    piel(m, function (u, v) {
      var a = u * PI2,
        w = lerp(0.115, 0.135, v),
        y = lerp(0.23, 0.56, v),
        z = lerp(0.68, 0.47, v),
        b = 0.030 + 0.02 * Math.sin(v * Math.PI);
      return [Math.cos(a) * w * 1.0, y + Math.sin(a) * 0.012, z + Math.sin(a) * b + 0.05 * (1 - Math.cos(a) * Math.cos(a))];
    }, 28, 12, function (u, v) {
      return Math.sin(u * PI2) > 0 && v > 0.30 && v < 0.88 && Math.abs(Math.cos(u * PI2)) < 0.8 ? ac : c;
    }, 12, {
      tapas: [0, 1]
    });
    // el asiento, el tanque, el motor y su radiador
    piel(m, function (u, v) {
      var a = lerp(-1.75, 1.75, u),
        y = curva([[0, 0.105], [0.3, 0.090], [0.55, 0.13], [0.8, 0.34], [1, 0.58]], v),
        z = curva([[0, 0.16], [0.3, -0.02], [0.55, -0.20], [0.8, -0.32], [1, -0.40]], v),
        w = curva([[0, 0.17], [0.5, 0.205], [1, 0.175]], v),
        h = curva([[0, 0.08], [0.4, 0.15], [0.7, 0.16], [1, 0.07]], v),
        up = 1 - Math.cos(a),
        fw = suave(0.45, 0.9, v);
      return [Math.sin(a) * w, y + up * h * (1 - fw * 0.75), z + up * h * fw * 0.9];
    }, 24, 24, d, 12, {
      abierta: true,
      hacia: [0, 1, 0.6]
    });
    piel(m, function (u, v) {
      var a = lerp(-1.75, 1.75, u),
        y = curva([[0, 0.095], [0.3, 0.080], [0.55, 0.12], [0.8, 0.335], [1, 0.58]], v),
        z = curva([[0, 0.16], [0.3, -0.03], [0.55, -0.215], [0.8, -0.335], [1, -0.41]], v),
        w = curva([[0, 0.18], [0.5, 0.215], [1, 0.185]], v),
        h = curva([[0, 0.08], [0.4, 0.15], [0.7, 0.16], [1, 0.07]], v),
        up = 1 - Math.cos(a),
        fw = suave(0.45, 0.9, v);
      return [Math.sin(a) * w, y + up * h * (1 - fw * 0.75), z + up * h * fw * 0.9];
    }, 24, 24, d, 12, {
      abierta: true,
      hacia: [0, -1, -0.6]
    });
    casco(m, [[0.13, 0, 0.14, 0.085, 0.07, 0.07, 3.6], [0.38, 0, 0.14, 0.085, 0.07, 0.07, 3.6]], 16, 3, 0xD8DCE2, 13, {
      tapas: [0, 1]
    });
    [[-0.34, 0.24, 0.085, 0.13], [-0.34, 0.40, 0.065, 0.05]].forEach(function (q) {
      casco(m, [[q[0] - 0.09, -0.36, q[1], q[2], q[3], q[3], 4.5], [q[0] + 0.09, -0.36, q[1], q[2], q[3], q[3], 4.5]], 20, 6, function (u, v) {
        return Math.floor(v * 6) % 2 ? 0x33363C : 0x5A5E66;
      }, 3, {
        tapas: [0, 1]
      });
    });
    m.tubo([[-0.36, 0.28, -0.26], [-0.36, 0.30, -0.12], [-0.44, 0.26, 0.02], [-0.47, 0.24, -0.20], [-0.50, 0.20, -0.52], [-0.50, 0.20, -0.74]], function (u) {
      return u > 0.3 && u < 0.75 ? 0.045 : 0.026;
    }, col(0x9A9DA3), 3, 14);
    m.viga([0.36, 0.17, -0.20], [0.36, 0.36, -0.26], 0.075, 0.025, col(0x3A3D43), 3, [0, 0, 1]);
    m.tubo([[0, 0.10, 0.62], [0, 0.300, 0.475], [0, 0.500, 0.335]], 0.011, ch, 3, 8);
    var geo = m.geo();
    m = new Malla();
    var A = [];
    for (i = 0; i <= 32; i++) {
      var a = i / 32 * PI2;
      A.push([Math.cos(a) * 0.150, Math.sin(a) * 0.150, 0]);
    }
    m.tubo(A, 0.0145, col(0x17181B), 0, 10);
    [90, 210, 330].forEach(function (g) {
      m.viga([0, 0, 0], [Math.cos(g * G2R) * 0.14, Math.sin(g * G2R) * 0.14, 0], 0.014, 0.004, col(0xB9BEC6), 3, [0, 0, 1]);
    });
    m.tubo([[0, 0, 0.012], [0, 0, -0.016]], 0.034, col(c), 12, 14);
    var vol = m.geo();
    var g = function (r, w, s) {
      return llanta(r, w, s, Object.assign({}, o, {
        franja: 0x3A3B40
      }));
    };
    return _autos[key] = {
      tipo: 'kart',
      geo: geo,
      volante: vol,
      ruedas: [[1, 0.55, 0.51, [0.130, 0.13], g(0.130, 0.13, 1), 1], [-1, 0.55, 0.51, [0.130, 0.13], g(0.130, 0.13, -1), 1], [1, -0.52, 0.54, [0.140, 0.20], g(0.140, 0.20, 1), 0], [-1, -0.52, 0.54, [0.140, 0.20], g(0.140, 0.20, -1), 0]],
      S: PUESTOK,
      largo: 1.8,
      zN: 0.98,
      eje: 0.55
    };
  }
  /* donde esta el auto: { p: [x, y, z] del suelo, rumbo (grados), rola, cabecea } -> { o, X, Y, Z, M } */
  function plantaAuto(q) {
    var T = global.THREE,
      M = C.Mr(q.p, q.cabecea || 0, q.rumbo || 0, q.rola || 0),
      e = M.elements;
    return {
      o: q.p,
      X: [e[0], e[1], e[2]],
      Y: [e[4], e[5], e[6]],
      Z: [e[8], e[9], e[10]],
      M: M
    };
  }
  // giro: radianes que rodaron las ruedas de adelante (s / radio); dobla: grados de las ruedas; volante: grados del volante
  function ponAuto(ob, id, A, P, o, mas) {
    o = o || {};
    var k = function (n, g, M) {
      ob.push(Object.assign({
        id: id + n,
        geo: g,
        M: M,
        linea: 0.0013
      }, mas || {}));
    };
    k('c', A.geo, P.M);
    var s = o.s || 0,
      su = o.piso ? plantaAuto(Object.assign({}, o.piso)).M : P.M;
    A.ruedas.forEach(function (r, i) {
      k('r' + i, r[4], matriz(su, [r[0] * r[2], r[3][0], r[1]], o.traba && !r[5] ? 0 : s / r[3][0], r[5] ? o.dobla || 0 : 0, 0));
    });
    var V = A.S.volante,
      T = global.THREE;
    k('v', A.volante, new T.Matrix4().multiplyMatrices(new T.Matrix4().multiplyMatrices(P.M, C.Mr(V.c, -V.incl, 0, 0)), C.Mr([0, 0, 0], 0, 0, o.volante || 0)));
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
    matrizEn: matriz,
    monoplaza: monoplaza,
    kart: kart,
    plantaAuto: plantaAuto,
    ponAuto: ponAuto
  });
})(window);
