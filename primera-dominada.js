/* GENERADO por compilar.js desde primera-dominada.jsx — no editar a mano. */
/* ============================================================
   ¿COMO LOGRAR TU PRIMERA DOMINADA? — plano secuencia (PS) en el parque
   Tor no puede hacer ni una; despues los tres pasos: colgarse con los hombros
   abajo (retraccion escapular), el remo invertido en una barra baja (mas acostado,
   mas dificil) y las negativas (saltar arriba y bajar en cinco segundos). Al final
   sale la primera.
   Evidencia:
   - Hollander DB, Kraemer RR, Kilpatrick MW, y col. Maximal eccentric and concentric
     strength discrepancies between young men and women for dynamic resistance
     exercise. J Strength Cond Res. 2007;21(1):37-40. En los hombres, la fuerza
     excentrica (bajando) fue de un 27 a un 49 % mayor que la concentrica (subiendo).
   ============================================================ */
(function (global) {
  'use strict';

  var React = global.React;
  var V = global.V,
    E3 = global.E3,
    PS = global.PS,
    B = global.B,
    P = global.P,
    N = global.N;
  var Easing = global.Easing,
    clamp = global.clamp;
  var A = global.REELS.ayudas;
  var C = P.C;
  var FUENTE = "'Barlow Semi Condensed', sans-serif";
  var BY = 2.45; // la barra alta
  var XB = 1.55,
    BB = 1.25; // la barra baja del remo invertido (al costado)
  var ZONA_TARJETA = [70, 640, 1010, 1330];
  var ESCENAS = [{
    nombre: 'Gancho',
    dur: 3.0,
    vo: '¿No te sale ni una dominada? Haz esto.'
  }, {
    nombre: 'Colgado',
    dur: 4.2,
    vo: 'Uno: cuélgate de la barra y baja los hombros, sin doblar los brazos.'
  }, {
    nombre: 'Remo invertido',
    dur: 4.2,
    vo: 'Dos: remo invertido en una barra baja. Mientras más acostado, más difícil.'
  }, {
    nombre: 'Negativas',
    dur: 3.8,
    vo: 'Tres: negativas. Salta arriba y baja lento, en cinco segundos.'
  }, {
    nombre: 'Por qué',
    dur: 4.4,
    vo: 'Funcionan porque bajando eres más fuerte: hasta casi un cincuenta por ciento más.'
  }, {
    nombre: 'La primera',
    dur: 3.6,
    vo: 'Tres veces por semana... y un día, sale la primera.'
  }, {
    nombre: 'Debate final',
    dur: 3.6,
    vo: '¿Cuántas dominadas haces tú? Te leo en los comentarios.'
  }];

  /* ---------------- poses ---------------- */
  // colgado de la barra alta: k 0 brazos estirados .. 1 la barbilla sobre la barra; hs: hombros (1,2 sueltos .. 0 activos)
  function colgado(k, hs) {
    var e = clamp(k, 0, 1),
      h = hs == null ? 0 : hs,
      cy = BY - 1.32 - 0.06 * h + 0.5 * e;
    return {
      cadera: [0, cy, 0],
      tronco: [-4 + 6 * e, 0, 0],
      cabeza: [8 - 6 * e, 0, 0],
      manoI: [-0.34, BY, 0.02],
      manoD: [0.34, BY, 0.02],
      codoI: [1, -0.6, -0.2],
      codoD: [1, -0.6, -0.2],
      pieI: [-0.1, cy - 0.8, -0.14],
      pieD: [0.1, cy - 0.8, -0.14],
      rodillaI: [0.05, 0, 1],
      rodillaD: [0.05, 0, 1],
      pies: [40, 40],
      hombros: {
        sube: h
      },
      _libre: true
    };
  }
  // remo invertido debajo de la barra baja: ang = grados del cuerpo con el piso (30 facil .. 16 dificil);
  // k 0 abajo (brazos estirados) .. 1 el pecho a la barra; el cuerpo recto gira sobre los talones
  function remo(ang, k) {
    var L = 1.5,
      hy = 0.115,
      a = ang * Math.PI / 180;
    var y0 = hy + L * Math.sin(a),
      dy = BB - y0;
    var zS0 = -Math.sqrt(Math.max(0.36 - dy * dy, 0.0025)),
      zH = zS0 + L * Math.cos(a);
    var S = function (bg) {
      var r = bg * Math.PI / 180;
      return [hy + L * Math.sin(r), zH - L * Math.cos(r)];
    };
    // arriba: el angulo con el que el pecho llega a la barra (hombros a 30 cm de las manos)
    var bTop = ang;
    for (var bg = ang; bg < 70; bg += 0.25) {
      var q = S(bg);
      bTop = bg;
      if (Math.hypot(q[0] - BB, q[1]) <= 0.3) break;
    }
    var bb = ang + (bTop - ang) * Easing.easeInOutSine(clamp(k, 0, 1)),
      s = S(bb);
    var dir = [hy - s[0], zH - s[1]],
      n = Math.hypot(dir[0], dir[1]);
    var cad = [XB, s[0] + dir[0] / n * 0.565, s[1] + dir[1] / n * 0.565];
    return {
      cadera: cad,
      tronco: [-(90 - bb), 0, 0],
      cabeza: [-14, 0, 0],
      manoI: [XB - 0.32, BB, 0.0],
      manoD: [XB + 0.32, BB, 0.0],
      codoI: [0.7, 0, -1],
      codoD: [0.7, 0, -1],
      pieI: [XB - 0.13, hy, zH],
      pieD: [XB + 0.13, hy, zH],
      rodillaI: [0, 0, 1],
      rodillaD: [0, 0, 1],
      pies: [-55, -55],
      _libre: true
    };
  }
  function depie(T, x, z, gesto) {
    return PS.depie(T, {
      x: x || 0,
      z: z || 0,
      gesto: gesto || 0
    });
  }
  // de pie debajo de la barra alta con los brazos arriba, listo para saltar
  function listo(T) {
    var p = depie(T);
    p.manoI = [-0.34, 2.12, 0.1];
    p.manoD = [0.34, 2.12, 0.1];
    p.codoI = [1, -0.4, 0];
    p.codoD = [1, -0.4, 0];
    return p;
  }

  // la pose de Tor en cada momento (toda la coreografia, en fracciones de escena)
  function pose(T, b) {
    var k, p;
    // 0 Gancho: colgado, intenta subir y no puede (tiembla)
    if (T < b.f(1, 0)) {
      var intento = b.k(T, [0, 0.15], [0, 0.55], Easing.easeOutCubic) * (1 - b.k(T, [0, 0.62], [0, 0.85], Easing.easeInCubic));
      return colgado(0.16 * intento + 0.012 * Math.sin(T * 40) * intento, 1.0);
    }
    // 1 Colgado: hombros sueltos -> abajo (dos veces), y se baja de la barra
    if (T < b.f(1, 0.84)) {
      var u = b.k(T, [1, 0.2], [1, 0.8]),
        hs = 1.2 * (1 - PS.rep(u * 2));
      return colgado(0, T < b.f(1, 0.2) ? 1.2 : hs);
    }
    if (T < b.f(1, 0.92)) return PS.mezclar(colgado(0, 0.6), depie(T), b.k(T, [1, 0.84], [1, 0.92], Easing.easeInOutSine));
    // camina a la barra baja
    if (T < b.f(2, 0.1)) return PS.caminar(T, [0, 0], [XB, 0.9], b.k(T, [1, 0.92], [2, 0.1]));
    // 2 se acuesta debajo de la barra baja y hace remos: primero a 30 grados, despues mas acostado
    if (T < b.f(2, 0.2)) return PS.mezclar(depie(T, XB, 0.9), remo(30, 0), b.k(T, [2, 0.1], [2, 0.2], Easing.easeInOutSine));
    if (T < b.f(2, 0.56)) return remo(30, PS.rep(b.k(T, [2, 0.2], [2, 0.56]) * 2));
    if (T < b.f(2, 0.64)) return PS.mezclar(remo(30, 0), remo(21, 0), b.k(T, [2, 0.56], [2, 0.64], Easing.easeInOutSine));
    if (T < b.f(3, 0.0)) return remo(21, PS.rep(b.k(T, [2, 0.64], [3, 0.0]) * 1.6));
    // 3 se levanta, vuelve a la barra alta, salta arriba y baja lento (sigue en la escena 4)
    if (T < b.f(3, 0.1)) return PS.mezclar(remo(21, 0), depie(T, XB, 0.9), b.k(T, [3, 0.0], [3, 0.1], Easing.easeInOutSine));
    if (T < b.f(3, 0.2)) return PS.caminar(T, [XB, 0.9], [0, 0], b.k(T, [3, 0.1], [3, 0.2]));
    if (T < b.f(3, 0.24)) return listo(T);
    if (T < b.f(3, 0.3)) return PS.mezclar(listo(T), colgado(1, 0), b.k(T, [3, 0.24], [3, 0.3], Easing.easeOutCubic));
    if (T < b.f(4, 0.5)) {
      k = 1 - b.k(T, [3, 0.32], [4, 0.5]);
      return colgado(k, 0);
    }
    // 4 abajo, colgado con los hombros activos
    if (T < b.f(5, 0.45)) return colgado(0.02 * Math.sin(T * 2), 0);
    // 5 la primera: sube entera, aguanta arriba
    if (T < b.f(5, 0.72)) return colgado(Easing.easeInOutSine(b.k(T, [5, 0.45], [5, 0.68])), 0);
    if (T < b.f(6, 0.02)) return colgado(1, 0);
    // 6 se baja y habla a la camara
    if (T < b.f(6, 0.14)) return PS.mezclar(colgado(1, 0), depie(T), b.k(T, [6, 0.02], [6, 0.14], Easing.easeInOutSine));
    return depie(T, 0, 0, b.k(T, [6, 0.2], [6, 0.4]) * (1 - b.k(T, [6, 0.6], [6, 0.75])));
  }

  /* ---------------- tarjetas ---------------- */
  function Semana(props) {
    var T = props.T,
      dias = ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
      si = {
        0: 1,
        2: 1,
        4: 1
      },
      w = 840;
    return /*#__PURE__*/React.createElement(PS.Tarjeta, {
      T: T,
      cuando: props.cuando,
      hasta: props.hasta,
      y: 270,
      w: w,
      h: 250,
      sombra: "verde"
    }, /*#__PURE__*/React.createElement(PS.Etiqueta, {
      x: 30,
      y: 58,
      text: "3 VECES POR SEMANA"
    }), dias.map(function (d, i) {
      var x = 40 + i * 110,
        on = si[i] && T > props.cuando + 0.3 + i * 0.12;
      return /*#__PURE__*/React.createElement("g", {
        key: i
      }, /*#__PURE__*/React.createElement("rect", {
        x: x,
        y: 110,
        width: 92,
        height: 104,
        rx: 20,
        fill: on ? C.GRN : '#EFEBE4',
        stroke: C.INK,
        strokeWidth: 5
      }), /*#__PURE__*/React.createElement("text", {
        x: x + 46,
        y: 180,
        textAnchor: "middle",
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 48,
        fill: on ? '#ffffff' : C.INK
      }, d));
    }));
  }
  PS.video({
    id: 'primera-dominada',
    titulo: '¿Cómo lograr tu primera dominada? (plano secuencia)',
    escenas: ESCENAS,
    claves: {
      dominada: 'amarillo',
      hombros: 'amarillo',
      remo: 'amarillo',
      invertido: 'amarillo',
      difícil: 'rojo',
      negativas: 'amarillo',
      lento: 'verde',
      fuerte: 'verde',
      primera: 'verde',
      cinco: 'amarillo'
    },
    camara: [[[0, 0], {
      az: 16,
      el: -4,
      dist: 3.4,
      y: 2.05,
      dx: 0,
      dz: -0.05
    }], [[0, 0.9], {
      az: 24,
      el: 2,
      dist: 5.2,
      y: 1.7,
      dx: 0,
      dz: -0.05
    }], [[1, 0.35], {
      az: 120,
      el: 4,
      dist: 5.4,
      y: 1.7,
      dx: 0,
      dz: -0.05
    }], [[1, 0.75], {
      az: 158,
      el: 4,
      dist: 5.4,
      y: 1.7,
      dx: 0,
      dz: -0.05
    }], [[2, 0.3], {
      az: 80,
      el: 12,
      dist: 5.6,
      y: 0.95,
      dx: XB,
      dz: 0.6
    }], [[2, 0.9], {
      az: 88,
      el: 14,
      dist: 5.4,
      y: 0.95,
      dx: XB,
      dz: 0.6
    }], [[3, 0.32], {
      az: 30,
      el: 4,
      dist: 5.4,
      y: 1.65,
      dx: 0,
      dz: -0.05
    }], [[4, 0.5], {
      az: 48,
      el: 4,
      dist: 5.6,
      y: 1.65,
      dx: 0,
      dz: -0.05
    }], [[5, 0.5], {
      az: 20,
      el: 0,
      dist: 5.0,
      y: 1.8,
      dx: 0,
      dz: -0.05
    }], [[6, 0.35], {
      az: 26,
      el: 4,
      dist: 4.6,
      y: 1.4,
      dx: 0,
      dz: -0.05
    }], [[6, 1], {
      az: 30,
      el: 4,
      dist: 4.4,
      y: 1.4,
      dx: 0,
      dz: -0.05
    }]],
    libre: [[[0, 0], [0, 0.8]]],
    golpes: [[3, 0.3], [6, 0.74]],
    zona: function (T, b) {
      if (b.entre(T, [2, 0.0], [3, 0.0])) return [70, 700, 1010, 1330];
      if (b.entre(T, [1, 0.0], [6, 0.05]) || b.entre(T, [6, 0.25], [6, 1.01])) return ZONA_TARJETA;
      return PS.ZONA;
    },
    vista: function (T, b, cam, ex) {
      var abre = ex ? ex.abre : 0,
        p = pose(T, b),
        cara = PS.boca(abre, 'sonrisa'),
        musc = null;
      if (T < b.f(1, 0)) {
        cara = {
          boca: abre > 0.07 ? 'habla' : 'dientes',
          abre: abre,
          cerrada: 'dientes',
          cejas: 'triste'
        };
        musc = {
          dorsal: 'rojo',
          biceps: 'rojo'
        };
      } else if (T < b.f(1, 0.84)) musc = {
        dorsal: true,
        brillo: 0.2
      };else if (b.entre(T, [2, 0.15], [3, 0.0])) musc = {
        dorsal: true,
        romboides: true,
        biceps: true,
        brillo: 0.2
      };else if (b.entre(T, [3, 0.24], [4, 0.5])) {
        musc = {
          dorsal: true,
          biceps: true,
          brillo: 0.3
        };
        cara = {
          boca: abre > 0.07 ? 'habla' : 'dientes',
          abre: abre,
          cerrada: 'dientes'
        };
      } else if (b.entre(T, [5, 0.45], [6, 0.05])) {
        musc = {
          dorsal: true,
          biceps: true,
          brillo: 0.5
        };
        if (T > b.f(5, 0.68)) {
          cara = PS.boca(abre, 'sonrisa');
          cara.ojos = 'grandes';
        }
      }
      if (T > b.f(6, 0.15)) PS.senalar(p, cam, b.k(T, [6, 0.6], [6, 0.74]) * (1 - b.k(T, [6, 0.88], [6, 1])), 1);
      var mira = T < b.f(1, 0) || T > b.f(6, 0.15) || b.entre(T, [5, 0.7], [6, 0.05]) ? 1 : b.entre(T, [2, 0.1], [3, 0.1]) ? 0 : 0.5;
      PS.mirarCamara(p, cam, mira);
      return {
        figuras: [{
          quien: 'tor',
          pose: p,
          musc: musc,
          cara: cara
        }],
        objetos: [{
          tipo: 'barraFija',
          p: [0, 0, 0.02],
          alto: BY
        }, {
          tipo: 'barraFija',
          p: [XB, 0, 0],
          alto: BB
        }],
        escenario: 'parque'
      };
    },
    lienzo: function (T, b, pr) {
      var r = [];
      if (T < b.f(1, 0)) r.push(/*#__PURE__*/React.createElement(V.Gotas, {
        key: "g",
        T: T,
        c: pr('cabeza'),
        v: 1
      }));
      // los hombros que bajan (escena 1)
      if (b.entre(T, [1, 0.2], [1, 0.82])) {
        ['hombroI', 'hombroD'].forEach(function (n, i) {
          var c = pr(n),
            u = b.k(T, [1, 0.2], [1, 0.82]) * 2 % 1;
          r.push(/*#__PURE__*/React.createElement(E3.Flecha, {
            key: 'f' + i,
            a: [c[0] + (i ? 40 : -40), c[1] - 90],
            b: [c[0] + (i ? 40 : -40), c[1] + 20],
            p: Math.min(1, u * 2.5),
            color: C.GRN
          }));
        });
      }
      if (b.entre(T, [1, 0.25], [1, 0.84]) || b.entre(T, [2, 0.2], [3, 0.0]) || b.entre(T, [3, 0.3], [4, 0.5]) || b.entre(T, [5, 0.5], [6, 0.05])) r.push(/*#__PURE__*/React.createElement("g", {
        key: "br"
      }, E3.brilla(T, pr, ['dorsalI', 'dorsalD'], 0.8, true, 80)));
      if (b.entre(T, [5, 0.66], [6, 0.4])) r.push(/*#__PURE__*/React.createElement(V.Confeti, {
        key: "cf",
        T: T,
        desde: b.f(5, 0.68),
        v: 1 - b.k(T, [6, 0.2], [6, 0.4])
      }));
      return /*#__PURE__*/React.createElement("g", null, r);
    },
    encima: function (T, b, pr) {
      var r = [];
      var tit = 1 - b.k(T, [0, 0.8], [1, 0.0]);
      if (tit > 0.01) r.push(/*#__PURE__*/React.createElement("div", {
        key: "tit",
        style: {
          position: 'absolute',
          inset: 0,
          opacity: tit
        }
      }, /*#__PURE__*/React.createElement(E3.Rot, {
        T: T,
        text: "TU PRIMERA *DOMINADA*",
        y: 300,
        s: 1.1,
        cuando: b.f(0, 0.05)
      })));
      // el contador de dominadas: 0 en rojo hasta que sale la primera
      var una = T >= b.f(5, 0.68);
      r.push(/*#__PURE__*/React.createElement(PS.Pastilla, {
        key: "cont",
        T: T,
        cuando: b.f(0, 0.25),
        label: "DOMINADAS",
        valor: una ? 1 : 0,
        color: una ? 'verde' : 'rojo',
        pulso: b.f(5, 0.68)
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p1",
        T: T,
        cuando: b.f(1, 0.04),
        hasta: b.f(1, 0.95),
        n: "1",
        titulo: "COLGADO",
        sub: "HOMBROS ABAJO, BRAZOS ESTIRADOS"
      }));
      var dv = b.k(T, [2, 0.56], [2, 0.64]),
        dw = 600 * (0.35 + 0.6 * dv) * Easing.easeOutCubic(b.k(T, [2, 0.2], [2, 0.4]));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p2",
        T: T,
        cuando: b.f(2, 0.04),
        hasta: b.f(2, 0.97),
        n: "2",
        titulo: "REMO INVERTIDO",
        sub: "M\xC1S ACOSTADO = M\xC1S DIF\xCDCIL",
        h: 300
      }, /*#__PURE__*/React.createElement("text", {
        x: 176,
        y: 258,
        fontFamily: FUENTE,
        fontWeight: 800,
        fontSize: 30,
        fill: C.INK,
        letterSpacing: 2
      }, "DIFICULTAD"), /*#__PURE__*/React.createElement("rect", {
        x: 360,
        y: 230,
        width: 440,
        height: 38,
        rx: 19,
        fill: "#EFEBE4",
        stroke: C.INK,
        strokeWidth: 4
      }), dw > 1 ? /*#__PURE__*/React.createElement("rect", {
        x: 360,
        y: 230,
        width: Math.max(38, dw * 440 / 600),
        height: 38,
        rx: 19,
        fill: dv > 0.5 ? C.RED : C.YEL,
        stroke: C.INK,
        strokeWidth: 4
      }) : null));
      r.push(/*#__PURE__*/React.createElement(PS.Paso, {
        key: "p3",
        T: T,
        cuando: b.f(3, 0.04),
        hasta: b.f(3, 0.97),
        n: "3",
        titulo: "NEGATIVAS",
        sub: "SALTA ARRIBA Y BAJA EN 5 SEGUNDOS"
      }));
      // la cuenta de la bajada: 5, 4, 3, 2, 1
      if (b.entre(T, [3, 0.32], [4, 0.56])) {
        var u = b.k(T, [3, 0.32], [4, 0.5]),
          n = Math.max(1, 5 - Math.floor(u * 5)),
          pp = 1 - (u * 5 - Math.floor(u * 5));
        var e = Easing.easeOutBack(clamp((T - b.f(3, 0.32)) / 0.4, 0, 1)) * (1 - b.k(T, [4, 0.5], [4, 0.56]));
        var c = pr('cabeza');
        r.push(/*#__PURE__*/React.createElement("div", {
          key: "cuenta",
          style: {
            position: 'absolute',
            left: Math.min(860, c[0] + 170),
            top: c[1] - 40,
            transform: 'scale(' + e.toFixed(3) + ')',
            transformOrigin: '0 0'
          }
        }, /*#__PURE__*/React.createElement(B.Cuenta, {
          s: 0.85,
          n: u >= 1 ? 0 : n,
          p: u >= 1 ? 0 : pp
        })));
      }
      r.push(/*#__PURE__*/React.createElement(PS.Estudio, {
        key: "e1",
        T: T,
        cuando: b.f(4, 0.04),
        hasta: b.f(4, 0.5),
        autor: "Hollander y col., 2007",
        detalle: "Bajando: de 27 a 49 % m\xE1s fuerza"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Barras, {
        key: "b1",
        T: T,
        cuando: b.f(4, 0.52),
        hasta: b.f(5, 0.02),
        titulo: "TU FUERZA",
        sombra: "verde",
        items: [{
          label: 'SUBIENDO',
          v: 0.67,
          color: 'gris',
          valor: '100 %'
        }, {
          label: 'BAJANDO',
          v: 1,
          color: 'verde',
          valor: '+49 %'
        }]
      }));
      r.push(/*#__PURE__*/React.createElement(Semana, {
        key: "sem",
        T: T,
        cuando: b.f(5, 0.03),
        hasta: b.f(5, 0.46)
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Grande, {
        key: "pri",
        T: T,
        cuando: b.f(5, 0.7),
        hasta: b.f(6, 0.2),
        text: "\xA1LA PRIMERA!",
        px: 120,
        y: 520,
        color: "verde"
      }));
      r.push(/*#__PURE__*/React.createElement(PS.Encuesta, {
        key: "en",
        T: T,
        cuando: b.f(6, 0.28),
        pregunta: "\xBFCU\xC1NTAS HACES?",
        a: {
          text: '0 A 5',
          color: 'amarillo'
        },
        b: {
          text: 'MÁS DE 10',
          color: 'verde'
        }
      }));
      if (T > b.f(5, 0.68)) A.sonido('campana', b.f(5, 0.68));
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0
        }
      }, r);
    },
    sobre: function (T, b, pr) {
      if (!b.entre(T, [6, 0.6], [7, 0])) return null;
      var c = pr('manoD');
      return /*#__PURE__*/React.createElement("svg", {
        width: 1080,
        height: 1920,
        style: {
          position: 'absolute',
          left: 0,
          top: 0,
          overflow: 'visible'
        }
      }, /*#__PURE__*/React.createElement(PS.Toque, {
        T: T,
        cuando: b.f(6, 0.74),
        x: c[0],
        y: c[1]
      }));
    },
    accion: {
      dur: 4.2,
      pregunta: '¿CUÁNTAS HACES?',
      vo: 'Guárdalo y compártelo con tu compañero de entreno.'
    },
    cierreVo: 'Sígueme para más contenido.'
  });
})(window);
