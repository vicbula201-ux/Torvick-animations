/* GENERADO por compilar.js desde cine-via.jsx — no editar a mano. */
/* ============================================================
   CINE-VIA — agrega a window.CINE la carretera de asfalto, para correr o pedalear por ella:
     C.via(id, o)      una carretera que sigue a z: { pen, cur, sube, alto, cae, hondo, berma, rug, ondas, tierra, tierra2, asfalto,
                       siega (-1: tierra seca con piedritas, -2: salar), espejo (0..1: el espejismo del calor) }
                       da { R(z) (la x del eje), ALTO(x, z), lugar(z, mas), libre(a, b), pon(ob, nombre, geo, mas) }
     C.via.pintura / defensa / cerca / sierra / sierra2 (ob, V, ...)
     C.via.corre(V, o)      quien corre: { pose(u), o(u), junto(u, [x, y, z]) }; o: { z, d (del eje), v, f, paso, retoca }
     C.via.rueda(V, o)      quien va en bici: { pose(u), bici(ob, u, id, cs), junto(u, v) }
     C.via.camioneta(ob, id, M, o)   la camioneta de apoyo
     C.via.con / cam4 / sigue        las camaras: pegada a quien va, de A a B, quieta que sigue
     C.relieve(id, o)       la ruta en relieve, para contarla de un vistazo: { kms: [[km, metros]...], LM, HM, tonos, ... }
     G.toldo / botella / cono / nevera / postes   lo que hay al lado de la carretera
   La usan alto-de-letras.jsx, badwater-3d.jsx, ticlio-3d.jsx y letras-libano-3d.jsx.
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    K = global.CINET,
    ve = K.vec,
    clamp = C.clamp,
    lerp = C.lerp,
    suave = C.suave,
    azar = C.azar;
  var add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    norma = ve.norma,
    mez = ve.mez,
    cruz = ve.cruz;
  var _c = {};
  function una(id, f) {
    return _c[id] || (_c[id] = f());
  }
  function pone(ob, id, f, mas) {
    ob.push(Object.assign({
      id: id,
      geo: una(id, f)
    }, mas || {}));
  }
  var MED = 3.4,
    CARRIL = -1.75;
  function via(id, o) {
    o = Object.assign({
      pen: 0.07,
      cur: [[5, 40, 0], [2, 17, 1]],
      sube: 0.8,
      alto: 26,
      cae: 0.7,
      hondo: 40,
      berma: 1.3,
      rug: 1,
      ondas: 9,
      tierra: 0x47682A,
      tierra2: 0x7E8E42,
      asfalto: 0x4E4F52,
      z: [0, 90]
    }, o);
    var R = function (z) {
      var x = 0;
      for (var i = 0; i < o.cur.length; i++) x += o.cur[i][0] * Math.sin(z / o.cur[i][1] + o.cur[i][2]);
      return x;
    };
    var EJE = function (x, z) {
      var dx = R(z + 0.5) - R(z - 0.5);
      return [(x - R(z)) / Math.sqrt(1 + dx * dx), z];
    };
    var ALTO = function (x, z) {
      var d = EJE(x, z)[0],
        a = Math.abs(d),
        y = o.pen * clamp(z, -260, 460);
      if (a < MED) return y - 0.012 * a;
      y -= 0.04 + 0.10 * suave(MED, MED + 1, a);
      var w = a - MED - 0.7;
      if (w <= 0) return y;
      if (d > 0) y += o.alto * (1 - Math.exp(-w * o.sube / Math.max(0.1, o.alto))) * suave(0, 2.2, w);else {
        var v = Math.max(0, w - o.berma);
        y -= o.hondo * (1 - Math.exp(-v * o.cae / Math.max(0.1, o.hondo))) * suave(0, 2, v);
      }
      return y + o.rug * 0.9 * (C.fbm(x * 0.21 + 9, z * 0.21, 4) - 0.42) * suave(0, 4, w) + o.ondas * (C.fbm(x * 0.022 + 4, z * 0.022 + 2, 4) - 0.45) * suave(10, 60, w);
    };
    var V = Object.assign({
      id: id,
      R: R,
      EJE: EJE,
      ALTO: ALTO
    }, o);
    V.lugar = function (z, m) {
      return Object.assign({
        alto: ALTO,
        eje: EJE,
        centro: [R(z), z],
        rumbo: 0,
        largo: [-16, 22],
        ancho: [-10, 10],
        paso: 0.32,
        lejos: 1300,
        suelo: 'pista',
        medio: MED,
        siega: o.siega || 0,
        espejo: o.espejo || 0,
        pianoL: false,
        pianoR: false,
        asfalto: o.asfalto,
        arena: o.tierra,
        arena2: o.tierra2
      }, m || {});
    };
    // la distancia al eje (para no sembrar en el asfalto)
    V.libre = function (a, b) {
      return function (x, z) {
        var d = EJE(x, z)[0];
        return d > -(MED + (b == null ? a : b)) && d < MED + a;
      };
    };
    V.pon = function (ob, n, f, m) {
      pone(ob, id + n, f, m);
    };
    return V;
  }
  // la doble linea amarilla y las blancas del borde
  function pintura(ob, V) {
    V.pon(ob, 'raya', function () {
      var L = [],
        z0 = V.z[0] - 50,
        z1 = V.z[1] + 130;
      [[-0.12, 0xF2B705, 0.10], [0.12, 0xF2B705, 0.10], [-3.12, 0xECE8DE, 0.10], [3.12, 0xECE8DE, 0.10]].forEach(function (q) {
        var p = [];
        for (var z = z0; z <= z1; z += 2) p.push([V.R(z) + q[0], z]);
        L.push({
          geo: C.cinta(V.ALTO, p, q[2], q[1], {
            paso: 1.2,
            y: 0.028
          }),
          color: q[1]
        });
      });
      return C.juntar(L);
    }, {
      linea: 0,
      sombra: false
    });
  }
  // la defensa de metal del lado del barranco, con sus postes y sus reflectores
  function defensa(ob, V, z0, z1) {
    V.pon(ob, 'def' + z0, function () {
      var m = new C.Malla(),
        c = C.colorL(0xB8BDC0),
        z,
        x = function (z) {
          return V.R(z) - MED - 0.85;
        },
        y = function (z) {
          return V.ALTO(x(z), z);
        };
      for (z = z0; z < z1; z += 2) {
        var a = [x(z), y(z), z],
          b = [x(z + 2), y(z + 2), z + 2];
        [0.52, 0.68].forEach(function (h) {
          m.viga(add(a, [0, h, 0]), add(b, [0, h, 0]), 0.055, 0.028, c, 3, [0, 1, 0]);
        });
        m.viga(add(a, [0, 0.60, 0]), add(b, [0, 0.60, 0]), 0.05, 0.012, C.colorL(0x8E9296), 3, [0, 1, 0]);
        m.viga(add(a, [-0.07, -0.5, 0]), add(a, [-0.07, 0.72, 0]), 0.05, 0.04, C.colorL(0x7C8084), 3, [0, 0, 1]);
        if (Math.round((z - z0) / 2) % 3 === 0) m.viga(add(a, [0.045, 0.60, -0.06]), add(a, [0.045, 0.60, 0.06]), 0.008, 0.045, C.colorL(0xFFC800), 7, [0, 1, 0]);
      }
      return m.geo();
    }, {
      linea: 0.0012
    });
  }
  // la cerca de los potreros: postes y alambre
  function cerca(ob, V, lado, d, z0, z1) {
    V.pon(ob, 'cer' + lado + z0, function () {
      var m = new C.Malla(),
        P = [];
      for (var z = z0, i = 0; z <= z1; z += 2.6, i++) {
        var x = V.R(z) + lado * (MED + d),
          y = V.ALTO(x, z),
          k = 0.06 * (azar(i * 3) - 0.5);
        m.viga([x, y - 0.3, z], [x + k, y + 1.12, z + k], 0.045, 0.045, C.tonoL(0x7A6248, 0.8 + 0.4 * azar(i)), 0, [0, 0, 1]);
        P.push([x + k, y, z + k]);
      }
      [0.35, 0.68, 1.0].forEach(function (h) {
        for (var i = 0; i < P.length - 1; i++) m.tubo([add(P[i], [0, h, 0]), add(mez(P[i], P[i + 1], 0.5), [0, h - 0.03, 0]), add(P[i + 1], [0, h, 0])], 0.006, C.colorL(0x4A4642), 3, 4);
      });
      return m.geo();
    }, {
      linea: 0.001
    });
  }
  function sierra(ob, id, tonos, alto, hunde, mas) {
    pone(ob, 'si' + id, function () {
      return C.montanas(Object.assign({
        dist: 1050,
        alto: alto,
        sem: 7,
        desde: -178,
        hasta: 178,
        tonos: tonos,
        n: 640,
        hunde: hunde,
        fr: 17
      }, mas || {}));
    }, {
      linea: 0,
      sombra: false
    });
  }
  function sierra2(ob, id, tonos, alto, hunde, mas) {
    pone(ob, 'sj' + id, function () {
      return C.montanas(Object.assign({
        dist: 620,
        alto: alto,
        sem: 23,
        desde: -178,
        hasta: 178,
        tonos: tonos,
        n: 640,
        hunde: hunde,
        fr: 21
      }, mas || {}));
    }, {
      linea: 0,
      sombra: false
    });
  }
  Object.assign(via, {
    MED: MED,
    CARRIL: CARRIL,
    pintura: pintura,
    defensa: defensa,
    cerca: cerca,
    sierra: sierra,
    sierra2: sierra2
  });

  /* ---------------- quien va por ella ---------------- */
  function junto(o, a, v) {
    return [o[0] + Math.cos(a) * v[0] + Math.sin(a) * v[2], o[1] + v[1], o[2] - Math.sin(a) * v[0] + Math.cos(a) * v[2]];
  }
  function rumboDe(V, z) {
    return Math.atan2(V.R(z + 1) - V.R(z - 1), 2);
  }
  via.corre = function (V, o) {
    o = Object.assign({
      z: 0,
      d: CARRIL,
      v: 3.2,
      f: 1.46,
      sen: 1
    }, o || {});
    var A = C.actor(o.paso || C.CORRE, Object.assign({
      suelo: V.ALTO,
      ruta: function (s) {
        var z = o.z + o.sen * s;
        return [V.R(z) + o.d, z];
      }
    }, {
      v: o.v,
      f: o.f,
      fase: o.fase || 0
    }, o.mas || {}));
    var me = {
      A: A,
      z: function (u) {
        return o.z + o.sen * o.v * u;
      },
      o: function (u) {
        var z = me.z(u),
          x = V.R(z) + o.d;
        return [x, V.ALTO(x, z), z];
      },
      rum: function (u) {
        return rumboDe(V, me.z(u)) + (o.sen < 0 ? Math.PI : 0);
      },
      pose: function (u) {
        var p = C.locomocion(u, A);
        if (!o.retoca) return p;
        p = Object.assign({}, p);
        ['pelvis', 'abdomen', 'torax', 'cuello', 'cabeza'].forEach(function (n) {
          if (Array.isArray(p[n])) p[n] = p[n].slice();
        });
        return o.retoca(p, u, me) || p;
      },
      junto: function (u, v) {
        return junto(me.o(u), me.rum(u), v);
      }
    };
    return me;
  };
  via.rueda = function (V, o) {
    o = Object.assign({
      z: 0,
      d: CARRIL,
      v: 6,
      cad: 1.15,
      agacha: 0.4,
      sen: 1
    }, o || {});
    var B = C.ciclista(Object.assign({
      suelo: V.ALTO,
      ruta: function (s) {
        var z = o.z + o.sen * s;
        return [V.R(z) + (typeof o.d === 'function' ? o.d(z) : o.d), z];
      }
    }, o));
    var me = {
      B: B,
      R: function (u) {
        return C.pedalea(u, B);
      },
      pose: function (u) {
        var R = C.pedalea(u, B);
        return o.retoca ? o.retoca(R.pose, u, R) || R.pose : R.pose;
      },
      bici: function (ob, u, id, cs) {
        C.ponBici(ob, id || 'bk', C.pedalea(u, B), cs || o.cs);
      },
      o: function (u) {
        return C.pedalea(u, B).o;
      },
      junto: function (u, v) {
        var R = C.pedalea(u, B);
        return junto(R.o, R.rum, v);
      }
    };
    return me;
  };

  /* ---------------- la camioneta de apoyo: mira a +z, apoyada en y = 0 ---------------- */
  via.camioneta = function (ob, id, M, o) {
    o = Object.assign({
      color: 0xF4F1EA,
      raya: 0xFFC800,
      luces: 0,
      gira: 0
    }, o || {});
    var P = C.pieza;
    P.pon(ob, id, function () {
      var m = new C.Malla(),
        c = C.colorL(o.color),
        r = C.colorL(o.raya),
        n = C.colorL(0x202226),
        v = C.colorL(0x2C3A44),
        W = 0.90;
      // el perfil de costado, de atras hacia adelante: [z, y]
      var PF = [[-2.35, 0.42], [-2.42, 0.95], [-2.36, 1.55], [-2.22, 1.98], [-1.9, 2.06], [0.55, 2.04], [0.95, 1.92], [1.52, 1.30], [2.18, 1.12], [2.36, 0.88], [2.38, 0.46]],
        i,
        N = PF.length;
      var pt = function (i, s, k) {
        var q = PF[i],
          a = W * (q[1] > 1.2 ? lerp(1, 0.86, (q[1] - 1.2) / 0.86) : 1);
        return [s * a * (k || 1), q[1], q[0]];
      };
      for (i = 0; i < N - 1; i++) {
        var a = pt(i, 1),
          b = pt(i + 1, 1),
          d = pt(i + 1, -1),
          e = pt(i, -1),
          nn = norma(cruz(sub(b, a), sub(e, a))),
          ce = [0, 1.1, 0];
        if (ve.dot(nn, sub(a, ce)) < 0) nn = mul(nn, -1);
        var ids = [a, b, d, e].map(function (p) {
          return m.v(p, nn, i === 6 || i === 2 ? v : c, i === 6 || i === 2 ? 12 : 12, 1);
        });
        if (ve.dot(cruz(sub(b, a), sub(d, a)), nn) > 0) m.cuad(ids[0], ids[1], ids[2], ids[3]);else m.cuad(ids[3], ids[2], ids[1], ids[0]);
      }
      [1, -1].forEach(function (s) {
        var ids = PF.map(function (q, i) {
            return m.v(pt(i, s), [s, 0.12, 0], c, 12, 1);
          }),
          cc = m.v([s * W * 0.98, 1.0, 0], [s, 0.12, 0], c, 12, 1);
        for (i = 0; i < N; i++) {
          var j = (i + 1) % N;
          if (s > 0) m.tri(cc, ids[i], ids[j]);else m.tri(cc, ids[j], ids[i]);
        }
        // ventanas, raya y manijas
        [[-2.05, -1.05, 1.36, 1.84], [-0.95, -0.02, 1.36, 1.84], [0.08, 1.0, 1.36, 1.80]].forEach(function (q, i) {
          var x = function (y) {
              return s * (W * lerp(1, 0.86, (y - 1.2) / 0.86) + 0.012);
            },
            t = i === 2 ? 0.42 : 0;
          var L = [[x(q[2]), q[2], q[0]], [x(q[2]), q[2], q[1] + t * 0.6], [x(q[3]), q[3], q[1] - t * 0.6], [x(q[3]), q[3], q[0]]].map(function (p) {
            return m.v(p, [s, 0.2, 0], v, 12, 1);
          });
          if (s > 0) m.cuad(L[3], L[2], L[1], L[0]);else m.cuad(L[0], L[1], L[2], L[3]);
        });
        m.viga([s * (W + 0.008), 0.98, -2.3], [s * (W + 0.008), 0.98, 2.2], 0.075, 0.012, r, 12, [0, 1, 0]);
        m.viga([s * (W + 0.01), 0.50, -0.98], [s * (W + 0.01), 0.50, 0.98], 0.07, 0.03, n, 0, [0, 1, 0]);
        [1.45, -1.45].forEach(function (z) {
          var ng = C.colorL(0x17181B),
            ct = m.v([s * (W + 0.028), 0.40, z], [s, 0, 0], ng, 0, 0.5),
            an = null,
            q;
          for (q = 0; q <= 20; q++) {
            var g = -0.12 + q / 20 * (Math.PI + 0.24),
              e = m.v([s * (W + 0.028), 0.40 + 0.43 * Math.sin(g), z + 0.45 * Math.cos(g)], [s, 0, 0], ng, 0, 0.8);
            if (an != null) {
              if (s > 0) m.tri(ct, e, an);else m.tri(ct, an, e);
            }
            an = e;
          }
        });
        m.viga([s * (W + 0.02), 1.32, 1.05], [s * (W + 0.20), 1.34, 1.02], 0.09, 0.05, n, 12, [0, 1, 0]);
      });
      m.viga([-0.86, 0.52, 2.42], [0.86, 0.52, 2.42], 0.13, 0.07, n, 0, [0, 1, 0]);
      m.viga([-0.86, 0.52, -2.44], [0.86, 0.52, -2.44], 0.13, 0.07, n, 0, [0, 1, 0]);
      // el portaequipaje con las cajas de hielo
      [-0.62, 0.62].forEach(function (x) {
        m.viga([x, 2.13, -1.9], [x, 2.13, 0.5], 0.02, 0.02, n, 3, [0, 1, 0]);
      });
      [-1.7, -0.7, 0.3].forEach(function (z) {
        m.viga([-0.66, 2.13, z], [0.66, 2.13, z], 0.02, 0.02, n, 3, [0, 1, 0]);
      });
      m.viga([-0.42, 2.30, -1.5], [-0.42, 2.30, -0.7], 0.22, 0.16, C.colorL(0x2B6FC4), 0, [1, 0, 0]);
      m.viga([0.36, 2.28, -1.6], [0.36, 2.28, -0.5], 0.26, 0.14, C.colorL(0xE03A2F), 0, [1, 0, 0]);
      [-0.62, 0.62].forEach(function (x) {
        m.viga([x, 0.86, 2.36], [x, 0.86, 2.41], 0.16, 0.085, C.colorL(0xFFF4D2), o.luces ? 7 : 12, [0, 1, 0]);
        m.viga([x * 1.16, 0.98, -2.42], [x * 1.16, 0.98, -2.45], 0.07, 0.13, C.colorL(0xE03A2F), o.luces ? 7 : 12, [1, 0, 0]);
      });
      return m.geo();
    }, M, {
      g: 'vca' + o.color + (o.luces ? 'l' : ''),
      linea: 0.0015
    });
    // las llantas: goma, aro claro de cinco rayos y tuerca; el eje es x (las piezas de C.pieza giran en GRADOS)
    [[0.85, 1.45], [-0.85, 1.45], [0.85, -1.45], [-0.85, -1.45]].forEach(function (w, i) {
      P.pon(ob, id + 'r' + i, function () {
        var L = [P.torno([[0.235, -0.115], [0.33, -0.112], [0.358, -0.085], [0.365, -0.045], [0.365, 0.045], [0.358, 0.085], [0.33, 0.112], [0.235, 0.115]], 0x1C1D20, 0, [0, 0, 0], [0, 0, 90], 40), P.cil(0.238, 0.238, 0.17, 0x2A2C31, 0, [0, 0, 0], [0, 0, 90], 32), P.torno([[0.205, -0.112], [0.24, -0.116], [0.24, 0.116], [0.205, 0.112]], 0xC8CCD0, 12, [0, 0, 0], [0, 0, 90], 36), P.cil(0.062, 0.062, 0.232, 0xC8CCD0, 12, [0, 0, 0], [0, 0, 90], 18)];
        for (var k = 0; k < 5; k++) {
          var g = k * 72 * C.G2R;
          L.push(P.caja(0.205, 0.165, 0.052, 0xC8CCD0, 12, [0, Math.cos(g) * 0.135, Math.sin(g) * 0.135], [k * 72, 0, 0]));
        }
        return C.juntar(L);
      }, new global.THREE.Matrix4().multiplyMatrices(M, C.Mr([w[0], 0.365, w[1]], o.gira, 0, 0)), {
        g: 'vcar',
        linea: 0.0013
      });
    });
  };

  /* ---------------- las camaras ---------------- */
  // pegada a S (S.o(u) da donde va), en ejes del mundo
  via.con = function (S, pa, ma, pb, mb, f, o) {
    o = o || {};
    pb = pb || pa;
    mb = mb || ma;
    return function (q, t, u) {
      var e = o.lin ? q : lerp(q, suave(0, 1, q), 0.6),
        c = (o.de || S.o)(u);
      return {
        p: add(c, add(mez(pa, pb, e), C.mano(t, o.mano == null ? 0.02 : o.mano, 3))),
        m: add(c, mez(ma, mb, e)),
        fov: f.length ? lerp(f[0], f[1], e) : f,
        libre: true,
        ap: o.ap == null ? 0.003 : o.ap,
        rola: o.r ? lerp(o.r[0], o.r[1], e) : 0,
        baja: o.baja
      };
    };
  };
  via.cam4 = function (a, m, b, n, f, o) {
    o = o || {};
    return function (q, t) {
      var e = o.lin ? q : lerp(q, suave(0, 1, q), 0.7);
      return {
        p: add(mez(a, b, e), C.mano(t, o.mano == null ? 0.02 : o.mano, 3)),
        m: mez(m, n, e),
        fov: f.length ? lerp(f[0], f[1], e) : f,
        libre: true,
        ap: o.ap == null ? 0.002 : o.ap,
        rola: o.r ? lerp(o.r[0], o.r[1], e) : 0,
        baja: o.baja
      };
    };
  };
  via.sigue = function (S, p, d, f, o) {
    o = o || {};
    return function (q, t, u) {
      return {
        p: add(o.b ? mez(p, o.b, q) : p, C.mano(t, o.mano || 0.02, 3)),
        m: add(S.o(clamp(u, o.min == null ? -9 : o.min, o.max == null ? 99 : o.max)), d || [0, 0, 0]),
        fov: f.length ? lerp(f[0], f[1], q) : f,
        libre: true,
        ap: 0.003,
        rola: o.r ? lerp(o.r[0], o.r[1], q) : 0
      };
    };
  };

  /* ---------------- la ruta en relieve ----------------
     Vista desde z negativo: la salida queda a la izquierda. o: { kms: [[km, m]...], LM (largo), HM (alto), base (m), tonos: [abajo ... arriba], capas, sem, viste(m, R) } */
  C.relieve = function (id, o) {
    o = Object.assign({
      LM: 12,
      HM: 3.4,
      tonos: [0x86A83E, 0x3F7E36, 0x2C6A3A, 0xB79E56, 0x9A8E7A],
      capas: [0x6B4A30, 0x8A6240, 0xA87E52, 0xC79C68],
      sem: 3,
      onda: 0.46
    }, o);
    var KT = o.kms[o.kms.length - 1][0],
      LM = o.LM,
      HM = o.HM,
      lo = Math.min.apply(null, o.kms.map(function (q) {
        return q[1];
      })),
      hi = Math.max.apply(null, o.kms.map(function (q) {
        return q[1];
      }));
    function alto(k) {
      return 0.22 + (C.curva(o.kms, clamp(k, 0, KT)) - lo) / (hi - lo) * HM;
    }
    function kX(x) {
      return (LM / 2 - x) / LM * KT;
    }
    var fk = 80 / KT;
    function zR(k) {
      k *= fk;
      return -0.10 + 0.34 * Math.sin(k * o.onda) * suave(0, 12, k) + 0.16 * Math.sin(k * 1.1);
    }
    function H(x, z) {
      var k = kX(x),
        h = alto(k),
        d = z - zR(k),
        a = Math.abs(d),
        v = suave(0.10, 0.9, a);
      return Math.max(0.05, h + v * ((d > 0 ? 0.55 : -0.42) * a * (0.12 + 0.88 * h / HM) + 0.75 * (C.fbm(x * 1.1 + o.sem, z * 1.1 + 5, 4) - 0.46) * (0.12 + h / HM)) + 0.10 * (C.fbm(x * 4, z * 4, 3) - 0.5) * v * (0.3 + h / HM));
    }
    var R = {
      alto: alto,
      H: H,
      zR: zR,
      KT: KT,
      x: function (k) {
        return LM / 2 - k / KT * LM;
      },
      en: function (k) {
        var x = LM / 2 - k / KT * LM,
          z = zR(k);
        return [x, H(x, z) + 0.035, z];
      }
    };
    function pieza() {
      var m = new C.Malla(),
        nx = 320,
        nz = 74,
        z0 = -1.35,
        z1 = 1.75,
        L = C.colorL,
        mx = C.mezclaL,
        ids = [],
        i,
        j,
        T = o.tonos.map(L),
        nt = T.length - 1;
      var tono = function (h, f) {
        var u = clamp((h - 0.2) / HM + (f - 0.5) * 0.12, 0, 1) * nt,
          a = Math.min(nt - 1, Math.floor(u));
        return mx(T[a], T[a + 1], suave(0.2, 0.8, u - a));
      };
      for (j = 0; j <= nz; j++) for (i = 0; i <= nx; i++) {
        var x = lerp(-LM / 2, LM / 2, i / nx),
          z = lerp(z0, z1, j / nz),
          h = H(x, z),
          e = 0.03,
          n = norma([H(x - e, z) - H(x + e, z), 2 * e, H(x, z - e) - H(x, z + e)]),
          f = C.fbm(x * 2.3, z * 2.3 + 7, 3),
          c = tono(h, f),
          os = 0.78 + 0.4 * f;
        ids.push(m.v([x, h, z], n, {
          r: c.r * os,
          g: c.g * os,
          b: c.b * os
        }, 0, 0.7 + 0.3 * n[1]));
      }
      for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
        var q = j * (nx + 1) + i;
        m.cuad(ids[q], ids[q + nx + 1], ids[q + nx + 2], ids[q + 1]);
      }
      var corte = function (P, n) {
        for (var s = 0; s < 8; s++) {
          var ant = null;
          P.forEach(function (p) {
            var h = H(p[0], p[1]),
              y0 = -0.45 + (h + 0.45) * s / 8,
              y1 = -0.45 + (h + 0.45) * (s + 1) / 8,
              w = 0.03 * Math.sin(p[0] * 3 + s),
              c = L(o.capas[(s * 3 + 1) % 4]),
              a = m.v([p[0], y0 + (s ? w : 0), p[1]], n, c, 0, 0.9),
              b = m.v([p[0], y1 + (s < 7 ? 0.03 * Math.sin(p[0] * 3 + s + 1) : 0), p[1]], n, c, 0, 0.95);
            if (ant) m.cuad(ant[0], a, b, ant[1]);
            ant = [a, b];
          });
        }
      };
      var fr = [];
      for (i = 0; i <= nx; i++) fr.push([lerp(-LM / 2, LM / 2, i / nx), z0]);
      corte(fr.reverse(), [0, 0, -1]);
      [-1, 1].forEach(function (s) {
        var Q = [];
        for (j = 0; j <= nz; j++) Q.push([s * LM / 2, lerp(z0, z1, j / nz)]);
        corte(s > 0 ? Q.reverse() : Q, [s, 0, 0]);
      });
      m.viga([-LM / 2 - 0.12, -0.55, (z0 + z1) / 2], [LM / 2 + 0.12, -0.55, (z0 + z1) / 2], (z1 - z0) / 2 + 0.12, 0.12, L(0x17181B), 12);
      if (o.viste) o.viste(m, R);
      return m.geo();
    }
    R.pon = function (ob) {
      pone(ob, id + 'rel', pieza, {
        linea: 0.0012
      });
      pone(ob, 'tablonR', function () {
        var m = new C.Malla();
        for (var i = 0; i < 15; i++) m.viga([-13, -0.76, -6.6 + i], [13, -0.76, -6.6 + i], 0.492, 0.05, C.tonoL(0xA8815A, 0.82 + 0.34 * azar(i * 3)), 0);
        return m.geo();
      }, {
        linea: 0.0009
      });
    };
    R.trazo = function (ob, idt, k0, k1, color, r) {
      if ((k1 - k0) * fk < 0.3) return;
      var P = [],
        n = Math.max(3, Math.round((k1 - k0) * fk * 3.5));
      for (var i = 0; i <= n; i++) P.push(R.en(lerp(k0, k1, i / n)));
      var m = new C.Malla();
      m.tubo(P, r, C.colorL(color), 7, 8);
      ob.push({
        id: idt,
        geo: m.geo(),
        linea: 0.0016,
        suelta: true
      });
    };
    R.alfiler = function (ob, idt, p, color, t, cuando, k) {
      var u = t - cuando;
      if (u < 0) return;
      var y = u < 0.22 ? 1.6 * (1 - Math.pow(u / 0.22, 2)) : 0.16 * Math.exp(-(u - 0.22) * 7) * Math.abs(Math.sin((u - 0.22) * 15)),
        g = una('alfR' + color, function () {
          var T = global.THREE;
          return C.juntar([{
            geo: new T.SphereGeometry(0.17, 24, 16),
            color: color,
            tipo: 12,
            p: [0, 0.62, 0]
          }, {
            geo: new T.SphereGeometry(0.075, 16, 12),
            color: 0xF8F6F0,
            tipo: 12,
            p: [0, 0.63, -0.115]
          }, {
            geo: new T.ConeGeometry(0.145, 0.52, 24),
            color: color,
            tipo: 12,
            p: [0, 0.27, 0],
            r: [180, 0, 0]
          }]);
        });
      ob.push({
        id: idt,
        geo: g,
        M: C.Mt([p[0], p[1] + y, p[2]], 0, k || 1),
        linea: 0.0016
      });
    };
    R.LUGAR = {
      alto: function () {
        return -0.95;
      },
      centro: [0, 0],
      rumbo: 0,
      largo: [-10, 10],
      ancho: [-10, 10],
      paso: 2,
      lejos: 300,
      suelo: 'pasto',
      arena: 0xE8C98A,
      arena2: 0xE8C98A
    };
    R.LUZ = {
      sol: [0.42, 0.62, -0.55],
      solC: 0xFFF0D2,
      solK: 1.75,
      amb: 0xD8E4F0,
      ambK: 0.62,
      hor: 0xF0E2C4,
      horK: 0.55,
      reb: 0xE8C98A,
      rebK: 0.35,
      niebla: 0xF2D9A4,
      nieblaSol: 0xFFE9BC,
      dens: 0.030,
      blando: 0.03,
      cielo: {
        alto: 0xF2D9A4,
        medio: 0xF2D9A4,
        bajo: 0xF2D9A4,
        halo: 0xFFF2D0,
        haloK: 0.6,
        nubes: 0,
        nube: 0xffffff,
        tam: 1
      }
    };
    return R;
  };

  /* ---------------- al lado de la carretera ---------------- */
  var G = C.G,
    P = C.pieza;
  // el toldo de un puesto: cuatro patas y la tela a dos aguas; o.mesa: con su mesa de vasos
  G.toldo = function (ob, id, p, ry, o) {
    o = Object.assign({
      color: 0xFFC800,
      w: 3.0,
      d: 2.6,
      h: 2.25,
      mesa: true
    }, o || {});
    P.pon(ob, id, function () {
      var m = new C.Malla(),
        W = o.w / 2,
        D = o.d / 2,
        h = o.h,
        c = C.colorL(o.color),
        c2 = C.tonoL(o.color, 0.82),
        g = C.colorL(0xC8CCD0),
        i,
        V = function (a, n, q) {
          return m.v(a, n, q, 2, 1);
        };
      [[W, D], [-W, D], [W, -D], [-W, -D]].forEach(function (q) {
        m.viga([q[0], 0, q[1]], [q[0], h, q[1]], 0.025, 0.025, g, 3, [0, 0, 1]);
      });
      var T = [0, h + 0.75, 0],
        E = [[-W - 0.08, h, D + 0.08], [W + 0.08, h, D + 0.08], [W + 0.08, h, -D - 0.08], [-W - 0.08, h, -D - 0.08]];
      for (i = 0; i < 4; i++) {
        var a = E[i],
          b = E[(i + 1) % 4],
          n = norma(cruz(sub(b, a), sub(T, a))),
          co = i % 2 ? c2 : c;
        if (n[1] < 0) n = mul(n, -1);
        m.tri(V(a, n, co), V(b, n, co), V(T, n, co));
        m.tri(V(b, mul(n, -1), c2), V(a, mul(n, -1), c2), V(T, mul(n, -1), c2));
        var f = norma([(a[0] + b[0]) / 2, 0, (a[2] + b[2]) / 2]),
          q = [V(add(a, [0, -0.24, 0]), f, co), V(add(b, [0, -0.24, 0]), f, co), V(b, f, co), V(a, f, co)];
        m.cuad(q[0], q[1], q[2], q[3]);
        m.cuad(q[3], q[2], q[1], q[0]);
      }
      if (o.mesa) {
        m.viga([-W * 0.8, 0.78, D * 0.35], [W * 0.8, 0.78, D * 0.35], 0.34, 0.022, C.colorL(0xF1EEE6), 0);
        [-1, 1].forEach(function (s) {
          [0.1, 0.6].forEach(function (z) {
            m.viga([s * W * 0.72, 0, D * z], [s * W * 0.72, 0.76, D * z], 0.02, 0.02, g, 3, [0, 0, 1]);
          });
        });
        for (i = 0; i < 14; i++) {
          var x = lerp(-W * 0.7, W * 0.7, i % 7 / 6),
            z = D * 0.35 + (i < 7 ? 0.18 : -0.02);
          m.tubo([[x, 0.80, z], [x, 0.90, z]], 0.034, C.colorL([0xF4F1EA, 0x7FC4E8, 0xF4F1EA][i % 3]), 12, 9);
        }
        m.viga([-W * 0.75, 0.93, D * 0.05], [-W * 0.35, 0.93, D * 0.05], 0.15, 0.13, C.colorL(0x2B6FC4), 0);
        m.viga([W * 0.30, 0.92, D * 0.05], [W * 0.75, 0.92, D * 0.05], 0.14, 0.12, C.colorL(0xE07A2B), 0);
      }
      return m.geo();
    }, C.Mt(p, ry), {
      g: 'tol' + o.color + o.mesa + o.w,
      linea: 0.0014
    });
  };
  // la botella: apoyada en el origen, la boca arriba (+y); mide 24 cm
  G.botella = function (ob, id, M, c) {
    P.pon(ob, id, function () {
      return C.juntar([P.torno([[0, 0], [0.030, 0], [0.034, 0.008], [0.034, 0.080], [0.029, 0.095], [0.029, 0.115], [0.034, 0.130], [0.034, 0.170], [0.024, 0.188], [0, 0.188]], c || 0x7FC4E8, 12, null, null, 24), P.torno([[0, 0.186], [0.026, 0.186], [0.026, 0.206], [0.014, 0.210], [0.012, 0.236], [0, 0.238]], 0x24262B, 12, null, null, 20)]);
    }, M, {
      g: 'botv' + (c || 0),
      linea: 0.0009
    });
  };
  G.cono = function (ob, id, p, k) {
    P.pon(ob, id, function () {
      return C.juntar([P.caja(0.40, 0.035, 0.40, 0x24262B, 0, [0, 0.018, 0]), P.torno([[0, 0.03], [0.155, 0.03], [0.110, 0.24], [0, 0.24]], 0xE8622A, 0, null, null, 26), P.torno([[0, 0.24], [0.110, 0.24], [0.080, 0.38], [0, 0.38]], 0xF4F1EA, 0, null, null, 26), P.torno([[0, 0.38], [0.080, 0.38], [0.035, 0.60], [0, 0.61]], 0xE8622A, 0, null, null, 26)]);
    }, C.Mt(p, 0, k || 1), {
      g: 'conov',
      linea: 0.0012
    });
  };
  // postes con reflector a los dos lados: de noche se prenden
  via.postes = function (ob, V, z0, z1, paso, noche) {
    V.pon(ob, 'pos' + z0 + (noche ? 'n' : ''), function () {
      var m = new C.Malla();
      for (var z = z0; z <= z1; z += paso) [1, -1].forEach(function (s) {
        var x = V.R(z) + s * (MED + 1.0),
          y = V.ALTO(x, z);
        m.viga([x, y - 0.2, z], [x, y + 1.0, z], 0.045, 0.02, C.colorL(0xE9E5DA), 0, [0, 0, 1]);
        m.viga([x, y + 0.80, z - 0.025], [x, y + 0.93, z - 0.025], 0.032, 0.006, C.colorL(s > 0 ? 0xFFC800 : 0xF4F1EA), noche ? 7 : 12, [0, 0, 1]);
      });
      return m.geo();
    }, {
      linea: 0.0012
    });
  };
  C.via = via;
})(window);
