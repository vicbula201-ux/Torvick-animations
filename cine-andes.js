/* GENERADO por compilar.js desde cine-andes.jsx — no editar a mano. */
/* ============================================================
   CINE-ANDES — agrega a window.CINE las llantas de verdad, los nevados finos y la carretera en serpentin (diciembre de 2026).

     C.llantaReal(r, w, o)     lista de piezas para C.juntar: goma redondeada con su costado, taco, aro hondo con rayos y tuercas.
                               El eje es x y gira en x (en GRADOS, como toda C.pieza). o: { aro: 0..1 del radio, rayos, tacos, alto (del taco),
                               ancho (del taco), color (del aro), hondo }
     C.nevadosFinos(o)         picos nevados con filos y canales suaves (malla lisa, no tallada en caras): { picos: [[grados, distancia, alto, ancho]], base, nieve }
     C.serpentin(id, o)        la carretera que sube en zetas por la ladera, como un V de C.via: { ALTO, EJE, lugar(z, m), pon, LARGO, en(s), rum(s) }
                               mas pintura(ob), barandas(ob), y via.rueda se cambia por S.rueda({ s, v, cad, d }). o: { vueltas, W, r, paso, pen }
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
    P = C.pieza,
    G2R = Math.PI / 180,
    PI2 = Math.PI * 2;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    norma = ve.norma,
    cruz = ve.cruz,
    mez = ve.mez,
    col = C.colorL,
    mx = C.mezclaL;

  /* ---------------- la llanta ---------------- */
  C.llantaReal = function (r, w, o) {
    o = Object.assign({
      aro: 0.60,
      rayos: 6,
      tacos: 26,
      alto: 0.045,
      ancho: 0.40,
      color: 0xC8CCD0,
      goma: 0x1C1D20,
      hondo: 0.30
    }, o || {});
    var h = w / 2,
      a = r * o.aro,
      E = [0, 0, 90],
      O = [0, 0, 0],
      L = [],
      k,
      s,
      cara = h * (1 - o.hondo);
    // la goma: talon, costado abombado, hombro y banda
    L.push(P.torno([[a, -h * 0.86], [r * 0.74, -h * 1.03], [r * 0.88, -h * 1.0], [r * 0.955, -h * 0.86], [r * 0.99, -h * 0.62], [r, 0], [r * 0.99, h * 0.62], [r * 0.955, h * 0.86], [r * 0.88, h * 1.0], [r * 0.74, h * 1.03], [a, h * 0.86]], o.goma, 0, O, E, 48));
    // el taco: bajito, alternado a cada lado
    for (k = 0; k < o.tacos; k++) {
      s = k % 2 ? 1 : -1;
      var g = k / o.tacos * PI2,
        R = r * (1 + o.alto * 0.25);
      L.push(P.caja(w * o.ancho, r * o.alto * 1.6, r * PI2 / o.tacos * 0.62, 0x232428, 0, [s * w * 0.235, Math.cos(g) * R, Math.sin(g) * R], [g / G2R, 0, 0]));
    }
    // el aro: labio, tambor hondo y fondo oscuro
    L.push(P.torno([[a * 0.90, -h * 0.90], [a * 1.03, -h * 0.94], [a * 1.03, h * 0.94], [a * 0.90, h * 0.90], [a * 0.86, h * 0.60], [a * 0.86, -h * 0.60], [a * 0.90, -h * 0.90]], o.color, 12, O, E, 44));
    L.push(P.cil(a * 0.90, a * 0.90, cara * 1.3, 0x26282C, 0, O, E, 36));
    for (k = 0; k < o.rayos; k++) {
      var b = k / o.rayos * PI2;
      L.push(P.caja(cara * 1.62, a * 0.66, a * 0.20, o.color, 12, [0, Math.cos(b) * a * 0.56, Math.sin(b) * a * 0.56], [b / G2R, 0, 0]));
    }
    L.push(P.cil(a * 0.33, a * 0.33, cara * 1.74, o.color, 12, O, E, 26), P.cil(a * 0.17, a * 0.19, cara * 2.0, 0x3A3D42, 3, O, E, 18));
    for (k = 0; k < 6; k++) {
      var c = (k + 0.5) / 6 * PI2;
      L.push(P.cil(a * 0.040, a * 0.040, cara * 1.82, 0x3A3D42, 3, [0, Math.cos(c) * a * 0.25, Math.sin(c) * a * 0.25], E, 8));
    }
    return L;
  };

  /* ---------------- los nevados ---------------- */
  function filo(x, z, s, n) {
    var v = 0,
      a = 1,
      f = 1,
      t = 0;
    for (var q = 0; q < n; q++) {
      var w = 2 * C.fbm(x * f + s + q * 7, z * f + s * 1.3, 1) - 1,
        k = 1.05 - Math.sqrt(w * w + 0.0025);
      v += a * k * k;
      t += a;
      a *= 0.5;
      f *= 2.07;
    }
    return v / t;
  }
  C.nevadosFinos = function (o) {
    o = Object.assign({
      r0: 250,
      r1: 980,
      base: -20,
      sem: 12,
      n: 900,
      k: 210,
      pasa: 4,
      nieve: 0.70,
      alto: 60,
      desde: -180,
      hasta: 180,
      roca: [0x4A423E, 0x85786C],
      picos: []
    }, o || {});
    var PK = o.picos.map(function (q) {
        var a = q[0] * G2R;
        return {
          x: Math.sin(a) * q[1],
          z: Math.cos(a) * q[1],
          h: q[2],
          w: q[3],
          s: q[0] * 1.7
        };
      }),
      N = o.n,
      k = o.k,
      i,
      j,
      al = [],
      Q = [],
      m = new C.Malla();
    function H(x, z, u) {
      var h = o.alto * filo(x / 260, z / 260, o.sem, 3),
        wx = 26 * (C.fbm(x / 90, z / 90 + 4, 2) - 0.5),
        wz = 26 * (C.fbm(x / 90 + 9, z / 90, 2) - 0.5);
      PK.forEach(function (p) {
        var dx = x + wx - p.x,
          dz = z + wz - p.z,
          R = Math.sqrt(dx * dx + dz * dz) + 0.01,
          d = R / p.w;
        if (d > 1.25) return;
        var c = dx / R,
          s = dz / R;
        // los espolones bajan de la cumbre: el ruido se mide en el angulo y se abre con la distancia
        var es = filo(c * 0.95 + p.s, s * 0.95 + d * 0.55, 3, 2),
          v = p.h * Math.pow(Math.max(0, 1 - d), 1.12) * (0.80 + 0.20 * es) + p.h * 0.34 * (es - 0.48) * suave(0.02, 0.30, d) * suave(1.15, 0.5, d) + p.h * 0.17 * (filo(x / 120, z / 120, p.s, 3) - 0.45) * suave(0, 0.1, d) * suave(1.2, 0.7, d);
        h = Math.max(h, v);
      });
      return o.base + h * suave(0, 0.16, u) - 30 * suave(0.10, 0, u);
    }
    for (j = 0; j <= k; j++) for (i = 0; i <= N; i++) {
      var a = lerp(o.desde, o.hasta, i / N) * G2R,
        u = j / k,
        r = lerp(o.r0, o.r1, Math.pow(u, 1.1)),
        x = Math.sin(a) * r,
        z = Math.cos(a) * r;
      Q.push([x, H(x, z, u), z]);
    }
    // un filo mas angosto que la malla sale en dientes de peine contra el cielo: se suaviza la altura, no la silueta entera
    for (var ps = 0; ps < o.pasa; ps++) {
      var W = N + 1,
        h1 = Q.map(function (q) {
          return q[1];
        }),
        h2 = h1.slice(),
        cie = o.hasta - o.desde >= 360;
      for (j = 0; j <= k; j++) for (i = 0; i <= N; i++) {
        var a1 = i ? i - 1 : cie ? N - 1 : 0,
          b1 = i < N ? i + 1 : cie ? 1 : N;
        h2[j * W + i] = (h1[j * W + a1] + 2 * h1[j * W + i] + h1[j * W + b1]) / 4;
      }
      for (j = 1; j < k; j++) for (i = 0; i <= N; i++) Q[j * W + i][1] = (h2[(j - 1) * W + i] + 2 * h2[j * W + i] + h2[(j + 1) * W + i]) / 4;
    }
    var at = function (i, j) {
        if (o.hasta - o.desde >= 360) i = (i + N) % N;
        return Q[clamp(j, 0, k) * (N + 1) + clamp(i, 0, N)];
      },
      ro = col(o.roca[0]),
      rc = col(o.roca[1]),
      bl = col(0xDDE5EF),
      az = col(0x8FA8CC),
      pa = col(0x8C7B52);
    for (j = 0; j <= k; j++) for (i = 0; i <= N; i++) {
      var p = at(i, j),
        nn = norma(cruz(sub(at(i, j + 1), at(i, j - 1)), sub(at(i + 1, j), at(i - 1, j))));
      if (nn[1] < 0) nn = mul(nn, -1);
      var hu = (at(i + 2, j)[1] + at(i - 2, j)[1] + at(i, j + 1)[1] + at(i, j - 1)[1]) / 4 - p[1],
        f = C.fbm(p[0] / 26, p[2] / 26, 3),
        hh = (p[1] - o.base) / 260;
      // la nieve se queda en lo tendido, en los canales y arriba; la roca asoma en lo parado
      var e = suave(0.42, 0.60, nn[1] * 0.80 + (f - 0.5) * 0.52 + 0.30 * clamp(hu / 3, -1, 1) + 0.26 * suave(0.12, 0.85, hh) - 0.02 + (o.nieve - 0.70)),
        pie = suave(0.20, 0.06, hh + (f - 0.5) * 0.12);
      var es2 = clamp(0.5 + 1.7 * (C.fbm(p[1] / 9 + p[0] / 90, p[2] / 90, 2) - 0.5), 0, 1),
        c2 = mx(mx(mx(ro, rc, es2), pa, pie), mx(az, bl, clamp(0.62 + 0.5 * (nn[1] - 0.4) - 0.45 * clamp(hu / 3, 0, 1), 0, 1)), e * (1 - pie));
      m.v(p, nn, c2, 0, clamp(1 - 0.06 * Math.max(0, hu), 0.55, 1));
    }
    for (j = 0; j < k; j++) for (i = 0; i < N; i++) {
      var q = j * (N + 1) + i;
      m.cuad(q, q + N + 1, q + N + 2, q + 1);
    }
    return m.geo();
  };

  /* ---------------- la carretera en zetas ---------------- */
  var MED = 3.4;
  C.serpentin = function (id, o) {
    o = Object.assign({
      vueltas: 7,
      W: 40,
      r: 7.5,
      paso: 6.5,
      pen: 0.075,
      tierra: 0x9C8C58,
      tierra2: 0xB5A170,
      asfalto: 0x4C4F53,
      rug: 1.2,
      lago: false
    }, o || {});
    var TR = [],
      S = 0,
      i,
      z = 0,
      W = o.W,
      cola = 90;
    var recta = function (a, b) {
      var L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      TR.push({
        a: a,
        b: b,
        L: L,
        s: S,
        d: [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
      });
      S += L;
    };
    // cada vuelta: una recta que sube un poco y un codo de medio circulo
    recta([-W - cola, -o.paso * (cola / (2 * W))], [-W, 0]);
    for (i = 0; i < o.vueltas; i++) {
      var l = i % 2 ? -1 : 1;
      recta([-l * W, z], [l * W, z + o.paso]);
      z += o.paso;
      var L = Math.PI * o.r;
      TR.push({
        c: [l * W, z + o.r],
        l: l,
        L: L,
        s: S
      });
      S += L;
      z += 2 * o.r;
    }
    i = o.vueltas % 2 ? -1 : 1;
    recta([-i * W, z], [i * (W + cola), z + o.paso * 1.6]);
    var S0 = TR[1].s,
      ye = function (s) {
        return o.pen * (s - S0);
      };
    function cerca(x, zz) {
      var m = [1e9, 0, 0],
        k,
        q,
        d,
        t,
        s,
        si;
      for (k = 0; k < TR.length; k++) {
        q = TR[k];
        if (q.c) {
          var dx = x - q.c[0],
            dz = zz - q.c[1],
            an = clamp(Math.atan2(dx * q.l, -dz), 0, Math.PI);
          if (dx * q.l < 0) an = dz < 0 ? 0 : Math.PI;
          var px = q.c[0] + q.l * Math.sin(an) * o.r,
            pz = q.c[1] - Math.cos(an) * o.r;
          d = Math.hypot(x - px, zz - pz);
          s = q.s + an * o.r;
          si = (Math.hypot(dx, dz) > o.r ? 1 : -1) * q.l;
        } else {
          t = clamp((x - q.a[0]) * q.d[0] + (zz - q.a[1]) * q.d[1], 0, q.L);
          d = Math.hypot(x - q.a[0] - q.d[0] * t, zz - q.a[1] - q.d[1] * t);
          s = q.s + t;
          si = (x - q.a[0]) * q.d[1] - (zz - q.a[1]) * q.d[0] > 0 ? 1 : -1;
        }
        if (d < m[0]) m = [d, s, si];
      }
      return m;
    }
    // a la derecha de quien sube (signo +) o a la izquierda (-)
    function EJE(x, zz) {
      var c = cerca(x, zz);
      return [c[0] * c[2], c[1]];
    }
    var ps = (2 * W + Math.PI * o.r) * o.pen / (o.paso + 2 * o.r),
      ZM = z;
    function ladera(x, zz) {
      var zq = zz - o.paso / 2,
        ce = ZM + 16,
        so = zq - ce,
        y = ps * (zq < -14 ? -14 : so > 0 ? ce + 22 * (1 - Math.exp(-so / 22)) - 0.16 * so : zq) + Math.max(0, Math.abs(x) - W - 14) * 0.10 * Math.sin(zz / 31 + x / 40);
      return y + 5.5 * (C.fbm(x * 0.022 + 4, zz * 0.022, 4) - 0.45) + o.rug * (C.fbm(x * 0.16, zz * 0.16 + 5, 4) - 0.45) * 1.6;
    }
    function ALTO(x, zz) {
      var c = cerca(x, zz),
        y = ye(c[1]);
      if (c[0] < MED) return y - 0.010 * c[0];
      var w = suave(MED + 0.9, MED + 7.5, c[0]);
      return lerp(y - 0.05 - 0.10 * suave(MED, MED + 0.9, c[0]), ladera(x, zz), w);
    }
    function en(s, d) {
      var q = TR[0],
        k;
      for (k = 0; k < TR.length; k++) if (s >= TR[k].s) q = TR[k];
      var t = s - q.s,
        p,
        n;
      if (q.c) {
        var an = t / o.r;
        p = [q.c[0] + q.l * Math.sin(an) * o.r, q.c[1] - Math.cos(an) * o.r];
        n = [Math.sin(an), -Math.cos(an) * q.l];
      } else {
        p = [q.a[0] + q.d[0] * t, q.a[1] + q.d[1] * t];
        n = [q.d[1], -q.d[0]];
      }
      return [p[0] + n[0] * (d || 0), p[1] + n[1] * (d || 0)];
    }
    var V = {
      id: id,
      ALTO: ALTO,
      EJE: EJE,
      en: en,
      LARGO: S,
      S0: S0,
      Z1: ZM,
      ps: ps,
      TR: TR
    };
    V.p3 = function (s, d, y) {
      var q = en(s, d);
      return [q[0], ye(s) + (y || 0), q[1]];
    };
    V.rum = function (s) {
      var a = en(s - 0.5),
        b = en(s + 0.5);
      return Math.atan2(b[0] - a[0], b[1] - a[1]);
    };
    V.tramo = function (k) {
      return TR[k].s;
    };
    V.lugar = function (m) {
      return Object.assign({
        alto: ALTO,
        eje: EJE,
        centro: [0, 0],
        rumbo: 0,
        largo: [-46, ZM + 46],
        ancho: [-W - 40, W + 40],
        paso: 0.72,
        lejos: 1300,
        suelo: 'pista',
        medio: MED,
        siega: o.siega || 0,
        espejo: 0,
        pianoL: false,
        pianoR: false,
        asfalto: o.asfalto,
        arena: o.tierra,
        arena2: o.tierra2
      }, m || {});
    };
    V.libre = function (a) {
      return function (x, zz) {
        return cerca(x, zz)[0] < MED + a;
      };
    };
    V.pon = function (ob, n, f, m) {
      P.pon(ob, id + n, f, null, m);
    };
    V.pintura = function (ob) {
      V.pon(ob, 'raya', function () {
        var L = [];
        [[-0.13, 0xF2B705, 0.11], [0.13, 0xF2B705, 0.11], [-3.10, 0xECE8DE, 0.12], [3.10, 0xECE8DE, 0.12]].forEach(function (q) {
          var p = [];
          for (var s = 2; s < S - 2; s += 1.2) p.push(en(s, q[0]));
          L.push({
            geo: C.cinta(ALTO, p, q[2], q[1], {
              paso: 1.2,
              y: 0.035
            }),
            color: q[1]
          });
        });
        return C.juntar(L);
      }, {
        linea: 0,
        sombra: false
      });
    };
    // las defensas de metal: por afuera de cada codo y del lado del barranco
    V.barandas = function (ob) {
      V.pon(ob, 'def', function () {
        var m = new C.Malla(),
          c = col(0xC4C9CC),
          d0 = MED + 0.75;
        TR.forEach(function (q, k) {
          var ant = null,
            l = q.c ? q.l : TR[k + 1] && TR[k + 1].c ? TR[k + 1].l : TR[k - 1] ? -TR[k - 1].l : 1;
          var ld = q.c ? 1 : l;
          for (var t = 0; t <= q.L + 0.01; t += 2) {
            var s = q.s + t,
              e = en(s, (q.c ? 1 : ld) * d0),
              y = ALTO(e[0], e[1]),
              p = [e[0], y, e[1]];
            if (ant) {
              [0.50, 0.68].forEach(function (h) {
                m.viga(add(ant, [0, h, 0]), add(p, [0, h, 0]), 0.06, 0.03, c, 3, [0, 1, 0]);
              });
            }
            m.viga(add(p, [0, -0.4, 0]), add(p, [0, 0.72, 0]), 0.05, 0.05, col(0x7C8084), 3, [0, 0, 1]);
            ant = p;
          }
        });
        return m.geo();
      }, {
        linea: 0.0011
      });
    };
    // quien sube en bici: s: metros desde el primer codo de abajo
    V.rueda = function (q) {
      q = Object.assign({
        s: 0,
        v: 5,
        cad: 1.1,
        d: 1.7
      }, q || {});
      var B = C.ciclista(Object.assign({}, q, {
          ruta: function (x) {
            return en(q.s + x, q.d);
          },
          suelo: ALTO
        })),
        R = {
          p: function (u) {
            return C.pedalea(u, B);
          },
          s: function (u) {
            return q.s + q.v * u;
          },
          o: function (u) {
            return C.pedalea(u, B).o;
          },
          pose: function (u) {
            return C.pedalea(u, B).pose;
          },
          bici: function (ob, u, n, cs) {
            C.ponBici(ob, n, C.pedalea(u, B), cs);
          },
          junto: function (u, v) {
            var p = C.pedalea(u, B),
              a = p.rum;
            return [p.o[0] + Math.cos(a) * v[0] + Math.sin(a) * v[2], p.o[1] + v[1], p.o[2] - Math.sin(a) * v[0] + Math.cos(a) * v[2]];
          }
        };
      return R;
    };
    return V;
  };
})(window);
