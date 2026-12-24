/* GENERADO por compilar.js desde siete-errores-3d.jsx — no editar a mano. */
/* ============================================================
   LOS 7 ERRORES (diciembre de 2026) — id: siete-errores-3d
   El video que promociona la guia: los 7 errores en 1:24 y al final la pagina, el libro y el precio de lanzamiento.
   En el estilo cine, con la voz de Victor.
   Fuentes: Schoenfeld 2017 y ACSM 2009 (sobrecarga progresiva), Pallares 2021 (recorrido completo), Hirshkowitz 2015
   (Sleep Health: de 7 a 9 horas para adultos), Vispute 2011 (J Strength Cond Res: los abdominales no bajaron la grasa de la
   barriga). El precio y la fecha son los de tienda/enlaces.js: US$3,99 hasta el 7 de enero.
   Las pantallas de la pagina: siete-errores-img.js (herramientas/pantallas.js). Las cosas: cine-cosas.jsx.
   ============================================================ */
(function (global) {
  'use strict';

  var C = global.CINE,
    ve = global.CINET.vec,
    add = ve.add,
    sub = ve.sub,
    mul = ve.mul,
    norma = ve.norma,
    lerp = C.lerp,
    clamp = C.clamp,
    suave = C.suave,
    curva = C.curva,
    azar = C.azar,
    LUZ = C.LUZ,
    G = C.G,
    P = C.pieza,
    pon = P.pon;
  var k = C.kit('siete-errores-3d', {}),
    Z = k.Z,
    TOR = k.TOR,
    plano = k.plano,
    habla = k.habla;
  var de = function (o) {
      return Object.assign({}, TOR, o);
    },
    AB = de({
      manoL: 'abierta',
      manoR: 'abierta'
    }),
    SIN = de({
      gorra: false,
      pelo: 0x3A2A20,
      manoL: 'abierta',
      manoR: 'abierta'
    });
  var SER = function (t) {
      return {
        boca: 'seria',
        cejas: 0.4,
        parpado: C.parpado(t, 0.4)
      };
    },
    TRISTE = function (t) {
      return {
        boca: 'seria',
        cejas: -0.55,
        alza: 0.35,
        parpado: C.parpado(t, 0.3)
      };
    },
    ESF = function (t) {
      return {
        boca: 'dientes',
        cejas: 0.9,
        parpado: 0.25 + 0.2 * Math.sin(t * 9)
      };
    },
    BIEN = function (t) {
      return {
        boca: 'sonrisa',
        cejas: 0.1,
        feliz: true,
        parpado: C.parpado(t, 0.2)
      };
    },
    FELIZ = function () {
      return {
        boca: 'abierta',
        abre: 0.7,
        feliz: true,
        cejas: 0.1,
        parpado: 0
      };
    },
    SUSTO = function () {
      return {
        boca: 'o',
        abre: 0.5,
        cejas: -0.5,
        alza: 0.9,
        parpado: 0
      };
    };
  function parado(u, o) {
    return C.parado(u, Object.assign({
      ancho: 0.14,
      peso: 0
    }, o || {}));
  }
  function sale(u, a) {
    var x = clamp((u - a) / 0.34, 0, 1),
      c = 1.9;
    return x <= 0 ? 0 : 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2);
  } // el rebote de lo que aparece
  function sent(Q, o) {
    var f = function (u) {
      return C.sentadilla(u, Object.assign({
        k: curva(Q, u),
        tiembla: 0.6
      }, o || {}));
    };
    return {
      pose: function (u) {
        return f(u).pose;
      },
      y: function (u) {
        return f(u).barra[1];
      },
      barra: function (ob, u, j) {
        G.barra(ob, 'b', f(u).barra, (o || {}).rumbo || 0, {
          juego: j || 'pesada'
        });
      }
    };
  }
  // las palmas arriba a los lados: "no se"
  function encoge(p, u, a, p0, ru) {
    var s = C.sitio(p0, ru || 0),
      w = 0.02 * Math.sin(u * 3.1);
    [['L', 1], ['R', -1]].forEach(function (n) {
      var q = n[1];
      C.lleva(p, n[0], s.w(q * 0.385, 1.13 + w, 0.25), a, {
        polo: s.d(q * 0.55, -1, -0.35),
        dedos: s.d(q * 0.62, 0.12, 0.75),
        pulgar: s.d(q * 0.8, 0.30, -0.6)
      });
    });
    p.hombroL = p.hombroR = 9 * a;
    return p;
  }
  function jarra(p, n, a, p0, ru) {
    var s = C.sitio(p0, ru || 0),
      q = n === 'L' ? 1 : -1;
    return C.lleva(p, n, s.w(q * 0.205, 1.02, 0.045), a, {
      polo: s.d(q, 0.05, -0.45),
      dedos: s.d(-q * 0.35, -0.45, 1),
      pulgar: s.d(-q * 0.3, 0.9, 0.35)
    });
  }
  // presenta con el brazo lo que tiene a un lado (n: 'L' hacia +x)
  function muestra(p, n, a, p0, ru, y, x) {
    var s = C.sitio(p0, ru || 0),
      q = n === 'L' ? 1 : -1;
    return C.lleva(p, n, s.w(q * (x || 0.42), y || 1.30, 0.18), a, {
      polo: s.d(q * 0.5, -1, -0.4),
      dedos: s.d(q, 0.12, 0.30),
      pulgar: s.d(q * 0.05, 0.85, -0.55)
    });
  }
  function abraza(p, n, a, p0, ru) {
    return p;
  }
  var LET = function (id, txt, w, h, o) {
    o = o || {};
    return C.senal('7e-' + id, [[txt, o.px || 0.62, o.c || '#14110F', '', 0.52]], w, h, Object.assign({
      y: -h / 2,
      postes: 0,
      fondo: '#FFFFFF',
      borde: '#14110F'
    }, o));
  };

  /* ---------------- el gancho ---------------- */
  plano(0, 1.36, 'entrenas', 'gym', {
    pose: function (u) {
      var a = 0.9 + u * 6.2;
      return C.curl(u, {
        p: [0, 0, 0],
        rumbo: -10,
        kL: 0.5 - 0.5 * Math.cos(a),
        kR: 0.5 + 0.5 * Math.cos(a)
      });
    },
    cara: ESF,
    sudor: 0.7,
    sala: {
      sinRack: true
    },
    obj: function (ob, u, t, F) {
      G.mancuerna(ob, 'ml', C.enPuno(F[0], 'L').M);
      G.mancuerna(ob, 'mr', C.enPuno(F[0], 'R').M);
    },
    polvo: function (e, u, t, F) {
      C.sudor(e, u, F[0], 6);
    },
    cam: [[-0.55, 0.95, 2.35], [0, 1.28, 0], [-0.25, 1.15, 1.75], [0, 1.36, 0], 50]
  });
  // el espejo: el reflejo es otro Tor del otro lado del marco
  function mira1(n, z, ru) {
    var q = n === 'L' ? 1 : -1;
    return function (u) {
      var p0 = [0.30, 0, z],
        p = parado(u, {
          p: p0,
          rumbo: ru
        }),
        s = C.sitio(p0, ru),
        a = suave(-0.35, 0.10, u) * (1 - 0.55 * suave(0.42, 0.85, u)),
        v = 0.010 * Math.sin(u * 16) * a;
      C.lleva(p, n, s.w(q * lerp(0.300, 0.350, a), lerp(1.02, 1.700, a) + v, lerp(0.10, 0.045, a)), 1, {
        polo: s.d(q, -0.35, -0.1),
        dedos: s.d(-q * 0.62 * a, lerp(-1, 0.72, a), 0.10 + 0.4 * (1 - a)),
        pulgar: s.d(0, 0.1, lerp(1, -1, a))
      });
      p.cabeza[1] += q * 20 * a;
      p.cabeza[0] += 14 * suave(0.42, 0.85, u);
      p.torax[0] += 5 * suave(0.42, 0.85, u);
      return p;
    };
  }
  plano(1.36, 2.42, 'el espejo', 'gym', {
    figs: [{
      pose: mira1('L', -0.95, 0),
      cara: TRISTE
    }, {
      modelo: TOR,
      pose: mira1('R', 0.55, 180),
      cara: TRISTE
    }],
    sala: {
      sinRack: true
    },
    sombra: function () {
      return [0.2, 0, -0.2, 2.6];
    },
    obj: function (ob) {
      G.espejo(ob, 'es', [0.02, 0, -0.20], 0);
    },
    cam: [[-0.98, 1.66, 2.75], [0.03, 1.62, -0.2], [-0.92, 1.66, 2.55], [0.03, 1.62, -0.2], 40, 3.7]
  });
  habla(2.42, 4.46, 'cometiendo', 'azotea', {
    gesto: 'mano',
    rumbo: 6,
    cam: [[0.42, 1.44, 2.05], [0, 1.36, 0], [0.26, 1.46, 1.72], [0, 1.40, 0], 46]
  });
  // arrastra los 7 errores
  (function () {
    var A = C.actor(C.CAMINA, {
        v: 0.62,
        f: 0.80,
        incl: 21,
        z: -0.5,
        x: 0,
        brazo: 30,
        codo: 60
      }),
      D = 0.74;
    function lug(i, u) {
      var z = -0.5 + 0.62 * u - 1.35 - i * 1.02;
      return [0.34 * i - 0.02 * i * i, D / 2, z];
    }
    plano(4.46, 6.72, 'los 7 errores', 'deposito', {
      modelo: de({
        cinto: 0xFFC800
      }),
      pose: function (u) {
        var q = C.locomocion(u, A);
        q.cabeza[0] -= 10;
        return q;
      },
      cara: ESF,
      sudor: 0.8,
      sombra: function () {
        return [0.6, 0, -2.6, 6];
      },
      obj: function (ob, u, t, F) {
        var c = C.pegado(F[0], 'pelvis', [0, 1.02, -0.13]),
          a = c;
        for (var i = 0; i < 7; i++) {
          var p = lug(i, u),
            S = LET('n' + (i + 1), '' + (i + 1), D, D, {
              px: 0.74,
              c: '#FFFFFF',
              fondo: '#D9362B',
              marco: 0
            }),
            f = add(p, [0, 0, D / 2 + 0.012]);
          pon(ob, 'blo' + i, function () {
            return C.juntar([P.blando([0, 0, 0], [D / 2, D / 2, D / 2 - 0.01], 0.03, 0xD9362B, 12)]);
          }, C.Mt(p, 0), {
            g: 'bloque7',
            linea: 0.0014
          });
          C.ponSenal(ob, 'nul' + i, S, add(p, [-D / 2 - 0.012, 0, 0]), -90, 0.86);
          (function (a, b, i) {
            pon(ob, 'cad' + i, function () {
              var m = new C.Malla();
              m.tubo([[0, 0, 0], [0, 0, 1]], 0.020, C.colorL(0x4A4D55), 3, 8);
              return m.geo();
            }, C.Me(a, [1, 0, 0], [0, 1, 0], sub(b, a)), {
              g: 'cadena7',
              linea: 0.0010
            });
          })(a, add(f, [0, -0.30, 0.02]), i);
          a = add(p, [0, 0, -D / 2]);
        }
      },
      cam: function (q, t, u) {
        var e = suave(-0.1, 1.1, q),
          g = -0.5 + 0.62 * u,
          m = C.mano(t, 0.014, 4);
        return {
          p: add([lerp(-1.45, -2.95, e), lerp(1.20, 2.35, e), g + lerp(2.35, 3.55, e)], m),
          m: [lerp(-0.02, -0.12, e), lerp(1.00, 0.86, e), g - lerp(0.35, 1.35, e)],
          fov: lerp(48, 52, e),
          foco: lerp(2.8, 4.6, e),
          ap: 0.003,
          libre: true,
          rola: lerp(-3, 0, e)
        };
      }
    });
  })();

  /* ---------------- 1 · sin plan ---------------- */
  plano(6.72, 8.98, 'sin un plan', 'gym', {
    modelo: AB,
    pose: function (u) {
      var p = parado(u, {
        p: [0, 0, 0]
      });
      encoge(p, u, suave(0.15, 0.6, u), [0, 0, 0]);
      p.cabeza[1] += 30 * Math.sin(u * 3.4) * suave(0, 0.3, u);
      return p;
    },
    cara: function (t) {
      return Object.assign(SER(t), {
        cejas: -0.5,
        alza: 0.5,
        mira: [Math.sin((t - 6.72) * 3.4), 0]
      });
    },
    sala: {
      sinRack: true
    },
    sombra: function () {
      return [0, 0, 0, 2.8];
    },
    obj: function (ob, u) {
      [[-0.82, 1.85, -0.35, -90, 0, 0xFFC800], [0.80, 1.95, -0.35, 90, 0, 0xD9362B], [-0.86, 1.05, -0.2, -90, 28, 0x14905F], [0.88, 1.20, -0.2, 90, -30, 0xFFC800], [0.05, 2.18, -0.5, 90, -88, 0xD9362B]].forEach(function (f, i) {
        var s = sale(u, 0.05 + i * 0.13);
        if (s > 0) G.flecha(ob, 'f' + i, C.Mr([f[0], f[1] + 0.03 * Math.sin(u * 3 + i), f[2]], f[4], f[3] + 9 * Math.sin(u * 2.6 + i * 1.7), 0).multiply(C.Mt([0, 0, -0.25 * s], 0, 0.50 * s)), f[5]);
      });
    },
    cam: [[0.35, 1.30, 4.2], [0, 1.34, 0], [-0.15, 1.35, 3.8], [0, 1.36, 0], 50]
  });
  // la semana: una lista de dias que se dan vuelta
  (function () {
    var DI = [['LUN', 1.52], ['MAR', 2.28], ['MIÉ', 1.66], ['JUE', 2.42], ['VIE', 1.80], ['SÁB', 2.56], ['DOM', 99]];
    function dia(ob, i, u) {
      var q = DI[i],
        kk = suave(q[1], q[1] + 0.32, u),
        on = kk >= 0.5,
        e = sale(u, -0.25 + i * 0.05),
        S = on ? C.senal('7e-dia1' + i, [], 1.18, 0.265, {
          y: -0.1325,
          postes: 0,
          fondo: '#14905F',
          borde: '#FFFFFF',
          pinta: function (c, W, H) {
            c.font = 0.66 * H + 'px "Archivo Black", Arial Black, Arial';
            c.fillStyle = '#FFFFFF';
            c.textAlign = 'left';
            c.textBaseline = 'middle';
            c.fillText(q[0], W * 0.09, H * 0.54);
            c.lineWidth = H * 0.13;
            c.lineCap = c.lineJoin = 'round';
            c.strokeStyle = '#FFFFFF';
            c.beginPath();
            c.moveTo(W * 0.74, H * 0.52);
            c.lineTo(W * 0.80, H * 0.72);
            c.lineTo(W * 0.91, H * 0.28);
            c.stroke();
          }
        }) : C.senal('7e-dia0' + i, [], 1.18, 0.265, {
          y: -0.1325,
          postes: 0,
          fondo: '#FBF8F1',
          borde: '#14110F',
          pinta: function (c, W, H) {
            c.font = 0.66 * H + 'px "Archivo Black", Arial Black, Arial';
            c.fillStyle = '#14110F';
            c.textAlign = 'left';
            c.textBaseline = 'middle';
            c.fillText(q[0], W * 0.09, H * 0.54);
            if (i === 6) {
              c.font = '700 ' + 0.36 * H + 'px "Barlow Semi Condensed", Arial';
              c.fillStyle = '#6E6A60';
              c.textAlign = 'right';
              c.fillText('DESCANSO', W * 0.93, H * 0.54);
            }
          }
        });
      if (e > 0) C.ponSenal(ob, 'dia' + i, S, [0.50, 2.14 - i * 0.284, -0.10], on ? 180 * kk - 180 : 180 * kk, 0.93 * e);
    }
    plano(8.98, 12.44, 'de 3 a 6 dias', 'tarima', {
      sala: {
        sinCartel: true
      },
      modelo: AB,
      pose: function (u) {
        var p0 = [-0.62, 0, 0.10],
          p = parado(u, {
            p: p0,
            rumbo: 14
          }),
          y = curva([[0, 1.30], [1.4, 1.34], [1.6, 1.62], [2.1, 1.42], [2.7, 1.30], [3.4, 1.34]], u);
        muestra(p, 'L', suave(-0.3, 0.3, u), p0, 14, y, 0.40);
        p.cabeza[1] += 16;
        return p;
      },
      cara: BIEN,
      sombra: function () {
        return [0, 0, 0, 2.8];
      },
      obj: function (ob, u) {
        for (var i = 0; i < 7; i++) dia(ob, i, u);
      },
      luces: C.reflector([0, 3.6, 0.9], 1.0),
      cam: [[0.35, 1.25, 4.7], [0.02, 1.28, 0], [-0.10, 1.28, 4.35], [0.02, 1.28, 0], 50]
    });
  })();
  // casado con el plan
  function arcoFlores(ob, p) {
    pon(ob, 'arf', function () {
      var L = [],
        i,
        m = new C.Malla(),
        pts = [];
      for (i = 0; i <= 24; i++) {
        var a = Math.PI * i / 24;
        pts.push([Math.cos(a) * 1.12, 1.35 + Math.sin(a) * 1.05, 0]);
      }
      pts.unshift([1.12, 0, 0]);
      pts.push([-1.12, 0, 0]);
      m.tubo(pts, 0.035, C.colorL(0xF4F1EA), 0, 10);
      L.push({
        geo: m.geo(),
        propio: true
      });
      for (i = 0; i < 120; i++) {
        var v = i / 120,
          y,
          x;
        if (v < 0.25) {
          x = 1.12;
          y = 1.35 * v / 0.25;
        } else if (v > 0.75) {
          x = -1.12;
          y = 1.35 * (1 - v) / 0.25;
        } else {
          var b = Math.PI * (v - 0.25) / 0.5;
          x = Math.cos(b) * 1.12;
          y = 1.35 + Math.sin(b) * 1.05;
        }
        var r = 0.05 + 0.045 * azar(i * 3.1);
        L.push(P.bola(r, [0xD9362B, 0xFFC800, 0xF4F1EA, 0x4E8F3A, 0x6B9A40][Math.floor(azar(i * 1.9) * 5)], 0, [x + 0.13 * (azar(i * 7) - 0.5), y + 0.13 * (azar(i * 5) - 0.5), 0.14 * (azar(i * 9) - 0.5)]));
      }
      return C.juntar(L);
    }, C.Mt(p, 0), {
      linea: 0.0011
    });
  }
  plano(12.44, 13.99, 'casate con el', 'playa', {
    modelo: AB,
    luz: LUZ.dorada,
    pose: function (u) {
      var p0 = [-0.42, 0, 0.1],
        p = parado(u, {
          p: p0,
          rumbo: 10,
          peso: 0.5 * Math.sin(u * 3)
        }),
        s = C.sitio(p0, 10);
      C.lleva(p, 'L', s.w(0.37, 1.18, 0.20), 1, {
        polo: s.d(0.6, -1, -0.3),
        dedos: s.d(1, 0.20, 0.20),
        pulgar: s.d(-0.2, 0.9, 0.25)
      });
      jarra(p, 'R', 1, p0, 10);
      p.cabeza[1] += 12;
      p.cabeza[2] = -6;
      return p;
    },
    cara: FELIZ,
    sombra: function () {
      return [0, 0, 0, 2.8];
    },
    obj: function (ob, u, t, F) {
      arcoFlores(ob, [0.02, 0, -0.75]);
      var S = C.senal('7e-plan', [['MI PLAN', 0.150, '#14110F', '', 0.17]], 0.66, 0.92, {
        y: 0,
        postes: 0,
        fondo: '#FBF8F1',
        borde: '#14110F',
        pinta: function (c, W, H) {
          for (var i = 0; i < 5; i++) {
            var y = H * (0.33 + i * 0.125);
            c.fillStyle = '#14905F';
            c.fillRect(W * 0.10, y - 34, 68, 68);
            c.strokeStyle = '#FFFFFF';
            c.lineWidth = 13;
            c.lineCap = 'round';
            c.beginPath();
            c.moveTo(W * 0.10 + 15, y + 2);
            c.lineTo(W * 0.10 + 29, y + 18);
            c.lineTo(W * 0.10 + 54, y - 17);
            c.stroke();
            c.fillStyle = '#C9C3B8';
            c.fillRect(W * 0.23, y - 13, W * (0.62 - 0.1 * (i % 3)), 26);
          }
        }
      });
      C.ponSenal(ob, 'plan', S, [0.50, 0.62, 0.02], -24 + 3 * Math.sin(u * 3), 1);
      pon(ob, 'patas', function () {
        return C.juntar([P.cil(0.022, 0.022, 0.62, 0x8A5C3A, 12, [-0.2, 0.31, 0]), P.cil(0.022, 0.022, 0.62, 0x8A5C3A, 12, [0.2, 0.31, 0]), P.cil(0.022, 0.022, 0.80, 0x8A5C3A, 12, [0, 0.36, -0.20], [28, 0, 0])]);
      }, C.Mt([0.50, 0, -0.01], -24 + 3 * Math.sin(u * 3)), {
        linea: 0.0011
      });
      var f = F[0].torax,
        b = C.pegado(F[0], 'torax', [0, 1.452, 0.108]);
      G.corbatin(ob, 'c1', C.Me(b, mul(f.X, 1.15), mul(f.Y, 1.15), mul(f.Z, 1.15)));
      G.corbatin(ob, 'c2', C.Mt([0.505, 1.56, 0.045], -24 + 3 * Math.sin(u * 3), 1.5));
      var s = sale(u, 0.15);
      if (s > 0) G.corazon(ob, 'co', C.Mr([0.02, 2.24 + 0.03 * Math.sin(u * 4), -0.45], 0, 10 * Math.sin(u * 2), 0).multiply(C.Mt([0, 0, 0], 0, 0.20 * s * C.late(u * 1.3))));
    },
    cam: [[0.30, 1.30, 4.5], [0, 1.52, 0], [0.0, 1.34, 4.15], [0, 1.54, 0], 50]
  });

  /* ---------------- 2 · la misma carga ---------------- */
  function mes(i) {
    var q = ['ENERO', 'FEBRERO', 'MARZO', 'ABRIL'][i];
    return C.senal('7e-mes' + i, [], 0.86, 0.92, {
      y: -0.46,
      postes: 0,
      fondo: '#FBF8F1',
      borde: '#14110F',
      pinta: function (c, W, H) {
        c.fillStyle = '#D9362B';
        c.fillRect(28, 28, W - 56, H * 0.27);
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillStyle = '#FFFFFF';
        c.font = 0.155 * H + 'px "Archivo Black", Arial Black, Arial';
        c.fillText(q, W / 2, H * 0.175);
        c.fillStyle = '#14110F';
        c.font = 0.30 * H + 'px "Archivo Black", Arial Black, Arial';
        c.fillText('5 KG', W / 2, H * 0.63);
      }
    });
  }
  plano(13.99, 16.46, 'las mismas cargas', 'casa', {
    pose: function (u) {
      var a = u * 4.6;
      return C.curl(u, {
        p: [-0.46, 0, 0.35],
        rumbo: 10,
        kL: 0.5 - 0.5 * Math.cos(a),
        kR: 0.5 + 0.5 * Math.cos(a)
      });
    },
    cara: function (t) {
      return {
        boca: Math.sin(t * 2.2) > 0.2 ? 'o' : 'seria',
        abre: 0.5,
        cejas: -0.2,
        parpado: 0.55
      };
    },
    sombra: function () {
      return [0, 0, 0.3, 2.6];
    },
    sala: {
      sinMesita: true
    },
    obj: function (ob, u, t, F) {
      ['L', 'R'].forEach(function (n) {
        G.mancuerna(ob, 'm' + n, C.enPuno(F[0], n).M.multiply(C.Mt([0, 0, 0], 0, [0.92, 0.62, 0.62])), {
          c: 0xE98AA0,
          c2: 0xF4F1EA
        });
      });
      var w = Math.max(0, (u - 0.25) / 0.55),
        i = Math.min(3, Math.floor(w)),
        fr = i >= 3 ? 0 : w - i,
        g = suave(0.62, 1, fr);
      C.ponSenal(ob, 'mes', mes(g > 0.5 ? i + 1 : i), [0.52, 1.62 + 0.02 * Math.sin(u * 2), -0.35], g > 0.5 ? -180 + 180 * g : 180 * g, 1);
    },
    cam: [[0.30, 1.25, 3.7], [0.02, 1.26, 0], [0.05, 1.28, 3.35], [0.02, 1.30, 0], 50]
  });
  // un mismo levantamiento que sigue en tres lugares, cada vez con mas peso
  (function () {
    var Q = [[16.46, 0], [16.85, 0], [17.70, 0.34], [18.95, 0.72], [19.75, 1], [21.2, 1]],
      f = function (t) {
        return C.pesoMuerto(t, {
          k: curva(Q, t),
          tiembla: 0.7
        });
      };
    [[16.46, 17.70, 'gym', 'liviana'], [17.70, 18.95, 'deposito', 'media'], [18.95, 20.86, 'tarima', 'pesada']].forEach(function (q, i) {
      plano(q[0], q[1], 'mas carga ' + (i + 1), q[2], {
        tau: function (t) {
          return t;
        },
        pose: function (u) {
          return f(q[0] + (u >= q[0] ? u - q[0] : u)).pose;
        },
        cara: ESF,
        sudor: 0.4 + 0.3 * i,
        sala: {
          sinRack: true
        },
        sombraR: 3,
        obj: function (ob, u, t) {
          G.barra(ob, 'b', f(t).barra, 0, {
            juego: q[3]
          });
        },
        luces: i === 2 ? C.reflector([0, 3.6, 0.9], 0.8) : undefined,
        cam: function (w, t) {
          var e = (t - 16.46) / 4.4,
            m = C.mano(t, 0.010, 3);
          return {
            p: add([lerp(1.75, 0.95, e), lerp(0.70, 1.05, e), lerp(3.55, 3.45, e)], m),
            m: [0, lerp(0.86, 1.12, e), 0],
            fov: 50,
            ap: 0.004,
            foco: 3.7,
            libre: true
          };
        }
      });
    });
  })();
  function doble(p, u, a, p0, ru) {
    var s = C.sitio(p0, ru || 0),
      v = 0.012 * Math.sin(u * 8);
    [['L', 1], ['R', -1]].forEach(function (n) {
      var q = n[1];
      C.lleva(p, n[0], s.w(q * 0.350, 1.700 + v, 0.045), a, {
        polo: s.d(q, -0.15, -0.1),
        dedos: s.d(-q * 0.62, 0.72, 0.10),
        pulgar: s.d(0, 0.1, -1)
      });
    });
    p.hombroL = p.hombroR = 8 * a;
    p.torax[0] -= 4 * a;
    return p;
  }
  plano(20.86, 21.93, 'crecer', 'azotea', {
    pose: function (u) {
      var p = parado(u, {
        p: [0, 0, 0]
      });
      return doble(p, u, suave(-0.35, 0.18, u), [0, 0, 0]);
    },
    cara: FELIZ,
    cam: [[0.45, 1.05, 2.5], [0, 1.36, 0], [0.25, 1.15, 2.1], [0, 1.42, 0], 50]
  });

  /* ---------------- 3 · mala tecnica y recorrido ---------------- */
  // la regla del recorrido: la zona a la que llega la barra, y una flecha que la sigue
  function regla(ob, S, u, zona, c) {
    var x = -1.27,
      y0 = 0.985,
      y1 = 1.40;
    pon(ob, 'reg' + c, function () {
      var L = [P.caja(0.13, 0.62, 0.05, 0xFBF8F1, 12, [0, 1.19, 0]), P.caja(0.30, 0.035, 0.06, 0x26272B, 0, [0, 1.515, 0]), P.caja(0.30, 0.035, 0.06, 0x26272B, 0, [0, 0.865, 0]), P.caja(0.05, 0.86, 0.04, 0x26272B, 0, [0, 0.43, 0])];
      return C.juntar(L);
    }, C.Mt([x, 0, 0], 0), {
      g: 'regla',
      linea: 0.0012
    });
    var a = lerp(1.48, 0.90, zona),
      h = 1.48 - a;
    pon(ob, 'regz', function () {
      return C.juntar([P.caja(0.10, 1, 0.056, c, 12, [0, 0.5, 0])]);
    }, C.Mt([x, a, 0], 0, [1, h, 1]), {
      g: 'regz' + c,
      linea: 0
    });
    G.flecha(ob, 'regf', C.Mt([x + 0.34, clamp(S.y(u), 0.90, 1.48), 0.03], -90, 0.22), 0xFFC800);
  }
  var MS = sent([[0, 0.04], [0.32, 0.30], [0.62, 0.05], [0.95, 0.32], [1.28, 0.06], [1.62, 0.31], [1.95, 0.05], [2.3, 0.30], [2.8, 0.1]], {
    tiembla: 2.6
  });
  plano(21.93, 24.62, 'media repeticion', 'gym', {
    pose: MS.pose,
    cara: ESF,
    sudor: 0.6,
    sala: {
      sinRack: true
    },
    sombraR: 3,
    obj: function (ob, u) {
      MS.barra(ob, u);
      regla(ob, MS, u, 0.36, 0xD9362B);
    },
    cam: [[0.30, 1.05, 5.3], [-0.16, 1.06, 0], [0.05, 1.10, 5.0], [-0.16, 1.06, 0], 50]
  });
  var BS = sent([[0, 0.05], [0.95, 1], [1.25, 1], [2.1, 0.03], [2.6, 0]], {
    tiembla: 0.2
  });
  plano(24.62, 27.10, 'recorrido completo', 'playa', {
    pose: BS.pose,
    cara: ESF,
    sudor: 0.4,
    sombraR: 3,
    obj: function (ob, u) {
      BS.barra(ob, u);
      regla(ob, BS, u, 1, 0x14905F);
    },
    cam: [[0.05, 1.05, 5.2], [-0.16, 1.02, 0], [-0.25, 0.95, 5.1], [-0.16, 0.98, 0], 50]
  });
  plano(27.10, 28.98, 'mas intensidad', 'deposito', {
    pose: function (u) {
      var q = suave(0.1, 1.15, u) * (1 - 0.25 * suave(1.3, 1.9, u));
      return C.curl(u, {
        p: [-0.36, 0, 0.20],
        rumbo: 14,
        kL: q,
        kR: q
      });
    },
    cara: ESF,
    sudor: 0.5,
    sombra: function () {
      return [0, 0, 0, 2.6];
    },
    obj: function (ob, u, t, F) {
      G.mancuerna(ob, 'ml', C.enPuno(F[0], 'L').M);
      G.mancuerna(ob, 'mr', C.enPuno(F[0], 'R').M);
      G.manometro(ob, 'ma', C.Mt([0.55, 1.20, -0.55], -8, 0.41), clamp(lerp(0.12, 0.96, suave(0.1, 1.3, u)) + 0.015 * Math.sin(u * 40), 0, 1));
      pon(ob, 'pie', function () {
        return C.juntar([P.cil(0.05, 0.05, 0.78, 0x26272B, 0, [0, 0.39, 0]), P.cil(0.24, 0.26, 0.04, 0x26272B, 0, [0, 0.02, 0])]);
      }, C.Mt([0.55, 0, -0.55], 0), {
        linea: 0.0011
      });
    },
    cam: [[0.10, 1.18, 3.4], [0.0, 1.24, 0], [-0.06, 1.22, 3.05], [0.0, 1.27, 0], 50]
  });
  // el tiron en la espalda
  plano(28.98, 31.80, 'lesionarte', 'gym', {
    modelo: AB,
    pose: function (u) {
      var p0 = [0, 0, 0],
        ru = -38,
        p = parado(u, {
          p: p0,
          rumbo: ru
        }),
        a = suave(0.05, 0.45, u),
        s = C.sitio(p0, ru),
        v = Math.sin(u * 13) * 0.6 * a;
      p.pelvis[0] += 15 * a;
      p.abdomen[0] += 9 * a;
      p.torax[0] += 12 * a + v;
      p.cuello[0] -= 8 * a;
      p.cabeza[0] -= 8 * a;
      p.cabeza[1] += 14 * a;
      var F = C.esqueleto(p);
      C.lleva(p, 'L', C.pegado(F, 'abdomen', [0.095, 1.075, -0.140]), a, {
        polo: s.d(1, 0.15, -0.55),
        dedos: s.d(-0.30, -1, 0.02),
        pulgar: s.d(1, -0.25, 0.35)
      });
      C.lleva(p, 'R', C.pegado(F, 'musloR', [-0.105, 0.72, 0.115]), a, {
        polo: s.d(-1, 0.1, -0.5),
        dedos: s.d(0.10, -1, 0.25),
        pulgar: s.d(1, 0.1, 0.3)
      });
      return p;
    },
    cara: function (t) {
      return t < 29.35 ? SUSTO(t) : {
        boca: 'dientes',
        cejas: -0.4,
        alza: 0.4,
        parpado: t > 30 && t < 31.2 ? 1 : 0.3
      };
    },
    sudor: 0.4,
    sala: {
      sinRack: true
    },
    obj: function (ob, u, t, F) {
      var c = C.pegado(F[0], 'abdomen', [0, 1.08, -0.13]),
        b = F[0].abdomen,
        s = sale(u, 0.25) * (1 + 0.16 * Math.sin(u * 11));
      if (s > 0) pon(ob, 'dolor', function () {
        var L = [];
        for (var i = 0; i < 6; i++) {
          var g = -38 + i * 24,
            a = g * C.G2R,
            h = i % 2 ? 0.13 : 0.20;
          L.push(P.caja(0.034, h, 0.034, i % 2 ? 0xFFC800 : 0xFF4A30, 7, [0, Math.sin(a) * (0.27 + h / 2), -Math.cos(a) * (0.27 + h / 2)], [g - 90, 0, 0]));
        }
        return C.juntar(L);
      }, C.Me(c, mul(b.X, s), mul(b.Y, s), mul(b.Z, s)), {
        linea: 0.0011,
        brillo: 1.5
      });
    },
    cam: [[1.05, 1.20, 3.1], [0.02, 1.10, 0], [0.85, 1.25, 2.7], [0.02, 1.14, 0], 48]
  });

  /* ---------------- 4 · poca proteina ---------------- */
  plano(31.80, 34.06, 'poca proteina', 'cocina', {
    modelo: AB,
    pose: function (u) {
      var p0 = [0, 0, 0.05],
        p = parado(u, {
          p: p0
        });
      encoge(p, u, suave(0.55, 1.0, u), p0);
      p.cabeza[0] += 15 * (1 - suave(0.7, 1.1, u));
      return p;
    },
    cara: TRISTE,
    obj: function (ob) {
      G.plato(ob, 'pl', C.Mt([0, 0.92, 0.70], 0, 1.15));
      G.arepa(ob, 'ar', C.Mt([0, 0.935, 0.70], 0));
      G.gaseosa(ob, 'ga', C.Mt([0.24, 0.92, 0.66], 0, 1.1));
    },
    cam: [[0.45, 1.62, 2.85], [0, 1.30, 0.3], [0.20, 1.58, 2.50], [0, 1.33, 0.3], 48]
  });
  habla(34.06, 35.92, 'siempre', 'cocina', {
    gesto: 'mano',
    obj: function (ob) {
      G.carton(ob, 'ca', C.Mt([0.26, 0.92, 0.72], -14), 6);
      G.lata(ob, 'la', [-0.42, 0.92, 0.66], 0);
    },
    cam: [[0.40, 1.50, 2.15], [0, 1.36, 0], [0.26, 1.50, 1.85], [0, 1.39, 0], 46]
  });
  (function () {
    var CO = [['DESAYUNO', -0.62, 0.38], ['ALMUERZO', 0, 1.22], ['CENA', 0.62, 1.98]];
    function cae(u, a) {
      var x = clamp((u - a) / 0.26, 0, 1);
      return u < a ? null : lerp(0.55, 0, x * x) + (x >= 1 ? 0.035 * Math.abs(Math.sin((u - a - 0.26) * 13)) * Math.exp(-(u - a - 0.26) * 9) : 0);
    }
    plano(35.92, 38.84, 'en todas tus comidas', 'cocina', {
      sombra: function () {
        return [0, 0.9, 0.6, 1.6];
      },
      obj: function (ob, u) {
        CO.forEach(function (q, i) {
          var S = LET('co' + i, q[0], 0.40, 0.105, {
              px: 0.60,
              c: '#FFD400',
              fondo: '#14110F',
              borde: '#FFD400',
              marco: 0.012
            }),
            y = cae(u, q[2]);
          C.ponSenal(ob, 'cs' + i, S, [q[1], 1.005, 0.46], 0, 1);
          if (i < 2) G.plato(ob, 'pl' + i, C.Mt([q[1], 0.92, 0.74], 0, 1.35));
          if (y == null) return;
          if (i === 0) {
            G.frito(ob, 'f1', C.Mt([q[1] - 0.052, 0.938 + y, 0.73], 10, 0.95));
            G.frito(ob, 'f2', C.Mt([q[1] + 0.058, 0.940 + y * 1.1, 0.765], 150, 0.90));
          } else if (i === 1) {
            G.pollo(ob, 'po1', C.Mt([q[1] - 0.01, 0.938 + y, 0.70], -14, 0.98));
            G.pollo(ob, 'po2', C.Mt([q[1] + 0.01, 0.938 + y * 1.1, 0.785], 165, 0.92));
          } else G.pescado(ob, 'pe', C.Mt([q[1], 0.92 + y, 0.74], 0, 0.86));
        });
      },
      cam: function (q, t, u) {
        var x = curva([[0, -0.62], [0.75, -0.60], [1.25, 0], [1.60, 0], [2.05, 0.58], [2.92, 0.62]], u),
          m = C.mano(t, 0.004, 6);
        return {
          p: add([x * 0.96, 1.66, 1.86], m),
          m: [x, 0.985, 0.64],
          fov: 46,
          ap: 0.006,
          foco: 1.36,
          libre: true
        };
      }
    });
  })();

  /* ---------------- 5 · dormir poco ---------------- */
  function acostado(o) {
    return function (u) {
      var p = C.rodando(u, {
          p: [0, 0.452, 0],
          rumbo: 180
        }),
        r = 0.007 * Math.sin(u * 1.9);
      p.o[1] += r;
      p.cuello[0] += 12;
      p.cabeza[0] += 8;
      C.lleva(p, 'L', [0.070, 0.762 + r, -0.205], 1, {
        polo: [1, -0.45, -0.1],
        dedos: [-0.94, 0.06, 0.32],
        pulgar: [-0.25, 0.10, -0.95]
      });
      C.lleva(p, 'R', [-0.060, 0.775 + r, -0.150], 1, {
        polo: [-1, -0.45, -0.1],
        dedos: [0.94, 0.06, 0.32],
        pulgar: [0.25, 0.10, -0.95]
      });
      return o ? o(p, u) : p;
    };
  }
  var NOC = {
      luz: LUZ.alcoba,
      sinSitio: true,
      modelo: SIN,
      sombra: function () {
        return [0, 0, 0, 2.8];
      }
    },
    VEL = function (k) {
      return function (F, to, u) {
        return [{
          p: [-1.12, 0.92, -0.80],
          alcance: 3.2,
          color: 0xFFC070,
          k: 1.0 * (k ? k(u) : 1)
        }];
      };
    };
  plano(38.84, 40.70, 'dormir poco', 'alcoba', Object.assign({}, NOC, {
    pose: acostado(function (p, u) {
      var w = 0.004 * Math.sin(u * 7);
      C.lleva(p, 'R', [-0.070, 1.095 + w, -0.470], 1, {
        polo: [-1, -0.35, 0.3],
        dedos: [0.72, 0.10, -0.62],
        pulgar: [-0.62, 0.05, -0.75]
      });
      p.cabeza[1] -= 10;
      return p;
    }),
    cara: function (t) {
      return {
        boca: 'seria',
        cejas: 0.1,
        parpado: t > 39.9 && t < 40.05 ? 1 : 0.05,
        mira: [0.1, 0.2 * Math.sin(t * 5)]
      };
    },
    obj: function (ob, u) {
      G.alcoba(ob);
      G.cama(ob, 'ca', [0, 0, 0], 0);
      G.celular(ob, 'ce', C.Mr([0.010, 1.075 + 0.004 * Math.sin(u * 7), -0.520], 78, 180, 0).multiply(C.Mt([0, 0, 0], 0, 0.18)), 'movil', 0.2 + 0.1 * u);
      G.relojote(ob, 're', [-1.22, 1.40, -1.46], 0, 0.32, 3 / 12, u / 60);
    },
    luces: function () {
      return [{
        p: [0.0, 1.02, -0.56],
        alcance: 1.3,
        color: 0xBFD8FF,
        k: 1.7
      }];
    },
    cam: [[1.50, 1.62, 0.70], [-0.22, 0.95, -0.80], [1.22, 1.55, 0.40], [-0.24, 0.96, -0.82], 48]
  }));
  var PR = function (u) {
    return C.press(u, {
      k: curva([[0, 0.55], [0.35, 1], [0.75, 1], [1.35, 0.05], [2.0, 1], [2.6, 1]], u),
      tiembla: 0.7
    });
  };
  plano(40.70, 43.14, 'mientras entrenas', 'gym', {
    sala: {
      sinRack: true
    },
    pose: function (u) {
      return PR(u).pose;
    },
    cara: ESF,
    sudor: 0.7,
    obj: function (ob, u) {
      G.barra(ob, 'b', PR(u).barra, 0, {
        juego: 'media'
      });
    },
    polvo: function (e, u, t, F) {
      C.sudor(e, u, F[0], 6);
    },
    cam: [[-1.35, 0.95, 3.7], [0, 1.22, 0], [-0.75, 1.0, 3.5], [0, 1.26, 0], 52]
  });
  plano(43.14, 44.92, 'mientras te recuperas', 'alcoba', Object.assign({}, NOC, {
    pose: acostado(),
    cara: function () {
      return {
        boca: 'sonrisa',
        cejas: -0.1,
        feliz: true,
        parpado: 1
      };
    },
    obj: function (ob, u) {
      G.alcoba(ob, {
        lampara: true
      });
      G.cama(ob, 'ca', [0, 0, 0], 0);
      G.chispas(ob, 'ch', u + 3, 44, [0, 0.66, -0.12, 0.95, 0.85, 1.25]);
    },
    luces: VEL(),
    cam: [[1.15, 1.80, 1.15], [-0.04, 0.78, -0.42], [0.85, 1.72, 0.85], [-0.04, 0.80, -0.46], 48]
  }));
  plano(44.92, 47.90, 'de 7 a 9 horas', 'alcoba', Object.assign({}, NOC, {
    luzT: function (t) {
      return C.mezclaLuz(LUZ.alcoba, Object.assign({}, LUZ.casa, {
        sol: [0.40, 0.66, 0.62]
      }), suave(46.5, 47.5, t));
    },
    pose: acostado(),
    cara: function (t) {
      return {
        boca: Math.sin(t * 1.9) > 0 && t < 47.1 ? 'o' : 'sonrisa',
        abre: 0.22,
        cejas: -0.1,
        feliz: true,
        parpado: 1
      };
    },
    obj: function (ob, u) {
      G.alcoba(ob, {
        lampara: u < 1.9,
        dia: suave(1.35, 2.5, u)
      });
      G.cama(ob, 'ca', [0, 0, 0], 0);
      var h = lerp(-2, 6, suave(0.25, 2.35, u));
      G.relojote(ob, 're', [-1.16, 1.70, -1.42], 0, 0.46, h / 12, h);
    },
    luces: VEL(function (u) {
      return 1 - suave(1.7, 2.1, u);
    }),
    cam: [[0.80, 2.05, 2.75], [-0.24, 1.20, -0.8], [0.55, 1.98, 2.50], [-0.26, 1.22, -0.8], 50]
  }));

  /* ---------------- 6 · solo abdominales ---------------- */
  plano(47.90, 50.60, 'abdominales', 'playa', {
    pose: function (u) {
      return C.abdominal(u, {
        p: [0, 0.014, -0.1],
        rumbo: 62,
        k: 0.5 - 0.5 * Math.cos(u * 6.6)
      });
    },
    modelo: AB,
    cara: ESF,
    sudor: 0.8,
    sombra: function () {
      return [0, 0, 0, 2];
    },
    obj: function (ob) {
      G.colchoneta(ob, 'co', [-0.05, 0.004, -0.12], 62, 0xD9362B, 2.0);
    },
    polvo: function (e, u, t, F) {
      C.sudor(e, u, F[0], 6);
    },
    cam: [[0.95, 1.05, 2.75], [0, 0.46, 0], [0.45, 1.0, 2.6], [0, 0.48, 0], 46]
  });
  plano(50.60, 53.24, 'no se elige', 'tarima', {
    sala: {
      sinCartel: true
    },
    modelo: AB,
    pose: function (u) {
      var p0 = [0, 0, 0],
        p = parado(u, {
          p: p0
        }),
        s = C.sitio(p0, 0),
        a = suave(0.25, 0.65, u),
        v = Math.sin(u * 8.5) * suave(0.5, 0.8, u);
      C.lleva(p, 'R', s.w(-0.33 + 0.045 * v, 1.50, 0.27), a, {
        polo: s.d(-1, -0.7, 0),
        dedos: s.d(0.12 + 0.28 * v, 1, 0.12),
        pulgar: s.d(1, -0.12, 0.1)
      });
      jarra(p, 'L', suave(-0.3, 0.2, u), p0);
      p.cabeza[1] += 13 * Math.sin(u * 8.5) * suave(0.4, 0.7, u);
      return p;
    },
    cara: function (t) {
      return {
        boca: 'seria',
        cejas: 0.6,
        parpado: C.parpado(t, 0.4)
      };
    },
    sombra: function () {
      return [0, 0, 0, 2.6];
    },
    obj: function (ob, u) {
      var s = sale(u, -0.2) * (1 - suave(1.18, 1.36, u)),
        x = 0.95 - 0.10 * Math.abs(Math.sin(u * 5));
      if (s > 0.02) {
        G.flecha(ob, 'fi', C.Mt([x, 1.10, 0.10], -90, 0.52 * s), 0xFFC800);
        G.flecha(ob, 'fd', C.Mt([-x, 1.10, 0.10], 90, 0.52 * s), 0xFFC800);
      }
      var y = sale(u, 1.26);
      if (y > 0) {
        G.equis(ob, 'x1', C.Mr([0.60, 1.08, 0.30], 0, -8, 4 * Math.sin(u * 9) * Math.exp(-(u - 1.26) * 3)).multiply(C.Mt([0, 0, 0], 0, 0.33 * y)));
        G.equis(ob, 'x2', C.Mr([-0.60, 1.08, 0.30], 0, 8, -4 * Math.sin(u * 9) * Math.exp(-(u - 1.26) * 3)).multiply(C.Mt([0, 0, 0], 0, 0.33 * y)));
      }
    },
    luces: C.reflector([0, 3.5, 1.0], 1.0),
    cam: [[0.30, 1.22, 3.9], [0, 1.28, 0], [0.10, 1.28, 3.45], [0, 1.32, 0], 48]
  });
  plano(53.24, 55.64, 'deficit', 'azotea', {
    modelo: AB,
    pose: function (u) {
      var p0 = [-0.84, 0, -0.15],
        p = parado(u, {
          p: p0,
          rumbo: 20
        });
      muestra(p, 'L', suave(-0.25, 0.3, u), p0, 20, 1.30, 0.32);
      p.cabeza[1] += 14;
      return p;
    },
    cara: BIEN,
    sombra: function () {
      return [0, 0, 0, 2.8];
    },
    obj: function (ob, u) {
      var kk = curva([[0, -0.75], [0.55, -0.75], [1.25, 0.95], [1.55, 0.72], [1.85, 0.86], [2.5, 0.80]], u),
        r = G.balanza(ob, 'ba', [0.42, 0, 0], 0, kk);
      G.hamburguesa(ob, 'ha', C.Mt(add(r.L, [-0.05, 0.004, 0.02]), 20, 1.35));
      G.gaseosa(ob, 'ga', C.Mt(add(r.L, [0.115, 0.004, -0.03]), 0, 1.0));
      G.mancuerna(ob, 'm1', C.Mt(add(r.R, [0, 0.066, 0.045]), 12, 1.15));
      G.pesaRusa(ob, 'm2', add(r.R, [0.0, 0.0, -0.10]), 0, 0xD9362B, 0.62);
      C.ponSenal(ob, 's1', LET('comes', 'COMES', 0.52, 0.16, {
        c: '#FFFFFF',
        fondo: '#D9362B',
        px: 0.60
      }), add(r.L, [0, -0.15, 0.20]), 0, 1);
      C.ponSenal(ob, 's2', LET('gastas', 'GASTAS', 0.52, 0.16, {
        c: '#FFFFFF',
        fondo: '#14905F',
        px: 0.60
      }), add(r.R, [0, -0.15, 0.20]), 0, 1);
    },
    cam: [[0.20, 1.20, 5.0], [0.06, 1.14, 0], [0.08, 1.20, 4.65], [0.06, 1.16, 0], 51]
  });

  /* ---------------- 7 · no medir ---------------- */
  plano(55.64, 58.24, 'no medir', 'deposito', {
    modelo: AB,
    pose: function (u) {
      var p0 = [0, 0, -0.45],
        p = parado(u, {
          p: p0
        }),
        s = C.sitio(p0, 0),
        a = suave(0.1, 0.5, u),
        F = C.esqueleto(p);
      C.lleva(p, 'R', C.pegado(F, 'cabeza', [-0.112, 1.735 + 0.010 * Math.sin(u * 15), 0.035]), a, {
        polo: s.d(-1, 0.15, 0.1),
        dedos: s.d(0.55, 0.85, 0.1),
        pulgar: s.d(0.1, 0.1, -1)
      });
      jarra(p, 'L', a, p0);
      p.cabeza[2] = 7 * a;
      p.cabeza[1] += 10 * Math.sin(u * 1.8);
      p.cabeza[0] += 3;
      return p;
    },
    cara: function (t) {
      return {
        boca: 'seria',
        cejas: -0.4,
        alza: 0.5,
        parpado: C.parpado(t, 0.3),
        mira: [0.7 * Math.sin(t * 1.8), 0.6]
      };
    },
    sombra: function () {
      return [0, 0, 0, 3];
    },
    obj: function (ob, u) {
      G.barra(ob, 'b', [0, 0.225, 0.35], 0, {
        juego: 'media'
      });
      [['¿40 KG?', -0.78, 1.72, 0.35], ['¿60 KG?', 0.80, 1.86, 0.70], ['¿O 50?', 0.72, 1.28, 1.05]].forEach(function (q, i) {
        var e = sale(u, q[3]);
        if (e > 0) C.ponSenal(ob, 'q' + i, LET('q' + i, q[0], 0.62, 0.22, {
          px: 0.56
        }), [q[1], q[2] + 0.02 * Math.sin(u * 2.5 + i), -0.45], q[1] < 0 ? 10 : -10, e);
      });
    },
    cam: [[0.30, 1.05, 4.2], [0, 1.18, 0], [0.05, 1.10, 3.85], [0, 1.22, 0], 50]
  });
  function cuaderno(ob, n, p, ry, kk) {
    var R = [['SEM 1', '60 KG', '8'], ['SEM 2', '60 KG', '10'], ['SEM 3', '62,5 KG', '8'], ['SEM 4', '62,5 KG', '10'], ['SEM 5', '65 KG', '8']];
    var S = C.senal('7e-cua' + n, [], 1.24, 1.56, {
      y: -0.78,
      postes: 0,
      fondo: '#FBF8F1',
      borde: null,
      marco: 0.05,
      pinta: function (c, W, H) {
        var i,
          F = '"Archivo Black", Arial Black, Arial',
          X = [0.07, 0.40, 0.80];
        c.fillStyle = '#14110F';
        c.fillRect(0, 0, W, H * 0.155);
        c.textBaseline = 'middle';
        c.textAlign = 'center';
        c.fillStyle = '#FFD400';
        c.font = '108px ' + F;
        c.fillText('SENTADILLA', W / 2, H * 0.082);
        c.textAlign = 'left';
        c.fillStyle = '#6E6A60';
        c.font = '700 58px "Barlow Semi Condensed", Arial';
        ['SEMANA', 'PESO', 'REPS'].forEach(function (x, j) {
          c.fillText(x, W * X[j], H * 0.215);
        });
        c.fillStyle = '#C9C3B8';
        for (i = 0; i < 6; i++) c.fillRect(W * 0.05, H * (0.255 + i * 0.140), W * 0.90, 5);
        for (i = 0; i < n; i++) {
          var y = H * (0.330 + i * 0.140);
          if (i === 4) {
            c.fillStyle = '#FFD400';
            c.fillRect(W * 0.045, y - 60, W * 0.91, 122);
          }
          c.fillStyle = '#14110F';
          c.font = '700 74px "Barlow Semi Condensed", Arial';
          c.fillText(R[i][0], W * X[0], y);
          c.font = '74px ' + F;
          c.fillStyle = i === 2 || i === 4 ? '#14905F' : '#14110F';
          c.fillText(R[i][1], W * X[1], y);
          c.fillStyle = i === 1 || i === 3 ? '#14905F' : '#14110F';
          c.fillText(R[i][2], W * X[2], y);
        }
      }
    });
    C.ponSenal(ob, 'cua', S, p, ry, kk || 1);
    pon(ob, 'esp', function () {
      var L = [];
      for (var i = 0; i < 11; i++) L.push({
        geo: new global.THREE.TorusGeometry(0.038, 0.009, 8, 20),
        color: 0x8E949E,
        tipo: 3,
        p: [-0.52 + i * 0.104, 0.79, 0],
        r: [0, 90, 0]
      });
      return C.juntar(L);
    }, C.Mt(p, ry, kk || 1), {
      linea: 0.0010
    });
  }
  // anota en su libreta
  plano(58.24, 60.36, 'anotes', 'gym', {
    modelo: de({
      manoL: 'abierta',
      manoR: 'puno'
    }),
    pose: function (u) {
      var p0 = [0, 0, 0],
        p = parado(u, {
          p: p0,
          rumbo: 12
        }),
        s = C.sitio(p0, 12),
        a = suave(-0.35, 0.15, u),
        w = u * 11;
      C.lleva(p, 'L', s.w(0.120, 1.150, 0.330), a, {
        polo: s.d(0.8, -1, -0.2),
        dedos: s.d(-0.62, 0.42, 0.66),
        pulgar: s.d(0.70, 0.62, 0.30)
      });
      C.lleva(p, 'R', s.w(-0.105 + 0.030 * Math.sin(w * 0.35), 1.300 + 0.006 * Math.sin(w), 0.300 + 0.008 * Math.cos(w)), a, {
        polo: s.d(-1, -0.7, -0.1),
        dedos: s.d(0.85, -0.35, 0.45),
        pulgar: s.d(0.15, 0.75, 0.55)
      });
      p.cabeza[0] += 17;
      p.cuello[0] += 7;
      p.cabeza[1] += 3;
      return p;
    },
    cara: function (t) {
      return {
        boca: 'sonrisa',
        cejas: 0.3,
        parpado: Math.max(0.35, C.parpado(t, 0.3)),
        mira: [0, -0.8]
      };
    },
    sala: {
      sinRack: true
    },
    obj: function (ob, u, t, F) {
      var s = C.sitio([0, 0, 0], 12),
        X = s.d(-1, 0, 0),
        Y = norma(s.d(0, 0.62, 0.78)),
        Zz = ve.cruz(X, Y),
        c = s.w(0.030, 1.205, 0.350);
      pon(ob, 'lib', function () {
        return C.juntar([P.caja(0.230, 0.300, 0.014, 0xD9362B, 12, [0, 0, -0.008]), P.caja(0.215, 0.285, 0.010, 0xFBF8F1, 0, [0, 0, 0.004]), P.caja(0.130, 0.052, 0.004, 0xFBF8F1, 0, [0, 0.055, -0.0165]), P.caja(0.095, 0.010, 0.004, 0x14110F, 0, [0, 0.062, -0.0190]), P.caja(0.070, 0.007, 0.004, 0x14110F, 0, [0, 0.045, -0.0190]), P.caja(0.022, 0.302, 0.004, 0xFFC800, 12, [0.085, 0, -0.0160])]);
      }, C.Me(c, X, Y, Zz), {
        linea: 0.0011
      });
      var m = C.enPuno(F[0], 'R'),
        h = F[0].manoR,
        d = norma(add(mul(m.eje, -1), mul(h.Y, -0.35)));
      pon(ob, 'lap', function () {
        var g = new C.Malla();
        g.tubo([[0, 0, -0.11], [0, 0, 0.06]], 0.0065, C.colorL(0xFFC800), 12, 10);
        g.tubo([[0, 0, 0.06], [0, 0, 0.082]], function (q) {
          return 0.0065 * (1 - q) + 0.0008;
        }, C.colorL(0x14110F), 0, 10);
        return g.geo();
      }, C.Me(m.o, ve.cruz([0, 1, 0], d), ve.cruz(d, ve.cruz([0, 1, 0], d)), d), {
        linea: 0.0009
      });
    },
    cam: [[0.62, 1.50, 2.00], [0.02, 1.41, 0.1], [0.42, 1.54, 1.72], [0.02, 1.44, 0.1], 48]
  });
  plano(60.36, 63.40, 'repeticiones y pesos', 'tarima', {
    sala: {
      sinCartel: true
    },
    modelo: AB,
    pose: function (u) {
      var p0 = [-0.68, 0, 0.05],
        p = parado(u, {
          p: p0,
          rumbo: 16
        }),
        y = lerp(1.62, 1.20, suave(0.2, 2.2, u));
      muestra(p, 'L', suave(-0.3, 0.25, u), p0, 16, y, 0.36);
      p.cabeza[1] += 18;
      return p;
    },
    cara: BIEN,
    sombra: function () {
      return [0, 0, 0, 2.8];
    },
    obj: function (ob, u) {
      var n = clamp(1 + Math.floor((u - 0.10) / 0.42), 0, 5);
      cuaderno(ob, n, [0.44, 1.42, -0.12], -7, 0.86);
    },
    luces: C.reflector([0.2, 3.6, 1.0], 1.0),
    cam: [[0.20, 1.35, 4.5], [0.0, 1.34, 0], [0.06, 1.38, 4.0], [0.02, 1.36, 0], 50]
  });

  /* ---------------- la guia, la pagina y el precio ---------------- */
  function pie(ob, id, p, h) {
    pon(ob, id, function () {
      return C.juntar([P.blando([0, h / 2, 0], [0.62, h / 2, 0.42], 0.03, 0x26272B, 12), P.caja(1.18, 0.02, 0.012, 0xFFC800, 7, [0, h - 0.05, 0.421])]);
    }, C.Mt(p, 0), {
      g: 'pieg' + h,
      linea: 0.0013,
      brillo: 1.3
    });
  }
  plano(63.40, 66.20, 'la guia', 'tarima', {
    sala: {
      sinCartel: true
    },
    modelo: AB,
    pose: function (u) {
      var p0 = [-0.68, 0, 0.0],
        p = parado(u, {
          p: p0,
          rumbo: 16
        });
      muestra(p, 'L', suave(-0.2, 0.35, u), p0, 16, 1.30, 0.32);
      p.cabeza[1] += 14 * suave(0, 0.5, u) - 16 * suave(1.6, 2.1, u);
      return p;
    },
    cara: FELIZ,
    sombra: function () {
      return [0, 0, 0, 2.8];
    },
    obj: function (ob, u) {
      pie(ob, 'pi', [0.42, 0, -0.12], 0.42);
      var e = sale(u, 0.0);
      if (e > 0) G.libro(ob, 'li', C.Mr([0.42, 1.18 + 0.025 * Math.sin(u * 2.2), -0.08], 0, lerp(190, -12, suave(-0.1, 1.0, u)) + 5 * Math.sin(u * 1.7), 0).multiply(C.Mt([0, 0, 0], 0, 1.30 * Math.max(0.01, e))), 'portada');
      G.chispas(ob, 'ch', u + 2, 30, [0.42, 0.45, -0.1, 1.3, 1.5, 0.8]);
    },
    luces: C.reflector([0.3, 3.6, 1.0], 1.2),
    cam: [[0.25, 1.20, 4.7], [0.0, 1.24, 0], [0.06, 1.26, 4.2], [0.0, 1.27, 0], 50]
  });
  // las hojas que salen del libro
  plano(66.20, 68.08, 'plan de accion', 'tarima', {
    sala: {
      sinCartel: true
    },
    figuras: [],
    sombra: function () {
      return [0, 0.6, 0, 2.2];
    },
    obj: function (ob, u) {
      pie(ob, 'pi', [0, 0, -0.12], 0.42);
      var a = suave(0.02, 0.75, u);
      [['hoja2', -0.62, 14, 0.04, 26], ['hoja1', 0.62, -14, 0.04, -26], ['hoja1', -0.36, 7, 0.02, 14], ['hoja2', 0.36, -7, 0.02, -14]].forEach(function (q, i) {
        G.hoja(ob, 'ho' + i, C.Mr([q[1] * a, 1.28 + (i < 2 ? 0.0 : 0.10) * a, -0.30 + 0.05 * i], 0, q[4] * 0.6 * a, q[2] * a).multiply(C.Mt([0, 0, 0], 0, 1.06)), q[0]);
      });
      G.libro(ob, 'li', C.Mr([0, 1.18 + 0.025 * Math.sin(u * 2.2), 0.06], 0, -8 + 10 * Math.sin(u * 1.2), 0).multiply(C.Mt([0, 0, 0], 0, 1.22)), 'portada');
    },
    luces: C.reflector([0, 3.6, 1.2], 1.3),
    cam: [[-0.35, 1.25, 3.5], [0, 1.24, 0], [0.25, 1.28, 3.15], [0, 1.26, 0], 48]
  });
  plano(68.08, 70.02, 'mi pagina web', 'azotea', {
    modelo: AB,
    pose: function (u) {
      var p0 = [-0.70, 0, -0.05],
        p = parado(u, {
          p: p0,
          rumbo: 18
        });
      muestra(p, 'L', suave(-0.25, 0.25, u), p0, 18, 1.36, 0.28);
      p.cabeza[1] += 10;
      return p;
    },
    cara: BIEN,
    sombra: function () {
      return [0, 0, 0, 2.8];
    },
    obj: function (ob, u) {
      pie(ob, 'pi', [0.38, 0, -0.35], 0.62);
      G.portatil(ob, 'po', [0.40, 0.62, -0.74], -8, 1.24, 'inicio');
    },
    cam: [[0.42, 1.35, 4.3], [-0.02, 1.16, -0.3], [0.26, 1.38, 3.75], [0.0, 1.18, -0.3], 50]
  });
  plano(70.02, 72.28, 'la guia en el celular', 'azotea', {
    modelo: AB,
    pose: function (u) {
      var p0 = [-0.42, 0, -0.80],
        p = parado(u, {
          p: p0,
          rumbo: 12
        });
      jarra(p, 'R', 1, p0, 12);
      p.cabeza[1] += 14;
      return p;
    },
    cara: BIEN,
    sombra: function () {
      return [0, 0, 0, 2.6];
    },
    obj: function (ob, u) {
      G.celular(ob, 'ce', C.Mr([0.27, 1.12 + 0.012 * Math.sin(u * 2), 0], 0, -9 + 4 * Math.sin(u * 1.1), 0).multiply(C.Mt([0, 0, 0], 0, 1.24)), 'movil', curva([[0, 0], [0.60, 0.015], [1.40, 0.555], [2.3, 0.585]], u));
    },
    cam: [[0.16, 1.24, 2.80], [0.04, 1.24, 0], [0.12, 1.22, 2.50], [0.06, 1.22, 0], 48, 2.6]
  });
  // el precio, colgado
  function etiqueta(ob, u, x, y) {
    var S = C.senal('7e-precio', [], 1.30, 0.66, {
        y: -0.80,
        postes: 0,
        fondo: '#FFD400',
        borde: '#14110F',
        marco: 0.035,
        pinta: function (c, W, H) {
          var F = '"Archivo Black", Arial Black, Arial';
          c.textBaseline = 'middle';
          c.fillStyle = '#14110F';
          c.textAlign = 'left';
          c.font = 0.20 * H + 'px ' + F;
          c.fillText('US$', W * 0.065, H * 0.37);
          c.font = 0.60 * H + 'px ' + F;
          c.textAlign = 'center';
          do {
            c.font = parseFloat(c.font) - 2 + 'px ' + F;
          } while (c.measureText('3,99').width > W * 0.60);
          c.fillText('3,99', W * 0.640, H * 0.555);
        }
      }),
      a = 7 * Math.sin(u * 3.2) * Math.exp(-u * 0.5),
      M = C.Mr([x, y, -0.25], 0, -6, a).multiply(C.Mt([0, 0, 0], 0, 0.86));
    ob.push({
      id: 'pre',
      geo: S.geo,
      M: M,
      cartel: S.cartel,
      cartelA: S.cartelA,
      linea: 0.0014
    });
    pon(ob, 'cue', function () {
      var m = new C.Malla(),
        c = C.colorL(0x26272B);
      m.tubo([[-0.50, -0.14, 0], [0, 0.10, 0], [0.50, -0.14, 0]], 0.010, c, 0, 8);
      m.tubo([[0, 0.10, 0], [0, 3, 0]], 0.010, c, 0, 8);
      return m.geo();
    }, M, {
      linea: 0.0009
    });
  }
  plano(72.28, 74.94, 'precio especial', 'tarima', {
    sala: {
      sinCartel: true
    },
    modelo: AB,
    pose: function (u) {
      var p0 = [-0.62, 0, 0.0],
        p = parado(u, {
          p: p0,
          rumbo: 12
        });
      C.festeja(p, u, suave(0.9, 1.35, u), {
        vel: 8
      });
      return p;
    },
    cara: FELIZ,
    sombra: function () {
      return [0, 0, 0, 2.8];
    },
    obj: function (ob, u) {
      var y = lerp(3.6, 1.92, suave(0.02, 0.62, u));
      etiqueta(ob, Math.max(0, u - 0.45), 0.42, y);
      G.libro(ob, 'li', C.Mr([0.44, 0.58, -0.05], 0, -12, 0).multiply(C.Mt([0, 0, 0], 0, 0.62)), 'portada');
      pie(ob, 'pi', [0.44, 0, -0.10], 0.27);
    },
    luces: C.reflector([0.1, 3.6, 1.2], 1.3),
    cam: [[0.20, 1.25, 4.4], [0.0, 1.12, 0], [0.06, 1.28, 4.0], [0.0, 1.12, 0], 50]
  });
  plano(74.94, 76.20, 'hasta el 7 de enero', 'tarima', {
    sala: {
      sinCartel: true
    },
    figuras: [],
    sombra: function () {
      return [0, 0.6, 0, 2.2];
    },
    obj: function (ob, u) {
      var S = C.senal('7e-ene', [], 0.98, 1.10, {
        y: -0.55,
        postes: 0,
        fondo: '#FBF8F1',
        borde: '#14110F',
        marco: 0.04,
        pinta: function (c, W, H) {
          var F = '"Archivo Black", Arial Black, Arial';
          c.fillStyle = '#D9362B';
          c.fillRect(28, 28, W - 56, H * 0.24);
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.fillStyle = '#FFFFFF';
          c.font = 0.16 * H + 'px ' + F;
          c.fillText('ENERO', W / 2, H * 0.158);
          c.fillStyle = '#14110F';
          c.font = 0.62 * H + 'px ' + F;
          c.fillText('7', W / 2, H * 0.645);
        }
      });
      pie(ob, 'pi', [0, 0, -0.10], 0.42);
      C.ponSenal(ob, 'ene', S, [-0.36, 0.94, 0.02], 10 + 3 * Math.sin(u * 2.4), 0.82);
      G.libro(ob, 'li', C.Mr([0.38, 0.90, 0.04], 0, -12 + 3 * Math.sin(u * 2), 0).multiply(C.Mt([0, 0, 0], 0, 0.90)), 'portada');
    },
    luces: C.reflector([0, 3.6, 1.2], 1.3),
    cam: [[0.20, 1.10, 3.5], [0.02, 1.00, 0], [0.05, 1.14, 3.15], [0.02, 1.01, 0], 48]
  });

  /* ---------------- la pregunta ---------------- */
  habla(76.20, 78.90, 'y tu', 'gym', {
    gesto: 'mano',
    rumbo: 6,
    sala: {
      sinRack: true
    },
    cam: [[0.50, 1.40, 2.35], [0, 1.30, 0], [0.34, 1.44, 1.95], [0, 1.35, 0], 46]
  });
  habla(78.90, 80.30, 'te leo', 'gym', {
    gesto: 'jarra',
    rumbo: 6,
    sala: {
      sinRack: true
    },
    cam: [[0.30, 1.50, 1.42], [0, 1.50, 0], [0.18, 1.52, 1.16], [0, 1.53, 0], 42]
  });
  var CORTES = [1.36, 2.42, 4.46, 6.72, 8.98, 12.44, 13.99, 16.46, 17.70, 18.95, 20.86, 21.93, 24.62, 27.10, 28.98, 31.80, 34.06, 35.92, 38.84, 40.70, 43.14, 44.92, 47.90, 50.60, 53.24, 55.64, 58.24, 60.36, 63.40, 66.20, 68.08, 70.02, 72.28, 74.94, 76.20, 78.90];
  Z.registrar({
    nivel: {
      '*': 0.5,
      publico: 0.16
    },
    titulo: 'Los 7 errores del gimnasio (cine 3D)',
    etapasDe: 7,
    etapaPre: '',
    paso: 'arena',
    accion: 1.92,
    escenas: [{
      nombre: 'gancho',
      dur: 6.72,
      vo: '¿Sientes que entrenas y no ves resultados? Es muy probable que estés cometiendo alguno de los 7 errores que frenan tu progreso.'
    }, {
      nombre: 'sin plan',
      dur: 7.27,
      vo: '1, entrenar sin un plan. Trata de elegir un plan de 3 a 6 días por semana y cásate con él.'
    }, {
      nombre: 'cargas',
      dur: 7.94,
      vo: '2, no subir las cargas. El músculo precisamente necesita estímulo demandante con buena técnica para poder crecer.'
    }, {
      nombre: 'técnica',
      dur: 9.87,
      vo: '3, mala técnica y recorrido. La técnica es importante para que puedas estimular con mayor intensidad al músculo y, lo más importante, evitar lesionarte.'
    }, {
      nombre: 'proteína',
      dur: 7.04,
      vo: '4, comer poca proteína. Lo crucial es siempre añadir fuentes de proteína en todas tus comidas del día.'
    }, {
      nombre: 'dormir',
      dur: 9.06,
      vo: '5, dormir poco. El músculo no crece mientras entrenas, crece mientras te recuperas. Siempre trata de dormir entre 7 a 9 horas.'
    }, {
      nombre: 'abdominales',
      dur: 7.74,
      vo: '6, hacer abdominales para quemar grasa. No se puede elegir dónde bajar grasa; lo que sí funciona es el déficit calórico.'
    }, {
      nombre: 'medir',
      dur: 7.76,
      vo: 'Y por último, no medir tu progreso. Es muy importante que anotes todas las repeticiones y pesos que vayas haciendo en cada entrenamiento.'
    }, {
      nombre: 'la guía',
      dur: 8.88,
      vo: 'Si quieres aprender más a profundidad sobre estos 7 errores y el plan de acción para no cometerlos, te recomiendo que entres a mi página web y está mi guía de 24 páginas.'
    }, {
      nombre: 'precio',
      dur: 3.92,
      vo: 'Está un precio especial de 3,99 dólares hasta el 7 de enero.'
    }, {
      nombre: 'pregunta',
      dur: 4.10,
      vo: '¿Y tú, ya cometías alguno de estos errores? Te leo en los comentarios.'
    }],
    etapas: [[6.80, 13.92, 1, 'SIN UN PLAN'], [14.08, 21.86, 2, 'LA MISMA CARGA'], [22.02, 31.72, 3, 'MALA TÉCNICA'], [31.90, 38.76, 4, 'POCA PROTEÍNA'], [38.94, 47.82, 5, 'DORMIR POCO'], [48.00, 55.56, 6, 'SOLO ABDOMINALES', 52], [55.76, 63.32, 7, 'NO MEDIR']],
    rotulos: [[0.05, 1.32, '¿ENTRENAS Y...', 1.2], [1.40, 2.38, '*NADA* CAMBIA?', 1.25], [4.55, 6.66, 'LOS *7 ERRORES*', 1.3], [63.50, 66.12, 'LA *GUÍA*', 1.35], [66.28, 68.02, 'EL PLAN DE *ACCIÓN*', 1.15], [68.20, 72.20, 'ENTRENACONTOR*.COM*', 1.05], [72.36, 74.88, 'PRECIO *ESPECIAL*', 1.2], [75.00, 76.14, 'HASTA EL *7 DE ENERO*', 1.1], [76.30, 78.84, '¿CUÁL *COMETÍAS*?', 1.2]],
    fichas: [[10.55, 12.38, 'DE 3 A 6 DÍAS POR SEMANA', 'verde'], [12.60, 13.92, 'CÁSATE CON ÉL', 'verde'], [16.56, 17.66, 'SEMANA 1'], [17.74, 18.91, 'SEMANA 6'], [18.99, 20.82, 'SEMANA 12', 'verde'], [22.30, 24.56, 'MEDIO RECORRIDO', 'rojo'], [24.76, 27.04, 'RECORRIDO COMPLETO · PALLARÉS 2021', 'verde', 418, 36], [27.30, 28.92, 'MÁS ESTÍMULO', 'verde'], [30.20, 31.72, 'EVITA LESIONARTE', 'verde'], [32.30, 34.00, '¿Y LA PROTEÍNA?', 'rojo'], [36.10, 38.76, 'PROTEÍNA EN CADA COMIDA', 'verde'], [39.10, 40.64, '3 DE LA MAÑANA', 'rojo'], [41.10, 43.08, 'AQUÍ NO CRECE', 'rojo'], [43.30, 44.86, 'AQUÍ SÍ CRECE', 'verde'], [45.90, 47.82, '7 A 9 HORAS · HIRSHKOWITZ 2015', 'verde', 418, 38], [48.60, 50.54, 'NO BAJAN LA BARRIGA · VISPUTE 2011', 'rojo', 418, 36], [51.00, 53.18, 'NO ELIGES DÓNDE', 'rojo'], [54.45, 55.56, 'DÉFICIT CALÓRICO', 'verde'], [56.20, 58.18, '¿CUÁNTO LEVANTÉ?', 'rojo'], [58.60, 60.30, 'ANÓTALO', 'verde'], [60.95, 63.32, 'REPETICIONES Y PESOS', 'verde'], [70.60, 72.20, '24 PÁGINAS · PDF', 'verde']],
    claves: {
      resultados: 'rojo',
      errores: 'rojo',
      frenan: 'rojo',
      plan: 'amarillo',
      cargas: 'amarillo',
      'músculo': 'amarillo',
      demandante: 'amarillo',
      crecer: 'verde',
      'técnica': 'amarillo',
      recorrido: 'amarillo',
      lesionarte: 'rojo',
      'proteína': 'verde',
      dormir: 'amarillo',
      recuperas: 'verde',
      abdominales: 'amarillo',
      grasa: 'rojo',
      'déficit': 'verde',
      'calórico': 'verde',
      medir: 'amarillo',
      anotes: 'verde',
      repeticiones: 'amarillo',
      pesos: 'amarillo',
      'guía': 'amarillo',
      'página': 'amarillo',
      web: 'amarillo',
      especial: 'amarillo',
      '3,99': 'verde',
      enero: 'rojo',
      comentarios: 'amarillo'
    },
    suena: CORTES.map(function (t) {
      return ['whoosh', t - 0.04, 0.35];
    }).concat([['jadeo', 0.35, 0.5], ['golpe', 4.62, 0.3], ['jadeo', 5.4, 0.5], ['pop', 6.86, 0.4], ['pop', 7.1, 0.3], ['pop', 10.62, 0.45], ['pop', 10.78, 0.45], ['pop', 10.92, 0.45], ['pop', 11.40, 0.45], ['pop', 11.54, 0.45], ['pop', 11.68, 0.45], ['campana', 12.62, 0.25], ['pop', 14.75, 0.35], ['pop', 15.3, 0.35], ['pop', 15.85, 0.35], ['golpe', 19.0, 0.35], ['jadeo', 19.3, 0.5], ['jadeo', 22.6, 0.5], ['jadeo', 25.8, 0.4], ['campana', 28.3, 0.2], ['golpe', 29.22, 0.6], ['pop', 36.56, 0.5], ['pop', 37.40, 0.5], ['pop', 38.16, 0.5], ['jadeo', 41.2, 0.5], ['campana', 47.25, 0.25], ['jadeo', 48.6, 0.6], ['jadeo', 49.8, 0.5], ['golpe', 51.88, 0.5], ['golpe', 54.35, 0.35], ['pop', 56.0, 0.35], ['pop', 56.34, 0.35], ['pop', 56.7, 0.35], ['pop', 60.88, 0.4], ['pop', 61.30, 0.4], ['pop', 61.72, 0.4], ['pop', 62.14, 0.4], ['campana', 62.2, 0.2], ['publico', 63.5, 0.5], ['pop', 70.6, 0.3], ['golpe', 72.86, 0.5], ['publico', 73.4, 0.8], ['campana', 75.1, 0.25]])
  });
})(window);
