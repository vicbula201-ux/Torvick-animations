/* GENERADO por compilar.js desde cine-lugares.jsx — no editar a mano. */
/* ============================================================
   CINE-LUGARES — agrega a window.CINE los lugares verdes, de mar y de carrera: pasto, pinos, palmeras, vallas,
   publico y tribunas, red de carga, sogas, cintas pintadas en el suelo, volcan, salpicaduras y las luces de
   verano, tropico, circuito y nocturno. Va despues de cine-mundo.jsx.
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
    curva = C.curva,
    G2R = C.G2R;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    dot = ve.dot,
    cruz = ve.cruz,
    norma = ve.norma,
    largo = ve.largo,
    mez = ve.mez;

  /* ---------------- una malla armada a mano: vertices con color y tipo ---------------- */
  function Malla() {
    this.P = [];
    this.N = [];
    this.Co = [];
    this.D = [];
    this.I = [];
  }
  Malla.prototype.v = function (p, n, c, t, a) {
    this.P.push(p[0], p[1], p[2]);
    this.N.push(n[0], n[1], n[2]);
    this.Co.push(c.r, c.g, c.b);
    this.D.push(t || 0, a == null ? 1 : a);
    return this.P.length / 3 - 1;
  };
  Malla.prototype.cuad = function (a, b, c, d) {
    this.I.push(a, b, c, a, c, d);
  };
  Malla.prototype.tri = function (a, b, c) {
    this.I.push(a, b, c);
  };
  // un tablon de a hacia b: medio ancho w (en X), medio alto h (en Y)
  Malla.prototype.viga = function (a, b, w, h, col, t, arriba, ao) {
    var Z = norma(sub(b, a)),
      X = norma(cruz(arriba || [0, 1, 0], Z)),
      Y = cruz(Z, X),
      m = this,
      cara = function (n, e1, e2) {
        var q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (s) {
          return m.v(add(add(mez(a, b, 0.5), mul(n[0], n[1])), add(mul(e1[0], e1[1] * s[0]), mul(e2[0], e2[1] * s[1]))), n[1] < 0 ? mul(n[0], -1) : n[0], col, t, ao);
        });
        m.cuad(q[0], q[1], q[2], q[3]);
      },
      L = largo(sub(b, a)) / 2;
    cara([X, w], [Y, h], [Z, L]);
    cara([X, -w], [Z, L], [Y, h]);
    cara([Y, h], [Z, L], [X, w]);
    cara([Y, -h], [X, w], [Z, L]);
    cara([Z, L], [X, w], [Y, h]);
    cara([Z, -L], [Y, h], [X, w]); // todas hacia afuera: si no, el contorno las tapa de negro
  };
  // un tubo por una lista de puntos
  Malla.prototype.tubo = function (pts, r, col, t, lados, ao) {
    var n = pts.length,
      k = lados || 6,
      i,
      j,
      ant = null,
      U = null;
    for (i = 0; i < n; i++) {
      var d = norma(sub(pts[Math.min(n - 1, i + 1)], pts[Math.max(0, i - 1)]));
      U = U ? norma(sub(U, mul(d, dot(U, d)))) : norma(cruz(d, Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]));
      var V = cruz(d, U),
        fila = [];
      for (j = 0; j < k; j++) {
        var an = j / k * 6.2832,
          no = add(mul(U, Math.cos(an)), mul(V, Math.sin(an)));
        fila.push(this.v(add(pts[i], mul(no, typeof r === 'function' ? r(i / (n - 1)) : r)), no, col, t, ao));
      }
      if (ant) for (j = 0; j < k; j++) this.cuad(ant[j], ant[(j + 1) % k], fila[(j + 1) % k], fila[j]);
      ant = fila;
    }
  };
  Malla.prototype.geo = function () {
    var T = global.THREE,
      g = new T.BufferGeometry();
    g.setAttribute('position', new T.BufferAttribute(new Float32Array(this.P), 3));
    g.setAttribute('normal', new T.BufferAttribute(new Float32Array(this.N), 3));
    g.setAttribute('color', new T.BufferAttribute(new Float32Array(this.Co), 3));
    g.setAttribute('dato', new T.BufferAttribute(new Float32Array(this.D), 2));
    g.setIndex(new T.BufferAttribute(new Uint32Array(this.I), 1));
    return g;
  };
  var _col = {};
  function col(h) {
    return _col[h] || (_col[h] = new global.THREE.Color(h).convertSRGBToLinear());
  }
  function tono(h, k) {
    var c = col(h);
    return {
      r: c.r * k,
      g: c.g * k,
      b: c.b * k
    };
  }

  /* ============================================================
     LO VERDE
     ============================================================ */
  // matas de pasto: solo cerca de la camara; L: [[x, z]] o n en un rectangulo; o: { alto: [min, max], tonos }
  function matas(n, sem, x0, x1, z0, z1, alto, o) {
    o = Object.assign({
      h: [0.06, 0.15],
      tonos: [0x5E8F2E, 0x7DAA3C, 0x4B7A28, 0x93B34A],
      hojas: 6,
      ancho: 0.0045,
      abre: 0.05
    }, o || {});
    var m = new Malla();
    for (var i = 0; i < n; i++) {
      var x = lerp(x0, x1, azar(sem + i * 1.31)),
        z = lerp(z0, z1, azar(sem + i * 2.17 + 5));
      if (o.evita && o.evita(x, z)) continue;
      for (var j = 0; j < o.hojas; j++) {
        var s = sem + i * 9.7 + j * 3.3,
          an = azar(s) * 6.283,
          h = lerp(o.h[0], o.h[1], azar(s + 1)),
          cae = 0.25 + 0.75 * azar(s + 2),
          bx = x + (azar(s + 3) - 0.5) * o.abre,
          bz = z + (azar(s + 4) - 0.5) * o.abre,
          by = alto(bx, bz) - 0.006,
          dx = Math.cos(an),
          dz = Math.sin(an),
          w = o.ancho * (0.7 + 0.7 * azar(s + 5)),
          c = col(o.tonos[Math.floor(azar(s + 6) * o.tonos.length)]),
          k = 0.8 + 0.5 * azar(s + 7),
          pr = -1,
          qr = -1,
          no = norma([dx * 0.35, 1, dz * 0.35]);
        for (var q = 0; q < 4; q++) {
          var u = q / 3,
            ww = w * (1 - u * u),
            px = bx + dx * h * 0.65 * cae * u * u,
            pz = bz + dz * h * 0.65 * cae * u * u,
            py = by + h * u * (1 - 0.25 * cae * u),
            cc = {
              r: c.r * k * (0.7 + 0.6 * u),
              g: c.g * k * (0.7 + 0.5 * u),
              b: c.b * k * (0.7 + 0.3 * u)
            };
          if (q === 3) {
            var pu = m.v([px, py, pz], no, cc, 10, 0.35 + 0.65 * u);
            m.tri(pr, qr, pu);
          } else {
            var a1 = m.v([px - dz * ww, py, pz + dx * ww], no, cc, 10, 0.35 + 0.65 * u),
              b1 = m.v([px + dz * ww, py, pz - dx * ww], no, cc, 10, 0.35 + 0.65 * u);
            if (q) m.cuad(pr, qr, b1, a1);
            pr = a1;
            qr = b1;
          }
        }
      }
    }
    return m.geo();
  }
  // un pino: tronco y pisos de ramas con el borde roto. lod: 0 cerca, 1 lejos
  function pinoEn(m, p, h, s, lod) {
    var pisos = lod ? 4 : 7,
      seg = lod ? 7 : 13,
      r0 = h * (0.17 + 0.06 * azar(s)),
      v = [0x2F5B2C, 0x3A6B33, 0x274E2A, 0x457338][Math.floor(azar(s + 9) * 4)];
    m.tubo([p, add(p, [0, h * 0.3, 0])], h * 0.018, col(0x5A4030), 0, 5);
    for (var i = 0; i < pisos; i++) {
      var u = i / pisos,
        y0 = h * (0.13 + 0.8 * u),
        y1 = Math.min(h, y0 + h * (0.30 - 0.10 * u)),
        r = r0 * Math.pow(1 - u, 0.85) + 0.02 * h,
        gi = azar(s + i) * 6,
        f0 = [],
        cen = null,
        cb = tono(v, 0.62 + 0.25 * u),
        ca = tono(v, 1.15 + 0.35 * u),
        j;
      for (j = 0; j < seg * 2; j++) {
        var a = gi + j / (seg * 2) * 6.2832,
          rr = r * (j % 2 ? 0.72 : 1) * (0.85 + 0.3 * azar(s + i * 13 + j)),
          ye = y0 - (j % 2 ? 0 : 0.035 * h) * (1 - u);
        f0.push(m.v([p[0] + Math.cos(a) * rr, p[1] + ye, p[2] + Math.sin(a) * rr], norma([Math.cos(a), 0.55, Math.sin(a)]), cb, 0, 0.62));
      }
      cen = m.v([p[0], p[1] + y1, p[2]], [0, 1, 0], ca, 0, 1);
      for (j = 0; j < seg * 2; j++) m.tri(f0[j], cen, f0[(j + 1) % (seg * 2)]);
    }
  }
  function bosque(L, alto, o) {
    o = o || {};
    var m = new Malla();
    L.forEach(function (q, i) {
      pinoEn(m, [q[0], alto(q[0], q[1]) - 0.3, q[1]], q[2], (q[3] || i) * 3.7 + 1, o.lod == null ? 1 : o.lod);
    });
    return m.geo();
  }
  // palmera: tronco curvo con anillos y hojas con sus foliolos
  function palmeraEn(m, p, h, s, lod) {
    var an = azar(s) * 6.283,
      cur = (0.08 + 0.16 * azar(s + 1)) * h,
      pt = [],
      i,
      j;
    for (i = 0; i <= 10; i++) {
      var u = i / 10;
      pt.push([p[0] + Math.cos(an) * cur * u * u, p[1] + h * u, p[2] + Math.sin(an) * cur * u * u]);
    }
    m.tubo(pt, function (u) {
      return h * (0.026 - 0.011 * u) * (1 + 0.6 * Math.exp(-u * 14));
    }, col(0x9A7B58), 0, 8);
    var c = pt[10],
      nh = lod ? 11 : 16,
      nf = lod ? 9 : 18;
    for (i = 0; i < 4; i++) {
      var ac = i * 1.57 + s;
      m.tubo([add(c, [Math.cos(ac) * 0.05, -0.16, Math.sin(ac) * 0.05]), add(c, [Math.cos(ac) * 0.17, -0.3, Math.sin(ac) * 0.17])], 0.1, col(0x7A5A2E), 0, 6);
    }
    for (i = 0; i < nh; i++) {
      var a = i / nh * 6.2832 * 1.618 * 2 + s,
        L = h * (0.33 + 0.10 * azar(s + i * 3)),
        el = 0.95 - 1.15 * (i / nh) + 0.25 * azar(s + i),
        dir = [Math.cos(a), 0, Math.sin(a)],
        lad = [-Math.sin(a), 0, Math.cos(a)],
        eje = [];
      for (j = 0; j <= 9; j++) {
        u = j / 9;
        eje.push(add(c, add(mul(dir, L * u * Math.cos(el * (1 - u * 0.4)) * (1 - 0.12 * u)), [0, L * (Math.sin(el) * u - 0.85 * u * u * (0.8 + 0.4 * azar(s + i * 5))), 0])));
      }
      m.tubo(eje, function (u) {
        return 0.022 * (1 - u * 0.8) * h / 7;
      }, col(0x8FA046), 10, 4, 0.5);
      var g = col([0x4F8A32, 0x639A3A, 0x3F7A30][i % 3]);
      for (j = 1; j < nf; j++) {
        u = j / nf;
        var x = u * 9,
          i0 = Math.min(8, Math.floor(x)),
          b = mez(eje[i0], eje[i0 + 1], x - i0),
          av = norma(sub(eje[i0 + 1], eje[i0])),
          lf = L * 0.30 * Math.sin(Math.PI * Math.pow(u, 0.6) * 0.92 + 0.12);
        [-1, 1].forEach(function (z) {
          var pu = add(b, add(add(mul(lad, z * lf * 0.8), mul(av, lf * 0.55)), [0, -lf * 0.55, 0])),
            w = mul(av, lf * 0.085 + 0.012),
            n = norma(add([0, 1, 0], mul(lad, z * 0.4))),
            k = 0.75 + 0.5 * azar(s + j + i * 7),
            cc = {
              r: g.r * k,
              g: g.g * k,
              b: g.b * k
            };
          var q1 = m.v(sub(b, w), n, cc, 10, 0.55),
            q2 = m.v(add(b, w), n, cc, 10, 0.55),
            q3 = m.v(pu, n, cc, 10, 1);
          m.tri(q1, q2, q3);
        });
      }
    }
  }
  function palmeras(L, alto, o) {
    o = o || {};
    var m = new Malla();
    L.forEach(function (q, i) {
      palmeraEn(m, [q[0], alto(q[0], q[1]) - 0.1, q[1]], q[2], (q[3] || i) * 3.7 + 1, o.lod);
    });
    return m.geo();
  }
  // arbustos redondos (la orilla de la ruta, la ladera)
  function arbustos(L, alto, o) {
    o = Object.assign({
      tonos: [0x4E7F34, 0x5F8F3A, 0x3E6E32]
    }, o || {});
    var T = global.THREE;
    return C.juntar(L.map(function (q, i) {
      var g = new T.IcosahedronGeometry(1, 3),
        a = g.attributes.position,
        s = i * 7.3 + 2;
      for (var j = 0; j < a.count; j++) {
        var x = a.getX(j),
          y = a.getY(j),
          z = a.getZ(j),
          n = 0.72 + 0.6 * C.fbm(x * 2.2 + s, y * 2.2 + z * 1.9 + s, 3);
        a.setXYZ(j, x * n, Math.max(-0.25, y * n), z * n);
      }
      g.computeVertexNormals();
      return {
        geo: g,
        color: o.tonos[i % o.tonos.length],
        p: [q[0], alto(q[0], q[1]) + q[2] * 0.3, q[1]],
        s: [q[2], q[2] * 0.72, q[2]],
        r: [0, azar(s) * 360, 0],
        ao: function (x, y) {
          return clamp(0.45 + 0.6 * (y - alto(q[0], q[1])) / q[2], 0.4, 1.1);
        }
      };
    }));
  }

  /* ============================================================
     LA GENTE QUE MIRA
     ============================================================ */
  var ROPA = [0xD9362B, 0xFFC800, 0x14905F, 0x2B3550, 0xF4F1EA, 0x3F7FA8, 0xE07A2B, 0x7A3B6E, 0xF4F1EA, 0x2B2827],
    PELO = [0x2B2827, 0x5A4030, 0xC79A4A, 0xFFC800, 0xD9362B, 0xF4F1EA, 0x14905F, 0x3A3533];
  // una persona de pie en p mirando hacia rumbo (grados); lod 0: con brazos y piernas; 1: de lejos
  function personaEn(m, p, rumbo, s, lod, o) {
    o = o || {};
    var a = (rumbo + (azar(s + 2) - 0.5) * 40) * G2R,
      X = [Math.cos(a), 0, -Math.sin(a)],
      Z = [Math.sin(a), 0, Math.cos(a)],
      f = azar(s),
      e = 0.9 + 0.2 * azar(s + 1),
      q = function (x, y, z) {
        return add(p, add(add(mul(X, x * e), mul(Z, z * e)), [0, y * e, 0]));
      },
      ro = o.color || ROPA[Math.floor(azar(s + 3) * ROPA.length)],
      pe = PELO[Math.floor(azar(s + 4) * PELO.length)],
      n = lod ? 6 : 10,
      piel = col(0xF2E6DA),
      i;
    var bola = function (c, r, sx, sy, sz, color, y0) {
      var la = lod ? 5 : 8,
        lo = lod ? 7 : 12,
        ant = null;
      for (var j = 0; j <= la; j++) {
        var th = j / la * Math.PI,
          y = Math.cos(th);
        if (y0 != null && y < y0) y = y0;
        var rr = Math.sqrt(Math.max(0, 1 - y * y)),
          fila = [];
        for (var k = 0; k < lo; k++) {
          var w = k / lo * 6.2832,
            no = [Math.cos(w) * rr, y, Math.sin(w) * rr];
          fila.push(m.v(add(c, add(add(mul(X, no[0] * r * sx), mul(Z, no[2] * r * sz)), [0, no[1] * r * sy, 0])), norma(add(add(mul(X, no[0]), mul(Z, no[2])), [0, no[1], 0])), color, 11, f));
        }
        if (ant) for (k = 0; k < lo; k++) m.cuad(ant[k], fila[k], fila[(k + 1) % lo], ant[(k + 1) % lo]);
        ant = fila;
      }
    };
    if (!o.sentado) {
      [-1, 1].forEach(function (l) {
        m.tubo([q(l * 0.09, 0, 0), q(l * 0.085, 0.45, 0.01), q(l * 0.08, 0.86, 0)], function (u) {
          return (0.055 + 0.025 * u) * e;
        }, col([0x2B3550, 0x3A3533, 0x5A4634, 0x2B2827][Math.floor(azar(s + 5) * 4)]), 11, n - 1, f);
      });
    }
    bola(q(0, 1.12, 0), 0.3 * e, 0.66, 1.12, 0.46, col(ro));
    bola(q(0, 1.565, 0.005), 0.112 * e, 0.92, 1.12, 1, piel);
    bola(q(0, 1.585, -0.008), 0.121 * e, 0.94, 1.06, 1, col(pe), 0.18);
    var arriba = azar(s + 6) < (o.festeja == null ? 0.6 : o.festeja),
      br = function (l) {
        var h = q(l * 0.19, 1.33, 0),
          c,
          ma;
        if (arriba) {
          c = q(l * (0.27 + 0.08 * azar(s + l)), 1.55, 0.09);
          ma = q(l * (0.2 + 0.16 * azar(s + l * 2)), 1.88, 0.12);
        } else {
          c = q(l * 0.25, 1.09, 0.03);
          ma = q(l * 0.08, 1.15 + 0.12 * azar(s + 8), 0.26);
        }
        m.tubo([h, c], 0.046 * e, col(ro), 11, n - 1, f);
        m.tubo([c, ma], 0.036 * e, piel, 11, n - 1, f);
        if (!lod) bola(ma, 0.045 * e, 1, 1, 1, piel);
      };
    br(-1);
    br(1);
    if (o.bandera && azar(s + 11) < o.bandera) {
      var b = q(0.28, 1.86, 0.12),
        t = q(0.3, 2.75, 0.1),
        cb = col(ROPA[Math.floor(azar(s + 12) * 6)]);
      m.tubo([b, t], 0.012, col(0xD8D4CC), 11, 4, f);
      var P1 = [t, add(t, [0, -0.42, 0]), add(t, add(mul(X, 0.62), [0, -0.46, 0])), add(t, add(mul(X, 0.62), [0, -0.05, 0]))].map(function (w) {
        return m.v(w, Z, cb, 11, f);
      });
      m.cuad(P1[0], P1[1], P1[2], P1[3]);
    }
  }
  function publico(L, alto, o) {
    o = o || {};
    var m = new Malla();
    L.forEach(function (q, i) {
      personaEn(m, [q[0], alto ? alto(q[0], q[1]) : q[4] || 0, q[1]], q[2] || 0, (q[3] || i) * 5.3 + (o.sem || 0) * 91 + 1, o.lod == null ? 1 : o.lod, o);
    });
    return m.geo();
  }
  // una fila de gente a lo largo de z, mirando hacia x (lado 1: esta en +x y mira a -x)
  function fila(x, z0, z1, paso, lado, sem, filas) {
    var r = [],
      n = Math.floor((z1 - z0) / paso);
    for (var f = 0; f < (filas || 1); f++) for (var i = 0; i < n; i++) {
      var s = sem + f * 71 + i * 1.7;
      if (azar(s + 9) < 0.06) continue;
      r.push([x + lado * (f * 0.62 + 0.16 * azar(s)), z0 + (i + 0.5 * (f % 2) + 0.35 * azar(s + 1)) * paso, -90 * lado, s]);
    }
    return r;
  }
  // tribuna a lo largo de z, en x (borde de la pista) hacia afuera; o: { filas, techo, alto0, sem, color, banderas }
  function tribuna(x, z0, z1, lado, o) {
    o = Object.assign({
      filas: 9,
      prof: 0.85,
      sube: 0.46,
      alto0: 1.4,
      techo: true,
      sem: 1,
      lod: 1,
      paso: 0.62,
      color: 0x8E9096,
      muro: 0x2B3550,
      y: 0
    }, o || {});
    var m = new Malla(),
      cz = (z0 + z1) / 2,
      hz = (z1 - z0) / 2,
      i,
      j,
      gris = col(o.color),
      y0 = o.y + o.alto0;
    m.viga([x, o.y + o.alto0 / 2, z0], [x, o.y + o.alto0 / 2, z1], 0.08, o.alto0 / 2, col(o.muro), 2);
    m.viga([x, y0 + 0.42, z0], [x, y0 + 0.42, z1], 0.025, 0.025, col(0xD8D4CC), 3);
    for (i = 0; i < o.filas; i++) {
      var xi = x + lado * (0.45 + (i + 0.5) * o.prof),
        yi = y0 + i * o.sube;
      m.viga([xi, yi - 0.5, z0], [xi, yi - 0.5, z1], o.prof / 2 + 0.01, 0.5, gris, 0, null, 0.62);
      for (var z = z0 + 0.4, k = 0; z < z1 - 0.3; z += o.paso, k++) {
        var s = o.sem * 37 + i * 191 + k * 1.9;
        if (azar(s + 9) < 0.08) continue;
        personaEn(m, [xi, yi - 0.28, z + 0.2 * azar(s)], -90 * lado, s, o.lod, {
          sentado: true,
          festeja: 0.45,
          bandera: o.banderas == null ? 0.05 : o.banderas
        });
      }
    }
    if (o.techo) {
      var xf = x + lado * (0.45 + o.filas * o.prof),
        yt = y0 + o.filas * o.sube + 2.7;
      m.viga([x + lado * 1.2, yt + 0.75, z0], [x + lado * 1.2, yt + 0.75, z1], 0.06, 0.22, col(0xFFC800), 2);
      var c4 = col(0xE9E6DE),
        a1 = [x + lado * 1.0, yt + 0.7],
        a2 = [xf + 0.4 * lado, yt],
        no = norma([-lado * (a2[1] - a1[1]) * -1, Math.abs(a2[0] - a1[0]), 0]);
      [0, 0.14].forEach(function (d) {
        var q = [[a1[0], a1[1] - d, z0], [a1[0], a1[1] - d, z1], [a2[0], a2[1] - d, z1], [a2[0], a2[1] - d, z0]].map(function (p) {
          return m.v(p, d ? mul(no, -1) : no, d ? tono(0xE9E6DE, 0.5) : c4, 0, d ? 0.5 : 1);
        });
        m.cuad(q[0], q[1], q[2], q[3]);
      });
      for (j = 0; j <= Math.ceil(hz * 2 / 12); j++) {
        var zz = lerp(z0, z1, j / Math.ceil(hz * 2 / 12));
        m.viga([xf, o.y, zz], [xf, yt, zz], 0.12, 0.12, col(0x6A6C72), 3, [1, 0, 0]);
        m.viga([xf, yt - 0.4, zz], [x + lado * 1.4, yt + 0.55, zz], 0.06, 0.1, col(0x6A6C72), 3);
      }
    }
    return m.geo();
  }

  /* ============================================================
     LO QUE SE PONE EN LA CARRERA
     ============================================================ */
  // una valla de lona que sigue el terreno: ruta(s) -> [x, z]; colores alternados cada tramo metros
  function valla(alto, ruta, s0, s1, o) {
    o = Object.assign({
      h: 0.95,
      tramo: 3,
      colores: [0x2B3550, 0xFFC800],
      paso: 0.75,
      fila: 0xF4F1EA,
      y: 0.06
    }, o || {});
    var m = new Malla(),
      n = Math.ceil((s1 - s0) / o.paso),
      pa = null,
      i;
    for (i = 0; i <= n; i++) {
      var s = lerp(s0, s1, i / n),
        q = ruta(s),
        p = [q[0], alto(q[0], q[1]) + o.y, q[1]];
      if (pa) {
        var c = o.colores[Math.floor((s - o.paso / 2) / o.tramo + 1e4) % o.colores.length],
          d = norma(sub(p, pa)),
          nn = norma(cruz(d, [0, 1, 0]));
        [1, -1].forEach(function (l) {
          var w = mul(nn, 0.018 * l),
            a = [add(pa, w), add(p, w), add(add(p, w), [0, o.h, 0]), add(add(pa, w), [0, o.h, 0])].map(function (v, k) {
              return m.v(v, mul(nn, l), col(c), 2, k < 2 ? 0.7 : 1);
            });
          m.cuad(a[0], a[1], a[2], a[3]);
        });
      }
      if (i % Math.max(1, Math.round(o.tramo / o.paso)) === 0) m.tubo([add(p, [0, -0.4, 0]), add(p, [0, o.h + 0.05, 0])], 0.022, col(0xD8D4CC), 3, 6);
      pa = p;
    }
    m.tubo(Array.apply(null, Array(n + 1)).map(function (_, i) {
      var q = ruta(lerp(s0, s1, i / n));
      return [q[0], alto(q[0], q[1]) + o.y + o.h, q[1]];
    }), 0.018, col(o.fila), 3, 5);
    return m.geo();
  }
  // una banda pintada o tendida sobre el suelo: pts [[x, z], ...], ancho en metros
  function cinta(alto, pts, ancho, color, o) {
    o = Object.assign({
      y: 0.012,
      tipo: 0,
      paso: 0.4
    }, o || {});
    var m = new Malla(),
      L = [],
      i,
      j;
    for (i = 0; i < pts.length - 1; i++) {
      var n = Math.max(1, Math.ceil(Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) / o.paso));
      for (j = i ? 1 : 0; j <= n; j++) L.push([lerp(pts[i][0], pts[i + 1][0], j / n), lerp(pts[i][1], pts[i + 1][1], j / n)]);
    }
    var ca = Math.max(1, Math.ceil(ancho / o.paso)),
      ant = null;
    for (i = 0; i < L.length; i++) {
      var a = L[Math.max(0, i - 1)],
        b = L[Math.min(L.length - 1, i + 1)],
        d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
        nx = (b[1] - a[1]) / d,
        nz = -(b[0] - a[0]) / d,
        f = [];
      for (j = 0; j <= ca; j++) {
        var w = (j / ca - 0.5) * ancho,
          x = L[i][0] + nx * w,
          z = L[i][1] + nz * w,
          h = alto(x, z),
          no = norma([-(alto(x + 0.1, z) - alto(x - 0.1, z)) / 0.2, 1, -(alto(x, z + 0.1) - alto(x, z - 0.1)) / 0.2]);
        f.push(m.v([x, h + o.y, z], no, col(typeof color === 'function' ? color(L[i][0], L[i][1], j / ca) : color), o.tipo));
      }
      if (ant) for (j = 0; j < ca; j++) m.cuad(ant[j], f[j], f[j + 1], ant[j + 1]);
      ant = f;
    }
    return m.geo();
  }
  // la red de carga tendida en la ladera; se levanta un poco entre nudo y nudo
  function red(alto, x0, x1, z0, z1, o) {
    o = Object.assign({
      celda: 0.34,
      r: 0.014,
      color: 0x2A2625,
      y: 0.035,
      borde: 0.026
    }, o || {});
    var m = new Malla(),
      nx = Math.round((x1 - x0) / o.celda),
      nz = Math.round((z1 - z0) / o.celda),
      pt = function (i, j) {
        var x = lerp(x0, x1, i / nx) + 0.03 * (azar(i * 3.1 + j * 7.7) - 0.5),
          z = lerp(z0, z1, j / nz) + 0.03 * (azar(i * 5.1 + j * 2.3) - 0.5);
        return [x, alto(x, z) + o.y + 0.018 * azar(i * 1.7 + j * 4.1), z];
      },
      i,
      j,
      c = col(o.color),
      c2 = tono(o.color, 1.5);
    for (i = 0; i <= nx; i++) {
      var L = [];
      for (j = 0; j <= nz; j++) L.push(pt(i, j));
      m.tubo(L, i === 0 || i === nx ? o.borde : o.r, c, 2, 5);
    }
    for (j = 0; j <= nz; j++) {
      L = [];
      for (i = 0; i <= nx; i++) L.push(add(pt(i, j), [0, 0.012, 0]));
      m.tubo(L, j === 0 || j === nz ? o.borde : o.r, c2, 2, 5);
    }
    return m.geo();
  }
  function redPunto(alto, x0, x1, z0, z1, celda) {
    var nx = Math.round((x1 - x0) / celda),
      nz = Math.round((z1 - z0) / celda);
    return function (x, z) {
      var i = clamp(Math.round((x - x0) / (x1 - x0) * nx), 0, nx),
        j = clamp(Math.round((z - z0) / (z1 - z0) * nz), 0, nz),
        a = lerp(x0, x1, i / nx),
        b = lerp(z0, z1, j / nz);
      return [a, alto(a, b) + 0.05, b];
    };
  }
  function soga(pts, r, color, o) {
    var m = new Malla();
    m.tubo(pts, r, col(color), 2, o && o.lados || 8);
    return m.geo();
  }
  // la arcada de tela de la salida y de la meta (mas liviana que el arco inflable): marco con lona y texto
  var _port = {};
  function portal(texto, o) {
    o = Object.assign({
      w: 4.2,
      h: 3.9,
      color: 0x14110F,
      borde: 0xFFC800,
      tinta: '#FFFFFF'
    }, o || {});
    var id = texto + JSON.stringify(o);
    if (_port[id]) return _port[id];
    var T = global.THREE,
      w = o.w,
      h = o.h,
      H = 0.95;
    var g = C.juntar([{
      geo: new T.BoxGeometry(w * 2 + 0.7, H, 0.16),
      color: o.color,
      tipo: 8,
      p: [0, h + H / 2, 0]
    }, {
      geo: new T.BoxGeometry(w * 2 + 0.8, 0.07, 0.2),
      color: o.borde,
      tipo: 12,
      p: [0, h - 0.02, 0]
    }, {
      geo: new T.BoxGeometry(w * 2 + 0.8, 0.07, 0.2),
      color: o.borde,
      tipo: 12,
      p: [0, h + H + 0.02, 0]
    }, {
      geo: new T.BoxGeometry(0.42, h, 0.36),
      color: o.borde,
      tipo: 12,
      p: [-w - 0.1, h / 2, 0]
    }, {
      geo: new T.BoxGeometry(0.42, h, 0.36),
      color: o.borde,
      tipo: 12,
      p: [w + 0.1, h / 2, 0]
    }, {
      geo: new T.BoxGeometry(0.44, 0.3, 0.38),
      color: 0x14110F,
      tipo: 12,
      p: [-w - 0.1, h * 0.72, 0]
    }, {
      geo: new T.BoxGeometry(0.44, 0.3, 0.38),
      color: 0x14110F,
      tipo: 12,
      p: [w + 0.1, h * 0.72, 0]
    }]);
    var tx = C.cartel(1024, Math.round(1024 * H / (w * 2 + 0.7)), function (c, W, Hh) {
      c.fillStyle = '#14110F';
      c.fillRect(0, 0, W, Hh);
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      var px = Hh * 0.86;
      do {
        px -= 2;
        c.font = px + 'px "Archivo Black", Arial Black, Arial';
      } while (c.measureText(texto).width > W * 0.74);
      c.fillStyle = o.tinta;
      c.fillText(texto, W / 2, Hh / 2 + px * 0.05);
      var q = Hh / 4;
      for (var i = 0; i < 5; i++) for (var j = 0; j < 4; j++) {
        c.fillStyle = (i + j) % 2 ? '#fff' : '#14110F';
        c.fillRect(i * q, j * q, q, q);
        c.fillRect(W - 5 * q + i * q, j * q, q, q);
      }
    });
    return _port[id] = {
      geo: g,
      cartel: tx,
      cartelA: [-(w * 2 + 0.7) / 2, h, w * 2 + 0.7, H]
    };
  }
  // la hilera de banderines que cruza la pista
  function tiraBanderas(a, b, n, cae) {
    var m = new Malla(),
      L = [],
      i,
      cs = [0xD9362B, 0xFFC800, 0x14905F, 0xF4F1EA, 0x3F7FA8];
    for (i = 0; i <= n; i++) {
      var u = i / n,
        p = mez(a, b, u);
      p[1] -= cae * 4 * u * (1 - u);
      L.push(p);
    }
    m.tubo(L, 0.008, col(0x2A2625), 0, 4);
    for (i = 0; i < n; i++) {
      var p0 = mez(L[i], L[i + 1], 0.12),
        p1 = mez(L[i], L[i + 1], 0.88),
        nn = norma(cruz(sub(p1, p0), [0, 1, 0])),
        c = col(cs[i % 5]),
        pu = add(mez(p0, p1, 0.5), [0, -largo(sub(p1, p0)) * 1.15, 0]);
      m.tri(m.v(p0, nn, c, 10, 0.35), m.v(p1, nn, c, 10, 0.35), m.v(pu, nn, c, 10, 0.8));
    }
    return m.geo();
  }
  // un volcan a lo lejos (anillo de monte con crater); se pone con p y escala
  function volcan(o) {
    o = Object.assign({
      r: 1,
      h: 0.42,
      sem: 3,
      tonos: [0x4E5F4A, 0x7A6A5C, 0x5C4A44]
    }, o || {});
    var T = global.THREE,
      m = new Malla(),
      nu = 120,
      nv = 40,
      i,
      j,
      ids = [],
      alt = function (r, a) {
        var c = 0.085,
          h = r < c ? lerp(0.86, 1, r / c) : Math.pow(1 - clamp((r - c) / (1 - c), 0, 1), 1.55);
        return o.h * h * (1 + 0.10 * (C.fbm(Math.cos(a) * 4 + o.sem, Math.sin(a) * 4 + r * 3, 4) - 0.5)) + o.h * 0.05 * (C.fbm(a * 9, r * 2 + o.sem, 3) - 0.5) * suave(1, 0.6, r);
      },
      P = function (i, j) {
        var a = i / nu * 6.2832,
          r = Math.pow(j / nv, 1.2);
        return [Math.cos(a) * r * o.r, alt(r, a), Math.sin(a) * r * o.r];
      };
    for (j = 0; j <= nv; j++) for (i = 0; i <= nu; i++) {
      var p = P(i, j),
        a = P(i + 0.5, j),
        b = P(i - 0.5, j),
        c1 = P(i, Math.min(nv, j + 0.5)),
        d = P(i, Math.max(0.2, j - 0.5)),
        n = norma(cruz(sub(b, a), sub(c1, d)));
      if (n[1] < 0) n = mul(n, -1);
      var u = p[1] / o.h,
        k = suave(0.25, 0.75, u + 0.2 * (C.fbm(i * 0.2, j * 0.3, 3) - 0.5)),
        x = col(o.tonos[0]),
        y = col(o.tonos[1]),
        z = col(o.tonos[2]),
        e = suave(0.9, 0.97, u);
      ids.push(m.v(p, n, {
        r: lerp(lerp(x.r, y.r, k), z.r, e),
        g: lerp(lerp(x.g, y.g, k), z.g, e),
        b: lerp(lerp(x.b, y.b, k), z.b, e)
      }, 0, 1));
    }
    for (j = 0; j < nv; j++) for (i = 0; i < nu; i++) {
      var q = j * (nu + 1) + i;
      m.cuad(ids[q], ids[q + nu + 1], ids[q + nu + 2], ids[q + 1]);
    }
    // coladas de lava: [angulo en grados, hasta que radio, medio ancho]; brillan solas
    (o.lava || []).forEach(function (L, k) {
      var ant = null,
        n = 60,
        C1 = col(0xFFB03A),
        C2 = col(0xE0300A);
      for (j = 0; j <= n; j++) {
        var f = j / n,
          r = lerp(0.075, L[1], f),
          a = L[0] / 57.2958 + 0.20 * (C.fbm(r * 9 + k * 7, k * 3.1, 3) - 0.5) + 0.03 * Math.sin(r * 40 + k),
          w = L[2] * (0.45 + 0.9 * C.fbm(r * 26, k * 5, 2)) * suave(1.02, 0.7, f) / Math.max(0.12, r),
          pt = function (d) {
            var q = a + d;
            return [Math.cos(q) * r * o.r, alt(r, q) + 0.0035, Math.sin(q) * r * o.r];
          },
          c = {
            r: lerp(C1.r, C2.r, f),
            g: lerp(C1.g, C2.g, f),
            b: lerp(C1.b, C2.b, f)
          },
          up = [0, 1, 0],
          x = [m.v(pt(-w), up, c, 7, 1), m.v(pt(w), up, c, 7, 1)];
        if (ant) {
          m.cuad(ant[0], ant[1], x[1], x[0]);
          m.cuad(ant[0], x[0], x[1], ant[1]);
        }
        ant = x;
      }
    });
    return m.geo();
  }

  /* ---------------- lo que salta: pasto, agua, humo de goma ---------------- */
  var VERDE = [0.20, 0.34, 0.09];
  function briznas(emit, p, te, o) {
    if (te < 0 || te > 1.3) return;
    o = Object.assign({
      n: 26,
      v: 2.2,
      sem: 1,
      dir: [0, 0, 0],
      tierra: 0.35
    }, o || {});
    for (var i = 0; i < o.n; i++) {
      var s = o.sem * 31 + i * 3.1,
        an = azar(s) * 6.283,
        v = o.v * (0.4 + 0.8 * azar(s + 1)),
        el = 0.5 + 0.8 * azar(s + 2),
        x = p[0] + (Math.cos(an) * Math.cos(el) * v + o.dir[0] * v) * te,
        z = p[2] + (Math.sin(an) * Math.cos(el) * v + o.dir[2] * v) * te,
        y = p[1] + 0.02 + Math.sin(el) * v * (1 + o.dir[1]) * te - 4.9 * te * te * 0.8,
        ti = azar(s + 3) < o.tierra;
      if (y < p[1] - 0.4) continue;
      if (ti) emit(x, y, z, 0.004 + 0.007 * azar(s + 4), 0, 1, 1, 0, 0.16, 0.10, 0.05, 1);else emit(x, y, z, 0.012 + 0.012 * azar(s + 4), te * (4 + 9 * azar(s + 5)) + i, 0.2, 2, 0, VERDE[0] * (0.7 + 0.7 * azar(s + 6)), VERDE[1] * (0.7 + 0.7 * azar(s + 6)), VERDE[2], 1);
    }
  }
  function briznasPisadas(emit, A, t, o) {
    C.pisadas(A, t - 1, t).forEach(function (q) {
      var a = q.rumbo * G2R;
      briznas(emit, [q.p[0] - Math.sin(a) * 0.05, q.p[1], q.p[2] - Math.cos(a) * 0.05], t - q.t1 + 0.03, Object.assign({
        sem: q.k + 3,
        dir: [-Math.sin(a) * 0.7, 0.15, -Math.cos(a) * 0.7]
      }, o || {}));
    });
  }
  var AG = [0.82, 0.92, 0.95];
  // agua que salta: gotas y una bruma corta
  function salpica(emit, p, te, o) {
    if (te < 0) return;
    o = Object.assign({
      n: 60,
      v: 2.4,
      sem: 1,
      dir: [0, 0, 0],
      abre: 1,
      bruma: 6,
      tam: 1,
      vida: 0.8
    }, o || {});
    var i, s, an;
    for (i = 0; i < o.n; i++) {
      s = o.sem * 57 + i * 2.7;
      an = azar(s) * 6.283;
      var v = o.v * (0.25 + 0.9 * Math.pow(azar(s + 1), 1.3)),
        el = 0.45 + 0.95 * azar(s + 2),
        y = Math.sin(el) * v * (1 + o.dir[1]) * te - 4.9 * te * te;
      if (y < -0.05) continue;
      emit(p[0] + (Math.cos(an) * Math.cos(el) * o.abre + o.dir[0]) * v * te, p[1] + y, p[2] + (Math.sin(an) * Math.cos(el) * o.abre + o.dir[2]) * v * te, (0.0035 + 0.011 * azar(s + 3) * azar(s + 4)) * o.tam, 0, 1, 1, 0, AG[0], AG[1], AG[2], 0.95);
    }
    for (i = 0; i < o.bruma; i++) {
      s = o.sem * 93 + i * 5.1;
      var u = te / (o.vida * (0.6 + 0.7 * azar(s)));
      if (u >= 1) continue;
      an = azar(s + 1) * 6.283;
      v = o.v * (0.2 + 0.3 * azar(s + 2));
      emit(p[0] + (Math.cos(an) * o.abre * v + o.dir[0] * v * 1.5) * te, p[1] + 0.04 + 0.6 * v * te - 1.6 * te * te, p[2] + (Math.sin(an) * o.abre * v + o.dir[2] * v * 1.5) * te, (0.05 + 0.22 * Math.sqrt(u)) * o.tam, an, 1, 0, azar(s) * 9, AG[0], AG[1], AG[2], 0.42 * Math.pow(1 - u, 1.4));
    }
  }
  function humo(emit, p, te, o) {
    if (te < 0) return;
    o = Object.assign({
      n: 14,
      v: 1.4,
      sem: 1,
      dir: [0, 0, 0],
      tam: 1,
      vida: 1.4,
      alfa: 0.4,
      tono: [0.80, 0.80, 0.82]
    }, o || {});
    for (var i = 0; i < o.n; i++) {
      var s = o.sem * 41 + i * 3.7,
        u = te / (o.vida * (0.6 + 0.7 * azar(s)));
      if (u >= 1) continue;
      var an = azar(s + 1) * 6.283,
        v = o.v * (0.3 + 0.7 * azar(s + 2)),
        fr = (1 - Math.exp(-te * 2.6)) / 2.6;
      emit(p[0] + (Math.cos(an) * v + o.dir[0] * v * 2) * fr, p[1] + 0.08 + (0.5 + 0.7 * azar(s + 3)) * v * fr, p[2] + (Math.sin(an) * v + o.dir[2] * v * 2) * fr, (0.10 + 0.75 * Math.pow(u, 0.6)) * o.tam, an, 1, 0, azar(s) * 9, o.tono[0], o.tono[1], o.tono[2], o.alfa * Math.pow(1 - u, 1.5) * suave(0, 0.06, u));
    }
  }

  /* ============================================================
     LUCES
     ============================================================ */
  Object.assign(C.LUZ, {
    verano: {
      sol: [-0.55, 0.55, 0.36],
      solC: 0xFFEBC8,
      solK: 1.78,
      amb: 0x8DB9F2,
      ambK: 0.56,
      hor: 0xD6E3E6,
      horK: 0.46,
      reb: 0x9DB36A,
      rebK: 0.38,
      niebla: 0xC9DEEA,
      nieblaSol: 0xFFF1D2,
      dens: 0.0016,
      blando: 0.014,
      cielo: {
        alto: 0x2F7BD0,
        medio: 0x86BCE6,
        bajo: 0xDCEBF0,
        halo: 0xFFF0CC,
        haloK: 0.9,
        nubes: 0.85,
        nube: 0xFFFFFF,
        tam: 1.4
      }
    },
    tropico: {
      sol: [-0.6, 0.45, 0.45],
      solC: 0xFFE4B8,
      solK: 1.85,
      amb: 0x86BFF0,
      ambK: 0.55,
      hor: 0xE2E6DC,
      horK: 0.48,
      reb: 0xB9AE86,
      rebK: 0.4,
      niebla: 0xCFE2E6,
      nieblaSol: 0xFFECC4,
      dens: 0.0017,
      blando: 0.014,
      cielo: {
        alto: 0x2C86CC,
        medio: 0x8AC8E2,
        bajo: 0xE8EEE0,
        halo: 0xFFE9BC,
        haloK: 1,
        nubes: 0.7,
        nube: 0xFFFDF6,
        tam: 1.5
      }
    },
    circuito: {
      sol: [-0.6, 0.42, -0.5],
      solC: 0xFFE0B4,
      solK: 1.95,
      amb: 0x93B4E6,
      ambK: 0.52,
      hor: 0xE4D8CC,
      horK: 0.46,
      reb: 0xA8A098,
      rebK: 0.4,
      niebla: 0xDCD8D2,
      nieblaSol: 0xFFE8C0,
      dens: 0.0021,
      blando: 0.016,
      cielo: {
        alto: 0x3D7EC4,
        medio: 0x9FC4E0,
        bajo: 0xF0E2CC,
        halo: 0xFFE2B0,
        haloK: 1,
        nubes: 0.7,
        nube: 0xFFF7EA,
        tam: 1.6
      }
    },
    nocturno: {
      sol: [0.3, 0.8, -0.35],
      solC: 0xE8F0FF,
      solK: 1.15,
      amb: 0x41557F,
      ambK: 0.42,
      hor: 0x54607F,
      horK: 0.36,
      reb: 0x5A5A60,
      rebK: 0.34,
      niebla: 0x20283C,
      nieblaSol: 0x4A5878,
      nieblaSolK: 1,
      dens: 0.0042,
      blando: 0.03,
      cielo: {
        alto: 0x070A16,
        medio: 0x101830,
        bajo: 0x2C3654,
        halo: 0x5B78B8,
        haloK: 0.2,
        nubes: 0.15,
        nube: 0x2A3860,
        tam: 1.2,
        disco: 0xF4F1E6,
        discoK: 0,
        estrellas: 0.5
      }
    }
  });
  C.LUZ.tarde = {
    sol: [-0.72, 0.30, -0.5],
    solC: 0xFFCB8C,
    solK: 2.15,
    amb: 0xB2B6D2,
    ambK: 0.50,
    hor: 0xF0C9A2,
    horK: 0.50,
    reb: 0xA59A5C,
    rebK: 0.4,
    niebla: 0xF0CDA6,
    nieblaSol: 0xFFDCA0,
    dens: 0.0019,
    blando: 0.02,
    cielo: {
      alto: 0x4479C0,
      medio: 0xBFC0CC,
      bajo: 0xFFD6A2,
      halo: 0xFFCB8A,
      haloK: 1.1,
      nubes: 0.85,
      nube: 0xFFE2C2,
      tam: 2.2,
      disco: 0xFFE8B8,
      discoK: 10
    }
  };
  Object.assign(C, {
    Malla: Malla,
    colorL: col,
    matas: matas,
    bosque: bosque,
    palmeras: palmeras,
    arbustos: arbustos,
    personaEn: personaEn,
    publico: publico,
    fila: fila,
    tribuna: tribuna,
    valla: valla,
    cinta: cinta,
    red: red,
    redPunto: redPunto,
    soga: soga,
    portal: portal,
    tiraBanderas: tiraBanderas,
    volcan: volcan,
    briznas: briznas,
    briznasPisadas: briznasPisadas,
    salpica: salpica,
    humo: humo
  });
})(window);
