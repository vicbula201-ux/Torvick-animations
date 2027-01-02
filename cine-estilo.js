/* GENERADO por compilar.js desde cine-estilo.jsx — no editar a mano. */
/* ============================================================
   CINE-ESTILO — EL ESTILO DE TORVICK desde enero de 2026 (Victor lo aprobo con el video de la UFC: "de ahora en adelante").
   Todo video nuevo del estilo cine se arma con esto; la receta esta en docs/3d.md ("El estilo de Torvick") y
   herramientas/ritmo.js dice si un video la cumple. Referencias: ufc-3d.jsx, buceo-3d.jsx.
     C.camViva(p, m, p2, m2, fov, { r, hits, mano, ap, entra, lin })   camara en mano que empuja, ladea y tiembla en los golpes
     C.girando([r, angulo, y], [r, angulo, y], m0, m1, fov, { c, r })  camara que rodea un punto
     C.conVida(cam, { hits, mano, entra })                              lo mismo para una camara ya hecha
     C.lento(a, u0, u1, d, v) -> { tau, aT }                            camara lenta en el impacto (aT: segundo de video de cada momento)
     C.camaras(pone, a, b, nombre, q, [[segundo, cam, mas], ...])       la misma accion vista por varias camaras, sin que se reinicie
     C.solLado(cam, grados, alto)                                       la luz principal entra de costado a la camara (52 grados)
     C.contraluz(F, camara, { k, color, lado, alto })                   el filo de luz que despega a Tor del fondo
     C.gotas(e, u, cuando, p, { n, color, v })                          lo que salta en un impacto: sudor, agua, arena
     C.rayosSol(e, v, t, { ... })                                       haces de luz que caen por el aire (ventana, hojas, agua, tribuna)
     C.suenaCortes(Z.TOMAS, lista, k)                                   un whoosh suave en cada corte que no tenga el suyo
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    ve = global.CINET.vec,
    add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    norma = ve.norma,
    mez = ve.mez,
    lerp = C.lerp,
    suave = C.suave,
    azar = C.azar,
    G2R = C.G2R;

  // el tiron de la camara en un golpe: u segundos de la accion, hits: cuando pega cada uno
  function tiembla(u, hits) {
    var x = 0;
    (hits || []).forEach(function (w) {
      var z = u - w;
      if (z >= 0 && z < 0.4) x += Math.exp(-z * 11) * Math.sin(z * 58);
    });
    return C.clamp(x, -1.2, 1.2);
  }
  function arma(p, m, f, e, t, u, o, s) {
    var h = C.mano(t, o.mano == null ? 0.018 : o.mano, s),
      x = tiembla(u, o.hits) * (o.fuerza == null ? 1 : o.fuerza),
      c = add(p, add(h, [0.035 * x, 0.045 * x, 0])),
      r = o.r || [0, 0];
    return {
      p: c,
      m: add(m, [0, 0.03 * x, 0]),
      fov: f - 1.6 * Math.abs(x),
      rola: lerp(r[0], r[1], e) + 1.2 * x,
      foco: o.foco || ve.largo(sub(c, m)),
      ap: o.ap == null ? 0.0045 : o.ap,
      libre: true
    };
  }
  // cada corte entra con un empujoncito (o.entra, en grados de lente): el plano nace moviendose
  function empuje(q, o) {
    return (o.entra == null ? 2.2 : o.entra) * Math.exp(-q * 9);
  }
  C.camViva = function (p, m, p2, m2, f, o) {
    o = o || {};
    var s = Math.abs(p[0] * 7 + p[2] * 3) + 1;
    return function (q, t, u) {
      var e = o.lin ? q : suave(-0.08, 1.08, q),
        A = Array.isArray(f) ? lerp(f[0], f[1], e) : f;
      return arma(mez(p, p2 || p, e), mez(m, m2 || m, e), A + empuje(q, o), e, t, u, o, s);
    };
  };
  C.girando = function (A, B, m0, m1, f, o) {
    o = o || {};
    var c = o.c || [0, 0, 0];
    return function (q, t, u) {
      var e = o.lin ? q : suave(-0.06, 1.06, q),
        r = lerp(A[0], B[0], e),
        g = lerp(A[1], B[1], e) * G2R;
      return arma(add(c, [Math.sin(g) * r, lerp(A[2], B[2], e), Math.cos(g) * r]), mez(m0, m1 || m0, e), (Array.isArray(f) ? lerp(f[0], f[1], e) : f) + empuje(q, o), e, t, u, o, A[1]);
    };
  };
  // a cualquier camara le pone vida: mano, el empujoncito de entrada y el tiron en cada golpe
  C.conVida = function (cam, o) {
    o = o || {};
    return function (q, t, u, F, to) {
      var c = cam(q, t, u, F, to),
        x = tiembla(u, o.hits) * (o.fuerza == null ? 1 : o.fuerza),
        h = C.mano(t, o.mano == null ? 0.012 : o.mano, 5);
      return Object.assign({}, c, {
        p: add(c.p, add(h, [0.045 * x, 0.055 * x, 0])),
        m: add(c.m, [0, 0.03 * x, 0]),
        fov: (c.fov || 46) + empuje(q, o) - 1.6 * Math.abs(x),
        rola: (c.rola || 0) + 1.2 * x
      });
    };
  };
  // la accion corre normal hasta u1, va a v de velocidad durante d segundos de video y sigue
  C.lento = function (a, u0, u1, d, v) {
    var s1 = u1 - u0,
      u2 = u1 + d * v;
    return {
      tau: function (t) {
        var x = t - a;
        return x < s1 ? u0 + x : x < s1 + d ? u1 + (x - s1) * v : u2 + (x - s1 - d);
      },
      aT: function (u) {
        return a + (u < u1 ? u - u0 : u < u2 ? s1 + (u - u1) / v : s1 + d + u - u2);
      }
    };
  };
  // L: [[segundo del corte, camara, lo que cambia en ese plano]]; pone(a, b, nombre, opciones) es la toma del video
  C.camaras = function (pone, a, b, n, q, L) {
    var T = [[a, q.cam, {}]].concat(L || []);
    T.forEach(function (x, i) {
      var m = Object.assign({}, q, x[2] || {}, {
        cam: x[1]
      });
      if (!q.tau && !(x[2] && x[2].tau)) m.desde = x[2] && x[2].desde != null ? x[2].desde : (q.desde || 0) + x[0] - a;
      pone(x[0], i < T.length - 1 ? T[i + 1][0] : b, i ? n + ' ' + (i + 1) : n, m);
    });
  };
  // de donde viene la luz: a tantos grados de la camara (52: media cara en sombra; 150: casi contraluz)
  C.solLado = function (cam, lado, alto) {
    var c;
    try {
      c = typeof cam === 'function' ? cam(0.5, 0, 0.5, null) : cam;
    } catch (e) {
      return [0.45, 0.72, 0.53];
    }
    var az = Math.atan2(c.p[0] - c.m[0], c.p[2] - c.m[2]) + (lado == null ? 52 : lado) * G2R,
      el = (alto == null ? 42 : alto) * G2R;
    return norma([Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)]);
  };
  C.contraluz = function (F, c, o) {
    o = o || {};
    var g = F && F.torax ? F.torax.o : c.m,
      d = norma(sub([g[0], 0, g[2]], [c.p[0], 0, c.p[2]])),
      l = [d[2], 0, -d[0]];
    return {
      p: add(g, add(mul(d, o.atras || 2.1), add(mul(l, o.lado == null ? 1.5 : o.lado), [0, o.alto == null ? 1.4 : o.alto, 0]))),
      alcance: o.alcance || 7,
      color: o.color || 0x5C9CFF,
      k: o.k == null ? 8 : o.k
    };
  };
  C.gotas = function (e, u, w, p, o) {
    o = Object.assign({
      n: 24,
      color: [0.92, 0.96, 1],
      v: 1.6,
      tam: 0.0065,
      vida: 0.5,
      sube: 0.3
    }, o || {});
    var x = u - w;
    if (x < 0 || x > o.vida) return;
    for (var i = 0; i < o.n; i++) {
      var a = azar(i * 3 + w) * 6.283,
        b = azar(i * 5 + w) * 2 - 1,
        v = o.v * (0.5 + azar(i * 7 + w));
      e(p[0] + Math.cos(a) * v * x, p[1] + b * 0.6 * v * x - 4.9 * x * x * 0.5 + o.sube * x, p[2] + Math.sin(a) * v * x, o.tam * (0.6 + 0.9 * azar(i * 11)), a, 1.6, 1, i, o.color[0], o.color[1], o.color[2], 0.9 * (1 - x / o.vida));
    }
  };
  // n haces en abanico: salen de arriba (de) y bajan hacia (a); anchos en w, se mecen despacio
  C.rayosSol = function (e, v, t, o) {
    o = Object.assign({
      de: [0, 6, -4],
      a: [0, 0, 1],
      abre: 4,
      n: 6,
      w: [0.12, 0.9],
      color: [1, 0.88, 0.66],
      k: 0.12,
      mece: 0.25
    }, o || {});
    if (!v || !v.der || !C.haz) return;
    for (var i = 0; i < o.n; i++) {
      var s = o.n > 1 ? (i / (o.n - 1) - 0.5) * 2 : 0,
        j = azar(i * 3.7 + (o.sem || 0)) - 0.5;
      C.haz(e, v, [o.de[0] + s * o.abre * (o.cierra == null ? 0.7 : o.cierra) + j, o.de[1], o.de[2] + j * 1.4], [o.a[0] + s * o.abre + o.mece * Math.sin(t * 0.7 + i * 1.9), o.a[1], o.a[2] + 1.2 * j], o.w[0], o.w[1] * (0.7 + 0.6 * azar(i * 5)), o.color, o.k * (0.65 + 0.35 * Math.sin(t * 0.9 + i * 2.3)));
    }
  };
  C.suenaCortes = function (T, L, k) {
    var r = L.slice();
    T.forEach(function (to, i) {
      if (!to.de || L.some(function (q) {
        return q[0] === 'whoosh' && Math.abs(q[1] - to.de) < 0.14;
      })) return;
      r.push(['whoosh', +to.de.toFixed(2), +((k || 0.2) * (i % 2 ? 0.85 : 1)).toFixed(2)]);
    });
    return r.sort(function (a, b) {
      return a[1] - b[1];
    });
  };
})(window);
