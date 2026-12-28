/* GENERADO por compilar.js desde cine-aire.jsx — no editar a mano. */
/* ============================================================
   cine-aire.jsx — el cielo del estilo cine: caida libre, paracaidas, avion de salto, mar de nubes y la tierra desde arriba
   (paracaidismo-3d.jsx, skysurf-3d.jsx). Suma a window.CINE:
     ropa:  modelo.arnes: color (el contenedor en la espalda y las cintas) · modelo.casco: 'cielo' (+ camara: true) · modelo.altimetro
            modelo.asas: color (los rollos de brazos y piernas de donde se agarran las figuras)
     poses: C.caja(t, { p, rumbo, cab, rola, viento, k }) boca abajo, en caja · C.colgado(t, { p, rumbo, mece }) bajo el paracaidas
            C.asa(F, 'brazoL' | 'brazoR' | 'piernaL' | 'piernaR') -> el punto de donde lo agarran · C.agarraA(pose, 'L', punto, k)
     cosas: G.avionSalto(ob, id, M, t, { abierta }) · G.ala(ob, id, M, [colores], t) · G.carrito(ob, id, M) · G.hangar(ob, o)
     cielo: C.cieloAbierto(ob, { y, sem, sinTierra }) · C.vientoDe(e, u, c, o) rayas y jirones que suben · C.bocanada(...)
     luz:   LUZ.altura, LUZ.alturaOro, LUZ.hangar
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
    G = C.G,
    P = C.pieza,
    q0 = K.prim,
    H = K.taller,
    REP = K.REP,
    LUZ = C.LUZ,
    G2R = C.G2R;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    mez = ve.mez,
    norma = ve.norma,
    cruz = ve.cruz,
    caja = P.caja,
    cil = P.cil,
    bola = P.bola,
    torno = P.torno,
    blando = P.blando,
    pon = P.pon,
    U = [0, 1, 0],
    L0 = {
      linea: 0,
      sombra: false
    },
    DOS = [['L', 1], ['R', -1]];
  var cono = q0.cono,
    elip = q0.elip,
    cajaR = q0.cajaR,
    toro = q0.toro,
    dos = H.dos,
    elip0 = H.elip0,
    cas = H.cas,
    campo = K.campo,
    TI = 0x17130F,
    col = C.colorL;
  function tn(c, k) {
    return {
      r: c.r * k,
      g: c.g * k,
      b: c.b * k
    };
  }
  function mzc(a, b, k) {
    return {
      r: lerp(a.r, b.r, k),
      g: lerp(a.g, b.g, k),
      b: lerp(a.b, b.b, k)
    };
  }
  // un cuadrado suelto (cuatro puntos, en contra del reloj vistos desde afuera)
  function cara4(m, a, b, c, d, co, tipo, n) {
    n = n || norma(cruz(sub(b, a), sub(d, a)));
    var i = m.P.length / 3;
    [a, b, c, d].forEach(function (p) {
      m.v(p, n, co, tipo || 0, 1);
    });
    m.cuad(i, i + 1, i + 2, i + 3);
  }

  /* ---------------- la ropa ---------------- */
  var CAM = null;
  function sobre(x, y, z) {
    if (!CAM) CAM = H.camiseta();
    return campo(CAM, x, y, z);
  }
  function tor(f, k) {
    return [{
      h: 'torax',
      k: k || 0.006,
      caja: [-0.25, 0.98, -0.26, 0.25, 1.52, 0.26],
      f: f
    }];
  }
  function cintasP() {
    return tor(function (x, y, z) {
      var a = Math.abs(Math.abs(x) - 0.092 + 0.10 * Math.max(0, y - 1.36)) - 0.021,
        pe = Math.max(Math.abs(y - 1.325) - 0.014, Math.abs(x) - 0.10, -z);
      return Math.max(sobre(x, y, z) - 0.013, Math.min(Math.max(a, 1.00 - y), pe));
    });
  }
  function bolsaP() {
    return [cajaR([0, 1.235, -0.192], [0.128, 0.190, 0.052], 0.042, 'torax', 0.012), cajaR([0, 1.360, -0.196], [0.120, 0.072, 0.058], 0.040, 'torax', 0.016)];
  }
  function tapasP() {
    return [cajaR([0, 1.300, -0.250], [0.062, 0.030, 0.010], 0.009, 'torax', 0.003), cajaR([0, 1.150, -0.243], [0.070, 0.062, 0.011], 0.010, 'torax', 0.003)];
  }
  function manijasP() {
    return [cono([0.086, 1.235, 0.146], [0.086, 1.190, 0.148], 0.0135, 0.0135, 'torax', 0.004), cono([-0.086, 1.235, 0.146], [-0.086, 1.190, 0.148], 0.0135, 0.0135, 'torax', 0.004)];
  }
  function hebiP() {
    return [cajaR([0.030, 1.325, 0.146], [0.017, 0.017, 0.007], 0.004, 'torax', 0.003), toro([0.092, 1.030, 0.118], 0.018, 0.0045, [0, 0, 1], 'torax', 0.003), toro([-0.092, 1.030, 0.118], 0.018, 0.0045, [0, 0, 1], 'torax', 0.003)];
  }
  function piernerasP() {
    var x = REP.cadera[0];
    return dos([{
      h: 'musloL',
      k: 0.004,
      caja: [x - 0.12, 0.76, -0.12, x + 0.12, 0.86, 0.12],
      f: function (a, y, z) {
        var q = Math.sqrt((a - x) * (a - x) + z * z) - 0.0905;
        return Math.max(Math.abs(q) - 0.008, Math.abs(y - 0.812 - 0.25 * (a - x)) - 0.019);
      }
    }]);
  }
  // los rollos para agarrar: por fuera del antebrazo y del muslo hasta la pantorrilla
  function asasP() {
    var a = H.enBrazo(0.02, 0.062, -0.012),
      b = H.enBrazo(0.20, 0.060, -0.012),
      x = REP.cadera[0];
    return dos([cono(a, b, 0.0165, 0.0165, 'brazoL', 0.006), cono([x + 0.098, 0.74, -0.004], [x + 0.084, 0.56, -0.004], 0.0180, 0.0180, 'musloL', 0.006), cono([x + 0.066, 0.44, -0.010], [x + 0.056, 0.27, -0.010], 0.0165, 0.0165, 'piernaL', 0.006)]);
  }
  // el casco abierto: cubre las orejas, con el borde grueso
  function cieloF(x, y, z, g) {
    return Math.min(elip0([0, 1.722, -0.018], [0.124 + g, 0.134 + g, 0.146 + g], x, y, z), Math.max(elip0([0, 1.660, -0.020], [0.121 + g, 0.112 + g, 0.128 + g], x, y, z), z - 0.052));
  }
  function bocaC(x, y, z) {
    var u = x / 0.090,
      v = (y - 1.662) / 0.092;
    return Math.max((Math.sqrt(u * u * u * u + v * v * v * v) - 1) * 0.085, -z);
  }
  function cascoCP() {
    return cas(function (x, y, z) {
      return Math.max(cieloF(x, y, z, 0), -bocaC(x, y, z), 1.590 - y);
    }).map(caja2);
  }
  function cascoCbP() {
    return cas(function (x, y, z) {
      return Math.max(cieloF(x, y, z, 0.0035), -cieloF(x, y, z, -0.016), Math.abs(bocaC(x, y, z)) - 0.0065, 1.588 - y);
    }).map(caja2);
  }
  function cascoCrP() {
    return cas(function (x, y, z) {
      return Math.max(cieloF(x, y, z, 0.0028), Math.abs(x) - 0.022, 0.01 - bocaC(x, y, z), 1.70 - y);
    }).map(caja2);
  }
  function caja2(q) {
    return Object.assign({}, q, {
      caja: [-0.15, 1.56, -0.19, 0.15, 1.88, 0.16]
    });
  }
  function camaraP() {
    return [cajaR([0, 1.872, 0.020], [0.030, 0.012, 0.046], 0.008, 'cabeza', 0.004), cajaR([0, 1.914, 0.024], [0.042, 0.034, 0.055], 0.012, 'cabeza', 0.004), cono([0, 1.914, 0.074], [0, 1.914, 0.116], 0.029, 0.031, 'cabeza', 0.004)];
  }
  function viseraP() {
    return cas(function (x, y, z) {
      var a = cieloF(x, y, z, 0.010);
      return Math.max(a, -a - 0.0075, bocaC(x, y, z) - 0.012);
    }).map(caja2);
  }
  function altiP() {
    return dos([]).concat([Object.assign({}, cono(H.enBrazo(0.452, 0.0, 0.034), H.enBrazo(0.452, 0.0, 0.046), 0.026, 0.026, 'anteL', 0.003))]);
  }
  K.ropa.push(function (o, c, p) {
    if (o.arnes && !o.plumas) {
      var v = o.arnes,
        d = new global.THREE.Color(v).multiplyScalar(0.72).getHex();
      p(bolsaP(), v, 2, 0.0066, {
        sufijo: 'arb'
      });
      p(cintasP(), c.cinta || 0x26282E, 2, 0.0052, {
        sufijo: 'arc'
      });
      p(piernerasP(), c.cinta || 0x26282E, 2, 0.0050, {
        sufijo: 'arp'
      });
      if (!o.lejos) {
        p(tapasP(), d, 2, 0.0040, {
          sufijo: 'art'
        });
        p([manijasP()[0]], 0xE8E8EA, 12, 0.0036, {
          sufijo: 'arm'
        });
        p([manijasP()[1]], 0xD9362B, 12, 0.0036, {
          sufijo: 'arn'
        });
        p(hebiP(), 0xC9CED4, 3, 0.0030, {
          sufijo: 'arh'
        });
      }
    }
    if (o.asas) p(asasP(), o.asas, 2, 0.0050, {
      sufijo: 'asa'
    });
    if (o.casco === 'cielo') {
      p(cascoCP(), c.casco || 0xFFC800, 12, 0.0050, {
        sufijo: 'cie'
      });
      p(cascoCbP(), TI, 0, 0.0040, {
        sufijo: 'cieb'
      });
      if (!o.lejos && c.cascoRaya !== null) p(cascoCrP(), c.cascoRaya || TI, 12, 0.0044, {
        sufijo: 'cier'
      });
      if (o.visera) p(viseraP(), c.visera || 0xCFE6F6, 14, 0.0042, {
        sufijo: 'ciev'
      });
      if (o.camara) p(camaraP(), 0x24262B, 3, 0.0042, {
        sufijo: 'ciec'
      });
    }
    if (o.altimetro) p(altiP(), 0xF4F1EA, 12, 0.0034, {
      sufijo: 'alt'
    });
  });

  /* ---------------- las poses ---------------- */
  function gira(v, eje, a) {
    var c = Math.cos(a),
      s = Math.sin(a),
      d = v[0] * eje[0] + v[1] * eje[1] + v[2] * eje[2];
    return add(add(mul(v, c), mul(cruz(eje, v), s)), mul(eje, d * (1 - c)));
  }
  // boca abajo en caja: la pelvis adelante, brazos en escuadra, rodillas dobladas; el aire le mueve todo
  function cajaL(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      cab: 0,
      rola: 0,
      gira: 0,
      viento: 1,
      fase: 0,
      k: 1,
      abre: 0,
      mira: -26
    }, o || {});
    var f = o.fase,
      vi = o.viento,
      w = function (a, b, h) {
        return a * vi * (Math.sin(t * b + f * 3.1 + h) + 0.4 * Math.sin(t * b * 2.3 + f + h * 2));
      };
    var a = (o.rumbo + w(1.4, 1.7, 0)) * G2R,
      A = [Math.sin(a), 0, Math.cos(a)],
      R = norma(cruz(U, A)),
      c = (o.cab + w(1.6, 2.1, 1)) * G2R,
      Y = gira(A, R, c),
      Zz = gira([0, -1, 0], R, c),
      r = (o.rola + w(2.0, 1.9, 2)) * G2R;
    Zz = gira(Zz, Y, r);
    var X = norma(cruz(Y, Zz)),
      oo = add(o.p, [0, 0.03 * vi * Math.sin(t * 2.2 + f * 2), 0]),
      loc = function (x, y, z) {
        return add(oo, add(add(mul(X, x), mul(Y, y)), mul(Zz, z)));
      },
      dd = function (x, y, z) {
        return norma(add(add(mul(X, x), mul(Y, y)), mul(Zz, z)));
      };
    var q = {
      o: oo,
      ejes: {
        X: X,
        Y: Y,
        Z: Zz
      },
      pelvis: [0, 0, 0],
      abdomen: [-9 + w(1, 5, 3), 0, 0],
      torax: [-9, 0, 0],
      cuello: [-12, 0, 0],
      cabeza: [o.mira * 0.55, o.gira, 0],
      choca: false,
      hombroL: 10,
      hombroR: 10
    };
    DOS.forEach(function (n, i) {
      var s = n[1],
        j = i * 2.1;
      q['pie' + n[0]] = {
        p: loc(s * (0.235 + 0.03 * o.abre) + 0.012 * w(1, 6.1, j), -0.70 + 0.012 * w(1, 5.2, j + 1), -0.36 + 0.018 * w(1, 7.3, j + 2)),
        cab: 48,
        punta: -18,
        polo: dd(s * 0.25, -0.35, 1)
      };
      C.lleva(q, n[0], loc(s * (0.500 + 0.05 * o.abre) + 0.010 * w(1, 6.7, j + 4), 0.640 + 0.012 * w(1, 5.9, j + 5), -0.075 + 0.020 * w(1, 7.9, j + 6)), 1, {
        polo: dd(s, -0.55, 0.12),
        dedos: dd(s * 0.18, 1, -0.10),
        pulgar: dd(-s, 0.2, 0)
      });
    });
    q.loc = loc;
    q.dir = dd;
    return q;
  }
  // toda la pose girada alrededor de un punto (la formacion que sale inclinada por la puerta) y corrida
  function inclina(q, c, eje, grados, mueve) {
    var a = grados * G2R,
      e = norma(eje),
      R = function (v) {
        return v ? gira(v, e, a) : v;
      },
      Q = function (p) {
        return p ? add(add(c, gira(sub(p, c), e, a)), mueve || [0, 0, 0]) : p;
      },
      r = Object.assign({}, q, {
        o: Q(q.o)
      });
    if (q.ejes) r.ejes = {
      X: R(q.ejes.X),
      Y: R(q.ejes.Y),
      Z: R(q.ejes.Z)
    };
    ['pieL', 'pieR', 'brazoL', 'brazoR'].forEach(function (n) {
      var b = q[n];
      if (b && b.p) r[n] = Object.assign({}, b, {
        p: Q(b.p),
        polo: R(b.polo),
        dedos: R(b.dedos),
        pulgar: R(b.pulgar)
      });
    });
    return r;
  }
  // donde lo agarran: el rollo del brazo o de la pierna
  function asa(F, n) {
    var l = n.slice(-1),
      s = l === 'L' ? 1 : -1,
      x = REP.cadera[0];
    if (/^brazo/.test(n)) {
      var a = H.enBrazo(0.11, 0.062, -0.012);
      return C.pegado(F, 'brazo' + l, [s * a[0], a[1], a[2]]);
    }
    if (/^ante/.test(n)) {
      var b = H.enBrazo(0.40, 0.030, 0);
      return C.pegado(F, 'ante' + l, [s * b[0], b[1], b[2]]);
    }
    if (/^muslo/.test(n)) return C.pegado(F, 'muslo' + l, [s * (x + 0.092), 0.62, -0.004]);
    return C.pegado(F, 'pierna' + l, [s * (x + 0.062), 0.36, -0.010]);
  }
  function agarraA(q, l, punto, k, o) {
    var s = l === 'L' ? 1 : -1,
      F = C.esqueleto(q),
      h = C.pegado(F, 'torax', [s * 0.19, 1.40, 0]),
      d = norma(sub(punto, h));
    o = o || {};
    C.lleva(q, l, add(sub(punto, mul(d, 0.075)), mul(U, 0.022)), k == null ? 1 : k, {
      polo: o.polo || add(mul(q.ejes.X, s), mul(q.ejes.Y, -0.4)),
      dedos: o.dedos || norma(add(d, [0, -0.35, 0])),
      pulgar: o.pulgar || norma(add(mul(q.ejes.X, -s), mul(q.ejes.Y, 0.3)))
    });
    return q;
  }
  // colgado del arnes, con las manos en los mandos
  function colgado(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      rumbo: 0,
      mece: 1,
      fase: 0,
      frena: 0,
      rola: 0
    }, o || {});
    var s0 = C.sitio(o.p, o.rumbo),
      w = o.mece * 4 * Math.sin(t * 1.9 + o.fase),
      q = {
        o: o.p,
        rumbo: o.rumbo,
        pelvis: [-9, 0, o.rola + w * 0.4],
        abdomen: [5, 0, 0],
        torax: [5, 0, 0],
        cuello: [2, 0, 0],
        cabeza: [5, 0, 0],
        hombroL: 14,
        hombroR: 14
      };
    DOS.forEach(function (n) {
      var l = n[1],
        y = lerp(0.93, 0.36, o.frena);
      q['pie' + n[0]] = {
        p: s0.w(l * 0.125, -0.735 + 0.03 * l * Math.sin(t * 1.4 + o.fase), 0.20 + 0.05 * Math.sin(t * 2.1 + l + o.fase)),
        cab: 20,
        polo: s0.d(l * 0.2, 0.3, 1)
      };
      C.lleva(q, n[0], s0.w(l * lerp(0.235, 0.30, o.frena), y, lerp(0.07, 0.14, o.frena)), 1, {
        polo: s0.d(l, -0.6, -0.1),
        dedos: s0.d(-l * 0.35, lerp(0.7, -0.1, o.frena), 0.7),
        pulgar: s0.d(-l * 0.6, 0.2, -0.5)
      });
    });
    return q;
  }

  /* ---------------- el avion de salto: ala alta, dos motores, puerta grande a la izquierda (+x) ---------------- */
  var _av = {};
  function tubo(m, L, colr, tipo, lados) {
    m.tubo(L.map(function (q) {
      return [0, q[1], q[0]];
    }), function (u) {
      var i = Math.min(L.length - 2, Math.floor(u * (L.length - 1))),
        f = u * (L.length - 1) - i;
      return lerp(L[i][2], L[i + 1][2], f);
    }, colr, tipo, lados);
  }
  function avionGeo() {
    if (_av.g) return _av.g;
    var m = new C.Malla(),
      bl = col(0xF6F3EC),
      am = col(0xFFC800),
      ne = col(0x24262B),
      vi = col(0x1B2A3A),
      n = 22,
      i,
      j,
      st = [[4.6, 0.02, 0.05], [4.35, 0.0, 0.34], [3.9, 0.05, 0.60], [3.3, 0.16, 0.82], [2.4, 0.20, 0.90], [-2.6, 0.20, 0.90], [-3.8, 0.36, 0.70], [-5.4, 0.62, 0.36], [-6.6, 0.80, 0.16]];
    var pt = function (z, y, r, a) {
      var c = Math.cos(a),
        s = Math.sin(a),
        k = 1 / Math.pow(Math.pow(Math.abs(c), 3.2) + Math.pow(Math.abs(s), 3.2), 1 / 3.2);
      return [c * r * k * 0.98, y + s * r * k, z];
    };
    for (i = 0; i < st.length - 1; i++) {
      var A = st[i],
        B = st[i + 1],
        pasos = Math.max(1, Math.round((A[0] - B[0]) / 0.32));
      for (var q = 0; q < pasos; q++) {
        var u0 = q / pasos,
          u1 = (q + 1) / pasos,
          a0 = [lerp(A[0], B[0], u0), lerp(A[1], B[1], u0), lerp(A[2], B[2], u0)],
          b0 = [lerp(A[0], B[0], u1), lerp(A[1], B[1], u1), lerp(A[2], B[2], u1)];
        for (j = 0; j < n; j++) {
          var x0 = j / n * 6.2832,
            x1 = (j + 1) / n * 6.2832,
            zm = (a0[0] + b0[0]) / 2,
            yn = Math.sin((x0 + x1) / 2),
            xn = Math.cos((x0 + x1) / 2);
          if (xn > 0.62 && zm < -0.55 && zm > -2.05 && yn > -0.98 && yn < 0.80) continue; // la puerta
          var ven = Math.abs(yn - 0.42) < 0.22 && Math.abs(xn) > 0.5 && zm < 2.5 && zm > -2.6 && Math.round(zm / 0.32) & 1,
            para = yn > 0.30 && zm > 2.9 && zm < 3.7,
            ra = yn < 0.05 && yn > -0.25;
          cara4(m, pt(a0[0], a0[1], a0[2], x1), pt(a0[0], a0[1], a0[2], x0), pt(b0[0], b0[1], b0[2], x0), pt(b0[0], b0[1], b0[2], x1), ven || para ? vi : ra ? am : bl, ven || para ? 13 : 12);
        }
      }
    }
    // el piso y la pared de adentro (se ven por la puerta)
    m.viga([0, -0.52, 2.4], [0, -0.52, -2.6], 0.76, 0.025, col(0x5A5F68), 0);
    m.viga([-0.80, 0.25, 1.6], [-0.80, 0.25, -2.5], 0.015, 0.75, col(0xC9CDD2), 0);
    m.viga([0, 0.25, 1.0], [0, 0.25, 0.96], 0.75, 0.75, col(0x8E959E), 0);
    m.viga([0, 0.25, -2.55], [0, 0.25, -2.6], 0.75, 0.75, col(0x8E959E), 0);
    [[0.90, -0.52, -0.53], [0.90, -0.52, -2.07]].forEach(function (p) {
      m.viga(p, [p[0], 0.86, p[2]], 0.03, 0.03, ne, 0);
    });
    m.viga([0.90, 0.88, -0.50], [0.90, 0.88, -2.10], 0.03, 0.03, ne, 0);
    m.viga([0.96, 0.80, -0.50], [0.96, 0.80, -2.10], 0.0175, 0.0175, am, 3);
    m.viga([0.98, -0.60, -0.50], [0.98, -0.60, -2.10], 0.1, 0.02, ne, 0);
    // el ala alta, los puntales, los motores, la cola y las ruedas
    [-1, 1].forEach(function (l) {
      m.viga([l * 0.4, 1.16, 0.85], [l * 8.6, 1.34, 0.85], 0.875, 0.1, bl, 12);
      m.viga([l * 0.4, 1.13, -0.10], [l * 8.4, 1.31, -0.10], 0.15, 0.045, am, 12);
      m.viga([l * 8.0, 1.33, 0.85], [l * 8.7, 1.345, 0.85], 0.88, 0.105, am, 12);
      m.viga([l * 0.85, -0.35, 0.80], [l * 3.9, 1.18, 0.80], 0.035, 0.1, bl, 12, [0, 0, 1]);
      m.tubo([[l * 2.75, 1.10, 2.55], [l * 2.75, 1.12, 2.0], [l * 2.75, 1.14, 0.6], [l * 2.75, 1.16, -0.5]], function (u) {
        return lerp(0.30, 0.20, u) + 0.05 * Math.sin(u * 3.1);
      }, bl, 12, 16);
      m.tubo([[l * 2.75, 1.10, 2.95], [l * 2.75, 1.10, 2.55]], function (u) {
        return lerp(0.03, 0.16, u);
      }, am, 12, 14);
      m.viga([l * 0.1, 0.98, -6.1], [l * 2.7, 1.02, -6.1], 0.425, 0.045, bl, 12);
      m.viga([l * 0.85, -0.65, 0.4], [l * 1.35, -1.15, 0.4], 0.06, 0.06, bl, 12, [0, 0, 1]);
      m.tubo([[l * 1.28, -1.22, 0.4], [l * 1.48, -1.22, 0.4]], 0.27, ne, 0, 18);
    });
    m.viga([0, 0.8, -5.9], [0, 2.75, -6.5], 0.045, 0.575, am, 12, [0, 0, 1]);
    m.viga([0, -0.55, 3.7], [0, -1.15, 3.8], 0.05, 0.05, bl, 12, [0, 0, 1]);
    m.tubo([[-0.10, -1.22, 3.8], [0.10, -1.22, 3.8]], 0.25, ne, 0, 18);
    return _av.g = m.geo();
  }
  function helice() {
    if (_av.h) return _av.h;
    var m = new C.Malla(),
      i;
    for (i = 0; i < 3; i++) {
      var a = i * 2.0944,
        d = [Math.cos(a), Math.sin(a), 0];
      m.viga(mul(d, 0.1), mul(d, 1.18), 0.065, 0.012, col(0x24262B), 0, [0, 0, 1]);
    }
    return _av.h = m.geo();
  }
  G.avionSalto = function (ob, id, M, t, o) {
    ob.push({
      id: id,
      geo: avionGeo(),
      M: M,
      linea: (o || {}).linea == null ? 0.0013 : o.linea
    });
    [-1, 1].forEach(function (l) {
      ob.push({
        id: id + 'h' + l,
        geo: helice(),
        M: C.matrizEn(M, [l * 2.75, 1.10, 2.80], 0, 0, t * 4700 * l),
        linea: 0
      });
    });
  };
  var PUERTA = {
    x: 0.90,
    y: -0.50,
    z: -1.28
  }; // el umbral, en el avion

  /* ---------------- el paracaidas de ala (nueve celdas), con el viento en la tela ---------------- */
  G.ala = function (ob, id, M, cs, t, o) {
    o = o || {};
    var nu = 28,
      nv = 9,
      key = id + cs.join(),
      T = G._alas || (G._alas = {}),
      B = T[key] || (T[key] = C.tela(nu, nv, 0xffffff, 2, 0.05, function (u, v) {
        var c = Math.min(8, Math.floor(u * 9));
        return v < 0.12 ? cs[1] : c === 4 ? cs[2] || cs[1] : c % 2 ? cs[0] : cs[0];
      })),
      pts = new Float32Array(nu * nv * 3),
      W = o.w || 6.4,
      H = 4.3,
      i,
      j,
      e = M.elements,
      k = o.k == null ? 1 : o.k;
    var pw = function (x, y, z) {
        return [e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]];
      },
      F = function (u, v) {
        var a = (u - 0.5) * 1.12 * lerp(0.25, 1, k),
          ce = Math.abs(Math.sin(u * 9 * Math.PI)),
          ab = 0.10 * ce + 0.30 * Math.sin(Math.PI * Math.pow(clamp(v, 0, 1), 0.55)),
          fl = 0.045 * v * Math.sin(t * 13 + u * 21) + 0.02 * Math.sin(t * 21 + v * 9 + u * 40) * v;
        return [Math.sin(a) * W * 0.62 * lerp(0.35, 1, k), H + (Math.cos(a) - 1) * W * 0.62 + ab * lerp(0.5, 1, k) + fl, lerp(1.25, -1.35, v)];
      };
    for (j = 0; j < nv; j++) for (i = 0; i < nu; i++) {
      var p = F(i / (nu - 1), j / (nv - 1));
      pts.set(pw(p[0], p[1], p[2]), (j * nu + i) * 3);
    }
    ob.push({
      id: id,
      tela: B,
      pts: pts,
      linea: 0.0014
    });
    pon(ob, id + 'l', function () {
      var m = new C.Malla(),
        g = col(0xE8E4DA);
      for (var q = 0; q <= 9; q++) [0.10, 0.40, 0.75].forEach(function (v) {
        var a = (q / 9 - 0.5) * 1.12,
          y = H + (Math.cos(a) - 1) * W * 0.62 + 0.05,
          x = Math.sin(a) * W * 0.62,
          h = q < 4.5 ? -0.19 : 0.19;
        m.viga([h, 0.78, v < 0.3 ? 0.04 : -0.03], [x, y, lerp(1.25, -1.35, v)], 0.005, 0.005, g, 0);
      });
      [-0.19, 0.19].forEach(function (x) {
        m.viga([x * 0.8, 0.05, 0], [x, 0.80, 0], 0.017, 0.005, col(TI), 2);
      });
      return m.geo();
    }, k > 0.98 ? M : new global.THREE.Matrix4().multiplyMatrices(M, new global.THREE.Matrix4().makeScale(lerp(0.35, 1, k), 1, 1)), {
      g: 'ala-lineas',
      linea: 0,
      sombra: false
    });
  };

  /* ---------------- el hangar y los carritos del ensayo en tierra ---------------- */
  G.carrito = function (ob, id, M) {
    pon(ob, id, function () {
      var L = [blando([0, 0.105, -0.02], [0.20, 0.022, 0.42], 0.03, 0x2B4FA0, 2), caja(0.34, 0.02, 0.74, 0x3A3F48, 0, [0, 0.075, -0.02])];
      [[-0.15, 0.28], [0.15, 0.28], [-0.15, -0.32], [0.15, -0.32]].forEach(function (q) {
        L.push(cil(0.030, 0.030, 0.022, 0x17130F, 0, [q[0], 0.032, q[1]], [0, 0, 90], 16), cil(0.008, 0.008, 0.05, 0xC9CED4, 3, [q[0], 0.055, q[1]], null, 8));
      });
      return C.juntar(L);
    }, M, {
      g: 'carrito',
      linea: 0.0013
    });
  };
  G.hangar = function (ob, o) {
    o = o || {};
    pon(ob, 'hg-piso', function () {
      return C.juntar([caja(24, 0.04, 24, 0xB4B2AA, 12, [0, -0.022, 0])]);
    }, null, {
      linea: 0
    });
    pon(ob, 'hg-raya', function () {
      var L = [caja(0.10, 0.004, 22, 0xFFC800, 0, [-4.2, 0.002, 0]), caja(0.10, 0.004, 22, 0xFFC800, 0, [4.2, 0.002, 0]), caja(8.4, 0.004, 0.10, 0xFFC800, 0, [0, 0.002, -5.2])];
      return C.juntar(L);
    }, null, L0);
    pon(ob, 'hg-muros', function () {
      var L = [],
        i,
        m = 0xD8D4C8,
        z;
      for (i = 0; i < 30; i++) {
        z = -11.4 + i * 0.78;
        L.push(caja(0.10, 7, 0.74, i % 2 ? m : 0xCBC6B8, 0, [-9.5, 3.5, z]));
        L.push(caja(0.10, 7, 0.74, i % 2 ? m : 0xCBC6B8, 0, [9.5, 3.5, z]));
      }
      for (i = 0; i < 24; i++) {
        var x = -9.1 + i * 0.79;
        if (Math.abs(x) > 5.6) L.push(caja(0.75, 7, 0.10, i % 2 ? m : 0xCBC6B8, 0, [x, 3.5, -11.6]));
      }
      L.push(caja(19, 1.6, 0.12, m, 0, [0, 6.4, -11.6]));
      [-9.42, 9.42].forEach(function (x) {
        L.push(caja(0.06, 0.9, 23.4, 0x2B4FA0, 0, [x, 0.45, 0]));
      });
      return C.juntar(L);
    }, null, {
      linea: 0.0010
    });
    pon(ob, 'hg-techo', function () {
      var m = new C.Malla(),
        g = col(0x6E7680),
        i,
        j;
      for (i = 0; i < 6; i++) {
        var z = -11 + i * 4.4;
        m.viga([-9.4, 6.6, z], [9.4, 6.6, z], 0.06, 0.07, g, 3);
        m.viga([-9.4, 7.0, z], [0, 8.6, z], 0.06, 0.07, g, 3);
        m.viga([9.4, 7.0, z], [0, 8.6, z], 0.06, 0.07, g, 3);
        for (j = 0; j < 8; j++) {
          var a = -9.4 + j * 2.35,
            b = a + 1.17,
            y = 8.6 - Math.abs(b) * 0.17;
          m.viga([a, 6.6, z], [b, y, z], 0.028, 0.028, g, 3);
          m.viga([b, y, z], [a + 2.35, 6.6, z], 0.028, 0.028, g, 3);
        }
      }
      m.viga([-4.8, 7.95, -11.5], [-4.8, 7.95, 12], 4.85, 0.03, col(0xE4E0D4), 0);
      m.viga([4.8, 7.95, -11.5], [4.8, 7.95, 12], 4.85, 0.03, col(0xE4E0D4), 0);
      return m.geo();
    }, null, {
      linea: 0.0009,
      sombra: false
    });
    pon(ob, 'hg-luces', function () {
      var L = [];
      [-4.6, 0, 4.6].forEach(function (x) {
        [-7, -1.5, 4].forEach(function (z) {
          L.push(caja(1.5, 0.05, 0.34, 0xFFF6E0, 7, [x, 6.40, z]), caja(1.6, 0.10, 0.44, 0x3A3F48, 3, [x, 6.47, z]));
        });
      });
      return C.juntar(L);
    }, null, L0);
    pon(ob, 'hg-pasto', function () {
      return C.juntar([caja(140, 0.02, 90, 0x86A24E, 0, [0, -0.04, -57]), caja(16, 0.02, 90, 0x8A8C90, 0, [0, -0.028, -57])]);
    }, null, L0);
    if (o.avion !== false) G.avionSalto(ob, 'hg-av', C.Mt([2.2, 1.50, -21], 38), 0);
  };

  /* ---------------- el cronometro y la pantalla de los jueces ---------------- */
  // cronometro de mano: k 0..1 es la parte de los 35 s que ya paso (la cuña roja)
  G.crono = function (ob, id, M, seg) {
    pon(ob, id, function () {
      var L = [cil(0.040, 0.040, 0.014, 0xFFC800, 12, [0, 0, 0], [90, 0, 0], 48), cil(0.0345, 0.0345, 0.002, 0xFBF8F1, 0, [0, 0, 0.0078], [90, 0, 0], 48), cil(0.0085, 0.0085, 0.016, 0xC9CED4, 3, [0, 0.047, 0], null, 18), torno([[0.0085, 0], [0.0115, 0], [0.0115, 0.008], [0.0085, 0.008]], TI, 0, [0, 0.053, 0], null, 18), cil(0.0052, 0.0052, 0.012, 0xC9CED4, 3, [0.030, 0.034, 0], [0, 0, -42], 14)],
        i;
      for (i = 0; i < 60; i++) {
        var a = i * 6 * G2R,
          g = i % 5 === 0,
          r = g ? 0.0305 : 0.0320;
        L.push(caja(g ? 0.0014 : 0.0006, g ? 0.0046 : 0.0026, 0.0006, TI, 0, [Math.sin(a) * r, Math.cos(a) * r, 0.0092], [0, 0, -i * 6]));
      }
      return C.juntar(L);
    }, M, {
      g: 'crono',
      linea: 0.0011
    });
    pon(ob, id + 'c', function () {
      var m = new C.Malla(),
        i,
        c = col(0xE03A2F);
      for (i = 0; i < 35; i++) {
        var a = i * 6 * G2R,
          b = (i + 1) * 6 * G2R;
        cara4(m, [Math.sin(a) * 0.0215, Math.cos(a) * 0.0215, 0], [Math.sin(b) * 0.0215, Math.cos(b) * 0.0215, 0], [Math.sin(b) * 0.0275, Math.cos(b) * 0.0275, 0], [Math.sin(a) * 0.0275, Math.cos(a) * 0.0275, 0], c, 0, [0, 0, 1]);
      }
      return m.geo();
    }, C.matrizEn(M, [0, 0, 0.0092], 0, 0, 0), {
      g: 'crono-c',
      linea: 0,
      sombra: false
    });
    pon(ob, id + 'a', function () {
      return C.juntar([caja(0.0020, 0.030, 0.0008, 0xE03A2F, 0, [0, 0.0120, 0]), cil(0.0030, 0.0030, 0.0016, TI, 0, [0, 0, 0], [90, 0, 0], 16)]);
    }, C.matrizEn(M, [0, 0, 0.0104], 0, 0, -seg * 6), {
      g: 'crono-a',
      linea: 0,
      sombra: false
    });
  };
  // un paracaidista chiquito visto desde arriba (para la pantalla y las fichas): plano XY, cabeza hacia +y
  function mini(c, casco, tipo) {
    var t = tipo == null ? 7 : tipo,
      os = function (x) {
        return t === 7 ? mzc(col(x), col(0), 0.52) : col(x);
      },
      m = new C.Malla(),
      a = os(c),
      n = os(0x24262B),
      h = os(casco);
    m.tubo([[0, -0.02, 0], [0, 0.25, 0], [0, 0.44, 0]], function (u) {
      return lerp(0.11, 0.155, u);
    }, a, t, 12);
    [-1, 1].forEach(function (s) {
      m.tubo([[s * 0.12, 0.40, 0], [s * 0.42, 0.42, 0], [s * 0.50, 0.66, 0]], function (u) {
        return lerp(0.062, 0.045, u);
      }, a, t, 9);
      m.tubo([[s * 0.08, 0.0, 0], [s * 0.20, -0.36, 0], [s * 0.24, -0.72, 0.02]], function (u) {
        return lerp(0.085, 0.055, u);
      }, n, t, 9);
    });
    C.bulto(m, [0, 0.64, 0.02], 0.135, 1, h, t, {
      d: 2,
      ru: 0
    });
    m.viga([0, 0.06, 0.13], [0, 0.38, 0.14], 0.095, 0.035, h, t, [0, 0, 1]);
    return m.geo();
  }
  // la pantalla: L = [[x, y, giro, color, casco]] en metros de cielo; k = metros de pantalla por metro de cielo
  G.pantallaSalto = function (ob, id, M, L, o) {
    o = Object.assign({
      w: 2.5,
      h: 1.42,
      k: 0.20
    }, o || {});
    pon(ob, id, function () {
      return C.juntar([caja(o.w + 0.10, o.h + 0.10, 0.06, 0x17181B, 3, [0, 0, -0.034]), caja(0.12, 0.5, 0.06, 0x24262B, 3, [0, -o.h / 2 - 0.2, -0.06])]);
    }, M, {
      linea: 0.0012
    });
    pon(ob, id + 'f', function () {
      var m = new C.Malla(),
        i,
        a = mzc(col(0x3F7FBF), col(0), 0.62),
        b = mzc(col(0x8FBFE4), col(0), 0.62);
      for (i = 0; i < 12; i++) cara4(m, [-o.w / 2, -o.h / 2 + i / 12 * o.h, 0], [o.w / 2, -o.h / 2 + i / 12 * o.h, 0], [o.w / 2, -o.h / 2 + (i + 1) / 12 * o.h, 0], [-o.w / 2, -o.h / 2 + (i + 1) / 12 * o.h, 0], mzc(b, a, i / 11), 7, [0, 0, 1]);
      return m.geo();
    }, C.matrizEn(M, [0, 0, 0.002], 0, 0, 0), L0);
    pon(ob, id + 'n', function () {
      var m = new C.Malla(),
        i;
      for (i = 0; i < 26; i++) {
        var x = (azar(i * 3.1) - 0.5) * (o.w - 0.44),
          y = (azar(i * 5.3) - 0.5) * (o.h - 0.30),
          r = 0.05 + 0.09 * azar(i * 7.7);
        C.bulto(m, [x, y, 0], r, i, mzc(col(0xF4F8FC), col(0), 0.58), 7, {
          d: 2,
          ru: 0.7,
          ey: 0.5
        });
      }
      var g = m.geo();
      g.scale(1, 1, 0.04);
      return g;
    }, C.matrizEn(M, [0, 0, 0.006], 0, 0, 0), L0);
    L.forEach(function (q, i) {
      var T = global.THREE;
      ob.push(Object.assign({
        id: id + 'm' + i,
        geo: (G._mini || (G._mini = {}))[q[3]] || (G._mini[q[3]] = mini(q[3], q[4])),
        M: new T.Matrix4().multiplyMatrices(C.matrizEn(M, [q[0] * o.k, q[1] * o.k, 0.022], 0, 0, q[2]), new T.Matrix4().makeScale(o.k, o.k, o.k * 0.12)),
        linea: 0.0010,
        sombra: false
      }));
    });
  };
  // el dibujo de una figura sobre un carton blanco (el sorteo): L = [[x, y, giro]]
  G.cartonFigura = function (ob, id, M, L, o) {
    o = o || {};
    pon(ob, id, function () {
      var m = new C.Malla(),
        t = col(TI),
        w = 0.30;
      m.viga([-w, 0, -0.008], [w, 0, -0.008], w, 0.006, col(0xFBF8F1), 0, [0, 0, 1]);
      [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) {
        var a = d[0] ? [d[0] * (w - 0.012), -w, 0] : [-w, d[1] * (w - 0.012), 0],
          b = d[0] ? [d[0] * (w - 0.012), w, 0] : [w, d[1] * (w - 0.012), 0];
        m.viga(a, b, 0.012, 0.004, col(o.borde || 0xFFC800), 0, [0, 0, 1]);
      });
      L.forEach(function (q, i) {
        var k = o.k || 0.098,
          c = Math.cos(q[2] * G2R),
          s = Math.sin(q[2] * G2R),
          p = function (x, y) {
            return [(q[0] + c * x - s * y) * k, (q[1] + s * x + c * y) * k, 0.002];
          },
          v = function (a, b, g) {
            m.viga(p(a[0], a[1]), p(b[0], b[1]), g, 0.003, t, 0, [0, 0, 1]);
          };
        v([0, 0], [0, 0.46], 0.0165);
        [-1, 1].forEach(function (l) {
          v([0, 0.42], [l * 0.36, 0.44], 0.0088);
          v([l * 0.36, 0.44], [l * 0.50, 0.68], 0.0088);
          v([0, 0], [l * 0.18, -0.36], 0.0095);
          v([l * 0.18, -0.36], [l * 0.22, -0.68], 0.0095);
        });
        var h = p(0, 0.66);
        m.tubo([[h[0], h[1], 0], [h[0], h[1], 0.008]], 0.0175, col([0xE0A800, 0xE03A2F, 0x2B6FC4, 0x16A06A][i % 4]), 0, 20);
      });
      return m.geo();
    }, M, {
      linea: 0.0009
    });
  };

  /* ---------------- el cielo abierto: el mar de nubes y los campos allá abajo ---------------- */
  // un cumulo: base plana, copa en bolas
  function cumulos(o) {
    o = Object.assign({
      n: 40,
      r0: 40,
      r1: 900,
      y: 0,
      tam: [26, 70],
      sem: 1,
      centro: [0, 0],
      alto: 0.62,
      tonos: [0xE4E9F1, 0x7C96BE]
    }, o || {});
    var m = new C.Malla(),
      a = col(o.tonos[0]),
      b = col(o.tonos[1]),
      mx = function (n) {
        return mzc(b, a, suave(-0.35, 0.85, n[1]));
      };
    for (var i = 0; i < o.n; i++) {
      var s = o.sem * 31 + i * 5.7,
        an = azar(s) * 6.2832,
        d = lerp(o.r0, o.r1, Math.sqrt(azar(s + 1))),
        T = lerp(o.tam[0], o.tam[1], Math.pow(azar(s + 2), 1.6)),
        x = o.centro[0] + Math.cos(an) * d,
        z = o.centro[1] + Math.sin(an) * d,
        nb = 9 + Math.floor(azar(s + 3) * 7),
        ej = azar(s + 4) * 3.14;
      for (var j = 0; j < nb; j++) {
        var q = s + j * 2.9,
          u = azar(q) * 2 - 1,
          v = (azar(q + 1) * 2 - 1) * 0.6,
          r = T * (0.20 + 0.30 * (1 - Math.abs(u)) * (0.45 + 0.55 * azar(q + 2)));
        C.bulto(m, [x + (u * Math.cos(ej) - v * Math.sin(ej)) * T, o.y + r * o.alto * 0.5 + T * 0.34 * (1 - Math.abs(u)) * azar(q + 5) * azar(q + 6), z + (u * Math.sin(ej) + v * Math.cos(ej)) * T], r, q, mx, 0, {
          d: r > 14 ? 4 : 3,
          ru: 0.75,
          esc: 2.6,
          ey: Math.min(0.86, o.alto + 0.18)
        });
      }
    }
    return m.geo();
  }
  // los campos: un tablero irregular de sembrados, con caminos, un rio y arboledas
  function campos(o) {
    o = Object.assign({
      sem: 3,
      r: 6200,
      n: 74
    }, o || {});
    var m = new C.Malla(),
      n = o.n,
      i,
      j,
      T = [0x8FA650, 0x6F8F3E, 0xB9A95C, 0xA8B868, 0x7D9A48, 0xC7B874, 0x5E7F3C, 0x98A858],
      nud = function (i, j) {
        var x = (i / n - 0.5) * 2,
          z = (j / n - 0.5) * 2,
          k = 0.35 + 0.65 * Math.max(Math.abs(x), Math.abs(z)),
          e = o.r / n * 0.55 * k;
        return [x * k * o.r + (azar(i * 7.1 + j * 3.3) - 0.5) * e, 0, z * k * o.r + (azar(i * 2.7 + j * 9.1) - 0.5) * e];
      },
      rio = function (z) {
        return 260 * Math.sin(z / 620 + o.sem) + 90 * Math.sin(z / 190) - 420;
      };
    for (j = 0; j < n; j++) for (i = 0; i < n; i++) {
      var a = nud(i, j),
        b = nud(i + 1, j),
        c = nud(i + 1, j + 1),
        d = nud(i, j + 1),
        s = Math.floor(i / 1.7) * 13.1 + Math.floor(j / 1.3) * 7.7 + o.sem,
        cc = col(T[Math.floor(azar(s) * T.length)]),
        k = 0.88 + 0.22 * azar(i * 5 + j * 11);
      cara4(m, a, d, c, b, tn(cc, k), 0, U);
    }
    for (j = 0; j < 150; j++) {
      var z0 = -o.r + j / 150 * 2 * o.r,
        z1 = -o.r + (j + 1) / 150 * 2 * o.r;
      var w0 = 26 + 8 * Math.sin(j),
        w1 = 26 + 8 * Math.sin(j + 1);
      cara4(m, [rio(z0) - w0, 26, z0], [rio(z1) - w1, 26, z1], [rio(z1) + w1, 26, z1], [rio(z0) + w0, 26, z0], col(0x5E93A8), 0, U);
    }
    var tira = function (a, b, w, y, c) {
      var l = mul(norma(cruz(U, sub([b[0], 0, b[1]], [a[0], 0, a[1]]))), w);
      cara4(m, [a[0] - l[0], y, a[1] - l[2]], [b[0] - l[0], y, b[1] - l[2]], [b[0] + l[0], y, b[1] + l[2]], [a[0] + l[0], y, a[1] + l[2]], c, 0, U);
    };
    [[-2600, 900, 3200, -300], [300, -5000, 900, 5200], [-4000, -2300, 4200, -1500]].forEach(function (q) {
      tira([q[0], q[1]], [q[2], q[3]], 7, 40, col(0xD9CFB8));
    });
    for (i = 0; i < 1500; i++) {
      var e = azar(i * 3.7) * 6.2832,
        dd = 260 + 3400 * Math.pow(azar(i * 5.1), 0.8),
        x = Math.cos(e) * dd,
        z = Math.sin(e) * dd;
      C.bulto(m, [x, 3, z], 8 + 20 * Math.pow(azar(i * 9.1), 2), i, col(azar(i) < 0.5 ? 0x4A6B34 : 0x567A3A), 0, {
        d: 1,
        ru: 0.6,
        ey: 0.45
      });
    }
    tira([90, -260], [430, 260], 17, 52, col(0x8E9096));
    for (i = 0; i < 9; i++) {
      var w = i / 9;
      tira([lerp(110, 400, w), lerp(-230, 215, w)], [lerp(122, 412, w), lerp(-211, 234, w)], 1.6, 66, col(0xF4F1EA));
    }
    [[60, 120], [100, 170], [20, 180]].forEach(function (q) {
      m.viga([q[0], 14, q[1]], [q[0] + 30, 14, q[1] + 44], 13, 14, col(0xE4E0D4), 0);
    });
    return m.geo();
  }
  function cieloAbierto(ob, o) {
    o = Object.assign({
      y: -2000,
      nubes: -620,
      sem: 1
    }, o || {});
    var de = o.de || [0, 0];
    if (o.tierra !== false) pon(ob, 'ci-tierra', function () {
      return campos({});
    }, C.Mt([de[0], o.y, de[1]], 0), L0);
    if (o.nubes !== null) {
      pon(ob, 'ci-nub' + o.sem, function () {
        return cumulos(o.manto ? {
          n: 150,
          r0: 0,
          r1: 1500,
          tam: [90, 230],
          sem: o.sem,
          alto: 0.42
        } : {
          n: 46,
          r0: 150,
          r1: 1500,
          tam: [50, 170],
          sem: o.sem
        });
      }, C.Mt([de[0], o.nubes, de[1]], 0), L0);
      if (o.manto && o.fino) {
        var me = new global.THREE.Matrix4().multiplyMatrices(C.Mt([de[0], o.nubes + o.fino, de[1]], 0), new global.THREE.Matrix4().makeScale(0.26, 0.24, 0.26));
        pon(ob, 'ci-finas' + o.sem, function () {
          return cumulos({
            n: 330,
            r0: 0,
            r1: 2600,
            tam: [80, 210],
            sem: o.sem + 5,
            alto: 0.42
          });
        }, me, L0);
      }
      if (o.manto) pon(ob, 'ci-manto' + o.sem, function () {
        return C.nubes({
          y: 0,
          n: 260,
          x: [-2600, 2600],
          z: [-2600, 2600],
          r: [120, 330],
          sem: o.sem,
          tonos: [0xFFFFFF, 0xCDD8EA],
          ey: 0.20
        });
      }, C.Mt([de[0], o.nubes - 26, de[1]], 0), L0);
    }
  }
  // el aire que pasa: rayas finas y jirones de nube que suben (o van hacia dir)
  function vientoDe(e, u, c, o) {
    o = Object.assign({
      n: 46,
      radio: 5,
      alto: 9,
      v: 30,
      alfa: 0.34,
      dir: [0, 1, 0],
      jirones: 3,
      sem: 1,
      largo: 22
    }, o || {});
    var D = norma(o.dir),
      X = norma(cruz(D, Math.abs(D[1]) > 0.9 ? [1, 0, 0] : U)),
      Y = cruz(D, X),
      i;
    for (i = 0; i < o.n; i++) {
      var s = o.sem * 19 + i * 3.7,
        v = o.v * (0.8 + 0.5 * azar(s + 3)),
        k = u * v / o.alto + azar(s),
        f = k - Math.floor(k),
        q = s + Math.floor(k) * 7.3,
        r = o.radio * (0.34 + 0.66 * Math.sqrt(azar(q))),
        a = azar(q + 1) * 6.2832,
        p = add(c, add(add(mul(X, Math.cos(a) * r), mul(Y, Math.sin(a) * r)), mul(D, (f - 0.5) * o.alto)));
      for (var j = 0; j < 5; j++) {
        var g = add(p, mul(D, j * 0.055 * o.largo / 22));
        e(g[0], g[1], g[2], 0.0075, 0, 1, 1, 9, 1, 1, 1, o.alfa * Math.sin(f * 3.1416) * (1 - Math.abs(j - 2) / 3.2));
      }
    }
    for (i = 0; i < o.jirones; i++) {
      s = o.sem * 41 + i * 8.3;
      k = u * o.v * 0.85 / (o.alto * 2.4) + azar(s);
      f = k - Math.floor(k);
      q = s + Math.floor(k) * 5.1;
      a = azar(q) * 6.2832;
      r = o.radio * (0.9 + 0.8 * azar(q + 1));
      p = add(c, add(add(mul(X, Math.cos(a) * r), mul(Y, Math.sin(a) * r)), mul(D, (f - 0.5) * o.alto * 2.4)));
      e(p[0], p[1], p[2], 1.5 + 1.6 * azar(q + 2), azar(q + 3) * 6, 1.4, 0, azar(q + 4) * 9, 0.97, 0.98, 1, 0.26 * Math.sin(f * 3.1416));
    }
  }

  /* ---------------- la tabla de surfear el cielo ---------------- */
  // la tabla va a lo largo de X (punta en +x); por debajo dice TOR
  G.tablaCielo = function (ob, id, M, cs) {
    cs = cs || [0xFFC800, 0x24262B, 0xE03A2F];
    pon(ob, id, function () {
      var m = new C.Malla(),
        L = 0.74,
        W = 0.135,
        nx = 44,
        nz = 10,
        i,
        j,
        l,
        c1 = col(cs[0]),
        c2 = col(cs[1]),
        c3 = col(cs[2]),
        bl = col(0xF4F1EA),
        fi = [[], []];
      var an = function (x) {
          var a = Math.abs(x) / L;
          return W * Math.sqrt(Math.max(0.0004, 1 - Math.pow(a, 5.5))) * (0.92 + 0.08 * Math.pow(a, 2));
        },
        al = function (x) {
          var a = Math.max(0, Math.abs(x) / L - 0.72) / 0.28;
          return 0.085 * a * a;
        };
      for (l = 0; l < 2; l++) for (i = 0; i <= nx; i++) {
        var x = (i / nx * 2 - 1) * L,
          f = [];
        for (j = 0; j <= nz; j++) {
          var v = j / nz * 2 - 1,
            z = v * an(x),
            a = Math.abs(x) / L,
            cc = l ? Math.abs(x) > 0.30 && Math.abs(x) < 0.36 || Math.abs(v) > 0.86 ? c2 : c1 : a > 0.80 ? c3 : a > 0.70 ? bl : Math.abs(v) < 0.16 ? c2 : c1;
          f.push(m.v([x, al(x) + (l ? -0.011 : 0.011), z], [0, l ? -1 : 1, 0], cc, 12));
        }
        fi[l].push(f);
      }
      for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) {
        m.cuad(fi[0][i][j], fi[0][i][j + 1], fi[0][i + 1][j + 1], fi[0][i + 1][j]);
        m.cuad(fi[1][i][j], fi[1][i + 1][j], fi[1][i + 1][j + 1], fi[1][i][j + 1]);
      }
      for (l = 0; l < 2; l++) {
        var J = l ? nz : 0,
          s = l ? 1 : -1;
        for (i = 0; i < nx; i++) {
          var A = [i, i + 1].map(function (q) {
            var x = (q / nx * 2 - 1) * L;
            return [[x, al(x) + 0.011, s * an(x)], [x, al(x) - 0.011, s * an(x)]];
          });
          cara4(m, A[0][0], A[1][0], A[1][1], A[0][1], c2, 12, [0, 0, s]);
        }
      }
      // TOR, para el que mira desde abajo
      var pl = function (a, b) {
          m.viga([a[0], -0.0125, a[1]], [b[0], -0.0125, b[1]], 0.0135, 0.0022, c2, 0, [0, -1, 0]);
        },
        T0 = -0.225,
        h = 0.068;
      pl([T0, h], [T0 + 0.12, h]);
      pl([T0 + 0.06, h], [T0 + 0.06, -h]);
      pl([T0 + 0.165, h], [T0 + 0.165, -h]);
      pl([T0 + 0.275, h], [T0 + 0.275, -h]);
      pl([T0 + 0.155, h], [T0 + 0.285, h]);
      pl([T0 + 0.155, -h], [T0 + 0.285, -h]);
      pl([T0 + 0.335, h + 0.012], [T0 + 0.335, -h - 0.012]);
      pl([T0 + 0.325, h], [T0 + 0.435, h]);
      pl([T0 + 0.430, h], [T0 + 0.430, 0.0]);
      pl([T0 + 0.335, 0.002], [T0 + 0.440, 0.002]);
      pl([T0 + 0.375, 0.0], [T0 + 0.440, -h - 0.008]);
      // las fijaciones
      [-1, 1].forEach(function (s) {
        var x = s * 0.255;
        m.viga([x, 0.018, -0.105], [x, 0.018, 0.105], 0.062, 0.007, c2, 0);
        [0.045, -0.045].forEach(function (z, i) {
          var p = [];
          for (var q = 0; q <= 8; q++) {
            var g = q / 8 * Math.PI;
            p.push([x + Math.cos(g) * 0.062, 0.018 + Math.sin(g) * (i ? 0.128 : 0.092), z]);
          }
          m.tubo(p, 0.0095, i ? c3 : bl, 0, 8);
        });
        m.tubo([[x - 0.045, 0.02, -0.10], [x - 0.045, 0.15, -0.115], [x + 0.045, 0.15, -0.115], [x + 0.045, 0.02, -0.10]], 0.010, c2, 0, 8);
      });
      return m.geo();
    }, M, {
      g: id + cs.join(),
      linea: 0.0012
    });
  };
  // la base de quien va sobre la tabla: gira (grados, la vuelta de helicoptero), cab (0 derecho, 180 de cabeza), echa (inclinado al borde), rumbo del eje de la voltereta
  function baseTabla(o) {
    var a = (o.gira || 0) * G2R,
      X = [Math.cos(a), 0, -Math.sin(a)],
      Z = [Math.sin(a), 0, Math.cos(a)],
      Y = U.slice(),
      r = function (e, g) {
        var k = (g || 0) * G2R;
        X = gira(X, e, k);
        Y = gira(Y, e, k);
        Z = gira(Z, e, k);
      };
    r(X.slice(), o.echa);
    r(Z.slice(), o.punta);
    r(norma([Math.cos((o.rumbo || 0) * G2R), 0, -Math.sin((o.rumbo || 0) * G2R)]), o.cab);
    return {
      X: X,
      Y: Y,
      Z: Z
    };
  }
  // parado de costado en la tabla. p: el centro del cuerpo (la cadera); E: la base (baseTabla) o sus datos sueltos en o; agacha 0..1; frente: 1 mira a la punta, -1 a la cola
  function enTabla(t, o) {
    o = Object.assign({
      p: [0, 0, 0],
      agacha: 0.3,
      frente: 1,
      viento: 1,
      brazos: 0,
      tuerce: 1,
      f: 0
    }, o || {});
    var E = o.E || baseTabla(o),
      ag = o.agacha,
      f = o.f,
      vi = o.viento,
      h = 0.775 - 0.24 * ag + 0.012 * vi * Math.sin(t * 5.3 + f),
      w = function (a, b, c) {
        return a * vi * (Math.sin(t * b + c + f) + 0.4 * Math.sin(t * b * 2.3 + c * 2));
      };
    var P = function (x, y, z) {
        return add(o.p, add(add(mul(E.X, x), mul(E.Y, y)), mul(E.Z, z)));
      },
      D = function (x, y, z) {
        return norma(add(add(mul(E.X, x), mul(E.Y, y)), mul(E.Z, z)));
      },
      s = o.frente,
      tu = o.tuerce;
    var q = {
      o: o.p,
      ejes: E,
      pelvis: [14 + 16 * ag, 12 * s * tu, 0],
      abdomen: [6 + 5 * ag, 10 * s * tu, w(1, 4, 1)],
      torax: [4 + 4 * ag, 10 * s * tu, w(1.2, 3.3, 2)],
      cuello: [-6 - 6 * ag, 14 * s * tu, 0],
      cabeza: [-10 - 12 * ag, 26 * s * tu + (o.gc || 0), 0],
      choca: false,
      hombroL: 8,
      hombroR: 8
    };
    DOS.forEach(function (n) {
      var l = n[1];
      q['pie' + n[0]] = {
        p: P(l * 0.255, -h, -0.005),
        gira: l * 9,
        cab: 0,
        polo: D(l * 0.42, 0.05, 1)
      };
    });
    var B = o.manos || [[0.66 + 0.05 * s, 0.42 + 0.10 * s, 0.16], [-0.66 + 0.05 * s, 0.42 - 0.10 * s, 0.16]];
    DOS.forEach(function (n, i) {
      var l = n[1],
        b = B[i];
      C.lleva(q, n[0], P(b[0] + 0.02 * w(1, 6.1, i * 2), b[1] + 0.025 * w(1, 5.2, i * 3 + 1), b[2] + 0.02 * w(1, 7, i)), 1, {
        polo: D(l * 0.3, -0.8, -0.5),
        dedos: D(l * 0.95, 0.25, 0.15),
        pulgar: D(0, 0.35, 1)
      });
    });
    q.M = C.Me(P(0, -h - 0.076 - 0.030, 0), E.X, E.Y, E.Z);
    q.loc = P;
    q.dir = D;
    return q;
  }
  // la estela de las puntas de la tabla en un giro: pos(u) -> [punta, cola]
  function estela(e, u, pos, o) {
    o = Object.assign({
      n: 34,
      alfa: 0.55,
      r: 0.05
    }, o || {});
    var N = o.n * 3;
    for (var i = 1; i < N; i++) {
      var v = u - i * 0.0055,
        k = 1 - i / N;
      if (v < (o.desde || 0)) break;
      pos(v).forEach(function (p, j) {
        e(p[0], p[1] + 0.35 * i * 0.0055 * (o.sube == null ? 1 : o.sube), p[2], o.r * (1 + 1.6 * (1 - k)), j * 3 + i, 1, 0, i, 1, 1, 1, o.alfa * 0.5 * k * k);
      });
    }
  }

  /* ---------------- Egipto: las tres piramides, con sus hiladas de piedra, y el verde del Nilo al fondo ---------------- */
  function piramides(o) {
    o = Object.assign({
      k: 1
    }, o || {});
    var m = new C.Malla(),
      T = [0xD9B878, 0xC9A566, 0xE3C68C, 0xBF9A5C].map(col),
      lis = col(0xEAD9B4),
      i,
      j;
    var una = function (x, z, b, h, n, tapa) {
      for (var i = 0; i < n; i++) {
        var y0 = h * i / n,
          y1 = h * (i + 1) / n,
          w0 = b * (1 - i / n),
          w1 = b * (1 - (i + 0.86) / n),
          li = tapa && i / n > 0.76,
          c = li ? lis : tn(T[Math.floor(azar(i * 3.3 + x) * 4)], 0.90 + 0.16 * azar(i * 7 + z));
        [[1, 0], [0, 1], [-1, 0], [0, -1]].forEach(function (d) {
          var A = function (w, y, s) {
            return d[0] ? [x + d[0] * w, y, z + s * w * d[0]] : [x - s * w * d[1], y, z + d[1] * w];
          };
          cara4(m, A(w0, y0, -1), A(w0, y0, 1), A(w1, y1, 1), A(w1, y1, -1), c, 0, norma([d[0], 0.75, d[1]]));
        });
      }
    };
    if (o.suelo) {
      var nn = 60,
        R = 7000,
        pt = function (i, j) {
          var x = (i / nn - 0.5) * 2,
            z = (j / nn - 0.5) * 2,
            q = 0.25 + 0.75 * Math.max(Math.abs(x), Math.abs(z));
          return [x * q * R, -1, z * q * R];
        };
      for (j = 0; j < nn; j++) for (i = 0; i < nn; i++) cara4(m, pt(i, j), pt(i, j + 1), pt(i + 1, j + 1), pt(i + 1, j), tn(col(0xDDC08C), 0.93 + 0.12 * C.fbm(i / 5 + 2, j / 5, 2)), 0, U);
    }
    una(0, 0, 115 * o.k, 146 * o.k, 46, false);
    una(-330 * o.k, -300 * o.k, 108 * o.k, 143 * o.k, 46, true);
    una(-600 * o.k, -640 * o.k, 54 * o.k, 65 * o.k, 24, false);
    [[-660, -760], [-610, -790], [-560, -800]].forEach(function (q) {
      una(q[0] * o.k, q[1] * o.k, 22 * o.k, 28 * o.k, 9, false);
    });
    // la ciudad y el verde, a lo lejos
    for (i = 0; i < 900; i++) {
      var a = lerp(20, 150, azar(i * 3.1)) * G2R,
        d = lerp(620, 2600, Math.pow(azar(i * 5.7), 0.8)) * o.k,
        x = Math.sin(a) * d,
        z = Math.cos(a) * d,
        w = lerp(9, 24, azar(i * 7.3)) * o.k,
        h = lerp(8, 34, azar(i * 9.1)) * o.k;
      m.viga([x, h / 2, z - w], [x, h / 2, z + w], w * lerp(0.6, 1, azar(i)), h / 2, tn(T[i % 4], 0.88 + 0.2 * azar(i * 2.2)), 0);
    }
    for (i = 0; i < 260; i++) {
      a = lerp(20, 150, azar(i * 4.7)) * G2R;
      d = lerp(560, 2400, azar(i * 6.1)) * o.k;
      C.bulto(m, [Math.sin(a) * d, 2, Math.cos(a) * d], lerp(8, 26, azar(i * 2.9)) * o.k, i, col(i % 2 ? 0x6E8A44 : 0x5B7A3C), 0, {
        d: 1,
        ru: 0.6,
        ey: 0.4
      });
    }
    return m.geo();
  }
  Object.assign(C, {
    caja: cajaL,
    asa: asa,
    agarraA: agarraA,
    colgado: colgado,
    inclina: inclina,
    cara4: cara4,
    cumulos: cumulos,
    campos: campos,
    cieloAbierto: cieloAbierto,
    vientoDe: vientoDe,
    baseTabla: baseTabla,
    enTabla: enTabla,
    estela: estela,
    piramides: piramides,
    PUERTA: PUERTA,
    giraV: gira
  });
  LUZ.altura = Object.assign({}, LUZ.dia, {
    sol: [-0.52, 0.62, 0.42],
    solC: 0xFFF1D8,
    solK: 1.72,
    amb: 0x7FB2F0,
    ambK: 0.62,
    hor: 0xDCE8F4,
    horK: 0.55,
    reb: 0xE6EEF8,
    rebK: 0.62,
    niebla: 0xBFD8EE,
    nieblaSol: 0xFFF3DC,
    dens: 0.00011,
    blando: 0.014,
    cielo: {
      alto: 0x1E5FB4,
      medio: 0x63A4E0,
      bajo: 0xD3E6F4,
      halo: 0xFFF3D6,
      haloK: 0.9,
      nubes: 0,
      nube: 0xFFFFFF,
      tam: 1.3
    }
  });
  LUZ.alturaOro = Object.assign({}, LUZ.altura, {
    sol: [-0.72, 0.26, 0.40],
    solC: 0xFFD29A,
    solK: 2.0,
    hor: 0xF2D8BC,
    reb: 0xE8D4C8,
    niebla: 0xE6CDB8,
    nieblaSol: 0xFFDCA8,
    dens: 0.00016,
    cielo: {
      alto: 0x2F62AE,
      medio: 0x88AEDC,
      bajo: 0xF6D9B4,
      halo: 0xFFD08A,
      haloK: 1.3,
      nubes: 0,
      nube: 0xFFF0DC,
      tam: 1.8
    }
  });
  // el sol del lado de la puerta del avion
  LUZ.alturaPuerta = Object.assign({}, LUZ.altura, {
    sol: [0.60, 0.52, 0.42]
  });
  LUZ.hangar = Object.assign({}, LUZ.dia, {
    sol: [0.30, 0.80, -0.52],
    solC: 0xFFF2DC,
    solK: 1.15,
    amb: 0xCFD8E4,
    ambK: 0.95,
    hor: 0xE8E2D6,
    horK: 0.75,
    reb: 0xD8D2C4,
    rebK: 0.60,
    niebla: 0xE4E6E4,
    dens: 0.0022
  });
})(window);
