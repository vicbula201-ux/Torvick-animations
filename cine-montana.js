/* GENERADO por compilar.js desde cine-montana.jsx — no editar a mano. */
/* ============================================================
   CINE-MONTANA — agrega a window.CINE la montaña de los Andes y la del Himalaya: arboles de hoja ancha, matas de platano,
   cafetales, frailejones, casas de pueblo, la chiva, señales de ruta, la bandera de Colombia, el mar de nubes, la lluvia,
   el computador de la bici, el perfil de la subida en relieve; y para la nieve: seracs, carpas, escaleras de aluminio,
   banderas de oracion, cuerdas fijas y copos. Va despues de cine-lugares.jsx y cine-maquinas.jsx.
   Lo usan alto-de-letras.jsx y everest.jsx.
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
    G2R = C.G2R,
    col = C.colorL;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    dot = ve.dot,
    cruz = ve.cruz,
    norma = ve.norma,
    largo = ve.largo,
    mez = ve.mez;
  function tono(h, k) {
    var c = col(h);
    return {
      r: c.r * k,
      g: c.g * k,
      b: c.b * k
    };
  }
  function mx(a, b, k) {
    return {
      r: lerp(a.r, b.r, k),
      g: lerp(a.g, b.g, k),
      b: lerp(a.b, b.b, k)
    };
  }
  // una bola deformada (copas, nubes, nieve): color(n, y) o fijo
  var _ico = {};
  function ico(d) {
    if (_ico[d]) return _ico[d];
    var g = new global.THREE.IcosahedronGeometry(1, d),
      a = g.attributes.position,
      V = [],
      I = [],
      ids = {};
    for (var i = 0; i < a.count; i++) {
      var p = [a.getX(i), a.getY(i), a.getZ(i)],
        k = p.map(function (x) {
          return Math.round(x * 5e3);
        }).join();
      if (ids[k] == null) {
        ids[k] = V.length;
        V.push(p);
      }
      I.push(ids[k]);
    }
    return _ico[d] = {
      V: V,
      I: I
    };
  }
  function bulto(m, c, r, s, color, tipo, o) {
    o = Object.assign({
      d: 2,
      ru: 0.5,
      esc: 1.7,
      ey: 0.85,
      mece: 0.6
    }, o || {});
    var g = ico(o.d),
      q = g.V.map(function (p) {
        var n = 1 - o.ru * 0.5 + o.ru * C.fbm(p[0] * o.esc + s, p[1] * o.esc + p[2] * o.esc * 0.8 + s * 1.7, 3);
        return [p[0] * n * r, p[1] * n * r * o.ey, p[2] * n * r];
      });
    var N = g.V.map(function () {
        return [0, 0, 0];
      }),
      i;
    for (i = 0; i < g.I.length; i += 3) {
      var a = g.I[i],
        b = g.I[i + 1],
        e = g.I[i + 2],
        n = cruz(sub(q[b], q[a]), sub(q[e], q[a]));
      [a, b, e].forEach(function (k) {
        N[k] = add(N[k], n);
      });
    }
    var base = m.P.length / 3;
    g.V.forEach(function (p, i) {
      var n = norma(N[i]),
        k = typeof color === 'function' ? color(n, q[i]) : {
          r: color.r,
          g: color.g,
          b: color.b
        },
        os = 0.62 + 0.38 * suave(-0.9, 0.5, n[1]) + 0.18 * (C.fbm(p[0] * 5 + s, p[1] * 5 + p[2] * 4, 2) - 0.5);
      m.v(add(c, q[i]), n, {
        r: k.r * os,
        g: k.g * os,
        b: k.b * os
      }, tipo == null ? 0 : tipo, tipo === 10 ? 0.35 + o.mece * suave(-1, 1, p[1]) : clamp(0.55 + 0.45 * n[1], 0.4, 1));
    });
    for (i = 0; i < g.I.length; i += 3) m.tri(base + g.I[i], base + g.I[i + 1], base + g.I[i + 2]);
  }

  /* ============================================================
     LO QUE CRECE EN LOS ANDES
     ============================================================ */
  // arboles de hoja ancha: tronco con ramas y una copa de varios bultos. L: [[x, z, alto, semilla]]; o: { tonos, d (detalle), musgo }
  function arboles(L, alto, o) {
    o = Object.assign({
      tonos: [0x3F7A34, 0x55903A, 0x2F6630, 0x6A9C40],
      d: 2,
      copa: 7,
      tronco: 0x6B5643
    }, o || {});
    var m = new C.Malla();
    L.forEach(function (q, i) {
      var s = (q[3] == null ? i : q[3]) * 3.7 + 1,
        h = q[2],
        p = [q[0], alto(q[0], q[1]) - 0.25, q[1]],
        in1 = (azar(s) - 0.5) * 0.18 * h,
        in2 = (azar(s + 1) - 0.5) * 0.18 * h,
        ch = h * (0.44 + 0.10 * azar(s + 2)),
        c0 = add(p, [in1, ch, in2]),
        t = col(o.tronco),
        v = col(o.tonos[Math.floor(azar(s + 9) * o.tonos.length)]);
      m.tubo([p, add(p, [in1 * 0.35, ch * 0.5, in2 * 0.25]), c0], function (u) {
        return h * (0.030 - 0.012 * u) * (1 + 0.9 * Math.exp(-u * 9));
      }, t, 0, 7);
      for (var j = 0; j < o.copa; j++) {
        var a = j * 2.4 + s,
          r = j ? h * (0.13 + 0.10 * azar(s + j)) : 0,
          y = h * (j ? 0.66 + 0.22 * azar(s + j * 3) : 0.84),
          b = add(p, [in1 + Math.cos(a) * r * 1.35, y, in2 + Math.sin(a) * r * 1.35]);
        if (j && j < 5) m.tubo([mez(p, c0, 0.8), mez(c0, b, 0.5), b], function (u) {
          return h * 0.011 * (1 - 0.6 * u);
        }, t, 0, 5);
        var kk = 0.8 + 0.45 * azar(s + j * 7);
        bulto(m, b, h * (0.15 + 0.07 * azar(s + j * 5)), s + j * 2.3, {
          r: v.r * kk,
          g: v.g * kk,
          b: v.b * kk
        }, 10, {
          d: o.d,
          ru: 0.9,
          esc: 2.3,
          ey: 0.78,
          mece: 0.35
        });
      }
    });
    return m.geo();
  }
  // un nudo de hojas: una mata frondosa hecha de hojas sueltas alrededor de un centro oscuro. n: cuantas; ho: el largo de cada una
  function follaje(m, c, r, n, tono, s, o) {
    o = Object.assign({
      ey: 1,
      ho: 0.62,
      an: 0.34,
      cae: 0.12,
      nuc: 0.62
    }, o || {});
    if (o.nuc) bulto(m, c, r * o.nuc, s, {
      r: tono.r * 0.42,
      g: tono.g * 0.46,
      b: tono.b * 0.42
    }, 10, {
      d: 1,
      ru: 0.4,
      ey: o.ey,
      mece: 0.2
    });
    for (var i = 0; i < n; i++) {
      var y = 1 - 1.72 * (i + 0.5) / n,
        a = i * 2.39996 + s,
        q = Math.sqrt(Math.max(0, 1 - y * y)),
        d = [Math.cos(a) * q, y, Math.sin(a) * q],
        k = 0.85 + 0.35 * azar(s + i * 3),
        b = add(c, [d[0] * r * 0.48 * k, d[1] * r * 0.48 * k * o.ey, d[2] * r * 0.48 * k]),
        L = r * o.ho * (0.8 + 0.5 * azar(s + i)),
        dir = norma(add(d, [0.3 * (azar(s + i * 5) - 0.5), 0.10, 0.3 * (azar(s + i * 7) - 0.5)])),
        l = norma(cruz(dir, [0.01, 1, 0.02])),
        w = L * o.an,
        up = norma(add(mul(d, 0.75), [0, 0.55, 0])),
        luz = (0.72 + 0.5 * azar(s + i * 11)) * (0.80 + 0.28 * (y * 0.5 + 0.5)),
        t0 = {
          r: tono.r * luz * 0.7,
          g: tono.g * luz * 0.7,
          b: tono.b * luz * 0.7
        },
        t1 = {
          r: tono.r * luz * 1.25,
          g: tono.g * luz * 1.2,
          b: tono.b * luz * 1.05
        };
      var p0 = m.v(b, up, t0, 10, 0.5),
        pm = add(add(b, mul(dir, L * 0.5)), [0, -o.cae * L * 0.3, 0]),
        p1 = m.v(add(pm, add(mul(l, w), [0, -0.12 * L, 0])), norma(add(up, mul(l, 0.35))), t1, 10, 0.8),
        p2 = m.v(add(pm, add(mul(l, -w), [0, -0.12 * L, 0])), norma(add(up, mul(l, -0.35))), t1, 10, 0.8),
        p3 = m.v(add(add(b, mul(dir, L)), [0, -o.cae * L, 0]), up, t1, 10, 1),
        pc = m.v(pm, up, t1, 10, 0.8);
      m.tri(p0, p1, pc);
      m.tri(p0, pc, p2);
      m.tri(p1, p3, pc);
      m.tri(pc, p3, p2);
    }
  }
  // matorrales de hojas. L: [[x, z, radio, semilla]]
  function matorral(L, alto, o) {
    o = Object.assign({
      tonos: [0x4E8A34, 0x6AA040, 0x3F7A38],
      n: 44
    }, o || {});
    var m = new C.Malla();
    L.forEach(function (q, i) {
      var s = (q[3] == null ? i : q[3]) * 3.1 + 2,
        r = q[2];
      follaje(m, [q[0], alto(q[0], q[1]) + r * 0.52, q[1]], r, o.n, col(o.tonos[Math.floor(azar(s) * o.tonos.length)]), s, {
        ey: 0.8,
        ho: o.ho || 0.62,
        an: o.an || 0.34
      });
    });
    return m.geo();
  }
  // cafetos cargados: la mata oscura y brillante con sus granos rojos. L: [[x, z, semilla, granos]]
  function cafetos(L, alto) {
    var m = new C.Malla();
    L.forEach(function (q, i) {
      var s = (q[2] == null ? i : q[2]) * 2.31 + 4,
        r = 0.54 + 0.14 * azar(s + 2),
        y = alto(q[0], q[1]),
        c = [q[0], y + r * 1.0, q[1]];
      follaje(m, c, r, q[3] ? 70 : 40, col([0x2F7A34, 0x3E8E3A, 0x286C30][i % 3]), s, {
        ey: 1.22,
        ho: 0.60,
        an: 0.36,
        cae: 0.25,
        nuc: 0.66
      });
      if (q[3]) for (var j = 0; j < 9; j++) {
        var a = azar(s + j) * 6.283,
          b = azar(s + j * 3) * 1.5 - 0.5,
          g = add(c, [Math.cos(a) * Math.cos(b) * r * 0.92, Math.sin(b) * r * 1.05, Math.sin(a) * Math.cos(b) * r * 0.92]);
        for (var k = 0; k < 3; k++) bulto(m, add(g, [0.030 * Math.cos(k * 2.1), 0.026 * (k - 1), 0.030 * Math.sin(k * 2.1)]), 0.021, k, col((j + k) % 5 ? 0xD9362B : 0xE8A02A), 1, {
          d: 1,
          ru: 0
        });
      }
    });
    return m.geo();
  }
  // helechos: un abanico de frondas arqueadas con sus pinas. L: [[x, z, largo, semilla]]
  function helechos(L, alto, o) {
    o = Object.assign({
      frondas: 9,
      tonos: [0x5E9A3A, 0x76AE46, 0x4A8836]
    }, o || {});
    var m = new C.Malla();
    L.forEach(function (q, i) {
      var s = (q[3] == null ? i : q[3]) * 2.7 + 5,
        h = q[2],
        p = [q[0], alto(q[0], q[1]) + (q[4] || 0), q[1]],
        t = col(o.tonos[Math.floor(azar(s) * o.tonos.length)]);
      if (q[4]) m.tubo([add(p, [0, -q[4] - 0.2, 0]), add(p, [0.03, -q[4] * 0.5, 0]), p], function (u) {
        return 0.07 + 0.03 * (1 - u);
      }, col(0x5A4632), 0, 7);
      for (var j = 0; j < o.frondas; j++) {
        var a = j / o.frondas * 6.283 + s,
          d = [Math.cos(a), 0, Math.sin(a)],
          l = [-d[2], 0, d[0]],
          L1 = h * (0.8 + 0.4 * azar(s + j)),
          k0 = 0.8 + 0.4 * azar(s + j * 3),
          P = function (u) {
            return add(p, add(mul(d, L1 * u * 0.92), [0, L1 * (0.95 * u - 0.98 * u * u), 0]));
          },
          N = 11;
        for (var k = 1; k <= N; k++) {
          var u = k / N,
            e = P(u),
            e0 = P(u - 0.75 / N),
            w = L1 * 0.20 * Math.sin(Math.PI * Math.pow(1 - u * 0.96, 0.8)) + 0.006,
            up = norma([d[0] * 0.3, 1, d[2] * 0.3]),
            kk = k0 * (0.75 + 0.45 * u),
            cc = {
              r: t.r * kk,
              g: t.g * kk,
              b: t.b * kk
            };
          [-1, 1].forEach(function (z) {
            var tip = add(add(e, mul(l, z * w)), add(mul(d, L1 * 0.05), [0, -w * 0.35, 0]));
            m.tri(m.v(e0, up, cc, 10, 0.4 + 0.4 * u), m.v(e, up, cc, 10, 0.4 + 0.4 * u), m.v(tip, norma(add(up, mul(l, z * 0.4))), {
              r: cc.r * 1.2,
              g: cc.g * 1.2,
              b: cc.b
            }, 10, 0.6 + 0.4 * u));
          });
        }
      }
    });
    return m.geo();
  }
  // matas de platano: el tallo de vainas y las hojas grandes que caen. L: [[x, z, alto, semilla]]
  function platanos(L, alto, o) {
    o = Object.assign({
      hojas: 9,
      racimo: 0.4
    }, o || {});
    var m = new C.Malla();
    L.forEach(function (q, i) {
      var s = (q[3] == null ? i : q[3]) * 4.1 + 2,
        h = q[2],
        p = [q[0], alto(q[0], q[1]) - 0.1, q[1]],
        c = add(p, [(azar(s) - 0.5) * 0.25 * h, h * 0.52, (azar(s + 1) - 0.5) * 0.25 * h]),
        nh = o.hojas,
        j,
        k;
      m.tubo([p, mez(p, c, 0.5), c], function (u) {
        return h * (0.050 - 0.020 * u);
      }, col(0x9AA84E), 0, 8);
      for (j = 0; j < nh; j++) {
        var a = j * 2.4 + s,
          L1 = h * (0.50 + 0.18 * azar(s + j)),
          el = 1.25 - 0.85 * (j / nh),
          d = [Math.cos(a), 0, Math.sin(a)],
          lad = [-d[2], 0, d[0]],
          g = col([0x5FA033, 0x74B33C, 0x4A8A2E][(i + j) % 3]),
          ant = null,
          n = 10;
        for (k = 0; k <= n; k++) {
          var u = k / n,
            e = add(c, add(mul(d, L1 * u * Math.cos(el * (1 - 0.45 * u))), [0, L1 * (Math.sin(el) * u - 0.75 * u * u * (0.7 + 0.5 * azar(s + j * 3))), 0])),
            w = u < 0.14 ? 0.012 * h : h * 0.085 * Math.sin(Math.PI * Math.pow(clamp((u - 0.12) / 0.88, 0, 1), 0.62) * 0.96 + 0.06),
            cae = w * 0.55,
            kc = 0.82 + 0.35 * u,
            no = norma([0, 1, 0]),
            cc = {
              r: g.r * kc,
              g: g.g * kc,
              b: g.b * kc
            },
            cl = {
              r: g.r * kc * 1.35,
              g: g.g * kc * 1.28,
              b: g.b * kc * 1.1
            },
            f = [m.v(add(e, add(mul(lad, w * (1 - 0.12 * (k % 2))), [0, -cae, 0])), norma(add(no, mul(lad, 0.5))), cc, 10, 0.4 + 0.6 * u), m.v(e, no, cl, 10, 0.4 + 0.5 * u), m.v(add(e, add(mul(lad, -w * (1 - 0.12 * ((k + 1) % 2))), [0, -cae, 0])), norma(add(no, mul(lad, -0.5))), cc, 10, 0.4 + 0.6 * u)];
          if (ant) {
            m.cuad(ant[0], ant[1], f[1], f[0]);
            m.cuad(ant[1], ant[2], f[2], f[1]);
          }
          ant = f;
        }
      }
      if (azar(s + 77) < o.racimo) {
        var ra = azar(s + 5) * 6.28,
          r0 = add(c, [Math.cos(ra) * 0.16 * h / 3, -0.05 * h, Math.sin(ra) * 0.16 * h / 3]);
        m.tubo([c, add(r0, [0, 0.08, 0]), add(r0, [0, -0.24 * h, 0])], 0.022, col(0x8A9A40), 0, 5);
        for (j = 0; j < 5; j++) for (k = 0; k < 7; k++) {
          var b = k / 7 * 6.283 + j,
            y = -0.03 - j * 0.042 * h,
            rr = 0.036 * h;
          m.tubo([add(r0, [Math.cos(b) * rr * 0.5, y, Math.sin(b) * rr * 0.5]), add(r0, [Math.cos(b) * rr * 1.6, y + 0.02 * h, Math.sin(b) * rr * 1.6]), add(r0, [Math.cos(b) * rr * 1.7, y + 0.055 * h, Math.sin(b) * rr * 1.7])], 0.013 * h / 3 * 1.6, col(j < 2 ? 0xC9C04A : 0x86A83C), 0, 5);
        }
      }
    });
    return m.geo();
  }
  // un cafetal: arbustos en hileras con sus granos rojos
  function cafetal(x0, x1, z0, z1, alto, o) {
    o = Object.assign({
      paso: 1.5,
      entre: 1.15,
      sem: 1
    }, o || {});
    var m = new C.Malla(),
      i = 0;
    for (var x = x0; x < x1; x += o.paso) for (var z = z0; z < z1; z += o.entre) {
      var s = o.sem + i++ * 2.31,
        px = x + (azar(s) - 0.5) * 0.35,
        pz = z + (azar(s + 1) - 0.5) * 0.35,
        y = alto(px, pz),
        r = 0.46 + 0.16 * azar(s + 2),
        v = col([0x2F6E2E, 0x3E8034, 0x28602C][i % 3]);
      bulto(m, [px, y + r * 0.95, pz], r, s, v, 10, {
        d: o.d == null ? 2 : o.d,
        ru: 1.0,
        esc: 2.9,
        ey: 1.25,
        mece: 0.25
      });
      if (o.granos !== false) for (var j = 0; j < 9; j++) {
        var a = azar(s + j) * 6.283,
          b = azar(s + j * 3) * 1.6 - 0.5,
          c = add([px, y + r * 0.95, pz], [Math.cos(a) * Math.cos(b) * r * 0.98, Math.sin(b) * r * 1.2, Math.sin(a) * Math.cos(b) * r * 0.98]);
        m.viga(add(c, [0, -0.022, 0]), add(c, [0, 0.022, 0]), 0.022, 0.022, col(j % 4 ? 0xD9362B : 0xE8A02A), 0, [1, 0, 0]);
      }
    }
    return m.geo();
  }
  // los frailejones del paramo: el tronco con su falda de hojas secas, la roseta plateada y las varas con flor. L: [[x, z, alto, semilla]]
  function frailejones(L, alto, o) {
    o = Object.assign({
      hojas: 46,
      varas: 4
    }, o || {});
    var m = new C.Malla();
    L.forEach(function (q, i) {
      var s = (q[3] == null ? i : q[3]) * 5.3 + 3,
        h = q[2],
        p = [q[0], alto(q[0], q[1]) - 0.08, q[1]],
        in1 = (azar(s) - 0.5) * 0.22 * h,
        c = add(p, [in1, h, (azar(s + 1) - 0.5) * 0.22 * h]),
        r = 0.085 + 0.035 * azar(s + 2) + 0.014 * h,
        j,
        k,
        a;
      m.tubo([p, mez(p, c, 0.5), c], function (u) {
        return r * (0.85 + 0.25 * Math.sin(u * Math.PI) + 0.10 * Math.sin(u * 40));
      }, col(0x7A6650), 0, 10, 0.8);
      // la falda: hojas secas pegadas al tronco, en pisos
      for (j = 0; j < Math.round(5 + h * 7); j++) for (k = 0; k < 11; k++) {
        a = k / 11 * 6.283 + j * 0.9;
        var y = h * (1 - (j + azar(s + j * 11 + k)) / (5 + h * 7)),
          b0 = mez(p, c, clamp(y / h, 0, 1)),
          d = [Math.cos(a), 0, Math.sin(a)],
          l = [-d[2], 0, d[0]],
          v = tono([0xA38C6A, 0x8A745A, 0xB9A27C][(j + k) % 3], 0.8 + 0.35 * azar(s + j * 3 + k)),
          q1 = m.v(add(b0, add(mul(d, r * 0.95), mul(l, 0.032))), d, v, 0, 0.9),
          q2 = m.v(add(b0, add(mul(d, r * 0.95), mul(l, -0.032))), d, v, 0, 0.9),
          q3 = m.v(add(b0, add(mul(d, r * 1.75), [0, -0.20, 0])), d, v, 0, 0.7);
        m.tri(q1, q2, q3);
      }
      // la roseta: hojas largas, suaves y plateadas, de afuera hacia el cogollo
      for (j = 0; j < o.hojas; j++) {
        var u = j / o.hojas,
          a2 = j * 2.39996 + s,
          el = lerp(-0.25, 1.45, Math.pow(u, 0.8)),
          L1 = lerp(0.66, 0.30, u) * (0.85 + 0.3 * azar(s + j)) * (0.85 + 0.2 * h),
          d2 = [Math.cos(a2), 0, Math.sin(a2)],
          l2 = [-d2[2], 0, d2[0]],
          w = 0.046 * (1.1 - 0.4 * u),
          g = mx(col(0xA3B78C), col(0xE4EACB), 0.25 + 0.75 * u),
          ant = null,
          up = [-d2[0] * Math.sin(el), Math.cos(el), -d2[2] * Math.sin(el)],
          o0 = add(c, mul(d2, r * 0.45 * (1 - u)));
        for (k = 0; k <= 4; k++) {
          var f = k / 4,
            e = add(o0, add(mul(d2, L1 * f * Math.cos(el)), [0, L1 * (f * Math.sin(el) - 0.18 * f * f * (1 - u)), 0])),
            ww = w * Math.sin(Math.PI * (0.18 + 0.80 * f)) + 0.003,
            kk = 0.8 + 0.3 * f,
            cc = {
              r: g.r * kk,
              g: g.g * kk,
              b: g.b * kk
            },
            x = [m.v(add(e, mul(l2, ww)), up, cc, 10, 0.36 + 0.10 * f), m.v(add(e, mul(l2, -ww)), up, cc, 10, 0.36 + 0.10 * f)];
          if (ant) m.cuad(ant[0], ant[1], x[1], x[0]);
          ant = x;
        }
      }
      for (j = 0; j < o.varas; j++) {
        if (azar(s + 50 + j) < 0.35) continue;
        a = azar(s + j * 9) * 6.283;
        var b1 = add(c, [Math.cos(a) * 0.10, 0.05, Math.sin(a) * 0.10]),
          b2 = add(b1, [Math.cos(a) * 0.16, 0.34 + 0.16 * azar(s + j), Math.sin(a) * 0.16]);
        m.tubo([b1, mez(b1, b2, 0.5), b2], 0.010, col(0xC5CDA2), 0, 5);
        for (k = 0; k < 6; k++) {
          var a3 = k * 1.047 + j,
            fl = add(b2, [Math.cos(a3) * 0.055 * (k ? 1 : 0), -0.02 + 0.03 * (k % 2), Math.sin(a3) * 0.055 * (k ? 1 : 0)]);
          if (o.hojas > 60) {
            bulto(m, fl, 0.030, k + j, col(k % 2 ? 0xF7CF3A : 0xF2C12E), 0, {
              d: 1,
              ru: 0.25,
              ey: 0.62
            });
            bulto(m, add(fl, [0, 0.014, 0]), 0.013, k, col(0xC9762A), 0, {
              d: 1,
              ru: 0.2,
              ey: 0.7
            });
            continue;
          }
          var nf = m.v(add(fl, [0, 0.014, 0]), [0, 1, 0], col(0xE0902A), 0, 1),
            w0 = null,
            w1;
          for (var kf = 0; kf <= 8; kf++) {
            var af = kf / 8 * 6.283;
            w1 = m.v(add(fl, [Math.cos(af) * 0.030, 0.004 + 0.006 * (kf % 2), Math.sin(af) * 0.030]), [0, 1, 0], col(0xF7CF3A), 0, 1);
            if (w0 != null) m.tri(nf, w1, w0);
            w0 = w1;
          }
        }
      }
    });
    return m.geo();
  }

  /* ============================================================
     EL PUEBLO
     ============================================================ */
  // una casa con el frente hacia +z girado ry; o: { w, d, pisos, color, borde, puertas, balcon, y }
  function casaEn(m, p, ry, o) {
    o = Object.assign({
      w: 6,
      d: 6,
      pisos: 1,
      color: 0xF4F1EA,
      borde: 0x14905F,
      sem: 1,
      balcon: true,
      teja: 0xB5563A
    }, o || {});
    var a = ry * G2R,
      X = [Math.cos(a), 0, -Math.sin(a)],
      Z = [Math.sin(a), 0, Math.cos(a)],
      q = function (x, y, z) {
        return add(p, add(add(mul(X, x), mul(Z, z)), [0, y, 0]));
      },
      w = o.w,
      d = o.d,
      h = o.pisos * 2.75 + 0.35,
      i,
      s = o.sem,
      caja = function (x, y, z, sx, sy, sz, c, t) {
        m.viga(q(x - sx, y, z), q(x + sx, y, z), sz, sy, typeof c === 'number' ? col(c) : c, t || 0);
      };
    caja(0, h / 2 - 0.6, -d / 2, w / 2, h / 2 + 0.6, d / 2, o.color);
    caja(0, 0.0, -d / 2, w / 2 + 0.03, 0.62, d / 2 + 0.03, o.borde);
    caja(0, h - 0.08, 0.02, w / 2 + 0.02, 0.08, 0.05, o.borde);
    [-1, 1].forEach(function (l) {
      caja(l * (w / 2 - 0.10), h / 2, 0.015, 0.12, h / 2, 0.03, o.borde);
    });
    for (var k = 0; k < o.pisos; k++) {
      var y0 = k * 2.75,
        n = Math.max(2, Math.round(w / 1.9));
      for (i = 0; i < n; i++) {
        var x = -w / 2 + (i + 0.5) * w / n,
          pu = k === 0 ? (i + Math.floor(s)) % 2 === 0 : o.balcon;
        if (pu) {
          caja(x, y0 + 1.12, 0.02, 0.52, 1.14, 0.045, 0xF4F1EA);
          caja(x, y0 + 1.08, 0.045, 0.42, 1.06, 0.04, o.borde);
          [-0.2, 0.2].forEach(function (e) {
            caja(x + e, y0 + 1.5, 0.07, 0.14, 0.42, 0.03, tono(o.borde, 0.62));
            caja(x + e, y0 + 0.55, 0.07, 0.14, 0.32, 0.03, tono(o.borde, 0.62));
          });
        } else {
          caja(x, y0 + 1.55, 0.02, 0.56, 0.66, 0.045, 0xF4F1EA);
          caja(x, y0 + 1.55, 0.05, 0.44, 0.54, 0.03, 0x2F4A5C, 12);
          caja(x, y0 + 1.55, 0.075, 0.03, 0.54, 0.02, 0xF4F1EA);
          [-0.72, 0.72].forEach(function (e) {
            caja(x + e, y0 + 1.55, 0.06, 0.17, 0.62, 0.03, o.borde);
          });
        }
      }
    }
    if (o.pisos > 1 && o.balcon) {
      caja(0, 2.72, 0.55, w / 2 - 0.15, 0.06, 0.58, 0x6E4A2C);
      caja(0, 3.66, 1.08, w / 2 - 0.15, 0.045, 0.045, o.borde);
      for (i = 0; i <= Math.round(w / 0.24); i++) caja(-w / 2 + 0.2 + i * (w - 0.4) / Math.round(w / 0.24), 3.2, 1.08, 0.026, 0.44, 0.026, o.borde);
      [-1, 0, 1].forEach(function (l) {
        caja(l * (w / 2 - 0.2), 4.2, 1.08, 0.05, 1.5, 0.05, o.borde);
        caja(l * (w / 2 - 0.2), 1.35, 1.08, 0.055, 1.42, 0.055, 0x6E4A2C);
      });
      for (i = 0; i < 5; i++) {
        var fx = -w / 2 + 0.7 + i * (w - 1.4) / 4;
        bulto(m, q(fx, 3.52, 1.16), 0.17, s + i, col(0x4A8A34), 0, {
          d: 1,
          ru: 0.8
        });
        for (k = 0; k < 6; k++) {
          var fa = k * 1.05;
          caja(fx + Math.cos(fa) * 0.13, 3.6 + 0.05 * (k % 2), 1.20 + Math.sin(fa) * 0.10, 0.032, 0.032, 0.032, [0xE03A2F, 0xFFD400, 0xF4F1EA][(i + k) % 3]);
        }
      }
    }
    // el techo a dos aguas, con las hileras de teja
    var al = o.pisos > 1 ? 1.35 : 0.65,
      cu = d / 2 + 0.45,
      hy = h + 1.35,
      y1 = h - 0.05 - 0.10 * al,
      ze = al,
      zc = -d / 2,
      zb = -d - 0.4,
      c0 = tono(o.teja, 0.72),
      T0 = [q(-w / 2 - 0.25, y1, ze), q(w / 2 + 0.25, y1, ze), q(w / 2 + 0.25, hy, zc), q(-w / 2 - 0.25, hy, zc), q(-w / 2 - 0.25, h - 0.1, zb), q(w / 2 + 0.25, h - 0.1, zb)],
      n1 = norma(add(mul(Z, hy - y1), [0, ze - zc, 0])),
      n2 = norma(add(mul(Z, -(hy - h)), [0, d / 2, 0])),
      v4 = function (L, n) {
        var r = L.map(function (e) {
          return m.v(e, n, c0, 0, 0.8);
        });
        m.cuad(r[0], r[1], r[2], r[3]);
      };
    v4([T0[0], T0[1], T0[2], T0[3]], n1);
    v4([T0[3], T0[2], T0[5], T0[4]], n2);
    v4([add(T0[0], [0, -0.12, 0]), add(T0[1], [0, -0.12, 0]), T0[1], T0[0]], Z);
    [-1, 1].forEach(function (l) {
      var g = mul(X, l),
        e = l * (w / 2),
        t = [m.v(q(e, h - 0.1, 0), g, col(o.color), 0, 0.9), m.v(q(e, h - 0.1, -d), g, col(o.color), 0, 0.9), m.v(q(e, hy - 0.1, zc), g, col(o.color), 0, 0.9)];
      m.tri(t[0], t[1], t[2]);
    });
    var nt = Math.round((w + 0.5) / 0.27);
    for (i = 0; i <= nt; i++) {
      var tx = -w / 2 - 0.25 + i * (w + 0.5) / nt,
        ct = tono(o.teja, 0.82 + 0.4 * azar(s + i * 1.7)),
        pt = [];
      for (k = 0; k <= 5; k++) pt.push(mez(q(tx, y1 + 0.03, ze + 0.05), q(tx, hy + 0.03, zc), k / 5));
      m.tubo(pt, function (u) {
        return 0.072 + 0.012 * Math.abs(Math.sin(u * 15.7));
      }, ct, 0, 6);
    }
    m.tubo([q(-w / 2 - 0.3, hy + 0.06, zc), q(w / 2 + 0.3, hy + 0.06, zc)], 0.12, col(o.teja), 0, 8);
  }
  var FACH = [[0xF2C84B, 0x14905F], [0xF4F1EA, 0xC4392E], [0x7FBFD0, 0x2B3550], [0xEE8F6A, 0xF4F1EA], [0xF4F1EA, 0x2F6FA8], [0x9CCB8C, 0xC4392E], [0xE9A6B4, 0x7A3B6E], [0xF4F1EA, 0x14905F]];
  // una cuadra a lo largo de z: x del frente, lado (+1: esta en +x y mira a -x); o: { pisos, sem, ancho }
  function cuadra(m, x, z0, z1, lado, alto, o) {
    o = Object.assign({
      sem: 1,
      pisos: 0
    }, o || {});
    var z = z0,
      i = 0;
    while (z < z1 - 3) {
      var s = o.sem * 13 + i * 2.9,
        w = 5 + 2.6 * azar(s),
        f = FACH[(i * 3 + Math.floor(o.sem * 5)) % FACH.length],
        zc = z + w / 2;
      casaEn(m, [x(zc), Math.min(alto(x(z), z), alto(x(z + w), z + w)), zc], -90 * lado, {
        w: w - 0.06,
        d: 6.5,
        pisos: o.pisos || (azar(s + 1) < 0.5 ? 2 : 1),
        color: f[0],
        borde: f[1],
        sem: s,
        teja: [0xB5563A, 0xA44E36, 0xC26A44][i % 3]
      });
      z += w;
      i++;
    }
  }
  // la iglesia blanca del parque: frente con espadaña y dos torres
  function iglesia(p, ry) {
    var m = new C.Malla(),
      a = ry * G2R,
      X = [Math.cos(a), 0, -Math.sin(a)],
      Z = [Math.sin(a), 0, Math.cos(a)],
      q = function (x, y, z) {
        return add(p, add(add(mul(X, x), mul(Z, z)), [0, y, 0]));
      },
      b = 0xF4F1EA,
      t = 0xC98F4A,
      caja = function (x, y, z, sx, sy, sz, c) {
        m.viga(q(x - sx, y, z), q(x + sx, y, z), sz, sy, col(c), 0);
      },
      piram = function (x, y, z, r, h, c) {
        var L = [[-r, -r], [r, -r], [r, r], [-r, r]],
          u = q(x, y + h, z);
        L.forEach(function (e, i) {
          var f = L[(i + 1) % 4],
            A = q(x + e[0], y, z + e[1]),
            B = q(x + f[0], y, z + f[1]),
            n = norma(cruz(sub(B, A), sub(u, A)));
          if (n[1] < 0) n = mul(n, -1);
          m.tri(m.v(A, n, col(c), 0, 0.9), m.v(B, n, col(c), 0, 0.9), m.v(u, n, col(c), 0, 1));
        });
      };
    caja(0, 4.2, -8, 4.6, 4.7, 8, b);
    [-1, 1].forEach(function (l) {
      caja(l * 4.4, 5.6, 0.2, 1.5, 6.1, 1.5, b);
      caja(l * 4.4, 11.8, 0.2, 1.62, 0.16, 1.62, t);
      caja(l * 4.4, 13.1, 0.2, 1.15, 1.3, 1.15, b);
      caja(l * 4.4, 13.1, 1.36, 0.42, 0.85, 0.04, 0x3A3533);
      caja(l * 4.4, 13.1, 0.2, 1.20, 0.85, 0.42, 0x3A3533);
      piram(l * 4.4, 14.4, 0.2, 1.4, 2.6, 0xB5563A);
      caja(l * 4.4, 17.4, 0.2, 0.05, 0.5, 0.05, 0x3A3533);
      caja(l * 4.4, 17.55, 0.2, 0.22, 0.05, 0.05, 0x3A3533);
    });
    caja(0, 9.3, -0.1, 3.0, 0.9, 0.3, b);
    piram(0, 10.1, -0.2, 2.6, 1.7, b);
    caja(0, 2.1, 0.06, 1.15, 2.2, 0.08, 0x6E4A2C);
    caja(0, 4.7, 0.06, 1.3, 0.12, 0.12, t);
    caja(0, 6.6, 0.06, 0.75, 0.75, 0.08, 0x2F4A5C);
    return m.geo();
  }

  /* ---------------- la chiva: el bus de colores de los pueblos de Colombia (mira a +z) ---------------- */
  var _chiva = null;
  function chiva() {
    if (_chiva) return _chiva;
    var m = new C.Malla(),
      T = [0xFFC800, 0x2F6FA8, 0xD9362B],
      i,
      j,
      k,
      v = function (a, b, w, h, c, t, u) {
        m.viga(a, b, w, h, col(c), t == null ? 12 : t, u);
      };
    v([0, 0.78, -3.9], [0, 0.78, 2.1], 1.18, 0.16, 0xD9362B);
    v([0, 0.98, -3.9], [0, 0.98, 2.1], 1.20, 0.05, 0xF4F1EA);
    v([0, 1.10, 2.0], [0, 1.10, 3.75], 0.72, 0.42, 0xFFC800);
    v([0, 1.56, 2.0], [0, 1.50, 3.6], 0.60, 0.06, 0x2F6FA8);
    v([0, 0.72, 2.0], [0, 0.72, 3.95], 1.05, 0.08, 0xD9362B);
    v([0, 0.62, 3.92], [0, 0.62, 4.04], 1.10, 0.10, 0xF4F1EA);
    for (i = 0; i < 7; i++) v([-0.45 + i * 0.15, 0.85, 3.77], [-0.45 + i * 0.15, 1.38, 3.77], 0.03, 0.02, 0xD8D4CC, 3, [0, 0, 1]);
    [-1, 1].forEach(function (s) {
      v([s * 0.80, 1.22, 3.45], [s * 0.80, 1.22, 3.72], 0.16, 0.16, 0xD8D4CC, 3);
      v([s * 0.80, 1.22, 3.71], [s * 0.80, 1.22, 3.74], 0.125, 0.125, 0xFFF3C8, 7);
      v([s * 0.95, 0.98, 2.35], [s * 0.95, 0.98, 3.45], 0.20, 0.06, 0x2F6FA8);
    });
    v([0, 2.92, -4.0], [0, 2.92, 2.35], 1.28, 0.07, 0xFFC800);
    v([0, 3.02, -4.0], [0, 3.02, 2.35], 1.30, 0.03, 0xD9362B);
    v([0, 1.95, 1.98], [0, 1.95, 2.02], 0.02, 0.9, 0xF4F1EA);
    [-1, 1].forEach(function (s) {
      v([s * 1.12, 1.2, 2.0], [s * 1.12, 2.9, 2.0], 0.06, 0.06, 0x2F6FA8, 12, [0, 0, 1]);
      v([s * 1.12, 2.62, -3.9], [s * 1.12, 2.62, 2.0], 0.05, 0.22, 0xF4F1EA);
    });
    v([-1.1, 1.62, 2.0], [1.1, 1.62, 2.0], 0.05, 0.12, 0xD9362B);
    for (i = 0; i <= 5; i++) {
      var z = -3.85 + i * 1.12;
      [-1, 1].forEach(function (s) {
        v([s * 1.14, 0.9, z], [s * 1.14, 2.9, z], 0.05, 0.05, T[i % 3], 12, [0, 0, 1]);
      });
      if (i < 5) {
        v([-1.08, 1.32, z + 0.35], [1.08, 1.32, z + 0.35], 0.24, 0.05, 0x8A5A30, 0);
        v([-1.08, 1.68, z + 0.12], [1.08, 1.68, z + 0.12], 0.04, 0.34, 0x8A5A30, 0);
        [-0.72, -0.05, 0.62].forEach(function (x, q) {
          if (azar(i * 7 + q * 3) < 0.85) C.personaEn(m, [x, 0.62, z + 0.42], 0, i * 11 + q * 5 + 2, 1, {
            sentado: true,
            festeja: 0.35
          });
        });
      }
    }
    // los dibujos del costado: rombos y triangulos
    [-1, 1].forEach(function (s) {
      for (i = 0; i < 12; i++) {
        var zz = -3.75 + i * 0.49,
          x = s * 1.205,
          n = [s, 0, 0],
          f = function (P, c) {
            var r = P.map(function (e) {
              return m.v([x, e[0], zz + e[1]], n, col(c), 12, 1);
            });
            if (r.length === 3) m.tri(r[0], r[1], r[2]);else m.cuad(r[0], r[1], r[2], r[3]);
          };
        f([[0.64, 0], [0.64, 0.46], [0.92, 0.23]], T[(i + 1) % 3]);
        x = s * 1.18;
        f([[2.42, 0.24], [2.62, 0.45], [2.82, 0.24], [2.62, 0.03]], T[i % 3]);
      }
    });
    // la carga del techo: bultos, platanos, canastos y una llanta
    v([-1.2, 3.35, -4.0], [-1.2, 3.35, 1.4], 0.02, 0.02, 0xD8D4CC, 3);
    v([1.2, 3.35, -4.0], [1.2, 3.35, 1.4], 0.02, 0.02, 0xD8D4CC, 3);
    for (i = 0; i < 9; i++) bulto(m, [-0.7 + 0.7 * (i % 3), 3.32, -3.4 + 1.1 * Math.floor(i / 3) + 0.2 * azar(i)], 0.36, i * 3, col([0xD8C49A, 0xC9A46F, 0xE8D8B0][i % 3]), 0, {
      d: 2,
      ru: 0.25,
      ey: 0.85
    });
    for (i = 0; i < 16; i++) {
      var a = i * 0.8;
      m.tubo([[-0.5 + 0.09 * (i % 8), 3.12, 0.3 + 0.3 * Math.floor(i / 8)], [-0.48 + 0.09 * (i % 8), 3.36, 0.36 + 0.3 * Math.floor(i / 8)], [-0.46 + 0.09 * (i % 8), 3.52, 0.5 + 0.3 * Math.floor(i / 8)]], 0.05, col(i % 3 ? 0x8FB03A : 0xD9C23A), 0, 6);
    }
    // la escalera de atras
    [-0.35, 0.35].forEach(function (x) {
      v([x, 0.8, -4.02], [x, 3.1, -4.02], 0.025, 0.025, 0xF4F1EA, 12, [0, 0, 1]);
    });
    for (i = 0; i < 6; i++) v([-0.35, 1.05 + i * 0.38, -4.02], [0.35, 1.05 + i * 0.38, -4.02], 0.02, 0.02, 0xF4F1EA);
    var r = new C.Malla(),
      ng = col(0x1D1D1F);
    r.tubo([[-0.13, 0, 0], [-0.12, 0, 0], [0.12, 0, 0], [0.13, 0, 0]], function (u) {
      return u < 0.1 || u > 0.9 ? 0.40 : 0.46;
    }, ng, 0, 28);
    [-1, 1].forEach(function (s) {
      r.tubo([[s * 0.125, 0, 0], [s * 0.14, 0, 0], [s * 0.141, 0, 0]], function (u) {
        return u > 0.9 ? 0.01 : 0.27;
      }, col(0xF4F1EA), 3, 20);
      for (i = 0; i < 5; i++) r.viga([s * 0.142, Math.cos(i * 1.2566) * 0.05, Math.sin(i * 1.2566) * 0.05], [s * 0.142, Math.cos(i * 1.2566) * 0.24, Math.sin(i * 1.2566) * 0.24], 0.03, 0.006, col(0xD9362B), 12, [s, 0, 0]);
    });
    return _chiva = {
      geo: m.geo(),
      rueda: r.geo()
    };
  }
  function ponChiva(ob, id, p, rum, pen, s) {
    var c = chiva(),
      T = global.THREE,
      M = C.Mr(p, -(pen || 0), rum, 0);
    ob.push({
      id: id,
      geo: c.geo,
      M: M,
      linea: 0.0012
    });
    [[-1.02, 2.95], [1.02, 2.95], [-1.02, -2.55], [1.02, -2.55]].forEach(function (w, i) {
      ob.push({
        id: id + 'r' + i,
        geo: c.rueda,
        M: new T.Matrix4().multiplyMatrices(M, C.Mr([w[0], 0.46, w[1]], (s || 0) / 0.46 / G2R, 0, 0)),
        linea: 0.0012
      });
    });
  }

  /* ============================================================
     SEÑALES, CARTELES Y LA BANDERA
     ============================================================ */
  var _sen = {};
  // una señal con letras: lineas [[texto, px relativo, color]], w y h en metros; o: { fondo, borde, y (alto del borde de abajo), postes, grosor }
  function senal(id, lineas, w, h, o) {
    if (_sen[id]) return _sen[id];
    o = Object.assign({
      fondo: '#0E7A4B',
      borde: '#FFFFFF',
      y: 1.9,
      postes: 2,
      poste: 0x8E9296,
      pinta: null,
      marco: 0.03
    }, o || {});
    var T = global.THREE,
      L = [{
        geo: new T.BoxGeometry(w, h, 0.03),
        color: 0xFFFFFF,
        tipo: 8,
        p: [0, o.y + h / 2, 0]
      }, {
        geo: new T.BoxGeometry(w + o.marco, h + o.marco, 0.02),
        color: 0x8E9296,
        tipo: 3,
        p: [0, o.y + h / 2, -0.012]
      }];
    for (var i = 0; i < o.postes; i++) {
      var x = o.postes === 1 ? 0 : (i ? 1 : -1) * w * 0.36;
      L.push({
        geo: new T.CylinderGeometry(o.r || 0.045, o.r || 0.045, o.y + h * 0.9 + 0.6, 14),
        color: o.poste,
        tipo: 3,
        p: [x, (o.y + h * 0.9 - 0.6) / 2, -0.06]
      });
    }
    var H = Math.round(1024 * h / w),
      tx = C.cartel(1024, H, function (c, W, Hh) {
        c.fillStyle = o.fondo;
        c.fillRect(0, 0, W, Hh);
        if (o.borde) {
          c.strokeStyle = o.borde;
          c.lineWidth = 16;
          c.strokeRect(20, 20, W - 40, Hh - 40);
        }
        if (o.pinta) o.pinta(c, W, Hh);
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        var y = 0;
        lineas.forEach(function (q) {
          var px = q[1] * Hh;
          do {
            c.font = (q[3] || '') + px + 'px ' + (q[3] ? '"Barlow Semi Condensed", Arial' : '"Archivo Black", Arial Black, Arial');
            px -= 2;
          } while (c.measureText(q[0]).width > W * 0.88);
          c.fillStyle = q[2] || '#FFFFFF';
          c.fillText(q[0], W / 2, q[4] * Hh + px * 0.05);
        });
      });
    return _sen[id] = {
      geo: C.juntar(L),
      cartel: tx,
      cartelA: [-w / 2, o.y, w, h]
    };
  }
  function ponSenal(ob, id, S, p, ry, k) {
    ob.push({
      id: id,
      geo: S.geo,
      M: C.Mt(p, ry || 0, k || 1),
      cartel: S.cartel,
      cartelA: S.cartelA,
      linea: 0.0014
    });
  }
  // una tela que flamea con franjas: o: { p (la base del asta), alto, w, h, franjas: [[hasta v, color], ...], dir, fuerza }
  var _ban = {};
  function flamea(ob, id, t, o) {
    o = Object.assign({
      alto: 4,
      w: 1.5,
      h: 1.0,
      franjas: [[0.5, 0xFFC800], [0.75, 0x2B4FA0], [1.01, 0xD9362B]],
      dir: [0.94, 0.34],
      fuerza: 1,
      r: 0.022
    }, o || {});
    var nu = 18,
      nv = 13,
      B = _ban[id] || (_ban[id] = C.tela(nu, nv, 0xffffff, 2, 0.006, function (u, v) {
        for (var i = 0; i < o.franjas.length; i++) if (v <= o.franjas[i][0]) return o.franjas[i][1];
        return o.franjas[0][1];
      })),
      P = new Float32Array(nu * nv * 3),
      f = azar(o.p[0] * 3.1 + o.p[2]) * 9;
    for (var j = 0; j < nv; j++) for (var i = 0; i < nu; i++) {
      var u = i / (nu - 1),
        v = j / (nv - 1),
        ph = t * 8.5 * o.fuerza - u * 5.8 + v * 1.1 + f,
        am = u * 0.13 * o.w,
        lat = am * Math.sin(ph) + am * 0.4 * Math.sin(ph * 1.7 + 1),
        x = u * o.w * 0.95;
      P.set([o.p[0] + o.dir[0] * x - o.dir[1] * lat, o.p[1] + o.alto - 0.06 - v * o.h - u * 0.10 * o.w + 0.03 * u * Math.sin(ph * 0.8), o.p[2] + o.dir[1] * x + o.dir[0] * lat], (j * nu + i) * 3);
    }
    ob.push({
      id: 'fl' + id,
      tela: B,
      pts: P
    });
    ob.push({
      id: 'fa' + id,
      geo: asta(),
      M: C.Mt(o.p, 0, [o.r / 0.02, o.alto, o.r / 0.02])
    });
  }
  var _as = null;
  function asta() {
    return _as || (_as = C.juntar([{
      geo: new global.THREE.CylinderGeometry(0.02, 0.024, 1, 12),
      color: 0xD8D4CC,
      tipo: 3,
      p: [0, 0.5, 0]
    }]));
  }

  /* ============================================================
     EL AIRE: nubes, niebla, lluvia, nieve, aliento
     ============================================================ */
  // un mar de nubes visto desde arriba: bultos blancos en un plano. o: { y, n, x, z (rectangulos), r }
  function nubes(o) {
    o = Object.assign({
      y: 0,
      n: 90,
      x: [-300, 300],
      z: [0, 700],
      r: [18, 60],
      sem: 1,
      tonos: [0xF6F2EC, 0xE4E6EC],
      ey: 0.32
    }, o || {});
    var m = new C.Malla();
    for (var i = 0; i < o.n; i++) {
      var s = o.sem * 17 + i * 3.1,
        r = lerp(o.r[0], o.r[1], Math.pow(azar(s + 2), 1.5)),
        k = azar(s + 3),
        a = col(o.tonos[0]),
        b = col(o.tonos[1]);
      bulto(m, [lerp(o.x[0], o.x[1], azar(s)), o.y - r * 0.12 + (azar(s + 5) - 0.5) * r * 0.1, lerp(o.z[0], o.z[1], azar(s + 1))], r, s, function (n) {
        return mx(b, a, suave(-0.3, 0.8, n[1]));
      }, 0, {
        d: r > 30 ? 4 : 3,
        ru: 0.75,
        esc: 2.4,
        ey: o.ey * (0.8 + 0.5 * k)
      });
    }
    return m.geo();
  }
  // bancos de niebla que cruzan: e = emit; c centro; o: { n, r, alto, dir, vel, alfa, tono }
  function bancos(e, t, c, o) {
    o = Object.assign({
      n: 14,
      radio: 14,
      r: [2.2, 5],
      alto: 2.2,
      dir: [1, 0.2],
      vel: 1.4,
      alfa: 0.16,
      tono: [0.80, 0.84, 0.86],
      sem: 1
    }, o || {});
    for (var i = 0; i < o.n; i++) {
      var s = o.sem * 23 + i * 4.7,
        R = o.radio,
        x = azar(s) * 2 * R + o.dir[0] * o.vel * t * (0.7 + 0.6 * azar(s + 3)),
        z = azar(s + 1) * 2 * R + o.dir[1] * o.vel * t * (0.7 + 0.6 * azar(s + 3));
      x = (x % (2 * R) + 2 * R) % (2 * R) - R;
      z = (z % (2 * R) + 2 * R) % (2 * R) - R;
      var b = suave(R, R * 0.6, Math.max(Math.abs(x), Math.abs(z)));
      e(c[0] + x, c[1] + o.alto * azar(s + 2), c[2] + z, lerp(o.r[0], o.r[1], azar(s + 4)), azar(s + 5) * 6 + 0.05 * t, 1.5, 0, azar(s + 6) * 9, o.tono[0], o.tono[1], o.tono[2], o.alfa * b);
    }
  }
  // lluvia: rayas finas que caen inclinadas por el viento y gotas que saltan en el suelo
  function lluvia(e, t, c, alto, o) {
    o = Object.assign({
      n: 420,
      radio: 6,
      h: 5,
      v: 9,
      viento: [2.4, 0.6],
      alfa: 0.5
    }, o || {});
    for (var i = 0; i < o.n; i++) {
      var s = i * 3.3,
        R = o.radio,
        vi = o.h / o.v,
        k = Math.floor(t / vi + azar(s)),
        u = t / vi + azar(s) - k,
        q = s + k * 13.7,
        y = o.h * (1 - u),
        x = c[0] + (azar(q) * 2 - 1) * R + o.viento[0] * (u - 1) * vi,
        z = c[2] + (azar(q + 1) * 2 - 1) * R + o.viento[1] * (u - 1) * vi;
      for (var j = 0; j < 14; j++) e(x - o.viento[0] * 0.0016 * j, c[1] + y + 0.014 * j, z - o.viento[1] * 0.0016 * j, 0.0062, 0, 1, 1, 0, 0.84, 0.90, 0.95, o.alfa * (0.35 + 0.65 * j / 13));
    }
    for (i = 0; i < o.n / 5; i++) {
      s = i * 5.1 + 900;
      vi = 0.22;
      k = Math.floor(t / vi + azar(s));
      u = t / vi + azar(s) - k;
      q = s + k * 7.1;
      x = c[0] + (azar(q) * 2 - 1) * R * 0.8;
      z = c[2] + (azar(q + 1) * 2 - 1) * R * 0.8;
      y = alto(x, z);
      for (j = 0; j < 3; j++) {
        var a = j * 2.1 + q;
        e(x + Math.cos(a) * 0.05 * u, y + 0.01 + 0.10 * u * (1 - u) * 2, z + Math.sin(a) * 0.05 * u, 0.004, 0, 1, 1, 0, 0.85, 0.92, 0.96, 0.8 * (1 - u));
      }
    }
  }
  // nieve que cruza con el viento
  function nevada(e, t, c, o) {
    o = Object.assign({
      n: 260,
      radio: 6,
      h: 5,
      cae: 0.8,
      viento: [4.2, 0.8],
      tam: 1,
      alfa: 0.95
    }, o || {});
    for (var i = 0; i < o.n; i++) {
      var s = i * 3.7,
        R = o.radio,
        y = azar(s + 2) * o.h - o.cae * (0.6 + 0.8 * azar(s + 3)) * t,
        x = azar(s) * 2 * R + o.viento[0] * (0.6 + 0.8 * azar(s + 4)) * t + 0.2 * Math.sin(t * 3 + s),
        z = azar(s + 1) * 2 * R + o.viento[1] * (0.6 + 0.8 * azar(s + 4)) * t + 0.2 * Math.cos(t * 2.3 + s);
      x = (x % (2 * R) + 2 * R) % (2 * R) - R;
      z = (z % (2 * R) + 2 * R) % (2 * R) - R;
      y = (y % o.h + o.h) % o.h;
      e(c[0] + x, c[1] + y, c[2] + z, (0.006 + 0.012 * azar(s + 5)) * o.tam, 0, 1, 1, 0, 0.96, 0.98, 1, o.alfa * suave(R, R * 0.8, Math.max(Math.abs(x), Math.abs(z))));
    }
  }
  // el vaho del aliento frio: sale de la boca de F en cada exhalada. o: { f (por segundo), k }
  function aliento(e, t, F, o) {
    o = Object.assign({
      f: 0.8,
      k: 1,
      viento: [0.5, 0.1, 0],
      fase: 0
    }, o || {});
    for (var j = Math.floor(t * o.f + o.fase) - 2; j <= t * o.f + o.fase; j++) for (var i = 0; i < 9; i++) {
      var t0 = (j - o.fase) / o.f + i * 0.045,
        te = t - t0;
      if (te < 0 || te > 1.1) continue;
      var s = j * 7.7 + i * 3.1,
        p = C.pegado(F, 'cabeza', [0, 1.605, 0.12]),
        Z = F.cabeza.Z,
        fr = (1 - Math.exp(-te * 2.4)) / 2.4,
        u = te / 1.1;
      e(p[0] + Z[0] * 1.1 * fr + o.viento[0] * te * te * 0.6 + (azar(s) - 0.5) * 0.12 * te, p[1] + Z[1] * 1.1 * fr + 0.10 * te + (azar(s + 1) - 0.5) * 0.10 * te, p[2] + Z[2] * 1.1 * fr + o.viento[2] * te * 0.5 + (azar(s + 2) - 0.5) * 0.12 * te, 0.025 + 0.17 * Math.pow(u, 0.7), s + te, 1, 0, azar(s) * 9, 0.90, 0.93, 0.96, 0.20 * o.k * suave(0, 0.08, u) * Math.pow(1 - u, 1.4));
    }
  }
  // el vapor de una taza en p
  function vapor(e, t, p, k) {
    for (var i = 0; i < 12; i++) {
      var vi = 1.5,
        u = (t + i * vi / 12) % vi / vi,
        s = i + Math.floor((t + i * vi / 12) / vi) * 17;
      e(p[0] + 0.028 * Math.sin(u * 7 + s) * (0.4 + u) + 0.02 * (azar(s) - 0.5), p[1] + 0.02 + 0.26 * u, p[2] + 0.02 * Math.cos(u * 6 + s * 2), 0.018 + 0.05 * u, s + u, 1, 0, azar(s) * 9, 0.95, 0.95, 0.95, 0.26 * (k || 1) * suave(0, 0.15, u) * Math.pow(1 - u, 1.2));
    }
  }
  Object.assign(C, {
    follaje: follaje,
    matorral: matorral,
    cafetos: cafetos,
    helechos: helechos,
    bulto: bulto,
    arboles: arboles,
    platanos: platanos,
    cafetal: cafetal,
    frailejones: frailejones,
    casaEn: casaEn,
    cuadra: cuadra,
    iglesia: iglesia,
    chiva: chiva,
    ponChiva: ponChiva,
    senal: senal,
    ponSenal: ponSenal,
    flamea: flamea,
    nubes: nubes,
    bancos: bancos,
    lluvia: lluvia,
    nevada: nevada,
    aliento: aliento,
    vapor: vapor,
    tonoL: tono,
    mezclaL: mx
  });
})(window);
