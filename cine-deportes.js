/* GENERADO por compilar.js desde cine-deportes.jsx — no editar a mano. */
/* ============================================================
   CINE-DEPORTES — agrega a window.CINE otras maneras de moverse: subir en cuatro patas, agarrarse de una soga o
   de una baranda, nadar crol, pedalear, manejar sentado y estar acostado. Cada una es una funcion pura de t que
   devuelve la pose del esqueleto (cine3d.jsx). Manos y pies se apoyan en un punto del mundo y no patinan.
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
    mez = ve.mez;

  // un apoyo que se planta y se suelta: c ciclos; d parte apoyada; en(k) -> donde apoya en el ciclo k
  function plantado(c, d, en, alza, N) {
    var k = Math.floor(c),
      f = c - k;
    if (f < d) return {
      p: en(k),
      f: f,
      k: k,
      ap: true,
      u: f / d
    };
    var u = (f - d) / (1 - d),
      h = u * u * (3 - 2 * u),
      a = en(k),
      b = en(k + 1);
    return {
      p: add(mez(a, b, h), mul(N, alza * Math.sin(Math.PI * Math.pow(u, 0.85)))),
      f: f,
      k: k,
      ap: false,
      u: u
    };
  }

  /* ---------------- en cuatro patas, cuesta arriba (hacia +z) ----------------
     G: { v (metros por segundo en horizontal), f, d, x o senda(z) -> x, z, suelo, alto (pelvis sobre la ladera), tronco (grados sobre la ladera),
          mira, pega(x, z) -> punto (los nudos de la red), sacude } */
  var GATEA = {
    v: 0.62,
    f: 1.05,
    d: 0.62,
    x: 0,
    z: 0,
    fase: 0,
    alto: 0.60,
    tronco: -10,
    adel: 0.55,
    atras: -0.16,
    anchoM: 0.23,
    anchoP: 0.14,
    alzaM: 0.15,
    alzaP: 0.12,
    mira: 0,
    cansa: 0
  };
  function ladera(G, z) {
    var x = G.senda ? G.senda(z) : G.x,
      y = G.suelo(x, z),
      th = Math.atan2(G.suelo(x, z + 0.4) - G.suelo(x, z - 0.4), 0.8);
    return {
      p: [x, y, z],
      th: th,
      S: [0, Math.sin(th), Math.cos(th)],
      N: [0, Math.cos(th), -Math.sin(th)]
    };
  }
  function gateador(o) {
    return Object.assign({}, GATEA, o);
  }
  function gatea(t, G) {
    var zc = G.z + G.v * t,
      L = ladera(G, zc),
      S = L.S,
      N = L.N,
      c0 = G.f * t + G.fase,
      th = L.th / G2R,
      ct = Math.cos(L.th),
      cs = G.cansa || 0;
    var en = function (o, off, lado, alt, esMano) {
      return function (k) {
        var tm = (k + G.d / 2 - G.fase - o) / G.f,
          z = G.z + G.v * tm + off * ct,
          x = (G.senda ? G.senda(z) : G.x) + lado;
        if (G.pega) {
          var q = G.pega(x, z),
            M = ladera(G, q[2]);
          return add(q, mul(M.N, esMano ? 0.035 : alt - 0.02));
        }
        var M2 = ladera(G, z);
        return add([x, G.suelo(x, z), z], mul(M2.N, alt));
      };
    };
    var mL = plantado(c0, G.d, en(0, G.adel, G.anchoM, 0.034, true), G.alzaM, N),
      mR = plantado(c0 + 0.5, G.d, en(0.5, G.adel, -G.anchoM, 0.034, true), G.alzaM, N);
    var pL = plantado(c0 + 0.56, G.d, en(0.56, G.atras, G.anchoP, 0.105), G.alzaP, N),
      pR = plantado(c0 + 0.06, G.d, en(0.06, G.atras, -G.anchoP, 0.105), G.alzaP, N);
    var w = Math.sin(PI2 * (c0 - 0.08)),
      w2 = Math.cos(PI2 * 2 * (c0 - 0.1)),
      P = 90 - (th + G.tronco),
      o = add(add(L.p, mul(N, G.alto + 0.018 * w2)), add(mul(S, 0.02 * Math.sin(PI2 * 2 * c0)), [0.028 * w, 0, 0]));
    var pie = function (q) {
        var lev = q.ap ? 14 + 26 * suave(0.55, 1, q.u) : 40 - 26 * suave(0, 1, q.u);
        return {
          p: q.p,
          cab: -th + lev,
          gira: 0,
          punta: Math.max(0, lev - 6)
        };
      },
      mano = function (q, s) {
        return {
          p: q.p,
          polo: norma(add([s * 0.85, 0, 0], add(mul(S, -0.55), mul(N, 0.10)))),
          dedos: norma(add(S, mul(N, -0.06 - (q.ap ? 0 : 0.42 * Math.pow(Math.sin(Math.PI * q.u), 2))))),
          pulgar: [-s, 0, 0]
        };
      };
    var cu = -(62 + 6 * cs) + (G.mira || 0);
    return {
      o: o,
      rumbo: 0,
      pelvis: [P * 0.62, 5 * w, 4 * w],
      abdomen: [P * 0.14 - 4, -5 * w, -5 * w],
      torax: [P * 0.24 + 4, -5 * w, -4 * w],
      cuello: [cu * 0.46, 2 * w, 0],
      cabeza: [cu * 0.54, 3 * w, 3 * w + 4 * cs * Math.sin(t * 2)],
      pieL: Object.assign(pie(pL), {
        polo: norma(add(add(S, mul(N, 0.25)), [0.42, 0, 0]))
      }),
      pieR: Object.assign(pie(pR), {
        polo: norma(add(add(S, mul(N, 0.25)), [-0.42, 0, 0]))
      }),
      brazoL: mano(mL, 1),
      brazoR: mano(mR, -1),
      hombroL: 6,
      hombroR: 6,
      apoyos: {
        mL: mL,
        mR: mR,
        pL: pL,
        pR: pR
      },
      ladera: L
    };
  }
  // cuando apoya cada mano (para el pasto que salta y el sonido): [{ t, p, S, mano }]
  function apoyosDe(G, t0, t1) {
    var r = [];
    [[0, 1, G.adel, G.anchoM], [0.5, -1, G.adel, G.anchoM], [0.56, 1, G.atras, G.anchoP], [0.06, -1, G.atras, G.anchoP]].forEach(function (q, i) {
      for (var k = Math.floor(G.f * t0 + G.fase + q[0]); k <= Math.ceil(G.f * t1 + G.fase + q[0]); k++) {
        var t = (k - G.fase - q[0]) / G.f;
        if (t < t0 || t > t1) continue;
        var z = G.z + G.v * (t + G.d / 2 / G.f) + q[2] * 0.85,
          x = (G.senda ? G.senda(z) : G.x) + q[1] * q[3];
        r.push({
          t: t,
          t1: t + G.d / G.f,
          p: [x, G.suelo(x, z), z],
          mano: i < 2,
          sem: k * 4 + i
        });
      }
    });
    return r;
  }

  /* ---------------- las manos en una soga, una baranda o los muslos, mientras camina ----------------
     o: { linea(lado, z) -> punto, f, d, adel, alza, fase, manos: 'dos' | 'L' | 'R', junta (las dos en la misma soga) } */
  // donde va la muneca para que el PUNO (no la muneca) cierre sobre un punto
  function empuna(q, dedos, pulgar, s, lejos) {
    var Y = mul(norma(dedos), -1),
      X = norma(cruz(Y, pulgar));
    return add(q, add(mul(Y, lejos == null ? 0.082 : lejos), mul(X, s * 0.034)));
  }
  function agarrado(p, t, A, o) {
    o = Object.assign({
      f: A.f,
      d: 0.62,
      adel: 0.42,
      alza: 0.10,
      fase: A.fase || 0
    }, o);
    var c0 = o.f * t + o.fase,
      z0 = A.z || 0,
      F = null;
    [['L', 1, 0.5], ['R', -1, 0]].forEach(function (q) {
      if (o.manos && o.manos !== 'dos' && o.manos !== q[0]) return;
      var en = function (k) {
          var tm = (k + o.d / 2 - o.fase - q[2]) / o.f;
          return o.linea(q[1], z0 + A.v * tm + o.adel);
        },
        r = plantado(c0 + q[2], o.d, en, o.alza, [0, 1, 0]),
        a = o.linea(q[1], r.p[2] - 0.2),
        b = o.linea(q[1], r.p[2] + 0.2),
        d = norma(sub(b, a));
      var dd = norma(o.dedos ? o.dedos(q[1], d) : add(mul(d, 0.35), [-q[1] * 0.9, -0.15, 0])),
        pu = norma(o.pulgar ? o.pulgar(q[1], d) : d);
      if (o.empuna !== false) {
        dd = norma(sub(dd, mul(d, dot(dd, d) * 0.85)));
        pu = norma(add(d, mul(pu, 0.15)));
      } // los dedos cruzan la soga, el pulgar va a lo largo
      p['brazo' + q[0]] = {
        p: add(o.empuna === false ? r.p : empuna(r.p, dd, pu, q[1]), o.corre || [0, 0, 0]),
        polo: o.polo ? o.polo(q[1]) : [q[1] * 0.75, -0.8, -0.35],
        dedos: dd,
        pulgar: pu
      };
    });
    return p;
  }

  /* ---------------- crol ----------------
     N: { v, f (brazadas dobles por segundo), x, z, nivel(x, z, t) -> altura del agua, respira: 1 izq | -1 der | 0, hundido } */
  var NADA = {
    v: 1.45,
    f: 0.72,
    x: 0,
    z: 0,
    fase: 0,
    hundido: 0.115,
    frente: 0.0,
    rolido: 34,
    patada: 0.14,
    respira: 1,
    cada: 1
  };
  function nadador(o) {
    return Object.assign({}, NADA, o);
  }
  var BRY = [[0, 0.50], [0.10, 0.545], [0.22, 0.44], [0.36, 0.10], [0.50, -0.26], [0.60, -0.44], [0.70, -0.30], [0.80, 0.02], [0.90, 0.34], [1, 0.50]],
    BRZ = [[0, 0.02], [0.10, -0.08], [0.22, -0.30], [0.36, -0.47], [0.50, -0.36], [0.60, -0.02], [0.70, 0.20], [0.80, 0.25], [0.90, 0.17], [1, 0.02]],
    BRX = [[0, 0.0], [0.10, 0.02], [0.22, 0.03], [0.36, -0.10], [0.50, -0.02], [0.60, 0.09], [0.70, 0.20], [0.80, 0.24], [0.90, 0.12], [1, 0.0]];
  function nada(t, N) {
    var c0 = N.f * t + N.fase,
      z = N.z + N.v * t + 0.03 * Math.sin(PI2 * 2 * c0),
      niv = N.nivel || function () {
        return 0;
      },
      h0 = (niv(N.x, z, t) * 2 + niv(N.x, z + 0.3, t) + niv(N.x, z - 0.4, t)) / 4,
      h1 = (niv(N.x, z + 0.75, t) + niv(N.x, z + 0.45, t)) / 2,
      inc = Math.atan2(h1 - N.frente - (h0 - N.hundido), 0.6),
      ro = N.rolido * Math.cos(PI2 * (c0 - 0.10)) * G2R;
    var Y = [0, Math.sin(inc), Math.cos(inc)],
      U = [0, Math.cos(inc), -Math.sin(inc)],
      X0 = [1, 0, 0],
      X = add(mul(X0, Math.cos(ro)), mul(U, -Math.sin(ro))),
      Z = cruz(X, Y);
    // boca abajo: el frente mira al fondo; la izquierda del que nada queda en +x
    var o = [N.x, h0 - N.hundido, z],
      loc = function (x, y, zz) {
        return add(o, add(add(mul(X, x), mul(Y, y)), mul(Z, zz)));
      };
    var pie = function (s, f) {
      var k = Math.sin(PI2 * (c0 * 3 + f)),
        kk = Math.cos(PI2 * (c0 * 3 + f));
      return {
        p: loc(s * 0.075, -0.835 + 0.02 * Math.abs(k), 0.02 + N.patada * k),
        cab: 58 + 14 * kk,
        gira: -s * 12,
        punta: 0,
        polo: Z
      };
    };
    var pose = {
      o: o,
      ejes: {
        X: X,
        Y: Y,
        Z: Z
      },
      pelvis: [0, 0, 0],
      abdomen: [-3, 4 * Math.sin(PI2 * c0), 0],
      torax: [-5, 6 * Math.sin(PI2 * c0), 0],
      pieL: pie(1, 0),
      pieR: pie(-1, 0.5),
      hombroL: 12,
      hombroR: 12
    };
    // la cabeza mira al fondo y sale a respirar por un lado cuando ese brazo vuelve
    var cr = c0 - (N.respira > 0 ? 0 : 0.5),
      fr = cr - Math.floor(cr),
      re = (N.respira ? 1 : 0) * suave(0.48, 0.62, fr) * (1 - suave(0.80, 0.95, fr)) * (Math.floor(cr) % N.cada === 0 ? 1 : 0),
      gi = (N.respira > 0 ? 1 : -1) * re * 70 + (1 - re) * ro / G2R * 0.75;
    pose.cuello = [-10 - 6 * re, gi * 0.42, 0];
    pose.cabeza = [-16 - 4 * re, gi * 0.58, 0];
    pose.boca = re;
    var F = C.esqueleto(pose);
    [['L', 1, 0], ['R', -1, 0.5]].forEach(function (q) {
      var c = c0 + q[2],
        h = F['hombro' + q[0]].o,
        ex = q[1],
        f = c - Math.floor(c),
        w = add(h, add(add([ex * curva(BRX, f), 0, 0], mul(Y, curva(BRY, f))), mul(U, curva(BRZ, f)))),
        rec = suave(0.55, 0.68, f) * (1 - suave(0.9, 1, f));
      var pol = norma(add(add([ex * lerp(0.7, 0.55, rec), 0, 0], mul(U, lerp(0.55, 1.1, rec))), mul(Y, lerp(0.25, -0.15, rec))));
      pose['brazo' + q[0]] = {
        p: w,
        polo: pol,
        dedos: null
      };
      pose['hombro' + q[0]] = 10 + 14 * suave(0.75, 1, f) + 14 * (1 - suave(0.1, 0.3, f));
    });
    pose.fase = c0;
    return pose;
  }
  // las entradas de las manos entre t0 y t1 (para la espuma): [{ t, p, lado }]
  function brazadas(N, t0, t1) {
    var r = [],
      niv = N.nivel || function () {
        return 0;
      };
    [[0, 1], [0.5, -1]].forEach(function (q) {
      for (var k = Math.floor(N.f * t0 + N.fase + q[0]); k <= Math.ceil(N.f * t1 + N.fase + q[0]); k++) {
        var t = (k - N.fase - q[0]) / N.f;
        if (t < t0 || t > t1) continue;
        var z = N.z + N.v * t + 1.02,
          x = N.x + q[1] * 0.18;
        r.push({
          t: t,
          p: [x, niv(x, z, t), z],
          lado: q[1],
          sem: k * 2 + (q[0] ? 1 : 0)
        });
      }
    });
    return r;
  }

  /* ---------------- pedalear (la bici de cine-maquinas.jsx: origen en el suelo bajo la caja del pedal, adelante +z) ----------------
     B: { v (m/s), cad (vueltas de pedal por segundo), x | ruta, z, suelo, parado 0..1, agacha 0..1, acople (manos en los acoples) } -> { pose, bici: M, rueda, pedal } */
  var CAJA = [0, 0.27, 0],
    BIELA = 0.172,
    RUEDA = 0.335;
  function ciclista(o) {
    return Object.assign({
      v: 9,
      cad: 1.35,
      x: 0,
      z: 0,
      fase: 0,
      parado: 0,
      agacha: 0.6,
      acople: false,
      balancea: 1,
      suelo: function () {
        return 0;
      }
    }, o);
  }
  function pedalea(t, B) {
    var s = B.v * t,
      q = function (s) {
        return B.ruta ? B.ruta(s) : [B.x, B.z + s];
      },
      p = q(s),
      a = q(s - 0.5),
      b = q(s + 0.5),
      rum = Math.atan2(b[0] - a[0], b[1] - a[1]),
      ya = B.suelo(a[0], a[1]),
      yb = B.suelo(b[0], b[1]),
      pen = Math.atan2(yb - ya, 1),
      y = (ya + yb) / 2,
      a2 = q(s - 3),
      b2 = q(s + 3),
      cur = Math.atan2(b2[0] - b[0], b2[1] - b[1]) - Math.atan2(a[0] - a2[0], a[1] - a2[1]);
    while (cur > Math.PI) cur -= PI2;
    while (cur < -Math.PI) cur += PI2;
    var ph = PI2 * (B.cad * t + B.fase),
      par = B.parado,
      lad = (par * 8.5 * Math.sin(ph) + 0.7 * Math.sin(ph)) * G2R * B.balancea - clamp(cur * B.v * B.v / 9.8 / 5 * 0.9, -0.6, 0.6);
    var Z = [Math.sin(rum) * Math.cos(pen), Math.sin(pen), Math.cos(rum) * Math.cos(pen)],
      X0 = [Math.cos(rum), 0, -Math.sin(rum)],
      Y0 = cruz(Z, X0),
      X = add(mul(X0, Math.cos(lad)), mul(Y0, Math.sin(lad))),
      Y = cruz(Z, X),
      o = [p[0], y, p[1]],
      w = function (v) {
        return add(o, add(add(mul(X, v[0]), mul(Y, v[1])), mul(Z, v[2])));
      },
      d = function (v) {
        return add(add(mul(X, v[0]), mul(Y, v[1])), mul(Z, v[2]));
      };
    // el cuerpo no se ladea tanto como la bici cuando va parado
    var ag = B.agacha,
      cx = 0.018 * Math.sin(ph) * (1 + 2.2 * par),
      oP = lerp3([cx, 1.035, -0.185], [cx * 0.6 - 0.0, 1.13 + 0.02 * Math.cos(ph * 2), 0.06], par),
      incl = lerp(34 + 24 * ag, 40, par),
      PO = w(oP);
    if (par > 0) PO = add(PO, mul(X0, -Math.sin(lad) * 0.55 * par));
    var pie = function (s, f) {
      var g = ph + f,
        c = Math.cos(g),
        se = Math.sin(g),
        ped = [s * 0.118, CAJA[1] + BIELA * c, CAJA[2] + BIELA * se],
        cab = 14 + 13 * Math.cos(g + 1.9) + 4 * par,
        r = cab * G2R,
        ank = add(ped, [0, 0.022 + 0.088 * Math.cos(r) + 0.115 * Math.sin(r), -0.115 * Math.cos(r) + 0.088 * Math.sin(r)]);
      return {
        p: w(ank),
        cab: cab,
        punta: 0,
        gira: s * 3,
        polo: norma(add(d([s * 0.10, 0.45, 1]), [0, 0, 0]))
      };
    };
    var pose = {
      o: PO,
      ejes: {
        X: norma(mez(X0, X, 0.5)),
        Y: Y0,
        Z: Z
      },
      pelvis: [incl * 0.62, 2 * Math.sin(ph), 1.6 * Math.sin(ph) * (1 + par)],
      abdomen: [incl * 0.3, 0, -1 * Math.sin(ph)],
      torax: [incl * 0.38, -2 * Math.sin(ph), -2 * Math.sin(ph) * (1 + par)],
      pieL: pie(1, 0),
      pieR: pie(-1, Math.PI),
      hombroL: 6,
      hombroR: 6
    };
    var ne = incl * 1.3 - 8 - (B.mira || 0);
    pose.cuello = [-ne * 0.42, 0, 0];
    pose.cabeza = [-ne * 0.42, 0, 1.5 * Math.sin(ph) * par];
    [['L', 1], ['R', -1]].forEach(function (q) {
      var s = q[1],
        m = B.acople ? [s * 0.062, 1.045, 0.70] : par > 0.5 || ag < 0.75 ? [s * 0.205, 0.995, 0.50] : [s * 0.205, 0.875, 0.485];
      pose['brazo' + q[0]] = B.acople ? {
        p: w(m),
        polo: d([s * 0.25, -1, -0.1]),
        dedos: d([-s * 0.25, 0.15, 1]),
        pulgar: d([-s * 0.4, 1, 0])
      } : {
        p: w(m),
        polo: d([s * 0.85, -0.5, -0.35]),
        dedos: d([-s * 0.16, -0.42, 1]),
        pulgar: d([-s * 0.85, 0.5, 0.15])
      };
    });
    return {
      pose: pose,
      M: C.Me(o, X, Y, Z),
      pedal: ph,
      rueda: s / RUEDA,
      X: X,
      Y: Y,
      Z: Z,
      o: o,
      w: w,
      d: d,
      pen: pen,
      rum: rum
    };
  }
  function lerp3(a, b, k) {
    return mez(a, b, k);
  }

  /* ---------------- sentado al volante: en los ejes de la maquina ----------------
     S: { asiento: [x, y, z] de la pelvis, recuesta (grados hacia atras), volante: { c, incl, r }, gira (grados del volante), pies: [x, y, z], polo } , maquina: { o, X, Y, Z } */
  function maneja(S, M, o) {
    o = o || {};
    var w = function (v) {
        return add(M.o, add(add(mul(M.X, v[0]), mul(M.Y, v[1])), mul(M.Z, v[2])));
      },
      d = function (v) {
        return add(add(mul(M.X, v[0]), mul(M.Y, v[1])), mul(M.Z, v[2]));
      },
      g = (o.gira || 0) * G2R,
      vi = S.volante.incl * G2R,
      vx = [1, 0, 0],
      vy = [0, Math.cos(vi), -Math.sin(vi)],
      vz = [0, Math.sin(vi), Math.cos(vi)],
      r = S.volante.r,
      fz = o.fuerza || [0, 0],
      mir = o.mira || [0, 0];
    var pose = {
      o: w(S.asiento),
      ejes: M,
      pelvis: [-S.recuesta * 0.75, 0, 0],
      abdomen: [-S.recuesta * 0.1 + fz[1] * 2, 0, fz[0] * 2],
      torax: [-S.recuesta * 0.15 + 8 + fz[1] * 3, mir[1] * 0.12, fz[0] * 3],
      cuello: [S.recuesta * 0.42 - 6 + mir[0] * 0.4 + fz[1] * 4, mir[1] * 0.35, fz[0] * 7],
      cabeza: [S.recuesta * 0.42 - 4 + mir[0] * 0.6 + fz[1] * 4, mir[1] * 0.5, fz[0] * 6]
    };
    [['L', 1], ['R', -1]].forEach(function (q) {
      var s = q[1],
        a = g,
        x = s * r * Math.cos(a),
        y = s * r * Math.sin(a) * -1 * -1,
        p = add(add(add(S.volante.c, mul(vx, x)), mul(vy, y)), mul(vz, -0.012)),
        tan = add(mul(vx, -Math.sin(a)), mul(vy, Math.cos(a)));
      pose['brazo' + q[0]] = {
        p: w(add(p, add(mul(vz, -0.055), [s * 0.02, 0, 0]))),
        polo: d([s * 0.8, -0.75, -0.2]),
        dedos: d(add(vz, [-s * 0.35, 0, 0])),
        pulgar: d(add(tan, [-s * 0.25, 0, 0]))
      };
      pose['pie' + q[0]] = {
        p: w([s * S.pies[0], S.pies[1], S.pies[2] + (s > 0 ? 0 : 0.03) * (o.pedal || 0)]),
        cab: S.pieCab == null ? -52 : S.pieCab,
        gira: s * 4,
        polo: d(S.polo ? [s * S.polo[0], S.polo[1], S.polo[2]] : [s * 0.35, 1, 0.1])
      };
      pose['hombro' + q[0]] = 5;
    });
    return pose;
  }

  /* ---------------- tirado de espaldas, rendido: respira hondo ---------------- */
  function acostado(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      resp: 0.62,
      k: 1
    }, o || {});
    var a = o.rumbo * G2R,
      Y = [Math.sin(a), 0, Math.cos(a)],
      Z = [0, 1, 0],
      X = cruz(Y, Z),
      r = Math.sin(t * PI2 * o.resp),
      w = function (x, y, z) {
        return add(add(o.p, [0, z, 0]), add(mul(X, x), mul(Y, y)));
      };
    return {
      o: w(0, 0, 0.115),
      ejes: {
        X: X,
        Y: Y,
        Z: Z
      },
      pelvis: [0, 0, 0],
      abdomen: [-2 - 3 * r, 0, 0],
      torax: [1 - 3 * r, 0, 0],
      cuello: [6, 0, 0],
      cabeza: [4 + 2 * r, o.mira || 0, 0],
      pieL: {
        p: w(0.30, -0.80, 0.075),
        cab: 28,
        gira: 30,
        polo: norma([X[0] * 0.5, 1, X[2] * 0.5])
      },
      pieR: {
        p: w(-0.17, -0.40, 0.09),
        cab: 0,
        gira: -8,
        polo: [0, 1, 0]
      },
      brazoL: {
        p: w(0.62, 0.62, 0.045),
        polo: [0, 0.2, 0],
        dedos: norma(add(mul(X, 0.8), mul(Y, 0.6))),
        pulgar: Y
      },
      brazoR: {
        p: w(-0.13, 0.30, 0.235 + 0.018 * r),
        polo: norma(add(mul(X, -1), [0, 0.1, 0])),
        dedos: norma(add(X, mul(Y, 0.35))),
        pulgar: Y
      },
      hombroL: 8,
      hombroR: 2
    };
  }
  Object.assign(C, {
    plantado: plantado,
    gateador: gateador,
    gatea: gatea,
    ladera: ladera,
    apoyosDe: apoyosDe,
    agarrado: agarrado,
    empuna: empuna,
    nadador: nadador,
    nada: nada,
    brazadas: brazadas,
    ciclista: ciclista,
    pedalea: pedalea,
    maneja: maneja,
    acostado: acostado,
    BICI: {
      caja: CAJA,
      biela: BIELA,
      rueda: RUEDA
    }
  });
})(window);
