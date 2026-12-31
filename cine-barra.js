/* GENERADO por compilar.js desde cine-barra.jsx — no editar a mano. */
/* ============================================================
   CINE · LA BARRA (diciembre de 2026): colgarse, remo invertido, fondos y el muscle up completo
     C.barra(t, { p: centro de la barra, rumbo, k, hombro })   k: 0 colgado .. 1 pecho a la barra .. 2 pecho encima .. 3 brazos estirados arriba
     C.remoInv(t, { p: punto del piso bajo la barra, rumbo, hb, k })   k: 0 brazos estirados .. 1 pecho a la barra (los pies se acomodan solos a la altura hb)
     C.fondo(t, { p, rumbo, hb, k })   en G.paralelas: k 0 abajo .. 1 brazos estirados
     G.barraFija(ob, id, p, ry, alto, { c, ancho })   una barra con sus dos postes
   Se dice donde va el HOMBRO y el cuerpo se acomoda (alHombroEn): asi las manos nunca se sueltan de la barra.
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    ve = global.CINET.vec,
    add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    norma = ve.norma,
    cruz = ve.cruz,
    lerp = C.lerp,
    clamp = C.clamp,
    G2R = C.G2R,
    P = C.pieza;
  var DOS = [['L', 1], ['R', -1]],
    U = [0, 1, 0];
  function pista(K, k) {
    k = clamp(k, 0, K.length - 1);
    var i = Math.min(K.length - 2, Math.floor(k)),
      f = k - i,
      a = K[i],
      b = K[i + 1];
    return a.map(function (x, j) {
      return lerp(x, b[j], f);
    });
  }
  // corre el cuerpo hasta que el punto medio de los hombros quede en H
  function alHombroEn(q, H) {
    var F = C.esqueleto(q),
      m = mul(add(F.brazoL.o, F.brazoR.o), 0.5);
    q.o = add(q.o, sub(H, m));
    return q;
  }

  //          y hombro, z hombro, inclina, codo x,   y,    z,  dedos y,  z,   pies z, doblez, cabeza
  var FASES = [[-0.575, -0.03, 0, 0.85, -1.0, -0.15, 1.0, 0.12, -0.22, 0.10, -6], [0.035, -0.235, -15, 0.75, -1.0, -0.55, 0.95, 0.30, 0.10, 0.10, -8], [0.245, 0.075, 40, 0.60, 0.35, -1.0, -0.20, 1.0, -0.10, 0.10, -22], [0.545, 0.015, 9, 0.45, 0.0, -1.0, -0.62, 0.8, -0.06, 0.02, -4]];
  function barra(t, o) {
    o = Object.assign({
      p: [0, 2.42, 0],
      rumbo: 0,
      k: 0,
      ancho: 0.29,
      hombro: null,
      tiembla: 0,
      patea: 0
    }, o || {});
    var S = C.sitio(o.p, o.rumbo),
      f = pista(FASES, o.k),
      te = 0.004 * o.tiembla * Math.sin(t * 47),
      v = 0.03 * Math.sin(t * 2.1),
      a = f[2],
      ho = o.hombro == null ? lerp(26, 0, clamp(o.k, 0, 1)) : o.hombro;
    var q = {
      o: S.w(0, -1, 0),
      rumbo: o.rumbo,
      pelvis: [a * 0.62, 0, 0],
      abdomen: [a * 0.20, 0, 0],
      torax: [a * 0.18, 0, 0],
      cuello: [f[10] * 0.4, 0, 0],
      cabeza: [f[10] * 0.6, 0, 0],
      hombroL: ho,
      hombroR: ho
    };
    alHombroEn(q, S.w(te, f[0], f[1]));
    var D = S.d(0, 0, 1);
    DOS.forEach(function (n, i) {
      var s = n[1],
        pa = o.patea * Math.sin(t * 9 + i * Math.PI);
      q['pie' + n[0]] = {
        p: add(q.o, add(mul(U, -0.835 + f[9] + 0.10 * Math.abs(pa)), add(mul(S.d(1, 0, 0), s * 0.078), mul(D, f[8] + v + 0.20 * pa)))),
        cab: 40,
        polo: S.d(s * 0.1, -0.1, 1)
      };
      C.agarraBarra(q, n[0], S.w(s * o.ancho, 0, 0), S.d(s * f[3], f[4], f[5]), S.d(0, f[6], f[7]), S.d(-s, 0, 0));
    });
    return q;
  }
  // el cuerpo es una tabla que gira en los talones: arriba la barra toca el pecho, abajo los brazos quedan estirados
  function remoInv(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      hb: 1.0,
      k: 0,
      ancho: 0.31
    }, o || {});
    var S = C.sitio(o.p, o.rumbo),
      L = 1.325,
      TA = 0.085,
      BRAZO = 0.572,
      a1 = Math.asin(clamp((o.hb - 0.115 - TA) / L, 0.05, 0.97)),
      talon = L * Math.cos(a1) - 0.13,
      a0 = a1,
      i;
    for (i = 0; i < 200 && a0 > 0.02; i++) {
      var dz = talon - L * Math.cos(a0),
        dy = o.hb - TA - L * Math.sin(a0);
      if (Math.sqrt(dz * dz + dy * dy) >= BRAZO) break;
      a0 -= 0.005;
    }
    var a = lerp(a0, a1, o.k),
      Y = norma(add(mul(U, Math.sin(a)), mul(S.d(0, 0, 1), -Math.cos(a)))),
      Z = norma(add(mul(U, Math.cos(a)), mul(S.d(0, 0, 1), Math.sin(a)))),
      E = {
        X: cruz(Y, Z),
        Y: Y,
        Z: Z
      },
      tob = S.w(0, TA, talon);
    var q = {
      o: add(tob, mul(Y, 0.855)),
      ejes: E,
      pelvis: [0, 0, 0],
      abdomen: [-2, 0, 0],
      torax: [lerp(-1, -6, o.k), 0, 0],
      cuello: [6, 0, 0],
      cabeza: [lerp(8, 3, o.k), 0, 0],
      hombroL: lerp(10, -4, o.k),
      hombroR: lerp(10, -4, o.k)
    };
    DOS.forEach(function (n) {
      var s = n[1];
      q['pie' + n[0]] = {
        p: add(tob, mul(E.X, s * 0.085)),
        cab: -62,
        gira: s * 6,
        polo: norma(add(Z, mul(E.X, s * 0.08)))
      };
      C.agarraBarra(q, n[0], S.w(s * o.ancho, o.hb, 0), S.d(s * 0.8, -1, 0.25), S.d(0, 1, 0.25), S.d(-s, 0, 0));
    });
    return q;
  }
  function fondo(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      hb: 1.15,
      k: 1,
      ancho: 0.245
    }, o || {});
    var S = C.sitio(o.p, o.rumbo),
      k = o.k,
      a = lerp(27, 6, k),
      q = {
        o: S.w(0, 1, 0),
        rumbo: o.rumbo,
        pelvis: [a * 0.7, 0, 0],
        abdomen: [a * 0.15, 0, 0],
        torax: [a * 0.15, 0, 0],
        cuello: [-a * 0.3, 0, 0],
        cabeza: [-a * 0.4, 0, 0],
        hombroL: lerp(12, -5, k),
        hombroR: lerp(12, -5, k)
      };
    alHombroEn(q, S.w(0, o.hb + lerp(0.235, 0.552, k), lerp(0.10, 0.02, k)));
    DOS.forEach(function (n) {
      var s = n[1];
      q['pie' + n[0]] = {
        p: add(q.o, add(mul(U, -0.66), add(mul(S.d(1, 0, 0), s * 0.07), mul(S.d(0, 0, 1), -0.40)))),
        cab: 52,
        polo: S.d(s * 0.08, -0.6, 1)
      };
      C.agarraBarra(q, n[0], S.w(s * o.ancho, o.hb, 0), S.d(s * 0.40, 0.1, -1), S.d(0, -1, lerp(0.35, 0.05, k)), S.d(0, 0.05, 1));
    });
    return q;
  }
  C.G.barraFija = function (ob, id, p, ry, alto, o) {
    o = o || {};
    var w = o.ancho || 1.5,
      c = o.c || 0x26272B;
    P.pon(ob, id, function () {
      var L = [P.cil(0.017, 0.017, w, 0xC9CED4, 3, [0, alto, 0], [0, 0, 90], 16)];
      [-1, 1].forEach(function (s) {
        L.push(P.cil(0.045, 0.045, alto + 0.09, c, 12, [s * w / 2, (alto + 0.09) / 2, 0], null, 18), P.cil(0.052, 0.052, 0.10, 0xFFC800, 7, [s * w / 2, alto - 0.16, 0], null, 18), P.cil(0.11, 0.11, 0.025, 0x26272B, 0, [s * w / 2, 0.012, 0], null, 20));
      });
      return C.juntar(L);
    }, C.Mt(p, ry || 0), {
      g: 'bfija' + alto + w + c,
      linea: 0.0012
    });
  };
  Object.assign(C, {
    barra: barra,
    remoInv: remoInv,
    fondo: fondo,
    alHombroEn: alHombroEn
  });
})(window);
