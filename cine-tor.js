/* GENERADO por compilar.js desde cine-tor.jsx — no editar a mano. */
/* ============================================================
   CINE-TOR — window.CINET: Tor esculpido (el cuerpo del motor de cine, cine3d.jsx)
   Pedido del autor (diciembre de 2026): "una animacion muchisimo mas realista, seguir puliendola", a partir
   de un video hecho con ChatGPT. El Tor de tor3d.jsx son piezas sueltas (tubos y esferas); este es un solo
   cuerpo continuo, esculpido con campos de distancia (los musculos se funden unos con otros), convertido en
   malla (surface nets) y atado a un esqueleto de 39 huesos con pesos suaves (codos, rodillas y hombros
   llevan un hueso intermedio que gira la mitad, asi no se aplastan al doblar).

     CINET.modelo({ res, piezas })   -> { geo, partes }    la malla con sus huesos (se guarda en memoria)
     CINET.HUESOS, CINET.BIND        los huesos y su marco en reposo (brazos a 45 grados)
     CINET.manos(pose)               'puno' | 'relajada' | 'abierta' | 'senala' | 'agarra' | 'pulgar' | 'ok' | 'tres'

   Unidades: metros, y arriba, Tor mira a +z y mide 1,80. L = su izquierda (+x), R = su derecha (-x).
   Cada pieza es { prims: [...], color, tipo, res }: tipo 0 liso, 1 piel, 2 tela, 3 brillante, 4 la cara,
   5 dorsal (textura del numero), 6 gorra (la T).
   ============================================================ */
(function (global) {
  'use strict';

  /* ---------------- vectores (arreglos de 3) ---------------- */
  function sub(a, b) {
    return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  }
  function add(a, b) {
    return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  }
  function mul(a, k) {
    return [a[0] * k, a[1] * k, a[2] * k];
  }
  function dot(a, b) {
    return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  }
  function cruz(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function largo(a) {
    return Math.sqrt(dot(a, a));
  }
  function norma(a) {
    var l = largo(a) || 1;
    return [a[0] / l, a[1] / l, a[2] / l];
  }
  function mez(a, b, k) {
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  }

  /* ---------------- huesos ---------------- */
  var HUESOS = ['pelvis', 'abdomen', 'torax', 'cuello', 'cabeza'];
  ['L', 'R'].forEach(function (s) {
    ['clav', 'hombro', 'brazo', 'codo', 'ante', 'ante2', 'ante3', 'muneca', 'mano', 'cadera', 'muslo', 'rodilla', 'pierna', 'pie', 'punta'].forEach(function (n) {
      HUESOS.push(n + s);
    });
  });
  HUESOS.push('mochila', 'rollo', 'libre');
  var IH = {};
  HUESOS.forEach(function (h, i) {
    IH[h] = i;
  });

  // las articulaciones en reposo (lado izquierdo, +x)
  var A45 = Math.SQRT1_2;
  var REP = {
    pelvis: [0, 0.955, 0],
    abdomen: [0, 1.05, -0.005],
    torax: [0, 1.19, -0.01],
    cuello: [0, 1.485, -0.022],
    cabeza: [0, 1.575, -0.004],
    clav: [0.03, 1.455, 0],
    hombro: [0.183, 1.425, -0.012],
    cadera: [0.092, 0.925, 0],
    rodilla: [0.092, 0.5, 0.004],
    tobillo: [0.092, 0.088, -0.012],
    bola: [0.092, 0.028, 0.118]
  };
  var L_BRAZO = 0.285,
    L_ANTE = 0.262,
    L_MUSLO = 0.425,
    L_PIERNA = 0.4125;
  REP.codo = add(REP.hombro, [A45 * L_BRAZO, -A45 * L_BRAZO, 0]);
  REP.muneca = add(REP.codo, [A45 * L_ANTE, -A45 * L_ANTE, 0]);
  function esp(p) {
    return [-p[0], p[1], p[2]];
  }

  /* un marco: origen o y ejes X, Y, Z (Y va contra la direccion del hueso: el hueso cuelga hacia -Y) */
  function marco(o, dir, frente) {
    var Y = mul(norma(dir), -1),
      X = norma(cruz(Y, frente)),
      Z = cruz(X, Y);
    return {
      o: o,
      X: X,
      Y: Y,
      Z: Z
    };
  }
  function identidad(o) {
    return {
      o: o,
      X: [1, 0, 0],
      Y: [0, 1, 0],
      Z: [0, 0, 1]
    };
  }
  var BIND = {};
  ['pelvis', 'abdomen', 'torax', 'cuello', 'cabeza'].forEach(function (n) {
    BIND[n] = identidad(REP[n]);
  });
  ['L', 'R'].forEach(function (s) {
    var g = s === 'L' ? function (p) {
        return p.slice();
      } : esp,
      k = s === 'L' ? 1 : -1;
    var dB = [k * A45, -A45, 0],
      F = [0, 0, 1];
    BIND['clav' + s] = identidad(g(REP.clav));
    BIND['hombro' + s] = marco(g(REP.hombro), dB, F);
    BIND['brazo' + s] = marco(g(REP.hombro), dB, F);
    BIND['codo' + s] = marco(g(REP.codo), dB, F);
    BIND['ante' + s] = marco(g(REP.codo), dB, F);
    BIND['mano' + s] = marco(g(REP.muneca), dB, F);
    BIND['ante2' + s] = BIND['ante3' + s] = BIND['ante' + s];
    BIND['muneca' + s] = BIND['mano' + s];
    var c = g(REP.cadera),
      r = g(REP.rodilla),
      t = g(REP.tobillo);
    BIND['cadera' + s] = marco(c, sub(r, c), F);
    BIND['muslo' + s] = marco(c, sub(r, c), F);
    BIND['rodilla' + s] = marco(r, sub(t, r), F);
    BIND['pierna' + s] = marco(r, sub(t, r), F);
    BIND['pie' + s] = identidad(t);
    BIND['punta' + s] = identidad(g(REP.bola));
  });
  BIND.mochila = identidad([0, 1.28, -0.12]);
  BIND.rollo = identidad([0, 1.5, -0.2]);
  BIND.libre = identidad([0, 0, 0]);

  /* ---------------- primitivas (distancia con signo) ----------------
     cada una: { f(x,y,z) -> d, h: hueso, k: cuanto se funde, resta: true (talla) , caja: [x0,y0,z0,x1,y1,z1] } */
  function cono(a, b, r1, r2, h, k, o) {
    // capsula con dos radios
    var ba = sub(b, a),
      l2 = dot(ba, ba),
      rr = r1 - r2,
      a2 = l2 - rr * rr,
      il2 = 1 / l2,
      R = Math.max(r1, r2);
    return Object.assign({
      h: h,
      k: k == null ? 0.03 : k,
      f: function (x, y, z) {
        var px = x - a[0],
          py = y - a[1],
          pz = z - a[2],
          yy = px * ba[0] + py * ba[1] + pz * ba[2],
          zz = yy - l2;
        var qx = px * l2 - ba[0] * yy,
          qy = py * l2 - ba[1] * yy,
          qz = pz * l2 - ba[2] * yy,
          x2 = qx * qx + qy * qy + qz * qz;
        var y2 = yy * yy * l2,
          z2 = zz * zz * l2,
          kk = (rr < 0 ? -1 : 1) * rr * rr * x2;
        if ((zz < 0 ? -1 : 1) * a2 * z2 > kk) return Math.sqrt(x2 + z2) * il2 - r2;
        if ((yy < 0 ? -1 : 1) * a2 * y2 < kk) return Math.sqrt(x2 + y2) * il2 - r1;
        return (Math.sqrt(x2 * a2 * il2) + yy * rr) * il2 - r1;
      },
      caja: [Math.min(a[0], b[0]) - R, Math.min(a[1], b[1]) - R, Math.min(a[2], b[2]) - R, Math.max(a[0], b[0]) + R, Math.max(a[1], b[1]) + R, Math.max(a[2], b[2]) + R]
    }, o || {});
  }
  function esfera(c, r, h, k, o) {
    return cono(c, [c[0], c[1] + 1e-4, c[2]], r, r, h, k, o);
  }
  // elipsoide; ejes: marco opcional { X, Y, Z } (por defecto los del mundo)
  function elip(c, r, h, k, ejes, o) {
    var E = ejes || {
        X: [1, 0, 0],
        Y: [0, 1, 0],
        Z: [0, 0, 1]
      },
      X = E.X,
      Y = E.Y,
      Z = E.Z,
      R = Math.max(r[0], r[1], r[2]);
    return Object.assign({
      h: h,
      k: k == null ? 0.03 : k,
      f: function (x, y, z) {
        var px = x - c[0],
          py = y - c[1],
          pz = z - c[2];
        var u = (px * X[0] + py * X[1] + pz * X[2]) / r[0],
          v = (px * Y[0] + py * Y[1] + pz * Y[2]) / r[1],
          w = (px * Z[0] + py * Z[1] + pz * Z[2]) / r[2];
        var k0 = Math.sqrt(u * u + v * v + w * w);
        if (k0 < 1e-6) return -Math.min(r[0], r[1], r[2]);
        u /= r[0];
        v /= r[1];
        w /= r[2];
        return k0 * (k0 - 1) / Math.sqrt(u * u + v * v + w * w);
      },
      caja: [c[0] - R, c[1] - R, c[2] - R, c[0] + R, c[1] + R, c[2] + R]
    }, o || {});
  }
  function cajaR(c, m, r, h, k, ejes, o) {
    // caja con bordes redondos; m = medias medidas
    var E = ejes || {
        X: [1, 0, 0],
        Y: [0, 1, 0],
        Z: [0, 0, 1]
      },
      X = E.X,
      Y = E.Y,
      Z = E.Z,
      R = Math.sqrt(m[0] * m[0] + m[1] * m[1] + m[2] * m[2]);
    return Object.assign({
      h: h,
      k: k == null ? 0.01 : k,
      f: function (x, y, z) {
        var px = x - c[0],
          py = y - c[1],
          pz = z - c[2];
        var u = Math.abs(px * X[0] + py * X[1] + pz * X[2]) - m[0] + r,
          v = Math.abs(px * Y[0] + py * Y[1] + pz * Y[2]) - m[1] + r,
          w = Math.abs(px * Z[0] + py * Z[1] + pz * Z[2]) - m[2] + r;
        var a = Math.max(u, 0),
          b = Math.max(v, 0),
          d = Math.max(w, 0);
        return Math.sqrt(a * a + b * b + d * d) + Math.min(Math.max(u, v, w), 0) - r;
      },
      caja: [c[0] - R, c[1] - R, c[2] - R, c[0] + R, c[1] + R, c[2] + R]
    }, o || {});
  }
  function toro(c, R, r, eje, h, k, o) {
    var n = norma(eje),
      S = R + r;
    return Object.assign({
      h: h,
      k: k == null ? 0.01 : k,
      f: function (x, y, z) {
        var px = x - c[0],
          py = y - c[1],
          pz = z - c[2],
          t = px * n[0] + py * n[1] + pz * n[2];
        var q = Math.sqrt(Math.max(0, px * px + py * py + pz * pz - t * t)) - R;
        return Math.sqrt(q * q + t * t) - r;
      },
      caja: [c[0] - S, c[1] - S, c[2] - S, c[0] + S, c[1] + S, c[2] + S]
    }, o || {});
  }
  // corta todo lo que queda del lado n del plano que pasa por p (talla)
  function corte(p, n, k) {
    n = norma(n);
    return {
      corta: true,
      k: k || 0.004,
      f: function (x, y, z) {
        return (x - p[0]) * n[0] + (y - p[1]) * n[1] + (z - p[2]) * n[2];
      }
    };
  }
  function resta(prim) {
    return Object.assign({}, prim, {
      resta: true
    });
  }
  // el espejo de una primitiva (lado derecho)
  function espejo(q) {
    var f = q.f,
      r = Object.assign({}, q, {
        f: function (x, y, z) {
          return f(-x, y, z);
        }
      });
    if (typeof q.h === 'string') r.h = q.h.replace(/L$/, 'R');
    if (q.caja) r.caja = [-q.caja[3], q.caja[1], q.caja[2], -q.caja[0], q.caja[4], q.caja[5]];
    return r;
  }
  function deLosDos(ps) {
    return ps.concat(ps.map(espejo));
  }

  // el campo entero: union suave en orden, tallas y cortes; si w, deja los pesos de cada hueso
  function campo(ps, x, y, z, w) {
    var d = 1e3,
      i,
      q,
      e,
      h,
      k;
    if (w) w.fill(0);
    for (i = 0; i < ps.length; i++) {
      q = ps[i];
      k = q.k;
      if (q.corta) {
        d = Math.max(d, q.f(x, y, z));
        continue;
      }
      if (q.caja && !q.resta) {
        var cx = q.caja,
          dx = Math.max(cx[0] - x, 0, x - cx[3]),
          dy = Math.max(cx[1] - y, 0, y - cx[4]),
          dz = Math.max(cx[2] - z, 0, z - cx[5]);
        var db = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (db > d + k && db > 0) continue;
      }
      e = q.f(x, y, z);
      if (q.resta) {
        h = Math.max(k - Math.abs(-e - d), 0) / k;
        d = Math.max(d, -e) + h * h * k * 0.25;
        continue;
      }
      if (d > 900) {
        d = e;
        if (w) w[IH[q.h]] = 1;
        continue;
      }
      h = Math.min(1, Math.max(0, 0.5 + 0.5 * (d - e) / k));
      d = d + (e - d) * h - k * h * (1 - h);
      if (w && h > 0) {
        for (var j = 0; j < w.length; j++) w[j] *= 1 - h;
        w[IH[q.h]] += h;
      }
    }
    return d;
  }

  /* los pesos del brazo no salen de que pieza esta mas cerca sino de a que altura del brazo esta el punto: el codo dobla
     en un tramo largo y parejo, y el giro de la mano se reparte por todo el antebrazo (como el radio sobre el cubito).
     Antes el giro caia entero en el codo y lo estrangulaba: se veia un maniqui */
  var TRAMO = [['brazo', 0.215], ['codo', 0.287], ['ante', 0.355], ['ante2', 0.425], ['ante3', 0.500], ['muneca', 0.545], ['mano', 0.580]];
  function pesosBrazo(w, x, y) {
    ['L', 'R'].forEach(function (s) {
      var ix = TRAMO.map(function (q) {
          return IH[q[0] + s];
        }),
        tot = 0;
      ix.forEach(function (i) {
        tot += w[i];
      });
      if (tot <= 0) return;
      var t = ((s === 'L' ? x : -x) - REP.hombro[0]) * DB[0] + (y - REP.hombro[1]) * DB[1],
        n = TRAMO.length,
        i = 0;
      ix.forEach(function (j) {
        w[j] = 0;
      });
      if (t <= TRAMO[0][1]) {
        w[ix[0]] = tot;
        return;
      }
      if (t >= TRAMO[n - 1][1]) {
        w[ix[n - 1]] = tot;
        return;
      }
      while (t > TRAMO[i + 1][1]) i++;
      var u = (t - TRAMO[i][1]) / (TRAMO[i + 1][1] - TRAMO[i][1]);
      u = u * u * (3 - 2 * u);
      w[ix[i]] = tot * (1 - u);
      w[ix[i + 1]] = tot * u;
    });
  }

  /* ---------------- surface nets: del campo a la malla ---------------- */
  function malla(ps, res, extra) {
    var c = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
    ps.forEach(function (q) {
      if (!q.caja || q.resta) return;
      for (var i = 0; i < 3; i++) {
        c[i] = Math.min(c[i], q.caja[i]);
        c[i + 3] = Math.max(c[i + 3], q.caja[i + 3]);
      }
    });
    var m = res * 2.5,
      nx = Math.ceil((c[3] - c[0] + 2 * m) / res) + 1,
      ny = Math.ceil((c[4] - c[1] + 2 * m) / res) + 1,
      nz = Math.ceil((c[5] - c[2] + 2 * m) / res) + 1;
    var x0 = c[0] - m,
      y0 = c[1] - m,
      z0 = c[2] - m,
      F = new Float32Array(nx * ny * nz).fill(1);
    var B = 6,
      id = function (i, j, k) {
        return i + nx * (j + ny * k);
      };
    // por bloques: donde el campo esta lejos de la superficie no hace falta medirlo punto por punto
    for (var bk = 0; bk < nz; bk += B) for (var bj = 0; bj < ny; bj += B) for (var bi = 0; bi < nx; bi += B) {
      var dc = campo(ps, x0 + (bi + B / 2) * res, y0 + (bj + B / 2) * res, z0 + (bk + B / 2) * res),
        rb = B * res * 0.87 + res * 2;
      var lejos = Math.abs(dc) > rb * 1.9;
      for (var k = bk; k < Math.min(nz, bk + B); k++) for (var j = bj; j < Math.min(ny, bj + B); j++) for (var i = bi; i < Math.min(nx, bi + B); i++) F[id(i, j, k)] = lejos ? dc : campo(ps, x0 + i * res, y0 + j * res, z0 + k * res);
    }
    var V = new Int32Array(nx * ny * nz).fill(-1),
      pos = [],
      tri = [];
    var E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]],
      g = new Float32Array(8);
    for (k = 0; k < nz - 1; k++) for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) {
      var s = 0;
      for (var q = 0; q < 8; q++) {
        g[q] = F[id(i + (q & 1), j + (q >> 1 & 1), k + (q >> 2 & 1))];
        if (g[q] < 0) s++;
      }
      if (s === 0 || s === 8) continue;
      var px = 0,
        py = 0,
        pz = 0,
        n = 0;
      for (var e = 0; e < 12; e++) {
        var a = E[e][0],
          b = E[e][1];
        if (g[a] < 0 === g[b] < 0) continue;
        var t = g[a] / (g[a] - g[b]);
        px += (a & 1) + t * ((b & 1) - (a & 1));
        py += (a >> 1 & 1) + t * ((b >> 1 & 1) - (a >> 1 & 1));
        pz += (a >> 2 & 1) + t * ((b >> 2 & 1) - (a >> 2 & 1));
        n++;
      }
      V[id(i, j, k)] = pos.length / 3;
      pos.push(x0 + (i + px / n) * res, y0 + (j + py / n) * res, z0 + (k + pz / n) * res);
    }
    var cuad = function (a, b, c2, d, inv) {
      if (a < 0 || b < 0 || c2 < 0 || d < 0) return;
      if (inv) tri.push(a, c2, b, a, d, c2);else tri.push(a, b, c2, a, c2, d);
    };
    for (k = 1; k < nz - 1; k++) for (j = 1; j < ny - 1; j++) for (i = 1; i < nx - 1; i++) {
      var f0 = F[id(i, j, k)] < 0;
      if (f0 !== F[id(i + 1, j, k)] < 0) cuad(V[id(i, j - 1, k - 1)], V[id(i, j, k - 1)], V[id(i, j, k)], V[id(i, j - 1, k)], !f0);
      if (f0 !== F[id(i, j + 1, k)] < 0) cuad(V[id(i - 1, j, k - 1)], V[id(i - 1, j, k)], V[id(i, j, k)], V[id(i, j, k - 1)], !f0);
      if (f0 !== F[id(i, j, k + 1)] < 0) cuad(V[id(i - 1, j - 1, k)], V[id(i, j - 1, k)], V[id(i, j, k)], V[id(i - 1, j, k)], !f0);
    }
    // pega cada vertice a la superficie y saca la normal del campo; pesos y oclusion
    var N = pos.length / 3,
      P = new Float32Array(pos),
      Nn = new Float32Array(N * 3),
      si = new Float32Array(N * 4),
      sw = new Float32Array(N * 4),
      ao = new Float32Array(N),
      w = new Float32Array(HUESOS.length),
      h = res * 0.5;
    var aoPs = extra && extra.ao || ps;
    for (var v = 0; v < N; v++) {
      var X = P[v * 3],
        Y = P[v * 3 + 1],
        Z = P[v * 3 + 2],
        gx,
        gy,
        gz,
        l;
      for (var it = 0; it < 2; it++) {
        gx = campo(ps, X + h, Y, Z) - campo(ps, X - h, Y, Z);
        gy = campo(ps, X, Y + h, Z) - campo(ps, X, Y - h, Z);
        gz = campo(ps, X, Y, Z + h) - campo(ps, X, Y, Z - h);
        l = Math.sqrt(gx * gx + gy * gy + gz * gz) || 1;
        gx /= l;
        gy /= l;
        gz /= l;
        if (it === 0) {
          var d0 = Math.max(-res, Math.min(res, campo(ps, X, Y, Z))) * 0.9;
          X -= gx * d0;
          Y -= gy * d0;
          Z -= gz * d0;
        }
      }
      P[v * 3] = X;
      P[v * 3 + 1] = Y;
      P[v * 3 + 2] = Z;
      Nn[v * 3] = gx;
      Nn[v * 3 + 1] = gy;
      Nn[v * 3 + 2] = gz;
      var oc = 0,
        tot = 0;
      [0.012, 0.03, 0.06, 0.11].forEach(function (r, ii) {
        var p2 = [0.42, 0.3, 0.18, 0.1][ii];
        oc += p2 * Math.max(0, Math.min(1, campo(aoPs, X + gx * r, Y + gy * r, Z + gz * r) / r));
        tot += p2;
      });
      ao[v] = oc / tot;
      campo(ps, X, Y, Z, w);
      pesosBrazo(w, X, Y);
      var orden = [0, 0, 0, 0],
        vals = [0, 0, 0, 0];
      for (var hh = 0; hh < w.length; hh++) {
        var vv = w[hh];
        for (var s4 = 0; s4 < 4; s4++) if (vv > vals[s4]) {
          for (var u4 = 3; u4 > s4; u4--) {
            vals[u4] = vals[u4 - 1];
            orden[u4] = orden[u4 - 1];
          }
          vals[s4] = vv;
          orden[s4] = hh;
          break;
        }
      }
      var st = vals[0] + vals[1] + vals[2] + vals[3] || 1;
      for (s4 = 0; s4 < 4; s4++) {
        si[v * 4 + s4] = orden[s4];
        sw[v * 4 + s4] = vals[s4] / st;
      }
    }
    return {
      P: P,
      N: Nn,
      si: si,
      sw: sw,
      ao: ao,
      tri: tri,
      n: N
    };
  }

  /* ============================================================
     EL CUERPO
     ============================================================ */
  var DB = [A45, -A45, 0],
    EJB = {
      X: [A45, A45, 0],
      Y: [-A45, A45, 0],
      Z: [0, 0, 1]
    }; // el brazo en reposo: Y sube por el brazo, X hacia arriba-afuera
  function enBrazo(t, x, z) {
    return add(add(REP.hombro, mul(DB, t)), [x * EJB.X[0], x * EJB.X[1], z]);
  } // t metros brazo abajo, x hacia arriba (arriba del brazo), z al frente
  function inclina(c, ax, ay, az) {
    // ejes girados (grados) x, luego y, luego z
    var r = Math.PI / 180,
      cx = Math.cos(ax * r),
      sx = Math.sin(ax * r),
      cy = Math.cos(ay * r),
      sy = Math.sin(ay * r),
      cz = Math.cos(az * r),
      sz = Math.sin(az * r);
    var rot = function (p) {
      var y = p[1] * cx - p[2] * sx,
        z = p[1] * sx + p[2] * cx,
        x = p[0];
      var x2 = x * cy + z * sy,
        z2 = -x * sy + z * cy;
      return [x2 * cz - y * sz, x2 * sz + y * cz, z2];
    };
    return {
      X: rot([1, 0, 0]),
      Y: rot([0, 1, 0]),
      Z: rot([0, 0, 1])
    };
  }
  function brazos(vestido) {
    if (vestido) return deLosDos([cono(enBrazo(0.1, 0, 0), enBrazo(0.16, 0, 0), 0.04, 0.045, 'brazoL', 0.03)].concat(brazoP().slice(3))); // el hombro va debajo de la manga: no se modela, asi no asoma
    return deLosDos(brazoP());
  }
  function brazoP() {
    return [elip(enBrazo(0.012, 0.004, 0), [0.064, 0.074, 0.066], 'hombroL', 0.03, EJB),
    // deltoides
    elip(enBrazo(0.06, 0.012, 0.012), [0.05, 0.075, 0.052], 'brazoL', 0.03, EJB), cono(enBrazo(0.03, 0, 0), enBrazo(0.29, 0, 0), 0.047, 0.0415, 'brazoL', 0.03), elip(enBrazo(0.155, 0.0, 0.019), [0.040, 0.092, 0.037], 'brazoL', 0.03, EJB, {
      musculo: 'biceps'
    }), elip(enBrazo(0.135, 0.0, -0.021), [0.043, 0.104, 0.036], 'brazoL', 0.03, EJB),
    // triceps
    elip(enBrazo(0.287, 0, -0.001), [0.0425, 0.062, 0.0405], 'codoL', 0.045, EJB),
    // el codo es tan ancho como lo que une: nada de cintura
    elip(enBrazo(0.292, 0, -0.027), [0.018, 0.024, 0.017], 'codoL', 0.028, EJB),
    // la punta del codo
    cono(enBrazo(0.29, 0, 0), enBrazo(0.535, 0, 0), 0.0425, 0.0262, 'anteL', 0.04), elip(enBrazo(0.350, 0.009, 0.008), [0.034, 0.088, 0.036], 'anteL', 0.04, EJB),
    // la masa del antebrazo
    elip(enBrazo(0.352, -0.009, -0.009), [0.031, 0.084, 0.032], 'anteL', 0.04, EJB), elip(enBrazo(0.548, 0, 0), [0.0225, 0.034, 0.0285], 'manoL', 0.024, EJB)];
  }
  function piernas(sinMuslo) {
    var x = REP.cadera[0];
    return deLosDos([cono([x + 0.012, 0.9, 0.0], [x, 0.53, 0.004], 0.088, 0.055, 'musloL', 0.04), elip([x + 0.012, 0.735, 0.034], [0.066, 0.165, 0.052], 'musloL', 0.04),
    // cuadriceps
    elip([x + 0.045, 0.7, 0.006], [0.038, 0.16, 0.048], 'musloL', 0.03),
    // vasto externo
    elip([x - 0.027, 0.588, 0.026], [0.032, 0.058, 0.032], 'musloL', 0.02),
    // la gota del vasto interno
    elip([x + 0.005, 0.71, -0.036], [0.055, 0.15, 0.047], 'musloL', 0.04),
    // isquios
    esfera([x, 0.503, 0.004], 0.0525, 'rodillaL', 0.035), elip([x, 0.505, 0.042], [0.027, 0.032, 0.016], 'rodillaL', 0.018),
    // rotula
    cono([x, 0.46, 0.004], [x, 0.115, -0.01], 0.048, 0.031, 'piernaL', 0.035), elip([x + 0.022, 0.365, -0.03], [0.036, 0.092, 0.039], 'piernaL', 0.022),
    // gemelos: dos cabezas
    elip([x - 0.02, 0.352, -0.032], [0.036, 0.098, 0.041], 'piernaL', 0.022), elip([x + 0.004, 0.33, 0.018], [0.026, 0.12, 0.025], 'piernaL', 0.03),
    // tibia
    cono([x, 0.2, -0.032], [x, 0.09, -0.04], 0.017, 0.014, 'piernaL', 0.03),
    // aquiles
    esfera([x, 0.09, -0.012], 0.034, 'pieL', 0.03)]);
  }
  function cuelloP(vestido) {
    // vestido: los tendones terminan arriba del cuello de la camiseta
    return [cono([0, 1.43, -0.02], [0, 1.6, 0.0], 0.066, 0.056, 'cuello', 0.03)].concat(deLosDos([cono([0.018, 1.57, -0.02], vestido ? [0.040, 1.492, 0.030] : [0.05, 1.45, 0.045], 0.017, 0.014, 'cuello', 0.03) // esternocleido
    ]));
  }
  // o.abs: marca el abdomen y el pecho (sin camiseta)
  function tronco(o) {
    o = o || {};
    var p = [elip([0, 0.965, -0.004], [0.147, 0.115, 0.1], 'pelvis', 0.05), elip([0, 1.085, -0.002], [0.126, 0.13, 0.087], 'abdomen', 0.05), elip([0, 1.275, -0.012], [0.162, 0.17, 0.108], 'torax', 0.06), elip([0, 1.39, -0.02], [0.155, 0.07, 0.085], 'torax', 0.05)];
    p = p.concat(deLosDos([elip([0.118, 1.27, -0.038], [0.055, 0.135, 0.062], 'torax', 0.04, inclina(0, 0, 0, -12)),
    // dorsal
    elip([0.077, 1.345, 0.066], [0.09, 0.062, 0.041], 'torax', o.abs ? 0.014 : 0.03, inclina(0, 0, 22, -10)),
    // pectoral
    cono([0.02, 1.505, -0.035], [0.15, 1.447, -0.022], 0.042, 0.036, 'clavL', 0.045),
    // trapecio
    elip([0.06, 1.36, -0.088], [0.06, 0.09, 0.03], 'torax', 0.03),
    // escapula
    elip([0.072, 0.93, -0.066], [0.082, 0.09, 0.07], 'caderaL', 0.03) // gluteo
    ]));
    if (o.abs) {
      p = p.concat(deLosDos([elip([0.034, 1.2, 0.071], [0.037, 0.031, 0.022], 'abdomen', 0.016), elip([0.034, 1.14, 0.069], [0.037, 0.031, 0.022], 'abdomen', 0.016), elip([0.033, 1.082, 0.066], [0.035, 0.03, 0.021], 'abdomen', 0.016), elip([0.03, 1.015, 0.064], [0.034, 0.05, 0.02], 'abdomen', 0.02), elip([0.1, 1.115, 0.028], [0.034, 0.1, 0.05], 'abdomen', 0.028, inclina(0, 0, 0, 12)),
      // oblicuo
      elip([0.116, 1.245, 0.043], [0.032, 0.02, 0.034], 'torax', 0.02, inclina(0, 0, 0, -24)), elip([0.121, 1.205, 0.034], [0.03, 0.019, 0.032], 'torax', 0.02, inclina(0, 0, 0, -24)) // serrato
      ]));
    }
    return p;
  }
  function cabezaP() {
    var p = [elip([0, 1.7, -0.012], [0.099, 0.112, 0.114], 'cabeza', 0.05), elip([0, 1.622, 0.016], [0.079, 0.082, 0.083], 'cabeza', 0.06), elip([0, 1.565, 0.05], [0.036, 0.024, 0.03], 'cabeza', 0.045),
    // menton
    elip([0, 1.648, 0.108], [0.0125, 0.021, 0.018], 'cabeza', 0.014),
    // nariz
    elip([0, 1.704, 0.094], [0.058, 0.013, 0.012], 'cabeza', 0.03) // arco de las cejas
    ];
    return p.concat(deLosDos([elip([0.102, 1.655, -0.012], [0.013, 0.036, 0.024], 'cabeza', 0.012, inclina(0, 12, -22, 6)), resta(elip([0.114, 1.659, -0.004], [0.008, 0.023, 0.013], 'cabeza', 0.008, inclina(0, 12, -22, 6)))]));
  }

  /* ---------------- la mano (en el marco del brazo en reposo: baja por el brazo, palma al cuerpo) ---------------- */
  // curva: cuanto cierra cada dedo (0 abierto .. 1 puño); pulgar: [cruza, cierra]
  var MANOS = {
    puno: {
      c: [0.93, 0.96, 0.98, 1.0],
      ab: 0.0,
      p: [0.85, 0.75]
    },
    relajada: {
      c: [0.62, 0.7, 0.76, 0.8],
      ab: 0.1,
      p: [0.45, 0.35]
    },
    abierta: {
      c: [0.04, 0.02, 0.04, 0.08],
      ab: 1,
      p: [0.0, 0.05]
    },
    senala: {
      c: [0.02, 0.95, 0.98, 1.0],
      ab: 0,
      p: [0.85, 0.7]
    },
    agarra: {
      c: [0.66, 0.68, 0.7, 0.74],
      ab: 0.05,
      p: [0.55, 0.5]
    },
    // las señas: el pulgar arriba, el OK de los buzos (indice y pulgar en circulo) y el tres. T: los tres puntos del pulgar
    pulgar: {
      c: [0.95, 0.97, 0.98, 1.0],
      ab: 0,
      p: [0, 0],
      T: [[0.034, 0.012, 0.056], [0.034, 0.010, 0.086], [0.030, 0.006, 0.112]]
    },
    ok: {
      c: [0.50, 0.16, 0.08, 0.05],
      ab: 1,
      p: [0, 0],
      T: [[0.050, 0.030, 0.050], [0.078, 0.047, 0.048], [0.099, 0.055, 0.036]]
    },
    tres: {
      c: [0.02, 0.02, 0.05, 1.0],
      ab: 1,
      p: [0.85, 0.75]
    },
    // agarres de cosas (cine-agarre.jsx); a: los tres angulos de cada dedo, en grados
    lapiz: {
      a: [[38, 38, 18], [48, 52, 26], [68, 78, 40], [74, 84, 44]],
      c: [0, 0, 0, 0],
      ab: 0,
      p: [0, 0],
      T: [[0.050, 0.030, 0.052], [0.079, 0.040, 0.050], [0.103, 0.044, 0.038]]
    },
    hoja: {
      a: [[35, 25, 5], [36, 25, 5], [38, 26, 6], [42, 28, 8]],
      c: [0, 0, 0, 0],
      ab: 0.2,
      p: [0, 0],
      T: [[0.048, 0.030, 0.050], [0.080, 0.040, 0.042], [0.106, 0.049, 0.026]]
    },
    pinza: {
      a: [[35, 25, 5], [42, 32, 10], [66, 74, 38], [74, 82, 42]],
      c: [0, 0, 0, 0],
      ab: 0,
      p: [0, 0],
      T: [[0.048, 0.030, 0.050], [0.080, 0.040, 0.042], [0.106, 0.049, 0.024]]
    },
    mechero: {
      a: [[72, 84, 48], [74, 86, 50], [76, 88, 50], [80, 90, 50]],
      c: [0, 0, 0, 0],
      ab: 0,
      p: [0, 0],
      T: [[0.040, 0.022, 0.054], [0.058, 0.034, 0.068], [0.072, 0.044, 0.070]]
    },
    borde: {
      a: [[8, 7, 4], [6, 7, 4], [8, 7, 4], [14, 8, 5]],
      c: [0, 0, 0, 0],
      ab: 0.5,
      p: [0, 0],
      T: [[0.046, 0.034, 0.054], [0.068, 0.064, 0.054], [0.090, 0.084, 0.046]]
    },
    mango: {
      a: [[64, 76, 44], [66, 78, 44], [68, 80, 46], [72, 84, 48]],
      c: [0, 0, 0, 0],
      ab: 0,
      p: [0, 0],
      T: [[0.050, 0.034, 0.046], [0.072, 0.056, 0.034], [0.080, 0.066, 0.010]]
    }
  };
  function manoP(pose) {
    var M = MANOS[pose] || MANOS.relajada,
      b = add(REP.muneca, mul(DB, 0.0)),
      Y = DB; // Y: hacia los dedos
    // palma: mira al cuerpo (-X de EJB, es decir abajo-adentro); el pulgar queda al frente (+z)
    var nP = mul(EJB.X, -1),
      Z = [0, 0, 1];
    var pt = function (y, n, z) {
      return add(add(add(b, mul(Y, y)), mul(nP, n)), mul(Z, z));
    };
    var ps = [cono(pt(-0.008, 0, 0), pt(0.014, 0, 0), 0.0235, 0.026, 'manoL', 0.02), cajaR(pt(0.052, 0.001, 0.001), [0.0145, 0.043, 0.0375], 0.0135, 'manoL', 0.02, {
      X: EJB.X,
      Y: EJB.Y,
      Z: Z
    }), elip(pt(0.032, 0.012, 0.026), [0.016, 0.03, 0.018], 'manoL', 0.018, EJB),
    // la base del pulgar
    elip(pt(0.04, 0.01, -0.024), [0.013, 0.03, 0.014], 'manoL', 0.018, EJB)];
    var zs = [0.0285, 0.0098, -0.0088, -0.0262],
      ls = [0.066, 0.073, 0.068, 0.054],
      rs = [0.0101, 0.0104, 0.0099, 0.0088];
    zs.forEach(function (z, i) {
      var c = M.c[i],
        L = ls[i],
        r = rs[i],
        a = M.a ? M.a[i] : [c * 82, c * 100, c * 62],
        y0 = 0.091 - (i === 3 ? 0.008 : i === 0 ? 0.002 : 0),
        p = pt(y0, -0.001, z),
        ang = 0;
      var abre = (i - 1.4) * -M.ab * 7 * Math.PI / 180;
      [0.45, 0.3, 0.25].forEach(function (t, s) {
        ang += a[s] * Math.PI / 180;
        var dir = add(add(mul(Y, Math.cos(ang) * Math.cos(abre)), mul(nP, Math.sin(ang))), mul(Z, Math.sin(abre) * Math.cos(ang))),
          q = add(p, mul(dir, L * t));
        ps.push(cono(p, q, r * (1 - s * 0.06), r * (0.95 - s * 0.07), 'manoL', s === 0 ? 0.007 : 0.004));
        p = q;
      });
    });
    // pulgar
    var cz = M.p[0],
      ci = M.p[1],
      p0 = pt(0.022, 0.012, 0.03),
      p1 = pt(0.052, 0.016 + 0.014 * cz, 0.05 - 0.012 * cz),
      p2 = pt(0.074 - 0.004 * ci, 0.02 + 0.028 * cz, 0.055 - 0.034 * ci),
      p3 = pt(0.09 - 0.018 * ci, 0.022 + 0.034 * cz, 0.054 - 0.062 * ci);
    if (M.T) {
      p1 = pt.apply(null, M.T[0]);
      p2 = pt.apply(null, M.T[1]);
      p3 = pt.apply(null, M.T[2]);
    }
    ps.push(cono(p0, p1, 0.0135, 0.0125, 'manoL', 0.012), cono(p1, p2, 0.0118, 0.0112, 'manoL', 0.005), cono(p2, p3, 0.011, 0.0092, 'manoL', 0.004));
    return ps;
  }

  /* ---------------- la ropa ---------------- */
  function camisetaP() {
    var g = 0.011;
    var p = [cono([0, 1.005, -0.002], [0, 1.1, -0.002], 0.09, 0.09, 'abdomen', 0.05), elip([0, 1.0, -0.002], [0.146 + g, 0.09, 0.105 + g], 'pelvis', 0.05), elip([0, 1.09, 0.0], [0.133 + g, 0.13, 0.095 + g], 'abdomen', 0.06), elip([0, 1.275, -0.01], [0.165 + g, 0.17, 0.112 + g], 'torax', 0.06), elip([0, 1.392, -0.018], [0.158 + g, 0.075, 0.09 + g], 'torax', 0.05)].concat(deLosDos([elip([0.118, 1.27, -0.036], [0.057 + g, 0.135, 0.062 + g], 'torax', 0.04, inclina(0, 0, 0, -12)), elip([0.077, 1.342, 0.064], [0.09 + g, 0.066, 0.043 + g], 'torax', 0.045, inclina(0, 0, 22, -10)), cono([0.03, 1.488, -0.03], [0.15, 1.45, -0.02], 0.046, 0.042, 'clavL', 0.045), elip([0.06, 1.36, -0.085], [0.06 + g, 0.09, 0.034 + g], 'torax', 0.03), elip(enBrazo(0.012, 0.004, 0), [0.066 + g, 0.076 + g, 0.068 + g], 'hombroL', 0.035, EJB), cono(enBrazo(0.05, 0, 0), enBrazo(0.16, 0.002, 0), 0.066, 0.0635, 'brazoL', 0.03)]));
    // el ruedo (abajo), el cuello y las mangas se cortan rectos
    p.push(corte([0, 0.99, 0], [0, -1, 0]));
    p.push({
      corta: true,
      f: function (x, y, z) {
        var ax = Math.abs(x) - REP.hombro[0];
        return Math.min(ax * DB[0] + (y - REP.hombro[1]) * DB[1] - 0.158, Math.abs(x) - 0.205);
      }
    });
    p.push(resta(elip([0, 1.535, 0.012], [0.078, 0.06, 0.082], 'cuello', 0.012)));
    return p;
  }
  // un aro que asoma: el borde de la manga y del cuello, un poco mas oscuro
  function ribeteP() {
    var p = deLosDos([toro(enBrazo(0.156, 0.002, 0), 0.0605, 0.0062, DB, 'brazoL', 0.004)]).concat([toro([0, 1.4925, 0.006], 0.0725, 0.0075, [0, 1, 0.42], 'cuello', 0.004)]);
    return p;
  }
  function shortP(largo) {
    var x = REP.cadera[0],
      y1 = largo || 0.665,
      p = [elip([0, 0.975, -0.003], [0.16, 0.12, 0.114], 'pelvis', 0.05), cono([0, 1.0, -0.002], [0, 1.035, -0.002], 0.07, 0.07, 'pelvis', 0.05)].concat(deLosDos([elip([0.072, 0.925, -0.066], [0.093, 0.1, 0.081], 'caderaL', 0.035), cono([x + 0.004, 0.9, 0.0], [x + 0.022, y1 - 0.06, 0.002], 0.105, 0.112, 'musloL', 0.05)]));
    p.push(corte([0, 1.02, 0], [0, 1, 0]));
    p.push({
      corta: true,
      f: function (x2, y, z) {
        return y1 + Math.max(0, Math.abs(x2) - 0.09) * 0.12 - y;
      }
    });
    // la entrepierna: el corte entre las dos piernas
    p.push(resta(elip([0, 0.63, 0], [0.014, 0.2, 0.3], 'pelvis', 0.03)));
    return p;
  }
  function ribeteShortP(largo) {
    var x = REP.cadera[0],
      y1 = largo || 0.665;
    return deLosDos([toro([x + 0.0215, y1 + 0.004, 0.002], 0.108, 0.0068, [0.05, 1, 0], 'musloL', 0.004)]).concat([resta(elip([0, 0.63, 0], [0.014, 0.2, 0.3], 'pelvis', 0.02))]);
  }
  function cinturaP() {
    return [toro([0, 1.012, -0.002], 0.001, 0.001, [0, 1, 0], 'pelvis', 0.004), {
      h: 'pelvis',
      k: 0.004,
      f: function (x, y, z) {
        var q = Math.sqrt(x * x / (0.158 * 0.158) + z * z / (0.112 * 0.112)),
          r = (q - 1) * 0.125,
          t = Math.abs(y - 1.008) - 0.014;
        return Math.max(Math.abs(r) - 0.006, t);
      },
      caja: [-0.17, 0.99, -0.125, 0.17, 1.03, 0.125]
    }];
  }

  // la zapatilla (pie izquierdo): suela con taco, empeine, puntera y cordones; la punta dobla en la bola del pie
  function suelaP() {
    var x = REP.tobillo[0];
    var suela = function (h, z0, z1, a, b) {
      return {
        h: h,
        k: 0.012,
        caja: [x - 0.06, -0.01, z0 - 0.02, x + 0.06, 0.05, z1 + 0.02],
        f: function (X, y, z) {
          var u = Math.max(0, Math.min(1, (z + 0.075) / 0.27)),
            ancho = 0.036 + 0.014 * Math.sin(Math.min(1, u * 1.08) * Math.PI * 0.95) * (0.5 + u * 0.75) + 0.002,
            cx = x + 0.006 * Math.sin(u * Math.PI) + (u > 0.6 ? -(u - 0.6) * 0.02 : 0);
          var sube = u > 0.82 ? (u - 0.82) * (u - 0.82) * 0.75 : 0,
            y0 = 0.0 + sube,
            y1 = 0.026 + (1 - u) * 0.008 + sube;
          var dz = Math.max(z0 - z, z - z1, 0),
            dx = Math.abs(X - cx),
            rr = ancho;
          // punta y talon redondos
          var fz = z > 0.142 ? (z - 0.142) / (0.198 - 0.142) : z < -0.045 ? (-0.045 - z) / 0.0325 : 0;
          fz = Math.min(1.2, Math.max(0, fz));
          rr = ancho * Math.sqrt(Math.max(0, 1 - fz * fz));
          if (fz > 1) dz = Math.max(dz, (fz - 1) * 0.04);
          var a1 = dx - rr,
            b1 = Math.max(y0 - y, y - y1);
          return Math.max(a1, b1, -1) < 0 && dz <= 0 ? Math.max(a1, b1) : Math.sqrt(Math.max(a1, 0) * Math.max(a1, 0) + Math.max(b1, 0) * Math.max(b1, 0) + dz * dz);
        }
      };
    };
    return [suela('pieL', -0.078, 0.118), suela('puntaL', 0.112, 0.2)];
  }
  function pieP() {
    // el pie descalzo
    var x = REP.tobillo[0],
      ps = [elip([x, 0.040, -0.040], [0.031, 0.036, 0.040], 'pieL', 0.02), cono([x, 0.072, -0.016], [x + 0.001, 0.043, 0.075], 0.033, 0.027, 'pieL', 0.03), cono([x + 0.014, 0.024, -0.03], [x + 0.022, 0.022, 0.095], 0.020, 0.021, 'pieL', 0.03), cono([x - 0.004, 0.034, 0.05], [x - 0.004, 0.024, 0.115], 0.032, 0.024, 'pieL', 0.03), elip([x + 0.002, 0.024, 0.118], [0.040, 0.020, 0.030], 'puntaL', 0.02)];
    [[-0.026, 0.150, 0.0155, 0.030], [-0.005, 0.160, 0.0115, 0.028], [0.0125, 0.153, 0.0105, 0.026], [0.0275, 0.143, 0.0100, 0.024], [0.040, 0.128, 0.0100, 0.020]].forEach(function (d) {
      ps.push(cono([x + d[0] * 0.92, 0.021, d[1] - d[3]], [x + d[0], 0.0145, d[1]], d[2], d[2] * 0.95, 'puntaL', 0.006));
    });
    return ps;
  }
  function empeineP() {
    var x = REP.tobillo[0];
    return [elip([x, 0.05, -0.032], [0.039, 0.05, 0.05], 'pieL', 0.02),
    // talon
    cono([x, 0.075, -0.018], [x + 0.001, 0.045, 0.085], 0.0375, 0.034, 'pieL', 0.03), cono([x + 0.002, 0.043, 0.06], [x, 0.038, 0.135], 0.04, 0.036, 'pieL', 0.03), elip([x - 0.002, 0.036, 0.148], [0.043, 0.029, 0.052], 'puntaL', 0.02), corte([0, 0.022, 0], [0, -1, 0]), resta(elip([x, 0.128, -0.018], [0.036, 0.03, 0.045], 'pieL', 0.01))];
  }
  function cordonesP() {
    var x = REP.tobillo[0],
      p = [];
    [[0.083, 0.045], [0.0815, 0.063], [0.077, 0.081], [0.0715, 0.098]].forEach(function (q, i) {
      p.push(cono([x - 0.017, q[0] - 0.006, q[1]], [x + 0.017, q[0] - 0.0045, q[1] + (i % 2 ? 0.006 : -0.004)], 0.0038, 0.0038, 'pieL', 0.002));
    });
    return p;
  }
  function detalleP() {
    // la puntera de goma y el refuerzo del talon
    var x = REP.tobillo[0];
    return [elip([x - 0.001, 0.03, 0.156], [0.045, 0.023, 0.05], 'puntaL', 0.004), resta(elip([x, 0.06, 0.1], [0.07, 0.06, 0.066], 'puntaL', 0.004)), corte([0, 0.02, 0], [0, -1, 0])];
  }
  function mediaP() {
    var x = REP.tobillo[0];
    return [cono([x, 0.075, -0.014], [x, 0.148, -0.01], 0.0425, 0.0365, 'piernaL', 0.02), corte([0, 0.15, 0], [0, 1, 0])];
  }
  function polainaP() {
    // la polaina contra la arena: tapa la boca de la zapatilla y ajusta sobre el tobillo
    var x = REP.tobillo[0];
    return [cono([x, 0.062, -0.015], [x, 0.17, -0.011], 0.0535, 0.0395, 'piernaL', 0.02), cono([x, 0.06, -0.012], [x, 0.066, 0.045], 0.047, 0.041, 'pieL', 0.03), elip([x, 0.055, -0.035], [0.043, 0.05, 0.05], 'pieL', 0.02), corte([0, 0.172, 0], [0, 1, 0]), corte([0, 0.042, 0], [0, -1, 0])];
  }

  // la gorra con visera; la tela de la nuca es una tela con fisica (cine3d.jsx)
  function gorraP() {
    return [elip([0, 1.714, -0.012], [0.1065, 0.114, 0.1215], 'cabeza', 0.02), corte([0, 1.722, 0.0], [0, -1, 0.14])];
  }
  function viseraP() {
    return [{
      h: 'cabeza',
      k: 0.006,
      caja: [-0.1, 1.69, 0.06, 0.1, 1.76, 0.22],
      f: function (x, y, z) {
        var zz = (z - 0.075) / 0.128,
          xx = x / 0.09,
          r = Math.sqrt(xx * xx + Math.max(0, zz) * Math.max(0, zz));
        var yc = 1.735 - 0.2 * Math.max(0, z - 0.09) - 1.5 * x * x,
          d1 = (r - 1) * 0.085,
          d2 = Math.abs(y - yc) - 0.0035,
          d3 = 0.07 - z;
        return Math.max(d1, d2, d3) < 0 ? Math.max(d1, d2, d3) : Math.sqrt(Math.max(d1, 0) * Math.max(d1, 0) + Math.max(d2, 0) * Math.max(d2, 0) + Math.max(d3, 0) * Math.max(d3, 0)) - 0.0022;
      }
    }];
  }
  function botonP() {
    return [esfera([0, 1.828, -0.016], 0.009, 'cabeza', 0.004), toro([0, 1.7255, -0.011], 0.0001, 0.0001, [0, 1, 0], 'cabeza', 0.004), {
      h: 'cabeza',
      k: 0.004,
      caja: [-0.12, 1.7, -0.145, 0.12, 1.76, 0.125],
      f: function (x, y, z) {
        var q = Math.sqrt(x * x / (0.1085 * 0.1085) + (z + 0.012) * (z + 0.012) / (0.1235 * 0.1235)),
          t = Math.abs(y - (1.7295 + 0.14 * z)) - 0.0075;
        return Math.max(Math.abs(q - 1) * 0.116 - 0.0028, t);
      }
    }];
  }

  // la mochila: cuerpo, tapa, bolsillo, rollo (el saco de dormir), correas y botellas
  function mochilaP() {
    return [cajaR([0, 1.265, -0.215], [0.128, 0.195, 0.085], 0.05, 'mochila', 0.02), elip([0, 1.24, -0.27], [0.1, 0.13, 0.06], 'mochila', 0.04)];
  }
  function tapaP() {
    return [cajaR([0, 1.455, -0.215], [0.125, 0.034, 0.092], 0.03, 'mochila', 0.02), elip([0, 1.46, -0.27], [0.1, 0.035, 0.045], 'mochila', 0.02)];
  }
  function bolsilloP() {
    return [cajaR([0, 1.195, -0.312], [0.088, 0.085, 0.032], 0.025, 'mochila', 0.01)];
  }
  function rolloP() {
    return [cono([-0.155, 1.535, -0.225], [0.155, 1.535, -0.225], 0.055, 0.055, 'rollo', 0.01), corte([0.17, 0, 0], [1, 0, 0]), corte([-0.17, 0, 0], [-1, 0, 0])];
  }
  function rolloTapasP() {
    return deLosDos([toro([0.168, 1.535, -0.225], 0.03, 0.005, [1, 0, 0], 'rollo', 0.004), toro([0.168, 1.535, -0.225], 0.013, 0.004, [1, 0, 0], 'rollo', 0.004)]);
  }
  function correasP() {
    var p = deLosDos([toro([0.085, 1.535, -0.225], 0.0555, 0.0065, [1, 0, 0], 'rollo', 0.004)]);
    // las correas de los hombros: siguen la camiseta por delante
    var c = [[0.078, 1.42, -0.135], [0.083, 1.492, -0.075], [0.088, 1.5, -0.01], [0.092, 1.46, 0.065], [0.098, 1.385, 0.107], [0.108, 1.29, 0.112], [0.128, 1.2, 0.088], [0.148, 1.14, 0.03], [0.15, 1.12, -0.05], [0.12, 1.12, -0.14]];
    var q = [];
    for (var i = 0; i < c.length - 1; i++) {
      var a = c[i],
        b = c[i + 1],
        m = mez(a, b, 0.5),
        Y = norma(sub(b, a)),
        afuera = norma([m[0] * 0.8, i < 3 ? 0.9 : 0.05, m[2] + 0.01]),
        X = norma(cruz(Y, afuera)),
        Z = cruz(X, Y);
      q.push(cajaR(m, [i < 6 ? 0.021 : 0.0085, largo(sub(b, a)) / 2 + 0.006, 0.006], 0.0055, i < 3 ? 'clavL' : 'torax', 0.01, {
        X: X,
        Y: Y,
        Z: Z
      }));
    }
    p = p.concat(deLosDos(q));
    p.push(cajaR([0, 1.335, 0.122], [0.092, 0.008, 0.0045], 0.004, 'torax', 0.004)); // la correa del pecho
    return p;
  }
  function hebillasP() {
    return [cajaR([0, 1.335, 0.127], [0.016, 0.012, 0.006], 0.004, 'torax', 0.004)].concat(deLosDos([cajaR([0.048, 1.37, -0.302], [0.009, 0.045, 0.006], 0.004, 'mochila', 0.004)]));
  }
  function cinturonP() {
    return [{
      h: 'abdomen',
      k: 0.004,
      caja: [-0.17, 1.03, -0.14, 0.17, 1.08, 0.14],
      f: function (x, y, z) {
        var q = Math.sqrt(x * x / (0.15 * 0.15) + z * z / (0.112 * 0.112)),
          r = (q - 1) * 0.12,
          t = Math.abs(y - 1.053) - 0.014;
        return Math.max(Math.abs(r) - 0.0065, t);
      }
    }, cajaR([0, 1.053, 0.118], [0.024, 0.019, 0.006], 0.004, 'abdomen', 0.004)];
  }
  function botellasP() {
    return deLosDos([cono([0.107, 1.255, 0.142], [0.103, 1.345, 0.146], 0.0265, 0.0265, 'torax', 0.004), cono([0.102, 1.362, 0.147], [0.101, 1.385, 0.148], 0.02, 0.012, 'torax', 0.012)]);
  }
  function tapitasP() {
    return deLosDos([cono([0.1005, 1.392, 0.1485], [0.1, 1.412, 0.149], 0.0125, 0.0115, 'torax', 0.003)]);
  }
  function fundasP() {
    return deLosDos([cono([0.107, 1.25, 0.14], [0.105, 1.293, 0.143], 0.0315, 0.032, 'torax', 0.004), corte([0, 1.305, 0], [0, 1, 0])]);
  }
  function dorsalP() {
    return [cajaR([0, 1.142, 0.1115], [0.082, 0.056, 0.003], 0.003, 'abdomen', 0.003, inclina(0, -3, 0, 0))];
  }
  function linternaP() {
    return [cajaR([0, 1.768, 0.112], [0.024, 0.016, 0.014], 0.008, 'cabeza', 0.004)];
  }
  function cintaP() {
    return [{
      h: 'cabeza',
      k: 0.004,
      caja: [-0.12, 1.73, -0.15, 0.12, 1.8, 0.13],
      f: function (x, y, z) {
        var q = Math.sqrt(x * x / (0.106 * 0.106) + (z + 0.012) * (z + 0.012) / (0.121 * 0.121)),
          t = Math.abs(y - 1.765) - 0.01;
        return Math.max(Math.abs(q - 0.925) * 0.113 - 0.0055, t);
      }
    }];
  }
  function focoP() {
    return [esfera([0, 1.768, 0.12], 0.0125, 'cabeza', 0.002)];
  }
  function relojP() {
    return [toro(enBrazo(0.496, 0, 0), 0.0305, 0.0065, DB, 'anteL', 0.004), elip(enBrazo(0.496, 0.0335, 0), [0.0075, 0.021, 0.021], 'anteL', 0.004, EJB)];
  }
  function munequeraP() {
    return [espejo({
      h: 'anteL',
      k: 0.004,
      caja: [REP.muneca[0] - 0.09, REP.muneca[1] - 0.05, -0.05, REP.muneca[0] + 0.05, REP.muneca[1] + 0.09, 0.05],
      f: function (x, y, z) {
        var px = x - REP.hombro[0],
          py = y - REP.hombro[1],
          t = px * DB[0] + py * DB[1],
          u = px * EJB.X[0] + py * EJB.X[1],
          r = Math.sqrt(u * u + z * z);
        return Math.max(r - 0.0348, Math.abs(t - 0.492) - 0.022);
      }
    })];
  }

  /* ---------------- lo que se pone para otros deportes (diciembre de 2026: formula 1, ultraman, red bull 400) ---------------- */
  // el mono de piloto: mangas y pantalon largos, algo holgados
  function mangasP() {
    return deLosDos([cono(enBrazo(0.02, 0.002, 0), enBrazo(0.17, 0.002, 0), 0.0705, 0.0665, 'brazoL', 0.03), cono(enBrazo(0.17, 0.002, 0), enBrazo(0.28, 0, 0), 0.0665, 0.055, 'brazoL', 0.03), elip(enBrazo(0.287, 0, -0.004), [0.055, 0.07, 0.055], 'codoL', 0.04, EJB), cono(enBrazo(0.29, 0, 0), enBrazo(0.5, 0, 0), 0.0545, 0.0375, 'anteL', 0.04)]).concat([{
      corta: true,
      f: function (x, y, z) {
        var ax = Math.abs(x) - REP.hombro[0];
        return ax * DB[0] + (y - REP.hombro[1]) * DB[1] - 0.512;
      }
    }]);
  }
  function pantalonP() {
    var x = REP.cadera[0];
    return [elip([0, 0.965, -0.004], [0.158, 0.118, 0.113], 'pelvis', 0.05), elip([0, 0.925, -0.060], [0.110, 0.092, 0.066], 'pelvis', 0.05)].concat(deLosDos([
    // por detras cae parejo, sin marcar nada
    elip([0.066, 0.93, -0.046], [0.092, 0.098, 0.074], 'caderaL', 0.05), cono([x + 0.008, 0.9, 0], [x, 0.53, 0.004], 0.102, 0.071, 'musloL', 0.04), esfera([x, 0.503, 0.004], 0.069, 'rodillaL', 0.035), cono([x, 0.47, 0.002], [x, 0.13, -0.012], 0.065, 0.0475, 'piernaL', 0.035)]), [corte([0, 1.02, 0], [0, 1, 0]), corte([0, 0.105, 0], [0, -1, 0]), resta(elip([0, 0.62, 0], [0.012, 0.2, 0.3], 'pelvis', 0.03)), elip([0, 0.862, 0.0], [0.07, 0.062, 0.086], 'pelvis', 0.045)]); // la ultima tapa la punta del corte: dejaba dos bultitos adelante
  }
  function franjasP() {
    // la franja del costado del mono (brazos y piernas) y el cinturon
    var x = REP.cadera[0],
      MG = mangasP().filter(function (q) {
        return !q.corta;
      });
    return deLosDos([{
      h: 'anteL',
      k: 0.004,
      caja: [REP.hombro[0], REP.muneca[1] - 0.02, -0.03, REP.muneca[0] + 0.09, REP.hombro[1] + 0.09, 0.02],
      f: function (x, y, z) {
        var px = x - REP.hombro[0],
          py = y - REP.hombro[1],
          t = px * DB[0] + py * DB[1],
          u = px * EJB.X[0] + py * EJB.X[1];
        return Math.max(campo(MG, x, y, z) - 0.0035, Math.abs(z - REP.hombro[2]) - 0.0125, 0.02 - u, 0.05 - t, t - 0.50);
      }
    },
    // sigue la manga entera, codo incluido
    cajaR([x + 0.094, 0.72, 0.002], [0.007, 0.16, 0.018], 0.006, 'musloL', 0.004, inclina(0, 0, 0, -5.5)), cajaR([x + 0.0605, 0.31, -0.004], [0.007, 0.15, 0.016], 0.006, 'piernaL', 0.004, inclina(0, 0, 0, -3.2))]);
  }
  function cintoP() {
    return [{
      h: 'pelvis',
      k: 0.004,
      caja: [-0.18, 0.985, -0.14, 0.18, 1.035, 0.14],
      f: function (x, y, z) {
        var q = Math.sqrt(x * x / (0.158 * 0.158) + z * z / (0.117 * 0.117)),
          r = (q - 1) * 0.13,
          t = Math.abs(y - 1.01) - 0.017;
        return Math.max(Math.abs(r) - 0.008, t);
      }
    }];
  }
  function cuelloMonoP() {
    return [toro([0, 1.497, -0.008], 0.066, 0.017, [0, 1, 0.25], 'cuello', 0.01)];
  }
  // el casco integral: un cascaron con la ventana de los ojos; la visera gira sobre las orejas (abre: grados hacia arriba)
  var CAS = [0, 1.683, -0.006];
  function cascaronF(x, y, z, g) {
    // distancia aproximada al cascaron, crecido g
    var a = elip0([0, 1.695, -0.012], [0.134 + g, 0.15 + g, 0.158 + g], x, y, z),
      b = elip0([0, 1.612, 0.032], [0.114 + g, 0.094 + g, 0.132 + g], x, y, z),
      k = 0.05,
      h = Math.min(1, Math.max(0, 0.5 + 0.5 * (a - b) / k));
    return a + (b - a) * h - k * h * (1 - h);
  }
  function elip0(c, r, x, y, z) {
    var u = (x - c[0]) / r[0],
      v = (y - c[1]) / r[1],
      w = (z - c[2]) / r[2],
      k0 = Math.sqrt(u * u + v * v + w * w);
    if (k0 < 1e-6) return -Math.min(r[0], r[1], r[2]);
    u /= r[0];
    v /= r[1];
    w /= r[2];
    return k0 * (k0 - 1) / Math.sqrt(u * u + v * v + w * w);
  }
  function ventanaF(x, y, z, g) {
    var u = Math.abs(x) - 0.106 - g + 0.03,
      v = Math.abs(y - 1.688 - 0.10 * Math.abs(x) * Math.abs(x) * 6) - 0.047 - g + 0.03,
      w = 0.004 - g - z,
      a = Math.max(u, 0),
      b = Math.max(v, 0),
      d = Math.sqrt(a * a + b * b) + Math.min(Math.max(u, v), 0) - 0.03;
    return Math.max(d, w);
  }
  var CAJ_CASCO = [-0.16, 1.49, -0.19, 0.16, 1.87, 0.19];
  function casP(f) {
    return [{
      h: 'cabeza',
      k: 0.004,
      caja: CAJ_CASCO,
      f: f
    }];
  }
  function cascoP() {
    return casP(function (x, y, z) {
      return Math.max(cascaronF(x, y, z, 0), -ventanaF(x, y, z, 0), 1.535 - 0.16 * Math.max(0, -z) - y);
    });
  }
  function cascoGomaP() {
    return casP(function (x, y, z) {
      return Math.max(cascaronF(x, y, z, 0.0035), ventanaF(x, y, z, 0.0085), -ventanaF(x, y, z, -0.002), -0.003 - z);
    }).concat(casP(function (x, y, z) {
      return Math.max(cascaronF(x, y, z, 0.004), Math.abs(y - (1.541 - 0.16 * Math.max(0, -z))) - 0.0085);
    }));
  }
  function cascoRayaP() {
    return casP(function (x, y, z) {
      return Math.max(cascaronF(x, y, z, 0.0028), Math.abs(x) - 0.021 - 0.05 * Math.max(0, 0.03 - z), 1.74 - y);
    });
  }
  function cascoLadoP() {
    return casP(function (x, y, z) {
      var ax = Math.abs(x),
        l = y - 1.655 - 0.42 * (z + 0.02);
      return Math.max(cascaronF(x, y, z, 0.0026), Math.abs(l) - 0.019 - 0.10 * Math.max(0, -z), 0.055 - ax, z - 0.045, ventanaF(x, y, z, 0.012) < 0 ? 0.01 : -1);
    });
  }
  function viseraP2(abre) {
    var a = (abre || 0) * Math.PI / 180,
      ca = Math.cos(a),
      sa = Math.sin(a);
    return casP(function (x, y, z) {
      var py = y - CAS[1],
        pz = z - CAS[2],
        yy = CAS[1] + py * ca - pz * sa,
        zz = CAS[2] + py * sa + pz * ca,
        d = elip0([0, 1.690, -0.008], [0.1415, 0.158, 0.1655], x, y, z),
        v = ventanaF(x, yy, zz, 0.011);
      return abre ? Math.max(d, -d - 0.011, v) : Math.max(d, v, 0.03 - z);
    });
  }
  // el casco de ciclista: bajo y alargado hacia atras, con ranuras
  function bici0(x, y, z, g) {
    var zz = z < -0.02 ? (z + 0.02) * 0.80 - 0.02 : z;
    return elip0([0, 1.722, -0.012], [0.121 + g, 0.127 + g, 0.146 + g], x, y, zz);
  }
  function cascoBiciP() {
    var c = [[-0.05, 0.02], [0.05, 0.02], [0, 0.0], [-0.082, -0.02], [0.082, -0.02]].map(function (q) {
      return resta(elip([q[0], 1.835 - Math.abs(q[0]) * 0.55, 0.035 + q[1]], [0.0125, 0.05, 0.085], 'cabeza', 0.008));
    });
    return casP(function (x, y, z) {
      return Math.max(bici0(x, y, z, 0), 1.732 + 0.16 * z - y);
    }).map(function (q) {
      return Object.assign(q, {
        caja: [-0.16, 1.66, -0.24, 0.16, 1.88, 0.18]
      });
    }).concat(c, [resta(elip([-0.045, 1.8, -0.14], [0.013, 0.045, 0.05], 'cabeza', 0.006)), resta(elip([0.045, 1.8, -0.14], [0.013, 0.045, 0.05], 'cabeza', 0.006))]);
  }
  function cascoBiciBordeP() {
    return casP(function (x, y, z) {
      return Math.max(bici0(x, y, z, 0.003), Math.abs(y - 1.738 - 0.16 * z) - 0.0085);
    }).map(function (q) {
      return Object.assign(q, {
        caja: [-0.16, 1.66, -0.24, 0.16, 1.88, 0.18]
      });
    });
  }
  function cascoBiciForroP() {
    return [elip([0, 1.715, -0.012], [0.104, 0.1155, 0.118], 'cabeza', 0.01), corte([0, 1.725, 0], [0, -1, 0.14])];
  }
  function correaBiciP() {
    return deLosDos([cono([0.108, 1.72, 0.02], [0.092, 1.6, 0.012], 0.0042, 0.0042, 'cabeza', 0.002), cono([0.108, 1.71, -0.05], [0.092, 1.6, 0.012], 0.0042, 0.0042, 'cabeza', 0.002), cono([0.092, 1.6, 0.012], [0.0, 1.533, 0.05], 0.0045, 0.0045, 'cabeza', 0.002)]);
  }
  // el gorro y las antiparras de nadar; la vincha
  function gorroP() {
    return [elip([0, 1.708, -0.012], [0.1035, 0.1165, 0.1185], 'cabeza', 0.02), corte([0, 1.716, 0], [0, -1, 0.05])];
  }
  function gorroRayaP() {
    return casP(function (x, y, z) {
      return Math.max(elip0([0, 1.708, -0.012], [0.1055, 0.1185, 0.1205], x, y, z), Math.abs(x) - 0.014, 1.735 - y);
    });
  }
  function antiparrasP() {
    return deLosDos([elip([0.0365, 1.676, 0.0965], [0.0265, 0.0185, 0.014], 'cabeza', 0.006, inclina(0, 0, 14, 0))]);
  }
  function antiparrasCintaP() {
    return [toro([0, 1.683, 0.1005], 0.006, 0.0035, [0, 0, 1], 'cabeza', 0.004), {
      h: 'cabeza',
      k: 0.003,
      caja: [-0.12, 1.65, -0.14, 0.12, 1.72, 0.12],
      f: function (x, y, z) {
        var q = Math.sqrt(x * x / (0.1035 * 0.1035) + (z + 0.012) * (z + 0.012) / (0.1185 * 0.1185)),
          r = Math.abs(q - 1) * 0.11 - 0.0035,
          t = Math.abs(y - 1.683 - 0.12 * Math.min(0, z)) - 0.0065;
        return Math.max(r, t, z - 0.075);
      }
    }].concat(deLosDos([{
      h: 'cabeza',
      k: 0.003,
      caja: [0.0, 1.64, 0.05, 0.08, 1.71, 0.12],
      f: function (x, y, z) {
        var a = elip0([0.0365, 1.676, 0.0945], [0.0305, 0.0225, 0.0135], x, y, z),
          b = elip0([0.0365, 1.676, 0.098], [0.0245, 0.0165, 0.018], x, y, z);
        return Math.max(a, -b);
      }
    }]));
  }
  function vinchaP() {
    return [{
      h: 'cabeza',
      k: 0.004,
      caja: [-0.12, 1.715, -0.145, 0.12, 1.775, 0.125],
      f: function (x, y, z) {
        var q = Math.sqrt(x * x / (0.102 * 0.102) + (z + 0.012) * (z + 0.012) / (0.1165 * 0.1165)),
          t = Math.abs(y - 1.742 - 0.08 * z) - 0.0165;
        return Math.max(Math.abs(q - 1) * 0.11 - 0.0055, t);
      }
    }];
  }
  function guantesP(pose) {
    return manoP(pose).slice(0, 4).map(function (q) {
      return q;
    });
  }

  /* ---------------- la ropa de la montaña alta (everest.jsx) ---------------- */
  // el traje de plumas: tubos acolchados uno encima del otro
  function camperaP() {
    var p = [],
      y,
      i,
      w = [[0.95, 0.158, 0.120], [1.05, 0.163, 0.122], [1.15, 0.172, 0.126], [1.28, 0.194, 0.134], [1.38, 0.190, 0.122], [1.45, 0.125, 0.095]],
      en = function (y, k) {
        for (var j = 1; j < w.length - 1 && y > w[j][0]; j++);
        var a = w[j - 1],
          b = w[j],
          u = Math.min(1, Math.max(0, (y - a[0]) / (b[0] - a[0])));
        return a[k] + (b[k] - a[k]) * u;
      };
    for (i = 0; i < 8; i++) {
      y = 0.972 + i * 0.064;
      p.push(elip([0, y, -0.006], [en(y, 1), 0.071, en(y, 2)], y < 1.0 ? 'pelvis' : y < 1.13 ? 'abdomen' : 'torax', 0.012));
    }
    p.push(elip([0, 1.455, -0.02], [0.115, 0.055, 0.088], 'torax', 0.02));
    var m = [];
    for (i = 0; i < 10; i++) {
      var t = -0.005 + i * 0.056,
        r = i < 1 ? 0.074 : i < 5 ? 0.077 - 0.0022 * i : 0.0665 - 0.0036 * (i - 5);
      m.push(elip(enBrazo(t, 0.001, 0), [r, 0.050, r], t < 0.24 ? 'brazoL' : t < 0.32 ? 'codoL' : 'anteL', 0.014, EJB));
    }
    return p.concat(deLosDos(m), [corte([0, 0.945, 0], [0, -1, 0])]);
  }
  function pantalonPlumasP() {
    var x = REP.cadera[0],
      m = [];
    for (var i = 0; i < 11; i++) {
      var y = 0.862 - i * 0.069,
        r = y > 0.5 ? 0.074 + (y - 0.5) * 0.055 : 0.061 + (y - 0.12) * 0.034;
      m.push(elip([x + (y > 0.6 ? 0.014 : 0.004), y, y > 0.5 ? 0 : -0.004], [r, 0.066, r], y > 0.56 ? 'musloL' : y > 0.44 ? 'rodillaL' : 'piernaL', 0.020));
    }
    return [elip([0, 0.935, -0.004], [0.150, 0.100, 0.108], 'pelvis', 0.05), elip([0, 0.868, 0], [0.078, 0.062, 0.088], 'pelvis', 0.04)].concat(deLosDos([elip([0.070, 0.915, -0.050], [0.084, 0.090, 0.072], 'caderaL', 0.035)].concat(m)), [corte([0, 0.985, 0], [0, 1, 0]), corte([0, 0.125, 0], [0, -1, 0])]);
  }
  function cuelloPlumasP() {
    return [toro([0, 1.492, -0.006], 0.070, 0.026, [0, 1, 0.22], 'cuello', 0.012), toro([0, 1.522, 0.000], 0.071, 0.022, [0, 1, 0.22], 'cuello', 0.012)];
  }
  function cierreP() {
    return [{
      h: 'torax',
      k: 0.004,
      caja: [-0.02, 1.0, 0.04, 0.02, 1.46, 0.18],
      f: function () {
        var ps = camperaP().filter(function (q) {
          return !q.corta;
        });
        return function (x, y, z) {
          return Math.max(campo(ps, x, y, z) - 0.003, Math.abs(x) - 0.007, 0.04 - z);
        };
      }()
    }];
  }
  function arnesP() {
    // el arnes: la cintura y el anillo
    return [{
      h: 'pelvis',
      k: 0.004,
      caja: [-0.21, 0.97, -0.17, 0.21, 1.035, 0.17],
      f: function (a, y, z) {
        var q = Math.sqrt(a * a / (0.168 * 0.168) + z * z / (0.127 * 0.127)),
          r = (q - 1) * 0.145,
          t = Math.abs(y - 1.003) - 0.020;
        return Math.max(Math.abs(r) - 0.009, t);
      }
    }, toro([0, 0.985, 0.142], 0.020, 0.0055, [1, 0, 0], 'pelvis', 0.004)];
  }
  function cintoP() {
    // el cinturon de fuerza: ancho parejo, por encima de la camiseta
    return [{
      h: 'abdomen',
      k: 0.004,
      caja: [-0.20, 0.99, -0.16, 0.20, 1.13, 0.16],
      f: function (a, y, z) {
        var q = Math.sqrt(a * a / (0.1615 * 0.1615) + z * z / (0.1215 * 0.1215)),
          r = (q - 1) * 0.14,
          t = Math.abs(y - 1.060) - 0.050;
        return Math.max(Math.abs(r) - 0.0075, t);
      }
    }];
  }
  // la correa del pantalon largo: angosta, con su hebilla
  function correaP() {
    return [{
      h: 'abdomen',
      k: 0.004,
      caja: [-0.20, 1.00, -0.16, 0.20, 1.08, 0.16],
      f: function (a, y, z) {
        var q = Math.sqrt(a * a / (0.1600 * 0.1600) + z * z / (0.1200 * 0.1200)),
          r = (q - 1) * 0.14;
        return Math.max(Math.abs(r) - 0.0070, Math.abs(y - 1.038) - 0.019);
      }
    }, cajaR([0, 1.038, 0.126], [0.024, 0.021, 0.005], 0.004, 'abdomen', 0.003)];
  }
  function hebillaP() {
    var p = [cajaR([0.004, 1.060, 0.136], [0.024, 0.036, 0.0045], 0.003, 'abdomen', 0.003), cajaR([-0.052, 1.060, 0.1305], [0.030, 0.043, 0.004], 0.003, 'abdomen', 0.003)];
    return p;
  }
  function botaP() {
    var x = REP.tobillo[0];
    return [cono([x, 0.08, -0.020], [x, 0.20, -0.012], 0.062, 0.058, 'piernaL', 0.02), elip([x, 0.058, -0.034], [0.050, 0.058, 0.060], 'pieL', 0.02), cono([x, 0.085, -0.014], [x, 0.058, 0.080], 0.052, 0.045, 'pieL', 0.03), cono([x, 0.052, 0.06], [x, 0.046, 0.140], 0.049, 0.043, 'pieL', 0.02), elip([x - 0.002, 0.044, 0.152], [0.050, 0.038, 0.058], 'puntaL', 0.02), corte([0, 0.014, 0], [0, -1, 0]), corte([0, 0.215, 0], [0, 1, 0])];
  }
  function cramponP() {
    // las puntas de acero y la correa
    var x = REP.tobillo[0],
      p = [];
    [[-0.036, 0.13], [0.036, 0.13], [-0.042, 0.075], [0.042, 0.075], [-0.032, -0.02], [0.032, -0.02], [-0.026, -0.066], [0.026, -0.066]].forEach(function (q) {
      p.push(cono([x + q[0], 0.016, q[1]], [x + q[0] * 1.08, -0.020, q[1]], 0.0085, 0.0022, q[1] > 0.12 ? 'puntaL' : 'pieL', 0.002));
    });
    [-0.018, 0.018].forEach(function (a) {
      p.push(cono([x + a, 0.018, 0.19], [x + a, 0.000, 0.236], 0.0085, 0.0024, 'puntaL', 0.002));
    });
    p.push(cajaR([x, 0.011, 0.100], [0.046, 0.0055, 0.045], 0.004, 'pieL', 0.004), cajaR([x, 0.011, -0.045], [0.034, 0.0055, 0.034], 0.004, 'pieL', 0.004), cajaR([x, 0.011, 0.02], [0.009, 0.005, 0.05], 0.004, 'pieL', 0.004));
    return deLosDos(p);
  }
  function correaBotaP() {
    var x = REP.tobillo[0],
      B = botaP().filter(function (q) {
        return !q.corta;
      });
    return deLosDos([{
      h: 'pieL',
      k: 0.004,
      caja: [x - 0.08, 0.02, -0.12, x + 0.08, 0.17, 0.16],
      f: function (a, y, z) {
        return Math.max(campo(B, a, y, z) - 0.004, Math.min(Math.abs(z - 0.082) - 0.0085, Math.abs(y - 0.112 - z * 0.35) - 0.0085), 0.02 - y);
      }
    }]);
  }
  // la capucha: un cascaron acolchado con la cara al aire
  function capuchaD(x, y, z, g) {
    var a = elip0([0, 1.706, -0.020], [0.126 + g, 0.134 + g, 0.146 + g], x, y, z),
      b = elip0([0, 1.600, -0.018], [0.112 + g, 0.100 + g, 0.118 + g], x, y, z),
      k = 0.05,
      h = Math.min(1, Math.max(0, 0.5 + 0.5 * (a - b) / k));
    return a + (b - a) * h - k * h * (1 - h) + 0.0035 * Math.cos(Math.atan2(y - 1.66, z + 0.02) * 11);
  }
  function bocaCap(x, y, z) {
    return z < -0.01 ? 0.1 : elip0([0, 1.664, 0.09], [0.083, 0.106, 0.30], x, y, z);
  }
  var CAJ_CAP = [-0.17, 1.47, -0.20, 0.17, 1.88, 0.17];
  function capP(f) {
    return [{
      h: 'cabeza',
      k: 0.01,
      caja: CAJ_CAP,
      f: f
    }];
  }
  function capuchaP() {
    return capP(function (x, y, z) {
      return Math.max(capuchaD(x, y, z, 0), -bocaCap(x, y, z), 1.525 - y);
    });
  }
  function capuchaBordeP() {
    return capP(function (x, y, z) {
      var b = bocaCap(x, y, z);
      return Math.max(capuchaD(x, y, z, 0.006), Math.abs(b - 0.004) - 0.013, -capuchaD(x, y, z, -0.028), 1.52 - y);
    });
  }
  // las gafas de nieve (dy: subidas a la frente; g: cuanto engordan para ir sobre la capucha o el gorro)
  function gafasF(dy, g, m) {
    return function (x, y, z) {
      var yy = y - dy,
        a = elip0([0, 1.700, -0.012], [0.104 + g, 0.120 + g, 0.130 + g], x, yy + dy * 0.25, z),
        u = Math.abs(x) - 0.080 - m + 0.030,
        v = Math.abs(yy - 1.686) - 0.036 - m + 0.030,
        w = Math.sqrt(Math.max(u, 0) * Math.max(u, 0) + Math.max(v, 0) * Math.max(v, 0)) + Math.min(Math.max(u, v), 0) - 0.030,
        na = 0.018 - Math.sqrt(x * x + (yy - 1.640) * (yy - 1.640)) - m * 0.5;
      return Math.max(a, w, na, 0.015 - z);
    };
  }
  function gafasP(dy, g) {
    return capP(gafasF(dy, g + 0.007, -0.009));
  }
  function gafasMarcoP(dy, g) {
    return capP(gafasF(dy, g, 0));
  }
  function gafasCintaP(dy, g) {
    return capP(function (x, y, z) {
      var a = elip0([0, 1.706, -0.020], [0.1035 + g, 0.120 + g, 0.122 + g], x, y - dy * 0.75, z);
      return Math.max(a, -a - 0.014, Math.abs(y - dy - 1.690) - 0.014, z - 0.075);
    });
  }
  function mascaraP() {
    return [elip([0, 1.612, 0.092], [0.047, 0.050, 0.046], 'cabeza', 0.012), cono([0, 1.590, 0.128], [0, 1.578, 0.152], 0.024, 0.021, 'cabeza', 0.006), corte([0, 1.6625, 0], [0, 1, -0.15])].concat(deLosDos([cono([0.034, 1.610, 0.112], [0.050, 1.606, 0.122], 0.015, 0.013, 'cabeza', 0.004)]));
  }
  function mascaraCintaP() {
    return deLosDos([cono([0.040, 1.622, 0.098], [0.094, 1.645, 0.030], 0.0048, 0.0048, 'cabeza', 0.004)]);
  }
  function mangueraP() {
    return [cono([0, 1.578, 0.140], [0.018, 1.522, 0.138], 0.012, 0.012, 'cabeza', 0.03), cono([0.018, 1.522, 0.138], [0.045, 1.452, 0.120], 0.012, 0.012, 'torax', 0.03), cono([0.045, 1.452, 0.120], [0.105, 1.395, 0.108], 0.012, 0.012, 'torax', 0.02)];
  }
  function gorroLanaP() {
    return casP(function (x, y, z) {
      return Math.max(elip0([0, 1.706, -0.012], [0.108, 0.124, 0.123], x, y, z) + 0.0016 * Math.cos(Math.atan2(x, z + 0.012) * 34), 1.732 + 0.10 * z - y);
    }).concat([esfera([0, 1.842, -0.012], 0.024, 'cabeza', 0.008)]);
  }
  // el pelo corto (para quien va sin gorra): la linea sube en la frente y baja en la nuca
  function peloP() {
    return casP(function (x, y, z) {
      var u = Math.min(1, Math.max(0, (0.035 - z) / 0.10)),
        b = 1.756 - 0.012 * Math.cos(x * 34) - 0.118 * u * u * (3 - 2 * u);
      return Math.max(elip0([0, 1.709, -0.014], [0.1045, 0.1215, 0.1200], x, y, z) + 0.0020 * Math.cos(Math.atan2(x, z + 0.012) * 26 + y * 46) * Math.min(1, Math.max(0, (1.80 - y) / 0.05)), b - y);
    });
  }
  function gorroVueltaP() {
    return casP(function (x, y, z) {
      return Math.max(elip0([0, 1.706, -0.012], [0.113, 0.128, 0.128], x, y, z) + 0.0018 * Math.cos(Math.atan2(x, z + 0.012) * 34), Math.abs(y - 1.742 - 0.10 * z) - 0.017);
    });
  }
  function cascoAlpP() {
    return casP(function (x, y, z) {
      return Math.max(elip0([0, 1.722, -0.014], [0.126, 0.130, 0.146], x, y, z) - 0.004 * Math.max(0, Math.cos(x * 95)) * (y > 1.77 ? 1 : 0), 1.742 + 0.10 * z - y);
    });
  }
  function cascoAlpBordeP() {
    return casP(function (x, y, z) {
      return Math.max(elip0([0, 1.722, -0.014], [0.129, 0.133, 0.149], x, y, z), Math.abs(y - 1.746 - 0.10 * z) - 0.007);
    });
  }
  function lampara(z, y) {
    return [cajaR([0, y, z], [0.026, 0.018, 0.013], 0.008, 'cabeza', 0.004)];
  }
  function lamparaCintaP(g) {
    return casP(function (x, y, z) {
      var a = elip0([0, 1.706, -0.018], [0.128 + g, 0.136 + g, 0.148 + g], x, y, z);
      return Math.max(a, -a - 0.012, Math.abs(y - 1.778 - 0.03 * z) - 0.0085);
    });
  }

  /* ---------------- las piezas de cada figura ---------------- */
  var COL = {
    piel: 0xF6F2EC,
    amarillo: 0xFFC800,
    negro: 0x2B2827,
    rojo: 0xD9362B,
    gris: 0xBDB6AA,
    blanco: 0xF4F1EA,
    tinta: 0x17130F,
    verde: 0x14905F,
    marino: 0x2B3550,
    agua: 0x7FD0DE,
    metal: 0xD8D4CC,
    suela: 0xF2EDE2,
    arena: 0xC9A46F
  };
  // o: { torso: 'camiseta' | 'nada', gorra, cinto (true o un color: el cinturon de fuerza), mochila, linterna, manoL, manoR, colores: { camiseta, short, gorra, mochila, rollo, polaina, zapato }, fino }
  function piezas(o) {
    var c = Object.assign({
      camiseta: COL.amarillo,
      short: COL.negro,
      gorra: COL.rojo,
      mochila: 0x34302F,
      tapa: 0x4A4442,
      bolsillo: 0x4A4442,
      rollo: COL.rojo,
      polaina: COL.rojo,
      zapato: COL.tinta,
      ribete: 0xE0A800,
      media: COL.blanco
    }, o.colores || {});
    var F = o.lejos ? 2.6 : o.fino ? 1 : 1.62,
      L = [];
    if (o.det > F) F = o.det; // det: lo grueso que puede ser segun su tamaño en pantalla (cine-luz.jsx)
    var pon = function (prims, color, tipo, res, extra) {
      L.push(Object.assign({
        prims: prims,
        color: color,
        tipo: tipo,
        res: (res || 0.008) * (F > 1 && F < 2 && res < 0.0043 && tipo !== 1 ? 1.2 : F)
      }, extra || {}));
    };
    var desnudo = o.torso === 'nada',
      TT = o.camo === 'pixel' ? 2.42 : o.camo ? 2.3 : 2,
      cuerpo;
    if (desnudo) cuerpo = tronco({
      abs: true
    }).concat(cuelloP(), brazos(), piernas());else cuerpo = cuelloP(true).concat(brazos(true), o.largos ? [] : piernas());
    cuerpo.push({
      corta: true,
      f: function (x, y, z) {
        return Math.min(y - 0.735, 0.975 - y, 0.26 - Math.abs(x));
      }
    });
    if (!desnudo) cuerpo.push({
      corta: true,
      f: function (x, y, z) {
        var a = Math.abs(x),
          t = (a - REP.hombro[0]) * DB[0] + (y - REP.hombro[1]) * DB[1];
        return Math.min(0.118 - t, a - 0.16, y - 1.1);
      }
    }); // y el brazo empieza dentro de la manga   // el muslo termina dentro del short: al subir la pierna asomaba por el gluteo
    if (o.plumas) {
      var cp = c.pantalon || o.plumas,
        op = {
          sufijo: 'plu'
        };
      pon(cuelloP(true), COL.piel, 1, 0.0082);
      pon(camperaP(), o.plumas, 2, 0.0078, op);
      pon(pantalonPlumasP(), cp, 2, 0.0085, op);
      pon(cuelloPlumasP(), o.plumas, 2, 0.006, op);
      if (!o.lejos) pon(cierreP(), c.franja || COL.tinta, 2, 0.0036, op);
      if (o.arnes !== false) pon(arnesP(), c.arnes || COL.rojo, 2, 0.0048, op);
      pon(deLosDos(botaP().filter(function (q) {
        return !q.corta;
      })).concat(botaP().filter(function (q) {
        return q.corta;
      })), c.bota || COL.rojo, 2, 0.0055, op);
      if (!o.lejos) pon(correaBotaP(), COL.tinta, 2, 0.0036, op);
      if (o.crampones !== false) pon(cramponP(), COL.metal, 3, 0.0034, op);
    } else if (o.mono) {
      pon(cuelloP(true), COL.piel, 1, 0.0082);
      pon(deLosDos([cono(enBrazo(0.47, 0, 0), enBrazo(0.552, 0, 0), 0.0275, 0.0245, 'anteL', 0.01)]), c.guantes != null ? c.guantes : COL.piel, 1, 0.0050);
      pon(mangasP(), c.manga || o.mono, TT, 0.0075);
      pon(pantalonP(), c.piernas || o.mono, TT, 0.0085);
      if (!o.lejos && o.franja !== false) {
        pon(franjasP(), c.franja || COL.tinta, 2, 0.0045);
        pon(cuelloMonoP(), c.franja || COL.tinta, 2, 0.0045);
      }
      pon(cintoP(), c.franja || COL.tinta, 2, 0.004);
    } else pon(cuerpo, COL.piel, 1, 0.0082, {
      cuerpo: true,
      sufijo: o.largos ? 'lar' : ''
    });
    pon(cabezaP(), COL.piel, 4, 0.0056);
    var guan = c.guantes != null ? c.guantes : COL.piel;
    pon(manoP(o.manoL || 'puno'), guan, 1, 0.0036);
    pon(manoP(o.manoR || 'puno').map(espejo), guan, 1, 0.0036);
    if (!desnudo && !o.plumas) {
      pon(camisetaP(), c.camiseta, o.mono ? TT : 2, 0.0085);
      if (!o.lejos && !o.mono) pon(ribeteP(), c.ribete, 2, 0.0036);
    }
    if (o.cinto) {
      pon(cintoP(), o.cinto === true ? 0x7A4322 : o.cinto, 2, 0.0050);
      if (!o.lejos) pon(hebillaP(), c.hebilla || 0xC9CED4, 3, 0.0032);
    }
    if (o.largos) {
      pon(pantalonP(), c.pantalon || c.short, TT, 0.0085);
      pon(correaP(), COL.tinta, 2, 0.0044);
    } else if (!o.mono && !o.plumas) pon(shortP(desnudo ? 0.64 : 0.665), c.short, 2, 0.0085);
    if (!o.lejos && !o.mono && !o.plumas && !o.largos) {
      pon(ribeteShortP(desnudo ? 0.64 : 0.665), c.ribeteShort || COL.amarillo, 2, 0.004);
      if (desnudo) pon(cinturaP(), COL.tinta, 2, 0.004);
    }
    var doble = function (f, color, tipo, res) {
      pon(f(), color, tipo, res);
      pon(f().map(espejo), color, tipo, res);
    };
    if (o.botas) pon(deLosDos(botaP().filter(function (q) {
      return !q.corta;
    })).concat(botaP().filter(function (q) {
      return q.corta;
    })), c.bota || COL.tinta, 2, 0.0055, {
      sufijo: 'bot'
    });
    if (o.plumas || o.botas) ;else if (o.descalzo) doble(pieP, COL.piel, 1, 0.0042);else {
      doble(suelaP, c.suela || COL.suela, 0, 0.0042);
      doble(empeineP, c.zapato, 2, 0.0048);
    }
    if (!o.lejos && !o.descalzo && !o.plumas && !o.botas) {
      doble(cordonesP, COL.blanco, 0, 0.0022);
      doble(detalleP, c.puntera || COL.amarillo, 0, 0.004);
    }
    if (o.descalzo || o.plumas || o.botas) ;else if (o.polainas === false) doble(mediaP, c.media, 2, 0.0045);else doble(polainaP, c.polaina, 2, 0.0045);
    if (o.gorra !== false) {
      pon(gorraP(), c.gorra, 6, 0.0055);
      pon(viseraP(), c.visera || c.gorra, 2, 0.0036);
      if (!o.lejos) pon(botonP(), c.gorra, 2, 0.0036);
    }
    if (o.mochila !== false) {
      pon(mochilaP(), c.mochila, 2, 0.009);
      pon(tapaP(), c.tapa, 2, 0.007);
      pon(bolsilloP(), c.bolsillo, 2, 0.007);
      pon(rolloP(), c.rollo, 2, 0.007);
      pon(correasP(), COL.tinta, 2, 0.0045);
      if (!o.lejos) {
        pon(rolloTapasP(), 0xA8251C, 2, 0.0032);
        pon(hebillasP(), c.hebilla || COL.amarillo, 3, 0.0036);
        pon(tapitasP(), COL.tinta, 3, 0.003);
        pon(fundasP(), 0x2F2A28, 2, 0.004);
      }
      pon(botellasP(), COL.agua, 3, 0.004);
      pon(cinturonP(), COL.tinta, 2, 0.004);
    }
    if (o.dorsal !== false && !desnudo && !o.plumas) pon(dorsalP(), COL.blanco, 5, 0.0036);
    if (o.casco === 'piloto') {
      pon(cascoP(), c.casco || COL.amarillo, 12, 0.0056);
      pon(cascoGomaP(), COL.tinta, 0, 0.0044);
      if (!o.lejos) {
        pon(cascoRayaP(), c.cascoRaya || COL.tinta, 12, 0.005);
        pon(cascoLadoP(), c.cascoLado || COL.rojo, 12, 0.005);
      }
      if (o.visera !== null) pon(viseraP2(o.visera || 0), 0x15181F, 13, 0.0046, {
        sufijo: 'v' + (o.visera || 0)
      });
    }
    if (o.casco === 'bici') {
      pon(cascoBiciP(), c.casco || COL.rojo, 12, 0.0048);
      pon(cascoBiciForroP(), COL.tinta, 0, 0.006);
      if (!o.lejos) {
        pon(cascoBiciBordeP(), COL.tinta, 0, 0.0042);
        pon(correaBiciP(), COL.tinta, 2, 0.0026);
      }
    }
    // la montaña: capucha, gorro de lana, casco, gafas de nieve ('ojos' | 'frente'), mascara de oxigeno y lampara
    if (o.capucha) {
      pon(capuchaP(), c.capucha || o.plumas || COL.amarillo, 2, 0.0056, {
        sufijo: 'cap'
      });
      pon(capuchaBordeP(), c.borde || COL.tinta, 2, 0.0050, {
        sufijo: 'capb'
      });
    }
    if (o.lana) {
      pon(gorroLanaP(), c.lana || COL.rojo, 2, 0.0048, {
        sufijo: 'lan'
      });
      pon(gorroVueltaP(), c.vuelta || COL.amarillo, 2, 0.0044, {
        sufijo: 'lanv'
      });
    }
    if (o.casco === 'alpino') {
      pon(cascoAlpP(), c.casco || COL.rojo, 12, 0.0050, {
        sufijo: 'alp'
      });
      pon(cascoAlpBordeP(), COL.tinta, 0, 0.0040, {
        sufijo: 'alpb'
      });
      if (!o.lejos) pon(correaBiciP(), COL.tinta, 2, 0.0026);
    }
    if (o.gafas) {
      var gd = o.gafas === 'frente' ? 0.088 : 0,
        gg = o.gafas === 'frente' ? o.casco ? 0.030 : 0.026 : 0.004,
        sg = 'gaf' + gd + gg;
      pon(gafasMarcoP(gd, gg), COL.tinta, 0, 0.0040, {
        sufijo: sg
      });
      pon(gafasP(gd, gg), c.lente || 0xE07A2B, 12, 0.0040, {
        sufijo: sg + 'l'
      });
      if (!o.capucha || gd) pon(gafasCintaP(gd, gg + 0.006), COL.tinta, 2, 0.0040, {
        sufijo: sg + 'c'
      });
    }
    if (o.mascara) {
      pon(mascaraP(), 0x3A3F48, 0, 0.0038, {
        sufijo: 'mas'
      });
      pon(mascaraCintaP(), COL.tinta, 2, 0.0030, {
        sufijo: 'mas'
      });
      pon(mangueraP(), 0x5A6068, 3, 0.0040, {
        sufijo: 'mas'
      });
    }
    if (o.lampara) {
      var lz = o.casco ? 0.137 : 0.133;
      pon(lamparaCintaP(0.003), COL.tinta, 2, 0.0040, {
        sufijo: 'lam'
      });
      pon(lampara(lz, 1.780), 0x3A3533, 3, 0.0036, {
        sufijo: 'lam' + lz
      });
      pon([esfera([0, 1.780, lz + 0.010], 0.0135, 'cabeza', 0.002)], 0xFFFFFF, 7, 0.003, {
        sufijo: 'lam' + lz
      });
    }
    if (o.gorro) {
      pon(gorroP(), c.gorro || COL.amarillo, 12, 0.0055);
      if (!o.lejos) pon(gorroRayaP(), COL.tinta, 12, 0.005);
    }
    if (o.antiparras) {
      pon(antiparrasP(), 0x1B4A66, 13, 0.0032);
      if (!o.lejos) pon(antiparrasCintaP(), COL.tinta, 0, 0.0028);
    }
    if (o.pelo && o.gorra === false && !o.gorro && !o.casco && !o.lana && !o.capucha) pon(peloP(), o.pelo, 0, 0.0046, {
      sufijo: 'pelo'
    });
    if (o.vincha) pon(vinchaP(), c.vincha || COL.rojo, 2, 0.0042);
    if (o.linterna) {
      pon(cintaP(), COL.tinta, 2, 0.004);
      pon(linternaP(), 0x3A3533, 3, 0.0036);
      pon(focoP(), 0xFFFFFF, 7, 0.003);
    }
    if (!o.lejos && !o.mono && !o.plumas) {
      pon(relojP(), COL.tinta, 3, 0.0032);
      pon(munequeraP(), COL.amarillo, 2, 0.0042);
    }
    ROPA.forEach(function (f) {
      f(o, c, pon);
    }); // lo que agregan otros archivos (cine-mando.jsx)
    return L;
  }
  var ROPA = [];
  function piezasMochila() {
    // la mochila sin nadie (para verla en el suelo)
    return [{
      prims: mochilaP(),
      color: 0x34302F,
      tipo: 2,
      res: 0.012
    }, {
      prims: tapaP(),
      color: 0x4A4442,
      tipo: 2,
      res: 0.009
    }, {
      prims: bolsilloP(),
      color: 0x4A4442,
      tipo: 2,
      res: 0.009
    }, {
      prims: rolloP(),
      color: COL.rojo,
      tipo: 2,
      res: 0.009
    }, {
      prims: rolloTapasP(),
      color: 0xA8251C,
      tipo: 2,
      res: 0.0045
    }, {
      prims: deLosDos([toro([0.085, 1.535, -0.225], 0.0555, 0.0065, [1, 0, 0], 'rollo', 0.004), cajaR([0.048, 1.37, -0.302], [0.009, 0.045, 0.006], 0.004, 'mochila', 0.004)]),
      color: COL.amarillo,
      tipo: 2,
      res: 0.0045
    }, {
      prims: deLosDos([cono([0.08, 1.42, -0.13], [0.1, 1.33, -0.085], 0.016, 0.016, 'mochila', 0.02), cono([0.1, 1.33, -0.085], [0.12, 1.15, -0.11], 0.015, 0.009, 'mochila', 0.02)]),
      color: COL.tinta,
      tipo: 2,
      res: 0.006
    }];
  }

  // el casco de piloto sin nadie (en la mano o en una repisa); su centro esta en [0, 1.68, 0]
  function piezasCasco(c) {
    c = c || {};
    return [{
      prims: cascoP(),
      color: c.casco || COL.amarillo,
      tipo: 12,
      res: 0.0056
    }, {
      prims: cascoGomaP(),
      color: COL.tinta,
      tipo: 0,
      res: 0.0044
    }, {
      prims: cascoRayaP(),
      color: c.cascoRaya || COL.tinta,
      tipo: 12,
      res: 0.005
    }, {
      prims: cascoLadoP(),
      color: c.cascoLado || COL.rojo,
      tipo: 12,
      res: 0.005
    }, {
      prims: viseraP2(0),
      color: 0x15181F,
      tipo: 13,
      res: 0.0046
    }];
  }

  /* ---------------- todo en una sola geometria ---------------- */
  var CACHE = {};
  function modelo(o) {
    var clave = JSON.stringify(o || {});
    if (CACHE[clave]) return CACHE[clave];
    var THREE = global.THREE,
      L = piezas(o || {}),
      ms = L.map(function (q) {
        var kM = q.prims.length + '|' + q.res.toFixed(5) + '|' + (q.prims[0].caja || []).join(',') + '|' + (q.prims[q.prims.length - 1].caja || []).join(',') + '|' + q.tipo + '|' + (o.torso || '') + (q.cuerpo ? 'c' : '') + (q.res < 0.0037 && q.tipo === 1 ? o.manoL + '/' + o.manoR + '/' + (q.prims[0].caja[0] > 0) : '') + (q.sufijo || '') + (q.prims[0].h || '') + String(q.prims[0].f).length;
        return CACHE['m' + kM] || (CACHE['m' + kM] = malla(q.prims, q.res));
      });
    var nv = 0,
      nt = 0;
    ms.forEach(function (m) {
      nv += m.n;
      nt += m.tri.length;
    });
    var P = new Float32Array(nv * 3),
      N = new Float32Array(nv * 3),
      C = new Float32Array(nv * 3),
      D = new Float32Array(nv * 2),
      si = new Float32Array(nv * 4),
      sw = new Float32Array(nv * 4),
      I = new Uint32Array(nt),
      a = 0,
      b = 0;
    ms.forEach(function (m, i) {
      var col = new THREE.Color(L[i].color).convertSRGBToLinear();
      P.set(m.P, a * 3);
      N.set(m.N, a * 3);
      si.set(m.si, a * 4);
      sw.set(m.sw, a * 4);
      for (var v = 0; v < m.n; v++) {
        C[(a + v) * 3] = col.r;
        C[(a + v) * 3 + 1] = col.g;
        C[(a + v) * 3 + 2] = col.b;
        D[(a + v) * 2] = L[i].tipo;
        D[(a + v) * 2 + 1] = m.ao[v];
      }
      for (var t = 0; t < m.tri.length; t++) I[b + t] = m.tri[t] + a;
      a += m.n;
      b += m.tri.length;
    });
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(P, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    g.setAttribute('color', new THREE.BufferAttribute(C, 3));
    g.setAttribute('dato', new THREE.BufferAttribute(D, 2));
    g.setAttribute('huesos', new THREE.BufferAttribute(si, 4));
    g.setAttribute('pesos', new THREE.BufferAttribute(sw, 4));
    g.setIndex(new THREE.BufferAttribute(I, 1));
    return CACHE[clave] = {
      geo: g,
      verts: nv,
      tris: nt / 3
    };
  }

  // hasta donde llega la camiseta por delante en (x, y): para apoyar cintas y medallas
  var _fr = null,
    _fN = 33,
    _fM = 49;
  function frente(x, y) {
    if (!_fr) {
      _fr = new Float32Array(_fN * _fM);
      var ps = camisetaP();
      for (var j = 0; j < _fM; j++) for (var i = 0; i < _fN; i++) {
        var X = -0.16 + 0.32 * i / (_fN - 1),
          Y = 1.03 + 0.48 * j / (_fM - 1),
          z = 0.3,
          d = 0;
        for (var n = 0; n < 40; n++) {
          d = campo(ps, X, Y, z);
          if (d < 0.0006 || z < -0.12) break;
          z -= Math.max(0.0012, d * 0.8);
        }
        _fr[j * _fN + i] = Math.max(z, -0.12);
      }
    }
    var u = Math.min(_fN - 1.001, Math.max(0, (x + 0.16) / 0.32 * (_fN - 1))),
      v = Math.min(_fM - 1.001, Math.max(0, (y - 1.03) / 0.48 * (_fM - 1))),
      a = Math.floor(u),
      b = Math.floor(v),
      fu = u - a,
      fv = v - b,
      g = function (p, q) {
        return _fr[q * _fN + p];
      };
    return (g(a, b) * (1 - fu) + g(a + 1, b) * fu) * (1 - fv) + (g(a, b + 1) * (1 - fu) + g(a + 1, b + 1) * fu) * fv;
  }
  global.CINET = {
    HUESOS: HUESOS,
    IH: IH,
    BIND: BIND,
    REP: REP,
    L_BRAZO: L_BRAZO,
    L_ANTE: L_ANTE,
    L_MUSLO: L_MUSLO,
    L_PIERNA: L_PIERNA,
    COL: COL,
    modelo: modelo,
    malla: malla,
    piezasMochila: piezasMochila,
    piezasCasco: piezasCasco,
    campo: campo,
    frente: frente,
    marco: marco,
    identidad: identidad,
    ropa: ROPA,
    taller: {
      cas: casP,
      cap: capP,
      elip0: elip0,
      enBrazo: enBrazo,
      DB: DB,
      EJB: EJB,
      camiseta: camisetaP,
      mangas: mangasP,
      pantalon: pantalonP,
      bota: botaP,
      cabeza: cabezaP,
      bocaCap: bocaCap,
      dos: deLosDos
    },
    prim: {
      cono: cono,
      esfera: esfera,
      elip: elip,
      cajaR: cajaR,
      toro: toro,
      corte: corte,
      resta: resta,
      espejo: espejo,
      inclina: inclina
    },
    vec: {
      sub: sub,
      add: add,
      mul: mul,
      dot: dot,
      cruz: cruz,
      largo: largo,
      norma: norma,
      mez: mez
    }
  };
})(window);
